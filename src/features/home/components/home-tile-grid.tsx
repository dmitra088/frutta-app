import { StyleSheet, View } from 'react-native';

import { homeTiles } from '../constants/home-tiles';
import { useOpenHomeTile } from '../hooks/use-open-home-tile';
import { chunk } from '../utils/chunk';
import { HomeTileButton } from './home-tile-button';

const TILES_PER_ROW = 2;
const TILE_GAP = 12;

const tileRows = chunk(homeTiles, TILES_PER_ROW);

export function HomeTileGrid() {
  const openTile = useOpenHomeTile();

  return (
    <View style={styles.grid}>
      {tileRows.map((row) => (
        <View key={row.map((tile) => tile.id).join(':')} style={styles.row}>
          {row.map((tile) => (
            <HomeTileButton key={tile.id} tile={tile} onPress={() => openTile(tile)} />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    gap: TILE_GAP,
    marginTop: 16,
  },
  row: {
    flexDirection: 'row',
    gap: TILE_GAP,
  },
});
