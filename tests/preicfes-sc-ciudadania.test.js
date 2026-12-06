// Preicfes · Sociales · mundo base «Derechos y Diversidad» (spec 2026-11-30-preicfes-sc-ciudadania): segundo de base del
// componente, entre Constitución y Estado y Participación. Tres lecciones con explicación desde cero e ilustraciones, «Tu turno» sobre
// la escena, textos propios y Participación, que ahora recuerda el Estado completo (la Registraduría).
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
const U = C.units.find(u => u.world === 'icf-sc-ciudadania');
const IDS = ['icf-sc-ciudadania-1', 'icf-sc-ciudadania-2', 'icf-sc-ciudadania-3'];

test('el mundo va entre Constitución y Estado y Participación, con sus tres lecciones y su lámina', () => {
  assert.ok(U, 'falta el mundo');
  const soc = C.units.filter(u => u.block === 'sociales').map(u => u.world);
  assert.equal(soc.indexOf('icf-sc-ciudadania'), soc.indexOf('icf-sc-constitucion') + 1);
  assert.equal(soc.indexOf('icf-sc-participacion'), soc.indexOf('icf-sc-ciudadania') + 1);
  assert.equal(U.title, 'Derechos y Diversidad');
  assert.equal(U.lessons.map(l => l.id).join(), IDS.join());
  assert.ok(!C.soon.some(s => s.world === 'icf-sc-ciudadania'));
  assert.ok(get(ctx, 'WORLDS')['icf-sc-ciudadania'].art.includes('data-style="neon"'));
});

test('los «Tu turno» se hacen sobre la escena; al margen, notas sin repetir y revueltas', () => {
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

test('la ruta sigue: Constitución → Derechos → Participación', () => {
  assert.equal(EXPLORA['icf-sc-ciudadania-1'].amplia.conecta, 'icf-sc-constitucion-2');
  IDS.slice(1).forEach((id, i) => assert.equal(EXPLORA[id].amplia.conecta, IDS[i], id));
  assert.equal(EXPLORA['icf-sc-participacion-1'].amplia.conecta, 'icf-sc-ciudadania-2');
});

test('la evaluación usa otro texto: por lección preguntas A–D y dos juegos del mundo', () => {
  const ev = U.exam.items;
  for (const id of IDS) {
    const its = ev.filter(it => it.lesson === id);
    assert.ok(its.filter(it => it.ex.game === 'pregunta-examen').length >= 1, id);   // más las A–D conservadas (preicfes-sc-repaso.js)
    assert.ok(its.filter(it => /^sc-/.test(it.ex.game)).length >= 2, id);
  }
  const preg = ev.filter(it => it.ex.game === 'pregunta-examen');
  assert.ok(preg.every(it => it.ex.params.doc.id === 'icf-jornada-documentos'));
  assert.ok(new Set(preg.map(it => it.ex.params.answer)).size >= 2, 'las respuestas no van todas en la misma letra');
});
