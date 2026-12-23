import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ChartPanel } from '@/components/common/ChartPanel';
import { CategoryDonutChart } from './CategoryDonutChart';
import { formatCurrency } from './analytics.formatters';

function TrendTooltip({ active, payload, label, currency }) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  return (
    <div className="rounded-sm border border-border-default bg-surface-raised px-3 py-2 type-body-sm text-on-surface">
      <p className="font-medium text-on-surface-secondary">{item?.date ?? label}</p>
      <p className="mt-1 type-data-md font-semibold text-primary tabular-nums">
        {formatCurrency(item?.rawTotal ?? '0.00', currency)}
      </p>
    </div>
  );
}

export function AnalyticsCharts({ analytics }) {
  const { period, currency, series, categories } = analytics;

  const trendData = series.map((bucket) => ({
    ...bucket,
    rawTotal: bucket.total,
    numericTotal: Number(bucket.total),
  }));

  return (
    <section aria-label="Expense charts" className="grid gap-6 lg:grid-cols-12">
      <ChartPanel
        className="lg:col-span-7"
        title={period === 'weekly' ? 'Daily Spending (Mon–Sun)' : 'Monthly Spending Trend'}
        description={
          period === 'weekly'
            ? 'Expense totals for each day of the selected week.'
            : 'Day-by-day expense totals across the selected month.'
        }
        legend={
          <div className="flex items-center gap-2 type-body-sm text-on-surface-secondary">
            <span className="inline-block size-2.5 rounded-xs bg-primary" aria-hidden="true" />
            <span>Daily expense total ({currency})</span>
          </div>
        }
      >
        <div className="h-[280px] w-full" role="img" aria-label="Expense trend chart">
          <ResponsiveContainer width="100%" height="100%">
            {period === 'weekly' ? (
              <BarChart data={trendData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="label"
                  stroke="var(--on-surface-muted)"
                  tick={{ fill: 'var(--on-surface-muted)', fontSize: 12 }}
                  tickLine={false}
                  axisLine={{ stroke: 'var(--border-subtle)' }}
                />
                <YAxis
                  stroke="var(--on-surface-muted)"
                  tick={{ fill: 'var(--on-surface-muted)', fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                  width={56}
                />
                <Tooltip
                  cursor={{ fill: 'var(--surface-hover)' }}
                  content={<TrendTooltip currency={currency} />}
                />
                <Bar
                  dataKey="numericTotal"
                  name="Expenses"
                  fill="var(--primary)"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={44}
                />
              </BarChart>
            ) : (
              <AreaChart data={trendData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="label"
                  stroke="var(--on-surface-muted)"
                  tick={{ fill: 'var(--on-surface-muted)', fontSize: 11 }}
                  tickLine={false}
                  axisLine={{ stroke: 'var(--border-subtle)' }}
                  interval="preserveStartEnd"
                />
                <YAxis
                  stroke="var(--on-surface-muted)"
                  tick={{ fill: 'var(--on-surface-muted)', fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                  width={56}
                />
                <Tooltip content={<TrendTooltip currency={currency} />} />
                <Area
                  type="monotone"
                  dataKey="numericTotal"
                  name="Expenses"
                  stroke="var(--primary)"
                  strokeWidth={2}
                  fill="var(--surface-selected)"
                  fillOpacity={0.7}
                />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
      </ChartPanel>

      <ChartPanel
        className="lg:col-span-5"
        title="Category Distribution"
        description="Share of total spending by category."
      >
        <CategoryDonutChart
          categories={categories}
          currency={currency}
          ariaLabel="Category breakdown chart"
          legendAriaLabel="Category chart legend"
          chartClassName="h-[220px]"
          innerRadius={54}
          outerRadius={84}
          layout="stacked"
        />
      </ChartPanel>
    </section>
  );
}
