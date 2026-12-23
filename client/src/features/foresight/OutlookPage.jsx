import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CalendarClock, Plus, Settings2, Trash2, TrendingUp, Wallet } from 'lucide-react';
import { toast } from 'sonner';
import { AmountInput } from '@/components/common/AmountInput';
import { ChartPanel } from '@/components/common/ChartPanel';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { DatePicker } from '@/components/common/DatePicker';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { InlineAlert } from '@/components/common/InlineAlert';
import { LoadingState } from '@/components/common/LoadingState';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { SectionHeading } from '@/components/common/SectionHeading';
import { StatusBadge } from '@/components/common/StatusBadge';
import { SummaryMetricCard } from '@/components/common/SummaryMetricCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  dateOnlyToLocalDate,
  dateToDateOnly,
  formatDateOnly,
  formatMoneyString,
  getTodayDateOnly,
} from '@/lib/format';
import { useCategories } from '@/features/transactions/use-transactions';
import { RiskRadarPanel } from './RiskRadarPanel';
import { ScenarioSimulatorPanel } from './ScenarioSimulatorPanel';
import {
  useCreateObligation,
  useDeleteObligation,
  useObligations,
  useProjection,
  useUpdateForesightSettings,
} from './useForesight';

function confidenceVariant(level) {
  if (level === 'strong') return 'success';
  if (level === 'reasonable') return 'info';
  if (level === 'preliminary') return 'warning';
  return 'info';
}

const ALLOWED_TABS = new Set(['overview', 'simulator', 'risks', 'obligations']);

export function OutlookPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedTab = searchParams.get('tab');
  const activeTab = ALLOWED_TABS.has(requestedTab) ? requestedTab : 'overview';

  const [horizonDays, setHorizonDays] = useState(30);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [obDialogOpen, setObDialogOpen] = useState(false);
  const [deletingObligation, setDeletingObligation] = useState(null);

  const projectionQuery = useProjection({ horizonDays });
  const obligationsQuery = useObligations();
  const categoriesQuery = useCategories('EXPENSE');
  const updateSettings = useUpdateForesightSettings();
  const createObligation = useCreateObligation();
  const deleteObligation = useDeleteObligation();

  const data = projectionQuery.data;
  const currency = data?.currency ?? 'INR';
  const expenseCategories = categoriesQuery.data ?? [];

  function handleTabChange(nextTab) {
    const nextParams = new URLSearchParams(searchParams);
    if (nextTab === 'overview') {
      nextParams.delete('tab');
    } else {
      nextParams.set('tab', nextTab);
    }
    setSearchParams(nextParams, { replace: true });
  }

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

  function handleConfirmDeleteObligation() {
    if (!deletingObligation) return;
    deleteObligation.mutate(deletingObligation.id, {
      onSuccess: () => {
        toast.success('Obligation removed.');
        setDeletingObligation(null);
      },
      onError: (err) => toast.error(err?.message || 'Could not remove obligation.'),
    });
  }

  const chartData = (data?.dailyProjections ?? []).map((day) => ({
    date: day.date.slice(5),
    value: Number(
      data.openingBalance?.reliable
        ? day.projectedClosingBalance
        : day.projectedCumulativeNetCashFlow
    ),
  }));

  const obligations = obligationsQuery.data ?? [];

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
                <SelectGroup>
                  <SelectItem value="14">14 days</SelectItem>
                  <SelectItem value="30">30 days</SelectItem>
                  <SelectItem value="60">60 days</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={openSettings}>
              <Settings2 className="size-4" aria-hidden="true" />
              <span>Balance & reserve</span>
            </Button>
          </div>
        }
      />

      {projectionQuery.isPending ? (
        <LoadingState label="Calculating financial projection…" />
      ) : projectionQuery.isError ? (
        <ErrorState
          title="Unable to load financial outlook"
          description={projectionQuery.error?.message || 'Your saved data has not been changed. Try again.'}
          onRetry={() => projectionQuery.refetch()}
        />
      ) : data ? (
        <Tabs value={activeTab} onValueChange={handleTabChange} className="flex flex-col gap-6">
          <TabsList className="w-full justify-start sm:w-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="simulator">Can I afford this?</TabsTrigger>
            <TabsTrigger value="risks">Risk radar</TabsTrigger>
            <TabsTrigger value="obligations">Obligations</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="flex flex-col gap-6">
            {data.localSource ? (
              <StatusBadge
                variant="info"
                label="Showing offline projection from cached data"
                className="self-start"
              />
            ) : null}

            {!data.openingBalance.reliable ? (
              <InlineAlert
                variant="info"
                title="Opening balance not set"
                message="Showing projected net cash flow only so we never fabricate an available bank balance. Click Balance & reserve to confirm your starting balance."
              />
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryMetricCard
                label={
                  data.openingBalance.reliable
                    ? `Projected balance (${horizonDays}d)`
                    : `Projected net cash flow (${horizonDays}d)`
                }
                value={formatMoneyString(
                  data.openingBalance.reliable
                    ? data.summary.projectedClosingBalance
                    : data.summary.projectedNetCashFlow,
                  currency
                )}
                icon={Wallet}
              />
              <SummaryMetricCard
                label="Confirmed obligations"
                value={formatMoneyString(data.summary.totalConfirmedObligations, currency)}
                icon={CalendarClock}
              />
              <SummaryMetricCard
                label="Estimated variable spend"
                value={formatMoneyString(data.summary.totalEstimatedVariableExpenses, currency)}
                icon={TrendingUp}
              />
              <SummaryMetricCard
                label="Financial runway"
                value={
                  data.runway.days !== null
                    ? `${data.runway.days} days`
                    : data.runway.basis === 'positive_or_neutral_cash_flow'
                      ? 'Stable'
                      : 'Set balance'
                }
              />
            </div>

            <ChartPanel
              title={`Projected ${horizonDays}-day trajectory`}
              description="Forecasted from your recent spending patterns and confirmed obligations."
              periodControl={
                <StatusBadge
                  variant={confidenceVariant(data.confidence.level)}
                  label={`Confidence: ${data.confidence.level}`}
                />
              }
              empty={chartData.length === 0}
            >
              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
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
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="var(--color-secondary)"
                      fill="var(--color-success-container)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </ChartPanel>

            {data.savingsProjection ? (
              <div className="grid gap-4 lg:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Savings projection</CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-3 pt-0 sm:grid-cols-3">
                    <div className="flex flex-col gap-1 rounded-sm border border-border-subtle bg-surface-sunken p-3">
                      <span className="type-label-sm text-on-surface-secondary">
                        Current window net
                      </span>
                      <span className="type-body-md font-semibold tabular-nums text-on-surface">
                        {formatMoneyString(data.savingsProjection.currentWindowNetSavings, currency)}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1 rounded-sm border border-border-subtle bg-surface-sunken p-3">
                      <span className="type-label-sm text-on-surface-secondary">
                        Savings rate
                      </span>
                      <span className="type-body-md font-semibold tabular-nums text-on-surface">
                        {data.savingsProjection.savingsRatePercent !== null &&
                        data.savingsProjection.savingsRatePercent !== undefined
                          ? `${data.savingsProjection.savingsRatePercent}%`
                          : 'No income'}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1 rounded-sm border border-border-subtle bg-surface-sunken p-3">
                      <span className="type-label-sm text-on-surface-secondary">
                        Est. monthly savings
                      </span>
                      <span className="type-body-md font-semibold tabular-nums text-on-surface">
                        {formatMoneyString(data.savingsProjection.estimatedMonthlySavings, currency)}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Runway and reserve details</CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-3 pt-0 sm:grid-cols-3">
                    <div className="flex flex-col gap-1 rounded-sm border border-border-subtle bg-surface-sunken p-3">
                      <span className="type-label-sm text-on-surface-secondary">
                        Minimum reserve
                      </span>
                      <span className="type-body-md font-semibold tabular-nums text-on-surface">
                        {data.minimumReserve
                          ? formatMoneyString(data.minimumReserve, currency)
                          : 'Not set'}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1 rounded-sm border border-border-subtle bg-surface-sunken p-3">
                      <span className="type-label-sm text-on-surface-secondary">
                        Reserve breach date
                      </span>
                      <span className="type-body-md font-semibold tabular-nums text-on-surface">
                        {data.runway?.reserveBreachDate
                          ? formatDateOnly(data.runway.reserveBreachDate)
                          : 'None in horizon'}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1 rounded-sm border border-border-subtle bg-surface-sunken p-3">
                      <span className="type-label-sm text-on-surface-secondary">
                        Next expected income
                      </span>
                      <span className="type-body-md font-semibold tabular-nums text-on-surface">
                        {data.runway?.nextExpectedIncomeDate
                          ? formatDateOnly(data.runway.nextExpectedIncomeDate)
                          : 'None scheduled'}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : null}

            {data.budgetForecasts?.length > 0 ? (
              <Card>
                <CardHeader>
                  <CardTitle>Budget exhaustion forecasts</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <Table containerLabel="Budget exhaustion forecasts">
                    <TableHeader>
                      <TableRow className="hover:bg-transparent">
                        <TableHead scope="col">Category</TableHead>
                        <TableHead scope="col" className="text-right">
                          Limit
                        </TableHead>
                        <TableHead scope="col" className="text-right">
                          Actual
                        </TableHead>
                        <TableHead scope="col" className="text-right">
                          Remaining
                        </TableHead>
                        <TableHead scope="col" className="text-right">
                          Projected final
                        </TableHead>
                        <TableHead scope="col" className="text-right">
                          Variance
                        </TableHead>
                        <TableHead scope="col">Est. exhaustion</TableHead>
                        <TableHead scope="col">Confidence</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.budgetForecasts.map((bf) => (
                        <TableRow key={bf.categoryId}>
                          <TableCell>
                            <div className="flex flex-col gap-0.5">
                              <span>{bf.categoryName}</span>
                              {bf.explanation ? (
                                <span className="type-body-sm text-on-surface-muted">
                                  {bf.explanation}
                                </span>
                              ) : null}
                            </div>
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {formatMoneyString(bf.limit, currency)}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {formatMoneyString(bf.actualSpent, currency)}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {formatMoneyString(bf.remaining, currency)}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {formatMoneyString(bf.projectedFinalSpend, currency)}
                          </TableCell>
                          <TableCell
                            className={`text-right tabular-nums ${
                              String(bf.projectedVariance).startsWith('-')
                                ? 'text-danger'
                                : 'text-on-surface'
                            }`}
                          >
                            {formatMoneyString(bf.projectedVariance, currency)}
                          </TableCell>
                          <TableCell className="tabular-nums">
                            {bf.estimatedExhaustionDate
                              ? formatDateOnly(bf.estimatedExhaustionDate)
                              : bf.status === 'exceeded'
                                ? 'Exceeded'
                                : 'On track'}
                          </TableCell>
                          <TableCell>
                            <StatusBadge
                              variant={confidenceVariant(bf.confidence)}
                              label={bf.confidence}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            ) : null}

            <Card>
              <CardHeader>
                <CardTitle>Forecast assumptions</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="flex list-disc flex-col gap-1 pl-5 type-body-sm text-on-surface-secondary">
                  {data.confidence.assumptions.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="simulator">
            <ScenarioSimulatorPanel currency={currency} categories={expenseCategories} />
          </TabsContent>

          <TabsContent value="risks">
            <RiskRadarPanel />
          </TabsContent>

          <TabsContent value="obligations" className="flex flex-col gap-4">
            <SectionHeading
              title="Confirmed obligations"
              description="Only confirmed obligations are included as guaranteed commitments in projections."
              actions={
                <Button size="sm" onClick={() => setObDialogOpen(true)}>
                  <Plus className="size-4" aria-hidden="true" />
                  <span>Add obligation</span>
                </Button>
              }
            />

            {obligations.length === 0 ? (
              <EmptyState
                title="No confirmed obligations added yet"
                description="Add a recurring bill, subscription, or expected income to improve your 30-day projection accuracy."
                action={
                  <Button size="sm" variant="secondary" onClick={() => setObDialogOpen(true)}>
                    Add obligation
                  </Button>
                }
              />
            ) : (
              <Card>
                <CardContent className="p-0">
                  <Table containerLabel="Confirmed obligations">
                    <TableHeader>
                      <TableRow className="hover:bg-transparent">
                        <TableHead scope="col">Merchant / Name</TableHead>
                        <TableHead scope="col">Type</TableHead>
                        <TableHead scope="col">Frequency</TableHead>
                        <TableHead scope="col">Next due</TableHead>
                        <TableHead scope="col" className="text-right">
                          Amount
                        </TableHead>
                        <TableHead scope="col" className="text-right">
                          Action
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {obligations.map((ob) => (
                        <TableRow key={ob.id}>
                          <TableCell>{ob.merchant}</TableCell>
                          <TableCell>{ob.type}</TableCell>
                          <TableCell>{ob.frequency}</TableCell>
                          <TableCell className="tabular-nums">
                            {formatDateOnly(ob.nextDueDate)}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {formatMoneyString(ob.amount, ob.currency || currency)}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              aria-label={`Delete ${ob.merchant}`}
                              onClick={() => setDeletingObligation(ob)}
                            >
                              <Trash2 className="size-4" aria-hidden="true" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      ) : null}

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
              <AmountInput
                id="set-opening"
                currency={currency}
                placeholder="18000.00"
                value={openingBalance}
                onChange={(e) => setOpeningBalance(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="set-reserve">Minimum reserve ({currency})</Label>
              <AmountInput
                id="set-reserve"
                currency={currency}
                placeholder="5000.00"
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
                    <SelectGroup>
                      <SelectItem value="EXPENSE">Expense</SelectItem>
                      <SelectItem value="INCOME">Expected income</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="ob-amount">Amount ({currency})</Label>
                <AmountInput
                  id="ob-amount"
                  currency={currency}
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
                    <SelectGroup>
                      <SelectItem value="ONCE">One-time</SelectItem>
                      <SelectItem value="WEEKLY">Weekly</SelectItem>
                      <SelectItem value="FORTNIGHTLY">Fortnightly</SelectItem>
                      <SelectItem value="MONTHLY">Monthly</SelectItem>
                      <SelectItem value="QUARTERLY">Quarterly</SelectItem>
                      <SelectItem value="ANNUALLY">Annually</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="ob-date">Next due date</Label>
                <DatePicker
                  id="ob-date"
                  value={dateOnlyToLocalDate(obForm.nextDueDate)}
                  onChange={(date) => {
                    const next = dateToDateOnly(date);
                    if (next) setObForm((f) => ({ ...f, nextDueDate: next }));
                  }}
                  ariaLabel="Next due date"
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

      <ConfirmDialog
        open={Boolean(deletingObligation)}
        onOpenChange={(nextOpen) => {
          if (!nextOpen && !deleteObligation.isPending) {
            setDeletingObligation(null);
          }
        }}
        title="Delete obligation?"
        description={
          deletingObligation
            ? `This will remove "${deletingObligation.merchant}" (${formatMoneyString(deletingObligation.amount, deletingObligation.currency || currency)}) from future projections.`
            : undefined
        }
        confirmLabel="Delete obligation"
        isPending={deleteObligation.isPending}
        onConfirm={handleConfirmDeleteObligation}
      />
    </PageContainer>
  );
}
