import {
  addDaysToDateOnly,
  analyzeFinancialRisks,
  calculateFinancialProjection,
  compareDelayedPurchases,
  simulateFinancialScenario,
} from '@smart-expense-manager/contracts';
import { getTodayDateOnly } from '@/lib/format';
import { getOfflineDb, STORES } from '../db';
import { getBudgetSummaryLocal } from './budgets-repository';

export async function saveForesightSettingsLocal(userId, settings) {
  if (!userId || !settings) return;
  const db = await getOfflineDb();
  await db.put(STORES.FORESIGHT_SETTINGS, { userId, ...settings, cachedAt: new Date().toISOString() });
}

export async function getForesightSettingsLocal(userId) {
  if (!userId) return null;
  const db = await getOfflineDb();
  return (await db.get(STORES.FORESIGHT_SETTINGS, userId)) ?? null;
}

export async function saveObligationsLocal(userId, obligations = []) {
  if (!userId) return;
  const db = await getOfflineDb();
  const existing = await db.getAllFromIndex(STORES.OBLIGATIONS, 'byUser', userId);
  const tx = db.transaction(STORES.OBLIGATIONS, 'readwrite');
  for (const row of existing) {
    await tx.store.delete([userId, row.id]);
  }
  for (const row of obligations) {
    await tx.store.put({ ...row, userId });
  }
  await tx.done;
}

export async function listObligationsLocal(userId) {
  if (!userId) return [];
  const db = await getOfflineDb();
  return db.getAllFromIndex(STORES.OBLIGATIONS, 'byUser', userId);
}

export async function saveMerchantPreferencesLocal(userId, prefs = []) {
  if (!userId) return;
  const db = await getOfflineDb();
  const tx = db.transaction(STORES.MERCHANT_PREFERENCES, 'readwrite');
  for (const pref of prefs) {
    await tx.store.put({ ...pref, userId });
  }
  await tx.done;
}

export async function listMerchantPreferencesLocal(userId) {
  if (!userId) return [];
  const db = await getOfflineDb();
  return db.getAllFromIndex(STORES.MERCHANT_PREFERENCES, 'byUser', userId);
}

async function buildLocalBaselineInput({
  userId,
  currency = 'INR',
  startDate,
  horizonDays = 30,
  historyDays = 28,
}) {
  const effectiveStartDate = startDate || getTodayDateOnly();
  const historyStart = addDaysToDateOnly(effectiveStartDate, -historyDays);
  const historyEnd = addDaysToDateOnly(effectiveStartDate, -1);
  const month = effectiveStartDate.slice(0, 7);

  const db = await getOfflineDb();
  const [settings, obligations, expenses, income, budgetSummary] = await Promise.all([
    getForesightSettingsLocal(userId),
    listObligationsLocal(userId),
    db.getAllFromIndex(STORES.EXPENSES, 'byUser', userId),
    db.getAllFromIndex(STORES.INCOME, 'byUser', userId),
    getBudgetSummaryLocal(userId, month, currency).catch(() => null),
  ]);

  const txItems = [
    ...expenses.map((e) => ({
      id: e.id,
      type: 'EXPENSE',
      categoryId: e.categoryId,
      categoryName: e.categoryName ?? e.category?.name ?? 'Unknown',
      amount: e.amount,
      date: e.date,
      description: e.description ?? '',
    })),
    ...income.map((i) => ({
      id: i.id,
      type: 'INCOME',
      categoryId: i.categoryId,
      categoryName: i.categoryName ?? i.category?.name ?? 'Unknown',
      amount: i.amount,
      date: i.date,
      description: i.description ?? '',
    })),
  ];

  const windowed = txItems.filter((t) => t.date >= historyStart && t.date <= historyEnd);

  return {
    allTransactions: txItems,
    obligations,
    settings,
    baselineInput: {
      openingBalance: settings?.openingBalance ?? null,
      openingBalanceSource: settings?.openingBalance != null ? 'user_confirmed' : null,
      reserveAmount: settings?.minimumReserve ?? null,
      transactions: windowed,
      obligations,
      budgets: budgetSummary,
      startDate: effectiveStartDate,
      horizonDays,
      historyDays,
      currency: settings?.currency ?? currency,
    },
  };
}

export async function calculateProjectionLocal({
  userId,
  currency = 'INR',
  startDate,
  horizonDays = 30,
  historyDays = 28,
}) {
  const { baselineInput, settings } = await buildLocalBaselineInput({
    userId,
    currency,
    startDate,
    horizonDays,
    historyDays,
  });
  return {
    ...calculateFinancialProjection(baselineInput),
    settings,
    localSource: true,
  };
}

export async function simulateScenarioLocal({ userId, currency = 'INR', scenario }) {
  const { baselineInput } = await buildLocalBaselineInput({
    userId,
    currency,
    startDate: scenario.startDate,
    horizonDays: scenario.horizonDays ?? 30,
  });
  const simulation = simulateFinancialScenario({
    baselineInput,
    scenario,
    horizonDays: scenario.horizonDays ?? 30,
  });
  const delayedComparisons =
    scenario.type === 'purchase'
      ? compareDelayedPurchases({
          baselineInput,
          scenario: { ...scenario, delayDays: 0 },
          delayOptions: [0, 7, 15],
          horizonDays: scenario.horizonDays ?? 30,
        })
      : [];
  return {
    ...simulation,
    delayedComparisons,
    localSource: true,
  };
}

export async function analyzeRisksLocal({ userId, currency = 'INR', asOfDate }) {
  const effectiveAsOfDate = asOfDate || getTodayDateOnly();
  const { baselineInput, allTransactions, obligations } = await buildLocalBaselineInput({
    userId,
    currency,
    startDate: effectiveAsOfDate,
    horizonDays: 30,
    historyDays: 28,
  });
  const projection = calculateFinancialProjection(baselineInput);
  return {
    ...analyzeFinancialRisks({
      transactions: allTransactions,
      projection,
      confirmedObligations: obligations,
      asOfDate: effectiveAsOfDate,
      currency: baselineInput.currency,
    }),
    localSource: true,
  };
}
