// Cálculo Integral · explicación de int-33 «Pruebas de comparación» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// una pila de términos positivos que va debajo de otra con techo también tiene techo; encima de una que crece sin fin, crece sin
// fin; en los otros sentidos no se sabe nada. Cuando la desigualdad no sale, se divide: si aₙ/bₙ se estabiliza en un número
// positivo, las dos series hacen lo mismo; con 0 o ∞ solo sirve un sentido. Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  // Altura de una pila con los primeros k términos (k puede ir a medias, para animar).
  const pila = (t, k) => { let s = 0, n = 1; for (; n <= Math.floor(k); n++) s += t(n); return s + (k - Math.floor(k)) * t(n); };

  // 1 · debajo de una que converge: aₙ = 1/(2ⁿ + 3) y bₙ = 1/2ⁿ
  const a1 = n => 1 / (2 ** n + 3), b1 = n => 1 / 2 ** n;
  const P1 = INTK.plano({ x0: 0.4, x1: 7.6, y0: 0, y1: 0.56 }, { x: 34, y: 44, w: 180, h: 166 });
  const COL = { x: 262, y: 44, w: 44, h: 166 }, Q1 = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: 1.2 }, COL);
  const barras = (K, P, a, b, n, vb) => {
    let h = '';
    for (let k = 1; k <= n; k++) {
      h += K.f(vb, K.r(P.X(k) - 8, P.Y(b(k)), 16, P.Y(0) - P.Y(b(k)), 'fn', 0) + K.l(P.X(k) - 8, P.Y(b(k)), P.X(k) + 8, P.Y(b(k)), 'lg gr'));
      h += K.r(P.X(k) - 5, P.Y(a(k)), 10, P.Y(0) - P.Y(a(k)), 'fa', 0);
    }
    return h;
  };
  const debajo = (v, K) => {
    let h = INTK.ejes(K, P1, { dx: 1, dy: 0.25, etx: 'n', ety: '' }) + barras(K, P1, a1, b1, 7, v.b)
      + K.t(8, 18, 'aₙ = 1/(2ⁿ + 3)', 's ta', 'start') + K.f(v.b, K.t(8, 34, 'bₙ = 1/2ⁿ', 's tg', 'start'));
    h += K.r(COL.x, COL.y, COL.w, COL.h, 'fn', 2) + K.t(COL.x + COL.w / 2, COL.y + COL.h + 16, 'sumas', 's tm');
    if (v.k > 0) {
      const hb = pila(b1, v.k), ha = pila(a1, v.k);
      h += K.f(v.b, K.r(COL.x + 3, Q1.Y(hb), 18, Q1.Y(0) - Q1.Y(hb), 'fg', 0)) + K.r(COL.x + 23, Q1.Y(ha), 18, Q1.Y(0) - Q1.Y(ha), 'fa', 0);
    }
    h += K.f(v.te, K.l(COL.x - 8, Q1.Y(1), COL.x + COL.w + 8, Q1.Y(1), 'lo gr') + K.t(COL.x + COL.w / 2, Q1.Y(1) - 6, 'techo 1', 's to'));
    return h + K.f(v.lab, K.t(332, 18, 'Σ aₙ ≈ 0.55', 's ta', 'end'));
  };
  // Tu turno: aₙ = 4/(3ⁿ + n) bajo bₙ = 4/3ⁿ; el techo se arrastra.
  const a1b = n => 4 / (3 ** n + n), b1b = n => 4 / 3 ** n;
  const P1b = INTK.plano({ x0: 0.4, x1: 7.6, y0: 0, y1: 1.5 }, { x: 34, y: 44, w: 180, h: 166 });
  const Q1b = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: 4 }, COL);

  // 2 · el sentido que sirve
  const P2 = INTK.plano({ x0: 0, x1: 12.5, y0: 0, y1: 1.1 }, { x: 34, y: 44, w: 270, h: 146 });
  const puntos = (K, P, t, cls, n0 = 1, n1 = 12) => { let h = ''; for (let n = n0; n <= n1; n++) h += K.c(P.X(n), P.Y(Math.min(t(n), P.y1)), 2.8, cls); return h; };
  const sentido = (v, K) => {
    let h = INTK.ejes(K, P2, { dx: 2, dy: 0.5, etx: 'n', ety: '' }) + INTK.curva(K, P2, x => 1 / x, 'lg gr', 0.92, 12.5) + K.t(P2.X(3) + 8, P2.Y(1 / 3) - 4, '1/n', 's tg', 'start');
    h += K.f(v.s1, puntos(K, P2, n => 1 / Math.sqrt(n), 'fa') + K.t(P2.X(7), P2.Y(1 / Math.sqrt(7)) - 10, '1/√n', 's ta'));
    h += K.f(v.p1, K.t(332, 18, 'encima de la armónica: diverge', 's to', 'end'));
    h += K.f(v.s2, puntos(K, P2, n => 1 / (n + 2), 'fo') + K.t(P2.X(9), P2.Y(1 / 11) - 12, '1/(n + 2)', 's to'));
    h += K.f(v.s3, puntos(K, P2, n => 1 / (n * n), 'ff', 2) + K.t(P2.X(5), P2.Y(0) - 8, '1/n²', 's tf') + K.t(332, 34, 'debajo de 1/n hay de todo', 's tf', 'end'));
    return h + K.f(v.t, K.t(8, 216, '≤ una que converge: converge', 's to', 'start') + K.t(184, 216, '≥ una que diverge: diverge', 's to', 'start')
      + K.t(8, 234, '≤ una que diverge: nada', 's tf', 'start') + K.t(184, 234, '≥ una que converge: nada', 's tf', 'start'));
  };
  // Tu turno: aₙ = 1/(n + √n) y tres comparaciones ciertas; solo una concluye.
  const a2b = n => 1 / (n + Math.sqrt(n));
  const CAND = [[x => 1 / x, 'aₙ ≤ 1/n (debajo de la armónica)'], [x => 1 / (2 * x), 'aₙ ≥ 1/(2n), porque n + √n ≤ 2n'], [x => 1 / Math.sqrt(x), 'aₙ ≤ 1/√n (debajo de otra que diverge)']];
  const P2b = INTK.plano({ x0: 0, x1: 12.5, y0: 0, y1: 1.1 }, { x: 34, y: 44, w: 270, h: 120 });

  // 3 · comparar en el límite: aₙ = (n² + 10)/(n⁴ + 1) frente a 1/n²
  const a3 = n => (n * n + 10) / (n ** 4 + 1), r3 = n => a3(n) * n * n;
  const PA3 = INTK.plano({ x0: 0.5, x1: 10.5, y0: 0, y1: 1.2 }, { x: 40, y: 36, w: 260, h: 80 });
  const PR3 = INTK.plano({ x0: 0, x1: 30.5, y0: 0, y1: 6 }, { x: 40, y: 146, w: 260, h: 70 });
  const limite = (v, K) => {
    let h = INTK.ejes(K, PA3, { dx: 2, dy: 0.5, etx: 'n', ety: '' }) + INTK.curva(K, PA3, x => 1 / (x * x), 'lg gr', 0.92, 10.5)
      + puntos(K, PA3, a3, 'fa', 1, 10) + K.t(8, 18, 'aₙ = (n² + 10)/(n⁴ + 1)', 's ta', 'start') + K.t(PA3.X(4) + 6, PA3.Y(1 / 16) - 10, '1/n²', 's tg', 'start');
    if (v.r > 0.01) {
      h += INTK.ejes(K, PR3, { dx: 10, dy: 2, etx: 'n', ety: 'aₙ/bₙ' });
      for (let n = 1; n <= Math.floor(v.r); n++) h += K.c(PR3.X(n), PR3.Y(r3(n)), 2.6, 'fo');
    }
    h += K.f(v.lin, K.l(PR3.X(0), PR3.Y(1), PR3.X(30.5), PR3.Y(1), 'lo d')) + K.f(v.L, K.t(PR3.X(30.5), PR3.Y(1) - 6, 'L = 1', 's to', 'end'));
    return h + K.f(v.dom, K.t(332, 18, 'manda n²/n⁴ = 1/n²', 's to', 'end'));
  };
  // Tu turno: aₙ = (2n² + 1)/(n³ + 4) y bₙ = 1/nᵖ; el cociente se dibuja en vivo.
  const a3b = n => (2 * n * n + 1) / (n ** 3 + 4);
  const PR3b = INTK.plano({ x0: 0, x1: 30.5, y0: 0, y1: 4 }, { x: 44, y: 46, w: 250, h: 120 });

  // 4 · límite 0 o ∞
  const PZ = INTK.plano({ x0: 0.5, x1: 20.5, y0: 0, y1: 1.1 }, { x: 40, y: 40, w: 200, h: 64 });
  const PI = INTK.plano({ x0: 0.5, x1: 20.5, y0: 0, y1: 5 }, { x: 40, y: 146, w: 200, h: 62 });
  const cero = (v, K) => {
    let h = INTK.ejes(K, PZ, { dx: 5, dy: 0.5, etx: 'n', ety: '' }) + INTK.ejes(K, PI, { dx: 5, dy: 2, etx: 'n', ety: '' });
    h += K.f(v.z, puntos(K, PZ, n => 1 / n, 'fa', 1, 20) + K.t(40, 28, '1/(n·2ⁿ) ÷ 1/2ⁿ = 1/n → 0', 's ta', 'start'));
    h += K.f(v.zt, K.t(332, 56, 'Σ 1/2ⁿ', 's tm', 'end') + K.t(332, 74, 'converge', 's tm', 'end') + K.t(332, 96, '⇒ converge', 's to', 'end'));
    h += K.f(v.i, puntos(K, PI, n => Math.sqrt(n), 'fg', 1, 20) + K.t(40, 134, '1/√n ÷ 1/n = √n → ∞', 's tg', 'start'));
    h += K.f(v.it, K.t(332, 162, 'Σ 1/n', 's tm', 'end') + K.t(332, 180, 'diverge', 's tm', 'end') + K.t(332, 202, '⇒ diverge', 's to', 'end'));
    return h + K.f(v.nada, K.t(170, 236, '0 con Σbₙ que diverge, o ∞ con Σbₙ que converge: nada', 's tf'));
  };
  // Tu turno: aₙ = ln n / n² y bₙ = 1/n³: el cociente n·ln n → ∞ y Σ bₙ converge.
  const PR4b = INTK.plano({ x0: 1.5, x1: 12.5, y0: 0, y1: 30 }, { x: 44, y: 46, w: 250, h: 110 });
  const VERED = ['Σ aₙ converge', 'Σ aₙ diverge', 'no se concluye nada'];

  // Problema: la energía que llega a una antena
  const E5 = n => (n + 4) / (n ** 3 + 1);
  const P5 = INTK.plano({ x0: 0.5, x1: 10.5, y0: 0, y1: 2.7 }, { x: 40, y: 46, w: 260, h: 120 });

  xpLec('int-33', [
    ['Debajo de una que converge',
      xpMira('dibujo', 'Una serie que **no sabemos sumar** se puede acorralar con otra que sí.', { dib: debajo, v: { b: 0, k: 0, te: 0, lab: 0 }, alto: 236 }, [
        ['No sabemos sumar aₙ = 1/(2ⁿ + 3). Pero sus términos son positivos y se pueden dibujar.', {}],
        ['Al lado va bₙ = 1/2ⁿ: mismo numerador y denominador menor, así que cada bₙ es más alto.', { b: 1 }],
        ['Apilamos los términos: la pila de aₙ crece, pero cada piso es más bajo que el de bₙ.', { k: 4 }],
        ['La pila de bₙ es una geométrica: por más pisos que se pongan, nunca pasa de 1.', { k: 8, te: 1 }, '$\\sum_{n=1}^{\\infty} \\tfrac{1}{2^n} = 1$'],
        ['La pila de aₙ, más baja, tampoco pasa de 1: crece y tiene techo, así que se estabiliza.', { lab: 1 }, '$0 \\le a_n \\le b_n$ y $\\sum b_n$ converge $\\Rightarrow \\sum a_n$ converge'],
      ], 'Si $0 \\le a_n \\le b_n$ y $\\sum b_n$ converge, $\\sum a_n$ converge y su suma no pasa de $\\sum b_n$.'),
      xpHaz('dibujo', 'Cada término de $a_n = \\tfrac{4}{3^n + n}$ es menor que $\\tfrac{4}{3^n}$. Arrastra el **techo** a la cota de $\\sum a_n$ que da esa comparación.', {
        dib: (v, K) => {
          let h = INTK.ejes(K, P1b, { dx: 1, dy: 0.5, etx: 'n', ety: '' }) + barras(K, P1b, a1b, b1b, 7, 1)
            + K.t(8, 18, 'aₙ = 4/(3ⁿ + n)', 's ta', 'start') + K.t(8, 34, 'bₙ = 4/3ⁿ', 's tg', 'start');
          h += K.r(COL.x, COL.y, COL.w, COL.h, 'fn', 2);
          for (let k = 0; k <= 4; k++) h += K.t(COL.x - 4, Q1b.Y(k) + 4, String(k), 's tm', 'end');
          return h + K.l(COL.x - 8, Q1b.Y(v.c), COL.x + COL.w + 8, Q1b.Y(v.c), 'lo gr') + K.t(COL.x + COL.w / 2, COL.y + COL.h + 16, `techo ${nm(v.c, 1)}`, 's to');
        },
        v: { c: 0 }, metas: { c: 2 }, alto: 236,
        manijas: [{ k: 'c', min: 0, max: 4, paso: 0.5, en: v => [318, Q1b.Y(v.c)], de: (x, y) => Q1b.y(y) }],
        lee: v => `Techo en $${v.c}$`,
        dice: v => (v.c === 2 ? 'Eso: 4/3 + 4/9 + … = (4/3)/(1 − 1/3) = 2, y la pila de aₙ queda debajo.' : 'La cota es la suma entera de la geométrica de encima: 4/3 + 4/9 + 4/27 + …') },
        '$\\sum_{n=1}^{\\infty} \\tfrac{4}{3^n} = \\tfrac{4/3}{1 - 1/3} = 2$: $\\sum a_n$ converge y es menor que 2.')],
    ['El sentido que sirve',
      xpMira('dibujo', 'Comparar sirve en **dos** sentidos; en los otros dos no dice nada.', { dib: sentido, v: { s1: 0, p1: 0, s2: 0, s3: 0, t: 0 }, alto: 244 }, [
        ['Ahora aₙ = 1/√n. Sus puntos van encima de la curva 1/n, la de la armónica, que diverge.', { s1: 1 }],
        ['Encima de una pila sin techo, la pila de aₙ tampoco tiene techo: la serie diverge.', { p1: 1 }, '$a_n \\ge b_n$ y $\\sum b_n$ diverge $\\Rightarrow \\sum a_n$ diverge'],
        ['Ahora 1/(n + 2): va debajo de 1/n. ¿Eso dice que diverge?', { s1: 0, p1: 0, s2: 1 }],
        ['No: 1/n² también va debajo de 1/n y su serie converge. Debajo de una que diverge cabe de todo.', { s3: 1 }],
        ['Lo mismo encima de una que converge. Solo dos sentidos concluyen algo.', { s2: 0, s3: 0, t: 1 }],
      ], 'Debajo de una que converge, converge; encima de una que diverge, diverge. Los otros dos sentidos no dicen nada.'),
      xpHaz('dibujo', 'Para $a_n = \\tfrac{1}{n + \\sqrt n}$ las tres comparaciones son ciertas. Mueve la regla a la única que **concluye** algo.', {
        dib: (v, K) => {
          const [g, et] = CAND[v.k];
          return INTK.ejes(K, P2b, { dx: 2, dy: 0.5, etx: 'n', ety: '' }) + INTK.curva(K, P2b, g, 'lg gr', 0.92, 12.5) + puntos(K, P2b, a2b, 'fa')
            + K.t(8, 18, 'aₙ = 1/(n + √n)', 's ta', 'start') + K.t(8, 34, et, 's tg', 'start');
        },
        v: { k: 0 }, metas: { k: 1 }, alto: 236,
        manijas: [{ k: 'k', min: 0, max: 2, paso: 1, et: 'comparación' }],
        lee: v => `Comparación ${v.k + 1}`,
        dice: v => (v.k === 1 ? 'Eso: aₙ va encima de 1/(2n), cuya serie diverge, así que Σ aₙ diverge.' : 'Es cierta, pero va debajo de una serie que diverge: no concluye nada.') },
        'Como $n + \\sqrt n \\le 2n$, $a_n \\ge \\tfrac{1}{2n}$, y $\\sum \\tfrac{1}{2n}$ diverge: $\\sum a_n$ diverge.')],
    ['Comparar en el límite',
      xpMira('dibujo', 'Cuando la desigualdad no sale, se **divide** en vez de comparar.', { dib: limite, v: { r: 0, lin: 0, L: 0, dom: 0 }, alto: 240 }, [
        ['aₙ = (n² + 10)/(n⁴ + 1) se parece a 1/n², pero siempre queda un poco encima: así no concluye.', {}],
        ['Otra idea: dividir. El cociente aₙ/bₙ dice cuántas veces cabe bₙ en aₙ.', { r: 3 }],
        ['Al crecer n el cociente baja hacia 1: para n grande, aₙ y 1/n² casi coinciden.', { r: 30, lin: 1 }],
        ['Si el cociente va a un número L positivo y finito, aₙ ≈ L·bₙ: las dos series hacen lo mismo.', { L: 1 }, '$\\lim \\tfrac{a_n}{b_n} = L,\\ 0 < L < \\infty$'],
        ['Para escoger bₙ se deja lo que manda: n² arriba y n⁴ abajo dan 1/n². Converge.', { dom: 1 }, '$a_n \\approx \\tfrac{n^2}{n^4} = \\tfrac{1}{n^2}$'],
      ], 'Si $\\tfrac{a_n}{b_n} \\to L$ con $0 < L < \\infty$, las dos series hacen lo mismo; $b_n$ sale de lo que manda.'),
      xpHaz('dibujo', 'Para $a_n = \\tfrac{2n^2 + 1}{n^3 + 4}$, mueve $p$ hasta que el cociente con $\\tfrac{1}{n^p}$ se **estabilice** en un número positivo.', {
        dib: (v, K) => {
          let h = INTK.ejes(K, PR3b, { dx: 10, dy: 1, etx: 'n', ety: 'aₙ·nᵖ' }) + K.t(8, 18, 'aₙ = (2n² + 1)/(n³ + 4)', 's ta', 'start') + K.t(8, 34, `bₙ = 1/nᵖ con p = ${nm(v.p, 1)}`, 's tg', 'start');
          for (let n = 1; n <= 30; n++) { const r = a3b(n) * n ** v.p; h += K.c(PR3b.X(n), PR3b.Y(Math.min(r, 4)), 2.6, r > 4 ? 'ff' : 'fa'); }
          return h;
        },
        v: { p: 0 }, metas: { p: 1 }, alto: 240,
        manijas: [{ k: 'p', min: 0, max: 3, paso: 0.5, et: 'exponente p' }],
        lee: v => `$p = ${v.p}$`,
        dice: v => (v.p === 1 ? 'Eso: el cociente tiende a 2 y Σ 1/n diverge, así que la serie diverge.' : v.p < 1 ? 'El cociente se va a 0: bₙ todavía es grande. Sube p.' : 'El cociente crece sin fin: bₙ ya es muy chica. Baja p.') },
        '$a_n \\approx \\tfrac{2}{n}$: con $p = 1$ el cociente tiende a 2 y $\\sum \\tfrac1n$ diverge, así que $\\sum a_n$ diverge.')],
    ['Si el límite es 0 o ∞',
      xpMira('dibujo', 'Con cociente 0 o ∞ todavía se concluye, pero en **un solo** sentido.', { dib: cero, v: { z: 0, zt: 0, i: 0, it: 0, nada: 0 }, alto: 244 }, [
        ['Si aₙ/bₙ va a 0, aₙ termina siendo mucho más chica que bₙ.', { z: 1 }],
        ['Eso sirve si Σ bₙ converge: más chica que una que converge, converge.', { zt: 1 }, '$\\tfrac{a_n}{b_n} \\to 0$ y $\\sum b_n$ converge $\\Rightarrow \\sum a_n$ converge'],
        ['Si aₙ/bₙ va a ∞, aₙ termina siendo mucho más grande que bₙ.', { i: 1 }],
        ['Eso sirve si Σ bₙ diverge: más grande que una que diverge, diverge.', { it: 1 }, '$\\tfrac{a_n}{b_n} \\to \\infty$ y $\\sum b_n$ diverge $\\Rightarrow \\sum a_n$ diverge'],
        ['Al revés no se concluye: es el sentido inútil de antes, solo que en el límite.', { nada: 1 }],
      ], 'Con $L = 0$ solo sirve una $\\sum b_n$ que converge; con $L = \\infty$, una que diverge.'),
      xpHaz('dibujo', 'Para $a_n = \\tfrac{\\ln n}{n^2}$ y $b_n = \\tfrac{1}{n^3}$ el cociente $n \\ln n$ crece sin fin, y $\\sum b_n$ converge. Mueve la regla a lo que se concluye.', {
        dib: (v, K) => {
          let h = INTK.ejes(K, PR4b, { dx: 2, dy: 10, etx: 'n', ety: 'aₙ/bₙ' }) + K.t(8, 18, 'aₙ/bₙ = n·ln n → ∞', 's ta', 'start') + K.t(8, 34, 'Σ 1/n³ converge', 's tg', 'start');
          for (let n = 2; n <= 12; n++) h += K.c(PR4b.X(n), PR4b.Y(n * Math.log(n)), 2.8, 'fa');
          return h + K.t(332, 34, VERED[v.k], 's to', 'end');
        },
        v: { k: 0 }, metas: { k: 2 }, alto: 236,
        manijas: [{ k: 'k', min: 0, max: 2, paso: 1, et: 'qué se concluye' }],
        lee: v => VERED[v.k],
        dice: v => (v.k === 2 ? 'Eso: más grande que una que converge no dice nada. Con bₙ = 1/n^1.5 sí se decide.' : 'aₙ termina más grande que bₙ, y Σ bₙ converge: encima de una que converge cabe de todo.') },
        'Con $L = \\infty$ hace falta una $\\sum b_n$ que diverja; aquí converge, así que esta comparación no concluye nada.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una antena recibe en el paso $n$ una energía $E_n = \\tfrac{n + 4}{n^3 + 1}$ julios. Mueve $p$ a la serie $\\tfrac{1}{n^p}$ con la que se compara en el límite.', {
        dib: (v, K) => {
          let h = INTK.ejes(K, P5, { dx: 2, dy: 0.5, etx: 'n', ety: '' }) + INTK.curva(K, P5, x => 1 / x ** v.p, 'lg gr', 0.6, 10.5) + puntos(K, P5, E5, 'fa', 1, 10)
            + K.t(8, 18, 'Eₙ = (n + 4)/(n³ + 1)', 's ta', 'start') + K.t(8, 34, `bₙ = 1/nᵖ con p = ${nm(v.p, 1)}`, 's tg', 'start');
          return h;
        },
        v: { p: 0 }, metas: { p: 2 }, alto: 236,
        manijas: [{ k: 'p', min: 0, max: 4, paso: 0.5, et: 'exponente p' }],
        lee: v => `$p = ${v.p}$`,
        dice: v => (v.p === 2 ? 'Eso: Eₙ ≈ n/n³ = 1/n², el cociente va a 1 y Σ 1/n² converge: la energía total es finita.' : 'Con esa p el cociente Eₙ·nᵖ no va a un número positivo: deja el término que manda.') },
        'Mandan $n$ y $n^3$: $E_n \\approx \\tfrac{1}{n^2}$, $\\lim E_n n^2 = 1$ y $\\sum \\tfrac{1}{n^2}$ converge: la energía total es finita.')],
  ], 'Con términos positivos se compara con una serie conocida: directo en el sentido útil, o en el límite con lo que manda.');
}
