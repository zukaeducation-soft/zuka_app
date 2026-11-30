// Laboratorio «Rectas y planes» (spec 2026-11-30-laboratorios-virtuales-design, plan 2026-11-30-laboratorio-rectas-planes):
// cargo fijo, valor por hora y cruce de dos planes; prueba justa, las cuatro misiones, los gestos y cómo entra a la app.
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
const GAMES = get(ctx, 'GAMES'), T = get(ctx, 'TARIFAS'), GUIDES = get(ctx, 'GUIDES');
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes');
const U = C.units.find(u => u.world === 'icf-ma-lineal');
const G = () => GAMES['lab-planes'];
const labDe = () => U.labs.find(l => l.id === 'icf-lab-planes');
const mision = meta => labDe().ex.find(x => x.params.meta === meta).params;
const e = (a, x = 5, b = null) => ({ a, b, x });
const uno = (v, p) => G().grade({ ensayos: [v], concluye: null }, p).ok;

test('el costo es el cargo fijo más lo de cada hora; el cruce, donde cuestan igual', () => {
  assert.equal(T.costo([4, 2], 0), 4); assert.equal(T.costo([4, 2], 5), 14);
  assert.equal(T.cruce([16, 1], [4, 3]), 6); assert.equal(T.costo([16, 1], 6), T.costo([4, 3], 6));
  assert.equal(T.FIJOS.join(), '0,4,8,12,16,20,24'); assert.equal(T.TASAS.join(), '0,1,2,3,4'); assert.equal(T.HORAS.length, 11);
  assert.ok(T.costo([24, 4], 10) <= 70, 'todo cabe en el plano');
});

test('prueba justa del cargo fijo y del valor por hora', () => {
  const f = { meta: 'fijo' }, r = { meta: 'tasa' };
  assert.equal(T.justa([e([4, 2]), e([12, 2]), e([20, 2])], f), true);
  assert.equal(T.justa([e([4, 2]), e([12, 2]), e([20, 3])], f), false, 'cambia lo de cada hora');
  assert.equal(T.justa([e([4, 2]), e([12, 2]), e([20, 2], 6)], f), false, 'cambian las horas');
  assert.equal(T.grupo([e([0, 4], 1), e([4, 2]), e([12, 2]), e([20, 2])], f).join(), '1,2,3');
  assert.equal(T.justa([e([4, 1]), e([4, 2]), e([4, 3])], r), true);
  assert.equal(T.justa([e([4, 1]), e([8, 2]), e([4, 3])], r), false, 'cambia el cargo fijo');
  assert.equal(T.justa([e([4, 1], 0), e([4, 2], 0), e([4, 3], 0)], r), false, 'con 0 horas no se ve la diferencia');
});

test('prueba del cruce: una cotización antes, una justo en el cruce y una después', () => {
  const p = mision('cruce'), j = xs => T.justa(xs.map(x => e(p.ini.a, x, p.ini.b)), p);
  assert.equal(j([3, 6, 9]), true); assert.equal(j([0, 10, 6]), true);
  assert.equal(j([1, 2, 6]), false, 'falta después'); assert.equal(j([3, 5, 9]), false, 'falta el cruce'); assert.equal(j([6, 8, 9]), false, 'falta antes');
  assert.equal(T.grupo([3, 4, 6, 9].map(x => e(p.ini.a, x, p.ini.b)), p).join(), '1,2,3', 'de cada lado, la última');
});

test('el laboratorio cuelga de Funciones Lineales, se abre con «Comparar planes» y trae cuatro misiones completas', () => {
  const l = labDe();
  assert.equal(U.labs.length, 1);
  assert.equal(l.lab, true); assert.equal(l.llave, 'icf-ma-lineal-3');
  assert.ok(l.title && l.resumen.length > 15);
  assert.equal(l.ex.map(x => x.params.meta).join(), 'fijo,tasa,cruce,armar');
  for (const x of l.ex) {
    assert.equal(x.game, 'lab-planes');
    assert.ok(x.q.length > 30 && x.hint.length > 40 && x.explain.length > 40, x.params.meta);
    assert.ok(!/paralel|sin cambiar su inclinación|mismo punto|solo antes|12 \+ 2|4 \+ 3/.test(x.hint), `la pista regala la respuesta: ${x.params.meta}`);
  }
  const [a, b, c, d] = l.ex;
  assert.match(a.q, /3 cargos fijos/); assert.match(a.q, /por hora/); assert.match(a.q, /horas/);
  assert.match(b.q, /3 valores/); assert.match(b.q, /mismo cargo fijo/); assert.match(b.q, /más de cero/);
  assert.match(c.q, /antes/); assert.match(c.q, /justo en el cruce/); assert.match(c.q, /después/);
  assert.match(d.q, /8 horas/); assert.match(d.q, /cargo fijo menor/); assert.match(d.q, /último ensayo/);
  // No repite los planes de la lección.
  const planes = [c.params.ini.a, c.params.ini.b].map(String);
  for (const usado of ['20,2', '8,4', '4,3', '16,1', '4,2', '12,1', '3,5', '15,2']) assert.ok(!planes.includes(usado), `plan de la lección: ${usado}`);
});

test('cada misión nace sin resolver y su solución usa solo lo que se puede mover', () => {
  for (const x of labDe().ex) {
    const p = x.params, g = G(), s = g.solve(p), id = p.meta;
    assert.equal(g.xp, true);
    assert.equal(g.listo(g.ini(p), p), false, id); assert.equal(g.grade(g.ini(p), p).ok, false, id);
    assert.equal(g.listo(s, p), true, id); assert.equal(g.grade(s, p).ok, true, id);
    const sol = g.grade(s, p).solution;
    assert.ok(!/undefined|NaN|\[object/.test(sol), sol); assert.equal(get(ctx, 'texify')(sol), sol, `${id}: no se vuelve fórmula`);
    for (const v of s.ensayos) {
      for (const l of ['a', 'b']) if (v[l]) assert.ok(T.FIJOS.includes(v[l][0]) && T.TASAS.includes(v[l][1]), `${id}: ${JSON.stringify(v)}`);
      assert.ok(T.HORAS.includes(v.x), id);
      for (const l of ['a', 'b']) if (!p.usa.includes(l)) assert.equal(String(v[l]), String(p.ini[l]), `${id}: mueve un plan fijo`);
      if (!p.usa.includes('x')) assert.equal(v.x, p.ini.x, id);
    }
    if (!p.ops) assert.equal(uno(p.ini, p), false, id);
  }
});

test('para concluir hacen falta la conclusión y los ensayos', () => {
  for (const meta of ['fijo', 'tasa', 'cruce']) {
    const p = mision(meta), g = G(), s = g.solve(p);
    assert.equal(g.grade({ ...s, concluye: (p.va + 1) % p.ops.length }, p).ok, false, meta);
    const flojos = meta === 'cruce' ? [1, 2, 3].map(x => e(p.ini.a, x, p.ini.b)) : [e([0, 1]), e([4, 2]), e([8, 3])];
    assert.equal(g.listo({ concluye: p.va, ensayos: flojos }, p), true, meta);
    assert.equal(g.grade({ concluye: p.va, ensayos: flojos }, p).ok, false, meta);
  }
});

test('armar el plan B: mismo costo que A con 8 horas y menos cargo fijo, en el último ensayo', () => {
  const p = mision('armar'), A = p.ini.a, con = (b, x = 8) => e(A, x, b);
  assert.equal(T.costo(A, p.x), 28);
  assert.equal(uno(con([12, 2]), p), true); assert.equal(uno(con([4, 3]), p), true, 'otra solución');
  assert.equal(uno(con([12, 2], 3), p), false, 'hay que cotizarlo con las horas pedidas');
  assert.match(T.fallo([con([12, 2], 3)], p), /con 3 horas.*con 8/);
  assert.match(labDe().ex[3].q, /Cotízalo con \*\*8 horas\*\*/);
  assert.equal(uno(con([20, 1]), p), false, 'el cargo fijo no es menor');
  assert.equal(uno(con([8, 3]), p), false);
  assert.equal(G().grade({ ensayos: [con([12, 2]), con([8, 2])], concluye: null }, p).ok, false, 'cuenta el último');
  assert.match(T.fallo([con([24, 0])], p), /24.*no es menor que 20/);
  assert.match(T.fallo([con([8, 3])], p), /B cuesta 32.*A cuesta 28/);
});

test('el cuaderno se arma sin huecos y no repite la gráfica del plano', () => {
  for (const x of labDe().ex) {
    const p = x.params, s = G().solve(p), cols = T.columnas(p);
    assert.ok(cols.length === 4, `${p.meta}: ${cols.length} columnas`);
    s.ensayos.forEach((_, i) => { const f = T.celdas(s.ensayos, i, p); assert.equal(f.length, cols.length); assert.ok(!/undefined|NaN|null/.test(f.join()), f.join()); });
    assert.equal(T.grafica(s.ensayos, p), null);
  }
  assert.match(read('js/games/lab-kit.js'), /g \? graficaSVG/, 'el kit admite un laboratorio sin gráfica aparte');
  const p = mision('cruce');
  assert.equal([3, 6, 9].map(x => T.celdas([e(p.ini.a, x, p.ini.b)], 0, p).at(-1).replace(/<\/?b>/g, '')).join(), 'B,igual,A');
});

// El aparato sobre un dibujo de mentira.
function monta(meta = 'fijo') {
  const nodo = sel => {
    const at = { role: 'slider' };
    return { at, dataset: {}, style: {}, textContent: '', innerHTML: '', isConnected: true, classList: { add() {}, remove() {}, toggle() {} },
      setAttribute(k, v) { at[k] = String(v); }, getAttribute: k => at[k] ?? null, removeAttribute(k) { delete at[k]; },
      closest(s) { return s === sel ? this : null; }, querySelector: () => null, querySelectorAll: () => [] };
  };
  const nodos = new Map(), de = s => nodos.get(s) || (nodos.set(s, nodo(s)), nodos.get(s));
  const svg = Object.assign(nodo('.lab-svg'), { querySelector: de, addEventListener() {}, setPointerCapture() {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 340, height: 332 }) });
  const mesa = { innerHTML: '', querySelector: s => (s === '.lab-svg' ? svg : null) };
  const anotados = [];
  const ap = T.aparato(mesa, { p: mision(meta), ui: { locked: false, limpia() {} }, nota() {}, anota: v => (anotados.push(v), [...anotados]) });
  const ev = (sel, [x, y], extra) => ({ target: de(sel), pointerId: 1, clientX: x, clientY: y, preventDefault() {}, stopPropagation() {}, ...extra });
  const arrastra = (sel, a, b) => { svg.onpointerdown(ev(sel, a)); svg.onpointermove(ev(sel, b)); svg.onpointerup(ev(sel, b)); };
  const cotiza = () => svg.onkeydown(ev('.lab-medir', [170, 312], { key: 'Enter' }));
  return { ap, svg, anotados, de, ev, arrastra, cotiza, ultimo: () => { cotiza(); return anotados.at(-1); } };
}
const Y = c => 240 - c * 3, X = x => 40 + x * 28;

test('los puntos de la recta cambian el cargo fijo y el valor por hora; el marcador, las horas', () => {
  const a = monta();
  a.arrastra('.lab-pf-a.lab-asa', [X(0), Y(4)], [X(0), Y(13)]);
  assert.equal(a.ultimo().a.join(), '12,2', 'al valor más cercano');
  a.arrastra('.lab-pt-a.lab-asa', [X(5), Y(22)], [X(5), Y(31)]);
  assert.equal(a.ultimo().a.join(), '12,4');
  a.arrastra('.lab-x-k.lab-asa', [X(5), 278], [X(8) + 9, 290]);
  assert.equal(a.ultimo().x, 8);
  assert.equal(a.anotados[0].a.join(), '12,2', 'lo anotado no cambia');
});

test('cotizar: al soltar un toque quieto; deja los costos escritos y la recta anterior punteada', () => {
  const a = monta('cruce'), m = '.lab-medir';
  assert.equal(a.de('.lab-costo-a').textContent, '');
  a.svg.onpointerdown(a.ev(m, [170, 312])); a.svg.onpointercancel(a.ev(m, [170, 200]));
  assert.equal(a.anotados.length, 0);
  a.svg.onpointerdown(a.ev(m, [170, 312])); a.svg.onpointerup(a.ev(m, [170, 312]));
  assert.equal(a.anotados.length, 1);
  assert.equal(a.de('.lab-costo-a').textContent, 'A 26'); assert.equal(a.de('.lab-costo-b').textContent, 'B 18');
  const f = monta('fijo'); f.cotiza();
  f.arrastra('.lab-pf-a.lab-asa', [X(0), Y(4)], [X(0), Y(20)]); f.cotiza();
  assert.equal((f.de('.lab-sombras').innerHTML.match(/<path/g) || []).length, 1, 'queda la recta de antes');
  f.ap.limpia(); assert.equal(f.de('.lab-sombras').innerHTML, '');
});

test('el rótulo del costo no queda sobre su recta: arriba a la izquierda; con dos juntos, el otro abajo a la derecha', () => {
  const sitio = (a, l) => [+a.de(`.lab-costo-${l}`).at.x, +a.de(`.lab-costo-${l}`).at.y];
  const f = monta('fijo'); f.cotiza();   // A = 14 con 5 horas
  let [x, y] = sitio(f, 'a');
  assert.ok(x < X(5) && y < Y(14), `${x}, ${y}`);
  f.arrastra('.lab-x-k.lab-asa', [X(5), 278], [X(0), 278]); f.cotiza();   // en el borde izquierdo: abajo a la derecha
  [x, y] = sitio(f, 'a'); assert.ok(x > X(0) && y > Y(4), `${x}, ${y}`);
  const c = monta('cruce');
  c.arrastra('.lab-x-k.lab-asa', [X(2), 278], [X(6), 278]); c.cotiza();   // en el cruce los dos cuestan 22
  const [ax, ay] = sitio(c, 'a'), [bx, by] = sitio(c, 'b');
  assert.ok(Math.abs(ax - bx) > 30 && Math.abs(ay - by) > 18, `${ax},${ay} ${bx},${by}`);
  for (const [px] of [[ax], [bx]]) assert.ok(px >= 40 && px <= 316);
  assert.match(read('css/explora.css'), /\.lab-costo\s*\{[^}]*paint-order: stroke/);
});

test('con cualquier plan y hora, los rótulos de costo no se pisan ni caen sobre los números de las horas', () => {
  for (const meta of ['fijo', 'cruce', 'armar']) {
    const a = monta(meta), p = mision(meta), todos = T.FIJOS.flatMap(f => T.TASAS.map(r => [f, r]));
    const casos = meta === 'cruce' ? [p.ini] : todos.map(l => ({ ...p.ini, [meta === 'armar' ? 'b' : 'a']: l }));
    for (const caso of casos) for (const x of T.HORAS) {
      a.ap.pon([{ ...caso, x }], 0);
      const sitios = (caso.b ? ['a', 'b'] : ['a']).map(l => ({ x: +a.de(`.lab-costo-${l}`).at.x, y: +a.de(`.lab-costo-${l}`).at.y }));
      const dice = `${meta} ${JSON.stringify({ ...caso, x })} ${JSON.stringify(sitios)}`;
      for (const s of sitios) assert.ok(s.y <= 249 && s.y >= 12 && s.x >= 40 && s.x <= 316, dice);
      if (sitios.length === 2) assert.ok(Math.abs(sitios[0].x - sitios[1].x) >= 40 || Math.abs(sitios[0].y - sitios[1].y) >= 17, dice);
      // Pegado al borde derecho, el rótulo de abajo deja libre la letra de la recta.
      for (const s of sitios) if (x >= 9) assert.ok(s.x <= 300, dice);
    }
  }
});

test('las marcas y los rótulos de costo se dibujan encima de los puntos que se arrastran y no estorban el dedo', () => {
  const s = monta('armar').svg.innerHTML;
  assert.ok(s.indexOf('lab-costo-b') > s.indexOf('lab-pt-b'), 'después de las asas');
  assert.match(read('css/explora.css'), /\.lab-marca-c\s*\{[^}]*pointer-events: none/);
});

test('solo se mueve lo que la misión permite', () => {
  assert.match(read('js/games/lab-planes.js'), /usa\(l\) \? 'lab-asa'|usa\(l\)/);
  const a = monta('cruce');
  assert.ok(!/lab-pf-a lab-asa/.test(a.svg.innerHTML) && !/lab-pt-b lab-asa/.test(a.svg.innerHTML), 'en el cruce los planes son fijos');
  const b = monta('armar');
  assert.match(b.svg.innerHTML, /lab-pf-b lab-asa/); assert.ok(!/lab-pf-a lab-asa/.test(b.svg.innerHTML));
});

test('entra a la app: kit común, archivo en orden y guía', () => {
  const s = read('js/games/lab-planes.js');
  assert.match(s, /LAB\.juego\('lab-planes'/); assert.match(s, /LAB\.asas\(/);
  assert.ok(!/lab-concluye|lab-cuaderno/.test(s), 'el cuaderno y la conclusión los pone el kit');
  const at = f => html.indexOf(`src="${f}"`);
  assert.ok(at('js/games/lab-planes.js') > at('js/games/lab-kit.js'));
  assert.ok(sw.includes("'js/games/lab-planes.js'"));
  assert.ok(GUIDES['lab-planes']?.length, 'sin guía');
  assert.ok(!/TARIFAS\s*\./.test(read('js/courses/preicfes-labs.js')), 'los datos no dependen del juego');
});
