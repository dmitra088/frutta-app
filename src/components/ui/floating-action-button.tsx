import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radii, shadows } from '@/theme';

import { Icon } from './icon';
import type { IconName } from './icons';
import { PressableOpacity } from './pressable-opacity';

export type FloatingActionButtonProps = {
  icon?: IconName;
  onPress: () => void;
  accessibilityLabel: string;
  style?: StyleProp<ViewStyle>;
};

export function FloatingActionButton({
  icon = 'list',
  onPress,
  accessibilityLabel,
  style,
}: FloatingActionButtonProps) {
  return (
    <PressableOpacity
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={[styles.fab, style]}
    >
      <Icon name={icon} size={24} color="primary" />
    </PressableOpacity>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 54,
    height: 54,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: shadows.fab,
  },
});
