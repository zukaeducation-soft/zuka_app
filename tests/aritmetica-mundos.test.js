// Mundos propios de Aritmética (spec 2026-12-01-aritmetica-mundos): operaciones, divisibilidad, signos, fracciones,
// decimales, logaritmos y medidas. Cada lección: explicación desde cero con los ejercicios intercalados y ocho ejercicios con
// escena, todos con juegos distintos, el último en movimiento. Cada mundo: evaluación (dos por lección) y gimnasio (dos retos
// de Fuerza y dos de Élite). ARI=ari-fracciones node --test … revisa solo ese mundo.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const html = read('index.html');
const all = require('./load').enRepo(require('./load').htmlRepo()).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio|alg-practica|curso-aritmetica/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...all, ...exp]);
const GAMES = get(ctx, 'GAMES'), GUIDES = get(ctx, 'GUIDES'), EXPLORA = get(ctx, 'EXPLORA'), WORLDS = get(ctx, 'WORLDS');
const COURSES = get(ctx, 'COURSES'), DONE = get(ctx, 'ARI_HECHOS'), TEMARIO = get(ctx, 'ARI_TEMARIO'), GYM = get(ctx, 'GYM_RETOS');
const REHECHOS = get(ctx, 'ARI_REHECHOS').map(r => r.world);
const C = COURSES.find(c => c.id === 'aritmetica');
const SOLO = process.env.ARI || '';
// Los mundos propios y los heredados que ya se rehicieron (spec 2026-12-03-aritmetica-revision).
const NUEVOS = () => C.units.filter(u => (/^ari-/.test(u.world) || REHECHOS.includes(u.world)) && (!SOLO || u.world === SOLO));
const lessons = () => NUEVOS().flatMap(u => u.lessons.map(l => [u, l]));
const SOURCE = /instruimos|icfes|udea|simulacro|cuadernillo|examen de admisi|arcila|colmayor|\bITM\b/i;
const K = get(ctx, 'XPK');
const arr = x => (Array.isArray(x) ? x : [x]);
const malo = s => /NaN|undefined|Infinity|\[object|(width|height|r)="-/.test(s);
const J = e => e.game + JSON.stringify({ ...e.params, autoDemo: undefined });

// Estado: los mundos que ya deben estar hechos. Al terminar todos, la lista los nombra.
const HECHOS = ['ari-operar', 'ari-divisibilidad', 'ari-signos', 'ari-fracciones', 'ari-decimales', 'ari-logaritmos', 'ari-medidas', 'ari-problemas'];
const HEREDADOS = ['conjuntos', 'numeros', 'razones', 'potencias'];

test('los mundos propios están hechos y en el orden del curso', () => {
  for (const w of HECHOS.filter(w => !SOLO || w === SOLO)) assert.ok(DONE.includes(w), `${w} sin terminar`);
  for (const w of HEREDADOS.filter(w => !SOLO || w === SOLO)) assert.ok(REHECHOS.includes(w), `${w} sin rehacer`);
  assert.equal(TEMARIO.length, 8);
  const orden = ['conjuntos', 'ari-operar', 'ari-divisibilidad', 'ari-signos', 'ari-fracciones', 'ari-decimales', 'numeros', 'razones', 'potencias', 'ari-logaritmos', 'ari-medidas', 'ari-problemas'];
  assert.equal(C.units.map(u => u.world).join(), orden.filter(w => !/^ari-/.test(w) || DONE.includes(w)).join());
  for (const u of NUEVOS().filter(u => /^ari-/.test(u.world))) {
    const t = TEMARIO.find(t => t[0] === u.world);
    assert.equal(u.title, t[1]);
    assert.equal(u.lessons.map(l => l.title).join('|'), t[2].join('|'), u.world);
    u.lessons.forEach((l, i) => assert.equal(l.id, `${u.world}-${i + 1}`));
    assert.equal(WORLDS[u.world].name, t[1]);
  }
});

test('cada lección: ocho ejercicios con escena, todos distintos, el último en movimiento, con guía, pista y explicación', () => {
  for (const [, l] of lessons()) {
    assert.ok(l.clip.scenes.length >= 4, `${l.id}: escenas de respaldo`);
    assert.equal(l.ex.length, 8, `${l.id}: ${l.ex.length} ejercicios`);
    assert.equal(new Set(l.ex.map(e => e.game)).size, 8, `${l.id}: juego repetido (${l.ex.map(e => e.game)})`);
    assert.ok(GAMES[l.ex.at(-1).game]?.tiros, `${l.id}: el último no es en movimiento (XG.tiros)`);
    for (const e of l.ex) {
      const g = GAMES[e.game], p = e.params, id = `${l.id} ${e.game}`;
      assert.equal(e.type, 'play', id);
      assert.ok(g, `${id}: no existe`);
      assert.equal(g.xp, true, `${id}: no es un juego con escena`);
      assert.ok(GUIDES[e.game] || g.demo, `${id}: sin guía`);
      assert.ok(e.q.length > 12, `${id}: sin enunciado`);
      assert.ok(e.hint?.length > 40 && e.explain?.length > 40, `${id}: pista o explicación corta`);
      for (const s of [e.q, e.hint, e.explain]) assert.equal((s.match(/\$/g) || []).length % 2, 0, `${id}: $ sin cerrar en «${s}»`);
      assert.ok(!SOURCE.test(JSON.stringify(e)), `${id}: nombra una fuente`);
      const s = g.solve(p);
      assert.equal(g.listo(g.ini(p), p), false, `${id} nace listo`);
      assert.equal(g.listo(s, p), true, id);
      assert.equal(g.grade(s, p).ok, true, id);
      assert.equal(g.grade(g.ini(p), p).ok, false, `${id}: nace resuelto`);
      assert.ok(!/undefined|NaN|\[object/.test(g.grade(s, p).solution), `${id}: solución rota`);
      if (p.metas && p.fichas) for (const m of p.metas) assert.ok(p.fichas.filter(f => f === m).length >= p.metas.filter(x => x === m).length, `${id}: falta la ficha ${m}`);
    }
  }
});

test('evaluaciones: dos preguntas por lección, con escena, nota de repaso y sin repetir los ejercicios', () => {
  for (const u of NUEVOS()) {
    if (/^ari-/.test(u.world)) assert.equal(u.exam.id, `exam-${u.world}`);
    assert.ok(u.exam.minutes >= 8);
    const vistos = new Set(u.lessons.flatMap(l => l.ex.map(J)));
    for (const l of u.lessons) {
      const mine = u.exam.items.filter(it => it.lesson === l.id);
      assert.ok(mine.length >= 2, `${u.world}: ${l.id} tiene ${mine.length} preguntas`);
      assert.equal(new Set(mine.map(it => it.ex.game)).size, mine.length, `${u.world}: ${l.id} repite juego en la evaluación`);
    }
    for (const it of u.exam.items) {
      const g = GAMES[it.ex.game], p = it.ex.params, id = `${u.world} ${it.ex.game}`;
      assert.ok(g?.xp, `${id}: no es un juego con escena`);
      assert.ok(u.lessons.some(l => l.id === it.lesson), id);
      assert.ok(it.review?.length > 15, `${id}: sin nota de repaso`);
      assert.ok(it.ex.exam && it.ex.kind === 'Aritmética', id);
      assert.ok(GUIDES[it.ex.game] || g.demo, `${id}: sin guía`);
      assert.ok(it.ex.hint?.length > 20 && it.ex.explain?.length > 20, id);
      assert.ok(!vistos.has(J(it.ex)), `${u.world}: la evaluación repite un ejercicio de ${it.lesson} (${it.ex.game})`);
      assert.equal(g.grade(g.solve(p), p).ok, true, id);
      assert.equal(g.grade(g.ini(p), p).ok, false, id);
    }
  }
});

test('explicaciones: desde cero, de seis a nueve capítulos, cada uno muestra y pone a practicar, y un problema al final', () => {
  for (const [, l] of lessons()) {
    const E = EXPLORA[l.id];
    assert.ok(E, `${l.id} sin explicación`);
    assert.ok(E.caps.length >= 6 && E.caps.length <= 9, `${l.id}: ${E.caps.length} capítulos`);
    assert.match(E.caps[0], /^Desde cero/, l.id);
    assert.equal(E.caps.at(-1), 'Ahora sí, un problema', l.id);
    E.caps.forEach((c, i) => {
      const ps = E.pasos.filter(p => p.cap === i && p.tipo !== 'cierre');
      if (i < E.caps.length - 1) {
        assert.equal(ps[0].tipo, 'muestra', `${l.id} «${c}» no abre mostrando`);
        assert.ok(ps.some(p => p.tipo !== 'muestra'), `${l.id} «${c}» sin práctica`);
      } else assert.ok(ps.length >= 1 && ps.every(p => p.tipo !== 'muestra'), `${l.id}: el problema final`);
    });
    const palabras = E.pasos.filter(p => p.tipo === 'muestra').flatMap(p => [p.texto, ...(p.momentos || p.cuadros || []).map(m => m.dice || m[0] || '')]).join(' ').split(/\s+/).length;
    assert.ok(palabras >= 350, `${l.id}: explicación corta (${palabras} palabras)`);
    assert.ok(!SOURCE.test(JSON.stringify(E)), `${l.id}: la explicación nombra una fuente`);
  }
});

test('gimnasio: cada mundo de Aritmética tiene al menos dos retos de Fuerza y dos de Élite, que se resuelven', () => {
  const unidades = SOLO ? NUEVOS() : C.units;
  for (const u of unidades) {
    const ids = u.lessons.map(l => l.id), suyos = GYM.filter(r => r.after.some(a => ids.includes(a)));
    for (const nivel of [2, 3]) assert.ok(suyos.filter(r => r.level === nivel).length >= 2, `${u.world}: faltan retos de nivel ${nivel}`);
    const lecciones = new Set(u.lessons.flatMap(l => l.ex.map(J)));
    for (const r of suyos.filter(r => /^gym-a-/.test(r.id))) {
      assert.ok(r.steps.length >= 2, r.id);
      assert.ok(r.title && r.strategy && r.problem && r.answer && r.wrap, r.id);
      for (const [i, s] of r.steps.entries()) {
        const e = s.ex, g = GAMES[e.game], p = e.params, id = `${r.id} paso ${i + 1} ${e.game}`;
        assert.ok(g?.xp, `${id}: no es un juego con escena`);
        assert.ok(GUIDES[e.game] || g.demo, `${id}: sin guía`);
        assert.ok(s.title && s.coach && s.hints?.length >= 2 && e.explain, id);
        assert.equal(g.grade(g.solve(p), p).ok, true, id);
        assert.equal(g.grade(g.ini(p), p).ok, false, id);
        assert.ok(!lecciones.has(J(e)), `${id}: repite un ejercicio de lección`);
        assert.ok(!SOURCE.test(JSON.stringify(s)), id);
      }
    }
  }
  const ids = GYM.map(r => r.id);
  assert.equal(new Set(ids).size, ids.length, 'ids de reto repetidos');
});

// ---------------------------------------------------------------------------------------------- calidad de las escenas
const usados = () => {
  const suyas = new Set(NUEVOS().flatMap(u => u.lessons.map(l => l.id)));
  return [...NUEVOS().flatMap(u => [...u.lessons.flatMap(l => l.ex.map(e => [l.id, e])), ...u.exam.items.map(it => [`examen ${it.lesson}`, it.ex])]),
    ...GYM.filter(r => /^gym-a-/.test(r.id) && (!SOLO || r.after.some(a => suyas.has(a)))).flatMap(r => r.steps.map(s => [r.id, s.ex]))]
    .map(([id, e]) => ({ id: `${id} ${e.game}`, e, G: GAMES[e.game], p: e.params })).filter(j => j.G?.xp);
};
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

test('figuras: pocas respuestas valen, cada error tiene aviso, la escena se dibuja en todo el recorrido y no regala el resultado', () => {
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
    assert.ok(G.alto(p) >= 60 && G.alto(p) <= 320, `${id}: alto ${G.alto(p)}`);
    assert.ok(!malo(G.texto(p)) && G.texto(p).length > 2, `${id}: texto de la solución`);
    assert.notEqual(G.dib(G.solve(p), K, p, 0), G.dib(G.solve(p), K, p, 1), `${id}: al comprobar la figura no cambia`);
    for (const m of G.manijas(p)) {
      if (!m.en) continue;
      for (const s of ss) {
        const [x, y] = m.en(s, p);
        assert.ok(x >= 8 && x <= 332 && y >= 4 && y <= G.alto(p) - 4, `${id} ${JSON.stringify(s)}: manija en ${x}, ${y}`);
        arr(m.de(x, y, s, p)).forEach((v, i) => assert.ok(Math.abs(v - s[arr(m.k)[i]]) < 0.26 * Math.max(1, (arr(m.paso ?? 1)[i] ?? arr(m.paso ?? 1)[0])), `${id} ${JSON.stringify(s)} → ${v}`));
      }
    }
  }
});

// La solución tiene que poder ponerse con las manijas: dentro del recorrido y en un paso de la rejilla.
test('figuras: la respuesta está al alcance de las manijas', () => {
  for (const { id, G, p } of usados().filter(j => j.G.figura)) {
    const sol = G.solve(p);
    for (const m of G.manijas(p)) arr(m.k).forEach((k, i) => {
      const mn = arr(m.min)[i] ?? arr(m.min)[0], mx = arr(m.max)[i] ?? arr(m.max)[0], ps = arr(m.paso ?? 1)[i] ?? arr(m.paso ?? 1)[0], v = sol[k];
      assert.ok(v >= mn - 1e-9 && v <= mx + 1e-9, `${id}: ${k} = ${v} fuera de ${mn}…${mx}`);
      assert.ok(Math.abs((v - mn) / ps - Math.round((v - mn) / ps)) < 1e-6, `${id}: ${k} = ${v} no cae en la rejilla (paso ${ps})`);
    });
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
    m.forEach((x, i) => { for (const y of new Set(G.fichas(p))) if (y !== x) { const s = { q: m.map((z, j) => [j === i ? y : z]) }; assert.equal(G.grade(s, p).ok, false, id); const a = G.aviso(s, p); assert.ok(a.length > 8 && !malo(a), `${id}: aviso de «${y}»`); } });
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

test('los juegos propios no usan lienzo ni colores fijos', () => {
  for (const f of fs.readdirSync(path.join(ROOT, 'js/games')).filter(f => /^ari-escena-[a-z]+\.js$/.test(f))) {
    const t = read(`js/games/${f}`);
    assert.ok(!/createCanvas|mountSketch|p\.fill|#[0-9a-fA-F]{6}\b/.test(t), `${f}: lienzo o colores propios`);
    assert.ok(html.includes(`src="js/games/${f}"`), `${f} sin registrar`);
  }
});
