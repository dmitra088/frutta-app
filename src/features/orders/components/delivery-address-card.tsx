import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Icon, Text } from '@/components/ui';
import { colors, radii } from '@/theme';

type DeliveryAddressCardProps = {
  address: string;
  style?: StyleProp<ViewStyle>;
};

export function DeliveryAddressCard({ address, style }: DeliveryAddressCardProps) {
  return (
    <View style={[styles.card, style]}>
      <View style={styles.icon}>
        <Icon name="map-pin" size={18} color="primary" />
      </View>
      <View style={styles.body}>
        <Text size={12} weight="bold">
          Deliver to
        </Text>
        <Text size={12} color="textMuted" lineHeight={17} style={styles.address}>
          {address}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    borderRadius: radii.md,
  },
  icon: {
    marginTop: 1,
  },
  body: {
    flex: 1,
  },
  address: {
    marginTop: 2,
  },
});
