import { useQuery } from '@tanstack/react-query';
import { fetchDashboardSummary } from './dashboard.api';

export function useDashboardSummary({ month } = {}) {
  return useQuery({
    queryKey: ['dashboard', 'summary', { month }],
    queryFn: () => fetchDashboardSummary({ month }),
  });
}
