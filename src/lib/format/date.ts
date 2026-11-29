import { format, isValid, parseISO } from 'date-fns';

export type DateInput = Date | string;

export function toDate(value: DateInput) {
  return typeof value === 'string' ? parseISO(value) : value;
}

function formatWith(value: DateInput, pattern: string) {
  const date = toDate(value);
  return isValid(date) ? format(date, pattern) : '';
}

export function formatDayMonth(value: DateInput) {
  return formatWith(value, 'MMM dd');
}

export function formatFullDate(value: DateInput) {
  return formatWith(value, 'MMM dd, yyyy');
}

export function formatTime(value: DateInput) {
  return formatWith(value, 'hh:mm a');
}

export function formatOrderTimestamp(value: DateInput) {
  return formatWith(value, 'MMM dd | hh:mm a');
}

export function formatNotificationTimestamp(value: DateInput) {
  return formatWith(value, 'MMM dd HH:mm');
}

export function formatWeekdayDate(value: DateInput) {
  return formatWith(value, 'EEEE, MMM dd');
}

export function formatYear(value: DateInput) {
  return formatWith(value, 'yyyy');
}

export function toISODate(value: DateInput) {
  return formatWith(value, 'yyyy-MM-dd');
}
