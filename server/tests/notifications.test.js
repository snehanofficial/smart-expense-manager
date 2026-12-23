import express from 'express';
import request from 'supertest';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { notificationSchema } from '@smart-expense-manager/contracts';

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
const CATEGORY_TRAVEL = '22222222-2222-4222-8222-222222222222';
const UNKNOWN_ID = '99999999-9999-4999-8999-999999999999';

let createNotificationsRouter;
let createNotificationsService;
let errorHandler;
let notFoundHandler;

function createInMemoryNotificationRepo() {
  const store = [];
  let seq = 1;

  return {
    store,
    async listByUser({ userId, page, limit, unreadOnly }) {
      const userItems = store
        .filter((n) => n.userId === userId)
        .toSorted((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

      const unreadCount = userItems.filter((n) => !n.isRead).length;
      const filtered = unreadOnly ? userItems.filter((n) => !n.isRead) : userItems;
      const start = (page - 1) * limit;
      return {
        items: filtered.slice(start, start + limit),
        total: filtered.length,
        unreadCount,
      };
    },

    async findById(id) {
      return store.find((n) => n.id === id) ?? null;
    },

    async markReadById(id) {
      const item = store.find((n) => n.id === id);
      if (item) item.isRead = true;
      return item;
    },

    async markAllReadByUser(userId) {
      let count = 0;
      for (const item of store) {
        if (item.userId === userId && !item.isRead) {
          item.isRead = true;
          count += 1;
        }
      }
      return count;
    },

    async createManyIgnoreDuplicates(records) {
      let created = 0;
      for (const rec of records) {
        if (!store.some((existing) => existing.dedupeKey === rec.dedupeKey)) {
          const uuidSuffix = String(seq).padStart(12, '0');
          seq += 1;
          store.push({
            id: `aaaaaaaa-aaaa-4aaa-8aaa-${uuidSuffix}`,
            userId: rec.userId,
            type: rec.type,
            scope: rec.scope,
            budgetPeriod: rec.budgetPeriod,
            categoryId: rec.categoryId,
            categoryName:
              rec.categoryId === CATEGORY_FOOD
                ? 'Food'
                : rec.categoryId === CATEGORY_TRAVEL
                  ? 'Transportation'
                  : null,
            dedupeKey: rec.dedupeKey,
            message: rec.message,
            isRead: false,
            createdAt: new Date(Date.UTC(2026, 11, 23, 5, 0, seq)),
          });
          created += 1;
        }
      }
      return created;
    },

    async deleteStaleForMonth({ userId, budgetPeriod, keepDedupeKeys }) {
      const keepSet = new Set(keepDedupeKeys);
      let removed = 0;
      for (let i = store.length - 1; i >= 0; i -= 1) {
        const item = store[i];
        if (
          item.userId === userId &&
          item.budgetPeriod === budgetPeriod &&
          !keepSet.has(item.dedupeKey)
        ) {
          store.splice(i, 1);
          removed += 1;
        }
      }
      return removed;
    },
  };
}

function buildTestHarness(snapshotsByUserAndMonth) {
  const repo = createInMemoryNotificationRepo();
  const budgetSnapshotReader = {
    async getBudgetSnapshotForMonth({ userId, month }) {
      return (
        snapshotsByUserAndMonth.get(`${userId}:${month}`) ?? {
          month,
          currency: 'INR',
          overallLimit: null,
          totalSpent: '0.00',
          categories: [],
        }
      );
    },
  };

  const service = createNotificationsService({
    notificationRepo: repo,
    budgetSnapshotReader,
  });

  const app = express();
  app.use(express.json());
  app.use('/api/v1/notifications', createNotificationsRouter({ notificationsService: service }));
  app.use(notFoundHandler);
  app.use(errorHandler);

  return { app, service, repo };
}

beforeAll(async () => {
  const routerMod = await import('../src/modules/notifications/notifications.router.js');
  const serviceMod = await import('../src/modules/notifications/notifications.service.js');
  const errorMod = await import('../src/middleware/error-handler.js');
  const notFoundMod = await import('../src/middleware/not-found.js');

  createNotificationsRouter = routerMod.createNotificationsRouter;
  createNotificationsService = serviceMod.createNotificationsService;
  errorHandler = errorMod.errorHandler;
  notFoundHandler = notFoundMod.notFoundHandler;
});

beforeEach(() => {
  mockGetSession.mockReset();
});

describe('notifications API & budget-alert recalculation', () => {
  it('rejects unauthenticated requests with 401 UNAUTHORIZED', async () => {
    mockGetSession.mockResolvedValue(null);
    const { app } = buildTestHarness(new Map());

    const listRes = await request(app).get('/api/v1/notifications');
    expect(listRes.status).toBe(401);
    expect(listRes.body.error.code).toBe('UNAUTHORIZED');

    const readRes = await request(app).patch(`/api/v1/notifications/${UNKNOWN_ID}/read`);
    expect(readRes.status).toBe(401);

    const readAllRes = await request(app).post('/api/v1/notifications/read-all');
    expect(readAllRes.status).toBe(401);
  });

  it('validates params and query inputs with 400 VALIDATION_ERROR', async () => {
    mockGetSession.mockResolvedValue({
      session: { id: 's1' },
      user: { id: 'user_a' },
    });
    const { app } = buildTestHarness(new Map());

    const badParam = await request(app).patch('/api/v1/notifications/not-a-uuid/read');
    expect(badParam.status).toBe(400);
    expect(badParam.body.error.code).toBe('VALIDATION_ERROR');

    const badQuery = await request(app).get('/api/v1/notifications?unreadOnly=yes');
    expect(badQuery.status).toBe(400);
    expect(badQuery.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('creates alerts for 80%, 90%, and >100% thresholds across overall and category scopes without duplicates', async () => {
    const snapshots = new Map([
      [
        'user_a:2026-12',
        {
          month: '2026-12',
          currency: 'INR',
          overallLimit: '1000.00',
          totalSpent: '1050.00', // 105% -> crosses 80, 90, exceeded
          categories: [
            {
              categoryId: CATEGORY_FOOD,
              categoryName: 'Food',
              limit: '500.00',
              spent: '425.00', // 85% -> crosses 80
            },
            {
              categoryId: CATEGORY_TRAVEL,
              categoryName: 'Transportation',
              limit: '200.00',
              spent: '180.00', // 90% -> crosses 80, 90
            },
          ],
        },
      ],
    ]);

    const { app, service } = buildTestHarness(snapshots);

    const firstRun = await service.recalculateForFinancialChange({
      userId: 'user_a',
      affectedMonths: ['2026-12'],
      reason: 'expense.created',
    });
    // 3 overall + 1 food + 2 transport = 6
    expect(firstRun.createdCount).toBe(6);

    // Idempotent second call must create 0 duplicates
    const secondRun = await service.recalculateForFinancialChange({
      userId: 'user_a',
      affectedMonths: ['2026-12'],
      reason: 'expense.updated',
    });
    expect(secondRun.createdCount).toBe(0);

    mockGetSession.mockResolvedValue({
      session: { id: 's1' },
      user: { id: 'user_a' },
    });

    const listRes = await request(app).get('/api/v1/notifications');
    expect(listRes.status).toBe(200);
    expect(listRes.body.data).toHaveLength(6);
    expect(listRes.body.meta.unreadCount).toBe(6);

    for (const item of listRes.body.data) {
      expect(notificationSchema.safeParse(item).success).toBe(true);
    }
  });

  it('cleans up stale alerts when edits/deletes reduce utilization or move expenses across months', async () => {
    const snapshots = new Map([
      [
        'user_a:2026-11',
        {
          month: '2026-11',
          currency: 'INR',
          overallLimit: '1000.00',
          totalSpent: '950.00', // 95% -> 80, 90
          categories: [],
        },
      ],
    ]);

    const { service, repo } = buildTestHarness(snapshots);

    await service.recalculateForFinancialChange({
      userId: 'user_a',
      affectedMonths: ['2026-11'],
      reason: 'expense.created',
    });
    expect(repo.store).toHaveLength(2);

    // Expense moved from 2026-11 to 2026-12
    snapshots.set('user_a:2026-11', {
      month: '2026-11',
      currency: 'INR',
      overallLimit: '1000.00',
      totalSpent: '500.00', // 50% -> below 80%
      categories: [],
    });
    snapshots.set('user_a:2026-12', {
      month: '2026-12',
      currency: 'INR',
      overallLimit: '1000.00',
      totalSpent: '820.00', // 82% -> 80%
      categories: [],
    });

    const result = await service.recalculateForFinancialChange({
      userId: 'user_a',
      affectedMonths: ['2026-11', '2026-12'],
      reason: 'expense.updated',
    });

    expect(result.removedCount).toBe(2);
    expect(result.createdCount).toBe(1);
    expect(repo.store).toHaveLength(1);
    expect(repo.store[0].budgetPeriod).toBe('2026-12');
    expect(repo.store[0].type).toBe('BUDGET_80');
  });

  it('enforces ownership on read and mark-as-read, and supports mark-all-as-read', async () => {
    const snapshots = new Map([
      [
        'user_a:2026-12',
        {
          month: '2026-12',
          currency: 'INR',
          overallLimit: '1000.00',
          totalSpent: '950.00',
          categories: [],
        },
      ],
    ]);

    const { app, service, repo } = buildTestHarness(snapshots);
    await service.recalculateForFinancialChange({
      userId: 'user_a',
      affectedMonths: ['2026-12'],
      reason: 'expense.created',
    });

    const targetId = repo.store[0].id;

    // User B cannot list User A's notifications or mark them read
    mockGetSession.mockResolvedValue({
      session: { id: 's_b' },
      user: { id: 'user_b' },
    });

    const userBList = await request(app).get('/api/v1/notifications');
    expect(userBList.status).toBe(200);
    expect(userBList.body.data).toHaveLength(0);

    const userBMark = await request(app).patch(`/api/v1/notifications/${targetId}/read`);
    expect(userBMark.status).toBe(403);
    expect(userBMark.body.error.code).toBe('FORBIDDEN');

    // User A marks one as read, filters unreadOnly, then marks all as read
    mockGetSession.mockResolvedValue({
      session: { id: 's_a' },
      user: { id: 'user_a' },
    });

    const notFoundRes = await request(app).patch(`/api/v1/notifications/${UNKNOWN_ID}/read`);
    expect(notFoundRes.status).toBe(404);
    expect(notFoundRes.body.error.code).toBe('NOT_FOUND');

    const markOne = await request(app).patch(`/api/v1/notifications/${targetId}/read`);
    expect(markOne.status).toBe(200);
    expect(markOne.body.data.isRead).toBe(true);

    const unreadOnlyRes = await request(app).get('/api/v1/notifications?unreadOnly=true');
    expect(unreadOnlyRes.status).toBe(200);
    expect(unreadOnlyRes.body.data).toHaveLength(1);
    expect(unreadOnlyRes.body.meta.unreadCount).toBe(1);

    const markAll = await request(app).post('/api/v1/notifications/read-all');
    expect(markAll.status).toBe(200);
    expect(markAll.body.data.updatedCount).toBe(1);

    const afterAll = await request(app).get('/api/v1/notifications?unreadOnly=true');
    expect(afterAll.body.data).toHaveLength(0);
    expect(afterAll.body.meta.unreadCount).toBe(0);
  });

  it('evaluates exact 79.99%, 80%, 90%, 100%, and >100% threshold boundaries', async () => {
    const { evaluateCrossedThresholds } =
      await import('../src/modules/notifications/notifications.service.js');

    expect(evaluateCrossedThresholds(7999n, 10000n)).toEqual([]);
    expect(evaluateCrossedThresholds(8000n, 10000n)).toEqual(['BUDGET_80']);
    expect(evaluateCrossedThresholds(9000n, 10000n)).toEqual(['BUDGET_80', 'BUDGET_90']);
    expect(evaluateCrossedThresholds(10000n, 10000n)).toEqual(['BUDGET_80', 'BUDGET_90']);
    expect(evaluateCrossedThresholds(10001n, 10000n)).toEqual([
      'BUDGET_80',
      'BUDGET_90',
      'BUDGET_EXCEEDED',
    ]);
  });

  it('re-arms thresholds after utilization drops and later re-crosses, and handles budget updates', async () => {
    const snapshots = new Map([
      [
        'user_a:2026-12',
        {
          month: '2026-12',
          currency: 'INR',
          overallLimit: '1000.00',
          totalSpent: '850.00', // 85% -> BUDGET_80
          categories: [],
        },
      ],
    ]);

    const { service, repo } = buildTestHarness(snapshots);

    const r1 = await service.recalculateForFinancialChange({
      userId: 'user_a',
      affectedMonths: ['2026-12'],
      reason: 'expense.created',
    });
    expect(r1.createdCount).toBe(1);

    // Budget limit raised to 2000.00 -> utilization drops to 42.5% -> stale alert cleared
    snapshots.set('user_a:2026-12', {
      month: '2026-12',
      currency: 'INR',
      overallLimit: '2000.00',
      totalSpent: '850.00',
      categories: [],
    });

    const r2 = await service.recalculateForFinancialChange({
      userId: 'user_a',
      affectedMonths: ['2026-12'],
      reason: 'budget.upserted',
    });
    expect(r2.removedCount).toBe(1);
    expect(repo.store).toHaveLength(0);

    // Spending increases and re-crosses 80% (1650 / 2000 = 82.5%) -> fresh alert created
    snapshots.set('user_a:2026-12', {
      month: '2026-12',
      currency: 'INR',
      overallLimit: '2000.00',
      totalSpent: '1650.00',
      categories: [],
    });

    const r3 = await service.recalculateForFinancialChange({
      userId: 'user_a',
      affectedMonths: ['2026-12'],
      reason: 'expense.created',
    });
    expect(r3.createdCount).toBe(1);
    expect(repo.store).toHaveLength(1);
    expect(repo.store[0].type).toBe('BUDGET_80');
  });

  it('prevents duplicates under concurrent recalculation and validates input / retry errors', async () => {
    const snapshots = new Map([
      [
        'user_a:2026-12',
        {
          month: '2026-12',
          currency: 'INR',
          overallLimit: '1000.00',
          totalSpent: '1050.00',
          categories: [],
        },
      ],
    ]);

    const { service, repo } = buildTestHarness(snapshots);

    // Invalid input throws 400 VALIDATION_ERROR
    await expect(
      service.recalculateForFinancialChange({
        userId: '',
        affectedMonths: ['bad-month'],
      })
    ).rejects.toMatchObject({ statusCode: 400, code: 'VALIDATION_ERROR' });

    // Concurrent calls for the same (userId, month)
    await Promise.all([
      service.recalculateForFinancialChange({
        userId: 'user_a',
        affectedMonths: ['2026-12'],
        reason: 'expense.created',
      }),
      service.recalculateForFinancialChange({
        userId: 'user_a',
        affectedMonths: ['2026-12'],
        reason: 'expense.created',
      }),
    ]);

    expect(repo.store).toHaveLength(3);
  });

  it('propagates snapshot reader failure cleanly and succeeds on retry', async () => {
    const repo = createInMemoryNotificationRepo();
    let shouldFail = true;
    const service = createNotificationsService({
      notificationRepo: repo,
      budgetSnapshotReader: {
        async getBudgetSnapshotForMonth({ month }) {
          if (shouldFail) {
            throw new Error('Transient DB connection error');
          }
          return {
            month,
            currency: 'INR',
            overallLimit: '1000.00',
            totalSpent: '800.00',
            categories: [],
          };
        },
      },
    });

    await expect(
      service.recalculateForFinancialChange({
        userId: 'user_a',
        affectedMonths: ['2026-12'],
        reason: 'expense.created',
      })
    ).rejects.toThrow('Transient DB connection error');

    shouldFail = false;
    const retryResult = await service.recalculateForFinancialChange({
      userId: 'user_a',
      affectedMonths: ['2026-12'],
      reason: 'expense.created',
    });
    expect(retryResult.createdCount).toBe(1);
  });

  it('supports empty notification list and pagination metadata', async () => {
    const snapshots = new Map([
      [
        'user_a:2026-12',
        {
          month: '2026-12',
          currency: 'INR',
          overallLimit: '1000.00',
          totalSpent: '1050.00', // 3 alerts
          categories: [],
        },
      ],
    ]);

    const { app, service } = buildTestHarness(snapshots);

    mockGetSession.mockResolvedValue({
      session: { id: 's_a' },
      user: { id: 'user_a' },
    });

    const emptyRes = await request(app).get('/api/v1/notifications');
    expect(emptyRes.status).toBe(200);
    expect(emptyRes.body.data).toEqual([]);
    expect(emptyRes.body.meta).toEqual({
      page: 1,
      limit: 20,
      total: 0,
      totalPages: 0,
      unreadCount: 0,
    });

    await service.recalculateForFinancialChange({
      userId: 'user_a',
      affectedMonths: ['2026-12'],
      reason: 'expense.created',
    });

    const page1 = await request(app).get('/api/v1/notifications?page=1&limit=2');
    expect(page1.status).toBe(200);
    expect(page1.body.data).toHaveLength(2);
    expect(page1.body.meta).toEqual({
      page: 1,
      limit: 2,
      total: 3,
      totalPages: 2,
      unreadCount: 3,
    });

    const page2 = await request(app).get('/api/v1/notifications?page=2&limit=2');
    expect(page2.status).toBe(200);
    expect(page2.body.data).toHaveLength(1);
  });

  it('evaluates exact 79.99%, 80%, 90%, 100%, and >100% threshold boundaries', async () => {
    const { evaluateCrossedThresholds } =
      await import('../src/modules/notifications/notifications.service.js');

    expect(evaluateCrossedThresholds(7999n, 10000n)).toEqual([]);
    expect(evaluateCrossedThresholds(8000n, 10000n)).toEqual(['BUDGET_80']);
    expect(evaluateCrossedThresholds(9000n, 10000n)).toEqual(['BUDGET_80', 'BUDGET_90']);
    expect(evaluateCrossedThresholds(10000n, 10000n)).toEqual(['BUDGET_80', 'BUDGET_90']);
    expect(evaluateCrossedThresholds(10001n, 10000n)).toEqual([
      'BUDGET_80',
      'BUDGET_90',
      'BUDGET_EXCEEDED',
    ]);
  });

  it('re-arms thresholds after utilization drops and later re-crosses, and handles budget updates', async () => {
    const snapshots = new Map([
      [
        'user_a:2026-12',
        {
          month: '2026-12',
          currency: 'INR',
          overallLimit: '1000.00',
          totalSpent: '850.00', // 85% -> BUDGET_80
          categories: [],
        },
      ],
    ]);

    const { service, repo } = buildTestHarness(snapshots);

    const r1 = await service.recalculateForFinancialChange({
      userId: 'user_a',
      affectedMonths: ['2026-12'],
      reason: 'expense.created',
    });
    expect(r1.createdCount).toBe(1);

    // Budget limit raised to 2000.00 -> utilization drops to 42.5% -> stale alert cleared
    snapshots.set('user_a:2026-12', {
      month: '2026-12',
      currency: 'INR',
      overallLimit: '2000.00',
      totalSpent: '850.00',
      categories: [],
    });

    const r2 = await service.recalculateForFinancialChange({
      userId: 'user_a',
      affectedMonths: ['2026-12'],
      reason: 'budget.upserted',
    });
    expect(r2.removedCount).toBe(1);
    expect(repo.store).toHaveLength(0);

    // Spending increases and re-crosses 80% (1650 / 2000 = 82.5%) -> fresh alert created
    snapshots.set('user_a:2026-12', {
      month: '2026-12',
      currency: 'INR',
      overallLimit: '2000.00',
      totalSpent: '1650.00',
      categories: [],
    });

    const r3 = await service.recalculateForFinancialChange({
      userId: 'user_a',
      affectedMonths: ['2026-12'],
      reason: 'expense.created',
    });
    expect(r3.createdCount).toBe(1);
    expect(repo.store).toHaveLength(1);
    expect(repo.store[0].type).toBe('BUDGET_80');
  });

  it('prevents duplicates under concurrent recalculation and validates input / retry errors', async () => {
    const snapshots = new Map([
      [
        'user_a:2026-12',
        {
          month: '2026-12',
          currency: 'INR',
          overallLimit: '1000.00',
          totalSpent: '1050.00',
          categories: [],
        },
      ],
    ]);

    const { service, repo } = buildTestHarness(snapshots);

    // Invalid input throws 400 VALIDATION_ERROR
    await expect(
      service.recalculateForFinancialChange({
        userId: '',
        affectedMonths: ['bad-month'],
      })
    ).rejects.toMatchObject({ statusCode: 400, code: 'VALIDATION_ERROR' });

    // Concurrent calls for the same (userId, month)
    await Promise.all([
      service.recalculateForFinancialChange({
        userId: 'user_a',
        affectedMonths: ['2026-12'],
        reason: 'expense.created',
      }),
      service.recalculateForFinancialChange({
        userId: 'user_a',
        affectedMonths: ['2026-12'],
        reason: 'expense.created',
      }),
    ]);

    expect(repo.store).toHaveLength(3);
  });

  it('propagates snapshot reader failure cleanly and succeeds on retry', async () => {
    const repo = createInMemoryNotificationRepo();
    let shouldFail = true;
    const service = createNotificationsService({
      notificationRepo: repo,
      budgetSnapshotReader: {
        async getBudgetSnapshotForMonth({ month }) {
          if (shouldFail) {
            throw new Error('Transient DB connection error');
          }
          return {
            month,
            currency: 'INR',
            overallLimit: '1000.00',
            totalSpent: '800.00',
            categories: [],
          };
        },
      },
    });

    await expect(
      service.recalculateForFinancialChange({
        userId: 'user_a',
        affectedMonths: ['2026-12'],
        reason: 'expense.created',
      })
    ).rejects.toThrow('Transient DB connection error');

    shouldFail = false;
    const retryResult = await service.recalculateForFinancialChange({
      userId: 'user_a',
      affectedMonths: ['2026-12'],
      reason: 'expense.created',
    });
    expect(retryResult.createdCount).toBe(1);
  });

  it('supports empty notification list and pagination metadata', async () => {
    const snapshots = new Map([
      [
        'user_a:2026-12',
        {
          month: '2026-12',
          currency: 'INR',
          overallLimit: '1000.00',
          totalSpent: '1050.00', // 3 alerts
          categories: [],
        },
      ],
    ]);

    const { app, service } = buildTestHarness(snapshots);

    mockGetSession.mockResolvedValue({
      session: { id: 's_a' },
      user: { id: 'user_a' },
    });

    const emptyRes = await request(app).get('/api/v1/notifications');
    expect(emptyRes.status).toBe(200);
    expect(emptyRes.body.data).toEqual([]);
    expect(emptyRes.body.meta).toEqual({
      page: 1,
      limit: 20,
      total: 0,
      totalPages: 0,
      unreadCount: 0,
    });

    await service.recalculateForFinancialChange({
      userId: 'user_a',
      affectedMonths: ['2026-12'],
      reason: 'expense.created',
    });

    const page1 = await request(app).get('/api/v1/notifications?page=1&limit=2');
    expect(page1.status).toBe(200);
    expect(page1.body.data).toHaveLength(2);
    expect(page1.body.meta).toEqual({
      page: 1,
      limit: 2,
      total: 3,
      totalPages: 2,
      unreadCount: 3,
    });

    const page2 = await request(app).get('/api/v1/notifications?page=2&limit=2');
    expect(page2.status).toBe(200);
    expect(page2.body.data).toHaveLength(1);
  });
});
