import {
  StyleSheet,
  View,
  type AccessibilityActionEvent,
  type AccessibilityActionInfo,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { colors, radii } from '@/theme';

const adjustableActions: AccessibilityActionInfo[] = [{ name: 'increment' }, { name: 'decrement' }];

type PaginationDotsProps = {
  count: number;
  activeIndex: number;
  accessibilityLabel: string;
  onChange: (index: number) => void;
  style?: StyleProp<ViewStyle>;
};

export function PaginationDots({
  count,
  activeIndex,
  accessibilityLabel,
  onChange,
  style,
}: PaginationDotsProps) {
  const position = activeIndex + 1;

  const handleAccessibilityAction = (event: AccessibilityActionEvent) => {
    const { actionName } = event.nativeEvent;
    if (actionName === 'increment' && position < count) {
      onChange(activeIndex + 1);
    } else if (actionName === 'decrement' && activeIndex > 0) {
      onChange(activeIndex - 1);
    }
  };

  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{
        min: 1,
        max: count,
        now: position,
        text: `Slide ${position} of ${count}`,
      }}
      accessibilityActions={adjustableActions}
      onAccessibilityAction={handleAccessibilityAction}
      style={[styles.row, style]}
    >
      {Array.from({ length: count }, (_, index) => (
        <View
          key={index}
          style={[styles.dot, index === activeIndex ? styles.dotActive : styles.dotInactive]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 7,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radii.pill,
  },
  dotActive: {
    backgroundColor: colors.primary,
  },
  dotInactive: {
    backgroundColor: colors.dotInactive,
  },
});
