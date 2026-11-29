import { ApiError } from '@/lib/api/api-error';
import { mockRequest } from '@/lib/api/mock-request';
import { db, nextSequence } from '@/mocks/db';

import type { EventCollection, EventEnquiry, EventItem, EventPackage, EventType } from '../types';

function withPackageCount(type: { id: string; name: string }): EventType {
  return {
    ...type,
    packageCount: db.eventPackages.filter((item) => item.typeId === type.id).length,
  };
}

function findOrThrow<T>(value: T | undefined, message: string): T {
  if (value === undefined) {
    throw new ApiError(message, 404);
  }
  return value;
}

export const eventsService = {
  getEventTypes: () => mockRequest<EventType[]>(() => db.eventTypes.map(withPackageCount)),

  getEventType: (typeId: string) =>
    mockRequest<EventType>(() =>
      withPackageCount(
        findOrThrow(
          db.eventTypes.find((type) => type.id === typeId),
          'This event category could not be found.',
        ),
      ),
    ),

  getCollections: (typeId: string) =>
    mockRequest<EventCollection[]>(() =>
      db.eventCollections.filter((collection) => collection.typeId === typeId),
    ),

  getPackages: (typeId: string) =>
    mockRequest<EventPackage[]>(() => db.eventPackages.filter((item) => item.typeId === typeId)),

  getPackage: (packageId: string) =>
    mockRequest<EventPackage>(() =>
      findOrThrow(
        db.eventPackages.find((item) => item.id === packageId),
        'This package could not be found.',
      ),
    ),

  getItems: (packageId: string) =>
    mockRequest<EventItem[]>(() => db.eventItems.filter((item) => item.packageId === packageId)),

  getItem: (itemId: string) =>
    mockRequest<EventItem>(() =>
      findOrThrow(
        db.eventItems.find((item) => item.id === itemId),
        'This item could not be found.',
      ),
    ),

  submitEnquiry: (itemId: string) =>
    mockRequest<EventEnquiry>(
      () => {
        findOrThrow(
          db.eventItems.find((item) => item.id === itemId),
          'This item is no longer available.',
        );
        const enquiry: EventEnquiry = {
          id: `ENQ-${nextSequence('enquiry')}`,
          itemId,
          createdAt: new Date().toISOString(),
        };
        db.enquiries.push(enquiry);
        return enquiry;
      },
      { latency: 650 },
    ),
};
