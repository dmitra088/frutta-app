import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Text } from '@/components/ui';
import { openPhoneDialer } from '@/lib/phone';
import { colors, radii } from '@/theme';

import { openEmailComposer } from '../utils/open-email-composer';

type ContactCardProps = {
  email: string;
  phone: string;
  style?: StyleProp<ViewStyle>;
};

export function ContactCard({ email, phone, style }: ContactCardProps) {
  return (
    <View style={[styles.card, style]}>
      <Text size={12.5} color="primaryInk" lineHeight={19}>
        {'Reach us at '}
        <Text
          size={12.5}
          weight="bold"
          color="primaryInk"
          accessibilityRole="link"
          onPress={() => openEmailComposer(email)}
        >
          {email}
        </Text>
        {' · '}
        <Text
          size={12.5}
          color="primaryInk"
          accessibilityRole="link"
          onPress={() => openPhoneDialer(phone)}
        >
          {phone}
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    backgroundColor: colors.primarySurface,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    borderRadius: radii.md,
  },
});
