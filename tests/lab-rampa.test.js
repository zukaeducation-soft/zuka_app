// Laboratorio «Rampa de energía» (spec 2026-11-30-laboratorios-virtuales-design, plan 2026-12-01-laboratorio-rampa): altura,
// rapidez, roce y calor; el modelo, la prueba justa, las cuatro misiones, los gestos y cómo entra a la app.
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
const GAMES = get(ctx, 'GAMES'), R = get(ctx, 'RAMPA'), LAB = get(ctx, 'LAB'), GUIDES = get(ctx, 'GUIDES');
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes');
const U = C.units.find(u => u.world === 'icf-cn-energia');
const G = () => GAMES['lab-rampa'];
const labDe = () => U.labs.find(l => l.id === 'icf-lab-rampa');
const mision = meta => labDe().ex.find(x => x.params.meta === meta).params;
const e = (h, m = 40, r = 'liso') => ({ h, m, r });
const nota = (ensayos, meta) => R.justa(ensayos, mision(meta));
const alturas = Array.from({ length: 20 }, (_, i) => Math.round((i + 1) * 2) / 10);

test('rapidez, energía, calor y hasta dónde sube', () => {
  assert.equal(R.MASAS.join(), '20,40,60');
  assert.equal(Object.keys(R.ROCE).join(), 'liso,poco,mucho');
  assert.equal([R.HMIN, R.HMAX, R.PASO].join(), '0.2,4,0.2');
  assert.equal([0.2, 0.8, 1.8, 3.2].map(h => R.rapidez(e(h))).join(), '2,4,6,8');
  for (const h of alturas) for (const m of R.MASAS) assert.equal(R.rapidez(e(h, m)), R.rapidez(e(h, 20)), 'la rapidez no depende de la masa');
  assert.equal(R.energia(e(2)), 800); assert.equal(R.energia(e(1.2, 60)), 720);
  assert.equal(R.sube(e(2)), 2); assert.equal(R.sube(e(2, 40, 'poco')), 1.6); assert.equal(R.sube(e(2, 40, 'mucho')), 1);
  assert.equal(R.calor(e(2)), 0); assert.equal(R.calor(e(2, 40, 'poco')), 160); assert.equal(R.calor(e(2, 20, 'mucho')), 200);
  // Si la salida no supera lo que se lleva el tramo, se queda en él y todo termina en calor.
  assert.equal(R.llega(e(0.6, 40, 'mucho')), false); assert.equal(R.sube(e(0.6, 40, 'mucho')), 0); assert.equal(R.calor(e(0.6, 40, 'mucho')), 240);
  assert.equal(R.llega(e(1, 40, 'mucho')), false); assert.equal(R.llega(e(1.2, 40, 'mucho')), true);
  // El doble de rapidez (más o menos, por el redondeo) con cuatro veces la altura.
  for (const h of [0.2, 0.4, 0.6, 0.8, 1]) assert.ok(Math.abs(R.rapidez(e(4 * h)) / R.rapidez(e(h)) - 2) < 0.06, `${h}`);
});

test('mientras rueda, las tres energías suman siempre lo mismo y terminan donde dice el cuaderno', () => {
  for (const h of alturas) for (const m of R.MASAS) for (const r of Object.keys(R.ROCE)) {
    const x = e(h, m, r);
    let antes = -1;
    for (let i = 0; i <= 40; i++) {
      const s = R.estado(x, i / 40);
      assert.equal(s.P + s.C + s.Q, R.energia(x), `${h} ${m} ${r} ${i}`);
      assert.ok(s.P >= 0 && s.C >= 0 && s.Q >= antes, `${h} ${m} ${r} ${i}: ${s.P} ${s.C} ${s.Q}`);
      assert.ok(s.alto >= 0 && s.alto <= h && s.tramo >= 0 && s.tramo <= 1);
      antes = s.Q;
    }
    const ini = R.estado(x, 0), fin = R.estado(x, 1);
    assert.equal([ini.lado, ini.alto, ini.P, ini.C, ini.Q].join(), ['baja', h, R.energia(x), 0, 0].join());
    assert.equal(fin.C, 0, 'termina quieto un instante en lo más alto o detenido');
    assert.equal(fin.Q, R.calor(x)); assert.equal(fin.lado, R.llega(x) ? 'sube' : 'medio');
    if (R.llega(x)) assert.ok(Math.abs(fin.alto - R.sube(x)) < 1e-9);
    else assert.ok(Math.abs(fin.tramo - h / R.ROCE[r].baja) < 1e-9);
  }
  // Abajo, antes del tramo, toda es cinética.
  const abajo = R.estado(e(2), 0.4);
  assert.equal([abajo.P, abajo.C, abajo.Q].join(), '0,800,0');
});

test('pruebas justas de cada misión', () => {
  const masas = (h = 1.2) => R.MASAS.map(m => e(h, m));
  assert.equal(nota(masas(), 'm'), true); assert.equal(nota(masas(3), 'm'), true);
  assert.equal(nota(masas().slice(0, 2), 'm'), false);
  assert.equal(nota([e(1.2, 20), e(2, 40), e(1.2, 60)], 'm'), false, 'misma altura');
  assert.equal(nota(R.MASAS.map(m => e(1.2, m, 'poco')), 'm'), false, 'sin roce');
  assert.equal(R.grupo([e(3, 20), ...masas()], mision('m')).join(), '1,2,3');

  const h = (...hs) => hs.map(x => e(x));
  assert.equal(nota(h(0.2, 0.8, 1.8), 'h'), true); assert.equal(nota(h(1, 2, 4), 'h'), true); assert.equal(nota(h(0.6, 1.2, 2.4), 'h'), true);
  assert.equal(nota(h(1, 2, 3.8), 'h'), false, 'ninguna es 4 veces otra');
  assert.equal(nota(h(0.2, 0.8), 'h'), false, 'tres alturas');
  assert.equal(nota(h(0.2, 1.8, 3), 'h'), false);
  assert.equal(nota([e(0.2, 20), e(0.8, 40), e(1.8, 40)], 'h'), false, 'misma carga');

  const pisos = (alt = 2) => Object.keys(R.ROCE).map(r => e(alt, 40, r));
  assert.equal(nota(pisos(), 'r'), true); assert.equal(nota(pisos(0.4), 'r'), true);
  assert.equal(nota(pisos().slice(0, 2), 'r'), false, 'los tres tramos');
  assert.equal(nota([e(2, 40, 'liso'), e(3, 40, 'poco'), e(2, 40, 'mucho')], 'r'), false);
});

test('el laboratorio cuelga de Energía y Calor y se abre con «Energía mecánica»', () => {
  assert.equal(U.labs.map(l => l.id).join(), 'icf-lab-rampa');
  const l = labDe();
  assert.equal(l.lab, true); assert.equal(l.llave, 'icf-cn-energia-1');
  assert.ok(l.title && l.resumen.length > 15);
  assert.equal(l.ex.map(x => x.params.meta).join(), 'm,h,r,altura');
  for (const x of l.ex) {
    assert.equal(x.game, 'lab-rampa');
    assert.ok(x.q.length > 30 && x.hint.length > 40 && x.explain.length > 40, x.params.meta);
    assert.ok(!/igual de rápido|misma rapidez|misma suma|no cambia|es la misma|por 2\b|doble|2\.4/i.test(x.hint), `la pista regala la respuesta: ${x.params.meta}`);
  }
  const [a, b, c, d] = l.ex;
  assert.match(a.q, /3 cargas/); assert.match(a.q, /misma altura/); assert.match(a.q, /sin roce/);
  assert.match(b.q, /3 alturas/); assert.match(b.q, /4 veces/);
  assert.match(c.q, /3 tramos/); assert.match(c.q, /misma altura/);
  assert.match(d.q, /1\.4 m/); assert.match(d.q, /200 J/); assert.match(d.q, /Marcar/); assert.match(d.q, /último ensayo/); assert.match(d.q, /10 m\/s²/);
  // Lo que dice el enunciado es lo que hace el modelo.
  assert.equal(d.params.bandera, 1.4); assert.equal(R.calor(d.params.ini), 200);
});

test('cada misión nace sin resolver y su solución usa ensayos que se pueden hacer', () => {
  for (const x of labDe().ex) {
    const p = x.params, g = G(), sol = g.solve(p), id = p.meta;
    assert.equal(g.xp, true);
    assert.equal(g.listo(g.ini(p), p), false, id); assert.equal(g.grade(g.ini(p), p).ok, false, id);
    assert.equal(g.listo(sol, p), true, id); assert.equal(g.grade(sol, p).ok, true, id);
    const t = g.grade(sol, p).solution;
    assert.ok(!/undefined|NaN|\[object/.test(t), t); assert.equal(get(ctx, 'texify')(t), t, `${id}: no se vuelve fórmula`);
    for (const en of sol.ensayos) {
      assert.ok((p.alturas || alturas).includes(en.h), `${id}: ${en.h}`);
      if (p.ops) {
        assert.ok(R.MASAS.includes(en.m) && R.ROCE[en.r], id);
        for (const k of ['m', 'h', 'r']) if (!p.usa.includes(k)) assert.equal(en[k], p.ini[k], `${id}: ${k} no se puede cambiar`);
      }
    }
  }
  for (const meta of ['m', 'h', 'r']) {
    const p = mision(meta), g = G(), sol = g.solve(p);
    assert.equal(g.grade({ ...sol, concluye: (p.va + 1) % p.ops.length }, p).ok, false, meta);
    const flojos = { concluye: p.va, ensayos: [e(1), e(1.2, 20), e(2, 60, 'poco')] };
    assert.equal(g.listo(flojos, p), true, meta); assert.equal(g.grade(flojos, p).ok, false, meta);
  }
});

test('la bandera: solo 2.4 m, cuenta el último ensayo y cada error dice qué pasó sin dar la altura', () => {
  const p = mision('altura'), g = G(), con = (...hs) => g.grade({ ensayos: hs.map(h => ({ h })), concluye: null }, p).ok;
  assert.equal(con(2.4), true); assert.equal(con(2.2), false); assert.equal(con(2.4, 1.4), false);
  assert.match(R.fallo([{ h: 1.4 }], p), /1\.4 m.*sube solo 0\.4 m.*calor/);
  assert.match(R.fallo([{ h: 0.8 }], p), /se queda en el tramo/);
  assert.match(R.fallo([{ h: 2 }], p), /sube solo 1 m: no alcanza/);
  assert.match(R.fallo([{ h: 3 }], p), /sube 2 m: pasa la bandera/);
  for (const h of [0.8, 1.4, 2, 3]) assert.ok(!/2\.4/.test(R.fallo([{ h }], p)), R.fallo([{ h }], p));
});

test('el cuaderno y la gráfica se arman sin huecos y comparan solo lo comparable', () => {
  for (const x of labDe().ex) {
    const p = x.params, sol = G().solve(p), cols = R.columnas(p);
    sol.ensayos.forEach((_, i) => { const f = R.celdas(sol.ensayos, i, p); assert.equal(f.length, cols.length); assert.ok(!/undefined|NaN/.test(f.join()), f.join()); });
    if (p.meta === 'altura') { assert.equal(R.grafica(sol.ensayos, p), null); continue; }
    for (const ens of [[...sol.ensayos, e(4, 60, 'mucho'), e(0.2, 20, 'poco')], [e(4, 60, 'mucho')], []]) {
      const o = R.grafica(ens, p), svg = LAB.graficaSVG(o);
      assert.ok(!/undefined|NaN/.test(svg), svg.slice(0, 200));
      assert.ok((svg.match(/class="lab-reja"/g) || []).length <= 6);
      assert.ok(o.et.length <= 42, o.et);
      const xs = o.xs.map(v => v[0]);
      for (const q of o.puntos) assert.ok(q.x >= Math.min(...xs) && q.x <= Math.max(...xs) && q.y >= 0 && q.y <= o.ymax, `${p.meta}: ${q.x}, ${q.y}`);
    }
  }
  const cuales = o => o.puntos.map(q => q.i).join();
  const r = R.grafica([e(3, 40, 'mucho'), e(2, 40, 'liso'), e(2, 40, 'poco'), e(2, 40, 'mucho')], mision('r'));
  assert.equal(cuales(r), '1,2,3'); assert.equal(r.linea, 2); assert.match(r.et, /raya.*2 m/); assert.equal(r.puntos.map(q => q.t).join(), '2,1.6,1');
  const m = R.grafica([e(3, 20), e(1.2, 20), e(1.2, 40), e(1.2, 60)], mision('m'));
  assert.equal(cuales(m), '1,2,3'); assert.match(m.et, /1\.2 m/);
  assert.equal(cuales(R.grafica([e(0.2), e(0.8, 20), e(1.8)], mision('h'))), '0,2');
});

// El aparato sobre un dibujo de mentira.
function monta(meta = 'm') {
  const nodo = sel => {
    const at = {};
    return { at, dataset: {}, style: {}, textContent: '', innerHTML: '', isConnected: true, classList: { add() {}, remove() {}, toggle() {} },
      setAttribute(k, v) { at[k] = String(v); }, getAttribute: k => at[k] ?? null, removeAttribute(k) { delete at[k]; },
      closest(x) { return x === sel ? this : null; }, querySelector: () => null, querySelectorAll: () => [] };
  };
  const nodos = new Map(), de = x => nodos.get(x) || (nodos.set(x, nodo(x)), nodos.get(x));
  const svg = Object.assign(nodo('.lab-svg'), { querySelector: de, addEventListener() {}, setPointerCapture() {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 340, height: 372 }) });
  const fichas = {};
  const grupo = k => (fichas[k] ||= { onclick: null, querySelectorAll: () => [] });
  const mesa = { innerHTML: '', querySelector: x => (x === '.lab-svg' ? svg : { '.lab-cargas': grupo('m'), '.lab-tramos': grupo('r') }[x] || null) };
  const anotados = [], notas = [], ui = { locked: false, limpia() {} };
  const ap = R.aparato(mesa, { p: mision(meta), ui, nota: t => notas.push(t), anota: v => (anotados.push(v), [...anotados]) });
  const ev = (sel, x, y, extra) => ({ target: de(sel), pointerId: 1, clientX: x, clientY: y, preventDefault() {}, stopPropagation() {}, ...extra });
  const tecla = (sel, key = 'Enter') => svg.onkeydown(ev(sel, 0, 0, { key }));
  const gesto = (sel, a, c = a) => { svg.onpointerdown(ev(sel, ...a)); svg.onpointermove(ev(sel, ...c)); svg.onpointerup(ev(sel, ...c)); };
  const elige = (k, v) => grupo(k).onclick({ target: { closest: () => ({ dataset: { [k]: String(v) } }) } });
  const alto = () => de('.lab-carro').getAttribute('aria-valuenow'), fase = () => de('.lab-carro').getAttribute('data-fase');
  return { ap, ui, svg, mesa, anotados, notas, de, ev, tecla, gesto, elige, alto, fase };
}

test('arrastrar el carrito cambia la altura sin anotar; tocarlo lo suelta y volver a tocarlo lo devuelve', () => {
  const a = monta('m');
  assert.equal(a.alto(), '1.2'); assert.equal(a.fase(), 'listo');
  assert.equal(a.de('.lab-res-t').textContent, '');
  a.gesto('.lab-carro', [60, 143], [60, 107]);   // 36 unidades hacia arriba: un metro
  assert.equal(a.alto(), '2.2'); assert.equal(a.anotados.length, 0);
  a.gesto('.lab-carro', [60, 107], [60, 400]);
  assert.equal(a.alto(), '0.2', 'no baja del piso');
  a.gesto('.lab-carro', [60, 180], [60, -300]);
  assert.equal(a.alto(), '4');
  a.svg.onpointerdown(a.ev('.lab-carro', 20, 42)); a.svg.onpointermove(a.ev('.lab-carro', 20, 150)); a.svg.onpointercancel(a.ev('.lab-carro', 20, 150));
  assert.equal(a.alto(), '4', 'un gesto cancelado deja la altura como estaba'); assert.equal(a.anotados.length, 0);
  a.gesto('.lab-carro', [20, 42], [23, 45]);   // un temblor sigue siendo un toque
  assert.equal(a.anotados.length, 1); assert.equal(JSON.stringify(a.anotados[0]), JSON.stringify({ h: 4, m: 20, r: 'liso' }));
  assert.equal(a.fase(), 'llego'); assert.match(a.de('.lab-res-t').textContent, /8\.9 m\/s.*sube 4 m/); assert.equal(a.de('.lab-boton-t').textContent, 'Volver');
  a.gesto('.lab-carro', [320, 42]);
  assert.equal(a.fase(), 'listo'); assert.equal(a.anotados.length, 1); assert.equal(a.de('.lab-res-t').textContent, ''); assert.equal(a.de('.lab-boton-t').textContent, 'Soltar');
});

test('los botones actúan al soltar un toque quieto; el teclado hace lo mismo y las fichas devuelven el carrito', () => {
  const a = monta('m');
  for (const sel of ['lab-menos', 'lab-mas', 'lab-medir']) assert.match(a.svg.innerHTML, new RegExp(`class="${sel}" role="button" tabindex="0" aria-label="`), sel);
  a.svg.onpointerdown(a.ev('.lab-medir', 170, 344)); a.svg.onpointercancel(a.ev('.lab-medir', 170, 200));
  a.gesto('.lab-medir', [170, 344], [170, 300]);
  assert.equal(a.anotados.length, 0);
  a.gesto('.lab-mas', [278, 344]); assert.equal(a.alto(), '1.4');
  a.tecla('.lab-menos'); a.tecla('.lab-carro', 'ArrowDown'); assert.equal(a.alto(), '1');
  a.tecla('.lab-carro', 'End'); assert.equal(a.alto(), '4'); a.tecla('.lab-carro', 'Home'); assert.equal(a.alto(), '0.2');
  a.gesto('.lab-medir', [170, 344]);
  assert.equal(a.anotados.length, 1); assert.equal(a.fase(), 'llego');
  a.elige('m', 60);
  assert.equal(a.fase(), 'listo', 'otra carga empieza otro ensayo'); assert.match(a.de('.lab-que').textContent, /60 kg.*0\.2 m/);
  a.tecla('.lab-carro'); assert.equal(a.anotados.length, 2); assert.equal(a.anotados[1].m, 60);
  a.tecla('.lab-medir'); assert.equal(a.fase(), 'listo'); assert.equal(a.anotados.length, 2, '«Volver» no anota');
});

test('las barras muestran la energía y el carrito que no alcanza se queda en el tramo', () => {
  const a = monta('r');
  assert.match(a.de('.lab-v-pot').textContent, /800 J/); assert.match(a.de('.lab-v-cin').textContent, /^0 J/); assert.match(a.de('.lab-total').textContent, /800 J/);
  assert.equal(+a.de('.lab-b-pot').getAttribute('width') > 50, true);
  a.elige('r', 'mucho'); a.tecla('.lab-medir');
  assert.match(a.de('.lab-v-pot').textContent, /400 J/); assert.match(a.de('.lab-v-cal').textContent, /400 J/); assert.match(a.de('.lab-total').textContent, /800 J/);
  for (let i = 0; i < 7; i++) a.tecla('.lab-menos');
  a.tecla('.lab-medir');
  assert.match(a.de('.lab-res-t').textContent, /se queda en el tramo/); assert.match(a.notas.at(-1), /se quedó en el tramo/);
});

test('la bandera: no se ve nada hasta comprobar; «Marcar» anota la altura y al comprobar rueda', () => {
  const a = monta('altura');
  const barras = () => ['.lab-v-pot', '.lab-v-cin', '.lab-v-cal', '.lab-total'].map(s => a.de(s).textContent).join(' ');
  assert.equal(a.de('.lab-boton-t').textContent, 'Marcar');
  assert.ok(!/\d/.test(barras()), barras());
  a.tecla('.lab-carro'); a.gesto('.lab-carro', [40, 150]);
  assert.equal(a.anotados.length, 0, 'tocar el carrito no marca ni lo suelta'); assert.equal(a.fase(), 'listo');
  for (let i = 0; i < 5; i++) a.tecla('.lab-mas');
  a.tecla('.lab-medir');
  assert.equal(JSON.stringify(a.anotados), '[{"h":2}]');
  assert.ok(!/\d/.test(barras()), barras()); assert.equal(a.de('.lab-res-t').textContent, ''); assert.equal(a.fase(), 'listo');
  a.tecla('.lab-mas');   // se mueve después de marcar: al comprobar rueda lo marcado
  a.ui.locked = true; a.ap.cierra();
  assert.equal(a.alto(), '2'); assert.equal(a.fase(), 'llego'); assert.match(a.de('.lab-res-t').textContent, /sube 1 m/); assert.match(barras(), /400 J/);
  a.ap.pon([{ h: 2.4 }], 0);
  assert.equal(a.alto(), '2.4'); assert.match(a.de('.lab-res-t').textContent, /sube 1\.4 m/); assert.equal(a.anotados.length, 1);
});

// Con animación: el cuadro siguiente no llega hasta que la prueba quiera.
function conAnimacion(f) {
  let cuadro = null;
  ctx.requestAnimationFrame = g => { cuadro = g; return 1; }; ctx.cancelAnimationFrame = () => { cuadro = null; };
  const pasa = t => { const g = cuadro; cuadro = null; g?.(t); };
  try { f(pasa); } finally { delete ctx.requestAnimationFrame; delete ctx.cancelAnimationFrame; }
}

test('mientras rueda: tocar de nuevo lo hace llegar ya; cambiar algo descarta ese ensayo', () => conAnimacion(pasa => {
  const a = monta('m');
  a.tecla('.lab-medir');
  assert.equal(a.fase(), 'bajando'); assert.equal(a.anotados.length, 0);
  pasa(1000); pasa(1400);
  assert.equal(a.fase(), 'bajando'); assert.ok(+a.de('.lab-b-cin').getAttribute('width') > 0, 'las barras cambian mientras rueda');
  a.tecla('.lab-medir');
  assert.equal(a.anotados.length, 1); assert.equal(a.fase(), 'llego');
  a.tecla('.lab-medir'); a.tecla('.lab-medir'); a.gesto('.lab-carro', [60, 143]);
  assert.equal(a.anotados.length, 2, 'tocar el carrito en marcha también lo hace llegar');
  a.tecla('.lab-medir'); a.tecla('.lab-medir');
  a.elige('m', 40);
  assert.equal(a.anotados.length, 2); assert.equal(a.fase(), 'listo'); assert.match(a.notas.at(-1), /no se anotó/);
  // Y si nadie toca, llega solo.
  a.tecla('.lab-medir'); pasa(5000); pasa(9000);
  assert.equal(a.anotados.length, 3); assert.equal(a.fase(), 'llego');
}));

test('en la misión de la altura, cuatro veces la altura da justo el doble de rapidez y sin el ejemplo de la lección', () => {
  const p = mision('h'), hs = p.alturas;
  assert.equal(hs.join(), '0.2,0.45,0.8,1.25,1.8,2.45,3.2');
  assert.equal(hs.map(h => R.rapidez(e(h))).join(), '2,3,4,5,6,7,8', 'rapideces sin redondeo');
  for (const h of hs) assert.equal(R.sube(e(h)), h, 'sin roce sube lo mismo que salió');
  const pares = hs.flatMap(a => hs.filter(b => Math.abs(b - 4 * a) < 1e-9).map(b => [a, b]));
  assert.equal(pares.length, 3);
  for (const [a, b] of pares) assert.equal(R.rapidez(e(b)), 2 * R.rapidez(e(a)));
  assert.ok(hs.includes(p.ini.h) && !pares.some(x => x.includes(p.ini.h)), 'no arranca en un par ya servido');
  // La lección ya dice que desde 80 cm se llega a 4 m/s: ni la solución ni la explicación lo repiten.
  const x = labDe().ex[1];
  assert.ok(!G().solve(p).ensayos.some(en => en.h === 0.8));
  assert.ok(!/0\.8 m/.test(x.explain), x.explain); assert.match(x.explain, /De 0\.45 a 1\.8 m pasa de 3 a 6 m\/s/);
  // El carrito se mueve solo por esas alturas: con el dedo, con − y + y con el teclado.
  const a = monta('h');
  assert.equal(a.alto(), '1.25');
  a.gesto('.lab-mas', [278, 344]); assert.equal(a.alto(), '1.8');
  a.tecla('.lab-menos'); a.tecla('.lab-carro', 'ArrowDown'); assert.equal(a.alto(), '0.8');
  a.tecla('.lab-carro', 'End'); assert.equal(a.alto(), '3.2'); a.tecla('.lab-mas'); assert.equal(a.alto(), '3.2');
  a.gesto('.lab-carro', [40, 71], [40, 170]); assert.equal(a.alto(), '0.45');
  a.tecla('.lab-medir'); assert.match(a.de('.lab-res-t').textContent, /abajo 3 m\/s · sube 0\.45 m/);
});

test('un carrito que ya llegó vuelve apenas se toca: no salta de lado a mitad de un arrastre', () => {
  const a = monta('m');
  a.tecla('.lab-medir');
  assert.equal(a.fase(), 'llego');
  a.svg.onpointerdown(a.ev('.lab-carro', 280, 143));
  assert.equal(a.fase(), 'listo');
  a.svg.onpointermove(a.ev('.lab-carro', 280, 60)); a.svg.onpointerup(a.ev('.lab-carro', 280, 60));
  assert.equal(a.alto(), '1.2'); assert.equal(a.anotados.length, 1);
});

test('las barras usan la mayor energía de su misión, y el resumen nombra lo que se pregunta', () => {
  const ancho = (a) => +a.de('.lab-b-pot').getAttribute('width');
  assert.equal(ancho(monta('r')), 88);      // 800 de 1600 J (40 kg, 4 m)
  assert.equal(ancho(monta('h')), 68.8);    // 500 de 1280 J (40 kg, 3.2 m)
  assert.equal(ancho(monta('m')), 17.6);    // 240 de 2400 J (hasta 60 kg)
  const a = monta('altura'); a.ap.pon([{ h: 4 }], 0); a.ap.pon([{ h: 1 }], 0);
  assert.equal(ancho(a), 0);
  assert.match(labDe().resumen, /carga, altura, roce y calor/);
});

test('a 300 px: las fichas del tramo caben en una fila y la línea de salida no tacha los rótulos de altura', () => {
  const a = monta('r');
  for (const n of ['sin', 'poco', 'mucho']) assert.match(a.mesa.innerHTML, new RegExp(`<b>${n}</b><small>roce</small>`), n);
  // Cada rótulo va por encima de su altura (la línea de salida pasa por debajo).
  for (const h of [1, 2, 3, 4]) assert.match(a.svg.innerHTML, new RegExp(`x="170" y="${186 - h * 36 - 5}">${h} m<`), `${h} m`);
});

test('entra a la app: kit común, archivo en orden y guía', () => {
  const t = read('js/games/lab-rampa.js');
  assert.match(t, /LAB\.juego\('lab-rampa'/); assert.match(t, /LAB\.asas\(/);
  assert.ok(!/lab-concluye|lab-cuaderno/.test(t), 'el cuaderno y la conclusión los pone el kit');
  const at = f => html.indexOf(`src="${f}"`);
  assert.ok(at('js/games/lab-rampa.js') > at('js/games/lab-kit.js'));
  assert.ok(sw.includes("'js/games/lab-rampa.js'"));
  assert.ok(GUIDES['lab-rampa']?.length, 'sin guía');
  assert.ok(!/RAMPA\s*\./.test(read('js/courses/preicfes-labs.js')), 'los datos no dependen del juego');
});
