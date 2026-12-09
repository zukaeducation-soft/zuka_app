// Cálculo Integral · explicación de int-18 «Secciones transversales y discos» (spec 2026-12-07-curso-calculo-integral). Intuición
// primero: un sólido se corta en rebanadas como un pan; cada una vale casi A(x)·Δx y su suma es ∫ A(x) dx. Con la base en el piso,
// el ancho da la sección; al girar una región, cada corte es un disco de área πR², con R medido desde el eje. Los ejemplos no son
// los de los ejercicios. Dibujos con INTK y las piezas XPK (perspectiva sencilla: óvalos para los discos).
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const tx = (v, d = 3) => String(Math.round(v * 10 ** d) / 10 ** d);
  const ovalo = (K, cx, cy, rx, ry, cls, n = 36) => {
    const q = [];
    for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n; q.push([cx + Math.max(rx, 0.4) * Math.cos(a), cy + Math.max(ry, 0.4) * Math.sin(a)]); }
    return K.p(q, cls);
  };
  // Sólido acostado: eje horizontal a la altura Y0, radio rad(x) en píxeles, de a a b.
  const acostado = (K, X, Y0, rad, a, b, cls, n = 48) => {
    if (!(b - a > 1e-9)) return '';
    const up = [], dn = [];
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, r = rad(x); up.push([X(x), Y0 - r]); dn.push([X(x), Y0 + r]); }
    return K.p([...up, ...dn.reverse()], cls);
  };

  // 1 · rebanar: una pirámide acostada, punta en x = 0 y base cuadrada de lado 3 en x = 6 (secciones de lado x/2)
  const O1 = [36, 84], S1 = (x, y, z) => [O1[0] + x * 44 + y * 16, O1[1] - y * 12 - z * 26];
  const losa = (K, x, s, cls) => { const m = s / 2; return K.p([S1(x, -m, -m), S1(x, m, -m), S1(x, m, m), S1(x, -m, m)], cls); };
  const piramide = (K, hasta, cls) => {
    const m = hasta / 4, ap = S1(0, 0, 0), c = [S1(hasta, -m, -m), S1(hasta, m, -m), S1(hasta, m, m), S1(hasta, -m, m)];
    return K.p([ap, c[0], c[1], ap], cls) + K.p([ap, c[1], c[2], ap], cls) + K.p([ap, c[2], c[3], ap], cls) + K.p([ap, c[3], c[0], ap], cls);
  };
  const G1 = INTK.plano({ x0: 0, x1: 6, y0: 0, y1: 9.5 }, { x: 36, y: 170, w: 264, h: 62 });
  const rebana = (v, K) => {
    const n = Math.round(v.n);
    let h = piramide(K, 6, 'fc') + K.l(...S1(-0.3, 0, 0), ...S1(6.6, 0, 0), 'lm d') + K.t(S1(6.6, 0, 0)[0] + 4, S1(6.6, 0, 0)[1] + 4, 'x', 's tm', 'start');
    if (n > 0) for (let i = 1; i <= n; i++) { const x = 6 * i / n; h += losa(K, x, x / 2, 'fa'); }
    if (v.cut > 0.5 && n === 0) h += losa(K, v.x, v.x / 2, 'fg') + K.t(8, 16, `x = ${nm(v.x, 1)}: lado ${nm(v.x / 2, 1)}, área ${nm(v.x * v.x / 4, 1)}`, 's tg', 'start');
    if (n > 0) h += K.t(332, 16, `${n} losas de grosor ${nm(6 / n, 2)}`, 's ta', 'end');
    h += K.f(v.graf, INTK.ejes(K, G1, { dx: 1, dy: 3, etx: 'x', ety: 'A(x)' }) + INTK.area(K, G1, x => x * x / 4, 0, 6, 'fa') + INTK.curva(K, G1, x => x * x / 4, 'la gr')
      + K.t(G1.X(2.5), G1.Y(5), 'V = área bajo A', 's ta'));
    return h;
  };
  const corta = (v, K) => piramide(K, 6, 'fc') + piramide(K, v.x, 'fa') + losa(K, v.x, v.x / 2, 'fg') + K.l(...S1(-0.3, 0, 0), ...S1(6.6, 0, 0), 'lm d')
    + K.t(8, 16, 'meta: la punta con volumen 2.25', 's ta', 'start');

  // 2 · secciones cuadradas sobre una base circular de radio 2, en el piso
  const O2 = [170, 190], S2 = (x, y, z) => [O2[0] + x * 52 + y * 22, O2[1] - y * 16 - z * 26];
  const w2 = x => Math.sqrt(Math.max(0, 4 - x * x));
  const disco2 = K => { const q = []; for (let i = 0; i < 48; i++) { const a = 2 * Math.PI * i / 48; q.push(S2(2 * Math.cos(a), 2 * Math.sin(a), 0)); } return K.p(q, 'fh') + K.pl([...q, q[0]], 'la'); };
  const seccion = (K, x, forma, cls) => {
    const w = w2(x);
    if (forma < 0.5) return K.p([S2(x, -w, 0), S2(x, w, 0), S2(x, w, 2 * w), S2(x, -w, 2 * w)], cls);
    const q = []; for (let i = 0; i <= 24; i++) { const a = Math.PI * i / 24; q.push(S2(x, w * Math.cos(a), w * Math.sin(a))); }
    return K.p(q, cls);
  };
  const base = (v, K) => {
    let h = disco2(K) + K.l(...S2(-2.5, 0, 0), ...S2(2.6, 0, 0), 'lm d') + K.t(S2(2.6, 0, 0)[0] + 4, S2(2.6, 0, 0)[1] + 4, 'x', 's tm', 'start');
    if (v.todos > 0.5) for (let x = -1.75; x <= 1.8; x += 0.25) h += seccion(K, x, v.forma, 'fh') + (v.forma >= 0.5 ? '' : K.pl([S2(x, -w2(x), 0), S2(x, -w2(x), 2 * w2(x)), S2(x, w2(x), 2 * w2(x)), S2(x, w2(x), 0)], 'lm'));
    if (v.sq > 0.5) {
      const w = w2(v.x);
      h += K.l(...S2(v.x, -w, 0), ...S2(v.x, w, 0), 'lf gr') + seccion(K, v.x, v.forma, 'fa') + K.t(8, 16, `x = ${nm(v.x, 1)}: lado ${nm(2 * w, 2)}`, 's ta', 'start');
    }
    return h;
  };
  const baseHaz = (v, K) => {
    const w = w2(v.x);
    return disco2(K) + K.l(...S2(-2.5, 0, 0), ...S2(2.6, 0, 0), 'lm d') + K.l(...S2(v.x, -w, 0), ...S2(v.x, w, 0), 'lf gr') + seccion(K, v.x, 0, 'fa')
      + K.t(8, 16, 'meta: sección de área 12', 's ta', 'start');
  };

  // 3 · discos: la región bajo y = √x en [0, 4] gira sobre el eje x
  const P3 = INTK.plano({ x0: -0.4, x1: 4.6, y0: -2.4, y1: 2.6 }, { x: 34, y: 22, w: 280, h: 196 });
  const r3 = x => Math.sqrt(Math.max(0, x));
  const copa = (v, K) => {
    const g = v.gira;
    let h = INTK.ejes(K, P3, { dx: 1, dy: 1, etx: 'x', ety: 'y' });
    h += K.f(g, INTK.area(K, P3, x => -g * r3(x), 0, 4, 'fh') + INTK.curva(K, P3, x => -g * r3(x), 'lm', 0, 4) + ovalo(K, P3.X(4), P3.Y(0), 0.32 * 2 * P3.uy * g, 2 * P3.uy, 'fn'));
    h += INTK.area(K, P3, r3, 0, 4, 'fa') + INTK.curva(K, P3, r3, 'la gr', 0, 4) + K.t(P3.X(3.3), P3.Y(r3(3.3)) - 8, 'y = √x', 's ta');
    if (v.disco > 0.5) {
      const R = r3(v.x), ry = R * P3.uy;
      h += ovalo(K, P3.X(v.x), P3.Y(0), 0.32 * ry, ry, 'fg') + K.l(P3.X(v.x), P3.Y(0), P3.X(v.x), P3.Y(R), 'lf gr') + K.t(P3.X(v.x) + 8, P3.Y(R / 2), 'R', 's tf', 'start');
      h += K.f(v.area, K.t(8, 16, `área del disco: π·${nm(v.x, 1)}`, 's ta', 'start'));
    }
    return h;
  };
  const copaHaz = (v, K) => {
    const R = r3(v.x), ry = R * P3.uy;
    return INTK.ejes(K, P3, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + acostado(K, P3.X, P3.Y(0), x => r3(x) * P3.uy, 0, 4, 'fh') + INTK.curva(K, P3, r3, 'la gr', 0, 4)
      + ovalo(K, P3.X(v.x), P3.Y(0), 0.32 * ry, ry, 'fg') + K.l(P3.X(v.x), P3.Y(0), P3.X(v.x), P3.Y(R), 'lf gr') + K.t(8, 16, 'meta: un disco de área 3π', 's ta', 'start');
  };

  // 4 · sobre el eje y: la región entre y = 2x, el eje y y y = 4 barre un cono
  const P4 = INTK.plano({ x0: -2.8, x1: 4.2, y0: -0.6, y1: 4.8 }, { x: 30, y: 16, w: 290, h: 200 });
  const cono = (v, K) => {
    const g = v.gira;
    let h = INTK.ejes(K, P4, { dx: 1, dy: 1, etx: 'x', ety: 'y' });
    h += K.f(g, K.p([[P4.X(0), P4.Y(0)], [P4.X(-2 * g), P4.Y(4)], [P4.X(0), P4.Y(4)]], 'fh') + ovalo(K, P4.X(0), P4.Y(4), 2 * P4.ux, 0.3 * 2 * P4.ux * g, 'fn'));
    h += K.p([[P4.X(0), P4.Y(0)], [P4.X(2), P4.Y(4)], [P4.X(0), P4.Y(4)]], 'fa') + K.l(P4.X(0), P4.Y(0), P4.X(2.3), P4.Y(4.6), 'la gr') + K.t(P4.X(2.3) + 4, P4.Y(4.4), 'y = 2x', 's ta', 'start');
    if (v.disco > 0.5) {
      const R = v.y / 2, rx = R * P4.ux;
      h += ovalo(K, P4.X(0), P4.Y(v.y), rx, 0.3 * rx, 'fg') + K.l(P4.X(0), P4.Y(v.y), P4.X(R), P4.Y(v.y), 'lf gr')
        + K.t(332, 16, `y = ${nm(v.y, 1)}: R = ${nm(R, 2)}`, 's tf', 'end');
    }
    return h;
  };
  const conoHaz = (v, K) => {
    const rx = v.R * P4.ux;
    return INTK.ejes(K, P4, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + K.p([[P4.X(0), P4.Y(0)], [P4.X(2), P4.Y(4)], [P4.X(0), P4.Y(4)]], 'fa')
      + K.l(P4.X(0), P4.Y(0), P4.X(2.3), P4.Y(4.6), 'la gr') + K.t(P4.X(2.3) + 4, P4.Y(4.4), 'y = 2x', 's ta', 'start')
      + ovalo(K, P4.X(0), P4.Y(2), rx, 0.3 * rx, 'fg') + K.l(P4.X(0), P4.Y(2), P4.X(v.R), P4.Y(2), 'lf gr') + K.t(8, 16, 'disco a la altura y = 2', 's ta', 'start');
  };

  // Problema: la pieza del tornero, y = √(3x) girada sobre el eje x
  const X5 = x => 34 + x * 38, Y5 = 110, r5 = x => 16 * Math.sqrt(3 * x);
  const torno = (v, K) => {
    let h = K.l(X5(0), 214, X5(7.5), 214, 'lm');
    for (let x = 0; x <= 7; x++) h += K.l(X5(x), 210, X5(x), 218, 'lm') + K.t(X5(x), 232, String(x), 's tm');
    return h + acostado(K, X5, Y5, r5, 0, v.L, 'fa') + ovalo(K, X5(v.L), Y5, 0.32 * r5(v.L), r5(v.L), 'fc') + K.l(X5(0) - 6, Y5, X5(7.5), Y5, 'lm d')
      + K.t(8, 16, 'meta: 24π cm³ de madera', 's ta', 'start');
  };

  xpLec('int-18', [
    ['Rebanar un sólido',
      xpMira('dibujo', 'Un sólido se puede cortar en **rebanadas** delgadas, como un pan.', { dib: rebana, v: { n: 0, cut: 0, x: 2, graf: 0 }, alto: 250 }, [
        ['Esta pirámide está acostada: la punta en x = 0 y la base, un cuadrado de lado 3, en x = 6.', {}],
        ['Si la cortas perpendicular al eje x, cada corte es un cuadrado. En x = 4 su lado es 2.', { cut: 1, x: 4 }, '$A(4) = 2^2 = 4$'],
        ['El lado crece con x: es x/2. Así el área del corte es una función de x.', { x: 6 }, '$A(x) = \\left(\\tfrac{x}{2}\\right)^2 = \\tfrac{x^2}{4}$'],
        ['Corta en 6 losas de grosor 1. Cada losa vale casi su área por su grosor.', { n: 6, cut: 0 }, '$V \\approx \\sum A(x_i)\\,\\Delta x$'],
        ['Con losas más delgadas la suma se pega al volumen y se vuelve una integral.', { n: 24 }, '$V = \\int_0^6 \\tfrac{x^2}{4}\\,dx = 18$'],
        ['Vale para cualquier sólido: el volumen es el área bajo la gráfica de A(x).', { graf: 1 }, '$V = \\int_a^b A(x)\\,dx$'],
      ], 'Si el corte en $x$ tiene área $A(x)$, el volumen es $V = \\int_a^b A(x)\\,dx$.'),
      xpHaz('dibujo', 'La misma pirámide: arrastra el corte **x** hasta que la punta, de 0 a $x$, tenga volumen **2.25**, un octavo del total.', {
        dib: corta, v: { x: 6 }, metas: { x: 3 }, alto: 160,
        manijas: [{ k: 'x', min: 1, max: 6, paso: 0.5, rot: () => 'x', en: v => S1(v.x, 0, 0), de: x => (x - O1[0]) / 44 }],
        lee: v => `$\\int_0^{${v.x}} \\tfrac{t^2}{4}\\,dt = \\tfrac{${v.x}^3}{12} = ${tx(v.x ** 3 / 12)}$`,
        dice: v => (v.x === 3 ? 'Justo: con la mitad del largo, la punta tiene solo un octavo del volumen.' : `La punta tiene ${nm(v.x ** 3 / 12)}; la meta es 2.25.`) },
        'La punta hasta $x$ tiene $\\tfrac{x^3}{12}$: con la mitad del largo, solo $\\tfrac{27}{12} = 2.25$, un octavo de 18.')],
    ['Secciones con forma conocida',
      xpMira('dibujo', 'Si se conoce la **base** y la forma de los cortes, el área sale del ancho de la base.', { dib: base, v: { sq: 0, x: 0, todos: 0, forma: 0 }, alto: 250 }, [
        ['La base es un círculo de radio 2 en el piso. Sobre ella se levanta un sólido.', {}],
        ['Cada corte perpendicular al eje x es un cuadrado parado sobre la base.', { sq: 1 }],
        ['Su lado es el ancho de la base en ese x: de una orilla del círculo a la otra.', { x: 1 }, '$s = 2\\sqrt{4 - x^2}$'],
        ['El área del corte es el lado al cuadrado. En x = 1.5 el lado ya es más corto.', { x: 1.5 }, '$A(x) = s^2 = 4(4 - x^2)$'],
        ['Muchos cuadrados juntos forman el sólido. Su volumen suma esas áreas de −2 a 2.', { todos: 1, sq: 0 }, '$V = \\int_{-2}^{2} 4(4 - x^2)\\,dx = \\tfrac{128}{3}$'],
        ['Con otra forma solo cambia A: semicírculos de diámetro s dan πs²/8; triángulos de catetos s, s²/2.', { forma: 1 }, '$A = \\tfrac{\\pi s^2}{8}$'],
      ], 'El lado $s$ es todo el ancho de la base en $x$; la forma del corte da $A(x)$ y $V = \\int A(x)\\,dx$.'),
      xpHaz('dibujo', 'Sobre la misma base circular, con cortes cuadrados, arrastra **x** hasta la sección de área **12**.', {
        dib: baseHaz, v: { x: 0 }, metas: { x: 1 }, alto: 250,
        manijas: [{ k: 'x', min: 0, max: 2, paso: 0.5, rot: () => 'x', en: v => S2(v.x, 0, 0), de: x => (x - O2[0]) / 52 }],
        lee: v => `$A(${v.x}) = 4(4 - ${v.x}^2) = ${tx(4 * (4 - v.x * v.x))}$`,
        dice: v => (v.x === 1 ? 'Eso: el lado es 2√3 y su cuadrado, 12.' : `Esa sección mide ${nm(4 * (4 - v.x * v.x))}; la meta es 12.`) },
        'El área del corte es $4(4 - x^2)$, que vale 12 cuando $x^2 = 1$: en $x = 1$.')],
    ['Girar una región: discos',
      xpMira('dibujo', 'Si una región **gira** alrededor de un eje, cada corte es un disco.', { dib: copa, v: { gira: 0, disco: 0, x: 1, area: 0 }, alto: 232 }, [
        ['La región bajo y = √x, de 0 a 4, gira alrededor del eje x, como en un torno.', {}],
        ['Al girar barre un sólido redondo y acostado. El eje x queda en su centro.', { gira: 1 }],
        ['Corta perpendicular al eje: cada rebanada es un disco. Su radio es la altura de la curva.', { disco: 1, x: 2.5 }, '$R(x) = \\sqrt{x}$'],
        ['El área del disco es π por el radio al cuadrado: π(√x)² = πx.', { area: 1 }, '$A(x) = \\pi R^2 = \\pi x$'],
        ['Sumando los discos de 0 a 4 sale el volumen: π por la integral de R².', { x: 4 }, '$V = \\pi\\int_0^4 x\\,dx = 8\\pi$'],
        ['Ojo: π∫R sumaría radios, no áreas. El radio siempre va al cuadrado.', { x: 1 }, '$V = \\pi\\int_a^b R(x)^2\\,dx$'],
      ], 'Al girar sobre el eje $x$, cada corte es un disco de área $\\pi R^2$: $V = \\pi\\int_a^b R(x)^2\\,dx$.'),
      xpHaz('dibujo', 'El mismo sólido: arrastra el corte **x** hasta el disco de área **3π**.', {
        dib: copaHaz, v: { x: 0.5 }, metas: { x: 3 }, alto: 232,
        manijas: [{ k: 'x', min: 0.5, max: 4, paso: 0.5, rot: () => 'x', en: v => [P3.X(v.x), P3.Y(0)], de: x => P3.x(x) }],
        lee: v => `$R = \\sqrt{${v.x}}$, área $\\pi R^2 = ${v.x}\\pi$`,
        dice: v => (v.x === 3 ? 'Eso: R = √3 y πR² = 3π.' : `Ese disco tiene área ${nm(v.x)}π; la meta es 3π.`) },
        'El disco en $x$ tiene radio $\\sqrt{x}$ y área $\\pi x$: vale $3\\pi$ en $x = 3$.')],
    ['Girar sobre el eje y',
      xpMira('dibujo', 'Si el eje de giro es el eje $y$, los discos quedan **horizontales**.', { dib: cono, v: { gira: 0, disco: 0, y: 3 }, alto: 232 }, [
        ['La región entre la recta y = 2x, el eje y y la recta y = 4 gira sobre el eje y.', {}],
        ['Barre un cono con la punta abajo. Los cortes perpendiculares al eje y son discos horizontales.', { gira: 1 }],
        ['El radio es horizontal: la distancia de la recta al eje y, o sea la x del punto.', { disco: 1 }],
        ['Se escribe x con y: de y = 2x sale x = y/2. En y = 3 el radio es 1.5.', {}, '$R(y) = \\tfrac{y}{2}$'],
        ['El grosor es dy y y va de 0 a 4: se integra en y.', { y: 4 }, '$V = \\pi\\int_0^4 \\left(\\tfrac{y}{2}\\right)^2 dy = \\tfrac{16\\pi}{3}$'],
      ], 'Sobre el eje $y$ se rebana en $y$: el radio es la $x$ de la curva escrita con $y$, y $V = \\pi\\int x(y)^2\\,dy$.'),
      xpHaz('dibujo', 'En el mismo cono, arrastra el borde del disco que está a la altura $y = 2$ hasta su radio.', {
        dib: conoHaz, v: { R: 2.5 }, metas: { R: 1 }, alto: 232,
        manijas: [{ k: 'R', min: 0.5, max: 4, paso: 0.5, en: v => [P4.X(v.R), P4.Y(2)], de: x => P4.x(x) }],
        lee: v => `$R = ${v.R}$; la recta está en $x = \\tfrac{2}{2} = 1$`,
        dice: v => (v.R === 1 ? 'Eso: x = y/2 = 1.' : v.R === 4 ? 'Ese es 2·2: usaste la fórmula como si fuera el radio.' : 'El borde del disco debe llegar justo a la recta.') },
        'Sobre el eje $y$ el radio es $x$ escrita con $y$: $R(2) = \\tfrac{2}{2} = 1$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un tornero hace una pieza girando la curva $y = \\sqrt{3x}$ (en cm) sobre el eje $x$, de 0 a $L$. Arrastra **L** para que la pieza use **24π cm³** de madera.', {
        dib: torno, v: { L: 1 }, metas: { L: 4 }, alto: 240,
        manijas: [{ k: 'L', min: 1, max: 7, paso: 0.5, rot: () => 'L', en: v => [X5(v.L), Y5], de: x => (x - 34) / 38 }],
        lee: v => `$V = \\pi\\int_0^{${v.L}} 3x\\,dx = ${tx(1.5 * v.L * v.L)}\\pi$`,
        dice: v => (v.L === 4 ? 'Justo: π·3·16/2 = 24π cm³.' : `La pieza usa ${nm(1.5 * v.L * v.L)}π cm³; la meta es 24π.`) },
        'Los discos tienen radio $\\sqrt{3x}$ y área $3\\pi x$: $V = \\tfrac{3\\pi L^2}{2} = 24\\pi$ con $L = 4$.')],
  ], 'El volumen suma los cortes: $V = \\int A(x)\\,dx$. Si el sólido gira, cada corte es un disco $\\pi R^2$, con $R$ medido desde el eje.');
}
