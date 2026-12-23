import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { fetchSavingOpportunities, updateSavingOpportunity } from './opportunities.api';

export const savingOpportunitiesKeys = {
  all: ['financial-insights', 'saving-opportunities'],
  byMonth: (month) => [...savingOpportunitiesKeys.all, month || 'current'],
};

export function useSavingOpportunities({ month, enabled = true } = {}) {
  return useQuery({
    queryKey: savingOpportunitiesKeys.byMonth(month),
    queryFn: () => fetchSavingOpportunities({ month }),
    enabled,
    staleTime: 60_000,
    placeholderData: (previousData) => previousData,
  });
}

export function useUpdateSavingOpportunity({ month } = {}) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }) => updateSavingOpportunity({ id, payload }),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: savingOpportunitiesKeys.all });
      const status = variables.payload?.status;
      const feedback = variables.payload?.feedback;
      if (status === 'ACCEPTED') {
        toast.success('Opportunity added to tracking.');
      } else if (status === 'DISMISSED') {
        toast.success('Opportunity dismissed.');
      } else if (status === 'SUGGESTED') {
        toast.success('Opportunity restored.');
      } else if (feedback === 'HELPFUL') {
        toast.success('Marked as helpful.');
      } else if (feedback === 'NOT_RELEVANT') {
        toast.success('Marked as not relevant.');
      }
      void month;
    },
    onError: (err) => {
      toast.error(err?.message || 'Unable to update opportunity. Please try again.');
    },
  });
}
