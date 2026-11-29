import type { AppNotification } from '@/features/notifications/types';

import { atDayOffset, minutesFromNow } from '../time';

export function createNotificationFixtures(): AppNotification[] {
  return [
    {
      id: 'ntf-104',
      category: 'order',
      title: 'Order Confirmed',
      message: "We've received order #FR2047.",
      createdAt: minutesFromNow(-10),
      isRead: true,
      orderId: 'FR2047',
    },
    {
      id: 'ntf-103',
      category: 'order',
      title: 'Order Delivered',
      message: 'Your order #FR2043 has been delivered. Enjoy your fresh picks!',
      createdAt: atDayOffset(-1, 10, 24),
      isRead: false,
      orderId: 'FR2043',
    },
    {
      id: 'ntf-102',
      category: 'order',
      title: 'Out for Delivery',
      message: 'Ravi is on the way — arriving in ~20 mins.',
      createdAt: atDayOffset(-1, 10, 2),
      isRead: false,
      orderId: 'FR2043',
    },
    {
      id: 'ntf-101',
      category: 'order',
      title: 'Order Confirmed',
      message: "We've received order #FR2043.",
      createdAt: atDayOffset(-1, 8, 10),
      isRead: true,
      orderId: 'FR2043',
    },
  ];
}
