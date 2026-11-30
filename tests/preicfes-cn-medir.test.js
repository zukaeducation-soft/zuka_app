// Preicfes · Ciencias · mundo base «Medir y Leer Datos» (spec 2026-11-30-preicfes-cn-medir): primero de la ruta del componente,
// cuatro lecciones con explicación desde cero e ilustraciones, «Tu turno» sobre la escena, juegos nuevos de medición que no dicen el
// resultado mientras se responde, y la lección de Indagación que ahora recuerda las relaciones.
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
const U = C.units.find(u => u.world === 'icf-cn-medir');
const IDS = ['icf-cn-medir-1', 'icf-cn-medir-2', 'icf-cn-medir-3', 'icf-cn-medir-4'];
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];

test('el mundo base abre Ciencias, con sus cuatro lecciones del temario y su lámina', () => {
  assert.ok(U, 'falta el mundo');
  assert.equal(C.units.find(u => u.block === 'ciencias'), U, 'va primero en Ciencias');
  assert.equal(U.title, 'Medir y Leer Datos');
  assert.equal(U.lessons.map(l => l.id).join(), IDS.join());
  assert.ok(!C.soon.some(s => s.world === 'icf-cn-medir'));
  assert.ok(get(ctx, 'WORLDS')['icf-cn-medir'].art.includes('data-style="neon"'));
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
});

test('la ruta sigue: la base empieza desde cero e Indagación la recuerda', () => {
  assert.equal(EXPLORA['icf-cn-medir-1'].amplia.conecta, null);
  IDS.slice(1).forEach((id, i) => assert.equal(EXPLORA[id].amplia.conecta, IDS[i], id));
  assert.equal(EXPLORA['icf-cn-indaga-1'].amplia.conecta, 'icf-cn-medir-4');
});

const NUEVOS = ['regla-mide', 'probeta-desplaza', 'llena-probeta', 'balanza-masa', 'peso-planeta', 'pon-dato', 'caida-cuadrado'];
const posiciones = (g, p, s) => {
  const [m] = g.manijas(p), ks = [].concat(m.k), mn = [].concat(m.min), mx = [].concat(m.max), ps = [].concat(m.paso);
  let out = [{ ...s }];
  ks.forEach((k, i) => { const n = []; for (const o of out) for (let x = mn[i]; x <= mx[i] + 1e-9; x += ps[i] ?? ps[0]) n.push({ ...o, [k]: Math.round(x * 1000) / 1000 }); out = n; });
  return out;
};
test('juegos nuevos: puros, con guía, una sola respuesta y sin decir el resultado antes de comprobar', () => {
  const usos = [...U.lessons.flatMap(todo), ...U.exam.items.map(i => i.ex), ...get(ctx, 'GYM_RETOS').filter(r => /gym-i-medir/.test(r.id)).flatMap(r => r.steps.map(s => s.ex))].filter(e => NUEVOS.includes(e.game));
  assert.equal(new Set(usos.map(e => e.game)).size, NUEVOS.length);
  for (const e of usos) {
    const g = GAMES[e.game], p = e.params, s = g.solve(p);
    assert.ok(GUIDES[e.game], `${e.game} sin guía`);
    assert.equal(g.grade(s, p).ok, true, e.game);
    assert.equal(g.grade(g.ini(p), p).ok, false, e.game);
    assert.equal(posiciones(g, p, s).filter(v => g.grade(v, p).ok).length, 1, `${e.game}: más de una respuesta`);
    for (const v of [g.ini(p), s]) for (const f of [0, 0.5, 1]) assert.ok(!/NaN|undefined|Infinity/.test(g.dib(v, XPK, p, f)), `${e.game} ${f}`);
    const resp = g.grade(s, p).solution.replace(/^.*= */, '').replace(/[$\\, ]|[a-zA-ZÁ-ú°]+/g, '');
    if (resp.length > 1 && !['llena-probeta', 'balanza-masa'].includes(e.game)) assert.ok(!g.dib(g.ini(p), XPK, p, 0).includes(`>${resp}<`), `${e.game} muestra ${resp} antes de comprobar`);
  }
});

test('las cuentas de ciencias que piden los ejercicios', () => {
  const R = GAMES['regla-mide'], P = GAMES['probeta-desplaza'], W = GAMES['peso-planeta'], C2 = GAMES['caida-cuadrado'], B = GAMES['balanza-masa'];
  assert.equal(R.solve({ a: 20, b: 67 }).l, 4.7);
  assert.equal(P.solve({ antes: 40, despues: 65 }).v, 25);
  assert.equal(W.solve({ m: 12, g: 1.5 }).w, 18);
  assert.equal(C2.solve({ k: 5, t: 3 }).d, 45);
  assert.equal(B.solve({ pesas: [500, 500, 500, 250] }).g, 1750);
});

test('la evaluación tiene tres preguntas por lección, con juegos distintos y la A–D repartida', () => {
  const ev = U.exam.items;
  assert.equal(ev.length, 12);
  for (const id of IDS) assert.equal(ev.filter(it => it.lesson === id).length, 3, id);
  const g = ev.map(it => it.ex.game).filter(x => x !== 'opcion-examen');
  assert.equal(new Set(g).size, g.length);
});
