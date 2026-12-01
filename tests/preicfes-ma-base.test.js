// Preicfes · Matemáticas · mundo base «Operar sin Miedo» (spec 2026-11-30-preicfes-ma-base): sigue a «Cuentas desde Cero»,
// cuatro lecciones con explicación desde cero, «Tu turno» sobre la escena (sin «subraya A, B o C»), tres juegos nuevos que no dicen
// el resultado mientras se responde, y la primera lección de Proporciones que ahora recuerda las fracciones.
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
const U = C.units.find(u => u.world === 'icf-ma-base');
const IDS = ['icf-ma-base-1', 'icf-ma-base-2', 'icf-ma-base-3', 'icf-ma-base-4'];
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];

test('el mundo base va justo después de «Cuentas desde Cero», con sus cuatro lecciones del temario y su lámina', () => {
  assert.ok(U, 'falta el mundo');
  assert.equal(C.units.filter(u => u.block === 'matematicas').indexOf(U), 1, 'va segundo en Matemáticas');
  assert.equal(U.title, 'Operar sin Miedo');
  assert.equal(U.lessons.map(l => l.id).join(), IDS.join());
  assert.ok(!C.soon.some(s => s.world === 'icf-ma-base'), 'ya no sale «En preparación»');
  assert.ok(get(ctx, 'WORLDS')['icf-ma-base'].art.includes('data-style="neon"'));
});

test('cada «Tu turno» se responde sobre la escena: la A–D solo en «Así lo pregunta el examen»', () => {
  for (const id of IDS) {
    const L = EXPLORA[id], ex = L.caps.length - 2;
    for (const p of L.pasos) if (p.tipo === 'hoja' && p.cap !== ex) assert.fail(`${id}: «${p.texto}» es una A–D fuera del examen`);
    assert.ok(L.pasos.filter(p => p.tipo !== 'muestra' && p.tipo !== 'cierre').length >= 7, `${id}: pocos «Tu turno»`);
  }
});

test('la ruta sigue: la base recuerda las cuentas y Proporciones recuerda las fracciones', () => {
  assert.equal(EXPLORA['icf-ma-base-1'].amplia.conecta, 'icf-ma-cuentas-2');
  IDS.slice(1).forEach((id, i) => assert.equal(EXPLORA[id].amplia.conecta, IDS[i], id));
  assert.equal(EXPLORA['icf-ma-proporcion-1'].amplia.conecta, 'icf-ma-base-2');
});

const NUEVOS = ['termometro-cambio', 'corre-coma', 'maquina-formula'];
test('juegos nuevos: puros, con guía, una sola respuesta y sin decir el resultado antes de comprobar', () => {
  const usos = U.lessons.flatMap(l => todo(l)).filter(e => NUEVOS.includes(e.game));
  assert.equal(new Set(usos.map(e => e.game)).size, 3);
  for (const e of usos) {
    const g = GAMES[e.game], p = e.params, s = g.solve(p);
    assert.ok(GUIDES[e.game], `${e.game} sin guía`);
    assert.equal(g.grade(s, p).ok, true, e.game);
    assert.equal(g.grade(g.ini(p), p).ok, false, e.game);
    const [m] = g.manijas(p);
    let buenas = 0;
    for (let x = m.min; x <= m.max + 1e-9; x += m.paso) if (g.grade({ ...s, [m.k]: Math.round(x * 1000) / 1000 }, p).ok) buenas++;
    assert.equal(buenas, 1, `${e.game}: más de una respuesta`);
    for (const v of [g.ini(p), s]) for (const f of [0, 0.5, 1]) assert.ok(!/NaN|undefined|Infinity/.test(g.dib(v, XPK, p, f)), `${e.game} ${f}`);
    const resp = g.grade(s, p).solution.replace(/^.*= */, '').replace(/[$\\, ]|°C|text\{[^}]*\}/g, '');
    if (resp.length > 1) assert.ok(!g.dib(g.ini(p), XPK, p, 0).includes(`>${resp}<`), `${e.game} muestra ${resp} antes de comprobar`);
  }
});

test('las cuentas de los juegos nuevos', () => {
  const T = GAMES['termometro-cambio'], K = GAMES['corre-coma'], M = GAMES['maquina-formula'];
  assert.equal(T.solve({ desde: -3, cambios: [8, -10], min: -12, max: 12 }).t, -5);
  assert.equal(K.solve({ n: '0.36', por: 100 }).k, 2);
  assert.equal(K.solve({ n: '52', por: 0.01 }).k, -2);
  assert.match(K.grade({ k: -2 }, { n: '52', por: 0.01 }).solution, /0\.52/);
  assert.equal(M.solve({ a: 3, b: 4, meta: 25, min: 0, max: 12 }).x, 7);
});
