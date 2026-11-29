import { FlashList } from '@shopify/flash-list';
import { StyleSheet } from 'react-native';

import {
  AppRefreshControl,
  QueryFallback,
  RefreshableEmptyState,
  ScreenLoader,
  type PullRefreshHandler,
} from '@/components/ui';

import { useProducts } from '../api/catalog-queries';
import { ProductListItem } from './product-list-item';

type ProductListProps = {
  categoryId: string;
  onRefresh: PullRefreshHandler;
};

export function ProductList({ categoryId, onRefresh }: ProductListProps) {
  const productsQuery = useProducts(categoryId);
  const { data: products, isPlaceholderData, refetch } = productsQuery;

  if (!products) {
    return <QueryFallback queries={[productsQuery]} />;
  }

  const handleRefresh: PullRefreshHandler = (options) =>
    Promise.all([refetch(options), onRefresh(options)]);

  if (products.length === 0) {
    if (isPlaceholderData) {
      return <ScreenLoader />;
    }
    return (
      <RefreshableEmptyState
        title="No products yet"
        message="We are adding fresh picks to this category soon."
        onRefresh={handleRefresh}
      />
    );
  }

  return (
    <FlashList
      key={categoryId}
      data={products}
      keyExtractor={(product) => product.id}
      renderItem={({ item }) => <ProductListItem product={item} />}
      contentContainerStyle={styles.content}
      style={isPlaceholderData ? styles.dimmed : undefined}
      refreshControl={<AppRefreshControl onRefresh={handleRefresh} />}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 6,
    paddingHorizontal: 16,
    paddingBottom: 96,
  },
  dimmed: {
    opacity: 0.5,
  },
});
