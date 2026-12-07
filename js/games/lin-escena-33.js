// Álgebra Lineal · juegos de la lección lin-33 «Proyección y Gram-Schmidt» (spec 2026-12-07-curso-algebra-lineal). La proyección
// como la sombra que cae a 90° sobre una recta o un plano, y = ŷ + z, el punto más cercano, Gram-Schmidt quitando la sombra paso a
// paso y la idea de A = QR. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros), dibujados con LK y las piezas XPK.
(() => {
  const { F, ftxt, ftex, menos } = LK;
  const sg = n => menos(n);
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const Fd = (a, b) => ftxt(F(a, b));
  // Ecuación n·x = 0 en texto: (2, −1, 2) → «2x − y + 2z = 0».
  const eq3 = n => {
    let s = '';
    n.forEach((a, i) => { if (!a) return; const t = `${Math.abs(a) === 1 ? '' : Math.abs(a)}${'xyz'[i]}`; s += s ? ` ${a < 0 ? '−' : '+'} ${t}` : `${a < 0 ? '−' : ''}${t}`; });
    return `${s} = 0`;
  };
  const vtxt = v => `(${v.map(x => (typeof x === 'object' ? ftxt(x) : sg(x))).join(', ')})`;
  const vtex = v => `(${v.map(x => (typeof x === 'object' ? ftex(x) : x)).join(', ')})`;
  const recta = (K, P, p, d, cls) => {
    let t0 = -1e9, t1 = 1e9;
    for (const [i, lo, hi] of [[0, P.x0, P.x1], [1, P.y0, P.y1]]) {
      if (Math.abs(d[i]) < 1e-12) { if (p[i] < lo || p[i] > hi) return ''; continue; }
      const a = (lo - p[i]) / d[i], b = (hi - p[i]) / d[i];
      t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b));
    }
    return t1 > t0 ? K.l(P.X(p[0] + t0 * d[0]), P.Y(p[1] + t0 * d[1]), P.X(p[0] + t1 * d[0]), P.Y(p[1] + t1 * d[1]), cls) : '';
  };
  const recto = (K, O, a, b, s = 9) => {
    const ua = [a[0] / Math.hypot(...a), -a[1] / Math.hypot(...a)], ub = [b[0] / Math.hypot(...b), -b[1] / Math.hypot(...b)];
    return K.pl([[O[0] + ua[0] * s, O[1] + ua[1] * s], [O[0] + (ua[0] + ub[0]) * s, O[1] + (ua[1] + ub[1]) * s], [O[0] + ub[0] * s, O[1] + ub[1] * s]], 'lm');
  };
  // Plano centrado en el lienzo: B = { x0, x1, y0, y1 } y px píxeles por unidad.
  const PL = p => LK.plano(p.B, 170 - (p.B.x0 + p.B.x1) / 2 * p.px, 24 + p.B.y1 * p.px, p.px);
  const altoPL = p => 24 + (p.B.y1 - p.B.y0) * p.px + 34;

  // ---------------------------------------------------------------- la sombra de y sobre una recta: el punto más cercano
  // Se desliza un punto t·u sobre la recta (t en medios) hasta el pie de la perpendicular desde y.
  //   v { k } (t = k/2)   params { u, y, ini, kmin, kmax, B, px }
  const tSol = p => 2 * dot(p.y, p.u) / dot(p.u, p.u);
  XG.figura('lw-sombra-recta', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: p.kmin, max: p.kmax, paso: 1, en: v => { const P = PL(p); return [P.X(v.k / 2 * p.u[0]), P.Y(v.k / 2 * p.u[1])]; },
      de: (x, y) => { const P = PL(p), q = [(x - P.ox) / P.u, (P.oy - y) / P.u]; return 2 * dot(q, p.u) / dot(p.u, p.u); } }],
    ok: (v, p) => v.k === tSol(p),
    sol: p => ({ k: tSol(p) }),
    texto: p => `$\\hat{\\mathbf{y}} = ${tSol(p) / 2}\\,\\mathbf{u} = ${vtex(p.u.map(x => x * tSol(p) / 2))}$`,
    alto: altoPL, pie: 'Desliza el punto por la recta.',
    dib(v, K, p, f) {
      const P = PL(p), O = [P.X(0), P.Y(0)], t = v.k / 2, Q = p.u.map(x => x * t), ts = tSol(p) / 2, S = p.u.map(x => x * ts), z = [p.y[0] - S[0], p.y[1] - S[1]];
      let h = LK.rejilla(K, P) + recta(K, P, [0, 0], p.u, 'lg gr') + LK.flecha(K, O[0], O[1], P.X(p.u[0]), P.Y(p.u[1]), 'lg', 'u', { lado: -1 })
        + LK.flecha(K, O[0], O[1], P.X(p.y[0]), P.Y(p.y[1]), 'lf', 'y') + K.l(P.X(p.y[0]), P.Y(p.y[1]), P.X(Q[0]), P.Y(Q[1]), 'la d');
      const H = altoPL(p);
      return h + K.f(f, LK.flecha(K, P.X(S[0]), P.Y(S[1]), P.X(p.y[0]), P.Y(p.y[1]), 'lo gr') + K.t((P.X(S[0]) + P.X(p.y[0])) / 2 + 10, (P.Y(S[1]) + P.Y(p.y[1])) / 2, 'z', 'to', 'start')
        + recto(K, [P.X(S[0]), P.Y(S[1])], p.u, z) + K.c(P.X(S[0]), P.Y(S[1]), 5, 'fO')
        + K.t(8, H - 10, `ŷ = (y·u / u·u) u = ${dot(p.y, p.u)}/${dot(p.u, p.u)} · u = ${vtxt(S)}`, 's to', 'start'));
    },
    lee: (v, p) => `$t = ${ftex(F(v.k, 2))}$: $(\\mathbf{y} - t\\mathbf{u})\\cdot\\mathbf{u} = ${ftex(F(2 * dot(p.y, p.u) - v.k * dot(p.u, p.u), 2))}$`,
    aviso: (v, p) => (v.k === 0 ? 'El origen no es la sombra de y: desde y hasta el origen el segmento no cae a 90° sobre la recta.'
      : `El segmento de y a tu punto no forma ángulo recto con la recta: hay un punto más cercano ${v.k < tSol(p) ? 'más adelante' : 'más atrás'}.`),
    bien: () => 'El segmento cae a 90°: ese pie es la proyección ŷ, el punto de la recta más cercano a y.',
  });

  // ------------------------------------------------------- la sombra sobre un plano de ℝ³: dos coeficientes, uno por eje
  // W = gen{u₁, u₂} con u₁ ⊥ u₂; se eligen c₁ y c₂ con dos reglas hasta que c₁u₁ + c₂u₂ sea la proyección ŷ.
  //   v { c1, c2 }   params { u1, u2, y, ini: [c1, c2], r: [min, max] }
  const cs = p => [dot(p.y, p.u1) / dot(p.u1, p.u1), dot(p.y, p.u2) / dot(p.u2, p.u2)];
  const yh = (p, c) => p.u1.map((x, i) => c[0] * x + c[1] * p.u2[i]);
  XG.figura('lw-sombra-plano', {
    ini: p => ({ c1: p.ini[0], c2: p.ini[1] }),
    manijas: p => [{ k: 'c1', min: p.r[0], max: p.r[1], paso: 1, et: 'c₁, cuánto de u₁' }, { k: 'c2', min: p.r[0], max: p.r[1], paso: 1, et: 'c₂, cuánto de u₂' }],
    ok: (v, p) => v.c1 === cs(p)[0] && v.c2 === cs(p)[1],
    sol: p => ({ c1: cs(p)[0], c2: cs(p)[1] }),
    texto: p => `$\\hat{\\mathbf{y}} = ${cs(p)[0]}\\mathbf{u}_1 + ${cs(p)[1]}\\mathbf{u}_2 = ${vtex(yh(p, cs(p)))}$`,
    alto: () => 300,
    dib(v, K, p, f) {
      const e = Math.max(...[...p.y, ...yh(p, cs(p))].map(Math.abs)), C0 = LK.p3({ cx: 130, cy: 110, u: 105 / e, az: 25, el: 40 });
      // Se mira desde la base propia del plano (u₁/‖u₁‖, u₂/‖u₂‖, normal): W queda como piso y z se ve en vertical.
      const nr = a => { const m = Math.hypot(...a); return a.map(x => x / m); }, E1 = nr(p.u1), E2 = nr(p.u2);
      const E3 = nr([E1[1] * E2[2] - E1[2] * E2[1], E1[2] * E2[0] - E1[0] * E2[2], E1[0] * E2[1] - E1[1] * E2[0]]);
      const sz = dot(p.y, E3) < 0 ? -1 : 1, C = { ...C0, P: a => C0.P([dot(a, E1), dot(a, E2), sz * dot(a, E3)]) };
      const c = [v.c1, v.c2], Q = yh(p, c), S = yh(p, cs(p)), sc = (a, k) => a.map(x => x * k);
      const [k1, k2] = cs(p), lo = [Math.min(0, k1) - 0.7, Math.min(0, k2) - 0.7], hi = [Math.max(0, k1) + 0.7, Math.max(0, k2) + 0.7];
      const esq = (s1, s2) => C.P(yh(p, [s1, s2]));
      let h = K.p([esq(lo[0], lo[1]), esq(hi[0], lo[1]), esq(hi[0], hi[1]), esq(lo[0], hi[1])], 'fh')
        + LK.flecha3(K, C, [0, 0, 0], p.u1, 'lg', 'u₁') + LK.flecha3(K, C, [0, 0, 0], p.u2, 'lo', 'u₂')
        + LK.flecha3(K, C, [0, 0, 0], p.y, 'lf', 'y') + K.t(8, 18, `y = ${vtxt(p.y)}`, 's tf', 'start') + K.t(332, 18, 'W = gen{u₁, u₂}', 's tm', 'end');
      if (Q.some(x => x)) h += LK.flecha3(K, C, [0, 0, 0], Q, 'la');
      const a = C.P(p.y), b = C.P(Q), s = C.P(S);
      h += K.l(a[0], a[1], b[0], b[1], 'la d') + K.c(b[0], b[1], 4, 'fAi');
      return h + K.f(f, K.l(a[0], a[1], s[0], s[1], 'lo gr') + K.c(s[0], s[1], 5, 'fO')
        + K.t(8, 196, `ŷ = ${cs(p)[0]}u₁ + ${cs(p)[1]}u₂ = ${vtxt(S)}`, 's to', 'start') + K.t(332, 196, `z = y − ŷ = ${vtxt(p.y.map((x, i) => x - S[i]))}`, 's to', 'end'));
    },
    lee: (v, p) => `$${v.c1}\\mathbf{u}_1 + (${v.c2})\\mathbf{u}_2 = ${vtex(yh(p, [v.c1, v.c2]))}$`,
    aviso: (v, p) => {
      const [a, b] = cs(p);
      if (v.c1 === b && v.c2 === a && a !== b) return 'Cambiaste los coeficientes: el de u₁ es y·u₁ / u₁·u₁.';
      if (v.c1 === a) return 'c₁ ya está bien; c₂ es y·u₂ / u₂·u₂.';
      if (v.c2 === b) return 'c₂ ya está bien; c₁ es y·u₁ / u₁·u₁.';
      if (v.c1 === dot(p.y, p.u1) || v.c2 === dot(p.y, p.u2)) return 'Falta dividir el producto punto entre la norma al cuadrado del vector de la base.';
      return 'Ese punto del plano no es el más cercano a y: como u₁ ⊥ u₂, cada coeficiente sale de su propia sombra.';
    },
    bien: () => 'y = ŷ + z: ŷ está en el plano y z es perpendicular a él. Ningún punto del plano está más cerca de y.',
  });

  // ------------------------------------------------------- Gram-Schmidt en el plano: a v₂ se le quita su sombra sobre v₁
  // Se arrastra la punta de w₂ (empieza en v₂) hasta w₂ = v₂ − (v₂·v₁ / v₁·v₁) v₁.  v { x, y }   params { v1, v2, ini, B, px }
  const w2 = p => { const c = F(dot(p.v2, p.v1), dot(p.v1, p.v1)); return p.v2.map((x, i) => LK.F.val(LK.F.sub(x, LK.F.mul(c, p.v1[i])))); };
  XG.figura('lw-quita-sombra', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: p => [{ k: ['x', 'y'], min: [p.B.x0, p.B.y0], max: [p.B.x1, p.B.y1], paso: 1, rot: () => 'w₂',
      en: v => { const P = PL(p); return [P.X(v.x), P.Y(v.y)]; }, de: (x, y) => { const P = PL(p); return [(x - P.ox) / P.u, (P.oy - y) / P.u]; } }],
    ok: (v, p) => v.x === w2(p)[0] && v.y === w2(p)[1],
    sol: p => ({ x: w2(p)[0], y: w2(p)[1] }),
    texto: p => `$\\mathbf{w}_2 = \\mathbf{v}_2 - ${Fd(dot(p.v2, p.v1), dot(p.v1, p.v1))}\\,\\mathbf{v}_1 = ${vtex(w2(p))}$`,
    alto: altoPL, pie: 'Arrastra la punta de w₂.',
    dib(v, K, p, f) {
      const P = PL(p), O = [P.X(0), P.Y(0)], H = altoPL(p), c = dot(p.v2, p.v1) / dot(p.v1, p.v1), S = p.v1.map(x => x * c), W = w2(p);
      let h = LK.rejilla(K, P, { sin: true }) + recta(K, P, [0, 0], p.v1, 'lg') + LK.flecha(K, O[0], O[1], P.X(p.v1[0]), P.Y(p.v1[1]), 'lg', 'v₁', { lado: -1 })
        + LK.flecha(K, O[0], O[1], P.X(p.v2[0]), P.Y(p.v2[1]), 'lf', 'v₂');
      if (v.x || v.y) h += LK.flecha(K, O[0], O[1], P.X(v.x), P.Y(v.y), 'la') + K.l(P.X(v.x), P.Y(v.y), P.X(p.v2[0]), P.Y(p.v2[1]), 'lm d');
      return h + K.f(f, LK.flecha(K, O[0], O[1], P.X(S[0]), P.Y(S[1]), 'lg gr') + K.l(P.X(S[0]), P.Y(S[1]), P.X(p.v2[0]), P.Y(p.v2[1]), 'lo d')
        + LK.flecha(K, O[0], O[1], P.X(W[0]), P.Y(W[1]), 'lo gr') + recto(K, O, p.v1, W)
        + K.t(8, H - 10, `sombra de v₂ sobre v₁: ${Fd(dot(p.v2, p.v1), dot(p.v1, p.v1))}·v₁ = ${vtxt(S.map(x => Math.round(x * 1000) / 1000))}`, 's tg', 'start'));
    },
    lee: (v, p) => `$\\mathbf{w}_2 = ${vtex([v.x, v.y])}$: $\\mathbf{w}_2\\cdot\\mathbf{v}_1 = ${dot([v.x, v.y], p.v1)}$`,
    aviso: (v, p) => {
      const pe = dot([v.x, v.y], p.v1) === 0, r = [p.v2[0] - v.x, p.v2[1] - v.y], par = r[0] * p.v1[1] - r[1] * p.v1[0] === 0;
      if (!v.x && !v.y) return 'w₂ no puede ser el cero: Gram-Schmidt quita solo la sombra, y v₂ no está sobre la recta de v₁.';
      if (pe) return 'Es perpendicular a v₁, pero v₂ − w₂ no es un múltiplo de v₁: a v₂ solo se le quita su sombra sobre v₁.';
      if (par) return 'Le quitaste a v₂ un múltiplo de v₁, pero no el justo: a w₂ todavía le queda sombra sobre v₁.';
      return 'w₂ tiene que salir de v₂ restándole un múltiplo de v₁ y quedar a 90° de v₁.';
    },
    bien: () => 'w₂ = v₂ menos su sombra sobre v₁: queda a 90° de v₁ y genera, con v₁, el mismo plano.',
  });

  // ----------------------------------------------------------- Gram-Schmidt, tercer paso: dos sombras que se restan
  // w₁ ⊥ w₂ ya están; w₃ = v₃ − c₁w₁ − c₂w₂. Se arrastran c₁, c₂ y las tres componentes de w₃.  params { w1, w2, v3, extra }
  const t3 = p => {
    const c1 = F(dot(p.v3, p.w1), dot(p.w1, p.w1)), c2 = F(dot(p.v3, p.w2), dot(p.w2, p.w2));
    return { c1, c2, w3: p.v3.map((x, i) => LK.F.sub(LK.F.sub(x, LK.F.mul(c1, p.w1[i])), LK.F.mul(c2, p.w2[i]))) };
  };
  const metas3 = p => { const { c1, c2, w3 } = t3(p); return [ftxt(c1), ftxt(c2), ...w3.map(ftxt)]; };
  XG.rotula('lw-tercer-vector', {
    slots: () => [{ x: 64, y: 108, w: 56, h: 36 }, { x: 64, y: 156, w: 56, h: 36 }, { x: 296, y: 80, w: 52, h: 34 }, { x: 296, y: 122, w: 52, h: 34 }, { x: 296, y: 164, w: 52, h: 34 }],
    fichas: p => [...metas3(p), ...p.extra],
    metas: metas3,
    texto: p => { const { c1, c2, w3 } = t3(p); return `$c_1 = ${ftex(c1)}$, $c_2 = ${ftex(c2)}$, $\\mathbf{w}_3 = ${vtex(w3)}$`; },
    alto: () => 222,
    fondo(K, p, f) {
      const { w3 } = t3(p), W3 = LK.num([w3])[0], e = Math.max(...[...p.w1, ...p.w2, ...p.v3].map(Math.abs)), C = LK.p3({ cx: 178, cy: 128, u: 60 / e, az: 35, el: 22 });
      let h = K.t(8, 18, `w₁ = ${vtxt(p.w1)}   w₂ = ${vtxt(p.w2)}   v₃ = ${vtxt(p.v3)}`, 's tm', 'start')
        + K.t(8, 42, 'w₃ = v₃ − c₁w₁ − c₂w₂', 'ta', 'start') + K.t(8, 66, 'c = v₃·w / w·w', 's tm', 'start')
        + K.t(32, 113, 'c₁', 'tg', 'end') + K.t(32, 161, 'c₂', 'to', 'end') + K.t(264, 127, 'w₃ =', 'tm', 'end')
        + K.pl([[276, 58], [270, 58], [270, 186], [276, 186]], 'lk-cb') + K.pl([[316, 58], [322, 58], [322, 186], [316, 186]], 'lk-cb')
        + LK.ejes3(K, C, e * 0.8) + LK.flecha3(K, C, [0, 0, 0], p.w1, 'lg', 'w₁') + LK.flecha3(K, C, [0, 0, 0], p.w2, 'lo', 'w₂') + LK.flecha3(K, C, [0, 0, 0], p.v3, 'lf', 'v₃');
      return h + K.f(f, LK.flecha3(K, C, [0, 0, 0], W3, 'la gr', 'w₃') + K.t(8, 214, 'w₃·w₁ = 0 y w₃·w₂ = 0: los tres son ortogonales', 's to', 'start'));
    },
    aviso: (q, p) => {
      const m = metas3(p), i = m.findIndex((x, k) => q[k][0] !== x), g = q[i][0];
      if (i === 0 && g === String(dot(p.v3, p.w1)) || i === 1 && g === String(dot(p.v3, p.w2))) return 'Ese es el producto punto: falta dividirlo entre w·w.';
      if (i < 2) return `c${i ? '₂' : '₁'} es la sombra de v₃ sobre w${i ? '₂' : '₁'}: v₃·w / w·w.`;
      return 'Resta componente a componente: w₃ = v₃ − c₁w₁ − c₂w₂. Comprueba que dé cero con w₁ y con w₂.';
    },
    bien: () => 'A v₃ se le quitaron sus sombras sobre w₁ y sobre w₂: w₃ es ortogonal a los dos.',
  });

  // ------------------------------------------------------------------- A = QR: R guarda las sombras y las longitudes
  // A de dos columnas (Gram-Schmidt sale con fracciones exactas); se arrastran r₁₁, r₁₂ y r₂₂.  params { A, extra }
  const qr = p => {
    const a1 = p.A.map(r => r[0]), a2 = p.A.map(r => r[1]), n1 = Math.round(Math.sqrt(dot(a1, a1))), q1 = a1.map(x => F(x, n1));
    const r12 = LK.dot(q1, a2), w = a2.map((x, i) => LK.F.sub(x, LK.F.mul(r12, q1[i]))), n2 = Math.round(Math.sqrt(LK.F.val(LK.dot(w, w))));
    return { n1, r12, n2, Q: q1.map((x, i) => [x, LK.F.div(w[i], n2)]) };
  };
  const metasQR = p => { const r = qr(p); return [String(r.n1), ftxt(r.r12), String(r.n2)]; };
  XG.rotula('lw-arma-qr', {
    slots: () => [{ x: 271, y: 66, w: 36, h: 34 }, { x: 311, y: 66, w: 36, h: 34 }, { x: 311, y: 106, w: 36, h: 34 }],
    fichas: p => [...metasQR(p), ...p.extra],
    metas: metasQR,
    texto: p => { const r = qr(p); return `$R = \\begin{bmatrix} ${r.n1} & ${ftex(r.r12)} \\\\ 0 & ${r.n2} \\end{bmatrix}$`; },
    alto: () => 214,
    fondo(K, p, f) {
      const r = qr(p), m = p.A.length, top = 40;
      let h = LK.mat(K, 34, top, p.A, { et: 'A =', h: 26 }) + K.t(104, top + 13 * m + 9, '=', 'tm') + LK.mat(K, 120, top, r.Q, { h: 26, col: j => (j ? 'fho' : 'fhg') })
        + LK.mat(K, 244, 44, [[' ', ' '], [0, ' ']], { w: 40, h: 40 }) + K.t(244, 34, 'R', 'tm', 'start') + K.t(8, 18, 'Q tiene columnas ortonormales; R es triangular', 's tm', 'start');
      return h + K.f(f, K.t(8, 166, `r₁₁ = ‖a₁‖ = ${r.n1}   r₁₂ = q₁·a₂ = ${ftxt(r.r12)}`, 's tg', 'start') + K.t(8, 186, `r₂₂ = ‖a₂ − r₁₂q₁‖ = ${r.n2}`, 's to', 'start')
        + K.t(8, 206, 'R = QᵀA: cada entrada es qᵢ·aⱼ', 's ta', 'start'));
    },
    aviso: (q, p) => {
      const r = qr(p), m = metasQR(p), i = m.findIndex((x, k) => q[k][0] !== x), g = q[i][0], a1 = p.A.map(x => x[0]), a2 = p.A.map(x => x[1]);
      if ((i === 0 && g === String(r.n1 * r.n1)) || (i === 2 && g === String(r.n2 * r.n2))) return 'Esa es la norma al cuadrado: en R va la longitud misma.';
      if (i === 1 && g === String(dot(a1, a2))) return 'r₁₂ usa el vector unitario q₁, no a₁: es q₁·a₂.';
      return i === 1 ? 'r₁₂ es la sombra de a₂ sobre q₁: el producto punto q₁·a₂.' : 'En la diagonal de R van las longitudes de lo que Gram-Schmidt deja en cada paso.';
    },
    bien: () => 'A = QR: R guarda la longitud de cada paso de Gram-Schmidt y la sombra que se quitó.',
  });

  // --------------------------------------------------------------- la receta de Gram-Schmidt, renglón por renglón
  // Tres lugares (w₁, w₂, w₃) y fichas con fórmulas; p(v, w) = (v·w / w·w) w es la sombra de v sobre w.  params { metas, fichas }
  XG.rotula('lw-receta-gs', {
    slots: () => [0, 1, 2].map(i => ({ x: 196, y: 82 + i * 52, w: 264, h: 40 })),
    fichas: p => [...p.metas, ...p.fichas], metas: p => p.metas,
    texto: p => p.metas.map((m, i) => `w${'₁₂₃'[i]} = ${m}`).join('; '),
    alto: () => 250,
    fondo(K, p, f) {
      let h = K.t(8, 20, 'p(v, w) = (v·w / w·w) w   es la sombra de v sobre w', 's tm', 'start') + K.t(8, 40, `${p.dato}`, 's ta', 'start');
      [0, 1, 2].forEach(i => { h += K.t(58, 87 + i * 52, `w${'₁₂₃'[i]} =`, 'tm', 'end'); });
      return h + K.f(f, K.t(8, 242, 'cada w nuevo resta sus sombras sobre los w anteriores', 's to', 'start'));
    },
    aviso: (q, p) => {
      const i = p.metas.findIndex((m, k) => q[k][0] !== m), g = q[i][0];
      return p.trampas?.[g] || (i === 0 ? 'El primer vector se queda como está.' : 'A cada vector nuevo se le restan sus sombras sobre los w que ya están ortogonalizados.');
    },
    bien: () => 'Se resta la sombra sobre cada w anterior, que ya son ortogonales entre sí: por eso basta restar una por una.',
  });

  // ------------------------------------------ en movimiento: una gota cae a 90° desde y hasta el plano W (n·x = 0)
  // tiro { q, n, y }: la distancia es |n·y| / ‖n‖ (entera). Se fija la distancia y al soltar cae la gota a lo largo de la normal.
  const dist = t => Math.abs(dot(t.n, t.y)) / Math.sqrt(dot(t.n, t.n));
  XG.tiros('lw-cae-sombra', {
    perilla: () => ({ et: 'd: largo de la caída hasta el plano', min: 0, max: 6, cara: v => v, lee: v => `d = ${v}` }),
    meta: t => Math.round(dist(t)), alto: 210, ms: 1700, pie: 'Fija la distancia y suelta la gota.',
    dib(t, v, K, p, f) {
      // Se dibuja en la base propia del plano (b₁, b₂, n̂): W queda como piso y la gota cae en vertical.
      const nn = Math.sqrt(dot(t.n, t.n)), sg0 = dot(t.n, t.y) < 0 ? -1 : 1, un = t.n.map(x => sg0 * x / nn), D = dist(t);
      const [b1, b2] = LK.num(LK.gs(LK.nulo([t.n]))).map(b => { const m = Math.hypot(...b); return b.map(x => x / m); });
      const Y = [dot(t.y, b1), dot(t.y, b2), D], L = Math.max(3, Math.abs(Y[0]) + 1, Math.abs(Y[1]) + 1);
      const C = LK.p3({ cx: 170, cy: 150, u: Math.min(24, 104 / L), az: 35, el: 26 });
      let h = LK.plano3(K, C, [1, 0, 0], [0, 1, 0], [0, 0, 0], 'fh', L)
        + LK.flecha3(K, C, [-(Y[0] < 0 ? -1 : 1) * (L - 1), -(Y[1] < 0 ? -1 : 1) * (L - 1), 0], [-(Y[0] < 0 ? -1 : 1) * (L - 1), -(Y[1] < 0 ? -1 : 1) * (L - 1), 2], 'lo', 'n̂') + K.c(...C.P(Y), 6, 'fF') + K.t(C.P(Y)[0] + 10, C.P(Y)[1] - 6, 'y', 'tf', 'start')
        + K.t(8, 18, `W: ${eq3(t.n)}`, 's tm', 'start');
      if (v == null) return h;
      const g = Math.min(1, f * 1.3), q = [Y[0], Y[1], D - v * g], a = C.P(Y), bq = C.P(q), bien = v === Math.round(D);
      h += K.l(a[0], a[1], bq[0], bq[1], 'la d') + K.c(bq[0], bq[1], 6, f >= 1 ? (bien ? 'fO' : 'fF') : 'fAi');
      const s = C.P([Y[0], Y[1], 0]);
      return h + K.f(f * 3 - 2, K.c(s[0], s[1], 4, 'fO') + K.t(332, 18, `distancia = |n·y| / ‖n‖ = ${Math.round(D)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => (v > dist(t) ? `Con d = ${v} la gota atraviesa el plano: la distancia es menor.` : `Con d = ${v} la gota se queda en el aire, antes de tocar el plano.`),
    cuenta: t => `$d = \\tfrac{|\\mathbf{n}\\cdot\\mathbf{y}|}{\\|\\mathbf{n}\\|} = \\tfrac{${Math.abs(dot(t.n, t.y))}}{${Math.round(Math.sqrt(dot(t.n, t.n)))}} = ${Math.round(dist(t))}$`,
  });
})();
