import { ShowForm } from '@/components/shows/ShowForm';

export default function NewShowPage() {
  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold text-foreground mb-6">Nuevo show</h1>
      <ShowForm />
    </div>
  );
}
