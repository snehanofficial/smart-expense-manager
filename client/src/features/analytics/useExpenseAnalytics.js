import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useOffline } from '@/offline/OfflineProvider';
import { computeExpenseAnalyticsLocal } from '@/offline/repositories/derived-repository';
import { fetchExpenseAnalytics } from './analytics.api';

export function useExpenseAnalytics({ period, month, weekStart }) {
  const { activeUserId, activeUser, isOnline, outbox } = useOffline();
  const currency = activeUser?.currency ?? 'INR';
  const timezone = activeUser?.timezone ?? 'Asia/Kolkata';

  return useQuery({
    queryKey: [
      ...(activeUserId ? ['account', activeUserId] : []),
      'analytics',
      'expenses',
      {
        period,
        month: period === 'monthly' ? month : undefined,
        weekStart: period === 'weekly' ? weekStart : undefined,
      },
    ],
    queryFn: async () => {
      if (!activeUserId) {
        return fetchExpenseAnalytics({ period, month, weekStart });
      }
      const local = await computeExpenseAnalyticsLocal({
        userId: activeUserId,
        period,
        month,
        weekStart,
        currency,
        timezone,
      });
      if (!isOnline || outbox.pending > 0 || outbox.syncing > 0) {
        return local;
      }
      try {
        return await fetchExpenseAnalytics({ period, month, weekStart });
      } catch (error) {
        if (error?.status === 0 || local) return local;
        throw error;
      }
    },
    placeholderData: keepPreviousData,
  });
}
