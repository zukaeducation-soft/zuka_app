// Sociales del Preicfes con mapas reales, líneas de tiempo y escenas (spec 2026-12-06-sociales-mapas): cada lección rehecha usa 7
// juegos distintos (máximo dos de los viejos), las de territorio e historia trabajan sobre un mapa real o una línea de tiempo, y la
// evaluación y el gimnasio pasan a los juegos sc-. Uno solo: SC=bases node --test tests/sc-viva.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const all = require('./load').enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...all, ...exp]);
const GAMES = get(ctx, 'GAMES'), EXPLORA = get(ctx, 'EXPLORA'), GYM = get(ctx, 'GYM_RETOS');
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes');
const SOLO = process.env.SC ? `icf-sc-${process.env.SC}` : 'icf-sc-';
const unidades = C.units.filter(u => u.block === 'sociales');
const lecciones = unidades.flatMap(u => u.lessons.map(l => ({ ...l, world: u.world })));
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];
const esSc = g => /^sc-/.test(g);
// Una lección está rehecha cuando la mayoría de sus juegos son sc-.
const REHECHAS = lecciones.filter(l => l.id.startsWith(SOLO) && l.ex.filter(e => esSc(e.game)).length >= 5);
const MAPA = ['sc-ubica', 'sc-pinta', 'sc-ruta', 'sc-tematico', 'sc-linea'];
const CON_MAPA = /icf-sc-(bases-[12]|geografia-|historia-|mundo-)/;
const respuesta = e => { const g = GAMES[e.game]; return g && g.respuesta ? String(g.respuesta(e.params) || '') : ''; };

test('cada lección rehecha: siete juegos distintos, máximo dos de los viejos', () => {
  assert.ok(REHECHAS.length > 0, 'ninguna lección rehecha todavía');
  for (const l of REHECHAS) {
    const g = l.ex.map(e => e.game);
    assert.equal(new Set(g).size, g.length, `${l.id}: juegos repetidos (${g.join(', ')})`);
    assert.ok(g.length >= 7, `${l.id}: ${g.length} ejercicios`);
    assert.ok(g.filter(x => !esSc(x)).length <= 2, `${l.id}: más de dos juegos viejos (${g.filter(x => !esSc(x)).join(', ')})`);
  }
});

test('las lecciones de territorio e historia trabajan sobre el mapa real o la línea de tiempo', () => {
  for (const l of REHECHAS.filter(l => CON_MAPA.test(l.id))) {
    const n = l.ex.filter(e => MAPA.includes(e.game)).length;
    assert.ok(n >= 2, `${l.id}: ${n} ejercicios de mapa o línea de tiempo`);
  }
});

test('en el componente se usan casi todos los juegos de los dos kits', { skip: SOLO !== 'icf-sc-' }, () => {
  const usados = new Set(REHECHAS.flatMap(l => l.ex.map(e => e.game)).filter(esSc));
  const kit = Object.keys(GAMES).filter(esSc);
  assert.ok(usados.size >= kit.length - 1, `sin usar: ${kit.filter(g => !usados.has(g)).join(', ')}`);
});

const revisa = (e, id) => {
  const g = GAMES[e.game];
  assert.ok(g, `${id}: no existe el juego`);
  assert.equal(g.grade(g.solve(e.params), e.params).ok, true, `${id}: la solución gana`);
  assert.ok(e.hint && e.hint.length >= 20 && e.explain && e.explain.length >= 20 && e.q && e.q.length >= 8, `${id}: enunciado, pista y explicación`);
  const r = respuesta(e).toLowerCase().trim();
  assert.ok(r.length < 6 || !e.hint.toLowerCase().includes(r), `${id}: la pista trae la respuesta`);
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

test('las explicaciones de historia y de mapas cuentan sobre el mapa real (paso territorio)', () => {
  for (const l of REHECHAS.filter(l => /icf-sc-(bases-2|geografia-1|historia-|mundo-)/.test(l.id))) {
    const def = EXPLORA[l.id];
    assert.ok(def, `${l.id}: sin explicación`);
    assert.ok(def.pasos.some(p => p.tipo === 'territorio'), `${l.id}: sin paso territorio`);
  }
});

test('la evaluación: por lección una pregunta A–D y dos ejercicios sc- nuevos', () => {
  for (const u of unidades.filter(u => u.lessons.some(l => REHECHAS.some(r => r.id === l.id)))) {
    for (const l of u.lessons) {
      const its = u.exam.items.filter(it => it.lesson === l.id), id = `exam ${l.id}`;
      assert.ok(its.some(it => it.ex.game === 'pregunta-examen'), `${id}: pregunta A–D`);
      const sc = its.filter(it => esSc(it.ex.game));
      assert.ok(sc.length >= 2, `${id}: ${sc.length} ejercicios sc-`);
      sc.forEach(it => { assert.ok(it.review && it.review.length >= 15, `${id}: repaso`); revisa(it.ex, `${id} · ${it.ex.game}`); });
      const enLeccion = new Set(l.ex.map(e => JSON.stringify(e.params)));
      sc.forEach(it => assert.ok(!enLeccion.has(JSON.stringify(it.ex.params)), `${id}: repite un ejercicio de la lección`));
    }
  }
});

test('el gimnasio de cada mundo: pasos sc- sobre una misma situación', () => {
  for (const u of unidades.filter(u => u.lessons.some(l => REHECHAS.some(r => r.id === l.id)))) {
    const ids = u.lessons.map(l => l.id), retos = GYM.filter(r => r.after.some(a => ids.includes(a)));
    assert.ok(retos.length >= 2, `${u.world}: retos`);
    for (const r of retos) {
      assert.ok(r.steps.length >= 3, `${r.id}: pasos`);
      for (const s of r.steps) {
        assert.ok(esSc(s.ex.game), `${r.id} · ${s.title}: ${s.ex.game}`);
        assert.ok(s.hints.length >= 2 && s.coach && s.note, `${r.id} · ${s.title}: pistas, guía y nota`);
        revisa(s.ex, `${r.id} · ${s.title}`);
      }
    }
  }
});

test('todas las lecciones de Sociales están rehechas', { skip: SOLO !== 'icf-sc-' }, () => {
  assert.equal(REHECHAS.map(l => l.id).join(), lecciones.map(l => l.id).join());
});
