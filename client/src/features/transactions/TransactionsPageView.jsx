import { useEffect, useRef, useState } from 'react';
import { Download, Loader2, Plus, ScanText } from 'lucide-react';
import { toast } from 'sonner';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { InlineAlert } from '@/components/common/InlineAlert';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { Pagination } from '@/components/common/Pagination';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { useSession } from '@/lib/auth-client';
import { useOffline } from '@/offline/OfflineProvider';
import {
  exportTransactionsToCsv,
  listTransactionsLocal,
} from '@/offline/repositories/transactions-repository';
import { SmartCaptureDialog } from '@/features/smart-capture/SmartCaptureDialog';
import { TransactionFiltersBar } from './TransactionFiltersBar';
import { TransactionFormDialog } from './TransactionFormDialog';
import { TransactionList, TransactionListSkeleton } from './TransactionList';
import { formatDateOnly, formatMoneyString } from './transaction-utils';
import {
  useCategories,
  useCreateExpense,
  useCreateIncome,
  useDeleteExpense,
  useDeleteIncome,
  useExpenses,
  useIncome,
  useUpdateExpense,
  useUpdateIncome,
} from './use-transactions';

const PAGE_SIZE = 20;

export function TransactionsPageView({ kind = 'expense' }) {
  const isIncome = kind === 'income';
  const categoryType = isIncome ? 'INCOME' : 'EXPENSE';
  const pageTitle = isIncome ? 'Income' : 'Expenses';
  const pageDescription = isIncome
    ? 'Track your allowance, stipends, freelance work, and other income sources.'
    : 'Record, filter, edit, and review your spending transactions.';
  const singular = isIncome ? 'income' : 'expense';
  const addLabel = isIncome ? 'Add income' : 'Add expense';

  const { data: session } = useSession();
  const { activeUser, activeUserId, isOnline } = useOffline();
  const currency = session?.user?.currency ?? activeUser?.currency ?? 'INR';

  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [page, setPage] = useState(1);

  const listTopRef = useRef(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [captureOpen, setCaptureOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [deletingTransaction, setDeletingTransaction] = useState(null);

  useEffect(() => {
    const trimmed = searchInput.trim();
    if (trimmed === debouncedSearch) return undefined;
    const timer = setTimeout(() => {
      setDebouncedSearch(trimmed);
      setPage(1);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput, debouncedSearch]);

  const filters = {
    page,
    limit: PAGE_SIZE,
    sortBy,
    sortOrder,
    ...(debouncedSearch ? { search: debouncedSearch } : {}),
    ...(categoryId ? { categoryId } : {}),
    ...(fromDate ? { from: fromDate } : {}),
    ...(toDate ? { to: toDate } : {}),
  };

  const invalidDateRange = Boolean(fromDate && toDate && fromDate > toDate);

  const categoriesQuery = useCategories(categoryType);
  const expenseListQuery = useExpenses(filters, { enabled: !isIncome && !invalidDateRange });
  const incomeListQuery = useIncome(filters, { enabled: isIncome && !invalidDateRange });

  const listQuery = isIncome ? incomeListQuery : expenseListQuery;

  const createExpenseMutation = useCreateExpense();
  const updateExpenseMutation = useUpdateExpense();
  const deleteExpenseMutation = useDeleteExpense();
  const createIncomeMutation = useCreateIncome();
  const updateIncomeMutation = useUpdateIncome();
  const deleteIncomeMutation = useDeleteIncome();

  const createMutation = isIncome ? createIncomeMutation : createExpenseMutation;
  const updateMutation = isIncome ? updateIncomeMutation : updateExpenseMutation;
  const deleteMutation = isIncome ? deleteIncomeMutation : deleteExpenseMutation;

  const items = listQuery.data?.items ?? [];
  const meta = listQuery.data?.meta ?? { page: 1, limit: PAGE_SIZE, total: 0, totalPages: 0 };
  const hasActiveFilters = Boolean(searchInput.trim() || categoryId || fromDate || toDate);

  function handleResetFilters() {
    setSearchInput('');
    setDebouncedSearch('');
    setCategoryId('');
    setFromDate('');
    setToDate('');
    setSortBy('date');
    setSortOrder('desc');
    setPage(1);
  }

  function openCreateDialog() {
    setEditingTransaction(null);
    setDialogOpen(true);
  }

  function openEditDialog(transaction) {
    setEditingTransaction(transaction);
    setDialogOpen(true);
  }

  async function handleSubmitTransaction(values) {
    if (editingTransaction?.id) {
      await updateMutation.mutateAsync({ id: editingTransaction.id, data: values });
      toast.success(
        isOnline
          ? isIncome
            ? 'Income updated.'
            : 'Expense updated.'
          : isIncome
            ? 'Income updated on this device. Will sync when online.'
            : 'Expense updated on this device. Will sync when online.'
      );
    } else {
      await createMutation.mutateAsync(values);
      toast.success(
        isOnline
          ? isIncome
            ? 'Income added.'
            : 'Expense added.'
          : isIncome
            ? 'Income saved on this device. Will sync when online.'
            : 'Expense saved on this device. Will sync when online.'
      );
    }
    setDialogOpen(false);
    setEditingTransaction(null);
  }

  async function handleExportCsv() {
    try {
      const exportRows = activeUserId
        ? (await listTransactionsLocal(activeUserId, kind, { ...filters, page: 1, limit: 5000 }))
            .items
        : items;
      if (exportRows.length === 0) {
        toast.info('No records available to export.');
        return;
      }
      const csv = exportTransactionsToCsv(exportRows, kind, currency);
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `ledgerline-${kind}-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      toast.success(`Exported ${exportRows.length} ${kind} records.`);
    } catch {
      toast.error('Unable to export CSV right now.');
    }
  }

  async function handleConfirmDelete() {
    if (!deletingTransaction?.id) return;
    try {
      await deleteMutation.mutateAsync(deletingTransaction.id);
      toast.success(isIncome ? 'Income deleted.' : 'Expense deleted.');
      setDeletingTransaction(null);
    } catch (error) {
      toast.error(error?.message || `Unable to delete ${singular}.`);
    }
  }

  const isUnauthorized = listQuery.error?.status === 401;

  return (
    <PageContainer className="flex flex-col gap-6">
      <PageHeader
        className="mb-0"
        title={pageTitle}
        description={pageDescription}
        actions={
          <div className="flex items-center gap-3">
            {listQuery.isFetching && !listQuery.isPending ? (
              <StatusBadge variant="info" label="Updating…" icon={Loader2} />
            ) : null}
            <Button type="button" variant="outline" onClick={() => setCaptureOpen(true)}>
              <ScanText className="size-4" aria-hidden="true" />
              <span>Smart capture</span>
            </Button>
            <Button type="button" variant="outline" onClick={handleExportCsv}>
              <Download className="size-4" aria-hidden="true" />
              Export CSV
            </Button>
            <Button type="button" onClick={openCreateDialog}>
              <Plus className="size-4" aria-hidden="true" />
              {addLabel}
            </Button>
          </div>
        }
      />

      <TransactionFiltersBar
        kind={kind}
        search={searchInput}
        onSearchChange={setSearchInput}
        categoryId={categoryId}
        onCategoryChange={(value) => {
          setCategoryId(value);
          setPage(1);
        }}
        fromDate={fromDate}
        onFromDateChange={(value) => {
          setFromDate(value);
          setPage(1);
        }}
        toDate={toDate}
        onToDateChange={(value) => {
          setToDate(value);
          setPage(1);
        }}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSortChange={(nextSortBy, nextSortOrder) => {
          setSortBy(nextSortBy);
          setSortOrder(nextSortOrder);
          setPage(1);
        }}
        categories={categoriesQuery.data ?? []}
        isCategoriesLoading={categoriesQuery.isPending}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
      />

      {invalidDateRange ? (
        <InlineAlert
          variant="warning"
          title="Invalid date range"
          message="The start date cannot be after the end date. Adjust the dates to see matching transactions."
        />
      ) : null}

      {categoriesQuery.isError ? (
        <InlineAlert
          variant="error"
          title={`Unable to load ${isIncome ? 'income sources' : 'categories'}`}
          message={categoriesQuery.error?.message || 'Retry loading category options.'}
        />
      ) : null}

      {listQuery.isPending ? (
        <TransactionListSkeleton rows={5} />
      ) : listQuery.isError ? (
        <ErrorState
          title={
            isUnauthorized
              ? 'Your session has expired'
              : `Unable to load ${isIncome ? 'income records' : 'expenses'}`
          }
          description={
            isUnauthorized
              ? 'Please sign in again to access your transactions.'
              : listQuery.error?.message || 'Something went wrong while fetching your data.'
          }
          retryLabel={isUnauthorized ? undefined : 'Try again'}
          onRetry={isUnauthorized ? undefined : () => listQuery.refetch()}
        />
      ) : items.length === 0 ? (
        hasActiveFilters ? (
          <EmptyState
            title={`No matching ${isIncome ? 'income records' : 'expenses'}`}
            description="No transactions matched your current search or filters. Try adjusting or clearing them."
            action={
              <Button type="button" variant="secondary" onClick={handleResetFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <EmptyState
            title={isIncome ? 'No income recorded yet' : 'No expenses recorded yet'}
            description={
              isIncome
                ? 'Add your first income record to track allowances, stipends, or earnings.'
                : 'Add your first expense to start tracking your spending history.'
            }
            action={
              <Button type="button" variant="secondary" onClick={openCreateDialog}>
                <Plus className="size-4" aria-hidden="true" />
                {addLabel}
              </Button>
            }
          />
        )
      ) : (
        <div ref={listTopRef} className="flex scroll-mt-20 flex-col gap-4">
          <div className="flex items-center justify-between px-1 type-body-sm text-on-surface-muted">
            <span className="tabular-nums">
              {meta.total} {meta.total === 1 ? 'record' : 'records'}
            </span>
            <span>Amounts in {currency}</span>
          </div>

          <TransactionList
            items={items}
            kind={kind}
            currency={currency}
            isFetching={listQuery.isFetching}
            onEdit={openEditDialog}
            onDelete={setDeletingTransaction}
          />

          {meta.totalPages > 1 ? (
            <Pagination
              page={meta.page}
              totalPages={meta.totalPages}
              loading={listQuery.isFetching}
              scrollTargetRef={listTopRef}
              onPageChange={setPage}
            />
          ) : null}
        </div>
      )}

      <TransactionFormDialog
        open={dialogOpen}
        onOpenChange={(nextOpen) => {
          setDialogOpen(nextOpen);
          if (!nextOpen) setEditingTransaction(null);
        }}
        kind={kind}
        currency={currency}
        categories={categoriesQuery.data ?? []}
        isCategoriesLoading={categoriesQuery.isPending}
        categoriesError={categoriesQuery.error}
        initialTransaction={editingTransaction}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
        onSubmit={handleSubmitTransaction}
      />

      <SmartCaptureDialog
        open={captureOpen}
        onOpenChange={setCaptureOpen}
        kind={kind}
        currency={currency}
        categories={categoriesQuery.data ?? []}
        onConfirmSingle={handleSubmitTransaction}
      />

      <ConfirmDialog
        open={Boolean(deletingTransaction)}
        onOpenChange={(nextOpen) => {
          if (!nextOpen && !deleteMutation.isPending) {
            setDeletingTransaction(null);
          }
        }}
        title={`Delete ${singular}?`}
        description={
          deletingTransaction
            ? `This will permanently remove "${deletingTransaction.description?.trim() || deletingTransaction.categoryName || 'Untitled'}" (${formatMoneyString(deletingTransaction.amount, currency)} on ${formatDateOnly(deletingTransaction.date)}).`
            : undefined
        }
        confirmLabel={`Delete ${singular}`}
        isPending={deleteMutation.isPending}
        onConfirm={handleConfirmDelete}
      />
    </PageContainer>
  );
}
