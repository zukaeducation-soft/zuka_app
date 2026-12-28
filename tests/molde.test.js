// El molde único de una lección (spec 2026-12-26-molde-unico). Toda lección con EXPLORA[id].molde cumple lo de aquí; las de
// Aritmética (EXPLORA[id].narra) tienen sus propias pruebas en tests/aritmetica-narrada.test.js.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT, enRepo } = require('./load');

const lee = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const html = lee('index.html');
const cursos = enRepo(html).filter(f => /content|exercises|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio|alg-practica|curso-/.test(f));
const explora = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...new Set([...cursos, ...explora])]);
const GAMES = get(ctx, 'GAMES'), GUIDES = get(ctx, 'GUIDES'), EXPLORA = get(ctx, 'EXPLORA'), K = get(ctx, 'XPK'), XP = get(ctx, 'XP');
const activoEn = get(ctx, 'activoEn'), errorTipico = get(ctx, 'errorTipico'), sinReintento = get(ctx, 'sinReintento');
const lecciones = get(ctx, 'COURSES').flatMap(c => c.units.flatMap(u => u.lessons));
const IDS = Object.keys(EXPLORA).filter(id => EXPLORA[id].molde && !EXPLORA[id].narra), L = IDS.map(id => lecciones.find(l => l.id === id));
const ZONA = ['caza-error', 'completa-solucion', 'opcion-examen'], MALO = /undefined|NaN|Infinity|\[object/;
const juegos = L.flatMap(l => l.ex.filter(e => !ZONA.includes(e.game)).map(e => [l.id, e]));
const ejes = (g, p) => ctx.xpManijas({ alto: g.alto(p), manijas: g.manijas(p) });

test('el mundo modelo entero tiene el molde', () => {
  assert.equal([...IDS].sort().join(), 'alg-14,alg-14b,alg-14c,alg-14d,alg-15');
  assert.ok(L.every(Boolean));
});

test('el orden es siempre el mismo: historia, ideas (explicar, mover), dónde aparece, error común, problema y final de la historia', () => {
  for (const id of IDS) {
    const d = EXPLORA[id], n = d.caps.length, tipos = c => d.pasos.filter(p => p.cap === c).map(p => p.tipo).join();
    assert.equal(d.caps[0], 'La historia', id); assert.equal(d.caps.slice(-3).join(), 'Dónde aparece,El error común,Un problema real', id);
    assert.ok(n - 4 >= 3 && n - 4 <= 4, `${id}: ${n - 4} ideas`);
    assert.equal(tipos(0), 'muestra,simula', `${id}: la historia y un paso con algo ya aprendido`);
    for (let c = 1; c < n - 3; c++) assert.equal(tipos(c), 'muestra,simula', `${id} · ${d.caps[c]}: primero se explica y luego se mueve`);
    assert.equal(tipos(n - 3), 'muestra', id); assert.equal(tipos(n - 2), 'simula', id); assert.equal(tipos(n - 1), 'simula,muestra,cierre', id);
    d.pasos.filter(p => p.tipo === 'simula').forEach(p => assert.ok(p.predice, `${id} «${p.texto}»: antes de mover se predice`));
    assert.equal(d.pasos.filter(p => p.relato).length, 3, `${id}: la historia no entra al resumen final`);
  }
});

test('cada lección usa lo aprendido en otras: tres enlaces o más, a dos lecciones o más, siempre anteriores', () => {
  const orden = ['aritmetica', 'algebra'].flatMap(c => get(ctx, 'COURSES').find(q => q.id === c).units.flatMap(u => u.lessons.map(l => l.id)));
  for (const id of IDS) {
    const d = EXPLORA[id], c = d.pasos.filter(p => p.conecta).map(p => p.conecta);
    assert.ok(d.pasos[1].conecta, `${id}: el segundo paso recuerda otra lección`);
    assert.ok(c.length >= 3 && new Set(c).size >= 2, `${id}: ${c.join()}`);
    c.forEach(q => { assert.ok(orden.includes(q), `${id}: no existe ${q}`); assert.ok(orden.indexOf(q) < orden.indexOf(id), `${id}: ${q} va después`); assert.ok(get(ctx, 'xpLazoDe')(q).includes('«')); });
  }
});

test('la historia se dibuja y las explicaciones se alcanzan a leer: 26 segundos o menos', () => {
  for (const id of IDS) EXPLORA[id].pasos.filter(p => p.tipo === 'muestra').forEach(p => {
    const s = p.momentos.reduce((t, m) => t + XP.muestra.pausa(m), 0) / 1000;
    assert.ok(p.momentos.length >= 4 && p.momentos.length <= 6 && s <= 26, `${id} «${p.texto}»: ${s} s`);
    let v = { ...p.en.v };
    for (const m of p.momentos) { const w = { ...v, ...(m.a || m.v || {}) }; for (const f of [0.3, 0.7, 1]) { const x = Object.fromEntries(Object.keys(w).map(k => [k, typeof w[k] === 'number' ? v[k] + (w[k] - v[k]) * f : w[k]])); assert.ok(!MALO.test(p.en.dib(x, K)), `${id} «${m.dice}»`); } v = w; }
  });
});

test('las figuras de una historia llevan nombre, para que una persona no se confunda con una cigarra al cambiar de momento', () => {
  const HIS = get(ctx, 'HIS');
  for (const k of ['persona', 'arbol', 'cigarra', 'ninfa', 'carro', 'tortuga', 'corredor']) assert.match(HIS[k](10, 10, 1), new RegExp(`^<g data-bio="" data-xk="${k}"`));
  assert.match(fs.readFileSync(path.join(__dirname, '../js/explora-viva.js'), 'utf8'), /getAttribute\('data-xk'\)/);
});

test('la predicción tiene tres salidas y la escena nace sin resolver; la solución la cumple', () => {
  for (const id of IDS) EXPLORA[id].pasos.filter(p => p.tipo === 'simula').forEach(p => {
    const t = XP.simula;
    assert.equal(t.ok({ ...t.ini(p), pred: 0 }, p), false, `${id} «${p.texto}» nace cumplida`);
    assert.equal(t.ok(t.sol(p), p), true, `${id} «${p.texto}» no se cumple`);
    if (p.predice) { assert.equal(p.predice.ops.length, 3); assert.ok(p.predice.ops[p.predice.bien] && p.predice.porque.length > 15); }
    for (const s of [t.ini(p), t.sol(p)]) assert.ok(!MALO.test(p.dib(s.v, K) + t.lee(s, p) + p.dice(s.v)), `${id} «${p.texto}»`);
    // Lo que se arrastra queda dentro del lienzo y a mano, y vuelve al mismo valor.
    ctx.xpManijas(p).filter(m => m.en).forEach(m => [t.ini(p), t.sol(p)].forEach((s, i) => {
      const [x, y] = m.en(s.v);
      assert.ok(x >= 6 && x <= 334 && y >= 6 && y <= p.alto - 4, `${id} «${p.texto}»: manija en ${x}, ${y}`);
      if (i) assert.ok(Math.abs([].concat(m.de(x, y, s.v))[0] - s.v[m.ks[0]]) < 0.5, `${id} «${p.texto}»: la manija no vuelve a su valor`);
    }));
  });
});

test('ocho o nueve ejercicios por lección, ninguno repetido, y casi todo se responde moviendo la figura', () => {
  const usos = {};
  lecciones.forEach(l => (l.ex || []).forEach(e => { if (e.type === 'play') (usos[e.game] = usos[e.game] || new Set()).add(l.id); }));
  for (const l of L) {
    assert.ok(l.ex.length >= 8 && l.ex.length <= 9, `${l.id}: ${l.ex.length}`);
    assert.equal(l.ex.slice(-3).map(e => (GAMES[e.game].suelta ? 'suelta' : e.game)).join(), 'suelta,completa-solucion,opcion-examen', l.id);
    const mano = l.ex.filter(e => { const g = GAMES[e.game]; return g.tacto || g.ensayo || g.suelta; });
    const sim = EXPLORA[l.id].pasos.filter(p => p.tipo === 'simula' && p.manijas.every(m => m.en)).length;
    const todo = l.ex.length + EXPLORA[l.id].pasos.filter(p => p.tipo === 'simula').length;
    assert.ok((mano.length + sim) / todo >= 0.5, `${l.id}: ${mano.length + sim} de ${todo}`);
    mano.forEach(e => { assert.equal(usos[e.game].size, 1, `${e.game} se repite`); assert.ok(GUIDES[e.game], e.game); });
  }
});

test('cada idea va con sus ejercicios al lado', () => {
  for (const l of L) {
    const d = EXPLORA[l.id], r = get(ctx, 'xpReparte')(d, l.ex);
    Object.entries(d.practica).forEach(([t, js]) => { assert.ok(d.caps.includes(t), t); js.forEach(g => assert.ok(l.ex.some(e => e.game === g), `${l.id}: ${g}`)); });
    assert.equal(r.at(-1).length, 3, `${l.id}: al final van tres`);
    assert.equal(r.flat().length, l.ex.length);
  }
});

test('los juegos: el inicio no gana, la solución sí, es una sola, y todo queda dentro del lienzo', () => {
  for (const [id, e] of juegos) {
    const g = GAMES[e.game], p = e.params, d = `${id} · ${e.game}`;
    if (g.suelta) {
      assert.equal(p.tiros.length, 3, d);
      const todos = p.tiros.flatMap(t => [t, ...(t.otro ? [t.otro] : [])]);
      for (const t of todos) {
        const a = g.asa(t, p), m = g.meta(t, p);
        assert.ok(m >= a.min && m <= a.max && m !== a.ini && Math.abs((m - a.min) / a.paso % 1) < 1e-9, `${d}: ${m}`);
        for (const x of [a.min, a.ini, m, a.max]) {
          for (const f of [0, 0.4, 1]) assert.ok(!MALO.test(g.dib(t, x, K, p, f)), d);
          const [px, py] = a.en(x, t, p); assert.ok(px >= 8 && px <= 332 && py >= 8 && py <= g.alto - 4, `${d}: asa en ${px}, ${py}`);
        }
        assert.ok(!MALO.test(g.falla(t, a.min, p) + t.q));
      }
      continue;
    }
    const V = s => (g.ensayo ? s.v : s), ini = g.ini(p), sol = g.solve(p), ms = ejes(g, p);
    assert.equal(g.grade(ini, p).ok, false, d); assert.equal(g.grade(sol, p).ok, true, d); assert.ok(!MALO.test(g.grade(sol, p).solution), d);
    const ks = ms.flatMap(m => m.ks.map((k, i) => [k, m.mn[i], m.mx[i], m.ps[i]]));
    let n = 0, tot = 0;
    const rec = (i, v) => {
      if (i === ks.length) { if (ms.every(m => !m.limita || m.limita(v, p))) { tot++; if (g.ensayo ? g.logra(v, p) : g.grade(v, p).ok) n++; } return; }
      const [k, a, b, ps] = ks[i]; for (let x = a; x <= b + 1e-9; x += ps) rec(i + 1, { ...v, [k]: Math.round(x * 1000) / 1000 });
    };
    rec(0, V(ini)); assert.equal(n, 1, `${d}: ganan ${n} de ${tot}`);
    for (const s of [ini, sol]) for (const m of ms) {
      const [x, y] = m.en(V(s), p); assert.ok(x >= 8 && x <= 332 && y >= 8 && y <= g.alto(p) - 4, `${d}: asa en ${x}, ${y}`);
      if (g.ensayo) { const [lx, ly] = g.lanza(p); assert.ok(Math.hypot(x - lx, y - ly) > 34, `${d}: el asa tapa el disparador`); }
      if (s === sol) [].concat(m.de(x, y, V(s), p)).forEach((q, i) => assert.ok(Math.abs(q - V(s)[m.ks[i]]) < 1e-6, `${d}: ${m.ks[i]}`));
    }
    const mem = { rastros: [{ v: V(ini), logro: false }], reloj: 1 };
    // Cualquier respuesta, también a medio camino (así pasa la escena a la solución), se dibuja sin números rotos.
    const lim = [V(ini), V(sol), Object.fromEntries(ks.map(([k, a]) => [k, a])), Object.fromEntries(ks.map(([k, , b]) => [k, b])), Object.fromEntries(ks.map(([k]) => [k, (V(ini)[k] + V(sol)[k]) / 2]))];
    for (const v of lim) for (const f of [0, 0.4, 1]) assert.ok(!MALO.test(g.dib(v, K, p, f, mem)), `${d} f=${f} ${JSON.stringify(v)}`);
    for (const v of lim.slice(0, 4)) assert.ok(!MALO.test(g.aviso(v, p) + (g.ensayo ? g.resultado(v, p) : g.vivo(v, p)) + g.lee(V(sol), p) + g.bien(V(sol), p)), d);
  }
});

test('el primer fallo enseña: entra sola, dice por qué y nunca trae la respuesta', () => {
  for (const l of L) {
    assert.ok(activoEn(l.id), l.id);
    for (const e of l.ex) {
      const g = GAMES[e.game], p = e.params;
      assert.ok(e.hint.length >= 20 && e.explain.length >= 20, `${l.id} · ${e.game}`);
      if (sinReintento(e)) continue;
      const ej = [...(e.errores || []), ...(g.errores || [])].filter(x => x.ej).map(x => x.ej(p)), malos = ej.length ? ej : [g.ini(p)];
      for (const s of malos) { const m = errorTipico(e, s); assert.ok(m.length >= 12 && !m.includes(g.grade(s, p).solution), `${l.id} · ${e.game}: ${m}`); }
      if (g.xp) assert.equal(g.ensaya, true, e.game);
    }
  }
});

test('la figura no se adelanta: al fallar no dibuja la solución', () => {
  // Con otra solución y los mismos datos a la vista, el dibujo de una respuesta equivocada solo depende de esa respuesta.
  for (const [id, e] of juegos.filter(([, x]) => GAMES[x.game].tacto)) {
    const g = GAMES[e.game], p = e.params, sol = g.grade(g.solve(p), p).solution, s = g.dib(g.ini(p), K, p, 1, {});
    const textos = [...s.matchAll(/<text[^>]*>([^<]*)</g)].map(m => m[1]);
    assert.ok(!textos.some(t => t === sol), `${id} · ${e.game}: «${sol}» está en la escena`);
  }
});

test('TeX bien escrito: signos de peso en parejas y órdenes con su barra', () => {
  for (const l of L) {
    const t = [...l.ex.flatMap(e => [e.q, e.explain, e.hint, ...(e.params.tiros || []).map(x => x.q), ...(e.params.steps || []), ...(e.params.lines || []), ...(e.params.fixes || []), ...(e.params.options || [])]),
      ...EXPLORA[l.id].pasos.flatMap(p => [p.texto, p.idea, ...(p.momentos || []).flatMap(m => [m.dice, m.lee || ''])])];
    t.forEach(s => {
      assert.equal((s.match(/\$/g) || []).length % 2, 0, `${l.id}: ${s}`);
      assert.ok(!/[\t\f\b\v]/.test(s) && !(s.match(/\$[^$]*\$/g) || []).some(m => /(^|[^\\a-zA-Z])(tfrac|cdot|sum|div|frac|sqrt|cdots)\b/.test(m)), `${l.id}: ${s}`);
    });
  }
});

test('los archivos van en su lugar y sin colores fijos', () => {
  const pos = f => html.indexOf(`src="${f}"`);
  assert.ok(pos('js/explora-molde.js') > pos('js/explora-historia.js') && pos('js/explora-historia.js') > pos('js/explora-simula.js') && pos('js/explora-alg-series.js') > pos('js/explora-molde.js'));
  assert.ok(pos('js/games/series-molde.js') > pos('js/games/tacto-kit.js') && pos('js/courses/algebra-molde.js') > pos('js/alg-practica-3.js') && pos('js/courses/algebra-molde.js') < pos('js/curso-aritmetica.js'));
  ['js/explora-historia.js', 'js/explora-molde.js', 'js/explora-alg-series.js', 'js/games/series-molde.js', 'js/courses/algebra-molde.js'].forEach(f => assert.ok(!/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/.test(lee(f)), f));
});

test('al primer fallo no sale la cuenta de la clave, y cada aviso mira lo que hizo el estudiante', () => {
  const kit = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'js/games/tacto-kit.js'), 'utf8');
  assert.match(kit, /if \(!calla\) ui\.lee/); assert.match(kit, /\}, prueba\);/);
  const de = n => juegos.find(([, e]) => e.game === n)[1], lat = de('sr-latas');
  assert.match(GAMES['sr-latas'].lee ? GAMES['sr-latas'].lee({ n: 3, L: 30 }, lat.params) : '= 15$', /= 15\$/);
  const mesa = GAMES['sr-mesa'], pm = de('sr-mesa').params;
  assert.match(mesa.aviso({ b: 4, c: 2, d: 1 }, pm), /cambia de lado/); assert.match(mesa.aviso({ b: -4, c: -2, d: -1 }, pm), /El segundo está bien/);
  assert.match(GAMES['sr-latas'].aviso({ n: 7, L: 60 }, lat.params), /Las filas están bien/);
});

test('los mandos de la explicación no pasan del final de su escena', () => {
  for (const l of L) for (const p of EXPLORA[l.id].pasos.filter(q => q.tipo === 'simula')) for (const m of p.manijas) {
    const k = m.k; if (!m.en) continue;
    for (let y = m.min; y <= m.max; y += m.paso) { const v = { ...p.v, [k]: y }; if (m.limita && !m.limita(v)) continue; const [px] = m.en(v); assert.ok(px > 4 && px < 336, `${l.id} ${k} = ${y}: manija en ${px}`); }
  }
});

test('todo tiro se repite con otros datos', () => {
  for (const [id, e] of juegos) if (GAMES[e.game].suelta) e.params.tiros.forEach(t => assert.ok(t.otro && t.otro.q !== t.q, `${id} ${e.game}`));
});
