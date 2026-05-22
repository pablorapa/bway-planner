'use client';

import { useState } from 'react';
import { useCalendarSlots } from '@/hooks/useCalendarSlots';
import { DayCell } from './DayCell';
import { DateRangePicker } from './DateRangePicker';
import { DayDetailModal } from '@/components/slots/DayDetailModal';
import { Skeleton } from '@/components/ui/skeleton';
import { CalendarDay } from '@/types';

export function CalendarGrid() {
  const { days, isLoading, isError } = useCalendarSlots();
  const [selectedDay, setSelectedDay] = useState<CalendarDay | null>(null);

  if (isError) {
    return <p className="text-red-500">Error al cargar el calendario. Verificá tu conexión.</p>;
  }

  return (
    <div className="space-y-6">
      <DateRangePicker />

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-lg" />
          ))}
        </div>
      ) : days.length === 0 ? (
        <p className="text-muted text-sm">No hay días en el rango seleccionado.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {days.map((day) => (
            <DayCell key={day.date} day={day} onClick={setSelectedDay} />
          ))}
        </div>
      )}

      {selectedDay && (
        <DayDetailModal
          day={selectedDay}
          open={!!selectedDay}
          onClose={() => setSelectedDay(null)}
        />
      )}
    </div>
  );
}
