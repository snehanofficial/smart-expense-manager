import { Router } from 'express';
import { dashboardQuerySchema } from '@smart-expense-manager/contracts';
import { prisma } from '../../lib/prisma.js';
import { requireSession } from '../../middleware/require-session.js';
import { validate } from '../../middleware/validate.js';
import { createAnalyticsService } from '../analytics/analytics.service.js';
import { createPrismaTransactionReader } from '../analytics/transaction-reader.js';
import { createPrismaBudgetSnapshotReader } from '../notifications/budget-snapshot-reader.js';
import { createPrismaNotificationRepository } from '../notifications/notifications.repository.js';
import { createNotificationsService } from '../notifications/notifications.service.js';
import { defaultSavingsGoalsService } from '../savings-goals/index.js';
import { createPrismaDashboardTransactionReader } from './dashboard-transaction-reader.js';
import { createDashboardController } from './dashboard.controller.js';
import { createDashboardService } from './dashboard.service.js';

export function createDashboardRouter({ dashboardService } = {}) {
  const analyticsService = createAnalyticsService({
    transactionReader: createPrismaTransactionReader(prisma),
  });
  const notificationsService = createNotificationsService({
    notificationRepo: createPrismaNotificationRepository(prisma),
    budgetSnapshotReader: createPrismaBudgetSnapshotReader(prisma),
  });

  const service =
    dashboardService ??
    createDashboardService({
      dashboardTransactionReader: createPrismaDashboardTransactionReader(prisma),
      budgetSnapshotReader: createPrismaBudgetSnapshotReader(prisma),
      analyticsService,
      notificationsService,
      savingsGoalsService: defaultSavingsGoalsService,
    });

  const controller = createDashboardController({ dashboardService: service });
  const router = Router();

  router.get(
    '/summary',
    requireSession,
    validate({ query: dashboardQuerySchema }),
    controller.getDashboardSummary
  );

  return router;
}

export const dashboardRouter = createDashboardRouter();
