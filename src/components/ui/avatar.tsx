import { Image } from 'expo-image';
import { StyleSheet, type StyleProp, type ImageStyle } from 'react-native';

import { images } from '@/constants/images';
import { colors, type ColorName } from '@/theme';

export type AvatarProps = {
  uri?: string | null;
  size: number;
  backgroundColor?: ColorName;
  accessibilityLabel?: string;
  style?: StyleProp<ImageStyle>;
};

export function Avatar({
  uri,
  size,
  backgroundColor = 'surfaceMuted',
  accessibilityLabel,
  style,
}: AvatarProps) {
  return (
    <Image
      source={uri ? { uri } : images.avatar}
      contentFit="cover"
      transition={150}
      accessible={Boolean(accessibilityLabel)}
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.avatar,
        { width: size, height: size, backgroundColor: colors[backgroundColor] },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  avatar: {
    borderRadius: 9999,
  },
});
