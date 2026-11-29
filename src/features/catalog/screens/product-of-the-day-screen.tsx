import { AppHeader, QueryFallback, Screen } from '@/components/ui';
import { useSafeBottomPadding } from '@/hooks/use-safe-bottom-padding';

import { useSpecialCategories } from '../api/catalog-queries';
import { CartCheckout } from '../components/cart-checkout';
import { SpecialsCatalog } from '../components/specials-catalog';
import { useCartSummary } from '../store/cart-store';

const GRID_BOTTOM_PADDING = 16;

export function ProductOfTheDayScreen() {
  const categoriesQuery = useSpecialCategories();
  const { data: categories, refetch } = categoriesQuery;
  const { count } = useCartSummary();
  const safeBottomPadding = useSafeBottomPadding(GRID_BOTTOM_PADDING);
  const bottomPadding = count > 0 ? GRID_BOTTOM_PADDING : safeBottomPadding;

  return (
    <Screen>
      <AppHeader title="Product of the day" />
      {categories ? (
        <SpecialsCatalog
          categories={categories}
          bottomPadding={bottomPadding}
          onRefresh={refetch}
        />
      ) : (
        <QueryFallback queries={[categoriesQuery]} />
      )}
      <CartCheckout />
    </Screen>
  );
}
