-- Resultados del Preicfes en la escala Saber 11 para gestores y docentes, y minutos de uso por hora.
-- Spec: docs/superpowers/specs/2026-11-30-tamizaje-saber11.md. Se puede correr más de una vez.

alter table public.instituciones add column if not exists meta_icf smallint check (meta_icf between 100 and 500);

-- ---------- horas de uso ----------
create table if not exists public.uso_horas (
  usuario uuid not null references auth.users (id) on delete cascade,
  dia date not null,
  hora smallint not null check (hora between 0 and 23),
  segundos integer not null check (segundos between 0 and 3600),
  primary key (usuario, dia, hora)
);
alter table public.uso_horas enable row level security;
revoke all on public.uso_horas from public, anon, authenticated;   -- solo se lee por inst_saber

-- Cada envío de uso (registrar_uso) suma a lo sumo 5 minutos al día de hoy: esos van a la hora en que llegan.
create or replace function privado.uso_hora() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare v_ahora timestamp := now() at time zone 'America/Bogota'; v integer := new.segundos;
begin
  if tg_op = 'UPDATE' then v := new.segundos - old.segundos; end if;
  if v between 1 and 300 and new.dia = v_ahora::date then
    insert into public.uso_horas as h (usuario, dia, hora, segundos) values (new.usuario, new.dia, extract(hour from v_ahora)::smallint, v)
    on conflict (usuario, dia, hora) do update set segundos = least(h.segundos + excluded.segundos, 3600);
    delete from public.uso_horas h where h.usuario = new.usuario and h.dia < new.dia - 120;
  end if;
  return null;
end $$;
revoke all on function privado.uso_hora() from public, anon, authenticated;
drop trigger if exists zuka_uso_hora on public.uso_diario;
create trigger zuka_uso_hora after insert or update of segundos on public.uso_diario for each row execute function privado.uso_hora();

-- ---------- lo que ven gestores y docentes ----------
-- p: { institucion (solo administración), meta (el gestor fija o quita la meta de puntaje global) }
create or replace function privado.inst_saber(p jsonb) returns jsonb
language plpgsql volatile security definer set search_path = ''
as $$
declare
  v_hoy date := (now() at time zone 'America/Bogota')::date;
  v_areas constant text[] := array['lectura', 'matematicas', 'sociales', 'ciencias', 'ingles'];
  i public.instituciones; g public.inst_gestores; v_admin boolean := privado.es_admin(); v_todo boolean; v_asig boolean; v_comps text[]; v_out jsonb;
begin
  p := coalesce(p, '{}');
  select g1.* into g from public.inst_gestores g1 join public.codigos k on k.codigo = g1.codigo and not k.bloqueado
    join public.perfiles q on q.id = k.usado_por and not q.bloqueado
    where k.usado_por = auth.uid() and g1.activo order by g1.id limit 1;
  if v_admin and coalesce(p ->> 'institucion', '') <> '' then select * into i from public.instituciones where id = (p ->> 'institucion')::uuid;
  elsif g.id is not null then select * into i from public.instituciones where id = g.institucion; end if;
  if i.id is null then raise exception 'Esta cuenta no administra una institución' using errcode = '42501'; end if;
  v_todo := (v_admin and (g.id is null or g.institucion <> i.id)) or g.papel = 'gestor';

  if p ? 'meta' then
    if not v_todo then raise exception 'Solo el gestor puede poner la meta' using errcode = '42501'; end if;
    if not privado.inst_vigente(i) and not v_admin then raise exception 'El contrato no está vigente: puedes consultar, pero no hacer cambios' using errcode = '22023'; end if;
    if jsonb_typeof(p -> 'meta') = 'null' then i.meta_icf := null;
    elsif coalesce(p ->> 'meta', '') ~ '^\d{3}$' and (p ->> 'meta')::integer between 100 and 500 then i.meta_icf := (p ->> 'meta')::smallint;
    else raise exception 'La meta va de 100 a 500' using errcode = '22023'; end if;
    update public.instituciones set meta_icf = i.meta_icf where id = i.id;
  end if;
  if not ('preicfes' = any (i.cursos)) then return null; end if;

  v_asig := not v_todo and exists (select 1 from public.inst_asignaciones a where a.gestor = g.id);   -- docente responsable
  v_comps := case when v_asig then (select array_agg(distinct a.componente) from public.inst_asignaciones a where a.gestor = g.id) else v_areas end;

  with alumnos as (
    select s.id, s.grupo, s.creado_en, k.usado_por as uid from public.inst_estudiantes s left join public.codigos k on k.codigo = s.codigo
    where s.institucion = i.id and s.activo and 'preicfes' = any (s.cursos)
  ),
  -- Diagnóstico y simulacros que presenta el estudiante (estado_app): cuenta el primer intento de cada área.
  propios as (
    select a.id as est, pr.key as comp, sim.key as prueba, x.pct, x.en
    from alumnos a
    join public.estado_app e on e.usuario = a.uid and v_hoy <= i.hasta
    cross join lateral jsonb_each(case when jsonb_typeof(e.datos -> 'simIcf') = 'object' then e.datos -> 'simIcf' else '{}' end) sim
    cross join lateral jsonb_each(case when jsonb_typeof(sim.value) = 'object' then sim.value else '{}' end) pr
    cross join lateral (select coalesce(pr.value -> 'first', pr.value -> 'last') as j) f
    cross join lateral (select
      case when jsonb_typeof(f.j -> 'pct') = 'number' then (f.j ->> 'pct')::numeric end as pct,
      case when jsonb_typeof(f.j -> 'at') = 'number' then
        case when (f.j ->> 'at')::numeric between 1e12 and 4e12 then (to_timestamp(((f.j ->> 'at')::numeric / 1000)::double precision) at time zone 'America/Bogota')::date end end as en) x
    where pr.key = any (v_areas) and (sim.key = 'icf-diag' or sim.key ~ '^icf-sim-[0-9]{1,3}$')
      and x.pct between 0 and 100 and x.en >= (a.creado_en at time zone 'America/Bogota')::date and x.en <= i.hasta
  ),
  -- Simulacros asignados por docentes: entregados o vencidos, de diez preguntas o más.
  asignados as (
    select r.estudiante as est, m.componente as comp, 'a' || m.id as prueba, round(100.0 * r.aciertos / m.n) as pct,
      (coalesce(r.fin, r.limite) at time zone 'America/Bogota')::date as en, m.titulo
    from public.inst_resultados r join public.inst_simulacros m on m.id = r.simulacro and m.institucion = i.id and m.n >= 10
    join alumnos a on a.id = r.estudiante where r.fin is not null or r.limite < now()
  ),
  todos as (select est, comp, prueba, pct, en from propios union all select est, comp, prueba, pct, en from asignados),
  visibles as (
    select a.id, a.grupo, a.uid, a.creado_en, c as comp from alumnos a cross join unnest(v_comps) c
    where v_todo
      or (v_asig and exists (select 1 from public.inst_asignaciones x where x.gestor = g.id and x.componente = c and x.grupo = a.grupo))
      or (not v_asig and a.grupo = any (g.grupos))
  ),
  ve as (select t.* from todos t join visibles v on v.id = t.est and v.comp = t.comp),
  -- El colegio entero: lo último de cada estudiante en cada área.
  ultimos as (select distinct on (est, comp) est, comp, pct from todos where comp = any (v_comps) order by est, comp, en desc, prueba desc),
  gente as (select distinct id, grupo, uid, creado_en from visibles)
  select jsonb_build_object(
    'resultados', (select coalesce(jsonb_agg(jsonb_build_array(est, comp, prueba, pct, en) order by en, prueba), '[]') from ve),
    'titulos', (select coalesce(jsonb_object_agg(t.prueba, t.titulo), '{}') from (select distinct prueba, titulo from asignados where prueba in (select prueba from ve)) t),
    'colegio', (select coalesce(jsonb_object_agg(t.comp, t.prom), '{}') from (select comp, round(avg(pct), 1) as prom from ultimos group by comp) t),
    'horas', (select coalesce(jsonb_agg(jsonb_build_array(t.grupo, t.dia, t.hora, t.minutos)), '[]') from (
      select a.grupo, extract(isodow from h.dia)::integer as dia, h.hora, round(sum(h.segundos) / 60.0)::integer as minutos
      from gente a join public.uso_horas h on h.usuario = a.uid
      where v_hoy <= i.hasta and h.dia > v_hoy - 90 and h.dia >= (a.creado_en at time zone 'America/Bogota')::date and h.dia <= i.hasta
      group by 1, 2, 3 having sum(h.segundos) >= 30) t),
    'meta', i.meta_icf,
    'nacional', (select valor from public.ajustes where clave = 'saber11_nacional')
  ) into v_out;
  return v_out;
end $$;
create or replace function public.inst_saber(p jsonb default '{}') returns jsonb
language sql volatile security invoker set search_path = '' as $$ select privado.inst_saber(p) $$;
revoke all on function privado.inst_saber(jsonb), public.inst_saber(jsonb) from public, anon, authenticated;
grant execute on function privado.inst_saber(jsonb), public.inst_saber(jsonb) to authenticated;
notify pgrst, 'reload schema';
