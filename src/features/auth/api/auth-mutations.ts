import { useMutation } from '@tanstack/react-query';

import { haptics } from '@/lib/haptics';

import { useSessionStore } from '../store/session-store';
import { authService } from './auth-service';

export function useLogin() {
  const signIn = useSessionStore((state) => state.signIn);

  return useMutation({
    mutationFn: authService.login,
    onSuccess: (session) => {
      haptics.success();
      signIn(session);
    },
  });
}
