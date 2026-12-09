// Cálculo Integral · juegos de la lección int-33 «Pruebas de comparación» (spec 2026-12-07-curso-calculo-integral). Con términos
// positivos: debajo de una serie que converge, converge (y la suma de encima es un techo); encima de una que diverge, diverge; en
// los otros dos sentidos no se concluye nada. En el límite: si aₙ/bₙ → L positivo y finito, las dos hacen lo mismo; con L = 0 solo
// sirve una bₙ que converge y con L = ∞ una que diverge. La serie de comparación sale de los términos que mandan. Armazones de
// figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', sup = k => String(k).split('').map(c => SUP[+c] ?? c).join('');
  const pol = c => x => c.reduce((s, a, i) => s + a * x ** i, 0);
  const marca = (bien, s) => K => K.t(332, 16, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');

  // ------------------------------------------------------------------ el techo: la suma de la serie de encima acota la de abajo
  // aₙ = k/(bⁿ + m·n^q) va debajo de bₙ = k/bⁿ. Se arrastra el techo de la columna hasta la cota que da la comparación, Σ k/bⁿ
  // desde n = 1. Al comprobar se apilan las dos sumas: la de bₙ llega justo al techo y la de aₙ se queda debajo.
  //   params { k, b, m, q, mx, ini, sol, dy, ea, eb, ta, tb, trampas, ok }
  const C1 = { x: 34, y: 46, w: 176, h: 160 }, COL = { x: 252, y: 30, w: 48, h: 190 };
  const a1 = (p, n) => p.k / (p.b ** n + p.m * n ** p.q), b1 = (p, n) => p.k / p.b ** n;
  const parcial1 = (p, M) => { let s = 0; for (let n = 1; n <= M; n++) s += a1(p, n); return s; };
  const suma1 = p => parcial1(p, 200), techo1 = p => p.k / (p.b - 1);
  const Q1 = p => INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.mx }, COL);
  XG.figura('cota-serie-techo', {
    ini: p => ({ c: p.ini }),
    manijas: p => { const Q = Q1(p); return [{ k: 'c', min: 0, max: p.mx, paso: 0.25, en: v => [318, Q.Y(v.c)], de: (x, y) => Q.y(y) }]; },
    ok: (v, p) => v.c === p.sol,
    sol: p => ({ c: p.sol }),
    texto: p => `$${p.ta} \\le ${p.tb}$ y $\\sum_{n=1}^{\\infty} ${p.tb} = \\tfrac{${T(p.k / p.b)}}{1 - 1/${p.b}} = ${T(techo1(p))}$: $\\sum a_n$ converge y no pasa de $${T(techo1(p))}$`,
    alto: () => 240, pie: 'Arrastra el techo de la columna a la cota que da la comparación.',
    dib(v, K, p, f) {
      const P = INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: b1(p, 1) * 1.12 }, C1), Q = Q1(p), bien = v.c === p.sol, S = suma1(p), Sb = techo1(p);
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dy, etx: 'n', ety: '' }) + K.t(8, 16, p.ea, 's ta', 'start') + K.t(8, 32, p.eb, 's tg', 'start');
      for (let n = 1; n <= 8; n++) {
        h += K.r(P.X(n) - 8, P.Y(b1(p, n)), 16, P.Y(0) - P.Y(b1(p, n)), 'fn', 0) + K.l(P.X(n) - 8, P.Y(b1(p, n)), P.X(n) + 8, P.Y(b1(p, n)), 'lg gr')
          + K.r(P.X(n) - 5, P.Y(a1(p, n)), 10, P.Y(0) - P.Y(a1(p, n)), 'fa', 0);
      }
      h += K.r(COL.x, COL.y, COL.w, COL.h, 'fn', 2) + K.t(COL.x + COL.w / 2, COL.y + COL.h + 16, 'sumas', 's tm');
      for (let k = 0; k <= p.mx + 1e-9; k += p.mx > 2 ? 1 : 0.5) h += K.l(COL.x, Q.Y(k), COL.x + COL.w, Q.Y(k), 'ls') + K.t(COL.x - 4, Q.Y(k) + 4, N(k), 's tm', 'end');
      if (f > 0) {
        h += K.r(COL.x + 4, Q.Y(Sb * f), 18, Q.Y(0) - Q.Y(Sb * f), 'fg', 0) + K.r(COL.x + 26, Q.Y(S * f), 18, Q.Y(0) - Q.Y(S * f), 'fa', 0);
        let sa = 0, sb = 0;
        for (let n = 1; n <= 6; n++) {
          sa += a1(p, n); sb += b1(p, n);
          if (sb <= Sb * f) h += K.l(COL.x + 4, Q.Y(sb), COL.x + 22, Q.Y(sb), 'lm');
          if (sa <= S * f) h += K.l(COL.x + 26, Q.Y(sa), COL.x + 44, Q.Y(sa), 'lm');
        }
      }
      h += K.l(COL.x - 8, Q.Y(v.c), COL.x + COL.w + 8, Q.Y(v.c), 'lo gr');
      return h + K.f(f, marca(bien, `Σbₙ = ${N(Sb)} · Σaₙ ≈ ${N(S)}`)(K));
    },
    lee: (v, p) => `Techo en $${T(v.c)}$; $\\sum b_n = ${T(techo1(p))}$ y $\\sum a_n \\approx ${T(Math.round(suma1(p) * 1000) / 1000)}$`,
    aviso: (v, p) => {
      if (p.trampas?.[String(v.c)]) return p.trampas[String(v.c)];
      if (v.c < suma1(p)) {
        let M = 1; while (parcial1(p, M) <= v.c) M++;
        return M === 1 ? `Ese techo no alcanza: el primer término de aₙ ya mide ${N(a1(p, 1))}.` : `Ese techo no alcanza: los primeros ${M} términos de aₙ ya suman ${N(parcial1(p, M))}.`;
      }
      if (v.c < p.sol) return 'Esa altura sí queda encima de la suma, pero ninguna cuenta lo garantiza: la cota sale de sumar la serie de encima.';
      return 'Esa altura también queda encima, pero no es la cota que da la comparación: suma la geométrica bₙ, que va encima.';
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------------- el sentido que sirve: armar la comparación directa
  // Arriba, los puntos de aₙ entre dos curvas; abajo, la frase «aₙ □ □ para todo n; Σ bₙ □ ⇒ Σ aₙ □». Solo un piso que diverge
  // permite concluir. Al comprobar se ilumina el piso.   params { term, ea, curvas: [{ c, et, lx, cls, tc }], metas, fichas,
  //   trampas, mira, piso (c del piso), fin, tx, ok }
  const TERM = { cos: n => (2 + Math.cos(n)) / n, sen: n => (3 + Math.sin(n)) / n };
  XG.rotula('cota-serie-sentido', {
    slots: () => [{ x: 64, y: 160, w: 44, h: 32 }, { x: 126, y: 160, w: 60, h: 32 }, { x: 96, y: 204, w: 84, h: 32 }, { x: 268, y: 204, w: 136, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 226,
    texto: p => p.tx,
    fondo(K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 20.5, y0: 0, y1: 4.2 }, { x: 34, y: 30, w: 270, h: 100 }), a = TERM[p.term];
      let h = INTK.ejes(K, P, { dx: 5, dy: 1, etx: 'n', ety: '' }) + K.t(8, 16, p.ea, 's ta', 'start');
      for (const c of p.curvas) h += INTK.curva(K, P, x => c.c / x, c.c === p.piso ? (f > 0.5 ? 'lo gr' : c.cls) : c.cls, 0.2, 20.5) + K.t(P.X(c.lx), P.Y(c.c / c.lx) - 7, c.et, `s ${c.tc}`, 'start');
      for (let n = 1; n <= 20; n++) h += K.c(P.X(n), P.Y(a(n)), 2.6, 'fa');
      h += K.t(30, 165, 'aₙ', 'ta', 'start') + K.t(166, 165, 'para todo n ≥ 1', 's tm', 'start') + K.t(8, 209, 'Σ bₙ', 'ta', 'start') + K.t(144, 209, '⇒ Σ aₙ', 'ta', 'start');
      return h + K.f(f, K.t(332, 16, p.fin, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------- los términos que mandan: de aₙ a la p-serie de comparación
  // aₙ es un cociente de polinomios. Se arrastran el término que manda arriba, el que manda abajo, la serie 1/nᵖ que queda y lo
  // que hace Σ aₙ. Al comprobar sale el límite del cociente.   params { ea, metas, fichas, trampas, mira, fin, tx, ok }
  XG.rotula('limite-cociente-dominante', {
    slots: () => [{ x: 86, y: 78, w: 64, h: 30 }, { x: 86, y: 122, w: 64, h: 30 }, { x: 268, y: 100, w: 72, h: 32 }, { x: 150, y: 170, w: 96, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 196,
    texto: p => p.tx,
    fondo(K, p, f) {
      let h = K.t(170, 30, p.ea, 'ta') + K.t(8, 106, 'aₙ ≈', 'ta', 'start') + K.l(50, 100, 122, 100, 'la') + K.t(130, 104, '→ compara con', 's tm', 'start')
        + K.t(8, 175, '⇒ Σ aₙ', 'ta', 'start') + K.t(170, 50, 'para n grande, ¿qué término manda?', 's tm');
      return h + K.f(f, K.t(332, 175, p.fin, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- el nivel del cociente: L = lim aₙ/bₙ con bₙ = 1/nᵖ
  // Se arrastra una línea a la altura del límite del cociente. Al comprobar aparecen los puntos aₙ/bₙ (n = 1 … 30), que se
  // acercan a su límite.   params { num, den (coeficientes), p, mx, ini, sol, ea, eb, trampas, mira, fin, tx, ok }
  const C4 = { x: 44, y: 44, w: 244, h: 166 };
  const r4 = (p, n) => pol(p.num)(n) * n ** p.p / pol(p.den)(n);
  const P4 = p => INTK.plano({ x0: 0, x1: 30.5, y0: 0, y1: p.mx + 0.4 }, C4);
  XG.figura('limite-cociente-nivel', {
    ini: p => ({ L: p.ini }),
    manijas: p => { const P = P4(p); return [{ k: 'L', min: 0, max: p.mx, paso: 0.5, rot: () => 'L', en: v => [310, P.Y(v.L)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.L === p.sol,
    sol: p => ({ L: p.sol }),
    texto: p => p.tx,
    alto: () => 240, pie: 'Arrastra la línea L a la altura del límite del cociente.',
    dib(v, K, p, f) {
      const P = P4(p), bien = v.L === p.sol;
      let h = INTK.ejes(K, P, { dx: 5, dy: 1, etx: 'n', ety: 'aₙ/bₙ' }) + K.t(8, 16, p.ea, 's ta', 'start') + K.t(8, 32, p.eb, 's tg', 'start');
      h += K.l(P.X(0), P.Y(v.L), P.X(30.5) + 10, P.Y(v.L), 'lo gr') + K.t(P.X(30.5) - 4, P.Y(v.L) - 6, `L = ${N(v.L, 1)}`, 's to', 'end');
      if (f > 0) {
        const M = Math.max(1, Math.round(30 * f));
        for (let n = 1; n <= M; n++) h += K.c(P.X(n), P.Y(Math.min(r4(p, n), P.y1)), 2.6, 'fa');
        h += K.l(P.X(0), P.Y(p.sol), P.X(30.5), P.Y(p.sol), 'lg d');
      }
      return h + K.f(f, marca(bien, p.fin)(K));
    },
    lee: (v, p) => `Tu $L = ${T(v.L)}$; el cociente $\\tfrac{a_n}{b_n}$ tiende a $${T(p.sol)}$`,
    aviso: (v, p) => p.trampas?.[String(v.L)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------------- límite 0 o ∞: qué serie p sirve para aₙ = ln n / n^d
  // Se elige con la regla el exponente p de bₙ = 1/nᵖ. El cociente es ln n · n^(p − d): tiende a 0 si p < d y a ∞ si p ≥ d. Solo
  // concluye L = 0 con Σ bₙ convergente (p > 1) o L = ∞ con Σ bₙ divergente. Al comprobar se dibuja el cociente.
  //   params { d, pmax, ini, sol, ok }
  const PA5 = INTK.plano({ x0: 1.5, x1: 12.5, y0: 0, y1: 0.32 }, { x: 40, y: 40, w: 260, h: 92 });
  const PR5 = INTK.plano({ x0: 1.5, x1: 12.5, y0: 0, y1: 3 }, { x: 40, y: 160, w: 260, h: 44 });
  const lim5 = (p, k) => (k < p.d ? 0 : Infinity);
  const sirve5 = (p, k) => (lim5(p, k) === 0 ? k > 1 : k <= 1);
  const dice5 = (p, k) => `L = ${lim5(p, k) === 0 ? '0' : '∞'}, Σ 1/n${sup(k)} ${k > 1 ? 'converge' : 'diverge'}${sirve5(p, k) ? '' : ': nada'}`;
  XG.figura('limite-cociente-cero', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: 0, max: p.pmax, paso: 1, et: 'exponente p de bₙ = 1/nᵖ' }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `Con $p = ${p.sol}$: $\\tfrac{a_n}{b_n} = \\tfrac{\\ln n}{n^{${p.d - p.sol}}} \\to 0$ y $\\sum \\tfrac{1}{n^{${p.sol}}}$ converge, así que $\\sum \\tfrac{\\ln n}{n^{${p.d}}}$ converge`,
    alto: () => 260, pie: 'Mueve la regla para elegir el exponente p.',
    dib(v, K, p, f) {
      const a = n => Math.log(n) / n ** p.d, b = x => 1 / x ** v.k, bien = v.k === p.sol;
      let h = INTK.ejes(K, PA5, { dx: 2, dy: 0.1, etx: 'n', ety: '' }) + K.t(8, 16, `aₙ = ln n / n${sup(p.d)}`, 's ta', 'start')
        + K.t(8, 32, v.k === 0 ? 'bₙ = 1 (va por fuera, arriba)' : `bₙ = 1/n${sup(v.k)}`, 's tg', 'start');
      h += INTK.curva(K, PA5, b, 'lg gr', 1.5, 12.5);
      for (let n = 2; n <= 12; n++) h += K.c(PA5.X(n), PA5.Y(a(n)), 2.6, 'fa');
      if (f > 0) {
        h += K.l(PR5.X(1.5), PR5.Y(0), PR5.X(12.5), PR5.Y(0), 'lm') + K.l(PR5.X(1.5), PR5.Y(0), PR5.X(1.5), PR5.Y(3), 'lm') + K.t(36, PR5.Y(1.5) + 4, 'aₙ/bₙ', 's tm', 'end');
        const M = 2 + Math.round(10 * f);
        for (let n = 2; n <= M; n++) { const r = Math.log(n) * n ** (v.k - p.d); h += K.c(PR5.X(n), PR5.Y(Math.min(r, 3)), 2.6, r > 3 ? 'ff' : 'fo'); }
      }
      return h + K.f(f, marca(bien, dice5(p, v.k))(K));
    },
    lee: (v, p) => `$p = ${v.k}$: $\\tfrac{a_n}{b_n} = \\ln n \\cdot n^{${v.k - p.d}} \\to ${lim5(p, v.k) === 0 ? '0' : '\\infty'}$ y $\\sum \\tfrac{1}{n^{${v.k}}}$ ${v.k > 1 ? 'converge' : 'diverge'}`,
    aviso: (v, p) => {
      if (lim5(p, v.k) === 0 && v.k <= 1) return `Con p = ${v.k} el cociente tiende a 0, pero Σ bₙ diverge: ser más chica que una serie que diverge no dice nada. Sube p.`;
      if (lim5(p, v.k) === Infinity && v.k > 1) return `Con p = ${v.k} el cociente crece sin fin y Σ bₙ converge: ser más grande que una serie que converge no dice nada. Baja p.`;
      return 'Busca una p con la que el cociente vaya a 0 y la serie 1/nᵖ converja.';
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------- la geométrica del mismo tamaño: aₙ = (Bⁿ + c)/(Dⁿ + e) y rⁿ
  // Se arrastra la curva rⁿ (su manija en n = 1) hasta la razón r con la que aₙ/rⁿ tiende a un número positivo. Al comprobar
  // sale a qué tiende el cociente.   params { B, c, D, e, ini, sol, ea, ok }
  const P6 = INTK.plano({ x0: 0, x1: 8.5, y0: 0, y1: 1.12 }, { x: 40, y: 40, w: 260, h: 170 });
  const a6 = (p, n) => (p.B ** n + p.c) / (p.D ** n + p.e);
  const va6 = (p, r) => (Math.abs(r - p.sol) < 1e-9 ? 'L = 1' : r < p.sol ? 'L = ∞' : 'L = 0');
  XG.figura('limite-cociente-razon', {
    ini: p => ({ r: p.ini }),
    manijas: () => [{ k: 'r', min: 0.05, max: 1, paso: 0.05, rot: () => 'r', en: v => [P6.X(1), P6.Y(v.r)], de: (x, y) => P6.y(y) }],
    ok: (v, p) => v.r === p.sol,
    sol: p => ({ r: p.sol }),
    texto: p => `$r = \\tfrac{${p.B}}{${p.D}}$: $\\tfrac{a_n}{r^n} \\to 1$ y $\\sum \\left(\\tfrac{${p.B}}{${p.D}}\\right)^n$ converge, así que $\\sum a_n$ converge`,
    alto: () => 240, pie: 'Arrastra la curva rⁿ desde su punto en n = 1.',
    dib(v, K, p, f) {
      const bien = v.r === p.sol;
      let h = INTK.ejes(K, P6, { dx: 1, dy: 0.25, etx: 'n', ety: '' }) + K.t(8, 16, p.ea, 's ta', 'start') + K.t(8, 32, `bₙ = rⁿ con r = ${N(v.r)}`, 's tg', 'start');
      h += INTK.curva(K, P6, x => v.r ** x, 'lg gr', 1, 8.5);
      for (let n = 1; n <= 8; n++) h += K.c(P6.X(n), P6.Y(a6(p, n)), 3, 'fa');
      if (f > 0) for (let n = 1; n <= 8; n++) h += K.f(f, K.t(P6.X(n), P6.Y(a6(p, n)) - 8, N(a6(p, n) / v.r ** n, 1), 's to'));
      return h + K.f(f, marca(bien, `aₙ/rⁿ: ${va6(p, v.r)}`)(K));
    },
    lee: (v, p) => `$r = ${T(v.r)}$: $\\tfrac{a_n}{r^n}$ tiende a $${Math.abs(v.r - p.sol) < 1e-9 ? '1' : v.r < p.sol ? '\\infty' : '0'}$`,
    aviso: (v, p) => {
      if (v.r === 1) return 'Con r = 1 la «geométrica» es 1 + 1 + 1 + …, que diverge: el cociente va a 0 y no dice nada.';
      if (v.r < p.sol) return `Con r = ${N(v.r)} la geométrica baja más rápido que aₙ: el cociente aₙ/rⁿ crece sin fin. Sube r.`;
      return `Con r = ${N(v.r)} el cociente va a 0: serviría para mostrar que converge, pero no es del mismo tamaño. Mira qué base manda en aₙ.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------- en movimiento: cuántos términos sumar para que la cola sea pequeña
  // aₙ ≤ k/bⁿ, así que lo que falta después de sumar N términos (la cola) es a lo más k/((b − 1)·bᴺ). Se fija N y al soltar se
  // suman los términos: la barra de la cola se encoge frente a la línea de tolerancia.
  //   tiro { q, et, k, b, tol, T, Tmax, ec, cuenta }
  const cola = (t, s) => t.k / ((t.b - 1) * t.b ** s);
  XG.tiros('cota-serie-cola', {
    perilla: t => ({ et: t.et, min: 0, max: t.Tmax, cara: v => v, lee: v => `N = ${v}` }),
    meta: t => t.T, alto: 214, ms: 2000, pie: 'Fija cuántos términos sumar y suelta.',
    dib(t, v, K, p, f) {
      const s = v == null ? 0 : v * f, n = Math.floor(s + 1e-9), R = cola(t, s), U = 80, X0 = 40;
      let h = K.t(8, 16, t.ea, 's ta', 'start') + K.t(332, 16, t.ec, 's tg', 'end');
      for (let k = 1; k <= t.Tmax; k++) h += K.r(10 + k * 28, 30, 24, 22, k <= n ? 'fa' : 'fn', 3) + K.t(22 + k * 28, 66, String(k), 's tm');
      h += K.t(8, 46, 'n', 's tm', 'start');
      h += K.r(X0, 96, U * Math.min(R / t.tol, 3.4), 26, R < t.tol ? 'fo' : 'fg', 3) + K.l(X0 + U, 84, X0 + U, 134, 'lf gr d')
        + K.t(X0 + U, 150, `tolerancia ${N(t.tol, 4)}`, 's tf') + K.t(X0, 88, 'cola', 's tm', 'start');
      if (v == null) return h;
      const bien = v === t.T;
      return h + K.t(8, 180, `sumados: ${n} términos`, 's tm', 'start')
        + K.t(332, 180, `cola ≤ ${N(R, 5)}`, `s ${f < 1 ? 'tm' : bien ? 'to' : 'tf'}`, 'end');
    },
    falla: (t, v) => {
      if (v === 0) return 'Sin sumar ningún término, lo que falta es toda la serie.';
      if (v < t.T) return `Con N = ${v} la cola puede medir hasta ${N(cola(t, v), 5)}: más que ${N(t.tol, 4)}.`;
      return `Con N = ${v} alcanza, pero con N = ${v - 1} ya bastaba: se pide el menor N.`;
    },
    cuenta: t => t.cuenta,
  });
})();
