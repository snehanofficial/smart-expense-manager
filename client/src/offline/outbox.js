import { generateClientId, getOfflineDb, STORES } from './db';
import { emitOfflineEvent } from './events';

export const OUTBOX_STATUS = {
  PENDING: 'pending',
  SYNCING: 'syncing',
  FAILED: 'failed',
  CONFLICT: 'conflict',
};

export const ENTITY_TYPES = {
  ACCOUNT: 'account',
  EXPENSE: 'expense',
  INCOME: 'income',
  MONTHLY_BUDGET: 'monthlyBudget',
  CATEGORY_BUDGET: 'categoryBudget',
  NOTIFICATION: 'notification',
  SAVINGS_GOAL: 'savingsGoal',
  SAVINGS_CONTRIBUTION: 'savingsContribution',
};

export const OPERATION_TYPES = {
  CREATE: 'CREATE',
  UPDATE: 'UPDATE',
  DELETE: 'DELETE',
  UPSERT: 'UPSERT',
};

const MAX_AUTO_RETRIES = 8;
const BASE_BACKOFF_MS = 2000;
const MAX_BACKOFF_MS = 5 * 60 * 1000;

export function computeBackoffMs(attemptCount) {
  const exp = Math.min(MAX_BACKOFF_MS, BASE_BACKOFF_MS * Math.pow(2, Math.max(0, attemptCount - 1)));
  const jitter = Math.floor(Math.random() * Math.min(1000, exp * 0.25));
  return Math.min(MAX_BACKOFF_MS, exp + jitter);
}

/**
 * Enqueues or coalesces an outbox operation inside an existing readwrite transaction
 * containing the `outbox` store (or opens one if not provided).
 * Returns { operation, skipped: boolean }.
 */
export async function enqueueOutboxOperation({
  tx,
  userId,
  entityType,
  entityId,
  operation,
  payload,
  baseUpdatedAt = null,
}) {
  const ownTx = !tx;
  const activeTx = ownTx ? (await getOfflineDb()).transaction(STORES.OUTBOX, 'readwrite') : tx;
  const store = activeTx.objectStore(STORES.OUTBOX);
  const index = store.index('byEntity');

  const existingOps = await index.getAll([userId, entityType, entityId]);
  const pendingOps = existingOps.filter(
    (op) => op.status === OUTBOX_STATUS.PENDING || op.status === OUTBOX_STATUS.FAILED
  );
  const nowIso = new Date().toISOString();

  const existingCreate = pendingOps.find((op) => op.operation === OPERATION_TYPES.CREATE);
  const existingUpdate = pendingOps.find((op) => op.operation === OPERATION_TYPES.UPDATE);
  const existingUpsert = pendingOps.find((op) => op.operation === OPERATION_TYPES.UPSERT);

  let result = { operation: null, skipped: false };

  if (existingCreate && operation === OPERATION_TYPES.UPDATE) {
    const merged = {
      ...existingCreate,
      payload: { ...existingCreate.payload, ...payload },
      status: OUTBOX_STATUS.PENDING,
      nextRetryAt: null,
      error: null,
      updatedAt: nowIso,
    };
    await store.put(merged);
    result = { operation: merged, skipped: false };
  } else if (existingCreate && operation === OPERATION_TYPES.DELETE) {
    // Created and deleted offline before ever reaching the server: cancel cleanly.
    await store.delete(existingCreate.operationId);
    for (const op of pendingOps) {
      if (op.operationId !== existingCreate.operationId) {
        await store.delete(op.operationId);
      }
    }
    result = { operation: null, skipped: true };
  } else if (existingUpdate && operation === OPERATION_TYPES.UPDATE) {
    const merged = {
      ...existingUpdate,
      payload: { ...existingUpdate.payload, ...payload },
      status: OUTBOX_STATUS.PENDING,
      nextRetryAt: null,
      error: null,
      updatedAt: nowIso,
    };
    await store.put(merged);
    result = { operation: merged, skipped: false };
  } else if (existingUpdate && operation === OPERATION_TYPES.DELETE) {
    await store.delete(existingUpdate.operationId);
    const deleteOp = {
      operationId: generateClientId(),
      idempotencyKey: generateClientId(),
      userId,
      entityType,
      entityId,
      operation: OPERATION_TYPES.DELETE,
      payload: payload ?? {},
      baseUpdatedAt: baseUpdatedAt ?? existingUpdate.baseUpdatedAt ?? null,
      createdAt: nowIso,
      attemptCount: 0,
      lastAttemptAt: null,
      nextRetryAt: null,
      status: OUTBOX_STATUS.PENDING,
      error: null,
    };
    await store.put(deleteOp);
    result = { operation: deleteOp, skipped: false };
  } else if (existingUpsert && operation === OPERATION_TYPES.UPSERT) {
    const merged = {
      ...existingUpsert,
      payload: { ...existingUpsert.payload, ...payload },
      status: OUTBOX_STATUS.PENDING,
      nextRetryAt: null,
      error: null,
      updatedAt: nowIso,
    };
    await store.put(merged);
    result = { operation: merged, skipped: false };
  } else {
    const newOp = {
      operationId: generateClientId(),
      idempotencyKey: generateClientId(),
      userId,
      entityType,
      entityId,
      operation,
      payload: payload ?? {},
      baseUpdatedAt,
      createdAt: nowIso,
      attemptCount: 0,
      lastAttemptAt: null,
      nextRetryAt: null,
      status: OUTBOX_STATUS.PENDING,
      error: null,
    };
    await store.put(newOp);
    result = { operation: newOp, skipped: false };
  }

  if (ownTx) {
    await activeTx.done;
    emitOfflineEvent('outbox-changed', { userId });
  }

  return result;
}

export async function listOutboxOperations(userId) {
  if (!userId) return [];
  const db = await getOfflineDb();
  const items = await db.getAllFromIndex(STORES.OUTBOX, 'byUser', userId);
  return items.toSorted((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export async function getOutboxSummary(userId) {
  if (!userId) {
    return { pending: 0, syncing: 0, failed: 0, conflict: 0, total: 0, items: [] };
  }
  const items = await listOutboxOperations(userId);
  let pending = 0;
  let syncing = 0;
  let failed = 0;
  let conflict = 0;

  for (const item of items) {
    if (item.status === OUTBOX_STATUS.PENDING) pending += 1;
    else if (item.status === OUTBOX_STATUS.SYNCING) syncing += 1;
    else if (item.status === OUTBOX_STATUS.FAILED) failed += 1;
    else if (item.status === OUTBOX_STATUS.CONFLICT) conflict += 1;
  }

  return {
    pending,
    syncing,
    failed,
    conflict,
    total: items.length,
    items,
  };
}

export async function getPendingEntityIds(userId, entityType) {
  const ops = await listOutboxOperations(userId);
  const ids = new Set();
  for (const op of ops) {
    if (op.entityType === entityType) {
      ids.add(op.entityId);
    }
  }
  return ids;
}

export async function recoverInterruptedOutbox(userId) {
  const db = await getOfflineDb();
  const ops = await db.getAllFromIndex(STORES.OUTBOX, 'byUserStatus', [
    userId,
    OUTBOX_STATUS.SYNCING,
  ]);
  if (ops.length === 0) return 0;

  const tx = db.transaction(STORES.OUTBOX, 'readwrite');
  for (const op of ops) {
    await tx.store.put({ ...op, status: OUTBOX_STATUS.PENDING });
  }
  await tx.done;
  return ops.length;
}

export async function retryFailedOperations(userId) {
  const db = await getOfflineDb();
  const ops = await db.getAllFromIndex(STORES.OUTBOX, 'byUserStatus', [
    userId,
    OUTBOX_STATUS.FAILED,
  ]);
  if (ops.length === 0) return 0;

  const tx = db.transaction(STORES.OUTBOX, 'readwrite');
  for (const op of ops) {
    await tx.store.put({
      ...op,
      status: OUTBOX_STATUS.PENDING,
      attemptCount: 0,
      nextRetryAt: null,
      error: null,
    });
  }
  await tx.done;
  emitOfflineEvent('outbox-changed', { userId });
  return ops.length;
}

export async function deleteOutboxOperation(operationId, userId) {
  const db = await getOfflineDb();
  await db.delete(STORES.OUTBOX, operationId);
  emitOfflineEvent('outbox-changed', { userId });
}

export async function clearUserOutbox(userId) {
  const db = await getOfflineDb();
  const ops = await db.getAllFromIndex(STORES.OUTBOX, 'byUser', userId);
  const tx = db.transaction(STORES.OUTBOX, 'readwrite');
  for (const op of ops) {
    await tx.store.delete(op.operationId);
  }
  await tx.done;
  emitOfflineEvent('outbox-changed', { userId });
}

export function shouldGiveUpRetrying(attemptCount) {
  return attemptCount >= MAX_AUTO_RETRIES;
}
