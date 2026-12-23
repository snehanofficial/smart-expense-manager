import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { StatusBadge } from '@/components/common/StatusBadge';
import { cn } from '@/lib/utils';

const GOAL_STATUS_MAP = {
  not_started: { variant: 'info', label: 'Not started', progressStatus: 'normal' },
  in_progress: { variant: 'info', label: 'In progress', progressStatus: 'normal' },
  approaching: { variant: 'warning', label: 'Approaching target', progressStatus: 'warning' },
  completed: { variant: 'success', label: 'Completed', progressStatus: 'normal' },
  paused: { variant: 'info', label: 'Paused', progressStatus: 'normal' },
  overdue: { variant: 'warning', label: 'Overdue', progressStatus: 'warning' },
};

export function GoalItem({
  name,
  savedFormatted,
  targetFormatted,
  remainingFormatted,
  targetDate,
  percent = 0,
  status = 'in_progress',
  loading = false,
  error,
  className,
}) {
  if (loading) {
    return (
      <Card className={cn('space-y-3 p-4', className)} aria-busy="true">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-2 w-full rounded-full" />
      </Card>
    );
  }

  if (error) {
    return (
      <Card className={cn('space-y-2 border-danger bg-danger-container p-4', className)}>
        <p className="type-headline-sm text-on-surface">{name || 'Goal'}</p>
        <p className="type-body-md text-danger">{error}</p>
      </Card>
    );
  }

  const meta = GOAL_STATUS_MAP[status] ?? GOAL_STATUS_MAP.in_progress;
  const numericPercent = Number.isFinite(Number(percent)) ? Math.max(0, Number(percent)) : 0;
  const clamped = Math.min(100, numericPercent);

  return (
    <Card className={cn('flex flex-col gap-3 p-4', className)}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate type-headline-sm text-on-surface">{name}</h3>
          {targetDate ? (
            <p className="type-body-sm text-on-surface-muted tabular-nums">Target {targetDate}</p>
          ) : null}
        </div>
        <StatusBadge variant={meta.variant} label={meta.label} />
      </div>

      <div className="flex flex-wrap items-baseline gap-1.5">
        <span className="type-metric-md text-on-surface tabular-nums">{savedFormatted}</span>
        <span className="type-data-md text-on-surface-muted tabular-nums">/ {targetFormatted}</span>
      </div>

      <div className="space-y-2">
        <Progress
          value={clamped}
          status={meta.progressStatus}
          aria-label={`${name} goal progress: ${numericPercent.toFixed(1)}%`}
        />
        <div className="flex items-center justify-between gap-2 type-data-md">
          <span className="text-on-surface-secondary tabular-nums">
            {numericPercent.toFixed(1)}% saved
          </span>
          {remainingFormatted ? (
            <span className="text-on-surface-muted tabular-nums">{remainingFormatted} left</span>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
