import { useRouter } from 'expo-router';

import { RefreshableEmptyState, type PullRefreshHandler } from '@/components/ui';
import { useSafeBottomPadding } from '@/hooks/use-safe-bottom-padding';

type NotificationsEmptyStateProps = {
  onRefresh: PullRefreshHandler;
};

export function NotificationsEmptyState({ onRefresh }: NotificationsEmptyStateProps) {
  const router = useRouter();
  const bottomPadding = useSafeBottomPadding();

  return (
    <RefreshableEmptyState
      title="No notifications yet"
      message="Order updates and offers will show up here."
      actionLabel="Back to Home"
      onAction={() => router.dismissTo('/')}
      onRefresh={onRefresh}
      contentContainerStyle={{ paddingBottom: bottomPadding }}
    />
  );
}
