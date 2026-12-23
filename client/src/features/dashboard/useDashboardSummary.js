import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useOffline } from '@/offline/OfflineProvider';
import { computeDashboardSummaryLocal } from '@/offline/repositories/derived-repository';
import { fetchDashboardSummary } from './dashboard.api';

export function useDashboardSummary({ month } = {}) {
  const { activeUserId, activeUser, isOnline, outbox } = useOffline();
  const currency = activeUser?.currency ?? 'INR';
  const timezone = activeUser?.timezone ?? 'Asia/Kolkata';

  return useQuery({
    queryKey: activeUserId
      ? ['account', activeUserId, 'dashboard', 'summary', { month }]
      : ['dashboard', 'summary', { month }],
    queryFn: async () => {
      if (!activeUserId) {
        return fetchDashboardSummary({ month });
      }
      const local = await computeDashboardSummaryLocal({
        userId: activeUserId,
        month,
        currency,
        timezone,
      });
      // When offline or when pending local mutations exist, serve the local source of truth.
      if (!isOnline || outbox.pending > 0 || outbox.syncing > 0) {
        return local;
      }
      try {
        return await fetchDashboardSummary({ month });
      } catch (error) {
        if (error?.status === 0 || local) return local;
        throw error;
      }
    },
    placeholderData: keepPreviousData,
  });
}
