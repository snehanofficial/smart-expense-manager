import { Router } from 'express';
import {
  createSavingsContributionSchema,
  createSavingsGoalSchema,
  listSavingsContributionsQuerySchema,
  listSavingsGoalsQuerySchema,
  savingsContributionParamsSchema,
  savingsGoalParamsSchema,
  updateSavingsContributionSchema,
  updateSavingsGoalSchema,
  updateSavingsGoalStatusSchema,
} from '@smart-expense-manager/contracts';
import { prisma } from '../../lib/prisma.js';
import { requireSession } from '../../middleware/require-session.js';
import { validate } from '../../middleware/validate.js';
import { defaultEmailDeliveryService } from '../notifications/email/index.js';
import { createPrismaNotificationRepository } from '../notifications/notifications.repository.js';
import { createSavingsGoalsController } from './savings-goals.controller.js';
import { createPrismaSavingsGoalsRepository } from './savings-goals.repository.js';
import { createSavingsGoalsService } from './savings-goals.service.js';

export function createSavingsGoalsRouter({ savingsGoalsService } = {}) {
  const service =
    savingsGoalsService ??
    createSavingsGoalsService({
      repository: createPrismaSavingsGoalsRepository(prisma),
      notificationRepo: createPrismaNotificationRepository(prisma),
      emailDeliveryService: defaultEmailDeliveryService,
    });

  const controller = createSavingsGoalsController({ savingsGoalsService: service });
  const router = Router();

  router.get(
    '/',
    requireSession,
    validate({ query: listSavingsGoalsQuerySchema }),
    controller.listGoals
  );

  router.post(
    '/',
    requireSession,
    validate({ body: createSavingsGoalSchema }),
    controller.createGoal
  );

  router.get(
    '/:id',
    requireSession,
    validate({ params: savingsGoalParamsSchema }),
    controller.getGoalById
  );

  router.patch(
    '/:id',
    requireSession,
    validate({ params: savingsGoalParamsSchema, body: updateSavingsGoalSchema }),
    controller.updateGoal
  );

  router.patch(
    '/:id/status',
    requireSession,
    validate({ params: savingsGoalParamsSchema, body: updateSavingsGoalStatusSchema }),
    controller.updateGoalStatus
  );

  router.delete(
    '/:id',
    requireSession,
    validate({ params: savingsGoalParamsSchema }),
    controller.deleteGoal
  );

  router.get(
    '/:id/contributions',
    requireSession,
    validate({ params: savingsGoalParamsSchema, query: listSavingsContributionsQuerySchema }),
    controller.listContributions
  );

  router.post(
    '/:id/contributions',
    requireSession,
    validate({ params: savingsGoalParamsSchema, body: createSavingsContributionSchema }),
    controller.addContribution
  );

  router.patch(
    '/:id/contributions/:contributionId',
    requireSession,
    validate({ params: savingsContributionParamsSchema, body: updateSavingsContributionSchema }),
    controller.updateContribution
  );

  router.delete(
    '/:id/contributions/:contributionId',
    requireSession,
    validate({ params: savingsContributionParamsSchema }),
    controller.deleteContribution
  );

  return router;
}

export const defaultSavingsGoalsService = createSavingsGoalsService({
  repository: createPrismaSavingsGoalsRepository(prisma),
  notificationRepo: createPrismaNotificationRepository(prisma),
  emailDeliveryService: defaultEmailDeliveryService,
});

export const savingsGoalsRouter = createSavingsGoalsRouter({
  savingsGoalsService: defaultSavingsGoalsService,
});
