import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function FilterChip({
  label,
  selected = false,
  disabled = false,
  onClick,
  onRemove,
  className,
  children,
  ...props
}) {
  const text = label ?? children;

  if (onRemove) {
    return (
      <span
        className={cn(
          'inline-flex h-7 items-center gap-1 rounded-full border pl-2.5 pr-1 type-label-sm whitespace-nowrap transition-colors duration-[var(--motion-state-change-duration)] ease-out',
          disabled
            ? 'border-border-subtle bg-surface text-on-surface-disabled'
            : selected
              ? 'border-primary bg-surface-selected text-primary'
              : 'border-border-subtle bg-surface-raised text-on-surface-secondary',
          className
        )}
        {...props}
      >
        <span>{text}</span>
        <button
          type="button"
          onClick={onRemove}
          disabled={disabled}
          aria-label={`Remove ${typeof text === 'string' ? text : 'filter'}`}
          className="relative inline-flex size-5 items-center justify-center rounded-full text-current hover:bg-surface-hover hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus disabled:pointer-events-none pointer-coarse:after:absolute pointer-coarse:after:-inset-2.5 pointer-coarse:after:content-['']"
        >
          <X className="size-3" aria-hidden="true" />
        </button>
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
      className={cn(
        'inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 type-label-sm whitespace-nowrap transition-colors duration-[var(--motion-state-change-duration)] ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus disabled:pointer-events-none pointer-coarse:min-h-11',
        disabled
          ? 'border-border-subtle bg-surface text-on-surface-disabled'
          : selected
            ? 'border-primary bg-surface-selected text-primary'
            : 'border-border-subtle bg-surface-raised text-on-surface-secondary hover:border-border-default hover:bg-surface-hover hover:text-on-surface',
        className
      )}
      {...props}
    >
      {text}
    </button>
  );
}
