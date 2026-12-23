import * as React from 'react';
import { cn } from '@/lib/utils';

const Textarea = React.forwardRef(({ className, ...props }, ref) => (
  <textarea
    className={cn(
      'flex min-h-24 w-full rounded-sm border border-border-default bg-surface-sunken px-3 py-2.5 type-body-md text-on-surface transition-colors duration-[var(--motion-state-change-duration)] ease-out placeholder:text-on-surface-muted hover:border-border-strong focus-visible:border-border-focus focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus disabled:border-border-subtle disabled:bg-surface disabled:text-on-surface-disabled read-only:border-border-subtle read-only:bg-surface read-only:text-on-surface-secondary aria-[invalid=true]:border-danger data-[state=success]:border-success',
      className
    )}
    ref={ref}
    {...props}
  />
));
Textarea.displayName = 'Textarea';

export { Textarea };
