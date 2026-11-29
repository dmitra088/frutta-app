import { StyleSheet, View } from 'react-native';

import { MediaImage, Text } from '@/components/ui';
import { formatPrice } from '@/lib/format/currency';
import { colors, radii, shadows } from '@/theme';

import type { DailySpecial } from '../types';
import { AddToCartControl } from './add-to-cart-control';

type SpecialCardProps = {
  special: DailySpecial;
};

export function SpecialCard({ special }: SpecialCardProps) {
  return (
    <View style={styles.card}>
      <MediaImage
        uri={special.imageUrl}
        placeholderLabel="food photo"
        stripeWidth={7}
        style={styles.image}
      />
      <View style={styles.body}>
        <Text size={13} weight="bold" numberOfLines={1}>
          {special.name}
        </Text>
        <View style={styles.footer}>
          <Text size={13} weight="bold" color="primary" numberOfLines={1} style={styles.price}>
            {formatPrice(special.price)}
          </Text>
          <AddToCartControl
            item={{ itemId: special.id, name: special.name, unitPrice: special.price }}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: colors.borderFaint,
    borderRadius: radii.xxl,
    overflow: 'hidden',
    boxShadow: shadows.tile,
    backgroundColor: colors.surface,
  },
  image: {
    height: 98,
  },
  body: {
    paddingTop: 9,
    paddingHorizontal: 10,
    paddingBottom: 11,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    marginTop: 6,
  },
  price: {
    flexShrink: 1,
  },
});
