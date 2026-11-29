import { StyleSheet, Text as NativeText, type TextProps as NativeTextProps } from 'react-native';

import { colors, getFontFamily, type ColorName, type FontWeight } from '@/theme';

export type TextProps = NativeTextProps & {
  size?: number;
  weight?: FontWeight;
  color?: ColorName;
  align?: 'auto' | 'left' | 'center' | 'right';
  mono?: boolean;
  uppercase?: boolean;
  lineHeight?: number;
  letterSpacing?: number;
};

export function Text({
  size = 14,
  weight = 'regular',
  color = 'text',
  align,
  mono = false,
  uppercase = false,
  lineHeight,
  letterSpacing,
  maxFontSizeMultiplier = 1.3,
  style,
  ...rest
}: TextProps) {
  return (
    <NativeText
      maxFontSizeMultiplier={maxFontSizeMultiplier}
      style={[
        styles.base,
        { fontFamily: getFontFamily(weight, mono), fontSize: size, color: colors[color] },
        align ? { textAlign: align } : null,
        uppercase ? styles.uppercase : null,
        lineHeight ? { lineHeight } : null,
        letterSpacing === undefined ? null : { letterSpacing },
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
  },
  uppercase: {
    textTransform: 'uppercase',
  },
});
