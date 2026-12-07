// Álgebra Lineal · juegos de la lección lin-11 «La matriz inversa» (spec 2026-12-07-curso-algebra-lineal).
// La inversa deshace lo que hace A: devolver la rejilla deformada a su sitio, la fórmula del 2×2, la caja que se aplana cuando no
// hay inversa, el orden al deshacer una cadena ((ABC)⁻¹ = C⁻¹B⁻¹A⁻¹), volver al origen con A⁻¹b, Gauss-Jordan sobre [A | I] y, en
// movimiento, una máquina que descifra letras. Armazones de figura-kit.js; dibujo con LK y XPK.
(() => {
  const F = LK.F, ft = LK.ftxt;
  const tx = M => `\\begin{bmatrix} ${M.map(r => r.map(LK.ftex).join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;
  const vt = v => `\\begin{bmatrix} ${v.map(LK.ftex).join(' \\\\ ')} \\end{bmatrix}`;
  const par = v => `(${v.map(ft).join(', ')})`;
  const igual = (A, B) => A.length === B.length && A.every((r, i) => r.every((x, j) => F.eq(x, B[i][j])));
  const r2 = x => Math.round(x * 100) / 100;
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
  const LETRA = v => (v >= 1 && v <= 26 ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[v - 1] : '—');

  // ---------------------------------------------------------------------- deshacer la deformación: B tal que BA = I
  // La rejilla está deformada por A; se arrastran las columnas de B. Al comprobar se ve BA: la identidad si B = A⁻¹.
  //   v { ax, ay, bx, by }   params { A (det ±1), ok }
  const PD = LK.plano({ x0: -3.5, x1: 3.5, y0: -3.5, y1: 3.5 }, 226, 122, 24);
  const deB = v => [[v.ax, v.bx], [v.ay, v.by]];
  const cuad = (K, P, M, cls) => K.p([[0, 0], [1, 0], [1, 1], [0, 1]].map(q => en(P, imN(M, q))), cls);
  XG.figura('lm-deshace-rejilla', {
    ini: () => ({ ax: 1, ay: 0, bx: 0, by: 1 }),
    manijas: () => [
      { k: ['ax', 'ay'], min: [-3, -3], max: [3, 3], paso: 1, rot: () => '1', en: v => en(PD, [v.ax, v.ay]), de: (x, y) => [(x - PD.ox) / PD.u, (PD.oy - y) / PD.u] },
      { k: ['bx', 'by'], min: [-3, -3], max: [3, 3], paso: 1, rot: () => '2', en: v => en(PD, [v.bx, v.by]), de: (x, y) => [(x - PD.ox) / PD.u, (PD.oy - y) / PD.u] }],
    ok: (v, p) => igual(deB(v), LK.num(LK.inv(p.A))),
    sol: p => { const B = LK.num(LK.inv(p.A)); return { ax: B[0][0], ay: B[1][0], bx: B[0][1], by: B[1][1] }; },
    texto: p => `$A^{-1} = ${tx(LK.inv(p.A))}$`,
    alto: () => 244, pie: 'Arrastra 1 y 2: son las columnas de B.',
    dib(v, K, p, f) {
      const B = deB(v), A = LK.num(p.A), BA = [[B[0][0] * A[0][0] + B[0][1] * A[1][0], B[0][0] * A[0][1] + B[0][1] * A[1][1]], [B[1][0] * A[0][0] + B[1][1] * A[1][0], B[1][0] * A[0][1] + B[1][1] * A[1][1]]];
      const O = en(PD, [0, 0]), E1 = en(PD, [1, 0]), E2 = en(PD, [0, 1]);
      let h = LK.rejilla(K, PD, { sin: true }) + malla(K, PD, A, { cls: 'lg', op: 0.45 }) + cuad(K, PD, A, 'fn')
        + K.t(8, 16, 'A deformó el plano', 's tg', 'start') + LK.mat(K, 34, 24, p.A, { w: 26, h: 20, et: 'A =' })
        + K.t(8, 98, 'tu matriz', 's ta', 'start') + LK.mat(K, 34, 106, B.map(r => r.map(r2)), { w: 26, h: 20, et: 'B =', cls: () => 'ta' })
        + K.c(...E1, 3.5, 'fk') + K.t(E1[0] + 4, E1[1] + 14, 'e₁', 's', 'start') + K.c(...E2, 3.5, 'fk') + K.t(E2[0] - 5, E2[1] - 5, 'e₂', 's', 'end');
      h += LK.flecha(K, ...O, ...en(PD, [v.ax, v.ay]), 'la') + LK.flecha(K, ...O, ...en(PD, [v.bx, v.by]), 'la');
      return h + K.f(f, malla(K, PD, BA, { cls: 'lo', op: 0.6 }) + cuad(K, PD, BA, 'fO') + K.t(8, 180, 'B·A al final:', 's to', 'start')
        + LK.mat(K, 40, 188, BA.map(r => r.map(r2)), { w: 26, h: 20, et: 'BA =', cls: () => 'to' }));
    },
    lee: (v, p) => `$B = ${tx(deB(v))}$, $BA = ${tx(LK.mul(deB(v), p.A))}$`,
    aviso(v, p) {
      const B = deB(v), A = LK.num(p.A), [[a, b], [c, d]] = A;
      if (igual(B, A)) return 'Esa es A otra vez: aplicarla dos veces deforma el doble, no deshace.';
      if (igual(B, [[d, b], [c, a]])) return 'Intercambiaste a y d, pero falta cambiarles el signo a b y a c.';
      if (igual(B, [[a, -b], [-c, d]])) return 'Cambiaste los signos de b y c, pero a y d también se intercambian.';
      if (igual(B, [[a, c], [b, d]])) return 'Esa es la transpuesta de A: voltea la matriz, pero no deshace lo que A hizo.';
      const q = LK.num(LK.mul(B, p.A));
      return `Con tu B, B·A manda e₁ a (${q[0][0]}, ${q[1][0]}) y e₂ a (${q[0][1]}, ${q[1][1]}): para deshacer, los dos deben volver a su sitio.`;
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------------------------- la fórmula del 2 × 2
  // A⁻¹ = (1 / (ad − bc)) · [d −b; −c a]: se arrastran el número de afuera y las cuatro casillas.
  //   params { A, extra, ok }
  const metasF = p => { const [[a, b], [c, d]] = p.A; return [ft(a * d - b * c), ft(d), ft(-b), ft(-c), ft(a)]; };
  XG.rotula('lm-formula-dos', {
    slots: () => [{ x: 196, y: 92, w: 42, h: 32 }, { x: 254, y: 52, w: 42, h: 32 }, { x: 304, y: 52, w: 42, h: 32 }, { x: 254, y: 96, w: 42, h: 32 }, { x: 304, y: 96, w: 42, h: 32 }],
    fichas: p => [...metasF(p), ...p.extra], metas: metasF,
    texto: p => { const [[a, b], [c, d]] = p.A; return `$A^{-1} = \\tfrac{1}{${a * d - b * c}}${tx([[d, -b], [-c, a]])}$`; }, alto: () => 196,
    fondo(K, p, f) {
      const [[a, b], [c, d]] = p.A;
      let h = LK.mat(K, 34, 38, p.A, { w: 40, h: 34, et: 'A =', cls: (i, j) => (i === j ? 'ta' : 'tg') })
        + K.t(170, 78, 'A⁻¹ =', '', 'end') + K.t(196, 58, '1', 'b') + K.l(176, 70, 216, 70, 'lm')
        + K.pl([[234, 32], [228, 32], [228, 116], [234, 116]], 'lk-cb') + K.pl([[324, 32], [330, 32], [330, 116], [324, 116]], 'lk-cb')
        + K.t(8, 22, 'el número de afuera es ad − bc', 's tm', 'start');
      return h + K.f(f, `<path class="xl lo d" d="M64 52 Q100 30 104 82" fill="none"/>`
        + K.t(8, 150, `ad − bc = ${LK.menos(a)}·${LK.menos(d)} − ${LK.menos(b)}·${LK.menos(c)} = ${LK.menos(a * d - b * c)}`, 's to', 'start')
        + K.t(8, 170, 'a y d se cambian; b y c cambian de signo', 's to', 'start') + K.t(8, 190, 'comprobación: A·A⁻¹ = I', 's tm', 'start'));
    },
    aviso(q, p) {
      const [[a, b], [c, d]] = p.A, m = metasF(p), i = m.findIndex((x, k) => q[k][0] !== x), y = q[i][0];
      if (i === 0) return y === ft(a * d + b * c) ? 'Sumaste: el número de afuera es ad − bc, con resta.' : y === ft(b * c - a * d) ? 'Restaste al revés: es ad − bc, en ese orden.' : 'El número de afuera es el determinante, ad − bc.';
      if (i === 1 || i === 4) return y === ft(i === 1 ? a : d) ? 'a y d cambian de lugar: arriba a la izquierda va d.' : 'En la diagonal van a y d, intercambiadas y con su mismo signo.';
      return y === ft(i === 2 ? b : c) ? 'b y c se quedan en su sitio, pero con el signo cambiado.' : 'Fuera de la diagonal van b y c en su sitio, con el signo cambiado.';
    },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- sin inversa: la caja de las columnas se aplana
  // Las columnas de A forman una caja en 3D; la tercera depende de k. Se busca la k que la aplana (det A = 0).  v { k }
  //   params { c: [c1, c2, c3] con 'k' donde va el número que se mueve, min, max, k0, ok }
  const conK = (c, k) => c.map(col => col.map(x => (x === 'k' ? k : x)));
  const matK = (p, k) => { const c = conK(p.c, k); return [0, 1, 2].map(i => c.map(col => col[i])); };
  const raiz = p => { for (let k = p.min; k <= p.max; k++) if (F.cero(LK.det(matK(p, k)))) return k; return null; };
  const CC = LK.p3({ cx: 130, cy: 150, u: 16, az: 32, el: 20 });
  XG.figura('lm-caja-aplanada', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: p.min, max: p.max, paso: 1, et: 'k, la casilla que se mueve' }],
    ok: (v, p) => F.cero(LK.det(matK(p, v.k))),
    sol: p => ({ k: raiz(p) }),
    texto: p => `$k = ${raiz(p)}$: $\\det A = 0$`,
    alto: () => 262, pie: 'Mueve k y mira la caja.',
    dib(v, K, p, f) {
      const k = v.k, c = conK(p.c, k).map(col => col.map(Number)), A = matK(p, Math.round(k)), d = LK.det(A), plano = F.cero(d);
      const S = (...q) => [0, 1, 2].map(i => q.reduce((s, x) => s + x[i], 0)), O = [0, 0, 0], [a, b, e] = c;
      const caras = [[O, a, S(a, b), b], [e, S(e, a), S(e, a, b), S(e, b)], [O, a, S(a, e), e], [b, S(b, a), S(a, b, e), S(b, e)], [O, b, S(b, e), e], [a, S(a, b), S(a, b, e), S(a, e)]];
      let h = LK.ejes3(K, CC, 4.2) + caras.map(q => K.p(q.map(CC.P), 'fh')).join('');
      [[O, a], [O, b], [O, e], [a, S(a, b)], [a, S(a, e)], [b, S(a, b)], [b, S(b, e)], [e, S(a, e)], [e, S(b, e)], [S(a, b), S(a, b, e)], [S(a, e), S(a, b, e)], [S(b, e), S(a, b, e)]]
        .forEach(([u, w]) => { const P = CC.P(u), Q = CC.P(w); h += K.l(P[0], P[1], Q[0], Q[1], 'lm'); });
      h += LK.flecha3(K, CC, O, a, 'lg', 'c₁') + LK.flecha3(K, CC, O, b, 'lo', 'c₂') + LK.flecha3(K, CC, O, e, 'la', 'c₃');
      h += LK.mat(K, 256, 24, matK(p, Math.round(k)), { w: 22, h: 20, et: 'A =', col: j => (j === 2 ? 'fh' : '') });
      return h + K.f(f, K.t(332, 112, `det A = ${ft(d)}`, `${plano ? 'to' : 'tf'}`, 'end') + K.t(332, 132, plano ? 'la caja se aplanó' : 'la caja tiene volumen', `s ${plano ? 'to' : 'tf'}`, 'end')
        + K.t(332, 150, plano ? 'A no tiene inversa' : 'A sí tiene inversa', `s ${plano ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\det A = ${LK.ftex(LK.det(matK(p, v.k)))}$`,
    aviso: (v, p) => `Con k = ${LK.menos(v.k)}, det A = ${ft(LK.det(matK(p, v.k)))}: la caja todavía tiene volumen y A tiene inversa. Busca la k que deja las tres columnas en un mismo plano.`,
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------- deshacer una cadena: (CBA)⁻¹ = A⁻¹B⁻¹C⁻¹
  // Arriba, la cadena x → A → B → C → y y su producto escrito; abajo, x = [ ][ ][ ] y con las inversas en el orden escrito.
  //   params { pasos: [[nombre, qué hace] × 3] en el orden en que actúan, extra, ok }
  const inv = n => `${n}⁻¹`;
  const metasC = p => p.pasos.map(q => inv(q[0]));
  XG.rotula('lm-deshaz-cadena', {
    slots: () => [{ x: 116, y: 150, w: 56, h: 38 }, { x: 178, y: 150, w: 56, h: 38 }, { x: 240, y: 150, w: 56, h: 38 }],
    fichas: p => [...metasC(p), ...p.extra], metas: metasC,
    texto: p => `$\\mathbf{x} = ${p.pasos.map(q => `${q[0]}^{-1}`).join('')}\\,\\mathbf{y}$`, alto: () => 214,
    fondo(K, p, f) {
      const X = i => 98 + i * 82;
      let h = K.t(30, 39, 'x', 'ta') + K.t(318, 39, 'y', 'ta');
      p.pasos.forEach(([n, d], i) => {
        h += K.r(X(i) - 26, 18, 52, 30, 'fc', 6) + K.t(X(i), 39, n, 'b') + K.t(X(i), 62, d, 's tm');
        h += K.ar(i ? X(i - 1) + 28 : 40, 33, X(i) - 28, 33, 'lm');
      });
      h += K.ar(X(2) + 28, 33, 308, 33, 'lm');
      h += K.t(170, 96, `escrito: y = ${p.pasos.map(q => q[0]).reverse().join('·')}·x`, 'ta') + K.t(70, 156, 'x =', 'b', 'end') + K.t(276, 156, '· y', 'b', 'start')
        + K.t(8, 120, 'para volver, con inversas:', 's tm', 'start');
      return h + K.f(f, [2, 1, 0].map((i, n) => K.t(116 + i * 62, 188, `${n + 1}.º`, 's to')).join('') + K.ar(250, 200, 110, 200, 'lo')
        + K.t(332, 120, 'actúa primero la de la derecha', 's to', 'end'));
    },
    aviso(q, p) {
      const m = metasC(p), i = m.findIndex((x, k) => q[k][0] !== x), y = q[i][0];
      if (!y.includes('⁻¹')) return 'Para deshacer hace falta una inversa: la matriz misma o su transpuesta vuelven a deformar.';
      if (y === m[2 - i]) return 'El orden quedó al revés: lo último que se hizo se deshace primero, y por eso su inversa va pegada a y.';
      return 'Cada paso se deshace con su inversa, en orden contrario: pegada a y va la inversa del último paso.';
    },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------------------- volver al origen: x = A⁻¹b
  // Te dan A⁻¹ y b; se arrastra x. Al comprobar, A lleva tu x a su imagen y se ve si cae en b.  v { x, y }
  //   params { A, b }
  const PV = LK.plano({ x0: -4.5, x1: 4.5, y0: -4.5, y1: 4.5 }, 228, 124, 18);
  const solV = p => LK.num(LK.av(LK.inv(p.A), p.b));
  XG.figura('lm-vuelve-origen', {
    ini: () => ({ x: 1, y: 1 }),
    manijas: () => [{ k: ['x', 'y'], min: [-4, -4], max: [4, 4], paso: 1, rot: () => 'x', en: v => en(PV, [v.x, v.y]), de: (x, y) => [(x - PV.ox) / PV.u, (PV.oy - y) / PV.u] }],
    ok: (v, p) => { const s = solV(p); return v.x === s[0] && v.y === s[1]; },
    sol: p => { const s = solV(p); return { x: s[0], y: s[1] }; },
    texto: p => `$\\mathbf{x} = A^{-1}\\mathbf{b} = ${vt(LK.av(LK.inv(p.A), p.b))}$`,
    alto: () => 236, pie: 'Arrastra x: A lo llevará a b.',
    dib(v, K, p, f) {
      const A = LK.num(p.A), B = en(PV, p.b), X = en(PV, [v.x, v.y]), ax = imN(A, [v.x, v.y]), AX = en(PV, ax), ok = ax[0] === p.b[0] && ax[1] === p.b[1];
      let h = LK.rejilla(K, PV, { cada: 2 }) + K.t(8, 16, 'te dan la inversa', 's tm', 'start') + LK.mat(K, 46, 24, LK.inv(p.A), { w: 26, h: 20, et: 'A⁻¹ =' })
        + K.t(8, 100, 'y el punto', 's tm', 'start') + LK.vec(K, 46, 108, p.b, { w: 26, h: 20, et: 'b =', cls: () => 'tf' })
        + K.c(...B, 5, 'fF') + K.t(B[0] + 8, B[1] - 6, 'b', 's tf', 'start');
      h += LK.flecha(K, ...en(PV, [0, 0]), ...X, 'la');
      return h + K.f(f, K.l(...X, ...AX, 'lo d') + K.c(...AX, 5, ok ? 'fo' : 'fG') + K.t(8, 184, `A·x = (${ax.map(r2).map(LK.menos).join(', ')})`, `s ${ok ? 'to' : 'tf'}`, 'start')
        + K.t(8, 202, ok ? 'cae justo en b' : 'no cae en b', `s ${ok ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$A\\mathbf{x} = ${vt(LK.av(p.A, [v.x, v.y]))}$`,
    aviso(v, p) {
      const I = LK.num(LK.inv(p.A)), tr = imN([[I[0][0], I[1][0]], [I[0][1], I[1][1]]], p.b), Ab = imN(LK.num(p.A), p.b);
      if (v.x === tr[0] && v.y === tr[1]) return 'Usaste las columnas de A⁻¹ como si fueran filas: cada coordenada de x es una fila de A⁻¹ por b.';
      if (v.x === p.b[0] && v.y === p.b[1]) return 'Ese es b mismo: x es el punto que A lleva hasta b.';
      if (v.x === Ab[0] && v.y === Ab[1]) return 'Multiplicaste b por A; para volver hace falta A⁻¹.';
      const q = imN(LK.num(p.A), [v.x, v.y]);
      return `A lleva tu x a (${q.map(LK.menos).join(', ')}), no a b. Calcula x = A⁻¹b, fila por fila.`;
    },
    bien: () => 'A⁻¹b es el único punto que A lleva a b: la solución de Ax = b.',
  });

  // ---------------------------------------------------------------- Gauss-Jordan sobre [A | I]: la derecha guarda la cuenta
  // Dos operaciones F₂ ← F₂ + k₂F₁ y F₃ ← F₃ + k₃F₁ limpian la primera columna; el bloque de la derecha registra lo hecho.
  //   v { k2, k3 }   params { A (3×3, A[0][0] = 1), ok }
  const aum = p => p.A.map((r, i) => [...r, ...[0, 1, 2].map(j => (i === j ? 1 : 0))]);
  const opera = (p, k2, k3) => { const M = aum(p); return M.map((r, i) => (i === 0 ? r : r.map((x, j) => F.add(x, F.mul(i === 1 ? k2 : k3, M[0][j]))))); };
  XG.figura('lm-registro-identidad', {
    ini: () => ({ k2: 0, k3: 0 }),
    manijas: () => [{ k: 'k2', min: -4, max: 4, paso: 1, et: 'k₂: F₂ ← F₂ + k₂·F₁' }, { k: 'k3', min: -4, max: 4, paso: 1, et: 'k₃: F₃ ← F₃ + k₃·F₁' }],
    ok: (v, p) => { const M = opera(p, v.k2, v.k3); return F.cero(M[1][0]) && F.cero(M[2][0]); },
    sol: p => ({ k2: -p.A[1][0], k3: -p.A[2][0] }),
    texto: p => `$k_2 = ${-p.A[1][0]}$, $k_3 = ${-p.A[2][0]}$`,
    alto: () => 238, pie: 'Mueve los dos multiplicadores.',
    dib(v, K, p, f) {
      const k2 = Math.round(v.k2), k3 = Math.round(v.k3), M = opera(p, k2, k3);
      let h = K.t(8, 18, `F₂ + (${LK.menos(k2)})·F₁`, 's ta', 'start') + K.t(150, 18, `F₃ + (${LK.menos(k3)})·F₁`, 's ta', 'start')
        + LK.mat(K, 70, 32, M, { w: 34, h: 24, aug: 3, et: '[A|I]', fila: i => (i === 0 ? 'fhg' : (i === 1 ? k2 : k3) ? 'fh' : ''),
          cls: (i, j) => (f > 0.5 && j === 0 && i > 0 ? (F.cero(M[i][0]) ? 'to' : 'tf') : j >= 3 ? 'tg' : '') });
      const bien = F.cero(M[1][0]) && F.cero(M[2][0]);
      return h + K.t(70 + 7 + 4 * 34 + 17, 128, 'aquí queda el registro', 's tg') + K.f(f, K.t(8, 146, bien ? 'ceros bajo el pivote: la columna 1 ya está' : 'bajo el pivote quedan números', `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$${tx(opera(p, v.k2, v.k3))}$`,
    aviso(v, p) {
      const M = opera(p, v.k2, v.k3), i = F.cero(M[1][0]) ? 2 : 1, k = i === 1 ? v.k2 : v.k3;
      if (k !== 0 && k === p.A[i][0]) return 'Ese signo hace crecer el número de abajo en vez de borrarlo: hay que restar la fila 1, no sumarla.';
      return `Bajo el pivote, en la fila ${i + 1}, quedó ${ft(M[i][0])}: el múltiplo de F₁ tiene que cancelarlo justo.`;
    },
    bien: () => 'La columna 1 quedó limpia, y el bloque de la derecha guardó las dos operaciones: es la matriz E que las hace.',
  });

  // ------------------------------------------------------------ en movimiento: la máquina que descifra
  // El par cifrado y entra a la máquina A⁻¹ y sale el par original; se fija el número de la primera letra.
  //   tiro { q, A (det ±1), y: par cifrado }
  const x1 = t => LK.num(LK.av(LK.inv(t.A), t.y))[0];
  XG.tiros('lm-lanza-cifrado', {
    perilla: () => ({ et: 'x₁, número de la primera letra', min: 0, max: 20, cara: v => v, lee: v => `${v} = ${LETRA(v)}` }),
    meta: t => x1(t), alto: 176, ms: 1700, pie: 'Fija el número y suelta el par en la máquina.',
    dib(t, v, K, p, f) {
      const I = LK.inv(t.A), xs = LK.num(LK.av(I, t.y)), g = v == null ? 0 : Math.min(1, f * 2), s = v == null ? 0 : Math.max(0, f * 2 - 1);
      let h = K.t(46, 22, 'cifrado', 's tm') + K.r(120, 34, 108, 86, 'fc', 10) + K.t(174, 26, 'máquina A⁻¹', 's ta')
        + LK.mat(K, 140, 54, I, { w: 24, h: 20 }) + K.t(294, 22, 'original', 's tm') + K.t(8, 160, 'A = 1, B = 2, …, Z = 26', 's tm', 'start');
      t.y.forEach((y, i) => { const x = 22 + 96 * g, yy = 46 + i * 44; h += K.f(1 - g * 0.9, K.r(x, yy, 48, 30, 'fa', 6) + K.t(x + 24, yy + 20, `${y}`, 'b')); });
      if (v == null) return h;
      const bien = v === xs[0];
      h += K.f(s, K.r(266, 46, 56, 30, f >= 1 ? (bien ? 'fO' : 'fF') : 'fa', 6) + K.t(294, 66, `${v} ${LETRA(v)}`, 'b') + K.r(266, 90, 56, 30, 'fg', 6) + K.t(294, 110, '?', 'b'));
      return h + K.f(s, K.ar(230, 77, 262, 61, 'lm'));
    },
    falla: (t, v) => { const xs = LK.num(LK.av(LK.inv(t.A), t.y)); return v === xs[1] ? `${v} es el número de la segunda letra: la primera sale de la fila 1 de A⁻¹.` : `${v} (${LETRA(v)}) no sale: la primera letra es la fila 1 de A⁻¹ por el par cifrado.`; },
    cuenta: t => { const I = LK.inv(t.A), m = x1(t); return `$x_1 = (${LK.ftex(I[0][0])})(${t.y[0]}) + (${LK.ftex(I[0][1])})(${t.y[1]}) = ${m} \\to \\text{${LETRA(m)}}$`; },
  });
})();
