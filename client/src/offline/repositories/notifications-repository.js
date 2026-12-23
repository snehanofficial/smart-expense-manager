import { NOTIFICATION_SCOPES, NOTIFICATION_TYPES } from '@smart-expense-manager/contracts';
import { getOfflineDb, STORES } from '../db';
import { emitOfflineEvent } from '../events';
import { parseMoneyToMinor } from '../money';
import { enqueueOutboxOperation, ENTITY_TYPES, OPERATION_TYPES } from '../outbox';
import { recordStorageWarning } from '../storage';
import { getBudgetSummaryLocal } from './budgets-repository';

export async function listNotificationsLocal(
  userId,
  { page = 1, limit = 20, unreadOnly = false } = {}
) {
  if (!userId) {
    return { items: [], meta: { page: 1, limit, total: 0, totalPages: 0, unreadCount: 0 } };
  }
  const db = await getOfflineDb();
  const all = await db.getAllFromIndex(STORES.NOTIFICATIONS, 'byUser', userId);
  const sorted = all.toSorted((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  const unreadCount = sorted.filter((item) => !item.isRead).length;
  const filtered = unreadOnly ? sorted.filter((item) => !item.isRead) : sorted;

  const total = filtered.length;
  const totalPages = total === 0 ? 0 : Math.ceil(total / limit);
  const start = (Math.max(1, page) - 1) * limit;

  return {
    items: filtered.slice(start, start + limit),
    meta: { page, limit, total, totalPages, unreadCount },
  };
}

export async function markNotificationReadLocal(userId, id) {
  const db = await getOfflineDb();
  const existing = await db.get(STORES.NOTIFICATIONS, [userId, id]);
  if (!existing) return null;
  const updated = { ...existing, isRead: true };
  try {
    const tx = db.transaction([STORES.NOTIFICATIONS, STORES.OUTBOX], 'readwrite');
    await tx.objectStore(STORES.NOTIFICATIONS).put(updated);
    if (!existing.localOnly) {
      await enqueueOutboxOperation({
        tx,
        userId,
        entityType: ENTITY_TYPES.NOTIFICATION,
        entityId: id,
        operation: OPERATION_TYPES.UPDATE,
        payload: { isRead: true },
      });
    }
    await tx.done;
  } catch (error) {
    await recordStorageWarning(userId, error);
  }
  emitOfflineEvent('data-changed', { userId, store: STORES.NOTIFICATIONS });
  return updated;
}

export async function markAllNotificationsReadLocal(userId) {
  const db = await getOfflineDb();
  const unread = await db.getAllFromIndex(STORES.NOTIFICATIONS, 'byUserRead', [userId, false]);
  if (unread.length === 0) return { updatedCount: 0 };

  try {
    const tx = db.transaction([STORES.NOTIFICATIONS, STORES.OUTBOX], 'readwrite');
    const store = tx.objectStore(STORES.NOTIFICATIONS);
    for (const item of unread) {
      await store.put({ ...item, isRead: true });
    }
    await enqueueOutboxOperation({
      tx,
      userId,
      entityType: ENTITY_TYPES.NOTIFICATION,
      entityId: 'read-all',
      operation: OPERATION_TYPES.UPSERT,
      payload: { readAll: true },
    });
    await tx.done;
  } catch (error) {
    await recordStorageWarning(userId, error);
  }
  emitOfflineEvent('data-changed', { userId, store: STORES.NOTIFICATIONS });
  return { updatedCount: unread.length };
}

export async function reconcileNotificationsFromServer(userId, serverItems) {
  if (!userId || !Array.isArray(serverItems)) return;
  try {
    const db = await getOfflineDb();
    const tx = db.transaction(STORES.NOTIFICATIONS, 'readwrite');
    const store = tx.objectStore(STORES.NOTIFICATIONS);
    for (const item of serverItems) {
      if (!item?.id) continue;
      const existing = await store.get([userId, item.id]);
      await store.put({
        ...item,
        userId,
        isRead: existing?.isRead ? true : Boolean(item.isRead),
        localOnly: false,
      });
    }
    await tx.done;
    emitOfflineEvent('data-changed', { userId, store: STORES.NOTIFICATIONS });
  } catch (error) {
    await recordStorageWarning(userId, error);
  }
}

/**
 * Generates deduplicated in-app local budget threshold alerts (80%, 90%, >100%)
 * from locally stored budget and expense records when working offline.
 */
export async function evaluateLocalBudgetAlerts(userId, month, currency = 'INR', timezone = 'Asia/Kolkata') {
  if (!userId || !month) return 0;
  const summary = await getBudgetSummaryLocal(userId, month, currency);
  if (!summary) return 0;

  const db = await getOfflineDb();
  const candidates = [];

  function collectThresholds({ scope, categoryId = null, categoryName = null, percentStr, spent, limit }) {
    const minor = parseMoneyToMinor(percentStr);
    const thresholds = [
      { min: 8000n, type: NOTIFICATION_TYPES.BUDGET_80, label: '80%' },
      { min: 9000n, type: NOTIFICATION_TYPES.BUDGET_90, label: '90%' },
      { min: 10001n, type: NOTIFICATION_TYPES.BUDGET_EXCEEDED, label: '100%' },
    ];
    for (const t of thresholds) {
      if (minor >= t.min) {
        const dedupeKey =
          scope === NOTIFICATION_SCOPES.CATEGORY
            ? `local:${userId}:${month}:CATEGORY:${categoryId}:${t.type}`
            : `local:${userId}:${month}:OVERALL:${t.type}`;
        const message =
          scope === NOTIFICATION_SCOPES.CATEGORY
            ? `${categoryName} spending (${spent}) has reached ${percentStr}% of your ${limit} budget for ${month}.`
            : `Overall spending (${spent}) has reached ${percentStr}% of your ${limit} monthly budget for ${month}.`;
        candidates.push({
          id: dedupeKey,
          userId,
          type: t.type,
          scope,
          budgetPeriod: month,
          categoryId,
          categoryName,
          dedupeKey,
          message,
          timezone,
          isRead: false,
          localOnly: true,
          createdAt: new Date().toISOString(),
        });
      }
    }
  }

  if (summary.overallLimit !== null && summary.utilizationPercent !== null) {
    collectThresholds({
      scope: NOTIFICATION_SCOPES.OVERALL,
      percentStr: summary.utilizationPercent,
      spent: summary.totalSpent,
      limit: summary.overallLimit,
    });
  }

  for (const cat of summary.categories ?? []) {
    collectThresholds({
      scope: NOTIFICATION_SCOPES.CATEGORY,
      categoryId: cat.categoryId,
      categoryName: cat.categoryName,
      percentStr: cat.utilizationPercent,
      spent: cat.spent,
      limit: cat.limit,
    });
  }

  if (candidates.length === 0) return 0;

  let createdCount = 0;
  try {
    const tx = db.transaction(STORES.NOTIFICATIONS, 'readwrite');
    const store = tx.objectStore(STORES.NOTIFICATIONS);
    const dedupeIndex = store.index('byUserDedupeKey');
    for (const alert of candidates) {
      const existing = await dedupeIndex.get([userId, alert.dedupeKey]);
      if (!existing) {
        await store.put(alert);
        createdCount += 1;
      }
    }
    await tx.done;
    if (createdCount > 0) {
      emitOfflineEvent('data-changed', { userId, store: STORES.NOTIFICATIONS });
    }
  } catch (error) {
    await recordStorageWarning(userId, error);
  }
  return createdCount;
}
