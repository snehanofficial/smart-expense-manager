import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useOffline } from '@/offline/OfflineProvider';
import {
  listNotificationsLocal,
  markAllNotificationsReadLocal,
  markNotificationReadLocal,
  reconcileNotificationsFromServer,
} from '@/offline/repositories/notifications-repository';
import {
  fetchNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from './notifications.api';

export function useNotifications({ page = 1, limit = 20, unreadOnly = false } = {}) {
  const { activeUserId, isOnline } = useOffline();

  return useQuery({
    queryKey: [
      ...(activeUserId ? ['account', activeUserId] : []),
      'notifications',
      { page, limit, unreadOnly },
    ],
    queryFn: async () => {
      if (!activeUserId) {
        return fetchNotifications({ page, limit, unreadOnly });
      }
      const local = await listNotificationsLocal(activeUserId, { page, limit, unreadOnly });
      if (!isOnline) {
        return local;
      }
      try {
        const remote = await fetchNotifications({ page, limit, unreadOnly });
        await reconcileNotificationsFromServer(activeUserId, remote.items ?? []);
        return await listNotificationsLocal(activeUserId, { page, limit, unreadOnly });
      } catch (error) {
        if (local.items.length > 0 || error?.status === 0) return local;
        throw error;
      }
    },
    placeholderData: keepPreviousData,
  });
}

export function useMarkNotificationRead() {
  const queryClient = useQueryClient();
  const { activeUserId } = useOffline();

  return useMutation({
    mutationFn: async (id) => {
      if (!activeUserId) {
        return markNotificationRead(id);
      }
      return markNotificationReadLocal(activeUserId, id);
    },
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
  const { activeUserId } = useOffline();

  return useMutation({
    mutationFn: async () => {
      if (!activeUserId) {
        return markAllNotificationsRead();
      }
      return markAllNotificationsReadLocal(activeUserId);
    },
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
