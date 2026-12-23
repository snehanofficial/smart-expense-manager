import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

const TREND_CONFIG = {
  positive: { icon: ArrowUpRight, textClass: 'text-success', prefix: 'Up' },
  negative: { icon: ArrowDownRight, textClass: 'text-danger', prefix: 'Down' },
  neutral: { icon: Minus, textClass: 'text-on-surface-muted', prefix: 'No change' },
};

export function SummaryMetricCard({
  label,
  value,
  comparison,
  trend = 'neutral',
  loading = false,
  error,
  className,
}) {
  if (loading) {
    return (
      <Card className={cn('space-y-2 p-4', className)} aria-busy="true">
        <Skeleton className="h-3.5 w-24" />
        <Skeleton className="h-8 w-36" />
        <Skeleton className="h-3 w-28" />
      </Card>
    );
  }

  if (error) {
    return (
      <Card className={cn('space-y-1.5 border-danger bg-danger-container p-4', className)}>
        <p className="type-label-md text-on-surface-secondary">{label}</p>
        <p className="type-body-sm text-danger">{error}</p>
      </Card>
    );
  }

  const trendConfig = TREND_CONFIG[trend] ?? TREND_CONFIG.neutral;
  const TrendIcon = trendConfig.icon;

  return (
    <Card className={cn('flex flex-col gap-2 p-4', className)}>
      <p className="type-label-md text-on-surface-secondary">{label}</p>
      <p className="type-metric-lg text-on-surface tabular-nums">{value}</p>
      {comparison ? (
        <p className={cn('inline-flex items-center gap-1 type-body-sm', trendConfig.textClass)}>
          <TrendIcon className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="sr-only">{trendConfig.prefix}: </span>
          <span>{comparison}</span>
        </p>
      ) : null}
    </Card>
  );
}
