import { SUPPORT_EMAIL, SUPPORT_PHONE, WEB_HOST } from '@/constants/app';
import type { ContentPage, ContentPageSlug } from '@/features/content/types';

const contact = { email: SUPPORT_EMAIL, phone: SUPPORT_PHONE };

export const contentPageFixtures: Record<ContentPageSlug, ContentPage> = {
  'about-us': {
    slug: 'about-us',
    title: 'About Us',
    url: `${WEB_HOST}/about-us`,
    paragraphs: [
      'Frutta delivers fresh-pressed juices, wholesome bowls and event catering across the city. Our kitchen sources produce every morning so what reaches you is genuinely fresh, fit and fun.',
      'What started as a single juice bar in Anna Nagar now serves offices, homes and celebrations across Chennai, with a menu that changes with the season.',
    ],
    contact,
  },
  'contact-us': {
    slug: 'contact-us',
    title: 'Contact Us',
    url: `${WEB_HOST}/contact-us`,
    paragraphs: [
      'Have a question about an order, an event booking or your membership? Our support team is available every day from 8 AM to 9 PM.',
      'For bulk and corporate orders, write to us with your requirements and preferred delivery window — we usually respond within one working day.',
    ],
    contact,
  },
  'privacy-policy': {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    url: `${WEB_HOST}/privacy-policy`,
    paragraphs: [
      'We collect only the details needed to deliver your orders — your name, contact information and delivery address — and we never sell them to third parties.',
      'Order history and feedback help us improve our menu and service. You can request a copy or deletion of your data at any time by contacting support.',
    ],
    contact,
  },
  'terms-and-conditions': {
    slug: 'terms-and-conditions',
    title: 'Terms & Conditions',
    url: `${WEB_HOST}/terms-and-conditions`,
    paragraphs: [
      'Orders placed before 8 PM are delivered the next morning. Same-day orders depend on kitchen availability and may be declined during peak hours.',
      'Prices include packaging. GST is charged as applicable and shown on every invoice. Cancellations are accepted until an order is out for delivery.',
    ],
    contact,
  },
  'membership-agreement': {
    slug: 'membership-agreement',
    title: 'Membership Agreement',
    url: `${WEB_HOST}/membership-agreement`,
    paragraphs: [
      'Your Frutta membership gives you access to weekly menus, member-only offers and priority delivery slots across our service areas.',
      'Membership renews every year from the date you joined. You can review or cancel it at any time from the app or by contacting support.',
    ],
    contact,
  },
};
