import { Router } from 'express';
import { requireSession as defaultRequireSession } from '../identity/index.js';
import { validate } from '../../middleware/validate.js';
import { createTransactionsController } from './transactions.controller.js';
import {
  validatedCategoryQuerySchema,
  validatedCreateExpenseSchema,
  validatedCreateIncomeSchema,
  validatedExpenseListQuerySchema,
  validatedExpenseParamsSchema,
  validatedIncomeListQuerySchema,
  validatedIncomeParamsSchema,
  validatedUpdateExpenseSchema,
  validatedUpdateIncomeSchema,
} from './transactions.schemas.js';
import { transactionsService as defaultService } from './transactions.service.js';

export function createCategoriesRouter(options = {}) {
  const { requireSessionMiddleware = defaultRequireSession, service = defaultService } = options;
  const controller = createTransactionsController(service);
  const router = Router();

  router.use(requireSessionMiddleware);
  router.get('/', validate({ query: validatedCategoryQuerySchema }), controller.listCategories);

  return router;
}

export function createExpensesRouter(options = {}) {
  const { requireSessionMiddleware = defaultRequireSession, service = defaultService } = options;
  const controller = createTransactionsController(service);
  const router = Router();

  router.use(requireSessionMiddleware);
  router.get('/', validate({ query: validatedExpenseListQuerySchema }), controller.listExpenses);
  router.post('/', validate({ body: validatedCreateExpenseSchema }), controller.createExpense);
  router.get('/:id', validate({ params: validatedExpenseParamsSchema }), controller.getExpenseById);
  router.patch(
    '/:id',
    validate({ params: validatedExpenseParamsSchema, body: validatedUpdateExpenseSchema }),
    controller.updateExpense
  );
  router.delete(
    '/:id',
    validate({ params: validatedExpenseParamsSchema }),
    controller.deleteExpense
  );

  return router;
}

export function createIncomeRouter(options = {}) {
  const { requireSessionMiddleware = defaultRequireSession, service = defaultService } = options;
  const controller = createTransactionsController(service);
  const router = Router();

  router.use(requireSessionMiddleware);
  router.get('/', validate({ query: validatedIncomeListQuerySchema }), controller.listIncome);
  router.post('/', validate({ body: validatedCreateIncomeSchema }), controller.createIncome);
  router.get('/:id', validate({ params: validatedIncomeParamsSchema }), controller.getIncomeById);
  router.patch(
    '/:id',
    validate({ params: validatedIncomeParamsSchema, body: validatedUpdateIncomeSchema }),
    controller.updateIncome
  );
  router.delete('/:id', validate({ params: validatedIncomeParamsSchema }), controller.deleteIncome);

  return router;
}

export function createTransactionsRouters(options = {}) {
  return {
    categoriesRouter: createCategoriesRouter(options),
    expensesRouter: createExpensesRouter(options),
    incomeRouter: createIncomeRouter(options),
  };
}
