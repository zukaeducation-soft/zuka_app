// Cálculo Integral · explicación de int-13 «Fracciones parciales» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// sumar fracciones las junta y para integrar se desarman; si arriba el grado no es menor se divide; cada número sale tapando su
// factor; un factor repetido pide una fracción por potencia y un cuadrático que no toca el eje lleva Cx + D. Los ejemplos no son
// los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const tx = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d);
  // Curva con un polo en x = a: se dibuja a cada lado por separado.
  const polo = (K, P, f, a, cls) => INTK.curva(K, P, f, cls, P.x0, a - 0.01) + INTK.curva(K, P, f, cls, a + 0.01, P.x1);
  const dos = (K, P, f, a, b, cls) => INTK.curva(K, P, f, cls, P.x0, a - 0.01) + INTK.curva(K, P, f, cls, a + 0.01, b - 0.01) + INTK.curva(K, P, f, cls, b + 0.01, P.x1);
  const vert = (K, P, a) => K.l(P.X(a), P.Y(P.y1), P.X(a), P.Y(P.y0), 'lm d');

  // 1 · desarmar: 1/(x − 1) − 1/(x + 1) = 2/(x² − 1)
  const P1 = INTK.plano({ x0: -3, x1: 3, y0: -4, y1: 4 }, { x: 34, y: 40, w: 280, h: 170 });
  const desarma = (v, K) => INTK.ejes(K, P1, { dx: 1, dy: 2 }) + vert(K, P1, 1) + vert(K, P1, -1)
    + K.f(v.p, polo(K, P1, x => 1 / (x - 1), 1, 'lf') + polo(K, P1, x => -1 / (x + 1), -1, 'lg')
      + K.t(8, 16, '1/(x − 1)', 's tf', 'start') + K.t(84, 16, '−1/(x + 1)', 's tg', 'start'))
    + K.f(v.s, dos(K, P1, x => 2 / (x * x - 1), -1, 1, 'la gr') + K.t(332, 16, 'suma: 2/(x² − 1)', 's ta', 'end'))
    + K.f(v.z, K.c(P1.X(1.25), P1.Y(2 / (1.25 * 1.25 - 1)), 14, 'fn') + K.c(P1.X(1.25), P1.Y(2 / (1.25 * 1.25 - 1)), 4, 'fk'))
    + K.f(v.f, K.t(8, 34, '∫ = ln|x − 1| − ln|x + 1| + C', 's to', 'start'));
  const P1h = INTK.plano({ x0: -4, x1: 3, y0: -5, y1: 5 }, { x: 34, y: 30, w: 280, h: 140 });
  const g1 = x => 6 / ((x - 1) * (x + 2));

  // 2 · primero dividir: (x² + 3)/(x + 1) = x − 1 + 4/(x + 1)
  const P2 = INTK.plano({ x0: -5, x1: 4, y0: -9, y1: 7 }, { x: 34, y: 44, w: 280, h: 176 });
  const f2 = x => (x * x + 3) / (x + 1);
  const divide = (v, K) => INTK.ejes(K, P2, { dx: 1, dy: 2 }) + vert(K, P2, -1)
    + K.f(v.c, polo(K, P2, f2, -1, 'la gr') + K.t(8, 16, 'f(x) = (x² + 3)/(x + 1)', 's ta', 'start'))
    + K.f(v.t, K.t(332, 16, 'grado 2 arriba, grado 1 abajo', 's tm', 'end'))
    + K.f(v.l, INTK.curva(K, P2, x => x - 1, 'lo gr') + K.t(P2.X(3.2), P2.Y(2.2) - 8, 'y = x − 1', 's to', 'end'))
    + K.f(v.r, K.l(P2.X(3), P2.Y(2), P2.X(3), P2.Y(f2(3)), 'lf gr') + K.t(P2.X(3) + 6, P2.Y(2.5), '4/(x + 1)', 's tf', 'start'))
    + K.f(v.i, K.t(8, 34, '∫ = x²/2 − x + 4 ln|x + 1| + C', 's to', 'start'));
  const P2h = INTK.plano({ x0: -6, x1: 3, y0: -8, y1: 6 }, { x: 34, y: 30, w: 280, h: 150 });
  const f2h = x => (x * x + 4 * x + 1) / (x + 2);

  // 3 · tapar: (4x + 1)/((x − 2)(x + 1)) = 3/(x − 2) + 1/(x + 1)
  const P3 = INTK.plano({ x0: 0, x1: 4, y0: 0, y1: 4 }, { x: 34, y: 100, w: 280, h: 110 });
  const g3 = x => (4 * x + 1) / (x + 1);
  const tapa = (v, K) => K.f(v.s, K.t(8, 16, '(4x + 1)/((x − 2)(x + 1)) = A/(x − 2) + B/(x + 1)', 's ta', 'start'))
    + K.t(90, 50, '4x + 1', 'ta') + K.l(40, 56, 140, 56, 'lm') + K.t(62, 76, '(x − 2)', 'ta') + K.t(118, 76, '(x + 1)', 'ta')
    + K.f(v.t1, K.r(36, 61, 52, 21, 'fg', 4) + K.t(176, 52, 'A: en x = 2, 9/3 = 3', 's to', 'start'))
    + K.f(v.t2, K.r(92, 61, 52, 21, 'fg', 4) + K.t(176, 76, 'B: en x = −1, −3/−3 = 1', 's to', 'start'))
    + K.f(v.g, INTK.ejes(K, P3, { dx: 1, dy: 1 }) + INTK.curva(K, P3, g3, 'la gr') + K.t(332, 112, '(x − 2)·f = (4x + 1)/(x + 1)', 's ta', 'end'))
    + K.f(v.p, K.l(P3.X(2), P3.Y(0), P3.X(2), P3.Y(3), 'lo d') + K.c(P3.X(2), P3.Y(3), 5, 'fk') + K.t(P3.X(2) + 8, P3.Y(3) + 16, 'A = 3', 's to', 'start'))
    + K.f(v.a, K.t(8, 236, '1/(x² − a²) = (1/2a)(1/(x − a) − 1/(x + a))', 's tf', 'start'));
  const P3h = INTK.plano({ x0: -3, x1: 1.5, y0: -1, y1: 5 }, { x: 34, y: 56, w: 280, h: 120 });
  const g3h = x => (5 * x - 1) / (x - 2);

  // 4 · repetidos y cuadráticos
  const Q1 = INTK.plano({ x0: -1, x1: 3, y0: -4, y1: 4 }, { x: 20, y: 44, w: 140, h: 120 }), Q2 = INTK.plano({ x0: -2, x1: 2, y0: -1, y1: 5 }, { x: 190, y: 44, w: 130, h: 120 });
  const otros = (v, K) => INTK.ejes(K, Q1, { dx: 1, dy: 0, ety: '' }) + vert(K, Q1, 1)
    + K.f(v.d, polo(K, Q1, x => 1 / ((x - 1) * (x - 1)), 1, 'la gr') + K.t(20, 16, '1/(x − 1)²', 's ta', 'start'))
    + K.f(v.d - 1, polo(K, Q1, x => 1 / (x - 1), 1, 'lf d') + K.t(20, 32, 'y también 1/(x − 1)', 's tf', 'start'))
    + K.f(v.i, K.t(20, 186, '∫ B/(x − 1)² = −B/(x − 1)', 's to', 'start'))
    + K.f(v.q, INTK.ejes(K, Q2, { dx: 1, dy: 0, ety: '' }) + INTK.curva(K, Q2, x => x * x + 1, 'lg gr') + K.t(320, 16, 'x² + 1 no toca el eje', 's tg', 'end'))
    + K.f(v.n, K.t(320, 32, 'arriba va Cx + D', 's tg', 'end'))
    + K.f(v.i - 1, K.t(20, 206, '∫ dx/(x² + 1) = arctan x', 's to', 'start'));
  const casillas = ['x − 2', '(x − 2)²', '(x − 2)³', 'x² + 4'];

  // Problema: la reacción química
  const P5 = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: 5 }, { x: 34, y: 34, w: 280, h: 150 });
  const r5 = s => 1 / ((3 - s) * (1 - s)), t5 = x => Math.log((3 - x) / (3 * (1 - x))) / 2;

  xpLec('int-13', [
    ['Desarmar una fracción',
      xpMira('dibujo', 'Sumar fracciones las **junta**; para integrar hay que **desarmarlas**.', { dib: desarma, v: { p: 0, s: 0, z: 0, f: 0 }, alto: 220 }, [
        ['Dos fracciones parciales: 1/(x − 1) y −1/(x + 1). Cada una se dispara en un solo punto, su polo.', { p: 1 }],
        ['Al sumarlas sale una sola fracción: 2/(x² − 1). Es la curva gruesa, con los dos polos.', { s: 1 }, '$\\tfrac{1}{x-1} - \\tfrac{1}{x+1} = \\tfrac{2}{x^2 - 1}$'],
        ['Cerca de x = 1 manda la pieza 1/(x − 1): la suma copia su forma junto a ese polo.', { z: 1, p: 0.35 }],
        ['Integrar 2/(x² − 1) de frente es difícil; cada pieza simple, en cambio, da un logaritmo.', { z: 0, p: 1 }],
        ['A esto se le llama descomponer en fracciones parciales.', { f: 1 }, '$\\int \\tfrac{2\\,dx}{x^2 - 1} = \\ln|x - 1| - \\ln|x + 1| + C$'],
      ], 'Una fracción de polinomios se desarma en fracciones parciales; cada $\\tfrac{A}{x - r}$ se integra como $A\\ln|x - r|$.'),
      xpHaz('dibujo', 'Ya está $\\tfrac{2}{x - 1}$. Mueve **B** hasta que $\\tfrac{2}{x - 1} + \\tfrac{B}{x + 2}$ sea la curva gruesa, $\\tfrac{6}{(x - 1)(x + 2)}$.', {
        dib: (v, K) => INTK.ejes(K, P1h, { dx: 1, dy: 2 }) + vert(K, P1h, 1) + vert(K, P1h, -2) + dos(K, P1h, g1, -2, 1, 'la gr')
          + dos(K, P1h, x => 2 / (x - 1) + v.B / (x + 2), -2, 1, 'lf d') + K.t(8, 16, `tu suma: 2/(x − 1) + ${nm(v.B)}/(x + 2)`, 's tf', 'start'),
        v: { B: 2 }, metas: { B: -2 }, alto: 230,
        manijas: [{ k: 'B', min: -4, max: 4, paso: 1, et: 'B' }],
        lee: v => `$\\tfrac{2}{x - 1} + \\tfrac{${v.B}}{x + 2} = \\tfrac{${2 + v.B}x + ${4 - v.B}}{(x - 1)(x + 2)}$`,
        dice: v => (v.B === -2 ? 'Las dos curvas coinciden: es la misma fracción.' : 'Todavía no coinciden: mira la curva cerca de x = −2.') },
        '$\\tfrac{2}{x - 1} - \\tfrac{2}{x + 2} = \\tfrac{2(x + 2) - 2(x - 1)}{(x - 1)(x + 2)} = \\tfrac{6}{(x - 1)(x + 2)}$: $B = -2$.')],
    ['Primero, ¿hay que dividir?',
      xpMira('dibujo', 'Para desarmar una fracción, arriba el grado tiene que ser **menor**.', { dib: divide, v: { c: 0, t: 0, l: 0, r: 0, i: 0 }, alto: 230 }, [
        ['Esta fracción tiene grado 2 arriba y grado 1 abajo. Así no se puede desarmar todavía.', { c: 1, t: 1 }],
        ['Primero se divide, como con números: 7/2 = 3 + 1/2. Aquí sale x − 1 y sobran 4.', { t: 0.5 }, '$x^2 + 3 = (x + 1)(x - 1) + 4$'],
        ['El cociente x − 1 es una recta. Lejos del polo, la curva se pega a ella.', { l: 1 }],
        ['Lo que sobra, 4/(x + 1), es la distancia entre curva y recta: se achica al alejarse.', { r: 1 }, '$\\tfrac{x^2 + 3}{x + 1} = x - 1 + \\tfrac{4}{x + 1}$'],
        ['Ahora cada pieza se integra sola: el polinomio con potencias y el resto con un logaritmo.', { i: 1 }],
      ], 'Si arriba el grado no es menor, se divide primero: cociente (un polinomio) más un resto de grado menor.'),
      xpHaz('dibujo', 'Al dividir $\\tfrac{x^2 + 4x + 1}{x + 2}$ el cociente es $x + 2$. Mueve el **resto** $r$ hasta que $x + 2 + \\tfrac{r}{x + 2}$ sea la curva gruesa.', {
        dib: (v, K) => INTK.ejes(K, P2h, { dx: 1, dy: 2 }) + vert(K, P2h, -2) + polo(K, P2h, f2h, -2, 'la gr') + INTK.curva(K, P2h, x => x + 2, 'lo')
          + polo(K, P2h, x => x + 2 + v.r / (x + 2), -2, 'lf d') + K.t(8, 16, `tu forma: x + 2 + ${nm(v.r)}/(x + 2)`, 's tf', 'start'),
        v: { r: 1 }, metas: { r: -3 }, alto: 236,
        manijas: [{ k: 'r', min: -5, max: 5, paso: 1, et: 'resto r' }],
        lee: v => `$(x + 2)(x + 2) + (${v.r}) = x^2 + 4x + ${4 + v.r}$`,
        dice: v => (v.r === -3 ? 'Eso: (x + 2)² = x² + 4x + 4 y faltan −3 para llegar a +1.' : 'Desarrolla (x + 2)²: ¿cuánto falta para llegar a x² + 4x + 1?') },
        '$(x + 2)^2 = x^2 + 4x + 4$, así que $x^2 + 4x + 1 = (x + 2)^2 - 3$: el resto es $-3$.')],
    ['Tapar: un número por factor',
      xpMira('dibujo', 'Cada número sale **tapando** su factor y evaluando en su raíz.', { dib: tapa, v: { s: 0, g: 0, p: 0, t1: 0, t2: 0, a: 0 }, alto: 244 }, [
        ['Buscamos A y B en esta igualdad. Hay un atajo que evita resolver ecuaciones.', { s: 1 }],
        ['Multiplica todo por (x − 2). A la izquierda queda (4x + 1)/(x + 1): es esta curva.', { g: 1 }, '$\\tfrac{4x + 1}{x + 1} = A + \\tfrac{B(x - 2)}{x + 1}$'],
        ['En x = 2 el término de B vale cero: A es la altura de esa curva en x = 2.', { p: 1 }, '$A = \\tfrac{4 \\cdot 2 + 1}{2 + 1} = 3$'],
        ['En la práctica: tapa (x − 2) con el dedo y evalúa lo que se ve en x = 2.', { t1: 1 }],
        ['Igual con B: tapa (x + 1) y evalúa lo demás en x = −1.', { t2: 1 }, '$B = \\tfrac{4(-1) + 1}{-1 - 2} = 1$'],
        ['Con 1/(x² − a²) sale siempre igual, y se integra de una vez.', { a: 1 }, '$\\int \\tfrac{dx}{x^2 - a^2} = \\tfrac{1}{2a}\\ln\\left|\\tfrac{x - a}{x + a}\\right| + C$'],
      ], 'Para el número de $\\tfrac{A}{x - r}$: tapa $x - r$ y evalúa lo demás en $x = r$.'),
      xpHaz('dibujo', 'En $\\tfrac{5x - 1}{(x + 1)(x - 2)} = \\tfrac{A}{x + 1} + \\tfrac{B}{x - 2}$, mueve **A**: tapa $x + 1$ y evalúa en $x = -1$.', {
        dib: (v, K) => INTK.ejes(K, P3h, { dx: 1, dy: 1 }) + INTK.curva(K, P3h, g3h, 'la gr') + K.l(P3h.X(-1), P3h.Y(0), P3h.X(-1), P3h.Y(v.A), 'lf gr')
          + K.c(P3h.X(-1), P3h.Y(v.A), 5, 'fk') + K.t(8, 16, '(x + 1)·f = (5x − 1)/(x − 2)', 's ta', 'start') + K.t(8, 34, `tu A = ${nm(v.A)}`, 's tf', 'start'),
        v: { A: 0 }, metas: { A: 2 }, alto: 236,
        manijas: [{ k: 'A', min: -1, max: 4, paso: 1, et: 'A' }],
        lee: v => `Tu valor: $A = ${v.A}$; tapando: $\\tfrac{5(-1) - 1}{-1 - 2} = 2$`,
        dice: v => (v.A === 2 ? 'Eso: el punto queda sobre la curva en x = −1.' : v.A === 3 ? 'Ese es B: sale de tapar x − 2.' : 'Pon x = −1 en lo que queda sin tapar: (5x − 1)/(x − 2).') },
        'Tapando $x + 1$: $A = \\tfrac{5(-1) - 1}{-1 - 2} = \\tfrac{-6}{-3} = 2$. Y tapando $x - 2$: $B = \\tfrac{9}{3} = 3$.')],
    ['Factores repetidos y cuadráticos',
      xpMira('dibujo', 'No todo denominador se parte en factores **distintos**.', { dib: otros, v: { d: 0, q: 0, n: 0, i: 0 }, alto: 220 }, [
        ['Con un factor al cuadrado, como (x − 1)², la curva no cambia de signo en el polo.', { d: 1 }],
        ['Por eso una fracción no alcanza: va una por cada potencia, A/(x − 1) + B/(x − 1)².', { d: 2 }, '$\\tfrac{A}{x - 1} + \\tfrac{B}{(x - 1)^2}$'],
        ['B/(x − 1)² no da logaritmo: es una potencia, y su primitiva es −B/(x − 1).', { i: 1 }],
        ['Un factor como x² + 1 nunca toca el eje: no se parte en factores reales.', { q: 1 }],
        ['Ese factor lleva arriba Cx + D, no un solo número.', { n: 1 }, '$\\tfrac{Cx + D}{x^2 + 1}$'],
        ['La parte Cx da un logaritmo y la D, un arcotangente.', { i: 2 }, '$\\int \\tfrac{x\\,dx}{x^2 + 1} = \\tfrac12\\ln(x^2 + 1)$'],
      ], 'Un factor repetido pide una fracción por potencia; un cuadrático que no toca el eje lleva $Cx + D$ arriba.'),
      xpHaz('dibujo', 'Para $\\tfrac{x + 5}{(x - 2)^3(x^2 + 4)}$, ¿cuántas **constantes** (A, B, C…) hay que hallar? Mueve el contador.', {
        dib: (v, K) => casillas.map((c, i) => K.r(14 + i * 80, 40, 72, 34, 'fc', 6) + K.t(50 + i * 80, 62, c, 's ta')).join('')
          + K.t(170, 22, 'factores con sus potencias', 's tm')
          + Array.from({ length: v.n }, (_, i) => K.c(30 + i * 40, 110, 14, 'fa') + K.t(30 + i * 40, 115, 'ABCDEFGH'[i], 's ta')).join(''),
        v: { n: 1 }, metas: { n: 5 }, alto: 190,
        manijas: [{ k: 'n', min: 1, max: 8, paso: 1, et: 'constantes' }],
        lee: v => `Tu cuenta: ${v.n}; la buena: $3 + 2 = 5$, igual al grado de abajo`,
        dice: v => (v.n === 5 ? 'Eso: A, B y C para las potencias de x − 2, y Dx + E para x² + 4.' : v.n === 4 ? 'Te falta una: x² + 4 lleva dos, Dx + E.' : 'Cuenta una por cada potencia de x − 2 y dos para x² + 4.') },
        '$\\tfrac{A}{x - 2} + \\tfrac{B}{(x - 2)^2} + \\tfrac{C}{(x - 2)^3} + \\tfrac{Dx + E}{x^2 + 4}$: cinco constantes, el grado del denominador.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'En una reacción, el tiempo para formar $x$ gramos es $t = \\int_0^x \\tfrac{ds}{(3 - s)(1 - s)}$ horas (el área). Arrastra **x** hasta que pasen $\\tfrac12\\ln 2 \\approx 0.35$ h.', {
        dib: (v, K) => INTK.ejes(K, P5, { dx: 0.2, dy: 1, etx: 's', ety: '' }) + INTK.area(K, P5, r5, 0, v.x, 'fa') + INTK.curva(K, P5, r5, 'la gr', 0, 0.97)
          + K.t(8, 16, 'el área bajo la curva es el tiempo', 's tm', 'start'),
        v: { x: 0.2 }, metas: { x: 0.6 }, alto: 214,
        manijas: [{ k: 'x', min: 0.1, max: 0.9, paso: 0.1, rot: () => 'x', en: v => [P5.X(v.x), P5.Y(0)], de: x => P5.x(x) }],
        lee: v => `$t = \\tfrac12\\ln\\tfrac{3 - ${v.x}}{3(1 - ${v.x})} \\approx ${tx(t5(v.x))}$ h`,
        dice: v => (Math.abs(v.x - 0.6) < 1e-9 ? 'Justo: con 0.6 g pasan ½ ln 2 ≈ 0.35 h.' : `Con x = ${nm(v.x, 1)} pasan ${nm(t5(v.x))} h; la meta es 0.35 h.`) },
        'Desarmando, $t = \\tfrac12\\ln\\tfrac{3 - x}{3(1 - x)}$; con $\\tfrac12\\ln 2$: $3 - x = 6(1 - x)$, $x = 0.6$ g.')],
  ], 'Divide si arriba el grado no es menor, una fracción por factor (y por potencia), halla los números tapando e integra cada pieza.');
}
