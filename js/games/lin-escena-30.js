// Álgebra Lineal · juegos de la lección lin-30 «Diagonalización» (spec 2026-12-07-curso-algebra-lineal).
// En la base de vectores propios la matriz solo estira cada eje: A = PDP⁻¹, y las potencias se vuelven fáciles. Armazones de
// figura-kit.js dibujados con el kit LK; cuentas exactas con LK.F.
(() => {
  const sg = n => LK.menos(String(n)), tx = n => (n < 0 ? `(${n})` : `${n}`);
  const Av = (A, v) => LK.num(LK.av(A, v));
  const paralelo = (a, b) => a[0] * b[1] - a[1] * b[0] === 0;
  const vtex = v => `(${v.map(String).join(', ')})`, vtxt = v => `(${v.map(sg).join(', ')})`;
  const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] || c).join('');
  const cortar = (P, x, y) => {
    const lim = (c, a, b) => (c > 0 ? (b - 0.3) / c : c < 0 ? (a + 0.3) / c : Infinity), s = Math.min(1, lim(x, P.x0, P.x1), lim(y, P.y0, P.y1));
    return [x * s, y * s];
  };
  const fl = (K, P, [x, y], cls, et = '', o) => { const [a, b] = cortar(P, x, y); return LK.flecha(K, P.X(0), P.Y(0), P.X(a), P.Y(b), cls, et, o); };
  const flDe = (K, P, [x0, y0], [x1, y1], cls, et = '', o) => LK.flecha(K, P.X(x0), P.Y(y0), P.X(x1), P.Y(y1), cls, et, o);
  const recta = (K, P, [dx, dy], cls) => { if (!dx && !dy) return ''; const a = cortar(P, dx * 99, dy * 99), b = cortar(P, -dx * 99, -dy * 99); return K.l(P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls); };
  const tarjeta = (K, x, y, M, o = {}) => K.r(x - 6, y - 4, LK.matW(M, o) + 12, LK.matH(M, o) + 8, 'fc', 6) + LK.mat(K, x, y, M, o);
  // Valor propio de v para A (o null si A tuerce a v).
  const lamDe = (A, v) => { if (!v[0] && !v[1]) return null; const w = Av(A, v); return paralelo(w, v) ? (v[0] ? w[0] / v[0] : w[1] / v[1]) : null; };
  // Rejilla oblicua de la base p₁, p₂ (rectas paralelas a cada vector).
  const oblicua = (K, P, p1, p2, n, cls) => {
    let h = ''; const seg = (o, d) => { const a = [o[0] - n * d[0], o[1] - n * d[1]], b = [o[0] + n * d[0], o[1] + n * d[1]]; return K.l(P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls); };
    for (let k = -n; k <= n; k++) h += seg([k * p1[0], k * p1[1]], p2) + seg([k * p2[0], k * p2[1]], p1);
    return `<g opacity="0.45">${h}</g>`;
  };
  const enCuadro = (P, [x, y]) => x >= P.x0 && x <= P.x1 && y >= P.y0 && y <= P.y1;

  // ------------------------------------------------------------------ armar P y D en el mismo orden
  // P lleva los vectores propios en columnas y D los valores propios en el mismo orden. Lugares: dos columnas de P y la
  // diagonal de D.   params { A, metas: [col 1, col 2, d₁, d₂], fichas, mira, trampas, revela, ok }
  XG.rotula('lp-arma-p-y-d', {
    slots: () => [{ x: 78, y: 116, w: 74, h: 38 }, { x: 156, y: 116, w: 74, h: 38 }, { x: 240, y: 98, w: 46, h: 34 }, { x: 296, y: 136, w: 46, h: 34 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 212,
    texto: p => `$P = [\\,${p.metas[0]} \\mid ${p.metas[1]}\\,]$ y $D = \\operatorname{diag}(${p.metas[2]}, ${p.metas[3]})$`.replace(/−/g, '-'),
    fondo(K, p, f) {
      let h = LK.mat(K, 60, 8, p.A, { et: 'A =', w: 26, h: 20 }) + K.t(332, 24, 'la columna k de P va con dₖ', 's tm', 'end');
      h += K.pl([[42, 92], [36, 92], [36, 140], [42, 140]], 'lk-cb') + K.pl([[193, 92], [199, 92], [199, 140], [193, 140]], 'lk-cb') + K.l(117, 96, 117, 136, 'lm d');
      h += K.pl([[216, 76], [210, 76], [210, 158], [216, 158]], 'lk-cb') + K.pl([[318, 76], [324, 76], [324, 158], [318, 158]], 'lk-cb');
      h += K.t(296, 103, '0', 'tm') + K.t(240, 141, '0', 'tm') + K.t(117, 84, 'P', 'ta') + K.t(267, 70, 'D', 'ta');
      return h + K.f(f, (p.revela || []).map((s, i) => K.t(10, 178 + i * 18, s, 's to', 'start')).join(''));
    },
    aviso: (q, p) => {
      if (q[0][0] === p.metas[1] && q[1][0] === p.metas[0] && q[2][0] === p.metas[2]) return p.trampas.orden;
      if (q[2][0] === p.metas[3] && q[3][0] === p.metas[2]) return p.trampas.orden;
      const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas[`${i}:${q[i][0]}`] || p.mira[i];
    },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ el cuadro de la base propia solo se estira
  // Se arrastran p₁ y p₂. Al comprobar, A se aplica al paralelogramo que forman: si los dos son propios (y de rectas
  // distintas) el paralelogramo solo se estira a lo largo de sus lados.  v { ax, ay, bx, by }   params { A, ini, mira, ok }
  const P2 = LK.plano({ x0: -7, x1: 7, y0: -5, y1: 5 }, 170, 112, 20);
  XG.figura('lp-cuadro-propio', {
    ini: p => ({ ax: p.ini[0], ay: p.ini[1], bx: p.ini[2], by: p.ini[3] }),
    manijas: () => [
      { k: ['ax', 'ay'], min: [-2, -2], max: [2, 2], paso: 1, rot: () => 'p₁', en: v => [P2.X(v.ax), P2.Y(v.ay)], de: (x, y) => [(x - P2.ox) / P2.u, (P2.oy - y) / P2.u] },
      { k: ['bx', 'by'], min: [-2, -2], max: [2, 2], paso: 1, rot: () => 'p₂', en: v => [P2.X(v.bx), P2.Y(v.by)], de: (x, y) => [(x - P2.ox) / P2.u, (P2.oy - y) / P2.u] }],
    ok: (v, p) => { const a = [v.ax, v.ay], b = [v.bx, v.by], la = lamDe(p.A, a), lb = lamDe(p.A, b); return la != null && lb != null && !paralelo(a, b); },
    sol: p => ({ ax: p.sol[0], ay: p.sol[1], bx: p.sol[2], by: p.sol[3] }),
    texto: p => `$\\mathbf{p}_1 = ${vtex(p.sol.slice(0, 2))}$ y $\\mathbf{p}_2 = ${vtex(p.sol.slice(2))}$ (o múltiplos): $A\\mathbf{p}_1 = ${lamDe(p.A, p.sol.slice(0, 2))}\\mathbf{p}_1$, $A\\mathbf{p}_2 = ${lamDe(p.A, p.sol.slice(2))}\\mathbf{p}_2$`,
    alto: () => 226, pie: 'Arrastra p₁ y p₂.',
    dib(v, K, p, f) {
      const a = [Math.round(v.ax), Math.round(v.ay)], b = [Math.round(v.bx), Math.round(v.by)], Aa = Av(p.A, a), Ab = Av(p.A, b);
      const Q = (u, w) => [[0, 0], u, [u[0] + w[0], u[1] + w[1]], w].map(q => cortar(P2, q[0], q[1])).map(q => [P2.X(q[0]), P2.Y(q[1])]);
      let h = LK.rejilla(K, P2, { sin: true }) + K.p(Q(a, b), 'fa');
      h += K.f(f, K.p(Q(Aa, Ab), 'fh') + fl(K, P2, Aa, 'lf', 'Ap₁') + fl(K, P2, Ab, 'lf', 'Ap₂', { lado: -1 }));
      h += fl(K, P2, a, 'la gr', '') + fl(K, P2, b, 'lg gr', '') + tarjeta(K, 22, 10, p.A, { h: 20, w: 26 });
      const la = lamDe(p.A, a), lb = lamDe(p.A, b), bien = la != null && lb != null && !paralelo(a, b);
      return h + K.f(f, K.t(326, 22, bien ? `solo se estira: ×${sg(la)} y ×${sg(lb)}` : 'el cuadro se tuerce', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$A\\mathbf{p}_1 = ${vtex(Av(p.A, [v.ax, v.ay]))}$ y $A\\mathbf{p}_2 = ${vtex(Av(p.A, [v.bx, v.by]))}$`,
    aviso: (v, p) => {
      const a = [v.ax, v.ay], b = [v.bx, v.by], la = lamDe(p.A, a), lb = lamDe(p.A, b);
      if ((!v.ax && !v.ay) || (!v.bx && !v.by)) return 'Un vector cero no sirve de columna de P: P tiene que ser invertible.';
      if (la != null && lb != null) return 'Los dos son propios, pero están en la misma recta: P no sería invertible. Busca la otra dirección propia.';
      return `${p.mira} ${la == null ? 'A tuerce a p₁' : 'A tuerce a p₂'}: ese lado del cuadro cambia de dirección.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ cuándo no se puede: las dos direcciones se juntan
  // A = [[a, 1], [0, k]]: se elige k con la regla. Al comprobar se dibujan las rectas propias; con k = a se funden en una.
  //   v { k }   params { a, k0, min, max, mira, ok }
  const P3 = LK.plano({ x0: -8, x1: 8, y0: -5, y1: 5 }, 170, 102, 18);
  XG.figura('lp-une-direcciones', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: p.min, max: p.max, paso: 1, et: 'k, la esquina de abajo' }],
    ok: (v, p) => v.k === p.a,
    sol: p => ({ k: p.a }),
    texto: p => `$k = ${p.a}$: un solo valor propio ($${p.a}$, doble) y una sola dirección propia`,
    alto: () => 262,
    dib(v, K, p, f) {
      const k = Math.round(v.k), A = [[p.a, 1], [0, k]], una = k === p.a;
      let h = LK.rejilla(K, P3, { sin: true }) + LK.malla(K, P3, A, { n: 9, sinBase: true, op: 0.3 }) + tarjeta(K, 24, 8, A, { h: 20, w: 26 });
      h += K.f(f, recta(K, P3, [1, 0], 'lo gr') + (una ? '' : recta(K, P3, [1, k - p.a], 'lo gr d'))
        + K.t(322, 22, una ? 'una sola dirección propia' : `dos direcciones: λ = ${sg(p.a)} y λ = ${sg(k)}`, `s ${una ? 'to' : 'tf'}`, 'end')
        + K.t(322, 40, una ? 'no alcanza para armar P' : 'P sí se puede armar', 's tm', 'end'));
      return h;
    },
    lee: (v, p) => `$\\det(A - \\lambda I) = (${p.a} - \\lambda)(${v.k} - \\lambda)$`,
    aviso: (v, p) => `${p.mira} Con k = ${sg(v.k)} los valores propios ${p.a} y ${sg(v.k)} son distintos: dos direcciones propias, y A sí se diagonaliza.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ potencias con la diagonal
  // A = PDP⁻¹ ⇒ Aᵏ = PDᵏP⁻¹. Se arrastran las entradas de Dᵏ y una entrada de Aᵏ.  params { P, D, k, metas, fichas, mira, trampas, ok }
  XG.rotula('lp-potencia-diagonal', {
    slots: () => [{ x: 98, y: 112, w: 50, h: 32 }, { x: 150, y: 146, w: 50, h: 32 }, { x: 300, y: 112, w: 52, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 196,
    texto: p => `$D^{${p.k}} = \\operatorname{diag}(${p.metas[0]}, ${p.metas[1]})$ y la entrada $(1, 2)$ de $A^{${p.k}}$ es $${p.metas[2]}$`.replace(/−/g, '-'),
    fondo(K, p, f) {
      const Pi = LK.inv(p.P), Ak = LK.mul(LK.mul(p.P, p.D.map((r, i) => r.map((e, j) => (i === j ? e ** p.k : 0)))), Pi);
      let h = LK.mat(K, 30, 8, p.P, { et: 'P', w: 24, h: 20 }) + LK.mat(K, 130, 8, p.D, { et: 'D', w: 24, h: 20 }) + LK.mat(K, 246, 8, Pi, { et: 'P⁻¹', w: 24, h: 20 });
      h += K.t(170, 78, `A = PDP⁻¹  ⇒  A${sup(p.k)} = P·D${sup(p.k)}·P⁻¹`, 's tm');
      h += K.t(46, 134, `D${sup(p.k)} =`, 'ta', 'end') + K.pl([[66, 92], [60, 92], [60, 166], [66, 166]], 'lk-cb') + K.pl([[176, 92], [182, 92], [182, 166], [176, 166]], 'lk-cb');
      h += K.t(150, 117, '0', 'tm') + K.t(98, 151, '0', 'tm');
      h += K.t(228, 134, `A${sup(p.k)} =`, 'ta', 'end') + K.pl([[242, 92], [236, 92], [236, 166], [242, 166]], 'lk-cb') + K.pl([[328, 92], [334, 92], [334, 166], [328, 166]], 'lk-cb');
      const e = (i, j) => LK.ftxt(Ak[i][j]);
      h += K.t(256, 117, f > 0.5 ? e(0, 0) : '·', f > 0.5 ? 'to' : 'tm') + K.t(256, 151, f > 0.5 ? e(1, 0) : '·', f > 0.5 ? 'to' : 'tm') + K.t(300, 151, f > 0.5 ? e(1, 1) : '·', f > 0.5 ? 'to' : 'tm');
      return h + K.f(f, K.t(170, 188, `D${sup(p.k)}: cada número de la diagonal a la ${p.k}`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ coordenadas en la base propia
  // Dos reglas: c₁ y c₂. La combinación c₁p₁ + c₂p₂ se dibuja punta con cola sobre la rejilla oblicua de la base propia; hay que
  // llegar a x. Al comprobar, A estira cada tramo por su λ y aparece A·x.  v { a, b }   params { p1, p2, l1, l2, x, mira, ok }
  const P5 = LK.plano({ x0: -8, x1: 8, y0: -4, y1: 5 }, 170, 100, 18);
  const cs = p => { const D = p.p1[0] * p.p2[1] - p.p1[1] * p.p2[0]; return [(p.x[0] * p.p2[1] - p.x[1] * p.p2[0]) / D, (p.p1[0] * p.x[1] - p.p1[1] * p.x[0]) / D]; };
  XG.figura('lp-coordenadas-propias', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: () => [{ k: 'a', min: -3, max: 3, paso: 1, et: 'c₁, veces p₁' }, { k: 'b', min: -3, max: 3, paso: 1, et: 'c₂, veces p₂' }],
    ok: (v, p) => { const [a, b] = cs(p); return v.a === a && v.b === b; },
    sol: p => { const [a, b] = cs(p); return { a, b }; },
    texto: p => { const [a, b] = cs(p), ax = [a * p.l1 * p.p1[0] + b * p.l2 * p.p2[0], a * p.l1 * p.p1[1] + b * p.l2 * p.p2[1]]; return `$\\mathbf{x} = ${a}\\mathbf{p}_1 + ${tx(b)}\\mathbf{p}_2$ y $A\\mathbf{x} = ${a * p.l1}\\mathbf{p}_1 + ${tx(b * p.l2)}\\mathbf{p}_2 = ${vtex(ax)}$`; },
    alto: () => 282,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), m = [a * p.p1[0], a * p.p1[1]], z = [m[0] + b * p.p2[0], m[1] + b * p.p2[1]];
      let h = LK.rejilla(K, P5, { sin: true }) + oblicua(K, P5, p.p1, p.p2, 8, 'lg');
      h += K.c(P5.X(p.x[0]), P5.Y(p.x[1]), 7, 'fk') + K.t(P5.X(p.x[0]) + 10, P5.Y(p.x[1]) - 8, 'x', 'ta', 'start');
      if (a) h += flDe(K, P5, [0, 0], m, 'la gr', '');
      if (b && enCuadro(P5, z)) h += flDe(K, P5, m, z, 'lg gr', '');
      h += K.t(10, 22, `p₁ = ${vtxt(p.p1)}: λ = ${sg(p.l1)}`, 's ta', 'start') + K.t(10, 40, `p₂ = ${vtxt(p.p2)}: λ = ${sg(p.l2)}`, 's tg', 'start');
      const am = [a * p.l1 * p.p1[0], a * p.l1 * p.p1[1]], az = [am[0] + b * p.l2 * p.p2[0], am[1] + b * p.l2 * p.p2[1]], bien = z[0] === p.x[0] && z[1] === p.x[1];
      return h + K.f(f, (a ? flDe(K, P5, [0, 0], cortar(P5, ...am), 'lf', '') : '') + (b && enCuadro(P5, am) && enCuadro(P5, az) ? flDe(K, P5, am, az, 'lf d', '') : '')
        + (enCuadro(P5, az) ? K.c(P5.X(az[0]), P5.Y(az[1]), 6, bien ? 'fO' : 'fF') : '')
        + K.t(330, 22, `A·x = ${vtxt(az)}${bien ? ' ✓' : ''}`, `s ${bien ? 'to' : 'tf'}`, 'end') + K.t(330, 40, bien ? 'cada tramo se estiró por su λ' : 'la combinación no llega a x', 's tm', 'end'));
    },
    lee: (v, p) => `$${v.a}${vtex(p.p1)} + ${tx(v.b)}${vtex(p.p2)} = ${vtex([v.a * p.p1[0] + v.b * p.p2[0], v.a * p.p1[1] + v.b * p.p2[1]])}$`,
    aviso: (v, p) => { const z = [v.a * p.p1[0] + v.b * p.p2[0], v.a * p.p1[1] + v.b * p.p2[1]]; return `${p.mira} Con c₁ = ${sg(v.a)} y c₂ = ${sg(v.b)} se llega a (${z.map(sg).join(', ')}), no a (${p.x.map(sg).join(', ')}).`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ la imagen por partes
  // w = c₁p₁ + c₂p₂ ya está escrito; se arrastra el punto Q hasta A·w = c₁λ₁p₁ + c₂λ₂p₂.  v { x, y }
  //   params { p1, p2, l1, l2, c: [c₁, c₂], ini, mira, olvida (aviso de no estirar p₂), quieto (Q = w), ok }
  const P6 = LK.plano({ x0: -7, x1: 7, y0: -4, y1: 5 }, 170, 110, 20);
  const wDe = p => [p.c[0] * p.p1[0] + p.c[1] * p.p2[0], p.c[0] * p.p1[1] + p.c[1] * p.p2[1]];
  const AwDe = p => [p.c[0] * p.l1 * p.p1[0] + p.c[1] * p.l2 * p.p2[0], p.c[0] * p.l1 * p.p1[1] + p.c[1] * p.l2 * p.p2[1]];
  XG.figura('lp-imagen-por-partes', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-6, -4], max: [6, 4], paso: 1, rot: () => 'Q', en: v => [P6.X(v.x), P6.Y(v.y)], de: (x, y) => [(x - P6.ox) / P6.u, (P6.oy - y) / P6.u] }],
    ok: (v, p) => { const z = AwDe(p); return v.x === z[0] && v.y === z[1]; },
    sol: p => { const [x, y] = AwDe(p); return { x, y }; },
    texto: p => `$A\\mathbf{w} = ${tx(p.c[0] * p.l1)}\\mathbf{p}_1 + ${tx(p.c[1] * p.l2)}\\mathbf{p}_2 = ${vtex(AwDe(p))}$`,
    alto: () => 202,
    dib(v, K, p, f) {
      const w = wDe(p), z = AwDe(p), m = [p.c[0] * p.l1 * p.p1[0], p.c[0] * p.l1 * p.p1[1]], q = [Math.round(v.x), Math.round(v.y)], bien = q[0] === z[0] && q[1] === z[1];
      let h = LK.rejilla(K, P6, { sin: true }) + fl(K, P6, p.p1, 'la gr', 'p₁') + fl(K, P6, p.p2, 'lg gr', 'p₂', { lado: -1 }) + fl(K, P6, w, 'lm', 'w');
      h += K.t(10, 22, `λ₁ = ${sg(p.l1)}, λ₂ = ${sg(p.l2)}`, 's ta', 'start') + K.t(10, 40, `w = ${sg(p.c[0])}p₁ + ${tx(p.c[1])}p₂`.replace(/-/g, '−'), 's tm', 'start');
      h += K.f(f, flDe(K, P6, [0, 0], cortar(P6, ...m), 'lf', '') + (enCuadro(P6, m) ? flDe(K, P6, m, z, 'lf d', '') : '') + K.c(P6.X(z[0]), P6.Y(z[1]), 6, 'fO')
        + K.t(330, 22, bien ? `A·w = ${vtxt(z)} ✓` : `A·w = ${vtxt(z)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return h + K.c(P6.X(q[0]), P6.Y(q[1]), 4, 'fk');
    },
    lee: (v, p) => `$Q = (${v.x}, ${v.y})$`,
    aviso: (v, p) => {
      const w = wDe(p), sin = [p.c[0] * p.l1 * p.p1[0] + p.c[1] * p.p2[0], p.c[0] * p.l1 * p.p1[1] + p.c[1] * p.p2[1]];
      if (v.x === w[0] && v.y === w[1]) return p.quieto;
      if (v.x === sin[0] && v.y === sin[1]) return p.olvida;
      return `${p.mira} Estira la parte de p₁ por ${sg(p.l1)} y la de p₂ por ${sg(p.l2)}, y súmalas.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ en movimiento: aplicar A una y otra vez
  // Cada tiro trae A, x₀ y una meta para una coordenada. Se fija cuántas veces se aplica A y al soltar el punto salta por la
  // recta numérica de esa coordenada.  tiro { q, A, x0, i (coordenada), meta (valor), k }
  const Xk = (t, k) => { let x = t.x0.map(Number); for (let j = 0; j < k; j++) x = Av(t.A, x); return x; };
  XG.tiros('lp-salta-potencias', {
    perilla: () => ({ et: 'veces que se aplica A', min: 0, max: 8, cara: v => v, lee: v => `A${sup(v)}` }),
    meta: t => t.k, alto: 196, ms: 1800, pie: 'Fija cuántas veces se aplica A y suelta.',
    dib(t, v, K, p, f) {
      const L = Math.abs(t.meta) * 1.25, neg = t.neg, X = c => (neg ? 170 + c / L * 150 : 24 + c / L * 296), Y = 150, nom = t.i ? 'segunda' : 'primera';
      let h = LK.mat(K, 52, 8, t.A, { et: 'A =', w: 26, h: 20 }) + LK.vec(K, 196, 8, t.x0, { et: 'x₀ =', w: 26, h: 20 });
      h += K.t(332, 72, `${nom} coordenada`, 's tm', 'end') + K.l(neg ? 20 : 24, Y, 320, Y, 'lm') + K.l(X(0), Y - 6, X(0), Y + 6, 'lm') + K.t(X(0), Y + 20, '0', 's tm');
      h += K.l(X(t.meta), Y - 14, X(t.meta), Y + 14, 'lo gr') + K.t(X(t.meta), Y + 30, sg(t.meta), 's to');
      if (v == null) return h + K.c(X(t.x0[t.i]), Y, 6, 'fA');
      const cl = c => Math.max(neg ? 18 : 22, Math.min(322, X(c))), vals = Array.from({ length: v + 1 }, (_, j) => Xk(t, j)[t.i]), g = f * v, j = Math.min(v - 1, Math.floor(g));
      for (let q = 0; q < Math.min(v, Math.ceil(g)); q++) {
        const a = cl(vals[q]), b = cl(vals[q + 1]), u = q < j ? 1 : g - j, alto = Math.min(46, Math.abs(b - a) / 2 + 8);
        const pts = []; for (let s = 0; s <= u + 1e-9; s += 0.1) pts.push([a + (b - a) * s, Y - alto * Math.sin(Math.PI * s)]);
        if (pts.length > 1) h += K.pl(pts, 'la');
        if (q < j || u >= 1) h += K.c(b, Y, 3, 'fA');
      }
      const fin = vals[v], bien = fin === t.meta, pos = v ? (j < v && g < v ? cl(vals[j] + (vals[Math.min(v, j + 1)] - vals[j]) * (g - j)) : cl(fin)) : cl(vals[0]);
      return h + K.c(pos, Y, 6, f >= 1 ? (bien ? 'fO' : 'fF') : 'fA') + K.f(f * 3 - 2, K.t(170, 186, `${nom} coordenada de A${sup(v)}x₀: ${sg(fin)}`, `s ${bien ? 'to' : 'tf'}`));
    },
    falla: (t, v) => { const fin = Xk(t, v)[t.i]; return `Con A aplicada ${v} veces la coordenada vale ${sg(fin)}, no ${sg(t.meta)}.`; },
    cuenta: t => `$A^{${t.k}}\\mathbf{x}_0 = ${vtex(Xk(t, t.k))}$`,
  });
})();
