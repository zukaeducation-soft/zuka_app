// Cada docente asignado gestiona solo los simulacros de su componente (pedido del 2026-12-01, spec
// 2026-12-01-simulacros-por-componente): todos los de su componente en sus grupos (no solo los que creó) y ninguno de otro.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const { loadScripts, get, ROOT } = require('./load');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const puede = get(loadScripts(['js/instituciones.js']), 'instSimPuede');

const asig = [{ componente: 'matematicas', grupo: '11A' }, { componente: 'matematicas', grupo: '11B' }, { componente: 'lectura', grupo: '11C' }];
const S = (componente, grupos) => ({ componente, grupos });

test('gestiona los de su componente en sus grupos, aunque los haya creado otro', () => {
  assert.equal(puede(S('matematicas', ['11A']), asig, false), true);
  assert.equal(puede(S('matematicas', ['11A', '11B']), asig, false), true);
  assert.equal(puede(S('lectura', ['11C']), asig, false), true);
});

test('nada de otro componente, ni de un grupo que responde otro', () => {
  assert.equal(puede(S('sociales', ['11A']), asig, false), false, 'otro componente');
  assert.equal(puede(S('lectura', ['11A']), asig, false), false, 'su grupo, pero otro componente');
  assert.equal(puede(S('matematicas', ['11A', '11D']), asig, false), false, '11D lo responde otro: solo el gestor');
  assert.equal(puede(S('matematicas', []), asig, false), false);
  assert.equal(puede(S('matematicas', ['11A']), [], false), false, 'sin asignaciones no gestiona nada');
});

test('el gestor y Zuka gestionan todos', () => {
  assert.equal(puede(S('sociales', ['11Z']), [], true), true);
});

test('la pantalla usa la regla y no muestra nada de otro componente', () => {
  const js = read('instituciones/portal/docente.js');
  assert.match(js, /const simPuede = s => s\.mio !== false && instSimPuede\(s, X\.asignaciones, gestor\(\) \|\| D\.yo\.papel === 'zuka'\)/);
  assert.doesNotMatch(js, /s\.mio && vig\(\)/, 'editar, borrar y otro intento ya no dependen de quién lo creó');
  assert.equal((js.match(/simPuede\(s\) && vig\(\)/g) || []).length, 3, 'Editar en la lista, Editar en el detalle y Otro intento');
  const lista = js.slice(js.indexOf('function vSimulacros('), js.indexOf('\nconst MUESTRA'));
  assert.match(lista, /cs\.some\(c => c\.id === s\.componente\)/, 'la lista solo trae sus componentes');
  const uno = js.slice(js.indexOf('async function vSimulacro('), js.indexOf('\nconst textoH'));
  assert.match(uno, /!compsMios\(\)\.some\(c => c\.id === s\.componente\)/, 'el detalle de otro componente no se abre');
});

test('la base: el responsable gestiona todos los de su componente y grupos, y sigue sin tocar los de otro', () => {
  const m = read('supabase/migrations/20261201000008_simulacros_por_componente.sql');
  assert.match(m, /pg_get_functiondef\('privado\.docencia\(text, jsonb\)'::regprocedure\)/);
  assert.ok(m.includes("'t.gestor = g.id and not exists'"), 'editar, borrar y otro intento sin exigir ser el autor');
  assert.ok(m.includes("'coalesce(t.gestor = g.id, false) and not exists'"), 'y «mio» dice lo mismo');
  const t = read('supabase/tests/docentes.test.sql');
  assert.match(t, /el responsable gestiona el del gestor en su componente/);
  assert.match(t, /otro componente no lo gestiona/);
});
