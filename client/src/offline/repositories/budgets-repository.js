import { getOfflineDb, STORES } from '../db';
import { emitOfflineEvent } from '../events';
import {
  calculateUtilizationPercent,
  formatMinorToMoney,
  getBudgetStatusFromPercent,
  parseMoneyToMinor,
} from '../money';
import {
  enqueueOutboxOperation,
  ENTITY_TYPES,
  OPERATION_TYPES,
  OUTBOX_STATUS,
} from '../outbox';
import { recordStorageWarning } from '../storage';
import { getAllTransactionsInRangeLocal, listCategoriesLocal } from './transactions-repository';

function getMonthRange(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return {
    from: `${monthKey}-01`,
    to: `${monthKey}-${String(lastDay).padStart(2, '0')}`,
  };
}

/**
 * Rebuilds a decimal-safe BudgetSummary directly from IndexedDB
 * (monthlyBudgets + categoryBudgets + expenses + categories).
 */
export async function getBudgetSummaryLocal(userId, month, currency = 'INR') {
  if (!userId || !month) return null;
  const db = await getOfflineDb();
  const { from, to } = getMonthRange(month);

  const [monthly, rawAllocations, expenses, categories] = await Promise.all([
    db.get(STORES.MONTHLY_BUDGETS, [userId, month]),
    db.getAllFromIndex(STORES.CATEGORY_BUDGETS, 'byUserMonth', [userId, month]),
    getAllTransactionsInRangeLocal(userId, 'expense', { from, to }),
    listCategoriesLocal(userId, 'EXPENSE'),
  ]);

  const categoryMap = new Map(categories.map((cat) => [cat.id, cat.name]));
  const spentByCategory = new Map();
  let totalSpentMinor = 0n;

  for (const exp of expenses) {
    const minor = parseMoneyToMinor(exp.amount);
    totalSpentMinor += minor;
    spentByCategory.set(exp.categoryId, (spentByCategory.get(exp.categoryId) ?? 0n) + minor);
  }

  const activeAllocations = rawAllocations.filter((item) => !item.deletedLocally);
  let allocatedMinor = 0n;

  const categorySummaries = activeAllocations
    .map((alloc) => {
      const limitMinor = parseMoneyToMinor(alloc.amount);
      const spentMinor = spentByCategory.get(alloc.categoryId) ?? 0n;
      const remainingMinor = limitMinor - spentMinor;
      const utilizationPercent = calculateUtilizationPercent(spentMinor, limitMinor);
      allocatedMinor += limitMinor;

      return {
        id: alloc.id,
        categoryId: alloc.categoryId,
        categoryName: alloc.categoryName || categoryMap.get(alloc.categoryId) || 'Category',
        limit: formatMinorToMoney(limitMinor),
        spent: formatMinorToMoney(spentMinor),
        remaining: formatMinorToMoney(remainingMinor),
        utilizationPercent,
        status: getBudgetStatusFromPercent(utilizationPercent),
        syncStatus: alloc.syncStatus ?? 'synced',
      };
    })
    .toSorted((a, b) => a.categoryName.localeCompare(b.categoryName));

  const hasOverall = Boolean(monthly && !monthly.deletedLocally && monthly.amount !== null);
  const overallLimitMinor = hasOverall ? parseMoneyToMinor(monthly.amount) : null;
  const remainingMinor = overallLimitMinor !== null ? overallLimitMinor - totalSpentMinor : null;
  const utilizationPercent =
    overallLimitMinor !== null
      ? calculateUtilizationPercent(totalSpentMinor, overallLimitMinor)
      : null;

  return {
    month,
    currency,
    overallLimit: overallLimitMinor !== null ? formatMinorToMoney(overallLimitMinor) : null,
    totalSpent: formatMinorToMoney(totalSpentMinor),
    remaining: remainingMinor !== null ? formatMinorToMoney(remainingMinor) : null,
    utilizationPercent,
    status: utilizationPercent !== null ? getBudgetStatusFromPercent(utilizationPercent) : 'unset',
    allocatedTotal: formatMinorToMoney(allocatedMinor),
    allocationExceedsOverall: overallLimitMinor !== null && allocatedMinor > overallLimitMinor,
    categories: categorySummaries,
    syncStatus: monthly?.syncStatus ?? 'synced',
    serverUpdatedAt: monthly?.serverUpdatedAt ?? null,
    _localSource: true,
  };
}

export async function upsertMonthlyBudgetLocal(userId, { month, amount, categoryBudgets }) {
  const db = await getOfflineDb();
  const normalizedAmount = formatMinorToMoney(parseMoneyToMinor(amount));
  const nowIso = new Date().toISOString();
  const existing = await db.get(STORES.MONTHLY_BUDGETS, [userId, month]);

  const record = {
    userId,
    month,
    amount: normalizedAmount,
    updatedAt: nowIso,
    serverUpdatedAt: existing?.serverUpdatedAt ?? null,
    syncStatus: OUTBOX_STATUS.PENDING,
    deletedLocally: false,
  };

  try {
    const tx = db.transaction([STORES.MONTHLY_BUDGETS, STORES.CATEGORY_BUDGETS, STORES.OUTBOX], 'readwrite');
    await tx.objectStore(STORES.MONTHLY_BUDGETS).put(record);

    if (Array.isArray(categoryBudgets)) {
      for (const item of categoryBudgets) {
        await tx.objectStore(STORES.CATEGORY_BUDGETS).put({
          userId,
          month,
          categoryId: item.categoryId,
          amount: formatMinorToMoney(parseMoneyToMinor(item.amount)),
          updatedAt: nowIso,
          syncStatus: OUTBOX_STATUS.PENDING,
          deletedLocally: false,
        });
      }
    }

    await enqueueOutboxOperation({
      tx,
      userId,
      entityType: ENTITY_TYPES.MONTHLY_BUDGET,
      entityId: month,
      operation: OPERATION_TYPES.UPSERT,
      payload: {
        month,
        amount: normalizedAmount,
        ...(Array.isArray(categoryBudgets) ? { categoryBudgets } : {}),
      },
      baseUpdatedAt: existing?.serverUpdatedAt ?? null,
    });
    await tx.done;
  } catch (error) {
    await recordStorageWarning(userId, error);
    throw error;
  }

  emitOfflineEvent('data-changed', { userId, store: STORES.MONTHLY_BUDGETS, entityId: month });
  emitOfflineEvent('outbox-changed', { userId });
  return getBudgetSummaryLocal(userId, month);
}

export async function upsertCategoryBudgetLocal(userId, { month, categoryId, amount }) {
  const db = await getOfflineDb();
  const normalizedAmount = formatMinorToMoney(parseMoneyToMinor(amount));
  const nowIso = new Date().toISOString();
  const existing = await db.get(STORES.CATEGORY_BUDGETS, [userId, month, categoryId]);
  const category = await db.get(STORES.CATEGORIES, [userId, categoryId]);

  const record = {
    userId,
    month,
    categoryId,
    categoryName: category?.name ?? existing?.categoryName ?? 'Category',
    amount: normalizedAmount,
    updatedAt: nowIso,
    serverUpdatedAt: existing?.serverUpdatedAt ?? null,
    syncStatus: OUTBOX_STATUS.PENDING,
    deletedLocally: false,
  };

  try {
    const tx = db.transaction([STORES.CATEGORY_BUDGETS, STORES.OUTBOX], 'readwrite');
    await tx.objectStore(STORES.CATEGORY_BUDGETS).put(record);
    await enqueueOutboxOperation({
      tx,
      userId,
      entityType: ENTITY_TYPES.CATEGORY_BUDGET,
      entityId: `${month}:${categoryId}`,
      operation: OPERATION_TYPES.UPSERT,
      payload: { month, categoryId, amount: normalizedAmount },
      baseUpdatedAt: existing?.serverUpdatedAt ?? null,
    });
    await tx.done;
  } catch (error) {
    await recordStorageWarning(userId, error);
    throw error;
  }

  emitOfflineEvent('data-changed', { userId, store: STORES.CATEGORY_BUDGETS, entityId: month });
  emitOfflineEvent('outbox-changed', { userId });
  return getBudgetSummaryLocal(userId, month);
}

export async function deleteCategoryBudgetLocal(userId, { month, categoryId }) {
  const db = await getOfflineDb();
  const existing = await db.get(STORES.CATEGORY_BUDGETS, [userId, month, categoryId]);
  if (!existing) return;

  try {
    const tx = db.transaction([STORES.CATEGORY_BUDGETS, STORES.OUTBOX], 'readwrite');
    await tx.objectStore(STORES.CATEGORY_BUDGETS).put({
      ...existing,
      deletedLocally: true,
      syncStatus: OUTBOX_STATUS.PENDING,
      updatedAt: new Date().toISOString(),
    });
    await enqueueOutboxOperation({
      tx,
      userId,
      entityType: ENTITY_TYPES.CATEGORY_BUDGET,
      entityId: `${month}:${categoryId}`,
      operation: OPERATION_TYPES.DELETE,
      payload: { month, categoryId },
      baseUpdatedAt: existing?.serverUpdatedAt ?? null,
    });
    await tx.done;
  } catch (error) {
    await recordStorageWarning(userId, error);
    throw error;
  }

  emitOfflineEvent('data-changed', { userId, store: STORES.CATEGORY_BUDGETS, entityId: month });
  emitOfflineEvent('outbox-changed', { userId });
}

export async function reconcileBudgetSummaryFromServer(userId, serverSummary) {
  if (!userId || !serverSummary?.month) return;
  const month = serverSummary.month;
  const db = await getOfflineDb();

  try {
    const tx = db.transaction(
      [STORES.MONTHLY_BUDGETS, STORES.CATEGORY_BUDGETS, STORES.OUTBOX, STORES.CONFLICTS],
      'readwrite'
    );
    const outboxOps = await tx.objectStore(STORES.OUTBOX).index('byUser').getAll(userId);
    const conflicts = await tx.objectStore(STORES.CONFLICTS).index('byUser').getAll(userId);

    const protectedMonthly = outboxOps.some(
      (op) => op.entityType === ENTITY_TYPES.MONTHLY_BUDGET && op.entityId === month
    ) || conflicts.some(
      (c) => c.entityType === ENTITY_TYPES.MONTHLY_BUDGET && c.entityId === month && c.status === 'open'
    );

    if (!protectedMonthly) {
      if (serverSummary.overallLimit !== null && serverSummary.overallLimit !== undefined) {
        await tx.objectStore(STORES.MONTHLY_BUDGETS).put({
          userId,
          month,
          amount: formatMinorToMoney(parseMoneyToMinor(serverSummary.overallLimit)),
          syncStatus: 'synced',
          deletedLocally: false,
          updatedAt: new Date().toISOString(),
        });
      } else {
        await tx.objectStore(STORES.MONTHLY_BUDGETS).delete([userId, month]);
      }
    }

    const protectedCats = new Set();
    for (const op of outboxOps) {
      if (op.entityType === ENTITY_TYPES.CATEGORY_BUDGET && op.entityId.startsWith(`${month}:`)) {
        protectedCats.add(op.entityId.split(':')[1]);
      }
    }
    for (const c of conflicts) {
      if (
        c.entityType === ENTITY_TYPES.CATEGORY_BUDGET &&
        c.entityId.startsWith(`${month}:`) &&
        c.status === 'open'
      ) {
        protectedCats.add(c.entityId.split(':')[1]);
      }
    }

    const catStore = tx.objectStore(STORES.CATEGORY_BUDGETS);
    const serverCatIds = new Set();

    for (const cat of serverSummary.categories ?? []) {
      serverCatIds.add(cat.categoryId);
      if (protectedCats.has(cat.categoryId)) continue;
      await catStore.put({
        userId,
        month,
        id: cat.id,
        categoryId: cat.categoryId,
        categoryName: cat.categoryName,
        amount: formatMinorToMoney(parseMoneyToMinor(cat.limit)),
        syncStatus: 'synced',
        deletedLocally: false,
        updatedAt: new Date().toISOString(),
      });
    }

    const existingCats = await catStore.index('byUserMonth').getAll([userId, month]);
    for (const row of existingCats) {
      if (!protectedCats.has(row.categoryId) && !serverCatIds.has(row.categoryId)) {
        await catStore.delete([userId, month, row.categoryId]);
      }
    }

    await tx.done;
    emitOfflineEvent('data-changed', { userId, store: STORES.MONTHLY_BUDGETS, entityId: month });
  } catch (error) {
    await recordStorageWarning(userId, error);
  }
}
