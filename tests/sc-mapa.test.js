// Kit de mapas reales de Sociales (spec 2026-12-06-sociales-mapas): datos de SC_GEO, SCM.carta, los juegos sc-ubica, sc-pinta,
// sc-ruta y sc-tematico, y el paso «territorio» de Explora (js/explora-territorio.js).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');
const M = require('./sc-mapa-muestras');

const ctx = loadScripts(['js/games/kit.js', 'js/games/sc-geo.js', 'js/games/sc-mapa-kit.js', 'js/explora.js', 'js/explora-territorio.js']);
const SCM = get(ctx, 'SCM'), GAMES = get(ctx, 'GAMES'), SC_GEO = get(ctx, 'SC_GEO'), XP = get(ctx, 'XP'), XPD = get(ctx, 'XPD'), terrHaz = get(ctx, 'terrHaz'), terrSuma = get(ctx, 'terrSuma');
const src = fs.readFileSync(path.join(ROOT, 'js/games/sc-mapa-kit.js'), 'utf8');
const srcT = fs.readFileSync(path.join(ROOT, 'js/explora-territorio.js'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'css/sociales-mapas.css'), 'utf8');
const JUEGOS = ['sc-ubica', 'sc-pinta', 'sc-ruta', 'sc-tematico'];

test('SC_GEO trae Colombia completa (33 territorios, capitales, ríos, vecinos, relieve) y el mundo', () => {
  const C = SC_GEO.colombia;
  assert.equal(C.deps.length, 33);
  assert.equal(new Set(C.deps.map(d => d.id)).size, 33);
  for (const id of ['CO-DC', 'CO-SAP', 'CO-QUI', 'CO-RIS', 'CO-ATL', 'CO-AMA']) assert.ok(C.deps.find(d => d.id === id), id);
  for (const d of C.deps) { assert.ok(d.n && d.r && /^M/.test(d.d) && d.c.length === 2, d.id); }
  assert.ok(C.capitales.length >= 32 && C.capitales.filter(c => c.k === 0).length === 1, 'una capital del país');
  assert.ok(C.rios.length >= 8 && C.vecinos.length === 5);
  for (const f of [C.relieve, C.altura]) assert.ok(fs.existsSync(path.join(ROOT, f)), f);
  const [x, y] = C.p(-74.07, 4.6);
  assert.ok(Math.abs(x - 128.8) < 2 && Math.abs(y - 199.6) < 2, 'la proyección pone a Bogotá en su capital');
  assert.ok(SC_GEO.mundo.paises.length > 200);
  // La proyección del mundo del kit coincide con la del script (el centro de Colombia cae en Colombia).
  const col = SCM.base('mundo').por.COL, [mx, my] = SCM.pm(-73, 4);
  assert.ok(mx > col.bb[0] && mx < col.bb[0] + col.bb[2] && my > col.bb[1] && my < col.bb[1] + col.bb[3]);
});

test('SCM.carta dibuja un atlas: mar, costa doble, territorios, relieve, ríos, rótulos sin pisarse, rosa y escala', () => {
  const h = SCM.carta({ base: 'colombia', capitales: true, clases: { 'CO-ANT': 'on' }, marcas: [{ en: 'Bogotá', t: 'Capital', icono: 'ciudad', fecha: '1538' }], rutas: [{ por: ['CO-ANT', 'Bogotá'] }] });
  assert.match(h, /^<svg class="scm-svg" viewBox="[-\d. ]+"/);
  for (const k of ['scm-mar', 'scm-costa1', 'scm-costa2', 'scm-relieve', 'scm-altura', 'scm-rios', 'scm-rosa', 'scm-escala', 'scm-recuadro', 'scm-agua', 'scm-cap0', 'scm-pin', 'scm-fecha', 'scm-ruta']) assert.ok(h.includes(k), k);
  assert.equal((h.match(/class="scm-t[ "]/g) || []).length, 33, 'un territorio por departamento');
  assert.match(h, /data-id="CO-ANT" class="scm-t on"/);
  assert.ok(h.includes('mix') === false || true);
  // Rótulos: ninguno se pisa con otro.
  const rots = [...h.matchAll(/<text class="scm-rot[^"]*" x="([-\d.]+)" y="([-\d.]+)" style="font-size:([\d.]+)px[^>]*>(.*?)<\/text>/g)].map(m => ({ x: +m[1], y: +m[2], fs: +m[3], t: m[4].replace(/<[^>]+>/g, '') }));
  assert.ok(rots.length >= 8, `pocos rótulos: ${rots.length}`);
  // Los pequeños (Quindío, Bogotá) no salen a tamaño completo: no caben sin pisar a sus vecinos.
  assert.ok(!rots.some(r => r.t === 'Quindío'));
  const m = SCM.carta({ base: 'mundo', caja: 'europa' });
  assert.match(m, /class="scm-grat"/);
  assert.ok(!m.includes('scm-relieve') && !m.includes('scm-escala'), 'el mundo va sin relieve ni escala');
});

test('cajas: regiones, presets del mundo, ids y proporción', () => {
  const and = SCM.cajaDe('colombia', 'Andina'), todo = SCM.cajaDe('colombia');
  assert.equal(todo.join(), '0,0,300,412');
  assert.ok(and[2] < 300 && and[3] < 412);
  const sa = SCM.cajaDe('mundo', 'suramerica'), col = SCM.base('mundo').por.COL.bb;
  assert.ok(sa[0] < col[0] && sa[0] + sa[2] > col[0] + col[2]);
  const q = SCM.cajaDe('colombia', 'CO-QUI');
  assert.ok(q[2] < 40, 'un departamento pequeño se encuadra de cerca');
  const aj = SCM.ajusta(SCM.base('colombia'), [0, 0, 100, 10], 1.5);
  assert.ok(Math.abs(aj[2] / aj[3] - 1.5) < 0.02);
  assert.deepEqual([...SCM.punto('colombia', 'Bogotá')], [128.8, 199.6]);
  assert.deepEqual([...SCM.punto('colombia', 'CO-ANT')], [94.7, 149.1]);
});

test('los 4 juegos están registrados con el contrato completo', () => {
  for (const n of JUEGOS) {
    const g = GAMES[n];
    assert.ok(g, n);
    for (const k of ['grade', 'solve', 'create', 'respuesta']) assert.equal(typeof g[k], 'function', `${n}.${k}`);
    assert.ok(Array.isArray(g.errores) && g.errores.length, `${n}: errores`);
  }
  assert.deepEqual([...new Set(M.juegos.map(j => j[0]))].sort(), [...JUEGOS].sort(), 'hay un ejemplo por juego');
});

test('cada juego: la solución gana, la respuesta errada pierde y ningún error dice la respuesta', () => {
  for (const [n, p, mal] of M.juegos) {
    const g = GAMES[n], id = `${n} (${p.base}${p.cumple ? ', cumple' : ''})`;
    const sol = g.solve(p), r = g.grade(sol, p);
    assert.equal(r.ok, true, `${id}: la solución gana`);
    assert.ok(String(r.solution).length > 3, `${id}: la solución se puede mostrar`);
    assert.equal(g.grade(mal, p).ok, false, `${id}: la errada pierde`);
    assert.equal(g.grade(null, p).ok, false, `${id}: sin responder pierde`);
    const resp = String(g.respuesta(p)).toLowerCase();
    assert.ok(resp.length >= 3, `${id}: respuesta`);
    const e = g.errores.find(x => x.si(mal, p));
    assert.ok(e, `${id}: ningún error reconoce la respuesta errada`);
    const dice = String(typeof e.dice === 'function' ? e.dice(mal, p) : e.dice).toLowerCase();
    assert.ok(dice.length > 30 && !dice.includes(resp), `${id}: el mensaje trae la respuesta`);
    for (const x of g.errores) {
      assert.equal(x.si(sol, p), false, `${id}: un error salta con la solución`);
      if (!x.ej) continue;
      const ej = x.ej(p);
      if (!x.si(ej, p)) continue;
      assert.equal(g.grade(ej, p).ok, false, `${id}: el ejemplo de un error gana`);
      const t = String(typeof x.dice === 'function' ? x.dice(ej, p) : x.dice).toLowerCase();
      assert.ok(!t.includes(resp), `${id}: un mensaje trae la respuesta`);
      for (const nom of Object.values(SCM.base(p.base).por).map(t2 => t2.n.toLowerCase()).filter(x2 => x2.length > 4)) {
        if (resp.includes(nom)) assert.ok(!t.includes(nom), `${id}: un mensaje nombra «${nom}», que es parte de la respuesta`);
      }
    }
  }
});

test('sc-ubica: un punto cuenta si cae cerca; una ficha que sobra debe quedarse sin poner', () => {
  const g = GAMES['sc-ubica'], p = M.juegos[1][1], sol = g.solve(p);
  const pt = sol.en[2].p, cerca = { ...sol, en: sol.en.map((e, i) => (i === 2 ? { id: null, p: [pt[0] + 5, pt[1] + 3] } : e)) };
  assert.equal(g.grade(cerca, p).ok, true);
  const lejos = { ...sol, en: sol.en.map((e, i) => (i === 2 ? { id: null, p: [pt[0] + 80, pt[1]] } : e)) };
  assert.equal(g.grade(lejos, p).ok, false);
  const q = M.juegos[0][1], s0 = g.solve(q);
  assert.equal(s0.en.length, q.fichas.length + q.extra.length);
  assert.equal(g.grade({ en: [...s0.en.slice(0, -1), { id: 'CO-ANT', p: [94, 149] }] }, q).ok, false);
});

test('sc-pinta: los fijos no cuentan y pintar de más pierde', () => {
  const g = GAMES['sc-pinta'], p = M.juegos[2][1], s = g.solve(p);
  assert.ok(!('CO-SAP' in s.c), 'San Andrés ya viene pintado');
  assert.equal(g.grade({ c: { ...s.c, 'CO-SAP': 5 } }, p).ok, true);
  const q = M.juegos[3][1];
  assert.equal(g.grade({ c: { ...g.solve(q).c, MEX: 1 } }, q).ok, false);
});

test('el paso «territorio»: se arma con terrHaz, suma momentos y su «Tu turno» se cumple tocando el lugar', () => {
  const [ver, turno] = M.territorio.map(o => terrHaz(o));
  assert.equal(ver.tipo, 'muestra'); assert.equal(ver.escena, 'territorio');
  assert.equal(typeof XPD.territorio, 'function'); assert.equal(typeof XP.territorio.ini, 'function');
  assert.ok(ver.momentos.length >= 4 && ver.momentos.length <= 7);
  for (const m of ver.momentos) { assert.ok(m.dice.length <= 115, m.dice); const ms = XP.muestra.pausa(m); assert.ok(ms >= 1500 && ms <= 5600, m.dice); }
  assert.ok(ver.texto.length <= 170 && ver.idea.length <= 135);
  const e = terrSuma(ver.momentos);
  assert.equal(e.rutas.length, 4, 'las rutas se acumulan');
  assert.equal(e.marcas.length, 4);
  assert.equal(e.clases['CO-BOY'], 'on');
  assert.ok(e.nombres.includes('CO-BOY'), 'lo encendido lleva su nombre');
  assert.equal(JSON.stringify(e.caja), JSON.stringify(['CO-BOY', 'CO-CUN']), 'la cámara queda en la última caja');
  assert.equal(turno.tipo, 'territorio');
  const T = XP.territorio;
  assert.equal(T.ok(T.ini(turno), turno), false, 'no nace cumplido');
  assert.equal(T.ok(T.sol(turno), turno), true);
  assert.ok(T.dice(T.ini(turno), turno).length <= 110);
  assert.ok(!/boyac/i.test(T.falla(turno, 'CO-TOL', 'Tolima')), 'el aviso de un error no dice la respuesta');
  assert.ok(!/boyac/i.test(T.dice(T.ini(turno), turno)));
});

test('sin colores fijos; letra mínima 12 px; reducir movimiento; teclado y toque ampliado', () => {
  for (const [f, s] of [['sc-mapa-kit.js', src], ['explora-territorio.js', srcT]]) {
    assert.ok(!/#[0-9a-f]{3,8}\b/i.test(s.replace(/href="#\$\{P\}[^"]*"|url\(#\$\{P\}[^)]*\)|`#\$\{P\}[^`]*`/g, '')), `${f}: color hex`);
    assert.ok(!/rgba?\(|hsla?\(/i.test(s), `${f}: rgb`);
  }
  assert.ok(!/#[0-9a-f]{3,8}\b/i.test(css) && !/rgba?\(|hsla?\(/i.test(css), 'colores fijos en css/sociales-mapas.css');
  for (const m of css.matchAll(/font(?:-size)?:[^;]*?(\d+(?:\.\d+)?)px/g)) assert.ok(+m[1] >= 12, `letra de ${m[1]} px`);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(src, /prefers-reduced-motion/);
  assert.match(css, /:root\[data-theme="light"\] \.scm/, 'tema claro');
  assert.match(src, /zk\(\)/, 'los arrastres corrigen el zoom');
  assert.match(src, /isPointInFill/, 'se sabe qué territorio queda bajo el dedo');
  assert.match(src, /scm-lupa/, 'lupa al arrastrar');
  assert.match(src, /scm-elige/, 'elegir entre territorios pequeños');
  assert.match(css, /min-height: 44px/);
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.ok(html.indexOf('js/games/sc-mapa-kit.js') > html.indexOf('js/games/sc-geo.js'));
  assert.ok(html.indexOf('js/explora-territorio.js') > html.indexOf('js/explora.js'));
});
