import type { ErrorBoundaryProps } from 'expo-router';

import { ErrorState, Screen } from '@/components/ui';

export function AppErrorScreen({ error, retry }: ErrorBoundaryProps) {
  return (
    <Screen edges={['top', 'bottom']}>
      <ErrorState
        title="Something went wrong"
        message={error.message || 'An unexpected error occurred. Please try again.'}
        onRetry={retry}
      />
    </Screen>
  );
}
