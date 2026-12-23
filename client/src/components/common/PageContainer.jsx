import { cn } from '@/lib/utils';

export function PageContainer({ className, children, ...props }) {
  return (
    <div
      className={cn('mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8', className)}
      {...props}
    >
      {children}
    </div>
  );
}
