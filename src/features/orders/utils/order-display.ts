import { formatFullDate, formatTime } from '@/lib/format/date';

import type { Order, OrderTracking } from '../types';

export type EtaSummary = {
  caption: string;
  value: string;
};

function pluralize(count: number, singular: string, plural: string) {
  return count === 1 ? singular : plural;
}

export function formatMoreItems(count: number) {
  return `+${count} more ${pluralize(count, 'item', 'items')}`;
}

export function formatEtaMinutes(minutes: number) {
  return `${minutes} ${pluralize(minutes, 'Min', 'Mins')}`;
}

export function getEtaSummary({ order, etaMinutes }: OrderTracking): EtaSummary {
  if (order.status === 'delivered') {
    return {
      caption: 'Delivered',
      value: `at ${formatTime(order.deliveredAt ?? order.expectedAt)}`,
    };
  }
  if (order.status === 'cancelled') {
    return { caption: 'Order status', value: 'Cancelled' };
  }
  if (etaMinutes === null) {
    return { caption: 'Expected at', value: formatTime(order.expectedAt) };
  }
  return { caption: 'Arriving in', value: formatEtaMinutes(etaMinutes) };
}

export function getOrderAccessibilityLabel(order: Order) {
  const [firstItem, ...otherItems] = order.items;
  const parts = [
    `Order ${order.id}`,
    `placed ${formatFullDate(order.placedAt)} at ${formatTime(order.placedAt)}`,
  ];
  if (firstItem) {
    parts.push(
      `${firstItem.name}, quantity ${firstItem.quantity}, packaging ${firstItem.packaging}`,
    );
  }
  if (otherItems.length > 0) {
    parts.push(`and ${otherItems.length} more ${pluralize(otherItems.length, 'item', 'items')}`);
  }
  return parts.join(', ');
}
