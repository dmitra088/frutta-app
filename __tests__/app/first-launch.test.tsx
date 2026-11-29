import { userEvent } from '@testing-library/react-native';
import { renderRouter, screen } from 'expo-router/testing-library';

import { useSessionStore } from '@/features/auth';
import { useBrandSplashStore } from '@/lib/brand-splash';
import { queryClient } from '@/lib/query/query-client';

beforeEach(() => {
  useBrandSplashStore.setState({ isVisible: false });
  useSessionStore.setState({
    accessToken: null,
    userId: null,
    hasCompletedOnboarding: false,
    hasHydrated: true,
  });
});

afterEach(() => {
  queryClient.clear();
});

describe('first launch', () => {
  it('takes a new user from onboarding through login to the home screen', async () => {
    const user = userEvent.setup();
    await renderRouter('./src/app', { initialUrl: '/' });

    await user.press(await screen.findByRole('button', { name: 'Skip onboarding' }));

    expect(await screen.findByRole('button', { name: 'Login' })).toBeOnTheScreen();
    expect(screen).toHavePathname('/login');

    await user.press(screen.getByRole('button', { name: 'Login' }));

    expect(await screen.findByText('Enter your username')).toBeOnTheScreen();
    expect(screen.getByText('Enter your password')).toBeOnTheScreen();

    await user.type(screen.getByPlaceholderText('Enter your username'), 'arun.kumar');
    await user.type(screen.getByPlaceholderText('Enter your password'), 'secret123');
    await user.press(screen.getByRole('button', { name: 'Login' }));

    expect(await screen.findByLabelText('Welcome, Arun Kumar')).toBeOnTheScreen();
    expect(screen).toHavePathname('/');
  });
});
