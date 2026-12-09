// Cálculo Integral · juegos de la lección int-31 «Series geométricas y telescópicas» (spec 2026-12-07-curso-calculo-integral). Una
// serie es la sucesión de sus sumas parciales (una pila que crece o se estabiliza); la geométrica suma a/(1 − r) si |r| < 1, con a el
// primer término que aparece; los decimales periódicos son geométricas; en una telescópica (fracciones parciales) casi todo se cancela;
// y la armónica diverge aunque sus términos vayan a 0. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con
// INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
  const fr = (n, d) => { const g = mcd(n, d) || 1; n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return (d === 1 ? `${n}` : `${n}/${d}`).replace('-', '−'); };
  const ojo = (K, bien, s, y = 16) => K.t(332, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');

  // ------------------------------------------------------------------------- la pila de sumas parciales y su límite
  // Barras Sₙ (n = 1…8), cada una con la pila de los términos: lo de abajo es Sₙ₋₁ y arriba el término nuevo aₙ. Se arrastra
  // la línea hasta el valor de la serie, el límite de las Sₙ. Al comprobar sale el límite.
  //   params { S: [A, B, C] con Sₙ = (A·n + B)/(n + C), ef (texto), tS (TeX de Sₙ), mx, ini, sol }
  const C1 = { x: 34, y: 30, w: 250, h: 190 };
  const Sn = (p, n) => (n < 1 ? 0 : (p.S[0] * n + p.S[1]) / (n + p.S[2]));
  XG.figura('serie-pila-limite', {
    ini: p => ({ L: p.ini }),
    manijas: p => { const P = INTK.plano({ x0: 0.3, x1: 8.7, y0: 0, y1: p.mx }, C1); return [{ k: 'L', min: 0, max: p.mx, paso: 0.5, rot: () => 'S', en: v => [312, P.Y(v.L)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.L === p.sol,
    sol: p => ({ L: p.sol }),
    texto: p => `$S = \\lim_{n\\to\\infty} S_n = \\lim_{n\\to\\infty} ${p.tS} = ${p.sol}$`,
    alto: () => 250, pie: 'Arrastra la línea S hasta el valor de la serie.',
    dib(v, K, p, f) {
      const P = INTK.plano({ x0: 0.3, x1: 8.7, y0: 0, y1: p.mx }, C1), bien = v.L === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'n', ety: '' });
      for (let n = 1; n <= 8; n++) {
        const a = Sn(p, n - 1), b = Sn(p, n), x = P.X(n - 0.3), w = P.X(0.6) - P.X(0);
        h += K.r(x, P.Y(a), w, P.Y(0) - P.Y(a), 'fn', 0) + K.r(x, P.Y(b), w, P.Y(a) - P.Y(b), 'fa', 0);
      }
      h += K.t(8, 18, p.ef, 's ta', 'start') + K.t(150, 18, 'arriba de cada barra: aₙ', 's tm', 'start')
        + K.l(34, P.Y(v.L), 312, P.Y(v.L), 'lo gr d');
      return h + K.f(f, K.l(34, P.Y(p.sol), 296, P.Y(p.sol), 'la gr d') + K.t(296, P.Y(p.sol) - 5, `lím Sₙ = ${N(p.sol)}`, 's ta', 'end')
        + ojo(K, bien, `tu S = ${N(v.L)}`, 36));
    },
    lee: (v, p) => `Tu valor: $${T(v.L)}$; $S_1 = ${T(Sn(p, 1))}$ y $\\lim S_n = ${p.sol}$`,
    aviso: (v, p) => {
      if (v.L === 0) return 'Cero es el límite de los términos aₙ, no la suma: la suma es el límite de las sumas parciales Sₙ.';
      if (v.L === Sn(p, 1)) return 'Ese es S₁, el primer término solo. La serie suma todos: mira hacia dónde va Sₙ cuando n crece.';
      if (v.L < p.sol) return 'Las sumas parciales pasan de esa altura y siguen subiendo: busca hacia dónde se acercan cuando n crece.';
      return 'Ninguna suma parcial llega tan alto: se acercan a un valor más bajo. Calcula el límite de Sₙ.';
    },
    bien: () => 'Eso: la serie vale lo que vale el límite de sus sumas parciales.',
  });

  // ----------------------------------------------------------------- armar la geométrica: primer término, razón y suma
  // Barras de los primeros términos (bajo cada una, su n). Se arrastran a, r y la suma a/(1 − r). Al comprobar, las barras se
  // apilan en una columna que llega a la suma.   params { ser, tser, n0, terms, S, tS, ymx, metas, fichas, trampas, mira, ok }
  const C2 = { x: 34, y: 34, w: 180, h: 112 };
  const pilaGeo = (K, p, f) => {
    const P = INTK.plano({ x0: 0.4, x1: p.terms.length + 0.6, y0: 0, y1: p.ymx }, C2), Y = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.ymx }, { x: 260, y: C2.y, w: 40, h: C2.h });
    let h = K.l(C2.x, P.Y(0), C2.x + C2.w, P.Y(0), 'lm') + K.l(250, Y.Y(0), 310, Y.Y(0), 'lm');
    p.terms.forEach((t, i) => { h += K.r(P.X(i + 1) - 12, P.Y(t), 24, P.Y(0) - P.Y(t), i ? 'fn' : 'fa', 0) + K.t(P.X(i + 1), P.Y(0) + 14, `n=${p.n0 + i}`, 's tm'); });
    let acc = 0, col = '';
    p.terms.forEach((t, i) => { col += K.r(262, Y.Y(acc + t), 36, Y.Y(acc) - Y.Y(acc + t), i % 2 ? 'fg' : 'fa', 0); acc += t; });
    col += K.r(262, Y.Y(p.S), 36, Y.Y(acc) - Y.Y(p.S), 'fn', 0) + K.l(250, Y.Y(p.S), 310, Y.Y(p.S), 'la gr') + K.t(280, Y.Y(p.S) - 6, `S = ${p.tS}`, 's ta');
    return h + K.f(f, col);
  };
  XG.rotula('serie-geo-arma', {
    slots: () => [{ x: 74, y: 196, w: 62, h: 34 }, { x: 168, y: 196, w: 62, h: 34 }, { x: 296, y: 196, w: 62, h: 34 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 220,
    texto: p => `$${p.tser}$: $a = ${p.ta}$, $r = ${p.tr}$ y $S = \\tfrac{a}{1 - r} = ${p.tS}$`,
    fondo(K, p, f) {
      return K.t(8, 18, p.ser, 's ta', 'start') + pilaGeo(K, p, f)
        + K.t(14, 201, 'a =', 'ta', 'start') + K.t(112, 201, 'r =', 'ta', 'start') + K.t(262, 201, 'a/(1 − r) =', 's ta', 'end');
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- la razón que da la suma pedida: el dial de r
  // a fijo; se arrastra r por una regla de −1.5 a 1.5 (en décimas) y los puntos Sₙ se mueven en vivo: con |r| < 1 se estabilizan,
  // con |r| ≥ 1 se escapan. Se busca la r con la que la serie suma lo pedido.   params { a, S, sol (r·10), ini, y0, y1 }
  const C3 = { x: 34, y: 30, w: 280, h: 168 };
  const parc = (a, r, n) => { let s = 0, t = a; const out = []; for (let i = 0; i < n; i++) { s += t; t *= r; out.push(s); } return out; };
  const XR = k => 170 + k * 8;
  XG.figura('serie-geo-razon', {
    ini: p => ({ k: p.ini }),
    manijas: () => [{ k: 'k', min: -15, max: 15, paso: 1, rot: () => 'r', en: v => [XR(v.k), 236], de: x => (x - 170) / 8 }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$r = ${T(p.sol / 10)}$: $\\tfrac{${p.a}}{1 - (${T(p.sol / 10)})} = ${p.S}$`,
    alto: () => 252, pie: 'Arrastra r por la regla: los puntos son las sumas parciales.',
    dib(v, K, p, f) {
      const P = INTK.plano({ x0: 0.4, x1: 10.6, y0: p.y0, y1: p.y1 }, C3), r = v.k / 10, ss = parc(p.a, r, 10), bien = v.k === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, etx: 'n', ety: '' }) + K.l(P.X(0.4), P.Y(p.S), P.X(10.6), P.Y(p.S), 'la d') + K.t(P.X(10.6), P.Y(p.S) - 5, `meta: ${N(p.S)}`, 's ta', 'end');
      const dentro = ss.map((s, i) => [i + 1, s]).filter(([, s]) => s >= p.y0 && s <= p.y1);
      if (dentro.length > 1) h += K.pl(dentro.map(([n, s]) => [P.X(n), P.Y(s)]), 'lg');
      h += dentro.map(([n, s]) => K.c(P.X(n), P.Y(s), 4, 'fa')).join('');
      if (dentro.length < ss.length) h += K.t(34, 22, 'algunas Sₙ se salen del cuadro', 's tf', 'start');
      h += K.r(XR(-10), 230, XR(10) - XR(-10), 12, 'fn', 6) + K.l(XR(-15), 236, XR(15), 236, 'lm');
      for (const k of [-15, -10, -5, 0, 5, 10, 15]) h += K.l(XR(k), 231, XR(k), 241, 'lm') + (k % 10 === 0 ? K.t(XR(k), 251, N(k / 10), 's tm') : '');
      h += K.t(8, 240, 'r', 's tm', 'start') + K.t(Math.min(300, Math.max(40, XR(v.k))), 216, `r = ${N(r, 1)}`, 's ta');
      const msg = Math.abs(r) >= 1 ? 'diverge' : `a/(1 − r) = ${N(p.a / (1 - r))}`;
      return h + K.f(f, ojo(K, bien, msg, 40));
    },
    lee: (v, p) => { const r = v.k / 10; return Math.abs(r) >= 1 ? `$r = ${T(r)}$: como $|r| \\ge 1$, la serie diverge` : `$r = ${T(r)}$: $S = \\tfrac{${p.a}}{1 - (${T(r)})} = ${T(p.a / (1 - r))}$`; },
    aviso: (v, p) => {
      const r = v.k / 10;
      if (Math.abs(r) >= 1) return 'Con |r| ≥ 1 los términos no se achican: la serie diverge y la fórmula a/(1 − r) no vale.';
      return `Con r = ${N(r, 1)} la serie suma ${p.a}/(1 − ${N(r, 1)}) = ${N(p.a / (1 - r))}, no ${N(p.S)}. Despeja r de a/(1 − r) = ${N(p.S)}.`;
    },
    bien: () => 'Eso: con esa razón las sumas parciales se acercan justo a la meta.',
  });

  // ------------------------------------------------------------------------- decimales periódicos: una geométrica escondida
  // El decimal se parte en la parte que no se repite más a + ar + ar² + ⋯ (cada bloque que se repite). Abajo, una regla con las
  // primeras sumas parciales; al comprobar sale la fracción.   params { dec, pre, lo, hi, sums, val, tfr, tex, metas, fichas,
  //   trampas, mira, ok }
  XG.rotula('serie-decimal-periodico', {
    slots: () => [{ x: 80, y: 196, w: 70, h: 34 }, { x: 176, y: 196, w: 62, h: 34 }, { x: 296, y: 196, w: 62, h: 34 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 220,
    texto: p => `$${p.tex}$`,
    fondo(K, p, f) {
      const X = x => 34 + (x - p.lo) / (p.hi - p.lo) * 272;
      let h = K.t(8, 22, `${p.dec} = ${p.pre} a + a·r + a·r² + ⋯`, 's ta', 'start')
        + K.l(34, 110, 306, 110, 'lm') + K.l(34, 104, 34, 116, 'lm') + K.l(306, 104, 306, 116, 'lm')
        + K.t(34, 132, N(p.lo, 3), 's tm') + K.t(306, 132, N(p.hi, 3), 's tm') + K.t(170, 60, 'sumas parciales en la regla (con zoom)', 's tm');
      p.sums.forEach((s, i) => { h += K.c(X(s), 110, 4 - i * 0.5, 'fa') + K.l(X(s), 110, X(s), 84 + i * 7, 'la'); });
      h += K.t(X(p.sums[0]), 80, 'S₁', 's ta');
      return h + K.f(f, K.l(X(p.val), 96, X(p.val), 124, 'lo gr') + K.t(X(p.val) + 4, 150, `= ${p.frac}`, 's to', 'end'))
        + K.t(14, 201, 'a =', 'ta', 'start') + K.t(120, 201, 'r =', 'ta', 'start') + K.t(262, 201, 'fracción =', 's ta', 'end');
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------- telescópica: la fila que se corre y cancela
  // Arriba los positivos c/n; abajo los negativos −c/(n + s), corridos s columnas. Cada negativo queda bajo el positivo igual y se
  // cancelan; sobreviven los s primeros. Se busca el desfase s con el que c/n − c/(n + s) es el término de la serie.
  //   params { c, k (desfase bueno), et, tt, ini, ts (suma en TeX), sum (texto) }
  const X5 = j => 35 + j * 38;
  XG.figura('telescopica-desfase', {
    ini: p => ({ s: p.ini }),
    manijas: () => [{ k: 's', min: 0, max: 5, paso: 1, rot: () => 's', en: v => [X5(v.s), 194], de: x => (x - 35) / 38 }],
    ok: (v, p) => v.s === p.k,
    sol: p => ({ s: p.k }),
    texto: p => `$${p.tt} = \\tfrac{${p.c}}{n} - \\tfrac{${p.c}}{n+${p.k}}$: sobreviven los ${p.k} primeros y la suma es $${p.ts}$`,
    alto: () => 232, pie: 'Arrastra la fila de abajo: corre los negativos s lugares.',
    dib(v, K, p, f) {
      const s = v.s, bien = s === p.k;
      let h = K.t(8, 18, `aₙ = ${p.et}`, 's ta', 'start') + K.t(332, 18, `¿= ${p.c}/n − ${p.c}/(n + ${s})?`, 's tm', 'end')
        + K.t(8, 72, '+', 'ta', 'start') + K.t(8, 136, '−', 'tg', 'start');
      for (let j = 0; j < 8; j++) {
        const sobra = j < s;
        h += K.r(X5(j) - 17, 52, 34, 30, sobra ? 'fa' : 'fn', 6) + K.t(X5(j), 72, fr(p.c, j + 1), `s ${sobra ? 'ta' : 'tm'}`);
        if (!sobra) h += K.l(X5(j), 84, X5(j), 114, 'lm d');
      }
      for (let n = 1; n <= 8; n++) {
        const j = n - 1 + s;
        if (j > 7) break;
        h += K.r(X5(j) - 17, 116, 34, 30, 'fn', 6) + K.t(X5(j), 136, `−${fr(p.c, n + s)}`, 's tg');
      }
      h += K.l(X5(s), 148, X5(s), 178, 'lm');
      const id = `${p.c}/n − ${p.c}/(n + ${s}) = ${s ? `${p.c * s}/(n(n + ${s}))` : '0'}`;
      return h + K.f(f, K.t(8, 222, id, 's tm', 'start') + ojo(K, bien, bien ? `suma = ${p.sum}` : `no es ${p.et}`, 40));
    },
    lee: (v, p) => (v.s ? `$\\tfrac{${p.c}}{n} - \\tfrac{${p.c}}{n+${v.s}} = \\tfrac{${p.c * v.s}}{n(n+${v.s})}$; con ese desfase sobreviven los ${v.s} primeros`
      : `$\\tfrac{${p.c}}{n} - \\tfrac{${p.c}}{n} = 0$: todo se anula`),
    aviso: (v, p) => (v.s === 0 ? `Con desfase 0 cada término se anula solo: ${p.c}/n − ${p.c}/n = 0, y eso no es ${p.et}.`
      : `${p.c}/n − ${p.c}/(n + ${v.s}) = ${p.c * v.s}/(n(n + ${v.s})), no ${p.et}. Haz la resta con denominador común y compara.`),
    bien: (v, p) => `Eso: con ese desfase cada negativo cancela un positivo y sobreviven los ${p.k} primeros: suma ${p.sum}.`,
  });

  // ---------------------------------------------------------------- la armónica: grupos dobles que aportan al menos 1/2
  // Regla de los términos en escala doble (1, 2, 4, 8, …): el grupo j va de 2^(j−1) + 1 a 2^j y aporta al menos 1/2. Se arrastra
  // el número de grupos k; al comprobar sale la escalera de la cota 1 + k/2 y las sumas de verdad.   params { meta, sol, ini }
  const XA = j => 44 + j * 26;
  const H = n => { let s = 0; for (let i = 1; i <= n; i++) s += 1 / i; return s; };
  const P6 = INTK.plano({ x0: -0.69, x1: 10.69, y0: 0, y1: 8 }, { x: 26, y: 110, w: 296, h: 112 });
  XG.figura('serie-armonica-grupos', {
    ini: p => ({ k: p.ini }),
    manijas: () => [{ k: 'k', min: 0, max: 10, paso: 1, rot: () => 'k', en: v => [XA(v.k), 64], de: x => (x - 44) / 26 }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$k = ${p.sol}$: $S_{${2 ** p.sol}} \\ge 1 + \\tfrac{${p.sol}}{2} = ${p.meta}$`,
    alto: () => 240, pie: 'Arrastra k: cuántos grupos dobles se toman.',
    dib(v, K, p, f) {
      const k = v.k, bien = k === p.sol, cota = 1 + k / 2;
      let h = K.t(8, 18, `grupos: ${k} · términos: 1 a ${2 ** k}`, 's ta', 'start') + K.t(322, 68, 'n', 's tm', 'start');
      for (let j = 1; j <= k; j++) h += K.r(XA(j - 1), 56, XA(j) - XA(j - 1), 16, j % 2 ? 'fa' : 'fg', 0);
      h += K.l(XA(0), 64, XA(10), 64, 'lm');
      for (let j = 0; j <= 10; j++) h += K.l(XA(j), 58, XA(j), 70, 'lm') + K.t(XA(j), 44, String(2 ** j), 's tm');
      h += K.t(8, 92, 'grupo j: 2ʲ⁻¹ términos, cada uno ≥ 1/2ʲ (suman ≥ 1/2)', 's tm', 'start');
      h += K.l(P6.X(-0.69), P6.Y(p.meta), P6.X(10.69), P6.Y(p.meta), 'la d') + K.t(P6.X(10.69), P6.Y(p.meta) - 4, `meta: ${N(p.meta)}`, 's ta', 'end') + K.l(26, P6.Y(0), 322, P6.Y(0), 'lm');
      let esc = '';
      for (let j = 0; j <= k; j++) {
        const y = 1 + j / 2;
        esc += K.r(XA(j) - 9, P6.Y(y), 18, P6.Y(0) - P6.Y(y), 'fn', 0) + K.c(XA(j), P6.Y(H(2 ** j)), 3.5, 'fa');
      }
      return h + K.f(f, esc + ojo(K, bien, `cota: 1 + ${k}/2 = ${N(cota)}`, 106));
    },
    lee: (v, p) => `$k = ${v.k}$: $S_{${2 ** v.k}} \\ge 1 + \\tfrac{${v.k}}{2} = ${T(1 + v.k / 2)}$; de verdad $S_{${2 ** v.k}} \\approx ${T(H(2 ** v.k))}$`,
    aviso: (v, p) => (v.k < p.sol ? `Con ${v.k} grupos la cota es 1 + ${v.k}/2 = ${N(1 + v.k / 2)}: todavía no garantiza ${N(p.meta)}.`
      : `Con ${v.k} grupos la cota ya pasa de ${N(p.meta)}, pero con menos grupos ya llegaba: busca el primer k.`),
    bien: (v, p) => `Eso: ${p.sol} grupos garantizan que la suma de los primeros ${2 ** p.sol} términos llega a ${N(p.meta)}. Y sigue creciendo sin tope.`,
  });

  // ----------------------------------------------------------------------------- en movimiento: la dosis que se acumula
  // Cada día se toma una dosis d y al día siguiente queda la fracción r. El nivel justo después de la n-ésima dosis es
  // d + dr + ⋯ + drⁿ⁻¹ → d/(1 − r). Se fija la dosis y al soltar corren ocho días: el nivel sube en dientes de sierra.
  //   tiro { q, d (dosis buena, múltiplo de 10), r, er (r en texto), L (nivel meta), cuenta }
  const CD = { x: 44, y: 26, w: 270, h: 150 };
  XG.tiros('serie-geo-dosis', {
    perilla: () => ({ et: 'dosis diaria', min: 0, max: 12, cara: v => v * 10, lee: v => `${v * 10} mg` }),
    meta: t => t.d / 10, alto: 214, ms: 2200, pie: 'Fija la dosis y suelta: corren ocho días.',
    dib(t, v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 8, y0: 0, y1: 2 * t.L }, CD), cl = y => Math.min(y, P.y1);
      let h = INTK.ejes(K, P, { dx: 1, dy: t.L / 2, etx: 'día', ety: 'mg' }) + K.l(P.X(0), P.Y(t.L), P.X(8), P.Y(t.L), 'la d')
        + K.t(P.X(8), P.Y(t.L) - 5, `meta: ${t.L} mg`, 's ta', 'end');
      if (v == null) return h;
      const d = v * 10, fin = 8 * f, pts = [];
      let nivel = 0, sale = false;
      for (let i = 0; i < 8 && i <= fin; i++) {
        pts.push([P.X(i), P.Y(cl(nivel))]); nivel += d; pts.push([P.X(i), P.Y(cl(nivel))]); if (nivel > P.y1) sale = true;
        const hasta = Math.min(1, fin - i);
        for (let u = 0.1; u <= hasta + 1e-9; u += 0.1) pts.push([P.X(i + u), P.Y(cl(nivel * t.r ** u))]);
        if (hasta < 1) break;
        nivel *= t.r;
      }
      if (pts.length > 1) h += K.pl(pts, 'lg gr');
      const tope = d / (1 - t.r), bien = d === t.d;
      if (sale) h += K.t(44, 20, 'el nivel se sale del cuadro', 's tf', 'start');
      return h + (f >= 1 ? K.t(332, 206, `tras cada dosis → ${N(tope, 1)} mg ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end') : K.t(332, 206, `día ${N(fin, 1)}`, 's tm', 'end'));
    },
    falla: (t, v) => {
      const d = v * 10, tope = d / (1 - t.r);
      if (d === t.L) return `Con ${d} mg cada día no basta mirar la primera dosis: lo que queda se suma y el nivel sube hacia ${N(tope, 1)} mg.`;
      return `Con ${d} mg el nivel tras cada dosis se acerca a ${d}/(1 − ${t.er}) = ${N(tope, 1)} mg, no a ${t.L} mg.`;
    },
    cuenta: t => t.cuenta,
  });
})();
