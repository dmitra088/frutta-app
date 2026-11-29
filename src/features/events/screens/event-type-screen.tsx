import { useLocalSearchParams, useRouter } from 'expo-router';

import { AppHeader, QueryFallback, Screen, type PullRefreshHandler } from '@/components/ui';

import { useEventPackages, useEventType } from '../api/events-queries';
import { EventPackageGrid } from '../components/event-package-grid';
import type { EventPackage } from '../types';

export function EventTypeScreen() {
  const router = useRouter();
  const { typeId } = useLocalSearchParams<'/event-type/[typeId]'>();
  const typeQuery = useEventType(typeId);
  const packagesQuery = useEventPackages(typeId);
  const eventType = typeQuery.data;
  const packages = packagesQuery.data;

  const refresh: PullRefreshHandler = (options) =>
    Promise.all([typeQuery.refetch(options), packagesQuery.refetch(options)]);

  const openPackage = (eventPackage: EventPackage) => {
    router.push({ pathname: '/event-package/[packageId]', params: { packageId: eventPackage.id } });
  };

  return (
    <Screen>
      <AppHeader title={eventType ? `${eventType.name} · See All` : 'See All'} />
      {eventType && packages ? (
        <EventPackageGrid packages={packages} onRefresh={refresh} onPressPackage={openPackage} />
      ) : (
        <QueryFallback queries={[typeQuery, packagesQuery]} notFoundTitle="Event not found" />
      )}
    </Screen>
  );
}
