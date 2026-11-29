import type { OrderStatus } from './types';

export const orderStatusLabels: Record<OrderStatus, string> = {
  placed: 'Order placed',
  preparing: 'Preparing',
  out_for_delivery: 'On the way',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export const ACTIVE_ORDER_STATUSES: readonly OrderStatus[] = [
  'placed',
  'preparing',
  'out_for_delivery',
];

export const ORDER_HISTORY_DEFAULT_DAYS = 7;
export const ORDER_TRACKING_REFRESH_MS = 30_000;
