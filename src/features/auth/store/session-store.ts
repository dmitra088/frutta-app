import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { secureStorage } from '@/lib/storage/secure-storage';

import type { AuthSession } from '../types';

type SessionState = {
  accessToken: string | null;
  userId: string | null;
  hasCompletedOnboarding: boolean;
  hasHydrated: boolean;
  signIn: (session: AuthSession) => void;
  signOut: () => void;
  completeOnboarding: () => void;
};

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      accessToken: null,
      userId: null,
      hasCompletedOnboarding: false,
      hasHydrated: false,
      signIn: ({ accessToken, userId }) =>
        set({ accessToken, userId, hasCompletedOnboarding: true }),
      signOut: () => set({ accessToken: null, userId: null }),
      completeOnboarding: () => set({ hasCompletedOnboarding: true }),
    }),
    {
      name: 'frutta.session',
      storage: createJSONStorage(() => secureStorage),
      partialize: ({ accessToken, userId, hasCompletedOnboarding }) => ({
        accessToken,
        userId,
        hasCompletedOnboarding,
      }),
      onRehydrateStorage: () => () => {
        useSessionStore.setState({ hasHydrated: true });
      },
    },
  ),
);

export const selectIsAuthenticated = (state: SessionState) => Boolean(state.accessToken);
