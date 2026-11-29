import { StyleSheet, View } from 'react-native';

import { MediaImage, Text } from '@/components/ui';
import { colors, radii } from '@/theme';

import type { Product } from '../types';

type ProductListItemProps = {
  product: Product;
};

export function ProductListItem({ product }: ProductListItemProps) {
  return (
    <View
      accessible
      accessibilityLabel={`${product.name}. ${product.description}`}
      style={styles.row}
    >
      <MediaImage
        uri={product.imageUrl}
        placeholderLabel={'product\nphoto'}
        stripeWidth={7}
        style={styles.image}
      />
      <View style={styles.body}>
        <Text size={17} weight="bold">
          {product.name}
        </Text>
        <Text size={13} color="textMuted" lineHeight={18} style={styles.description}>
          {product.description}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 13,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.hairline,
  },
  image: {
    width: 96,
    height: 96,
    borderRadius: radii.xxl,
  },
  body: {
    flex: 1,
  },
  description: {
    marginTop: 3,
  },
});
