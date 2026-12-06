// Inglés del Preicfes como una app de idiomas (spec 2026-12-05-ingles-idiomas): cada lección rehecha tiene doce ejercicios
// cortos de idioma en la lección, dos en el gimnasio y la pregunta A–D en la práctica; repite su vocabulario y cada
// ejercicio se puede resolver. Una lección está «rehecha» cuando todos sus ejercicios son en-… (o la A–D).
// Uno solo: EN=base node --test tests/en-idioma.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const html = read('index.html');
const all = require('./load').enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...all, ...exp]);
const GAMES = get(ctx, 'GAMES'), EN = get(ctx, 'EN'), T = get(ctx, 'PI_TEMARIO'), EXPLORA = get(ctx, 'EXPLORA'), NOMBRES = get(ctx, 'ENI_NOMBRES');
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes');
const SOLO = process.env.EN ? `icf-en-${process.env.EN}-` : 'icf-en-';
const EXAMEN = ['icf-en-avisos', 'icf-en-gramatica', 'icf-en-dialogos', 'icf-en-corto', 'icf-en-vocabulario', 'icf-en-largo', 'icf-en-inferencia'];
const lecciones = C.units.filter(u => u.block === 'ingles').flatMap(u => u.lessons.map(l => ({ ...l, world: u.world })));
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];
const esIdioma = l => todo(l).every(e => /^en-/.test(e.game) || e.game === 'opcion-examen');
const REHECHAS = lecciones.filter(l => l.id.startsWith(SOLO) && esIdioma(l));
const texto = e => JSON.stringify(e.params).toLowerCase();

test('cada lección rehecha: doce ejercicios cortos en la lección, dos en el gimnasio y la A–D en la práctica', () => {
  assert.ok(REHECHAS.length > 0, 'ninguna lección rehecha todavía');
  for (const l of REHECHAS) {
    assert.equal(l.ex.length, 12, `${l.id}: ${l.ex.length} en la lección`);
    assert.equal(l.gym.length, 2, `${l.id}: gimnasio`);
    assert.equal(l.simu.map(e => e.game).join(), 'opcion-examen', `${l.id}: práctica`);
  }
});

test('el reparto: traducir, escuchar, parejas, dibujos, huecos, diálogo, lectura y habla', () => {
  for (const l of REHECHAS) {
    const ex = l.ex, de = g => ex.filter(e => e.game === g), modo = m => de('en-arma').filter(e => (e.params.modo || 'es-en') === m).length;
    const examen = EXAMEN.includes(l.world);
    assert.ok(modo('es-en') >= (examen ? 1 : 2), `${l.id}: traducir al inglés`);
    assert.ok(modo('en-es') >= 1, `${l.id}: traducir al español`);
    assert.ok(modo('escucha') >= (examen ? 1 : 2), `${l.id}: escuchar y armar`);
    assert.ok(de('en-parejas').length >= 1, `${l.id}: parejas`);
    assert.ok(de('en-imagen').length + de('en-parejas').filter(e => e.params.pares.some(p => String(p[1]).startsWith('dib:'))).length >= (examen ? 0 : 1), `${l.id}: vocabulario con dibujos`);
    assert.ok(de('en-hueco').length >= 2, `${l.id}: huecos`);
    assert.ok(de('en-dialogo').length >= 1, `${l.id}: diálogo`);
    assert.ok(de('en-lee').length >= 1, `${l.id}: lectura`);
    assert.equal(de('en-habla').length, 1, `${l.id}: una frase para decir en voz alta`);
    if (examen) assert.ok(de('en-lee').length + de('en-hueco').length + de('en-dialogo').length >= 5, `${l.id}: en un mundo de examen pesan lectura, huecos y diálogos`);
  }
});

test('el vocabulario de la lección se repite en varios ejercicios', () => {
  for (const l of REHECHAS) {
    assert.ok(Array.isArray(l.palabras) && l.palabras.length >= 6 && l.palabras.length <= 14, `${l.id}: palabras nuevas (6 a 14)`);
    for (const w of l.palabras) {
      const n = todo(l).filter(e => new RegExp(`\\b${w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(texto(e))).length;
      assert.ok(n >= 3, `${l.id}: «${w}» sale en ${n} ejercicios (mínimo 3)`);
    }
  }
});

test('cada ejercicio se puede resolver, una sola respuesta, y la pista no la regala', () => {
  for (const l of REHECHAS) for (const e of todo(l)) {
    const g = GAMES[e.game], p = e.params, id = `${l.id} · ${e.game}`;
    assert.ok(g, id);
    assert.equal(g.grade(g.solve(p), p).ok, true, `${id}: la solución gana`);
    assert.ok(e.hint && e.hint.length >= 20, `${id}: pista`);
    assert.ok(e.explain && e.explain.length >= 20, `${id}: explicación`);
    assert.ok(e.q && e.q.length >= 8, `${id}: enunciado`);
    if (e.game === 'en-arma') {
      const f = EN.fichas(p.frase), extra = (p.extra || []).map(EN.norm);
      assert.ok(extra.length >= 2 && extra.length <= 5, `${id}: de 2 a 5 fichas que sobran`);
      extra.forEach(x => assert.ok(!f.includes(x), `${id}: «${x}» sobra y también va en la frase`));
      assert.ok(f.length >= 2 && f.length <= 12, `${id}: frase de 2 a 12 palabras`);
      if ((p.modo || 'es-en') !== 'escucha') assert.ok(p.dice, `${id}: lo que se traduce`);
      assert.ok(!e.hint.toLowerCase().includes(EN.norm(p.frase)), `${id}: la pista trae la frase`);
      for (const o of p.otras || []) assert.ok(EN.fichas(o).every(w => f.includes(w) || extra.includes(w)), `${id}: la otra respuesta «${o}» no se puede armar con las fichas`);
    }
    if (e.game === 'en-hueco') {
      const h = EN.huecos(p);
      (p.extra || []).forEach(x => assert.ok(!h.includes(x), `${id}: «${x}» sobra y también va en un hueco`));
      assert.ok((p.extra || []).length >= 2, `${id}: fichas que sobran`);
    }
    if (['en-imagen', 'en-dialogo', 'en-lee'].includes(e.game)) {
      assert.ok(p.opciones.length >= 3 && p.opciones.length <= 4 && new Set(p.opciones).size === p.opciones.length, `${id}: de 3 a 4 opciones distintas`);
      assert.ok(Number.isInteger(p.answer) && p.answer >= 0 && p.answer < p.opciones.length, `${id}: respuesta`);
      const r = String(p.nombres?.[p.answer] ?? p.opciones[p.answer]).toLowerCase();
      assert.ok(r.length < 4 || !e.hint.toLowerCase().includes(r), `${id}: la pista trae la respuesta`);
    }
    if (e.game === 'en-imagen') p.opciones.forEach(o => assert.ok(NOMBRES.includes(o), `${id}: no hay dibujo «${o}»`));
    if (e.game === 'en-parejas') {
      assert.ok(p.pares.length >= 4 && p.pares.length <= 6, `${id}: de 4 a 6 parejas`);
      p.pares.forEach(([, b]) => String(b).startsWith('dib:') && assert.ok(NOMBRES.includes(String(b).slice(4)), `${id}: no hay dibujo «${b}»`));
      assert.equal(new Set(p.pares.map(x => x[0])).size, p.pares.length, `${id}: palabras repetidas`);
    }
    if (e.game === 'en-lee') assert.ok(p.texto && p.texto.t && p.q, `${id}: texto y pregunta`);
    if (e.game === 'en-habla') assert.ok(EN.fichas(p.frase).length >= 3 && EN.fichas(p.frase).length <= 10 && p.es, `${id}: frase de 3 a 10 palabras y su traducción`);
    if (p.porque) Object.values(p.porque).forEach(t => assert.ok(!String(t).toLowerCase().includes(String(p.opciones[p.answer]).toLowerCase()), `${id}: un porqué trae la respuesta`));
  }
});

test('la explicación pone los ejercicios entre sus capítulos', () => {
  for (const l of REHECHAS) {
    const def = EXPLORA[l.id];
    assert.ok(def && def.practica, `${l.id}: practica`);
    const nombres = Object.values(def.practica).flat(), cuenta = {};
    l.ex.forEach(e => { cuenta[e.game] = (cuenta[e.game] || 0) + 1; });
    nombres.forEach(n => { assert.ok(cuenta[n] > 0, `${l.id}: practica pide «${n}» de más`); cuenta[n]--; });
    assert.ok(nombres.length >= 8, `${l.id}: ${nombres.length} ejercicios repartidos entre los capítulos (mínimo 8)`);
  }
});

// ── Evaluaciones y gimnasio con los juegos de idioma (segunda entrega, 2026-12-05) ───────────────────────────────────────
// Por lección, la evaluación trae dos ejercicios de idioma nuevos y una pregunta A–D sobre el texto del mundo (la forma del
// examen real). Sin parejas ni voz en la evaluación: las parejas avisan en vivo y el micrófono no es justo en una prueba.
const GYM = get(ctx, 'GYM_RETOS');
const unidades = C.units.filter(u => u.block === 'ingles' && u.lessons.some(l => l.id.startsWith(SOLO)));
const EN_EXAMEN = ['en-arma', 'en-hueco', 'en-dialogo', 'en-lee', 'en-imagen'];
// Lo que se responde en un ejercicio: si una frase o un texto de la lección vuelve igual en la evaluación o el gimnasio, se repite.
const huella = e => {
  const p = e.params || {};
  return [p.frase, p.texto && p.texto.t, p.lines && p.lines.join(' '), p.turnos && p.turnos.map(t => t[1]).join(' ')].filter(Boolean).map(s => EN.norm(s));
};
const revisa = (e, id) => {
  const g = GAMES[e.game], p = e.params;
  assert.ok(g, id);
  assert.equal(g.grade(g.solve(p), p).ok, true, `${id}: la solución gana`);
  assert.ok(e.hint && e.hint.length >= 20 && e.explain && e.explain.length >= 20, `${id}: pista y explicación`);
  if (e.game === 'en-arma') {
    const f = EN.fichas(p.frase), extra = (p.extra || []).map(EN.norm);
    assert.ok(extra.length >= 2 && extra.length <= 5 && extra.every(x => !f.includes(x)), `${id}: fichas que sobran`);
    for (const o of p.otras || []) assert.ok(EN.fichas(o).every(w => f.includes(w) || extra.includes(w)), `${id}: «${o}» no se arma`);
    assert.ok(!e.hint.toLowerCase().includes(EN.norm(p.frase)), `${id}: la pista trae la frase`);
  }
  if (e.game === 'en-hueco') (p.extra || []).forEach(x => assert.ok(!EN.huecos(p).includes(x), `${id}: «${x}» sobra y va en un hueco`));
  if (['en-imagen', 'en-dialogo', 'en-lee'].includes(e.game)) {
    assert.ok(p.opciones.length >= 3 && p.opciones.length <= 4 && new Set(p.opciones).size === p.opciones.length, `${id}: opciones`);
    const r = String(p.nombres?.[p.answer] ?? p.opciones[p.answer]).toLowerCase();
    assert.ok(r.length < 4 || !e.hint.toLowerCase().includes(r), `${id}: la pista trae la respuesta`);
  }
  if (e.game === 'en-imagen') p.opciones.forEach(o => assert.ok(NOMBRES.includes(o), `${id}: no hay dibujo «${o}»`));
  if (e.game === 'en-parejas') p.pares.forEach(([, b]) => String(b).startsWith('dib:') && assert.ok(NOMBRES.includes(String(b).slice(4)), `${id}: no hay dibujo «${b}»`));
};

test('la evaluación de cada mundo: por lección, dos ejercicios de idioma nuevos y una pregunta del examen sobre el texto', () => {
  for (const u of unidades) {
    const vistos = new Set(u.lessons.flatMap(l => todo(l).flatMap(huella)));
    for (const l of u.lessons) {
      const its = u.exam.items.filter(it => it.lesson === l.id), id = `exam ${l.id}`;
      const en = its.filter(it => /^en-/.test(it.ex.game));
      assert.ok(en.length >= 2, `${id}: ${en.length} ejercicios de idioma (mínimo 2)`);
      assert.ok(its.some(it => it.ex.game === 'pregunta-examen'), `${id}: una pregunta A–D sobre el texto del mundo`);
      for (const it of en) {
        assert.ok(EN_EXAMEN.includes(it.ex.game), `${id}: ${it.ex.game} no va en una evaluación`);
        assert.ok(it.review && it.review.length >= 15, `${id}: nota de repaso`);
        revisa(it.ex, `${id} · ${it.ex.game}`);
        huella(it.ex).forEach(h => assert.ok(!vistos.has(h), `${id}: «${h.slice(0, 50)}» ya sale en la lección`));
      }
    }
    assert.ok(new Set(u.exam.items.filter(it => /^en-/.test(it.ex.game)).map(it => it.ex.game)).size >= 3, `${u.world}: la evaluación mezcla al menos tres tipos`);
  }
});

test('el gimnasio de cada mundo: un reto de Fuerza y uno de Élite, con pasos de idioma y textos nuevos', () => {
  for (const u of unidades) {
    const ids = u.lessons.map(l => l.id);
    const retos = GYM.filter(r => r.after.some(a => ids.includes(a)));
    assert.deepEqual(retos.map(r => r.level).sort().join(), '2,3', `${u.world}: niveles`);
    const vistos = new Set(u.lessons.flatMap(l => todo(l).flatMap(huella)));
    for (const r of retos) {
      assert.ok(r.steps.length >= 3, `${r.id}: ${r.steps.length} pasos (mínimo 3)`);
      assert.ok(r.problem.length >= 40 && r.answer && r.wrap, `${r.id}: problema, respuesta y cierre`);
      for (const s of r.steps) {
        const id = `${r.id} · ${s.title}`;
        assert.ok(/^en-/.test(s.ex.game) && s.ex.game !== 'en-habla', `${id}: ${s.ex.game}`);
        assert.ok(s.hints.length >= 2 && s.coach && s.note, `${id}: dos pistas, guía y nota`);
        revisa(s.ex, id);
        huella(s.ex).forEach(h => assert.ok(!vistos.has(h), `${id}: «${h.slice(0, 50)}» ya sale en la lección`));
      }
    }
  }
});

test('los 22 retos de Inglés conservan su id', { skip: SOLO !== 'icf-en-' }, () => {
  const ids = ['notice-1', 'notice-2', 'chat-1', 'chat-2', 'gram-1', 'gram-2', 'corto-1', 'corto-2', 'largo-1', 'largo-2', 'vocab-1', 'vocab-2', 'infer-1', 'infer-2',
    'modales-1', 'modales-2', 'palabras-1', 'palabras-2', 'primeros-1', 'primeros-2', 'verbos-1', 'verbos-2'];
  ids.forEach(i => assert.equal(GYM.filter(r => r.id === `gym-i-${i}`).length, 1, i));
});

test('todas las lecciones de Inglés están rehechas', { skip: SOLO !== 'icf-en-' }, () => {
  assert.equal(REHECHAS.map(l => l.id).join(), lecciones.map(l => l.id).join());
});
