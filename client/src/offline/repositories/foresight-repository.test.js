import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { getOfflineDb, resetOfflineDbHandleForTests, STORES } from '../db';
import {
  analyzeRisksLocal,
  calculateProjectionLocal,
  saveForesightSettingsLocal,
  saveObligationsLocal,
  simulateScenarioLocal,
} from './foresight-repository';

describe('offline foresight repository', () => {
  beforeEach(async () => {
    await resetOfflineDbHandleForTests();
    await new Promise((resolve) => {
      const req = indexedDB.deleteDatabase('ledgerline-offline-db');
      req.addEventListener('success', resolve);
      req.addEventListener('error', resolve);
      req.addEventListener('blocked', resolve);
    });
  });

  it('computes projections, scenarios, and risk radar offline with account isolation', async () => {
    const db = await getOfflineDb();
    await db.put(STORES.EXPENSES, {
      userId: 'u1',
      id: 'e1',
      categoryId: 'food',
      categoryName: 'Food',
      amount: '560.00',
      date: '2026-12-20',
      description: 'Groceries',
    });
    await db.put(STORES.EXPENSES, {
      userId: 'u2',
      id: 'e2',
      categoryId: 'food',
      categoryName: 'Food',
      amount: '9999.00',
      date: '2026-12-20',
      description: 'Other user expense',
    });

    await saveForesightSettingsLocal('u1', {
      currency: 'INR',
      openingBalance: '10000.00',
      minimumReserve: '5000.00',
    });
    await saveObligationsLocal('u1', [
      {
        id: 'ob1',
        merchant: 'Rent',
        type: 'EXPENSE',
        amount: '3000.00',
        frequency: 'ONCE',
        nextDueDate: '2026-12-28',
        status: 'CONFIRMED',
      },
    ]);

    const proj = await calculateProjectionLocal({
      userId: 'u1',
      startDate: '2026-12-23',
      horizonDays: 30,
      historyDays: 28,
    });
    expect(proj.localSource).toBe(true);
    expect(proj.openingBalance.amount).toBe('10000.00');
    expect(proj.summary.totalConfirmedObligations).toBe('3000.00');
    // 560 / 28 = 20.00/day -> 600.00 variable (u2's 9999.00 must NOT leak)
    expect(proj.summary.estimatedDailyVariableExpense).toBe('20.00');

    const sim = await simulateScenarioLocal({
      userId: 'u1',
      scenario: {
        type: 'purchase',
        description: 'Tablet',
        amount: '2500.00',
        effectiveDate: '2026-12-24',
        recurrence: { type: 'none' },
        startDate: '2026-12-23',
        horizonDays: 30,
      },
    });
    expect(sim.localSource).toBe(true);
    expect(sim.impact.balanceDifference).toBe('-2500.00');
    expect(sim.impact.reserveBreached).toBe(true);

    const risks = await analyzeRisksLocal({ userId: 'u1', asOfDate: '2026-12-23' });
    expect(risks.localSource).toBe(true);
    expect(risks.expenseCountAnalyzed).toBe(1);
  });
});
