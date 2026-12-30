// Personaje de Zuka: el robot (pedido del 2026-12-01, spec 2026-12-01-robot-zuka; reemplaza al cerebro de la spec
// 2026-11-20-personaje). Una imagen por pose, ubicada donde la app le habla al estudiante.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const ctx = loadScripts(['js/mascota.js']), m = get(ctx, 'mascotSVG'), POSES = get(ctx, 'MASCOT_POSES'), MEDIDAS = get(ctx, 'MASCOT_MEDIDAS');

test('ocho poses del robot: imagen de adorno con su tamaño, y ya no queda el cerebro', () => {
  assert.equal(POSES.join(), 'think,cheer,sad,hola,gana,bien,duda,abrazo');
  for (const p of POSES) {
    const s = m(p, 'x');
    assert.match(s, new RegExp(`^<img class="mascot ${p} x" src="brand/robot/${p}\\.webp" alt="" width="\\d+" height="560"`), p);
    assert.match(s, /decoding="async"/); assert.match(s, /draggable="false"/);
    const f = path.join(ROOT, 'brand/robot', `${p}.webp`);
    assert.ok(fs.existsSync(f), `falta brand/robot/${p}.webp`);
    const kb = fs.statSync(f).size / 1024;
    assert.ok(kb > 8 && kb < 90, `${p}: ${Math.round(kb)} KB`);
    assert.equal(MEDIDAS[p][1], 560);
  }
  assert.match(m('nada'), /class="mascot think"/, 'una pose desconocida usa la de pensar');
  assert.match(m('cheer'), /^<img class="mascot cheer" /, 'sin clase extra no deja un espacio de más');
  const src = read('js/mascota.js');
  assert.doesNotMatch(src, /<svg|#fa7a6c|m-ol/, 'el dibujo del cerebro se fue');
});

test('las imágenes llevan transparencia de verdad (sin el fondo negro original)', () => {
  // WebP con canal alfa: cabecera VP8X con el bit de alfa, o un trozo ALPH.
  for (const p of POSES) {
    const b = fs.readFileSync(path.join(ROOT, 'brand/robot', `${p}.webp`));
    assert.equal(b.toString('ascii', 0, 4), 'RIFF'); assert.equal(b.toString('ascii', 8, 12), 'WEBP');
    const vp8x = b.toString('ascii', 12, 16) === 'VP8X' && (b[20] & 0x10) !== 0;
    assert.ok(vp8x || b.includes(Buffer.from('ALPH')) || b.toString('ascii', 12, 16) === 'VP8L', `${p} sin transparencia`);
  }
});

test('registrado y ubicado: saluda en el inicio, piensa donde acompaña, celebra con el trofeo al terminar y levanta la barra en el gimnasio', () => {
  assert.match(read('index.html'), /<script defer src="js\/mascota.js"><\/script>/);
  assert.match(require('./load').shell(), /'js\/mascota.js'/);
  const ini = read('js/inicio.js');
  assert.match(ini, /mascotSVG\(mine\.length \? 'cheer' : 'hola'\)/, 'saluda a quien empieza y celebra con quien terminó; si no, va la lámina de la lección');
  assert.match(ini, /class="m-empty">\$\{mascotSVG\('duda'\)\}/);
  const gym = read('js/gimnasio.js');
  assert.match(gym, /<span class="coach-av">\$\{mascotSVG\('think'\)\}<\/span>/);
  assert.match(gym, /class="gb-mono">\$\{mascotSVG\('cheer'\)\}/, 'en el gimnasio la barra la levanta el robot');
  assert.match(gym, /gb-win lv[^>]*sube">.*mascotSVG\('cheer'\)/);
  assert.match(gym, /mascotSVG\('think', 'm-soon'\)/);
  const app = read('js/app.js');
  assert.match(app, /mascotSVG\('gana', 'm-win'\)/);
  assert.match(app, /mascotSVG\('sad', 'm-win'\)/);
  assert.match(read('js/tour.js'), /mascot: \(\) => mascotSVG\('hola', 'tour-mascot'\)/);
});

test('cabe donde iba el cerebro, se mueve poco y se queda quieto con «reducir movimiento»', () => {
  const css = read('css/styles.css'), marca = read('css/marca-ui.css');
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{ \.mascot, \.mascot \* \{ animation: none !important; \} \}/);
  assert.match(css, /\.m-hello \{ width: 72px;/);
  assert.match(marca, /img\.mascot \{[^}]*aspect-ratio: 1[^}]*object-fit: contain/, 'caja cuadrada: no se sale de donde iba el dibujo anterior');
  assert.doesNotMatch(marca, /--mb: #00c9ef|feFlood/, 'ya no se tiñe un dibujo que no existe');
  assert.match(marca, /img\.mascot\.hola \{[^}]*animation:/);
});
