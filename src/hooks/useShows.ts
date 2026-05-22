'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getSupabase } from '@/lib/supabase';
import { Show, ShowPerformance, ShowFormValues } from '@/types';
import { toast } from 'sonner';

/** Obtiene todos los shows con sus performances embebidas, ordenados por nombre. */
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

/**
 * Obtiene todas las performances de todos los shows como lista plana.
 * Se usa en paralelo con `useShows` para construir el calendario sin join anidado.
 */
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

/**
 * Mutación para crear un show junto con todas sus performances.
 * Usa dos inserts secuenciales: primero el show, luego las performances con el show_id generado.
 * Invalida las queries `shows` y `performances` al completarse.
 */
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

/**
 * Mutación para eliminar un show.
 * El esquema usa ON DELETE CASCADE, por lo que Supabase elimina automáticamente
 * sus `show_performances` y `slot_confirmations` asociadas.
 * Invalida las queries `shows`, `performances` y `confirmations` al completarse.
 */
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

/**
 * Mutación para actualizar un show existente.
 * Actualiza los campos del show, luego borra todas sus performances y las re-inserta.
 * Invalida `shows`, `performances` y `confirmations` al completarse (las confirmaciones
 * vinculadas a performances eliminadas quedan en cascada, por lo que hay que refrescarlas).
 */
export function useUpdateShow() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({ showId, values }: { showId: string; values: ShowFormValues }) => {
      const supabase = getSupabase();

      const { error: showError } = await supabase
        .from('shows')
        .update({
          name: values.name,
          theater: values.theater,
          rush_policies: values.rush_policies || null,
        })
        .eq('id', showId);
      if (showError) throw showError;

      // Borrar y re-insertar performances (estrategia más simple que diffing)
      const { error: deleteError } = await supabase
        .from('show_performances')
        .delete()
        .eq('show_id', showId);
      if (deleteError) throw deleteError;

      if (values.performances.length > 0) {
        const perfs = values.performances.map((p) => ({ ...p, show_id: showId }));
        const { error: perfError } = await supabase.from('show_performances').insert(perfs);
        if (perfError) throw perfError;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['shows'] });
      qc.invalidateQueries({ queryKey: ['performances'] });
      qc.invalidateQueries({ queryKey: ['confirmations'] });
      toast.success('Show actualizado');
    },
    onError: () => toast.error('Error al actualizar el show'),
  });
}
