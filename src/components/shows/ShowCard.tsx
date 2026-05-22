'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Show, ShowPerformance } from '@/types';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { formatTime } from '@/utils/dates';

const WEEK_DAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

interface Props {
  show: Show;
  onDelete: (id: string) => void;
  isDeleting: boolean;
}

export function ShowCard({ show, onDelete, isDeleting }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const grouped: Record<number, ShowPerformance[]> = {};

  (show.performances ?? []).forEach((performance) => {
    grouped[performance.day_of_week] = grouped[performance.day_of_week] || [];
    grouped[performance.day_of_week].push(performance);
  });

  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">{show.name}</h2>
          <p className="text-sm text-muted">{show.theater}</p>
        </div>
        <div className="flex gap-2 shrink-0">
          <Button variant="outline" size="sm" asChild>
            <Link href={`/shows/${show.id}/edit`}>Editar</Link>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setDeleteOpen(true)}
            disabled={isDeleting}
          >
            Eliminar
          </Button>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {Object.keys(grouped).length === 0 ? (
          <p className="text-sm text-muted italic">No hay performances definidas.</p>
        ) : (
          Object.entries(grouped).map(([day, perfs]) => (
            <div key={day}>
              <p className="text-sm font-semibold text-foreground">{WEEK_DAYS[Number(day)]}</p>
              <ul className="mt-2 space-y-2">
                {perfs.map((performance) => (
                  <li key={performance.id} className="rounded-xl border border-border bg-white px-3 py-2 text-sm">
                    <span className="font-medium">{formatTime(performance.performance_time)}</span>
                    <span className="mx-2 text-muted">•</span>
                    <span>{performance.slot_type}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>

      {show.rush_policies ? (
        <details className="mt-4 rounded-xl border border-border bg-white p-3">
          <summary className="cursor-pointer text-sm font-medium text-foreground">Rush policies</summary>
          <p className="mt-2 text-sm text-muted whitespace-pre-line">{show.rush_policies}</p>
        </details>
      ) : null}

      {/* Dialog de confirmación de eliminación */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Eliminar show</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted mt-1">
            ¿Estás seguro que querés eliminar <span className="font-semibold text-foreground">"{show.name}"</span>?
            <br />
            También se eliminarán todas sus performances y confirmaciones. Esta acción no se puede deshacer.
          </p>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" size="sm" onClick={() => setDeleteOpen(false)}>
              Cancelar
            </Button>
            <Button
              variant="destructive"
              size="sm"
              disabled={isDeleting}
              onClick={() => {
                onDelete(show.id);
                setDeleteOpen(false);
              }}
            >
              {isDeleting ? 'Eliminando...' : 'Sí, eliminar'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
