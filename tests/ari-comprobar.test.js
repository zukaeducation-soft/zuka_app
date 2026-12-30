// Aritmética: se mueve primero, se responde después y solo «Comprobar» califica (spec 2026-12-30-aritmetica-mover-y-comprobar).
// ARI=fracciones node --test tests/ari-comprobar.test.js revisa solo los avisos de ese mundo.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT, enRepo } = require('./load');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const datos = enRepo(html).filter(f => /content|exercises|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio|alg-practica|curso-/.test(f));
const explora = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...new Set([...datos, ...explora])]);
const EXPLORA = get(ctx, 'EXPLORA'), XP = get(ctx, 'XP'), GAMES = get(ctx, 'GAMES'), COURSES = get(ctx, 'COURSES');
const C = COURSES.find(c => c.id === 'aritmetica'), SOLO = process.env.ARI || '';
const L = C.units.filter(u => !SOLO || u.world.replace('ari-', '') === SOLO).flatMap(u => u.lessons);
const responden = id => EXPLORA[id].pasos.filter(p => p.tipo !== 'muestra' && p.tipo !== 'cierre');
const motor = fs.readFileSync(path.join(ROOT, 'js/explora.js'), 'utf8');

test('todo paso que se responde espera «Comprobar» y toda explicación se puede recorrer', () => {
  for (const { id } of L) EXPLORA[id].pasos.forEach((p, i) => {
    if (p.tipo === 'cierre') return;
    assert.equal(!!p[p.tipo === 'muestra' ? 'recorre' : 'revisa'], true, `${id} #${i}`);
  });
  // Fuera de Aritmética, solo las lecciones contadas con su mismo molde (`xpNarra`): la célula, icf-cn-organelos-1.
  for (const id in EXPLORA) if (!EXPLORA[id].narra && !C.units.some(u => u.lessons.some(l => l.id === id))) assert.ok(!EXPLORA[id].pasos.some(p => p.revisa || p.recorre), `${id} no es de Aritmética`);
  assert.match(motor, /!p\.revisa && !vivo && !hechos\[k\] && t\.ok\(s, p\)/, 'moverse no da por cumplido un paso con «Comprobar»');
});

test('al mover, la frase dice qué se ve y nunca si la respuesta es la buena', () => {
  for (const { id } of L) responden(id).filter(p => p.tipo === 'simula').forEach(p => {
    const s = XP.simula.sol(p);
    assert.equal(XP.simula.dice(s, p), p.dice(s.v), `${id} «${p.texto}»: se delata antes de comprobar`);
    assert.equal(XP.simula.dice({ ...s, fin: true }, p), p.predice.porque, `${id}: al acertar se explica por qué`);
  });
});

test('lo que se dice al fallar: primero la escena y luego la respuesta', () => {
  for (const { id } of L) responden(id).forEach((p, i) => {
    const di = s => get(ctx, 'xpFalla')(s, p), d = `${id} [${i}]`;
    if (p.tipo !== 'simula') return assert.ok(di(XP[p.tipo].ini(p)).length > 10, d);
    const bien = XP.simula.sol(p), otra = (p.predice.bien + 1) % 3;
    assert.ok(di({ ...bien, v: p.v }).includes(p.ayuda), `${d}: la escena no está y se dice qué mirar`);
    assert.match(di({ ...bien, pred: null }), /elige/i, `${d}: falta la respuesta`);
    assert.ok(di({ ...bien, pred: otra }).includes(p.no[otra]), `${d}: por qué no es esa opción`);
  });
});

test('los avisos existen, son cortos, distintos y no regalan la respuesta', () => {
  const plano = t => t.replace(/\\text\{([^}]*)\}/g, '$1').replace(/\\[dt]?frac\{([^}]*)\}\{([^}]*)\}/g, '$1/$2').replace(/[$*{}\\,]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  const dice = (t, r) => new RegExp(`(^|[^\\p{L}\\d.,/·])${plano(r).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\p{L}\\d/·]|[.,](?!\\d))`, 'u').test(plano(t));
  const mal = [];
  for (const { id } of L) responden(id).forEach((p, i) => {
    const d = `${id} [${i}] «${p.texto.slice(0, 50)}»`;
    if (!p.ayuda || p.ayuda.length < 20 || p.ayuda.length > 130) return mal.push(`${d}: ayuda de ${p.ayuda?.length || 0} letras (20 a 130)`);
    if (!p.predice) return;
    const buena = p.predice.ops[p.predice.bien];
    if (p.no?.length !== 3 || p.no[p.predice.bien] !== null) return mal.push(`${d}: faltan los avisos por opción (null en la buena)`);
    p.no.forEach((t, k) => {
      if (t === null) return;
      if (t.length < 20 || t.length > 150) mal.push(`${d} no[${k}]: ${t.length} letras (20 a 150)`);
      if (dice(t, buena)) mal.push(`${d} no[${k}]: nombra la respuesta «${buena}»: ${t}`);
    });
    if (new Set(p.no).size !== 3) mal.push(`${d}: el mismo aviso para dos opciones`);
    if (/^(todavía no|no es|incorrecto|error)\b/i.test(p.ayuda)) mal.push(`${d}: «Todavía no» ya lo pone la app`);
  });
  assert.equal(mal.length, 0, `${mal.length} avisos por arreglar:\n${mal.slice(0, 60).join('\n')}`);
});

test('las fichas, las casillas, los conjuntos y las operaciones tampoco se califican solos', () => {
  const s = { toks: [2, '+', 3, '*', 4], fallos: 0 }, p = { expr: '2 + 3 * 4', revisa: true };
  const mal = XP.capas.comprueba({ ...s, sel: 1 }, p), bien = XP.capas.comprueba({ ...s, sel: 3 }, p);
  assert.ok(mal.nota && !mal.s, 'una operación antes de tiempo explica por qué y no se hace');
  assert.equal(bien.s.toks.join(' '), '2 + 12');
  assert.ok(!/no cumple/.test(XP.conjunto.dice({ en: [0], ult: { lab: 'Marte', que: 'in' } }, { nombre: 'G', items: ['Marte'], meta: ['Saturno'], revisa: true })));
});

test('los juegos de lanzar de Aritmética salen al tocar «Probar», no al soltar', () => {
  const lanza = L.flatMap(l => l.ex).filter(e => GAMES[e.game].tiros);
  assert.ok(lanza.length >= L.length, `${lanza.length} juegos de lanzar`);
  for (const e of lanza) {
    assert.ok(GAMES[e.game].aparte, `${e.game} todavía sale al soltar`);
    assert.ok(!/\b(y suelta|antes de soltar)\b/.test(e.q), `${e.game}: el enunciado dice «y suelta»`);
  }
  const ajenos = COURSES.filter(c => c.id !== 'aritmetica').flatMap(c => c.units.flatMap(u => u.lessons.flatMap(l => l.ex || []))).filter(e => GAMES[e.game]?.aparte);
  assert.equal(ajenos.length, 0, `juegos de otros cursos: ${[...new Set(ajenos.map(e => e.game))].join()}`);
});
