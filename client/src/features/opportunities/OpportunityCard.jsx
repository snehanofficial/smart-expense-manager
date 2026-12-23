import { Check, Eye, RotateCcw, ThumbsDown, ThumbsUp, X } from 'lucide-react';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { formatMoneyString } from '@/lib/format';
import { getConfidenceVariant, getStatusMeta } from './opportunities.utils';

export function OpportunityCard({
  opportunity,
  currency = 'INR',
  onViewAnalysis,
  onUpdate,
  isUpdating = false,
}) {
  const isDismissed = opportunity.status === 'DISMISSED';
  const isAccepted = opportunity.status === 'ACCEPTED';
  const isAchieved = opportunity.status === 'ACHIEVED';
  const statusMeta = getStatusMeta(opportunity.status);

  return (
    <Card className="flex h-full flex-col justify-between gap-4">
      <CardHeader className="flex flex-col gap-2 pb-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {opportunity.categoryName ? (
              <Badge variant="default">{opportunity.categoryName}</Badge>
            ) : (
              <Badge variant="default">Monthly Budget</Badge>
            )}
            <StatusBadge
              variant={getConfidenceVariant(opportunity.confidence)}
              label={opportunity.confidenceLabel}
            />
            {opportunity.status !== 'SUGGESTED' ? (
              <StatusBadge variant={statusMeta.variant} label={statusMeta.label} />
            ) : null}
          </div>
        </div>
        <CardTitle className="text-base leading-snug">{opportunity.title}</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4 pt-0">
        <p className="type-body-sm text-on-surface-secondary">{opportunity.explanation}</p>

        <div className="grid grid-cols-2 gap-3 rounded-sm border border-border-subtle bg-surface-sunken p-3">
          <div>
            <p className="type-label-sm text-on-surface-muted">Current spending</p>
            <p className="type-data-md font-semibold text-on-surface tabular-nums">
              {formatMoneyString(opportunity.currentSpending, currency)}
            </p>
          </div>
          <div>
            <p className="type-label-sm text-on-surface-muted">Potential / month</p>
            <p className="type-data-md font-semibold text-primary tabular-nums">
              {formatMoneyString(opportunity.estimatedMonthlySavings, currency)}
            </p>
          </div>
          <div>
            <p className="type-label-sm text-on-surface-muted">Suggested reduction</p>
            <p className="type-body-sm text-on-surface tabular-nums">
              {opportunity.suggestedReductionPercent}%
            </p>
          </div>
          <div>
            <p className="type-label-sm text-on-surface-muted">Potential / year</p>
            <p className="type-body-sm text-on-surface tabular-nums">
              {formatMoneyString(opportunity.estimatedAnnualSavings, currency)}
            </p>
          </div>
        </div>

        <p className="type-body-sm text-on-surface">
          <span className="font-medium text-on-surface-secondary">Suggested action: </span>
          {opportunity.suggestedAction}
        </p>

        {!opportunity.includedInTotal && opportunity.overlapReason ? (
          <p className="type-body-sm text-on-surface-muted">{opportunity.overlapReason}</p>
        ) : null}
      </CardContent>

      <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="secondary" onClick={() => onViewAnalysis(opportunity)}>
            <Eye className="size-3.5" aria-hidden="true" />
            View Analysis
          </Button>

          {!isDismissed && !isAccepted && !isAchieved ? (
            <Button
              size="sm"
              variant="outline"
              disabled={isUpdating}
              onClick={() => onUpdate(opportunity.id, { status: 'ACCEPTED' })}
            >
              <Check className="size-3.5" aria-hidden="true" />
              Track
            </Button>
          ) : null}

          {!isDismissed ? (
            <Button
              size="sm"
              variant="ghost"
              disabled={isUpdating}
              onClick={() => onUpdate(opportunity.id, { status: 'DISMISSED' })}
            >
              <X className="size-3.5" aria-hidden="true" />
              Dismiss
            </Button>
          ) : (
            <Button
              size="sm"
              variant="outline"
              disabled={isUpdating}
              onClick={() => onUpdate(opportunity.id, { status: 'SUGGESTED' })}
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Restore
            </Button>
          )}
        </div>

        <div className="flex items-center gap-1" role="group" aria-label="Recommendation feedback">
          <Button
            size="icon"
            variant={opportunity.feedback === 'HELPFUL' ? 'secondary' : 'ghost'}
            className="size-8"
            aria-label="Mark as helpful"
            aria-pressed={opportunity.feedback === 'HELPFUL'}
            disabled={isUpdating}
            onClick={() =>
              onUpdate(opportunity.id, {
                feedback: opportunity.feedback === 'HELPFUL' ? null : 'HELPFUL',
              })
            }
          >
            <ThumbsUp className="size-3.5" aria-hidden="true" />
          </Button>
          <Button
            size="icon"
            variant={opportunity.feedback === 'NOT_RELEVANT' ? 'secondary' : 'ghost'}
            className="size-8"
            aria-label="Mark as not relevant"
            aria-pressed={opportunity.feedback === 'NOT_RELEVANT'}
            disabled={isUpdating}
            onClick={() =>
              onUpdate(opportunity.id, {
                feedback: opportunity.feedback === 'NOT_RELEVANT' ? null : 'NOT_RELEVANT',
              })
            }
          >
            <ThumbsDown className="size-3.5" aria-hidden="true" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
