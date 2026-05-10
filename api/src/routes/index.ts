import { Router } from 'express';
import type { Router as ExpressRouter } from 'express';
import authRoutes from './auth.routes.js';
import communityRoutes from './community.routes.js';
import contentRoutes from './content.routes.js';

export const apiRouter: ExpressRouter = Router();

apiRouter.use('/auth', authRoutes);
apiRouter.use('/community', communityRoutes);
apiRouter.use('/content', contentRoutes);
