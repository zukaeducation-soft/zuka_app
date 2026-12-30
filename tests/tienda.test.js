// Tienda, lector y asesorías con saldo (spec 2026-11-24-tienda-libros).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { ROOT, loadScripts, get } = require('./load');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const ctx = loadScripts(['js/acceso.js', 'js/tienda.js', 'js/lector.js', 'js/tutorias.js']);
const f = n => get(ctx, n);
const arts = [{ id: 'j', precio: 100, precio_plan: null, da: { fisicos: [1, 2, 3, 4] } }, { id: 'd', precio: 60, precio_plan: 40, da: { libros: [1] } }];

test('el carrito usa el precio con plan y cobra el envío por cada 8 libros, solo si hay impresos', () => {
  const c = f('tiendaCuenta'), z = { precio: 20 };
  assert.equal(JSON.stringify(c([{ id: 'd', cantidad: 1 }], arts, false, z)), '{"subtotal":60,"fisicos":0,"envio":0,"total":60}');
  assert.equal(c([{ id: 'd', cantidad: 1 }], arts, true).total, 40);
  assert.equal(c([{ id: 'j', cantidad: 2 }], arts, true, z).total, 220);
  assert.equal(c([{ id: 'j', cantidad: 3 }], arts, true, z).envio, 40);
});
test('la dirección dice el primer dato que falta', () => {
  const e = f('direccionError');
  assert.equal(e({ nombre: 'A', telefono: '3' }).campo, 'departamento');
  assert.equal(e({ nombre: 'A', telefono: '3', departamento: 'A', ciudad: 'B', direccion: 'C' }), null);
});
test('el lector dibuja solo las páginas visibles y una a cada lado, y pide rutas que la base reconoce', () => {
  assert.equal(f('lectorCerca')([1, 2], 10).join(), '1,2,3');
  assert.equal(f('lectorCerca')([10], 10).join(), '9,10');
  assert.match(f('lectorRuta')({ id: 2, version: 3 }, 7), /^(\d{1,2})\/v(\d{1,10})\/(\d{4})\.webp$/);
});
test('el lector no descarga, no imprime y marca cada página', () => {
  const s = read('js/lector.js');
  for (const x of ["oncontextmenu", "['p', 's']", 'fillText', 'globalAlpha']) assert.ok(s.includes(x), x);
  assert.doesNotMatch(s, /createObjectURL|a\.download|<img/);
  assert.match(read('css/tienda.css'), /@media print \{ body\.leyendo/);
});
test('las asesorías de la base se muestran en hora de Colombia', () => {
  const b = f('tuDeFila')({ id: 5, curso: 'preuda', temas: ['a'], inicio: '2026-11-25T02:00:00+00:00', minutos: 60, nota: '', estado: 'confirmada' });
  assert.equal([b.id, b.date, b.time, b.ok].join(), 'srv-5,2026-11-24,21:00,true');
  assert.equal(f('TUTORIAS').mins, 60);
});
test('la base pone precios, guarda las páginas en privado y nadie escribe pedidos, horas ni libros a mano', () => {
  const sql = read('supabase/migrations/20261124000004_tienda.sql');
  for (const t of ['libros', 'articulos', 'envios', 'pedidos', 'libros_acceso', 'asesorias', 'horas']) assert.match(sql, new RegExp(`alter table public\\.${t} enable row level security`), t);
  assert.ok(!/grant (insert|update|delete|all)/.test(sql));
  assert.match(sql, /'libros', 'libros', false/);
  for (const fn of sql.match(/create function[\s\S]*?\$\$/g)) assert.match(fn, /set search_path = ''/, fn.slice(0, 60));
  assert.match(sql, /bucket_id = 'libros' and privado\.puede_leer\(name\)/);
});
test('va registrada en la página, el service worker, el botón atrás y el panel', () => {
  const idx = read('index.html'), sw = require('./load').shell();
  for (const x of ['js/tienda.js', 'js/lector.js', 'css/tienda.css']) assert.ok(idx.includes(x) && sw.includes(`'${x}'`), x);
  for (const n of [1, 2, 3, 4]) assert.ok(fs.existsSync(path.join(ROOT, `brand/libros/${n}.webp`)), `portada ${n}`);
  assert.match(read('js/back.js'), /tiendaAtras\(\)\) \{ cover\(\); return; \}/);
  const ad = read('admin/index.html'); assert.ok(ad.indexOf('tienda.js') < ad.indexOf('panel.js'));
  assert.match(read('admin/tienda.js'), /isEvalSupported: false/);
});
test('el QR de pago es el de Zuka y sale al comprar, al pedir y en los pedidos por pagar', () => {
  // Si alguien cambia la imagen (a dónde va el dinero), esta huella lo avisa.
  const h = require('crypto').createHash('sha256').update(fs.readFileSync(path.join(ROOT, 'brand/pago-breb.png'))).digest('hex');
  assert.equal(h, '74fbf1fc117b08c2a3015a2fa61f2f487239088346ff5d346b77f0a91d0c376b');
  assert.equal((read('js/cuenta.js') + read('js/tienda.js')).match(/pagoHTML\((sel\.precio|total|p\.total)\)/g).length, 3);
  assert.match(read('js/tienda.js'), /data-pago=/);
  assert.match(require('./load').shell(), /'brand\/pago-breb\.png'/);
});
test('la tienda es una pestaña con cursos, paquetes, libros, asesorías y pedidos; el pedido va en su capa', () => {
  const s = read('js/tienda.js');
  assert.match(read('index.html'), /<button data-tab="tienda">Explorar<\/button>/);
  assert.match(read('js/app.js'), /tienda: renderTienda,/);
  assert.match(read('js/pwa.js'), /'tienda'/);
  for (const v of ['todo', 'cursos', 'libros', 'asesorias', 'pedidos']) assert.ok(s.includes(`['${v}', `), v);
  assert.match(s, /function tiendaCapa\(paso\)/);
});
test('el ahorro de un paquete es de verdad: suma lo que se vende aparte y, si algo no se vende, no promete nada', () => {
  const t = f('tiendaSuelto');
  const A = [{ id: 'j', tipo: 'fisico', precio: 110, da: { fisicos: [1, 2], libros: [1, 2] } }, { id: 'k', tipo: 'digital', precio: 20, da: { libros: [1, 2] } }, { id: 'h', tipo: 'asesoria', precio: 45, da: { horas: 1, horas_tipo: 'general' } }];
  const P = [{ curso: 'preuda', dias: 180, activo: true, precio: 140 }];
  assert.equal(t({ id: 'x', da: { cursos: ['preuda'], dias: 180, libros: [1, 2] } }, A, P), 160);
  assert.equal(t({ id: 'x', da: { cursos: ['preuda'], dias: 180, fisicos: [1, 2], libros: [1, 2], horas: 1, horas_tipo: 'general' } }, A, P), 295, 'el digital de regalo no infla el ahorro');
  assert.equal(t({ id: 'x', da: { cursos: ['preuda'], dias: 180, libros: [1, 2] } }, A.map(x => ({ ...x, precio_plan: 5 })), P, true), 145, 'con plan se compara con el precio con plan');
  assert.equal(t({ id: 'x', da: { horas: 4, horas_tipo: 'general' } }, A, P), 180);
  assert.equal(t({ id: 'x', da: { cursos: ['preuda'], dias: 90, libros: [1, 2] } }, A, P), 0); assert.equal(t({ id: 'x', da: { cursos: ['preuda'], dias: 180, libros: [1] } }, A, P), 0);
});
test('los libros solo se venden en paquete y su precio sale de sus páginas', () => {
  const s = f('libroSuelto');
  for (const [a, v] of [[{ tipo: 'fisico', da: { fisicos: [1] } }, true], [{ tipo: 'digital', da: { libros: [2] } }, true], [{ tipo: 'fisico', da: { fisicos: [1, 2, 3, 4], libros: [1, 2, 3, 4] } }, false], [{ tipo: 'paquete', da: { cursos: ['x'] } }, false], [{ tipo: 'asesoria', da: { horas: 1 } }, false]]) assert.equal(s(a), v);
  const js = read('js/tienda.js'), sql = read('supabase/migrations/20261125000006_paquete_libros.sql');
  assert.doesNotMatch(js, /Uno por uno|data-fmt|tiendaMejora/); assert.match(js, /!libroSuelto\(x\)/); assert.match(sql, /create trigger libro_suelto before insert or update on public\.articulos/);
  const red = x => Math.round((x + 100) / 1000) * 1000 - 100, pag = 283 + 281 + 185 + 145;   // termina en 900
  for (const [viejo, id] of [[179900, 'fis-juego'], [59900, 'dig-juego']]) assert.match(sql, new RegExp(`precio = ${red(viejo / 496 * pag)}[^\\n]*'${id}'`), id);
});

// ---- tienda viva (spec 2026-11-24-tienda-viva) ----
test('la rueda no se sale y el reloj cae en la opción más cercana', () => {
  const c = f('tiendaCerca'), h = f('tiendaHoraCerca');
  assert.equal([c(-.6, 5), c(1.6, 5), c(9, 5)].join(), '0,2,4');
  assert.equal([h(.5, [1, 4, 8]), h(3, [1, 4, 8]), h(6.5, [1, 4, 8]), h(12, [1, 4, 8])].join(), '0,1,2,2');
});
test('añadir no redibuja la página y todo se puede hacer sin arrastrar', () => {
  const s = read('js/tienda.js');
  for (const k of ['data-ctl', 'tiendaRefresca', 'data-carrito', 'ArrowRight', 'data-hora', 'aria-valuetext']) assert.ok(s.includes(k), k);
  assert.match(read('css/tienda.css'), /prefers-reduced-motion: reduce\) \{ \.vt-fondo/);
});
test('el botón de la vitrina no queda blanco sobre blanco', () => {
  assert.match(read('css/tienda.css'), /\.tienda \.vt \.vt-acc \.btn\.main\.brand \{ background: #f7f9ff; color: #0b1226; \}/);
});

// ---- los libros vienen con el curso (2026-11-30) ----
test('un pago propio y vigente del curso abre sus libros; la prueba, lo vencido y otro curso no', () => {
  const de = f('librosDeCurso'), ahora = Date.parse('2026-11-30T12:00:00Z'), fut = '2027-01-01T00:00:00Z', pas = '2026-01-01T00:00:00Z';
  const libros = [{ id: 1, curso: 'preuda' }, { id: 2, curso: 'preuda' }, { id: 5, curso: 'preicfes' }, { id: 9 }];
  const ids = propios => de(libros, propios, ahora).map(l => l.id).join();
  assert.equal(ids([{ curso: 'preuda', tipo: 'pago', hasta: fut }]), '1,2');
  assert.equal(ids([{ curso: 'preicfes', tipo: 'pago', hasta: fut }]), '5');
  for (const a of [{ curso: 'preuda', tipo: 'prueba', hasta: fut }, { curso: 'preuda', tipo: 'prueba', hasta: null }, { curso: 'preuda', tipo: 'pago', hasta: null },
    { curso: 'preuda', tipo: 'pago', hasta: pas }, { curso: 'algebra', tipo: 'pago', hasta: fut }]) assert.equal(ids([a]), '', JSON.stringify(a));
  assert.equal(ids(undefined), ''); assert.equal(de(undefined, [], ahora).length, 0);
  assert.equal(de([{ id: 1 }], [{ curso: undefined, tipo: 'pago', hasta: fut }], ahora).length, 0, 'antes de la migración no abre nada de más');
});
test('la base lo comprueba igual y la app pide los accesos propios, sin los de la institución', () => {
  const sql = read('supabase/migrations/20261130000001_libros_con_el_curso.sql'), js = read('js/tienda.js');
  assert.match(sql, /a\.usuario = p_uid and a\.tipo = 'pago' and a\.hasta > now\(\)/);
  assert.match(sql, /or privado\.libro_del_curso\(q\.id, b\.id\)/);
  assert.match(sql, /revoke all on function privado\.libro_del_curso\(uuid, integer\) from public, anon, authenticated;/);
  assert.match(sql, /add column if not exists curso/); assert.match(sql, /on conflict \(id\) do update set curso = excluded\.curso where public\.libros\.curso is null;/, 'se puede repetir');
  assert.match(js, /from\('accesos'\)\.select\('curso,tipo,hasta'\)\.eq\('usuario', uid\)/);
  for (const n of [5, 6, 7, 8, 9]) { assert.ok(fs.existsSync(path.join(ROOT, `brand/libros/${n}.webp`)), `portada ${n}`); assert.match(sql, new RegExp(`\(${n}, '[^']+', '[^']+', 'preicfes'\)`)); }
  assert.match(read('js/app.js'), /libroBloqueHTML\(b, true\)/, 'cada componente trae sus libros');
  assert.match(js, /ls = Tienda\.libros\.filter\(l => ids\.includes\(l\.id\)\)/, 'el paquete lista, suma y muestra solo sus libros');
  assert.doesNotMatch(js, /tiendaCheck\(Tienda\.libros|librosPaginas\(\)/);
  assert.match(read('js/lector.js'), /l\.curso && !cuentaDeColegio\(\)/, 'a un colegio no se le promete');
  assert.doesNotMatch(read('admin/tienda.js'), /\[1, 2, 3, 4\]\.map/, 'el panel ofrece todos los libros');
});

test('quien ya los lee por su curso no ve el botón de comprar el paquete digital', () => {
  ctx.esc = x => String(x);
  const T = f('Tienda'), boton = f('tiendaBotonIn'), antes = { libros: T.libros, propios: T.propios };
  T.libros = [{ id: 1, curso: 'preuda' }, { id: 2, curso: 'preuda' }]; const pack = { id: 'd', tipo: 'digital', nombre: 'P', da: { libros: [1, 2] } };
  T.propios = [{ curso: 'preuda', tipo: 'pago', hasta: '2999-01-01T00:00:00Z' }];
  assert.match(boton(pack), /Ya los tienes con tu curso/);
  T.propios = [{ curso: 'preuda', tipo: 'prueba', hasta: null }];
  assert.doesNotMatch(boton({ ...pack, nombre: 'P' }), /Ya los tienes/);
  Object.assign(T, antes);
});

// ---- cada componente muestra sus libros (pedido del 2026-11-30): uno en el Preicfes, dos en el Preuniversitario ----
test('cada componente del Preicfes tiene el libro de su área y cada uno del Preuniversitario sus dos', () => {
  const sql = read('supabase/migrations/20261130000001_libros_con_el_curso.sql');
  const icf = get(loadScripts(['js/courses/preicfes-base.js']), 'PI_BLOCKS');
  assert.equal(icf.length, 5);
  for (const b of icf) { assert.equal(b.libros.length, 1); assert.match(sql, new RegExp(`\(${b.libros[0]}, '[^']+', '${b.name}', 'preicfes'\)`), b.name); }
  const udea = read('js/courses/preuda.js');
  assert.match(udea, /id: 'razonamiento', libros: \[1, 2\]/); assert.match(udea, /id: 'lectura', libros: \[3, 4\]/);
});
test('las tarjetas del componente: leer lo propio, la muestra a quien no lo tiene, y nada si no se puede abrir o es de colegio', () => {
  ctx.esc = x => String(x); ctx.cuentaEsAdmin = () => false; ctx.cuentaDeColegio = () => false;
  const T = f('Tienda'), card = f('libroBloqueHTML'), antes = { libros: T.libros, propios: T.propios, mios: T.mios };
  f('LIBROS_VER').ocultos = [];   // los del Preicfes están ocultos por ahora (tests/componentes-compactos.test.js)
  const libro = { id: 5, curso: 'preicfes', titulo: 'Pensar con números', publicado: true, version: 1, paginas: 279, muestra: 8 };
  const bloque = { id: 'matematicas', name: 'Matemáticas', libros: [5] };
  T.libros = [libro]; T.mios = []; T.propios = [{ curso: 'preicfes', tipo: 'pago', hasta: '2999-01-01T00:00:00Z' }];
  const mio = card(bloque);
  assert.match(mio, /data-leer="5"/); assert.match(mio, /Libro de Matemáticas/); assert.match(mio, /Pensar con números/); assert.match(mio, />Leer</); assert.match(mio, /279 páginas/);
  T.propios = [];
  assert.match(card(bloque), /Ver muestra/); assert.doesNotMatch(card(bloque), />Leer</);
  T.libros = [{ ...libro, publicado: false }]; assert.equal(card(bloque), '', 'sin publicar');
  T.libros = []; assert.equal(card(bloque), '', 'sin cargar');
  T.libros = [libro]; assert.equal(card({ id: 'x', name: 'X' }), '', 'componente sin libro'); assert.equal(card(null), '');
  ctx.cuentaDeColegio = () => true; assert.equal(card(bloque), '', 'a un colegio no');
  ctx.cuentaDeColegio = () => false;
  // dos libros, en su orden; si uno aún no se puede abrir, sale el otro
  const uno = { ...libro, id: 1, curso: 'preuda', titulo: 'Número y forma' }, dos = { ...libro, id: 2, curso: 'preuda', titulo: 'Orden, lógica y azar' };
  const udea = { id: 'razonamiento', name: 'Razonamiento lógico', libros: [1, 2] };
  T.libros = [dos, uno];
  const html = card(udea);
  assert.deepEqual([...html.matchAll(/data-leer="(\d)"/g)].map(m => m[1]).join(), '1,2'); assert.equal((html.match(/class="td-del-bloques"/g) || []).length, 1);
  T.libros = [{ ...uno, publicado: false }, dos]; assert.deepEqual([...card(udea).matchAll(/data-leer="(\d)"/g)].map(m => m[1]).join(), '2');
  Object.assign(T, antes);
});
test('la tarjeta del componente abre el lector, también la muestra del Preuniversitario sin comprar', () => {
  const js = read('js/tienda.js'), bind = js.slice(js.indexOf('function bindLibros('), js.indexOf('function tiendaFuera('));
  assert.match(bind, /querySelectorAll\('\[data-leer\]'\)[\s\S]*?openLector\(\+b\.dataset\.leer\)/);
});
test('la pantalla del componente pone su libro arriba de los mundos y lo deja tocar', () => {
  const app = read('js/app.js'), pantalla = app.slice(app.indexOf('function renderLearn('), app.indexOf('function renderWorld('));
  assert.match(pantalla, /libroBloqueHTML\(block\)[\s\S]*?<h2 class="dk cv-title">/);
  assert.match(pantalla, /bindLibros\(view\)/);
  assert.match(read('css/tienda.css'), /\.td-del-bloque \{/);
});

test('si la tienda no cargó al entrar (red), se vuelve a pedir y la pantalla se repinta una vez', async () => {
  const src = read('js/cuenta.js'), a = src.indexOf('async function cuentaReintenta()'), fn = src.slice(a, src.indexOf('\n}', a) + 2);
  let cargas = 0, pintas = 0;
  const c = require('vm').createContext({ Cuenta: { sb: {}, user: { id: 'u' } }, S: { cuenta: { uid: 'u' } }, lessonClose: null, Tienda: { cargada: false }, cuentaRepinta: () => { pintas++; }, cuentaSyncProgreso: async () => false, estadoSync: async () => {} });
  c.tiendaCarga = async () => { cargas++; if (cargas > 1) c.Tienda.cargada = true; else throw new Error('sin red'); };
  const run = require('vm').runInContext(`(${fn})`, c);
  await run(); assert.deepEqual([cargas, pintas], [1, 0], 'falló: no repinta');
  await run(); assert.deepEqual([cargas, pintas], [2, 1]);
  await run(); assert.deepEqual([cargas, pintas], [2, 1], 'ya cargada: no insiste');
  c.Tienda.cargada = false; c.Cuenta.user.offline = true; await run(); assert.equal(cargas, 2, 'sin conexión no');
});

// ---- los libros del curso van en cada componente; ya no hay estante ni «Ver el paquete» (pedido del 2026-11-30) ----
test('en la tarjeta del componente los libros van compactos y con su rótulo', () => {
  ctx.esc = x => String(x); ctx.cuentaEsAdmin = () => true; ctx.cuentaDeColegio = () => false;
  const T = f('Tienda'), card = f('libroBloqueHTML'), antes = T.libros, l = { curso: 'preuda', publicado: true, version: 1, paginas: 9, muestra: 2 };
  T.libros = [{ ...l, id: 1, titulo: 'Uno' }, { ...l, id: 2, titulo: 'Dos' }];
  const h = card({ id: 'r', name: 'Razonamiento lógico', libros: [1, 2] }, true);
  assert.match(h, /class="td-del-bloques corto"><p>Libros<\/p>/); assert.doesNotMatch(h, /Libro de /); assert.equal((h.match(/data-leer=/g) || []).length, 2);
  assert.match(card({ id: 'r', name: 'R', libros: [1] }, true), /<p>Libro<\/p>/);
  T.libros = []; assert.equal(card({ id: 'r', name: 'R', libros: [1] }, true), '', 'sin libros no queda el rótulo suelto');
  T.libros = antes;
});
test('«Mis libros» sigue en Tú y abre el libro; el estante del curso y «Ver el paquete» se quitaron', () => {
  const T = f('Tienda'), estante = f('librosHTML'), antes = { libros: T.libros, mios: T.mios, propios: T.propios };
  T.libros = [{ id: 1, curso: 'preuda', titulo: 'Uno', publicado: true, version: 1, paginas: 9 }, { id: 2, curso: 'preuda', titulo: 'Dos', publicado: true, version: 1, paginas: 9 }];
  T.propios = []; T.mios = [{ libro: 2 }];
  const h = estante();
  assert.match(h, /Mis libros/); assert.equal([...h.matchAll(/data-leer="(\d)"/g)].map(m => m[1]).join(), '2');
  T.mios = []; assert.equal(estante(), '');
  Object.assign(T, antes);
  assert.doesNotMatch(read('js/tienda.js'), /Ver el paquete|Libros del Preuniversitario|data-tienda="libros"/);
  assert.doesNotMatch(read('js/app.js'), /librosHTML\(false|librosHTML\(true/);
});
