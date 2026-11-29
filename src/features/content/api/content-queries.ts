import { skipToken, useQuery } from '@tanstack/react-query';

import { contentService } from './content-service';

export const contentKeys = {
  all: ['content'] as const,
  page: (slug: string) => [...contentKeys.all, 'page', slug] as const,
};

export function useContentPage(slug: string | undefined) {
  return useQuery({
    queryKey: contentKeys.page(slug ?? ''),
    queryFn: slug ? () => contentService.getPage(slug) : skipToken,
    staleTime: 30 * 60_000,
  });
}
