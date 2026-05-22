'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { CalendarDay } from '@/types';
import { formatDisplayDate } from '@/utils/dates';
import { SlotPanel } from './SlotPanel';

interface Props {
  day: CalendarDay;
  open: boolean;
  onClose: () => void;
}

export function DayDetailModal({ day, open, onClose }: Props) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-surface">
        <DialogHeader>
          <DialogTitle className="capitalize">{formatDisplayDate(day.date)}</DialogTitle>
        </DialogHeader>

        {day.slots.length === 0 ? (
          <p className="text-sm text-muted">No hay shows disponibles para este día.</p>
        ) : (
          <div className="space-y-4 mt-2">
            {day.slots.map((slot, i) => (
              <div key={slot.slot_type}>
                <SlotPanel slot={slot} date={day.date} />
                {i < day.slots.length - 1 && <Separator className="mt-4" />}
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
