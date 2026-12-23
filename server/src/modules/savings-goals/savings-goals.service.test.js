import { describe, expect, it } from 'vitest';
import { SAVINGS_GOAL_CATEGORIES, SAVINGS_GOAL_STATUSES } from '@smart-expense-manager/contracts';
import { createSavingsGoalsService } from './savings-goals.service.js';

function createInMemoryRepository() {
  const goals = new Map();
  const contributions = new Map();
  let goalSeq = 1;
  let contribSeq = 1;

  function withContributions(goal) {
    const list = [...contributions.values()]
      .filter((c) => c.savingsGoalId === goal.id)
      .toSorted((a, b) => a.contributionDate.localeCompare(b.contributionDate));
    return { ...goal, contributions: list };
  }

  return {
    async listByUser({ userId, category }) {
      return [...goals.values()]
        .filter((g) => g.userId === userId && (!category || g.category === category))
        .map(withContributions);
    },
    async findByIdWithContributions(id) {
      const goal = goals.get(id);
      return goal ? withContributions(goal) : null;
    },
    async createGoalWithOptionalContribution(input) {
      const id = `00000000-0000-4000-8000-${String(goalSeq++).padStart(12, '0')}`;
      const now = new Date('2026-12-23T06:00:00.000Z');
      const goal = {
        id,
        userId: input.userId,
        name: input.name,
        description: input.description ?? '',
        category: input.category,
        targetAmount: input.targetAmount,
        startDate: input.startDate,
        targetDate: input.targetDate,
        status:
          Number(input.initialSavedAmount || 0) >= Number(input.targetAmount)
            ? SAVINGS_GOAL_STATUSES.COMPLETED
            : Number(input.initialSavedAmount || 0) > 0
              ? SAVINGS_GOAL_STATUSES.IN_PROGRESS
              : SAVINGS_GOAL_STATUSES.NOT_STARTED,
        createdAt: now,
        updatedAt: now,
      };
      goals.set(id, goal);
      let initialContribution = null;
      if (input.initialSavedAmount && Number(input.initialSavedAmount) > 0) {
        const cid = `10000000-0000-4000-8000-${String(contribSeq++).padStart(12, '0')}`;
        initialContribution = {
          id: cid,
          savingsGoalId: id,
          amount: input.initialSavedAmount,
          contributionDate: input.startDate,
          note: 'Initial contribution',
          createdAt: now,
          updatedAt: now,
        };
        contributions.set(cid, initialContribution);
      }
      return { goal: withContributions(goal), initialContribution };
    },
    async updateGoal({ id, userId, data }) {
      const goal = goals.get(id);
      if (!goal) {
        const err = new Error('Savings goal not found.');
        err.kind = 'NOT_FOUND';
        throw err;
      }
      if (goal.userId !== userId) {
        const err = new Error('Forbidden');
        err.kind = 'FORBIDDEN';
        throw err;
      }
      const existing = [...contributions.values()].filter((c) => c.savingsGoalId === id);
      const saved = existing.reduce((sum, c) => sum + Number(c.amount), 0);
      if (data.targetAmount !== undefined && Number(data.targetAmount) < saved) {
        const err = new Error('Target amount cannot be less than already saved amount.');
        err.kind = 'TARGET_BELOW_SAVED';
        throw err;
      }
      const updated = { ...goal, ...data, updatedAt: new Date() };
      goals.set(id, updated);
      return withContributions(updated);
    },
    async deleteGoal({ id, userId }) {
      const goal = goals.get(id);
      if (!goal) {
        const err = new Error('Savings goal not found.');
        err.kind = 'NOT_FOUND';
        throw err;
      }
      if (goal.userId !== userId) {
        const err = new Error('Forbidden');
        err.kind = 'FORBIDDEN';
        throw err;
      }
      goals.delete(id);
      for (const [cid, c] of contributions.entries()) {
        if (c.savingsGoalId === id) contributions.delete(cid);
      }
      return goal;
    },
    async listContributions({ savingsGoalId, page, limit }) {
      const all = [...contributions.values()]
        .filter((c) => c.savingsGoalId === savingsGoalId)
        .toSorted((a, b) => b.contributionDate.localeCompare(a.contributionDate));
      return {
        items: all.slice((page - 1) * limit, page * limit),
        total: all.length,
      };
    },
    async addContribution({ savingsGoalId, userId, amount, contributionDate, note }) {
      const goal = goals.get(savingsGoalId);
      if (!goal) {
        const err = new Error('Not found');
        err.kind = 'NOT_FOUND';
        throw err;
      }
      if (goal.userId !== userId) {
        const err = new Error('Forbidden');
        err.kind = 'FORBIDDEN';
        throw err;
      }
      if (goal.status === SAVINGS_GOAL_STATUSES.CANCELLED) {
        const err = new Error('Cannot add contributions to a cancelled goal.');
        err.kind = 'GOAL_CANCELLED';
        throw err;
      }
      const saved = [...contributions.values()]
        .filter((c) => c.savingsGoalId === savingsGoalId)
        .reduce((sum, c) => sum + Number(c.amount), 0);
      if (saved + Number(amount) > Number(goal.targetAmount)) {
        const err = new Error('Contribution exceeds remaining target amount.');
        err.kind = 'OVER_CONTRIBUTION';
        throw err;
      }
      const cid = `10000000-0000-4000-8000-${String(contribSeq++).padStart(12, '0')}`;
      const now = new Date('2026-12-23T06:00:00.000Z');
      const contribution = {
        id: cid,
        savingsGoalId,
        amount,
        contributionDate,
        note: note ?? '',
        createdAt: now,
        updatedAt: now,
      };
      contributions.set(cid, contribution);
      return { contribution, goal: withContributions(goal) };
    },
    async updateContribution({ savingsGoalId, contributionId, userId, data }) {
      const goal = goals.get(savingsGoalId);
      if (!goal || goal.userId !== userId) {
        const err = new Error('Forbidden');
        err.kind = goal ? 'FORBIDDEN' : 'NOT_FOUND';
        throw err;
      }
      const existing = contributions.get(contributionId);
      if (!existing || existing.savingsGoalId !== savingsGoalId) {
        const err = new Error('Not found');
        err.kind = 'CONTRIBUTION_NOT_FOUND';
        throw err;
      }
      const updated = { ...existing, ...data, updatedAt: new Date() };
      contributions.set(contributionId, updated);
      return { contribution: updated, goal: withContributions(goal) };
    },
    async deleteContribution({ savingsGoalId, contributionId, userId }) {
      const goal = goals.get(savingsGoalId);
      if (!goal || goal.userId !== userId) {
        const err = new Error('Forbidden');
        err.kind = goal ? 'FORBIDDEN' : 'NOT_FOUND';
        throw err;
      }
      contributions.delete(contributionId);
      return { goal: withContributions(goal) };
    },
  };
}

function createFakeNotificationRepo() {
  const seenKeys = new Set();
  const records = [];
  return {
    records,
    async createManyIgnoreDuplicates(items) {
      let created = 0;
      for (const item of items) {
        if (!seenKeys.has(item.dedupeKey)) {
          seenKeys.add(item.dedupeKey);
          records.push(item);
          created += 1;
        }
      }
      return created;
    },
  };
}

describe('savings-goals.service', () => {
  const fixedNow = new Date('2026-12-23T06:00:00.000Z');

  it('creates goal with initial contribution and emits deduplicated milestone notifications', async () => {
    const repo = createInMemoryRepository();
    const notifRepo = createFakeNotificationRepo();
    const service = createSavingsGoalsService({ repository: repo, notificationRepo: notifRepo });

    const goal = await service.createGoal({
      userId: 'user_a',
      payload: {
        name: 'Buy a laptop',
        category: SAVINGS_GOAL_CATEGORIES.ELECTRONICS,
        targetAmount: '30000.00',
        initialSavedAmount: '6000.00',
        startDate: '2026-12-23',
        targetDate: '2027-06-23',
      },
      now: fixedNow,
    });

    expect(goal.savedAmount).toBe('6000.00');
    expect(goal.remainingAmount).toBe('24000.00');
    expect(goal.progressPercent).toBe('20.00');

    // Add 3000 -> total 9000 (30%) -> triggers 25% milestone once
    await service.addContribution({
      userId: 'user_a',
      goalId: goal.id,
      payload: { amount: '3000.00', contributionDate: '2026-12-23', note: 'Top up' },
      now: fixedNow,
    });

    // Add 6000 -> total 15000 (50%) -> triggers 50% milestone, does NOT duplicate 25%
    await service.addContribution({
      userId: 'user_a',
      goalId: goal.id,
      payload: { amount: '6000.00', contributionDate: '2026-12-23', note: 'Bonus' },
      now: fixedNow,
    });

    const milestoneTypes = notifRepo.records
      .filter((r) => r.type.startsWith('GOAL_PROGRESS_'))
      .map((r) => r.type);
    expect(milestoneTypes).toEqual(['GOAL_PROGRESS_25', 'GOAL_PROGRESS_50']);
  });

  it('enforces user ownership and blocks target reduction below saved amount', async () => {
    const repo = createInMemoryRepository();
    const service = createSavingsGoalsService({ repository: repo });

    const goal = await service.createGoal({
      userId: 'user_a',
      payload: {
        name: 'Emergency Fund',
        category: SAVINGS_GOAL_CATEGORIES.EMERGENCY,
        targetAmount: '10000.00',
        initialSavedAmount: '5000.00',
        startDate: '2026-12-23',
        targetDate: '2027-06-23',
      },
      now: fixedNow,
    });

    await expect(service.getGoalById({ userId: 'user_b', goalId: goal.id })).rejects.toMatchObject({
      statusCode: 403,
    });

    await expect(
      service.updateGoal({
        userId: 'user_a',
        goalId: goal.id,
        payload: { targetAmount: '4000.00' },
        now: fixedNow,
      })
    ).rejects.toMatchObject({ statusCode: 400 });
  });

  it('supports pause, resume, cancel, and blocks contributions to cancelled goals', async () => {
    const repo = createInMemoryRepository();
    const service = createSavingsGoalsService({ repository: repo });

    const goal = await service.createGoal({
      userId: 'user_a',
      payload: {
        name: 'Trip',
        category: SAVINGS_GOAL_CATEGORIES.TRAVEL,
        targetAmount: '20000.00',
        initialSavedAmount: '2000.00',
        startDate: '2026-12-23',
        targetDate: '2027-05-01',
      },
      now: fixedNow,
    });

    const paused = await service.updateGoalStatus({
      userId: 'user_a',
      goalId: goal.id,
      action: 'pause',
      now: fixedNow,
    });
    expect(paused.status).toBe(SAVINGS_GOAL_STATUSES.PAUSED);

    const resumed = await service.updateGoalStatus({
      userId: 'user_a',
      goalId: goal.id,
      action: 'resume',
      now: fixedNow,
    });
    expect(resumed.status).toBe(SAVINGS_GOAL_STATUSES.IN_PROGRESS);

    const cancelled = await service.updateGoalStatus({
      userId: 'user_a',
      goalId: goal.id,
      action: 'cancel',
      now: fixedNow,
    });
    expect(cancelled.status).toBe(SAVINGS_GOAL_STATUSES.CANCELLED);

    await expect(
      service.addContribution({
        userId: 'user_a',
        goalId: goal.id,
        payload: { amount: '1000.00', contributionDate: '2026-12-23' },
        now: fixedNow,
      })
    ).rejects.toMatchObject({ statusCode: 409 });
  });

  it('recalculates goal progress when contributions are edited or deleted and paginates history', async () => {
    const repo = createInMemoryRepository();
    const service = createSavingsGoalsService({ repository: repo });

    const goal = await service.createGoal({
      userId: 'user_a',
      payload: {
        name: 'Course',
        category: SAVINGS_GOAL_CATEGORIES.EDUCATION,
        targetAmount: '10000.00',
        startDate: '2026-12-23',
        targetDate: '2027-03-23',
      },
      now: fixedNow,
    });

    const c1 = await service.addContribution({
      userId: 'user_a',
      goalId: goal.id,
      payload: { amount: '2000.00', contributionDate: '2026-12-23' },
      now: fixedNow,
    });
    await service.addContribution({
      userId: 'user_a',
      goalId: goal.id,
      payload: { amount: '3000.00', contributionDate: '2026-12-24' },
      now: fixedNow,
    });

    const page1 = await service.listContributions({
      userId: 'user_a',
      goalId: goal.id,
      page: 1,
      limit: 1,
    });
    expect(page1.items).toHaveLength(1);
    expect(page1.meta).toEqual({ page: 1, limit: 1, total: 2, totalPages: 2 });

    const edited = await service.updateContribution({
      userId: 'user_a',
      goalId: goal.id,
      contributionId: c1.contribution.id,
      payload: { amount: '4000.00' },
      now: fixedNow,
    });
    expect(edited.goal.savedAmount).toBe('7000.00');

    const deleted = await service.deleteContribution({
      userId: 'user_a',
      goalId: goal.id,
      contributionId: c1.contribution.id,
      now: fixedNow,
    });
    expect(deleted.goal.savedAmount).toBe('3000.00');
  });

  it('paginates listGoals while keeping summary aggregates across all goals', async () => {
    const repo = createInMemoryRepository();
    const notifRepo = createFakeNotificationRepo();
    const service = createSavingsGoalsService({ repository: repo, notificationRepo: notifRepo });

    await service.createGoal({
      userId: 'user_a',
      payload: {
        name: 'Goal 1',
        category: SAVINGS_GOAL_CATEGORIES.ELECTRONICS,
        targetAmount: '10000.00',
        initialSavedAmount: '2000.00',
        startDate: '2026-12-23',
        targetDate: '2027-01-23',
      },
      now: fixedNow,
    });
    await service.createGoal({
      userId: 'user_a',
      payload: {
        name: 'Goal 2',
        category: SAVINGS_GOAL_CATEGORIES.TRAVEL,
        targetAmount: '20000.00',
        initialSavedAmount: '5000.00',
        startDate: '2026-12-23',
        targetDate: '2027-02-23',
      },
      now: fixedNow,
    });
    await service.createGoal({
      userId: 'user_a',
      payload: {
        name: 'Goal 3',
        category: SAVINGS_GOAL_CATEGORIES.EMERGENCY,
        targetAmount: '30000.00',
        startDate: '2026-12-23',
        targetDate: '2027-03-23',
      },
      now: fixedNow,
    });

    const page1 = await service.listGoals({ userId: 'user_a', page: 1, limit: 2, now: fixedNow });
    expect(page1.items).toHaveLength(2);
    expect(page1.meta.page).toBe(1);
    expect(page1.meta.limit).toBe(2);
    expect(page1.meta.total).toBe(3);
    expect(page1.meta.totalPages).toBe(2);
    expect(page1.summary.totalCount).toBe(3);
    expect(page1.summary.combinedTargetAmount).toBe('60000.00');
    expect(page1.summary.combinedSavedAmount).toBe('7000.00');

    const page2 = await service.listGoals({ userId: 'user_a', page: 2, limit: 2, now: fixedNow });
    expect(page2.items).toHaveLength(1);
    expect(page2.items[0].name).toBe('Goal 3');
  });
});
