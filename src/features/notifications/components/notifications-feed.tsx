import { QueryFallback } from '@/components/ui';

import { useNotifications, useUnreadNotificationsCount } from '../api/notifications-queries';
import { useOpenNotification } from '../hooks/use-open-notification';
import { NotificationList } from './notification-list';
import { NotificationsEmptyState } from './notifications-empty-state';
import { NotificationsSummary } from './notifications-summary';

export function NotificationsFeed() {
  const notificationsQuery = useNotifications();
  const { data: notifications, refetch } = notificationsQuery;
  const { data: unreadCount = 0 } = useUnreadNotificationsCount();
  const openNotification = useOpenNotification();

  if (!notifications) {
    return (
      <QueryFallback queries={[notificationsQuery]} errorTitle="Couldn't load notifications" />
    );
  }

  if (notifications.length === 0) {
    return <NotificationsEmptyState onRefresh={refetch} />;
  }

  return (
    <NotificationList
      notifications={notifications}
      header={<NotificationsSummary unreadCount={unreadCount} />}
      onPressNotification={openNotification}
      onRefresh={refetch}
    />
  );
}
