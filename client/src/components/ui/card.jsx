import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const cardVariants = cva(
  'rounded-lg border border-border-subtle bg-surface text-on-surface transition-colors duration-[var(--motion-state-change-duration)] ease-out',
  {
    variants: {
      state: {
        default: '',
        selected: 'border-primary bg-surface-selected',
        disabled: 'border-border-subtle bg-surface text-on-surface-disabled',
      },
      interactive: {
        true: 'hover:border-border-default hover:bg-surface-hover active:bg-surface-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus',
        false: '',
      },
      density: {
        default: '',
        large: '',
      },
    },
    defaultVariants: {
      state: 'default',
      interactive: false,
      density: 'default',
    },
  }
);

const Card = React.forwardRef(({ className, state, interactive, density, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(cardVariants({ state, interactive, density }), className)}
    {...props}
  />
));
Card.displayName = 'Card';

const CardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('flex flex-col gap-1.5 p-4 pb-0', className)} {...props} />
));
CardHeader.displayName = 'CardHeader';

const CardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h3 ref={ref} className={cn('type-headline-sm text-on-surface', className)} {...props} />
));
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p ref={ref} className={cn('type-body-md text-on-surface-secondary', className)} {...props} />
));
CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('p-4', className)} {...props} />
));
CardContent.displayName = 'CardContent';

const CardFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('flex items-center p-4 pt-0', className)} {...props} />
));
CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent, cardVariants };
