// Álgebra Lineal · juegos de la lección lin-12 «Matrices elementales y factorización LU» (spec 2026-12-07-curso-algebra-lineal).
// Una operación de fila es multiplicar por una matriz elemental: armarla, deshacerla, verla como cizalla que baja una flecha al
// eje; guardar los multiplicadores en L, resolver Ly = b hacia abajo y Ux = y hacia arriba (con balanzas) y, en movimiento, el
// multiplicador que borra el número bajo el pivote. Armazones de figura-kit.js; dibujo con LK y XPK.
(() => {
  const F = LK.F, ft = LK.ftxt;
  const tx = M => `\\begin{bmatrix} ${M.map(r => r.map(LK.ftex).join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;
  const vt = v => `\\begin{bmatrix} ${v.map(LK.ftex).join(' \\\\ ')} \\end{bmatrix}`;
  const igual = (A, B) => A.length === B.length && A.every((r, i) => r.every((x, j) => F.eq(x, B[i][j])));
  const SUB = '₀₁₂₃₄₅', sub = n => SUB[n];
  const I3 = () => [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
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
  const imN = (M, [x, y]) => [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y];
  function malla(K, P, M, o = {}) {
    const n = o.n || 9;
    let h = `<g opacity="${o.op ?? 0.5}">`;
    for (let k = -n; k <= n; k++) {
      const c = `${o.cls || 'la'}${k === 0 ? ' gr' : ''}`;
      h += seg(K, P, imN(M, [k, -n]), imN(M, [k, n]), c) + seg(K, P, imN(M, [-n, k]), imN(M, [n, k]), c);
    }
    return `${h}</g>`;
  }
  const en = (P, q) => [P.X(q[0]), P.Y(q[1])];
  // Qué hace una operación de fila, en texto de la escena.
  const opTxt = (f, c, k) => (f === c ? `F${sub(f + 1)} ← ${LK.menos(k)}·F${sub(f + 1)}` : `F${sub(f + 1)} ← F${sub(f + 1)} ${k < 0 ? '−' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}F${sub(c + 1)}`);

  // -------------------------------------------------------------------- armar la matriz elemental que hace una operación
  // Se arrastra la ficha a una casilla de E (la identidad) y se elige su número; E·A tiene que dar A′.
  //   v { c, f, k }   params { A (3×3 invertible), op: { f, c, k } (la operación que lleva A a A′) }
  const XE = 26, YE = 30, WE = 28, HE = 26;
  const deE = v => { const E = I3(); E[v.f][v.c] = v.k; return E; };
  const meta = p => LK.mul(deE(p.op), p.A);
  XG.figura('lm-arma-elemental', {
    ini: () => ({ c: 2, f: 0, k: 1 }),
    manijas: () => [
      { k: ['c', 'f'], min: [0, 0], max: [2, 2], paso: 1, rot: v => LK.menos(v.k), en: v => [XE + 7 + v.c * WE + WE / 2, YE + 4 + v.f * HE + HE / 2], de: (x, y) => [(x - XE - 7 - WE / 2) / WE, (y - YE - 4 - HE / 2) / HE] },
      { k: 'k', min: -3, max: 3, paso: 1, et: 'el número de esa casilla' }],
    ok: (v, p) => igual(LK.mul(deE(v), p.A), meta(p)),
    sol: p => ({ c: p.op.c, f: p.op.f, k: p.op.k }),
    texto: p => `$E = ${tx(deE(p.op))}$`,
    alto: () => 270, pie: 'Arrastra la ficha a una casilla y elige su número.',
    dib(v, K, p, f) {
      const fi = Math.round(v.f), co = Math.round(v.c), k = Math.round(v.k), E = deE({ f: fi, c: co, k }), EA = LK.mul(E, p.A), M = meta(p);
      let h = K.t(75, 20, 'E', 's ta') + K.t(181, 20, 'A', 's tm') + K.t(283, 20, 'A′ (la meta)', 's tf')
        + LK.mat(K, XE, YE, E.map((r, i) => r.map((x, j) => (i === fi && j === co ? '' : x))), { w: WE, h: HE }) + K.t(131, 77, '·', 'b')
        + LK.mat(K, 138, YE, p.A, { w: 24, h: HE, fila: i => (i === co ? 'fhg' : '') }) + K.t(232, 77, '=', 'b')
        + LK.mat(K, 240, YE, M, { w: 24, h: HE, cls: () => 'tf' });
      h += K.t(8, 136, fi === co ? 'en la diagonal: escala una fila' : 'fuera de la diagonal: suma un múltiplo', 's tm', 'start')
        + K.t(8, 154, opTxt(fi, co, k), 'ta', 'start');
      return h + K.f(f, K.t(130, 196, 'E·A =', '', 'end') + LK.mat(K, 138, 168, EA, { w: 24, h: 18, cls: (i, j) => (F.eq(EA[i][j], M[i][j]) ? 'to' : 'tf') }));
    },
    lee: v => `$E = ${tx(deE(v))}$`,
    aviso(v, p) {
      const o = p.op;
      if (v.f === o.c && v.c === o.f && v.k === o.k) return `Esa casilla cambia la fila ${v.f + 1} usando la ${v.c + 1}: al revés. La fila de la casilla es la que cambia; la columna, la que se suma.`;
      if (v.f === o.f && v.c === o.c) return v.k === -o.k ? 'La casilla es la buena, pero el signo quedó al revés: compara la fila que cambió en A′.' : 'La casilla es la buena; falta el número: cuántas veces se sumó la otra fila.';
      if (v.f === v.c) return 'En la diagonal, el número escala una fila entera. Aquí a una fila se le sumó un múltiplo de otra.';
      return `Tu E hace ${opTxt(v.f, v.c, v.k)}, pero de A a A′ cambió solo la fila ${o.f + 1}.`;
    },
    bien: (v, p) => `E es la identidad con ${LK.menos(p.op.k)} en la casilla (${p.op.f + 1}, ${p.op.c + 1}): multiplicar por E hace la operación de fila.`,
  });

  // ------------------------------------------------------------------------ deshacer cada operación elemental
  // Tres matrices elementales; a cada una se le arrastra la operación que la deshace.
  //   params { Es: [{ t: 'cambia', i, j } | { t: 'escala', i, k } | { t: 'suma', i, j, k }] × 3, extra, ok }
  const deEl = e => { const E = I3(); if (e.t === 'cambia') { [E[e.i], E[e.j]] = [E[e.j], E[e.i]]; } else if (e.t === 'escala') E[e.i][e.i] = e.k; else E[e.i][e.j] = e.k; return E; };
  const hace = e => (e.t === 'cambia' ? `F${sub(e.i + 1)} ↔ F${sub(e.j + 1)}` : e.t === 'escala' ? `F${sub(e.i + 1)} · ${e.k}` : `F${sub(e.i + 1)} ${e.k < 0 ? '−' : '+'} ${Math.abs(e.k) === 1 ? '' : Math.abs(e.k)}F${sub(e.j + 1)}`);
  const deshace = e => (e.t === 'cambia' ? hace(e) : e.t === 'escala' ? `F${sub(e.i + 1)} ÷ ${e.k}` : hace({ ...e, k: -e.k }));
  const deInv = e => (e.t === 'cambia' ? deEl(e) : e.t === 'escala' ? (() => { const E = I3(); E[e.i][e.i] = F(1, e.k); return E; })() : deEl({ ...e, k: -e.k }));
  const XI = i => 52 + i * 112;
  XG.rotula('lm-inversa-elemental', {
    slots: p => p.Es.map((_, i) => ({ x: XI(i), y: 150, w: 100, h: 34 })),
    fichas: p => [...p.Es.map(deshace), ...p.extra], metas: p => p.Es.map(deshace),
    texto: p => p.Es.map((e, i) => `$E_${i + 1}^{-1} = ${tx(deInv(e))}$`).join(', '), alto: () => 250,
    fondo(K, p, f) {
      let h = K.t(8, 122, 'la operación que la deshace:', 's tm', 'start');
      p.Es.forEach((e, i) => {
        h += K.t(XI(i), 16, `E${sub(i + 1)}: ${hace(e)}`, 's ta') + LK.mat(K, XI(i) - 40, 26, deEl(e), { w: 22, h: 20 });
        h += K.f(f, K.t(XI(i), 186, `E${sub(i + 1)}⁻¹`, 's to') + LK.mat(K, XI(i) - 40, 192, deInv(e), { w: 22, h: 16, cls: () => 'to' }));
      });
      return h;
    },
    aviso(q, p) {
      const m = p.Es.map(deshace), i = m.findIndex((x, k) => q[k][0] !== x), e = p.Es[i], y = q[i][0];
      if (y === hace(e) && e.t !== 'cambia') return `Esa operación repite lo que hace E${sub(i + 1)}: para deshacer, se hace lo contrario.`;
      if (e.t === 'cambia') return 'Un intercambio se deshace intercambiando otra vez las mismas dos filas.';
      if (e.t === 'escala') return `Si E${sub(i + 1)} multiplica una fila por ${e.k}, se deshace dividiendo esa misma fila entre ${e.k}.`;
      return `Si E${sub(i + 1)} suma un múltiplo de una fila, se deshace restando ese mismo múltiplo de la misma fila.`;
    },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------- eliminar es una cizalla: la flecha 1 baja al eje
  // E = [1 0; k 1] cizalla la rejilla de A; con la k justa, E·A tiene un 0 bajo el pivote y la columna 1 cae sobre el eje x.
  //   v { k }   params { A (2×2), min, max, k0 }
  const PZ = LK.plano({ x0: -1.5, x1: 3.5, y0: -3.5, y1: 4.5 }, 192, 122, 25);
  const deZ = k => [[1, 0], [k, 1]];
  const kZ = p => -p.A[1][0] / p.A[0][0];
  XG.figura('lm-cizalla-baja', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: p.min, max: p.max, paso: 1, et: 'k: F₂ ← F₂ + k·F₁' }],
    ok: (v, p) => F.cero(LK.mul(deZ(v.k), p.A)[1][0]),
    sol: p => ({ k: kZ(p) }),
    texto: p => `$k = ${kZ(p)}$: $EA = ${tx(LK.mul(deZ(kZ(p)), p.A))} = U$`,
    alto: () => 272, pie: 'Mueve k: la rejilla se tuerce.',
    dib(v, K, p, f) {
      const k = v.k, A = LK.num(p.A), EA = [[A[0][0], A[0][1]], [A[1][0] + k * A[0][0], A[1][1] + k * A[0][1]]], O = en(PZ, [0, 0]), U = LK.mul(deZ(Math.round(k)), p.A), bien = F.cero(U[1][0]);
      let h = LK.rejilla(K, PZ, { sin: true }) + malla(K, PZ, A, { cls: 'lm', op: 0.35 }) + malla(K, PZ, EA, { op: 0.45 })
        + LK.flecha(K, ...O, ...en(PZ, [EA[0][0], EA[1][0]]), 'lg', 'col 1') + LK.flecha(K, ...O, ...en(PZ, [EA[0][1], EA[1][1]]), 'lo', 'col 2')
        + K.t(8, 18, 'A', 's tm', 'start') + LK.mat(K, 30, 24, p.A, { w: 26, h: 20 })
        + K.t(8, 96, 'E (cizalla)', 's ta', 'start') + LK.mat(K, 30, 102, [[1, 0], [Math.round(k), 1]], { w: 26, h: 20, cls: (i, j) => (i === 1 && j === 0 ? 'ta' : '') });
      return h + K.f(f, K.t(8, 176, 'E·A =', 's to', 'start') + LK.mat(K, 30, 182, U, { w: 26, h: 20, cls: (i, j) => (i === 1 && j === 0 ? (bien ? 'to' : 'tf') : '') })
        + K.t(332, 18, bien ? 'la columna 1 cayó al eje x' : 'la columna 1 no está en el eje', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$EA = ${tx(LK.mul(deZ(v.k), p.A))}$`,
    aviso(v, p) {
      const U = LK.mul(deZ(v.k), p.A);
      if (v.k !== 0 && v.k === -kZ(p)) return 'Con ese signo la flecha 1 se aleja más del eje: para borrar hay que restar la fila 1, no sumarla.';
      return `Bajo el pivote quedó ${ft(U[1][0])}: la flecha 1 todavía no está sobre el eje x.`;
    },
    bien: () => 'Con un 0 bajo el pivote, E·A es triangular superior: ya es la U de la factorización.',
  });

  // ------------------------------------------------------------------ L guarda los multiplicadores de la eliminación
  // Se ven A, las tres operaciones que la llevaron a U y la L con huecos; cada hueco recibe su multiplicador.
  //   params { L (triangular inferior con unos), U, extra, ok }
  const LUs = [[1, 0], [2, 0], [2, 1]];
  const XL0 = 100, YL0 = 132, WL = 44, HL = 34, cL = (i, j) => [XL0 + 7 + j * WL + WL / 2, YL0 + 4 + i * HL + HL / 2];
  const opL = (i, j, l) => (l < 0 ? `F${sub(i + 1)} ← F${sub(i + 1)} + ${Math.abs(l) === 1 ? '' : Math.abs(l)}F${sub(j + 1)}` : `F${sub(i + 1)} ← F${sub(i + 1)} − ${l === 1 ? '' : l}F${sub(j + 1)}`);
  XG.rotula('lm-multiplicadores-l', {
    slots: () => LUs.map(([i, j]) => { const [x, y] = cL(i, j); return { x, y, w: 40, h: 30 }; }),
    fichas: p => [...LUs.map(([i, j]) => ft(p.L[i][j])), ...p.extra], metas: p => LUs.map(([i, j]) => ft(p.L[i][j])),
    texto: p => `$L = ${tx(p.L)}$`, alto: () => 250,
    fondo(K, p, f) {
      const A = LK.mul(p.L, p.U), L = p.L.map((r, i) => r.map((x, j) => (LUs.some(([a, b]) => a === i && b === j) ? '' : x)));
      let h = K.t(66, 22, 'A', 's tm') + LK.mat(K, 20, 30, A, { w: 26, h: 20 }) + K.t(278, 22, 'U', 's tm') + LK.mat(K, 232, 30, p.U, { w: 26, h: 20 })
        + LUs.map(([i, j], n) => K.t(170, 44 + n * 20, opL(i, j, LK.F.val(p.L[i][j])), 's ta')).join('') + K.ar(126, 104, 214, 104, 'lm')
        + LK.mat(K, XL0, YL0, L, { w: WL, h: HL, et: 'L =' });
      return h + K.f(f, K.t(332, 190, 'L·U = A', 'to', 'end') + K.t(332, 210, 'L guarda lo que', 's to', 'end') + K.t(332, 226, 'se restó', 's to', 'end'));
    },
    aviso(q, p) {
      const i = LUs.findIndex(([a, b], k) => q[k][0] !== ft(p.L[a][b])), [a, b] = LUs[i], y = q[i][0];
      if (y === ft(F.neg(p.L[a][b]))) return 'En L va el número que se restó: si la operación sumó una fila, el multiplicador es negativo.';
      return `La casilla (${a + 1}, ${b + 1}) de L guarda el multiplicador de la operación que borró ese lugar: cuántas veces se restó F${sub(b + 1)} de F${sub(a + 1)}.`;
    },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------------------- Ly = b: de arriba hacia abajo
  //   params { L, b, extra, ok }
  const solL = p => { const y = []; p.L.forEach((r, i) => { let s = F(p.b[i]); for (let j = 0; j < i; j++) s = F.sub(s, F.mul(r[j], y[j])); y.push(F.div(s, r[i])); }); return y; };
  const yC = i => 52 + i * 36;
  XG.rotula('lm-cascada-l', {
    slots: () => [0, 1, 2].map(i => ({ x: 212, y: yC(i), w: 46, h: 32 })),
    fichas: p => [...solL(p).map(ft), ...p.extra], metas: p => solL(p).map(ft),
    texto: p => `$\\mathbf{y} = ${vt(solL(p))}$`, alto: () => 230,
    fondo(K, p, f) {
      const y = solL(p);
      let h = LK.mat(K, 40, 30, p.L, { w: 40, h: 36, et: 'L' }) + K.pl([[192, 32], [186, 32], [186, 140], [192, 140]], 'lk-cb') + K.pl([[232, 32], [238, 32], [238, 140], [232, 140]], 'lk-cb')
        + K.t(212, 22, 'y', 's ta') + K.t(250, 92, '=', 'b') + LK.vec(K, 262, 30, p.b, { w: 36, h: 36 }) + K.t(287, 22, 'b', 's tm')
        + K.t(8, 162, 'se resuelve de arriba hacia abajo', 's tm', 'start');
      return h + K.f(f, [1, 2].map(i => K.ar(232, yC(i - 1) + 8, 232, yC(i) - 8, 'lo')).join('')
        + p.L.map((r, i) => K.t(8, 184 + i * 18, `y${sub(i + 1)} = ${LK.menos(p.b[i])}${r.slice(0, i).map((x, j) => ` − (${ft(x)})(${ft(y[j])})`).join('')} = ${ft(y[i])}`, 's to', 'start')).join(''));
    },
    aviso(q, p) {
      const m = solL(p).map(ft), i = m.findIndex((x, k) => q[k][0] !== x), y = q[i][0];
      if (i > 0 && y === ft(p.b[i])) return `Falta restar lo que ya aportan las y de arriba en la fila ${i + 1}.`;
      return `La fila ${i + 1} de L por y tiene que dar ${LK.menos(p.b[i])}: con las y de arriba ya conocidas, despeja y${sub(i + 1)}.`;
    },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------ Ux = y: de abajo hacia arriba, con balanzas
  // Cada fila de U por x es una balanza contra y: se nivela cuando la fila se cumple.  v { x0, x1, x2 }   params { U, y, ok }
  const solU = p => LK.num(LK.av(LK.inv(p.U), p.y));
  const fil = (p, v, i) => LK.F.val(LK.dot(p.U[i], [v.x0, v.x1, v.x2]));
  XG.figura('lm-atras-u', {
    ini: () => ({ x0: 0, x1: 0, x2: 0 }),
    manijas: () => [0, 1, 2].map(j => ({ k: `x${j}`, min: -3, max: 3, paso: 1, et: `x${sub(j + 1)}` })),
    ok: (v, p) => { const s = solU(p); return v.x0 === s[0] && v.x1 === s[1] && v.x2 === s[2]; },
    sol: p => { const s = solU(p); return { x0: s[0], x1: s[1], x2: s[2] }; },
    texto: p => `$\\mathbf{x} = ${vt(solU(p))}$`,
    alto: () => 300, pie: 'Mueve x₃, luego x₂ y luego x₁.',
    dib(v, K, p, f) {
      let h = LK.mat(K, 30, 8, p.U, { w: 30, h: 20, et: 'U' }) + K.t(146, 46, '·', 'b') + LK.vec(K, 154, 8, [v.x0, v.x1, v.x2].map(x => Math.round(x * 100) / 100), { w: 30, h: 20, cls: () => 'ta' })
        + K.t(212, 46, '=', 'b') + LK.vec(K, 222, 8, p.y, { w: 30, h: 20, cls: () => 'tf' });
      [0, 1, 2].forEach(i => {
        const cx = 66 + i * 104, iz = fil(p, v, i), de = LK.F.val(F(p.y[i])), a = Math.max(-1, Math.min(1, (iz - de) / 6)) * 0.35, dx = 40 * Math.cos(a), dy = 40 * Math.sin(a);
        const L = [cx - dx, 118 + dy], R = [cx + dx, 118 - dy], bien = Math.abs(iz - de) < 1e-9;
        h += K.p([[cx, 118], [cx - 9, 138], [cx + 9, 138]], 'fk') + K.l(...L, ...R, 'lm gr') + K.r(L[0] - 18, L[1] - 18, 36, 14, 'fa', 3) + K.r(R[0] - 18, R[1] - 18, 36, 14, 'fF', 3)
          + K.t(L[0], L[1] - 24, `fila ${i + 1}`, 's ta') + K.t(R[0], R[1] - 24, LK.menos(p.y[i]), 's tf')
          + K.f(f, K.t(cx, 156, `${LK.menos(Math.round(iz * 100) / 100)} ${bien ? '=' : '≠'} ${LK.menos(p.y[i])}`, `s ${bien ? 'to' : 'tf'}`));
      });
      return h;
    },
    lee: (v, p) => `$U\\mathbf{x} = ${vt(LK.av(p.U, [v.x0, v.x1, v.x2]))}$`,
    aviso(v, p) {
      const s = solU(p);
      if (v.x2 !== s[2]) return 'Empieza por abajo: la fila 3 solo tiene a x₃, y su balanza decide cuánto vale.';
      if (v.x1 !== s[1]) return 'Con x₃ ya bien, la fila 2 tiene una sola incógnita más: x₂.';
      return 'Con x₂ y x₃ listos, la fila 1 se nivela con un solo valor de x₁.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------ en movimiento: el multiplicador que borra
  // Una copia de F₁ multiplicada por ℓ baja y se le resta a F₂; con el ℓ justo, bajo el pivote queda 0.
  //   tiro { q, f1, f2 } (el pivote está en la primera columna)
  const lm = t => t.f2[0] / t.f1[0];
  XG.tiros('lm-lanza-multiplicador', {
    perilla: () => ({ et: 'ℓ, el multiplicador', min: 0, max: 6, cara: v => v, lee: v => `ℓ = ${v}` }),
    meta: lm, alto: 196, ms: 1700, pie: 'Fija ℓ y suelta: F₂ ← F₂ − ℓ·F₁.',
    dib(t, v, K, p, f) {
      const o = { w: 46, h: 26 }, y2 = 124;
      let h = LK.mat(K, 96, 24, [t.f1], { ...o, et: 'F₁', col: j => (j === 0 ? 'fhg' : '') }) + K.t(8, 104, 'F₂ ← F₂ − ℓ·F₁', 's tm', 'start');
      if (v == null) return h + LK.mat(K, 96, y2, [t.f2], { ...o, et: 'F₂' });
      const g = Math.min(1, f / 0.6), s = Math.max(0, (f - 0.6) / 0.4), yy = 24 + (y2 - 24) * g;
      const nueva = t.f2.map((x, j) => x - v * t.f1[j] * s);
      h += K.f(1 - s, LK.mat(K, 96, yy, [t.f1.map(x => v * x)], { ...o, cls: () => 'ta' }) + K.t(88, yy + 22, `${v}·F₁`, 's ta', 'end'));
      const fin = f >= 1, bien = v === lm(t);
      return h + LK.mat(K, 96, y2, [nueva.map(x => Math.round(x * 100) / 100)], { ...o, et: 'F₂', cls: (i, j) => (fin && j === 0 ? (bien ? 'to' : 'tf') : '') })
        + K.f(fin ? 1 : 0, K.t(332, 186, bien ? 'cero bajo el pivote' : 'bajo el pivote no quedó 0', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => `Con ℓ = ${v}, bajo el pivote queda ${LK.menos(t.f2[0] - v * t.f1[0])}: tiene que quedar 0.`,
    cuenta: t => `$\\ell = \\tfrac{${t.f2[0]}}{${t.f1[0]}} = ${lm(t)}$: $${t.f2[0]} - ${lm(t)} \\cdot ${t.f1[0]} = 0$`,
  });
})();
