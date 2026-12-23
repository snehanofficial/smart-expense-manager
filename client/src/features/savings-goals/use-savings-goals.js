import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useOffline } from '@/offline/OfflineProvider';
import {
  addSavingsContributionLocal,
  createSavingsGoalLocal,
  deleteSavingsContributionLocal,
  deleteSavingsGoalLocal,
  getSavingsGoalByIdLocal,
  listSavingsContributionsLocal,
  listSavingsGoalsLocal,
  reconcileSavingsContributionsFromServer,
  reconcileSavingsGoalsFromServer,
  updateSavingsContributionLocal,
  updateSavingsGoalLocal,
  updateSavingsGoalStatusLocal,
} from '@/offline/repositories/savings-goals-repository';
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
  const { activeUserId, isOnline } = useOffline();

  return useQuery({
    queryKey: activeUserId
      ? ['account', activeUserId, ...savingsGoalKeys.list(filters)]
      : savingsGoalKeys.list(filters),
    queryFn: async () => {
      if (!activeUserId) {
        return listSavingsGoals(filters);
      }
      const local = await listSavingsGoalsLocal(activeUserId, filters);
      if (!isOnline) {
        return local;
      }
      try {
        const remote = await listSavingsGoals(filters);
        await reconcileSavingsGoalsFromServer(activeUserId, remote.items ?? []);
        return await listSavingsGoalsLocal(activeUserId, filters);
      } catch (error) {
        if (local.items.length > 0 || error?.status === 0) return local;
        throw error;
      }
    },
    placeholderData: keepPreviousData,
  });
}

export function useSavingsGoal(id) {
  const { activeUserId, isOnline } = useOffline();

  return useQuery({
    queryKey: activeUserId
      ? ['account', activeUserId, ...savingsGoalKeys.detail(id)]
      : savingsGoalKeys.detail(id),
    queryFn: async () => {
      if (!activeUserId) {
        return getSavingsGoalById(id);
      }
      const local = await getSavingsGoalByIdLocal(activeUserId, id);
      if (!isOnline) {
        return local;
      }
      try {
        const remote = await getSavingsGoalById(id);
        if (remote) {
          await reconcileSavingsGoalsFromServer(activeUserId, [remote]);
        }
        return (await getSavingsGoalByIdLocal(activeUserId, id)) ?? remote;
      } catch (error) {
        if (local || error?.status === 0) return local;
        throw error;
      }
    },
    enabled: Boolean(id),
  });
}

export function useSavingsContributions({ goalId, page = 1, limit = 10 }) {
  const { activeUserId, isOnline } = useOffline();

  return useQuery({
    queryKey: activeUserId
      ? ['account', activeUserId, ...savingsGoalKeys.contributions(goalId, { page, limit })]
      : savingsGoalKeys.contributions(goalId, { page, limit }),
    queryFn: async () => {
      if (!activeUserId) {
        return listSavingsContributions({ goalId, page, limit });
      }
      const local = await listSavingsContributionsLocal(activeUserId, goalId, { page, limit });
      if (!isOnline) {
        return local;
      }
      try {
        const remote = await listSavingsContributions({ goalId, page, limit });
        await reconcileSavingsContributionsFromServer(activeUserId, goalId, remote.items ?? []);
        return await listSavingsContributionsLocal(activeUserId, goalId, { page, limit });
      } catch (error) {
        if (local.items.length > 0 || error?.status === 0) return local;
        throw error;
      }
    },
    placeholderData: keepPreviousData,
    enabled: Boolean(goalId),
  });
}

export function useCreateSavingsGoal() {
  const queryClient = useQueryClient();
  const { activeUserId } = useOffline();

  return useMutation({
    mutationFn: async (payload) => {
      if (!activeUserId) return createSavingsGoal(payload);
      return createSavingsGoalLocal(activeUserId, payload);
    },
    onSuccess: () => invalidateGoalDependencies(queryClient),
  });
}

export function useUpdateSavingsGoal() {
  const queryClient = useQueryClient();
  const { activeUserId } = useOffline();

  return useMutation({
    mutationFn: async (variables) => {
      if (!activeUserId) return updateSavingsGoal(variables);
      return updateSavingsGoalLocal(activeUserId, variables.id, variables.payload);
    },
    onSuccess: (_data, variables) => invalidateGoalDependencies(queryClient, variables.id),
  });
}

export function useUpdateSavingsGoalStatus() {
  const queryClient = useQueryClient();
  const { activeUserId } = useOffline();

  return useMutation({
    mutationFn: async (variables) => {
      if (!activeUserId) return updateSavingsGoalStatus(variables);
      return updateSavingsGoalStatusLocal(activeUserId, variables.id, variables.action);
    },
    onSuccess: (_data, variables) => invalidateGoalDependencies(queryClient, variables.id),
  });
}

export function useDeleteSavingsGoal() {
  const queryClient = useQueryClient();
  const { activeUserId } = useOffline();

  return useMutation({
    mutationFn: async (id) => {
      if (!activeUserId) return deleteSavingsGoal(id);
      await deleteSavingsGoalLocal(activeUserId, id);
      return undefined;
    },
    onSuccess: () => invalidateGoalDependencies(queryClient),
  });
}

export function useAddSavingsContribution() {
  const queryClient = useQueryClient();
  const { activeUserId } = useOffline();

  return useMutation({
    mutationFn: async (variables) => {
      if (!activeUserId) return addSavingsContribution(variables);
      return addSavingsContributionLocal(activeUserId, variables.goalId, variables.payload);
    },
    onSuccess: (_data, variables) => invalidateGoalDependencies(queryClient, variables.goalId),
  });
}

export function useUpdateSavingsContribution() {
  const queryClient = useQueryClient();
  const { activeUserId } = useOffline();

  return useMutation({
    mutationFn: async (variables) => {
      if (!activeUserId) return updateSavingsContribution(variables);
      return updateSavingsContributionLocal(
        activeUserId,
        variables.goalId,
        variables.contributionId,
        variables.payload
      );
    },
    onSuccess: (_data, variables) => invalidateGoalDependencies(queryClient, variables.goalId),
  });
}

export function useDeleteSavingsContribution() {
  const queryClient = useQueryClient();
  const { activeUserId } = useOffline();

  return useMutation({
    mutationFn: async (variables) => {
      if (!activeUserId) return deleteSavingsContribution(variables);
      await deleteSavingsContributionLocal(
        activeUserId,
        variables.goalId,
        variables.contributionId
      );
      return undefined;
    },
    onSuccess: (_data, variables) => invalidateGoalDependencies(queryClient, variables.goalId),
  });
}
