// Preicfes · Lectura Crítica · mundo base «Leer entre Líneas» (spec 2026-11-30-preicfes-lc-inferir): cuarto de la ruta del
// componente. Deducir con pistas, para qué se escribió y hecho y opinión, con explicación desde cero sobre el texto, dos juegos
// nuevos y Tesis y Argumentos, que ahora recuerda hecho y opinión.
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
const U = C.units.find(u => u.world === 'icf-lc-inferir');
const IDS = ['icf-lc-inferir-1', 'icf-lc-inferir-2', 'icf-lc-inferir-3'];
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];
const retos = () => get(ctx, 'GYM_RETOS').filter(r => /^gym-i-inferir/.test(r.id));

test('el mundo base va entre Cómo se Arma un Texto y Textos Discontinuos, con sus tres lecciones y su lámina', () => {
  assert.ok(U, 'falta el mundo');
  const lc = C.units.filter(u => u.block === 'lectura').map(u => u.world);
  assert.equal(lc.indexOf('icf-lc-inferir'), lc.indexOf('icf-lc-estructura') + 1);
  assert.equal(lc.indexOf('icf-lc-discontinuo'), lc.indexOf('icf-lc-inferir') + 1);
  assert.equal(U.title, 'Leer entre Líneas');
  assert.equal(U.lessons.map(l => l.id).join(), IDS.join());
  assert.ok(!C.soon.some(s => s.world === 'icf-lc-inferir'), 'ya no sale «En preparación»');
  assert.ok(get(ctx, 'WORLDS')['icf-lc-inferir'].art.includes('data-style="neon"'));
});

test('los «Tu turno» se hacen sobre el texto: opciones A–D solo en «Así lo pregunta el examen»', () => {
  for (const id of IDS) {
    const L = EXPLORA[id], ex = L.caps.length - 2;
    for (const p of L.pasos) if (p.tipo !== 'muestra' && p.cap !== ex) assert.ok(!(p.letras || []).length, `${id}: «${p.texto}» trae opciones con letras`);
    for (const p of L.pasos) if (p.modo === 'margen') {
      assert.equal(new Set(p.meta).size, p.meta.length, `${id}: «${p.texto}» repite una nota`);
      assert.ok(p.meta.some((m, i) => m !== i), `${id}: «${p.texto}» se resuelve en orden`);
    }
    assert.ok(L.pasos.filter(p => p.tipo !== 'muestra' && p.tipo !== 'cierre').length >= 7, `${id}: pocos «Tu turno»`);
  }
});

test('las respuestas de «Así lo pregunta el examen» no caen siempre en la misma letra', () => {
  const claves = IDS.map(id => { const L = EXPLORA[id]; return String(L.pasos.find(p => p.cap === L.caps.length - 2 && p.tipo !== 'muestra').meta); });
  assert.equal(new Set(claves).size, 3, claves.join());
});

test('la ruta sigue: la base recuerda Cómo se Arma un Texto y Tesis recuerda hecho y opinión', () => {
  assert.equal(EXPLORA['icf-lc-inferir-1'].amplia.conecta, 'icf-lc-estructura-3');
  IDS.slice(1).forEach((id, i) => assert.equal(EXPLORA[id].amplia.conecta, IDS[i], id));
  assert.equal(EXPLORA['icf-lc-argumento-1'].amplia.conecta, 'icf-lc-inferir-3');
});

test('cada lección trabaja su propio texto con ocho juegos que piden lo que enseña', () => {
  const pide = { 'icf-lc-inferir-1': ['suma-pistas', 'dice-deduce', 'ajusta-alcance'], 'icf-lc-inferir-2': ['portadas', 'cambia-tipo', 'mapa-margen'],
    'icf-lc-inferir-3': ['quita-opinion', 'genero-o-cita', 'pinta-voces'] };
  const textos = U.lessons.map(l => l.ex[0].params.doc.id);
  assert.equal(new Set(textos).size, 3);
  for (const l of U.lessons) {
    const g = todo(l).map(e => e.game);
    assert.equal(new Set(g).size, 8, l.id);
    for (const x of pide[l.id]) assert.ok(g.includes(x), `${l.id}: falta ${x}`);
  }
  // El cierre no es siempre el mismo juego.
  assert.equal(new Set(U.lessons.map(l => l.ex.at(-1).game)).size, 3);
});

test('juegos nuevos: puros, con guía y sin acertar con las fichas que sobran o con las palabras que son hechos', () => {
  const usos = [...U.lessons.flatMap(todo), ...retos().flatMap(r => r.steps.map(s => s.ex))];
  for (const n of ['suma-pistas', 'quita-opinion']) {
    const e = usos.find(x => x.game === n), g = GAMES[n], p = e.params, s = g.solve(p);
    assert.ok(GUIDES[n], `${n} sin guía`);
    assert.equal(g.grade(s, p).ok, true, n); assert.equal(g.grade(g.ini(p), p).ok, false, n);
  }
  const S = usos.find(x => x.game === 'suma-pistas').params;
  assert.equal(S.va.filter(v => v === 0).length, 2, 'dos pistas');
  assert.equal(S.va.filter(v => v === 1).length, 1, 'una deducción');
  assert.ok(S.va.filter(v => v == null).length >= 2, 'sobran fichas');
  const Q = usos.find(x => x.game === 'quita-opinion').params, g = GAMES['quita-opinion'];
  const resto = g.grade(g.solve(Q), Q).solution;
  for (const i of Q.va) assert.ok(!resto.includes(Q.texto.split('|')[i]), 'la opinión se va');
  assert.ok(!/ {2}| ,| \./.test(resto), `la oración queda limpia: ${resto}`);
});

test('la evaluación usa otro texto, con tres preguntas A–D por lección y las letras repartidas', () => {
  const textos = U.lessons.map(l => l.ex[0].params.doc.id), ev = U.exam.items;
  assert.equal(ev.length, 9);
  assert.ok(ev.every(it => it.ex.game === 'pregunta-examen' && !textos.includes(it.ex.params.doc.id)));
  for (const id of IDS) assert.equal(ev.filter(it => it.lesson === id).length, 3, id);
  for (let k = 0; k < 4; k++) { const n = ev.filter(it => it.ex.params.answer === k).length; assert.ok(n >= 1 && n <= 3, `letra ${'ABCD'[k]}: ${n}`); }
});

test('el gimnasio tiene un reto de Fuerza y uno de Élite con textos cortos nuevos', () => {
  assert.equal(retos().map(r => r.level).sort().join(), '2,3');
});
