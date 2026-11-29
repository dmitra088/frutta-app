import { useEffect, useEffectEvent } from 'react';

type UseAutoAdvanceOptions = {
  enabled: boolean;
  delayMs: number;
  resetKey: number;
  onAdvance: () => void;
};

export function useAutoAdvance({ enabled, delayMs, resetKey, onAdvance }: UseAutoAdvanceOptions) {
  const advance = useEffectEvent(onAdvance);

  useEffect(() => {
    if (!enabled) {
      return;
    }
    const timer = setTimeout(() => advance(), delayMs);
    return () => clearTimeout(timer);
  }, [enabled, delayMs, resetKey]);
}
