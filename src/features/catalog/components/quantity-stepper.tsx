import { StyleSheet, View } from 'react-native';

import { Icon, PressableOpacity, Text } from '@/components/ui';
import { colors, getHitSlop, radii } from '@/theme';

import { CART_CONTROL_MIN_HEIGHT } from '../constants';

const STEP_ICON_SIZE = 14;
const STEP_PADDING_HORIZONTAL = 7;
const STEP_WIDTH = STEP_ICON_SIZE + STEP_PADDING_HORIZONTAL * 2;
const STEP_HIT_SLOP = {
  top: getHitSlop(CART_CONTROL_MIN_HEIGHT),
  bottom: getHitSlop(CART_CONTROL_MIN_HEIGHT),
  left: getHitSlop(STEP_WIDTH),
  right: getHitSlop(STEP_WIDTH),
};

type QuantityStepperProps = {
  name: string;
  quantity: number;
  onDecrement: () => void;
  onIncrement: () => void;
};

export function QuantityStepper({
  name,
  quantity,
  onDecrement,
  onIncrement,
}: QuantityStepperProps) {
  return (
    <View hitSlop={STEP_HIT_SLOP} style={styles.stepper}>
      <PressableOpacity
        accessibilityRole="button"
        accessibilityLabel={`Decrease ${name}`}
        hitSlop={STEP_HIT_SLOP}
        onPress={onDecrement}
        style={styles.step}
      >
        <Icon name="minus" size={STEP_ICON_SIZE} color="onPrimary" />
      </PressableOpacity>
      <View style={styles.countSlot}>
        <Text
          size={11}
          weight="bold"
          color="onPrimary"
          align="center"
          accessibilityLabel={`${quantity} ${name} in cart`}
          accessibilityLiveRegion="polite"
          style={styles.count}
        >
          {quantity}
        </Text>
      </View>
      <PressableOpacity
        accessibilityRole="button"
        accessibilityLabel={`Increase ${name}`}
        hitSlop={STEP_HIT_SLOP}
        onPress={onIncrement}
        style={styles.step}
      >
        <Icon name="plus" size={STEP_ICON_SIZE} color="onPrimary" />
      </PressableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: CART_CONTROL_MIN_HEIGHT,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
  },
  step: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
    paddingHorizontal: STEP_PADDING_HORIZONTAL,
  },
  countSlot: {
    pointerEvents: 'none',
  },
  count: {
    minWidth: 18,
    paddingVertical: 5,
  },
});
