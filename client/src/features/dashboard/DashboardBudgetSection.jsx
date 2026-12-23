import { Link } from 'react-router-dom';
import { PiggyBank } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { formatCurrency, parseMoneyToPaise } from '@/features/analytics/analytics.formatters';

function getStatusBadge(status) {
  if (status === 'danger') {
    return <Badge variant="danger">Exceeded</Badge>;
  }
  if (status === 'warning') {
    return <Badge variant="warning">Approaching limit</Badge>;
  }
  if (status === 'normal') {
    return <Badge variant="success">On track</Badge>;
  }
  return <Badge variant="outline">Not set</Badge>;
}

function getIndicatorClass(status) {
  if (status === 'danger') return 'bg-danger';
  if (status === 'warning') return 'bg-warning';
  return 'bg-primary';
}

export function DashboardBudgetSection({ budget, currency }) {
  const isUnset = !budget || budget.status === 'unset' || budget.overallLimit === null;
  const remainingPaise =
    budget?.remaining !== null && budget?.remaining !== undefined
      ? parseMoneyToPaise(budget.remaining)
      : 0n;

  return (
    <Card className="border-border-subtle bg-surface lg:col-span-6">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle className="text-base font-semibold text-on-surface">
            Monthly Budget Progress
          </CardTitle>
          <CardDescription className="text-xs text-on-surface-secondary">
            Overall spending against your monthly limit and category caps.
          </CardDescription>
        </div>
        {getStatusBadge(budget?.status ?? 'unset')}
      </CardHeader>

      <CardContent className="space-y-5">
        {isUnset ? (
          <div className="flex flex-col items-start justify-between gap-4 rounded-md border border-border-subtle bg-surface-sunken p-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm bg-surface-raised text-on-surface-muted">
                <PiggyBank className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-medium text-on-surface">
                  No monthly budget set for this period
                </p>
                <p className="mt-0.5 text-xs text-on-surface-secondary">
                  Set an overall limit to track utilization and receive threshold alerts.
                </p>
              </div>
            </div>
            <Button asChild size="sm" variant="outline" className="min-h-10 shrink-0">
              <Link to="/budgets">Set budget</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-3 rounded-md border border-border-subtle bg-surface-sunken p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-on-surface-muted">Spent vs Limit</p>
                <p className="tabular-nums mt-1 text-lg font-semibold text-on-surface">
                  {formatCurrency(budget.totalSpent, currency)}{' '}
                  <span className="text-sm font-normal text-on-surface-secondary">
                    / {formatCurrency(budget.overallLimit, currency)}
                  </span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-medium text-on-surface-muted">Remaining</p>
                <p
                  className={`tabular-nums mt-1 text-sm font-semibold ${
                    remainingPaise < 0n ? 'text-danger' : 'text-success'
                  }`}
                >
                  {formatCurrency(budget.remaining, currency)}
                </p>
              </div>
            </div>

            <Progress
              value={Number(budget.utilizationPercent ?? 0)}
              indicatorClassName={getIndicatorClass(budget.status)}
              aria-label={`Overall budget utilization ${budget.utilizationPercent ?? 0}%`}
            />

            <div className="flex items-center justify-between text-xs text-on-surface-secondary">
              <span className="tabular-nums">{budget.utilizationPercent ?? '0.00'}% utilized</span>
              <Link
                to="/budgets"
                className="font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
              >
                Manage budgets
              </Link>
            </div>
          </div>
        )}

        {budget?.categories && budget.categories.length > 0 ? (
          <div className="space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-wider text-on-surface-muted">
              Category Budgets
            </h3>
            <ul className="space-y-3">
              {budget.categories.map((cat) => {
                const catRemainingPaise = parseMoneyToPaise(cat.remaining);
                return (
                  <li
                    key={cat.categoryId}
                    className="space-y-2 rounded-md border border-border-subtle bg-surface-sunken px-3.5 py-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-on-surface">
                          {cat.categoryName}
                        </span>
                        {getStatusBadge(cat.status)}
                      </div>
                      <span
                        className={`tabular-nums text-xs font-medium ${
                          catRemainingPaise < 0n ? 'text-danger' : 'text-on-surface-secondary'
                        }`}
                      >
                        {formatCurrency(cat.remaining, currency)} left
                      </span>
                    </div>
                    <Progress
                      value={Number(cat.utilizationPercent ?? 0)}
                      indicatorClassName={getIndicatorClass(cat.status)}
                      aria-label={`${cat.categoryName} budget utilization ${cat.utilizationPercent}%`}
                    />
                    <div className="flex items-center justify-between text-xs text-on-surface-muted tabular-nums">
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
