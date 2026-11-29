import { useQueryClient } from '@tanstack/react-query';

import { resetAllStores } from '@/lib/store/reset-registry';

import { useSessionStore } from '../store/session-store';

export function useSignOut() {
  const queryClient = useQueryClient();
  const signOut = useSessionStore((state) => state.signOut);

  return () => {
    resetAllStores();
    queryClient.clear();
    signOut();
  };
}
