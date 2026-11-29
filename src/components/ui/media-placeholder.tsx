import { useId } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Defs, Pattern, Rect } from 'react-native-svg';

import { colors } from '@/theme';

import { Text } from './text';

export type MediaPlaceholderProps = {
  label?: string;
  labelSize?: number;
  stripeWidth?: number;
  style?: StyleProp<ViewStyle>;
};

export function MediaPlaceholder({
  label,
  labelSize = 8,
  stripeWidth = 7,
  style,
}: MediaPlaceholderProps) {
  const patternId = `stripes-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const period = stripeWidth * 2;

  return (
    <View style={[styles.container, style]} accessible={false}>
      <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
        <Defs>
          <Pattern
            id={patternId}
            patternUnits="userSpaceOnUse"
            width={period}
            height={period}
            patternTransform="rotate(45)"
          >
            <Rect x={0} y={0} width={period} height={stripeWidth} fill={colors.placeholderLight} />
            <Rect
              x={0}
              y={stripeWidth}
              width={period}
              height={stripeWidth}
              fill={colors.placeholderDark}
            />
          </Pattern>
        </Defs>
        <Rect x={0} y={0} width="100%" height="100%" fill={`url(#${patternId})`} />
      </Svg>
      {label ? (
        <Text mono size={labelSize} color="placeholderText" align="center" style={styles.label}>
          {label}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.placeholderLight,
  },
  label: {
    paddingHorizontal: 4,
  },
});
