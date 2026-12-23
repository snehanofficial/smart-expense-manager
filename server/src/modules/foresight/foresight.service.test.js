import { describe, expect, it, vi } from 'vitest';
import { createForesightService } from './foresight.service.js';

function makeInMemoryRepo() {
  const settingsByUser = new Map();
  const obligations = [];
  const insightStates = new Map();

  return {
    async getUserForesightSettings(userId) {
      return (
        settingsByUser.get(userId) ?? {
          id: userId,
          currency: 'INR',
          timezone: 'Asia/Kolkata',
          openingBalance: null,
          openingBalanceDate: null,
          minimumReserve: null,
        }
      );
    },
    async updateUserForesightSettings(userId, data) {
      const current = await this.getUserForesightSettings(userId);
      const next = { ...current };
      if (data.openingBalance !== undefined) next.openingBalance = data.openingBalance;
      if (data.openingBalanceDate !== undefined) {
        next.openingBalanceDate = data.openingBalanceDate
          ? new Date(`${data.openingBalanceDate}T00:00:00.000Z`)
          : null;
      }
      if (data.minimumReserve !== undefined) next.minimumReserve = data.minimumReserve;
      settingsByUser.set(userId, next);
      return next;
    },
    async listObligations(userId) {
      return obligations.filter((o) => o.userId === userId);
    },
    async findObligationByIdForUser(userId, id) {
      return obligations.find((o) => o.userId === userId && o.id === id) ?? null;
    },
    async createObligation(userId, data) {
      const row = {
        id: `ob-${obligations.length + 1}`,
        userId,
        merchant: data.merchant,
        type: data.type ?? 'EXPENSE',
        amount: data.amount,
        currency: data.currency ?? 'INR',
        categoryId: data.categoryId ?? null,
        frequency: data.frequency ?? 'MONTHLY',
        nextDueDate: new Date(`${data.nextDueDate}T00:00:00.000Z`),
        status: data.status ?? 'CONFIRMED',
        source: data.source ?? 'USER_CONFIRMED',
        notes: data.notes ?? '',
        createdAt: new Date('2026-12-23T00:00:00.000Z'),
        updatedAt: new Date('2026-12-23T00:00:00.000Z'),
      };
      obligations.push(row);
      return row;
    },
    async updateObligation(userId, id, data) {
      const row = obligations.find((o) => o.userId === userId && o.id === id);
      if (data.merchant !== undefined) row.merchant = data.merchant;
      if (data.status !== undefined) row.status = data.status;
      if (data.amount !== undefined) row.amount = data.amount;
      row.updatedAt = new Date('2026-12-23T01:00:00.000Z');
      return row;
    },
    async deleteObligation(userId, id) {
      const idx = obligations.findIndex((o) => o.userId === userId && o.id === id);
      if (idx >= 0) obligations.splice(idx, 1);
    },
    async listActiveRiskInsightStates(userId) {
      return [...insightStates.values()].filter((s) => s.userId === userId);
    },
    async upsertRiskInsightState(userId, { insightKey, status }) {
      const rec = {
        userId,
        insightKey,
        status,
        dismissedAt: status === 'dismissed' ? new Date('2026-12-23T00:00:00.000Z') : null,
        expiresAt: null,
      };
      insightStates.set(`${userId}:${insightKey}`, rec);
      return rec;
    },
  };
}

describe('foresightService', () => {
  it('consumes public transaction and budget services, isolates users, and never mutates data during simulation', async () => {
    const repo = makeInMemoryRepo();
    const transactionsReadService = {
      getTransactionsForAnalytics: vi.fn(async ({ userId }) => ({
        items:
          userId === 'user-a'
            ? [
                {
                  id: 'tx-1',
                  type: 'EXPENSE',
                  categoryId: 'cat-food',
                  categoryName: 'Food',
                  amount: '280.00',
                  date: '2026-12-20',
                  description: 'Lunch',
                },
              ]
            : [],
      })),
    };
    const budgetsService = {
      getBudgetSnapshot: vi.fn(async () => ({
        month: '2026-12',
        categories: [
          {
            categoryId: 'cat-food',
            categoryName: 'Food',
            limit: '5000.00',
            spent: '280.00',
          },
        ],
      })),
    };

    const service = createForesightService({
      repository: repo,
      transactionsReadService,
      budgetsService,
    });

    await service.updateSettings({
      userId: 'user-a',
      data: { openingBalance: '15000.00', minimumReserve: '12000.00' },
    });
    const createdOb = await service.createObligation({
      userId: 'user-a',
      data: {
        merchant: 'Rent',
        type: 'EXPENSE',
        amount: '5000.00',
        frequency: 'ONCE',
        nextDueDate: '2026-12-28',
      },
    });

    // User B cannot access or delete User A's obligation.
    await expect(
      service.deleteObligation({ userId: 'user-b', id: createdOb.id })
    ).rejects.toMatchObject({ statusCode: 404 });

    const projection = await service.getProjection({
      userId: 'user-a',
      startDate: '2026-12-23',
      horizonDays: 30,
      now: new Date('2026-12-23T00:00:00.000Z'),
    });
    expect(projection.openingBalance.amount).toBe('15000.00');
    expect(projection.summary.totalConfirmedObligations).toBe('5000.00');
    expect(transactionsReadService.getTransactionsForAnalytics).toHaveBeenCalled();
    expect(budgetsService.getBudgetSnapshot).toHaveBeenCalled();

    const sim = await service.simulateScenario({
      userId: 'user-a',
      scenario: {
        type: 'purchase',
        description: 'Monitor',
        amount: '4000.00',
        effectiveDate: '2026-12-24',
        recurrence: { type: 'none' },
        horizonDays: 30,
        startDate: '2026-12-23',
      },
      now: new Date('2026-12-23T00:00:00.000Z'),
    });
    expect(sim.impact.balanceDifference).toBe('-4000.00');
    expect(sim.delayedComparisons).toHaveLength(3);
    // Obligation count unchanged after simulation
    expect(await service.listObligations({ userId: 'user-a' })).toHaveLength(1);

    // Risk radar reflects dismissal state
    const riskBefore = await service.getRiskRadar({
      userId: 'user-a',
      asOfDate: '2026-12-23',
      now: new Date('2026-12-23T00:00:00.000Z'),
    });
    expect(riskBefore.insights.length).toBeGreaterThan(0);
    const key = riskBefore.insights[0].insightKey;
    await service.updateInsightState({ userId: 'user-a', insightKey: key, status: 'dismissed' });
    const riskAfter = await service.getRiskRadar({
      userId: 'user-a',
      asOfDate: '2026-12-23',
      now: new Date('2026-12-23T00:00:00.000Z'),
    });
    expect(riskAfter.insights.find((i) => i.insightKey === key)).toBeUndefined();
    expect(riskAfter.dismissedCount).toBeGreaterThanOrEqual(1);
  });
});
