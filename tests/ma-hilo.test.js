// Preicfes · Matemáticas con un hilo y juegos dinámicos (specs 2026-12-03-ma-interactiva y 2026-12-03-ma-hilo). Una lección
// está «rehecha» cuando sus juegos son de manipulación directa (XG.tacto, XG.suelta o XG.ensayo de js/games/tacto-kit.js);
// desde ese momento cumple todo lo de aquí: siete juegos propios que no se repiten en el curso, al menos tres dinámicos, su
// ambiente en los dos temas, la explicación con la escena en la mano y su lugar en el hilo (de dónde viene y a dónde lleva).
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
const RUTA = T.matematicas.flatMap(([w, , ls]) => ls.map((_, i) => `${w}-${i + 1}`));
const puesto = id => RUTA.indexOf(id);
const MANO = g => !!(GAMES[g] && (GAMES[g].tacto || GAMES[g].suelta || GAMES[g].ensayo));
const DINAMICO = g => !!(GAMES[g] && (GAMES[g].suelta || GAMES[g].ensayo || GAMES[g].vive));
const ZONA = ['completa-solucion', 'caza-error', 'opcion-examen'];
const juegos = l => [...l.ex, ...(l.gym || [])].map(e => e.game).filter(g => !ZONA.includes(g));
const REHECHAS = RUTA.filter(id => leccion(id) && juegos(leccion(id)).some(MANO));
const MUESTRA = ['icf-ma-lineal-1', 'icf-ma-forma-2', 'icf-ma-curvas-1'];   // la muestra aprobada el 2026-12-03, de antes del hilo
const MALO = /undefined|NaN|Infinity|\[object/;
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];
const casos = () => REHECHAS.flatMap(id => todo(leccion(id)).filter(e => MANO(e.game)).map(e => [id, e]));
const ejesDe = (g, p) => ctx.xpManijas({ alto: g.alto(p), manijas: g.manijas(p) });

test('la ruta de Matemáticas sigue el hilo: del número al argumento', () => {
  const w = T.matematicas.map(t => t[0].replace('icf-ma-', ''));
  const antes = (a, b) => assert.ok(w.indexOf(a) < w.indexOf(b), `${a} va antes que ${b}`);
  antes('cuentas', 'base'); antes('base', 'proporcion'); antes('potencias', 'numeros'); antes('numeros', 'ecuaciones');
  antes('ecuaciones', 'lineal'); antes('lineal', 'finanzas'); antes('finanzas', 'curvas'); antes('medida', 'forma');
  antes('forma', 'curvas'); antes('frecuencias', 'datos'); antes('datos', 'dispersion'); antes('dispersion', 'azar');
  assert.equal(w.at(-1), 'argumenta', 'validar procedimientos cierra la ruta: usa todo lo anterior');
  assert.ok(REHECHAS.length >= 3, REHECHAS.join());
});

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

test('cada lección rehecha tiene su ambiente propio, en los dos temas, y ninguno se repite', () => {
  const css = read('css/explora.css'), vistos = {};
  for (const id of REHECHAS) {
    const re = new RegExp(`\\.lesson\\[data-leccion="${id}"\\] \\.xp-svg\\.xd \\{([^}]*)\\}`);
    const m = css.match(re);
    assert.ok(m, `ambiente de ${id}`);
    assert.ok(new RegExp(`\\[data-theme="light"\\][^{]*\\[data-leccion="${id}"\\]`).test(css), `ambiente claro de ${id}`);
    const firma = m[1].replace(/\s+/g, ' ').trim();
    assert.ok(!vistos[firma], `${id} copia el ambiente de ${vistos[firma]}`);
    vistos[firma] = id;
  }
  assert.ok(/prefers-reduced-motion[^}]*\{[^}]*xt-/.test(css.replace(/\n/g, ' ')), 'con «reducir movimiento» nada late');
});

test('la explicación de cada lección rehecha se toca sobre el dibujo y casi no le quedan fichas', () => {
  for (const id of REHECHAS) {
    const pasos = EXPLORA[id].pasos.filter(s => s.tipo !== 'muestra' && s.tipo !== 'cierre' && s.tipo !== 'juego');
    const enFigura = pasos.filter(s => (s.tipo === 'dibujo' && (s.manijas || []).some(m => m.en)) || s.tipo === 'simula');
    const min = MUESTRA.includes(id) ? 3 : 4;
    assert.ok(enFigura.length >= min, `${id}: ${enFigura.length} pasos con la escena en la mano (mínimo ${min})`);
    const fichas = pasos.filter(s => s.tipo === 'fichas' || s.tipo === 'casillas').length;
    assert.ok(fichas <= Math.max(3, Math.floor(enFigura.length / 2)), `${id}: ${fichas} pasos de fichas o casillas (máximo ${Math.max(3, Math.floor(enFigura.length / 2))})`);
  }
});

test('el hilo se ve en la explicación: cada lección dice de dónde viene y a dónde lleva', () => {
  for (const id of REHECHAS) {
    if (MUESTRA.includes(id) && !EXPLORA[id].pasos.some(s => s.conecta)) continue;   // la muestra lo gana cuando se rehace su mundo
    const pasos = EXPLORA[id].pasos, con = pasos.filter(s => s.conecta), pre = pasos.filter(s => s.prepara);
    if (puesto(id) > 0) {
      assert.ok(con.length >= 1, `${id}: falta el paso que conecta con algo ya visto (conecta: 'icf-ma-…')`);
      con.forEach(s => { assert.ok(puesto(s.conecta) >= 0 && puesto(s.conecta) < puesto(id), `${id}: conecta con ${s.conecta}, que no viene antes en la ruta`); assert.ok(pasos.indexOf(s) < pasos.length / 2, `${id}: la conexión va al principio`); });
    }
    if (puesto(id) < RUTA.length - 1) {
      assert.ok(pre.length >= 1, `${id}: falta el paso que dice para qué sirve después (prepara: 'icf-ma-…')`);
      pre.forEach(s => assert.ok(puesto(s.prepara) > puesto(id), `${id}: prepara ${s.prepara}, que no viene después en la ruta`));
    }
    [...con, ...pre].forEach(s => assert.ok(s.texto && s.texto.length >= 40 && s.texto.length <= 260, `${id}: el paso del hilo dice algo concreto (${(s.texto || '').length} letras)`));
  }
});

test('los archivos de cada mundo vienen con la app, en su lugar, y sin colores fijos', () => {
  const pos = f => html.indexOf(`src="${f}"`);
  assert.ok(pos('js/games/tacto-kit.js') > pos('js/games/figura-kit.js'));
  const mundos = T.matematicas.map(t => t[0].replace('icf-ma-', ''));
  for (const w of mundos) {
    const g = `js/games/ma-${w}.js`, x = `js/explora-ma-${w}.js`;
    assert.ok(pos(g) > pos('js/games/tacto-kit.js') && pos(g) < pos('js/guia.js'), g);
    assert.ok(pos(x) > pos('js/explora-sim-icf-ma.js'), x);
    for (const f of [g, x]) { const s = read(f); assert.ok(!s.startsWith("'use strict'") && !/#[0-9a-fA-F]{3,6}\b/.test(s), `${f}: sin colores fijos`); }
  }
  ['tacto-kit.js', 'pendiente-tacto.js', 'pitagoras-tacto.js', 'trayectoria-tacto.js'].forEach(f => assert.ok(!/#[0-9a-fA-F]{3,6}\b/.test(read(`js/games/${f}`)), `${f}: sin colores fijos`));
});

test('xpCambia encontró cada paso que quería cambiar', () => {
  assert.deepEqual([...get(ctx, 'XP_CAMBIA_FALLA')], []);
});

test('todas las 56 lecciones de Matemáticas están rehechas', () => {
  assert.equal(REHECHAS.join(), RUTA.join());
});

// Una orden de TeX con la barra sencilla en una cadena JS se pierde (\d → d) o se vuelve un control (\t, \f).
test('el TeX de los ejercicios no perdió sus barras', () => {
  const ord = new RegExp('(^|[^A-Za-z' + String.fromCharCode(92, 92) + '])(cdot|div|frac|tfrac|dfrac|times|sqrt)(?![a-z])');
  for (const id of RUTA) for (const e of todo(leccion(id))) {
    const s = JSON.stringify(e.params) + (e.explain || '') + (e.hint || '');
    assert.ok(!/[\t\f\b\v]/.test(JSON.stringify(e).replace(/\[tfbv]/g, '')) && !/\[fbv]/.test(JSON.stringify(e)), `${id} ${e.game}: carácter de control`);
    for (const m of s.match(/\$[^$]*\$/g) || []) assert.ok(!ord.test(m), `${id} ${e.game}: orden de TeX sin barra: ${m}`);
  }
});
