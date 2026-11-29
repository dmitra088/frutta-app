import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';
import { APP_NAME } from '@/constants/app';
import { images } from '@/constants/images';

export function FeedbackIntro() {
  return (
    <View>
      <Image
        source={images.logo}
        contentFit="contain"
        accessible
        accessibilityRole="image"
        accessibilityLabel={APP_NAME}
        style={styles.logo}
      />
      <Text size={18} weight="bold" align="center" accessibilityRole="header" style={styles.title}>
        How was your experience?
      </Text>
      <Text size={12.5} color="primaryMuted" align="center" style={styles.subtitle}>
        Your feedback keeps Frutta fresh.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 66,
    height: 66,
    alignSelf: 'center',
  },
  title: {
    marginTop: 12,
  },
  subtitle: {
    marginTop: 4,
  },
});
