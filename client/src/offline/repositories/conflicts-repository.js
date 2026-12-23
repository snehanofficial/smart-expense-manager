import { generateClientId, getOfflineDb, STORES } from '../db';
import { emitOfflineEvent } from '../events';
import { ENTITY_TYPES, OUTBOX_STATUS } from '../outbox';

export async function createConflictRecord({
  userId,
  entityType,
  entityId,
  operationId,
  reason,
  localSnapshot,
  serverSnapshot,
}) {
  const db = await getOfflineDb();
  const conflict = {
    conflictId: generateClientId(),
    userId,
    entityType,
    entityId,
    operationId,
    reason,
    localSnapshot,
    serverSnapshot,
    status: 'open',
    detectedAt: new Date().toISOString(),
    resolvedAt: null,
  };
  await db.put(STORES.CONFLICTS, conflict);
  emitOfflineEvent('conflicts-changed', { userId });
  return conflict;
}

export async function listOpenConflicts(userId) {
  if (!userId) return [];
  const db = await getOfflineDb();
  const all = await db.getAllFromIndex(STORES.CONFLICTS, 'byUserStatus', [userId, 'open']);
  return all.toSorted((a, b) => String(b.detectedAt).localeCompare(String(a.detectedAt)));
}

/**
 * Resolves a conflict explicitly by user choice:
 * - 'keep_server': drops the conflicting outbox op and restores serverSnapshot locally.
 * - 'keep_local': re-queues the outbox op with the server's latest updatedAt so next sync applies it.
 */
export async function resolveConflict({ userId, conflictId, choice }) {
  const db = await getOfflineDb();
  const conflict = await db.get(STORES.CONFLICTS, conflictId);
  if (!conflict || conflict.userId !== userId) return null;

  const storeMap = {
    [ENTITY_TYPES.EXPENSE]: STORES.EXPENSES,
    [ENTITY_TYPES.INCOME]: STORES.INCOME,
    [ENTITY_TYPES.MONTHLY_BUDGET]: STORES.MONTHLY_BUDGETS,
    [ENTITY_TYPES.CATEGORY_BUDGET]: STORES.CATEGORY_BUDGETS,
  };
  const domainStoreName = storeMap[conflict.entityType];

  const tx = db.transaction(
    [STORES.CONFLICTS, STORES.OUTBOX, ...(domainStoreName ? [domainStoreName] : [])],
    'readwrite'
  );

  const conflictStore = tx.objectStore(STORES.CONFLICTS);
  const outboxStore = tx.objectStore(STORES.OUTBOX);
  const op = conflict.operationId ? await outboxStore.get(conflict.operationId) : null;

  if (choice === 'keep_server') {
    if (op) await outboxStore.delete(op.operationId);
    if (domainStoreName && conflict.serverSnapshot) {
      const ds = tx.objectStore(domainStoreName);
      await ds.put({
        ...conflict.serverSnapshot,
        userId,
        syncStatus: 'synced',
        localOnly: false,
        deletedLocally: false,
        serverUpdatedAt: conflict.serverSnapshot.updatedAt ?? null,
      });
    }
  } else if (choice === 'keep_local') {
    if (op) {
      await outboxStore.put({
        ...op,
        status: OUTBOX_STATUS.PENDING,
        attemptCount: 0,
        nextRetryAt: null,
        error: null,
        baseUpdatedAt: conflict.serverSnapshot?.updatedAt ?? null,
      });
    }
    if (domainStoreName && conflict.localSnapshot) {
      const ds = tx.objectStore(domainStoreName);
      await ds.put({
        ...conflict.localSnapshot,
        userId,
        syncStatus: OUTBOX_STATUS.PENDING,
      });
    }
  }

  const resolved = {
    ...conflict,
    status: 'resolved',
    resolution: choice,
    resolvedAt: new Date().toISOString(),
  };
  await conflictStore.put(resolved);
  await tx.done;

  emitOfflineEvent('conflicts-changed', { userId });
  emitOfflineEvent('outbox-changed', { userId });
  emitOfflineEvent('data-changed', { userId, store: domainStoreName });
  return resolved;
}
