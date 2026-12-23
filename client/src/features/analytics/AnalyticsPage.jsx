import { useState } from 'react';
import { Calendar, Loader2 } from 'lucide-react';
import { DatePicker } from '@/components/common/DatePicker';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingState } from '@/components/common/LoadingState';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { PeriodNavigator } from '@/components/common/PeriodNavigator';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { dateOnlyToLocalDate, dateToDateOnly } from '@/lib/format';
import { useOffline } from '@/offline/OfflineProvider';
import { AnalyticsCharts } from './AnalyticsCharts';
import { AnalyticsSummaryCards } from './AnalyticsSummaryCards';
import { CategoryBreakdownTable } from './CategoryBreakdownTable';
import {
  getDefaultMonthKey,
  getDefaultWeekStart,
  shiftMonthKey,
  shiftWeekStart,
} from './analytics.formatters';
import { useExpenseAnalytics } from './useExpenseAnalytics';

export function AnalyticsPage() {
  const [period, setPeriod] = useState('monthly');
  const [month, setMonth] = useState(() => getDefaultMonthKey());
  const [weekStart, setWeekStart] = useState(() => getDefaultWeekStart());
  const { syncMeta } = useOffline();

  const { data, isPending, isFetching, isError, error, refetch } = useExpenseAnalytics({
    period,
    month,
    weekStart,
  });

  function handleStepPeriod(delta) {
    if (period === 'monthly') {
      setMonth((current) => shiftMonthKey(current, delta));
    } else {
      setWeekStart((current) => shiftWeekStart(current, delta));
    }
  }

  return (
    <PageContainer className="flex flex-col gap-6">
      <PageHeader
        className="mb-0"
        title="Analytics"
        description="Weekly and monthly spending trends with category breakdowns."
        actions={
          <div className="flex flex-wrap items-center gap-3">
            {isFetching && !isPending ? (
              <StatusBadge variant="info" label="Updating…" icon={Loader2} />
            ) : null}
            <Tabs value={period} onValueChange={setPeriod}>
              <TabsList>
                <TabsTrigger value="weekly">Weekly</TabsTrigger>
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
              </TabsList>
            </Tabs>

            <PeriodNavigator
              ariaLabel={period === 'weekly' ? 'Select week' : 'Select month'}
              previousLabel={period === 'weekly' ? 'Previous week' : 'Previous month'}
              nextLabel={period === 'weekly' ? 'Next week' : 'Next month'}
              onPrevious={() => handleStepPeriod(-1)}
              onNext={() => handleStepPeriod(1)}
            >
              {period === 'monthly' ? (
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
              ) : (
                <DatePicker
                  mode="date"
                  value={dateOnlyToLocalDate(weekStart)}
                  onChange={(date) => {
                    const value = dateToDateOnly(date);
                    if (value) setWeekStart(value);
                  }}
                  ariaLabel="Select week date"
                  className="h-9 min-w-[152px] justify-center border-0 bg-transparent px-2 text-on-surface hover:bg-surface-hover focus-visible:outline-offset-[-2px]"
                />
              )}
            </PeriodNavigator>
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
          {data._localSource && syncMeta?.historyFrom && syncMeta?.historyTo ? (
            <Badge
              variant="default"
              className="border-border-subtle bg-surface-sunken text-on-surface-muted"
            >
              Local cache: {syncMeta.historyFrom} to {syncMeta.historyTo}
            </Badge>
          ) : null}
        </div>
      ) : null}

      {isPending ? <LoadingState label="Loading expense analytics…" /> : null}

      {isError && !data ? (
        <ErrorState
          title="Unable to load expense analytics"
          description={error?.message || 'Your saved data has not been changed. Try again.'}
          onRetry={() => refetch()}
        />
      ) : null}

      {!isPending && data ? (
        data.categories.length === 0 && data.totalExpense === '0.00' ? (
          <div
            className={`flex flex-col gap-6 transition-opacity duration-150 ${isFetching ? 'opacity-80' : 'opacity-100'}`}
            aria-busy={isFetching || undefined}
          >
            <AnalyticsSummaryCards analytics={data} />
            <EmptyState
              title="No expenses for this period"
              description={`No expenses were recorded between ${data.range.from} and ${data.range.to}. Switch to another ${period === 'weekly' ? 'week' : 'month'} or record an expense to see category breakdowns and spending trends.`}
              action={
                <Button
                  type="button"
                  variant="secondary"
                  className="min-h-11"
                  onClick={() => setPeriod(period === 'monthly' ? 'weekly' : 'monthly')}
                >
                  Switch to {period === 'monthly' ? 'Weekly' : 'Monthly'} view
                </Button>
              }
            />
          </div>
        ) : (
          <div
            className={`flex flex-col gap-6 transition-opacity duration-150 ${isFetching ? 'opacity-80' : 'opacity-100'}`}
            aria-busy={isFetching || undefined}
          >
            <AnalyticsSummaryCards analytics={data} />
            <AnalyticsCharts analytics={data} />
            <CategoryBreakdownTable
              categories={data.categories}
              totalExpense={data.totalExpense}
              currency={data.currency}
            />
          </div>
        )
      ) : null}
    </PageContainer>
  );
}
