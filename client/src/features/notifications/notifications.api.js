import { apiClient } from '@/lib/api-client';

export async function fetchNotifications({ page = 1, limit = 20, unreadOnly = false } = {}) {
  const params = {
    page,
    limit,
    ...(unreadOnly ? { unreadOnly: 'true' } : {}),
  };

  const response = await apiClient.get('/notifications', { params });
  return {
    items: response.data.data,
    meta: response.data.meta,
  };
}

export async function markNotificationRead(id) {
  const response = await apiClient.patch(`/notifications/${id}/read`);
  return response.data.data;
}

export async function markAllNotificationsRead() {
  const response = await apiClient.post('/notifications/read-all');
  return response.data.data;
}
