// Laboratorio «Reactivo límite» (spec 2026-11-30-laboratorios-virtuales-design, plan 2026-12-01-laboratorio-reactivo): la
// receta en moles, el que limita, lo que sobra y la masa; el modelo, la prueba justa, las cuatro misiones y los gestos.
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
const GAMES = get(ctx, 'GAMES'), R = get(ctx, 'REACTOR'), LAB = get(ctx, 'LAB'), GUIDES = get(ctx, 'GUIDES');
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes');
const U = C.units.find(u => u.world === 'icf-cn-reacciones');
const G = () => GAMES['lab-reactivo'];
const labDe = () => U.labs.find(l => l.id === 'icf-lab-reactivo');
const mision = meta => labDe().ex.find(x => x.params.meta === meta).params;
const e = (r, a, b) => ({ r, a, b });
const nota = (ensayos, meta) => R.justa(ensayos, mision(meta));
// Todos los ensayos que el aparato deja hacer con una reacción.
const todos = r => {
  const { A, B } = R.RX[r], van = n => Array.from({ length: R.MAX / n + 1 }, (_, i) => i * n);
  return van(A.n).flatMap(a => van(B.n).map(b => e(r, a, b)));
};
const atomos = (m, n) => { const o = {}; for (const [s] of m.at) o[s] = (o[s] || 0) + n; return o; };
const suma = (...os) => { const t = {}; for (const o of os) for (const [k, v] of Object.entries(o)) if (v) t[k] = (t[k] || 0) + v; return JSON.stringify(Object.entries(t).sort()); };

test('las cuatro recetas están balanceadas en átomos y en masa', () => {
  assert.equal(Object.keys(R.RX).join(), 'no,hcl,met,so3'); assert.equal(R.MAX, 10);
  assert.equal(Object.values(R.RX).map(x => [x.A, x.B, x.P].map(m => `${m.n} ${m.f} ${m.M}`).join(' / ')).join(' | '),
    '2 NO 30 / 1 O₂ 32 / 2 NO₂ 46 | 1 H₂ 2 / 1 Cl₂ 71 / 2 HCl 36.5 | 1 CO 28 / 2 H₂ 2 / 1 CH₃OH 32 | 2 SO₂ 64 / 1 O₂ 32 / 2 SO₃ 80');
  for (const [k, { A, B, P }] of Object.entries(R.RX)) {
    assert.equal(suma(atomos(A, A.n), atomos(B, B.n)), suma(atomos(P, P.n)), `${k}: átomos`);
    assert.ok(Math.abs(A.n * A.M + B.n * B.M - P.n * P.M) < 1e-9, `${k}: masa`);
  }
});

test('un mismo átomo se dibuja del mismo tamaño en reactivos y productos', () => {
  const radios = {};
  for (const x of Object.values(R.RX)) for (const m of [x.A, x.B, x.P]) for (const [s, dx, , r] of m.at) {
    (radios[s] ||= new Set()).add(r);
    assert.ok(Math.abs(dx) + r <= 16, `${m.f} no cabe en su sitio`);
  }
  for (const [s, v] of Object.entries(radios)) assert.equal(v.size, 1, `${s}: ${[...v]}`);
});

test('en cada ensayo posible se conservan átomos y masa, y sobra a lo sumo un reactivo', () => {
  for (const r of Object.keys(R.RX)) for (const x of todos(r)) {
    const { A, B, P } = R.RX[r], s = R.reacciona(x), m = R.masa(x), id = `${r} ${x.a} ${x.b}`;
    assert.ok(Number.isInteger(s.veces) && s.veces >= 0, id);
    assert.equal(s.p, s.veces * P.n, id); assert.equal(s.sa, x.a - s.veces * A.n, id); assert.equal(s.sb, x.b - s.veces * B.n, id);
    assert.ok(s.sa >= 0 && s.sb >= 0 && !(s.sa && s.sb), id);
    assert.equal(suma(atomos(A, x.a), atomos(B, x.b)), suma(atomos(P, s.p), atomos(A, s.sa), atomos(B, s.sb)), id);
    assert.ok(Math.abs(m.antes - m.producto - m.sobra) < 1e-9, id);
  }
  assert.equal(JSON.stringify(R.reacciona(e('no', 6, 5))), '{"veces":3,"p":6,"sa":0,"sb":2}');
  assert.equal(JSON.stringify(R.masa(e('met', 3, 8))), '{"antes":100,"producto":96,"sobra":4}');
});

test('pruebas de cada misión', () => {
  const buenas = [e('no', 4, 1), e('no', 6, 5), e('no', 8, 8)];
  assert.equal(nota(buenas, 'limite'), true);
  assert.equal(nota(buenas.slice(0, 2), 'limite'), false, 'tres reacciones');
  assert.equal(nota([e('no', 4, 1), e('no', 4, 1), e('no', 6, 5)], 'limite'), false, 'distintas');
  assert.equal(nota([e('no', 4, 1), e('no', 4, 8), e('no', 8, 8)], 'limite'), false, 'falta sobrar O₂ con menos O₂ que NO');
  assert.equal(nota([e('no', 2, 8), e('no', 6, 5), e('no', 8, 8)], 'limite'), false, 'falta una en que sobre NO');
  assert.equal(nota([e('no', 4, 0), e('no', 6, 5), e('no', 8, 8)], 'limite'), false, 'sin O₂ no cuenta como que sobre NO');
  assert.equal(R.grupo([e('no', 0, 0), ...buenas], mision('limite')).join(), '1,2,3');

  const h = (a, ...bs) => bs.map(b => e('hcl', a, b));
  assert.equal(nota(h(4, 6, 8, 10), 'exceso'), true); assert.equal(nota(h(2, 3, 5, 9), 'exceso'), true);
  assert.equal(nota(h(4, 2, 6, 8), 'exceso'), false, 'en las tres debe sobrar Cl₂');
  assert.equal(nota([e('hcl', 4, 6), e('hcl', 2, 8), e('hcl', 4, 10)], 'exceso'), false, 'mismo H₂');
  assert.equal(nota(h(0, 3, 5, 9), 'exceso'), false, 'sin H₂ no se ve nada');
  assert.equal(R.grupo([e('hcl', 4, 1), ...h(4, 6, 8, 10)], mision('exceso')).join(), '1,2,3');

  const m = (...xs) => xs.map(([a, b]) => e('met', a, b));
  assert.equal(nota(m([3, 8], [2, 4], [5, 6]), 'masa'), true);
  assert.equal(nota(m([1, 2], [2, 4], [3, 6]), 'masa'), false, 'alguna con sobrante');
  assert.equal(nota(m([3, 8], [2, 4], [5, 0]), 'masa'), false, 'las tres deben reaccionar');
  assert.equal(nota(m([3, 8], [3, 8], [2, 4]), 'masa'), false, 'distintas');
});

test('ningún cuaderno que pase la prueba contradice su conclusión', () => {
  // límite: el que se agota es siempre el que alcanza para menos veces; «menos moles» y «el primero» fallan en la prueba.
  for (const x of todos('no')) {
    const { sa, sb } = R.reacciona(x);
    if (sa) assert.ok(x.b / 1 < x.a / 2); if (sb) assert.ok(x.a / 2 < x.b / 1);
  }
  // exceso: con el mismo H₂ y Cl₂ de sobra, el producto es siempre 2·H₂.
  for (const x of todos('hcl')) if (R.reacciona(x).sb) assert.equal(R.reacciona(x).p, 2 * x.a);
  // masa: siempre igual (ya probado), y con sobrante el producto solo no llega.
  for (const x of todos('met')) { const s = R.reacciona(x), m = R.masa(x); if (s.sa || s.sb) assert.ok(m.producto < m.antes); }
});

test('el laboratorio cuelga de Reacciones y Cantidades y se abre con «Estequiometría»', () => {
  assert.equal(U.labs.map(l => l.id).join(), 'icf-lab-reactivo');
  const l = labDe();
  assert.equal(l.lab, true); assert.equal(l.llave, 'icf-cn-reacciones-2');
  assert.ok(l.title && l.resumen.length > 15);
  assert.equal(l.ex.map(x => x.params.meta).join(), 'limite,exceso,masa,armar');
  assert.equal(l.ex.map(x => x.params.ini.r).join(), 'no,hcl,met,so3');
  for (const x of l.ex) {
    assert.equal(x.game, 'lab-reactivo');
    assert.ok(x.q.length > 30 && x.hint.length > 40 && x.explain.length > 40, x.params.meta);
    assert.ok(!/menos veces|no cambia|sobra más|igual|la misma masa|\b6 mol|\b5 mol/i.test(x.hint), `la pista regala la respuesta: ${x.params.meta}`);
    const { A, B, P } = R.RX[x.params.ini.r];
    for (const f of [A.f, B.f, P.f]) assert.ok(x.q.includes(f), `${x.params.meta}: el enunciado nombra ${f}`);
  }
  const [a, b, c, d] = l.ex;
  assert.match(a.q, /3 reacciones/); assert.match(a.q, /sobre NO/); assert.match(a.q, /sobre O₂/); assert.match(a.q, /menos O₂ que NO/);
  assert.match(b.q, /sin cambiar el H₂/); assert.match(b.q, /3 cantidades de Cl₂/); assert.match(b.q, /sobre Cl₂/);
  assert.match(c.q, /3 reacciones/); assert.match(c.q, /sobre/);
  assert.match(d.q, /480 g/); assert.match(d.q, /sobren \*\*2 mol de O₂/); assert.match(d.q, /S = 32/); assert.match(d.q, /Marcar/); assert.match(d.q, /último ensayo/);
});

test('cada misión nace sin resolver y su solución usa ensayos que se pueden hacer', () => {
  for (const x of labDe().ex) {
    const p = x.params, g = G(), sol = g.solve(p), id = p.meta, { A, B } = R.RX[p.ini.r];
    assert.equal(g.xp, true);
    assert.equal(g.listo(g.ini(p), p), false, id); assert.equal(g.grade(g.ini(p), p).ok, false, id);
    assert.equal(g.listo(sol, p), true, id); assert.equal(g.grade(sol, p).ok, true, id);
    const t = g.grade(sol, p).solution;
    assert.ok(!/undefined|NaN|\[object/.test(t), t); assert.equal(get(ctx, 'texify')(t), t, `${id}: no se vuelve fórmula`);
    for (const en of sol.ensayos) {
      assert.ok(en.a >= 0 && en.a <= R.MAX && en.a % A.n === 0 && en.b >= 0 && en.b <= R.MAX && en.b % B.n === 0, `${id}: ${en.a} ${en.b}`);
      if (p.ops) assert.equal(en.r, p.ini.r, id);
    }
  }
  for (const meta of ['limite', 'exceso', 'masa']) {
    const p = mision(meta), g = G(), sol = g.solve(p);
    assert.equal(g.grade({ ...sol, concluye: (p.va + 1) % p.ops.length }, p).ok, false, meta);
    const flojos = { concluye: p.va, ensayos: [e(p.ini.r, 2, 2), e(p.ini.r, 4, 4), e(p.ini.r, 0, 0)] };
    assert.equal(g.listo(flojos, p), true, meta); assert.equal(g.grade(flojos, p).ok, false, meta);
  }
});

test('el reactor de 480 g: una sola respuesta, cuenta el último ensayo y el error dice qué sale', () => {
  const p = mision('armar'), g = G(), con = (...xs) => g.grade({ ensayos: xs.map(([a, b]) => ({ a, b })), concluye: null }, p).ok;
  const buenas = todos('so3').filter(x => con([x.a, x.b]));
  assert.equal(buenas.map(x => `${x.a},${x.b}`).join(' '), '6,5');
  assert.equal(con([6, 5]), true); assert.equal(con([6, 5], [6, 3]), false);
  assert.match(R.fallo([{ a: 6, b: 3 }], p), /480 g de SO₃.*no sobra nada/);
  assert.match(R.fallo([{ a: 6, b: 8 }], p), /480 g de SO₃.*sobran 5 mol de O₂/);
  assert.match(R.fallo([{ a: 4, b: 5 }], p), /320 g de SO₃.*sobran 3 mol de O₂/);
  assert.match(R.fallo([{ a: 8, b: 2 }], p), /320 g de SO₃.*sobran 4 mol de SO₂/);
  assert.match(R.fallo([{ a: 0, b: 5 }], p), /no sale SO₃/);
  for (const [a, b] of [[6, 3], [6, 8], [4, 5], [8, 2]]) assert.ok(!/6 mol de SO₂ y 5/.test(R.fallo([{ a, b }], p)));
});

test('al acertar, solo la misión que cambia una sola cosa lo dice', () => {
  const dice = meta => {
    const p = mision(meta), sol = G().solve(p);
    return R.acierto(p, sol.ensayos);
  };
  assert.match(dice('exceso'), /cambian solo el Cl₂/);
  for (const meta of ['limite', 'masa']) assert.ok(!/una sola cosa|cambian solo/.test(dice(meta)), dice(meta));
  assert.match(dice('limite'), /sostienen la conclusión/); assert.match(dice('masa'), /sostienen la conclusión/);
  assert.match(read('js/games/lab-reactivo.js'), /acierto: REACTOR\.acierto/);
});

test('el cuaderno y la gráfica se arman sin huecos', () => {
  for (const x of labDe().ex) {
    const p = x.params, sol = G().solve(p), cols = R.columnas(p);
    for (const ens of [sol.ensayos, todos(p.ini.r).slice(0, 12)]) {
      ens.forEach((_, i) => { const f = R.celdas(ens, i, p); assert.equal(f.length, cols.length); assert.ok(!/undefined|NaN/.test(f.join()), f.join()); });
    }
    if (p.meta !== 'exceso') { assert.equal(R.grafica(sol.ensayos, p), null, p.meta); continue; }
    for (const ens of [todos('hcl'), [e('hcl', 10, 10)], []]) {
      const o = R.grafica(ens, p), svg = LAB.graficaSVG(o);
      assert.ok(!/undefined|NaN/.test(svg), svg.slice(0, 200));
      assert.ok((svg.match(/class="lab-reja"/g) || []).length <= 6);
      assert.ok(o.et.length <= 42, o.et);
      for (const q of o.puntos) assert.ok(q.x >= 0 && q.x <= 10 && q.y >= 0 && q.y <= o.ymax, `${q.x}, ${q.y}`);
    }
  }
  const o = R.grafica([e('hcl', 2, 4), e('hcl', 4, 6), e('hcl', 4, 8), e('hcl', 4, 10)], mision('exceso'));
  assert.equal(o.puntos.map(q => q.i).join(), '1,2,3'); assert.match(o.et, /4 mol de H₂/);
  // Los números del cuaderno llevan su unidad en el título.
  for (const meta of ['limite', 'exceso']) assert.deepEqual(R.columnas(mision(meta)).slice(0, 3).map(t => /<small>mol<\/small>$/.test(t)).join(), 'true,true,true', meta);
  assert.match(R.columnas(mision('armar')).join(), /SO₂<small>mol<\/small>,O₂<small>mol<\/small>/);
  assert.match(read('css/explora.css'), /\.lab-tabla th small \{[^}]*display: block;[^}]*font-size: 12px/);
  assert.equal(R.celdas([e('no', 6, 5)], 0, mision('limite')).map(t => t.replace(/<[^>]*>/g, '')).join('|'), '6|5|6|2 O₂');
  assert.equal(R.celdas([e('met', 3, 8)], 0, mision('masa')).map(t => t.replace(/<[^>]*>/g, '')).join('|'), '100 g|96 g|4 g|100 g');
});

// El aparato sobre un dibujo de mentira.
function monta(meta = 'limite') {
  const nodo = sel => {
    const at = {};
    return { at, dataset: {}, style: {}, textContent: '', innerHTML: '', isConnected: true, classList: { add() {}, remove() {}, toggle() {} },
      setAttribute(k, v) { at[k] = String(v); }, getAttribute: k => at[k] ?? null, removeAttribute(k) { delete at[k]; },
      closest(x) { return x === sel ? this : null; }, querySelector: () => null, querySelectorAll: () => [] };
  };
  const nodos = new Map(), de = x => nodos.get(x) || (nodos.set(x, nodo(x)), nodos.get(x));
  const svg = Object.assign(nodo('.lab-svg'), { querySelector: de, addEventListener() {}, setPointerCapture() {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 340, height: 372 }) });
  const mesa = { innerHTML: '', querySelector: x => (x === '.lab-svg' ? svg : null) };
  const anotados = [], notas = [], ui = { locked: false, limpia() {} };
  const ap = R.aparato(mesa, { p: mision(meta), ui, nota: t => notas.push(t), anota: v => (anotados.push(v), [...anotados]) });
  const ev = (sel, x, y, extra) => ({ target: de(sel), pointerId: 1, clientX: x, clientY: y, preventDefault() {}, stopPropagation() {}, ...extra });
  const tecla = (sel, key = 'Enter') => svg.onkeydown(ev(sel, 0, 0, { key }));
  const gesto = (sel, a, c = a) => { svg.onpointerdown(ev(sel, ...a)); svg.onpointermove(ev(sel, ...c)); svg.onpointerup(ev(sel, ...c)); };
  const vale = k => de(`.lab-n-${k}`).getAttribute('aria-valuenow'), fase = () => de('.lab-medir').getAttribute('data-fase');
  const dibujadas = () => (de('.lab-moles').innerHTML.match(/<g class="lab-mol/g) || []).length;
  return { ap, ui, svg, mesa, anotados, notas, de, ev, tecla, gesto, vale, fase, dibujadas };
}

test('los deslizadores cambian los moles de dos en dos cuando toca, sin anotar', () => {
  const a = monta('limite');
  assert.equal(a.vale('a'), '2'); assert.equal(a.vale('b'), '6'); assert.equal(a.dibujadas(), 8);
  a.gesto('.lab-n-a', [117, 250], [183, 250]);   // el riel va de x = 108 (0) a 232 (10)
  assert.equal(a.vale('a'), '6'); assert.equal(a.dibujadas(), 12);
  a.gesto('.lab-n-a', [183, 250], [340, 250]); assert.equal(a.vale('a'), '10', 'no pasa del tope');
  a.gesto('.lab-n-b', [183, 296], [0, 296]); assert.equal(a.vale('b'), '1', 'siempre hay de los dos: así cada ensayo es una reacción');
  a.svg.onpointerdown(a.ev('.lab-n-b', 150, 296)); a.svg.onpointercancel(a.ev('.lab-n-b', 150, 200));
  assert.equal(a.vale('b'), '1', 'un gesto cancelado deja el valor que había');
  a.tecla('.lab-n-a', 'ArrowLeft'); assert.equal(a.vale('a'), '8'); a.tecla('.lab-n-b', 'ArrowRight'); assert.equal(a.vale('b'), '2');
  a.tecla('.lab-n-a', 'Home'); assert.equal(a.vale('a'), '2'); a.tecla('.lab-menos-a'); assert.equal(a.vale('a'), '2');
  assert.match(a.svg.innerHTML, /class="lab-n-a lab-asa"[^>]*aria-valuemin="2"/);
  assert.match(a.svg.innerHTML, /class="lab-n-b lab-asa"[^>]*aria-valuemin="1"/); a.tecla('.lab-n-a', 'End'); assert.equal(a.vale('a'), '10');
  assert.equal(a.anotados.length, 0);
});

test('los botones actúan al soltar un toque quieto; «Reaccionar» anota y muestra productos y sobrante', () => {
  const a = monta('limite');
  for (const k of ['a', 'b']) for (const s of ['menos', 'mas']) assert.match(a.svg.innerHTML, new RegExp(`class="lab-${s}-${k}" role="button" tabindex="0" aria-label="`), `${s} ${k}`);
  a.gesto('.lab-mas-a', [268, 250]); assert.equal(a.vale('a'), '4'); a.tecla('.lab-menos-b'); assert.equal(a.vale('b'), '5');
  a.svg.onpointerdown(a.ev('.lab-medir', 170, 344)); a.svg.onpointercancel(a.ev('.lab-medir', 170, 200)); a.gesto('.lab-medir', [170, 344], [170, 300]);
  assert.equal(a.anotados.length, 0);
  assert.equal(a.de('.lab-res-t').textContent, '');
  a.gesto('.lab-mas-a', [268, 250]); a.gesto('.lab-medir', [170, 344]);
  assert.equal(JSON.stringify(a.anotados), '[{"r":"no","a":6,"b":5}]');
  assert.equal(a.fase(), 'despues'); assert.equal(a.dibujadas(), 8, '6 de NO₂ y 2 de O₂');
  assert.match(a.de('.lab-res-t').textContent, /salen 6 mol de NO₂.*sobran 2 de O₂/); assert.equal(a.de('.lab-boton-t').textContent, 'Volver');
  a.tecla('.lab-medir');
  assert.equal(a.fase(), 'antes'); assert.equal(a.dibujadas(), 11); assert.equal(a.anotados.length, 1); assert.equal(a.de('.lab-boton-t').textContent, 'Reaccionar');
  a.tecla('.lab-medir'); a.gesto('.lab-mas-b', [268, 296]);
  assert.equal(a.fase(), 'antes', 'cambiar los moles vuelve a empezar'); assert.equal(a.de('.lab-res-t').textContent, '');
});

test('el hidrógeno se ve como bola clara en los dos temas', () => {
  const css = read('css/explora.css');
  assert.match(css, /\.lab-at\.H \{ fill: var\(--ink\); stroke: var\(--mute\); \}/, 'en tema oscuro, relleno claro');
  assert.match(css, /:root\[data-theme="light"\] \.lab-at\.H \{ fill: var\(--card\); stroke: var\(--ink\); \}/);
});

test('el punto del deslizador no toca los botones en ningún extremo', () => {
  const a = monta('exceso'), cx = () => +a.de('.lab-k-a').getAttribute('cx');
  a.tecla('.lab-n-a', 'Home'); const menor = cx();
  a.tecla('.lab-n-a', 'End'); const mayor = cx();
  // Los botones ocupan hasta x = 94 y desde x = 246; el punto mide 10 de radio.
  assert.ok(menor - 10 >= 97 && mayor + 10 <= 243, `${menor} ${mayor}`);
});

test('la masa se ve antes y después solo en su misión', () => {
  const a = monta('masa');
  assert.match(a.de('.lab-masa-t').textContent, /dentro: 64 g/);   // 2 CO + 4 H₂
  for (const k of ['.lab-mas-a', '.lab-mas-b', '.lab-mas-b']) a.tecla(k);
  assert.match(a.de('.lab-masa-t').textContent, /dentro: 100 g/);
  a.tecla('.lab-medir');
  assert.match(a.de('.lab-masa-t').textContent, /dentro: 96 g \+ 4 g = 100 g/);
  assert.equal(monta('exceso').de('.lab-masa-t').textContent, '');
});

test('los 480 g: no se ve la reacción hasta comprobar; «Marcar» anota y al comprobar reacciona', () => {
  const a = monta('armar');
  assert.equal(a.de('.lab-boton-t').textContent, 'Marcar');
  for (const k of ['.lab-mas-a', '.lab-mas-a', '.lab-mas-b']) a.tecla(k);
  a.tecla('.lab-medir');
  assert.equal(JSON.stringify(a.anotados), '[{"a":6,"b":3}]');
  assert.equal(a.fase(), 'antes'); assert.equal(a.de('.lab-res-t').textContent, '');
  a.tecla('.lab-mas-b');   // se mueve después de marcar: al comprobar reacciona lo marcado
  a.ui.locked = true; a.ap.cierra();
  assert.equal(a.vale('b'), '3'); assert.equal(a.fase(), 'despues'); assert.match(a.de('.lab-res-t').textContent, /salen 6 mol de SO₃.*no sobra nada/);
  a.ap.pon([{ a: 6, b: 5 }], 0);
  assert.equal(a.vale('b'), '5'); assert.match(a.de('.lab-res-t').textContent, /sobran 2 de O₂/); assert.equal(a.anotados.length, 1);
});

// Con animación: el cuadro siguiente no llega hasta que la prueba quiera.
function conAnimacion(f) {
  let cuadro = null;
  ctx.requestAnimationFrame = g => { cuadro = g; return 1; }; ctx.cancelAnimationFrame = () => { cuadro = null; };
  const pasa = t => { const g = cuadro; cuadro = null; g?.(t); };
  try { f(pasa); } finally { delete ctx.requestAnimationFrame; delete ctx.cancelAnimationFrame; }
}

test('mientras reaccionan: tocar de nuevo termina ya; cambiar algo descarta ese ensayo', () => conAnimacion(pasa => {
  const a = monta('limite');
  a.tecla('.lab-medir');
  assert.equal(a.fase(), 'reaccionando'); assert.equal(a.anotados.length, 0);
  pasa(1000); pasa(1300);
  assert.equal(a.fase(), 'reaccionando');
  a.tecla('.lab-medir');
  assert.equal(a.anotados.length, 1); assert.equal(a.fase(), 'despues');
  a.tecla('.lab-medir'); a.tecla('.lab-medir'); a.tecla('.lab-mas-a');
  assert.equal(a.anotados.length, 1); assert.equal(a.fase(), 'antes'); assert.match(a.notas.at(-1), /no se anotó/);
  a.tecla('.lab-medir'); pasa(5000); pasa(9000);
  assert.equal(a.anotados.length, 2); assert.equal(a.fase(), 'despues');
}));

test('entra a la app: kit común, archivo en orden y guía', () => {
  const t = read('js/games/lab-reactivo.js');
  assert.match(t, /LAB\.juego\('lab-reactivo'/); assert.match(t, /LAB\.asas\(/);
  assert.ok(!/lab-concluye|lab-cuaderno/.test(t), 'el cuaderno y la conclusión los pone el kit');
  const at = f => html.indexOf(`src="${f}"`);
  assert.ok(at('js/games/lab-reactivo.js') > at('js/games/lab-kit.js'));
  assert.ok(sw.includes("'js/games/lab-reactivo.js'"));
  assert.ok(GUIDES['lab-reactivo']?.length, 'sin guía');
  assert.ok(!/REACTOR\s*\./.test(read('js/courses/preicfes-labs.js')), 'los datos no dependen del juego');
});
