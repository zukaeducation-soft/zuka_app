// Gimnasio de Aritmética por niveles (spec 2026-12-28-gimnasio-aritmetica). Calentamiento: dos ejercicios nuevos y amables por
// lección. Fuerza: tres pasos encadenados y el entrenador guía. Élite: cuatro pasos, ideas de otros mundos y el entrenador
// pregunta. ARI=ari-fracciones node --test … revisa solo ese mundo.
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadScripts, get, enRepo, htmlRepo } = require('./load');

const ctx = loadScripts(enRepo(htmlRepo()).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio|alg-practica|curso-/.test(f)));
const GAMES = get(ctx, 'GAMES'), GUIDES = get(ctx, 'GUIDES'), C = get(ctx, 'COURSES').find(c => c.id === 'aritmetica');
const SOLO = process.env.ARI || '', J = e => e.game + JSON.stringify({ ...e.params, autoDemo: undefined });
const grupos = get(ctx, 'gymRetos')(C), mundos = C.units.map((u, i) => ({ u, i, R: grupos.find(g => g.ui === i)?.retos || [] })).filter(m => !SOLO || m.u.world === SOLO);
const SOURCE = /instruimos|icfes|udea|simulacro|cuadernillo|examen de admisi|arcila|colmayor|\bITM\b/i;

function sirve(e, id) {
  const g = GAMES[e.game], p = e.params;
  assert.ok(g?.xp, `${id}: no es un juego con escena`);
  assert.ok(GUIDES[e.game] || g.demo, `${id}: sin guía`);
  assert.ok(e.q.length > 12 && e.explain?.length > 40 && e.hint?.length > 30, `${id}: enunciado, explicación o pista corta`);
  assert.equal(g.listo(g.ini(p), p), false, `${id} nace listo`);
  assert.equal(g.grade(g.solve(p), p).ok, true, id);
  assert.equal(g.grade(g.ini(p), p).ok, false, `${id}: nace resuelto`);
  assert.ok(!/undefined|NaN|\[object/.test(g.grade(g.solve(p), p).solution), `${id}: solución rota`);
  if (p.metas && p.fichas) for (const m of p.metas) assert.ok(p.fichas.filter(f => f === m).length >= p.metas.filter(x => x === m).length, `${id}: falta la ficha ${m}`);
  for (const s of [e.q, e.hint, e.explain]) assert.equal((s.match(/\$/g) || []).length % 2, 0, `${id}: $ sin cerrar`);
  assert.ok(!SOURCE.test(JSON.stringify(e)), `${id}: nombra una fuente`);
}

test('cada mundo tiene sus retos propios de los dos niveles y ninguno viejo', () => {
  for (const { u, R } of mundos) {
    assert.ok(R.every(r => /^gym-a-/.test(r.id) && r.todas), `${u.world}: ${R.filter(r => !r.todas).map(r => r.id)}`);
    const n = u.world === 'razones' ? 3 : 2;
    for (const lv of [2, 3]) {
      const L = R.filter(r => r.level === lv);
      assert.ok(L.length >= n, `${u.world}: ${L.length} retos de nivel ${lv}`);
      for (const l of u.lessons) assert.ok(L.some(r => r.after.includes(l.id)), `${l.id}: ningún reto de nivel ${lv} la trabaja`);
    }
    const juegos = R.flatMap(r => r.steps.map(s => s.ex.game));
    assert.equal(new Set(juegos).size, juegos.length, `${u.world}: juego repetido en el gimnasio (${juegos.filter((g, i) => juegos.indexOf(g) !== i)})`);
    assert.equal(new Set(R.map(r => r.strategy)).size, R.length, `${u.world}: estrategia repetida`);
  }
});

test('Fuerza tiene tres pasos y Élite cuatro, con ideas de mundos anteriores; las lecciones que usa existen', () => {
  const mundoDe = id => C.units.findIndex(u => u.lessons.some(l => l.id === id));
  for (const { u, i, R } of mundos) for (const r of R) {
    const manos = r.steps.filter(s => !GAMES[s.ex.game].rotula).length;
    assert.ok(r.after.length >= 2 && r.after.every(id => mundoDe(id) === i), `${r.id}: after ${r.after}`);
    assert.equal(r.steps.length, r.level === 2 ? 3 : 4, `${r.id}: pasos`);
    assert.ok(manos >= (r.level === 2 ? 1 : 2), `${r.id}: casi todo es poner fichas`);
    for (const id of r.usa || []) assert.ok(mundoDe(id) >= 0 && mundoDe(id) < i, `${r.id}: usa ${id}, que va después o no existe`);
    if (r.level === 3 && i > 0) assert.ok(r.usa?.length, `${r.id}: un reto de Élite conecta con otro mundo`);
    if (r.level === 3) assert.ok(r.steps.filter(s => /¿/.test(s.coach)).length >= 3, `${r.id}: en Élite el entrenador pregunta`);
    assert.ok(r.problem.length >= 90 && r.problem.length <= 480, `${r.id}: problema de ${r.problem.length} letras`);
    assert.ok(r.title && r.strategy && r.answer.length > 15 && r.wrap.length > 30, r.id);
  }
});

test('cada paso se resuelve, tiene dos ayudas distintas que no dan la respuesta y no repite un ejercicio de la lección', () => {
  for (const { u, R } of mundos) {
    const vistos = new Set([...u.lessons.flatMap(l => [...l.ex, ...(l.gym || [])]), ...u.exam.items.map(it => it.ex)].map(J));
    for (const r of R) for (const [k, s] of r.steps.entries()) {
      const id = `${r.id} paso ${k + 1} ${s.ex.game}`;
      sirve(s.ex, id);
      assert.ok(s.title && s.coach.length >= 40 && s.coach.length <= 230 && s.note, id);
      assert.ok(s.hints.length === 2 && s.hints[0] !== s.hints[1] && s.hints.every(h => h.length > 30 && h.length < 230), `${id}: ayudas`);
      assert.ok(!vistos.has(J(s.ex)), `${id}: repite`);
      vistos.add(J(s.ex));
      const fin = s.ex.params.metas?.at(-1);
      if (fin && /\d\d/.test(fin)) for (const t of [s.coach, ...s.hints]) assert.ok(!new RegExp(`(^|[^\\d., ])${fin.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\d]|[., ]\\d)`).test(t), `${id}: «${t}» trae la respuesta ${fin}`);
    }
  }
});

test('calentamiento: dos ejercicios nuevos por lección, con sus juegos, y son los primeros que salen', () => {
  const gymWarmup = get(ctx, 'gymWarmup');
  for (const { u, i, R } of mundos) {
    const vistos = new Set([...u.lessons.flatMap(l => l.ex), ...u.exam.items.map(it => it.ex)].map(J));
    for (const l of u.lessons) {
      assert.equal(l.gym?.length, 2, `${l.id}: calentamiento`);
      assert.notEqual(l.gym[0].game, l.gym[1].game, l.id);
      for (const e of l.gym) {
        sirve(e, `${l.id} calienta ${e.game}`);
        assert.ok(l.ex.some(x => x.game === e.game), `${l.id}: ${e.game} no se conoce de la lección`);
        assert.ok(!vistos.has(J(e)), `${l.id}: ${e.game} repite`);
      }
    }
    const todos = new Set(u.lessons.flatMap(l => l.gym));
    assert.ok(gymWarmup(C, i, {}, true, 0).steps.every(s => todos.has(s.ex)), `${u.world}: el primer calentamiento es nuevo`);
  }
});

test('un reto se abre cuando se hicieron todas las lecciones que usa', () => {
  const gymOpen = get(ctx, 'gymOpen'), r = { after: ['a', 'b'], todas: true };
  assert.equal(gymOpen(r, { a: true }, false), false);
  assert.equal(gymOpen(r, { a: true, b: true }, false), true);
  assert.equal(gymOpen({ after: ['a', 'b'] }, { a: true }, false), true);
  assert.equal(gymOpen(r, {}, true), true);
});

test('al fallar un paso de Aritmética se dice por qué falla esa respuesta, además de la ayuda', () => {
  const js = require('fs').readFileSync(require('path').join(__dirname, '../js/gimnasio.js'), 'utf8');
  assert.match(js, /r\.todas && typeof errorTipico === 'function' \? errorTipico\(s\.ex, handle\.state\?\.\(\)\)/);
  assert.match(js, /gym-dice/);
});
