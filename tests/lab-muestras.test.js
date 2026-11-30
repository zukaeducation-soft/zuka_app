// Laboratorio «Muestras» (spec 2026-11-30-laboratorios-virtuales-design, plan 2026-11-30-laboratorio-muestras): tamaño de
// muestra y sesgo; resultados fijos y plausibles, prueba justa, las cuatro misiones, los gestos y cómo entra a la app.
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
const GAMES = get(ctx, 'GAMES'), E = get(ctx, 'ENCUESTA'), LAB = get(ctx, 'LAB'), GUIDES = get(ctx, 'GUIDES');
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes');
const U = C.units.find(u => u.world === 'icf-ma-datos');
const G = () => GAMES['lab-muestras'];
const labDe = () => U.labs.find(l => l.id === 'icf-lab-muestras');
const mision = meta => labDe().ex.find(x => x.params.meta === meta).params;
const s = (m, n, k = 0) => ({ m, n, k });
const uno = (v, p) => G().grade({ ensayos: [v], concluye: null }, p).ok;

test('100 estudiantes: 40 dicen que sí; en el club casi todos y en las canchas casi ninguno', () => {
  assert.equal(E.gente.length, 100);
  const si = (a, b) => E.gente.slice(a, b).filter(Boolean).length;
  assert.equal(si(0, 100), 40); assert.equal(si(0, 50), 36, 'arriba, el club'); assert.equal(si(50, 100), 4, 'abajo, las canchas');
  assert.equal(E.TAMANOS.join(), '10,25,50'); assert.equal(Object.keys(E.SITIOS).join(), 'todos,club,canchas');
});

test('cada resultado se puede armar con personas de su zona y no es siempre el mismo al sortear', () => {
  for (const m of Object.keys(E.SITIOS)) for (const n of E.TAMANOS) {
    const lista = E.LISTAS[m][n];
    for (let k = 0; k < lista.length + 2; k++) {
      const e = s(m, n, k), gente = E.personas(e);
      assert.equal(gente.length, n, `${m} ${n}`); assert.equal(new Set(gente).size, n, 'sin repetir personas');
      const [a, b] = E.SITIOS[m].zona; assert.ok(gente.every(i => i >= a && i < b), `${m}: fuera de su zona`);
      assert.equal(gente.filter(i => E.gente[i]).length * 100 / n, E.pct(e), `${m} ${n} ${k}`);
    }
  }
  // Con el colegio entero ronda el 40 %; cada zona, lo suyo.
  const media = l => l.reduce((a, b) => a + b, 0) / l.length;
  for (const n of E.TAMANOS) {
    assert.ok(Math.abs(media(E.LISTAS.todos[n]) - 40) <= 4, `sorteo ${n}`);
    assert.ok(Math.min(...E.LISTAS.club[n]) >= 60); assert.ok(Math.max(...E.LISTAS.canchas[n]) <= 20);
  }
});

test('cualesquiera tres sorteos seguidos de 10 varían mucho más que tres de 50', () => {
  const rangos = n => { const l = E.LISTAS.todos[n]; return l.map((_, i) => { const t = [0, 1, 2].map(d => l[(i + d) % l.length]); return Math.max(...t) - Math.min(...t); }); };
  assert.ok(Math.min(...rangos(10)) >= 20, rangos(10).join()); assert.ok(Math.max(...rangos(50)) <= 8, rangos(50).join());
  assert.ok(new Set(E.LISTAS.todos[50]).size > 1, 'con 50 tampoco dan siempre igual');
  // Y el sesgo se ve con cualquier encuesta, de cualquier tamaño: toda la del club queda por encima de toda la del sorteo.
  for (const a of E.TAMANOS) for (const b of E.TAMANOS) {
    const d = Math.min(...E.LISTAS.club[a]) - Math.max(...E.LISTAS.todos[b]);
    assert.ok(d >= 8, `club de ${a} contra sorteo de ${b}: ${d}`);
  }
  // En las canchas, al revés: siempre por debajo.
  for (const a of E.TAMANOS) for (const b of E.TAMANOS) assert.ok(Math.max(...E.LISTAS.canchas[a]) <= Math.min(...E.LISTAS.todos[b]), `canchas de ${a} contra sorteo de ${b}`);
});

test('pruebas justas de cada misión', () => {
  const t = { meta: 'tamano' }, b = { meta: 'sesgo' }, g = { meta: 'grande' };
  const tres = n => [0, 1, 2].map(k => s('todos', n, k));
  assert.equal(E.justa([...tres(10), ...tres(50)], t), true);
  assert.equal(E.justa([...tres(10), ...tres(50).slice(0, 2)], t), false, 'faltan de 50');
  assert.equal(E.justa([...tres(10), ...[0, 1, 2].map(k => s('club', 50, k))], t), false, 'las de 50 no son del sorteo');
  assert.equal(E.grupo([s('todos', 25), ...tres(10), ...tres(50)], t).join(), '1,2,3,4,5,6');
  assert.equal(E.justa([s('todos', 25, 0), s('todos', 25, 1), s('club', 25, 0), s('club', 25, 1)], b), true);
  assert.equal(E.justa([s('todos', 10, 0), s('todos', 10, 1), s('club', 25, 0), s('club', 25, 1)], b), false, 'distinta cantidad');
  assert.equal(E.justa([s('todos', 25), s('club', 25), s('club', 25, 1)], b), false, 'un solo sorteo');
  assert.equal(E.justa([s('club', 10), s('club', 50), s('todos', 50)], g), true);
  assert.equal(E.justa([s('club', 10), s('club', 25), s('todos', 50)], g), false);
  assert.equal(E.justa([s('canchas', 10), s('canchas', 50), s('todos', 50)], g), false);
});

test('el laboratorio cuelga de Datos y Gráficas, después del de la recta, y se abre con «Muestras»', () => {
  assert.equal(U.labs.map(l => l.id).join(), 'icf-lab-recta,icf-lab-muestras');
  const l = labDe();
  assert.equal(l.lab, true); assert.equal(l.llave, 'icf-ma-datos-3');
  assert.ok(l.title && l.resumen.length > 15);
  assert.equal(l.ex.map(x => x.params.meta).join(), 'tamano,sesgo,grande,mejor');
  for (const x of l.ex) {
    assert.equal(x.game, 'lab-muestras');
    assert.ok(x.q.length > 30 && x.hint.length > 40 && x.explain.length > 40, x.params.meta);
    assert.ok(!/menos que|mucho mayor|por encima|sorteo.*de 50/i.test(x.hint), `la pista regala la respuesta: ${x.params.meta}`);
  }
  const [a, b, c, d] = l.ex;
  assert.match(a.q, /3 encuestas de 10/); assert.match(a.q, /3 de 50/); assert.match(a.q, /todo el colegio/);
  assert.match(b.q, /2 encuestas de cada uno/); assert.match(b.q, /misma cantidad/); assert.match(b.q, /club de ciencias/);
  assert.match(c.q, /de \*\*10\*\*/); assert.match(c.q, /\*\*50\*\*/); assert.match(c.q, /club de ciencias/); assert.match(c.q, /sorteo/);
  assert.match(d.q, /más confiable/); assert.match(d.q, /todo el colegio/); assert.match(d.q, /último ensayo/);
});

test('cada misión nace sin resolver y su solución usa encuestas que se pueden hacer', () => {
  for (const x of labDe().ex) {
    const p = x.params, g = G(), sol = g.solve(p), id = p.meta;
    assert.equal(g.xp, true);
    assert.equal(g.listo(g.ini(p), p), false, id); assert.equal(g.grade(g.ini(p), p).ok, false, id);
    assert.equal(g.listo(sol, p), true, id); assert.equal(g.grade(sol, p).ok, true, id);
    const t = g.grade(sol, p).solution;
    assert.ok(!/undefined|NaN|\[object/.test(t), t); assert.equal(get(ctx, 'texify')(t), t, `${id}: no se vuelve fórmula`);
    for (const e of sol.ensayos) assert.ok(E.SITIOS[e.m] && E.TAMANOS.includes(e.n), id);
  }
  for (const meta of ['tamano', 'sesgo', 'grande']) {
    const p = mision(meta), g = G(), sol = g.solve(p);
    assert.equal(g.grade({ ...sol, concluye: (p.va + 1) % p.ops.length }, p).ok, false, meta);
    const flojos = { concluye: p.va, ensayos: [s('todos', 10), s('canchas', 25), s('club', 50)] };
    assert.equal(g.listo(flojos, p), true, meta); assert.equal(g.grade(flojos, p).ok, false, meta);
  }
});

test('la más confiable: sorteo en todo el colegio con 50, en el último ensayo', () => {
  const p = mision('mejor');
  assert.equal(uno(s('todos', 50), p), true); assert.equal(uno(s('todos', 25), p), false); assert.equal(uno(s('club', 50), p), false);
  assert.equal(G().grade({ ensayos: [s('todos', 50), s('club', 50)], concluye: null }, p).ok, false, 'cuenta el último');
  assert.match(E.fallo([s('club', 50)], p), /club de ciencias.*no se parece/);
  assert.match(E.fallo([s('todos', 10)], p), /10 personas.*varía/);
});

test('el cuaderno y la gráfica se arman sin huecos', () => {
  for (const x of labDe().ex) {
    const p = x.params, sol = G().solve(p), cols = E.columnas(p);
    assert.equal(cols.length, 3);
    sol.ensayos.forEach((_, i) => { const f = E.celdas(sol.ensayos, i, p); assert.equal(f.length, 3); assert.ok(!/undefined|NaN/.test(f.join()), f.join()); });
    const o = E.grafica([...sol.ensayos, s('canchas', 10), s('club', 10)], p), svg = LAB.graficaSVG(o);
    assert.ok(!/undefined|NaN/.test(svg), svg.slice(0, 200));
    assert.ok((svg.match(/class="lab-reja"/g) || []).length <= 6);
    const xs = o.xs.map(v => v[0]);
    for (const q of o.puntos) assert.ok(q.x >= Math.min(...xs) && q.x <= Math.max(...xs) && q.y >= 0 && q.y <= o.ymax, `${p.meta}: ${q.x}, ${q.y}`);
    assert.equal(o.puntos.at(-1).serie, 'otra', 'las encuestas de una sola zona, huecas');
  }
});

// El aparato sobre un dibujo de mentira.
function monta(meta = 'sesgo') {
  const nodo = sel => {
    const at = {};
    return { at, dataset: {}, style: {}, textContent: '', innerHTML: '', isConnected: true, classList: { add() {}, remove() {}, toggle() {} },
      setAttribute(k, v) { at[k] = String(v); }, getAttribute: k => at[k] ?? null, removeAttribute(k) { delete at[k]; },
      closest(x) { return x === sel ? this : null; }, querySelector: () => null, querySelectorAll: () => [] };
  };
  const nodos = new Map(), de = x => nodos.get(x) || (nodos.set(x, nodo(x)), nodos.get(x));
  const svg = Object.assign(nodo('.lab-svg'), { querySelector: de, addEventListener() {}, setPointerCapture() {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 340, height: 304 }) });
  const fichas = {};
  const grupo = k => (fichas[k] ||= { onclick: null, querySelectorAll: () => [] });
  const mesa = { innerHTML: '', querySelector: x => (x === '.lab-svg' ? svg : x === '.lab-donde' ? grupo('m') : x === '.lab-cuantos' ? grupo('n') : null) };
  const anotados = [], notas = [];
  const ap = E.aparato(mesa, { p: mision(meta), ui: { locked: false, limpia() {} }, nota: t => notas.push(t), anota: v => (anotados.push(v), [...anotados]) });
  const ev = (y, extra) => ({ target: de('.lab-medir'), pointerId: 1, clientX: 170, clientY: y, preventDefault() {}, stopPropagation() {}, ...extra });
  const pregunta = () => svg.onkeydown(ev(280, { key: 'Enter' }));
  const elige = (k, v) => grupo(k).onclick({ target: { closest: () => ({ dataset: { [k]: String(v) } }) } });
  return { ap, svg, mesa, anotados, notas, de, ev, pregunta, elige };
}

test('encuestar enciende las personas preguntadas, anota y cada encuesta nueva trae otras', () => {
  const a = monta('sesgo');
  assert.equal(a.de('.lab-res-t').textContent, '', 'antes de encuestar no hay resultado');
  a.elige('n', 25); a.pregunta(); a.pregunta();
  assert.equal(a.anotados.length, 2); assert.equal(a.anotados[0].k, 0); assert.equal(a.anotados[1].k, 1);
  assert.notEqual(E.pct(a.anotados[0]), E.pct(a.anotados[1]));
  const e = a.anotados[1], marcas = a.de('.lab-marcados').innerHTML;
  assert.equal((marcas.match(/lab-si/g) || []).length + (marcas.match(/lab-no/g) || []).length, 25);
  assert.equal((marcas.match(/lab-si/g) || []).length, E.pct(e) / 100 * 25);
  assert.match(a.de('.lab-res-t').textContent, new RegExp(`${E.pct(e)} %`));
  a.elige('m', 'club'); assert.equal(a.de('.lab-res-t').textContent, ''); assert.equal(a.de('.lab-marcados').innerHTML, '');
  a.ap.limpia(); a.elige('m', 'todos'); a.pregunta();
  assert.equal(a.anotados.at(-1).k, 2, 'borrar el cuaderno no repite los mismos resultados');
});

test('encuestar: solo al soltar un toque quieto', () => {
  const a = monta('tamano');
  a.svg.onpointerdown(a.ev(280)); a.svg.onpointercancel(a.ev(100));
  assert.equal(a.anotados.length, 0);
  a.svg.onpointerdown(a.ev(280)); a.svg.onpointerup(a.ev(280));
  assert.equal(a.anotados.length, 1);
});

test('las tres fichas de lugar caben en un renglón en un celular angosto', () => {
  assert.match(read('css/explora.css'), /\.xg \.lab-donde \.xp-chip\s*\{[^}]*min-width: 0/);
  const m = monta('sesgo').mesa.innerHTML;
  for (const [, chico] of m.matchAll(/data-m="[a-z]+"[^>]*><b>[^<]*<\/b><small>([^<]*)<\/small>/g)) assert.ok(chico.length <= 10, chico);
});

test('textos, grupos de fichas y gráfica dicen lo que hay', () => {
  const t = read('js/games/lab-muestras.js'), css = read('css/explora.css');
  assert.match(t, /faltan una de 10 y una de 50 en el club, y una de 50 por sorteo/);
  assert.ok(!/casi todos/.test(labDe().ex[1].explain)); assert.match(labDe().ex[2].explain, /todo el club/);
  const a = monta('sesgo');
  assert.match(a.mesa.innerHTML, /role="group" aria-label="Dónde preguntar"/); assert.match(a.mesa.innerHTML, /role="group" aria-label="A cuántas personas"/);
  assert.ok(!/<small>allí<\/small>/.test(a.mesa.innerHTML));
  assert.match(a.svg.innerHTML, /club de ciencias \(50 personas\)/); assert.match(a.svg.innerHTML, /canchas \(50 personas\)/);
  for (const meta of ['sesgo', 'grande']) assert.match(E.grafica([s('club', 10)], mision(meta)).et, /○ una zona/, meta);
  assert.match(css, /\.lab-punto\.otra\.on\s*\{\s*fill: none/, 'marcada sigue hueca');
});

test('entra a la app: kit común, archivo en orden y guía', () => {
  const t = read('js/games/lab-muestras.js');
  assert.match(t, /LAB\.juego\('lab-muestras'/); assert.match(t, /LAB\.asas\(/);
  assert.ok(!/lab-concluye|lab-cuaderno/.test(t), 'el cuaderno y la conclusión los pone el kit');
  const at = f => html.indexOf(`src="${f}"`);
  assert.ok(at('js/games/lab-muestras.js') > at('js/games/lab-kit.js'));
  assert.ok(sw.includes("'js/games/lab-muestras.js'"));
  assert.ok(GUIDES['lab-muestras']?.length, 'sin guía');
  assert.ok(!/ENCUESTA\s*\./.test(read('js/courses/preicfes-labs.js')), 'los datos no dependen del juego');
});
