-- Los libros vienen con el curso (pedido del 2026-11-30; spec docs/superpowers/specs/2026-11-30-libros-con-el-curso.md).
-- Quien tiene un pago vigente de un curso lee los libros digitales de ese curso mientras dure. No se copia nada a libros_acceso:
-- así vale para pedidos de la tienda, códigos y accesos que da el administrador, también los de antes, y se acaba con el curso.
-- La prueba gratuita no los incluye, ni el acceso por contrato de una institución. Se puede correr más de una vez.

alter table public.libros add column if not exists curso text references public.cursos (id);
create index if not exists libros_curso_idx on public.libros (curso);

update public.libros set curso = 'preuda' where id between 1 and 4 and curso is null;
-- Los cinco del Preicfes: entran sin páginas y sin publicar; se suben en el panel (Tienda > Libros) y ahí se publican.
insert into public.libros (id, titulo, subtitulo, curso) values
  (5, 'Pensar con números', 'Matemáticas', 'preicfes'),
  (6, 'Leer, entender y evaluar', 'Lectura Crítica', 'preicfes'),
  (7, 'Pensar el país y el mundo', 'Sociales y Ciudadanas', 'preicfes'),
  (8, 'Mirar como científico', 'Ciencias Naturales', 'preicfes'),
  (9, 'Read, understand, answer', 'Inglés', 'preicfes')
on conflict (id) do update set curso = excluded.curso where public.libros.curso is null;

-- ¿Le toca este libro por un curso pagado y vigente?
create or replace function privado.libro_del_curso(p_uid uuid, p_libro integer) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.libros b join public.accesos a on a.curso = b.curso
    where b.id = p_libro and a.usuario = p_uid and a.tipo = 'pago' and a.hasta > now())
$$;
revoke all on function privado.libro_del_curso(uuid, integer) from public, anon, authenticated;

-- ¿Puede ver esta página? Quien tiene el libro (comprado o por su curso); las de muestra, cualquiera con cuenta.
create or replace function privado.puede_leer(p_ruta text) returns boolean
language plpgsql stable security definer set search_path = ''
as $$
declare m text[] := regexp_match(p_ruta, '^(\d{1,2})/v(\d{1,10})/(\d{4})\.webp$');
begin
  if m is null then return false; end if;
  return exists (select 1 from public.perfiles q where q.id = auth.uid() and not q.bloqueado and (q.rol = 'admin'
    or exists (select 1 from public.libros b where b.id = m[1]::integer and b.publicado and (m[3]::integer <= b.muestra
      or exists (select 1 from public.libros_acceso l where l.usuario = q.id and l.libro = b.id and l.hasta > now())
      or privado.libro_del_curso(q.id, b.id)))));
end $$;
