'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getSupabase } from '@/lib/supabase';
import { SlotType } from '@/types';
import { toast } from 'sonner';

interface ConfirmPayload {
  date: string;
  slot_type: SlotType;
  show_id: string;
  performance_id: string;
}

export function useConfirmMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: ConfirmPayload) => {
      const supabase = getSupabase();
      const { error } = await supabase.from('slot_confirmations').insert(payload);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['confirmations'] });
      toast.success('Show confirmado');
    },
    onError: () => toast.error('Error al confirmar el show'),
  });
}
