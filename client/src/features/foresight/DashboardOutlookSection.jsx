import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatMoneyString } from '@/lib/format';
import { useProjection } from './useForesight';

export function DashboardOutlookSection({ currency = 'INR' }) {
  const { data, isPending, isError } = useProjection({ horizonDays: 30 });

  if (isPending || isError || !data) {
    return null;
  }

  const primaryValue = data.openingBalance.reliable
    ? data.summary.projectedClosingBalance
    : data.summary.projectedNetCashFlow;
  const primaryLabel = data.openingBalance.reliable
    ? 'Projected 30-day balance'
    : 'Projected 30-day net cash flow';
  const atRiskBudgets = (data.budgetForecasts ?? []).filter(
    (bf) => bf.status === 'projected_overrun' || bf.status === 'exceeded'
  );

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <Compass className="mt-0.5 size-5 text-primary" aria-hidden="true" />
          <div>
            <CardTitle>30-day financial outlook</CardTitle>
            <CardDescription>
              Forecasted from your recent spending and confirmed upcoming obligations.
            </CardDescription>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="default">Confidence: {data.confidence.level}</Badge>
          <Button asChild size="sm" variant="outline">
            <Link to="/outlook" className="gap-1.5">
              Open outlook & simulator
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-3">
        <div>
          <p className="type-body-sm text-on-surface-secondary">{primaryLabel}</p>
          <p className="type-title-md tabular-nums text-on-surface">
            {formatMoneyString(primaryValue, data.currency || currency)}
          </p>
        </div>
        <div>
          <p className="type-body-sm text-on-surface-secondary">Upcoming confirmed obligations</p>
          <p className="type-title-md tabular-nums text-on-surface">
            {formatMoneyString(data.summary.totalConfirmedObligations, data.currency || currency)}
          </p>
        </div>
        <div>
          <p className="type-body-sm text-on-surface-secondary">Budgets at risk</p>
          <p className="type-title-md tabular-nums text-on-surface">
            {atRiskBudgets.length} {atRiskBudgets.length === 1 ? 'category' : 'categories'}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
