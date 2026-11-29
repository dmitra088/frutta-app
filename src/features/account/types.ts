import type { Href } from 'expo-router';

import type { ContentPageSlug } from '@/features/content';

export type UserProfile = {
  id: string;
  username: string;
  fullName: string;
  email: string;
  phone: string;
  deliveryAddress: string;
  memberSince: string;
  avatarUrl: string | null;
};

export type AccountLink = {
  id: string;
  label: string;
  href: Href;
  method: 'push' | 'navigate';
};

export type PolicyLink = {
  label: string;
  slug: ContentPageSlug;
};
