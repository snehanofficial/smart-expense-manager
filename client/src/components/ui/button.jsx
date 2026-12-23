import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm type-label-lg transition-colors duration-[var(--motion-state-change-duration)] ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus disabled:pointer-events-none active:transition-[background-color,border-color,color] active:duration-[var(--motion-control-press-duration)] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default:
          'bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-pressed disabled:bg-primary-disabled disabled:text-[var(--on-primary-disabled)]',
        secondary:
          'border border-border-default bg-surface-raised text-on-surface hover:border-border-strong hover:bg-surface-hover active:bg-surface-pressed disabled:border-border-subtle disabled:bg-surface disabled:text-on-surface-disabled',
        outline:
          'border border-border-default bg-transparent text-on-surface hover:border-border-strong hover:bg-surface-hover active:bg-surface-pressed disabled:border-border-subtle disabled:text-on-surface-disabled',
        quiet:
          'bg-transparent type-label-md text-on-surface-secondary hover:bg-surface-hover hover:text-on-surface active:bg-surface-pressed disabled:bg-transparent disabled:text-on-surface-disabled',
        ghost:
          'bg-transparent type-label-md text-on-surface-secondary hover:bg-surface-hover hover:text-on-surface active:bg-surface-pressed disabled:bg-transparent disabled:text-on-surface-disabled',
        destructive:
          'bg-danger text-[var(--on-danger)] hover:bg-danger-hover active:bg-danger-pressed disabled:bg-danger-disabled disabled:text-on-surface-disabled',
        link: 'text-primary underline-offset-4 hover:underline disabled:text-on-surface-disabled',
      },
      size: {
        default: 'h-10 px-4 pointer-coarse:min-h-11',
        sm: 'h-9 px-3 type-label-md pointer-coarse:min-h-11',
        lg: 'h-11 px-6',
        quiet: 'h-10 px-3 pointer-coarse:min-h-11',
        icon: 'size-10 pointer-coarse:min-h-11 pointer-coarse:min-w-11 [&_svg]:size-[18px]',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

const Button = React.forwardRef(
  (
    { className, variant, size, asChild = false, loading = false, disabled, children, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button';
    const isDisabled = Boolean(disabled || loading);

    if (asChild) {
      return (
        <Comp
          className={cn(
            buttonVariants({ variant, size, className }),
            isDisabled && 'pointer-events-none opacity-60'
          )}
          ref={ref}
          aria-disabled={isDisabled || undefined}
          {...props}
        >
          {children}
        </Comp>
      );
    }

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }), loading && 'relative')}
        ref={ref}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading ? (
          <>
            <span className="inline-flex items-center justify-center gap-2 opacity-0">
              {children}
            </span>
            <span className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
            </span>
          </>
        ) : (
          children
        )}
      </Comp>
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
