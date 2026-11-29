import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

export function useAccessibilityPreferences() {
  const [isReduceMotionEnabled, setReduceMotionEnabled] = useState(false);
  const [isScreenReaderEnabled, setScreenReaderEnabled] = useState(false);

  useEffect(() => {
    let isActive = true;
    const reduceMotionSubscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      setReduceMotionEnabled,
    );
    const screenReaderSubscription = AccessibilityInfo.addEventListener(
      'screenReaderChanged',
      setScreenReaderEnabled,
    );

    Promise.all([
      AccessibilityInfo.isReduceMotionEnabled(),
      AccessibilityInfo.isScreenReaderEnabled(),
    ])
      .then(([reduceMotion, screenReader]) => {
        if (isActive) {
          setReduceMotionEnabled(reduceMotion);
          setScreenReaderEnabled(screenReader);
        }
      })
      .catch(() => undefined);

    return () => {
      isActive = false;
      reduceMotionSubscription.remove();
      screenReaderSubscription.remove();
    };
  }, []);

  return { isReduceMotionEnabled, isScreenReaderEnabled };
}
