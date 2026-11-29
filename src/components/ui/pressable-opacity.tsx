import {
  Pressable,
  StyleSheet,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

export type PressableOpacityProps = Omit<PressableProps, 'style'> & {
  style?: StyleProp<ViewStyle>;
  activeOpacity?: number;
};

function getBaseOpacity(style: StyleProp<ViewStyle>) {
  const opacity = StyleSheet.flatten(style)?.opacity;
  return typeof opacity === 'number' ? opacity : 1;
}

export function PressableOpacity({ style, activeOpacity = 0.7, ...rest }: PressableOpacityProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        style,
        pressed && { opacity: activeOpacity * getBaseOpacity(style) },
      ]}
      {...rest}
    />
  );
}
