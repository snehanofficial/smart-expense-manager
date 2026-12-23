import { Link } from 'react-router-dom';
import { ChartPanel } from '@/components/common/ChartPanel';
import { CategoryDonutChart } from '@/features/analytics/CategoryDonutChart';

export function DashboardCategoryChart({ categories = [], currency }) {
  return (
    <ChartPanel
      className="lg:col-span-6"
      title="Category Expenditure"
      description="Share of monthly expenses by category."
      empty={!categories || categories.length === 0}
      emptyTitle="No category spending yet"
      emptyDescription="No category spending recorded for this month."
      periodControl={
        <Link
          to="/analytics"
          className="type-label-md text-primary underline-offset-4 hover:underline"
        >
          Full analytics
        </Link>
      }
    >
      <CategoryDonutChart
        categories={categories}
        currency={currency}
        ariaLabel="Category expenditure breakdown chart"
        legendAriaLabel="Category breakdown values"
        chartClassName="h-[210px]"
        innerRadius={52}
        outerRadius={82}
        layout="split"
      />
    </ChartPanel>
  );
}
