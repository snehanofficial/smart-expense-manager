import { apiClient } from '@/lib/api-client';

export async function fetchSavingOpportunities({ month } = {}) {
  const response = await apiClient.get('/financial-insights/saving-opportunities', {
    params: month ? { month } : {},
  });
  return response.data.data;
}

export async function updateSavingOpportunity({ id, payload }) {
  const response = await apiClient.patch(`/financial-insights/saving-opportunities/${id}`, payload);
  return response.data.data;
}
