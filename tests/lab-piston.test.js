// Laboratorio del pistón de gas (spec 2026-11-30-laboratorios-virtuales-design, plan 2026-11-30-laboratorio-piston):
// gas ideal, prueba justa, las cuatro misiones y cómo entra a la app.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const html = read('index.html'), sw = require('./load').shell();
const all = require('./load').enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...all, ...exp]);
const GAMES = get(ctx, 'GAMES'), P = get(ctx, 'PISTON'), LAB = get(ctx, 'LAB'), GUIDES = get(ctx, 'GUIDES');
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes');
const U = C.units.find(u => u.world === 'icf-cn-gases');
const G = () => GAMES['lab-piston'];
const labDe = () => U.labs.find(l => l.id === 'icf-lab-piston');
const mision = meta => labDe().ex.find(x => x.params.meta === meta).params;
const gas = (V, T = 300, n = 20) => ({ V, n, T });
const uno = (e, p) => G().grade({ ensayos: [e], concluye: null }, p).ok;

test('gas ideal: la presión sube con las partículas y los kelvin, y baja con el volumen', () => {
  assert.equal(P.presion(gas(6)), 2); assert.equal(P.presion(gas(3)), 4, 'la mitad del volumen, el doble de presión');
  assert.equal(P.presion(gas(4)), 3); assert.equal(P.presion(gas(6, 450)), 3, 'calentar y agrandar en la misma proporción');
  assert.equal(P.presion(gas(6, 600)), 4, 'el doble de kelvin, el doble de presión');
  assert.equal(P.presion(gas(4, 300, 30)), 4.5); assert.equal(P.presion(gas(4, 300, 10)), 1.5, 'el triple de partículas, el triple');
  assert.equal(P.presion(gas(7, 300)), 1.71, 'a dos decimales');
  assert.equal(P.VOL.join(), '2,3,4,5,6,7,8'); assert.equal(P.PART.join(), '10,20,30');
  assert.equal(P.TEMPS.join(), '200,250,300,350,400,450,500,550,600');
});

test('prueba justa del volumen: tres distintos, uno el doble de otro y lo demás igual', () => {
  const p = { meta: 'V' };
  assert.equal(P.justa([gas(3), gas(4), gas(6)], p), true);
  assert.equal(P.justa([gas(3), gas(4), gas(5)], p), false, 'no hay un par «el doble»');
  assert.equal(P.justa([gas(3), gas(6), gas(6)], p), false, 'faltan volúmenes distintos');
  assert.equal(P.justa([gas(3), gas(4), gas(6, 450)], p), false, 'cambia la temperatura');
  assert.equal(P.justa([gas(3), gas(4), gas(6, 300, 30)], p), false, 'cambian las partículas');
  assert.equal(P.grupo([gas(8, 600), gas(2), gas(3), gas(4)], p).join(), '1,2,3', 'marca solo los ensayos justos');
});

test('prueba justa de la temperatura y de las partículas', () => {
  const t = { meta: 'T' }, n = { meta: 'n' };
  assert.equal(P.justa([gas(6, 300), gas(6, 450), gas(6, 600)], t), true);
  assert.equal(P.justa([gas(6, 300), gas(6, 350), gas(6, 400)], t), false, 'sin el doble en kelvin');
  assert.equal(P.justa([gas(6, 300), gas(5, 450), gas(6, 600)], t), false, 'cambia el volumen');
  assert.equal(P.justa([gas(4, 300, 10), gas(4, 300, 20), gas(4, 300, 30)], n), true);
  assert.equal(P.justa([gas(4, 300, 10), gas(4, 300, 30)], n), false);
  assert.equal(P.justa([gas(4, 300, 10), gas(4, 400, 20), gas(4, 300, 30)], n), false, 'cambia la temperatura');
});

test('el laboratorio cuelga de Gases y Disoluciones, antes del de disoluciones, con cuatro misiones completas', () => {
  assert.equal(U.labs.map(l => l.id).join(), 'icf-lab-piston,icf-lab-disolucion');
  const l = labDe();
  assert.equal(l.lab, true); assert.equal(l.llave, U.lessons[0].id);
  assert.ok(l.title && l.resumen.length > 15);
  assert.equal(l.ex.map(x => x.params.meta).join(), 'V,T,n,charles');
  for (const x of l.ex) {
    assert.equal(x.game, 'lab-piston');
    assert.ok(x.q.length > 30 && x.hint.length > 40 && x.explain.length > 40, x.params.meta);
    assert.ok(!/se duplica|el triple|6 L/.test(x.hint), `la pista regala la respuesta: ${x.params.meta}`);
  }
  assert.match(l.ex[0].q, /3 volúmenes distintos/); assert.match(l.ex[0].q, /el doble/);
  assert.match(l.ex[1].q, /3 temperaturas distintas/); assert.match(l.ex[1].q, /kelvin/); assert.match(l.ex[1].q, /el doble/);
  assert.match(l.ex[2].q, /3 cantidades de partículas/);
  assert.match(l.ex[1].q, /temperatura/); assert.ok(!/calor/.test(l.ex[1].q), 'temperatura no es calor');
  assert.equal(l.ex[2].params.ops[l.ex[2].params.va], 'el triple', '«tres veces mayor» admite dos lecturas');
  assert.match(l.ex[3].q, /último ensayo/); assert.match(l.ex[3].q, /3 atm/);
  for (const les of U.lessons) assert.equal(les.ex.length, 7, les.id);
});

test('cada misión nace sin resolver y su solución usa solo lo que el aparato deja poner', () => {
  for (const x of labDe().ex) {
    const p = x.params, g = G(), s = g.solve(p), id = p.meta;
    assert.equal(g.xp, true);
    assert.equal(g.listo(g.ini(p), p), false, id); assert.equal(g.grade(g.ini(p), p).ok, false, id);
    assert.equal(g.listo(s, p), true, id); assert.equal(g.grade(s, p).ok, true, id);
    assert.ok(!/undefined|NaN|\[object/.test(g.grade(s, p).solution), g.grade(s, p).solution);
    for (const e of s.ensayos) {
      assert.ok(P.VOL.includes(e.V) && P.TEMPS.includes(e.T) && P.PART.includes(e.n), `${id}: ${JSON.stringify(e)}`);
      for (const k of ['V', 'n', 'T']) if (!p.usa.includes(k)) assert.equal(e[k], p.ini[k], `${id}: usa un control escondido`);
    }
  }
});

test('para concluir hacen falta la conclusión y los ensayos', () => {
  for (const meta of ['V', 'T', 'n']) {
    const p = mision(meta), g = G(), s = g.solve(p);
    assert.equal(g.grade({ ...s, concluye: (p.va + 1) % p.ops.length }, p).ok, false, meta);
    const flojos = { concluye: p.va, ensayos: [{ ...p.ini, V: 4 }, { ...p.ini, V: 5 }, { ...p.ini, V: 6, T: 400 }] };
    assert.equal(g.listo(flojos, p), true, meta); assert.equal(g.grade(flojos, p).ok, false, meta);
  }
});

test('misma presión al calentar: solo valen 6 L a 450 K, en el último ensayo', () => {
  const p = mision('charles');
  assert.equal(P.presion(p.ini), 3, 'el enunciado dice 3 atm');
  assert.equal(uno(gas(6, 450), p), true);
  assert.equal(uno(gas(4, 450), p), false, 'la presión subió');
  assert.equal(uno(gas(4, 300), p), false, 'sin calentar');
  assert.equal(uno(gas(8, 600), p), false, 'la misma presión, pero a otra temperatura');
  assert.equal(G().grade({ ensayos: [gas(6, 450), gas(5, 450)], concluye: null }, p).ok, false, 'cuenta el último');
  assert.equal(G().grade({ ensayos: [gas(5, 450), gas(6, 450)], concluye: null }, p).ok, true);
});

test('al fallar la misión de armar, el aviso dice qué le faltó al último ensayo', () => {
  const p = mision('charles');
  assert.match(P.fallo([gas(5, 400)], p), /450 K.*400 K/);
  assert.match(P.fallo([gas(5, 450)], p), /3\.6 atm/);
});

test('el cuaderno y la gráfica de cada misión se arman sin huecos y todo cabe', () => {
  for (const x of labDe().ex) {
    const p = x.params, s = G().solve(p), cols = P.columnas(p);
    assert.equal(cols.length, p.usa.includes('n') ? 4 : 3, p.meta);
    s.ensayos.forEach((_, i) => { const c = P.celdas(s.ensayos, i, p); assert.equal(c.length, cols.length, p.meta); assert.ok(!/undefined|NaN/.test(c.join())); });
    const o = P.grafica(s.ensayos, p), svg = LAB.graficaSVG(o);
    assert.ok(!/undefined|NaN/.test(svg), `${p.meta}: ${svg.slice(0, 200)}`);
    assert.ok((svg.match(/class="lab-reja"/g) || []).length <= 6, `${p.meta}: demasiadas rayas`);
  }
  assert.ok(P.grafica([gas(4)], mision('charles')).banda, 'la meta se ve en la gráfica');
  // La presión más alta posible cabe en la gráfica y en el manómetro.
  const tope = gas(2, 600, 30), o = P.grafica([tope], mision('V'));
  assert.ok(o.ymax >= P.presion(tope));
  assert.equal(P.angulo(0), -120); assert.equal(P.angulo(P.presion(tope)), 120);
});

test('en la gráfica de la temperatura se ve la proporción desde cero', () => {
  assert.equal(P.grafica([], mision('T')).xs[0][0], 0);
});

test('las partículas van igual de rápido con cualquier volumen: en menos espacio chocan más seguido', () => {
  // avance = cuánto de la caja recorre en un rato; multiplicado por el largo de la caja son píxeles.
  assert.ok(Math.abs(P.avance(1, 300, 88) * 88 - P.avance(1, 300, 176) * 176) < 1e-9, 'la rapidez no depende del volumen');
  assert.ok(Math.abs(P.avance(1, 300, 88) - 2 * P.avance(1, 300, 176)) < 1e-9, 'a la mitad del volumen, el doble de choques');
  assert.ok(Math.abs(P.avance(1, 600, 88) / P.avance(1, 300, 88) - Math.SQRT2) < 1e-9, 'más rápido cuanto más caliente');
});

// El aparato sobre un dibujo de mentira: lo justo para tocar «Medir» y ver qué se anota. La animación nunca avanza.
function monta(meta = 'V') {
  const nodo = sel => {
    const at = { role: 'slider' };
    return { at, style: {}, textContent: '', innerHTML: '', isConnected: true, classList: { add() {}, remove() {}, toggle() {} },
      setAttribute(k, v) { at[k] = String(v); }, getAttribute: k => at[k] ?? null, removeAttribute(k) { delete at[k]; },
      closest(s) { return s === sel ? this : null; }, querySelectorAll: () => [] };
  };
  const nodos = new Map(), de = s => nodos.get(s) || (nodos.set(s, nodo(s)), nodos.get(s));
  const bolas = Array.from({ length: 30 }, () => nodo('.lab-particula'));
  const svg = Object.assign(nodo('.lab-svg'), { querySelector: de, querySelectorAll: s => (s === '.lab-particula' ? bolas : []),
    addEventListener() {}, setPointerCapture() {}, getBoundingClientRect: () => ({ left: 0, top: 0, width: 340, height: 308 }) });
  const mesa = { innerHTML: '', querySelector: s => (s === '.lab-svg' ? svg : null) };
  ctx.requestAnimationFrame = () => 1; ctx.cancelAnimationFrame = () => {};
  const anotados = [];
  const ap = P.aparato(mesa, { p: mision(meta), ui: { locked: false, limpia() {} }, nota() {}, anota: e => (anotados.push({ ...e }), anotados) });
  const ev = (y, extra) => ({ target: de('.lab-medir'), pointerId: 1, clientX: 278, clientY: y, preventDefault() {}, stopPropagation() {}, ...extra });
  return { ap, svg, anotados, de, ev };
}

test('medir: se anota al soltar un toque, no al apoyar el dedo para desplazar la página', () => {
  const a = monta();
  a.svg.onpointerdown(a.ev(215)); assert.equal(a.anotados.length, 0, 'apoyar el dedo todavía no mide');
  a.svg.onpointerup(a.ev(215)); assert.equal(a.anotados.length, 1);
  const b = monta();
  b.svg.onpointerdown(b.ev(215)); b.svg.onpointercancel(b.ev(150));
  assert.equal(b.anotados.length, 0, 'el navegador se llevó el gesto para desplazar');
  const c = monta();
  c.svg.onpointerdown(c.ev(215)); c.svg.onpointerup(c.ev(150));
  assert.equal(c.anotados.length, 0, 'arrastrar no es tocar');
});

test('medir: el ensayo queda anotado de una vez y «Comprobar» a media aguja no deja una lectura falsa', () => {
  const a = monta(), enter = () => a.svg.onkeydown(a.ev(215, { key: 'Enter' }));
  enter();
  assert.equal(a.anotados.length, 1, 'no hay medidas pendientes que se puedan perder');
  assert.equal(a.de('.lab-presion').textContent, '1.5 atm', 'el número se escribe una sola vez');
  enter();
  assert.equal(a.anotados.length, 1, 'tocar mientras la aguja se mueve solo la lleva a su sitio');
  const enSuSitio = m => m.de('.lab-aguja').at.transform.startsWith(`rotate(${P.angulo(1.5)} `);
  assert.ok(enSuSitio(a), a.de('.lab-aguja').at.transform);
  const b = monta();
  b.svg.onkeydown(b.ev(215, { key: 'Enter' }));
  assert.ok(!enSuSitio(b), 'la aguja sale desde cero');
  b.ap.cierra();
  assert.ok(enSuSitio(b), b.de('.lab-aguja').at.transform);
  assert.equal(b.de('.lab-presion').textContent, '1.5 atm');
});

test('las partículas rebotan dentro del cilindro', () => {
  const cerca = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} no es ${b}`);
  cerca(P.rebote(0.3), 0.3); cerca(P.rebote(1.4), 0.6); cerca(P.rebote(2.5), 0.5); cerca(P.rebote(-0.2), 0.2);
  for (let a = -5; a < 5; a += 0.137) assert.ok(P.rebote(a) >= 0 && P.rebote(a) <= 1, `${a}`);
});

test('entra a la app: kit común, archivo en orden y guía', () => {
  const t = read('js/games/lab-piston.js');
  assert.match(t, /LAB\.juego\('lab-piston'/); assert.match(t, /LAB\.asas\(/);
  assert.ok(!/lab-concluye|lab-cuaderno/.test(t), 'el cuaderno y la conclusión los pone el kit');
  assert.match(t, /ui\.limpia\(/, 'la animación se detiene al salir');
  const at = f => html.indexOf(`src="${f}"`);
  assert.ok(at('js/games/lab-piston.js') > at('js/games/lab-kit.js'));
  assert.ok(sw.includes("'js/games/lab-piston.js'"));
  assert.ok(GUIDES['lab-piston']?.length, 'sin guía');
});
