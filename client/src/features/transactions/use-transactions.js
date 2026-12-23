import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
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
  return useQuery({
    queryKey: transactionKeys.categories(type),
    queryFn: () => fetchCategories(type),
    staleTime: 5 * 60 * 1000,
  });
}

export function useExpenses(filters = {}, options = {}) {
  return useQuery({
    queryKey: transactionKeys.expenseList(filters),
    queryFn: () => fetchExpenses(filters),
    placeholderData: keepPreviousData,
    enabled: options.enabled ?? true,
  });
}

export function useExpense(id, options = {}) {
  return useQuery({
    queryKey: transactionKeys.expenseDetail(id),
    queryFn: () => fetchExpenseById(id),
    enabled: Boolean(id) && (options.enabled ?? true),
  });
}

export function useCreateExpense() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => createExpense(payload),
    onSuccess: () => invalidateFinancialViews(queryClient, transactionKeys.expensesRoot),
  });
}

export function useUpdateExpense() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (variables) => updateExpense(variables),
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
  return useMutation({
    mutationFn: (id) => deleteExpense(id),
    onSuccess: (_result, deletedId) => {
      if (deletedId) {
        queryClient.removeQueries({ queryKey: transactionKeys.expenseDetail(deletedId) });
      }
      return invalidateFinancialViews(queryClient, transactionKeys.expensesRoot);
    },
  });
}

export function useIncome(filters = {}, options = {}) {
  return useQuery({
    queryKey: transactionKeys.incomeList(filters),
    queryFn: () => fetchIncome(filters),
    placeholderData: keepPreviousData,
    enabled: options.enabled ?? true,
  });
}

export function useIncomeRecord(id, options = {}) {
  return useQuery({
    queryKey: transactionKeys.incomeDetail(id),
    queryFn: () => fetchIncomeById(id),
    enabled: Boolean(id) && (options.enabled ?? true),
  });
}

export function useCreateIncome() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => createIncome(payload),
    onSuccess: () => invalidateFinancialViews(queryClient, transactionKeys.incomeRoot),
  });
}

export function useUpdateIncome() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (variables) => updateIncome(variables),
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
  return useMutation({
    mutationFn: (id) => deleteIncome(id),
    onSuccess: (_result, deletedId) => {
      if (deletedId) {
        queryClient.removeQueries({ queryKey: transactionKeys.incomeDetail(deletedId) });
      }
      return invalidateFinancialViews(queryClient, transactionKeys.incomeRoot);
    },
  });
}
