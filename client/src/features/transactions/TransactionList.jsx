import { Pencil, Trash2 } from 'lucide-react';
import { TransactionRow } from '@/components/common/TransactionRow';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { formatDateOnly, formatMoneyString, getCategoryIcon } from './transaction-utils';

export function TransactionListSkeleton({ rows = 5 }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading transactions"
      className="overflow-hidden rounded-lg border border-border-subtle bg-surface"
    >
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="flex min-h-16 items-center gap-3 border-b border-border-subtle px-4 py-3 last:border-b-0"
        >
          <Skeleton className="size-10 shrink-0 rounded-sm" />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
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

  return (
    <div
      className={cn(
        'overflow-hidden rounded-lg border border-border-subtle bg-surface transition-opacity duration-[var(--motion-state-change-duration)]',
        isFetching && 'opacity-80'
      )}
    >
      <ul aria-label={isIncome ? 'Income transactions' : 'Expense transactions'}>
        {items.map((item) => {
          const Icon = getCategoryIcon(item.categoryName);
          const title = item.description?.trim() || item.categoryName || 'Uncategorized';

          return (
            <li key={item.id} className="border-b border-border-subtle last:border-b-0">
              <TransactionRow
                icon={Icon}
                iconContainerClassName={
                  isIncome
                    ? 'bg-success-container text-success'
                    : 'bg-surface-sunken text-on-surface-secondary'
                }
                title={title}
                metadata={item.categoryName || 'Uncategorized'}
                date={formatDateOnly(item.date)}
                amountFormatted={formatMoneyString(item.amount, currency)}
                type={kind}
                className="min-h-16 border-b-0 px-4 py-3"
                actions={
                  <>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-9 text-on-surface-secondary hover:text-on-surface pointer-coarse:size-11"
                      onClick={() => onEdit?.(item)}
                      aria-label={`Edit ${title}`}
                    >
                      <Pencil className="size-4" aria-hidden="true" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-9 text-on-surface-secondary hover:text-danger pointer-coarse:size-11"
                      onClick={() => onDelete?.(item)}
                      aria-label={`Delete ${title}`}
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </Button>
                  </>
                }
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
