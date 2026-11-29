import { StyleSheet, View } from 'react-native';

import { PressableOpacity, Text } from '@/components/ui';
import { toast } from '@/lib/toast';
import { colors, getHitSlop, layout, radii } from '@/theme';

import { shareToChannel, type ShareChannel } from '../utils/share';

type ShareTarget = {
  channel: ShareChannel;
  glyph: string;
  accessibilityLabel: string;
};

const SHARE_BUTTON_SIZE = 34;

const SHARE_UNAVAILABLE_MESSAGE = 'Sharing is not available right now.';

const shareTargets: readonly ShareTarget[] = [
  { channel: 'facebook', glyph: 'f', accessibilityLabel: 'Share on Facebook' },
  { channel: 'linkedin', glyph: 'in', accessibilityLabel: 'Share on LinkedIn' },
  { channel: 'whatsapp', glyph: 'wa', accessibilityLabel: 'Share on WhatsApp' },
];

const shareButtonHitSlop = {
  top: layout.hitSlop,
  bottom: layout.hitSlop,
  left: getHitSlop(SHARE_BUTTON_SIZE),
  right: getHitSlop(SHARE_BUTTON_SIZE),
};

type EventShareRowProps = {
  title: string;
  url: string;
};

export function EventShareRow({ title, url }: EventShareRowProps) {
  const share = (channel: ShareChannel) => {
    shareToChannel(channel, { title, url }).catch(() => {
      toast.error(SHARE_UNAVAILABLE_MESSAGE);
    });
  };

  return (
    <View style={styles.row}>
      {shareTargets.map((target) => (
        <PressableOpacity
          key={target.channel}
          accessibilityRole="button"
          accessibilityLabel={target.accessibilityLabel}
          hitSlop={shareButtonHitSlop}
          onPress={() => share(target.channel)}
          style={styles.button}
        >
          <Text size={12} weight="bold" color="textMuted">
            {target.glyph}
          </Text>
        </PressableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  button: {
    width: SHARE_BUTTON_SIZE,
    height: SHARE_BUTTON_SIZE,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
