import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { cn } from '@/lib/utils';

export function ChartPanel({
  title,
  description,
  periodControl,
  legend,
  summary,
  loading = false,
  empty = false,
  emptyTitle = 'No data for this period',
  emptyDescription = 'Add transactions or select another date range to view this chart.',
  error,
  onRetry,
  children,
  className,
}) {
  return (
    <Card className={cn('flex flex-col', className)}>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1">
          <CardTitle>{title}</CardTitle>
          {description ? <CardDescription>{description}</CardDescription> : null}
        </div>
        {periodControl ? <div className="shrink-0">{periodControl}</div> : null}
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4 pt-4">
        {loading ? (
          <Skeleton className="h-56 w-full rounded-sm" />
        ) : error ? (
          <ErrorState description={error} onRetry={onRetry} />
        ) : empty ? (
          <EmptyState
            title={emptyTitle}
            description={emptyDescription}
            className="border-0 bg-surface-sunken"
          />
        ) : (
          <>
            <div className="min-w-0 flex-1">{children}</div>
            {legend ? <div className="flex flex-wrap items-center gap-3">{legend}</div> : null}
            {summary ? (
              <div className="border-t border-border-subtle pt-3 type-body-sm text-on-surface-secondary">
                {summary}
              </div>
            ) : null}
          </>
        )}
      </CardContent>
    </Card>
  );
}
