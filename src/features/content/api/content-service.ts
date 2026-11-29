import { ApiError } from '@/lib/api/api-error';
import { mockRequest } from '@/lib/api/mock-request';
import { db } from '@/mocks/db';

import { CONTENT_PAGE_NOT_FOUND_MESSAGE } from '../constants';
import { contentPageSlugs, type ContentPage, type ContentPageSlug } from '../types';

export function isContentPageSlug(value: string): value is ContentPageSlug {
  return (contentPageSlugs as readonly string[]).includes(value);
}

export const contentService = {
  getPage: (slug: string) =>
    mockRequest<ContentPage>(() => {
      if (!isContentPageSlug(slug)) {
        throw new ApiError(CONTENT_PAGE_NOT_FOUND_MESSAGE, 404);
      }
      return db.contentPages[slug];
    }),
};
