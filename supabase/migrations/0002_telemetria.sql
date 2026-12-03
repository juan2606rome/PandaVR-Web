-- Telemetría técnica de las apps (PC y celular). Solo el servidor escribe y lee
-- (service role); RLS activado y sin políticas. No se guarda la IP.

create table telemetria (
  id bigserial primary key,
  creado timestamptz default now(),
  instalacion uuid not null,
  user_id uuid references auth.users on delete cascade,
  origen text check (origen in ('pc', 'celular')),
  version text,
  so text,
  dispositivo text,
  tipo text check (tipo in ('inicio', 'error', 'rendimiento')),
  datos jsonb
);

create index telemetria_instalacion on telemetria (instalacion);
create index telemetria_user on telemetria (user_id);

alter table telemetria enable row level security;
