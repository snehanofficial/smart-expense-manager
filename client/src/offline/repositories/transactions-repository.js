import { generateClientId, getOfflineDb, STORES } from '../db';
import { emitOfflineEvent } from '../events';
import { formatMinorToMoney, parseMoneyToMinor } from '../money';
import {
  enqueueOutboxOperation,
  ENTITY_TYPES,
  OPERATION_TYPES,
  OUTBOX_STATUS,
} from '../outbox';
import { recordStorageWarning } from '../storage';

function getStoreName(kind) {
  return kind === 'income' ? STORES.INCOME : STORES.EXPENSES;
}

function getEntityType(kind) {
  return kind === 'income' ? ENTITY_TYPES.INCOME : ENTITY_TYPES.EXPENSE;
}

function normalizeDateRange(filters = {}) {
  if (filters.from || filters.to) {
    return { from: filters.from || null, to: filters.to || null };
  }
  if (filters.month && /^\d{4}-(0[1-9]|1[0-2])$/.test(filters.month)) {
    const [year, month] = filters.month.split('-').map(Number);
    const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
    return {
      from: `${filters.month}-01`,
      to: `${filters.month}-${String(lastDay).padStart(2, '0')}`,
    };
  }
  return { from: null, to: null };
}

function compareTransactions(a, b, sortBy = 'date', sortOrder = 'desc') {
  const dir = sortOrder === 'asc' ? 1 : -1;
  let cmp = 0;
  if (sortBy === 'amount') {
    const ma = parseMoneyToMinor(a.amount);
    const mb = parseMoneyToMinor(b.amount);
    cmp = ma < mb ? -1 : ma > mb ? 1 : 0;
  } else if (sortBy === 'createdAt') {
    cmp = String(a.createdAt || '').localeCompare(String(b.createdAt || ''));
  } else {
    cmp = String(a.date || '').localeCompare(String(b.date || ''));
    if (cmp === 0) {
      cmp = String(a.createdAt || '').localeCompare(String(b.createdAt || ''));
    }
  }
  if (cmp === 0) {
    cmp = String(a.id || '').localeCompare(String(b.id || ''));
  }
  return cmp * dir;
}

export async function saveCategoriesLocal(userId, categories) {
  if (!userId || !Array.isArray(categories)) return;
  try {
    const db = await getOfflineDb();
    const tx = db.transaction(STORES.CATEGORIES, 'readwrite');
    for (const cat of categories) {
      if (cat?.id) {
        await tx.store.put({
          ...cat,
          userId,
          syncStatus: 'synced',
        });
      }
    }
    await tx.done;
    emitOfflineEvent('data-changed', { userId, store: STORES.CATEGORIES });
  } catch (error) {
    await recordStorageWarning(userId, error);
  }
}

export async function listCategoriesLocal(userId, type) {
  if (!userId) return [];
  const db = await getOfflineDb();
  const rows = type
    ? await db.getAllFromIndex(STORES.CATEGORIES, 'byUserType', [userId, type])
    : await db.getAllFromIndex(STORES.CATEGORIES, 'byUser', userId);
  return rows.toSorted((a, b) => {
    if (Boolean(a.isDefault) !== Boolean(b.isDefault)) {
      return a.isDefault ? -1 : 1;
    }
    return String(a.name).localeCompare(String(b.name));
  });
}

export async function listTransactionsLocal(userId, kind, filters = {}) {
  if (!userId) {
    return {
      items: [],
      meta: { page: 1, limit: filters.limit ?? 20, total: 0, totalPages: 0 },
    };
  }
  const db = await getOfflineDb();
  const storeName = getStoreName(kind);
  const all = await db.getAllFromIndex(storeName, 'byUser', userId);
  const { from, to } = normalizeDateRange(filters);
  const search = String(filters.search ?? '')
    .trim()
    .toLowerCase();

  let filtered = all.filter((item) => {
    if (item.deletedLocally) return false;
    if (from && item.date < from) return false;
    if (to && item.date > to) return false;
    if (filters.categoryId && item.categoryId !== filters.categoryId) return false;
    if (search && !String(item.description ?? '').toLowerCase().includes(search)) return false;
    return true;
  });

  filtered.sort((a, b) =>
    compareTransactions(a, b, filters.sortBy || 'date', filters.sortOrder || 'desc')
  );

  const page = Math.max(1, Number(filters.page) || 1);
  const limit = Math.max(1, Number(filters.limit) || 20);
  const total = filtered.length;
  const totalPages = total === 0 ? 0 : Math.ceil(total / limit);
  const start = (page - 1) * limit;
  const items = filtered.slice(start, start + limit);

  return {
    items,
    meta: { page, limit, total, totalPages },
  };
}

export async function getAllTransactionsInRangeLocal(userId, kind, { from, to } = {}) {
  if (!userId) return [];
  const db = await getOfflineDb();
  const all = await db.getAllFromIndex(getStoreName(kind), 'byUser', userId);
  return all
    .filter((item) => {
      if (item.deletedLocally) return false;
      if (from && item.date < from) return false;
      if (to && item.date > to) return false;
      return true;
    })
    .toSorted((a, b) => compareTransactions(a, b, 'date', 'asc'));
}

export async function getTransactionByIdLocal(userId, kind, id) {
  if (!userId || !id) return null;
  const db = await getOfflineDb();
  const record = await db.get(getStoreName(kind), [userId, id]);
  return record && !record.deletedLocally ? record : null;
}

export async function createTransactionLocal(userId, kind, payload) {
  const db = await getOfflineDb();
  const storeName = getStoreName(kind);
  const entityType = getEntityType(kind);
  const nowIso = new Date().toISOString();
  const normalizedAmount = formatMinorToMoney(parseMoneyToMinor(payload.amount));

  const category = await db.get(STORES.CATEGORIES, [userId, payload.categoryId]);
  const record = {
    id: generateClientId(),
    userId,
    categoryId: payload.categoryId,
    categoryName: category?.name ?? undefined,
    amount: normalizedAmount,
    date: payload.date,
    description: (payload.description ?? '').trim(),
    createdAt: nowIso,
    updatedAt: nowIso,
    serverUpdatedAt: null,
    syncStatus: OUTBOX_STATUS.PENDING,
    localOnly: true,
    deletedLocally: false,
  };

  try {
    const tx = db.transaction([storeName, STORES.OUTBOX], 'readwrite');
    await tx.objectStore(storeName).put(record);
    await enqueueOutboxOperation({
      tx,
      userId,
      entityType,
      entityId: record.id,
      operation: OPERATION_TYPES.CREATE,
      payload: {
        categoryId: record.categoryId,
        amount: record.amount,
        date: record.date,
        description: record.description,
      },
    });
    await tx.done;
  } catch (error) {
    await recordStorageWarning(userId, error);
    throw error;
  }

  emitOfflineEvent('data-changed', { userId, store: storeName, entityId: record.id });
  emitOfflineEvent('outbox-changed', { userId });
  return record;
}

export async function updateTransactionLocal(userId, kind, id, patch) {
  const db = await getOfflineDb();
  const storeName = getStoreName(kind);
  const entityType = getEntityType(kind);
  const existing = await db.get(storeName, [userId, id]);
  if (!existing || existing.deletedLocally) {
    throw new Error(`${kind === 'income' ? 'Income' : 'Expense'} record not found locally.`);
  }

  const normalizedPatch = {};
  if (patch.categoryId !== undefined) normalizedPatch.categoryId = patch.categoryId;
  if (patch.amount !== undefined) {
    normalizedPatch.amount = formatMinorToMoney(parseMoneyToMinor(patch.amount));
  }
  if (patch.date !== undefined) normalizedPatch.date = patch.date;
  if (patch.description !== undefined) normalizedPatch.description = patch.description.trim();

  let categoryName = existing.categoryName;
  if (normalizedPatch.categoryId && normalizedPatch.categoryId !== existing.categoryId) {
    const category = await db.get(STORES.CATEGORIES, [userId, normalizedPatch.categoryId]);
    categoryName = category?.name ?? categoryName;
  }

  const updated = {
    ...existing,
    ...normalizedPatch,
    categoryName,
    updatedAt: new Date().toISOString(),
    syncStatus: OUTBOX_STATUS.PENDING,
  };

  try {
    const tx = db.transaction([storeName, STORES.OUTBOX], 'readwrite');
    await tx.objectStore(storeName).put(updated);
    await enqueueOutboxOperation({
      tx,
      userId,
      entityType,
      entityId: id,
      operation: OPERATION_TYPES.UPDATE,
      payload: normalizedPatch,
      baseUpdatedAt: existing.serverUpdatedAt ?? existing.updatedAt ?? null,
    });
    await tx.done;
  } catch (error) {
    await recordStorageWarning(userId, error);
    throw error;
  }

  emitOfflineEvent('data-changed', { userId, store: storeName, entityId: id });
  emitOfflineEvent('outbox-changed', { userId });
  return updated;
}

export async function deleteTransactionLocal(userId, kind, id) {
  const db = await getOfflineDb();
  const storeName = getStoreName(kind);
  const entityType = getEntityType(kind);
  const existing = await db.get(storeName, [userId, id]);
  if (!existing) return;

  try {
    const tx = db.transaction([storeName, STORES.OUTBOX], 'readwrite');
    const outboxResult = await enqueueOutboxOperation({
      tx,
      userId,
      entityType,
      entityId: id,
      operation: OPERATION_TYPES.DELETE,
      payload: { month: existing.date?.slice(0, 7), categoryId: existing.categoryId },
      baseUpdatedAt: existing.serverUpdatedAt ?? existing.updatedAt ?? null,
    });

    if (outboxResult.skipped || existing.localOnly) {
      await tx.objectStore(storeName).delete([userId, id]);
    } else {
      await tx.objectStore(storeName).put({
        ...existing,
        deletedLocally: true,
        syncStatus: OUTBOX_STATUS.PENDING,
        updatedAt: new Date().toISOString(),
      });
    }
    await tx.done;
  } catch (error) {
    await recordStorageWarning(userId, error);
    throw error;
  }

  emitOfflineEvent('data-changed', { userId, store: storeName, entityId: id });
  emitOfflineEvent('outbox-changed', { userId });
}

/**
 * Merges server transactions fetched for a date window into IndexedDB without
 * overwriting records that have pending outbox ops or open conflicts.
 */
export async function reconcileTransactionsFromServer(
  userId,
  kind,
  serverItems,
  { windowFrom, windowTo, pruneDeleted = false } = {}
) {
  if (!userId || !Array.isArray(serverItems)) return;
  const db = await getOfflineDb();
  const storeName = getStoreName(kind);
  const entityType = getEntityType(kind);

  try {
    const tx = db.transaction([storeName, STORES.OUTBOX, STORES.CONFLICTS], 'readwrite');
    const outboxOps = await tx.objectStore(STORES.OUTBOX).index('byUser').getAll(userId);
    const conflicts = await tx.objectStore(STORES.CONFLICTS).index('byUser').getAll(userId);

    const protectedIds = new Set();
    for (const op of outboxOps) {
      if (op.entityType === entityType) protectedIds.add(op.entityId);
    }
    for (const conflict of conflicts) {
      if (conflict.entityType === entityType && conflict.status === 'open') {
        protectedIds.add(conflict.entityId);
      }
    }

    const serverIds = new Set();
    const store = tx.objectStore(storeName);

    for (const item of serverItems) {
      if (!item?.id) continue;
      serverIds.add(item.id);
      if (protectedIds.has(item.id)) continue;

      await store.put({
        ...item,
        userId,
        amount: formatMinorToMoney(parseMoneyToMinor(item.amount)),
        serverUpdatedAt: item.updatedAt ?? null,
        syncStatus: 'synced',
        localOnly: false,
        deletedLocally: false,
      });
    }

    if (pruneDeleted && windowFrom && windowTo) {
      const existingRows = await store.index('byUser').getAll(userId);
      for (const row of existingRows) {
        if (
          !row.localOnly &&
          !protectedIds.has(row.id) &&
          row.date >= windowFrom &&
          row.date <= windowTo &&
          !serverIds.has(row.id)
        ) {
          await store.delete([userId, row.id]);
        }
      }
    }

    await tx.done;
    emitOfflineEvent('data-changed', { userId, store: storeName });
  } catch (error) {
    await recordStorageWarning(userId, error);
  }
}

function escapeCsvValue(val) {
  const str = String(val ?? '');
  if (/[",\n\r]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
  return str;
}

export function exportTransactionsToCsv(items, kind = 'expense', currency = 'INR') {
  const headers = ['Date', kind === 'income' ? 'Source' : 'Category', 'Amount', 'Currency', 'Description', 'Sync Status'];
  const lines = [headers.join(',')];
  for (const item of items) {
    lines.push(
      [
        item.date,
        item.categoryName ?? item.categoryId,
        item.amount,
        currency,
        item.description ?? '',
        item.syncStatus ?? 'synced',
      ]
        .map(escapeCsvValue)
        .join(',')
    );
  }
  return lines.join('\n');
}
