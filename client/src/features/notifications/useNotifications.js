import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  fetchNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from './notifications.api';

export function useNotifications({ page = 1, limit = 20, unreadOnly = false } = {}) {
  return useQuery({
    queryKey: ['notifications', { page, limit, unreadOnly }],
    queryFn: () => fetchNotifications({ page, limit, unreadOnly }),
  });
}

export function useMarkNotificationRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => markNotificationRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
    onError: (error) => {
      toast.error(error?.message || 'Failed to mark notification as read.');
    },
  });
}

export function useMarkAllNotificationsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => markAllNotificationsRead(),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      if (data?.updatedCount > 0) {
        toast.success(`Marked ${data.updatedCount} notifications as read.`);
      }
    },
    onError: (error) => {
      toast.error(error?.message || 'Failed to mark all notifications as read.');
    },
  });
}
