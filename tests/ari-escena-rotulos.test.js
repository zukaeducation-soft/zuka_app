// Rótulos opcionales de dos juegos de Aritmética que usa el gimnasio (spec 2026-12-28-gimnasio-aritmetica) y miles en las fórmulas.
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadScripts, get, enRepo, htmlRepo } = require('./load');

const ctx = loadScripts(enRepo(htmlRepo()).filter(f => /content|games\/|guia/.test(f)));
const GAMES = get(ctx, 'GAMES');
const K = { t: (x, y, s) => `${s}; `, r: () => '', c: () => '', l: () => '', f: (f, h) => h };   // pincel que solo deja los textos

test('op-llena-cajas: con `grupo`, el total es lo que hace falta; sin él, sigue hablando de cajas', () => {
  const G = GAMES['op-llena-cajas'], p = { total: 36, caja: 10, cosa: 'vasos', grupo: ['paquete', 'paquetes'] }, q = { total: 47, caja: 6, cosa: 'huevos' };
  assert.equal(G.aviso({ c: 4 }, p), '4 paquetes traen 40: el último no se usa completo.');
  assert.match(G.dib({ c: 4 }, K, p, 1), /hacen falta 36 vasos, paquetes de 10/);
  assert.doesNotMatch([2, 3, 4].map(c => G.aviso({ c }, p) + G.bien({ c }, p) + G.lee({ c }, p) + G.dib({ c }, K, p, 1)).join(), /cajas|solo hay/);
  assert.match(G.aviso({ c: 8 }, q), /solo hay 47/);
  assert.match(G.dib({ c: 7 }, K, q, 1), /47 huevos, cajas de 6/);
});

test('rz-tanque-porc: rótulos propios con `et` y `arriba`', () => {
  const G = GAMES['rz-tanque-porc'], p = { cap: 300, pc: 80, paso: 5 };
  assert.match(G.dib({ k: 0 }, K, p, 0), /tanque de 300 L.*llenar al 80 %/);
  const h = G.dib({ k: 0 }, K, { ...p, et: 'cayeron 300 L', arriba: 'se pierde el 20 %' }, 1);
  assert.match(h, /cayeron 300 L.*se pierde el 20 %/);
  assert.doesNotMatch(h, /tanque de|llenar al/);
});

test('los miles conservan su espacio dentro de la fórmula', () => {
  assert.match(GAMES['rz-precio-unidad'].texto({ n: 5, P: 4000, cosa: 'pan' }), /4\\,000/);
  assert.match(GAMES['rz-repite'].texto({ P0: 1000, pc: 10, n: 2 }), /1\\,000.*1\\,210/);
});
