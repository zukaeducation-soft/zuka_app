// Preicfes · Ciencias con ejercicios que se manipulan (spec 2026-12-04-ciencias-ejercicios; mismo molde que Matemáticas,
// tests/ma-hilo.test.js). Una lección está «rehecha» cuando sus juegos son de manipulación directa (XG.tacto, XG.suelta o
// XG.ensayo de js/games/tacto-kit.js): siete juegos propios que no se repiten en el curso, al menos tres dinámicos, la meta
// es una propiedad que se calcula y nada en la escena dice la respuesta. Uno solo: CN=atomo node --test tests/cn-hilo.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const html = read('index.html');
const all = require('./load').enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...all, ...exp]);
const GAMES = get(ctx, 'GAMES'), GUIDES = get(ctx, 'GUIDES'), XPK = get(ctx, 'XPK'), EXPLORA = get(ctx, 'EXPLORA'), T = get(ctx, 'PI_TEMARIO');
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes');
const leccion = id => C.units.flatMap(u => u.lessons).find(l => l.id === id);

// El hilo: las lecciones de Matemáticas en el orden de la ruta.
const RUTA = T.ciencias.flatMap(([w, , ls]) => ls.map((_, i) => `${w}-${i + 1}`));
const puesto = id => RUTA.indexOf(id);
const MANO = g => !!(GAMES[g] && (GAMES[g].tacto || GAMES[g].suelta || GAMES[g].ensayo));
const DINAMICO = g => !!(GAMES[g] && (GAMES[g].suelta || GAMES[g].ensayo || GAMES[g].vive));
const ZONA = ['completa-solucion', 'caza-error', 'opcion-examen'];
const juegos = l => [...l.ex, ...(l.gym || [])].map(e => e.game).filter(g => !ZONA.includes(g));
const SOLO = process.env.CN ? `icf-cn-${process.env.CN}-` : '';
const REHECHAS = RUTA.filter(id => id.startsWith(SOLO) && leccion(id) && juegos(leccion(id)).some(MANO));
const MUESTRA = [];
const MALO = /undefined|NaN|Infinity|\[object/;
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];
const casos = () => REHECHAS.flatMap(id => todo(leccion(id)).filter(e => MANO(e.game)).map(e => [id, e]));
const ejesDe = (g, p) => ctx.xpManijas({ alto: g.alto(p), manijas: g.manijas(p) });

test('cada lección rehecha: cinco juegos y la zona de examen; el sexto y el séptimo, al gimnasio; la A–D, a la práctica', () => {
  for (const id of REHECHAS) {
    const l = leccion(id), js = juegos(l);
    assert.equal(js.length, 7, `${id}: ${js.join()}`);
    assert.equal(l.ex.map(e => e.game).slice(5).join(), 'completa-solucion,caza-error', id);
    assert.equal(l.gym.length, 2, id);
    assert.equal(l.simu.map(e => e.game).join(), 'opcion-examen', id);
    js.forEach(g => assert.ok(MANO(g), `${id}: ${g} no es de manipulación directa`));
  }
});

test('al menos tres juegos dinámicos por lección (ensayo, suelta o escena viva), y ninguno se repite en el curso', () => {
  const usos = {};
  C.units.forEach(u => u.lessons.forEach(l => todo(l).forEach(e => { (usos[e.game] = usos[e.game] || new Set()).add(l.id); })));
  for (const id of REHECHAS) {
    const js = juegos(leccion(id));
    if (!MUESTRA.includes(id)) assert.ok(js.filter(DINAMICO).length >= 3, `${id}: ${js.filter(DINAMICO).length} dinámicos`);
    js.forEach(g => assert.equal(usos[g].size, 1, `${g} se usa en ${[...usos[g]].join(', ')}`));
    js.forEach(g => { assert.equal(GAMES[g].xp, true, g); assert.ok(GUIDES[g], `guía de ${g}`); });
  }
  const kit = read('js/games/tacto-kit.js');
  assert.ok(!/<button|xg-btn|xp-chip/.test(kit), 'el armazón no dibuja botones ni fichas');
});

test('tacto: la respuesta buena gana, el inicio no, la solución cae en las asas y es única (o las que el enunciado acepta)', () => {
  for (const [id, e] of casos()) {
    const g = GAMES[e.game], p = e.params;
    if (!g.tacto) continue;
    const ini = g.ini(p), sol = g.solve(p);
    assert.equal(g.listo(ini, p), false, `${e.game}: de entrada no se puede comprobar`);
    assert.equal(g.grade(ini, p).ok, false, `${e.game}: el inicio no gana`);
    assert.equal(g.grade(sol, p).ok, true, `${e.game}: la solución gana`);
    assert.ok(!MALO.test(g.grade(ini, p).solution), `${e.game}: texto de la solución`);
    const ms = ejesDe(g, p), ejes = ms.flatMap(m => m.ks.map((k, i) => [k, m.mn[i], m.mx[i], m.ps[i]]));
    for (const m of ms) m.ks.forEach((k, i) => {
      assert.ok(sol[k] >= m.mn[i] && sol[k] <= m.mx[i], `${e.game}: ${k} = ${sol[k]} cabe entre ${m.mn[i]} y ${m.mx[i]}`);
      assert.ok(Math.abs((sol[k] - m.mn[i]) / m.ps[i] - Math.round((sol[k] - m.mn[i]) / m.ps[i])) < 1e-9, `${e.game}: ${k} cae en un paso`);
      if (m.limita) assert.ok(m.limita(sol, p), `${e.game}: la solución pasa el límite`);
    });
    let n = 0, total = 1;
    ejes.forEach(([, mn, mx, ps]) => { total *= Math.floor((mx - mn) / ps + 1e-9) + 1; });
    if (total > 400000) continue;   // demasiadas combinaciones para recorrerlas: lo cuida la prueba del ensayo de abajo
    const prueba = (i, v) => {
      if (i === ejes.length) { if (ms.every(m => !m.limita || m.limita(v, p)) && g.grade(v, p).ok) n++; return; }
      const [k, mn, mx, ps] = ejes[i];
      for (let x = mn; x <= mx + 1e-9; x += ps) prueba(i + 1, { ...v, [k]: Math.round(x * 1000) / 1000 });
    };
    prueba(0, g.ini(p));
    assert.equal(n, p.varias || 1, `${e.game}: ${n} respuestas ganan (declara params.varias si el enunciado acepta varias)`);
  }
});

test('ensayo: el inicio no logra la meta, la solución sí, cae en las asas y el disparador no tapa nada', () => {
  for (const [id, e] of casos()) {
    const g = GAMES[e.game], p = e.params;
    if (!g.ensayo) continue;
    const ini = g.ini(p), sol = g.solve(p), H = g.alto(p);
    assert.equal(g.listo(ini, p), false, `${e.game}: sin lanzar no se comprueba`);
    assert.equal(g.logra(ini.v, p), false, `${e.game}: el inicio no logra la meta`);
    assert.equal(g.grade(sol, p).ok, true, `${e.game}: la solución gana`);
    assert.equal(g.grade({ ...sol, hecho: false, n: g.intentos(p) }, p).ok, false, `${e.game}: sin lograrlo no gana`);
    assert.ok(g.intentos(p) >= 2 && g.intentos(p) <= 4, `${e.game}: de 2 a 4 intentos`);
    const [lx, ly] = g.lanza(p);
    assert.ok(lx >= 18 && lx <= 322 && ly >= 18 && ly <= H - 18, `${e.game}: el disparador cabe (${lx}, ${ly})`);
    for (const m of ejesDe(g, p)) {
      m.ks.forEach((k, i) => {
        const x = sol.v[k];
        assert.ok(x >= m.mn[i] && x <= m.mx[i] && Math.abs((x - m.mn[i]) / m.ps[i] - Math.round((x - m.mn[i]) / m.ps[i])) < 1e-9, `${e.game}: ${k} = ${x} se alcanza`);
      });
      for (const v of [ini.v, sol.v]) {
        const [x, y] = m.en(v, p);
        assert.ok(x >= 8 && x <= 332 && y >= 8 && y <= H - 4, `${e.game}: el asa queda dentro (${x}, ${y})`);
        assert.ok(Math.hypot(x - lx, y - ly) > 34, `${e.game}: el asa no queda sobre el disparador`);
      }
    }
    // Lo que se logra no es un solo número dictado: la meta es una propiedad. Al menos se prueba que no gana cualquier cosa.
    const ms = ejesDe(g, p);
    let gana = 0, prob = 0;
    for (let k = 0; k < 300; k++) {
      const v = { ...ini.v };
      ms.forEach(m => m.ks.forEach((q, i) => { const pasos = Math.floor((m.mx[i] - m.mn[i]) / m.ps[i] + 1e-9); v[q] = Math.round((m.mn[i] + m.ps[i] * Math.floor(((k * 7919 + i * 104729 + q.length * 31) % 9973) / 9973 * (pasos + 1))) * 1000) / 1000; }));
      if (ms.some(m => m.limita && !m.limita(v, p))) continue;
      prob++; if (g.logra(v, p)) gana++;
    }
    assert.ok(!prob || gana / prob < 0.34, `${e.game}: ${gana} de ${prob} configuraciones al azar logran la meta: es demasiado fácil acertar sin entender`);
  }
});

test('las escenas se dibujan sin números rotos al empezar, a medias y al final (con rastros, en los ensayos)', () => {
  for (const [id, e] of casos()) {
    const g = GAMES[e.game], p = e.params;
    if (g.tacto || g.ensayo) {
      const sol = g.ensayo ? g.solve(p).v : g.solve(p), ini = g.ensayo ? g.ini(p).v : g.ini(p), medio = Object.fromEntries(Object.keys(sol).map(k => [k, (ini[k] + sol[k]) / 2]));
      const mem = g.ensayo ? { rastros: [{ v: ini, logro: false }, { v: medio, logro: false }], reloj: 1.3 } : { reloj: 1.3 };
      for (const v of [ini, sol, medio]) for (const f of [0, 0.5, 1]) {
        const s = g.dib(v, XPK, p, f, mem);
        assert.ok(s.length > 200 && !MALO.test(s), `${e.game} f=${f}: ${(s.match(MALO) || [''])[0]}`);
      }
      for (const m of ejesDe(g, p)) for (const v of [ini, sol]) {
        const [x, y] = m.en(v, p);
        assert.ok(x >= 8 && x <= 332 && y >= 8 && y <= g.alto(p) - 4, `${e.game}: el asa queda dentro del lienzo (${x}, ${y})`);
        assert.ok(!MALO.test((m.cara || (() => ''))(x, y, v, p)), `${e.game}: cara del asa`);
      }
      const textos = g.ensayo ? g.resultado(ini, p) + g.resultado(sol, p) + g.aviso(ini, p) + g.bien(sol, p) + g.lee(sol, p) : g.aviso(ini, p) + g.bien(sol, p) + g.lee(sol, p) + g.vivo(ini, p);
      assert.ok(!MALO.test(textos), `${e.game}: avisos`);
      assert.ok(g.aviso(ini, p).length > 20 && g.bien(sol, p).length > 20, `${e.game}: el aviso explica`);
      if (g.ensayo) assert.ok(g.resultado(ini, p).length > 12 && g.resultado(ini, p).length < 140, `${e.game}: qué pasó en la corrida, corto`);
    } else {
      assert.ok(p.tiros.length === 3, `${e.game}: tres tiros`);
      for (const t of p.tiros) {
        const a = g.asa(t, p), meta = g.meta(t, p);
        assert.ok(meta >= a.min && meta <= a.max && meta !== a.ini, `${e.game}: la meta ${meta} se alcanza`);
        assert.ok(Math.abs((meta - a.min) / (a.paso || 1) - Math.round((meta - a.min) / (a.paso || 1))) < 1e-9, `${e.game}: la meta cae en un paso`);
        for (const x of [a.ini, meta, a.min, a.max]) for (const f of [0, 0.5, 1]) assert.ok(!MALO.test(g.dib(t, x, XPK, p, f)), `${e.game} x=${x} f=${f}`);
        const [px, py] = a.en(meta, t, p);
        assert.ok(px >= 8 && px <= 332 && py >= 8 && py <= g.alto - 4, `${e.game}: el asa queda dentro (${px}, ${py})`);
        assert.ok(!MALO.test(g.falla(t, a.min === meta ? a.max : a.min, p)) && t.q.length > 20, `${e.game}: aviso del tiro`);
      }
      let s = g.ini(p);
      p.tiros.forEach(t => { s = g.tira(s, g.meta(t, p), p); });
      assert.equal(g.grade(s, p).ok, true, `${e.game}: con los tres tiros justos se gana`);
    }
  }
});

test('lo que se arrastra y lo que se lee coinciden: en() y de() son inversas', () => {
  for (const [id, e] of casos()) {
    const g = GAMES[e.game], p = e.params;
    if (!g.tacto && !g.ensayo) continue;
    const sol = g.ensayo ? g.solve(p).v : g.solve(p);
    for (const m of ejesDe(g, p)) {
      const [x, y] = m.en(sol, p), r = [].concat(m.de(x, y, sol, p));
      m.ks.forEach((k, i) => assert.ok(Math.abs(r[i] - sol[k]) < 1e-6, `${e.game}: ${k} vuelve ${r[i]} y era ${sol[k]}`));
    }
  }
});

test('pista y explicación: presentes y sin regalar la respuesta', () => {
  for (const [id, e] of casos()) {
    const g = GAMES[e.game], p = e.params;
    assert.ok(e.hint.length > 40 && e.explain.length > 40, `${e.game}: pista y explicación`);
    if (!g.tacto && !g.ensayo) continue;
    const sol = g.ensayo ? g.solve(p).v : g.solve(p);
    Object.values(sol).forEach(x => assert.ok(String(x).length < 2 || !new RegExp(`(^|[^\\d.])${String(x).replace('.', '\\.')}([^\\d.]|$)`).test(e.hint) || e.q.includes(`**${x}**`), `${e.game}: la pista dice ${x}`));
  }
});

test('el TeX de los ejercicios no perdió sus barras', () => {
  const ord = new RegExp('(^|[^A-Za-z' + String.fromCharCode(92, 92) + '])(cdot|div|frac|tfrac|dfrac|times|sqrt)(?![a-z])');
  for (const id of RUTA.filter(i => i.startsWith(SOLO))) for (const e of todo(leccion(id))) {
    const s = JSON.stringify(e.params) + (e.explain || '') + (e.hint || '');
    assert.ok(!/[\t\f\b\v]/.test(JSON.stringify(e).replace(/\[tfbv]/g, '')) && !/\[fbv]/.test(JSON.stringify(e)), `${id} ${e.game}: carácter de control`);
    for (const m of s.match(/\$[^$]*\$/g) || []) assert.ok(!ord.test(m), `${id} ${e.game}: orden de TeX sin barra: ${m}`);
  }
});

test('los archivos de cada mundo vienen con la app, en su lugar, y sin colores fijos', () => {
  const pos = f => html.indexOf(`src="${f}"`);
  for (const w of T.ciencias.map(t => t[0].replace('icf-cn-', ''))) {
    const g = `js/games/cn-${w}.js`;
    assert.ok(pos(g) > pos('js/games/tacto-kit.js') && pos(g) < pos('js/guia.js'), g);
    const s = read(g); assert.ok(!s.startsWith("'use strict'") && !/#[0-9a-fA-F]{3,6}/.test(s), `${g}: sin colores fijos`);
  }
});

test('las prácticas de la explicación nombran juegos que la lección tiene', () => {
  for (const id of REHECHAS) {
    const L = EXPLORA[id], l = leccion(id), tiene = new Set(l.ex.map(e => e.game));
    for (const [cap, gs] of Object.entries(L.practica || {})) for (const g of gs) assert.ok(tiene.has(g), `${id}: «${cap}» pide ${g}, que ya no está en la lección`);
    if (L.practica) for (const e of l.ex) assert.ok(Object.values(L.practica).flat().includes(e.game), `${id}: ${e.game} no está en ninguna práctica`);
  }
});

// Evaluaciones y gimnasio (segunda entrega): también con los juegos del mundo, con datos que no son los de la lección.
const MUNDOS = T.ciencias.map(([w]) => w).filter(w => w.startsWith(SOLO.replace(/-$/, '')) || !SOLO);
const GYM = get(ctx, 'GYM_RETOS');
const corto = w => w.replace('icf-cn-', '');
const unidad = w => C.units.find(u => (u.world || u.id) === w);
const firma = e => { const { autoDemo, ...p } = e.params || {}; return `${e.game}|${JSON.stringify(p)}`; };
const usosLeccion = w => unidad(w).lessons.flatMap(todo).map(firma);

test('cada evaluación de Ciencias usa juegos de su mundo, sin repetir, con datos nuevos, y conserva sus preguntas A–D', () => {
  for (const w of MUNDOS) {
    const u = unidad(w), items = u.exam.items, ya = new Set(usosLeccion(w)), vistos = new Set();
    const juegosEx = items.filter(it => it.ex.game !== 'opcion-examen');
    assert.ok(items.some(it => it.ex.game === 'opcion-examen'), `${w}: sin pregunta A–D`);
    for (const it of juegosEx) {
      const g = it.ex.game;
      assert.ok(MANO(g) && g.startsWith(corto(w) + '-'), `${w}: «${g}» no es un juego de manipulación del mundo`);
      assert.ok(!vistos.has(g), `${w}: «${g}» se repite en la evaluación`); vistos.add(g);
      assert.ok(!ya.has(firma(it.ex)), `${w}: «${g}» trae los mismos datos de la lección`);
      assert.ok(it.review && it.ex.hint && it.ex.hint.length > 30, `${w}: «${g}» sin repaso o sin pista`);
    }
    for (const l of u.lessons) assert.ok(juegosEx.some(it => it.lesson === l.id), `${w}: ${l.id} sin juego en la evaluación`);
  }
});

test('cada reto del gimnasio de Ciencias se juega con juegos del mundo, con datos nuevos', () => {
  for (const w of MUNDOS) {
    const retos = GYM.filter(r => r.after.some(a => a.startsWith(w + '-'))), ya = new Set(usosLeccion(w));
    assert.ok(retos.some(r => r.level === 2) && retos.some(r => r.level === 3), `${w}: falta Fuerza o Élite`);
    for (const r of retos) for (const s of r.steps) {
      const g = s.ex.game;
      assert.ok(MANO(g) && g.startsWith(corto(w) + '-'), `${r.id}: «${g}» no es un juego de manipulación del mundo`);
      assert.ok(!ya.has(firma(s.ex)), `${r.id}: «${g}» trae los mismos datos de la lección`);
      assert.ok(s.hints?.length >= 2 && s.note, `${r.id}: «${s.title}» sin pistas o sin nota`);
    }
  }
});

// Hilo y ambiente (tercera entrega, como Matemáticas en la spec 2026-12-03-ma-hilo, secciones 1 y 3).
const ENMANO = s => (s.tipo === 'dibujo' && (s.manijas || []).some(m => m.en)) || s.tipo === 'simula' || s.tipo === 'vive' || s.tipo === 'celula';

test('el hilo se ve en la explicación: cada lección recuerda una anterior y dice para qué sirve después, con la escena en la mano', () => {
  for (const id of REHECHAS) {
    const pasos = EXPLORA[id].pasos, con = pasos.filter(s => s.conecta), pre = pasos.filter(s => s.prepara);
    if (puesto(id) > 0) {
      assert.ok(con.length >= 1, `${id}: falta el paso que conecta con algo ya visto (conecta: 'icf-cn-…')`);
      con.forEach(s => { assert.ok(puesto(s.conecta) >= 0 && puesto(s.conecta) < puesto(id), `${id}: conecta con ${s.conecta}, que no viene antes en la ruta`); assert.ok(pasos.indexOf(s) < pasos.length / 2, `${id}: la conexión va al principio`); });
      assert.equal(EXPLORA[id].amplia?.conecta ?? con[0].conecta, con[0].conecta, `${id}: la lección anterior de «Desde cero» no es la del hilo`);
    }
    if (puesto(id) < RUTA.length - 1) {
      assert.ok(pre.length >= 1, `${id}: falta el paso que dice para qué sirve después (prepara: 'icf-cn-…')`);
      pre.forEach(s => assert.ok(puesto(s.prepara) > puesto(id), `${id}: prepara ${s.prepara}, que no viene después en la ruta`));
    }
    for (const s of [...con, ...pre]) {
      assert.ok(s.texto && s.texto.length >= 40 && s.texto.length <= 260, `${id}: el paso del hilo dice algo concreto (${(s.texto || '').length} letras)`);
      assert.ok(ENMANO(s), `${id}: el paso del hilo (${s.conecta || s.prepara}) se responde moviendo la escena`);
      assert.ok(s.idea && s.idea.length >= 30, `${id}: el paso del hilo cierra con su idea`);
      if (s.tipo !== 'dibujo') {
        const t = get(ctx, 'XP')[s.tipo];
        if (t && t.sol) { const p = { ...s }; assert.equal(t.ok({ ...t.sol(p), pred: s.predice ? s.predice.bien : null }, p), true, `${id}: el paso del hilo no se puede cumplir`); assert.equal(t.ok(t.ini(p), p), false, `${id}: el paso del hilo ya empieza resuelto`); }
        continue;
      }
      for (const v of [s.v, { ...s.v, ...s.metas }]) assert.ok(!MALO.test(s.dib(v, XPK) + (s.lee ? s.lee(v) : '')), `${id}: el dibujo del hilo se rompe con ${JSON.stringify(v)}`);
      for (const [k, meta] of Object.entries(s.metas || {})) {
        const m = s.manijas.find(q => q.k === k);
        assert.ok(m && meta >= m.min && meta <= m.max && Math.abs(((meta - m.min) / (m.paso || 1)) % 1) < 1e-9, `${id}: la meta ${k} = ${meta} no se alcanza con la manija`);
      }
      assert.ok(Object.keys(s.metas || {}).some(k => s.metas[k] !== s.v[k]), `${id}: el paso del hilo ya empieza resuelto`);
    }
  }
  assert.deepEqual([...get(ctx, 'XP_CAMBIA_FALLA')], []);
});

test('cada lección de Ciencias tiene su ambiente propio, en los dos temas, sin colores fijos, y ninguno se repite', () => {
  const css = read('css/explora.css'), vistos = {};
  for (const id of REHECHAS) {
    const m = css.match(new RegExp(`\\.lesson\\[data-leccion="${id}"\\] \\.xp-svg\\.xd \\{([^}]*)\\}`));
    assert.ok(m, `ambiente de ${id}`);
    assert.ok(new RegExp(`\\[data-theme="light"\\][^{]*\\[data-leccion="${id}"\\]`).test(css), `ambiente claro de ${id}`);
    const firma = m[1].replace(/\s+/g, ' ').trim();
    assert.ok(!vistos[firma], `${id} copia el ambiente de ${vistos[firma]}`);
    vistos[firma] = id;
  }
  for (const w of MUNDOS) {
    const a = css.indexOf(`/* ── mundo cn-${corto(w)}:`), b = css.indexOf(`/* fin del mundo cn-${corto(w)} */`);
    assert.ok(a >= 0 && b > a, `bloque de ambientes de ${w}`);
    const bloque = css.slice(a, b);
    assert.ok(!/#[0-9a-fA-F]{3,6}\b|rgba?\(|hsla?\(/.test(bloque.replace(/\/\*[\s\S]*?\*\//g, '')), `${w}: los ambientes usan las variables de la marca, no colores fijos`);
    assert.ok(!/animation/.test(bloque), `${w}: el ambiente es quieto`);
  }
});

test('los archivos del hilo de Ciencias vienen con la app, después de las simulaciones', () => {
  const pos = f => html.indexOf(`src="${f}"`);
  for (const w of MUNDOS) {
    const f = `js/explora-cn-${corto(w)}.js`;
    assert.ok(pos(f) > pos('js/explora-sim-icf-cn-2.js') && pos(f) > pos('js/explora-det-icf-cn-cts.js'), f);
    const s = read(f);
    assert.ok(!s.startsWith("'use strict'") && !/#[0-9a-fA-F]{3,6}\b/.test(s), `${f}: sin colores fijos`);
  }
});

test('todas las lecciones de Ciencias están rehechas', { skip: !!SOLO }, () => {
  assert.equal(REHECHAS.join(), RUTA.join());
});
