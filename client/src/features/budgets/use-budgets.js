import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useOffline } from '@/offline/OfflineProvider';
import {
  deleteCategoryBudgetLocal,
  getBudgetSummaryLocal,
  reconcileBudgetSummaryFromServer,
  upsertCategoryBudgetLocal,
  upsertMonthlyBudgetLocal,
} from '@/offline/repositories/budgets-repository';
import { evaluateLocalBudgetAlerts } from '@/offline/repositories/notifications-repository';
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
    queryClient.invalidateQueries({ queryKey: ['budgets'] }),
    ...DEPENDENT_BUDGET_QUERY_KEYS.map((queryKey) => queryClient.invalidateQueries({ queryKey })),
  ]);
}

export function useBudgetSummary(month) {
  const { activeUserId, activeUser, isOnline } = useOffline();
  const currency = activeUser?.currency ?? 'INR';

  return useQuery({
    queryKey: activeUserId
      ? ['account', activeUserId, ...budgetKeys.month(month)]
      : budgetKeys.month(month),
    queryFn: async () => {
      if (!activeUserId) {
        return fetchBudgetSummary(month);
      }
      const local = await getBudgetSummaryLocal(activeUserId, month, currency);
      if (!isOnline) {
        return local;
      }
      try {
        const remote = await fetchBudgetSummary(month);
        await reconcileBudgetSummaryFromServer(activeUserId, remote);
        return await getBudgetSummaryLocal(activeUserId, month, currency);
      } catch (error) {
        if (local || error?.status === 0) return local;
        throw error;
      }
    },
    placeholderData: keepPreviousData,
    enabled: Boolean(month),
  });
}

export function useUpsertMonthlyBudget() {
  const queryClient = useQueryClient();
  const { activeUserId, activeUser } = useOffline();

  return useMutation({
    mutationFn: async (variables) => {
      if (!activeUserId) {
        return upsertMonthlyBudget(variables);
      }
      const summary = await upsertMonthlyBudgetLocal(activeUserId, variables);
      await evaluateLocalBudgetAlerts(
        activeUserId,
        variables.month,
        activeUser?.currency ?? 'INR',
        activeUser?.timezone ?? 'Asia/Kolkata'
      );
      return summary;
    },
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
  const { activeUserId, activeUser } = useOffline();

  return useMutation({
    mutationFn: async (variables) => {
      if (!activeUserId) {
        return upsertCategoryBudget(variables);
      }
      const summary = await upsertCategoryBudgetLocal(activeUserId, variables);
      await evaluateLocalBudgetAlerts(
        activeUserId,
        variables.month,
        activeUser?.currency ?? 'INR',
        activeUser?.timezone ?? 'Asia/Kolkata'
      );
      return summary;
    },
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
  const { activeUserId } = useOffline();

  return useMutation({
    mutationFn: async (variables) => {
      if (!activeUserId) {
        return deleteCategoryBudget(variables);
      }
      await deleteCategoryBudgetLocal(activeUserId, variables);
      return undefined;
    },
    onSuccess: (_result, variables) => invalidateBudgetDependents(queryClient, variables?.month),
  });
}
