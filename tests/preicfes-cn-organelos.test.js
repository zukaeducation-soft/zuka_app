// Preicfes · Ciencias · mundo «Dentro de la Célula» (spec 2026-12-01-preicfes-cn-organelos): entre «Célula y Organismos» y
// «Reacciones y Cantidades». Cuatro lecciones muy detalladas, juegos propios (prefijo og-) que no dicen la respuesta antes de
// comprobar, deslizadores que no terminan en la respuesta y las cuentas revisadas por el computador.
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
const XPK = get(ctx, 'XPK'), T = get(ctx, 'PI_TEMARIO');
const U = C.units.find(u => u.world === 'icf-cn-organelos');
const IDS = [1, 2, 3, 4].map(i => `icf-cn-organelos-${i}`);
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];
const retos = () => get(ctx, 'GYM_RETOS').filter(r => /^gym-i-og-/.test(r.id));
const usos = () => [...U.lessons.flatMap(todo), ...U.exam.items.map(i => i.ex), ...retos().flatMap(r => r.steps.map(s => s.ex))].filter(e => e.game.startsWith('og-'));
const malo = s => /NaN|undefined|Infinity|(width|height|r|rx|ry)="-/.test(s);

test('el mundo va entre la célula y las reacciones, con cuatro lecciones, lámina y evaluación', () => {
  assert.ok(U, 'falta el mundo');
  const cn = T.ciencias.map(t => t[0]);
  assert.equal(cn.indexOf('icf-cn-organelos'), cn.indexOf('icf-cn-celula') + 1);
  assert.equal(cn.indexOf('icf-cn-reacciones'), cn.indexOf('icf-cn-organelos') + 1);
  const hechos = C.units.filter(u => u.block === 'ciencias').map(u => u.world);
  assert.equal(hechos.indexOf('icf-cn-organelos'), hechos.indexOf('icf-cn-celula') + 1);
  assert.equal(U.title, 'Dentro de la Célula');
  assert.equal(U.lessons.map(l => l.id).join(), IDS.join());
  assert.equal(U.lessons.map(l => l.title).join('|'), 'Las partes de la célula|Respiración celular|Fotosíntesis|Alimento y enzimas');
  assert.ok(!C.soon.some(s => s.world === 'icf-cn-organelos'));
  assert.ok(get(ctx, 'WORLDS')['icf-cn-organelos'].art.includes('data-style="neon"'));
  assert.equal(U.exam.items.length, 12);
});

test('cada lección: cinco juegos y la zona de examen; uno más y el de movimiento en el gimnasio; un reto de cada nivel', () => {
  for (const l of U.lessons) {
    assert.equal(l.ex.length, 7, l.id);
    assert.equal(l.gym.length, 2, l.id);
    assert.equal(l.gym.filter(e => e.params.tiros).length, 1, `${l.id}: uno en movimiento`);
    assert.equal(l.simu.length, 1, l.id);
  }
  assert.equal(retos().map(r => r.level).join(), '2,3');
});

test('la ruta: recuerda la lección anterior, empieza desde cero y los ejercicios van entre los conceptos', () => {
  assert.equal(EXPLORA[IDS[0]].amplia.conecta, 'icf-cn-celula-3');
  IDS.slice(1).forEach(id => assert.ok(IDS.indexOf(EXPLORA[id].amplia.conecta) >= 0 && IDS.indexOf(EXPLORA[id].amplia.conecta) < IDS.indexOf(id), id));
  for (const id of IDS) {
    const L = EXPLORA[id];
    assert.ok(L.detalle && L.caps.length >= 14, `${id}: ${L.caps.length} capítulos`);
    assert.match(L.caps[0], /^Desde cero/);
    assert.ok(Object.keys(L.practica).length >= 7, id);
    for (const g of Object.values(L.practica)) assert.equal(g.length, 1, `${id}: un ejercicio por parada`);
  }
});

// Todas las posiciones de las manijas.
const posiciones = (g, p) => g.manijas(p).reduce((out, m) => {
  for (const [i, k] of [].concat(m.k).entries()) {
    const mn = [].concat(m.min)[i] ?? m.min, mx = [].concat(m.max)[i] ?? m.max, paso = [].concat(m.paso)[i] ?? m.paso;
    out = out.flatMap(o => Array.from({ length: Math.round((mx - mn) / paso) + 1 }, (_, n) => ({ ...o, [k]: mn + n * paso })));
  }
  return out;
}, [g.ini(p)]);

test('juegos og- que siguen en la evaluación y el gimnasio: doce, puros, con guía, una sola respuesta y sin números rotos', () => {
  const l = usos();
  assert.equal(new Set(l.map(e => e.game)).size, 12);
  for (const e of l) {
    const g = GAMES[e.game], p = e.params, s = g.solve(p);
    assert.ok(g.xp && GUIDES[e.game], `${e.game} sin guía`);
    assert.equal(g.grade(s, p).ok, true, e.game);
    assert.equal(g.grade(g.ini(p), p).ok, false, e.game);
    assert.ok(!/undefined|NaN/.test(g.grade(s, p).solution), e.game);
    if (g.figura) {
      const pos = posiciones(g, p);
      assert.equal(pos.filter(v => g.grade(v, p).ok).length, 1, `${e.game}: una sola respuesta`);
      for (const v of [g.ini(p), s]) for (const f of [0, 0.5, 1]) assert.ok(!malo(g.dib(v, XPK, p, f)), `${e.game} ${f}`);
      for (const v of pos.filter(v => !g.grade(v, p).ok).slice(0, 80)) assert.ok(g.aviso(v, p)?.length > 12 && !/undefined|NaN/.test(g.aviso(v, p)), `${e.game}: aviso`);
      assert.ok(!/undefined|NaN/.test(g.bien(s, p)), e.game);
    }
    if (g.rotula) {
      for (const f of [0, 1]) assert.ok(!malo(g.fondo(XPK, p, f)), e.game);
      assert.ok(!/undefined/.test(g.aviso({ q: p.metas.map((_, i) => [p.fichas.at(-1 - i)]) }, p)), e.game);
    }
    if (g.tiros) for (const t of p.tiros) {
      const o = g.perilla(t, p), m = g.meta(t, p);
      assert.ok(Number.isInteger(m) && m > o.min && m < o.max, `${e.game}: la meta no es el tope (${t.q})`);
      for (let v = o.min; v <= o.max; v++) {
        assert.ok(!malo(g.dib(t, v, XPK, p, 1)), `${e.game} ${v}`);
        if (v > o.min && v !== m) assert.ok(!/undefined|NaN/.test(g.falla(t, v, p)), `${e.game} ${v}`);
      }
    }
  }
});

test('los deslizadores de cantidades no terminan en la respuesta ni la delatan trabándose', () => {
  for (const e of usos()) {
    const g = GAMES[e.game];
    if (!g.figura) continue;
    for (const m of g.manijas(e.params)) {
      assert.ok(!m.limita, `${e.game}: sin limita`);
      if (m.max - m.min >= 3) assert.ok(g.solve(e.params)[m.k] < m.max, `${e.game} ${m.k}: la respuesta es el tope`);
    }
  }
});

test('ningún juego dice la respuesta mientras se responde', () => {
  for (const e of usos()) {
    const g = GAMES[e.game], p = e.params;
    if (!g.figura) continue;
    const antes = g.dib(g.solve(p), XPK, p, 0);
    assert.ok(!/✓|✗|así queda|así respira|se detiene:|completo|C \d+ · P/.test(antes), `${e.game}: ${antes.slice(0, 80)}`);
    if (e.game === 'og-corredor') assert.ok(!/ × /.test(antes));
    if (e.game === 'og-caben') assert.ok(!/ × /.test(antes) && antes.includes('en la mano'));
  }
});

test('las cuentas: lo que dicen los datos es lo que da la ciencia y la matemática', () => {
  for (const e of usos()) {
    const p = e.params, g = e.game;
    if (g === 'og-caben') assert.equal(p.grande % p.chico, 0);
    if (g === 'og-corredor') assert.equal(p.tabla.filter(([, r]) => r * p.min === p.total).length, 1);
    if (g === 'og-mete') assert.equal(GAMES[g].solve(p).o, 6 * p.g);
    if (g === 'og-sube-oxigeno' || g === 'og-burbujas') for (const t of p.tiros) {
      const [a, op, b] = t.c.split(/ (\\cdot|\\div) /);
      assert.equal(op === '\\cdot' ? a * b : a / b, t.r, t.q);
    }
    if (g === 'og-corta') for (const t of p.tiros) assert.equal(GAMES[g].meta(t, p), t.n / t.k - 1, t.q);
    if (g === 'og-ecuacion' || g === 'og-ciclo') assert.equal(p.metas.join(), 'glucosa,oxígeno,CO₂,agua');
    if (g === 'og-lampara') { const s = GAMES[g].solve(p); assert.equal(s[['a', 'b', 'c'][p.cuentas.indexOf(Math.max(...p.cuentas))]], 1, 'más burbujas, más cerca'); }
  }
  // Las lecciones usan desde el 2026-12-04 los juegos `organelos-` de js/games/cn-organelos.js (los revisa tests/cn-hilo.test.js).
  const lec = g => U.lessons.flatMap(todo).find(e => e.game === `organelos-${g}`).params;
  let p = lec('escala-micras'); assert.equal(p.g % p.kb, 0); assert.ok(p.g * p.kc < p.max);
  for (const t of lec('fila-caben').tiros) assert.equal(t.W % t.b, 0, t.q);
  p = lec('pista-oxigeno'); const c = (p.b[1] * p.min - p.total) / (p.b[1] - p.a[1]); assert.ok(Number.isInteger(c) && c > 0 && c < p.min);
  assert.equal(lec('regla-seis').co2 % 6, 0);
  for (const t of lec('bomba-oxigeno').tiros) assert.ok(t.g != null || t.o % 6 === 0, t.q);
  p = lec('frasco-equilibrio'); assert.ok(p.da !== p.gasta && p.da <= p.max && p.gasta <= p.max);
  p = lec('reserva-almidon'); assert.ok(p.fab > p.resp && p.r0 + p.dias.filter(Boolean).length * (p.fab - p.resp) <= p.max);
  p = lec('lampara-ritmo'); for (const t of p.tiros) assert.equal(p.tabla.filter(q => q * t.min === t.total).length, 1, t.q);
  p = lec('sirve-plato'); assert.equal([0, 1, 2].map(j => p.com.reduce((a, q, i) => a + q.da[j] * p.va[i], 0)).join(), p.meta.join());
  for (const t of lec('enzima-cortes').tiros) assert.equal((t.n - 1) % t.v, 0, t.q);
});

test('las lecciones: siete juegos organelos- cada una, ninguno repetido y ninguno og-', () => {
  const l = U.lessons.map(x => todo(x).map(e => e.game).filter(g => !/^(completa-solucion|caza-error|opcion-examen)$/.test(g)));
  for (const g of l) { assert.equal(g.length, 7); assert.ok(g.every(n => n.startsWith('organelos-') && GAMES[n] && GUIDES[n]), g.join()); }
  assert.equal(new Set(l.flat()).size, 28);
});

test('claves de las preguntas A–D', () => {
  const ad = [...U.lessons.flatMap(l => l.simu), ...U.exam.items.map(i => i.ex).filter(e => e.game === 'opcion-examen')];
  assert.equal(ad.map(e => e.params.options[e.params.answer]).join('|'), [
    'la hoja de una planta', 'hicieron respiración celular', 'sin luz esa parte casi no hizo fotosíntesis', 'el calor le cambió la forma y ya no encaja',
    'la membrana', 'necesita mucha energía para moverse', 'respira, pero no hace fotosíntesis', 'corta mal la lactosa, el azúcar de la leche'].join('|'));
});
