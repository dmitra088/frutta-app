import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radii } from '@/theme';

import { Text } from './text';

export type StatusPillProps = {
  label: string;
  size?: 'sm' | 'md';
  style?: StyleProp<ViewStyle>;
};

export function StatusPill({ label, size = 'sm', style }: StatusPillProps) {
  return (
    <View style={[styles.base, size === 'md' ? styles.md : styles.sm, style]}>
      <Text size={11} weight="bold" color="onPrimary" numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    borderRadius: radii.pill,
  },
  sm: {
    paddingVertical: 5,
    paddingHorizontal: 12,
  },
  md: {
    paddingVertical: 7,
    paddingHorizontal: 14,
  },
});
