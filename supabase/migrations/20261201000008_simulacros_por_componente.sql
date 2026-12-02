-- Cada docente asignado gestiona los simulacros de su componente (spec docs/superpowers/specs/2026-12-01-simulacros-por-componente.md).
-- Antes solo el autor podía editarlos, borrarlos o dar otro intento: si el gestor (u otro docente que tuvo el componente) armaba
-- uno, el responsable de ese componente no podía manejarlo. Ahora lo gestiona quien responde por ese componente en TODOS los
-- grupos del simulacro; nadie toca los de otro componente, y si otro docente responde por alguno de esos grupos, solo el gestor.
-- Se puede correr más de una vez.
do $$
declare v_def text; v_new text;
begin
  v_def := replace(pg_get_functiondef('privado.docencia(text, jsonb)'::regprocedure), chr(13), ''); v_new := v_def;
  if position('t.gestor = g.id and not exists' in v_def) = 0 and position('coalesce(t.gestor = g.id, false) and not exists' in v_def) = 0 then return; end if;   -- ya está aplicada
  v_new := replace(v_new, 'coalesce(t.gestor = g.id, false) and not exists', 'not exists');   -- «mio» en los datos
  v_new := replace(v_new, 't.gestor = g.id and not exists', 'not exists');                     -- editar, borrar, otro intento
  if v_new = v_def then raise exception 'docencia: no se encontró lo que había que cambiar'; end if;
  execute v_new;
end $$;
