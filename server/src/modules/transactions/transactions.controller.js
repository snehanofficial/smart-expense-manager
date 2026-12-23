import { getAuthenticatedUserId } from '../identity/index.js';
import { transactionsService as defaultService } from './transactions.service.js';

export function createTransactionsController(service = defaultService) {
  return {
    async listCategories(req, res, next) {
      try {
        const userId = getAuthenticatedUserId(req);
        const query = req.validated?.query ?? req.query;
        const data = await service.listCategories({ userId, type: query.type });
        res.status(200).json({ data });
      } catch (error) {
        next(error);
      }
    },

    async createExpense(req, res, next) {
      try {
        const userId = getAuthenticatedUserId(req);
        const body = req.validated?.body ?? req.body;
        const data = await service.createExpense({ userId, data: body });
        res.status(201).json({ data });
      } catch (error) {
        next(error);
      }
    },

    async listExpenses(req, res, next) {
      try {
        const userId = getAuthenticatedUserId(req);
        const query = req.validated?.query ?? req.query;
        const { items, meta } = await service.listExpenses({ userId, query });
        res.status(200).json({ data: items, meta });
      } catch (error) {
        next(error);
      }
    },

    async getExpenseById(req, res, next) {
      try {
        const userId = getAuthenticatedUserId(req);
        const params = req.validated?.params ?? req.params;
        const data = await service.getExpenseById({ userId, id: params.id });
        res.status(200).json({ data });
      } catch (error) {
        next(error);
      }
    },

    async updateExpense(req, res, next) {
      try {
        const userId = getAuthenticatedUserId(req);
        const params = req.validated?.params ?? req.params;
        const body = req.validated?.body ?? req.body;
        const data = await service.updateExpense({ userId, id: params.id, data: body });
        res.status(200).json({ data });
      } catch (error) {
        next(error);
      }
    },

    async deleteExpense(req, res, next) {
      try {
        const userId = getAuthenticatedUserId(req);
        const params = req.validated?.params ?? req.params;
        await service.deleteExpense({ userId, id: params.id });
        res.status(204).send();
      } catch (error) {
        next(error);
      }
    },

    async createIncome(req, res, next) {
      try {
        const userId = getAuthenticatedUserId(req);
        const body = req.validated?.body ?? req.body;
        const data = await service.createIncome({ userId, data: body });
        res.status(201).json({ data });
      } catch (error) {
        next(error);
      }
    },

    async listIncome(req, res, next) {
      try {
        const userId = getAuthenticatedUserId(req);
        const query = req.validated?.query ?? req.query;
        const { items, meta } = await service.listIncome({ userId, query });
        res.status(200).json({ data: items, meta });
      } catch (error) {
        next(error);
      }
    },

    async getIncomeById(req, res, next) {
      try {
        const userId = getAuthenticatedUserId(req);
        const params = req.validated?.params ?? req.params;
        const data = await service.getIncomeById({ userId, id: params.id });
        res.status(200).json({ data });
      } catch (error) {
        next(error);
      }
    },

    async updateIncome(req, res, next) {
      try {
        const userId = getAuthenticatedUserId(req);
        const params = req.validated?.params ?? req.params;
        const body = req.validated?.body ?? req.body;
        const data = await service.updateIncome({ userId, id: params.id, data: body });
        res.status(200).json({ data });
      } catch (error) {
        next(error);
      }
    },

    async deleteIncome(req, res, next) {
      try {
        const userId = getAuthenticatedUserId(req);
        const params = req.validated?.params ?? req.params;
        await service.deleteIncome({ userId, id: params.id });
        res.status(204).send();
      } catch (error) {
        next(error);
      }
    },
  };
}
