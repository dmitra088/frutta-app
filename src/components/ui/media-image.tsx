import { Image, type ImageContentFit } from 'expo-image';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { MediaPlaceholder } from './media-placeholder';

export type MediaImageProps = {
  uri?: string | null;
  placeholderLabel?: string;
  placeholderLabelSize?: number;
  stripeWidth?: number;
  contentFit?: ImageContentFit;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
};

export function MediaImage({
  uri,
  placeholderLabel,
  placeholderLabelSize,
  stripeWidth,
  contentFit = 'cover',
  accessibilityLabel,
  style,
}: MediaImageProps) {
  if (!uri) {
    return (
      <MediaPlaceholder
        label={placeholderLabel}
        labelSize={placeholderLabelSize}
        stripeWidth={stripeWidth}
        style={style}
      />
    );
  }

  return (
    <View style={[styles.container, style]}>
      <MediaPlaceholder stripeWidth={stripeWidth} style={StyleSheet.absoluteFill} />
      <Image
        source={{ uri }}
        contentFit={contentFit}
        transition={200}
        accessibilityLabel={accessibilityLabel}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
});
