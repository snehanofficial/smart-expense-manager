import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  deleteCategoryBudget,
  fetchBudgetSummary,
  upsertCategoryBudget,
  upsertMonthlyBudget,
} from './budgets-api';
import { DEPENDENT_BUDGET_QUERY_KEYS, budgetKeys } from './budgets-keys';

function invalidateBudgetDependents(queryClient, month) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: budgetKeys.month(month) }),
    ...DEPENDENT_BUDGET_QUERY_KEYS.map((queryKey) => queryClient.invalidateQueries({ queryKey })),
  ]);
}

export function useBudgetSummary(month) {
  return useQuery({
    queryKey: budgetKeys.month(month),
    queryFn: () => fetchBudgetSummary(month),
    enabled: Boolean(month),
  });
}

export function useUpsertMonthlyBudget() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (variables) => upsertMonthlyBudget(variables),
    onSuccess: (snapshot, variables) => {
      const targetMonth = snapshot?.month ?? variables?.month;
      if (targetMonth && snapshot) {
        queryClient.setQueryData(budgetKeys.month(targetMonth), snapshot);
      }
      return invalidateBudgetDependents(queryClient, targetMonth);
    },
  });
}

export function useUpsertCategoryBudget() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (variables) => upsertCategoryBudget(variables),
    onSuccess: (snapshot, variables) => {
      const targetMonth = snapshot?.month ?? variables?.month;
      if (targetMonth && snapshot) {
        queryClient.setQueryData(budgetKeys.month(targetMonth), snapshot);
      }
      return invalidateBudgetDependents(queryClient, targetMonth);
    },
  });
}

export function useDeleteCategoryBudget() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (variables) => deleteCategoryBudget(variables),
    onSuccess: (_result, variables) => invalidateBudgetDependents(queryClient, variables?.month),
  });
}
