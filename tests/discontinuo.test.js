// Textos discontinuos dibujados (spec 2026-11-30-discontinuos-dibujados): en el mundo «Textos Discontinuos» de Lectura Crítica la
// infografía, el cómic, la página mixta y el cartel se ven, no se cuentan en prosa. Cada pieza dibujada es un párrafo de la hoja:
// sus letreros son las oraciones que se subrayan y atan, y la luz enciende palabras o partes del dibujo.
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
const DIB = get(ctx, 'DIB'), HOJA = get(ctx, 'HOJA'), LEC = get(ctx, 'LEC'), EXPLORA = get(ctx, 'EXPLORA');
const U = get(ctx, 'COURSES').find(c => c.id === 'preicfes').units.find(u => u.world === 'icf-lc-discontinuo');
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];
const EJ = [...U.lessons.flatMap(l => todo(l).map(e => [l.id, e])), ...U.exam.items.map(it => [`examen ${it.lesson}`, it.ex]),
  ...get(ctx, 'GYM_RETOS').filter(r => /^gym-i-disco-/.test(r.id)).flatMap(r => r.steps.map(s => [r.id, s.ex]))];
const DOCS = new Map(EJ.filter(([, e]) => e.params.doc?.paras).map(([, e]) => [e.params.doc.id, e.params.doc]));
const IDS = ['icf-ducha', 'icf-robot', 'icf-mercado', 'icf-cartel', 'gym-icf-nevera', 'gym-icf-tira'];
const plano = s => String(s).replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const cuenta = (h, t) => h.split(t).length - 1;
const roto = h => /undefined|NaN|\[object|(?:width|height|r)="-/.test(h);

test('el kit está en la app, después de la hoja de lectura', () => {
  assert.ok(DIB, 'no hay kit DIB');
  assert.ok(html.indexOf('js/games/discontinuo-kit.js') > html.indexOf('js/games/hoja-kit.js'));
  assert.ok(require('./load').shell().includes("'js/games/discontinuo-kit.js'"));
});

test('los textos del mundo y de su gimnasio están dibujados: una pieza por párrafo y las palabras salen del dibujo', () => {
  assert.equal([...DOCS.keys()].sort().join(), [...IDS].sort().join());
  for (const d of DOCS.values()) {
    assert.ok(d.piezas, `${d.id}: sin piezas`);
    assert.equal(d.piezas.length, d.paras.length, d.id);
    assert.ok(d.paras.length >= 3 && d.paras.length <= 7, d.id);
    d.piezas.forEach((z, i) => {
      const id = `${d.id} ¶${i + 1}`;
      assert.ok(DIB.TIPOS[z.t], `${id}: tipo ${z.t}`);
      assert.ok(z.alt?.length > 20, `${id}: sin descripción para lector de pantalla`);
      assert.ok(Array.isArray(z.f) && z.f.length && z.f.every(f => f.trim().length > 1), `${id}: sin letreros`);
      for (const f of z.f) assert.ok(d.paras[i].includes(f), `${id}: «${f}» no está en el párrafo`);
      assert.ok(d.paras[i].length <= z.f.join('').length + 3 * z.f.length, `${id}: el párrafo trae más que lo que se ve`);
    });
  }
});

test('ningún párrafo describe el dibujo en prosa', () => {
  for (const d of DOCS.values()) for (const p of d.paras) {
    assert.doesNotMatch(p, /\b(RECUADRO|VIÑETA|FLECHA DESDE|TABLA|CARTEL|ETIQUETA|NOTA,|TÍTULO|PIE DEL|MAPA\.|GRÁFICA|CÓDIGO QR|ÚLTIMO PAPEL|CARTA DE UN|CARTA DE UNA|RESPUESTA DE|TITULAR:|CONCLUSIÓN DE)/, `${d.id}: ${p.slice(0, 60)}`);
    assert.doesNotMatch(p, /Dibujo de|Plano general|Primer plano|Globo (con|de|liso)|bordes (cuadrados|redondos)|fondo rojo|en letra (pequeña|gris|más grande)/i, `${d.id}: ${p.slice(0, 60)}`);
  }
});

test('cada pieza dibuja cada letrero una sola vez y trae su descripción', () => {
  for (const d of DOCS.values()) d.piezas.forEach((z, i) => {
    const id = `${d.id} ¶${i + 1} (${z.t})`;
    const marcada = DIB.pieza(z, k => `⟦${k}⟧`);
    z.f.forEach((_, k) => assert.equal(cuenta(marcada, `⟦${k}⟧`), 1, `${id}: letrero ${k}`));
    const h = DIB.pieza(z);
    assert.ok(!roto(h), `${id}: dibujo con huecos`);
    assert.match(h, new RegExp(`class="dib dib-${z.t}`), id);
    for (const f of z.f) assert.ok(plano(h).includes(f.replace(/\*\*/g, '')), `${id}: no se lee «${f}»`);
    assert.ok(h.includes('dib-alt') && plano(h).includes(z.alt), `${id}: sin descripción`);
    assert.ok(!DIB.pieza(z, null, { alt: false }).includes('dib-alt'), id);
  });
});

// Lo que los ejercicios preguntan se tiene que ver.
test('lo que se pregunta se ve en el dibujo', () => {
  const h = (doc, n) => DIB.pieza(DOCS.get(doc).piezas[n - 1]);
  const ducha = DOCS.get('icf-ducha').piezas.map(z => z.t);
  assert.equal(ducha.join(), 'casa,tabla,ducha,alerta,etiqueta,pie,qr');
  assert.match(h('icf-ducha', 1), /data-m="gotas"/);
  assert.match(h('icf-ducha', 5), /dib-lupa/);
  assert.match(h('icf-ducha', 6), /dib-gris/);
  assert.match(h('icf-ducha', 7), /dib-qr/);
  const r = DOCS.get('icf-robot').piezas;
  assert.ok(r.length === 7 && r.every(z => z.t === 'vineta'));
  assert.match(h('icf-robot', 2), /dib-g cuadrado/);
  assert.match(h('icf-robot', 3), /dib-mov/);
  assert.match(h('icf-robot', 4), /dib-vineta[^"]*\bbn\b/);
  assert.doesNotMatch(h('icf-robot', 4), /class="dib-g /, 'la viñeta 4 no lleva globos');
  assert.match(h('icf-robot', 5), /data-m="tazas"/);
  assert.match(h('icf-robot', 7), /dib-g redondo/);
  for (const m of ['taza', 'amasa']) assert.match(h('icf-robot', 7), new RegExp(`data-m="${m}"`));
  for (let n = 1; n <= 7; n++) assert.equal(/\bbn\b/.test(h('icf-robot', n).split('>')[0]), n === 4, `viñeta ${n}`);
  const barras = h('icf-mercado', 2);
  assert.equal(cuenta(barras, 'dib-barra mal'), 1); assert.equal(cuenta(barras, 'dib-barra bien'), 3);
  assert.match(h('icf-mercado', 5), /data-m="verde"/);
  assert.deepEqual(DOCS.get('icf-cartel').piezas.map(z => z.t).join(), 'cartel,tabla,carta,carta,linea,notita');
  assert.match(h('icf-cartel', 4), /dib-carta azul/);
  assert.match(h('gym-icf-tira', 2), /data-m="tapa"/);
});

test('lo que se enciende y las frases que se cambian caben en un letrero o son una parte dibujada', () => {
  let n = 0;
  for (const [id, e] of EJ) {
    const p = e.params, d = p.doc;
    if (!d?.piezas) continue;
    for (const [k, t] of p.luz || []) {
      n++;
      const z = d.piezas[k - 1];
      if (t.startsWith('#')) assert.ok(DIB.marcas(z).includes(t.slice(1)), `${id} ${e.game}: no hay marca ${t} en ¶${k}`);
      else assert.ok(z.f.some(f => f.includes(t)), `${id} ${e.game}: «${t}» no está en un letrero de ¶${k}`);
    }
    for (const [k, a, w, b] of p.frases || []) assert.ok(d.piezas[k - 1].f.some(f => f.includes(a + w + b)), `${id}: «${a}${w}${b}»`);
  }
  assert.ok(n >= 25, `${n} luces`);
});

test('la hoja dibuja las piezas: letreros como oraciones, luz encendida y trozos que se tocan', () => {
  for (const [id, e] of EJ) {
    const p = e.params, d = p.doc;
    if (!d?.piezas) continue;
    const nums = d.paras.map((_, i) => i + 1);
    nums.forEach(n => assert.equal(HOJA.oraciones(p, n).join('|'), d.piezas[n - 1].f.join('|'), id));
    const h = HOJA.hoja({ doc: d, luz: p.luz });
    assert.equal(cuenta(h, 'class="dib '), d.paras.length, id);
    assert.ok(!roto(h), id);
    assert.equal(cuenta(h, 'hj-luz'), (p.luz || []).length, `${id} ${e.game}: no se encienden todas`);
    const t = HOJA.hoja({ doc: d }, { trozo: (n, i, f) => `<u data-k="${n}.${i}">${f}</u>` });
    nums.forEach(n => d.piezas[n - 1].f.forEach((_, i) => assert.equal(cuenta(t, `data-k="${n}.${i}"`), 1, `${id}: trozo ${n}.${i}`)));
  }
});

test('la evaluación lee el texto dibujado', () => {
  const p = U.exam.items[0].ex.params, h = LEC.doc(p.doc);
  assert.equal(cuenta(h, 'class="dib '), p.doc.paras.length);
  assert.equal(cuenta(h, 'class="lec-pn"'), p.doc.paras.length);
  for (const z of p.doc.piezas) for (const f of z.f) assert.ok(plano(h).includes(f), f);
  assert.ok(!roto(h));
  // Un texto corriente se sigue escribiendo igual.
  assert.match(LEC.doc({ id: 'x', title: 'T', paras: ['Uno **dos**.'] }), /<p class="lec-p">.*Uno <b>dos<\/b>\.<\/p>/);
});

test('el banco de simulacros, que es solo texto, describe cada dibujo antes de sus letreros', () => {
  const b = JSON.parse(require('../tools/banco').banco()), d = DOCS.get('icf-cartel');
  const t = b.textos.find(t => t.title === d.title);
  assert.ok(t, 'falta el cartel en el banco');
  t.paras.forEach((p, i) => assert.ok(p.includes(d.piezas[i].alt) && p.includes(d.piezas[i].f[0]), p.slice(0, 60)));
});

const PASOS = ['icf-lc-discontinuo-1', 'icf-lc-discontinuo-2', 'icf-lc-discontinuo-3'].flatMap(id => EXPLORA[id].pasos.map((p, i) => [`${id} paso ${i}`, p])).filter(([, p]) => p.tipo === 'hoja' || p.escena === 'hoja');
const dentro = p => p.en || p;

test('explicación: lo que antes se describía ahora se dibuja', () => {
  const DESCRITO = /^(Viñeta \d:|Foto:|Dibujo|Globo|LETRA|Fondo rojo|letra pequeña|Cartela:|Plano general:|Primer plano:|Última viñeta|Recuadro:|Pie de foto|Tabla:|Un señor carga)/;
  const PIDE = /(Viñeta( \d)?:|Foto:|Caricatura:|Etiqueta:|Titular:|Tabla:|Infografía:|Gráfica:|Un jefe se dibuja|Un yogur dice)/;
  assert.ok(PASOS.length > 20, `${PASOS.length}`);
  let piezas = 0;
  for (const [id, paso] of PASOS) {
    const p = dentro(paso);
    p.paras.forEach((l, i) => { if (DESCRITO.test(l.join(' '))) assert.ok(p.piezas?.[i], `${id}: «${l.join(' ').slice(0, 50)}» sin dibujo`); });
    if (PIDE.test(paso.texto)) assert.ok(p.figura, `${id}: «${paso.texto.slice(0, 50)}» sin figura`);
    if (p.piezas) assert.equal(p.piezas.length, p.paras.length, id);
    const lista = [...(p.piezas || []).filter(Boolean), ...[].concat(p.figura || [])];
    p.piezas?.forEach((z, i) => z && assert.equal(p.paras[i].length, 1, `${id}: la pieza entera es un solo trozo`));
    for (const z of lista) {
      piezas++;
      assert.ok(DIB.TIPOS[z.t], `${id}: tipo ${z.t}`);
      assert.ok(!roto(DIB.pieza(z, null, { alt: false })), `${id}: ${z.t} con huecos`);
      const m = DIB.pieza(z, k => `⟦${k}⟧`);
      (z.f || []).forEach((_, k) => assert.equal(cuenta(m, `⟦${k}⟧`), 1, `${id}: ${z.t} letrero ${k}`));
    }
    for (const z of [].concat(p.figura || [])) assert.ok(z.alt?.length > 20, `${id}: figura sin descripción`);
  }
  assert.ok(piezas >= 45, `${piezas} dibujos en la explicación`);
});

test('todas las escenas de las viñetas existen', () => {
  const usadas = [...[...DOCS.values()].flatMap(d => d.piezas), ...PASOS.flatMap(([, paso]) => { const p = dentro(paso); return [...(p.piezas || []).filter(Boolean), ...[].concat(p.figura || [])]; })];
  const anda = z => (z.partes ? z.partes.flatMap(anda) : [z]);
  const esc = usadas.flatMap(anda).filter(z => z.esc);
  assert.ok(esc.length >= 25);
  for (const z of esc) { assert.ok(DIB.ESCENAS[z.esc], z.esc); const s = DIB.ESCENAS[z.esc](); assert.ok(s.length > 150 && !roto(s), z.esc); }
});

// Lo que encontró la revisión independiente.
const CSS = () => read('css/discontinuo.css');
const ej = (juego, doc) => EJ.filter(([, e]) => e.game === juego && (!doc || e.params.doc?.id === doc)).map(([, e]) => e);

test('quién habla: la colita del globo apunta al que habla', () => {
  assert.equal(DOCS.get('icf-robot').piezas[6].g[0], 'redondo:centro', 'en la viñeta 7 habla el robot, que está en el centro');
  assert.equal(DOCS.get('icf-cartel').piezas[0].t, 'cartel');
  assert.match(DIB.pieza(DOCS.get('icf-cartel').piezas[0]), /dib-g liso centro/);
  assert.match(CSS(), /\.dib-g\.centro::after[^}]*left: calc\(50%/);
  const alcalde = PASOS.flatMap(([, p]) => dentro(p).piezas || []).find(z => z?.f?.[0] === '¡Nuestras vías son un ejemplo!');
  assert.ok(alcalde.calvo && alcalde.c, 'el globo del alcalde lo dice el alcalde del dibujo');
  assert.notEqual(DIB.pieza({ t: 'voz', f: ['a'], cara: 'triste' }), DIB.pieza({ t: 'voz', f: ['a'] }), 'la cara triste se nota');
});

test('el globo del jefe monta sobre el de la mujer', () => {
  const r = CSS().match(/\.dib \.dib-g\.encima \{([^}]*)\}/)[1];
  assert.match(r, /margin: -\d+px 0 0 \d+px/); assert.match(r, /justify-self: stretch/);
});

test('quien pregunta por el dibujo lo puede abrir: ordenar la historia y atar recursos', () => {
  for (const [juego, doc] of [['pasos-del-proceso', 'icf-robot'], ['voz-de-la-fuente', 'icf-ducha']]) {
    const [e] = ej(juego, doc), h = HOJA.dibujo(e.params);
    assert.match(h, /<details class="hj-todo">/); assert.ok(h.includes('class="dib '), juego);
  }
  assert.equal(HOJA.dibujo({ doc: { id: 'x', title: 'T', paras: ['Uno.'] } }), '', 'los textos corrientes siguen igual');
  assert.equal(HOJA.dibujo({}), '');
  assert.match(read('js/games/lectura-escena.js'), /'voz-de-la-fuente'[\s\S]{0,400}HOJA\.dibujo\(p\)/);
  assert.match(read('js/games/lectura-tipos-escena.js'), /'pasos-del-proceso'[^\n]*HOJA\.dibujo\(p\)/);
});

test('los trozos se numeran por párrafo y letrero, no por el orden en que se dibujan', () => {
  const doc = DOCS.get('icf-mercado'), p = { doc, nums: [3, 5] };
  assert.equal(HOJA.indice(p, 3, 0), 0);
  assert.equal(HOJA.indice(p, 5, 2), doc.piezas[2].f.length + 2);
  assert.match(read('js/games/lectura-escena.js'), /data-t="\$\{HOJA\.indice\(p, n, i\)\}"/);
});

test('pistas y letreros dicen lo que se ve', () => {
  for (const [id, e] of EJ) assert.doesNotMatch([e.q, e.hint, e.explain, JSON.stringify(e.params.mira || '')].join(' '), /recuadro central/i, `${id} ${e.game}`);
  // «la letra grande del recuadro rojo» es de verdad la más grande
  const px = sel => +CSS().match(new RegExp(`${sel} \\{[^}]*?(\\d+(?:\\.\\d+)?)px`))[1];
  assert.ok(px('\\.dib-alerta \\.dib-grande') > px('\\.dib \\.dib-grito'));
  // el pie del afiche no lleva recuadro, como dice su descripción y se pregunta
  assert.doesNotMatch(CSS().split('}').find(r => /\.dib-tabla, \.dib-barras/.test(r)), /\.dib-pie\b/);
  assert.doesNotMatch(DOCS.get('icf-mercado').piezas[4].alt, /sobre las rojas|con carros y una nube gris/);
  // en la viñeta en blanco y negro lo que se enciende y lo que se toca conserva su color
  assert.match(CSS(), /\.dib-vineta\.bn \.dib-art, \.dib-vineta\.bn \.dib-cartela \{[^}]*grayscale\(1\)/);
  assert.doesNotMatch(CSS(), /\.dib-vineta\.bn \{[^}]*filter/);
  // los dos consumos que se comparan se escriben igual
  const filas = DOCS.get('gym-icf-nevera').piezas[1].f;
  assert.ok(filas.includes('Consumo al mes (kilovatios): 40') && filas.includes('Modelo anterior: 65'), filas.join());
});

test('las letras de los dibujos no bajan de 12 px', () => {
  assert.ok(html.indexOf('css/discontinuo.css') > html.indexOf('css/explora.css'));
  assert.ok(require('./load').shell().includes("'css/discontinuo.css'"));
  const css = read('css/discontinuo.css'), reglas = css.split('}').filter(r => /\.dib[\w-]*/.test(r));
  assert.ok(reglas.length > 30);
  for (const r of reglas) for (const m of r.matchAll(/font(?:-size)?:[^;]*?(\d+(?:\.\d+)?)px/g)) assert.ok(+m[1] >= 12, r.trim().slice(0, 80));
});
