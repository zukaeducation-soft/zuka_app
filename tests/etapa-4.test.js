// Interfaz nueva, etapa 4: Explorar, Tutorías, Tú y la entrada (spec 2026-12-30-interfaz-nueva, «Etapa 4»).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const td = read('js/tienda.js'), tu = read('js/tutorias.js'), pf = read('js/perfil.js'), app = read('js/app.js'), pz = read('js/presentacion.js');
const cTd = read('css/tienda.css'), cTu = read('css/tutorias.css'), cPf = read('css/perfil.css'), cPz = read('css/presentacion.css');
const fn = (src, name) => { const a = src.indexOf(`function ${name}(`); assert.ok(a >= 0, name); return src.slice(a, a + src.slice(a).search(/\n\}\n/)); };
const GAMA = ['#0066ff', '#00c9ef', '#00c990', '#78e600', '#082344'];

// ---------- Explorar ----------
test('Explorar: tres secciones, sin carrusel, sin reloj y sin filas dentro de filas', () => {
  assert.match(td, /\[\['todo', 'Cursos'\], \['libros', 'Libros'\], \['asesorias', 'Asesorías'\], \['pedidos', /);
  assert.doesNotMatch(td, /tiendaVitrina|tiendaHeroHTML|tiendaDial|td-mundos|td-reloj/);
  assert.doesNotMatch(cTd, /\.vt-|\.td-dial|\.td-mundos|\.td-reloj|\.td-hero/);
  assert.match(fn(td, 'openTienda'), /vista === 'cursos' \? 'todo' : vista/, 'los enlaces viejos a «cursos» llegan a la primera pestaña');
});

test('Explorar: un curso se toca entero y abre su ficha; el botón de comprar vive en la ficha', () => {
  const fila = fn(td, 'tiendaCursoHTML'), ficha = fn(td, 'tiendaFicha');
  assert.match(fila, /^function tiendaCursoHTML\(c\)/);
  assert.match(fila, /<button type="button" class="td-curso" data-ficha=/);
  assert.doesNotMatch(fila, /class="btn|data-compra/);
  assert.match(ficha, /return openComprar\(id, null, ficha\)/, 'la duración y el pago van en la misma hoja');
  assert.match(ficha, /WORLDS\[u\.world\]/, 'dice sus mundos por nombre');
  assert.match(fila, /Consultar precio/, 'sin precio no se ofrece comprar');
});

test('Explorar: los cursos van en dos grupos y no se pierde ninguno', () => {
  const g = get(loadScripts(['js/tienda.js']), 'tiendaGrupos');
  const r = g([{ id: 'algebra' }, { id: 'preuda' }, { id: 'x' }, { id: 'preicfes' }]);
  assert.equal(r.map(x => `${x.t}:${x.cs.map(c => c.id)}`).join('|'), 'Para tu examen:preuda,preicfes|Para la universidad:algebra,x');
  assert.equal(g([{ id: 'algebra' }]).length, 1, 'un grupo vacío no sale');
});

test('Explorar: un solo paquete lleva el botón azul; asesorías con una lista y un botón', () => {
  assert.match(fn(td, 'tiendaPaqHTML'), /tiendaBoton\(a, !top\)/);
  const h = fn(td, 'tiendaHorasHTML');
  assert.match(h, /role="radiogroup"/); assert.equal((h.match(/tiendaBoton\(/g) || []).length, 1, 'un botón para todas');
});

test('Mis pedidos vacío dice qué hacer', () => {
  assert.match(td, /Aún no tienes pedidos/); assert.match(td, /data-v="todo"[^>]*>Ver los cursos/);
});

test('Clips se abre desde el menú y sus colores son de la gama', () => {
  assert.match(td, /data-td="clips"/);
  assert.match(read('js/practicar.js'), /cuentaDeColegio\(\)\) filas\.push\(\{ id: 'clips'/, 'una cuenta de colegio no ve Explorar');
  const act = (t, g, cole) => new Function('t', 'gestor', 'cole', `return ${app.match(/const menuActivo = \(t, gestor, cole\) => (.*);/)[1]}`)(t, g, cole);
  assert.equal(act('clips', false, false), 'tienda'); assert.equal(act('clips', false, true), 'practicar');
  for (const m of read('js/curiosidades.js').match(/name: '[^']+', color: '(#[0-9a-f]+)'/g)) assert.ok(GAMA.includes(m.slice(-8, -1)), m);
});

// ---------- Tutorías ----------
test('Tutorías: azul para tocar, sin ficha para arrastrar y sin huecos vacíos', () => {
  assert.doesNotMatch(tu, /tu-ficha|tb-corte|class="hueco"|Tu primer tema/);
  assert.doesNotMatch(cTu, /tu-ficha|tb-corte|var\(--c\)/, 'el color del curso no pinta los controles');
  assert.match(cTu, /button\.ts-c\.on \{[^}]*background: var\(--btn\)/);
  assert.match(cTu, /\.tu-materias \{[^}]*repeat\(auto-fill/, 'las materias pasan de renglón: ninguna queda cortada');
});

test('Tutorías: el mundo se elige en un selector y los temas en una lista', () => {
  assert.match(tu, /<select id="tu-mundo"/); assert.match(tu, /for="tu-mundo"/);
  assert.match(tu, /<h3>Tu asesoría<\/h3>/); assert.match(tu, /aria-label="Tu asesoría"/);
});

// ---------- Tú ----------
test('Tú: encabezado, plan, actividad y logros, en ese orden y sin repetir Aprender', () => {
  const r = fn(app, 'renderProfile'), en = s => { const i = r.indexOf(s); assert.ok(i > 0, s); return i; };
  assert.ok(en('pfCabHTML()') < en('cuentaCard()') && en('cuentaCard()') < en('pfActividadHTML()') && en('pfActividadHTML()') < en('pfLogrosHTML()'));
  assert.doesNotMatch(r + pf, /pfCursosHTML|pfMetaHTML|pm-riel|cn-dorso|voltea/);
});

test('Tú: el código está a la vista en «Mi plan» y se copia de un toque', () => {
  assert.match(fn(read('js/cuenta.js'), 'cuentaCard'), /Tu código<[^]*data-acct="copia"/);
});

test('Tú: la figura usa la gama y, si no se ha elegido, es la inicial', () => {
  const x = loadScripts(['js/ui.js', 'js/perfil.js']), cols = get(x, 'PF_COLORES'), k = get(x, 'pfCarne');
  assert.equal([...cols].join(), GAMA.join());
  assert.equal(JSON.stringify(k({})), '{"pose":"letra","color":"#0066ff"}');
  assert.equal(k({ pose: 'cheer', color: '#b18cff' }).color, '#0066ff', 'un color viejo pasa al primero de la gama');
});

test('Tú: primero los logros más cercanos; hecho es turquesa, no dorado', () => {
  const o = get(loadScripts(['js/ui.js', 'js/perfil.js']), 'pfCercanos');
  const xs = [{ id: 'a', v: 1, meta: 10 }, { id: 'b', v: 9, meta: 10 }, { id: 'c', v: 1, meta: 1, ok: true }, { id: 'd', v: 5, meta: 10 }, { id: 'e', v: 0, meta: 5 }];
  assert.equal(o(xs).map(x => x.id).join(), 'b,d,a');
  assert.match(fn(pf, 'pfLogrosHTML'), /<details class="lg-mas"/);
  assert.doesNotMatch(cPf, /--gold/); assert.match(cPf, /--hecho/);
});

test('Ajustes: un interruptor apagado se distingue (borde 3 : 1)', () => {
  assert.match(cPf, /\.toggle:not\(\.on\) \{[^}]*var\(--line-ctl\)/);
});

// ---------- la entrada ----------
test('portada: títulos en minúscula, tarjetas como las de la app y nada torcido', () => {
  const capa = cPz.slice(cPz.indexOf('/* ---- Capa «interfaz nueva»'));
  assert.ok(cPz.indexOf('/* ---- Capa «interfaz nueva»') > 0, 'falta la capa');
  assert.match(capa, /text-transform: none/); assert.match(capa, /border-radius: 16px/); assert.match(capa, /rotate: none; transform: none/);
});

test('portada: solo colores de la gama en lo que dibuja el código', () => {
  for (const c of ['#ffd257', '#ff8a7a', '#ff9d8c', '#fdeee0', '#ffd6c9', '#f5c451', '#f5e6c0', '#bfe3ff']) assert.ok(!pz.includes(c), c);
});

test('una sola escala de letra en lo nuevo', () => {
  for (const [n, c] of [['tutorias', cTu], ['perfil', cPf]]) {
    const px = [...c.matchAll(/font(?:-size)?:[^;}]*?(\d+(?:\.\d+)?)px/g)].map(m => m[0]);
    assert.equal(px.join(' | '), '', n);
  }
});

// ---------- lo que encontró la revisión (2026-12-30) ----------
test('sin conexión, el aviso y «Reintentar» siguen al cambiar de pestaña y no se dice que no hay pedidos', () => {
  const t = read('js/tienda.js');
  assert.match(t, /if \(Tienda\.fallo && !Tienda\.cargada\) return/);
  assert.match(t, /otra: renderTienda/);
});
test('Tú: el foco vuelve a «Cambiar meta», los logros quedan como estaban y una cuenta sin cursos tiene por dónde seguir', () => {
  const p = read('js/perfil.js');
  assert.match(p, /'\[data-ajustes\]'/); assert.match(p, /\.open = todos/);
  assert.match(read('js/cuenta.js'), /Aún no tienes cursos en tu cuenta\.<\/p><button[^>]*data-acct="tienda"/);
  assert.match(read('js/app.js'), /class="pf-izq"/);
});
test('solo se recomienda un paquete destacado, y «atrás» desde los clips vuelve a donde se abrieron', () => {
  assert.match(read('js/tienda.js'), /top && a\.destacado \? '<p class="td-rec">/);
  assert.match(read('js/back.js'), /menuActivo\('clips'/);
});
