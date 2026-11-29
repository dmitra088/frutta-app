import { useLocalSearchParams, useRouter } from 'expo-router';
import type { ReactElement } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AppHeader, AppRefreshControl, Button, QueryFallback, Screen, Text } from '@/components/ui';
import { useSafeBottomPadding } from '@/hooks/use-safe-bottom-padding';

import { useOrder } from '../api/orders-queries';
import { DeliveryAddressCard } from '../components/delivery-address-card';
import { OrderItemRow } from '../components/order-item-row';
import { OrderSummaryCard } from '../components/order-summary-card';
import { PriceBreakdown } from '../components/price-breakdown';

export function OrderDetailsScreen() {
  const router = useRouter();
  const { orderId } = useLocalSearchParams<{ orderId?: string }>();
  const bottomPadding = useSafeBottomPadding();
  const orderQuery = useOrder(orderId);
  const order = orderQuery.data;

  let content: ReactElement;
  if (order === undefined) {
    content = <QueryFallback queries={[orderQuery]} notFoundTitle="Order not found" />;
  } else {
    content = (
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: bottomPadding }]}
        refreshControl={<AppRefreshControl onRefresh={orderQuery.refetch} />}
      >
        <OrderSummaryCard order={order} />
        <DeliveryAddressCard address={order.deliveryAddress} style={styles.address} />
        <Text size={16} weight="bold" accessibilityRole="header" style={styles.sectionTitle}>
          Order Details
        </Text>
        <View style={styles.items}>
          {order.items.map((item) => (
            <OrderItemRow key={item.id} item={item} />
          ))}
        </View>
        <PriceBreakdown charges={order.charges} style={styles.breakdown} />
        {order.status === 'delivered' ? (
          <Button
            label="View invoice"
            variant="dashed"
            icon="file"
            labelSize={14}
            fullWidth
            onPress={() => router.push({ pathname: '/invoice', params: { orderId: order.id } })}
            style={styles.invoiceButton}
          />
        ) : null}
      </ScrollView>
    );
  }

  return (
    <Screen>
      <AppHeader title="Order Details" />
      {content}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 14,
    paddingHorizontal: 16,
  },
  address: {
    marginTop: 12,
  },
  sectionTitle: {
    marginTop: 16,
    marginBottom: 8,
  },
  items: {
    gap: 8,
  },
  breakdown: {
    marginTop: 14,
  },
  invoiceButton: {
    marginTop: 18,
  },
});
