// Organismos naturalistas de biología (spec 2026-12-04-ciencias-desde-cero, sección «Biología real»): el kit BIO.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const lee = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const BIO = get(loadScripts(['js/explora-lab.js', 'js/explora-bio.js']), 'BIO');
const SERES = ['pasto', 'mata', 'alga', 'arbol', 'hoja', 'flor', 'tomate', 'hongo', 'saltamontes', 'grillo', 'hormiga', 'garrapata', 'abeja', 'bacteria',
  'lombriz', 'caracol', 'pez', 'rana', 'anfibio', 'culebra', 'garza', 'rapaz', 'pajaro', 'raton', 'cuy', 'chiguiro', 'hipo', 'vaca', 'liebre', 'persona'];

test('el kit va después de las ilustraciones de laboratorio', () => {
  const html = lee('index.html');
  assert.ok(html.indexOf('js/explora-bio.js') > html.indexOf('js/explora-lab.js'));
  assert.ok(html.indexOf('js/explora-bio.js') < html.indexOf('js/explora-det-icf-cn-ecosistemas.js'));
});

test('cada ser vivo es una ilustración con volumen: varios tonos, sin texto y sin números rotos', () => {
  const vistos = new Set();
  for (const k of SERES) {
    assert.equal(typeof BIO[k], 'function', k);
    const s = BIO[k]({});
    assert.ok(!/NaN|undefined|Infinity/.test(s), `${k}: número roto`);
    assert.ok(!/<text/.test(s), `${k}: lleva texto`);
    assert.match(s, /class="xlab|data-bio/, `${k}: sin la marca de ilustración realista`);
    const tonos = new Set((s.match(/#[0-9a-f]{3,8}\b/gi) || []).map(c => c.toLowerCase()));
    assert.ok(tonos.size >= 4, `${k}: solo ${tonos.size} tonos (es una silueta plana)`);
    assert.ok(!vistos.has(s), `${k}: repetido`); vistos.add(s);
    assert.equal(BIO[k]({}), s, `${k}: cambia de una vez a otra`);
  }
});

test('Ecosistemas y Herencia dibujan sus seres con el kit', () => {
  for (const m of ['ecosistemas', 'herencia']) assert.ok((lee(`js/explora-det-icf-cn-${m}.js`).match(/\bBIO[.[]/g) || []).length >= 3, m);
});
