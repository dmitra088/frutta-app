import { StyleSheet } from 'react-native';

import { Icon, PressableOpacity, Text } from '@/components/ui';
import { colors, radii } from '@/theme';

type AccountMenuRowProps = {
  label: string;
  onPress: () => void;
};

export function AccountMenuRow({ label, onPress }: AccountMenuRowProps) {
  return (
    <PressableOpacity accessibilityRole="button" onPress={onPress} style={styles.row}>
      <Text size={15} weight="bold">
        {label}
      </Text>
      <Icon name="chevron-right" size={18} color="iconMuted" />
    </PressableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: radii.sm,
  },
});
