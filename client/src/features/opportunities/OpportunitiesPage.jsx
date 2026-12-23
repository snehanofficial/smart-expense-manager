import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Loader2, TrendingDown } from 'lucide-react';
import { DatePicker } from '@/components/common/DatePicker';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { InlineAlert } from '@/components/common/InlineAlert';
import { LoadingState } from '@/components/common/LoadingState';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { PeriodNavigator } from '@/components/common/PeriodNavigator';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getDefaultMonthKey, shiftMonthKey } from '@/features/analytics/analytics.formatters';
import { dateOnlyToLocalDate, dateToDateOnly, formatMoneyString } from '@/lib/format';
import { groupOpportunities } from './opportunities.utils';
import { OpportunityCard } from './OpportunityCard';
import { OpportunityDetailDialog } from './OpportunityDetailDialog';
import { OpportunitySummaryCards } from './OpportunitySummaryCards';
import { useSavingOpportunities, useUpdateSavingOpportunity } from './useSavingOpportunities';

export function OpportunitiesPage() {
  const [month, setMonth] = useState(() => getDefaultMonthKey());
  const [showDismissed, setShowDismissed] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);

  const { data, isPending, isFetching, isError, error, refetch } = useSavingOpportunities({
    month,
  });
  const updateMutation = useUpdateSavingOpportunity({ month });

  const handleUpdate = (id, payload) => {
    updateMutation.mutate(
      { id, payload },
      {
        onSuccess: (updated) => {
          setSelectedOpportunity((current) =>
            current && current.id === id
              ? {
                  ...current,
                  status: updated.status,
                  feedback: updated.feedback,
                }
              : current
          );
        },
      }
    );
  };

  const allOpportunities = data?.opportunities ?? [];
  const visibleOpportunities = showDismissed
    ? allOpportunities
    : allOpportunities.filter((opp) => opp.status !== 'DISMISSED');
  const groupedSections = groupOpportunities(visibleOpportunities);
  const trackedProgress = data?.trackedProgress ?? [];
  const dismissedCount = data?.summary?.dismissedCount ?? 0;

  return (
    <PageContainer className="flex flex-col gap-6">
      <PageHeader
        className="mb-0"
        title="Money-Saving Opportunities"
        description="Personalized, data-driven suggestions calculated from your recorded expenses, budgets, and savings goals."
        actions={
          <div className="flex flex-wrap items-center gap-3">
            {isFetching && !isPending ? (
              <StatusBadge variant="info" label="Updating…" icon={Loader2} />
            ) : null}
            <PeriodNavigator
              ariaLabel="Select analysis month"
              previousLabel="Previous month"
              nextLabel="Next month"
              onPrevious={() => setMonth((current) => shiftMonthKey(current, -1))}
              onNext={() => setMonth((current) => shiftMonthKey(current, 1))}
            >
              <DatePicker
                mode="month"
                value={dateOnlyToLocalDate(`${month}-01`)}
                onChange={(date) => {
                  const key = dateToDateOnly(date).slice(0, 7);
                  if (key) setMonth(key);
                }}
                ariaLabel="Select month"
                className="h-9 min-w-[152px] justify-center border-0 bg-transparent px-2 text-on-surface hover:bg-surface-hover focus-visible:outline-offset-[-2px]"
              />
            </PeriodNavigator>
          </div>
        }
      />

      <InlineAlert
        variant="info"
        message="Potential savings are estimates based on your spending history, not guaranteed savings or money already set aside. No budgets, transactions, or savings goals are modified automatically."
      />

      {isPending ? <LoadingState label="Analysing your spending patterns…" /> : null}

      {isError && !data ? (
        <ErrorState
          title="Unable to load saving opportunities"
          description={error?.message || 'Your saved financial records are unaffected. Try again.'}
          onRetry={() => refetch()}
        />
      ) : null}

      {!isPending && data ? (
        <div
          className={`flex flex-col gap-6 transition-opacity duration-150 ${isFetching ? 'opacity-80' : 'opacity-100'}`}
          aria-busy={isFetching || undefined}
        >
          <OpportunitySummaryCards summary={data.summary} currency={data.currency} />

          {trackedProgress.length > 0 ? (
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <TrendingDown className="size-4 text-primary" aria-hidden="true" />
                  <CardTitle>Tracked Opportunity Progress</CardTitle>
                </div>
                <CardDescription>
                  Observed spending changes compared against your prior baseline.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {trackedProgress.map((item) => {
                  const reduced = !String(item.tracking.observedReduction).startsWith('-');
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col gap-2 rounded-sm border border-border-subtle bg-surface-sunken p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="type-body-md font-medium text-on-surface">
                            {item.title}
                          </span>
                          <StatusBadge
                            variant={item.status === 'ACHIEVED' ? 'success' : 'warning'}
                            icon={item.status === 'ACHIEVED' ? CheckCircle2 : undefined}
                            label={item.status === 'ACHIEVED' ? 'Achieved' : 'In progress'}
                          />
                        </div>
                        <p className="type-body-sm text-on-surface-secondary">
                          {item.tracking.statusMessage}
                        </p>
                      </div>
                      <div className="shrink-0 text-left sm:text-right">
                        <p className="type-label-sm text-on-surface-muted">Observed change</p>
                        <p
                          className={`type-data-md font-semibold tabular-nums ${reduced ? 'text-success' : 'text-danger'}`}
                        >
                          {reduced ? '-' : '+'}
                          {formatMoneyString(
                            String(item.tracking.observedReduction).replace('-', ''),
                            data.currency
                          )}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          ) : null}

          {groupedSections.length === 0 ? (
            <EmptyState
              title={
                allOpportunities.length === 0
                  ? 'No saving opportunities identified yet'
                  : 'All opportunities for this month are dismissed'
              }
              description={
                allOpportunities.length === 0
                  ? 'Record a few expenses across categories or configure a monthly budget so we can analyse your patterns and surface realistic savings ideas.'
                  : 'You can restore dismissed opportunities at any time to review or track them.'
              }
              action={
                allOpportunities.length === 0 ? (
                  <>
                    <Button asChild size="sm" variant="secondary">
                      <Link to="/expenses">Add expense</Link>
                    </Button>
                    <Button asChild size="sm" variant="outline">
                      <Link to="/budgets">Set budget</Link>
                    </Button>
                  </>
                ) : (
                  <Button size="sm" variant="outline" onClick={() => setShowDismissed(true)}>
                    Show dismissed ({dismissedCount})
                  </Button>
                )
              }
            />
          ) : (
            <div className="flex flex-col gap-6">
              {groupedSections.map((section) => (
                <section key={section.id} className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="type-heading-sm text-on-surface">{section.label}</h2>
                        <Badge variant="default" className="tabular-nums">
                          {section.items.length}
                        </Badge>
                      </div>
                      <p className="type-body-sm text-on-surface-secondary">
                        {section.description}
                      </p>
                    </div>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    {section.items.map((opportunity) => (
                      <OpportunityCard
                        key={opportunity.id}
                        opportunity={opportunity}
                        currency={data.currency}
                        onViewAnalysis={setSelectedOpportunity}
                        onUpdate={handleUpdate}
                        isUpdating={updateMutation.isPending}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          {dismissedCount > 0 ? (
            <div className="flex justify-end">
              <Button size="sm" variant="ghost" onClick={() => setShowDismissed((prev) => !prev)}>
                {showDismissed
                  ? 'Hide dismissed opportunities'
                  : `Show dismissed (${dismissedCount})`}
              </Button>
            </div>
          ) : null}
        </div>
      ) : null}

      <OpportunityDetailDialog
        opportunity={selectedOpportunity}
        currency={data?.currency ?? 'INR'}
        open={Boolean(selectedOpportunity)}
        onOpenChange={(open) => {
          if (!open) setSelectedOpportunity(null);
        }}
        onUpdate={handleUpdate}
        isUpdating={updateMutation.isPending}
      />
    </PageContainer>
  );
}
