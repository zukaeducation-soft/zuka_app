-- Diagnóstico de entrada del Preicfes: el resumen que presenta el estudiante (niveles, puntajes, ruta, ritmo y confiabilidad por
-- prueba, sin respuestas) para que lo vean su docente responsable y los gestores. Spec: docs/superpowers/specs/2026-12-03-diagnostico-preicfes.md.
-- Se puede correr más de una vez.

create table if not exists public.inst_diagnosticos (
  estudiante bigint primary key references public.inst_estudiantes (id) on delete cascade,
  institucion uuid not null references public.instituciones (id) on delete cascade,
  resumen jsonb not null,                 -- el último: { v, perfil, pruebas: { prueba: { puntaje, lo, hi, nivel, etiqueta, ritmo, confiable, comp, fallos, ruta, mod, at } }, global }
  entrada jsonb not null default '{}',    -- la primera vez que presentó cada prueba (para medir avance)
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);
create index if not exists inst_diagnosticos_institucion_idx on public.inst_diagnosticos (institucion);
alter table public.inst_diagnosticos enable row level security;   -- sin políticas: solo se entra por las funciones
revoke all on public.inst_diagnosticos from public, anon, authenticated;

-- Forma válida del resumen: solo las cinco pruebas, niveles de 1 a 4, puntajes de 0 a 100 y textos de listas cerradas.
create or replace function privado.diagnostico_valido(p jsonb) returns boolean
language plpgsql immutable set search_path = ''
as $$
declare x record; c record;
begin
  if p is null or jsonb_typeof(p) <> 'object' or jsonb_typeof(p -> 'pruebas') <> 'object' or octet_length(p::text) > 20000 then return false; end if;
  if p ? 'global' and jsonb_typeof(p -> 'global') <> 'null' and (jsonb_typeof(p -> 'global') <> 'number' or (p ->> 'global')::numeric not between 0 and 500) then return false; end if;
  for x in select key, value from jsonb_each(p -> 'pruebas') loop
    if x.key not in ('lectura', 'matematicas', 'sociales', 'ciencias', 'ingles') or jsonb_typeof(x.value) <> 'object' then return false; end if;
    if jsonb_typeof(x.value -> 'nivel') <> 'number' or (x.value ->> 'nivel')::numeric not in (1, 2, 3, 4) then return false; end if;
    if exists (select 1 from unnest(array['puntaje', 'lo', 'hi']) k where jsonb_typeof(x.value -> k) <> 'number' or (x.value ->> k)::numeric not between 0 and 100) then return false; end if;
    if coalesce(x.value ->> 'ritmo', '') not in ('agil', 'pausado', 'impulsivo', 'bases', 'equilibrado') or coalesce(x.value ->> 'ruta', '') not in ('bases', 'nucleo', 'mixta', 'profundiza') then return false; end if;
    if char_length(coalesce(x.value ->> 'etiqueta', '')) > 12 then return false; end if;
    if jsonb_typeof(x.value -> 'comp') <> 'object' or jsonb_typeof(coalesce(x.value -> 'fallos', '{}')) <> 'object' then return false; end if;
    for c in select key, value from jsonb_each(x.value -> 'comp') loop
      if char_length(c.key) > 20 or jsonb_typeof(c.value) <> 'array' or jsonb_array_length(c.value) <> 2 or jsonb_typeof(c.value -> 0) <> 'number' or jsonb_typeof(c.value -> 1) <> 'number' then return false; end if;
    end loop;
    if (select count(*) from jsonb_each(coalesce(x.value -> 'fallos', '{}'))) > 20 or exists (select 1 from jsonb_each(coalesce(x.value -> 'fallos', '{}')) f where char_length(f.key) > 40 or jsonb_typeof(f.value) <> 'number') then return false; end if;
  end loop;
  return true;
end $$;

-- El estudiante guarda su resumen en cada institución vigente donde tiene el Preicfes.
create or replace function privado.diagnostico_guardar(p jsonb) returns jsonb
language plpgsql volatile security definer set search_path = ''
as $$
declare e public.inst_estudiantes; v_n integer := 0;
begin
  if not privado.diagnostico_valido(p) then raise exception 'Diagnóstico inválido' using errcode = '22023'; end if;
  for e in select t.* from public.codigos k join public.perfiles q on q.id = k.usado_por and not q.bloqueado
      join public.inst_estudiantes t on t.codigo = k.codigo and t.activo
      join public.instituciones i on i.id = t.institucion and privado.inst_vigente(i) and 'preicfes' = any (i.cursos)
    where k.usado_por = auth.uid() and 'preicfes' = any (t.cursos)
  loop
    insert into public.inst_diagnosticos as d (estudiante, institucion, resumen, entrada) values (e.id, e.institucion, p, p -> 'pruebas')
    on conflict (estudiante) do update set resumen = excluded.resumen, actualizado_en = now(),
      entrada = d.entrada || coalesce((select jsonb_object_agg(x.key, x.value) from jsonb_each(excluded.resumen -> 'pruebas') x where not d.entrada ? x.key), '{}');
    v_n := v_n + 1;
  end loop;
  return jsonb_build_object('ok', true, 'n', v_n);
end $$;

-- Gestores (y administradores) ven los de toda la institución; el docente responsable, los de los grupos que tiene asignados.
create or replace function privado.diagnosticos_ver(p jsonb) returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare i public.instituciones; g public.inst_gestores; v_admin boolean := privado.es_admin(); v_todo boolean;
begin
  p := coalesce(p, '{}');
  select g1.* into g from public.inst_gestores g1 join public.codigos k on k.codigo = g1.codigo and not k.bloqueado
    join public.perfiles q on q.id = k.usado_por and not q.bloqueado
    where k.usado_por = auth.uid() and g1.activo order by g1.id limit 1;
  if v_admin and coalesce(p ->> 'institucion', '') <> '' then select * into i from public.instituciones where id = (p ->> 'institucion')::uuid;
  elsif g.id is not null then select * into i from public.instituciones where id = g.institucion; end if;
  if i.id is null then raise exception 'Esta cuenta no administra una institución' using errcode = '42501'; end if;
  v_todo := (v_admin and (g.id is null or g.institucion <> i.id)) or g.papel = 'gestor';
  return (select coalesce(jsonb_agg(jsonb_build_object('estudiante', d.estudiante, 'resumen', d.resumen, 'entrada', d.entrada, 'en', d.actualizado_en)), '[]')
    from public.inst_diagnosticos d join public.inst_estudiantes k on k.id = d.estudiante and k.activo
    where d.institucion = i.id and (v_todo or exists (select 1 from public.inst_asignaciones a where a.gestor = g.id and a.grupo = k.grupo)));
end $$;

create or replace function public.diagnostico_guardar(p jsonb) returns jsonb
language sql volatile security invoker set search_path = '' as $$ select privado.diagnostico_guardar(p) $$;
create or replace function public.diagnosticos_ver(p jsonb default '{}') returns jsonb
language sql stable security invoker set search_path = '' as $$ select privado.diagnosticos_ver(p) $$;

revoke all on function privado.diagnostico_valido(jsonb) from public, anon, authenticated;
revoke all on function privado.diagnostico_guardar(jsonb), public.diagnostico_guardar(jsonb), privado.diagnosticos_ver(jsonb), public.diagnosticos_ver(jsonb) from public, anon, authenticated;
grant execute on function privado.diagnostico_guardar(jsonb), public.diagnostico_guardar(jsonb), privado.diagnosticos_ver(jsonb), public.diagnosticos_ver(jsonb) to authenticated;
