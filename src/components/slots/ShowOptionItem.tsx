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
    <Button
      variant="ghost"
      className="w-full justify-start h-auto py-2 px-3"
      onClick={() => onConfirm(item)}
      disabled={isLoading}
    >
      <div className="text-left">
        <p className="text-sm font-medium text-foreground">{item.show.name}</p>
        <p className="text-xs text-muted">{formatTime(item.performance.performance_time)}</p>
      </div>
    </Button>
  );
}
