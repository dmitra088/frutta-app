import { Modal, Pressable, StyleSheet, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { colors, radii, shadows } from '@/theme';

import { Button } from './button';
import { Text } from './text';

export type ConfirmDialogProps = {
  visible: boolean;
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: 'primary' | 'danger';
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmDialog({
  visible,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'primary',
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dismiss = loading ? undefined : onCancel;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={dismiss}
    >
      <View style={styles.root}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={cancelLabel}
          onPress={dismiss}
          style={styles.backdrop}
        />
        <Animated.View
          entering={ZoomIn.duration(180)}
          accessibilityViewIsModal
          accessibilityRole="alert"
          style={styles.card}
        >
          <Text size={18} weight="bold" align="center" accessibilityRole="header">
            {title}
          </Text>
          {message ? (
            <Text size={13} color="textMuted" align="center" lineHeight={19} style={styles.message}>
              {message}
            </Text>
          ) : null}
          <View style={styles.actions}>
            <Button
              label={cancelLabel}
              variant="outline"
              size="md"
              disabled={loading}
              onPress={onCancel}
              style={styles.action}
            />
            <Button
              label={confirmLabel}
              variant={tone === 'danger' ? 'danger' : 'primary'}
              size="md"
              loading={loading}
              onPress={onConfirm}
              style={styles.action}
            />
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.overlay,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: colors.surface,
    borderRadius: radii.xxl,
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 20,
    boxShadow: shadows.overlay,
  },
  message: {
    marginTop: 8,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 22,
  },
  action: {
    flex: 1,
    paddingHorizontal: 12,
  },
});
