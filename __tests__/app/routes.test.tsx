import { renderRouter, screen } from 'expo-router/testing-library';

import { useSessionStore } from '@/features/auth';
import { useBrandSplashStore } from '@/lib/brand-splash';
import { queryClient } from '@/lib/query/query-client';

const routes = [
  { url: '/', heading: 'Welcome, Arun Kumar' },
  { url: '/products', heading: 'Product & Service' },
  { url: '/events', heading: 'Events' },
  { url: '/orders', heading: 'Order History' },
  { url: '/account', heading: 'Account' },
  { url: '/product-of-the-day', heading: 'Product of the day' },
  { url: '/weekly-menu', heading: 'Weekly menu' },
  { url: '/event-type/birthday', heading: 'Birthday · See All' },
  { url: '/event-package/classic-combo', heading: 'Classic Combo' },
  { url: '/event-item/party-snack-box', heading: 'Party Snack Box' },
  { url: '/order-status', heading: 'Order Status' },
  { url: '/order/FR2043', heading: 'Order Details' },
  { url: '/invoice', heading: 'Invoice' },
  { url: '/profile', heading: 'My Profile' },
  { url: '/notifications', heading: 'Notification' },
  { url: '/feedback', heading: 'FeedBack' },
  { url: '/page/about-us', heading: 'About Us' },
  { url: '/no-service', heading: 'No service in your area yet' },
];

let consoleError: jest.SpyInstance;

beforeEach(() => {
  consoleError = jest.spyOn(console, 'error');
  useBrandSplashStore.setState({ isVisible: false });
  useSessionStore.setState({
    accessToken: 'test-token',
    userId: 'user-arun',
    hasCompletedOnboarding: true,
    hasHydrated: true,
  });
});

afterEach(() => {
  queryClient.clear();
  consoleError.mockRestore();
});

describe('signed-in routes', () => {
  it.each(routes)('renders $url', async ({ url, heading }) => {
    await renderRouter('./src/app', { initialUrl: url });

    const [title] = await screen.findAllByRole('header', { name: heading });
    expect(title).toBeOnTheScreen();
    expect(screen).toHavePathname(url);
    expect(consoleError).not.toHaveBeenCalled();
  });
});
