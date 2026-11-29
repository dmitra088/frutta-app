import { Image } from 'expo-image';
import { ScrollView, StyleSheet } from 'react-native';

import { AppRefreshControl, Screen } from '@/components/ui';
import { images } from '@/constants/images';
import { radii } from '@/theme';

import { HomeHeader } from '../components/home-header';
import { HomeTileGrid } from '../components/home-tile-grid';
import { useHomeRefresh } from '../hooks/use-home-refresh';

const PROMO_BANNER_LABEL = 'Made with love Murukku, use code 2DF3UWDF for 30% discount';
const OFFER_BANNER_LABEL = 'Healthy snacks for work';

export function HomeScreen() {
  const refreshHome = useHomeRefresh();

  return (
    <Screen>
      <HomeHeader />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        refreshControl={<AppRefreshControl onRefresh={refreshHome} />}
      >
        <Image
          source={images.promoBanner}
          contentFit="cover"
          accessible
          accessibilityRole="image"
          accessibilityLabel={PROMO_BANNER_LABEL}
          style={styles.promoBanner}
        />
        <HomeTileGrid />
        <Image
          source={images.offerBanner}
          contentFit="cover"
          accessible
          accessibilityRole="image"
          accessibilityLabel={OFFER_BANNER_LABEL}
          style={styles.offerBanner}
        />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 14,
    paddingHorizontal: 14,
  },
  promoBanner: {
    width: '100%',
    aspectRatio: 278 / 102,
    borderRadius: radii.lg,
  },
  offerBanner: {
    width: '100%',
    aspectRatio: 278 / 76,
    borderRadius: radii.md,
    marginTop: 16,
    marginBottom: 14,
  },
});
