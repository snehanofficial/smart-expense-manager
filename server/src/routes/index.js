import { Router } from 'express';
import { requireSession } from '../middleware/require-session.js';
import { createBudgetsRouter } from '../modules/budgets/index.js';
import { createIdentityRouter } from '../modules/identity/index.js';
import { createTransactionsRouters } from '../modules/transactions/index.js';

export const apiV1Router = Router();

// Protected identity check helper for integration smoke tests.
apiV1Router.get('/session-check', requireSession, (req, res) => {
  res.json({
    data: {
      userId: req.user.id,
      currency: req.user.currency ?? 'INR',
      timezone: req.user.timezone ?? 'Asia/Kolkata',
    },
  });
});

// Mount implemented feature routers using the shared Better Auth session middleware.
const identityRouter = createIdentityRouter({ requireSessionMiddleware: requireSession });
const { categoriesRouter, expensesRouter, incomeRouter } = createTransactionsRouters({
  requireSessionMiddleware: requireSession,
});
const budgetsRouter = createBudgetsRouter({ requireSessionMiddleware: requireSession });

apiV1Router.use('/account', identityRouter);
apiV1Router.use('/categories', categoriesRouter);
apiV1Router.use('/expenses', expensesRouter);
apiV1Router.use('/income', incomeRouter);
apiV1Router.use('/budgets', budgetsRouter);
