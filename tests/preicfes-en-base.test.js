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
const ESPAÑOL = /[áéíóúñ¿¡]|\b(el|la|los|las|que|de|una?|con|por|para|no|se|es|su|qué|mira|busca|y|del|al|encima|debajo|puedes|debes|muchos|permite|turno)\b/i;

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

test('los textos de la base son cortos y los primeros ejercicios muestran solo una parte', () => {
  for (const l of U.lessons) {
    const d = l.ex[0].params.doc, n = d.paras.join(' ').split(/\s+/).filter(Boolean).length;
    assert.ok(n >= 180 && n <= 240, `${l.id}: ${n} palabras`);
  }
});

test('los «Tu turno» se hacen sobre la escena; los dibujados se pueden cumplir y no nacen cumplidos', () => {
  for (const id of IDS) {
    const L = EXPLORA[id], ex = L.caps.length - 2;
    for (const p of L.pasos) if (p.tipo !== 'muestra' && p.cap !== ex) assert.ok(!(p.letras || []).length, `${id}: «${p.texto}» trae opciones con letras`);
    for (const p of L.pasos) if (p.modo === 'margen') {
      assert.equal(new Set(p.meta).size, p.meta.length, `${id}: «${p.texto}» repite una nota`);
      assert.ok(p.meta.some((m, i) => m !== i), `${id}: «${p.texto}» se resuelve en orden`);
    }
    for (const p of L.pasos.filter(q => q.tipo === 'dibujo')) {
      assert.equal(XP.dibujo.ok(XP.dibujo.ini(p), p), false, `${id}: «${p.texto}» nace cumplido`);
      assert.equal(XP.dibujo.ok(XP.dibujo.sol(p), p), true, `${id}: «${p.texto}» no se puede cumplir`);
    }
  }
  const claves = IDS.map(id => { const L = EXPLORA[id]; return String(L.pasos.find(p => p.cap === L.caps.length - 2 && p.tipo !== 'muestra').meta); });
  assert.equal(new Set(claves).size, 4, claves.join());
});

test('cada lección trabaja su propio texto con ocho juegos y un cierre distinto', () => {
  const pide = { 'icf-en-base-1': ['llena-hueco', 'tira-referente', 'cambia-tipo'], 'icf-en-base-2': ['numero-ingles', 'reloj-ingles', 'llena-hueco'],
    'icf-en-base-3': ['pon-gato', 'llena-hueco', 'genero-o-cita'], 'icf-en-base-4': ['portadas', 'llena-hueco', 'pinta-tipos'] };
  assert.equal(new Set(U.lessons.map(l => l.ex[0].params.doc?.id || l.ex[1].params.doc.id)).size, 4);
  for (const l of U.lessons) {
    const g = todo(l).map(e => e.game);
    assert.equal(new Set(g).size, 8, l.id);
    for (const x of pide[l.id]) assert.ok(g.includes(x), `${l.id}: falta ${x}`);
  }
  assert.equal(new Set(U.lessons.map(l => l.ex.at(-1).game)).size, 4);
});

const FIGURAS = ['numero-ingles', 'reloj-ingles', 'pon-gato'];
test('juegos nuevos: puros, con guía y una sola respuesta, sin dar la respuesta en la escena', () => {
  for (const n of [...FIGURAS, 'llena-hueco']) {
    const lista = usos().filter(x => x.game === n);
    assert.ok(lista.length, `${n} sin usar`);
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

test('la evaluación usa otro texto, con tres preguntas A–D por lección y las letras repartidas', () => {
  const textos = U.lessons.map(l => l.ex.find(e => e.params.doc).params.doc.id), ev = U.exam.items;
  assert.equal(ev.length, 12);
  assert.ok(ev.every(it => it.ex.game === 'pregunta-examen' && !textos.includes(it.ex.params.doc.id)));
  for (const id of IDS) assert.equal(ev.filter(it => it.lesson === id).length, 3, id);
  for (let k = 0; k < 4; k++) assert.equal(ev.filter(it => it.ex.params.answer === k).length, 3, 'ABCD'[k]);
});

test('el gimnasio tiene un reto de Fuerza y uno de Élite', () => {
  assert.equal(retos().map(r => r.level).sort().join(), '2,3');
});
