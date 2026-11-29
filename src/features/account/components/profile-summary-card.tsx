import { StyleSheet } from 'react-native';

import { colors, radii } from '@/theme';

import { ProfileIdentity, type ProfileIdentityProps } from './profile-identity';

type ProfileSummaryCardProps = Omit<ProfileIdentityProps, 'tone' | 'style'>;

export function ProfileSummaryCard(props: ProfileSummaryCardProps) {
  return <ProfileIdentity {...props} tone="default" style={styles.card} />;
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    borderRadius: radii.sm,
    paddingVertical: 16,
    paddingHorizontal: 12,
  },
});
