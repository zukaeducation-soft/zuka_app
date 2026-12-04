-- Aritmética · mundo nuevo «Problemas de Todos los Días» (spec docs/superpowers/specs/2026-12-03-aritmetica-revision.md).
-- Solo añade sus lecciones y su evaluación a la tabla de lecciones, sin video. No cambia permisos.
insert into public.lecciones (id, tipo, curso, titulo, orden, prueba, videos) values
  ('ari-problemas-1', 'leccion', 'aritmetica', 'El promedio', 48, false, '{}'),
  ('ari-problemas-2', 'leccion', 'aritmetica', 'Repartos proporcionales', 49, false, '{}'),
  ('ari-problemas-3', 'leccion', 'aritmetica', 'Interés simple', 50, false, '{}'),
  ('ari-problemas-4', 'leccion', 'aritmetica', 'Problemas de varios pasos', 51, false, '{}'),
  ('exam-ari-problemas', 'evaluacion', 'aritmetica', 'Evaluación · Problemas de Todos los Días', 52, false, '{}')
on conflict (id) do update set curso = excluded.curso, titulo = excluded.titulo, orden = excluded.orden, tipo = excluded.tipo;
