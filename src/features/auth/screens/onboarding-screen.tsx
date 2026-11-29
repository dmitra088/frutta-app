import { Image } from 'expo-image';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { Screen } from '@/components/ui';
import { APP_NAME } from '@/constants/app';
import { imageAspectRatios, images } from '@/constants/images';

import { OnboardingActions } from '../components/onboarding-actions';
import { OnboardingCarousel } from '../components/onboarding-carousel';
import { PaginationDots } from '../components/pagination-dots';
import { onboardingSlides } from '../constants/onboarding-slides';
import { useOnboardingCarousel } from '../hooks/use-onboarding-carousel';
import { useSessionStore } from '../store/session-store';

const HORIZONTAL_PADDING = 24;

export function OnboardingScreen() {
  const completeOnboarding = useSessionStore((state) => state.completeOnboarding);
  const { width } = useWindowDimensions();
  const { listRef, activeIndex, showSlide, scrollHandlers } = useOnboardingCarousel({
    slideCount: onboardingSlides.length,
    onFinish: completeOnboarding,
  });

  return (
    <Screen edges={['top', 'bottom']}>
      <ScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View
          accessible
          accessibilityRole="header"
          accessibilityLabel={`Welcome to ${APP_NAME}`}
          style={styles.welcome}
        >
          <Image
            source={images.welcome}
            contentFit="contain"
            accessible={false}
            style={styles.welcomeImage}
          />
        </View>
        <OnboardingCarousel
          ref={listRef}
          slides={onboardingSlides}
          slideWidth={width - HORIZONTAL_PADDING * 2}
          onScrollBeginDrag={scrollHandlers.onScrollBeginDrag}
          onScrollEndDrag={scrollHandlers.onScrollEndDrag}
          onMomentumScrollEnd={scrollHandlers.onMomentumScrollEnd}
          style={styles.carousel}
        />
        <PaginationDots
          count={onboardingSlides.length}
          activeIndex={activeIndex}
          accessibilityLabel="Onboarding slides"
          onChange={showSlide}
          style={styles.dots}
        />
        <OnboardingActions
          onNext={completeOnboarding}
          onSkip={completeOnboarding}
          style={styles.actions}
        />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    alignItems: 'center',
    paddingTop: 22,
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingBottom: 26,
  },
  welcome: {
    width: 150,
    marginTop: 8,
  },
  welcomeImage: {
    width: '100%',
    aspectRatio: imageAspectRatios.welcome,
  },
  carousel: {
    marginTop: 20,
  },
  dots: {
    marginTop: 24,
  },
  actions: {
    marginTop: 'auto',
  },
});
