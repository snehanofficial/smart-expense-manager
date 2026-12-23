import { ArrowDownLeft, ArrowUpRight, PiggyBank, Scale } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, parseMoneyToPaise } from '@/features/analytics/analytics.formatters';

export function DashboardSummaryCards({ summary }) {
  const { currency, incomeTotal, expenseTotal, balance, savings } = summary;
  const balancePaise = parseMoneyToPaise(balance);
  const savingsPaise = parseMoneyToPaise(savings);

  return (
    <section
      aria-label="Monthly financial overview"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      <Card className="border-border-subtle bg-surface">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-xs font-medium uppercase tracking-wider text-on-surface-muted">
            Total Income
          </CardTitle>
          <span className="inline-flex size-8 items-center justify-center rounded-sm bg-success-container text-success">
            <ArrowDownLeft className="size-4" aria-hidden="true" />
          </span>
        </CardHeader>
        <CardContent className="space-y-1">
          <p className="tabular-nums text-[28px] font-medium leading-[1.15] tracking-[-0.03em] text-on-surface">
            {formatCurrency(incomeTotal, currency)}
          </p>
          <p className="text-xs text-on-surface-secondary">Recorded income in selected month</p>
        </CardContent>
      </Card>

      <Card className="border-border-subtle bg-surface">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-xs font-medium uppercase tracking-wider text-on-surface-muted">
            Total Expenses
          </CardTitle>
          <span className="inline-flex size-8 items-center justify-center rounded-sm bg-danger-container text-danger">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </CardHeader>
        <CardContent className="space-y-1">
          <p className="tabular-nums text-[28px] font-medium leading-[1.15] tracking-[-0.03em] text-on-surface">
            {formatCurrency(expenseTotal, currency)}
          </p>
          <p className="text-xs text-on-surface-secondary">Recorded spending in selected month</p>
        </CardContent>
      </Card>

      <Card className="border-border-subtle bg-surface">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-xs font-medium uppercase tracking-wider text-on-surface-muted">
            Balance
          </CardTitle>
          <span className="inline-flex size-8 items-center justify-center rounded-sm bg-surface-raised text-primary">
            <Scale className="size-4" aria-hidden="true" />
          </span>
        </CardHeader>
        <CardContent className="space-y-1">
          <p
            className={`tabular-nums text-[28px] font-medium leading-[1.15] tracking-[-0.03em] ${
              balancePaise < 0n
                ? 'text-danger'
                : balancePaise > 0n
                  ? 'text-success'
                  : 'text-on-surface'
            }`}
          >
            {formatCurrency(balance, currency)}
          </p>
          <p className="text-xs text-on-surface-secondary">Total income minus total expenses</p>
        </CardContent>
      </Card>

      <Card className="border-border-subtle bg-surface">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-xs font-medium uppercase tracking-wider text-on-surface-muted">
            Savings
          </CardTitle>
          <span className="inline-flex size-8 items-center justify-center rounded-sm bg-info-container text-info">
            <PiggyBank className="size-4" aria-hidden="true" />
          </span>
        </CardHeader>
        <CardContent className="space-y-1">
          <p
            className={`tabular-nums text-[28px] font-medium leading-[1.15] tracking-[-0.03em] ${
              savingsPaise < 0n ? 'text-danger' : 'text-on-surface'
            }`}
          >
            {formatCurrency(savings, currency)}
          </p>
          <p className="text-xs text-on-surface-secondary">
            Calculated period surplus (not a bank balance)
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
