import { StyleSheet, View } from 'react-native';

import { MediaImage, Text } from '@/components/ui';
import { formatPrice } from '@/lib/format/currency';
import { colors, radii } from '@/theme';

import type { OrderItem } from '../types';
import { calculateLineTotal } from '../utils/pricing';

type OrderItemRowProps = {
  item: OrderItem;
};

export function OrderItemRow({ item }: OrderItemRowProps) {
  return (
    <View style={styles.row}>
      <MediaImage uri={item.imageUrl} stripeWidth={6} style={styles.image} />
      <View style={styles.details}>
        <Text size={14} weight="bold">
          {item.name}
        </Text>
        <Text size={11} color="textMuted" style={styles.meta}>
          {`${item.packaging} · Qty ${item.quantity}`}
        </Text>
      </View>
      <Text size={14} weight="bold">
        {formatPrice(calculateLineTotal(item))}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    borderRadius: radii.md,
  },
  image: {
    width: 48,
    height: 48,
    borderRadius: radii.xl,
  },
  details: {
    flex: 1,
  },
  meta: {
    marginTop: 2,
  },
});
