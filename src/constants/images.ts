export const images = {
  logo: require('@/assets/images/logo.png'),
  welcome: require('@/assets/images/welcome.png'),
  onboarding: require('@/assets/images/onboarding.png'),
  loginHero: require('@/assets/images/login-hero.png'),
  promoBanner: require('@/assets/images/promo-banner.png'),
  offerBanner: require('@/assets/images/offer-banner.png'),
  tileProductOfTheDay: require('@/assets/images/tile-product-of-the-day.png'),
  tileOrderStatus: require('@/assets/images/tile-order-status.png'),
  tileWeeklyMenu: require('@/assets/images/tile-weekly-menu.png'),
  tileFeedback: require('@/assets/images/tile-feedback.png'),
  menuItem: require('@/assets/images/menu-item.png'),
  noService: require('@/assets/images/no-service.png'),
  avatar: require('@/assets/images/avatar.png'),
} as const;

export const imageAspectRatios = {
  welcome: 677 / 364,
  promoBanner: 1312 / 600,
  offerBanner: 1312 / 528,
  loginHero: 1440 / 972,
  tile: 660 / 704,
} as const;
