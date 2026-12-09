// Cálculo Integral · explicación de int-35 «Razón y raíz» (spec 2026-12-07-curso-calculo-integral). Intuición primero: si cada
// término es el anterior por un número que se acerca a L < 1, la cola es más chica que una geométrica y la serie converge; con
// factoriales el cociente se cancela; con potencias n la raíz deshace la potencia; y con L = 1 ninguna de las dos decide. Los
// ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const fac = n => { let s = 1; for (let k = 2; k <= n; k++) s *= k; return s; };
  // Barras a₁ … aₙ escaladas en un plano.
  const barras = (K, P, vals, cls = 'fn') => vals.map((a, i) => { const n = i + 1, y = Math.min(P.y1, Math.max(0, a)); return K.r(P.X(n - 0.3), P.Y(y), P.X(n + 0.3) - P.X(n - 0.3), P.Y(0) - P.Y(y), cls, 0); }).join('');
  const linea = (K, P, y, cls) => K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), cls);

  // 1 · el cociente de vecinos: aₙ = n/2ⁿ
  const a1 = n => n / 2 ** n, B1 = INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: 0.56 }, { x: 34, y: 28, w: 280, h: 90 });
  const R1 = INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: 1.1 }, { x: 34, y: 140, w: 280, h: 86 });
  const vecinos = (v, K) => {
    let h = K.t(8, 16, 'aₙ = n / 2ⁿ', 's ta', 'start') + barras(K, B1, Array.from({ length: 8 }, (_, i) => a1(i + 1))) + K.l(34, B1.Y(0), 314, B1.Y(0), 'lm');
    h += K.f(v.g, INTK.curva(K, B1, x => 0.6 * 0.6 ** (x - 1), 'lo gr d', 1, 8.5) + K.t(314, B1.Y(0.18), 'cola < geométrica', 's to', 'end'));
    let pts = '';
    for (let n = 1; n <= 8; n++) pts += K.c(R1.X(n), R1.Y(a1(n + 1) / a1(n)), 4, 'fa');
    h += K.f(v.q, INTK.ejes(K, R1, { dx: 1, dy: 0.5, etx: 'n', ety: '' }) + K.t(36, R1.caja.y - 6, 'aₙ₊₁ / aₙ', 's tm', 'start') + pts);
    return h + K.f(v.L, linea(K, R1, 0.5, 'la d') + K.t(314, R1.Y(0.5) - 6, 'L = 1/2', 's ta', 'end'));
  };
  const a1b = n => (n + 1) / 4 ** n, P1b = INTK.plano({ x0: 0.4, x1: 6.6, y0: 0, y1: 2.1 }, { x: 34, y: 30, w: 250, h: 190 });

  // 2 · factoriales que se cancelan
  const caja = (K, x, y, s, cls) => K.r(x, y, 34, 30, cls, 4) + K.t(x + 17, y + 20, s, 's tm');
  const factorial = (v, K) => {
    let h = K.t(8, 18, '(n + 1)! con n = 5', 's ta', 'start');
    for (let k = 1; k <= 6; k++) h += caja(K, 20 + (k - 1) * 44, 36, `${k}`, k === 6 ? 'fa' : 'fn');
    h += K.t(8, 92, 'n! con n = 5', 's tm', 'start');
    for (let k = 1; k <= 5; k++) h += caja(K, 20 + (k - 1) * 44, 100, `${k}`, 'fn');
    h += K.f(v.tach, [1, 2, 3, 4, 5].map(k => K.l(20 + (k - 1) * 44, 66, 54 + (k - 1) * 44, 36, 'lf gr') + K.l(20 + (k - 1) * 44, 130, 54 + (k - 1) * 44, 100, 'lf gr')).join('')
      + K.t(332, 18, 'queda 6 = n + 1', 's to', 'end'));
    const B = INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: fac(8) / 3 ** 8 * 1.1 }, { x: 34, y: 150, w: 280, h: 76 });
    h += K.f(v.bar, barras(K, B, Array.from({ length: 8 }, (_, i) => fac(i + 1) / 3 ** (i + 1)), 'fa') + K.l(34, B.Y(0), 314, B.Y(0), 'lm') + K.t(36, 146, 'aₙ = n!/3ⁿ', 's ta', 'start'));
    return h + K.f(v.q, K.t(332, 146, 'aₙ₊₁/aₙ = (n + 1)/3', 's to', 'end'));
  };

  // 3 · la raíz deshace la potencia: aₙ = (n/(2n+1))ⁿ
  const b3 = n => n / (2 * n + 1), P3 = INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: 0.62 }, { x: 34, y: 34, w: 280, h: 186 });
  const raiz = (v, K) => {
    let h = INTK.ejes(K, P3, { dx: 1, dy: 0.1, etx: 'n', ety: '' }) + K.t(8, 18, 'aₙ = (n / (2n + 1))ⁿ', 's ta', 'start')
      + barras(K, P3, Array.from({ length: 8 }, (_, i) => b3(i + 1) ** (i + 1)));
    let pts = '';
    for (let n = 1; n <= 8; n++) pts += K.c(P3.X(n), P3.Y(b3(n)), 4, 'fo');
    h += K.f(v.pts, pts + K.t(314, P3.Y(b3(8)) - 10, 'ⁿ√aₙ', 's to', 'end'));
    h += K.f(v.L, linea(K, P3, 0.5, 'lo d') + K.t(48, P3.Y(0.5) - 6, '1/2', 's to', 'start'));
    return h + K.f(v.g, INTK.curva(K, P3, x => 0.5 ** x, 'la gr', 1, 8.5) + K.t(314, 36, 'se pega a (1/2)ⁿ', 's ta', 'end'));
  };
  const P3b = INTK.plano({ x0: 0.4, x1: 6.6, y0: 0, y1: 4.2 }, { x: 34, y: 30, w: 250, h: 190 });

  // 4 · L = 1: Σ 1/n y Σ 1/n²
  const P4 = INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: 1.08 }, { x: 34, y: 30, w: 280, h: 120 });
  const empate = (v, K) => {
    let h = K.t(8, 18, 'Σ 1/n diverge', 's ta', 'start') + K.t(150, 18, 'Σ 1/n² converge', 's tg', 'start') + K.l(34, P4.Y(0), 314, P4.Y(0), 'lm');
    for (let n = 1; n <= 8; n++) h += K.r(P4.X(n - 0.34), P4.Y(1 / n), P4.X(0.3) - P4.X(0), P4.Y(0) - P4.Y(1 / n), 'fa', 0) + K.r(P4.X(n + 0.04), P4.Y(1 / n ** 2), P4.X(0.3) - P4.X(0), P4.Y(0) - P4.Y(1 / n ** 2), 'fg', 0);
    let pts = '';
    for (let n = 1; n <= 8; n++) pts += K.c(P4.X(n), P4.Y(n / (n + 1)), 3.5, 'fa') + K.c(P4.X(n), P4.Y((n / (n + 1)) ** 2), 3.5, 'fg');
    h += K.f(v.q, pts + K.t(314, P4.Y(0.2), 'puntos: aₙ₊₁/aₙ', 's tm', 'end'));
    h += K.f(v.L, linea(K, P4, 1, 'lf gr d') + K.t(314, P4.Y(1) - 6, 'L = 1 en las dos', 's tf', 'end'));
    const fila = (y, a, b) => K.t(20, y, a, 's ta', 'start') + K.t(332, y, b, 's to', 'end');
    return h + K.f(v.tabla, fila(178, 'factoriales o cⁿ', 'razón') + fila(200, 'todo elevado a la n', 'raíz') + fila(222, 'cociente de polinomios', 'p-serie o comparación'));
  };
  const P4b = INTK.plano({ x0: 0.4, x1: 6.6, y0: 0, y1: 3.2 }, { x: 34, y: 30, w: 250, h: 190 });

  // Problema: las amplitudes de un amortiguador, Aₙ = n²·cⁿ
  const P5 = INTK.plano({ x0: 0.4, x1: 10.6, y0: 0, y1: 1.1 }, { x: 34, y: 40, w: 280, h: 170 });
  const amort = (v, K) => {
    const vals = Array.from({ length: 10 }, (_, i) => (i + 1) ** 2 * v.c ** (i + 1)), hi = Math.max(...vals);
    return K.t(8, 16, 'amplitudes Aₙ = n² · cⁿ', 's ta', 'start') + K.t(8, 32, `c = ${nm(v.c, 1)} (barras a escala de la mayor)`, 's tm', 'start')
      + barras(K, P5, vals.map(a => a / hi), 'fa') + K.l(34, P5.Y(0), 314, P5.Y(0), 'lm');
  };
  // Una práctica con la línea L sobre las barras de los términos.
  const conL = (P, vals, et) => (v, K) => INTK.ejes(K, P, { dx: 1, dy: P.y1 > 3 ? 1 : 0.5, etx: 'n', ety: '' }) + K.t(8, 16, et, 's ta', 'start')
    + barras(K, P, vals.map(a => Math.min(a, P.y1))) + linea(K, P, 1, 'lf d') + linea(K, P, v.L, 'la gr') + K.t(332, 16, `tu L = ${nm(v.L)}`, 's ta', 'end');

  xpLec('int-35', [
    ['El cociente de vecinos',
      xpMira('dibujo', 'Para saber si una serie converge, se compara **cada término con el anterior**.', { dib: vecinos, v: { q: 0, L: 0, g: 0 }, alto: 240 }, [
        ['Los términos n/2ⁿ bajan. ¿Bajan lo bastante rápido para que la suma no crezca sin fin?', {}],
        ['Mira cada término frente al anterior: el cociente aₙ₊₁/aₙ dice por cuánto se multiplica.', { q: 1 }],
        ['Aquí el cociente es (n + 1)/(2n). Al crecer n, se acerca a 1/2.', { L: 1 }, '$\\tfrac{a_{n+1}}{a_n} = \\tfrac{n+1}{2n} \\to \\tfrac{1}{2}$'],
        ['Desde cierto n, cada término es menos de 0.6 veces el anterior: la cola queda bajo una geométrica.', { g: 1 }],
        ['Una geométrica de razón menor que 1 suma algo finito; la cola, que es más chica, también.', {}],
        ['Esa es la prueba de la razón: con L < 1 converge y con L > 1 los términos crecen y diverge.', {}, '$L = \\lim \\left|\\tfrac{a_{n+1}}{a_n}\\right|$'],
      ], 'Prueba de la razón: $L = \\lim \\left|\\tfrac{a_{n+1}}{a_n}\\right|$; con $L < 1$ converge y con $L > 1$ diverge.'),
      xpHaz('dibujo', 'Para $\\sum \\tfrac{n+1}{4^n}$, arrastra **L** al límite del cociente $\\tfrac{a_{n+1}}{a_n}$.', {
        dib: conL(P1b, Array.from({ length: 6 }, (_, i) => a1b(i + 1)), 'aₙ = (n + 1)/4ⁿ'),
        v: { L: 2 }, metas: { L: 0.25 }, alto: 246,
        manijas: [{ k: 'L', min: 0, max: 2, paso: 0.25, rot: () => 'L', en: v => [300, P1b.Y(v.L)], de: (x, y) => P1b.y(y) }],
        lee: v => `Tu valor: $L = ${v.L}$`,
        dice: v => (v.L === 0.25 ? 'Eso: (n + 2)/(n + 1) tiende a 1 y queda 1/4. Converge.' : 'Cancela las potencias de 4 y haz crecer n en lo que queda.') },
        '$\\tfrac{a_{n+1}}{a_n} = \\tfrac{n+2}{n+1}\\cdot\\tfrac{1}{4} \\to \\tfrac{1}{4}$: $L < 1$ y la serie converge.')],
    ['Factoriales que se cancelan',
      xpMira('dibujo', 'Con **factoriales**, el cociente se simplifica casi entero.', { dib: factorial, v: { tach: 0, bar: 0, q: 0 }, alto: 236 }, [
        ['(n + 1)! es n! con un factor más al final: 1 · 2 ··· n · (n + 1).', {}],
        ['Al dividir (n + 1)! entre n!, todo se cancela menos el último factor: queda n + 1, no 1.', { tach: 1 }, '$\\tfrac{(n+1)!}{n!} = n + 1$'],
        ['Para aₙ = n!/3ⁿ el cociente queda (n + 1)/3, que crece sin fin.', { q: 1 }, '$\\tfrac{a_{n+1}}{a_n} = \\tfrac{(n+1)!}{n!}\\cdot\\tfrac{3^n}{3^{n+1}} = \\tfrac{n+1}{3}$'],
        ['L = ∞ > 1: desde a₄ cada término es mayor que el anterior, y la serie diverge.', { bar: 1 }],
        ['Con factoriales casi siempre conviene la razón: se cancelan y queda algo sencillo.', {}],
      ], 'Con factoriales se usa la razón: $\\tfrac{(n+1)!}{n!} = n + 1$.'),
      xpHaz('dibujo', 'Los términos de $\\sum \\tfrac{n!}{10^n}$ bajan y luego crecen. Arrastra **n** al primer valor con $a_{n+1} > a_n$.', {
        dib: (v, K) => {
          const P = INTK.plano({ x0: 0, x1: 16, y0: 0, y1: 1.7 }, { x: 34, y: 40, w: 280, h: 150 }), r = (v.n + 1) / 10;
          let h = INTK.ejes(K, P, { dx: 2, dy: 0.5, etx: 'n', ety: '' }) + linea(K, P, 1, 'lf d') + K.t(8, 16, 'cociente aₙ₊₁/aₙ = (n + 1)/10', 's ta', 'start');
          for (let n = 1; n <= 15; n++) h += K.c(P.X(n), P.Y((n + 1) / 10), 3, n === v.n ? 'fo' : 'fn');
          return h + K.t(332, 34, `con n = ${v.n}: ${nm(r)} ${r > 1 ? '> 1' : r < 1 ? '< 1' : '= 1'}`, 's to', 'end');
        },
        v: { n: 1 }, metas: { n: 10 }, alto: 220,
        manijas: [{ k: 'n', min: 1, max: 15, paso: 1, et: 'n' }],
        lee: v => `$\\tfrac{a_{${v.n + 1}}}{a_{${v.n}}} = \\tfrac{${v.n + 1}}{10}$`,
        dice: v => (v.n === 10 ? 'Eso: 11/10 > 1. Desde ahí crecen y la serie diverge.' : v.n === 9 ? 'Con n = 9 el cociente es 10/10 = 1: a₁₀ es igual a a₉, no mayor.' : 'Busca el primer n con (n + 1)/10 mayor que 1.') },
        '$\\tfrac{a_{n+1}}{a_n} = \\tfrac{n+1}{10} > 1$ desde $n = 10$. El cociente tiende a $\\infty$: la serie diverge.')],
    ['La raíz para potencias n',
      xpMira('dibujo', 'Si **todo el término** está elevado a la $n$, conviene sacar la raíz $n$-ésima.', { dib: raiz, v: { pts: 0, L: 0, g: 0 }, alto: 240 }, [
        ['Aquí todo el término está elevado a la n. El cociente se enreda; la raíz n-ésima no.', {}],
        ['ⁿ√aₙ deshace la potencia: para aₙ = (n/(2n + 1))ⁿ queda la base n/(2n + 1).', { pts: 1 }, '$\\sqrt[n]{a_n} = \\tfrac{n}{2n+1}$'],
        ['Al crecer n, esa base se acerca a 1/2.', { L: 1 }, '$\\tfrac{n}{2n+1} \\to \\tfrac{1}{2}$'],
        ['Entonces aₙ se parece a (1/2)ⁿ: los términos se pegan a una geométrica de razón 1/2.', { g: 1 }],
        ['La regla es la misma de la razón: L < 1 converge, L > 1 diverge y L = 1 no decide.', {}, '$L = \\lim \\sqrt[n]{|a_n|}$'],
      ], 'Prueba de la raíz: $L = \\lim \\sqrt[n]{|a_n|}$, con la misma regla que la razón.'),
      xpHaz('dibujo', 'Para $\\sum \\left(\\tfrac{3n}{n+4}\\right)^n$, arrastra **L** al límite de $\\sqrt[n]{a_n}$.', {
        dib: conL(P3b, Array.from({ length: 6 }, (_, i) => 3 * (i + 1) / (i + 5)), 'raíces ⁿ√aₙ = 3n/(n + 4)'),
        v: { L: 0 }, metas: { L: 3 }, alto: 246,
        manijas: [{ k: 'L', min: 0, max: 4, paso: 0.5, rot: () => 'L', en: v => [300, P3b.Y(v.L)], de: (x, y) => P3b.y(y) }],
        lee: v => `Tu valor: $L = ${v.L}$`,
        dice: v => (v.L === 3 ? 'Eso: 3n/(n + 4) tiende a 3 > 1. Los términos crecen y la serie diverge.' : 'Divide arriba y abajo entre n y haz crecer n.') },
        '$\\sqrt[n]{a_n} = \\tfrac{3n}{n+4} \\to 3$: $L > 1$ y la serie diverge.')],
    ['Cuando L = 1, y cuál escoger',
      xpMira('dibujo', 'Hay series en las que la razón y la raíz **no dicen nada**.', { dib: empate, v: { q: 0, L: 0, tabla: 0 }, alto: 236 }, [
        ['Σ 1/n diverge y Σ 1/n² converge. Mira qué dice la razón de cada una.', {}],
        ['Los cocientes n/(n + 1) y (n/(n + 1))² suben los dos hacia 1.', { q: 1 }],
        ['Las dos dan L = 1, y solo una converge: con L = 1 la prueba no decide.', { L: 1 }],
        ['Pasa con todo cociente de polinomios: ahí se usan la p-serie o la comparación.', {}],
        ['Para escoger, mira la forma del término: factoriales, potencias n o polinomios.', { tabla: 1 }],
      ], 'Con $L = 1$ ni la razón ni la raíz deciden: se usa otra prueba.'),
      xpHaz('dibujo', 'Para $\\sum \\tfrac{2n+1}{n^3}$, arrastra **L** a lo que da la prueba de la razón.', {
        dib: conL(P4b, Array.from({ length: 6 }, (_, i) => { const n = i + 1, a = m => (2 * m + 1) / m ** 3; return a(n + 1) / a(n); }), 'cocientes aₙ₊₁/aₙ'),
        v: { L: 0 }, metas: { L: 1 }, alto: 246,
        manijas: [{ k: 'L', min: 0, max: 3, paso: 0.25, rot: () => 'L', en: v => [300, P4b.Y(v.L)], de: (x, y) => P4b.y(y) }],
        lee: v => `Tu valor: $L = ${v.L}$`,
        dice: v => (v.L === 1 ? 'Eso: L = 1 y la razón no decide. Comparando con 3/n² se ve que converge.' : 'Es un cociente de polinomios: haz crecer n en el cociente.') },
        '$\\tfrac{a_{n+1}}{a_n} \\to 1$: no decide. Como $\\tfrac{2n+1}{n^3} \\le \\tfrac{3}{n^2}$, converge por comparación.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un amortiguador oscila y en la oscilación $n$ su amplitud es $A_n = n^2 c^n$ cm. Arrastra **c** al mayor valor con el que la razón asegura que $\\sum A_n$ es finita.', {
        dib: amort, v: { c: 1.5 }, metas: { c: 0.9 }, alto: 236,
        manijas: [{ k: 'c', min: 0.1, max: 1.5, paso: 0.1, et: 'c' }],
        lee: v => `$\\tfrac{A_{n+1}}{A_n} = \\left(\\tfrac{n+1}{n}\\right)^2 \\cdot ${v.c} \\to ${v.c}$`,
        dice: v => (v.c === 0.9 ? 'Eso: L = 0.9 < 1 y la suma de amplitudes es finita.' : v.c === 1 ? 'Con c = 1 la razón da 1: no decide (y las amplitudes no se apagan).' : v.c > 1 ? 'Con ese c, L > 1: las amplitudes crecen.' : 'Con ese c converge, pero hay uno mayor que también sirve.') },
        '$\\tfrac{A_{n+1}}{A_n} = \\left(\\tfrac{n+1}{n}\\right)^2 c \\to c$: converge si $c < 1$. El mayor de la regla es $c = 0.9$.')],
  ], 'Razón con factoriales y potencias $c^n$, raíz con potencias $n$; $L < 1$ converge, $L > 1$ diverge y $L = 1$ no decide.');
}
