import type { PullRefreshOptions } from '@/components/ui';
import { useProfile } from '@/features/account';
import { useUnreadNotificationsCount } from '@/features/notifications';
import { useServiceability } from '@/features/service-area';

export function useHomeRefresh() {
  const { refetch: refetchProfile } = useProfile();
  const { refetch: refetchUnreadCount } = useUnreadNotificationsCount();
  const { refetch: refetchServiceability } = useServiceability();

  return (options: PullRefreshOptions) =>
    Promise.all([
      refetchProfile(options),
      refetchUnreadCount(options),
      refetchServiceability(options),
    ]);
}
