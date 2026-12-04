// Preicfes · Matemáticas · mundo «Contar y Graficar» (spec 2026-12-01-preicfes-ma-frecuencias): en el hilo de la ruta, después de
// «Curvas» y antes de «Datos y Gráficas». Tres lecciones muy detalladas. Desde la spec 2026-12-03-ma-hilo sus lecciones usan los
// juegos de manipulación directa de js/games/ma-frecuencias.js (los revisa tests/ma-hilo.test.js); los juegos propios de antes
// (prefijo fr-) quedan en la evaluación y en los retos del gimnasio, y aquí se revisan sus cuentas.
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
const U = C.units.find(u => u.world === 'icf-ma-frecuencias');
const IDS = ['icf-ma-frecuencias-1', 'icf-ma-frecuencias-2', 'icf-ma-frecuencias-3'];
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];
const retos = () => get(ctx, 'GYM_RETOS').filter(r => /^gym-i-fr-/.test(r.id));
const usos = () => [...U.lessons.flatMap(todo), ...U.exam.items.map(i => i.ex), ...retos().flatMap(r => r.steps.map(s => s.ex))].filter(e => e.game.startsWith('fr-'));

test('el mundo va entre Curvas y Datos, con las tres lecciones del temario, su lámina, dos retos y su evaluación', () => {
  assert.ok(U, 'falta el mundo');
  const ma = C.units.filter(u => u.block === 'matematicas').map(u => u.world), i = ma.indexOf(U.world);
  assert.equal([ma[i - 1], ma[i + 1]].join(), 'icf-ma-curvas,icf-ma-datos');
  assert.equal(U.title, 'Contar y Graficar');
  assert.equal(U.lessons.map(l => l.id).join(), IDS.join());
  assert.equal(U.lessons.map(l => l.title).join('|'), 'Variables y frecuencias|Histogramas y líneas|Escoger y comparar gráficas');
  assert.ok(!C.soon.some(s => s.world === U.world), 'ya no sale «En preparación»');
  assert.ok(get(ctx, 'WORLDS')[U.world].art.includes('data-style="neon"'));
  assert.equal(U.exam.items.length, 9);
  assert.equal(retos().map(r => r.level).join(), '2,3');
});

test('cada lección: cinco juegos y la zona de examen; dos más (uno en movimiento) en el gimnasio', () => {
  for (const l of U.lessons) {
    assert.equal(l.ex.length, 7, l.id);
    assert.equal(l.gym.length, 2, l.id);
    assert.ok(todo(l).every(e => !e.game.startsWith('fr-')), `${l.id}: los juegos fr- ya no van en la lección`);
    assert.equal(l.gym.filter(e => e.params.tiros).length, 1, `${l.id}: uno en movimiento`);
    assert.equal(l.simu.length, 1, l.id);
  }
});

test('la ruta: cada lección recuerda una anterior y es muy detallada', () => {
  for (const id of IDS) assert.equal(EXPLORA[id].amplia.conecta, (EXPLORA[id].pasos.find(p => p.conecta) || {}).conecta, id);   // el hilo decide la lección anterior
  for (const id of IDS) {
    const L = EXPLORA[id], ex = L.caps.length - 2;
    assert.ok(L.detalle && L.caps.length >= 15, `${id}: ${L.caps.length} capítulos`);
    for (const p of L.pasos) if (p.tipo === 'hoja' && p.cap !== ex) assert.fail(`${id}: «${p.texto}» es una A–D fuera del examen`);
  }
});

test('las fichas de cada «Tu turno» de casillas no se repiten y alcanzan', () => {
  for (const id of IDS) for (const p of EXPLORA[id].pasos.filter(p => p.tipo === 'casillas')) {
    assert.equal(new Set(p.fichas).size, p.fichas.length, `${id}: ${p.texto}`);
    assert.equal(new Set(p.filas.map(f => f.r)).size, p.filas.length, `${id}: dos filas con la misma ficha`);
    for (const f of p.filas) { assert.ok(p.fichas.includes(f.r), `${id}: falta ${f.r}`); assert.ok(!/(?<!\\)%/.test(f.tex), `${id}: % sin escapar en ${f.tex}`); }
  }
});

// Todas las posiciones de las manijas.
const posiciones = (g, p) => g.manijas(p).reduce((out, m) => {
  const n = Math.round((m.max - m.min) / m.paso) + 1;
  return out.flatMap(o => Array.from({ length: n }, (_, k) => ({ ...o, [m.k]: m.min + k * m.paso })));
}, [g.ini(p)]);

test('juegos fr- de la evaluación y los retos: puros, con guía, una sola respuesta y sin números rotos', () => {
  const l = usos();
  assert.ok(new Set(l.map(e => e.game)).size >= 3, 'los retos siguen usando varios (la evaluación usa desde el 2026-12-04 los juegos de las lecciones)');
  for (const e of l) {
    const g = GAMES[e.game], p = e.params, s = g.solve(p);
    assert.ok(g.xp && GUIDES[e.game], `${e.game} sin guía`);
    assert.equal(g.grade(s, p).ok, true, e.game);
    assert.equal(g.grade(g.ini(p), p).ok, false, e.game);
    assert.ok(!/undefined|NaN/.test(g.grade(s, p).solution), e.game);
    if (g.figura) {
      const P = posiciones(g, p), malas = [];
      assert.equal(P.filter(v => g.grade(v, p).ok).length, 1, `${e.game}: una sola respuesta`);
      for (const v of [g.ini(p), s]) for (const f of [0, 0.5, 1]) assert.ok(!/NaN|undefined|Infinity|(width|height|r)="-/.test(g.dib(v, XPK, p, f)), `${e.game} ${f}`);
      for (let k = 0; k < P.length && malas.length < 300; k += 7) if (!g.grade(P[k], p).ok) malas.push(P[k]);
      for (const v of malas.filter(v => g.manijas(p).every(m => !m.limita || m.limita(v)))) assert.ok(!/undefined|NaN/.test(g.aviso(v, p)), `${e.game}: aviso`);
      for (const [k, x] of Object.entries(s)) { const m = g.manijas(p).find(m => m.k === k); assert.ok(x >= m.min && x <= m.max && Number.isInteger((x - m.min) / m.paso), `${e.game}: ${k} fuera de la perilla`); }
    }
    if (g.rotula) {
      for (const v of [g.ini(p), s]) assert.ok(!/NaN|undefined/.test(g.fondo(XPK, p, 0)), e.game);
      assert.equal(g.slots(p).length, p.metas.length, e.game);
      for (const m of p.metas) assert.ok(p.fichas.filter(f => f === m).length >= p.metas.filter(x => x === m).length, `${e.game}: falta ${m}`);
      if (p.mira) assert.equal(p.mira.length, p.metas.length, e.game);
    }
    if (g.marca) {
      const on = s.on;
      assert.ok(on.some(Boolean) && on.some(x => !x), `${e.game}: algo sí y algo no`);
      for (let i = 0; i < on.length; i++) { const otro = { on: on.map((x, k) => (k === i ? !x : x)) }; assert.equal(g.grade(otro, p).ok, false, e.game); assert.ok(g.aviso(otro, p).length > 12, `${e.game}: aviso ${i}`); }
      assert.ok(!/NaN|undefined/.test(g.fondo(XPK, p) + g.sitios(p).map((_, i) => g.cara(XPK, p, i, false)).join('')), e.game);
    }
    if (g.tiros) for (const t of p.tiros) {
      const o = g.perilla(t, p), m = g.meta(t, p);
      assert.ok(Number.isInteger(m) && m > o.min && m <= o.max, `${e.game}: ${t.q}`);
      for (let v = o.min; v <= o.max; v++) assert.ok(!/NaN|undefined/.test(g.dib(t, v, XPK, p, 1) + g.falla(t, v, p)), `${e.game} ${v}`);
    }
  }
});

test('ningún juego dice la respuesta mientras se responde ni en el tiro fallado', () => {
  for (const e of usos()) {
    const g = GAMES[e.game], p = e.params, s = g.solve(p);
    if (g.figura) {
      // Nada de lo que solo aparece al comprobar (f > 0) se ve antes.
      assert.ok(!g.dib(g.ini(p), XPK, p, 0).includes('class="xt to"'), e.game);
      if (e.game === 'fr-muestra') assert.ok(!/ de \d+ es el /.test(g.dib(s, XPK, p, 0)));
      if (e.game === 'fr-apilada' || e.game === 'fr-corta') assert.ok(!/class="xt s"[^>]*>[0-9]+ %</.test(g.dib(s, XPK, p, 0)), `${e.game}: los pedazos no dicen su porcentaje`);
      if (e.game === 'fr-ancho') assert.ok(!/xf f(o|a|f)"/.test(g.dib(s, XPK, p, 0)), 'las barras salen al comprobar');
    }
    if (e.game === 'fr-tiro-parte') for (const t of p.tiros) assert.ok(!g.dib(t, null, XPK, p, 0).includes('lanzaste'));
    if (e.game === 'fr-tiro-puntos') for (const t of p.tiros) {
      const m = g.meta(t, p), mal = g.dib(t, m - 1, XPK, p, 1);
      assert.ok(!mal.includes(' %<'), 'un tiro fallado no muestra los porcentajes');
      assert.ok(!g.dib(t, null, XPK, p, 0).includes(' %<'));
    }
    if (e.game === 'fr-tiro-cuantos') for (const t of p.tiros) assert.ok(!g.dib(t, g.meta(t, p) - 1, XPK, p, 1).includes('xf fo'));
  }
});

// Cada respuesta escrita en los datos se vuelve a calcular aquí.
const pc = (k, n) => `${Math.round(100 * k / n * 100) / 100} %`, suma = l => l.reduce((a, b) => a + b, 0);
test('las cuentas: lo que dicen los datos es lo que da la matemática', () => {
  for (const e of usos()) {
    const p = e.params, g = e.game, G = GAMES[g];
    if (g === 'fr-apila') { assert.ok(p.datos.every(d => p.cats.includes(d))); assert.ok(p.cats.every(c => p.datos.filter(d => d === c).length <= p.max)); }
    if (g === 'fr-muestra') assert.equal(G.solve(p).n % 5, 0);
    if (g === 'fr-tabla') {
      const total = p.filas.at(-1)[1], cuantos = [];
      const filas = p.filas.slice(0, -1), llenas = [...p.metas], abs = [], rel = [];
      for (const [, a, r] of filas) { abs.push(a ?? null); rel.push(r ?? null); }
      filas.forEach((q, i) => { if (q[1] == null) abs[i] = Number(llenas.shift()); if (q[2] == null) rel[i] = llenas.shift(); });
      assert.equal(suma(abs), total, 'las cantidades suman el total');
      abs.forEach((a, i) => { assert.equal(rel[i], pc(a, total)); cuantos.push(a); });
      assert.equal(llenas.length, 0);
    }
    if (g === 'fr-peldanos') assert.ok(suma(p.f) <= p.max);
    if (g === 'fr-acumulada') {
      const [a0, a1, a2] = p.acu, n = p.acu.at(-1);
      assert.equal(p.metas.join(), [a1, n - a1, a2 - a1, a2].join());
      assert.ok(a0 < a1 && a1 < a2 && a2 < n);
    }
    if (g === 'fr-histograma') { assert.ok(p.datos.every(d => d >= p.desde && d < p.desde + p.n * p.ancho)); assert.equal(suma(Object.values(G.solve(p))), p.datos.length); }
    if (g === 'fr-ancho') {
      const max = w => Math.max(...Array.from({ length: p.max / w }, (_, i) => p.datos.filter(d => d >= i * w && d < (i + 1) * w).length));
      assert.ok(p.anchos.every(w => p.max % w === 0) && p.datos.every(d => d < p.max));
      assert.equal(p.anchos.filter(w => max(w) === p.meta).join(), String(p.anchos[G.solve(p).k]));
    }
    if (g === 'fr-linea') assert.ok(p.val.every(n => n % 5 === 0 && n > 0 && n <= p.max));
    if (g === 'fr-corchete') {
      // La racha más larga es única.
      const largos = [];
      let a = 0;
      for (let i = 1; i <= p.val.length; i++) if (i === p.val.length || p.val[i] <= p.val[i - 1]) { largos.push(i - 1 - a); a = i; }
      assert.equal(largos.filter(x => x === Math.max(...largos)).length, 1);
      const s = G.solve(p);
      assert.equal(s.b - s.a, Math.max(...largos));
    }
    if (g === 'fr-lee-histo') assert.equal(p.metas.join(), [...p.h, suma(p.h)].join());
    if (g === 'fr-porcientos') {
      const r = p.grupos.map(([, k, n]) => k / n);
      assert.equal(p.metas.join(), [pc(p.grupos[0][1], p.grupos[0][2]), pc(p.grupos[1][1], p.grupos[1][2]), r[0] > r[1] ? 'A' : 'B'].join());
      assert.ok(p.grupos[0][1] < p.grupos[1][1] && r[0] > r[1], 'la trampa: menos personas y mayor parte');
    }
    if (g === 'fr-eje') { assert.equal(p.metas.join(), [1, 3, 5].map(k => k * p.paso).join()); assert.ok(p.vals.every(n => n <= 5 * p.paso)); }
    if (g === 'fr-apilada') for (const x of [p.a, p.b]) assert.ok(x.k.every(n => (100 * n / suma(x.k)) % 5 === 0));
    if (g === 'fr-pastel') assert.ok(p.k.every(n => (360 * n / suma(p.k)) % 15 === 0));
    if (g === 'fr-mismos') {
      const t = suma(p.k);
      p.figs.forEach((f, i) => assert.equal(f.v.join() === (f.tipo === 'barras' ? p.k : p.k.map(n => 100 * n / t)).join(), !!f.si, `figura ${i + 1}`));
      p.figs.filter(f => f.tipo !== 'barras').forEach(f => assert.equal(suma(f.v), 100));
    }
    if (g === 'fr-sostiene') {
      const si = p.a[0] * p.a[1] / 100, no = p.b[0] * p.b[1] / 100;
      assert.ok(p.a[1] > p.b[1] && no > si);
      assert.equal(Math.round(100 * (si + no) / (p.a[0] + p.b[0])), 36);
      assert.equal(G.solve(p).on.join(), 'true,true,false,true,false');
    }
    if (g === 'fr-corta') assert.ok(p.k.every(n => (100 * n / suma(p.k)) % 5 === 0));
  }
  // Las cuentas de los juegos nuevos de las lecciones (manipulación directa).
  const de = (i, g) => todo(U.lessons[i]).find(e => e.game === g);
  const sol = (i, g) => { const e = de(i, g), G = GAMES[g], r = G.solve(e.params); return JSON.stringify(G.ensayo ? r.v : r); };
  assert.equal(sol(0, 'escrutinio-urna'), '{"a":32,"b":80}');
  assert.equal(sol(0, 'arma-encuesta'), '{"f0":4,"f1":8,"f2":5,"f3":3}');
  assert.equal(sol(0, 'voto-tardio'), '{"pa":40,"pb":44}');
  assert.equal(sol(0, 'torniquete'), '{"h0":18,"h1":27,"h2":18,"h3":17}');
  assert.equal(sol(0, 'urnas-gemelas'), '{"s":14}');
  assert.equal(sol(0, 'colegio-entero'), '{"c":180}');
  assert.equal(de(0, 'urna-total').params.tiros.map(t => GAMES['urna-total'].meta(t)).join(), '40,60,30');
  assert.equal(sol(1, 'funde-intervalos'), '{"n0":8,"n1":8,"n2":5}');
  assert.equal(sol(1, 'ancho-justo'), '{"w":8}');
  assert.equal(sol(1, 'cota-histograma'), '{"lo":6,"hi":15}');
  assert.equal(sol(1, 'lupa-tramos'), '{"k":3,"m":10}');
  assert.equal(de(1, 'cae-en-barra').params.tiros.map(t => GAMES['cae-en-barra'].meta(t)).join(), '2,0,3');
  assert.equal(sol(2, 'estira-al-cien'), '{"c0":60,"c1":50}');
  assert.equal(sol(2, 'eje-cortado'), '{"b":0,"t":220}');
  assert.equal(sol(2, 'torta-al-reves'), '{"a":20,"b":25}');
  assert.equal(sol(2, 'bolsa-area'), '{"k":2}');
  assert.equal(sol(2, 'eje-estirado'), '{"t0":2,"t1":4,"t2":10}');
  assert.equal(de(2, 'abanico-grados').params.tiros.map(t => GAMES['abanico-grados'].meta(t)).join(), '126,81,45');
});

test('ningún ejercicio, reto ni pregunta de la evaluación repite los datos de otro', () => {
  const claves = [...U.lessons.flatMap(todo), ...U.exam.items.map(i => i.ex), ...retos().flatMap(r => r.steps.map(s => s.ex))].map(e => e.game + JSON.stringify(e.params));
  assert.equal(new Set(claves).size, claves.length);
  const sol = usos().filter(e => !e.params.tiros).map(e => `${e.game} ${GAMES[e.game].grade(GAMES[e.game].solve(e.params), e.params).solution}`);
  assert.equal(new Set(sol).size, sol.length, 'dos ejercicios con la misma respuesta');
});

test('claves de las preguntas A–D', () => {
  const ad = [...U.lessons.flatMap(l => l.simu), ...U.exam.items.map(i => i.ex).filter(e => e.game === 'opcion-examen')];
  assert.equal(ad.map(e => e.params.options[e.params.answer]).join('|'), '0.28|El 70 % tiene menos de 4 kg|La parte que usa bicicleta es mayor en Sur|16|De miércoles a jueves|162°');
});
