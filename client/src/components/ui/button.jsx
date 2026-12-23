import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-semibold transition-colors duration-120 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default:
          'bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-pressed disabled:bg-primary-disabled disabled:text-on-primary',
        secondary:
          'border border-border-default bg-surface-raised text-on-surface hover:border-border-strong hover:bg-surface-hover active:bg-surface-pressed disabled:border-border-subtle disabled:bg-surface disabled:text-on-surface-disabled',
        outline:
          'border border-border-default bg-transparent text-on-surface hover:border-border-strong hover:bg-surface-hover active:bg-surface-pressed disabled:border-border-subtle disabled:text-on-surface-disabled',
        ghost:
          'bg-transparent font-medium text-on-surface-secondary hover:bg-surface-hover hover:text-on-surface active:bg-surface-pressed disabled:text-on-surface-disabled',
        destructive:
          'bg-danger text-on-danger hover:bg-danger-hover active:bg-danger-pressed disabled:bg-danger-disabled disabled:text-on-surface-disabled',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-4',
        sm: 'h-9 px-3 text-[13px]',
        lg: 'h-11 px-6',
        icon: 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
});
Button.displayName = 'Button';

export { Button, buttonVariants };
