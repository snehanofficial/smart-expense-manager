import { Link } from 'react-router-dom';
import { Calendar, Plus, Target } from 'lucide-react';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  formatDaysRemainingLabel,
  getGoalStatusMeta,
} from '@/features/savings-goals/savings-goals-utils';
import { formatDateOnly, formatMoneyString } from '@/lib/format';

export function DashboardSavingsGoalsSection({ savingsGoals, currency = 'INR' }) {
  const activeCount = savingsGoals?.activeCount ?? 0;
  const combinedTargetAmount = savingsGoals?.combinedTargetAmount ?? '0.00';
  const combinedSavedAmount = savingsGoals?.combinedSavedAmount ?? '0.00';
  const overallProgressPercent = savingsGoals?.overallProgressPercent ?? '0.00';
  const goalsPreview = savingsGoals?.goalsPreview ?? [];
  const upcomingTargets = savingsGoals?.upcomingTargets ?? [];

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle>Savings Goals</CardTitle>
            <Badge variant="default" className="tabular-nums">
              {activeCount} active
            </Badge>
          </div>
          <CardDescription>
            Active targets tracked from recorded contributions. Paused, cancelled, and completed
            goals are excluded from active totals.
          </CardDescription>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button asChild size="sm" variant="secondary">
            <Link to="/savings-goals">
              <Plus className="size-4" aria-hidden="true" />
              <span>Create goal</span>
            </Link>
          </Button>
          <Button asChild size="sm" variant="outline">
            <Link to="/savings-goals">View all goals</Link>
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-5">
        {activeCount === 0 && goalsPreview.length === 0 ? (
          <div className="flex flex-col items-start justify-between gap-4 rounded-sm border border-border-subtle bg-surface-sunken p-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm bg-surface-raised text-on-surface-muted">
                <Target className="size-4" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-0.5">
                <p className="type-body-md font-medium text-on-surface">
                  No active savings goals yet
                </p>
                <p className="type-body-sm text-on-surface-secondary">
                  Create a goal with a target amount and date to see how much to save each month.
                </p>
              </div>
            </div>
            <Button asChild size="sm" variant="outline" className="shrink-0">
              <Link to="/savings-goals">Get started</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-3 rounded-sm border border-border-subtle bg-surface-sunken p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="type-label-sm text-on-surface-muted">Combined saved vs target</p>
                  <p className="type-metric-sm font-semibold text-on-surface tabular-nums">
                    {formatMoneyString(combinedSavedAmount, currency)}{' '}
                    <span className="type-body-md font-normal text-on-surface-secondary">
                      / {formatMoneyString(combinedTargetAmount, currency)}
                    </span>
                  </p>
                </div>
                <span className="type-data-md font-semibold text-on-surface-secondary tabular-nums">
                  {overallProgressPercent}% overall
                </span>
              </div>

              <Progress
                value={Math.min(100, Math.max(0, Number(overallProgressPercent) || 0))}
                status="normal"
                aria-label={`Overall active savings goals progress: ${overallProgressPercent}%`}
              />
            </div>

            {goalsPreview.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {goalsPreview.map((goal) => {
                  const statusMeta = getGoalStatusMeta(goal.status);
                  const progressValue = Math.min(
                    100,
                    Math.max(0, Number(goal.progressPercent) || 0)
                  );
                  return (
                    <Link
                      key={goal.id}
                      to={`/savings-goals/${goal.id}`}
                      className="flex flex-col gap-3 rounded-sm border border-border-subtle bg-surface-sunken p-4 transition-colors hover:border-border-default hover:bg-surface-hover"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="truncate type-body-md font-medium text-on-surface">
                          {goal.name}
                        </span>
                        <StatusBadge variant={statusMeta.badgeVariant} label={statusMeta.label} />
                      </div>
                      <div className="type-data-md text-on-surface tabular-nums">
                        {formatMoneyString(goal.savedAmount, currency)}{' '}
                        <span className="text-on-surface-muted">
                          / {formatMoneyString(goal.targetAmount, currency)}
                        </span>
                      </div>
                      <Progress
                        value={progressValue}
                        status={statusMeta.progressStatus}
                        aria-label={`${goal.name} progress: ${goal.progressPercent}%`}
                      />
                      <div className="flex items-center justify-between gap-2 type-body-sm text-on-surface-muted tabular-nums">
                        <span>{goal.progressPercent}%</span>
                        <span>{formatDaysRemainingLabel(goal)}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : null}

            {upcomingTargets.length > 0 ? (
              <div className="flex flex-col gap-2">
                <p className="type-label-md text-on-surface-secondary">Upcoming target dates</p>
                <div className="flex flex-wrap gap-2">
                  {upcomingTargets.slice(0, 3).map((goal) => (
                    <Link
                      key={goal.id}
                      to={`/savings-goals/${goal.id}`}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-border-subtle bg-surface-sunken px-3 py-1.5 type-body-sm text-on-surface-secondary tabular-nums transition-colors hover:border-border-default hover:text-on-surface"
                    >
                      <Calendar className="size-3.5 text-primary" aria-hidden="true" />
                      <span>{goal.name}</span>
                      <span className="text-on-surface-muted">
                        ({formatDateOnly(goal.targetDate)})
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </>
        )}
      </CardContent>
    </Card>
  );
}
