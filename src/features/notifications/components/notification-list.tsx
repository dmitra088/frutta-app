import { FlashList } from '@shopify/flash-list';
import type { ReactElement } from 'react';
import { StyleSheet } from 'react-native';

import { AppRefreshControl, type PullRefreshHandler } from '@/components/ui';
import { useSafeBottomPadding } from '@/hooks/use-safe-bottom-padding';
import { layout } from '@/theme';

import type { AppNotification } from '../types';
import { NotificationCard } from './notification-card';

type NotificationListProps = {
  notifications: readonly AppNotification[];
  header: ReactElement;
  onPressNotification: (notification: AppNotification) => void;
  onRefresh: PullRefreshHandler;
};

export function NotificationList({
  notifications,
  header,
  onPressNotification,
  onRefresh,
}: NotificationListProps) {
  const bottomPadding = useSafeBottomPadding();

  return (
    <FlashList
      data={notifications}
      keyExtractor={(notification) => notification.id}
      renderItem={({ item }) => (
        <NotificationCard notification={item} onPress={onPressNotification} />
      )}
      ListHeaderComponent={header}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.content, { paddingBottom: bottomPadding }]}
      refreshControl={<AppRefreshControl onRefresh={onRefresh} />}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: layout.screenPadding,
  },
});
