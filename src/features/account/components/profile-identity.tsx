import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Avatar, PressableOpacity, Text } from '@/components/ui';
import { colors, layout, radii, type ColorName } from '@/theme';

import type { UserProfile } from '../types';

export type ProfileIdentityTone = 'default' | 'inverse';

export type ProfileIdentityProps = {
  profile: UserProfile | undefined;
  isError: boolean;
  retrying: boolean;
  onRetry: () => void;
  tone?: ProfileIdentityTone;
  style?: StyleProp<ViewStyle>;
};

type IdentityPalette = {
  avatar: ColorName;
  name: ColorName;
  email: ColorName;
  muted: ColorName;
  action: ColorName;
};

const palettes: Record<ProfileIdentityTone, IdentityPalette> = {
  default: {
    avatar: 'surfaceMuted',
    name: 'text',
    email: 'text',
    muted: 'textMuted',
    action: 'primary',
  },
  inverse: {
    avatar: 'surface',
    name: 'onPrimary',
    email: 'onPrimaryMuted',
    muted: 'onPrimaryMuted',
    action: 'onPrimary',
  },
};

const LOAD_ERROR_MESSAGE = "Couldn't load your profile";

const retryHitSlop = {
  top: 15,
  bottom: 15,
  left: layout.hitSlop,
  right: layout.hitSlop,
};

type IdentityFallbackProps = Pick<ProfileIdentityProps, 'isError' | 'retrying' | 'onRetry'> & {
  tone: ProfileIdentityTone;
};

function IdentityFallback({ tone, isError, retrying, onRetry }: IdentityFallbackProps) {
  const palette = palettes[tone];

  if (!isError) {
    return (
      <View accessible accessibilityLabel="Loading profile" style={styles.skeleton}>
        <View style={[styles.skeletonName, skeletonTones[tone]]} />
        <View style={[styles.skeletonEmail, skeletonTones[tone]]} />
      </View>
    );
  }

  return (
    <View>
      <Text size={13} color={palette.muted}>
        {LOAD_ERROR_MESSAGE}
      </Text>
      <PressableOpacity
        accessibilityRole="button"
        accessibilityState={{ disabled: retrying, busy: retrying }}
        disabled={retrying}
        hitSlop={retryHitSlop}
        onPress={onRetry}
        style={styles.retry}
      >
        <Text size={12.5} weight="bold" color={palette.action}>
          {retrying ? 'Retrying…' : 'Try again'}
        </Text>
      </PressableOpacity>
    </View>
  );
}

export function ProfileIdentity({
  profile,
  isError,
  retrying,
  onRetry,
  tone = 'default',
  style,
}: ProfileIdentityProps) {
  const palette = palettes[tone];

  return (
    <View style={[styles.row, style]}>
      <Avatar uri={profile?.avatarUrl} size={56} backgroundColor={palette.avatar} />
      <View style={styles.details}>
        {profile ? (
          <>
            <Text size={16} weight="medium" color={palette.name} numberOfLines={1}>
              {profile.fullName}
            </Text>
            <Text size={11} color={palette.email} numberOfLines={1} style={emailTones[tone]}>
              {profile.email}
            </Text>
          </>
        ) : (
          <IdentityFallback tone={tone} isError={isError} retrying={retrying} onRetry={onRetry} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  details: {
    flex: 1,
  },
  skeleton: {
    gap: 8,
  },
  skeletonName: {
    width: '55%',
    height: 14,
    borderRadius: radii.pill,
  },
  skeletonEmail: {
    width: '80%',
    height: 10,
    borderRadius: radii.pill,
  },
  retry: {
    alignSelf: 'flex-start',
    marginTop: 4,
  },
});

const skeletonTones = StyleSheet.create({
  default: {
    backgroundColor: colors.surfaceMuted,
  },
  inverse: {
    backgroundColor: colors.onPrimaryPressed,
  },
});

const emailTones = StyleSheet.create({
  default: {
    marginTop: 2,
  },
  inverse: {
    marginTop: 0,
  },
});
