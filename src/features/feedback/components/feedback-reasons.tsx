import { StyleSheet, View } from 'react-native';

import { ErrorState, ScreenLoader, Text } from '@/components/ui';

import { useFeedbackReasons } from '../api/feedback-queries';
import { ReasonChipGroup } from './reason-chip-group';

type FeedbackReasonsProps = {
  selectedIds: readonly string[];
  onToggle: (reasonId: string) => void;
};

export function FeedbackReasons({ selectedIds, onToggle }: FeedbackReasonsProps) {
  const { data: reasons, isPending, isRefetching, refetch } = useFeedbackReasons();

  if (reasons?.length === 0) {
    return null;
  }

  return (
    <View>
      <Text size={13} weight="bold" style={styles.title}>
        What could be better?
      </Text>
      {isPending ? <ScreenLoader style={styles.status} /> : null}
      {reasons ? (
        <ReasonChipGroup reasons={reasons} selectedIds={selectedIds} onToggle={onToggle} />
      ) : null}
      {!isPending && !reasons ? (
        <ErrorState
          title="Couldn't load the options"
          message="You can still submit your rating."
          onRetry={() => refetch()}
          retrying={isRefetching}
          style={styles.status}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: 10,
  },
  status: {
    flex: 0,
    paddingVertical: 12,
    paddingHorizontal: 0,
  },
});
