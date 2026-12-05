// Ciencias del Preicfes, mundo cts: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, cada mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], ks = o.mueve, Y = i => M.alto + 30 + i * 46;
    const via = ks.map((k, i) => { const m = M.mandos[k]; return { k, m, y: Y(i), X: x => 34 + (x - m.min) / (m.max - m.min) * 272 }; });
    return xpHaz('dibujo', texto, {
      alto: M.alto + 12 + 46 * ks.length, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v));
        for (const { k, m, y, X } of via) {
          s += K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
          const n = Math.round((m.max - m.min) / m.paso), cada = n > 12 ? Math.ceil(n / 10) : 1;
          for (let i = 0; i <= n; i++) {
            const x = m.min + i * m.paso;
            s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + (i % cada ? '' : K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm'));
          }
        }
        return s;
      },
      manijas: via.map(({ k, m, y, X }) => ({ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) })),
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };
  // cts-1: la selección natural (herencia-3) y la muestra al azar de «Decisiones con evidencia» (cts-3).
  xpCambia('icf-cn-cts-1', {
    '^': { ...simDib('herencia-poblacion', 'Ya sabes que el ambiente escoge qué variantes sobreviven. En pasto **verde** y con aves, avanza las **generaciones** hasta que queden **menos de 2** pardos.',
      { v: { f: 0, d: 1, g: 0 }, mueve: ['g'], hasta: c => c.par < 2, sol: { g: 2 } },
      'Sobre el verde las aves ven a los pardos: de 4 queda 1. Con un antibiótico, quedan las bacterias que lo resisten.'), conecta: 'icf-cn-herencia-3' },
    '$': { ...simDib('cts-muestra', 'Para saber si algo funciona se mira una **muestra** bien escogida. Preguntas a **30**: cambia **cómo se escogen** hasta que se parezca al pueblo. Va en Decisiones con evidencia.',
      { v: { n: 30, m: 0 }, mueve: ['m'], hasta: c => c.m === 1 && c.err <= 5, sol: { m: 1 } },
      'En la fila del gimnasio sale 80 %; al azar, 40 %, como el pueblo. Un ensayo reparte el remedio al azar.'), prepara: 'icf-cn-cts-3' },
  });

  // cts-2: el ciclo del carbono (ecosistemas-2) e ir juntos no es causar (cts-3).
  xpCambia('icf-cn-cts-2', {
    '^': { ...simDib('ecosistemas-carbono', 'Ya sabes que el carbono gira entre aire, seres vivos y suelo. Quemar carbón suma CO₂ al aire: lleva el **carbono** del aire al único **lugar** que lo saca de ahí.',
      { v: { l: 0 }, mueve: ['l'], hasta: (c, v) => Math.round(v.l) === 1, sol: { l: 1 } },
      'Solo la fotosíntesis saca CO₂ del aire: bosques y cultivos compensan parte de lo que sueltan los combustibles.'), conecta: 'icf-cn-ecosistemas-2' },
    '$': { ...simDib('cts-juntos', 'Dos datos que suben juntos parecen causa y efecto. Helados y quemaduras suben con el sol: **prohíbe** los helados y mira las **quemaduras**. Va en Decisiones con evidencia.',
      { v: { s: 8, p: 1 }, mueve: ['p'], hasta: (c, v) => Math.round(v.p) === 0, sol: { p: 0 } },
      'Las quemaduras siguen en $3 \\cdot 8 = 24$: el helado no las causaba. Las causa el sol, que mueve a los dos.'), prepara: 'icf-cn-cts-3' },
  });

  // cts-3: el riesgo «por cada 100» de Salud y tecnología (cts-1). Es la última lección de la ruta: no prepara nada.
  xpCambia('icf-cn-cts-3', {
    '^': { ...simDib('cts-riesgo', 'Ya sabes comparar riesgos **por cada 100**. El grupo B tiene **200** personas: sube sus **casos** hasta que su riesgo sea la **mitad** del de A.',
      { v: { n2: 200, c2: 0 }, mueve: ['c2'], hasta: c => Math.abs(c.r2 - c.r1 / 2) < 1e-9, sol: { c2: 24 } },
      'A: $12 \\div 50 \\cdot 100 = 24$; la mitad, 12 por cada 100: en 200 personas, 24 casos.'), conecta: 'icf-cn-cts-1' },
  });
}
