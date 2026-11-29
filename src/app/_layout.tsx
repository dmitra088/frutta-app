import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import { BrandSplash } from '@/components/app/brand-splash';
import { ToastHost } from '@/components/ui';
import { selectIsAuthenticated, useSessionStore } from '@/features/auth';
import { useBrandSplashStore } from '@/lib/brand-splash';
import { AppProviders } from '@/providers/app-providers';
import { colors, fontAssets } from '@/theme';

export { AppErrorScreen as ErrorBoundary } from '@/components/app/app-error-screen';

SplashScreen.preventAutoHideAsync();
SplashScreen.setOptions({ fade: true, duration: 250 });

function RootNavigator() {
  const isAuthenticated = useSessionStore(selectIsAuthenticated);
  const hasCompletedOnboarding = useSessionStore((state) => state.hasCompletedOnboarding);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.surface },
      }}
    >
      <Stack.Protected
        guard={isAuthenticated}
        redirectTo={hasCompletedOnboarding ? '/login' : '/onboarding'}
      >
        <Stack.Screen name="(app)" />
      </Stack.Protected>
      <Stack.Protected guard={!isAuthenticated} redirectTo="/">
        <Stack.Protected guard={!hasCompletedOnboarding} redirectTo="/login">
          <Stack.Screen name="onboarding" />
        </Stack.Protected>
        <Stack.Screen name="login" options={{ animation: 'fade' }} />
      </Stack.Protected>
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(fontAssets);
  const hasHydrated = useSessionStore((state) => state.hasHydrated);
  const isBrandSplashVisible = useBrandSplashStore((state) => state.isVisible);
  const hideBrandSplash = useBrandSplashStore((state) => state.hide);
  const isReady = (fontsLoaded || Boolean(fontError)) && hasHydrated;

  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync();
    }
  }, [isReady]);

  if (!isReady) {
    return null;
  }

  return (
    <AppProviders>
      <StatusBar style="dark" />
      <View
        style={styles.navigator}
        accessibilityElementsHidden={isBrandSplashVisible}
        importantForAccessibility={isBrandSplashVisible ? 'no-hide-descendants' : 'auto'}
      >
        <RootNavigator />
      </View>
      {isBrandSplashVisible ? <BrandSplash onFinish={hideBrandSplash} /> : null}
      <ToastHost />
    </AppProviders>
  );
}

const styles = StyleSheet.create({
  navigator: {
    flex: 1,
  },
});
