import {
  BUDGET_THRESHOLDS,
  ERROR_CODES,
  NOTIFICATION_SCOPES,
  NOTIFICATION_TYPES,
} from '@smart-expense-manager/contracts';
import { AppError } from '../../utils/app-error.js';
import { formatPaiseToMoney, parseMoneyToPaise } from '../../utils/money.js';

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
    budgetPeriod: record.budgetPeriod,
    categoryId: record.categoryId ?? null,
    categoryName: record.category?.name ?? record.categoryName ?? null,
    message: record.message,
    isRead: record.isRead,
    createdAt:
      record.createdAt instanceof Date ? record.createdAt.toISOString() : String(record.createdAt),
  };
}

export function createNotificationsService({ notificationRepo, budgetSnapshotReader }) {
  if (!notificationRepo || !budgetSnapshotReader) {
    throw new Error(
      'createNotificationsService requires notificationRepo and budgetSnapshotReader.'
    );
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
     * Evaluates overall and category budgets for each affected month, creates missing
     * threshold alerts idempotently, and removes alerts for thresholds no longer crossed.
     */
    async recalculateForFinancialChange({ userId, affectedMonths = [] }) {
      const uniqueMonths = [...new Set(affectedMonths.filter(Boolean))];
      if (uniqueMonths.length === 0) {
        return { evaluatedMonths: [], createdCount: 0, removedCount: 0 };
      }

      let createdCount = 0;
      let removedCount = 0;

      for (const month of uniqueMonths) {
        const snapshot = await budgetSnapshotReader.getBudgetSnapshotForMonth({
          userId,
          month,
        });

        const desiredAlerts = [];

        if (snapshot.overallLimit !== null) {
          const limitPaise = parseMoneyToPaise(snapshot.overallLimit);
          const spentPaise = parseMoneyToPaise(snapshot.totalSpent);
          const crossed = evaluateCrossedThresholds(spentPaise, limitPaise);

          for (const type of crossed) {
            desiredAlerts.push({
              userId,
              type,
              scope: NOTIFICATION_SCOPES.OVERALL,
              budgetPeriod: month,
              categoryId: null,
              dedupeKey: buildNotificationDedupeKey({
                userId,
                budgetPeriod: month,
                scope: NOTIFICATION_SCOPES.OVERALL,
                categoryId: null,
                type,
              }),
              message: buildNotificationMessage({
                scope: NOTIFICATION_SCOPES.OVERALL,
                categoryName: null,
                budgetPeriod: month,
                type,
                spent: formatPaiseToMoney(spentPaise),
                limit: formatPaiseToMoney(limitPaise),
                currency: snapshot.currency,
              }),
            });
          }
        }

        for (const cat of snapshot.categories ?? []) {
          const limitPaise = parseMoneyToPaise(cat.limit);
          const spentPaise = parseMoneyToPaise(cat.spent);
          const crossed = evaluateCrossedThresholds(spentPaise, limitPaise);

          for (const type of crossed) {
            desiredAlerts.push({
              userId,
              type,
              scope: NOTIFICATION_SCOPES.CATEGORY,
              budgetPeriod: month,
              categoryId: cat.categoryId,
              dedupeKey: buildNotificationDedupeKey({
                userId,
                budgetPeriod: month,
                scope: NOTIFICATION_SCOPES.CATEGORY,
                categoryId: cat.categoryId,
                type,
              }),
              message: buildNotificationMessage({
                scope: NOTIFICATION_SCOPES.CATEGORY,
                categoryName: cat.categoryName,
                budgetPeriod: month,
                type,
                spent: formatPaiseToMoney(spentPaise),
                limit: formatPaiseToMoney(limitPaise),
                currency: snapshot.currency,
              }),
            });
          }
        }

        const desiredKeys = desiredAlerts.map((item) => item.dedupeKey);

        removedCount += await notificationRepo.deleteStaleForMonth({
          userId,
          budgetPeriod: month,
          keepDedupeKeys: desiredKeys,
        });

        if (desiredAlerts.length > 0) {
          createdCount += await notificationRepo.createManyIgnoreDuplicates(desiredAlerts);
        }
      }

      return {
        evaluatedMonths: uniqueMonths,
        createdCount,
        removedCount,
      };
    },
  };
}
