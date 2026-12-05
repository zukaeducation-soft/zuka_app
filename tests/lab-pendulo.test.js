// Laboratorio del péndulo (spec 2026-11-30-laboratorios-virtuales-design): física, medida, prueba justa, las cuatro misiones y
// cómo entra a la app.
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
const GAMES = get(ctx, 'GAMES'), P = get(ctx, 'PENDULO'), LAB = get(ctx, 'LAB'), GUIDES = get(ctx, 'GUIDES'), buildQueue = get(ctx, 'buildQueue');
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes');
const U = C.units.find(u => u.world === 'icf-cn-indaga');
const G = () => GAMES['lab-pendulo'];
const labDe = () => U.labs[0];
const mision = meta => labDe().ex.find(e => e.params.meta === meta).params;
const e = (L, m = 100, g = 'tierra') => ({ L, m, g });

test('el período sigue la física: no depende de la masa, crece con la raíz del largo y con menos gravedad', () => {
  assert.ok(Math.abs(P.periodo(1, 9.8) - 2.016) < 0.002, `${P.periodo(1, 9.8)}`);
  assert.ok(Math.abs(P.periodo(1.6, 9.8) / P.periodo(0.4, 9.8) - 2) < 1e-9);
  assert.ok(P.periodo(1, P.G.luna) > P.periodo(1, P.G.marte) && P.periodo(1, P.G.marte) > P.periodo(1, P.G.tierra));
  assert.equal(P.periodo.length, 2, 'la masa no entra en la cuenta');
});

test('la medida tiene un error pequeño, fijo y repetible', () => {
  const tanda = [e(1), e(1), e(1), e(1), e(1), e(1)];
  const v = tanda.map((_, i) => P.mide(tanda, i));
  v.forEach(t => assert.ok(Math.abs(t - P.periodo(1, 9.8)) <= 0.0151, `${t}`));
  v.forEach(t => assert.equal(Math.round(t * 100) / 100, t));
  assert.ok(new Set(v).size > 1, 'repetir da lecturas un poco distintas');
  assert.deepEqual(tanda.map((_, i) => P.mide(tanda, i)).join(), v.join());
  for (const k of ['a', 'b', 'c', 'd']) assert.ok([-0.01, 0, 0.01].includes(LAB.ruido(k)));
});

test('el error de medida nunca dibuja una tendencia con la masa: cambiar solo la pesa da la misma lectura', () => {
  for (const L of P.LARGOS) for (const g of Object.keys(P.G)) {
    const tanda = P.MASAS.map(m => e(L, m, g));
    assert.equal(new Set(tanda.map((_, i) => P.mide(tanda, i))).size, 1, `${L} ${g}`);
  }
});

test('prueba justa: tres valores de una cosa con todo lo demás igual', () => {
  assert.equal(P.justa([e(1, 50), e(1, 100), e(1, 200)], 'm'), true);
  assert.equal(P.justa([e(1, 50), e(1, 100)], 'm'), false, 'dos no bastan');
  assert.equal(P.justa([e(1, 50), e(1, 50), e(1, 100)], 'm'), false, 'repetir un valor no cuenta');
  assert.equal(P.justa([e(1, 50), e(1.2, 100), e(1.4, 200)], 'm'), false, 'cambian dos cosas');
  assert.equal(P.justa([e(1, 50), e(1, 100, 'luna'), e(1, 200)], 'm'), false, 'cambia el lugar');
  assert.equal(P.justa([e(0.3, 400), e(1, 50), e(2, 200), e(1, 100), e(1, 200)], 'm'), true, 'los ensayos sueltos no estorban');
  assert.equal(P.justa([e(0.4), e(0.8), e(1.6)], 'L'), true);
  assert.equal(P.justa([e(1), e(1.1), e(1.2)], 'L'), false, 'la cuerda larga debe ser el cuádruple de la corta');
  assert.equal(P.justa([e(0.4, 50), e(0.8, 100), e(1.6, 200)], 'L'), false);
  assert.equal(P.justa([e(1, 100, 'tierra'), e(1, 100, 'marte'), e(1, 100, 'luna')], 'g'), true);
  assert.equal(P.justa([e(1, 100, 'tierra'), e(1, 100, 'marte'), e(1, 200, 'luna')], 'g'), false);
  assert.equal(P.justa([], 'm'), false);
});

test('el laboratorio cuelga del mundo de Indagación, con cuatro misiones completas y sin tocar las lecciones', () => {
  assert.equal(U.labs.length, 1);
  const l = labDe();
  assert.equal(l.id, 'icf-lab-pendulo'); assert.equal(l.lab, true); assert.equal(l.llave, U.lessons[0].id);
  assert.ok(l.title && l.resumen.length > 15);
  assert.equal(l.ex.map(x => x.params.meta).join(), 'm,L,g,reloj');
  for (const x of l.ex) {
    assert.equal(x.type, 'play'); assert.equal(x.game, 'lab-pendulo');
    assert.ok(x.q.length > 30 && x.hint.length > 40 && x.explain.length > 40, x.params.meta);
  }
  // las de Inglés como app de idiomas llevan 12 ejercicios cortos (spec 2026-12-05-ingles-idiomas)
  for (const u of C.units) for (const les of u.lessons) assert.equal(les.ex.length, les.ex.every(e => /^en-/.test(e.game)) ? 12 : 7, les.id);
  assert.equal(C.units.flatMap(u => u.labs || []).filter(x => x.id === l.id).length, 1, 'en un solo mundo');
  assert.equal(buildQueue(l).map(t => t.k).join(), 'ex,ex,ex,ex', 'sin video');
});

test('cada misión nace sin resolver y su solución cumple lo que pide el enunciado', () => {
  for (const x of labDe().ex) {
    const p = x.params, g = G(), s = g.solve(p), id = p.meta;
    assert.equal(g.xp, true);
    assert.equal(g.listo(g.ini(p), p), false, id);
    assert.equal(g.grade(g.ini(p), p).ok, false, id);
    assert.equal(g.listo(s, p), true, id);
    assert.equal(g.grade(s, p).ok, true, id);
    assert.ok(!/undefined|NaN|\[object/.test(g.grade(s, p).solution), g.grade(s, p).solution);
    for (const en of s.ensayos) assert.ok(P.LARGOS.includes(en.L) && P.MASAS.includes(en.m) && P.G[en.g], `${id}: ${JSON.stringify(en)}`);
    for (const k of ['L', 'm', 'g']) if (!p.usa.includes(k)) assert.ok(s.ensayos.every(en => en[k] === p.ini[k]), `${id}: usa un control escondido`);
  }
});

test('no basta atinar la conclusión ni basta experimentar bien', () => {
  for (const meta of ['m', 'L', 'g']) {
    const p = mision(meta), g = G(), s = g.solve(p);
    assert.equal(g.grade({ ...s, concluye: (p.va + 1) % p.ops.length }, p).ok, false, `${meta}: conclusión errada`);
    const sucia = { concluye: p.va, ensayos: [e(0.4, 50), e(0.8, 100, 'marte'), e(1.6, 200, 'luna')] };
    assert.equal(g.listo(sucia, p), true, meta);
    assert.equal(g.grade(sucia, p).ok, false, `${meta}: ensayos que no son justos`);
    assert.equal(g.listo({ ensayos: s.ensayos.slice(0, 2), concluye: p.va }, p), false, `${meta}: pide tres ensayos`);
    assert.equal(g.listo({ ensayos: s.ensayos, concluye: null }, p), false, meta);
  }
});

test('el reloj: cuenta el último ensayo, en la Tierra y dentro del intervalo', () => {
  const p = mision('reloj'), g = G(), bueno = g.solve(p).ensayos.at(-1);
  const T = P.periodo(bueno.L, P.G[bueno.g]);
  assert.ok(T >= p.lo && T <= p.hi, `${T}`);
  assert.equal(g.grade({ ensayos: [bueno, e(0.3)], concluye: null }, p).ok, false);
  assert.equal(g.grade({ ensayos: [e(0.3), bueno], concluye: null }, p).ok, true);
  assert.equal(g.grade({ ensayos: [{ ...bueno, g: 'luna' }], concluye: null }, p).ok, false);
  // La respuesta que se escribe dice el mismo tiempo que el cuaderno de la solución.
  assert.ok(g.grade(g.ini(p), p).solution.includes(`${P.mide(g.solve(p).ensayos, 0).toFixed(2)} s`), g.grade(g.ini(p), p).solution);
  // Lo que se lee en pantalla (con su error) nunca contradice la calificación.
  for (const L of P.LARGOS) {
    const t = P.periodo(L, P.G.tierra), dentro = t >= p.lo && t <= p.hi;
    for (const d of [-0.015, 0.015]) assert.equal(t + d >= p.lo && t + d <= p.hi, dentro, `${L} m queda al borde`);
  }
});

test('el cuaderno escribe cada ensayo y la gráfica un punto por ensayo', () => {
  const t = LAB.cuadernoHTML([['L', 'cuerda'], ['T', 'período']], [{ celdas: ['1.0 m', '2.02 s'], cls: 'on' }]);
  assert.match(t, /<table/); assert.match(t, /cuerda/); assert.match(t, /2\.02 s/); assert.match(t, /class="on"/);
  assert.match(LAB.cuadernoHTML([['L', 'cuerda']], []), /Aún no hay ensayos/);
  const s = LAB.graficaSVG({ xs: [[0, 'a'], [1, 'b']], ymax: 4, puntos: [{ x: 0, y: 2 }, { x: 1, y: 3, cls: 'on' }], et: 'período (s)' });
  assert.equal((s.match(/<circle/g) || []).length, 2); assert.ok(!/NaN|undefined/.test(s), s);
  // El rótulo del extremo cabe entero (va centrado y mide unas 44 unidades).
  for (const m of s.matchAll(/<text class="lab-lb" x="([\d.]+)"/g)) assert.ok(+m[1] <= 316, m[1]);
});

test('en la app publicada, quien tiene el mundo abre el laboratorio con sus juegos ya cargados', async () => {
  // js/carga.js envuelve startLesson: el candado del laboratorio es el de su mundo (l.llave), no su id.
  const llamadas = [], c = loadScripts([]);
  require('node:vm').runInContext(`
    var GAMES = {}, EXPLORA = {}, pedidos = [];
    window.zukaPaquetes = true;
    window.ZUKA_PAQUETES = { comun: 'comun.js', cursos: { preicfes: 'preicfes.js' }, explora: [] };
    document.createElement = () => ({});
    document.head.appendChild = s => { pedidos.push(s.src); GAMES['lab-pendulo'] = {}; setTimeout(() => s.onload()); };
    var planMotivo = id => (id === 'nivel-abierto' ? null : 'ninguno');   // el id del laboratorio no está en el catálogo
  `, c);
  c.registra = () => llamadas.push(require('node:vm').runInContext("!!GAMES['lab-pendulo']", c));
  require('node:vm').runInContext('var startLesson = function () { registra(); };', c);
  require('node:vm').runInContext(read('js/carga.js'), c);
  c.lab = { id: 'icf-lab-pendulo', llave: 'nivel-abierto', ex: [{ type: 'play', game: 'lab-pendulo' }] };
  await require('node:vm').runInContext("startLesson({ id: 'preicfes' }, lab)", c);
  await new Promise(r => setTimeout(r, 30));
  assert.equal(llamadas.join(), 'true', 'se abrió sin el juego cargado');
});

test('el enunciado dice que los tres ensayos son con valores distintos', () => {
  assert.match(labDe().ex[0].q, /3 pesas distintas/);
  assert.match(labDe().ex[1].q, /3 largos distintos/);
});

test('el cuaderno no borra ensayos solo: una prueba justa sigue valiendo después de mucho explorar', () => {
  let n = [e(1, 50), e(1, 100), e(1, 200)];
  for (let i = 0; i < 30; i++) n = P.anota(n, e(0.3, 400));
  assert.equal(n.length, 33); assert.equal(P.justa(n, 'm'), true);
});

test('los lugares se nombran bien', () => {
  const p = mision('reloj');
  for (const [g, frase] of [['tierra', 'en la Tierra'], ['marte', 'en Marte'], ['luna', 'en la Luna']]) {
    const q = { ...p, g, ini: { ...p.ini, g }, lo: 0, hi: 20 };
    assert.ok(P.texto(q).includes(frase), P.texto(q));
  }
});

test('el laboratorio no cambia «Sigue aquí» y se abre cuando se llega a su mundo', () => {
  const app = read('js/app.js');
  assert.match(app, /if \(!l\.lab\) \{ S\.lastLesson = l\.id; save\(\); \}/);
  assert.match(app, /isUnlocked\(c, u\.lessons\.find\(x => x\.id === l\.llave\) \|\| u\.lessons\[0\]\)/);
});

test('entra a la app: archivos en orden, guía, tarjeta en el mundo y candado del mundo', () => {
  const at = f => html.indexOf(`src="${f}"`);
  for (const f of ['js/games/lab-kit.js', 'js/games/lab-pendulo.js', 'js/courses/preicfes-labs.js']) {
    assert.ok(at(f) > 0, f); assert.ok(sw.includes(`'${f}'`), `${f} sin SHELL`);
  }
  assert.ok(at('js/games/lab-kit.js') > at('js/games/explora-kit.js') && at('js/games/lab-pendulo.js') > at('js/games/lab-kit.js'));
  assert.ok(at('js/courses/preicfes-labs.js') > at('js/courses/preicfes-base.js') && at('js/courses/preicfes-labs.js') < at('js/courses/preicfes.js'));
  assert.ok(GUIDES['lab-pendulo']?.length, 'sin guía');
  const app = read('js/app.js');
  assert.match(app, /data-lab=/);
  assert.match(app, /l\.llave \|\| l\.id/);
});
