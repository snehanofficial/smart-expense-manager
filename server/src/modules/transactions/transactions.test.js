import crypto from 'node:crypto';
import express from 'express';
import request from 'supertest';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { ERROR_CODES } from '@smart-expense-manager/contracts';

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

let transactions;
let createTransactionsRepository;
let AppError;

beforeAll(async () => {
  transactions = await import('./index.js');
  const repoMod = await import('./transactions.repository.js');
  const errorMod = await import('../../utils/app-error.js');
  createTransactionsRepository = repoMod.createTransactionsRepository;
  AppError = errorMod.AppError;
});

const USER_A = 'user-alpha';
const USER_B = 'user-beta';

const CAT_FOOD_ID = '11111111-1111-4111-8111-111111111111';
const CAT_TRANSPORT_ID = '11111111-1111-4111-8111-111111111112';
const CAT_CUSTOM_B_EXPENSE_ID = '11111111-1111-4111-8111-111111111119';
const CAT_ALLOWANCE_ID = '22222222-2222-4222-8222-222222222221';
const CAT_FREELANCE_ID = '22222222-2222-4222-8222-222222222222';
const MISSING_UUID = '99999999-9999-4999-8999-999999999999';

function makeSeedCategories() {
  return [
    {
      id: CAT_FOOD_ID,
      userId: null,
      name: 'Food',
      type: 'EXPENSE',
      isDefault: true,
      createdAt: new Date('2026-12-01T00:00:00.000Z'),
    },
    {
      id: CAT_TRANSPORT_ID,
      userId: null,
      name: 'Transportation',
      type: 'EXPENSE',
      isDefault: true,
      createdAt: new Date('2026-12-01T00:00:00.000Z'),
    },
    {
      id: CAT_CUSTOM_B_EXPENSE_ID,
      userId: USER_B,
      name: 'Beta Private',
      type: 'EXPENSE',
      isDefault: false,
      createdAt: new Date('2026-12-01T00:00:00.000Z'),
    },
    {
      id: CAT_ALLOWANCE_ID,
      userId: null,
      name: 'Allowance',
      type: 'INCOME',
      isDefault: true,
      createdAt: new Date('2026-12-01T00:00:00.000Z'),
    },
    {
      id: CAT_FREELANCE_ID,
      userId: null,
      name: 'Freelancing',
      type: 'INCOME',
      isDefault: true,
      createdAt: new Date('2026-12-01T00:00:00.000Z'),
    },
  ];
}

function createFakeDecimal(str) {
  return {
    toString: () => str,
    toFixed: (digits = 2) => {
      const [intPart, frac = ''] = str.split('.');
      return `${intPart}.${frac.padEnd(digits, '0').slice(0, digits)}`;
    },
  };
}

function matchesWhere(record, where = {}) {
  if (where.id && record.id !== where.id) return false;
  if (where.userId !== undefined && record.userId !== where.userId) return false;
  if (where.type && record.type !== where.type) return false;
  if (where.categoryId && record.categoryId !== where.categoryId) return false;

  if (where.OR) {
    const anyMatch = where.OR.some((clause) => matchesWhere(record, clause));
    if (!anyMatch) return false;
  }

  if (where.isDefault !== undefined && record.isDefault !== where.isDefault) return false;

  if (where.date) {
    const ts = record.date.getTime();
    if (where.date.gte && ts < where.date.gte.getTime()) return false;
    if (where.date.lte && ts > where.date.lte.getTime()) return false;
  }

  if (where.description?.contains) {
    const needle = where.description.contains.toLowerCase();
    if (!record.description.toLowerCase().includes(needle)) return false;
  }

  return true;
}

function sortRecords(records, orderBy = []) {
  return [...records].toSorted((a, b) => {
    for (const rule of orderBy) {
      const [field, direction] = Object.entries(rule)[0];
      const factor = direction === 'asc' ? 1 : -1;
      let cmp = 0;

      if (field === 'date' || field === 'createdAt') {
        cmp = a[field].getTime() - b[field].getTime();
      } else if (field === 'amount') {
        const minA = transactions.parseNonNegativeMoneyToMinor(a.amount.toString());
        const minB = transactions.parseNonNegativeMoneyToMinor(b.amount.toString());
        cmp = minA < minB ? -1 : minA > minB ? 1 : 0;
      } else {
        cmp = String(a[field]).localeCompare(String(b[field]));
      }

      if (cmp !== 0) return cmp * factor;
    }
    return 0;
  });
}

function createInMemoryPrisma(initialCategories = makeSeedCategories()) {
  const categories = [...initialCategories];
  const expenses = [];
  const income = [];
  let seq = 0;

  function withCategory(row) {
    const category = categories.find((c) => c.id === row.categoryId);
    return {
      ...row,
      category: category
        ? {
            id: category.id,
            name: category.name,
            type: category.type,
            isDefault: category.isDefault,
          }
        : null,
    };
  }

  function makeTable(store) {
    return {
      create: vi.fn(async ({ data }) => {
        seq += 1;
        const createdAt = new Date(Date.UTC(2026, 11, 23, 10, 0, seq));
        const row = {
          id: crypto.randomUUID(),
          userId: data.userId,
          categoryId: data.categoryId,
          amount: createFakeDecimal(data.amount),
          date: data.date,
          description: data.description ?? '',
          createdAt,
          updatedAt: createdAt,
        };
        store.push(row);
        return withCategory(row);
      }),
      findMany: vi.fn(async ({ where, orderBy, skip = 0, take }) => {
        const filtered = sortRecords(
          store.filter((row) => matchesWhere(row, where)),
          orderBy
        );
        const sliced =
          take === undefined ? filtered.slice(skip) : filtered.slice(skip, skip + take);
        return sliced.map(withCategory);
      }),
      count: vi.fn(async ({ where }) => store.filter((row) => matchesWhere(row, where)).length),
      findFirst: vi.fn(async ({ where }) => {
        const found = store.find((row) => matchesWhere(row, where));
        return found ? withCategory(found) : null;
      }),
      update: vi.fn(async ({ where, data }) => {
        const idx = store.findIndex((row) => row.id === where.id && row.userId === where.userId);
        if (idx === -1) throw new Error('Record not found');
        const current = store[idx];
        const next = {
          ...current,
          ...(data.categoryId !== undefined ? { categoryId: data.categoryId } : {}),
          ...(data.amount !== undefined ? { amount: createFakeDecimal(data.amount) } : {}),
          ...(data.date !== undefined ? { date: data.date } : {}),
          ...(data.description !== undefined ? { description: data.description } : {}),
          updatedAt: new Date(current.updatedAt.getTime() + 1000),
        };
        store[idx] = next;
        return withCategory(next);
      }),
      delete: vi.fn(async ({ where }) => {
        const idx = store.findIndex((row) => row.id === where.id && row.userId === where.userId);
        if (idx === -1) throw new Error('Record not found');
        const [removed] = store.splice(idx, 1);
        return withCategory(removed);
      }),
    };
  }

  return {
    category: {
      findMany: vi.fn(async ({ where }) =>
        categories
          .filter((row) => matchesWhere(row, where))
          .toSorted(
            (a, b) => Number(b.isDefault) - Number(a.isDefault) || a.name.localeCompare(b.name)
          )
      ),
      findFirst: vi.fn(
        async ({ where }) => categories.find((row) => matchesWhere(row, where)) ?? null
      ),
    },
    expense: makeTable(expenses),
    income: makeTable(income),
    _stores: { categories, expenses, income },
  };
}

function fakeRequireSession(req, _res, next) {
  const userId = req.headers['x-test-user-id'];
  if (!userId) {
    return next(new AppError(401, ERROR_CODES.UNAUTHORIZED, 'Authentication is required.'));
  }
  req.auth = { userId: String(userId), user: { id: String(userId) }, session: { id: 'sess-1' } };
  req.user = req.auth.user;
  return next();
}

function createTestApp({ service }) {
  const app = express();
  app.use(express.json());

  const { categoriesRouter, expensesRouter, incomeRouter } = transactions.createTransactionsRouters(
    {
      requireSessionMiddleware: fakeRequireSession,
      service,
    }
  );

  app.use('/api/v1/categories', categoriesRouter);
  app.use('/api/v1/expenses', expensesRouter);
  app.use('/api/v1/income', incomeRouter);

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

describe('transactions money & date helpers', () => {
  it('handles exact fractional and large decimal arithmetic without floating-point drift', () => {
    expect(transactions.sumMoneyValues(['0.10', '0.20'])).toBe('0.30');
    expect(transactions.sumMoneyValues(['999999999999.99', '0.01'])).toBe('1000000000000.00');
    expect(transactions.formatMinorToMoney(transactions.parsePositiveMoneyToMinor('42.5'))).toBe(
      '42.50'
    );
  });

  it('rejects zero, negative, and excess-precision amounts', () => {
    expect(() => transactions.parsePositiveMoneyToMinor('0')).toThrow();
    expect(() => transactions.parsePositiveMoneyToMinor('0.00')).toThrow();
    expect(() => transactions.parsePositiveMoneyToMinor('-10.00')).toThrow();
    expect(() => transactions.parsePositiveMoneyToMinor('10.123')).toThrow();
    expect(() => transactions.parsePositiveMoneyToMinor('1000000000000.00')).toThrow();
  });

  it('computes month boundaries and Monday-start week buckets accurately', () => {
    expect(transactions.getMonthDateRange('2026-02')).toEqual({
      from: '2026-02-01',
      to: '2026-02-28',
    });
    expect(transactions.getMonthDateRange('2024-02')).toEqual({
      from: '2024-02-01',
      to: '2024-02-29',
    });
    // 2026-12-23 is Wednesday -> Monday is 2026-12-21
    expect(transactions.getWeekStartDateOnly('2026-12-23')).toBe('2026-12-21');
    // 2026-12-27 is Sunday -> still belongs to Monday 2026-12-21
    expect(transactions.getWeekStartDateOnly('2026-12-27')).toBe('2026-12-21');
  });
});

describe('transactions API & business rules', () => {
  let fakePrisma;
  let repository;
  let service;
  let readService;
  let onExpenseChange;
  let app;

  beforeEach(() => {
    fakePrisma = createInMemoryPrisma();
    repository = createTransactionsRepository(fakePrisma);
    onExpenseChange = vi.fn(async () => {});
    service = transactions.createTransactionsService({ repository, onExpenseChange });
    readService = transactions.createTransactionsReadService({ repository });
    app = createTestApp({ service });
  });

  it('rejects unauthenticated requests across categories, expenses, and income', async () => {
    const catRes = await request(app).get('/api/v1/categories');
    const expRes = await request(app).get('/api/v1/expenses');
    const incRes = await request(app).get('/api/v1/income');

    expect(catRes.status).toBe(401);
    expect(expRes.status).toBe(401);
    expect(incRes.status).toBe(401);
  });

  it('lists accessible categories filtered by type and excludes other users private categories', async () => {
    const allRes = await request(app).get('/api/v1/categories').set('x-test-user-id', USER_A);
    expect(allRes.status).toBe(200);
    expect(allRes.body.data.map((c) => c.name)).toContain('Food');
    expect(allRes.body.data.map((c) => c.name)).toContain('Allowance');
    expect(allRes.body.data.map((c) => c.name)).not.toContain('Beta Private');

    const expOnly = await request(app)
      .get('/api/v1/categories?type=EXPENSE')
      .set('x-test-user-id', USER_A);
    expect(expOnly.status).toBe(200);
    expect(expOnly.body.data.every((c) => c.type === 'EXPENSE')).toBe(true);
  });

  it('creates, retrieves, updates, and deletes expenses and triggers change hook with old/new scope', async () => {
    const createRes = await request(app)
      .post('/api/v1/expenses')
      .set('x-test-user-id', USER_A)
      .send({
        categoryId: CAT_FOOD_ID,
        amount: '245.5',
        date: '2026-12-23',
        description: 'Lunch at canteen',
      });

    expect(createRes.status).toBe(201);
    expect(createRes.body.data.amount).toBe('245.50');
    expect(createRes.body.data.userId).toBe(USER_A);
    expect(createRes.body.data.categoryName).toBe('Food');
    expect(onExpenseChange).toHaveBeenCalledWith({
      userId: USER_A,
      affectedMonths: ['2026-12'],
      affectedCategoryIds: [CAT_FOOD_ID],
      reason: 'EXPENSE_CREATED',
    });

    const id = createRes.body.data.id;

    const getRes = await request(app).get(`/api/v1/expenses/${id}`).set('x-test-user-id', USER_A);
    expect(getRes.status).toBe(200);
    expect(getRes.body.data.description).toBe('Lunch at canteen');

    const patchRes = await request(app)
      .patch(`/api/v1/expenses/${id}`)
      .set('x-test-user-id', USER_A)
      .send({
        categoryId: CAT_TRANSPORT_ID,
        date: '2026-11-30',
        amount: '300.00',
      });

    expect(patchRes.status).toBe(200);
    expect(patchRes.body.data.amount).toBe('300.00');
    expect(patchRes.body.data.categoryName).toBe('Transportation');
    expect(onExpenseChange).toHaveBeenLastCalledWith({
      userId: USER_A,
      affectedMonths: ['2026-11', '2026-12'],
      affectedCategoryIds: [CAT_FOOD_ID, CAT_TRANSPORT_ID],
      reason: 'EXPENSE_UPDATED',
    });

    const deleteRes = await request(app)
      .delete(`/api/v1/expenses/${id}`)
      .set('x-test-user-id', USER_A);
    expect(deleteRes.status).toBe(204);
    expect(onExpenseChange).toHaveBeenLastCalledWith({
      userId: USER_A,
      affectedMonths: ['2026-11'],
      affectedCategoryIds: [CAT_TRANSPORT_ID],
      reason: 'EXPENSE_DELETED',
    });

    const afterDelete = await request(app)
      .get(`/api/v1/expenses/${id}`)
      .set('x-test-user-id', USER_A);
    expect(afterDelete.status).toBe(404);
  });

  it('prevents cross-user read, update, and delete without leaking record existence', async () => {
    const createRes = await request(app)
      .post('/api/v1/expenses')
      .set('x-test-user-id', USER_A)
      .send({
        categoryId: CAT_FOOD_ID,
        amount: '150.00',
        date: '2026-12-23',
        description: 'Private alpha meal',
      });

    const id = createRes.body.data.id;

    const getRes = await request(app).get(`/api/v1/expenses/${id}`).set('x-test-user-id', USER_B);
    const patchRes = await request(app)
      .patch(`/api/v1/expenses/${id}`)
      .set('x-test-user-id', USER_B)
      .send({ amount: '999.00' });
    const delRes = await request(app)
      .delete(`/api/v1/expenses/${id}`)
      .set('x-test-user-id', USER_B);
    const missingRes = await request(app)
      .get(`/api/v1/expenses/${MISSING_UUID}`)
      .set('x-test-user-id', USER_B);

    expect(getRes.status).toBe(404);
    expect(patchRes.status).toBe(404);
    expect(delRes.status).toBe(404);
    expect(missingRes.status).toBe(404);
  });

  it('rejects wrong category type, inaccessible category, client-supplied userId, invalid amounts, and bad date ranges', async () => {
    const wrongType = await request(app)
      .post('/api/v1/expenses')
      .set('x-test-user-id', USER_A)
      .send({
        categoryId: CAT_ALLOWANCE_ID,
        amount: '100.00',
        date: '2026-12-23',
      });
    expect(wrongType.status).toBe(400);

    const otherUserCat = await request(app)
      .post('/api/v1/expenses')
      .set('x-test-user-id', USER_A)
      .send({
        categoryId: CAT_CUSTOM_B_EXPENSE_ID,
        amount: '100.00',
        date: '2026-12-23',
      });
    expect(otherUserCat.status).toBe(400);

    const massAssign = await request(app)
      .post('/api/v1/expenses')
      .set('x-test-user-id', USER_A)
      .send({
        categoryId: CAT_FOOD_ID,
        amount: '100.00',
        date: '2026-12-23',
        userId: USER_B,
      });
    expect(massAssign.status).toBe(400);

    for (const badAmount of ['0', '0.00', '-15.00', '12.345', 'abc']) {
      const res = await request(app).post('/api/v1/expenses').set('x-test-user-id', USER_A).send({
        categoryId: CAT_FOOD_ID,
        amount: badAmount,
        date: '2026-12-23',
      });
      expect(res.status).toBe(400);
    }

    const badDate = await request(app).post('/api/v1/expenses').set('x-test-user-id', USER_A).send({
      categoryId: CAT_FOOD_ID,
      amount: '50.00',
      date: '2026-02-30',
    });
    expect(badDate.status).toBe(400);

    const badRange = await request(app)
      .get('/api/v1/expenses?from=2026-12-20&to=2026-12-01')
      .set('x-test-user-id', USER_A);
    expect(badRange.status).toBe(400);
  });

  it('supports filtering, search, sorting, and pagination on expenses and income', async () => {
    await request(app).post('/api/v1/expenses').set('x-test-user-id', USER_A).send({
      categoryId: CAT_FOOD_ID,
      amount: '120.00',
      date: '2026-12-01',
      description: 'Breakfast dosa',
    });
    await request(app).post('/api/v1/expenses').set('x-test-user-id', USER_A).send({
      categoryId: CAT_FOOD_ID,
      amount: '450.25',
      date: '2026-12-15',
      description: 'Dinner dosa combo',
    });
    await request(app).post('/api/v1/expenses').set('x-test-user-id', USER_A).send({
      categoryId: CAT_TRANSPORT_ID,
      amount: '80.00',
      date: '2026-12-20',
      description: 'Metro card',
    });

    const filtered = await request(app)
      .get('/api/v1/expenses?month=2026-12&search=dosa&sortBy=amount&sortOrder=desc&page=1&limit=1')
      .set('x-test-user-id', USER_A);

    expect(filtered.status).toBe(200);
    expect(filtered.body.meta).toEqual({
      page: 1,
      limit: 1,
      total: 2,
      totalPages: 2,
    });
    expect(filtered.body.data).toHaveLength(1);
    expect(filtered.body.data[0].amount).toBe('450.25');

    const incCreate = await request(app).post('/api/v1/income').set('x-test-user-id', USER_A).send({
      categoryId: CAT_ALLOWANCE_ID,
      amount: '5000.00',
      date: '2026-12-01',
      description: 'Monthly allowance',
    });
    expect(incCreate.status).toBe(201);
    expect(incCreate.body.data.categoryName).toBe('Allowance');

    const incWrongCat = await request(app)
      .post('/api/v1/income')
      .set('x-test-user-id', USER_A)
      .send({
        categoryId: CAT_FOOD_ID,
        amount: '500.00',
        date: '2026-12-01',
      });
    expect(incWrongCat.status).toBe(400);

    const incId = incCreate.body.data.id;
    const incPatch = await request(app)
      .patch(`/api/v1/income/${incId}`)
      .set('x-test-user-id', USER_A)
      .send({ amount: '5500.50', categoryId: CAT_FREELANCE_ID });
    expect(incPatch.status).toBe(200);
    expect(incPatch.body.data.amount).toBe('5500.50');

    const incList = await request(app).get('/api/v1/income').set('x-test-user-id', USER_A);
    expect(incList.status).toBe(200);
    expect(incList.body.data).toHaveLength(1);

    const incDel = await request(app)
      .delete(`/api/v1/income/${incId}`)
      .set('x-test-user-id', USER_A);
    expect(incDel.status).toBe(204);
  });

  it('provides accurate, user-scoped public read services including empty ranges', async () => {
    await service.createExpense({
      userId: USER_A,
      data: {
        categoryId: CAT_FOOD_ID,
        amount: '0.10',
        date: '2026-12-21',
        description: 'Snack 1',
      },
    });
    await service.createExpense({
      userId: USER_A,
      data: {
        categoryId: CAT_FOOD_ID,
        amount: '0.20',
        date: '2026-12-23',
        description: 'Snack 2',
      },
    });
    await service.createExpense({
      userId: USER_A,
      data: {
        categoryId: CAT_TRANSPORT_ID,
        amount: '100.00',
        date: '2026-12-28',
        description: 'Bus pass',
      },
    });
    await service.createExpense({
      userId: USER_B,
      data: {
        categoryId: CAT_FOOD_ID,
        amount: '9999.00',
        date: '2026-12-22',
        description: 'Beta expense',
      },
    });
    await service.createIncome({
      userId: USER_A,
      data: {
        categoryId: CAT_ALLOWANCE_ID,
        amount: '2500.00',
        date: '2026-12-24',
        description: 'Allowance',
      },
    });

    const expTotals = await readService.getExpenseTotals({
      userId: USER_A,
      from: '2026-12-01',
      to: '2026-12-31',
    });
    expect(expTotals).toEqual({
      from: '2026-12-01',
      to: '2026-12-31',
      total: '100.30',
      transactionCount: 3,
    });

    const emptyTotals = await readService.getExpenseTotals({
      userId: USER_A,
      from: '2025-01-01',
      to: '2025-01-31',
    });
    expect(emptyTotals).toEqual({
      from: '2025-01-01',
      to: '2025-01-31',
      total: '0.00',
      transactionCount: 0,
    });

    const byCategory = await readService.getExpenseTotalsByCategory({
      userId: USER_A,
      from: '2026-12-01',
      to: '2026-12-31',
    });
    expect(byCategory.total).toBe('100.30');
    expect(byCategory.categories).toEqual([
      {
        categoryId: CAT_TRANSPORT_ID,
        categoryName: 'Transportation',
        total: '100.00',
        transactionCount: 1,
      },
      { categoryId: CAT_FOOD_ID, categoryName: 'Food', total: '0.30', transactionCount: 2 },
    ]);

    const byWeek = await readService.getExpenseTotalsByPeriod({
      userId: USER_A,
      from: '2026-12-01',
      to: '2026-12-31',
      groupBy: 'week',
    });
    expect(byWeek.series).toEqual([
      {
        period: '2026-12-21',
        date: '2026-12-21',
        label: 'Week of 2026-12-21',
        total: '0.30',
        transactionCount: 2,
      },
      {
        period: '2026-12-28',
        date: '2026-12-28',
        label: 'Week of 2026-12-28',
        total: '100.00',
        transactionCount: 1,
      },
    ]);

    const incTotals = await readService.getIncomeTotals({
      userId: USER_A,
      from: '2026-12-01',
      to: '2026-12-31',
    });
    expect(incTotals.total).toBe('2500.00');

    const recent = await readService.getRecentTransactions({ userId: USER_A, limit: 3 });
    expect(recent.items).toHaveLength(3);
    expect(recent.items[0].date).toBe('2026-12-28');
    expect(recent.items[0].type).toBe('EXPENSE');
    expect(recent.items[1].type).toBe('INCOME');

    const meta = await readService.getCategoryMetadata({ userId: USER_A, type: 'EXPENSE' });
    expect(meta.map((m) => m.name)).toEqual(['Food', 'Transportation']);
  });
});
