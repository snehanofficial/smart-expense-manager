import crypto from 'node:crypto';
import { ERROR_CODES } from '@smart-expense-manager/contracts';

const DEFAULT_TTL_MS = 24 * 60 * 60 * 1000;
const MAX_ENTRIES = 10000;

function canonicalStringify(value) {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map(canonicalStringify).join(',')}]`;
  }
  const keys = Object.keys(value).toSorted();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalStringify(value[k])}`).join(',')}}`;
}

function hashPayload(body) {
  return crypto.createHash('sha256').update(canonicalStringify(body ?? null)).digest('hex');
}

export function createIdempotencyMiddleware(options = {}) {
  const { ttlMs = DEFAULT_TTL_MS } = options;
  const cache = new Map();

  function pruneExpired(now) {
    if (cache.size < MAX_ENTRIES) return;
    for (const [entryKey, entry] of cache) {
      if (entry.expiresAt <= now) {
        cache.delete(entryKey);
      }
    }
  }

  return function idempotencyMiddleware(req, res, next) {
    const method = req.method?.toUpperCase();
    if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
      return next();
    }

    const rawKey = req.get?.('Idempotency-Key') ?? req.headers?.['idempotency-key'];
    const idempotencyKey = typeof rawKey === 'string' ? rawKey.trim() : '';
    if (!idempotencyKey) {
      return next();
    }

    if (idempotencyKey.length > 128) {
      return res.status(400).json({
        error: {
          code: ERROR_CODES.VALIDATION_ERROR,
          message: 'Idempotency-Key header must be 128 characters or fewer.',
          details: [],
        },
      });
    }

    const userId = req.user?.id || 'anonymous';
    const scopeKey = `${userId}:${method}:${req.baseUrl}${req.path}:${idempotencyKey}`;
    const payloadHash = hashPayload(req.body);
    const now = Date.now();
    pruneExpired(now);

    const existing = cache.get(scopeKey);
    if (existing && existing.expiresAt > now) {
      if (existing.payloadHash !== payloadHash) {
        return res.status(409).json({
          error: {
            code: ERROR_CODES.CONFLICT,
            message: 'Idempotency-Key was already used with a different request payload.',
            details: [],
          },
        });
      }

      if (existing.inFlight) {
        return res.status(409).json({
          error: {
            code: ERROR_CODES.CONFLICT,
            message: 'A request with this Idempotency-Key is already in progress.',
            details: [],
          },
        });
      }

      res.setHeader('X-Idempotent-Replay', 'true');
      if (existing.status === 204) {
        return res.status(204).end();
      }
      return res.status(existing.status).json(existing.body);
    }

    cache.set(scopeKey, {
      payloadHash,
      inFlight: true,
      expiresAt: now + ttlMs,
    });

    const originalJson = res.json.bind(res);
    const originalEnd = res.end.bind(res);
    let recorded = false;

    function finalize(status, body) {
      if (recorded) return;
      recorded = true;
      if (status >= 200 && status < 300) {
        cache.set(scopeKey, {
          payloadHash,
          inFlight: false,
          status,
          body,
          expiresAt: Date.now() + ttlMs,
        });
      } else {
        // Release the key on non-2xx errors so clients can safely retry after fixing issues.
        cache.delete(scopeKey);
      }
    }

    res.json = (body) => {
      finalize(res.statusCode, body);
      return originalJson(body);
    };

    res.end = (...args) => {
      finalize(res.statusCode, undefined);
      return originalEnd(...args);
    };

    return next();
  };
}
