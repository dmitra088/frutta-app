import { useState } from 'react';
import { RefreshControl, type RefreshControlProps } from 'react-native';

import { getErrorMessage } from '@/lib/api/api-error';
import { toast } from '@/lib/toast';
import { colors } from '@/theme';

export type PullRefreshOptions = {
  throwOnError: true;
};

export type PullRefreshHandler = (options: PullRefreshOptions) => Promise<unknown>;

export type AppRefreshControlProps = Omit<RefreshControlProps, 'refreshing' | 'onRefresh'> & {
  onRefresh: PullRefreshHandler;
};

const pullRefreshOptions: PullRefreshOptions = { throwOnError: true };

export function AppRefreshControl({ onRefresh, ...props }: AppRefreshControlProps) {
  const [isRefreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    onRefresh(pullRefreshOptions)
      .catch((error: unknown) => toast.error(getErrorMessage(error)))
      .finally(() => setRefreshing(false));
  };

  return (
    <RefreshControl
      colors={[colors.primary]}
      tintColor={colors.primary}
      {...props}
      refreshing={isRefreshing}
      onRefresh={handleRefresh}
    />
  );
}
