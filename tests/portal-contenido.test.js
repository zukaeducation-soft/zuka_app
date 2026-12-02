// «Cursos y lecciones» del portal sin saturar (pedido del 2026-12-01, spec 2026-12-01-portal-contenido): las lecciones se
// agrupan por componente (pestañas) y por mundo (filas plegables con su avance), para el gestor, el docente y el administrador.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const { loadScripts, get, ROOT } = require('./load');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const grupos = get(loadScripts(['js/instituciones.js']), 'instGrupos');

const comps = [
  { id: 'ma', nombre: 'Matemáticas', mundos: [{ nombre: 'Datos', lecciones: ['m1', 'm2'] }, { nombre: 'Azar', lecciones: ['m3'] }, { nombre: 'Repaso', lecciones: ['m9'], extra: true }] },
  { id: 'lc', nombre: 'Lectura Crítica', mundos: [{ nombre: 'Leer', lecciones: ['l1', 'l2', 'l3'] }] },
];
const L = (id, n) => ({ id, titulo: id.toUpperCase(), n });

test('agrupa por componente y mundo, con el avance de cada uno', () => {
  const g = JSON.parse(JSON.stringify(grupos([L('m1', 2), L('m2', 0), L('m3', 4), L('l1', 4), L('l2', 4), L('l3', 0)], 4, comps)));
  assert.deepEqual(g.map(x => x.nombre), ['Matemáticas', 'Lectura Crítica']);
  assert.deepEqual(g[0].mundos.map(m => [m.nombre, m.ls.length]), [['Datos', 2], ['Azar', 1]], 'sin los mundos extra');
  assert.equal(g[0].mundos[0].p, 0.25, '2 de 8 posibles');
  assert.equal(g[0].mundos[1].p, 1); assert.equal(g[0].mundos[1].todos, 1, 'lecciones que ya hicieron todos');
  assert.equal(g[0].p, 6 / 12); assert.equal(g[1].p, 8 / 12);
});

test('el docente solo ve su componente: los grupos sin lecciones no salen', () => {
  const g = grupos([L('l1', 1), L('l2', 0), L('l3', 0)], 3, comps);
  assert.equal(g.length, 1); assert.equal(g[0].nombre, 'Lectura Crítica');
});

test('un curso sin mundos se parte en tramos cortos, en orden', () => {
  const ls = Array.from({ length: 14 }, (_, i) => L(`a${i}`, i % 2));
  const g = grupos(ls, 2, []);
  assert.equal(g.length, 1);
  assert.deepEqual(JSON.parse(JSON.stringify(g[0].mundos.map(m => [m.nombre, m.ls.length]))), [['Lecciones 1 a 6', 6], ['Lecciones 7 a 12', 6], ['Lecciones 13 y 14', 2]]);
  assert.equal(g[0].mundos[1].desde, 7, 'el número de cada lección sigue el del curso');
  assert.equal(grupos([], 3, comps).length, 0);
});

test('sin estudiantes no hay divisiones por cero', () => {
  const g = grupos([L('m1', 0)], 0, comps);
  assert.equal(g[0].p, 0); assert.equal(g[0].mundos[0].p, 0); assert.equal(g[0].mundos[0].todos, 0);
});

test('la vista usa pestañas por componente y mundos plegables, no la cuadrícula de fichas', () => {
  const js = read('instituciones/portal/portal.js'), i = js.indexOf('function vContenido('), f = js.slice(i, js.indexOf('\n}\n', i));
  assert.match(f, /instGrupos\(/);
  assert.doesNotMatch(f, /po-mapa/);
  assert.match(f, /role="tablist"/); assert.match(f, /role="tab"/); assert.match(f, /aria-selected=/);
  assert.match(f, /<details class="po-mundo"/); assert.match(f, /<summary>/);
  assert.match(f, /data-l="/, 'cada lección sigue abriendo quién falta');
  const css = read('instituciones/portal/portal.css');
  for (const s of ['.po-comps', '.po-mundo', '.po-lecs']) assert.ok(css.includes(s), s);
  assert.match(css, /\.po-mundo summary \{[^}]*min-height: (4[4-9]|[56]\d)px/, 'fila cómoda de tocar');
});
