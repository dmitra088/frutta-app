import { useState } from 'react';
import { StyleSheet } from 'react-native';

import {
  ChipList,
  FloatingActionButton,
  OptionSheet,
  RefreshableEmptyState,
  type PullRefreshHandler,
} from '@/components/ui';
import { haptics } from '@/lib/haptics';

import type { ProductCategory } from '../types';
import { pluralize } from '../utils/pluralize';
import { resolveSelectedId } from '../utils/selection';
import { ProductList } from './product-list';

type ProductCatalogProps = {
  categories: ProductCategory[];
  onRefresh: PullRefreshHandler;
};

export function ProductCatalog({ categories, onRefresh }: ProductCatalogProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isSheetVisible, setSheetVisible] = useState(false);
  const categoryId = resolveSelectedId(categories, selectedId);

  if (!categoryId) {
    return (
      <RefreshableEmptyState
        title="No products yet"
        message="We are adding fresh picks soon. Please check back later."
        onRefresh={onRefresh}
      />
    );
  }

  const selectCategory = (id: string) => {
    setSheetVisible(false);
    if (id === categoryId) {
      return;
    }
    haptics.selection();
    setSelectedId(id);
  };

  return (
    <>
      <ChipList
        options={categories.map((category) => ({ id: category.id, label: category.name }))}
        selectedId={categoryId}
        onSelect={selectCategory}
        contentContainerStyle={styles.chips}
        accessibilityLabel="Product categories"
      />
      <ProductList categoryId={categoryId} onRefresh={onRefresh} />
      <FloatingActionButton
        icon="list"
        accessibilityLabel="Browse festivals"
        onPress={() => setSheetVisible(true)}
      />
      <OptionSheet
        visible={isSheetVisible}
        title="Festivals"
        options={categories.map((category) => ({
          id: category.id,
          label: category.name,
          caption: pluralize(category.productCount, 'product'),
        }))}
        selectedId={categoryId}
        onSelect={selectCategory}
        onClose={() => setSheetVisible(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  chips: {
    paddingTop: 14,
    paddingBottom: 6,
  },
});
