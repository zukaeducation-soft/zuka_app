// Ciencias del Preicfes, mundo celula: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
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

  // ─────────────────────────────────────────────── celula-1: dos vasos de agua con sal (de Solubilidad)
  // Cada punto es 2 g de sal en 100 g de agua. El vaso B se llena con la regla de la derecha.
  const SY = g => 162 - g * 3;
  const sal = (K, x, g, sem) => {
    let s = '';
    for (let i = 0; i < Math.round(g / 2); i++) s += K.c(x + 12 + (i * 29 + sem) % 76, 92 + (i * 17 + sem * 3) % 64, 2.8, 'fk');
    return s;
  };
  const vasos = (v, K) => {
    let s = K.pl([[40, 40], [40, 166], [140, 166], [140, 40]]) + K.r(42, 84, 96, 80, 'fa sn', 0) + sal(K, 42, 10, 5) + K.t(90, 186, 'A: 10 g de sal', 's');
    s += K.pl([[170, 40], [170, 166], [270, 166], [270, 40]]) + K.r(172, 84, 96, 80, 'fa sn', 0) + sal(K, 172, v.g, 11) + K.t(220, 186, 'B', 's');
    s += K.t(90, 30, '100 g de agua', 's tm') + K.t(220, 30, '100 g de agua', 's tm') + K.l(296, SY(0), 296, SY(40), 'lm');
    for (let g = 0; g <= 40; g += 10) s += K.l(291, SY(g), 301, SY(g), 'lm') + K.t(306, SY(g) + 4, `${g} g`, 's tm', 'start');
    return s;
  };

  xpCambia('icf-cn-celula-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que más **soluto** en la misma agua es más **concentrado**. El vaso A tiene **10 g** de sal: echa en B la que lo deja **3 veces** más concentrado.', {
      dib: vasos, v: { g: 0 }, metas: { g: 30 }, alto: 194,
      manijas: [{ k: 'g', min: 0, max: 40, paso: 5, cara: 'v', en: v => [296, SY(v.g)], de: (x, y) => (162 - y) / 3 }],
      lee: v => `$${v.g} \\div 10 = ${Math.round(v.g / 10 * 10) / 10}$ veces la sal de A`, dice: () => 'Las dos tienen la misma agua: compara solo la sal.',
    }, 'Misma agua, triple de soluto: $3 \\times 10 = 30$ g. Así se compara el adentro y el afuera de una célula.'), conecta: 'icf-cn-materia-3' },
    '$': { ...simDib('celula-calor', 'Como la célula, el cuerpo cuida su interior: su **temperatura**. Hace **calor**: escoge la **respuesta** que lo devuelve a **37 °C**. Lo verás en Sistemas del cuerpo.',
      { v: { amb: 1, resp: 0 }, mueve: ['resp'], hasta: c => c.T === 37, sol: { resp: -1 } },
      'El calor sube medio grado y sudar lo baja medio grado: $37 + 0.5 - 0.5 = 37$ °C. Ir en contra del cambio es homeostasis.'), prepara: 'icf-cn-celula-2' },
  });

  // ─────────────────────────────────────────────── celula-2: el glóbulo rojo (de Célula y transporte) y el CO₂ (para Respiración)
  xpCambia('icf-cn-celula-2', {
    '^': { ...simDib('osmosis', 'Ya sabes que el agua va hacia donde hay **más sal**. Un glóbulo rojo tiene **5** de sal. Sube la **sal de afuera** hasta que la sangre quede **3 más salada**.',
      { v: { fuera: 5 }, mueve: ['fuera'], hasta: c => c.neto === -3, sol: { fuera: 8 } },
      'Afuera $5 + 3 = 8$ y adentro 5: el agua sale y el glóbulo se arruga. Por eso el riñón cuida que la sangre no se concentre.'), conecta: 'icf-cn-celula-1' },
    '$': { ...simDib('celula-co2', 'Al trotar, las células queman más glucosa y sueltan más **CO₂**. Ajusta las **respiraciones** para sacarlo todo. En Respiración celular verás de dónde sale.',
      { v: { es: 3, r: 12 }, mueve: ['r'], hasta: c => c.neto === 0, sol: { r: 36 } },
      'Producen 3 porciones y 12 respiraciones sacan 1: $3 \\times 12 = 36$ por minuto. El CO₂ sale de la respiración en las mitocondrias.'), prepara: 'icf-cn-organelos-2' },
  });

  // ─────────────────────────────────────────────── celula-3: la insulina (de Sistemas del cuerpo) y los cruces (para Genes)
  xpCambia('icf-cn-celula-3', {
    '^': { ...simDib('celula-glucosa', 'Ya sabes que la **insulina** avisa a las células que tomen glucosa. Van **3 horas** después de comer: pon un **páncreas** que no la produce y mira la glucosa.',
      { v: { c: 1, h: 3, p: 1 }, mueve: ['p'], hasta: c => c.G > 100, sol: { p: 0 } },
      'Sin insulina la glucosa sigue alta: 116 y no 93 mg/dL. La insulina es una proteína: si su receta en el ADN falla, no sale bien.'), conecta: 'icf-cn-celula-2' },
    '$': { ...simDib('punnett', 'Un **gen** es un tramo de ADN y cada quien trae **dos copias**. Con un progenitor **Aa**, mueve el **otro** hasta que la **mitad** de los hijos sea recesiva. Lo verás en Genes.',
      { v: { a: 1, b: 0 }, mueve: ['b'], hasta: c => c.dom === 2, sol: { b: 2 } },
      'Aa por aa da Aa, Aa, aa y aa: 2 de 4 con el rasgo recesivo. Cada hijo recibe una copia del gen de cada progenitor.'), prepara: 'icf-cn-herencia-1' },
  });
}
