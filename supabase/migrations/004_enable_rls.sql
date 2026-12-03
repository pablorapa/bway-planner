-- Activa RLS en todas las tablas de la app.
-- Solo usuarios autenticados cuyo email esté en allowed_emails tienen acceso.
-- El rol anon queda sin ninguna política => no ve ni modifica nada.

alter table shows               enable row level security;
alter table show_performances   enable row level security;
alter table slot_confirmations  enable row level security;
alter table calendar_settings   enable row level security;

create policy "allowlist full access" on shows
  for all to authenticated
  using ((select public.is_allowed_user()))
  with check ((select public.is_allowed_user()));

create policy "allowlist full access" on show_performances
  for all to authenticated
  using ((select public.is_allowed_user()))
  with check ((select public.is_allowed_user()));

create policy "allowlist full access" on slot_confirmations
  for all to authenticated
  using ((select public.is_allowed_user()))
  with check ((select public.is_allowed_user()));

create policy "allowlist full access" on calendar_settings
  for all to authenticated
  using ((select public.is_allowed_user()))
  with check ((select public.is_allowed_user()));
