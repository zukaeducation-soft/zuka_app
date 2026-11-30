// Preicfes · Sociales · mundo base «Tiempo, Mapa y Estado» (spec 2026-11-30-preicfes-sc-bases): primero de la ruta del componente,
// tres lecciones con explicación desde cero e ilustraciones (línea de tiempo, mapa de Colombia, la cancha), «Tu turno» sobre la
// escena, textos propios con datos correctos, y Constitución y Estado, que ahora recuerda la norma, la autoridad y el Estado.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const all = require('./load').enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...all, ...exp]);
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes'), EXPLORA = get(ctx, 'EXPLORA'), XP = get(ctx, 'XP');
const U = C.units.find(u => u.world === 'icf-sc-bases');
const IDS = ['icf-sc-bases-1', 'icf-sc-bases-2', 'icf-sc-bases-3'];
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];

test('el mundo base abre Sociales, con sus tres lecciones del temario y su lámina', () => {
  assert.ok(U, 'falta el mundo');
  assert.equal(C.units.find(u => u.block === 'sociales'), U, 'va primero en Sociales');
  assert.equal(U.title, 'Tiempo, Mapa y Estado');
  assert.equal(U.lessons.map(l => l.id).join(), IDS.join());
  assert.ok(!C.soon.some(s => s.world === 'icf-sc-bases'), 'ya no sale «En preparación»');
  assert.ok(get(ctx, 'WORLDS')['icf-sc-bases'].art.includes('data-style="neon"'));
});

test('los «Tu turno» se hacen sobre la escena: opciones A–D solo en «Así lo pregunta el examen»', () => {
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

test('los «Tu turno» dibujados se pueden cumplir y no nacen cumplidos (la marca, el barco y el punto)', () => {
  for (const id of IDS) for (const p of EXPLORA[id].pasos.filter(q => q.tipo === 'dibujo')) {
    assert.equal(XP.dibujo.ok(XP.dibujo.ini(p), p), false, `${id}: «${p.texto}» nace cumplido`);
    assert.equal(XP.dibujo.ok(XP.dibujo.sol(p), p), true, `${id}: «${p.texto}» no se puede cumplir`);
  }
});

test('el mapa: la Amazonía es dentro del país y al sur; el barco no se queda sobre Ecuador', () => {
  const ps = EXPLORA['icf-sc-bases-2'].pasos.filter(q => q.tipo === 'dibujo' && q.cumple);
  const amz = ps.find(q => /Amazonía/.test(q.texto)), barco = ps.find(q => /barco/.test(q.texto));
  assert.equal(amz.cumple({ x: 172, y: 194 }), false, 'un punto en Perú');
  assert.equal(amz.cumple({ x: 230, y: 140 }), true, 'el Guainía también es Amazonía');
  assert.equal(amz.cumple({ x: 166, y: 104 }), false, 'Bogotá no');
  assert.equal(barco.cumple({ x: 100, y: 170 }), false, 'sobre la placa de Ecuador');
  assert.equal(barco.cumple({ x: 80, y: 120 }), true);
});

test('la ruta sigue: la base empieza desde cero y Constitución y Estado la recuerda', () => {
  assert.equal(EXPLORA['icf-sc-bases-1'].amplia.conecta, null);
  IDS.slice(1).forEach((id, i) => assert.equal(EXPLORA[id].amplia.conecta, IDS[i], id));
  assert.equal(EXPLORA['icf-sc-constitucion-1'].amplia.conecta, 'icf-sc-bases-3');
});

test('las cuentas del tiempo y del mapa que piden los ejercicios', () => {
  const siglo = a => Math.floor((a - 1) / 100) + 1;
  for (const [a, s] of [[1556, 16], [1810, 19], [1930, 20], [1991, 20], [1700, 17], [1701, 18], [2001, 21], [1926, 20]]) assert.equal(siglo(a), s, `${a}`);
  assert.equal(1819 - 1810, 9);
  assert.equal(1991 - 1886, 105);
  const l2 = U.lessons[1], esc = todo(l2).find(e => e.game === 'ajusta-alcance');
  assert.equal(esc.params.filas[0].topes[esc.params.filas[0].va], '150 km');
  assert.equal(esc.params.filas[1].topes[esc.params.filas[1].va], '200 km');
});

test('la evaluación usa otro texto, con tres preguntas A–D por lección y las respuestas repartidas', () => {
  const textos = U.lessons.map(l => l.ex[0].params.doc.id), ev = U.exam.items;
  assert.equal(new Set(textos).size, 3);
  assert.equal(ev.length, 9);
  assert.ok(ev.every(it => it.ex.game === 'pregunta-examen' && !textos.includes(it.ex.params.doc.id)));
  for (const id of IDS) assert.equal(ev.filter(it => it.lesson === id).length, 3, id);
  for (let k = 0; k < 4; k++) assert.ok(ev.filter(it => it.ex.params.answer === k).length <= 3, `demasiadas en la ${'ABCD'[k]}`);
});
