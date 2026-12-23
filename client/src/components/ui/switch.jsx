import * as React from 'react';
import { cn } from '@/lib/utils';

const Switch = React.forwardRef(
  ({ className, checked = false, onCheckedChange, disabled = false, ...props }, ref) => (
    <button
      type="button"
      role="switch"
      aria-checked={Boolean(checked)}
      data-state={checked ? 'checked' : 'unchecked'}
      disabled={disabled}
      ref={ref}
      onClick={(event) => {
        if (disabled) return;
        onCheckedChange?.(!checked, event);
      }}
      className={cn(
        'peer relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-transparent transition-colors duration-[var(--motion-state-change-duration)] ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus disabled:cursor-not-allowed disabled:opacity-60 pointer-coarse:after:absolute pointer-coarse:after:-inset-3 pointer-coarse:after:content-[""]',
        checked
          ? 'bg-primary hover:bg-primary-hover disabled:bg-primary-disabled'
          : 'bg-border-default hover:bg-border-strong disabled:bg-border-subtle',
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none block size-4 rounded-full transition-transform duration-[var(--motion-state-change-duration)] ease-out',
          checked ? 'translate-x-[18px] bg-on-primary' : 'translate-x-0.5 bg-on-surface'
        )}
      />
    </button>
  )
);
Switch.displayName = 'Switch';

export { Switch };
