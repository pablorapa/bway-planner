import { Show, ShowPerformance, SlotConfirmation, SlotType, SlotStatus,
         CalendarDay, CalendarDaySlot, AvailableShow, SLOT_ORDER } from '@/types';
import { getDatesInRange, getDayOfWeek } from './dates';

/**
 * Devuelve los shows disponibles para confirmar en un slot específico de un día.
 *
 * Un show está disponible si:
 *  - Tiene al menos una `ShowPerformance` para ese día de la semana y ese slotType.
 *  - No está ya confirmado en ningún otro slot/día (regla global: un show solo puede
 *    confirmarse una vez en todo el calendario, independientemente de la fecha).
 *
 * @param dateStr   - Fecha del día en formato 'yyyy-MM-dd'.
 * @param slotType  - Slot a evaluar ('matinee' | 'pre-evening' | 'evening').
 * @param shows     - Todos los shows cargados.
 * @param performances - Todas las performances cargadas.
 * @param confirmations - Todas las confirmaciones activas.
 */
export function getAvailableShows(
  dateStr: string,
  slotType: SlotType,
  shows: Show[],
  performances: ShowPerformance[],
  confirmations: SlotConfirmation[]
): AvailableShow[] {
  const dayOfWeek = getDayOfWeek(dateStr);
  // IDs de shows ya confirmados en cualquier fecha/slot (exclusión global)
  const confirmedShowIds = new Set(confirmations.map((c) => c.show_id));

  return performances
    .filter((p) =>
      p.day_of_week === dayOfWeek &&
      p.slot_type === slotType &&
      !confirmedShowIds.has(p.show_id)
    )
    .map((p) => {
      const show = shows.find((s) => s.id === p.show_id);
      if (!show) return null;
      return { show, performance: p };
    })
    .filter((item): item is AvailableShow => item !== null);
}

/**
 * Construye el array de `CalendarDay` que representa el estado completo del calendario.
 *
 * Para cada fecha del rango, genera hasta 3 slots (matinée / pre-evening / evening).
 * Los slots sin shows disponibles y sin confirmación se filtran para no generar ruido visual.
 *
 * Estado de cada slot:
 *  - 'confirmed' → hay una entrada en `slot_confirmations` para esa (fecha, slotType).
 *  - 'pending'   → hay al menos un show disponible para ese slot.
 *  - 'empty'     → no hay nada; el slot se omite del resultado.
 *
 * @param startDate     - Inicio del rango ('yyyy-MM-dd').
 * @param endDate       - Fin del rango ('yyyy-MM-dd').
 * @param shows         - Todos los shows.
 * @param performances  - Todas las performances.
 * @param confirmations - Todas las confirmaciones activas.
 */
export function buildCalendarDays(
  startDate: string,
  endDate: string,
  shows: Show[],
  performances: ShowPerformance[],
  confirmations: SlotConfirmation[]
): CalendarDay[] {
  const dates = getDatesInRange(startDate, endDate);

  return dates.map((date) => {
    const slots: CalendarDaySlot[] = SLOT_ORDER.map((slotType) => {
      const confirmation = confirmations.find(
        (c) => c.date === date && c.slot_type === slotType
      );

      if (confirmation) {
        return {
          slot_type: slotType,
          status: 'confirmed' as SlotStatus,
          confirmation,
          available_shows: [],
        };
      }

      const available_shows = getAvailableShows(
        date,
        slotType,
        shows,
        performances,
        confirmations
      );

      return {
        slot_type: slotType,
        status: available_shows.length > 0 ? ('pending' as SlotStatus) : ('empty' as SlotStatus),
        available_shows,
      };
    }).filter((slot) => slot.status !== 'empty');

    return { date, slots };
  });
}
