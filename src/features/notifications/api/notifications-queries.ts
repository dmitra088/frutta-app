import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { AppNotification } from '../types';
import { notificationsService } from './notifications-service';

export const notificationsKeys = {
  all: ['notifications'] as const,
  list: () => [...notificationsKeys.all, 'list'] as const,
};

const countUnread = (notifications: AppNotification[]) =>
  notifications.filter((notification) => !notification.isRead).length;

export function useNotifications() {
  return useQuery({
    queryKey: notificationsKeys.list(),
    queryFn: notificationsService.getNotifications,
  });
}

export function useUnreadNotificationsCount() {
  return useQuery({
    queryKey: notificationsKeys.list(),
    queryFn: notificationsService.getNotifications,
    select: countUnread,
  });
}

export function useMarkNotificationRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: notificationsService.markAsRead,
    onMutate: async (notificationId) => {
      await queryClient.cancelQueries({ queryKey: notificationsKeys.list() });
      const previous = queryClient.getQueryData<AppNotification[]>(notificationsKeys.list());
      queryClient.setQueryData<AppNotification[]>(notificationsKeys.list(), (current) =>
        current?.map((notification) =>
          notification.id === notificationId ? { ...notification, isRead: true } : notification,
        ),
      );
      return { previous };
    },
    onError: (_error, _notificationId, context) => {
      if (context?.previous) {
        queryClient.setQueryData(notificationsKeys.list(), context.previous);
      }
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: notificationsKeys.all }),
  });
}

export function useClearNotifications() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: notificationsService.clearAll,
    onSuccess: () => {
      queryClient.setQueryData<AppNotification[]>(notificationsKeys.list(), []);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: notificationsKeys.all }),
  });
}
