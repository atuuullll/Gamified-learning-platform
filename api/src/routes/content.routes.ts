import express, { Router } from 'express';
import * as contentController from '../controllers/content.controller.js';

const router: Router = express.Router();

// General content routes
router.get('/subjects', contentController.getSubjects);
router.get('/me/subjects', contentController.getUserSubjects);
router.get('/missions', contentController.getAllMissions);
router.get('/subjects/:subjectId/chapters', contentController.getChapters);
router.get('/chapters/:chapterId/missions', contentController.getMissions);
router.get('/missions/:id', contentController.getMissionById);
router.post('/generate-mission', contentController.generateMission);

export default router;
