import { Link } from 'react-router-dom';
import { ArrowRight, Lightbulb } from 'lucide-react';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getConfidenceVariant } from '@/features/opportunities/opportunities.utils';
import { useSavingOpportunities } from '@/features/opportunities/useSavingOpportunities';
import { formatMoneyString } from '@/lib/format';

export function DashboardOpportunitiesSection({ month, currency = 'INR' }) {
  const { data, isPending, isError } = useSavingOpportunities({ month });

  // Gracefully hide nothing or show compact empty/loading without disrupting dashboard cards.
  if (isError) {
    return null;
  }

  const activeOpportunities = (data?.opportunities ?? []).filter(
    (opp) => opp.status !== 'DISMISSED'
  );
  const topOpportunities = activeOpportunities.slice(0, 2);
  const totalMonthly = data?.summary?.totalEstimatedMonthlySavings ?? '0.00';

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle>Opportunities to Save</CardTitle>
            {!isPending && activeOpportunities.length > 0 ? (
              <Badge variant="default" className="tabular-nums">
                {formatMoneyString(totalMonthly, currency)}/mo est.
              </Badge>
            ) : null}
          </div>
          <CardDescription>
            Estimated opportunities from your spending patterns, not guaranteed savings.
          </CardDescription>
        </div>

        <Button asChild size="sm" variant="outline" className="shrink-0">
          <Link to="/opportunities">
            <span>View all opportunities</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </Button>
      </CardHeader>

      <CardContent>
        {isPending ? (
          <div className="grid gap-3 md:grid-cols-2" aria-busy="true">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        ) : topOpportunities.length === 0 ? (
          <div className="flex flex-col items-start justify-between gap-4 rounded-sm border border-border-subtle bg-surface-sunken p-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm bg-surface-raised text-on-surface-muted">
                <Lightbulb className="size-4" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-0.5">
                <p className="type-body-md font-medium text-on-surface">
                  No opportunities identified for this month yet
                </p>
                <p className="type-body-sm text-on-surface-secondary">
                  Add a few more expenses or configure a monthly budget to unlock personalized
                  savings suggestions.
                </p>
              </div>
            </div>
            <Button asChild size="sm" variant="outline" className="shrink-0">
              <Link to="/opportunities">Explore</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {topOpportunities.map((opp) => (
              <Link
                key={opp.id}
                to="/opportunities"
                className="flex flex-col justify-between gap-2.5 rounded-sm border border-border-subtle bg-surface-sunken p-4 transition-colors hover:border-border-default hover:bg-surface-hover"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <span className="type-body-md font-medium text-on-surface">{opp.title}</span>
                  <StatusBadge
                    variant={getConfidenceVariant(opp.confidence)}
                    label={opp.confidenceLabel}
                  />
                </div>
                <p className="line-clamp-2 type-body-sm text-on-surface-secondary">
                  {opp.suggestedAction}
                </p>
                <div className="flex items-center justify-between gap-2 type-body-sm tabular-nums">
                  <span className="text-on-surface-muted">
                    {opp.categoryName || 'Monthly Budget'}
                  </span>
                  <span className="font-semibold text-primary">
                    Save ~{formatMoneyString(opp.estimatedMonthlySavings, currency)}/mo
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
