import { cn } from '@/lib/utils';

export function PageHeader({ title, description, actions, className }) {
  return (
    <header
      className={cn(
        'mb-6 flex min-h-16 flex-col gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-center sm:justify-between',
        className
      )}
    >
      <div className="flex min-w-0 flex-col gap-1">
        <h1 className="text-balance type-headline-xl text-on-surface">{title}</h1>
        {description ? (
          <p className="type-body-md text-on-surface-secondary">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  );
}
