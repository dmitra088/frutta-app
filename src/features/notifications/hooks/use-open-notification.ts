import { useRouter } from 'expo-router';

import { getErrorMessage } from '@/lib/api/api-error';
import { toast } from '@/lib/toast';

import { useMarkNotificationRead } from '../api/notifications-queries';
import type { AppNotification } from '../types';

export function useOpenNotification() {
  const router = useRouter();
  const { mutate: markAsRead } = useMarkNotificationRead();

  return (notification: AppNotification) => {
    if (!notification.isRead) {
      markAsRead(notification.id, {
        onError: (error) => toast.error(getErrorMessage(error)),
      });
    }
    if (notification.orderId) {
      router.push({ pathname: '/order/[orderId]', params: { orderId: notification.orderId } });
    }
  };
}
