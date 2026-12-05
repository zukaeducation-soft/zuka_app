// Ciencias del Preicfes, mundo ondas: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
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
  // ───────────────────────────────────────────── ondas-1: la rapidez de «Posición, velocidad y aceleración» (movimiento-1)
  // Una regla de 0 a 600 m: a la izquierda cae el rayo y el frente del trueno se arrastra.
  const X = d => 20 + d * 0.5;
  const regla = (v, K) => {
    const d = Math.round(v.d);
    let s = K.l(X(0), 120, X(600), 120, 'lm');
    for (let m = 0; m <= 600; m += 100) s += K.l(X(m), 114, X(m), 126, 'lm') + K.t(X(m), 144, m, 's tm');
    s += K.t(X(600), 162, 'metros', 's tm', 'end') + K.c(X(0), 84, 7, 'fG') + K.t(X(0) + 14, 70, 'rayo', 's tm', 'start');
    for (let r = 14; r <= Math.max(14, d * 0.5); r += 22) s += K.arc(X(0), 84, r, -15, 15, 'la');
    s += K.l(X(d), 52, X(d), 120, 'la gr') + K.t(X(d), 46, 'en 1 s', 's ta');
    return s + K.t(170, 186, 'el trueno recorre 1 020 m en 3 s', 's tm');
  };

  xpCambia('icf-cn-ondas-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que la **rapidez** es distancia entre tiempo. El trueno recorre **1 020 m** en **3 s**. Arrastra el frente del sonido hasta donde llega en **1 s**.', {
      dib: regla, v: { d: 0 }, metas: { d: 340 }, alto: 196,
      manijas: [{ k: 'd', min: 0, max: 600, paso: 20, cara: 'h', en: v => [X(v.d), 86], de: x => (x - 20) / 0.5 }],
      lee: v => `$${Math.round(v.d)} \\cdot 3 = ${Math.round(v.d) * 3}\\ \\text{m}$`,
      dice: () => 'Lo de un segundo, tres veces, tiene que dar lo de tres segundos.',
    }, 'Rapidez: $1020 \\div 3 = 340$ m/s. En una onda, esa rapidez es longitud de onda por frecuencia.'), conecta: 'icf-cn-movimiento-1' },
    '$': { ...simDib('rayo', 'En la lección que sigue: lo que rebota sale con el **mismo ángulo** con que llega, medido desde la **normal**. Haz que el rayo que rebota forme **50°** con la **superficie**.',
      { v: { i: 30, n: 1.5 }, mueve: ['i'], hasta: c => c.refl === 40, sol: { i: 40 } },
      'La normal es perpendicular a la superficie: $90 - 50 = 40°$ desde la normal, y llega con esos mismos 40°.'), prepara: 'icf-cn-ondas-2' },
  });

  // ondas-2: λ = 340 ÷ f (ondas-1) y la luz como onda electromagnética que nace de campos que cambian (electrico-2).
  xpCambia('icf-cn-ondas-2', {
    '^': { ...simDib('ondas-sonido', 'Ya sabes que en el aire la longitud de onda es **340 ÷ frecuencia**. Pon el parlante en la frecuencia cuya longitud de onda mide **0.5 m**.',
      { v: { f: 340, A: 2 }, mueve: ['f'], hasta: c => Math.abs(c.lam - 0.5) < 1e-9, sol: { f: 680 } },
      '$340 \\div 680 = 0.5$ m. En otro material cambia la rapidez y con ella λ; la frecuencia la pone la fuente.'), conecta: 'icf-cn-ondas-1' },
    '$': { ...simDib('electrico-induce', 'La luz es una onda **electromagnética**: nace de campos que cambian. Mueve el imán de fuerza **2** hasta que el brillo llegue a **6**: es la inducción de Cargas e imanes.',
      { v: { vel: 0, im: 2 }, mueve: ['vel'], hasta: c => c.luz === 6, sol: { vel: 3 } },
      'Rapidez por fuerza: $3 \\cdot 2 = 6$. Un campo magnético que cambia mueve cargas; cargas que vibran hacen luz.'), prepara: 'icf-cn-electrico-2' },
  });
}
