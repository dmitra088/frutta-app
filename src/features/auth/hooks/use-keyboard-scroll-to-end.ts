import { useEffect, useRef } from 'react';
import { Keyboard, type ScrollViewInstance } from 'react-native';

export function useKeyboardScrollToEnd() {
  const scrollRef = useRef<ScrollViewInstance>(null);

  useEffect(() => {
    const subscription = Keyboard.addListener('keyboardDidShow', () => {
      scrollRef.current?.scrollToEnd({ animated: true });
    });
    return () => subscription.remove();
  }, []);

  const handleLayout = () => {
    if (Keyboard.isVisible()) {
      scrollRef.current?.scrollToEnd({ animated: true });
    }
  };

  return { scrollRef, handleLayout };
}
