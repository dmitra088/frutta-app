import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Icon, MediaImage, PressableOpacity, Text } from '@/components/ui';
import { openPhoneDialer } from '@/lib/phone';
import { colors, getHitSlop, radii } from '@/theme';

import type { DeliveryPartner } from '../types';

const CALL_ICON_SIZE = 18;

type DeliveryPartnerCardProps = {
  partner: DeliveryPartner;
  style?: StyleProp<ViewStyle>;
};

export function DeliveryPartnerCard({ partner, style }: DeliveryPartnerCardProps) {
  return (
    <View style={[styles.card, style]}>
      <MediaImage uri={partner.avatarUrl} stripeWidth={5} style={styles.avatar} />
      <Text size={13} style={styles.intro}>
        {"Hi, I'm "}
        <Text size={13} weight="bold">
          {partner.name}
        </Text>
        {'\n'}
        <Text size={11} color="textMuted">
          {partner.role}
        </Text>
      </Text>
      <PressableOpacity
        accessibilityRole="button"
        accessibilityLabel={`Call ${partner.name}`}
        hitSlop={getHitSlop(CALL_ICON_SIZE)}
        onPress={() => openPhoneDialer(partner.phone)}
        style={styles.callButton}
      >
        <Icon name="phone" size={CALL_ICON_SIZE} color="primary" />
        <Text size={13} weight="bold">
          Call
        </Text>
      </PressableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    borderRadius: radii.lg,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radii.pill,
  },
  intro: {
    flexShrink: 1,
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginLeft: 'auto',
  },
});
