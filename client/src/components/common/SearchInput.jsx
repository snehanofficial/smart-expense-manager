import * as React from 'react';
import { Loader2, Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const SearchInput = React.forwardRef(
  (
    {
      value,
      onChange,
      onClear,
      placeholder = 'Search',
      loading = false,
      disabled = false,
      clearLabel = 'Clear search',
      className,
      wrapperClassName,
      ...props
    },
    ref
  ) => {
    const hasValue = value !== undefined && value !== null && String(value).length > 0;

    return (
      <div className={cn('relative flex w-full items-center', wrapperClassName)}>
        <Search
          className="pointer-events-none absolute left-3 size-4 text-on-surface-muted"
          aria-hidden="true"
        />
        <Input
          ref={ref}
          type="search"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={cn('pl-9', hasValue || loading ? 'pr-10' : 'pr-3', className)}
          {...props}
        />
        {loading ? (
          <Loader2
            className="pointer-events-none absolute right-3 size-4 animate-spin text-on-surface-muted"
            aria-hidden="true"
          />
        ) : hasValue && onClear && !disabled ? (
          <button
            type="button"
            onClick={onClear}
            aria-label={clearLabel}
            className="absolute right-1.5 flex size-8 items-center justify-center rounded-sm text-on-surface-muted transition-colors duration-[var(--motion-state-change-duration)] hover:bg-surface-hover hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus pointer-coarse:size-10"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>
    );
  }
);
SearchInput.displayName = 'SearchInput';

export { SearchInput };
