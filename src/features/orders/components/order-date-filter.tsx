import { StyleSheet, View } from 'react-native';

import { DateField, Icon, PressableOpacity } from '@/components/ui';
import { colors, radii } from '@/theme';

type OrderDateFilterProps = {
  from: Date;
  to: Date;
  latestDate: Date;
  onChangeFrom: (date: Date) => void;
  onChangeTo: (date: Date) => void;
  onSearch: () => void;
};

export function OrderDateFilter({
  from,
  to,
  latestDate,
  onChangeFrom,
  onChangeTo,
  onSearch,
}: OrderDateFilterProps) {
  return (
    <View style={styles.row}>
      <DateField label="From" value={from} maximumDate={to} onChange={onChangeFrom} />
      <DateField
        label="To"
        value={to}
        minimumDate={from}
        maximumDate={latestDate}
        onChange={onChangeTo}
      />
      <PressableOpacity
        accessibilityRole="button"
        accessibilityLabel="Search orders in this date range"
        onPress={onSearch}
        style={styles.searchButton}
      >
        <Icon name="search" size={20} color="onPrimary" />
      </PressableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 9,
  },
  searchButton: {
    width: 46,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: radii.xs,
  },
});
