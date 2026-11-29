import { useEffect } from 'react';
import { AccessibilityInfo, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useToastStore, type ToastTone } from '@/lib/toast';
import { colors, radii, shadows } from '@/theme';

import { Text } from './text';

const TOAST_DURATION_MS = 2800;

const toneBackgrounds: Record<ToastTone, string> = {
  success: colors.primary,
  error: colors.danger,
  info: colors.toast,
};

export function ToastHost() {
  const current = useToastStore((state) => state.current);
  const dismiss = useToastStore((state) => state.dismiss);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (!current) {
      return;
    }
    AccessibilityInfo.announceForAccessibility(current.message);
    const timer = setTimeout(() => dismiss(current.id), TOAST_DURATION_MS);
    return () => clearTimeout(timer);
  }, [current, dismiss]);

  return (
    <View style={[styles.host, { top: insets.top + 8 }]}>
      {current ? (
        <Animated.View
          key={current.id}
          entering={FadeInUp.duration(220)}
          exiting={FadeOutUp.duration(180)}
          style={[styles.toast, { backgroundColor: toneBackgrounds[current.tone] }]}
        >
          <Pressable
            accessibilityRole="alert"
            accessibilityHint="Dismisses the message"
            onPress={() => dismiss(current.id)}
            style={styles.pressable}
          >
            <Text size={13} weight="medium" color="onPrimary" align="center" lineHeight={18}>
              {current.message}
            </Text>
          </Pressable>
        </Animated.View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  host: {
    position: 'absolute',
    left: 16,
    right: 16,
    alignItems: 'center',
    pointerEvents: 'box-none',
  },
  toast: {
    maxWidth: 420,
    borderRadius: radii.md,
    boxShadow: shadows.overlay,
  },
  pressable: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
});
