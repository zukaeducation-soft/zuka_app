// Kit LC de Lectura Crítica (spec 2026-12-05-lectura-creativa): las 27 formas del texto y los 12 juegos lc-.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');
const M = require('./lc-muestras');

const ctx = loadScripts(['js/games/kit.js', 'js/games/discontinuo-kit.js', 'js/games/lc-kit.js']);
const LC = get(ctx, 'LC'), GAMES = get(ctx, 'GAMES');
const src = fs.readFileSync(path.join(ROOT, 'js/games/lc-kit.js'), 'utf8');
const JUEGOS = ['lc-ritmo', 'lc-vineta', 'lc-evidencia', 'lc-puente', 'lc-titular', 'lc-balanza', 'lc-voces', 'lc-ordena', 'lc-detective', 'lc-tijera', 'lc-lupa', 'lc-esquema'];
const sinEtiquetas = h => h.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ');

test('las 27 formas: LC.FORMAS las nombra y cada una se pinta reconocible, con todas sus partes', () => {
  assert.equal(LC.FORMAS.length, 27);
  assert.equal(new Set(LC.FORMAS).size, 27);
  assert.deepEqual(Object.keys(M.docs).sort(), [...LC.FORMAS].sort(), 'hay un ejemplo por forma');
  const raices = new Set();
  for (const f of LC.FORMAS) {
    const d = M.docs[f], h = LC.doc(d);
    assert.match(h, new RegExp(`<article class="lv-doc lv-f-${f}[ "]`), `${f}: raíz con su clase`);
    assert.ok(h.includes(`data-forma="${f}"`), f);
    // Cada parte sale una vez, con su índice, y su texto está.
    d.partes.forEach((_, i) => assert.equal((h.match(new RegExp(`data-p="${i}"`, 'g')) || []).length, 1, `${f}: parte ${i}`));
    for (const t of LC.partes(d)) for (const w of t.split(/\s+/).slice(0, 3)) assert.ok(sinEtiquetas(h).includes(w.replace(/[*]/g, '')), `${f}: falta «${w}»`);
    // La disposición de cada forma es propia: su cabecera y piezas no son las de otra.
    const forma = h.replace(/data-p="\d+"|data-f="\d+"/g, '').match(/class="lv-[a-z-]+/g).filter(c => !/lv-(p|fr|doc|f-|tit|sub|cuerpo|quien|firma|ico|gris|kicker|chip|meta|foto|art|ava|bajada|centro|cab|estrellas|dfn)\b/.test(c.slice(7)));
    raices.add(`${f}:${[...new Set(forma)].sort().join(',')}`);
  }
  const firmas = [...raices].map(x => x.split(':')[1]);
  assert.equal(new Set(firmas).size, 27, 'dos formas se pintan igual');
});

test('LC.doc marca unidades, partes y huecos para los juegos', () => {
  const d = M.docs.revista, us = LC.unidades(d);
  const h = LC.doc(d, { frases: true, toca: true, fr: n => (n === 1 ? 'marca' : '') });
  assert.equal((h.match(/data-f="/g) || []).length, us.length, 'una caja por unidad');
  assert.match(h, /class="lv-fr marca" data-f="1" role="button"/);
  const comic = LC.doc(M.docs.comic, { frases: true });
  assert.equal((comic.match(/data-f="/g) || []).length, LC.unidades(M.docs.comic).length, 'en el cómic, un globo por unidad');
  assert.match(comic, /<svg viewBox="0 0 320 150" class="lv-art/, 'la viñeta tiene su escena dibujada');
  assert.ok(!/(fill|stroke)="var\(/.test(comic), 'las variables van en style');
  assert.match(comic, /style="fill:var\(--z-/, 'las personas visten la gama');
  const hu = LC.doc(M.conPuente, { hueco: (k, w) => `⟦${k}:${w}⟧` });
  assert.ok(hu.includes('⟦0:por eso⟧') && hu.includes('⟦2:además⟧'));
  assert.deepEqual([...LC.huecosDe(M.conPuente)], ['por eso', 'sin embargo', 'además']);
  const o = LC.doc(M.docs.receta, { orden: [2, 0, 1, 3] });
  assert.ok(o.indexOf('data-p="2"') < o.indexOf('data-p="0"'), 'el orden se respeta');
  assert.ok(!LC.doc(M.docs.comic, { reemplaza: i => (i === 1 ? '<i>hueco</i>' : null) }).includes('data-p="1"'));
  const gl = LC.doc(M.docs.divulgacion);
  assert.match(gl, /<dfn class="lv-dfn">micelio<\/dfn>/, 'el glosario subraya sus palabras');
});

test('ayudantes: palabras, partes, unidades, referencias y relaciones', () => {
  assert.equal(LC.cuentaPal('Hola, mundo — de nuevo.'), 4);
  assert.ok(LC.palabras(M.docs.revista) > 40);
  assert.equal(LC.partes(M.conPuente)[0], 'El bus tardaba una hora, por eso compré una bicicleta.');
  assert.equal(LC.unidades(M.docs.poema)[0].t, 'La lluvia escribe en el vidrio', 'en un poema, cada verso');
  assert.deepEqual([...LC.ref(M.docs.revista, ['dormir rinde más', 0, 'no existe'])], [0, 4]);
  assert.equal(LC.relacion('Sin embargo'), 'contraste'); assert.equal(LC.relacion('por eso'), 'consecuencia'); assert.equal(LC.relacion('porque'), 'causa');
  const d = [...LC.desorden(5, 3, [0])];
  assert.equal(d[0], 0); assert.notDeepEqual(d, [0, 1, 2, 3, 4]); assert.deepEqual([...d].sort(), [0, 1, 2, 3, 4]);
});

test('los 12 juegos están registrados con el contrato completo', () => {
  for (const n of JUEGOS) {
    const g = GAMES[n];
    assert.ok(g, n);
    for (const k of ['grade', 'solve', 'create']) assert.equal(typeof g[k], 'function', `${n}.${k}`);
    assert.ok(Array.isArray(g.errores) && g.errores.length, `${n}: errores`);
  }
  assert.deepEqual(M.juegos.map(j => j[0]).filter((x, i, a) => a.indexOf(x) === i).sort(), [...JUEGOS].sort(), 'hay un ejemplo por juego');
});

test('cada juego: la solución gana, la respuesta errada pierde y ningún error dice la respuesta', () => {
  for (const [n, p, mal] of M.juegos) {
    const g = GAMES[n], id = `${n}${p.modo ? ` (${p.modo})` : ''}`;
    const sol = g.solve(p), r = g.grade(sol, p);
    assert.equal(r.ok, true, `${id}: la solución gana`);
    assert.ok(String(r.solution).length > 3, `${id}: la solución se puede mostrar`);
    assert.equal(g.grade(mal, p).ok, false, `${id}: la errada pierde`);
    assert.equal(g.grade(null, p).ok, false, `${id}: sin responder pierde`);
    const resp = String(LC.respuesta(n, p)).toLowerCase();
    assert.ok(resp.length >= 3, `${id}: LC.respuesta`);
    // El error de la respuesta errada se reconoce y no trae la respuesta.
    const e = g.errores.find(x => x.si(mal, p));
    assert.ok(e, `${id}: ningún error reconoce la respuesta errada`);
    const dice = String(typeof e.dice === 'function' ? e.dice(mal, p) : e.dice).toLowerCase();
    assert.ok(dice.length > 30 && !dice.includes(resp), `${id}: el mensaje trae la respuesta`);
    for (const x of g.errores) {
      assert.equal(x.si(sol, p), false, `${id}: un error salta con la solución`);
      if (!x.ej) continue;
      const ej = x.ej(p);
      if (!x.si(ej, p)) continue;   // el ejemplo no aplica a estos datos
      assert.equal(g.grade(ej, p).ok, false, `${id}: el ejemplo de un error gana`);
      const t = String(typeof x.dice === 'function' ? x.dice(ej, p) : x.dice).toLowerCase();
      assert.ok(!t.includes(resp), `${id}: un mensaje trae la respuesta`);
    }
  }
});

test('lc-ritmo: califica la comprensión, nunca el tiempo; la velocidad va de 120 a 400 en pasos', () => {
  const g = GAMES['lc-ritmo'], p = M.juegos[0][1];
  for (const ppm of [120, 200, 400, 999, 10]) assert.equal(g.grade({ pick: 0, ppm }, p).ok, true);
  assert.equal(g.ajusta(130), 140); assert.equal(g.ajusta(999), 400); assert.equal(g.ajusta(10), 120);
  assert.match(src, /S\.ritmo = st\.ppm/, 'recuerda la velocidad');
  assert.match(src, /prefers-reduced-motion/, 'respeta reducir movimiento');
});

test('sin colores fijos en el kit; la hoja usa solo variables y está registrada', () => {
  assert.ok(!/#[0-9a-f]{3,8}\b/i.test(src.replace(/`#\$\{i\}`/g, '')), 'hay un color hex en el JS');
  assert.ok(!/rgba?\(|hsla?\(/i.test(src), 'hay un rgb en el JS');
  const css = fs.readFileSync(path.join(ROOT, 'css/lectura-viva.css'), 'utf8');
  assert.ok(!/#[0-9a-f]{3,8}\b/i.test(css) && !/rgba?\(|hsla?\(/i.test(css), 'colores fijos en css/lectura-viva.css');
  for (const m of css.matchAll(/font(?:-size)?:[^;]*?(\d+)px/g)) assert.ok(+m[1] >= 12, `letra de ${m[1]} px`);
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.ok(html.indexOf('js/games/lc-kit.js') > html.indexOf('js/games/discontinuo-kit.js'), 'después de discontinuo-kit');
  assert.ok(html.indexOf('css/lectura-viva.css') > 0 && html.indexOf('css/lectura-viva.css') < html.indexOf('css/marca-ui.css'));
  assert.ok(fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8').includes("'css/lectura-viva.css'"));
});
