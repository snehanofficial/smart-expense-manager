import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Calendar, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingState } from '@/components/common/LoadingState';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getDefaultMonthKey, shiftMonthKey } from '@/features/analytics/analytics.formatters';
import { DashboardBudgetSection } from './DashboardBudgetSection';
import { DashboardCategoryChart } from './DashboardCategoryChart';
import { DashboardNotificationsSection } from './DashboardNotificationsSection';
import { DashboardRecentTransactions } from './DashboardRecentTransactions';
import { DashboardSummaryCards } from './DashboardSummaryCards';
import { useDashboardSummary } from './useDashboardSummary';

export function DashboardPage() {
  const [month, setMonth] = useState(() => getDefaultMonthKey());
  const { data, isLoading, isError, error, refetch } = useDashboardSummary({ month });

  const isEmptyAccount =
    data &&
    data.incomeTotal === '0.00' &&
    data.expenseTotal === '0.00' &&
    data.recentTransactions.length === 0;

  return (
    <PageContainer className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Monthly overview of your income, expenses, balance, savings, and budget health."
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="size-11"
                aria-label="Previous month"
                onClick={() => setMonth((current) => shiftMonthKey(current, -1))}
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </Button>

              <div className="flex items-center gap-2">
                <Label htmlFor="dashboard-month-picker" className="sr-only">
                  Select month
                </Label>
                <Input
                  id="dashboard-month-picker"
                  type="month"
                  value={month}
                  onChange={(event) => {
                    if (event.target.value) setMonth(event.target.value);
                  }}
                  className="h-11 w-[165px] bg-surface text-on-surface"
                />
              </div>

              <Button
                type="button"
                variant="outline"
                size="icon"
                className="size-11"
                aria-label="Next month"
                onClick={() => setMonth((current) => shiftMonthKey(current, 1))}
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Button asChild className="min-h-11 gap-1.5">
                <Link to="/expenses">
                  <Plus className="size-4" aria-hidden="true" />
                  Add expense
                </Link>
              </Button>
              <Button asChild variant="outline" className="min-h-11 gap-1.5">
                <Link to="/income">
                  <Plus className="size-4" aria-hidden="true" />
                  Add income
                </Link>
              </Button>
            </div>
          </div>
        }
      />

      {data ? (
        <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-secondary">
          <Badge
            variant="default"
            className="gap-1.5 border-border-default bg-surface text-on-surface"
          >
            <Calendar className="size-3.5 text-primary" aria-hidden="true" />
            <span className="tabular-nums">
              {data.range.from} to {data.range.to}
            </span>
          </Badge>
          <Badge
            variant="default"
            className="border-border-subtle bg-surface-sunken text-on-surface-muted"
          >
            Currency: {data.currency}
          </Badge>
          <Badge
            variant="default"
            className="border-border-subtle bg-surface-sunken text-on-surface-muted"
          >
            Timezone: {data.timezone}
          </Badge>
        </div>
      ) : null}

      {data?.degradedModules && data.degradedModules.length > 0 ? (
        <div
          role="status"
          className="flex items-center gap-3 rounded-md border border-warning/40 bg-warning-container px-4 py-3 text-xs text-warning"
        >
          <AlertTriangle className="size-4 shrink-0" aria-hidden="true" />
          <span>
            Some secondary sections ({data.degradedModules.join(', ')}) are temporarily unavailable.
            Core income, expense, balance, and savings figures remain accurate.
          </span>
        </div>
      ) : null}

      {isLoading ? <LoadingState label="Loading dashboard summary…" /> : null}

      {isError ? (
        <ErrorState
          title="Unable to load dashboard"
          description={error?.message || 'Your saved data has not been changed. Try again.'}
          onRetry={() => refetch()}
        />
      ) : null}

      {!isLoading && !isError && data ? (
        <>
          <DashboardSummaryCards summary={data} />

          {isEmptyAccount ? (
            <EmptyState
              title="No transactions recorded for this month"
              description="Record your first expense or income, or configure a monthly budget to track your spending health."
              action={
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <Button asChild size="sm" className="min-h-10">
                    <Link to="/expenses">Add expense</Link>
                  </Button>
                  <Button asChild size="sm" variant="outline" className="min-h-10">
                    <Link to="/income">Add income</Link>
                  </Button>
                  <Button asChild size="sm" variant="outline" className="min-h-10">
                    <Link to="/budgets">Set budget</Link>
                  </Button>
                </div>
              }
            />
          ) : null}

          <div className="grid gap-6 lg:grid-cols-12">
            <DashboardBudgetSection budget={data.budget} currency={data.currency} />
            <DashboardCategoryChart categories={data.categoryBreakdown} currency={data.currency} />
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <DashboardRecentTransactions
              transactions={data.recentTransactions}
              currency={data.currency}
            />
            <DashboardNotificationsSection notifications={data.notifications} />
          </div>
        </>
      ) : null}
    </PageContainer>
  );
}
