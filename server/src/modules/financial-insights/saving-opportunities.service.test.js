import { describe, expect, it, vi } from 'vitest';
import { createSavingOpportunitiesService } from './saving-opportunities.service.js';

function createInMemoryRepository(initialRows = []) {
  const expenses = [];
  const opportunities = new Map(initialRows.map((row) => [row.id, { ...row }]));
  let seq = 1;

  return {
    setExpenses(list) {
      expenses.length = 0;
      expenses.push(...list);
    },
    async listExpensesForRange({ userId, from, to }) {
      return expenses.filter((tx) => tx.userId === userId && tx.date >= from && tx.date <= to);
    },
    async getIncomeTotalForRange() {
      return 2000000n;
    },
    async syncOpportunities({ userId, opportunities: generated }) {
      const result = new Map();
      for (const opp of generated) {
        let existing = [...opportunities.values()].find(
          (row) => row.userId === userId && row.opportunityKey === opp.opportunityKey
        );
        if (!existing) {
          const id = `90000000-0000-4000-8000-${String(seq).padStart(12, '0')}`;
          seq += 1;
          existing = {
            id,
            userId,
            opportunityKey: opp.opportunityKey,
            periodMonth: opp.period,
            type: opp.type,
            group: opp.group,
            categoryId: opp.categoryId,
            savingsGoalId: opp.relatedSavingsGoal?.id ?? null,
            title: opp.title,
            status: 'SUGGESTED',
            feedback: null,
            baselineAmount: opp.currentSpending,
            targetAmount: opp.targetSpending,
            estimatedMonthlySavings: opp.estimatedMonthlySavings,
            achievedSavings: null,
            acceptedAt: null,
            dismissedAt: null,
            achievedAt: null,
          };
          opportunities.set(id, existing);
        }
        result.set(opp.opportunityKey, existing);
      }
      return result;
    },
    async findById(id) {
      return opportunities.get(id) ?? null;
    },
    async listAcceptedByUser({ userId }) {
      return [...opportunities.values()].filter(
        (row) => row.userId === userId && row.status === 'ACCEPTED'
      );
    },
    async updateOpportunity({ id, userId, data }) {
      const existing = opportunities.get(id);
      if (!existing) {
        const err = new Error('Not found');
        err.kind = 'NOT_FOUND';
        throw err;
      }
      if (existing.userId !== userId) {
        const err = new Error('Forbidden');
        err.kind = 'FORBIDDEN';
        throw err;
      }
      const updated = { ...existing, ...data };
      opportunities.set(id, updated);
      return updated;
    },
  };
}

describe('saving-opportunities.service', () => {
  it('returns an empty state when the user has no expenses', async () => {
    const repo = createInMemoryRepository();
    const service = createSavingOpportunitiesService({ repository: repo });

    const response = await service.getSavingOpportunities({
      userId: 'user-a',
      month: '2026-12',
    });

    expect(response.summary.opportunityCount).toBe(0);
    expect(response.summary.totalEstimatedMonthlySavings).toBe('0.00');
    expect(response.opportunities).toEqual([]);
  });

  it('prevents cross-user updates with a 403 FORBIDDEN error', async () => {
    const repo = createInMemoryRepository([
      {
        id: '90000000-0000-4000-8000-000000000099',
        userId: 'user-a',
        opportunityKey: 'pattern:food-delivery:2026-12',
        periodMonth: '2026-12',
        type: 'REDUCE_FREQUENT_DISCRETIONARY',
        group: 'HIGH_IMPACT',
        categoryId: '11111111-1111-4111-8111-111111111111',
        savingsGoalId: null,
        title: 'Reduce Food delivery Spending',
        status: 'SUGGESTED',
        feedback: null,
        baselineAmount: '2400.00',
        targetAmount: '1680.00',
        estimatedMonthlySavings: '720.00',
        achievedSavings: null,
        acceptedAt: null,
        dismissedAt: null,
        achievedAt: null,
      },
    ]);
    const service = createSavingOpportunitiesService({ repository: repo });

    await expect(
      service.updateSavingOpportunity({
        userId: 'user-b',
        id: '90000000-0000-4000-8000-000000000099',
        payload: { status: 'DISMISSED' },
      })
    ).rejects.toMatchObject({ statusCode: 403, code: 'FORBIDDEN' });
  });

  it('supports accepting, dismissing, and providing feedback while keeping summary totals accurate', async () => {
    const repo = createInMemoryRepository();
    const catId = '11111111-1111-4111-8111-111111111111';
    repo.setExpenses(
      Array.from({ length: 6 }, (_, i) => ({
        id: `10000000-0000-4000-8000-00000000000${i + 1}`,
        userId: 'user-a',
        categoryId: catId,
        categoryName: 'Food',
        amount: '600.00',
        amountPaise: 60000n,
        date: '2026-12-10',
        description: 'Swiggy dinner',
      }))
    );

    const notificationRepo = {
      createManyIgnoreDuplicates: vi.fn().mockResolvedValue(1),
      findByDedupeKeys: vi.fn().mockResolvedValue([]),
    };

    const service = createSavingOpportunitiesService({
      repository: repo,
      notificationRepo,
    });

    const first = await service.getSavingOpportunities({
      userId: 'user-a',
      month: '2026-12',
    });

    expect(first.opportunities.length).toBeGreaterThanOrEqual(1);
    expect(notificationRepo.createManyIgnoreDuplicates).toHaveBeenCalledTimes(1);

    const oppId = first.opportunities[0].id;
    const updated = await service.updateSavingOpportunity({
      userId: 'user-a',
      id: oppId,
      payload: { status: 'ACCEPTED', feedback: 'HELPFUL' },
    });

    expect(updated.status).toBe('ACCEPTED');
    expect(updated.feedback).toBe('HELPFUL');
    expect(updated.acceptedAt).toBeTruthy();

    await service.updateSavingOpportunity({
      userId: 'user-a',
      id: oppId,
      payload: { status: 'DISMISSED' },
    });

    const afterDismiss = await service.getSavingOpportunities({
      userId: 'user-a',
      month: '2026-12',
    });
    expect(afterDismiss.summary.dismissedCount).toBe(1);
  });

  it('tracks accepted opportunity progress into the next completed month and marks achieved', async () => {
    const catId = '11111111-1111-4111-8111-111111111111';
    const repo = createInMemoryRepository([
      {
        id: '90000000-0000-4000-8000-000000000050',
        userId: 'user-a',
        opportunityKey: 'pattern:food-delivery:2026-10',
        periodMonth: '2026-10',
        type: 'REDUCE_FREQUENT_DISCRETIONARY',
        group: 'HIGH_IMPACT',
        categoryId: catId,
        savingsGoalId: null,
        title: 'Reduce Food delivery Spending',
        status: 'ACCEPTED',
        feedback: null,
        baselineAmount: '2400.00',
        targetAmount: '1200.00',
        estimatedMonthlySavings: '1200.00',
        achievedSavings: null,
        acceptedAt: new Date('2026-10-20T00:00:00Z'),
        dismissedAt: null,
        achievedAt: null,
      },
    ]);
    repo.setExpenses([
      {
        id: '20000000-0000-4000-8000-000000000001',
        userId: 'user-a',
        categoryId: catId,
        categoryName: 'Food',
        amount: '1400.00',
        amountPaise: 140000n,
        date: '2026-11-15',
        description: 'Food delivery',
      },
    ]);

    const service = createSavingOpportunitiesService({ repository: repo });
    const result = await service.getSavingOpportunities({
      userId: 'user-a',
      month: '2026-11',
      now: new Date('2026-12-23T08:00:00Z'),
    });

    expect(result.trackedProgress).toHaveLength(1);
    expect(result.trackedProgress[0].status).toBe('ACHIEVED');
    expect(result.trackedProgress[0].tracking.observedReduction).toBe('1000.00');
  });
});
