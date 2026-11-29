import type { AccountLink, PolicyLink } from './types';

export const accountMenuLinks: readonly AccountLink[] = [
  { id: 'profile', label: 'My Profile', href: '/profile', method: 'push' },
  { id: 'orders', label: 'Past Orders', href: '/orders', method: 'navigate' },
  { id: 'invoice', label: 'Invoice', href: '/invoice', method: 'push' },
];

export const drawerMenuLinks: readonly AccountLink[] = [
  ...accountMenuLinks,
  { id: 'notifications', label: 'Notifications', href: '/notifications', method: 'push' },
];

export const policyLinks: readonly PolicyLink[] = [
  { label: 'About Us', slug: 'about-us' },
  { label: 'Contact Us', slug: 'contact-us' },
  { label: 'Privacy Policy', slug: 'privacy-policy' },
  { label: 'Terms', slug: 'terms-and-conditions' },
];
