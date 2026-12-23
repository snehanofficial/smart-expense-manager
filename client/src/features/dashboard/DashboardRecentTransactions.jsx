import { Link } from 'react-router-dom';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/features/analytics/analytics.formatters';

export function DashboardRecentTransactions({ transactions, currency }) {
  return (
    <Card className="border-border-subtle bg-surface lg:col-span-7">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle className="text-base font-semibold text-on-surface">
            Recent Transactions
          </CardTitle>
          <CardDescription className="text-xs text-on-surface-secondary">
            Latest expenses and income recorded in this month.
          </CardDescription>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <Link
            to="/expenses"
            className="font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
          >
            Expenses
          </Link>
          <Link
            to="/income"
            className="font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
          >
            Income
          </Link>
        </div>
      </CardHeader>

      <CardContent>
        {!transactions || transactions.length === 0 ? (
          <div className="rounded-md border border-border-subtle bg-surface-sunken p-6 text-center text-sm text-on-surface-secondary">
            No transactions recorded for this month yet.
          </div>
        ) : (
          <ul className="divide-y divide-border-subtle rounded-md border border-border-subtle bg-surface-sunken">
            {transactions.map((tx) => {
              const isIncome = tx.type === 'income';
              return (
                <li
                  key={`${tx.type}-${tx.id}`}
                  className="flex items-center justify-between gap-3 px-4 py-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`inline-flex size-8 shrink-0 items-center justify-center rounded-sm ${
                        isIncome
                          ? 'bg-success-container text-success'
                          : 'bg-danger-container text-danger'
                      }`}
                    >
                      {isIncome ? (
                        <ArrowDownLeft className="size-4" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate text-sm font-medium text-on-surface">
                          {tx.description || tx.categoryName}
                        </p>
                        <Badge variant="default" className="text-[11px]">
                          {tx.categoryName}
                        </Badge>
                      </div>
                      <p className="tabular-nums mt-0.5 text-xs text-on-surface-muted">{tx.date}</p>
                    </div>
                  </div>
                  <p
                    className={`tabular-nums shrink-0 text-sm font-semibold ${
                      isIncome ? 'text-success' : 'text-on-surface'
                    }`}
                  >
                    {isIncome ? '+' : '-'}
                    {formatCurrency(tx.amount, currency)}
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
