import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { toNodeHandler } from 'better-auth/node';
import { API_PREFIX, AUTH_BASE_PATH, ERROR_CODES } from '@smart-expense-manager/contracts';
import { env } from './config/env.js';
import { httpLogger } from './config/logger.js';
import { auth } from './lib/auth.js';
import { errorHandler } from './middleware/error-handler.js';
import { notFoundHandler } from './middleware/not-found.js';
import { apiRateLimiter, authRateLimiter } from './middleware/rate-limit.js';
import { apiV1Router } from './routes/index.js';
import { AppError } from './utils/app-error.js';

export function createApp() {
  const app = express();

  app.set('trust proxy', env.NODE_ENV === 'production' ? 1 : false);
  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin) {
          return callback(null, true);
        }
        if (env.CLIENT_ORIGIN.includes(origin)) {
          return callback(null, true);
        }
        return callback(new AppError(403, ERROR_CODES.FORBIDDEN, 'Origin is not allowed by CORS.'));
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'Idempotency-Key'],
      exposedHeaders: ['Retry-After', 'X-Idempotent-Replay'],
    })
  );
  app.use(httpLogger);

  app.get('/health', (_req, res) => {
    res.status(200).json({
      status: 'ok',
      service: 'smart-expense-manager-api',
      timestamp: new Date().toISOString(),
    });
  });

  // Mount Better Auth BEFORE express.json() so request streams are not consumed first.
  app.all(`${AUTH_BASE_PATH}/*splat`, authRateLimiter, toNodeHandler(auth));

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: false, limit: '1mb' }));

  app.use(API_PREFIX, apiRateLimiter, apiV1Router);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
