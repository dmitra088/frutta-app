import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import type { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppHeader,
  AppRefreshControl,
  EmptyState,
  QueryFallback,
  Screen,
  ScreenLoader,
  Text,
} from '@/components/ui';
import { getErrorMessage } from '@/lib/api/api-error';
import { haptics } from '@/lib/haptics';
import { toast } from '@/lib/toast';
import { spacing } from '@/theme';

import { useOrders } from '../api/orders-queries';
import { OrderDateFilter } from '../components/order-date-filter';
import { OrderHistoryCard } from '../components/order-history-card';
import { useOrderHistoryFilter } from '../hooks/use-order-history-filter';

export function OrderHistoryScreen() {
  const router = useRouter();
  const filter = useOrderHistoryFilter();
  const ordersQuery = useOrders(filter.range);
  const { data: orders, isPending, isError, isPlaceholderData, refetch } = ordersQuery;

  const handleSearch = () => {
    haptics.selection();
    if (filter.isDraftApplied) {
      refetch({ throwOnError: true }).catch((error: unknown) =>
        toast.error(getErrorMessage(error)),
      );
    } else {
      filter.applyDraft();
    }
  };

  let listFallback: ReactElement;
  if (isPending || isPlaceholderData) {
    listFallback = <ScreenLoader style={styles.loader} />;
  } else if (isError) {
    listFallback = <QueryFallback queries={[ordersQuery]} />;
  } else {
    listFallback = (
      <EmptyState title="No orders in this period" message="Try a wider date range." />
    );
  }

  return (
    <Screen>
      <AppHeader title="Order History" showBack={false} />
      <FlashList
        data={orders}
        keyExtractor={(order) => order.id}
        extraData={isPlaceholderData}
        renderItem={({ item }) => (
          <OrderHistoryCard
            order={item}
            dimmed={isPlaceholderData}
            onPress={() =>
              router.push({ pathname: '/order/[orderId]', params: { orderId: item.id } })
            }
            style={styles.item}
          />
        )}
        ListHeaderComponent={
          <View>
            <Text
              size={18}
              weight="bold"
              color="textStrong"
              accessibilityRole="header"
              style={styles.title}
            >
              Order History
            </Text>
            <OrderDateFilter
              from={filter.from}
              to={filter.to}
              latestDate={filter.latestDate}
              onChangeFrom={filter.setFrom}
              onChangeTo={filter.setTo}
              onSearch={handleSearch}
            />
          </View>
        }
        ListEmptyComponent={listFallback}
        refreshControl={<AppRefreshControl onRefresh={refetch} />}
        contentContainerStyle={styles.content}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 14,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  title: {
    marginBottom: 12,
  },
  item: {
    marginTop: 18,
  },
  loader: {
    paddingVertical: spacing.xxxl,
  },
});
