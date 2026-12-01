// Explicaciones vivas (spec 2026-11-30-explicaciones-vivas): matemáticas y ciencias se dibujan y se mueven como los
// laboratorios. El motor cambia solo lo que cambió y ninguna explicación de esos mundos es solo texto.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const leer = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const html = leer('index.html');
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces|explora-det-/.test(f));   // las ampliaciones se revisan en lecciones-detalladas
const ctx = loadScripts(['js/courses/preicfes-temario.js', ...exp]);
const EXPLORA = get(ctx, 'EXPLORA'), T = get(ctx, 'PI_TEMARIO'), XPK = get(ctx, 'XPK'), VIVA = get(ctx, 'VIVA'), VV = get(ctx, 'VV'), XLAB = get(ctx, 'XLAB');
const MUNDOS = ['matematicas', 'ciencias'].flatMap(b => T[b]).map(w => w[0]).filter(w => EXPLORA[`${w}-1`]);
const VIVOS = MUNDOS;   // todos los mundos de los dos componentes

test('el motor va con la app, después de las ilustraciones y antes de las explicaciones del Preicfes', () => {
  const i = html.indexOf('js/explora-viva.js');
  assert.ok(i > html.indexOf('js/explora-lab.js') && i < html.indexOf('js/explora-icf-ma-base.js'));
  assert.ok(leer('js/explora-escenas.js').split('VIVA.pinta(svg, h)').length === 4, 'dibujo, fichas y rejilla pintan con el motor');
});

test('el Preicfes entra por Matemáticas y Ciencias; la lectura de los dos cursos, no', () => {
  assert.ok(MUNDOS.length >= 30, String(MUNDOS.length));
  for (const w of MUNDOS) assert.ok(VIVA.aplica(`${w}-1`), w);
  for (const id of ['icf-lc-base-1', 'icf-sc-1-1', 'icf-en-1-1', 'pu-el-1', 'pu-tt-1', undefined]) assert.ok(!VIVA.aplica(id), String(id));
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
    VV.nodo(50, 50, 18, 'A', 'fa', 'abajo'), VV.arista([20, 20], [120, 80]), VV.particulas(10, 10, 100, 60, 12), VV.onda(10, 50, 100, 8, 40, 0.2),
    VV.persona(50, 50, 'Ana'), VV.persona(90, 50, '', 'fg', true)].join('');
  assert.ok(!/NaN|undefined/.test(s));
  const sitios = [[40, 100], [100, 100], [160, 100]];
  assert.equal(VV.camino(-1, [200, 20], sitios).join(), '200,20');
  assert.equal(VV.camino(-0.5, [200, 20], sitios).join(), '120,60');
  assert.equal(VV.camino(1.5, [200, 20], sitios).join(), '130,100');
  assert.equal(VV.camino(9, [200, 20], sitios).join(), '160,100');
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

// ------------------------------------------------------------------------------------------------ los demás cursos
// Ninguna explicación de estos cursos es solo texto o fichas. DIBUJADAS: las que lo eran y ahora son un dibujo (se les exige
// figura, dos cambios o más y rótulos cortos). BARRAS: dibujos hechos solo de rectángulos (barras, rejillas, áreas), revisados.
const CURSOS = {
  'Álgebra': { id: /^alg-/,
    DIBUJADAS: `alg-0b:4 alg-11b:4 alg-12c:0 alg-12c:4 alg-12e:0 alg-12f:0 alg-12f:2 alg-12f:4 alg-13c:4 alg-13b:4
      alg-21a:4 alg-21b:2 alg-21b:4 alg-22a:2 alg-22a:4 alg-22b:0 alg-22b:2 alg-22b:4
      alg-14b:2 alg-14c:4 alg-14d:0 alg-14d:4 alg-15:0 alg-15:2 alg-15:4
      alg-23a:2 alg-3:4 alg-24c:2 alg-24c:4 alg-24b:4 alg-23c:2 alg-1:2 alg-4:4
      alg-23b:0 alg-23b:2 alg-23b:4 alg-92:4 alg-93:4
      alg-25a:2 alg-25b:0 alg-25b:2 alg-25b:4 alg-101:2 alg-101:4 alg-102:2 alg-102:4 alg-72:4 alg-73:0 alg-73:2 alg-73:4`,
    BARRAS: `alg-11b:0 alg-11b:2 alg-12:2 alg-12:4 alg-12b:0 alg-12b:2 alg-13:0 alg-13:2 alg-13:4 alg-13b:0 alg-13b:2 alg-13c:2
      alg-13d:0 alg-13d:2 alg-13d:4 alg-14:0 alg-14b:0 alg-14b:4 alg-14c:0 alg-14d:2 alg-21a:0 alg-22a:0 alg-23a:0 alg-23a:4
      alg-24b:0 alg-24b:2 alg-3:0 alg-4a:2 alg-71:4 alg-72:2` },
  'Trigonometría': { id: /^trig-/,
    DIBUJADAS: `trig-42c:0 trig-43b:4 trig-45:4 trig-4:2 trig-47b:0 trig-47b:2 trig-47b:4 trig-48a:2 trig-48a:4 trig-48b:0 trig-48b:2
      trig-49:2 trig-49:4 trig-46b:2 trig-152:4 trig-153:0` },
  'Geometría Vectorial': { id: /^geo-/, DIBUJADAS: '', BARRAS: 'geo-4:7' },
  'Geometría Euclidiana': { id: /^euc-/, DIBUJADAS: 'euc-demostrar-1:4 euc-demostrar-2:4', BARRAS: 'euc-demostrar-2:0 euc-metricas-1:0' },
  // Las tablas de lógica, órdenes, conteo y dados («rejilla») se quedan: la tabla es el dibujo.
  'Razonamiento lógico': { id: /^pu-(cm|ge|or|pr|co|es|cd|gr|se|lo|op|ar|ec|cj|nu|pb)-/,
    DIBUJADAS: `pu-op-2:0 pu-op-2:2 pu-op-2:4 pu-ar-3:4 pu-nu-1:4 pu-nu-3:4 pu-cd-1:2 pu-co-3:2 pu-pb-1:0 pu-se-2:4
      pu-or-1:0 pu-or-1:2 pu-or-1:4 pu-or-2:0 pu-or-2:2 pu-co-1:4 pu-co-2:0 pu-co-2:2 pu-co-2:4 pu-co-2:6 pu-co-5:4 pu-cd-2:2
      pu-gr-2:2 pu-lo-5:0 pu-lo-5:4 pu-cj-1:0 pu-or-4:0 pu-or-4:2`,
    BARRAS: `pu-ar-2:4 pu-ar-3:0 pu-ar-4:2 pu-ar-4:4 pu-co-5:0 pu-ec-1:4 pu-ec-2:4 pu-ec-3:2 pu-es-3:0 pu-ge-5:0 pu-ge-6:4 pu-nu-2:2
      pu-pb-2:0 pu-pr-1:2 pu-pr-2:0 pu-pr-2:4 pu-pr-3:2 pu-pr-3:4 pu-pr-5:0 pu-pr-5:2 pu-pr-5:4` },
};
const lista = s => s.trim().split(/\s+/).filter(Boolean);
const figura = c => /<(line|path|circle|polygon|polyline|ellipse)\b/.test(c);
for (const [curso, C] of Object.entries(CURSOS)) {
  const ids = Object.keys(EXPLORA).filter(id => C.id.test(id));
  const mira = id => EXPLORA[id].pasos.map((p, i) => [p, i]).filter(([p]) => p.tipo === 'muestra' && !/examen/i.test(EXPLORA[id].caps[p.cap]));
  const cuadros = p => [D(p)({ ...p.en.v }, XPK), ...estados(p).map(v => D(p)(v, XPK))];

  test(`${curso}: va con el diseño de las explicaciones vivas`, () => {
    assert.ok(ids.length >= 20, String(ids.length));
    for (const id of ids) assert.ok(VIVA.aplica(id), id);
  });

  test(`${curso}: ninguna explicación es solo texto o fichas`, () => {
    const barras = lista(C.BARRAS || ''), mal = [];
    for (const id of ids) for (const [p, i] of mira(id)) {
      if (['fichas', 'hoja'].includes(p.escena)) { mal.push(`${id}:${i} es de ${p.escena}`); continue; }
      if (p.escena === 'dibujo' && !barras.includes(`${id}:${i}`) && !cuadros(p).some(figura)) mal.push(`${id}:${i} solo texto`);
    }
    assert.deepEqual(mal, []);
  });

  test(`${curso}: lo redibujado muestra la idea en un dibujo que cambia`, () => {
    const mal = [];
    for (const k of lista(C.DIBUJADAS)) {
      const [id, i] = k.split(':'), p = EXPLORA[id]?.pasos[+i];
      if (!p || p.tipo !== 'muestra' || p.escena !== 'dibujo') { mal.push(`${k} no es un dibujo`); continue; }
      const c = cuadros(p);
      if (c.some(x => /NaN|undefined|\[object/.test(x))) mal.push(`${k} con huecos`);
      if (!c.some(figura)) mal.push(`${k} sin figura`);
      const largo = c.flatMap(x => [...x.matchAll(/<text[^>]*>([^<]*)/g)].map(t => t[1])).find(t => t.length > 40);
      if (largo) mal.push(`${k} con un párrafo: «${largo}»`);
      const cambios = c.slice(1).filter((x, n) => x !== c[n]).length;
      if (cambios < 2) mal.push(`${k} casi no cambia (${cambios})`);
    }
    assert.deepEqual(mal, []);
  });
}
