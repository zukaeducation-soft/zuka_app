// Atmósfera de Matemáticas del Preicfes (spec 2026-12-04-matematicas-lista): un motivo propio por mundo detrás de la explicación.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, shell, ROOT } = require('./load');

const lee = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const ATM = get(loadScripts(['js/explora-atmosfera.js']), 'ATM');
const MUNDOS = fs.readdirSync(path.join(ROOT, 'js/courses')).map(f => /^preicfes-ma-([a-z]+)\.js$/.exec(f)).filter(Boolean).map(m => m[1]);

test('cada mundo de Matemáticas tiene su motivo, y ninguno sobra', () => {
  assert.ok(MUNDOS.length >= 17);
  assert.strictEqual(Object.keys(ATM.motivos).sort().join(), MUNDOS.sort().join());
});

test('el motivo es adorno: sin texto, sin colores escritos, sin números rotos y distinto en cada mundo', () => {
  const vistos = new Set();
  for (const m of MUNDOS) {
    const s = ATM.svg(m);
    assert.match(s, /^<svg class="atm" data-atm="[a-z]+" viewBox="0 0 360 640"[^>]*aria-hidden="true"/, m);
    assert.ok(!/<text|#[0-9a-f]{3,8}\b|rgb\(|fill="|stroke="/i.test(s), m + ': texto o color fijo');
    assert.ok(!/NaN|undefined|Infinity/.test(s), m + ': número roto');
    assert.ok((s.match(/class="atm-/g) || []).length >= 6, m + ': muy pocas piezas');
    assert.ok(/atm-(deriva|flota|respira|gira|vaiven|fluye)/.test(s), m + ': nada se mueve');
    assert.ok(!vistos.has(s), m + ': repetido'); vistos.add(s);
    assert.strictEqual(ATM.svg(m), s, m + ': cambia de una vez a otra');
  }
});

test('la matemática del adorno también es cierta: dados con sus puntos y el cuadrado de la hipotenusa', () => {
  const dados = ATM.svg('azar').match(/<circle[^>]*>/g);
  assert.strictEqual(dados.length, 15); assert.strictEqual(new Set(dados).size, 15);
  assert.ok(ATM.svg('forma').includes('M120 400l-90 -120l120 -90l90 120'));   // lado 150 = la hipotenusa de catetos 120 y 90
});

test('las lecciones de Matemáticas llevan su atmósfera (las de Ciencias, en atmosfera-ciencias.test.js)', () => {
  assert.strictEqual(ATM.de('icf-ma-lineal-1'), 'lineal');
  assert.strictEqual(ATM.de('icf-ma-azar-4'), 'azar');
  for (const id of ['icf-en-base-1', 'pu-cm-1', 'alg-0a', 'icf-ma-nada-1', null]) assert.strictEqual(ATM.de(id), null, String(id));
  assert.strictEqual(ATM.svg('nada'), '');
});

test('viene con la app, el motor la llama y los estilos no escriben colores y respetan «reducir movimiento»', () => {
  assert.ok(shell().includes("'js/explora-atmosfera.js'"));
  const xp = lee('js/explora.js');
  assert.match(xp, /ATM\.pon\(\$x\('\.xp-lienzo'\), lesson\.id\)/); assert.match(xp, /ATM\.mueve\(\$x\('\.xp-lienzo'\), i\)/);
  const css = lee('css/explora.css'), b = css.slice(css.indexOf('Atmósfera de Matemáticas'));
  assert.ok(b.length > 500 && !/#[0-9a-f]{3,8}\b/i.test(b), 'color fijo en el bloque');
  assert.match(b, /prefers-reduced-motion: reduce\) \{[^}]*\.atm-capa \{ transition: none; \}[^}]*\.atm-deriva, \.atm-flota, \.atm-respira, \.atm-gira, \.atm-vaiven, \.atm-fluye \{ animation: none; \}/);
  assert.match(b, /\.atm \{[^}]*pointer-events: none/);
});
