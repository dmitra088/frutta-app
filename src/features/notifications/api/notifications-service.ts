import { mockRequest } from '@/lib/api/mock-request';
import { toDate } from '@/lib/format/date';
import { db } from '@/mocks/db';

import type { AppNotification } from '../types';

export const notificationsService = {
  getNotifications: () =>
    mockRequest<AppNotification[]>(() =>
      [...db.notifications].sort(
        (first, second) => toDate(second.createdAt).getTime() - toDate(first.createdAt).getTime(),
      ),
    ),

  markAsRead: (notificationId: string) =>
    mockRequest<void>(
      () => {
        db.notifications = db.notifications.map((notification) =>
          notification.id === notificationId ? { ...notification, isRead: true } : notification,
        );
      },
      { latency: 200 },
    ),

  clearAll: () =>
    mockRequest<void>(() => {
      db.notifications = [];
    }),
};
