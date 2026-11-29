import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Button, PressableOpacity, Text } from '@/components/ui';
import { layout } from '@/theme';

const skipHitSlop = { top: 14, bottom: 14, left: layout.hitSlop, right: layout.hitSlop };

type OnboardingActionsProps = {
  onNext: () => void;
  onSkip: () => void;
  style?: StyleProp<ViewStyle>;
};

export function OnboardingActions({ onNext, onSkip, style }: OnboardingActionsProps) {
  return (
    <View style={[styles.container, style]}>
      <Button
        label="Next"
        labelSize={15}
        accessibilityHint="Continues to the login screen"
        onPress={onNext}
        style={styles.next}
      />
      <PressableOpacity
        accessibilityRole="button"
        accessibilityLabel="Skip onboarding"
        hitSlop={skipHitSlop}
        onPress={onSkip}
        style={styles.skip}
      >
        <Text size={14} weight="bold" color="primary">
          {'Skip>>'}
        </Text>
      </PressableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  next: {
    paddingVertical: 14,
    paddingHorizontal: 48,
  },
  skip: {
    marginTop: 16,
  },
});
