// Cálculo Integral · juegos de la lección int-24 «Área y longitud en polares» (spec 2026-12-07-curso-calculo-integral). En polares
// el área se barre con sectores (½ r² Δθ), una hoja va de un cero de r al siguiente, la curva se recorre una sola vez, entre dos
// curvas se restan los cuadrados de los radios y la longitud es ∫ √(r² + r′²) dθ. Armazones de figura-kit.js (XG.figura,
// XG.rotula, XG.tiros) dibujados con las piezas XPK; sin lienzo ni colores propios. Los ángulos de las manijas van en grados.
(() => {
  const RAD = Math.PI / 180;
  const N = (v, d = 2) => INTK.num(v, d);
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
  // n/d · π, simplificado: texto plano y TeX.
  const fr = (n, d) => { const g = mcd(n, d) || 1; return [n / g, d / g]; };
  const piTxt = (n, d = 1) => {
    const [a, b] = fr(n, d);
    if (a === 0) return '0';
    return `${a < 0 ? '−' : ''}${Math.abs(a) === 1 ? '' : Math.abs(a)}π${b === 1 ? '' : `/${b}`}`;
  };
  const piTex = (n, d = 1) => {
    const [a, b] = fr(n, d);
    if (a === 0) return '0';
    const s = a < 0 ? '-' : '', k = Math.abs(a) === 1 ? '' : Math.abs(a);
    return b === 1 ? `${s}${k}\\pi` : `${s}\\tfrac{${k}\\pi}{${b}}`;
  };
  const gTxt = g => piTxt(g, 180), gTex = g => piTex(g, 180);
  // En los límites de una integral, la fracción va en línea: π/3 y no apilada.
  const limTex = (n, d = 180) => piTxt(n, d).replace('π', '\\pi').replace('−', '-');
  // Punto del plano polar: centro O (píxeles), S píxeles por unidad, radio r, ángulo g en grados (r puede ser negativo).
  const pt = (O, S, r, g) => [O[0] + S * r * Math.cos(g * RAD), O[1] - S * r * Math.sin(g * RAD)];
  // Ángulo en grados del punto (x, y) visto desde O; por debajo de `lo` se le suma una vuelta.
  const grados = (O, x, y, lo) => { let g = Math.atan2(O[1] - y, x - O[0]) / RAD; if (g < lo) g += 360; return g; };
  const muestras = (a, b) => { const n = Math.max(6, Math.ceil(Math.abs(b - a) / 2)), l = []; for (let i = 0; i <= n; i++) l.push(a + (b - a) * i / n); return l; };
  const traza = (K, O, S, f, a, b, cls = 'la gr') => (b - a > 0.2 ? K.pl(muestras(a, b).map(g => pt(O, S, f(g * RAD), g)), cls) : '');
  const barre = (K, O, S, f, a, b, cls = 'fa') => (b - a > 0.2 ? K.p([O, ...muestras(a, b).map(g => pt(O, S, f(g * RAD), g))], cls) : '');
  const entre = (K, O, S, fR, fr2, a, b, cls = 'fa') => (b - a > 0.2 ? K.p([...muestras(a, b).map(g => pt(O, S, fR(g * RAD), g)), ...muestras(a, b).reverse().map(g => pt(O, S, fr2(g * RAD), g))], cls) : '');
  // ½ ∫ r² dθ de a a b (grados), por Simpson.
  const area = (f, a, b) => { if (!(b > a)) return 0; const n = 600, h = (b - a) * RAD / n; let s = 0; for (let i = 0; i <= n; i++) { const r = f(a * RAD + i * h); s += r * r * (i === 0 || i === n ? 1 : i % 2 ? 4 : 2); } return s * h / 6; };
  // Rejilla polar: circunferencias de radio 1, 2, … y rayos cada 30°.
  const rejilla = (K, O, S, rmax) => {
    let h = '';
    for (let k = 1; k <= rmax; k++) h += K.arc(O[0], O[1], k * S, 0, 360, 'ls');
    for (let g = 0; g < 180; g += 30) { const [x1, y1] = pt(O, S, rmax, g), [x2, y2] = pt(O, S, -rmax, g); h += K.l(x1, y1, x2, y2, g % 90 ? 'ls' : 'lm'); }
    return h;
  };
  const trig = (fn, n) => (fn === 'sin' ? t => Math.sin(n * t) : t => Math.cos(n * t));
  const nomF = (a, n, fn) => `r = ${a === 1 ? '' : a} ${fn === 'sin' ? 'sen' : 'cos'} ${n === 1 ? '' : n}θ`;
  const texF = (a, n, fn) => `${a === 1 ? '' : a}${fn === 'sin' ? '\\operatorname{sen}' : '\\cos'} ${n === 1 ? '' : n}\\theta`;

  // ------------------------------------------------------------------------------------------- el sector: ½ r² θ
  // Se arrastra el borde de un sector del círculo r = R hasta que el área barrida sea T·π.
  //   params { R, T, sol (grados), ini, sinMedio (grados que darían T·π sin el ½), ok }
  const O1 = [170, 134], S1 = 30;
  XG.figura('abanico-sector', {
    ini: p => ({ g: p.ini }),
    manijas: p => [{ k: 'g', min: 15, max: 345, paso: 15, rot: () => 'θ', en: v => pt(O1, S1, p.R, v.g), de: (x, y) => grados(O1, x, y, 7.5) }],
    ok: (v, p) => v.g === p.sol,
    sol: p => ({ g: p.sol }),
    texto: p => `$\\theta = ${gTex(p.sol)}$: $A = \\tfrac12 \\cdot ${p.R}^2 \\cdot ${gTex(p.sol)} = ${piTex(p.R * p.R * p.sol, 360)}$`,
    alto: () => 256, pie: 'Arrastra el borde del sector por el círculo.',
    dib(v, K, p, f) {
      const A = p.R * p.R * v.g, bien = v.g === p.sol, [mx, my] = pt(O1, 34, 1, v.g / 2);
      return rejilla(K, O1, S1, p.R) + K.sec(O1[0], O1[1], p.R * S1, 0, v.g, 'fa') + K.arc(O1[0], O1[1], p.R * S1, 0, 360, 'la gr')
        + K.l(O1[0], O1[1], ...pt(O1, S1, p.R, 0), 'la gr') + K.l(O1[0], O1[1], ...pt(O1, S1, p.R, v.g), 'la gr')
        + K.arc(O1[0], O1[1], 22, 0, v.g, 'lm') + K.t(mx, my + 4, 'θ', 's ta') + K.t(...pt(O1, S1, p.R / 2, -12), `r = ${p.R}`, 's tm')
        + K.t(8, 16, `meta: área = ${piTxt(p.T)}`, 's ta', 'start')
        + K.f(f, K.t(332, 16, `área = ${piTxt(A, 360)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$A = \\tfrac12 \\cdot ${p.R}^2 \\cdot ${gTex(v.g)} = ${piTex(p.R * p.R * v.g, 360)}$`,
    aviso: (v, p) => {
      const A = p.R * p.R * v.g / 360;
      if (v.g === p.sinMedio) return `Con θ = ${gTxt(v.g)} el área es ${piTxt(p.R * p.R * v.g, 360)}: r²θ daría ${piTxt(p.T)}, pero falta el ½ del sector.`;
      return `Con θ = ${gTxt(v.g)} el sector mide ${piTxt(p.R * p.R * v.g, 360)}, ${A < p.T ? 'menos' : 'más'} que ${piTxt(p.T)}. Un sector es ½ r² θ.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------- una hoja: de un cero de r al otro
  // Rosa r = a·trig(nθ); una hoja se marca. Se arrastran los rayos α y β a los ángulos que la encierran (donde r = 0).
  //   params { a, n, fn, hoja: [α, β] (grados), min, max, ini: { a, b }, ok }
  const O2 = [170, 130], S2 = p => 90 / p.a;
  const rosa = p => { const t = trig(p.fn, p.n); return th => p.a * t(th); };
  XG.figura('abanico-petalo', {
    ini: p => ({ ...p.ini }),
    manijas: p => ['a', 'b'].map(k => ({ k, min: p.min, max: p.max, paso: 15, rot: () => (k === 'a' ? 'α' : 'β'),
      en: v => pt(O2, 108, 1, v[k]), de: (x, y) => grados(O2, x, y, p.min - 7.5) })),
    ok: (v, p) => v.a === p.hoja[0] && v.b === p.hoja[1],
    sol: p => ({ a: p.hoja[0], b: p.hoja[1] }),
    texto: p => `$\\alpha = ${gTex(p.hoja[0])}$, $\\beta = ${gTex(p.hoja[1])}$: $A = \\tfrac12\\int_{${limTex(p.hoja[0])}}^{${limTex(p.hoja[1])}} ${p.a * p.a}${p.fn === 'sin' ? '\\operatorname{sen}' : '\\cos'}^2 ${p.n}\\theta\\,d\\theta = ${piTex(p.a * p.a, 4 * p.n)}$`,
    alto: () => 256, pie: 'Arrastra los rayos α y β.',
    dib(v, K, p, f) {
      const S = S2(p), r = rosa(p), bien = v.a === p.hoja[0] && v.b === p.hoja[1], gm = (p.hoja[0] + p.hoja[1]) / 2, cg = Math.cos(gm * RAD);
      const [hx, hy] = pt(O2, 1, Math.abs(r(gm * RAD)) * S + 8, gm), anc = cg > 0.3 ? 'start' : cg < -0.3 ? 'end' : 'middle';
      let h = rejilla(K, O2, S, p.a) + traza(K, O2, S, r, 0, 360, 'lm') + traza(K, O2, S, r, p.hoja[0], p.hoja[1], 'la gr')
        + K.t(hx, hy + (Math.sin(gm * RAD) < -0.3 ? 12 : 0), 'esta hoja', 's ta', anc) + K.t(8, 16, nomF(p.a, p.n, p.fn), 's ta', 'start');
      for (const k of ['a', 'b']) h += K.l(O2[0], O2[1], ...pt(O2, 108, 1, v[k]), 'lf d');
      return h + K.f(f, barre(K, O2, S, r, v.a, v.b, bien ? 'fa' : 'ff')
        + K.t(332, 16, v.a < v.b ? `½∫ r² dθ ≈ ${N(area(r, v.a, v.b))} ${bien ? '✓' : '✗'}` : 'α ≥ β ✗', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => (v.a < v.b ? `$\\tfrac12\\int_{${limTex(v.a)}}^{${limTex(v.b)}} r^2\\,d\\theta \\approx ${N(area(rosa(p), v.a, v.b), 3)}$` : 'Con $\\alpha \\ge \\beta$ no se barre nada.'),
    aviso: (v, p) => {
      const [h0, h1] = p.hoja;
      if (v.a >= v.b) return 'El rayo α es donde empieza el barrido y β donde termina: α tiene que ser menor que β.';
      if (v.a <= h0 && v.b >= h1) return 'Ese barrido se pasa de la hoja y traza otro pedazo de la rosa. La hoja termina donde r vuelve a 0.';
      if (v.a >= h0 && v.b <= h1) return 'Ese barrido se queda corto: la hoja empieza y termina en el polo, donde r = 0.';
      if (v.b <= h0 || v.a >= h1) return 'Entre α y β no se traza esa hoja. Busca a cada lado de ella el ángulo donde r = 0.';
      return 'Ese barrido toma solo parte de la hoja y parte de otra. Los bordes de la hoja son ceros de r.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- entre dos curvas: ½ ∫ (R² − r²) dθ
  // Región dentro de r = a·cos θ y fuera del círculo r = c. Se arma la integral con fichas: límites, R² y r².
  //   params { a, c, corte (grados), fichas, metas: [α, β, R², r²], mira: [límites, radios], trampas, ok, valor }
  const O3 = [62, 80], S3 = 22;
  XG.rotula('abanico-entre-curvas', {
    slots: () => [{ x: 84, y: 160, w: 60, h: 32 }, { x: 84, y: 228, w: 60, h: 32 }, { x: 174, y: 194, w: 104, h: 38 }, { x: 274, y: 194, w: 72, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 250,
    texto: p => `$A = \\tfrac12\\int_{${limTex(-p.corte)}}^{${limTex(p.corte)}} (${p.a * p.a}\\cos^2\\theta - ${p.c * p.c})\\,d\\theta = ${p.valor}$`,
    fondo(K, p, f) {
      const R = t => p.a * Math.cos(t), c = () => p.c;
      let h = rejilla(K, O3, S3, Math.max(p.a, p.c) - 1) + entre(K, O3, S3, R, c, -p.corte, p.corte, 'fa')
        + traza(K, O3, S3, R, -90, 90, 'la gr') + K.arc(O3[0], O3[1], p.c * S3, 0, 360, 'lg gr');
      h += K.t(200, 40, `afuera: r = ${p.a} cos θ`, 's ta', 'start') + K.t(200, 62, `adentro: r = ${p.c}`, 's tg', 'start')
        + K.t(200, 84, 'zona pintada: el área', 's tm', 'start');
      h += K.t(8, 200, 'A = ½', 'ta', 'start') + K.t(56, 210, '∫', 'B ta') + K.t(122, 200, '(', 'ta') + K.t(229, 200, '−', 'ta') + K.t(318, 200, ')dθ', 's ta', 'start');
      const [x1, y1] = pt(O3, S3, p.c, p.corte), [x2, y2] = pt(O3, S3, p.c, -p.corte);
      return h + K.f(f, K.l(O3[0], O3[1], x1, y1, 'lo gr') + K.l(O3[0], O3[1], x2, y2, 'lo gr') + K.c(x1, y1, 4, 'fo') + K.c(x2, y2, 4, 'fo')
        + K.t(200, 106, `corte: ${p.a} cos θ = ${p.c}`, 's to', 'start') + K.t(200, 126, `A = ${p.valorTxt}`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i < 2 ? 0 : 1]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------------- recorrer la rosa una sola vez
  // Rosa r = a·trig(nθ); con la regla se elige β (múltiplos de π/6) para que ½∫₀^β r² dθ cuente la rosa entera una vez.
  // Al comprobar se traza de 0 a β: lo que se pasa por encima por segunda vez sale en otro color.
  //   params { a, n, fn, k0, kmax, sol (en π/6), trampas: { k: aviso }, ok }
  const O4 = [170, 116];
  const vuelta = p => (p.n % 2 ? 180 : 360);
  const aRosa = (p, g) => area(rosa(p), 0, g);
  const aTxt = (p, g) => { const A = aRosa(p, g), q = A / Math.PI * 24; return Math.abs(q - Math.round(q)) < 1e-6 ? piTxt(Math.round(q), 24) : `≈ ${N(A)}`; };
  XG.figura('abanico-vuelta', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: 1, max: p.kmax, paso: 1, rot: v => piTxt(v.k, 6), et: 'β, el ángulo donde termina la integral' }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$\\beta = ${piTex(p.sol, 6)}$: $\\tfrac12\\int_0^{${limTex(p.sol, 6)}} ${p.a * p.a}${p.fn === 'sin' ? '\\operatorname{sen}' : '\\cos'}^2 ${p.n}\\theta\\,d\\theta = ${piTex(p.a * p.a * (p.n % 2 ? 1 : 2), 4)}$`,
    alto: () => 270,
    dib(v, K, p, f) {
      const S = 80 / p.a, r = rosa(p), g = v.k * 30, T = vuelta(p), gf = g * f, bien = v.k === p.sol;
      let h = rejilla(K, O4, S, p.a) + traza(K, O4, S, r, 0, 360, 'lm d') + K.t(8, 16, nomF(p.a, p.n, p.fn), 's ta', 'start')
        + K.l(O4[0], O4[1], ...pt(O4, 98, 1, g), 'lf gr') + K.t(...pt(O4, 104, 1, g).map((z, i) => z + (i ? 4 : 0)), 'β', 's tf');
      if (f > 0.01) {
        h += barre(K, O4, S, r, 0, Math.min(gf, T), 'fa') + traza(K, O4, S, r, 0, Math.min(gf, T), 'la gr');
        if (gf > T) h += barre(K, O4, S, r, T, gf, 'ff') + traza(K, O4, S, r, T, gf, 'lf gr');
      }
      return h + K.f(f, K.t(332, 16, `½∫₀^β r² dθ = ${aTxt(p, g)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\tfrac12\\int_0^{${limTex(v.k, 6)}} r^2\\,d\\theta ${aTxt(p, v.k * 30).startsWith('≈') ? '\\approx' : '='} ${aTxt(p, v.k * 30).replace('≈ ', '').replace('π', '\\pi').replace('−', '-')}$`,
    aviso: (v, p) => {
      if (p.trampas?.[v.k]) return p.trampas[v.k];
      const T = vuelta(p) / 30;
      if (v.k < T) return `Hasta β = ${piTxt(v.k, 6)} solo se trazó parte de la rosa: el área va en ${aTxt(p, v.k * 30)}.`;
      return `Pasaste de ${piTxt(T, 6)}: desde ahí la rosa se vuelve a trazar encima y esa área se cuenta dos veces.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------- la longitud: ∫ √(r² + r′²) dθ
  // Circunferencia r = a·cos θ. Se arma L = ∫₀^□ √(□ + □) dθ con fichas: el límite de arriba, r² y (r′)².
  //   params { a, fichas, metas: [β, r², (r′)²], trampas, mira, ok }
  const O5 = [40, 82], S5 = 18;
  XG.rotula('abanico-longitud', {
    slots: () => [{ x: 58, y: 164, w: 54, h: 32 }, { x: 150, y: 202, w: 100, h: 38 }, { x: 266, y: 202, w: 100, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 250,
    // r² y (r′)² se suman: valen en cualquier orden.
    juzga: (q, p) => { const [m0, m1, m2] = p.metas, a = q[1]?.[0], b = q[2]?.[0], par = (a === m1 && b === m2) || (a === m2 && b === m1); return [q[0]?.[0] === m0, par, par]; },
    texto: p => `$L =\\int_0^{\\pi} \\sqrt{${p.a * p.a}\\cos^2\\theta + ${p.a * p.a}\\operatorname{sen}^2\\theta}\\,d\\theta = \\int_0^{\\pi} ${p.a}\\,d\\theta = ${p.a}\\pi$`,
    fondo(K, p, f) {
      const S = 108 / p.a, r = t => p.a * Math.cos(t);
      let h = rejilla(K, O5, S, 0) + K.l(O5[0], O5[1], O5[0] + 118, O5[1], 'lm') + traza(K, O5, S, r, 0, 180, 'la gr')
        + K.t(170, 40, `r = ${p.a} cos θ`, 's ta', 'start') + K.t(170, 62, `r′ = −${p.a} sen θ`, 's tm', 'start');
      h += K.t(8, 210, 'L =', 'ta', 'start') + K.t(42, 214, '∫', 'B ta') + K.t(58, 238, '0', 's tm') + K.t(94, 208, '√(', 'ta', 'start')
        + K.t(208, 208, '+', 'ta') + K.t(318, 208, ')dθ', 's ta', 'start');
      return h + K.f(f, traza(K, O5, S, r, 0, 180 * f, 'lo gr') + K.c(...pt(O5, S, r(180 * f * RAD), 180 * f), 5, 'fo')
        + K.t(170, 86, `√(${p.a * p.a}) = ${p.a} en todo θ`, 's to', 'start') + K.t(170, 108, `una vuelta: L = ${p.a}π`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------------------------------- los cortes de dos curvas polares
  // Cardioide r = 1 + cos θ y círculo r = 3 cos θ. Se arrastra un rayo hasta su corte en el primer cuadrante.
  //   params { sol, polo (grados), ini, ok }
  const O6 = [120, 150], S6 = 40, C6 = t => 1 + Math.cos(t), K6 = t => 3 * Math.cos(t);
  XG.figura('abanico-corte', {
    ini: p => ({ g: p.ini }),
    manijas: () => [{ k: 'g', min: 15, max: 165, paso: 15, rot: () => 'θ', en: v => pt(O6, 90, 1, v.g), de: (x, y) => grados(O6, x, y, -82) }],
    ok: (v, p) => v.g === p.sol,
    sol: p => ({ g: p.sol }),
    texto: p => `$1 + \\cos\\theta = 3\\cos\\theta \\Rightarrow \\cos\\theta = \\tfrac12$: $\\theta = ${gTex(p.sol)}$, con $r = \\tfrac32$`,
    alto: () => 230, pie: 'Arrastra el rayo hasta donde se cortan.',
    dib(v, K, p, f) {
      const bien = v.g === p.sol, t = v.g * RAD;
      let h = rejilla(K, O6, S6, 2) + traza(K, O6, S6, C6, 0, 360, 'la gr') + traza(K, O6, S6, K6, 0, 180, 'lg gr')
        + K.t(250, 40, 'r = 1 + cos θ', 's ta', 'start') + K.t(250, 60, 'r = 3 cos θ', 's tg', 'start')
        + K.l(O6[0], O6[1], ...pt(O6, 90, 1, v.g), 'lf');
      return h + K.f(f, entre(K, O6, S6, K6, C6, -60, 60, 'fa') + K.c(...pt(O6, S6, C6(t), v.g), 4, 'fk') + K.c(...pt(O6, S6, K6(t), v.g), 4, 'fk')
        + K.t(250, 84, `r₁ = ${N(C6(t))}`, `s ${bien ? 'to' : 'tf'}`, 'start') + K.t(250, 104, `r₂ = ${N(K6(t))}`, `s ${bien ? 'to' : 'tf'}`, 'start')
        + K.t(250, 128, 'área entre: π', 's to', 'start'));
    },
    lee: (v, p) => `$\\theta = ${gTex(v.g)}$: $1 + \\cos\\theta = ${N(C6(v.g * RAD), 3)}$ y $3\\cos\\theta = ${N(K6(v.g * RAD), 3).replace('−', '-')}$`,
    aviso: (v, p) => {
      if (v.g === p.polo) return 'En θ = π/2 el círculo pasa por el polo (r = 0), pero la cardioide tiene r = 1: ahí no se cortan.';
      return `En θ = ${gTxt(v.g)} la cardioide da r = ${N(C6(v.g * RAD))} y el círculo r = ${N(K6(v.g * RAD))}: no coinciden. Iguala los radios.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------- en movimiento: el aspersor que gira y riega ½ ∫ r² dθ
  // Cada tiro tiene un alcance r(θ) y un área pedida. Se fija el ángulo (en pasos de 15°) y al soltar el aspersor gira
  // desde 0: el área regada se pinta y se cuenta (lo que se riega por segunda vez sale en otro color).
  //   tiro { q, tipo: 'c' | 'raiz' | 'sen', a, meta (pasos de 15°), T (texto del área), Ttex, vuelta (grados, si se repite), otra }
  const O7 = [170, 114], S7 = 16;
  const alc = t => (t.tipo === 'c' ? () => t.a : t.tipo === 'raiz' ? th => t.a * Math.sqrt(Math.max(0, th)) : th => t.a * Math.sin(th));
  const nomA = t => (t.tipo === 'c' ? `r = ${t.a}` : t.tipo === 'raiz' ? `r = ${t.a}√θ` : `r = ${t.a} sen θ`);
  XG.tiros('abanico-aspersor', {
    perilla: () => ({ et: 'ángulo en que se detiene el aspersor', min: 0, max: 24, cara: v => `${v * 15}°`, lee: v => `θ = ${gTxt(v * 15)}` }),
    meta: t => t.meta, alto: 214, ms: 1800, pie: 'Fija el ángulo y suelta: el aspersor gira.',
    dib(t, v, K, p, f) {
      const r = alc(t), g = v == null ? 0 : v * 15 * f, fin = t.vuelta || 360;
      let h = rejilla(K, O7, S7, 5) + K.t(8, 16, nomA(t), 's ta', 'start') + K.t(332, 16, `meta: ${t.T} m²`, 's ta', 'end');
      if (t.tipo === 'sen') h += traza(K, O7, S7, r, 0, 180, 'lm d');
      h += barre(K, O7, S7, r, 0, Math.min(g, fin), 'fa') + traza(K, O7, S7, r, 0, Math.min(g, fin), 'la gr');
      if (g > fin) h += barre(K, O7, S7, r, fin, g, 'ff') + traza(K, O7, S7, r, fin, g, 'lf gr');
      h += K.c(O7[0], O7[1], 5, 'fk') + K.l(O7[0], O7[1], ...pt(O7, 92, 1, g), 'lm');
      if (v == null) return h;
      const bien = v === t.meta;
      return h + K.t(8, 204, `regado: ${N(area(r, 0, g))} m²`, 's tm', 'start')
        + K.f(f * 3 - 2, K.t(332, 204, `a ${gTxt(v * 15)}: ${N(area(r, 0, v * 15))} m²`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => {
      if (t.otra && v * 15 === 2 * (t.vuelta || 360)) return t.otra;
      const A = area(alc(t), 0, v * 15), M = area(alc(t), 0, t.meta * 15);
      return `Hasta θ = ${gTxt(v * 15)} riega ${N(A)} m², ${A > M ? 'más' : 'menos'} que ${t.T} m².`;
    },
    cuenta: t => `$\\tfrac12\\int_0^{${limTex(t.meta * 15)}} r^2\\,d\\theta = ${t.Ttex}$`,
  });
})();
