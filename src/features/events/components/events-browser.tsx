import { useState } from 'react';
import { StyleSheet } from 'react-native';

import {
  ChipList,
  FloatingActionButton,
  OptionSheet,
  QueryFallback,
  RefreshableEmptyState,
} from '@/components/ui';
import { haptics } from '@/lib/haptics';

import { useEventTypes } from '../api/events-queries';
import { resolveActiveType } from '../utils/event-type-selection';
import { formatPackageCount } from '../utils/format';
import { EventCollectionList } from './event-collection-list';

export function EventsBrowser() {
  const typesQuery = useEventTypes();
  const [selectedTypeId, setSelectedTypeId] = useState<string | null>(null);
  const [isFestivalSheetOpen, setFestivalSheetOpen] = useState(false);
  const types = typesQuery.data;

  if (!types) {
    return <QueryFallback queries={[typesQuery]} notFoundTitle="Events not found" />;
  }

  const activeType = resolveActiveType(types, selectedTypeId);

  if (!activeType) {
    return (
      <RefreshableEmptyState
        title="No events yet"
        message="Celebration packages will show up here soon. Pull down to check again."
        onRefresh={typesQuery.refetch}
      />
    );
  }

  const selectType = (typeId: string) => {
    if (typeId === activeType.id) {
      return;
    }
    haptics.selection();
    setSelectedTypeId(typeId);
  };

  const selectFestival = (typeId: string) => {
    setFestivalSheetOpen(false);
    selectType(typeId);
  };

  return (
    <>
      <ChipList
        options={types.map((type) => ({ id: type.id, label: type.name }))}
        selectedId={activeType.id}
        onSelect={selectType}
        contentContainerStyle={styles.chips}
        accessibilityLabel="Event types"
      />
      <EventCollectionList typeId={activeType.id} onRefreshTypes={typesQuery.refetch} />
      <FloatingActionButton
        icon="list"
        accessibilityLabel="Browse festivals"
        onPress={() => setFestivalSheetOpen(true)}
      />
      <OptionSheet
        visible={isFestivalSheetOpen}
        title="Festivals"
        options={types.map((type) => ({
          id: type.id,
          label: type.name,
          caption: formatPackageCount(type.packageCount),
        }))}
        selectedId={activeType.id}
        onSelect={selectFestival}
        onClose={() => setFestivalSheetOpen(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  chips: {
    paddingTop: 14,
    paddingBottom: 8,
  },
});
