# 🎭 Broadway Planner

PWA personal para planificar qué shows de Broadway ver durante un viaje. Permite gestionar un catálogo de shows con sus horarios, visualizar un calendario de días del viaje y confirmar qué show se verá en cada slot del día.

---

## Cómo funciona la app

### Flujo principal

1. **Configurar el rango de fechas** del viaje desde el calendario (por defecto: 2 al 11 de abril de 2027).
2. **Agregar shows** con su nombre, teatro, políticas de rush y los días/horarios en que tienen función (`show_performances`). Cada performance se asigna a un slot: `matinée`, `pre-evening` o `evening`.
3. **En el calendario**, cada día muestra hasta 3 slots. Al hacer click en un día se abre un panel con los shows disponibles para confirmar en cada slot.
4. **Confirmar un show** lo marca como reservado en ese slot y lo elimina de todas las demás opciones del calendario (un show solo puede verse una vez).
5. **Deshacer** una confirmación la libera, devolviendo el show al pool de disponibles.

### Reglas de negocio

| Regla | Implementación |
|---|---|
| Un show se ve **una sola vez** en todo el viaje | `UNIQUE(show_id)` en `slot_confirmations` |
| Cada slot de un día solo puede tener **un show** | `UNIQUE(date, slot_type)` en `slot_confirmations` |
| Un show aparece disponible solo si tiene función ese **día de la semana** | Filtro por `day_of_week` en `getAvailableShows` |
| Los slots vacíos (sin shows posibles) **no se muestran** | `buildCalendarDays` filtra slots con `status === 'empty'` |

---

## Tech Stack

| Tecnología | Rol |
|---|---|
| **Next.js 15 App Router** | Framework full-stack, rutas y SSR |
| **TypeScript** | Tipado estático en todo el proyecto |
| **Supabase JS v2** | Base de datos PostgreSQL (cliente browser directo, sin auth) |
| **TanStack Query v5** | Cache y sincronización de server state |
| **Tailwind CSS v3** | Estilos utilitarios con tokens de color personalizados |
| **date-fns** | Manipulación de fechas con locale español |
| **sonner** | Notificaciones toast |
| **@serwist/next** | Service worker para PWA (NetworkFirst para Supabase) |

---

## Estructura del proyecto

```
src/
├── app/                    # Rutas Next.js (App Router)
│   ├── layout.tsx          # Layout raíz: nav sticky + Providers
│   ├── page.tsx            # Página principal → CalendarGrid
│   └── shows/
│       ├── page.tsx        # Lista de shows
│       └── new/page.tsx    # Formulario de nuevo show
│
├── components/
│   ├── calendar/
│   │   ├── CalendarGrid.tsx      # Grilla principal + DateRangePicker
│   │   ├── DayCell.tsx           # Tarjeta de un día con badges de slots
│   │   ├── SlotBadge.tsx         # Pill verde (confirmado) o ámbar (pendiente)
│   │   └── DateRangePicker.tsx   # Inputs de fecha + botón guardar
│   ├── slots/
│   │   ├── DayDetailModal.tsx    # Dialog al clickear un día
│   │   ├── SlotPanel.tsx         # Panel de un slot: confirmado o lista de opciones
│   │   ├── ShowOptionItem.tsx    # Fila clickeable para confirmar un show
│   │   └── ConfirmedSlot.tsx     # Box verde con show confirmado + botón deshacer
│   ├── shows/
│   │   ├── ShowList.tsx          # Lista de shows con skeleton y estado vacío
│   │   ├── ShowCard.tsx          # Tarjeta de show con performances y rush policies
│   │   └── ShowForm.tsx          # Formulario de creación con filas dinámicas por día
│   ├── providers/
│   │   └── Providers.tsx         # QueryClientProvider + Toaster
│   └── ui/                       # Componentes base (Button, Input, Badge, etc.)
│
├── hooks/                  # Lógica de datos (React Query)
│   ├── useCalendarSlots.ts # Hook derivado: combina todos los datos → CalendarDay[]
│   ├── useCalendarSettings.ts
│   ├── useShows.ts
│   ├── useConfirmations.ts
│   ├── useConfirmMutation.ts
│   └── useUnconfirmMutation.ts
│
├── utils/
│   ├── slots.ts            # getAvailableShows + buildCalendarDays (lógica central)
│   └── dates.ts            # Helpers de fecha con date-fns
│
├── types/index.ts          # Todos los tipos e interfaces TypeScript
├── lib/
│   ├── supabase.ts         # Singleton del cliente Supabase (solo browser)
│   └── queryClient.ts      # Instancia de QueryClient con staleTime 30s
└── sw.ts                   # Service worker: NetworkFirst para URLs de Supabase

supabase/
└── migrations/
    ├── 001_initial_schema.sql     # Tablas: shows, show_performances, calendar_settings, slot_confirmations
    └── 002_add_slot_uniqueness.sql # UNIQUE(date, slot_type) en slot_confirmations
```

---

## Base de datos (Supabase PostgreSQL)

```
calendar_settings (singleton id=1)
  start_date, end_date

shows
  id (uuid), name, theater, rush_policies, created_at, updated_at

show_performances
  id (uuid), show_id → shows, day_of_week (0-6), performance_time, slot_type

slot_confirmations
  id (uuid), date, slot_type, show_id → shows, performance_id → show_performances
  UNIQUE(show_id)           ← un show solo se confirma una vez globalmente
  UNIQUE(date, slot_type)   ← un slot de un día solo tiene un show
```

Todos los FK usan `ON DELETE CASCADE`.

---

## Setup local

### Requisitos
- Node.js ≥ 18
- Proyecto en [Supabase](https://supabase.com) con el schema creado

### Pasos

```bash
# 1. Clonar e instalar
git clone https://github.com/pablorapa/bway-planner.git
cd bway-planner
npm install

# 2. Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local con las credenciales de Supabase

# 3. Ejecutar las migraciones en el SQL Editor de Supabase
#    supabase/migrations/001_initial_schema.sql
#    supabase/migrations/002_add_slot_uniqueness.sql

# 4. Levantar el servidor de desarrollo
npm run dev
```

La app estará disponible en `http://localhost:3000`.

### Variables de entorno

| Variable | Descripción |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto Supabase (ej. `https://xxxx.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Anon key pública del proyecto |

> ⚠️ La URL **no** debe incluir `/rest/v1` ni ningún path extra.

---

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo (PWA deshabilitada) |
| `npm run build` | Build de producción (genera service worker) |
| `npm start` | Servidor de producción |
| `npm run lint` | ESLint |

---

## Despliegue (Vercel)

El proyecto está configurado para desplegarse en Vercel conectado al repositorio de GitHub. Al hacer push a `main` el deploy se activa automáticamente.

Las variables `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` deben estar configuradas en el dashboard de Vercel → Settings → Environment Variables.

- Para la PWA, los íconos están en `public/icons/`.

## Deploy

Este proyecto está listo para desplegar en Vercel.

1. Empujar a GitHub.
2. Conectar el repositorio en Vercel.
3. Configurar las variables de entorno en Vercel.
