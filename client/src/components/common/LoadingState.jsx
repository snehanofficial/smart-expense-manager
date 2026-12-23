import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

export function LoadingState({
  label = 'Loading content…',
  rows = 4,
  showMetrics = true,
  className,
}) {
  return (
    <div
      className={cn('flex flex-col gap-4', className)}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      {showMetrics ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col gap-3 rounded-lg border border-border-subtle bg-surface p-4"
            >
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-7 w-32" />
              <Skeleton className="h-3 w-20" />
            </div>
          ))}
        </div>
      ) : null}
      <div className="flex flex-col gap-3 rounded-lg border border-border-subtle bg-surface p-4">
        {Array.from({ length: rows }).map((_, index) => (
          <Skeleton key={index} className="h-11 w-full" />
        ))}
      </div>
    </div>
  );
}
