import { apiClient } from '@/lib/api-client';

export async function getAccountProfile() {
  const response = await apiClient.get('/account');
  return response.data?.data;
}

export async function updateAccountPreferences(payload) {
  const response = await apiClient.patch('/account', payload);
  return response.data?.data;
}
