import { eachDayOfInterval, parseISO, format, getDay } from 'date-fns';
import { es } from 'date-fns/locale';

export function getDatesInRange(startDate: string, endDate: string): string[] {
  const start = parseISO(startDate);
  const end = parseISO(endDate);
  if (end < start) return [];
  return eachDayOfInterval({ start, end }).map((d) => format(d, 'yyyy-MM-dd'));
}

export function getDayOfWeek(dateStr: string): number {
  return getDay(parseISO(dateStr));
}

export function formatDisplayDate(dateStr: string): string {
  return format(parseISO(dateStr), "EEE d MMM", { locale: es });
}

export function formatTime(time: string): string {
  return time.slice(0, 5);
}
