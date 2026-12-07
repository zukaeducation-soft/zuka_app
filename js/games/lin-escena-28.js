// Álgebra Lineal · juegos de la lección lin-28 «Isomorfismos e inversas» (spec 2026-12-07-curso-algebra-lineal). Una transformación
// biyectiva se deshace con su inversa (la matriz inversa; los pasos al revés), y dos espacios de la misma dimensión son el mismo
// espacio con otros nombres: un polinomio es su lista de coeficientes. Armazones de figura-kit.js dibujados con LK.
(() => {
  const sg = n => LK.menos(String(n));
  const vt = v => `(${v.map(sg).join(', ')})`;
  const vx = v => `(${v.join(', ')})`;
  const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const ap = (M, v) => LK.num(LK.av(M, v));
  const mx = M => `\\begin{bmatrix} ${M.map(r => r.map(LK.ftex).join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const asa = (P, kx, ky, mn, mx2, rot) => ({ k: [kx, ky], min: mn, max: mx2, paso: 1, rot, en: v => [P.X(v[kx]), P.Y(v[ky])], de: (x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u] });
  const fl = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const O = [0, 0];
  const mul = (A, B) => [[A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]], [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]]];
  const I = [[1, 0], [0, 1]];
  const Mc = v => [[v.a, v.c], [v.b, v.d]];
  // La letra F (sin simetrías: se nota si quedó girada o reflejada).
  const LETRA = [[0, 0], [0, 2], [1.2, 2], [1.2, 1.6], [0.4, 1.6], [0.4, 1.2], [1, 1.2], [1, 0.8], [0.4, 0.8], [0.4, 0]];
  const fig = (P, M) => LETRA.map(([x, y]) => [P.X(M[0][0] * x + M[0][1] * y), P.Y(M[1][0] * x + M[1][1] * y)]);
  const llena = (K, P, M, cls) => K.p(fig(P, M), cls);
  const borde = (K, P, M, cls) => { const q = fig(P, M); return K.pl([...q, q[0]], cls); };
  const SUP = ['', 'x', 'x²', 'x³', 'x⁴', 'x⁵', 'x⁶', 'x⁷'];
  const poly = c => { const ts = []; for (let i = c.length - 1; i >= 0; i--) { const a = c[i]; if (!a) continue; const m = Math.abs(a), t = `${m === 1 && i ? '' : m}${SUP[i]}`; ts.push(ts.length ? `${a < 0 ? ' − ' : ' + '}${t}` : `${a < 0 ? '−' : ''}${t}`); } return ts.join('') || '0'; };

  // -------------------------------------------------------------- la matriz que deshace: se arrastran las columnas de X
  // La F ya transformada por A; se arma X y se ve X·A aplicada a la F: debe volver a su sitio.  v { a, b, c, d }   params { A, trampas }
  const PD = LK.plano({ x0: -7, x1: 7, y0: -4, y1: 4 }, 170, 118, 22);
  XG.figura('lt-deshace', {
    ini: () => ({ a: 1, b: 0, c: 0, d: 1 }),
    manijas: () => [asa(PD, 'a', 'b', [-3, -3], [3, 3], () => '1'), asa(PD, 'c', 'd', [-3, -3], [3, 3], () => '2')],
    ok: (v, p) => igual(mul(Mc(v), p.A).flat(), I.flat()),
    sol: p => { const [[a, b], [c, d]] = p.A, D = a * d - b * c; return { a: d / D, b: -c / D, c: -b / D, d: a / D }; },
    texto: p => { const [[a, b], [c, d]] = p.A, D = a * d - b * c; return `$A^{-1} = ${mx([[d / D, -b / D], [-c / D, a / D]])}$`; },
    alto: () => 236, pie: 'Arrastra las columnas de X hasta que la F vuelva a la punteada.',
    dib(v, K, p, f) {
      const X = Mc(v), XA = mul(X, p.A), ok = igual(XA.flat(), I.flat());
      let h = LK.rejilla(K, PD, { sin: true }) + caja('ltdh', PD, LK.malla(K, PD, XA, { n: 9, sinBase: true, sinCuadro: true }) + llena(K, PD, p.A, 'fg') + llena(K, PD, XA, 'fa'));
      h += borde(K, PD, I, 'lo d') + fl(K, PD, O, [v.a, v.b], 'lg') + fl(K, PD, O, [v.c, v.d], 'lo');
      h += K.r(6, 6, 98, 64, 'fc', 6) + LK.mat(K, 36, 12, p.A, { w: 26, h: 24, et: 'A =' }) + K.r(236, 6, 98, 64, 'fc', 6) + LK.mat(K, 268, 12, X, { w: 26, h: 24, et: 'X =', col: j => (j ? 'fho' : 'fhg') });
      return h + K.t(12, 92, 'verde: T(F)', 's tg', 'start') + K.f(f, K.t(332, 228, ok ? 'X·A = I: la F volvió' : `X·A = ${vt(XA[0])}, ${vt(XA[1])}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `Tu $X$: $${mx(Mc(v))}$; $XA = ${mx(mul(Mc(v), p.A))}$`,
    aviso: (v, p) => {
      const X = Mc(v), XA = mul(X, p.A);
      for (const [T, a] of p.trampas || []) if (igual(X.flat(), T.flat())) return a;
      if (igual(X.flat(), I.flat())) return 'Con X = I la F se queda donde la dejó A. Hay que mover las columnas de X.';
      if (igual([XA[0][0], XA[1][0]], [1, 0])) return 'e₁ ya vuelve a su sitio; falta que X lleve la segunda columna de A a e₂.';
      if (igual([XA[0][1], XA[1][1]], [0, 1])) return 'e₂ ya vuelve a su sitio; falta que X lleve la primera columna de A a e₁.';
      return 'X debe mandar cada columna de A de vuelta a e₁ y e₂: X·A = I. Prueba con la regla de la inversa de 2 × 2.';
    },
    bien: () => 'X·A = I: la matriz inversa deshace todo lo que hizo A, punto por punto.',
  });

  // ------------------------------------------------------------------ un polinomio es su lista de coeficientes
  // Tres perillas (a, b, c) arman p = a + bx + cx²; arriba su gráfica y su vector de ℝ³.  v { a, b, c }   params { sol, raices, que }
  const PP = LK.plano({ x0: -4, x1: 4, y0: -4, y1: 4 }, 92, 72, 16);
  XG.figura('lt-polinomio-punto', {
    ini: () => ({ a: 1, b: 0, c: 0 }),
    manijas: () => [{ k: 'a', min: -3, max: 3, paso: 1, et: 'a: término constante' }, { k: 'b', min: -3, max: 3, paso: 1, et: 'b: coeficiente de x' }, { k: 'c', min: -3, max: 3, paso: 1, et: 'c: coeficiente de x²' }],
    ok: (v, p) => igual([v.a, v.b, v.c], p.sol),
    sol: p => ({ a: p.sol[0], b: p.sol[1], c: p.sol[2] }),
    texto: p => `$${vx(p.sol)}$`,
    alto: () => 290,
    dib(v, K, p, f) {
      const q = x => v.a + v.b * x + v.c * x * x, ok = igual([v.a, v.b, v.c].map(Math.round), p.sol);
      let pts = []; for (let i = 0; i <= 64; i++) { const x = -4 + i / 8; pts.push([PP.X(x), PP.Y(q(x))]); }
      let h = LK.rejilla(K, PP, { sin: true }) + caja('ltpp', PP, K.pl(pts, 'la'));
      h += p.raices.map(r => `<circle class="xl lo d" cx="${PP.X(r)}" cy="${PP.Y(0)}" r="6"/>`).join('');
      h += K.t(210, 24, 'p(x) =', 's tm', 'start') + K.t(210, 44, poly([v.a, v.b, v.c].map(Math.round)), 's ta', 'start');
      h += K.t(210, 76, 'en ℝ³:', 's tm', 'start') + LK.vec(K, 262, 60, [v.a, v.b, v.c].map(Math.round), { w: 26, h: 22 });
      return h + K.t(332, 146, p.que, 's tm', 'end') + K.f(f, K.t(12, 146, ok ? 'corta en los aros y es mónico' : 'no es el polinomio pedido', `s ${ok ? 'to' : 'tf'}`, 'start'));
    },
    lee: v => `Tu polinomio: $${vx([v.a, v.b, v.c])}$, es decir ${poly([v.a, v.b, v.c])}`,
    aviso: (v, p) => {
      const s = [v.a, v.b, v.c], k = p.sol[2] ? s[2] / p.sol[2] : 0;
      if (k && k !== 1 && s.every((x, i) => x === k * p.sol[i])) return 'Tiene las raíces pedidas, pero el coeficiente de x² debe ser 1: ese es otro vector de ℝ³.';
      if (igual(s, [p.sol[2], p.sol[1], p.sol[0]])) return 'Lo escribiste al revés: el orden es constante, x, x².';
      if (igual(s, [p.sol[0], -p.sol[1], p.sol[2]])) return 'El coeficiente de x tiene el signo cambiado: esas serían las raíces opuestas.';
      return 'Desarrolla el producto y lee sus coeficientes en el orden constante, x, x²: esa lista es el vector.';
    },
    bien: () => 'Cada polinomio de P₂ es un vector de ℝ³ y al revés: es el mismo espacio con otro nombre.',
  });

  // --------------------------------------------------- la misma cantidad de números: una matriz de m × n para un espacio dado
  // Dos perillas (filas y columnas); las casillas se llenan con los coeficientes, en orden.  v { m, n }   params { dim, et, base, sol, max }
  XG.figura('lt-rejilla-coeficientes', {
    ini: p => ({ m: p.ini[0], n: p.ini[1] }),
    manijas: p => [{ k: 'm', min: 1, max: p.max, paso: 1, et: 'm: filas' }, { k: 'n', min: 1, max: p.max, paso: 1, et: 'n: columnas' }],
    ok: (v, p) => v.m * v.n === p.dim,
    sol: p => ({ m: p.sol[0], n: p.sol[1] }),
    texto: p => `$m \\cdot n = ${p.dim}$`,
    alto: () => 290,
    dib(v, K, p, f) {
      const m = Math.round(v.m), n = Math.round(v.n), s = Math.min(18, 150 / Math.max(m, n)), x0 = 20, y0 = 30;
      let h = K.t(12, 18, `M${'₀₁₂₃₄₅₆₇₈₉'[m] || m}ₓ${'₀₁₂₃₄₅₆₇₈₉'[n] || n}: ${m * n} casillas`, 's tm', 'start');
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const k = i * n + j; h += K.r(x0 + j * s, y0 + i * s, s - 2, s - 2, k < p.dim ? 'fa' : 'ff', 3); }
      h += K.t(210, 18, `${p.et}: ${p.dim} coeficientes`, 's tm', 'start');
      p.base.forEach((b, k) => { const y = 34 + k * 16; h += K.r(210, y - 11, 14, 14, k < m * n ? 'fa' : 'fh', 3) + K.t(230, y, b, 's', 'start'); });
      return h + K.f(f, K.t(332, 172, m * n === p.dim ? 'una casilla por coeficiente' : m * n > p.dim ? 'sobran casillas' : 'faltan casillas', `s ${m * n === p.dim ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$${v.m} \\times ${v.n} = ${v.m * v.n}$ casillas para $${p.dim}$ coeficientes`,
    aviso: (v, p) => (v.m * v.n === p.dim - 1 ? `${p.et} tiene ${p.dim} coeficientes, no ${p.dim - 1}: cuenta también el término constante.`
      : v.m * v.n < p.dim ? `Faltan casillas: ${p.et} tiene ${p.dim} coeficientes y tu matriz solo ${v.m * v.n} entradas.`
        : `Sobran casillas: tu matriz tiene ${v.m * v.n} entradas y ${p.et} solo ${p.dim} coeficientes.`),
    bien: (v, p) => `Misma dimensión, ${p.dim}: los dos espacios son isomorfos, uno se guarda en el otro sin perder nada.`,
  });

  // -------------------------------------------------------------- deshacer dos pasos: al revés y en el orden contrario
  // T = (gira θ)·(cizalla s): primero cizalla, luego gira. Se arma el deshacer: primero gira φ, luego cizalla k.  v { phi, k }   params { th, s }
  const R = g => { const c = [1, 0, -1, 0][(g / 90) % 4], sn = [0, 1, 0, -1][(g / 90) % 4]; return [[c, -sn], [sn, c]]; };
  const H = k => [[1, k], [0, 1]];
  const PS = LK.plano({ x0: -7, x1: 7, y0: -3, y1: 3 }, 170, 100, 20);
  XG.figura('lt-deshaz-pasos', {
    ini: () => ({ phi: 0, k: 0 }),
    manijas: () => [{ k: 'phi', min: 0, max: 270, paso: 90, et: 'primero: girar φ grados' }, { k: 'k', min: -3, max: 3, paso: 1, et: 'luego: cizallar con k' }],
    ok: (v, p) => igual(mul(mul(H(v.k), R(v.phi)), mul(R(p.th), H(p.s))).flat(), I.flat()),
    sol: p => ({ phi: (360 - p.th) % 360, k: -p.s }),
    texto: p => `$\\varphi = ${(360 - p.th) % 360}°,\\; k = ${sg(-p.s)}$`,
    alto: () => 290,
    dib(v, K, p, f) {
      const T = mul(R(p.th), H(p.s)), ph = Math.round(v.phi / 90) * 90, k = Math.round(v.k), S = mul(mul(H(k), R(ph)), T), ok = igual(S.flat(), I.flat());
      let h = LK.rejilla(K, PS, { sin: true }) + caja('ltdp', PS, llena(K, PS, T, 'fg') + llena(K, PS, S, 'fa'));
      h += borde(K, PS, I, 'lo d') + K.t(12, 18, `T: cizalla ${sg(p.s)} y gira ${p.th}°`, 's tg', 'start');
      return h + K.f(f, K.t(332, 172, ok ? 'la F volvió a su sitio' : 'la F no vuelve a la punteada', `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `Tu deshacer: girar $${v.phi}°$ y luego cizallar con $k = ${sg(v.k)}$`,
    aviso: (v, p) => {
      const fi = (360 - p.th) % 360;
      if (v.phi === fi) return 'El giro ya deshace el giro; ahora la cizalla: se deshace con el número opuesto.';
      if (v.k === -p.s && v.phi === p.th) return 'La cizalla está bien, pero girar otra vez lo mismo no deshace el giro: hay que girar al revés.';
      if (v.k === -p.s) return 'La cizalla está bien; falta el giro que deshace el de T (completa la vuelta).';
      return 'Lo último que hizo T fue girar: eso es lo primero que hay que deshacer, girando al revés.';
    },
    bien: () => 'La inversa deshace los pasos al revés y en el orden contrario: (GH)⁻¹ = H⁻¹G⁻¹.',
  });

  // ------------------------------------------------------- la inversa de evaluar: el polinomio que da dos valores pedidos
  // T(p) = (p(x₁), p(x₂)) en P₁ es un isomorfismo; se arma p = a + bx.  v { a, b }   params { xs, ys, sol }
  const PI = LK.plano({ x0: -2, x1: 6, y0: -4, y1: 11 }, 112, 140, 10);
  XG.figura('lt-interpola-inversa', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: () => [{ k: 'a', min: -5, max: 5, paso: 1, et: 'a: término constante' }, { k: 'b', min: -3, max: 3, paso: 1, et: 'b: pendiente' }],
    ok: (v, p) => v.a === p.sol[0] && v.b === p.sol[1],
    sol: p => ({ a: p.sol[0], b: p.sol[1] }),
    texto: p => `$p(x) = ${poly(p.sol)}$`,
    alto: () => 290,
    dib(v, K, p, f) {
      const q = x => v.a + v.b * x, ok = v.a === p.sol[0] && v.b === p.sol[1];
      let h = LK.rejilla(K, PI, { sin: true }) + caja('ltip', PI, K.l(PI.X(-2), PI.Y(q(-2)), PI.X(6), PI.Y(q(6)), 'la'));
      p.xs.forEach((x, i) => { h += `<circle class="xl lo d" cx="${PI.X(x)}" cy="${PI.Y(p.ys[i])}" r="7"/>` + K.t(PI.X(x) + 10, PI.Y(p.ys[i]) + 4, `(${x}, ${sg(p.ys[i])})`, 's to', 'start'); });
      h += K.t(214, 40, `p(x) = ${poly([Math.round(v.a), Math.round(v.b)])}`, 's ta', 'start');
      p.xs.forEach((x, i) => { h += K.t(214, 64 + 20 * i, `p(${x}) = ${sg(Math.round(q(x)))}`, 's tm', 'start'); });
      return h + K.f(f, K.t(332, 172, ok ? 'pasa por los dos puntos' : 'no pasa por los dos', `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$T(p) = (p(${p.xs[0]}), p(${p.xs[1]})) = (${sg(v.a + v.b * p.xs[0])}, ${sg(v.a + v.b * p.xs[1])})$`,
    aviso: (v, p) => {
      const y0 = v.a + v.b * p.xs[0], y1 = v.a + v.b * p.xs[1];
      if (v.a === p.sol[1] && v.b === p.sol[0]) return 'Cambiaste los papeles: a es el término constante y b el que multiplica a x.';
      if (y0 === p.ys[0]) return `Ya pasa por (${p.xs[0]}, ${sg(p.ys[0])}); gira la recta sobre ese punto hasta tocar el otro.`;
      if (y1 === p.ys[1]) return `Ya pasa por (${p.xs[1]}, ${sg(p.ys[1])}); gira la recta sobre ese punto hasta tocar el otro.`;
      return 'Escribe las dos condiciones, una por punto, y resuelve el sistema: así se aplica la inversa de T.';
    },
    bien: () => 'Dos valores determinan una sola recta: por eso T es invertible y su inversa la reconstruye.',
  });

  // ---------------------------------------------------------------------- el mismo tamaño: quién es isomorfo a quién
  // A la izquierda espacios ℝⁿ; se arrastra a su lado un espacio de la misma dimensión.  params { izq, metas, fichas, mira, trampas, ok }
  XG.rotula('lt-mismo-tamano', {
    slots: p => p.izq.map((e, i) => ({ x: 212, y: 58 + i * 56, w: 110, h: 42 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.izq.map((e, i) => `${e} ≅ ${p.metas[i]}`).join(', '), alto: p => 40 + p.izq.length * 56,
    fondo: (K, p, f) => K.t(170, 18, 'isomorfos = misma dimensión', 's tm')
      + p.izq.map((e, i) => K.t(60, 63 + i * 56, e, 'ta') + K.t(130, 63 + i * 56, '≅', 'tm') + K.f(f, K.t(282, 63 + i * 56, `dim ${p.dims[i]}`, 's to', 'start'))).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------- en movimiento: descifrar un mensaje con la matriz inversa
  // El mensaje x se cifró como c = A·x; al soltar, A⁻¹ devuelve x y cae sobre la recta.  tiro { q, A, c, pide (0 | 1), et }
  const des = t => { const [[a, b], [c, d]] = t.A, D = a * d - b * c; return [(d * t.c[0] - b * t.c[1]) / D, (a * t.c[1] - c * t.c[0]) / D]; };
  const XR = n => 150 + n * 20;
  XG.tiros('lt-descifra', {
    perilla: t => ({ et: t.et, min: 0, max: 9, cara: v => v, lee: v => `x${t.pide ? '₂' : '₁'} = ${v}` }),
    meta: t => des(t)[t.pide], alto: 180, ms: 1700, pie: 'Fija tu número y suelta: la inversa descifra el mensaje.',
    dib(t, v, K, p, f) {
      const x = des(t), m = x[t.pide];
      let h = K.t(10, 22, 'cifrado: c = A·x', 's tm', 'start') + LK.mat(K, 30, 32, t.A, { w: 24, h: 22, et: 'A =' }) + K.t(10, 104, `c = ${vt(t.c)}`, 's ta', 'start');
      h += K.l(XR(0), 130, XR(9), 130, 'lm');
      for (let n = 0; n <= 9; n++) h += K.l(XR(n), 125, XR(n), 135, 'lm') + K.t(XR(n), 152, String(n), 's tm');
      h += K.t(XR(0), 112, `x${t.pide ? '₂' : '₁'}`, 's tm', 'start');
      if (v != null) h += K.c(XR(v), 130, 6, 'fk');
      if (v != null && f > 0) {
        const y = 60 + 70 * f, xx = XR(0) + (XR(m) - XR(0)) * f;
        h += K.t(332, 40, 'A⁻¹ c', 's ta', 'end') + K.c(xx, Math.min(y, 130), 7, f >= 1 ? (v === m ? 'fo' : 'fA') : 'fA');
        if (f >= 1) h += K.t(332, 172, `x = ${vt(x)}`, `s ${v === m ? 'to' : 'tf'}`, 'end');
      }
      return h;
    },
    falla: (t, v) => { const x = des(t).slice(); x[t.pide] = v; return `Con x = ${vt(x)} el cifrado daría ${vt(ap(t.A, x))}, no ${vt(t.c)}.`; },
    cuenta: t => `$\\mathbf{x} = A^{-1}\\mathbf{c} = ${vx(des(t))}$`,
  });
})();
