import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function PeriodNavigator({
  ariaLabel = 'Select period',
  previousLabel = 'Previous month',
  nextLabel = 'Next month',
  onPrevious,
  onNext,
  label,
  children,
  className,
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex items-center rounded-sm border border-border-default bg-surface-raised',
        className
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="size-10 rounded-r-none border-r border-border-subtle pointer-coarse:size-11"
        aria-label={previousLabel}
        onClick={onPrevious}
      >
        <ChevronLeft className="size-4" aria-hidden="true" />
      </Button>
      {children ? (
        <div className="flex min-w-0 items-center px-1">{children}</div>
      ) : (
        <span className="min-w-[136px] px-3 text-center type-label-lg text-on-surface tabular-nums">
          {label}
        </span>
      )}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="size-10 rounded-l-none border-l border-border-subtle pointer-coarse:size-11"
        aria-label={nextLabel}
        onClick={onNext}
      >
        <ChevronRight className="size-4" aria-hidden="true" />
      </Button>
    </div>
  );
}
