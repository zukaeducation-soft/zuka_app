// Laboratorio «Doble recta numérica» (spec 2026-11-30-laboratorios-virtuales-design, plan 2026-11-30-laboratorio-doble-recta):
// proporción directa, precio por unidad y velocidad; prueba justa, las cuatro misiones, los gestos y cómo entra a la app.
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
const GAMES = get(ctx, 'GAMES'), D = get(ctx, 'DOBLE'), GUIDES = get(ctx, 'GUIDES');
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes');
const U = C.units.find(u => u.world === 'icf-ma-proporcion');
const G = () => GAMES['lab-doble'];
const labDe = () => U.labs.find(l => l.id === 'icf-lab-doble');
const mision = meta => labDe().ex.find(x => x.params.meta === meta).params;
const m = (q, t = 'A') => ({ t, q });
const uno = (v, p) => G().grade({ ensayos: [v], concluye: null }, p).ok;

test('lo de abajo es proporcional a lo de arriba, con el dato conocido de cada cosa', () => {
  assert.equal(D.valor('A', 4), 14); assert.equal(D.valor('A', 1), 3.5); assert.equal(D.valor('A', 10), 35); assert.equal(D.valor('A', 0), 0);
  assert.equal(D.valor('B', 5), 16); assert.equal(D.valor('B', 6), 19.2); assert.ok(D.valor('B', 5) > D.valor('A', 4), 'el paquete de B cuesta más');
  assert.ok(D.valor('B', 1) < D.valor('A', 1), 'y cada kilo, menos');
  assert.equal(D.valor('bus', 2.5), 120); assert.equal(D.valor('bus', 3.5), 168); assert.equal(D.valor('bus', 1), 48);
  assert.equal(D.pasos('A').length, 13); assert.equal(D.pasos('bus').length, 13); assert.equal(D.pasos('bus')[7], 3.5);
});

test('prueba justa del doble: tres cantidades de la misma tienda, una el doble de otra', () => {
  const p = { meta: 'doble' };
  assert.equal(D.justa([m(2), m(3), m(4)], p), true);
  assert.equal(D.justa([m(2), m(3), m(5)], p), false, 'sin el par «el doble»');
  assert.equal(D.justa([m(0), m(2), m(4)], p), false, 'el cero no cuenta');
  assert.equal(D.justa([m(2), m(3), m(4, 'B')], p), false, 'de otra tienda');
  assert.equal(D.grupo([m(9, 'B'), m(2), m(3), m(4)], p).join(), '1,2,3');
});

test('prueba justa de las tiendas: dos cantidades, cada una medida en las dos', () => {
  const p = { meta: 'tiendas' };
  assert.equal(D.justa([m(6), m(6, 'B'), m(12), m(12, 'B')], p), true);
  assert.equal(D.justa([m(6), m(6, 'B'), m(12)], p), false, 'solo una cantidad en las dos');
  assert.equal(D.justa([m(4), m(6, 'B'), m(8), m(12, 'B')], p), false, 'ninguna cantidad repetida');
  assert.equal(D.justa([m(0), m(0, 'B'), m(6), m(6, 'B')], p), false, 'con cero kilos no se compara');
  assert.equal(D.grupo([m(3), m(6), m(6, 'B'), m(12), m(12, 'B')], p).join(), '1,2,3,4');
});

test('el laboratorio cuelga de Proporciones y Porcentajes, se abre con «Tasas» y trae cuatro misiones completas', () => {
  const l = labDe();
  assert.equal(U.labs.length, 1);
  assert.equal(l.lab, true); assert.equal(l.llave, 'icf-ma-proporcion-4');
  assert.ok(l.title && l.resumen.length > 15);
  assert.equal(l.ex.map(x => x.params.meta).join(), 'doble,tiendas,compra,bus');
  for (const x of l.ex) {
    assert.equal(x.game, 'lab-doble');
    assert.ok(x.q.length > 30 && x.hint.length > 40 && x.explain.length > 40, x.params.meta);
    assert.ok(!/es el doble|tienda B sale|más barato en B|\b10 kg|3\.5 horas/.test(x.hint), `la pista regala la respuesta: ${x.params.meta}`);
  }
  const [a, b, c, d] = l.ex;
  assert.match(a.q, /3 cantidades distintas/); assert.match(a.q, /el doble/); assert.match(a.q, /más de cero/); assert.match(a.q, /4 kg.*14 mil/);
  assert.match(b.q, /dos cantidades/); assert.match(b.q, /las dos tiendas/); assert.match(b.q, /más de cero/); assert.match(b.q, /4 kg por 14 mil/); assert.match(b.q, /5 kg por 16 mil/);
  assert.match(c.q, /35 mil/); assert.match(c.q, /último ensayo/); assert.match(c.q, /4 kg.*14 mil/);
  assert.match(d.q, /120 km/); assert.match(d.q, /dos horas y media/); assert.match(d.q, /168 km/); assert.match(d.q, /último ensayo/);
  for (const x of [c, d]) { assert.match(x.q, /Marcar/); assert.match(x.q, /al comprobar/); }
});

test('cada misión nace sin resolver y su solución usa solo lo que se puede mover', () => {
  for (const x of labDe().ex) {
    const p = x.params, g = G(), s = g.solve(p), id = p.meta;
    assert.equal(g.xp, true);
    assert.equal(g.listo(g.ini(p), p), false, id); assert.equal(g.grade(g.ini(p), p).ok, false, id);
    assert.equal(g.listo(s, p), true, id); assert.equal(g.grade(s, p).ok, true, id);
    const sol = g.grade(s, p).solution;
    assert.ok(!/undefined|NaN|\[object/.test(sol), sol); assert.equal(get(ctx, 'texify')(sol), sol, `${id}: no se vuelve fórmula`);
    for (const e of s.ensayos) {
      assert.ok(D.pasos(e.t).includes(e.q), `${id}: ${JSON.stringify(e)}`);
      if (!p.usa.includes('t')) assert.equal(e.t, p.ini.t, id);
    }
    if (!p.ops) assert.equal(uno(p.ini, p), false, id);
  }
});

test('para concluir hacen falta la conclusión y los ensayos', () => {
  for (const meta of ['doble', 'tiendas']) {
    const p = mision(meta), g = G(), s = g.solve(p);
    assert.equal(g.grade({ ...s, concluye: (p.va + 1) % p.ops.length }, p).ok, false, meta);
    const flojos = { concluye: p.va, ensayos: [m(1), m(3), m(5)] };
    assert.equal(g.listo(flojos, p), true, meta); assert.equal(g.grade(flojos, p).ok, false, meta);
  }
});

test('armar: la cantidad justa, en el último ensayo', () => {
  const c = mision('compra'), b = mision('bus'), bus = q => m(q, 'bus');
  assert.equal(uno(m(10), c), true); assert.equal(uno(m(9), c), false); assert.equal(uno(m(10, 'B'), c), false);
  assert.equal(uno(bus(3.5), b), true); assert.equal(uno(bus(3), b), false);
  assert.equal(G().grade({ ensayos: [m(10), m(8)], concluye: null }, c).ok, false, 'cuenta el último');
  assert.match(D.fallo([m(8)], c), /28 mil.*35 mil/);
  assert.match(D.fallo([bus(3)], b), /144 km.*168 km/);
  assert.match(D.fallo([bus(1)], b), /En 1 hora el bus/);
});

test('el cuaderno se arma sin huecos y las rectas hacen de gráfica', () => {
  for (const x of labDe().ex) {
    const p = x.params, s = G().solve(p), cols = D.columnas(p);
    assert.equal(cols.length, p.meta === 'tiendas' ? 3 : 2, p.meta);
    s.ensayos.forEach((_, i) => { const f = D.celdas(s.ensayos, i, p); assert.equal(f.length, cols.length); assert.ok(!/undefined|NaN|null/.test(f.join()), f.join()); });
    assert.equal(D.grafica(s.ensayos, p), null);
  }
});

// El aparato sobre un dibujo de mentira.
function monta(meta = 'doble') {
  const nodo = sel => {
    const at = { role: 'slider' };
    return { at, dataset: {}, style: {}, textContent: '', innerHTML: '', isConnected: true, classList: { add() {}, remove() {}, toggle() {} },
      setAttribute(k, v) { at[k] = String(v); }, getAttribute: k => at[k] ?? null, removeAttribute(k) { delete at[k]; },
      closest(s) { return s === sel ? this : null; }, querySelector: () => null, querySelectorAll: () => [] };
  };
  const nodos = new Map(), de = s => nodos.get(s) || (nodos.set(s, nodo(s)), nodos.get(s));
  const svg = Object.assign(nodo('.lab-svg'), { querySelector: de, addEventListener() {}, setPointerCapture() {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 340, height: 214 }) });
  const mesa = { innerHTML: '', querySelector: s => (s === '.lab-svg' ? svg : null) };
  const anotados = [];
  const ui = { locked: false, limpia() {} }, notas = [];
  const ap = D.aparato(mesa, { p: mision(meta), ui, nota: t => notas.push(t), anota: v => (anotados.push(v), [...anotados]) });
  const ev = (sel, [x, y], extra) => ({ target: de(sel), pointerId: 1, clientX: x, clientY: y, preventDefault() {}, stopPropagation() {}, ...extra });
  const arrastra = (a, b) => { svg.onpointerdown(ev('.lab-dq.lab-asa', a)); svg.onpointermove(ev('.lab-dq.lab-asa', b)); svg.onpointerup(ev('.lab-dq.lab-asa', b)); };
  const tecla = key => svg.onkeydown(ev('.lab-dq.lab-asa', [0, 0], { key }));
  const mide = () => svg.onkeydown(ev('.lab-medir', [170, 192], { key: 'Enter' }));
  return { ap, ui, notas, svg, mesa, anotados, de, ev, arrastra, tecla, mide, ultimo: () => { mide(); return anotados.at(-1); } };
}
const X = (q, max = 12) => 24 + q / max * 292;

test('el marcador va a la cantidad más cercana, con el dedo o el teclado, y lo anotado no cambia', () => {
  const a = monta();
  a.arrastra([X(1), 60], [X(8) + 9, 90]);
  assert.equal(a.ultimo().q, 8);
  a.tecla('ArrowRight'); assert.equal(a.ultimo().q, 9); a.tecla('End'); assert.equal(a.ultimo().q, 12); a.tecla('Home'); assert.equal(a.ultimo().q, 0);
  assert.equal(a.anotados[0].q, 8);
  const b = monta('bus'); b.arrastra([X(1, 6), 60], [X(3.5, 6) - 4, 60]);
  assert.equal(b.ultimo().q, 3.5);
});

test('antes de medir no se ve lo de abajo; al medir sale, al mover se esconde y quedan los puntos anteriores', () => {
  const a = monta();
  assert.equal(a.de('.lab-dv').textContent, '');
  a.arrastra([X(1), 60], [X(8), 60]); assert.equal(a.de('.lab-dv').textContent, '');
  const medir = '.lab-medir';
  a.svg.onpointerdown(a.ev(medir, [170, 192])); a.svg.onpointercancel(a.ev(medir, [170, 90]));
  assert.equal(a.anotados.length, 0);
  a.svg.onpointerdown(a.ev(medir, [170, 192])); a.svg.onpointerup(a.ev(medir, [170, 192]));
  assert.equal(a.anotados.length, 1); assert.equal(a.de('.lab-dv').textContent, '28 mil');
  a.tecla('ArrowLeft'); assert.equal(a.de('.lab-dv').textContent, '');
  assert.equal((a.de('.lab-dantes').innerHTML.match(/<circle/g) || []).length, 2, 'un punto en cada recta');
  assert.ok(a.svg.innerHTML.indexOf('lab-dhilo') < a.svg.innerHTML.indexOf('lab-dmarcas'), 'la raya de lo medido pasa por detrás de los números');
  a.ap.limpia(); assert.equal(a.de('.lab-dantes').innerHTML, '');
  // En el dibujo solo está escrito el dato conocido: ningún otro número abajo.
  const abajo = [...a.svg.innerHTML.matchAll(/class="lab-dconocido-v"[^>]*>([^<]*)</g)].map(x => x[1]);
  assert.equal(abajo.length, 1);
});

test('al cambiar de tienda cambia el dato conocido y las dos fichas dicen su paquete', () => {
  const a = monta('tiendas');
  assert.match(a.mesa.innerHTML, /4 kg por 14 mil/); assert.match(a.mesa.innerHTML, /5 kg por 16 mil/);
  assert.equal(a.de('.lab-dtitulo').textContent, 'Tienda A: 4 kg por 14 mil');
  a.ap.pon([m(6, 'B')], 0);
  assert.equal(a.de('.lab-dtitulo').textContent, 'Tienda B: 5 kg por 16 mil'); assert.equal(a.de('.lab-dv').textContent, '19.2 mil');
});

test('los rótulos caben en los extremos y el valor medido no pisa el dato conocido', () => {
  for (const meta of ['doble', 'tiendas', 'compra', 'bus']) {
    const a = monta(meta), p = mision(meta), cosas = p.usa.includes('t') ? ['A', 'B'] : [p.ini.t];
    for (const t of cosas) for (const q of D.pasos(t)) {
      a.ap.pon([{ t, q }], 0);
      for (const sel of ['.lab-dv', '.lab-dq-t']) { const x = +a.de(sel).at.x; assert.ok(x >= 30 && x <= 310, `${meta} ${t} ${q} ${sel}: ${x}`); }
      assert.ok(Math.abs(+a.de('.lab-dv').at.y - +a.de('.lab-dconocido-v').at.y) >= 16, 'en renglones distintos');
    }
  }
});

test('la respuesta nombra la tienda con su letra y los números de arriba quedan libres del marcador', () => {
  assert.match(D.texto(mision('compra')), /en la tienda A:/);
  const a = monta('doble');
  const marcas = a.de('.lab-dmarcas').innerHTML;
  const y = [...marcas.matchAll(/<text class="lab-lb" x="[\d.]+" y="(\d+)">/g)].map(m => +m[1])[0];
  assert.ok(y - 62 >= 27, `número a ${y - 62} de la recta: el marcador (radio 11) lo toca`);
  assert.match(read('css/explora.css'), /\.lab-dmarcas text\s*\{[^}]*paint-order: stroke/, 'la raya del dato conocido no los cruza');
});

test('en las misiones de armar no se puede tantear: el valor sale al comprobar', () => {
  for (const meta of ['compra', 'bus']) {
    const p = mision(meta), a = monta(meta);
    a.tecla('ArrowRight'); a.mide();
    assert.equal(a.de('.lab-dv').textContent, '¿?', meta);
    assert.ok(!/\d+(\.\d+)? (mil|km)/.test(a.notas.at(-1)), a.notas.at(-1));
    assert.match(a.svg.innerHTML, />Marcar</);
    const antes = D.celdas(a.anotados, 0, p, false).at(-1), despues = D.celdas(a.anotados, 0, p, true).at(-1);
    assert.match(antes, /¿\?/); assert.match(despues, /(mil|km)/);
    a.ui.locked = true; a.ap.cierra();
    assert.match(a.de('.lab-dv').textContent, /(mil|km)$/, 'al comprobar se ve');
  }
  const d = monta('doble'); d.mide();
  assert.match(d.de('.lab-dv').textContent, /mil$/); assert.match(d.svg.innerHTML, />Medir</);
  assert.match(read('js/games/lab-kit.js'), /d\.celdas\(ensayos, i, p, ui\.locked\)/);
});

test('los mensajes dicen lo que pasó en cada misión', () => {
  const s = read('js/games/lab-doble.js');
  assert.ok(!/de la misma tienda/.test(s), 'la misión del doble no deja escoger tienda');
  assert.match(s, /acierto:/); assert.match(read('js/games/lab-kit.js'), /d\.acierto\?\.\(p\)/);
  assert.ok(!/quedan alineados\. Eso es/.test(labDe().ex[0].explain)); assert.match(labDe().ex[0].explain, /cada kilo no cambia/);
  assert.match(GUIDES['lab-doble'][0][1], /ficha/);
});

test('entra a la app: kit común, archivo en orden y guía', () => {
  const s = read('js/games/lab-doble.js');
  assert.match(s, /LAB\.juego\('lab-doble'/); assert.match(s, /LAB\.asas\(/);
  assert.ok(!/lab-concluye|lab-cuaderno/.test(s), 'el cuaderno y la conclusión los pone el kit');
  const at = f => html.indexOf(`src="${f}"`);
  assert.ok(at('js/games/lab-doble.js') > at('js/games/lab-kit.js'));
  assert.ok(sw.includes("'js/games/lab-doble.js'"));
  assert.ok(GUIDES['lab-doble']?.length, 'sin guía');
  assert.ok(!/DOBLE\s*\./.test(read('js/courses/preicfes-labs.js')), 'los datos no dependen del juego');
});
