import { AppHeader, Screen } from '@/components/ui';

import { EventsBrowser } from '../components/events-browser';

export function EventsScreen() {
  return (
    <Screen>
      <AppHeader title="Events" showBack={false} />
      <EventsBrowser />
    </Screen>
  );
}
