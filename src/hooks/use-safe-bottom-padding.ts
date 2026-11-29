import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function useSafeBottomPadding(extra = 16) {
  const { bottom } = useSafeAreaInsets();
  return bottom + extra;
}
