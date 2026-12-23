import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex shrink-0 items-center gap-1 rounded-full border border-transparent px-2 py-1 type-label-sm whitespace-nowrap [&_svg]:size-3 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'border-border-subtle bg-surface-raised text-on-surface-secondary',
        primary: 'border-primary bg-surface-selected text-primary',
        success: 'bg-success-container text-success',
        warning: 'bg-warning-container text-warning',
        danger: 'bg-danger-container text-danger',
        info: 'border-info/40 bg-info-container text-info',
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
