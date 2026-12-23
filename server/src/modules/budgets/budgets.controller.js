import { getAuthenticatedUserId } from '../identity/index.js';
import { budgetsService as defaultService } from './budgets.service.js';

export function createBudgetsController(service = defaultService) {
  return {
    async getMonthlyBudget(req, res, next) {
      try {
        const userId = getAuthenticatedUserId(req);
        const query = req.validated?.query ?? req.query;
        const currency = req.auth?.user?.currency ?? req.user?.currency;
        const data = await service.getMonthlyBudgetSummary({
          userId,
          month: query.month,
          currency,
        });
        res.status(200).json({ data });
      } catch (error) {
        next(error);
      }
    },

    async upsertMonthlyBudget(req, res, next) {
      try {
        const userId = getAuthenticatedUserId(req);
        const params = req.validated?.params ?? req.params;
        const body = req.validated?.body ?? req.body;
        const currency = req.auth?.user?.currency ?? req.user?.currency;
        const data = await service.upsertMonthlyBudget({
          userId,
          month: params.month,
          data: body,
          currency,
        });
        res.status(200).json({ data });
      } catch (error) {
        next(error);
      }
    },

    async upsertCategoryBudget(req, res, next) {
      try {
        const userId = getAuthenticatedUserId(req);
        const params = req.validated?.params ?? req.params;
        const body = req.validated?.body ?? req.body;
        const currency = req.auth?.user?.currency ?? req.user?.currency;
        const data = await service.upsertCategoryBudget({
          userId,
          month: params.month,
          categoryId: params.categoryId,
          data: body,
          currency,
        });
        res.status(200).json({ data });
      } catch (error) {
        next(error);
      }
    },

    async deleteCategoryBudget(req, res, next) {
      try {
        const userId = getAuthenticatedUserId(req);
        const params = req.validated?.params ?? req.params;
        await service.deleteCategoryBudget({
          userId,
          month: params.month,
          categoryId: params.categoryId,
        });
        res.status(204).send();
      } catch (error) {
        next(error);
      }
    },
  };
}
