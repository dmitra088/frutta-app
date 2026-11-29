import { Image } from 'expo-image';
import type { Ref } from 'react';
import {
  FlatList,
  StyleSheet,
  type ScrollEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import type { OnboardingSlide } from '../types';

const SLIDE_ASPECT_RATIO = 258 / 300;

type OnboardingCarouselProps = {
  ref?: Ref<FlatList<OnboardingSlide>>;
  slides: readonly OnboardingSlide[];
  slideWidth: number;
  onScrollBeginDrag: () => void;
  onScrollEndDrag: () => void;
  onMomentumScrollEnd: (event: ScrollEvent) => void;
  style?: StyleProp<ViewStyle>;
};

export function OnboardingCarousel({
  ref,
  slides,
  slideWidth,
  onScrollBeginDrag,
  onScrollEndDrag,
  onMomentumScrollEnd,
  style,
}: OnboardingCarouselProps) {
  return (
    <FlatList
      ref={ref}
      data={slides}
      keyExtractor={(slide) => slide.id}
      renderItem={({ item }) => (
        <Image
          source={item.image}
          contentFit="contain"
          accessible={false}
          style={[styles.slide, { width: slideWidth }]}
        />
      )}
      getItemLayout={(_, index) => ({ length: slideWidth, offset: slideWidth * index, index })}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      onScrollBeginDrag={onScrollBeginDrag}
      onScrollEndDrag={onScrollEndDrag}
      onMomentumScrollEnd={onMomentumScrollEnd}
      style={[styles.list, { width: slideWidth }, style]}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flexGrow: 0,
    aspectRatio: SLIDE_ASPECT_RATIO,
  },
  slide: {
    aspectRatio: SLIDE_ASPECT_RATIO,
    borderRadius: 30,
  },
});
