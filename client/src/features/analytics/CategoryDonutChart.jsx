import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { cn } from '@/lib/utils';
import { formatCurrency } from './analytics.formatters';

export const CATEGORY_CHART_COLORS = [
  'var(--primary)',
  'var(--secondary)',
  'var(--info)',
  'var(--warning)',
  'var(--danger)',
  'var(--on-surface-secondary)',
  'var(--chart-neutral)',
];

function CategoryTooltip({ active, payload, currency }) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  return (
    <div className="rounded-sm border border-border-default bg-surface-raised px-3 py-2 type-body-sm text-on-surface">
      <p className="font-medium text-on-surface">{item?.categoryName}</p>
      <p className="mt-1 type-data-md font-semibold text-primary tabular-nums">
        {formatCurrency(item?.total ?? '0.00', currency)} ({item?.percentage}%)
      </p>
    </div>
  );
}

export function CategoryDonutChart({
  categories = [],
  currency = 'INR',
  ariaLabel = 'Category breakdown chart',
  legendAriaLabel = 'Category chart legend',
  chartClassName = 'h-[220px]',
  innerRadius = 54,
  outerRadius = 84,
  layout = 'stacked',
}) {
  const pieData = categories.map((cat, index) => ({
    ...cat,
    numericTotal: Number(cat.total),
    color: CATEGORY_CHART_COLORS[index % CATEGORY_CHART_COLORS.length],
  }));

  const isSplit = layout === 'split';

  return (
    <div
      className={cn(isSplit ? 'grid items-center gap-6 sm:grid-cols-12' : 'flex flex-col gap-4')}
    >
      <div
        className={cn('w-full', chartClassName, isSplit && 'sm:col-span-5')}
        role="img"
        aria-label={ariaLabel}
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              dataKey="numericTotal"
              nameKey="categoryName"
              cx="50%"
              cy="50%"
              innerRadius={innerRadius}
              outerRadius={outerRadius}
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

      <ul
        className={cn(isSplit ? 'flex flex-col gap-2.5 sm:col-span-7' : 'flex flex-col gap-2')}
        aria-label={legendAriaLabel}
      >
        {pieData.map((entry) => (
          <li
            key={entry.categoryId}
            className={cn(
              'flex items-center justify-between gap-3 type-body-sm',
              isSplit && 'rounded-sm border border-border-subtle bg-surface-sunken px-3 py-2'
            )}
          >
            <div className="flex min-w-0 items-center gap-2">
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: entry.color }}
                aria-hidden="true"
              />
              <span className="truncate font-medium text-on-surface">{entry.categoryName}</span>
            </div>
            <div className="shrink-0 text-right type-data-md tabular-nums">
              <span className="font-semibold text-on-surface">
                {formatCurrency(entry.total, currency)}
              </span>
              <span className="ml-1.5 text-on-surface-muted">({entry.percentage}%)</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
