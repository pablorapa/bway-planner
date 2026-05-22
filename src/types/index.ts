/** Los tres turnos posibles dentro de un día. */
export type SlotType = 'matinee' | 'pre-evening' | 'evening';

/** Estado visual de un slot en el calendario. */
export type SlotStatus = 'pending' | 'confirmed' | 'empty';

/** Orden canónico en que se muestran los slots dentro de un día. */
export const SLOT_ORDER: SlotType[] = ['matinee', 'pre-evening', 'evening'];

/** Fila de la tabla `shows`. */
export interface Show {
  id: string;
  name: string;
  theater: string;
  rush_policies: string | null;
  created_at: string;
  updated_at: string;
  /** Performances embebidas; presentes cuando se hace SELECT con join. */
  performances?: ShowPerformance[];
}

/** Fila de la tabla `show_performances`. Define cuándo y en qué slot ocurre un show. */
export interface ShowPerformance {
  id: string;
  show_id: string;
  /** 0 = domingo … 6 = sábado (alineado con `date-fns` `getDay`). */
  day_of_week: number;
  performance_time: string;
  slot_type: SlotType;
}

/** Fila singleton de la tabla `calendar_settings` (id = 1). */
export interface CalendarSettings {
  id: number;
  start_date: string;
  end_date: string;
}

/** Fila de la tabla `slot_confirmations`. Representa un show reservado en un slot de un día. */
export interface SlotConfirmation {
  id: string;
  date: string;
  slot_type: SlotType;
  show_id: string;
  performance_id: string;
  confirmed_at: string;
  /** Show embebido; presente cuando se hace SELECT con join. */
  show?: Show;
  /** Performance embebida; presente cuando se hace SELECT con join. */
  performance?: ShowPerformance;
}

/** Par show + performance que representa una opción disponible para confirmar en un slot. */
export interface AvailableShow {
  show: Show;
  performance: ShowPerformance;
}

/** Estado calculado de un slot dentro de un día del calendario. */
export interface CalendarDaySlot {
  slot_type: SlotType;
  status: SlotStatus;
  /** Presente solo cuando status === 'confirmed'. */
  confirmation?: SlotConfirmation;
  /** Shows disponibles para confirmar; vacío si el slot ya está confirmado. */
  available_shows: AvailableShow[];
}

/** Representa un día del calendario con sus slots calculados. */
export interface CalendarDay {
  /** Fecha en formato 'yyyy-MM-dd'. */
  date: string;
  /** Solo incluye slots 'confirmed' o 'pending'; los 'empty' se omiten. */
  slots: CalendarDaySlot[];
}

// ─── Tipos de formulario ─────────────────────────────────────────────────────

/** Una fila de performance dentro del formulario de creación de show. */
export interface ShowFormPerformance {
  day_of_week: number;
  performance_time: string;
  slot_type: SlotType;
}

/** Valores del formulario de creación de show. */
export interface ShowFormValues {
  name: string;
  theater: string;
  rush_policies: string;
  performances: ShowFormPerformance[];
}
