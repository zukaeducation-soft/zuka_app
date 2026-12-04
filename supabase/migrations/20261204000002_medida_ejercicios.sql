-- Aprendizaje activo, fase 0 (docs/superpowers/specs/2026-12-04-aprendizaje-activo.md): qué pasa en cada ejercicio de una
-- lección (js/medida.js). Cuentas sumadas por día, lección y juego; no se guarda de quién es cada cuenta ni qué respondió.
-- Solo la lee el administrador (/admin#aprendizaje); se escribe por la función, que valida y pone topes, y se borra sola al año.
create table public.medida_ejercicios (
  dia date not null default current_date,
  leccion text not null check (leccion ~ '^[a-z0-9][a-z0-9-]{0,59}$'),
  juego text not null check (juego ~ '^[a-z0-9][a-z0-9-]{0,59}$'),
  vistos integer not null default 0 check (vistos >= 0),
  primera integer not null default 0 check (primera >= 0),
  segunda integer not null default 0 check (segunda >= 0),
  fallados integer not null default 0 check (fallados >= 0),
  pistas integer not null default 0 check (pistas >= 0),
  dejados integer not null default 0 check (dejados >= 0),
  primary key (dia, leccion, juego)
);
alter table public.medida_ejercicios enable row level security;
create policy medida_ejercicios_ver on public.medida_ejercicios for select to authenticated using ((select public.es_admin()));

-- p = [{ leccion, juego, vistos, primera, segunda, fallados, pistas, dejados }, …]. Hasta 60 filas por llamada y 500 por cifra;
-- lo que no cuadra se salta. Solo con sesión y solo de lecciones que existen. Como no se guarda quién manda, el freno a quien
-- quiera inflar las cuentas es por día: al pasar de 300 000 ejercicios vistos o de 20 000 filas, ese día ya no se suma más.
create function privado.medida_guardar(p jsonb) returns void
language plpgsql security definer set search_path = ''
as $$
declare f jsonb; n integer := 0; v integer[];
begin
  if auth.uid() is null or p is null or jsonb_typeof(p) <> 'array' or octet_length(p::text) > 20000 then return; end if;
  if (select coalesce(sum(vistos), 0) >= 300000 or count(*) >= 20000 from public.medida_ejercicios where dia = current_date) then return; end if;
  for f in select * from jsonb_array_elements(p) loop
    n := n + 1;
    exit when n > 60;
    continue when jsonb_typeof(f) <> 'object'
      or coalesce(f ->> 'leccion', '') !~ '^[a-z0-9][a-z0-9-]{0,59}$' or coalesce(f ->> 'juego', '') !~ '^[a-z0-9][a-z0-9-]{0,59}$'
      or not exists (select 1 from public.lecciones l where l.id = f ->> 'leccion');
    select array_agg(case when f ->> k ~ '^\d{1,3}$' then least((f ->> k)::integer, 500) else 0 end order by o) into v
      from unnest(array['vistos', 'primera', 'segunda', 'fallados', 'pistas', 'dejados']) with ordinality as t(k, o);
    continue when v[1] = 0 or v[2] + v[3] + v[4] + v[6] > v[1] or v[5] > v[1];
    insert into public.medida_ejercicios as m (leccion, juego, vistos, primera, segunda, fallados, pistas, dejados)
    values (f ->> 'leccion', f ->> 'juego', v[1], v[2], v[3], v[4], v[5], v[6])
    on conflict (dia, leccion, juego) do update set vistos = m.vistos + excluded.vistos, primera = m.primera + excluded.primera,
      segunda = m.segunda + excluded.segunda, fallados = m.fallados + excluded.fallados, pistas = m.pistas + excluded.pistas,
      dejados = m.dejados + excluded.dejados;
  end loop;
  delete from public.medida_ejercicios where dia < current_date - 400;
end $$;

create function public.medida_guardar(p jsonb) returns void
language sql volatile security invoker set search_path = '' as $$ select privado.medida_guardar(p) $$;

revoke all on function privado.medida_guardar(jsonb), public.medida_guardar(jsonb) from public, anon, authenticated;
grant execute on function privado.medida_guardar(jsonb), public.medida_guardar(jsonb) to authenticated;
