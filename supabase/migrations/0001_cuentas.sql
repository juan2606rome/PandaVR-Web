-- Cuentas, licencias, dispositivos y pagos de PandaVR.
-- Las escrituras de servidor usan SUPABASE_SERVICE_ROLE_KEY (salta RLS).

create table licencias (
  user_id uuid primary key references auth.users on delete cascade,
  plan text not null default 'gratis' check (plan in ('gratis', 'premium')),
  origen text,
  actualizado timestamptz default now()
);

create table dispositivos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  dispositivo_id text not null,
  nombre text,
  plataforma text,
  creado timestamptz default now(),
  ultimo_uso timestamptz default now(),
  revocado boolean not null default false,
  unique (user_id, dispositivo_id)
);

create table codigos_dispositivo (
  codigo text primary key,
  sondeo_hash text not null,
  dispositivo_id text not null,
  nombre text,
  plataforma text,
  estado text not null default 'pendiente' check (estado in ('pendiente', 'aprobado', 'rechazado', 'consumido')),
  user_id uuid references auth.users,
  creado timestamptz default now(),
  expira timestamptz not null
);

create table pagos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users,
  proveedor text not null check (proveedor in ('wompi', 'paypal')),
  referencia text not null,
  id_transaccion text,
  estado text not null default 'pendiente',
  monto_centavos bigint not null,
  moneda text not null,
  creado timestamptz default now(),
  actualizado timestamptz default now(),
  unique (proveedor, referencia)
);

alter table licencias enable row level security;
alter table dispositivos enable row level security;
alter table codigos_dispositivo enable row level security; -- sin políticas: solo servidor
alter table pagos enable row level security;

create policy "licencias: ver las propias" on licencias for select using (auth.uid() = user_id);
create policy "pagos: ver los propios" on pagos for select using (auth.uid() = user_id);
create policy "dispositivos: ver los propios" on dispositivos for select using (auth.uid() = user_id);
-- Revocar desde /cuenta. Solo debe cambiar `revocado`; el resto lo escribe el servidor.
create policy "dispositivos: actualizar los propios" on dispositivos for update
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- El usuario solo puede cambiar la columna `revocado` de sus dispositivos.
revoke update on dispositivos from authenticated, anon;
grant update (revocado) on dispositivos to authenticated;
