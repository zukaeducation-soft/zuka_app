// Preicfes · Inglés · mundo base «El Verbo Paso a Paso» (spec 2026-11-30-preicfes-en-verbos): el puente entre Avisos y
// Gramática. Presente simple, presente continuo y pasado; instrucciones, pistas y explicaciones en español, textos en inglés.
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
const U = C.units.find(u => u.world === 'icf-en-verbos');
const IDS = [1, 2, 3].map(n => `icf-en-verbos-${n}`);
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];
const retos = () => get(ctx, 'GYM_RETOS').filter(r => /^gym-i-verbos/.test(r.id));
const usos = () => [...U.lessons.flatMap(todo), ...retos().flatMap(r => r.steps.map(s => s.ex))];
// Palabras que solo salen si algo quedó escrito solo en inglés.
const ESPAÑOL = /[áéíóúñ¿¡]|\b(el|la|los|las|que|de|una?|con|por|para|no|se|es|su|qué|mira|busca|y|del|al|puedes|debes|pregunta|pasado|ahora|son|revisa|lleva|va|solo|habla|esa|dice|yo|nosotros|estoy|negar|preguntar|pasa|quedan|queda|ir|comer|comprar|ver|esta|frase|traduce|escucha|completa|lee|responde|dilo|voz|toca|parejas)\b/i;

test('el mundo base va entre Everyday Words y Avisos, con sus tres lecciones del temario y su lámina', () => {
  assert.ok(U, 'falta el mundo');
  const en = C.units.filter(u => u.block === 'ingles').map(u => u.world);
  assert.equal(en.indexOf('icf-en-verbos'), en.indexOf('icf-en-palabras') + 1);
  assert.equal(en.indexOf('icf-en-modales'), en.indexOf('icf-en-verbos') + 1);
  assert.equal(en.indexOf('icf-en-avisos'), en.indexOf('icf-en-modales') + 1);
  assert.equal(en.indexOf('icf-en-gramatica'), en.indexOf('icf-en-avisos') + 1);
  assert.equal(U.title, 'El Verbo Paso a Paso');
  assert.equal(U.lessons.map(l => l.id).join(), IDS.join());
  assert.equal(C.soon.length, 0, 'ya no queda ningún mundo «En preparación»');
  assert.ok(get(ctx, 'WORLDS')['icf-en-verbos'].art.includes('data-style="neon"'));
});

test('la ruta sigue: recuerda las palabras, los avisos recuerdan los modales y Gramática los avisos', () => {
  assert.equal(EXPLORA['icf-en-verbos-1'].amplia.conecta, 'icf-en-palabras-4');
  assert.equal(EXPLORA['icf-en-avisos-1'].amplia.conecta, 'icf-en-modales-3');
  IDS.slice(1).forEach((id, i) => assert.equal(EXPLORA[id].amplia.conecta, IDS[i], id));
  assert.equal(EXPLORA['icf-en-gramatica-1'].amplia.conecta, 'icf-en-avisos-2');
  assert.equal(EXPLORA['icf-en-dialogos-1'].amplia.conecta, 'icf-en-verbos-1');
});

test('instrucciones, pistas, explicaciones y avisos van en español', () => {
  for (const e of usos()) for (const t of [e.q, e.hint, e.explain, e.params.bien, ...(e.params.mira ? Object.values(e.params.mira) : [])].filter(Boolean)) assert.ok(ESPAÑOL.test(t), `${e.game}: «${t}»`);
  for (const id of IDS) for (const p of EXPLORA[id].pasos) for (const t of [p.texto, p.idea, p.pista, ...(p.momentos || []).map(m => m.dice)].filter(Boolean)) assert.ok(ESPAÑOL.test(t), `${id}: «${t}»`);
});

test('los «Tu turno» se hacen sobre la escena; la práctica del examen usa tres letras distintas', () => {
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
  assert.equal(new Set(claves).size, 3, claves.join());
});

// Desde la spec 2026-12-05-ingles-idiomas las lecciones son de ejercicios cortos de idioma (el reparto lo revisa
// tests/en-idioma.test.js); aquí: cada lección practica su propio tiempo verbal y lee su propio texto.
test('cada lección practica su tiempo verbal con ejercicios de idioma y lee su propio texto', () => {
  const tiempo = { 'icf-en-verbos-1': /\b(does|doesn't|always|usually|never|gets|works)\b/i, 'icf-en-verbos-2': /\b(am|is|are|isn't|aren't|not) \w+ing\b/i,
    'icf-en-verbos-3': /\b(was|wasn't|were|did|didn't|visited|went|swam|ate|told)\b/i };
  const lecturas = U.lessons.map(l => l.ex.find(e => e.game === 'en-lee').params.texto.t);
  assert.equal(new Set(lecturas).size, 3);
  for (const l of U.lessons) {
    assert.ok(l.ex.every(e => e.game.startsWith('en-')), l.id);
    const armadas = l.ex.filter(e => e.game === 'en-arma' && e.params.modo !== 'en-es');
    assert.ok(armadas.filter(e => tiempo[l.id].test(e.params.frase)).length >= 3, `${l.id}: pocas frases con su tiempo verbal`);
  }
});

test('juegos nuevos: puros, con guía, una sola respuesta y ninguno nace resuelto', () => {
  // Los juegos propios del mundo siguen en el gimnasio (las lecciones ya son de ejercicios de idioma).
  assert.ok(usos().some(x => ['pon-verbo', 'linea-tiempo'].includes(x.game)), 'el gimnasio dejó de usar los juegos del mundo');
  for (const n of ['pon-verbo', 'frecuencia', 'linea-tiempo']) {
    const lista = usos().filter(x => x.game === n);
    for (const e of lista) {
      const g = GAMES[n], p = e.params, s = g.solve(p);
      assert.ok(GUIDES[n], `${n} sin guía`);
      assert.equal(g.grade(s, p).ok, true, n); assert.equal(g.grade(g.ini(p), p).ok, false, n);
      if (n === 'pon-verbo') { for (const f of p.filas) assert.equal(new Set(f.topes).size, f.topes.length); continue; }
      let ok = 0;
      for (const m of g.manijas(p)) for (let v = m.min; v <= m.max; v += m.paso) { const st = { ...s, [m.k]: v }; if (g.grade(st, p).ok) ok++; assert.ok(!/NaN|undefined/.test(g.dib(st, XPK, p, 0) + g.dib(st, XPK, p, 1))); }
      assert.equal(ok, 1, `${n}: ${ok} respuestas`);
    }
  }
  const F = GAMES.frecuencia, T = GAMES['linea-tiempo'];
  assert.equal(F.solve({ meta: 'sometimes' }).a, 1);
  assert.equal(T.solve({ meta: 'right now' }).p, 2); assert.equal(T.solve({ meta: 'in the past' }).p, 0);
  for (const e of usos().filter(x => x.game === 'linea-tiempo')) assert.ok(['in the past', 'usually', 'right now'].includes(e.params.meta), e.params.meta);
});

test('la evaluación usa otro texto, con tres preguntas A–D por lección y sin patrón en las letras', () => {
  const textos = U.lessons.flatMap(todo).map(e => e.params.doc?.id).filter(Boolean), ev = U.exam.items;
  assert.equal(ev.length, 9);
  assert.ok(ev.every(it => it.ex.game === 'pregunta-examen' && !textos.includes(it.ex.params.doc.id)));
  for (const id of IDS) assert.equal(ev.filter(it => it.lesson === id).length, 3, id);
  const k = ev.map(it => it.ex.params.answer);
  for (let l = 0; l < 4; l++) { const n = k.filter(x => x === l).length; assert.ok(n >= 1 && n <= 3, `${'ABCD'[l]}: ${n}`); }
  assert.ok(!/0123|1230|2301|3012/.test(k.join('')), `patrón: ${k.join('')}`);
});

test('el gimnasio tiene un reto de Fuerza y uno de Élite', () => {
  assert.equal(retos().map(r => r.level).sort().join(), '2,3');
});
