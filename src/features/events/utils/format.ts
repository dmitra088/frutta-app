import { formatPrice } from '@/lib/format/currency';

import type { EventItem } from '../types';

export function formatPackageCount(count: number) {
  return `${count} ${count === 1 ? 'package' : 'packages'}`;
}

export function formatItemPricing({
  servesLabel,
  startingPrice,
}: Pick<EventItem, 'servesLabel' | 'startingPrice'>) {
  return `${servesLabel} · from ${formatPrice(startingPrice)}`;
}
