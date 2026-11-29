import { FlashList } from '@shopify/flash-list';
import { StyleSheet } from 'react-native';

import { AppRefreshControl, RefreshableEmptyState, type PullRefreshHandler } from '@/components/ui';
import { useSafeBottomPadding } from '@/hooks/use-safe-bottom-padding';
import { layout } from '@/theme';

import type { EventItem } from '../types';
import { EventItemRow } from './event-item-row';

type EventItemListProps = {
  items: readonly EventItem[];
  onRefresh: PullRefreshHandler;
  onPressItem: (item: EventItem) => void;
};

export function EventItemList({ items, onRefresh, onPressItem }: EventItemListProps) {
  const bottomPadding = useSafeBottomPadding();

  if (items.length === 0) {
    return (
      <RefreshableEmptyState
        title="Nothing here yet"
        message="Items for this package will show up here soon. Pull down to check again."
        onRefresh={onRefresh}
      />
    );
  }

  return (
    <FlashList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <EventItemRow item={item} onPress={() => onPressItem(item)} />}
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
});
