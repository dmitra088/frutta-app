import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, type ColorName } from '@/theme';

export type DividerProps = {
  color?: ColorName;
  style?: StyleProp<ViewStyle>;
};

export function Divider({ color = 'separator', style }: DividerProps) {
  return <View style={[styles.divider, { backgroundColor: colors[color] }, style]} />;
}

const styles = StyleSheet.create({
  divider: {
    height: 1,
    alignSelf: 'stretch',
  },
});
