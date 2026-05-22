'use client';

import { SlotConfirmation } from '@/types';
import { Button } from '@/components/ui/button';
import { formatTime } from '@/utils/dates';

interface Props {
  confirmation: SlotConfirmation;
  onUnconfirm: (id: string) => void;
  isLoading: boolean;
}

export function ConfirmedSlot({ confirmation, onUnconfirm, isLoading }: Props) {
  const { show, performance } = confirmation;

  return (
    <div className="flex items-center justify-between bg-confirmed/10 border border-confirmed/30 rounded-md px-3 py-2">
      <div>
        <p className="text-sm font-semibold text-foreground">{show?.name}</p>
        <p className="text-xs text-muted">
          {performance ? formatTime(performance.performance_time) : ''} · {show?.theater}
        </p>
      </div>
      <Button
        variant="ghost"
        size="sm"
        className="text-xs text-muted"
        onClick={() => onUnconfirm(confirmation.id)}
        disabled={isLoading}
        aria-label="Deshacer confirmación"
      >
        Deshacer
      </Button>
    </div>
  );
}
