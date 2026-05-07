import express, { Router } from 'express';
import * as communityController from '../controllers/community.controller.js';

const router: Router = express.Router();

router.get('/posts', communityController.getPosts);
router.post('/posts', communityController.createPost);
router.get('/posts/:postId', communityController.getPostById);
router.post('/posts/:postId/upvote', communityController.upvotePost);
router.post('/posts/:postId/downvote', communityController.downvotePost);
router.get('/posts/:postId/replies', communityController.listReplies);
router.post('/posts/:postId/replies', communityController.addReply);
router.get('/cloudinary/signature', communityController.getCloudinarySignature);

export default router;
