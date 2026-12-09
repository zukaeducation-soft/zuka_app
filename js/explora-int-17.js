// Cálculo Integral · explicación de int-17 «Área entre curvas» (spec 2026-12-07-curso-calculo-integral). Intuición primero: lo que
// queda entre dos curvas es el área de la de arriba menos la de la de abajo, o franjas de alto «arriba − abajo»; la región se cierra
// donde las curvas se cortan; si se cruzan hay que partir; y con franjas acostadas, derecha menos izquierda. Los ejemplos no son
// los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const tx = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d);
  // Región entre F y G de a a b, cualquiera que vaya arriba.
  const entre = (K, P, F, G, a, b, cls = 'fa') => INTK.area(K, P, x => Math.max(F(x), G(x)), a, b, cls, x => Math.min(F(x), G(x)), 60);
  // Curva acostada x = g(y), recortada al cuadro, y la región entre dos de ellas (franjas horizontales).
  const curvaY = (K, P, g, cls) => {
    const out = []; let cur = [];
    for (let i = 0; i <= 100; i++) { const y = P.y0 + (P.y1 - P.y0) * i / 100, x = g(y); if (x >= P.x0 && x <= P.x1) cur.push([P.X(x), P.Y(y)]); else { if (cur.length > 1) out.push(cur); cur = []; } }
    if (cur.length > 1) out.push(cur);
    return out.map(t => K.pl(t, cls)).join('');
  };
  const entreY = (K, P, R, L, c, d, cls = 'fa') => {
    if (!(d - c > 1e-9)) return '';
    const cx = x => Math.min(P.x1, Math.max(P.x0, x)), a = [], b = [];
    for (let i = 0; i <= 50; i++) { const y = c + (d - c) * i / 50; a.push([P.X(cx(Math.max(R(y), L(y)))), P.Y(y)]); b.push([P.X(cx(Math.min(R(y), L(y)))), P.Y(y)]); }
    return K.p([...a, ...b.reverse()], cls);
  };

  // 1 · arriba menos abajo
  const f1 = x => 4 + x - x * x / 4, g1 = x => 1 + x * x / 8, P1 = INTK.plano({ x0: -0.3, x1: 4.4, y0: -0.4, y1: 5.6 }, { x: 34, y: 34, w: 280, h: 186 });
  const resta = (v, K) => {
    let h = INTK.ejes(K, P1, { dx: 1, dy: 1 }) + K.f(v.u, INTK.area(K, P1, f1, 0, 4, 'fa')) + K.f(v.w, INTK.area(K, P1, g1, 0, 4, 'ff'))
      + K.f(v.e, INTK.area(K, P1, f1, 0, 4, 'fn', g1));
    if (v.n >= 1) {
      const n = Math.round(v.n), dx = 4 / n;
      for (let i = 0; i < n; i++) { const m = (i + 0.5) * dx; h += K.r(P1.X(i * dx), P1.Y(f1(m)), P1.X(dx) - P1.X(0), P1.Y(g1(m)) - P1.Y(f1(m)), 'fa', 0); }
    }
    h += INTK.curva(K, P1, f1, 'la gr', 0, 4) + INTK.curva(K, P1, g1, 'lg gr', 0, 4) + K.t(P1.X(4) + 4, P1.Y(f1(4)) - 4, 'f', 's ta', 'start') + K.t(P1.X(4) + 4, P1.Y(g1(4)) + 4, 'g', 's tg', 'start');
    h += K.f(v.fr, K.r(P1.X(v.x - 0.12), P1.Y(f1(v.x)), P1.X(0.24) - P1.X(0), P1.Y(g1(v.x)) - P1.Y(f1(v.x)), 'fo', 0)
      + K.t(332, 18, `alto = f − g = ${nm(f1(v.x) - g1(v.x), 1)}`, 's to', 'end'));
    return h;
  };
  const f1b = x => 2.5 + x - x * x / 4, P1b = INTK.plano({ x0: -0.3, x1: 4.4, y0: -0.4, y1: 4.6 }, { x: 34, y: 30, w: 280, h: 150 });

  // 2 · los límites son los cortes
  const f2 = x => x + 4, g2 = x => x * x / 2, P2 = INTK.plano({ x0: -3, x1: 5, y0: -1, y1: 13 }, { x: 34, y: 30, w: 280, h: 196 });
  const cortes = (v, K) => INTK.ejes(K, P2, { dx: 1, dy: 2 }) + K.f(v.reg, entre(K, P2, f2, g2, v.a, v.b)) + INTK.curva(K, P2, f2, 'la gr') + INTK.curva(K, P2, g2, 'lg gr')
    + K.t(P2.X(0.4), P2.Y(6.6), 'y = x + 4', 's ta', 'start') + K.t(P2.X(3.2), P2.Y(11), 'y = x²/2', 's tg', 'end')
    + K.f(v.pts, K.c(P2.X(-2), P2.Y(2), 5, 'fo') + K.c(P2.X(4), P2.Y(8), 5, 'fo'))
    + K.f(v.eq, K.t(8, 18, 'x²/2 = x + 4  →  x = −2  y  x = 4', 's to', 'start'));
  const f2b = x => x + 6, g2b = x => x * x, P2b = INTK.plano({ x0: -3.3, x1: 4.3, y0: -1, y1: 13 }, { x: 34, y: 26, w: 280, h: 196 });

  // 3 · cuando se cruzan
  const f3 = () => 3, g3 = x => x, P3 = INTK.plano({ x0: -0.3, x1: 4.4, y0: -0.5, y1: 4.6 }, { x: 34, y: 40, w: 280, h: 176 });
  const cruzan = (v, K) => {
    let h = INTK.ejes(K, P3, { dx: 1, dy: 1 });
    h += K.f(1 - v.col, entre(K, P3, f3, g3, 0, 4, 'fn')) + K.f(v.col, entre(K, P3, f3, g3, 0, 3, 'fa') + entre(K, P3, f3, g3, 3, 4, v.neto > 0.5 ? 'ff' : 'fg'));
    h += INTK.curva(K, P3, f3, 'la gr', 0, 4) + INTK.curva(K, P3, g3, 'lg gr', 0, 4) + K.t(P3.X(0.1), P3.Y(3) - 8, 'y = 3', 's ta', 'start') + K.t(P3.X(4.2), P3.Y(4) + 4, 'y = x', 's tg', 'end');
    h += K.f(v.neto, K.t(P3.X(1), P3.Y(1.8), '+4.5', 'ta') + K.t(P3.X(3.62), P3.Y(2.3), '−0.5', 's tf'));
    h += K.f(v.cut, K.l(P3.X(3), P3.Y(P3.y0), P3.X(3), P3.Y(P3.y1), 'lo gr d') + K.t(P3.X(3), 30, 'se parte en x = 3', 's to'));
    return h;
  };
  const f3b = x => 6 - x, g3b = x => 2 * x, P3b = INTK.plano({ x0: -0.3, x1: 4.4, y0: -0.5, y1: 8.6 }, { x: 34, y: 30, w: 280, h: 176 });

  // 4 · franjas acostadas: x = y² − 2y y x = y
  const R4 = y => y, L4 = y => y * y - 2 * y, P4 = INTK.plano({ x0: -1.5, x1: 4, y0: -1, y1: 4 }, { x: 34, y: 28, w: 280, h: 200 });
  const acostadas = (v, K) => {
    let h = INTK.ejes(K, P4, { dx: 1, dy: 1 }) + entreY(K, P4, R4, L4, 0, 3, 'fn');
    if (v.vert > 0.01) for (const x of [-0.6, 1.6]) {
      const r = Math.sqrt(x + 1), y0 = x < 0 ? 1 - r : x, y1 = 1 + r;
      h += K.f(v.vert, K.r(P4.X(x - 0.1), P4.Y(y1), P4.X(0.2) - P4.X(0), P4.Y(y0) - P4.Y(y1), 'fo', 0));
    }
    h += K.f(v.vert, K.l(P4.X(0), P4.Y(-0.8), P4.X(0), P4.Y(3.8), 'lf gr d') + K.t(P4.X(0) - 6, P4.Y(3.3), 'aquí cambia', 's tf', 'end'));
    h += K.f(v.hor, K.r(P4.X(L4(v.k)), P4.Y(v.k + 0.08), P4.X(R4(v.k)) - P4.X(L4(v.k)), P4.Y(v.k - 0.08) - P4.Y(v.k + 0.08), 'fa', 0)
      + K.t(332, 18, `largo = ${nm(R4(v.k) - L4(v.k), 2)}`, 's ta', 'end'));
    h += curvaY(K, P4, R4, 'la gr') + curvaY(K, P4, L4, 'lg gr') + K.t(P4.X(2.6), P4.Y(3.4), 'x = y', 's ta', 'end') + K.t(P4.X(-1.45), P4.Y(2.4), 'x = y² − 2y', 's tg', 'start');
    h += K.f(v.d, K.c(P4.X(0), P4.Y(0), 5, 'fo') + K.c(P4.X(3), P4.Y(3), 5, 'fo') + K.t(P4.X(3) - 8, P4.Y(3) + 4, 'y = 3', 's to', 'end') + K.t(P4.X(0) + 8, P4.Y(0) + 16, 'y = 0', 's to', 'start'));
    return h;
  };
  const R4b = y => 2 - y, L4b = y => y * y, P4b = INTK.plano({ x0: -1, x1: 5, y0: -3.4, y1: 3.4 }, { x: 34, y: 26, w: 280, h: 196 });

  // Problema: la sección del canal
  const P5 = INTK.plano({ x0: -4.4, x1: 4.4, y0: -0.6, y1: 9 }, { x: 34, y: 30, w: 280, h: 186 }), fondo = x => x * x / 2;
  const seccion = h => 4 / 3 * h * Math.sqrt(2 * h);
  const canal = (v, K) => {
    const w = Math.sqrt(2 * v.h);
    return INTK.ejes(K, P5, { dx: 1, dy: 1 }) + INTK.area(K, P5, () => v.h, -w, w, 'fa', fondo) + INTK.curva(K, P5, fondo, 'lg gr')
      + K.l(P5.X(-w), P5.Y(v.h), P5.X(w), P5.Y(v.h), 'la gr') + K.t(8, 18, 'meta: sección de 18 m²', 's ta', 'start') + K.t(P5.X(4.3), P5.Y(3), 'y = x²/2', 's tg', 'end');
  };

  xpLec('int-17', [
    ['Arriba menos abajo',
      xpMira('dibujo', 'Lo que queda **entre** dos curvas se mide con la de arriba menos la de abajo.', { dib: resta, v: { u: 0, w: 0, e: 0, n: 0, x: 1.5, fr: 0 }, alto: 232 }, [
        ['Dos curvas sobre [0, 4]: f arriba y g abajo. Queremos el área de lo que queda entre ellas.', {}],
        ['Bajo la curva de arriba hay un área: la integral de f.', { u: 1 }, '$\\int_0^4 f(x)\\,dx$'],
        ['Le quitamos el área bajo la de abajo. Lo que sobra es justo la región entre las dos.', { w: 1 }, '$\\int_0^4 f\\,dx - \\int_0^4 g\\,dx$'],
        ['Mírala en franjas: cada una va de g hasta f. Su alto es f(x) − g(x).', { u: 0, w: 0, e: 1, fr: 1 }],
        ['La franja se mueve y su alto cambia, pero siempre es arriba menos abajo.', { x: 3 }],
        ['Sumando franjas cada vez más finas sale una sola integral.', { fr: 0, n: 16 }, '$A = \\int_a^b \\big(f(x) - g(x)\\big)\\,dx$'],
      ], 'El área entre dos curvas es $\\int_a^b (\\text{arriba} - \\text{abajo})\\,dx$.'),
      xpHaz('dibujo', 'Las dos curvas van «paralelas»: la de abajo es la de arriba menos 2. Elige el **área entre ellas** en $[0, 4]$.', {
        dib: (v, K) => INTK.ejes(K, P1b, { dx: 1, dy: 1 }) + INTK.area(K, P1b, f1b, 0, 4, 'fa', x => f1b(x) - 2) + INTK.curva(K, P1b, f1b, 'la gr', 0, 4) + INTK.curva(K, P1b, x => f1b(x) - 2, 'lg gr', 0, 4)
          + K.t(332, 18, `tu área: ${v.A}`, 's ta', 'end'),
        v: { A: 0 }, metas: { A: 8 }, alto: 250,
        manijas: [{ k: 'A', min: 0, max: 12, paso: 1, et: 'área entre las curvas' }],
        lee: v => `Tu valor: $A = ${v.A}$`,
        dice: v => (v.A === 8 ? 'Eso: cada franja mide 2 de alto y hay 4 de ancho.' : 'Mira el alto de cada franja: arriba menos abajo, en todo el intervalo.') },
        'Cada franja mide $f - (f - 2) = 2$ de alto: $A = \\int_0^4 2\\,dx = 8$, aunque las curvas se doblen.')],
    ['Dónde empieza y dónde termina',
      xpMira('dibujo', 'Si nadie da los límites, la región se cierra sola: donde las curvas **se cortan**.', { dib: cortes, v: { a: -3, b: 5, reg: 0, pts: 0, eq: 0 }, alto: 240 }, [
        ['Una recta y una parábola. ¿Dónde empieza y dónde termina la región que encierran?', {}],
        ['Si pintamos desde un punto cualquiera, se pinta también por fuera: la región no se cierra ahí.', { reg: 1 }],
        ['La región se cierra justo donde las curvas se cortan: ahí la franja mide cero.', { a: -2, b: 4, pts: 1 }],
        ['Para hallar los cortes se igualan las fórmulas y se resuelve la ecuación.', { eq: 1 }, '$\\tfrac{x^2}{2} = x + 4 \\Rightarrow x^2 - 2x - 8 = 0$'],
        ['Sale (x + 2)(x − 4) = 0: los límites son −2 y 4, y en medio va arriba la recta.', {}, '$A = \\int_{-2}^{4} \\big(x + 4 - \\tfrac{x^2}{2}\\big)\\,dx = 18$'],
      ], 'Los límites de una región encerrada son las $x$ donde las curvas se cortan: se igualan las fórmulas.'),
      xpHaz('dibujo', 'Arrastra **a** y **b** a los límites de la región entre $y = x^2$ y $y = x + 6$.', {
        dib: (v, K) => INTK.ejes(K, P2b, { dx: 1, dy: 2 }) + entre(K, P2b, f2b, g2b, Math.min(v.a, v.b), Math.max(v.a, v.b)) + INTK.curva(K, P2b, f2b, 'la gr') + INTK.curva(K, P2b, g2b, 'lg gr')
          + K.t(8, 16, 'y = x + 6', 's ta', 'start') + K.t(96, 16, 'y = x²', 's tg', 'start'),
        v: { a: -3, b: 4 }, metas: { a: -2, b: 3 }, alto: 246,
        manijas: ['a', 'b'].map(k => ({ k, min: -3, max: 4, paso: 0.5, rot: () => k, en: v => [P2b.X(v[k]), P2b.Y(0)], de: x => P2b.x(x) })),
        lee: v => `$a = ${v.a}$, $b = ${v.b}$`,
        dice: v => (v.a === -2 && v.b === 3 ? 'Eso: ahí la recta y la parábola se encuentran.' : 'Busca donde x² = x + 6: la región debe cerrarse en los dos extremos.') },
        '$x^2 = x + 6$ da $(x + 2)(x - 3) = 0$: los límites son $-2$ y $3$.')],
    ['Cuando se cruzan',
      xpMira('dibujo', 'Si las curvas **cambian de lugar**, una sola integral resta un pedazo del otro.', { dib: cruzan, v: { col: 0, neto: 0, cut: 0 }, alto: 236 }, [
        ['La recta y = x cruza a la recta y = 3 en x = 3. ¿Cuál va arriba?', {}],
        ['Antes del cruce manda y = 3; después manda y = x. Arriba y abajo cambian de lugar.', { col: 1 }],
        ['Una sola integral de 3 − x cuenta el pedazo de la derecha como negativo: da 4.5 − 0.5 = 4.', { neto: 1 }, '$\\int_0^4 (3 - x)\\,dx = 4$'],
        ['Pero el área no tiene signo. Hay que partir en el cruce.', { neto: 0, cut: 1 }],
        ['Cada pedazo resta arriba menos abajo, y los dos suman: 4.5 + 0.5 = 5.', {}, '$\\int_0^3 (3 - x)\\,dx + \\int_3^4 (x - 3)\\,dx = 5$'],
      ], 'Si las curvas se cruzan, se parte en el cruce y se suman los pedazos, cada uno con arriba menos abajo.'),
      xpHaz('dibujo', 'Entre $y = 6 - x$ y $y = 2x$, en $[0, 4]$, las rectas se cruzan. Arrastra **c** a donde hay que partir la integral.', {
        dib: (v, K) => INTK.ejes(K, P3b, { dx: 1, dy: 2 }) + entre(K, P3b, f3b, g3b, 0, v.c, 'fa') + entre(K, P3b, f3b, g3b, v.c, 4, 'fg') + INTK.curva(K, P3b, f3b, 'la gr', 0, 4) + INTK.curva(K, P3b, g3b, 'lg gr', 0, 4)
          + K.l(P3b.X(v.c), P3b.Y(P3b.y0), P3b.X(v.c), P3b.Y(P3b.y1), 'lo gr d') + K.t(8, 16, 'y = 6 − x', 's ta', 'start') + K.t(96, 16, 'y = 2x', 's tg', 'start'),
        v: { c: 4 }, metas: { c: 2 }, alto: 236,
        manijas: [{ k: 'c', min: 0, max: 4, paso: 0.5, rot: () => 'c', en: v => [P3b.X(v.c), P3b.Y(0)], de: x => P3b.x(x) }],
        lee: v => `$c = ${v.c}$`,
        dice: v => (v.c === 2 ? 'Eso: en x = 2 las rectas se cortan y cambian de lugar.' : v.c < 2 ? 'Ahí todavía va arriba y = 6 − x.' : 'Ahí y = 2x ya pasó arriba: el cruce quedó antes.') },
        '$6 - x = 2x$ da $x = 2$: antes manda $6 - x$ y después $2x$.')],
    ['Franjas acostadas',
      xpMira('dibujo', 'Si las curvas vienen como $x$ en función de $y$, conviene **acostar** las franjas.', { dib: acostadas, v: { vert: 0, hor: 0, k: 1.5, d: 0 }, alto: 240 }, [
        ['Aquí las curvas son x = y y x = y² − 2y: una recta y una parábola acostada.', {}],
        ['Con franjas verticales, el borde de abajo cambia en x = 0: harían falta dos integrales.', { vert: 1 }],
        ['Mejor acostar las franjas: cada una va de la curva de la izquierda a la de la derecha.', { vert: 0, hor: 1 }],
        ['Su largo es derecha menos izquierda: y − (y² − 2y). Ahora se suma subiendo en y.', { k: 2.5 }, '$\\text{largo} = y - (y^2 - 2y) = 3y - y^2$'],
        ['Los límites son las alturas de los cortes: y = 0 y y = 3.', { d: 1 }, '$A = \\int_0^3 (3y - y^2)\\,dy = \\tfrac{9}{2}$'],
      ], 'Con franjas horizontales: $A = \\int_c^d (\\text{derecha} - \\text{izquierda})\\,dy$, entre las alturas de los cortes.'),
      xpHaz('dibujo', 'Entre $x = y^2$ y $x = 2 - y$, con franjas acostadas: arrastra **c** y **d** por el eje $y$ a los límites.', {
        dib: (v, K) => INTK.ejes(K, P4b, { dx: 1, dy: 1 }) + entreY(K, P4b, R4b, L4b, Math.min(v.c, v.d), Math.max(v.c, v.d)) + curvaY(K, P4b, R4b, 'la gr') + curvaY(K, P4b, L4b, 'lg gr')
          + K.t(8, 16, 'x = 2 − y', 's ta', 'start') + K.t(96, 16, 'x = y²', 's tg', 'start'),
        v: { c: -3, d: 3 }, metas: { c: -2, d: 1 }, alto: 236,
        manijas: ['c', 'd'].map(k => ({ k, min: -3, max: 3, paso: 0.5, rot: () => k, en: v => [P4b.X(0), P4b.Y(v[k])], de: (x, y) => P4b.y(y) })),
        lee: v => `$c = ${v.c}$, $d = ${v.d}$`,
        dice: v => (v.c === -2 && v.d === 1 ? 'Eso: a esas alturas la parábola y la recta se cortan.' : 'Los límites son las alturas y donde y² = 2 − y.') },
        '$y^2 = 2 - y$ da $(y + 2)(y - 1) = 0$: de $y = -2$ a $y = 1$, con la recta a la derecha.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un canal tiene el fondo $y = \\tfrac{x^2}{2}$ (en metros) y el agua llega a la altura $h$. Arrastra la superficie hasta que la **sección mojada** mida 18 m².', {
        dib: canal, v: { h: 8 }, metas: { h: 4.5 }, alto: 236,
        manijas: [{ k: 'h', min: 0.5, max: 8, paso: 0.5, rot: () => 'h', en: v => [P5.X(0), P5.Y(v.h)], de: (x, y) => P5.y(y) }],
        lee: v => `$A(${v.h}) = \\int_{-${tx(Math.sqrt(2 * v.h))}}^{${tx(Math.sqrt(2 * v.h))}} \\big(${v.h} - \\tfrac{x^2}{2}\\big)\\,dx = ${tx(seccion(v.h))}$`,
        dice: v => (v.h === 4.5 ? 'Eso: el agua toca las paredes en x = ±3 y la sección mide 18 m².' : `La sección mide ${nm(seccion(v.h), 1)} m²; la meta es 18.`) },
        'Con $h = 4.5$ el agua toca el fondo en $x = \\pm 3$: $\\int_{-3}^{3} \\big(4.5 - \\tfrac{x^2}{2}\\big)\\,dx = 18$.')],
  ], 'El área entre curvas es arriba menos abajo entre los cortes; si se cruzan, se parte; y a veces conviene integrar en $y$.');
}
