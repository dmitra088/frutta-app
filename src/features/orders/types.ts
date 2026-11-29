export type OrderStatus = 'placed' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled';

export type OrderItem = {
  id: string;
  name: string;
  quantity: number;
  packaging: string;
  unitPrice: number;
  imageUrl: string | null;
};

export type OrderCharges = {
  itemTotal: number;
  delivery: number;
  gst: number;
  total: number;
};

export type DeliveryPartner = {
  name: string;
  role: string;
  phone: string;
  avatarUrl: string | null;
};

export type Order = {
  id: string;
  placedAt: string;
  expectedAt: string;
  deliveredAt: string | null;
  status: OrderStatus;
  customerName: string;
  deliveryAddress: string;
  items: OrderItem[];
  charges: OrderCharges;
  deliveryPartner: DeliveryPartner | null;
};

export type OrderTracking = {
  order: Order;
  etaMinutes: number | null;
  supportPhone: string;
};

export type DateRange = {
  from: string;
  to: string;
};

export type PlaceOrderInput = {
  items: {
    itemId: string;
    name: string;
    unitPrice: number;
    quantity: number;
  }[];
};

export type InvoiceLine = {
  label: string;
  amount: number;
};

export type Invoice = {
  orderId: string;
  issuedAt: string;
  billedTo: string;
  url: string;
  lines: InvoiceLine[];
  total: number;
};
