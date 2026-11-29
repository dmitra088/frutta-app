import { StyleSheet } from 'react-native';

import { Icon, PressableOpacity, Text } from '@/components/ui';
import { APP_NAME } from '@/constants/app';
import { openPhoneDialer } from '@/lib/phone';
import { getHitSlop } from '@/theme';

const ICON_SIZE = 20;

type SupportCallButtonProps = {
  phone: string;
};

export function SupportCallButton({ phone }: SupportCallButtonProps) {
  return (
    <PressableOpacity
      accessibilityRole="button"
      accessibilityLabel={`Call ${APP_NAME} support`}
      hitSlop={getHitSlop(ICON_SIZE)}
      onPress={() => openPhoneDialer(phone)}
      style={styles.button}
    >
      <Icon name="phone" size={ICON_SIZE} color="primary" />
      <Text size={15} weight="bold" style={styles.label}>
        Call
      </Text>
    </PressableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  label: {
    marginLeft: 5,
  },
});
