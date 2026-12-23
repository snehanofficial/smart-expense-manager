import { getOfflineDb, STORES } from '../db';
import { emitOfflineEvent } from '../events';
import {
  enqueueOutboxOperation,
  ENTITY_TYPES,
  OPERATION_TYPES,
  OUTBOX_STATUS,
} from '../outbox';
import { recordStorageWarning } from '../storage';

const LAST_USER_KEY = 'ledgerline:last-user-id';

function safeSetLastUserId(userId) {
  try {
    if (userId) {
      localStorage.setItem(LAST_USER_KEY, userId);
    } else {
      localStorage.removeItem(LAST_USER_KEY);
    }
  } catch {
    // Ignore storage access errors in restricted contexts.
  }
}

export function getLastAuthorizedUserId() {
  try {
    return localStorage.getItem(LAST_USER_KEY) || null;
  } catch {
    return null;
  }
}

/**
 * Persists non-secret account metadata only (never passwords or session tokens)
 * so a previously authenticated trusted device can access cached records offline.
 */
export async function saveCachedAccount(user) {
  if (!user?.id) return null;
  const record = {
    userId: user.id,
    id: user.id,
    name: user.name ?? '',
    email: user.email ?? '',
    image: user.image ?? null,
    currency: user.currency ?? 'INR',
    timezone: user.timezone ?? 'Asia/Kolkata',
    emailVerified: Boolean(user.emailVerified),
    emailNotificationsEnabled: user.emailNotificationsEnabled ?? true,
    createdAt: user.createdAt ?? null,
    lastOnlineAuthAt: new Date().toISOString(),
    offlineEnabled: true,
  };

  try {
    const db = await getOfflineDb();
    await db.put(STORES.ACCOUNTS, record);
    safeSetLastUserId(user.id);
    emitOfflineEvent('account-updated', { userId: user.id });
    return record;
  } catch (error) {
    await recordStorageWarning(user.id, error);
    return record;
  }
}

export async function getCachedAccount(userId) {
  const targetId = userId || getLastAuthorizedUserId();
  if (!targetId) return null;
  try {
    const db = await getOfflineDb();
    return (await db.get(STORES.ACCOUNTS, targetId)) ?? null;
  } catch {
    return null;
  }
}

/**
 * Updates cached account preferences locally and queues an ACCOUNT UPSERT
 * outbox operation so edits work offline without blocking on the server.
 */
export async function updateAccountPreferencesLocal(userId, patch) {
  if (!userId) return null;
  const db = await getOfflineDb();
  const existing = (await db.get(STORES.ACCOUNTS, userId)) ?? {
    userId,
    id: userId,
    currency: 'INR',
    timezone: 'Asia/Kolkata',
    emailNotificationsEnabled: true,
    offlineEnabled: true,
  };

  const allowedPatch = {};
  if (patch.name !== undefined) allowedPatch.name = patch.name;
  if (patch.currency !== undefined) allowedPatch.currency = patch.currency;
  if (patch.timezone !== undefined) allowedPatch.timezone = patch.timezone;
  if (patch.emailNotificationsEnabled !== undefined) {
    allowedPatch.emailNotificationsEnabled = Boolean(patch.emailNotificationsEnabled);
  }

  const updated = {
    ...existing,
    ...allowedPatch,
    userId,
    syncStatus: OUTBOX_STATUS.PENDING,
    updatedAt: new Date().toISOString(),
  };

  try {
    const tx = db.transaction([STORES.ACCOUNTS, STORES.OUTBOX], 'readwrite');
    await tx.objectStore(STORES.ACCOUNTS).put(updated);
    await enqueueOutboxOperation({
      tx,
      userId,
      entityType: ENTITY_TYPES.ACCOUNT,
      entityId: userId,
      operation: OPERATION_TYPES.UPSERT,
      payload: allowedPatch,
    });
    await tx.done;
  } catch (error) {
    await recordStorageWarning(userId, error);
    throw error;
  }

  emitOfflineEvent('account-updated', { userId });
  emitOfflineEvent('outbox-changed', { userId });
  return updated;
}

export async function clearLastAuthorizedUser() {
  safeSetLastUserId(null);
}

export async function getSyncMeta(userId) {
  if (!userId) return null;
  try {
    const db = await getOfflineDb();
    return (await db.get(STORES.SYNC_META, userId)) ?? null;
  } catch {
    return null;
  }
}

export async function updateSyncMeta(userId, patch) {
  if (!userId) return null;
  try {
    const db = await getOfflineDb();
    const existing = (await db.get(STORES.SYNC_META, userId)) ?? { userId };
    const next = { ...existing, ...patch, userId };
    await db.put(STORES.SYNC_META, next);
    emitOfflineEvent('sync-meta-updated', { userId });
    return next;
  } catch (error) {
    await recordStorageWarning(userId, error);
    return null;
  }
}

export async function saveCachedSavingsGoals(userId, goals) {
  if (!userId || !Array.isArray(goals)) return;
  try {
    const db = await getOfflineDb();
    const tx = db.transaction(STORES.SAVINGS_GOALS, 'readwrite');
    const existing = await tx.store.index('byUser').getAllKeys(userId);
    for (const key of existing) {
      await tx.store.delete(key);
    }
    for (const goal of goals) {
      if (goal?.id) {
        await tx.store.put({ ...goal, userId });
      }
    }
    await tx.done;
    emitOfflineEvent('data-changed', { userId, store: STORES.SAVINGS_GOALS });
  } catch (error) {
    await recordStorageWarning(userId, error);
  }
}

export async function getCachedSavingsGoals(userId, filters = {}) {
  if (!userId) return [];
  try {
    const db = await getOfflineDb();
    let items = await db.getAllFromIndex(STORES.SAVINGS_GOALS, 'byUser', userId);
    if (filters.status && filters.status !== 'ALL') {
      items = items.filter((g) => g.status === filters.status);
    }
    if (filters.category && filters.category !== 'ALL') {
      items = items.filter((g) => g.category === filters.category);
    }
    return items;
  } catch {
    return [];
  }
}
