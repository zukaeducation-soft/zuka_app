// Ilustraciones con volumen y movimiento (spec 2026-12-04-ilustraciones-vivas): kit `IL` (js/explora-ilustra.js), paso `vive`
// (un mundo que corre con física de verdad y se manipula sobre el dibujo) y su estreno en icf-cn-movimiento-2.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const lee = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const html = lee('index.html');
const lista = [...html.matchAll(/src="(js\/[^"]+)"/g)].map(m => m[1]);
const archivos = lista.slice(lista.indexOf('js/explora.js'), lista.indexOf('js/player.js')).filter(f => /^js\/explora/.test(f));
const ctx = loadScripts(archivos);
const IL = get(ctx, 'IL'), XP = get(ctx, 'XP'), XPD = get(ctx, 'XPD'), EXPLORA = get(ctx, 'EXPLORA');
const cerca = (a, b, tol = 0.05) => assert.ok(Math.abs(a - b) <= tol, `${a} no es ≈ ${b}`);

test('el kit va en la app, después de las simulaciones y antes de su contenido', () => {
  const pos = f => html.indexOf(`src="${f}"`);
  assert.ok(pos('js/explora-ilustra.js') > pos('js/explora-simula-2.js'));
  assert.ok(pos('js/explora-ilustra.js') < pos('js/explora-sim-icf-cn.js'));
});

test('piezas: cada objeto trae sombra de contacto, tres tonos y brillo, y solo colores por clase', () => {
  const caja = IL.caja(100, 120, 60, 44, 'a', '2 kg');
  for (const c of ['il-som', 'il-a1', 'il-a2', 'il-a3', 'il-bri']) assert.ok(caja.includes(c), c);
  assert.ok(caja.includes('2 kg'));
  const bola = IL.pelota(50, 100, 12, 'b', 30);
  assert.ok(bola.includes('il-som') && bola.includes('il-bri'));
  // La sombra se encoge y se aclara cuando el objeto sube.
  const som = h => +IL.sombra(50, 100, 20, h).match(/rx="([\d.]+)"/)[1], op = h => +IL.sombra(50, 100, 20, h).match(/opacity="([\d.]+)"/)[1];
  assert.ok(som(40) < som(0) && op(40) < op(0));
  const fl = IL.flecha(10, 10, 60, 0, 'b', '6 N');
  assert.ok(fl.includes('il-halo') && fl.includes('6 N') && /polygon|path/.test(fl));
  assert.equal(IL.flecha(10, 10, 0, 0, 'b', ''), '', 'una fuerza de cero no dibuja flecha');
  const suelo = IL.suelo(120, 0, 10);
  assert.ok(suelo.includes('il-reg') && />5</.test(suelo), 'el suelo trae regla en metros');
  assert.ok(!/il-c[012]\b/.test(IL.cuerda('M0 0 L40 0', 3)), 'las capas de la cuerda no usan las clases de la familia turquesa');
  for (const pieza of [caja, bola, fl, suelo, IL.rueda(40, 40, 14, 0.5), IL.cuerda('M0 0 L40 0', 3)]) assert.ok(!/#[0-9a-f]{3,8}\b/i.test(pieza), 'sin colores fijos: los pone la hoja de estilos');
  assert.match(lee('js/explora-ilustra.js').replace(/\/\/.*$/gm, ''), /^(?![\s\S]*#[0-9a-f]{6}\b)/i);
});

test('movimiento: suavizado exponencial, resorte que se asienta e isometría', () => {
  let v = 0;
  for (let i = 0; i < 60; i++) v = IL.suave(v, 10, 1 / 60);
  cerca(v, 10, 0.01);
  assert.ok(IL.suave(0, 10, 1 / 60) > 1.5 && IL.suave(0, 10, 1 / 60) < 2.5, 'no salta de una');
  const o = { x: 0, v: 0 };
  let pasa = false;
  for (let i = 0; i < 240; i++) { IL.resorte(o, 100, 1 / 60); if (o.x > 100) pasa = true; }
  cerca(o.x, 100, 0.5); cerca(o.v, 0, 0.5);
  assert.ok(!pasa || o.x <= 100.5, 'casi sin rebote');
  const [x, y] = IL.iso(10, 0, 0), [x2, y2] = IL.iso(0, 0, 10);
  cerca(x, 8.66); cerca(y, 5); cerca(x2, 0); cerca(y2, -10);
});

test('el bucle se detiene solo y no pasa de 33 ms por cuadro', () => {
  const cola = [];
  const B = IL.bucle(dt => { vistos.push(dt); return vistos.length < 3; }, f => { cola.push(f); return cola.length; });
  const vistos = [];
  B.kick(); B.kick();
  assert.equal(cola.length, 1, 'dos empujones seguidos piden un solo cuadro');
  let t = 0;
  while (cola.length && t < 20) { const f = cola.shift(); t++; f(t === 1 ? 1000 : 1000 + t * 500); }
  assert.equal(vistos.length, 3, 'se detuvo cuando el mundo dijo que ya no se movía');
  assert.ok(vistos.every(dt => dt <= 0.033 + 1e-9));
  assert.equal(B.activo(), false);
});

test('mundo «empuje»: la física es la de verdad y coincide con los números', () => {
  const M = IL.mundos.empuje;
  const corre = v => { const e = M.ini(v); let n = 0; while (M.paso(e, v, 1 / 120) && n++ < 5000); return e; };
  const e = corre({ F1: 8, F2: 0, m: 2 });            // a = 4 m/s²: en 3 s, x = 18 m y v = 12 m/s
  cerca(e.t, M.dura, 0.02); cerca(e.x, 18, 0.2); cerca(e.vel, 12, 0.1);
  const q = corre({ F1: 8, F2: 8, m: 2 });            // equilibrio: no se mueve
  assert.equal(q.x, 0); assert.equal(q.vel, 0);
  const z = corre({ F1: 2, F2: 8, m: 3 });            // gana la izquierda
  assert.ok(z.x < 0);
  assert.ok(e.marcas.length >= 5, 'deja marcas de estroboscopio');
  const d = e.marcas.map((x, i, a) => (i ? x - a[i - 1] : 0)).slice(1);
  assert.ok(d.every((x, i) => !i || x > d[i - 1]), 'cada marca queda más lejos que la anterior: acelera');
  assert.equal(M.calc({ F1: 8, F2: 2, m: 2 }).a, 3);
  // Las marcas van donde estaba el carrito en ese instante, aunque el cuadro sea largo: x = a·t²/2 con a = 10 m/s².
  const g = M.ini(), vg = { F1: 10, F2: 0, m: 1 }; let k = 0; while (M.paso(g, vg, 0.033) && k++ < 500);
  assert.equal(g.marcas.map(x => +x.toFixed(6)).join(), '0,1.25,5,11.25,20,31.25,45');
  assert.equal(IL.num(1.25), '1.3', 'decimales con punto');
  const svg = M.dib(e, { F1: 8, F2: 0, m: 2 }, { F1: 8, F2: 0, m: 2 }, {});
  assert.ok(svg.includes('il-som') && svg.includes('il-reg') && svg.includes('8 N'));
});

test('paso «vive»: se cumple igual que una simulación, con su predicción', () => {
  assert.equal(typeof XPD.vive, 'function');
  const L = EXPLORA['icf-cn-movimiento-2'].pasos.filter(p => p.tipo === 'vive');
  assert.equal(L.length, 2, 'los dos pasos de fuerzas de la lección ahora corren');
  for (const p of L) {
    assert.equal(p.mundo, 'empuje');
    assert.ok(p.texto.startsWith('**Tu turno.**') && p.idea && p.alto > 150);
    assert.equal(XP.vive.ok(XP.vive.ini(p), p), false, 'no nace resuelto');
    assert.equal(XP.vive.ok(XP.vive.sol(p), p), true, 'su solución cumple');
    assert.ok(XP.vive.lee(XP.vive.ini(p), p).includes('m/s'));
    assert.ok(p.mueve.length >= 1 && p.mueve.every(k => IL.mundos.empuje.mandos[k]));
  }
  const pre = L.find(p => p.predice);
  assert.ok(pre && /elige/.test(XP.vive.dice(XP.vive.ini(pre), pre)), 'primero se predice');
});

test('estilos: las rampas de color salen de la gama y existen en los dos temas', () => {
  const css = lee('css/explora.css');
  assert.match(css, /\.il\s*\{[^}]*--il-a1:/);
  assert.match(css, /:root\[data-theme="light"\] \.il\s*\{[^}]*--il-a1:/);
  assert.match(css, /prefers-reduced-motion[^{]*\{[^}]*\.il-pista/);
  assert.match(css, /\.il-asa[^{]*\{[^}]*touch-action:\s*none/);
});
