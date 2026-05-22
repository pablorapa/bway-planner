'use client';

import { useCalendarSettings, useUpdateCalendarSettings } from '@/hooks/useCalendarSettings';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';

export function DateRangePicker() {
  const { data: settings } = useCalendarSettings();
  const update = useUpdateCalendarSettings();

  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');

  useEffect(() => {
    if (settings) {
      setStart(settings.start_date);
      setEnd(settings.end_date);
    }
  }, [settings]);

  const handleSave = () => {
    if (end < start) {
      toast.error('La fecha de fin debe ser posterior a la de inicio');
      return;
    }
    update.mutate({ start_date: start, end_date: end });
  };

  return (
    <div className="flex flex-wrap items-end gap-3 p-4 bg-surface border border-border rounded-lg">
      <div>
        <Label className="text-xs text-muted">Desde</Label>
        <Input type="date" value={start} onChange={(e) => setStart(e.target.value)} className="w-40" />
      </div>
      <div>
        <Label className="text-xs text-muted">Hasta</Label>
        <Input type="date" value={end} onChange={(e) => setEnd(e.target.value)} className="w-40" />
      </div>
      <Button
        onClick={handleSave}
        disabled={update.isPending}
        variant="outline"
        size="sm"
      >
        {update.isPending ? 'Guardando...' : 'Actualizar'}
      </Button>
    </div>
  );
}
