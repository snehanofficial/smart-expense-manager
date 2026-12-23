import { Router } from 'express';
import {
  savingOpportunitiesQuerySchema,
  savingOpportunityParamsSchema,
  updateSavingOpportunitySchema,
} from '@smart-expense-manager/contracts';
import { prisma } from '../../lib/prisma.js';
import { requireSession } from '../../middleware/require-session.js';
import { validate } from '../../middleware/validate.js';
import { createPrismaBudgetSnapshotReader } from '../notifications/budget-snapshot-reader.js';
import { defaultEmailDeliveryService } from '../notifications/email/index.js';
import { createPrismaNotificationRepository } from '../notifications/notifications.repository.js';
import { defaultSavingsGoalsService } from '../savings-goals/index.js';
import { createSavingOpportunitiesController } from './saving-opportunities.controller.js';
import { createPrismaSavingOpportunitiesRepository } from './saving-opportunities.repository.js';
import { createSavingOpportunitiesService } from './saving-opportunities.service.js';

export function createFinancialInsightsRouter({ savingOpportunitiesService } = {}) {
  const service =
    savingOpportunitiesService ??
    createSavingOpportunitiesService({
      repository: createPrismaSavingOpportunitiesRepository(prisma),
      budgetSnapshotReader: createPrismaBudgetSnapshotReader(prisma),
      savingsGoalsService: defaultSavingsGoalsService,
      notificationRepo: createPrismaNotificationRepository(prisma),
      emailDeliveryService: defaultEmailDeliveryService,
    });

  const controller = createSavingOpportunitiesController({ service });
  const router = Router();

  router.get(
    '/saving-opportunities',
    requireSession,
    validate({ query: savingOpportunitiesQuerySchema }),
    controller.getSavingOpportunities
  );

  router.patch(
    '/saving-opportunities/:id',
    requireSession,
    validate({
      params: savingOpportunityParamsSchema,
      body: updateSavingOpportunitySchema,
    }),
    controller.updateSavingOpportunity
  );

  return router;
}

export const defaultSavingOpportunitiesService = createSavingOpportunitiesService({
  repository: createPrismaSavingOpportunitiesRepository(prisma),
  budgetSnapshotReader: createPrismaBudgetSnapshotReader(prisma),
  savingsGoalsService: defaultSavingsGoalsService,
  notificationRepo: createPrismaNotificationRepository(prisma),
  emailDeliveryService: defaultEmailDeliveryService,
});

export const financialInsightsRouter = createFinancialInsightsRouter({
  savingOpportunitiesService: defaultSavingOpportunitiesService,
});
