// Explicaciones vivas (spec 2026-11-30-explicaciones-vivas): Matemáticas y Ciencias del Preicfes se dibujan y se mueven como los
// laboratorios. El motor cambia solo lo que cambió y ninguna explicación de esos mundos es solo texto.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const leer = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const html = leer('index.html');
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/courses/preicfes-temario.js', ...exp]);
const EXPLORA = get(ctx, 'EXPLORA'), T = get(ctx, 'PI_TEMARIO'), XPK = get(ctx, 'XPK'), VIVA = get(ctx, 'VIVA'), VV = get(ctx, 'VV'), XLAB = get(ctx, 'XLAB');
const MUNDOS = ['matematicas', 'ciencias'].flatMap(b => T[b]).map(w => w[0]).filter(w => EXPLORA[`${w}-1`]);
// Mundos ya convertidos (al final, todos).
const VIVOS = ['icf-cn-movimiento'];

test('el motor va con la app, después de las ilustraciones y antes de las explicaciones del Preicfes', () => {
  const i = html.indexOf('js/explora-viva.js');
  assert.ok(i > html.indexOf('js/explora-lab.js') && i < html.indexOf('js/explora-icf-ma-base.js'));
  assert.ok(leer('js/explora-escenas.js').split('VIVA.pinta(svg, h)').length === 4, 'dibujo, fichas y rejilla pintan con el motor');
});

test('solo en Matemáticas y Ciencias del Preicfes', () => {
  assert.ok(MUNDOS.length >= 30, String(MUNDOS.length));
  for (const w of MUNDOS) assert.ok(VIVA.aplica(`${w}-1`), w);
  for (const id of ['icf-lc-base-1', 'icf-sc-1-1', 'icf-en-1-1', 'pu-cm-1', 'alg-0a', undefined]) assert.ok(!VIVA.aplica(id), String(id));
});

test('empareja: conserva las piezas que siguen, en orden, y marca las nuevas', () => {
  const e = (a, b) => VIVA.empareja(a, b).join();
  assert.equal(e(['r', 'l', 't'], ['r', 'l', 't']), '0,1,2');
  assert.equal(e(['r', 't'], ['r', 'c', 't']), '0,-1,1');
  assert.equal(e(['r', 'c', 't'], ['r', 't']), '0,2');
  assert.equal(e([], ['r']), '-1');
  assert.equal(e(['t', 't'], ['t', 't', 't']), '0,1,-1');
  assert.equal(VIVA.esqueleto('12 m a los 3.5 s'), VIVA.esqueleto('40 m a los 20 s'));
  assert.notEqual(VIVA.esqueleto('quieto'), VIVA.esqueleto('acelera'));
});

test('sin trazo a mano ni fondo de foto en estas lecciones', () => {
  assert.match(leer('js/boceto.js'), /VIVA\.vivo\(svg\)/);
  const f = XLAB.foto('<circle/>', 180, 'lab');
  assert.ok(f.includes('class="xlab-fondo"') && f.includes('xlab-plano') && f.includes('xlab-suelo') && f.includes('class="xlab-borde"'));
  assert.ok(!XLAB.foto('', 180, 'agua').includes('xlab-suelo'));
  const css = leer('css/explora.css');
  for (const c of ['.xlab-fondo', '.xv-flota', '.xv-late', '.xv-fluye', '.xv-gira', '.xv-orbita', '.xv-vibra', '.xv-p']) assert.ok(css.includes(c), c);
  assert.match(css.slice(css.indexOf('/* ---- explicaciones vivas'), css.indexOf('/* ---- escena «conjunto»')), /prefers-reduced-motion/);
});

test('las piezas de VV dibujan sin huecos y las partículas no se salen de su caja', () => {
  const e = VV.ejes(40, 160, 260, 120, { xmax: 10, ymax: 50, xp: 2, yp: 10, xl: 's', yl: 'm' });
  assert.equal(e.px(5), 170); assert.equal(e.py(25), 100);
  const s = [VV.flecha(0, 0, 50, 0, 'la', { fluye: true }), e.h, VV.curva([[0, 0], [5, 5]]), VV.punto(10, 10), VV.num(20, 20, 7, 'N'), VV.barra(10, 10, 100, 14, 0.4, 'fg', 'a', '4'),
    VV.suelo(100), VV.carro(100, 100), VV.bloque(50, 50, 30, 20, '2'), VV.bola(5, 5, 9, 'fa', 'x'), VV.chip(100, 100, 'hola'), VV.tarjeta(10, 10, 120, 'T', ['a', 'b']),
    VV.nodo(50, 50, 18, 'A', 'fa', 'abajo'), VV.arista([20, 20], [120, 80]), VV.particulas(10, 10, 100, 60, 12), VV.onda(10, 50, 100, 8, 40, 0.2)].join('');
  assert.ok(!/NaN|undefined/.test(s));
  assert.equal(VV.flecha(1, 1, 2, 1), '');
  assert.equal(VV.curva([[0, 0]]), '');
  const p = VV.particulas(10, 20, 100, 60, 15, { r: 4, a: 40 });
  const cs = [...p.matchAll(/cx="([\d.]+)" cy="([\d.]+)"[^>]*--dx:(-?[\d.]+)px;--dy:(-?[\d.]+)px/g)];
  assert.equal(cs.length, 15);
  for (const [, x, y, dx, dy] of cs.map(m => m.map(Number))) {
    for (const X of [x, x + dx]) assert.ok(X >= 14 - 0.05 && X <= 106 + 0.05, `x ${X}`);
    for (const Y of [y, y + dy]) assert.ok(Y >= 24 - 0.05 && Y <= 76 + 0.05, `y ${Y}`);
  }
  assert.equal(p, VV.particulas(10, 20, 100, 60, 15, { r: 4, a: 40 }), 'no tiemblan al repintar');
});

const D = p => p.dib || p.en.dib;
const estados = p => { let v = { ...(p.en.v || {}) }; return p.momentos.map(m => (v = { ...v, ...(m.v || {}) })); };
for (const w of VIVOS) {
  test(`${w}: las explicaciones se ven en un dibujo que cambia (el examen sigue en su hoja)`, () => {
    const ids = Object.keys(EXPLORA).filter(id => id.replace(/-\d+$/, '') === w);
    assert.ok(ids.length >= 2, 'sin lecciones');
    for (const id of ids) {
      const L = EXPLORA[id];
      L.pasos.filter(p => p.tipo === 'muestra' && !/examen/i.test(L.caps[p.cap])).forEach(p => {
        assert.equal(p.escena, 'dibujo', `${id}: solo texto en «${p.texto}»`);
        const antes = D(p)({ ...p.en.v }, XPK), cuadros = estados(p).map(v => D(p)(v, XPK));
        for (const c of cuadros) {
          assert.ok(!/NaN|undefined|\[object/.test(c), `${id}: dibujo con huecos en «${p.texto}»`);
          for (const t of c.matchAll(/<text[^>]*>([^<]*)/g)) assert.ok(t[1].length <= 40, `${id}: párrafo dentro del dibujo: «${t[1]}»`);
        }
        const cambios = cuadros.filter((c, k) => c !== (k ? cuadros[k - 1] : antes)).length;
        assert.ok(cambios >= 2, `${id}: el dibujo casi no cambia (${cambios}) en «${p.texto}»`);
      });
    }
  });
}
