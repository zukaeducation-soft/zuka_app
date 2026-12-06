// Kit SOC de Sociales (spec 2026-12-06-sociales-mapas): los 11 juegos de historia, Estado, fuentes, economía y sistemas.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');
const M = require('./sc-muestras');

const ctx = loadScripts(['js/games/kit.js', 'js/games/discontinuo-kit.js', 'js/games/lc-kit.js', 'js/games/sc-kit.js']);
const SOC = get(ctx, 'SOC'), GAMES = get(ctx, 'GAMES');
const src = fs.readFileSync(path.join(ROOT, 'js/games/sc-kit.js'), 'utf8');
const JUEGOS = ['sc-linea', 'sc-causa', 'sc-red', 'sc-poder', 'sc-puerta', 'sc-actores', 'sc-fuente', 'sc-mercado', 'sc-grafica', 'sc-urna', 'sc-camino'];
const MODOS = { 'sc-linea': ['ubica', 'ordena', 'periodo'], 'sc-causa': ['cadena', 'ramas'], 'sc-poder': ['ramas', 'niveles'], 'sc-actores': ['intereses', 'acepta'],
  'sc-fuente': ['prueba', 'contexto', 'toca'], 'sc-mercado': ['corre', 'lee'], 'sc-grafica': ['barras', 'lineas', 'piramide'], 'sc-urna': ['curules', 'participa'] };

test('los 11 juegos están registrados con el contrato completo y hay una muestra por juego y modo', () => {
  for (const n of JUEGOS) {
    const g = GAMES[n];
    assert.ok(g, n);
    for (const k of ['grade', 'solve', 'create', 'respuesta']) assert.equal(typeof g[k], 'function', `${n}.${k}`);
    assert.ok(Array.isArray(g.errores) && g.errores.length, `${n}: errores`);
  }
  assert.deepEqual([...new Set(M.juegos.map(j => j[0]))].sort(), [...JUEGOS].sort(), 'hay un ejemplo por juego');
  for (const [n, modos] of Object.entries(MODOS)) {
    const vistos = new Set(M.juegos.filter(j => j[0] === n).map(j => j[1].modo || j[1].tipo));
    for (const m of modos) assert.ok(vistos.has(m), `${n}: falta una muestra del modo ${m}`);
  }
});

test('cada juego: la solución gana, la respuesta errada pierde y ningún error dice la respuesta', () => {
  for (const [n, p, mal] of M.juegos) {
    const g = GAMES[n], id = `${n} (${p.modo || p.tipo || ''})`;
    const sol = g.solve(p), r = g.grade(sol, p);
    assert.equal(r.ok, true, `${id}: la solución gana`);
    assert.ok(String(r.solution).length > 3, `${id}: la solución se puede mostrar`);
    assert.equal(g.grade(mal, p).ok, false, `${id}: la errada pierde`);
    assert.equal(g.grade(null, p).ok, false, `${id}: sin responder pierde`);
    const resp = String(g.respuesta(p)).toLowerCase();
    assert.ok(resp.length >= 3, `${id}: respuesta`);
    const e = g.errores.find(x => x.si(mal, p));
    assert.ok(e, `${id}: ningún error reconoce la respuesta errada`);
    const dice = String(typeof e.dice === 'function' ? e.dice(mal, p) : e.dice).toLowerCase();
    assert.ok(dice.length > 30 && !dice.includes(resp), `${id}: el mensaje trae la respuesta`);
    for (const x of g.errores) {
      assert.equal(x.si(sol, p), false, `${id}: un error salta con la solución`);
      assert.doesNotThrow(() => x.si(null, p), `${id}: un error se cae sin respuesta`);
      if (!x.ej) continue;
      const ej = x.ej(p);
      if (!x.si(ej, p)) continue;   // el ejemplo no aplica a estos datos
      assert.equal(g.grade(ej, p).ok, false, `${id}: el ejemplo de un error gana`);
      const t = String(typeof x.dice === 'function' ? x.dice(ej, p) : x.dice).toLowerCase();
      assert.ok(!t.includes(resp), `${id}: un mensaje trae la respuesta`);
    }
  }
});

test('sc-linea: la tolerancia depende de la escala y el orden se califica por años', () => {
  const g = GAMES['sc-linea'], p = M.juegos[0][1];
  assert.equal(g.grade({ anos: [1782, 1810, 1820, 1821] }, p).ok, true, 'un año de holgura en 55 años');
  assert.equal(g.grade({ anos: [1784, 1810, 1819, 1821] }, p).ok, false);
  assert.equal(g.grade({ anos: [1790, 1810, 1819, 1821] }, { ...p, tol: 10 }).ok, true, 'tol explícita');
  assert.equal(SOC.romano(19), 'XIX'); assert.equal(SOC.siglo(1810), 19); assert.equal(SOC.siglo(1800), 18);
});

test('sc-mercado: el equilibrio se mueve como dice la teoría', () => {
  const e = SOC.equilibrio;
  assert.deepEqual({ ...e(0, 0) }, { p: 5, q: 4 });
  assert.ok(e(0, -2).p > 5 && e(0, -2).q < 4, 'menos oferta: precio sube, cantidad baja');
  assert.ok(e(2, 0).p > 5 && e(2, 0).q > 4, 'más demanda: los dos suben');
  assert.ok(e(-2, 0).p < 5 && e(-2, 0).q < 4, 'menos demanda: los dos bajan');
  assert.ok(e(0, 2).p < 5 && e(0, 2).q > 4, 'más oferta: precio baja, cantidad sube');
  const g = GAMES['sc-mercado'], p = M.juegos.find(j => j[0] === 'sc-mercado')[1];
  assert.equal(g.grade({ demanda: 0, oferta: -1 }, p).ok, true, 'cualquier corrimiento hacia el lado bueno');
  assert.equal(g.grade({ demanda: 0, oferta: 2 }, p).ok, false);
  assert.match(g.grade({ demanda: 0, oferta: -2 }, p).solution, /precio sube y la cantidad baja/);
});

test('sc-urna: mayorías, coalición mínima y participación mínima', () => {
  const g = GAMES['sc-urna'], p = M.juegos.find(j => j[0] === 'sc-urna' && j[1].modo === 'curules')[1];
  assert.equal(SOC.necesita(p), 11);
  assert.equal(g.grade({ si: [0, 2] }, p).ok, true, 'Río + Valle = 11, nadie sobra');
  assert.equal(g.grade({ si: [0, 1] }, p).ok, true, 'Río + Montaña = 12, nadie sobra');
  assert.equal(g.grade({ si: [0, 1, 4] }, p).ok, false, 'sobra la Lista del Mar');
  assert.equal(g.grade({ si: [0, 1, 4] }, { ...p, minima: false }).ok, true);
  assert.equal(g.grade({ si: [1, 2] }, p).ok, false, '9 no alcanza');
  assert.equal(SOC.necesita({ ...p, mayoria: 'calificada' }), 14);
  const q = M.juegos.find(j => j[0] === 'sc-urna' && j[1].modo === 'participa')[1];
  assert.equal(SOC.minima(q), 25, '0,6 · 25 % = 15 % ≥ 13 %; con 20 % serían 12 %');
  assert.equal(g.grade({ participacion: 30 }, q).ok, false, 'cumple pero no es lo mínimo');
  assert.equal(g.grade({ participacion: 30 }, { ...q, pide: 'valida' }).ok, true);
  assert.equal(SOC.minima({ censo: 1000, umbral: 0.4, base: 'participacion', paso: 5 }), 40);
});

test('sc-red y sc-causa: las flechas y las ramas se califican como conjuntos', () => {
  const r = GAMES['sc-red'], p = M.juegos.find(j => j[0] === 'sc-red')[1];
  assert.equal(r.grade({ en: [2, 0, 1, 3, 2], aristas: [[1, 2], [3, 1], [0, 4], [1, 0]] }, p).ok, true, 'el orden de las flechas no importa');
  assert.equal(r.grade({ en: [2, 0, 1, 3, 2], aristas: [[0, 1], [0, 4], [3, 1], [1, 2]] }, p).ok, false, 'una flecha al revés');
  const c = GAMES['sc-causa'], q = M.juegos.find(j => j[0] === 'sc-causa' && j[1].modo === 'ramas')[1];
  assert.equal(c.grade({ fill: [q.causas[1], q.causas[0], q.consecuencias[1], q.consecuencias[0]] }, q).ok, true, 'dentro de cada rama, sin orden');
});

test('iconos de hechos: catálogo con los que nombra el encargo, de trazo y dos tonos', () => {
  for (const n of ['barco', 'corona', 'pluma', 'fabrica', 'urna', 'ferrocarril', 'bandera', 'libro', 'balanza', 'mano']) assert.ok(SOC.ICONOS[n], n);
  assert.ok(Object.keys(SOC.ICONOS).length >= 30);
  assert.match(SOC.ico('barco'), /class="sc-i2"/);
  for (const [, p] of M.juegos) for (const h of p.hechos || []) if (h.icono) assert.ok(SOC.ICONOS[h.icono], `icono ${h.icono}`);
});

test('las fuentes se dibujan como objetos: cada tipo con su forma propia', () => {
  const tipos = Object.keys(SOC.TIPOS_F);
  assert.deepEqual(tipos, ['carta', 'periodico', 'caricatura', 'afiche', 'foto', 'discurso', 'constitucion']);
  const firmas = new Set(tipos.map(t => {
    const h = SOC.fuenteH({ tipo: t, titulo: 'Título', texto: ['Uno.', 'Dos.'], ficha: { autor: 'A', fecha: '1900', lugar: 'B' } });
    assert.match(h, new RegExp(`sc-fuente-d f-${t}`)); assert.ok(h.includes('Uno.') && h.includes('Dos.'), t);
    return (h.match(/class="sc-[a-z-]+/g) || []).filter(c => !/sc-(fuente-d|tipo-f|ficha-f|trozo|papel|ico|i2)\b/.test(c.slice(7))).sort().join(',');
  }));
  assert.equal(firmas.size, tipos.length, 'dos tipos se dibujan igual');
  assert.ok(!/(fill|stroke)="var\(/.test(SOC.retrato({}, 0)), 'las variables de la ropa van en style');
});

test('sin colores fijos en el kit; la hoja usa solo variables, letra de 12 px o más, y la guía conoce los juegos', () => {
  assert.ok(!/#[0-9a-f]{3,8}\b/i.test(src.replace(/url\(#\$\{id\}\)/g, '')), 'hay un color hex en el JS');
  assert.ok(!/rgba?\(|hsla?\(/i.test(src), 'hay un rgb en el JS');
  const css = fs.readFileSync(path.join(ROOT, 'css/sociales.css'), 'utf8');
  assert.ok(!/#[0-9a-f]{3,8}\b/i.test(css) && !/rgba?\(|hsla?\(/i.test(css), 'colores fijos en css/sociales.css');
  for (const m of css.matchAll(/font(?:-size)?:[^;]*?(\d+(?:\.\d+)?)px/g)) assert.ok(+m[1] >= 12, `letra de ${m[1]} px`);
  assert.match(src, /e\.clientX \/ \(typeof zk === 'function' \? zk\(\) : 1\)/, 'el fantasma se divide por zk()');
  assert.match(src, /prefers-reduced-motion/);
  const guia = fs.readFileSync(path.join(ROOT, 'js/guia.js'), 'utf8');
  for (const n of JUEGOS) assert.match(guia, new RegExp(`'${n}': \\[\\[`), `guía de ${n}`);
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.ok(html.indexOf('js/games/sc-kit.js') > html.indexOf('js/games/lc-kit.js'), 'después de lc-kit (usa LC.escena)');
});
