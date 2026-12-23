import { useQuery } from '@tanstack/react-query';
import { fetchExpenseAnalytics } from './analytics.api';

export function useExpenseAnalytics({ period, month, weekStart }) {
  return useQuery({
    queryKey: [
      'analytics',
      'expenses',
      {
        period,
        month: period === 'monthly' ? month : undefined,
        weekStart: period === 'weekly' ? weekStart : undefined,
      },
    ],
    queryFn: () => fetchExpenseAnalytics({ period, month, weekStart }),
  });
}
