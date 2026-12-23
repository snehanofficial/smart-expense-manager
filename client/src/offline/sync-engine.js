import { apiClient } from '@/lib/api-client';
import { getCurrentMonthKey, shiftMonthKey } from '@/lib/format';
import { generateClientId, getOfflineDb, STORES } from './db';
import { emitOfflineEvent } from './events';
import {
  computeBackoffMs,
  ENTITY_TYPES,
  listOutboxOperations,
  OPERATION_TYPES,
  OUTBOX_STATUS,
  recoverInterruptedOutbox,
  shouldGiveUpRetrying,
} from './outbox';
import {
  getSyncMeta,
  saveCachedAccount,
  updateSyncMeta,
} from './repositories/account-repository';
import { reconcileBudgetSummaryFromServer } from './repositories/budgets-repository';
import { createConflictRecord } from './repositories/conflicts-repository';
import {
  evaluateLocalBudgetAlerts,
  reconcileNotificationsFromServer,
} from './repositories/notifications-repository';
import { reconcileSavingsGoalsFromServer } from './repositories/savings-goals-repository';
import {
  reconcileTransactionsFromServer,
  saveCategoriesLocal,
} from './repositories/transactions-repository';

const LEASE_TTL_MS = 30 * 1000;
const DEFAULT_WINDOW_MONTHS = 6;

const tabOwnerId = generateClientId();

function getWindowRange(monthsCount = DEFAULT_WINDOW_MONTHS) {
  const currentMonth = getCurrentMonthKey();
  const startMonth = shiftMonthKey(currentMonth, -(Math.max(1, monthsCount) - 1));
  const [year, month] = currentMonth.split('-').map(Number);
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return {
    from: `${startMonth}-01`,
    to: `${currentMonth}-${String(lastDay).padStart(2, '0')}`,
    months: Array.from({ length: Math.max(1, monthsCount) }, (_, idx) =>
      shiftMonthKey(currentMonth, -idx)
    ),
  };
}

async function acquireSyncLease(userId) {
  const db = await getOfflineDb();
  const lockKey = `sync:${userId}`;
  const now = Date.now();
  const tx = db.transaction(STORES.LOCKS, 'readwrite');
  const existing = await tx.store.get(lockKey);

  if (existing && existing.ownerId !== tabOwnerId && existing.expiresAt > now) {
    await tx.done;
    return false;
  }

  await tx.store.put({
    lockKey,
    ownerId: tabOwnerId,
    expiresAt: now + LEASE_TTL_MS,
  });
  await tx.done;
  return true;
}

async function releaseSyncLease(userId) {
  try {
    const db = await getOfflineDb();
    const lockKey = `sync:${userId}`;
    const existing = await db.get(STORES.LOCKS, lockKey);
    if (existing?.ownerId === tabOwnerId) {
      await db.delete(STORES.LOCKS, lockKey);
    }
  } catch {
    // Ignore release errors.
  }
}

function getIdempotencyHeaders(op) {
  return {
    headers: {
      'Idempotency-Key': op.idempotencyKey,
    },
  };
}

function getRetryAfterMs(error) {
  const raw = error?.headers?.['retry-after'] ?? error?.response?.headers?.['retry-after'];
  if (!raw) return null;
  const seconds = Number(raw);
  if (Number.isFinite(seconds) && seconds >= 0) {
    return seconds * 1000;
  }
  const dateMs = Date.parse(raw);
  if (!Number.isNaN(dateMs)) {
    return Math.max(0, dateMs - Date.now());
  }
  return null;
}

async function fetchAllWindowTransactions(endpoint, from, to) {
  const collected = [];
  let page = 1;
  const limit = 100;
  let totalPages = 1;

  do {
    const response = await apiClient.get(endpoint, {
      params: { from, to, page, limit, sortBy: 'date', sortOrder: 'desc' },
    });
    const items = response.data?.data ?? [];
    const meta = response.data?.meta;
    collected.push(...items);
    totalPages = meta?.totalPages ?? 1;
    page += 1;
  } while (page <= totalPages && page <= 20);

  return collected;
}

async function markEntitySynced(userId, storeName, entityKey, serverRecord) {
  const db = await getOfflineDb();
  await db.put(storeName, {
    ...serverRecord,
    userId,
    serverUpdatedAt: serverRecord.updatedAt ?? null,
    syncStatus: 'synced',
    localOnly: false,
    deletedLocally: false,
  });
  emitOfflineEvent('data-changed', { userId, store: storeName, entityId: entityKey });
}

async function executeOutboxOperation(userId, op) {
  const db = await getOfflineDb();

  if (op.entityType === ENTITY_TYPES.EXPENSE || op.entityType === ENTITY_TYPES.INCOME) {
    const isIncome = op.entityType === ENTITY_TYPES.INCOME;
    const basePath = isIncome ? '/income' : '/expenses';
    const storeName = isIncome ? STORES.INCOME : STORES.EXPENSES;

    if (op.operation === OPERATION_TYPES.CREATE) {
      const res = await apiClient.post(basePath, op.payload, getIdempotencyHeaders(op));
      const created = res.data?.data;
      const tx = db.transaction([storeName, STORES.OUTBOX], 'readwrite');
      await tx.objectStore(storeName).delete([userId, op.entityId]);
      if (created?.id) {
        await tx.objectStore(storeName).put({
          ...created,
          userId,
          serverUpdatedAt: created.updatedAt ?? null,
          syncStatus: 'synced',
          localOnly: false,
          deletedLocally: false,
        });
      }
      await tx.objectStore(STORES.OUTBOX).delete(op.operationId);
      await tx.done;
      emitOfflineEvent('data-changed', { userId, store: storeName });
      return { ok: true };
    }

    if (op.operation === OPERATION_TYPES.UPDATE) {
      if (op.baseUpdatedAt) {
        try {
          const check = await apiClient.get(`${basePath}/${op.entityId}`);
          const serverRecord = check.data?.data;
          if (serverRecord?.updatedAt && serverRecord.updatedAt !== op.baseUpdatedAt) {
            const localSnapshot = await db.get(storeName, [userId, op.entityId]);
            await createConflictRecord({
              userId,
              entityType: op.entityType,
              entityId: op.entityId,
              operationId: op.operationId,
              reason: 'This record was modified on another device while you were offline.',
              localSnapshot,
              serverSnapshot: serverRecord,
            });
            await db.put(STORES.OUTBOX, {
              ...op,
              status: OUTBOX_STATUS.CONFLICT,
              error: 'Conflict detected: server version changed.',
            });
            if (localSnapshot) {
              await db.put(storeName, { ...localSnapshot, syncStatus: OUTBOX_STATUS.CONFLICT });
            }
            return { ok: false, conflict: true };
          }
        } catch (err) {
          if (err?.status === 404) {
            const localSnapshot = await db.get(storeName, [userId, op.entityId]);
            await createConflictRecord({
              userId,
              entityType: op.entityType,
              entityId: op.entityId,
              operationId: op.operationId,
              reason: 'This record was deleted on another device while you edited it offline.',
              localSnapshot,
              serverSnapshot: null,
            });
            await db.put(STORES.OUTBOX, {
              ...op,
              status: OUTBOX_STATUS.CONFLICT,
              error: 'Record no longer exists on server.',
            });
            return { ok: false, conflict: true };
          }
          throw err;
        }
      }

      const res = await apiClient.patch(
        `${basePath}/${op.entityId}`,
        op.payload,
        getIdempotencyHeaders(op)
      );
      const updated = res.data?.data;
      if (updated) {
        await markEntitySynced(userId, storeName, op.entityId, updated);
      }
      await db.delete(STORES.OUTBOX, op.operationId);
      return { ok: true };
    }

    if (op.operation === OPERATION_TYPES.DELETE) {
      try {
        await apiClient.delete(`${basePath}/${op.entityId}`, getIdempotencyHeaders(op));
      } catch (err) {
        if (err?.status !== 404) throw err;
      }
      const tx = db.transaction([storeName, STORES.OUTBOX], 'readwrite');
      await tx.objectStore(storeName).delete([userId, op.entityId]);
      await tx.objectStore(STORES.OUTBOX).delete(op.operationId);
      await tx.done;
      emitOfflineEvent('data-changed', { userId, store: storeName });
      return { ok: true };
    }
  }

  if (op.entityType === ENTITY_TYPES.MONTHLY_BUDGET) {
    const { month, amount, categoryBudgets } = op.payload;
    const body = { amount };
    if (Array.isArray(categoryBudgets)) body.categoryBudgets = categoryBudgets;
    const res = await apiClient.put(`/budgets/${month}`, body, getIdempotencyHeaders(op));
    await db.delete(STORES.OUTBOX, op.operationId);
    if (res.data?.data) {
      await reconcileBudgetSummaryFromServer(userId, res.data.data);
    }
    return { ok: true };
  }

  if (op.entityType === ENTITY_TYPES.CATEGORY_BUDGET) {
    const { month, categoryId, amount } = op.payload;
    if (op.operation === OPERATION_TYPES.DELETE) {
      try {
        await apiClient.delete(
          `/budgets/${month}/categories/${categoryId}`,
          getIdempotencyHeaders(op)
        );
      } catch (err) {
        if (err?.status !== 404) throw err;
      }
      const tx = db.transaction([STORES.CATEGORY_BUDGETS, STORES.OUTBOX], 'readwrite');
      await tx.objectStore(STORES.CATEGORY_BUDGETS).delete([userId, month, categoryId]);
      await tx.objectStore(STORES.OUTBOX).delete(op.operationId);
      await tx.done;
      emitOfflineEvent('data-changed', { userId, store: STORES.CATEGORY_BUDGETS });
      return { ok: true };
    }

    const res = await apiClient.put(
      `/budgets/${month}/categories/${categoryId}`,
      { amount },
      getIdempotencyHeaders(op)
    );
    await db.delete(STORES.OUTBOX, op.operationId);
    if (res.data?.data) {
      await reconcileBudgetSummaryFromServer(userId, res.data.data);
    }
    return { ok: true };
  }

  if (op.entityType === ENTITY_TYPES.NOTIFICATION) {
    if (op.entityId === 'read-all') {
      await apiClient.post('/notifications/read-all', {}, getIdempotencyHeaders(op));
    } else {
      await apiClient.patch(
        `/notifications/${op.entityId}/read`,
        {},
        getIdempotencyHeaders(op)
      );
    }
    await db.delete(STORES.OUTBOX, op.operationId);
    return { ok: true };
  }

  if (op.entityType === ENTITY_TYPES.ACCOUNT) {
    const res = await apiClient.patch('/account', op.payload, getIdempotencyHeaders(op));
    if (res.data?.data) {
      await saveCachedAccount(res.data.data);
    }
    await db.delete(STORES.OUTBOX, op.operationId);
    emitOfflineEvent('account-updated', { userId });
    return { ok: true };
  }

  if (op.entityType === ENTITY_TYPES.SAVINGS_GOAL) {
    const isStatusOp = String(op.entityId).endsWith(':status');
    if (isStatusOp) {
      const goalId = op.payload?.id ?? String(op.entityId).split(':')[0];
      const res = await apiClient.patch(
        `/savings-goals/${goalId}/status`,
        { action: op.payload?.action },
        getIdempotencyHeaders(op)
      );
      if (res.data?.data) {
        await markEntitySynced(userId, STORES.SAVINGS_GOALS, goalId, res.data.data);
      }
      await db.delete(STORES.OUTBOX, op.operationId);
      return { ok: true };
    }

    if (op.operation === OPERATION_TYPES.CREATE) {
      const res = await apiClient.post('/savings-goals', op.payload, getIdempotencyHeaders(op));
      const created = res.data?.data;
      const tx = db.transaction(
        [STORES.SAVINGS_GOALS, STORES.SAVINGS_CONTRIBUTIONS, STORES.OUTBOX],
        'readwrite'
      );
      await tx.objectStore(STORES.SAVINGS_GOALS).delete([userId, op.entityId]);
      if (created?.id) {
        await tx.objectStore(STORES.SAVINGS_GOALS).put({
          ...created,
          userId,
          serverUpdatedAt: created.updatedAt ?? null,
          syncStatus: 'synced',
          localOnly: false,
          deletedLocally: false,
        });
        const outboxStore = tx.objectStore(STORES.OUTBOX);
        const queued = await outboxStore.index('byUser').getAll(userId);
        for (const q of queued) {
          if (
            q.entityType === ENTITY_TYPES.SAVINGS_CONTRIBUTION &&
            q.payload?.goalId === op.entityId
          ) {
            await outboxStore.put({
              ...q,
              payload: { ...q.payload, goalId: created.id },
            });
          } else if (
            q.entityType === ENTITY_TYPES.SAVINGS_GOAL &&
            String(q.entityId) === `${op.entityId}:status`
          ) {
            await outboxStore.put({
              ...q,
              entityId: `${created.id}:status`,
              payload: { ...q.payload, id: created.id },
            });
          }
        }
        const localContribs = await tx
          .objectStore(STORES.SAVINGS_CONTRIBUTIONS)
          .index('byUserGoal')
          .getAll([userId, op.entityId]);
        for (const c of localContribs) {
          await tx.objectStore(STORES.SAVINGS_CONTRIBUTIONS).put({
            ...c,
            savingsGoalId: created.id,
          });
        }
      }
      await tx.objectStore(STORES.OUTBOX).delete(op.operationId);
      await tx.done;
      emitOfflineEvent('data-changed', { userId, store: STORES.SAVINGS_GOALS });
      return { ok: true };
    }

    if (op.operation === OPERATION_TYPES.UPDATE) {
      const res = await apiClient.patch(
        `/savings-goals/${op.entityId}`,
        op.payload,
        getIdempotencyHeaders(op)
      );
      if (res.data?.data) {
        await markEntitySynced(userId, STORES.SAVINGS_GOALS, op.entityId, res.data.data);
      }
      await db.delete(STORES.OUTBOX, op.operationId);
      return { ok: true };
    }

    if (op.operation === OPERATION_TYPES.DELETE) {
      try {
        await apiClient.delete(`/savings-goals/${op.entityId}`, getIdempotencyHeaders(op));
      } catch (err) {
        if (err?.status !== 404) throw err;
      }
      const tx = db.transaction([STORES.SAVINGS_GOALS, STORES.OUTBOX], 'readwrite');
      await tx.objectStore(STORES.SAVINGS_GOALS).delete([userId, op.entityId]);
      await tx.objectStore(STORES.OUTBOX).delete(op.operationId);
      await tx.done;
      emitOfflineEvent('data-changed', { userId, store: STORES.SAVINGS_GOALS });
      return { ok: true };
    }
  }

  if (op.entityType === ENTITY_TYPES.SAVINGS_CONTRIBUTION) {
    const { goalId, ...body } = op.payload ?? {};
    if (op.operation === OPERATION_TYPES.CREATE) {
      const res = await apiClient.post(
        `/savings-goals/${goalId}/contributions`,
        body,
        getIdempotencyHeaders(op)
      );
      const created = res.data?.data;
      const tx = db.transaction([STORES.SAVINGS_CONTRIBUTIONS, STORES.OUTBOX], 'readwrite');
      await tx.objectStore(STORES.SAVINGS_CONTRIBUTIONS).delete([userId, op.entityId]);
      if (created?.id) {
        await tx.objectStore(STORES.SAVINGS_CONTRIBUTIONS).put({
          ...created,
          userId,
          savingsGoalId: goalId,
          syncStatus: 'synced',
          localOnly: false,
          deletedLocally: false,
        });
      }
      await tx.objectStore(STORES.OUTBOX).delete(op.operationId);
      await tx.done;
      emitOfflineEvent('data-changed', {
        userId,
        store: STORES.SAVINGS_CONTRIBUTIONS,
        entityId: goalId,
      });
      return { ok: true };
    }

    if (op.operation === OPERATION_TYPES.UPDATE) {
      const res = await apiClient.patch(
        `/savings-goals/${goalId}/contributions/${op.entityId}`,
        body,
        getIdempotencyHeaders(op)
      );
      if (res.data?.data) {
        await db.put(STORES.SAVINGS_CONTRIBUTIONS, {
          ...res.data.data,
          userId,
          savingsGoalId: goalId,
          syncStatus: 'synced',
          localOnly: false,
          deletedLocally: false,
        });
      }
      await db.delete(STORES.OUTBOX, op.operationId);
      emitOfflineEvent('data-changed', {
        userId,
        store: STORES.SAVINGS_CONTRIBUTIONS,
        entityId: goalId,
      });
      return { ok: true };
    }

    if (op.operation === OPERATION_TYPES.DELETE) {
      try {
        await apiClient.delete(
          `/savings-goals/${goalId}/contributions/${op.entityId}`,
          getIdempotencyHeaders(op)
        );
      } catch (err) {
        if (err?.status !== 404) throw err;
      }
      const tx = db.transaction([STORES.SAVINGS_CONTRIBUTIONS, STORES.OUTBOX], 'readwrite');
      await tx.objectStore(STORES.SAVINGS_CONTRIBUTIONS).delete([userId, op.entityId]);
      await tx.objectStore(STORES.OUTBOX).delete(op.operationId);
      await tx.done;
      emitOfflineEvent('data-changed', {
        userId,
        store: STORES.SAVINGS_CONTRIBUTIONS,
        entityId: goalId,
      });
      return { ok: true };
    }
  }

  await db.delete(STORES.OUTBOX, op.operationId);
  return { ok: true };
}

/**
 * Uploads eligible pending outbox operations in FIFO order.
 */
export async function pushOutbox(userId) {
  await recoverInterruptedOutbox(userId);
  const ops = await listOutboxOperations(userId);
  const db = await getOfflineDb();
  const now = Date.now();
  let pushed = 0;
  let failed = 0;
  let conflicts = 0;
  let authPaused = false;

  for (const op of ops) {
    if (op.status !== OUTBOX_STATUS.PENDING) continue;
    if (op.nextRetryAt && Date.parse(op.nextRetryAt) > now) continue;

    await db.put(STORES.OUTBOX, {
      ...op,
      status: OUTBOX_STATUS.SYNCING,
      lastAttemptAt: new Date().toISOString(),
    });
    emitOfflineEvent('outbox-changed', { userId });

    try {
      const result = await executeOutboxOperation(userId, op);
      if (result?.conflict) {
        conflicts += 1;
      } else {
        pushed += 1;
      }
      emitOfflineEvent('outbox-changed', { userId });
    } catch (error) {
      const status = error?.status ?? 0;

      if (status === 401) {
        await db.put(STORES.OUTBOX, {
          ...op,
          status: OUTBOX_STATUS.PENDING,
          error: 'Session expired. Sign in again to synchronize.',
        });
        authPaused = true;
        emitOfflineEvent('auth-expired', { userId });
        break;
      }

      if (status === 409) {
        await createConflictRecord({
          userId,
          entityType: op.entityType,
          entityId: op.entityId,
          operationId: op.operationId,
          reason: error?.message || 'Server reported a data conflict.',
          localSnapshot: op.payload,
          serverSnapshot: null,
        });
        await db.put(STORES.OUTBOX, {
          ...op,
          status: OUTBOX_STATUS.CONFLICT,
          error: error?.message || 'Conflict detected.',
        });
        conflicts += 1;
        emitOfflineEvent('outbox-changed', { userId });
        continue;
      }

      if (status === 400 || status === 403 || status === 422) {
        await db.put(STORES.OUTBOX, {
          ...op,
          status: OUTBOX_STATUS.FAILED,
          attemptCount: op.attemptCount + 1,
          error: error?.message || 'Validation or permission error prevented sync.',
        });
        failed += 1;
        emitOfflineEvent('outbox-changed', { userId });
        continue;
      }

      const nextAttempts = op.attemptCount + 1;
      const retryAfter = status === 429 ? getRetryAfterMs(error) : null;
      const delayMs = retryAfter ?? computeBackoffMs(nextAttempts);
      const giveUp = shouldGiveUpRetrying(nextAttempts);

      await db.put(STORES.OUTBOX, {
        ...op,
        status: giveUp ? OUTBOX_STATUS.FAILED : OUTBOX_STATUS.PENDING,
        attemptCount: nextAttempts,
        nextRetryAt: giveUp ? null : new Date(Date.now() + delayMs).toISOString(),
        error: error?.message || 'Network error. Will retry automatically.',
      });
      failed += 1;
      emitOfflineEvent('outbox-changed', { userId });

      if (status === 0) {
        break;
      }
    }
  }

  return { pushed, failed, conflicts, authPaused };
}

/**
 * Pulls categories, expenses, income, budgets, notifications, and savings goals
 * for the configured history window without overwriting pending local edits.
 */
export async function pullServerData(userId, { windowMonths = DEFAULT_WINDOW_MONTHS } = {}) {
  const { from, to, months } = getWindowRange(windowMonths);

  const [categoriesRes, expenses, income, notificationsRes, goalsRes] = await Promise.all([
    apiClient.get('/categories'),
    fetchAllWindowTransactions('/expenses', from, to),
    fetchAllWindowTransactions('/income', from, to),
    apiClient.get('/notifications', { params: { page: 1, limit: 100 } }),
    apiClient.get('/savings-goals').catch(() => null),
  ]);

  await saveCategoriesLocal(userId, categoriesRes.data?.data ?? []);
  await reconcileTransactionsFromServer(userId, 'expense', expenses, {
    windowFrom: from,
    windowTo: to,
    pruneDeleted: true,
  });
  await reconcileTransactionsFromServer(userId, 'income', income, {
    windowFrom: from,
    windowTo: to,
    pruneDeleted: true,
  });
  await reconcileNotificationsFromServer(userId, notificationsRes.data?.data ?? []);

  if (goalsRes?.data?.data) {
    await reconcileSavingsGoalsFromServer(userId, goalsRes.data.data, { pruneDeleted: true });
  }

  for (const month of months) {
    try {
      const budgetRes = await apiClient.get('/budgets', { params: { month } });
      if (budgetRes.data?.data) {
        await reconcileBudgetSummaryFromServer(userId, budgetRes.data.data);
      }
    } catch {
      // Keep cached budget for this month if unreachable.
    }
  }

  const meta = await updateSyncMeta(userId, {
    lastSuccessfulSyncAt: new Date().toISOString(),
    lastBootstrapAt: new Date().toISOString(),
    historyFrom: from,
    historyTo: to,
    windowMonths,
    lastError: null,
  });

  return meta;
}

/**
 * Full bidirectional sync cycle guarded by a cross-tab IndexedDB lease.
 */
export async function runSyncCycle(userId, options = {}) {
  if (!userId) return { skipped: true, reason: 'no-user' };
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { skipped: true, reason: 'offline' };
  }

  const acquired = await acquireSyncLease(userId);
  if (!acquired) {
    return { skipped: true, reason: 'lease-held' };
  }

  emitOfflineEvent('sync-started', { userId });

  try {
    const pushResult = await pushOutbox(userId);
    if (pushResult.authPaused) {
      return { skipped: false, ...pushResult, pulled: false };
    }

    const existingMeta = await getSyncMeta(userId);
    const windowMonths = options.windowMonths ?? existingMeta?.windowMonths ?? DEFAULT_WINDOW_MONTHS;
    const pullMeta = await pullServerData(userId, { windowMonths });

    await evaluateLocalBudgetAlerts(userId, getCurrentMonthKey(), options.currency, options.timezone);

    emitOfflineEvent('sync-completed', { userId, pushResult, syncMeta: pullMeta });
    return { skipped: false, ...pushResult, pulled: true, syncMeta: pullMeta };
  } catch (error) {
    await updateSyncMeta(userId, {
      lastError: error?.message || 'Synchronization failed.',
    });
    emitOfflineEvent('sync-failed', { userId, error: error?.message });
    return { skipped: false, error: error?.message };
  } finally {
    await releaseSyncLease(userId);
  }
}

export async function registerBackgroundSync() {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return false;
  try {
    const registration = await navigator.serviceWorker.ready;
    if ('sync' in registration) {
      await registration.sync.register('ledgerline-sync');
      return true;
    }
  } catch {
    // Background Sync is a progressive enhancement only.
  }
  return false;
}
