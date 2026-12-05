// Ciencias del Preicfes, mundo particulas: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  const r2 = x => Math.round(x * 100) / 100;
  const fmt = x => String(r2(x));
  // Columna con escala (contador, balanza o termómetro). o = { x, w, y0 (abajo), h, min, max, marca, et, uni, cls }.
  const Yv = (o, x) => o.y0 - (x - o.min) / (o.max - o.min) * o.h;
  const columna = (K, o, val) => {
    const w = o.w || 56, top = o.y0 - o.h, yv = Yv(o, val);
    let s = val > o.min ? K.r(o.x + 2, yv, w - 4, o.y0 - yv - 2, o.cls || 'fa', 3) : '';
    s += K.pl([[o.x, top - 6], [o.x, o.y0], [o.x + w, o.y0], [o.x + w, top - 6]], 'gr');
    for (let k = o.min; k <= o.max + 1e-9; k += o.marca) {
      const y = Yv(o, k), big = Math.abs((k - o.min) / o.et - Math.round((k - o.min) / o.et)) < 1e-9;
      s += K.l(o.x + w, y, o.x + w + (big ? 10 : 5), y, 'lm') + (big ? K.t(o.x + w + 14, y + 4, fmt(k), 's tm', 'start') : '');
    }
    return s + (o.uni ? K.t(o.x + w + 14, top - 12, o.uni, 's tm', 'start') : '');
  };
  const sube = (k, o) => ({ k, min: o.min, max: o.max, paso: o.paso, cara: 'v', en: v => [o.x + (o.w || 56) / 2, Yv(o, v[k])], de: (x, y) => o.min + (o.y0 - y) / o.h * (o.max - o.min) });
  // Átomo: bolita con su símbolo.
  const at = (K, x, y, el, r = 11) => K.c(x, y, r, el === 'H' ? 'fc' : el === 'O' ? 'ff' : el === 'S' ? 'fa' : 'fg') + K.t(x, y + 4, el, 's');

  // ───────────────────────────────── particulas-1: conecta medir-4 (directa) y prepara reacciones-1 (contar a cada lado)
  const CON = { x: 210, w: 40, y0: 180, h: 150, min: 0, max: 24, marca: 1, et: 6, paso: 1, uni: 'átomos', cls: 'fg' };
  const agua = (v, K) => at(K, 90, 96, 'O', 15) + at(K, 66, 116, 'H') + at(K, 114, 116, 'H') + K.t(90, 150, 'una molécula H₂O', 's tm')
    + K.t(160, 106, '× 6', 'ta') + columna(K, CON, v.a);
  const CH = { x: 240, w: 36, y0: 180, h: 140, min: 0, max: 8, marca: 1, et: 2, paso: 1, uni: 'H', cls: 'fa' };
  const reaccion = (v, K) => {
    let s = K.t(112, 26, '2 H₂ + O₂ → 2 H₂O', 'ta');
    s += at(K, 40, 70, 'H', 9) + at(K, 58, 70, 'H', 9) + at(K, 40, 100, 'H', 9) + at(K, 58, 100, 'H', 9) + at(K, 100, 86, 'O', 10) + at(K, 120, 86, 'O', 10);
    s += K.ar(140, 86, 170, 86, 'lm') + K.r(180, 54, 44, 70, 'fz', 8) + K.t(202, 94, '?', 'b tm');
    return s + K.t(112, 150, 'izquierda', 's tm') + K.t(202, 150, 'derecha', 's tm') + columna(K, CH, v.h);
  };
  xpCambia('icf-cn-particulas-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes de la relación directa: una molécula de agua, **H₂O**, tiene **3 átomos**. Arrastra el contador hasta los átomos que hay en **6 moléculas**.', {
      dib: agua, v: { a: 0 }, metas: { a: 18 }, alto: 204,
      manijas: [sube('a', CON)],
      lee: v => `$${v.a} \\div 6 = ${r2(v.a / 6)} \\text{ por molécula}$`, dice: () => 'Cada molécula aporta los mismos átomos: seis veces lo de una.',
    }, 'Cada molécula aporta lo mismo: $6 \\cdot 3 = 18$ átomos, 12 de hidrógeno y 6 de oxígeno. Doble de moléculas, doble de átomos.'), conecta: 'icf-cn-medir-4' },
    '$': { ...xpHaz('dibujo', 'En **2 H₂ + O₂ → 2 H₂O** ningún átomo se crea ni se pierde. Arrastra el contador hasta los **H** de la derecha. En Reacciones y conservación contarás así cada lado.', {
      dib: reaccion, v: { h: 0 }, metas: { h: 4 }, alto: 204,
      manijas: [sube('h', CH)],
      lee: v => `$${v.h} \\div 2 = ${r2(v.h / 2)} \\text{ H por molécula de agua}$`, dice: () => 'El 2 de adelante cuenta moléculas; el 2 pequeño, los H de cada una.',
    }, '$2 \\cdot 2 = 4$ H a la derecha, y a la izquierda también hay 4 en 2 H₂: los átomos se reacomodan, pero ninguno se pierde.'), prepara: 'icf-cn-reacciones-1' },
  });

  // ───────────────────────────────── particulas-2: conecta particulas-1 (leer fórmulas) y prepara materia-2 (las partes de una mezcla)
  const OX = { x: 230, w: 40, y0: 180, h: 150, min: 0, max: 12, marca: 1, et: 3, paso: 1, uni: 'O', cls: 'ff' };
  const sulfurico = (v, K) => {
    let s = K.t(110, 26, '2 H₂SO₄', 'ta');
    [[58, 0], [162, 1]].forEach(([x]) => { s += at(K, x, 96, 'S', 12) + at(K, x - 22, 80, 'O', 9) + at(K, x + 22, 80, 'O', 9) + at(K, x - 22, 112, 'O', 9) + at(K, x + 22, 112, 'O', 9) + at(K, x - 34, 134, 'H', 7) + at(K, x + 34, 134, 'H', 7); });
    return s + K.t(110, 170, 'dos moléculas', 's tm') + columna(K, OX, v.o);
  };
  const MZ = { x: 220, w: 44, y0: 180, h: 150, min: 0, max: 30, marca: 1, et: 5, paso: 1, uni: 'g de arena', cls: 'fa' };
  const mezcla = (v, K) => K.r(30, 40, 110, 50, 'fz', 10) + K.t(85, 62, 'arena + sal', 's') + K.t(85, 80, '30 g', 's tg')
    + K.ar(85, 96, 60, 120, 'lm') + K.ar(85, 96, 150, 120, 'lm') + K.r(24, 126, 72, 36, 'fc', 8) + K.t(60, 149, 'sal: 12 g', 's')
    + K.r(114, 126, 72, 36, 'fa', 8) + K.t(150, 149, 'arena: ?', 's') + columna(K, MZ, v.g);
  xpCambia('icf-cn-particulas-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes leer fórmulas: el número pequeño cuenta átomos y el de adelante, moléculas. Arrastra el contador hasta los átomos de **oxígeno** que hay en **2 H₂SO₄**.', {
      dib: sulfurico, v: { o: 0 }, metas: { o: 8 }, alto: 204,
      manijas: [sube('o', OX)],
      lee: v => `$${v.o} \\div 2 = ${r2(v.o / 2)} \\text{ O por molécula}$`, dice: () => 'Mira el número pequeño de la O y repítelo por cada molécula.',
    }, 'En H₂SO₄ hay 4 O; dos moléculas: $2 \\cdot 4 = 8$ O. Saber qué clases de átomo hay dice si algo es elemento o compuesto: este une tres.'), conecta: 'icf-cn-particulas-1' },
    '$': { ...xpHaz('dibujo', 'Una mezcla de **arena y sal** pesa **30 g**; al separarla salen **12 g** de sal. Arrastra la marca hasta la arena. En Mezclas y separación verás que cada parte sale sin cambiar.', {
      dib: mezcla, v: { g: 0 }, metas: { g: 18 }, alto: 204,
      manijas: [sube('g', MZ)],
      lee: v => `$12 + ${v.g} = ${12 + v.g} \\text{ g}$`, dice: () => 'Las dos partes juntas tienen que volver a dar la masa de la mezcla.',
    }, 'En una mezcla nada se transforma: $30 - 12 = 18$ g de arena. La masa de las partes suma la del todo.'), prepara: 'icf-cn-materia-2' },
  });

  // ───────────────────────────────── particulas-3: conecta medir-3 (leer una curva) y prepara energia-2 (el equilibrio)
  const G = { x0: 56, y0: 164, W: 250, H: 124, xm: 20, ym: 80 };
  const px = a => G.x0 + a / G.xm * G.W, py = b => G.y0 - b / G.ym * G.H;
  const TE = [[0, 80], [5, 60], [10, 48], [15, 40], [20, 35]];
  const te = (v, K) => {
    let s = '';
    for (let a = 0; a <= 20; a += 5) s += K.l(px(a), G.y0, px(a), G.y0 - G.H, 'ls') + K.t(px(a), G.y0 + 16, a, 's tm');
    for (let b = 0; b <= 80; b += 20) s += K.l(G.x0, py(b), G.x0 + G.W, py(b), 'ls') + K.t(G.x0 - 14, py(b) + 4, b, 's tm', 'end');
    s += K.l(G.x0, G.y0, G.x0 + G.W + 6, G.y0, 'lm') + K.l(G.x0, G.y0, G.x0, G.y0 - G.H - 6, 'lm');
    s += K.pl(TE.map(([a, b]) => [px(a), py(b)]), 'lf gr') + K.t(G.x0 + G.W, G.y0 + 34, 'minutos', 's ta', 'end') + K.t(12, 22, '°C del té', 's tg', 'start');
    return s + K.l(px(v.t), G.y0, px(v.t), G.y0 - G.H, 'la d');
  };
  const TER = { x: 214, w: 30, y0: 176, h: 146, min: 0, max: 100, marca: 5, et: 20, paso: 5, uni: '°C', cls: 'ff' };
  const mezclaT = (v, K) => K.r(30, 50, 56, 60, 'fa', 8) + K.t(58, 86, '20 °C', 's') + K.r(110, 50, 56, 60, 'ff', 8) + K.t(138, 86, '60 °C', 's')
    + K.t(98, 30, 'misma cantidad', 's tm') + K.ar(98, 118, 98, 140, 'lm') + K.r(60, 146, 76, 40, 'fz', 8) + K.t(98, 171, 'juntas: ?', 's')
    + columna(K, TER, v.T);
  xpCambia('icf-cn-particulas-3', {
    '^': { ...xpHaz('dibujo', 'Ya sabes leer una gráfica de dos ejes: esta muestra un té que se enfría. Arrastra la raya hasta el minuto en que el té llega a **40 °C**.', {
      dib: te, v: { t: 0 }, metas: { t: 15 }, alto: 204,
      manijas: [{ k: 't', min: 0, max: 20, paso: 1, cara: 'h', en: v => [px(v.t), 44], de: x => (x - G.x0) / G.W * G.xm }],
      lee: v => `minuto $${v.t}$`, dice: () => 'Entra por el 40 de la izquierda, ve hasta la curva y baja.',
    }, 'Se entra por los 40 °C, se va hasta la curva y se baja: minuto 15. Al enfriarse, las partículas del té se mueven cada vez más despacio.'), conecta: 'icf-cn-medir-3' },
    '$': { ...xpHaz('dibujo', 'Juntas **la misma cantidad** de agua a **20 °C** y a **60 °C**, sin perder calor. Arrastra el termómetro hasta donde quedan. En Calor y temperatura lo harás con cantidades distintas.', {
      dib: mezclaT, v: { T: 0 }, metas: { T: 40 }, alto: 204,
      manijas: [sube('T', TER)],
      lee: v => `$${v.T} - 20 = ${v.T - 20}$ y $60 - ${v.T} = ${60 - v.T}$`, dice: () => 'Lo que sube la fría tiene que ser lo que baja la caliente.',
    }, 'Lo que pierde la caliente lo gana la fría: con cantidades iguales quedan en la mitad, $(20 + 60) \\div 2 = 40$ °C.'), prepara: 'icf-cn-energia-2' },
  });
}
