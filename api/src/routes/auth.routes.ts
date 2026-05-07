import express, { Router } from 'express';
import * as authController from '../controllers/auth.controller.js';

const router: Router = express.Router();

router.post('/user/signup', authController.signup);
router.post('/user/signin', authController.signin);
router.get('/user/session', authController.getSession);
router.post('/user/logout', authController.logout);
router.post('/user/onboarding', authController.onboarding);

export default router;
