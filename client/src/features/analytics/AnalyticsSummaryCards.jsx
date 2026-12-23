import { ArrowDownRight, ArrowUpRight, Minus, TrendingUp } from 'lucide-react';
import { SummaryMetricCard } from '@/components/common/SummaryMetricCard';
import { computePeriodDelta, formatCurrency } from './analytics.formatters';

export function AnalyticsSummaryCards({ analytics }) {
  const {
    period,
    currency,
    totalExpense,
    averageDailyExpense,
    highestCategory,
    previousPeriodTotal,
    categories,
    series,
  } = analytics;

  const delta = computePeriodDelta(totalExpense, previousPeriodTotal);
  const totalTransactions = categories.reduce((sum, item) => sum + item.transactionCount, 0);
  const periodNoun = period === 'weekly' ? 'week' : 'month';

  return (
    <section
      aria-label="Expense summary metrics"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      <SummaryMetricCard
        label="Total Expenses"
        value={formatCurrency(totalExpense, currency)}
        footer={
          delta ? (
            <div className="flex flex-wrap items-center gap-1.5 type-body-sm">
              {delta.direction === 'up' ? (
                <span className="inline-flex items-center gap-1 rounded-sm bg-danger-container px-1.5 py-0.5 font-medium text-danger">
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  <span>+{delta.percentLabel}</span>
                </span>
              ) : delta.direction === 'down' ? (
                <span className="inline-flex items-center gap-1 rounded-sm bg-success-container px-1.5 py-0.5 font-medium text-success">
                  <ArrowDownRight className="size-3.5" aria-hidden="true" />
                  <span>-{delta.percentLabel}</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-sm bg-surface-raised px-1.5 py-0.5 font-medium text-on-surface-secondary">
                  <Minus className="size-3.5" aria-hidden="true" />
                  <span>No change</span>
                </span>
              )}
              <span className="text-on-surface-secondary">
                vs last {periodNoun} ({formatCurrency(previousPeriodTotal, currency)})
              </span>
            </div>
          ) : null
        }
      />

      <SummaryMetricCard
        label="Average Daily Expense"
        value={formatCurrency(averageDailyExpense, currency)}
        footer={
          <p className="type-body-sm text-on-surface-secondary">
            Averaged across {series.length} {series.length === 1 ? 'day' : 'days'} in this{' '}
            {periodNoun}
          </p>
        }
      />

      <SummaryMetricCard
        label="Highest Spending Category"
        value={highestCategory ? highestCategory.categoryName : 'None'}
        valueClassName={
          highestCategory ? 'truncate type-metric-md' : 'type-metric-md text-on-surface-muted'
        }
        footer={
          <p className="type-body-sm text-on-surface-secondary tabular-nums">
            {highestCategory
              ? `${formatCurrency(highestCategory.total, currency)} (${highestCategory.percentage}% of total)`
              : 'No expenses recorded'}
          </p>
        }
      />

      <SummaryMetricCard
        label="Activity Volume"
        icon={TrendingUp}
        iconContainerClassName="bg-surface-raised text-primary"
        value={totalTransactions}
        footer={
          <p className="type-body-sm text-on-surface-secondary">
            {totalTransactions === 1 ? 'Expense' : 'Expenses'} across {categories.length}{' '}
            {categories.length === 1 ? 'category' : 'categories'}
          </p>
        }
      />
    </section>
  );
}
