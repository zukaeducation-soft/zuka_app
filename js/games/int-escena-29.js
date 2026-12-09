// Cálculo Integral · juegos de la lección int-29 «Sucesiones y su límite» (spec 2026-12-07-curso-calculo-integral). Una sucesión es
// una lista de puntos (n, aₙ), no una curva; converge a L si para cada banda L ± ε hay un puesto N desde el cual ningún término sale;
// se calcula con las reglas de límites (dividir por la potencia mayor), pasando a f(x) para usar L'Hôpital, con rⁿ y con compresión;
// oscilar acotada no basta para converger. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las
// piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                              // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);                   // número para TeX
  const SUB = n => String(n).replace(/\d/g, c => '₀₁₂₃₄₅₆₇₈₉'[c]);      // subíndice: a₁₂
  // Los términos n1…n2 de la sucesión a como puntos (los que caen fuera del cuadro no se dibujan).
  const pts = (K, P, a, n1, n2, cls = 'fA', r = 3.4) => {
    let h = '';
    for (let n = n1; n <= n2; n++) { const y = a(n); if (Number.isFinite(y) && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) h += K.c(P.X(n), P.Y(y), r, typeof cls === 'function' ? cls(n, y) : cls); }
    return h;
  };
  const marca = (K, bien, s, y = 16) => K.t(332, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');

  // ----------------------------------------------------------------------------- la banda: el N desde el cual nadie sale
  // aₙ = L + cp/n si n es par y L + ci/n si es impar. Se pinta la banda L ± ε y se arrastra N por debajo del eje: desde N ningún
  // término puede salir de la banda. Al comprobar se marcan los que salen después de N.
  //   params { L, cp, ci, eps, nmax, y0, y1, dy, ini, sol, et, ok }
  const CB = { x: 34, y: 38, w: 284, h: 166 };
  const banda = p => n => p.L + (n % 2 === 0 ? p.cp : p.ci) / n;
  const sale = (p, n) => Math.abs(banda(p)(n) - p.L) >= p.eps - 1e-12;
  const ultimoFuera = p => { for (let n = p.nmax; n >= 1; n--) if (sale(p, n)) return n; return 0; };
  const primeroDentro = p => { for (let n = 1; n <= p.nmax; n++) if (!sale(p, n)) return n; return 0; };
  const PB = p => INTK.plano({ x0: 0, x1: p.nmax + 0.6, y0: p.y0, y1: p.y1 }, CB);
  XG.figura('limsuc-banda', {
    ini: p => ({ N: p.ini }),
    manijas: p => { const P = PB(p); return [{ k: 'N', min: 1, max: p.nmax, paso: 1, rot: () => 'N', en: v => [P.X(v.N), CB.y + CB.h + 22], de: x => P.x(x) }]; },
    ok: (v, p) => v.N === p.sol,
    sol: p => ({ N: p.sol }),
    texto: p => `$N = ${p.sol}$: desde $a_{${p.sol}}$ todos los términos quedan a menos de $${p.eps}$ de $${p.L}$; $a_{${ultimoFuera(p)}}$ es el último que sale`,
    alto: () => 252, pie: 'Arrastra N: desde ese puesto ningún término debe salir de la banda.',
    dib(v, K, p, f) {
      const P = PB(p), a = banda(p), bien = v.N === p.sol, arriba = P.Y(p.L + p.eps), abajo = P.Y(p.L - p.eps);
      let h = K.r(P.X(0), arriba, P.X(P.x1) - P.X(0), abajo - arriba, 'fa', 0)
        + INTK.ejes(K, P, { dx: 2, dy: p.dy, etx: 'n', ety: 'aₙ' })
        + K.l(P.X(0), arriba, P.X(P.x1), arriba, 'lo d') + K.l(P.X(0), abajo, P.X(P.x1), abajo, 'lo d') + K.l(P.X(0), P.Y(p.L), P.X(P.x1), P.Y(p.L), 'lm d')
        + K.t(8, 14, p.et, 's ta', 'start') + K.t(8, 30, `banda: ${N(p.L)} ± ${N(p.eps)}`, 's to', 'start');
      h += K.l(P.X(v.N), CB.y, P.X(v.N), CB.y + CB.h, 'la gr d') + K.t(P.X(v.N) + (v.N > p.nmax * 0.7 ? -5 : 5), CB.y + 10, `desde ${v.N}`, 's ta', v.N > p.nmax * 0.7 ? 'end' : 'start');
      h += pts(K, P, a, 1, p.nmax);
      const malos = [];
      for (let n = v.N; n <= p.nmax; n++) if (sale(p, n)) malos.push(n);
      return h + K.f(f, malos.map(n => K.c(P.X(n), P.Y(a(n)), 5, 'ff')).join('')
        + marca(K, bien, bien ? `desde n = ${v.N} nadie sale` : malos.length ? `después de N sale a${SUB(malos.at(-1))}` : `desde antes ya nadie sale`, 30));
    },
    lee: (v, p) => `$N = ${v.N}$; el último término fuera de la banda es $a_{${ultimoFuera(p)}}$`,
    aviso: (v, p) => {
      if (v.N === primeroDentro(p) && v.N < p.sol) return `a${SUB(v.N)} es el primero que entra a la banda, pero después vuelven a salir términos: no basta con entrar una vez.`;
      if (v.N < p.sol) return 'Después de ese N todavía hay términos que se salen de la banda: corre N más a la derecha.';
      return 'Desde ese N nadie sale, pero desde un puesto anterior tampoco: busca el primero desde el cual ya ninguno sale.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- dividir por la potencia mayor: el coeficiente que fija el límite
  // aₙ = (p·n² + r₁n + r₀)/(q₂n² + q₁n + q₀). Se arrastra p por un riel; los puntos se mueven en vivo y la meta es una línea. Al
  // comprobar sale un término lejano y el límite p/q₂.   params { r, q (coeficientes), meta, sol, ini, pmax, y1, dy, et (con «p»),
  //   div (texto del cociente dividido), trampas: { p: aviso }, mira, ok }
  const CC = { x: 34, y: 34, w: 284, h: 150 }, RX = 40, RW = 260, RY = 214;
  const coc = (p, q, n) => (q * n * n + p.r[1] * n + p.r[0]) / (p.q[2] * n * n + p.q[1] * n + p.q[0]);
  XG.figura('limsuc-coeficiente', {
    ini: p => ({ p: p.ini }),
    manijas: p => [{ k: 'p', min: 0, max: p.pmax, paso: 1, rot: v => String(v.p), en: v => [RX + v.p * RW / p.pmax, RY], de: x => (x - RX) * p.pmax / RW }],
    ok: (v, p) => v.p === p.sol,
    sol: p => ({ p: p.sol }),
    texto: p => `$p = ${p.sol}$: al dividir por $n^2$, $a_n \\to \\tfrac{${p.sol}}{${p.q[2]}} = ${p.meta}$`,
    alto: () => 244, pie: 'Arrastra p por el riel: los términos cambian en vivo.',
    dib(v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 12.6, y0: 0, y1: p.y1 }, CC), a = n => coc(p, v.p, n), L = v.p / p.q[2], bien = v.p === p.sol;
      let h = INTK.ejes(K, P, { dx: 2, dy: p.dy, etx: 'n', ety: 'aₙ' })
        + K.l(P.X(0), P.Y(p.meta), P.X(P.x1), P.Y(p.meta), 'lo gr d') + K.t(P.X(P.x1), P.Y(p.meta) - 5, `meta: ${N(p.meta)}`, 's to', 'end')
        + K.t(8, 14, p.et.replace('p', String(v.p)), 's ta', 'start') + pts(K, P, a, 1, 12);
      h += K.l(RX, RY, RX + RW, RY, 'lm');
      for (let k = 0; k <= p.pmax; k++) h += K.l(RX + k * RW / p.pmax, RY - 4, RX + k * RW / p.pmax, RY + 4, 'lm');
      h += K.t(RX, RY + 26, '0', 's tm') + K.t(RX + RW, RY + 26, String(p.pmax), 's tm') + K.t(8, RY + 4, 'p', 's tm', 'start');
      return h + K.f(f, (L <= p.y1 ? K.l(P.X(0), P.Y(L), P.X(P.x1), P.Y(L), 'la gr') : '')
        + K.t(332, CC.y + CC.h - 10, `${p.div.replace(/p/g, String(v.p))} → ${N(L)}`, 's ta', 'end')
        + marca(K, bien, `n = 1000: aₙ = ${N(a(1000), 3)}`, 30));
    },
    lee: (v, p) => `$p = ${v.p}$: $a_n \\to \\tfrac{${v.p}}{${p.q[2]}} = ${T(v.p / p.q[2])}$; la meta es $${p.meta}$`,
    aviso: (v, p) => p.trampas?.[String(v.p)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------- pasar a x: L'Hôpital con la función, no con la sucesión
  // Arriba los puntos de la sucesión; abajo se arma el cálculo: f(x) = □, L'Hôpital da lím □, y lím aₙ = □. Al comprobar se dibuja
  // la curva f(x) que pasa por los puntos y su nivel.   params { suc (clave de SUC), y1, dy, et, metas, fichas, L, tex, trampas,
  //   mira: [3], ok }
  const SUC = { nsen: n => n * Math.sin(1 / n), x2sen: n => n * n * (1 - Math.cos(1 / n)) };
  const CR = { x: 34, y: 30, w: 284, h: 92 };
  XG.rotula('limsuc-pasa-a-x', {
    slots: () => [{ x: 206, y: 150, w: 140, h: 34 }, { x: 206, y: 194, w: 140, h: 34 }, { x: 206, y: 238, w: 64, h: 34 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 260,
    texto: p => p.tex,
    fondo(K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 12.6, y0: 0, y1: p.y1 }, CR), a = SUC[p.suc];
      let h = INTK.ejes(K, P, { dx: 2, dy: p.dy, etx: 'n', ety: 'aₙ' }) + K.t(8, 14, p.et, 's ta', 'start') + pts(K, P, a, 1, 12);
      h += K.t(8, 155, 'f(x) =', 'ta', 'start') + K.t(8, 199, 'L’Hôpital: lím', 'ta', 'start') + K.t(8, 243, 'lím aₙ =', 'ta', 'start');
      return h + K.f(f, INTK.curva(K, P, a, 'lg gr', 0.4, 12.6) + K.l(P.X(0), P.Y(p.L), P.X(P.x1), P.Y(p.L), 'lo d')
        + K.t(P.X(P.x1), P.Y(p.L) - 5, `f(x) → ${N(p.L)}`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------- compresión: dos curvas que atrapan
  // aₙ = (m + sen n)/n. Se arrastran la cota de arriba c/n (manija en n = 1) y la de abajo b/n (manija en n = 2) hasta las que
  // salen de −1 ≤ sen n ≤ 1. Al comprobar, las dos cotas bajan a 0 y se marcan los términos que se escapan.
  //   params { m, y1, dy, mx, ini: [b, c], sol: [b, c], et, ok }
  const CS = { x: 34, y: 34, w: 284, h: 184 };
  const PS = p => INTK.plano({ x0: 0, x1: 12.6, y0: -0.3, y1: p.y1 }, CS);
  const atrapa = p => n => (p.m + Math.sin(n)) / n;
  const escapa = (p, v) => { const a = atrapa(p), out = []; for (let n = 1; n <= 12; n++) if (a(n) > v.c / n + 1e-12 || a(n) < v.b / n - 1e-12) out.push(n); return out; };
  XG.figura('limsuc-sandwich', {
    ini: p => ({ b: p.ini[0], c: p.ini[1] }),
    manijas: p => { const P = PS(p); return [
      { k: 'c', min: 0, max: p.mx, paso: 0.5, rot: () => 'c', en: v => [P.X(1), P.Y(v.c)], de: (x, y) => P.y(y) },
      { k: 'b', min: 0, max: p.mx, paso: 0.5, rot: () => 'b', en: v => [P.X(2), P.Y(v.b / 2)], de: (x, y) => 2 * P.y(y) }]; },
    ok: (v, p) => v.b === p.sol[0] && v.c === p.sol[1],
    sol: p => ({ b: p.sol[0], c: p.sol[1] }),
    texto: p => `$\\tfrac{${p.sol[0]}}{n} \\le a_n \\le \\tfrac{${p.sol[1]}}{n}$ y las dos cotas tienden a 0: $\\lim a_n = 0$`,
    alto: () => 250, pie: 'Arrastra c (arriba, en n = 1) y b (abajo, en n = 2).',
    dib(v, K, p, f) {
      const P = PS(p), a = atrapa(p), bien = v.b === p.sol[0] && v.c === p.sol[1], out = escapa(p, v);
      let h = INTK.area(K, P, x => v.c / x, 0.8, 12.6, 'fa', x => v.b / x) + INTK.ejes(K, P, { dx: 2, dy: p.dy, etx: 'n', ety: 'aₙ' })
        + INTK.curva(K, P, x => v.c / x, 'la gr', 0.6, 12.6) + INTK.curva(K, P, x => v.b / x, 'lg gr', 0.6, 12.6)
        + K.t(8, 14, p.et, 's ta', 'start') + K.t(8, 30, `${N(v.b)}/n ≤ aₙ ≤ ${N(v.c)}/n`, 's tm', 'start') + pts(K, P, a, 1, 12, 'fo');
      return h + K.f(f, out.map(n => K.c(P.X(n), P.Y(a(n)), 5.5, 'ff')).join('') + K.l(P.X(0), P.Y(0), P.X(P.x1), P.Y(0), 'la gr')
        + marca(K, bien, out.length ? `se escapa a${SUB(out[0])}` : bien ? 'las dos cotas → 0' : 'atrapa, pero no son esas'));
    },
    lee: (v, p) => `$\\tfrac{${T(v.b)}}{n}$ y $\\tfrac{${T(v.c)}}{n}$; de $-1 \\le \\operatorname{sen} n \\le 1$ salen $\\tfrac{${p.sol[0]}}{n} \\le a_n \\le \\tfrac{${p.sol[1]}}{n}$`,
    aviso: (v, p) => {
      const a = atrapa(p), up = [], dn = [];
      for (let n = 1; n <= 12; n++) { if (a(n) > v.c / n + 1e-12) up.push(n); if (a(n) < v.b / n - 1e-12) dn.push(n); }
      if (up.length) return `Con c = ${N(v.c)} el término a${SUB(up[0])} queda por encima de c/n: la cota de arriba no lo encierra.`;
      if (dn.length) return `Con b = ${N(v.b)} el término a${SUB(dn[0])} queda por debajo de b/n: la cota de abajo no lo encierra.`;
      return `Esas curvas sí encierran a los términos, pero no son las que salen de −1 ≤ sen n ≤ 1: súmale ${p.m} y divide por n.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- oscilar: los pares y los impares por separado
  // aₙ = m + (−1)ⁿ·s·n/(n + k). Se arrastran dos niveles: P, hacia donde van los términos pares, e I, los impares. Al comprobar se
  // dibujan los dos destinos: si son distintos, la sucesión no converge.   params { m, s, k, lo, hi, dy, ini, sol: [P, I], et, ok }
  const CD = { x: 34, y: 34, w: 284, h: 190 };
  const PD = p => INTK.plano({ x0: 0, x1: 15, y0: p.lo - 0.3, y1: p.hi + 0.3 }, CD);
  const colas = p => n => p.m + (n % 2 === 0 ? 1 : -1) * p.s * n / (n + p.k);
  XG.figura('limsuc-dos-colas', {
    ini: p => ({ P: p.ini, I: p.ini }),
    manijas: p => { const Q = PD(p); return [
      { k: 'P', min: p.lo, max: p.hi, paso: 0.5, rot: () => 'P', en: v => [Q.X(13.2), Q.Y(v.P)], de: (x, y) => Q.y(y) },
      { k: 'I', min: p.lo, max: p.hi, paso: 0.5, rot: () => 'I', en: v => [Q.X(14.4), Q.Y(v.I)], de: (x, y) => Q.y(y) }]; },
    ok: (v, p) => v.P === p.sol[0] && v.I === p.sol[1],
    sol: p => ({ P: p.sol[0], I: p.sol[1] }),
    texto: p => `Pares $\\to ${p.sol[0]}$, impares $\\to ${p.sol[1]}$: dos destinos distintos, la sucesión no converge`,
    alto: () => 250, pie: 'Arrastra P al nivel de los pares e I al de los impares.',
    dib(v, K, p, f) {
      const Q = PD(p), a = colas(p), bien = v.P === p.sol[0] && v.I === p.sol[1];
      let h = INTK.ejes(K, Q, { dx: 2, dy: p.dy, etx: 'n', ety: 'aₙ' }) + K.t(8, 14, p.et, 's ta', 'start')
        + K.l(Q.X(0), Q.Y(v.P), Q.X(Q.x1), Q.Y(v.P), 'la d') + K.l(Q.X(0), Q.Y(v.I), Q.X(Q.x1), Q.Y(v.I), 'lg d')
        + K.t(8, 30, 'pares', 's ta', 'start') + K.t(52, 30, 'impares', 's tg', 'start')
        + pts(K, Q, a, 1, 12, n => (n % 2 === 0 ? 'fA' : 'fg'));
      return h + K.f(f, K.l(Q.X(0), Q.Y(p.sol[0]), Q.X(Q.x1), Q.Y(p.sol[0]), 'la gr') + K.l(Q.X(0), Q.Y(p.sol[1]), Q.X(Q.x1), Q.Y(p.sol[1]), 'lg gr')
        + marca(K, bien, `pares → ${N(p.sol[0])}, impares → ${N(p.sol[1])}`));
    },
    lee: (v, p) => `Tus niveles: $P = ${T(v.P)}$, $I = ${T(v.I)}$; los pares van a $${p.sol[0]}$ y los impares a $${p.sol[1]}$`,
    aviso: (v, p) => {
      if (v.P === p.sol[1] && v.I === p.sol[0]) return 'Al revés: en n par, (−1)ⁿ vale 1; en n impar vale −1.';
      if (v.P === v.I) return 'Con un solo nivel no alcanza: los pares y los impares no se acercan al mismo número aunque la sucesión esté acotada.';
      if (v.P === p.sol[0]) return 'Los pares están bien; los impares no: mira hacia dónde van n = 1, 3, 5… cuando n crece.';
      if (v.I === p.sol[1]) return 'Los impares están bien; los pares no: mira hacia dónde van n = 2, 4, 6… cuando n crece.';
      return `Míralos por separado: cuando n crece, n/(n + ${p.k}) se acerca a un número fijo; luego suma o resta ${N(Math.abs(p.s))}·eso.`;
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------------------------------- rⁿ: la razón en una recta
  // Se arrastra r por una recta de −2 a 2. Abajo, la franja de −1 a 1 y los tres primeros términos de rⁿ; al comprobar salen diez
  // términos y el veredicto. Se pide un r con una condición dicha en el enunciado.
  //   params { pide ('acotada-diverge' | 'converge-no-cero'), ini, sol, ok }
  const RR = { x0: 40, x1: 300, y: 36 }, CP = { x: 34, y: 70, w: 284, h: 150 };
  const rx = r => RR.x0 + (r + 2) / 4 * (RR.x1 - RR.x0);
  const veredicto = r => (r === 1 ? 'converge a 1' : Math.abs(r) < 1 ? 'converge a 0' : r === -1 ? 'salta: no converge' : r > 1 ? 'crece sin tope' : 'salta y crece');
  XG.figura('limsuc-potencia-r', {
    ini: p => ({ r: p.ini }),
    manijas: () => [{ k: 'r', min: -2, max: 2, paso: 0.25, rot: () => 'r', en: v => [rx(v.r), RR.y], de: x => (x - RR.x0) / (RR.x1 - RR.x0) * 4 - 2 }],
    ok: (v, p) => v.r === p.sol,
    sol: p => ({ r: p.sol }),
    texto: p => `$r = ${p.sol}$: $a_n = (${p.sol})^n$ ${p.pide === 'acotada-diverge' ? 'vale $-1, 1, -1, 1, \\dots$: está acotada pero no converge' : 'vale siempre 1: converge a 1'}`,
    alto: () => 246, pie: 'Arrastra r por la recta de arriba.',
    dib(v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 10.6, y0: -2.2, y1: 2.2 }, CP), a = n => v.r ** n, bien = v.r === p.sol;
      let h = K.l(RR.x0, RR.y, RR.x1, RR.y, 'lm');
      for (let k = -2; k <= 2; k++) h += K.l(rx(k), RR.y - 5, rx(k), RR.y + 5, 'lm') + K.t(rx(k), RR.y + 20, N(k), 's tm');
      h += K.t(8, 14, `aₙ = rⁿ con r = ${N(v.r)}`, 's ta', 'start');
      h += K.r(P.X(0), P.Y(1), P.X(P.x1) - P.X(0), P.Y(-1) - P.Y(1), 'fa', 0) + INTK.ejes(K, P, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ' })
        + pts(K, P, a, 1, 3, 'fA', 4);
      const lejos = [];
      for (let n = 4; n <= 10; n++) { const y = a(n); if (Math.abs(y) > 2.2) lejos.push(K.t(P.X(n), y > 0 ? CP.y + 10 : CP.y + CP.h - 2, y > 0 ? '↑' : '↓', 's tf')); }
      return h + K.f(f, pts(K, P, a, 4, 10, 'fg', 3.4) + lejos.join('') + marca(K, bien, veredicto(v.r)));
    },
    lee: (v, p) => `$r = ${T(v.r)}$: $a_n = (${T(v.r)})^n$ ${veredicto(v.r).replace(':', ',')}`,
    aviso: (v, p) => {
      const r = v.r;
      if (p.pide === 'acotada-diverge') {
        if (r === 1) return 'Con r = 1 todos los términos valen 1: está acotada, pero sí converge (a 1).';
        if (Math.abs(r) < 1) return 'Con |r| < 1 los términos se encogen hacia 0: esa sucesión converge.';
        return 'Con |r| > 1 los términos crecen sin tope: se salen de la franja entre −1 y 1.';
      }
      if (r === -1) return 'Con r = −1 los términos saltan entre −1 y 1: está acotada, pero no converge.';
      if (Math.abs(r) < 1) return 'Con |r| < 1 los términos se encogen: converge, pero a 0.';
      return 'Con |r| > 1 los términos crecen sin tope: no converge.';
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------- en movimiento: la pelota que rebota y la marca que no vuelve a pasar
  // Una pelota cae de h₀ y en cada rebote sube r veces lo de antes: hₙ = h₀·rⁿ → 0, así que algún rebote queda bajo cualquier marca.
  // Se fija el número de rebote y al soltar la pelota rebota hasta él.   tiro { q, et, h0, r: [a, b], marca, T, cuenta }
  const hT = (t, n) => t.h0 * (t.r[0] / t.r[1]) ** n;
  const SUELO = 200, ALTO = 140, X0 = 30, PASO = 24;
  XG.tiros('limsuc-rebote', {
    perilla: t => ({ et: t.et, min: 0, max: 12, cara: v => v, lee: v => `rebote ${v}` }),
    meta: t => t.T, alto: 230, ms: 2400, pie: 'Fija el rebote y suelta: la pelota cae y rebota.',
    dib(t, v, K, p, f) {
      const Y = h => SUELO - h / t.h0 * ALTO;
      let h = K.l(14, SUELO, 330, SUELO, 'lm gr') + K.l(14, Y(t.marca), 330, Y(t.marca), 'lo d') + K.t(330, Y(t.marca) - 5, `marca: ${N(t.marca)} m`, 's to', 'end')
        + K.t(8, 16, `h₀ = ${N(t.h0)} m, cada rebote sube ${t.r[0]}/${t.r[1]} de lo anterior`, 's ta', 'start');
      if (v == null) return h + K.c(X0 - 12, Y(t.h0), 7, 'fA');
      const s = f * (v + 1);   // la caída cuenta como un tramo y luego cada rebote
      let bx = X0 - 12, by = Y(t.h0);
      if (s < 1) { by = Y(t.h0 * (1 - s * s)); bx = X0 - 12 + 12 * s; }
      const c = Math.min(s, 1);
      h += K.l(X0 - 12, Y(t.h0), X0 - 12 + 12 * c, Y(t.h0 * (1 - c * c)), 'lm d');
      for (let k = 1; k <= v; k++) {
        const u = Math.min(1, Math.max(0, s - k)), x0 = X0 + (k - 1) * PASO, hk = hT(t, k);
        if (s <= k) break;
        const arco = [];
        for (let i = 0; i <= 16 * u; i++) { const w = i / 16; arco.push([x0 + w * PASO, Y(hk * 4 * w * (1 - w))]); }
        if (arco.length > 1) h += K.pl(arco, 'la');
        if (u >= 1) h += K.c(x0 + PASO / 2, Y(hk), 2.4, 'fA');
        bx = x0 + u * PASO; by = Y(hk * 4 * u * (1 - u));
      }
      h += K.c(bx, by - 6, 6, 'fA');
      if (f < 1) return h;
      const hv = hT(t, v), bien = v === t.T;
      return h + K.t(332, 222, v === 0 ? 'no rebotó' : `rebote ${v}: sube ${N(hv)} m ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');
    },
    falla: (t, v) => {
      if (v < t.T) return `En el rebote ${v} todavía sube ${N(hT(t, v))} m: no ha bajado de la marca. Rebota más.`;
      return `En el rebote ${v} ya va bajo la marca, pero no es la primera vez: un rebote antes ya había bajado.`;
    },
    cuenta: t => t.cuenta,
  });
})();
