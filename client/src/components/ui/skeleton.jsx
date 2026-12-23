import { cn } from '@/lib/utils';

function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn('animate-pulse rounded-sm bg-surface-raised', className)}
      aria-hidden="true"
      {...props}
    />
  );
}

export { Skeleton };
