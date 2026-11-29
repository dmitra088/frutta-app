import { AppHeader, QueryFallback, Screen } from '@/components/ui';

import { useWeeklyMenuOverview } from '../api/catalog-queries';
import { WeeklyMenuContent } from '../components/weekly-menu-content';

export function WeeklyMenuScreen() {
  const overviewQuery = useWeeklyMenuOverview();
  const { data: overview, refetch } = overviewQuery;

  return (
    <Screen>
      <AppHeader title="Weekly menu" />
      {overview ? (
        <WeeklyMenuContent overview={overview} onRefresh={refetch} />
      ) : (
        <QueryFallback queries={[overviewQuery]} />
      )}
    </Screen>
  );
}
