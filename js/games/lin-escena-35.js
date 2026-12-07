// Álgebra Lineal · juegos de la lección lin-35 «Espacios con producto interno» (spec 2026-12-07-curso-algebra-lineal). Productos
// internos con pesos (la «circunferencia» se vuelve elipse), funciones como vectores con ⟨f, g⟩ = ∫ f·g (el área con signo del
// producto), Gram-Schmidt con polinomios, la mejor constante y un producto que falla un axioma. Armazones de figura-kit.js
// (XG.figura, XG.rotula, XG.tiros), dibujados con LK y las piezas XPK.
(() => {
  const { F, ftxt, ftex, menos } = LK;
  const sg = n => menos(n);
  // Fracción a partir de un decimal (denominador hasta 5040) para mostrar integrales exactas.
  const fr = x => { for (let q = 1; q <= 5040; q++) { const p = Math.round(x * q); if (Math.abs(p / q - x) < 1e-9) return F(p, q); } return F(Math.round(x * 1000), 1000); };
  const ft = x => ftxt(fr(x)), fx = x => ftex(fr(x));
  // Polinomios como coeficientes [c₀, c₁, c₂, …].
  const mulP = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] += x * y; })); return r; };
  const evP = (a, x) => a.reduce((s, c, i) => s + c * x ** i, 0);
  const intP = (a, l, h) => a.reduce((s, c, i) => s + c * (h ** (i + 1) - l ** (i + 1)) / (i + 1), 0);
  const ip = (f, g, I) => intP(mulP(f, g), I[0], I[1]);
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const pTxt = a => {
    let s = '';
    a.forEach((c, i) => {
      if (!c) return;
      const ab = Math.abs(c), co = i && ab === 1 ? '' : ft(ab), t = `${co}${i ? 'x' : ''}${i > 1 ? SUP[i] : ''}`;
      s += s ? ` ${c < 0 ? '−' : '+'} ${t}` : `${c < 0 ? '−' : ''}${t}`;
    });
    return s || '0';
  };
  const pTex = a => pTxt(a).replace(/x([²³⁴])/g, (m, e) => `x^${SUP.indexOf(e)}`).replace(/(\d+)\/(\d+)/g, '\\tfrac{$1}{$2}').replace(/−/g, '-');
  // Lienzo de funciones: I = [a, b] en x, Y = [y0, y1]; ancho en px, top y alto en px.
  const FP = (I, Y, ancho, top, alto, cx = 170) => {
    const sx = ancho / (I[1] - I[0]), sy = alto / (Y[1] - Y[0]), L = cx - ancho / 2;
    return { x0: I[0], x1: I[1], y0: Y[0], y1: Y[1], X: x => L + (x - I[0]) * sx, Y: y => top + (Y[1] - y) * sy, abajo: top + alto };
  };
  const ejes = (K, P) => K.l(P.X(P.x0), P.Y(0), P.X(P.x1), P.Y(0), 'lm') + K.l(P.X(Math.max(P.x0, 0)), P.Y(P.y0), P.X(Math.max(P.x0, 0)), P.Y(P.y1), 'lm')
    + K.t(P.X(P.x0), P.Y(0) + 14, sg(P.x0), 's tm') + K.t(P.X(P.x1), P.Y(0) + 14, sg(P.x1), 's tm');
  const traza = (K, P, f, cls) => { const pts = []; for (let k = 0; k <= 48; k++) { const x = P.x0 + (P.x1 - P.x0) * k / 48; pts.push([P.X(x), P.Y(Math.max(P.y0, Math.min(P.y1, f(x))))]); } return K.pl(pts, cls); };
  // Área con signo de h en el intervalo: arriba del eje en un tono y abajo en otro.
  const area = (K, P, h, hasta = 1) => {
    let s = '';
    const N = 40, xe = P.x0 + (P.x1 - P.x0) * hasta;
    for (let k = 0; k < N; k++) {
      const a = P.x0 + (xe - P.x0) * k / N, b = P.x0 + (xe - P.x0) * (k + 1) / N, m = h((a + b) / 2), y = Math.max(P.y0, Math.min(P.y1, m));
      if (Math.abs(y) > 1e-9) s += K.r(P.X(a), Math.min(P.Y(y), P.Y(0)), P.X(b) - P.X(a) + 0.4, Math.abs(P.Y(y) - P.Y(0)), y > 0 ? 'fo' : 'ff', 0);
    }
    return s;
  };

  // ------------------------------------------ un producto interno con pesos: perpendicular «a su manera»
  // ⟨u, v⟩ = w₁u₁v₁ + w₂u₂v₂. Se arrastra v ≠ 0 hasta ⟨u, v⟩ = 0. La «circunferencia unidad» del producto es una elipse.
  //   v { x, y }   params { u, w, ini, sol }
  const PP = LK.plano({ x0: -4, x1: 4, y0: -4, y1: 4 }, 170, 126, 24);
  const ipw = (p, a, b) => p.w[0] * a[0] * b[0] + p.w[1] * a[1] * b[1];
  XG.figura('lw-ponderado', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-4, -4], max: [4, 4], paso: 1, rot: () => 'v', en: v => [PP.X(v.x), PP.Y(v.y)], de: (x, y) => [(x - PP.ox) / PP.u, (PP.oy - y) / PP.u] }],
    ok: (v, p) => (v.x || v.y) && ipw(p, p.u, [v.x, v.y]) === 0,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$\\langle \\mathbf{u}, \\mathbf{v}\\rangle = ${p.w[0] * p.u[0]}v_1 + ${p.w[1] * p.u[1]}v_2 = 0$, por ejemplo $\\mathbf{v} = (${p.sol.join(', ')})$`,
    alto: () => 262, pie: 'Arrastra la punta de v.',
    dib(v, K, p, f) {
      const O = [PP.X(0), PP.Y(0)], c = Math.sqrt(ipw(p, p.u, p.u)), pts = [];
      for (let k = 0; k <= 64; k++) { const t = 2 * Math.PI * k / 64; pts.push([PP.X(c * Math.cos(t) / Math.sqrt(p.w[0])), PP.Y(c * Math.sin(t) / Math.sqrt(p.w[1]))]); }
      const d = [-p.w[1] * p.u[1], p.w[0] * p.u[0]], m = 6 / Math.hypot(...d), q = [-p.u[1], p.u[0]], mq = 6 / Math.hypot(...q);
      let h = LK.rejilla(K, PP) + K.pl(pts, 'lm d') + K.l(PP.X(-q[0] * mq), PP.Y(-q[1] * mq), PP.X(q[0] * mq), PP.Y(q[1] * mq), 'ls d')
        + LK.flecha(K, O[0], O[1], PP.X(p.u[0]), PP.Y(p.u[1]), 'lg', 'u') + (v.x || v.y ? LK.flecha(K, O[0], O[1], PP.X(v.x), PP.Y(v.y), 'la', 'v') : '')
        + K.t(8, 16, `⟨u, v⟩ = ${p.w[0]}u₁v₁ + ${p.w[1]}u₂v₂`, 's ta', 'start') + K.t(332, 16, `= ${ipw(p, p.u, [v.x, v.y])}`, 's ta', 'end');
      return h + K.f(f, K.pl([[PP.X(-d[0] * m), PP.Y(-d[1] * m)], [PP.X(d[0] * m), PP.Y(d[1] * m)]], 'lo gr')
        + K.t(8, 254, 'verde: ⟨u, v⟩ = 0; la elipse: ‖v‖ fijo', 's to', 'start'));
    },
    lee: (v, p) => `$\\langle \\mathbf{u}, \\mathbf{v}\\rangle = ${p.w[0]}(${p.u[0]})(${v.x}) + ${p.w[1]}(${p.u[1]})(${v.y}) = ${ipw(p, p.u, [v.x, v.y])}$`,
    aviso: (v, p) => {
      if (!v.x && !v.y) return 'El vector cero es ortogonal a todo; se pide un v distinto de cero.';
      if (p.u[0] * v.x + p.u[1] * v.y === 0) return 'Ese v es perpendicular con el producto punto de siempre, pero aquí los pesos cambian la cuenta.';
      return `⟨u, v⟩ = ${ipw(p, p.u, [v.x, v.y])}, no 0: con los pesos, ${p.w[0] * p.u[0]}v₁ + ${p.w[1] * p.u[1]}v₂ tiene que anularse.`;
    },
    bien: () => 'Con este producto interno, u y v son ortogonales aunque no formen 90° en el dibujo: la geometría depende del producto.',
  });

  // ------------------------------------------- funciones ortogonales: el área con signo de f·g debe dar cero
  // ⟨f, g⟩ = ∫ f·g en [a, b]. g(x) = x − c; se desliza c (en pasos 1/den) hasta que ⟨f, g⟩ = 0.
  //   v { k } (c = k/den)   params { f, I, den, ini, Y }
  const cOrt = p => { const A = ip(p.f, [0, 1], p.I), B = ip(p.f, [1], p.I); return Math.round(A / B * p.den); };
  const PF = p => FP(p.I, p.Y, 250, 34, 150);
  XG.figura('lw-integral-producto', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: 0, max: p.den * Math.max(1, p.I[1]), paso: 1, et: 'c, donde g = x − c corta el eje' }],
    ok: (v, p) => v.k === cOrt(p),
    sol: p => ({ k: cOrt(p) }),
    texto: p => `$c = ${ftex(F(cOrt(p), p.den))}$: $\\int f(x)\\,(x - c)\\,dx = 0$`,
    alto: () => 34 + 150 + 22 + 64,
    dib(v, K, p, f) {
      const P = PF(p), c = v.k / p.den, g = [-c, 1], h = x => evP(p.f, x) * evP(g, x), val = ip(p.f, g, p.I);
      let s = area(K, P, h) + ejes(K, P) + traza(K, P, x => evP(p.f, x), 'lg') + traza(K, P, x => evP(g, x), 'la') + traza(K, P, h, 'lm d')
        + K.t(8, 16, `f = ${pTxt(p.f)}   g = x − ${ft(c)}`, 's ta', 'start') + K.t(332, 16, `⟨f, g⟩ = ${ft(val)}`, `s ${Math.abs(val) < 1e-9 ? 'to' : 'ta'}`, 'end')
        + K.t(332, 30, 'verde: área +   naranja: área −', 's tm', 'end');
      const cs = cOrt(p) / p.den;
      return s + K.f(f, K.c(P.X(cs), P.Y(0), 5, 'fO') + K.t(P.X(cs), P.Y(0) - 10, `c = ${ft(cs)}`, 's to'));
    },
    lee: (v, p) => `$\\langle f, g\\rangle = ${fx(ip(p.f, [-v.k / p.den, 1], p.I))}$`,
    aviso: (v, p) => {
      const val = ip(p.f, [-v.k / p.den, 1], p.I);
      return val > 0 ? `El área positiva gana (⟨f, g⟩ = ${ft(val)}): corre c hacia la derecha para que haya más área negativa.`
        : `El área negativa gana (⟨f, g⟩ = ${ft(val)}): corre c hacia la izquierda.`;
    },
    bien: () => 'Las áreas de f·g arriba y abajo del eje se compensan: ⟨f, g⟩ = 0 y las dos funciones son ortogonales.',
  });

  // ------------------------------------------------------- medir funciones: ⟨f, g⟩, ‖f‖² y ‖g‖² con integrales
  //   params { f, g, I, extra }
  const metasM = p => [ft(ip(p.f, p.g, p.I)), ft(ip(p.f, p.f, p.I)), ft(ip(p.g, p.g, p.I))];
  XG.rotula('lw-mide-funcion', {
    slots: () => [0, 1, 2].map(i => ({ x: 292, y: 56 + i * 46, w: 64, h: 34 })),
    fichas: p => [...metasM(p), ...p.extra],
    metas: metasM,
    texto: p => { const m = metasM(p); return `$\\langle f, g\\rangle = ${m[0]}$, $\\|f\\|^2 = ${m[1]}$, $\\|g\\|^2 = ${m[2]}$`; },
    alto: () => 214,
    fondo(K, p, f) {
      const ys = []; for (let k = 0; k <= 20; k++) { const x = p.I[0] + (p.I[1] - p.I[0]) * k / 20; ys.push(evP(p.f, x), evP(p.g, x)); }
      const P = FP(p.I, [Math.min(0, ...ys), Math.max(...ys) * 1.1], 140, 50, 120, 92);
      let h = K.t(8, 18, `f = ${pTxt(p.f)}   g = ${pTxt(p.g)}   en [${p.I.map(sg).join(', ')}]`, 's ta', 'start') + K.t(8, 34, '⟨f, g⟩ = ∫ f·g', 's tm', 'start')
        + area(K, P, x => evP(p.f, x) * evP(p.g, x)) + ejes(K, P) + traza(K, P, x => evP(p.f, x), 'lg') + traza(K, P, x => evP(p.g, x), 'la')
        + K.t(254, 61, '⟨f, g⟩ =', 's tm', 'end') + K.t(254, 107, '‖f‖² =', 's tg', 'end') + K.t(254, 153, '‖g‖² =', 's ta', 'end');
      return h + K.f(f, K.t(8, 206, `‖f‖² = ∫ f² y ‖g‖² = ∫ g²: el cuadrado de la «longitud»`, 's to', 'start'));
    },
    aviso: (q, p) => {
      const m = metasM(p), i = m.findIndex((x, k) => q[k][0] !== x);
      return ['Multiplica f por g y suma las potencias: ∫ xⁿ dx de 0 a 1 es 1/(n + 1).', '‖f‖² es ∫ f·f: eleva f al cuadrado antes de integrar.', '‖g‖² es ∫ g·g: eleva g al cuadrado antes de integrar.'][i];
    },
    bien: () => 'Con la integral, las funciones se miden como vectores: producto, longitud y ángulo.',
  });

  // ------------------------------------------------ Gram-Schmidt con polinomios en [−1, 1]: de x² a x² − 1/3
  //   params { I, extra }  (v₁ = 1, v₂ = x, v₃ = x²)
  const metasG = p => { const a = ip([0, 0, 1], [1], p.I), b = ip([1], [1], p.I), c = ip([0, 0, 1], [0, 1], p.I); return [ft(a), ft(b), ft(c), ft(a / b)]; };
  XG.rotula('lw-gs-polinomios', {
    slots: () => [{ x: 104, y: 92, w: 56, h: 32 }, { x: 104, y: 136, w: 56, h: 32 }, { x: 290, y: 92, w: 56, h: 32 }, { x: 290, y: 136, w: 56, h: 32 }],
    fichas: p => [...metasG(p), ...p.extra],
    metas: metasG,
    texto: p => { const m = metasG(p); return `$\\langle x^2, 1\\rangle = ${m[0]}$, $\\langle 1, 1\\rangle = ${m[1]}$, $\\langle x^2, x\\rangle = ${m[2]}$: $w_3 = x^2 - ${m[3].replace(/(\d+)\/(\d+)/, '\\tfrac{$1}{$2}')}$`; },
    alto: () => 252,
    fondo(K, p, f) {
      const m = metasG(p), c = ip([0, 0, 1], [1], p.I) / ip([1], [1], p.I), P = FP(p.I, [-0.6, 1.1], 200, 178, 64);
      let h = K.t(8, 18, `en [${p.I.map(sg).join(', ')}]: ⟨f, g⟩ = ∫ f·g   w₁ = 1, w₂ = x`, 's ta', 'start')
        + K.t(8, 40, 'w₃ = x² − (⟨x², 1⟩ / ⟨1, 1⟩)·1 − (⟨x², x⟩ / ⟨x, x⟩)·x', 's tm', 'start')
        + K.t(68, 97, '⟨x², 1⟩ =', 's tm', 'end') + K.t(68, 141, '⟨1, 1⟩ =', 's tm', 'end') + K.t(254, 97, '⟨x², x⟩ =', 's tm', 'end') + K.t(254, 141, 'cociente =', 's tm', 'end')
        + ejes(K, P) + traza(K, P, () => 1, 'lg') + traza(K, P, x => x, 'lf') + traza(K, P, x => x * x, 'lm d');
      return h + K.f(f, traza(K, P, x => x * x - c, 'lo gr') + K.t(332, 172, `w₃ = x² − ${m[3]}`, 's to', 'end'));
    },
    aviso: (q, p) => {
      const m = metasG(p), i = m.findIndex((x, k) => q[k][0] !== x);
      return ['⟨x², 1⟩ = ∫ x² dx en todo el intervalo, de −1 a 1.', '⟨1, 1⟩ = ∫ 1 dx: el largo del intervalo.', 'x³ es impar: su integral de −1 a 1 se anula.', 'El coeficiente de 1 es ⟨x², 1⟩ dividido entre ⟨1, 1⟩.'][i];
    },
    bien: () => 'w₃ = x² − 1/3 es ortogonal a 1 y a x en [−1, 1]: Gram-Schmidt funciona igual con funciones.',
  });

  // -------------------------------------------- una fórmula que no es producto interno: ⟨v, v⟩ = 0 con v ≠ 0
  // ⟨u, v⟩ = a·u₁v₁ − b·u₂v₂. Se arrastra v ≠ 0 hasta ⟨v, v⟩ = 0: falla «positiva definida».  v { x, y }   params { a, b, ini, sol }
  const vv = (p, v) => p.a * v.x * v.x - p.b * v.y * v.y;
  XG.figura('lw-falla-axioma', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-4, -4], max: [4, 4], paso: 1, rot: () => 'v', en: v => [PP.X(v.x), PP.Y(v.y)], de: (x, y) => [(x - PP.ox) / PP.u, (PP.oy - y) / PP.u] }],
    ok: (v, p) => (v.x || v.y) && vv(p, v) === 0,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$\\mathbf{v} = (${p.sol.join(', ')})$: $\\langle \\mathbf{v}, \\mathbf{v}\\rangle = ${vv(p, { x: p.sol[0], y: p.sol[1] })}$ con $\\mathbf{v} \\neq \\mathbf{0}$`,
    alto: () => 262, pie: 'Arrastra la punta de v.',
    dib(v, K, p, f) {
      const O = [PP.X(0), PP.Y(0)], s = Math.sqrt(p.a / p.b);
      let h = LK.rejilla(K, PP);
      for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const z = vv(p, { x: i, y: j }); if (z) h += K.c(PP.X(i), PP.Y(j), 2.2, z > 0 ? 'fG' : 'fF'); }
      h += (v.x || v.y ? LK.flecha(K, O[0], O[1], PP.X(v.x), PP.Y(v.y), 'la', 'v') : '')
        + K.t(8, 16, `⟨u, v⟩ = ${p.a === 1 ? '' : p.a}u₁v₁ − ${p.b === 1 ? '' : p.b}u₂v₂`, 's ta', 'start') + K.t(332, 16, `⟨v, v⟩ = ${vv(p, v)}`, 's ta', 'end')
        + K.t(332, 254, 'amarillo: positivo   naranja: negativo', 's tm', 'end');
      return h + K.f(f, K.l(PP.X(-4), PP.Y(-4 * s), PP.X(4), PP.Y(4 * s), 'lo gr') + K.l(PP.X(-4), PP.Y(4 * s), PP.X(4), PP.Y(-4 * s), 'lo gr'));
    },
    lee: (v, p) => `$\\langle \\mathbf{v}, \\mathbf{v}\\rangle = ${p.a}(${v.x})^2 - ${p.b}(${v.y})^2 = ${vv(p, v)}$`,
    aviso: (v, p) => {
      if (!v.x && !v.y) return 'Con v = 0 siempre da cero: eso sí lo permite un producto interno. Busca un v distinto de cero.';
      return vv(p, v) > 0 ? `⟨v, v⟩ = ${vv(p, v)} es positivo: pesa más la primera componente. Sube la segunda.` : `⟨v, v⟩ = ${vv(p, v)} es negativo: pesa más la segunda componente.`;
    },
    bien: () => 'Un vector no nulo con «longitud» cero: la fórmula falla el axioma ⟨v, v⟩ > 0 y no es un producto interno.',
  });

  // ------------------------------------------- la mejor constante: proyectar f sobre las constantes
  // En [0, 1] con ⟨f, g⟩ = ∫ f·g, la constante c más cercana a f es ⟨f, 1⟩ / ⟨1, 1⟩ = ∫ f.  v { k } (c = k/den)   params { f, den, ini, Y }
  const cMejor = p => Math.round(ip(p.f, [1], [0, 1]) * p.den);
  const dist2 = (p, c) => ip(p.f.map((x, i) => (i ? x : x - c)), p.f.map((x, i) => (i ? x : x - c)), [0, 1]);
  const PC = p => FP([0, 1], p.Y, 240, 34, 150);
  XG.figura('lw-mejor-constante', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: 0, max: p.den, paso: 1, en: v => { const P = PC(p); return [P.X(1) + 14, P.Y(v.k / p.den)]; }, de: (x, y) => { const P = PC(p); return (P.Y(0) - y) / (P.Y(0) - P.Y(1)) * p.den; } }],
    ok: (v, p) => v.k === cMejor(p),
    sol: p => ({ k: cMejor(p) }),
    texto: p => `$c = \\int_0^1 f\\,dx = ${ftex(F(cMejor(p), p.den))}$`,
    alto: () => 34 + 150 + 40, pie: 'Sube o baja la recta horizontal.',
    dib(v, K, p, f) {
      const P = PC(p), c = v.k / p.den, cs = cMejor(p) / p.den, H = 224;
      let s = area(K, P, x => evP(p.f, x) - c) + ejes(K, P) + K.t(P.X(0) - 6, P.Y(1) + 4, '1', 's tm', 'end') + traza(K, P, x => evP(p.f, x), 'lg')
        + K.l(P.X(0), P.Y(c), P.X(1) + 14, P.Y(c), 'la') + K.t(8, 16, `f = ${pTxt(p.f)}   c = ${ft(c)}`, 's ta', 'start')
        + K.t(332, 16, `‖f − c‖² = ${ft(dist2(p, c))}`, 's ta', 'end');
      return s + K.f(f, K.l(P.X(0), P.Y(cs), P.X(1), P.Y(cs), 'lo gr') + K.t(8, H - 8, `c = ⟨f, 1⟩ / ⟨1, 1⟩ = ∫ f = ${ft(cs)}`, 's to', 'start'));
    },
    lee: (v, p) => `$\\|f - c\\|^2 = ${fx(dist2(p, v.k / p.den))}$`,
    aviso: (v, p) => {
      const c = v.k / p.den, sobra = ip(p.f, [1], [0, 1]) - c;
      return sobra > 0 ? `La curva queda más tiempo por encima de c = ${ft(c)}: sube la recta y ‖f − c‖² bajará.` : `La curva queda más tiempo por debajo de c = ${ft(c)}: baja la recta.`;
    },
    bien: () => 'La mejor constante es la proyección de f sobre las constantes: ⟨f, 1⟩ / ⟨1, 1⟩, el promedio de f.',
  });

  // -------------------------------------- en movimiento: el área del producto se barre hasta el valor elegido
  // tiro { q, f, g, I }: meta ⟨f, g⟩ = ∫ f·g (entero). Al soltar se barre el área de f·g.
  const PB = { y0: 0, top: 30, alto: 140 };
  XG.tiros('lw-barre-integral', {
    perilla: () => ({ et: 'valor de ⟨f, g⟩ = ∫ f·g', min: 0, max: 6, cara: v => v, lee: v => `⟨f, g⟩ = ${v}` }),
    meta: t => Math.round(ip(t.f, t.g, t.I)), alto: 196, ms: 1700, pie: 'Elige el valor y suelta.',
    dib(t, v, K, p, f) {
      const h = x => evP(t.f, x) * evP(t.g, x), top = Math.max(...Array.from({ length: 21 }, (_, k) => h(t.I[0] + (t.I[1] - t.I[0]) * k / 20))) * 1.1;
      const P = FP(t.I, [0, top], 220, PB.top, PB.alto, 150), M = ip(t.f, t.g, t.I);
      let s = ejes(K, P) + traza(K, P, h, 'lm') + K.t(8, 16, `f·g = ${pTxt(mulP(t.f, t.g))}`, 's ta', 'start');
      if (v == null) return s;
      const g = Math.min(1, f * 1.2), bien = v === Math.round(M), alt = v / (t.I[1] - t.I[0]);
      s = area(K, P, h, g) + s + K.r(296, PB.top + PB.alto - Math.min(PB.alto, alt / top * PB.alto), 22, Math.min(PB.alto, alt / top * PB.alto), bien && f >= 1 ? 'fo' : 'fh', 2)
        + K.t(307, PB.top + PB.alto + 16, v, 's ta');
      return s + K.f(f * 3 - 2, K.t(332, 16, `área = ${Math.round(M)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => (v > ip(t.f, t.g, t.I) ? `Con ${v} te pasaste: el área de f·g en el intervalo es menor.` : `Con ${v} te quedaste corto: el área de f·g es mayor.`),
    cuenta: t => `$\\langle f, g\\rangle = \\int_{${t.I[0]}}^{${t.I[1]}} ${pTex(mulP(t.f, t.g))}\\,dx = ${Math.round(ip(t.f, t.g, t.I))}$`,
  });
})();
