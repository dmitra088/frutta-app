import { useEffect, useRef } from 'react';
import { FlatList, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { layout } from '@/theme';

import { Chip, type ChipSize } from './chip';

export type ChipOption = {
  id: string;
  label: string;
  disabled?: boolean;
};

export type ChipListProps = {
  options: readonly ChipOption[];
  selectedId?: string | null;
  onSelect: (id: string) => void;
  size?: ChipSize;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
};

function ChipSeparator() {
  return <View style={styles.separator} />;
}

export function ChipList({
  options,
  selectedId,
  onSelect,
  size = 'md',
  style,
  contentContainerStyle,
  accessibilityLabel,
}: ChipListProps) {
  const listRef = useRef<FlatList<ChipOption>>(null);
  const selectedIndex = options.findIndex((option) => option.id === selectedId);

  useEffect(() => {
    if (selectedIndex < 0) {
      return;
    }
    listRef.current?.scrollToIndex({ index: selectedIndex, viewPosition: 0.5, animated: true });
  }, [selectedIndex]);

  return (
    <FlatList
      ref={listRef}
      horizontal
      data={options}
      keyExtractor={(option) => option.id}
      showsHorizontalScrollIndicator={false}
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      style={[styles.list, style]}
      contentContainerStyle={[styles.content, contentContainerStyle]}
      ItemSeparatorComponent={ChipSeparator}
      onScrollToIndexFailed={({ averageItemLength, index }) => {
        listRef.current?.scrollToOffset({ offset: averageItemLength * index, animated: true });
      }}
      renderItem={({ item }) => (
        <Chip
          label={item.label}
          size={size}
          role="tab"
          selected={item.id === selectedId}
          disabled={item.disabled}
          onPress={() => onSelect(item.id)}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flexGrow: 0,
  },
  content: {
    paddingHorizontal: layout.screenPadding,
  },
  separator: {
    width: 9,
  },
});
