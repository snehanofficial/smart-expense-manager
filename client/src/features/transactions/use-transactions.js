import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useOffline } from '@/offline/OfflineProvider';
import {
  createTransactionLocal,
  deleteTransactionLocal,
  getTransactionByIdLocal,
  listCategoriesLocal,
  listTransactionsLocal,
  reconcileTransactionsFromServer,
  saveCategoriesLocal,
  updateTransactionLocal,
} from '@/offline/repositories/transactions-repository';
import { evaluateLocalBudgetAlerts } from '@/offline/repositories/notifications-repository';
import {
  createExpense,
  createIncome,
  deleteExpense,
  deleteIncome,
  fetchCategories,
  fetchExpenseById,
  fetchExpenses,
  fetchIncome,
  fetchIncomeById,
  updateExpense,
  updateIncome,
} from './transactions-api';
import { DEPENDENT_FINANCIAL_QUERY_KEYS, transactionKeys } from './transactions-keys';

function invalidateFinancialViews(queryClient, primaryKey) {
  const keysToInvalidate = [primaryKey, ...DEPENDENT_FINANCIAL_QUERY_KEYS];
  return Promise.all(
    keysToInvalidate.map((queryKey) => queryClient.invalidateQueries({ queryKey }))
  );
}

export function useCategories(type) {
  const { activeUserId, isOnline } = useOffline();

  return useQuery({
    queryKey: activeUserId
      ? ['account', activeUserId, ...transactionKeys.categories(type)]
      : transactionKeys.categories(type),
    queryFn: async () => {
      if (!activeUserId) {
        return fetchCategories(type);
      }
      const local = await listCategoriesLocal(activeUserId, type);
      if (!isOnline) {
        return local;
      }
      try {
        const remote = await fetchCategories(type);
        await saveCategoriesLocal(activeUserId, remote);
        return remote;
      } catch (error) {
        if (local.length > 0 || error?.status === 0) return local;
        throw error;
      }
    },
    staleTime: 5 * 60 * 1000,
    placeholderData: keepPreviousData,
  });
}

export function useExpenses(filters = {}, options = {}) {
  const { activeUserId, isOnline } = useOffline();

  return useQuery({
    queryKey: activeUserId
      ? ['account', activeUserId, ...transactionKeys.expenseList(filters)]
      : transactionKeys.expenseList(filters),
    queryFn: async () => {
      if (!activeUserId) {
        return fetchExpenses(filters);
      }
      const local = await listTransactionsLocal(activeUserId, 'expense', filters);
      if (!isOnline) {
        return local;
      }
      try {
        const remote = await fetchExpenses(filters);
        await reconcileTransactionsFromServer(activeUserId, 'expense', remote.items);
        return await listTransactionsLocal(activeUserId, 'expense', filters);
      } catch (error) {
        if (local.items.length > 0 || error?.status === 0) return local;
        throw error;
      }
    },
    placeholderData: keepPreviousData,
    enabled: options.enabled ?? true,
  });
}

export function useExpense(id, options = {}) {
  const { activeUserId, isOnline } = useOffline();

  return useQuery({
    queryKey: activeUserId
      ? ['account', activeUserId, ...transactionKeys.expenseDetail(id)]
      : transactionKeys.expenseDetail(id),
    queryFn: async () => {
      if (!activeUserId) return fetchExpenseById(id);
      const local = await getTransactionByIdLocal(activeUserId, 'expense', id);
      if (!isOnline) return local;
      try {
        const remote = await fetchExpenseById(id);
        await reconcileTransactionsFromServer(activeUserId, 'expense', remote ? [remote] : []);
        return (await getTransactionByIdLocal(activeUserId, 'expense', id)) ?? remote;
      } catch (error) {
        if (local || error?.status === 0) return local;
        throw error;
      }
    },
    enabled: Boolean(id) && (options.enabled ?? true),
  });
}

export function useCreateExpense() {
  const queryClient = useQueryClient();
  const { activeUserId, activeUser } = useOffline();

  return useMutation({
    mutationFn: async (payload) => {
      if (!activeUserId) {
        return createExpense(payload);
      }
      const record = await createTransactionLocal(activeUserId, 'expense', payload);
      await evaluateLocalBudgetAlerts(
        activeUserId,
        record.date?.slice(0, 7),
        activeUser?.currency ?? 'INR',
        activeUser?.timezone ?? 'Asia/Kolkata'
      );
      return record;
    },
    onSuccess: () => invalidateFinancialViews(queryClient, transactionKeys.expensesRoot),
  });
}

export function useUpdateExpense() {
  const queryClient = useQueryClient();
  const { activeUserId, activeUser } = useOffline();

  return useMutation({
    mutationFn: async (variables) => {
      if (!activeUserId) {
        return updateExpense(variables);
      }
      const updated = await updateTransactionLocal(
        activeUserId,
        'expense',
        variables.id,
        variables.data
      );
      await evaluateLocalBudgetAlerts(
        activeUserId,
        updated.date?.slice(0, 7),
        activeUser?.currency ?? 'INR',
        activeUser?.timezone ?? 'Asia/Kolkata'
      );
      return updated;
    },
    onSuccess: (updated) => {
      if (updated?.id) {
        queryClient.setQueryData(transactionKeys.expenseDetail(updated.id), updated);
      }
      return invalidateFinancialViews(queryClient, transactionKeys.expensesRoot);
    },
  });
}

export function useDeleteExpense() {
  const queryClient = useQueryClient();
  const { activeUserId } = useOffline();

  return useMutation({
    mutationFn: async (id) => {
      if (!activeUserId) {
        return deleteExpense(id);
      }
      await deleteTransactionLocal(activeUserId, 'expense', id);
      return undefined;
    },
    onSuccess: (_result, deletedId) => {
      if (deletedId) {
        queryClient.removeQueries({ queryKey: transactionKeys.expenseDetail(deletedId) });
      }
      return invalidateFinancialViews(queryClient, transactionKeys.expensesRoot);
    },
  });
}

export function useIncome(filters = {}, options = {}) {
  const { activeUserId, isOnline } = useOffline();

  return useQuery({
    queryKey: activeUserId
      ? ['account', activeUserId, ...transactionKeys.incomeList(filters)]
      : transactionKeys.incomeList(filters),
    queryFn: async () => {
      if (!activeUserId) {
        return fetchIncome(filters);
      }
      const local = await listTransactionsLocal(activeUserId, 'income', filters);
      if (!isOnline) {
        return local;
      }
      try {
        const remote = await fetchIncome(filters);
        await reconcileTransactionsFromServer(activeUserId, 'income', remote.items);
        return await listTransactionsLocal(activeUserId, 'income', filters);
      } catch (error) {
        if (local.items.length > 0 || error?.status === 0) return local;
        throw error;
      }
    },
    placeholderData: keepPreviousData,
    enabled: options.enabled ?? true,
  });
}

export function useIncomeRecord(id, options = {}) {
  const { activeUserId, isOnline } = useOffline();

  return useQuery({
    queryKey: activeUserId
      ? ['account', activeUserId, ...transactionKeys.incomeDetail(id)]
      : transactionKeys.incomeDetail(id),
    queryFn: async () => {
      if (!activeUserId) return fetchIncomeById(id);
      const local = await getTransactionByIdLocal(activeUserId, 'income', id);
      if (!isOnline) return local;
      try {
        const remote = await fetchIncomeById(id);
        await reconcileTransactionsFromServer(activeUserId, 'income', remote ? [remote] : []);
        return (await getTransactionByIdLocal(activeUserId, 'income', id)) ?? remote;
      } catch (error) {
        if (local || error?.status === 0) return local;
        throw error;
      }
    },
    enabled: Boolean(id) && (options.enabled ?? true),
  });
}

export function useCreateIncome() {
  const queryClient = useQueryClient();
  const { activeUserId } = useOffline();

  return useMutation({
    mutationFn: async (payload) => {
      if (!activeUserId) {
        return createIncome(payload);
      }
      return createTransactionLocal(activeUserId, 'income', payload);
    },
    onSuccess: () => invalidateFinancialViews(queryClient, transactionKeys.incomeRoot),
  });
}

export function useUpdateIncome() {
  const queryClient = useQueryClient();
  const { activeUserId } = useOffline();

  return useMutation({
    mutationFn: async (variables) => {
      if (!activeUserId) {
        return updateIncome(variables);
      }
      return updateTransactionLocal(activeUserId, 'income', variables.id, variables.data);
    },
    onSuccess: (updated) => {
      if (updated?.id) {
        queryClient.setQueryData(transactionKeys.incomeDetail(updated.id), updated);
      }
      return invalidateFinancialViews(queryClient, transactionKeys.incomeRoot);
    },
  });
}

export function useDeleteIncome() {
  const queryClient = useQueryClient();
  const { activeUserId } = useOffline();

  return useMutation({
    mutationFn: async (id) => {
      if (!activeUserId) {
        return deleteIncome(id);
      }
      await deleteTransactionLocal(activeUserId, 'income', id);
      return undefined;
    },
    onSuccess: (_result, deletedId) => {
      if (deletedId) {
        queryClient.removeQueries({ queryKey: transactionKeys.incomeDetail(deletedId) });
      }
      return invalidateFinancialViews(queryClient, transactionKeys.incomeRoot);
    },
  });
}
