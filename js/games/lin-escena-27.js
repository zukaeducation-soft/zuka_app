// Álgebra Lineal · juegos de la lección lin-27 «Representación matricial» (spec 2026-12-07-curso-algebra-lineal). La matriz de T
// respecto a una base B tiene por columnas las coordenadas en B de T(b₁), T(b₂)…; con ella [T(v)]_B = [T]_B·[v]_B. Funciona igual
// con polinomios y matrices, y al cambiar de base [T]_B = P⁻¹AP. Armazones de figura-kit.js dibujados con LK.
(() => {
  const sg = n => LK.menos(String(n));
  const vt = v => `(${v.map(sg).join(', ')})`;
  const vx = v => `(${v.join(', ')})`;
  const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const ap = (M, v) => LK.num(LK.av(M, v));
  const mx = M => `\\begin{bmatrix} ${M.map(r => r.map(LK.ftex).join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const fl = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const O = [0, 0];
  const comb = (B, c) => [c[0] * B[0][0] + c[1] * B[1][0], c[0] * B[0][1] + c[1] * B[1][1]];   // c₁b₁ + c₂b₂
  // Manija que salta de nudo en nudo de la rejilla de la base B = [b₁, b₂]: sus valores son las coordenadas en B.
  const asaB = (P, B, k1, k2, rot) => {
    const [[a, b], [c, d]] = B, D = a * d - b * c;
    return { k: [k1, k2], min: [-3, -3], max: [3, 3], paso: 1, rot, en: v => { const q = comb(B, [v[k1], v[k2]]); return [P.X(q[0]), P.Y(q[1])]; },
      de: (x, y) => { const X = (x - P.ox) / P.u, Y = (P.oy - y) / P.u; return [(X * d - Y * c) / D, (a * Y - b * X) / D]; } };
  };
  // La rejilla de una base: rectas c₁ = k (dirección b₂) y c₂ = k (dirección b₁).
  const rejB = (K, P, B, n = 6) => { let h = ''; for (let k = -n; k <= n; k++) { const p1 = comb(B, [k, -12]), p2 = comb(B, [k, 12]), q1 = comb(B, [-12, k]), q2 = comb(B, [12, k]); h += K.l(P.X(p1[0]), P.Y(p1[1]), P.X(p2[0]), P.Y(p2[1]), k ? 'ls' : 'lm') + K.l(P.X(q1[0]), P.Y(q1[1]), P.X(q2[0]), P.Y(q2[1]), k ? 'ls' : 'lm'); } return h; };
  const SUP = ['', 'x', 'x²', 'x³', 'x⁴'];
  const poly = c => { const ts = []; for (let i = c.length - 1; i >= 0; i--) { const a = c[i]; if (!a) continue; const m = Math.abs(a), t = `${m === 1 && i ? '' : m}${SUP[i]}`; ts.push(ts.length ? `${a < 0 ? ' − ' : ' + '}${t}` : `${a < 0 ? '−' : ''}${t}`); } return ts.join('') || '0'; };

  // ----------------------------------------------------------------- la matriz de una transformación de polinomios
  // T(p)(x) = p(x + 1) en P₂; se arrastra la columna de cada vector de la base.  params { metas, fichas, f, et, exp, mira, trampas, ok }
  XG.rotula('lt-columnas-polinomio', {
    slots: () => [{ x: 72, y: 150, w: 92, h: 40 }, { x: 170, y: 150, w: 92, h: 40 }, { x: 268, y: 150, w: 92, h: 40 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `columnas ${p.metas.join(', ')}`, alto: () => 212,
    fondo: (K, p, f) => K.t(170, 20, p.f, 'ta') + K.t(170, 40, p.base, 's tm')
      + K.pl([[22, 126], [16, 126], [16, 174], [22, 174]], 'lm') + K.pl([[318, 126], [324, 126], [324, 174], [318, 174]], 'lm')
      + p.et.map((e, i) => K.t(72 + 98 * i, 118, e, 's tg')).join('')
      + K.f(f, p.exp.map((e, i) => K.t(72 + 98 * i, 82, e, 's to')).join('') + K.t(170, 200, 'cada columna: las coordenadas de la imagen', 's tm')),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // --------------------------------------------------------- [T(v)]_B = [T]_B·[v]_B, contado en la rejilla oblicua de B
  // Se arrastra la salida por los nudos de la rejilla de B.  v { a, b }   params { B, M, v, ini, trampas }
  const PB = LK.plano({ x0: -9, x1: 9, y0: -6, y1: 6 }, 214, 112, 12);
  XG.figura('lt-salida-en-base', {
    ini: p => ({ a: p.ini[0], b: p.ini[1] }),
    manijas: p => [asaB(PB, p.B, 'a', 'b', () => 'T')],
    ok: (v, p) => igual([v.a, v.b], ap(p.M, p.v)),
    sol: p => { const s = ap(p.M, p.v); return { a: s[0], b: s[1] }; },
    texto: p => `$[T(\\mathbf{v})]_B = [T]_B\\,[\\mathbf{v}]_B = ${vx(ap(p.M, p.v))}$`,
    alto: () => 214, pie: 'Arrastra la salida por los nudos de la rejilla de B.',
    dib(v, K, p, f) {
      const s = ap(p.M, p.v), ok = igual([v.a, v.b], s), q = comb(p.B, p.v);
      let h = caja('ltsb', PB, rejB(K, PB, p.B, 9)) + fl(K, PB, O, p.B[0], 'lg gr', 'b₁') + fl(K, PB, O, p.B[1], 'lo gr', 'b₂');
      h += K.c(PB.X(q[0]), PB.Y(q[1]), 5, 'fk') + K.t(PB.X(q[0]) + 8, PB.Y(q[1]) - 6, 'v', 's', 'start');
      if (v.a || v.b) { const w = comb(p.B, [v.a, v.b]); h += fl(K, PB, O, w, 'la'); }
      h += K.t(12, 26, '[T]_B', 's tm', 'start') + LK.mat(K, 12, 32, p.M, { w: 26 }) + K.t(12, 112, '[v]_B', 's tm', 'start') + LK.vec(K, 12, 118, p.v, { w: 26 });
      const t = comb(p.B, s);
      return h + K.f(f, fl(K, PB, O, t, 'lo gr') + K.t(332, 206, `[T(v)]_B = ${vt(s)}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `Tu salida: $[T(\\mathbf{v})]_B = ${vx([v.a, v.b])}$; la cuenta da $${mx(p.M)}${vx(p.v)} = ${vx(ap(p.M, p.v))}$`,
    aviso: (v, p) => {
      for (const [c, a] of p.trampas || []) if (igual([v.a, v.b], c)) return a;
      return 'Multiplica [T]_B por [v]_B y cuenta esos pasos en la rejilla de B: tantos b₁ y tantos b₂.';
    },
    bien: () => 'Con la matriz en la base B, todo se cuenta en la rejilla de B: entra en B y sale en B.',
  });

  // ------------------------------------------------------------- las columnas de [T]_B: las imágenes de b₁ y b₂ en la base B
  // T es un giro; se arrastran T(b₁) y T(b₂) por los nudos de la rejilla de B y se lee la matriz.  v { a, b, c, d }   params { B, M: [T]_B, que }
  const PG = LK.plano({ x0: -7, x1: 7, y0: -6, y1: 6 }, 214, 118, 16);
  const Mc = v => [[v.a, v.c], [v.b, v.d]];
  XG.figura('lt-imagen-base-b', {
    ini: () => ({ a: 1, b: 0, c: 0, d: 1 }),
    manijas: p => [asaB(PG, p.B, 'a', 'b', () => '1'), asaB(PG, p.B, 'c', 'd', () => '2')],
    ok: (v, p) => igual(Mc(v).flat(), p.M.flat()),
    sol: p => ({ a: p.M[0][0], b: p.M[1][0], c: p.M[0][1], d: p.M[1][1] }),
    texto: p => `$[T]_B = ${mx(p.M)}$`,
    alto: () => 236, pie: 'Arrastra T(b₁) y T(b₂) por los nudos de la rejilla de B.',
    dib(v, K, p, f) {
      const w1 = comb(p.B, [v.a, v.b]), w2 = comb(p.B, [v.c, v.d]), ok = igual(Mc(v).flat(), p.M.flat());
      let h = caja('ltib', PG, rejB(K, PG, p.B, 9)) + fl(K, PG, O, p.B[0], 'lm gr', 'b₁') + fl(K, PG, O, p.B[1], 'lm gr', 'b₂', { lado: -1 });
      h += fl(K, PG, O, w1, 'lg') + fl(K, PG, O, w2, 'lo');
      h += K.t(12, 22, p.que, 's tm', 'start') + K.t(12, 50, '[T]_B', 's tm', 'start') + LK.mat(K, 12, 56, Mc(v), { w: 26, col: j => (j ? 'fho' : 'fhg') });
      const t1 = comb(p.B, [p.M[0][0], p.M[1][0]]), t2 = comb(p.B, [p.M[0][1], p.M[1][1]]);
      return h + K.f(f, `<circle class="xl lg d" cx="${PG.X(t1[0])}" cy="${PG.Y(t1[1])}" r="10"/><circle class="xl lo d" cx="${PG.X(t2[0])}" cy="${PG.Y(t2[1])}" r="10"/>`
        + K.t(12, 140, ok ? 'T(b₁) y T(b₂)' : 'aros: la meta', `s ${ok ? 'to' : 'tf'}`, 'start'));
    },
    lee: v => `Tu matriz: $[T]_B = ${mx(Mc(v))}$`,
    aviso: (v, p) => {
      if (igual([v.a, v.b], [p.M[0][1], p.M[1][1]]) && igual([v.c, v.d], [p.M[0][0], p.M[1][0]])) return 'Cambiaste las imágenes: la primera columna es la de b₁ y la segunda la de b₂.';
      if (igual([v.a, v.b], [p.M[0][0], p.M[1][0]])) return 'T(b₁) ya está; ahora gira b₂ de la misma forma y busca su nudo.';
      if (igual([v.c, v.d], [p.M[0][1], p.M[1][1]])) return 'T(b₂) ya está; ahora gira b₁ de la misma forma y busca su nudo.';
      return `Aplica la transformación a b₁ y a b₂ (${p.que}) y lleva cada flecha a ese punto, contando pasos de b₁ y b₂.`;
    },
    bien: () => 'Cada columna de [T]_B dice cuántos b₁ y cuántos b₂ forman la imagen de un vector de la base.',
  });

  // ------------------------------------------------------------- la base buena: en ella T solo estira cada eje
  // A en la base de siempre; en B = {b₁, b₂} la matriz es diagonal. Se eligen a y d.  v { a, d }   params { A, B, D }
  const PD = LK.plano({ x0: -8, x1: 8, y0: -4, y1: 4 }, 170, 104, 18);
  XG.figura('lt-base-buena', {
    ini: () => ({ a: 1, d: 1 }),
    manijas: () => [{ k: 'a', min: -3, max: 3, paso: 1, et: 'a: cuánto se estira b₁' }, { k: 'd', min: -3, max: 3, paso: 1, et: 'd: cuánto se estira b₂' }],
    ok: (v, p) => v.a === p.D[0] && v.d === p.D[1],
    sol: p => ({ a: p.D[0], d: p.D[1] }),
    texto: p => `$[T]_B = ${mx([[p.D[0], 0], [0, p.D[1]]])}$`,
    alto: () => 290,
    dib(v, K, p, f) {
      const a = Math.round(v.a), d = Math.round(v.d), ok = a === p.D[0] && d === p.D[1], [b1, b2] = p.B;
      const cuad = (k1, k2) => [[0, 0], b1.map(x => x * k1), [b1[0] * k1 + b2[0] * k2, b1[1] * k1 + b2[1] * k2], b2.map(x => x * k2)].map(([x, y]) => [PD.X(x), PD.Y(y)]);
      const r1 = ap(p.A, b1), r2 = ap(p.A, b2), real = [[0, 0], r1, [r1[0] + r2[0], r1[1] + r2[1]], r2].map(([x, y]) => [PD.X(x), PD.Y(y)]);
      let h = caja('ltbb', PD, rejB(K, PD, p.B, 9) + K.p(cuad(a, d), 'fa') + K.pl([...real, real[0]], 'lo d'));
      h += fl(K, PD, O, b1, 'lg gr', 'b₁') + fl(K, PD, O, b2, 'lg gr', 'b₂', { lado: -1 });
      h += K.r(6, 4, 100, 62, 'fc', 6) + LK.mat(K, 38, 8, p.A, { w: 26, h: 24, et: 'A =' }) + K.r(220, 4, 116, 62, 'fc', 6) + LK.mat(K, 270, 8, [[a, 0], [0, d]], { w: 26, h: 24, et: '[T]_B =' });
      return h + K.f(f, K.t(170, 190, ok ? `A·b₁ = ${a}·b₁ y A·b₂ = ${d}·b₂` : 'tu paralelogramo no es la imagen real', `s ${ok ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$[T]_B = ${mx([[v.a, 0], [0, v.d]])}$; de verdad $A\\mathbf{b}_1 = ${vx(ap(p.A, p.B[0]))}$ y $A\\mathbf{b}_2 = ${vx(ap(p.A, p.B[1]))}$`,
    aviso: (v, p) => (v.a === p.D[1] && v.d === p.D[0] ? 'Cambiaste el orden: la primera columna habla de b₁ y la segunda de b₂.'
      : 'Tu paralelogramo no coincide con el punteado, que es la imagen real del cuadro de B. ¿Cuántas veces se alarga cada lado?'),
    bien: () => 'En la base B, T no gira nada: solo estira b₁ y b₂. Por eso su matriz en B es diagonal.',
  });

  // ---------------------------------------------------------------- el orden del cambio de base: [T]_B = P⁻¹AP
  // El camino de B a la base de siempre y de vuelta; se arrastran los tres factores.  params { metas, fichas, P, A, mira, trampas, ok }
  XG.rotula('lt-orden-cambio', {
    slots: () => [{ x: 136, y: 144, w: 58, h: 40 }, { x: 202, y: 144, w: 58, h: 40 }, { x: 268, y: 144, w: 58, h: 40 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `$[T]_B = P^{-1}AP$`, alto: () => 214,
    fondo: (K, p, f) => {
      const xs = [30, 122, 218, 310], et = ['en B', 'normal', 'normal', 'en B'], fx = ['P', 'A', 'P⁻¹'];
      let h = K.t(170, 16, p.que, 's tm');
      xs.forEach((x, i) => { h += K.r(x - 28, 52, 56, 26, 'fc', 6) + K.t(x, 70, et[i], 's'); if (i < 3) h += K.ar(x + 30, 65, xs[i + 1] - 30, 65, 'lm') + K.t((x + xs[i + 1]) / 2, 46, fx[i], 's ta'); });
      h += K.t(170, 104, 'el vector va de izquierda a derecha →', 's tm') + K.t(100, 149, '[T]_B =', '', 'end');
      return h + K.f(f, K.t(170, 196, `${p.cuenta}`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- una transformación de matrices: la transpuesta
  // T(X) = Xᵀ en M₂ₓ₂ con la base E₁₁, E₁₂, E₂₁, E₂₂; se arrastra la columna de cada uno.  params { metas, fichas, mira, trampas, ok }
  const E = [[[1, 0], [0, 0]], [[0, 1], [0, 0]], [[0, 0], [1, 0]], [[0, 0], [0, 1]]], EN = ['E₁₁', 'E₁₂', 'E₂₁', 'E₂₂'];
  XG.rotula('lt-transpuesta-m2', {
    slots: () => [0, 1, 2, 3].map(i => ({ x: 262, y: 52 + i * 50, w: 128, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 232,
    fondo: (K, p, f) => K.t(8, 16, 'T(X) = Xᵀ · coordenadas en E₁₁, E₁₂, E₂₁, E₂₂', 's tm', 'start')
      + E.map((M, i) => K.t(8, 57 + i * 50, `T(${EN[i]})`, 's ta', 'start') + LK.mat(K, 60, 32 + i * 50, M, { w: 16, h: 18 })
        + K.f(f, K.t(116, 57 + i * 50, '→', 's to') + LK.mat(K, 128, 32 + i * 50, LK.T(M), { w: 16, h: 18 }))).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------- en movimiento: la matriz de un operador, aplicada una y otra vez
  // Las barras son los coeficientes de un polinomio; cada vez se multiplica por la matriz.  tiro { q, M, x0, k, max, et }
  const pot = (t, k) => { const out = [t.x0]; for (let j = 0; j < k; j++) out.push(ap(t.M, out[j])); return out; };
  XG.tiros('lt-aplica-veces', {
    perilla: t => ({ et: t.et, min: 0, max: t.max, cara: v => v, lee: v => `${v} ${v === 1 ? 'vez' : 'veces'}` }),
    meta: t => t.k, alto: 190, ms: 1700, pie: 'Fija cuántas veces se aplica la matriz y suelta.',
    dib(t, v, K, p, f) {
      const n = t.x0.length, todo = pot(t, t.max), esc = 52 / Math.max(1, ...todo.flat().map(Math.abs)), X = i => 176 + i * 40, Y0 = 112, meta = todo[t.k];
      let h = LK.mat(K, 10, 30, t.M, { w: 22, h: 20 }) + K.t(10, 22, 'la matriz', 's tm', 'start') + K.l(156, Y0, 334, Y0, 'lm');
      for (let i = 0; i < n; i++) h += K.t(X(i), 186, SUP[i] || '1', 's tm') + K.pl([[X(i) - 13, Y0 - meta[i] * esc], [X(i) + 13, Y0 - meta[i] * esc]], 'lo gr d');
      h += K.t(332, 22, `meta: ${poly(meta)}`, 's to', 'end');
      const k = v == null ? 0 : v, s = v == null ? 0 : f * k, j = Math.min(Math.max(0, k - 1), Math.floor(s)), r = Math.min(1, s - j), A = todo[Math.min(j, t.max)], B = todo[Math.min(j + 1, t.max)] || A;
      const cur = k ? A.map((a, i) => a + (B[i] - a) * r) : t.x0;
      for (let i = 0; i < n; i++) { const y = Y0 - cur[i] * esc; h += K.r(X(i) - 11, Math.min(y, Y0), 22, Math.abs(Y0 - y), v != null && f >= 1 ? (igual(todo[k], meta) ? 'fo' : 'ff') : 'fA', 3); }
      return h + K.t(332, 40, v == null ? `p = ${poly(t.x0)}` : `${k} ${k === 1 ? 'vez' : 'veces'}: ${poly(todo[Math.min(Math.round(s), k)])}`, 's ta', 'end');
    },
    falla: (t, v) => { const todo = pot(t, Math.max(v, t.k)); return igual(todo[v], todo[t.k]) ? 'Con ese número también se llega, pero antes ya se había llegado: busca el menor.' : `Con ${v} ${v === 1 ? 'vez' : 'veces'} queda ${poly(todo[v])}; la meta es ${poly(todo[t.k])}.`; },
    cuenta: t => `$A^{${t.k}}\\,${vx(t.x0)} = ${vx(pot(t, t.k)[t.k])}$`,
  });
})();
