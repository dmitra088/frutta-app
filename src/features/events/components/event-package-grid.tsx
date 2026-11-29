import { FlashList } from '@shopify/flash-list';
import { StyleSheet, View } from 'react-native';

import { AppRefreshControl, RefreshableEmptyState, type PullRefreshHandler } from '@/components/ui';
import { useSafeBottomPadding } from '@/hooks/use-safe-bottom-padding';
import { layout } from '@/theme';

import type { EventPackage } from '../types';
import { EventPackageCard } from './event-package-card';

const COLUMN_COUNT = 2;
const GRID_GAP = 14;

type EventPackageGridProps = {
  packages: readonly EventPackage[];
  onRefresh: PullRefreshHandler;
  onPressPackage: (eventPackage: EventPackage) => void;
};

function GridRowGap() {
  return <View style={styles.rowGap} />;
}

export function EventPackageGrid({ packages, onRefresh, onPressPackage }: EventPackageGridProps) {
  const bottomPadding = useSafeBottomPadding();

  if (packages.length === 0) {
    return (
      <RefreshableEmptyState
        title="No packages yet"
        message="We're putting together packages for this occasion. Pull down to check again."
        onRefresh={onRefresh}
      />
    );
  }

  return (
    <FlashList
      data={packages}
      numColumns={COLUMN_COUNT}
      keyExtractor={(eventPackage) => eventPackage.id}
      renderItem={({ item, index }) => (
        <View style={[styles.cell, index % COLUMN_COUNT === 0 ? styles.startCell : styles.endCell]}>
          <EventPackageCard eventPackage={item} onPress={() => onPressPackage(item)} />
        </View>
      )}
      ItemSeparatorComponent={GridRowGap}
      contentContainerStyle={[styles.content, { paddingBottom: bottomPadding }]}
      refreshControl={<AppRefreshControl onRefresh={onRefresh} />}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 14,
    paddingHorizontal: layout.screenPadding,
  },
  cell: {
    flexGrow: 1,
  },
  startCell: {
    paddingRight: GRID_GAP / 2,
  },
  endCell: {
    paddingLeft: GRID_GAP / 2,
  },
  rowGap: {
    height: GRID_GAP,
  },
});
