// Cálculo Integral · explicación de int-39 «Aproximar con polinomios» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// Tₙ copia de f la altura, la pendiente, la curvatura… en el centro y por eso se le pega cerca; lo que falta es el residuo, que la
// desigualdad de Taylor acota con la derivada n + 1; el grado que hace falta es el primero cuya cota baja de la tolerancia; y si la
// serie alterna, basta mirar el primer término omitido. Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const fa = n => (n <= 1 ? 1 : n * fa(n - 1));
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sb = n => String(n).split('').map(c => SUB[+c]).join('');
  // Polinomio de Maclaurin de grado n con coeficientes c(k).
  const poli = (c, n) => x => { let s = 0; for (let k = 0; k <= n; k++) s += c(k) * x ** k; return s; };
  const cExp = k => 1 / fa(k), cCos = k => (k % 2 ? 0 : ((k / 2) % 2 ? -1 : 1) / fa(k));

  // 1 · curvas que se pegan: eˣ y sus polinomios
  const P1 = INTK.plano({ x0: -2.2, x1: 2.4, y0: -1.2, y1: 9 }, { x: 34, y: 30, w: 280, h: 196 });
  const pegan = (v, K) => {
    const n = Math.max(0, Math.min(3, Math.round(v.n))), Q = poli(cExp, n);
    let h = INTK.ejes(K, P1, { dx: 1, dy: 2 }) + INTK.curva(K, P1, Math.exp, 'lg gr') + K.t(P1.X(2.05), P1.Y(8.6), 'y = eˣ', 's tg', 'end');
    h += K.f(v.t, INTK.curva(K, P1, Q) + K.t(8, 18, `T${sb(n)}(x)`, 's ta', 'start') + K.c(P1.X(0), P1.Y(1), 4, 'fo'));
    h += K.f(v.lejos, K.l(P1.X(2), P1.Y(Q(2)), P1.X(2), P1.Y(Math.exp(2)), 'lf gr') + K.t(P1.X(2) - 6, P1.Y(4.5), 'lejos: se despega', 's tf', 'end'));
    h += K.f(v.centro, K.c(P1.X(0), P1.Y(1), 9, 'lo gr') + K.t(P1.X(0) + 12, P1.Y(0) + 26, 'centro a = 0', 's to', 'start'));
    return h;
  };
  // práctica: cos x en [−2, 2] con una franja de ±0.1
  const P1b = INTK.plano({ x0: -2.4, x1: 2.4, y0: -1.6, y1: 1.7 }, { x: 34, y: 30, w: 280, h: 160 });
  const franja = (v, K) => INTK.ejes(K, P1b, { dx: 1, dy: 1 }) + INTK.area(K, P1b, x => Math.cos(x) + 0.1, -2, 2, 'fn', x => Math.cos(x) - 0.1)
    + INTK.curva(K, P1b, Math.cos, 'lg gr', -2, 2) + INTK.curva(K, P1b, poli(cCos, v.n), 'la gr', -2.4, 2.4)
    + K.t(8, 18, 'y = cos x y su franja', 's tg', 'start') + K.t(332, 18, `T${sb(v.n)}(x)`, 's ta', 'end');

  // 2 · el residuo y su cota: eˣ, T₂ y x = 0.5
  const P2 = INTK.plano({ x0: -0.15, x1: 0.75, y0: 0.8, y1: 2.2 }, { x: 34, y: 34, w: 130, h: 170 });
  const P2d = INTK.plano({ x0: -0.1, x1: 0.65, y0: 0, y1: 2.4 }, { x: 196, y: 34, w: 120, h: 170 });
  const T2 = poli(cExp, 2);
  const residuo = (v, K) => {
    let h = INTK.ejes(K, P2, { dx: 0.5, dy: 0.5 }) + INTK.curva(K, P2, Math.exp, 'lg gr') + INTK.curva(K, P2, T2, 'la gr')
      + K.t(8, 18, 'eˣ y T₂', 's ta', 'start');
    h += K.f(v.gap, K.l(P2.X(0.5), P2.Y(T2(0.5)), P2.X(0.5), P2.Y(Math.exp(0.5)), 'lo gr') + K.t(P2.X(0.5) + 6, P2.Y(1.45), 'R₂', 's to', 'start'));
    h += K.f(v.der, INTK.ejes(K, P2d, { dx: 0.5, dy: 1, etx: 't', ety: '' }) + INTK.area(K, P2d, Math.exp, 0, 0.5, 'fn') + INTK.curva(K, P2d, Math.exp, 'la gr', -0.1, 0.65)
      + K.t(196, 18, 'f‴(t) = eᵗ', 's ta', 'start'));
    h += K.f(v.M, K.l(P2d.X(-0.1), P2d.Y(2), P2d.X(0.65), P2d.Y(2), 'lo gr') + K.t(P2d.X(0.65), P2d.Y(2) - 6, 'M = 2', 's to', 'end'));
    h += K.f(v.cota, K.t(332, 230, '|R₂| ≤ 2 · 0.5³/3!', 's to', 'end'));
    return h;
  };
  // práctica: la potencia de la cota para T₃ de eˣ en x = 0.8 (M = 3)
  const real2 = Math.exp(0.8) - poli(cExp, 3)(0.8);
  const potencia = (v, K) => {
    const c = 3 * 0.8 ** v.k / fa(v.k), Y = y => 200 - Math.min(1, y / 0.1) * 160;
    return K.t(8, 18, 'T₃ de eˣ en x = 0.8, con M = 3', 's ta', 'start') + K.l(40, 200, 300, 200, 'lm')
      + K.r(80, Y(real2), 60, 200 - Y(real2), 'fg', 0) + K.t(110, 216, 'error real', 's tg')
      + K.r(200, Y(c), 60, 200 - Y(c), 'fa', 0) + K.t(230, 216, `3 · 0.8^k / k!`, 's ta')
      + K.t(230, Y(c) - 6, nm(c, 3), 's ta') + K.t(110, Y(real2) - 6, nm(real2, 3), 's tg');
  };

  // 3 · cuántos términos: las cotas de e^0.5 (M = 2) en escala de potencias de 10
  const C3 = { x: 50, y: 34, w: 264, h: 176 };
  const lg = (y, lo) => C3.y + C3.h - (Math.log10(y) - lo) / (0.5 - lo) * C3.h;
  const barras = (cota, nmax, lo, tol, marca) => (v, K) => {
    const n = Math.round(v.n), w = C3.w / (nmax + 1);
    let h = K.l(C3.x, C3.y + C3.h, C3.x + C3.w, C3.y + C3.h, 'lm') + K.l(C3.x, C3.y, C3.x, C3.y + C3.h, 'lm');
    for (let e = 0; e >= lo; e -= 2) h += K.t(C3.x - 6, lg(10 ** e, lo) + 4, e === 0 ? '1' : `10⁻${'⁰¹²³⁴⁵⁶⁷⁸⁹'[-e]}`, 's tm', 'end');
    for (let k = 0; k <= Math.min(n, nmax); k++) {
      const y = lg(cota(k), lo), x = C3.x + k * w + 3;
      h += K.r(x, y, w - 6, C3.y + C3.h - y, k === marca && v.fin > 0.5 ? 'fo' : 'fa', 0) + K.t(x + (w - 6) / 2, C3.y + C3.h + 14, String(k), 's tm');
    }
    h += K.f(v.tol, K.l(C3.x, lg(tol, lo), C3.x + C3.w, lg(tol, lo), 'lf gr d') + K.t(C3.x + C3.w, lg(tol, lo) - 6, 'tolerancia', 's tf', 'end'));
    return h + K.t(C3.x + C3.w, C3.y + C3.h + 30, 'grado n', 's tm', 'end');
  };
  const cuantos = barras(n => 2 * 0.5 ** (n + 1) / fa(n + 1), 6, -6, 0.001, 4);
  const cuantosB = barras(n => 2 ** (n + 1) / fa(n + 1), 10, -6, 0.01, 7);

  // 4 · si la serie alterna: e⁻¹ = 1 − 1 + 1/2 − 1/6 + …
  const C4 = { x: 40, y: 34, w: 270, h: 170 };
  const zig = (term, val, P, kmax) => (v, K) => {
    const k = Math.max(1, Math.min(kmax, Math.round(v.k))), pts = [];
    let s = 0; for (let j = 1; j <= k; j++) { s += term(j); pts.push([P.X(j), P.Y(s)]); }
    let h = INTK.ejes(K, P, { dx: 1, dy: P.y1 - P.y0 > 0.8 ? 0.5 : 0.1, etx: 'k', ety: 'Sₖ' }) + K.pl(pts, 'la') + pts.map(([x, y]) => K.c(x, y, 4, 'fa')).join('');
    h += K.f(v.val, K.l(P.X(P.x0), P.Y(val), P.X(P.x1), P.Y(val), 'lo gr d'));
    if (k >= 2) h += K.f(v.salto, K.l(P.X(k) + 8, P.Y(s), P.X(k) + 8, P.Y(s + term(k + 1)), 'lf gr') + K.t(P.X(k) + 12, P.Y(s + term(k + 1) / 2) + 4, 'siguiente', 's tf', 'start'));
    return h;
  };
  const P4 = INTK.plano({ x0: 0, x1: 8, y0: -0.1, y1: 1.15 }, C4);
  const tE = j => (j % 2 ? 1 : -1) / fa(j - 1);                          // términos de e⁻¹: 1, −1, 1/2, −1/6…
  const alterna = zig(tE, Math.exp(-1), P4, 7);
  const P4b = INTK.plano({ x0: 0, x1: 6.6, y0: 0.4, y1: 1.08 }, C4);
  const tC = j => (j % 2 ? 1 : -1) / fa(2 * (j - 1));                     // términos de cos 1: 1, −1/2, 1/24…
  const alternaB = zig(tC, Math.cos(1), P4b, 6);

  // Problema: la energía de una nave rápida
  const nave = (v, K) => {
    const x = 40 + v.b / 0.3 * 260, pct = 75 * v.b * v.b;
    return K.t(8, 18, 'v/c', 's tm', 'start') + K.l(40, 104, 300, 104, 'lm')
      + [0, 0.1, 0.2, 0.3].map(b => K.l(40 + b / 0.3 * 260, 100, 40 + b / 0.3 * 260, 108, 'lm') + K.t(40 + b / 0.3 * 260, 124, nm(b), 's tm')).join('')
      + K.p([[x - 22, 80], [x + 14, 80], [x + 26, 90], [x + 14, 100], [x - 22, 100]], 'fa') + K.l(x - 40, 90, x - 26, 90, 'lo gr')
      + K.t(8, 160, 'corrección / ½mv²', 's tm', 'start') + K.r(40, 172, 260, 14, 'fn', 2)
      + K.r(40, 172, Math.min(260, pct / 2 * 260), 14, pct < 1 ? 'fo' : 'ff', 2) + K.l(170, 166, 170, 192, 'lf gr d') + K.t(170, 206, '1 %', 's tf')
      + K.t(332, 160, `${nm(pct, 2)} %`, 's ta', 'end');
  };

  xpLec('int-39', [
    ['Curvas que se pegan',
      xpMira('dibujo', 'Un polinomio puede **imitar** a una función cerca de un punto, copiando sus derivadas.', { dib: pegan, v: { n: 0, t: 0, lejos: 0, centro: 0 }, alto: 240 }, [
        ['La curva y = eˣ. Cerca de x = 0 queremos imitarla con un polinomio, que solo pide sumar y multiplicar.', {}],
        ['T₀ copia solo la altura en 0: es la recta horizontal y = 1.', { t: 1 }],
        ['T₁ copia también la pendiente: es la recta tangente.', { n: 1 }, '$T_1(x) = 1 + x$'],
        ['T₂ copia además la curvatura, y T₃ cómo cambia. Cada grado se pega un poco más.', { n: 3 }, '$T_n(x) = \\sum_{k=0}^{n} \\tfrac{f^{(k)}(a)}{k!}(x - a)^k$'],
        ['Cerca del centro casi no se distinguen; lejos, la distancia crece.', { lejos: 1 }],
        ['Por eso se centra cerca del punto que interesa, donde f y sus derivadas se conocen exactas.', { lejos: 0, centro: 1 }],
      ], 'El polinomio de Taylor $T_n$ copia $f$ y sus derivadas en el centro: se pega cerca de él y se despega lejos.'),
      xpHaz('dibujo', 'Arrastra el grado hasta que $T_n$ de $\\cos x$ (centrado en 0) quede dentro de la franja en todo $[-2, 2]$. Busca el **menor** grado.', {
        dib: franja, v: { n: 0 }, metas: { n: 4 }, alto: 250,
        manijas: [{ k: 'n', min: 0, max: 8, paso: 1, et: 'grado n' }],
        lee: v => `Grado $n = ${v.n}$`,
        dice: v => (v.n === 4 ? 'Eso: desde el grado 4 la curva cabe en la franja.' : v.n === 5 ? 'Cabe, pero T₅ es igual a T₄: el coseno no tiene término x⁵.' : v.n < 4 ? 'Todavía se sale de la franja cerca de los extremos.' : 'Cabe, pero hay un grado menor que también cabe.') },
        'En $x = \\pm 2$, $T_2$ se aleja unas $0.58$ de $\\cos x$ y $T_4$ solo $0.08$: el menor grado que cabe es 4.')],
    ['El residuo y su cota',
      xpMira('dibujo', 'Lo que le falta a $T_n$ es el **residuo**, y se puede acotar sin conocerlo.', { dib: residuo, v: { gap: 0, der: 0, M: 0, cota: 0 }, alto: 240 }, [
        ['A la izquierda, eˣ y su T₂ centrado en 0. Lo que les separa es el residuo.', {}, '$R_n(x) = f(x) - T_n(x)$'],
        ['En x = 0.5 el residuo es la rayita entre las dos curvas.', { gap: 1 }],
        ['No sabemos su tamaño exacto, pero sí acotarlo. Manda la derivada siguiente, la n + 1 = 3.', { der: 1 }],
        ['M es el techo de esa derivada entre a y x. Aquí eᵗ llega hasta e^0.5, menos que 2.', { M: 1 }],
        ['La desigualdad de Taylor: la potencia y el factorial son de n + 1, no de n.', { cota: 1 }, '$|R_n(x)| \\le \\tfrac{M\\,|x - a|^{n+1}}{(n+1)!}$'],
        ['Con n = 2 da 1/24. El residuo real, cerca de 0.024, queda debajo de la cota.', {}, '$|R_2(0.5)| \\le \\tfrac{2 \\cdot 0.5^3}{3!} = \\tfrac{1}{24}$'],
      ], 'Desigualdad de Taylor: $|R_n| \\le \\tfrac{M|x-a|^{n+1}}{(n+1)!}$, con $M$ el techo de $|f^{(n+1)}|$ entre $a$ y $x$.'),
      xpHaz('dibujo', 'Para $T_3$ de $e^x$ en $x = 0.8$, con $M = 3$, la cota es $\\tfrac{3 \\cdot 0.8^k}{k!}$. Arrastra $k$ a la potencia que pide la desigualdad.', {
        dib: potencia, v: { k: 1 }, metas: { k: 4 }, alto: 250,
        manijas: [{ k: 'k', min: 1, max: 6, paso: 1, et: 'potencia k' }],
        lee: v => `$k = ${v.k}$: $\\tfrac{3 \\cdot 0.8^{${v.k}}}{${v.k}!} \\approx ${nm(3 * 0.8 ** v.k / fa(v.k), 4)}$`,
        dice: v => (v.k === 4 ? 'Eso: n + 1 = 4, y la cota cubre el error real.' : v.k === 3 ? 'Esa es la potencia n = 3; la desigualdad usa n + 1.' : v.k === 5 ? 'Con k = 5 la «cota» queda debajo del error real: no sirve.' : 'Con T₃, n = 3: la potencia y el factorial son de n + 1.') },
        'Con $n = 3$ va $k = 4$: la cota $0.051$ cubre el error real, unas $0.02$; con $k = 5$ daría $0.008$ y no lo cubre.')],
    ['Cuántos términos hacen falta',
      xpMira('dibujo', 'Para una precisión pedida se busca el **primer** grado cuya cota baja de la tolerancia.', { dib: cuantos, v: { n: 0, tol: 0, fin: 0 }, alto: 250 }, [
        ['Queremos e^0.5 con error menor que 0.001. ¿Hasta qué grado hay que llegar?', {}],
        ['Cada grado tiene su cota, 2 · 0.5ⁿ⁺¹/(n + 1)!. Dibujamos su tamaño, grado por grado.', { n: 2 }],
        ['Las barras bajan cada vez más rápido: el factorial le gana a cualquier potencia.', { n: 6 }],
        ['Trazamos la línea de la tolerancia, una milésima.', { tol: 1 }],
        ['La primera barra bajo la línea es la de n = 4: con T₄ basta.', { fin: 1 }, '$\\tfrac{2 \\cdot 0.5^5}{5!} \\approx 0.0005 < 0.001$'],
        ['Con n = 3 la cota es unas cinco milésimas: todavía no alcanza.', {}, '$\\tfrac{2 \\cdot 0.5^4}{4!} \\approx 0.005$'],
      ], 'Se prueba $n = 0, 1, 2, \\dots$ y se toma el primer grado cuya cota queda bajo la tolerancia.'),
      xpHaz('dibujo', 'Para $\\operatorname{sen} 2$ con $T_n$ centrado en 0 y $M = 1$, la cota es $\\tfrac{2^{n+1}}{(n+1)!}$. Arrastra $n$ al menor grado con cota bajo $0.01$.', {
        dib: (v, K) => cuantosB({ n: v.n, tol: 1, fin: 0 }, K), v: { n: 0 }, metas: { n: 7 }, alto: 250,
        manijas: [{ k: 'n', min: 0, max: 10, paso: 1, et: 'grado n' }],
        lee: v => `$n = ${v.n}$: $\\tfrac{2^{${v.n + 1}}}{${v.n + 1}!} \\approx ${nm(2 ** (v.n + 1) / fa(v.n + 1), 4)}$`,
        dice: v => (v.n === 7 ? 'Eso: 2⁸/8! ≈ 0.006 ya queda bajo 0.01.' : v.n < 7 ? 'La última barra todavía queda sobre la línea.' : 'Queda bajo la línea, pero n = 7 ya bastaba.') },
        '$\\tfrac{2^7}{7!} \\approx 0.025$ no alcanza y $\\tfrac{2^8}{8!} \\approx 0.006$ sí: el menor grado es $n = 7$.')],
    ['Si la serie alterna',
      xpMira('dibujo', 'Cuando los signos alternan, el error se lee en el **primer término que se deja fuera**.', { dib: alterna, v: { k: 1, val: 0, salto: 0 }, alto: 240 }, [
        ['Muchas series de Taylor alternan signos, como e⁻¹ = 1 − 1 + 1/2 − 1/6 + 1/24 − …', { k: 1 }],
        ['Las sumas parciales saltan de un lado al otro, con saltos cada vez más cortos.', { k: 7 }],
        ['El valor verdadero queda siempre atrapado entre dos sumas seguidas.', { val: 1 }],
        ['Si los términos bajan a cero, el error al parar es menor que el siguiente salto.', { k: 5, salto: 1 }, '$|S - S_k| < |a_{k+1}|$'],
        ['Para error menor que 0.01: el término 1/120 ya es menor. Se suman los cinco anteriores.', {}, '$e^{-1} \\approx 1 - 1 + \\tfrac12 - \\tfrac16 + \\tfrac{1}{24} = 0.375$'],
      ], 'En una serie alternante que baja a cero, el error es menor que el primer término omitido.'),
      xpHaz('dibujo', 'Se estima $\\cos 1 = 1 - \\tfrac12 + \\tfrac{1}{24} - \\tfrac{1}{720} + \\dots$ con error menor que $0.01$. Arrastra $k$ al menor número de términos.', {
        dib: (v, K) => alternaB({ k: v.k, val: 0, salto: 1 }, K), v: { k: 1 }, metas: { k: 3 }, alto: 240,
        manijas: [{ k: 'k', min: 1, max: 6, paso: 1, et: 'términos usados k' }],
        lee: v => `Con $${v.k}$ términos, el primero omitido mide $${nm(1 / fa(2 * v.k), 5)}$`,
        dice: v => (v.k === 3 ? 'Eso: el primero omitido, 1/720, ya es menor que 0.01.' : v.k < 3 ? 'El primer término omitido todavía pasa de 0.01.' : 'Alcanza, pero sobran términos.') },
        'Con dos términos el omitido es $\\tfrac{1}{24} \\approx 0.04$; con tres es $\\tfrac{1}{720} \\approx 0.0014$: bastan tres.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una nave: su energía es $\\tfrac12 mv^2 + \\tfrac38 \\tfrac{mv^4}{c^2} + \\dots$ La corrección pesa $\\tfrac34 (v/c)^2$. Arrástrala a la mayor $v/c$ con corrección bajo 1 %.', {
        dib: nave, v: { b: 0.25 }, metas: { b: 0.11 }, alto: 220,
        manijas: [{ k: 'b', min: 0.01, max: 0.3, paso: 0.01, en: v => [40 + v.b / 0.3 * 260, 90], de: x => (x - 40) / 260 * 0.3 }],
        lee: v => `$v/c = ${v.b}$: $\\tfrac34 (${v.b})^2 \\approx ${nm(75 * v.b * v.b, 2)}\\,\\%$`,
        dice: v => (v.b === 0.11 ? 'Eso: a 0.11 c la corrección es 0.91 %; a 0.12 c ya pasa del 1 %.' : v.b > 0.11 ? 'A esa rapidez la corrección ya pasa del 1 %.' : 'Todavía cabe: puedes ir más rápido.') },
        '$\\tfrac34 (0.11)^2 \\approx 0.0091$ y $\\tfrac34 (0.12)^2 = 0.0108$: hasta $0.11\\,c$ basta $\\tfrac12 mv^2$ con error bajo el 1 %.')],
  ], 'Tₙ imita a f cerca del centro; la cota de Taylor, o el primer término omitido, dice cuántos términos hacen falta.');
}
