-- Curso de Aritmética separado de Álgebra (spec docs/superpowers/specs/2026-12-01-curso-aritmetica.md).
-- Cuatro mundos cambian de curso sin cambiar de id, y Álgebra incluye Aritmética: nadie pierde lo que ya tenía. No se tocan
-- accesos, códigos ni pagos. Se puede correr más de una vez.

-- ---------- el curso ----------
-- Publicado como esté Álgebra, y antes que ella.
insert into public.cursos (id, nombre, orden, publicado)
select 'aritmetica', 'Aritmética', orden - 1, publicado from public.cursos where id = 'algebra'
on conflict (id) do nothing;

-- ---------- sus lecciones ----------
-- mudadas
update public.lecciones l set curso = 'aritmetica', orden = v.orden, prueba = v.prueba
from (values
  ('alg-0a', 0, true), ('alg-0b', 1, true), ('alg-0c', 2, true), ('exam-alg-0', 3, true),
  ('resumen-conjuntos', 3, true), ('alg-11', 25, false), ('alg-11b', 26, false), ('alg-11c', 27, false),
  ('alg-12b', 28, false), ('alg-12c', 29, false), ('alg-12d', 30, false), ('exam-alg-1', 31, false),
  ('resumen-numeros', 31, false), ('alg-12', 31, false), ('alg-12e', 32, false), ('alg-12f', 33, false),
  ('alg-13', 34, false), ('alg-13c', 35, false), ('alg-13d', 36, false), ('exam-alg-2', 37, false),
  ('resumen-razones', 37, false), ('alg-21a', 37, false), ('alg-21b', 38, false), ('alg-22a', 39, false),
  ('alg-22b', 40, false), ('exam-alg-3', 41, false), ('resumen-potencias', 41, false)
) v(id, orden, prueba)
where l.id = v.id;
-- fin mudadas
-- Los jefes de esos mundos ya no están en la app; sus filas se van con ellos.
update public.lecciones set curso = 'aritmetica' where curso = 'algebra' and tipo = 'jefe' and id in ('jefe-alg-0', 'jefe-alg-1', 'jefe-alg-2', 'jefe-alg-3');

-- El código de prueba abre el primer mundo de cada curso: el de Álgebra es ahora Sucesiones y Series.
-- primer mundo
update public.lecciones set prueba = true where id in (
  'alg-14', 'alg-14b', 'alg-14c', 'alg-14d',
  'alg-15', 'exam-alg-progresiones', 'resumen-progresiones');
-- fin primer mundo

-- ---------- las lecciones de los mundos propios ----------
-- (spec docs/superpowers/specs/2026-12-01-aritmetica-mundos.md). Aún sin video.
-- nuevas
insert into public.lecciones (id, tipo, curso, titulo, orden, prueba, videos) values
  ('ari-operar-1', 'leccion', 'aritmetica', 'El sistema decimal y el redondeo', 3, false, '{}'),
  ('ari-operar-2', 'leccion', 'aritmetica', 'Sumar y restar', 4, false, '{}'),
  ('ari-operar-3', 'leccion', 'aritmetica', 'Multiplicar', 5, false, '{}'),
  ('ari-operar-4', 'leccion', 'aritmetica', 'Dividir: cociente y residuo', 6, false, '{}'),
  ('ari-operar-5', 'leccion', 'aritmetica', 'El orden de las operaciones', 7, false, '{}'),
  ('exam-ari-operar', 'evaluacion', 'aritmetica', 'Evaluación · Operaciones con Naturales', 8, false, '{}'),
  ('ari-divisibilidad-1', 'leccion', 'aritmetica', 'Múltiplos y divisores', 8, false, '{}'),
  ('ari-divisibilidad-2', 'leccion', 'aritmetica', 'Criterios de divisibilidad', 9, false, '{}'),
  ('ari-divisibilidad-3', 'leccion', 'aritmetica', 'Números primos y factorización', 10, false, '{}'),
  ('ari-divisibilidad-4', 'leccion', 'aritmetica', 'Máximo común divisor', 11, false, '{}'),
  ('ari-divisibilidad-5', 'leccion', 'aritmetica', 'Mínimo común múltiplo', 12, false, '{}'),
  ('exam-ari-divisibilidad', 'evaluacion', 'aritmetica', 'Evaluación · Divisibilidad y Primos', 13, false, '{}'),
  ('ari-signos-1', 'leccion', 'aritmetica', 'Negativos, orden y valor absoluto', 13, false, '{}'),
  ('ari-signos-2', 'leccion', 'aritmetica', 'Sumar y restar con signos', 14, false, '{}'),
  ('ari-signos-3', 'leccion', 'aritmetica', 'Multiplicar y dividir con signos', 15, false, '{}'),
  ('exam-ari-signos', 'evaluacion', 'aritmetica', 'Evaluación · Números con Signo', 16, false, '{}'),
  ('ari-fracciones-1', 'leccion', 'aritmetica', 'Qué es una fracción', 16, false, '{}'),
  ('ari-fracciones-2', 'leccion', 'aritmetica', 'Equivalentes, simplificar y comparar', 17, false, '{}'),
  ('ari-fracciones-3', 'leccion', 'aritmetica', 'Sumar y restar fracciones', 18, false, '{}'),
  ('ari-fracciones-4', 'leccion', 'aritmetica', 'Multiplicar y dividir fracciones', 19, false, '{}'),
  ('ari-fracciones-5', 'leccion', 'aritmetica', 'Problemas con fracciones', 20, false, '{}'),
  ('exam-ari-fracciones', 'evaluacion', 'aritmetica', 'Evaluación · Fracciones', 21, false, '{}'),
  ('ari-decimales-1', 'leccion', 'aritmetica', 'Décimas, centésimas y milésimas', 21, false, '{}'),
  ('ari-decimales-2', 'leccion', 'aritmetica', 'Sumar y restar decimales', 22, false, '{}'),
  ('ari-decimales-3', 'leccion', 'aritmetica', 'Multiplicar y dividir decimales', 23, false, '{}'),
  ('ari-decimales-4', 'leccion', 'aritmetica', 'Fracciones, decimales y notación científica', 24, false, '{}'),
  ('exam-ari-decimales', 'evaluacion', 'aritmetica', 'Evaluación · Decimales', 25, false, '{}'),
  ('ari-logaritmos-1', 'leccion', 'aritmetica', 'Qué es un logaritmo', 41, false, '{}'),
  ('ari-logaritmos-2', 'leccion', 'aritmetica', 'Leyes de los logaritmos', 42, false, '{}'),
  ('ari-logaritmos-3', 'leccion', 'aritmetica', 'Potencias, raíces y logaritmos juntos', 43, false, '{}'),
  ('exam-ari-logaritmos', 'evaluacion', 'aritmetica', 'Evaluación · Logaritmos desde Cero', 44, false, '{}'),
  ('ari-medidas-1', 'leccion', 'aritmetica', 'Longitud, masa y capacidad', 44, false, '{}'),
  ('ari-medidas-2', 'leccion', 'aritmetica', 'Área y volumen', 45, false, '{}'),
  ('ari-medidas-3', 'leccion', 'aritmetica', 'Tiempo y velocidad', 46, false, '{}'),
  ('exam-ari-medidas', 'evaluacion', 'aritmetica', 'Evaluación · Magnitudes y Medidas', 47, false, '{}')
on conflict (id) do update set tipo = excluded.tipo, curso = excluded.curso, titulo = excluded.titulo,
  orden = excluded.orden, prueba = excluded.prueba;
-- fin nuevas

-- ---------- permisos ----------
-- La misma regla de la app (INCLUIDOS en js/acceso.js): lo que abre Álgebra, abre también Aritmética.
create or replace function privado.puede(p_curso text, p_prueba boolean) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.perfiles p where p.id = (select auth.uid()) and not p.bloqueado and (p.rol = 'admin' or exists (
      select 1 from public.accesos a where a.usuario = p.id and a.curso in (p_curso, case p_curso when 'aritmetica' then 'algebra' end) and (
        (a.tipo = 'pago' and a.hasta > now())
        or (p_prueba and (a.tipo = 'pago' or a.hasta is null or a.hasta > now()))))
      or exists (select 1 from privado.inst_cursos(p.id) t where t.curso in (p_curso, case p_curso when 'aritmetica' then 'algebra' end))))
$$;

-- ---------- instituciones ----------
-- Un contrato, o un estudiante, con Álgebra lleva también Aritmética (así salen en el portal y se les pueden poner metas).
create or replace function privado.inst_incluidos() returns trigger
language plpgsql set search_path = ''
as $$
begin
  if 'algebra' = any (new.cursos) and not ('aritmetica' = any (new.cursos)) then
    new.cursos := array_prepend('aritmetica', new.cursos);
  end if;
  return new;
end $$;
revoke execute on function privado.inst_incluidos() from public, anon, authenticated;
drop trigger if exists zuka_inst_incluidos on public.instituciones;
create trigger zuka_inst_incluidos before insert or update on public.instituciones
  for each row execute function privado.inst_incluidos();
drop trigger if exists zuka_inst_incluidos on public.inst_estudiantes;
create trigger zuka_inst_incluidos before insert or update on public.inst_estudiantes
  for each row execute function privado.inst_incluidos();
update public.instituciones set cursos = cursos where 'algebra' = any (cursos) and not ('aritmetica' = any (cursos));
update public.inst_estudiantes set cursos = cursos where 'algebra' = any (cursos) and not ('aritmetica' = any (cursos));

-- Las metas hechas solo con lecciones que se mudaron pasan a Aritmética.
update public.inst_metas set curso = 'aritmetica' where curso = 'algebra' and lecciones <@ array[
  'alg-0a', 'alg-0b', 'alg-0c', 'alg-11', 'alg-11b', 'alg-11c', 'alg-12b', 'alg-12c',
  'alg-12d', 'alg-12', 'alg-12e', 'alg-12f', 'alg-13', 'alg-13c', 'alg-13d', 'alg-21a',
  'alg-21b', 'alg-22a', 'alg-22b']::text[];

-- Lo incluido no se cotiza aparte: sin precio propio, Aritmética no sale «por cotizar» junto a Álgebra.
create or replace function privado.inst_estimado(p_cursos text[], p_n integer, p_meses integer) returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare v jsonb; v_desc numeric := 0; v_anio numeric := 0; t jsonb; v_base bigint; v_sin text[]; v_uno bigint;
begin
  begin select valor::jsonb into v from public.ajustes where clave = 'inst_precios'; exception when others then v := null; end;
  for t in select * from jsonb_array_elements(coalesce(v -> 'tramos', '[]')) loop
    if p_n >= (t ->> 0)::integer then v_desc := greatest(v_desc, least((t ->> 1)::numeric, 90)); end if;
  end loop;
  if p_meses = 12 then v_anio := least(coalesce((v ->> 'anio')::numeric, 0), 90); end if;
  select coalesce(sum(r.precio), 0), coalesce(array_agg(c) filter (where r.precio is null), '{}') into v_base, v_sin
  from unnest(p_cursos) c left join public.productos r on r.curso = c and r.meses = 6 and r.activo
  where not (c = 'aritmetica' and 'algebra' = any (p_cursos) and r.precio is null);
  v_base := v_base * (case when p_meses = 12 then 2 else 1 end);
  v_uno := round(v_base * (100 - v_desc) / 100 * (100 - v_anio) / 100 / 100) * 100;
  return jsonb_build_object('base', v_base, 'descuento', v_desc, 'anio', v_anio, 'unitario', v_uno, 'total', v_uno * p_n, 'sin_precio', to_jsonb(v_sin));
end $$;
