import { ScrollView, StyleSheet, View } from 'react-native';

import {
  AppRefreshControl,
  Button,
  MediaImage,
  Text,
  type PullRefreshHandler,
} from '@/components/ui';
import { useSafeBottomPadding } from '@/hooks/use-safe-bottom-padding';
import { layout, radii } from '@/theme';

import { useEventEnquiry } from '../hooks/use-event-enquiry';
import type { EventItem } from '../types';
import { formatItemPricing } from '../utils/format';
import { EventShareRow } from './event-share-row';

const HERO_ASPECT_RATIO = 306 / 180;

type EventItemDetailsProps = {
  item: EventItem;
  onRefresh: PullRefreshHandler;
};

export function EventItemDetails({ item, onRefresh }: EventItemDetailsProps) {
  const bottomPadding = useSafeBottomPadding();
  const { sendEnquiry, isSending } = useEventEnquiry();

  return (
    <ScrollView
      contentContainerStyle={{ paddingBottom: bottomPadding }}
      refreshControl={<AppRefreshControl onRefresh={onRefresh} />}
    >
      <MediaImage
        uri={item.imageUrl}
        placeholderLabel="hero photo"
        placeholderLabelSize={10}
        stripeWidth={9}
        accessibilityLabel={item.name}
        style={styles.hero}
      />
      <View style={styles.content}>
        <Text size={20} weight="bold" accessibilityRole="header">
          {item.name}
        </Text>
        <Text size={12} weight="bold" color="primary" style={styles.pricing}>
          {formatItemPricing(item)}
        </Text>
        <Text size={13} color="textHeading" lineHeight={21} style={styles.description}>
          {item.description}
        </Text>
        <EventShareRow title={item.name} url={item.shareUrl} />
        <Button
          label="Enquire now"
          shape="rounded"
          fullWidth
          labelSize={16}
          loading={isSending}
          accessibilityHint="Sends your enquiry to our events team"
          onPress={() => sendEnquiry(item.id)}
          style={styles.enquireButton}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: {
    width: '100%',
    aspectRatio: HERO_ASPECT_RATIO,
  },
  content: {
    padding: layout.screenPadding,
  },
  pricing: {
    marginTop: 4,
  },
  description: {
    marginTop: 12,
  },
  enquireButton: {
    marginTop: 18,
    paddingVertical: 14,
    borderRadius: radii.lg,
  },
});
