import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { ChipList, RefreshableEmptyState, type PullRefreshHandler } from '@/components/ui';
import { haptics } from '@/lib/haptics';

import type { SpecialCategory } from '../types';
import { resolveSelectedId } from '../utils/selection';
import { SpecialsGrid } from './specials-grid';

type SpecialsCatalogProps = {
  categories: SpecialCategory[];
  bottomPadding: number;
  onRefresh: PullRefreshHandler;
};

function isAvailable(category: SpecialCategory) {
  return category.isAvailable;
}

export function SpecialsCatalog({ categories, bottomPadding, onRefresh }: SpecialsCatalogProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const categoryId = resolveSelectedId(categories, selectedId, isAvailable);

  const selectCategory = (id: string) => {
    if (id === categoryId) {
      return;
    }
    haptics.selection();
    setSelectedId(id);
  };

  return (
    <>
      {categories.length > 0 ? (
        <ChipList
          options={categories.map((category) => ({
            id: category.id,
            label: category.name,
            disabled: !category.isAvailable,
          }))}
          selectedId={categoryId}
          onSelect={selectCategory}
          contentContainerStyle={styles.chips}
          accessibilityLabel="Special categories"
        />
      ) : null}
      {categoryId ? (
        <SpecialsGrid categoryId={categoryId} bottomPadding={bottomPadding} onRefresh={onRefresh} />
      ) : (
        <RefreshableEmptyState
          title="No specials today"
          message="Check back tomorrow for fresh picks."
          onRefresh={onRefresh}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  chips: {
    paddingTop: 14,
    paddingBottom: 8,
  },
});
