// Clase con tutor en 3D y narrada (spec 2026-12-09-clase-3d-narrada): voz, letras narradas, escenario three.js y maquetas por
// mundo. Las maquetas se prueban con un escenario de mentira (todo lo que se le pide existe y no hace nada): así se revisa que
// cada acto apunte a un paso de verdad, que su meta no se cumpla sola y que se cumpla con la respuesta.
// `TRES=icf-cn-electrico node --test tests/tres.test.js` revisa solo ese mundo.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT, shell } = require('./load');

const MOTOR = ['js/explora.js', 'js/explora-angulo.js', 'js/explora-numeros.js', 'js/explora-escenas.js', 'js/explora-lectura.js', 'js/explora-mate.js'];
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const js = fs.readdirSync(path.join(ROOT, 'js'));
const contenido = js.filter(f => /^explora-.+\.js$/.test(f) && !MOTOR.includes(`js/${f}`)).map(f => `js/${f}`);
contenido.sort((a, b) => html.indexOf(`src="${a}"`) - html.indexOf(`src="${b}"`));
const maquetas = js.filter(f => /^tres-.+\.js$/.test(f)).map(f => `js/${f}`).filter(f => !process.env.TRES || f === `js/tres-${process.env.TRES}.js`);
const ctx = loadScripts([...MOTOR, 'js/games/int-kit.js', ...contenido, 'js/habla.js', 'js/tutor.js', 'js/tres.js', ...maquetas]);
const EXPLORA = get(ctx, 'EXPLORA'), TRES = get(ctx, 'TRES');
const EMOJI = /\p{Extended_Pictographic}/u;
const mundos = [...new Set(Object.keys(EXPLORA).filter(id => id.startsWith('icf-')).map(id => id.replace(/-\d+$/, '')))];

// Escenario de mentira: cualquier propiedad o llamada devuelve otro igual; leído como número da 0 y como texto, ''.
function falso() {
  const f = function () {};
  const p = new Proxy(f, {
    get(t, k) {
      if (k === Symbol.toPrimitive) return h => (h === 'number' ? 0 : '');
      if (k === 'then') return undefined;
      if (k === 'toString' || k === 'valueOf') return () => '';
      if (k in t && typeof k === 'symbol') return t[k];
      if (!Object.prototype.hasOwnProperty.call(t, k)) t[k] = falso();
      return t[k];
    },
    set(t, k, v) { t[k] = v; return true; },
    apply() { return falso(); },
    construct() { return falso(); },
  });
  return p;
}

test('voz: el texto hablado se parte en frases cortas sin perder nada', () => {
  const tutorFrases = get(ctx, 'tutorFrases');
  const largo = 'Una pila de diez voltios empuja la carga por una resistencia de dos ohmios, y por eso pasan cinco amperios, ' + 'que es lo que ' .repeat(12) + 'se ve. Fin.';
  const fs_ = tutorFrases(largo);
  assert.ok(fs_.every(f => f.length <= 180), 'ninguna frase pasa de 180 letras');
  assert.equal(fs_.join(' ').replace(/\s+/g, ' '), largo.replace(/\s+/g, ' ').trim());
  assert.equal(tutorFrases('Hola. ¿Cómo vas?').length, 2);
  assert.equal(tutorFrases('').length, 0);
});

test('voz: lo que se dice no lleva TeX, asteriscos ni signos sueltos', () => {
  const hablar = get(ctx, 'zukaHablar');
  const d = hablar('La pendiente es $\\frac{3}{4}$ y **sube** 50 000 km.');
  assert.doesNotMatch(d, /[$*\\{}]/);
  assert.match(d, /3 sobre 4/);
  assert.equal(require('../tools/explora-habla').hablar('Hola.'), 'Hola.', 'la herramienta usa la misma regla');
});

test('narración: letra por letra, con la voz del navegador y botón para callarla', () => {
  const src = fs.readFileSync(path.join(ROOT, 'js/tutor.js'), 'utf8');
  assert.ok(get(ctx, 'TU_LETRA') >= 25, 'sin prisa: al menos 25 ms por letra sin voz');
  assert.match(src, /speechSynthesis/);
  assert.match(src, /class="tu-btn tu-voz"/);
  assert.match(src, /st\.tutorVoz !== false/, 'la voz está encendida salvo que se apague');
  assert.match(src, /function narra\(/);
  const css = fs.readFileSync(path.join(ROOT, 'css/tutor.css'), 'utf8');
  assert.match(css, /\.tu-l \{ opacity: 0;/);
  assert.match(css, /\.tu-fig \{ position: relative; flex: 0 0 60%/, 'la figura ocupa la mayor parte de la pantalla');
});

test('three.js viene empaquetado en la app y se baja solo al abrir la clase', () => {
  const v = path.join(ROOT, 'js/vendor/three.min.js');
  assert.ok(fs.existsSync(v), 'js/vendor/three.min.js');
  const src = fs.readFileSync(v, 'utf8');
  assert.match(src.slice(0, 40), /^var THREE=/);
  assert.match(src, /SVGLoader/); assert.match(src, /RoundedBoxGeometry/);
  assert.ok(!html.includes('src="js/vendor/three.min.js"'), 'no se carga al abrir la app');
  const tres = fs.readFileSync(path.join(ROOT, 'js/tres.js'), 'utf8');
  assert.match(tres, /js\/vendor\/three\.min\.js/);
  for (const f of ['js/habla.js', 'js/tres.js']) {
    assert.ok(html.includes(`src="${f}"`), `${f} en index.html`);
    assert.ok(html.indexOf(`src="${f}"`) < html.indexOf('src="js/tutor.js"'), `${f} antes de tutor.js`);
  }
  assert.ok(shell().length > 0);
});

test('sin WebGL o con «reducir movimiento» la clase sigue en 2D', () => {
  assert.equal(TRES.puede(), false, 'en Node no hay WebGL');
  const src = fs.readFileSync(path.join(ROOT, 'js/tres.js'), 'utf8');
  assert.match(src, /quieto\(\)/);
});

test('cada maqueta está registrada después de tres.js y antes de tutor.js', () => {
  for (const f of maquetas) {
    assert.ok(html.includes(`src="${f}"`), `${f} en index.html`);
    assert.ok(html.indexOf(`src="${f}"`) > html.indexOf('src="js/tres.js"') && html.indexOf(`src="${f}"`) < html.indexOf('src="js/tutor.js"'), `${f} entre tres.js y tutor.js`);
  }
});

for (const f of maquetas) {
  const mundo = f.replace(/^js\/tres-|\.js$/g, '');
  test(`maqueta ${mundo}: actos en pasos reales, invitaciones claras y metas que se logran`, () => {
    const def = TRES.escenas[mundo];
    assert.ok(def, `TRES.escenas['${mundo}']`);
    assert.ok(mundos.includes(mundo), `${mundo} es un mundo del Preicfes`);
    assert.equal(typeof def.monta, 'function');
    assert.ok(def.titulo && def.titulo.length <= 120);
    const lecciones = Object.keys(EXPLORA).filter(id => id.replace(/-\d+$/, '') === mundo);
    for (const id of lecciones) {
      const actos = def.actos?.[id] || {};
      assert.ok(Object.keys(actos).length >= 2, `${id}: al menos dos actos con la maqueta`);
      const T = falso(), c = def.monta(T) || {};
      for (const [k, a] of Object.entries(actos)) {
        const p = EXPLORA[id].pasos[+k];
        assert.ok(p, `${id} acto ${k}: no hay paso ${k}`);
        assert.ok(typeof a.invita === 'string' && a.invita.length >= 30 && a.invita.length <= 230, `${id} acto ${k}: invitación de 30 a 230 letras`);
        assert.doesNotMatch(a.invita, EMOJI);
        assert.match(a.invita, /\b(toca|tócal|arrastra|mueve|gira|desliza|lleva|cambia|pon|acerca|aleja|sube|baja|abre|cierra|enciende|apaga|mira|observa|compara|elige|busca|prueba)/i, `${id} acto ${k}: la invitación dice qué hacer`);
        assert.equal(typeof a.pon, 'function', `${id} acto ${k}: pon`);
        a.pon(T, c);
        if (a.meta) {
          assert.equal(typeof a.meta.cumple, 'function');
          assert.ok(a.meta.bien && a.meta.bien.length >= 15 && !EMOJI.test(a.meta.bien), `${id} acto ${k}: meta.bien`);
          assert.equal(typeof a.meta.resuelve, 'function', `${id} acto ${k}: meta.resuelve (lo usa el robot)`);
          assert.equal(!!a.meta.cumple(c), false, `${id} acto ${k}: la meta no puede estar cumplida antes de tocar nada`);
          a.meta.resuelve(c);
          assert.equal(!!a.meta.cumple(c), true, `${id} acto ${k}: con la respuesta, la meta se cumple`);
        }
      }
      const conMeta = Object.values(actos).filter(a => a.meta).length;
      assert.ok(conMeta >= 1, `${id}: al menos un acto con meta (algo que lograr, no solo mirar)`);
    }
    const src = fs.readFileSync(path.join(ROOT, f), 'utf8');
    assert.doesNotMatch(src, /#[0-9a-f]{3,8}\b|rgb\(/i, 'colores de la gama por nombre (a, b, c, d, n…), nunca escritos a mano');
  });
}

test('todo el Preicfes tiene maqueta 3D: un archivo por mundo', { skip: !!process.env.TRES }, () => {
  const faltan = mundos.filter(m => !TRES.escenas[m]);
  assert.deepEqual(faltan, []);
});

// ---- 2D o 3D (pedido del 2026-12-09: «hay lecciones que quedan mejor en 2D, sobre todo las de matemáticas») ----
// La lámina 3D (el dibujo de la explicación vuelto losa) no se usa: el dibujo 2D con sus animaciones explica mejor. Cada acto
// de una maqueta va en 3D solo si el espacio es la idea; lo plano (rectas, barras, gráficas, tableros, textos) va en vista plana.
const VISTAS = ['3d', 'plano', 'frente', 'arriba'];
test('2D o 3D: la lámina 3D no se usa en el Preicfes', () => {
  for (const id of ['icf-ma-lineal-1', 'icf-cn-celula-1', 'icf-sc-bases-1', 'icf-en-base-1', 'icf-lc-bases-1']) assert.equal(TRES.laminaEn(id), false, id);
  assert.match(fs.readFileSync(path.join(ROOT, 'js/tutor.js'), 'utf8'), /TRES\.laminaEn\(/, 'el tutor pregunta antes de armar la lámina');
});

test('2D o 3D: cada acto tiene su vista, y las de la tabla apuntan a actos que existen', () => {
  const malas = [];
  for (const [l, ks] of Object.entries(TRES.vistas)) for (const [k, v] of Object.entries(ks)) {
    if (!VISTAS.includes(v)) malas.push(`${l} ${k}: «${v}»`);
    const def = TRES.escena(l);
    if (def && !def.actos?.[l]?.[k]) malas.push(`${l} ${k}: no hay acto`);
  }
  for (const [m, v] of Object.entries(TRES.vistaMundo)) if (!VISTAS.includes(v) || !TRES.escenas[m]) malas.push(`${m}: «${v}»`);
  assert.deepEqual(malas, []);
});

test('2D o 3D: Matemáticas va en plano salvo sólidos, volúmenes y el espacio', { skip: !!process.env.TRES }, () => {
  let plano = 0, tres = 0; const tresDe = [];
  for (const [m, def] of Object.entries(TRES.escenas)) {
    if (!m.startsWith('icf-ma-')) continue;
    for (const [l, ks] of Object.entries(def.actos || {})) for (const k of Object.keys(ks)) {
      const v = TRES.vistaDe(l, k);
      if (v === '3d') { tres++; tresDe.push(l); } else plano++;
    }
  }
  assert.ok(plano > tres * 4, `casi todo en plano (${plano} en plano, ${tres} en 3D)`);
  for (const l of tresDe) assert.match(l, /-(espacio|medida|forma|cuentas)-/, `${l} en 3D: solo lo espacial`);
  assert.equal(TRES.vistaDe('icf-ma-medida-3', 13), '3d', 'el cono que se vacía en el cilindro');
  assert.equal(TRES.vistaDe('icf-ma-espacio-2', 5), '3d', 'el molde que se dobla en cubo');
  assert.equal(TRES.vistaDe('icf-ma-curvas-1', 0), 'plano', 'la parábola');
  assert.equal(TRES.vistaDe('icf-ma-datos-1', 3), 'plano', 'la gráfica de barras');
});

test('2D o 3D: en los demás componentes queda en 3D lo que es un objeto y en plano lo que es gráfica, regla o texto', { skip: !!process.env.TRES }, () => {
  assert.equal(TRES.vistaDe('icf-cn-celula-1', 3), '3d');
  assert.equal(TRES.vistaDe('icf-cn-electrico-1', 0), '3d');
  assert.equal(TRES.vistaDe('icf-cn-medir-3', 16), 'plano', 'la gráfica de botellas');
  assert.equal(TRES.vistaDe('icf-en-gramatica-1', 8), 'plano', 'la línea del tiempo');
  assert.equal(TRES.vistaDe('icf-lc-literal-2', 8), 'plano', 'los hilos sobre el texto');
  assert.equal(TRES.vistaDe('icf-lc-argumento-1', 0), '3d', 'la mesa con patas');
});

test('2D o 3D: la vista plana mira de frente o desde arriba, sin girar ni sombras, y elige según lo que se arrastra', () => {
  const src = fs.readFileSync(path.join(ROOT, 'js/tres.js'), 'utf8');
  assert.match(src, /T\.vista = /);
  assert.match(src, /'arriba'/); assert.match(src, /'frente'/);
  assert.match(src, /castShadow = /, 'las sombras se apagan en plano');
  assert.match(src, /TRES\.vistaDe\(id, k\)/, 'la maqueta pone la vista de cada acto');
});
