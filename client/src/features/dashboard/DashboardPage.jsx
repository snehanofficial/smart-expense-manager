import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Loader2, Plus } from 'lucide-react';
import { DatePicker } from '@/components/common/DatePicker';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { InlineAlert } from '@/components/common/InlineAlert';
import { LoadingState } from '@/components/common/LoadingState';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { PeriodNavigator } from '@/components/common/PeriodNavigator';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getDefaultMonthKey, shiftMonthKey } from '@/features/analytics/analytics.formatters';
import { dateOnlyToLocalDate, dateToDateOnly } from '@/lib/format';
import { useOffline } from '@/offline/OfflineProvider';
import { DashboardBudgetSection } from './DashboardBudgetSection';
import { DashboardCategoryChart } from './DashboardCategoryChart';
import { DashboardNotificationsSection } from './DashboardNotificationsSection';
import { DashboardOpportunitiesSection } from './DashboardOpportunitiesSection';
import { DashboardOutlookSection } from '@/features/foresight/DashboardOutlookSection';
import { DashboardRecentTransactions } from './DashboardRecentTransactions';
import { DashboardSavingsGoalsSection } from './DashboardSavingsGoalsSection';
import { DashboardSummaryCards } from './DashboardSummaryCards';
import { useDashboardSummary } from './useDashboardSummary';

export function DashboardPage() {
  const [month, setMonth] = useState(() => getDefaultMonthKey());
  const { syncMeta } = useOffline();
  const { data, isPending, isFetching, isError, error, refetch } = useDashboardSummary({ month });

  const isEmptyAccount =
    data &&
    data.incomeTotal === '0.00' &&
    data.expenseTotal === '0.00' &&
    data.recentTransactions.length === 0;

  return (
    <PageContainer className="flex flex-col gap-6">
      <PageHeader
        className="mb-0"
        title="Dashboard"
        description="Monthly overview of your income, expenses, balance, savings, and budget health."
        actions={
          <div className="flex flex-wrap items-center gap-3">
            {isFetching && !isPending ? (
              <StatusBadge variant="info" label="Updating…" icon={Loader2} />
            ) : null}
            <PeriodNavigator
              ariaLabel="Select dashboard month"
              previousLabel="Previous month"
              nextLabel="Next month"
              onPrevious={() => setMonth((current) => shiftMonthKey(current, -1))}
              onNext={() => setMonth((current) => shiftMonthKey(current, 1))}
            >
              <DatePicker
                mode="month"
                value={dateOnlyToLocalDate(`${month}-01`)}
                onChange={(date) => {
                  const key = dateToDateOnly(date).slice(0, 7);
                  if (key) setMonth(key);
                }}
                ariaLabel="Select month"
                className="h-9 min-w-[152px] justify-center border-0 bg-transparent px-2 text-on-surface hover:bg-surface-hover focus-visible:outline-offset-[-2px]"
              />
            </PeriodNavigator>

            <div className="flex items-center gap-2">
              <Button asChild>
                <Link to="/expenses">
                  <Plus className="size-4" aria-hidden="true" />
                  Add expense
                </Link>
              </Button>
              <Button asChild variant="outline">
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
        <div className="flex flex-wrap items-center gap-2 type-body-sm text-on-surface-secondary">
          <Badge
            variant="default"
            className="gap-1.5 border-border-default bg-surface text-on-surface"
          >
            <Calendar className="size-3.5 text-primary" aria-hidden="true" />
            <span className="tabular-nums">
              {data.range.from} to {data.range.to}
            </span>
          </Badge>
          <Badge variant="default" className="bg-surface-sunken text-on-surface-muted">
            Currency: {data.currency}
          </Badge>
          <Badge variant="default" className="bg-surface-sunken text-on-surface-muted">
            Timezone: {data.timezone}
          </Badge>
          {data._localSource && syncMeta?.historyFrom && syncMeta?.historyTo ? (
            <Badge variant="default" className="bg-surface-sunken text-on-surface-muted">
              Local cache: {syncMeta.historyFrom} to {syncMeta.historyTo}
            </Badge>
          ) : null}
        </div>
      ) : null}

      {data?.degradedModules && data.degradedModules.length > 0 ? (
        <InlineAlert
          variant="warning"
          message={`Some secondary sections (${data.degradedModules.join(', ')}) are temporarily unavailable. Core income, expense, balance, and savings figures remain accurate.`}
        />
      ) : null}

      {isPending ? <LoadingState label="Loading dashboard summary…" /> : null}

      {isError && !data ? (
        <ErrorState
          title="Unable to load dashboard"
          description={error?.message || 'Your saved data has not been changed. Try again.'}
          onRetry={() => refetch()}
        />
      ) : null}

      {!isPending && data ? (
        <div
          className={`flex flex-col gap-6 transition-opacity duration-150 ${isFetching ? 'opacity-80' : 'opacity-100'}`}
          aria-busy={isFetching || undefined}
        >
          <DashboardSummaryCards summary={data} />

          {isEmptyAccount ? (
            <EmptyState
              title="No transactions recorded for this month"
              description="Record your first expense or income, or configure a monthly budget to track your spending health."
              action={
                <>
                  <Button asChild size="sm" variant="secondary">
                    <Link to="/expenses">Add expense</Link>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <Link to="/income">Add income</Link>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <Link to="/budgets">Set budget</Link>
                  </Button>
                </>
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

          <DashboardSavingsGoalsSection savingsGoals={data.savingsGoals} currency={data.currency} />

          <DashboardOutlookSection currency={data.currency} />

          <DashboardOpportunitiesSection month={month} currency={data.currency} />
        </div>
      ) : null}
    </PageContainer>
  );
}
