import { images } from '@/constants/images';

import type { OnboardingSlide } from '../types';

export const ONBOARDING_SLIDE_DURATION_MS = 3000;

export const onboardingSlides: readonly OnboardingSlide[] = [
  { id: 'intro-1', image: images.onboarding },
  { id: 'intro-2', image: images.onboarding },
];
