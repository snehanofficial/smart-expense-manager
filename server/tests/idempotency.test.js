import express from 'express';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createIdempotencyMiddleware } from '../src/middleware/idempotency.js';

function createTestApp() {
  const app = express();
  app.use(express.json());
  app.use((req, _res, next) => {
    req.user = { id: req.headers['x-test-user'] || 'user-a' };
    next();
  });
  app.use(createIdempotencyMiddleware());

  let count = 0;
  app.post('/items', (req, res) => {
    if (req.body?.forceError) {
      return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'Bad input' } });
    }
    count += 1;
    return res.status(201).json({ data: { id: `item-${count}`, amount: req.body.amount } });
  });

  app.get('/count', (_req, res) => res.json({ count }));
  return app;
}

describe('idempotency middleware', () => {
  it('replays identical response without executing handler twice', async () => {
    const app = createTestApp();

    const first = await request(app)
      .post('/items')
      .set('Idempotency-Key', 'key-123')
      .send({ amount: '100.00' });
    const second = await request(app)
      .post('/items')
      .set('Idempotency-Key', 'key-123')
      .send({ amount: '100.00' });

    expect(first.status).toBe(201);
    expect(second.status).toBe(201);
    expect(second.headers['x-idempotent-replay']).toBe('true');
    expect(second.body).toEqual(first.body);

    const countRes = await request(app).get('/count');
    expect(countRes.body.count).toBe(1);
  });

  it('rejects reusing the same key with a different payload with 409', async () => {
    const app = createTestApp();

    await request(app)
      .post('/items')
      .set('Idempotency-Key', 'key-abc')
      .send({ amount: '100.00' });

    const conflict = await request(app)
      .post('/items')
      .set('Idempotency-Key', 'key-abc')
      .send({ amount: '200.00' });

    expect(conflict.status).toBe(409);
  });

  it('isolates idempotency keys across users', async () => {
    const app = createTestApp();

    const resA = await request(app)
      .post('/items')
      .set('x-test-user', 'user-a')
      .set('Idempotency-Key', 'shared-key')
      .send({ amount: '50.00' });
    const resB = await request(app)
      .post('/items')
      .set('x-test-user', 'user-b')
      .set('Idempotency-Key', 'shared-key')
      .send({ amount: '50.00' });

    expect(resA.body.data.id).not.toBe(resB.body.data.id);
  });

  it('releases the key when a request fails with 4xx', async () => {
    const app = createTestApp();

    const fail = await request(app)
      .post('/items')
      .set('Idempotency-Key', 'retry-after-fix')
      .send({ forceError: true });
    expect(fail.status).toBe(400);

    const success = await request(app)
      .post('/items')
      .set('Idempotency-Key', 'retry-after-fix')
      .send({ amount: '75.00' });
    expect(success.status).toBe(201);
  });
});
