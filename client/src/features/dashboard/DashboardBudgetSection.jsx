import { Link } from 'react-router-dom';
import { PiggyBank } from 'lucide-react';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { formatCurrency, parseMoneyToPaise } from '@/features/analytics/analytics.formatters';

function renderStatusBadge(status) {
  if (status === 'danger') {
    return <StatusBadge variant="danger" label="Exceeded" />;
  }
  if (status === 'warning') {
    return <StatusBadge variant="warning" label="Approaching limit" />;
  }
  if (status === 'normal') {
    return <StatusBadge variant="success" label="On track" />;
  }
  return <StatusBadge variant="info" label="Not set" />;
}

function getProgressStatus(status) {
  if (status === 'danger') return 'over';
  if (status === 'warning') return 'warning';
  return 'normal';
}

export function DashboardBudgetSection({ budget, currency }) {
  const isUnset = !budget || budget.status === 'unset' || budget.overallLimit === null;
  const remainingPaise =
    budget?.remaining !== null && budget?.remaining !== undefined
      ? parseMoneyToPaise(budget.remaining)
      : 0n;

  return (
    <Card className="lg:col-span-6">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <CardTitle>Monthly Budget Progress</CardTitle>
          <CardDescription>
            Overall spending against your monthly limit and category caps.
          </CardDescription>
        </div>
        {renderStatusBadge(budget?.status ?? 'unset')}
      </CardHeader>

      <CardContent className="flex flex-col gap-5">
        {isUnset ? (
          <div className="flex flex-col items-start justify-between gap-4 rounded-sm border border-border-subtle bg-surface-sunken p-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm bg-surface-raised text-on-surface-muted">
                <PiggyBank className="size-4" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-0.5">
                <p className="type-body-md font-medium text-on-surface">
                  No monthly budget set for this period
                </p>
                <p className="type-body-sm text-on-surface-secondary">
                  Set an overall limit to track utilization and receive threshold alerts.
                </p>
              </div>
            </div>
            <Button asChild size="sm" variant="outline" className="shrink-0">
              <Link to="/budgets">Set budget</Link>
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-3 rounded-sm border border-border-subtle bg-surface-sunken p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-col gap-1">
                <p className="type-label-sm text-on-surface-muted">Spent vs limit</p>
                <p className="type-metric-sm font-semibold text-on-surface tabular-nums">
                  {formatCurrency(budget.totalSpent, currency)}{' '}
                  <span className="type-body-md font-normal text-on-surface-secondary">
                    / {formatCurrency(budget.overallLimit, currency)}
                  </span>
                </p>
              </div>
              <div className="flex flex-col gap-1 text-right">
                <p className="type-label-sm text-on-surface-muted">Remaining</p>
                <p
                  className={`type-data-md font-semibold tabular-nums ${
                    remainingPaise < 0n ? 'text-danger' : 'text-success'
                  }`}
                >
                  {formatCurrency(budget.remaining, currency)}
                </p>
              </div>
            </div>

            <Progress
              value={Number(budget.utilizationPercent ?? 0)}
              status={getProgressStatus(budget.status)}
              aria-label={`Overall budget utilization ${budget.utilizationPercent ?? 0}%`}
            />

            <div className="flex items-center justify-between type-body-sm text-on-surface-secondary">
              <span className="tabular-nums">{budget.utilizationPercent ?? '0.00'}% utilized</span>
              <Link
                to="/budgets"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                Manage budgets
              </Link>
            </div>
          </div>
        )}

        {budget?.categories && budget.categories.length > 0 ? (
          <div className="flex flex-col gap-3">
            <h3 className="type-label-md text-on-surface-secondary">Category budgets</h3>
            <ul className="flex flex-col gap-3">
              {budget.categories.map((cat) => {
                const catRemainingPaise = parseMoneyToPaise(cat.remaining);
                return (
                  <li
                    key={cat.categoryId}
                    className="flex flex-col gap-2 rounded-sm border border-border-subtle bg-surface-sunken px-3.5 py-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="type-body-md font-medium text-on-surface">
                          {cat.categoryName}
                        </span>
                        {renderStatusBadge(cat.status)}
                      </div>
                      <span
                        className={`type-data-md tabular-nums ${
                          catRemainingPaise < 0n ? 'text-danger' : 'text-on-surface-secondary'
                        }`}
                      >
                        {formatCurrency(cat.remaining, currency)} left
                      </span>
                    </div>
                    <Progress
                      value={Number(cat.utilizationPercent ?? 0)}
                      status={getProgressStatus(cat.status)}
                      aria-label={`${cat.categoryName} budget utilization ${cat.utilizationPercent}%`}
                    />
                    <div className="flex items-center justify-between type-body-sm text-on-surface-muted tabular-nums">
                      <span>
                        {formatCurrency(cat.spent, currency)} /{' '}
                        {formatCurrency(cat.limit, currency)}
                      </span>
                      <span>{cat.utilizationPercent}%</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
