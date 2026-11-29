import {
  keepPreviousData,
  skipToken,
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
  type QueryKey,
} from '@tanstack/react-query';

import type { EventItem, EventPackage, EventType } from '../types';
import { eventsService } from './events-service';

export const eventsKeys = {
  all: ['events'] as const,
  types: () => [...eventsKeys.all, 'types'] as const,
  type: (typeId: string) => [...eventsKeys.all, 'type', typeId] as const,
  collections: (typeId: string) => [...eventsKeys.all, 'collections', typeId] as const,
  packageLists: () => [...eventsKeys.all, 'packages'] as const,
  packages: (typeId: string) => [...eventsKeys.packageLists(), typeId] as const,
  package: (packageId: string) => [...eventsKeys.all, 'package', packageId] as const,
  itemLists: () => [...eventsKeys.all, 'items'] as const,
  items: (packageId: string) => [...eventsKeys.itemLists(), packageId] as const,
  item: (itemId: string) => [...eventsKeys.all, 'item', itemId] as const,
};

type CachedListEntry<TData> = {
  data: TData;
  updatedAt: number | undefined;
};

function findInCachedLists<TData extends { id: string }>(
  queryClient: QueryClient,
  listKey: QueryKey,
  id: string | undefined,
): CachedListEntry<TData> | undefined {
  if (!id) {
    return undefined;
  }
  for (const [queryKey, list] of queryClient.getQueriesData<TData[]>({ queryKey: listKey })) {
    const data = list?.find((entry) => entry.id === id);
    if (data) {
      return { data, updatedAt: queryClient.getQueryState(queryKey)?.dataUpdatedAt };
    }
  }
  return undefined;
}

function initialDataFromCachedLists<TData extends { id: string }>(
  queryClient: QueryClient,
  listKey: QueryKey,
  id: string | undefined,
) {
  return {
    initialData: () => findInCachedLists<TData>(queryClient, listKey, id)?.data,
    initialDataUpdatedAt: () => findInCachedLists<TData>(queryClient, listKey, id)?.updatedAt,
  };
}

export function useEventTypes() {
  return useQuery({
    queryKey: eventsKeys.types(),
    queryFn: eventsService.getEventTypes,
  });
}

export function useEventType(typeId: string | undefined) {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: eventsKeys.type(typeId ?? ''),
    queryFn: typeId ? () => eventsService.getEventType(typeId) : skipToken,
    ...initialDataFromCachedLists<EventType>(queryClient, eventsKeys.types(), typeId),
  });
}

export function useEventCollections(typeId: string | null | undefined) {
  return useQuery({
    queryKey: eventsKeys.collections(typeId ?? ''),
    queryFn: typeId ? () => eventsService.getCollections(typeId) : skipToken,
    placeholderData: keepPreviousData,
  });
}

export function useEventPackages(typeId: string | undefined) {
  return useQuery({
    queryKey: eventsKeys.packages(typeId ?? ''),
    queryFn: typeId ? () => eventsService.getPackages(typeId) : skipToken,
  });
}

export function useEventPackage(packageId: string | undefined) {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: eventsKeys.package(packageId ?? ''),
    queryFn: packageId ? () => eventsService.getPackage(packageId) : skipToken,
    ...initialDataFromCachedLists<EventPackage>(queryClient, eventsKeys.packageLists(), packageId),
  });
}

export function useEventItems(packageId: string | undefined) {
  return useQuery({
    queryKey: eventsKeys.items(packageId ?? ''),
    queryFn: packageId ? () => eventsService.getItems(packageId) : skipToken,
  });
}

export function useEventItem(itemId: string | undefined) {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: eventsKeys.item(itemId ?? ''),
    queryFn: itemId ? () => eventsService.getItem(itemId) : skipToken,
    ...initialDataFromCachedLists<EventItem>(queryClient, eventsKeys.itemLists(), itemId),
  });
}

export function useSubmitEnquiry() {
  return useMutation({
    mutationFn: eventsService.submitEnquiry,
  });
}
