import crypto from 'node:crypto';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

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

vi.mock('../../lib/prisma.js', () => ({ prisma: {} }));

let transactions;
let budgets;
let createTransactionsRepository;
let createBudgetsRepository;

beforeAll(async () => {
  transactions = await import('../transactions/index.js');
  budgets = await import('./index.js');
  const txRepoMod = await import('../transactions/transactions.repository.js');
  const budgetRepoMod = await import('./budgets.repository.js');
  createTransactionsRepository = txRepoMod.createTransactionsRepository;
  createBudgetsRepository = budgetRepoMod.createBudgetsRepository;
});

const USER_A = 'integration-user-a';
const USER_B = 'integration-user-b';
const CAT_FOOD_ID = '11111111-1111-4111-8111-111111111111';
const CAT_TRANSPORT_ID = '11111111-1111-4111-8111-111111111112';
const CAT_ALLOWANCE_ID = '22222222-2222-4222-8222-222222222221';

function makeDecimal(str) {
  return {
    toString: () => str,
    toFixed: (digits = 2) => {
      const [intPart, frac = ''] = str.split('.');
      return `${intPart}.${frac.padEnd(digits, '0').slice(0, digits)}`;
    },
  };
}

function createSharedInMemoryDb() {
  const categories = [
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
      id: CAT_ALLOWANCE_ID,
      userId: null,
      name: 'Allowance',
      type: 'INCOME',
      isDefault: true,
      createdAt: new Date('2026-12-01T00:00:00.000Z'),
    },
  ];
  const expenses = [];
  const income = [];
  const monthlyBudgets = [];
  const categoryBudgets = [];
  let seq = 0;

  const hydrateTx = (row) => {
    const cat = categories.find((c) => c.id === row.categoryId);
    return {
      ...row,
      category: cat
        ? { id: cat.id, name: cat.name, type: cat.type, isDefault: cat.isDefault }
        : null,
    };
  };

  const hydrateBudget = (mb) =>
    mb
      ? {
          ...mb,
          categoryBudgets: categoryBudgets
            .filter((cb) => cb.monthlyBudgetId === mb.id)
            .toSorted((a, b) => a.categoryId.localeCompare(b.categoryId)),
        }
      : null;

  const filterTx = (rows, where = {}) =>
    rows.filter((row) => {
      if (where.id && row.id !== where.id) return false;
      if (where.userId && row.userId !== where.userId) return false;
      if (where.categoryId && row.categoryId !== where.categoryId) return false;
      if (where.date?.gte && row.date < where.date.gte) return false;
      if (where.date?.lte && row.date > where.date.lte) return false;
      return true;
    });

  const makeTxTable = (store) => ({
    create: async ({ data }) => {
      seq += 1;
      const now = new Date(Date.UTC(2026, 11, 23, 12, 0, seq));
      const row = {
        id: crypto.randomUUID(),
        ...data,
        amount: makeDecimal(data.amount),
        createdAt: now,
        updatedAt: now,
      };
      store.push(row);
      return hydrateTx(row);
    },
    findMany: async ({ where }) => filterTx(store, where).map(hydrateTx),
    count: async ({ where }) => filterTx(store, where).length,
    findFirst: async ({ where }) => {
      const found = filterTx(store, where)[0];
      return found ? hydrateTx(found) : null;
    },
    update: async ({ where, data }) => {
      const idx = store.findIndex((r) => r.id === where.id && r.userId === where.userId);
      const next = {
        ...store[idx],
        ...data,
        ...(data.amount ? { amount: makeDecimal(data.amount) } : {}),
        updatedAt: new Date(store[idx].updatedAt.getTime() + 1000),
      };
      store[idx] = next;
      return hydrateTx(next);
    },
    delete: async ({ where }) => {
      const idx = store.findIndex((r) => r.id === where.id && r.userId === where.userId);
      const [removed] = store.splice(idx, 1);
      return hydrateTx(removed);
    },
  });

  const client = {
    category: {
      findMany: async ({ where }) => categories.filter((c) => !where.type || c.type === where.type),
      findFirst: async ({ where }) => categories.find((c) => c.id === where.id) ?? null,
    },
    expense: makeTxTable(expenses),
    income: makeTxTable(income),
    monthlyBudget: {
      findUnique: async ({ where }) => {
        if (where.id) return hydrateBudget(monthlyBudgets.find((m) => m.id === where.id) ?? null);
        const { userId, month } = where.userId_month;
        return hydrateBudget(
          monthlyBudgets.find(
            (m) => m.userId === userId && m.month.getTime() === month.getTime()
          ) ?? null
        );
      },
      upsert: async ({ where, create, update }) => {
        const { userId, month } = where.userId_month;
        const existing = monthlyBudgets.find(
          (m) => m.userId === userId && m.month.getTime() === month.getTime()
        );
        if (existing) {
          existing.amount = makeDecimal(update.amount);
          return hydrateBudget(existing);
        }
        const created = {
          id: crypto.randomUUID(),
          userId: create.userId,
          month: create.month,
          amount: makeDecimal(create.amount),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        monthlyBudgets.push(created);
        return hydrateBudget(created);
      },
    },
    categoryBudget: {
      upsert: async ({ where, create, update }) => {
        const { monthlyBudgetId, categoryId } = where.monthlyBudgetId_categoryId;
        const existing = categoryBudgets.find(
          (cb) => cb.monthlyBudgetId === monthlyBudgetId && cb.categoryId === categoryId
        );
        if (existing) {
          existing.amount = makeDecimal(update.amount);
          return { ...existing };
        }
        const created = {
          id: crypto.randomUUID(),
          userId: create.userId,
          monthlyBudgetId: create.monthlyBudgetId,
          categoryId: create.categoryId,
          amount: makeDecimal(create.amount),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        categoryBudgets.push(created);
        return { ...created };
      },
      deleteMany: async ({ where }) => {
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
      },
    },
    $transaction: async (fn) => fn(client),
  };

  return client;
}

describe('Dev-A cross-module integration (Transactions <-> Budgets <-> Notification hook)', () => {
  let recalculateForFinancialChange;
  let txService;
  let budgetsService;

  beforeEach(() => {
    const db = createSharedInMemoryDb();
    recalculateForFinancialChange = vi.fn(async () => {});
    const txRepo = createTransactionsRepository(db);
    const txRead = transactions.createTransactionsReadService({ repository: txRepo });
    txService = transactions.createTransactionsService({
      repository: txRepo,
      onExpenseChange: recalculateForFinancialChange,
    });
    budgetsService = budgets.createBudgetsService({
      repository: createBudgetsRepository(db),
      transactionsReadService: txRead,
      recalculateForFinancialChange,
    });
  });

  it('keeps budget snapshots accurate and notifies affected months/categories across expense edits and deletions', async () => {
    await txService.createIncome({
      userId: USER_A,
      data: {
        categoryId: CAT_ALLOWANCE_ID,
        amount: '10000.00',
        date: '2026-12-01',
        description: 'Monthly allowance',
      },
    });

    await budgetsService.upsertMonthlyBudget({
      userId: USER_A,
      month: '2026-12',
      data: {
        amount: '5000.00',
        categoryBudgets: [{ categoryId: CAT_FOOD_ID, amount: '2000.00' }],
      },
      currency: 'INR',
    });

    const expense = await txService.createExpense({
      userId: USER_A,
      data: {
        categoryId: CAT_FOOD_ID,
        amount: '2100.00',
        date: '2026-12-10',
        description: 'Groceries',
      },
    });

    const decAfterCreate = await budgetsService.getBudgetSnapshot({
      userId: USER_A,
      month: '2026-12',
      currency: 'INR',
    });
    expect(decAfterCreate.totalSpent).toBe('2100.00');
    expect(decAfterCreate.categories[0].status).toBe('danger');
    expect(decAfterCreate.categories[0].remaining).toBe('-100.00');

    // Move expense across BOTH month (2026-12 -> 2026-11) and category (Food -> Transportation)
    await txService.updateExpense({
      userId: USER_A,
      id: expense.id,
      data: {
        categoryId: CAT_TRANSPORT_ID,
        date: '2026-11-30',
        amount: '1500.25',
      },
    });

    expect(recalculateForFinancialChange).toHaveBeenLastCalledWith({
      userId: USER_A,
      affectedMonths: ['2026-11', '2026-12'],
      affectedCategoryIds: [CAT_FOOD_ID, CAT_TRANSPORT_ID],
      reason: 'EXPENSE_UPDATED',
    });

    const decAfterMove = await budgetsService.getBudgetSnapshot({
      userId: USER_A,
      month: '2026-12',
      currency: 'INR',
    });
    const novAfterMove = await budgetsService.getBudgetSnapshot({
      userId: USER_A,
      month: '2026-11',
      currency: 'INR',
    });

    expect(decAfterMove.totalSpent).toBe('0.00');
    expect(decAfterMove.status).toBe('normal');
    expect(novAfterMove.totalSpent).toBe('1500.25');
    expect(novAfterMove.status).toBe('unset');

    // User B stays completely isolated
    const userBDec = await budgetsService.getBudgetSnapshot({
      userId: USER_B,
      month: '2026-12',
      currency: 'INR',
    });
    expect(userBDec.overallLimit).toBeNull();
    expect(userBDec.totalSpent).toBe('0.00');

    // Delete removes spend from November and notifies listener
    await txService.deleteExpense({ userId: USER_A, id: expense.id });
    expect(recalculateForFinancialChange).toHaveBeenLastCalledWith({
      userId: USER_A,
      affectedMonths: ['2026-11'],
      affectedCategoryIds: [CAT_TRANSPORT_ID],
      reason: 'EXPENSE_DELETED',
    });
    const novAfterDelete = await budgetsService.getBudgetSnapshot({
      userId: USER_A,
      month: '2026-11',
      currency: 'INR',
    });
    expect(novAfterDelete.totalSpent).toBe('0.00');
  });
});
