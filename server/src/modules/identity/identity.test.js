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
  prisma: {
    user: {
      findUnique: vi.fn(),
      update: vi.fn(),
    },
  },
}));

vi.mock('better-auth', () => ({
  betterAuth: vi.fn((config) => ({
    config,
    api: {
      getSession: vi.fn(),
    },
    handler: vi.fn(),
  })),
}));

vi.mock('better-auth/adapters/prisma', () => ({
  prismaAdapter: vi.fn((client, opts) => ({ client, opts, adapter: 'prisma' })),
}));

vi.mock('better-auth/node', () => ({
  fromNodeHeaders: vi.fn((headers) => headers),
  toNodeHandler: vi.fn(() => (_req, res) => {
    res.status(200).json({ handler: 'better-auth' });
  }),
}));

let identity;
let createIdentityRepository;
let AppError;

beforeAll(async () => {
  identity = await import('./index.js');
  const repoMod = await import('./identity.repository.js');
  const errorMod = await import('../../utils/app-error.js');
  createIdentityRepository = repoMod.createIdentityRepository;
  AppError = errorMod.AppError;
});

function createTestErrorHandler() {
  return (err, _req, res, _next) => {
    const statusCode = err instanceof AppError ? err.statusCode : 500;
    const code = err instanceof AppError ? err.code : ERROR_CODES.INTERNAL_ERROR;
    res.status(statusCode).json({
      error: {
        code,
        message: err.message,
        details: err.details ?? [],
      },
    });
  };
}

function createInMemoryUsersDb(initialUsers = []) {
  const users = new Map(initialUsers.map((user) => [user.id, { ...user }]));

  return {
    user: {
      findUnique: vi.fn(async ({ where, select }) => {
        const record = users.get(where.id);
        if (!record) return null;
        if (!select) return { ...record };
        const picked = {};
        for (const [key, include] of Object.entries(select)) {
          if (include) picked[key] = record[key];
        }
        return picked;
      }),
      update: vi.fn(async ({ where, data, select }) => {
        const record = users.get(where.id);
        if (!record) throw new Error('Not found');
        const updated = { ...record, ...data, updatedAt: new Date('2026-12-23T06:00:00.000Z') };
        users.set(where.id, updated);
        if (!select) return { ...updated };
        const picked = {};
        for (const [key, include] of Object.entries(select)) {
          if (include) picked[key] = updated[key];
        }
        return picked;
      }),
    },
  };
}

function createAuthApp({ mockAuth, db }) {
  const app = express();
  identity.mountBetterAuth(app, { authInstance: mockAuth });
  app.use(express.json());

  const repository = createIdentityRepository(db);
  const service = identity.createIdentityService(repository);
  const requireSessionMiddleware = identity.createRequireSession(mockAuth);

  app.use(
    '/api/v1/account',
    identity.createIdentityRouter({
      requireSessionMiddleware,
      service,
    })
  );

  app.use(createTestErrorHandler());
  return app;
}

describe('identity module (backend)', () => {
  const now = new Date('2026-12-23T05:00:00.000Z');
  const userA = {
    id: 'user_a',
    name: 'Asha Rao',
    email: 'asha@example.com',
    emailVerified: true,
    image: null,
    currency: 'INR',
    timezone: 'Asia/Kolkata',
    createdAt: now,
    updatedAt: now,
  };
  const userB = {
    id: 'user_b',
    name: 'Rohan Mehta',
    email: 'rohan@example.com',
    emailVerified: false,
    image: null,
    currency: 'USD',
    timezone: 'America/New_York',
    createdAt: now,
    updatedAt: now,
  };

  let db;
  let mockAuth;
  let app;

  beforeEach(() => {
    db = createInMemoryUsersDb([userA, userB]);
    mockAuth = {
      api: {
        getSession: vi.fn(async () => null),
      },
    };
    app = createAuthApp({ mockAuth, db });
  });

  it('configures Better Auth with Prisma adapter, trusted origins, and secure defaults', () => {
    const config = identity.createAuthConfig();
    expect(config.basePath).toBe('/api/auth');
    expect(config.database.adapter).toBe('prisma');
    expect(config.emailAndPassword.enabled).toBe(true);
    expect(config.emailAndPassword.minPasswordLength).toBe(8);
    expect(config.advanced.disableCSRFCheck).toBe(false);
    expect(config.advanced.defaultCookieAttributes.httpOnly).toBe(true);
    expect(config.user.additionalFields.currency.defaultValue).toBe('INR');
    expect(config.user.additionalFields.timezone.defaultValue).toBe('Asia/Kolkata');
  });

  it('mounts Better Auth handler at /api/auth/*splat before JSON body parsing', async () => {
    const res = await request(app).get('/api/auth/get-session');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ handler: 'better-auth' });
  });

  it('rejects unauthenticated requests to protected account endpoints', async () => {
    const res = await request(app).get('/api/v1/account');
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe(ERROR_CODES.UNAUTHORIZED);
  });

  it('returns the authenticated user profile and strips sensitive fields', async () => {
    mockAuth.api.getSession.mockResolvedValue({
      session: { id: 'sess_1', userId: userA.id },
      user: userA,
    });

    const res = await request(app).get('/api/v1/account');
    expect(res.status).toBe(200);
    expect(res.body.data).toEqual({
      id: userA.id,
      name: userA.name,
      email: userA.email,
      emailVerified: true,
      image: null,
      currency: 'INR',
      timezone: 'Asia/Kolkata',
      emailNotificationsEnabled: true,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    });
    expect(res.body.data.password).toBeUndefined();
  });

  it('updates account preferences for the authenticated session user only', async () => {
    mockAuth.api.getSession.mockResolvedValue({
      session: { id: 'sess_1', userId: userA.id },
      user: userA,
    });

    const res = await request(app).patch('/api/v1/account').send({
      name: 'Asha K. Rao',
      currency: 'EUR',
      timezone: 'Europe/Berlin',
      emailNotificationsEnabled: false,
    });

    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(userA.id);
    expect(res.body.data.name).toBe('Asha K. Rao');
    expect(res.body.data.currency).toBe('EUR');
    expect(res.body.data.timezone).toBe('Europe/Berlin');
    expect(res.body.data.emailNotificationsEnabled).toBe(false);

    // Verify user B is completely untouched
    const otherProfile = await db.user.findUnique({ where: { id: userB.id } });
    expect(otherProfile.currency).toBe('USD');
    expect(otherProfile.timezone).toBe('America/New_York');
    expect(otherProfile.emailNotificationsEnabled).toBeUndefined();
  });

  it('rejects unauthenticated requests to update email notification preferences', async () => {
    const res = await request(app)
      .patch('/api/v1/account')
      .send({ emailNotificationsEnabled: false });

    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe(ERROR_CODES.UNAUTHORIZED);
    expect(db.user.update).not.toHaveBeenCalled();
  });

  it('rejects mass-assignment attempts (e.g. userId, email, emailVerified)', async () => {
    mockAuth.api.getSession.mockResolvedValue({
      session: { id: 'sess_1', userId: userA.id },
      user: userA,
    });

    const res = await request(app).patch('/api/v1/account').send({
      id: userB.id,
      email: 'attacker@example.com',
      name: 'Hijacked',
    });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe(ERROR_CODES.VALIDATION_ERROR);
    expect(db.user.update).not.toHaveBeenCalled();
  });

  it('rejects empty preference updates and invalid currency/timezone values', async () => {
    mockAuth.api.getSession.mockResolvedValue({
      session: { id: 'sess_1', userId: userA.id },
      user: userA,
    });

    const emptyRes = await request(app).patch('/api/v1/account').send({});
    expect(emptyRes.status).toBe(400);
    expect(emptyRes.body.error.code).toBe(ERROR_CODES.VALIDATION_ERROR);

    const invalidCurrency = await request(app).patch('/api/v1/account').send({ currency: 'XYZ' });
    expect(invalidCurrency.status).toBe(400);
    expect(invalidCurrency.body.error.code).toBe(ERROR_CODES.VALIDATION_ERROR);

    const invalidTz = await request(app)
      .patch('/api/v1/account')
      .send({ timezone: 'Not/A_Timezone' });
    expect(invalidTz.status).toBe(400);
    expect(invalidTz.body.error.code).toBe(ERROR_CODES.VALIDATION_ERROR);
  });

  it('prevents cross-user profile access via query or headers', async () => {
    mockAuth.api.getSession.mockResolvedValue({
      session: { id: 'sess_1', userId: userA.id },
      user: userA,
    });

    const res = await request(app)
      .get('/api/v1/account')
      .query({ userId: userB.id })
      .set('x-user-id', userB.id);

    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(userA.id);
    expect(res.body.data.email).toBe(userA.email);
  });

  it('handles session restoration and optionalSession middleware cleanly', async () => {
    const reqWithoutSession = { headers: {} };
    const next = vi.fn();
    const optMw = identity.createOptionalSession(mockAuth);

    await optMw(reqWithoutSession, {}, next);
    expect(reqWithoutSession.user).toBeNull();
    expect(reqWithoutSession.auth).toBeNull();
    expect(next).toHaveBeenCalledWith();

    mockAuth.api.getSession.mockResolvedValue({
      session: { id: 'sess_2', userId: userB.id },
      user: userB,
    });

    const reqWithSession = { headers: { cookie: 'better-auth.session_token=abc' } };
    const next2 = vi.fn();
    await optMw(reqWithSession, {}, next2);
    expect(reqWithSession.auth.userId).toBe(userB.id);
    expect(identity.getAuthenticatedUserId(reqWithSession)).toBe(userB.id);
  });
});
