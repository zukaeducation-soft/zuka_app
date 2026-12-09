// Cálculo Integral · juegos de la lección int-39 «Aproximar con polinomios» (spec 2026-12-07-curso-calculo-integral). El polinomio
// de Taylor Tₙ se pega a f cerca del centro a y se despega lejos; el residuo Rₙ = f − Tₙ cumple la desigualdad de Taylor
// |Rₙ(x)| ≤ M·|x − a|ⁿ⁺¹/(n + 1)!, con M la cota de |f⁽ⁿ⁺¹⁾| entre a y x; el grado que hace falta es el primero cuya cota queda bajo
// la tolerancia; y si la serie alterna, el error es menor que el primer término que se deja fuera. Armazones de figura-kit.js
// (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                            // número de la escena (con «−»)
  const T = v => String(Math.round(v * 10000) / 10000);               // número para TeX
  const SUB = '₀₁₂₃₄₅₆₇₈₉', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sub = n => String(n).split('').map(c => SUB[+c]).join('');
  const sup = n => String(n).split('').map(c => SUP[+c]).join('');
  const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
  // Una cifra pequeña que se lea: 0.0054, 0.00089 o 2.2·10⁻⁵.
  const cifra = v => {
    if (!Number.isFinite(v)) return '—';
    if (v === 0) return '0';
    if (Math.abs(v) >= 1e-4) return N(Number(v.toPrecision(2)), 8);
    const e = Math.floor(Math.log10(Math.abs(v))), m = Math.round(v / 10 ** e * 10) / 10;
    return `${N(m, 1)}·10⁻${sup(-e)}`;
  };
  const marca = (bien, s, y = 16) => K => K.t(332, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');
  // Funciones con su serie de Maclaurin: valor y coeficiente k-ésimo.
  const FN = {
    sen: { f: Math.sin, c: k => (k % 2 ? (((k - 1) / 2) % 2 ? -1 : 1) / fact(k) : 0) },
    cos: { f: Math.cos, c: k => (k % 2 ? 0 : ((k / 2) % 2 ? -1 : 1) / fact(k)) },
    exp: { f: Math.exp, c: k => 1 / fact(k) },
    expneg: { f: x => Math.exp(-x), c: k => (k % 2 ? -1 : 1) / fact(k) },
  };
  const Tn = (fn, n) => x => { let s = 0; for (let k = 0; k <= n; k++) s += FN[fn].c(k) * x ** k; return s; };
  // Derivadas (en valor absoluto) para el techo M.
  const DER = { 'ln-2': t => 1 / t ** 2, 'ln-3': t => 2 / t ** 3, 'inv-2': t => 2 / t ** 3, 'inv-3': t => 6 / t ** 4 };

  // ------------------------------------------------------------------- el grado justo: Tₙ se pega a f cerca del centro
  // Se desliza el grado n y la curva de Tₙ (centrada en 0) cambia en vivo junto a f. Vale el menor n con |f(x₀) − Tₙ(x₀)| < tol.
  // Al comprobar sale la distancia en x₀.   params { fn, ef, x0, tol, nmax, sol, ini, B, igual, ok }
  const C1 = { x: 34, y: 26, w: 280, h: 158 };
  const err1 = (p, n) => Math.abs(FN[p.fn].f(p.x0) - Tn(p.fn, n)(p.x0));
  XG.figura('aproxima-pega-curva', {
    ini: p => ({ n: p.ini }),
    manijas: p => [{ k: 'n', min: 0, max: p.nmax, paso: 1, et: 'grado n del polinomio' }],
    ok: (v, p) => v.n === p.sol,
    sol: p => ({ n: p.sol }),
    texto: p => `$n = ${p.sol}$: $|${p.tf}(${p.x0}) - T_{${p.sol}}(${p.x0})| \\approx ${T(err1(p, p.sol))} < ${p.tol}$, y con grado menor no alcanza`,
    alto: () => 262, pie: 'Desliza el grado: la curva de Tₙ cambia junto a f.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C1), F = FN[p.fn].f, Q = Tn(p.fn, v.n), e = err1(p, v.n), bien = v.n === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, rejilla: true })
        + K.l(P.X(p.x0), P.Y(P.y0), P.X(p.x0), P.Y(P.y1), 'lm d') + K.t(P.X(p.x0), P.Y(P.y0) + 14, `x₀ = ${N(p.x0)}`, 's tm')
        + INTK.curva(K, P, F, 'lg gr') + INTK.curva(K, P, Q, 'la gr')
        + K.t(8, 16, `y = ${p.ef}`, 's tg', 'start') + K.t(8 + (p.ef.length + 4) * 6.2 + 12, 16, `y = T${sub(v.n)}(x)`, 's ta', 'start');
      return h + K.f(f, K.l(P.X(p.x0), P.Y(Math.max(P.y0, Math.min(P.y1, F(p.x0)))), P.X(p.x0), P.Y(Math.max(P.y0, Math.min(P.y1, Q(p.x0)))), 'lo gr')
        + K.c(P.X(p.x0), P.Y(F(p.x0)), 4, 'fo') + marca(e < p.tol && bien, `|f − T${sub(v.n)}| = ${cifra(e)}`, 34)(K));
    },
    lee: (v, p) => `En $x = ${p.x0}$: $|${p.tf}(${p.x0}) - T_{${v.n}}(${p.x0})| \\approx ${T(err1(p, v.n))}$`,
    aviso: (v, p) => {
      const e = err1(p, v.n);
      if (e >= p.tol) return `T${sub(v.n)} todavía queda a ${cifra(e)} de f en x = ${N(p.x0)}: más que ${N(p.tol, 4)}. Sube el grado.`;
      if (Math.abs(e - err1(p, p.sol)) < 1e-12) return p.igual;
      return `T${sub(v.n)} cumple, pero sobra: hay un grado menor que ya queda a menos de ${N(p.tol, 4)}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------- dónde centrar: cerca de x₀ y donde f se conozca exacta
  // Se arrastra el centro a por la curva y = √x; la recta tangente T₁ se mueve con él. Vale el centro que da la mejor estimación de
  // √x₀ con números exactos. Al comprobar salen T₁(x₀) y el error.   params { x0, mn, mx, sol, ini, B, cuadrados, ok }
  const C2 = { x: 34, y: 30, w: 280, h: 186 };
  const t1 = a => x => Math.sqrt(a) + (x - a) / (2 * Math.sqrt(a));
  XG.figura('aproxima-elige-centro', {
    ini: p => ({ a: p.ini }),
    manijas: p => { const P = INTK.plano(p.B, C2); return [{ k: 'a', min: p.mn, max: p.mx, paso: 1, rot: () => 'a', en: v => [P.X(v.a), P.Y(Math.sqrt(v.a))], de: x => P.x(x) }]; },
    ok: (v, p) => v.a === p.sol,
    sol: p => ({ a: p.sol }),
    texto: p => `$a = ${p.sol}$: $T_1(x) = ${Math.sqrt(p.sol)} + \\tfrac{x - ${p.sol}}{${2 * Math.sqrt(p.sol)}}$, $T_1(${p.x0}) = ${T(t1(p.sol)(p.x0))}$ y $\\sqrt{${p.x0}} \\approx ${T(Math.sqrt(p.x0))}$`,
    alto: () => 250, pie: 'Arrastra el centro a por la curva: la tangente lo sigue.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C2), L = t1(v.a), e = Math.abs(L(p.x0) - Math.sqrt(p.x0)), bien = v.a === p.sol;
      let h = INTK.ejes(K, P, { dx: 4, dy: 1, rejilla: true })
        + K.l(P.X(p.x0), P.Y(P.y0), P.X(p.x0), P.Y(P.y1), 'lm d') + K.t(P.X(p.x0) + 4, P.Y(P.y1) + 12, `x₀ = ${p.x0}`, 's tm', 'start')
        + INTK.curva(K, P, Math.sqrt, 'lg gr') + INTK.curva(K, P, L, 'la gr') + K.t(8, 16, 'y = √x', 's tg', 'start') + K.t(70, 16, 'tangente T₁', 's ta', 'start');
      return h + K.f(f, K.c(P.X(p.x0), P.Y(L(p.x0)), 4, 'fo') + K.c(P.X(p.x0), P.Y(Math.sqrt(p.x0)), 3, 'fg')
        + K.t(332, 34, `T₁(${p.x0}) = ${N(L(p.x0), 4)}`, 's to', 'end') + marca(bien, `error ≈ ${cifra(e)}`, 50)(K));
    },
    lee: (v, p) => `$a = ${v.a}$: $T_1(${p.x0}) \\approx ${T(t1(v.a)(p.x0))}$, frente a $\\sqrt{${p.x0}} \\approx ${T(Math.sqrt(p.x0))}$`,
    aviso: (v, p) => {
      if (v.a === p.x0) return `Centrar en ${p.x0} pide conocer √${p.x0}, justo el número que quieres estimar.`;
      if (p.cuadrados.includes(v.a)) return `√${v.a} = ${Math.sqrt(v.a)} es exacta, pero ${v.a} queda a ${Math.abs(v.a - p.x0)} de ${p.x0}: lejos del centro la tangente se despega. Hay un cuadrado más cerca.`;
      return `√${v.a} no es un número exacto: para escribir T₁ necesitas f(a) y f′(a) conocidos. Busca un cuadrado perfecto cerca de ${p.x0}.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------- el techo M: la cota de |f⁽ⁿ⁺¹⁾| entre a y x
  // Se ven |f⁽ⁿ⁾| (gris) y |f⁽ⁿ⁺¹⁾| (acento) y el tramo [a, x] sombreado. Se arrastra el techo M a la menor altura que cubre la
  // derivada correcta en el tramo. Al comprobar salen el punto más alto y la cota del residuo.
  //   params { d1, d2 (claves de DER: derivada n y n + 1), e1, e2, a, x, n, B, mx, paso, ini, sol, otra, fuera, enx, ok }
  const C3 = { x: 34, y: 30, w: 270, h: 186 };
  XG.figura('residuo-techo-m', {
    ini: p => ({ M: p.ini }),
    manijas: p => { const P = INTK.plano(p.B, C3); return [{ k: 'M', min: 0, max: p.mx, paso: p.paso, rot: () => 'M', en: v => [P.X(p.B.x1) - 6, P.Y(v.M)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.M === p.sol,
    sol: p => ({ M: p.sol }),
    texto: p => `$M = ${p.sol}$: $|R_${p.n}(${p.x})| \\le \\tfrac{${p.sol} \\cdot ${T(Math.abs(p.x - p.a))}^{${p.n + 1}}}{${p.n + 1}!} \\approx ${T(p.sol * Math.abs(p.x - p.a) ** (p.n + 1) / fact(p.n + 1))}$`,
    alto: () => 250, pie: 'Arrastra el techo M: debe cubrir la derivada que pide la cota.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C3), D1 = DER[p.d1], D2 = DER[p.d2], lo = Math.min(p.a, p.x), hi = Math.max(p.a, p.x), bien = v.M === p.sol;
      const cota = v.M * (hi - lo) ** (p.n + 1) / fact(p.n + 1);
      let h = INTK.ejes(K, P, { dx: 0.5, dy: p.B.y1 > 5 ? 2 : 1, etx: 't', ety: '' }) + INTK.area(K, P, D2, lo, hi, 'fn')
        + K.l(P.X(lo), P.Y(0), P.X(lo), P.Y(P.y1), 'lm d') + K.l(P.X(hi), P.Y(0), P.X(hi), P.Y(P.y1), 'lm d')
        + K.t(P.X(lo) + 4, P.Y(P.y1) + 22, `a = ${N(p.a)}`, 's tm', 'start') + K.t(P.X(hi) + 4, P.Y(P.y1) + 22, `x = ${N(p.x)}`, 's tm', 'start')
        + INTK.curva(K, P, D1, 'lm gr') + INTK.curva(K, P, D2, 'la gr')
        + K.t(8, 16, p.e2, 's ta', 'start') + K.t(170, 16, p.e1, 's tm', 'start')
        + K.l(P.X(P.x0), P.Y(v.M), P.X(P.x1), P.Y(v.M), 'lo gr') + K.t(P.X(P.x0) + 4, P.Y(v.M) - 5, `M = ${N(v.M)}`, 's to', 'start');
      const tope = Math.abs(D2(lo)) > Math.abs(D2(hi)) ? lo : hi;
      return h + K.f(f, K.c(P.X(tope), P.Y(D2(tope)), 5, 'fo') + marca(bien, `|R${sub(p.n)}| ≤ ${cifra(cota)}`, 34)(K));
    },
    lee: (v, p) => `$M = ${T(v.M)}$; en el tramo de $${p.a}$ a $${p.x}$, $|f^{(${p.n + 1})}|$ llega hasta $${T(p.sol)}$`,
    aviso: (v, p) => {
      if (v.M === p.otra) return `Ese techo cubre ${p.e1.split(' =')[0]}, la derivada n = ${p.n}. La cota de Rₙ usa la derivada n + 1 = ${p.n + 1}.`;
      if (v.M < p.sol) return Math.abs(v.M - p.enx) <= p.paso ? `Eso es casi lo que vale la derivada en t = x = ${p.x}; en el otro extremo del tramo es más alta y se sale del techo.` : `La curva de la derivada ${p.n + 1} se sale por encima del techo dentro del tramo: M debe cubrirla de a a x.`;
      if (Math.abs(v.M - p.fuera) <= p.paso) return `Ese techo cubre la curva también fuera del tramo. Solo importa lo que pasa entre a = ${p.a} y x = ${p.x}.`;
      return `M = ${N(v.M)} sirve como cota, pero no es la menor: bájalo hasta que toque la curva dentro del tramo.`;
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------------- armar la cota: M, la potencia n + 1 y (n + 1)!
  // Se arrastran a |Rₙ| ≤ □ · □ / □ = □ la cota M, la potencia, el factorial y el resultado. Al comprobar sale el error real.
  //   params { linea1, linea2, linea3, metas, fichas, n, real, trampas, mira: [4], ok }
  XG.rotula('residuo-arma-cota', {
    slots: () => [{ x: 84, y: 156, w: 56, h: 36 }, { x: 172, y: 132, w: 72, h: 34 }, { x: 172, y: 182, w: 72, h: 34 }, { x: 278, y: 156, w: 76, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => `$|R_${p.n}| \\le \\tfrac{${p.metas[0]} \\cdot ${p.tpot}}{${p.n + 1}!} = ${p.metas[3]}$`,
    fondo(K, p, f) {
      let h = K.t(8, 18, p.linea1, 's ta', 'start') + K.t(8, 40, p.linea2, 's tm', 'start') + K.t(8, 60, p.linea3, 's tm', 'start')
        + K.t(8, 162, `|R${sub(p.n)}| ≤`, '', 'start') + K.t(124, 162, '·', '') + K.l(132, 157, 212, 157, 'la gr') + K.t(226, 162, '=', '');
      return h + K.f(f, K.t(332, 90, `error real ≈ ${p.real} ✓`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------- serie alternante: el error es menor que el primer término omitido
  // Las sumas parciales Sₖ de una serie alternante saltan de un lado al otro del valor. Se arrastra k (cuántos términos se usan):
  // vale el menor k cuyo primer término omitido es menor que la tolerancia. Al comprobar salen el valor verdadero y el término omitido.
  //   params { x (de ln(1 + x)), ev, tol, kmax, sol, ini, B, ultimo, ok }
  const C5 = { x: 40, y: 34, w: 276, h: 176 };
  const term5 = (p, k) => p.x ** k / k;                                // tamaño del término k de ln(1 + x)
  const S5 = (p, k) => { let s = 0; for (let j = 1; j <= k; j++) s += (j % 2 ? 1 : -1) * term5(p, j); return s; };
  XG.figura('residuo-zigzag', {
    ini: p => ({ k: p.ini }),
    manijas: p => { const P = INTK.plano(p.B, C5); return [{ k: 'k', min: 1, max: p.kmax, paso: 1, rot: () => 'k', en: v => [P.X(v.k), P.Y(S5(p, v.k))], de: x => P.x(x) }]; },
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$k = ${p.sol}$: el primer término que se deja fuera mide $\\tfrac{${p.x}^{${p.sol + 1}}}{${p.sol + 1}} \\approx ${T(term5(p, p.sol + 1))} < ${p.tol}$, y con ${p.sol - 1} términos mediría $${T(term5(p, p.sol))}$`,
    alto: () => 250, pie: 'Arrastra k: usas los primeros k términos.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C5), val = Math.log(1 + p.x), bien = v.k === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 0.05, etx: 'k', ety: 'Sₖ', rejilla: true }) + K.t(8, 16, p.ev, 's ta', 'start');
      const pts = []; for (let k = 1; k <= p.kmax; k++) pts.push([P.X(k), P.Y(S5(p, k))]);
      h += K.pl(pts, 'lm') + pts.map(([x, y], i) => K.c(x, y, i + 1 <= v.k ? 4 : 3, i + 1 <= v.k ? 'fa' : 'fn')).join('')
        + K.l(P.X(v.k), P.Y(P.y0), P.X(v.k), P.Y(P.y1), 'la d');
      return h + K.f(f, K.l(P.X(P.x0), P.Y(val), P.X(P.x1), P.Y(val), 'lo gr d') + K.t(P.X(P.x1), P.Y(val) - 6, `ln ${N(1 + p.x)}`, 's to', 'end')
        + marca(bien, `omitido: ${cifra(term5(p, v.k + 1))}`, 34)(K));
    },
    lee: (v, p) => `Con $${v.k}$ términos: $S_{${v.k}} \\approx ${T(S5(p, v.k))}$; el primero que se deja fuera mide $${T(term5(p, v.k + 1))}$`,
    aviso: (v, p) => {
      const o = term5(p, v.k + 1);
      if (v.k === p.sol + 1) return p.ultimo;
      if (o >= p.tol) return `Con ${v.k} términos, el primero que dejas fuera mide ${cifra(o)}: más que ${N(p.tol, 4)}. Usa más términos.`;
      return `Con ${v.k} términos también alcanza, pero sobran: con menos, el término omitido ya es menor que ${N(p.tol, 4)}.`;
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------- el péndulo: hasta qué ángulo sirve sen θ ≈ θ
  // Se abre el péndulo arrastrando la pesa (en grados). sen θ = θ − θ³/6 + … alterna, así que el error de sen θ ≈ θ es menor que
  // θ³/6 (θ en radianes). Vale el mayor ángulo entero con θ³/6 < tol. Al comprobar salen θ en radianes, sen θ y la cota.
  //   params { tol, max, sol, ini, ok }
  const PX = 170, PY = 40, LP = 170;
  const rad = d => d * Math.PI / 180;
  XG.figura('aproxima-pendulo', {
    ini: p => ({ d: p.ini }),
    manijas: p => [{ k: 'd', min: 1, max: p.max, paso: 1, en: v => [PX + LP * Math.sin(rad(v.d)), PY + LP * Math.cos(rad(v.d))], de: (x, y) => Math.atan2(x - PX, y - PY) * 180 / Math.PI }],
    ok: (v, p) => v.d === p.sol,
    sol: p => ({ d: p.sol }),
    texto: p => `$\\theta = ${p.sol}^\\circ \\approx ${T(rad(p.sol))}$ rad: $\\tfrac{\\theta^3}{6} \\approx ${T(rad(p.sol) ** 3 / 6)} < ${p.tol}$, y con $${p.sol + 1}^\\circ$ la cota ya pasa de ${p.tol}`,
    alto: () => 250, pie: 'Arrastra la pesa para abrir el péndulo.',
    dib(v, K, p, f) {
      const t = rad(v.d), bx = PX + LP * Math.sin(t), by = PY + LP * Math.cos(t), b = t ** 3 / 6, bien = v.d === p.sol;
      let h = K.r(PX - 60, PY - 8, 120, 8, 'fn', 1) + K.l(PX, PY, PX, PY + LP + 8, 'ls d')
        + K.l(PX, PY, bx, by, 'la gr') + K.c(bx, by, 9, 'fa')
        + K.pl(Array.from({ length: 13 }, (_, i) => { const a = t * i / 12; return [PX + 54 * Math.sin(a), PY + 54 * Math.cos(a)]; }), 'lo')
        + K.t(PX - 10, PY + 74, `θ = ${v.d}°`, 's to', 'end') + K.t(8, 16, `meta: error de sen θ ≈ θ menor que ${N(p.tol, 4)}`, 's ta', 'start');
      return h + K.f(f, K.t(8, 214, `θ = ${N(t, 3)} rad · sen θ = ${N(Math.sin(t), 4)}`, 's tm', 'start')
        + marca(b < p.tol && bien, `θ³/6 ≈ ${cifra(b)}`, 236)(K));
    },
    lee: (v, p) => `$\\theta = ${v.d}^\\circ \\approx ${T(rad(v.d))}$ rad; la cota del error es $\\tfrac{\\theta^3}{6} \\approx ${T(rad(v.d) ** 3 / 6)}$`,
    aviso: (v, p) => {
      const t = rad(v.d), b = t ** 3 / 6;
      if (b >= p.tol) return `Con ${v.d}° = ${N(t, 3)} rad, θ³/6 ≈ ${cifra(b)}: ya pasa de ${N(p.tol, 4)}. Cierra el péndulo.`;
      return `Con ${v.d}° la cota θ³/6 ≈ ${cifra(b)} todavía queda bajo ${N(p.tol, 4)}: puedes abrir más. Se pide el mayor ángulo.`;
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------- en movimiento: la sonda que lleva Tₙ desde el centro hasta x₀
  // Se fija el grado n y al soltar una sonda recorre la curva de Tₙ desde a = 0 hasta x₀; al llegar sale la cota de Taylor
  // M·|x₀|ⁿ⁺¹/(n + 1)!. Vale el menor n cuya cota queda bajo la tolerancia.
  //   tiro { q, et, fn, ef, x0, M, tol, T, max, B, trampas: { n: aviso }, cuenta }
  const C7 = { x: 34, y: 34, w: 280, h: 150 };
  const cota7 = (t, n) => t.M * Math.abs(t.x0) ** (n + 1) / fact(n + 1);
  XG.tiros('aproxima-sonda-grado', {
    perilla: t => ({ et: t.et, min: 0, max: t.max, cara: v => v, lee: v => `n = ${v}` }),
    meta: t => t.T, alto: 220, ms: 1800, pie: 'Fija el grado y suelta: la sonda sigue a Tₙ.',
    dib(t, v, K, p, f) {
      const P = INTK.plano(t.B, C7), F = FN[t.fn].f;
      let h = INTK.ejes(K, P, { dx: t.dx || 0.5, dy: t.dy || 1, rejilla: true }) + INTK.curva(K, P, F, 'lg gr')
        + K.l(P.X(t.x0), P.Y(P.y0), P.X(t.x0), P.Y(P.y1), 'lm d') + K.t(P.X(t.x0) - 4, P.Y(P.y1) + 2, `x₀ = ${N(t.x0)}`, 's tm', 'end')
        + K.t(8, 16, `y = ${t.ef} · tolerancia ${N(t.tol, 4)}`, 's tg', 'start');
      if (v == null) return h;
      const Q = Tn(t.fn, v), xs = t.x0 * f, b = cota7(t, v), bien = v === t.T;
      h += INTK.curva(K, P, Q, 'la gr', Math.min(0, xs), Math.max(0, xs)) + K.c(P.X(xs), P.Y(Math.max(P.y0, Math.min(P.y1, Q(xs)))), 6, 'fA');
      if (f < 1) return h + K.t(332, 212, `T${sub(v)} en camino`, 's tm', 'end');
      return h + K.t(332, 212, `cota: ${cifra(b)} ${b < t.tol ? '<' : '≥'} ${N(t.tol, 4)}`, `s ${bien ? 'to' : 'tf'}`, 'end');
    },
    falla: (t, v) => {
      if (t.trampas?.[v]) return t.trampas[v];
      const b = cota7(t, v);
      if (b >= t.tol) return `Con n = ${v} la cota es ${cifra(b)}: todavía no baja de ${N(t.tol, 4)}. Sube el grado.`;
      return `Con n = ${v} la cota ya es ${cifra(b)}, pero n = ${v - 1} también alcanza: busca el menor grado.`;
    },
    cuenta: t => t.cuenta,
  });
})();
