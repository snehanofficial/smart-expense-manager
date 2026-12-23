import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useSession } from '@/lib/auth-client';
import { useOffline } from '@/offline/OfflineProvider';
import {
  createObligation,
  deleteObligation,
  fetchObligations,
  fetchProjection,
  fetchRiskRadar,
  runScenarioSimulation,
  updateForesightSettings,
  updateObligation,
  updateRiskInsightState,
} from './foresight.api';

export const foresightKeys = {
  all: ['foresight'],
  projection: (params) => ['foresight', 'projection', params],
  obligations: () => ['foresight', 'obligations'],
  riskRadar: (params) => ['foresight', 'risk-radar', params],
};

function useActiveIdentity() {
  const { data: session } = useSession();
  const { activeUser, activeUserId } = useOffline();
  return {
    userId: session?.user?.id ?? activeUserId ?? null,
    currency: session?.user?.currency ?? activeUser?.currency ?? 'INR',
  };
}

export function useProjection({ horizonDays = 30, historyDays = 28 } = {}) {
  const { userId, currency } = useActiveIdentity();
  return useQuery({
    queryKey: foresightKeys.projection({ horizonDays, historyDays }),
    queryFn: () => fetchProjection({ userId, currency, horizonDays, historyDays }),
    enabled: Boolean(userId),
    staleTime: 60_000,
  });
}

export function useObligations() {
  const { userId } = useActiveIdentity();
  return useQuery({
    queryKey: foresightKeys.obligations(),
    queryFn: () => fetchObligations({ userId }),
    enabled: Boolean(userId),
    staleTime: 60_000,
  });
}

export function useRiskRadar({ includeDismissed = false } = {}) {
  const { userId, currency } = useActiveIdentity();
  return useQuery({
    queryKey: foresightKeys.riskRadar({ includeDismissed }),
    queryFn: () => fetchRiskRadar({ userId, currency, includeDismissed }),
    enabled: Boolean(userId),
    staleTime: 60_000,
  });
}

export function useUpdateForesightSettings() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => updateForesightSettings(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: foresightKeys.all });
    },
  });
}

export function useCreateObligation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => createObligation(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: foresightKeys.all });
    },
  });
}

export function useUpdateObligation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => updateObligation(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: foresightKeys.all });
    },
  });
}

export function useDeleteObligation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => deleteObligation(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: foresightKeys.all });
    },
  });
}

export function useSimulateScenario() {
  const { userId, currency } = useActiveIdentity();
  return useMutation({
    mutationFn: (scenario) => runScenarioSimulation({ userId, currency, scenario }),
  });
}

export function useUpdateRiskInsightState() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => updateRiskInsightState(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['foresight', 'risk-radar'] });
    },
  });
}
