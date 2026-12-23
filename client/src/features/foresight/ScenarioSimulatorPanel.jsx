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
import { InlineAlert } from '@/components/common/InlineAlert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { formatDateOnly, formatMoneyString, getTodayDateOnly } from '@/lib/format';
import { useSimulateScenario } from './useForesight';

const INITIAL_FORM = () => ({
  type: 'purchase',
  description: '',
  amount: '',
  effectiveDate: getTodayDateOnly(),
  recurrenceType: 'none',
  categoryReductionPercent: '15',
  budgetLimitAdjustment: '0.00',
  horizonDays: '30',
});

function outcomeVariant(code) {
  if (code === 'affects_obligations') return 'error';
  if (code === 'reduces_reserve') return 'warning';
  if (code === 'insufficient_data' || code === 'cash_flow_only') return 'info';
  return 'success';
}

export function ScenarioSimulatorPanel({ currency = 'INR' }) {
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
                    <SelectItem value="purchase">Hypothetical purchase</SelectItem>
                    <SelectItem value="savings_adjustment">Spending reduction</SelectItem>
                    <SelectItem value="budget_adjustment">Budget adjustment</SelectItem>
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
                    <SelectItem value="14">14 days</SelectItem>
                    <SelectItem value="30">30 days</SelectItem>
                    <SelectItem value="60">60 days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {form.type === 'purchase' ? (
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="sim-amount">Amount ({currency})</Label>
                  <Input
                    id="sim-amount"
                    inputMode="decimal"
                    placeholder="4500.00"
                    value={form.amount}
                    onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="sim-date">Purchase date</Label>
                  <Input
                    id="sim-date"
                    type="date"
                    value={form.effectiveDate}
                    onChange={(e) => setForm((f) => ({ ...f, effectiveDate: e.target.value }))}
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
                      <SelectItem value="none">One-time</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="fortnightly">Fortnightly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ) : null}

            {form.type === 'savings_adjustment' ? (
              <div className="flex max-w-xs flex-col gap-1.5">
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
            ) : null}

            {form.type === 'budget_adjustment' ? (
              <div className="flex max-w-xs flex-col gap-1.5">
                <Label htmlFor="sim-adj">Budget limit adjustment ({currency})</Label>
                <Input
                  id="sim-adj"
                  inputMode="decimal"
                  placeholder="-500.00 or 1000.00"
                  value={form.budgetLimitAdjustment}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, budgetLimitAdjustment: e.target.value }))
                  }
                />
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
              <Button type="button" variant="outline" onClick={handleReset} className="gap-1.5">
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Reset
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
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>
                  {result.hasOpeningBalance ? 'Baseline projected balance' : 'Baseline net cash flow'}
                </CardDescription>
                <CardTitle className="tabular-nums">
                  {formatMoneyString(
                    result.hasOpeningBalance
                      ? result.baseline.projectedBalance
                      : result.baseline.projectedNetCashFlow,
                    result.currency
                  )}
                </CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>
                  {result.hasOpeningBalance ? 'With scenario' : 'Scenario net cash flow'}
                </CardDescription>
                <CardTitle className="tabular-nums">
                  {formatMoneyString(
                    result.hasOpeningBalance
                      ? result.scenario.projectedBalance
                      : result.scenario.projectedNetCashFlow,
                    result.currency
                  )}
                </CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Impact difference</CardDescription>
                <CardTitle className="tabular-nums">
                  {formatMoneyString(result.impact.balanceDifference, result.currency)}
                </CardTitle>
              </CardHeader>
            </Card>
          </div>

          {result.localSource ? (
            <Badge variant="default" className="self-start">
              Calculated offline from cached financial data
            </Badge>
          ) : null}

          {chartData.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>Projected path comparison</CardTitle>
              </CardHeader>
              <CardContent className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                    <XAxis dataKey="date" tick={{ fill: '#9aa59e', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#9aa59e', fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="Baseline"
                      stroke="#6ee7b7"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="Scenario"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          ) : null}

          {Array.isArray(result.delayedComparisons) && result.delayedComparisons.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>Delay comparison</CardTitle>
                <CardDescription>
                  Compare buying on your selected date vs delaying by 7 or 15 days.
                </CardDescription>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <table className="w-full text-left type-body-sm">
                  <thead className="text-on-surface-secondary">
                    <tr>
                      <th className="py-2 pr-4">Timing</th>
                      <th className="py-2 pr-4">Date</th>
                      <th className="py-2 pr-4 text-right">Projected end</th>
                      <th className="py-2">Outcome</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.delayedComparisons.map((opt) => (
                      <tr key={opt.delayDays} className="border-t border-border-subtle">
                        <td className="py-2 pr-4">
                          {opt.delayDays === 0 ? 'Selected date' : `Delay ${opt.delayDays} days`}
                        </td>
                        <td className="py-2 pr-4 tabular-nums">{formatDateOnly(opt.effectiveDate)}</td>
                        <td className="py-2 pr-4 text-right tabular-nums">
                          {formatMoneyString(
                            result.hasOpeningBalance
                              ? opt.projectedBalance
                              : opt.projectedNetCashFlow,
                            result.currency
                          )}
                        </td>
                        <td className="py-2">{opt.outcome.label}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          ) : null}

          {result.assumptions?.length > 0 ? (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="type-title-sm">Assumptions</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-1 pl-5 type-body-sm text-on-surface-secondary">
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
