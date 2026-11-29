import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { AppHeader, AppRefreshControl, QueryFallback, Screen, UrlBar } from '@/components/ui';
import { APP_NAME, WEB_HOST } from '@/constants/app';
import { useSafeBottomPadding } from '@/hooks/use-safe-bottom-padding';

import { useContentPage } from '../api/content-queries';
import { ContentPageArticle } from '../components/content-page-article';
import { CONTENT_PAGE_NOT_FOUND_MESSAGE } from '../constants';

export function ContentPageScreen() {
  const { slug } = useLocalSearchParams<{ slug?: string }>();
  const bottomPadding = useSafeBottomPadding(20);
  const pageQuery = useContentPage(slug);
  const page = pageQuery.data;

  return (
    <Screen>
      <AppHeader title={page?.title ?? APP_NAME} />
      <UrlBar url={page?.url ?? WEB_HOST} />
      {page ? (
        <ScrollView
          contentContainerStyle={[styles.content, { paddingBottom: bottomPadding }]}
          refreshControl={<AppRefreshControl onRefresh={pageQuery.refetch} />}
        >
          <ContentPageArticle page={page} />
        </ScrollView>
      ) : (
        <QueryFallback
          queries={[pageQuery]}
          notFoundTitle="Page not found"
          notFoundMessage={CONTENT_PAGE_NOT_FOUND_MESSAGE}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 20,
    paddingHorizontal: 18,
  },
});
