import type { ImageSource } from 'expo-image';

export type LoginCredentials = {
  username: string;
  password: string;
};

export type AuthSession = {
  accessToken: string;
  userId: string;
};

export type OnboardingSlide = {
  id: string;
  image: ImageSource | number;
};
