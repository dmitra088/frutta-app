export const contentPageSlugs = [
  'about-us',
  'contact-us',
  'privacy-policy',
  'terms-and-conditions',
  'membership-agreement',
] as const;

export type ContentPageSlug = (typeof contentPageSlugs)[number];

export type ContentPage = {
  slug: ContentPageSlug;
  title: string;
  url: string;
  paragraphs: string[];
  contact: {
    email: string;
    phone: string;
  };
};
