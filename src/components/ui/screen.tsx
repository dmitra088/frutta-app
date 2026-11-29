import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, type ColorName } from '@/theme';

export type ScreenEdge = 'top' | 'bottom';

export type ScreenProps = {
  children: ReactNode;
  backgroundColor?: ColorName;
  edges?: readonly ScreenEdge[];
  style?: StyleProp<ViewStyle>;
};

export function Screen({ children, backgroundColor = 'surface', edges = [], style }: ScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors[backgroundColor],
          paddingTop: edges.includes('top') ? insets.top : 0,
          paddingBottom: edges.includes('bottom') ? insets.bottom : 0,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
