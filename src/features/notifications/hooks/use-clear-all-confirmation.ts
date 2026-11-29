import { useState } from 'react';

import { getErrorMessage } from '@/lib/api/api-error';
import { toast } from '@/lib/toast';

import { useClearNotifications } from '../api/notifications-queries';

export function useClearAllConfirmation() {
  const [isVisible, setIsVisible] = useState(false);
  const { mutate: clearNotifications, isPending: isClearing } = useClearNotifications();

  const confirm = () => {
    clearNotifications(undefined, {
      onSuccess: () => toast.success('Notifications cleared'),
      onError: (error) => toast.error(getErrorMessage(error)),
      onSettled: () => setIsVisible(false),
    });
  };

  return {
    isVisible,
    isClearing,
    open: () => setIsVisible(true),
    cancel: () => setIsVisible(false),
    confirm,
  };
}
