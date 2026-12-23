import { randomUUID } from 'node:crypto';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { SAVINGS_GOAL_CATEGORIES } from '@smart-expense-manager/contracts';
import { prisma } from '../src/lib/prisma.js';
import { createPrismaNotificationRepository } from '../src/modules/notifications/notifications.repository.js';
import { createPrismaSavingsGoalsRepository } from '../src/modules/savings-goals/savings-goals.repository.js';
import { createSavingsGoalsService } from '../src/modules/savings-goals/savings-goals.service.js';

const testUserId = `test-goals-${randomUUID()}`;
const otherUserId = `test-goals-other-${randomUUID()}`;

describe('savings-goals DB integration & concurrency', () => {
  const repo = createPrismaSavingsGoalsRepository(prisma);
  const notifRepo = createPrismaNotificationRepository(prisma);
  const service = createSavingsGoalsService({ repository: repo, notificationRepo: notifRepo });

  beforeAll(async () => {
    await prisma.user.createMany({
      data: [
        {
          id: testUserId,
          name: 'Goal Tester',
          email: `${testUserId}@example.test`,
          currency: 'INR',
          timezone: 'Asia/Kolkata',
        },
        {
          id: otherUserId,
          name: 'Other User',
          email: `${otherUserId}@example.test`,
          currency: 'INR',
          timezone: 'Asia/Kolkata',
        },
      ],
    });
  });

  afterAll(async () => {
    await prisma.user.deleteMany({
      where: { id: { in: [testUserId, otherUserId] } },
    });
  });

  it('prevents concurrent over-contributions via row-level locking', async () => {
    const goal = await service.createGoal({
      userId: testUserId,
      payload: {
        name: 'Concurrent Test Goal',
        category: SAVINGS_GOAL_CATEGORIES.ELECTRONICS,
        targetAmount: '1000.00',
        startDate: '2026-12-23',
        targetDate: '2027-06-23',
      },
    });

    const attempts = await Promise.allSettled([
      service.addContribution({
        userId: testUserId,
        goalId: goal.id,
        payload: { amount: '700.00', contributionDate: '2026-12-23', note: 'First' },
      }),
      service.addContribution({
        userId: testUserId,
        goalId: goal.id,
        payload: { amount: '700.00', contributionDate: '2026-12-23', note: 'Second' },
      }),
    ]);

    const fulfilled = attempts.filter((r) => r.status === 'fulfilled');
    const rejected = attempts.filter((r) => r.status === 'rejected');

    expect(fulfilled).toHaveLength(1);
    expect(rejected).toHaveLength(1);
    expect(rejected[0].reason.statusCode).toBe(400);

    const fresh = await service.getGoalById({ userId: testUserId, goalId: goal.id });
    expect(fresh.savedAmount).toBe('700.00');
    expect(fresh.remainingAmount).toBe('300.00');
  });

  it('preserves goal notifications when budget stale-alert cleanup runs', async () => {
    const goal = await service.createGoal({
      userId: testUserId,
      payload: {
        name: 'Protected Notification Goal',
        category: SAVINGS_GOAL_CATEGORIES.PERSONAL,
        targetAmount: '5000.00',
        initialSavedAmount: '2500.00',
        startDate: '2026-12-23',
        targetDate: '2027-06-23',
      },
    });

    const before = await prisma.notification.count({
      where: { userId: testUserId, savingsGoalId: goal.id },
    });
    expect(before).toBeGreaterThan(0);

    await notifRepo.deleteStaleForMonth({
      userId: testUserId,
      budgetPeriod: '2026-12',
      keepDedupeKeys: [],
    });

    const after = await prisma.notification.count({
      where: { userId: testUserId, savingsGoalId: goal.id },
    });
    expect(after).toBe(before);
  });

  it('prevents cross-user access at the database layer', async () => {
    const goal = await service.createGoal({
      userId: testUserId,
      payload: {
        name: 'Private Goal',
        category: SAVINGS_GOAL_CATEGORIES.TRAVEL,
        targetAmount: '8000.00',
        startDate: '2026-12-23',
        targetDate: '2027-08-01',
      },
    });

    await expect(
      service.getGoalById({ userId: otherUserId, goalId: goal.id })
    ).rejects.toMatchObject({ statusCode: 403 });

    await expect(
      service.deleteGoal({ userId: otherUserId, goalId: goal.id })
    ).rejects.toMatchObject({ statusCode: 403 });
  });
});
