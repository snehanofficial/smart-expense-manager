import crypto from 'node:crypto';
import express from 'express';
import request from 'supertest';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { ERROR_CODES, budgetSummarySchema } from '@smart-expense-manager/contracts';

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

vi.mock('../../lib/prisma.js', () => ({
  prisma: {},
}));

let budgets;
let createBudgetsRepository;
let AppError;

beforeAll(async () => {
  budgets = await import('./index.js');
  const repoMod = await import('./budgets.repository.js');
  const errorMod = await import('../../utils/app-error.js');
  createBudgetsRepository = repoMod.createBudgetsRepository;
  AppError = errorMod.AppError;
});

const USER_A = 'user-alpha';
const USER_B = 'user-beta';

const CAT_FOOD_ID = '11111111-1111-4111-8111-111111111111';
const CAT_TRANSPORT_ID = '11111111-1111-4111-8111-111111111112';
const CAT_INCOME_ID = '22222222-2222-4222-8222-222222222221';

function makeDecimal(str) {
  return {
    toString: () => str,
    toFixed: (digits = 2) => {
      const [intPart, frac = ''] = str.split('.');
      return `${intPart}.${frac.padEnd(digits, '0').slice(0, digits)}`;
    },
  };
}

function createInMemoryBudgetsPrisma() {
  const monthlyBudgets = [];
  const categoryBudgets = [];

  function hydrate(monthly) {
    if (!monthly) return null;
    return {
      ...monthly,
      categoryBudgets: categoryBudgets
        .filter((cb) => cb.monthlyBudgetId === monthly.id)
        .toSorted((a, b) => a.categoryId.localeCompare(b.categoryId)),
    };
  }

  function findMonthly({ userId, month }) {
    return monthlyBudgets.find(
      (mb) => mb.userId === userId && mb.month.getTime() === month.getTime()
    );
  }

  const client = {
    monthlyBudget: {
      findUnique: vi.fn(async ({ where }) => {
        if (where.id) {
          return hydrate(monthlyBudgets.find((mb) => mb.id === where.id) ?? null);
        }
        return hydrate(findMonthly(where.userId_month) ?? null);
      }),
      upsert: vi.fn(async ({ where, create, update }) => {
        const existing = findMonthly(where.userId_month);
        if (existing) {
          existing.amount = makeDecimal(update.amount);
          existing.updatedAt = new Date('2026-12-23T06:00:00.000Z');
          return hydrate(existing);
        }
        const created = {
          id: crypto.randomUUID(),
          userId: create.userId,
          month: create.month,
          amount: makeDecimal(create.amount),
          createdAt: new Date('2026-12-23T06:00:00.000Z'),
          updatedAt: new Date('2026-12-23T06:00:00.000Z'),
        };
        monthlyBudgets.push(created);
        return hydrate(created);
      }),
    },
    categoryBudget: {
      upsert: vi.fn(async ({ where, create, update }) => {
        const { monthlyBudgetId, categoryId } = where.monthlyBudgetId_categoryId;
        const existing = categoryBudgets.find(
          (cb) => cb.monthlyBudgetId === monthlyBudgetId && cb.categoryId === categoryId
        );
        if (existing) {
          existing.amount = makeDecimal(update.amount);
          existing.updatedAt = new Date('2026-12-23T06:00:00.000Z');
          return { ...existing };
        }
        const created = {
          id: crypto.randomUUID(),
          userId: create.userId,
          monthlyBudgetId: create.monthlyBudgetId,
          categoryId: create.categoryId,
          amount: makeDecimal(create.amount),
          createdAt: new Date('2026-12-23T06:00:00.000Z'),
          updatedAt: new Date('2026-12-23T06:00:00.000Z'),
        };
        categoryBudgets.push(created);
        return { ...created };
      }),
      findFirst: vi.fn(async ({ where }) => {
        const found = categoryBudgets.find(
          (cb) =>
            cb.userId === where.userId &&
            cb.monthlyBudgetId === where.monthlyBudgetId &&
            cb.categoryId === where.categoryId
        );
        return found ? { ...found } : null;
      }),
      deleteMany: vi.fn(async ({ where }) => {
        let count = 0;
        for (let i = categoryBudgets.length - 1; i >= 0; i -= 1) {
          const cb = categoryBudgets[i];
          if (
            cb.userId === where.userId &&
            cb.monthlyBudgetId === where.monthlyBudgetId &&
            cb.categoryId === where.categoryId
          ) {
            categoryBudgets.splice(i, 1);
            count += 1;
          }
        }
        return { count };
      }),
    },
    $transaction: vi.fn(async (fn) => fn(client)),
  };

  return client;
}

function createFakeTransactionsReadService(expenseRows = []) {
  const categories = [
    { id: CAT_FOOD_ID, name: 'Food', type: 'EXPENSE', isDefault: true },
    { id: CAT_TRANSPORT_ID, name: 'Transportation', type: 'EXPENSE', isDefault: true },
    { id: CAT_INCOME_ID, name: 'Allowance', type: 'INCOME', isDefault: true },
  ];

  function filterRows({ userId, from, to }) {
    return expenseRows.filter((row) => row.userId === userId && row.date >= from && row.date <= to);
  }

  return {
    getCategoryMetadata: vi.fn(async ({ type }) =>
      type ? categories.filter((c) => c.type === type) : categories
    ),
    getExpenseTotals: vi.fn(async ({ userId, from, to }) => {
      const rows = filterRows({ userId, from, to });
      const minor = rows.reduce((sum, r) => sum + budgets.decimalToMinor(r.amount), 0n);
      const integer = minor / 100n;
      const frac = (minor % 100n).toString().padStart(2, '0');
      return { from, to, total: `${integer}.${frac}`, transactionCount: rows.length };
    }),
    getExpenseTotalsByCategory: vi.fn(async ({ userId, from, to }) => {
      const rows = filterRows({ userId, from, to });
      const map = new Map();
      let totalMinor = 0n;
      for (const row of rows) {
        const m = budgets.decimalToMinor(row.amount);
        totalMinor += m;
        const prev = map.get(row.categoryId) ?? 0n;
        map.set(row.categoryId, prev + m);
      }
      const categoriesResult = [...map.entries()].map(([categoryId, m]) => ({
        categoryId,
        categoryName: categories.find((c) => c.id === categoryId)?.name ?? 'Unknown',
        total: `${m / 100n}.${(m % 100n).toString().padStart(2, '0')}`,
        transactionCount: rows.filter((r) => r.categoryId === categoryId).length,
      }));
      return {
        from,
        to,
        total: `${totalMinor / 100n}.${(totalMinor % 100n).toString().padStart(2, '0')}`,
        categories: categoriesResult,
      };
    }),
  };
}

function fakeRequireSession(req, _res, next) {
  const userId = req.headers['x-test-user-id'];
  if (!userId) {
    return next(new AppError(401, ERROR_CODES.UNAUTHORIZED, 'Authentication required.'));
  }
  req.auth = {
    userId: String(userId),
    user: { id: String(userId), currency: 'INR' },
    session: { id: 'sess-1' },
  };
  req.user = req.auth.user;
  return next();
}

function createTestApp(service) {
  const app = express();
  app.use(express.json());
  app.use(
    '/api/v1/budgets',
    budgets.createBudgetsRouter({
      requireSessionMiddleware: fakeRequireSession,
      service,
    })
  );
  app.use((err, _req, res, _next) => {
    const statusCode = err instanceof AppError ? err.statusCode : 500;
    const code = err instanceof AppError ? err.code : ERROR_CODES.INTERNAL_ERROR;
    res.status(statusCode).json({
      error: {
        code,
        message: err.message,
        details: err.details ?? [],
      },
    });
  });
  return app;
}

describe('budgets exact decimal calculations', () => {
  it('computes status thresholds accurately at exact boundaries', () => {
    expect(budgets.computeBudgetStatus(0n, null)).toBe('unset');
    expect(budgets.computeBudgetStatus(7999n, 10000n)).toBe('normal');
    expect(budgets.computeBudgetStatus(8000n, 10000n)).toBe('warning');
    expect(budgets.computeBudgetStatus(10000n, 10000n)).toBe('warning');
    expect(budgets.computeBudgetStatus(10001n, 10000n)).toBe('danger');
  });

  it('computes utilization percent and signed remaining money without float drift', () => {
    expect(budgets.computeUtilizationPercent(8000n, 10000n)).toBe('80.00');
    expect(budgets.computeUtilizationPercent(10000n, 30000n)).toBe('33.33');
    expect(budgets.computeUtilizationPercent(12500n, 10000n)).toBe('125.00');
    expect(budgets.computeUtilizationPercent(0n, null)).toBeNull();
    expect(budgets.computeRemainingMoney(10000n, 12550n)).toBe('-25.50');
  });
});

describe('budgets API and public snapshot service', () => {
  let fakePrisma;
  let fakeTxRead;
  let recalculateHook;
  let service;
  let app;

  beforeEach(() => {
    fakePrisma = createInMemoryBudgetsPrisma();
    fakeTxRead = createFakeTransactionsReadService([
      { userId: USER_A, categoryId: CAT_FOOD_ID, amount: '4000.00', date: '2026-12-10' },
      { userId: USER_A, categoryId: CAT_FOOD_ID, amount: '500.50', date: '2026-12-15' },
      { userId: USER_A, categoryId: CAT_TRANSPORT_ID, amount: '1200.00', date: '2026-12-20' },
      { userId: USER_A, categoryId: CAT_FOOD_ID, amount: '900.00', date: '2026-11-28' },
      { userId: USER_B, categoryId: CAT_FOOD_ID, amount: '9999.00', date: '2026-12-12' },
    ]);
    recalculateHook = vi.fn(async () => {});
    service = budgets.createBudgetsService({
      repository: createBudgetsRepository(fakePrisma),
      transactionsReadService: fakeTxRead,
      recalculateForFinancialChange: recalculateHook,
    });
    app = createTestApp(service);
  });

  it('rejects unauthenticated requests', async () => {
    const res = await request(app).get('/api/v1/budgets?month=2026-12');
    expect(res.status).toBe(401);
  });

  it('returns unset summary with actual spend when no budget exists for the month', async () => {
    const res = await request(app)
      .get('/api/v1/budgets?month=2026-12')
      .set('x-test-user-id', USER_A);

    expect(res.status).toBe(200);
    expect(res.body.data).toEqual({
      month: '2026-12',
      currency: 'INR',
      overallLimit: null,
      totalSpent: '5700.50',
      remaining: null,
      utilizationPercent: null,
      status: 'unset',
      allocatedTotal: '0.00',
      allocationExceedsOverall: false,
      categories: [],
    });
    expect(budgetSummarySchema.safeParse(res.body.data).success).toBe(true);
  });

  it('upserts monthly budget with category allocations, flags overallocation, and keeps historical months separate', async () => {
    const decRes = await request(app)
      .put('/api/v1/budgets/2026-12')
      .set('x-test-user-id', USER_A)
      .send({
        amount: '6000.00',
        categoryBudgets: [
          { categoryId: CAT_FOOD_ID, amount: '4000.00' },
          { categoryId: CAT_TRANSPORT_ID, amount: '2500.00' },
        ],
      });

    expect(decRes.status).toBe(200);
    expect(budgetSummarySchema.safeParse(decRes.body.data).success).toBe(true);
    expect(decRes.body.data.overallLimit).toBe('6000.00');
    expect(decRes.body.data.totalSpent).toBe('5700.50');
    expect(decRes.body.data.remaining).toBe('299.50');
    expect(decRes.body.data.utilizationPercent).toBe('95.01');
    expect(decRes.body.data.status).toBe('warning');
    expect(decRes.body.data.allocatedTotal).toBe('6500.00');
    expect(decRes.body.data.allocationExceedsOverall).toBe(true);

    const food = decRes.body.data.categories.find((c) => c.categoryId === CAT_FOOD_ID);
    expect(food.spent).toBe('4500.50');
    expect(food.remaining).toBe('-500.50');
    expect(food.status).toBe('danger');

    expect(recalculateHook).toHaveBeenCalledWith({
      userId: USER_A,
      affectedMonths: ['2026-12'],
      affectedCategoryIds: [CAT_FOOD_ID, CAT_TRANSPORT_ID],
      reason: 'MONTHLY_BUDGET_UPSERTED',
    });

    const novRes = await request(app)
      .get('/api/v1/budgets?month=2026-11')
      .set('x-test-user-id', USER_A);
    expect(novRes.status).toBe(200);
    expect(novRes.body.data.overallLimit).toBeNull();
    expect(novRes.body.data.totalSpent).toBe('900.00');
    expect(novRes.body.data.status).toBe('unset');

    const userBRes = await request(app)
      .get('/api/v1/budgets?month=2026-12')
      .set('x-test-user-id', USER_B);
    expect(userBRes.body.data.overallLimit).toBeNull();
    expect(userBRes.body.data.totalSpent).toBe('9999.00');
  });

  it('upserts and deletes individual category budgets and notifies recalculation hook', async () => {
    const missingMonthly = await request(app)
      .put(`/api/v1/budgets/2026-12/categories/${CAT_FOOD_ID}`)
      .set('x-test-user-id', USER_A)
      .send({ amount: '3000.00' });
    expect(missingMonthly.status).toBe(404);

    await request(app)
      .put('/api/v1/budgets/2026-12')
      .set('x-test-user-id', USER_A)
      .send({ amount: '10000.00' });

    const catRes = await request(app)
      .put(`/api/v1/budgets/2026-12/categories/${CAT_FOOD_ID}`)
      .set('x-test-user-id', USER_A)
      .send({ amount: '5000.00' });
    expect(catRes.status).toBe(200);
    expect(catRes.body.data.categories).toHaveLength(1);
    expect(recalculateHook).toHaveBeenLastCalledWith({
      userId: USER_A,
      affectedMonths: ['2026-12'],
      affectedCategoryIds: [CAT_FOOD_ID],
      reason: 'CATEGORY_BUDGET_UPSERTED',
    });

    const delRes = await request(app)
      .delete(`/api/v1/budgets/2026-12/categories/${CAT_FOOD_ID}`)
      .set('x-test-user-id', USER_A);
    expect(delRes.status).toBe(204);
    expect(recalculateHook).toHaveBeenLastCalledWith({
      userId: USER_A,
      affectedMonths: ['2026-12'],
      affectedCategoryIds: [CAT_FOOD_ID],
      reason: 'CATEGORY_BUDGET_DELETED',
    });
  });

  it('rejects income categories, duplicate allocations, invalid amounts, and unknown fields', async () => {
    const incomeCat = await request(app)
      .put('/api/v1/budgets/2026-12')
      .set('x-test-user-id', USER_A)
      .send({
        amount: '5000.00',
        categoryBudgets: [{ categoryId: CAT_INCOME_ID, amount: '1000.00' }],
      });
    expect(incomeCat.status).toBe(400);

    const dupCat = await request(app)
      .put('/api/v1/budgets/2026-12')
      .set('x-test-user-id', USER_A)
      .send({
        amount: '5000.00',
        categoryBudgets: [
          { categoryId: CAT_FOOD_ID, amount: '1000.00' },
          { categoryId: CAT_FOOD_ID, amount: '2000.00' },
        ],
      });
    expect(dupCat.status).toBe(400);

    const massAssign = await request(app)
      .put('/api/v1/budgets/2026-12')
      .set('x-test-user-id', USER_A)
      .send({ amount: '5000.00', userId: USER_B });
    expect(massAssign.status).toBe(400);

    for (const badAmount of ['0', '0.00', '-100.00', '10.123']) {
      const res = await request(app)
        .put('/api/v1/budgets/2026-12')
        .set('x-test-user-id', USER_A)
        .send({ amount: badAmount });
      expect(res.status).toBe(400);
    }

    const badMonth = await request(app)
      .get('/api/v1/budgets?month=2026-13')
      .set('x-test-user-id', USER_A);
    expect(badMonth.status).toBe(400);
  });

  it('does not roll back committed budget mutations when notification hook throws', async () => {
    const failingService = budgets.createBudgetsService({
      repository: createBudgetsRepository(fakePrisma),
      transactionsReadService: fakeTxRead,
      recalculateForFinancialChange: vi.fn(async () => {
        throw new Error('notification service temporarily unavailable');
      }),
    });

    const snapshot = await failingService.upsertMonthlyBudget({
      userId: USER_A,
      month: '2026-12',
      data: { amount: '8000.00' },
      currency: 'INR',
    });

    expect(snapshot.overallLimit).toBe('8000.00');
  });

  it('validates public getBudgetSnapshot input', async () => {
    await expect(service.getBudgetSnapshot({ userId: '', month: '2026-12' })).rejects.toThrow();
    const snapshot = await service.getBudgetSnapshot({
      userId: USER_A,
      month: '2026-12',
      currency: 'INR',
    });
    expect(snapshot.totalSpent).toBe('5700.50');
  });
});
