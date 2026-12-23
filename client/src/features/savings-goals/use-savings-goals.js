import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  addSavingsContribution,
  createSavingsGoal,
  deleteSavingsContribution,
  deleteSavingsGoal,
  getSavingsGoalById,
  listSavingsContributions,
  listSavingsGoals,
  updateSavingsContribution,
  updateSavingsGoal,
  updateSavingsGoalStatus,
} from './savings-goals-api';
import { DEPENDENT_SAVINGS_GOAL_QUERY_KEYS, savingsGoalKeys } from './savings-goals-keys';

function invalidateGoalDependencies(queryClient, goalId) {
  queryClient.invalidateQueries({ queryKey: savingsGoalKeys.root });
  if (goalId) {
    queryClient.invalidateQueries({ queryKey: savingsGoalKeys.detail(goalId) });
    queryClient.invalidateQueries({ queryKey: ['savings-goals', 'contributions', goalId] });
  }
  for (const key of DEPENDENT_SAVINGS_GOAL_QUERY_KEYS) {
    queryClient.invalidateQueries({ queryKey: key });
  }
}

export function useSavingsGoals(filters = {}) {
  return useQuery({
    queryKey: savingsGoalKeys.list(filters),
    queryFn: () => listSavingsGoals(filters),
    placeholderData: keepPreviousData,
  });
}

export function useSavingsGoal(id) {
  return useQuery({
    queryKey: savingsGoalKeys.detail(id),
    queryFn: () => getSavingsGoalById(id),
    enabled: Boolean(id),
  });
}

export function useSavingsContributions({ goalId, page = 1, limit = 10 }) {
  return useQuery({
    queryKey: savingsGoalKeys.contributions(goalId, { page, limit }),
    queryFn: () => listSavingsContributions({ goalId, page, limit }),
    enabled: Boolean(goalId),
  });
}

export function useCreateSavingsGoal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createSavingsGoal,
    onSuccess: () => invalidateGoalDependencies(queryClient),
  });
}

export function useUpdateSavingsGoal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateSavingsGoal,
    onSuccess: (_data, variables) => invalidateGoalDependencies(queryClient, variables.id),
  });
}

export function useUpdateSavingsGoalStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateSavingsGoalStatus,
    onSuccess: (_data, variables) => invalidateGoalDependencies(queryClient, variables.id),
  });
}

export function useDeleteSavingsGoal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteSavingsGoal,
    onSuccess: () => invalidateGoalDependencies(queryClient),
  });
}

export function useAddSavingsContribution() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addSavingsContribution,
    onSuccess: (_data, variables) => invalidateGoalDependencies(queryClient, variables.goalId),
  });
}

export function useUpdateSavingsContribution() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateSavingsContribution,
    onSuccess: (_data, variables) => invalidateGoalDependencies(queryClient, variables.goalId),
  });
}

export function useDeleteSavingsContribution() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteSavingsContribution,
    onSuccess: (_data, variables) => invalidateGoalDependencies(queryClient, variables.goalId),
  });
}
