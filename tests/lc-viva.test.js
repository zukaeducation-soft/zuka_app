// Lectura Crítica del Preicfes con su forma por lección (spec 2026-12-05-lectura-creativa): cada lección presenta su texto en una
// forma de la vida real que no se repite, entrena la lectura a su ritmo (lc-ritmo), usa 7 juegos distintos (máximo dos de los
// viejos de lectura-escena) y tiene cómics donde toca; la evaluación y el gimnasio pasan a los juegos lc-.
// Uno solo: LC=bases node --test tests/lc-viva.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const all = require('./load').enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...all, ...exp]);
const GAMES = get(ctx, 'GAMES'), LC = get(ctx, 'LC'), EXPLORA = get(ctx, 'EXPLORA'), GYM = get(ctx, 'GYM_RETOS');
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes');
const SOLO = process.env.LC ? `icf-lc-${process.env.LC}` : 'icf-lc-';
const unidades = C.units.filter(u => u.block === 'lectura');
const lecciones = unidades.flatMap(u => u.lessons.map(l => ({ ...l, world: u.world })));
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];
const esLc = g => /^lc-/.test(g);
// Una lección está rehecha cuando declara su forma.
const REHECHAS = lecciones.filter(l => l.id.startsWith(SOLO) && l.forma);
const FORMAS = {
  'icf-lc-bases-1': 'revista', 'icf-lc-bases-2': 'divulgacion', 'icf-lc-bases-3': 'receta', 'icf-lc-bases-4': 'reportaje',
  'icf-lc-literal-1': 'periodico', 'icf-lc-literal-2': 'correo', 'icf-lc-estructura-1': 'blog', 'icf-lc-estructura-2': 'folleto',
  'icf-lc-estructura-3': 'entrevista', 'icf-lc-inferir-1': 'comic-misterio', 'icf-lc-inferir-2': 'afiche', 'icf-lc-inferir-3': 'foro',
  'icf-lc-discontinuo-1': 'infografia', 'icf-lc-discontinuo-2': 'comic', 'icf-lc-discontinuo-3': 'web', 'icf-lc-literario-1': 'cuento',
  'icf-lc-literario-2': 'fabula', 'icf-lc-literario-3': 'poema', 'icf-lc-argumento-1': 'columna', 'icf-lc-argumento-2': 'debate',
  'icf-lc-evalua-1': 'discurso', 'icf-lc-evalua-2': 'chat', 'icf-lc-evalua-3': 'leyenda', 'icf-lc-filosofico-1': 'dialogo',
  'icf-lc-filosofico-2': 'podcast', 'icf-lc-comparar-1': 'resenas', 'icf-lc-comparar-2': 'carta-editor',
};
const formaDe = e => e.params && e.params.doc && e.params.doc.forma;

test('cada lección rehecha tiene su forma, la de la tabla, y su texto se pinta en ella', () => {
  assert.ok(REHECHAS.length > 0, 'ninguna lección rehecha todavía');
  for (const l of REHECHAS) {
    assert.equal(l.forma, FORMAS[l.id], `${l.id}: forma`);
    assert.ok(LC.FORMAS.includes(l.forma), `${l.id}: LC no sabe pintar «${l.forma}»`);
    assert.ok(l.ex.filter(e => formaDe(e) === l.forma).length >= 3, `${l.id}: al menos tres ejercicios sobre su texto en su forma`);
  }
});

test('siete juegos distintos en la lección, con «Lee a tu ritmo» y máximo dos de los viejos', () => {
  for (const l of REHECHAS) {
    const g = l.ex.map(e => e.game);
    assert.equal(new Set(g).size, g.length, `${l.id}: juegos repetidos (${g.join(', ')})`);
    assert.ok(g.length >= 7, `${l.id}: ${g.length} ejercicios`);
    assert.ok(g.includes('lc-ritmo'), `${l.id}: lc-ritmo`);
    assert.ok(g.filter(x => !esLc(x)).length <= 2, `${l.id}: más de dos juegos viejos (${g.filter(x => !esLc(x)).join(', ')})`);
  }
});

test('las historietas: cómic en las dos lecciones de cómic y en al menos otras dos', { skip: SOLO !== 'icf-lc-' }, () => {
  const con = REHECHAS.filter(l => todo(l).some(e => e.game === 'lc-vineta')).map(l => l.id);
  ['icf-lc-inferir-1', 'icf-lc-discontinuo-2'].forEach(id => assert.ok(con.includes(id), `${id}: sin cómic`));
  assert.ok(con.length >= 4, `cómics en ${con.length} lecciones`);
});

const revisa = (e, id) => {
  const g = GAMES[e.game];
  assert.ok(g, `${id}: no existe el juego`);
  assert.equal(g.grade(g.solve(e.params), e.params).ok, true, `${id}: la solución gana`);
  assert.ok(e.hint && e.hint.length >= 20 && e.explain && e.explain.length >= 20 && e.q && e.q.length >= 8, `${id}: enunciado, pista y explicación`);
  if (esLc(e.game) && LC.respuesta) {
    const r = String(LC.respuesta(e.game, e.params) || '').toLowerCase().trim();
    assert.ok(r.length < 6 || !e.hint.toLowerCase().includes(r), `${id}: la pista trae la respuesta`);
  }
};

test('cada ejercicio se puede resolver y su pista no regala la respuesta', () => {
  for (const l of REHECHAS) for (const e of todo(l)) revisa(e, `${l.id} · ${e.game}`);
});

test('la explicación pone los ejercicios entre sus capítulos', () => {
  for (const l of REHECHAS) {
    const def = EXPLORA[l.id];
    if (!def || !def.practica) continue;
    const nombres = Object.values(def.practica).flat(), cuenta = {};
    l.ex.forEach(e => { cuenta[e.game] = (cuenta[e.game] || 0) + 1; });
    nombres.forEach(n => { assert.ok(cuenta[n] > 0, `${l.id}: practica pide «${n}» de más`); cuenta[n]--; });
  }
});

test('la evaluación: por lección una pregunta A–D y dos ejercicios lc- nuevos, sin «a tu ritmo»', () => {
  for (const u of unidades.filter(u => u.lessons.some(l => REHECHAS.some(r => r.id === l.id)))) {
    for (const l of u.lessons) {
      const its = u.exam.items.filter(it => it.lesson === l.id), id = `exam ${l.id}`;
      assert.ok(its.some(it => it.ex.game === 'pregunta-examen'), `${id}: pregunta A–D`);
      const lc = its.filter(it => esLc(it.ex.game));
      assert.ok(lc.length >= 2, `${id}: ${lc.length} ejercicios lc-`);
      lc.forEach(it => { assert.notEqual(it.ex.game, 'lc-ritmo', id); assert.ok(it.review && it.review.length >= 15, `${id}: repaso`); revisa(it.ex, `${id} · ${it.ex.game}`); });
    }
  }
});

test('el gimnasio de cada mundo: pasos lc- sobre un mismo texto', () => {
  for (const u of unidades.filter(u => u.lessons.some(l => REHECHAS.some(r => r.id === l.id)))) {
    const ids = u.lessons.map(l => l.id), retos = GYM.filter(r => r.after.some(a => ids.includes(a)));
    assert.ok(retos.length >= 2, `${u.world}: retos`);
    for (const r of retos) {
      assert.ok(r.steps.length >= 3, `${r.id}: pasos`);
      for (const s of r.steps) {
        assert.ok(esLc(s.ex.game), `${r.id} · ${s.title}: ${s.ex.game}`);
        assert.ok(s.hints.length >= 2 && s.coach && s.note, `${r.id} · ${s.title}: pistas, guía y nota`);
        revisa(s.ex, `${r.id} · ${s.title}`);
      }
    }
  }
});

test('las 27 formas no se repiten y todas las lecciones de Lectura están rehechas', { skip: SOLO !== 'icf-lc-' }, () => {
  assert.equal(new Set(Object.values(FORMAS)).size, Object.keys(FORMAS).length);
  assert.equal(REHECHAS.map(l => l.id).join(), lecciones.map(l => l.id).join());
});
