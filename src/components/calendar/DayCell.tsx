'use client';

import { Card } from '@/components/ui/card';
import { CalendarDay } from '@/types';
import { formatDisplayDate } from '@/utils/dates';
import { SlotBadge } from './SlotBadge';

interface Props {
  day: CalendarDay;
  onClick: (day: CalendarDay) => void;
}

export function DayCell({ day, onClick }: Props) {
  const hasActivity = day.slots.length > 0;

  return (
    <Card
      onClick={() => onClick(day)}
      className={`
        p-3 cursor-pointer transition-shadow hover:shadow-md min-h-[100px]
        ${hasActivity ? 'border-border' : 'border-dashed opacity-60'}
      `}
    >
      <p className="text-xs font-medium text-muted mb-2">{formatDisplayDate(day.date)}</p>
      <div className="flex flex-col gap-1">
        {day.slots.map((slot) => (
          <SlotBadge key={slot.slot_type} slot={slot} />
        ))}
        {!hasActivity && (
          <p className="text-xs text-muted italic">Sin shows</p>
        )}
      </div>
    </Card>
  );
}
