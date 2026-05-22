import { ShowEditWrapper } from '@/components/shows/ShowEditWrapper';

/**
 * Página de edición de un show existente.
 * Delega a ShowEditWrapper (cliente) para poder usar React Query
 * y obtener los datos del show por id.
 */
export default async function EditShowPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold text-foreground mb-6">Editar show</h1>
      <ShowEditWrapper showId={id} />
    </div>
  );
}
