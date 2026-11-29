import { FlashList } from '@shopify/flash-list';
import { StyleSheet, View } from 'react-native';

import {
  AppRefreshControl,
  QueryFallback,
  RefreshableEmptyState,
  ScreenLoader,
  type PullRefreshHandler,
} from '@/components/ui';

import { useDailySpecials } from '../api/catalog-queries';
import { SpecialCard } from './special-card';

const COLUMNS = 2;
const GUTTER = 14;

type SpecialsGridProps = {
  categoryId: string;
  bottomPadding: number;
  onRefresh: PullRefreshHandler;
};

export function SpecialsGrid({ categoryId, bottomPadding, onRefresh }: SpecialsGridProps) {
  const specialsQuery = useDailySpecials(categoryId);
  const { data: specials, isPlaceholderData, refetch } = specialsQuery;

  if (!specials) {
    return <QueryFallback queries={[specialsQuery]} />;
  }

  const handleRefresh: PullRefreshHandler = (options) =>
    Promise.all([refetch(options), onRefresh(options)]);

  if (specials.length === 0) {
    if (isPlaceholderData) {
      return <ScreenLoader />;
    }
    return (
      <RefreshableEmptyState
        title="No specials today"
        message="Check back tomorrow for fresh picks."
        onRefresh={handleRefresh}
      />
    );
  }

  return (
    <FlashList
      key={categoryId}
      data={specials}
      numColumns={COLUMNS}
      keyExtractor={(special) => special.id}
      renderItem={({ item, index }) => (
        <View
          style={[
            index % COLUMNS === 0 ? styles.startCell : styles.endCell,
            index >= COLUMNS && styles.nextRowCell,
          ]}
        >
          <SpecialCard special={item} />
        </View>
      )}
      contentContainerStyle={[styles.content, { paddingBottom: bottomPadding }]}
      style={isPlaceholderData ? styles.dimmed : undefined}
      refreshControl={<AppRefreshControl onRefresh={handleRefresh} />}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 4,
    paddingHorizontal: 16,
  },
  startCell: {
    paddingRight: GUTTER / 2,
  },
  endCell: {
    paddingLeft: GUTTER / 2,
  },
  nextRowCell: {
    paddingTop: GUTTER,
  },
  dimmed: {
    opacity: 0.5,
    pointerEvents: 'none',
  },
});
