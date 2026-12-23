import { useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Ban, Calendar, Pause, Pencil, Play, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { SAVINGS_GOAL_STATUSES } from '@smart-expense-manager/contracts';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { InlineAlert } from '@/components/common/InlineAlert';
import { LoadingState } from '@/components/common/LoadingState';
import { PageContainer } from '@/components/common/PageContainer';
import { Pagination } from '@/components/common/Pagination';
import { StatusBadge } from '@/components/common/StatusBadge';
import { SummaryMetricCard } from '@/components/common/SummaryMetricCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useSession } from '@/lib/auth-client';
import { formatDateOnly, formatMoneyString } from '@/lib/format';
import { ContributionDialog } from './ContributionDialog';
import { SavingsGoalDialog } from './SavingsGoalDialog';
import {
  formatDaysRemainingLabel,
  getGoalCategoryLabel,
  getGoalStatusMeta,
} from './savings-goals-utils';
import {
  useAddSavingsContribution,
  useDeleteSavingsContribution,
  useDeleteSavingsGoal,
  useSavingsContributions,
  useSavingsGoal,
  useUpdateSavingsContribution,
  useUpdateSavingsGoal,
  useUpdateSavingsGoalStatus,
} from './use-savings-goals';

export function SavingsGoalDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: session } = useSession();
  const currency = session?.user?.currency ?? 'INR';

  const contributionsTopRef = useRef(null);
  const [contribPage, setContribPage] = useState(1);
  const [editGoalOpen, setEditGoalOpen] = useState(false);
  const [deleteGoalOpen, setDeleteGoalOpen] = useState(false);
  const [cancelGoalOpen, setCancelGoalOpen] = useState(false);
  const [contribDialogOpen, setContribDialogOpen] = useState(false);
  const [editingContribution, setEditingContribution] = useState(null);
  const [deletingContribution, setDeletingContribution] = useState(null);

  const goalQuery = useSavingsGoal(id);
  const contributionsQuery = useSavingsContributions({
    goalId: id,
    page: contribPage,
    limit: 10,
  });

  const updateGoalMutation = useUpdateSavingsGoal();
  const updateStatusMutation = useUpdateSavingsGoalStatus();
  const deleteGoalMutation = useDeleteSavingsGoal();
  const addContributionMutation = useAddSavingsContribution();
  const updateContributionMutation = useUpdateSavingsContribution();
  const deleteContributionMutation = useDeleteSavingsContribution();

  const goal = goalQuery.data;
  const contributions = contributionsQuery.data?.items ?? [];
  const contribMeta = contributionsQuery.data?.meta ?? {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  };

  async function handleUpdateGoal(payload) {
    await updateGoalMutation.mutateAsync({ id, payload });
    toast.success('Savings goal updated.');
    setEditGoalOpen(false);
  }

  async function handleStatusAction(action) {
    try {
      await updateStatusMutation.mutateAsync({ id, action });
      if (action === 'pause') toast.success('Goal paused.');
      if (action === 'resume') toast.success('Goal resumed.');
      if (action === 'cancel') {
        toast.success('Goal cancelled.');
        setCancelGoalOpen(false);
      }
    } catch (error) {
      toast.error(error?.message || 'Unable to update goal status.');
    }
  }

  async function handleDeleteGoal() {
    try {
      await deleteGoalMutation.mutateAsync(id);
      toast.success('Savings goal deleted.');
      navigate('/savings-goals');
    } catch (error) {
      toast.error(error?.message || 'Unable to delete goal.');
    }
  }

  async function handleSaveContribution(payload) {
    if (editingContribution) {
      await updateContributionMutation.mutateAsync({
        goalId: id,
        contributionId: editingContribution.id,
        payload,
      });
      toast.success('Contribution updated.');
      setEditingContribution(null);
      setContribDialogOpen(false);
    } else {
      await addContributionMutation.mutateAsync({ goalId: id, payload });
      toast.success('Contribution recorded.');
      setContribDialogOpen(false);
      setContribPage(1);
    }
  }

  async function handleDeleteContribution() {
    if (!deletingContribution) return;
    try {
      await deleteContributionMutation.mutateAsync({
        goalId: id,
        contributionId: deletingContribution.id,
      });
      toast.success('Contribution deleted.');
      setDeletingContribution(null);
    } catch (error) {
      toast.error(error?.message || 'Unable to delete contribution.');
    }
  }

  if (goalQuery.isLoading) {
    return (
      <PageContainer>
        <LoadingState label="Loading savings goal…" />
      </PageContainer>
    );
  }

  if (goalQuery.isError || !goal) {
    return (
      <PageContainer>
        <ErrorState
          title="Unable to load savings goal"
          description={goalQuery.error?.message || 'This goal could not be found.'}
          onRetry={() => goalQuery.refetch()}
        />
      </PageContainer>
    );
  }

  const statusMeta = getGoalStatusMeta(goal.status);
  const progressValue = Math.min(100, Math.max(0, Number(goal.progressPercent) || 0));
  const canAddContribution =
    goal.status !== SAVINGS_GOAL_STATUSES.CANCELLED &&
    goal.status !== SAVINGS_GOAL_STATUSES.COMPLETED;
  const canPause =
    goal.status !== SAVINGS_GOAL_STATUSES.PAUSED &&
    goal.status !== SAVINGS_GOAL_STATUSES.CANCELLED &&
    goal.status !== SAVINGS_GOAL_STATUSES.COMPLETED;
  const canResume =
    goal.status === SAVINGS_GOAL_STATUSES.PAUSED || goal.status === SAVINGS_GOAL_STATUSES.CANCELLED;
  const canCancel = goal.status !== SAVINGS_GOAL_STATUSES.CANCELLED;

  return (
    <PageContainer className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <Link
          to="/savings-goals"
          className="inline-flex w-fit items-center gap-1.5 type-body-sm text-on-surface-secondary hover:text-on-surface"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Savings Goals
        </Link>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="type-display-sm text-on-surface">{goal.name}</h1>
              <StatusBadge variant={statusMeta.badgeVariant} label={statusMeta.label} />
              <Badge variant="default">{getGoalCategoryLabel(goal.category)}</Badge>
            </div>
            {goal.description ? (
              <p className="max-w-2xl type-body-md text-on-surface-secondary">{goal.description}</p>
            ) : null}
            <p className="inline-flex items-center gap-2 type-body-sm text-on-surface-muted tabular-nums">
              <Calendar className="size-3.5" aria-hidden="true" />
              <span>
                {formatDateOnly(goal.startDate)} to {formatDateOnly(goal.targetDate)} ·{' '}
                {formatDaysRemainingLabel(goal)}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {canAddContribution ? (
              <Button
                type="button"
                onClick={() => {
                  setEditingContribution(null);
                  setContribDialogOpen(true);
                }}
              >
                <Plus className="size-4" aria-hidden="true" />
                <span>Add contribution</span>
              </Button>
            ) : null}

            <Button type="button" variant="outline" onClick={() => setEditGoalOpen(true)}>
              <Pencil className="size-4" aria-hidden="true" />
              <span>Edit</span>
            </Button>

            {canPause ? (
              <Button
                type="button"
                variant="outline"
                disabled={updateStatusMutation.isPending}
                onClick={() => handleStatusAction('pause')}
              >
                <Pause className="size-4" aria-hidden="true" />
                <span>Pause</span>
              </Button>
            ) : null}

            {canResume ? (
              <Button
                type="button"
                variant="outline"
                disabled={updateStatusMutation.isPending}
                onClick={() => handleStatusAction('resume')}
              >
                <Play className="size-4" aria-hidden="true" />
                <span>Resume</span>
              </Button>
            ) : null}

            {canCancel ? (
              <Button type="button" variant="outline" onClick={() => setCancelGoalOpen(true)}>
                <Ban className="size-4" aria-hidden="true" />
                <span>Cancel</span>
              </Button>
            ) : null}

            <Button type="button" variant="destructive" onClick={() => setDeleteGoalOpen(true)}>
              <Trash2 className="size-4" aria-hidden="true" />
              <span>Delete</span>
            </Button>
          </div>
        </div>
      </div>

      <Card>
        <CardContent className="flex flex-col gap-4 p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="type-label-sm text-on-surface-muted">Saved so far</p>
              <p className="mt-1 type-metric-lg text-on-surface tabular-nums">
                {formatMoneyString(goal.savedAmount, currency)}{' '}
                <span className="type-body-md font-normal text-on-surface-secondary">
                  of {formatMoneyString(goal.targetAmount, currency)}
                </span>
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="type-label-sm text-on-surface-muted">Remaining</p>
              <p className="mt-1 type-metric-md text-on-surface tabular-nums">
                {formatMoneyString(goal.remainingAmount, currency)}
              </p>
            </div>
          </div>

          <Progress
            value={progressValue}
            status={statusMeta.progressStatus}
            aria-label={`${goal.name} progress: ${goal.progressPercent}%`}
          />

          <div className="flex flex-wrap items-center justify-between gap-2 type-body-sm text-on-surface-secondary tabular-nums">
            <span>{goal.progressPercent}% completed</span>
            <span>
              {goal.contributionCount}{' '}
              {goal.contributionCount === 1 ? 'contribution' : 'contributions'} recorded
            </span>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryMetricCard
          label="Required daily (est.)"
          value={
            goal.requiredDailyAmount !== null
              ? formatMoneyString(goal.requiredDailyAmount, currency)
              : '—'
          }
          hint="Calendar-based estimate"
        />
        <SummaryMetricCard
          label="Required weekly (est.)"
          value={
            goal.requiredWeeklyAmount !== null
              ? formatMoneyString(goal.requiredWeeklyAmount, currency)
              : '—'
          }
          hint="Calendar-based estimate"
        />
        <SummaryMetricCard
          label="Required monthly (est.)"
          value={
            goal.requiredMonthlyAmount !== null
              ? formatMoneyString(goal.requiredMonthlyAmount, currency)
              : '—'
          }
          hint="Calendar-based estimate"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Goal Insights</CardTitle>
          <CardDescription>
            Calendar-based projections and progress summary. Estimates are not guarantees.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <InlineAlert variant="info" message={goal.insights.summaryMessage} />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-sm border border-border-subtle bg-surface-sunken p-4">
              <p className="type-label-sm text-on-surface-muted">Saved this month</p>
              <p className="mt-1 type-metric-sm text-on-surface tabular-nums">
                {formatMoneyString(goal.insights.progressSinceLastMonth, currency)}
              </p>
            </div>

            <div className="rounded-sm border border-border-subtle bg-surface-sunken p-4">
              <p className="type-label-sm text-on-surface-muted">Track status</p>
              <div className="mt-2">
                {goal.insights.onTrack === true ? (
                  <StatusBadge variant="success" label="On track" />
                ) : goal.insights.onTrack === false ? (
                  <StatusBadge variant="warning" label="Needs higher pace" />
                ) : (
                  <span className="type-body-sm text-on-surface-secondary">
                    Add more history to estimate
                  </span>
                )}
              </div>
            </div>

            <div className="rounded-sm border border-border-subtle bg-surface-sunken p-4">
              <p className="type-label-sm text-on-surface-muted">Estimated completion (estimate)</p>
              <p className="mt-1 type-metric-sm text-on-surface tabular-nums">
                {goal.insights.estimatedCompletionDate
                  ? formatDateOnly(goal.insights.estimatedCompletionDate)
                  : 'Insufficient history'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card ref={contributionsTopRef} className="scroll-mt-20">
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div>
            <CardTitle>Contribution History</CardTitle>
            <CardDescription>
              Allocations recorded toward this goal. Editing or deleting recalculates totals.
            </CardDescription>
          </div>
          {canAddContribution ? (
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => {
                setEditingContribution(null);
                setContribDialogOpen(true);
              }}
            >
              <Plus className="size-4" aria-hidden="true" />
              <span>Add</span>
            </Button>
          ) : null}
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {contributionsQuery.isLoading ? (
            <LoadingState label="Loading contributions…" rows={3} showMetrics={false} />
          ) : null}

          {contributionsQuery.isError ? (
            <ErrorState
              title="Unable to load contribution history"
              description={contributionsQuery.error?.message || 'Try again.'}
              onRetry={() => contributionsQuery.refetch()}
            />
          ) : null}

          {!contributionsQuery.isLoading &&
          !contributionsQuery.isError &&
          contributions.length === 0 ? (
            <EmptyState
              title="No contributions recorded yet"
              description="Record your first contribution to start tracking progress toward this goal."
            />
          ) : null}

          {!contributionsQuery.isLoading &&
          !contributionsQuery.isError &&
          contributions.length > 0 ? (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Note</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {contributions.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="whitespace-nowrap tabular-nums">
                          {formatDateOnly(item.contributionDate)}
                        </TableCell>
                        <TableCell className="max-w-[280px] truncate text-on-surface-secondary">
                          {item.note || '—'}
                        </TableCell>
                        <TableCell className="text-right font-medium text-on-surface tabular-nums">
                          {formatMoneyString(item.amount, currency)}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="inline-flex items-center justify-end gap-1">
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              aria-label={`Edit contribution from ${formatDateOnly(item.contributionDate)}`}
                              onClick={() => {
                                setEditingContribution(item);
                                setContribDialogOpen(true);
                              }}
                            >
                              <Pencil className="size-4" aria-hidden="true" />
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              aria-label={`Delete contribution from ${formatDateOnly(item.contributionDate)}`}
                              onClick={() => setDeletingContribution(item)}
                            >
                              <Trash2 className="size-4 text-danger" aria-hidden="true" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {contribMeta.totalPages > 1 ? (
                <Pagination
                  page={contribMeta.page}
                  totalPages={contribMeta.totalPages}
                  loading={contributionsQuery.isFetching}
                  scrollTargetRef={contributionsTopRef}
                  onPageChange={setContribPage}
                />
              ) : null}
            </>
          ) : null}
        </CardContent>
      </Card>

      <SavingsGoalDialog
        open={editGoalOpen}
        onOpenChange={setEditGoalOpen}
        currency={currency}
        goal={goal}
        isSubmitting={updateGoalMutation.isPending}
        onSubmit={handleUpdateGoal}
      />

      <ContributionDialog
        open={contribDialogOpen}
        onOpenChange={(next) => {
          setContribDialogOpen(next);
          if (!next) setEditingContribution(null);
        }}
        currency={currency}
        goalName={goal.name}
        remainingAmount={goal.remainingAmount}
        contribution={editingContribution}
        isSubmitting={addContributionMutation.isPending || updateContributionMutation.isPending}
        onSubmit={handleSaveContribution}
      />

      <ConfirmDialog
        open={cancelGoalOpen}
        onOpenChange={setCancelGoalOpen}
        title="Cancel savings goal?"
        description={`"${goal.name}" will be marked as cancelled and excluded from active savings targets. Its contribution history will be preserved, and you can resume it later.`}
        confirmLabel="Cancel goal"
        variant="destructive"
        loading={updateStatusMutation.isPending}
        onConfirm={() => handleStatusAction('cancel')}
      />

      <ConfirmDialog
        open={deleteGoalOpen}
        onOpenChange={setDeleteGoalOpen}
        title="Delete savings goal?"
        description={`This will permanently delete "${goal.name}" and its contribution history. Past notifications will remain in your history.`}
        confirmLabel="Delete goal"
        variant="destructive"
        loading={deleteGoalMutation.isPending}
        onConfirm={handleDeleteGoal}
      />

      <ConfirmDialog
        open={Boolean(deletingContribution)}
        onOpenChange={(open) => {
          if (!open) setDeletingContribution(null);
        }}
        title="Delete contribution?"
        description={
          deletingContribution
            ? `Remove the ${formatMoneyString(deletingContribution.amount, currency)} contribution from ${formatDateOnly(deletingContribution.contributionDate)}? Saved and remaining totals will be recalculated.`
            : ''
        }
        confirmLabel="Delete contribution"
        variant="destructive"
        loading={deleteContributionMutation.isPending}
        onConfirm={handleDeleteContribution}
      />
    </PageContainer>
  );
}
