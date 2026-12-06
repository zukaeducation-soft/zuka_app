// Preicfes · Inglés · mundo base «Primeros Pasos» (spec 2026-11-30-preicfes-en-base): primero de la ruta del componente, para
// quien casi no sabe inglés. To be y pronombres, números, hora y días, el mundo cercano y las órdenes; instrucciones, pistas y
// explicaciones en español, textos en inglés muy sencillo.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const all = require('./load').enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...all, ...exp]);
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes'), EXPLORA = get(ctx, 'EXPLORA'), GAMES = get(ctx, 'GAMES'), GUIDES = get(ctx, 'GUIDES'), XP = get(ctx, 'XP'), XPK = get(ctx, 'XPK');
const U = C.units.find(u => u.world === 'icf-en-base');
const IDS = [1, 2, 3, 4].map(n => `icf-en-base-${n}`);
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];
const retos = () => get(ctx, 'GYM_RETOS').filter(r => /^gym-i-primeros/.test(r.id));
const usos = () => [...U.lessons.flatMap(todo), ...retos().flatMap(r => r.steps.map(s => s.ex))];
// Palabras que solo salen si una pista o un aviso quedó en inglés.
const ESPAÑOL = /[áéíóúñ¿¡]|\b(el|la|los|las|que|de|una?|con|por|para|no|se|es|su|qué|mira|busca|y|del|al|encima|debajo|puedes|debes|muchos|permite|turno|traduce|esta|frase|dilo|en)\b/i;

test('el mundo base abre Inglés, con sus cuatro lecciones del temario y su lámina', () => {
  assert.ok(U, 'falta el mundo');
  assert.equal(C.units.find(u => u.block === 'ingles'), U, 'va primero en Inglés');
  assert.equal(U.title, 'Primeros Pasos');
  assert.equal(U.lessons.map(l => l.id).join(), IDS.join());
  assert.ok(!C.soon.some(s => s.world === 'icf-en-base'));
  assert.ok(get(ctx, 'WORLDS')['icf-en-base'].art.includes('data-style="neon"'));
});

test('la ruta sigue: la base empieza desde cero y las palabras de todos los días recuerdan las órdenes', () => {
  assert.equal(EXPLORA['icf-en-base-1'].amplia.conecta, null);
  IDS.slice(1).forEach((id, i) => assert.equal(EXPLORA[id].amplia.conecta, IDS[i], id));
  assert.equal(EXPLORA['icf-en-palabras-1'].amplia.conecta, 'icf-en-base-4');
});

test('instrucciones, pistas, explicaciones y avisos van en español', () => {
  for (const e of usos()) {
    for (const t of [e.q, e.hint, e.explain, e.params.bien, ...(e.params.mira ? Object.values(e.params.mira) : [])].filter(Boolean)) assert.ok(ESPAÑOL.test(t), `${e.game}: «${t}»`);
  }
  for (const id of IDS) for (const p of EXPLORA[id].pasos) for (const t of [p.texto, p.idea, p.pista, ...(p.momentos || []).map(m => m.dice)].filter(Boolean)) assert.ok(ESPAÑOL.test(t), `${id}: «${t}»`);
});

// Desde el 2026-12-05 (spec 2026-12-05-ingles-idiomas) las lecciones son ejercicios cortos de idioma: lo de cada lección lo
// revisa tests/en-idioma.test.js; aquí queda lo propio de la base.
test('la base lee avisos y mensajes cortos, y cada lección tiene su situación', () => {
  const textos = U.lessons.map(l => todo(l).filter(e => e.game === 'en-lee').map(e => e.params.texto.t));
  for (const [i, l] of U.lessons.entries()) {
    assert.ok(todo(l).every(e => /^en-/.test(e.game) || e.game === 'opcion-examen'), `${l.id}: quedan juegos de lectura`);
    assert.ok(textos[i].length >= 1, `${l.id}: sin lectura`);
    for (const t of textos[i]) { const n = t.split(/\s+/).length; assert.ok(n >= 20 && n <= 130, `${l.id}: lectura de ${n} palabras`); }
  }
  assert.equal(new Set(textos.flat()).size, textos.flat().length, 'una lectura repetida entre lecciones');
});

const FIGURAS = ['numero-ingles', 'reloj-ingles', 'pon-gato'];
test('juegos nuevos: puros, con guía y una sola respuesta, sin dar la respuesta en la escena', () => {
  for (const n of [...FIGURAS, 'llena-hueco']) {
    const lista = usos().filter(x => x.game === n);   // los que siguen en el gimnasio
    for (const e of lista) {
      const g = GAMES[n], p = e.params, s = g.solve(p);
      assert.ok(GUIDES[n], `${n} sin guía`);
      assert.equal(g.grade(s, p).ok, true, n); assert.equal(g.grade(g.ini(p), p).ok, false, n);
      if (!FIGURAS.includes(n)) continue;
      let out = [{ ...s }];
      for (const m of g.manijas(p)) { const ks = [].concat(m.k), mn = [].concat(m.min), mx = [].concat(m.max), ps = [].concat(m.paso);
        ks.forEach((k, i) => { const nv = []; for (const o of out) for (let v = mn[i]; v <= mx[i]; v += ps[i] ?? ps[0]) nv.push({ ...o, [k]: v }); out = nv; }); }
      assert.equal(out.filter(v => g.grade(v, p).ok).length, 1, `${n}: más de una respuesta`);
      for (const v of [g.ini(p), s]) for (const f of [0, 0.5, 1]) assert.ok(!/NaN|undefined|Infinity/.test(g.dib(v, XPK, p, f)), `${n} ${f}`);
    }
  }
  const R = GAMES['reloj-ingles'], N = GAMES['numero-ingles'], G = GAMES['pon-gato'];
  const r = R.solve({ h: 3, m: 30 }); assert.equal(`${r.h},${r.m}`, '3,30');
  const n = N.solve({ n: 47 }); assert.equal(n.t * 10 + n.u, 47);
  assert.equal(G.solve({ meta: 'under' }).p, 1); assert.equal(G.solve({ meta: 'on' }).p, 0);
});

// Desde el 2026-12-05 la evaluación mezcla, por lección, una pregunta A–D sobre otro texto con ejercicios de idioma nuevos
// (los revisa tests/en-idioma.test.js); aquí: el texto es otro y las cuatro A–D no caen en la misma letra.
test('la evaluación usa otro texto: una pregunta A–D por lección, las letras repartidas, y lo demás de idioma', () => {
  const textos = U.lessons.flatMap(todo).filter(e => e.params.doc).map(e => e.params.doc.id), ev = U.exam.items;
  const ad = ev.filter(it => it.ex.game === 'pregunta-examen');
  assert.ok(ad.every(it => !textos.includes(it.ex.params.doc.id)));
  assert.ok(ev.every(it => it.ex.game === 'pregunta-examen' || /^en-/.test(it.ex.game)));
  for (const id of IDS) assert.equal(ad.filter(it => it.lesson === id).length, 1, id);
  assert.equal(new Set(ad.map(it => it.ex.params.answer)).size, 4, 'ABCD');
});

test('el gimnasio tiene un reto de Fuerza y uno de Élite', () => {
  assert.equal(retos().map(r => r.level).sort().join(), '2,3');
});
