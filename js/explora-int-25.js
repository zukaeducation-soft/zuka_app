// Cálculo Integral · explicación de int-25 «Trabajo y resortes» (spec 2026-12-07-curso-calculo-integral). Intuición primero: el
// trabajo de una fuerza constante es un rectángulo bajo su gráfica; si la fuerza cambia, se suman rectángulos delgados y queda una
// integral. Ley de Hooke con x medido desde la longitud natural, el triángulo ½kx² y los cables que se enrollan. Los ejemplos no
// son los de los ejercicios.
{
  const N = (v, d = 2) => INTK.num(v, d);
  const T = v => String(Math.round(v * 1e6) / 1e6);
  const resorte = (K, x0, x1, y, cls = 'la gr', vueltas = 9, amp = 7) => {
    const q = [[x0, y], [x0 + 6, y]], w = x1 - x0 - 12;
    for (let i = 0; i < vueltas * 2; i++) q.push([x0 + 6 + w * (i + 0.5) / (vueltas * 2), y + (i % 2 ? amp : -amp)]);
    q.push([x1 - 6, y], [x1, y]);
    return K.pl(q, cls);
  };
  const pared = (K, x, y0, y1) => { let h = K.l(x, y0, x, y1, 'lm gr'); for (let y = y0 + 4; y < y1; y += 8) h += K.l(x - 6, y + 6, x, y, 'lm'); return h; };

  // 1 · fuerza constante y fuerza que cambia
  const P1 = INTK.plano({ x0: 0, x1: 4.6, y0: 0, y1: 60 }, { x: 44, y: 52, w: 248, h: 150 });
  const F1 = x => 10 + 2.5 * x * x;
  const fuerza = (v, K) => {
    const n = Math.round(v.n), cx = P1.X(v.d);
    let h = K.l(P1.X(0), 38, P1.X(4.6), 38, 'lm') + K.r(cx - 22, 20, 22, 18, 'fk', 2) + K.ar(cx - 46, 29, cx - 24, 29, 'lo gr');
    h += INTK.ejes(K, P1, { dx: 1, dy: 10, etx: 'x (m)', ety: 'F (N)' });
    h += K.f(1 - v.var, INTK.curva(K, P1, () => 50, 'la gr', 0, 4) + K.f(v.area, INTK.area(K, P1, () => 50, 0, v.d, 'fa')
      + K.t(P1.X(v.d / 2), P1.Y(25), `${N(50 * v.d, 0)} J`, 'ta')));
    h += K.f(v.var, (n > 0 ? INTK.rects(K, P1, F1, 0, 4, n, 'izq', 'fa') : INTK.area(K, P1, F1, 0, 4, 'fa')) + INTK.curva(K, P1, F1, 'la gr', 0, 4)
      + (n > 0 ? K.t(332, 14, `${n} tramos: ${N(INTK.suma(F1, 0, 4, n, 'izq'), 1)} J`, 's to', 'end') : K.t(332, 14, '∫₀⁴ F(x) dx ≈ 93.3 J', 's to', 'end')));
    return h;
  };
  const PH1 = INTK.plano({ x0: 0, x1: 6.5, y0: 0, y1: 14 }, { x: 44, y: 26, w: 248, h: 160 });
  const F1h = x => 12 - 2 * x, W1h = d => 12 * d - d * d;

  // 2 · ley de Hooke
  const E2 = 900;    // píxeles por metro
  const hooke = (v, K) => {
    const x0 = 30, L0 = 0.2, xe = v.x;
    let h = pared(K, x0, 14, 58) + K.l(x0, 70, x0 + L0 * E2, 70, 'lm d') + K.t(x0 + L0 * E2 / 2, 66, 'natural: 0.20 m', 's tm')
      + resorte(K, x0, x0 + (L0 + xe) * E2, 36) + K.c(x0 + (L0 + xe) * E2 + 6, 36, 6, 'fk');
    if (xe > 0.001) h += K.l(x0 + L0 * E2, 46, x0 + L0 * E2, 84, 'lm d') + K.cota(x0 + L0 * E2, 84, x0 + (L0 + xe) * E2, 84, `x = ${N(xe)}`, 's to')
      + K.ar(x0 + (L0 + xe) * E2 + 4, 52, x0 + L0 * E2 + 10, 52, 'lf gr') + K.t(x0 + (L0 + xe) * E2 + 16, 56, `${N(200 * xe, 1)} N`, 's tf', 'start');
    const P = INTK.plano({ x0: 0, x1: 0.12, y0: 0, y1: 26 }, { x: 60, y: 122, w: 228, h: 90 });
    h += K.f(v.graf, INTK.ejes(K, P, { dx: 0.04, dy: 10, etx: 'x (m)', ety: 'F (N)' }) + INTK.curva(K, P, t => 200 * t, 'la gr', 0, 0.12) + K.c(P.X(xe), P.Y(200 * xe), 4, 'fk'));
    h += K.f(v.dato, K.t(332, 14, '8 N lo sostienen en 0.24 m', 's ta', 'end'));
    h += K.f(v.mal, K.t(332, 112, '8 ÷ 0.24 ≈ 33: k equivocado', 's tf', 'end'));
    return h;
  };
  const PH2 = INTK.plano({ x0: 0, x1: 0.07, y0: 0, y1: 20 }, { x: 54, y: 30, w: 236, h: 110 });

  // 3 · el trabajo de un resorte: triángulo y trapecio bajo F = kx
  const P3 = INTK.plano({ x0: 0, x1: 0.24, y0: 0, y1: 50 }, { x: 48, y: 30, w: 244, h: 170 });
  const tri = (v, K) => {
    const F = t => 200 * t;
    let h = INTK.ejes(K, P3, { dx: 0.05, dy: 10, etx: 'x (m)', ety: 'F (N)' }) + INTK.curva(K, P3, F, 'la gr', 0, 0.24);
    h += INTK.area(K, P3, F, 0, v.b1, 'fa');
    if (v.b2 > 0.101) h += INTK.area(K, P3, F, 0.1, v.b2, 'fo') + K.t(P3.X(0.15), P3.Y(10), `${N(100 * (v.b2 ** 2 - 0.01), 2)} J`, 'to');
    if (v.b1 > 0.02) h += K.t(P3.X(v.b1 * 2 / 3), P3.Y(200 * v.b1 / 4), `${N(100 * v.b1 * v.b1, 2)} J`, 's ta');
    return h + K.f(v.k, K.t(8, 16, 'F = kx con k = 200 N/m', 's ta', 'start'));
  };

  // 4 · el cable que se enrolla
  const P4 = INTK.plano({ x0: 0, x1: 10, y0: 0, y1: 60 }, { x: 118, y: 30, w: 174, h: 160 });
  const cable = (v, K) => {
    const e = 15, colg = (10 - v.y) * e, F = y => 4 * (10 - y) + 20 * v.carga;
    let h = K.r(8, 16, 26, 180, 'fn', 0) + K.l(8, 16, 68, 16, 'lm gr') + K.c(56, 26, 10, 'fk') + K.c(56, 26, 3, 'fn') + K.l(66, 26, 66, 26 + colg, 'la gr');
    h += v.carga > 0.5 ? K.r(58, 26 + colg, 16, 12, 'fk', 2) + K.t(78, 36 + colg, '20 N', 's tm', 'start') : K.c(66, 28 + colg, 3, 'fk');
    h += K.t(78, 22 + colg / 2 + 13, `${N(10 - v.y, 1)} m`, 's tm', 'start');
    h += K.f(v.graf, INTK.ejes(K, P4, { dx: 2, dy: 20, etx: 'y (m)', ety: 'F (N)' }) + INTK.curva(K, P4, F, 'la gr', 0, 10)
      + INTK.area(K, P4, F, 0, v.area * 10, 'fa') + K.c(P4.X(v.y), P4.Y(F(v.y)), 4, 'fk'));
    return h;
  };

  // Problema: la grúa
  const grua = (v, K) => {
    const P = INTK.plano({ x0: 0, x1: 30, y0: 0, y1: 360 }, { x: 46, y: 26, w: 246, h: 140 });
    let h = INTK.ejes(K, P, { dx: 10, dy: 100, etx: 'y (m)', ety: 'F (N)' }) + INTK.curva(K, P, y => 5 * (30 - y) + 200, 'la gr', 0, 30);
    h += INTK.area(K, P, y => 5 * (30 - y) + 200, 0, 30, 'fn') + K.l(P.X(0), P.Y(200), P.X(30), P.Y(200), 'lm d') + K.t(P.X(15), P.Y(200) + 16, 'carga: 200 N', 's tm');
    return h + K.t(P.X(2), P.Y(330), 'cable que cuelga + carga', 's ta', 'start');
  };

  xpLec('int-25', [
    ['Fuerza constante, fuerza que cambia',
      xpMira('dibujo', 'El **trabajo** de una fuerza es un área bajo su gráfica.', { dib: fuerza, v: { d: 1, n: 0, var: 0, area: 0 }, alto: 228 }, [
        ['Empujas una caja con 50 N que no cambian a lo largo de 4 m. El trabajo es fuerza por distancia.', { d: 4 }, '$W = F \\cdot d = 50 \\cdot 4 = 200$ J'],
        ['En la gráfica de fuerza contra posición, ese trabajo es el área del rectángulo: 50 de alto, 4 de base.', { area: 1 }],
        ['Si la fuerza cambia con x, no hay un solo F. Partimos el camino en tramos cortos de ancho Δx.', { var: 1, n: 4 }],
        ['En cada tramo la fuerza casi no cambia: su trabajo es F(xᵢ)·Δx, un rectángulo delgado.', { n: 8 }, '$W \\approx \\sum F(x_i)\\,\\Delta x$'],
        ['Con tramos cada vez más finos, la suma se vuelve una integral: el área bajo la curva de la fuerza.', { n: 0 }, '$W = \\int_a^b F(x)\\,dx$'],
      ], 'Con fuerza constante $W = F \\cdot d$; si cambia, $W = \\int_a^b F(x)\\,dx$, el área bajo la fuerza.'),
      xpHaz('dibujo', 'Una cuerda tira de un trineo con $F(x) = 12 - 2x$ N. Arrastra **d** hasta donde el trabajo desde $x = 0$ es $20$ J.', {
        dib: (v, K) => INTK.ejes(K, PH1, { dx: 1, dy: 2, rejilla: true, etx: 'x (m)', ety: 'F (N)' }) + INTK.area(K, PH1, F1h, 0, v.d, 'fa') + INTK.curva(K, PH1, F1h, 'la gr', 0, 6) + K.t(8, 14, 'meta: W = 20 J', 's ta', 'start'),
        v: { d: 0.5 }, metas: { d: 2 }, alto: 226,
        manijas: [{ k: 'd', min: 0.5, max: 6, paso: 0.5, en: v => [PH1.X(v.d), PH1.Y(0)], de: x => PH1.x(x) }],
        lee: v => `$W = \\int_0^{${v.d}} (12 - 2x)\\,dx = ${T(W1h(v.d))}$ J`,
        dice: v => (v.d === 2 ? 'Justo: un trapecio de bases 12 y 8 y ancho 2 da 20 J.' : W1h(v.d) < 20 ? `El área va en ${N(W1h(v.d))} J; falta.` : `El área ya es ${N(W1h(v.d))} J; te pasaste.`) },
        'De 0 a 2 m la fuerza baja de 12 a 8 N: $\\int_0^2 (12 - 2x)\\,dx = 24 - 4 = 20$ J.')],
    ['La ley de Hooke',
      xpMira('dibujo', 'Un resorte tira más cuanto más lo estiras: **F = kx**.', { dib: hooke, v: { x: 0, graf: 0, dato: 0, mal: 0 }, alto: 226 }, [
        ['Suelto, el resorte tiene su longitud natural: 0.20 m. Ahí no hace fuerza.', { x: 0 }],
        ['Si lo estiras x metros más allá de esa longitud, tira de vuelta con una fuerza proporcional a x.', { x: 0.04 }, '$F = kx$'],
        ['Al doble de estiramiento, el doble de fuerza: la gráfica de F contra x es una recta que sale del origen.', { x: 0.08, graf: 1 }],
        ['Un dato basta para hallar k: si 8 N lo sostienen en 0.24 m, se estiró 0.24 − 0.20 = 0.04 m.', { x: 0.04, dato: 1 }, '$k = \\tfrac{8}{0.04} = 200$ N/m'],
        ['Ojo: x se mide desde la longitud natural, no desde cero. Dividir entre 0.24 da un k equivocado.', { mal: 1 }],
      ], 'Ley de Hooke: $F = kx$, con $x$ medido desde la longitud natural.'),
      xpHaz('dibujo', 'Un resorte mide 0.30 m suelto y 15 N lo mantienen en 0.35 m. Elige $k$ para que la recta $F = kx$ pase por el dato.', {
        dib: (v, K) => INTK.ejes(K, PH2, { dx: 0.01, dy: 5, etx: 'x (m)', ety: 'F (N)' }) + INTK.curva(K, PH2, t => v.k * t, 'la gr', 0, 0.07) + K.t(332, 14, 'dato: 15 N en 0.35 m', 's ta', 'end'),
        v: { k: 100 }, metas: { k: 300 }, alto: 210,
        manijas: [{ k: 'k', min: 100, max: 600, paso: 50, et: 'constante k (N/m)' }],
        lee: v => `Con $k = ${v.k}$ y $x = 0.05$ m: $F = ${T(v.k * 0.05)}$ N`,
        dice: v => (v.k === 300 ? 'Eso: se estiró 0.05 m y 15 ÷ 0.05 = 300.' : 'Resta la longitud natural: ¿cuánto se estiró?') },
        'Se estiró $0.35 - 0.30 = 0.05$ m, así que $k = \\tfrac{15}{0.05} = 300$ N/m.')],
    ['El trabajo de un resorte',
      xpMira('dibujo', 'Bajo la recta **F = kx** el trabajo es un triángulo, o un trapecio.', { dib: tri, v: { b1: 0, b2: 0, k: 0 }, alto: 222 }, [
        ['Para estirar el resorte hay que vencer F = kx, que crece con x. Usemos k = 200 N/m.', { k: 1 }],
        ['De 0 a x el trabajo es el área del triángulo: la mitad de la base por la altura kx.', { b1: 0.06 }, '$W = \\int_0^x kt\\,dt = \\tfrac{1}{2}kx^2$'],
        ['Estirarlo los primeros 0.1 m cuesta 1 J.', { b1: 0.1 }, '$\\tfrac{1}{2} \\cdot 200 \\cdot 0.1^2 = 1$ J'],
        ['Los siguientes 0.1 m cuestan 3 J: la fuerza ya es mayor. El trabajo no es proporcional a lo estirado.', { b2: 0.2 }, '$\\int_{0.1}^{0.2} 200x\\,dx = 100(0.04 - 0.01) = 3$ J'],
        ['Entre dos estiramientos a y b, medidos desde la longitud natural, el trabajo es un trapecio.', { b2: 0.2 }, '$W = \\tfrac{k}{2}\\left(b^2 - a^2\\right)$'],
      ], 'Estirar de $a$ a $b$ (desde la longitud natural) cuesta $\\tfrac{k}{2}(b^2 - a^2)$.'),
      xpHaz('dibujo', 'Con $k = 400$ N/m, ¿cuánto trabajo cuesta estirar el resorte de $x = 0.1$ m a $x = 0.2$ m? Elige el valor.', {
        dib: (v, K) => { const P = INTK.plano({ x0: 0, x1: 0.24, y0: 0, y1: 90 }, { x: 48, y: 26, w: 244, h: 120 }), F = t => 400 * t; return INTK.ejes(K, P, { dx: 0.05, dy: 20, etx: 'x (m)', ety: 'F (N)' }) + INTK.curva(K, P, F, 'la gr', 0, 0.24) + INTK.area(K, P, F, 0.1, 0.2, 'fa'); },
        v: { w: 0 }, metas: { w: 6 }, alto: 206,
        manijas: [{ k: 'w', min: 0, max: 10, paso: 1, et: 'trabajo (J)' }],
        lee: v => `Tu valor: $W = ${v.w}$ J`,
        dice: v => (v.w === 6 ? 'Eso: 200(0.04 − 0.01) = 6 J.' : v.w === 8 ? 'Eso es de 0 a 0.2 m; quita el triángulo de 0 a 0.1.' : v.w === 2 ? 'Eso es el primer tramo, de 0 a 0.1 m.' : 'Calcula el área del trapecio entre 0.1 y 0.2.') },
        '$\\int_{0.1}^{0.2} 400x\\,dx = 200(0.2^2 - 0.1^2) = 6$ J.')],
    ['Cables que se enrollan',
      xpMira('dibujo', 'Al enrollar un cable, la fuerza es el **peso de lo que todavía cuelga**.', { dib: cable, v: { y: 0, graf: 0, area: 0, carga: 0 }, alto: 214 }, [
        ['Un malacate en lo alto enrolla un cable de 10 m que pesa 4 N por metro.', { y: 0 }],
        ['Con y metros ya arriba cuelgan 10 − y. Subir el tramo siguiente pide la fuerza de lo que cuelga.', { y: 4 }, '$F(y) = 4(10 - y)$'],
        ['La fuerza baja mientras se enrolla: en la gráfica es una recta que cae hasta 0.', { y: 6, graf: 1 }],
        ['El trabajo es el área bajo esa recta: 200 J, la mitad que con el cable entero colgando todo el tiempo.', { y: 10, area: 1 }, '$\\int_0^{10} 4(10 - y)\\,dy = 200$ J'],
        ['Si además cuelga una carga de 20 N, su peso se suma en todo el recorrido: un rectángulo debajo.', { y: 3, carga: 1 }, '$W = 200 + 20 \\cdot 10 = 400$ J'],
      ], 'Al enrollar un cable de $L$ m que pesa $\\rho$ N/m: $W = \\int_0^L \\rho(L - y)\\,dy$, más el peso de la carga por $L$.'),
      xpHaz('dibujo', 'Un cable de 10 m que pesa 6 N por metro se enrolla. Con 4 m ya arriba, ¿qué fuerza pide subir el tramo siguiente? Elige.', {
        dib: (v, K) => K.r(8, 16, 26, 170, 'fn', 0) + K.l(8, 16, 68, 16, 'lm gr') + K.c(56, 26, 10, 'fk') + K.l(66, 26, 66, 26 + 6 * 15, 'la gr') + K.t(78, 76, '6 m cuelgan', 's tm', 'start') + K.t(332, 30, `tu fuerza: ${v.F} N`, 's ta', 'end'),
        v: { F: 0 }, metas: { F: 36 }, alto: 190,
        manijas: [{ k: 'F', min: 0, max: 60, paso: 6, et: 'fuerza (N)' }],
        lee: v => `Tu valor: $F = ${v.F}$ N`,
        dice: v => (v.F === 36 ? 'Eso: cuelgan 6 m y pesan 6 · 6 = 36 N.' : v.F === 60 ? 'Ese es el cable entero; ya subieron 4 m.' : v.F === 24 ? 'Eso pesa lo que ya se enrolló.' : 'Multiplica los metros que cuelgan por 6 N.') },
        'Cuelgan $10 - 4 = 6$ m, que pesan $6 \\cdot 6 = 36$ N.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una grúa sube una carga de 200 N con un cable de 30 m que pesa 5 N por metro, hasta enrollarlo todo. Elige el trabajo total, en kJ.', {
        dib: grua, v: { w: 0 }, metas: { w: 8.25 }, alto: 230,
        manijas: [{ k: 'w', min: 0, max: 12, paso: 0.25, et: 'trabajo total (kJ)' }],
        lee: v => `Tu valor: $W = ${v.w}$ kJ`,
        dice: v => (v.w === 8.25 ? 'Eso: 2 250 J del cable y 6 000 J de la carga.' : v.w === 6 ? 'Esa es solo la carga; falta el cable.' : v.w === 2.25 ? 'Ese es solo el cable; falta la carga.' : v.w === 10.5 ? 'Así el cable pesaría 150 N todo el camino; cuelga cada vez menos.' : 'Suma el área del triángulo (cable) y la del rectángulo (carga).') },
        '$\\int_0^{30} \\left[5(30 - y) + 200\\right]dy = 2250 + 6000 = 8250$ J $= 8.25$ kJ.')],
  ], 'Trabajo = área bajo la fuerza. Resorte: $F = kx$ con $x$ desde la longitud natural; cable: el peso de lo que cuelga.');
}
