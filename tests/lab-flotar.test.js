// Laboratorio «Flotar y medir» (spec 2026-11-30-laboratorios-virtuales-design, plan 2026-11-30-laboratorio-flotar): masa,
// volumen, densidad y flotación; el modelo, la prueba justa, las cuatro misiones, los gestos y cómo entra a la app.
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
const GAMES = get(ctx, 'GAMES'), F = get(ctx, 'FLOTA'), LAB = get(ctx, 'LAB'), GUIDES = get(ctx, 'GUIDES');
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes');
const U = C.units.find(u => u.world === 'icf-cn-materia');
const G = () => GAMES['lab-flotar'];
const labDe = () => U.labs.find(l => l.id === 'icf-lab-flotar');
const mision = meta => labDe().ex.find(x => x.params.meta === meta).params;
const b = (m, v = 50, l = 'agua') => ({ m, v, l });
const nota = (ensayos, meta) => F.justa(ensayos, mision(meta));

test('masa, flotar, parte hundida y agua que sube', () => {
  assert.equal(F.TAM.join(), '20,50,100');
  assert.equal(Object.keys(F.MAT).join(), 'madera,plastico,nailon,aluminio');
  assert.equal(Object.keys(F.LIQ).join(), 'aceite,agua,salada');
  assert.equal(F.masa(b('madera', 20)), 12); assert.equal(F.masa(b('plastico')), 47.5); assert.equal(F.masa(b('aluminio', 100)), 270);
  assert.equal(F.flota(b('madera')), true); assert.equal(F.flota(b('nailon')), false); assert.equal(F.flota(b('nailon', 50, 'salada')), true);
  assert.equal(F.flota(b('plastico', 50, 'aceite')), false); assert.equal(F.flota(b('plastico')), true);
  for (const v of F.TAM) { assert.equal(F.hundido(b('madera', v)), 60, 'la parte hundida no depende del tamaño'); assert.equal(F.hundido(b('plastico', v)), 95); }
  assert.equal(F.hundido(b('aluminio')), 100);
  // Si se hunde, el agua sube su volumen; si flota, lo que pesa repartido en la densidad del líquido.
  assert.equal(F.sube(b('aluminio', 100)), 100); assert.equal(F.sube(b('madera', 100)), 60); assert.equal(F.sube(b('nailon', 50, 'salada')), 46);
  for (const m of Object.keys(F.MAT)) for (const v of F.TAM) for (const l of Object.keys(F.LIQ)) {
    const e = b(m, v, l);
    assert.ok(F.sube(e) > 0 && F.sube(e) <= v, `${m} ${v} ${l}`); assert.ok(F.hundido(e) > 0 && F.hundido(e) <= 100);
  }
  // Cada par de líquidos vecinos cambia lo que hace algún bloque.
  const hace = l => Object.keys(F.MAT).map(m => F.flota(b(m, 50, l))).join();
  assert.equal(new Set(Object.keys(F.LIQ).map(hace)).size, 3);
});

test('pruebas justas de cada misión', () => {
  const tam = m => F.TAM.map(v => b(m, v));
  assert.equal(nota(tam('madera'), 'v'), true); assert.equal(nota(tam('plastico'), 'v'), true);
  assert.equal(nota(tam('aluminio'), 'v'), false, 'tiene que flotar: la pregunta es si el pesado se hunde');
  assert.equal(nota(tam('madera').slice(0, 2), 'v'), false);
  assert.equal(nota(F.TAM.map(v => b('madera', v, 'aceite')), 'v'), false, 'en agua');
  assert.equal(nota([b('madera', 20), b('plastico', 50), b('madera', 100)], 'v'), false, 'sin cambiar el material');
  assert.equal(F.grupo([b('aluminio'), ...tam('madera')], mision('v')).join(), '1,2,3');

  assert.equal(nota([b('madera'), b('nailon'), b('aluminio')], 'm'), true);
  assert.equal(nota([b('madera', 20), b('plastico', 20), b('aluminio', 20)], 'm'), true);
  assert.equal(nota([b('madera', 20), b('nailon', 50), b('aluminio', 50)], 'm'), false, 'mismo tamaño');
  assert.equal(nota([b('madera'), b('plastico'), b('nailon', 50, 'salada')], 'm'), false, 'en agua');
  assert.equal(nota(['madera', 'plastico'].map(m => b(m)).concat(b('madera', 20)), 'm'), false);
  assert.equal(nota(['plastico', 'nailon', 'aluminio'].map(m => b(m, 50, 'aceite')), 'm'), false, 'en agua');

  const liq = (m, v = 50) => Object.keys(F.LIQ).map(l => b(m, v, l));
  assert.equal(nota(liq('plastico'), 'l'), true); assert.equal(nota(liq('nailon', 20), 'l'), true);
  assert.equal(nota(liq('madera'), 'l'), false, 'flota en los tres: no dice nada');
  assert.equal(nota(liq('aluminio'), 'l'), false, 'se hunde en los tres');
  assert.equal(nota([b('plastico', 20, 'aceite'), b('plastico', 50, 'agua'), b('plastico', 50, 'salada')], 'l'), false, 'mismo bloque');
});

test('el laboratorio cuelga de Materia y Mezclas y se abre con «Estados y propiedades»', () => {
  assert.equal(U.labs.map(l => l.id).join(), 'icf-lab-flotar');
  const l = labDe();
  assert.equal(l.lab, true); assert.equal(l.llave, 'icf-cn-materia-1');
  assert.ok(l.title && l.resumen.length > 15);
  assert.equal(l.ex.map(x => x.params.meta).join(), 'v,m,l,densidad');
  for (const x of l.ex) {
    assert.equal(x.game, 'lab-flotar');
    assert.ok(x.q.length > 30 && x.hint.length > 40 && x.explain.length > 40, x.params.meta);
    assert.ok(!/misma parte|más masa que|mayor densidad|más denso|2\.5/i.test(x.hint), `la pista regala la respuesta: ${x.params.meta}`);
  }
  const [a, c, d, e] = l.ex;
  assert.match(a.q, /3 tamaños/); assert.match(a.q, /flote en agua/); assert.match(a.q, /sin cambiar el material/);
  assert.match(c.q, /3 materiales del mismo tamaño/); assert.match(c.q, /cada cm³ de agua tiene 1 g/i);
  assert.match(d.q, /mismo bloque/); assert.match(d.q, /3 líquidos/); assert.match(d.q, /flote en alguno/);
  assert.match(e.q, /último ensayo/); assert.match(e.q, /Marcar/);
  assert.equal(e.params.pieza.masa / e.params.pieza.vol, 2.5);
});

test('cada misión nace sin resolver y su solución usa ensayos que se pueden hacer', () => {
  for (const x of labDe().ex) {
    const p = x.params, g = G(), sol = g.solve(p), id = p.meta;
    assert.equal(g.xp, true);
    assert.equal(g.listo(g.ini(p), p), false, id); assert.equal(g.grade(g.ini(p), p).ok, false, id);
    assert.equal(g.listo(sol, p), true, id); assert.equal(g.grade(sol, p).ok, true, id);
    const t = g.grade(sol, p).solution;
    assert.ok(!/undefined|NaN|\[object/.test(t), t); assert.equal(get(ctx, 'texify')(t), t, `${id}: no se vuelve fórmula`);
    if (p.ops) for (const e of sol.ensayos) assert.ok(F.MAT[e.m] && F.TAM.includes(e.v) && F.LIQ[e.l], id);
  }
  for (const meta of ['v', 'm', 'l']) {
    const p = mision(meta), g = G(), sol = g.solve(p);
    assert.equal(g.grade({ ...sol, concluye: (p.va + 1) % p.ops.length }, p).ok, false, meta);
    const flojos = { concluye: p.va, ensayos: [b('madera', 20), b('madera', 50), b('aluminio', 50)] };
    assert.equal(g.listo(flojos, p), true, meta); assert.equal(g.grade(flojos, p).ok, false, meta);
  }
});

test('la pieza desconocida: solo 2.5, cuenta el último ensayo y el error del nivel se explica', () => {
  const p = mision('densidad'), g = G(), con = (...ds) => g.grade({ ensayos: ds.map(d => ({ d })), concluye: null }, p).ok;
  assert.equal(con(2.5), true); assert.equal(con(2.4), false); assert.equal(con(2.5, 1), false);
  assert.match(F.fallo([{ d: 0.6 }], p), /270 mL.*solo lo que subió/);
  assert.match(F.fallo([{ d: 0.9 }], p), /nivel de antes \(200 mL\).*solo lo que subió/);
  assert.match(F.fallo([{ d: 0.4 }], p), /volumen entre la masa/);
  for (const d of [0.4, 0.6, 0.9]) assert.ok(!/2\.5/.test(F.fallo([{ d }], p)));
  assert.match(F.fallo([{ d: 3 }], p), /3 g\/cm³/);
  assert.ok(!/2\.5/.test(F.fallo([{ d: 3 }], p)));
});

test('el cuaderno y la gráfica se arman sin huecos', () => {
  for (const x of labDe().ex) {
    const p = x.params, sol = G().solve(p), cols = F.columnas(p);
    sol.ensayos.forEach((_, i) => { const f = F.celdas(sol.ensayos, i, p); assert.equal(f.length, cols.length); assert.ok(!/undefined|NaN/.test(f.join()), f.join()); });
    if (p.meta === 'densidad') { assert.equal(F.grafica(sol.ensayos, p), null); continue; }
    const todos = [...sol.ensayos, b('aluminio', 100), b('madera', 20, 'aceite')];
    for (const ens of [todos, [b('aluminio', 100)], []]) {
      const o = F.grafica(ens, p), svg = LAB.graficaSVG(o);
      assert.ok(!/undefined|NaN/.test(svg), svg.slice(0, 200));
      assert.ok((svg.match(/class="lab-reja"/g) || []).length <= 6);
      assert.ok(o.et.length <= 42, o.et);
      const xs = o.xs.map(v => v[0]);
      for (const q of o.puntos) assert.ok(q.x >= Math.min(...xs) && q.x <= Math.max(...xs) && q.y >= 0 && q.y <= o.ymax, `${p.meta}: ${q.x}, ${q.y}`);
    }
    assert.equal(F.grafica([b('aluminio', 100)], p).puntos[0].serie, 'otra', 'lo que se hunde, hueco');
  }
});

test('la gráfica compara solo lo comparable: los ensayos que prueban o los iguales al último', () => {
  const cuales = o => o.puntos.map(q => q.i).join();
  // Con una prueba justa se grafica esa, aunque después se haya ensayado otra cosa (así los puntos marcados se ven).
  const v = F.grafica([b('aluminio', 100), b('madera', 20), b('madera', 50), b('madera', 100), b('plastico', 20)], mision('v'));
  assert.equal(cuales(v), '1,2,3'); assert.match(v.et, /^madera/);
  // Sin prueba justa todavía, los del mismo bloque que el último.
  const l = F.grafica([b('plastico', 50, 'agua'), b('madera', 50, 'aceite'), b('plastico', 50, 'salada')], mision('l'));
  assert.equal(cuales(l), '0,2'); assert.match(l.et, /^plástico/);
  // Por material: los del mismo tamaño, con una raya en la masa del agua de ese volumen y cada masa escrita: 47.5 y 55
  // quedan a pocos puntos de la raya y a ojo no se distingue de qué lado.
  const m = F.grafica([b('madera', 20), b('plastico', 50), b('nailon', 50)], mision('m'));
  assert.equal(cuales(m), '1,2'); assert.equal(m.linea, 50); assert.ok(!m.banda); assert.match(m.et, /raya.*50 g/);
  assert.equal(m.puntos.map(q => q.t).join(), '47.5,55');
  const svg = LAB.graficaSVG(m);
  assert.match(svg, /<line class="lab-linea"/); assert.match(svg, /class="lab-pt"[^>]*>47\.5</); assert.match(svg, /class="lab-pt"[^>]*>55</);
  assert.ok(m.xs.at(-1)[0] > 3, 'sitio a la derecha para el último rótulo'); assert.equal(m.xs.at(-1)[1], '');
  // Las otras gráficas del kit siguen igual.
  assert.ok(!/lab-linea|lab-pt/.test(LAB.graficaSVG(F.grafica([b('madera', 20)], mision('v')))));
});

// El aparato sobre un dibujo de mentira.
function monta(meta = 'v') {
  const nodo = sel => {
    const at = {};
    return { at, dataset: {}, style: {}, textContent: '', innerHTML: '', isConnected: true, classList: { add() {}, remove() {}, toggle() {} },
      setAttribute(k, v) { at[k] = String(v); }, getAttribute: k => at[k] ?? null, removeAttribute(k) { delete at[k]; },
      closest(x) { return x === sel ? this : null; }, querySelector: () => null, querySelectorAll: () => [] };
  };
  const nodos = new Map(), de = x => nodos.get(x) || (nodos.set(x, nodo(x)), nodos.get(x));
  const alto = meta === 'densidad' ? 408 : 300;
  const svg = Object.assign(nodo('.lab-svg'), { querySelector: de, addEventListener() {}, setPointerCapture() {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 340, height: alto }) });
  const fichas = {};
  const grupo = k => (fichas[k] ||= { onclick: null, querySelectorAll: () => [] });
  const mesa = { innerHTML: '', querySelector: x => (x === '.lab-svg' ? svg : { '.lab-mat': grupo('m'), '.lab-tam': grupo('v'), '.lab-liq': grupo('l') }[x] || null) };
  const anotados = [], notas = [];
  const ap = F.aparato(mesa, { p: mision(meta), ui: { locked: false, limpia() {} }, nota: t => notas.push(t), anota: v => (anotados.push(v), [...anotados]) });
  const ev = (sel, x, y, extra) => ({ target: de(sel), pointerId: 1, clientX: x, clientY: y, preventDefault() {}, stopPropagation() {}, ...extra });
  const tecla = (sel, key = 'Enter') => svg.onkeydown(ev(sel, 0, 0, { key }));
  const gesto = (sel, a, c) => { svg.onpointerdown(ev(sel, ...a)); svg.onpointermove(ev(sel, ...c)); svg.onpointerup(ev(sel, ...c)); };
  const elige = (k, v) => grupo(k).onclick({ target: { closest: () => ({ dataset: { [k]: String(v) } }) } });
  return { ap, svg, mesa, anotados, notas, de, ev, tecla, gesto, elige };
}

test('soltar el bloque en la probeta lo anota; devolverlo a la balanza, no', () => {
  const a = monta('v');
  assert.equal(a.de('.lab-res-t').textContent, '');
  assert.match(a.de('.lab-lectura').textContent, /12 g/);
  assert.match(a.de('.lab-nivel-t').textContent, /200 mL/);
  a.gesto('.lab-bloque', [86, 215], [100, 215]);   // se arrastra poco y se suelta fuera de la probeta
  assert.equal(a.anotados.length, 0);
  a.gesto('.lab-bloque', [86, 215], [240, 120]);   // hasta la probeta
  assert.equal(a.anotados.length, 1); assert.equal(JSON.stringify(a.anotados[0]), JSON.stringify(b('madera', 20)));
  assert.match(a.de('.lab-res-t').textContent, /flota.*60 %/);
  assert.match(a.de('.lab-nivel-t').textContent, /212 mL/);
  assert.equal(a.de('.lab-bloque').getAttribute('data-dentro'), '1');
  a.tecla('.lab-bloque');   // sacarlo no anota
  assert.equal(a.anotados.length, 1); assert.equal(a.de('.lab-bloque').getAttribute('data-dentro'), '0'); assert.equal(a.de('.lab-res-t').textContent, '');
  a.elige('v', 100); a.tecla('.lab-bloque');
  assert.equal(a.anotados.length, 2); assert.equal(a.anotados[1].v, 100); assert.match(a.de('.lab-nivel-t').textContent, /260 mL/);
});

test('un toque quieto suelta el bloque; un gesto cancelado, no', () => {
  const a = monta('l');
  a.svg.onpointerdown(a.ev('.lab-bloque', 86, 215)); a.svg.onpointercancel(a.ev('.lab-bloque', 86, 90));
  assert.equal(a.anotados.length, 0);
  a.elige('m', 'plastico');
  a.gesto('.lab-bloque', [86, 215], [88, 216]);
  assert.equal(a.anotados.length, 1); assert.equal(a.anotados[0].l, 'aceite'); assert.match(a.de('.lab-res-t').textContent, /se hunde/);
  a.elige('l', 'salada');
  assert.equal(a.de('.lab-res-t').textContent, '', 'cambiar de líquido empieza otro ensayo'); assert.equal(a.de('.lab-bloque').getAttribute('data-dentro'), '0');
});

test('la pieza: meterla no anota; se marca la densidad con el deslizador y el botón', () => {
  const a = monta('densidad');
  assert.match(a.de('.lab-lectura').textContent, /175 g/);
  a.tecla('.lab-bloque');
  assert.equal(a.anotados.length, 0); assert.match(a.de('.lab-nivel-t').textContent, /270 mL/); assert.match(a.de('.lab-antes-t').textContent, /200 mL/);
  assert.ok(!/2\.5/.test([a.de('.lab-res-t').textContent, ...a.notas].join(' ')), 'no dice la densidad');
  assert.equal(a.de('.lab-bal-t').textContent, 'masa de la pieza');
  for (let i = 0; i < 15; i++) a.tecla('.lab-dens', 'ArrowRight');
  assert.equal(a.de('.lab-dens').getAttribute('aria-valuenow'), '2.5');
  a.svg.onpointerdown(a.ev('.lab-medir', 170, 360)); a.svg.onpointercancel(a.ev('.lab-medir', 170, 200));
  assert.equal(a.anotados.length, 0);
  a.gesto('.lab-medir', [170, 360], [170, 360]);
  assert.equal(JSON.stringify(a.anotados), '[{"d":2.5}]');
  a.gesto('.lab-dens', [100, 322], [338, 322]);
  assert.equal(a.de('.lab-dens').getAttribute('aria-valuenow'), '5', 'no pasa del tope');
  // El rótulo del deslizador no se monta sobre el resultado.
  const y = cls => +new RegExp(`class="${cls}" x="\\d+" y="(\\d+)"`).exec(a.svg.innerHTML)[1];
  assert.ok(y('lab-dens-t') - y('lab-res-t') >= 24, `${y('lab-res-t')} y ${y('lab-dens-t')}`);
});

// Con animación: el cuadro siguiente no llega hasta que la prueba quiera.
function conAnimacion(f) {
  ctx.requestAnimationFrame = () => 1; ctx.cancelAnimationFrame = () => {};
  try { f(); } finally { delete ctx.requestAnimationFrame; delete ctx.cancelAnimationFrame; }
}

test('mover el deslizador mientras la pieza cae no la devuelve: la deja llegar', () => conAnimacion(() => {
  const a = monta('densidad');
  a.tecla('.lab-bloque'); a.tecla('.lab-dens', 'ArrowRight');
  assert.equal(a.de('.lab-bloque').getAttribute('data-dentro'), '1'); assert.match(a.de('.lab-nivel-t').textContent, /270 mL/);
  assert.ok(!a.notas.some(t => /no se anotó/.test(t)), a.notas.join(' | '));
  assert.equal(a.de('.lab-dens').getAttribute('aria-valuenow'), '1.1');
  // En las demás misiones, cambiar de ficha a medio camino sí descarta ese ensayo, y se dice.
  const m = monta('v');
  m.tecla('.lab-bloque'); m.elige('v', 100);
  assert.equal(m.anotados.length, 0); assert.match(m.notas.at(-1), /no se anotó/);
}));

test('al llevarse el bloque que estaba adentro, el líquido baja mientras se arrastra', () => {
  const a = monta('v');
  a.tecla('.lab-bloque');
  assert.match(a.de('.lab-nivel-t').textContent, /212 mL/);
  a.svg.onpointerdown(a.ev('.lab-bloque', 240, 140)); a.svg.onpointermove(a.ev('.lab-bloque', 243, 141));
  assert.match(a.de('.lab-nivel-t').textContent, /212 mL/, 'un temblor no lo saca');
  a.svg.onpointermove(a.ev('.lab-bloque', 120, 100));
  assert.match(a.de('.lab-nivel-t').textContent, /200 mL/); assert.equal(a.de('.lab-res-t').textContent, ''); assert.equal(a.de('.lab-antes-t').textContent, '');
  assert.equal(a.de('.lab-bal-t').textContent, 'balanza');
  a.svg.onpointercancel(a.ev('.lab-bloque', 120, 100));
  assert.match(a.de('.lab-nivel-t').textContent, /212 mL/, 'si se cancela, todo vuelve');
  assert.equal(a.de('.lab-bal-t').textContent, 'masa del bloque', 'con el bloque en la probeta, la balanza no está pesando');
  assert.equal(a.anotados.length, 1);
});

test('la densidad se afina con − y +, que actúan al soltar un toque quieto; el deslizador llega a 0.1', () => {
  const a = monta('densidad');
  for (const sel of ['lab-menos', 'lab-mas']) assert.match(a.svg.innerHTML, new RegExp(`class="${sel}" role="button" tabindex="0" aria-label="`), sel);
  a.gesto('.lab-mas', [278, 386], [278, 386]); a.gesto('.lab-mas', [278, 386], [279, 386]);
  assert.equal(a.de('.lab-dens').getAttribute('aria-valuenow'), '1.2');
  a.tecla('.lab-menos'); assert.equal(a.de('.lab-dens').getAttribute('aria-valuenow'), '1.1');
  a.svg.onpointerdown(a.ev('.lab-mas', 278, 386)); a.svg.onpointercancel(a.ev('.lab-mas', 278, 200));
  a.gesto('.lab-mas', [278, 386], [278, 300]);
  assert.equal(a.de('.lab-dens').getAttribute('aria-valuenow'), '1.1', 'desplazar la página no cambia');
  a.tecla('.lab-dens', 'Home'); assert.equal(a.de('.lab-dens').getAttribute('aria-valuenow'), '0.1');
  a.tecla('.lab-menos'); assert.equal(a.de('.lab-dens').getAttribute('aria-valuenow'), '0.1');
  assert.equal(a.anotados.length, 0);
});

test('la explicación de los líquidos no cita datos que la pantalla no muestra', () => {
  const e = labDe().ex[2].explain;
  assert.ok(!/0\.95/.test(e), e); assert.match(e, /un poco menos denso que el agua/);
});

test('entra a la app: kit común, archivo en orden y guía', () => {
  const t = read('js/games/lab-flotar.js');
  assert.match(t, /LAB\.juego\('lab-flotar'/); assert.match(t, /LAB\.asas\(/);
  assert.ok(!/lab-concluye|lab-cuaderno/.test(t), 'el cuaderno y la conclusión los pone el kit');
  const at = f => html.indexOf(`src="${f}"`);
  assert.ok(at('js/games/lab-flotar.js') > at('js/games/lab-kit.js'));
  assert.ok(sw.includes("'js/games/lab-flotar.js'"));
  assert.ok(GUIDES['lab-flotar']?.length, 'sin guía');
  assert.ok(!/FLOTA\s*\./.test(read('js/courses/preicfes-labs.js')), 'los datos no dependen del juego');
});
