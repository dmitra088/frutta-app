import type { Href } from 'expo-router';

import type { ContentPageSlug } from '../types';

export function contentPageHref(slug: ContentPageSlug): Href {
  return { pathname: '/page/[slug]', params: { slug } };
}
