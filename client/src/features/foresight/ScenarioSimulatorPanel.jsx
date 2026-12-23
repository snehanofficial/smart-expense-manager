import { useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { RotateCcw } from 'lucide-react';
import { AmountInput } from '@/components/common/AmountInput';
import { ChartPanel } from '@/components/common/ChartPanel';
import { DatePicker } from '@/components/common/DatePicker';
import { InlineAlert } from '@/components/common/InlineAlert';
import { StatusBadge } from '@/components/common/StatusBadge';
import { SummaryMetricCard } from '@/components/common/SummaryMetricCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  dateOnlyToLocalDate,
  dateToDateOnly,
  formatDateOnly,
  formatMoneyString,
  getTodayDateOnly,
} from '@/lib/format';
import { useSimulateScenario } from './useForesight';

const INITIAL_FORM = () => ({
  type: 'purchase',
  description: '',
  amount: '',
  categoryId: '',
  effectiveDate: getTodayDateOnly(),
  recurrenceType: 'none',
  categoryReductionPercent: '15',
  monthlySavingsIncrease: '0.00',
  budgetLimitAdjustment: '0.00',
  horizonDays: '30',
});

function outcomeVariant(code) {
  if (code === 'affects_obligations') return 'error';
  if (code === 'reduces_reserve') return 'warning';
  if (code === 'insufficient_data' || code === 'cash_flow_only') return 'info';
  return 'success';
}

export function ScenarioSimulatorPanel({ currency = 'INR', categories = [] }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [formError, setFormError] = useState(null);
  const simulateMutation = useSimulateScenario();
  const result = simulateMutation.data;

  function handleRun(event) {
    event.preventDefault();
    setFormError(null);

    if (!form.description.trim()) {
      setFormError('Enter a short description for this hypothetical scenario.');
      return;
    }
    if (form.type === 'purchase' && (!form.amount.trim() || Number(form.amount) <= 0)) {
      setFormError('Enter a positive purchase amount to simulate.');
      return;
    }

    const payload = {
      type: form.type,
      description: form.description.trim(),
      horizonDays: Number(form.horizonDays) || 30,
      ...(form.categoryId ? { categoryId: form.categoryId } : {}),
      ...(form.type === 'purchase'
        ? {
            amount: form.amount.trim(),
            effectiveDate: form.effectiveDate || getTodayDateOnly(),
            recurrence: { type: form.recurrenceType },
          }
        : {}),
      ...(form.type === 'savings_adjustment'
        ? {
            categoryReductionPercent: Number(form.categoryReductionPercent) || 0,
            ...(form.monthlySavingsIncrease.trim() && Number(form.monthlySavingsIncrease) > 0
              ? { monthlySavingsIncrease: form.monthlySavingsIncrease.trim() }
              : {}),
          }
        : {}),
      ...(form.type === 'budget_adjustment'
        ? {
            budgetLimitAdjustment: form.budgetLimitAdjustment.trim() || '0.00',
          }
        : {}),
    };

    simulateMutation.mutate(payload);
  }

  function handleReset() {
    setForm(INITIAL_FORM());
    setFormError(null);
    simulateMutation.reset();
  }

  const chartData = (result?.comparisonSeries ?? []).map((pt) => ({
    date: pt.date.slice(5),
    Baseline: Number(pt.baselineBalance),
    Scenario: Number(pt.scenarioBalance),
  }));

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Can I afford this?</CardTitle>
          <CardDescription>
            Test a hypothetical purchase, recurring subscription, or spending change against your forecast. Nothing is saved to your actual records.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRun} className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="sim-type">Scenario type</Label>
                <Select
                  value={form.type}
                  onValueChange={(value) => setForm((f) => ({ ...f, type: value }))}
                >
                  <SelectTrigger id="sim-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="purchase">Hypothetical purchase</SelectItem>
                      <SelectItem value="savings_adjustment">Spending reduction</SelectItem>
                      <SelectItem value="budget_adjustment">Budget adjustment</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <Label htmlFor="sim-desc">Description</Label>
                <Input
                  id="sim-desc"
                  placeholder="e.g. Noise-cancelling headphones"
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="sim-horizon">Horizon</Label>
                <Select
                  value={form.horizonDays}
                  onValueChange={(value) => setForm((f) => ({ ...f, horizonDays: value }))}
                >
                  <SelectTrigger id="sim-horizon">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="14">14 days</SelectItem>
                      <SelectItem value="30">30 days</SelectItem>
                      <SelectItem value="60">60 days</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {form.type === 'purchase' ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="sim-amount">Amount ({currency})</Label>
                  <AmountInput
                    id="sim-amount"
                    currency={currency}
                    placeholder="4500.00"
                    value={form.amount}
                    onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="sim-date">Purchase date</Label>
                  <DatePicker
                    id="sim-date"
                    value={dateOnlyToLocalDate(form.effectiveDate)}
                    onChange={(date) => {
                      const next = dateToDateOnly(date);
                      if (next) setForm((f) => ({ ...f, effectiveDate: next }));
                    }}
                    ariaLabel="Purchase date"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="sim-recurrence">Frequency</Label>
                  <Select
                    value={form.recurrenceType}
                    onValueChange={(value) => setForm((f) => ({ ...f, recurrenceType: value }))}
                  >
                    <SelectTrigger id="sim-recurrence">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="none">One-time</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="fortnightly">Fortnightly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
                {categories.length > 0 ? (
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="sim-category">Category (optional)</Label>
                    <Select
                      value={form.categoryId || '__none__'}
                      onValueChange={(value) =>
                        setForm((f) => ({ ...f, categoryId: value === '__none__' ? '' : value }))
                      }
                    >
                      <SelectTrigger id="sim-category">
                        <SelectValue placeholder="Any category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="__none__">Any category</SelectItem>
                          {categories.map((cat) => (
                            <SelectItem key={cat.id} value={cat.id}>
                              {cat.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                ) : null}
              </div>
            ) : null}

            {form.type === 'savings_adjustment' ? (
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="sim-pct">Reduce variable spending by (%)</Label>
                  <Input
                    id="sim-pct"
                    type="number"
                    min={0}
                    max={100}
                    value={form.categoryReductionPercent}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, categoryReductionPercent: e.target.value }))
                    }
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="sim-savings-inc">Monthly savings increase ({currency})</Label>
                  <AmountInput
                    id="sim-savings-inc"
                    currency={currency}
                    placeholder="1000.00"
                    value={form.monthlySavingsIncrease}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, monthlySavingsIncrease: e.target.value }))
                    }
                  />
                </div>
                {categories.length > 0 ? (
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="sim-sav-cat">Target category (optional)</Label>
                    <Select
                      value={form.categoryId || '__none__'}
                      onValueChange={(value) =>
                        setForm((f) => ({ ...f, categoryId: value === '__none__' ? '' : value }))
                      }
                    >
                      <SelectTrigger id="sim-sav-cat">
                        <SelectValue placeholder="All variable spend" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="__none__">All variable spend</SelectItem>
                          {categories.map((cat) => (
                            <SelectItem key={cat.id} value={cat.id}>
                              {cat.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                ) : null}
              </div>
            ) : null}

            {form.type === 'budget_adjustment' ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="sim-adj">Budget limit adjustment ({currency})</Label>
                  <AmountInput
                    id="sim-adj"
                    currency={currency}
                    placeholder="-500.00 or 1000.00"
                    value={form.budgetLimitAdjustment}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, budgetLimitAdjustment: e.target.value }))
                    }
                  />
                </div>
                {categories.length > 0 ? (
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="sim-bud-cat">Category (optional)</Label>
                    <Select
                      value={form.categoryId || '__none__'}
                      onValueChange={(value) =>
                        setForm((f) => ({ ...f, categoryId: value === '__none__' ? '' : value }))
                      }
                    >
                      <SelectTrigger id="sim-bud-cat">
                        <SelectValue placeholder="All categories" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="__none__">All categories</SelectItem>
                          {categories.map((cat) => (
                            <SelectItem key={cat.id} value={cat.id}>
                              {cat.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                ) : null}
              </div>
            ) : null}

            {formError ? <InlineAlert variant="error" message={formError} /> : null}
            {simulateMutation.isError ? (
              <InlineAlert
                variant="error"
                message={simulateMutation.error?.message || 'Unable to run simulation.'}
              />
            ) : null}

            <div className="flex flex-wrap items-center gap-2">
              <Button type="submit" disabled={simulateMutation.isPending}>
                {simulateMutation.isPending ? 'Simulating…' : 'Simulate scenario'}
              </Button>
              <Button type="button" variant="outline" onClick={handleReset}>
                <RotateCcw className="size-4" aria-hidden="true" />
                <span>Reset</span>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {result ? (
        <div className="flex flex-col gap-6">
          <InlineAlert
            variant={outcomeVariant(result.outcome.code)}
            title={result.outcome.label}
            message={result.outcome.detail}
          />

          <div className="grid gap-4 sm:grid-cols-3">
            <SummaryMetricCard
              label={result.hasOpeningBalance ? 'Baseline projected balance' : 'Baseline net cash flow'}
              value={formatMoneyString(
                result.hasOpeningBalance
                  ? result.baseline.projectedBalance
                  : result.baseline.projectedNetCashFlow,
                result.currency
              )}
            />
            <SummaryMetricCard
              label={result.hasOpeningBalance ? 'With scenario' : 'Scenario net cash flow'}
              value={formatMoneyString(
                result.hasOpeningBalance
                  ? result.scenario.projectedBalance
                  : result.scenario.projectedNetCashFlow,
                result.currency
              )}
            />
            <SummaryMetricCard
              label="Impact difference"
              value={formatMoneyString(result.impact.balanceDifference, result.currency)}
              valueClassName={
                String(result.impact.balanceDifference).startsWith('-')
                  ? 'text-danger'
                  : 'text-success'
              }
            />
          </div>

          {result.scenario.runwayDays !== null && result.scenario.runwayDays !== undefined ? (
            <div className="flex flex-wrap gap-x-6 gap-y-2 rounded-sm border border-border-subtle bg-surface-sunken px-4 py-3 type-body-sm text-on-surface-secondary">
              <span>
                Runway:{' '}
                <strong className="tabular-nums text-on-surface">
                  {result.baseline.runwayDays ?? 'Stable'}d
                </strong>{' '}
                baseline vs{' '}
                <strong className="tabular-nums text-on-surface">
                  {result.scenario.runwayDays}d
                </strong>{' '}
                with scenario
              </span>
              {result.scenario.reserveBreachDate ? (
                <span>
                  Reserve breach date:{' '}
                  <strong className="tabular-nums text-warning">
                    {formatDateOnly(result.scenario.reserveBreachDate)}
                  </strong>
                </span>
              ) : null}
            </div>
          ) : null}

          {result.localSource ? (
            <StatusBadge
              variant="info"
              label="Calculated offline from cached financial data"
              className="self-start"
            />
          ) : null}

          <ChartPanel
            title="Projected path comparison"
            description="Baseline trajectory versus hypothetical scenario."
            empty={chartData.length === 0}
          >
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-subtle)" />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: 'var(--color-on-surface-muted)', fontSize: 12 }}
                    stroke="var(--color-border-subtle)"
                  />
                  <YAxis
                    tick={{ fill: 'var(--color-on-surface-muted)', fontSize: 12 }}
                    stroke="var(--color-border-subtle)"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--color-surface-raised)',
                      borderColor: 'var(--color-border-default)',
                      color: 'var(--color-on-surface)',
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="Baseline"
                    stroke="var(--color-secondary)"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="Scenario"
                    stroke="var(--color-warning)"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartPanel>

          {Array.isArray(result.delayedComparisons) && result.delayedComparisons.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>Delay comparison</CardTitle>
                <CardDescription>
                  Compare buying on your selected date vs delaying by 7 or 15 days.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <Table containerLabel="Delay purchase comparison">
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead scope="col">Timing</TableHead>
                      <TableHead scope="col">Date</TableHead>
                      <TableHead scope="col" className="text-right">
                        Projected end
                      </TableHead>
                      <TableHead scope="col">Outcome</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {result.delayedComparisons.map((opt) => (
                      <TableRow key={opt.delayDays}>
                        <TableCell>
                          {opt.delayDays === 0 ? 'Selected date' : `Delay ${opt.delayDays} days`}
                        </TableCell>
                        <TableCell className="tabular-nums">
                          {formatDateOnly(opt.effectiveDate)}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {formatMoneyString(
                            result.hasOpeningBalance
                              ? opt.projectedBalance
                              : opt.projectedNetCashFlow,
                            result.currency
                          )}
                        </TableCell>
                        <TableCell>{opt.outcome.label}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ) : null}

          {result.assumptions?.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>Assumptions</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="flex list-disc flex-col gap-1 pl-5 type-body-sm text-on-surface-secondary">
                  {result.assumptions.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
