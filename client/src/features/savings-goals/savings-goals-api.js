import { apiClient } from '@/lib/api-client';

export async function listSavingsGoals(filters = {}) {
  const params = {};
  if (filters.status && filters.status !== 'ALL') {
    params.status = filters.status;
  }
  if (filters.category && filters.category !== 'ALL') {
    params.category = filters.category;
  }
  if (filters.page !== undefined) {
    params.page = filters.page;
  }
  if (filters.limit !== undefined) {
    params.limit = filters.limit;
  }
  const response = await apiClient.get('/savings-goals', { params });
  const items = response.data?.data ?? [];
  const meta = response.data?.meta ?? {};
  const page = meta.page ?? filters.page ?? 1;
  const limit = meta.limit ?? filters.limit ?? 20;
  const total = meta.total ?? items.length;
  const totalPages = meta.totalPages ?? (total === 0 ? 0 : Math.ceil(total / limit));
  return {
    items,
    summary: meta.summary ?? null,
    meta: { page, limit, total, totalPages },
  };
}

export async function getSavingsGoalById(id) {
  const response = await apiClient.get(`/savings-goals/${id}`);
  return response.data?.data;
}

export async function createSavingsGoal(payload) {
  const response = await apiClient.post('/savings-goals', payload);
  return response.data?.data;
}

export async function updateSavingsGoal({ id, payload }) {
  const response = await apiClient.patch(`/savings-goals/${id}`, payload);
  return response.data?.data;
}

export async function updateSavingsGoalStatus({ id, action }) {
  const response = await apiClient.patch(`/savings-goals/${id}/status`, { action });
  return response.data?.data;
}

export async function deleteSavingsGoal(id) {
  const response = await apiClient.delete(`/savings-goals/${id}`);
  return response.data?.data;
}

export async function listSavingsContributions({ goalId, page = 1, limit = 10 }) {
  const response = await apiClient.get(`/savings-goals/${goalId}/contributions`, {
    params: { page, limit },
  });
  return {
    items: response.data?.data ?? [],
    meta: response.data?.meta ?? { page: 1, limit: 10, total: 0, totalPages: 0 },
  };
}

export async function addSavingsContribution({ goalId, payload }) {
  const response = await apiClient.post(`/savings-goals/${goalId}/contributions`, payload);
  return response.data?.data;
}

export async function updateSavingsContribution({ goalId, contributionId, payload }) {
  const response = await apiClient.patch(
    `/savings-goals/${goalId}/contributions/${contributionId}`,
    payload
  );
  return response.data?.data;
}

export async function deleteSavingsContribution({ goalId, contributionId }) {
  const response = await apiClient.delete(
    `/savings-goals/${goalId}/contributions/${contributionId}`
  );
  return response.data?.data;
}
