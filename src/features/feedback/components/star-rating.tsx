import { StyleSheet, View, type Insets, type StyleProp, type ViewStyle } from 'react-native';

import { Icon, PressableOpacity } from '@/components/ui';
import { haptics } from '@/lib/haptics';
import { getHitSlop, layout } from '@/theme';

import { MAX_RATING } from '../constants';

type StarRatingProps = {
  value: number;
  onChange: (value: number) => void;
  max?: number;
  style?: StyleProp<ViewStyle>;
};

const STAR_SIZE = 34;
const STAR_GAP = 8;

const starHitSlop: Insets = {
  top: layout.hitSlop,
  bottom: layout.hitSlop,
  left: getHitSlop(STAR_SIZE),
  right: getHitSlop(STAR_SIZE),
};

export function StarRating({ value, onChange, max = MAX_RATING, style }: StarRatingProps) {
  const stars = Array.from({ length: max }, (_, index) => index + 1);

  const select = (star: number) => {
    if (star === value) {
      return;
    }
    haptics.selection();
    onChange(star);
  };

  return (
    <View style={[styles.row, style]}>
      {stars.map((star) => {
        const isFilled = star <= value;
        return (
          <PressableOpacity
            key={star}
            accessibilityRole="button"
            accessibilityLabel={`Rate ${star} out of ${max}`}
            accessibilityState={{ selected: star === value }}
            hitSlop={starHitSlop}
            onPress={() => select(star)}
          >
            <Icon
              name="star"
              size={STAR_SIZE}
              color={isFilled ? 'star' : 'starEmpty'}
              filled={isFilled}
              strokeWidth={isFilled ? 1 : 1.5}
            />
          </PressableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: STAR_GAP,
  },
});
