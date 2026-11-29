import { StyleSheet, View } from 'react-native';

import { Chip } from '@/components/ui';
import { haptics } from '@/lib/haptics';

import type { FeedbackReason } from '../types';

type ReasonChipGroupProps = {
  reasons: readonly FeedbackReason[];
  selectedIds: readonly string[];
  onToggle: (reasonId: string) => void;
};

export function ReasonChipGroup({ reasons, selectedIds, onToggle }: ReasonChipGroupProps) {
  const toggle = (reasonId: string) => {
    haptics.selection();
    onToggle(reasonId);
  };

  return (
    <View style={styles.group}>
      {reasons.map((reason) => (
        <Chip
          key={reason.id}
          variant="choice"
          label={reason.label}
          selected={selectedIds.includes(reason.id)}
          onPress={() => toggle(reason.id)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
});
