import { addDays, isSameDay, startOfToday } from 'date-fns';
import { useEffect, useEffectEvent, useState } from 'react';
import { AppState } from 'react-native';

import { toISODate } from '@/lib/format/date';

import { createDefaultDateSelection, isSameDateRange, toDateRange } from '../utils/date-range';

const DAY_ROLLOVER_GRACE_MS = 1_000;

export function useOrderHistoryFilter() {
  const [today, setToday] = useState(startOfToday);
  const [from, setFrom] = useState(() => createDefaultDateSelection(today).from);
  const [to, setTo] = useState(today);
  const [range, setRange] = useState(() => toDateRange({ from, to }));
  const draftRange = toDateRange({ from, to });

  const syncToday = useEffectEvent(() => {
    const current = startOfToday();
    if (isSameDay(current, today)) {
      return;
    }
    setToday(current);
    if (range.to === toISODate(today)) {
      const defaults = createDefaultDateSelection(current);
      setFrom(defaults.from);
      setTo(defaults.to);
      setRange(toDateRange(defaults));
    }
  });

  useEffect(() => {
    const rolloverDelayMs = addDays(today, 1).getTime() - Date.now() + DAY_ROLLOVER_GRACE_MS;
    const timeout = setTimeout(() => syncToday(), rolloverDelayMs);
    const subscription = AppState.addEventListener('change', (status) => {
      if (status === 'active') {
        syncToday();
      }
    });
    return () => {
      clearTimeout(timeout);
      subscription.remove();
    };
  }, [today]);

  return {
    from,
    to,
    latestDate: today,
    range,
    isDraftApplied: isSameDateRange(draftRange, range),
    setFrom,
    setTo,
    applyDraft: () => setRange(draftRange),
  };
}
