import { useState } from 'react';
import { ChevronLeft, ChevronRight, Loader2, Pencil, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { BudgetCard, getBudgetStatus } from '@/components/common/BudgetCard';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { InlineAlert } from '@/components/common/InlineAlert';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { SectionHeading } from '@/components/common/SectionHeading';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { formatMoneyString, useCategories } from '@/features/transactions';
import { useSession } from '@/lib/auth-client';
import { CategoryBudgetDialog } from './CategoryBudgetDialog';
import { MonthlyBudgetDialog } from './MonthlyBudgetDialog';
import {
  formatAbsoluteMoneyString,
  formatMonthLabel,
  getCurrentMonthKey,
  isNegativeMoneyString,
  shiftMonthKey,
} from './budgets-utils';
import {
  useBudgetSummary,
  useDeleteCategoryBudget,
  useUpsertCategoryBudget,
  useUpsertMonthlyBudget,
} from './use-budgets';

function BudgetsLoadingSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading budgets" className="space-y-6">
      <Card className="space-y-4 p-6">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-9 w-52" />
        <Skeleton className="h-2.5 w-full rounded-full" />
        <div className="flex justify-between">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-4 w-32" />
        </div>
      </Card>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <BudgetCard loading />
        <BudgetCard loading />
        <BudgetCard loading />
      </div>
    </div>
  );
}

export function BudgetsPage() {
  const { data: session } = useSession();
  const [selectedMonth, setSelectedMonth] = useState(() => getCurrentMonthKey());
  const [monthlyDialogOpen, setMonthlyDialogOpen] = useState(false);
  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false);
  const [editingAllocation, setEditingAllocation] = useState(null);
  const [deletingAllocation, setDeletingAllocation] = useState(null);

  const budgetQuery = useBudgetSummary(selectedMonth);
  const categoriesQuery = useCategories('EXPENSE');

  const upsertMonthlyMutation = useUpsertMonthlyBudget();
  const upsertCategoryMutation = useUpsertCategoryBudget();
  const deleteCategoryMutation = useDeleteCategoryBudget();

  const summary = budgetQuery.data;
  const currency = summary?.currency ?? session?.user?.currency ?? 'INR';
  const hasOverallBudget = summary?.overallLimit !== null && summary?.overallLimit !== undefined;
  const allocatedIds = new Set((summary?.categories ?? []).map((item) => item.categoryId));

  const availableCategoriesForDialog = editingAllocation
    ? (categoriesQuery.data ?? [])
    : (categoriesQuery.data ?? []).filter((category) => !allocatedIds.has(category.id));

  const isUnauthorized = budgetQuery.error?.status === 401;

  async function handleSaveMonthlyBudget(values) {
    await upsertMonthlyMutation.mutateAsync({
      month: selectedMonth,
      amount: values.amount,
    });
    toast.success(hasOverallBudget ? 'Monthly budget updated.' : 'Monthly budget set.');
    setMonthlyDialogOpen(false);
  }

  async function handleSaveCategoryBudget(values) {
    await upsertCategoryMutation.mutateAsync({
      month: selectedMonth,
      categoryId: values.categoryId,
      amount: values.amount,
    });
    toast.success(editingAllocation ? 'Category budget updated.' : 'Category budget added.');
    setCategoryDialogOpen(false);
    setEditingAllocation(null);
  }

  async function handleConfirmDeleteAllocation() {
    if (!deletingAllocation?.categoryId) return;
    try {
      await deleteCategoryMutation.mutateAsync({
        month: selectedMonth,
        categoryId: deletingAllocation.categoryId,
      });
      toast.success(`Removed ${deletingAllocation.categoryName} budget.`);
      setDeletingAllocation(null);
    } catch (error) {
      toast.error(error?.message || 'Unable to delete category budget.');
    }
  }

  const overallPercent = Number(summary?.utilizationPercent ?? 0);
  const overallStatus = getBudgetStatus(overallPercent);
  const isOverallOver = isNegativeMoneyString(summary?.remaining);

  return (
    <PageContainer>
      <PageHeader
        title="Budgets"
        description="Set overall monthly spending limits and track category allocations."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {budgetQuery.isFetching && !budgetQuery.isPending ? (
              <StatusBadge variant="info" label="Updating" icon={Loader2} />
            ) : null}

            <div
              role="group"
              aria-label="Select budget month"
              className="flex items-center rounded-sm border border-border-default bg-surface-raised"
            >
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-9"
                aria-label="Previous month"
                onClick={() => setSelectedMonth((prev) => shiftMonthKey(prev, -1))}
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </Button>
              <span className="min-w-[132px] px-2 text-center type-label-lg text-on-surface tabular-nums">
                {formatMonthLabel(selectedMonth)}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-9"
                aria-label="Next month"
                onClick={() => setSelectedMonth((prev) => shiftMonthKey(prev, 1))}
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        }
      />

      {budgetQuery.isPending ? (
        <BudgetsLoadingSkeleton />
      ) : budgetQuery.isError ? (
        <ErrorState
          title={isUnauthorized ? 'Your session has expired' : 'Unable to load monthly budget'}
          description={
            isUnauthorized
              ? 'Please sign in again to manage your budgets.'
              : budgetQuery.error?.message || 'Something went wrong while fetching your budget.'
          }
          actionLabel={isUnauthorized ? undefined : 'Try again'}
          onAction={isUnauthorized ? undefined : () => budgetQuery.refetch()}
        />
      ) : !hasOverallBudget ? (
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <h2 className="type-headline-md text-on-surface">
                  No budget set for {formatMonthLabel(selectedMonth)}
                </h2>
                <p className="type-body-md text-on-surface-muted">
                  Spent so far:{' '}
                  <span className="font-medium text-on-surface tabular-nums">
                    {formatMoneyString(summary?.totalSpent ?? '0.00', currency)}
                  </span>
                  . Set an overall limit to start tracking utilization and category allocations.
                </p>
              </div>
              <Button type="button" onClick={() => setMonthlyDialogOpen(true)}>
                <Plus className="size-4" aria-hidden="true" />
                Set monthly budget
              </Button>
            </div>
          </Card>

          <EmptyState
            title="Category allocations appear after setting a monthly limit"
            description="Once you choose a monthly spending limit, you can divide it across expense categories."
            actionLabel="Set monthly budget"
            onAction={() => setMonthlyDialogOpen(true)}
          />
        </div>
      ) : (
        <div className="space-y-6">
          {summary.allocationExceedsOverall ? (
            <InlineAlert
              variant="warning"
              title="Category allocations exceed overall limit"
              description={`Allocated category budgets total ${formatMoneyString(summary.allocatedTotal, currency)}, which is above your ${formatMoneyString(summary.overallLimit, currency)} overall limit.`}
            />
          ) : null}

          <Card className="space-y-4 p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="type-headline-md text-on-surface">
                    Overall budget · {formatMonthLabel(selectedMonth)}
                  </h2>
                  <StatusBadge
                    variant={overallStatus.badgeVariant}
                    icon={overallStatus.icon}
                    label={overallStatus.label}
                  />
                </div>
                <p className="type-body-sm text-on-surface-muted">
                  {isOverallOver ? 'Over monthly limit' : 'Remaining this month'}
                </p>
              </div>

              <Button type="button" variant="secondary" onClick={() => setMonthlyDialogOpen(true)}>
                <Pencil className="size-4" aria-hidden="true" />
                Edit limit
              </Button>
            </div>

            <div className="flex flex-wrap items-baseline gap-2">
              <span className="type-metric-lg text-on-surface tabular-nums">
                {formatAbsoluteMoneyString(summary.remaining, currency)}
              </span>
              <span className="type-data-md text-on-surface-muted tabular-nums">
                / {formatMoneyString(summary.overallLimit, currency)} limit
              </span>
            </div>

            <Progress
              value={Math.min(100, Math.max(0, overallPercent))}
              status={overallStatus.key}
              aria-label={`Overall monthly budget progress: ${summary.utilizationPercent}% spent, ${overallStatus.label}`}
            />

            <div className="flex flex-wrap items-center justify-between gap-2 type-data-md">
              <span className="text-on-surface-secondary tabular-nums">
                {summary.utilizationPercent}% spent (
                {formatMoneyString(summary.totalSpent, currency)})
              </span>
              <span className="text-on-surface-muted tabular-nums">
                Allocated: {formatMoneyString(summary.allocatedTotal, currency)}
              </span>
            </div>
          </Card>

          <section className="space-y-4">
            <SectionHeading
              title="Category allocations"
              action={
                <Button
                  type="button"
                  size="sm"
                  disabled={availableCategoriesForDialog.length === 0 && !editingAllocation}
                  onClick={() => {
                    setEditingAllocation(null);
                    setCategoryDialogOpen(true);
                  }}
                >
                  <Plus className="size-4" aria-hidden="true" />
                  Add category budget
                </Button>
              }
            />

            {summary.categories.length === 0 ? (
              <EmptyState
                title="No category budgets yet"
                description="Break down your monthly limit by category to spot overspending earlier."
                actionLabel="Add category budget"
                onAction={() => {
                  setEditingAllocation(null);
                  setCategoryDialogOpen(true);
                }}
              />
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {summary.categories.map((category) => {
                  const isOver = isNegativeMoneyString(category.remaining);
                  return (
                    <div key={category.categoryId} className="relative flex flex-col gap-2">
                      <BudgetCard
                        category={category.categoryName}
                        spentFormatted={formatMoneyString(category.spent, currency)}
                        limitFormatted={formatMoneyString(category.limit, currency)}
                        remainingFormatted={formatAbsoluteMoneyString(category.remaining, currency)}
                        overspentFormatted={
                          isOver
                            ? formatAbsoluteMoneyString(category.remaining, currency)
                            : undefined
                        }
                        percent={Number(category.utilizationPercent)}
                        onEdit={() => {
                          setEditingAllocation(category);
                          setCategoryDialogOpen(true);
                        }}
                      />
                      <div className="flex justify-end px-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="text-on-surface-muted hover:text-danger"
                          aria-label={`Remove ${category.categoryName} budget`}
                          onClick={() => setDeletingAllocation(category)}
                        >
                          <Trash2 className="size-3.5" aria-hidden="true" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      <MonthlyBudgetDialog
        open={monthlyDialogOpen}
        onOpenChange={setMonthlyDialogOpen}
        month={selectedMonth}
        currency={currency}
        initialAmount={summary?.overallLimit ?? null}
        isSubmitting={upsertMonthlyMutation.isPending}
        onSubmit={handleSaveMonthlyBudget}
      />

      <CategoryBudgetDialog
        open={categoryDialogOpen}
        onOpenChange={(nextOpen) => {
          setCategoryDialogOpen(nextOpen);
          if (!nextOpen) setEditingAllocation(null);
        }}
        month={selectedMonth}
        currency={currency}
        categories={availableCategoriesForDialog}
        initialAllocation={editingAllocation}
        isCategoriesLoading={categoriesQuery.isPending}
        categoriesError={categoriesQuery.error}
        isSubmitting={upsertCategoryMutation.isPending}
        onSubmit={handleSaveCategoryBudget}
      />

      <ConfirmDialog
        open={Boolean(deletingAllocation)}
        onOpenChange={(nextOpen) => {
          if (!nextOpen && !deleteCategoryMutation.isPending) {
            setDeletingAllocation(null);
          }
        }}
        title="Remove category budget?"
        description={
          deletingAllocation
            ? `This will remove the ${deletingAllocation.categoryName} allocation for ${formatMonthLabel(selectedMonth)}. Your recorded expenses will not be deleted.`
            : undefined
        }
        confirmLabel="Remove budget"
        isPending={deleteCategoryMutation.isPending}
        onConfirm={handleConfirmDeleteAllocation}
      />
    </PageContainer>
  );
}
