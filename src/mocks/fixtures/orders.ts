import type { DeliveryPartner, Order, OrderItem, OrderStatus } from '@/features/orders/types';
import { calculateItemTotal, calculateOrderCharges } from '@/features/orders/utils/pricing';

import { atDayOffset, minutesFromNow } from '../time';
import { userFixture } from './user';

export const deliveryPartnerFixture: DeliveryPartner = {
  name: 'Ravi',
  role: 'Delivery Partner',
  phone: '+91 98400 12345',
  avatarUrl: null,
};

type OrderSeed = {
  id: string;
  placedAt: string;
  expectedAt: string;
  deliveredAt: string | null;
  status: OrderStatus;
  items: Omit<OrderItem, 'id' | 'imageUrl'>[];
  deliveryPartner?: DeliveryPartner;
};

export function buildOrder(seed: OrderSeed): Order {
  const items = seed.items.map((item, index) => ({
    ...item,
    id: `${seed.id}-${index + 1}`,
    imageUrl: null,
  }));
  return {
    id: seed.id,
    placedAt: seed.placedAt,
    expectedAt: seed.expectedAt,
    deliveredAt: seed.deliveredAt,
    status: seed.status,
    customerName: userFixture.fullName,
    deliveryAddress: userFixture.deliveryAddress,
    items,
    charges: calculateOrderCharges(calculateItemTotal(items)),
    deliveryPartner: seed.deliveryPartner ?? null,
  };
}

export function createOrderFixtures(): Order[] {
  return [
    buildOrder({
      id: 'FR2047',
      placedAt: minutesFromNow(-10),
      expectedAt: minutesFromNow(20),
      deliveredAt: null,
      status: 'out_for_delivery',
      items: [{ name: 'Seasonal Fruit Box', quantity: 1, packaging: 'Eco Box', unitPrice: 18 }],
      deliveryPartner: deliveryPartnerFixture,
    }),
    buildOrder({
      id: 'FR2043',
      placedAt: atDayOffset(-1, 8, 10),
      expectedAt: atDayOffset(-1, 10, 30),
      deliveredAt: atDayOffset(-1, 10, 24),
      status: 'delivered',
      items: [{ name: 'Fruit Basket Deluxe', quantity: 2, packaging: 'Gift Box', unitPrice: 12 }],
      deliveryPartner: deliveryPartnerFixture,
    }),
    buildOrder({
      id: 'FR2039',
      placedAt: atDayOffset(-3, 9, 10),
      expectedAt: atDayOffset(-3, 11, 0),
      deliveredAt: atDayOffset(-3, 10, 48),
      status: 'delivered',
      items: [{ name: 'Cold Press Juice', quantity: 6, packaging: 'Bottle', unitPrice: 3.5 }],
      deliveryPartner: deliveryPartnerFixture,
    }),
    buildOrder({
      id: 'FR2031',
      placedAt: atDayOffset(-9, 17, 45),
      expectedAt: atDayOffset(-8, 9, 30),
      deliveredAt: atDayOffset(-8, 9, 12),
      status: 'delivered',
      items: [
        { name: 'Office Fruit Platter', quantity: 1, packaging: 'Tray', unitPrice: 26 },
        { name: 'Fresh Orange Juice', quantity: 4, packaging: 'Bottle', unitPrice: 3 },
      ],
      deliveryPartner: deliveryPartnerFixture,
    }),
    buildOrder({
      id: 'FR2026',
      placedAt: atDayOffset(-14, 11, 5),
      expectedAt: atDayOffset(-14, 13, 0),
      deliveredAt: atDayOffset(-14, 12, 40),
      status: 'delivered',
      items: [{ name: 'Detox Juice Pack', quantity: 3, packaging: 'Bottle', unitPrice: 4.5 }],
      deliveryPartner: deliveryPartnerFixture,
    }),
  ];
}
