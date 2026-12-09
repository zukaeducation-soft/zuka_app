// Cálculo Integral · explicación de int-31 «Series geométricas y telescópicas» (spec 2026-12-07-curso-calculo-integral). Intuición
// primero: una serie se suma por tandas (una pila de sumas parciales que se estabiliza o no); la geométrica se estabiliza en
// a/(1 − r) si |r| < 1; un decimal periódico es una geométrica; en una telescópica todo se cancela por parejas; y la armónica no se
// detiene aunque sus términos vayan a 0. Los ejemplos no son los de los ejercicios.
{
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  const fr = (n, d) => { const g = mcd(n, d) || 1; return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`; };

  // 1 · la pila de sumas parciales: aₙ = 3/2ⁿ
  const P1 = INTK.plano({ x0: 0.3, x1: 10.7, y0: 0, y1: 3.6 }, { x: 34, y: 34, w: 280, h: 180 });
  const a1 = n => 3 / 2 ** n, S1 = n => 3 - 3 / 2 ** n;
  const pila = (v, K) => {
    let h = INTK.ejes(K, P1, { dx: 1, dy: 1, etx: 'n', ety: '' });
    const n = Math.round(v.n), w = P1.X(0.6) - P1.X(0);
    for (let k = 1; k <= n; k++) {
      const x = P1.X(k - 0.3);
      h += K.r(x, P1.Y(S1(k - 1)), w, P1.Y(0) - P1.Y(S1(k - 1)), 'fn', 0) + K.r(x, P1.Y(S1(k)), w, P1.Y(S1(k - 1)) - P1.Y(S1(k)), 'fa', 0);
    }
    h += K.t(8, 18, 'Sₙ: una pila con un término más', 's ta', 'start');
    h += K.f(v.lim, K.l(P1.X(0.3), P1.Y(3), P1.X(10.7), P1.Y(3), 'lo gr d') + K.t(P1.X(10.7), P1.Y(3) - 6, 'lím Sₙ = 3', 's to', 'end'));
    h += K.f(v.ceros, [...Array(10)].map((_, i) => K.c(P1.X(i + 1), P1.Y(a1(i + 1)), 3.5, 'fg')).join('') + K.t(332, 34, 'puntos: aₙ → 0', 's tg', 'end'));
    return h;
  };
  // Su práctica: Sₙ = 6n/(2n + 1)
  const P1b = INTK.plano({ x0: 0.3, x1: 8.7, y0: 0, y1: 5 }, { x: 34, y: 30, w: 280, h: 170 });
  const S1b = n => 6 * n / (2 * n + 1);

  // 2 · geométrica a = 3, r = 2/3 (y r = 1.2, que diverge)
  const P2 = INTK.plano({ x0: 0.3, x1: 8.7, y0: 0, y1: 12 }, { x: 34, y: 30, w: 280, h: 186 });
  const geo = (v, K) => {
    let h = INTK.ejes(K, P2, { dx: 1, dy: 3, etx: 'n', ety: '' });
    const n = Math.round(v.n), w = P2.X(0.5) - P2.X(0), pts = [];
    let s = 0;
    for (let k = 1; k <= n; k++) { const t = 3 * (2 / 3) ** (k - 1); s += t; h += K.r(P2.X(k) - w / 2, P2.Y(t), w, P2.Y(0) - P2.Y(t), 'fa', 0); pts.push([P2.X(k), P2.Y(s)]); }
    if (pts.length > 1) h += K.pl(pts, 'lg');
    h += pts.map(q => K.c(q[0], q[1], 4, 'fg')).join('') + K.t(8, 18, 'barras: términos · puntos: Sₙ', 's tm', 'start');
    h += K.f(v.lim, K.l(P2.X(0.3), P2.Y(9), P2.X(8.7), P2.Y(9), 'lo gr d') + K.t(P2.X(8.7), P2.Y(9) - 6, 'a/(1 − r) = 9', 's to', 'end'));
    let d = 0; const dv = [];
    for (let k = 1; k <= 8; k++) { d += 3 * 1.2 ** (k - 1); if (d <= 12) dv.push([P2.X(k), P2.Y(d)]); }
    h += K.f(v.div, K.pl(dv, 'lf gr') + dv.map(q => K.c(q[0], q[1], 4, 'ff')).join('') + K.t(332, 34, 'r = 1.2: se escapa', 's tf', 'end'));
    return h;
  };
  const P2b = INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: 5.5 }, { x: 34, y: 30, w: 280, h: 170 });

  // 2b · decimales periódicos en la recta
  const X2 = x => 34 + x * 272;
  const linea = (K, y, sums, lim, et, cls = 'fa') => K.l(34, y, 306, y, 'lm') + K.t(34, y + 18, '0', 's tm') + K.t(306, y + 18, '1', 's tm')
    + sums.map((s, i) => K.c(X2(s), y, 4 - i * 0.6, cls)).join('') + K.t(8, y - 12, et, 's ta', 'start') + (lim == null ? '' : K.l(X2(lim), y - 9, X2(lim), y + 9, 'lo gr'));
  const decimal = (v, K) => {
    const n = Math.max(1, Math.round(v.n)), s7 = [0.7, 0.77, 0.777].slice(0, n);
    let h = linea(K, 62, s7, v.lim > 0.5 ? 7 / 9 : null, '0.(7) = 7/10 + 7/100 + ⋯');
    h += K.f(v.lim, K.t(X2(7 / 9), 92, '7/9', 's to'));
    h += K.f(v.dos, linea(K, 132, [0.12, 0.1212], 4 / 33, '0.(12) = 12/100 + 12/10⁴ + ⋯', 'fg') + K.t(X2(4 / 33), 162, '4/33', 's to'));
    h += K.f(v.nueve, linea(K, 202, [0.9, 0.99, 0.999], 1, '0.(9) = 9/10 + 9/100 + ⋯', 'fg') + K.t(300, 186, '¡llega a 1!', 's to', 'end'));
    return h;
  };

  // 3 · telescópica 1/(n(n + 1)): arriba +1/n, abajo −1/(n + 1), un lugar corrido
  const XT = j => 40 + j * 44;
  const tele = (v, K) => {
    let h = '';
    for (let j = 0; j < 6; j++) {
      const sobra = j === 0;
      h += K.f(v.fil, K.r(XT(j) - 19, 44, 38, 30, sobra && v.plega > 0.5 ? 'fa' : 'fn', 6) + K.t(XT(j), 64, `+${fr(1, j + 1)}`, 's ta'));
      if (j >= 1) {
        h += K.f(v.fil, K.r(XT(j) - 19, 104, 38, 30, 'fn', 6) + K.t(XT(j), 124, `−${fr(1, j + 1)}`, 's tg'));
        h += K.f(v.canc, K.l(XT(j), 76, XT(j), 102, 'lo gr') + K.t(XT(j) + 8, 92, '0', 's to', 'start'));
      }
    }
    h += K.f(v.fil, K.t(8, 64, '+', 'ta', 'start') + K.t(8, 124, '−', 'tg', 'start') + K.t(XT(5) + 27, 124, '⋯', 'tg'));
    h += K.f(v.plega, K.r(XT(5) + 34, 104, 44, 30, 'ff', 6) + K.t(XT(5) + 56, 124, '−1/(n+1)', 's tf') + K.t(8, 168, 'quedan: el primero (+1) y el último', 's ta', 'start'));
    h += K.f(v.fin, K.t(8, 196, 'Sₙ = 1 − 1/(n + 1) → 1', 's to', 'start'));
    return h + K.t(8, 18, 'aₙ = 1/n − 1/(n + 1)', 's ta', 'start');
  };
  const P3b = INTK.plano({ x0: 0.3, x1: 8.7, y0: 0, y1: 1.5 }, { x: 34, y: 30, w: 280, h: 170 });
  const S3b = n => 1 / 2 - 1 / (n + 2);

  // 4 · la armónica en grupos dobles
  const P4 = INTK.plano({ x0: 0.3, x1: 16.7, y0: 0, y1: 1.15 }, { x: 34, y: 40, w: 280, h: 160 });
  const grupo = n => (n === 1 ? 0 : Math.ceil(Math.log2(n)));
  const armonica = (v, K) => {
    let h = INTK.ejes(K, P4, { dx: 1, dy: 0.5, etx: 'n', ety: '', rotx: x => (x % 4 === 0 || x === 1 ? String(x) : '') });
    const g = Math.round(v.g), w = P4.X(0.7) - P4.X(0);
    for (let n = 1; n <= 16; n++) {
      const j = grupo(n);
      h += K.r(P4.X(n) - w / 2, P4.Y(1 / n), w, P4.Y(0) - P4.Y(1 / n), j <= g && j >= 2 ? (j % 2 ? 'fg' : 'fa') : 'fn', 0);
    }
    for (let j = 2; j <= 4; j++) {
      const lo = 2 ** (j - 1) + 1, hi = 2 ** j, y = 1 / hi;
      h += K.f(g >= j ? 1 : 0, K.l(P4.X(lo) - w / 2, P4.Y(y), P4.X(hi) + w / 2, P4.Y(y), 'lo gr d') + K.t((P4.X(lo) + P4.X(hi)) / 2, P4.Y(y) - 16 - (j === 2 ? 30 : 0), '≥ 1/2', 's to'));
    }
    h += K.t(8, 18, 'barras: 1/n', 's tm', 'start');
    h += K.f(v.cota, K.t(332, 18, 'cada grupo doble: ≥ 1/2', 's to', 'end'));
    h += K.f(v.fin, K.t(332, 36, 'aₙ → 0, pero Σ 1/n = ∞', 's tf', 'end'));
    return h;
  };
  const P4b = INTK.plano({ x0: 0.3, x1: 10.7, y0: 0, y1: 3.2 }, { x: 34, y: 30, w: 200, h: 170 });
  const H = n => { let s = 0; for (let i = 1; i <= n; i++) s += 1 / i; return s; };

  // Problema: el multiplicador del gasto
  const P5 = INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: 45 }, { x: 34, y: 40, w: 196, h: 160 }), Q5 = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: 240 }, { x: 270, y: 30, w: 40, h: 180 });
  const gasto = (v, K) => {
    let h = K.l(34, P5.Y(0), 230, P5.Y(0), 'lm') + K.t(8, 18, 'rondas: 40, 30, 22.5, … millones', 's ta', 'start');
    for (let k = 1; k <= 8; k++) { const t = 40 * 0.75 ** (k - 1); h += K.r(P5.X(k) - 9, P5.Y(t), 18, P5.Y(0) - P5.Y(t), k === 1 ? 'fa' : 'fn', 0) + K.t(P5.X(k), P5.Y(0) + 14, String(k), 's tm'); }
    h += K.t(132, 230, 'ronda', 's tm');
    h += K.r(Q5.X(0), Q5.Y(240), 40, Q5.Y(0) - Q5.Y(240), 'fn', 2) + K.r(Q5.X(0), Q5.Y(v.T), 40, Q5.Y(0) - Q5.Y(v.T), 'fa', 0);
    for (let k = 0; k <= 240; k += 80) h += K.t(Q5.X(0) - 4, Q5.Y(k) + 4, String(k), 's tm', 'end');
    return h + K.t(290, 230, `total: ${v.T}`, 's ta');
  };

  xpLec('int-31', [
    ['Una pila de sumas',
      xpMira('dibujo', 'Una serie suma **infinitos** términos. Se suma por tandas: una pila que crece.', { dib: pila, v: { n: 1, lim: 0, ceros: 0 }, alto: 234 }, [
        ['Una serie suma infinitos términos: a₁ + a₂ + a₃ + ⋯. ¿Cómo se suma algo que no termina?', {}],
        ['Por tandas: S₁ = a₁, S₂ = a₁ + a₂, S₃ = a₁ + a₂ + a₃… Son las sumas parciales.', { n: 3 }, '$S_n = a_1 + a_2 + \\cdots + a_n$'],
        ['Cada suma parcial es una pila con un término más encima.', { n: 6 }],
        ['Aquí los términos se achican tan rápido que la pila se estabiliza cerca de 3.', { n: 10, lim: 1 }],
        ['La suma de la serie es el límite de la pila. Si la pila no se estabiliza, la serie diverge.', {}, '$\\sum_{n=1}^{\\infty} a_n = \\lim_{n\\to\\infty} S_n$'],
        ['Ojo: los términos aₙ van a 0, pero la suma es 3. El límite de aₙ no es la suma.', { ceros: 1 }],
      ], 'La suma de una serie es el límite de sus sumas parciales $S_n$; si no existe, la serie diverge.'),
      xpHaz('dibujo', 'Las sumas parciales de una serie son $S_n = \\tfrac{6n}{2n+1}$. Elige el **valor de la serie**.', {
        dib: (v, K) => {
          let h = INTK.ejes(K, P1b, { dx: 1, dy: 1, etx: 'n', ety: '' });
          for (let n = 1; n <= 8; n++) h += K.c(P1b.X(n), P1b.Y(S1b(n)), 4, 'fa');
          return h + K.l(P1b.X(0.3), P1b.Y(v.L), P1b.X(8.7), P1b.Y(v.L), 'lo gr d') + K.t(332, 18, `tu valor: ${v.L}`, 's ta', 'end') + K.t(8, 18, 'puntos: Sₙ', 's tm', 'start');
        },
        v: { L: 0 }, metas: { L: 3 }, alto: 236,
        manijas: [{ k: 'L', min: 0, max: 5, paso: 0.5, et: 'valor de la serie' }],
        lee: v => `Tu valor: $${v.L}$`,
        dice: v => (v.L === 3 ? 'Eso: 6n/(2n + 1) se acerca a 6/2 = 3.' : v.L === 0 ? 'Cero sería el límite de los términos, no de la pila.' : 'Mira hacia dónde va Sₙ cuando n es muy grande.') },
        '$\\lim_{n\\to\\infty} \\tfrac{6n}{2n+1} = \\tfrac{6}{2} = 3$: la serie suma 3.')],
    ['Series geométricas',
      xpMira('dibujo', 'En una geométrica cada término es el anterior **por la misma razón**.', { dib: geo, v: { n: 1, lim: 0, div: 0 }, alto: 240 }, [
        ['Cada término es el anterior por la misma razón r. Aquí a = 3 y r = 2/3.', { n: 4 }, '$3 + 2 + \\tfrac{4}{3} + \\tfrac{8}{9} + \\cdots$'],
        ['La pila Sₙ sube, pero cada vez menos: los términos se achican.', { n: 8 }],
        ['Truco: Sₙ − r·Sₙ deja solo el primero y el último. Así sale una fórmula para Sₙ.', {}, '$S_n = \\tfrac{a(1 - r^n)}{1 - r}$'],
        ['Si |r| < 1, rⁿ → 0 y la pila se acerca a a/(1 − r). Aquí: 3/(1/3) = 9.', { lim: 1 }, '$\\sum_{n=1}^{\\infty} a r^{n-1} = \\tfrac{a}{1-r}$'],
        ['Si |r| ≥ 1 los términos no se achican: con r = 1.2 la pila se escapa. Diverge.', { div: 1 }],
        ['Y a es el primer término que aparece: en Σ desde n = 2 de 5·(1/2)ⁿ, a = 5/4, no 5.', { div: 0 }, '$\\sum_{n=2}^{\\infty} 5\\left(\\tfrac{1}{2}\\right)^{n} = \\tfrac{5/4}{1 - 1/2} = \\tfrac{5}{2}$'],
      ], 'Si $|r| < 1$, la geométrica suma $\\tfrac{a}{1-r}$, con $a$ el primer término; si $|r| \\ge 1$, diverge.'),
      xpHaz('dibujo', 'Con razón $r = \\tfrac{3}{4}$, ¿qué primer término $a$ hace que la serie **sume 8**? Arrastra la primera barra.', {
        dib: (v, K) => {
          let h = INTK.ejes(K, P2b, { dx: 1, dy: 1, etx: 'n', ety: '' });
          for (let k = 1; k <= 8; k++) { const t = v.a * 0.75 ** (k - 1); h += K.r(P2b.X(k) - 9, P2b.Y(t), 18, P2b.Y(0) - P2b.Y(t), k === 1 ? 'fa' : 'fn', 0); }
          return h + K.t(332, 18, 'meta: que la serie sume 8', 's ta', 'end');
        },
        v: { a: 4 }, metas: { a: 2 }, alto: 236,
        manijas: [{ k: 'a', min: 0.5, max: 5, paso: 0.5, rot: () => 'a', en: v => [P2b.X(1), P2b.Y(v.a)], de: (x, y) => P2b.y(y) }],
        lee: v => `$a = ${v.a}$: $\\tfrac{${v.a}}{1 - 3/4} = ${v.a * 4}$`,
        dice: v => (v.a === 2 ? 'Eso: 2/(1 − 3/4) = 2/(1/4) = 8.' : `Con a = ${v.a} la serie suma ${v.a}/(1/4) = ${v.a * 4}; la meta es 8.`) },
        '$\\tfrac{a}{1 - 3/4} = 8$ da $a = 8 \\cdot \\tfrac{1}{4} = 2$.'),
      xpMira('dibujo', 'Un decimal que se repite es una **geométrica** escondida.', { dib: decimal, v: { n: 1, lim: 0, dos: 0, nueve: 0 }, alto: 226 }, [
        ['0.777… es 0.7 + 0.07 + 0.007 + ⋯: cada término es el anterior entre 10.', {}],
        ['Las sumas parciales 0.7, 0.77, 0.777… se apiñan cerca de un punto.', { n: 3 }],
        ['Es geométrica con a = 7/10 y r = 1/10: suma (7/10)/(9/10) = 7/9.', { lim: 1 }, '$0.\\overline{7} = \\tfrac{7/10}{1 - 1/10} = \\tfrac{7}{9}$'],
        ['Con un bloque de dos cifras, cada bloque se corre dos lugares: r = 1/100.', { dos: 1 }, '$0.\\overline{12} = \\tfrac{12/100}{1 - 1/100} = \\tfrac{12}{99} = \\tfrac{4}{33}$'],
        ['Y 0.999… es (9/10)/(9/10) = 1: no es «casi 1», es exactamente 1.', { nueve: 1 }, '$0.\\overline{9} = 1$'],
      ], 'Un decimal periódico es una geométrica: $a$ es el primer bloque y $r$ corre tantas cifras como tiene el bloque.'),
      xpHaz('dibujo', '$0.8333\\ldots = 0.8 + 0.03 + 0.003 + \\cdots$. Arrastra el punto hasta la **fracción** que es (la recta va en doceavos).', {
        dib: (v, K) => {
          let h = K.l(34, 120, 306, 120, 'lm');
          for (let k = 0; k <= 12; k++) h += K.l(X2(k / 12), 114, X2(k / 12), 126, 'lm');
          for (const [k, s] of [[0, '0'], [3, '1/4'], [6, '1/2'], [9, '3/4'], [12, '1']]) h += K.t(X2(k / 12), 146, s, 's tm');
          return h + K.l(X2(0), 120, X2(v.k / 12), 120, 'la gr') + K.t(8, 30, '0.8333… = 0.8 + 0.03 + 0.003 + ⋯', 's ta', 'start') + K.t(332, 70, `${fr(v.k, 12)}`, 's ta', 'end');
        },
        v: { k: 6 }, metas: { k: 10 }, alto: 170,
        manijas: [{ k: 'k', min: 0, max: 12, paso: 1, rot: () => '•', en: v => [X2(v.k / 12), 120], de: x => (x - 34) / 272 * 12 }],
        lee: v => `$\\tfrac{${v.k}}{12}$`,
        dice: v => (v.k === 10 ? 'Eso: 8/10 + (3/100)/(9/10) = 8/10 + 1/30 = 25/30 = 5/6.' : 'Separa 0.8 y suma la geométrica 0.03 + 0.003 + ⋯ con a = 3/100.') },
        '$\\tfrac{8}{10} + \\tfrac{3/100}{1 - 1/10} = \\tfrac{8}{10} + \\tfrac{1}{30} = \\tfrac{25}{30} = \\tfrac{5}{6} = \\tfrac{10}{12}$.')],
    ['Telescópicas',
      xpMira('dibujo', 'Si cada término es una **resta**, en la suma casi todo se cancela.', { dib: tele, v: { fil: 0, canc: 0, plega: 0, fin: 0 }, alto: 210 }, [
        ['El término 1/(n(n + 1)) se parte en fracciones parciales: una resta de dos fracciones.', {}, '$\\tfrac{1}{n(n+1)} = \\tfrac{1}{n} - \\tfrac{1}{n+1}$'],
        ['Escribe la suma así: arriba los positivos, abajo los negativos de cada término.', { fil: 1 }],
        ['Cada −1/k queda bajo el +1/k del término siguiente: se cancelan por parejas.', { canc: 1 }],
        ['Como un catalejo que se pliega: de Sₙ solo quedan el primero y el último.', { plega: 1 }, '$S_n = 1 - \\tfrac{1}{n+1}$'],
        ['Cuando n crece, 1/(n + 1) → 0: la serie suma 1.', { fin: 1 }, '$\\sum_{n=1}^{\\infty} \\tfrac{1}{n(n+1)} = 1$'],
      ], 'En una telescópica se parte el término en fracciones parciales; en $S_n$ todo se cancela menos los extremos.'),
      xpHaz('dibujo', 'La serie $\\sum_{n=1}^{\\infty} \\tfrac{1}{(n+1)(n+2)} = \\sum \\left(\\tfrac{1}{n+1} - \\tfrac{1}{n+2}\\right)$. Elige su **suma**.', {
        dib: (v, K) => {
          let h = INTK.ejes(K, P3b, { dx: 1, dy: 0.5, etx: 'n', ety: '' });
          for (let n = 1; n <= 8; n++) h += K.c(P3b.X(n), P3b.Y(S3b(n)), 4, 'fa');
          return h + K.l(P3b.X(0.3), P3b.Y(v.L), P3b.X(8.7), P3b.Y(v.L), 'lo gr d') + K.t(332, 18, `tu suma: ${v.L}`, 's ta', 'end') + K.t(8, 18, 'puntos: Sₙ', 's tm', 'start');
        },
        v: { L: 1.5 }, metas: { L: 0.5 }, alto: 236,
        manijas: [{ k: 'L', min: 0, max: 1.5, paso: 0.25, et: 'suma de la serie' }],
        lee: v => `Tu suma: $${v.L}$`,
        dice: v => (v.L === 0.5 ? 'Eso: sobrevive el primer positivo, 1/2; el último negativo va a 0.' : v.L === 1 ? 'El primer positivo es 1/2, no 1: la serie empieza en 1/(2·3).' : 'Escribe los primeros términos y mira cuál queda sin pareja.') },
        '$S_n = \\tfrac{1}{2} - \\tfrac{1}{n+2} \\to \\tfrac{1}{2}$.')],
    ['La armónica no se detiene',
      xpMira('dibujo', 'Que los términos vayan a 0 **no basta**: la armónica lo muestra.', { dib: armonica, v: { g: 1, cota: 0, fin: 0 }, alto: 226 }, [
        ['1 + 1/2 + 1/3 + 1/4 + ⋯: los términos van a 0. ¿La pila se estabiliza?', {}],
        ['Agrupa: 1/3 + 1/4 es al menos 1/4 + 1/4 = 1/2.', { g: 2 }],
        ['De 1/5 a 1/8 hay cuatro términos, cada uno ≥ 1/8: suman al menos 1/2.', { g: 3 }],
        ['Cada grupo doble aporta al menos 1/2: con k grupos la pila pasa de 1 + k/2.', { g: 4, cota: 1 }, '$S_{2^k} \\ge 1 + \\tfrac{k}{2}$'],
        ['Eso crece sin tope: la armónica diverge. Muy despacio: para pasar de 10 hacen falta 12 367 términos.', {}],
        ['Lección: que aₙ → 0 no basta para que una serie converja.', { fin: 1 }, '$\\tfrac{1}{n} \\to 0$, pero $\\sum \\tfrac{1}{n} = \\infty$'],
      ], 'La armónica $\\sum \\tfrac{1}{n}$ diverge: cada grupo doble aporta al menos $\\tfrac{1}{2}$, aunque $\\tfrac{1}{n} \\to 0$.'),
      xpHaz('dibujo', 'Suma términos de la armónica $1 + \\tfrac{1}{2} + \\tfrac{1}{3} + \\cdots$ hasta que la pila pase **por primera vez** de 2.', {
        dib: (v, K) => {
          let h = INTK.ejes(K, P4b, { dx: 1, dy: 1, etx: 'n', ety: '' });
          for (let k = 1; k <= 10; k++) h += K.r(P4b.X(k) - 7, P4b.Y(1 / k), 14, P4b.Y(0) - P4b.Y(1 / k), k <= v.n ? 'fa' : 'fn', 0);
          const Y = y => P4b.Y(y), s = H(v.n);
          h += K.r(268, Y(Math.min(s, 3.2)), 36, Y(0) - Y(Math.min(s, 3.2)), 'fa', 0) + K.l(260, Y(2), 312, Y(2), 'lo gr d') + K.t(312, Y(2) - 5, 'meta 2', 's to', 'end');
          return h + K.t(286, 222, `${v.n} términos`, 's tm') + K.t(8, 18, 'barras: 1/n · columna: la pila', 's tm', 'start');
        },
        v: { n: 1 }, metas: { n: 4 }, alto: 232,
        manijas: [{ k: 'n', min: 1, max: 10, paso: 1, et: 'términos sumados' }],
        lee: v => `$S_{${v.n}} \\approx ${Math.round(H(v.n) * 100) / 100}$`,
        dice: v => (v.n === 4 ? 'Eso: 1 + 1/2 + 1/3 + 1/4 ≈ 2.08; con tres términos era 1.83.' : v.n < 4 ? 'Todavía no llega a 2: agrega términos.' : 'Ya pasó de 2, pero antes ya había pasado: busca el primero.') },
        '$S_3 = 1 + \\tfrac{1}{2} + \\tfrac{1}{3} \\approx 1.83$ y $S_4 \\approx 2.08$: pasa de 2 con 4 términos. Para pasar de 3 ya hacen falta 11.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un pueblo recibe 40 millones. Cada quien gasta en el pueblo el 75 % de lo que recibe. Arrastra la barra hasta el **total** que circula.', {
        dib: gasto, v: { T: 40 }, metas: { T: 160 }, alto: 240,
        manijas: [{ k: 'T', min: 0, max: 240, paso: 10, rot: () => 'T', en: v => [290, Q5.Y(v.T)], de: (x, y) => Q5.y(y) }],
        lee: v => `Tu total: $${v.T}$ millones`,
        dice: v => (v.T === 160 ? 'Eso: 40/(1 − 0.75) = 40/0.25 = 160 millones.' : v.T === 40 ? 'Eso es solo la primera ronda: el dinero sigue dando vueltas.' : 'Cada ronda es la anterior por 0.75: suma la geométrica 40 + 30 + 22.5 + ⋯.') },
        '$40 + 30 + 22.5 + \\cdots = \\tfrac{40}{1 - 0.75} = \\tfrac{40}{0.25} = 160$ millones: cuatro veces la inversión.')],
  ], 'Una serie vale el límite de sus sumas parciales: la geométrica, $\\tfrac{a}{1-r}$ si $|r| < 1$; la armónica, infinito.');
}
