import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors } from '@/theme';

import type { OrderCharges } from '../types';
import { AmountRow } from './amount-row';

type PriceBreakdownProps = {
  charges: OrderCharges;
  style?: StyleProp<ViewStyle>;
};

export function PriceBreakdown({ charges, style }: PriceBreakdownProps) {
  return (
    <View style={style}>
      <AmountRow label="Item total" amount={charges.itemTotal} style={styles.row} />
      <AmountRow label="Delivery charge" amount={charges.delivery} style={styles.row} />
      <AmountRow label="GST" amount={charges.gst} style={styles.row} />
      <AmountRow
        label="Total"
        amount={charges.total}
        size={15}
        weight="bold"
        color="text"
        style={styles.totalRow}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingVertical: 4,
  },
  totalRow: {
    paddingVertical: 8,
    marginTop: 4,
    borderTopWidth: 1,
    borderTopColor: colors.separator,
  },
});
