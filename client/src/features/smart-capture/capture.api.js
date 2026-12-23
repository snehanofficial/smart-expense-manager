import { apiClient } from '@/lib/api-client';

export async function listMerchantPreferences() {
  const response = await apiClient.get('/capture/merchant-preferences');
  return response.data.data;
}

export async function upsertMerchantPreference(payload) {
  const response = await apiClient.put('/capture/merchant-preferences', payload);
  return response.data.data;
}

export async function checkDuplicates(candidates) {
  const response = await apiClient.post('/capture/check-duplicates', { candidates });
  return response.data.data;
}

export async function listImportBatches() {
  const response = await apiClient.get('/capture/batches');
  return response.data.data;
}

export async function commitImportBatch(payload) {
  const response = await apiClient.post('/capture/batches', payload);
  return response.data.data;
}

export async function reverseImportBatch(batchId) {
  const response = await apiClient.post(`/capture/batches/${batchId}/reverse`);
  return response.data.data;
}
