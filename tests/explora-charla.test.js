// Inglés en situación (spec 2026-12-01-preicfes-mejoras-aprendizaje, segunda entrega): la conversación que se arma (`charla`)
// y el aviso que se cuelga en su lugar (`letrero`), js/explora-charla.js. Y lo demás de la segunda tanda: más modelos de
// ciencias, inflación, líneas de tiempo, interés y promedio.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const lista = [...html.matchAll(/src="(js\/[^"]+)"/g)].map(m => m[1]);
const ctx = loadScripts(lista.slice(lista.indexOf('js/explora.js'), lista.indexOf('js/player.js')).filter(f => /^js\/explora/.test(f)));
const XP = get(ctx, 'XP'), EXPLORA = get(ctx, 'EXPLORA'), SIM = get(ctx, 'SIM'), XP_LUGAR = get(ctx, 'XP_LUGAR');
const todos = f => Object.entries(EXPLORA).flatMap(([id, L]) => L.pasos.filter(f).map(p => [id, p]));
const con = (id, f) => EXPLORA[id].pasos.filter(f).length;

test('los archivos están en la app', () => {
  const pos = f => html.indexOf(`src="${f}"`);
  assert.ok(pos('js/explora-charla.js') > pos('js/explora-mapa.js'));
  assert.ok(pos('js/explora-sim-icf-en.js') > pos('js/explora-sim-icf-lc.js') && pos('js/explora-sim-icf-ma.js') > 0);
  assert.ok(pos('js/explora-sim-icf-ma.js') < pos('js/player.js'));
});

test('Inglés: cada conversación se puede armar y cada respuesta que no va dice por qué', () => {
  const l = todos(p => p.tipo === 'charla');
  assert.ok(l.length >= 6, `hay ${l.length}`);
  for (const id of ['icf-en-dialogos-1', 'icf-en-dialogos-2', 'icf-en-dialogos-3']) assert.ok(con(id, p => p.tipo === 'charla') >= 1, id);
  const t = XP.charla;
  for (const [id, p] of l) {
    const huecos = p.turnos.filter(x => x.hueco != null).length;
    assert.ok(huecos >= 1 && huecos <= 3, `${id}: de 1 a 3 huecos`);
    assert.equal(p.turnos.filter(x => x.hueco != null).map(x => x.hueco).join(), [...Array(huecos).keys()].join(), `${id}: huecos numerados en orden`);
    assert.ok(p.lugar && p.lugar.en && p.lugar.es, `${id}: dice dónde pasa`);
    assert.ok(p.fichas.length >= huecos + 1 && p.fichas.length <= 5, `${id}: sobra al menos una respuesta`);
    for (let h = 0; h < huecos; h++) assert.equal(p.fichas.filter(f => f.ok === h).length, 1, `${id}: una sola respuesta para el hueco ${h}`);
    for (const f of p.fichas) {
      assert.ok(f.t.length <= 46, `${id}: respuesta larga «${f.t}»`);
      assert.ok(f.es, `${id}: «${f.t}» trae su sentido en español`);
      if (f.ok == null) assert.ok(f.nota && f.nota.length <= 110, `${id}: por qué «${f.t}» no contesta`);
    }
    for (const x of p.turnos) if (x.t) assert.ok(x.t.length <= 70 && x.es, `${id}: «${x.t}» corto y con su sentido`);
    assert.notEqual(p.fichas.findIndex(f => f.ok === 0), 0, `${id}: la respuesta buena no va de primera`);
    const s0 = t.ini(p), s1 = t.sol(p);
    assert.equal(t.ok(s0, p), false);
    assert.equal(t.ok(s1, p), true);
    const mala = p.fichas.findIndex(f => f.ok == null);
    assert.equal(t.ok({ d: s1.d.map((x, k) => (k === mala ? 0 : x === 0 ? -1 : x)) }, p), false, 'una respuesta que no va no cumple');
    assert.ok(t.falla(p, mala, 0).length > 15);
    assert.ok(t.dice(s0, p).length <= 110);
    assert.ok(p.pista && p.pista.length <= 110, `${id}: pista`);
  }
});

test('Inglés: cada aviso se cuelga en su lugar', () => {
  const l = todos(p => p.tipo === 'letrero');
  assert.ok(con('icf-en-avisos-1', p => p.tipo === 'letrero') >= 2);
  const t = XP.letrero;
  for (const [id, p] of l) {
    assert.ok(p.lugares.length >= 3 && p.lugares.length <= 4);
    for (const g of p.lugares) assert.ok(XP_LUGAR[g], `${id}: lugar ${g} dibujado`);
    assert.equal(new Set(p.avisos.map(a => a.ok)).size, p.lugares.length, `${id}: un aviso por lugar`);
    for (const a of p.avisos) {
      assert.ok(a.t.length <= 44 && a.es && a.nota && a.nota.length <= 110, `${id}: «${a.t}»`);
      assert.ok(a.t.toLowerCase().includes(a.clave.toLowerCase()), `${id}: la palabra que delata («${a.clave}») está en el aviso`);
    }
    assert.notEqual(p.avisos.map(a => a.ok).join(), [...p.avisos.keys()].join(), `${id}: no salen ya en orden`);
    assert.ok(p.pista && p.pista.length <= 110, `${id}: pista`);
    assert.equal(t.ok(t.ini(p), p), false);
    assert.equal(t.ok(t.sol(p), p), true);
    const s1 = t.sol(p);
    assert.equal(t.ok({ d: [s1.d[1], s1.d[0], ...s1.d.slice(2)] }, p), false);
  }
});

test('segunda tanda de modelos: ciencia y cuentas', () => {
  const c = (n, v) => { const M = SIM.modelos[n]; return M.calc({ ...M.v, ...v }); };
  assert.equal(c('mezcla', { a: 1, b: 3 }).T, 35);
  assert.equal(c('mezcla', { a: 2, b: 2 }).T, 50);
  assert.equal(c('osmosis', { fuera: 5 }).neto, 0);
  assert.ok(c('osmosis', { fuera: 9 }).neto < 0, 'más sal afuera: el agua sale');
  assert.ok(c('osmosis', { fuera: 1 }).neto > 0);
  assert.equal(c('rayo', { i: 40, n: 1 }).refl, 40);
  assert.equal(Math.round(c('rayo', { i: 30, n: 2 }).refr * 10) / 10, 14.5);
  assert.equal(c('rayo', { i: 60, n: 1 }).refr, 60, 'sin cambio de material no se dobla');
  const C14 = c('atomo', { p: 6, n: 8, e: 6 });
  assert.equal(C14.sim, 'C'); assert.equal(C14.masa, 14); assert.equal(C14.carga, 0);
  assert.equal(c('atomo', { p: 8, n: 8, e: 10 }).carga, -2);
  assert.equal(c('diluye', { g: 40, V: 4 }).conc, 10);
  assert.equal(c('precios', { s: 10, i: 10 }).alcanza, 10);
  assert.ok(c('precios', { s: 5, i: 10 }).alcanza < 10);
  assert.equal(c('interes', { r: 10, t: 0 }).comp, 100);
  assert.equal(c('interes', { r: 10, t: 10 }).simple, 200);
  assert.ok(c('interes', { r: 10, t: 7 }).comp < 200 && c('interes', { r: 10, t: 8 }).comp > 200);
  assert.equal(c('media', { x: 18 }).media, 8);
  assert.equal(c('media', { x: 18 }).mediana, 6);
  assert.equal(c('media', { x: 3 }).mediana, 5);
  // La curva de calentamiento: el hielo se calienta más rápido que el agua (la mitad de calor específico).
  assert.ok(c('calienta', { t: 1 }).T - c('calienta', { t: 0 }).T > c('calienta', { t: 7 }).T - c('calienta', { t: 6 }).T);
});

test('la segunda tanda llegó a sus lecciones', () => {
  const sim = (id, n) => con(id, p => p.tipo === 'simula' && p.sim === n);
  for (const [id, n] of [['icf-cn-energia-2', 'mezcla'], ['icf-cn-celula-1', 'osmosis'], ['icf-cn-ondas-2', 'rayo'], ['icf-cn-atomo-1', 'atomo'], ['icf-cn-gases-2', 'diluye'],
    ['icf-sc-economia-2', 'precios'], ['icf-ma-finanzas-1', 'interes'], ['icf-ma-datos-2', 'media']]) assert.ok(sim(id, n) >= 1, `${id} usa ${n}`);
  for (const id of ['icf-sc-historia-2', 'icf-sc-historia-3', 'icf-sc-mundo-2']) assert.ok(con(id, p => p.linea) >= 1, `${id} tiene línea de tiempo`);
});

test('una línea de tiempo con más hitos no encima sus casillas', () => {
  const xpLinea = get(ctx, 'xpLinea');
  for (const n of [4, 5, 6]) {
    const p = xpLinea('x', { hitos: Array.from({ length: n }, (_, i) => [1900 + i, `H${i}`]), pista: 'p' }, 'i');
    for (const lado of [0, 1]) {
      const s = p.slots.filter((_, i) => i % 2 === lado).sort((a, b) => a.x - b.x);
      for (let k = 1; k < s.length; k++) assert.ok(s[k].x - s[k].w / 2 >= s[k - 1].x + s[k - 1].w / 2, `${n} hitos: casillas encimadas`);
    }
    for (const q of p.slots) assert.ok(q.x - q.w / 2 >= 0 && q.x + q.w / 2 <= 340, `${n} hitos: casilla fuera`);
  }
  for (const [id, p] of todos(q => q.linea)) for (const f of p.fichas) assert.ok(f.length * 8 + 16 <= p.slots[0].w, `${id}: «${f}» no cabe en su casilla`);
});
