// Boceto a mano con Rough.js en las lecciones de Geometría (spec 2026-11-30-boceto-geometria).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT, shell } = require('./load');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

test('Rough.js viene con la app, con su licencia, antes del boceto', () => {
  const r = fs.readFileSync(path.join(ROOT, 'js/vendor/rough.min.js'), 'utf8');
  assert.ok(r.length > 20000 && /MIT License/.test(r.slice(0, 200)));
  assert.ok(!/^\s*['"]use strict/.test(r));
  const a = html.indexOf('js/vendor/rough.min.js'), b = html.indexOf('js/boceto.js');
  assert.ok(a > 0 && b > a);
  assert.ok(shell().includes("'js/vendor/rough.min.js'") && shell().includes("'js/boceto.js'"));
});

test('solo se aplica a Geometría y se apaga con una bandera', () => {
  const B = get(loadScripts(['js/boceto.js']), 'BOCETO');
  assert.strictEqual(B.on, true);
  assert.ok(B.aplica('pu-ge-1') && B.aplica('pu-ge-6'));
  assert.ok(!B.aplica('pu-cm-1') && !B.aplica('alg-0a') && !B.aplica(undefined));
  B.on = false;
  assert.ok(!B.aplica('pu-ge-1'));
});

test('poca aspereza, vértices exactos y semilla estable por pieza', () => {
  const B = get(loadScripts(['js/boceto.js']), 'BOCETO');
  const o = B.opciones(1.8, 7, null);
  assert.ok(o.roughness <= 1 && o.preserveVertices === true && o.seed === 7);
  assert.strictEqual(B.semilla('line.xl la#1'), B.semilla('line.xl la#1'));
  assert.notStrictEqual(B.semilla('line.xl la#1'), B.semilla('line.xl la#2'));
  assert.ok(B.semilla('x') >= 1);
});

test('la lección dice cuál es (el boceto la reconoce)', () => {
  const app = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  assert.ok(app.includes('root.dataset.leccion = l.id'));
});
