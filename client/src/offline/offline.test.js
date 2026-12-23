import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { resetOfflineDbHandleForTests } from './db';
import {
  addMoney,
  calculateUtilizationPercent,
  divideMinorByCount,
  getBudgetStatusFromPercent,
  parseMoneyToMinor,
  subtractMoney,
  sumMoneyStrings,
} from './money';
import {
  enqueueOutboxOperation,
  ENTITY_TYPES,
  listOutboxOperations,
  OPERATION_TYPES,
  OUTBOX_STATUS,
} from './outbox';
import {
  getBudgetSummaryLocal,
  reconcileBudgetSummaryFromServer,
  upsertCategoryBudgetLocal,
  upsertMonthlyBudgetLocal,
} from './repositories/budgets-repository';
import { createConflictRecord, listOpenConflicts, resolveConflict } from './repositories/conflicts-repository';
import {
  computeDashboardSummaryLocal,
  computeExpenseAnalyticsLocal,
} from './repositories/derived-repository';
import {
  evaluateLocalBudgetAlerts,
  listNotificationsLocal,
} from './repositories/notifications-repository';
import {
  getCachedAccount,
  saveCachedAccount,
  updateAccountPreferencesLocal,
} from './repositories/account-repository';
import {
  addSavingsContributionLocal,
  createSavingsGoalLocal,
  deleteSavingsContributionLocal,
  getSavingsGoalByIdLocal,
  listSavingsContributionsLocal,
  listSavingsGoalsLocal,
  reconcileSavingsGoalsFromServer,
  updateSavingsGoalStatusLocal,
} from './repositories/savings-goals-repository';
import {
  createTransactionLocal,
  deleteTransactionLocal,
  exportTransactionsToCsv,
  listTransactionsLocal,
  reconcileTransactionsFromServer,
  saveCategoriesLocal,
  updateTransactionLocal,
} from './repositories/transactions-repository';

beforeEach(async () => {
  await resetOfflineDbHandleForTests();
  await new Promise((resolve) => {
    const req = indexedDB.deleteDatabase('ledgerline-offline-db');
    req.onsuccess = () => resolve();
    req.onerror = () => resolve();
    req.onblocked = () => resolve();
  });
});

describe('BigInt decimal-safe money math', () => {
  it('avoids floating-point drift on classic 0.1 + 0.2', () => {
    expect(addMoney('0.1', '0.2')).toBe('0.30');
    expect(sumMoneyStrings(['0.10', '0.20', '100.05'])).toBe('100.35');
    expect(subtractMoney('100.00', '100.05')).toBe('-0.05');
  });

  it('calculates utilization percent and status accurately', () => {
    expect(calculateUtilizationPercent(parseMoneyToMinor('800.00'), parseMoneyToMinor('1000.00'))).toBe('80.00');
    expect(getBudgetStatusFromPercent('79.99')).toBe('normal');
    expect(getBudgetStatusFromPercent('80.00')).toBe('warning');
    expect(getBudgetStatusFromPercent('100.00')).toBe('danger');
    expect(divideMinorByCount(parseMoneyToMinor('100.00'), 3)).toBe('33.33');
  });
});

describe('Local repositories & account isolation', () => {
  it('isolates expenses between different users', async () => {
    await saveCategoriesLocal('user-a', [{ id: 'cat-food', name: 'Food', type: 'EXPENSE', isDefault: true }]);
    await saveCategoriesLocal('user-b', [{ id: 'cat-food', name: 'Food', type: 'EXPENSE', isDefault: true }]);

    await createTransactionLocal('user-a', 'expense', {
      categoryId: 'cat-food',
      amount: '250.50',
      date: '2026-12-10',
      description: 'Lunch',
    });

    const userAList = await listTransactionsLocal('user-a', 'expense');
    const userBList = await listTransactionsLocal('user-b', 'expense');

    expect(userAList.meta.total).toBe(1);
    expect(userAList.items[0].amount).toBe('250.50');
    expect(userAList.items[0].syncStatus).toBe(OUTBOX_STATUS.PENDING);
    expect(userBList.meta.total).toBe(0);
  });

  it('coalesces CREATE + UPDATE and cancels CREATE + DELETE cleanly', async () => {
    await saveCategoriesLocal('user-1', [{ id: 'cat-1', name: 'Food', type: 'EXPENSE', isDefault: true }]);

    const created = await createTransactionLocal('user-1', 'expense', {
      categoryId: 'cat-1',
      amount: '100.00',
      date: '2026-12-01',
      description: 'Coffee',
    });

    await updateTransactionLocal('user-1', 'expense', created.id, {
      amount: '120.00',
      description: 'Coffee & pastry',
    });

    let ops = await listOutboxOperations('user-1');
    expect(ops).toHaveLength(1);
    expect(ops[0].operation).toBe(OPERATION_TYPES.CREATE);
    expect(ops[0].payload.amount).toBe('120.00');
    expect(ops[0].payload.description).toBe('Coffee & pastry');

    await deleteTransactionLocal('user-1', 'expense', created.id);
    ops = await listOutboxOperations('user-1');
    expect(ops).toHaveLength(0);
  });

  it('computes budgets, local alerts (deduplicated), dashboard, and analytics locally', async () => {
    const userId = 'user-calc';
    await saveCategoriesLocal(userId, [
      { id: 'cat-food', name: 'Food', type: 'EXPENSE', isDefault: true },
      { id: 'cat-sal', name: 'Allowance', type: 'INCOME', isDefault: true },
    ]);

    await upsertMonthlyBudgetLocal(userId, { month: '2026-12', amount: '1000.00' });
    await upsertCategoryBudgetLocal(userId, { month: '2026-12', categoryId: 'cat-food', amount: '500.00' });

    await createTransactionLocal(userId, 'expense', {
      categoryId: 'cat-food',
      amount: '450.00',
      date: '2026-12-05',
      description: 'Groceries',
    });
    await createTransactionLocal(userId, 'income', {
      categoryId: 'cat-sal',
      amount: '2000.00',
      date: '2026-12-01',
      description: 'Monthly allowance',
    });

    const budget = await getBudgetSummaryLocal(userId, '2026-12', 'INR');
    expect(budget.totalSpent).toBe('450.00');
    expect(budget.remaining).toBe('550.00');
    expect(budget.utilizationPercent).toBe('45.00');
    expect(budget.categories[0].utilizationPercent).toBe('90.00');
    expect(budget.categories[0].status).toBe('warning');

    const createdAlerts1 = await evaluateLocalBudgetAlerts(userId, '2026-12', 'INR', 'Asia/Kolkata');
    const createdAlerts2 = await evaluateLocalBudgetAlerts(userId, '2026-12', 'INR', 'Asia/Kolkata');
    expect(createdAlerts1).toBeGreaterThanOrEqual(2); // 80% and 90%
    expect(createdAlerts2).toBe(0); // deduplicated

    const notifications = await listNotificationsLocal(userId);
    expect(notifications.meta.unreadCount).toBe(createdAlerts1);

    const dashboard = await computeDashboardSummaryLocal({ userId, month: '2026-12' });
    expect(dashboard.incomeTotal).toBe('2000.00');
    expect(dashboard.expenseTotal).toBe('450.00');
    expect(dashboard.balance).toBe('1550.00');
    expect(dashboard.savings).toBe('1550.00');

    const analytics = await computeExpenseAnalyticsLocal({
      userId,
      period: 'monthly',
      month: '2026-12',
    });
    expect(analytics.totalExpense).toBe('450.00');
    expect(analytics.categories[0].categoryName).toBe('Food');
    expect(analytics.highestSpendingCategory.percentage).toBe('100.00');

    const csv = exportTransactionsToCsv(
      (await listTransactionsLocal(userId, 'expense')).items,
      'expense',
      'INR'
    );
    expect(csv).toContain('Groceries');
    expect(csv).toContain('450.00');
  });

  it('does not overwrite pending local edits during server reconciliation', async () => {
    const userId = 'user-reconcile';
    await saveCategoriesLocal(userId, [{ id: 'cat-1', name: 'Food', type: 'EXPENSE', isDefault: true }]);

    await reconcileTransactionsFromServer(userId, 'expense', [
      {
        id: 'exp-1',
        categoryId: 'cat-1',
        categoryName: 'Food',
        amount: '100.00',
        date: '2026-12-03',
        description: 'Original',
        createdAt: '2026-12-03T10:00:00.000Z',
        updatedAt: '2026-12-03T10:00:00.000Z',
      },
    ]);

    await updateTransactionLocal(userId, 'expense', 'exp-1', { amount: '150.00', description: 'Local edit' });

    // Incoming stale server data must NOT overwrite pending local edit.
    await reconcileTransactionsFromServer(userId, 'expense', [
      {
        id: 'exp-1',
        categoryId: 'cat-1',
        categoryName: 'Food',
        amount: '999.00',
        date: '2026-12-03',
        description: 'Server overwrite attempt',
        createdAt: '2026-12-03T10:00:00.000Z',
        updatedAt: '2026-12-03T11:00:00.000Z',
      },
    ]);

    const list = await listTransactionsLocal(userId, 'expense');
    expect(list.items[0].amount).toBe('150.00');
    expect(list.items[0].description).toBe('Local edit');

    await reconcileBudgetSummaryFromServer(userId, {
      month: '2026-12',
      overallLimit: '5000.00',
      categories: [],
    });
    const budget = await getBudgetSummaryLocal(userId, '2026-12');
    expect(budget.overallLimit).toBe('5000.00');
  });

  it('preserves and resolves conflicts explicitly', async () => {
    const userId = 'user-conflict';
    const { operation } = await enqueueOutboxOperation({
      userId,
      entityType: ENTITY_TYPES.EXPENSE,
      entityId: 'exp-c1',
      operation: OPERATION_TYPES.UPDATE,
      payload: { amount: '300.00' },
      baseUpdatedAt: '2026-12-01T10:00:00.000Z',
    });

    const conflict = await createConflictRecord({
      userId,
      entityType: ENTITY_TYPES.EXPENSE,
      entityId: 'exp-c1',
      operationId: operation.operationId,
      reason: 'Modified on another device',
      localSnapshot: { id: 'exp-c1', amount: '300.00', date: '2026-12-01' },
      serverSnapshot: { id: 'exp-c1', amount: '400.00', date: '2026-12-01', updatedAt: '2026-12-01T11:00:00.000Z' },
    });

    expect(await listOpenConflicts(userId)).toHaveLength(1);

    await resolveConflict({ userId, conflictId: conflict.conflictId, choice: 'keep_server' });
    expect(await listOpenConflicts(userId)).toHaveLength(0);
    expect(await listOutboxOperations(userId)).toHaveLength(0);
  });

  it('stores account preference updates locally in outbox', async () => {
    const userId = 'user-prefs';
    await saveCachedAccount({
      id: userId,
      name: 'Initial',
      email: 'test@example.com',
      currency: 'INR',
      timezone: 'Asia/Kolkata',
    });

    await updateAccountPreferencesLocal(userId, { name: 'Updated Name', currency: 'USD' });
    const cached = await getCachedAccount(userId);
    expect(cached.name).toBe('Updated Name');
    expect(cached.currency).toBe('USD');
    expect(cached.syncStatus).toBe(OUTBOX_STATUS.PENDING);

    const ops = await listOutboxOperations(userId);
    expect(ops).toHaveLength(1);
    expect(ops[0].entityType).toBe(ENTITY_TYPES.ACCOUNT);
    expect(ops[0].operation).toBe(OPERATION_TYPES.UPSERT);
  });

  it('manages savings goals and contributions offline via outbox with BigInt progress', async () => {
    const userId = 'user-goals';
    const goal = await createSavingsGoalLocal(userId, {
      name: 'Laptop Fund',
      description: 'Save for laptop',
      category: 'ELECTRONICS',
      targetAmount: '1000.00',
      startDate: '2026-12-01',
      targetDate: '2027-06-01',
    });

    const contrib = await addSavingsContributionLocal(userId, goal.id, {
      amount: '250.00',
      contributionDate: '2026-12-05',
      note: 'First deposit',
    });

    const detail = await getSavingsGoalByIdLocal(userId, goal.id);
    expect(detail.savedAmount).toBe('250.00');
    expect(detail.remainingAmount).toBe('750.00');
    expect(detail.progressPercent).toBe('25.00');
    expect(detail.status).toBe('IN_PROGRESS');

    await updateSavingsGoalStatusLocal(userId, goal.id, 'PAUSE');
    expect((await getSavingsGoalByIdLocal(userId, goal.id)).status).toBe('PAUSED');

    // Reconcile must not overwrite goal with pending outbox op.
    await reconcileSavingsGoalsFromServer(userId, [
      { ...goal, name: 'Stale Server Name', updatedAt: '2026-12-01T00:00:00.000Z' },
    ]);
    const list = await listSavingsGoalsLocal(userId);
    expect(list.items[0].name).toBe('Laptop Fund');

    const contribs = await listSavingsContributionsLocal(userId, goal.id);
    expect(contribs.items).toHaveLength(1);

    await deleteSavingsContributionLocal(userId, goal.id, contrib.id);
    expect((await listSavingsContributionsLocal(userId, goal.id)).items).toHaveLength(0);
  });
});
