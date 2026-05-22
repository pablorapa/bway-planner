'use client';

import { CalendarDaySlot, AvailableShow, SlotType } from '@/types';
import { useConfirmMutation } from '@/hooks/useConfirmMutation';
import { useUnconfirmMutation } from '@/hooks/useUnconfirmMutation';
import { ShowOptionItem } from './ShowOptionItem';
import { ConfirmedSlot } from './ConfirmedSlot';
import { Separator } from '@/components/ui/separator';

const SLOT_DISPLAY_NAMES: Record<SlotType, string> = {
  matinee: 'Matinée',
  'pre-evening': 'Pre-evening',
  evening: 'Evening',
};

interface Props {
  slot: CalendarDaySlot;
  date: string;
}

export function SlotPanel({ slot, date }: Props) {
  const confirm = useConfirmMutation();
  const unconfirm = useUnconfirmMutation();

  const handleConfirm = (item: AvailableShow) => {
    confirm.mutate({
      date,
      slot_type: slot.slot_type,
      show_id: item.show.id,
      performance_id: item.performance.id,
    });
  };

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold uppercase tracking-widest text-muted">
        {SLOT_DISPLAY_NAMES[slot.slot_type]}
      </h3>

      {slot.status === 'confirmed' && slot.confirmation ? (
        <ConfirmedSlot
          confirmation={slot.confirmation}
          onUnconfirm={(id) => unconfirm.mutate(id)}
          isLoading={unconfirm.isPending}
        />
      ) : (
        <div className="space-y-1">
          {slot.available_shows.length === 0 ? (
            <p className="text-xs text-muted italic px-3">Sin opciones disponibles</p>
          ) : (
            slot.available_shows.map((item) => (
              <ShowOptionItem
                key={item.performance.id}
                item={item}
                onConfirm={handleConfirm}
                isLoading={confirm.isPending}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}
