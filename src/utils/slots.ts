import { Show, ShowPerformance, SlotConfirmation, SlotType, SlotStatus,
         CalendarDay, CalendarDaySlot, AvailableShow, SLOT_ORDER } from '@/types';
import { getDatesInRange, getDayOfWeek } from './dates';

export function getAvailableShows(
  dateStr: string,
  slotType: SlotType,
  shows: Show[],
  performances: ShowPerformance[],
  confirmations: SlotConfirmation[]
): AvailableShow[] {
  const dayOfWeek = getDayOfWeek(dateStr);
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
