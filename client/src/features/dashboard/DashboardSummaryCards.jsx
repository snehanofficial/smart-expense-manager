import { ArrowDownLeft, ArrowUpRight, PiggyBank, Scale } from 'lucide-react';
import { SummaryMetricCard } from '@/components/common/SummaryMetricCard';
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
      <SummaryMetricCard
        label="Total Income"
        icon={ArrowDownLeft}
        iconContainerClassName="bg-success-container text-success"
        value={formatCurrency(incomeTotal, currency)}
        footer={
          <p className="type-body-sm text-on-surface-secondary">
            Recorded income in selected month
          </p>
        }
      />

      <SummaryMetricCard
        label="Total Expenses"
        icon={ArrowUpRight}
        iconContainerClassName="bg-danger-container text-danger"
        value={formatCurrency(expenseTotal, currency)}
        footer={
          <p className="type-body-sm text-on-surface-secondary">
            Recorded spending in selected month
          </p>
        }
      />

      <SummaryMetricCard
        label="Balance"
        icon={Scale}
        iconContainerClassName="bg-surface-raised text-primary"
        value={formatCurrency(balance, currency)}
        valueClassName={
          balancePaise < 0n ? 'text-danger' : balancePaise > 0n ? 'text-success' : 'text-on-surface'
        }
        footer={
          <p className="type-body-sm text-on-surface-secondary">
            Total income minus total expenses
          </p>
        }
      />

      <SummaryMetricCard
        label="Savings"
        icon={PiggyBank}
        iconContainerClassName="bg-info-container text-info"
        value={formatCurrency(savings, currency)}
        valueClassName={savingsPaise < 0n ? 'text-danger' : 'text-on-surface'}
        footer={
          <p className="type-body-sm text-on-surface-secondary">
            Calculated period surplus (not a bank balance)
          </p>
        }
      />
    </section>
  );
}
