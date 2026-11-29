import { AccessibilityInfo, StyleSheet } from 'react-native';

import { Button } from '@/components/ui';
import { haptics } from '@/lib/haptics';

import { CART_CONTROL_MIN_HEIGHT } from '../constants';
import { useCartActions, useCartQuantity } from '../store/cart-store';
import type { CartItemInput } from '../types';
import { QuantityStepper } from './quantity-stepper';

type AddToCartControlProps = {
  item: CartItemInput;
};

export function AddToCartControl({ item }: AddToCartControlProps) {
  const quantity = useCartQuantity(item.itemId);
  const { add, increment, decrement } = useCartActions();

  if (quantity === 0) {
    return (
      <Button
        label="Add"
        size="sm"
        accessibilityLabel={`Add ${item.name}`}
        onPress={() => {
          add(item);
          haptics.impact();
          AccessibilityInfo.announceForAccessibility(`${item.name} added to cart`);
        }}
        style={styles.add}
      />
    );
  }

  return (
    <QuantityStepper
      name={item.name}
      quantity={quantity}
      onDecrement={() => {
        decrement(item.itemId);
        haptics.selection();
        if (quantity === 1) {
          AccessibilityInfo.announceForAccessibility(`${item.name} removed from cart`);
        }
      }}
      onIncrement={() => {
        increment(item.itemId);
        haptics.selection();
      }}
    />
  );
}

const styles = StyleSheet.create({
  add: {
    minHeight: CART_CONTROL_MIN_HEIGHT,
  },
});
