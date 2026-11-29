export type NotificationCategory = 'order';

export type AppNotification = {
  id: string;
  category: NotificationCategory;
  title: string;
  message: string;
  createdAt: string;
  isRead: boolean;
  orderId: string | null;
};
