import * as React from 'react';
import { cn } from '@/lib/utils';

const Input = React.forwardRef(({ className, type = 'text', ...props }, ref) => (
  <input
    type={type}
    className={cn(
      'flex h-11 w-full rounded-sm border border-border-default bg-surface-sunken px-3 text-sm text-on-surface transition-colors duration-120 ease-out placeholder:text-on-surface-muted hover:border-border-strong focus-visible:border-border-focus focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus disabled:border-border-subtle disabled:bg-surface disabled:text-on-surface-disabled aria-[invalid=true]:border-danger',
      className
    )}
    ref={ref}
    {...props}
  />
));
Input.displayName = 'Input';

export { Input };
