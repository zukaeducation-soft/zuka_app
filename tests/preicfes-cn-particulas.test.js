// Preicfes · Ciencias · mundo base «De Qué Está Hecho Todo» (spec 2026-11-30-preicfes-cn-particulas): tercero de la ruta del
// componente, entre Indagación y Materia. Átomo y molécula, elemento, compuesto y mezcla, y calor y temperatura vistos en las
// partículas, con juegos de bolitas que no dicen el resultado mientras se responde.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const all = require('./load').enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...all, ...exp]);
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes'), EXPLORA = get(ctx, 'EXPLORA'), GAMES = get(ctx, 'GAMES'), GUIDES = get(ctx, 'GUIDES'), XP = get(ctx, 'XP'), XPK = get(ctx, 'XPK');
const U = C.units.find(u => u.world === 'icf-cn-particulas');
const IDS = ['icf-cn-particulas-1', 'icf-cn-particulas-2', 'icf-cn-particulas-3'];
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];
const retos = () => get(ctx, 'GYM_RETOS').filter(r => /^gym-i-particulas/.test(r.id));
const usos = () => [...U.lessons.flatMap(todo), ...U.exam.items.map(i => i.ex), ...retos().flatMap(r => r.steps.map(s => s.ex))];

test('el mundo base va entre Indagación y Materia, con sus tres lecciones y su lámina', () => {
  assert.ok(U, 'falta el mundo');
  const cn = C.units.filter(u => u.block === 'ciencias').map(u => u.world);
  assert.equal(cn.indexOf('icf-cn-particulas'), cn.indexOf('icf-cn-indaga') + 1);
  assert.equal(cn.indexOf('icf-cn-materia'), cn.indexOf('icf-cn-particulas') + 1);
  assert.equal(U.title, 'De Qué Está Hecho Todo');
  assert.equal(U.lessons.map(l => l.id).join(), IDS.join());
  assert.ok(!C.soon.some(s => s.world === 'icf-cn-particulas'));
  assert.ok(get(ctx, 'WORLDS')['icf-cn-particulas'].art.includes('data-style="neon"'));
});

test('la ruta sigue: recuerda Indagación, y Materia y el Átomo recuerdan las partículas', () => {
  assert.equal(EXPLORA['icf-cn-particulas-1'].amplia.conecta, 'icf-cn-indaga-2');
  IDS.slice(1).forEach((id, i) => assert.equal(EXPLORA[id].amplia.conecta, IDS[i], id));
  assert.equal(EXPLORA['icf-cn-materia-1'].amplia.conecta, 'icf-cn-particulas-3');
  assert.equal(EXPLORA['icf-cn-atomo-1'].amplia.conecta, 'icf-cn-particulas-1');
});

test('los «Tu turno» se hacen sobre la escena; los dibujados se pueden cumplir y no nacen cumplidos', () => {
  for (const id of IDS) {
    const L = EXPLORA[id], ex = L.caps.length - 2;
    for (const p of L.pasos) if (p.tipo !== 'muestra' && p.cap !== ex) assert.ok(!(p.letras || []).length, `${id}: «${p.texto}» trae opciones con letras`);
    for (const p of L.pasos) if (p.modo === 'margen') {
      assert.equal(new Set(p.meta).size, p.meta.length, `${id}: «${p.texto}» repite una nota`);
      assert.ok(p.meta.some((m, i) => m !== i), `${id}: «${p.texto}» se resuelve en orden`);
    }
    for (const p of L.pasos.filter(q => q.tipo === 'dibujo')) {
      assert.equal(XP.dibujo.ok(XP.dibujo.ini(p), p), false, `${id}: «${p.texto}» nace cumplido`);
      assert.equal(XP.dibujo.ok(XP.dibujo.sol(p), p), true, `${id}: «${p.texto}» no se puede cumplir`);
    }
  }
  const claves = IDS.map(id => { const L = EXPLORA[id]; return String(L.pasos.find(p => p.cap === L.caps.length - 2 && p.tipo !== 'muestra').meta); });
  assert.equal(new Set(claves).size, 3, claves.join());
});

// Los que siguen en la evaluación y el gimnasio; los de las lecciones (js/games/cn-particulas.js) los revisa tests/cn-hilo.test.js.
const NUEVOS = ['arma-molecula', 'cuenta-atomos', 'llena-frasco', 'flecha-calor', 'temperatura-final'];
const todas = (g, p, base) => {
  let out = [{ ...base }];
  for (const m of g.manijas(p)) {
    const ks = [].concat(m.k), mn = [].concat(m.min), mx = [].concat(m.max), ps = [].concat(m.paso);
    ks.forEach((k, i) => { const n = []; for (const o of out) for (let x = mn[i]; x <= mx[i] + 1e-9; x += ps[i] ?? ps[0]) n.push({ ...o, [k]: Math.round(x * 1000) / 1000 }); out = n; });
  }
  return out;
};
test('juegos nuevos: puros, con guía, se pueden cumplir, no nacen cumplidos y no dibujan huecos', () => {
  const U2 = usos().filter(e => NUEVOS.includes(e.game));
  assert.equal(new Set(U2.map(e => e.game)).size, NUEVOS.length);
  for (const e of U2) {
    const g = GAMES[e.game], p = e.params, s = g.solve(p);
    assert.ok(GUIDES[e.game], `${e.game} sin guía`);
    assert.equal(g.grade(s, p).ok, true, e.game);
    assert.equal(g.grade(g.ini(p), p).ok, false, e.game);
    for (const v of [g.ini(p), s]) for (const f of [0, 0.5, 1]) assert.ok(!/NaN|undefined|Infinity/.test(g.dib(v, XPK, p, f)), `${e.game} ${f}`);
    // Los de armar o poner algo «entre» admiten varias respuestas; los demás, una sola.
    const n = todas(g, p, s).filter(v => g.grade(v, p).ok).length;
    if (['llena-frasco', 'agita-particulas'].includes(e.game)) assert.ok(n >= 1, e.game); else assert.equal(n, 1, `${e.game}: ${n} respuestas`);
  }
});

test('la química y el calor de los juegos', () => {
  const A = GAMES['arma-molecula'], C2 = GAMES['cuenta-atomos'], F = GAMES['llena-frasco'], K = GAMES['cuenta-clases'], H = GAMES['flecha-calor'], T = GAMES['temperatura-final'], M = GAMES['agita-particulas'];
  const agua = { atomos: ['H', 'O'], meta: [2, 1], max: 4 };
  assert.equal(A.grade({ a: 2, b: 1 }, agua).ok, true); assert.equal(A.grade({ a: 1, b: 2 }, agua).ok, false);
  const s = C2.solve({ n: 3, atomos: ['C', 'O'], sub: [1, 2], max: 12 }); assert.equal(`${s.a},${s.b}`, '3,6');
  const tipos = [{ f: 'O₂', atomos: ['O', 'O'] }, { f: 'H₂', atomos: ['H', 'H'] }, { f: 'H₂O', atomos: ['H', 'H', 'O'] }];
  const frasco = (pide, a, b, c) => F.grade({ t0: a, t1: b, t2: c }, { pide, tipos, max: 6 }).ok;
  assert.equal(frasco('elemento', 3, 0, 0), true); assert.equal(frasco('elemento', 0, 0, 3), false); assert.equal(frasco('elemento', 2, 2, 0), false);
  assert.equal(frasco('compuesto', 0, 0, 3), true); assert.equal(frasco('compuesto', 3, 0, 0), false); assert.equal(frasco('compuesto', 1, 0, 3), false);
  assert.equal(frasco('mezcla', 2, 0, 2), true); assert.equal(frasco('mezcla', 0, 0, 4), false);
  assert.equal(frasco('mezcla-elementos', 2, 2, 0), true); assert.equal(frasco('mezcla-elementos', 2, 0, 2), false);
  assert.equal(frasco('compuesto', 0, 0, 1), false, 'una sola partícula no alcanza');
  const k = K.solve({ caja: [{ f: 'O₂', atomos: ['O', 'O'], n: 3 }, { f: 'H₂O', atomos: ['H', 'H', 'O'], n: 2 }] }); assert.equal(`${k.s},${k.a}`, '2,2');
  assert.equal(H.solve({ a: { t: 80 }, b: { t: 20 } }).d, 1); assert.equal(H.solve({ a: { t: 5 }, b: { t: 30 } }).d, -1); assert.equal(H.solve({ a: { t: 25 }, b: { t: 25 } }).d, 0);
  assert.equal(T.solve({ a: 20, b: 60 }).t, 40);
  assert.equal(M.grade({ t: 40 }, { a: 20, c: 60 }).ok, true); assert.equal(M.grade({ t: 20 }, { a: 20, c: 60 }).ok, false); assert.equal(M.grade({ t: 70 }, { a: 20, c: 60 }).ok, false);
});

test('la evaluación tiene tres preguntas por lección, con juegos distintos', () => {
  const ev = U.exam.items;
  assert.equal(ev.length, 9);
  for (const id of IDS) assert.equal(ev.filter(it => it.lesson === id).length, 3, id);
});

test('el gimnasio tiene un reto de Fuerza y uno de Élite', () => {
  assert.equal(retos().map(r => r.level).sort().join(), '2,3');
});
