import { isAfter, startOfToday, subDays } from 'date-fns';

import { toISODate } from '@/lib/format/date';

import { ORDER_HISTORY_DEFAULT_DAYS } from '../constants';
import type { DateRange } from '../types';

export type DateSelection = {
  from: Date;
  to: Date;
};

export function createDefaultDateSelection(today = startOfToday()): DateSelection {
  return { from: subDays(today, ORDER_HISTORY_DEFAULT_DAYS - 1), to: today };
}

export function toDateRange({ from, to }: DateSelection): DateRange {
  const [start, end] = isAfter(from, to) ? [to, from] : [from, to];
  return { from: toISODate(start), to: toISODate(end) };
}

export function isSameDateRange(first: DateRange, second: DateRange) {
  return first.from === second.from && first.to === second.to;
}
