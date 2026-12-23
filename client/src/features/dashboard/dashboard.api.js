import { apiClient } from '@/lib/api-client';

export async function fetchDashboardSummary({ month } = {}) {
  const response = await apiClient.get('/dashboard/summary', {
    params: month ? { month } : {},
  });
  return response.data.data;
}
