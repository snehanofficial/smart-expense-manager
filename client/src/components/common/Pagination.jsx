import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

function scrollListToTop(scrollTargetRef) {
  if (typeof window === 'undefined') return;
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = prefersReducedMotion ? 'auto' : 'smooth';

  const target = scrollTargetRef?.current;
  if (target && typeof target.scrollIntoView === 'function') {
    target.scrollIntoView({ behavior, block: 'start' });
    return;
  }

  if (typeof window.scrollTo === 'function') {
    window.scrollTo({ top: 0, behavior });
  }
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  scrollTargetRef,
  scrollToTop = true,
  disabled = false,
  loading = false,
  className,
}) {
  const safeTotal = Math.max(1, Number(totalPages) || 1);
  const safePage = Math.max(1, Math.min(safeTotal, Number(page) || 1));
  const isFirst = safePage <= 1;
  const isLast = safePage >= safeTotal;
  const isBusy = disabled || loading;

  function handlePageChange(nextPage) {
    onPageChange?.(nextPage);
    if (scrollToTop) {
      scrollListToTop(scrollTargetRef);
    }
  }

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
          onClick={() => handlePageChange(safePage - 1)}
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
          onClick={() => handlePageChange(safePage + 1)}
          aria-label="Next page"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </nav>
  );
}
