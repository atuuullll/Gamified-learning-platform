import type { Request, Response } from 'express';
import { DB } from '../db/index.js';
import type { GameResult } from '../types.js';

interface GameLeaderboardEntry {
  userId: string;
  userName: string;
  bestScore: number;
  totalXP: number;
  plays: number;
  averageAccuracy: number;
}

// Calculate XP gained based on game performance
const calculateXPGain = (metrics: {
  score: number;
  accuracy: number;
  questionsAnswered: number;
  maxStreak: number;
  baseMultiplier?: number;
}): number => {
  const { score, accuracy, questionsAnswered, maxStreak, baseMultiplier = 1 } = metrics;

  // Base XP from score
  let xpGain = score * 0.5;

  // Accuracy bonus (up to 50% bonus)
  const accuracyBonus = (accuracy / 100) * 50;
  xpGain += accuracyBonus;

  // Participation bonus (answering more questions = more XP)
  const participationBonus = Math.min(questionsAnswered * 2, 100);
  xpGain += participationBonus;

  // Streak bonus (consistent performance)
  const streakBonus = maxStreak * 5;
  xpGain += streakBonus;

  // Apply base multiplier (for different game difficulties)
  xpGain *= baseMultiplier;

  // Round and ensure minimum 10 XP
  return Math.max(Math.round(xpGain), 10);
};

// Submit game result and update user XP/level
export const submitGameResult = async (req: Request, res: Response) => {
  const uid = req.headers['x-user-id'] as string;
  
  if (!uid) {
    return res.status(401).json({ message: "User not authenticated" });
  }

  const { gameName, score, accuracy, questionsAnswered, correctAnswers, maxStreak, timeLeft, totalTime } = req.body;

  // Validation
  if (!gameName || typeof score !== 'number' || typeof accuracy !== 'number') {
    return res.status(400).json({ message: "Missing or invalid required fields" });
  }

  if (accuracy < 0 || accuracy > 100) {
    return res.status(400).json({ message: "Accuracy must be between 0 and 100" });
  }

  try {
    const db = DB.read();
    
    // Find user
    const user = db.users.find((u: any) => u.id === uid);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Calculate XP gain
    const xpGained = calculateXPGain({
      score,
      accuracy,
      questionsAnswered: questionsAnswered || 0,
      maxStreak: maxStreak || 0,
      baseMultiplier: 1.0
    });

    // Update user XP
    user.xp += xpGained;

    // Check for level up
    const XP_PER_LEVEL = 1000;
    const newLevel = Math.floor(user.xp / XP_PER_LEVEL) + 1;
    const leveledUp = newLevel > user.level;
    
    if (leveledUp) {
      user.level = newLevel;
    }

    // Store game result
    if (!db.gameResults) {
      db.gameResults = [];
    }

    const gameResult: GameResult = {
      userId: uid,
      gameName,
      score,
      accuracy,
      questionsAnswered: questionsAnswered || 0,
      correctAnswers: correctAnswers || 0,
      maxStreak: maxStreak || 0,
      timeLeft,
      totalTime,
      xpGained,
      createdAt: new Date().toISOString()
    };

    db.gameResults.push(gameResult);

    // Write back to database
    DB.write(db);

    res.json({
      message: "Game result recorded",
      data: {
        xpGained,
        leveledUp,
        newLevel: user.level,
        totalXP: user.xp,
        user
      }
    });
  } catch (error) {
    console.error("Error submitting game result:", error);
    res.status(500).json({ message: "Failed to submit game result" });
  }
};

// Get user's game statistics
export const getUserGameStats = async (req: Request, res: Response) => {
  const uid = req.headers['x-user-id'] as string;
  
  if (!uid) {
    return res.status(401).json({ message: "User not authenticated" });
  }

  try {
    const db = DB.read();
    const gameResults = (db.gameResults || []).filter((r: any) => r.userId === uid);

    // Group by game name
    const stats = gameResults.reduce((acc: any, result: GameResult) => {
      if (!acc[result.gameName]) {
        acc[result.gameName] = {
          totalPlays: 0,
          totalXPGained: 0,
          averageScore: 0,
          averageAccuracy: 0,
          bestScore: 0,
          bestAccuracy: 0,
          totalCorrect: 0,
          totalAnswered: 0,
          highestStreak: 0,
          recentResults: []
        };
      }

      const game = acc[result.gameName];
      game.totalPlays++;
      game.totalXPGained += result.xpGained;
      game.bestScore = Math.max(game.bestScore, result.score);
      game.bestAccuracy = Math.max(game.bestAccuracy, result.accuracy);
      game.totalCorrect += result.correctAnswers;
      game.totalAnswered += result.questionsAnswered;
      game.highestStreak = Math.max(game.highestStreak, result.maxStreak);
      game.recentResults.push(result);

      return acc;
    }, {});

    // Calculate averages
    for (const gameName in stats) {
      const game = stats[gameName];
      game.averageScore = Math.round(game.recentResults.reduce((sum: number, r: GameResult) => sum + r.score, 0) / game.totalPlays);
      game.averageAccuracy = Math.round(game.recentResults.reduce((sum: number, r: GameResult) => sum + r.accuracy, 0) / game.totalPlays);
      // Keep only last 5 results
      game.recentResults = game.recentResults.slice(-5);
    }

    res.json({
      message: "Game statistics retrieved",
      data: {
        stats,
        totalGamesPlayed: gameResults.length,
        totalXPFromGames: gameResults.reduce((sum: number, r: GameResult) => sum + r.xpGained, 0)
      }
    });
  } catch (error) {
    console.error("Error retrieving game stats:", error);
    res.status(500).json({ message: "Failed to retrieve game statistics" });
  }
};

// Get leaderboard for a specific game
export const getGameLeaderboard = async (req: Request, res: Response) => {
  const { gameName } = req.params;

  if (!gameName) {
    return res.status(400).json({ message: "gameName is required" });
  }

  try {
    const db = DB.read();
    const gameResults: GameResult[] = (db.gameResults || []).filter((result: GameResult) => result.gameName === gameName);

    // Get best score for each user
    const leaderboard = gameResults.reduce<GameLeaderboardEntry[]>((acc, result: GameResult) => {
      let userEntry = acc.find((entry) => entry.userId === result.userId);
      if (!userEntry) {
        const user = db.users.find((u: any) => u.id === result.userId);
        userEntry = {
          userId: result.userId,
          userName: user?.displayName || user?.name || "Anonymous",
          bestScore: result.score,
          totalXP: result.xpGained,
          plays: 1,
          averageAccuracy: result.accuracy
        };
        acc.push(userEntry);
      } else {
        userEntry.bestScore = Math.max(userEntry.bestScore, result.score);
        userEntry.totalXP += result.xpGained;
        userEntry.plays++;
        userEntry.averageAccuracy = (userEntry.averageAccuracy + result.accuracy) / 2;
      }
      return acc;
    }, []);

    // Sort by best score
    leaderboard.sort((a, b) => b.bestScore - a.bestScore);

    res.json({
      message: "Leaderboard retrieved",
      data: leaderboard.slice(0, 50) // Top 50
    });
  } catch (error) {
    console.error("Error retrieving leaderboard:", error);
    res.status(500).json({ message: "Failed to retrieve leaderboard" });
  }
};
