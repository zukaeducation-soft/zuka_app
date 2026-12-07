// Álgebra Lineal · juegos de la lección lin-15 «Propiedades del determinante» (spec 2026-12-07-curso-algebra-lineal). El
// determinante mide cuánto se estira el área o el volumen: si las columnas quedan en una recta (o en un plano) vale cero y la
// matriz no tiene inversa; cada operación de fila lo cambia de una forma fija; y en un producto los determinantes se multiplican,
// pero en una suma no se suman. Armazones de figura-kit.js, dibujados con el kit LK.
(() => {
  const sg = n => LK.menos(n);
  const dv = A => LK.F.val(LK.det(A));
  const par = n => (n < 0 ? `(${sg(n)})` : `${n}`);
  const pt = n => (n < 0 ? `(${n})` : `${n}`);
  const aviso = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };

  // ------------------------------------------------------------------- det = 0: el paralelogramo se aplasta
  // Primera columna u fija; la segunda es (wx, k) y su punta sube y baja. Se busca el k que hace A no invertible.  v { k }
  //   params { u, wx, k, k0, mira, ok }
  const PP = LK.plano({ x0: -1, x1: 6, y0: -3, y1: 4 }, 60, 134, 26);
  const dA = (p, k) => p.u[0] * k - p.u[1] * p.wx;
  XG.figura('ld-aplasta-columna', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: -3, max: 4, paso: 1, rot: () => 'w', en: v => [PP.X(p.wx), PP.Y(v.k)], de: (x, y) => (PP.oy - y) / PP.u }],
    ok: (v, p) => dA(p, v.k) === 0,
    sol: p => ({ k: p.k }),
    texto: p => `$k = ${p.k}$: las columnas $(${p.u.join(', ')})$ y $(${p.wx}, ${p.k})$ son paralelas y $\\det A = 0$`,
    alto: () => 236, pie: 'Arrastra la punta de la segunda columna, w.',
    dib(v, K, p, f) {
      const k = Math.round(v.k), [a, b] = p.u, M = [[a, p.wx], [b, k]], d = dA(p, k), O = [PP.X(0), PP.Y(0)], U = [PP.X(a), PP.Y(b)], W = [PP.X(p.wx), PP.Y(k)], S = [PP.X(a + p.wx), PP.Y(b + k)];
      let h = LK.rejilla(K, PP, { sin: true }) + LK.malla(K, PP, M, { n: 3, op: 0.22, sinBase: true, sinCuadro: true });
      h += K.p([O, U, S, W], 'fh') + LK.flecha(K, O[0], O[1], U[0], U[1], 'la', 'u') + LK.flecha(K, O[0], O[1], W[0], W[1], 'lg');
      h += LK.mat(K, 244, 30, M, { w: 32, h: 26, col: j => (j === 1 ? 'fhg' : ''), et: 'A =' });
      h += K.t(240, 112, 'la rejilla de fondo', 's tm', 'start') + K.t(240, 128, 'es la imagen de A', 's tm', 'start');
      return h + K.f(f, K.t(240, 160, `det = ${a}·${par(k)} − ${b}·${p.wx}`, 's', 'start') + K.t(240, 178, `= ${sg(d)}`, `s ${d === 0 ? 'to' : 'tf'}`, 'start')
        + K.t(240, 200, d === 0 ? 'cae en una recta:' : 'cubre el plano:', 's tm', 'start') + K.t(240, 216, d === 0 ? 'A no tiene inversa' : 'A es invertible', 's tm', 'start'));
    },
    lee: (v, p) => `$\\det\\begin{bmatrix} ${p.u[0]} & ${p.wx} \\\\ ${p.u[1]} & ${v.k} \\end{bmatrix} = ${p.u[0]} \\cdot ${pt(v.k)} - ${p.u[1]} \\cdot ${p.wx} = ${dA(p, v.k)}$`,
    aviso: (v, p) => `${p.mira} Con k = ${sg(v.k)} el paralelogramo todavía tiene área ${Math.abs(dA(p, v.k))}.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- cada operación de fila, su efecto
  //   params { A, ops: [texto de cada operación], metas, fichas, reglas: [lo que hace cada una], mira, trampas, ok }
  const yO = k => 46 + k * 62;
  XG.rotula('ld-tres-operaciones', {
    slots: () => [0, 1, 2].map(k => ({ x: 292, y: yO(k), w: 70, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => p.metas.map((m, k) => `${p.ops[k]}: $${m.replace('−', '-')}$`).join('; '),
    fondo(K, p, f) {
      let h = LK.mat(K, 12, 30, p.A, { w: 30, h: 26 }) + K.t(12, 18, 'la matriz A', 's tm', 'start') + K.t(12, 140, `det A = ${sg(dv(p.A))}`, 'ta', 'start');
      h += K.t(12, 166, 'cada una se hace', 's tm', 'start') + K.t(12, 182, 'sobre A sola', 's tm', 'start');
      for (let k = 0; k < 3; k++) {
        h += K.l(132, yO(k) - 28, 332, yO(k) - 28, 'ls') + K.t(132, yO(k) - 8, p.ops[k], '', 'start') + K.t(252, yO(k) + 5, 'det =', 's', 'end');
        h += K.f(f, K.t(132, yO(k) + 16, p.reglas[k], 's to', 'start'));
      }
      return h;
    },
    aviso, bien: p => p.ok,
  });

  // ------------------------------------------------------------------- det(kA) = kⁿ det A: la caja crece en las tres direcciones
  // A es 3 × 3 con det A = d0 (una caja de d0 × 1 × 1); se elige k para que det(kA) valga meta.  v { k }
  //   params { d0, meta, k, k0, mira, trampa, ok }
  XG.figura('ld-caja-escala', {
    ini: p => ({ k: p.k0 }),
    manijas: () => [{ k: 'k', min: -4, max: 4, paso: 1, et: 'k, el número que multiplica a A' }],
    ok: (v, p) => v.k ** 3 * p.d0 === p.meta,
    sol: p => ({ k: p.k }),
    texto: p => `$k = ${p.k}$: $\\det(${p.k}A) = ${p.k}^3 \\cdot ${p.d0} = ${p.meta}$`,
    alto: () => 262,
    dib(v, K, p, f) {
      const k = Math.round(v.k), a = Math.abs(k), d = k ** 3 * p.d0;
      let h = K.t(8, 16, `A es 3×3 y det A = ${p.d0}`, 's ta', 'start') + K.t(332, 16, `meta: det(kA) = ${sg(p.meta)}`, 's tm', 'end');
      h += K.caja([60, 130], 12, p.d0, 1, 1, 'fh', true) + K.t(60, 148, `A: volumen ${p.d0}`, 's tm', 'start');
      if (a) h += K.caja([200, 206], 11, p.d0 * a, a, a, k < 0 ? 'fhg' : 'fa', a <= 3);
      h += K.t(332, 40, `kA, con k = ${sg(k)}`, 's', 'end') + (k < 0 ? K.t(332, 58, 'k < 0: además se voltea', 's tf', 'end') : '');
      return h + K.f(f, K.t(8, 178, 'cada una de las 3 filas', 's tm', 'start') + K.t(8, 194, 'se multiplica por k:', 's tm', 'start')
        + K.t(8, 212, `${par(k)}³ · ${p.d0} = ${sg(d)}`, `s ${d === p.meta ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$\\det(${pt(v.k)}A) = ${pt(v.k)}^3 \\cdot ${p.d0} = ${v.k ** 3 * p.d0}$`,
    aviso: (v, p) => (v.k ** 3 * p.d0 === -p.meta ? p.trampa : `${p.mira} Con k = ${sg(v.k)}: k³ · ${p.d0} = ${sg(v.k ** 3 * p.d0)}.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- producto, transpuesta, inversa y múltiplo
  //   params { dA, dB, n, et: [rótulo de cada lugar], reglas, metas, fichas, mira, trampas, ok }
  const yP = k => 40 + k * 52;
  XG.rotula('ld-propiedades-fichas', {
    slots: p => p.metas.map((_, k) => ({ x: 292, y: yP(k), w: 70, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: p => yP(p.metas.length - 1) + 26,
    texto: p => p.et.map((e, k) => `${e} ${p.metas[k]}`).join('; '),
    fondo(K, p, f) {
      let h = K.t(8, 16, `A y B de ${p.n}×${p.n}: det A = ${sg(p.dA)}, det B = ${sg(p.dB)}`, 's ta', 'start');
      p.et.forEach((e, k) => { h += K.t(252, yP(k) + 5, e, '', 'end') + K.f(f, K.t(8, yP(k) + 5, p.reglas[k], 's to', 'start')); });
      return h;
    },
    aviso, bien: p => p.ok,
  });

  // ------------------------------------------------------------------- det(A + B) no es det A + det B
  //   params { A, B, metas: [det A, det B, det(A+B)], fichas, mira, trampas, ok }
  const xS = [56, 170, 284];
  XG.rotula('ld-suma-no-reparte', {
    slots: () => xS.map(x => ({ x, y: 128, w: 76, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 222,
    texto: p => `$\\det A = ${p.metas[0]}$, $\\det B = ${p.metas[1]}$, $\\det(A + B) = ${p.metas[2]}$`,
    fondo(K, p, f) {
      const S = p.A.map((r, i) => r.map((x, j) => x + p.B[i][j])), Ms = [p.A, p.B, S], et = ['A', 'B', 'A + B'];
      let h = '';
      Ms.forEach((M, k) => { const W = LK.matW(M, { w: 30 }); h += K.t(xS[k], 20, et[k], 'ta') + LK.mat(K, xS[k] - W / 2, 30, M, { w: 30, h: 26 }) + K.t(xS[k], 98, `det ${et[k].length > 1 ? `(${et[k]})` : et[k]}`, 's tm'); });
      h += K.t(113, 66, '+', 'ta') + K.t(227, 66, '=', 'ta');
      const [a, b, c] = Ms.map(dv), u = 11, y0 = 170;
      return h + K.f(f, K.t(8, y0, 'det A + det B', 's', 'start') + K.r(108, y0 - 11, a * u, 14, 'fh', 2) + K.r(108 + a * u, y0 - 11, b * u, 14, 'fhg', 2) + K.t(116 + (a + b) * u, y0, `${a + b}`, 's', 'start')
        + K.t(8, y0 + 26, 'det(A + B)', 's', 'start') + K.r(108, y0 + 15, c * u, 14, 'fho', 2) + K.t(116 + c * u, y0 + 26, `${c}`, 's to', 'start'));
    },
    aviso, bien: p => p.ok,
  });

  // ------------------------------------------------------------------- 3 × 3: la caja que se vuelve plana
  // Columnas a, b fijas y c = (c1, c2, k); la punta de c sube y baja. Con el k justo, c cae en el plano de a y b.  v { k }
  //   params { a, b, c: [c1, c2], k, k0, mira, ok }
  const C3 = LK.p3({ cx: 112, cy: 150, u: 26, az: 35, el: 22 });
  const M3 = (p, k) => [0, 1, 2].map(i => [p.a[i], p.b[i], [...p.c, k][i]]);
  const sumv = (...vs) => [0, 1, 2].map(i => vs.reduce((s, w) => s + w[i], 0));
  const caja = (K, C, a, b, c, cls = 'fh') => {
    const P = w => C.P(w), O = [0, 0, 0], ab = sumv(a, b), ac = sumv(a, c), bc = sumv(b, c), abc = sumv(a, b, c);
    const caras = [[O, a, ab, b], [O, a, ac, c], [O, b, bc, c], [c, ac, abc, bc], [b, ab, abc, bc], [a, ab, abc, ac]];
    return caras.map(q => K.p(q.map(P), cls)).join('') + [[O, a], [O, b], [O, c], [a, ab], [b, ab], [a, ac], [c, ac], [b, bc], [c, bc], [ab, abc], [ac, abc], [bc, abc]]
      .map(([x, y]) => { const s = P(x), t = P(y); return K.l(s[0], s[1], t[0], t[1], 'lm'); }).join('');
  };
  XG.figura('ld-caja-plana', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: -2, max: 4, paso: 1, rot: () => 'c', en: v => C3.P([...p.c, v.k]),
      de: (x, y) => { const [x0, y0] = C3.P([...p.c, 0]), [, y1] = C3.P([...p.c, 1]); return (y - y0) / (y1 - y0); } }],
    ok: (v, p) => dv(M3(p, v.k)) === 0,
    sol: p => ({ k: p.k }),
    texto: p => `$k = ${p.k}$: $\\mathbf{c} = (${p.c.join(', ')}, ${p.k})$ cae en el plano de $\\mathbf{a}$ y $\\mathbf{b}$, y $\\det = 0$`,
    alto: () => 250, pie: 'Arrastra la punta de c: sube y baja.',
    dib(v, K, p, f) {
      const k = Math.round(v.k), c = [...p.c, k], M = M3(p, k), d = dv(M);
      let h = LK.ejes3(K, C3, 3.4) + LK.plano3(K, C3, p.a, p.b, [0, 0, 0], 'fhg', 1.25) + caja(K, C3, p.a, p.b, c);
      h += LK.flecha3(K, C3, [0, 0, 0], p.a, 'la', 'a') + LK.flecha3(K, C3, [0, 0, 0], p.b, 'lo', 'b') + LK.flecha3(K, C3, [0, 0, 0], c, 'lg');
      h += LK.mat(K, 238, 32, M, { w: 28, h: 24, col: j => (j === 2 ? 'fhg' : '') }) + K.t(238, 22, '[a  b  c]', 's tm', 'start');
      h += K.t(8, 16, 'el plano de a y b, sombreado', 's tm', 'start');
      return h + K.f(f, K.t(236, 150, `det = ${sg(d)}`, `s ${d === 0 ? 'to' : 'tf'}`, 'start') + K.t(236, 170, d === 0 ? 'volumen 0: c en' : `volumen ${Math.abs(d)}`, 's', 'start')
        + K.t(236, 186, d === 0 ? 'el plano de a y b' : 'tiene grosor', 's', 'start') + K.t(236, 206, d === 0 ? 'no invertible' : 'invertible', 's tm', 'start'));
    },
    lee: (v, p) => { const M = M3(p, v.k); return `$\\det\\begin{bmatrix} ${M.map(r => r.join(' & ')).join(' \\\\ ')} \\end{bmatrix} = ${dv(M)}$`; },
    aviso: (v, p) => `${p.mira} Con k = ${sg(v.k)} la caja tiene volumen ${Math.abs(dv(M3(p, v.k)))}: c todavía sale del plano.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: la cadena de factores
  // Cada tiro: una expresión con determinantes conocidos. Se fija su valor; al soltar, cada propiedad aporta un factor y la
  // marca recorre la recta numérica multiplicando.  tiro { q, fac: [[rótulo, número o [n, d]]], et }
  const XR = x => 30 + (x + 12) / 24 * 280;
  const valF = q => (Array.isArray(q) ? LK.F(q[0], q[1]) : LK.F(q));
  const prod = t => t.fac.reduce((s, [, q]) => LK.F.mul(s, valF(q)), LK.F(1));
  XG.tiros('ld-cadena-det', {
    perilla: t => ({ et: t.et || 'el determinante', min: -12, max: 12, cara: v => sg(v), lee: v => `vale ${sg(v)}` }),
    meta: t => LK.F.val(prod(t)), alto: 184, ms: 1900, pie: 'Fija el valor y suelta.',
    dib(t, v, K, p, f) {
      const n = t.fac.length;
      let h = K.l(XR(-12), 132, XR(12), 132, 'lm');
      for (let x = -12; x <= 12; x++) h += K.l(XR(x), 128, XR(x), 136, x === 0 ? 'lm gr' : 'ls') + (x % 4 === 0 ? K.t(XR(x), 152, sg(x), 's tm') : '');
      let run = LK.F(1), xs = [1];
      t.fac.forEach(([, q]) => { run = LK.F.mul(run, valF(q)); xs.push(LK.F.val(run)); });
      const w = Math.min(92, 300 / n);
      t.fac.forEach(([et], i) => {
        const x = 20 + i * (w + 8), on = v != null && f * n > i;
        h += K.r(x, 30, w, 30, on ? 'fho' : 'fh', 6) + K.t(x + w / 2, 50, et, 's');
        if (i) h += K.t(x - 4, 50, '·', 'ta');
      });
      if (v == null) return h + K.c(XR(1), 132, 5, 'fk') + K.t(XR(1), 116, '1', 's tm');
      const s = Math.min(n, f * n), i = Math.floor(s), r = s - i, xa = xs[Math.min(i, n)], xb = xs[Math.min(i + 1, n)], cur = xa + (xb - xa) * r;
      h += K.l(XR(v), 104, XR(v), 132, 'la') + K.p([[XR(v), 104], [XR(v) + 12, 109], [XR(v), 114]], 'fAi') + K.t(XR(v), 98, 'tú', 's ta');
      h += K.c(XR(Math.max(-12.4, Math.min(12.4, cur))), 132, 6, 'fk');
      const d = xs[n], bien = v === d;
      return h + K.f(f * 3 - 2, K.t(170, 80, `= ${LK.ftxt(prod(t))}`, `${bien ? 'to' : 'tf'}`) + K.c(XR(d), 132, 8, bien ? 'fo' : 'fF'));
    },
    falla: (t, v) => (v === -LK.F.val(prod(t)) ? 'El tamaño está bien, pero el signo no: revisa los factores negativos.' : 'No cuadra: cada propiedad da un factor (kⁿ, 1/det, det de cada matriz). Multiplícalos uno por uno.'),
    cuenta: t => `$${t.fac.map(([, q]) => `${LK.ftex(valF(q))}`.replace(/^-.*$/, m => `(${m})`)).join(' \\cdot ')} = ${LK.ftex(prod(t))}$`,
  });
})();
