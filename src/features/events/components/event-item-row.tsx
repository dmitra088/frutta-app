import { StyleSheet, View } from 'react-native';

import { MediaImage, PressableOpacity, Text } from '@/components/ui';
import { colors, radii } from '@/theme';

import type { EventItem } from '../types';

type EventItemRowProps = {
  item: EventItem;
  onPress: () => void;
};

export function EventItemRow({ item, onPress }: EventItemRowProps) {
  return (
    <PressableOpacity
      accessibilityRole="button"
      accessibilityLabel={`${item.name}, ${item.summary}`}
      onPress={onPress}
      style={styles.row}
    >
      <MediaImage uri={item.imageUrl} stripeWidth={7} style={styles.image} />
      <View style={styles.details}>
        <Text size={16} weight="bold">
          {item.name}
        </Text>
        <Text size={12.5} color="textMuted" style={styles.summary}>
          {item.summary}
        </Text>
      </View>
    </PressableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 13,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.hairline,
  },
  image: {
    width: 88,
    height: 88,
    borderRadius: radii.xxl,
  },
  details: {
    flex: 1,
  },
  summary: {
    marginTop: 3,
  },
});
