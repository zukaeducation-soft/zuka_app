// Simulacros impresos del Preicfes (docs/kit-impreso/simulacros/FORMATO.md): cada prueba con 24 preguntas A–D bien formadas,
// la clave repartida, mundos del temario, textos que existen y nada copiado de los simulacros de la app.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const BASE = path.join(RAIZ, 'docs/kit-impreso/simulacros');
const PRUEBAS = ['matematicas', 'lectura', 'sociales', 'ciencias', 'ingles'];
const PREFIJO = { matematicas: 'icf-ma-', lectura: 'icf-lc-', sociales: 'icf-sc-', ciencias: 'icf-cn-', ingles: 'icf-en-' };
const temario = vm.runInNewContext(fs.readFileSync(path.join(RAIZ, 'js/courses/preicfes-temario.js'), 'utf8') + ';PI_TEMARIO', {});
const MUNDOS = new Set(Object.values(temario).flatMap((l) => l.map((x) => x[0])));
const app = ['1', '2', '3'].map((n) => fs.readFileSync(path.join(RAIZ, `js/simulacro-icf-${n}.js`), 'utf8')).join('\n');
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const appNorm = norm(app);

const carpetas = fs.existsSync(BASE) ? fs.readdirSync(BASE).filter((d) => /^impreso-\d+$/.test(d)) : [];

test('hay al menos un simulacro impreso con sus cinco pruebas', () => {
  assert.ok(carpetas.length >= 1);
  for (const c of carpetas) for (const k of PRUEBAS) assert.ok(fs.existsSync(path.join(BASE, c, `${k}.js`)), `${c}/${k}.js`);
});

for (const c of carpetas) {
  for (const k of PRUEBAS) {
    const f = path.join(BASE, c, `${k}.js`);
    if (!fs.existsSync(f)) continue;
    test(`${c} · ${k}: 24 preguntas bien formadas`, () => {
      const { textos, preguntas } = require(f);
      assert.strictEqual(preguntas.length, 24);
      const letras = [0, 0, 0, 0];
      preguntas.forEach((p, i) => {
        const id = `${k} ${i + 1}`;
        assert.ok(MUNDOS.has(p.m) && p.m.startsWith(PREFIJO[k]), `${id}: mundo ${p.m}`);
        assert.ok(typeof p.q === 'string' && p.q.length > 10, `${id}: enunciado`);
        assert.ok(!/\$|\\[a-z]+|<[a-z]/i.test(p.q + p.o.join(' ')), `${id}: sin TeX ni HTML`);
        assert.strictEqual(p.o.length, 4, `${id}: cuatro opciones`);
        assert.strictEqual(new Set(p.o.map((o) => o.trim().toLowerCase())).size, 4, `${id}: opciones distintas`);
        assert.ok(Number.isInteger(p.r) && p.r >= 0 && p.r < 4, `${id}: respuesta`);
        assert.ok(p.e && p.e.length > 15, `${id}: explicación`);
        if (p.d != null) assert.ok(textos[p.d], `${id}: texto ${p.d}`);
        letras[p.r]++;
      });
      assert.deepStrictEqual(letras.join(), '6,6,6,6', 'seis de cada letra');
      const seq = preguntas.map((p) => p.r).join('');
      assert.ok(!/(.)\1\1/.test(seq), `tres iguales seguidas: ${seq}`);
      // las preguntas de un mismo texto van seguidas
      const vistos = new Set();
      preguntas.forEach((p, i) => {
        if (p.d == null || (i && preguntas[i - 1].d === p.d)) return;
        assert.ok(!vistos.has(p.d), `${k}: el texto ${p.d} está partido`);
        vistos.add(p.d);
      });
    });
    test(`${c} · ${k}: no copia los simulacros de la app`, () => {
      const { textos, preguntas } = require(f);
      const frases = [...preguntas.map((p) => p.q), ...Object.values(textos).flatMap((t) => t.paras)];
      for (const s of frases) {
        const pal = norm(s).split(' ');
        for (let i = 0; i + 10 <= pal.length; i += 5) {
          const trozo = pal.slice(i, i + 10).join(' ');
          assert.ok(!appNorm.includes(trozo), `${k}: «${trozo}» ya está en la app`);
        }
      }
    });
  }
}
