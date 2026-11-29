import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

function run(task: () => Promise<void>) {
  if (Platform.OS === 'web') {
    return;
  }
  task().catch(() => undefined);
}

export const haptics = {
  selection: () => run(() => Haptics.selectionAsync()),
  impact: () => run(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  success: () => run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
  warning: () => run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)),
};
