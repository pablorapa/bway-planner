import { eachDayOfInterval, parseISO, format, getDay } from 'date-fns';
import { es } from 'date-fns/locale';

/**
 * Genera un array de fechas (formato 'yyyy-MM-dd') que cubren el rango
 * [startDate, endDate] inclusive.
 * Devuelve [] si endDate es anterior a startDate.
 */
export function getDatesInRange(startDate: string, endDate: string): string[] {
  const start = parseISO(startDate);
  const end = parseISO(endDate);
  if (end < start) return [];
  return eachDayOfInterval({ start, end }).map((d) => format(d, 'yyyy-MM-dd'));
}

/**
 * Devuelve el día de la semana de una fecha ISO (0 = domingo … 6 = sábado),
 * alineado con el campo `day_of_week` de `show_performances`.
 */
export function getDayOfWeek(dateStr: string): number {
  return getDay(parseISO(dateStr));
}

/**
 * Formatea una fecha ISO para mostrarla en la UI (ej. "jue 3 abr") usando locale español.
 */
export function formatDisplayDate(dateStr: string): string {
  return format(parseISO(dateStr), "EEE d MMM", { locale: es });
}

/**
 * Recorta un string de time de Postgres ('HH:MM:SS') a 'HH:MM' para mostrar en la UI.
 */
export function formatTime(time: string): string {
  return time.slice(0, 5);
}
