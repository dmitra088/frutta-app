import { StyleSheet, View } from 'react-native';

import { Icon, PressableOpacity, Text } from '@/components/ui';
import { formatNotificationTimestamp } from '@/lib/format/date';
import { colors, radii } from '@/theme';

import { notificationCategoryLabels } from '../constants';
import type { AppNotification } from '../types';
import { getNotificationAccessibilityLabel } from '../utils/get-notification-accessibility-label';

type NotificationCardProps = {
  notification: AppNotification;
  onPress: (notification: AppNotification) => void;
};

export function NotificationCard({ notification, onPress }: NotificationCardProps) {
  return (
    <PressableOpacity
      accessibilityRole="button"
      accessibilityLabel={getNotificationAccessibilityLabel(notification)}
      accessibilityHint={notification.orderId ? 'Opens the order details' : undefined}
      onPress={() => onPress(notification)}
      style={styles.card}
    >
      <View style={styles.header}>
        <Text size={12} weight="bold" color="dangerText" numberOfLines={1} style={styles.category}>
          {notificationCategoryLabels[notification.category]}
        </Text>
        <View style={styles.meta}>
          {notification.isRead ? null : <View style={styles.unreadDot} />}
          <Text size={12} weight="medium" color="textMuted">
            {formatNotificationTimestamp(notification.createdAt)}
          </Text>
        </View>
      </View>
      <View style={styles.titleRow}>
        <Icon name="check-circle" size={18} color="primary" />
        <Text size={14} weight="bold" style={styles.title}>
          {notification.title}
        </Text>
      </View>
      <Text size={12} weight="medium" color="textMuted" style={styles.message}>
        {notification.message}
      </Text>
    </PressableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: radii.sm,
    paddingVertical: 12,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingHorizontal: 12,
    paddingBottom: 10,
    marginRight: 12,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  category: {
    flexShrink: 1,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
  },
  title: {
    flexShrink: 1,
  },
  message: {
    paddingTop: 6,
    paddingHorizontal: 12,
  },
});
