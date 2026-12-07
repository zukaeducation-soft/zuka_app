// Álgebra Lineal · juegos de la lección lin-17 «Espacios vectoriales» (spec 2026-12-07-curso-algebra-lineal). Un espacio vectorial
// es cualquier conjunto donde sumar y escalar cumplen las mismas reglas que las flechas: aquí se suman flechas, matrices (como
// imágenes de cuatro píxeles), polinomios (como curvas) y señales, y se ven conjuntos que rompen una regla con su contraejemplo
// dibujado. Armazones de figura-kit.js con el kit LK; sin lienzo ni colores propios.
(() => {
  const sg = n => LK.menos(String(n));
  // Plano con escalas propias en x y en y: X(x), Y(y) a píxeles.
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, L, T, ux, uy, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const cuadro = (K, P, cada = 1) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x += 1) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y += 1) if (y % cada === 0 || y === 0) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  // Curva y = g(x) recortada al cuadro (se parte donde se sale).
  const curva = (K, P, g, cls) => {
    let h = '', tramo = [];
    const cierra = () => { if (tramo.length > 1) h += K.pl(tramo, cls); tramo = []; };
    for (let i = 0; i <= 80; i++) {
      const x = P.x0 + (P.x1 - P.x0) * i / 80, y = g(x);
      if (y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) tramo.push([P.X(x), P.Y(y)]); else cierra();
    }
    cierra();
    return h;
  };
  // Polinomio por sus coeficientes, del grado mayor al término independiente.
  const ev = c => x => c.reduce((s, a) => s * x + a, 0);
  const pot = (k, tex) => (k === 0 ? '' : k === 1 ? 'x' : tex ? `x^${k}` : `x${'⁰¹²³⁴'[k]}`);
  const ptxt = (c, tex = false) => {
    const n = c.length - 1, m = tex ? '-' : '−';
    let s = '';
    c.forEach((a, i) => {
      if (!a) return;
      const k = n - i, A = Math.abs(a), t = `${A === 1 && k ? '' : A}${pot(k, tex)}`;
      s += s ? ` ${a < 0 ? m : '+'} ${t}` : `${a < 0 ? m : ''}${t}`;
    });
    return s || '0';
  };
  const vtxt = v => `(${v.map(sg).join(', ')})`;
  const trap = (p, i, val) => p.trampas?.[`${i}:${val}`];

  // ------------------------------------------------------------------ ℝ²: la regla distributiva k(u + v) = ku + kv
  // Se arrastra la punta de w hasta k(u + v). Al comprobar salen los dos caminos: estirar la suma, o sumar lo estirado.
  //   params { u, v, k, ini: [x, y], ok }   v { x, y }
  const PD = LK.plano({ x0: -7, x1: 7, y0: -3, y1: 6 }, 170, 150, 22);
  const kuv = p => [0, 1].map(i => LK.F.mul(p.k, LK.F.add(p.u[i], p.v[i])).n);
  XG.figura('le-distribuye', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-7, -3], max: [7, 6], paso: 1, rot: () => 'w', en: v => [PD.X(v.x), PD.Y(v.y)], de: (x, y) => [(x - PD.ox) / PD.u, (PD.oy - y) / PD.u] }],
    ok: (v, p) => { const t = kuv(p); return v.x === t[0] && v.y === t[1]; },
    sol: p => { const t = kuv(p); return { x: t[0], y: t[1] }; },
    texto: p => `$${p.k}(\\mathbf{u} + \\mathbf{v}) = (${kuv(p).join(', ')})$`,
    alto: () => 236, pie: 'Arrastra la punta de w.',
    dib(v, K, p, f) {
      const { u, k } = p, w = p.v, O = [PD.X(0), PD.Y(0)], t = kuv(p), ku = u.map(a => k * a), s = [u[0] + w[0], u[1] + w[1]];
      let h = LK.rejilla(K, PD) + K.t(8, 14, `k = ${sg(k)}`, 's ta', 'start')
        + LK.flecha(K, O[0], O[1], PD.X(u[0]), PD.Y(u[1]), 'lg', 'u') + LK.flecha(K, O[0], O[1], PD.X(w[0]), PD.Y(w[1]), 'lo', 'v')
        + LK.flecha(K, O[0], O[1], PD.X(v.x), PD.Y(v.y), 'la gr');
      const bien = v.x === t[0] && v.y === t[1];
      return h + K.f(f, LK.flecha(K, O[0], O[1], PD.X(s[0]), PD.Y(s[1]), 'lm d', 'u + v')
        + LK.flecha(K, O[0], O[1], PD.X(ku[0]), PD.Y(ku[1]), 'lg d') + LK.flecha(K, PD.X(ku[0]), PD.Y(ku[1]), PD.X(t[0]), PD.Y(t[1]), 'lo d')
        + K.c(PD.X(t[0]), PD.Y(t[1]), 6, 'fo') + K.t(332, 232, `ku + kv = k(u + v) = ${vtxt(t)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `$\\mathbf{w} = (${v.x}, ${v.y})$`,
    aviso(v, p) {
      const { u, k } = p, w = p.v, es = (a, b) => v.x === a && v.y === b;
      if (es(u[0] + w[0], u[1] + w[1])) return `Ese es u + v: falta estirarlo ${k} veces.`;
      if (es(k * u[0] + w[0], k * u[1] + w[1])) return 'Estiraste solo u: el escalar multiplica a los dos sumandos.';
      if (es(u[0] + k * w[0], u[1] + k * w[1])) return 'Estiraste solo v: el escalar multiplica a los dos sumandos.';
      return 'w todavía no es k(u + v): suma primero u + v, punta con cola, y luego estira esa flecha.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- matrices como vectores: C = A + c·B, casilla por casilla
  // Una matriz 2×2 es una imagen de cuatro píxeles: cada casilla, una barra. Se elige c con la regla.  v { c }
  //   params { A, B, C, c0, mira, trampas: { 'c': aviso }, ok }
  const cSol = p => { for (let c = -6; c <= 6; c++) if ([0, 1].every(i => [0, 1].every(j => LK.F.add(p.A[i][j], LK.F.mul(c, p.B[i][j])).n === p.C[i][j]))) return c; return null; };
  const BX = [62, 132, 208, 278], BY = 134, BU = 3.6;
  const barra = (K, x, a, b, cls) => { const lo = Math.max(-11, Math.min(a, b)), hi = Math.min(11, Math.max(a, b)); return hi > lo ? K.r(x - 8, BY - hi * BU, 16, (hi - lo) * BU, cls, 2) : ''; };
  XG.figura('le-escala-matriz', {
    ini: p => ({ c: p.c0 }),
    manijas: () => [{ k: 'c', min: -4, max: 4, paso: 1, et: 'c: cuántas veces se suma B' }],
    ok: (v, p) => v.c === cSol(p),
    sol: p => ({ c: cSol(p) }),
    texto: p => `$c = ${cSol(p)}$`,
    alto: () => 236,
    dib(v, K, p, f) {
      const c = Math.round(v.c), cB = p.B.map(r => r.map(b => c * b)), S = p.A.map((r, i) => r.map((a, j) => a + cB[i][j])), bien = c === cSol(p);
      let h = K.t(62, 16, 'A', 's tg') + K.t(170, 16, 'c·B', 's ta') + K.t(280, 16, 'C', 's to')
        + LK.mat(K, 22, 22, p.A) + K.t(116, 52, '+', 'tm') + LK.mat(K, 128, 22, cB) + K.t(226, 52, '=', 'tm') + LK.mat(K, 238, 22, p.C)
        + K.l(34, BY, 306, BY, 'lm');
      ['₁₁', '₁₂', '₂₁', '₂₂'].forEach((s, k) => {
        const i = k >> 1, j = k & 1, a = p.A[i][j];
        h += K.t(BX[k], 96, `c${s}`.replace('c', 'casilla '), 's tm') + barra(K, BX[k] - 9, 0, a, 'fg') + barra(K, BX[k] + 9, a, a + cB[i][j], 'fa');
        h += K.f(f, K.l(BX[k] - 20, BY - Math.max(-11, Math.min(11, p.C[i][j])) * BU, BX[k] + 20, BY - Math.max(-11, Math.min(11, p.C[i][j])) * BU, `${S[i][j] === p.C[i][j] ? 'lo' : 'lf'} gr`));
      });
      return h + K.f(f, K.t(170, 186, bien ? 'A + c·B = C en las cuatro casillas' : 'A + c·B no da C en todas las casillas', `s ${bien ? 'to' : 'tf'}`));
    },
    lee: (v, p) => { const c = v.c; return `$A + (${c})B = \\begin{bmatrix} ${p.A[0][0] + c * p.B[0][0]} & ${p.A[0][1] + c * p.B[0][1]} \\\\ ${p.A[1][0] + c * p.B[1][0]} & ${p.A[1][1] + c * p.B[1][1]} \\end{bmatrix}$`; },
    aviso: (v, p) => p.trampas?.[v.c] || `${p.mira} Con c = ${sg(v.c)}, la casilla de arriba a la izquierda da ${sg(p.A[0][0] + v.c * p.B[0][0])} y debe dar ${sg(p.C[0][0])}.`,
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- polinomios como curvas que se suman: p + q = r
  // Se arrastra la recta q por dos puntos (en x = 0 y en x = 1); al comprobar se dibuja p + q encima de r.  v { q0, q1 }
  //   params { p: [a, b, c], r: [a, b, c], ini: [q0, q1], ok, et }
  const PP = caja(-1, 4, -6, 6, 30, 26, 56, 16);
  const qDe = p => { const d = p.r.map((a, i) => LK.F.sub(a, p.p[i])); return { a: d[1].n, b: d[2].n }; };
  XG.figura('le-suma-polinomios', {
    ini: p => ({ q0: p.ini[0], q1: p.ini[1] }),
    manijas: () => [
      { k: 'q0', min: -6, max: 6, paso: 1, rot: () => 'q', en: v => [PP.X(0), PP.Y(v.q0)], de: (x, y) => PP.y1 - (y - PP.T) / PP.uy },
      { k: 'q1', min: -6, max: 6, paso: 1, rot: () => 'q', en: v => [PP.X(1), PP.Y(v.q1)], de: (x, y) => PP.y1 - (y - PP.T) / PP.uy }],
    ok: (v, p) => { const q = qDe(p); return v.q0 === q.b && v.q1 === q.a + q.b; },
    sol: p => { const q = qDe(p); return { q0: q.b, q1: q.a + q.b }; },
    texto: p => { const q = qDe(p); return `$q(x) = ${ptxt([q.a, q.b], true)}$`; },
    alto: () => 246, pie: 'Arrastra los dos puntos de la recta q.',
    dib(v, K, p, f) {
      const a = v.q1 - v.q0, b = v.q0, g = ev(p.p), s = [p.p[0], p.p[1] + a, p.p[2] + b], bien = s.every((x, i) => x === p.r[i]);
      let h = cuadro(K, PP) + K.t(PP.X(4) - 2, PP.Y(0) - 5, 'x', 's tm', 'end')
        + curva(K, PP, g, 'lg gr') + curva(K, PP, x => a * x + b, 'la gr')
        + K.t(332, 16, `p(x) = ${ptxt(p.p)}`, 's tg', 'end') + K.t(332, 34, `q(x) = ${ptxt([a, b])}`, 's ta', 'end')
        + K.t(8, 240, `meta: r(x) = ${ptxt(p.r)}`, 's tm', 'start');
      return h + K.f(f, curva(K, PP, ev(p.r), 'lo gr d') + curva(K, PP, ev(s), 'lf')
        + K.t(332, 52, `p + q = ${ptxt(s)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `$q(x) = ${ptxt([v.q1 - v.q0, v.q0], true)}$`,
    aviso(v, p) {
      const q = qDe(p), a = v.q1 - v.q0, b = v.q0;
      if (a === -q.a && b === -q.b) return 'Restaste al revés: si p + q = r, entonces q = r − p, no p − r.';
      if (b === q.b) return 'El término independiente ya cuadra; falta el coeficiente de x: mira cuánto sube q de x = 0 a x = 1.';
      if (a === q.a) return 'La inclinación de q ya cuadra; falta el término independiente, que es q(0).';
      return 'p + q todavía no es r. Suma coeficiente a coeficiente: el de x² ya coincide, mira el de x y el número solo.';
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------- un polinomio es la lista de sus coeficientes
  // Se arma la combinación a·p + b·q casilla por casilla.  params { p, q, a, b, metas, fichas, mira, trampas, ok }
  const yC = i => 58 + i * 46;
  XG.rotula('le-coeficientes', {
    slots: () => [0, 1, 2].map(i => ({ x: 236, y: yC(i), w: 64, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 196,
    texto: p => p.metas.join(', '),
    fondo: (K, p, f) => {
      const op = `${p.a === 1 ? '' : `${p.a}·`}p ${p.b < 0 ? '−' : '+'} ${Math.abs(p.b) === 1 ? '' : `${Math.abs(p.b)}·`}q`;
      let h = K.t(8, 16, `p = ${ptxt(p.p)}`, 's tg', 'start') + K.t(332, 16, `q = ${ptxt(p.q)}`, 's ta', 'end')
        + K.t(28, yC(1) + 5, `${p.a === 1 ? '' : p.a}`, 'tm', 'middle') + LK.vec(K, 38, 31, p.p, { h: 46, w: 34 })
        + K.t(104, yC(1) + 5, p.b < 0 ? '−' : '+', 'tm') + K.t(122, yC(1) + 5, Math.abs(p.b) === 1 ? '' : `${Math.abs(p.b)}`, 'tm')
        + LK.vec(K, 132, 31, p.q, { h: 46, w: 34 }) + K.t(192, yC(1) + 5, '=', 'tm')
        + LK.mat(K, 196, 31, [[''], [''], ['']], { h: 46, w: 66 })
        + ['x²', 'x', '1'].map((s, i) => K.t(300, yC(i) + 5, s, 's tm', 'start')).join('');
      return h + K.f(f, K.t(170, 192, `${op} = ${ptxt(p.metas.map(m => +m.replace('−', '-')))}`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return trap(p, i, q[i][0]) || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------- el cero (o el opuesto) de un espacio con operaciones raras
  // V = números positivos con u ⊕ v = u·v y k ⊙ u = uᵏ. Se arrastra z por la recta.  v { z } (pasos de 1/4)
  //   params { modo: 'cero' | 'opuesto', a, ini, ok }
  const ZX = x => 30 + x * 35, ZY = 150;
  const zMeta = p => (p.modo === 'cero' ? LK.F(1) : LK.F(1, p.a));
  const zq = z => LK.F(Math.round(z * 4), 4);
  XG.figura('le-cero-raro', {
    ini: p => ({ z: p.ini }),
    manijas: () => [{ k: 'z', min: 0, max: 4, paso: 0.25, rot: () => 'z', en: v => [ZX(v.z), ZY], de: x => (x - 30) / 35 }],
    ok: (v, p) => zq(v.z).n > 0 && LK.F.eq(zq(v.z), zMeta(p)),
    sol: p => ({ z: LK.F.val(zMeta(p)) }),
    texto: p => `$z = ${LK.ftex(zMeta(p))}$`,
    alto: () => 196, pie: 'Arrastra z por la recta de los positivos.',
    dib(v, K, p, f) {
      const z = zq(v.z), xs = p.modo === 'cero' ? [2, 3] : [p.a];
      let h = K.t(8, 16, 'V: los números positivos', 's tm', 'start') + K.t(8, 34, 'u ⊕ v = u·v   k ⊙ u = uᵏ', 's ta', 'start')
        + K.t(332, 16, p.modo === 'cero' ? 'busca el cero de V' : `busca el opuesto de ${p.a}`, 's tg', 'end')
        + K.l(ZX(0), ZY, ZX(8.6), ZY, 'lm') + K.ar(ZX(8.2), ZY, ZX(8.8), ZY, 'lm');
      for (let k = 0; k <= 8; k++) h += K.l(ZX(k), ZY - 5, ZX(k), ZY + 5, 'lm') + K.t(ZX(k), ZY + 20, `${k}`, 's tm');
      h += K.c(ZX(0), ZY, 4, 'ff') + K.t(ZX(0), ZY + 36, 'fuera de V', 's tf');
      if (p.modo !== 'cero') h += K.t(ZX(1), ZY - 52, 'cero de V', 's tm') + K.l(ZX(1), ZY - 46, ZX(1), ZY - 8, 'lm d');
      return h + K.f(f, xs.map((x, i) => {
        const r = LK.F.mul(x, z), rv = Math.min(8.4, LK.F.val(r)), y = ZY - 20 - i * 26, meta = p.modo === 'cero' ? x : 1, si = LK.F.eq(r, meta), et = `${x} ⊕ ${LK.ftxt(z)} = ${LK.ftxt(r)}${si ? ' ✓' : ' ✗'}`;
        return K.c(ZX(x), ZY, 4, 'fk') + K.ar(ZX(x), y, ZX(rv), y, si ? 'lo' : 'lf') + (ZX(Math.max(x, rv)) > 250 ? K.t(ZX(Math.min(x, rv)) - 8, y + 4, et, `s ${si ? 'to' : 'tf'}`, 'end') : K.t(ZX(Math.max(x, rv)) + 8, y + 4, et, `s ${si ? 'to' : 'tf'}`, 'start'));
      }).join(''));
    },
    lee: (v, p) => { const z = zq(v.z), x = p.modo === 'cero' ? 2 : p.a; return `$${x} \\oplus ${LK.ftex(z)} = ${x} \\cdot ${LK.ftex(z)} = ${LK.ftex(LK.F.mul(x, z))}$`; },
    aviso(v, p) {
      const z = zq(v.z);
      if (!z.n) return p.modo === 'cero' ? 'El 0 de siempre ni siquiera está en V, y 2 ⊕ 0 = 0, no 2: aquí el cero es otro número.' : 'El 0 no está en V: solo hay números positivos.';
      if (p.modo !== 'cero' && LK.F.eq(z, 1)) return `1 es el cero de V, no el opuesto: ${p.a} ⊕ 1 = ${p.a}, y debía dar el cero.`;
      if (p.modo !== 'cero' && LK.F.eq(z, p.a)) return `Ese es el mismo ${p.a}: ${p.a} ⊕ ${p.a} = ${p.a * p.a}, que no es el cero de V.`;
      const x = p.modo === 'cero' ? 2 : p.a, r = LK.F.mul(x, z);
      return p.modo === 'cero' ? `2 ⊕ ${LK.ftxt(z)} = ${LK.ftxt(r)}, no 2: el cero de V deja a todo vector igual.` : `${p.a} ⊕ ${LK.ftxt(z)} = ${LK.ftxt(r)}: tiene que dar el cero de V, que es 1.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- ¿qué regla falla? con el contraejemplo dibujado
  // Cada renglón: un conjunto con sus operaciones; se arrastra la regla que falla (o «es espacio»). Al comprobar sale el
  // contraejemplo, con dos flechas en un cuadrito.  params { filas: [{ t1, t2, ce, fig: [[x, y] original, [x, y] resultado] }], metas, fichas, mira, ok }
  const yA = i => 52 + i * 62;
  const mini = (K, cx, cy, a, b) => {
    const s = 5;
    return K.l(cx - 22, cy, cx + 22, cy, 'ls') + K.l(cx, cy - 22, cx, cy + 22, 'ls') + LK.flecha(K, cx, cy, cx + a[0] * s, cy - a[1] * s, 'lg') + LK.flecha(K, cx, cy, cx + b[0] * s, cy - b[1] * s, 'lf');
  };
  XG.rotula('le-axioma-roto', {
    slots: p => p.filas.map((_, i) => ({ x: 276, y: yA(i), w: 116, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '),
    alto: p => yA(p.filas.length - 1) + 44,
    fondo: (K, p, f) => K.t(8, 16, 'Cada renglón: un conjunto con su suma y su escalar.', 's tm', 'start') + p.filas.map((r, i) => {
      const y = yA(i);
      return (i ? K.l(8, y - 31, 332, y - 31, 'ls') : '') + K.t(8, y - 8, r.t1, 's', 'start') + K.t(8, y + 9, r.t2, 's ta', 'start')
        + K.f(f, K.t(8, y + 26, r.ce, 's tf', 'start') + (r.fig ? mini(K, 196, y - 2, r.fig[0], r.fig[1]) : ''));
    }).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return trap(p, i, q[i][0]) || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------- en movimiento: una señal es un vector y k·f la amplifica
  // Se fija k y al soltar la curva crece de f a k·f; el pico tiene que tocar la línea de la meta.
  //   tiro { q, c: [coeficientes en t], H: altura de la meta, r: k, et }
  const pico = c => { const a = LK.F(c[0]), b = LK.F(c[1]), t = LK.F.div(LK.F.neg(b), LK.F.mul(2, a)); return LK.F.add(LK.F.mul(a, LK.F.mul(t, t)), LK.F.add(LK.F.mul(b, t), c[2])); };
  XG.tiros('le-amplifica-senal', {
    perilla: t => ({ et: t.et || 'k: cuántas veces se amplifica', min: 0, max: 8, cara: v => v, lee: v => `k = ${v}` }),
    meta: t => t.r, alto: 190, ms: 1500, pie: 'Fija k y suelta: la señal se estira.',
    dib(t, v, K, p, f) {
      const P = caja(0, 4, -0.4 * t.H, 1.35 * t.H, 34, 24, 70, 140 / (1.75 * t.H)), g = ev(t.c), pk = LK.F.val(pico(t.c));
      let h = K.l(P.X(0), P.Y(0), P.X(4), P.Y(0), 'lm') + K.l(P.X(0), P.Y(P.y0), P.X(0), P.Y(P.y1), 'lm') + K.t(P.X(4), P.Y(0) + 14, 't', 's tm', 'end')
        + K.l(P.X(0), P.Y(t.H), P.X(4), P.Y(t.H), 'lo d') + K.t(332, P.Y(t.H) - 5, `meta: ${t.H}`, 's to', 'end')
        + curva(K, P, g, 'lg') + K.t(8, 16, `f(t) = ${ptxt(t.c).replace(/x/g, 't')}`, 's tg', 'start');
      if (v == null) return h;
      const k = 1 + (v - 1) * f, ok = v === t.r;
      return h + curva(K, P, x => k * g(x), `${f >= 1 ? (ok ? 'lo' : 'lf') : 'la'} gr`)
        + K.f(f * 3 - 2, K.t(332, 186, `pico de ${v}·f: ${v}·${LK.ftxt(pico(t.c))} = ${LK.ftxt(LK.F.mul(v, pico(t.c)))}`, `s ${ok ? 'to' : 'tf'}`, 'end'))
        + (pk ? '' : '');
    },
    falla: (t, v) => { const r = LK.F.mul(v, pico(t.c)), H = LK.F(t.H); return LK.F.val(r) > t.H ? `Con k = ${v} el pico sube a ${LK.ftxt(r)}: se pasa de ${t.H}.` : `Con k = ${v} el pico llega a ${LK.ftxt(r)}: no alcanza ${LK.ftxt(H)}.`; },
    cuenta: t => `$${t.r} \\cdot ${LK.ftex(pico(t.c))} = ${t.H}$`,
  });
})();
