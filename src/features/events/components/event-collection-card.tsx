import { StyleSheet, View } from 'react-native';

import { MediaImage, PressableOpacity, Text } from '@/components/ui';
import { colors, radii, shadows } from '@/theme';

import type { EventCollection } from '../types';

const IMAGE_ASPECT_RATIO = 274 / 126;

type EventCollectionCardProps = {
  collection: EventCollection;
  onPress: () => void;
};

export function EventCollectionCard({ collection, onPress }: EventCollectionCardProps) {
  return (
    <PressableOpacity
      accessibilityRole="button"
      accessibilityLabel={`${collection.title}, ${collection.subtitle}`}
      accessibilityHint="Shows all packages for this occasion"
      onPress={onPress}
      style={styles.card}
    >
      <MediaImage
        uri={collection.imageUrl}
        placeholderLabel="event photo"
        placeholderLabelSize={9}
        stripeWidth={8}
        style={styles.image}
      />
      <View style={styles.body}>
        <Text size={16} weight="bold">
          {collection.title}
        </Text>
        <Text size={12} color="textMuted" style={styles.subtitle}>
          {collection.subtitle}
        </Text>
      </View>
    </PressableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
    borderRadius: radii.xxl,
    overflow: 'hidden',
    backgroundColor: colors.surface,
    boxShadow: shadows.card,
  },
  image: {
    width: '100%',
    aspectRatio: IMAGE_ASPECT_RATIO,
  },
  body: {
    paddingVertical: 11,
    paddingHorizontal: 14,
  },
  subtitle: {
    marginTop: 2,
  },
});
