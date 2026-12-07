// Álgebra Lineal · juegos de la lección lin-32 «Complemento ortogonal y bases ortonormales» (spec 2026-12-07-curso-algebra-lineal).
// W⊥ como lo que hace ángulo recto con todo W, (Fil A)⊥ = Nul A, coordenadas en una base ortogonal con productos punto y matrices
// ortogonales. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros), dibujados con LK y las piezas XPK.
(() => {
  const { F, ftxt, ftex, menos } = LK;
  const sg = n => menos(n);
  const pt = x => { const s = typeof x === "object" ? ftxt(x) : sg(x); return s.startsWith("−") ? `(${s})` : s; };   // factor con paréntesis si es negativo
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  // Trozo de la recta p + t·d que cabe en el cuadro del plano P (en unidades) → [[x, y], [x, y]] o null.
  function trozo(P, p, d) {
    let t0 = -1e9, t1 = 1e9;
    for (const [i, lo, hi] of [[0, P.x0, P.x1], [1, P.y0, P.y1]]) {
      if (Math.abs(d[i]) < 1e-12) { if (p[i] < lo || p[i] > hi) return null; continue; }
      const a = (lo - p[i]) / d[i], b = (hi - p[i]) / d[i];
      t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b));
    }
    return t1 > t0 ? [[p[0] + t0 * d[0], p[1] + t0 * d[1]], [p[0] + t1 * d[0], p[1] + t1 * d[1]]] : null;
  }
  const recta = (K, P, p, d, cls) => { const s = trozo(P, p, d); return s ? K.l(P.X(s[0][0]), P.Y(s[0][1]), P.X(s[1][0]), P.Y(s[1][1]), cls) : ''; };
  // Marca de ángulo recto en el punto O (píxeles) entre las direcciones a y b (en unidades del plano).
  const recto = (K, O, a, b, s = 9) => {
    const ua = [a[0] / Math.hypot(...a), -a[1] / Math.hypot(...a)], ub = [b[0] / Math.hypot(...b), -b[1] / Math.hypot(...b)];
    return K.pl([[O[0] + ua[0] * s, O[1] + ua[1] * s], [O[0] + (ua[0] + ub[0]) * s, O[1] + (ua[1] + ub[1]) * s], [O[0] + ub[0] * s, O[1] + ub[1] * s]], 'lm');
  };
  const par = b => (b < 0 ? `(${b})` : `${b}`);
  // c₁u₁ + c₂u₂ en TeX, con los signos en su sitio.
  const comb = (c1, c2) => `${c1}\\mathbf{u}_1 ${c2 < 0 ? '-' : '+'} ${Math.abs(c2)}\\mathbf{u}_2`;
  const vtex = v => `(${v.map(x => (typeof x === 'object' ? ftex(x) : x)).join(', ')})`;
  const vtxt = v => `(${v.map(x => (typeof x === 'object' ? ftxt(x) : sg(x))).join(', ')})`;

  // ------------------------------------------------------------------- W⊥ de una recta del plano: un vector a 90°
  // W = gen{w} es una recta por el origen; se arrastra la punta de v hasta que v sea ortogonal a W (y no sea el cero).
  //   v { x, y }   params { w: [a, b], ini: [x, y], sol: [x, y] (ortogonal a w) }
  const PR = LK.plano({ x0: -6, x1: 6, y0: -4, y1: 4 }, 170, 122, 22);
  XG.figura('lw-recta-perpendicular', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-6, -4], max: [6, 4], paso: 1, rot: () => 'v', en: v => [PR.X(v.x), PR.Y(v.y)], de: (x, y) => [(x - PR.ox) / PR.u, (PR.oy - y) / PR.u] }],
    ok: (v, p) => (v.x || v.y) && dot([v.x, v.y], p.w) === 0,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$\\mathbf{v} = ${vtex(p.sol)}$ (o cualquier múltiplo no nulo)`,
    alto: () => 244, pie: 'Arrastra la punta de v.',
    dib(v, K, p, f) {
      const w = p.w, d = dot([v.x, v.y], w), O = [PR.X(0), PR.Y(0)];
      let h = LK.rejilla(K, PR) + recta(K, PR, [0, 0], w, 'lg gr') + K.t(8, 16, `W = gen{w},  w = ${vtxt(w)}`, 's tg', 'start')
        + LK.flecha(K, O[0], O[1], PR.X(w[0]), PR.Y(w[1]), 'lg', 'w', { lado: -1 });
      if (v.x || v.y) h += LK.flecha(K, O[0], O[1], PR.X(v.x), PR.Y(v.y), 'la', 'v');
      const perp = [-w[1], w[0]];
      return h + K.f(f, recta(K, PR, [0, 0], perp, 'lo d') + K.t(332, 16, `W⊥: la recta a 90°`, 's to', 'end')
        + (v.x || v.y ? K.t(170, 236, `v·w = ${pt(w[0])}·${pt(v.x)} + ${pt(w[1])}·${pt(v.y)} = ${sg(d)}`, `s ${d === 0 ? 'to' : 'tf'}`) : '')
        + (d === 0 && (v.x || v.y) ? recto(K, O, w, [v.x, v.y]) : ''));
    },
    lee: (v, p) => `$\\mathbf{v}\\cdot\\mathbf{w} = ${p.w[0]} \\cdot ${par(v.x)} + ${par(p.w[1])} \\cdot ${par(v.y)} =${dot([v.x, v.y], p.w)}$`,
    aviso: (v, p) => (!v.x && !v.y ? 'El vector cero es ortogonal a todo, pero no muestra la recta W⊥: sepáralo del origen.'
      : v.x * p.w[1] - v.y * p.w[0] === 0 ? 'Ese vector está dentro de W: es paralelo a w, no perpendicular.'
        : `El producto punto da ${sg(dot([v.x, v.y], p.w))}, no cero: v todavía no forma ángulo recto con w.`),
    bien: () => 'v·w = 0: v está en W⊥, la recta perpendicular a W. Todos sus múltiplos también.',
  });

  // ----------------------------------------------------------------------------------------- (Fil A)⊥ = Nul A
  // A es 2×3 de rango 2 (la última columna es libre); n = (n₁, n₂, 1) tiene que hacer cero el producto con cada fila.
  //   params { A, extra: [fichas que sobran] }
  const nul = p => LK.nulo(p.A)[0];
  XG.rotula('lw-nulo-filas', {
    slots: () => [{ x: 236, y: 52, w: 52, h: 36 }, { x: 236, y: 96, w: 52, h: 36 }, { x: 298, y: 190, w: 52, h: 34 }],
    fichas: p => [...nul(p).slice(0, 2).map(ftxt), String(3 - LK.rango(p.A)), ...p.extra],
    metas: p => [...nul(p).slice(0, 2).map(ftxt), String(3 - LK.rango(p.A))],
    texto: p => `$\\mathbf{n} = ${vtex(nul(p))}$; $\\dim (\\operatorname{Fil} A)^{\\perp} = ${3 - LK.rango(p.A)}$`,
    alto: () => 214,
    fondo(K, p, f) {
      const n = nul(p);
      let h = LK.mat(K, 52, 46, p.A, { et: 'A =', fila: i => (f > 0.5 ? (i ? 'fhg' : 'fh') : '') })
        + K.t(8, 22, 'filas de A', 's tm', 'start') + K.t(200, 22, 'n, ortogonal a cada fila', 's tm', 'start');
      h += K.pl([[214, 30], [208, 30], [208, 162], [214, 162]], 'lk-cb') + K.pl([[258, 30], [264, 30], [264, 162], [258, 162]], 'lk-cb')
        + K.t(236, 145, '1', '') + K.t(198, 101, 'n =', 'tm', 'end');
      h += K.t(268, 195, 'dim (Fil A)⊥ =', 's tm', 'end');
      return h + K.f(f, p.A.map((r, i) => K.t(8, 136 + i * 20, `fila ${i + 1} · n = ${r.map((a, j) => `${pt(a)}·${pt(n[j])}`).join(' + ')} = 0`, `s ${i ? 'tg' : 'ta'}`, 'start')).join(''));
    },
    aviso: (q, p) => {
      const m = [...nul(p).slice(0, 2).map(ftxt), String(3 - LK.rango(p.A))], i = m.findIndex((x, k) => q[k][0] !== x);
      if (i === 2) return 'Cuenta las variables libres: la dimensión de Nul A es 3 menos el rango de A.';
      if (q[i][0] === ftxt(LK.F.neg(nul(p)[i]))) return 'Ese número tiene el signo cambiado: revisa el producto con cada fila.';
      return 'Con ese número algún producto fila · n no da cero: n tiene que ser ortogonal a las dos filas.';
    },
    bien: () => 'n es ortogonal a cada fila, luego a todo Fil A: el complemento ortogonal de Fil A es Nul A.',
  });

  // -------------------------------------------------- coordenadas en una base ortogonal: cada una es una sombra aparte
  // Base ortogonal {u₁, u₂}; se arrastra el punto c₁u₁ + c₂u₂ por su rejilla oblicua hasta y.
  //   v { c1, c2 }   params { u1, u2, c: [c₁, c₂], ini: [c₁, c₂], r1: [min, max], r2: [min, max], B, px }
  const PO = p => LK.plano(p.B, 170, 16 + p.B.y1 * p.px, p.px);
  const yv = p => [p.c[0] * p.u1[0] + p.c[1] * p.u2[0], p.c[0] * p.u1[1] + p.c[1] * p.u2[1]];
  XG.figura('lw-coordenadas-ortogonales', {
    ini: p => ({ c1: p.ini[0], c2: p.ini[1] }),
    manijas: p => [{ k: ['c1', 'c2'], min: [p.r1[0], p.r2[0]], max: [p.r1[1], p.r2[1]], paso: 1,
      en: v => { const P = PO(p); return [P.X(v.c1 * p.u1[0] + v.c2 * p.u2[0]), P.Y(v.c1 * p.u1[1] + v.c2 * p.u2[1])]; },
      de: (x, y) => { const P = PO(p), q = [(x - P.ox) / P.u, (P.oy - y) / P.u]; return [dot(q, p.u1) / dot(p.u1, p.u1), dot(q, p.u2) / dot(p.u2, p.u2)]; } }],
    ok: (v, p) => v.c1 === p.c[0] && v.c2 === p.c[1],
    sol: p => ({ c1: p.c[0], c2: p.c[1] }),
    texto: p => `$c_1 = ${p.c[0]}$ y $c_2 = ${p.c[1]}$: $\\mathbf{y} = ${comb(p.c[0], p.c[1])}$`,
    alto: p => 16 + (p.B.y1 - p.B.y0) * p.px + 40,
    pie: 'Arrastra el punto por la rejilla de la base.',
    dib(v, K, p, f) {
      const P = PO(p), Y = yv(p), O = [P.X(0), P.Y(0)], H = 16 + (P.y1 - P.y0) * P.u;
      let h = LK.rejilla(K, P, { sin: true });
      for (let k = p.r1[0]; k <= p.r1[1]; k++) h += recta(K, P, [k * p.u1[0], k * p.u1[1]], p.u2, 'lm d');
      for (let k = p.r2[0]; k <= p.r2[1]; k++) h += recta(K, P, [k * p.u2[0], k * p.u2[1]], p.u1, 'lm d');
      h += LK.flecha(K, O[0], O[1], P.X(p.u1[0]), P.Y(p.u1[1]), 'lg', 'u₁') + LK.flecha(K, O[0], O[1], P.X(p.u2[0]), P.Y(p.u2[1]), 'lo', 'u₂', { lado: -1 })
        + K.c(P.X(Y[0]), P.Y(Y[1]), 6, 'fF') + K.t(P.X(Y[0]) + 10, P.Y(Y[1]) - 8, 'y', 'tf', 'start');
      const q = [v.c1 * p.u1[0] + v.c2 * p.u2[0], v.c1 * p.u1[1] + v.c2 * p.u2[1]];
      if (q[0] || q[1]) h += LK.flecha(K, O[0], O[1], P.X(q[0]), P.Y(q[1]), 'la');
      const s1 = [p.c[0] * p.u1[0], p.c[0] * p.u1[1]], s2 = [p.c[1] * p.u2[0], p.c[1] * p.u2[1]];
      const d1 = dot(Y, p.u1), d2 = dot(Y, p.u2), n1 = dot(p.u1, p.u1), n2 = dot(p.u2, p.u2);
      return h + K.f(f, recta(K, P, [0, 0], p.u1, 'lg') + recta(K, P, [0, 0], p.u2, 'lo')
        + K.l(P.X(Y[0]), P.Y(Y[1]), P.X(s1[0]), P.Y(s1[1]), 'lg d') + K.l(P.X(Y[0]), P.Y(Y[1]), P.X(s2[0]), P.Y(s2[1]), 'lo d')
        + K.c(P.X(s1[0]), P.Y(s1[1]), 4, 'fG') + K.c(P.X(s2[0]), P.Y(s2[1]), 4, 'fO')
        + K.t(8, H + 4, `c₁ = y·u₁ / u₁·u₁ = ${sg(d1)}/${n1} = ${ftxt(F(d1, n1))}`, 's tg', 'start')
        + K.t(8, H + 22, `c₂ = y·u₂ / u₂·u₂ = ${sg(d2)}/${n2} = ${ftxt(F(d2, n2))}`, 's to', 'start'));
    },
    lee: (v, p) => `$${comb(v.c1, v.c2)} = ${vtex([v.c1 * p.u1[0] + v.c2 * p.u2[0], v.c1 * p.u1[1] + v.c2 * p.u2[1]])}$`,
    aviso: (v, p) => (v.c1 === p.c[1] && v.c2 === p.c[0] ? 'Cambiaste el orden: la coordenada de u₁ es la sombra de y sobre u₁, y la de u₂, sobre u₂.'
      : v.c1 === p.c[0] ? 'c₁ ya está bien; ahora c₂ = y·u₂ / u₂·u₂.' : v.c2 === p.c[1] ? 'c₂ ya está bien; ahora c₁ = y·u₁ / u₁·u₁.'
        : 'La punta no cae en y. En una base ortogonal cada coordenada sale sola: c₁ = y·u₁ / u₁·u₁.'),
    bien: () => 'Base ortogonal: cada coordenada es un producto punto dividido, sin resolver ningún sistema.',
  });

  // ----------------------------------------------------------------------- normalizar: dividir entre la norma
  // u en ℝ³ con norma entera; se arrastran ‖u‖ y las tres componentes de q = u / ‖u‖.  params { u, extra }
  const nrm = u => Math.round(Math.sqrt(dot(u, u)));
  XG.rotula('lw-normaliza', {
    slots: () => [{ x: 296, y: 30, w: 56, h: 34 }, { x: 290, y: 88, w: 56, h: 34 }, { x: 290, y: 130, w: 56, h: 34 }, { x: 290, y: 172, w: 56, h: 34 }],
    fichas: p => [String(nrm(p.u)), ...p.u.map(x => ftxt(F(x, nrm(p.u)))), ...p.extra],
    metas: p => [String(nrm(p.u)), ...p.u.map(x => ftxt(F(x, nrm(p.u))))],
    texto: p => `$\\|\\mathbf{u}\\| = ${nrm(p.u)}$ y $\\mathbf{q} = ${vtex(p.u.map(x => F(x, nrm(p.u))))}$`,
    alto: () => 200,
    fondo(K, p, f) {
      const n = nrm(p.u), q = p.u.map(x => x / n), e = Math.max(...p.u.map(Math.abs)), C = LK.p3({ cx: 92, cy: 128, u: 66 / e, az: 35, el: 22 });
      let h = LK.ejes3(K, C, e + 0.6) + LK.flecha3(K, C, [0, 0, 0], p.u, 'la', 'u')
        + K.t(8, 18, `u = ${vtxt(p.u)}`, 's ta', 'start') + K.t(262, 35, '‖u‖ =', 'tm', 'end') + K.t(256, 135, 'q =', 'tm', 'end')
        + K.pl([[268, 66], [262, 66], [262, 194], [268, 194]], 'lk-cb') + K.pl([[312, 66], [318, 66], [318, 194], [312, 194]], 'lk-cb');
      const O = C.P([0, 0, 0]);
      return h + K.f(f, `<circle class="xl ls d" cx="${XPK.n(O[0])}" cy="${XPK.n(O[1])}" r="${XPK.n(C.u)}"/>` + LK.flecha3(K, C, [0, 0, 0], q, 'lo gr', 'q', { lado: -1 })
        + K.t(8, 194, `‖q‖ = 1`, 's to', 'start'));
    },
    aviso: (q, p) => {
      const n = nrm(p.u), m = [String(n), ...p.u.map(x => ftxt(F(x, n)))], i = m.findIndex((x, k) => q[k][0] !== x), g = q[i][0];
      if (i === 0) return g === String(n * n) ? 'Esa es la suma de los cuadrados: la norma es su raíz cuadrada.' : 'La norma es la raíz de la suma de los cuadrados de las componentes.';
      if (g === ftxt(F(p.u[i - 1], n * n))) return 'Dividiste entre ‖u‖²: para normalizar se divide entre ‖u‖.';
      return 'Cada componente de q es la misma de u dividida entre la norma ‖u‖.';
    },
    bien: () => 'q apunta como u y mide 1: es un vector unitario, listo para una base ortonormal.',
  });

  // ------------------------------------------------------------------ matriz ortogonal: la segunda columna
  // Q tiene columnas q₁ (dada) y q₂ (se arrastra, en pasos de 1/den). Q es ortogonal si QᵀQ = I.
  //   v { a, b } (q₂ = (a, b)/den)   params { q1: [a, b], den, ini: [a, b], sol: [a, b] }
  const QU = 15.2, QO = [170, 114];
  XG.figura('lw-columna-ortogonal', {
    ini: p => ({ a: p.ini[0], b: p.ini[1] }),
    manijas: p => [{ k: ['a', 'b'], min: [-p.den, -p.den], max: [p.den, p.den], paso: 1, rot: () => 'q₂', en: v => [QO[0] + v.a * QU * 5 / p.den, QO[1] - v.b * QU * 5 / p.den],
      de: (x, y) => [(x - QO[0]) / QU / 5 * p.den, (QO[1] - y) / QU / 5 * p.den] }],
    ok: (v, p) => dot([v.a, v.b], p.q1) === 0 && v.a * v.a + v.b * v.b === p.den * p.den,
    sol: p => ({ a: p.sol[0], b: p.sol[1] }),
    texto: p => `$\\mathbf{q}_2 = ${vtex(p.sol.map(x => F(x, p.den)))}$`,
    alto: () => 290, pie: 'Arrastra la punta de q₂.',
    dib(v, K, p, f) {
      const s = QU * 5 / p.den, X = a => QO[0] + a * s, Yp = b => QO[1] - b * s, R = QU * 5;
      let h = `<circle class="xl ls" cx="${QO[0]}" cy="${QO[1]}" r="${R}"/>` + K.l(QO[0] - R - 10, QO[1], QO[0] + R + 10, QO[1], 'lm') + K.l(QO[0], QO[1] - R - 10, QO[0], QO[1] + R + 10, 'lm')
        + K.t(QO[0] + R + 4, QO[1] - 6, '1', 's tm', 'start') + K.t(8, 18, 'circunferencia de radio 1', 's tm', 'start');
      h += LK.flecha(K, QO[0], QO[1], X(p.q1[0]), Yp(p.q1[1]), 'lg', 'q₁');
      if (v.a || v.b) h += LK.flecha(K, QO[0], QO[1], X(v.a), Yp(v.b), 'la');
      const Q = [[F(p.q1[0], p.den), F(v.a, p.den)], [F(p.q1[1], p.den), F(v.b, p.den)]], QtQ = LK.mul(LK.T(Q), Q), id = QtQ.every((r, i) => r.every((x, j) => LK.F.eq(x, i === j ? 1 : 0)));
      h += LK.mat(K, 48, 232, Q, { et: 'Q =', col: j => (j ? 'fh' : 'fhg') });
      return h + K.f(f, K.p([[X(0), Yp(0)], [X(p.q1[0]), Yp(p.q1[1])], [X(p.q1[0] + v.a), Yp(p.q1[1] + v.b)], [X(v.a), Yp(v.b)]], id ? 'fo' : 'ff')
        + LK.mat(K, 226, 232, QtQ, { et: 'QᵀQ =', cls: () => (id ? 'to' : 'tf') }));
    },
    lee: (v, p) => `$\\mathbf{q}_1\\cdot\\mathbf{q}_2 = ${ftex(F(dot([v.a, v.b], p.q1), p.den * p.den))}$ y $\\|\\mathbf{q}_2\\|^2 = ${ftex(F(v.a * v.a + v.b * v.b, p.den * p.den))}$`,
    aviso: (v, p) => {
      const pe = dot([v.a, v.b], p.q1) === 0, un = v.a * v.a + v.b * v.b === p.den * p.den;
      return !v.a && !v.b ? 'q₂ no puede ser el cero: una columna de Q tiene que medir 1.' : pe ? 'Es perpendicular a q₁, pero no mide 1: en QᵀQ la diagonal no da 1.'
        : un ? 'Mide 1, pero no es perpendicular a q₁: QᵀQ tiene algo fuera de la diagonal.' : 'q₂ ni mide 1 ni es perpendicular a q₁.';
    },
    bien: () => 'Columnas unitarias y perpendiculares: QᵀQ = I. El cuadrado unidad sigue siendo un cuadrado del mismo tamaño.',
  });

  // ------------------------------------------------------------------ el complemento de una recta de ℝ³ es un plano
  // W = gen{d} con d = (1, d₂, d₃); W⊥: x + a·y + b·z = 0. Se arrastran a, b y la dimensión de W⊥.  params { d, extra }
  XG.rotula('lw-plano-complemento', {
    slots: () => [{ x: 292, y: 70, w: 56, h: 36 }, { x: 292, y: 116, w: 56, h: 36 }, { x: 292, y: 168, w: 56, h: 36 }],
    fichas: p => [ftxt(p.d[1]), ftxt(p.d[2]), '2', ...p.extra],
    metas: p => [ftxt(p.d[1]), ftxt(p.d[2]), '2'],
    texto: p => `$W^{\\perp}: x ${p.d[1] < 0 ? '-' : '+'} ${Math.abs(p.d[1])}y ${p.d[2] < 0 ? '-' : '+'} ${Math.abs(p.d[2])}z = 0$, de dimensión 2`,
    alto: () => 214,
    fondo(K, p, f) {
      const e = Math.max(...p.d.map(Math.abs)), C = LK.p3({ cx: 92, cy: 118, u: 52 / e, az: 35, el: 22 }), [b1, b2] = LK.num(LK.gs(LK.nulo([p.d])));
      const g = v => { const n = Math.hypot(...v); return v.map(x => x / n * e * 0.9); };
      let h = K.t(8, 18, `W = gen{d},  d = ${vtxt(p.d)}`, 's ta', 'start') + K.t(196, 40, 'W⊥:  x + a·y + b·z = 0', 's tm', 'start')
        + K.t(258, 75, 'a =', 'tm', 'end') + K.t(258, 121, 'b =', 'tm', 'end') + K.t(258, 173, 'dim W⊥ =', 'tm', 'end')
        + K.f(f, LK.plano3(K, C, g(b1), g(b2), [0, 0, 0], 'fo', 1))
        + LK.ejes3(K, C, e + 0.5) + LK.recta3(K, C, [0, 0, 0], p.d, -1.2, 1.2, 'la gr') + LK.flecha3(K, C, [0, 0, 0], p.d, 'la', 'd');
      return h + K.f(f, K.t(8, 206, 'el plano W⊥ hace 90° con la recta W', 's to', 'start'));
    },
    aviso: (q, p) => {
      const m = [ftxt(p.d[1]), ftxt(p.d[2]), '2'], i = m.findIndex((x, k) => q[k][0] !== x);
      if (i === 2) return q[2][0] === '1' ? 'Uno es la dimensión de W, la recta. El complemento ocupa lo que queda de ℝ³: 3 − 1.' : 'En ℝ³, dim W + dim W⊥ = 3, y W es una recta.';
      return 'W⊥ son los x con d·x = 0: los coeficientes del plano son las componentes de d.';
    },
    bien: () => 'W⊥ = {x : d·x = 0}: el plano que tiene a d como vector normal. dim W + dim W⊥ = 1 + 2 = 3.',
  });

  // ------------------------------------------------- en movimiento: un robot recorre la coordenada c sobre u
  // tiro { q, u, y, u2 }: c = y·u / u·u (entero). Al soltar, el robot avanza c veces u y cae la sombra de y.
  const PT = LK.plano({ x0: -8, x1: 8, y0: -3, y1: 7 }, 170, 140, 18);
  const coef = t => dot(t.y, t.u) / dot(t.u, t.u);
  XG.tiros('lw-lanza-coordenada', {
    perilla: () => ({ et: 'c: cuántas veces u avanza el robot', min: 0, max: 6, cara: v => v, lee: v => `c = ${v}` }),
    meta: t => coef(t), alto: 196, ms: 1600, pie: 'Fija la coordenada c y suelta.',
    dib(t, v, K, p, f) {
      const O = [PT.X(0), PT.Y(0)];
      let h = LK.rejilla(K, PT, { sin: true }) + recta(K, PT, [0, 0], t.u, 'lg') + recta(K, PT, [0, 0], t.u2, 'lo d');
      for (let k = 1; k <= 6; k++) { const q = [PT.X(k * t.u[0]), PT.Y(k * t.u[1])]; if (q[0] > 4 && q[0] < 336 && q[1] > 4 && q[1] < 192) h += K.c(q[0], q[1], 2.5, 'fG') + K.t(q[0] + 2, q[1] + 15, k, 's tm'); }
      h += LK.flecha(K, O[0], O[1], PT.X(t.u[0]), PT.Y(t.u[1]), 'lg', 'u') + K.c(PT.X(t.y[0]), PT.Y(t.y[1]), 6, 'fF') + K.t(PT.X(t.y[0]) + 10, PT.Y(t.y[1]) - 8, 'y', 'tf', 'start');
      if (v == null) return h;
      const g = Math.min(1, f * 1.4), R = [v * t.u[0] * g, v * t.u[1] * g], c = coef(t), S = [c * t.u[0], c * t.u[1]], bien = v === c;
      h += K.c(PT.X(R[0]), PT.Y(R[1]), 7, f >= 1 ? (bien ? 'fO' : 'fF') : 'fAi');
      return h + K.f(f * 3 - 2, K.l(PT.X(t.y[0]), PT.Y(t.y[1]), PT.X(S[0]), PT.Y(S[1]), 'lf d') + K.c(PT.X(S[0]), PT.Y(S[1]), 4, 'fF')
        + K.t(332, 16, `sombra de y: c = ${c}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => (v > coef(t) ? `Con c = ${v} el robot se pasa de la sombra de y sobre la recta de u.` : `Con c = ${v} el robot se queda antes de la sombra de y.`),
    cuenta: t => `$c = \\tfrac{\\mathbf{y}\\cdot\\mathbf{u}}{\\mathbf{u}\\cdot\\mathbf{u}} = \\tfrac{${dot(t.y, t.u)}}{${dot(t.u, t.u)}} = ${coef(t)}$`,
  });
})();
