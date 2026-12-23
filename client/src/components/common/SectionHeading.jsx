import { cn } from '@/lib/utils';

export function SectionHeading({ title, description, actions, className }) {
  return (
    <div
      className={cn(
        'flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between',
        className
      )}
    >
      <div className="flex flex-col gap-0.5">
        <h2 className="text-balance type-headline-md text-on-surface">{title}</h2>
        {description ? (
          <p className="type-body-md text-on-surface-secondary">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </div>
  );
}
