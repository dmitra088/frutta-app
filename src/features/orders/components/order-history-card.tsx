import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { MediaImage, PressableOpacity, Text } from '@/components/ui';
import { formatOrderTimestamp } from '@/lib/format/date';
import { colors, radii, shadows } from '@/theme';

import type { Order } from '../types';
import { formatMoreItems, getOrderAccessibilityLabel } from '../utils/order-display';

type OrderHistoryCardProps = {
  order: Order;
  onPress: () => void;
  dimmed?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function OrderHistoryCard({ order, onPress, dimmed = false, style }: OrderHistoryCardProps) {
  const [firstItem, ...otherItems] = order.items;

  return (
    <PressableOpacity
      accessibilityRole="button"
      accessibilityLabel={getOrderAccessibilityLabel(order)}
      accessibilityHint="Opens order details"
      onPress={onPress}
      style={[style, dimmed && styles.dimmed]}
    >
      <View style={styles.idRow}>
        <Text size={15} weight="bold" color="textOrder">
          OrderId :
        </Text>
        <Text size={15} weight="bold" color="textOrder">
          #{order.id}
        </Text>
      </View>
      <Text size={12} weight="medium" color="textOrderMuted" style={styles.timestamp}>
        {formatOrderTimestamp(order.placedAt)}
      </Text>
      {firstItem ? (
        <View style={styles.card}>
          <MediaImage uri={firstItem.imageUrl} stripeWidth={6} style={styles.image} />
          <View style={styles.details}>
            <Text size={14} weight="bold" color="textOrder">
              {firstItem.name}
            </Text>
            <Text size={12} weight="bold" color="textOrderFaint" style={styles.quantity}>
              | Qty : {firstItem.quantity}
            </Text>
            <Text size={12} weight="bold" color="textOrderFaint" style={styles.packaging}>
              Packaging : {firstItem.packaging}
            </Text>
            {otherItems.length > 0 ? (
              <Text size={12} weight="medium" color="primary" style={styles.moreItems}>
                {formatMoreItems(otherItems.length)}
              </Text>
            ) : null}
          </View>
        </View>
      ) : null}
    </PressableOpacity>
  );
}

const styles = StyleSheet.create({
  dimmed: {
    opacity: 0.5,
  },
  idRow: {
    flexDirection: 'row',
    gap: 5,
  },
  timestamp: {
    marginTop: 2,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 12,
    padding: 14,
    borderRadius: 22,
    backgroundColor: colors.surface,
    boxShadow: shadows.cardRaised,
  },
  image: {
    width: 52,
    height: 52,
    borderRadius: radii.sm,
  },
  details: {
    flex: 1,
  },
  quantity: {
    marginTop: 4,
  },
  packaging: {
    marginTop: 2,
  },
  moreItems: {
    marginTop: 2,
  },
});
