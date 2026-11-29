import type { DrawerContentComponentProps } from 'expo-router/drawer';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Text } from '@/components/ui';
import { colors, radii, spacing } from '@/theme';

import { useProfile } from '../api/profile-queries';
import { drawerMenuLinks } from '../constants';
import { useOpenAccountLink } from '../hooks/use-open-account-link';
import type { AccountLink } from '../types';
import { DrawerMenuItem } from './drawer-menu-item';
import { LogoutDialog } from './logout-dialog';
import { ProfileIdentity } from './profile-identity';

export function AccountDrawerContent({ navigation }: DrawerContentComponentProps) {
  const insets = useSafeAreaInsets();
  const openLink = useOpenAccountLink();
  const { data: profile, isError, isRefetching, refetch } = useProfile();
  const [isLogoutVisible, setLogoutVisible] = useState(false);

  const handleLinkPress = (link: AccountLink) => {
    navigation.closeDrawer();
    openLink(link);
  };

  const handleLogoutPress = () => {
    navigation.closeDrawer();
    setLogoutVisible(true);
  };

  return (
    <View style={styles.panel}>
      <ScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 },
        ]}
      >
        <Text size={18} weight="bold" color="onPrimary" align="right" accessibilityRole="header">
          Account
        </Text>
        <ProfileIdentity
          tone="inverse"
          profile={profile}
          isError={isError}
          retrying={isRefetching}
          onRetry={() => refetch()}
          style={styles.identity}
        />
        <View style={styles.menu}>
          {drawerMenuLinks.map((link) => (
            <DrawerMenuItem
              key={link.id}
              label={link.label}
              onPress={() => handleLinkPress(link)}
            />
          ))}
        </View>
        <Button
          label="Log Out"
          variant="inverse"
          fullWidth
          labelSize={14}
          hitSlop={spacing.xs}
          onPress={handleLogoutPress}
          style={styles.logout}
        />
      </ScrollView>
      <LogoutDialog visible={isLogoutVisible} onClose={() => setLogoutVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    flex: 1,
    backgroundColor: colors.primary,
    borderTopLeftRadius: 100,
    borderBottomLeftRadius: radii.xxxl,
    overflow: 'hidden',
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 16,
  },
  identity: {
    marginTop: 14,
  },
  menu: {
    marginTop: 22,
    gap: 4,
  },
  logout: {
    marginTop: 'auto',
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
});
