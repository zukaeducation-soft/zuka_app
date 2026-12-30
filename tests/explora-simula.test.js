// Simulaciones dentro de la explicación (spec 2026-12-01-preicfes-mejoras-aprendizaje): el estudiante mueve una variable y la
// escena responde en vivo; la cuenta se escribe sola. Kit `SIM` y tipo `simula` (js/explora-simula.js), línea de tiempo
// `xpLinea` (Sociales) y mapa de argumento `mapa` (js/explora-mapa.js, Lectura).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const lista = [...html.matchAll(/src="(js\/[^"]+)"/g)].map(m => m[1]);
const archivos = lista.slice(lista.indexOf('js/explora.js'), lista.indexOf('js/player.js')).filter(f => /^js\/explora/.test(f));
const ctx = loadScripts(archivos);
const XP = get(ctx, 'XP'), EXPLORA = get(ctx, 'EXPLORA'), SIM = get(ctx, 'SIM'), XPK = get(ctx, 'XPK'), XP_SUMA = get(ctx, 'XP_SUMA');
const pasos = (id, f) => EXPLORA[id].pasos.filter(f);
const todos = f => Object.entries(EXPLORA).flatMap(([id, L]) => L.pasos.filter(f).map(p => [id, p]));

test('el kit y sus contenidos están en la app, en orden', () => {
  const pos = f => html.indexOf(`src="${f}"`);
  for (const f of ['js/explora-simula.js', 'js/explora-mapa.js', 'js/explora-sim-icf-cn.js', 'js/explora-sim-icf-sc.js', 'js/explora-sim-icf-lc.js']) assert.ok(pos(f) > 0, f);
  assert.ok(pos('js/explora-simula.js') > pos('js/explora-viva.js'), 'el kit va después de las piezas vivas');
  for (const f of ['js/explora-sim-icf-cn.js', 'js/explora-sim-icf-sc.js', 'js/explora-sim-icf-lc.js']) {
    assert.ok(pos(f) > Math.max(...lista.filter(x => /explora-det-/.test(x)).map(pos)), `${f} después de las lecciones detalladas`);
    assert.ok(pos(f) < pos('js/player.js'));
  }
  assert.match(fs.readFileSync(path.join(ROOT, 'tools/empaquetar.js'), 'utf8'), /XP_SUMA/, 'el empaquetador reconoce de qué curso son');
});

// Todas las combinaciones de los mandos de un modelo.
function rejilla(M) {
  let l = [{ ...M.v }];
  for (const [k, m] of Object.entries(M.mandos)) {
    const vals = []; for (let x = m.min; x <= m.max + 1e-9; x += m.paso) vals.push(Math.round(x * 1000) / 1000);
    l = l.flatMap(v => vals.map(x => ({ ...v, [k]: x })));
  }
  return l;
}

test('cada modelo dibuja, cuenta y responde en todos los valores de sus mandos', () => {
  const nombres = Object.keys(SIM.modelos);
  assert.ok(nombres.length >= 10, `hay ${nombres.length} modelos`);
  for (const n of nombres) {
    const M = SIM.modelos[n];
    for (const k of Object.keys(M.mandos)) { assert.ok(k in M.v, `${n}: ${k} tiene valor de partida`); assert.ok(M.mandos[k].et, `${n}: ${k} tiene rótulo`); }
    for (const v of rejilla(M)) {
      const c = M.calc(v), svg = M.dib(v, XPK, c), lee = M.lee(v, c), dice = M.dice(v, c);
      assert.ok(typeof svg === 'string' && svg.length > 80, `${n}: dibujo`);
      assert.ok(!/NaN|undefined|Infinity/.test(svg + lee + dice), `${n} con ${JSON.stringify(v)}: ${(svg + lee + dice).match(/.{30}(NaN|undefined|Infinity).{10}/)?.[0]}`);
      if (Object.keys(M.mandos).length) assert.ok(dice.length > 10 && dice.length <= 110,   // las escenas de historia (sin mandos) llevan la frase en cada momento
         `${n}: frase de ${dice.length} letras: ${dice}`);
      const lona = svg.replace(/<g data-bio="" data-xk[^>]*>.*?<\/g>/g, '');   // una figura HIS se dibuja en sus propias coordenadas
      for (const m of lona.matchAll(/ (?:y|cy|y1|y2)="(-?[\d.]+)"/g)) assert.ok(+m[1] >= -2 && +m[1] <= M.alto + 2, `${n}: se sale del alto (${m[1]}) con ${JSON.stringify(v)}`);
      for (const m of lona.matchAll(/ (?:x|cx|x1|x2)="(-?[\d.]+)"/g)) assert.ok(+m[1] >= -2 && +m[1] <= 342, `${n}: se sale del ancho (${m[1]}) con ${JSON.stringify(v)}`);
    }
  }
});

test('la ciencia de los modelos', () => {
  const c = (n, v) => { const M = SIM.modelos[n], x = { ...M.v, ...v }; return M.calc(x); };
  assert.equal(c('circuito', { V: 12, R: 4 }).I, 3);
  assert.equal(c('circuito', { V: 6, R: 3 }).P, 12);
  for (const f of [1, 2, 4, 8]) assert.equal(c('onda', { f }).lam * f, 8, 'rapidez fija');
  assert.equal(c('flota', { m: 100, vol: 200 }).d, 0.5);
  assert.equal(c('flota', { m: 160, vol: 100 }).hunde, true);
  assert.equal(c('flota', { m: 80, vol: 100 }).hunde, false);
  assert.equal(c('ph', { pH: 4 }).veces, 1000);
  assert.equal(c('ph', { pH: 9 }).veces, 100);
  assert.equal(c('neutraliza', { ac: 6, ba: 6 }).sobra, 0);
  assert.equal(c('punnett', { a: 1, b: 1 }).dom, 3);
  assert.equal(c('punnett', { a: 0, b: 2 }).dom, 4);
  assert.equal(c('punnett', { a: 1, b: 2 }).dom, 2);
  assert.equal(c('punnett', { a: 2, b: 2 }).dom, 0);
  assert.equal(c('piramide', { E: 5000, n: 3 }).llega, 50);
  assert.equal(c('gas', { V: 1, T: 300 }).P, 8);
  assert.equal(c('gas', { V: 4, T: 600 }).P, 4);
  assert.equal(c('fuerzas', { F1: 8, F2: 2, m: 2 }).a, 3);
  for (const h of [0, 2.5, 5, 10]) { const e = c('energia', { h }); assert.equal(e.Ep + e.Ec, 200, 'la energía se conserva'); }
  assert.equal(c('energia', { h: 7.5 }).Ec, 50);
  assert.equal(c('calienta', { t: 3 }).T, 0);
  assert.equal(c('calienta', { t: 3 }).plano, true);
  assert.equal(c('calienta', { t: 7 }).T, 50);
  assert.equal(c('calienta', { t: 11 }).T, 100);
  assert.equal(c('mercado', { p: 6 }).dif, 0);
  assert.ok(c('mercado', { p: 9 }).dif > 0, 'caro: sobra');
  assert.ok(c('mercado', { p: 3 }).dif < 0, 'barato: falta');
  assert.equal(c('mercado', { p: 4, ofe: 2 }).dif, 0, 'más cosecha: equilibrio más barato');
  assert.equal(c('mercado', { p: 6, ofe: 2, dem: 2 }).dif, 0);
});

test('cada paso con simulación se puede cumplir con sus mandos y no nace cumplido', () => {
  const l = todos(p => p.tipo === 'simula');
  assert.ok(l.length >= 15, `hay ${l.length} pasos`);
  for (const [id, p] of l) {
    const M = SIM.modelos[p.sim], t = XP.simula;
    assert.ok(M, `${id}: modelo ${p.sim}`);
    assert.equal(t.ok(t.ini(p), p), false, `${id}: nace cumplido`);
    assert.equal(t.ok(t.sol(p), p), true, `${id}: no se puede cumplir`);
    assert.ok(p.manijas.length >= 1 && p.manijas.length <= 3);
    for (const [k, x] of Object.entries(p.sol)) {
      const m = p.manijas.find(q => q.k === k);
      assert.ok(m, `${id}: la solución mueve ${k}, que no tiene mando`);
      assert.ok(x >= m.min && x <= m.max && Math.abs((x - m.min) / m.paso - Math.round((x - m.min) / m.paso)) < 1e-9, `${id}: ${k} = ${x} no cae en una marca`);
      assert.notEqual(p.v[k], x, `${id}: ${k} ya está en la respuesta`);
    }
    assert.ok(p.alto >= M.alto + 44 * p.manijas.filter(m => !m.en).length, `${id}: caben el dibujo y sus reglas`);
    assert.ok(p.texto.includes('**'), `${id}: el enunciado resalta qué se mueve`);
    if (p.predice) {
      assert.ok(p.predice.ops.length === 3 && p.predice.bien >= 0 && p.predice.bien < 3, `${id}: tres predicciones`);
      assert.ok(p.predice.q.length <= 90 && p.predice.porque.length <= 92, `${id}: predicción corta (${p.predice.porque.length})`);
      assert.equal(t.ok({ ...t.sol(p), pred: null }, p), false, `${id}: primero se predice`);
      if (!p.revisa) assert.match(t.dice({ ...t.sol(p), pred: (p.predice.bien + 1) % 3 }, p), /^No era eso\. /, 'el error se explica');
      assert.ok(t.dice({ ...t.sol(p), pred: 1 }, p).length <= 110);
    }
  }
  assert.ok(l.filter(([, p]) => p.predice).length >= 8, 'predecir, mirar y explicar');
});

test('las simulaciones están en Ciencias y en Sociales', () => {
  const con = (id, sim) => pasos(id, p => (p.tipo === 'simula' && p.sim === sim) || (p.tipo === 'vive' && sim === 'fuerzas' && p.mundo === 'empuje')).length;
  const cn = [['icf-cn-electrico-1', 'circuito'], ['icf-cn-ondas-1', 'onda'], ['icf-cn-materia-1', 'calienta'], ['icf-cn-materia-1', 'flota'], ['icf-cn-reacciones-3', 'ph'],
    ['icf-cn-reacciones-3', 'neutraliza'], ['icf-cn-herencia-1', 'punnett'], ['icf-cn-ecosistemas-1', 'piramide'], ['icf-cn-gases-1', 'gas'], ['icf-cn-movimiento-2', 'fuerzas'], ['icf-cn-energia-1', 'energia']];
  for (const [id, sim] of cn) assert.ok(con(id, sim) >= 1, `${id} usa ${sim}`);
  assert.ok(con('icf-sc-economia-1', 'mercado') >= 2);
});

test('lo añadido es práctica dentro de un capítulo que ya explicaba la idea', () => {
  assert.ok(Object.keys(XP_SUMA).length >= 12);
  for (const id of Object.keys(XP_SUMA)) {
    const L = EXPLORA[id], ult = L.caps.length - 1;
    const nuevos = L.pasos.filter(p => (['simula', 'vive', 'mapa', 'charla', 'letrero'].includes(p.tipo) || p.linea) && !p.conecta && !p.prepara);   // el hilo (xpCambia) no es práctica añadida
    assert.equal(nuevos.length, XP_SUMA[id], id);
    for (const p of nuevos) {
      assert.ok(p.cap < ult, `${id}: no va en el problema final`);
      assert.match(p.texto, /^\*\*Tu turno\.\*\* /);
      assert.equal(L.pasos.find(q => q.cap === p.cap).tipo, 'muestra', `${id}: el capítulo abre explicando`);
    }
  }
});

test('Sociales: la línea de tiempo se arma arrastrando y sus fichas caben', () => {
  const l = todos(p => p.linea);
  assert.ok(l.some(([id]) => id === 'icf-sc-historia-1'));
  for (const [id, p] of l) {
    assert.equal(p.tipo, 'fichas');
    const años = p.linea.map(h => h[0]);
    assert.equal(años.join(), [...años].sort((a, b) => a - b).join(), `${id}: los años van en orden`);
    assert.equal(p.meta.join('|'), p.linea.map(h => h[1]).join('|'));
    assert.notEqual(p.fichas.slice(0, p.meta.length).join('|'), p.meta.join('|'), `${id}: las fichas no salen ordenadas`);
    for (const f of p.fichas) assert.ok(f.length * 8 + 16 <= p.slots[0].w, `${id}: ficha larga «${f}»`);
    assert.ok(p.pista && typeof p.fondo(XPK, {}, []) === 'string');
    assert.equal(XP.fichas.ok(XP.fichas.sol(p), p), true);
  }
});

test('Lectura: el mapa de argumento', () => {
  const l = todos(p => p.tipo === 'mapa');
  assert.ok(l.filter(([id]) => id === 'icf-lc-argumento-1').length >= 2);
  assert.ok(l.some(([id]) => id.startsWith('icf-sc-')), 'también sirve para un discurso en Sociales');
  const t = XP.mapa;
  for (const [id, p] of l) {
    const roles = p.oraciones.map(o => o.rol).filter(Boolean);
    assert.equal(roles.filter(r => r === 'tesis').length, 1, `${id}: una tesis`);
    assert.ok(roles.includes('razon'), `${id}: al menos una razón`);
    assert.ok(p.oraciones.some(o => !o.rol), `${id}: trae una oración que no entra al mapa (el distractor)`);
    for (const o of p.oraciones) { assert.ok(o.t.length <= 95, `${id}: oración larga`); if (!o.rol) assert.ok(o.nota && o.nota.length <= 110, `${id}: por qué «${o.t}» no entra`); }
    const s0 = t.ini(p), s1 = t.sol(p);
    assert.equal(s0.n.length, roles.length);
    assert.equal(t.ok(s0, p), false);
    assert.equal(t.ok(s1, p), true);
    // El error típico: poner de tesis una oración que no lo es. No cumple y se explica por qué.
    const tesis = p.oraciones.findIndex(o => o.rol === 'tesis'), otra = p.oraciones.findIndex(o => o.rol !== 'tesis');
    const mal = { n: s1.n.map(k => (k === tesis ? otra : k === otra ? tesis : k)) };
    assert.equal(t.ok(mal, p), false);
    const porque = t.falla(p, otra, 'tesis');
    assert.ok(porque.length > 15 && porque.length <= 110, porque);
    assert.equal(t.ok({ n: s1.n.map(() => tesis) }, p), false, 'una oración no llena dos casillas');
    assert.ok(t.dice(s0, p).length <= 110);
  }
});

test('la manija tiene un lugar también a mitad de camino (mientras la escena se desliza)', () => {
  const M = get(ctx, 'xpManijas');
  for (const [id, p] of todos(q => q.tipo === 'simula')) for (const m of M(p)) for (let t = 0; t <= 1; t += 0.125) {
    const v = { ...p.v }; m.ks.forEach(k => { if (p.sol && k in p.sol) v[k] += (p.sol[k] - v[k]) * t; });
    assert.ok(m.en(v).every(Number.isFinite), `${id}: la manija de ${m.ks} se pierde en ${JSON.stringify(v)}`);
  }
});
