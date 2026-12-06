// Preicfes · Lectura Crítica · mundo base «Leer por Partes» (spec 2026-11-30-preicfes-lc-bases): primero de la ruta del
// componente, cuatro lecciones con explicación desde cero sobre el texto, «Tu turno» sin opciones A–D fuera del examen, textos
// propios y Lo que Dice el Texto, que ahora recuerda la lectura por párrafos.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const all = require('./load').enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...all, ...exp]);
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes'), EXPLORA = get(ctx, 'EXPLORA');
const U = C.units.find(u => u.world === 'icf-lc-bases');
const IDS = ['icf-lc-bases-1', 'icf-lc-bases-2', 'icf-lc-bases-3', 'icf-lc-bases-4'];
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];

test('el mundo base abre Lectura Crítica, con sus cuatro lecciones del temario y su lámina', () => {
  assert.ok(U, 'falta el mundo');
  assert.equal(C.units.find(u => u.block === 'lectura'), U, 'va primero en Lectura Crítica');
  assert.equal(U.title, 'Leer por Partes');
  assert.equal(U.lessons.map(l => l.id).join(), IDS.join());
  assert.ok(!C.soon.some(s => s.world === 'icf-lc-bases'), 'ya no sale «En preparación»');
  assert.ok(get(ctx, 'WORLDS')['icf-lc-bases'].art.includes('data-style="neon"'));
});

test('los «Tu turno» se hacen sobre el texto: opciones A–D solo en «Así lo pregunta el examen»', () => {
  for (const id of IDS) {
    const L = EXPLORA[id], ex = L.caps.length - 2;
    for (const p of L.pasos) if (p.tipo !== 'muestra' && p.cap !== ex) assert.ok(!(p.letras || []).length, `${id}: «${p.texto}» trae opciones con letras`);
    // Al margen, cada nota se pone una sola vez: dos párrafos con la misma nota no se pueden resolver.
    for (const p of L.pasos) if (p.modo === 'margen') assert.equal(new Set(p.meta).size, p.meta.length, `${id}: «${p.texto}» repite una nota`);
    // …y los rótulos no van en el mismo orden que los párrafos: si no, basta con ponerlos en fila.
    for (const p of L.pasos) if (p.modo === 'margen') assert.ok(p.meta.some((m, i) => m !== i), `${id}: «${p.texto}» se resuelve en orden`);
    assert.ok(L.pasos.filter(p => p.tipo !== 'muestra' && p.tipo !== 'cierre').length >= 7, `${id}: pocos «Tu turno»`);
  }
});

test('la ruta sigue: la base empieza desde cero y Lo que Dice el Texto recuerda la lectura por párrafos', () => {
  assert.equal(EXPLORA['icf-lc-bases-1'].amplia.conecta, null);
  IDS.slice(1).forEach((id, i) => assert.equal(EXPLORA[id].amplia.conecta, IDS[i], id));
  assert.equal(EXPLORA['icf-lc-literal-1'].amplia.conecta, 'icf-lc-bases-4');
});

// Rehecho con la spec 2026-12-05-lectura-creativa: cada lección presenta su texto en su forma y lo trabaja con siete juegos lc-;
// la evaluación conserva una pregunta A–D por lección sobre otro texto y suma dos juegos lc- sobre textos nuevos.
test('cada lección trabaja su propio texto en su forma y la evaluación otro, con una A–D y dos juegos por lección', () => {
  const textos = U.lessons.map(l => l.ex.find(e => e.params.doc?.forma === l.forma).params.doc.titulo);
  assert.equal(new Set(textos).size, 4, 'un texto por lección');
  assert.equal(U.lessons.map(l => l.forma).join(), 'revista,divulgacion,receta,reportaje');
  const ev = U.exam.items, delMundo = new Set(U.lessons.flatMap(l => todo(l).map(e => e.params.doc?.titulo)).filter(Boolean));
  for (const id of IDS) {
    const mias = ev.filter(it => it.lesson === id);
    assert.equal(mias.filter(it => it.ex.game === 'pregunta-examen').length, 1, `${id}: una A–D`);
    assert.equal(mias.filter(it => /^lc-/.test(it.ex.game)).length, 2, `${id}: dos juegos lc-`);
    mias.filter(it => /^lc-/.test(it.ex.game)).forEach(it => assert.ok(!delMundo.has(it.ex.params.doc?.titulo), `${id}: la evaluación repite un texto de la lección`));
  }
  assert.ok(ev.filter(it => it.ex.game === 'pregunta-examen').every(it => it.ex.params.doc.id === 'icf-lancha'), 'las A–D van sobre otro texto');
});

test('los ejercicios de cada lección usan juegos distintos y piden lo que enseña su explicación', () => {
  const pide = { 'icf-lc-bases-1': ['lc-ritmo', 'lc-titular', 'lc-tijera', 'lc-detective'], 'icf-lc-bases-2': ['lc-ritmo', 'lc-lupa', 'lc-voces', 'lc-esquema'],
    'icf-lc-bases-3': ['lc-ritmo', 'lc-puente', 'lc-lupa', 'lc-ordena'], 'icf-lc-bases-4': ['lc-ritmo', 'lc-esquema', 'lc-tijera', 'lc-detective'] };
  for (const l of U.lessons) {
    const g = todo(l).map(e => e.game);
    assert.equal(new Set(g).size, g.length, l.id);
    assert.ok(g.length >= 7, l.id);
    for (const x of pide[l.id]) assert.ok(g.includes(x), `${l.id}: falta ${x}`);
  }
});

test('«Leer rápido sin perderte»: capítulo de icf-lc-bases-1 con una explicación que corre sola y «Tu turno»', () => {
  const L = EXPLORA['icf-lc-bases-1'], k = L.caps.indexOf('Leer rápido sin perderte');
  assert.ok(k > 0, 'falta el capítulo');
  const pasos = L.pasos.filter(p => p.cap === k);
  assert.ok(pasos.some(p => p.tipo === 'muestra'), 'sin explicación');
  assert.ok(pasos.filter(p => p.tipo !== 'muestra').length >= 2, 'sin «Tu turno»');
});
