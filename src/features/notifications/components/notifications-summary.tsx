import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';

import { formatUnreadSummary } from '../utils/format-unread-summary';

type NotificationsSummaryProps = {
  unreadCount: number;
};

export function NotificationsSummary({ unreadCount }: NotificationsSummaryProps) {
  const unreadSummary = formatUnreadSummary(unreadCount);

  return (
    <View accessible accessibilityLabel={unreadSummary} style={styles.container}>
      <Text size={17} weight="bold">
        Notification
      </Text>
      <Text size={13} weight="medium" color="textMuted" style={styles.caption}>
        {unreadSummary}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 4,
    paddingBottom: 10,
  },
  caption: {
    marginTop: 3,
  },
});
