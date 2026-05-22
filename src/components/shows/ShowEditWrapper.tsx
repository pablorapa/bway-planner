'use client';

import { useShows } from '@/hooks/useShows';
import { ShowForm } from './ShowForm';
import { Skeleton } from '@/components/ui/skeleton';
import { ShowFormValues } from '@/types';

interface Props {
  showId: string;
}

/**
 * Wrapper cliente para la página de edición.
 * Espera que useShows resuelva y luego pasa los valores iniciales a ShowForm.
 */
export function ShowEditWrapper({ showId }: Props) {
  const { data: shows, isLoading } = useShows();
  const show = shows?.find((s) => s.id === showId);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 rounded-lg" />
        <Skeleton className="h-10 rounded-lg" />
        <Skeleton className="h-40 rounded-lg" />
      </div>
    );
  }

  if (!show) {
    return <p className="text-muted text-sm">Show no encontrado.</p>;
  }

  const initialValues: ShowFormValues = {
    name: show.name,
    theater: show.theater,
    rush_policies: show.rush_policies ?? '',
    performances: (show.performances ?? []).map((p) => ({
      day_of_week: p.day_of_week,
      performance_time: p.performance_time,
      slot_type: p.slot_type,
    })),
  };

  return <ShowForm showId={showId} initialValues={initialValues} />;
}
