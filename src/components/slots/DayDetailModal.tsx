'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { CalendarDay, SlotType } from '@/types';
import { formatDisplayDate } from '@/utils/dates';
import { SlotPanel } from './SlotPanel';

interface Props {
  day: CalendarDay;
  open: boolean;
  onClose: () => void;
  /** Cuando se viene de un click en un slot badge, solo muestra ese slot. Null = todos. */
  focusedSlot?: SlotType | null;
}

export function DayDetailModal({ day, open, onClose, focusedSlot }: Props) {
  const visibleSlots = focusedSlot
    ? day.slots.filter((s) => s.slot_type === focusedSlot)
    : day.slots;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-surface">
        <DialogHeader>
          <DialogTitle className="capitalize">{formatDisplayDate(day.date)}</DialogTitle>
        </DialogHeader>

        {visibleSlots.length === 0 ? (
          <p className="text-sm text-muted">No hay shows disponibles para este slot.</p>
        ) : (
          <div className="space-y-4 mt-2">
            {visibleSlots.map((slot, i) => (
              <div key={slot.slot_type}>
                <SlotPanel slot={slot} date={day.date} />
                {i < visibleSlots.length - 1 && <Separator className="mt-4" />}
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
