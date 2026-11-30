// Preicfes · Inglés · mundo base «El Verbo Paso a Paso» (spec 2026-11-30-preicfes-en-verbos): un verbo que cambia al mover la
// perilla, una semana para elegir la palabra de frecuencia y una línea del tiempo donde se pone la oración. Ninguna dice la
// respuesta mientras se responde. Va después de hoja-kit.js, conteo-escena.js y proposiciones-escena.js.
//   pon-verbo     params { filas: [{ antes, topes, va, despues }], mira, doc }   (HOJA.regla)
//   frecuencia    params { dias: [7 marcas 0/1], meta, quien }       v { a }  never · sometimes · usually · always
//   linea-tiempo  params { frase, meta }                              v { p }  in the past · usually · right now
(() => {
  const { completo, regla } = HOJA;
  regla('pon-verbo', { tras: p => completo(p.docs || p.doc) });

  // ------------------------------------------------------------------------------------------------------ la frecuencia
  const ADV = ['never', 'sometimes', 'usually', 'always'];
  const DIAS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  XG.figura('frecuencia', {
    ini: () => ({ a: -1 }), alto: () => 200, ms: 1000, pie: 'Mueve la perilla hasta la palabra de la semana.',
    manijas: () => [{ k: 'a', min: -1, max: 3, paso: 1, et: 'qué tan seguido', rot: v => (v.a < 0 ? '?' : String(v.a + 1)) }],
    ok: (v, p) => v.a === ADV.indexOf(p.meta), sol: p => ({ a: ADV.indexOf(p.meta) }), texto: p => `La palabra es «${p.meta}»`,
    dib(v, K, p, f) {
      let h = K.t(170, 20, p.quien, 's ta');
      DIAS.forEach((d, i) => { const x = 14 + i * 45; h += K.r(x, 32, 40, 50, p.dias[i] ? 'fa' : 'fc', 8) + K.t(x + 20, 50, d, 's tm') + (p.dias[i] ? K.t(x + 20, 72, '✓', 'b') : ''); });
      h += K.t(170, 112, v.a < 0 ? '?' : ADV[v.a], 'B');
      return h + (f >= 1 ? K.t(170, 134, v.a === ADV.indexOf(p.meta) ? 'esa es' : 'no es esa', `s ${v.a === ADV.indexOf(p.meta) ? 'to' : 'tg'}`) : '');
    },
    lee: v => (v.a < 0 ? '' : ADV[v.a]),
    aviso: (v, p) => (v.a > ADV.indexOf(p.meta) ? 'Esa palabra habla de más veces de las que muestra la semana.' : 'Esa palabra habla de menos veces de las que muestra la semana.'),
    bien: (v, p) => `Con esa semana va «${p.meta}».`,
  });

  // ------------------------------------------------------------------------------------------------------ la línea del tiempo
  const CUANDO = ['in the past', 'usually', 'right now'];
  const X = [62, 170, 278], CASA = [170, 62], sitio = i => (i < 0 ? CASA : [X[i], 112]);
  XG.figura('linea-tiempo', {
    ini: () => ({ p: -1 }), alto: () => 186, ms: 1000, pie: 'Arrastra la marca al momento de la oración.',
    manijas: () => [{ k: 'p', min: -1, max: 2, paso: 1, r: 14, en: v => sitio(v.p), de: (x, y) => { let best = -1, d = 1e9; [-1, 0, 1, 2].forEach(i => { const [a, b] = sitio(i), q = Math.hypot(a - x, b - y); if (q < d) { d = q; best = i; } }); return best; } }],
    ok: (v, p) => v.p === CUANDO.indexOf(p.meta), sol: p => ({ p: CUANDO.indexOf(p.meta) }), texto: p => `Va en «${p.meta}»`,
    dib(v, K, p, f) {
      let h = K.r(10, 8, 320, 28, 'fc', 8) + K.t(170, 27, p.frase, 's ta') + K.l(30, 112, 310, 112, 'lm');
      X.forEach((x, i) => { h += K.c(x, 112, 7, 'fa') + K.t(x, 146, CUANDO[i], 's'); });
      const [a, b] = sitio(v.p); h += K.c(a, b, 12, 'fg');
      return h + (f >= 1 ? K.t(170, 174, v.p === CUANDO.indexOf(p.meta) ? 'ahí es' : 'ahí no es', `s ${v.p === CUANDO.indexOf(p.meta) ? 'to' : 'tg'}`) : '');
    },
    lee: v => (v.p < 0 ? '' : CUANDO[v.p]),
    aviso: () => 'Mira la forma del verbo y las palabras de tiempo de la oración.',
    bien: (v, p) => `La oración habla de «${p.meta}».`,
  });
})();
