// Ciencias del Preicfes, mundo organelos: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Una regla horizontal con sus marcas; la manija es el valor que se arrastra sobre ella.
  const eje = (min, max, cada, y, x0 = 40, x1 = 300) => {
    const X = x => x0 + (x - min) / (max - min) * (x1 - x0);
    return {
      X,
      dib: (K, ud = '') => {
        let s = K.l(x0, y, x1, y, 'lm');
        for (let x = min; x <= max + 1e-9; x += cada) s += K.l(X(x), y - 5, X(x), y + 5, 'lm') + K.t(X(x), y + 25, simV(x), 's tm');
        return s + (ud ? K.t(x1, y + 40, ud, 's tm', 'end') : '');
      },
      asa: (k, paso) => ({ k, min, max, paso, cara: 'h', en: v => [X(v[k]), y], de: x => min + (x - x0) / (x1 - x0) * (max - min) }),
    };
  };
  // ───────────────────────────────────────────────────────────── organelos-2: respiración celular
  // La regla del seis al revés: 18 CO₂ y las glucosas que se arman con ellos. v.g glucosas.
  const G2 = eje(0, 6, 1, 170);
  const alReves = (v, K) => {
    const usa = 6 * v.g;
    let s = K.t(170, 16, '18 CO₂ que entraron a la hoja', 's tm');
    for (let i = 0; i < 18; i++) {
      const x = 46 + (i % 9) * 31, y = 36 + Math.floor(i / 9) * 26, cls = i < usa ? 'fo' : 'fc';
      s += K.c(x - 8, y, 4, 'ff') + K.c(x, y, 5, cls) + K.c(x + 8, y, 4, 'ff');
    }
    for (let k = 0; k < Math.min(v.g, 6); k++) {
      const cx = 46 + k * 50, cy = 112, r = 14;
      s += K.p([0, 1, 2, 3, 4, 5].map(j => [cx + r * Math.cos(Math.PI / 3 * j), cy + r * Math.sin(Math.PI / 3 * j)]), 'fg');
    }
    s += usa > 18 ? K.t(320, 140, `faltan ${usa - 18} CO₂`, 's tf', 'end') : K.t(320, 140, `sobran ${18 - usa} CO₂`, 's tm', 'end');
    return s + G2.dib(K, 'glucosas armadas');
  };

  xpCambia('icf-cn-organelos-2', {
    '^': { ...simHaz('celula-co2', 'Ya sabes que los pulmones sacan el **CO₂** que dejan las células. Trotando, sus células producen **3 porciones** por minuto: ajusta las **respiraciones** para que no se acumule.',
      { v: { es: 3, r: 12 }, mueve: ['r'], hasta: c => c.neto === 0, sol: { r: 36 } },
      'Cada 12 respiraciones por minuto sacan 1 porción: $3 \\times 12 = 36$. Ese CO₂ sale de la respiración celular, en las mitocondrias.'), conecta: 'icf-cn-celula-2' },
    '$': { ...xpHaz('dibujo', 'La fotosíntesis es la respiración **al revés**: con **6 CO₂** se arma **1 glucosa**. Una hoja tomó **18 CO₂**: arrastra cuántas glucosas arma. Así empieza la próxima lección.', {
      dib: alReves, v: { g: 1 }, metas: { g: 3 }, alto: 218, manijas: [G2.asa('g', 1)],
      lee: v => `$${v.g} \\times 6 = ${6 * v.g}$ CO₂`,
      dice: v => (6 * v.g > 18 ? 'No alcanzan los CO₂ para tantas glucosas.' : 'Cada glucosa se lleva seis CO₂; mira cuántos quedan sin usar.'),
    }, 'La regla del seis al revés: $18 \\div 6 = 3$ glucosas. Lo que la respiración suelta, la fotosíntesis lo vuelve a tomar.'), prepara: 'icf-cn-organelos-3' },
  });

  // ───────────────────────────────────────────────────────────── organelos-3: fotosíntesis
  // Cloroplastos en fila a lo ancho de una célula de hoja de 50 µm: cada uno mide 5 µm, 26 unidades del dibujo.
  const fila = (v, K) => {
    let s = K.r(40, 52, 260, 50, 'fc', 22) + K.t(170, 36, 'célula de hoja: 50 µm', 's ta') + K.l(40, 118, 300, 118, 'lm') + K.l(40, 112, 40, 124, 'lm') + K.l(300, 112, 300, 124, 'lm');
    for (let i = 0; i < v.n; i++) s += K.r(42 + i * 26, 64, 22, 26, 40 + (i + 1) * 26 > 300.5 ? 'ff' : 'fo', 11);
    return s + K.t(170, 150, 'cada cloroplasto: 5 µm', 's tg') + (40 + v.n * 26 > 300.5 ? K.t(170, 176, 'se salen de la célula', 's tf') : '');
  };

  xpCambia('icf-cn-organelos-3', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que para saber cuántos caben en fila se **divide**. Una célula de hoja mide **50 µm** y un cloroplasto **5 µm**: arrastra la fila hasta llenar el ancho.', {
      dib: fila, v: { n: 2 }, metas: { n: 10 }, alto: 190,
      manijas: [{ k: 'n', min: 1, max: 11, paso: 1, cara: 'h', en: v => [40 + v.n * 26, 77], de: x => (x - 40) / 26 }],
      lee: v => `$${v.n} \\times 5 = ${5 * v.n}$ µm`,
      dice: v => (5 * v.n > 50 ? 'Ya no caben: la fila es más ancha que la célula.' : 'Llena el ancho sin pasarte del borde.'),
    }, '$50 \\div 5 = 10$ cloroplastos en fila. Con tantos, cada célula de hoja es una fábrica de fotosíntesis.'), conecta: 'icf-cn-organelos-1' },
    '$': { ...simHaz('piramide', 'La glucosa de las plantas alimenta a todos, pero en cada paso solo pasa el **10 %**. Ajusta la energía de los productores para que a los **carnívoros** lleguen **50 kJ**.',
      { v: { E: 10000, n: 3 }, mueve: ['E'], hasta: c => c.niv[2] === 50, sol: { E: 5000 } },
      '$5\\,000 \\div 10 \\div 10 = 50$ kJ. En la lección de cadenas y pirámides verás a dónde se va el resto de cada paso.'), prepara: 'icf-cn-ecosistemas-1' },
  });

  // ───────────────────────────────────────────────────────────── organelos-4: alimento y enzimas
  xpCambia('icf-cn-organelos-4', {
    '^': { ...simHaz('celula-difusion', 'Ya sabes que las partículas pasan solas de donde hay muchas a donde hay pocas. Así cruzan los trozos de la digestión: avanza el **tiempo** hasta que al otro lado haya **6**.',
      { hasta: c => c.der === 6, sol: { t: 2 } },
      'Sin gastar energía, a los 2 minutos van $16 - 10 = 6$. Por eso la digestión corta todo en trozos: solo los pequeños cruzan.'), conecta: 'icf-cn-celula-1' },
    '$': { ...simHaz('ph', 'El jugo del estómago, donde trabaja la pepsina, es **100 000** veces más ácido que el agua pura. Busca su **pH**: así se mide lo ácido en la lección de ácidos y bases.',
      { v: { pH: 7 }, hasta: (c, v) => v.pH === 2, sol: { pH: 2 } },
      '$100\\,000 = 10^5$: cinco pasos por debajo de 7 dan pH 2. Cada paso del pH multiplica la acidez por 10.'), prepara: 'icf-cn-reacciones-3' },
  });
}
