// Laboratorio «Empujar y rozar» (spec 2026-11-30-laboratorios-virtuales-design, plan 2026-11-30-laboratorio-empuje):
// fuerza neta y roce, prueba justa, las cuatro misiones, el botón de empujar y cómo entra a la app.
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
const GAMES = get(ctx, 'GAMES'), E = get(ctx, 'EMPUJE'), LAB = get(ctx, 'LAB'), GUIDES = get(ctx, 'GUIDES');
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes');
const U = C.units.find(u => u.world === 'icf-cn-movimiento');
const G = () => GAMES['lab-empuje'];
const labDe = () => U.labs.find(l => l.id === 'icf-lab-empuje');
const mision = meta => labDe().ex.find(x => x.params.meta === meta).params;
const caja = (F, m = 20, s = 'madera', v0 = 0) => ({ F, m, s, v0 });
const marcha = (F, m = 20, s = 'madera') => caja(F, m, s, 6);
const uno = (e, p) => G().grade({ ensayos: [e], concluye: null }, p).ok;

test('el roce máximo depende del piso y de la masa, siempre en decenas', () => {
  assert.equal([20, 40, 60].map(m => E.roceMax(caja(0, m, 'hielo'))).join(), '10,20,30');
  assert.equal([20, 40, 60].map(m => E.roceMax(caja(0, m, 'madera'))).join(), '40,80,120');
  assert.equal([20, 40, 60].map(m => E.roceMax(caja(0, m, 'arena'))).join(), '80,160,240');
  assert.equal(E.MASAS.join(), '20,40,60');
  assert.equal(E.FUERZAS.length, 31); assert.equal(E.FUERZAS[0], 0); assert.equal(E.FUERZAS.at(-1), 300);
  assert.equal(Object.keys(E.PISOS).join(), 'hielo,madera,arena');
});

test('quieta: el roce iguala al empuje y no arranca hasta superarlo', () => {
  assert.equal(E.roce(caja(30)), 30); assert.equal(E.acel(caja(30)), 0); assert.equal(E.vel(caja(30), 2), 0);
  assert.equal(E.roce(caja(40)), 40); assert.equal(E.acel(caja(40)), 0); assert.equal(E.seMueve(caja(40)), false);
  assert.equal(E.roce(caja(100)), 40); assert.equal(E.acel(caja(100)), 3, '(100 − 40) ÷ 20');
  assert.equal(E.vel(caja(100), 2), 6);
  assert.equal(E.acel(caja(160, 60)), 0.67, 'a dos decimales');
});

test('en marcha: igual al roce sigue igual, menos la frena, más la acelera, y no se devuelve', () => {
  assert.equal(E.roce(marcha(0)), 40);
  assert.equal(E.vel(marcha(40), 2), 6, 'fuerza neta cero: no cambia');
  assert.equal(E.vel(marcha(20), 2), 4); assert.equal(E.acel(marcha(20)), -1);
  assert.equal(E.vel(marcha(60), 2), 8);
  assert.equal(E.vel(marcha(0, 60, 'arena'), 2), 0, 'se detiene y se queda quieta');
  assert.equal(E.seMueve(marcha(0)), true);
});

test('prueba justa del movimiento: un empuje menor que el roce, uno igual y uno mayor', () => {
  const p = { meta: 'v' };
  assert.equal(E.justa([marcha(0), marcha(40), marcha(100)], p), true);
  assert.equal(E.justa([marcha(0), marcha(20), marcha(100)], p), false, 'falta el igual');
  assert.equal(E.justa([marcha(40), marcha(60), marcha(100)], p), false, 'falta uno menor');
  assert.equal(E.justa([marcha(0), marcha(40), marcha(100, 40)], p), false, 'cambia la caja');
  assert.equal(E.grupo([marcha(40, 40), marcha(0), marcha(40), marcha(100)], p).join(), '1,2,3');
});

test('prueba justa de la fuerza neta: tres empujes que muevan y una neta el doble de otra', () => {
  const p = { meta: 'F' };
  assert.equal(E.justa([caja(60), caja(80), caja(100)], p), true, 'netas 20, 40 y 60');
  assert.equal(E.justa([caja(70), caja(80), caja(90)], p), false, 'netas 30, 40 y 50: ninguna es el doble');
  assert.equal(E.justa([caja(40), caja(60), caja(80)], p), false, 'con 40 N no se mueve: solo dos la mueven');
  assert.equal(E.justa([caja(20), caja(60), caja(80), caja(90)], p), true, 'un ensayo sin movimiento no estorba');
  assert.equal(E.justa([caja(60), caja(80), caja(100, 40)], p), false);
});

test('prueba justa de la masa: las tres cajas con el mismo empuje y moviéndose las tres', () => {
  const p = { meta: 'm' };
  assert.equal(E.justa([caja(160, 20), caja(160, 40), caja(160, 60)], p), true);
  assert.equal(E.justa([caja(100, 20), caja(100, 40), caja(100, 60)], p), false, 'la de 60 no se mueve');
  assert.equal(E.justa([caja(160, 20), caja(170, 40), caja(160, 60)], p), false, 'cambia el empuje');
  assert.equal(E.justa([caja(160, 20), caja(160, 40, 'hielo'), caja(160, 60)], p), false, 'cambia el piso');
});

test('el laboratorio cuelga de Movimiento y Fuerzas con cuatro misiones completas', () => {
  const l = labDe();
  assert.equal(U.labs.length, 1);
  assert.equal(l.lab, true); assert.equal(l.llave, U.lessons[1].id, 'se abre con la lección de fuerzas');
  assert.ok(l.title && l.resumen.length > 15);
  assert.equal(l.ex.map(x => x.params.meta).join(), 'v,F,m,acel');
  for (const x of l.ex) {
    assert.equal(x.game, 'lab-empuje');
    assert.ok(x.q.length > 30 && x.hint.length > 40 && x.explain.length > 40, x.params.meta);
    assert.ok(!/misma velocidad|se duplica|100 N|menor aceleración/.test(x.hint), `la pista regala la respuesta: ${x.params.meta}`);
  }
  const [v, f, m, a] = l.ex;
  assert.match(v.q, /ya se (está moviendo|mueve)/); assert.match(v.q, /menor/); assert.match(v.q, /igual/); assert.match(v.q, /mayor/);
  assert.match(f.q, /3 empujes/); assert.match(f.q, /fuerza neta/); assert.match(f.q, /el doble/);
  assert.match(m.q, /3 cajas/); assert.match(m.q, /mueva/);
  assert.match(a.q, /último ensayo/); assert.match(a.q, /2 m\/s/);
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
      assert.ok(E.FUERZAS.includes(e.F) && E.MASAS.includes(e.m) && E.PISOS[e.s] != null && e.v0 === p.ini.v0, `${id}: ${JSON.stringify(e)}`);
      for (const k of ['F', 'm', 's']) if (!p.usa.includes(k)) assert.equal(e[k], p.ini[k], `${id}: usa un control escondido`);
    }
  }
});

test('para concluir hacen falta la conclusión y los ensayos', () => {
  for (const meta of ['v', 'F', 'm']) {
    const p = mision(meta), g = G(), s = g.solve(p);
    assert.equal(g.grade({ ...s, concluye: (p.va + 1) % p.ops.length }, p).ok, false, meta);
    const flojos = { concluye: p.va, ensayos: [10, 20, 30].map(F => ({ ...p.ini, F })) };
    assert.equal(g.listo(flojos, p), true, meta); assert.equal(g.grade(flojos, p).ok, false, meta);
  }
});

test('acelerar 2 m/s cada segundo en el hielo: solo 100 N sobre la caja de 40 kg, en el último ensayo', () => {
  const p = mision('acel'), hielo = (F, m = 40) => caja(F, m, 'hielo');
  assert.equal(uno(hielo(100), p), true);
  assert.equal(uno(hielo(80), p), false, 'olvida el roce');
  assert.equal(uno(hielo(50, 20), p), false, 'acelera 2, pero con otra caja');
  assert.equal(G().grade({ ensayos: [hielo(100), hielo(110)], concluye: null }, p).ok, false, 'cuenta el último');
  assert.match(E.fallo([hielo(80)], p), /1\.5 m\/s²/);
  assert.match(E.fallo([hielo(50, 20)], p), /40 kg.*20 kg/);
});

test('el cuaderno y la gráfica de cada misión se arman sin huecos y caben', () => {
  for (const x of labDe().ex) {
    const p = x.params, s = G().solve(p), cols = E.columnas(p);
    assert.ok(cols.length >= 3 && cols.length <= 5, `${p.meta}: ${cols.length} columnas`);
    s.ensayos.forEach((_, i) => { const c = E.celdas(s.ensayos, i, p); assert.equal(c.length, cols.length, p.meta); assert.ok(!/undefined|NaN/.test(c.join())); });
    const o = E.grafica(s.ensayos, p), svg = LAB.graficaSVG(o);
    assert.ok(!/undefined|NaN/.test(svg), `${p.meta}: ${svg.slice(0, 200)}`);
    assert.ok((svg.match(/class="lab-reja"/g) || []).length <= 6, `${p.meta}: demasiadas rayas`);
  }
  // Los extremos: la mayor aceleración, la mayor velocidad y una caja detenida caben en su gráfica.
  for (const meta of ['v', 'F', 'm', 'acel']) {
    const p = mision(meta), o = E.grafica([{ ...p.ini, F: 300, m: 20, s: 'hielo' }, { ...p.ini, F: 0, m: 60, s: 'arena' }], p);
    for (const q of o.puntos) assert.ok(q.y >= 0 && q.y <= o.ymax, `${meta}: punto fuera (${q.y} de ${o.ymax})`);
    const xs = o.xs.map(t => t[0]);
    for (const q of o.puntos) assert.ok(q.x >= Math.min(...xs) && q.x <= Math.max(...xs), `${meta}: x fuera (${q.x})`);
  }
});

test('el dibujo cabe con la fuerza y el roce más grandes, y sin empuje la perilla no tapa la caja', () => {
  for (const m of E.MASAS) {
    const sin = E.dibujo({ F: 0, m, s: 'hielo', v0: 0 });
    assert.ok(sin.cola + 11 <= sin.izq, 'la perilla (radio 11) queda fuera de la caja');
    const d = E.dibujo({ F: 300, m, s: 'arena', v0: 0 });
    assert.ok(d.cola >= 12, `la flecha del empuje se sale: ${d.cola}`);
    assert.ok(d.punta <= 336, `la flecha del roce se sale: ${d.punta}`);
  }
});

// El aparato sobre un dibujo de mentira: lo justo para tocar «Empujar» y ver qué se anota. La animación nunca avanza.
function monta(meta = 'F', raf = () => 1) {
  const nodo = sel => {
    const at = { role: 'slider' };
    return { at, style: {}, textContent: '', innerHTML: '', isConnected: true, classList: { add() {}, remove() {}, toggle() {} },
      setAttribute(k, v) { at[k] = String(v); }, getAttribute: k => at[k] ?? null, removeAttribute(k) { delete at[k]; },
      closest(s) { return s === sel ? this : null; }, querySelector: () => null, querySelectorAll: () => [] };
  };
  const nodos = new Map(), de = s => nodos.get(s) || (nodos.set(s, nodo(s)), nodos.get(s));
  const svg = Object.assign(nodo('.lab-svg'), { querySelector: de, addEventListener() {}, setPointerCapture() {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 340, height: 262 }) });
  const mesa = { innerHTML: '', querySelector: s => (s === '.lab-svg' ? svg : null) };
  ctx.requestAnimationFrame = raf; ctx.cancelAnimationFrame = () => {};
  const anotados = [], notas = [];
  const ap = E.aparato(mesa, { p: mision(meta), ui: { locked: false, limpia() {} }, nota: t => notas.push(t), anota: e => (anotados.push({ ...e }), anotados) });
  const ev = (sel, x, y, extra) => ({ target: de(sel), pointerId: 1, clientX: x, clientY: y, preventDefault() {}, stopPropagation() {}, ...extra });
  return { ap, svg, anotados, notas, de, ev };
}

test('empujar: se hace al soltar un toque, queda anotado de una vez y otro toque durante la carrera no repite', () => {
  const a = monta(), boton = (y, x = 170) => a.ev('.lab-empujar', x, y);
  a.svg.onpointerdown(boton(226)); assert.equal(a.anotados.length, 0, 'apoyar el dedo todavía no empuja');
  a.svg.onpointercancel(boton(150)); assert.equal(a.anotados.length, 0, 'desplazar la página no empuja');
  a.svg.onpointerdown(boton(226)); a.svg.onpointerup(boton(226));
  assert.equal(a.anotados.length, 1);
  a.svg.onpointerdown(boton(226)); a.svg.onpointerup(boton(226));
  assert.equal(a.anotados.length, 1, 'con la caja en carrera, el toque solo la lleva al final');
  assert.match(a.de('.lab-velocidad').textContent, /2 m\/s/);   // 60 N sobre 20 kg en madera: 1 m/s² durante 2 s
  const b = monta();
  b.svg.onkeydown(b.ev('.lab-empujar', 170, 226, { key: 'Enter' })); b.ap.cierra();
  assert.match(b.de('.lab-velocidad').textContent, /2 m\/s/, '«Comprobar» a mitad de la carrera no deja una lectura falsa');
});

test('la flecha del empuje se arrastra: hacia la izquierda empuja más', () => {
  const a = monta('F'), asa = (x) => a.ev('.lab-empuje.lab-asa', x, 140);
  a.svg.onpointerdown(asa(120)); a.svg.onpointermove(asa(100)); a.svg.onpointerup(asa(100));
  a.svg.onkeydown(a.ev('.lab-empujar', 170, 226, { key: 'Enter' }));
  assert.equal(a.anotados[0].F, 110, '20 píxeles son 50 N');
});

test('duplicar la fuerza neta duplica la aceleración que se lee en el cuaderno, con cualquier caja que se pueda poner', () => {
  const p = mision('F');
  for (const m of p.usa.includes('m') ? E.MASAS : [p.ini.m]) {
    const e = F => ({ ...p.ini, m, F }), r = E.roceMax(e(0));
    for (const F of E.FUERZAS.filter(x => x > r && E.FUERZAS.includes(2 * x - r))) {
      assert.ok(Math.abs(E.acel(e(2 * F - r)) - 2 * E.acel(e(F))) < 1e-9, `${m} kg: ${E.acel(e(F))} y ${E.acel(e(2 * F - r))}`);
    }
  }
});

test('la flecha con el teclado: derecha y arriba empujan más; Inicio y Fin van a los topes', () => {
  const a = monta(), tecla = key => a.svg.onkeydown(a.ev('.lab-empuje.lab-asa', 100, 130, { key }));
  const F = () => a.de('.lab-fuerza').textContent;
  tecla('ArrowRight'); assert.equal(F(), '70 N');
  tecla('ArrowUp'); assert.equal(F(), '80 N');
  tecla('ArrowLeft'); tecla('ArrowDown'); assert.equal(F(), '60 N');
  tecla('End'); assert.equal(F(), '300 N');
  tecla('Home'); assert.equal(F(), '0 N');
});

test('dejar hundida la tecla sobre «Empujar» no llena el cuaderno', () => {
  const a = monta(), enter = repeat => a.svg.onkeydown(a.ev('.lab-empujar', 170, 220, { key: 'Enter', repeat }));
  enter(false); for (let i = 0; i < 6; i++) enter(true);
  assert.equal(a.anotados.length, 1);
});

test('si la caja no arranca, el aviso lo dice así', () => {
  const a = monta();
  for (let i = 0; i < 3; i++) a.svg.onkeydown(a.ev('.lab-empuje.lab-asa', 100, 130, { key: 'ArrowDown' }));
  a.svg.onkeydown(a.ev('.lab-empujar', 170, 220, { key: 'Enter' }));
  assert.match(a.notas.at(-1), /no se movió/);
});

test('con la caja en marcha el piso corre desde antes de empujar; con la caja quieta, no', () => {
  let paso = null;
  const a = monta('v', f => { paso = f; return 1; });
  assert.ok(paso, 'pide animación');
  const antes = a.de('.lab-surcos').at.d;
  paso(0); paso(40);
  assert.notEqual(a.de('.lab-surcos').at.d, antes);
  let otra = null;
  monta('F', f => { otra = f; return 1; });
  assert.equal(otra, null);
});

test('entra a la app: kit común, archivo en orden y guía', () => {
  const t = read('js/games/lab-empuje.js');
  assert.match(t, /LAB\.juego\('lab-empuje'/); assert.match(t, /LAB\.asas\(/);
  assert.ok(!/lab-concluye|lab-cuaderno/.test(t), 'el cuaderno y la conclusión los pone el kit');
  assert.match(t, /ui\.limpia\(/, 'la animación se detiene al salir');
  const at = f => html.indexOf(`src="${f}"`);
  assert.ok(at('js/games/lab-empuje.js') > at('js/games/lab-kit.js'));
  assert.ok(sw.includes("'js/games/lab-empuje.js'"));
  assert.ok(GUIDES['lab-empuje']?.length, 'sin guía');
  assert.match(GUIDES['lab-empuje'][0][1], /bolita/); assert.ok(!/punta de la flecha/.test(GUIDES['lab-empuje'][0][1]), 'la perilla está en la cola');
});

test('la respuesta de cada misión de los laboratorios se escribe como texto, no como fórmula que no se parte', () => {
  const texify = get(ctx, 'texify');
  const todas = C.units.flatMap(u => u.labs || []).flatMap(l => l.ex);
  assert.ok(todas.length >= 16);
  for (const x of todas) {
    const s = GAMES[x.game].grade(GAMES[x.game].solve(x.params), x.params).solution;
    assert.equal(texify(s), s, `${x.game} ${x.params.meta}: ${s}`);
  }
});
