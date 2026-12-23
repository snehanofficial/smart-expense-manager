import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from './analytics.formatters';

const CATEGORY_CHART_COLORS = [
  'var(--primary)',
  'var(--secondary)',
  'var(--info)',
  'var(--warning)',
  'var(--danger)',
  'var(--on-surface-secondary)',
  'var(--chart-neutral)',
];

function TrendTooltip({ active, payload, label, currency }) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  return (
    <div className="rounded-md border border-border-default bg-surface-raised px-3 py-2 text-xs text-on-surface">
      <p className="font-medium text-on-surface-secondary">{item?.date ?? label}</p>
      <p className="tabular-nums mt-1 text-sm font-semibold text-primary">
        {formatCurrency(item?.rawTotal ?? '0.00', currency)}
      </p>
    </div>
  );
}

function CategoryTooltip({ active, payload, currency }) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  return (
    <div className="rounded-md border border-border-default bg-surface-raised px-3 py-2 text-xs text-on-surface">
      <p className="font-medium text-on-surface">{item?.categoryName}</p>
      <p className="tabular-nums mt-1 text-sm font-semibold text-primary">
        {formatCurrency(item?.total ?? '0.00', currency)} ({item?.percentage}%)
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

  const pieData = categories.map((cat, index) => ({
    ...cat,
    numericTotal: Number(cat.total),
    color: CATEGORY_CHART_COLORS[index % CATEGORY_CHART_COLORS.length],
  }));

  return (
    <section aria-label="Expense charts" className="grid gap-6 lg:grid-cols-12">
      <Card className="border-border-subtle bg-surface lg:col-span-7">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-on-surface">
            {period === 'weekly' ? 'Daily Spending (Mon–Sun)' : 'Monthly Spending Trend'}
          </CardTitle>
          <CardDescription className="text-xs text-on-surface-secondary">
            {period === 'weekly'
              ? 'Expense totals for each day of the selected week.'
              : 'Day-by-day expense totals across the selected month.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[280px] w-full" role="img" aria-label="Expense trend chart">
            <ResponsiveContainer width="100%" height="100%">
              {period === 'weekly' ? (
                <BarChart data={trendData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid
                    stroke="var(--chart-grid)"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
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
                  <CartesianGrid
                    stroke="var(--chart-grid)"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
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
          <div className="mt-3 flex items-center gap-2 text-xs text-on-surface-secondary">
            <span className="inline-block size-2.5 rounded-xs bg-primary" aria-hidden="true" />
            <span>Daily expense total ({currency})</span>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border-subtle bg-surface lg:col-span-5">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-on-surface">
            Category Distribution
          </CardTitle>
          <CardDescription className="text-xs text-on-surface-secondary">
            Share of total spending by category.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[220px] w-full" role="img" aria-label="Category breakdown chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="numericTotal"
                  nameKey="categoryName"
                  cx="50%"
                  cy="50%"
                  innerRadius={54}
                  outerRadius={84}
                  paddingAngle={2}
                  stroke="var(--surface)"
                  strokeWidth={2}
                >
                  {pieData.map((entry) => (
                    <Cell key={entry.categoryId} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CategoryTooltip currency={currency} />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <ul className="mt-4 space-y-2" aria-label="Category chart legend">
            {pieData.map((entry) => (
              <li
                key={entry.categoryId}
                className="flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="size-2.5 shrink-0 rounded-xs"
                    style={{ backgroundColor: entry.color }}
                    aria-hidden="true"
                  />
                  <span className="truncate font-medium text-on-surface">{entry.categoryName}</span>
                </div>
                <div className="tabular-nums shrink-0 text-on-surface-secondary">
                  <span>{formatCurrency(entry.total, currency)}</span>
                  <span className="ml-2 text-on-surface-muted">({entry.percentage}%)</span>
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}
