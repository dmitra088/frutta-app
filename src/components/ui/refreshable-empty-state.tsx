import { ScrollView, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { AppRefreshControl, type PullRefreshHandler } from './app-refresh-control';
import { EmptyState, type EmptyStateProps } from './empty-state';

export type RefreshableEmptyStateProps = EmptyStateProps & {
  onRefresh: PullRefreshHandler;
  contentContainerStyle?: StyleProp<ViewStyle>;
};

export function RefreshableEmptyState({
  onRefresh,
  contentContainerStyle,
  ...emptyStateProps
}: RefreshableEmptyStateProps) {
  return (
    <ScrollView
      contentContainerStyle={[styles.content, contentContainerStyle]}
      showsVerticalScrollIndicator={false}
      refreshControl={<AppRefreshControl onRefresh={onRefresh} />}
    >
      <EmptyState {...emptyStateProps} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
  },
});
