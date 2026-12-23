import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Pagination({
  page,
  totalPages,
  onPageChange,
  disabled = false,
  loading = false,
  className,
}) {
  const safeTotal = Math.max(1, Number(totalPages) || 1);
  const safePage = Math.max(1, Math.min(safeTotal, Number(page) || 1));
  const isFirst = safePage <= 1;
  const isLast = safePage >= safeTotal;
  const isBusy = disabled || loading;

  return (
    <nav
      aria-label="Pagination"
      className={cn('flex items-center justify-between gap-3', className)}
    >
      <p className="type-data-md text-on-surface-secondary tabular-nums" aria-live="polite">
        Page {safePage} of {safeTotal}
      </p>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={isBusy || isFirst}
          onClick={() => onPageChange?.(safePage - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Previous</span>
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={isBusy || isLast}
          onClick={() => onPageChange?.(safePage + 1)}
          aria-label="Next page"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </nav>
  );
}
