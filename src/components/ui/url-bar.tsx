import { StyleSheet, View } from 'react-native';

import { colors } from '@/theme';

import { Icon } from './icon';
import { Text } from './text';

export type UrlBarProps = {
  url: string;
};

export function UrlBar({ url }: UrlBarProps) {
  return (
    <View style={styles.bar} accessible accessibilityLabel={`Secure page, ${url}`}>
      <Icon name="lock" size={12} color="textUrl" />
      <Text mono size={11} color="textUrl" numberOfLines={1} style={styles.url}>
        {url}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: colors.surfaceSunken,
    zIndex: 2,
  },
  url: {
    flex: 1,
  },
});
