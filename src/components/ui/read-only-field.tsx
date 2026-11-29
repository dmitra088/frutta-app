import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radii } from '@/theme';

import { Text } from './text';

export type ReadOnlyFieldProps = {
  label: string;
  value: string;
  valueLineHeight?: number;
  style?: StyleProp<ViewStyle>;
};

export function ReadOnlyField({ label, value, valueLineHeight, style }: ReadOnlyFieldProps) {
  return (
    <View style={style} accessible accessibilityLabel={`${label}: ${value}`}>
      <Text size={11} weight="bold" color="textSubtle" uppercase letterSpacing={0.55}>
        {label}
      </Text>
      <View style={styles.value}>
        <Text size={14} lineHeight={valueLineHeight}>
          {value}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  value: {
    marginTop: 5,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.lg,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
});
