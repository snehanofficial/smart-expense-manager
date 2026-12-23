import express from 'express';
import request from 'supertest';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { dashboardSummarySchema } from '@smart-expense-manager/contracts';

process.env.NODE_ENV = 'test';
process.env.PORT = '4000';
process.env.LOG_LEVEL = 'silent';
process.env.APP_TIMEZONE = 'Asia/Kolkata';
process.env.DEFAULT_CURRENCY = 'INR';
process.env.DATABASE_URL =
  'postgresql://postgres:postgres@localhost:5432/smart_expense_manager_test?schema=public';
process.env.BETTER_AUTH_SECRET = 'test-only-secret-key-with-at-least-32-characters';
process.env.BETTER_AUTH_URL = 'http://localhost:4000';
process.env.CLIENT_ORIGIN = 'http://localhost:5173';
process.env.TRUSTED_ORIGINS = 'http://localhost:5173';

const mockGetSession = vi.fn();

vi.mock('../src/lib/auth.js', () => ({
  auth: {
    api: {
      getSession: mockGetSession,
    },
  },
}));

vi.mock('better-auth/node', () => ({
  fromNodeHeaders: vi.fn((headers) => headers),
  toNodeHandler: vi.fn(() => (_req, res) => res.status(200).json({ ok: true })),
}));

const CATEGORY_FOOD = '11111111-1111-4111-8111-111111111111';
const CATEGORY_RENT = '22222222-2222-4222-8222-222222222222';
const CATEGORY_SALARY = '33333333-3333-4333-8333-333333333333';

const SYNTHETIC_TRANSACTIONS = [
  // User A - December 2026
  {
    id: 'tx-1',
    userId: 'user_a',
    type: 'income',
    categoryId: CATEGORY_SALARY,
    categoryName: 'Salary',
    amount: '1000.55',
    date: '2026-12-01',
    description: 'Monthly stipend',
    createdAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'tx-2',
    userId: 'user_a',
    type: 'expense',
    categoryId: CATEGORY_FOOD,
    categoryName: 'Food',
    amount: '100.10',
    date: '2026-12-05',
    description: 'Groceries',
    createdAt: '2026-12-05T10:00:00.000Z',
  },
  {
    id: 'tx-3',
    userId: 'user_a',
    type: 'expense',
    categoryId: CATEGORY_FOOD,
    categoryName: 'Food',
    amount: '50.20',
    date: '2026-12-10',
    description: 'Lunch',
    createdAt: '2026-12-10T12:30:00.000Z',
  },
  {
    id: 'tx-4',
    userId: 'user_a',
    type: 'expense',
    categoryId: CATEGORY_RENT,
    categoryName: 'Rent',
    amount: '400.00',
    date: '2026-12-15',
    description: 'Room rent',
    createdAt: '2026-12-15T08:00:00.000Z',
  },
  {
    id: 'tx-5',
    userId: 'user_a',
    type: 'expense',
    categoryId: CATEGORY_FOOD,
    categoryName: 'Food',
    amount: '49.70',
    date: '2026-12-20',
    description: 'Dinner',
    createdAt: '2026-12-20T20:00:00.000Z',
  },
  {
    id: 'tx-6',
    userId: 'user_a',
    type: 'income',
    categoryId: CATEGORY_SALARY,
    categoryName: 'Freelance',
    amount: '200.00',
    date: '2026-12-22',
    description: 'Side project',
    createdAt: '2026-12-22T15:00:00.000Z',
  },
  // Boundary: November 2026 (should not appear in 2026-12)
  {
    id: 'tx-nov',
    userId: 'user_a',
    type: 'expense',
    categoryId: CATEGORY_FOOD,
    categoryName: 'Food',
    amount: '99.99',
    date: '2026-11-30',
    description: 'Nov boundary',
    createdAt: '2026-11-30T23:59:00.000Z',
  },
  // Boundary: January 2027 (should not appear in 2026-12)
  {
    id: 'tx-jan',
    userId: 'user_a',
    type: 'expense',
    categoryId: CATEGORY_FOOD,
    categoryName: 'Food',
    amount: '88.88',
    date: '2027-01-01',
    description: 'Jan boundary',
    createdAt: '2027-01-01T00:01:00.000Z',
  },
  // User C - Deficit month (expenses > income)
  {
    id: 'tx-c1',
    userId: 'user_c',
    type: 'income',
    categoryId: CATEGORY_SALARY,
    categoryName: 'Salary',
    amount: '200.00',
    date: '2026-12-01',
    description: 'Part-time',
    createdAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'tx-c2',
    userId: 'user_c',
    type: 'expense',
    categoryId: CATEGORY_RENT,
    categoryName: 'Rent',
    amount: '350.50',
    date: '2026-12-02',
    description: 'Rent',
    createdAt: '2026-12-02T09:00:00.000Z',
  },
  // User B - should never leak to User A
  {
    id: 'tx-b1',
    userId: 'user_b',
    type: 'income',
    categoryId: CATEGORY_SALARY,
    categoryName: 'Salary',
    amount: '99999.00',
    date: '2026-12-15',
    description: 'User B secret income',
    createdAt: '2026-12-15T09:00:00.000Z',
  },
  {
    id: 'tx-b2',
    userId: 'user_b',
    type: 'expense',
    categoryId: CATEGORY_FOOD,
    categoryName: 'Food',
    amount: '5555.00',
    date: '2026-12-15',
    description: 'User B secret expense',
    createdAt: '2026-12-15T10:00:00.000Z',
  },
];

const SYNTHETIC_NOTIFICATIONS = [
  {
    id: 'notif-1',
    userId: 'user_a',
    type: 'BUDGET_80',
    scope: 'OVERALL',
    budgetPeriod: '2026-12',
    categoryId: null,
    categoryName: null,
    message: 'Overall monthly budget for 2026-12 reached 80%.',
    isRead: false,
    createdAt: '2026-12-20T20:01:00.000Z',
  },
  {
    id: 'notif-2',
    userId: 'user_a',
    type: 'BUDGET_90',
    scope: 'CATEGORY',
    budgetPeriod: '2026-12',
    categoryId: CATEGORY_FOOD,
    categoryName: 'Food',
    message: 'Food budget for 2026-12 reached 90%.',
    isRead: true,
    createdAt: '2026-12-18T10:00:00.000Z',
  },
  {
    id: 'notif-b1',
    userId: 'user_b',
    type: 'BUDGET_EXCEEDED',
    scope: 'OVERALL',
    budgetPeriod: '2026-12',
    categoryId: null,
    categoryName: null,
    message: 'User B secret alert',
    isRead: false,
    createdAt: '2026-12-21T10:00:00.000Z',
  },
];

let createDashboardRouter;
let createDashboardService;
let createAnalyticsService;
let errorHandler;
let notFoundHandler;
let parseMoneyToPaise;
let formatPaiseToMoney;

function createInMemoryDashboardTransactionReader(records) {
  return {
    async getMonthlyTotals({ userId, from, to }) {
      let incomeTotalPaise = 0n;
      let expenseTotalPaise = 0n;

      for (const item of records) {
        if (item.userId !== userId || item.date < from || item.date > to) continue;
        const paise = parseMoneyToPaise(item.amount);
        if (item.type === 'income') incomeTotalPaise += paise;
        else expenseTotalPaise += paise;
      }

      return { incomeTotalPaise, expenseTotalPaise };
    },

    async getRecentTransactions({ userId, from, to, limit = 5 }) {
      return records
        .filter((item) => item.userId === userId && item.date >= from && item.date <= to)
        .toSorted((a, b) => {
          if (b.date !== a.date) return b.date.localeCompare(a.date);
          return b.createdAt.localeCompare(a.createdAt);
        })
        .slice(0, limit)
        .map(({ userId: _owner, ...rest }) => rest);
    },
  };
}

function createInMemoryAnalyticsTransactionReader(records) {
  return {
    async getExpenseAggregatesForRange({ userId, from, to }) {
      const matching = records.filter(
        (item) =>
          item.userId === userId && item.type === 'expense' && item.date >= from && item.date <= to
      );
      const catMap = new Map();
      const dateMap = new Map();
      let totalPaise = 0n;

      for (const item of matching) {
        const paise = parseMoneyToPaise(item.amount);
        totalPaise += paise;
        const existingCat = catMap.get(item.categoryId) ?? {
          categoryId: item.categoryId,
          categoryName: item.categoryName,
          totalPaise: 0n,
          transactionCount: 0,
        };
        existingCat.totalPaise += paise;
        existingCat.transactionCount += 1;
        catMap.set(item.categoryId, existingCat);

        dateMap.set(item.date, (dateMap.get(item.date) ?? 0n) + paise);
      }

      return {
        totalPaise,
        byCategory: Array.from(catMap.values()),
        byDate: Array.from(dateMap.entries()).map(([date, paise]) => ({
          date,
          totalPaise: paise,
        })),
      };
    },

    async getExpenseTotalForRange({ userId, from, to }) {
      return records
        .filter(
          (item) =>
            item.userId === userId &&
            item.type === 'expense' &&
            item.date >= from &&
            item.date <= to
        )
        .reduce((acc, item) => acc + parseMoneyToPaise(item.amount), 0n);
    },
  };
}

function createInMemoryBudgetReader(snapshotsByUserAndMonth) {
  return {
    async getBudgetSnapshotForMonth({ userId, month }) {
      const key = `${userId}:${month}`;
      if (snapshotsByUserAndMonth[key]) {
        return snapshotsByUserAndMonth[key];
      }
      return {
        month,
        currency: 'INR',
        overallLimit: null,
        totalSpent: '0.00',
        categories: [],
      };
    },
  };
}

function createInMemoryNotificationsService(notifications) {
  return {
    async listNotifications({ userId, page = 1, limit = 3 }) {
      const mine = notifications.filter((item) => item.userId === userId);
      const unreadCount = mine.filter((item) => !item.isRead).length;
      return {
        items: mine.slice((page - 1) * limit, page * limit),
        meta: {
          page,
          limit,
          total: mine.length,
          totalPages: mine.length === 0 ? 0 : Math.ceil(mine.length / limit),
          unreadCount,
        },
      };
    },
  };
}

function createTestApp({
  budgetSnapshots = {},
  overrideBudgetReader,
  overrideAnalyticsService,
  overrideNotificationsService,
} = {}) {
  const analyticsService =
    overrideAnalyticsService ??
    createAnalyticsService({
      transactionReader: createInMemoryAnalyticsTransactionReader(SYNTHETIC_TRANSACTIONS),
    });

  const dashboardService = createDashboardService({
    dashboardTransactionReader: createInMemoryDashboardTransactionReader(SYNTHETIC_TRANSACTIONS),
    budgetSnapshotReader: overrideBudgetReader ?? createInMemoryBudgetReader(budgetSnapshots),
    analyticsService,
    notificationsService:
      overrideNotificationsService ?? createInMemoryNotificationsService(SYNTHETIC_NOTIFICATIONS),
  });

  const app = express();
  app.use(express.json());
  app.use('/api/v1/dashboard', createDashboardRouter({ dashboardService }));
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}

describe('Dashboard module (API & service)', () => {
  beforeAll(async () => {
    ({ createDashboardRouter } = await import('../src/modules/dashboard/dashboard.router.js'));
    ({ createDashboardService } = await import('../src/modules/dashboard/dashboard.service.js'));
    ({ createAnalyticsService } = await import('../src/modules/analytics/analytics.service.js'));
    ({ errorHandler } = await import('../src/middleware/error-handler.js'));
    ({ notFoundHandler } = await import('../src/middleware/not-found.js'));
    ({ parseMoneyToPaise, formatPaiseToMoney } = await import('../src/utils/money.js'));
  });

  beforeEach(() => {
    mockGetSession.mockReset();
  });

  it('rejects unauthenticated requests with 401 UNAUTHORIZED', async () => {
    mockGetSession.mockResolvedValue(null);
    const app = createTestApp();

    const res = await request(app).get('/api/v1/dashboard/summary?month=2026-12');

    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('UNAUTHORIZED');
  });

  it('rejects invalid month parameters with 400 VALIDATION_ERROR', async () => {
    mockGetSession.mockResolvedValue({
      user: { id: 'user_a', currency: 'INR', timezone: 'Asia/Kolkata' },
      session: { id: 'sess_1' },
    });
    const app = createTestApp();

    const res = await request(app).get('/api/v1/dashboard/summary?month=2026-13');

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('returns backward-compatible dashboardSummarySchema and rich dashboard sections for user_a', async () => {
    mockGetSession.mockResolvedValue({
      user: { id: 'user_a', currency: 'INR', timezone: 'Asia/Kolkata' },
      session: { id: 'sess_1' },
    });

    const app = createTestApp({
      budgetSnapshots: {
        'user_a:2026-12': {
          month: '2026-12',
          currency: 'INR',
          overallLimit: '750.00',
          totalSpent: '600.00',
          categories: [
            {
              categoryId: CATEGORY_FOOD,
              categoryName: 'Food',
              limit: '180.00',
              spent: '200.00',
            },
            {
              categoryId: CATEGORY_RENT,
              categoryName: 'Rent',
              limit: '500.00',
              spent: '400.00',
            },
          ],
        },
      },
    });

    const res = await request(app).get('/api/v1/dashboard/summary?month=2026-12');

    expect(res.status).toBe(200);
    expect(dashboardSummarySchema.safeParse(res.body.data).success).toBe(true);

    const data = res.body.data;
    expect(data.month).toBe('2026-12');
    expect(data.range).toEqual({ from: '2026-12-01', to: '2026-12-31' });
    expect(data.currency).toBe('INR');
    expect(data.timezone).toBe('Asia/Kolkata');

    // 1000.55 + 200.00 = 1200.55; 100.10 + 50.20 + 400.00 + 49.70 = 600.00
    expect(data.incomeTotal).toBe('1200.55');
    expect(data.expenseTotal).toBe('600.00');
    expect(data.balance).toBe('600.55');
    expect(data.savings).toBe('600.55');

    // Budget: 600 / 750 = 80.00% -> warning
    expect(data.budgetStatus).toBe('warning');
    expect(data.budgetUtilizationPercent).toBe('80.00');
    expect(data.budget.remaining).toBe('150.00');
    expect(data.budget.categories).toHaveLength(2);
    expect(data.budget.categories[0]).toMatchObject({
      categoryName: 'Food',
      remaining: '-20.00',
      status: 'danger',
    });
    expect(data.budget.categories[1]).toMatchObject({
      categoryName: 'Rent',
      remaining: '100.00',
      utilizationPercent: '80.00',
      status: 'warning',
    });

    // Recent transactions bounded to 5, newest first, user_a only
    expect(data.recentTransactions).toHaveLength(5);
    expect(data.recentTransactions[0].id).toBe('tx-6');
    expect(data.recentTransactions.some((tx) => tx.id === 'tx-b1' || tx.id === 'tx-nov')).toBe(
      false
    );

    // Category breakdown reconciles with expenseTotal
    const catSumPaise = data.categoryBreakdown.reduce(
      (sum, item) => sum + parseMoneyToPaise(item.total),
      0n
    );
    expect(formatPaiseToMoney(catSumPaise)).toBe(data.expenseTotal);

    // Notifications scoped to user_a
    expect(data.unreadNotificationCount).toBe(1);
    expect(data.notifications.latest).toHaveLength(2);
    expect(data.degradedModules).toEqual([]);
  });

  it('handles deficit balance/savings when expenses exceed income', async () => {
    mockGetSession.mockResolvedValue({
      user: { id: 'user_c', currency: 'INR', timezone: 'Asia/Kolkata' },
      session: { id: 'sess_c' },
    });
    const app = createTestApp();

    const res = await request(app).get('/api/v1/dashboard/summary?month=2026-12');

    expect(res.status).toBe(200);
    expect(res.body.data.incomeTotal).toBe('200.00');
    expect(res.body.data.expenseTotal).toBe('350.50');
    expect(res.body.data.balance).toBe('-150.50');
    expect(res.body.data.savings).toBe('-150.50');
  });

  it('handles empty account with no transactions, budgets, or notifications', async () => {
    mockGetSession.mockResolvedValue({
      user: { id: 'user_empty', currency: 'INR', timezone: 'Asia/Kolkata' },
      session: { id: 'sess_empty' },
    });
    const app = createTestApp();

    const res = await request(app).get('/api/v1/dashboard/summary?month=2026-12');

    expect(res.status).toBe(200);
    expect(dashboardSummarySchema.safeParse(res.body.data).success).toBe(true);
    expect(res.body.data).toMatchObject({
      incomeTotal: '0.00',
      expenseTotal: '0.00',
      balance: '0.00',
      savings: '0.00',
      budgetStatus: 'unset',
      budgetUtilizationPercent: null,
      unreadNotificationCount: 0,
      recentTransactions: [],
      categoryBreakdown: [],
    });
    expect(res.body.data.budget.overallLimit).toBeNull();
    expect(res.body.data.budget.remaining).toBeNull();
    expect(res.body.data.notifications.latest).toEqual([]);
  });

  it('degrades gracefully when optional modules (budgets, analytics, notifications) fail', async () => {
    mockGetSession.mockResolvedValue({
      user: { id: 'user_a', currency: 'INR', timezone: 'Asia/Kolkata' },
      session: { id: 'sess_1' },
    });

    const app = createTestApp({
      overrideBudgetReader: {
        async getBudgetSnapshotForMonth() {
          throw new Error('Budget service unavailable');
        },
      },
      overrideAnalyticsService: {
        async getExpenseAnalytics() {
          throw new Error('Analytics service unavailable');
        },
      },
      overrideNotificationsService: {
        async listNotifications() {
          throw new Error('Notifications service unavailable');
        },
      },
    });

    const res = await request(app).get('/api/v1/dashboard/summary?month=2026-12');

    expect(res.status).toBe(200);
    expect(dashboardSummarySchema.safeParse(res.body.data).success).toBe(true);
    expect(res.body.data.incomeTotal).toBe('1200.55');
    expect(res.body.data.expenseTotal).toBe('600.00');
    expect(res.body.data.balance).toBe('600.55');
    expect(res.body.data.budgetStatus).toBe('unset');
    expect(res.body.data.categoryBreakdown).toEqual([]);
    expect(res.body.data.unreadNotificationCount).toBe(0);
    expect(res.body.data.degradedModules).toEqual(['budgets', 'analytics', 'notifications']);
  });
});
