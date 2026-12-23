import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getAccountProfile, updateAccountPreferences } from './account-api';

export const accountKeys = {
  all: ['account'],
  profile: () => [...accountKeys.all, 'profile'],
};

export function useAccountProfile(options = {}) {
  return useQuery({
    queryKey: accountKeys.profile(),
    queryFn: getAccountProfile,
    ...options,
  });
}

export function useUpdateAccountPreferences() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAccountPreferences,
    onSuccess(updatedProfile) {
      queryClient.setQueryData(accountKeys.profile(), updatedProfile);
    },
  });
}
