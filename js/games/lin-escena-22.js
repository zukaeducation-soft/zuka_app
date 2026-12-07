// Álgebra Lineal · juegos de la lección lin-22 «Espacios fila, columna y nulo» (spec 2026-12-07-curso-algebra-lineal). La
// escalonada R de una matriz A dice todo: sus pivotes marcan qué columnas de A son base de Col A, sus filas no nulas son base de
// Fil A, y lo que queda libre es el espacio nulo; rango + nulidad = número de columnas. Armazones de figura-kit.js con el kit LK.
(() => {
  const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = n => String(n).split('').map(d => SUB[d]).join('');
  const tx = q => LK.ftxt(q), tup = v => `(${v.map(tx).join(', ')})`, ttex = v => `(${v.map(LK.ftex).join(', ')})`;
  const cero = q => LK.F.cero(q);
  const flechaP = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  function corta(P, p0, d) {
    let a = -1e9, b = 1e9;
    for (const [i, lo, hi] of [[0, P.x0, P.x1], [1, P.y0, P.y1]]) {
      if (Math.abs(d[i]) < 1e-12) { if (p0[i] < lo - 1e-9 || p0[i] > hi + 1e-9) return null; continue; }
      const ta = (lo - p0[i]) / d[i], tb = (hi - p0[i]) / d[i];
      a = Math.max(a, Math.min(ta, tb)); b = Math.min(b, Math.max(ta, tb));
    }
    return a > b ? null : [[p0[0] + a * d[0], p0[1] + a * d[1]], [p0[0] + b * d[0], p0[1] + b * d[1]]];
  }
  const unit = v => { const L = Math.hypot(...v) || 1; return v.map(x => x / L); };
  const mtex = M => `\\begin{bmatrix} ${M.map(r => r.map(LK.ftex).join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;

  // ------------------------------------------------------------------ las bases de Col A y de Fil A, leídas de R
  // Se muestran A y su escalonada R. Dos lugares para una base de Col A (columnas de A, en cualquier orden) y dos para una base
  // de Fil A (filas no nulas de R, en cualquier orden).
  //   params { A, metas: [col, col, fila, fila], fichas, trampas: { ficha: aviso }, mira: [aviso columnas, aviso filas], ok }
  const SL22 = [[104, 136], [236, 136], [104, 196], [236, 196]];
  const grupo = i => (i < 2 ? [0, 1] : [2, 3]);
  const juzgaBases = (q, p) => q.map((l, i) => {
    const g = grupo(i), f = l[0], otro = q[g[0] === i ? g[1] : g[0]][0];
    const vale = g.map(k => p.metas[k]).includes(f);
    return vale && !(f === otro && i === g[1]);
  });
  XG.rotula('lb-bases-de-a', {
    slots: () => SL22.map(([x, y]) => ({ x, y, w: 124, h: 36 })),
    fichas: p => p.fichas, metas: p => p.metas, juzga: juzgaBases, alto: () => 218,
    texto: p => `Col A: $${p.metas[0]}$ y $${p.metas[1]}$ (columnas pivote de A); Fil A: $${p.metas[2]}$ y $${p.metas[3]}$ (filas no nulas de R)`,
    fondo(K, p, f) {
      const { R, piv } = LK.rref(p.A), o = { w: 26 };
      let h = LK.mat(K, 34, 6, p.A, { ...o, et: 'A', col: j => (f > 0.5 && piv.includes(j) ? 'fh' : '') });
      h += LK.mat(K, 204, 6, R, { ...o, et: 'R', fila: i => (f > 0.5 && R[i].some(e => !cero(e)) ? 'fh' : ''), cls: (i, j) => (piv[i] === j ? 'ta' : '') });
      h += K.t(8, 110, 'base de Col A', 's tm', 'start') + K.t(8, 170, 'base de Fil A', 's tm', 'start');
      return h + K.f(f, K.t(332, 110, `pivotes en las columnas ${piv.map(j => j + 1).join(' y ')}`, 's to', 'end') + K.t(332, 170, 'filas no nulas de R', 's to', 'end'));
    },
    aviso: (q, p) => {
      const j = juzgaBases(q, p), i = j.findIndex(b => !b), fi = q[i][0];
      if (q[grupo(i)[0]][0] === q[grupo(i)[1]][0]) return 'Pusiste dos veces el mismo vector: una base no repite, cada vector aporta una dirección nueva.';
      return p.trampas[fi] || p.mira[i < 2 ? 0 : 1];
    },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ rango y nulidad: la barra de columnas
  // Una barra con una casilla por columna de A; se arrastra la división: a la izquierda el rango, a la derecha la nulidad.
  //   v { r }   params { A, r0, mira: [poco, mucho], ok }
  const BX = 30;
  const bw = p => 280 / p.A[0].length;
  XG.figura('lb-rango-barra', {
    ini: p => ({ r: p.r0 }),
    manijas: p => [{ k: 'r', min: 0, max: p.A[0].length, paso: 1, rot: () => '⇔', en: v => [BX + v.r * bw(p), 167], de: x => (x - BX) / bw(p) }],
    ok: (v, p) => v.r === LK.rango(p.A),
    sol: p => ({ r: LK.rango(p.A) }),
    texto: p => `rango ${LK.rango(p.A)} y nulidad ${p.A[0].length - LK.rango(p.A)}`,
    alto: () => 244, pie: 'Arrastra la división de la barra.',
    dib(v, K, p, f) {
      const n = p.A[0].length, r = Math.round(v.r), w = bw(p), { R, piv } = LK.rref(p.A), rk = piv.length;
      let h = LK.mat(K, 36, 4, p.A, { w: 24, et: 'A' });
      h += K.f(f, LK.mat(K, 198, 4, R, { w: 24, et: 'R', col: j => (piv.includes(j) ? 'fh' : '') }));
      for (let j = 0; j < n; j++) {
        h += K.r(BX + j * w + 2, 150, w - 4, 34, j < r ? 'fa' : 'fo', 6) + K.t(BX + j * w + w / 2, 142, `c${sub(j + 1)}`, 's tm');
        if (f > 0.5 && piv.includes(j)) h += K.c(BX + j * w + w / 2, 167, 5, 'fA');
      }
      h += K.l(BX + r * w, 146, BX + r * w, 188, 'lm');
      if (r) h += K.t(BX + (r * w) / 2, 204, `rango ${r}`, 's ta');
      if (r < n) h += K.t(BX + r * w + ((n - r) * w) / 2, 204, `nulidad ${n - r}`, 's tg');
      return h + K.f(f, K.t(170, 230, `${rk} pivotes → rango ${rk}; ${n - rk} libres → nulidad ${n - rk}`, `s ${r === rk ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$${v.r} + ${p.A[0].length - v.r} = ${p.A[0].length}$ columnas`,
    aviso: (v, p) => (v.r < LK.rango(p.A) ? `${p.mira[0]} Con rango ${v.r} quedarían ${p.A[0].length - v.r} columnas libres, y son menos.` : `${p.mira[1]} Con rango ${v.r} solo quedarían ${p.A[0].length - v.r} columnas libres, y son más.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ un vector del espacio nulo, en 3D
  // A es 2×3: cada fila es un plano por el origen (los x con fila·x = 0) y Nul A es la recta donde se cortan. Se ajustan a y b
  // para que x = (a, b, 1) quede en los dos planos.  v { a, b }   params { A, a0, b0, ok }
  const CAMS = {};
  function camara(A) {   // que los dos planos se vean abiertos: la vista que más se aleja de verlos de canto
    const key = JSON.stringify(A);
    if (CAMS[key]) return CAMS[key];
    let best = null;
    for (let az = -180; az < 180; az += 5) for (let el = 16; el <= 40; el += 4) {
      const a = az * Math.PI / 180, e = el * Math.PI / 180, d = [Math.sin(a) * Math.cos(e), Math.cos(a) * Math.cos(e), Math.sin(e)];
      const sc = Math.min(...A.map(n => Math.abs(n[0] * d[0] + n[1] * d[1] + n[2] * d[2]) / Math.hypot(...n))) - 0.0008 * Math.abs(az);
      if (!best || sc > best[0]) best = [sc, az, el];
    }
    return (CAMS[key] = LK.p3({ cx: 118, cy: 150, u: 17, az: best[1], el: best[2] }));
  }
  const ax = (p, a, b) => p.A.map(r => r[0] * a + r[1] * b + r[2]);
  const solN = p => { const n = LK.nulo(p.A)[0], z = LK.F.val(n[2]); return { a: LK.F.val(n[0]) / z, b: LK.F.val(n[1]) / z }; };
  XG.figura('lb-nulo-flecha', {
    ini: p => ({ a: p.a0, b: p.b0 }),
    manijas: () => [{ k: 'a', min: -4, max: 4, paso: 1, et: 'a, primera coordenada de x = (a, b, 1)' }, { k: 'b', min: -4, max: 4, paso: 1, et: 'b, segunda coordenada de x = (a, b, 1)' }],
    ok: (v, p) => ax(p, v.a, v.b).every(y => y === 0),
    sol: p => solN(p),
    texto: p => { const s = solN(p); return `$\\mathbf{x} = (${s.a}, ${s.b}, 1)$: $A\\mathbf{x} = \\mathbf{0}$`; },
    alto: () => 292,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), x = [a, b, 1], y = ax(p, a, b), C3 = camara(p.A);
      let h = LK.ejes3(K, C3, 3.4);
      p.A.forEach((r, i) => { const [u, w] = LK.nulo([r]).map(q => unit(q.map(LK.F.val))); h += LK.plano3(K, C3, u, w, [0, 0, 0], i ? 'fg' : 'fa', 3); });
      const n = unit(LK.nulo(p.A)[0].map(LK.F.val));
      h += K.f(f, LK.recta3(K, C3, [0, 0, 0], n, -6, 6, 'lo gr') + K.t(...C3.P(n.map(q => q * 5.6)).map((q, i) => q + (i ? -8 : 6)), 'Nul A', 's to'));
      h += LK.flecha3(K, C3, [0, 0, 0], x, 'la gr', 'x');
      h += LK.mat(K, 232, 8, p.A, { w: 22, et: 'A' }) + K.t(332, 98, `x = ${tup(x)}`, 's ta', 'end');
      h += K.t(8, 18, 'planos fila₁·x = 0 y fila₂·x = 0', 's tm', 'start');
      return h + K.f(f, K.r(228, 112, 106, 60, 'fc', 6) + K.t(281, 130, 'A·x =', 's tm') + K.t(281, 150, tup(y), y.every(q => !q) ? 'to' : 'tf')
        + K.t(281, 166, y.every(q => !q) ? 'en los dos planos' : 'fuera de Nul A', `s ${y.every(q => !q) ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$A\\,(${v.a}, ${v.b}, 1) = ${ttex(ax(p, v.a, v.b))}$`,
    aviso: (v, p) => {
      const y = ax(p, v.a, v.b), malos = y.map((q, i) => (q ? i + 1 : 0)).filter(Boolean);
      return `A·x = ${tup(y)}, no (0, 0): x se sale del plano de la fila ${malos.join(' y de la fila ')}. Resuelve el sistema con z = 1.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ Ax = b tiene solución si b está en Col A
  // A singular (2×2): sus columnas están en una recta. Se arrastra b hasta un punto que A sí alcanza; al comprobar, el plano
  // entero se aplasta sobre Col A.  v { x, y }   params { A, ini, sol, mira, ok }
  const PI = LK.plano({ x0: -5, x1: 5, y0: -4, y1: 4 }, 170, 118, 24);
  const enCol = (A, b) => A[0][0] * b[1] - A[1][0] * b[0] === 0 && A[0][1] * b[1] - A[1][1] * b[0] === 0;
  const preimagen = (A, b) => { const j = A[0][0] || A[1][0] ? 0 : 1, c = A[0][j] || A[1][j], k = (A[0][j] ? b[0] : b[1]) / c; return j ? [0, k] : [k, 0]; };
  XG.figura('lb-imagen-recta', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-5, -4], max: [5, 4], paso: 1, rot: () => 'b', en: v => [PI.X(v.x), PI.Y(v.y)], de: (x, y) => [(x - PI.ox) / PI.u, (PI.oy - y) / PI.u] }],
    ok: (v, p) => (v.x || v.y) && enCol(p.A, [v.x, v.y]) ? true : false,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$\\mathbf{b}$ sobre la recta $\\operatorname{Col} A$, por ejemplo $${ttex(p.sol)}$`,
    alto: () => 234, pie: 'Arrastra la punta de b.',
    dib(v, K, p, f) {
      const b = [Math.round(v.x), Math.round(v.y)], c1 = [p.A[0][0], p.A[1][0]], c2 = [p.A[0][1], p.A[1][1]], si = enCol(p.A, b);
      let h = LK.rejilla(K, PI, { sin: true });
      for (let i = -4; i <= 4; i++) for (let j = -3; j <= 3; j++) {   // cada punto de la cuadrícula viaja a su imagen A·(i, j): el plano se aplasta
        const q = [i + (p.A[0][0] * i + p.A[0][1] * j - i) * f, j + (p.A[1][0] * i + p.A[1][1] * j - j) * f];
        if (f > 0 && q[0] >= PI.x0 && q[0] <= PI.x1 && q[1] >= PI.y0 && q[1] <= PI.y1) h += K.c(PI.X(q[0]), PI.Y(q[1]), 2.5, "fA");
      }
      const d = c1[0] || c1[1] ? c1 : c2, sg = corta(PI, [0, 0], d);
      if (sg) h += K.f(f, K.l(PI.X(sg[0][0]), PI.Y(sg[0][1]), PI.X(sg[1][0]), PI.Y(sg[1][1]), 'lo'));
      h += flechaP(K, PI, [0, 0], c1, 'lg', 'a₁', { lado: -1 }) + flechaP(K, PI, [0, 0], c2, 'lg', 'a₂') + flechaP(K, PI, [0, 0], b, 'la gr', '');
      h += LK.mat(K, 22, 6, p.A, { w: 22, et: 'A' }) + K.r(226, 6, 108, 22, 'fc', 6) + K.t(280, 22, `b = ${tup(b)}`, 's ta');
      const x = si ? preimagen(p.A, b) : null;
      return h + K.f(f, K.r(196, 196, 138, 34, 'fc', 6) + K.t(265, 210, si ? `A·${tup(x)} = b` : 'b fuera de Col A', `s ${si ? 'to' : 'tf'}`)
        + K.t(265, 225, si ? 'Ax = b tiene solución' : 'Ax = b no tiene solución', `s ${si ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$\\mathbf{b} = (${v.x}, ${v.y}) ${enCol(p.A, [v.x, v.y]) ? '\\in' : '\\notin'} \\operatorname{Col} A$`,
    aviso: (v, p) => (!v.x && !v.y ? 'El cero siempre se alcanza (con x = 0): busca un b distinto de cero que A también alcance.' : `${p.mira} b = ${tup([v.x, v.y])} no es múltiplo de las columnas de A.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ el valor de k que baja el rango
  // A es 2×3 con una k en la segunda fila; sus filas son flechas en 3D. El rango baja a 1 cuando las dos filas quedan sobre la
  // misma recta.  v { k }   params { f1, f2: [·, ·, ·] con null en el lugar de k, k, k0, mira, ok }
  const fila2 = (p, k) => p.f2.map(e => (e == null ? k : e));
  const C5 = LK.p3({ cx: 120, cy: 156, u: 13, az: 28, el: 24 });
  XG.figura('lb-rango-con-k', {
    ini: p => ({ k: p.k0 }),
    manijas: () => [{ k: 'k', min: -6, max: 6, paso: 1, et: 'k, la entrada que falta' }],
    ok: (v, p) => LK.rango([p.f1, fila2(p, v.k)]) === 1,
    sol: p => ({ k: p.k }),
    texto: p => `$k = ${p.k}$: la segunda fila es múltiplo de la primera y el rango baja a 1`,
    alto: () => 280,
    dib(v, K, p, f) {
      const k = Math.round(v.k), A = [p.f1, fila2(p, k)], rk = LK.rango(A);
      let h = LK.ejes3(K, C5, 4) + LK.flecha3(K, C5, [0, 0, 0], A[0], 'lg gr', 'fila₁') + LK.flecha3(K, C5, [0, 0, 0], A[1], 'la gr', 'fila₂');
      h += LK.mat(K, 236, 8, A, { w: 24, et: 'A', cls: (i, j) => (i === 1 && p.f2[j] == null ? 'ta' : '') });
      const { R } = LK.rref(A);
      return h + K.f(f, K.t(282, 88, 'escalonada', 's tm') + LK.mat(K, 200, 96, R) + K.t(282, 188, `rango ${rk}`, rk === 1 ? 'to' : 'tf')
        + K.t(282, 206, rk === 1 ? 'Fil A es una recta' : 'Fil A es un plano', `s ${rk === 1 ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$\\operatorname{rango} ${mtex([p.f1, fila2(p, v.k)])} = ${LK.rango([p.f1, fila2(p, v.k)])}$`,
    aviso: (v, p) => `${p.mira} Con k = ${v.k} la fila₂ = ${tup(fila2(p, v.k))} no es múltiplo de la fila₁: rango 2.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ la relación entre columnas, leída de R
  // Una columna no pivote de R dice cómo se arma la columna de A con las columnas pivote. Lugares: los dos coeficientes y la
  // dimensión de Col A.  params { A, col, metas: [a, b, dim], fichas, mira: [3], trampas: { 'i:ficha': aviso }, ok }
  XG.rotula('lb-relacion-columnas', {
    slots: () => [{ x: 98, y: 124, w: 52, h: 36 }, { x: 214, y: 124, w: 52, h: 36 }, { x: 214, y: 174, w: 52, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 222,
    texto: p => `$\\mathbf{c}_${p.col + 1} = ${p.metas[0]}\\,\\mathbf{c}_1 ${p.metas[1].startsWith('−') ? '-' : '+'} ${p.metas[1].replace('−', '')}\\,\\mathbf{c}_2$ y $\\dim \\operatorname{Col} A = ${p.metas[2]}$`,
    fondo(K, p, f) {
      const { R } = LK.rref(p.A), o = { w: 26 }, c = p.col;
      let h = LK.mat(K, 34, 6, p.A, { ...o, et: 'A', col: j => (j === c ? 'fh' : '') }) + LK.mat(K, 204, 6, R, { ...o, et: 'R', col: j => (f > 0.5 && j === c ? 'fh' : '') });
      h += K.t(66, 129, `c${sub(c + 1)} =`, '', 'end') + K.t(126, 129, '· c₁ +', '', 'start') + K.t(242, 129, '· c₂', '', 'start') + K.t(184, 179, 'dim Col A =', '', 'end');
      const a = LK.T(p.A), suma = a[0].map((_, i) => LK.F.add(LK.F.mul(LK.fr(+p.metas[0].replace('−', '-')), a[0][i]), LK.F.mul(LK.fr(+p.metas[1].replace('−', '-')), a[1][i])));
      return h + K.f(f, K.t(170, 214, `${p.metas[0]}·${tup(a[0])} ${p.metas[1].startsWith('−') ? '−' : '+'} ${p.metas[1].replace('−', '')}·${tup(a[1])} = ${tup(suma)}`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ en movimiento: rango + nulidad = columnas
  // Una matriz m×n dibujada como columnas; se fija el número que se pide (la nulidad o el rango) y al soltar caen las fichas en
  // las columnas libres (desde la derecha) o en las columnas pivote (desde la izquierda).
  //   tiro { q, m, n, r, pide: 'nul' | 'rango', et }
  const pedido = t => (t.pide === 'nul' ? t.n - t.r : t.r);
  XG.tiros('lb-lanza-nulidad', {
    perilla: t => ({ et: t.et, min: 0, max: t.n, cara: v => v, lee: v => (t.pide === 'nul' ? `nulidad ${v}` : `rango ${v}`) }),
    meta: t => pedido(t), alto: 196, ms: 1500, pie: 'Fija el número y suelta.',
    dib(t, v, K, p, f) {
      const w = Math.min(34, 296 / t.n), x0 = 170 - (w * t.n) / 2, hc = Math.min(14, 70 / t.m), dato = t.pide === 'nul' ? `rango ${t.r}` : `nulidad ${t.n - t.r}`;
      let h = K.t(170, 18, `matriz ${t.m}×${t.n}, ${dato}`, 's tm');
      for (let j = 0; j < t.n; j++) for (let i = 0; i < t.m; i++) h += K.r(x0 + j * w + 3, 30 + i * hc, w - 6, hc - 2, 'fc', 3);
      for (let j = 0; j < t.n; j++) h += K.t(x0 + j * w + w / 2, 30 + t.m * hc + 14, `c${sub(j + 1)}`, 's tm');
      if (v == null) return h;
      const bien = v === pedido(t), base = 30 + t.m * hc + 24;
      for (let i = 0; i < v; i++) {
        const j = t.pide === 'nul' ? t.n - 1 - i : i, g = Math.max(0, Math.min(1, f * 1.8 - i * 0.12)), y = 186 - (186 - base - 14) * g;
        const cls = f >= 1 ? (i < pedido(t) ? 'fo' : 'fF') : 'fa';
        if (j >= 0 && j < t.n) h += K.r(x0 + j * w + 4, y - 14, w - 8, 26, cls, 6);
        else h += K.r(t.pide === 'nul' ? Math.max(4, x0 - 14 - (i - t.n) * 10) : Math.min(328, x0 + t.n * w + 6 + (i - t.n) * 10), y - 14, 8, 26, 'fF', 3);
      }
      const r = t.pide === 'nul' ? t.r : v, nl = t.pide === 'nul' ? v : t.n - t.r;
      return h + K.f(f * 3 - 2, K.t(170, 186, bien ? `${r} + ${nl} = ${t.n} columnas` : `${r} + ${nl} = ${r + nl}, no ${t.n}`, bien ? 'to' : 'tf'));
    },
    falla: (t, v) => (t.pide === 'nul'
      ? `Con nulidad ${v}, rango + nulidad daría ${t.r + v}; tiene que dar ${t.n}, el número de columnas.`
      : `Con rango ${v}, rango + nulidad daría ${v + t.n - t.r}; tiene que dar ${t.n}, el número de columnas.`),
    cuenta: t => (t.pide === 'nul' ? `$\\operatorname{nul} A = ${t.n} - ${t.r} = ${t.n - t.r}$` : `$\\operatorname{rango} A = ${t.n} - ${t.n - t.r} = ${t.r}$`),
  });
})();
