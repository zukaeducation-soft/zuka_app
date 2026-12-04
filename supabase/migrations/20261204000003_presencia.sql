-- Presencia (spec 2026-12-04-presencia-en-linea): quién está usando la app ahora. Una fila por cuenta con su último
-- latido; la app la escribe con presencia_marca y solo el administrador la lee (admin_presencia, /admin#enlinea).

create table public.presencia (
  usuario uuid primary key references auth.users (id) on delete cascade,
  visto timestamptz not null default now(),
  estado text not null default 'activo' check (estado in ('activo', 'pausa', 'fuera')),
  donde text not null default '' check (char_length(donde) <= 80)
);
create index presencia_visto_idx on public.presencia (visto desc);

alter table public.presencia enable row level security;
revoke all on public.presencia from anon, authenticated;
grant select on public.presencia to authenticated;
create policy presencia_ver on public.presencia for select to authenticated
  using (usuario = (select auth.uid()) or (select public.es_admin()));

-- El latido de quien tiene sesión. La hora la pone el servidor; un estado o un lugar que no cuadra se guarda neutro.
create function privado.presencia_marca(p_estado text, p_donde text default '') returns void
language plpgsql security definer set search_path = ''
as $$
declare v_uid uuid := auth.uid();
begin
  if v_uid is null then return; end if;
  insert into public.presencia as p (usuario, visto, estado, donde)
  values (v_uid, now(),
    case when p_estado in ('activo', 'pausa', 'fuera') then p_estado else 'pausa' end,
    case when coalesce(p_donde, '') ~ '^[a-z0-9][a-z0-9:_-]{0,79}$' then p_donde else '' end)
  on conflict (usuario) do update set visto = excluded.visto, estado = excluded.estado, donde = excluded.donde;
end $$;

create function public.presencia_marca(p_estado text, p_donde text default '') returns void
language sql volatile security invoker set search_path = '' as $$ select privado.presencia_marca(p_estado, p_donde) $$;

-- La lista del panel: todas las cuentas con su último latido, las más recientes primero, y la hora del servidor
-- (el estado se decide con ella, no con el reloj del computador del administrador).
create function privado.admin_presencia() returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not public.es_admin() then
    raise exception 'Solo administradores' using errcode = '42501';
  end if;
  return jsonb_build_object('ahora', now(), 'filas', coalesce((
    select jsonb_agg(to_jsonb(x) order by x.visto desc nulls last, x.ultima_vez desc nulls last, x.nombre) from (
      select q.id, q.nombre, q.telefono, q.rol, q.ultima_vez, r.visto, r.estado, coalesce(r.donde, '') donde
      from public.perfiles q left join public.presencia r on r.usuario = q.id
      order by r.visto desc nulls last, q.ultima_vez desc nulls last, q.nombre
      limit 3000) x), '[]'::jsonb));
end $$;

create function public.admin_presencia() returns jsonb
language sql stable security invoker set search_path = '' as $$ select privado.admin_presencia() $$;

revoke all on function privado.presencia_marca(text, text), public.presencia_marca(text, text),
  privado.admin_presencia(), public.admin_presencia() from public, anon, authenticated;
grant execute on function privado.presencia_marca(text, text), public.presencia_marca(text, text),
  privado.admin_presencia(), public.admin_presencia() to authenticated;
