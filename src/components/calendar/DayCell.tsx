'use client';

import { Card } from '@/components/ui/card';
import { CalendarDay, CalendarDaySlot, SlotType } from '@/types';
import { formatDisplayDate } from '@/utils/dates';

interface Props {
  day: CalendarDay;
  onClick: (day: CalendarDay) => void;
  onSlotClick: (day: CalendarDay, slotType: SlotType) => void;
}

const SLOT_NAMES: Record<SlotType, string> = {
  matinee: 'Matinée',
  'pre-evening': 'Pre-evening',
  evening: 'Evening',
};

// Estilos para slot pendiente: fondo suave + texto en el color del slot
const SLOT_PENDING_STYLES: Record<SlotType, string> = {
  matinee:       'bg-slot-matinee-light text-slot-matinee',
  'pre-evening': 'bg-slot-pre-evening-light text-slot-pre-evening',
  evening:       'bg-slot-evening-light text-slot-evening',
};

// Estilos para slot confirmado: fondo sólido + texto blanco
const SLOT_CONFIRMED_STYLES: Record<SlotType, string> = {
  matinee:       'bg-slot-matinee text-white',
  'pre-evening': 'bg-slot-pre-evening text-white',
  evening:       'bg-slot-evening text-white',
};

interface SlotRowProps {
  slot: CalendarDaySlot;
  onClick: (e: React.MouseEvent) => void;
}

function SlotRow({ slot, onClick }: SlotRowProps) {
  const isConfirmed = slot.status === 'confirmed';
  const styleClass = isConfirmed
    ? SLOT_CONFIRMED_STYLES[slot.slot_type]
    : SLOT_PENDING_STYLES[slot.slot_type];

  const detail = isConfirmed
    ? (slot.confirmation?.show?.name ?? '—')
    : `${slot.available_shows.length} ${slot.available_shows.length !== 1 ? 'opciones disponibles' : 'opción disponible'}`;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left rounded-lg px-3 py-2 transition-opacity hover:opacity-85 ${styleClass}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold">{SLOT_NAMES[slot.slot_type]}</span>
        <span className="text-xs font-medium opacity-80">
          {isConfirmed ? 'Confirmado' : 'Pendiente'}
        </span>
      </div>
      <p className="text-right text-[11px] mt-0.5 opacity-75 truncate">{detail}</p>
    </button>
  );
}

export function DayCell({ day, onClick, onSlotClick }: Props) {
  const hasActivity = day.slots.length > 0;

  return (
    <Card
      onClick={() => onClick(day)}
      className={`p-3 cursor-pointer transition-shadow hover:shadow-md ${
        hasActivity ? 'border-border' : 'border-dashed opacity-60'
      }`}
    >
      <p className="text-xs font-semibold text-foreground capitalize mb-2">
        {formatDisplayDate(day.date)}
      </p>
      <div className="flex flex-col gap-2">
        {day.slots.map((slot) => (
          <SlotRow
            key={slot.slot_type}
            slot={slot}
            onClick={(e) => {
              e.stopPropagation();
              onSlotClick(day, slot.slot_type);
            }}
          />
        ))}
        {!hasActivity && (
          <p className="text-xs text-muted italic">Sin shows</p>
        )}
      </div>
    </Card>
  );
}
