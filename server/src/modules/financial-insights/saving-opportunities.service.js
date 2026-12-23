import {
  ACTIVE_SAVINGS_GOAL_STATUSES,
  DEFAULT_CURRENCY,
  DEFAULT_TIMEZONE,
  ERROR_CODES,
  NOTIFICATION_SCOPES,
  NOTIFICATION_TYPES,
  SAVING_OPPORTUNITY_CONFIDENCE,
  SAVING_OPPORTUNITY_GROUPS,
  SAVING_OPPORTUNITY_STATUSES,
} from '@smart-expense-manager/contracts';
import { AppError } from '../../utils/app-error.js';
import { getCurrentPeriodInTimezone, resolveMonthlyRange } from '../../utils/dates.js';
import { formatPaiseToMoney, parseMoneyToPaise } from '../../utils/money.js';
import {
  evaluateOpportunityTracking,
  formatDisplayAmount,
  generateSavingOpportunities,
} from './saving-opportunities.engine.js';

function shiftMonthKey(monthKey, deltaMonths) {
  const [year, month] = monthKey.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1 + deltaMonths, 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
}

function getMonthProgress(monthKey, timezone = DEFAULT_TIMEZONE, now = new Date()) {
  const resolved = resolveMonthlyRange(monthKey, timezone, now);
  const totalDays = resolved.days.length;
  const { dateOnly: todayDateOnly, monthKey: currentMonthKey } = getCurrentPeriodInTimezone(
    timezone,
    now
  );

  if (monthKey < currentMonthKey) {
    return { isCompletePeriod: true, elapsedDays: totalDays, totalDays };
  }
  if (monthKey > currentMonthKey) {
    return { isCompletePeriod: false, elapsedDays: 1, totalDays };
  }

  const elapsed = Math.min(totalDays, Math.max(1, Number(todayDateOnly.slice(8, 10))));
  return {
    isCompletePeriod: elapsed >= totalDays,
    elapsedDays: elapsed,
    totalDays,
  };
}

function mapRepositoryError(err) {
  if (!err || !err.kind) return err;
  if (err.kind === 'NOT_FOUND') {
    return new AppError(404, ERROR_CODES.NOT_FOUND, err.message);
  }
  if (err.kind === 'FORBIDDEN') {
    return new AppError(403, ERROR_CODES.FORBIDDEN, err.message);
  }
  return err;
}

function serializePersistedRecord(row) {
  return {
    id: row.id,
    opportunityKey: row.opportunityKey,
    periodMonth: row.periodMonth,
    type: row.type,
    group: row.group,
    categoryId: row.categoryId ?? null,
    savingsGoalId: row.savingsGoalId ?? null,
    title: row.title,
    status: row.status,
    feedback: row.feedback ?? null,
    baselineAmount: formatPaiseToMoney(parseMoneyToPaise(row.baselineAmount)),
    targetAmount: formatPaiseToMoney(parseMoneyToPaise(row.targetAmount)),
    estimatedMonthlySavings: formatPaiseToMoney(parseMoneyToPaise(row.estimatedMonthlySavings)),
    achievedSavings:
      row.achievedSavings !== null && row.achievedSavings !== undefined
        ? formatPaiseToMoney(parseMoneyToPaise(row.achievedSavings))
        : null,
    acceptedAt: row.acceptedAt ? row.acceptedAt.toISOString() : null,
    dismissedAt: row.dismissedAt ? row.dismissedAt.toISOString() : null,
    achievedAt: row.achievedAt ? row.achievedAt.toISOString() : null,
  };
}

export function createSavingOpportunitiesService({
  repository,
  budgetSnapshotReader = null,
  savingsGoalsService = null,
  notificationRepo = null,
  emailDeliveryService = null,
}) {
  if (!repository) {
    throw new Error('createSavingOpportunitiesService requires a repository implementation.');
  }

  async function emitNotificationsSafe(records, emailPayloadsByKey = new Map()) {
    if (!notificationRepo || records.length === 0) return;
    let createdCount = 0;
    try {
      createdCount = await notificationRepo.createManyIgnoreDuplicates(records);
    } catch {
      return;
    }

    if (
      createdCount > 0 &&
      emailDeliveryService &&
      typeof notificationRepo.findByDedupeKeys === 'function'
    ) {
      try {
        const keys = records.map((r) => r.dedupeKey);
        const persisted = await notificationRepo.findByDedupeKeys(keys);
        const entries = persisted.map((row) => ({
          notificationId: row.id,
          userId: row.userId,
          type: row.type,
          dedupeKey: row.dedupeKey,
          payload: emailPayloadsByKey.get(row.dedupeKey) ?? {},
        }));
        await emailDeliveryService.enqueueForNotifications(entries);
      } catch {
        // Email delivery enqueue failure must never break insights API responses.
      }
    }
  }

  return {
    async getSavingOpportunities({
      userId,
      currency = DEFAULT_CURRENCY,
      timezone = DEFAULT_TIMEZONE,
      month,
      now = new Date(),
    }) {
      const effectiveTimezone = timezone || DEFAULT_TIMEZONE;
      const effectiveCurrency = currency || DEFAULT_CURRENCY;
      const resolved = resolveMonthlyRange(month, effectiveTimezone, now);
      const prevMonthKey = shiftMonthKey(resolved.month, -1);
      const prev2MonthKey = shiftMonthKey(resolved.month, -2);
      const prevRange = resolveMonthlyRange(prevMonthKey, effectiveTimezone, now);
      const prev2Range = resolveMonthlyRange(prev2MonthKey, effectiveTimezone, now);

      const [
        currentExpenses,
        previousMonthExpenses,
        twoMonthsAgoExpenses,
        currentIncomeTotalPaise,
        previousIncomeTotalPaise,
        budgetSnapshot,
        goalsResult,
      ] = await Promise.all([
        repository.listExpensesForRange({ userId, from: resolved.from, to: resolved.to }),
        repository.listExpensesForRange({ userId, from: prevRange.from, to: prevRange.to }),
        repository.listExpensesForRange({ userId, from: prev2Range.from, to: prev2Range.to }),
        repository.getIncomeTotalForRange({ userId, from: resolved.from, to: resolved.to }),
        repository.getIncomeTotalForRange({ userId, from: prevRange.from, to: prevRange.to }),
        budgetSnapshotReader
          ? budgetSnapshotReader
              .getBudgetSnapshotForMonth({ userId, month: resolved.month })
              .catch(() => null)
          : Promise.resolve(null),
        savingsGoalsService
          ? savingsGoalsService
              .listGoals({ userId, currency: effectiveCurrency, timezone: effectiveTimezone, now })
              .catch(() => null)
          : Promise.resolve(null),
      ]);

      const activeSavingsGoals = (goalsResult?.items ?? []).filter((goal) =>
        ACTIVE_SAVINGS_GOAL_STATUSES.includes(goal.status)
      );

      const generated = generateSavingOpportunities({
        month: resolved.month,
        currency: effectiveCurrency,
        currentExpenses,
        previousMonthExpenses,
        twoMonthsAgoExpenses,
        currentIncomeTotalPaise,
        previousIncomeTotalPaise,
        budgetSnapshot,
        activeSavingsGoals,
      });

      const persistedMap = await repository.syncOpportunities({
        userId,
        opportunities: generated,
      });

      const notificationsToEmit = [];
      const emailPayloadsByKey = new Map();

      const opportunities = generated.map((opp) => {
        const persisted = persistedMap.get(opp.opportunityKey);
        const status = persisted?.status ?? SAVING_OPPORTUNITY_STATUSES.SUGGESTED;
        const feedback = persisted?.feedback ?? null;

        // Emit deduplicated notification only for high-impact, high-confidence opportunities
        if (
          status === SAVING_OPPORTUNITY_STATUSES.SUGGESTED &&
          opp.group === SAVING_OPPORTUNITY_GROUPS.HIGH_IMPACT &&
          opp.confidence === SAVING_OPPORTUNITY_CONFIDENCE.HIGH &&
          opp.includedInTotal
        ) {
          const dedupeKey = `opp:${userId}:${opp.opportunityKey}:high-impact`;
          const monthlyDisplay = formatDisplayAmount(
            parseMoneyToPaise(opp.estimatedMonthlySavings),
            effectiveCurrency
          );
          const message = `New high-impact saving opportunity: "${opp.title}" could save approximately ${monthlyDisplay}/month.`;
          notificationsToEmit.push({
            userId,
            type: NOTIFICATION_TYPES.SAVING_OPPORTUNITY_HIGH_IMPACT,
            scope: NOTIFICATION_SCOPES.SAVING_OPPORTUNITY,
            budgetPeriod: resolved.month,
            categoryId: opp.categoryId,
            savingsGoalId: opp.relatedSavingsGoal?.id ?? null,
            dedupeKey,
            message: message.slice(0, 500),
          });
          emailPayloadsByKey.set(dedupeKey, {
            scope: NOTIFICATION_SCOPES.SAVING_OPPORTUNITY,
            title: opp.title,
            categoryName: opp.categoryName,
            estimatedMonthlySavings: opp.estimatedMonthlySavings,
            estimatedAnnualSavings: opp.estimatedAnnualSavings,
            currency: effectiveCurrency,
            message,
          });
        }

        return {
          id: persisted.id,
          opportunityKey: opp.opportunityKey,
          type: opp.type,
          group: opp.group,
          title: opp.title,
          explanation: opp.explanation,
          suggestedAction: opp.suggestedAction,
          whyThisRecommendation: opp.whyThisRecommendation,
          categoryId: opp.categoryId,
          categoryName: opp.categoryName,
          period: opp.period,
          currentSpending: opp.currentSpending,
          targetSpending: opp.targetSpending,
          suggestedReductionAmount: opp.suggestedReductionAmount,
          suggestedReductionPercent: opp.suggestedReductionPercent,
          estimatedMonthlySavings: opp.estimatedMonthlySavings,
          estimatedAnnualSavings: opp.estimatedAnnualSavings,
          includedInTotal: opp.includedInTotal,
          overlapReason: opp.overlapReason,
          calculationMethodology: opp.calculationMethodology,
          confidence: opp.confidence,
          confidenceLabel: opp.confidenceLabel,
          evidenceSummary: opp.evidenceSummary,
          transactionCount: opp.transactionCount,
          previousMonthSpending: opp.previousMonthSpending,
          monthOverMonthChangePercent: opp.monthOverMonthChangePercent,
          sampleTransactions: opp.sampleTransactions,
          relatedSavingsGoal: opp.relatedSavingsGoal,
          status,
          feedback,
          tracking: null,
          acceptedAt: persisted?.acceptedAt ? persisted.acceptedAt.toISOString() : null,
          dismissedAt: persisted?.dismissedAt ? persisted.dismissedAt.toISOString() : null,
          achievedAt: persisted?.achievedAt ? persisted.achievedAt.toISOString() : null,
        };
      });

      // Evaluate tracking for previously accepted opportunities whose baseline month is before requested month.
      const acceptedRecords = await repository.listAcceptedByUser({ userId });
      const progress = getMonthProgress(resolved.month, effectiveTimezone, now);
      const trackedProgress = [];

      for (const accepted of acceptedRecords) {
        if (accepted.periodMonth >= resolved.month || !accepted.categoryId) {
          continue;
        }
        const actualPaise = currentExpenses
          .filter((tx) => tx.categoryId === accepted.categoryId)
          .reduce((sum, tx) => sum + tx.amountPaise, 0n);

        const evaluation = evaluateOpportunityTracking({
          baselineMonth: accepted.periodMonth,
          comparisonMonth: resolved.month,
          baselineAmountPaise: parseMoneyToPaise(accepted.baselineAmount),
          targetAmountPaise: parseMoneyToPaise(accepted.targetAmount),
          actualSpendingPaise: actualPaise,
          elapsedDays: progress.elapsedDays,
          totalDays: progress.totalDays,
          isCompletePeriod: progress.isCompletePeriod,
          currency: effectiveCurrency,
        });

        if (evaluation.shouldMarkAchieved) {
          const achievedSavings = formatPaiseToMoney(evaluation.observedReductionPaise);
          await repository
            .updateOpportunity({
              id: accepted.id,
              userId,
              data: {
                status: SAVING_OPPORTUNITY_STATUSES.ACHIEVED,
                achievedSavings,
                achievedAt: now,
              },
            })
            .catch(() => {});

          const dedupeKey = `opp:${userId}:${accepted.opportunityKey}:achieved:${resolved.month}`;
          const savedDisplay = formatDisplayAmount(
            evaluation.observedReductionPaise,
            effectiveCurrency
          );
          const message = `Savings achieved! You reduced spending by ${savedDisplay} for "${accepted.title}" compared to your ${accepted.periodMonth} baseline.`;
          notificationsToEmit.push({
            userId,
            type: NOTIFICATION_TYPES.SAVING_OPPORTUNITY_ACHIEVED,
            scope: NOTIFICATION_SCOPES.SAVING_OPPORTUNITY,
            budgetPeriod: resolved.month,
            categoryId: accepted.categoryId,
            savingsGoalId: accepted.savingsGoalId ?? null,
            dedupeKey,
            message: message.slice(0, 500),
          });
          emailPayloadsByKey.set(dedupeKey, {
            scope: NOTIFICATION_SCOPES.SAVING_OPPORTUNITY,
            title: accepted.title,
            achievedSavings,
            currency: effectiveCurrency,
            message,
          });
        }

        trackedProgress.push({
          id: accepted.id,
          title: accepted.title,
          baselineMonth: accepted.periodMonth,
          status: evaluation.shouldMarkAchieved
            ? SAVING_OPPORTUNITY_STATUSES.ACHIEVED
            : SAVING_OPPORTUNITY_STATUSES.ACCEPTED,
          tracking: evaluation.tracking,
        });
      }

      if (notificationsToEmit.length > 0) {
        await emitNotificationsSafe(notificationsToEmit, emailPayloadsByKey);
      }

      // Compute non-overlapping summary totals excluding dismissed items.
      const visibleActive = opportunities.filter(
        (opp) => opp.status !== SAVING_OPPORTUNITY_STATUSES.DISMISSED
      );
      const totalMonthlyPaise = visibleActive
        .filter((opp) => opp.includedInTotal)
        .reduce((sum, opp) => sum + parseMoneyToPaise(opp.estimatedMonthlySavings), 0n);
      const totalAnnualPaise = totalMonthlyPaise * 12n;

      const totalExpensePaise = currentExpenses.reduce((sum, tx) => sum + tx.amountPaise, 0n);
      const savingsGoalOpportunitiesCount = visibleActive.filter(
        (opp) => opp.relatedSavingsGoal !== null
      ).length;

      return {
        period: resolved.month,
        range: {
          from: resolved.from,
          to: resolved.to,
        },
        currency: effectiveCurrency,
        timezone: effectiveTimezone,
        isCompleteMonth: progress.isCompletePeriod,
        summary: {
          totalEstimatedMonthlySavings: formatPaiseToMoney(totalMonthlyPaise),
          totalEstimatedAnnualSavings: formatPaiseToMoney(totalAnnualPaise),
          opportunityCount: visibleActive.length,
          dismissedCount: opportunities.length - visibleActive.length,
          savingsGoalOpportunitiesCount,
        },
        metrics: {
          currentMonthExpenseTotal: formatPaiseToMoney(totalExpensePaise),
          currentMonthIncomeTotal: formatPaiseToMoney(currentIncomeTotalPaise),
          previousMonthIncomeTotal: formatPaiseToMoney(previousIncomeTotalPaise),
          transactionCount: currentExpenses.length,
          hasSufficientHistory: currentExpenses.length >= 3,
          budgetConfigured:
            budgetSnapshot?.overallLimit !== null && budgetSnapshot?.overallLimit !== undefined,
          activeSavingsGoalsCount: activeSavingsGoals.length,
        },
        opportunities,
        trackedProgress,
      };
    },

    async updateSavingOpportunity({ userId, id, payload, now = new Date() }) {
      const updateData = {};

      if (payload.status !== undefined) {
        updateData.status = payload.status;
        if (payload.status === SAVING_OPPORTUNITY_STATUSES.ACCEPTED) {
          updateData.acceptedAt = now;
          updateData.dismissedAt = null;
        } else if (payload.status === SAVING_OPPORTUNITY_STATUSES.DISMISSED) {
          updateData.dismissedAt = now;
        } else if (payload.status === SAVING_OPPORTUNITY_STATUSES.SUGGESTED) {
          updateData.acceptedAt = null;
          updateData.dismissedAt = null;
        }
      }

      if (payload.feedback !== undefined) {
        updateData.feedback = payload.feedback;
      }

      try {
        const updated = await repository.updateOpportunity({ id, userId, data: updateData });
        return serializePersistedRecord(updated);
      } catch (err) {
        throw mapRepositoryError(err);
      }
    },
  };
}
