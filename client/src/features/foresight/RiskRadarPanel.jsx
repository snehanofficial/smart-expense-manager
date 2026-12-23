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

export function RiskRadarPanel() {
  const { data, isPending, isError, error, refetch } = useRiskRadar();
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

  if (data?.insufficientHistory && insights.length === 0) {
    return (
      <EmptyState
        title="More transaction history needed"
        description="Risk Radar needs at least 14 days and 5 expenses to identify spending drift or unusual patterns without guessing."
      />
    );
  }

  if (insights.length === 0) {
    return (
      <EmptyState
        title="No active risks detected"
        description="Your recent spending patterns, budgets, and confirmed obligations look steady."
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {data?.localSource ? (
        <StatusBadge
          variant="info"
          label="Computed offline from cached transactions"
          className="self-start"
        />
      ) : null}

      {insights.map((insight) => {
        const meta = SEVERITY_META[insight.severity] ?? SEVERITY_META.info;

        return (
          <Card key={insight.insightKey}>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex min-w-0 flex-col gap-1">
                <CardTitle>{insight.title}</CardTitle>
                <CardDescription>{insight.explanation}</CardDescription>
              </div>
              <StatusBadge variant={meta.variant} label={meta.label} className="shrink-0" />
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-between gap-3 pt-0">
              <div className="flex flex-wrap items-center gap-2 type-body-sm text-on-surface-muted">
                <span>Confidence: {insight.confidence}</span>
                {insight.evidence?.changePercent ? (
                  <span className="tabular-nums">· Change: +{insight.evidence.changePercent}%</span>
                ) : null}
                {insight.evidence?.totalAmount ? (
                  <span className="tabular-nums">
                    · Total: {insight.evidence.currency} {insight.evidence.totalAmount}
                  </span>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {insight.suggestedAction?.type === 'confirm_obligation' ? (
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

                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => handleDismiss(insight.insightKey)}
                >
                  Dismiss
                </Button>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
