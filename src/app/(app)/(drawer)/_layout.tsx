import { Drawer } from 'expo-router/drawer';

import { AccountDrawerContent } from '@/features/account';
import { colors } from '@/theme';

export default function DrawerLayout() {
  return (
    <Drawer
      drawerContent={(props) => <AccountDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerPosition: 'right',
        drawerType: 'front',
        swipeEnabled: false,
        overlayColor: colors.overlay,
        overlayAccessibilityLabel: 'Close account menu',
        drawerStyle: {
          width: '74%',
          backgroundColor: colors.transparent,
        },
      }}
    >
      <Drawer.Screen name="(tabs)" />
    </Drawer>
  );
}
