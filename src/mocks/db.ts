import type { UserProfile } from '@/features/account/types';
import type { EventEnquiry } from '@/features/events/types';
import type { FeedbackInput, FeedbackReason, FeedbackReceipt } from '@/features/feedback/types';
import type { Serviceability } from '@/features/service-area/types';

import {
  dailySpecialFixtures,
  mealCategoryFixtures,
  menuItemFixtures,
  productCategoryFixtures,
  productFixtures,
  specialCategoryFixtures,
} from './fixtures/catalog';
import { contentPageFixtures } from './fixtures/content';
import {
  eventCollectionFixtures,
  eventItemFixtures,
  eventPackageFixtures,
  eventTypeFixtures,
} from './fixtures/events';
import { createNotificationFixtures } from './fixtures/notifications';
import { createOrderFixtures } from './fixtures/orders';
import { userFixture } from './fixtures/user';

const feedbackReasonFixtures: FeedbackReason[] = [
  { id: 'delivery-time', label: 'Delivery time' },
  { id: 'packaging', label: 'Packaging' },
  { id: 'freshness', label: 'Freshness' },
  { id: 'others', label: 'Others' },
];

const serviceabilityFixture: Serviceability = {
  isServiceable: true,
  areaName: 'Anna Nagar, Chennai',
};

export const db = {
  user: { ...userFixture } as UserProfile,
  serviceability: { ...serviceabilityFixture },
  productCategories: productCategoryFixtures,
  products: productFixtures,
  specialCategories: specialCategoryFixtures,
  dailySpecials: dailySpecialFixtures,
  mealCategories: mealCategoryFixtures,
  menuItems: menuItemFixtures,
  eventTypes: eventTypeFixtures,
  eventCollections: eventCollectionFixtures,
  eventPackages: eventPackageFixtures,
  eventItems: eventItemFixtures,
  contentPages: contentPageFixtures,
  feedbackReasons: feedbackReasonFixtures,
  orders: createOrderFixtures(),
  notifications: createNotificationFixtures(),
  enquiries: [] as EventEnquiry[],
  feedback: [] as (FeedbackInput & FeedbackReceipt)[],
  sequences: {
    order: 2048,
    notification: 105,
    enquiry: 1,
    feedback: 1,
  },
};

export function nextSequence(key: keyof typeof db.sequences) {
  const value = db.sequences[key];
  db.sequences[key] = value + 1;
  return value;
}
