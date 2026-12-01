// «Cuentas desde Cero» (pu-cuentas, spec 2026-12-01-vacios-preuda): primer mundo de Razonamiento lógico. Las cuatro lecciones, sus
// juegos con escena (js/games/preuda-cuentas-escena.js), las claves revisadas con otra cuenta y su explicación detallada.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT, enRepo } = require('./load');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const all = enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|explora|conceptos|gimnasio/.test(f) && !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...all]);
const GAMES = get(ctx, 'GAMES'), K = get(ctx, 'XPK'), GUIDES = get(ctx, 'GUIDES'), EXPLORA = get(ctx, 'EXPLORA'), WORLDS = get(ctx, 'WORLDS');
const C = get(ctx, 'COURSES').find(c => c.id === 'preuda'), U = C.units.find(u => u.world === 'pu-cuentas');
const L = id => U.lessons.find(l => l.id === id);
const ZONA = 'completa-solucion,caza-error,opcion-examen';
const LISTA = {
  'pu-ct-1': 'ct-arma-billetes,ct-valor-puesto,ct-funde-diez,ct-cifra-escondida,ct-rompe-diez,ct-resta-comprobada,ct-tira-recta',
  'pu-ct-2': 'ct-estira-rectangulo,ct-todos-rectangulos,ct-tabla-huecos,ct-dobla-tabla,ct-bloques-producto,ct-producto-dos-cifras,ct-lanza-tablas',
  'pu-ct-3': 'ct-reparte-platos,ct-arma-grupos,ct-division-larga,ct-devuelve-dividendo,ct-division-comprobada,ct-que-hago-residuo,ct-lanza-cociente',
  'pu-ct-4': 'ct-compara-decimales,ct-alinea-puntos,ct-devuelta-monedas,ct-area-decimales,ct-reparte-decimales,ct-punto-estima,ct-lanza-decimal',
};
const lecciones = Object.keys(LISTA).flatMap(id => L(id).ex.slice(0, 7));
const J = [...lecciones, ...U.exam.items.map(it => it.ex)].filter(e => e.game.startsWith('ct-')).map(e => ({ e, G: GAMES[e.game], p: e.params }));
const P = g => lecciones.find(e => e.game === g).params;
const malo = s => /NaN|undefined|Infinity|(width|height|r)="-/.test(s);
const num = s => Number(String(s).replace('−', '-'));
const red = x => Math.round(x * 1e6) / 1e6;
const calcula = t => Function(`return ${t.replace(/\\cdot|×/g, '*').replace(/\\div|÷/g, '/').replace(/−/g, '-')}`)();

test('el mundo abre el componente: es el primero, gratis, con su lámina y sus cuatro lecciones', () => {
  assert.equal(C.units[0], U);
  assert.equal(U.block, 'razonamiento');
  assert.equal(U.lessons.map(l => l.id).join(), Object.keys(LISTA).join());
  assert.equal(WORLDS['pu-cuentas'].name, 'Cuentas desde Cero');
  const prueba = get(ctx, 'catalogo')([C]).filter(r => r.prueba && r.tipo === 'leccion').map(r => r.id);
  assert.ok(prueba.includes('pu-ct-1') && !prueba.includes('pu-cm-1'), prueba.join());
});

test('cada lección: siete juegos del mundo en orden, el último en movimiento, y la zona de examen', () => {
  for (const id in LISTA) assert.equal(L(id).ex.map(e => e.game).join(), `${LISTA[id]},${ZONA}`, id);
});

test('la solución gana, el inicio no, no nace listo, hay guía, pista y texto sin huecos', () => {
  assert.equal(J.length, 28 + 8);
  for (const { e, G, p } of J) {
    assert.equal(G.xp, true, e.game);
    assert.equal(G.grade(G.solve(p), p).ok, true, `${e.game}: solve`);
    assert.equal(G.grade(G.ini(p), p).ok, false, e.game); assert.equal(G.grade(undefined, p).ok, false, e.game);
    assert.equal(G.listo(G.ini(p), p), false, e.game); assert.equal(G.listo(G.solve(p), p), true, e.game);
    const t = G.texto(p);
    assert.ok(t && !malo(t) && (t.match(/\$/g) || []).length % 2 === 0, `${e.game}: ${t}`);
    assert.ok(GUIDES[e.game], e.game); assert.ok(e.hint.length >= 30, `${e.game}: ${e.hint}`);
  }
});

test('figuras: una sola respuesta entre todos los valores, la escena no tiene huecos y las manijas caben', () => {
  const ok = {};
  for (const { e, G, p } of J.filter(j => j.G.figura)) {
    const ms = G.manijas(p), buenas = new Set();
    const prueba = (v, i) => {
      if (i < ms.length) {
        const m = ms[i], ks = [].concat(m.k);
        if (ks.length > 1) { for (let x = m.min[0]; x <= m.max[0]; x++) for (let y = m.min[1]; y <= m.max[1]; y++) prueba({ ...v, [ks[0]]: x, [ks[1]]: y }, i + 1); return; }
        for (let x = m.min; x <= m.max; x += m.paso) prueba({ ...v, [ks[0]]: x }, i + 1);
        return;
      }
      // Las posiciones que el límite de la manija no deja alcanzar no cuentan.
      if (ms.some(m => m.limita && !m.limita(v))) return;
      if (G.grade(v, p).ok) { buenas.add(Object.values(v).join()); assert.ok(!malo(G.bien(v, p))); } else if (G.listo(v, p)) { const a = G.aviso(v, p); assert.ok(a.length > 10 && !malo(a), `${e.game}: ${a}`); }
    };
    prueba({}, 0);
    assert.equal(buenas.size, 1, `${e.game}: ${[...buenas]}`);
    if (lecciones.includes(e)) ok[e.game] = [...buenas][0];
    for (const v of [G.ini(p), G.solve(p)]) for (const f of [0, 0.5, 1]) assert.ok(!malo(G.dib(v, K, p, f)), e.game);
    for (const m of ms) if (m.en) for (const v of [m.min, m.max]) { const [x, y] = m.en({ w: v[0], h: v[1] }); assert.ok(x >= 8 && x <= 332 && y >= 10 && y <= G.alto(p) - 10, `${e.game}: ${x}, ${y}`); assert.equal(m.de(x, y).map(red).join(), v.join()); }
  }
  assert.equal(JSON.stringify(ok), JSON.stringify({ 'ct-arma-billetes': '1,15,3', 'ct-funde-diez': '1,1', 'ct-rompe-diez': '1,1', 'ct-estira-rectangulo': '9,4', 'ct-reparte-platos': '7', 'ct-arma-grupos': '6', 'ct-alinea-puntos': '4', 'ct-devuelta-monedas': '1,1,3,1' }));
});

test('figuras: las claves salen de la cuenta', () => {
  const f = P('ct-funde-diez'); assert.equal(f.d * 10 + f.u, 86 + 59);
  const r = P('ct-rompe-diez'); assert.equal(r.c * 100 + r.d * 10 + r.u - (r.q[0] * 100 + r.q[1] * 10 + r.q[2]), 144);
  const a = P('ct-alinea-puntos'); assert.equal(red(+a.a + +a.b), +a.suma);
  const d = P('ct-devuelta-monedas'), s = GAMES['ct-devuelta-monedas'].solve(d); assert.equal(s.a * 5000 + s.b * 1000 + s.c * 100 + s.e * 50, Math.round((20 - 13.65) * 1000));
  const g = P('ct-arma-grupos'); assert.equal(GAMES['ct-arma-grupos'].solve(g).g, Math.floor(38 / 6));
});

test('marcas: solo se marcan las ciertas, sin tarjetas encimadas y con aviso para cada error', () => {
  const ciertas = {
    'ct-resta-comprobada': t => { const [a, b, c] = t.match(/\d+/g).map(Number); return a - b === c; },
    'ct-division-comprobada': t => { const [n, d, q, r] = t.match(/\d+/g).map(Number); return d * q + r === n && r < d; },
  };
  const dichos = {
    'ct-compara-decimales': [true, true, false, true, false, false],
  };
  for (const { e, G, p } of J.filter(j => j.G.marca)) {
    const sol = G.solve(p).on, st = G.sitios(p);
    if (ciertas[e.game]) p.casos.forEach((c, i) => assert.equal(sol[i], ciertas[e.game](c.t), c.t));
    if (dichos[e.game]) assert.equal(sol.join(), dichos[e.game].join(), e.game);
    if (e.game === 'ct-todos-rectangulos') p.casos.forEach(([a, b], i) => assert.equal(sol[i], a * b === p.n, `${a}×${b}`));
    assert.ok(sol.some(Boolean) && sol.some(x => !x), e.game);
    st.forEach((a, i) => { assert.ok(a.x - a.w / 2 >= 1 && a.x + a.w / 2 <= 339 && a.y - a.h / 2 >= 0 && a.y + a.h / 2 <= G.alto(p), `${e.game} ${i}`); assert.ok(!malo(G.cara(K, p, i, true))); st.slice(i + 1).forEach(b => assert.ok(Math.abs(a.x - b.x) >= (a.w + b.w) / 2 || Math.abs(a.y - b.y) >= (a.h + b.h) / 2, e.game)); });
    for (let i = 0; i < st.length; i++) { const on = sol.map((x, k) => (k === i ? !x : x)); if (!on.some(Boolean)) continue; assert.equal(G.grade({ on }, p).ok, false); const av = G.aviso({ on }, p); assert.ok(av.length > 10 && !malo(av), `${e.game} ${i}: ${av}`); }
  }
});

test('rótulos: las fichas alcanzan y caben, los lugares no se pisan y cada error tiene aviso', () => {
  for (const { e, G, p } of J.filter(j => j.G.rotula)) {
    const f = [...G.fichas(p)], m = G.metas(p), sl = G.slots(p);
    assert.equal(sl.length, m.length, e.game);
    for (const x of m) { const k = f.indexOf(x); assert.ok(k >= 0, `${e.game}: falta ${x}`); f.splice(k, 1); }
    assert.ok(f.length >= 1, `${e.game}: sin fichas que sobren`);
    sl.forEach((a, i) => { assert.ok(a.x - a.w / 2 >= 1 && a.x + a.w / 2 <= 339 && a.y - a.h / 2 >= 0 && a.y + a.h / 2 <= G.alto(p), `${e.game} ${i}`); sl.slice(i + 1).forEach(b => assert.ok(Math.abs(a.x - b.x) >= (a.w + b.w) / 2 - 8 || Math.abs(a.y - b.y) >= (a.h + b.h) / 2, `${e.game} se pisan`)); for (const t of G.fichas(p)) assert.ok(Math.max(36, t.length * 8 + 16) <= a.w + 4, `${e.game}: «${t}» no cabe en ${a.w}`); });
    for (const q of [0, 0.5, 1]) assert.ok(!malo(G.fondo(K, p, q)), e.game);
    assert.ok(G.bien(p).length > 4, e.game);
    m.forEach((x, i) => { for (const y of new Set(G.fichas(p))) if (y !== x) { const s = { q: m.map((z, j) => [j === i ? y : z]) }; assert.equal(G.grade(s, p).ok, false); const a = G.aviso(s, p); assert.ok(a?.length > 10 && !malo(a), `${e.game} ${i}:${y}`); } });
    for (const k of Object.keys(p.trampas || {})) { const [i, t] = k.split(':'), r = [...p.fichas]; m.slice(0, +i).forEach(x => r.splice(r.indexOf(x), 1)); assert.ok(r.includes(t) && m[+i] !== t, `${e.game}: trampa ${k}`); }
  }
});

test('rótulos: las claves salen de la cuenta', () => {
  assert.equal(P('ct-valor-puesto').metas.map(Number).reduce((a, b) => a + b), 5308);
  const c = P('ct-cifra-escondida'); let k = 0;
  const [a, b, s] = c.filas.map(f => +f.map(x => (x === '?' ? c.metas[k++] : x)).join(''));
  assert.equal(a + b, s);
  for (const it of U.exam.items.filter(x => x.ex.game === 'ct-cifra-escondida')) { let j = 0; const [x, y, z] = it.ex.params.filas.map(f => +f.map(v => (v === '?' ? it.ex.params.metas[j++] : v)).join('')); assert.equal(x + y, z); }
  const t = P('ct-tabla-huecos'); assert.equal(GAMES['ct-tabla-huecos'].metas(t).join(), '42,63,48,49');
  assert.equal(P('ct-dobla-tabla').metas.join(), '14,28,56');
  for (const j of J.filter(x => x.e.game === 'ct-bloques-producto')) { const m = j.G.metas(j.p).map(Number); assert.equal(m.slice(0, 4).reduce((x, y) => x + y), m[4]); assert.equal(m[4], j.p.a * j.p.b); }
  assert.equal(GAMES['ct-producto-dos-cifras'].metas(P('ct-producto-dos-cifras')).join(), '115,920,1035');
  const d = P('ct-division-larga'), m = GAMES['ct-division-larga'].metas(d).map(Number); assert.equal(100 * m[0] + 10 * m[2] + m[4], Math.floor(d.n / d.d)); assert.equal(m[5], d.n % d.d); assert.equal(m.join(), '2,13,3,16,4,0');
  for (const j of J.filter(x => x.e.game === 'ct-devuelve-dividendo')) { const [pr, r, n] = j.p.metas.map(Number), [c1, r1] = j.p.s.match(/\d+/g).map(Number), dv = +j.p.s2.match(/\d+/)[0]; assert.equal(pr, c1 * dv); assert.equal(r, r1); assert.equal(n, pr + r); assert.ok(r < dv); }
  assert.equal(P('ct-que-hago-residuo').metas.join(), [Math.ceil(50 / 4), Math.floor(50 / 6), 50 % 8, Math.floor(50 / 4)].join());
  const ev = U.exam.items.find(x => x.ex.game === 'ct-que-hago-residuo').ex.params; assert.equal(ev.metas.join(), [Math.ceil(130 / 30), Math.floor(130 / 12), 130 % 9, Math.floor(130 / 8)].join());
  assert.equal(GAMES['ct-area-decimales'].metas(P('ct-area-decimales')).join(), '2,0.4,1,0.2,3.6');
  const r = P('ct-reparte-decimales').metas.map(Number); assert.equal(r[0], Math.floor(27 / 6)); assert.equal(r[1], 27 % 6); assert.equal(r[2], r[1] * 10); assert.equal(r[3], r[2] / 6); assert.equal(r[4], 27 / 6);
  for (const j of J.filter(x => x.e.game === 'ct-punto-estima')) j.p.et.forEach((t, i) => { const [cuenta, cifras] = t.split(': cifras '), v = red(calcula(cuenta)); assert.equal(String(v), j.p.metas[i], t); assert.equal(j.p.metas[i].replace('.', '').replace(/^0+/, '').replace(/0+$/, ''), cifras.replace(/0+$/, ''), t); });
});

test('en movimiento: cada tiro se alcanza con la perilla y da la cuenta', () => {
  for (const { e, G, p } of J.filter(j => j.G.tiros)) {
    assert.equal(p.tiros.length, 3, e.game);
    for (const t of p.tiros) {
      assert.equal(red(calcula(t.c)), t.r, t.c);
      const o = G.perilla(t, p), m = G.meta(t, p);
      assert.ok(Number.isInteger(m) && m > o.min && m <= o.max, `${e.game}: ${t.c} → ${m}`);
      assert.equal(num(o.lee(m)), t.r, t.c);
      for (const v of [null, o.min, m, o.max]) for (const f of [0, 0.5, 1]) assert.ok(!malo(G.dib(t, v, K, p, f)), `${e.game} ${v}`);
      for (const v of [m - 1, m + 1]) { const a = G.falla(t, v, p); assert.ok(a.length > 10 && !malo(a), a); }
    }
    const s = G.ini(p); assert.equal(G.tira(s, G.meta(p.tiros[0], p), p).n, 1); assert.equal(G.tira(s, G.meta(p.tiros[0], p) + 1, p).fallos, 1);
  }
});

test('zona de examen y evaluación: las claves, hechas otra vez', () => {
  const op = id => { const e = L(id).ex.at(-1).params; return e.options[e.answer]; };
  assert.equal(op('pu-ct-1'), `${1250 - 385 - 470 + 90} kg`);
  assert.equal(op('pu-ct-2'), `${4 * 38 * 5} puestos`);
  assert.equal(op('pu-ct-3'), `${Math.floor(215 / 12)} pedazos y sobran ${215 % 12} cm`);
  assert.equal(op('pu-ct-4'), `${red(2 * 2.4 + 4 * 0.85)} mil`);
  const ev = U.exam.items.filter(x => x.ex.game === 'opcion-examen').map(x => x.ex.params.options[x.ex.params.answer]);
  assert.equal(ev.join('|'), [`${800 - 365 + 148} puntos`, `${18 * 12} ventanas`, `${Math.floor(500 / 16)} y sobran ${500 % 16}`, `${40.5 / 3} mil`].join('|'));
  const huecos = id => get(ctx, 'EXQ').blanksOf(L(id).ex.at(-3).params).join();
  assert.equal(huecos('pu-ct-1'), [640 - 275, 365 + 180, 365 + 275].join());
  assert.equal(huecos('pu-ct-2'), [14 - 8, 6 * 20, 6 * 6, 6 * 26].join());
  assert.equal(huecos('pu-ct-3'), [20 * 6, 157 - 120, Math.floor(37 / 6), Math.floor(157 / 6), 157 % 6].join());
  assert.equal(huecos('pu-ct-4'), [3 * 4.5, 3 * 4.5 + 8.75, 30 - (3 * 4.5 + 8.75)].join());
  assert.equal(U.exam.items.length, 12);
});

test('explicación: detallada, con los ejercicios intercalados y los ejemplos distintos de las cuentas de los ejercicios', () => {
  for (const id in LISTA) {
    const E = EXPLORA[id];
    assert.ok(E?.detalle && E.practica, id);
    const texto = JSON.stringify(E.pasos.map(p => [p.texto, p.idea, p.momentos?.map(m => [m.dice, m.cuenta])]));
    const usadas = { 'pu-ct-1': ['86 + 59', '302 − 158', '350 + 280'], 'pu-ct-2': ['13 × 14', '23 × 45', '6 × 7 = 42'], 'pu-ct-3': ['936', '29 galletas'], 'pu-ct-4': ['12.4 + 3.75', '13.65', '1.5 × 2.4'] }[id];
    for (const u of usadas) assert.ok(!texto.includes(u), `${id} repite «${u}»`);
  }
});

test('gimnasio: un reto de Fuerza y uno de Élite, con concepto', () => {
  const retos = get(ctx, 'GYM_RETOS').filter(r => r.after.some(a => a.startsWith('pu-ct-')));
  assert.equal(retos.map(r => r.level).sort().join(), '2,3');
  for (const r of retos) assert.ok(get(ctx, 'CONCEPTOS')[r.steps[0].concept], r.id);
});
