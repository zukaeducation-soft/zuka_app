// Boceto a mano con Rough.js y encuadre en las lecciones de Razonamiento lógico (spec 2026-11-30-boceto-geometria).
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

test('se aplica a los 17 mundos de Razonamiento lógico, no a la lectura ni a otros cursos', () => {
  const B = get(loadScripts(['js/boceto.js']), 'BOCETO');
  assert.strictEqual(B.on, true);
  assert.strictEqual(B.encuadra, true);
  const raz = fs.readFileSync(path.join(ROOT, 'js/courses/preuda-razonamiento.js'), 'utf8');
  const mundos = [...new Set([...raz.matchAll(/'(pu-[a-z]{2}-)\d/g)].map(m => m[1]))];
  assert.strictEqual(mundos.length, 17);
  for (const m of mundos) assert.ok(B.aplica(m + '1'), m);
  const lec = fs.readFileSync(path.join(ROOT, 'js/courses/preuda-lectura.js'), 'utf8');
  for (const m of new Set([...lec.matchAll(/'(pu-[a-z]{2}-)\d/g)].map(x => x[1]))) assert.ok(!B.aplica(m + '1'), m);
  assert.ok(!B.aplica('alg-0a') && !B.aplica(undefined));
  assert.match(fs.readFileSync(path.join(ROOT, 'js/boceto.js'), 'utf8'), /\.xlab'\)/, 'las ilustraciones realistas (XLAB) no se tocan');
});

test('también en Matemáticas y Ciencias del Preicfes, y no en sus otros componentes', () => {
  const B = get(loadScripts(['js/boceto.js']), 'BOCETO');
  const ids = f => [...fs.readFileSync(path.join(ROOT, 'js/courses', f), 'utf8').matchAll(/'(icf-[a-z]{2}-[a-z0-9-]+)'/g)].map(m => m[1]);
  const ma = fs.readdirSync(path.join(ROOT, 'js/courses')).filter(f => /^preicfes-(ma|cn)-/.test(f)).flatMap(ids);
  assert.ok(ma.length > 20);
  for (const id of ma) assert.ok(B.aplica(id), id);
  const otros = fs.readdirSync(path.join(ROOT, 'js/courses')).filter(f => /^preicfes-(lc|sc|en)-/.test(f)).flatMap(ids);
  assert.ok(otros.length > 20);
  for (const id of otros) assert.ok(!B.aplica(id), id);
});

test('encuadre: el lienzo de una explicación toma la caja de su figura, centrada, con tope y sin crecer hacia abajo sin fin', () => {
  const B = get(loadScripts(['js/boceto.js']), 'BOCETO');
  const vb = { x: 0, y: 0, w: 340, h: 220 };
  // La figura de la captura del usuario: unos 120 × 120 en un lienzo de 340 × 220.
  const m = B.marco(vb, { x: 150, y: 60, w: 120, h: 120 });
  assert.ok(m.w < 200 && m.h < 200 && m.z > 1.7, JSON.stringify(m));
  assert.ok(Math.abs(m.x + m.w / 2 - 210) < 0.2 && Math.abs(m.y + m.h / 2 - 120) < 0.2, 'centrada');
  assert.ok(m.x <= 150 && m.x + m.w >= 270 && m.y <= 60 && m.y + m.h >= 180, 'la figura cabe entera');
  assert.ok(m.h <= 1.15 * m.w + 0.2, 'no más alta que 1.15 veces su ancho');
  const p = B.marco(vb, { x: 160, y: 100, w: 2, h: 2 });
  assert.ok(p.w >= 340 / B.max - 0.2 && p.z <= B.max, 'con tope');
  assert.strictEqual(B.marco(vb, { x: 5, y: 5, w: 330, h: 210 }), null, 'la que ya llena no se toca');
  assert.strictEqual(B.marco(vb, null), null);
  const u = B.une({ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: -5, w: 20, h: 5 });
  assert.strictEqual(JSON.stringify(u), JSON.stringify({ x: 0, y: -5, w: 25, h: 15 }));
});

test('poca aspereza, vértices exactos y semilla estable por pieza', () => {
  const B = get(loadScripts(['js/boceto.js']), 'BOCETO');
  const o = B.opciones(1.8, 7, null);
  assert.ok(o.roughness <= 1 && o.preserveVertices === true && o.seed === 7);
  assert.strictEqual(B.opciones(1.8, 7, [4, 5], 2).strokeWidth, 0.9, 'con el lienzo acercado el trazo se adelgaza');
  const f = B.opciones(1.2, 7, null);
  assert.ok(f.roughness < o.roughness && f.bowing < o.bowing, 'las líneas finas de apoyo (rejillas) casi no ondulan');
  assert.strictEqual(B.semilla('line.xl la#1'), B.semilla('line.xl la#1'));
  assert.notStrictEqual(B.semilla('line.xl la#1'), B.semilla('line.xl la#2'));
  assert.ok(B.semilla('x') >= 1);
});

test('la lección dice cuál es (el boceto la reconoce)', () => {
  const app = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  assert.ok(app.includes('root.dataset.leccion = l.id'));
});
