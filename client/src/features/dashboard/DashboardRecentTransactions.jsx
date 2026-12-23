import { Link } from 'react-router-dom';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { TransactionRow } from '@/components/common/TransactionRow';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/features/analytics/analytics.formatters';
import { formatDateOnly } from '@/lib/format';

export function DashboardRecentTransactions({ transactions, currency }) {
  return (
    <Card className="lg:col-span-7">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Latest expenses and income recorded in this month.</CardDescription>
        </div>
        <div className="flex shrink-0 items-center gap-3 type-label-md">
          <Link to="/expenses" className="text-primary underline-offset-4 hover:underline">
            Expenses
          </Link>
          <Link to="/income" className="text-primary underline-offset-4 hover:underline">
            Income
          </Link>
        </div>
      </CardHeader>

      <CardContent>
        {!transactions || transactions.length === 0 ? (
          <div className="rounded-sm border border-border-subtle bg-surface-sunken p-6 text-center type-body-md text-on-surface-secondary">
            No transactions recorded for this month yet.
          </div>
        ) : (
          <ul className="overflow-hidden rounded-sm border border-border-subtle bg-surface-sunken">
            {transactions.map((tx) => {
              const isIncome = tx.type === 'income';
              return (
                <li
                  key={`${tx.type}-${tx.id}`}
                  className="border-b border-border-subtle last:border-b-0"
                >
                  <TransactionRow
                    icon={isIncome ? ArrowDownLeft : ArrowUpRight}
                    iconContainerClassName={
                      isIncome
                        ? 'bg-success-container text-success'
                        : 'bg-danger-container text-danger'
                    }
                    title={tx.description || tx.categoryName}
                    metadata={tx.categoryName}
                    date={formatDateOnly(tx.date)}
                    amountFormatted={formatCurrency(tx.amount, currency)}
                    type={tx.type}
                    className="border-b-0"
                  />
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
