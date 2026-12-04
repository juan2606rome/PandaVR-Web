-- Borrado de cuenta: permite eliminar un usuario de auth.users.
-- codigos_dispositivo.user_id y pagos.user_id (sin cascade en 0001) bloqueaban el borrado.
-- Se buscan los nombres reales de las claves foráneas hacia auth.users y se recrean.

do $$
declare r record;
begin
  for r in
    select conrelid::regclass::text as tabla, conname
    from pg_constraint
    where contype = 'f'
      and confrelid = 'auth.users'::regclass
      and conrelid in ('public.pagos'::regclass, 'public.codigos_dispositivo'::regclass)
  loop
    execute format('alter table %s drop constraint %I', r.tabla, r.conname);
  end loop;
end $$;

alter table codigos_dispositivo
  add constraint codigos_dispositivo_user_id_fkey
  foreign key (user_id) references auth.users on delete cascade;

-- Los pagos se conservan anonimizados (contabilidad): user_id pasa a null.
alter table pagos alter column user_id drop not null;
alter table pagos
  add constraint pagos_user_id_fkey
  foreign key (user_id) references auth.users on delete set null;
