import express from 'express';
import request from 'supertest';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { expenseAnalyticsSchema } from '@smart-expense-manager/contracts';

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
const CATEGORY_TRANSPORT = '22222222-2222-4222-8222-222222222222';
const CATEGORY_ACADEMIC = '33333333-3333-4333-8333-333333333333';

const SYNTHETIC_EXPENSES = [
  // User A - December 2026
  {
    userId: 'user_a',
    categoryId: CATEGORY_FOOD,
    categoryName: 'Food',
    amount: '10.01',
    date: '2026-12-21', // Monday
  },
  {
    userId: 'user_a',
    categoryId: CATEGORY_FOOD,
    categoryName: 'Food',
    amount: '20.02',
    date: '2026-12-21', // Monday
  },
  {
    userId: 'user_a',
    categoryId: CATEGORY_TRANSPORT,
    categoryName: 'Transportation',
    amount: '30.03',
    date: '2026-12-23', // Wednesday
  },
  {
    userId: 'user_a',
    categoryId: CATEGORY_ACADEMIC,
    categoryName: 'Academic',
    amount: '40.00',
    date: '2026-12-27', // Sunday
  },
  // User A - Previous week (2026-12-14 .. 2026-12-20)
  {
    userId: 'user_a',
    categoryId: CATEGORY_FOOD,
    categoryName: 'Food',
    amount: '55.50',
    date: '2026-12-15',
  },
  // User A - November 2026
  {
    userId: 'user_a',
    categoryId: CATEGORY_FOOD,
    categoryName: 'Food',
    amount: '120.00',
    date: '2026-11-10',
  },
  // User A - December 2025 (for Jan 2026 year-boundary test)
  {
    userId: 'user_a',
    categoryId: CATEGORY_FOOD,
    categoryName: 'Food',
    amount: '250.75',
    date: '2025-12-31',
  },
  // User A - January 2026
  {
    userId: 'user_a',
    categoryId: CATEGORY_ACADEMIC,
    categoryName: 'Academic',
    amount: '500.00',
    date: '2026-01-05',
  },
  // User B - should NEVER leak to User A
  {
    userId: 'user_b',
    categoryId: CATEGORY_FOOD,
    categoryName: 'Food',
    amount: '9999.99',
    date: '2026-12-22',
  },
];

let createAnalyticsRouter;
let createAnalyticsService;
let errorHandler;
let notFoundHandler;
let parseMoneyToPaise;
let formatPaiseToMoney;

function createInMemoryTransactionReader(records) {
  return {
    async getExpenseAggregatesForRange({ userId, from, to }) {
      const matching = records.filter(
        (item) => item.userId === userId && item.date >= from && item.date <= to
      );

      const categoryMap = new Map();
      const dateMap = new Map();
      let totalPaise = 0n;

      for (const item of matching) {
        const paise = parseMoneyToPaise(item.amount);
        totalPaise += paise;

        const existingCat = categoryMap.get(item.categoryId) ?? {
          categoryId: item.categoryId,
          categoryName: item.categoryName,
          totalPaise: 0n,
          transactionCount: 0,
        };
        existingCat.totalPaise += paise;
        existingCat.transactionCount += 1;
        categoryMap.set(item.categoryId, existingCat);

        dateMap.set(item.date, (dateMap.get(item.date) ?? 0n) + paise);
      }

      return {
        totalPaise,
        byCategory: [...categoryMap.values()],
        byDate: [...dateMap.entries()].map(([date, paise]) => ({
          date,
          totalPaise: paise,
        })),
      };
    },

    async getExpenseTotalForRange({ userId, from, to }) {
      const matching = records.filter(
        (item) => item.userId === userId && item.date >= from && item.date <= to
      );
      return matching.reduce((sum, item) => sum + parseMoneyToPaise(item.amount), 0n);
    },
  };
}

function buildTestApp(records = SYNTHETIC_EXPENSES) {
  const app = express();
  app.use(express.json());
  const service = createAnalyticsService({
    transactionReader: createInMemoryTransactionReader(records),
  });
  app.use('/api/v1/analytics', createAnalyticsRouter({ analyticsService: service }));
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}

beforeAll(async () => {
  const routerMod = await import('../src/modules/analytics/analytics.router.js');
  const serviceMod = await import('../src/modules/analytics/analytics.service.js');
  const errorMod = await import('../src/middleware/error-handler.js');
  const notFoundMod = await import('../src/middleware/not-found.js');
  const moneyMod = await import('../src/utils/money.js');

  createAnalyticsRouter = routerMod.createAnalyticsRouter;
  createAnalyticsService = serviceMod.createAnalyticsService;
  errorHandler = errorMod.errorHandler;
  notFoundHandler = notFoundMod.notFoundHandler;
  parseMoneyToPaise = moneyMod.parseMoneyToPaise;
  formatPaiseToMoney = moneyMod.formatPaiseToMoney;
});

beforeEach(() => {
  mockGetSession.mockReset();
});

describe('analytics API & service', () => {
  it('rejects unauthenticated requests with 401 UNAUTHORIZED', async () => {
    mockGetSession.mockResolvedValueOnce(null);
    const app = buildTestApp();

    const res = await request(app).get('/api/v1/analytics/expenses?period=monthly&month=2026-12');
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('UNAUTHORIZED');
  });

  it('rejects invalid query parameters with 400 VALIDATION_ERROR', async () => {
    mockGetSession.mockResolvedValue({
      session: { id: 'sess_1' },
      user: { id: 'user_a', currency: 'INR', timezone: 'Asia/Kolkata' },
    });
    const app = buildTestApp();

    const invalidPeriod = await request(app).get('/api/v1/analytics/expenses?period=yearly');
    expect(invalidPeriod.status).toBe(400);
    expect(invalidPeriod.body.error.code).toBe('VALIDATION_ERROR');

    const invalidMonth = await request(app).get(
      '/api/v1/analytics/expenses?period=monthly&month=2026-13'
    );
    expect(invalidMonth.status).toBe(400);
    expect(invalidMonth.body.error.code).toBe('VALIDATION_ERROR');

    const mismatchedWeek = await request(app).get(
      '/api/v1/analytics/expenses?period=monthly&weekStart=2026-12-21'
    );
    expect(mismatchedWeek.status).toBe(400);
    expect(mismatchedWeek.body.error.code).toBe('VALIDATION_ERROR');

    const mismatchedMonth = await request(app).get(
      '/api/v1/analytics/expenses?period=weekly&month=2026-12'
    );
    expect(mismatchedMonth.status).toBe(400);
    expect(mismatchedMonth.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('computes weekly Monday-to-Sunday analytics with decimal precision and user isolation', async () => {
    mockGetSession.mockResolvedValueOnce({
      session: { id: 'sess_1' },
      user: { id: 'user_a', currency: 'INR', timezone: 'Asia/Kolkata' },
    });
    const app = buildTestApp();

    // Pass Wednesday 2026-12-23 -> resolves to Monday 2026-12-21 .. Sunday 2026-12-27
    const res = await request(app).get(
      '/api/v1/analytics/expenses?period=weekly&weekStart=2026-12-23'
    );

    expect(res.status).toBe(200);
    const parsed = expenseAnalyticsSchema.safeParse(res.body.data);
    expect(parsed.success).toBe(true);

    const data = res.body.data;
    expect(data.period).toBe('weekly');
    expect(data.range).toEqual({ from: '2026-12-21', to: '2026-12-27' });
    expect(data.currency).toBe('INR');
    expect(data.timezone).toBe('Asia/Kolkata');

    // 10.01 + 20.02 + 30.03 + 40.00 = 100.06 (User B's 9999.99 is excluded)
    expect(data.totalExpense).toBe('100.06');
    // 100.06 / 7 = 14.29428... -> 14.29
    expect(data.averageDailyExpense).toBe('14.29');
    expect(data.previousPeriodTotal).toBe('55.50');

    expect(data.highestCategory).toEqual({
      categoryId: CATEGORY_ACADEMIC,
      categoryName: 'Academic',
      total: '40.00',
      percentage: '39.98',
      transactionCount: 1,
    });

    // Category totals reconcile with totalExpense
    const categorySumPaise = data.categories.reduce(
      (sum, cat) => sum + parseMoneyToPaise(cat.total),
      0n
    );
    expect(formatPaiseToMoney(categorySumPaise)).toBe(data.totalExpense);

    // 7 Mon-Sun series buckets reconcile with totalExpense
    expect(data.series).toHaveLength(7);
    expect(data.series.map((s) => s.label)).toEqual([
      'Mon',
      'Tue',
      'Wed',
      'Thu',
      'Fri',
      'Sat',
      'Sun',
    ]);
    expect(data.series[0]).toEqual({ label: 'Mon', date: '2026-12-21', total: '30.03' });
    expect(data.series[1]).toEqual({ label: 'Tue', date: '2026-12-22', total: '0.00' });
    expect(data.series[2]).toEqual({ label: 'Wed', date: '2026-12-23', total: '30.03' });
    expect(data.series[6]).toEqual({ label: 'Sun', date: '2026-12-27', total: '40.00' });

    const seriesSumPaise = data.series.reduce((sum, s) => sum + parseMoneyToPaise(s.total), 0n);
    expect(formatPaiseToMoney(seriesSumPaise)).toBe(data.totalExpense);
  });

  it('computes monthly analytics and handles month/year boundaries', async () => {
    mockGetSession.mockResolvedValue({
      session: { id: 'sess_1' },
      user: { id: 'user_a', currency: 'INR', timezone: 'Asia/Kolkata' },
    });
    const app = buildTestApp();

    // January 2026 -> previous period is December 2025
    const janRes = await request(app).get(
      '/api/v1/analytics/expenses?period=monthly&month=2026-01'
    );
    expect(janRes.status).toBe(200);
    expect(janRes.body.data.range).toEqual({ from: '2026-01-01', to: '2026-01-31' });
    expect(janRes.body.data.totalExpense).toBe('500.00');
    expect(janRes.body.data.previousPeriodTotal).toBe('250.75');
    // 500.00 / 31 = 16.12903... -> 16.13
    expect(janRes.body.data.averageDailyExpense).toBe('16.13');
    expect(janRes.body.data.series).toHaveLength(31);

    // Leap year February 2024 -> 29 days
    const febRes = await request(app).get(
      '/api/v1/analytics/expenses?period=monthly&month=2024-02'
    );
    expect(febRes.status).toBe(200);
    expect(febRes.body.data.range).toEqual({ from: '2024-02-01', to: '2024-02-29' });
    expect(febRes.body.data.series).toHaveLength(29);
  });

  it('returns consistent zeroed structure for empty periods', async () => {
    mockGetSession.mockResolvedValueOnce({
      session: { id: 'sess_1' },
      user: { id: 'user_empty', currency: 'INR', timezone: 'Asia/Kolkata' },
    });
    const app = buildTestApp();

    const res = await request(app).get('/api/v1/analytics/expenses?period=monthly&month=2026-12');
    expect(res.status).toBe(200);

    const parsed = expenseAnalyticsSchema.safeParse(res.body.data);
    expect(parsed.success).toBe(true);

    expect(res.body.data).toMatchObject({
      period: 'monthly',
      range: { from: '2026-12-01', to: '2026-12-31' },
      totalExpense: '0.00',
      averageDailyExpense: '0.00',
      highestCategory: null,
      previousPeriodTotal: '0.00',
      categories: [],
    });
    expect(res.body.data.series).toHaveLength(31);
    expect(res.body.data.series.every((bucket) => bucket.total === '0.00')).toBe(true);
  });

  it('isolates data per authenticated user', async () => {
    mockGetSession.mockResolvedValueOnce({
      session: { id: 'sess_2' },
      user: { id: 'user_b', currency: 'INR', timezone: 'Asia/Kolkata' },
    });
    const app = buildTestApp();

    const res = await request(app).get('/api/v1/analytics/expenses?period=monthly&month=2026-12');
    expect(res.status).toBe(200);
    expect(res.body.data.totalExpense).toBe('9999.99');
    expect(res.body.data.categories).toHaveLength(1);
    expect(res.body.data.categories[0].total).toBe('9999.99');
    expect(res.body.data.categories[0].percentage).toBe('100.00');
  });
});
