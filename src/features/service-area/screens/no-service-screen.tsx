import { useRouter } from 'expo-router';

import { EmptyState, Screen } from '@/components/ui';

export function NoServiceScreen() {
  const router = useRouter();

  return (
    <Screen edges={['top', 'bottom']}>
      <EmptyState
        title="No service in your area yet"
        message="We're expanding fast — check back soon or explore what's cooking on Home."
        actionLabel="Back to Home"
        onAction={() => router.dismissTo('/')}
      />
    </Screen>
  );
}
