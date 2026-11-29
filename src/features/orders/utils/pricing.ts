import { roundCurrency } from '@/lib/format/currency';

import type { OrderCharges, OrderItem } from '../types';

export const DELIVERY_CHARGE = 2;
export const GST_RATE = 0.05;

export function calculateLineTotal(item: Pick<OrderItem, 'quantity' | 'unitPrice'>) {
  return roundCurrency(item.quantity * item.unitPrice);
}

export function calculateItemTotal(items: Pick<OrderItem, 'quantity' | 'unitPrice'>[]) {
  return roundCurrency(items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0));
}

export function calculateOrderCharges(itemTotal: number): OrderCharges {
  const gst = roundCurrency((itemTotal + DELIVERY_CHARGE) * GST_RATE);
  return {
    itemTotal,
    delivery: DELIVERY_CHARGE,
    gst,
    total: roundCurrency(itemTotal + DELIVERY_CHARGE + gst),
  };
}
