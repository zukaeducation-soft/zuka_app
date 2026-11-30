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

test('cada lección trabaja su propio texto y la evaluación otro, con tres preguntas A–D por lección', () => {
  const textos = U.lessons.map(l => l.ex[0].params.doc.id);
  assert.equal(new Set(textos).size, 4, 'un texto por lección');
  const ev = U.exam.items;
  assert.equal(ev.length, 12);
  assert.ok(ev.every(it => it.ex.game === 'pregunta-examen'));
  assert.ok(ev.every(it => !textos.includes(it.ex.params.doc.id)), 'la evaluación usa otro texto');
  for (const id of IDS) assert.equal(ev.filter(it => it.lesson === id).length, 3, id);
  // Las respuestas no caen siempre en la misma letra.
  for (let k = 0; k < 4; k++) assert.ok(ev.filter(it => it.ex.params.answer === k).length <= 4, `demasiadas respuestas en la ${'ABCD'[k]}`);
});

test('los ejercicios de cada lección usan juegos distintos y piden lo que enseña su explicación', () => {
  const pide = { 'icf-lc-bases-1': ['subraya-tesis', 'talla-idea', 'arma-titulo'], 'icf-lc-bases-2': ['cambia-palabra', 'tira-referente', 'pista-tipo'],
    'icf-lc-bases-3': ['bisagras', 'genero-o-cita', 'pinta-tipos'], 'icf-lc-bases-4': ['mapa-margen', 'donde-mirar', 'sella-parrafo'] };
  for (const l of U.lessons) {
    const g = todo(l).map(e => e.game);
    assert.equal(new Set(g).size, 8, l.id);
    for (const x of pide[l.id]) assert.ok(g.includes(x), `${l.id}: falta ${x}`);
  }
});
