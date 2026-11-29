import { AppHeader, QueryFallback, Screen } from '@/components/ui';

import { useProductCategories } from '../api/catalog-queries';
import { ProductCatalog } from '../components/product-catalog';

export function ProductsScreen() {
  const categoriesQuery = useProductCategories();
  const { data: categories, refetch } = categoriesQuery;

  return (
    <Screen>
      <AppHeader title="Product & Service" showBack={false} />
      {categories ? (
        <ProductCatalog categories={categories} onRefresh={refetch} />
      ) : (
        <QueryFallback queries={[categoriesQuery]} />
      )}
    </Screen>
  );
}
