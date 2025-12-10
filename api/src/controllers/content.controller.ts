import type { Request, Response } from 'express';
import { DB } from '../db/index.js';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Get all subjects
export const getSubjects = (req: Request, res: Response) => {
  const db = DB.read();
  res.json(db.subjects || []);
};

// Get user's subject progress (for dashboard)
export const getUserSubjects = (req: Request, res: Response) => {
  const uid = req.headers['x-user-id'] as string;
  
  if (!uid) {
    return res.status(401).json({ message: "User not authenticated" });
  }
  
  const db = DB.read();
  // Return all subjects for now (in real app, would track user progress)
  res.json(db.subjects || []);
};

// Get all missions for user dashboard
export const getAllMissions = (req: Request, res: Response) => {
  const uid = req.headers['x-user-id'] as string;
  
  if (!uid) {
    return res.status(401).json({ message: "User not authenticated" });
  }
  
  const db = DB.read();
  // Return recent missions (in real app, would filter by user progress)
  const missions = (db.missions || []).slice(0, 10);
  res.json(missions);
};

export const getChapters = (req: Request, res: Response) => {
  const { subjectId } = req.params;
  
  if (!subjectId) {
    return res.status(400).json({ message: "subjectId is required" });
  }
  
  const db = DB.read();
  const chapters = db.chapters.filter((c: any) => c.subjectId === subjectId);
  res.json(chapters);
};

export const getMissions = (req: Request, res: Response) => {
  const { chapterId } = req.params;
  
  if (!chapterId) {
    return res.status(400).json({ message: "chapterId is required" });
  }
  
  const db = DB.read();
  const missions = db.missions.filter((m: any) => m.chapterId === chapterId);
  res.json(missions);
};

export const getMissionById = (req: Request, res: Response) => {
  const { id } = req.params;
  
  if (!id) {
    return res.status(400).json({ message: "Mission id is required" });
  }
  
  const db = DB.read();
  const mission = db.missions.find((m: any) => m.id === id);
  if (!mission) return res.status(404).json({ message: "Mission not found" });
  res.json(mission);
};

// Generate mission using AI
export const generateMission = async (req: Request, res: Response) => {
  const { topic, gradeLevel, numQuestions, subjectId, chapterId } = req.body;
  
  if (!topic) {
    return res.status(400).json({ message: "Topic is required" });
  }
  
  if (!gradeLevel || typeof gradeLevel !== 'number') {
    return res.status(400).json({ message: "gradeLevel is required and must be a number" });
  }
  
  if (!numQuestions || typeof numQuestions !== 'number' || numQuestions < 1 || numQuestions > 10) {
    return res.status(400).json({ message: "numQuestions must be between 1 and 10" });
  }

  if (!GEMINI_API_KEY) {
    return res.status(500).json({ message: "GEMINI_API_KEY not configured" });
  }

  try {
    const prompt = `
      Create a gamified learning mission for a student in Grade ${gradeLevel} about "${topic}".
      Return ONLY a JSON object with the following structure:
      {
        "title": "Mission Title",
        "description": "Short description",
        "lessonContent": "Detailed educational content about the topic...",
        "quizQuestions": [
          {
            "question": "Question text",
            "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
            "answerIndex": 0
          }
        ] (generate ${numQuestions} questions),
        "gameIdea": {
          "title": "Hands-on Activity Title",
          "materials": ["List of materials"],
          "steps": ["Step 1", "Step 2"]
        }
      }
    `;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API Error: ${response.statusText}`);
    }

    const result = await response.json();
    const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!text) {
      throw new Error("No content generated");
    }

    const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const missionData = JSON.parse(cleanJson);
    
    const db = DB.read();
    const newMission = {
      id: `m-${Date.now()}`,
      chapterId: chapterId || "unsorted",
      ...missionData,
      createdAt: new Date().toISOString()
    };
    
    if (!db.missions) db.missions = [];
    db.missions.push(newMission);
    DB.write(db);

    res.json({ message: "Mission generated", missionId: newMission.id, data: newMission });

  } catch (error: any) {
    console.error("AI Generation Error:", error);
    res.status(500).json({ message: "Failed to generate content", error: error.message });
  }
};
