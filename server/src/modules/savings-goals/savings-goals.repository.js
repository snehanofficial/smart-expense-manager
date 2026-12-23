import { Prisma } from '@prisma/client';
import { SAVINGS_GOAL_STATUSES } from '@smart-expense-manager/contracts';
import { parseDateOnlyUtc } from '../../utils/dates.js';
import { formatPaiseToMoney, parseMoneyToPaise } from '../../utils/money.js';

function createRepositoryError(kind, message) {
  const err = new Error(message);
  err.kind = kind;
  return err;
}

export function createPrismaSavingsGoalsRepository(prismaClient) {
  return {
    async listByUser({ userId, category }) {
      return prismaClient.savingsGoal.findMany({
        where: {
          userId,
          ...(category ? { category } : {}),
        },
        orderBy: [{ targetDate: 'asc' }, { createdAt: 'desc' }],
        include: {
          contributions: {
            select: {
              id: true,
              amount: true,
              contributionDate: true,
            },
            orderBy: [{ contributionDate: 'asc' }, { createdAt: 'asc' }],
          },
        },
      });
    },

    async findByIdWithContributions(id) {
      return prismaClient.savingsGoal.findUnique({
        where: { id },
        include: {
          contributions: {
            select: {
              id: true,
              amount: true,
              contributionDate: true,
            },
            orderBy: [{ contributionDate: 'asc' }, { createdAt: 'asc' }],
          },
        },
      });
    },

    async createGoalWithOptionalContribution({
      userId,
      name,
      description,
      category,
      targetAmount,
      startDate,
      targetDate,
      initialSavedAmount,
    }) {
      return prismaClient.$transaction(async (tx) => {
        const initialPaise = initialSavedAmount ? parseMoneyToPaise(initialSavedAmount) : 0n;
        const targetPaise = parseMoneyToPaise(targetAmount);
        const initialStatus =
          initialPaise >= targetPaise
            ? SAVINGS_GOAL_STATUSES.COMPLETED
            : initialPaise > 0n
              ? SAVINGS_GOAL_STATUSES.IN_PROGRESS
              : SAVINGS_GOAL_STATUSES.NOT_STARTED;

        const goal = await tx.savingsGoal.create({
          data: {
            userId,
            name,
            description: description ?? '',
            category,
            targetAmount: new Prisma.Decimal(targetAmount),
            startDate: parseDateOnlyUtc(startDate),
            targetDate: parseDateOnlyUtc(targetDate),
            status: initialStatus,
          },
        });

        let initialContribution = null;
        if (initialPaise > 0n) {
          initialContribution = await tx.savingsContribution.create({
            data: {
              savingsGoalId: goal.id,
              amount: new Prisma.Decimal(formatPaiseToMoney(initialPaise)),
              contributionDate: parseDateOnlyUtc(startDate),
              note: 'Initial contribution',
            },
          });
        }

        const contributions = initialContribution
          ? [
              {
                id: initialContribution.id,
                amount: initialContribution.amount,
                contributionDate: initialContribution.contributionDate,
              },
            ]
          : [];

        return { goal: { ...goal, contributions }, initialContribution };
      });
    },

    async updateGoal({ id, userId, data }) {
      return prismaClient.$transaction(async (tx) => {
        const lockedRows = await tx.$queryRaw`
          SELECT id, "userId", "targetAmount", "startDate", status
          FROM "savings_goal"
          WHERE id = ${id}::uuid
          FOR UPDATE
        `;
        const locked = lockedRows[0];
        if (!locked) {
          throw createRepositoryError('NOT_FOUND', 'Savings goal not found.');
        }
        if (locked.userId !== userId) {
          throw createRepositoryError('FORBIDDEN', 'You do not have access to this savings goal.');
        }

        const existingContributions = await tx.savingsContribution.findMany({
          where: { savingsGoalId: id },
          select: { id: true, amount: true, contributionDate: true },
        });

        let savedPaise = 0n;
        for (const item of existingContributions) {
          savedPaise += parseMoneyToPaise(item.amount);
        }

        if (data.targetAmount !== undefined) {
          const newTargetPaise = parseMoneyToPaise(data.targetAmount);
          if (newTargetPaise < savedPaise) {
            throw createRepositoryError(
              'TARGET_BELOW_SAVED',
              `Target amount cannot be less than already saved amount (${formatPaiseToMoney(savedPaise)}).`
            );
          }
        }

        const startDateStr =
          locked.startDate instanceof Date
            ? locked.startDate.toISOString().slice(0, 10)
            : String(locked.startDate).slice(0, 10);
        if (data.targetDate !== undefined && data.targetDate <= startDateStr) {
          throw createRepositoryError(
            'INVALID_DATE_RANGE',
            'Target date must be after start date.'
          );
        }

        const updatePayload = {};
        if (data.name !== undefined) updatePayload.name = data.name;
        if (data.description !== undefined) updatePayload.description = data.description;
        if (data.category !== undefined) updatePayload.category = data.category;
        if (data.targetAmount !== undefined) {
          updatePayload.targetAmount = new Prisma.Decimal(data.targetAmount);
        }
        if (data.targetDate !== undefined) {
          updatePayload.targetDate = parseDateOnlyUtc(data.targetDate);
        }
        if (data.status !== undefined) {
          updatePayload.status = data.status;
        }

        const updated = await tx.savingsGoal.update({
          where: { id },
          data: updatePayload,
          include: {
            contributions: {
              select: { id: true, amount: true, contributionDate: true },
              orderBy: [{ contributionDate: 'asc' }, { createdAt: 'asc' }],
            },
          },
        });

        return updated;
      });
    },

    async deleteGoal({ id, userId }) {
      return prismaClient.$transaction(async (tx) => {
        const existing = await tx.savingsGoal.findUnique({ where: { id } });
        if (!existing) {
          throw createRepositoryError('NOT_FOUND', 'Savings goal not found.');
        }
        if (existing.userId !== userId) {
          throw createRepositoryError('FORBIDDEN', 'You do not have access to this savings goal.');
        }
        await tx.savingsGoal.delete({ where: { id } });
        return existing;
      });
    },

    async listContributions({ savingsGoalId, page, limit }) {
      const where = { savingsGoalId };
      const [items, total] = await Promise.all([
        prismaClient.savingsContribution.findMany({
          where,
          orderBy: [{ contributionDate: 'desc' }, { createdAt: 'desc' }],
          skip: (page - 1) * limit,
          take: limit,
        }),
        prismaClient.savingsContribution.count({ where }),
      ]);
      return { items, total };
    },

    async addContribution({ savingsGoalId, userId, amount, contributionDate, note }) {
      return prismaClient.$transaction(async (tx) => {
        const lockedRows = await tx.$queryRaw`
          SELECT id, "userId", "targetAmount", status
          FROM "savings_goal"
          WHERE id = ${savingsGoalId}::uuid
          FOR UPDATE
        `;
        const locked = lockedRows[0];
        if (!locked) {
          throw createRepositoryError('NOT_FOUND', 'Savings goal not found.');
        }
        if (locked.userId !== userId) {
          throw createRepositoryError('FORBIDDEN', 'You do not have access to this savings goal.');
        }
        if (locked.status === SAVINGS_GOAL_STATUSES.CANCELLED) {
          throw createRepositoryError(
            'GOAL_CANCELLED',
            'Cannot add contributions to a cancelled goal.'
          );
        }

        const existingContributions = await tx.savingsContribution.findMany({
          where: { savingsGoalId },
          select: { amount: true },
        });
        let currentSavedPaise = 0n;
        for (const row of existingContributions) {
          currentSavedPaise += parseMoneyToPaise(row.amount);
        }

        const addPaise = parseMoneyToPaise(amount);
        const targetPaise = parseMoneyToPaise(locked.targetAmount);
        if (currentSavedPaise + addPaise > targetPaise) {
          const remaining = formatPaiseToMoney(
            targetPaise > currentSavedPaise ? targetPaise - currentSavedPaise : 0n
          );
          throw createRepositoryError(
            'OVER_CONTRIBUTION',
            `Contribution exceeds remaining target amount (${remaining} remaining).`
          );
        }

        const contribution = await tx.savingsContribution.create({
          data: {
            savingsGoalId,
            amount: new Prisma.Decimal(formatPaiseToMoney(addPaise)),
            contributionDate: parseDateOnlyUtc(contributionDate),
            note: note ?? '',
          },
        });

        const updatedGoal = await tx.savingsGoal.findUnique({
          where: { id: savingsGoalId },
          include: {
            contributions: {
              select: { id: true, amount: true, contributionDate: true },
              orderBy: [{ contributionDate: 'asc' }, { createdAt: 'asc' }],
            },
          },
        });

        return { contribution, goal: updatedGoal };
      });
    },

    async updateContribution({ savingsGoalId, contributionId, userId, data }) {
      return prismaClient.$transaction(async (tx) => {
        const lockedRows = await tx.$queryRaw`
          SELECT id, "userId", "targetAmount", status
          FROM "savings_goal"
          WHERE id = ${savingsGoalId}::uuid
          FOR UPDATE
        `;
        const locked = lockedRows[0];
        if (!locked) {
          throw createRepositoryError('NOT_FOUND', 'Savings goal not found.');
        }
        if (locked.userId !== userId) {
          throw createRepositoryError('FORBIDDEN', 'You do not have access to this savings goal.');
        }

        const existingContribution = await tx.savingsContribution.findFirst({
          where: { id: contributionId, savingsGoalId },
        });
        if (!existingContribution) {
          throw createRepositoryError('CONTRIBUTION_NOT_FOUND', 'Contribution not found.');
        }

        if (data.amount !== undefined) {
          const allContributions = await tx.savingsContribution.findMany({
            where: { savingsGoalId },
            select: { id: true, amount: true },
          });
          let otherSavedPaise = 0n;
          for (const row of allContributions) {
            if (row.id !== contributionId) {
              otherSavedPaise += parseMoneyToPaise(row.amount);
            }
          }
          const newAmountPaise = parseMoneyToPaise(data.amount);
          const targetPaise = parseMoneyToPaise(locked.targetAmount);
          if (otherSavedPaise + newAmountPaise > targetPaise) {
            const maxAllowed = formatPaiseToMoney(
              targetPaise > otherSavedPaise ? targetPaise - otherSavedPaise : 0n
            );
            throw createRepositoryError(
              'OVER_CONTRIBUTION',
              `Updated contribution exceeds remaining target amount (maximum ${maxAllowed}).`
            );
          }
        }

        const updatePayload = {};
        if (data.amount !== undefined) {
          updatePayload.amount = new Prisma.Decimal(
            formatPaiseToMoney(parseMoneyToPaise(data.amount))
          );
        }
        if (data.contributionDate !== undefined) {
          updatePayload.contributionDate = parseDateOnlyUtc(data.contributionDate);
        }
        if (data.note !== undefined) {
          updatePayload.note = data.note;
        }

        const contribution = await tx.savingsContribution.update({
          where: { id: contributionId },
          data: updatePayload,
        });

        const updatedGoal = await tx.savingsGoal.findUnique({
          where: { id: savingsGoalId },
          include: {
            contributions: {
              select: { id: true, amount: true, contributionDate: true },
              orderBy: [{ contributionDate: 'asc' }, { createdAt: 'asc' }],
            },
          },
        });

        return { contribution, goal: updatedGoal };
      });
    },

    async deleteContribution({ savingsGoalId, contributionId, userId }) {
      return prismaClient.$transaction(async (tx) => {
        const lockedRows = await tx.$queryRaw`
          SELECT id, "userId", status
          FROM "savings_goal"
          WHERE id = ${savingsGoalId}::uuid
          FOR UPDATE
        `;
        const locked = lockedRows[0];
        if (!locked) {
          throw createRepositoryError('NOT_FOUND', 'Savings goal not found.');
        }
        if (locked.userId !== userId) {
          throw createRepositoryError('FORBIDDEN', 'You do not have access to this savings goal.');
        }

        const existingContribution = await tx.savingsContribution.findFirst({
          where: { id: contributionId, savingsGoalId },
        });
        if (!existingContribution) {
          throw createRepositoryError('CONTRIBUTION_NOT_FOUND', 'Contribution not found.');
        }

        await tx.savingsContribution.delete({ where: { id: contributionId } });

        const updatedGoal = await tx.savingsGoal.findUnique({
          where: { id: savingsGoalId },
          include: {
            contributions: {
              select: { id: true, amount: true, contributionDate: true },
              orderBy: [{ contributionDate: 'asc' }, { createdAt: 'asc' }],
            },
          },
        });

        return { goal: updatedGoal };
      });
    },
  };
}
