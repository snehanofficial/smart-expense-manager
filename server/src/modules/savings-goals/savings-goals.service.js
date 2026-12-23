import {
  DEFAULT_CURRENCY,
  DEFAULT_TIMEZONE,
  ERROR_CODES,
  NOTIFICATION_SCOPES,
  NOTIFICATION_TYPES,
  PAGINATION_DEFAULTS,
  SAVINGS_GOAL_STATUSES,
} from '@smart-expense-manager/contracts';
import { AppError } from '../../utils/app-error.js';
import { formatDateOnlyUtc } from '../../utils/dates.js';
import { formatPaiseToMoney, parseMoneyToPaise } from '../../utils/money.js';
import {
  computeActiveGoalsAggregate,
  computeGoalMetrics,
  evaluateReachedMilestones,
  isUpcomingTarget,
} from './savings-goals.calc.js';

function mapRepositoryError(err) {
  if (!err || !err.kind) {
    return err;
  }
  switch (err.kind) {
    case 'NOT_FOUND':
    case 'CONTRIBUTION_NOT_FOUND':
      return new AppError(404, ERROR_CODES.NOT_FOUND, err.message);
    case 'FORBIDDEN':
      return new AppError(403, ERROR_CODES.FORBIDDEN, err.message);
    case 'TARGET_BELOW_SAVED':
      return new AppError(400, ERROR_CODES.VALIDATION_ERROR, err.message, [
        { field: 'targetAmount', message: err.message },
      ]);
    case 'INVALID_DATE_RANGE':
      return new AppError(400, ERROR_CODES.VALIDATION_ERROR, err.message, [
        { field: 'targetDate', message: err.message },
      ]);
    case 'OVER_CONTRIBUTION':
      return new AppError(400, ERROR_CODES.VALIDATION_ERROR, err.message, [
        { field: 'amount', message: err.message },
      ]);
    case 'GOAL_CANCELLED':
      return new AppError(409, ERROR_CODES.CONFLICT, err.message);
    default:
      return err;
  }
}

function serializeContribution(record) {
  return {
    id: record.id,
    savingsGoalId: record.savingsGoalId,
    amount: formatPaiseToMoney(parseMoneyToPaise(record.amount)),
    contributionDate:
      record.contributionDate instanceof Date
        ? formatDateOnlyUtc(record.contributionDate)
        : String(record.contributionDate).slice(0, 10),
    note: record.note ?? '',
    createdAt:
      record.createdAt instanceof Date ? record.createdAt.toISOString() : String(record.createdAt),
    updatedAt:
      record.updatedAt instanceof Date ? record.updatedAt.toISOString() : String(record.updatedAt),
  };
}

function serializeGoal(
  record,
  { currency = DEFAULT_CURRENCY, timezone = DEFAULT_TIMEZONE, now = new Date() } = {}
) {
  const metrics = computeGoalMetrics({
    targetAmount: record.targetAmount,
    startDate: record.startDate,
    targetDate: record.targetDate,
    persistedStatus: record.status,
    contributions: record.contributions ?? [],
    currency,
    timezone,
    now,
  });

  return {
    id: record.id,
    userId: record.userId,
    name: record.name,
    description: record.description ?? '',
    category: record.category,
    targetAmount: metrics.targetAmount,
    startDate: metrics.startDate,
    targetDate: metrics.targetDate,
    status: metrics.status,
    savedAmount: metrics.savedAmount,
    remainingAmount: metrics.remainingAmount,
    progressPercent: metrics.progressPercent,
    daysRemaining: metrics.daysRemaining,
    isOverdue: metrics.isOverdue,
    requiredDailyAmount: metrics.requiredDailyAmount,
    requiredWeeklyAmount: metrics.requiredWeeklyAmount,
    requiredMonthlyAmount: metrics.requiredMonthlyAmount,
    contributionCount: metrics.contributionCount,
    insights: metrics.insights,
    createdAt:
      record.createdAt instanceof Date ? record.createdAt.toISOString() : String(record.createdAt),
    updatedAt:
      record.updatedAt instanceof Date ? record.updatedAt.toISOString() : String(record.updatedAt),
    internalMetrics: metrics,
  };
}

function stripInternalMetrics(goalViewModel) {
  const { internalMetrics: _unused, ...publicGoal } = goalViewModel;
  void _unused;
  return publicGoal;
}

function buildGoalNotification({
  userId,
  savingsGoalId,
  type,
  dedupeKey,
  message,
  budgetPeriod = null,
}) {
  return {
    userId,
    savingsGoalId,
    categoryId: null,
    budgetPeriod,
    scope: NOTIFICATION_SCOPES.SAVINGS_GOAL,
    type,
    dedupeKey,
    message: message.slice(0, 500),
  };
}

export function createSavingsGoalsService({
  repository,
  notificationRepo = null,
  emailDeliveryService = null,
}) {
  if (!repository) {
    throw new Error('createSavingsGoalsService requires repository.');
  }

  async function emitNotificationsSafe(records, emailPayloadsByDedupeKey = new Map()) {
    if (!notificationRepo || records.length === 0) {
      return;
    }
    let createdCount = 0;
    try {
      createdCount = await notificationRepo.createManyIgnoreDuplicates(records);
    } catch {
      // Notification emission must not roll back an already committed savings goal mutation.
      return;
    }

    if (
      createdCount > 0 &&
      emailDeliveryService &&
      typeof notificationRepo.findByDedupeKeys === 'function'
    ) {
      try {
        const dedupeKeys = records.map((item) => item.dedupeKey);
        const persisted = await notificationRepo.findByDedupeKeys(dedupeKeys);
        const entries = persisted.map((row) => ({
          notificationId: row.id,
          userId: row.userId,
          type: row.type,
          dedupeKey: row.dedupeKey,
          payload: emailPayloadsByDedupeKey.get(row.dedupeKey) ?? {},
        }));
        await emailDeliveryService.enqueueForNotifications(entries);
      } catch {
        // Email enqueue failure must never break savings goal mutations or in-app alerts.
      }
    }
  }

  async function emitMilestoneAndDateNotifications({
    goal,
    metrics,
    currency,
    includeMilestones = true,
  }) {
    const notifications = [];
    const emailPayloadsByDedupeKey = new Map();
    const periodMonth = metrics.todayDateOnly.slice(0, 7);

    if (includeMilestones) {
      const reached = evaluateReachedMilestones(metrics.savedPaise, metrics.targetPaise);
      for (const milestone of reached) {
        const dedupeKey = `goal:${goal.id}:milestone:${milestone.percent}`;
        const message =
          milestone.percent === 100
            ? `Congratulations! You reached 100% of your savings goal "${goal.name}" (${currency} ${metrics.targetAmount}).`
            : `Savings goal "${goal.name}" reached ${milestone.percent}% (${currency} ${metrics.savedAmount} of ${currency} ${metrics.targetAmount}).`;

        notifications.push(
          buildGoalNotification({
            userId: goal.userId,
            savingsGoalId: goal.id,
            type: milestone.type,
            dedupeKey,
            message,
            budgetPeriod: periodMonth,
          })
        );
        emailPayloadsByDedupeKey.set(dedupeKey, {
          scope: NOTIFICATION_SCOPES.SAVINGS_GOAL,
          goalId: goal.id,
          goalName: goal.name,
          percent: milestone.percent,
          targetAmount: metrics.targetAmount,
          savedAmount: metrics.savedAmount,
          remainingAmount: metrics.remainingAmount,
          targetDate: metrics.targetDate,
          currency,
          message,
        });
      }
    }

    if (
      isUpcomingTarget({
        status: metrics.status,
        todayDateOnly: metrics.todayDateOnly,
        targetDate: metrics.targetDate,
      })
    ) {
      const dedupeKey = `goal:${goal.id}:upcoming:${metrics.targetDate}`;
      const message = `Upcoming target: "${goal.name}" is due on ${metrics.targetDate} (${metrics.daysRemaining} ${metrics.daysRemaining === 1 ? 'day' : 'days'} remaining, ${currency} ${metrics.remainingAmount} left).`;
      notifications.push(
        buildGoalNotification({
          userId: goal.userId,
          savingsGoalId: goal.id,
          type: NOTIFICATION_TYPES.GOAL_UPCOMING_TARGET,
          dedupeKey,
          message,
          budgetPeriod: periodMonth,
        })
      );
      emailPayloadsByDedupeKey.set(dedupeKey, {
        scope: NOTIFICATION_SCOPES.SAVINGS_GOAL,
        goalId: goal.id,
        goalName: goal.name,
        targetAmount: metrics.targetAmount,
        savedAmount: metrics.savedAmount,
        remainingAmount: metrics.remainingAmount,
        targetDate: metrics.targetDate,
        daysRemaining: metrics.daysRemaining,
        currency,
        message,
      });
    } else if (metrics.status === SAVINGS_GOAL_STATUSES.OVERDUE) {
      const dedupeKey = `goal:${goal.id}:overdue:${metrics.targetDate}`;
      const message = `Savings goal "${goal.name}" passed its target date (${metrics.targetDate}) with ${currency} ${metrics.remainingAmount} remaining.`;
      notifications.push(
        buildGoalNotification({
          userId: goal.userId,
          savingsGoalId: goal.id,
          type: NOTIFICATION_TYPES.GOAL_OVERDUE,
          dedupeKey,
          message,
          budgetPeriod: periodMonth,
        })
      );
      emailPayloadsByDedupeKey.set(dedupeKey, {
        scope: NOTIFICATION_SCOPES.SAVINGS_GOAL,
        goalId: goal.id,
        goalName: goal.name,
        targetAmount: metrics.targetAmount,
        savedAmount: metrics.savedAmount,
        remainingAmount: metrics.remainingAmount,
        targetDate: metrics.targetDate,
        daysRemaining: metrics.daysRemaining,
        currency,
        message,
      });
    }

    await emitNotificationsSafe(notifications, emailPayloadsByDedupeKey);
  }

  async function syncPersistedStatusIfNeeded(goalRecord, derivedStatus) {
    // Only auto-sync non-user-locked statuses so PAUSED/CANCELLED are preserved.
    if (
      goalRecord.status === SAVINGS_GOAL_STATUSES.PAUSED ||
      goalRecord.status === SAVINGS_GOAL_STATUSES.CANCELLED
    ) {
      return;
    }
    if (goalRecord.status !== derivedStatus) {
      try {
        await repository.updateGoal({
          id: goalRecord.id,
          userId: goalRecord.userId,
          data: { status: derivedStatus },
        });
      } catch {
        // Non-fatal background status sync; response already contains authoritative derived status.
      }
    }
  }

  return {
    async listGoals({
      userId,
      status,
      category,
      page = PAGINATION_DEFAULTS.page,
      limit = PAGINATION_DEFAULTS.limit,
      currency = DEFAULT_CURRENCY,
      timezone = DEFAULT_TIMEZONE,
      now = new Date(),
    }) {
      const records = await repository.listByUser({ userId, category });
      const viewModels = records.map((record) =>
        serializeGoal(record, { currency, timezone, now })
      );

      // Emit date-based notifications (upcoming/overdue) idempotently when listing goals.
      await Promise.all(
        viewModels.map((vm) =>
          emitMilestoneAndDateNotifications({
            goal: vm,
            metrics: vm.internalMetrics,
            currency,
            includeMilestones: false,
          })
        )
      );

      const aggregate = computeActiveGoalsAggregate(viewModels);
      const filtered = status ? viewModels.filter((goal) => goal.status === status) : viewModels;

      const safePage = Math.max(1, Number(page) || PAGINATION_DEFAULTS.page);
      const safeLimit = Math.min(
        PAGINATION_DEFAULTS.maxLimit,
        Math.max(1, Number(limit) || PAGINATION_DEFAULTS.limit)
      );
      const total = filtered.length;
      const totalPages = total === 0 ? 0 : Math.ceil(total / safeLimit);
      const start = (safePage - 1) * safeLimit;
      const pagedItems = filtered.slice(start, start + safeLimit).map(stripInternalMetrics);

      const upcomingTargets = aggregate.activeGoals
        .filter((goal) => goal.status !== SAVINGS_GOAL_STATUSES.OVERDUE)
        .toSorted((a, b) => a.targetDate.localeCompare(b.targetDate))
        .slice(0, 5)
        .map(stripInternalMetrics);

      const summary = {
        activeCount: aggregate.activeCount,
        completedCount: aggregate.completedCount,
        totalCount: aggregate.totalCount,
        combinedTargetAmount: aggregate.combinedTargetAmount,
        combinedSavedAmount: aggregate.combinedSavedAmount,
        combinedRemainingAmount: aggregate.combinedRemainingAmount,
        overallProgressPercent: aggregate.overallProgressPercent,
        upcomingTargets,
      };

      return {
        items: pagedItems,
        summary,
        meta: {
          page: safePage,
          limit: safeLimit,
          total,
          totalPages,
          summary,
        },
      };
    },

    async getGoalById({
      userId,
      goalId,
      currency = DEFAULT_CURRENCY,
      timezone = DEFAULT_TIMEZONE,
      now = new Date(),
    }) {
      const record = await repository.findByIdWithContributions(goalId);
      if (!record) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Savings goal not found.');
      }
      if (record.userId !== userId) {
        throw new AppError(
          403,
          ERROR_CODES.FORBIDDEN,
          'You do not have permission to access this savings goal.'
        );
      }

      const vm = serializeGoal(record, { currency, timezone, now });
      await emitMilestoneAndDateNotifications({
        goal: vm,
        metrics: vm.internalMetrics,
        currency,
        includeMilestones: false,
      });

      return stripInternalMetrics(vm);
    },

    async createGoal({
      userId,
      payload,
      currency = DEFAULT_CURRENCY,
      timezone = DEFAULT_TIMEZONE,
      now = new Date(),
    }) {
      try {
        const { goal, initialContribution } = await repository.createGoalWithOptionalContribution({
          userId,
          name: payload.name,
          description: payload.description ?? '',
          category: payload.category,
          targetAmount: formatPaiseToMoney(parseMoneyToPaise(payload.targetAmount)),
          startDate: payload.startDate,
          targetDate: payload.targetDate,
          initialSavedAmount: payload.initialSavedAmount,
        });

        const vm = serializeGoal(goal, { currency, timezone, now });
        const periodMonth = vm.internalMetrics.todayDateOnly.slice(0, 7);

        const creationNotifications = [
          buildGoalNotification({
            userId,
            savingsGoalId: goal.id,
            type: NOTIFICATION_TYPES.GOAL_CREATED,
            dedupeKey: `goal:${goal.id}:created`,
            message: `Created savings goal "${goal.name}" with a target of ${currency} ${vm.targetAmount} by ${vm.targetDate}.`,
            budgetPeriod: periodMonth,
          }),
        ];

        if (initialContribution) {
          const initialAmount = formatPaiseToMoney(parseMoneyToPaise(initialContribution.amount));
          creationNotifications.push(
            buildGoalNotification({
              userId,
              savingsGoalId: goal.id,
              type: NOTIFICATION_TYPES.GOAL_CONTRIBUTION_RECORDED,
              dedupeKey: `goal:${goal.id}:contribution:${initialContribution.id}`,
              message: `Recorded initial contribution of ${currency} ${initialAmount} to "${goal.name}".`,
              budgetPeriod: periodMonth,
            })
          );
        }

        await emitNotificationsSafe(creationNotifications);
        await emitMilestoneAndDateNotifications({
          goal: vm,
          metrics: vm.internalMetrics,
          currency,
          includeMilestones: Boolean(initialContribution),
        });

        return stripInternalMetrics(vm);
      } catch (err) {
        throw mapRepositoryError(err);
      }
    },

    async updateGoal({
      userId,
      goalId,
      payload,
      currency = DEFAULT_CURRENCY,
      timezone = DEFAULT_TIMEZONE,
      now = new Date(),
    }) {
      try {
        const updateData = {};
        if (payload.name !== undefined) updateData.name = payload.name;
        if (payload.description !== undefined) updateData.description = payload.description;
        if (payload.category !== undefined) updateData.category = payload.category;
        if (payload.targetAmount !== undefined) {
          updateData.targetAmount = formatPaiseToMoney(parseMoneyToPaise(payload.targetAmount));
        }
        if (payload.targetDate !== undefined) updateData.targetDate = payload.targetDate;

        const updated = await repository.updateGoal({
          id: goalId,
          userId,
          data: updateData,
        });

        const vm = serializeGoal(updated, { currency, timezone, now });
        await syncPersistedStatusIfNeeded(updated, vm.status);
        await emitMilestoneAndDateNotifications({
          goal: vm,
          metrics: vm.internalMetrics,
          currency,
          includeMilestones: true,
        });

        return stripInternalMetrics(vm);
      } catch (err) {
        throw mapRepositoryError(err);
      }
    },

    async updateGoalStatus({
      userId,
      goalId,
      action,
      currency = DEFAULT_CURRENCY,
      timezone = DEFAULT_TIMEZONE,
      now = new Date(),
    }) {
      const existing = await repository.findByIdWithContributions(goalId);
      if (!existing) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Savings goal not found.');
      }
      if (existing.userId !== userId) {
        throw new AppError(
          403,
          ERROR_CODES.FORBIDDEN,
          'You do not have permission to access this savings goal.'
        );
      }

      let nextStatus;
      if (action === 'pause') {
        if (existing.status === SAVINGS_GOAL_STATUSES.CANCELLED) {
          throw new AppError(409, ERROR_CODES.CONFLICT, 'Cannot pause a cancelled goal.');
        }
        const currentMetrics = computeGoalMetrics({
          targetAmount: existing.targetAmount,
          startDate: existing.startDate,
          targetDate: existing.targetDate,
          persistedStatus: existing.status,
          contributions: existing.contributions ?? [],
          currency,
          timezone,
          now,
        });
        if (currentMetrics.status === SAVINGS_GOAL_STATUSES.COMPLETED) {
          throw new AppError(409, ERROR_CODES.CONFLICT, 'Cannot pause a completed goal.');
        }
        nextStatus = SAVINGS_GOAL_STATUSES.PAUSED;
      } else if (action === 'cancel') {
        nextStatus = SAVINGS_GOAL_STATUSES.CANCELLED;
      } else {
        // resume -> recompute active status without PAUSED/CANCELLED override
        const resumedMetrics = computeGoalMetrics({
          targetAmount: existing.targetAmount,
          startDate: existing.startDate,
          targetDate: existing.targetDate,
          persistedStatus: SAVINGS_GOAL_STATUSES.NOT_STARTED,
          contributions: existing.contributions ?? [],
          currency,
          timezone,
          now,
        });
        nextStatus = resumedMetrics.status;
      }

      try {
        const updated = await repository.updateGoal({
          id: goalId,
          userId,
          data: { status: nextStatus },
        });
        const vm = serializeGoal(updated, { currency, timezone, now });
        return stripInternalMetrics(vm);
      } catch (err) {
        throw mapRepositoryError(err);
      }
    },

    async deleteGoal({ userId, goalId }) {
      try {
        await repository.deleteGoal({ id: goalId, userId });
        return { deleted: true, id: goalId };
      } catch (err) {
        throw mapRepositoryError(err);
      }
    },

    async listContributions({ userId, goalId, page = 1, limit = 20 }) {
      const goal = await repository.findByIdWithContributions(goalId);
      if (!goal) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Savings goal not found.');
      }
      if (goal.userId !== userId) {
        throw new AppError(
          403,
          ERROR_CODES.FORBIDDEN,
          'You do not have permission to access this savings goal.'
        );
      }

      const { items, total } = await repository.listContributions({
        savingsGoalId: goalId,
        page,
        limit,
      });

      const totalPages = total === 0 ? 0 : Math.ceil(total / limit);

      return {
        items: items.map(serializeContribution),
        meta: { page, limit, total, totalPages },
      };
    },

    async addContribution({
      userId,
      goalId,
      payload,
      currency = DEFAULT_CURRENCY,
      timezone = DEFAULT_TIMEZONE,
      now = new Date(),
    }) {
      try {
        const { contribution, goal } = await repository.addContribution({
          savingsGoalId: goalId,
          userId,
          amount: payload.amount,
          contributionDate: payload.contributionDate,
          note: payload.note ?? '',
        });

        const vm = serializeGoal(goal, { currency, timezone, now });
        await syncPersistedStatusIfNeeded(goal, vm.status);

        const serializedContribution = serializeContribution(contribution);
        const periodMonth = vm.internalMetrics.todayDateOnly.slice(0, 7);
        await emitNotificationsSafe([
          buildGoalNotification({
            userId,
            savingsGoalId: goal.id,
            type: NOTIFICATION_TYPES.GOAL_CONTRIBUTION_RECORDED,
            dedupeKey: `goal:${goal.id}:contribution:${contribution.id}`,
            message: `Recorded contribution of ${currency} ${serializedContribution.amount} to "${goal.name}".`,
            budgetPeriod: periodMonth,
          }),
        ]);
        await emitMilestoneAndDateNotifications({
          goal: vm,
          metrics: vm.internalMetrics,
          currency,
          includeMilestones: true,
        });

        return {
          contribution: serializedContribution,
          goal: stripInternalMetrics(vm),
        };
      } catch (err) {
        throw mapRepositoryError(err);
      }
    },

    async updateContribution({
      userId,
      goalId,
      contributionId,
      payload,
      currency = DEFAULT_CURRENCY,
      timezone = DEFAULT_TIMEZONE,
      now = new Date(),
    }) {
      try {
        const { contribution, goal } = await repository.updateContribution({
          savingsGoalId: goalId,
          contributionId,
          userId,
          data: payload,
        });

        const vm = serializeGoal(goal, { currency, timezone, now });
        await syncPersistedStatusIfNeeded(goal, vm.status);
        await emitMilestoneAndDateNotifications({
          goal: vm,
          metrics: vm.internalMetrics,
          currency,
          includeMilestones: true,
        });

        return {
          contribution: serializeContribution(contribution),
          goal: stripInternalMetrics(vm),
        };
      } catch (err) {
        throw mapRepositoryError(err);
      }
    },

    async deleteContribution({
      userId,
      goalId,
      contributionId,
      currency = DEFAULT_CURRENCY,
      timezone = DEFAULT_TIMEZONE,
      now = new Date(),
    }) {
      try {
        const { goal } = await repository.deleteContribution({
          savingsGoalId: goalId,
          contributionId,
          userId,
        });

        const vm = serializeGoal(goal, { currency, timezone, now });
        await syncPersistedStatusIfNeeded(goal, vm.status);

        return {
          deleted: true,
          id: contributionId,
          goal: stripInternalMetrics(vm),
        };
      } catch (err) {
        throw mapRepositoryError(err);
      }
    },

    async getDashboardSummary({
      userId,
      currency = DEFAULT_CURRENCY,
      timezone = DEFAULT_TIMEZONE,
      now = new Date(),
    }) {
      const { summary, items } = await this.listGoals({ userId, currency, timezone, now });
      const activePreview = items
        .filter(
          (goal) =>
            goal.status === SAVINGS_GOAL_STATUSES.NOT_STARTED ||
            goal.status === SAVINGS_GOAL_STATUSES.IN_PROGRESS ||
            goal.status === SAVINGS_GOAL_STATUSES.OVERDUE
        )
        .slice(0, 3);

      return {
        ...summary,
        goalsPreview: activePreview,
      };
    },
  };
}
