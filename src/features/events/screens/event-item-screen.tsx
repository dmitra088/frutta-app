import { useLocalSearchParams } from 'expo-router';

import { AppHeader, QueryFallback, Screen } from '@/components/ui';

import { useEventItem } from '../api/events-queries';
import { EventItemDetails } from '../components/event-item-details';

export function EventItemScreen() {
  const { itemId } = useLocalSearchParams<'/event-item/[itemId]'>();
  const itemQuery = useEventItem(itemId);
  const item = itemQuery.data;

  return (
    <Screen>
      <AppHeader title={item?.name ?? 'Event details'} />
      {item ? (
        <EventItemDetails item={item} onRefresh={itemQuery.refetch} />
      ) : (
        <QueryFallback queries={[itemQuery]} notFoundTitle="Item not found" />
      )}
    </Screen>
  );
}
