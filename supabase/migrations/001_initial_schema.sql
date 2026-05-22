create extension if not exists "pgcrypto";

create table if not exists calendar_settings (
  id serial primary key,
  start_date date not null,
  end_date date not null
);

insert into calendar_settings (id, start_date, end_date)
values (1, '2027-04-02', '2027-04-11')
on conflict (id) do nothing;

create table if not exists shows (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  theater text not null,
  rush_policies text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists show_performances (
  id uuid primary key default gen_random_uuid(),
  show_id uuid not null references shows(id) on delete cascade,
  day_of_week integer not null check (day_of_week between 0 and 6),
  performance_time time not null,
  slot_type text not null check (slot_type in ('matinee','pre-evening','evening'))
);

create table if not exists slot_confirmations (
  id uuid primary key default gen_random_uuid(),
  date date not null,
  slot_type text not null check (slot_type in ('matinee','pre-evening','evening')),
  show_id uuid not null references shows(id) on delete cascade,
  performance_id uuid not null references show_performances(id) on delete cascade,
  confirmed_at timestamptz not null default now(),
  unique (show_id)
);
