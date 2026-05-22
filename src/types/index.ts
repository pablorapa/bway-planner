export type SlotType = 'matinee' | 'pre-evening' | 'evening';
export type SlotStatus = 'pending' | 'confirmed' | 'empty';

export const SLOT_ORDER: SlotType[] = ['matinee', 'pre-evening', 'evening'];

export interface Show {
  id: string;
  name: string;
  theater: string;
  rush_policies: string | null;
  created_at: string;
  updated_at: string;
  performances?: ShowPerformance[];
}

export interface ShowPerformance {
  id: string;
  show_id: string;
  day_of_week: number;
  performance_time: string;
  slot_type: SlotType;
}

export interface CalendarSettings {
  id: number;
  start_date: string;
  end_date: string;
}

export interface SlotConfirmation {
  id: string;
  date: string;
  slot_type: SlotType;
  show_id: string;
  performance_id: string;
  confirmed_at: string;
  show?: Show;
  performance?: ShowPerformance;
}

export interface AvailableShow {
  show: Show;
  performance: ShowPerformance;
}

export interface CalendarDaySlot {
  slot_type: SlotType;
  status: SlotStatus;
  confirmation?: SlotConfirmation;
  available_shows: AvailableShow[];
}

export interface CalendarDay {
  date: string;
  slots: CalendarDaySlot[];
}

export interface ShowFormPerformance {
  day_of_week: number;
  performance_time: string;
  slot_type: SlotType;
}

export interface ShowFormValues {
  name: string;
  theater: string;
  rush_policies: string;
  performances: ShowFormPerformance[];
}
