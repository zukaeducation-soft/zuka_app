// Aritmética contada con historias (spec 2026-12-27-aritmetica-narrada). ARI=ari-fracciones node --test … revisa solo ese mundo.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT, enRepo } = require('./load');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const cursos = enRepo(html).filter(f => /content|exercises|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio|alg-practica|curso-/.test(f));
const explora = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...new Set([...cursos, ...explora])]);
const GAMES = get(ctx, 'GAMES'), EXPLORA = get(ctx, 'EXPLORA'), K = get(ctx, 'XPK'), XP = get(ctx, 'XP'), COURSES = get(ctx, 'COURSES');
const errorTipico = get(ctx, 'errorTipico'), sinReintento = get(ctx, 'sinReintento'), XPN = get(ctx, 'xpManijas');
const C = COURSES.find(c => c.id === 'aritmetica'), SOLO = process.env.ARI || '', MALO = /undefined|NaN|Infinity|\[object/;
const orden = C.units.flatMap(u => u.lessons.map(l => l.id));
const L = C.units.filter(u => !SOLO || u.world === SOLO).flatMap(u => u.lessons);


test('las 51 lecciones siguen el molde: historia, ideas (se explica y luego se mueve), dónde aparece, error común, problema y final', () => {
  for (const { id } of L) {
    const d = EXPLORA[id]; assert.ok(d.narra && d.molde, `${id} sin narrar`);
    const n = d.caps.length, de = c => d.pasos.filter(p => p.cap === c), tipos = c => de(c).map(p => p.tipo);
    assert.equal(d.caps[0], 'La historia', id); assert.equal(d.caps.slice(-3).join(), 'Dónde aparece,El error común,Un problema real', id);
    assert.ok(n - 4 >= 3 && n - 4 <= 6, `${id}: ${n - 4} ideas`);
    assert.equal(tipos(0)[0], 'muestra', id); assert.ok(tipos(0).length === 2 && tipos(0)[1] !== 'muestra', `${id}: la historia y un paso que usa algo ya aprendido`);
    for (let c = 1; c < n - 3; c++) {
      const t = tipos(c); assert.equal(t[0], 'muestra', `${id} · ${d.caps[c]}: primero se explica`); assert.notEqual(t.at(-1), 'muestra', `${id} · ${d.caps[c]}: termina moviendo algo`);
    }
    d.pasos.slice(1).forEach((p, i) => { assert.ok(p.tipo !== 'muestra' || d.pasos[i].tipo !== 'muestra', `${id} «${p.texto}»: dos explicaciones seguidas`); });
    assert.equal(tipos(n - 3).join(), 'muestra', id); assert.ok(tipos(n - 2).length === 1 && tipos(n - 2)[0] !== 'muestra', id);
    assert.equal(tipos(n - 1).slice(-2).join(), 'muestra,cierre', id); assert.ok(tipos(n - 1).length >= 3 && !tipos(n - 1).slice(0, -2).includes('muestra'), id);
    assert.equal(d.pasos.filter(p => p.relato).length, 3, id);
  }
});

test('se manipula de verdad: cinco escenas o más con mando, que se predicen antes de mover, y casi todas sobre la figura misma', () => {
  for (const { id } of L) {
    const s = EXPLORA[id].pasos.filter(p => p.tipo === 'simula');
    assert.ok(s.length >= 5, `${id}: ${s.length} escenas que se mueven`);
    s.forEach(p => assert.ok(p.predice && p.predice.ops.length === 3 && p.predice.ops[p.predice.bien] && p.predice.porque.length > 15, `${id} «${p.texto}»: sin predicción`));
    assert.ok(s.filter(p => p.manijas.every(m => m.en)).length / s.length >= 0.7, `${id}: se arrastra la figura, no un deslizador`);
    assert.ok(new Set(s.map(p => p.sim)).size >= 3, `${id}: siempre la misma escena`);
  }
});

test('cada lección usa lo aprendido en las anteriores', () => {
  for (const { id } of L) {
    const i = orden.indexOf(id), c = EXPLORA[id].pasos.filter(p => p.conecta).map(p => p.conecta);
    if (i > 0) assert.ok(EXPLORA[id].pasos[1].conecta, `${id}: el segundo paso recuerda otra lección`);
    assert.ok(c.length >= Math.min(3, i) && new Set(c).size >= Math.min(2, i), `${id}: ${c.join()}`);
    c.forEach(q => { assert.ok(orden.includes(q) && orden.indexOf(q) < i, `${id}: ${q} no es una lección anterior del curso`); assert.ok(get(ctx, 'xpLazoDe')(q).includes('«')); });
  }
});

test('las explicaciones se alcanzan a leer y se dibujan enteras, también a medio cambio', () => {
  for (const { id } of L) EXPLORA[id].pasos.filter(p => p.tipo === 'muestra').forEach(p => {
    const s = p.momentos.reduce((t, m) => t + XP.muestra.pausa(m), 0) / 1000;
    assert.ok(p.momentos.length >= 4 && p.momentos.length <= 6 && s <= 26, `${id} «${p.texto}»: ${p.momentos.length} momentos, ${s} s`);
    if (p.relato) assert.equal(p.escena, 'dibujo', `${id}: la historia se dibuja`);
    if (p.escena !== 'dibujo') return;
    let v = { ...p.en.v }; const cuadros = new Set();
    for (const m of p.momentos) { const w = { ...v, ...(m.a || m.v || {}) }; for (const f of [0.3, 0.7, 1]) { const x = Object.fromEntries(Object.keys(w).map(k => [k, typeof w[k] === 'number' ? v[k] + (w[k] - v[k]) * f : w[k]])), h = p.en.dib(x, K); if (f === 1) cuadros.add(h); assert.ok(!MALO.test(h), `${id} «${m.dice}»`); } v = w; }
    assert.ok(cuadros.size >= 3, `${id} «${p.texto}»: el dibujo casi no cambia (${cuadros.size})`);
  });
});

test('las escenas que se mueven: nacen sin resolver, se resuelven con sus mandos y las manijas quedan a mano', () => {
  for (const { id } of L) EXPLORA[id].pasos.filter(p => p.tipo === 'simula').forEach(p => {
    const t = XP.simula, d = `${id} «${p.texto}»`;
    assert.equal(t.ok({ ...t.ini(p), pred: 0 }, p), false, `${d} nace cumplida`); assert.equal(t.ok(t.sol(p), p), true, `${d} no se cumple`);
    for (const s of [t.ini(p), t.sol(p)]) assert.ok(!MALO.test(p.dib(s.v, K) + t.lee(s, p) + p.dice(s.v)), d);
    for (const m of XPN(p).filter(q => q.en)) {
      [t.ini(p), t.sol(p)].forEach(s => { const [x, y] = m.en(s.v); assert.ok(x >= 6 && x <= 334 && y >= 6 && y <= p.alto - 4, `${d}: manija en ${x}, ${y}`);
        [].concat(m.de(x, y, s.v)).forEach((q, i) => assert.ok(Math.abs(q - s.v[m.ks[i]]) < 0.5 * m.ps[i] + 1e-6, `${d}: ${m.ks[i]} vuelve a ${q}`)); });
      if (m.ks.length === 1) for (let x = m.mn[0]; x <= m.mx[0] + 1e-9; x += m.ps[0]) { const v = { ...p.v, [m.ks[0]]: Math.round(x * 1000) / 1000 }; if (m.limita && !m.limita(v)) continue;
        const [px, py] = m.en(v); assert.ok(px > 4 && px < 336 && py > 3 && py < p.alto - 2, `${d}: ${m.ks[0]} = ${x}, manija en ${px}, ${py}`); assert.ok(!MALO.test(p.dib(v, K) + p.lee(v) + p.dice(v)), `${d} ${x}`); }
    }
  });
});

test('los ocho ejercicios van repartidos: ninguno se pierde, cada idea practica y al final queda el juego en movimiento', () => {
  for (const l of L) {
    const d = EXPLORA[l.id], r = get(ctx, 'xpReparte')(d, l.ex), caps = Object.keys(d.practica), nombres = Object.values(d.practica).flat();
    caps.forEach(c => assert.ok(d.caps.includes(c), `${l.id}: ${c}`)); nombres.forEach(g => assert.ok(l.ex.some(e => e.game === g), `${l.id}: ${g} no es de la lección`));
    assert.equal(r.flat().length, l.ex.length, l.id); assert.equal(nombres.length, 7, `${l.id}: quedan sin lugar ${l.ex.filter(e => !nombres.includes(e.game)).map(e => e.game)}`);
    assert.ok(GAMES[r.at(-1).at(-1).game].tiros, l.id);
    assert.ok(caps.filter(c => c !== 'El error común').length >= d.caps.length - 5, `${l.id}: ideas sin práctica`);
  }
});

test('el primer fallo enseña y no trae la respuesta', () => {
  for (const l of L) for (const e of l.ex) {
    const g = GAMES[e.game], p = e.params; if (sinReintento(e)) continue;
    const ej = [...(e.errores || []), ...(g.errores || [])].filter(x => x.ej).map(x => x.ej(p));
    for (const s of ej.length ? ej : [g.ini(p)]) { const m = errorTipico(e, s); assert.ok(m.length >= 8 && !m.includes(g.grade(s, p).solution), `${l.id} · ${e.game}: «${m}»`); }
  }
});

test('ninguna historia se repite en el curso y todo dibujo de historia usa el kit HIS', () => {
  const v = new Map();
  for (const { id } of L) { const h = EXPLORA[id].pasos[0]; assert.ok(!v.has(h.texto), `${id} repite la de ${v.get(h.texto)}`); v.set(h.texto, id);
    for (const p of EXPLORA[id].pasos.filter(q => q.relato)) assert.match(p.en.dib(p.en.v, K), /class="hi /, `${id} «${p.texto}»: sin ilustración`); }
});

test('TeX en parejas y sin barras perdidas', () => {
  for (const { id } of L) for (const p of EXPLORA[id].pasos) for (const s of [p.texto, p.idea, ...(p.momentos || []).flatMap(m => [m.dice, m.cuenta])].filter(Boolean)) {
    assert.equal((s.match(/\$/g) || []).length % 2, 0, `${id}: ${s}`);
    assert.ok(!/[\t\f\b\v]/.test(s) && !(s.match(/\$[^$]*\$/g) || []).some(m => /(^|[^\\a-zA-Z])(tfrac|cdot|sum|div|frac|sqrt|cdots|text|times)\b/.test(m)), `${id}: ${s}`);
  }
});

test('sin colores fijos', () => {
  for (const f of explora.filter(f => /explora-ari-/.test(f))) assert.ok(!/#[0-9a-fA-F]{6}\b/.test(fs.readFileSync(path.join(ROOT, f), 'utf8')), f);
});

