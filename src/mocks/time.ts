import { addDays, addMinutes, isWeekend, setHours, setMinutes, startOfDay } from 'date-fns';

import { toISODate } from '@/lib/format/date';

export function minutesFromNow(minutes: number) {
  return addMinutes(new Date(), minutes).toISOString();
}

export function atDayOffset(dayOffset: number, hours: number, minutes = 0) {
  return setMinutes(
    setHours(addDays(startOfDay(new Date()), dayOffset), hours),
    minutes,
  ).toISOString();
}

export function upcomingWeekdays(count: number) {
  const dates: string[] = [];
  let cursor = startOfDay(new Date());
  while (dates.length < count) {
    if (!isWeekend(cursor)) {
      dates.push(toISODate(cursor));
    }
    cursor = addDays(cursor, 1);
  }
  return dates;
}
