import { Router } from 'express';
import { requireSession as defaultRequireSession } from '../identity/index.js';
import { validate } from '../../middleware/validate.js';
import { createBudgetsController } from './budgets.controller.js';
import {
  validatedBudgetMonthParamsSchema,
  validatedBudgetQuerySchema,
  validatedCategoryBudgetParamsSchema,
  validatedUpsertCategoryBudgetBodySchema,
  validatedUpsertMonthlyBudgetSchema,
} from './budgets.schemas.js';
import { budgetsService as defaultService } from './budgets.service.js';

export function createBudgetsRouter(options = {}) {
  const { requireSessionMiddleware = defaultRequireSession, service = defaultService } = options;
  const controller = createBudgetsController(service);
  const router = Router();

  router.use(requireSessionMiddleware);
  router.get('/', validate({ query: validatedBudgetQuerySchema }), controller.getMonthlyBudget);
  router.put(
    '/:month',
    validate({
      params: validatedBudgetMonthParamsSchema,
      body: validatedUpsertMonthlyBudgetSchema,
    }),
    controller.upsertMonthlyBudget
  );
  router.put(
    '/:month/categories/:categoryId',
    validate({
      params: validatedCategoryBudgetParamsSchema,
      body: validatedUpsertCategoryBudgetBodySchema,
    }),
    controller.upsertCategoryBudget
  );
  router.delete(
    '/:month/categories/:categoryId',
    validate({ params: validatedCategoryBudgetParamsSchema }),
    controller.deleteCategoryBudget
  );

  return router;
}
