import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { formatDayMonth } from '@/lib/format/date';
import { colors, radii } from '@/theme';

import { BottomSheet } from './bottom-sheet';
import { Button } from './button';
import { PressableOpacity } from './pressable-opacity';
import { Text } from './text';

export type DateFieldProps = {
  label: string;
  value: Date;
  onChange: (date: Date) => void;
  minimumDate?: Date;
  maximumDate?: Date;
  style?: StyleProp<ViewStyle>;
};

export function DateField({
  label,
  value,
  onChange,
  minimumDate,
  maximumDate,
  style,
}: DateFieldProps) {
  const [isPickerVisible, setPickerVisible] = useState(false);

  const openPicker = () => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value,
        mode: 'date',
        minimumDate,
        maximumDate,
        onValueChange: (_event, date) => onChange(date),
      });
      return;
    }
    setPickerVisible(true);
  };

  return (
    <>
      <PressableOpacity
        accessibilityRole="button"
        accessibilityLabel={`${label}, ${formatDayMonth(value)}`}
        accessibilityHint="Opens a date picker"
        onPress={openPicker}
        style={[styles.field, style]}
      >
        <Text size={9} color="textSubtle" uppercase>
          {label}
        </Text>
        <Text size={13} weight="medium">
          {formatDayMonth(value)}
        </Text>
      </PressableOpacity>
      {Platform.OS === 'android' ? null : (
        <BottomSheet
          visible={isPickerVisible}
          onClose={() => setPickerVisible(false)}
          title={`Select ${label.toLowerCase()} date`}
        >
          <View style={styles.picker}>
            <DateTimePicker
              value={value}
              mode="date"
              display="inline"
              themeVariant="light"
              accentColor={colors.primary}
              minimumDate={minimumDate}
              maximumDate={maximumDate}
              onValueChange={(_event, date) => onChange(date)}
            />
          </View>
          <Button label="Done" fullWidth onPress={() => setPickerVisible(false)} />
        </BottomSheet>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  field: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.xs,
    paddingVertical: 8,
    paddingHorizontal: 12,
    gap: 1,
  },
  picker: {
    alignItems: 'center',
    marginBottom: 12,
  },
});
