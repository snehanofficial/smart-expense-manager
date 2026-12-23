import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Plus, Target } from 'lucide-react';
import { toast } from 'sonner';
import {
  ACTIVE_SAVINGS_GOAL_STATUSES,
  SAVINGS_GOAL_CATEGORY_VALUES,
  SAVINGS_GOAL_STATUSES,
  SAVINGS_GOAL_STATUS_VALUES,
} from '@smart-expense-manager/contracts';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { FilterChip } from '@/components/common/FilterChip';
import { LoadingState } from '@/components/common/LoadingState';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { Pagination } from '@/components/common/Pagination';
import { SectionHeading } from '@/components/common/SectionHeading';
import { StatusBadge } from '@/components/common/StatusBadge';
import { SummaryMetricCard } from '@/components/common/SummaryMetricCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useSession } from '@/lib/auth-client';
import { formatDateOnly, formatMoneyString } from '@/lib/format';
import { SavingsGoalDialog } from './SavingsGoalDialog';
import {
  formatDaysRemainingLabel,
  getGoalCategoryLabel,
  getGoalStatusMeta,
} from './savings-goals-utils';
import { useCreateSavingsGoal, useSavingsGoals } from './use-savings-goals';

const ACTIVE_STATUS_SET = new Set(ACTIVE_SAVINGS_GOAL_STATUSES);
const GOALS_PAGE_SIZE = 20;

function GoalOverviewCard({ goal, currency }) {
  const statusMeta = getGoalStatusMeta(goal.status);
  const progressValue = Math.min(100, Math.max(0, Number(goal.progressPercent) || 0));

  return (
    <Card className="flex flex-col justify-between gap-4 p-5 transition-colors hover:border-border-default">
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate type-headline-sm text-on-surface">{goal.name}</h3>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <Badge variant="default">{getGoalCategoryLabel(goal.category)}</Badge>
              <span className="type-body-sm text-on-surface-muted tabular-nums">
                {formatDaysRemainingLabel(goal)}
              </span>
            </div>
          </div>
          <StatusBadge variant={statusMeta.badgeVariant} label={statusMeta.label} />
        </div>

        <div className="flex flex-wrap items-baseline gap-1.5">
          <span className="type-metric-md text-on-surface tabular-nums">
            {formatMoneyString(goal.savedAmount, currency)}
          </span>
          <span className="type-data-md text-on-surface-muted tabular-nums">
            / {formatMoneyString(goal.targetAmount, currency)}
          </span>
        </div>

        <div className="space-y-2">
          <Progress
            value={progressValue}
            status={statusMeta.progressStatus}
            aria-label={`${goal.name} progress: ${goal.progressPercent}%`}
          />
          <div className="flex items-center justify-between gap-2 type-data-md">
            <span className="text-on-surface-secondary tabular-nums">
              {goal.progressPercent}% complete
            </span>
            <span className="text-on-surface-muted tabular-nums">
              {formatMoneyString(goal.remainingAmount, currency)} left
            </span>
          </div>
        </div>

        {goal.requiredMonthlyAmount && ACTIVE_STATUS_SET.has(goal.status) ? (
          <p className="type-body-sm text-on-surface-secondary tabular-nums">
            Estimated monthly need: {formatMoneyString(goal.requiredMonthlyAmount, currency)}/mo
          </p>
        ) : null}
      </div>

      <div className="flex items-center justify-between border-t border-border-subtle pt-3">
        <span className="inline-flex items-center gap-1.5 type-body-sm text-on-surface-muted tabular-nums">
          <Calendar className="size-3.5" aria-hidden="true" />
          Target {formatDateOnly(goal.targetDate)}
        </span>
        <Link
          to={`/savings-goals/${goal.id}`}
          className="inline-flex items-center gap-1 type-label-md text-primary underline-offset-4 hover:underline"
        >
          View details
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}

export function SavingsGoalsPage() {
  const { data: session } = useSession();
  const currency = session?.user?.currency ?? 'INR';

  const listTopRef = useRef(null);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const [createOpen, setCreateOpen] = useState(false);

  const goalsQuery = useSavingsGoals({
    status: statusFilter,
    category: categoryFilter,
    page,
    limit: GOALS_PAGE_SIZE,
  });
  const createMutation = useCreateSavingsGoal();

  const items = goalsQuery.data?.items ?? [];
  const meta = goalsQuery.data?.meta ?? {
    page: 1,
    limit: GOALS_PAGE_SIZE,
    total: 0,
    totalPages: 0,
  };
  const summary = goalsQuery.data?.summary ?? {
    activeCount: 0,
    completedCount: 0,
    totalCount: 0,
    combinedTargetAmount: '0.00',
    combinedSavedAmount: '0.00',
    overallProgressPercent: '0.00',
    upcomingTargets: [],
  };

  const activeGoals = items.filter((goal) => ACTIVE_STATUS_SET.has(goal.status));
  const completedGoals = items.filter((goal) => goal.status === SAVINGS_GOAL_STATUSES.COMPLETED);
  const inactiveGoals = items.filter(
    (goal) =>
      goal.status === SAVINGS_GOAL_STATUSES.PAUSED ||
      goal.status === SAVINGS_GOAL_STATUSES.CANCELLED
  );

  async function handleCreateGoal(payload) {
    await createMutation.mutateAsync(payload);
    toast.success('Savings goal created.');
    setCreateOpen(false);
  }

  const hasFilters = statusFilter !== 'ALL' || categoryFilter !== 'ALL';

  return (
    <PageContainer className="flex flex-col gap-6">
      <PageHeader
        className="mb-0"
        title="Savings Goals"
        description="Plan personal targets, record allocated contributions, and review calendar-based savings estimates."
        actions={
          <Button type="button" onClick={() => setCreateOpen(true)}>
            <Plus className="size-4" aria-hidden="true" />
            <span>Create goal</span>
          </Button>
        }
      />

      {goalsQuery.isPending ? <LoadingState label="Loading savings goals…" /> : null}

      {goalsQuery.isError && !goalsQuery.data ? (
        <ErrorState
          title="Unable to load savings goals"
          description={
            goalsQuery.error?.message || 'Your saved data has not been changed. Try again.'
          }
          onRetry={() => goalsQuery.refetch()}
        />
      ) : null}

      {!goalsQuery.isPending && goalsQuery.data ? (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <SummaryMetricCard
              label="Active goals"
              value={String(summary.activeCount)}
              hint={`${summary.completedCount} completed`}
            />
            <SummaryMetricCard
              label="Combined target"
              value={formatMoneyString(summary.combinedTargetAmount, currency)}
              hint="Across active goals"
            />
            <SummaryMetricCard
              label="Combined saved"
              value={formatMoneyString(summary.combinedSavedAmount, currency)}
              hint="Derived from contributions"
            />
            <SummaryMetricCard
              label="Overall progress"
              value={`${summary.overallProgressPercent}%`}
              hint="Active goals completion"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <FilterChip
                selected={statusFilter === 'ALL'}
                onClick={() => {
                  setStatusFilter('ALL');
                  setPage(1);
                }}
              >
                All statuses
              </FilterChip>
              {SAVINGS_GOAL_STATUS_VALUES.map((status) => (
                <FilterChip
                  key={status}
                  selected={statusFilter === status}
                  onClick={() => {
                    setStatusFilter(status);
                    setPage(1);
                  }}
                >
                  {getGoalStatusMeta(status).label}
                </FilterChip>
              ))}
            </div>

            <div className="w-full sm:w-[190px]">
              <Select
                value={categoryFilter}
                onValueChange={(nextCategory) => {
                  setCategoryFilter(nextCategory);
                  setPage(1);
                }}
              >
                <SelectTrigger aria-label="Filter by category">
                  <SelectValue placeholder="All categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All categories</SelectItem>
                  {SAVINGS_GOAL_CATEGORY_VALUES.map((category) => (
                    <SelectItem key={category} value={category}>
                      {getGoalCategoryLabel(category)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {items.length === 0 ? (
            <EmptyState
              icon={Target}
              title={hasFilters ? 'No savings goals match these filters' : 'No savings goals yet'}
              description={
                hasFilters
                  ? 'Clear your status or category filters to view all savings goals.'
                  : 'Create your first goal to calculate how much to save daily, weekly, or monthly.'
              }
              action={
                hasFilters ? (
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      setStatusFilter('ALL');
                      setCategoryFilter('ALL');
                      setPage(1);
                    }}
                  >
                    Clear filters
                  </Button>
                ) : (
                  <Button type="button" variant="secondary" onClick={() => setCreateOpen(true)}>
                    <Plus className="size-4" aria-hidden="true" />
                    <span>Create your first goal</span>
                  </Button>
                )
              }
            />
          ) : (
            <div ref={listTopRef} className="flex scroll-mt-20 flex-col gap-8">
              {activeGoals.length > 0 ? (
                <section className="flex flex-col gap-4" aria-label="Active savings goals">
                  <SectionHeading
                    title="Active goals"
                    description={`${activeGoals.length} ${activeGoals.length === 1 ? 'goal' : 'goals'} currently tracked`}
                  />
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {activeGoals.map((goal) => (
                      <GoalOverviewCard key={goal.id} goal={goal} currency={currency} />
                    ))}
                  </div>
                </section>
              ) : null}

              {summary.upcomingTargets && summary.upcomingTargets.length > 0 ? (
                <section className="flex flex-col gap-3" aria-label="Upcoming target dates">
                  <SectionHeading
                    title="Upcoming target dates"
                    description="Active goals ordered by nearest target date."
                  />
                  <Card>
                    <CardContent className="divide-y divide-border-subtle p-0">
                      {summary.upcomingTargets.map((goal) => (
                        <Link
                          key={goal.id}
                          to={`/savings-goals/${goal.id}`}
                          className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-surface-hover"
                        >
                          <div className="min-w-0">
                            <p className="truncate type-body-md font-medium text-on-surface">
                              {goal.name}
                            </p>
                            <p className="type-body-sm text-on-surface-muted tabular-nums">
                              {formatDateOnly(goal.targetDate)} · {formatDaysRemainingLabel(goal)}
                            </p>
                          </div>
                          <div className="text-right tabular-nums">
                            <p className="type-data-md font-semibold text-on-surface">
                              {formatMoneyString(goal.remainingAmount, currency)} left
                            </p>
                            <p className="type-body-sm text-on-surface-muted">
                              {goal.progressPercent}% complete
                            </p>
                          </div>
                        </Link>
                      ))}
                    </CardContent>
                  </Card>
                </section>
              ) : null}

              {completedGoals.length > 0 ? (
                <section className="flex flex-col gap-4" aria-label="Completed savings goals">
                  <SectionHeading
                    title="Completed goals"
                    description="Reached targets with preserved contribution history."
                  />
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {completedGoals.map((goal) => (
                      <GoalOverviewCard key={goal.id} goal={goal} currency={currency} />
                    ))}
                  </div>
                </section>
              ) : null}

              {inactiveGoals.length > 0 ? (
                <section className="flex flex-col gap-4" aria-label="Paused and cancelled goals">
                  <SectionHeading
                    title="Paused & cancelled goals"
                    description="Excluded from active savings target totals."
                  />
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {inactiveGoals.map((goal) => (
                      <GoalOverviewCard key={goal.id} goal={goal} currency={currency} />
                    ))}
                  </div>
                </section>
              ) : null}
              {meta.totalPages > 1 ? (
                <Pagination
                  page={meta.page}
                  totalPages={meta.totalPages}
                  loading={goalsQuery.isFetching}
                  scrollTargetRef={listTopRef}
                  onPageChange={setPage}
                />
              ) : null}
            </div>
          )}
        </>
      ) : null}

      <SavingsGoalDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        currency={currency}
        isSubmitting={createMutation.isPending}
        onSubmit={handleCreateGoal}
      />
    </PageContainer>
  );
}
