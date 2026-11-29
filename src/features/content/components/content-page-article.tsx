import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';

import type { ContentPage } from '../types';
import { ContactCard } from './contact-card';

type ContentPageArticleProps = {
  page: ContentPage;
};

export function ContentPageArticle({ page }: ContentPageArticleProps) {
  return (
    <View>
      <Text size={20} weight="bold" accessibilityRole="header">
        {page.title}
      </Text>
      <View style={styles.paragraphs}>
        {page.paragraphs.map((paragraph, index) => (
          <Text key={index} size={13} color="textHeading" lineHeight={22}>
            {paragraph}
          </Text>
        ))}
      </View>
      <ContactCard email={page.contact.email} phone={page.contact.phone} style={styles.contact} />
    </View>
  );
}

const styles = StyleSheet.create({
  paragraphs: {
    marginTop: 14,
    gap: 12,
  },
  contact: {
    marginTop: 18,
  },
});
