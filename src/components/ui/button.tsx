import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { colors, layout, radii, type ColorName, type FontWeight } from '@/theme';

import { Icon } from './icon';
import type { IconName } from './icons';
import { Text } from './text';

export type ButtonVariant = 'primary' | 'danger' | 'inverse' | 'dashed' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonShape = 'pill' | 'rounded';

export type ButtonProps = Omit<PressableProps, 'style' | 'children'> & {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  icon?: IconName;
  iconSize?: number;
  loading?: boolean;
  fullWidth?: boolean;
  labelSize?: number;
  labelWeight?: FontWeight;
  style?: StyleProp<ViewStyle>;
};

const labelSizes: Record<ButtonSize, number> = { sm: 11, md: 15, lg: 18 };

const defaultHitSlops: Record<ButtonSize, number | undefined> = {
  sm: layout.hitSlop,
  md: undefined,
  lg: undefined,
};

const labelColors: Record<ButtonVariant, ColorName> = {
  primary: 'onPrimary',
  danger: 'onPrimary',
  inverse: 'danger',
  dashed: 'text',
  outline: 'textHeading',
};

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  shape = 'pill',
  icon,
  iconSize = 18,
  loading = false,
  fullWidth = false,
  labelSize,
  labelWeight = 'bold',
  disabled,
  style,
  accessibilityLabel,
  hitSlop = defaultHitSlops[size],
  ...rest
}: ButtonProps) {
  const isDisabled = Boolean(disabled) || loading;
  const labelColor = labelColors[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      hitSlop={hitSlop}
      style={({ pressed }) => [
        styles.base,
        sizeStyles[size],
        shape === 'pill' ? styles.pill : styles.rounded,
        variantStyles[variant],
        fullWidth && styles.fullWidth,
        pressed && pressedStyles[variant],
        isDisabled && !loading && styles.disabled,
        style,
      ]}
      {...rest}
    >
      <View style={[styles.content, loading && styles.hidden]}>
        {icon ? <Icon name={icon} size={iconSize} color="primary" /> : null}
        <Text
          size={labelSize ?? labelSizes[size]}
          weight={labelWeight}
          color={labelColor}
          numberOfLines={1}
        >
          {label}
        </Text>
      </View>
      {loading ? (
        <ActivityIndicator
          style={StyleSheet.absoluteFill}
          size="small"
          color={colors[labelColor]}
        />
      ) : null}
    </Pressable>
  );
}

const sizeStyles = StyleSheet.create({
  sm: { paddingVertical: 5, paddingHorizontal: 12 },
  md: { paddingVertical: 13, paddingHorizontal: 26 },
  lg: { paddingVertical: 15, paddingHorizontal: 32 },
});

const variantStyles = StyleSheet.create({
  primary: { backgroundColor: colors.primary },
  danger: { backgroundColor: colors.danger },
  inverse: { backgroundColor: colors.surface },
  dashed: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.primary,
  },
  outline: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
});

const pressedStyles = StyleSheet.create({
  primary: { backgroundColor: colors.primaryPressed },
  danger: { opacity: 0.85 },
  inverse: { opacity: 0.85 },
  dashed: { backgroundColor: colors.primarySurface },
  outline: { backgroundColor: colors.surfaceMuted },
});

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  hidden: {
    opacity: 0,
  },
  pill: {
    borderRadius: radii.pill,
  },
  rounded: {
    borderRadius: radii.xl,
  },
  fullWidth: {
    alignSelf: 'stretch',
  },
  disabled: {
    opacity: 0.5,
  },
});
