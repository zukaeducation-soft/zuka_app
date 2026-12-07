// Álgebra Lineal · juegos de la lección lin-10 «Operaciones y producto de matrices» (spec 2026-12-07-curso-algebra-lineal).
// Combinar matrices con dos escalares, las tallas que encajan, la casilla de AB que sale de una fila por una columna, el orden de
// dos transformaciones (AB ≠ BA) vista en la rejilla, el espejo de una matriz simétrica, A·x como mezcla de las columnas y, en
// movimiento, un punto que viaja con la rejilla cuando se completa la matriz. Armazones de figura-kit.js; dibujo con LK y XPK.
(() => {
  const F = LK.F, ft = LK.ftxt;
  const tx = M => `\\begin{bmatrix} ${M.map(r => r.map(LK.ftex).join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;
  const vt = v => `\\begin{bmatrix} ${v.map(LK.ftex).join(' \\\\ ')} \\end{bmatrix}`;
  const par = v => `(${v.map(ft).join(', ')})`;
  const igual = (A, B) => A.length === B.length && A.every((r, i) => r.every((x, j) => F.eq(x, B[i][j])));
  const comb = (r, A, s, B) => A.map((f, i) => f.map((a, j) => F.add(F.mul(r, a), F.mul(s, B[i][j]))));
  const r2 = x => Math.round(x * 100) / 100;
  // Segmento recortado al cuadro del plano (unidades): Liang-Barsky.
  function corta(P, a, b) {
    let t0 = 0, t1 = 1;
    const dx = b[0] - a[0], dy = b[1] - a[1];
    for (const [p, q] of [[-dx, a[0] - P.x0], [dx, P.x1 - a[0]], [-dy, a[1] - P.y0], [dy, P.y1 - a[1]]]) {
      if (Math.abs(p) < 1e-12) { if (q < 0) return null; continue; }
      const r = q / p;
      if (p < 0) { if (r > t1) return null; if (r > t0) t0 = r; } else { if (r < t0) return null; if (r < t1) t1 = r; }
    }
    return [[a[0] + t0 * dx, a[1] + t0 * dy], [a[0] + t1 * dx, a[1] + t1 * dy]];
  }
  const seg = (K, P, a, b, cls) => { const c = corta(P, a, b); return c ? K.l(P.X(c[0][0]), P.Y(c[0][1]), P.X(c[1][0]), P.Y(c[1][1]), cls) : ''; };
  // La rejilla deformada por M (números), recortada al plano.
  function malla(K, P, M, o = {}) {
    const n = o.n || 9, im = ([x, y]) => [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y];
    let h = `<g opacity="${o.op ?? 0.5}">`;
    for (let k = -n; k <= n; k++) {
      const c = `${o.cls || 'la'}${k === 0 ? ' gr' : ''}`;
      h += seg(K, P, im([k, -n]), im([k, n]), c) + seg(K, P, im([-n, k]), im([n, k]), c);
    }
    return `${h}</g>`;
  }
  const imN = (M, [x, y]) => [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y];
  const en = (P, q) => [P.X(q[0]), P.Y(q[1])];

  // ------------------------------------------------------------------ r·A + s·B: dos pedidos que se mezclan
  // Se eligen r y s con dos reglas; la matriz r·A + s·B se arma casilla por casilla.  v { r, s }
  //   params { A, B, r, s, et: [nombre de A, de B], ok }
  XG.figura('lm-mezcla-escalar', {
    ini: () => ({ r: 1, s: 1 }),
    manijas: p => [{ k: 'r', min: -2, max: 5, paso: 1, et: `r: veces ${p.et[0]}` }, { k: 's', min: -2, max: 5, paso: 1, et: `s: veces ${p.et[1]}` }],
    ok: (v, p) => igual(comb(v.r, p.A, v.s, p.B), comb(p.r, p.A, p.s, p.B)),
    sol: p => ({ r: p.r, s: p.s }),
    texto: p => `$r = ${p.r}$ y $s = ${p.s}$: $${p.r}A + ${p.s}B = ${tx(comb(p.r, p.A, p.s, p.B))}$`,
    alto: () => 256, pie: 'Mueve las dos reglas.',
    dib(v, K, p, f) {
      const r = Math.round(v.r), s = Math.round(v.s), M = comb(p.r, p.A, p.s, p.B), T = comb(r, p.A, s, p.B), o = { w: 22 };
      let h = LK.mat(K, 30, 26, p.A, { ...o, et: 'A =' }) + LK.mat(K, 138, 26, p.B, { ...o, et: 'B =' })
        + LK.mat(K, 254, 26, M, { ...o, w: 20, et: 'M =', cls: () => 'tf' })
        + K.t(8, 14, p.et[0], 's tm', 'start') + K.t(118, 14, p.et[1], 's tm', 'start') + K.t(332, 14, 'meta', 's tf', 'end');
      h += K.t(140, 128, `${LK.menos(r)}·A + ${LK.menos(s)}·B =`, 'ta', 'end')
        + LK.mat(K, 148, 100, T, { w: 30, cls: (i, j) => (f > 0.5 ? (F.eq(T[i][j], M[i][j]) ? 'to' : 'tf') : 'ta') });
      return h + K.f(f, K.t(332, 172, igual(T, M) ? 'cada casilla coincide con M' : 'hay casillas que no coinciden', `s ${igual(T, M) ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$${v.r}A + ${v.s}B = ${tx(comb(v.r, p.A, v.s, p.B))}$`,
    aviso(v, p) {
      const M = comb(p.r, p.A, p.s, p.B), T = comb(v.r, p.A, v.s, p.B);
      if (v.r === p.s && v.s === p.r) return 'Quedaron al revés: r multiplica a A y s a B. Mira una casilla donde B tenga un 0.';
      let i0 = 0, j0 = 0;
      T.some((f, i) => f.some((x, j) => (!F.eq(x, M[i][j]) ? ([i0, j0] = [i, j], true) : false)));
      return `La casilla (${i0 + 1}, ${j0 + 1}) da ${ft(T[i0][j0])} y M pide ${ft(M[i0][j0])}. Cada casilla es r por la de A más s por la de B.`;
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------------------- las tallas que encajan
  // Tres matrices dibujadas como bloques; a cada producto se le arrastra su tamaño (o «no existe»).
  //   params { mats: [[nombre, m, n] × 3], pide: [[n1, n2] × 4] (nombres, con ᵀ si es la transpuesta), extra, ok }
  const talla = (p, n) => { const t = n.endsWith('ᵀ'), m = p.mats.find(x => x[0] === n.replace('ᵀ', '')); return t ? [m[2], m[1]] : [m[1], m[2]]; };
  const prod = (p, [a, b]) => { const A = talla(p, a), B = talla(p, b); return A[1] === B[0] ? `${A[0]}×${B[1]}` : 'no existe'; };
  const yT = i => 112 + i * 40;
  XG.rotula('lm-tallas-encajan', {
    slots: p => p.pide.map((_, i) => ({ x: 276, y: yT(i), w: 100, h: 34 })),
    fichas: p => [...p.pide.map(q => prod(p, q)), ...p.extra], metas: p => p.pide.map(q => prod(p, q)),
    texto: p => p.pide.map(q => `${q.join('·')}: ${prod(p, q)}`).join('; '), alto: () => 254,
    fondo(K, p, f) {
      let h = '';
      p.mats.forEach(([n, m, k], i) => {
        const x0 = 26 + i * 104, c = 9;
        for (let a = 0; a < m; a++) for (let b = 0; b < k; b++) h += K.r(x0 + b * c, 14 + a * c, c - 1.5, c - 1.5, ['fa', 'fg', 'fo'][i], 1);
        h += K.t(x0 + k * c + 8, 32, `${n}: ${m}×${k}`, '', 'start');
      });
      return h + K.t(8, 76, 'filas × columnas', 's tm', 'start') + p.pide.map((q, i) => {
        const A = talla(p, q[0]), B = talla(p, q[1]), ok = A[1] === B[0];
        return K.t(20, yT(i) + 6, q.join('·'), 'ta', 'start') + K.l(8, yT(i) - 20, 332, yT(i) - 20, 'ls')
          + K.f(f, K.t(78, yT(i) + 6, `(${A[0]}×${A[1]})(${B[0]}×${B[1]})`, 's tm', 'start') + K.t(214, yT(i) + 6, ok ? `${A[1]} = ${B[0]}` : `${A[1]} ≠ ${B[0]}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
      }).join('');
    },
    aviso(q, p) {
      const m = p.pide.map(x => prod(p, x)), i = m.findIndex((x, k) => q[k][0] !== x), y = q[i][0], [a, b] = p.pide[i], A = talla(p, a), B = talla(p, b);
      if (m[i] === 'no existe') return `${a}·${b} no existe: las columnas de ${a} (${A[1]}) y las filas de ${b} (${B[0]}) no coinciden.`;
      if (y === 'no existe') return `${a}·${b} sí existe: ${a} tiene ${A[1]} columnas y ${b} tiene ${B[0]} filas.`;
      if (y === `${B[1]}×${A[0]}`) return 'Al revés: el producto tiene las filas de la primera y las columnas de la segunda.';
      return `El tamaño de ${a}·${b} sale de las medidas de afuera: filas de ${a} y columnas de ${b}.`;
    },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------------- una casilla de AB: fila de A por columna de B
  // B arriba, A a la izquierda y AB en la esquina, con sus casillas tapadas; se arrastra la mira a la que vale `meta`.
  //   v { f, c }   params { A, B, meta }
  const XC = 146, YC = 96, WC = 34, HC = 24;
  const prodAB = p => LK.mul(p.A, p.B);
  const donde = p => { const C = prodAB(p); for (let i = 0; i < C.length; i++) for (let j = 0; j < C[0].length; j++) if (F.eq(C[i][j], p.meta)) return { f: i, c: j }; return null; };
  XG.figura('lm-mira-casilla', {
    ini: () => ({ f: 0, c: 0 }),
    manijas: p => [{ k: ['c', 'f'], min: [0, 0], max: [p.B[0].length - 1, p.A.length - 1], paso: 1, rot: () => '?',
      en: v => [XC + 7 + v.c * WC + WC / 2, YC + 4 + v.f * HC + HC / 2], de: (x, y) => [(x - XC - 7 - WC / 2) / WC, (y - YC - 4 - HC / 2) / HC] }],
    ok: (v, p) => { const d = donde(p); return v.f === d.f && v.c === d.c; },
    sol: p => donde(p),
    texto: p => { const d = donde(p); return `la casilla $(${d.f + 1}, ${d.c + 1})$ de $AB$ vale $${p.meta}$`; },
    alto: p => YC + p.A.length * HC + 36, pie: 'Arrastra la mira por las casillas de AB.',
    dib(v, K, p, f) {
      const fi = Math.round(v.f), co = Math.round(v.c), C = prodAB(p), pa = x => (LK.F.val(x) < 0 ? `(${ft(x)})` : ft(x));
      let h = K.t(8, 22, 'busca en AB', 's tm', 'start') + K.t(8, 44, `la casilla ${p.meta}`, 'ta', 'start')
        + LK.mat(K, XC, 8, p.B, { w: WC, h: 20, col: j => (j === co ? 'fh' : ''), et: 'B' })
        + LK.mat(K, 18, YC, p.A, { w: 30, h: HC, fila: i => (i === fi ? 'fh' : ''), et: 'A' })
        + LK.mat(K, XC, YC, C.map(r => r.map(() => '')), { w: WC, h: HC });
      h += K.r(XC + 7 + co * WC + 2, YC + 4 + fi * HC + 1, WC - 4, HC - 2, 'fhg', 4);
      C.forEach((r, i) => r.forEach((x, j) => { h += K.f(f, K.t(XC + 7 + j * WC + WC / 2, YC + 4 + i * HC + HC / 2 + 5, ft(x), i === fi && j === co ? (F.eq(x, p.meta) ? 'to' : 'tf') : 's tm')); }));
      const a = p.A[fi] || p.A[0], b = p.B.map(rw => rw[co] ?? rw[0]);
      return h + K.t(XC + WC * C[0].length + 30, YC + 30, 'AB', 's tm', 'start')
        + K.f(f, K.t(8, YC + p.A.length * HC + 26, `fila ${fi + 1} · columna ${co + 1}: ${a.map((x, k) => `${pa(x)}·${pa(b[k])}`).join(' + ')} = ${ft(LK.dot(a, b))}`, 's', 'start'));
    },
    lee: (v, p) => { const a = p.A[v.f], b = p.B.map(r => r[v.c]); return `$c_{${v.f + 1}${v.c + 1}} = ${a.map((x, k) => `(${LK.ftex(x)})(${LK.ftex(b[k])})`).join(' + ')} = ${LK.ftex(LK.dot(a, b))}$`; },
    aviso(v, p) {
      const C = prodAB(p), x = C[v.f][v.c];
      if (C[v.c] && C[v.c][v.f] != null && F.eq(C[v.c][v.f], p.meta)) return 'Cruzaste los papeles: la casilla (i, j) usa la fila i de A y la columna j de B, no al revés.';
      return `Esa casilla usa la fila ${v.f + 1} de A y la columna ${v.c + 1} de B: da ${ft(x)}, no ${p.meta}.`;
    },
    bien: (v, p) => `La fila ${v.f + 1} de A contra la columna ${v.c + 1} de B, pareja por pareja y sumando, da ${p.meta}.`,
  });

  // --------------------------------------------- primero una transformación, luego la otra: el orden importa (AB ≠ BA)
  // Se arrastran las puntas de T(e₁) y T(e₂); la letra F y la rejilla siguen a la matriz que se arma. v { ax, ay, bx, by }
  //   params { P1, P2 (se aplica primero P1), n1, n2, d1, d2 (qué hace cada una), ok }
  const PO = LK.plano({ x0: -3.5, x1: 3.5, y0: -3.5, y1: 3.5 }, 226, 122, 24);
  const FS = [[0, 0], [0.3, 0], [0.3, 0.6], [0.75, 0.6], [0.75, 0.9], [0.3, 0.9], [0.3, 1.2], [0.95, 1.2], [0.95, 1.5], [0, 1.5]];
  const compo = p => LK.num(LK.mul(p.P2, p.P1));
  const deV = v => [[v.ax, v.bx], [v.ay, v.by]];
  const letra = (K, P, M, cls) => K.p(FS.map(q => en(P, imN(M, q))), cls);
  XG.figura('lm-orden-composicion', {
    ini: () => ({ ax: 1, ay: 0, bx: 0, by: 1 }),
    manijas: () => [
      { k: ['ax', 'ay'], min: [-3, -3], max: [3, 3], paso: 1, rot: () => '1', en: v => en(PO, [v.ax, v.ay]), de: (x, y) => [(x - PO.ox) / PO.u, (PO.oy - y) / PO.u] },
      { k: ['bx', 'by'], min: [-3, -3], max: [3, 3], paso: 1, rot: () => '2', en: v => en(PO, [v.bx, v.by]), de: (x, y) => [(x - PO.ox) / PO.u, (PO.oy - y) / PO.u] }],
    ok: (v, p) => { const T = compo(p); return v.ax === T[0][0] && v.ay === T[1][0] && v.bx === T[0][1] && v.by === T[1][1]; },
    sol: p => { const T = compo(p); return { ax: T[0][0], ay: T[1][0], bx: T[0][1], by: T[1][1] }; },
    texto: p => `$${p.n2}${p.n1} = ${tx(LK.mul(p.P2, p.P1))}$`,
    alto: () => 244, pie: 'Arrastra 1 hasta T(e₁) y 2 hasta T(e₂).',
    dib(v, K, p, f) {
      const T = deV(v), O = en(PO, [0, 0]), R = compo(p);
      let h = LK.rejilla(K, PO, { sin: true }) + K.p(FS.map(q => en(PO, q)), 'fn')
        + K.t(8, 16, `primero ${p.n1}: ${p.d1}`, 's tm', 'start') + LK.mat(K, 34, 24, p.P1, { w: 26, h: 20, et: `${p.n1} =` })
        + K.t(8, 98, `luego ${p.n2}: ${p.d2}`, 's tm', 'start') + LK.mat(K, 34, 106, p.P2, { w: 26, h: 20, et: `${p.n2} =` })
        + K.t(8, 180, 'tu matriz', 's ta', 'start') + LK.mat(K, 34, 188, T.map(r => r.map(x => r2(x))), { w: 26, h: 20, et: 'T =', cls: () => 'ta' });
      h += malla(K, PO, T, { op: 0.35 }) + letra(K, PO, T, 'fa')
        + LK.flecha(K, ...O, ...en(PO, [v.ax, v.ay]), 'lg') + LK.flecha(K, ...O, ...en(PO, [v.bx, v.by]), 'lo');
      return h + K.f(f, malla(K, PO, R, { op: 0.55, cls: 'lf' }) + letra(K, PO, R, 'ff') + K.t(332, 236, `${p.n2}${p.n1}: primero ${p.n1}, luego ${p.n2}`, 's tf', 'end'));
    },
    lee: v => `$T = ${tx(deV(v))}$`,
    aviso(v, p) {
      const T = deV(v), rev = LK.num(LK.mul(p.P1, p.P2));
      if (igual(T, rev)) return `Ese es ${p.n1}${p.n2}: aplicaste primero ${p.n2}. Escrita como producto, la que actúa primero va a la derecha.`;
      if (igual(T, LK.num(p.P2)) || igual(T, LK.num(p.P1))) return 'Esa es una sola de las dos: el punto tiene que pasar por las dos, una después de la otra.';
      const e1 = imN(LK.num(p.P1), [1, 0]), e2 = imN(LK.num(p.P1), [0, 1]), R = compo(p);
      if (v.ax !== R[0][0] || v.ay !== R[1][0]) return `Sigue a e₁: ${p.n1} lo lleva a (${e1.map(LK.menos).join(', ')}) y después ${p.n2} mueve ese punto. La punta 1 no cae ahí.`;
      return `Sigue a e₂: ${p.n1} lo lleva a (${e2.map(LK.menos).join(', ')}) y después ${p.n2} mueve ese punto. La punta 2 no cae ahí.`;
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------------------- el espejo de una matriz simétrica
  // Matriz con huecos bajo la diagonal; cada hueco se llena con lo que hay en su espejo (S = Sᵀ).
  //   params { S (cuadrada y simétrica), huecos: [[i, j] con i > j], extra, ok }
  const XS0 = 58, YS0 = 20, WS = 44, HS = 36, cS = (i, j) => [XS0 + 7 + j * WS + WS / 2, YS0 + 4 + i * HS + HS / 2];
  XG.rotula('lm-espejo-simetrica', {
    slots: p => p.huecos.map(([i, j]) => { const [x, y] = cS(i, j); return { x, y, w: 40, h: 32 }; }),
    fichas: p => [...p.huecos.map(([i, j]) => ft(p.S[i][j])), ...p.extra], metas: p => p.huecos.map(([i, j]) => ft(p.S[i][j])),
    texto: p => p.huecos.map(([i, j]) => `$s_{${i + 1}${j + 1}} = ${LK.ftex(p.S[i][j])}$`).join(', '), alto: () => 196,
    fondo(K, p, f) {
      const n = p.S.length, hueco = (i, j) => p.huecos.some(([a, b]) => a === i && b === j);
      const M = p.S.map((r, i) => r.map((x, j) => (hueco(i, j) ? '' : x)));
      let h = K.l(...cS(0, 0), ...cS(n - 1, n - 1), 'lm d') + LK.mat(K, XS0, YS0, M, { w: WS, h: HS, et: 'S =' })
        + K.t(332, 30, 'S = Sᵀ', 'ta', 'end') + K.t(332, 50, 'la diagonal', 's tm', 'end') + K.t(332, 66, 'es el espejo', 's tm', 'end');
      p.huecos.forEach(([i, j]) => {
        const a = cS(i, j), b = cS(j, i);
        h += K.f(f, K.r(b[0] - 19, b[1] - 15, 38, 30, 'fho', 6) + K.l(a[0] + 10, a[1] - 10, b[0] - 10, b[1] + 10, 'lo d'));
      });
      return h + K.f(f, K.t(332, 186, 'cada hueco copia su espejo', 's to', 'end'));
    },
    aviso(q, p) {
      const i = p.huecos.findIndex(([a, b], k) => q[k][0] !== ft(p.S[a][b])), [a, b] = p.huecos[i];
      return `La casilla (${a + 1}, ${b + 1}) es el espejo de la (${b + 1}, ${a + 1}) respecto a la diagonal: en una simétrica valen lo mismo.`;
    },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ A·x: la mezcla de las columnas (recetas)
  // Cada columna de A es una receta (lo que gasta una tanda); x dice cuántas tandas. Las barras se arman por columnas.
  //   v { x0, x1, x2 }   params { A (3×3), x: [x0, x1, x2], filas, cols, u, ok }
  const CL = ['fa', 'fg', 'fo'], CT = ['ta', 'tg', 'to'];
  const bDe = (A, x) => LK.av(A, x);
  XG.figura('lm-recetas-columnas', {
    ini: () => ({ x0: 1, x1: 1, x2: 1 }),
    manijas: p => p.cols.map((c, j) => ({ k: `x${j}`, min: 0, max: 5, paso: 1, et: `${c}: tandas` })),
    ok: (v, p) => { const a = bDe(p.A, [v.x0, v.x1, v.x2]), b = bDe(p.A, p.x); return a.every((y, i) => F.eq(y, b[i])); },
    sol: p => ({ x0: p.x[0], x1: p.x[1], x2: p.x[2] }),
    texto: p => `$\\mathbf{x} = (${p.x.join(', ')})$: $A\\mathbf{x} = ${vt(bDe(p.A, p.x))}$`,
    alto: () => 300, pie: 'Mueve las tandas de cada receta.',
    dib(v, K, p, f) {
      const x = [v.x0, v.x1, v.x2], b = LK.num(bDe(p.A, p.x)), A = LK.num(p.A), sc = 196 / Math.max(...b), X0 = 70;
      let h = LK.mat(K, 70, 20, p.A, { w: 40, h: 18, col: j => ['fh', 'fhg', 'fho'][j] });
      p.cols.forEach((c, j) => { h += K.t(70 + 7 + j * 40 + 20, 14, c, `s ${CT[j]}`); });
      p.filas.forEach((nm, i) => {
        h += K.t(62, 20 + 4 + i * 18 + 14, nm, 's tm', 'end');
        const y = 96 + i * 24;
        let acc = 0;
        x.forEach((xj, j) => { const w = Math.max(0, Math.min(X0 + 262 - (X0 + acc * sc), xj * A[i][j] * sc)); h += K.r(X0 + acc * sc, y, w, 16, CL[j], 2); acc += xj * A[i][j]; });
        const xb = X0 + b[i] * sc;
        h += K.t(62, y + 13, nm, 's tm', 'end') + K.l(xb, y - 4, xb, y + 20, 'lf gr') + K.t(Math.min(326, xb + 4), y - 4, `${b[i]}`, 's tf', 'start');
        if (acc * sc > 262) h += K.t(332, y + 13, '›', 'tf', 'end');
        h += K.f(f, K.t(Math.min(326, X0 + Math.min(acc, 262 / sc) * sc + 6), y + 13, Math.abs(acc - b[i]) < 1e-9 ? '✓' : '✗', `s ${Math.abs(acc - b[i]) < 1e-9 ? 'to' : 'tf'}`, 'start'));
      });
      return h + K.t(332, 34, `x = (${x.map(r2).join(', ')})`, 's ta', 'end') + K.t(332, 54, `${p.u}: marcas rojas`, 's tf', 'end')
        + K.t(332, 74, 'A·x suma columnas', 's tm', 'end');
    },
    lee: (v, p) => { const x = [v.x0, v.x1, v.x2]; return `$${x.map((c, j) => `${c}${vt(p.A.map(r => r[j]))}`).join(' + ')} = ${vt(bDe(p.A, x))}$`; },
    aviso(v, p) {
      const a = bDe(p.A, [v.x0, v.x1, v.x2]), b = bDe(p.A, p.x), i = a.findIndex((y, k) => !F.eq(y, b[k]));
      return `${p.filas[i]}: tu mezcla gasta ${ft(a[i])} ${p.u} y la marca pide ${ft(b[i])}. Cada tanda suma su columna entera.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------- en movimiento: completar la matriz y ver viajar el punto
  // A tiene una casilla k; al soltar, la rejilla se deforma de la identidad a A y el punto p viaja a A·p.
  //   tiro { q, A: con 'k' en la casilla que falta, p: [x, y], k }
  const PL = LK.plano({ x0: -1, x1: 9, y0: -1, y1: 7 }, 32, 174, 24);
  const conK = (A, k) => A.map(r => r.map(x => (x === 'k' ? k : x)));
  XG.tiros('lm-lanza-rejilla', {
    perilla: () => ({ et: 'k, la casilla que falta', min: 0, max: 6, cara: v => v, lee: v => `k = ${v}` }),
    meta: t => t.k, alto: 206, ms: 1700, pie: 'Fija k y suelta: la rejilla lleva el punto.',
    dib(t, v, K, p, f) {
      const G = LK.num(LK.av(conK(t.A, t.k), t.p));
      let h = LK.rejilla(K, PL, { cada: 2 }) + LK.mat(K, 270, 30, t.A.map(r => r.map(x => (x === 'k' ? (v == null ? '?' : v) : x))), { w: 24, h: 22, et: '', cls: (i, j) => (t.A[i][j] === 'k' ? 'ta' : '') })
        + K.t(301, 20, 'A', 's tm');
      const [gx, gy] = en(PL, G);
      h += K.l(gx, gy, gx, gy - 22, 'lf gr') + K.p([[gx, gy - 22], [gx + 14, gy - 17], [gx, gy - 12]], 'ff');
      const P0 = en(PL, t.p);
      h += K.c(...P0, 5, 'fk') + K.t(P0[0] - 8, P0[1] + 4, 'p', 's', 'end');
      if (v == null) return h;
      const A = LK.num(conK(t.A, v)), M = [[1 + (A[0][0] - 1) * f, A[0][1] * f], [A[1][0] * f, 1 + (A[1][1] - 1) * f]], q = imN(M, t.p), Q = en(PL, q);
      return h + malla(K, PL, M, { op: 0.3 }) + K.l(...P0, ...Q, 'la d') + K.c(...Q, 6, f >= 1 ? (v === t.k ? 'fo' : 'fF') : 'fA');
    },
    falla: (t, v) => { const q = LK.av(conK(t.A, v), t.p), G = LK.av(conK(t.A, t.k), t.p); return `Con k = ${v}, A·p cae en ${par(q)}; la bandera está en ${par(G)}.`; },
    cuenta: t => `$${tx(conK(t.A, t.k))}${vt(t.p)} = ${vt(LK.av(conK(t.A, t.k), t.p))}$`,
  });
})();
