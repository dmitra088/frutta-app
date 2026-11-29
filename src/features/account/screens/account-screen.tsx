import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AppHeader, AppRefreshControl, Button, Screen } from '@/components/ui';
import { layout, spacing } from '@/theme';

import { useProfile } from '../api/profile-queries';
import { AccountMenuRow } from '../components/account-menu-row';
import { LogoutDialog } from '../components/logout-dialog';
import { PolicyLinks } from '../components/policy-links';
import { ProfileSummaryCard } from '../components/profile-summary-card';
import { accountMenuLinks } from '../constants';
import { useOpenAccountLink } from '../hooks/use-open-account-link';

const logoutHitSlop = {
  top: 0,
  bottom: spacing.xs,
  left: spacing.xs,
  right: spacing.xs,
};

export function AccountScreen() {
  const openLink = useOpenAccountLink();
  const { data: profile, isError, isRefetching, refetch } = useProfile();
  const [isLogoutVisible, setLogoutVisible] = useState(false);

  return (
    <Screen>
      <AppHeader title="Account" showBack={false} />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<AppRefreshControl onRefresh={refetch} />}
      >
        <ProfileSummaryCard
          profile={profile}
          isError={isError}
          retrying={isRefetching}
          onRetry={() => refetch()}
        />
        <View style={styles.menu}>
          {accountMenuLinks.map((link) => (
            <AccountMenuRow key={link.id} label={link.label} onPress={() => openLink(link)} />
          ))}
        </View>
        <PolicyLinks />
        <Button
          label="LogOut"
          accessibilityLabel="Log out"
          variant="danger"
          labelSize={15}
          hitSlop={logoutHitSlop}
          onPress={() => setLogoutVisible(true)}
          style={styles.logout}
        />
      </ScrollView>
      <LogoutDialog visible={isLogoutVisible} onClose={() => setLogoutVisible(false)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: layout.screenPadding,
  },
  menu: {
    marginTop: 18,
    gap: 14,
  },
  logout: {
    alignSelf: 'flex-start',
    marginTop: 16,
    paddingVertical: 12,
    paddingHorizontal: 26,
  },
});
