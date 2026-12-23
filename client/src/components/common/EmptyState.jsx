import { cn } from '@/lib/utils';

export function EmptyState({ title, description, action, className }) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-3 rounded-lg border border-border-subtle bg-surface px-6 py-10 text-center',
        className
      )}
    >
      <div className="flex flex-col items-center gap-1.5">
        <h3 className="text-balance type-headline-sm text-on-surface">{title}</h3>
        {description ? (
          <p className="max-w-md text-pretty type-body-md text-on-surface-secondary">
            {description}
          </p>
        ) : null}
      </div>
      {action ? (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">{action}</div>
      ) : null}
    </div>
  );
}
