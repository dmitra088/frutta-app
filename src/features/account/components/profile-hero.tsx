import { StyleSheet, View } from 'react-native';

import { Avatar, Text } from '@/components/ui';
import { formatYear } from '@/lib/format/date';

import type { UserProfile } from '../types';

type ProfileHeroProps = {
  profile: UserProfile;
};

export function ProfileHero({ profile }: ProfileHeroProps) {
  const memberSinceYear = formatYear(profile.memberSince);

  return (
    <View style={styles.container}>
      <Avatar uri={profile.avatarUrl} size={78} />
      <Text size={18} weight="bold" align="center" style={styles.name}>
        {profile.fullName}
      </Text>
      {memberSinceYear ? (
        <Text size={12} color="textMuted" align="center" style={styles.memberSince}>
          {`Member since ${memberSinceYear}`}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  name: {
    marginTop: 10,
  },
  memberSince: {
    marginTop: 2,
  },
});
