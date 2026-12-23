import { ArrowDownRight, ArrowUpRight, Minus, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
      <Card className="border-border-subtle bg-surface">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-medium uppercase tracking-wider text-on-surface-muted">
            Total Expenses
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="tabular-nums text-[28px] font-medium leading-[1.15] tracking-[-0.03em] text-on-surface">
            {formatCurrency(totalExpense, currency)}
          </p>
          {delta ? (
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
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
          ) : null}
        </CardContent>
      </Card>

      <Card className="border-border-subtle bg-surface">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-medium uppercase tracking-wider text-on-surface-muted">
            Average Daily Expense
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="tabular-nums text-[28px] font-medium leading-[1.15] tracking-[-0.03em] text-on-surface">
            {formatCurrency(averageDailyExpense, currency)}
          </p>
          <p className="text-xs text-on-surface-secondary">
            Averaged across {series.length} {series.length === 1 ? 'day' : 'days'} in this{' '}
            {periodNoun}
          </p>
        </CardContent>
      </Card>

      <Card className="border-border-subtle bg-surface">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-medium uppercase tracking-wider text-on-surface-muted">
            Highest Spending Category
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {highestCategory ? (
            <>
              <p className="truncate text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-on-surface">
                {highestCategory.categoryName}
              </p>
              <p className="tabular-nums text-xs text-on-surface-secondary">
                {formatCurrency(highestCategory.total, currency)} ({highestCategory.percentage}% of
                total)
              </p>
            </>
          ) : (
            <>
              <p className="text-[22px] font-medium leading-[1.2] text-on-surface-muted">None</p>
              <p className="text-xs text-on-surface-secondary">No expenses recorded</p>
            </>
          )}
        </CardContent>
      </Card>

      <Card className="border-border-subtle bg-surface">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-medium uppercase tracking-wider text-on-surface-muted">
            Activity Volume
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="size-5 text-primary" aria-hidden="true" />
            <p className="tabular-nums text-[28px] font-medium leading-[1.15] tracking-[-0.03em] text-on-surface">
              {totalTransactions}
            </p>
          </div>
          <p className="text-xs text-on-surface-secondary">
            {totalTransactions === 1 ? 'Expense' : 'Expenses'} across {categories.length}{' '}
            {categories.length === 1 ? 'category' : 'categories'}
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
