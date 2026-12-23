import { z } from 'zod';
import {
  BUDGET_THRESHOLDS,
  ERROR_CODES,
  NOTIFICATION_SCOPES,
  NOTIFICATION_TYPES,
  monthKeySchema,
  uuidSchema,
} from '@smart-expense-manager/contracts';
import { AppError } from '../../utils/app-error.js';
import { formatPaiseToMoney, parseMoneyToPaise } from '../../utils/money.js';

const recalculateInputSchema = z.object({
  userId: z.string().min(1, 'userId is required.'),
  affectedMonths: z.array(monthKeySchema).default([]),
  affectedCategoryIds: z.array(uuidSchema).optional(),
  reason: z.string().min(1).max(120).optional(),
});

/**
 * Evaluates which budget thresholds are currently crossed using exact integer paise arithmetic.
 */
export function evaluateCrossedThresholds(spentPaise, limitPaise) {
  if (limitPaise <= 0n || spentPaise <= 0n) {
    return [];
  }

  const crossed = [];
  if (spentPaise * 100n >= limitPaise * BigInt(BUDGET_THRESHOLDS.APPROACHING)) {
    crossed.push(NOTIFICATION_TYPES.BUDGET_80);
  }
  if (spentPaise * 100n >= limitPaise * BigInt(BUDGET_THRESHOLDS.NEAR_LIMIT)) {
    crossed.push(NOTIFICATION_TYPES.BUDGET_90);
  }
  if (spentPaise > limitPaise) {
    crossed.push(NOTIFICATION_TYPES.BUDGET_EXCEEDED);
  }
  return crossed;
}

export function buildNotificationDedupeKey({ userId, budgetPeriod, scope, categoryId, type }) {
  return `${userId}:${budgetPeriod}:${scope}:${categoryId ?? 'OVERALL'}:${type}`;
}

export function buildNotificationMessage({
  scope,
  categoryName,
  budgetPeriod,
  type,
  spent,
  limit,
  currency,
}) {
  const targetLabel =
    scope === NOTIFICATION_SCOPES.CATEGORY
      ? `${categoryName || 'Category'} budget`
      : 'Overall monthly budget';

  if (type === NOTIFICATION_TYPES.BUDGET_EXCEEDED) {
    return `${targetLabel} for ${budgetPeriod} exceeded (${currency} ${spent} spent of ${currency} ${limit} limit).`;
  }
  if (type === NOTIFICATION_TYPES.BUDGET_90) {
    return `${targetLabel} for ${budgetPeriod} reached 90% (${currency} ${spent} spent of ${currency} ${limit} limit).`;
  }
  return `${targetLabel} for ${budgetPeriod} reached 80% (${currency} ${spent} spent of ${currency} ${limit} limit).`;
}

function serializeNotification(record) {
  return {
    id: record.id,
    userId: record.userId,
    type: record.type,
    scope: record.scope,
    budgetPeriod: record.budgetPeriod ?? null,
    categoryId: record.categoryId ?? null,
    categoryName: record.category?.name ?? record.categoryName ?? null,
    savingsGoalId: record.savingsGoalId ?? null,
    savingsGoalName: record.savingsGoal?.name ?? record.savingsGoalName ?? null,
    message: record.message,
    isRead: record.isRead,
    createdAt:
      record.createdAt instanceof Date ? record.createdAt.toISOString() : String(record.createdAt),
  };
}

export function createNotificationsService({
  notificationRepo,
  budgetSnapshotReader,
  emailDeliveryService = null,
}) {
  if (!notificationRepo || !budgetSnapshotReader) {
    throw new Error(
      'createNotificationsService requires notificationRepo and budgetSnapshotReader.'
    );
  }

  // Per-(userId, month) in-process mutex to serialize concurrent recalculations.
  const activeLocks = new Map();

  async function withMonthLock(lockKey, task) {
    const previous = activeLocks.get(lockKey) ?? Promise.resolve();
    const current = previous.catch(() => {}).then(task);
    activeLocks.set(lockKey, current);
    try {
      return await current;
    } finally {
      if (activeLocks.get(lockKey) === current) {
        activeLocks.delete(lockKey);
      }
    }
  }

  return {
    async listNotifications({ userId, page = 1, limit = 20, unreadOnly = false }) {
      const { items, total, unreadCount } = await notificationRepo.listByUser({
        userId,
        page,
        limit,
        unreadOnly,
      });

      const totalPages = total === 0 ? 0 : Math.ceil(total / limit);

      return {
        items: items.map(serializeNotification),
        meta: {
          page,
          limit,
          total,
          totalPages,
          unreadCount,
        },
      };
    },

    async markAsRead({ userId, notificationId }) {
      const existing = await notificationRepo.findById(notificationId);
      if (!existing) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Notification not found.');
      }
      if (existing.userId !== userId) {
        throw new AppError(
          403,
          ERROR_CODES.FORBIDDEN,
          'You do not have permission to access this notification.'
        );
      }

      if (existing.isRead) {
        return serializeNotification(existing);
      }

      const updated = await notificationRepo.markReadById(notificationId);
      return serializeNotification(updated);
    },

    async markAllAsRead({ userId }) {
      const updatedCount = await notificationRepo.markAllReadByUser(userId);
      return { updatedCount };
    },

    /**
     * Authoritative budget-alert recalculation hook invoked after financial writes commit.
     * Validates input, serializes concurrent runs per (userId, month), evaluates overall
     * and category budgets, creates missing alerts idempotently, and clears stale alerts
     * when utilization drops below a threshold (re-arming for future crossings).
     */
    async recalculateForFinancialChange(rawInput) {
      const parsed = recalculateInputSchema.safeParse(rawInput);
      if (!parsed.success) {
        throw new AppError(
          400,
          ERROR_CODES.VALIDATION_ERROR,
          'Invalid recalculation input.',
          parsed.error.issues.map((issue) => ({
            field: issue.path.join('.') || 'input',
            message: issue.message,
          }))
        );
      }

      const { userId, affectedMonths } = parsed.data;
      const uniqueMonths = [...new Set(affectedMonths)];
      if (uniqueMonths.length === 0) {
        return { evaluatedMonths: [], createdCount: 0, removedCount: 0 };
      }

      let createdCount = 0;
      let removedCount = 0;

      for (const month of uniqueMonths) {
        const result = await withMonthLock(`${userId}:${month}`, async () => {
          const snapshot = await budgetSnapshotReader.getBudgetSnapshotForMonth({
            userId,
            month,
          });

          const desiredAlerts = [];
          const emailPayloadsByDedupeKey = new Map();

          if (snapshot.overallLimit !== null) {
            const limitPaise = parseMoneyToPaise(snapshot.overallLimit);
            const spentPaise = parseMoneyToPaise(snapshot.totalSpent);
            const crossed = evaluateCrossedThresholds(spentPaise, limitPaise);
            const spentFormatted = formatPaiseToMoney(spentPaise);
            const limitFormatted = formatPaiseToMoney(limitPaise);

            for (const type of crossed) {
              const dedupeKey = buildNotificationDedupeKey({
                userId,
                budgetPeriod: month,
                scope: NOTIFICATION_SCOPES.OVERALL,
                categoryId: null,
                type,
              });
              const message = buildNotificationMessage({
                scope: NOTIFICATION_SCOPES.OVERALL,
                categoryName: null,
                budgetPeriod: month,
                type,
                spent: spentFormatted,
                limit: limitFormatted,
                currency: snapshot.currency,
              });
              desiredAlerts.push({
                userId,
                type,
                scope: NOTIFICATION_SCOPES.OVERALL,
                budgetPeriod: month,
                categoryId: null,
                dedupeKey,
                message,
              });
              emailPayloadsByDedupeKey.set(dedupeKey, {
                scope: NOTIFICATION_SCOPES.OVERALL,
                categoryName: null,
                budgetPeriod: month,
                spent: spentFormatted,
                limit: limitFormatted,
                currency: snapshot.currency,
                message,
              });
            }
          }

          for (const cat of snapshot.categories ?? []) {
            const limitPaise = parseMoneyToPaise(cat.limit);
            const spentPaise = parseMoneyToPaise(cat.spent);
            const crossed = evaluateCrossedThresholds(spentPaise, limitPaise);
            const spentFormatted = formatPaiseToMoney(spentPaise);
            const limitFormatted = formatPaiseToMoney(limitPaise);

            for (const type of crossed) {
              const dedupeKey = buildNotificationDedupeKey({
                userId,
                budgetPeriod: month,
                scope: NOTIFICATION_SCOPES.CATEGORY,
                categoryId: cat.categoryId,
                type,
              });
              const message = buildNotificationMessage({
                scope: NOTIFICATION_SCOPES.CATEGORY,
                categoryName: cat.categoryName,
                budgetPeriod: month,
                type,
                spent: spentFormatted,
                limit: limitFormatted,
                currency: snapshot.currency,
              });
              desiredAlerts.push({
                userId,
                type,
                scope: NOTIFICATION_SCOPES.CATEGORY,
                budgetPeriod: month,
                categoryId: cat.categoryId,
                dedupeKey,
                message,
              });
              emailPayloadsByDedupeKey.set(dedupeKey, {
                scope: NOTIFICATION_SCOPES.CATEGORY,
                categoryName: cat.categoryName,
                budgetPeriod: month,
                spent: spentFormatted,
                limit: limitFormatted,
                currency: snapshot.currency,
                message,
              });
            }
          }

          const desiredKeys = desiredAlerts.map((item) => item.dedupeKey);

          const removed = await notificationRepo.deleteStaleForMonth({
            userId,
            budgetPeriod: month,
            keepDedupeKeys: desiredKeys,
          });

          const created =
            desiredAlerts.length > 0
              ? await notificationRepo.createManyIgnoreDuplicates(desiredAlerts)
              : 0;

          if (
            created > 0 &&
            emailDeliveryService &&
            typeof notificationRepo.findByDedupeKeys === 'function'
          ) {
            try {
              const persisted = await notificationRepo.findByDedupeKeys(desiredKeys);
              const entries = persisted.map((row) => ({
                notificationId: row.id,
                userId: row.userId,
                type: row.type,
                dedupeKey: row.dedupeKey,
                payload: emailPayloadsByDedupeKey.get(row.dedupeKey) ?? {},
              }));
              await emailDeliveryService.enqueueForNotifications(entries);
            } catch {
              // Email enqueue failure must never break budget notification creation.
            }
          }

          return { created, removed };
        });

        createdCount += result.created;
        removedCount += result.removed;
      }

      return {
        evaluatedMonths: uniqueMonths,
        createdCount,
        removedCount,
      };
    },
  };
}
