import { DEFAULT_CURRENCY, DEFAULT_TIMEZONE } from '@smart-expense-manager/contracts';

function getUserContext(req) {
  return {
    userId: req.user.id,
    currency: req.user.currency ?? DEFAULT_CURRENCY,
    timezone: req.user.timezone ?? DEFAULT_TIMEZONE,
  };
}

export function createSavingsGoalsController({ savingsGoalsService }) {
  return {
    async listGoals(req, res, next) {
      try {
        const ctx = getUserContext(req);
        const query = req.validated?.query ?? req.query;
        const result = await savingsGoalsService.listGoals({
          ...ctx,
          status: query.status,
          category: query.category,
          page: query.page,
          limit: query.limit,
        });
        res.json({
          data: result.items,
          meta: result.meta,
        });
      } catch (err) {
        next(err);
      }
    },

    async getGoalById(req, res, next) {
      try {
        const ctx = getUserContext(req);
        const { id } = req.validated?.params ?? req.params;
        const goal = await savingsGoalsService.getGoalById({
          ...ctx,
          goalId: id,
        });
        res.json({ data: goal });
      } catch (err) {
        next(err);
      }
    },

    async createGoal(req, res, next) {
      try {
        const ctx = getUserContext(req);
        const payload = req.validated?.body ?? req.body;
        const goal = await savingsGoalsService.createGoal({
          ...ctx,
          payload,
        });
        res.status(201).json({ data: goal });
      } catch (err) {
        next(err);
      }
    },

    async updateGoal(req, res, next) {
      try {
        const ctx = getUserContext(req);
        const { id } = req.validated?.params ?? req.params;
        const payload = req.validated?.body ?? req.body;
        const goal = await savingsGoalsService.updateGoal({
          ...ctx,
          goalId: id,
          payload,
        });
        res.json({ data: goal });
      } catch (err) {
        next(err);
      }
    },

    async updateGoalStatus(req, res, next) {
      try {
        const ctx = getUserContext(req);
        const { id } = req.validated?.params ?? req.params;
        const { action } = req.validated?.body ?? req.body;
        const goal = await savingsGoalsService.updateGoalStatus({
          ...ctx,
          goalId: id,
          action,
        });
        res.json({ data: goal });
      } catch (err) {
        next(err);
      }
    },

    async deleteGoal(req, res, next) {
      try {
        const { userId } = getUserContext(req);
        const { id } = req.validated?.params ?? req.params;
        const result = await savingsGoalsService.deleteGoal({
          userId,
          goalId: id,
        });
        res.json({ data: result });
      } catch (err) {
        next(err);
      }
    },

    async listContributions(req, res, next) {
      try {
        const { userId } = getUserContext(req);
        const { id } = req.validated?.params ?? req.params;
        const query = req.validated?.query ?? req.query;
        const result = await savingsGoalsService.listContributions({
          userId,
          goalId: id,
          page: query.page,
          limit: query.limit,
        });
        res.json({ data: result.items, meta: result.meta });
      } catch (err) {
        next(err);
      }
    },

    async addContribution(req, res, next) {
      try {
        const ctx = getUserContext(req);
        const { id } = req.validated?.params ?? req.params;
        const payload = req.validated?.body ?? req.body;
        const result = await savingsGoalsService.addContribution({
          ...ctx,
          goalId: id,
          payload,
        });
        res.status(201).json({ data: result });
      } catch (err) {
        next(err);
      }
    },

    async updateContribution(req, res, next) {
      try {
        const ctx = getUserContext(req);
        const { id, contributionId } = req.validated?.params ?? req.params;
        const payload = req.validated?.body ?? req.body;
        const result = await savingsGoalsService.updateContribution({
          ...ctx,
          goalId: id,
          contributionId,
          payload,
        });
        res.json({ data: result });
      } catch (err) {
        next(err);
      }
    },

    async deleteContribution(req, res, next) {
      try {
        const ctx = getUserContext(req);
        const { id, contributionId } = req.validated?.params ?? req.params;
        const result = await savingsGoalsService.deleteContribution({
          ...ctx,
          goalId: id,
          contributionId,
        });
        res.json({ data: result });
      } catch (err) {
        next(err);
      }
    },
  };
}
