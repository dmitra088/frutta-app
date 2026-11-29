import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { Divider, Text } from '@/components/ui';
import { APP_NAME, APP_TAGLINE } from '@/constants/app';
import { images } from '@/constants/images';
import { colors, radii, spacing } from '@/theme';

import type { Invoice } from '../types';
import { AmountRow } from './amount-row';

const THANK_YOU_MESSAGE = `Thank you for choosing ${APP_NAME} — ${APP_TAGLINE}`;

type InvoiceCardProps = {
  invoice: Invoice;
};

export function InvoiceCard({ invoice }: InvoiceCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Image source={images.logo} contentFit="contain" accessible={false} style={styles.logo} />
        <View style={styles.heading}>
          <Text size={16} weight="bold" align="right" uppercase accessibilityRole="header">
            Invoice
          </Text>
          <Text size={11} color="textMuted" align="right">
            #{invoice.orderId}
          </Text>
        </View>
      </View>
      <Divider color="separator" style={styles.divider} />
      <Text size={11} color="textMuted">
        Billed to
      </Text>
      <Text size={13} weight="bold">
        {invoice.billedTo}
      </Text>
      <View style={styles.lines}>
        {invoice.lines.map((line, index) => (
          <AmountRow
            key={`${index}-${line.label}`}
            label={line.label}
            amount={line.amount}
            style={styles.line}
          />
        ))}
      </View>
      <AmountRow
        label="Total"
        amount={invoice.total}
        size={16}
        weight="bold"
        color="primary"
        style={styles.totalRow}
      />
      <Text size={11} color="textSubtle" align="center" style={styles.footer}>
        {THANK_YOU_MESSAGE}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    borderRadius: radii.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  logo: {
    width: 44,
    height: 44,
  },
  heading: {
    flexShrink: 1,
    alignItems: 'flex-end',
  },
  divider: {
    marginVertical: 14,
  },
  lines: {
    marginTop: 14,
  },
  line: {
    paddingVertical: 5,
  },
  totalRow: {
    paddingTop: 10,
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: colors.separator,
  },
  footer: {
    marginTop: 16,
  },
});
