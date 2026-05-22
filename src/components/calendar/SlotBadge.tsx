'use client';

import { Badge } from '@/components/ui/badge';
import { CalendarDaySlot } from '@/types';
import { formatTime } from '@/utils/dates';

const SLOT_LABELS = {
  matinee: 'Mat',
  'pre-evening': 'Pre',
  evening: 'Eve',
};

interface Props {
  slot: CalendarDaySlot;
}

export function SlotBadge({ slot }: Props) {
  if (slot.status === 'confirmed' && slot.confirmation) {
    const { performance, show } = slot.confirmation;
    return (
      <Badge className="bg-confirmed text-white text-xs truncate max-w-full" title={show?.name}>
        {SLOT_LABELS[slot.slot_type]} · {show?.name ?? '—'}
      </Badge>
    );
  }

  if (slot.status === 'pending') {
    return (
      <Badge variant="outline" className="border-pending text-pending text-xs">
        {SLOT_LABELS[slot.slot_type]} · {slot.available_shows.length} {slot.available_shows.length !== 1 ? 'opciones' : 'opción'}
      </Badge>
    );
  }

  return null;
}
