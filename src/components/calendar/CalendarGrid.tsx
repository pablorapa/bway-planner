'use client';

import { useState } from 'react';
import { useCalendarSlots } from '@/hooks/useCalendarSlots';
import { DayCell } from './DayCell';
import { DateRangePicker } from './DateRangePicker';
import { DayDetailModal } from '@/components/slots/DayDetailModal';
import { Skeleton } from '@/components/ui/skeleton';
import { CalendarDay, SlotType } from '@/types';

interface Selection {
  date: string;
  /** Slot que se clickeó directamente; null = se abrió desde el fondo de la tarjeta. */
  focusedSlot: SlotType | null;
}

export function CalendarGrid() {
  const { days, isLoading, isError } = useCalendarSlots();
  const [selection, setSelection] = useState<Selection | null>(null);
  const selectedDay = selection ? (days.find((d) => d.date === selection.date) ?? null) : null;

  if (isError) {
    return <p className="text-red-500">Error al cargar el calendario. Verificá tu conexión.</p>;
  }

  return (
    <div className="space-y-6">
      <DateRangePicker />

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="h-36 rounded-lg" />
          ))}
        </div>
      ) : days.length === 0 ? (
        <p className="text-muted text-sm">No hay días en el rango seleccionado.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {days.map((day) => (
            <DayCell
              key={day.date}
              day={day}
              onClick={(d) => setSelection({ date: d.date, focusedSlot: null })}
              onSlotClick={(d, slotType) => setSelection({ date: d.date, focusedSlot: slotType })}
            />
          ))}
        </div>
      )}

      {selectedDay && selection && (
        <DayDetailModal
          day={selectedDay}
          open={!!selectedDay}
          focusedSlot={selection.focusedSlot}
          onClose={() => setSelection(null)}
        />
      )}
    </div>
  );
}
