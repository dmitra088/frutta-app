import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import { PressableOpacity } from '@/components/ui';

import type { HomeTile } from '../constants/home-tiles';

type HomeTileButtonProps = {
  tile: HomeTile;
  onPress: () => void;
};

export function HomeTileButton({ tile, onPress }: HomeTileButtonProps) {
  return (
    <PressableOpacity
      accessibilityRole="button"
      accessibilityLabel={tile.label}
      onPress={onPress}
      style={styles.tile}
    >
      <Image source={tile.image} contentFit="contain" accessible={false} style={styles.image} />
    </PressableOpacity>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    aspectRatio: 133 / 128,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
