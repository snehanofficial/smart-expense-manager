import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { formatMoneyString } from '@/lib/format';
import { useProjection } from './useForesight';

function confidenceToBadgeVariant(level) {
  if (level === 'strong') return 'success';
  if (level === 'reasonable') return 'info';
  if (level === 'preliminary') return 'warning';
  return 'info';
}

export function DashboardOutlookSection({ currency = 'INR' }) {
  const { data, isPending, isError } = useProjection({ horizonDays: 30 });

  if (isError) {
    return null;
  }

  const primaryValue = data
    ? data.openingBalance.reliable
      ? data.summary.projectedClosingBalance
      : data.summary.projectedNetCashFlow
    : null;
  const primaryLabel = data?.openingBalance.reliable
    ? 'Projected 30-day balance'
    : 'Projected 30-day net cash flow';
  const atRiskBudgets = (data?.budgetForecasts ?? []).filter(
    (bf) => bf.status === 'projected_overrun' || bf.status === 'exceeded'
  );
  const savingsProjection = data?.savingsProjection ?? null;
  const keyChangeNote = data?.summary?.reserveBreachDate
    ? `Projected balance dips below your minimum reserve on ${data.summary.reserveBreachDate}.`
    : atRiskBudgets.length > 0
      ? `${atRiskBudgets[0].categoryName} budget is ${atRiskBudgets[0].status === 'exceeded' ? 'exceeded' : 'projected to overrun'} at the current pace.`
      : data?.confidence?.assumptions?.[0] ?? null;

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle>30-day financial outlook</CardTitle>
            {!isPending && data ? (
              <StatusBadge
                variant={confidenceToBadgeVariant(data.confidence.level)}
                label={`Confidence: ${data.confidence.level}`}
              />
            ) : null}
          </div>
          <CardDescription>
            Forecasted from your recent spending and confirmed upcoming obligations.
          </CardDescription>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Button asChild size="sm" variant="secondary">
            <Link to="/outlook?tab=simulator">Can I afford this?</Link>
          </Button>
          <Button asChild size="sm" variant="outline">
            <Link to="/outlook">
              <span>Open outlook</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        {isPending ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-busy="true">
            <Skeleton className="h-20 w-full rounded-sm" />
            <Skeleton className="h-20 w-full rounded-sm" />
            <Skeleton className="h-20 w-full rounded-sm" />
            <Skeleton className="h-20 w-full rounded-sm" />
          </div>
        ) : !data ? (
          <div className="flex flex-col items-start justify-between gap-4 rounded-sm border border-border-subtle bg-surface-sunken p-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm bg-surface-raised text-on-surface-muted">
                <Compass className="size-4" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-0.5">
                <p className="type-body-md font-medium text-on-surface">
                  No forecast available yet
                </p>
                <p className="type-body-sm text-on-surface-secondary">
                  Add recent transactions or confirm upcoming obligations to build your 30-day projection.
                </p>
              </div>
            </div>
            <Button asChild size="sm" variant="outline" className="shrink-0">
              <Link to="/outlook">Configure</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Link
                to="/outlook"
                className="flex flex-col gap-1 rounded-sm border border-border-subtle bg-surface-sunken p-4 transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus"
              >
                <p className="type-label-md text-on-surface-secondary">{primaryLabel}</p>
                <p className="type-metric-sm tabular-nums text-on-surface">
                  {formatMoneyString(primaryValue, data.currency || currency)}
                </p>
              </Link>
              <Link
                to="/outlook?tab=obligations"
                className="flex flex-col gap-1 rounded-sm border border-border-subtle bg-surface-sunken p-4 transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus"
              >
                <p className="type-label-md text-on-surface-secondary">
                  Confirmed obligations
                </p>
                <p className="type-metric-sm tabular-nums text-on-surface">
                  {formatMoneyString(
                    data.summary.totalConfirmedObligations,
                    data.currency || currency
                  )}
                </p>
              </Link>
              <Link
                to="/budgets"
                className="flex flex-col gap-1 rounded-sm border border-border-subtle bg-surface-sunken p-4 transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus"
              >
                <p className="type-label-md text-on-surface-secondary">Budgets at risk</p>
                <p className="type-metric-sm tabular-nums text-on-surface">
                  {atRiskBudgets.length}{' '}
                  {atRiskBudgets.length === 1 ? 'category' : 'categories'}
                </p>
              </Link>
              <Link
                to="/outlook"
                className="flex flex-col gap-1 rounded-sm border border-border-subtle bg-surface-sunken p-4 transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus"
              >
                <p className="type-label-md text-on-surface-secondary">
                  Estimated monthly savings
                </p>
                <p className="type-metric-sm tabular-nums text-on-surface">
                  {savingsProjection
                    ? formatMoneyString(
                        savingsProjection.estimatedMonthlySavings,
                        data.currency || currency
                      )
                    : 'Not available'}
                </p>
              </Link>
            </div>
            {keyChangeNote ? (
              <p className="type-body-sm text-on-surface-secondary">{keyChangeNote}</p>
            ) : null}
          </>
        )}
      </CardContent>
    </Card>
  );
}
