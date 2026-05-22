'use client';

import { useMemo } from 'react';
import { useCalendarSettings } from './useCalendarSettings';
import { useShows, useAllPerformances } from './useShows';
import { useConfirmations } from './useConfirmations';
import { buildCalendarDays } from '@/utils/slots';
import { CalendarDay } from '@/types';

export function useCalendarSlots(): {
  days: CalendarDay[];
  isLoading: boolean;
  isError: boolean;
} {
  const settings = useCalendarSettings();
  const shows = useShows();
  const performances = useAllPerformances();
  const confirmations = useConfirmations();

  const isLoading =
    settings.isLoading || shows.isLoading ||
    performances.isLoading || confirmations.isLoading;
  const isError =
    settings.isError || shows.isError ||
    performances.isError || confirmations.isError;

  const days = useMemo(() => {
    if (isLoading || isError || !settings.data) return [];
    return buildCalendarDays(
      settings.data.start_date,
      settings.data.end_date,
      shows.data ?? [],
      performances.data ?? [],
      confirmations.data ?? []
    );
  }, [settings.data, shows.data, performances.data, confirmations.data, isLoading, isError]);

  return { days, isLoading, isError };
}
