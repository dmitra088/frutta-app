import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';
import { formatWeekdayDate } from '@/lib/format/date';
import { colors, radii, shadows } from '@/theme';

import type { DailyMenu } from '../types';
import { MenuItemRow } from './menu-item-row';

type MenuCardProps = {
  menu: DailyMenu;
  note: string;
  isUpdating: boolean;
};

export function MenuCard({ menu, note, isUpdating }: MenuCardProps) {
  return (
    <View style={styles.card}>
      <View style={isUpdating && styles.updating}>
        <Text
          size={21}
          weight="bold"
          color="primary"
          align="center"
          accessibilityRole="header"
          style={styles.title}
        >
          {`${menu.mealName} Menu`}
        </Text>
        <Text size={14} weight="medium" align="center" style={styles.date}>
          {formatWeekdayDate(menu.date)}
        </Text>
        {menu.items.length > 0 ? (
          <View style={styles.items}>
            {menu.items.map((item) => (
              <MenuItemRow key={item.id} item={item} />
            ))}
          </View>
        ) : (
          <Text size={14} color="textMuted" align="center" style={styles.empty}>
            Menu coming soon
          </Text>
        )}
      </View>
      <Text size={12} color="textHeading" align="center" lineHeight={17} style={styles.note}>
        {note}
      </Text>
      {isUpdating ? (
        <ActivityIndicator
          size="small"
          color={colors.primary}
          accessibilityLabel="Updating menu"
          style={styles.indicator}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingTop: 18,
    paddingHorizontal: 14,
    paddingBottom: 20,
    backgroundColor: colors.surface,
    borderRadius: radii.xxxl,
    boxShadow: shadows.panel,
  },
  updating: {
    opacity: 0.55,
  },
  title: {
    marginBottom: 12,
  },
  date: {
    marginBottom: 12,
  },
  items: {
    gap: 10,
  },
  empty: {
    paddingVertical: 16,
  },
  note: {
    marginTop: 14,
  },
  indicator: {
    position: 'absolute',
    top: 18,
    right: 16,
  },
});
