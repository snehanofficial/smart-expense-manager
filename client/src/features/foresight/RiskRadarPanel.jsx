import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingState } from '@/components/common/LoadingState';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  useCreateObligation,
  useRiskRadar,
  useUpdateRiskInsightState,
} from './useForesight';

const SEVERITY_META = {
  critical: { label: 'High priority', variant: 'danger' },
  warning: { label: 'Attention', variant: 'warning' },
  info: { label: 'Observation', variant: 'info' },
};

function renderEvidenceSummary(insight) {
  const ev = insight.evidence ?? {};
  const cur = ev.currency ?? '';
  const parts = [`Confidence: ${insight.confidence}`];

  if (ev.changePercent) {
    parts.push(`Change: +${ev.changePercent}%`);
  }
  if (ev.actualSpent && ev.budgetLimit) {
    parts.push(`Spent: ${cur} ${ev.actualSpent} / ${ev.budgetLimit}`);
  }
  if (ev.amount && ev.categoryMedian) {
    parts.push(`Amount: ${cur} ${ev.amount} (median ${ev.categoryMedian})`);
  }
  if (ev.totalAmount && ev.count) {
    parts.push(`${ev.count} payments totaling ${cur} ${ev.totalAmount}`);
  } else if (ev.totalAmount) {
    parts.push(`Total: ${cur} ${ev.totalAmount}`);
  }
  if (ev.reserveBreachDate) {
    parts.push(`Breach: ${ev.reserveBreachDate}`);
  }
  return parts.join(' · ');
}

export function RiskRadarPanel() {
  const [includeDismissed, setIncludeDismissed] = useState(false);
  const { data, isPending, isError, error, refetch } = useRiskRadar({ includeDismissed });
  const updateStateMutation = useUpdateRiskInsightState();
  const createObligationMutation = useCreateObligation();

  function handleDismiss(insightKey) {
    updateStateMutation.mutate(
      { insightKey, status: 'dismissed', suppressDays: 30 },
      {
        onSuccess: () => toast.success('Insight dismissed for 30 days.'),
        onError: (err) => toast.error(err?.message || 'Unable to dismiss insight.'),
      }
    );
  }

  function handleRestore(insightKey) {
    updateStateMutation.mutate(
      { insightKey, status: 'active' },
      {
        onSuccess: () => toast.success('Insight restored.'),
        onError: (err) => toast.error(err?.message || 'Unable to restore insight.'),
      }
    );
  }

  function handleConfirmRecurring(insight) {
    const payload = insight.suggestedAction?.payload;
    if (!payload) return;
    createObligationMutation.mutate(
      {
        merchant: payload.merchant,
        type: 'EXPENSE',
        amount: payload.amount,
        categoryId: payload.categoryId ?? null,
        frequency: payload.frequency,
        nextDueDate: payload.nextDueDate,
        status: 'CONFIRMED',
        source: 'USER_CONFIRMED',
        notes: 'Confirmed from Risk Radar suggestion.',
      },
      {
        onSuccess: () => {
          toast.success('Confirmed recurring obligation.');
          updateStateMutation.mutate({
            insightKey: insight.insightKey,
            status: 'dismissed',
            suppressDays: 90,
          });
        },
        onError: (err) => toast.error(err?.message || 'Could not confirm obligation.'),
      }
    );
  }

  if (isPending) {
    return <LoadingState showMetrics={false} label="Analyzing spending patterns…" />;
  }

  if (isError) {
    return (
      <ErrorState
        title="Unable to load Risk Radar"
        description={error?.message || 'Your saved data has not been changed. Try again.'}
        onRetry={() => refetch()}
      />
    );
  }

  const insights = data?.insights ?? [];
  const dismissedCount = data?.dismissedCount ?? 0;

  if (data?.insufficientHistory && insights.length === 0) {
    return (
      <EmptyState
        title="More transaction history needed"
        description="Risk Radar needs at least 14 days and 5 expenses to identify spending drift or unusual patterns without guessing."
      />
    );
  }

  if (insights.length === 0 && dismissedCount === 0) {
    return (
      <EmptyState
        title="No active risks detected"
        description="Your recent spending patterns, budgets, and confirmed obligations look steady."
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {data?.localSource ? (
            <StatusBadge
              variant="info"
              label="Computed offline from cached transactions"
            />
          ) : null}
        </div>
        {dismissedCount > 0 || includeDismissed ? (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => setIncludeDismissed((prev) => !prev)}
          >
            {includeDismissed ? 'Hide dismissed' : `Show dismissed (${dismissedCount})`}
          </Button>
        ) : null}
      </div>

      {insights.length === 0 ? (
        <EmptyState
          title="No active risks detected"
          description="All detected insights are currently dismissed. Use Show dismissed to review or restore them."
        />
      ) : null}

      {insights.map((insight) => {
        const meta = SEVERITY_META[insight.severity] ?? SEVERITY_META.info;
        const isDismissed = insight.status === 'dismissed';

        return (
          <Card key={insight.insightKey} className={isDismissed ? 'opacity-75' : undefined}>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex min-w-0 flex-col gap-1">
                <CardTitle>{insight.title}</CardTitle>
                <CardDescription>{insight.explanation}</CardDescription>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                {isDismissed ? <StatusBadge variant="info" label="Dismissed" /> : null}
                <StatusBadge variant={meta.variant} label={meta.label} />
              </div>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-between gap-3 pt-0">
              <p className="type-body-sm tabular-nums text-on-surface-muted">
                {renderEvidenceSummary(insight)}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                {!isDismissed && insight.suggestedAction?.type === 'confirm_obligation' ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    disabled={createObligationMutation.isPending}
                    onClick={() => handleConfirmRecurring(insight)}
                  >
                    {insight.suggestedAction.label}
                  </Button>
                ) : insight.suggestedAction?.href ? (
                  <Button asChild size="sm" variant="secondary">
                    <Link to={insight.suggestedAction.href}>{insight.suggestedAction.label}</Link>
                  </Button>
                ) : null}

                {isDismissed ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => handleRestore(insight.insightKey)}
                  >
                    Restore
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDismiss(insight.insightKey)}
                  >
                    Dismiss
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
