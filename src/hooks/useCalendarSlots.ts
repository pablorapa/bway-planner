'use client';

import { useMemo } from 'react';
import { useCalendarSettings } from './useCalendarSettings';
import { useShows, useAllPerformances } from './useShows';
import { useConfirmations } from './useConfirmations';
import { buildCalendarDays } from '@/utils/slots';
import { CalendarDay } from '@/types';

/**
 * Hook derivado que combina todos los datos del servidor para producir
 * el array de `CalendarDay[]` listo para renderizar.
 *
 * Orquesta cuatro queries paralelas (settings, shows, performances, confirmations)
 * y llama a `buildCalendarDays` solo cuando alguno de los datos cambia (useMemo).
 * Si cualquiera de las queries falla o está cargando, devuelve un array vacío.
 */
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
