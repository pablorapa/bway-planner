'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getSupabase } from '@/lib/supabase';
import { CalendarSettings } from '@/types';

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
