// Cálculo Integral · juegos de la lección int-35 «Razón y raíz» (spec 2026-12-07-curso-calculo-integral). La prueba de la razón
// mira el límite L de |aₙ₊₁/aₙ| y la de la raíz el de ⁿ√|aₙ|: con L < 1 la serie converge (se porta como una geométrica de razón L),
// con L > 1 diverge y con L = 1 la prueba no decide. La razón va bien con factoriales ((n+1)! = (n+1)·n!) y la raíz con potencias
// n-ésimas. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  const fact = n => { let s = 1; for (let k = 2; k <= n; k++) s *= k; return s; };
  const ojo = (K, bien, s, y = 16) => K.t(332, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');
  const sub = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
  const veredicto = L => (Math.abs(L - 1) < 1e-9 ? 'no decide' : L < 1 ? 'converge' : 'diverge');
  // Barras de los términos a₁ … aₙ en un plano (escaladas al más alto), con el índice debajo.
  function barras(K, P, vals, cls = 'fn', ver = vals.length) {
    let h = '';
    vals.forEach((a, i) => {
      if (i >= ver) return;
      const n = i + 1, y = Math.min(P.y1, Math.max(0, a));
      h += K.r(P.X(n - 0.3), P.Y(y), P.X(n + 0.3) - P.X(n - 0.3), P.Y(0) - P.Y(y), cls, 0);
    });
    return h;
  }

  // ------------------------------------------------------------------------- el cociente de vecinos: arrastrar la línea L
  // Arriba, los términos aₙ = nᵏ·rⁿ; abajo, los cocientes aₙ₊₁/aₙ (se ven los tres primeros). Se arrastra la línea L al límite de
  // los cocientes; al comprobar salen todos los cocientes, el límite y lo que dice la prueba.
  //   params { k, r (aₙ = nᵏ·rⁿ), et (texto de aₙ), tx (TeX de aₙ), mx (L máximo), ini, sol, trampas: { 'L': aviso }, mira, ok }
  const C1T = { x: 34, y: 26, w: 232, h: 66 }, C1R = { x: 34, y: 114, w: 232, h: 110 };
  const term1 = (p, n) => n ** p.k * p.r ** n, coc1 = (p, n) => term1(p, n + 1) / term1(p, n);
  const plano1 = p => INTK.plano({ x0: 0.4, x1: 10.6, y0: 0, y1: p.mx }, C1R);
  XG.figura('razon-serie-cociente', {
    ini: p => ({ L: p.ini }),
    manijas: p => { const R = plano1(p); return [{ k: 'L', min: 0, max: p.mx, paso: 0.1, rot: () => 'L', en: v => [300, R.Y(v.L)], de: (x, y) => R.y(y) }]; },
    ok: (v, p) => v.L === p.sol,
    sol: p => ({ L: p.sol }),
    texto: p => `$L = \\lim \\tfrac{a_{n+1}}{a_n} = ${T(p.sol)}$: la serie ${veredicto(p.sol)}`,
    alto: () => 250, pie: 'Arrastra la línea L al límite de los cocientes.',
    dib(v, K, p, f) {
      const vals = Array.from({ length: 10 }, (_, i) => term1(p, i + 1)), hi = Math.max(...vals);
      const A = INTK.plano({ x0: 0.4, x1: 10.6, y0: 0, y1: hi * 1.08 }, C1T), R = plano1(p), bien = v.L === p.sol;
      let h = K.t(8, 16, p.et, 's ta', 'start') + barras(K, A, vals) + K.l(C1T.x, A.Y(0), C1T.x + C1T.w, A.Y(0), 'lm')
        + INTK.ejes(K, R, { dx: 1, dy: p.mx > 2.2 ? 1 : 0.5, etx: 'n', ety: '' }) + K.t(C1R.x + 4, C1R.y - 6, 'aₙ₊₁ / aₙ', 's tm', 'start')
        + K.l(R.X(R.x0), R.Y(1), R.X(R.x1), R.Y(1), 'lf d') + K.t(R.X(R.x1) + 4, R.Y(1) + 4, '1', 's tf', 'start');
      for (let n = 1; n <= 10; n++) {
        const q = coc1(p, n), y = Math.min(p.mx, q), pt = K.c(R.X(n), R.Y(y), 4, 'fa');
        h += n <= 3 ? pt : K.f(f, pt);
      }
      h += K.l(R.X(R.x0), R.Y(v.L), R.X(R.x1), R.Y(v.L), 'la gr') + K.t(280, R.Y(v.L) - 6, `L = ${N(v.L)}`, 's ta', 'end');
      return h + K.f(f, K.l(R.X(R.x0), R.Y(p.sol), R.X(R.x1), R.Y(p.sol), 'lo d')
        + ojo(K, bien, `L = ${N(p.sol)}: ${veredicto(p.sol)}`));
    },
    lee: (v, p) => `Cocientes: $${[1, 2, 3, 10].map(n => T(coc1(p, n))).join(',\\ ')}$; tu $L = ${T(v.L)}$`,
    aviso: (v, p) => p.trampas?.[String(v.L)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- simplificar factoriales: armar la prueba de la razón
  // Arriba, los términos de aₙ = cⁿ/n! (crecen y después caen). Abajo se arman aₙ₊₁, el cociente simplificado, su límite y lo que
  // dice la prueba.   params { et, metas: [aₙ₊₁, cociente, L, veredicto], fichas, trampas: { 'i:ficha': aviso }, mira: [4], c, ok, tx }
  XG.rotula('razon-serie-factorial', {
    slots: () => [{ x: 200, y: 122, w: 140, h: 32 }, { x: 200, y: 162, w: 140, h: 32 }, { x: 122, y: 204, w: 70, h: 32 }, { x: 258, y: 204, w: 104, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 224,
    texto: p => `$\\tfrac{a_{n+1}}{a_n} = ${p.tx}$ y $L = 0$: la serie converge`,
    fondo(K, p, f) {
      const vals = Array.from({ length: 12 }, (_, i) => p.c ** (i + 1) / fact(i + 1)), hi = Math.max(...vals);
      const A = INTK.plano({ x0: 0.4, x1: 12.6, y0: 0, y1: hi * 1.1 }, { x: 34, y: 24, w: 296, h: 70 });
      let h = K.t(8, 16, p.et, 's ta', 'start') + barras(K, A, vals) + K.l(34, A.Y(0), 330, A.Y(0), 'lm');
      for (const n of [1, 4, 8, 12]) h += K.t(A.X(n), A.Y(0) + 12, `${n}`, 's tm');
      h += K.t(122, 127, 'aₙ₊₁ =', 'ta', 'end') + K.t(122, 167, 'aₙ₊₁ / aₙ =', 'ta', 'end') + K.t(80, 209, 'L =', 'ta', 'end') + K.t(196, 209, '→', 'ta');
      return h + K.f(f, K.t(332, 16, 'crecen, pero la razón → 0', 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- la raíz n-ésima: la geométrica rⁿ que acompaña a los términos
  // Barras de aₙ = bₙⁿ con bₙ = (P₁n + P₀)/(Q₁n), y la curva rⁿ que pasa por la manija en n = 1. Se arrastra r al límite de
  // ⁿ√aₙ = bₙ; al comprobar salen los puntos bₙ, la línea del límite y lo que dice la prueba.
  //   params { b: [P0, P1, Q1], et, ini, sol, trampas, mira, ok }
  const C3 = { x: 40, y: 30, w: 250, h: 190 };
  const base3 = (p, n) => (p.b[1] * n + p.b[0]) / (p.b[2] * n), plano3 = () => INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: 1.6 }, C3);
  XG.figura('raiz-serie-nivel', {
    ini: p => ({ r: p.ini }),
    manijas: () => { const P = plano3(); return [{ k: 'r', min: 0.1, max: 1.5, paso: 0.1, rot: () => 'r', en: v => [P.X(1), P.Y(v.r)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.r === p.sol,
    sol: p => ({ r: p.sol }),
    texto: p => `$\\sqrt[n]{a_n} = \\tfrac{${p.b[1]}n + ${p.b[0]}}{${p.b[2]}n} \\to ${T(p.sol)}$: la serie ${veredicto(p.sol)}`,
    alto: () => 250, pie: 'Arrastra r: la curva rⁿ cambia con él.',
    dib(v, K, p, f) {
      const P = plano3(), vals = Array.from({ length: 8 }, (_, i) => base3(p, i + 1) ** (i + 1)), bien = v.r === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 0.5, etx: 'n', ety: '' }) + K.t(8, 16, p.et, 's ta', 'start') + barras(K, P, vals)
        + K.l(P.X(P.x0), P.Y(1), P.X(P.x1), P.Y(1), 'lf d') + K.t(P.X(P.x1) + 4, P.Y(1) + 4, '1', 's tf', 'start')
        + INTK.curva(K, P, x => v.r ** x, 'la gr', 1, 8.5) + K.t(332, 36, `rⁿ con r = ${N(v.r)}`, 's ta', 'end');
      let pts = '';
      for (let n = 1; n <= 8; n++) pts += K.c(P.X(n), P.Y(Math.min(1.6, base3(p, n))), 4, 'fo');
      return h + K.f(f, pts + K.l(P.X(P.x0), P.Y(p.sol), P.X(P.x1), P.Y(p.sol), 'lo d') + K.t(P.X(8.5), P.Y(p.sol) - 6, 'ⁿ√aₙ', 's to', 'end')
        + ojo(K, bien, `L = ${N(p.sol)}: ${veredicto(p.sol)}`));
    },
    lee: (v, p) => `$\\sqrt[n]{a_n}$ en $n = 1, 2, 3$: $${[1, 2, 3].map(n => T(base3(p, n))).join(',\\ ')}$; tu $r = ${T(v.r)}$`,
    aviso: (v, p) => p.trampas?.[String(v.r)] || (v.r > p.sol ? `${p.mira} Tu r quedó por encima.` : `${p.mira} Tu r quedó por debajo.`),
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------- un parámetro: hasta dónde la razón asegura que converge cⁿ·(n!)²/(2n)!
  // Se arrastra c por una regla; las barras de los términos (escaladas a la más alta) cambian en vivo. Se busca el mayor c de la
  // regla con el que la prueba de la razón asegura la convergencia. Al comprobar sale L = c/4.
  //   params { mn, mx, paso, ini, sol, trampas, mira, ok }
  const term4 = (c, n) => c ** n * fact(n) ** 2 / fact(2 * n), reg4 = { x0: 34, x1: 306, y: 222 };
  const X4 = (p, c) => reg4.x0 + (c - p.mn) / (p.mx - p.mn) * (reg4.x1 - reg4.x0);
  XG.figura('razon-serie-frontera', {
    ini: p => ({ c: p.ini }),
    manijas: p => [{ k: 'c', min: p.mn, max: p.mx, paso: p.paso, rot: () => 'c', en: v => [X4(p, v.c), reg4.y], de: x => p.mn + (x - reg4.x0) / (reg4.x1 - reg4.x0) * (p.mx - p.mn) }],
    ok: (v, p) => v.c === p.sol,
    sol: p => ({ c: p.sol }),
    texto: p => `$\\tfrac{a_{n+1}}{a_n} = \\tfrac{c\\,(n+1)^2}{(2n+2)(2n+1)} \\to \\tfrac{c}{4}$: converge si $c < 4$; el mayor de la regla es $c = ${p.sol}$`,
    alto: () => 250, pie: 'Arrastra c por la regla: los términos cambian.',
    dib(v, K, p, f) {
      const vals = Array.from({ length: 12 }, (_, i) => term4(v.c, i + 1)), hi = Math.max(...vals);
      const A = INTK.plano({ x0: 0.4, x1: 12.6, y0: 0, y1: hi * 1.1 }, { x: 34, y: 40, w: 296, h: 130 }), L = v.c / 4, bien = v.c === p.sol;
      let h = K.t(8, 16, 'aₙ = cⁿ · (n!)² / (2n)!', 's ta', 'start') + K.t(8, 32, `términos con c = ${N(v.c)}`, 's tm', 'start')
        + barras(K, A, vals, 'fa') + K.l(34, A.Y(0), 330, A.Y(0), 'lm');
      for (const n of [1, 4, 8, 12]) h += K.t(A.X(n), A.Y(0) + 13, `${n}`, 's tm');
      h += K.l(reg4.x0, reg4.y, reg4.x1, reg4.y, 'lm');
      for (let c = p.mn; c <= p.mx + 1e-9; c += p.paso) h += K.l(X4(p, c), reg4.y - 4, X4(p, c), reg4.y + 4, 'lm');
      for (let c = Math.ceil(p.mn); c <= p.mx; c += 1) h += K.t(X4(p, c), reg4.y + 22, `${c}`, 's tm');
      return h + K.f(f, K.l(X4(p, 4), reg4.y - 12, X4(p, 4), reg4.y + 8, 'lf gr') + ojo(K, bien, `L = c/4 = ${N(L, 3)}: ${veredicto(L)}`));
    },
    lee: (v, p) => `$c = ${T(v.c)}$: $\\tfrac{a_{n+1}}{a_n} = \\tfrac{${T(v.c)}\\,(n+1)^2}{(2n+2)(2n+1)} \\to ${T(v.c / 4)}$`,
    aviso: (v, p) => p.trampas?.[String(v.c)] || (v.c > 4 ? 'Con ese c la razón da L > 1: los términos crecen y la serie diverge.' : p.mira),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------- L = 1 no decide: una p-serie que converge y su razón
  // Arriba se arrastra p (los términos 1/nᵖ cambian); a la derecha, la línea L. Se busca una p con la que Σ 1/nᵖ converja y se fija
  // lo que da para ella la prueba de la razón. Al comprobar salen los cocientes (n/(n+1))ᵖ, que suben a 1.
  //   params { ini: { p, L }, sol: { p, L }, aviso: { L, p }, ok }
  const C5 = { x: 34, y: 60, w: 210, h: 100 }, C5R = { x: 34, y: 186, w: 210, h: 52 }, G5 = { x: 300, y0: 228, y1: 68, mx: 2 };
  const XP5 = p => 60 + (p - 0.5) / 2.5 * 190, YL5 = L => G5.y0 + L / G5.mx * (G5.y1 - G5.y0);
  XG.figura('razon-serie-empate', {
    ini: p => ({ ...p.ini }),
    manijas: () => [
      { k: 'p', min: 0.5, max: 3, paso: 0.5, rot: () => 'p', en: v => [XP5(v.p), 30], de: x => 0.5 + (x - 60) / 190 * 2.5 },
      { k: 'L', min: 0, max: 2, paso: 0.25, rot: () => 'L', en: v => [G5.x, YL5(v.L)], de: (x, y) => (y - G5.y0) / (G5.y1 - G5.y0) * G5.mx }],
    ok: v => v.L === 1 && v.p > 1,
    sol: p => ({ ...p.sol }),
    texto: () => '$p > 1$ y $L = \\lim \\left(\\tfrac{n}{n+1}\\right)^p = 1$: la razón no decide; converge por ser $p$-serie con $p > 1$',
    alto: () => 250, pie: 'Arrastra p arriba y L a la derecha.',
    dib(v, K, p, f) {
      const A = INTK.plano({ x0: 0.4, x1: 10.6, y0: 0, y1: 1.05 }, C5), R = INTK.plano({ x0: 0.4, x1: 10.6, y0: 0, y1: 1.15 }, C5R), bien = v.L === 1 && v.p > 1;
      let h = K.l(60, 30, 250, 30, 'lm') + K.t(8, 34, 'p', 's ta', 'start');
      for (let q = 0.5; q <= 3; q += 0.5) h += K.l(XP5(q), 26, XP5(q), 34, 'lm') + K.t(XP5(q), 50, N(q, 1), 's tm');
      h += barras(K, A, Array.from({ length: 10 }, (_, i) => 1 / (i + 1) ** v.p)) + K.l(34, A.Y(0), 244, A.Y(0), 'lm')
        + K.t(244, C5.y + 12, `aₙ = 1/nᵖ, p = ${N(v.p)}`, 's ta', 'end');
      h += K.l(G5.x, G5.y0, G5.x, G5.y1, 'lm') + K.t(G5.x - 22, G5.y1 - 2, 'L', 's tm', 'end');
      for (let L = 0; L <= 2; L += 0.5) h += K.l(G5.x - 4, YL5(L), G5.x + 4, YL5(L), 'lm') + K.t(G5.x + 22, YL5(L) + 4, N(L), 's tm', 'start');
      let pts = K.l(R.X(R.x0), R.Y(1), R.X(R.x1), R.Y(1), 'lf d') + K.t(36, C5R.y - 4, '(n/(n+1))ᵖ', 's to', 'start');
      for (let n = 1; n <= 10; n++) pts += K.c(R.X(n), R.Y((n / (n + 1)) ** v.p), 3.5, 'fo');
      return h + K.f(f, pts + ojo(K, bien, bien ? 'L = 1 y converge' : `L = 1; ${v.p > 1 ? 'converge' : 'diverge'}`));
    },
    lee: v => `$p = ${T(v.p)}$: $\\left(\\tfrac{n}{n+1}\\right)^{${T(v.p)}} \\to 1$; tu $L = ${T(v.L)}$`,
    aviso: (v, p) => (v.L !== 1 ? p.aviso.L : p.aviso.p),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------- potencias de exponente n²: la raíz deja una potencia n
  // Arriba, los términos de aₙ = (n/(n+1))^(n²); abajo se arman ⁿ√aₙ, su límite y lo que dice la prueba. Al comprobar salen los
  // valores de ⁿ√aₙ, que bajan hacia 1/e.   params { et, metas: [raíz, L, veredicto], fichas, trampas, mira: [3], ok }
  XG.rotula('raiz-serie-exponente', {
    slots: () => [{ x: 214, y: 136, w: 130, h: 32 }, { x: 214, y: 176, w: 70, h: 32 }, { x: 214, y: 214, w: 110, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 234,
    texto: () => '$\\sqrt[n]{a_n} = \\left(\\tfrac{n}{n+1}\\right)^n = \\tfrac{1}{(1 + 1/n)^n} \\to \\tfrac{1}{e} < 1$: la serie converge',
    fondo(K, p, f) {
      const vals = Array.from({ length: 8 }, (_, i) => ((i + 1) / (i + 2)) ** ((i + 1) ** 2));
      const A = INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: 0.62 }, { x: 34, y: 28, w: 296, h: 78 });
      let h = K.t(8, 16, p.et, 's ta', 'start') + barras(K, A, vals) + K.l(34, A.Y(0), 330, A.Y(0), 'lm');
      for (const n of [1, 4, 8]) h += K.t(A.X(n), A.Y(0) + 12, `${n}`, 's tm');
      h += K.t(140, 141, 'ⁿ√aₙ =', 'ta', 'end') + K.t(140, 181, 'L =', 'ta', 'end') + K.t(140, 219, 'la serie', 'ta', 'end');
      let pts = '';
      for (let n = 1; n <= 8; n++) pts += K.c(A.X(n), A.Y((n / (n + 1)) ** n), 4, 'fo');
      return h + K.f(f, pts + K.l(34, A.Y(1 / Math.E), 330, A.Y(1 / Math.E), 'lo d') + K.t(332, A.Y(1 / Math.E) - 4, '1/e ≈ 0.37', 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------- en movimiento: la semana de más ventas, donde el cociente cruza el 1
  // Las ventas de cada semana son las de la anterior por rₙ = (P₁n + P₀)/(Q₁n + Q₀). Se fija la semana y al soltar las barras
  // crecen semana a semana: suben mientras rₙ > 1 y bajan cuando rₙ < 1. El tiro acierta si es la semana de más ventas.
  //   tiro { q, r: [P0, P1, Q0, Q1], T (semana pico), cuenta }
  const rq = (t, n) => (t.r[1] * n + t.r[0]) / (t.r[3] * n + t.r[2]);
  const ventas = t => { const a = [1]; for (let n = 1; n < 12; n++) a.push(a[n - 1] * rq(t, n)); return a; };
  const C7 = { x: 34, y: 34, w: 290, h: 140 };
  XG.tiros('razon-serie-pico', {
    perilla: () => ({ et: 'semana de más ventas', min: 0, max: 12, cara: v => v, lee: v => `semana ${v}` }),
    meta: t => t.T, alto: 214, ms: 2200, pie: 'Fija la semana y suelta: las ventas avanzan semana a semana.',
    dib(t, v, K, p, f) {
      const a = ventas(t), hi = Math.max(...a), A = INTK.plano({ x0: 0.4, x1: 12.6, y0: 0, y1: hi * 1.12 }, C7);
      let h = K.l(34, A.Y(0), 324, A.Y(0), 'lm') + K.t(8, 18, 'ventas por semana', 's tm', 'start');
      for (let n = 1; n <= 12; n += 1) h += K.t(A.X(n), A.Y(0) + 14, `${n}`, 's tm');
      const ver = v == null ? 1 : Math.min(12, 1 + Math.floor(f * 12));
      h += barras(K, A, a, 'fn', ver);
      if (v == null) return h;
      h += v >= 1 ? K.r(A.X(v - 0.4), C7.y, A.X(v + 0.4) - A.X(v - 0.4), A.Y(0) - C7.y, 'fA', 2) : '';
      const n = Math.max(1, ver - 1), r = rq(t, n);
      h += K.t(34, 204, `a${sub(n + 1)}/a${sub(n)} = ${N(r, 3)} ${r > 1 ? '> 1: sube' : '< 1: baja'}`, `s ${r > 1 ? 'ta' : 'tm'}`, 'start');
      if (f < 1) return h;
      const bien = v === t.T;
      return h + K.r(A.X(t.T - 0.3), A.Y(a[t.T - 1]), A.X(t.T + 0.3) - A.X(t.T - 0.3), A.Y(0) - A.Y(a[t.T - 1]), 'fo', 0)
        + K.t(332, 204, `pico: semana ${t.T} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');
    },
    falla: (t, v) => {
      if (v < 1) return 'Estira la perilla hasta una semana y suelta.';
      if (v < t.T) return `En la semana ${v} el cociente para pasar a la siguiente es ${N(rq(t, v), 3)} > 1: la semana ${v + 1} vende más.`;
      return `En la semana ${v} ya se vende menos que en la ${v - 1}: el cociente a${sub(v)}/a${sub(v - 1)} = ${N(rq(t, v - 1), 3)} < 1.`;
    },
    cuenta: t => t.cuenta,
  });
})();
