import { apiClient } from '@/lib/api-client';

export async function fetchExpenseAnalytics({ period, month, weekStart }) {
  const params = { period };
  if (period === 'monthly' && month) {
    params.month = month;
  }
  if (period === 'weekly' && weekStart) {
    params.weekStart = weekStart;
  }

  const response = await apiClient.get('/analytics/expenses', { params });
  return response.data.data;
}
