import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useOffline } from '@/offline/OfflineProvider';
import {
  getCachedAccount,
  saveCachedAccount,
  updateAccountPreferencesLocal,
} from '@/offline/repositories/account-repository';
import { getAccountProfile, updateAccountPreferences } from './account-api';

export const accountKeys = {
  all: ['account'],
  profile: () => [...accountKeys.all, 'profile'],
};

export function useAccountProfile(options = {}) {
  const { activeUserId, isOnline } = useOffline();

  return useQuery({
    queryKey: activeUserId ? [...accountKeys.profile(), activeUserId] : accountKeys.profile(),
    queryFn: async () => {
      if (!activeUserId) {
        return getAccountProfile();
      }
      const local = await getCachedAccount(activeUserId);
      if (!isOnline) {
        return local;
      }
      try {
        const remote = await getAccountProfile();
        if (remote && local?.syncStatus !== 'pending') {
          await saveCachedAccount(remote);
          return remote;
        }
        return local ?? remote;
      } catch (error) {
        if (local || error?.status === 0) return local;
        throw error;
      }
    },
    ...options,
  });
}

export function useUpdateAccountPreferences() {
  const queryClient = useQueryClient();
  const { activeUserId } = useOffline();

  return useMutation({
    mutationFn: async (payload) => {
      if (!activeUserId) {
        return updateAccountPreferences(payload);
      }
      return updateAccountPreferencesLocal(activeUserId, payload);
    },
    onSuccess(updatedProfile) {
      if (updatedProfile) {
        queryClient.setQueryData(
          activeUserId ? [...accountKeys.profile(), activeUserId] : accountKeys.profile(),
          updatedProfile
        );
      }
      queryClient.invalidateQueries({ queryKey: accountKeys.all });
    },
  });
}
