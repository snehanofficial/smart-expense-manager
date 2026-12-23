import { CalendarRange, Lightbulb, Sparkles, Target } from 'lucide-react';
import { SummaryMetricCard } from '@/components/common/SummaryMetricCard';
import { formatMoneyString } from '@/lib/format';

export function OpportunitySummaryCards({ summary, currency = 'INR' }) {
  const monthly = summary?.totalEstimatedMonthlySavings ?? '0.00';
  const annual = summary?.totalEstimatedAnnualSavings ?? '0.00';
  const count = summary?.opportunityCount ?? 0;
  const goalCount = summary?.savingsGoalOpportunitiesCount ?? 0;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <SummaryMetricCard
        label="Est. monthly opportunity"
        value={formatMoneyString(monthly, currency)}
        comparison="Non-overlapping estimate, not saved yet"
        trend="neutral"
        icon={Sparkles}
        valueClassName="text-primary"
      />
      <SummaryMetricCard
        label="Est. annual potential"
        value={formatMoneyString(annual, currency)}
        comparison="Projected across 12 months"
        trend="neutral"
        icon={CalendarRange}
      />
      <SummaryMetricCard
        label="Actionable opportunities"
        value={String(count)}
        comparison={count === 1 ? 'Active suggestion' : 'Active suggestions'}
        trend="neutral"
        icon={Lightbulb}
      />
      <SummaryMetricCard
        label="Linked to savings goals"
        value={String(goalCount)}
        comparison={goalCount === 1 ? 'Goal-connected insight' : 'Goal-connected insights'}
        trend="neutral"
        icon={Target}
      />
    </div>
  );
}
