-- Registro de acciones (auditoría) y tickets de soporte.
-- Solo el servidor (service role) escribe y lee; RLS activado y sin políticas.

-- user_id sin clave foránea a propósito: las filas sobreviven al borrado de la cuenta.
create table registro (
  id bigserial primary key,
  creado timestamptz default now(),
  tipo text not null,
  user_id uuid,
  email text,
  actor text, -- 'usuario' | 'sistema' | 'admin:<correo>'
  detalle jsonb
);

create index registro_email on registro (email);
create index registro_user on registro (user_id);
create index registro_creado on registro (creado desc);

alter table registro enable row level security;

-- cuenta_creada: al insertar en auth.users. Nunca debe impedir el registro.
create function registro_cuenta_creada() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into registro (tipo, user_id, email, actor, detalle)
  values ('cuenta_creada', new.id, new.email, 'sistema',
          jsonb_build_object('provider', coalesce(new.raw_app_meta_data->>'provider', 'email')));
  return new;
exception when others then
  return new;
end $$;

create trigger registro_cuenta_creada after insert on auth.users
  for each row execute function registro_cuenta_creada();

-- cuenta_eliminada: antes de borrar, guarda email, plan y pagos para poder verlos después.
create function registro_cuenta_eliminada() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_plan text;
  v_origen text;
  v_n int;
  v_pagos jsonb;
begin
  select plan, origen into v_plan, v_origen from licencias where user_id = old.id;
  select count(*), coalesce(jsonb_agg(jsonb_build_object(
           'proveedor', proveedor, 'referencia', referencia, 'estado', estado,
           'monto_centavos', monto_centavos, 'moneda', moneda)), '[]'::jsonb)
    into v_n, v_pagos from pagos where user_id = old.id;
  insert into registro (tipo, user_id, email, actor, detalle)
  values ('cuenta_eliminada', old.id, old.email, 'sistema',
          jsonb_build_object('plan', coalesce(v_plan, 'gratis'), 'origen', v_origen,
                             'pagos', v_n, 'referencias', v_pagos,
                             'provider', coalesce(old.raw_app_meta_data->>'provider', 'email')));
  return old;
exception when others then
  return old;
end $$;

create trigger registro_cuenta_eliminada before delete on auth.users
  for each row execute function registro_cuenta_eliminada();

-- Tickets de soporte.
create table soporte (
  id bigserial primary key,
  creado timestamptz default now(),
  user_id uuid, -- sin clave foránea: el ticket sobrevive al borrado de la cuenta
  nombre text,
  email text not null,
  categoria text check (categoria in ('licencia_pago', 'instalacion', 'conexion', 'cuenta', 'otro')),
  mensaje text not null check (char_length(mensaje) <= 4000),
  estado text not null default 'abierto' check (estado in ('abierto', 'resuelto')),
  nota_admin text
);

create index soporte_estado on soporte (estado, creado desc);

alter table soporte enable row level security;
