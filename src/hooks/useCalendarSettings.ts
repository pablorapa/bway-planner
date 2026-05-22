'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getSupabase } from '@/lib/supabase';
import { CalendarSettings } from '@/types';

/** Obtiene la fila singleton de `calendar_settings` (id = 1) con el rango de fechas del calendario. */
export function useCalendarSettings() {
  return useQuery<CalendarSettings>({
    queryKey: ['calendar-settings'],
    queryFn: async () => {
      const supabase = getSupabase();
      const { data, error } = await supabase
        .from('calendar_settings')
        .select('*')
        .single();
      if (error) throw error;
      return data;
    },
  });
}

/**
 * Mutación para actualizar el rango de fechas del calendario.
 * Invalida la query `calendar-settings` al completarse para forzar re-renderizado.
 */
export function useUpdateCalendarSettings() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (settings: { start_date: string; end_date: string }) => {
      const supabase = getSupabase();
      const { error } = await supabase
        .from('calendar_settings')
        .update(settings)
        .eq('id', 1);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['calendar-settings'] }),
  });
}
