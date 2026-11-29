import { useLocalSearchParams } from 'expo-router';
import type { ReactElement } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import {
  AppHeader,
  AppRefreshControl,
  EmptyState,
  QueryFallback,
  Screen,
  UrlBar,
} from '@/components/ui';
import { useSafeBottomPadding } from '@/hooks/use-safe-bottom-padding';
import { isNotFoundError } from '@/lib/api/api-error';

import { useInvoice } from '../api/orders-queries';
import { InvoiceCard } from '../components/invoice-card';

export function InvoiceScreen() {
  const { orderId } = useLocalSearchParams<{ orderId?: string }>();
  const bottomPadding = useSafeBottomPadding(20);
  const invoiceQuery = useInvoice(orderId);
  const { data: invoice, error } = invoiceQuery;

  let content: ReactElement;
  if (invoice !== undefined) {
    content = (
      <>
        <UrlBar url={invoice.url} />
        <ScrollView
          contentContainerStyle={[styles.content, { paddingBottom: bottomPadding }]}
          refreshControl={<AppRefreshControl onRefresh={invoiceQuery.refetch} />}
        >
          <InvoiceCard invoice={invoice} />
        </ScrollView>
      </>
    );
  } else if (!orderId && isNotFoundError(error)) {
    content = (
      <EmptyState
        title="No invoices yet"
        message="Invoices appear here once an order is delivered."
      />
    );
  } else {
    content = <QueryFallback queries={[invoiceQuery]} notFoundTitle="Invoice not found" />;
  }

  return (
    <Screen>
      <AppHeader title="Invoice" />
      {content}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 20,
    paddingHorizontal: 18,
  },
});
