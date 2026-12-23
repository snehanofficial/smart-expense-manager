import { ACTIVE_SAVINGS_GOAL_STATUSES, SAVINGS_GOAL_STATUSES } from '@smart-expense-manager/contracts';
import { generateClientId, getOfflineDb, STORES } from '../db';
import { emitOfflineEvent } from '../events';
import { calculateUtilizationPercent, formatMinorToMoney, parseMoneyToMinor } from '../money';
import {
  enqueueOutboxOperation,
  ENTITY_TYPES,
  OPERATION_TYPES,
  OUTBOX_STATUS,
} from '../outbox';
import { recordStorageWarning } from '../storage';

const ACTIVE_STATUS_SET = new Set(ACTIVE_SAVINGS_GOAL_STATUSES);

function computeGoalDerived(goal, contributions = []) {
  const targetMinor = parseMoneyToMinor(goal.targetAmount ?? '0.00');
  const activeContribs = contributions.filter((c) => !c.deletedLocally);
  const savedMinor = activeContribs.reduce(
    (sum, c) => sum + parseMoneyToMinor(c.amount ?? '0.00'),
    0n
  );
  // If we have no local contribution rows yet, preserve cached server savedAmount.
  const effectiveSavedMinor =
    activeContribs.length > 0 ? savedMinor : parseMoneyToMinor(goal.savedAmount ?? '0.00');
  const remainingMinor = targetMinor > effectiveSavedMinor ? targetMinor - effectiveSavedMinor : 0n;
  const progressPercent = calculateUtilizationPercent(effectiveSavedMinor, targetMinor);

  let status = goal.status ?? SAVINGS_GOAL_STATUSES.NOT_STARTED;
  if (
    effectiveSavedMinor >= targetMinor &&
    targetMinor > 0n &&
    status !== SAVINGS_GOAL_STATUSES.CANCELLED
  ) {
    status = SAVINGS_GOAL_STATUSES.COMPLETED;
  } else if (effectiveSavedMinor > 0n && status === SAVINGS_GOAL_STATUSES.NOT_STARTED) {
    status = SAVINGS_GOAL_STATUSES.IN_PROGRESS;
  }

  return {
    ...goal,
    targetAmount: formatMinorToMoney(targetMinor),
    savedAmount: formatMinorToMoney(effectiveSavedMinor),
    remainingAmount: formatMinorToMoney(remainingMinor),
    progressPercent,
    status,
  };
}

function buildGoalsSummary(goals) {
  let activeCount = 0;
  let completedCount = 0;
  let combinedTargetMinor = 0n;
  let combinedSavedMinor = 0n;
  const upcomingTargets = [];

  for (const goal of goals) {
    if (ACTIVE_STATUS_SET.has(goal.status)) {
      activeCount += 1;
      combinedTargetMinor += parseMoneyToMinor(goal.targetAmount ?? '0.00');
      combinedSavedMinor += parseMoneyToMinor(goal.savedAmount ?? '0.00');
      upcomingTargets.push(goal);
    } else if (goal.status === SAVINGS_GOAL_STATUSES.COMPLETED) {
      completedCount += 1;
    }
  }

  upcomingTargets.sort((a, b) => String(a.targetDate ?? '').localeCompare(String(b.targetDate ?? '')));

  return {
    activeCount,
    completedCount,
    totalCount: goals.length,
    combinedTargetAmount: formatMinorToMoney(combinedTargetMinor),
    combinedSavedAmount: formatMinorToMoney(combinedSavedMinor),
    overallProgressPercent: calculateUtilizationPercent(combinedSavedMinor, combinedTargetMinor),
    upcomingTargets: upcomingTargets.slice(0, 5),
  };
}

export async function listSavingsGoalsLocal(userId, filters = {}) {
  const page = Math.max(1, Number(filters.page) || 1);
  const limit = Math.max(1, Number(filters.limit) || 20);
  if (!userId) {
    return {
      items: [],
      summary: buildGoalsSummary([]),
      meta: { page, limit, total: 0, totalPages: 0 },
    };
  }
  const db = await getOfflineDb();
  const [rawGoals, rawContribs] = await Promise.all([
    db.getAllFromIndex(STORES.SAVINGS_GOALS, 'byUser', userId),
    db.getAllFromIndex(STORES.SAVINGS_CONTRIBUTIONS, 'byUser', userId),
  ]);

  const contribByGoal = new Map();
  for (const c of rawContribs) {
    const list = contribByGoal.get(c.savingsGoalId) ?? [];
    list.push(c);
    contribByGoal.set(c.savingsGoalId, list);
  }

  const allGoals = rawGoals
    .filter((g) => !g.deletedLocally)
    .map((g) => computeGoalDerived(g, contribByGoal.get(g.id) ?? []))
    .toSorted((a, b) => String(a.targetDate ?? '').localeCompare(String(b.targetDate ?? '')));

  let filtered = allGoals;
  if (filters.status && filters.status !== 'ALL') {
    filtered = filtered.filter((g) => g.status === filters.status);
  }
  if (filters.category && filters.category !== 'ALL') {
    filtered = filtered.filter((g) => g.category === filters.category);
  }

  const total = filtered.length;
  const totalPages = total === 0 ? 0 : Math.ceil(total / limit);
  const start = (page - 1) * limit;

  return {
    items: filtered.slice(start, start + limit),
    summary: buildGoalsSummary(allGoals),
    meta: { page, limit, total, totalPages },
  };
}

export async function getSavingsGoalByIdLocal(userId, id) {
  if (!userId || !id) return null;
  const db = await getOfflineDb();
  const goal = await db.get(STORES.SAVINGS_GOALS, [userId, id]);
  if (!goal || goal.deletedLocally) return null;
  const contribs = await db.getAllFromIndex(STORES.SAVINGS_CONTRIBUTIONS, 'byUserGoal', [
    userId,
    id,
  ]);
  return computeGoalDerived(goal, contribs);
}

export async function createSavingsGoalLocal(userId, payload) {
  const db = await getOfflineDb();
  const nowIso = new Date().toISOString();
  const targetAmount = formatMinorToMoney(parseMoneyToMinor(payload.targetAmount));
  const record = {
    id: generateClientId(),
    userId,
    name: String(payload.name ?? '').trim(),
    description: String(payload.description ?? '').trim(),
    category: payload.category,
    targetAmount,
    savedAmount: '0.00',
    remainingAmount: targetAmount,
    progressPercent: '0.00',
    startDate: payload.startDate,
    targetDate: payload.targetDate,
    status: SAVINGS_GOAL_STATUSES.NOT_STARTED,
    createdAt: nowIso,
    updatedAt: nowIso,
    serverUpdatedAt: null,
    syncStatus: OUTBOX_STATUS.PENDING,
    localOnly: true,
    deletedLocally: false,
  };

  try {
    const tx = db.transaction([STORES.SAVINGS_GOALS, STORES.OUTBOX], 'readwrite');
    await tx.objectStore(STORES.SAVINGS_GOALS).put(record);
    await enqueueOutboxOperation({
      tx,
      userId,
      entityType: ENTITY_TYPES.SAVINGS_GOAL,
      entityId: record.id,
      operation: OPERATION_TYPES.CREATE,
      payload: {
        name: record.name,
        description: record.description,
        category: record.category,
        targetAmount: record.targetAmount,
        startDate: record.startDate,
        targetDate: record.targetDate,
      },
    });
    await tx.done;
  } catch (error) {
    await recordStorageWarning(userId, error);
    throw error;
  }

  emitOfflineEvent('data-changed', { userId, store: STORES.SAVINGS_GOALS, entityId: record.id });
  emitOfflineEvent('outbox-changed', { userId });
  return record;
}

export async function updateSavingsGoalLocal(userId, id, patch) {
  const db = await getOfflineDb();
  const existing = await db.get(STORES.SAVINGS_GOALS, [userId, id]);
  if (!existing || existing.deletedLocally) {
    throw new Error('Savings goal not found locally.');
  }

  const normalizedPatch = { ...patch };
  if (normalizedPatch.targetAmount !== undefined) {
    normalizedPatch.targetAmount = formatMinorToMoney(
      parseMoneyToMinor(normalizedPatch.targetAmount)
    );
  }
  if (normalizedPatch.name !== undefined) normalizedPatch.name = String(normalizedPatch.name).trim();
  if (normalizedPatch.description !== undefined) {
    normalizedPatch.description = String(normalizedPatch.description).trim();
  }

  const updated = computeGoalDerived({
    ...existing,
    ...normalizedPatch,
    updatedAt: new Date().toISOString(),
    syncStatus: OUTBOX_STATUS.PENDING,
  });

  try {
    const tx = db.transaction([STORES.SAVINGS_GOALS, STORES.OUTBOX], 'readwrite');
    await tx.objectStore(STORES.SAVINGS_GOALS).put(updated);
    await enqueueOutboxOperation({
      tx,
      userId,
      entityType: ENTITY_TYPES.SAVINGS_GOAL,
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

  emitOfflineEvent('data-changed', { userId, store: STORES.SAVINGS_GOALS, entityId: id });
  emitOfflineEvent('outbox-changed', { userId });
  return updated;
}

export async function updateSavingsGoalStatusLocal(userId, id, action) {
  const db = await getOfflineDb();
  const existing = await db.get(STORES.SAVINGS_GOALS, [userId, id]);
  if (!existing || existing.deletedLocally) {
    throw new Error('Savings goal not found locally.');
  }

  let nextStatus = existing.status;
  if (action === 'PAUSE') nextStatus = SAVINGS_GOAL_STATUSES.PAUSED;
  else if (action === 'CANCEL') nextStatus = SAVINGS_GOAL_STATUSES.CANCELLED;
  else if (action === 'RESUME') {
    nextStatus =
      parseMoneyToMinor(existing.savedAmount ?? '0.00') > 0n
        ? SAVINGS_GOAL_STATUSES.IN_PROGRESS
        : SAVINGS_GOAL_STATUSES.NOT_STARTED;
  }

  const updated = {
    ...existing,
    status: nextStatus,
    updatedAt: new Date().toISOString(),
    syncStatus: OUTBOX_STATUS.PENDING,
  };

  try {
    const tx = db.transaction([STORES.SAVINGS_GOALS, STORES.OUTBOX], 'readwrite');
    await tx.objectStore(STORES.SAVINGS_GOALS).put(updated);
    await enqueueOutboxOperation({
      tx,
      userId,
      entityType: ENTITY_TYPES.SAVINGS_GOAL,
      entityId: `${id}:status`,
      operation: OPERATION_TYPES.UPSERT,
      payload: { id, action },
    });
    await tx.done;
  } catch (error) {
    await recordStorageWarning(userId, error);
    throw error;
  }

  emitOfflineEvent('data-changed', { userId, store: STORES.SAVINGS_GOALS, entityId: id });
  emitOfflineEvent('outbox-changed', { userId });
  return updated;
}

export async function deleteSavingsGoalLocal(userId, id) {
  const db = await getOfflineDb();
  const existing = await db.get(STORES.SAVINGS_GOALS, [userId, id]);
  if (!existing) return;

  try {
    const tx = db.transaction([STORES.SAVINGS_GOALS, STORES.OUTBOX], 'readwrite');
    const outboxResult = await enqueueOutboxOperation({
      tx,
      userId,
      entityType: ENTITY_TYPES.SAVINGS_GOAL,
      entityId: id,
      operation: OPERATION_TYPES.DELETE,
      payload: {},
      baseUpdatedAt: existing.serverUpdatedAt ?? existing.updatedAt ?? null,
    });

    if (outboxResult.skipped || existing.localOnly) {
      await tx.objectStore(STORES.SAVINGS_GOALS).delete([userId, id]);
    } else {
      await tx.objectStore(STORES.SAVINGS_GOALS).put({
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

  emitOfflineEvent('data-changed', { userId, store: STORES.SAVINGS_GOALS, entityId: id });
  emitOfflineEvent('outbox-changed', { userId });
}

export async function listSavingsContributionsLocal(userId, goalId, { page = 1, limit = 10 } = {}) {
  if (!userId || !goalId) {
    return { items: [], meta: { page: 1, limit, total: 0, totalPages: 0 } };
  }
  const db = await getOfflineDb();
  const all = await db.getAllFromIndex(STORES.SAVINGS_CONTRIBUTIONS, 'byUserGoal', [
    userId,
    goalId,
  ]);
  const active = all
    .filter((c) => !c.deletedLocally)
    .toSorted((a, b) =>
      String(b.contributionDate ?? '').localeCompare(String(a.contributionDate ?? ''))
    );

  const total = active.length;
  const totalPages = total === 0 ? 0 : Math.ceil(total / limit);
  const start = (Math.max(1, page) - 1) * limit;
  return {
    items: active.slice(start, start + limit),
    meta: { page, limit, total, totalPages },
  };
}

export async function addSavingsContributionLocal(userId, goalId, payload) {
  const db = await getOfflineDb();
  const nowIso = new Date().toISOString();
  const record = {
    id: generateClientId(),
    userId,
    savingsGoalId: goalId,
    amount: formatMinorToMoney(parseMoneyToMinor(payload.amount)),
    contributionDate: payload.contributionDate,
    note: String(payload.note ?? '').trim(),
    createdAt: nowIso,
    updatedAt: nowIso,
    syncStatus: OUTBOX_STATUS.PENDING,
    localOnly: true,
    deletedLocally: false,
  };

  try {
    const tx = db.transaction([STORES.SAVINGS_CONTRIBUTIONS, STORES.OUTBOX], 'readwrite');
    await tx.objectStore(STORES.SAVINGS_CONTRIBUTIONS).put(record);
    await enqueueOutboxOperation({
      tx,
      userId,
      entityType: ENTITY_TYPES.SAVINGS_CONTRIBUTION,
      entityId: record.id,
      operation: OPERATION_TYPES.CREATE,
      payload: {
        goalId,
        amount: record.amount,
        contributionDate: record.contributionDate,
        note: record.note,
      },
    });
    await tx.done;
  } catch (error) {
    await recordStorageWarning(userId, error);
    throw error;
  }

  emitOfflineEvent('data-changed', { userId, store: STORES.SAVINGS_CONTRIBUTIONS, entityId: goalId });
  emitOfflineEvent('outbox-changed', { userId });
  return record;
}

export async function updateSavingsContributionLocal(userId, goalId, contributionId, payload) {
  const db = await getOfflineDb();
  const existing = await db.get(STORES.SAVINGS_CONTRIBUTIONS, [userId, contributionId]);
  if (!existing || existing.deletedLocally) {
    throw new Error('Contribution not found locally.');
  }
  const normalized = { ...payload };
  if (normalized.amount !== undefined) {
    normalized.amount = formatMinorToMoney(parseMoneyToMinor(normalized.amount));
  }
  if (normalized.note !== undefined) normalized.note = String(normalized.note).trim();

  const updated = {
    ...existing,
    ...normalized,
    updatedAt: new Date().toISOString(),
    syncStatus: OUTBOX_STATUS.PENDING,
  };

  try {
    const tx = db.transaction([STORES.SAVINGS_CONTRIBUTIONS, STORES.OUTBOX], 'readwrite');
    await tx.objectStore(STORES.SAVINGS_CONTRIBUTIONS).put(updated);
    await enqueueOutboxOperation({
      tx,
      userId,
      entityType: ENTITY_TYPES.SAVINGS_CONTRIBUTION,
      entityId: contributionId,
      operation: OPERATION_TYPES.UPDATE,
      payload: { goalId, ...normalized },
    });
    await tx.done;
  } catch (error) {
    await recordStorageWarning(userId, error);
    throw error;
  }

  emitOfflineEvent('data-changed', { userId, store: STORES.SAVINGS_CONTRIBUTIONS, entityId: goalId });
  emitOfflineEvent('outbox-changed', { userId });
  return updated;
}

export async function deleteSavingsContributionLocal(userId, goalId, contributionId) {
  const db = await getOfflineDb();
  const existing = await db.get(STORES.SAVINGS_CONTRIBUTIONS, [userId, contributionId]);
  if (!existing) return;

  try {
    const tx = db.transaction([STORES.SAVINGS_CONTRIBUTIONS, STORES.OUTBOX], 'readwrite');
    const outboxResult = await enqueueOutboxOperation({
      tx,
      userId,
      entityType: ENTITY_TYPES.SAVINGS_CONTRIBUTION,
      entityId: contributionId,
      operation: OPERATION_TYPES.DELETE,
      payload: { goalId },
    });

    if (outboxResult.skipped || existing.localOnly) {
      await tx.objectStore(STORES.SAVINGS_CONTRIBUTIONS).delete([userId, contributionId]);
    } else {
      await tx.objectStore(STORES.SAVINGS_CONTRIBUTIONS).put({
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

  emitOfflineEvent('data-changed', { userId, store: STORES.SAVINGS_CONTRIBUTIONS, entityId: goalId });
  emitOfflineEvent('outbox-changed', { userId });
}

export async function reconcileSavingsGoalsFromServer(userId, serverGoals, { pruneDeleted = false } = {}) {
  if (!userId || !Array.isArray(serverGoals)) return;
  const db = await getOfflineDb();
  try {
    const tx = db.transaction([STORES.SAVINGS_GOALS, STORES.OUTBOX], 'readwrite');
    const outboxOps = await tx.objectStore(STORES.OUTBOX).index('byUser').getAll(userId);
    const protectedIds = new Set();
    for (const op of outboxOps) {
      if (op.entityType === ENTITY_TYPES.SAVINGS_GOAL) {
        protectedIds.add(String(op.entityId).split(':')[0]);
      }
    }

    const store = tx.objectStore(STORES.SAVINGS_GOALS);
    const serverIds = new Set();
    for (const goal of serverGoals) {
      if (!goal?.id) continue;
      serverIds.add(goal.id);
      if (protectedIds.has(goal.id)) continue;
      await store.put({
        ...goal,
        userId,
        serverUpdatedAt: goal.updatedAt ?? null,
        syncStatus: 'synced',
        localOnly: false,
        deletedLocally: false,
      });
    }

    if (pruneDeleted) {
      const existing = await store.index('byUser').getAll(userId);
      for (const row of existing) {
        if (!row.localOnly && !protectedIds.has(row.id) && !serverIds.has(row.id)) {
          await store.delete([userId, row.id]);
        }
      }
    }

    await tx.done;
    emitOfflineEvent('data-changed', { userId, store: STORES.SAVINGS_GOALS });
  } catch (error) {
    await recordStorageWarning(userId, error);
  }
}

export async function reconcileSavingsContributionsFromServer(userId, goalId, serverItems) {
  if (!userId || !goalId || !Array.isArray(serverItems)) return;
  const db = await getOfflineDb();
  try {
    const tx = db.transaction([STORES.SAVINGS_CONTRIBUTIONS, STORES.OUTBOX], 'readwrite');
    const outboxOps = await tx.objectStore(STORES.OUTBOX).index('byUser').getAll(userId);
    const protectedIds = new Set();
    for (const op of outboxOps) {
      if (op.entityType === ENTITY_TYPES.SAVINGS_CONTRIBUTION) {
        protectedIds.add(op.entityId);
      }
    }

    const store = tx.objectStore(STORES.SAVINGS_CONTRIBUTIONS);
    for (const item of serverItems) {
      if (!item?.id || protectedIds.has(item.id)) continue;
      await store.put({
        ...item,
        userId,
        savingsGoalId: goalId,
        syncStatus: 'synced',
        localOnly: false,
        deletedLocally: false,
      });
    }
    await tx.done;
    emitOfflineEvent('data-changed', { userId, store: STORES.SAVINGS_CONTRIBUTIONS, entityId: goalId });
  } catch (error) {
    await recordStorageWarning(userId, error);
  }
}
