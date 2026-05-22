'use client';

import { useQuery } from '@tanstack/react-query';
import { getSupabase } from '@/lib/supabase';
import { SlotConfirmation } from '@/types';

export function useConfirmations() {
  return useQuery<SlotConfirmation[]>({
    queryKey: ['confirmations'],
    queryFn: async () => {
      const supabase = getSupabase();
      const { data, error } = await supabase
        .from('slot_confirmations')
        .select('*, show:shows(*), performance:show_performances(*)');
      if (error) throw error;
      return data ?? [];
    },
  });
}
