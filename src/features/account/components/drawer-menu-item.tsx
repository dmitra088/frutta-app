import { Pressable, StyleSheet } from 'react-native';

import { Text } from '@/components/ui';
import { colors, radii, spacing } from '@/theme';

type DrawerMenuItemProps = {
  label: string;
  onPress: () => void;
};

export function DrawerMenuItem({ label, onPress }: DrawerMenuItemProps) {
  return (
    <Pressable
      accessibilityRole="button"
      hitSlop={spacing.xxs}
      onPress={onPress}
      style={({ pressed }) => [styles.item, pressed && styles.pressed]}
    >
      <Text size={15} weight="medium" color="onPrimary">
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    paddingVertical: 13,
    paddingHorizontal: 12,
    borderRadius: radii.sm,
  },
  pressed: {
    backgroundColor: colors.onPrimaryPressed,
  },
});
