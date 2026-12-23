import { cn } from '@/lib/utils';

export function EmptyState({ title, description, action, className }) {
  return (
    <div
      className={cn(
        'flex flex-col items-start gap-3 rounded-lg border border-border-subtle bg-surface p-6 text-left',
        className
      )}
    >
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-on-surface">{title}</h3>
        {description ? (
          <p className="max-w-xl text-sm text-on-surface-secondary">{description}</p>
        ) : null}
      </div>
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  );
}
