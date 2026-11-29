import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import { StyleSheet } from 'react-native';

import {
  AppRefreshControl,
  QueryFallback,
  RefreshableEmptyState,
  ScreenLoader,
  type PullRefreshHandler,
} from '@/components/ui';
import { layout } from '@/theme';

import { useEventCollections } from '../api/events-queries';
import type { EventCollection } from '../types';
import { EventCollectionCard } from './event-collection-card';

type EventCollectionListProps = {
  typeId: string;
  onRefreshTypes: PullRefreshHandler;
};

export function EventCollectionList({ typeId, onRefreshTypes }: EventCollectionListProps) {
  const router = useRouter();
  const collectionsQuery = useEventCollections(typeId);
  const collections = collectionsQuery.data;

  const refresh: PullRefreshHandler = (options) =>
    Promise.all([collectionsQuery.refetch(options), onRefreshTypes(options)]);

  const openCollection = (collection: EventCollection) => {
    router.push({ pathname: '/event-type/[typeId]', params: { typeId: collection.typeId } });
  };

  if (!collections) {
    return <QueryFallback queries={[collectionsQuery]} notFoundTitle="Events not found" />;
  }

  if (collections.length === 0) {
    if (collectionsQuery.isPlaceholderData) {
      return <ScreenLoader />;
    }
    return (
      <RefreshableEmptyState
        title="No events yet"
        message="Packages for this occasion are on their way. Pull down to check again."
        onRefresh={refresh}
      />
    );
  }

  return (
    <FlashList
      key={typeId}
      data={collections}
      keyExtractor={(collection) => collection.id}
      renderItem={({ item }) => (
        <EventCollectionCard collection={item} onPress={() => openCollection(item)} />
      )}
      style={collectionsQuery.isPlaceholderData ? styles.dimmed : undefined}
      contentContainerStyle={styles.content}
      refreshControl={<AppRefreshControl onRefresh={refresh} />}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 4,
    paddingHorizontal: layout.screenPadding,
    paddingBottom: 96,
  },
  dimmed: {
    opacity: 0.5,
  },
});
