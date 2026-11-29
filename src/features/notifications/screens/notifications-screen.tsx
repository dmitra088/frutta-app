import { AppHeader, ConfirmDialog, Screen } from '@/components/ui';

import { useNotifications } from '../api/notifications-queries';
import { ClearNotificationsButton } from '../components/clear-notifications-button';
import { NotificationsFeed } from '../components/notifications-feed';
import { useClearAllConfirmation } from '../hooks/use-clear-all-confirmation';

export function NotificationsScreen() {
  const { data: notifications } = useNotifications();
  const clearAll = useClearAllConfirmation();
  const hasNotifications = notifications !== undefined && notifications.length > 0;

  return (
    <Screen>
      <AppHeader
        variant="plain"
        title="Notification"
        right={hasNotifications ? <ClearNotificationsButton onPress={clearAll.open} /> : null}
      />
      <NotificationsFeed />
      <ConfirmDialog
        visible={clearAll.isVisible}
        title="Clear all notifications?"
        message="This removes every notification from your inbox."
        confirmLabel="Clear all"
        tone="danger"
        loading={clearAll.isClearing}
        onConfirm={clearAll.confirm}
        onCancel={clearAll.cancel}
      />
    </Screen>
  );
}
