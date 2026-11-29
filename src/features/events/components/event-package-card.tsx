import { StyleSheet, View } from 'react-native';

import { MediaImage, PressableOpacity, Text } from '@/components/ui';
import { colors, radii, shadows } from '@/theme';

import type { EventPackage } from '../types';

type EventPackageCardProps = {
  eventPackage: EventPackage;
  onPress: () => void;
};

export function EventPackageCard({ eventPackage, onPress }: EventPackageCardProps) {
  return (
    <PressableOpacity
      accessibilityRole="button"
      accessibilityLabel={`${eventPackage.name}, ${eventPackage.caption}`}
      onPress={onPress}
      style={styles.card}
    >
      <MediaImage
        uri={eventPackage.imageUrl}
        placeholderLabel="event photo"
        stripeWidth={7}
        style={styles.image}
      />
      <View style={styles.body}>
        <Text size={13} weight="bold">
          {eventPackage.name}
        </Text>
        <Text size={11} color="textMuted" style={styles.caption}>
          {eventPackage.caption}
        </Text>
      </View>
    </PressableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexGrow: 1,
    borderWidth: 1,
    borderColor: colors.borderFaint,
    borderRadius: radii.xxl,
    overflow: 'hidden',
    backgroundColor: colors.surface,
    boxShadow: shadows.tile,
  },
  image: {
    width: '100%',
    height: 104,
  },
  body: {
    padding: 10,
  },
  caption: {
    marginTop: 2,
  },
});
