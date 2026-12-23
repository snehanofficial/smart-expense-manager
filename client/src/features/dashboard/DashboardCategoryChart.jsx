import { Link } from 'react-router-dom';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/features/analytics/analytics.formatters';

const CHART_COLORS = [
  'var(--primary)',
  'var(--secondary)',
  'var(--info)',
  'var(--warning)',
  'var(--danger)',
  'var(--on-surface-secondary)',
  'var(--chart-neutral)',
];

function CategoryChartTooltip({ active, payload, currency }) {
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

export function DashboardCategoryChart({ categories, currency }) {
  const pieData = (categories ?? []).map((cat, index) => ({
    ...cat,
    numericTotal: Number(cat.total),
    color: CHART_COLORS[index % CHART_COLORS.length],
  }));

  return (
    <Card className="border-border-subtle bg-surface lg:col-span-6">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle className="text-base font-semibold text-on-surface">
            Category Expenditure
          </CardTitle>
          <CardDescription className="text-xs text-on-surface-secondary">
            Share of monthly expenses by category.
          </CardDescription>
        </div>
        <Link
          to="/analytics"
          className="text-xs font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
        >
          Full analytics
        </Link>
      </CardHeader>

      <CardContent>
        {pieData.length === 0 ? (
          <div className="rounded-md border border-border-subtle bg-surface-sunken p-6 text-center text-sm text-on-surface-secondary">
            No category spending recorded for this month.
          </div>
        ) : (
          <div className="grid items-center gap-6 sm:grid-cols-12">
            <div
              className="h-[210px] w-full sm:col-span-5"
              role="img"
              aria-label="Category expenditure breakdown chart"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="numericTotal"
                    nameKey="categoryName"
                    innerRadius={52}
                    outerRadius={82}
                    paddingAngle={2}
                    stroke="var(--surface)"
                    strokeWidth={2}
                  >
                    {pieData.map((entry) => (
                      <Cell key={entry.categoryId} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CategoryChartTooltip currency={currency} />} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <ul className="space-y-2.5 sm:col-span-7" aria-label="Category breakdown values">
              {pieData.map((item) => (
                <li
                  key={item.categoryId}
                  className="flex items-center justify-between gap-3 rounded-sm border border-border-subtle bg-surface-sunken px-3 py-2 text-xs"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className="size-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: item.color }}
                      aria-hidden="true"
                    />
                    <span className="truncate font-medium text-on-surface">
                      {item.categoryName}
                    </span>
                  </div>
                  <div className="shrink-0 text-right tabular-nums">
                    <span className="font-semibold text-on-surface">
                      {formatCurrency(item.total, currency)}
                    </span>
                    <span className="ml-1.5 text-on-surface-muted">({item.percentage}%)</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
