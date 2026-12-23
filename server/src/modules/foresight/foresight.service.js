import {
  DEFAULT_CURRENCY,
  DEFAULT_TIMEZONE,
  ERROR_CODES,
  addDaysToDateOnly,
  analyzeFinancialRisks,
  calculateFinancialProjection,
  compareDelayedPurchases,
  simulateFinancialScenario,
} from '@smart-expense-manager/contracts';
import { AppError } from '../../utils/app-error.js';
import { formatDateOnlyUtc, getCurrentPeriodInTimezone } from '../../utils/dates.js';
import { formatPaiseToMoney, parseMoneyToPaise } from '../../utils/money.js';
import { foresightRepository as defaultRepository } from './foresight.repository.js';

function serializeDecimalOrNull(value) {
  if (value === null || value === undefined) return null;
  return formatPaiseToMoney(parseMoneyToPaise(value));
}

function serializeSettings(record) {
  return {
    currency: record?.currency ?? DEFAULT_CURRENCY,
    timezone: record?.timezone ?? DEFAULT_TIMEZONE,
    openingBalance: serializeDecimalOrNull(record?.openingBalance),
    openingBalanceDate: record?.openingBalanceDate
      ? formatDateOnlyUtc(record.openingBalanceDate)
      : null,
    minimumReserve: serializeDecimalOrNull(record?.minimumReserve),
  };
}

function serializeObligation(record) {
  return {
    id: record.id,
    userId: record.userId,
    merchant: record.merchant,
    type: record.type,
    amount: formatPaiseToMoney(parseMoneyToPaise(record.amount)),
    currency: record.currency,
    categoryId: record.categoryId ?? null,
    frequency: record.frequency,
    nextDueDate: formatDateOnlyUtc(record.nextDueDate),
    status: record.status,
    source: record.source,
    notes: record.notes ?? '',
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
  };
}

export function createForesightService({
  repository = defaultRepository,
  transactionsReadService,
  budgetsService,
}) {
  if (!transactionsReadService || !budgetsService) {
    throw new Error(
      'createForesightService requires public transactionsReadService and budgetsService.'
    );
  }

  async function buildBaselineInput({
    userId,
    currency,
    timezone,
    startDate,
    horizonDays = 30,
    historyDays = 28,
    monthlySavingsTarget = null,
    now = new Date(),
  }) {
    const effectiveTimezone = timezone || DEFAULT_TIMEZONE;
    const effectiveStartDate =
      startDate || getCurrentPeriodInTimezone(effectiveTimezone, now).dateOnly;
    const historyStart = addDaysToDateOnly(effectiveStartDate, -historyDays);
    const historyEnd = addDaysToDateOnly(effectiveStartDate, -1);
    const monthKey = effectiveStartDate.slice(0, 7);

    const [settings, obligationsRaw, txResult, budgetSnapshot] = await Promise.all([
      repository.getUserForesightSettings(userId),
      repository.listObligations(userId),
      transactionsReadService.getTransactionsForAnalytics({
        userId,
        from: historyStart,
        to: historyEnd,
      }),
      budgetsService.getBudgetSnapshot({
        userId,
        month: monthKey,
        currency: currency || DEFAULT_CURRENCY,
      }),
    ]);

    const effectiveCurrency = currency || settings?.currency || DEFAULT_CURRENCY;
    const obligations = obligationsRaw.map(serializeObligation);

    return {
      settings: serializeSettings(settings),
      obligations,
      baselineInput: {
        openingBalance: serializeDecimalOrNull(settings?.openingBalance),
        openingBalanceSource: settings?.openingBalance !== null && settings?.openingBalance !== undefined
          ? 'user_confirmed'
          : null,
        reserveAmount: serializeDecimalOrNull(settings?.minimumReserve),
        transactions: txResult.items ?? [],
        obligations,
        budgets: budgetSnapshot,
        startDate: effectiveStartDate,
        horizonDays,
        historyDays,
        currency: effectiveCurrency,
        monthlySavingsTarget,
        nowIso: now.toISOString(),
      },
    };
  }

  return {
    async getSettings({ userId }) {
      const record = await repository.getUserForesightSettings(userId);
      return serializeSettings(record);
    },

    async updateSettings({ userId, data }) {
      const updated = await repository.updateUserForesightSettings(userId, data);
      return serializeSettings(updated);
    },

    async listObligations({ userId }) {
      const records = await repository.listObligations(userId);
      return records.map(serializeObligation);
    },

    async createObligation({ userId, currency = DEFAULT_CURRENCY, data }) {
      const created = await repository.createObligation(userId, {
        ...data,
        currency,
      });
      return serializeObligation(created);
    },

    async updateObligation({ userId, id, data }) {
      const existing = await repository.findObligationByIdForUser(userId, id);
      if (!existing) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Recurring obligation not found.');
      }
      const updated = await repository.updateObligation(userId, id, data);
      return serializeObligation(updated);
    },

    async deleteObligation({ userId, id }) {
      const existing = await repository.findObligationByIdForUser(userId, id);
      if (!existing) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Recurring obligation not found.');
      }
      await repository.deleteObligation(userId, id);
      return { id, deleted: true };
    },

    async getProjection({
      userId,
      currency,
      timezone,
      startDate,
      horizonDays = 30,
      historyDays = 28,
      monthlySavingsTarget = null,
      now = new Date(),
    }) {
      const { baselineInput, settings } = await buildBaselineInput({
        userId,
        currency,
        timezone,
        startDate,
        horizonDays,
        historyDays,
        monthlySavingsTarget,
        now,
      });

      const projection = calculateFinancialProjection(baselineInput);
      return {
        ...projection,
        settings,
      };
    },

    async simulateScenario({ userId, currency, timezone, scenario, now = new Date() }) {
      const { baselineInput } = await buildBaselineInput({
        userId,
        currency,
        timezone,
        startDate: scenario.startDate,
        horizonDays: scenario.horizonDays ?? 30,
        now,
      });

      const simulation = simulateFinancialScenario({
        baselineInput,
        scenario,
        horizonDays: scenario.horizonDays ?? 30,
        nowIso: now.toISOString(),
      });

      const delayedComparisons =
        scenario.type === 'purchase'
          ? compareDelayedPurchases({
              baselineInput,
              scenario: { ...scenario, delayDays: 0 },
              delayOptions: [0, 7, 15],
              horizonDays: scenario.horizonDays ?? 30,
              nowIso: now.toISOString(),
            })
          : [];

      return {
        ...simulation,
        delayedComparisons,
      };
    },

    async getRiskRadar({
      userId,
      currency,
      timezone,
      asOfDate,
      includeDismissed = false,
      now = new Date(),
    }) {
      const effectiveTimezone = timezone || DEFAULT_TIMEZONE;
      const effectiveAsOfDate =
        asOfDate || getCurrentPeriodInTimezone(effectiveTimezone, now).dateOnly;
      const historyStart = addDaysToDateOnly(effectiveAsOfDate, -60);

      const [{ baselineInput, obligations }, txForRisk, insightStates] = await Promise.all([
        buildBaselineInput({
          userId,
          currency,
          timezone: effectiveTimezone,
          startDate: effectiveAsOfDate,
          horizonDays: 30,
          historyDays: 28,
          now,
        }),
        transactionsReadService.getTransactionsForAnalytics({
          userId,
          from: historyStart,
          to: effectiveAsOfDate,
        }),
        repository.listActiveRiskInsightStates(userId, now),
      ]);

      const projection = calculateFinancialProjection(baselineInput);
      const dismissedKeys = new Set(
        insightStates.filter((s) => s.status === 'dismissed').map((s) => s.insightKey)
      );

      const analysis = analyzeFinancialRisks({
        transactions: txForRisk.items ?? [],
        projection,
        confirmedObligations: obligations,
        dismissedKeys,
        asOfDate: effectiveAsOfDate,
        currency: baselineInput.currency,
        nowIso: now.toISOString(),
      });

      const visibleInsights = includeDismissed
        ? analysis.insights
        : analysis.insights.filter((i) => i.status !== 'dismissed');

      return {
        ...analysis,
        insights: visibleInsights,
        dismissedCount: analysis.insights.filter((i) => i.status === 'dismissed').length,
      };
    },

    async updateInsightState({ userId, insightKey, status, suppressDays = 30 }) {
      const record = await repository.upsertRiskInsightState(userId, {
        insightKey,
        status,
        suppressDays,
      });
      return {
        insightKey: record.insightKey,
        status: record.status,
        dismissedAt: record.dismissedAt ? record.dismissedAt.toISOString() : null,
        expiresAt: record.expiresAt ? record.expiresAt.toISOString() : null,
      };
    },
  };
}
