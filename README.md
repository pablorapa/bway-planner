# Broadway Planner

Una PWA para planificar shows de Broadway usando Next.js 15, Supabase y Tailwind CSS.

## Stack

- Next.js 15 App Router + TypeScript
- Supabase (cliente browser directo)
- Tailwind CSS + componentes UI personalizados
- TanStack Query v5
- Zustand
- date-fns
- PWA con `@serwist/next`

## Configuración

1. Copiar `.env.example` a `.env.local` en la raíz del proyecto.
2. Agregar las credenciales de Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=<tu_supabase_url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<tu_anon_key>
```

> El archivo `.env.local` ya existe en la raíz del proyecto y no debe comitearse.

## Scripts

- `npm install` — Instala dependencias.
- `npm run dev` — Inicia el servidor de desarrollo.
- `npm run build` — Genera el build de producción.
- `npm start` — Inicia la app en modo producción.

## Estructura principal

- `src/app/` — Rutas de la app y layout.
- `src/components/` — Componentes de UI, calendario, shows y slots.
- `src/hooks/` — Hooks de datos con React Query.
- `src/lib/` — Cliente Supabase y configuración de QueryClient.
- `src/types/` — Tipos TypeScript.
- `src/utils/` — Utilidades para fechas y generación de calendario.
- `public/manifest.json` — Manifest PWA.
- `src/sw.ts` — Service worker de Serwist.
- `supabase/migrations/001_initial_schema.sql` — Esquema inicial de la base de datos.

## Notas

- La app funciona como single-user sin autenticación.
- El calendario usa `calendar_settings` con un rango de fechas inicial.
- Un show confirmado se excluye de todas las otras opciones disponibles.
- Para la PWA, los íconos están en `public/icons/`.

## Deploy

Este proyecto está listo para desplegar en Vercel.

1. Empujar a GitHub.
2. Conectar el repositorio en Vercel.
3. Configurar las variables de entorno en Vercel.
