// Laboratorio «Circuitos por casillas» (spec 2026-11-30-laboratorios-virtuales-design, plan
// 2026-11-30-laboratorio-circuitos): serie, paralelo y Ohm, prueba justa, las cuatro misiones, los gestos y cómo entra a la app.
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
const GAMES = get(ctx, 'GAMES'), K = get(ctx, 'CIRCUITO'), LAB = get(ctx, 'LAB'), GUIDES = get(ctx, 'GUIDES');
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes');
const U = C.units.find(u => u.world === 'icf-cn-electrico');
const G = () => GAMES['lab-circuito'];
const labDe = () => U.labs.find(l => l.id === 'icf-lab-circuito');
const mision = meta => labDe().ex.find(x => x.params.meta === meta).params;
const c = (V, ...ramas) => K.arma(V, ramas);   // ramas: número de bombillos de cada rama cerrada (null = abierta)
const uno = (e, p) => G().grade({ ensayos: [e], concluye: null }, p).ok;

test('serie: las resistencias se suman; paralelo: se suman las corrientes', () => {
  assert.equal(K.R, 4); assert.equal(K.PILAS.join(), '6,12,24');
  assert.equal([1, 2, 3].map(n => K.corriente(c(12, n))).join(), '3,1.5,1');
  assert.equal([c(12, 1), c(12, 1, 1), c(12, 1, 1, 1)].map(K.corriente).join(), '3,6,9');
  assert.equal(K.corriente(c(12, 1, 2)), 4.5);
  assert.equal(K.corriente(c(6, 3)), 0.5); assert.equal(K.corriente(c(24, 3, 1)), 8);
});

test('una rama abierta no cuenta, aunque tenga bombillos; sin ramas cerradas no pasa corriente', () => {
  const e = { ...c(12, 1), s: [[1, 0, 0], [1, 1, 0], [0, 0, 0]] };
  assert.equal(K.corriente(e), 3); assert.equal(K.bombillos(e), 1); assert.equal(K.brillo(e, 1), 0);
  const nada = { ...e, on: [false, false, false] };
  assert.equal(K.corriente(nada), 0); assert.equal(K.corto(nada), false);
});

test('una rama cerrada sin bombillos es un cortocircuito: no hay lectura y todo se apaga', () => {
  const e = c(12, 1, 0);
  assert.equal(K.corto(e), true); assert.equal(K.corriente(e), null); assert.equal(K.brillo(e, 0), 0);
  assert.match(K.celdas([e], 0, mision('serie')).at(-1), /corto/);
});

test('brillan menos en serie, igual en paralelo y más con más voltaje', () => {
  assert.ok(K.brillo(c(12, 2), 0) < K.brillo(c(12, 1), 0));
  assert.equal(K.brillo(c(12, 1, 1), 0), K.brillo(c(12, 1), 0));
  assert.ok(K.brillo(c(24, 1), 0) > K.brillo(c(12, 1), 0));
  assert.ok(K.brillo(c(24, 1), 0) <= 1);
});

test('el circuito se describe con palabras', () => {
  assert.equal(K.describe(c(12, 1)), '1 bombillo'); assert.equal(K.describe(c(12, 3)), '3 en serie');
  assert.equal(K.describe(c(12, 1, 1, 1)), '3 en paralelo'); assert.equal(K.describe(c(12, 1, 2)), 'ramas de 2 y 1');
  assert.equal(K.describe(c(12)), 'abierto'); assert.equal(K.describe(c(12, 0)), 'rama sin bombillo');
});

test('prueba justa en serie: 1, 2 y 3 bombillos en una sola rama con la misma pila', () => {
  const p = { meta: 'serie' };
  assert.equal(K.justa([c(12, 1), c(12, 2), c(12, 3)], p), true);
  assert.equal(K.justa([c(12, 1), c(12, 2), c(24, 3)], p), false, 'cambia la pila');
  assert.equal(K.justa([c(12, 1), c(12, 1, 1), c(12, 3)], p), false, 'el segundo es paralelo');
  assert.equal(K.justa([c(12, 1), c(12, 2), c(12, 2)], p), false);
  assert.equal(K.justa([c(12, null, 1), c(12, 2), c(12, null, null, 3)], p), true, 'la rama puede ser cualquiera');
  assert.equal(K.grupo([c(12, 1, 1), c(12, 1), c(12, 2), c(12, 3)], p).join(), '1,2,3');
});

test('prueba justa en paralelo y con el voltaje', () => {
  const par = { meta: 'par' }, V = { meta: 'V' };
  assert.equal(K.justa([c(12, 1), c(12, 1, 1), c(12, 1, 1, 1)], par), true);
  assert.equal(K.justa([c(12, 1), c(12, 2), c(12, 3)], par), false, 'eso es serie');
  assert.equal(K.justa([c(12, 1), c(12, 1, 1), c(6, 1, 1, 1)], par), false);
  assert.equal(K.justa([c(6, 2), c(12, 2), c(24, 2)], V), true);
  assert.equal(K.justa([c(6, 1, 2), c(12, 2, null, 1), c(24, 1, 2)], V), true, 'el mismo circuito en otras ramas');
  assert.equal(K.justa([c(6, 2), c(12, 2), c(24, 3)], V), false, 'cambia el circuito');
  assert.equal(K.justa([c(6, 0), c(12, 0), c(24, 0)], V), false, 'un corto no sirve');
  assert.equal(K.justa([c(6), c(12), c(24)], V), false, 'un circuito abierto tampoco');
});

test('el laboratorio cuelga de Electricidad y Magnetismo con cuatro misiones completas', () => {
  const l = labDe();
  assert.equal(U.labs.length, 1);
  assert.equal(l.lab, true); assert.equal(l.llave, U.lessons[0].id);
  assert.ok(l.title && l.resumen.length > 15);
  assert.equal(l.ex.map(x => x.params.meta).join(), 'serie,par,V,armar');
  for (const x of l.ex) {
    assert.equal(x.game, 'lab-circuito');
    assert.ok(x.q.length > 30 && x.hint.length > 40 && x.explain.length > 40, x.params.meta);
    assert.ok(!/disminuye|aumenta|se duplica|ramas de 2 y 1|otra con dos/.test(x.hint), `la pista regala la respuesta: ${x.params.meta}`);
  }
  const [s, p, v, a] = l.ex;
  assert.match(s.q, /misma pila/); assert.match(s.q, /1, 2 y 3 bombillos/); assert.match(s.q, /misma rama/); assert.match(s.q, /abiertas/);
  assert.match(p.q, /misma pila/); assert.match(p.q, /1, 2 y 3 ramas/); assert.match(p.q, /un solo bombillo/);
  assert.match(v.q, /3 pilas/); assert.match(v.q, /[Ss]in cambiar los bombillos/);
  assert.match(a.q, /exactamente 3 bombillos/); assert.match(a.q, /4\.5 A/); assert.match(a.q, /12 V/); assert.match(a.q, /último ensayo/);
  for (const les of U.lessons) assert.equal(les.ex.length, 7, les.id);
});

test('cada misión nace sin resolver y su solución usa solo lo que el aparato deja poner', () => {
  for (const x of labDe().ex) {
    const p = x.params, g = G(), s = g.solve(p), id = p.meta;
    assert.equal(g.xp, true);
    assert.equal(g.listo(g.ini(p), p), false, id); assert.equal(g.grade(g.ini(p), p).ok, false, id);
    assert.equal(g.listo(s, p), true, id); assert.equal(g.grade(s, p).ok, true, id);
    assert.ok(!/undefined|NaN|\[object/.test(g.grade(s, p).solution), g.grade(s, p).solution);
    assert.equal(get(ctx, 'texify')(g.grade(s, p).solution), g.grade(s, p).solution, `${id}: la respuesta no se vuelve fórmula`);
    for (const e of s.ensayos) {
      assert.ok(K.PILAS.includes(e.V) && e.on.length === 3 && e.s.length === 3 && e.s.every(r => r.length === 3), id);
      if (!p.usa.includes('V')) assert.equal(e.V, p.ini.V, `${id}: usa un control escondido`);
    }
  }
});

test('para concluir hacen falta la conclusión y los ensayos', () => {
  for (const meta of ['serie', 'par', 'V']) {
    const p = mision(meta), g = G(), s = g.solve(p);
    assert.equal(g.grade({ ...s, concluye: (p.va + 1) % p.ops.length }, p).ok, false, meta);
    const flojos = { concluye: p.va, ensayos: [c(6, 1), c(12, 2), c(24, 1, 1)] };
    assert.equal(g.listo(flojos, p), true, meta); assert.equal(g.grade(flojos, p).ok, false, meta);
  }
});

test('4.5 A con exactamente tres bombillos: una rama de uno y otra de dos, en el último ensayo', () => {
  const p = mision('armar'), g = G();
  assert.equal(uno(c(12, 1, 2), p), true);
  assert.equal(uno(c(12, null, 2, 1), p), true, 'en cualquier rama');
  assert.equal(uno(c(12, 3), p), false); assert.equal(uno(c(12, 1, 1, 1), p), false);
  assert.equal(uno(c(24, 3, null, null), p), false, 'otra pila');
  assert.equal(g.grade({ ensayos: [c(12, 1, 2), c(12, 1, 1)], concluye: null }, p).ok, false, 'cuenta el último');
  assert.match(K.fallo([c(12, 1, 0)], p), /cortocircuito/);
  assert.match(K.fallo([c(12, 1, 1)], p), /3 bombillos.*2/);
  assert.match(K.fallo([c(12, 3)], p), /1 A.*4\.5 A/);
});

test('el cuaderno y la gráfica se arman sin huecos y los cortos no dibujan punto', () => {
  for (const x of labDe().ex) {
    const p = x.params, s = G().solve(p), cols = K.columnas(p);
    assert.equal(cols.length, 3, p.meta);
    s.ensayos.forEach((_, i) => { const f = K.celdas(s.ensayos, i, p); assert.equal(f.length, 3); assert.ok(!/undefined|NaN|null/.test(f.join())); });
    const o = K.grafica([...s.ensayos, c(12, 1, 0), c(24, 1, 1, 1), c(24, 3, 3, 3)], p), svg = LAB.graficaSVG(o);
    assert.ok(!/undefined|NaN|null/.test(svg), `${p.meta}: ${svg.slice(0, 300)}`);
    assert.equal((svg.match(/<circle/g) || []).length, s.ensayos.length + 2, `${p.meta}: el corto no tiene punto`);
    assert.ok((svg.match(/class="lab-reja"/g) || []).length <= 6, `${p.meta}: demasiadas rayas`);
    const xs = o.xs.map(t => t[0]);
    for (const q of o.puntos) if (q.y != null) assert.ok(q.y <= o.ymax && q.x >= Math.min(...xs) && q.x <= Math.max(...xs), `${p.meta}: punto fuera`);
  }
});

// El aparato sobre un dibujo de mentira.
function monta(meta = 'serie') {
  const nodo = sel => {
    const at = {};
    const clases = new Set();
    return { at, clases, dataset: {}, style: {}, textContent: '', innerHTML: '', isConnected: true, classList: { add: x => clases.add(x), remove: x => clases.delete(x), toggle() {} },
      setAttribute(k, v) { at[k] = String(v); }, getAttribute: k => at[k] ?? null, removeAttribute(k) { delete at[k]; },
      closest(s) { return s === sel ? this : null; }, querySelector: () => null, querySelectorAll: () => [] };
  };
  const nodos = new Map(), de = s => nodos.get(s) || (nodos.set(s, nodo(s)), nodos.get(s));
  const svg = Object.assign(nodo('.lab-svg'), { querySelector: de, addEventListener() {}, setPointerCapture() {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 340, height: 332 }) });
  const mesa = { innerHTML: '', querySelector: s => (s === '.lab-svg' ? svg : null) };
  const anotados = [], notas = [];
  const ap = K.aparato(mesa, { p: mision(meta), ui: { locked: false, limpia() {} }, nota: t => notas.push(t), anota: e => (anotados.push(e), anotados) });
  const casilla = (i, j) => { const t = nodo('.lab-casilla'); t.dataset = { r: String(i), c: String(j) }; return t; };
  const interruptor = i => { const t = nodo('.lab-switch'); t.dataset = { r: String(i) }; return t; };
  const ev = (target, [x, y], extra) => ({ target, pointerId: 1, clientX: x, clientY: y, preventDefault() {}, stopPropagation() {}, ...extra });
  const toca = (target, p) => { svg.onpointerdown(ev(target, p)); svg.onpointerup(ev(target, p)); };
  const mide = () => svg.onkeydown(ev(de('.lab-medir'), [240, 300], { key: 'Enter' }));
  const ultimo = () => { mide(); return anotados.at(-1); };
  return { ap, svg, anotados, notas, de, ev, toca, casilla, interruptor, mide, ultimo };
}

test('tocar una casilla pone o quita el bombillo; apoyar el dedo para desplazar la página no cambia nada', () => {
  const a = monta();
  a.toca(a.casilla(0, 1), K.casilla(0, 1));
  assert.equal(K.describe(a.ultimo()), '2 en serie');
  a.toca(a.casilla(0, 1), K.casilla(0, 1));
  assert.equal(K.describe(a.ultimo()), '1 bombillo');
  const t = a.casilla(0, 2);
  a.svg.onpointerdown(a.ev(t, K.casilla(0, 2))); a.svg.onpointercancel(a.ev(t, [250, 10]));
  assert.equal(K.describe(a.ultimo()), '1 bombillo');
});

test('el interruptor cierra la rama y los ensayos anotados no cambian después', () => {
  const a = monta();
  const antes = a.ultimo();
  a.toca(a.interruptor(1), [74, 120]);
  assert.equal(K.describe(a.ultimo()), 'rama sin bombillo');
  assert.match(a.notas.at(-1), /cortocircuito/);
  a.toca(a.casilla(1, 0), K.casilla(1, 0));
  assert.equal(K.describe(a.ultimo()), '2 en paralelo');
  assert.equal(K.describe(antes), '1 bombillo', 'cada ensayo guarda su propia copia');
});

test('un bombillo se arrastra desde la bandeja a una casilla, de una casilla a otra y fuera para quitarlo', () => {
  const a = monta(), arrastra = (target, de, hasta) => { a.svg.onpointerdown(a.ev(target, de)); a.svg.onpointermove(a.ev(target, hasta)); a.svg.onpointerup(a.ev(target, hasta)); };
  const fuente = a.de('.lab-fuente');
  arrastra(fuente, [56, 304], K.casilla(0, 2));
  assert.equal(K.describe(a.ultimo()), '2 en serie');
  arrastra(fuente, [56, 304], [300, 304]);
  assert.equal(K.describe(a.ultimo()), '2 en serie', 'soltado lejos de una casilla no pone nada');
  const llena = a.casilla(0, 2); llena.closest = s => (s === '.lab-casilla.llena' ? llena : null);
  arrastra(llena, K.casilla(0, 2), K.casilla(1, 0));
  assert.deepEqual(JSON.stringify(a.ultimo().s.slice(0, 2)), '[[1,0,0],[1,0,0]]', 'se pasó a la otra rama');
  const otra = a.casilla(1, 0); otra.closest = s => (s === '.lab-casilla.llena' ? otra : null);
  arrastra(otra, K.casilla(1, 0), [170, 320]);
  assert.equal(JSON.stringify(a.ultimo().s[1]), '[0,0,0]', 'sacado del tablero, se quita');
});

test('medir: al soltar un toque quieto, y dejar la tecla hundida no repite', () => {
  const a = monta(), m = a.de('.lab-medir');
  a.svg.onpointerdown(a.ev(m, [240, 300])); a.svg.onpointercancel(a.ev(m, [240, 200]));
  assert.equal(a.anotados.length, 0);
  a.toca(m, [240, 300]);
  assert.equal(a.anotados.length, 1); assert.match(a.notas.at(-1), /3 A/);
  a.svg.onkeydown(a.ev(m, [240, 300], { key: 'Enter', repeat: true }));
  assert.equal(a.anotados.length, 1);
  assert.equal(a.de('.lab-amperios').textContent, '3 A');
});

test('los datos de los laboratorios no dependen de los juegos, que se cargan después', () => {
  const t = read('js/courses/preicfes-labs.js');
  assert.ok(!/\b(LAB|PENDULO|DISOL|PISTON|EMPUJE|CIRCUITO)\b\s*\./.test(t), 'un laboratorio usa un módulo de juego al cargar los datos');
});

test('teclado: dejar hundida la tecla sobre un interruptor no llega a la lección (allá Enter comprueba)', () => {
  const a = monta(), t = a.interruptor(1);
  let corta = 0, evita = 0;
  a.svg.onkeydown(a.ev(t, [74, 120], { key: 'Enter', repeat: true, stopPropagation: () => corta++, preventDefault: () => evita++ }));
  assert.equal(`${corta},${evita}`, '1,1');
  // Y la primera pulsación y las flechas sobre cualquier control del juego tampoco salen de él.
  assert.match(read('js/games/explora-kit.js'), /closest\('button, summary, \[role=button\], \[role=slider\], \[role=switch\]'\)/);
});

test('un bombillo puesto solo se quita en la bandeja: soltarlo en cualquier otro sitio lo deja donde estaba', () => {
  const a = monta(), arrastra = (target, de, hasta) => { a.svg.onpointerdown(a.ev(target, de)); a.svg.onpointermove(a.ev(target, hasta)); a.svg.onpointerup(a.ev(target, hasta)); };
  const llena = a.casilla(0, 0); llena.closest = s => (s === '.lab-casilla.llena' ? llena : null);
  for (const lejos of [[134, 86], [134, -90], [330, 305], [200, 320]]) {   // entre filas, desplazando la página, junto a «Medir»
    arrastra(llena, K.casilla(0, 0), lejos);
    assert.equal(K.describe(a.ultimo()), '1 bombillo', `soltado en ${lejos}`);
  }
  arrastra(llena, K.casilla(0, 0), [90, 305]);
  assert.equal(K.describe(a.ultimo()), 'rama sin bombillo', 'de vuelta a la bandeja se quita');
});

test('mientras se lleva un bombillo no se ve también en su casilla', () => {
  const a = monta(), llena = a.casilla(0, 0); llena.closest = s => (s === '.lab-casilla.llena' ? llena : null);
  a.svg.onpointerdown(a.ev(llena, K.casilla(0, 0))); a.svg.onpointermove(a.ev(llena, [190, 120]));
  assert.ok(llena.clases.has('llevada'));
  a.svg.onpointerup(a.ev(llena, [190, 86]));
  assert.ok(!llena.clases.has('llevada'));
  assert.match(read('css/explora.css'), /\.lab-casilla\.llevada/);
});

test('soltar un bombillo sobre una casilla llena lo dice', () => {
  const a = monta(), f = a.de('.lab-fuente');
  a.svg.onpointerdown(a.ev(f, [56, 305])); a.svg.onpointerup(a.ev(f, K.casilla(0, 0)));
  assert.match(a.notas.at(-1), /ya tiene/);
  a.toca(a.casilla(0, 1), K.casilla(0, 1));
  const llena = a.casilla(0, 1); llena.closest = s => (s === '.lab-casilla.llena' ? llena : null);
  a.notas.length = 0;
  a.svg.onpointerdown(a.ev(llena, K.casilla(0, 1))); a.svg.onpointerup(a.ev(llena, K.casilla(0, 0)));
  assert.match(a.notas.at(-1), /ya tiene/);
});

test('la corriente también corre por los cables de la pila, hasta la rama que conduce', () => {
  const a = monta(), d = () => a.de('.lab-tronco-vivo').at.d;
  assert.match(d(), /V52 /, 'conduce la primera rama');
  a.toca(a.interruptor(0), [74, 52]);
  assert.equal(d(), '', 'sin ramas cerradas no corre nada');
  a.toca(a.casilla(2, 0), K.casilla(2, 0)); a.toca(a.interruptor(2), [74, 188]);
  assert.match(d(), /V188 /, 'solo hasta la tercera');
  a.toca(a.interruptor(1), [74, 120]);   // rama sin bombillo: corto
  assert.equal(d(), '');
});

test('las zonas de toque de casillas e interruptores miden al menos 44 píxeles en un celular angosto', () => {
  const t = read('js/games/lab-circuito.js'), escala = 270 / 340;
  for (const [w, h] of [...t.matchAll(/class="lab-toque lab-toque-(?:casilla|llave)"[^>]*width="(\d+)" height="(\d+)"/g)].map(m => [+m[1], +m[2]])) {
    assert.ok(w * escala >= 44 && h * escala >= 44, `${w} × ${h}`);
  }
  assert.equal((t.match(/class="lab-toque lab-toque-(?:casilla|llave)"/g) || []).length, 2);
});

test('la descripción de la gráfica cuenta los puntos que dibuja', () => {
  assert.match(LAB.graficaSVG(K.grafica([c(12, 1), c(12, 1, 0)], mision('serie'))), /con 1 punto"/);
});

test('entra a la app: kit común, archivo en orden y guía', () => {
  const t = read('js/games/lab-circuito.js');
  assert.match(t, /LAB\.juego\('lab-circuito'/); assert.match(t, /LAB\.asas\(/);
  assert.ok(!/lab-concluye|lab-cuaderno/.test(t), 'el cuaderno y la conclusión los pone el kit');
  const at = f => html.indexOf(`src="${f}"`);
  assert.ok(at('js/games/lab-circuito.js') > at('js/games/lab-kit.js'));
  assert.ok(sw.includes("'js/games/lab-circuito.js'"));
  assert.ok(GUIDES['lab-circuito']?.length, 'sin guía');
  assert.match(GUIDES['lab-circuito'][0][1], /bandeja/, 'dice cómo se quita');
});
