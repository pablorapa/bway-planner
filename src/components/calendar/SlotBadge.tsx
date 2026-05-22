'use client';

import { cn } from '@/lib/utils';
import { CalendarDaySlot, SlotType } from '@/types';

const SLOT_LABELS: Record<SlotType, string> = {
  matinee: 'Mat',
  'pre-evening': 'Pre',
  evening: 'Eve',
};

/** Clases estáticas de color por tipo de slot — necesario para que Tailwind JIT las incluya en el bundle. */
const SLOT_CONFIRMED_CLASSES: Record<SlotType, string> = {
  matinee:      'bg-slot-matinee text-white',
  'pre-evening':'bg-slot-pre-evening text-white',
  evening:      'bg-slot-evening text-white',
};

const SLOT_PENDING_CLASSES: Record<SlotType, string> = {
  matinee:      'border border-slot-matinee text-slot-matinee bg-slot-matinee-light',
  'pre-evening':'border border-slot-pre-evening text-slot-pre-evening bg-slot-pre-evening-light',
  evening:      'border border-slot-evening text-slot-evening bg-slot-evening-light',
};

interface Props {
  slot: CalendarDaySlot;
  /** Si se pasa, el badge se vuelve interactivo y llama a esta función al hacer click. */
  onClick?: (e: React.MouseEvent) => void;
}

export function SlotBadge({ slot, onClick }: Props) {
  const interactive = onClick !== undefined;

  if (slot.status === 'confirmed' && slot.confirmation) {
    const { show } = slot.confirmation;
    return (
      <span
        role={interactive ? 'button' : undefined}
        onClick={onClick}
        title={show?.name}
        className={cn(
          'inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium truncate max-w-full',
          SLOT_CONFIRMED_CLASSES[slot.slot_type],
          interactive && 'cursor-pointer hover:opacity-80 transition-opacity'
        )}
      >
        {SLOT_LABELS[slot.slot_type]} · Confirmado
      </span>
    );
  }

  if (slot.status === 'pending') {
    return (
      <span
        role={interactive ? 'button' : undefined}
        onClick={onClick}
        className={cn(
          'inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium',
          SLOT_PENDING_CLASSES[slot.slot_type],
          interactive && 'cursor-pointer hover:opacity-80 transition-opacity'
        )}
      >
        {SLOT_LABELS[slot.slot_type]} · {slot.available_shows.length} {slot.available_shows.length !== 1 ? 'opciones' : 'opción'}
      </span>
    );
  }

  return null;
}
