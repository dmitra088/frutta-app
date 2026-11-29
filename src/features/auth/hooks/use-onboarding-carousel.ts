import { useRef, useState } from 'react';
import type { FlatList, ScrollEvent } from 'react-native';

import { useIsBrandSplashVisible } from '@/lib/brand-splash';

import { ONBOARDING_SLIDE_DURATION_MS } from '../constants/onboarding-slides';
import type { OnboardingSlide } from '../types';
import { useAccessibilityPreferences } from './use-accessibility-preferences';
import { useAutoAdvance } from './use-auto-advance';
import { useIsAppActive } from './use-is-app-active';

type UseOnboardingCarouselOptions = {
  slideCount: number;
  onFinish: () => void;
};

function clampIndex(index: number, count: number) {
  return Math.min(Math.max(index, 0), count - 1);
}

export function useOnboardingCarousel({ slideCount, onFinish }: UseOnboardingCarouselOptions) {
  const listRef = useRef<FlatList<OnboardingSlide>>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setDragging] = useState(false);
  const { isReduceMotionEnabled, isScreenReaderEnabled } = useAccessibilityPreferences();
  const isAppActive = useIsAppActive();
  const isBrandSplashVisible = useIsBrandSplashVisible();
  const isLastSlide = activeIndex >= slideCount - 1;

  const showSlide = (index: number) => {
    const targetIndex = clampIndex(index, slideCount);
    listRef.current?.scrollToIndex({ index: targetIndex, animated: !isReduceMotionEnabled });
    setActiveIndex(targetIndex);
  };

  const showNext = () => {
    if (isLastSlide) {
      onFinish();
      return;
    }
    showSlide(activeIndex + 1);
  };

  useAutoAdvance({
    enabled:
      !isBrandSplashVisible &&
      isAppActive &&
      !isDragging &&
      !isReduceMotionEnabled &&
      !isScreenReaderEnabled,
    delayMs: ONBOARDING_SLIDE_DURATION_MS,
    resetKey: activeIndex,
    onAdvance: showNext,
  });

  const handleMomentumScrollEnd = (event: ScrollEvent) => {
    const { contentOffset, layoutMeasurement } = event.nativeEvent;
    if (layoutMeasurement.width > 0) {
      setActiveIndex(clampIndex(Math.round(contentOffset.x / layoutMeasurement.width), slideCount));
    }
  };

  return {
    listRef,
    activeIndex,
    showSlide,
    scrollHandlers: {
      onScrollBeginDrag: () => setDragging(true),
      onScrollEndDrag: () => setDragging(false),
      onMomentumScrollEnd: handleMomentumScrollEnd,
    },
  };
}
