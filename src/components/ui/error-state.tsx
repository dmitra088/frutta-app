import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Button } from './button';
import { Icon } from './icon';
import { Text } from './text';

export type ErrorStateProps = {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retrying?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function ErrorState({
  title = 'Something went wrong',
  message = 'We could not load this right now. Please try again.',
  onRetry,
  retrying = false,
  style,
}: ErrorStateProps) {
  return (
    <View style={[styles.container, style]} accessibilityRole="alert">
      <Icon name="alert-circle" size={40} color="textMuted" strokeWidth={1.6} />
      <Text size={16} weight="bold" align="center" style={styles.title}>
        {title}
      </Text>
      <Text size={13} color="textMuted" align="center" lineHeight={19} style={styles.message}>
        {message}
      </Text>
      {onRetry ? (
        <Button label="Try again" loading={retrying} onPress={onRetry} style={styles.action} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  title: {
    marginTop: 14,
  },
  message: {
    marginTop: 6,
  },
  action: {
    marginTop: 20,
  },
});
