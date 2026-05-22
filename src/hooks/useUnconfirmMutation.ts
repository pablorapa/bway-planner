'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getSupabase } from '@/lib/supabase';
import { toast } from 'sonner';

/**
 * Mutación para deshacer una confirmación.
 * Elimina la fila de `slot_confirmations` por id, liberando el show
 * y el slot para poder ser asignados de nuevo. Invalida `confirmations` al completarse.
 */
export function useUnconfirmMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (confirmationId: string) => {
      const supabase = getSupabase();
      const { error } = await supabase
        .from('slot_confirmations')
        .delete()
        .eq('id', confirmationId);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['confirmations'] });
      toast.info('Confirmación eliminada');
    },
    onError: () => toast.error('Error al deshacer la confirmación'),
  });
}
