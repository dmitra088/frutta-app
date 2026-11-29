import { ScrollView, StyleSheet } from 'react-native';

import { AppRefreshControl, QueryFallback, type PullRefreshHandler } from '@/components/ui';
import { useSafeBottomPadding } from '@/hooks/use-safe-bottom-padding';

import { useDailyMenu } from '../api/catalog-queries';
import { MenuCard } from './menu-card';

type DailyMenuPanelProps = {
  mealId: string;
  date: string;
  note: string;
  onRefresh: PullRefreshHandler;
};

export function DailyMenuPanel({ mealId, date, note, onRefresh }: DailyMenuPanelProps) {
  const menuQuery = useDailyMenu(mealId, date);
  const { data: menu, isPlaceholderData, refetch } = menuQuery;
  const paddingBottom = useSafeBottomPadding(16);

  if (!menu) {
    return <QueryFallback queries={[menuQuery]} notFoundTitle="Menu not found" />;
  }

  return (
    <ScrollView
      contentContainerStyle={[styles.content, { paddingBottom }]}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <AppRefreshControl
          onRefresh={(options) => Promise.all([refetch(options), onRefresh(options)])}
        />
      }
    >
      <MenuCard menu={menu} note={note} isUpdating={isPlaceholderData} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 8,
    paddingHorizontal: 14,
  },
});
