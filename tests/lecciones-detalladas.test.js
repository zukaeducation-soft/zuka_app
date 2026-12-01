// Lecciones muy detalladas e intercaladas (spec 2026-12-01-lecciones-detalladas): Preicfes y Preuniversitario se explican para
// quien casi no sabe nada y los ejercicios van entre un concepto y otro. Los archivos js/explora-det-*.js se cargan aunque aún
// no estén en index.html, para poder revisar un mundo mientras se escribe.
// Uno solo: DET=pu-cm node --test tests/lecciones-detalladas.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT, enRepo } = require('./load');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const cursos = enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const enHtml = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const sueltos = fs.readdirSync(path.join(ROOT, 'js')).filter(f => /^explora-det-.+\.js$/.test(f)).map(f => `js/${f}`).filter(f => !enHtml.includes(f));
const ctx = loadScripts(['js/art.js', ...cursos, ...enHtml, ...sueltos, 'js/simulacros.js', 'js/simulacros-icf.js']);
const EXPLORA = get(ctx, 'EXPLORA'), XP = get(ctx, 'XP'), XPK = get(ctx, 'XPK'), xpRuta = get(ctx, 'xpRuta'), xpTramo = get(ctx, 'xpTramo'), VIVA = get(ctx, 'VIVA');
const buildQueue = get(ctx, 'buildQueue');
const lecciones = get(ctx, 'COURSES').filter(c => c.id === 'preuda' || c.id === 'preicfes').flatMap(c => c.units.flatMap(u => u.lessons));

test('en las dos rutas ningún ejercicio se pierde y la explicación queda cubierta por sus partes', () => {
  for (const l of lecciones) {
    const L = EXPLORA[l.id];
    if (!L) continue;
    const r = xpRuta(l), partes = [r.clip, ...r.more].map(c => xpTramo(L, c.xp));
    assert.equal(r.ex.map(e => e.game).sort().join(), l.ex.map(e => e.game).sort().join(), l.id);
    assert.ok(partes.length >= 3, `${l.id}: la explicación va en ${partes.length} partes`);
    assert.equal(partes[0][0], 0, l.id);
    assert.equal(partes.at(-1)[1], L.pasos.length - 1, l.id);
    partes.slice(1).forEach((p, i) => assert.equal(p[0], partes[i][1] + 1, `${l.id}: partes seguidas`));
    const q = buildQueue(r).map(t => (t.k === 'clip' ? 'c' : 'e')).join('');
    assert.match(q, /^ce?e?c/, `${l.id}: ${q}`);
  }
});

const solo = process.env.DET || '';
const SOURCE = /icfes|saber 11|saber11|cuadernillo|simulacro|examen de (estado|admisi)|udea|\b20(19|21|22|24|25)\b/i;
const palabras = L => L.pasos.reduce((n, p) => n + [p.texto, ...(p.momentos || []).map(m => m.dice)].join(' ').split(/\s+/).length, 0);
const ZONA = ['completa-solucion', 'caza-error', 'opcion-examen'];

for (const l of lecciones.filter(l => EXPLORA[l.id]?.detalle && l.id.startsWith(solo))) {
  const L = EXPLORA[l.id], pre = l.id.startsWith('pu-');

  test(`${l.id}: muy detallada, desde cero`, () => {
    if (pre) assert.equal(L.caps.at(-1), 'Ahora sí, un problema', 'el problema sigue de último');
    else assert.equal(L.caps.at(-2), 'Así lo pregunta el examen', 'nada nuevo después del examen');
    assert.match(L.caps[0], /^Desde cero/, 'empieza desde cero');
    assert.ok(L.caps.length >= (pre ? 9 : 10), `${L.caps.length} capítulos`);
    const m = L.pasos.filter(p => p.tipo === 'muestra').length;
    assert.ok(m >= (pre ? 8 : 10), `${m} explicaciones`);
    assert.ok(palabras(L) >= (pre ? 900 : 1100), `${palabras(L)} palabras`);
    assert.equal(new Set(L.caps).size, L.caps.length, 'dos capítulos con el mismo nombre');
    L.caps.slice(0, -1).forEach((c, k) => assert.ok(L.pasos.some(p => p.cap === k && p.tipo !== 'muestra'), `«${c}» sin «tu turno»`));
    assert.ok(!SOURCE.test(JSON.stringify(L.pasos.map(p => [p.texto, p.idea, p.momentos, p.paras]))), 'no dice de qué examen sale');
  });

  test(`${l.id}: los ejercicios van mezclados con los conceptos`, () => {
    assert.ok(L.practica, 'sin `practica`');
    const puestos = Object.values(L.practica).flat();
    assert.equal([...puestos].sort().join(), l.ex.map(e => e.game).sort().join(), 'cada ejercicio de la lección, una vez');
    for (const [c, g] of Object.entries(L.practica)) assert.ok(g.length <= 2, `«${c}»: ${g.length} ejercicios seguidos`);
    assert.ok(Object.keys(L.practica).length >= Math.min(5, l.ex.length - 1), 'los ejercicios, repartidos en cinco capítulos o más');
    const r = xpRuta(l), q = buildQueue(r).map(t => (t.k === 'clip' ? 'c' : 'e')).join('');
    assert.ok(!/eee/.test(q), q);
    const orden = r.ex.map(e => ZONA.includes(e.game));
    assert.ok(orden.every((z, i) => !z || orden.slice(i).every(Boolean)), `la zona de examen cierra: ${r.ex.map(e => e.game)}`);
  });

  test(`${l.id}: pasos que se leen, se cumplen y se dibujan sin huecos`, () => {
    for (const p of L.pasos) {
      const t = XP[p.tipo];
      assert.ok(t, `tipo ${p.tipo}`);
      assert.ok(p.texto.replace(/[$*\\]/g, '').length <= 170, `texto largo: ${p.texto}`);
      assert.ok(p.idea && p.idea.length <= 135, `idea larga (${p.idea.length}): ${p.idea}`);
      if (p.tipo !== 'cierre') assert.equal(t.ok(t.ini(p), p), false, `${p.tipo} nace cumplido: ${p.texto}`);
      assert.equal(t.ok(t.sol(p), p), true, `${p.tipo} no se puede cumplir: ${p.texto}`);
      if (t.dice && p.tipo !== 'muestra') assert.ok(t.dice(t.ini(p), p).length <= 110, `frase larga en ${p.tipo}: ${p.texto}`);
      if (p.tipo !== 'muestra') continue;
      assert.ok(typeof get(ctx, 'XPD')[p.escena] === 'function', `escena ${p.escena}`);
      assert.ok(p.momentos.length >= 4 && p.momentos.length <= 7, `${p.texto}: ${p.momentos.length} momentos`);
      for (const m of p.momentos) {
        assert.ok(m.dice.length <= 115, `momento largo (${m.dice.length}): ${m.dice}`);
        const ms = XP.muestra.pausa(m);
        assert.ok(ms >= 1500 && ms <= 5600, `de 4 a 22 palabras: ${m.dice}`);
      }
    }
    // En Matemáticas y Ciencias, una explicación no es solo texto ni un párrafo dentro de un dibujo (explicaciones vivas).
    if (VIVA.aplica(l.id)) {
      for (const p of L.pasos.filter(p => p.tipo === 'muestra' && !/examen/i.test(L.caps[p.cap]))) {
        assert.ok(!['fichas', 'hoja'].includes(p.escena), `${p.escena} no sirve para explicar aquí: ${p.texto}`);
        if (p.escena !== 'dibujo') continue;
        let v = { ...p.en.v };
        const cuadros = [p.en.dib(v, XPK), ...p.momentos.map(m => p.en.dib(v = { ...v, ...m.v }, XPK))];
        assert.ok(cuadros.some(c => /<(line|path|circle|polygon|polyline|ellipse|rect)[ />]/.test(c)), `sin figura: ${p.texto}`);
        const largo = cuadros.flatMap(c => [...c.matchAll(/<text[^>]*>([^<]*)/g)].map(t => t[1])).find(t => t.length > 40);
        assert.ok(!largo, `párrafo dentro del dibujo: «${largo}»`);
      }
    }
    for (const p of L.pasos.filter(q => q.tipo === 'dibujo' || q.escena === 'dibujo')) {
      const dib = p.dib || p.en.dib, base = p.v || p.en.v || {};
      let v = { ...base };
      for (const m of p.momentos || [{ v: {} }]) { v = { ...v, ...m.v }; assert.ok(!/NaN|undefined/.test(dib(v, XPK)), `dibujo con huecos: ${p.texto}`); }
      if (p.momentos) assert.ok(new Set(p.momentos.map((_, i) => dib(p.momentos.slice(0, i + 1).reduce((a, m) => ({ ...a, ...m.v }), base), XPK))).size >= 3, `la escena casi no cambia: ${p.texto}`);
    }
  });
}
