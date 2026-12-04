// Preicfes · Matemáticas · mundo icf-ma-potencias: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos: las fichas y casillas
// pasan a ser dibujos que se arrastran (el patio que crece, la bandera sobre la recta, el tren de ceros, la marca del exponente),
// y cada lección dice de dónde viene y a dónde lleva (conecta / prepara).
(() => {
  const SP = n => [...String(Math.round(n))].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  const V = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const ML = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');

  // Cambia el paso cuyo texto (sin «Tu turno.») empieza así; `vez` elige entre pasos que empiezan igual. Conserva su capítulo y
  // su «Tu turno.».
  const cambia = (id, lista) => {
    const L = EXPLORA[id]; if (!L) return void XP_CAMBIA_FALLA.push(`${id} no tiene explicación`); const turno = '**Tu turno.** ', sin = p => (p.texto || '').replace(turno, '');
    for (const [ini, nuevo, vez = 0] of lista) {
      const hay = L.pasos.map((p, k) => (p.tipo !== 'muestra' && sin(p).startsWith(ini) ? k : -1)).filter(k => k >= 0);
      if (hay.length <= vez) { XP_CAMBIA_FALLA.push(`cambia: «${ini}» no está en ${id}`); continue; }
      const viejo = L.pasos[hay[vez]], q = { ...nuevo, cap: viejo.cap };
      if ((viejo.texto || '').startsWith(turno) && !q.texto.startsWith(turno)) q.texto = turno + q.texto;
      L.pasos.splice(hay[vez], 1, q);
    }
    XP_CAMBIA[id] = (XP_CAMBIA[id] || 0) + 1;
  };

  // ── Piezas ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
  // Un cuadrado que crece desde su esquina de arriba a la izquierda; se arrastra la esquina opuesta.
  const cuadro = (texto, o, idea) => {
    const { meta, max, u, x0 = 96, y0 = 18, min = 1, paso = 1, ref = 0, dice, pista } = o, malla = o.malla ?? (u >= 6), H = y0 + max * u + 26;
    return xpHaz('dibujo', texto, {
      dib: (v, K) => {
        const L = v.s * u;
        let h = (o.extra ? o.extra(K) : '') + K.r(x0, y0, max * u, max * u, 'fc d', 2);
        if (ref) h += K.r(x0, y0, ref * u, ref * u, 'fa d', 1);
        h += K.r(x0, y0, L, L, 'fg', 2);
        if (malla) { const n = Math.round(v.s / paso); for (let i = 1; i < n; i++) h += K.l(x0 + i * paso * u, y0, x0 + i * paso * u, y0 + L, 'ls') + K.l(x0, y0 + i * paso * u, x0 + L, y0 + i * paso * u, 'ls'); }
        return h + K.r(x0, y0, L, L, 'fn', 2) + K.t(x0 + L / 2, y0 + L + 18, `lado ${V(v.s)}`, 's ta');
      },
      v: { s: min }, metas: { s: meta }, alto: H, pista,
      manijas: [{ k: 's', min, max, paso, cara: 'xy', en: v => [x0 + v.s * u, y0 + v.s * u], de: (x, y) => ((x - x0) + (y - y0)) / 2 / u }],
      dice,
    }, idea);
  };
  // Banderas sobre una recta: una por clave, cada una a su altura.
  const banderas = (texto, o, idea) => {
    const { lo, hi, paso, ks, metas, cumple, sol, et, cada = paso, pista, dice } = o, X = x => 30 + (x - lo) / (hi - lo) * 280, yr = 46 + ks.length * 40;
    return xpHaz('dibujo', texto, {
      dib: (v, K) => {
        let h = K.l(22, yr, 318, yr, 'la gr');
        for (let x = lo; x <= hi + 1e-9; x += paso) {
          const m = Math.abs(Math.round((x - lo) / cada) * cada - (x - lo)) < 1e-9;
          h += K.l(X(x), yr - (m ? 6 : 3), X(x), yr + (m ? 6 : 3), 'la') + (m ? K.t(X(x), yr + 22, V(x), 's tm') : '');
        }
        ks.forEach((k, i) => { const y = 34 + i * 40; h += K.l(X(v[k]), y + 12, X(v[k]), yr, i ? 'lg d' : 'la d') + K.t(X(v[k]) + (X(v[k]) > 280 ? -18 : 18), y + 5, et[i], `b ${i ? 'tg' : 'ta'}`, X(v[k]) > 280 ? 'end' : 'start'); });
        return h;
      },
      v: Object.fromEntries(ks.map(k => [k, o.ini ?? lo])), ...(cumple ? { cumple, sol } : { metas }), alto: yr + 40, pista,
      manijas: ks.map((k, i) => ({ k, min: lo, max: hi, paso, cara: 'h', en: v => [X(v[k]), 34 + i * 40], de: x => lo + (x - 30) / 280 * (hi - lo) })),
      dice,
    }, idea);
  };
  // Un tren: la primera cifra y después ceros; se arrastra el final para poner o quitar ceros.
  const tren = (texto, o, idea) => {
    const { cifra = '1', meta, max = 10, cab = '', pista, dice } = o, w = 25, x0 = 34, y = 92;
    return xpHaz('dibujo', texto, {
      dib: (v, K) => {
        let h = cab ? K.t(170, 30, cab, 'b tm') : '';
        h += K.r(x0, y - 16, w - 4, 30, 'fG', 5) + K.t(x0 + (w - 4) / 2, y + 5, cifra, 'b');
        for (let i = 1; i <= v.n; i++) h += K.r(x0 + i * w, y - 16, w - 4, 30, 'fg', 5) + K.t(x0 + i * w + (w - 4) / 2, y + 5, '0', 'b');
        return h + K.t(170, y + 66, `${cifra} · 10${SP(v.n)}`, 's ta');
      },
      v: { n: 0 }, metas: { n: meta }, alto: 180, pista,
      manijas: [{ k: 'n', min: 0, max, paso: 1, cara: 'h', en: v => [x0 + (v.n + 1) * w + 8, y + 28], de: x => (x - 8 - x0) / w - 1 }],
      dice: dice || (v => `${cifra} con ${v.n} ceros: ${ML(+cifra * 10 ** v.n)}.`),
    }, idea);
  };
  // Una regla de exponentes de diez con una marca que se arrastra.
  const regla = (texto, o, idea) => {
    const { lo, hi, meta, cab, ini = 0, pista, dice } = o, X = e => 30 + (e - lo) / (hi - lo) * 280, y = 104;
    return xpHaz('dibujo', texto, {
      dib: (v, K) => {
        let h = K.t(170, 30, cab, 'b ta') + K.l(24, y, 316, y, 'la gr');
        for (let e = lo; e <= hi; e++) h += K.l(X(e), y - 5, X(e), y + 5, 'la') + ((e - lo) % 2 ? '' : K.t(X(e), y + 24, `10${SP(e)}`, 's tm'));
        return h + K.p([[X(v.e), y - 8], [X(v.e) - 7, y - 22], [X(v.e) + 7, y - 22]], 'fA');
      },
      v: { e: ini }, metas: { e: meta }, alto: 150, pista,
      manijas: [{ k: 'e', min: lo, max: hi, paso: 1, cara: 'h', en: v => [X(v.e), y - 40], de: x => lo + (x - 30) / 280 * (hi - lo) }],
      dice,
    }, idea);
  };

  // ── Lección 1 · Cuadrado y raíz cuadrada: el taller de baldosas ──────────────────────────────────────────────────────────
  const P1 = 'icf-ma-potencias-1';
  cambia(P1, [
    ['Pon el valor de cada cuadrado.', cuadro('Un tapete **cuadrado** está tejido con **64** cuadritos. Arrastra la esquina hasta que el tapete tenga justo esos cuadritos.',
      { meta: 8, max: 12, u: 16, pista: 'Busca el número que multiplicado por sí mismo da 64.', dice: v => `${v.s} · ${v.s} = ${v.s * v.s} cuadritos.` },
      'El lado es 8, porque 8 · 8 = 64: el área de un cuadrado es su lado al cuadrado.')],
    ['Un mosaico **cuadrado** tiene **484** piezas', cuadro('Un mosaico **cuadrado** tiene **484** piezas. Arrastra la esquina hasta el lado justo: termina en 2 o en 8.',
      { meta: 22, max: 26, u: 7, pista: 'Parte de 20 · 20 = 400 y sube de uno en uno.', dice: v => `${v.s} · ${v.s} = ${v.s * v.s} piezas.` },
      '22 · 22 = 484: van 22 piezas por lado.')],
    ['Pon el valor de cada potencia.', banderas('Lleva la bandera **A** al valor de $(-7)^2$ y la **B** al de $-7^2$.',
      { lo: -56, hi: 56, paso: 7, cada: 14, ini: 0, ks: ['a', 'b'], et: ['A', 'B'], metas: { a: 49, b: -49 }, pista: 'Mira si el menos está dentro del paréntesis: solo entonces se multiplica dos veces.' },
      '(−7)² = 49, porque el menos va dentro; −7² = −49, porque el cuadrado solo toma el 7.')],
    ['Calcula.', cuadro('Una baldosa de **1 m** de lado se parte en cien cuadritos. Arrastra la esquina hasta cubrir **0.49 m²**.',
      { meta: 0.7, max: 1, min: 0.1, paso: 0.1, u: 180, pista: 'Busca el número con punto que multiplicado por sí mismo da 0.49.', dice: v => `${V(v.s)} · ${V(v.s)} = ${V(v.s * v.s)} m².` },
      '0.7 · 0.7 = 0.49: un número con punto al cuadrado puede dar menos que él mismo.')],
    ['Estima $\\sqrt{40}$ paso a paso.', banderas('Pon la bandera donde va $\\sqrt{40}$, en décimas: el número que al cuadrado se acerca más a 40 **sin pasarse**.',
      { lo: 5, hi: 7, paso: 0.1, cada: 0.5, ini: 5, ks: ['r'], et: ['√40'], metas: { r: 6.3 }, pista: '36 y 49 encierran a 40. Prueba décimas después del 6.', dice: v => `${V(v.r)}² = ${V(v.r * v.r)}` },
      '6.3² = 39.69 y 6.4² = 40.96: √40 vale casi 6.3.')],
    ['Un cuadrado de **3 m** de lado se agranda a **49 veces**', cuadro('Un cuadrado de **3 m** de lado se agranda hasta tener **49 veces** su área. Arrastra la esquina hasta el lado nuevo.',
      { meta: 21, max: 30, u: 6, ref: 3, malla: false, pista: 'Si el área se multiplica por 49, el lado se multiplica por la raíz de 49.', dice: v => `El área quedó × ${V((v.s / 3) ** 2)}.` },
      '√49 = 7: el lado pasa de 3 a 21 m, y el área, de 9 a 441 m².')],
    ['Pon los **dos** números que al cuadrado dan **100**', banderas('Lleva las banderas **A** y **B** a los **dos** números distintos que al cuadrado dan **100**.',
      { lo: -12, hi: 12, paso: 1, cada: 4, ini: 0, ks: ['a', 'b'], et: ['A', 'B'], cumple: v => v.a * v.a === 100 && v.b * v.b === 100 && v.a !== v.b, sol: { a: 10, b: -10 }, pista: 'Uno es positivo; el otro está al otro lado del cero, igual de lejos.' },
      '10 · 10 = 100 y (−10) · (−10) = 100: dos números con el mismo cuadrado.')],
    ['Al revés: un marco **cuadrado** usa **100 cm**', cuadro('Al revés: un marco **cuadrado** usa **100 cm** de moldura en total. Arrastra la esquina hasta el lado justo.',
      { meta: 25, max: 30, u: 6, malla: false, pista: 'La moldura recorre los cuatro lados: reparte en cuatro partes iguales.', dice: v => `Lado ${v.s}: el marco usa ${4 * v.s} cm.` },
      '100 ÷ 4 = 25 cm por lado; el área sería 625 cm², pero aquí se pedía el borde.')],
  ]);
  xpCambia(P1, {
    '^': { ...cuadro('Ya usaste escalas: en un plano **1 : 100**, un patio cuadrado dibujado de **4 cm** de lado mide en la realidad 400 cm. Arrastra la esquina del patio real, en metros.',
      { meta: 4, max: 8, u: 22, x0: 120, extra: K => K.t(56, 30, 'plano 1 : 100', 's tm') + K.r(36, 44, 40, 40, 'fa', 1) + K.l(46, 44, 46, 84, 'ls') + K.l(56, 44, 56, 84, 'ls') + K.l(66, 44, 66, 84, 'ls') + K.l(36, 54, 76, 54, 'ls') + K.l(36, 64, 76, 64, 'ls') + K.l(36, 74, 76, 74, 'ls') + K.t(56, 102, '4 cm', 's ta') + K.ar(84, 64, 112, 64, 'lm'), pista: 'Cada centímetro del dibujo son cien de la realidad: pásalo a metros.', dice: v => `Lado ${v.s} m: el patio tiene ${v.s * v.s} m².` },
      'El patio real mide 4 m de lado y 4 · 4 = 16 m²: el área es el lado al cuadrado.'), conecta: 'icf-ma-proporcion-1' },
    '$': { ...cuadro('Lo que viene: los ceros. Un cuadrado de lado **10** tiene $10^2$ cuadritos y uno de lado 100, $100^2 = 10\\,000$. Arrastra hasta el lado de 100 cuadritos.',
      { meta: 10, max: 12, u: 15, pista: 'Diez por diez: un uno con dos ceros.', dice: v => `${v.s}² = ${v.s * v.s}` },
      '10² = 100: dos ceros. En la próxima lección los ceros se cuentan con potencias de diez.'), prepara: 'icf-ma-potencias-2' },
  });
  EXPLORA[P1].practica = {
    'Paso a paso: buscar el lado probando': ['patio-baldosas'], 'Paso a paso: colgar cuentas en la recta': ['reacomoda-baldosas'],
    'Paso a paso: exponente y menos': ['contra-cuadrado'], 'Paso a paso: afinar con décimas': ['raiz-semillas'],
    'Paso a paso: del área al lado nuevo': ['dos-patios'], 'Paso a paso: del área a la malla': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };

  // ── Lección 2 · Potencias de diez: el microscopio y el telescopio ────────────────────────────────────────────────────────
  const P2 = 'icf-ma-potencias-2';
  cambia(P2, [
    ['Junta los ceros', tren('Junta los ceros de $10^2 \\cdot 10^4$: arrastra el final del tren hasta tener el producto.',
      { meta: 6, cab: '10² · 10⁴', pista: 'Cuenta los ceros de cada factor y júntalos en un solo tren.' }, '10² · 10⁴ = 10⁶: dos ceros y cuatro ceros son seis.')],
    ['Estima **6 800 × 11**', tren('Estima **6 800 × 11**: redondea cada número a una cifra y arrastra el tren hasta la estimación.',
      { cifra: '7', meta: 4, cab: '6 800 × 11 ≈ ?', pista: '6 800 se redondea a 7 000 y 11 a 10: junta sus ceros.' }, '7 000 · 10 = 70 000 = 7 · 10⁴.')],
    ['Multiplica $(2 \\cdot 10^4) \\cdot (4 \\cdot 10^6)$', regla('Multiplica $(2 \\cdot 10^4) \\cdot (4 \\cdot 10^6)$: los números dan 8. Lleva la marca al exponente de la potencia de diez.',
      { lo: 0, hi: 14, meta: 10, cab: '(2 · 10⁴) · (4 · 10⁶) = 8 · 10^?', pista: 'Al multiplicar potencias de diez, los exponentes se suman.', dice: v => `8 · 10${SP(v.e)}` }, '4 + 6 = 10: el producto es 8 · 10¹⁰.')],
    ['Calcula $(9 \\cdot 10^8) \\div (3 \\cdot 10^2)$', regla('Divide $(9 \\cdot 10^8) \\div (3 \\cdot 10^2)$: los números dan 3. Lleva la marca al exponente que queda.',
      { lo: 0, hi: 12, meta: 6, cab: '(9 · 10⁸) ÷ (3 · 10²) = 3 · 10^?', pista: 'Al dividir potencias de diez, los exponentes se restan.', dice: v => `3 · 10${SP(v.e)}` }, '8 − 2 = 6: el cociente es 3 · 10⁶.')],
  ]);
  xpCambia(P2, {
    '^': { ...tren('Del cuadrado a los ceros: un cuadrado de lado **100** tiene $100 \\cdot 100$ cuadritos. Arrastra el final del tren hasta ese número.',
      { meta: 4, cab: '100 · 100', pista: 'Cien tiene dos ceros y se multiplica por otro cien.' }, '100 · 100 = 10 000: un uno con cuatro ceros, 10⁴.'), conecta: 'icf-ma-potencias-1' },
    '$': { ...regla('Lo que sigue: en notación científica **0.003** es 3 por una potencia de diez. Lleva la marca a su exponente: con él se comparan números muy pequeños.',
      { lo: -8, hi: 4, meta: -3, cab: '0.003 = 3 · 10^?', pista: 'Cuenta cuántos lugares corre el punto hasta dejar el 3 adelante.', dice: v => `3 · 10${SP(v.e)}` }, '0.003 = 3 · 10⁻³: el punto corre tres lugares.'), prepara: 'icf-ma-numeros-1' },
  });
  EXPLORA[P2].practica = {
    'Paso a paso: por 0.1 y por 0.01': ['diluye-gotas', 'pila-de-hojas'], 'Paso a paso: contar los lugares': ['rotula-muestra', 'regla-de-tamanos'],
    'Paso a paso: tamaños muy pequeños': ['zoom-de-diez'], 'Paso a paso: dividir y repartir': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };

  // ── Lección 3 · El plano cartesiano: la ciudad en cuadrícula ─────────────────────────────────────────────────────────────
  const P3 = 'icf-ma-potencias-3';
  const PX = x => 170 + x * 22, PY = y => 150 - y * 17;
  // Dos «Tu turno» de arrastrar el punto pasan a pregunta inversa: el punto ya está en el mapa y se escriben sus coordenadas
  // con fichas, en el orden (x, y). Mapa de −6 a 6 como el de la explicación detallada.
  const QX = x => 170 + x * 15, QY = y => 105 - y * 15, MN = n => String(n).replace('-', '−');
  const mapaPar = pinta => K => {
    let h = '';
    for (let i = -6; i <= 6; i++) h += K.l(QX(i), QY(-6), QX(i), QY(6), i ? 'lr' : 'lm') + K.l(QX(-6), QY(i), QX(6), QY(i), i ? 'lr' : 'lm');
    for (const i of [-4, -2, 2, 4]) h += K.t(QX(i), QY(0) + 13, MN(i), 's tm') + K.t(QX(0) - 5, QY(i) + 4, MN(i), 's tm', 'end');
    h += K.t(QX(6) + 5, QY(0) + 4, 'x', 's tm', 'start') + K.t(QX(0) + 9, QY(6) + 9, 'y', 's tm', 'start');
    return h + pinta(K) + K.t(100, 232, '(', 'B') + K.t(170, 236, ',', 'B') + K.t(240, 232, ')', 'B');
  };
  const pto = (K, x, y, s, dx, dy, a = 'start') => K.c(QX(x), QY(y), 4.5, 'fa') + K.t(QX(x) + dx, QY(y) + dy, s, 's ta', a);
  const par = (texto, pinta, fichas, meta, pista, idea) => xpHaz('fichas', texto, { slots: [{ x: 135, y: 224, w: 56 }, { x: 205, y: 224, w: 56 }], fichas, meta, alto: 250, pista, fondo: mapaPar(pinta) }, idea);
  cambia(P3, [
    ['La piscina del barrio está en $(2, -5)$', par('La **piscina** del barrio está marcada en el mapa. Pon sus coordenadas: primero la x, después la y.',
      K => pto(K, 2, -5, 'piscina', 8, 4), ['2', '−5', '5', '−2'], ['2', '−5'],
      'El primer número dice cuánto se camina de lado desde el origen; el segundo, de alto. Abajo es negativo.',
      '2 a la derecha y 5 hacia abajo: la piscina está en (2, −5).')],
    ['A, B y C son tres esquinas seguidas. Arrastra', par('A, B y C son tres esquinas seguidas de un rectángulo. Completa las coordenadas de la cuarta esquina, **D**.',
      K => K.pl([[5, 4], [-2, 4], [-2, 1]].map(([x, y]) => [QX(x), QY(y)]), 'la gr') + pto(K, 5, 4, 'A', 8, -7) + pto(K, -2, 4, 'B', -9, -7, 'end') + pto(K, -2, 1, 'C', -9, 14, 'end'),
      ['5', '1', '−2', '4'], ['5', '1'],
      'Desde C se repite el camino de B a A. D se queda en la misma línea parada que A y en la misma acostada que C.',
      'De B a A se avanzan 7 a la derecha; desde C se llega a D = (5, 1): la x de A y la y de C.')],
  ]);
  xpCambia(P3, {
    '^': { ...banderas('Como con los exponentes en una regla, aquí también se cuentan saltos: desde **−2**, da **5** pasos a la derecha sobre el eje x.',
      { lo: -6, hi: 6, paso: 1, cada: 2, ini: -2, ks: ['x'], et: ['aquí'], metas: { x: 3 }, pista: 'Cuenta de uno en uno desde el −2, pasando por el cero.' },
      'De −2, cinco pasos a la derecha llegan a 3: dos hasta el cero y tres más.'), conecta: 'icf-ma-potencias-2' },
    '$': { ...xpHaz('dibujo', 'Lo que viene: los puntos **(0, 1)** y **(1, 3)** suben 2 por cada paso a la derecha. Arrastra el punto de x = 2 hasta la altura que sigue.', {
      dib: (v, K) => {
        let h = '';
        for (let i = -1; i <= 3; i++) h += K.l(PX(i), PY(-1), PX(i), PY(7), 'ls');
        for (let j = -1; j <= 7; j++) h += K.l(PX(-1), PY(j), PX(3), PY(j), 'ls') + (j % 2 ? '' : K.t(PX(0) - 8, PY(j) + 4, j, 's tm', 'end'));
        h += K.l(PX(-1), PY(0), PX(3), PY(0), 'la') + K.l(PX(0), PY(-1), PX(0), PY(7), 'la');
        h += K.c(PX(0), PY(1), 5, 'fG') + K.c(PX(1), PY(3), 5, 'fG') + K.l(PX(2), PY(0), PX(2), PY(v.y), 'lm d');
        return h + K.t(PX(2), PY(0) + 16, '2', 's tm');
      },
      v: { y: 0 }, metas: { y: 5 }, alto: 176, pista: 'Repite el mismo salto: un paso a la derecha, dos hacia arriba.',
      manijas: [{ k: 'y', min: -1, max: 7, paso: 1, cara: 'v', en: v => [PX(2), PY(v.y)], de: (x, y) => (150 - y) / 17 }],
      dice: v => `(2, ${V(v.y)})`,
    }, 'Sube 2 por cada paso: en x = 2 llega a 5. Esa subida pareja es la pendiente de una función lineal.'), prepara: 'icf-ma-lineal-1' },
  });
  EXPLORA[P3].practica = {
    'Paso a paso: ubicar con signos': ['dron-programa'], 'Paso a paso: deslizar una figura': ['repara-traslado'],
    'Paso a paso: el espejo acostado': ['doble-espejo'], 'Paso a paso: la cuarta esquina': ['lote-esquinas'],
    'Paso a paso: el área de un terreno': ['punto-de-encuentro', 'completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };
})();
