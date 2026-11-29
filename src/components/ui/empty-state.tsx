import { Image, type ImageSource } from 'expo-image';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { images } from '@/constants/images';

import { Button } from './button';
import { Text } from './text';

export type EmptyStateProps = {
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  image?: ImageSource | number;
  style?: StyleProp<ViewStyle>;
};

export function EmptyState({
  title,
  message,
  actionLabel,
  onAction,
  image = images.noService,
  style,
}: EmptyStateProps) {
  return (
    <View style={[styles.container, style]}>
      <Image source={image} contentFit="contain" style={styles.image} accessible={false} />
      <Text
        size={17}
        weight="medium"
        align="center"
        accessibilityRole="header"
        style={styles.title}
      >
        {title}
      </Text>
      {message ? (
        <Text size={13} color="textMuted" align="center" lineHeight={19.5} style={styles.message}>
          {message}
        </Text>
      ) : null}
      {actionLabel && onAction ? (
        <Button
          label={actionLabel}
          shape="rounded"
          labelSize={16}
          onPress={onAction}
          style={styles.action}
        />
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
  image: {
    width: '100%',
    maxWidth: 230,
    aspectRatio: 1,
  },
  title: {
    marginTop: 18,
  },
  message: {
    marginTop: 6,
  },
  action: {
    marginTop: 24,
    paddingVertical: 14,
    paddingHorizontal: 30,
  },
});
