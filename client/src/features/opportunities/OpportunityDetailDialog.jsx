import { Link } from 'react-router-dom';
import { Calculator, Target } from 'lucide-react';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { formatDateOnly, formatMoneyString } from '@/lib/format';
import { getConfidenceVariant, getStatusMeta } from './opportunities.utils';

export function OpportunityDetailDialog({
  opportunity,
  currency = 'INR',
  open,
  onOpenChange,
  onUpdate,
  isUpdating = false,
}) {
  if (!opportunity) return null;

  const statusMeta = getStatusMeta(opportunity.status);
  const momChange = opportunity.monthOverMonthChangePercent;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[620px]">
        <DialogHeader>
          <div className="mb-1 flex flex-wrap items-center gap-1.5 pr-8">
            <Badge variant="default">{opportunity.categoryName || 'Monthly Budget'}</Badge>
            <StatusBadge
              variant={getConfidenceVariant(opportunity.confidence)}
              label={opportunity.confidenceLabel}
            />
            <StatusBadge variant={statusMeta.variant} label={statusMeta.label} />
          </div>
          <DialogTitle>{opportunity.title}</DialogTitle>
          <DialogDescription>{opportunity.explanation}</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3 rounded-sm border border-border-subtle bg-surface-sunken p-4 sm:grid-cols-4">
            <div>
              <p className="type-label-sm text-on-surface-muted">Current</p>
              <p className="type-data-md font-semibold text-on-surface tabular-nums">
                {formatMoneyString(opportunity.currentSpending, currency)}
              </p>
            </div>
            <div>
              <p className="type-label-sm text-on-surface-muted">Target</p>
              <p className="type-data-md font-semibold text-on-surface tabular-nums">
                {formatMoneyString(opportunity.targetSpending, currency)}
              </p>
            </div>
            <div>
              <p className="type-label-sm text-on-surface-muted">Est. / month</p>
              <p className="type-data-md font-semibold text-primary tabular-nums">
                {formatMoneyString(opportunity.estimatedMonthlySavings, currency)}
              </p>
            </div>
            <div>
              <p className="type-label-sm text-on-surface-muted">Est. / year</p>
              <p className="type-data-md font-semibold text-on-surface tabular-nums">
                {formatMoneyString(opportunity.estimatedAnnualSavings, currency)}
              </p>
            </div>
          </div>

          <section className="flex flex-col gap-1.5">
            <h3 className="flex items-center gap-1.5 type-label-md text-on-surface">
              <Calculator className="size-4 text-primary" aria-hidden="true" />
              How this was calculated
            </h3>
            <p className="rounded-sm border border-border-subtle bg-surface-sunken px-3 py-2 type-body-sm text-on-surface-secondary">
              {opportunity.calculationMethodology}
            </p>
            <p className="type-body-sm text-on-surface-muted">
              {opportunity.whyThisRecommendation} These figures are estimated opportunities, not
              guaranteed savings.
            </p>
          </section>

          {opportunity.previousMonthSpending !== null ? (
            <section className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-border-subtle bg-surface-sunken px-3 py-2.5">
              <div>
                <p className="type-label-sm text-on-surface-muted">Previous month comparison</p>
                <p className="type-body-sm text-on-surface tabular-nums">
                  {formatMoneyString(opportunity.previousMonthSpending, currency)} →{' '}
                  {formatMoneyString(opportunity.currentSpending, currency)}
                </p>
              </div>
              {momChange !== null ? (
                <Badge variant={momChange.startsWith('-') ? 'success' : 'warning'}>
                  {momChange.startsWith('-') ? '' : '+'}
                  {momChange}%
                </Badge>
              ) : null}
            </section>
          ) : null}

          {opportunity.relatedSavingsGoal ? (
            <section className="flex items-center justify-between gap-3 rounded-sm border border-border-subtle bg-surface-sunken px-3 py-2.5">
              <div className="flex items-start gap-2.5">
                <Target className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="type-label-md text-on-surface">
                    {opportunity.relatedSavingsGoal.name}
                  </p>
                  <p className="type-body-sm text-on-surface-secondary tabular-nums">
                    {formatMoneyString(opportunity.relatedSavingsGoal.remainingAmount, currency)}{' '}
                    remaining · target {formatDateOnly(opportunity.relatedSavingsGoal.targetDate)}
                  </p>
                </div>
              </div>
              <Button asChild size="sm" variant="outline">
                <Link to={`/savings-goals/${opportunity.relatedSavingsGoal.id}`}>View goal</Link>
              </Button>
            </section>
          ) : null}

          {opportunity.sampleTransactions && opportunity.sampleTransactions.length > 0 ? (
            <section className="flex flex-col gap-2">
              <h3 className="type-label-md text-on-surface">
                Supporting transactions ({opportunity.transactionCount} total)
              </h3>
              <div className="overflow-hidden rounded-sm border border-border-subtle">
                <ul className="divide-y divide-border-subtle">
                  {opportunity.sampleTransactions.map((tx) => (
                    <li
                      key={tx.id}
                      className="flex items-center justify-between gap-3 bg-surface-sunken px-3 py-2 type-body-sm"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-on-surface">{tx.description}</p>
                        <p className="text-on-surface-muted tabular-nums">
                          {formatDateOnly(tx.date)}
                        </p>
                      </div>
                      <span className="shrink-0 font-medium text-on-surface tabular-nums">
                        {formatMoneyString(tx.amount, currency)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ) : null}
        </div>

        <DialogFooter className="gap-2 pt-2">
          {opportunity.status === 'SUGGESTED' ? (
            <Button
              disabled={isUpdating}
              onClick={() => onUpdate(opportunity.id, { status: 'ACCEPTED' })}
            >
              Track this opportunity
            </Button>
          ) : null}
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
