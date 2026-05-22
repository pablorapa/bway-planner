'use client';

import Link from 'next/link';
import { useShows, useDeleteShow } from '@/hooks/useShows';
import { Skeleton } from '@/components/ui/skeleton';
import { ShowCard } from './ShowCard';
import { Button } from '@/components/ui/button';

export function ShowList() {
  const showsQuery = useShows();
  const deleteShow = useDeleteShow();

  if (showsQuery.isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-28 rounded-2xl" />
        ))}
      </div>
    );
  }

  if (!showsQuery.data || showsQuery.data.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-6 text-center">
        <p className="text-sm text-muted">No hay shows cargados aún.</p>
        <Button asChild className="mt-3">
          <Link href="/shows/new">Agregar primer show</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {showsQuery.data.map((show) => (
        <ShowCard
          key={show.id}
          show={show}
          onDelete={(id) => deleteShow.mutate(id)}
          isDeleting={deleteShow.isPending}
        />
      ))}
    </div>
  );
}
