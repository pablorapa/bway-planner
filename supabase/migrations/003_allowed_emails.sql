-- Allowlist de emails que pueden usar la app.
-- Los emails NO se cargan en esta migración (el repo es público): se insertan
-- directo en la base con:
--   insert into allowed_emails (email) values ('alguien@gmail.com');
create table if not exists allowed_emails (
  email text primary key check (email = lower(email))
);

-- RLS sin políticas: nadie puede leer ni escribir la tabla desde la API.
alter table allowed_emails enable row level security;

-- ¿El usuario logueado está en la allowlist?
-- security definer para poder leer allowed_emails a pesar del RLS.
create or replace function public.is_allowed_user()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.allowed_emails
    where email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

revoke all on function public.is_allowed_user() from public, anon;
grant execute on function public.is_allowed_user() to authenticated;
