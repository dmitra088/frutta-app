import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { StatusPill, Text } from '@/components/ui';
import { colors, radii, spacing } from '@/theme';

import { orderStatusLabels } from '../constants';
import type { OrderTracking } from '../types';
import { getEtaSummary } from '../utils/order-display';

type EtaCardProps = {
  tracking: OrderTracking;
  style?: StyleProp<ViewStyle>;
};

export function EtaCard({ tracking, style }: EtaCardProps) {
  const { caption, value } = getEtaSummary(tracking);
  const statusLabel = orderStatusLabels[tracking.order.status];

  return (
    <View
      accessible
      accessibilityLabel={`${caption} ${value}, ${statusLabel}`}
      style={[styles.card, style]}
    >
      <View style={styles.eta}>
        <Text size={12} color="textHeading">
          {caption}
        </Text>
        <Text size={26} weight="bold" color="primary" lineHeight={29}>
          {value}
        </Text>
      </View>
      <StatusPill label={statusLabel} size="md" style={styles.pill} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    borderRadius: radii.xxl,
    backgroundColor: colors.primarySurface,
  },
  eta: {
    flexShrink: 1,
  },
  pill: {
    alignSelf: 'center',
  },
});
