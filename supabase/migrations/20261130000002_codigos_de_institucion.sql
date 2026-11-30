-- Panel de administración, «Códigos» (spec 2026-11-30-codigos-separados): a qué institución pertenece cada código y con qué papel,
-- también los de quien está retirado, en pausa o entró con una cuenta propia (la consulta del portal no los entrega). Solo lectura y
-- solo para administradores. No cambia nada de lo que ya existe; se puede correr más de una vez.
create or replace function privado.codigos_de_institucion() returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not privado.es_admin() then raise exception 'Solo administradores' using errcode = '42501'; end if;
  return (select coalesce(jsonb_agg(t.j), '[]') from (
      select jsonb_build_object('codigo', g.codigo, 'institucion', g.institucion, 'papel', g.papel, 'nombre', g.nombre, 'grupo', array_to_string(g.grupos, ', '), 'activo', g.activo) as j
        from public.inst_gestores g where g.codigo is not null
      union all
      select jsonb_build_object('codigo', s.codigo, 'institucion', s.institucion, 'papel', 'estudiante', 'nombre', s.nombre, 'grupo', s.grupo, 'activo', s.activo)
        from public.inst_estudiantes s where s.codigo is not null) t);
end $$;

create or replace function public.codigos_de_institucion() returns jsonb
language sql stable security invoker set search_path = '' as $$ select privado.codigos_de_institucion() $$;

revoke all on function privado.codigos_de_institucion(), public.codigos_de_institucion() from public, anon, authenticated;
grant execute on function privado.codigos_de_institucion(), public.codigos_de_institucion() to authenticated;
