import { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Plus, Settings2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { ErrorState } from '@/components/common/ErrorState';
import { InlineAlert } from '@/components/common/InlineAlert';
import { LoadingState } from '@/components/common/LoadingState';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { formatDateOnly, formatMoneyString, getTodayDateOnly } from '@/lib/format';
import { RiskRadarPanel } from './RiskRadarPanel';
import { ScenarioSimulatorPanel } from './ScenarioSimulatorPanel';
import {
  useCreateObligation,
  useDeleteObligation,
  useObligations,
  useProjection,
  useUpdateForesightSettings,
} from './useForesight';

export function OutlookPage() {
  const [horizonDays, setHorizonDays] = useState(30);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [obDialogOpen, setObDialogOpen] = useState(false);

  const projectionQuery = useProjection({ horizonDays });
  const obligationsQuery = useObligations();
  const updateSettings = useUpdateForesightSettings();
  const createObligation = useCreateObligation();
  const deleteObligation = useDeleteObligation();

  const data = projectionQuery.data;
  const currency = data?.currency ?? 'INR';

  const [openingBalance, setOpeningBalance] = useState('');
  const [minimumReserve, setMinimumReserve] = useState('');
  const [obForm, setObForm] = useState({
    merchant: '',
    type: 'EXPENSE',
    amount: '',
    frequency: 'MONTHLY',
    nextDueDate: getTodayDateOnly(),
  });

  function openSettings() {
    setOpeningBalance(data?.settings?.openingBalance ?? '');
    setMinimumReserve(data?.settings?.minimumReserve ?? '');
    setSettingsOpen(true);
  }

  function handleSaveSettings(event) {
    event.preventDefault();
    updateSettings.mutate(
      {
        openingBalance: openingBalance.trim() === '' ? null : openingBalance.trim(),
        openingBalanceDate: openingBalance.trim() === '' ? null : getTodayDateOnly(),
        minimumReserve: minimumReserve.trim() === '' ? null : minimumReserve.trim(),
      },
      {
        onSuccess: () => {
          toast.success('Outlook settings updated.');
          setSettingsOpen(false);
        },
        onError: (err) => toast.error(err?.message || 'Unable to save settings.'),
      }
    );
  }

  function handleCreateObligation(event) {
    event.preventDefault();
    if (!obForm.merchant.trim() || !obForm.amount.trim()) {
      toast.error('Enter a merchant name and positive amount.');
      return;
    }
    createObligation.mutate(
      {
        merchant: obForm.merchant.trim(),
        type: obForm.type,
        amount: obForm.amount.trim(),
        frequency: obForm.frequency,
        nextDueDate: obForm.nextDueDate,
        status: 'CONFIRMED',
        source: 'USER_CONFIRMED',
      },
      {
        onSuccess: () => {
          toast.success('Confirmed obligation added.');
          setObForm({
            merchant: '',
            type: 'EXPENSE',
            amount: '',
            frequency: 'MONTHLY',
            nextDueDate: getTodayDateOnly(),
          });
          setObDialogOpen(false);
        },
        onError: (err) => toast.error(err?.message || 'Could not add obligation.'),
      }
    );
  }

  const chartData = (data?.dailyProjections ?? []).map((day) => ({
    date: day.date.slice(5),
    value: Number(
      data.openingBalance?.reliable
        ? day.projectedClosingBalance
        : day.projectedCumulativeNetCashFlow
    ),
  }));

  return (
    <PageContainer className="flex flex-col gap-6">
      <PageHeader
        className="mb-0"
        title="Financial Outlook"
        description="Deterministic cash-flow projections, scenario simulations, recurring obligations, and spending risk radar."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Select value={String(horizonDays)} onValueChange={(v) => setHorizonDays(Number(v))}>
              <SelectTrigger className="w-[120px]" aria-label="Forecast horizon">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="14">14 days</SelectItem>
                <SelectItem value="30">30 days</SelectItem>
                <SelectItem value="60">60 days</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={openSettings} className="gap-1.5">
              <Settings2 className="size-4" aria-hidden="true" />
              Balance & reserve
            </Button>
          </div>
        }
      />

      {projectionQuery.isPending ? (
        <LoadingState label="Calculating financial projection…" />
      ) : projectionQuery.isError ? (
        <ErrorState
          title="Unable to load financial outlook"
          description={projectionQuery.error?.message || 'Please try again.'}
          onRetry={() => projectionQuery.refetch()}
        />
      ) : data ? (
        <Tabs defaultValue="overview" className="flex flex-col gap-6">
          <TabsList className="w-full justify-start sm:w-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="simulator">Can I afford this?</TabsTrigger>
            <TabsTrigger value="risks">Risk radar</TabsTrigger>
            <TabsTrigger value="obligations">Obligations</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="flex flex-col gap-6">
            {data.localSource ? (
              <Badge variant="default" className="self-start">
                Showing offline projection from cached data
              </Badge>
            ) : null}

            {!data.openingBalance.reliable ? (
              <InlineAlert
                variant="info"
                title="Opening balance not set"
                message="Showing projected net cash flow only so we never fabricate an available bank balance. Click Balance & reserve to confirm your starting balance."
              />
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>
                    {data.openingBalance.reliable
                      ? `Projected balance (${horizonDays}d)`
                      : `Projected net cash flow (${horizonDays}d)`}
                  </CardDescription>
                  <CardTitle className="tabular-nums">
                    {formatMoneyString(
                      data.openingBalance.reliable
                        ? data.summary.projectedClosingBalance
                        : data.summary.projectedNetCashFlow,
                      currency
                    )}
                  </CardTitle>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Confirmed obligations</CardDescription>
                  <CardTitle className="tabular-nums">
                    {formatMoneyString(data.summary.totalConfirmedObligations, currency)}
                  </CardTitle>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Estimated variable spend</CardDescription>
                  <CardTitle className="tabular-nums">
                    {formatMoneyString(data.summary.totalEstimatedVariableExpenses, currency)}
                  </CardTitle>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Financial runway</CardDescription>
                  <CardTitle className="tabular-nums">
                    {data.runway.days !== null
                      ? `${data.runway.days} days`
                      : data.runway.basis === 'positive_or_neutral_cash_flow'
                        ? 'Stable'
                        : 'Set balance'}
                  </CardTitle>
                </CardHeader>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <CardTitle>Projected {horizonDays}-day trajectory</CardTitle>
                    <CardDescription>
                      Values shown here are forecasts based on historical patterns and confirmed obligations.
                    </CardDescription>
                  </div>
                  <Badge variant="default">Confidence: {data.confidence.level}</Badge>
                </div>
              </CardHeader>
              <CardContent className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                    <XAxis dataKey="date" tick={{ fill: '#9aa59e', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#9aa59e', fontSize: 12 }} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#6ee7b7"
                      fill="rgba(110, 231, 183, 0.14)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {data.budgetForecasts?.length > 0 ? (
              <Card>
                <CardHeader>
                  <CardTitle>Budget exhaustion forecasts</CardTitle>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                  <table className="w-full text-left type-body-sm">
                    <thead className="text-on-surface-secondary">
                      <tr>
                        <th className="py-2 pr-4">Category</th>
                        <th className="py-2 pr-4 text-right">Limit</th>
                        <th className="py-2 pr-4 text-right">Actual</th>
                        <th className="py-2 pr-4 text-right">Projected final</th>
                        <th className="py-2 pr-4">Est. exhaustion</th>
                        <th className="py-2">Confidence</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.budgetForecasts.map((bf) => (
                        <tr key={bf.categoryId} className="border-t border-border-subtle">
                          <td className="py-2 pr-4">{bf.categoryName}</td>
                          <td className="py-2 pr-4 text-right tabular-nums">
                            {formatMoneyString(bf.limit, currency)}
                          </td>
                          <td className="py-2 pr-4 text-right tabular-nums">
                            {formatMoneyString(bf.actualSpent, currency)}
                          </td>
                          <td className="py-2 pr-4 text-right tabular-nums">
                            {formatMoneyString(bf.projectedFinalSpend, currency)}
                          </td>
                          <td className="py-2 pr-4 tabular-nums">
                            {bf.estimatedExhaustionDate
                              ? formatDateOnly(bf.estimatedExhaustionDate)
                              : bf.status === 'exceeded'
                                ? 'Exceeded'
                                : 'On track'}
                          </td>
                          <td className="py-2 capitalize">{bf.confidence}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            ) : null}

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="type-title-sm">Forecast assumptions</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-1 pl-5 type-body-sm text-on-surface-secondary">
                  {data.confidence.assumptions.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="simulator">
            <ScenarioSimulatorPanel currency={currency} />
          </TabsContent>

          <TabsContent value="risks">
            <RiskRadarPanel />
          </TabsContent>

          <TabsContent value="obligations" className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <p className="type-body-sm text-on-surface-secondary">
                Only confirmed obligations are included as guaranteed commitments in projections.
              </p>
              <Button size="sm" onClick={() => setObDialogOpen(true)} className="gap-1.5">
                <Plus className="size-4" aria-hidden="true" />
                Add obligation
              </Button>
            </div>

            <Card>
              <CardContent className="p-0 overflow-x-auto">
                <table className="w-full text-left type-body-sm">
                  <thead className="bg-surface-sunken text-on-surface-secondary">
                    <tr>
                      <th className="p-3">Merchant / Name</th>
                      <th className="p-3">Type</th>
                      <th className="p-3">Frequency</th>
                      <th className="p-3">Next due</th>
                      <th className="p-3 text-right">Amount</th>
                      <th className="p-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(obligationsQuery.data ?? []).length === 0 ? (
                      <tr>
                        <td colSpan={6} className="p-6 text-center text-on-surface-muted">
                          No confirmed obligations added yet.
                        </td>
                      </tr>
                    ) : (
                      (obligationsQuery.data ?? []).map((ob) => (
                        <tr key={ob.id} className="border-t border-border-subtle">
                          <td className="p-3">{ob.merchant}</td>
                          <td className="p-3">{ob.type}</td>
                          <td className="p-3">{ob.frequency}</td>
                          <td className="p-3 tabular-nums">{formatDateOnly(ob.nextDueDate)}</td>
                          <td className="p-3 text-right tabular-nums">
                            {formatMoneyString(ob.amount, ob.currency || currency)}
                          </td>
                          <td className="p-3 text-right">
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label={`Delete ${ob.merchant}`}
                              onClick={() =>
                                deleteObligation.mutate(ob.id, {
                                  onSuccess: () => toast.success('Obligation removed.'),
                                })
                              }
                            >
                              <Trash2 className="size-4" aria-hidden="true" />
                            </Button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      ) : null}

      {/* Settings Dialog */}
      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>Balance & reserve settings</DialogTitle>
            <DialogDescription>
              Provide your confirmed starting balance and minimum reserve. Leave blank to keep cash-flow-only projections.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveSettings} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="set-opening">Opening balance ({currency})</Label>
              <Input
                id="set-opening"
                inputMode="decimal"
                placeholder="e.g. 18000.00"
                value={openingBalance}
                onChange={(e) => setOpeningBalance(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="set-reserve">Minimum reserve ({currency})</Label>
              <Input
                id="set-reserve"
                inputMode="decimal"
                placeholder="e.g. 5000.00"
                value={minimumReserve}
                onChange={(e) => setMinimumReserve(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setSettingsOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={updateSettings.isPending}>
                {updateSettings.isPending ? 'Saving…' : 'Save settings'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add Obligation Dialog */}
      <Dialog open={obDialogOpen} onOpenChange={setObDialogOpen}>
        <DialogContent className="sm:max-w-[440px]">
          <DialogHeader>
            <DialogTitle>Add confirmed obligation</DialogTitle>
            <DialogDescription>
              Add a scheduled bill, subscription, or expected recurring income.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateObligation} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="ob-merchant">Merchant / Name</Label>
              <Input
                id="ob-merchant"
                placeholder="e.g. Rent or Salary"
                value={obForm.merchant}
                onChange={(e) => setObForm((f) => ({ ...f, merchant: e.target.value }))}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="ob-type">Type</Label>
                <Select
                  value={obForm.type}
                  onValueChange={(val) => setObForm((f) => ({ ...f, type: val }))}
                >
                  <SelectTrigger id="ob-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="EXPENSE">Expense</SelectItem>
                    <SelectItem value="INCOME">Expected income</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="ob-amount">Amount ({currency})</Label>
                <Input
                  id="ob-amount"
                  inputMode="decimal"
                  placeholder="0.00"
                  value={obForm.amount}
                  onChange={(e) => setObForm((f) => ({ ...f, amount: e.target.value }))}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="ob-freq">Frequency</Label>
                <Select
                  value={obForm.frequency}
                  onValueChange={(val) => setObForm((f) => ({ ...f, frequency: val }))}
                >
                  <SelectTrigger id="ob-freq">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ONCE">One-time</SelectItem>
                    <SelectItem value="WEEKLY">Weekly</SelectItem>
                    <SelectItem value="FORTNIGHTLY">Fortnightly</SelectItem>
                    <SelectItem value="MONTHLY">Monthly</SelectItem>
                    <SelectItem value="QUARTERLY">Quarterly</SelectItem>
                    <SelectItem value="ANNUALLY">Annually</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="ob-date">Next due date</Label>
                <Input
                  id="ob-date"
                  type="date"
                  value={obForm.nextDueDate}
                  onChange={(e) => setObForm((f) => ({ ...f, nextDueDate: e.target.value }))}
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setObDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={createObligation.isPending}>
                {createObligation.isPending ? 'Saving…' : 'Confirm obligation'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </PageContainer>
  );
}
