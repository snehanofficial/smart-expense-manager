import * as React from 'react';
import * as ProgressPrimitive from '@radix-ui/react-progress';
import { cn } from '@/lib/utils';

const FILL_CLASSES = {
  normal: 'bg-primary',
  warning: 'bg-warning',
  over: 'bg-danger',
};

const Progress = React.forwardRef(
  ({ className, value = 0, status = 'normal', indicatorClassName, ...props }, ref) => {
    const numeric = Number(value);
    const clamped = Number.isFinite(numeric) ? Math.max(0, Math.min(100, numeric)) : 0;
    const fillClass = FILL_CLASSES[status] ?? FILL_CLASSES.normal;

    return (
      <ProgressPrimitive.Root
        ref={ref}
        value={clamped}
        className={cn(
          'relative h-2 w-full overflow-hidden rounded-full bg-surface-raised',
          className
        )}
        {...props}
      >
        <ProgressPrimitive.Indicator
          className={cn(
            'll-progress-indicator h-full w-full flex-1 rounded-full transition-transform duration-[var(--motion-progress-update-duration)] ease-in-out',
            fillClass,
            indicatorClassName
          )}
          style={{ transform: `translateX(-${100 - clamped}%)` }}
        />
      </ProgressPrimitive.Root>
    );
  }
);
Progress.displayName = ProgressPrimitive.Root.displayName;

export { Progress };
