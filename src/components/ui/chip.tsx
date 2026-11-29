import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radii, type ColorName, type FontWeight } from '@/theme';

import { Text } from './text';

export type ChipSize = 'sm' | 'md';
export type ChipVariant = 'filter' | 'choice';
export type ChipRole = 'button' | 'tab';

export type ChipProps = {
  label: string;
  selected?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  size?: ChipSize;
  variant?: ChipVariant;
  role?: ChipRole;
  style?: StyleProp<ViewStyle>;
  accessibilityHint?: string;
};

const CHIP_HIT_SLOP = 6;

const labelSizes: Record<ChipSize, number> = { sm: 12, md: 13 };

function getLabelColor(selected: boolean, disabled: boolean, variant: ChipVariant): ColorName {
  if (disabled) {
    return 'chipDisabledText';
  }
  if (selected) {
    return 'onPrimary';
  }
  return variant === 'choice' ? 'textHeading' : 'text';
}

export function Chip({
  label,
  selected = false,
  disabled = false,
  onPress,
  size = 'md',
  variant = 'filter',
  role = 'button',
  style,
  accessibilityHint,
}: ChipProps) {
  const weight: FontWeight = variant === 'choice' ? 'regular' : 'medium';

  return (
    <Pressable
      accessibilityRole={variant === 'choice' ? 'checkbox' : role}
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={
        variant === 'choice' ? { checked: selected, disabled } : { selected, disabled }
      }
      disabled={disabled}
      onPress={onPress}
      hitSlop={CHIP_HIT_SLOP}
      style={({ pressed }) => [
        styles.base,
        variant === 'choice' ? styles.choice : sizeStyles[size],
        selected ? styles.selected : styles.idle,
        disabled && styles.disabled,
        pressed && !selected && styles.pressed,
        style,
      ]}
    >
      <Text
        size={labelSizes[variant === 'choice' ? 'sm' : size]}
        weight={weight}
        color={getLabelColor(selected, disabled, variant)}
        numberOfLines={1}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const sizeStyles = StyleSheet.create({
  sm: { paddingVertical: 8, paddingHorizontal: 14 },
  md: { paddingVertical: 9, paddingHorizontal: 16 },
});

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  choice: {
    paddingVertical: 8,
    paddingHorizontal: 15,
  },
  idle: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  selected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  disabled: {
    backgroundColor: colors.chipDisabled,
    borderColor: colors.chipDisabledBorder,
  },
  pressed: {
    backgroundColor: colors.primarySurface,
  },
});
