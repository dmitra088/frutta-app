import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Icon, PressableOpacity } from '@/components/ui';
import { useUnreadNotificationsCount } from '@/features/notifications';
import { colors, getHitSlop, radii } from '@/theme';

const ICON_SIZE = 23;

export function NotificationBellButton() {
  const router = useRouter();
  const { data: unreadCount = 0 } = useUnreadNotificationsCount();
  const hasUnread = unreadCount > 0;

  return (
    <PressableOpacity
      accessibilityRole="button"
      accessibilityLabel={hasUnread ? `Notifications, ${unreadCount} unread` : 'Notifications'}
      hitSlop={getHitSlop(ICON_SIZE)}
      onPress={() => router.push('/notifications')}
    >
      <Icon name="bell" size={ICON_SIZE} color="text" />
      {hasUnread ? <View style={styles.badge} /> : null}
    </PressableOpacity>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 8,
    height: 8,
    borderRadius: radii.pill,
    borderWidth: 1.5,
    borderColor: colors.surface,
    backgroundColor: colors.danger,
  },
});
