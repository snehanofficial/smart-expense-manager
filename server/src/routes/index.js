import { Router } from 'express';
import { createIdempotencyMiddleware } from '../middleware/idempotency.js';
import { requireSession } from '../middleware/require-session.js';
import { analyticsRouter } from '../modules/analytics/analytics.router.js';
import { createBudgetsRouter, createBudgetsService } from '../modules/budgets/index.js';
import { dashboardRouter } from '../modules/dashboard/dashboard.router.js';
import { createIdentityRouter } from '../modules/identity/index.js';
import {
  notificationsRouter,
  recalculateForFinancialChange,
} from '../modules/notifications/notifications.router.js';
import { savingsGoalsRouter } from '../modules/savings-goals/index.js';
import { financialInsightsRouter } from '../modules/financial-insights/index.js';
import { createForesightRouter, createForesightService } from '../modules/foresight/index.js';
import {
  createCaptureRouter,
  createCaptureService,
  createTransactionsRouters,
  createTransactionsService,
  transactionsReadService,
} from '../modules/transactions/index.js';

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
const transactionsService = createTransactionsService({
  onExpenseChange: recalculateForFinancialChange,
});
const { categoriesRouter, expensesRouter, incomeRouter } = createTransactionsRouters({
  requireSessionMiddleware: requireSession,
  service: transactionsService,
});
const budgetsService = createBudgetsService({
  recalculateForFinancialChange,
});
const budgetsRouter = createBudgetsRouter({
  requireSessionMiddleware: requireSession,
  service: budgetsService,
});
const foresightService = createForesightService({
  transactionsReadService,
  budgetsService,
});
const foresightRouter = createForesightRouter({
  requireSessionMiddleware: requireSession,
  foresightService,
});
const captureService = createCaptureService({
  transactionsReadService,
  onExpenseChange: recalculateForFinancialChange,
});
const captureRouter = createCaptureRouter({
  requireSessionMiddleware: requireSession,
  captureService,
});

const idempotency = createIdempotencyMiddleware();

apiV1Router.use('/account', requireSession, idempotency, identityRouter);
apiV1Router.use('/categories', categoriesRouter);
apiV1Router.use('/expenses', requireSession, idempotency, expensesRouter);
apiV1Router.use('/income', requireSession, idempotency, incomeRouter);
apiV1Router.use('/budgets', requireSession, idempotency, budgetsRouter);
apiV1Router.use('/analytics', analyticsRouter);
apiV1Router.use('/dashboard', dashboardRouter);
apiV1Router.use('/notifications', requireSession, idempotency, notificationsRouter);
apiV1Router.use('/savings-goals', requireSession, idempotency, savingsGoalsRouter);
apiV1Router.use('/financial-insights', requireSession, idempotency, financialInsightsRouter);
apiV1Router.use('/foresight', requireSession, idempotency, foresightRouter);
apiV1Router.use('/capture', requireSession, idempotency, captureRouter);
