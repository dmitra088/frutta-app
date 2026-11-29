import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { ChipList, RefreshableEmptyState, type PullRefreshHandler } from '@/components/ui';
import { formatDayMonth } from '@/lib/format/date';
import { haptics } from '@/lib/haptics';

import type { MealCategory, WeeklyMenuOverview } from '../types';
import { resolveSelectedId, resolveSelectedValue } from '../utils/selection';
import { DailyMenuPanel } from './daily-menu-panel';

type WeeklyMenuContentProps = {
  overview: WeeklyMenuOverview;
  onRefresh: PullRefreshHandler;
};

function isAvailable(meal: MealCategory) {
  return meal.isAvailable;
}

export function WeeklyMenuContent({ overview, onRefresh }: WeeklyMenuContentProps) {
  const [selectedMealId, setSelectedMealId] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const mealId = resolveSelectedId(overview.meals, selectedMealId, isAvailable);
  const date = resolveSelectedValue(overview.dates, selectedDate);

  const selectMeal = (id: string) => {
    if (id === mealId) {
      return;
    }
    haptics.selection();
    setSelectedMealId(id);
  };

  const selectDate = (value: string) => {
    if (value === date) {
      return;
    }
    haptics.selection();
    setSelectedDate(value);
  };

  return (
    <>
      {overview.meals.length > 0 ? (
        <ChipList
          options={overview.meals.map((meal) => ({
            id: meal.id,
            label: meal.name,
            disabled: !meal.isAvailable,
          }))}
          selectedId={mealId}
          onSelect={selectMeal}
          contentContainerStyle={styles.mealChips}
          accessibilityLabel="Meals"
        />
      ) : null}
      {overview.dates.length > 0 ? (
        <ChipList
          size="sm"
          options={overview.dates.map((value) => ({ id: value, label: formatDayMonth(value) }))}
          selectedId={date}
          onSelect={selectDate}
          contentContainerStyle={styles.dateChips}
          accessibilityLabel="Menu dates"
        />
      ) : null}
      {mealId && date ? (
        <DailyMenuPanel mealId={mealId} date={date} note={overview.note} onRefresh={onRefresh} />
      ) : (
        <RefreshableEmptyState
          title="Menu coming soon"
          message="We are planning this week's menu. Please check back soon."
          onRefresh={onRefresh}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  mealChips: {
    paddingTop: 14,
    paddingBottom: 6,
  },
  dateChips: {
    paddingTop: 2,
    paddingBottom: 6,
  },
});
