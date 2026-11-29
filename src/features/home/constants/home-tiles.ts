import type { ImageSource } from 'expo-image';
import type { Href } from 'expo-router';

import { images } from '@/constants/images';

export type HomeTile = {
  id: string;
  label: string;
  image: ImageSource | number;
  href: Href;
  requiresServiceArea: boolean;
};

export const homeTiles: readonly HomeTile[] = [
  {
    id: 'product-of-the-day',
    label: 'Product of the day',
    image: images.tileProductOfTheDay,
    href: '/product-of-the-day',
    requiresServiceArea: true,
  },
  {
    id: 'order-status',
    label: 'Order status',
    image: images.tileOrderStatus,
    href: '/order-status',
    requiresServiceArea: false,
  },
  {
    id: 'weekly-menu',
    label: 'Weekly menu',
    image: images.tileWeeklyMenu,
    href: '/weekly-menu',
    requiresServiceArea: true,
  },
  {
    id: 'feedback',
    label: 'Feedback',
    image: images.tileFeedback,
    href: '/feedback',
    requiresServiceArea: false,
  },
];
