'use client';

import { AvailableShow } from '@/types';
import { Button } from '@/components/ui/button';
import { formatTime } from '@/utils/dates';

interface Props {
  item: AvailableShow;
  onConfirm: (item: AvailableShow) => void;
  isLoading: boolean;
}

export function ShowOptionItem({ item, onConfirm, isLoading }: Props) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border bg-white px-3 py-2 gap-3">
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{item.show.name}</p>
        <p className="text-xs text-muted">
          {item.show.theater} · {formatTime(item.performance.performance_time)}
        </p>
      </div>
      <Button
        variant="success"
        size="sm"
        onClick={() => onConfirm(item)}
        disabled={isLoading}
        className="shrink-0"
      >
        {isLoading ? '...' : 'Confirmar'}
      </Button>
    </div>
  );
}
