import { useRouter } from 'expo-router';

import { EmptyState, Screen } from '@/components/ui';

export default function NotFoundScreen() {
  const router = useRouter();

  return (
    <Screen edges={['top', 'bottom']}>
      <EmptyState
        title="Page not found"
        message="The page you are looking for does not exist or may have moved."
        actionLabel="Back to Home"
        onAction={() => router.replace('/')}
      />
    </Screen>
  );
}
