// Preicfes · formato único de lección (spec 2026-11-30-preicfes-formato-unico): la explicación va intercalada con la práctica,
// siete ejercicios en la lección, la pregunta A–D a la práctica tipo examen de los simulacros y lo demás al calentamiento del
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
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes'), EXPLORA = get(ctx, 'EXPLORA'), xpTramo = get(ctx, 'xpTramo'), xpRuta = get(ctx, 'xpRuta');
const MUNDOS = get(ctx, 'PI_MUNDOS'), T = get(ctx, 'PI_TEMARIO');
const lessons = () => C.units.flatMap(u => u.lessons.map(l => [u, l]));
const original = id => MUNDOS.flatMap(u => u.lessons).find(l => l.id === id);

test('cada lección intercala la explicación con sus ejercicios y la cubre entera', () => {
  for (const [, l] of lessons()) {
    const r = xpRuta(l), L = EXPLORA[l.id], partes = [r.clip, ...r.more].map(c => xpTramo(L, c.xp));
    assert.ok(partes.length >= 4, `${l.id}: solo ${partes.length} partes`);
    assert.equal(partes[0][0], 0, l.id);
    assert.equal(partes.at(-1)[1], L.pasos.length - 1, l.id);
    partes.forEach(([a, b], t) => {
      assert.ok(a <= b, `${l.id}: parte ${t + 1} vacía`);
      if (t) assert.equal(a, partes[t - 1][1] + 1, `${l.id}: la parte ${t + 1} no sigue a la anterior`);
      assert.ok(L.pasos[a].tipo === 'muestra' || t === partes.length - 1, `${l.id}: la parte ${t + 1} abre explicando`);
    });
    assert.equal(xpTramo(L, undefined).join(), `0,${L.pasos.length - 1}`);
  }
});

test('cada lección: siete ejercicios distintos y nunca más de dos seguidos', () => {
  for (const [u, l] of lessons()) {
    const g = l.ex.map(e => e.game);
    // Inglés como app de idiomas (spec 2026-12-05-ingles-idiomas): doce ejercicios cortos, con tipos que se repiten.
    const idioma = g.every(x => /^en-/.test(x));
    assert.equal(l.ex.length, idioma ? 12 : 7, `${l.id}: ${g}`);
    if (!idioma) assert.equal(new Set(g).size, 7, `${l.id}: juego repetido`);
    assert.ok(!g.includes('opcion-examen'), `${l.id}: la A–D va al simulacro`);
    assert.ok(!l.ex.some(e => e.params.tiros), `${l.id}: el de movimiento va al gimnasio`);
    const r = xpRuta(l), h = r.ex.map(e => e.game);
    assert.equal([...h].sort().join(), [...g].sort().join(), `${l.id}: la ruta pierde ejercicios`);
    if (['matematicas', 'ciencias'].includes(u.block)) assert.equal(h.slice(-2).join(), 'completa-solucion,caza-error', `${l.id}: la zona de examen cierra`);
    const q = get(ctx, 'buildQueue')(r).map(t => (t.k === 'clip' ? 'c' : 'e')).join('');
    assert.match(q, /^c/, l.id);
    assert.ok(!/eee/.test(q), `${l.id}: ${q}`);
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
