import { useLocalSearchParams, useRouter } from 'expo-router';

import { AppHeader, QueryFallback, Screen, type PullRefreshHandler } from '@/components/ui';

import { useEventItems, useEventPackage } from '../api/events-queries';
import { EventItemList } from '../components/event-item-list';
import type { EventItem } from '../types';

export function EventPackageScreen() {
  const router = useRouter();
  const { packageId } = useLocalSearchParams<'/event-package/[packageId]'>();
  const packageQuery = useEventPackage(packageId);
  const itemsQuery = useEventItems(packageId);
  const eventPackage = packageQuery.data;
  const items = itemsQuery.data;

  const refresh: PullRefreshHandler = (options) =>
    Promise.all([packageQuery.refetch(options), itemsQuery.refetch(options)]);

  const openItem = (item: EventItem) => {
    router.push({ pathname: '/event-item/[itemId]', params: { itemId: item.id } });
  };

  return (
    <Screen>
      <AppHeader title={eventPackage?.name ?? 'Event Category'} />
      {eventPackage && items ? (
        <EventItemList items={items} onRefresh={refresh} onPressItem={openItem} />
      ) : (
        <QueryFallback queries={[packageQuery, itemsQuery]} notFoundTitle="Package not found" />
      )}
    </Screen>
  );
}
