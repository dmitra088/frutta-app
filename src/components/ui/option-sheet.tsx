import { ScrollView, StyleSheet, View } from 'react-native';

import { colors, radii } from '@/theme';

import { BottomSheet } from './bottom-sheet';
import { PressableOpacity } from './pressable-opacity';
import { Text } from './text';

export type OptionSheetItem = {
  id: string;
  label: string;
  caption?: string;
  disabled?: boolean;
};

export type OptionSheetProps = {
  visible: boolean;
  title: string;
  options: readonly OptionSheetItem[];
  selectedId?: string | null;
  onSelect: (id: string) => void;
  onClose: () => void;
};

export function OptionSheet({
  visible,
  title,
  options,
  selectedId,
  onSelect,
  onClose,
}: OptionSheetProps) {
  return (
    <BottomSheet visible={visible} onClose={onClose} title={title}>
      <ScrollView accessibilityRole="radiogroup" showsVerticalScrollIndicator={false}>
        {options.map((option) => {
          const isSelected = option.id === selectedId;
          const isDisabled = Boolean(option.disabled);
          return (
            <PressableOpacity
              key={option.id}
              accessibilityRole="radio"
              accessibilityLabel={
                option.caption ? `${option.label}, ${option.caption}` : option.label
              }
              accessibilityState={{ checked: isSelected, disabled: isDisabled }}
              disabled={isDisabled}
              onPress={() => onSelect(option.id)}
              style={styles.row}
            >
              <View style={[styles.radio, isSelected && styles.radioSelected]}>
                {isSelected ? <View style={styles.radioDot} /> : null}
              </View>
              <Text
                size={15}
                color={isDisabled ? 'chipDisabledText' : 'text'}
                numberOfLines={1}
                style={styles.label}
              >
                {option.label}
              </Text>
              {option.caption ? (
                <Text size={13} color="textMuted">
                  {option.caption}
                </Text>
              ) : null}
            </PressableOpacity>
          );
        })}
      </ScrollView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: radii.pill,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: colors.primary,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
  },
  label: {
    flex: 1,
  },
});
