import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/ui';
import { APP_NAME, APP_TAGLINE } from '@/constants/app';
import { images } from '@/constants/images';
import { colors, radii, shadows } from '@/theme';

const AUTO_DISMISS_MS = 1800;

export type BrandSplashProps = {
  onFinish: () => void;
};

export function BrandSplash({ onFinish }: BrandSplashProps) {
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const timer = setTimeout(onFinish, AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <Animated.View exiting={FadeOut.duration(320)} accessibilityViewIsModal style={styles.overlay}>
      <StatusBar style="light" />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${APP_NAME}. ${APP_TAGLINE}`}
        accessibilityHint="Continues to the app"
        onPress={onFinish}
        style={styles.content}
      >
        <Animated.View entering={FadeIn.duration(400)} style={styles.brand}>
          <View style={styles.logoCircle}>
            <Image source={images.logo} contentFit="contain" style={styles.logo} />
          </View>
          <Text mono size={13} color="onPrimaryStrong" uppercase letterSpacing={2.6} align="center">
            {APP_TAGLINE}
          </Text>
        </Animated.View>
        <Text size={12} color="onPrimarySoft" style={[styles.hint, { bottom: insets.bottom + 34 }]}>
          tap to continue
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.primary,
    zIndex: 100,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    alignItems: 'center',
    gap: 20,
  },
  logoCircle: {
    width: 170,
    height: 170,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: shadows.logo,
  },
  logo: {
    width: 150,
    height: 150,
  },
  hint: {
    position: 'absolute',
  },
});
