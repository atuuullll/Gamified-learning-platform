import cors from 'cors';
import express from 'express';
import type { Express } from 'express';
import { corsOptions } from '../config/cors.js';
import { isDevelopment } from '../config/env.js';
import { rateLimitMiddleware, sanitizeInputMiddleware, securityHeadersMiddleware } from '../middleware/security.js';
import { apiRouter } from '../routes/index.js';

export function createApp(): Express {
  const app = express();

  app.use(securityHeadersMiddleware);
  app.use(rateLimitMiddleware);
  app.use(sanitizeInputMiddleware);
  app.use(cors(corsOptions));
  app.use(express.json());

  app.use('/api/v1', apiRouter);

  app.get('/', (req, res) => {
    res.send('Backend API is Running with File Persistence!');
  });

  app.use((req, res) => {
    res.status(404).json({ message: 'Endpoint not found' });
  });

  app.use((err: Error & { status?: number }, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
      message: 'Something went wrong!',
      error: isDevelopment ? err.message : undefined,
    });
  });

  return app;
}
