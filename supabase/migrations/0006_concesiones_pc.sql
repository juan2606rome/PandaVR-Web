-- Concesiones de un solo uso para el inicio de sesión del PC por loopback (ADR-009).
-- Solo las toca el servidor con la clave de servicio; RLS activado sin políticas.
create table public.concesiones_pc (
  concesion_hash text primary key,
  reto text not null,
  user_id uuid not null references auth.users on delete cascade,
  email text,
  usada boolean not null default false,
  creado timestamptz default now(),
  expira timestamptz not null
);
alter table public.concesiones_pc enable row level security;
create index concesiones_pc_expira_idx on public.concesiones_pc (expira);
