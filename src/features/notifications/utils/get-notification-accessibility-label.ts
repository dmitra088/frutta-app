import { formatNotificationTimestamp } from '@/lib/format/date';

import { notificationCategoryLabels } from '../constants';
import type { AppNotification } from '../types';

export function getNotificationAccessibilityLabel(notification: AppNotification) {
  const details = [
    notificationCategoryLabels[notification.category],
    notification.title,
    notification.message,
    formatNotificationTimestamp(notification.createdAt),
  ];
  return (notification.isRead ? details : ['Unread', ...details]).join(', ');
}
