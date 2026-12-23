import { AlertTriangle, CheckCircle2, Pencil, Trash2, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { StatusBadge } from '@/components/common/StatusBadge';
import { cn } from '@/lib/utils';

/**
 * Computes the normative Ledgerline budget progress status.
 * - Below 80%: normal (primary fill, "On track")
 * - 80% through 100%: warning (warning fill, "Approaching limit" / "Budget reached" at 100%)
 * - Above 100%: over (danger fill, "Over budget")
 */
export function getBudgetStatus(percent) {
  const numeric = Number(percent);
  if (!Number.isFinite(numeric) || numeric < 80) {
    return {
      key: 'normal',
      badgeVariant: 'success',
      label: 'On track',
      icon: CheckCircle2,
    };
  }
  if (numeric === 100) {
    return {
      key: 'warning',
      badgeVariant: 'warning',
      label: 'Budget reached',
      icon: AlertTriangle,
    };
  }
  if (numeric < 100) {
    return {
      key: 'warning',
      badgeVariant: 'warning',
      label: 'Approaching limit',
      icon: AlertTriangle,
    };
  }
  return {
    key: 'over',
    badgeVariant: 'danger',
    label: 'Over budget',
    icon: XCircle,
  };
}

export function BudgetCard({
  category,
  spentFormatted,
  limitFormatted,
  remainingFormatted,
  overspentFormatted,
  percent = 0,
  selected = false,
  loading = false,
  error,
  onRetry,
  onEdit,
  onDelete,
  className,
}) {
  if (loading) {
    return (
      <Card className={cn('flex flex-col gap-4 p-4', className)} aria-busy="true">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-3 w-14" />
          </div>
          <Skeleton className="size-9 rounded-sm" />
        </div>
        <Skeleton className="h-7 w-36" />
        <Skeleton className="h-2 w-full rounded-full" />
        <div className="flex items-center justify-between">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-3 w-20" />
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className={cn('flex flex-col gap-3 border-danger bg-danger-container p-4', className)}>
        <p className="type-headline-sm text-on-surface">{category || 'Budget'}</p>
        <p className="type-body-md text-danger">{error}</p>
        {onRetry ? (
          <Button type="button" variant="secondary" size="sm" onClick={onRetry}>
            Try again
          </Button>
        ) : null}
      </Card>
    );
  }

  const numericPercent = Number.isFinite(Number(percent)) ? Math.max(0, Number(percent)) : 0;
  const displayPercent = numericPercent.toFixed(1);
  const clampedPercent = Math.min(100, numericPercent);
  const status = getBudgetStatus(numericPercent);

  return (
    <Card
      state={selected ? 'selected' : 'default'}
      className={cn('flex flex-col gap-3 p-4', className)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate type-headline-sm text-on-surface">{category}</h3>
          <p className="type-body-sm text-on-surface-muted">
            {status.key === 'over' ? 'Over limit' : 'Left'}
          </p>
        </div>
        {onEdit || onDelete ? (
          <div className="flex shrink-0 items-center gap-1">
            {onEdit ? (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={onEdit}
                aria-label={`Edit ${category} budget`}
                className="size-9 border border-border-subtle bg-surface-raised text-on-surface-secondary hover:border-border-default hover:text-on-surface pointer-coarse:size-11"
              >
                <Pencil className="size-4" aria-hidden="true" />
              </Button>
            ) : null}
            {onDelete ? (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={onDelete}
                aria-label={`Remove ${category} budget`}
                className="size-9 border border-border-subtle bg-surface-raised text-on-surface-muted hover:border-border-default hover:text-danger pointer-coarse:size-11"
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex flex-wrap items-baseline gap-1.5">
          <span className="type-metric-md text-on-surface tabular-nums">
            {status.key === 'over' && overspentFormatted ? overspentFormatted : remainingFormatted}
          </span>
          <span className="type-data-md text-on-surface-muted tabular-nums">
            / {limitFormatted}
          </span>
        </div>
        <StatusBadge variant={status.badgeVariant} icon={status.icon} label={status.label} />
      </div>

      <div className="flex flex-col gap-2 pt-1">
        <Progress
          value={clampedPercent}
          status={status.key}
          aria-label={`${category} budget progress: ${displayPercent}% spent, ${status.label}`}
        />
        <div className="flex items-center justify-between gap-2 type-data-md">
          <span className="text-on-surface-secondary tabular-nums">{displayPercent}% spent</span>
          <span className="text-on-surface-muted tabular-nums">{spentFormatted} spent</span>
        </div>
      </div>
    </Card>
  );
}
