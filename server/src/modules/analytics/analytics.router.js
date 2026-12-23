import { Router } from 'express';
import { analyticsQuerySchema } from '@smart-expense-manager/contracts';
import { prisma } from '../../lib/prisma.js';
import { requireSession } from '../../middleware/require-session.js';
import { validate } from '../../middleware/validate.js';
import { createAnalyticsController } from './analytics.controller.js';
import { createAnalyticsService } from './analytics.service.js';
import { createPrismaTransactionReader } from './transaction-reader.js';

export function createAnalyticsRouter({ analyticsService } = {}) {
  const service =
    analyticsService ??
    createAnalyticsService({
      transactionReader: createPrismaTransactionReader(prisma),
    });

  const controller = createAnalyticsController({ analyticsService: service });
  const router = Router();

  router.get(
    '/expenses',
    requireSession,
    validate({ query: analyticsQuerySchema }),
    controller.getExpenseAnalytics
  );

  return router;
}

export const analyticsRouter = createAnalyticsRouter();
