import { Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { formatDateOnly, formatMoneyString, getCategoryIcon } from './transaction-utils';

export function TransactionListSkeleton({ rows = 5 }) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading transactions"
      className="overflow-hidden rounded-lg border border-border-subtle bg-surface-raised"
    >
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="flex min-h-16 items-center gap-3 border-b border-border-subtle px-4 py-3 last:border-b-0"
        >
          <Skeleton className="size-10 shrink-0 rounded-sm" />
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-4 w-44 max-w-[60%]" />
            <Skeleton className="h-3 w-28" />
          </div>
          <Skeleton className="hidden h-4 w-24 md:block" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-8 w-16" />
        </div>
      ))}
    </div>
  );
}

export function TransactionList({
  items = [],
  kind = 'expense',
  currency = 'INR',
  isFetching = false,
  onEdit,
  onDelete,
}) {
  const isIncome = kind === 'income';
  const signedPrefix = isIncome ? '+' : '−';

  return (
    <div
      className={cn(
        'overflow-hidden rounded-lg border border-border-subtle bg-surface-raised transition-opacity duration-[var(--motion-state-change-duration)]',
        isFetching && 'opacity-80'
      )}
    >
      <ul aria-label={isIncome ? 'Income transactions' : 'Expense transactions'}>
        {items.map((item) => {
          const Icon = getCategoryIcon(item.categoryName);
          const title = item.description?.trim() || item.categoryName || 'Uncategorized';
          const amountFormatted = formatMoneyString(item.amount, currency);

          return (
            <li
              key={item.id}
              className="flex min-h-16 flex-wrap items-center gap-3 border-b border-border-subtle px-4 py-3 transition-colors duration-[var(--motion-state-change-duration)] last:border-b-0 hover:bg-surface-hover sm:flex-nowrap"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <div
                  className={cn(
                    'flex size-10 shrink-0 items-center justify-center rounded-sm border border-border-subtle',
                    isIncome
                      ? 'bg-success-subtle text-success'
                      : 'bg-surface-sunken text-on-surface-secondary'
                  )}
                  aria-hidden="true"
                >
                  <Icon className="size-[18px]" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate type-body-md font-medium text-on-surface">{title}</p>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 type-body-sm text-on-surface-muted">
                    <span className="truncate">{item.categoryName || 'Uncategorized'}</span>
                    <span aria-hidden="true" className="md:hidden">
                      ·
                    </span>
                    <span className="tabular-nums md:hidden">{formatDateOnly(item.date)}</span>
                  </div>
                </div>
              </div>

              <span className="hidden shrink-0 type-data-md text-on-surface-muted tabular-nums md:inline">
                {formatDateOnly(item.date)}
              </span>

              <div className="shrink-0 text-right sm:min-w-[110px]">
                <span
                  className={cn(
                    'type-data-md font-medium whitespace-nowrap tabular-nums',
                    isIncome ? 'text-success' : 'text-on-surface'
                  )}
                >
                  {signedPrefix}
                  {amountFormatted}
                </span>
                <span className="sr-only">{isIncome ? ' income' : ' expense'}</span>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-9 text-on-surface-secondary hover:text-on-surface"
                  onClick={() => onEdit?.(item)}
                  aria-label={`Edit ${title}`}
                >
                  <Pencil className="size-4" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-9 text-on-surface-secondary hover:text-danger"
                  onClick={() => onDelete?.(item)}
                  aria-label={`Delete ${title}`}
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
