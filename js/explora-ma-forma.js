// Preicfes · Matemáticas · mundo icf-ma-forma: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
//   forma-1 «El taller de Iván»: de la tajada de pizza (círculos) a girar una bandera (rotaciones); los ángulos se abren
//     tomando el rayo, el triángulo se cierra girando su lado y la tercera varilla se estira hasta que ya no cierra.
//   forma-2 (la muestra de Pitágoras): del área del cuadrado a la distancia en coordenadas.
//   forma-3 «La ciudad de las sombras»: de la escala de un plano a la homotecia; la foto, la copia y las paralelas, en la mano.
//   forma-4 «El farero»: de las sombras semejantes a la rueda que gira (periódicas); rampas y triángulos que se estiran.
(() => {
  const R = g => g * Math.PI / 180;
  const giro = (O, x, y) => Math.atan2(O[1] - y, x - O[0]) * 180 / Math.PI;
  const g360 = (O, x, y) => { const g = giro(O, x, y); return g < 0 ? g + 360 : g; };
  const corta = (x, a, b) => Math.max(a, Math.min(b, x));
  const N = x => String(Math.round(x * 10) / 10);
  const grueso = (K, P, Q, cls, w) => `<line class="xl ${cls}" x1="${K.n(P[0])}" y1="${K.n(P[1])}" x2="${K.n(Q[0])}" y2="${K.n(Q[1])}" style="stroke-width:${w}"/>`;

  // ── forma-1 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
  // La tajada de pizza: un sector de la vuelta que se abre tomando su borde.
  const PZ = [170, 108];
  const pizza = (v, K) => `<circle class="xf fo" cx="${PZ[0]}" cy="${PZ[1]}" r="74"/><circle class="xl lm" cx="${PZ[0]}" cy="${PZ[1]}" r="74"/>`
    + K.sec(PZ[0], PZ[1], 74, 0, v.g, 'fg') + K.l(PZ[0], PZ[1], PZ[0] + 74, PZ[1], 'la') + K.l(PZ[0], PZ[1], ...K.at(PZ[0], PZ[1], 74, v.g), 'la')
    + K.t(PZ[0], 212, `${v.g}° de 360°`, 'ta');
  // Un ángulo con un rayo fijo a la derecha y otro que se toma por la punta.
  const AV = [86, 176];
  const abre = (v, K) => K.l(AV[0], AV[1], 316, AV[1], 'la') + K.l(AV[0], AV[1], ...K.at(AV[0], AV[1], 130, v.g), 'la')
    + K.sec(AV[0], AV[1], 30, 0, v.g, 'fg') + K.t(...K.at(AV[0], AV[1], 50, v.g / 2), `${v.g}°`, 's tg') + K.c(AV[0], AV[1], 4, 'fk');
  const deAbre = (x, y) => { const g = giro(AV, x, y); return g < 0 ? (g < -90 ? 180 : 0) : g; };
  // Dos vecinos sobre una recta: se toma el rayo; el vecino de la izquierda es lo que falta.
  const VC = [170, 170];
  const vecinos = (v, K) => K.l(24, VC[1], 316, VC[1], 'la') + K.l(VC[0], VC[1], ...K.at(VC[0], VC[1], 120, v.g), 'la')
    + K.sec(VC[0], VC[1], 28, 0, v.g, 'fa') + K.sec(VC[0], VC[1], 40, v.g, 180, 'fg') + K.t(...K.at(VC[0], VC[1], 62, (v.g + 180) / 2), `${180 - v.g}°`, 's tg')
    + K.t(...K.at(VC[0], VC[1], 46, v.g / 2), `${v.g}°`, 's ta') + K.c(VC[0], VC[1], 4, 'fk');
  const deVec = (x, y) => { const g = giro(VC, x, y); return g < 0 ? (g < -90 ? 180 : 0) : g; };
  // Triángulo con 35° fijos en A: el lado de B gira y el tercer ángulo sale solo.
  const TA = [56, 196], TB = [256, 196];
  const tercero = v => { const ta = Math.tan(R(35)), tb = Math.tan(R(v.b)), x = TA[0] + (TB[0] - TA[0]) * tb / (ta + tb); return [x, TA[1] - (x - TA[0]) * ta]; };
  const tri35 = (v, K) => {
    const C = tercero(v);
    return K.l(14, TA[1], 326, TA[1], 'lm') + K.p([TA, TB, C], 'fa') + K.ang(TA, TB, C, 26, '35°', 'fg', 's tg') + K.ang(TB, TA, C, 26, `${v.b}°`, 'fg', 's tg')
      + K.ang(C, TA, TB, 16, '', 'ff') + K.t(C[0], C[1] - 10, `${145 - v.b}°`, 's to');
  };
  // Tres varillas: 8 desde A, 3 desde B y la tercera de base, que se estira por su punta.
  const VA = [34, 186], VU = 20;
  const varillas = (v, K) => {
    const B = [VA[0] + v.x * VU, VA[1]], a = 8, b = 3;
    let s = K.l(14, VA[1], 326, VA[1], 'lm') + grueso(K, VA, B, 'lf', 6);
    if (v.x > a - b && v.x < a + b) {
      const cx = (a * a - b * b + v.x * v.x) / (2 * v.x), h = Math.sqrt(Math.max(0, a * a - cx * cx)), C = [VA[0] + cx * VU, VA[1] - h * VU];
      s += K.p([VA, B, C], 'fa') + K.l(VA[0], VA[1], C[0], C[1], 'la') + K.l(B[0], B[1], C[0], C[1], 'lg') + K.c(C[0], C[1], 5, 'fG');
    } else {
      const corto = v.x <= a - b, P = K.at(VA[0], VA[1], a * VU, corto ? 70 : 2), Q = K.at(B[0], B[1], b * VU, corto ? 110 : 178);
      s += K.l(VA[0], VA[1], P[0], P[1], 'la') + K.l(B[0], B[1], Q[0], Q[1], 'lg') + K.t(170, 20, corto ? 'no se alcanzan' : 'quedan acostadas', 's tf');
    }
    return s + K.t(VA[0] + 30, VA[1] - 40, '8', 's ta') + K.t(B[0] - 4, VA[1] - 28, '3', 's tg') + K.t((VA[0] + B[0]) / 2, VA[1] + 20, v.x, 's tf');
  };
  // La bandera que gira sobre su clavo (con la de antes, quieta y punteada).
  const BD = [170, 136];
  const bandera = (v, K) => {
    const d = 90 - v.g, T = K.at(BD[0], BD[1], 90, d), tip = K.at(T[0], T[1], 50, d - 90 - 16), low = K.at(BD[0], BD[1], 62, d);
    return K.l(BD[0], BD[1], BD[0], BD[1] - 90, 'lm d') + K.p([[BD[0], BD[1] - 90], [BD[0] + 48, BD[1] - 76], [BD[0], BD[1] - 62]], 'fn')
      + grueso(K, BD, T, 'la', 4) + K.p([T, tip, low], 'fg') + K.sec(BD[0], BD[1], 26, d, 90, 'fa') + K.c(BD[0], BD[1], 5, 'fk') + K.t(BD[0], 236, `giró ${v.g}°`, 'ta');
  };

  xpCambia('icf-ma-forma-1', {
    '^': { ...xpHaz('dibujo', 'Una tajada de pizza es una parte de la **vuelta** entera. Iván abre una hasta **un cuarto de vuelta**: tómala por el borde.', {
      dib: pizza, v: { g: 30 }, metas: { g: 90 }, alto: 226,
      manijas: [{ k: 'g', min: 15, max: 345, paso: 15, cara: 'xy', en: v => XPK.at(PZ[0], PZ[1], 74, v.g), de: (x, y) => g360(PZ, x, y) }] },
    'Un cuarto de vuelta son 360 ÷ 4 = 90°: el ángulo recto, la esquina de un cuaderno.'), conecta: 'icf-ma-medida-2' },
    'Abre el ángulo hasta **135°**': viejo => ({ ...viejo, dib: abre, v: { g: 30 }, alto: 220,
      manijas: [{ k: 'g', min: 0, max: 180, paso: 15, cara: 'xy', en: v => XPK.at(AV[0], AV[1], 70, v.g), de: deAbre }] }),
    'Empecemos por la idea: dos ángulos vecinos': viejo => ({ ...viejo, texto: 'En el taller de Iván las tablas giran sobre un clavo. Empecemos por la idea: dos ángulos vecinos sobre una recta completan **180°**.' }),
    'Gira el rayo hasta que el vecino mida': viejo => ({ ...viejo, dib: vecinos, alto: 220,
      manijas: [{ k: 'g', min: 15, max: 165, paso: 15, cara: 'xy', en: v => XPK.at(VC[0], VC[1], 120, v.g), de: deVec }] }),
    'dos ángulos miden 35° y 85°': xpHaz('dibujo', 'Un triángulo tiene 35° en A. Gira el lado de la derecha hasta que el ángulo en B mida **85°** y mira cuánto le queda a la punta.', {
      dib: tri35, v: { b: 40 }, metas: { b: 85 }, alto: 220,
      manijas: [{ k: 'b', min: 20, max: 95, paso: 5, cara: 'xy', en: v => XPK.at(TB[0], TB[1], 64, 180 - v.b), de: (x, y) => 180 - giro(TB, x, y) }],
      lee: v => `$180^\\circ - 35^\\circ - ${v.b}^\\circ = ${145 - v.b}^\\circ$` },
    'A la punta le quedan 180 − 35 − 85 = 60°; su exterior vale 35 + 85 = 120°: la suma de los dos lejanos.'),
    'Tercera idea: un lado no puede': viejo => ({ ...viejo, texto: 'La sorpresa del taller: tres varillas no siempre cierran. Tercera idea: un lado no puede ser tan largo como **los otros dos juntos**.' }),
    'Dos lados miden 8 y 3': xpHaz('dibujo', 'Iván tiene varillas de 8 y 3. Estira la tercera hasta la **más larga** (entera) con la que el triángulo todavía cierra.', {
      dib: varillas, v: { x: 4 }, metas: { x: 10 }, alto: 214,
      manijas: [{ k: 'x', min: 1, max: 14, paso: 1, cara: 'h', en: v => [VA[0] + v.x * VU, VA[1]], de: x => (x - VA[0]) / VU }],
      lee: v => `tercera: $${v.x}$ frente a $8 + 3 = 11$` },
    'Debe ser menor que 8 + 3 = 11: la más larga es 10. Y la más corta, 6, porque debe pasar de 8 − 3 = 5.'),
    '$': { ...xpHaz('dibujo', 'Iván cierra el taller girando la bandera de la puerta. Lo que sigue es **rotar** figuras: gírala **un cuarto de vuelta** sobre su clavo.', {
      dib: bandera, v: { g: 0 }, metas: { g: 90 }, alto: 248,
      manijas: [{ k: 'g', min: 0, max: 180, paso: 15, cara: 'xy', en: v => XPK.at(BD[0], BD[1], 90, 90 - v.g), de: (x, y) => corta(90 - giro(BD, x, y), 0, 180) }] },
    'Girar un cuarto de vuelta es rotar 90°: la bandera no cambia de forma ni de tamaño, solo de dirección.'), prepara: 'icf-ma-espacio-1' },
  });

  // ── forma-2 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
  const CU = [96, 210], CQ = 18;
  const baldosas = (v, K) => {
    let s = '';
    for (let i = 0; i < v.n; i++) for (let j = 0; j < v.n; j++) s += K.r(CU[0] + i * CQ, CU[1] - (j + 1) * CQ, CQ, CQ, 'fg', 0);
    return s + K.r(CU[0], CU[1] - v.n * CQ, v.n * CQ, v.n * CQ, 'fn', 0) + K.t(CU[0] + v.n * CQ / 2, CU[1] + 18, `lado ${v.n}`, 's tm');
  };
  const PO = [60, 214], PU = 20;
  const plano = (v, K) => {
    let s = '';
    for (let i = 0; i <= 12; i++) s += K.l(PO[0] + i * PU, PO[1], PO[0] + i * PU, PO[1] - 9 * PU, 'lr');
    for (let j = 0; j <= 9; j++) s += K.l(PO[0], PO[1] - j * PU, PO[0] + 12 * PU, PO[1] - j * PU, 'lr');
    const P = [PO[0] + v.x * PU, PO[1] - v.y * PU];
    return s + K.l(PO[0], PO[1], PO[0] + 12 * PU, PO[1], 'la') + K.l(PO[0], PO[1], PO[0], PO[1] - 9 * PU, 'la') + K.p([PO, [P[0], PO[1]], P], 'fa')
      + K.l(PO[0], PO[1], P[0], P[1], 'lg') + K.c(PO[0], PO[1], 4, 'fk') + K.t(PO[0] - 8, PO[1] + 14, 'O', 's', 'end')
      + K.t((PO[0] + P[0]) / 2, PO[1] + 16, v.x, 's tm') + K.t(P[0] + 8, (P[1] + PO[1]) / 2, v.y, 's tm', 'start');
  };
  xpCambia('icf-ma-forma-2', {
    '^': { ...xpHaz('dibujo', 'En la lección de **perímetro y área** viste que un cuadrado cubre su lado por sí mismo. Estira este hasta que tenga **36** baldosas.', {
      dib: baldosas, v: { n: 2 }, metas: { n: 6 }, alto: 236,
      manijas: [{ k: 'n', min: 1, max: 10, paso: 1, cara: 'xy', en: v => [CU[0] + v.n * CQ, CU[1] - v.n * CQ], de: (x, y) => ((x - CU[0]) + (CU[1] - y)) / (2 * CQ) }],
      lee: v => `$${v.n} \\cdot ${v.n} = ${v.n * v.n}$` },
    'Lado 6: 6 · 6 = 36 baldosas. Eso es 6², y la raíz de 36 es 6.'), conecta: 'icf-ma-medida-1' },
    '$': { ...xpHaz('dibujo', 'Lo que sigue son las **coordenadas**: la distancia entre dos puntos es una hipotenusa. Lleva el punto a **10** del origen, sin ir por los ejes.', {
      dib: plano, v: { x: 2, y: 2 }, cumple: v => v.x * v.x + v.y * v.y === 100 && v.x > 0 && v.y > 0, sol: { x: 6, y: 8 }, alto: 236,
      manijas: [{ k: ['x', 'y'], min: [0, 0], max: [12, 9], paso: 1, cara: 'xy', en: v => [PO[0] + v.x * PU, PO[1] - v.y * PU], de: (x, y) => [(x - PO[0]) / PU, (PO[1] - y) / PU] }],
      lee: v => `$\\sqrt{${v.x}^2 + ${v.y}^2} \\approx ${N(Math.hypot(v.x, v.y))}$` },
    'Con 6 y 8: √(36 + 64) = √100 = 10. En el plano, Pitágoras mide distancias.'), prepara: 'icf-ma-espacio-3' },
  });

  // ── forma-3 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
  // La pared en el plano: cada centímetro son 2 m.
  const MP = [40, 140], MC = 22;
  const pared = (v, K) => {
    let s = '';
    for (let i = 0; i <= 12; i++) s += K.l(MP[0] + i * MC, MP[1] + 14, MP[0] + i * MC, MP[1] + (i % 2 ? 20 : 24), 'lm') + (i % 2 ? '' : K.t(MP[0] + i * MC, MP[1] + 38, i, 's tm'));
    return s + K.l(MP[0], MP[1] + 14, MP[0] + 12 * MC, MP[1] + 14, 'lm') + K.t(MP[0], MP[1] + 58, 'centímetros del plano', 's tm', 'start')
      + grueso(K, MP, [MP[0] + v.L * MC, MP[1]], 'lg', 9) + K.t(170, 44, '1 cm del plano = 2 m de verdad', 'ta');
  };
  // La foto que se amplía por la esquina: el ancho ya es 5.
  const FO = [40, 226], FU = 20;
  const foto = (v, K) => K.r(FO[0], FO[1] - 3 * FU, 2 * FU, 3 * FU, 'fg', 2) + K.t(FO[0] + FU, FO[1] + 16, '2 × 3', 's tg')
    + K.r(FO[0] + 70, FO[1] - v.h * FU, v.w * FU, v.h * FU, 'fa', 2) + K.l(FO[0] + 70, FO[1], FO[0] + 70 + v.w * FU, FO[1] - v.h * FU, 'lm d')
    + K.t(FO[0] + 70 + v.w * FU / 2, FO[1] + 16, `ancho ${v.w}`, 's ta') + K.t(FO[0] + 64, FO[1] - v.h * FU / 2, `alto ${v.h}`, 's ta', 'end');
  // La copia de un triángulo de 5, 7 y 9 (base 9): se estira por su esquina.
  const SU = 6.2, SO = [24, 214], sx = 57 / 18, sh = Math.sqrt(25 - sx * sx);
  const copia = (v, K) => {
    const k = v.k, A = SO, B = [SO[0] + 9 * k * SU, SO[1]], C = [SO[0] + sx * k * SU, SO[1] - sh * k * SU], a0 = [230, 62];
    const pa = [a0, [a0[0] + 9 * SU, a0[1]], [a0[0] + sx * SU, a0[1] - sh * SU]];
    return K.p(pa, 'fg') + K.t(a0[0] + 4.5 * SU, a0[1] + 14, '9', 's tg') + K.t(a0[0] + 4, a0[1] - 14, '5', 's tg', 'end') + K.t(a0[0] + 46, a0[1] - 14, '7', 's tg', 'start')
      + K.p([A, B, C], 'fa') + K.t((A[0] + B[0]) / 2, A[1] + 16, N(9 * k), 's ta') + K.t((A[0] + C[0]) / 2 - 8, (A[1] + C[1]) / 2, N(5 * k), 's ta', 'end')
      + K.t((B[0] + C[0]) / 2 + 8, (B[1] + C[1]) / 2, N(7 * k), 's ta', 'start');
  };
  // Tales: dos rectas desde O; la segunda raya se corre hasta quedar paralela a la primera.
  const TO = [22, 210], d1 = 4, d2 = 38, TU = 9.4;
  const sobre = (d, t) => XPK.at(TO[0], TO[1], t * TU, d);
  const tales = (v, K) => {
    const P1 = sobre(d1, 3), P2 = sobre(d1, 15), Q1 = sobre(d2, 5), Q2 = sobre(d2, v.s);
    const r = (d, t, dx, dy) => { const P = sobre(d, t); return [P[0] + dx, P[1] + dy]; };
    return K.l(TO[0], TO[1], ...sobre(d1, 31), 'la') + K.l(TO[0], TO[1], ...sobre(d2, 30), 'la') + K.l(P1[0], P1[1], Q1[0], Q1[1], 'lg') + K.l(P2[0], P2[1], Q2[0], Q2[1], v.s === 25 ? 'lo' : 'lf')
      + K.t(...r(d1, 1.5, 0, 16), '3', 's tm') + K.t(...r(d1, 9, 0, 16), '12', 's tm') + K.t(...r(d2, 2.5, -10, -6), '5', 's tm', 'end')
      + K.c(P1[0], P1[1], 3, 'fk') + K.c(P2[0], P2[1], 3, 'fk') + K.c(Q1[0], Q1[1], 3, 'fk');
  };
  // La homotecia: desde el centro, la figura se aleja y crece.
  const HO = [36, 196], HF = [[70, 176], [96, 176], [70, 152]];
  const homo = (v, K) => {
    const im = HF.map(([x, y]) => [HO[0] + (x - HO[0]) * v.k, HO[1] + (y - HO[1]) * v.k]);
    return im.map(P => K.l(HO[0], HO[1], P[0], P[1], 'lm d')).join('') + K.p(HF, 'fg') + K.p(im, 'fa') + K.c(HO[0], HO[1], 5, 'fk') + K.t(HO[0], HO[1] + 18, 'centro', 's tm');
  };
  xpCambia('icf-ma-forma-3', {
    '^': { ...xpHaz('dibujo', 'En la lección de **escalas** viste que un plano achica todo por el mismo número. Luna mira un plano: estira la pared hasta que represente **8 m**.', {
      dib: pared, v: { L: 1 }, metas: { L: 4 }, alto: 220,
      manijas: [{ k: 'L', min: 0.5, max: 12, paso: 0.5, cara: 'h', en: v => [MP[0] + v.L * MC, MP[1]], de: x => (x - MP[0]) / MC }],
      lee: v => `$${v.L}$ cm en el plano` },
    'Cada centímetro son 2 m: 8 m caben en 8 ÷ 2 = 4 cm. La escala multiplica todas las medidas por el mismo número.'), conecta: 'icf-ma-proporcion-1' },
    'Amplía la foto de 2 por 3': viejo => ({ ...viejo, dib: foto, alto: 250,
      manijas: [{ k: 'h', min: 1, max: 9, paso: 0.5, cara: 'v', en: v => [FO[0] + 70 + v.w * FU, FO[1] - v.h * FU], de: (x, y) => (FO[1] - y) / FU }] }),
    'Empecemos por la idea: en figuras': viejo => ({ ...viejo, texto: 'Luna, la fotógrafa, recorre la ciudad de las sombras. Empecemos por la idea: en figuras **semejantes** todo crece por el mismo número.' }),
    'Dos triángulos son semejantes: 5, 7 y 9': xpHaz('dibujo', 'Un triángulo mide 5, 7 y 9. Estira su copia hasta que el lado de 5 mida **20** y mira qué les pasa a los otros dos.', {
      dib: copia, v: { k: 1.5 }, metas: { k: 4 }, alto: 232,
      manijas: [{ k: 'k', min: 1, max: 5, paso: 0.5, cara: 'h', en: v => [SO[0] + 9 * v.k * SU, SO[1]], de: x => (x - SO[0]) / (9 * SU) }] },
    'Todo creció por 4: el de 7 mide 28 y el de 9 mide 36.'),
    'Segunda idea: las **paralelas**': viejo => ({ ...viejo, texto: 'Luna estira cuerdas entre repisas paralelas. Segunda idea: las **paralelas** parten dos rectas en la misma razón.' }),
    'Los trozos de una recta miden 3 y 12': xpHaz('dibujo', 'En una recta los trozos miden 3 y 12; en la otra, el primero mide 5. Corre el punto hasta que las dos rayas queden **paralelas**.', {
      dib: tales, v: { s: 12 }, metas: { s: 25 }, alto: 226,
      manijas: [{ k: 's', min: 7, max: 30, paso: 1, cara: 'xy', en: v => sobre(d2, v.s), de: (x, y) => ((x - TO[0]) * Math.cos(R(d2)) + (TO[1] - y) * Math.sin(R(d2))) / TU }],
      lee: v => `segundo trozo: $${v.s - 5}$` },
    'El segundo trozo es 12 ÷ 3 = 4 veces el primero en las dos rectas: 5 · 4 = 20.'),
    '$': { ...xpHaz('dibujo', 'Lo que sigue es la **homotecia**: agrandar una figura desde un punto, como la linterna de Luna. Aleja la figura hasta que quede del **triple**.', {
      dib: homo, v: { k: 1.5 }, metas: { k: 3 }, alto: 216,
      manijas: [{ k: 'k', min: 1, max: 4, paso: 0.5, cara: 'xy', en: v => [HO[0] + (HF[1][0] - HO[0]) * v.k, HO[1] + (HF[1][1] - HO[1]) * v.k], de: x => (x - HO[0]) / (HF[1][0] - HO[0]) }] },
    'Desde el centro, cada punto queda tres veces más lejos: la figura crece sin deformarse. Eso es una homotecia.'), prepara: 'icf-ma-espacio-1' },
  });

  // ── forma-4 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
  const SY = 206, SX = 52, SUu = 14;
  const poste = (v, K) => {
    const top = [SX, SY - v.h * SUu], fin = SX + 1.5 * v.h * SUu;
    return K.c(312, 30, 11, 'fG') + K.l(14, SY, 326, SY, 'la gr') + grueso(K, [SX, SY], [fin, SY], 'lm', 7)
      + K.l(top[0], top[1], fin, SY, 'lg d') + grueso(K, [SX, SY], top, 'la', 5) + K.t(170, 30, 'sombra ÷ altura = 1.5', 'ta');
  };
  const RO = [30, 208], RU = 12;
  const rampas = (v, K) => {
    const T1 = [RO[0] + 12 * RU, RO[1] - 3 * RU], T2 = [RO[0] + 20 * RU, RO[1] - v.s * RU];
    return K.l(14, RO[1], 326, RO[1], 'lm') + K.p([RO, [T2[0], RO[1]], T2], 'fa') + K.p([RO, [T1[0], RO[1]], T1], 'fg') + K.l(T2[0], T2[1], T2[0], RO[1], 'lm d')
      + K.t(T1[0], RO[1] + 16, '12', 's tg') + K.t(T1[0] + 6, T1[1] + 14, '3', 's tg', 'start') + K.t(T2[0], RO[1] + 16, '20', 's ta') + K.l(RO[0], RO[1], T2[0], T2[1], 'la');
  };
  const TGo = [60, 220], TGu = 7;
  const tangente = (v, K) => {
    const B = [TGo[0] + 20 * TGu, TGo[1]], T = [B[0], TGo[1] - v.o * TGu];
    return K.p([TGo, B, T], 'fa') + K.r(B[0] - 9, B[1] - 9, 9, 9, 'fn', 0) + K.ang(TGo, B, T, 26, 'θ', 'fg', 's') + K.t((TGo[0] + B[0]) / 2, TGo[1] + 16, '20', 's tm')
      + K.t(B[0] + 8, (T[1] + B[1]) / 2, v.o, 's ta', 'start') + K.t((TGo[0] + T[0]) / 2 - 10, (TGo[1] + T[1]) / 2 - 8, N(Math.hypot(20, v.o)), 's tg', 'end');
  };
  const IO = [60, 200], IL = 12 * 14;
  const inclina = (v, K) => {
    const T = K.at(IO[0], IO[1], IL, v.g), sube = 12 * Math.sin(R(v.g)), m = K.at(IO[0], IO[1], IL / 2, v.g);
    return K.l(14, IO[1], 326, IO[1], 'lm') + K.p([IO, [T[0], IO[1]], T], 'fa') + K.l(T[0], T[1], T[0], IO[1], 'lm d') + K.ang(IO, [IO[0] + 40, IO[1]], T, 28, `${v.g}°`, 'fg', 's tg')
      + K.t(m[0] - 8, m[1] - 10, '12 m', 's ta', 'end') + K.t(T[0] + 8, (T[1] + IO[1]) / 2, `sube ${N(sube)}`, 's tm', 'start');
  };
  const RC = [110, 120], RR = 70;
  const rueda = (v, K) => {
    const P = K.at(RC[0], RC[1], RR, v.a), h = RR * Math.sin(R(v.a));
    return `<circle class="xl la" cx="${RC[0]}" cy="${RC[1]}" r="${RR}"/>` + K.l(RC[0] - RR - 14, RC[1], 316, RC[1], 'lm d') + K.l(RC[0], RC[1], P[0], P[1], 'la')
      + K.l(P[0], P[1], P[0], RC[1], 'lg') + K.sec(RC[0], RC[1], 20, 0, v.a, 'fg') + K.c(RC[0], RC[1], 4, 'fk') + K.c(P[0], P[1], 6, 'fA')
      + grueso(K, [250, RC[1]], [250, RC[1] - h], 'lg', 8) + K.t(262, RC[1] - h / 2 + 4, `${N(h / RR)} del radio`, 's tg', 'start');
  };
  xpCambia('icf-ma-forma-4', {
    '^': { ...xpHaz('dibujo', 'En **semejanza** viste que, a la misma hora, sombra ÷ altura no cambia. El farero estira su poste: llévalo hasta que la sombra mida **12 m**.', {
      dib: poste, v: { h: 2 }, metas: { h: 8 }, alto: 226,
      manijas: [{ k: 'h', min: 1, max: 10, paso: 0.5, cara: 'v', en: v => [SX, SY - v.h * SUu], de: (x, y) => (SY - y) / SUu }],
      lee: v => `poste de $${v.h}$ m` },
    'La sombra es 1.5 veces la altura: 12 ÷ 1.5 = 8 m. Esa razón fija es la idea de toda la trigonometría.'), conecta: 'icf-ma-forma-3' },
    'Una rampa sube 3 m mientras avanza 12 m': xpHaz('dibujo', 'Una rampa sube 3 m mientras avanza 12 m. Otra, igual de inclinada, avanza 20 m: sube su punta hasta la misma inclinación.', {
      dib: rampas, v: { s: 1 }, metas: { s: 5 }, alto: 226,
      manijas: [{ k: 's', min: 1, max: 12, paso: 0.5, cara: 'v', en: v => [RO[0] + 20 * RU, RO[1] - v.s * RU], de: (x, y) => (RO[1] - y) / RU }],
      lee: v => `$${v.s} \\div 20 = ${Math.round(v.s / 20 * 1000) / 1000}$` },
    '$3 \\div 12 = 0.25$ y $20 \\cdot 0.25 = 5$: igual de inclinada quiere decir la misma división.'),
    'Empecemos por la idea: los lados se nombran': viejo => ({ ...viejo, texto: 'El farero de la isla mide sin subir a ningún lado. Empecemos por la idea: los lados se nombran **desde θ**.' }),
    'La tangente de un ángulo es 3/4': xpHaz('dibujo', 'La tangente de un ángulo es 3/4 y su adyacente mide 20. Sube el opuesto hasta esa tangente y lee la hipotenusa.', {
      dib: tangente, v: { o: 6 }, metas: { o: 15 }, alto: 236,
      manijas: [{ k: 'o', min: 4, max: 26, paso: 1, cara: 'v', en: v => [TGo[0] + 20 * TGu, TGo[1] - v.o * TGu], de: (x, y) => (TGo[1] - y) / TGu }],
      lee: v => `$\\tan\\theta = \\tfrac{${v.o}}{20}$` },
    'Todo creció por 5 desde 3, 4 y 5: opuesto 15, adyacente 20 e hipotenusa 25.'),
    'Una rampa de 12 m forma 30°': xpHaz('dibujo', 'Una rampa de 12 m se puede inclinar. Llévala a **30°** (seno 0.5) y mira cuánto sube.', {
      dib: inclina, v: { g: 10 }, metas: { g: 30 }, alto: 226,
      manijas: [{ k: 'g', min: 5, max: 80, paso: 5, cara: 'xy', en: v => XPK.at(IO[0], IO[1], IL, v.g), de: (x, y) => giro(IO, x, y) }] },
    '$12 \\cdot 0.5 = 6$: a 30° la rampa sube la mitad de su largo.'),
    '$': { ...xpHaz('dibujo', 'Lo que sigue son las funciones **periódicas**: la altura de un punto que gira es radio por seno. Gíralo hasta **medio radio** sobre el eje, del lado derecho.', {
      dib: rueda, v: { a: 0 }, metas: { a: 30 }, alto: 226,
      manijas: [{ k: 'a', min: 0, max: 345, paso: 15, cara: 'xy', en: v => XPK.at(RC[0], RC[1], RR, v.a), de: (x, y) => g360(RC, x, y) }] },
    'sen 30° = 1/2: a 30° el punto está a medio radio. Si sigue girando, su altura se repite en cada vuelta.'), prepara: 'icf-ma-curvas-3' },
  });
})();
