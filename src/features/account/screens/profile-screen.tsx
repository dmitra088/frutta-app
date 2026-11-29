import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { AppHeader, AppRefreshControl, Button, QueryFallback, Screen } from '@/components/ui';
import { contentPageHref } from '@/features/content';
import { useSafeBottomPadding } from '@/hooks/use-safe-bottom-padding';
import { layout } from '@/theme';

import { useProfile } from '../api/profile-queries';
import { ProfileFields } from '../components/profile-fields';
import { ProfileHero } from '../components/profile-hero';

export function ProfileScreen() {
  const router = useRouter();
  const bottomPadding = useSafeBottomPadding();
  const profileQuery = useProfile();
  const profile = profileQuery.data;

  if (!profile) {
    return (
      <Screen>
        <AppHeader title="My Profile" />
        <QueryFallback queries={[profileQuery]} notFoundTitle="Profile not found" />
      </Screen>
    );
  }

  return (
    <Screen>
      <AppHeader title="My Profile" />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: bottomPadding }]}
        refreshControl={<AppRefreshControl onRefresh={profileQuery.refetch} />}
      >
        <ProfileHero profile={profile} />
        <ProfileFields profile={profile} />
        <Button
          label="View Agreement"
          variant="dashed"
          icon="file"
          iconSize={17}
          fullWidth
          labelSize={14}
          onPress={() => router.push(contentPageHref('membership-agreement'))}
          style={styles.agreement}
        />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 20,
    paddingHorizontal: layout.screenPadding,
  },
  agreement: {
    marginTop: 20,
    paddingVertical: 13,
    paddingHorizontal: 13,
  },
});
