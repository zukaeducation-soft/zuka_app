// Cálculo Integral · explicación de int-11 «Potencias trigonométricas» (spec 2026-12-07-curso-calculo-integral). Intuición
// primero: una potencia impar deja un factor que es justo du; un cuadrado es una onda de doble frecuencia alrededor de ½; tan y
// sec salen del mismo triángulo; un producto de ondas se parte en una suma y, en un periodo, las frecuencias distintas se
// cancelan. Los ejemplos no son los de los ejercicios.
{
  const PI = Math.PI;
  const nm = (v, d = 2) => INTK.num(v, d);
  const PIS = { 1: 'π/4', 2: 'π/2', 3: '3π/4', 4: 'π', 5: '5π/4', 6: '3π/2', 7: '7π/4', 8: '2π' };
  const piT = v => PIS[Math.round(v / (PI / 4))] || '';
  const signo = (K, P, g, a, b) => INTK.area(K, P, x => Math.max(0, g(x)), a, b, 'fa', () => 0, 160) + INTK.area(K, P, x => Math.min(0, g(x)), a, b, 'ff', () => 0, 160);
  // Fila de fichitas con los factores de la potencia.
  const fila = (K, ts, y, marca = -1) => {
    const x0 = 170 - (ts.length * 44 - 4) / 2;
    return ts.map((t, i) => K.r(x0 + i * 44, y, 40, 24, i === marca ? 'fo' : 'fn', 4) + K.t(x0 + i * 44 + 20, y + 16, t, 's')).join('');
  };

  // 1 · potencia impar: el área bajo cos³x de 0 a π/2
  const P1 = INTK.plano({ x0: 0, x1: PI / 2, y0: 0, y1: 1.1 }, { x: 40, y: 24, w: 270, h: 96 }), c3 = x => Math.cos(x) ** 3;
  const impar = (v, K) => {
    let h = INTK.ejes(K, P1, { dx: PI / 4, dy: 0.5, rotx: piT, etx: 'x', ety: 'y' }) + K.f(v.area, INTK.area(K, P1, c3, 0, PI / 2, 'fa')) + INTK.curva(K, P1, c3, 'la gr')
      + K.t(P1.X(0.35), P1.Y(c3(0.35)) - 8, 'cos³x', 's ta', 'start');
    h += fila(K, ['cos x', 'cos x', 'cos x'], 146, v.guarda > 0.5 ? 2 : -1) + K.t(244, 162, 'dx', 's tm', 'start');
    h += K.f(v.guarda, K.t(214, 188, 'se guarda', 's to'));
    h += K.f(v.cambia, K.l(104, 176, 186, 176, 'lo') + K.t(145, 192, '1 − sen²x', 's to'));
    h += K.f(v.u, K.t(260, 150, 'u = sen x', 's ta', 'start') + K.t(260, 168, 'du = cos x dx', 's ta', 'start'));
    return h + K.f(v.res, K.t(300, 40, 'área = 2/3', 's to', 'end') + K.t(170, 214, '∫₀¹ (1 − u²) du = 1 − 1/3 = 2/3', 's to'));
  };
  const TS = ['sen x', 'sen x', 'sen x', 'cos x', 'cos x', 'cos x', 'cos x'], X0 = 170 - (7 * 44 - 4) / 2;
  const guarda = (v, K) => K.t(170, 20, '∫ sen³x cos⁴x dx', 'ta') + fila(K, TS, 44, v.i) + K.t(170, 128, `se guarda: ${TS[v.i]} dx`, 's tm');

  // 2 · las dos pares: sen²x es una onda alrededor de ½
  const P2 = INTK.plano({ x0: 0, x1: PI, y0: -0.6, y1: 1.15 }, { x: 34, y: 28, w: 280, h: 160 }), s2 = x => Math.sin(x) ** 2;
  const pares = (v, K) => {
    let h = INTK.ejes(K, P2, { dx: PI / 4, dy: 0.5, rotx: piT, etx: 'x', ety: 'y' });
    h += K.f(v.rect, INTK.area(K, P2, s2, 0, PI, 'fa') + K.r(P2.X(0), P2.Y(0.5), P2.X(PI) - P2.X(0), P2.Y(0) - P2.Y(0.5), 'fn', 0));
    h += INTK.curva(K, P2, s2, 'la gr') + K.t(P2.X(PI / 2) + 8, P2.Y(1) + 4, 'sen²x', 's ta', 'start');
    h += K.f(v.media, K.l(P2.X(0), P2.Y(0.5), P2.X(PI), P2.Y(0.5), 'lo d') + K.t(P2.X(PI) + 4, P2.Y(0.5) + 4, '½', 's to', 'start'));
    h += K.f(v.onda, INTK.curva(K, P2, x => 0.5 * v.onda - 0.5 * Math.cos(2 * x), 'lf gr d') + K.t(8, 16, 'onda: −½·cos 2x, subida ½', 's tf', 'start'));
    return h + K.f(v.res, K.t(332, 16, 'área = ½ · π = π/2', 's to', 'end'));
  };
  const PH2 = INTK.plano({ x0: 0, x1: PI, y0: 0, y1: 4.4 }, { x: 34, y: 26, w: 270, h: 170 }), c2 = x => 4 * Math.cos(x) ** 2;
  const nivel = (v, K) => INTK.ejes(K, PH2, { dx: PI / 4, dy: 1, rotx: piT, etx: 'x', ety: 'y' }) + INTK.area(K, PH2, c2, 0, PI, 'fa')
    + K.r(PH2.X(0), PH2.Y(v.h), PH2.X(PI) - PH2.X(0), PH2.Y(0) - PH2.Y(v.h), 'fn', 0) + K.l(PH2.X(0), PH2.Y(v.h), PH2.X(PI), PH2.Y(v.h), 'lf gr')
    + INTK.curva(K, PH2, c2, 'la gr') + K.t(8, 16, 'curva: 4cos²x', 's ta', 'start') + K.t(200, 16, `rectángulo: π · ${nm(v.h)}`, 's tf', 'start');

  // 3 · tangentes y secantes: el triángulo de cateto 1
  const tri = (v, K) => {
    const A = [24, 170], B = [134, 170], C = [134, 170 - 110 * Math.tan(v.x)], g = v.x * 180 / PI, m = K.at(24, 170, 36, g / 2);
    let h = K.p([A, B, C], 'fn') + K.l(...A, ...B, 'la gr') + K.l(...B, ...C, 'la gr') + K.l(...A, ...C, 'la gr') + K.r(124, 160, 10, 10, 'fn', 0)
      + K.arc(24, 170, 26, 0, g, 'lm') + K.t(m[0], m[1] + 4, 'x', 's tm') + K.t(79, 186, '1', 's tm')
      + K.t(140, (170 + C[1]) / 2 + 4, 'tan x', 's tm', 'start') + K.t(72, (170 + C[1]) / 2 - 6, 'sec x', 's tm', 'end');
    h += K.f(v.pit, K.t(176, 30, '1 + tan²x = sec²x', 's ta', 'start'));
    h += K.f(v.der, K.t(176, 56, '(tan x)′ = sec²x', 's tm', 'start') + K.t(176, 76, '(sec x)′ = sec x tan x', 's tm', 'start'));
    h += K.f(v.par, K.t(176, 110, 'sec par: guarda sec²x dx', 's to', 'start') + K.t(176, 128, 'y usa u = tan x', 's to', 'start'));
    return h + K.f(v.impar, K.t(176, 160, 'tan impar: guarda', 's to', 'start') + K.t(176, 178, 'sec x tan x dx; u = sec x', 's to', 'start'));
  };
  const P3 = INTK.plano({ x0: 0, x1: 1.3, y0: 0, y1: 2.2 }, { x: 40, y: 24, w: 260, h: 156 });
  const limite = (v, K) => INTK.ejes(K, P3, { dx: 0.25, dy: 0.5, etx: 'x', ety: 'u' }) + INTK.curva(K, P3, Math.tan, 'la gr')
    + K.t(P3.X(1.08), P3.Y(Math.tan(1.08)) + 4, 'u = tan x', 's ta', 'end')
    + K.l(P3.X(PI / 4), P3.Y(0), P3.X(PI / 4), P3.Y(2.2), 'lm d') + K.t(P3.X(PI / 4) + 4, P3.Y(2.1), 'x = π/4', 's tm', 'start')
    + K.l(P3.X(0), P3.Y(v.u), P3.X(1.3), P3.Y(v.u), 'lf gr') + K.t(P3.X(1.3), P3.Y(v.u) - 6, `u = ${nm(v.u)}`, 's tf', 'end');

  // 4 · producto de ondas y ortogonalidad
  const P4 = INTK.plano({ x0: 0, x1: 2 * PI, y0: -1.15, y1: 1.15 }, { x: 34, y: 28, w: 280, h: 150 });
  const prod = (v, K) => {
    const g = x => (1 - v.igual) * Math.sin(3 * x) * Math.sin(x) + v.igual * Math.sin(3 * x) ** 2;
    let h = INTK.ejes(K, P4, { dx: PI / 2, dy: 1, rotx: piT, etx: 'x', ety: '' }) + K.f(v.area, signo(K, P4, g, 0, 2 * PI)) + INTK.curva(K, P4, g, 'la gr');
    h += K.f(1 - v.igual, K.t(8, 16, 'sen 3x · sen x', 's ta', 'start')) + K.f(v.igual, K.t(8, 16, 'sen 3x · sen 3x', 's ta', 'start'));
    h += K.f(v.dos * (1 - v.igual), INTK.curva(K, P4, x => 0.5 * Math.cos(2 * x), 'lo d') + INTK.curva(K, P4, x => -0.5 * Math.cos(4 * x), 'lf d')
      + K.t(8, 194, '½cos 2x', 's to', 'start') + K.t(120, 194, '−½cos 4x', 's tf', 'start'));
    return h + K.f(v.res * (1 - v.igual), K.t(332, 16, 'área neta = 0', 's to', 'end')) + K.f(v.igual, K.t(332, 16, 'área = π', 's to', 'end'));
  };
  const P4h = INTK.plano({ x0: 0, x1: 2 * PI, y0: -1.15, y1: 1.15 }, { x: 34, y: 28, w: 280, h: 130 });
  const orto = (v, K) => { const g = x => Math.cos(4 * x) * Math.cos(v.n * x); return INTK.ejes(K, P4h, { dx: PI / 2, dy: 1, rotx: piT, etx: 'x', ety: '' }) + signo(K, P4h, g, 0, 2 * PI) + INTK.curva(K, P4h, g, 'la gr') + K.t(8, 16, `cos 4x · cos ${v.n}x`, 's ta', 'start'); };

  // Problema: la plancha (P = 20 i² con i = 10 sen 100πt; un ciclo dura 20 ms)
  const P5 = INTK.plano({ x0: 0, x1: 20, y0: 0, y1: 2600 }, { x: 46, y: 26, w: 270, h: 140 }), pw = t => 2000 * Math.sin(PI * t / 10) ** 2;
  const plancha = (v, K) => INTK.ejes(K, P5, { dx: 5, dy: 1000, etx: 'ms', ety: 'W' }) + INTK.area(K, P5, pw, 0, 20, 'fa')
    + K.r(P5.X(0), P5.Y(v.E * 50), P5.X(20) - P5.X(0), P5.Y(0) - P5.Y(v.E * 50), 'fn', 0) + K.l(P5.X(0), P5.Y(v.E * 50), P5.X(20), P5.Y(v.E * 50), 'lf gr')
    + INTK.curva(K, P5, pw, 'la gr') + K.t(8, 16, 'potencia P(t)', 's ta', 'start') + K.t(332, 16, `${v.E} J en 0.02 s = ${v.E * 50} W`, 's tf', 'end');

  xpLec('int-11', [
    ['Potencia impar: guarda un factor',
      xpMira('dibujo', 'Con una potencia **impar**, un factor se aparta y resulta ser justo el $du$.', { dib: impar, v: { area: 0, guarda: 0, cambia: 0, u: 0, res: 0 }, alto: 226 }, [
        ['Queremos el área bajo cos³x entre 0 y π/2. No hay una primitiva a la vista: es un cubo.', { area: 1 }],
        ['El cubo son tres factores cos x. Como la potencia es impar, apartamos uno junto al dx.', { guarda: 1 }],
        ['Los otros dos forman cos²x, y por Pitágoras cos²x = 1 − sen²x.', { cambia: 1 }, '$\\cos^3 x = (1 - \\operatorname{sen}^2 x)\\cos x$'],
        ['Con u = sen x, du = cos x dx: es justo el factor que apartamos. Todo queda en u.', { u: 1 }],
        ['Los límites cambian: x = 0 da u = 0 y x = π/2 da u = 1. Queda un polinomio.', { res: 1 }, '$\\int_0^{\\pi/2}\\cos^3 x\\,dx = \\int_0^1 (1 - u^2)\\,du = \\tfrac{2}{3}$'],
      ], 'Con una potencia impar se guarda un factor de esa función junto al $dx$; lo demás se escribe con $\\operatorname{sen}^2 + \\cos^2 = 1$.'),
      xpHaz('dibujo', 'Para $\\int \\operatorname{sen}^3 x\\cos^4 x\\,dx$, mueve el marcador hasta un factor que convenga **guardar** junto al $dx$.', {
        dib: guarda, v: { i: 5 }, cumple: v => v.i <= 2, sol: { i: 0 }, alto: 140,
        manijas: [{ k: 'i', min: 0, max: 6, paso: 1, rot: () => '↑', en: v => [X0 + v.i * 44 + 20, 98], de: x => (x - X0 - 20) / 44 }],
        lee: v => (v.i <= 2 ? 'Se guarda $\\operatorname{sen} x\\,dx$ y $u = \\cos x$' : 'Se guarda $\\cos x\\,dx$ y $u = \\operatorname{sen} x$'),
        dice: v => (v.i <= 2 ? 'Eso: quedan sen²x = 1 − cos²x y cos⁴x. Todo en cosenos, con u = cos x.' : 'Si guardas un coseno quedan cos³x: una potencia impar que con u = sen x pide una raíz.') },
        'La potencia impar es la del seno: se guarda $\\operatorname{sen} x\\,dx = -du$ con $u = \\cos x$, y $\\operatorname{sen}^2 x = 1 - u^2$.')],
    ['Las dos pares: ángulo medio',
      xpMira('dibujo', 'Si las dos potencias son **pares** no sobra ningún factor. Mira la forma de $\\operatorname{sen}^2 x$.', { dib: pares, v: { media: 0, onda: 0, rect: 0, res: 0 }, alto: 206 }, [
        ['Ahora sen²x: una potencia par. Si apartamos un factor, el otro queda impar y no ayuda.', {}],
        ['La curva sube y baja entre 0 y 1, siempre alrededor de la altura ½.', { media: 1 }],
        ['Es una onda de doble frecuencia: un coseno de 2x, volteado, achicado a la mitad y subido ½.', { onda: 1 }, '$\\operatorname{sen}^2 x = \\tfrac{1}{2} - \\tfrac{1}{2}\\cos 2x$'],
        ['Lo que la curva tiene de más sobre ½ llena justo lo que le falta debajo: el área es la del rectángulo.', { rect: 1 }],
        ['De 0 a π el área es ½ · π. Con cos²x la onda va al revés: ½ + ½cos 2x.', { res: 1 }, '$\\int_0^{\\pi}\\operatorname{sen}^2 x\\,dx = \\tfrac{\\pi}{2}$'],
        ['Con una cuarta potencia se aplica dos veces: primero a cos²x y luego al cos²2x que aparece.', {}, '$\\cos^4 x = (\\tfrac12 + \\tfrac12\\cos 2x)^2$'],
      ], 'Pares: ángulo medio, $\\operatorname{sen}^2 x = \\tfrac{1 - \\cos 2x}{2}$ y $\\cos^2 x = \\tfrac{1 + \\cos 2x}{2}$, con su ½.'),
      xpHaz('dibujo', 'Arrastra la altura $h$ del rectángulo de base $[0, \\pi]$ hasta que tenga la misma área que $4\\cos^2 x$.', {
        dib: nivel, v: { h: 4 }, metas: { h: 2 }, alto: 226,
        manijas: [{ k: 'h', min: 0.5, max: 4, paso: 0.5, rot: () => 'h', en: v => [PH2.X(PI), PH2.Y(v.h)], de: (x, y) => PH2.y(y) }],
        lee: v => `$\\pi \\cdot ${v.h} = ${nm(PI * v.h)}$; $\\int_0^{\\pi} 4\\cos^2 x\\,dx \\approx 6.28$`,
        dice: v => (v.h === 2 ? 'Eso: 4cos²x = 2 + 2cos 2x y la onda se cancela.' : v.h === 4 ? 'Ese es el pico de la curva, no su altura media.' : v.h === 1 ? 'No olvides el 4: la altura media de cos²x es ½.' : `Con h = ${nm(v.h)} el rectángulo no iguala el área.`) },
        '$4\\cos^2 x = 2 + 2\\cos 2x$: en $[0, \\pi]$ la onda se cancela y el área es $2\\pi$, la de un rectángulo de alto 2.')],
    ['Tangentes y secantes',
      xpMira('dibujo', 'Con $\\tan$ y $\\sec$ todo sale de un **triángulo** de cateto 1.', { dib: tri, v: { x: 0.5, pit: 0, der: 0, par: 0, impar: 0 }, alto: 200 }, [
        ['Un triángulo con cateto 1 y ángulo x: el otro cateto mide tan x y la hipotenusa, sec x.', { x: 0.7 }],
        ['Pitágoras da la identidad que hace el trabajo: 1 + tan²x = sec²x.', { pit: 1 }, '$1 + \\tan^2 x = \\sec^2 x$'],
        ['Y las derivadas van en pareja: la de tan x es sec²x y la de sec x es sec x tan x.', { der: 1 }],
        ['Si sec tiene potencia par, se guarda sec²x dx, u = tan x, y los otros sec² son 1 + u².', { x: 0.9, par: 1 }, '$\\int \\sec^4 x\\,dx = \\int (1 + u^2)\\,du$'],
        ['Si tan tiene potencia impar, se guarda sec x tan x dx, u = sec x, y tan²x = sec²x − 1.', { impar: 1 }],
      ], 'Con $\\sec$ par: se guarda $\\sec^2 x\\,dx$ y $u = \\tan x$. Con $\\tan$ impar: se guarda $\\sec x\\tan x\\,dx$ y $u = \\sec x$.'),
      xpHaz('dibujo', 'Con $u = \\tan x$, la integral $\\int_0^{\\pi/4}\\sec^4 x\\,dx$ pasa a $u$. Arrastra la línea hasta el **límite de arriba en $u$**.', {
        dib: limite, v: { u: 2 }, metas: { u: 1 }, alto: 204,
        manijas: [{ k: 'u', min: 0.25, max: 2, paso: 0.25, rot: () => 'u', en: v => [P3.X(0), P3.Y(v.u)], de: (x, y) => P3.y(y) }],
        lee: v => `$\\int_0^{${v.u}} (1 + u^2)\\,du = ${nm(v.u + v.u ** 3 / 3, 3)}$`,
        dice: v => (v.u === 1 ? 'Eso: con x = π/4, u = tan(π/4) = 1. Los límites cambian con la sustitución.' : v.u === 0.75 ? 'Eso es casi π/4 ≈ 0.79, el límite en x. En u el límite es tan(π/4).' : 'Busca dónde la curva u = tan x cruza la línea x = π/4.') },
        'Con $u = \\tan x$ el límite $x = \\tfrac{\\pi}{4}$ pasa a $u = 1$: $\\int_0^1 (1 + u^2)\\,du = \\tfrac43$.')],
    ['Productos y ortogonalidad',
      xpMira('dibujo', 'Un **producto** de dos ondas parece desordenado, pero es una suma de ondas sencillas.', { dib: prod, v: { dos: 0, area: 0, res: 0, igual: 0 }, alto: 204 }, [
        ['Esta es sen 3x · sen x en una vuelta completa, de 0 a 2π. No se parece a ninguna onda.', {}],
        ['Con producto a suma se parte en dos ondas: ½cos 2x menos ½cos 4x. Las frecuencias se restan y se suman.', { dos: 1 }, '$\\operatorname{sen} A\\operatorname{sen} B = \\tfrac12[\\cos(A - B) - \\cos(A + B)]$'],
        ['En una vuelta completa cada onda tiene tanta área arriba como abajo.', { area: 1 }],
        ['Por eso el área neta es 0: dos ondas de frecuencias distintas son ortogonales.', { res: 1 }, '$\\int_0^{2\\pi}\\operatorname{sen} 3x\\operatorname{sen} x\\,dx = 0$'],
        ['Con la misma frecuencia todo cambia: sen²3x nunca es negativa y su área es π.', { igual: 1 }, '$\\int_0^{2\\pi}\\operatorname{sen}^2 3x\\,dx = \\pi$'],
      ], 'Producto a suma parte el producto en ondas; en $[0, 2\\pi]$ las frecuencias distintas dan 0 y las iguales dan $\\pi$.'),
      xpHaz('dibujo', 'Elige $n$ para que el área neta de $\\cos 4x\\cos nx$ en $[0, 2\\pi]$ **no** sea 0.', {
        dib: orto, v: { n: 1 }, metas: { n: 4 }, alto: 220,
        manijas: [{ k: 'n', min: 1, max: 5, paso: 1, et: 'frecuencia n' }],
        lee: v => `$\\int_0^{2\\pi}\\cos 4x\\cos ${v.n}x\\,dx = ${v.n === 4 ? '\\pi' : '0'}$`,
        dice: v => (v.n === 4 ? 'Eso: cos²4x nunca es negativa y su área es π.' : 'Frecuencias distintas: lo de arriba cancela lo de abajo y el área neta es 0.') },
        'Solo con la misma frecuencia, $\\int_0^{2\\pi}\\cos^2 4x\\,dx = \\pi$; con $n \\ne 4$ el producto se parte en dos cosenos de área neta 0.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una plancha de $20\\,\\Omega$ lleva la corriente $i = 10\\operatorname{sen}(100\\pi t)$ A, así que $P = 20i^2$ W. Elige la **energía** de un ciclo de 0.02 s.', {
        dib: plancha, v: { E: 5 }, metas: { E: 20 }, alto: 226,
        manijas: [{ k: 'E', min: 0, max: 50, paso: 5, et: 'energía de un ciclo, en J' }],
        lee: v => `$E = ${v.E}$ J; potencia media $= ${v.E * 50}$ W`,
        dice: v => (v.E === 20 ? 'Eso: la potencia media es la mitad del pico, 1000 W, por 0.02 s.' : v.E === 40 ? 'Con 40 J tomaste el pico, 2000 W, durante todo el ciclo.' : `Con ${v.E} J la potencia media sería ${v.E * 50} W.`) },
        '$P = 2000\\operatorname{sen}^2(100\\pi t) = 1000 - 1000\\cos(200\\pi t)$: en un ciclo la onda se cancela y $E = 1000 \\cdot 0.02 = 20$ J.')],
  ], 'Impar: guarda un factor. Pares: ángulo medio, con su ½. Tan y sec: el triángulo. Productos: a suma; frecuencias distintas se cancelan.');
}
