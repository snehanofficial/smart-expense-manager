import { Repeat } from 'lucide-react';
import { StatusBadge } from '@/components/common/StatusBadge';
import { cn } from '@/lib/utils';

export function TransactionRow({
  icon: Icon,
  iconContainerClassName,
  title,
  metadata,
  date,
  account,
  amountFormatted,
  type = 'expense',
  status,
  recurring = false,
  selected = false,
  disabled = false,
  actions,
  onClick,
  className,
}) {
  const isIncome = type === 'income';
  const signedPrefix = isIncome ? '+' : '−';
  const amountColor = disabled
    ? 'text-on-surface-disabled'
    : isIncome
      ? 'text-success'
      : 'text-on-surface';

  const statusBadge =
    status === 'pending'
      ? { variant: 'warning', label: 'Pending' }
      : status === 'failed'
        ? { variant: 'danger', label: 'Failed' }
        : null;

  const content = (
    <>
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-sm border border-border-subtle bg-surface-raised',
            disabled ? 'text-on-surface-disabled' : 'text-on-surface-secondary',
            !disabled && iconContainerClassName
          )}
          aria-hidden="true"
        >
          {Icon ? <Icon className="size-[18px]" /> : null}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                'truncate type-body-md font-medium',
                disabled ? 'text-on-surface-disabled' : 'text-on-surface'
              )}
            >
              {title}
            </span>
            {recurring ? (
              <span
                className="inline-flex items-center gap-1 type-label-sm text-on-surface-muted"
                title="Recurring transaction"
              >
                <Repeat className="size-3" aria-hidden="true" />
                <span className="sr-only">Recurring</span>
              </span>
            ) : null}
            {statusBadge ? (
              <StatusBadge variant={statusBadge.variant} label={statusBadge.label} />
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 type-body-sm text-on-surface-muted">
            {metadata ? <span className="truncate">{metadata}</span> : null}
            {date ? <span className="tabular-nums md:hidden">{date}</span> : null}
            {account ? <span className="truncate md:hidden">{account}</span> : null}
          </div>
        </div>
      </div>

      {date ? (
        <span className="hidden shrink-0 type-data-md text-on-surface-muted tabular-nums md:inline">
          {date}
        </span>
      ) : null}

      {account ? (
        <span className="hidden max-w-[140px] shrink-0 truncate type-body-sm text-on-surface-secondary lg:inline">
          {account}
        </span>
      ) : null}

      <div className="shrink-0 text-right sm:min-w-[104px]">
        <span className={cn('type-data-md whitespace-nowrap tabular-nums', amountColor)}>
          {signedPrefix}
          {amountFormatted}
        </span>
        <span className="sr-only">{isIncome ? ' income' : ' expense'}</span>
      </div>

      {actions ? <div className="flex shrink-0 items-center gap-1">{actions}</div> : null}
    </>
  );

  const rowClasses = cn(
    'flex min-h-14 w-full flex-wrap items-center gap-3 border-b border-border-subtle px-3 py-2.5 text-left transition-colors duration-[var(--motion-state-change-duration)] ease-out last:border-b-0 sm:flex-nowrap',
    disabled
      ? 'pointer-events-none text-on-surface-disabled'
      : selected
        ? 'bg-surface-selected border-l-2 border-l-primary'
        : onClick
          ? 'hover:bg-surface-hover active:bg-surface-pressed focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-border-focus'
          : 'hover:bg-surface-hover',
    className
  );

  if (onClick && !disabled && !actions) {
    return (
      <button type="button" onClick={onClick} aria-pressed={selected} className={rowClasses}>
        {content}
      </button>
    );
  }

  return (
    <div data-state={selected ? 'selected' : undefined} className={rowClasses}>
      {content}
    </div>
  );
}
