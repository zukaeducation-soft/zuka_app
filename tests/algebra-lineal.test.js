// Álgebra Lineal (spec 2026-12-07-curso-algebra-lineal). Diez mundos y 37 lecciones; cada lección (LIN_LEC) tiene explicación
// interactiva, siete u ocho ejercicios con escena (ningún juego repetido en el curso, el último en movimiento) y la zona de examen;
// cada mundo completo entra al mapa con su evaluación y su gimnasio. Con LIN=<mundo> se revisa un solo mundo (los demás pueden
// estar a medias).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const html = read('index.html'), sw = require('./load').shell();
const all = require('./load').enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio|pruebas/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...all, ...exp]);
const GAMES = get(ctx, 'GAMES'), GUIDES = get(ctx, 'GUIDES'), EXPLORA = get(ctx, 'EXPLORA'), EXQ = get(ctx, 'EXQ'), WORLDS = get(ctx, 'WORLDS');
const COURSES = get(ctx, 'COURSES'), DONE = get(ctx, 'LIN_HECHOS'), TEMARIO = get(ctx, 'LIN_TEMARIO'), LEC = get(ctx, 'LIN_LEC');
const PREF = get(ctx, 'LIN_PREFIJO'), LK = get(ctx, 'LK');
const C = COURSES.find(c => c.id === 'lin');
const SOLO = process.env.LIN || null;
const mundos = () => TEMARIO.filter(t => !SOLO || t[0] === SOLO);
const ZONA = ['completa-solucion', 'caza-error', 'opcion-examen'];
const BORING = ['escala-solucion', 'arma-la-cuenta', 'une-parejas', 'clasifica-cartas', 'verdadero-falso', 'ordena-terminos', 'detective-pasos'];
// Las lecciones escritas, con su mundo: [{ world, id, title, l: { ex, scenes, items } }].
const lessons = () => mundos().flatMap(([world, , ls]) => ls.filter(([id]) => LEC[id]).map(([id, title]) => ({ world, id, title, l: LEC[id] })));
const hechos = () => C.units.filter(u => !SOLO || u.world === SOLO);
// Nada dice de dónde sale un problema ni nombra el libro, la universidad o el examen.
const SOURCE = /grossman|poole|mej[ií]a|laverde|universidad|udea|unal|nacional de colombia|del libro|parcial|taller \d|quiz|cronograma|examen de admisi|mathematica/i;

test('el curso existe una sola vez, con arte, paleta, láminas, borrador y archivos en la app', () => {
  assert.ok(C, 'no hay curso lin');
  assert.equal(COURSES.filter(c => c.id === 'lin').length, 1, 'curso duplicado');
  assert.ok(/^<svg viewBox="0 0 64 64"/.test(get(ctx, 'COURSE_ART').lin || ''), 'sin figura');
  assert.ok(get(ctx, 'COURSE_PALETTES').lin, 'sin paleta de juegos');
  assert.ok(!get(ctx, 'typeof CURSOS_LISTOS === "undefined" ? [] : CURSOS_LISTOS').includes('lin'));
  const at = f => html.indexOf(`src="${f}"`);
  const files = [...html.matchAll(/src="(js\/(courses\/lineal|games\/lin-|explora-lin-|gimnasio-lin-)[^"]*)"/g)].map(m => m[1]);
  assert.ok(files.length >= 37 * 3 + 2, files.length);
  for (const f of files) {
    assert.ok(fs.existsSync(path.join(ROOT, f)), `${f} no existe`);
    assert.ok(sw.includes(`'${f}'`), `${f} no viene con la app`);
  }
  for (const f of files.filter(f => /lineal-(lin|pruebas)-/.test(f))) assert.ok(at(f) > at('js/courses/lineal-base.js') && at(f) < at('js/data.js'), f);
  assert.ok(at('js/courses/lineal-base.js') > at('js/courses/preicfes-base.js'));
  assert.ok(at('js/courses/lineal.js') > at('js/data.js') && at('js/courses/lineal.js') < at('js/courses/sin-escribir.js'));
  assert.ok(at('js/games/lin-kit.js') < at('js/games/lin-escena-1.js'));
});

test('temario: diez mundos con su lámina y su prefijo; el mapa solo muestra los completos y el resto sale en preparación', () => {
  assert.equal(TEMARIO.length, 10);
  assert.equal(TEMARIO.flatMap(t => t[2]).length, 37);
  for (const [w, name] of TEMARIO) {
    assert.ok(WORLDS[w]?.art.includes('data-style="neon"'), `${w} sin lámina`);
    assert.equal(WORLDS[w].name, name);
    assert.ok(PREF[w], `${w} sin prefijo`);
  }
  assert.equal(new Set(Object.values(PREF)).size, 10);
  assert.equal(C.units.map(u => u.world).join(), TEMARIO.filter(t => DONE.includes(t[0])).map(t => t[0]).join());
  assert.equal(C.soon.length + C.units.length, 10);
  for (const u of C.units) for (const l of u.lessons) assert.ok(l.clip.scenes.length >= 4, `${l.id}: escenas de respaldo`);
});

test('kit LK: cuentas exactas con fracciones', () => {
  const A = [[1, -1, 0], [-2, 2, -1], [3, -2, 1]];
  assert.equal(JSON.stringify(LK.num(LK.inv(A))), '[[0,1,1],[-1,1,1],[-2,-1,0]]');
  assert.equal(LK.ftxt(LK.det([[2, 1], [1, 3]])), '5');
  assert.equal(LK.rango([[1, 2, 5], [3, 6, 15], [0, 1, -3]]), 2);
  assert.equal(LK.ftxt(LK.F(6, -8)), '−3/4');
  assert.equal(LK.inv([[1, 2], [2, 4]]), null);
  assert.equal(LK.gs([[1, -1, 0], [1, 0, -1]])[1].map(LK.ftxt).join(), '1/2,1/2,−1');
});

test('todo ejercicio usa un juego registrado, con guía, pista y explicación, y no dice de dónde sale', () => {
  for (const { id, l } of lessons()) for (const e of l.ex) {
    assert.equal(e.type, 'play', id);
    assert.ok(GAMES[e.game], `${id}: no existe ${e.game}`);
    assert.ok(!BORING.includes(e.game), `${id}: ${e.game} no va en el curso`);
    assert.ok(GUIDES[e.game] || GAMES[e.game].demo, `${e.game} sin guía (node tools/guia-lin.js)`);
    assert.ok(e.hint?.length > 40 && e.explain?.length > 40, `${id}: ${e.game} con pista o explicación corta`);
    assert.ok(e.q.length > 8, `${id}: ${e.game} sin enunciado`);
    assert.ok(!SOURCE.test(JSON.stringify(e)), `${id}: ${e.game} nombra la fuente`);
    for (const s of [e.q, e.hint, e.explain]) assert.equal((s.match(/\$/g) || []).length % 2, 0, `${id} ${e.game}: $ sin cerrar en «${s}»`);
  }
});

test('cada lección: explicación y 10 u 11 ejercicios; juegos propios con el prefijo del mundo, ninguno repetido y el último en movimiento', () => {
  const dueño = {};
  const todasLasLecciones = TEMARIO.flatMap(([world, , ls]) => ls.filter(([id]) => LEC[id]).map(([id]) => ({ world, id, l: LEC[id] })));
  for (const { world, id, l } of todasLasLecciones) for (const e of l.ex.slice(0, -3)) { assert.ok(!dueño[e.game] || dueño[e.game] === id, `${e.game} se repite en ${dueño[e.game]} y ${id}`); dueño[e.game] = id; }
  for (const { world, id, l } of lessons()) {
    assert.ok(EXPLORA[id], `${id} sin explicación`);
    const games = l.ex.map(e => e.game), base = l.ex.slice(0, -3);
    assert.equal(games.slice(-3).join(), ZONA.join(), id);
    assert.ok(games.length >= 10 && games.length <= 11, `${id}: ${games.length} ejercicios`);
    assert.equal(new Set(base.map(e => e.game)).size, base.length, `${id}: juego repetido (${games})`);
    for (const e of base) assert.ok(e.game.startsWith(`${PREF[world]}-`), `${id}: ${e.game} no empieza con ${PREF[world]}-`);
    assert.ok(GAMES[base.at(-1).game].tiros, `${id}: el último de escena (${base.at(-1).game}) no es en movimiento`);
    for (const e of base) {
      const g = GAMES[e.game], p = e.params, k = `${id} ${e.game}`;
      assert.equal(g.xp, true, `${k}: no es un juego con escena`);
      const s = g.solve(p);
      assert.equal(g.listo(g.ini(p), p), false, `${k} nace listo`);
      assert.equal(g.listo(s, p), true, k);
      assert.equal(g.grade(s, p).ok, true, k);
      assert.equal(g.grade(g.ini(p), p).ok, false, `${k}: nace resuelto`);
      assert.ok(!/undefined|NaN|\[object/.test(g.grade(s, p).solution), `${k}: solución rota`);
    }
    assert.ok(l.scenes.length >= 4, `${id}: escenas de respaldo`);
  }
});

test('zona de examen: completa, con una sola respuesta, y las claves A–D repartidas', () => {
  const letters = [0, 0, 0, 0];
  const exs = [...lessons().flatMap(({ id, l }) => l.ex.map(e => [id, e])), ...lessons().flatMap(({ id, l }) => l.items.map(([, e]) => [`examen ${id}`, e]))];
  for (const [where, e] of exs) {
    const p = e.params;
    if (!ZONA.includes(e.game)) continue;
    assert.ok(p.q.length >= 25, `${where}: enunciado corto en ${e.game}`);
    assert.equal((p.q.match(/\$/g) || []).length % 2, 0, `${where}: $ sin cerrar`);
    if (e.game === 'completa-solucion') {
      const bl = EXQ.blanksOf(p);
      assert.ok(bl.length >= 3 && bl.length <= 6, `${where}: ${bl.length} huecos`);
      assert.ok(p.extra.length >= 2, `${where}: faltan fichas que sobren`);
      for (const x of p.extra) assert.ok(!bl.includes(x), `${where}: «${x}» sobra y es respuesta`);
      for (const ln of p.lines) for (const part of ln.split(/\[\[.+?\]\]/)) assert.equal((part.match(/\$/g) || []).length % 2, 0, `${where}: hueco dentro de una fórmula en «${ln}»`);
      assert.equal(GAMES[e.game].grade(GAMES[e.game].solve(p), p).ok, true, where);
    } else if (e.game === 'caza-error') {
      assert.ok(p.steps.length >= 3 && p.steps.length <= 5, `${where}: ${p.steps.length} pasos`);
      assert.ok(p.wrong >= 0 && p.wrong < p.steps.length && p.fixes.length === 3 && p.fix === 0, where);
      assert.equal(new Set([...p.fixes, p.steps[p.wrong]]).size, 4, `${where}: correcciones repetidas`);
    } else {
      assert.equal(p.options.length, 4, where);
      assert.equal(new Set(p.options.map(String)).size, 4, `${where}: opciones repetidas`);
      assert.ok(p.answer >= 0 && p.answer < 4, where);
      assert.equal(GAMES[e.game].grade({ pick: p.answer }, p).ok, true, where);
      letters[p.answer]++;
    }
  }
  const n = letters.reduce((a, b) => a + b, 0);
  if (!n) return;
  assert.ok(n >= 2 * lessons().length, `${n} preguntas A–D`);
  for (const k of letters) assert.ok(k > 0 && k / n <= 0.4, `respuestas mal repartidas entre A–D: ${letters}`);
});

test('evaluaciones: tres preguntas por lección, una de ellas A–D, con nota de repaso y sin repetir los ejercicios', () => {
  const J = e => e.game + JSON.stringify({ ...e.params, autoDemo: undefined });
  for (const { id, l } of lessons()) {
    const vistos = new Set(l.ex.map(J));
    assert.equal(l.items.length, 3, `${id} tiene ${l.items.length} preguntas de evaluación`);
    assert.equal(l.items.filter(([, e]) => e.game === 'opcion-examen').length, 1, `${id} sin pregunta A–D`);
    assert.equal(new Set(l.items.map(([, e]) => e.game)).size, 3, `${id} repite juego en la evaluación`);
    for (const [review, e] of l.items) {
      assert.ok(!['completa-solucion', 'caza-error'].includes(e.game), `${id}: la evaluación no lleva ${e.game}`);
      assert.ok(review?.length > 15, `${id}: sin nota de repaso`);
      const g = GAMES[e.game]; assert.ok(g, `${id}: no existe ${e.game}`);
      assert.ok(e.hint?.length > 20 && e.explain?.length > 20, `${id}: ${e.game}`);
      assert.ok(!SOURCE.test(JSON.stringify(e)), `${id}: la evaluación nombra la fuente`);
      assert.ok(!vistos.has(J(e)), `${id}: la evaluación repite un ejercicio (${e.game})`);
      if (g.xp) { const p = e.params; assert.equal(g.grade(g.solve(p), p).ok, true, `${id} ${e.game}`); assert.equal(g.grade(g.ini(p), p).ok, false, `${id} ${e.game}`); }
    }
  }
  for (const u of hechos()) {
    assert.equal(u.exam.id, `exam-lin-${u.world}`);
    for (const it of u.exam.items) assert.ok(it.ex.exam && it.ex.kind === 'Álgebra Lineal', u.world);
  }
});

test('explicaciones: capítulos que abren mostrando, práctica en cada uno y un problema al final; nada nombra la fuente', () => {
  for (const { id } of lessons()) {
    const E = EXPLORA[id];
    assert.ok(E.caps.length >= 4 && E.caps.length <= 6, `${id}: ${E.caps.length} capítulos`);
    assert.equal(E.caps.at(-1), 'Ahora sí, un problema', id);
    E.caps.forEach((c, i) => {
      const ps = E.pasos.filter(p => p.cap === i && p.tipo !== 'cierre');
      if (i < E.caps.length - 1) { assert.equal(ps[0].tipo, 'muestra', `${id} «${c}» no abre mostrando`); assert.ok(ps.some(p => p.tipo !== 'muestra'), `${id} «${c}» sin práctica`); }
      else assert.ok(ps.length >= 1 && ps.every(p => p.tipo !== 'muestra'), `${id}: el problema final`);
    });
    assert.ok(!SOURCE.test(JSON.stringify(E)), `${id}: la explicación nombra la fuente`);
  }
});

// ---------------------------------------------------------------------------------------------- calidad de las escenas
// Las mismas exigencias del curso euclidiano, para todo juego con escena de las lecciones rehechas y de las evaluaciones.
const K = get(ctx, 'XPK');
const arr = x => (Array.isArray(x) ? x : [x]);
const malo = s => /NaN|undefined|Infinity|\[object|(width|height|r)="-/.test(s);
const usados = () => [...lessons().flatMap(({ id, l }) => l.ex.map(e => [id, e])), ...lessons().flatMap(({ id, l }) => l.items.map(([, e]) => [`examen ${id}`, e])),
  ...pruebas().flatMap(P => P.items.map(it => [P.id, it.ex])), ...retos().flatMap(r => r.steps.map(s => [r.id, s.ex]))]
  .map(([id, e]) => ({ id: `${id} ${e.game}`, e, G: GAMES[e.game], p: e.params })).filter(j => j.G?.xp);
function estados(G, p) {
  let out = [{ ...G.ini(p) }];
  for (const m of G.manijas(p)) arr(m.k).forEach((k, i) => {
    const mn = arr(m.min)[i] ?? arr(m.min)[0], mx = arr(m.max)[i] ?? arr(m.max)[0], ps = arr(m.paso ?? 1)[i] ?? arr(m.paso ?? 1)[0], vs = [];
    for (let v = mn; v <= mx + 1e-9; v += ps) vs.push(Math.round(v * 1000) / 1000);
    out = out.flatMap(s => vs.map(v => ({ ...s, [k]: v })));
    if (out.length > 4000) { const paso = Math.ceil(out.length / 4000); out = out.filter((_, n) => n % paso === 0); }
  });
  const vistos = new Set(out.map(s => JSON.stringify(s))), sol = G.solve(p);
  return vistos.has(JSON.stringify(sol)) ? out : [...out, sol];
}

test('figuras: pocas respuestas valen, cada error tiene su aviso, la escena se dibuja en todo el recorrido y no regala el resultado', () => {
  for (const { id, G, p } of usados().filter(j => j.G.figura)) {
    const ss = estados(G, p), ok = ss.filter(s => G.grade(s, p).ok);
    assert.ok(ss.length >= 5, `${id}: solo ${ss.length} posiciones`);
    assert.ok(ok.length >= 1 && ok.length / ss.length <= 0.25, `${id}: valen ${ok.length} de ${ss.length}`);
    for (const s of ss) {
      if (G.grade(s, p).ok) assert.ok(G.bien(s, p).length > 10 && !malo(G.bien(s, p)), `${id}: cierre`);
      else { const a = G.aviso(s, p); assert.ok(typeof a === 'string' && a.length > 8 && !malo(a), `${id} ${JSON.stringify(s)}: aviso «${a}»`); }
      for (const q of [0, 0.4, 1]) assert.ok(!malo(G.dib(s, K, p, q)), `${id} ${JSON.stringify(s)} f=${q}: dibujo roto`);
      const lee = G.lee(s, p); assert.ok(!malo(lee) && (lee.match(/\$/g) || []).length % 2 === 0, `${id}: ${lee}`);
    }
    assert.ok(G.alto(p) >= 120 && G.alto(p) <= 300, `${id}: alto ${G.alto(p)}`);
    assert.ok(!malo(G.texto(p)) && G.texto(p).length > 3, `${id}: texto de la solución`);
    assert.notEqual(G.dib(G.solve(p), K, p, 0), G.dib(G.solve(p), K, p, 1), `${id}: al comprobar la figura no cambia`);
  }
});

test('figuras: la manija está dentro del lienzo, y arrastrarla hasta su sitio da ese mismo valor', () => {
  for (const { id, G, p } of usados().filter(j => j.G.figura)) for (const m of G.manijas(p)) {
    if (!m.en) continue;
    for (const s of estados(G, p)) {
      const [x, y] = m.en(s, p);
      assert.ok(x >= 8 && x <= 332 && y >= 4 && y <= G.alto(p) - 4, `${id} ${JSON.stringify(s)}: manija en ${x}, ${y}`);
      arr(m.de(x, y, s, p)).forEach((v, i) => assert.ok(Math.abs(v - s[arr(m.k)[i]]) < 0.26 * Math.max(1, (arr(m.paso ?? 1)[i] ?? arr(m.paso ?? 1)[0])), `${id} ${JSON.stringify(s)} → ${v}`));
    }
  }
});

test('rótulos: las fichas alcanzan, sobran errores, los lugares no se pisan y solo hay una respuesta', () => {
  for (const { id, G, p } of usados().filter(j => j.G.rotula)) {
    const f = [...G.fichas(p)], m = G.metas(p), sl = G.slots(p);
    assert.equal(sl.length, m.length, id);
    for (const x of m) { const k = f.indexOf(x); assert.ok(k >= 0, `${id}: falta la ficha ${x}`); f.splice(k, 1); }
    assert.ok(f.length >= 1, `${id}: no sobra ninguna ficha`);
    sl.forEach((a, i) => {
      assert.ok(a.x - a.w / 2 >= 2 && a.x + a.w / 2 <= 338 && a.y - a.h / 2 >= 2 && a.y + a.h / 2 <= G.alto(p), `${id}: lugar ${i} fuera`);
      sl.slice(i + 1).forEach(b => assert.ok(Math.abs(a.x - b.x) >= (a.w + b.w) / 2 || Math.abs(a.y - b.y) >= (a.h + b.h) / 2, `${id}: lugares que se pisan`));
    });
    for (const q of [0, 0.5, 1]) assert.ok(!malo(G.fondo(K, p, q)), `${id}: fondo roto`);
    assert.ok(G.bien(p).length > 4 && !malo(G.bien(p)), id);
    m.forEach((x, i) => { for (const y of new Set(G.fichas(p))) if (y !== x) { const s = { q: m.map((z, j) => [j === i ? y : z]) }; assert.equal(G.grade(s, p).ok, false, id); const a = G.aviso(s, p); assert.ok(a.length > 10 && !malo(a), `${id}: aviso`); } });
  }
});

test('tiros: tres por juego, se perdona un fallo, la respuesta cabe en la perilla y cada fallo tiene su aviso', () => {
  for (const { id, G, p } of usados().filter(j => j.G.tiros)) {
    assert.equal(p.tiros.length, 3, id);
    for (const x of p.tiros) {
      const o = G.perilla(x, p), m = G.meta(x, p);
      assert.ok(Number.isInteger(m) && m > o.min && m <= o.max, `${id}: ${m} no cabe en ${o.min}–${o.max}`);
      for (let v = o.min; v <= o.max; v++) { for (const q of [0, 0.5, 1]) assert.ok(!malo(G.dib(x, v, K, p, q)), `${id} ${v}`); if (v !== m) assert.ok(G.falla(x, v, p).length > 8, id); assert.ok(!malo(o.lee(v)), id); }
      assert.ok(!malo(G.dib(x, null, K, p, 0)), id);
      assert.equal((x.q.match(/\$/g) || []).length % 2, 0, id);
    }
    assert.equal(G.grade({ n: 3, fallos: 1 }, p).ok, true, id); assert.equal(G.grade({ n: 2, fallos: 2 }, p).ok, false, id);
  }
});


test('los juegos propios del curso no usan lienzo ni colores propios y están registrados', () => {
  for (const f of fs.readdirSync(path.join(ROOT, 'js/games')).filter(f => /^lin-(escena-\d+|kit)\.js$/.test(f))) {
    const t = read(`js/games/${f}`);
    assert.ok(!/createCanvas|mountSketch|p\.fill|#[0-9a-fA-F]{6}\b/.test(t), `${f}: lienzo o colores propios`);
    assert.ok(html.includes(`src="js/games/${f}"`), `${f} sin registrar`);
  }
});

// Estado: los mundos que ya deben estar hechos. Al terminar uno, se añade aquí.
const HECHOS = [];
test('mundos terminados', () => { for (const w of HECHOS) assert.ok(DONE.includes(w), `${w} sin terminar`); });

// ---------------------------------------------------------------------------------------------- gimnasio
function retos() { return get(ctx, 'GYM_RETOS').filter(r => /^gym-lin-/.test(r.id)).filter(r => !SOLO || r.after.some(a => mundos().some(t => t[2].some(([id]) => id === a)))); }
const todosLosVistos = () => new Set(TEMARIO.flatMap(t => t[2]).filter(([id]) => LEC[id]).flatMap(([id]) => [...LEC[id].ex, ...LEC[id].items.map(it => it[1])])
  .map(e => e.game + JSON.stringify({ ...e.params, autoDemo: undefined })));
test('gimnasio: cada mundo completo tiene dos retos de Fuerza y dos de Élite con escenas, que se resuelven y no repiten un ejercicio', () => {
  const R = retos(), vistos = todosLosVistos();
  const J = e => e.game + JSON.stringify({ ...e.params, autoDemo: undefined });
  for (const [world, , ls] of mundos()) {
    if (!ls.every(([id]) => LEC[id])) continue;
    const ids = ls.map(l => l[0]), n = R.filter(r => r.after.some(a => ids.includes(a))).map(r => r.level);
    assert.ok(n.filter(x => x === 2).length >= 2 && n.filter(x => x === 3).length >= 2, `${world}: retos ${n}`);
  }
  for (const r of R) {
    assert.ok(r.title && r.strategy && r.problem.length > 30 && r.answer && r.wrap, r.id);
    assert.ok(r.steps.length >= 2 && r.steps.length <= 4, `${r.id}: ${r.steps.length} pasos`);
    assert.ok(!SOURCE.test(JSON.stringify(r)), `${r.id}: nombra la fuente`);
    for (const { ex, hints, coach, title } of r.steps) {
      const g = GAMES[ex.game], p = ex.params, id = `${r.id} ${ex.game}`;
      assert.equal(g?.xp, true, id); assert.ok(GUIDES[ex.game] || g.demo, `${id} sin guía`);
      assert.ok(title && coach && hints?.length >= 2, id);
      assert.equal(g.grade(g.solve(p), p).ok, true, id); assert.equal(g.grade(g.ini(p), p).ok, false, id);
      assert.ok(!/undefined|NaN/.test(g.grade(g.solve(p), p).solution), id);
      assert.ok(!vistos.has(J(ex)), `${id} repite un ejercicio de las lecciones`);
    }
  }
});

// ---------------------------------------------------------------------------------------------- parciales y quices
function pruebas() { return SOLO ? [] : get(ctx, 'LIN_PRUEBAS'); }
const CORTES = get(ctx, 'LIN_CORTES');
test('simulacros: un parcial y un quiz por corte, que cubren sus lecciones', () => {
  const P0 = pruebas();
  if (!P0.length) return;
  assert.equal(CORTES.length, 3);
  assert.equal(P0.map(P => P.id).sort().join(), ['lin-parcial-1', 'lin-parcial-2', 'lin-parcial-3', 'lin-quiz-1', 'lin-quiz-2', 'lin-quiz-3'].join());
  for (const P of P0) {
    const n = P.items.length;
    if (P.tipo === 'parcial') assert.ok(n >= 12 && n <= 18 && P.minutes === 110, `${P.id}: ${n} preguntas`);
    else assert.ok(n >= 4 && n <= 6, `${P.id}: ${n} preguntas`);
    if (P.tipo === 'quiz') for (const id of P.lessons) assert.ok(P.items.some(it => it.lesson === id), `${P.id} no pregunta por ${id}`);
    else for (const [, , ls] of TEMARIO) if (ls.some(([id]) => P.lessons.includes(id))) assert.ok(P.items.some(it => ls.some(([id]) => id === it.lesson)), `${P.id}: falta un mundo`);
    assert.ok(P.items.filter(it => it.ex.game === 'opcion-examen').length >= 2, `${P.id}: pocas A–D`);
    assert.ok(P.items.filter(it => GAMES[it.ex.game]?.xp).length >= n / 3, `${P.id}: pocas escenas`);
  }
});
test('simulacros: preguntas nuevas, que se resuelven, con nota de repaso y sin nombrar la fuente', () => {
  const P0 = pruebas();
  if (!P0.length) return;
  const vistos = todosLosVistos(), J = e => e.game + JSON.stringify({ ...e.params, autoDemo: undefined }), letras = [0, 0, 0, 0];
  for (const r of retos()) for (const s of r.steps) vistos.add(J(s.ex));
  const otros = P0.flatMap(P => P.items.map(it => J(it.ex)));
  assert.equal(new Set(otros).size, otros.length, 'dos simulacros con la misma pregunta');
  for (const P of P0) for (const it of P.items) {
    const e = it.ex, g = GAMES[e.game], p = e.params, id = `${P.id} ${it.lesson} ${e.game}`;
    assert.ok(P.lessons.includes(it.lesson), id);
    assert.ok(g && (GUIDES[e.game] || g.demo || e.game === 'opcion-examen'), `${id}: no existe o sin guía`);
    assert.ok(!['completa-solucion', 'caza-error'].includes(e.game), id);
    assert.ok(it.review?.length > 15 && e.hint?.length > 20 && e.explain?.length > 20, id);
    assert.ok(e.exam && e.kind === 'Álgebra Lineal', id);
    assert.ok(!SOURCE.test(JSON.stringify(e)), `${id}: nombra la fuente`);
    assert.ok(!vistos.has(J(e)), `${id}: repite un ejercicio de las lecciones, la evaluación o el gimnasio`);
    if (g.xp) { assert.equal(g.grade(g.solve(p), p).ok, true, id); assert.equal(g.grade(g.ini(p), p).ok, false, id); }
    else { assert.equal(p.options.length, 4, id); assert.equal(new Set(p.options.map(String)).size, 4, id); assert.equal(g.grade({ pick: p.answer }, p).ok, true, id); letras[p.answer]++; }
  }
  const n = letras.reduce((a, b) => a + b, 0);
  for (const k of letras) assert.ok(k > 0 && k / n <= 0.4, `claves A–D de los simulacros: ${letras}`);
});
test('simulacros: la pantalla del curso los muestra por corte', () => {
  get(ctx, `globalThis.S = { exams: { 'lin-quiz-1': { best: 80 } } }; globalThis.esc = x => String(x); globalThis.ICON = { lock: '' }; 1`);
  const h = get(ctx, 'cursoPruebasHTML');
  const falso = { units: [], cortes: [{ n: 1, lecciones: 16, tema: 'x' }], pruebas: [{ id: 'lin-quiz-1', n: 1, tipo: 'quiz', items: [1], minutes: 10 }, { id: 'lin-parcial-1', n: 1, tipo: 'parcial', items: [1, 2], minutes: 110 }] };
  const s = h(falso);
  assert.ok(s.includes('Mejor: 80 %'));
  assert.equal((s.match(/data-curso-prueba=/g) || []).length, 2);
  assert.equal(h(COURSES.find(c => c.id === 'algebra')), '');
});
