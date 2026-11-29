import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { StatusPill, Text } from '@/components/ui';
import { formatFullDate, formatTime } from '@/lib/format/date';
import { colors, radii, spacing } from '@/theme';

import { orderStatusLabels } from '../constants';
import type { Order } from '../types';

type OrderSummaryCardProps = {
  order: Order;
  style?: StyleProp<ViewStyle>;
};

export function OrderSummaryCard({ order, style }: OrderSummaryCardProps) {
  return (
    <View style={[styles.card, style]}>
      <View style={styles.header}>
        <Text size={15} weight="bold" style={styles.orderId}>
          #{order.id}
        </Text>
        <StatusPill label={orderStatusLabels[order.status]} style={styles.pill} />
      </View>
      <Text size={12} color="textMuted" style={styles.schedule}>
        {`${formatFullDate(order.placedAt)} · expected ${formatTime(order.expectedAt)}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    borderRadius: radii.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  orderId: {
    flexShrink: 1,
  },
  pill: {
    alignSelf: 'center',
  },
  schedule: {
    marginTop: 6,
  },
});
