// Preicfes · formato único de lección (spec 2026-11-30-preicfes-formato-unico): la explicación va en tres tramos con práctica entre
// ellos, siete ejercicios en la lección, la pregunta A–D a la práctica tipo examen de los simulacros y lo demás al calentamiento del
// gimnasio. Cada componente sigue su ruta de prerrequisitos (PI_TEMARIO) y nada se pierde al repartir.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const all = require('./load').enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...all, ...exp, 'js/simulacros.js', 'js/simulacros-icf.js']);
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes'), EXPLORA = get(ctx, 'EXPLORA'), xpTramo = get(ctx, 'xpTramo');
const MUNDOS = get(ctx, 'PI_MUNDOS'), T = get(ctx, 'PI_TEMARIO');
const lessons = () => C.units.flatMap(u => u.lessons.map(l => [u, l]));
const original = id => MUNDOS.flatMap(u => u.lessons).find(l => l.id === id);

test('la explicación de cada lección se parte en tres tramos seguidos que la cubren entera', () => {
  for (const [, l] of lessons()) {
    const L = EXPLORA[l.id], tr = [0, 1, 2].map(t => xpTramo(L, t));
    assert.ok(L.amplia?.cortes?.length === 2, `${l.id} sin cortes`);
    assert.equal(tr[0][0], 0, l.id);
    assert.equal(tr[2][1], L.pasos.length - 1, l.id);
    tr.forEach(([a, b], t) => {
      assert.ok(a <= b, `${l.id}: tramo ${t + 1} vacío`);
      if (t) assert.equal(a, tr[t - 1][1] + 1, `${l.id}: tramo ${t + 1} no sigue al anterior`);
      assert.equal(L.pasos[a].tipo, 'muestra', `${l.id}: el tramo ${t + 1} abre explicando`);
      assert.notEqual(L.pasos[b].tipo, 'muestra', `${l.id}: el tramo ${t + 1} termina en «tu turno» o en el problema`);
    });
    assert.equal(L.pasos[tr[2][1]].tipo, 'cierre', l.id);
    assert.equal(xpTramo(L, undefined).join(), `0,${L.pasos.length - 1}`);
  }
});

test('cada lección: siete ejercicios distintos repartidos dos, tres y dos entre los tramos', () => {
  for (const [u, l] of lessons()) {
    const g = l.ex.map(e => e.game);
    assert.equal(l.ex.length, 7, `${l.id}: ${g}`);
    assert.equal(new Set(g).size, 7, `${l.id}: juego repetido`);
    assert.equal(l.clip.xp, 0, l.id);
    assert.equal(l.more.map(m => `${m.after}:${m.xp}`).join(), '2:1,5:2', l.id);
    assert.ok(!g.includes('opcion-examen'), `${l.id}: la A–D va al simulacro`);
    assert.ok(!l.ex.some(e => e.params.tiros), `${l.id}: el de movimiento va al gimnasio`);
    if (['matematicas', 'ciencias'].includes(u.block)) assert.equal(g.slice(-2).join(), 'completa-solucion,caza-error', `${l.id}: la zona de examen cierra`);
    const q = get(ctx, 'buildQueue')(l).map(t => (t.k === 'clip' ? `c${t.n}` : 'e')).join('');
    assert.equal(q, 'c0eec1eeec2ee', `${l.id}: ${q}`);
  }
});

test('nada se pierde: lo que sale de la lección queda en el gimnasio o en la práctica tipo examen', () => {
  for (const [, l] of lessons()) {
    const o = original(l.id), key = e => e.game + JSON.stringify(e.params);
    assert.equal([...l.ex, ...l.gym, ...l.simu].map(key).sort().join('|'), o.ex.map(key).sort().join('|'), l.id);
    assert.ok(l.simu.every(e => e.game === 'opcion-examen'), l.id);
  }
});

test('la práctica tipo examen junta las A–D de las lecciones por componente, con su mundo', () => {
  const P = C.practica;
  assert.equal(Object.keys(P).join(), C.blocks.map(b => b.id).join());
  const n = lessons().reduce((a, [, l]) => a + l.simu.length, 0);
  assert.equal(Object.values(P).flat().length, n);
  assert.ok(P.matematicas.length >= 30 && P.ciencias.length >= 20, 'hay práctica en Matemáticas y Ciencias');
  for (const it of Object.values(P).flat()) {
    assert.ok(C.units.some(u => u.world === it.m), it.m);
    assert.equal(it.o.length, 4); assert.ok(it.r >= 0 && it.r < 4); assert.ok(it.q.length > 20 && it.e.length > 20);
  }
  const s = get(ctx, 'simIcfPractica')();
  assert.ok(s.practica && s.pruebas.matematicas.length === P.matematicas.length);
  assert.equal(get(ctx, 'simMin')(s, 'matematicas'), 2 * P.matematicas.length);
  assert.match(s.id, /^pi-practica-[0-9a-z]+$/);
  assert.equal(get(ctx, 'simIcfDe')(s.id).id, s.id);
  assert.equal(get(ctx, 'simIcfDe')('pi-practica-viejo'), null, 'un intento de un banco viejo no se califica contra el nuevo');
});

test('el calentamiento del gimnasio empieza por lo que salió de la lección', () => {
  const warm = get(ctx, 'gymWarmup');
  C.units.forEach((u, ui) => {
    const extra = new Set(u.lessons.flatMap(l => l.gym));
    if (!extra.size) return;
    const w = warm(C, ui, {}, true, 0);
    assert.ok(w.steps.length === 3, u.world);
    assert.ok(extra.has(w.steps[0].ex), `${u.world}: el calentamiento no usa lo que salió de la lección`);
  });
});

test('cada componente sigue el orden de su ruta (PI_TEMARIO)', () => {
  for (const b of C.blocks) {
    const hechos = C.units.filter(u => u.block === b.id).map(u => u.world);
    assert.equal(hechos.join(), T[b.id].map(t => t[0]).filter(w => hechos.includes(w)).join(), b.id);
  }
});
