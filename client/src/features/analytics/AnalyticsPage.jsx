import { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingState } from '@/components/common/LoadingState';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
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

  const { data, isLoading, isError, error, refetch } = useExpenseAnalytics({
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
    <PageContainer className="space-y-6">
      <PageHeader
        title="Analytics"
        description="Weekly and monthly spending trends with category breakdowns."
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <Tabs value={period} onValueChange={setPeriod}>
              <TabsList className="h-11 bg-surface-raised">
                <TabsTrigger value="weekly" className="min-h-9 px-4">
                  Weekly
                </TabsTrigger>
                <TabsTrigger value="monthly" className="min-h-9 px-4">
                  Monthly
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="size-11"
                aria-label={period === 'weekly' ? 'Previous week' : 'Previous month'}
                onClick={() => handleStepPeriod(-1)}
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </Button>

              {period === 'monthly' ? (
                <div className="flex items-center gap-2">
                  <Label htmlFor="analytics-month-picker" className="sr-only">
                    Select month
                  </Label>
                  <Input
                    id="analytics-month-picker"
                    type="month"
                    value={month}
                    onChange={(event) => {
                      if (event.target.value) setMonth(event.target.value);
                    }}
                    className="h-11 w-[165px] bg-surface text-on-surface"
                  />
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Label htmlFor="analytics-week-picker" className="sr-only">
                    Select week date
                  </Label>
                  <Input
                    id="analytics-week-picker"
                    type="date"
                    value={weekStart}
                    onChange={(event) => {
                      if (event.target.value) setWeekStart(event.target.value);
                    }}
                    className="h-11 w-[165px] bg-surface text-on-surface"
                  />
                </div>
              )}

              <Button
                type="button"
                variant="outline"
                size="icon"
                className="size-11"
                aria-label={period === 'weekly' ? 'Next week' : 'Next month'}
                onClick={() => handleStepPeriod(1)}
              >
                <ChevronRight className="size-4" aria-hidden="true" />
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

      {isLoading ? <LoadingState label="Loading expense analytics…" /> : null}

      {isError ? (
        <ErrorState
          title="Unable to load expense analytics"
          description={error?.message || 'Your saved data has not been changed. Try again.'}
          onRetry={() => refetch()}
        />
      ) : null}

      {!isLoading && !isError && data ? (
        data.categories.length === 0 && data.totalExpense === '0.00' ? (
          <>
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
          </>
        ) : (
          <div className="space-y-6">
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
