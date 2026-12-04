// Atmósfera de Ciencias del Preicfes (spec 2026-12-04-ciencias-lista): un motivo propio por mundo detrás de la explicación.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const lee = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const ATM = get(loadScripts(['js/explora-atmosfera.js']), 'ATM');
const MUNDOS = fs.readdirSync(path.join(ROOT, 'js/courses')).map(f => /^preicfes-cn-([a-z]+)\.js$/.exec(f)).filter(Boolean).map(m => m[1]);

test('cada mundo de Ciencias tiene su motivo, y ninguno sobra', () => {
  assert.ok(MUNDOS.length >= 16);
  assert.strictEqual(Object.keys(ATM.ciencias).sort().join(), MUNDOS.sort().join());
  for (const m of MUNDOS) assert.ok(!ATM.motivos[m], m + ': choca con un mundo de Matemáticas');
});

test('el motivo es adorno: sin texto, sin colores escritos, sin números rotos y distinto en cada mundo', () => {
  const vistos = new Set(Object.keys(ATM.motivos).map(m => ATM.svg(m)));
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

test('la ciencia del adorno también es cierta', () => {
  // El átomo dibujado es el sodio: 2, 8 y 1 electrones por capa.
  const capas = [...ATM.svg('atomo').matchAll(/data-capa="(\d)"/g)].map(m => m[1]);
  assert.strictEqual([1, 2, 3].map(k => capas.filter(c => +c === k).length).join(), '2,8,1');
  // La pirámide trófica se angosta hacia arriba.
  const anchos = [...ATM.svg('ecosistemas').matchAll(/data-nivel="\d" x="[\d.]+" y="[\d.]+" width="([\d.]+)"/g)].map(m => +m[1]);
  assert.strictEqual(anchos.length, 4); anchos.reduce((a, b) => (assert.ok(b < a), b));
  // El agua: un oxígeno y dos hidrógenos por molécula.
  const agua = ATM.svg('particulas');
  assert.strictEqual((agua.match(/data-a="H"/g) || []).length, 2 * (agua.match(/data-a="O"/g) || []).length);
  // El ADN: dos hebras.
  assert.strictEqual((ATM.svg('herencia').match(/data-hebra/g) || []).length, 2);
  // El circuito está cerrado: su camino termina donde empieza.
  assert.match(ATM.svg('electrico'), /data-circuito[^>]* d="M[^"]*z"/);
});

test('las lecciones de Ciencias y de Matemáticas del Preicfes llevan atmósfera; las demás no', () => {
  assert.strictEqual(ATM.de('icf-cn-movimiento-2'), 'movimiento');
  assert.strictEqual(ATM.de('icf-cn-cts-3'), 'cts');
  assert.strictEqual(ATM.de('icf-ma-lineal-1'), 'lineal');
  for (const id of ['icf-cn-lineal-1', 'icf-ma-atomo-1', 'icf-en-base-1', 'pu-cm-1', 'icf-cn-nada-1', null]) assert.strictEqual(ATM.de(id), null, String(id));
});

test('la escena con sombra y la cuenta en su visor también en Ciencias', () => {
  const css = lee('css/explora.css'), b = css.slice(css.indexOf('Atmósfera de Matemáticas'));
  assert.match(b, /\[data-leccion\^="icf-cn-"\] \.xp-svg\.xd/);
  assert.match(b, /\[data-leccion\^="icf-cn-"\] \.xp-read:not\(:empty\)/);
});
