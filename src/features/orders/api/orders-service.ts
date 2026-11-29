import { addMinutes, differenceInMinutes } from 'date-fns';

import { SUPPORT_PHONE, WEB_HOST } from '@/constants/app';
import { ApiError } from '@/lib/api/api-error';
import { mockRequest } from '@/lib/api/mock-request';
import { toDate, toISODate } from '@/lib/format/date';
import { db, nextSequence } from '@/mocks/db';
import { buildOrder, deliveryPartnerFixture } from '@/mocks/fixtures/orders';

import { ACTIVE_ORDER_STATUSES } from '../constants';
import type { DateRange, Invoice, Order, OrderTracking, PlaceOrderInput } from '../types';

const PLACED_WINDOW_MINUTES = 2;
const PREPARING_WINDOW_MINUTES = 8;
const DELIVERY_WINDOW_MINUTES = 30;
const RECENT_DELIVERY_WINDOW_MINUTES = 60;

function resolveOrder(order: Order, now = new Date()): Order {
  if (order.status === 'delivered' || order.status === 'cancelled') {
    return order;
  }
  const expectedAt = toDate(order.expectedAt);
  if (now >= expectedAt) {
    return { ...order, status: 'delivered', deliveredAt: order.expectedAt };
  }
  const elapsed = differenceInMinutes(now, toDate(order.placedAt));
  if (elapsed < PLACED_WINDOW_MINUTES) {
    return { ...order, status: 'placed' };
  }
  if (elapsed < PREPARING_WINDOW_MINUTES) {
    return { ...order, status: 'preparing' };
  }
  return { ...order, status: 'out_for_delivery' };
}

function isRecentlyDelivered(order: Order, now: Date) {
  return (
    order.status === 'delivered' &&
    order.deliveredAt !== null &&
    differenceInMinutes(now, toDate(order.deliveredAt)) < RECENT_DELIVERY_WINDOW_MINUTES
  );
}

function sortByPlacedAtDesc(orders: Order[]) {
  return [...orders].sort(
    (first, second) => toDate(second.placedAt).getTime() - toDate(first.placedAt).getTime(),
  );
}

function findOrder(orderId: string) {
  const order = db.orders.find((item) => item.id === orderId);
  if (!order) {
    throw new ApiError(`Order #${orderId} could not be found.`, 404);
  }
  return resolveOrder(order);
}

function toTracking(order: Order): OrderTracking {
  const isActive = ACTIVE_ORDER_STATUSES.includes(order.status);
  const minutesLeft = Math.ceil((toDate(order.expectedAt).getTime() - Date.now()) / 60_000);
  return {
    order,
    etaMinutes: isActive ? Math.max(1, minutesLeft) : null,
    supportPhone: SUPPORT_PHONE,
  };
}

function buildInvoice(order: Order): Invoice {
  return {
    orderId: order.id,
    issuedAt: order.deliveredAt ?? order.placedAt,
    billedTo: order.customerName,
    url: `${WEB_HOST}/invoice/${order.id}`,
    lines: [
      ...order.items.map((item) => ({
        label: `${item.name} × ${item.quantity}`,
        amount: item.quantity * item.unitPrice,
      })),
      { label: 'Delivery', amount: order.charges.delivery },
      { label: 'GST', amount: order.charges.gst },
    ],
    total: order.charges.total,
  };
}

export const ordersService = {
  getOrders: (range: DateRange) =>
    mockRequest<Order[]>(() =>
      sortByPlacedAtDesc(db.orders)
        .filter((order) => {
          const day = toISODate(order.placedAt);
          return day >= range.from && day <= range.to;
        })
        .map((order) => resolveOrder(order)),
    ),

  getOrder: (orderId: string) => mockRequest<Order>(() => findOrder(orderId)),

  getActiveTracking: () =>
    mockRequest<OrderTracking | null>(() => {
      const now = new Date();
      const orders = sortByPlacedAtDesc(db.orders).map((order) => resolveOrder(order, now));
      const current =
        orders.find((order) => ACTIVE_ORDER_STATUSES.includes(order.status)) ??
        orders.find((order) => isRecentlyDelivered(order, now));
      return current ? toTracking(current) : null;
    }),

  getTracking: (orderId: string) =>
    mockRequest<OrderTracking>(() => toTracking(findOrder(orderId))),

  getInvoice: (orderId?: string) =>
    mockRequest<Invoice>(() => {
      if (orderId) {
        return buildInvoice(findOrder(orderId));
      }
      const latest = sortByPlacedAtDesc(db.orders)
        .map((order) => resolveOrder(order))
        .find((order) => order.status === 'delivered');
      if (!latest) {
        throw new ApiError('You do not have any invoices yet.', 404);
      }
      return buildInvoice(latest);
    }),

  placeOrder: (input: PlaceOrderInput) =>
    mockRequest<Order>(
      () => {
        const items = input.items.filter((item) => item.quantity > 0);
        if (items.length === 0) {
          throw new ApiError('Add at least one item to place an order.', 422);
        }
        const now = new Date();
        const order = buildOrder({
          id: `FR${nextSequence('order')}`,
          placedAt: now.toISOString(),
          expectedAt: addMinutes(now, DELIVERY_WINDOW_MINUTES).toISOString(),
          deliveredAt: null,
          status: 'placed',
          items: items.map((item) => ({
            name: item.name,
            quantity: item.quantity,
            packaging: 'Eco Box',
            unitPrice: item.unitPrice,
          })),
          deliveryPartner: deliveryPartnerFixture,
        });
        db.orders.unshift(order);
        db.notifications.unshift({
          id: `ntf-${nextSequence('notification')}`,
          category: 'order',
          title: 'Order Confirmed',
          message: `We've received order #${order.id}.`,
          createdAt: now.toISOString(),
          isRead: false,
          orderId: order.id,
        });
        return order;
      },
      { latency: 800 },
    ),
};
