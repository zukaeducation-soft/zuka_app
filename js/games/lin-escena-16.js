// Álgebra Lineal · juegos de la lección lin-16 «Adjunta, regla de Cramer y volumen» (spec 2026-12-07-curso-algebra-lineal). La
// adjunta es la transpuesta de los cofactores y A⁻¹ = adj A / det A; Cramer saca cada incógnita como un cociente de
// determinantes (de áreas, en el plano); |det| es el área o el volumen, y el factor por el que una transformación multiplica las
// áreas. Armazones de figura-kit.js, dibujados con el kit LK.
(() => {
  const sg = n => LK.menos(n);
  const dv = A => LK.F.val(LK.det(A));
  const par = n => (n < 0 ? `(${sg(n)})` : `${n}`);
  const pt = n => (n < 0 ? `(${n})` : `${n}`);
  const aviso = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const menor = (A, i, j) => A.filter((_, r) => r !== i).map(r => r.filter((_, c) => c !== j));
  const cof = (A, i, j) => ((i + j) % 2 ? -1 : 1) * dv(menor(A, i, j));
  const SUB = ['₁', '₂', '₃'];

  // ------------------------------------------------------------------- la adjunta: los cofactores, transpuestos
  // Se ve A y su adjunta con dos huecos, (1, 2) y (2, 1); abajo, det A y una entrada de A⁻¹.
  //   params { A, metas: [adj₁₂, adj₂₁, det, (A⁻¹)₁₂], fichas, mira, trampas, ok }
  const AW = 56, AH = 46, AX = 150, AY = 26;
  const ax = j => AX + 7 + j * AW + AW / 2, ay = i => AY + 4 + i * AH + AH / 2;
  const HUE = [[0, 1], [1, 0]];
  XG.rotula('ld-adjunta-fichas', {
    slots: () => [...HUE.map(([i, j]) => ({ x: ax(j), y: ay(i), w: 50, h: 40 })), { x: 100, y: 208, w: 70, h: 40 }, { x: 290, y: 208, w: 74, h: 40 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 232,
    texto: p => `$(\\operatorname{adj} A)_{12} = C_{21} = ${p.metas[0]}$, $(\\operatorname{adj} A)_{21} = C_{12} = ${p.metas[1]}$, $\\det A = ${p.metas[2]}$, $(A^{-1})_{12} = ${p.metas[3]}$`.replace(/−/g, '-'),
    fondo(K, p, f) {
      const adj = [0, 1, 2].map(i => [0, 1, 2].map(j => cof(p.A, j, i)));
      const vis = adj.map((r, i) => r.map((x, j) => (HUE.some(([a, b]) => a === i && b === j) ? ' ' : x)));
      let h = K.t(8, 20, 'A =', 's tm', 'start') + LK.mat(K, 8, 30, p.A, { w: 32, h: 30 });
      h += K.t(AX, 18, 'adj A = (matriz de cofactores)ᵀ', 's tm', 'start') + LK.mat(K, AX, AY, vis, { w: AW, h: AH });
      h += K.t(60, 213, 'det A =', '', 'end') + K.t(248, 213, '(A⁻¹)₁₂ =', '', 'end');
      return h + K.f(f, K.t(8, 150, `C₁₂ = ${sg(cof(p.A, 0, 1))} → va a (2, 1)`, 's to', 'start') + K.t(8, 168, `C₂₁ = ${sg(cof(p.A, 1, 0))} → va a (1, 2)`, 's to', 'start')
        + K.t(8, 186, `A⁻¹ = adj A / ${dv(p.A)}`, 's', 'start'));
    },
    aviso, bien: p => p.ok,
  });

  // ------------------------------------------------------------------- Cramer en el plano: un cociente de áreas
  // x·u + y·v = b. Se estira x·u; el paralelogramo (x·u, v) tiene la misma área que (b, v) justo cuando x es la solución.  v { x }
  //   params { u, v, b, x0, mira, trampa, ok }
  const PC = LK.plano({ x0: -2, x1: 10, y0: -1, y1: 7 }, 50, 178, 20);
  const D = (a, b) => a[0] * b[1] - a[1] * b[0];
  const xC = p => D(p.b, p.v) / D(p.u, p.v), yC = p => D(p.u, p.b) / D(p.u, p.v);
  XG.figura('ld-cramer-area', {
    ini: p => ({ x: p.x0 }),
    manijas: () => [{ k: 'x', min: 0, max: 5, paso: 1, et: 'x: cuántas veces u' }],
    ok: (v, p) => v.x === xC(p),
    sol: p => ({ x: xC(p) }),
    texto: p => `$x = \\dfrac{\\det[\\mathbf{b}\\;\\mathbf{v}]}{\\det[\\mathbf{u}\\;\\mathbf{v}]} = \\dfrac{${D(p.b, p.v)}}{${D(p.u, p.v)}} = ${xC(p)}$`,
    alto: () => 250,
    dib(v, K, p, f) {
      const x = Math.round(v.x), X = q => [PC.X(q[0]), PC.Y(q[1])], xu = [x * p.u[0], x * p.u[1]], O = X([0, 0]);
      const par4 = (a, b) => [O, X(a), X([a[0] + b[0], a[1] + b[1]]), X(b)];
      let h = LK.rejilla(K, PC, { sin: true });
      const s = 6, L1 = X([p.b[0] - s * p.v[0], p.b[1] - s * p.v[1]]), L2 = X([p.b[0] + s * p.v[0], p.b[1] + s * p.v[1]]);
      h += K.l(L1[0], L1[1], L2[0], L2[1], 'lm d');
      h += K.p(par4(p.b, p.v), 'fhg') + (x ? K.p(par4(xu, p.v), 'fh') : '');
      h += LK.flecha(K, O[0], O[1], ...X(p.v), 'lo', 'v') + LK.flecha(K, O[0], O[1], ...X(p.u), 'lm', 'u');
      if (x) h += LK.flecha(K, O[0], O[1], ...X(xu), 'la', `${x}u`, { lado: -1 });
      h += LK.flecha(K, O[0], O[1], ...X(p.b), 'lf', 'b');
      h += K.t(8, 14, `u = (${p.u.join(', ')})  v = (${p.v.join(', ')})  b = (${p.b.join(', ')})`, 's tm', 'start');
      h += K.t(332, 40, 'x·u + y·v = b', 's', 'end');
      const a1 = D(p.u, p.v), a2 = D(p.b, p.v);
      return h + K.f(f, K.t(332, 70, `área(u, v) = ${a1}`, 's', 'end') + K.t(332, 88, `área(b, v) = ${a2}`, 's', 'end')
        + K.t(332, 108, `x = ${a2}/${a1} = ${xC(p)}`, `s ${x === xC(p) ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\text{área}(${v.x}\\mathbf{u}, \\mathbf{v}) = ${v.x} \\cdot ${D(p.u, p.v)} = ${v.x * D(p.u, p.v)}$; $\\text{área}(\\mathbf{b}, \\mathbf{v}) = ${D(p.b, p.v)}$`,
    aviso: (v, p) => (v.x === yC(p) ? p.trampa : `${p.mira} Con x = ${v.x} el área de (x·u, v) es ${v.x * D(p.u, p.v)}.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- Cramer 3 × 3: det A, det A_k y la incógnita
  //   params { A, b, k (columna de la incógnita), nom, metas: [det A, det A_k, valor], fichas, mira, trampas, ok }
  const yK = k => 56 + k * 62;
  const conB = (p) => p.A.map((r, i) => r.map((x, j) => (j === p.k ? p.b[i] : x)));
  const ec = (r, c) => { let s = ''; r.forEach((a, i) => { if (!a) return; const t = `${Math.abs(a) === 1 ? '' : Math.abs(a)}${'xyz'[i]}`; s += s ? (a < 0 ? ` − ${t}` : ` + ${t}`) : (a < 0 ? `−${t}` : t); }); return `${s} = ${sg(c)}`; };
  XG.rotula('ld-cramer-fichas', {
    slots: () => [0, 1, 2].map(k => ({ x: 292, y: yK(k), w: 70, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => `$\\det A = ${p.metas[0]}$, $\\det A_${p.nom} = ${p.metas[1]}$ y $${p.nom} = ${p.metas[2]}$`,
    fondo(K, p, f) {
      let h = K.t(8, 16, p.A.map((r, i) => ec(r, p.b[i])).join(';   '), 's ta', 'start');
      h += K.t(8, 40, 'A', 's tm', 'start') + LK.mat(K, 20, 30, p.A, { w: 26, h: 22 });
      h += K.t(8, 136, `A${p.nom}`, 's tm', 'start') + LK.mat(K, 28, 126, conB(p), { w: 26, h: 22, col: j => (j === p.k ? 'fhg' : '') });
      h += ['det A =', `det A${p.nom} =`, `${p.nom} =`].map((t, k) => K.t(250, yK(k) + 5, t, '', 'end')).join('');
      return h + K.f(f, K.t(124, 146, `b va en la columna ${p.k + 1}`, 's to', 'start') + K.t(124, 162, `${p.nom} = det A${p.nom} / det A`, 's to', 'start'));
    },
    aviso, bien: p => p.ok,
  });

  // ------------------------------------------------------------------- el volumen de la caja es |det|
  // u y v en el piso; w = (w1, w2, h) sube o baja. Se busca una altura con volumen meta.  v { h }
  //   params { u, v, w: [w1, w2], meta, h0, sol, mira, ok }
  const C3 = LK.p3({ cx: 110, cy: 132, u: 20, az: 35, el: 22 });
  const sum = (...vs) => [0, 1, 2].map(i => vs.reduce((s, w) => s + w[i], 0));
  const cajaV = (K, C, a, b, c, cls = 'fh') => {
    const P = w => C.P(w), O = [0, 0, 0], ab = sum(a, b), ac = sum(a, c), bc = sum(b, c), abc = sum(a, b, c);
    return [[O, a, ab, b], [O, a, ac, c], [O, b, bc, c], [c, ac, abc, bc], [b, ab, abc, bc], [a, ab, abc, ac]].map(q => K.p(q.map(P), cls)).join('')
      + [[O, a], [O, b], [O, c], [a, ab], [b, ab], [a, ac], [c, ac], [b, bc], [c, bc], [ab, abc], [ac, abc], [bc, abc]].map(([x, y]) => { const s = P(x), t = P(y); return K.l(s[0], s[1], t[0], t[1], 'lm'); }).join('');
  };
  const MV = (p, h) => [0, 1, 2].map(i => [p.u[i], p.v[i], [...p.w, h][i]]);
  XG.figura('ld-volumen-caja', {
    ini: p => ({ h: p.h0 }),
    manijas: p => [{ k: 'h', min: -4, max: 4, paso: 1, rot: () => 'w', en: v => C3.P([...p.w, v.h]),
      de: (x, y) => { const [, y0] = C3.P([...p.w, 0]), [, y1] = C3.P([...p.w, 1]); return (y - y0) / (y1 - y0); } }],
    ok: (v, p) => Math.abs(dv(MV(p, v.h))) === p.meta,
    sol: p => ({ h: p.sol }),
    texto: p => `$h = ${p.sol}$: $|\\det| = ${p.meta}$ (también $h = ${-p.sol}$)`,
    alto: () => 236, pie: 'Arrastra la punta de w: sube y baja.',
    dib(v, K, p, f) {
      const h = Math.round(v.h), w = [...p.w, h], M = MV(p, h), d = dv(M);
      let s = LK.ejes3(K, C3, 3.2) + K.p([[0, 0, 0], p.u, sum(p.u, p.v), p.v].map(C3.P), 'fhg') + cajaV(K, C3, p.u, p.v, w);
      s += LK.flecha3(K, C3, [0, 0, 0], p.u, 'la', 'u') + LK.flecha3(K, C3, [0, 0, 0], p.v, 'lo', 'v') + LK.flecha3(K, C3, [0, 0, 0], w, 'lg');
      s += K.t(8, 16, `meta: volumen ${p.meta}`, 's tm', 'start') + LK.mat(K, 240, 30, M, { w: 28, h: 24, col: j => (j === 2 ? 'fhg' : '') });
      return s + K.f(f, K.t(206, 148, `det = ${sg(d)}`, 's', 'start') + K.t(206, 168, `volumen = |det| = ${Math.abs(d)}`, `s ${Math.abs(d) === p.meta ? 'to' : 'tf'}`, 'start')
        + K.t(206, 188, d < 0 ? 'det < 0: la caja' : 'base × altura', 's tm', 'start') + K.t(206, 204, d < 0 ? 'quedó volteada' : '', 's tm', 'start'));
    },
    lee: (v, p) => `$\\det = ${dv(MV(p, v.h))}$; volumen $= ${Math.abs(dv(MV(p, v.h)))}$`,
    aviso: (v, p) => `${p.mira} Con esa altura el volumen es ${Math.abs(dv(MV(p, v.h)))}.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- el factor de escala: |det T| multiplica las áreas
  // T = [[t11, t12], [0, k]] lleva un lote de área A0 a otro de área |det T|·A0. Se elige k.  v { k }
  //   params { t11, t12, lote: [[x, y]…] (polígono), a0, meta, k, k0, mira, trampa, ok }
  const PE = LK.plano({ x0: -1, x1: 6, y0: -2, y1: 6 }, 40, 184, 20);
  const T = (p, k) => [[p.t11, p.t12], [0, k]];
  const im = (M, [x, y]) => [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y];
  XG.figura('ld-escala-area', {
    ini: p => ({ k: p.k0 }),
    manijas: () => [{ k: 'k', min: -2, max: 6, paso: 1, et: 'k, la entrada de abajo de T' }],
    ok: (v, p) => Math.abs(p.t11 * v.k) * p.a0 === p.meta,
    sol: p => ({ k: p.k }),
    texto: p => `$k = ${p.k}$: $|\\det T| \\cdot ${p.a0} = ${Math.abs(p.t11 * p.k)} \\cdot ${p.a0} = ${p.meta}$`,
    alto: () => 280,
    dib(v, K, p, f) {
      const k = Math.round(v.k), M = T(p, k), X = q => [PE.X(q[0]), PE.Y(q[1])], d = p.t11 * k;
      let h = LK.rejilla(K, PE, { sin: true }) + LK.malla(K, PE, M, { n: 4, op: 0.22, sinCuadro: true });
      h += K.pl([...p.lote, p.lote[0]].map(X), 'lm d') + K.p(p.lote.map(q => X(im(M, q))), 'fa');
      h += LK.mat(K, 214, 30, [[p.t11, p.t12], [0, `k=${sg(k)}`]], { w: 40, h: 26, et: 'T =' });
      h += K.t(212, 106, `lote: área ${p.a0}`, 's tm', 'start') + K.t(212, 124, `meta: área ${p.meta}`, 's tm', 'start');
      return h + K.f(f, K.t(212, 152, `det T = ${p.t11}·${par(k)} = ${sg(d)}`, 's', 'start') + K.t(212, 172, `área = |${sg(d)}| · ${p.a0}`, 's', 'start')
        + K.t(212, 190, `= ${Math.abs(d) * p.a0}`, `s ${Math.abs(d) * p.a0 === p.meta ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$\\det T = ${p.t11} \\cdot ${pt(v.k)} = ${p.t11 * v.k}$: el área pasa de $${p.a0}$ a $${Math.abs(p.t11 * v.k) * p.a0}$`,
    aviso: (v, p) => (Math.abs(p.t11 * v.k) === p.meta ? p.trampa : `${p.mira} Con k = ${sg(v.k)} el área pasa de ${p.a0} a ${Math.abs(p.t11 * v.k) * p.a0}.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- el área del triángulo: la mitad de |det|
  // A en el origen y B fijo; C se mueve por la recta y = cy. Área = ½|det[B C]|.  v { c }
  //   params { B, cy, meta, c, c0, mira, trampa, ok }
  const PR = LK.plano({ x0: -2, x1: 11, y0: -1, y1: 5 }, 52, 150, 22);
  const aT = (p, c) => Math.abs(p.B[0] * p.cy - p.B[1] * c) / 2;
  XG.figura('ld-triangulo-area', {
    ini: p => ({ c: p.c0 }),
    manijas: p => [{ k: 'c', min: -2, max: 11, paso: 1, rot: () => 'C', en: v => [PR.X(v.c), PR.Y(p.cy)], de: x => (x - PR.ox) / PR.u }],
    ok: (v, p) => aT(p, v.c) === p.meta,
    sol: p => ({ c: p.c }),
    texto: p => `$C = (${p.c}, ${p.cy})$: $\\tfrac{1}{2}\\left|\\det\\begin{bmatrix} ${p.B[0]} & ${p.c} \\\\ ${p.B[1]} & ${p.cy} \\end{bmatrix}\\right| = ${p.meta}$`,
    alto: () => 200, pie: 'Arrastra C por su recta.',
    dib(v, K, p, f) {
      const c = Math.round(v.c), X = q => [PR.X(q[0]), PR.Y(q[1])], O = X([0, 0]), B = X(p.B), Cc = X([c, p.cy]), S = X([p.B[0] + c, p.B[1] + p.cy]);
      const d = p.B[0] * p.cy - p.B[1] * c;
      let h = LK.rejilla(K, PR) + K.l(PR.X(-2), PR.Y(p.cy), PR.X(11), PR.Y(p.cy), 'ls d');
      h += K.pl([B, S, Cc], 'lm d') + K.p([O, B, Cc], 'fa');
      h += K.c(O[0], O[1], 4, 'fk') + K.t(O[0] - 8, O[1] + 14, 'A', 's') + K.c(B[0], B[1], 4, 'fk') + K.t(B[0] + 10, B[1] + 12, 'B', 's');
      h += K.t(332, 16, `meta: área ${p.meta}`, 's tm', 'end');
      return h + K.f(f, K.t(8, 16, `det[B C] = ${p.B[0]}·${p.cy} − ${p.B[1]}·${par(c)} = ${sg(d)}`, 's', 'start')
        + K.t(8, 194, `área = ½·|${sg(d)}| = ${LK.ftxt(LK.F(Math.abs(d), 2))}`, `s ${aT(p, c) === p.meta ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$\\tfrac{1}{2}\\left|${p.B[0]} \\cdot ${p.cy} - ${p.B[1]} \\cdot ${pt(v.c)}\\right| = ${LK.ftex(LK.F(Math.abs(p.B[0] * p.cy - p.B[1] * v.c), 2))}$`,
    aviso: (v, p) => (Math.abs(p.B[0] * p.cy - p.B[1] * v.c) === p.meta ? p.trampa : `${p.mira} Con C ahí el área es ${LK.ftxt(LK.F(Math.abs(p.B[0] * p.cy - p.B[1] * v.c), 2))}.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: el tanque se llena
  // Un tanque con forma de paralelepípedo (aristas = columnas de M). Se fija su volumen; al soltar entra esa cantidad de agua.
  //   tiro { q, M (3 × 3, columnas = aristas), et }
  const CT = LK.p3({ cx: 104, cy: 176, u: 22, az: 35, el: 22 });
  const col = (M, j) => M.map(r => r[j]);
  XG.tiros('ld-tanque-volumen', {
    perilla: t => ({ et: t.et || 'volumen del tanque (m³)', min: 0, max: 24, cara: v => v, lee: v => `${v} m³` }),
    meta: t => Math.abs(dv(t.M)), alto: 230, ms: 1800, pie: 'Fija el volumen y suelta: entra esa cantidad de agua.',
    dib(t, v, K, p, f) {
      const a = col(t.M, 0), b = col(t.M, 1), c = col(t.M, 2), V = Math.abs(dv(t.M));
      let h = cajaV(K, CT, a, b, c, 'fn') + LK.flecha3(K, CT, [0, 0, 0], a, 'la', 'a') + LK.flecha3(K, CT, [0, 0, 0], b, 'lo', 'b') + LK.flecha3(K, CT, [0, 0, 0], c, 'lg', 'c');
      h += K.t(236, 22, 'aristas = columnas', 's tm', 'start') + LK.mat(K, 238, 30, t.M, { w: 28, h: 24 });
      if (v == null) return h;
      const s = Math.min(1, v / V) * Math.min(1, f * 1.25), cs = c.map(z => z * s);
      if (s > 0.001) h += cajaV(K, CT, a, b, cs, 'fa');
      const bien = v === V, sobra = v > V;
      return h + K.t(236, 140, `entran ${v} m³`, 's ta', 'start') + K.f(f * 3 - 2, K.t(236, 160, `cabe |det| = ${V} m³`, 's', 'start')
        + K.t(236, 180, bien ? 'lleno justo' : sobra ? 'se rebosa' : 'queda espacio', `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    falla: (t, v) => (v > Math.abs(dv(t.M)) ? `Con ${v} m³ el tanque se rebosa: su volumen es menor. Calcula |det| de las aristas.` : `Con ${v} m³ queda espacio: el volumen es mayor. Calcula |det| de las aristas.`),
    cuenta: t => `$V = \\left|\\det\\begin{bmatrix} ${t.M.map(r => r.join(' & ')).join(' \\\\ ')} \\end{bmatrix}\\right| = ${Math.abs(dv(t.M))}$`,
  });
})();
