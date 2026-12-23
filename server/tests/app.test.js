import request from 'supertest';
import { beforeAll, describe, expect, it, vi } from 'vitest';

// Provide safe synthetic test environment variables before importing app modules.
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

vi.mock('../src/lib/auth.js', () => ({
  auth: {
    api: {
      getSession: vi.fn(async () => null),
    },
    handler: vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 })),
  },
}));

vi.mock('better-auth/node', () => ({
  fromNodeHeaders: vi.fn((headers) => headers),
  toNodeHandler: vi.fn(() => (_req, res) => {
    res.status(200).json({ handler: 'better-auth' });
  }),
}));

let app;
let loadEnv;
let REDACT_PATHS;

beforeAll(async () => {
  const appModule = await import('../src/app.js');
  const envModule = await import('../src/config/env.js');
  const loggerModule = await import('../src/config/logger.js');
  app = appModule.createApp();
  loadEnv = envModule.loadEnv;
  REDACT_PATHS = loggerModule.REDACT_PATHS;
});

describe('server foundation', () => {
  it('responds to GET /health', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.service).toBe('smart-expense-manager-api');
  });

  it('mounts Better Auth handler at /api/auth/*splat', async () => {
    const res = await request(app).get('/api/auth/get-session');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ handler: 'better-auth' });
  });

  it('rejects unauthenticated requests to protected /api/v1 routes', async () => {
    const paths = [
      '/api/v1/session-check',
      '/api/v1/account',
      '/api/v1/categories',
      '/api/v1/expenses',
      '/api/v1/income',
      '/api/v1/budgets',
    ];

    for (const path of paths) {
      const res = await request(app).get(path);
      expect(res.status, `${path} should return 401, not 404`).toBe(401);
      expect(res.body.error.code).toBe('UNAUTHORIZED');
    }
  });

  it('returns standard 404 envelope for unknown routes', async () => {
    const res = await request(app).get('/api/v1/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });

  it('allows configured CORS origin with credentials', async () => {
    const res = await request(app).get('/health').set('Origin', 'http://localhost:5173');
    expect(res.status).toBe(200);
    expect(res.headers['access-control-allow-origin']).toBe('http://localhost:5173');
    expect(res.headers['access-control-allow-credentials']).toBe('true');
  });

  it('rejects disallowed CORS origin', async () => {
    const res = await request(app).get('/health').set('Origin', 'https://evil.example.com');
    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('FORBIDDEN');
  });

  it('fails loudly when required environment variables are missing', () => {
    expect(() => loadEnv({})).toThrow(/Invalid server environment configuration/);
  });

  it('redacts sensitive fields in Pino logger config', () => {
    expect(REDACT_PATHS).toContain('req.headers.authorization');
    expect(REDACT_PATHS).toContain('req.headers.cookie');
    expect(REDACT_PATHS).toContain('password');
    expect(REDACT_PATHS).toContain('req.body.amount');
  });
});
