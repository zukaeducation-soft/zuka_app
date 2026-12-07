// Mapa de mundos (spec 2026-11-11-mapa-de-mundos): cada unidad es un mundo con nombre e ilustración.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const ctx = loadScripts(['js/content.js', 'js/courses/algebra.js', 'js/courses/trig.js', 'js/courses/trig-juegos.js', 'js/courses/calculo.js',
  'js/courses/geometria.js', 'js/courses/preuda-razonamiento.js', 'js/courses/preuda-lectura.js', 'js/courses/preuda.js', 'js/courses/preicfes-base.js', ...fs.readdirSync(path.join(ROOT, 'js/courses')).filter(f => /^preicfes-(?!base)/.test(f)).map(f => `js/courses/${f}`),
  'js/courses/euclidiana-base.js', ...fs.readdirSync(path.join(ROOT, 'js/courses')).filter(f => /^euclidiana-(?!base)/.test(f)).map(f => 'js/courses/' + f),
  'js/courses/aritmetica-base.js', ...fs.readdirSync(path.join(ROOT, 'js/courses')).filter(f => /^aritmetica-(?!base)/.test(f)).map(f => 'js/courses/' + f),
  'js/courses/lineal-base.js', ...fs.readdirSync(path.join(ROOT, 'js/courses')).filter(f => /^lineal-(lin|pruebas)-/.test(f)).map(f => 'js/courses/' + f),
  'js/courses/integral-base.js', ...fs.readdirSync(path.join(ROOT, 'js/courses')).filter(f => /^integral-int-/.test(f)).map(f => 'js/courses/' + f),
  'js/data.js', 'js/courses/lineal.js', 'js/courses/integral.js', 'js/courses/preicfes.js', 'js/courses/euclidiana.js', 'js/curso-aritmetica.js', 'js/worlds.js']);
const COURSES = get(ctx, 'COURSES'), WORLDS = get(ctx, 'WORLDS'), worldTrail = get(ctx, 'worldTrail');

test('cada unidad de cada curso tiene su propio mundo', () => {
  const seen = new Set();
  for (const c of COURSES) c.units.forEach((u, i) => {
    assert.ok(u.world, `${c.id} unidad ${i + 1} (${u.title}) sin world`);
    assert.ok(WORLDS[u.world], `${c.id}: el mundo '${u.world}' no existe en WORLDS`);
    assert.ok(!seen.has(u.world), `mundo '${u.world}' repetido`);
    seen.add(u.world);
  });
  // Un mundo que ya tiene lámina pero sus lecciones aún se escriben sale «En preparación» (c.soon con su world).
  for (const c of COURSES) for (const s of c.soon || []) if (s.world && WORLDS[s.world] && !seen.has(s.world)) seen.add(s.world);
  assert.equal(Object.keys(WORLDS).length, seen.size, 'no sobran mundos sin unidad');
});

test('cada mundo tiene nombre de lugar e ilustración SVG', () => {
  for (const [k, w] of Object.entries(WORLDS)) {
    assert.ok(typeof w.name === 'string' && w.name.length > 3, `${k}: nombre`);
    assert.match(w.art, /^<svg[^>]*viewBox="0 0 160 80"/, `${k}: svg 160×80`);
    assert.ok(w.art.trim().endsWith('</svg>'), `${k}: svg cerrado`);
    assert.match(w.art, /^<svg[^>]*aria-hidden="true"/, `${k}: decorativa para lectores de pantalla`);
    assert.equal((w.art.match(/<g\b/g) || []).length, (w.art.match(/<\/g>/g) || []).length, `${k}: <g> balanceados`);
    assert.ok(!/undefined|NaN/.test(w.art), `${k}: sin valores rotos`);
  }
});

test('los ids de degradado de las ilustraciones no chocan entre mundos', () => {
  const ids = Object.values(WORLDS).flatMap(w => [...w.art.matchAll(/id="([^"]+)"/g)].map(m => m[1]));
  assert.equal(new Set(ids).size, ids.length);
});

test('worldTrail pasa por todos los niveles', () => {
  assert.equal(worldTrail([0], 120), '');
  const d = worldTrail([0, 52, -52], 120);
  assert.ok(d.startsWith('M0 34'), d);
  assert.ok(d.includes('52 154'), d);
  assert.ok(d.trim().endsWith('-52 274'), d);
  assert.equal((d.match(/C/g) || []).length, 2);
});

test('worldTrail acepta el centro vertical del botón (mapa de mundos)', () => {
  const d = worldTrail([0, 58], 200, 64);
  assert.ok(d.startsWith('M0 64'), d);
  assert.ok(d.trim().endsWith('58 264'), d);
});

test('js/worlds.js está en index.html y en el SHELL del service worker', () => {
  const index = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const sw = require('./load').shell();
  assert.ok(index.includes('src="js/worlds.js"'));
  assert.ok(sw.includes("'js/worlds.js'"));
});
