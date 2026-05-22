'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { ShowFormValues, SlotType } from '@/types';
import { useCreateShow } from '@/hooks/useShows';
import { toast } from 'sonner';

const WEEK_DAYS = [
  { value: 0, label: 'Domingo' },
  { value: 1, label: 'Lunes' },
  { value: 2, label: 'Martes' },
  { value: 3, label: 'Miércoles' },
  { value: 4, label: 'Jueves' },
  { value: 5, label: 'Viernes' },
  { value: 6, label: 'Sábado' },
];

const SLOT_OPTIONS: { value: SlotType; label: string }[] = [
  { value: 'matinee', label: 'Matinée' },
  { value: 'pre-evening', label: 'Pre-evening' },
  { value: 'evening', label: 'Evening' },
];

const initialForm: ShowFormValues = {
  name: '',
  theater: '',
  rush_policies: '',
  performances: [],
};

export function ShowForm() {
  const [form, setForm] = useState<ShowFormValues>(initialForm);
  const [selectedDays, setSelectedDays] = useState<Record<number, boolean>>({});
  const router = useRouter();
  const createShow = useCreateShow();

  const handleCheckbox = (day: number) => {
    setSelectedDays((prev) => {
      const next = { ...prev, [day]: !prev[day] };
      if (!next[day]) {
        setForm((prevForm) => ({
          ...prevForm,
          performances: prevForm.performances.filter((perf) => perf.day_of_week !== day),
        }));
      } else {
        setForm((prevForm) => ({
          ...prevForm,
          performances: [...prevForm.performances, {
            day_of_week: day,
            performance_time: '19:00',
            slot_type: 'evening',
          }],
        }));
      }
      return next;
    });
  };

  const handleTimeChange = (index: number, value: string) => {
    setForm((prev) => {
      const performances = [...prev.performances];
      performances[index] = { ...performances[index], performance_time: value };
      return { ...prev, performances };
    });
  };

  const handleSlotChange = (index: number, value: SlotType) => {
    setForm((prev) => {
      const performances = [...prev.performances];
      performances[index] = { ...performances[index], slot_type: value };
      return { ...prev, performances };
    });
  };

  const addPerformance = (day: number) => {
    const dayPerformances = form.performances.filter((perf) => perf.day_of_week === day);
    if (dayPerformances.length >= 2) return;
    setForm((prev) => ({
      ...prev,
      performances: [
        ...prev.performances,
        { day_of_week: day, performance_time: '19:00', slot_type: 'evening' },
      ],
    }));
  };

  const removePerformance = (index: number) => {
    setForm((prev) => {
      const performances = prev.performances.filter((_, idx) => idx !== index);
      return { ...prev, performances };
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim() || !form.theater.trim()) {
      toast.error('El nombre y el teatro son obligatorios');
      return;
    }

    if (form.performances.length === 0) {
      toast.error('Agrega al menos una performance');
      return;
    }

    createShow.mutate(form, {
      onSuccess: () => router.push('/shows'),
    });
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label>Nombre</Label>
          <Input
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            required
          />
        </div>
        <div>
          <Label>Teatro</Label>
          <Input
            value={form.theater}
            onChange={(event) => setForm({ ...form, theater: event.target.value })}
            required
          />
        </div>
      </div>

      <div>
        <Label>Rush policies</Label>
        <Textarea
          value={form.rush_policies}
          onChange={(event) => setForm({ ...form, rush_policies: event.target.value })}
          placeholder="Opcional"
        />
      </div>

      <div className="space-y-4 p-4 border border-border rounded-lg bg-surface">
        <p className="text-sm font-semibold text-foreground">Performances</p>
        <div className="grid gap-3">
          {WEEK_DAYS.map((day) => {
            const dayPerformances = form.performances.filter((perf) => perf.day_of_week === day.value);
            return (
              <div key={day.value} className="rounded-lg border border-border p-3">
                <label className="flex items-center gap-2 text-sm text-foreground">
                  <input
                    type="checkbox"
                    checked={selectedDays[day.value] ?? dayPerformances.length > 0}
                    onChange={() => handleCheckbox(day.value)}
                    className="accent-primary"
                  />
                  {day.label}
                </label>

                {dayPerformances.length > 0 && (
                  <div className="space-y-3 mt-3">
                    {dayPerformances.map((performance, index) => {
                      const globalIndex = form.performances.findIndex(
                        (perf, idx) => perf === performance && idx >= 0
                      );
                      return (
                        <div key={index} className="grid gap-2 sm:grid-cols-[1fr_auto] items-end">
                          <div className="grid gap-2 sm:grid-cols-2">
                            <div>
                              <Label>Hora</Label>
                              <Input
                                type="time"
                                value={performance.performance_time}
                                onChange={(event) => handleTimeChange(globalIndex, event.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Slot</Label>
                              <Select
                                value={performance.slot_type}
                                onChange={(event) => handleSlotChange(globalIndex, event.target.value as SlotType)}
                              >
                                {SLOT_OPTIONS.map((option) => (
                                  <option key={option.value} value={option.value}>
                                    {option.label}
                                  </option>
                                ))}
                              </Select>
                            </div>
                          </div>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removePerformance(globalIndex)}
                          >
                            Eliminar
                          </Button>
                        </div>
                      );
                    })}

                    {dayPerformances.length < 2 && (
                      <Button type="button" variant="ghost" size="sm" onClick={() => addPerformance(day.value)}>
                        Agregar otra performance
                      </Button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <Button type="submit" disabled={createShow.isPending}>
        {createShow.isPending ? 'Guardando...' : 'Guardar show'}
      </Button>
    </form>
  );
}
