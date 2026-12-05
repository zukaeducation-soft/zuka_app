// Ciencias del Preicfes, mundo energia: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, su mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], k = o.mueve[0], m = M.mandos[k], y = M.alto + 30, X = x => 34 + (x - m.min) / (m.max - m.min) * 272;
    return xpHaz('dibujo', texto, {
      alto: M.alto + 58, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v)) + K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
        for (let x = m.min; x <= m.max + 1e-9; x += m.paso) s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm');
        return s;
      },
      manijas: [{ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) }],
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };

  // ─────────────────────────────────────────────── energia-1: el dinamómetro (de Gravedad) y la mezcla (para Calor)
  // Un dinamómetro: el resorte se estira con el peso y la aguja baja por la escala en newtons. La sandía cuelga del gancho.
  const DY = n => 40 + n * 2.2;
  const dinamometro = (v, K) => {
    let s = K.l(150, 8, 190, 8, 'lm') + K.r(150, 16, 40, 162, 'fc', 8) + K.l(170, 8, 170, 16, 'lm');
    for (let n = 0; n <= 60; n += 10) s += K.l(190, DY(n), 200, DY(n), 'lm') + K.t(206, DY(n) + 4, `${n} N`, 's tm', 'start');
    const y = DY(v.n), vueltas = 7, paso = (y - 30) / vueltas;
    let res = [[170, 26]];
    for (let k = 0; k < vueltas; k++) res.push([k % 2 ? 160 : 180, 30 + paso * (k + 0.5)]);
    res.push([170, y]);
    s += K.pl(res, 'lm') + K.r(156, y - 2, 28, 4, 'fz', 2) + K.l(170, y + 2, 170, 182, 'lm');
    return s + K.c(170, 194, 13, 'fg') + K.t(150, 198, '4 kg', 's', 'end');
  };

  xpCambia('icf-cn-energia-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que en la Tierra cada kilo **pesa unos 10 N**. Cuelgas una sandía de **4 kg** del dinamómetro: baja la aguja hasta lo que marca.', {
      dib: dinamometro, v: { n: 0 }, metas: { n: 40 }, alto: 212,
      manijas: [{ k: 'n', min: 0, max: 60, paso: 5, cara: 'v', en: v => [170, DY(v.n)], de: (x, y) => (y - 40) / 2.2 }],
      lee: v => `$${v.n} \\div 4 = ${Math.round(v.n / 4 * 10) / 10}$ N por kilo`, dice: () => 'El resorte se estira con el peso, no con la masa sola.',
    }, 'Peso = $4 \\times 10 = 40$ N. Ese $m \\cdot g$ es la primera parte de la energía potencial: $m \\cdot g \\cdot h$.'), conecta: 'icf-cn-movimiento-3' },
    '$': { ...simDib('mezcla', 'Con roce la energía pasa a **calor**, que va de lo caliente a lo frío. Hay **2 vasos** a 80 °C: pon los fríos que dejan la mezcla en **60 °C**. Lo verás en Calor.',
      { v: { a: 2, b: 3 }, mueve: ['b'], hasta: c => Math.abs(c.T - 60) < 1e-9, sol: { b: 1 } },
      'Con 1 vaso frío: $\\dfrac{2 \\cdot 80 + 1 \\cdot 20}{3} = 60$ °C. La caliente cede el calor que gana la fría.'), prepara: 'icf-cn-energia-2' },
  });

  // ─────────────────────────────────────────────── energia-2: el hielo en la estufa (de Estados) y el gas (para Gases)
  xpCambia('icf-cn-energia-2', {
    '^': { ...simDib('calienta', 'Ya sabes que al **cambiar de estado** el termómetro se queda quieto. Avanza al **primer minuto** en que el agua ya hierve: la estufa nunca deja de dar calor.',
      { v: { t: 6 }, mueve: ['t'], hasta: (c, v) => c.estado === 'hierve' && v.t === 10, sol: { t: 10 } },
      'Desde el minuto 9 marca 100 °C aunque entra calor: esa energía separa partículas en vez de subir la temperatura.'), conecta: 'icf-cn-materia-1' },
    '$': { ...simDib('gas', 'Más temperatura, más **agitación**: los choques son más fuertes. Sin cambiar el cilindro, sube la **temperatura** hasta **3 atm** de presión. Lo usarás en Gases.',
      { v: { V: 4, T: 300 }, mueve: ['T'], hasta: c => Math.abs(c.P - 3) < 1e-9, sol: { T: 450 } },
      'A volumen fijo la presión va con la temperatura absoluta: de 300 K a 450 K es 1.5 veces, y $2 \\times 1.5 = 3$ atm.'), prepara: 'icf-cn-gases-1' },
  });
}
