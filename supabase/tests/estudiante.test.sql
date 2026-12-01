-- Lo que un estudiante con sesión NO puede hacer (pgTAP; QA de lanzamiento 2026-12-01). Corre con
-- `node tools/sql-pruebas.mjs <carpeta con pglite>` o `supabase test db`. Cada llamada va con el rol real (`authenticated`
-- o `anon`) y la sesión de una persona concreta, como llega desde el navegador.
begin;
select no_plan();

create temp table quien (k text primary key, v text);
grant all on quien to anon, authenticated;
create function pg_temp.de(p text) returns text language sql as $$ select v from quien where k = p $$;
create function pg_temp.soy(p text) returns void language sql as $$ select set_config('request.jwt.claim.sub', coalesce((select v from quien where k = p), ''), true) $$;
create function pg_temp.nuevo(p text) returns void language plpgsql as $$
declare u uuid; begin insert into auth.users (email, email_confirmed_at) values (gen_random_uuid() || '@codigo.invalid', now()) returning id into u; insert into quien values (p, u::text); end $$;

-- ---------- dos estudiantes, cada uno con su código pagado ----------
update public.cursos set publicado = true where id in ('algebra', 'trig');
insert into public.codigos (codigo, concede, nombre) values
  ('ABCDEFGH23', '[{"curso":"algebra","tipo":"pago","dias":30}]', 'Ana'),
  ('BCDEFGHJ23', '[{"curso":"trig","tipo":"pago","dias":30}]', 'Beto'),
  ('CDEFGHJK23', '[{"curso":"algebra","tipo":"pago","dias":365}]', 'Pausado');
update public.codigos set bloqueado = true where codigo = 'CDEFGHJK23';
select pg_temp.nuevo('ana'); select pg_temp.nuevo('beto'); select pg_temp.nuevo('caro');
select ok(public.codigo_vincular('ABCDEFGH23', pg_temp.de('ana')::uuid), 'Ana estrena su código');
select ok(public.codigo_vincular('BCDEFGHJ23', pg_temp.de('beto')::uuid), 'Beto estrena el suyo');
select ok(not public.codigo_vincular('ABCDEFGH23', pg_temp.de('caro')::uuid), 'un código usado no se puede estrenar otra vez');
select ok(not public.codigo_vincular('CDEFGHJK23', pg_temp.de('caro')::uuid), 'un código en pausa no se estrena');
select is((select count(*)::int from public.accesos where usuario = pg_temp.de('caro')::uuid), 0, 'Caro no recibió nada de esos intentos');
select is((select usado_por::text from public.codigos where codigo = 'ABCDEFGH23'), pg_temp.de('ana'), 'el código sigue siendo de Ana');

-- ---------- como Ana, desde el navegador ----------
set local role authenticated;
select pg_temp.soy('ana');
select is((select count(*)::int from public.accesos), 1, 'Ana solo ve su acceso');
select is((select curso from public.accesos), 'algebra', 'y es el de su código');
select is((select count(*)::int from public.perfiles), 1, 'solo ve su perfil');
select is((select count(*)::int from public.codigos where usado_por <> pg_temp.de('ana')::uuid), 0, 'no ve los códigos de otros');

-- Escalar privilegios o regalarse acceso.
select throws_ok($$ update public.perfiles set rol = 'admin' $$, '42501', null, 'no se pone rol de administradora');
select throws_ok($$ update public.perfiles set nivel = 'pro' $$, '42501', null, 'ni nivel');
select lives_ok($$ update public.perfiles set nombre = 'Ana P.' where id = auth.uid() $$, 'su nombre sí lo cambia');
select throws_ok(format($$ insert into public.accesos (usuario, curso, tipo, hasta) values (%L, 'trig', 'pago', now() + interval '1 year') $$, pg_temp.de('ana')), '42501', null, 'no se regala un curso');
select throws_ok($$ update public.accesos set hasta = now() + interval '10 years' $$, '42501', null, 'ni alarga el suyo');
select throws_ok($$ update public.codigos set usado_por = null $$, '42501', null, 'ni libera códigos');
select throws_ok($$ select public.admin('resumen') $$, null, null, 'el panel de administración la rechaza');
select throws_ok(format($$ select public.tutor_reserva(%L, '', '', 'explica', 'hola') $$, pg_temp.de('ana')), '42501', null, 'no reserva preguntas del tutor saltándose el servidor');
select throws_ok(format($$ select public.codigo_vincular('BCDEFGHJ23', %L) $$, pg_temp.de('ana')), '42501', null, 'no estrena códigos por su cuenta');

-- Canje: un código ajeno no se toma, y a los cinco fallos se frena.
select is(public.canjear_codigo('BCDEFGHJ23') ->> 'ok', 'false', 'el código de Beto no se puede canjear');
select is((select usado_por::text from public.codigos where codigo = 'BCDEFGHJ23'), null, 'y no lo ve (RLS)');
select public.canjear_codigo('ZZZZZZZZZZ') from generate_series(1, 6);
select is(public.canjear_codigo('ZZZZZZZZZZ') ->> 'error', 'demasiados_intentos', 'tras varios intentos fallidos, espera');

-- El avance de otro: ni leerlo ni pisarlo.
select lives_ok($$ insert into public.estado_app (usuario, datos) values (auth.uid(), '{"xp": 10}') $$, 'guarda su avance');
reset role; select pg_temp.soy('beto'); set local role authenticated;
select lives_ok($$ insert into public.estado_app (usuario, datos) values (auth.uid(), '{"xp": 99}') $$, 'Beto guarda el suyo');
select pg_temp.soy('ana');
select is((select count(*)::int from public.estado_app), 1, 'Ana no ve el avance de Beto');
select throws_ok(format($$ insert into public.estado_app (usuario, datos) values (%L, '{"xp": 0}') $$, pg_temp.de('beto')), '42501', null, 'ni lo crea a su nombre');
update public.estado_app set datos = '{"xp": 0}' where usuario = pg_temp.de('beto')::uuid;
reset role;
select is((select datos ->> 'xp' from public.estado_app where usuario = pg_temp.de('beto')::uuid), '99', 'ni lo borra (el update no toca filas ajenas)');
select throws_ok($$ insert into public.estado_app (usuario, datos) values (gen_random_uuid(), jsonb_build_object('x', repeat('a', 400000))) $$, '23514', null, 'el avance tiene tope de tamaño');

-- ---------- sin sesión (anon) ----------
set local role anon; select set_config('request.jwt.claim.sub', '', true);
select throws_ok($$ select count(*) from public.perfiles $$, '42501', null, 'sin sesión no se leen perfiles');
select throws_ok($$ select count(*) from public.accesos $$, '42501', null, 'ni accesos');
select throws_ok($$ select count(*) from public.codigos $$, '42501', null, 'ni códigos');
select throws_ok($$ select count(*) from public.estado_app $$, '42501', null, 'ni avances');
select throws_ok($$ select public.canjear_codigo('ABCDEFGH23') $$, '42501', null, 'ni se canjea');
select lives_ok($$ select count(*) from public.cursos $$, 'el catálogo sí es público');

select * from finish();
rollback;
