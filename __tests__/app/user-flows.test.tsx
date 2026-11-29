import { userEvent, within } from '@testing-library/react-native';
import { renderRouter, screen } from 'expo-router/testing-library';

import { useSessionStore } from '@/features/auth';
import { useCartStore } from '@/features/catalog';
import { useBrandSplashStore } from '@/lib/brand-splash';
import { queryClient } from '@/lib/query/query-client';

let consoleError: jest.SpyInstance;

function getDialog(title: string) {
  let node = screen.getByRole('header', { name: title }).parent;
  while (node && !node.props.accessibilityViewIsModal) {
    node = node.parent;
  }
  if (!node) {
    throw new Error(`Dialog "${title}" is not open`);
  }
  return within(node);
}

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
  consoleError.mockRestore();
  useCartStore.getState().clear();
  queryClient.clear();
});

describe('user flows', () => {
  it('orders a daily special and opens its status', async () => {
    const user = userEvent.setup();
    await renderRouter('./src/app', { initialUrl: '/product-of-the-day' });

    await user.press(await screen.findByRole('button', { name: 'Add Double Burger' }));
    await user.press(screen.getByRole('button', { name: 'Increase Double Burger' }));
    expect(screen.getByLabelText(/^2 items in cart/)).toBeOnTheScreen();

    await user.press(screen.getByRole('button', { name: 'Place order' }));
    await user.press(getDialog('Place order?').getByRole('button', { name: 'Place order' }));

    expect(await screen.findByText(/^Order #\w+ placed$/)).toBeOnTheScreen();
    const [title] = await screen.findAllByRole('header', { name: 'Order Status' });
    expect(title).toBeOnTheScreen();
    expect(screen).toHavePathname('/order-status');
    expect(useCartStore.getState().lines).toEqual({});
    expect(consoleError).not.toHaveBeenCalled();
  });

  it('signs out from the account tab and clears the session', async () => {
    const user = userEvent.setup();
    useCartStore.getState().add({ itemId: 'double-burger', name: 'Double Burger', unitPrice: 8 });
    await renderRouter('./src/app', { initialUrl: '/account' });

    await user.press(await screen.findByRole('button', { name: 'Log out' }));
    await user.press(getDialog('Log out?').getByRole('button', { name: 'Log out' }));

    expect(await screen.findByRole('header', { name: 'Login' })).toBeOnTheScreen();
    expect(screen).toHavePathname('/login');
    expect(useSessionStore.getState().accessToken).toBeNull();
    expect(useCartStore.getState().lines).toEqual({});
    expect(queryClient.getQueryCache().getAll()).toHaveLength(0);
    expect(consoleError).not.toHaveBeenCalled();
  });

  it('opens My Profile from the account drawer', async () => {
    const user = userEvent.setup();
    await renderRouter('./src/app', { initialUrl: '/' });

    await user.press(await screen.findByRole('button', { name: 'Open account menu' }));
    await user.press(screen.getByRole('button', { name: 'My Profile' }));

    expect(await screen.findByLabelText('Email: arun.kumar@email.com')).toBeOnTheScreen();
    expect(screen).toHavePathname('/profile');
    expect(consoleError).not.toHaveBeenCalled();
  });

  it('opens an invoice from order history', async () => {
    const user = userEvent.setup();
    await renderRouter('./src/app', { initialUrl: '/orders' });

    await user.press(await screen.findByRole('button', { name: /^Order FR2043,/ }));
    expect(screen).toHavePathname('/order/FR2043');

    await user.press(await screen.findByRole('button', { name: 'View invoice' }));
    expect(await screen.findByLabelText('Total, $27.30')).toBeOnTheScreen();
    expect(screen).toHavePathname('/invoice');
    expect(screen).toHaveSearchParams({ orderId: 'FR2043' });
    expect(consoleError).not.toHaveBeenCalled();
  });

  it('submits feedback and returns home', async () => {
    const user = userEvent.setup();
    await renderRouter('./src/app', { initialUrl: '/' });

    await user.press(await screen.findByRole('button', { name: 'Feedback' }));
    await user.press(await screen.findByRole('button', { name: 'Rate 4 out of 5' }));
    await user.press(screen.getByRole('checkbox', { name: 'Packaging' }));
    expect(screen.getByRole('checkbox', { name: 'Packaging' })).toBeChecked();

    await user.press(screen.getByRole('button', { name: 'Submit' }));
    await user.press(getDialog('Submit feedback?').getByRole('button', { name: 'Submit' }));

    expect(await screen.findByText('Thanks for your feedback!')).toBeOnTheScreen();
    expect(screen).toHavePathname('/');
    expect(consoleError).not.toHaveBeenCalled();
  });

  it('opens the privacy policy from the account tab', async () => {
    const user = userEvent.setup();
    await renderRouter('./src/app', { initialUrl: '/account' });

    await user.press(await screen.findByRole('link', { name: 'Privacy Policy' }));

    expect(
      await screen.findByLabelText('Secure page, frutta.app/privacy-policy'),
    ).toBeOnTheScreen();
    expect(screen).toHavePathname('/page/privacy-policy');
    expect(consoleError).not.toHaveBeenCalled();
  });
});
