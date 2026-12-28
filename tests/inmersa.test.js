// Escenas en 3D y laboratorios dentro de la explicación del Preicfes (spec 2026-12-27-icfes-inmersivo).
// Lo puro: que cada laboratorio tenga una meta que se puede lograr y que no viene lograda, gráficas sanas y textos completos;
// y que las maquetas entren como pasos en el lugar que les toca. El dibujo lo revisa tests/robot-inmersa.js en el navegador.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT, shell } = require('./load');

const MOTOR = ['js/explora.js', 'js/explora-angulo.js', 'js/explora-numeros.js', 'js/explora-escenas.js', 'js/explora-lectura.js', 'js/explora-mate.js'];
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const js = fs.readdirSync(path.join(ROOT, 'js'));
const orden = f => html.indexOf(`src="${f}"`);
const contenido = js.filter(f => /^explora-.+\.js$/.test(f)).map(f => `js/${f}`).filter(f => !MOTOR.includes(f)).sort((a, b) => orden(a) - orden(b));
const maquetas = js.filter(f => /^tres-.+\.js$/.test(f)).map(f => `js/${f}`);
const ctx = loadScripts([...MOTOR, 'js/games/int-kit.js', 'js/tres.js', ...maquetas, ...contenido]);
ctx.performance ||= performance;
const EXPLORA = get(ctx, 'EXPLORA'), INM = get(ctx, 'INM'), XP = get(ctx, 'XP'), TRES = get(ctx, 'TRES');
const EMOJI = /\p{Extended_Pictographic}/u;
const labs = Object.entries(INM.lecciones).flatMap(([id, l]) => l.map((p, i) => [id, i, p]));

test('hay laboratorios en Ciencias, Matemáticas y Sociales, y cada uno está en su lección', () => {
  for (const pre of ['icf-cn-', 'icf-ma-', 'icf-sc-']) assert.ok(labs.some(([id]) => id.startsWith(pre)), pre);
  for (const [id, , p] of labs) {
    const L = EXPLORA[id], x = L.pasos.find(q => q.tipo === 'inmersa' && q.idea === p.idea);
    assert.ok(x && x.cap < L.caps.length - 1, `${id} ${p.mundo}: en un capítulo que no es el último`);
    assert.equal(L.pasos.find(q => q.cap === x.cap).tipo, 'muestra', `${id} ${p.mundo}: su capítulo abre explicando`);
  }
  for (const m of Object.keys(INM.mundos)) assert.ok(labs.some(([, , p]) => p.mundo === m), `el mundo «${m}» no lo usa ninguna lección`);
});

// Todos los valores que un mando puede tomar (los demás, en su punto de partida o en la solución).
function* valores(M, p) {
  for (const base of [p.v, { ...p.v, ...p.sol }]) for (const k of p.mueve) { const q = M.mandos[k]; for (let i = 0; i <= Math.round((q.max - q.min) / q.paso); i++) yield { ...base, [k]: +(q.min + i * q.paso).toFixed(4) }; }
}

for (const [id, i, p] of labs) {
  const M = INM.mundos[p.mundo];
  test(`${id} · ${p.mundo} ${i}: la meta se logra con la solución y no viene lograda`, () => {
    assert.ok(!p.cumple({ ...p.v }), 'ya estaba lograda al abrir');
    const s = { v: { ...p.v, ...p.sol }, pred: p.predice ? 0 : null };
    assert.ok(XP.inmersa.ok(s, p), 'la solución no cumple');
    if (p.predice) assert.ok(!XP.inmersa.ok({ ...s, pred: null }, p), 'primero se predice');
    for (const [k, x] of Object.entries(p.sol)) { const q = M.mandos[k]; assert.ok(p.mueve.includes(k), k); const n = (x - q.min) / q.paso; assert.ok(x >= q.min && x <= q.max && Math.abs(n - Math.round(n)) < 1e-6, `${k} = ${x} no se alcanza con el mando`); }
    for (const k of p.mueve) { const q = M.mandos[k], n = (p.v[k] - q.min) / q.paso; assert.ok(p.v[k] >= q.min && p.v[k] <= q.max && Math.abs(n - Math.round(n)) < 1e-6, `${k} parte fuera del mando`); }
  });
  test(`${id} · ${p.mundo} ${i}: textos completos, sin emojis, y la predicción no regala la respuesta`, () => {
    assert.ok(p.texto.length <= 170, `${p.texto.length} letras`);
    assert.ok(p.idea);
    if (p.predice) { const q = p.predice; assert.equal(q.ops.length, 3); assert.ok(q.bien >= 0 && q.bien < 3 && q.q.endsWith('?') && q.porque.length > 20); }
    for (const v of valores(M, p)) for (const t of [p.lee(v), p.dice(v)]) { assert.ok(t && !/undefined|NaN|Infinity|null/.test(t), `${JSON.stringify(v)}: ${t}`); assert.ok(!EMOJI.test(t)); }
  });
  test(`${id} · ${p.mundo} ${i}: gráficas y datos sanos en cada valor de los mandos`, () => {
    for (const v of valores(M, p)) {
      const r = M.calc(v), fin = typeof M.dura === 'function' ? M.dura(v, r) : M.dura || 6;
      for (const d of [0, fin / 2, fin].flatMap(t => M.datos(v, r, t))) assert.ok(d.n && !/undefined|NaN|Infinity/.test(String(d.x)), `${d.n}: ${d.x}`);
      for (const g of M.grafs(v, r)) {
        const vivas = [0, fin / 2, fin].flatMap(t => g.viva?.(v, r, t) || []), pts = [0, fin / 2, fin].flatMap(t => { const q = g.punto?.(v, r, t); return !q ? [] : Array.isArray(q[0]) ? q : [q]; });
        for (const c of [...g.curvas, ...vivas]) for (const [x, y] of c.p) assert.ok(Number.isFinite(x) && Number.isFinite(y), JSON.stringify(v));
        const ex = (g.x.a - g.x.de) * 0.02, ey = (g.y.a - g.y.de) * 0.02;
        for (const [x, y] of [...pts, ...(g.asas || []).map(a => a.en)]) assert.ok(x >= g.x.de - ex && x <= g.x.a + ex && y >= g.y.de - ey && y <= g.y.a + ey, `${JSON.stringify(v)}: (${x}, ${y}) fuera de la gráfica`);
      }
    }
  });
}

test('la física y las cuentas de los laboratorios son las de verdad', () => {
  const W = INM.mundos, cal = (m, v) => W[m].calc({ ...W[m].v, ...v });
  assert.ok(Math.abs(cal('gas', { V: 6 }).P - 2) < 1e-9, 'mitad de volumen, doble de presión');
  assert.equal(cal('gas', { T: 450, modo: 1 }).V, 18);
  assert.equal(cal('hielo', { E: 30 }).T, 0); assert.equal(cal('hielo', { E: 200 }).T, 100); assert.ok(cal('hielo', { E: 320 }).T > 100);
  const l = cal('limite', { H: 4, O: 4 }); assert.equal(`${l.agua} ${l.sH} ${l.sO}`, '4 0 2', 'cada O₂ gasta 2 H₂');
  for (const km of [280, 290, 300]) assert.ok(cal('relieve', { km }).h <= 1000, 'todo el valle del Magdalena es tierra caliente');
  assert.equal(cal('ohm', { V: 6, R: 8 }).I, cal('ohm', { V: 3, R: 4 }).I);
  assert.equal(Math.max(...Array.from({ length: 11 }, (_, k) => cal('caja', { x: 0.5 + k / 2 }).V)), 128);
  assert.ok(Math.abs(cal('tubo', { aire: 0 }).tp - 1) < 0.006, '5 m sin aire: 1 s');
  assert.ok(cal('tubo', { aire: 100 }).tp > 2);
  assert.equal(cal('clavos', { n: 4 }).s, 2 * cal('clavos', { n: 1 }).s);
  assert.equal(cal('relieve', { km: 290 }).l, 'el valle del Magdalena');
  for (const h of [3, 6]) assert.ok(!cal('pista', { h }).pasa); assert.ok(cal('pista', { h: 6.5 }).pasa);
});

test('todas las lecciones de Ciencias tienen su laboratorio', () => {
  for (const id of Object.keys(EXPLORA).filter(x => x.startsWith('icf-cn-'))) assert.ok(INM.lecciones[id]?.length, id);
});

test('las cuentas de los laboratorios de Ciencias (tandas 2 a 5) son las de verdad', () => {
  const W = INM.mundos, cal = (m, v) => W[m].calc({ ...W[m].v, ...v }), cerca = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} no es ${b}`);
  assert.equal(cal('materas', { agua: 100, luz: 6, abono: 0 }).B, cal('materas', {}).A, 'materas iguales crecen igual');
  cerca(cal('repetir', { n: 20 }).p, 2, 0.02);
  assert.equal(cal('pesar', { m: 10, i: 0 }).P, 16); cerca(cal('tanques', { q: 5 }).cruce, 4);
  assert.equal(cal('linterna', { d: 6 }).A, 9 * cal('linterna', { d: 2 }).A);
  assert.equal(cal('empate', { A: 60, B: 20 }).F, 40);
  assert.ok(cal('microscopio', { z: 9 }).w < 0.4); cerca(cal('mitocondria', { s: 9 }).o, 2);
  assert.equal(cal('burbujas', { L: 60, c: 1 }).b, cal('burbujas', { L: 100, c: 1 }).b, 'con luz de sobra no aumenta');
  assert.ok(cal('enzima', { T: 37, p: 7 }).e > 99); assert.equal(cal('enzima', { T: 80, p: 7 }).e, 0);
  assert.equal(cal('cubocelula', { L: 3 }).f, 1); cerca(cal('cubocelula', { L: 6 }).f, 1 - 1 / 8);
  cerca(cal('cuerdas', { a: 90 }).R, 5); cerca(cal('cuerdas', { a: 180 }).R, 1); cerca(cal('cuerdas', { a: 0 }).R, 7);
  assert.equal(cal('cristales', { T: 20 }).c, 78); assert.equal(cal('cristales', { T: 60 }).c, 0);
  cerca(cal('calienta3', { E: 4.2 }).T[0], 30); cerca(cal('niveles', { i: 3, f: 2 }).l, 656, 3); cerca(cal('niveles', { i: 4, f: 2 }).l, 486, 2);
  cerca(cal('titula', { V: 0 }).p, 1); assert.equal(cal('titula', { V: 50 }).p, 7); cerca(cal('titula', { V: 40 }).p, 1.95); assert.ok(cal('titula', { V: 60 }).p > 11.9);
  cerca(cal('pecera', { m: 0 }).l, 48.75); assert.ok(cal('pecera', { a: 48 }).s < 90); assert.equal(cal('pecera', { a: 49 }).s, null);
  for (const q of [0, 35, 70]) { const L = cal('pueblo', { q }).L; for (const [s, i, z] of L) cerca(s + i + z + q, 100, 1e-6); }
  assert.ok(cal('pueblo', { q: 0 }).pico > 25); assert.ok(cal('pueblo', { q: 30 }).pico > 10);
  cerca(cal('invernadero', { C: 560 }).T, 17); assert.equal(cal('jarras', { a: 2, b: 3 }).c, 30); assert.equal(cal('electroiman', { I: 3, N: 80 }).k, 12);
});

// Un escenario de mentira en que toda pieza acepta cualquier cosa. Si `cuadro` guarda un número donde `monta` dejó una pieza,
// la escena se cae en el navegador y aquí también (así se descubrió la de los pinzones).
const falso = () => { const f = new Proxy(function () {}, { get: (o, k) => (k === Symbol.toPrimitive ? () => 1 : k === Symbol.iterator ? function* () {} : k === 'then' ? undefined : o[k] !== undefined && k in o && !['name', 'length', 'prototype', 'constructor'].includes(k) ? o[k] : falso()), apply: () => falso(), construct: () => falso(), set: (o, k, v) => { o[k] = v; return true; } }); return f; };
test('cada escena se monta y corre con los mandos al principio, al mínimo y al máximo', () => {
  for (const [id, , p] of labs) {
    const M = INM.mundos[p.mundo]; if (p.mundo === 'relieve') continue;   // carga su mapa: lo mira el robot
    const T = falso(), K = falso(), L = { v: p.v, t: 0, reinicia() {}, mueve: p.mueve, asa3: () => falso() };
    let v = { ...p.v }, c = M.monta(T, K, L, v, M.calc(v)) || {};
    const ext = m => Object.fromEntries(p.mueve.map(k => [k, M.mandos[k][m]]));
    for (const w of [p.v, { ...p.v, ...ext('min') }, { ...p.v, ...ext('max') }, { ...p.v, ...p.sol }]) { v = w; const r = M.calc(v); assert.doesNotThrow(() => { M.cambia?.(c, v, r, L); for (let t = 0; t < 8; t += 0.4) M.cuadro?.(c, v, r, t, 0.05, L); }, `${id} ${p.mundo} ${JSON.stringify(v)}`); }
  }
});

test('antes de predecir no se ve la cuenta, y las frases dicen la verdad en los extremos', () => {
  for (const [id, , p] of labs) if (p.predice) assert.equal(XP.inmersa.lee({ v: p.v, pred: null }, p), '', id);
  const W = INM.mundos, di = (m, v, f = 'dice') => { const x = { ...W[m].v, ...v }; return W[m][f](x, W[m].calc(x)); };
  assert.match(di('enzima', { T: 37, p: 5.5 }), /ácido/); assert.match(di('enzima', { T: 20, p: 7 }), /frío/); assert.match(di('enzima', { T: 50, p: 7 }), /Pasó de su punto/);
  assert.match(di('pueblo', { q: 55 }), /al final enferman 2[2-5]/); assert.ok(INM.mundos.microscopio.mandos.z.max === 10);
  assert.match(di('tanques', { q: 5.5 }, 'lee'), /approx/); assert.doesNotMatch(di('tanques', { q: 5 }, 'lee'), /approx/);
  assert.match(di('electroiman', { I: 0.5, N: 20 }, 'lee'), /levanta 0/); assert.match(di('bolsas', { a: 1, b: 0 }), /1 molécula /);
});

test('las maquetas entran como pasos justo después de su explicación, una sola vez, y sin 3D la lección queda igual', () => {
  const n = {}, ids = Object.keys(EXPLORA).filter(id => TRES.escena(id)?.actos?.[id]);
  assert.ok(ids.length > 150, `${ids.length} lecciones`);
  const puede = TRES.puede, xpMaquetas = get(ctx, 'xpMaquetas');
  try {
    TRES.puede = () => false; for (const id of ids) { n[id] = EXPLORA[id].pasos.length; xpMaquetas(id); assert.equal(EXPLORA[id].pasos.length, n[id]); }
    TRES.puede = () => true;
    for (const id of ids) {
      const antes = EXPLORA[id].pasos.filter(p => p.tipo !== 'inmersa'), todos = EXPLORA[id].pasos.length, actos = TRES.escena(id).actos[id], ks = Object.keys(actos).map(Number);
      xpMaquetas(id); xpMaquetas(id);
      const ps = EXPLORA[id].pasos; assert.equal(ps.length, todos + ks.length, id);
      for (const k of ks) { const j = ps.indexOf(antes[k]), q = ps[j + 1]; assert.ok(q?.tipo === 'maqueta' && q.acto === k && q.cap === antes[k].cap, `${id} ${k}`); assert.ok(antes[k].tipo === 'muestra', `${id} ${k}: su pareja es una explicación`); assert.ok(q.texto && q.idea && !XP.maqueta.ok(XP.maqueta.ini(q), q)); assert.ok(!EMOJI.test(q.texto + q.idea)); }
      assert.notEqual(ps.at(-1).tipo, 'maqueta', `${id}: el cierre va de último`);
    }
  } finally { TRES.puede = puede; }
});

test('todo va en la app: escenas, estilos y three.js diferido', () => {
  const sh = shell();
  for (const f of ['js/tres.js', 'js/explora-maqueta.js', 'js/explora-inmersa.js', 'js/explora-inmersa-cn.js', 'js/explora-inmersa-ma.js', ...maquetas]) assert.ok(orden(f) > 0 && orden(f) < orden('js/player.js'), f);
  assert.ok(html.includes('css/inmersa.css') && sh.includes("'css/inmersa.css'"));
  assert.ok(!html.includes('src="js/vendor/three.min.js"'), 'three.js no se baja al abrir la app');
  assert.match(fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8'), /TRES_JS = '\/js\/vendor\/three\.min\.js'/);
  const css = fs.readFileSync(path.join(ROOT, 'css/inmersa.css'), 'utf8').replace(/rgba\([^)]*\)|#fff\b/g, '');
  assert.ok(!/#[0-9a-f]{3,8}\b/i.test(css), 'colores por nombre de la gama');
});
