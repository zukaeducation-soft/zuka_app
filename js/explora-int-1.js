// Cálculo Integral · explicación de int-1 «Notación sigma y sumas» (spec 2026-12-07-curso-calculo-integral).
// Intuición primero: la sigma es una receta para sumar; luego sus reglas, los atajos de Gauss, las sumas que se cancelan y el
// límite de una suma. Los ejemplos no son los de los ejercicios.
{
  // Plano y ejes propios (las explicaciones se cargan sin los kits de los juegos).
  const N = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  const plano = (B, c) => ({ ...B, X: x => c.x + (x - B.x0) * c.w / (B.x1 - B.x0), Y: y => c.y + c.h - (y - B.y0) * c.h / (B.y1 - B.y0),
    y: py => B.y0 + (c.y + c.h - py) * (B.y1 - B.y0) / c.h });
  const ejes = (K, P, dx, dy, etx) => {
    let h = K.l(P.X(P.x0), P.Y(0), P.X(P.x1), P.Y(0), 'lm') + K.l(P.X(0), P.Y(P.y0), P.X(0), P.Y(P.y1), 'lm') + K.t(P.X(P.x1) + 4, P.Y(0) - 6, etx, 's tm', 'start');
    for (let x = dx; dx && x <= P.x1 + 1e-9; x += dx) h += K.l(P.X(x), P.Y(0) - 3, P.X(x), P.Y(0) + 3, 'lm') + K.t(P.X(x), P.Y(0) + 14, N(x), 's tm');
    for (let y = dy; dy && y <= P.y1 + 1e-9; y += dy) h += K.l(P.X(0) - 3, P.Y(y), P.X(0) + 3, P.Y(y), 'lm') + K.t(P.X(0) - 6, P.Y(y) + 4, N(y), 's tm', 'end');
    return h;
  };
  const SIG = (K, x, y, arriba, abajo, termino, cls = 'ta') =>
    `<text class="xt ${cls}" x="${XPK.n(x)}" y="${XPK.n(y)}" style="text-anchor:middle;font-size:30px">Σ</text>`
    + K.t(x, y - 26, arriba, 's tm') + K.t(x, y + 14, abajo, 's tm') + K.t(x + 16, y - 5, termino, cls, 'start');

  // 1 · qué dice una sigma: Σ (2i + 1) de i = 2 a 5, término a término
  const XC = i => 120 + i * 30;
  const receta = (v, K) => {
    const k = Math.round(v.k), letra = v.j > 0.5 ? 'k' : 'i';
    let h = SIG(K, 30, 70, '5', `${letra} = 2`, `(2${letra} + 1)`) + K.l(104, 170, 332, 170, 'lm');
    for (let i = 0; i <= 6; i++) {
      const lit = i >= 2 && i < 2 + k, y = 2 * i + 1, al = y * 9;
      h += K.r(XC(i) - 10, 170 - al, 20, al, lit ? 'fa' : 'fn', 2) + K.t(XC(i), 186, `${letra} = ${i}`, 's tm');
      if (lit) h += K.t(XC(i), 166 - al, `${y}`, 's ta');
    }
    return h + K.f(v.tot, K.t(30, 130, '5 + 7 + 9 + 11', 's to', 'start') + K.t(30, 150, '= 32', 'to', 'start'))
      + K.f(v.tot, K.l(XC(2) - 12, 200, XC(5) + 12, 200, 'lo gr') + K.t(XC(3.5), 216, '5 − 2 + 1 = 4 términos', 's to'));
  };
  const XD = i => 40 + (i - 1) * 20;
  const dobles = (v, K) => {
    let h = SIG(K, 30, 48, `${v.n}`, 'i = 1', '2i') + K.l(30, 196, 332, 196, 'lm');
    for (let i = 1; i <= 14; i++) {
      const al = 2 * i * 4.5, lit = i <= v.n;
      h += K.r(XD(i) - 7, 196 - al, 14, al, lit ? 'fa' : 'fn', 2) + K.t(XD(i), 210, `${i}`, 's tm');
    }
    return h + K.t(332, 24, `último término: 2·${v.n} = ${2 * v.n}`, 's ta', 'end');
  };

  // 2 · reglas: cada barra tiene un piso que depende de i (ki·i) y uno constante (kc)
  const XR = i => 60 + (i - 1) * 46;
  const reglas = (v, K) => {
    let h = K.l(30, 200, 310, 200, 'lm');
    for (let i = 1; i <= 5; i++) {
      const a = v.ki * i * 8, b = v.kc * 8;
      h += K.r(XR(i) - 14, 200 - a, 28, a, 'fa', 2) + K.r(XR(i) - 14, 200 - a - b, 28, b, 'fg', 2) + K.t(XR(i), 214, `i = ${i}`, 's tm');
    }
    const ki = Math.round(v.ki), kc = Math.round(v.kc);
    const t = ki && kc ? `Σ (${ki === 1 ? '' : ki}i + ${kc})` : ki ? `Σ ${ki}i` : `Σ ${kc}`;
    h += K.t(8, 18, `${t}, i de 1 a 5`, 'ta', 'start');
    return h + K.f(v.x, K.r(150, 26, 180, 44, 'fn', 6) + K.t(240, 44, 'Σ i·i ≠ (Σ i)·(Σ i)', 'tf') + K.t(240, 62, 'con i de 1 a 2: 5 ≠ 9', 's tf'));
  };
  const cincos = (v, K) => {
    let h = K.l(20, 200, 200, 200, 'lm') + K.t(8, 18, 'Σ 5, con i de 1 a 8', 'ta', 'start');
    for (let i = 1; i <= 8; i++) h += K.r(24 + (i - 1) * 21, 200 - 15, 17, 15, 'fg', 2);
    const al = v.k * 2.6;
    return h + K.r(250, 200 - al, 40, al, 'fa', 3) + K.l(240, 200, 300, 200, 'lm') + K.t(270, 194 - al, N(v.k), 'ta');
  };

  // 3 · Gauss: la escalera, su copia girada y el cuadrado de los impares
  const BE = 16, XE = 20, YE = 200;
  const escalera = (n, K, cls = 'fa') => { let h = ''; for (let j = 1; j <= n; j++) for (let k = 0; k < j; k++) h += K.r(XE + (j - 1) * BE + 0.5, YE - (k + 1) * BE + 0.5, BE - 1, BE - 1, cls, 2); return h; };
  const gauss = (v, K) => {
    const n = Math.round(v.n);
    let h = K.l(XE - 4, YE, XE + 6 * BE + 6, YE, 'lm') + escalera(n, K), copia = '';
    for (let j = 1; j <= 6; j++) for (let k = j; k <= 6; k++) copia += K.r(XE + (j - 1) * BE + 0.5, YE - (k + 1) * BE + 0.5, BE - 1, BE - 1, 'fg', 2);
    h += K.f(v.copia, copia + K.t(XE + 3 * BE, YE + 16, '6 de ancho, 7 de alto', 's tg'));
    let cuadro = '';
    for (let c = 1; c <= 5; c++) for (let a = 0; a < c; a++) for (let b = 0; b < c; b++) if (a === c - 1 || b === c - 1) cuadro += K.r(200 + a * 18, 110 - (b + 1) * 18 + 0.5, 17, 17, c % 2 ? 'fa' : 'fg', 2);
    h += K.f(v.imp, cuadro + K.t(245, 126, '1 + 3 + 5 + 7 + 9 = 5²', 's ta'));
    return h + K.f(v.cub, K.t(332, 160, 'Σ i² = n(n + 1)(2n + 1)/6', 's to', 'end') + K.t(332, 180, 'Σ i³ = (n(n + 1)/2)²', 's to', 'end'));
  };
  const muro = (v, K) => K.l(XE - 4, YE, XE + 10 * BE + 6, YE, 'lm') + escalera(v.n, K) + K.t(332, 24, `columnas: ${v.n}`, 's ta', 'end');

  // 4 · telescópica (escalones de cuadrados) y el límite de Σ i/n²
  const PT = plano({ x0: 0, x1: 6, y0: 0, y1: 37 }, { x: 24, y: 40, w: 130, h: 160 });
  const PL = plano({ x0: 0, x1: 11, y0: 0, y1: 1.2 }, { x: 186, y: 40, w: 136, h: 160 });
  const cancela = (v, K) => {
    let h = K.f(v.tel, ejes(K, PT, 1, 0, 'i'));
    for (let i = 1; i <= 5; i++) {
      const a = i * i, b = (i + 1) * (i + 1);
      h += K.f(v.tel, K.l(PT.X(i), PT.Y(a), PT.X(i + 1), PT.Y(a), 'lm') + K.r(PT.X(i + 1) - 4, PT.Y(b), 8, PT.Y(a) - PT.Y(b), i % 2 ? 'fa' : 'fg', 1));
    }
    h += K.f(v.tel, K.t(8, 22, 'Σ ((i + 1)² − i²), i de 1 a 5', 's ta', 'start'));
    h += K.f(v.sube, K.l(PT.X(6) + 10, PT.Y(1), PT.X(6) + 10, PT.Y(36), 'lo gr') + K.t(PT.X(1), PT.Y(30), 'sube 36 − 1 = 35', 's to', 'start'));
    if (v.lim > 0.01) {
      h += K.f(v.lim, ejes(K, PL, 5, 0.5, 'n') + K.t(332, 22, 'Sₙ = Σ i/n²', 's ta', 'end'));
      for (let n = 1; n <= 10; n++) h += K.f(v.lim, K.c(PL.X(n), PL.Y((n + 1) / (2 * n)), 3.5, 'fa'));
      h += K.f(v.L, K.l(PL.X(0), PL.Y(0.5), PL.X(11), PL.Y(0.5), 'lo d') + K.t(PL.X(11), PL.Y(0.5) + 14, '1/2', 's to', 'end'));
    }
    return h;
  };
  const PH = plano({ x0: 0, x1: 11, y0: 0, y1: 3.2 }, { x: 40, y: 30, w: 250, h: 180 });
  const limite = (v, K) => {
    let h = ejes(K, PH, 2, 1, 'n') + K.t(8, 16, 'Sₙ = Σ 2i/n²', 'ta', 'start');
    for (let n = 1; n <= 10; n++) h += K.c(PH.X(n), PH.Y((n + 1) / n), 4, 'fa');
    return h + K.l(PH.X(0), PH.Y(v.L), PH.X(11), PH.Y(v.L), 'lf gr d');
  };

  // Problema: ahorro de 20 + 10i mil el mes i, durante 12 meses
  const ahorro = (v, K) => {
    let h = K.l(14, 200, 200, 200, 'lm') + K.t(8, 18, 'mes i: 20 + 10i mil', 'ta', 'start');
    for (let i = 1; i <= 12; i++) { const al = (20 + 10 * i) * 1.0; h += K.r(16 + (i - 1) * 15, 200 - al, 12, al, 'fg', 1); }
    const al = v.total / 1800 * 170;
    return h + K.r(250, 200 - al, 50, al, 'fa', 3) + K.l(240, 200, 310, 200, 'lm') + K.t(275, 194 - al, `${v.total}`, 'ta') + K.t(275, 216, 'total (mil)', 's tm');
  };

  xpLec('int-1', [
    ['Qué dice una sigma',
      xpMira('dibujo', 'Una **sigma** es una receta corta para escribir una suma larga.', { dib: receta, v: { k: 0, tot: 0, j: 0 }, alto: 226 }, [
        ['La Σ es una S griega: quiere decir «suma». A su derecha va el término que se suma.', {}],
        ['Abajo dice dónde arranca el índice i; arriba, dónde termina. Aquí i va de 2 a 5, de uno en uno.', {}],
        ['Con cada i se calcula el término 2i + 1: i = 2 da 5; i = 3 da 7.', { k: 2 }, '$2 \\cdot 2 + 1 = 5,\\; 2 \\cdot 3 + 1 = 7$'],
        ['Así hasta i = 5. Desplegada, la sigma es 5 + 7 + 9 + 11.', { k: 4 }, '$\\sum_{i=2}^{5} (2i+1) = 5 + 7 + 9 + 11$'],
        ['Suma 32. Hay 5 − 2 + 1 = 4 términos: se cuentan los dos extremos.', { tot: 1 }, '$n - m + 1$ términos'],
        ['La letra del índice es muda: con k en lugar de i, la suma es la misma.', { j: 1 }],
      ], 'La sigma dice dónde arranca y dónde termina el índice y qué término se suma; de m a n hay n − m + 1 términos.'),
      xpHaz('dibujo', 'Arrastra el límite de arriba para que $\\sum_{i=1}^{n} 2i$ termine en el término **14**.', { dib: dobles, v: { n: 3 }, metas: { n: 7 }, alto: 262,
        manijas: [{ k: 'n', min: 1, max: 14, paso: 1, et: 'n: el índice termina en' }],
        lee: v => `$\\sum_{i=1}^{${v.n}} 2i$ termina en $2 \\cdot ${v.n} = ${2 * v.n}$`,
        dice: v => (v.n === 7 ? 'Termina en 2·7 = 14: siete términos.' : v.n === 14 ? 'Ese 14 es el índice: el término sería 2·14 = 28.' : `Tu último término es 2·${v.n} = ${2 * v.n}.`) },
        'El límite cuenta el índice: el término 14 sale con $i = 7$.')],
    ['Reglas para mover sumas',
      xpMira('dibujo', 'Tres reglas permiten partir una sigma en pedazos fáciles.', { dib: reglas, v: { ki: 0, kc: 4, x: 0 }, alto: 226 }, [
        ['Si el término no depende de i, se repite: cinco cuatros suman 5 · 4 = 20.', {}, '$\\sum_{i=1}^{5} 4 = 5 \\cdot 4 = 20$'],
        ['Error común: decir que esa suma vale 4. Son cinco términos y cada uno vale 4.', {}],
        ['Si cada término lleva un 3, el 3 sale afuera: multiplicar cada barra es multiplicar el total.', { ki: 3, kc: 0 }, '$\\sum 3i = 3\\sum i = 3 \\cdot 15 = 45$'],
        ['Si el término es una suma, cada barra tiene dos pisos y cada piso se suma aparte.', { ki: 1, kc: 4 }, '$\\sum (i + 4) = \\sum i + \\sum 4 = 15 + 20$'],
        ['Un producto no se separa: Σ i·i no es Σ i por Σ i.', { x: 1 }, '$1 + 4 = 5 \\neq 3 \\cdot 3$'],
      ], 'Una constante se suma n veces, lo que no depende de i sale afuera y una suma se separa; un producto no.'),
      xpHaz('dibujo', 'Arrastra cuánto vale $\\sum_{i=1}^{8} 5$.', { dib: cincos, v: { k: 0 }, metas: { k: 40 }, alto: 226,
        manijas: [{ k: 'k', min: 0, max: 60, paso: 5, et: 'el valor de la suma' }],
        lee: v => `$\\sum_{i=1}^{8} 5 = 8 \\cdot 5$; marcaste $${v.k}$`,
        dice: v => (v.k === 40 ? 'Ocho términos de 5: 40.' : v.k === 5 ? 'Ese es un solo término; la suma tiene ocho.' : 'Cuenta los términos: i va de 1 a 8.') },
        'Una constante se suma una vez por cada término: $8 \\cdot 5 = 40$.')],
    ['La escalera de Gauss',
      xpMira('dibujo', 'Para sumar 1 + 2 + … + n no hace falta sumar uno por uno.', { dib: gauss, v: { n: 1, copia: 0, imp: 0, cub: 0 }, alto: 226 }, [
        ['Dibuja 1 + 2 + … + 6 como una escalera: la columna i tiene i bloques.', { n: 6 }],
        ['Pon encima otra escalera igual, girada. Las dos juntas llenan un rectángulo.', { copia: 1 }],
        ['El rectángulo es de 6 por 7: 42 bloques. Una escalera es la mitad: 21.', {}, '$\\tfrac{6 \\cdot 7}{2} = 21$'],
        ['Con n columnas pasa lo mismo: la suma vale n(n + 1)/2.', {}, '$\\sum_{i=1}^{n} i = \\tfrac{n(n+1)}{2}$'],
        ['Los impares seguidos arman un cuadrado, capa por capa: suman n².', { imp: 1 }, '$\\sum_{i=1}^{n} (2i - 1) = 2 \\cdot \\tfrac{n(n+1)}{2} - n = n^2$'],
        ['Para cuadrados y cubos hay fórmulas que se usan igual.', { cub: 1 }, '$\\sum i^2 = \\tfrac{n(n+1)(2n+1)}{6},\\; \\sum i^3 = \\left(\\tfrac{n(n+1)}{2}\\right)^2$'],
      ], 'Dos escaleras forman un rectángulo: $\\sum i = \\tfrac{n(n+1)}{2}$; y hay fórmulas para $\\sum i^2$ y $\\sum i^3$.'),
      xpHaz('dibujo', 'Arrastra el borde de la escalera hasta que tenga **36** bloques.', { dib: muro, v: { n: 3 }, metas: { n: 8 }, alto: 236,
        manijas: [{ k: 'n', min: 2, max: 10, paso: 1, en: v => [XE + v.n * BE, 218], de: x => (x - XE) / BE }],
        lee: v => `$\\tfrac{${v.n} \\cdot ${v.n + 1}}{2} = ${v.n * (v.n + 1) / 2}$`,
        dice: v => (v.n === 8 ? 'Ocho columnas: 8·9/2 = 36.' : `Con ${v.n} columnas hay ${v.n * (v.n + 1) / 2} bloques.`) },
        '$\\tfrac{8 \\cdot 9}{2} = 36$: ocho columnas.')],
    ['Sumas que se cancelan y el límite',
      xpMira('dibujo', 'Dos ideas para las sumas largas: cancelar y mirar a dónde van.', { dib: cancela, v: { tel: 0, sube: 0, lim: 0, L: 0 }, alto: 226 }, [
        ['Cada término de Σ ((i + 1)² − i²) es un escalón: lo que sube de un cuadrado al siguiente.', { tel: 1 }],
        ['Al desplegarla, el +4 de un término se cancela con el −4 del siguiente, y así con cada cuadrado.', {}, '$(4 - 1) + (9 - 4) + (16 - 9) + \\cdots + (36 - 25)$'],
        ['Solo sobreviven el último y el primero: 36 − 1 = 35. Es lo que sube la escalera entera.', { sube: 1 }, '$6^2 - 1^2 = 35$'],
        ['Otra pregunta: ¿qué hace Sₙ = Σ i/n² cuando n crece? Cada término se achica…', { lim: 1 }],
        ['…pero cada vez hay más términos. Con la fórmula de Gauss, Sₙ = (n + 1)/(2n).', {}, '$S_n = \\tfrac{1}{n^2} \\cdot \\tfrac{n(n+1)}{2} = \\tfrac{n+1}{2n}$'],
        ['Cuando n → ∞ eso se acerca a 1/2: la suma tiene límite. Así se calculará el área.', { L: 1 }, '$\\tfrac{n+1}{2n} = \\tfrac{1}{2} + \\tfrac{1}{2n} \\to \\tfrac{1}{2}$'],
      ], 'En una suma telescópica quedan el primero y el último; una suma puede tener límite aunque sus términos se achiquen.'),
      xpHaz('dibujo', 'Con $S_n = \\sum_{i=1}^{n} \\tfrac{2i}{n^2}$, arrastra la línea al valor al que se acerca $S_n$ cuando $n$ crece.', { dib: limite, v: { L: 3 }, metas: { L: 1 }, alto: 236,
        manijas: [{ k: 'L', min: 0, max: 3, paso: 0.5, en: v => [314, PH.Y(v.L)], de: (x, y) => PH.y(y) }],
        lee: v => `$S_n = \\tfrac{2}{n^2} \\cdot \\tfrac{n(n+1)}{2} = \\tfrac{n+1}{n} \\to 1$; marcaste $${v.L}$`,
        dice: v => (v.L === 1 ? 'Sₙ = (n + 1)/n = 1 + 1/n: se acerca a 1.' : v.L === 0 ? 'Los términos van a cero, pero son cada vez más.' : 'Usa Gauss: Sₙ = (n + 1)/n. ¿Qué pasa con 1/n?') },
        '$S_n = \\tfrac{n+1}{n} = 1 + \\tfrac{1}{n} \\to 1$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Alguien ahorra $20 + 10i$ mil pesos el mes $i$ (30, 40, 50…). Arrastra el **total** ahorrado en 12 meses.', { dib: ahorro, v: { total: 0 }, metas: { total: 1020 }, alto: 262,
        manijas: [{ k: 'total', min: 0, max: 1800, paso: 60, et: 'total en miles' }],
        lee: v => `$\\sum_{i=1}^{12} (20 + 10i) = 20 \\cdot 12 + 10 \\cdot 78$; marcaste $${v.total}$`,
        dice: v => (v.total === 1020 ? '240 + 780 = 1020 mil pesos.' : 'Separa: Σ 20 son doce veintes y 10·Σ i usa Gauss.') },
        '$\\sum_{i=1}^{12} (20 + 10i) = 240 + 10 \\cdot \\tfrac{12 \\cdot 13}{2} = 240 + 780 = 1020$ mil.')],
  ], 'La sigma resume una suma; sus reglas, las fórmulas de Gauss y el límite preparan el cálculo del área.');
}
