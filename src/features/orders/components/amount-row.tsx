import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Text } from '@/components/ui';
import { formatAmount } from '@/lib/format/currency';
import { spacing, type ColorName, type FontWeight } from '@/theme';

type AmountRowProps = {
  label: string;
  amount: number;
  size?: number;
  weight?: FontWeight;
  color?: ColorName;
  style?: StyleProp<ViewStyle>;
};

export function AmountRow({
  label,
  amount,
  size = 13,
  weight = 'regular',
  color = 'textHeading',
  style,
}: AmountRowProps) {
  const formattedAmount = formatAmount(amount);

  return (
    <View
      accessible
      accessibilityLabel={`${label}, ${formattedAmount}`}
      style={[styles.row, style]}
    >
      <Text size={size} weight={weight} color={color} style={styles.label}>
        {label}
      </Text>
      <Text size={size} weight={weight} color={color}>
        {formattedAmount}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  label: {
    flexShrink: 1,
  },
});
