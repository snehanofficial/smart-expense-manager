import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium leading-none whitespace-nowrap',
  {
    variants: {
      variant: {
        default: 'border border-border-subtle bg-surface-raised text-on-surface-secondary',
        primary: 'bg-surface-selected text-primary border border-primary',
        success: 'bg-success-container text-success',
        warning: 'bg-warning-container text-warning',
        danger: 'bg-danger-container text-danger',
        info: 'bg-info-container text-info',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

function Badge({ className, variant, ...props }) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
