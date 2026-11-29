import { useIsFocused, useLocalSearchParams, useRouter } from 'expo-router';
import type { ReactElement } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import {
  AppHeader,
  AppRefreshControl,
  Button,
  EmptyState,
  QueryFallback,
  Screen,
} from '@/components/ui';
import { SUPPORT_PHONE } from '@/constants/app';
import { useSafeBottomPadding } from '@/hooks/use-safe-bottom-padding';

import { useOrderTracking } from '../api/orders-queries';
import { DeliveryMap } from '../components/delivery-map';
import { DeliveryPartnerCard } from '../components/delivery-partner-card';
import { EtaCard } from '../components/eta-card';
import { SupportCallButton } from '../components/support-call-button';

export function OrderStatusScreen() {
  const router = useRouter();
  const { orderId } = useLocalSearchParams<{ orderId?: string }>();
  const bottomPadding = useSafeBottomPadding();
  const isFocused = useIsFocused();
  const trackingQuery = useOrderTracking(orderId, { subscribed: isFocused });
  const tracking = trackingQuery.data;

  let content: ReactElement;
  if (tracking === undefined) {
    content = <QueryFallback queries={[trackingQuery]} notFoundTitle="Order not found" />;
  } else {
    content = (
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: bottomPadding }]}
        refreshControl={<AppRefreshControl onRefresh={trackingQuery.refetch} />}
      >
        {tracking ? (
          <>
            <EtaCard tracking={tracking} />
            <DeliveryMap style={styles.section} />
            {tracking.order.deliveryPartner ? (
              <DeliveryPartnerCard
                partner={tracking.order.deliveryPartner}
                style={styles.section}
              />
            ) : null}
            <Button
              label="Track order"
              variant="dashed"
              icon="map-pin"
              labelSize={16}
              fullWidth
              onPress={() =>
                router.push({
                  pathname: '/order/[orderId]',
                  params: { orderId: tracking.order.id },
                })
              }
              style={styles.trackButton}
            />
          </>
        ) : (
          <EmptyState
            title="No active orders"
            message="Live updates for your next order will appear here."
            actionLabel="Order now"
            onAction={() => router.replace('/product-of-the-day')}
          />
        )}
      </ScrollView>
    );
  }

  return (
    <Screen>
      <AppHeader
        title="Order Status"
        right={<SupportCallButton phone={tracking?.supportPhone ?? SUPPORT_PHONE} />}
      />
      {content}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingTop: 14,
    paddingHorizontal: 16,
  },
  section: {
    marginTop: 14,
  },
  trackButton: {
    marginTop: 14,
    paddingVertical: 13,
    paddingHorizontal: 13,
  },
});
