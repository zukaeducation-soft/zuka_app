// Orden de las tareas de una lección (js/content.js). Desde el 2026-12-01 las lecciones no tienen video: lo único que
// se muestra antes de los ejercicios es la explicación interactiva (Explora), y solo si la lección la tiene. Las partes
// de explicación de Preicfes/Preuniversitario llevan `xp` y van en `more` con `after: n`; los videos sueltos no salen.
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadScripts, get } = require('./load');

// Los objetos nacen en el contexto vm (otro prototipo): se normalizan con JSON para compararlos.
const conExplora = (...ids) => {
  const ctx = loadScripts(['js/content.js']);
  const explora = Object.fromEntries(ids.map(id => [id, { caps: ['a'], pasos: [] }]));
  require('vm').runInContext('var EXPLORA = ' + JSON.stringify(explora) + ';', ctx);
  return ctx;
};
const build = ctx => l => JSON.parse(JSON.stringify(get(ctx, 'buildQueue')(l)));
const clip = n => ({ k: 'clip', n }), ex = i => ({ k: 'ex', i });

test('sin Explora no hay explicación: solo ejercicios, aunque la lección tenga video', () => {
  const b = build(conExplora());
  assert.deepEqual(b({ id: 'x', clip: { bunny: 'abc' }, ex: [1, 2] }), [ex(0), ex(1)]);
});

test('con Explora, la explicación va primero y luego los ejercicios', () => {
  const b = build(conExplora('x'));
  assert.deepEqual(b({ id: 'x', clip: {}, ex: [1] }), [clip(0), ex(0)]);
});

test('un video suelto en `more` (sin xp) no se muestra nunca', () => {
  const b = build(conExplora('x'));
  assert.deepEqual(b({ id: 'x', clip: {}, more: [{ bunny: 'v2' }], ex: [1, 2] }), [clip(0), ex(0), ex(1)]);
});

test('una parte de explicación con xp y `after` va antes de su ejercicio', () => {
  const b = build(conExplora('x'));
  assert.deepEqual(b({ id: 'x', clip: { xp: 0 }, more: [{ after: 2, xp: 1 }], ex: [1, 2, 3, 4] }), [clip(0), ex(0), ex(1), clip(1), ex(2), ex(3)]);
});

test('una parte de explicación con `after` mayor que los ejercicios va al final', () => {
  const b = build(conExplora('x'));
  assert.deepEqual(b({ id: 'x', clip: { xp: 0 }, more: [{ after: 9, xp: 1 }], ex: [1, 2] }), [clip(0), ex(0), ex(1), clip(1)]);
});

test('un laboratorio no tiene explicación en la cola', () => {
  const b = build(conExplora('x'));
  assert.deepEqual(b({ id: 'x', lab: true, clip: {}, ex: [1] }), [ex(0)]);
});
