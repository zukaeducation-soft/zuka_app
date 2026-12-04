// Rutas sugeridas de aprendizaje (spec 2026-12-04-rutas-aprendizaje).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const html = read('index.html');
const all = require('./load').enRepo(html).filter(f => /content|games\/|courses\/|curso-aritmetica|data\.js|worlds|guia|acceso|gimnasio|art\.js|alg-practica|rutas/.test(f));
const ctx = loadScripts(all);
const COURSES = get(ctx, 'COURSES'), RUTAS = get(ctx, 'RUTAS'), RUTA_PREVIOS = get(ctx, 'RUTA_PREVIOS'), rutaEstado = get(ctx, 'rutaEstado');
const byId = Object.fromEntries(COURSES.map(c => [c.id, c]));
const lecs = id => byId[id].units.flatMap(u => u.lessons).map(l => l.id);
const hecho = (...ids) => Object.fromEntries(ids.flatMap(lecs).map(l => [l, true]));
const R = id => RUTAS.find(r => r.id === id);
const est = (r, o = {}) => rutaEstado(R(r), { cursos: o.cursos || byId, done: o.done || {}, se: o.se || [] });
const de = (e, id) => e.cursos.find(x => x.id === id);

test('las rutas: fundamentos, ingeniería y ciencias, con cursos que existen y sin repetir', () => {
  assert.equal(RUTAS.map(r => r.id).join(), 'fundamentos,ingenieria,ciencias');
  assert.equal(R('fundamentos').etapas.map(e => e.cursos.join('+')).join(' > '), 'aritmetica > algebra > trig');
  for (const r of RUTAS) {
    const ids = r.etapas.flatMap(e => e.cursos);
    assert.equal(new Set(ids).size, ids.length, `${r.id} repite un curso`);
    ids.forEach(id => assert.ok(byId[id], `${r.id}: ${id} no existe`));
    assert.ok(r.name && r.para && r.etapas.every(e => e.t), `${r.id}: nombre, para quién y rótulos`);
  }
  assert.deepEqual([...R('ingenieria').etapas[0].cursos].sort(), ['calc', 'geo']);
  assert.ok(R('ciencias').etapas[0].cursos.includes('euc'));
});

test('los prerrequisitos siguen los planes: nadie va antes que lo que pide', () => {
  assert.equal(RUTA_PREVIOS.calc.join(), 'algebra,trig');
  assert.equal(RUTA_PREVIOS.int.join(), 'calc');
  assert.equal(RUTA_PREVIOS.lin.join(), 'geo');
  for (const r of RUTAS) {
    const pos = {}; r.etapas.forEach((e, i) => e.cursos.forEach(id => { pos[id] = i; }));
    for (const [id, i] of Object.entries(pos)) for (const p of RUTA_PREVIOS[id] || []) if (p in pos) assert.ok(pos[p] < i, `${r.id}: ${p} debe ir antes que ${id}`);
  }
  Object.keys(RUTA_PREVIOS).forEach(id => assert.ok(byId[id], id));
});

test('sin nada hecho: en Fundamentos toca Aritmética y lo demás espera', () => {
  const e = est('fundamentos');
  assert.equal(e.toca, 'aritmetica');
  assert.equal(de(e, 'aritmetica').estado, 'ahora');
  assert.equal(de(e, 'algebra').estado, 'luego');
  assert.equal(de(e, 'algebra').faltan.join(), 'aritmetica');
  assert.equal(e.p, 0);
});

test('con el 80 % de un curso, queda listo y abre el siguiente', () => {
  const ls = lecs('aritmetica'), done = Object.fromEntries(ls.slice(0, Math.ceil(ls.length * 0.8)).map(l => [l, true]));
  const e = est('fundamentos', { done });
  assert.equal(de(e, 'aritmetica').estado, 'listo');
  assert.equal(e.toca, 'algebra');
  const poco = Object.fromEntries(ls.slice(0, Math.floor(ls.length * 0.5)).map(l => [l, true]));
  assert.equal(est('fundamentos', { done: poco }).toca, 'aritmetica');
});

test('«Ya lo sé» cuenta como listo; Ingeniería espera a Fundamentos', () => {
  const sin = est('ingenieria');
  assert.equal(sin.toca, null);
  assert.equal(de(sin, 'calc').faltan.join(), 'algebra,trig');
  const e = est('ingenieria', { se: ['aritmetica', 'algebra', 'trig'] });
  assert.equal(e.toca, 'calc');
  assert.equal(de(e, 'geo').estado, 'ahora');
  assert.equal(de(e, 'lin').estado, 'luego');
  assert.equal(de(e, 'lin').faltan.join(), 'geo');
  const e2 = est('ingenieria', { se: ['algebra', 'trig', 'calc'] });
  assert.equal(e2.toca, 'geo');
  assert.equal(de(e2, 'int').estado, 'ahora');
});

test('un curso que no está publicado sale «pronto» y no cierra el paso a los demás', () => {
  const cursos = { ...byId }; delete cursos.calc;
  const e = est('ingenieria', { cursos, se: ['algebra', 'trig'] });
  assert.equal(de(e, 'calc').estado, 'pronto');
  assert.equal(de(e, 'int').estado, 'ahora', 'su previo no está en la app: no lo frena');
  assert.equal(e.toca, 'geo');
});

test('la ruta terminada: sin «te toca» y avance completo', () => {
  const e = est('fundamentos', { done: hecho('aritmetica', 'algebra', 'trig') });
  assert.equal(e.toca, null);
  assert.equal(e.fin, true);
  assert.equal(e.p, 1);
});

test('la sección va en el Inicio, con su estilo, y la elección se guarda en la nube', () => {
  assert.ok(html.includes('js/rutas.js'), 'registrado en index.html');
  assert.ok(html.indexOf('js/rutas.js') > html.indexOf('js/inicio.js'), 'después de inicio.js');
  assert.match(read('js/inicio.js'), /rutasHTML\(/);
  assert.match(read('css/inicio.css'), /\.hm-rutas/);
  assert.match(read('js/estado.js'), /'ruta', 'rutaSe'/);
});
