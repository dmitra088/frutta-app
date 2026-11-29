import { useNavigation } from 'expo-router';
import { DrawerActions } from 'expo-router/react-navigation';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, PressableOpacity, Text } from '@/components/ui';
import { useProfile } from '@/features/account';
import { colors, getHitSlop, layout, shadows } from '@/theme';

import { NotificationBellButton } from './notification-bell-button';

const MENU_ICON_SIZE = 25;

export function HomeHeader() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { data: profile } = useProfile();
  const fullName = profile?.fullName;

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <View
        accessible
        accessibilityRole="header"
        accessibilityLabel={fullName ? `Welcome, ${fullName}` : 'Welcome'}
        style={styles.greeting}
      >
        <Text size={11} weight="bold">
          Welcome
        </Text>
        <Text size={15} weight="bold" numberOfLines={1} style={styles.name}>
          {fullName ?? ' '}
        </Text>
      </View>
      <View style={styles.actions}>
        <NotificationBellButton />
        <PressableOpacity
          accessibilityRole="button"
          accessibilityLabel="Open account menu"
          hitSlop={getHitSlop(MENU_ICON_SIZE)}
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        >
          <Icon name="menu" size={MENU_ICON_SIZE} color="text" />
        </PressableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    paddingHorizontal: layout.screenPadding,
    paddingBottom: 12,
    backgroundColor: colors.surface,
    boxShadow: shadows.header,
    zIndex: 1,
  },
  greeting: {
    flexShrink: 1,
  },
  name: {
    marginTop: 1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
});
