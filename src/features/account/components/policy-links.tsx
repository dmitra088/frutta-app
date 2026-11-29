import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { PressableOpacity, Text } from '@/components/ui';
import { contentPageHref } from '@/features/content';
import { spacing } from '@/theme';

import { policyLinks } from '../constants';

const linkHitSlop = {
  top: 15,
  bottom: 15,
  left: spacing.sm,
  right: spacing.sm,
};

export function PolicyLinks() {
  const router = useRouter();

  return (
    <View style={styles.row}>
      {policyLinks.map((link) => (
        <PressableOpacity
          key={link.slug}
          accessibilityRole="link"
          hitSlop={linkHitSlop}
          onPress={() => router.push(contentPageHref(link.slug))}
        >
          <Text size={12.5} color="textHeading">
            {link.label}
          </Text>
        </PressableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    paddingTop: 16,
    paddingHorizontal: 4,
  },
});
