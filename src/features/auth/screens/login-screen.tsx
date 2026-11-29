import { Image } from 'expo-image';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';

import { Screen, Text } from '@/components/ui';
import { APP_NAME } from '@/constants/app';
import { images } from '@/constants/images';

import { LoginForm } from '../components/login-form';
import { useKeyboardScrollToEnd } from '../hooks/use-keyboard-scroll-to-end';

export function LoginScreen() {
  const { scrollRef, handleLayout } = useKeyboardScrollToEnd();

  return (
    <Screen edges={['top', 'bottom']}>
      <KeyboardAvoidingView behavior="padding" style={styles.keyboardAvoider}>
        <ScrollView
          ref={scrollRef}
          onLayout={handleLayout}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <Image
            source={images.loginHero}
            contentFit="cover"
            accessible={false}
            style={styles.hero}
          />
          <View style={styles.body}>
            <Image
              source={images.logo}
              contentFit="contain"
              accessible
              accessibilityLabel={APP_NAME}
              style={styles.logo}
            />
            <Text
              size={20}
              weight="bold"
              color="textHeading"
              accessibilityRole="header"
              style={styles.title}
            >
              Login
            </Text>
            <LoginForm />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  keyboardAvoider: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  hero: {
    width: '100%',
    aspectRatio: 306 / 210,
  },
  body: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingBottom: 24,
    marginTop: -66,
  },
  logo: {
    width: 122,
    height: 122,
  },
  title: {
    marginTop: 8,
  },
});
