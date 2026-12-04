// Preicfes · Matemáticas · mundo base «Potencias, Raíces y Plano» (spec 2026-11-30-preicfes-ma-potencias): segundo de base de la
// ruta, antes de Áreas. Tres lecciones con explicación desde cero, «Tu turno» sobre la escena (sin «subraya A, B o C»), cuatro juegos
// nuevos que no dicen el resultado mientras se responde, y Áreas-1 que ahora recuerda el cuadrado.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const all = require('./load').enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...all, ...exp]);
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes'), EXPLORA = get(ctx, 'EXPLORA'), GAMES = get(ctx, 'GAMES'), GUIDES = get(ctx, 'GUIDES');
const XPK = get(ctx, 'XPK');
const U = C.units.find(u => u.world === 'icf-ma-potencias');
const IDS = ['icf-ma-potencias-1', 'icf-ma-potencias-2', 'icf-ma-potencias-3'];
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];

test('el mundo va después de Proporción y antes de Números (hilo 2026-12-03), con sus tres lecciones del temario y su lámina', () => {
  assert.ok(U, 'falta el mundo');
  const mat = C.units.filter(u => u.block === 'matematicas').map(u => u.world);
  assert.equal(mat.indexOf('icf-ma-potencias'), mat.indexOf('icf-ma-proporcion') + 1);
  assert.equal(mat.indexOf('icf-ma-numeros'), mat.indexOf('icf-ma-potencias') + 1);
  assert.equal(U.title, 'Potencias, Raíces y Plano');
  assert.equal(U.lessons.map(l => l.id).join(), IDS.join());
  assert.ok(!C.soon.some(s => s.world === 'icf-ma-potencias'), 'ya no sale «En preparación»');
  assert.ok(get(ctx, 'WORLDS')['icf-ma-potencias'].art.includes('data-style="neon"'));
});

test('cada «Tu turno» se responde sobre la escena: la A–D solo en «Así lo pregunta el examen»', () => {
  for (const id of IDS) {
    const L = EXPLORA[id], ex = L.caps.length - 2;
    for (const p of L.pasos) if (p.tipo === 'hoja' && p.cap !== ex) assert.fail(`${id}: «${p.texto}» es una A–D fuera del examen`);
    assert.ok(L.pasos.filter(p => p.tipo !== 'muestra' && p.tipo !== 'cierre').length >= 7, `${id}: pocos «Tu turno»`);
  }
});

test('la ruta sigue el hilo: cada lección recuerda la que le dice su paso «conecta»', () => {
  for (const id of IDS) assert.equal(EXPLORA[id].amplia.conecta, (EXPLORA[id].pasos.find(p => p.conecta) || {}).conecta, id);   // el hilo (2026-12-03) decide la lección anterior
});

const NUEVOS = ['patio-cuadrado', 'saltos-de-diez', 'ubica-punto', 'mide-tramo'];
// Todas las posiciones de las manijas (una o dos coordenadas).
const posiciones = (g, p, s) => {
  const [m] = g.manijas(p), ks = [].concat(m.k), mn = [].concat(m.min), mx = [].concat(m.max), ps = [].concat(m.paso);
  let out = [{ ...s }];
  ks.forEach((k, i) => { const n = []; for (const o of out) for (let x = mn[i]; x <= mx[i] + 1e-9; x += ps[i] ?? ps[0]) n.push({ ...o, [k]: Math.round(x * 1000) / 1000 }); out = n; });
  return out;
};
test('juegos nuevos: puros, con guía, una sola respuesta y sin decir el resultado antes de comprobar', () => {
  // Desde el 2026-12-04 la evaluación usa los juegos de las lecciones: estos cuatro quedan en los retos del gimnasio.
  const usos = [...U.lessons.flatMap(todo), ...U.exam.items.map(i => i.ex), ...get(ctx, 'GYM_RETOS').flatMap(r => r.steps.map(s => s.ex))].filter(e => NUEVOS.includes(e.game));
  assert.equal(new Set(usos.map(e => e.game)).size, NUEVOS.length);
  for (const e of usos) {
    const g = GAMES[e.game], p = e.params, s = g.solve(p);
    assert.ok(GUIDES[e.game], `${e.game} sin guía`);
    assert.equal(g.grade(s, p).ok, true, e.game);
    assert.equal(g.grade(g.ini(p), p).ok, false, e.game);
    assert.equal(posiciones(g, p, s).filter(v => g.grade(v, p).ok).length, 1, `${e.game}: más de una respuesta`);
    for (const v of [g.ini(p), s]) for (const f of [0, 0.5, 1]) assert.ok(!/NaN|undefined|Infinity/.test(g.dib(v, XPK, p, f)), `${e.game} ${f}`);
  }
});

test('los juegos nuevos no dicen la respuesta mientras se responde', () => {
  const P = GAMES['patio-cuadrado'], S = GAMES['saltos-de-diez'], T = GAMES['mide-tramo'], B = GAMES['ubica-punto'];
  const p1 = { n: 196, max: 18 };
  assert.ok(!/sobran|faltan|>14</.test(P.dib(P.ini(p1), XPK, p1, 0)));
  assert.match(P.dib({ l: 13 }, XPK, p1, 1), /sobran 27/);
  assert.match(P.dib({ l: 15 }, XPK, p1, 1), /faltan 29/);
  const p2 = { a: { t: 'grano', e: -3, txt: '0.001 m' }, b: { t: 'glóbulo', e: -5, txt: '10⁻⁵ m' }, lo: -7, hi: 1 };
  assert.ok(!/100 veces|×10/.test(S.dib(S.ini(p2), XPK, p2, 0)));
  assert.equal(S.solve(p2).k, 2);
  const p3 = { A: [-4, 2], B: [5, 2] };
  assert.equal(T.solve(p3).d, 9);
  assert.equal(T.solve({ A: [1, -4], B: [1, 3] }).d, 7);
  assert.ok(!/>9</.test(T.dib(T.ini(p3), XPK, p3, 0)));
  assert.match(T.grade({ d: 9 }, p3).solution, /5 - \(-4\) = 9/);
  assert.match(T.aviso({ d: 1 }, p3), /dos tramos/);
  const p4 = { P: [-4, 3], et: 'biblioteca', otros: [] };
  assert.ok(!/biblioteca/.test(B.dib(B.ini(p4), XPK, p4, 0)), 'el lugar no se ve antes de comprobar');
  assert.match(B.aviso({ x: 3, y: -4 }, p4), /orden/);
  assert.match(B.aviso({ x: 4, y: -3 }, p4), /signos/);
});
