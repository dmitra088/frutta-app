import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, getHitSlop, layout, shadows, type ColorName } from '@/theme';

import { Icon } from './icon';
import { PressableOpacity } from './pressable-opacity';
import { Text } from './text';

export type AppHeaderProps = {
  title: string;
  showBack?: boolean;
  onBackPress?: () => void;
  right?: ReactNode;
  variant?: 'elevated' | 'plain';
};

type BackButtonProps = {
  color: ColorName;
  onPress: () => void;
};

const BACK_ICON_SIZE = 22;

function BackButton({ color, onPress }: BackButtonProps) {
  return (
    <PressableOpacity
      accessibilityRole="button"
      accessibilityLabel="Go back"
      hitSlop={getHitSlop(BACK_ICON_SIZE)}
      onPress={onPress}
      style={styles.backButton}
    >
      <Icon name="chevron-left" size={BACK_ICON_SIZE} color={color} />
    </PressableOpacity>
  );
}

export function AppHeader({
  title,
  showBack = true,
  onBackPress,
  right,
  variant = 'elevated',
}: AppHeaderProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const handleBack =
    onBackPress ??
    (() => {
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/');
      }
    });

  if (variant === 'plain') {
    return (
      <View style={[styles.plain, { paddingTop: insets.top + 14 }]}>
        {showBack ? <BackButton color="text" onPress={handleBack} /> : <View style={styles.slot} />}
        <Text size={18} weight="bold" accessibilityRole="header" numberOfLines={1}>
          {title}
        </Text>
        <View style={styles.slot}>{right}</View>
      </View>
    );
  }

  return (
    <View style={[styles.elevated, { paddingTop: insets.top + 13 }]}>
      {showBack ? <BackButton color="textHeading" onPress={handleBack} /> : null}
      <Text
        size={18}
        weight="bold"
        color="textHeading"
        accessibilityRole="header"
        numberOfLines={1}
        style={styles.title}
      >
        {title}
      </Text>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  elevated: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: layout.screenPadding,
    paddingBottom: 13,
    backgroundColor: colors.surface,
    boxShadow: shadows.header,
    zIndex: 1,
  },
  plain: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: layout.screenPadding,
    paddingBottom: 14,
    backgroundColor: colors.surface,
  },
  title: {
    flex: 1,
  },
  backButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  slot: {
    minWidth: 22,
    alignItems: 'flex-end',
  },
});
