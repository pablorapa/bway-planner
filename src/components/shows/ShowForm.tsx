'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { ShowFormValues, SlotType, SLOT_ORDER } from '@/types';
import { useCreateShow, useUpdateShow } from '@/hooks/useShows';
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

const emptyForm: ShowFormValues = {
  name: '',
  theater: '',
  rush_policies: '',
  performances: [],
};

interface ShowFormProps {
  /** Si se pasa, el form opera en modo edición usando useUpdateShow. */
  showId?: string;
  initialValues?: ShowFormValues;
}

export function ShowForm({ showId, initialValues }: ShowFormProps) {
  const isEditMode = !!showId;

  const [form, setForm] = useState<ShowFormValues>(() => initialValues ?? emptyForm);
  const [selectedDays, setSelectedDays] = useState<Record<number, boolean>>(() => {
    const init = initialValues ?? emptyForm;
    const days: Record<number, boolean> = {};
    init.performances.forEach((p) => { days[p.day_of_week] = true; });
    return days;
  });

  const router = useRouter();
  const createShow = useCreateShow();
  const updateShow = useUpdateShow();
  const isPending = isEditMode ? updateShow.isPending : createShow.isPending;

  const handleCheckbox = (day: number) => {
    setSelectedDays((prev) => {
      const isNowChecked = !prev[day];
      if (!isNowChecked) {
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
      return { ...prev, [day]: isNowChecked };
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
    const dayPerformances = form.performances.filter((p) => p.day_of_week === day);
    const usedSlots = new Set(dayPerformances.map((p) => p.slot_type));
    // Elige automáticamente el primer slot libre (matinee → pre-evening → evening)
    const nextSlot = SLOT_ORDER.find((s) => !usedSlots.has(s));
    if (!nextSlot) return; // los 3 slots ya están cubiertos
    setForm((prev) => ({
      ...prev,
      performances: [...prev.performances, { day_of_week: day, performance_time: '19:00', slot_type: nextSlot }],
    }));
  };

  const removePerformance = (globalIndex: number) => {
    setForm((prev) => {
      const removedDay = prev.performances[globalIndex]?.day_of_week;
      const performances = prev.performances.filter((_, idx) => idx !== globalIndex);
      // Si el día queda sin performances, desmarcarlo
      if (removedDay !== undefined && !performances.some((p) => p.day_of_week === removedDay)) {
        setSelectedDays((sd) => ({ ...sd, [removedDay]: false }));
      }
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

    if (isEditMode) {
      updateShow.mutate({ showId, values: form }, {
        onSuccess: () => router.push('/shows'),
      });
    } else {
      createShow.mutate(form, {
        onSuccess: () => router.push('/shows'),
      });
    }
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
            const usedSlotSet = new Set(dayPerformances.map((p) => p.slot_type));
            const allSlotsTaken = SLOT_ORDER.every((s) => usedSlotSet.has(s));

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
                    {dayPerformances.map((performance, localIndex) => {
                      const globalIndex = form.performances.findIndex(
                        (perf) => perf === performance
                      );
                      // Slots disponibles para este selector: todos menos los usados por otras filas del mismo día
                      const otherSlots = new Set(
                        dayPerformances.filter((_, i) => i !== localIndex).map((p) => p.slot_type)
                      );
                      return (
                        <div key={localIndex} className="grid gap-2 sm:grid-cols-[1fr_auto] items-end">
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
                                {SLOT_OPTIONS
                                  .filter((opt) => !otherSlots.has(opt.value))
                                  .map((option) => (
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

                    {!allSlotsTaken && (
                      <Button type="button" variant="ghost" size="sm" onClick={() => addPerformance(day.value)}>
                        + Agregar otra performance
                      </Button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <Button type="submit" disabled={isPending}>
        {isPending ? 'Guardando...' : isEditMode ? 'Guardar cambios' : 'Guardar show'}
      </Button>
    </form>
  );
}

