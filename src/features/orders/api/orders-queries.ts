import {
  keepPreviousData,
  skipToken,
  useMutation,
  useQuery,
  useQueryClient,
  type QueryState,
} from '@tanstack/react-query';

import { notificationsKeys } from '@/features/notifications';

import { ACTIVE_ORDER_STATUSES, ORDER_TRACKING_REFRESH_MS } from '../constants';
import type { DateRange, OrderTracking } from '../types';
import { ordersService } from './orders-service';

type OrderTrackingOptions = {
  subscribed?: boolean;
};

export const ordersKeys = {
  all: ['orders'] as const,
  lists: () => [...ordersKeys.all, 'list'] as const,
  list: (range: DateRange) => [...ordersKeys.lists(), range] as const,
  detail: (orderId: string) => [...ordersKeys.all, 'detail', orderId] as const,
  tracking: (orderId?: string) => [...ordersKeys.all, 'tracking', orderId ?? 'active'] as const,
  invoice: (orderId?: string) => [...ordersKeys.all, 'invoice', orderId ?? 'latest'] as const,
};

export function useOrders(range: DateRange) {
  return useQuery({
    queryKey: ordersKeys.list(range),
    queryFn: () => ordersService.getOrders(range),
    placeholderData: keepPreviousData,
  });
}

export function useOrder(orderId: string | undefined) {
  return useQuery({
    queryKey: ordersKeys.detail(orderId ?? ''),
    queryFn: orderId ? () => ordersService.getOrder(orderId) : skipToken,
  });
}

function shouldPollTracking({ data, status }: QueryState<OrderTracking | null>) {
  if (data === undefined) {
    return status !== 'error';
  }
  return data === null || ACTIVE_ORDER_STATUSES.includes(data.order.status);
}

export function useOrderTracking(
  orderId?: string,
  { subscribed = true }: OrderTrackingOptions = {},
) {
  return useQuery({
    queryKey: ordersKeys.tracking(orderId),
    queryFn: () =>
      orderId ? ordersService.getTracking(orderId) : ordersService.getActiveTracking(),
    refetchInterval: (query) =>
      shouldPollTracking(query.state) ? ORDER_TRACKING_REFRESH_MS : false,
    staleTime: 0,
    subscribed,
  });
}

export function useInvoice(orderId?: string) {
  return useQuery({
    queryKey: ordersKeys.invoice(orderId),
    queryFn: () => ordersService.getInvoice(orderId),
  });
}

export function usePlaceOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ordersService.placeOrder,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ordersKeys.all }),
        queryClient.invalidateQueries({ queryKey: notificationsKeys.all }),
      ]);
    },
  });
}
