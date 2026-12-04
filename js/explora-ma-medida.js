// Preicfes · Matemáticas · mundo icf-ma-medida: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Tres puestas en escena: el jardín de Doña Rosa (perímetro y área), la pista y la plaza (círculos) y los tanques (volumen).
(() => {
  const N = x => Math.round(x * 100) / 100;
  const GR = Math.PI / 180;
  // Las manijas viejas eran reglas debajo del dibujo: ahora se toman sobre la figura misma.
  const mano = (cara, en, de) => viejo => ({ ...viejo, manijas: viejo.manijas.map(m => ({ ...m, cara, en, de })) });
  const angulo = (cx, cy) => (x, y) => { let g = Math.atan2(cy - y, x - cx) / GR; if (g < 0) g += 360; return g > 345 ? 360 : g; };
  const marco = (K, x, y, w, h, cls = 'lg gr') => K.pl([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], cls);
  const rejilla = (K, x, y, a, b, u) => { let s = ''; for (let i = 1; i < a; i++) s += K.l(x + i * u, y, x + i * u, y + b * u, 'ls'); for (let j = 1; j < b; j++) s += K.l(x, y + j * u, x + a * u, y + j * u, 'ls'); return s; };
  const isoX = (o, u, a) => o[0] + a * u * 0.866;

  // ======================================================================================= Perímetro y área: el jardín
  xpCambia('icf-ma-medida-1', {
    '^': xpHaz('dibujo', 'Como en las potencias: un cuadrado de n baldosas por lado tiene n · n baldosas. Agranda el patio hasta que tenga **81 baldosas**.', {
      conecta: 'icf-ma-potencias-1',
      dib: (v, K) => { const u = 14, x = 60, y = 200 - v.n * u; return K.r(x, y, v.n * u, v.n * u, 'su', 2) + rejilla(K, x, y, v.n, v.n, u) + marco(K, x, y, v.n * u, v.n * u) + K.t(x + v.n * u / 2, 218, `${v.n} por lado`, 's tg') + K.t(266, 60, `${v.n * v.n} baldosas`, 'ta'); },
      v: { n: 3 }, metas: { n: 9 }, alto: 232,
      manijas: [{ k: 'n', min: 1, max: 10, paso: 1, cara: 'xy', en: v => [60 + v.n * 14, 200 - v.n * 14], de: (x, y) => ((x - 60) + (200 - y)) / 28 }],
      lee: v => `$${v.n}^2 = ${v.n * v.n}$`, dice: () => 'Cuenta las baldosas de un lado y multiplica.', pista: 'Busca el número que multiplicado por sí mismo da las baldosas.',
    }, 'El área de un cuadrado es su lado al cuadrado: por eso se dice «metros cuadrados».'),
    'Una cancha mide 12 m por 7 m': xpHaz('dibujo', 'Una cancha tiene **30 m** de borde y **56 m²** de superficie. Arrastra su esquina hasta que cumpla las dos cosas.', {
      dib: (v, K) => { const u = 14, x = 40, y0 = 196, W = v.w * u, H = v.h * u; return K.l(x, y0, x + 12 * u + 6, y0, 'lm') + K.l(x, y0, x, y0 - 9 * u - 6, 'lm') + K.r(x, y0 - H, W, H, 'su', 2) + rejilla(K, x, y0 - H, v.w, v.h, u) + marco(K, x, y0 - H, W, H) + K.t(x + W / 2, y0 + 16, `${v.w} m`, 's tg') + K.t(x - 6, y0 - H / 2 + 4, `${v.h} m`, 's tg', 'end') + K.r(230, 20, 100, 44, 'fc', 6) + K.t(280, 37, `borde ${2 * (v.w + v.h)}`, 's tg') + K.t(280, 55, `superficie ${v.w * v.h}`, 's ta'); },
      v: { w: 3, h: 2 }, cumple: v => v.w + v.h === 15 && v.w * v.h === 56, sol: { w: 8, h: 7 }, alto: 226,
      manijas: [{ k: ['w', 'h'], min: [1, 1], max: [12, 9], paso: [1, 1], cara: 'xy', en: v => [40 + v.w * 14, 196 - v.h * 14], de: (x, y) => [(x - 40) / 14, (196 - y) / 14] }],
      lee: v => `$2(${v.w} + ${v.h}) = ${2 * (v.w + v.h)}$ y $${v.w} \\cdot ${v.h} = ${v.w * v.h}$`,
      dice: v => (2 * (v.w + v.h) === 30 ? 'El borde ya da; ahora mira la superficie.' : 'El borde suma los cuatro lados.'), pista: 'Con 30 de borde, largo más ancho dan la mitad. Entre esos pares, busca el que cubre 56.',
    }, 'El borde suma los cuatro lados; la superficie es largo por ancho. Con el mismo borde se puede cubrir más o menos.'),
    'La base mide 10. Mueve la altura': mano('v', v => [132, 160 - 18 * v.h], (x, y) => (160 - y) / 18),
    'Un rectángulo mide **6 por 5**': mano('v', v => [220, 119 - 9 * v.h], (x, y) => (119 - y) / 9),
    'Un trapecio tiene bases **17** y **5**': mano('h', v => [40 + 13 * v.w, 139], x => (x - 40) / 13),
    'Un rombo tiene una diagonal de **8**': mano('v', v => [170, 70 - 5 * v.d], (x, y) => (70 - y) / 5),
    'Un patio de **7 m por 5 m** se rodea': xpHaz('dibujo', 'Un patio tiene **7 m** de frente. Se rodea con **4 vueltas** de cinta y se gastan **96 m**. Arrastra el fondo hasta que la cuenta cierre.', {
      dib: (v, K) => { const u = 14, x = 50, y0 = 200, W = 7 * u, H = v.h * u; let s = K.r(x, y0 - H, W, H, 'su', 2); for (let k = 0; k < 4; k++) s += marco(K, x - 4 - 4 * k, y0 - H - 4 - 4 * k, W + 8 + 8 * k, H + 8 + 8 * k, k ? 'la' : 'lg gr'); return s + K.t(x + W / 2, y0 + 30, '7 m', 's tg') + K.t(x + W + 26, y0 - H / 2 + 4, `${v.h} m`, 's tg', 'start') + K.r(214, 24, 116, 44, 'fc', 6) + K.t(272, 41, `una vuelta ${2 * (7 + v.h)}`, 's tg') + K.t(272, 59, `cuatro: ${8 * (7 + v.h)}`, 's ta'); },
      v: { h: 2 }, metas: { h: 5 }, alto: 236,
      manijas: [{ k: 'h', min: 1, max: 10, paso: 1, cara: 'v', en: v => [99, 200 - v.h * 14], de: (x, y) => (200 - y) / 14 }],
      lee: v => `$4 \\cdot 2(7 + ${v.h}) = ${8 * (7 + v.h)}$`, dice: () => 'Primero una vuelta; luego, por cuatro.', pista: 'Reparte la cinta entre las vueltas: así sabes lo que mide una.',
    }, 'Para cercar con varias vueltas: el borde de una vuelta por el número de vueltas.'),
    'Un cuadrado de lado **5** se agranda a lado **20**': xpHaz('dibujo', 'Un cuadrado de lado **2** se agranda, con la misma forma, hasta cubrir **16 veces** su área. Arrastra la esquina.', {
      dib: (v, K) => { const u = 16, x = 40, y0 = 204, S = v.s * u; return K.r(x, y0 - S, S, S, 'fa', 2) + rejilla(K, x, y0 - S, v.s, v.s, u) + K.r(x, y0 - 2 * u, 2 * u, 2 * u, 'fg', 2) + K.t(x + S / 2, y0 + 16, `lado ${v.s}`, 's ta') + K.r(222, 24, 108, 44, 'fc', 6) + K.t(276, 41, `lado ×${N(v.s / 2)}`, 's tg') + K.t(276, 59, `área ×${N(v.s * v.s / 4)}`, 's ta'); },
      v: { s: 3 }, metas: { s: 8 }, alto: 226,
      manijas: [{ k: 's', min: 2, max: 10, paso: 1, cara: 'xy', en: v => [40 + v.s * 16, 204 - v.s * 16], de: (x, y) => ((x - 40) + (204 - y)) / 32 }],
      lee: v => `$${N(v.s / 2)} \\cdot ${N(v.s / 2)} = ${N(v.s * v.s / 4)}$`, dice: () => 'Mira cuántas veces cabe el cuadrado viejo.', pista: 'Si el lado se multiplica por un número, el área se multiplica por ese número dos veces.',
    }, 'Si el lado se multiplica por k, el área se multiplica por k · k: lado doble, área cuádruple.'),
    '$': xpHaz('dibujo', 'Esto sirve para Pitágoras: el cuadrado del lado largo cubre lo mismo que los otros dos juntos. Agranda el cuadrado grande hasta que cubra **9 + 16**.', {
      prepara: 'icf-ma-forma-2',
      dib: (v, K) => { const u = 13, S = v.s * u; return K.r(24, 200 - 3 * u, 3 * u, 3 * u, 'fg', 2) + rejilla(K, 24, 200 - 3 * u, 3, 3, u) + K.r(76, 200 - 4 * u, 4 * u, 4 * u, 'fG', 2) + rejilla(K, 76, 200 - 4 * u, 4, 4, u) + K.t(43, 216, '9', 's tg') + K.t(102, 216, '16', 's tg') + K.r(160, 200 - S, S, S, 'su', 2) + rejilla(K, 160, 200 - S, v.s, v.s, u) + marco(K, 160, 200 - S, S, S) + K.t(160 + S / 2, 216, `${v.s * v.s}`, 's ta'); },
      v: { s: 2 }, metas: { s: 5 }, alto: 226,
      manijas: [{ k: 's', min: 1, max: 8, paso: 1, cara: 'xy', en: v => [160 + v.s * 13, 200 - v.s * 13], de: (x, y) => ((x - 160) + (200 - y)) / 26 }],
      lee: v => `$${v.s}^2 = ${v.s * v.s}$`, dice: () => 'Suma las dos áreas pequeñas.', pista: 'Junta los cuadritos de los dos cuadrados y busca el lado que los cubre.',
    }, 'Las áreas de cuadrados se suman: así se prueba Pitágoras en la lección de triángulos.'),
  });
  EXPLORA['icf-ma-medida-1'].practica = {
    'Borde y superficie': ['huerta-doble'], 'Paso a paso: igualar dos áreas': ['estaca-camino'], 'Paso a paso: un marco que se acuesta': ['corral-rio'],
    'Paso a paso: la diagonal que falta': ['cometa-liston'], 'Más difícil: pasar unidades de área': ['baldosa-patio'],
    'Paso a paso: cercar y pagar': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };

  // ========================================================================== Figuras compuestas y círculos: la pista
  xpCambia('icf-ma-medida-2', {
    '^': xpHaz('dibujo', 'Del cuadrado al círculo: un círculo de **radio 4** cabe justo dentro de un cuadrado. Agranda el cuadrado hasta que lo encierre sin cortarlo.', {
      conecta: 'icf-ma-medida-1',
      dib: (v, K) => { const h = v.s * 5; return K.r(170 - h, 110 - h, 2 * h, 2 * h, 'su', 2) + marco(K, 170 - h, 110 - h, 2 * h, 2 * h) + K.c(170, 110, 40, 'fa') + K.l(170, 110, 210, 110, 'lf') + K.t(190, 104, '4', 's tf') + K.t(24, 30, `lado ${v.s}`, 's tg', 'start') + K.t(24, 48, `cuadrado ${v.s * v.s}`, 's tg', 'start'); },
      v: { s: 4 }, metas: { s: 8 }, alto: 226,
      manijas: [{ k: 's', min: 2, max: 12, paso: 1, cara: 'xy', en: v => [170 + v.s * 5, 110 + v.s * 5], de: (x, y) => ((x - 170) + (y - 110)) / 10 }],
      lee: v => `$${v.s}^2 = ${v.s * v.s}$ y $\\pi \\cdot 4^2 = 16\\pi \\approx 50.3$`, dice: () => 'El círculo toca los cuatro lados.', pista: 'De un lado al otro del círculo hay dos radios.',
    }, 'Un círculo de radio r cabe en un cuadrado de lado 2r y cubre algo más de sus tres cuartas partes.'),
    'Una rueda tiene **radio** 20 cm': xpHaz('dibujo', 'Una rueda avanza **10π cm** en una vuelta. Arrastra su radio hasta que el borde, desenrollado, mida eso.', {
      dib: (v, K) => { const L = 2 * v.r * 5.5 * Math.PI, m = 10 * 5.5 * Math.PI; return K.c(100, 96, v.r * 9, 'fc') + K.l(100, 96, 100 + v.r * 9, 96, 'lg gr') + K.c(100, 96, 3, 'fk') + K.t(100 + v.r * 4.5, 90, `r = ${v.r}`, 's tg') + K.l(30, 206, 30 + L, 206, 'la gr') + K.l(30 + m, 196, 30 + m, 216, 'lf d') + K.t(30 + m, 190, '10π', 's tf') + K.t(30, 228, `borde ${2 * v.r}π`, 's ta', 'start'); },
      v: { r: 2 }, metas: { r: 5 }, alto: 236,
      manijas: [{ k: 'r', min: 1, max: 8, paso: 1, cara: 'h', en: v => [100 + v.r * 9, 96], de: x => (x - 100) / 9 }],
      lee: v => `$2\\pi \\cdot ${v.r} = ${2 * v.r}\\pi$`, dice: () => 'Una vuelta desenrolla todo el borde.', pista: 'El borde es dos veces π por el radio.',
    }, 'Una vuelta de rueda avanza su borde: dos veces π por el radio, o π por el diámetro.'),
    'Un disco tiene **diámetro** 10': xpHaz('dibujo', 'Un arco de medio círculo mide **3π**. Estira el ancho de la media rueda, su diámetro, hasta que el arco mida eso.', {
      dib: (v, K) => { const R = v.d * 5.5; return K.sec(170, 176, R, 0, 180, 'fa') + K.arc(170, 176, R, 0, 180, 'lg gr') + K.l(170 - R, 176, 170 + R, 176, 'lf') + K.t(170, 196, `diámetro ${v.d}`, 's tf') + K.t(170, 30, `arco ${N(v.d / 2)}π`, 'ta'); },
      v: { d: 2 }, metas: { d: 6 }, alto: 214,
      manijas: [{ k: 'd', min: 2, max: 12, paso: 2, cara: 'h', en: v => [170 + v.d * 5.5, 176], de: x => (x - 170) / 5.5 }],
      lee: v => `$\\pi \\cdot ${N(v.d / 2)} = ${N(v.d / 2)}\\pi$`, dice: () => 'Media vuelta es la mitad del borde.', pista: 'Media vuelta mide π por el radio, y el radio es la mitad del diámetro.',
    }, 'El borde entero es π por el diámetro; medio círculo, la mitad de eso.'),
    'Un tapete redondo ocupa **144π**': mano('h', v => [170 + 5 * v.r, 82], x => (x - 170) / 5),
    'El círculo mide $36\\pi$. Abre el sector': mano('xy', v => [170 + 72 * Math.cos(v.a * GR), 92 - 72 * Math.sin(v.a * GR)], angulo(170, 92)),
    'En un círculo de **radio 10**, abre': mano('xy', v => [170 + 72 * Math.cos(v.a * GR), 92 - 72 * Math.sin(v.a * GR)], (x, y) => { let g = Math.atan2(92 - y, x - 170) / GR; if (g < -90) g += 360; return g; }),
    'Un disco de **radio 10** debe quedar como anillo': mano('h', v => [170 + 7.5 * v.r, 82], x => (x - 170) / 7.5),
    'A una placa de 9 por 6': xpHaz('dibujo', 'A una placa de **9 por 6** se le corta un cuadrado en una esquina y deben quedar **45** cuadros. Arrastra el corte.', {
      dib: (v, K) => { const u = 18, x = 60, y = 40, c = v.s * u; return K.r(x, y, 9 * u, 6 * u, 'fa', 2) + rejilla(K, x, y, 9, 6, u) + K.r(x + 9 * u - c, y, c, c, 'fop', 0) + K.r(x + 9 * u - c, y, c, c, 'fn d', 0) + K.t(x + 4.5 * u, y + 6 * u + 18, '9', 's tm') + K.t(x - 8, y + 3 * u + 4, '6', 's tm', 'end') + K.t(170, 196, `quedan ${54 - v.s * v.s}`, 'ta'); },
      v: { s: 1 }, metas: { s: 3 }, alto: 214,
      manijas: [{ k: 's', min: 1, max: 5, paso: 1, cara: 'xy', en: v => [222 - v.s * 18, 40 + v.s * 18], de: (x, y) => ((222 - x) + (y - 40)) / 36 }],
      lee: v => `$54 - ${v.s}^2 = ${54 - v.s * v.s}$`, dice: () => 'Lo que queda es la placa menos el corte.', pista: 'Mira cuánto hay que quitar y busca el cuadrado que mide eso.',
    }, 'Una figura con un mordisco es la figura completa menos lo que se quitó.'),
    'A una lámina de **12 por 10**': mano('xy', v => [170 + 6 * v.s, 76 + 6 * v.s], (x, y) => ((x - 170) + (y - 76)) / 12),
    'Un tapete redondo mide **4 m de diámetro**': xpHaz('dibujo', 'Un tapete redondo debe cubrir **9π m²**. Arrastra su borde: la medida que ves es el **diámetro**.', {
      dib: (v, K) => { const R = v.d * 6; return K.c(150, 108, R, 'fa') + K.l(150 - R, 108, 150 + R, 108, 'lf gr') + K.t(150, 100, `diámetro ${v.d}`, 's tf') + K.t(280, 40, `radio ${N(v.d / 2)}`, 's tg') + K.t(280, 60, `área ${N(v.d * v.d / 4)}π`, 's ta'); },
      v: { d: 2 }, metas: { d: 6 }, alto: 216,
      manijas: [{ k: 'd', min: 2, max: 14, paso: 2, cara: 'h', en: v => [150 + v.d * 6, 108], de: x => (x - 150) / 6 }],
      lee: v => `$\\pi \\cdot ${N(v.d / 2)}^2 = ${N(v.d * v.d / 4)}\\pi$`, dice: () => 'La fórmula del área usa el radio.', pista: 'Primero parte el diámetro en dos; esa mitad, al cuadrado, va con π.',
    }, 'El área pide el radio: si te dan el diámetro, pártelo en dos antes de elevar al cuadrado.'),
    'Un jardín redondo de radio 4 m lleva alrededor': xpHaz('dibujo', 'Un jardín redondo de **radio 4 m** lleva alrededor un camino que cubre **9π m²**. Arrastra el borde de afuera del camino.', {
      dib: (v, K) => K.c(170, 116, v.R * 10, 'fz') + K.c(170, 116, 40, 'su') + K.l(170, 116, 170 + v.R * 10, 116, 'lg d') + K.t(170 + v.R * 5 + 20, 110, `R = ${v.R}`, 's tg') + K.t(170, 120, 'jardín', 's tm') + K.t(20, 226, `camino ${v.R * v.R - 16}π`, 's ta', 'start'),
      v: { R: 8 }, metas: { R: 5 }, alto: 236,
      manijas: [{ k: 'R', min: 5, max: 10, paso: 1, cara: 'h', en: v => [170 + v.R * 10, 116], de: x => (x - 170) / 10 }],
      lee: v => `$\\pi \\cdot ${v.R}^2 - \\pi \\cdot 4^2 = ${v.R * v.R - 16}\\pi$`, dice: () => 'El camino es el círculo grande menos el jardín.', pista: 'Suma el camino y el jardín: eso cubre el círculo grande.',
    }, 'Un camino alrededor es un anillo: círculo de afuera menos círculo de adentro.'),
    '$': xpHaz('dibujo', 'En la siguiente lección se miden ángulos: un cuarto de vuelta es un ángulo recto, de **90°**. Abre el sector hasta que sea un cuarto del círculo.', {
      prepara: 'icf-ma-forma-1',
      dib: (v, K) => K.c(170, 112, 80, 'fc') + K.sec(170, 112, 80, 0, v.a, 'fa') + K.l(90, 112, 250, 112, 'ls') + K.l(170, 32, 170, 192, 'ls') + K.c(170, 112, 3, 'fk') + K.t(20, 30, `${v.a}°`, 'B ta', 'start') + K.t(20, 50, `${N(v.a / 3.6)} % de la vuelta`, 's tm', 'start'),
      v: { a: 210 }, metas: { a: 90 }, alto: 214,
      manijas: [{ k: 'a', min: 30, max: 330, paso: 30, cara: 'xy', en: v => [170 + 80 * Math.cos(v.a * GR), 112 - 80 * Math.sin(v.a * GR)], de: angulo(170, 112) }],
      lee: v => `$\\tfrac{${v.a}}{360}$ de vuelta`, dice: () => 'Las rayas parten el círculo en cuatro.', pista: 'Una vuelta entera son 360°: busca la cuarta parte.',
    }, 'Un ángulo es una parte de la vuelta: la vuelta entera son 360° y un cuarto son 90°.'),
  });
  EXPLORA['icf-ma-medida-2'].practica = {
    'El círculo': ['pista-escalonada'], 'Partes y anillos': ['cabra-cuerda'], 'Paso a paso: del arco al ángulo': ['aspersor-sector'],
    'Paso a paso: el hueco de un anillo': ['plaza-fuente'], 'Paso a paso: el borde de una figura mixta': ['marco-ventana'],
    'Paso a paso: rectángulo y medio círculo': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };

  // =========================================================================== Volumen y capacidad: tanques y cajas
  xpCambia('icf-ma-medida-3', {
    '^': xpHaz('dibujo', 'Del círculo al cilindro: la base de un tarro es un círculo. Si esa base mide **9π**, arrastra su borde hasta el radio que tiene.', {
      conecta: 'icf-ma-medida-2',
      dib: (v, K) => `<ellipse class="xf fa" cx="170" cy="150" rx="${v.r * 20}" ry="${v.r * 7}"/>` + K.l(170, 150, 170 + v.r * 20, 150, 'lg gr') + K.c(170, 150, 3, 'fk') + K.t(170 + v.r * 10, 144, `r = ${v.r}`, 's tg') + K.t(170, 40, `base ${v.r * v.r}π`, 'ta'),
      v: { r: 1 }, metas: { r: 3 }, alto: 214,
      manijas: [{ k: 'r', min: 1, max: 7, paso: 1, cara: 'h', en: v => [170 + v.r * 20, 150], de: x => (x - 170) / 20 }],
      lee: v => `$\\pi \\cdot ${v.r}^2 = ${v.r * v.r}\\pi$`, dice: () => 'Es el área de un círculo.', pista: 'El número que acompaña a π es el radio por sí mismo.',
    }, 'Un cilindro es una pila de círculos: su base es π r², como en la lección de círculos.'),
    'Calcula cada cubo': xpHaz('dibujo', 'Un cubo se arma con **64 cubitos**. Arrastra su esquina hasta que tenga la arista justa.', {
      dib: (v, K) => K.caja([150, 214], 14, v.a, v.a, v.a, 'fa') + K.t(286, 40, `${v.a * v.a * v.a} cubitos`, 'ta'),
      v: { a: 2 }, metas: { a: 4 }, alto: 226,
      manijas: [{ k: 'a', min: 1, max: 6, paso: 1, cara: 'h', en: v => [isoX([150, 214], 14, v.a), 214 - v.a * 14 * 0.4], de: x => (x - 150) / (14 * 0.866) }],
      lee: v => `$${v.a} \\cdot ${v.a} \\cdot ${v.a} = ${v.a ** 3}$`, dice: () => 'Largo, ancho y alto son iguales.', pista: 'Busca un número que, multiplicado tres veces por sí mismo, dé los cubitos.',
    }, 'Un cubo de arista a guarda a · a · a cubitos: a al cubo.'),
    'Un cartón de leche': xpHaz('dibujo', 'Un cartón tiene base de **10 cm por 10 cm** y debe guardar **2 litros**, que son 2 000 cm³. Sube su altura.', {
      dib: (v, K) => { const H = v.h * 4; return K.r(140, 210 - H, 60, H, 'fc', 2) + K.r(140, 210 - H, 60, H, 'ag2', 2) + K.p([[140, 210 - H], [170, 196 - H], [200, 210 - H]], 'fz') + K.t(170, 226, '10 por 10', 's tm') + K.t(210, 210 - H / 2, `${v.h} cm`, 's tg', 'start') + K.r(232, 24, 98, 44, 'fc', 6) + K.t(281, 41, `${100 * v.h} cm³`, 's ta') + K.t(281, 59, `${N(v.h / 10)} litros`, 's tg'); },
      v: { h: 5 }, metas: { h: 20 }, alto: 236,
      manijas: [{ k: 'h', min: 5, max: 40, paso: 5, cara: 'v', en: v => [170, 210 - v.h * 4], de: (x, y) => (210 - y) / 4 }],
      lee: v => `$100 \\cdot ${v.h} = ${100 * v.h}$ cm³`, dice: () => 'Cada centímetro de alto guarda una capa de cien.', pista: 'Un litro son mil centímetros cúbicos; reparte entre la base.',
    }, 'Un litro es un cubo de 10 cm de lado: mil centímetros cúbicos.'),
    'Cada capa es de 4 por 3. Apila': mano('v', v => [178.66, 142 - 20 * v.c], (x, y) => (142 - y) / 20),
    // Pregunta inversa: las capas ya están puestas; lo que falta es el fondo.
    'Una caja tiene fondo de **5 por 5**': xpHaz('dibujo', 'Una caja de **4 capas** debe llevar **120** cubitos y su fondo tiene **5** de frente. Arrastra el fondo hacia atrás hasta que quepan.', {
      dib: (v, K) => K.caja([200, 220], 10, 5, v.b, 4, 'fa') + K.t(24, 40, `${20 * v.b} cubitos`, 'ta', 'start') + K.t(24, 60, `fondo 5 por ${v.b}`, 's tg', 'start'),
      v: { b: 2 }, metas: { b: 6 }, alto: 232,
      manijas: [{ k: 'b', min: 1, max: 9, paso: 1, cara: 'h', en: v => XPK.iso([200, 220], 10, 0, v.b, 0), de: x => (200 - x) / (10 * 0.866) }],
      lee: v => `$5 \\cdot ${v.b} \\cdot 4 = ${20 * v.b}$`, dice: () => 'Cada fila del fondo, en las 4 capas, suma veinte.', pista: 'Reparte los cubitos entre las capas: eso es una capa. Luego mira cuántas filas de 5 tiene.',
    }, 'Si faltan el largo o el ancho, se reparte el volumen entre lo que sí se sabe: aquí, 120 entre 4 capas y entre 5.'),
    // Pregunta inversa: la altura está dada; se busca el radio (otro mando del mismo vaso).
    'Un vaso de **radio 4** debe tener': xpHaz('dibujo', 'Un vaso de **5 de alto** debe tener **80π** de volumen. Arrastra el borde de su base hasta el **radio** que necesita.', {
      dib: (v, K) => { const R = v.r * 13, yb = 176, H = 65, yt = yb - H, el = (y, cls) => `<ellipse class="xf ${cls}" cx="150" cy="${y}" rx="${R}" ry="${N(R * 0.3)}"/>`; return el(yb, 'fa') + K.r(150 - R, yt, 2 * R, H, 'fc', 0) + el(yt, 'fc') + K.l(150 - R, yt, 150 - R, yb, 'lm') + K.l(150 + R, yt, 150 + R, yb, 'lm') + K.l(150, yb, 150 + R, yb, 'lg gr') + K.t(150 + R / 2, yb + 20, `r = ${v.r}`, 's tg') + K.t(150 - R - 8, yt + H / 2 + 4, 'alto 5', 's tm', 'end') + K.r(240, 20, 90, 44, 'fc', 6) + K.t(285, 37, `base ${v.r * v.r}π`, 's tg') + K.t(285, 55, `vaso ${5 * v.r * v.r}π`, 's ta'); },
      v: { r: 1 }, metas: { r: 4 }, alto: 214,
      manijas: [{ k: 'r', min: 1, max: 6, paso: 1, cara: 'h', en: v => [150 + v.r * 13, 176], de: x => (x - 150) / 13 }],
      lee: v => `$\\pi \\cdot ${v.r}^2 \\cdot 5 = ${5 * v.r * v.r}\\pi$`, dice: () => 'Primero piensa cuánto debe medir la base.', pista: 'Reparte el volumen entre la altura: eso mide la base. Después busca el radio que al cuadrado da ese número.',
    }, 'Volumen entre altura da la base; y de la base, π r², sale el radio.'),
    'Vacía **un** cono lleno en un cilindro': mano('v', v => [235, 125 - 5 * v.n], (x, y) => (125 - y) / 5),
    'Una pirámide de base cuadrada de lado **5**': xpHaz('dibujo', 'Una pirámide de base cuadrada de lado **6** debe tener volumen **84**. Sube su punta.', {
      dib: (v, K) => { const H = v.h * 15; return K.r(128, 210 - H, 84, H, 'fn d', 0) + K.p([[128, 210], [212, 210], [170, 210 - H]], 'fa') + K.t(170, 226, 'lado 6', 's tm') + K.t(220, 214 - H / 2, `${v.h}`, 's tg', 'start') + K.r(238, 24, 92, 44, 'fc', 6) + K.t(284, 41, `caja ${36 * v.h}`, 's tm') + K.t(284, 59, `pirámide ${12 * v.h}`, 's ta'); },
      v: { h: 2 }, metas: { h: 7 }, alto: 236,
      manijas: [{ k: 'h', min: 1, max: 12, paso: 1, cara: 'v', en: v => [170, 210 - v.h * 15], de: (x, y) => (210 - y) / 15 }],
      lee: v => `$\\tfrac{36 \\cdot ${v.h}}{3} = ${12 * v.h}$`, dice: () => 'La pirámide es la tercera parte de su caja.', pista: 'La caja de la misma base y altura vale el triple de la pirámide.',
    }, 'Pirámide: área de la base por altura, entre tres.'),
    'Una caja mide **7** de largo, **2** de fondo': xpHaz('dibujo', 'Una caja mide **5** de largo y **4** de fondo, y para forrarla entera se usan **94** cuadros. Sube su altura.', {
      dib: (v, K) => K.caja([150, 220], 12, 5, 4, v.h, 'fa') + K.r(234, 24, 96, 44, 'fc', 6) + K.t(282, 41, 'tapas 40', 's tm') + K.t(282, 59, `piel ${40 + 18 * v.h}`, 's ta'),
      v: { h: 1 }, metas: { h: 3 }, alto: 232,
      manijas: [{ k: 'h', min: 1, max: 8, paso: 1, cara: 'v', en: v => [isoX([150, 220], 12, 5), 196 - v.h * 12], de: (x, y) => (196 - y) / 12 }],
      lee: v => `$2(20 + ${5 * v.h} + ${4 * v.h}) = ${40 + 18 * v.h}$`, dice: () => 'Dos tapas de 5 por 4 y cuatro costados.', pista: 'Las tapas no cambian; cada cuadro de altura agrega una franja alrededor.',
    }, 'Piel de una caja: dos tapas y cuatro costados, cara por cara.'),
    'Un tanque de vidrio de **40 por 20 por 30 cm**': xpHaz('dibujo', 'Un acuario tiene fondo de **50 por 30 cm**. Se le echan **30 litros**. Arrastra el nivel hasta donde llega el agua.', {
      dib: (v, K) => K.r(95, 210 - v.h * 4, 150, v.h * 4, 'ag2', 0) + K.pl([[95, 50], [95, 210], [245, 210], [245, 50]], 'gr') + K.t(170, 226, '50 por 30 cm', 's tm') + K.t(252, 214 - v.h * 4, `${v.h} cm`, 's tg', 'start') + K.t(20, 36, `${N(1.5 * v.h)} litros`, 'ta', 'start'),
      v: { h: 5 }, metas: { h: 20 }, alto: 236,
      manijas: [{ k: 'h', min: 5, max: 40, paso: 5, cara: 'v', en: v => [170, 210 - v.h * 4], de: (x, y) => (210 - y) / 4 }],
      lee: v => `$50 \\cdot 30 \\cdot ${v.h} = ${1500 * v.h}$ cm³`, dice: () => 'Cada centímetro de agua es una capa de 50 por 30.', pista: 'Pasa los litros a centímetros cúbicos y repártelos en el fondo.',
    }, 'Altura del agua: el volumen repartido en el fondo, con las unidades iguales.'),
    'A una caja de 2 por 3 por 5': xpHaz('dibujo', 'Una caja de **2 por 3 por 5** se agranda con la misma forma hasta guardar **8 veces** lo de antes. Arrastra la escala.', {
      dib: (v, K) => K.caja([150, 222], 8, 2 * v.k, 3 * v.k, 5 * v.k, 'fa', false) + K.t(20, 36, `medidas ×${N(v.k)}`, 's tg', 'start') + K.t(20, 56, `guarda ${N(30 * v.k ** 3)}`, 'ta', 'start'),
      v: { k: 1 }, metas: { k: 2 }, alto: 236,
      manijas: [{ k: 'k', min: 1, max: 3, paso: 0.5, cara: 'v', en: v => [isoX([150, 222], 8, 2 * v.k), 222 - 46.4 * v.k], de: (x, y) => (222 - y) / 46.4 }],
      lee: v => `$30 \\cdot ${N(v.k)}^3 = ${N(30 * v.k ** 3)}$`, dice: () => 'Antes guardaba 30.', pista: 'Las tres medidas crecen a la vez: el volumen se multiplica por la escala tres veces.',
    }, 'Si cada medida se multiplica por k, el volumen se multiplica por k · k · k.'),
    '$': xpHaz('dibujo', 'Después se arman sólidos con plantillas. Esta tiene un fondo de **4 por 3** y se dobla en caja abierta que debe guardar **24**. Sube las solapas.', {
      prepara: 'icf-ma-espacio-2',
      dib: (v, K) => { const u = 20, x = 130, y = 100, h = v.h * u; return K.r(x, y, 4 * u, 3 * u, 'fa', 0) + K.r(x, y - h, 4 * u, h, 'fg', 0) + K.r(x, y + 3 * u, 4 * u, h, 'fg', 0) + K.r(x - h, y, h, 3 * u, 'fg', 0) + K.r(x + 4 * u, y, h, 3 * u, 'fg', 0) + rejilla(K, x, y, 4, 3, u) + K.t(x + 2 * u, y + 1.5 * u + 5, 'fondo', 's tm') + K.t(20, 30, `alto ${v.h}`, 's tg', 'start') + K.t(20, 50, `guarda ${12 * v.h}`, 'ta', 'start'); },
      v: { h: 1 }, metas: { h: 2 }, alto: 226,
      manijas: [{ k: 'h', min: 1, max: 4, paso: 1, cara: 'v', en: v => [170, 100 - v.h * 20], de: (x, y) => (100 - y) / 20 }],
      lee: v => `$4 \\cdot 3 \\cdot ${v.h} = ${12 * v.h}$`, dice: () => 'Las solapas serán las paredes.', pista: 'La altura de la caja es lo que miden las solapas.',
    }, 'Una plantilla doblada es una caja: el fondo es la base y las solapas dan la altura.'),
  });
  EXPLORA['icf-ma-medida-3'].practica = {
    'Por capas': ['caja-esquinas'], 'Paso a paso: la altura de un cilindro': ['grifo-alarma'], 'Paso a paso: el agua de dos conos': ['conos-vaso'],
    'Paso a paso: las caras de una caja': ['forra-caja'], 'Más difícil: pasar unidades de volumen': ['piedra-pecera'],
    'Paso a paso: un acuario a medio llenar': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };
})();
