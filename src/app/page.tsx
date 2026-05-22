import { CalendarGrid } from '@/components/calendar/CalendarGrid';

export default function HomePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-foreground">Calendario</h1>
      <CalendarGrid />
    </div>
  );
}
