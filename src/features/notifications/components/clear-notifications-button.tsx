import { Icon, PressableOpacity } from '@/components/ui';
import { getHitSlop } from '@/theme';

type ClearNotificationsButtonProps = {
  onPress: () => void;
};

const ICON_SIZE = 20;

export function ClearNotificationsButton({ onPress }: ClearNotificationsButtonProps) {
  return (
    <PressableOpacity
      accessibilityRole="button"
      accessibilityLabel="Clear all notifications"
      hitSlop={getHitSlop(ICON_SIZE)}
      onPress={onPress}
    >
      <Icon name="trash" size={ICON_SIZE} color="text" />
    </PressableOpacity>
  );
}
