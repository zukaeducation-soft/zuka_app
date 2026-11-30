// Laboratorio «Recta de datos» (spec 2026-11-30-laboratorios-virtuales-design, plan 2026-11-30-laboratorio-recta-datos):
// media, mediana y moda, prueba justa, las cuatro misiones, los gestos y cómo entra a la app.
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
const GAMES = get(ctx, 'GAMES'), R = get(ctx, 'RECTA'), LAB = get(ctx, 'LAB'), GUIDES = get(ctx, 'GUIDES');
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes');
const U = C.units.find(u => u.world === 'icf-ma-datos');
const G = () => GAMES['lab-recta'];
const labDe = () => U.labs.find(l => l.id === 'icf-lab-recta');
const mision = meta => labDe().ex.find(x => x.params.meta === meta).params;
const t = (...d) => ({ d });
const uno = (e, p) => G().grade({ ensayos: [e], concluye: null }, p).ok;

test('media, mediana y moda de cinco datos, en cualquier orden', () => {
  assert.equal(R.N, 5); assert.equal(R.TOPE, 12);
  assert.equal(R.media([12, 2, 9, 3, 4]), 6); assert.equal(R.media([1, 2, 2, 3, 5]), 2.6);
  assert.equal(R.mediana([12, 2, 9, 3, 4]), 4);
  assert.equal(R.modas([3, 8, 3, 5, 11]).join(), '3');
  assert.equal(R.modas([3, 3, 8, 8, 1]).join(), '3,8', 'dos modas');
  assert.equal(R.modas([1, 2, 3, 4, 5]).join(), '', 'ninguna se repite');
});

test('los datos se apilan sin taparse y caben en el dibujo', () => {
  const d = [0, 12, 6, 6, 6];
  const p = d.map((_, i) => R.punto(d, i));
  for (const [x, y] of p) assert.ok(x >= 12 && x <= 328 && y >= 40 && y <= 170, `${x}, ${y}`);
  assert.equal(new Set(p.slice(2).map(q => q[0])).size, 1);
  assert.equal(new Set(p.slice(2).map(q => q[1])).size, 3, 'uno encima del otro');
  const cinco = [4, 4, 4, 4, 4].map((_, i, a) => R.punto(a, i)[1]);
  assert.ok(Math.min(...cinco) >= 40);
});

test('prueba justa del dato mayor: tres sitios, los otros cuatro quietos', () => {
  const p = { meta: 'extremo' };
  assert.equal(R.justa([t(2, 3, 4, 5, 6), t(2, 3, 4, 5, 9), t(2, 3, 4, 5, 12)], p), true);
  assert.equal(R.justa([t(2, 3, 4, 5, 6), t(9, 5, 4, 3, 2), t(2, 12, 4, 3, 5)], p), true, 'no importa cuál punto se mueva');
  assert.equal(R.justa([t(2, 3, 4, 5, 6), t(2, 3, 4, 5, 9), t(2, 3, 4, 6, 12)], p), false, 'cambian dos');
  assert.equal(R.justa([t(2, 3, 4, 5, 6), t(0, 3, 4, 5, 6), t(1, 3, 4, 5, 6)], p), false, 'se movió el menor');
  assert.equal(R.justa([t(2, 3, 4, 5, 6), t(2, 3, 4, 5, 9), t(2, 3, 4, 5, 9)], p), false, 'solo dos sitios');
  assert.equal(R.grupo([t(0, 0, 0, 0, 0), t(2, 3, 4, 5, 6), t(2, 3, 4, 5, 9), t(2, 3, 4, 5, 12)], p).join(), '1,2,3');
});

test('prueba justa de un solo dato: tres sitios y dos de ellos a 5 de distancia', () => {
  const p = { meta: 'uno' };
  assert.equal(R.justa([t(0, 4, 6, 7, 11), t(5, 4, 6, 7, 11), t(3, 4, 6, 7, 11)], p), true);
  assert.equal(R.justa([t(1, 4, 6, 7, 11), t(2, 4, 6, 7, 11), t(3, 4, 6, 7, 11)], p), false, 'ninguno a 5');
  assert.equal(R.justa([t(0, 4, 6, 7, 11), t(5, 4, 6, 7, 11), t(3, 4, 6, 7, 12)], p), false, 'cambian dos');
});

test('el laboratorio cuelga de Datos y Gráficas con cuatro misiones completas', () => {
  const l = labDe();
  assert.equal(U.labs.filter(l => l.id === 'icf-lab-recta').length, 1);
  assert.equal(l.lab, true); assert.equal(l.llave, 'icf-ma-datos-2', 'se abre con el nivel de promedio y mediana');
  assert.ok(l.title && l.resumen.length > 15);
  assert.equal(l.ex.map(x => x.params.meta).join(), 'extremo,uno,media,moda');
  for (const x of l.ex) {
    assert.equal(x.game, 'lab-recta');
    assert.ok(x.q.length > 30 && x.hint.length > 40 && x.explain.length > 40, x.params.meta);
    assert.ok(!/mediana no cambia|1 unidad|8 y 11|9 y 12/.test(x.hint), `la pista regala la respuesta: ${x.params.meta}`);
  }
  const [a, b, c, d] = l.ex;
  assert.match(a.q, /dato más grande/); assert.match(a.q, /3 sitios distintos/); assert.match(a.q, /sin mover/);
  assert.match(b.q, /un solo dato/); assert.match(b.q, /3 sitios/); assert.match(b.q, /5 unidades/);
  assert.match(c.q, /promedio sea 6/); assert.match(c.q, /mediana sea 4/); assert.match(c.q, /último ensayo/);
  assert.match(d.q, /promedio 6/); assert.match(d.q, /mediana 5/);
  assert.match(a.q + a.explain, /promedio.*\(la media\)|La media \(el promedio\)|\(o media\)/, 'las dos palabras unidas una vez');
  for (const x of l.ex.slice(1)) assert.ok(!/\b[Mm]edia\b/.test(`${x.q} ${x.hint} ${x.explain} ${(x.params.ops || []).join()} ${x.params.frase || ''}`), `${x.params.meta}: usa «promedio», como la lección`);
  assert.match(d.explain, /por encima del 5/); assert.ok(!/sin repetirse/.test(d.explain)); assert.match(d.q, /una sola moda: 3/); assert.match(d.q, /último ensayo/);
  for (const les of U.lessons) assert.ok(les.ex.length >= 7, les.id);
});

test('cada misión nace sin resolver y su solución usa datos que se pueden poner', () => {
  for (const x of labDe().ex) {
    const p = x.params, g = G(), s = g.solve(p), id = p.meta;
    assert.equal(g.xp, true);
    assert.equal(g.listo(g.ini(p), p), false, id); assert.equal(g.grade(g.ini(p), p).ok, false, id);
    assert.equal(g.listo(s, p), true, id); assert.equal(g.grade(s, p).ok, true, id);
    const sol = g.grade(s, p).solution;
    assert.ok(!/undefined|NaN|\[object/.test(sol), sol); assert.equal(get(ctx, 'texify')(sol), sol, `${id}: no se vuelve fórmula`);
    for (const e of s.ensayos) assert.ok(e.d.length === 5 && e.d.every(v => Number.isInteger(v) && v >= 0 && v <= 12), id);
    // El punto de partida no cumple ya la misión de armar.
    if (!p.ops) assert.equal(uno({ d: p.ini.d }, p), false, id);
  }
});

test('para concluir hacen falta la conclusión y los ensayos', () => {
  for (const meta of ['extremo', 'uno']) {
    const p = mision(meta), g = G(), s = g.solve(p);
    assert.equal(g.grade({ ...s, concluye: (p.va + 1) % p.ops.length }, p).ok, false, meta);
    const flojos = { concluye: p.va, ensayos: [t(1, 2, 3, 4, 5), t(2, 2, 3, 4, 6), t(3, 2, 3, 4, 7)] };
    assert.equal(g.listo(flojos, p), true, meta); assert.equal(g.grade(flojos, p).ok, false, meta);
  }
});

test('armar: cualquier conjunto que cumpla vale, en el último ensayo', () => {
  const c = mision('media'), d = mision('moda');
  assert.equal(uno(t(12, 4, 3, 9, 2), c), true); assert.equal(uno(t(4, 4, 4, 8, 10), c), true, 'otra solución');
  assert.equal(uno(t(6, 6, 6, 6, 6), c), false);
  assert.equal(uno(t(3, 3, 5, 8, 11), d), true); assert.equal(uno(t(3, 3, 5, 7, 12), d), true);
  assert.equal(uno(t(3, 3, 5, 5, 14 - 0), d), false);
  assert.equal(uno(t(2, 3, 5, 8, 12), d), false, 'sin moda 3');
  assert.equal(uno(t(3, 3, 5, 9, 9), d), false, 'dos modas');
  assert.equal(G().grade({ ensayos: [t(2, 3, 4, 9, 12), t(1, 2, 3, 4, 5)], concluye: null }, c).ok, false, 'cuenta el último');
  assert.match(R.fallo([t(1, 2, 3, 4, 5)], c), /promedio 3 y mediana 3.*promedio 6 y mediana 4/);
  assert.match(R.fallo([t(3, 3, 5, 9, 9)], d), /moda 3 y 9/);
  assert.match(R.fallo([t(1, 2, 3, 4, 5)], d), /ninguna/);
});

test('el cuaderno muestra los datos ordenados y la gráfica, las dos series', () => {
  for (const x of labDe().ex) {
    const p = x.params, s = G().solve(p), cols = R.columnas(p);
    assert.equal(cols.length, p.meta === 'moda' ? 4 : 3, p.meta);
    s.ensayos.forEach((_, i) => { const f = R.celdas(s.ensayos, i, p); assert.equal(f.length, cols.length); assert.ok(!/undefined|NaN/.test(f.join())); });
    const o = R.grafica([...s.ensayos, t(0, 0, 0, 0, 0), t(12, 12, 12, 12, 12)], p), n = s.ensayos.length + 2;
    assert.equal(o.puntos.length, 2 * n, p.meta);
    assert.equal(o.puntos.filter(q => q.serie === 'mediana').length, n);
    assert.ok(o.puntos.every(q => q.i >= 0 && q.i < n), 'cada punto sabe de qué ensayo es');
    const svg = LAB.graficaSVG({ ...o, puntos: o.puntos.map(q => ({ ...q, cls: q.serie })) });
    assert.ok(!/undefined|NaN/.test(svg)); assert.match(svg, /class="lab-punto mediana"/);
    assert.ok((svg.match(/class="lab-reja"/g) || []).length <= 6);
    const xs = o.xs.map(v => v[0]);
    for (const q of o.puntos) assert.ok(q.x >= Math.min(...xs) && q.x <= Math.max(...xs) && q.y >= 0 && q.y <= o.ymax, `${p.meta}: ${q.x}, ${q.y}`);
  }
  assert.equal(R.celdas([t(12, 2, 9, 3, 4)], 0, mision('media'))[0], '2, 3, 4, 9, 12', 'con comas: con espacios se leían pegados');
  assert.match(read('js/games/lab-kit.js'), /q\.serie/, 'el kit conserva la serie al marcar');
});

// El aparato sobre un dibujo de mentira.
function monta(meta = 'extremo') {
  const nodo = sel => {
    const at = {};
    return { at, dataset: {}, style: {}, textContent: '', innerHTML: '', isConnected: true, classList: { add() {}, remove() {}, toggle() {} },
      setAttribute(k, v) { at[k] = String(v); }, getAttribute: k => at[k] ?? null, removeAttribute(k) { delete at[k]; },
      closest(s) { return s === sel ? this : null; }, querySelector: () => null, querySelectorAll: () => [] };
  };
  const nodos = new Map(), de = s => nodos.get(s) || (nodos.set(s, nodo(s)), nodos.get(s));
  const svg = Object.assign(nodo('.lab-svg'), { querySelector: de, addEventListener() {}, setPointerCapture() {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 340, height: 276 }) });
  const mesa = { innerHTML: '', querySelector: s => (s === '.lab-svg' ? svg : null) };
  const anotados = [], notas = [];
  const ap = R.aparato(mesa, { p: mision(meta), ui: { locked: false, limpia() {} }, nota: x => notas.push(x), anota: e => (anotados.push(e), anotados) });
  const dato = i => { const x = nodo('.lab-dato'); x.dataset = { i: String(i) }; return x; };
  const ev = (target, [x, y], extra) => ({ target, pointerId: 1, clientX: x, clientY: y, preventDefault() {}, stopPropagation() {}, ...extra });
  const medir = () => svg.onkeydown(ev(de('.lab-medir'), [170, 250], { key: 'Enter' }));
  return { ap, svg, anotados, notas, de, ev, dato, medir, ultimo: () => { medir(); return anotados.at(-1); } };
}
const X = v => 26 + v * 24;

test('arrastrar un dato lo lleva al número más cercano, y se mueve el que está bajo el dedo', () => {
  const a = monta(), ini = mision('extremo').ini.d, desde = R.punto(ini, 4), arriba = a.dato(0);   // la zona de arriba puede ser de otro punto
  a.svg.onpointerdown(a.ev(arriba, desde)); a.svg.onpointermove(a.ev(arriba, [X(11) + 7, 90])); a.svg.onpointerup(a.ev(arriba, [X(11) + 7, 90]));
  assert.equal([...a.ultimo().d].sort((x, y) => x - y).join(), '2,3,4,5,11');
});

test('con el teclado: flechas de uno en uno, Inicio y Fin a los topes; los ensayos anotados no cambian', () => {
  const a = monta(), d = a.dato(0), tecla = key => a.svg.onkeydown(a.ev(d, [0, 0], { key }));
  const antes = a.ultimo();
  tecla('ArrowRight'); tecla('ArrowRight'); tecla('ArrowLeft');
  assert.equal(a.ultimo().d[0], 3); tecla('End'); assert.equal(a.ultimo().d[0], 12); tecla('Home'); assert.equal(a.ultimo().d[0], 0);
  assert.equal(antes.d[0], 2);
});

test('medir: solo al soltar un toque quieto; antes de medir no se ven los centros y al mover se ocultan', () => {
  const a = monta('moda'), m = a.de('.lab-medir');
  assert.equal(a.de('.lab-media-t').textContent, '');
  a.svg.onpointerdown(a.ev(m, [170, 250])); a.svg.onpointercancel(a.ev(m, [170, 150]));
  assert.equal(a.anotados.length, 0);
  a.svg.onpointerdown(a.ev(m, [170, 250])); a.svg.onpointerup(a.ev(m, [170, 250]));
  assert.equal(a.anotados.length, 1);
  assert.match(a.de('.lab-media-t').textContent, /promedio 6/); assert.match(a.de('.lab-mediana-t').textContent, /mediana 6/);
  assert.match(a.de('.lab-moda-t').textContent, /moda: ninguna/);
  a.svg.onkeydown(a.ev(a.dato(0), [0, 0], { key: 'ArrowRight' }));
  assert.equal(a.de('.lab-media-t').textContent, ''); assert.equal(a.de('.lab-moda-t').textContent, '');
});

test('el promedio se llama así en la columna, el aviso, la gráfica y su descripción', () => {
  const p = mision('extremo');
  assert.equal(R.columnas(p).join(), 'datos,promedio,mediana');
  const o = R.grafica([t(2, 3, 4, 5, 6)], p), svg = LAB.graficaSVG(o);
  assert.match(o.et, /● promedio/);
  assert.match(svg, /aria-label="Gráfica del promedio y la mediana de cada ensayo"/);
  assert.ok(!/aria-label="[^"]*[●○]/.test(svg), 'los símbolos no se leen en voz alta');
  const a = monta('extremo'); a.medir();
  assert.match(a.notas.at(-1), /promedio 4 y mediana 4/);
});

test('el botón y la guía no prometen una moda que no sale', () => {
  const s = read('js/games/lab-recta.js');
  assert.match(s, /aria-label="Medir promedio\$\{p\.meta === 'moda' \? ', mediana y moda' : ' y mediana'\}"/);
  assert.match(GUIDES['lab-recta'][1][1], /centros/);
});

test('el aro de la moda queda centrado en su pila y no se cruza con el del número vecino', () => {
  const a = monta('moda'), tecla = (i, key) => a.svg.onkeydown(a.ev(a.dato(i), [0, 0], { key }));
  [3, 3, 4, 4, 9].forEach((v, i) => { tecla(i, 'Home'); for (let k = 0; k < v; k++) tecla(i, 'ArrowRight'); });
  a.medir();
  const d = a.de('.lab-moda-r').at.d, aros = [...d.matchAll(/M(\d+) (\d+) a(\d+) \d+ 0 0 1 (\d+) 0 V(\d+)/g)].map(m => m.slice(1).map(Number));
  assert.equal(aros.length, 2, d);
  for (const [x, arriba, r, ancho, abajo] of aros) {
    assert.equal(arriba, R.punto([3, 3], 1)[1], 'sube hasta el centro del dato de arriba');
    assert.equal(abajo, R.punto([3], 0)[1]); assert.ok(r <= 12 && ancho === 2 * r, `${r} ${ancho}`);
  }
  assert.ok(aros[0][0] + aros[0][3] <= aros[1][0], 'no se cruzan');
});

test('los laboratorios que acompañan la segunda lección se abren con ella', () => {
  const llaves = Object.fromEntries(C.units.flatMap(u => u.labs || []).map(l => [l.id, l.llave]));
  assert.equal(llaves['icf-lab-disolucion'], 'icf-cn-gases-2'); assert.equal(llaves['icf-lab-empuje'], 'icf-cn-movimiento-2');
  assert.equal(llaves['icf-lab-piston'], 'icf-cn-gases-1'); assert.equal(llaves['icf-lab-circuito'], 'icf-cn-electrico-1');
  const app = read('js/app.js');
  assert.match(app, /u\.lessons\.find\(x => x\.id === l\.llave\)/, 'el camino mira el nivel de la llave');
  assert.ok(!/isUnlocked\(c, u\.lessons\[0\]\)\) return toast/.test(app));
});

test('entra a la app: kit común, archivo en orden y guía', () => {
  const s = read('js/games/lab-recta.js');
  assert.match(s, /LAB\.juego\('lab-recta'/); assert.match(s, /LAB\.asas\(/);
  assert.ok(!/lab-concluye|lab-cuaderno/.test(s), 'el cuaderno y la conclusión los pone el kit');
  const at = f => html.indexOf(`src="${f}"`);
  assert.ok(at('js/games/lab-recta.js') > at('js/games/lab-kit.js'));
  assert.ok(sw.includes("'js/games/lab-recta.js'"));
  assert.ok(GUIDES['lab-recta']?.length, 'sin guía');
  assert.ok(!/RECTA\s*\./.test(read('js/courses/preicfes-labs.js')), 'los datos no dependen del juego');
});
