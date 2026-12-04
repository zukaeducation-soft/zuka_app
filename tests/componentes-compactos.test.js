// «Elige un componente» compacta e interactiva (pedido del 2026-12-04): cada componente es una fila con su figura
// propia que se despliega al tocarla; los libros del Preicfes no se muestran por ahora.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { ROOT, loadScripts, get } = require('./load');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

const ctx = loadScripts(['js/art.js', 'js/courses/preicfes-base.js']);
const BLOQUES = get(ctx, 'PI_BLOCKS');

test('cada componente del Preicfes tiene su figura, distinta, con su propia paleta de la gama', () => {
  const B = get(ctx, 'BLOCK_ART'), PAL = get(ctx, 'BLOCK_PAL'), marca = Object.values(get(ctx, 'ART_PAL'));
  const figs = BLOQUES.map(b => B[`preicfes/${b.id}`] || '');
  BLOQUES.forEach((b, i) => {
    const pal = PAL[`preicfes/${b.id}`];
    assert.match(figs[i], /^<svg viewBox="0 0 64 64"/, `${b.id} sin figura`);
    assert.ok(pal && marca.includes(pal), `${b.id}: paleta de la identidad`);
    const libres = ['#082344', '#ffffff'];   // tinta de la marca y blanco, para letras y brillos
    for (const col of figs[i].match(/#[0-9a-fA-F]{6}/g)) assert.ok(Object.values(pal).includes(col) || libres.includes(col), `${b.id}: ${col}`);
  });
  assert.equal(new Set(figs).size, BLOQUES.length, 'ninguna repetida');
  assert.equal(new Set(BLOQUES.map(b => PAL[`preicfes/${b.id}`].blue)).size, BLOQUES.length, 'cada componente con su tono');
});

test('el color de la tarjeta es el del componente y, si no tiene, el del curso', () => {
  const tinta = get(ctx, 'blockTinta');
  assert.equal(tinta({ id: 'preicfes', color: '#000000' }, { id: 'ciencias' }), get(ctx, 'BLOCK_PAL')['preicfes/ciencias'].blue);
  assert.equal(tinta({ id: 'otro', color: '#123456' }, { id: 'x' }), '#123456');
});

test('la tarjeta es una fila que se despliega: cabecera con aria-expanded, panel aparte y «Ver mundos» adentro', () => {
  const app = read('js/app.js'), r = app.slice(app.indexOf('function renderComponents(c) {'), app.indexOf('function renderLearn() {'));
  assert.match(r, /class="comp-open" data-comp="\$\{b\.id\}"[^>]*aria-expanded="\$\{abre\}"[^>]*aria-controls=/);
  assert.match(r, /<\/button>\s*<div class="comp-panel"/, 'el panel va fuera del botón: no hay botones anidados');
  assert.match(r, /class="comp-entrar" data-block="\$\{b\.id\}"/);
  assert.match(r, /style="--c:\$\{blockTinta\(c, b\)\}"/);
  assert.doesNotMatch(r, /<small>Componente \$\{k \+ 1\}/, 'sin rótulo encima del nombre');
  assert.match(r, /compAbre = /, 'recuerda cuál quedó abierto');
});

test('el panel cerrado no recibe foco y la apertura respeta «reducir movimiento»', () => {
  const css = read('css/styles.css');
  assert.match(css, /\.comp-panel \{[^}]*grid-template-rows: 0fr[^}]*visibility: hidden/);
  assert.match(css, /\.comp-card\.abre \.comp-panel \{[^}]*grid-template-rows: 1fr[^}]*visibility: visible/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{[^}]*\.comp-panel[^}]*transition: none/);
});

test('los libros no se muestran por ahora dentro de los cursos ni en «Mis libros»; con la lista vacía vuelven', () => {
  const t = loadScripts(['js/acceso.js', 'js/tienda.js']);
  t.esc = x => String(x); t.cuentaEsAdmin = () => false; t.cuentaDeColegio = () => false;
  const T = get(t, 'Tienda'), card = get(t, 'libroBloqueHTML');
  const libro = { id: 5, curso: 'preicfes', titulo: 'Pensar con números', publicado: true, version: 1, paginas: 279, muestra: 8 };
  T.libros = [libro, { ...libro, id: 1, curso: 'preuda', titulo: 'Número y forma' }];
  assert.ok(get(t, 'LIBROS_VER').ocultos.includes('preicfes'));
  assert.equal(card({ id: 'matematicas', name: 'Matemáticas', libros: [5] }), '');
  assert.equal(card({ id: 'matematicas', name: 'Matemáticas', libros: [5] }, true), '');
  assert.equal(card({ id: 'razonamiento', name: 'Razonamiento lógico', libros: [1] }), '');
  T.mios = [{ libro: 1 }, { libro: 5 }]; assert.equal(get(t, 'librosHTML')(), '', '«Mis libros» tampoco');
  get(t, 'LIBROS_VER').ocultos = [];
  assert.match(card({ id: 'razonamiento', name: 'Razonamiento lógico', libros: [1] }), /data-leer="1"/);
  assert.match(get(t, 'librosHTML')(), /Mis libros[\s\S]*data-leer="5"[\s\S]*data-leer="1"/);
});

test('por ahora la tienda no ofrece libros: ni artículos con libros, ni pestaña, ni sección, ni «incluye sus libros»', () => {
  const t = loadScripts(['js/acceso.js', 'js/tienda.js']), con = get(t, 'artConLibros'), js = read('js/tienda.js');
  assert.equal(get(t, 'LIBROS_VER').venta, false);
  assert.equal(con({ da: { fisicos: [1, 2, 3, 4] } }), true); assert.equal(con({ da: { libros: [5] } }), true); assert.equal(con({ da: { cursos: ['preicfes'] } }), false); assert.equal(con({}), false);
  assert.match(js, /listo\(x\) && \(LIBROS_VER\.venta \|\| !artConLibros\(x\)\)/, 'no entran al catálogo');
  assert.match(js, /\.filter\(v => LIBROS_VER\.venta \|\| v\[0\] !== 'libros'\)/, 'sin pestaña');
  assert.match(js, /tiendaSec\('Libros', LIBROS_VER\.venta && tiendaBandas\(\)/, 'sin sección');
  assert.match(js, /LIBROS_VER\.venta && cursoTraeLibros\(c\.id\)/);
});

test('por ahora la portada no anuncia libros: ni lámina, ni tarjeta, ni sección, ni pregunta, ni enlace', () => {
  const p = loadScripts(['js/marca.js', 'js/presentacion.js']), html = get(p, 'presentacionHTML');
  const u = n => Array.from({ length: n }, () => ({ title: 'm', lessons: [1, 2] }));
  const cs = [{ id: 'preuda', name: 'Preuniversitario UdeA', color: '#a3e635', units: u(3) }, { id: 'preicfes', name: 'Preicfes Saber 11', color: '#e879f9', units: u(2) }];
  assert.equal(get(p, 'PZ_VER').libros, false);
  const h = html(cs, { todos: cs });
  assert.doesNotMatch(h, /pz-libros|pz-prog-lib|Libros con tu curso|libros-estudiantes|#pz-libros|Libros impresos/);
  assert.doesNotMatch(h, /[Ll]ibros?/, 'ninguna mención');
  assert.doesNotMatch(h, />false<|false<\/|undefined/);
  get(p, 'PZ_VER').libros = true;
  assert.match(html(cs, { todos: cs }), /id="pz-libros"/, 'con el interruptor vuelven');
});
