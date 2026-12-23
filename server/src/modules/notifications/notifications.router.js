import { Router } from 'express';
import {
  notificationListQuerySchema,
  notificationParamsSchema,
} from '@smart-expense-manager/contracts';
import { prisma } from '../../lib/prisma.js';
import { requireSession } from '../../middleware/require-session.js';
import { validate } from '../../middleware/validate.js';
import { createPrismaBudgetSnapshotReader } from './budget-snapshot-reader.js';
import { defaultEmailDeliveryService } from './email/index.js';
import { createNotificationsController } from './notifications.controller.js';
import { createPrismaNotificationRepository } from './notifications.repository.js';
import { createNotificationsService } from './notifications.service.js';

export function createNotificationsRouter({ notificationsService } = {}) {
  const service =
    notificationsService ??
    createNotificationsService({
      notificationRepo: createPrismaNotificationRepository(prisma),
      budgetSnapshotReader: createPrismaBudgetSnapshotReader(prisma),
      emailDeliveryService: defaultEmailDeliveryService,
    });

  const controller = createNotificationsController({ notificationsService: service });
  const router = Router();

  router.get(
    '/',
    requireSession,
    validate({ query: notificationListQuerySchema }),
    controller.listNotifications
  );

  router.patch(
    '/:id/read',
    requireSession,
    validate({ params: notificationParamsSchema }),
    controller.markAsRead
  );

  router.post('/read-all', requireSession, controller.markAllAsRead);

  return router;
}

const defaultNotificationsService = createNotificationsService({
  notificationRepo: createPrismaNotificationRepository(prisma),
  budgetSnapshotReader: createPrismaBudgetSnapshotReader(prisma),
  emailDeliveryService: defaultEmailDeliveryService,
});

export const recalculateForFinancialChange =
  defaultNotificationsService.recalculateForFinancialChange;

export const notificationsRouter = createNotificationsRouter({
  notificationsService: defaultNotificationsService,
});
