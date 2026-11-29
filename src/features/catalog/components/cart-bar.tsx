import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Button, Text } from '@/components/ui';
import { useSafeBottomPadding } from '@/hooks/use-safe-bottom-padding';
import { formatAmount } from '@/lib/format/currency';
import { colors } from '@/theme';

type CartBarProps = {
  itemsLabel: string;
  total: number;
  onPlaceOrder: () => void;
};

export function CartBar({ itemsLabel, total, onPlaceOrder }: CartBarProps) {
  const paddingBottom = useSafeBottomPadding(12);
  const totalLabel = formatAmount(total);

  return (
    <Animated.View entering={FadeInDown.duration(220)} style={[styles.bar, { paddingBottom }]}>
      <View accessible accessibilityLabel={`${itemsLabel} in cart, total ${totalLabel}`}>
        <Text size={12} color="textMuted">
          {itemsLabel}
        </Text>
        <Text size={16} weight="bold">
          {totalLabel}
        </Text>
      </View>
      <Button label="Place order" onPress={onPlaceOrder} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
});
