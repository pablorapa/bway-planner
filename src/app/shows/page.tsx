import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShowList } from '@/components/shows/ShowList';

export default function ShowsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Shows</h1>
        <Button asChild>
          <Link href="/shows/new">+ Agregar show</Link>
        </Button>
      </div>
      <ShowList />
    </div>
  );
}
