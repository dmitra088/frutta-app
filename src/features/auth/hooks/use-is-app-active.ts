import { useSyncExternalStore } from 'react';
import { AppState } from 'react-native';

function subscribe(onStoreChange: () => void) {
  const subscription = AppState.addEventListener('change', onStoreChange);
  return () => subscription.remove();
}

function getIsAppActive() {
  return AppState.currentState === 'active';
}

export function useIsAppActive() {
  return useSyncExternalStore(subscribe, getIsAppActive);
}
