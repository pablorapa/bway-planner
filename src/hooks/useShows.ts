'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getSupabase } from '@/lib/supabase';
import { Show, ShowPerformance, ShowFormValues } from '@/types';
import { toast } from 'sonner';

export function useShows() {
  return useQuery<Show[]>({
    queryKey: ['shows'],
    queryFn: async () => {
      const supabase = getSupabase();
      const { data, error } = await supabase
        .from('shows')
        .select('*, performances:show_performances(*)')
        .order('name');
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useAllPerformances() {
  return useQuery<ShowPerformance[]>({
    queryKey: ['performances'],
    queryFn: async () => {
      const supabase = getSupabase();
      const { data, error } = await supabase
        .from('show_performances')
        .select('*');
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useCreateShow() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (values: ShowFormValues) => {
      const supabase = getSupabase();
      const { data: show, error: showError } = await supabase
        .from('shows')
        .insert({
          name: values.name,
          theater: values.theater,
          rush_policies: values.rush_policies || null,
        })
        .select()
        .single();
      if (showError) throw showError;

      if (values.performances.length > 0) {
        const perfs = values.performances.map((p) => ({ ...p, show_id: show.id }));
        const supabase = getSupabase();
        const { error: perfError } = await supabase.from('show_performances').insert(perfs);
        if (perfError) throw perfError;
      }
      return show;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['shows'] });
      qc.invalidateQueries({ queryKey: ['performances'] });
      toast.success('Show agregado correctamente');
    },
    onError: () => toast.error('Error al guardar el show'),
  });
}

export function useDeleteShow() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (showId: string) => {
      const supabase = getSupabase();
      const { error } = await supabase.from('shows').delete().eq('id', showId);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['shows'] });
      qc.invalidateQueries({ queryKey: ['performances'] });
      qc.invalidateQueries({ queryKey: ['confirmations'] });
      toast.success('Show eliminado');
    },
    onError: () => toast.error('Error al eliminar el show'),
  });
}
