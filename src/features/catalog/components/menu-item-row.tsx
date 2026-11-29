import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';
import { images } from '@/constants/images';
import { formatPrice } from '@/lib/format/currency';
import { colors, radii, shadows } from '@/theme';

import type { MenuItem } from '../types';

type MenuItemRowProps = {
  item: MenuItem;
};

export function MenuItemRow({ item }: MenuItemRowProps) {
  const price = formatPrice(item.price);

  return (
    <View
      accessible
      accessibilityLabel={`${item.name}, ${item.detail}, ${price}`}
      style={styles.row}
    >
      <Image source={images.menuItem} contentFit="cover" accessible={false} style={styles.icon} />
      <View style={styles.body}>
        <Text size={14} weight="medium">
          {item.name}
        </Text>
        <Text size={11.5} color="textMuted">
          {item.detail}
        </Text>
      </View>
      <Text size={12} color="textMuted">
        {price}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: radii.pill,
    boxShadow: shadows.pill,
    backgroundColor: colors.surface,
  },
  icon: {
    width: 26,
    height: 26,
    borderRadius: radii.pill,
  },
  body: {
    flex: 1,
  },
});
