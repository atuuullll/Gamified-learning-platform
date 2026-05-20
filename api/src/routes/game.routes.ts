import express, { Router } from 'express';
import * as gameController from '../controllers/game.controller.js';

const router: Router = express.Router();

// Submit game result
router.post('/results', gameController.submitGameResult);

// Get user's game statistics
router.get('/stats', gameController.getUserGameStats);

// Get leaderboard for a specific game
router.get('/leaderboard/:gameName', gameController.getGameLeaderboard);

export default router;
