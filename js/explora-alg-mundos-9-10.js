// Álgebra · mundos 9 (Fracciones Algebraicas) y 10 (Crecimiento Exponencial), Explora. Ejemplos propios.
{
  const P = XM.pasos;
  // ---------------------------------------------------------------------------------------------------------- alg-25a
  const rio = (v, K) => { const p = XM.plano(K, -5, 5, -6, 6, { H: 200, g: 1, gy: 2 }); return p.s + K.l(p.X(v.q), 8, p.X(v.q), 192, 'lf d') + XM.curva(K, p, x => (Math.abs(x - v.q) < 0.06 ? NaN : 2 / (x - v.q))); };
  // Solo se van los factores iguales; el hueco de la original se queda.
  const vFactores = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), A = c((2.6 - v.e) * 2);
    const ficha = (x, y, w, s, t) => K.r(x, y, w, 40, t, 9) + K.t(x + w / 2, y + 26, s);
    let a = K.l(50, 92, 290, 92, 'gr') + K.f(c(1 - v.e), ficha(105, 40, 130, 'x² − 9', 'fc') + ficha(105, 104, 130, 'x² + 3x', 'fc'));
    const q = c(v.q);
    a += K.f(c(v.e), K.f(1 - q * 0.85, ficha(70, K.lerp(40, 6, q), 96, 'x + 3', 'ff') + ficha(174, K.lerp(104, 128, q), 96, 'x + 3', 'ff')) +
      ficha(174, 40, 96, 'x − 3', 'fa') + ficha(70, 104, 96, 'x', 'fg')) + K.f(c(q * 2 - 1), K.t(170, 190, '(x − 3) / x', 'B ta'));
    const P = XM.plano(K, -6, 6, -4, 6, { H: 180 }), f = x => (x - 3) / x;
    let g = P.s + XM.curva(K, P, f, 'la gr', -6, -0.35) + XM.curva(K, P, f, 'la gr', 0.35, 6) + K.l(P.X(0), P.Y(6), P.X(0), P.Y(-4), 'lf gr d') + `<circle class="xf fop xv-late" cx="${K.n(P.X(-3))}" cy="${K.n(P.Y(2))}" r="6" style="stroke:var(--fire)"/>`;
    g += K.t(P.X(-3), P.Y(2) - 12, 'hueco en −3', 's tf') + K.t(P.X(0) + 6, P.Y(5.2), 'x ≠ 0', 's tf', 'start') + K.t(170, 200, 'x ≠ 0  y  x ≠ −3', 'b');
    const mal = ficha(122, 40, 96, 'x − 3', 'fa') + K.l(80, 92, 260, 92, 'gr') + ficha(145, 104, 50, 'x', 'fg') + K.l(128, 74, 158, 46, 'lf gr') + K.l(156, 138, 186, 110, 'lf gr') + K.t(170, 180, 'esa x no es factor: no se tacha', 'tf');
    return K.f(A, a) + K.f(c(1 - 2 * Math.abs(v.e - 3)), g) + K.f(c((v.e - 3.4) * 2), mal);
  };
  xpLec('alg-25a', [
    ['Lo que no se puede', xpMira('dibujo', 'Empecemos por la idea: una fracción **no existe** donde el denominador vale 0.', { dib: rio, v: { q: 1 }, alto: 210 }, [
      ['Dos entre x − 1. En 1, el denominador se anula.', {}, '$\\tfrac{2}{x - 1}, \\ x \\neq 1$'],
      ['Cerca de 1 el resultado crece sin parar.', {}, '$\\tfrac{2}{0.01} = 200$'],
      ['La recta punteada es una **asíntota**: la curva se acerca y no la toca.', {}, '$x = 1$'],
      ['Con x + 3, el prohibido es −3.', { q: -3 }, '$\\tfrac{2}{x + 3}, \\ x \\neq -3$'],
      ['El dominio son todos los demás.', {}, '$\\mathbb{R} - \\{-3\\}$'],
    ], 'Iguala a 0 el denominador: esos valores quedan fuera.'),
    xpFila('En $\\tfrac{x + 1}{x^2 - 2x - 8}$, pon los valores prohibidos, el menor primero.', ['menor', 'mayor'], ['−2', '4'], ['2', '−4', '−1'], 'Factoriza: dos que sumen −2 y multipliquen −8.', '$(x - 4)(x + 2) = 0$.')],
    ['Cancelar factores', xpMira('dibujo', 'Segunda idea: se cancelan **factores**, nunca términos.', { dib: vFactores, v: { e: 0, q: 0 }, alto: 210 }, [
      ['Parecen no tener nada en común.', {}, '$\\tfrac{x^2 - 9}{x^2 + 3x}$'],
      ['Factorizamos arriba y abajo.', { e: 1 }, '$\\tfrac{(x+3)(x-3)}{x(x+3)}$'],
      ['El factor x + 3 se repite: se cancela.', { e: 2, q: 1 }, '$\\tfrac{x - 3}{x}$'],
      ['El −3 sigue prohibido: la original no existía ahí.', { e: 3 }, '$x \\neq 0, \\ x \\neq -3$'],
      ['No se tacha la x de x − 3: no es factor.', { e: 4 }, '$\\tfrac{x - 3}{x} \\neq -3$'],
    ], 'Factoriza primero; cancela factores; recuerda lo prohibido.'),
    xpFila('$\\tfrac{x^2 + 5x}{x^2 - 25}$: pon lo que queda arriba y abajo.', ['arriba', 'abajo'], ['x', 'x − 5'], ['x + 5', '5x', '−5'], 'Arriba x(x + 5); abajo, diferencia de cuadrados.', '$\\tfrac{x}{x - 5}$.')],
    ['Hueco o río', xpMira('dibujo', 'Tercera idea: si el factor se cancela queda un **hueco**; si no, un **río**.', { dib: (v, K) => { const p = XM.plano(K, -4, 4, -3, 5, { H: 190 }); return p.s + K.f(1 - v.r, XM.curva(K, p, x => x + 1) + K.c(p.X(1), p.Y(2), 6, 'fop') + K.c(p.X(1), p.Y(2), 6, 'fn')) + K.f(v.r, K.l(p.X(1), 8, p.X(1), 182, 'lf d') + XM.curva(K, p, x => (Math.abs(x - 1) < 0.06 ? NaN : 1 / (x - 1) + 1))); }, v: { r: 0 }, alto: 200 }, [
      ['x² − 1 entre x − 1 es la recta x + 1.', {}, '$\\tfrac{(x-1)(x+1)}{x-1}$'],
      ['Pero en 1 no existe: le falta un punto. Es un hueco.', {}, '$x \\neq 1$'],
      ['En x entre x − 1 nada se cancela.', { r: 1 }, '$\\tfrac{x}{x - 1}$'],
      ['Ahí hay un río: la curva se parte en dos orillas.', {}, '$x = 1$'],
    ], 'Factor cancelado: hueco. Factor que queda abajo: asíntota.'),
    xpFila('$\\tfrac{(x - 2)(x + 4)}{(x - 2)(x - 5)}$: di qué hay en cada prohibido.', ['en 2', 'en 5'], ['hueco', 'río'], ['nada'], '¿Cuál factor se cancela?', 'El de 2 se cancela; el de 5 queda abajo.')],
    ['Ahora sí, un problema', xpMueve('Un sensor falla donde su fórmula, $\\tfrac{2}{x + 2}$, no existe. Mueve el río de $\\tfrac{2}{x - q}$ hasta ese valor.', 270, { q: 1 }, [xpRegla('q', -4, 4, 'valor prohibido')], { q: -2 }, rio, '$x + 2 = 0$ en $x = -2$.', { lee: v => `$x \\neq ${v.q}$` })],
  ], 'Factoriza, mira lo prohibido y cancela solo factores.');

  // ---------------------------------------------------------------------------------------------------------- alg-25b
  // Con x = 3: se cortan los dos enteros en el mismo tamaño y ya se pueden juntar.
  const vTamano = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), q = c(v.q);
    const barra = (y, partes, llenas, tono) => { let s = ''; for (let i = 0; i < partes; i++) s += K.r(20 + i * 300 / partes, y, 300 / partes - 1.5, 28, i < llenas ? tono : 'fc', 3); return s; };
    let h = K.t(20, 18, 'con x = 3', 's tm', 'start') + K.t(320, 18, '2/x', 's ta', 'end') + K.t(320, 78, '3/(x + 1)', 's tg', 'end');
    h += K.f(1 - c(v.e), barra(26, 3, 2, 'fa') + barra(86, 4, 3, 'fg')) + K.f(c(v.e), barra(26, 12, 8, 'fa') + barra(86, 12, 9, 'fg'));
    h += K.f(c(v.e), K.t(170, 70, '8 doceavos', 's ta') + K.t(170, 130, '9 doceavos', 's tg'));
    let junta = '';
    for (let i = 0; i < 17; i++) { const x = 20 + (i % 12) * 25, y = 148 + Math.floor(i / 12) * 26; junta += K.r(K.lerp(20 + (i < 8 ? i : i - 8) * 25, x, q), K.lerp(i < 8 ? 26 : 86, y, q), 23.5, 22, i < 8 ? 'fa' : 'fg', 3); }
    h += K.f(c(v.e - 1), junta + K.ar(330, 58, 330, 140, 'lm'));
    return h + K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 218, '2(x + 1) + 3x  arriba', 'b')) + K.f(c((v.e - 2.4) * 2), K.t(170, 220, '(5x + 2) / (x(x + 1))', 'b ta'));
  };
  // El menos de la resta voltea las dos fichas; luego se agrupa de a (x − 1).
  const vRaya = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), gira = v.q > 0.5, r = c(v.r);
    let h = K.t(20, 20, '5x', 's ta', 'start');
    for (let i = 0; i < 5; i++) h += K.f(i > 2 ? 1 - 0.85 * c(v.s * 2) : 1, K.r(20 + i * 36, 28, 30, 34, 'fa', 6) + K.t(35 + i * 36, 50, 'x', 's'));
    h += K.t(326, 114, gira ? '− 2x − 3' : '− (2x + 3)', 's tf', 'end');
    for (let i = 0; i < 2; i++) h += K.f(1 - 0.85 * c(v.s * 2), K.r(K.lerp(20 + i * 36, 128 + i * 36, c(v.s)), K.lerp(92, 28, c(v.s)), 30, 34, gira ? 'ff' : 'fa', 6) + K.t(K.lerp(35 + i * 36, 143 + i * 36, c(v.s)), K.lerp(114, 50, c(v.s)), gira ? '−x' : 'x', 's'));
    for (let i = 0; i < 3; i++) h += K.r(K.lerp(100 + i * 36, 22 + i * 36, r), K.lerp(92, 66, r), 26, 26, gira ? 'ff' : 'fa', 13) + K.t(K.lerp(113 + i * 36, 35 + i * 36, r), K.lerp(109, 83, r), gira ? '−1' : '1', 's');
    h += K.f(c(v.s * 2 - 1) * c((2.6 - v.e) * 2), [0, 1, 2].map(i => `<rect class="xf fn" x="${16 + i * 36}" y="23" width="38" height="74" rx="10" style="stroke:var(--gold)"/>`).join('') + K.t(160, 128, '3x − 3 = 3 (x − 1)', 'b tg'));
    return h + K.f(c(v.e - 2), K.r(70, 130, 200, 30, 'fg', 8) + K.t(170, 150, '3 (x − 1)') + K.l(60, 168, 280, 168, 'gr') + K.r(122, 176, 96, 30, 'fg', 8) + K.t(170, 196, 'x − 1') +
      K.f(c(v.e * 2 - 5), K.l(162, 158, 236, 134, 'lf gr') + K.l(132, 204, 208, 180, 'lf gr') + VV.chip(304, 168, '= 3', 'fa')));
  };
  // Factores arriba y abajo: las parejas iguales se anulan.
  const vFrente = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), q = c(v.q), r = c(v.r);
    const arriba = [['x', 0], ['3', 1], ['3', 2]], abajo = [['2', 0], ['3', 1], ['x', 2], ['x', 3]];
    const xa = i => K.lerp(i ? 214 + (i - 1) * 46 : 70, 108 + i * 62, q), xb = i => K.lerp(i < 2 ? 52 + i * 46 : 214 + (i - 2) * 46, 77 + i * 62, q);
    let h = K.l(K.lerp(40, 50, q), 100, K.lerp(124, 290, q), 100, 'gr') + K.f(1 - q, K.l(190, 100, 300, 100, 'gr') + K.t(157, 107, v.p > 0.5 ? '·' : '÷', 'B tg'));
    const volteo = c(v.p), y2a = K.lerp(140, 60, volteo), y2b = K.lerp(60, 140, volteo);
    arriba.forEach(([s, i]) => { h += K.f((i === 1 || i === 0) && v.r > 0.5 ? 0.15 : 1, VV.bola(xa(i), i && q < 0.5 ? y2a : 66, 19, s === 'x' ? 'fg' : 'fa', s)); });
    abajo.forEach(([s, i]) => { h += K.f((i === 1 || i === 2) && v.r > 0.5 ? 0.15 : 1, VV.bola(xb(i), i > 1 && q < 0.5 ? y2b : 134, 19, s === 'x' ? 'fg' : 'fa', s)); });
    h += K.f(r, K.l(xa(1) - 4, 84, xb(1) + 4, 116, 'lf gr') + K.l(xa(0) + 12, 82, xb(2) - 12, 118, 'lf gr') + K.t(170, 196, '3 / (2x)', 'B ta'));
    h += K.f(c((v.e - 0.5) * 2), K.t(170, 28, 'se cancela antes de multiplicar', 's tm'));
    return h + K.f(c(1 - q) * volteo, K.t(245, 190, 'volteada', 's tg'));
  };
  xpLec('alg-25b', [
    ['El mismo denominador', xpMira('dibujo', 'Empecemos por la idea: para sumar, las partes deben ser **del mismo tamaño**.', { dib: vTamano, v: { e: 0, q: 0 }, alto: 230 }, [
      ['Los denominadores son x y x + 1: distintos.', {}, '$\\text{común: } x(x+1)$'],
      ['A cada fracción se le multiplica lo que le falta, arriba y abajo.', { e: 1 }, '$\\tfrac{x+1}{x+1} = 1$'],
      ['Se suman los de arriba.', { e: 2, q: 1 }, '$2x + 2 + 3x$'],
      ['El de abajo no se suma: es el tamaño.', { e: 3 }, '$\\tfrac{5x + 2}{x(x+1)}$'],
    ], 'Común denominador: lo que le falta a cada una, arriba y abajo.'),
    xpFila('$\\tfrac{4}{x} + \\tfrac{1}{x + 2}$ sobre $x(x + 2)$: arriba queda $\\square x + \\square$.', ['de x', 'número'], ['5', '8'], ['4', '6', '2'], '4(x + 2) + x.', '$5x + 8$.')],
    ['Restar con cuidado', xpMira('dibujo', 'Segunda idea: la raya es un **paréntesis**: el menos entra a todo.', { dib: vRaya, v: { e: 0, q: 0, r: 0, s: 0 }, alto: 214 }, [
      ['Mismo denominador: se restan los de arriba.', {}, '$5x - (2x + 3)$'],
      ['El menos cambia el 2x y también el 3.', { q: 1 }, '$5x - 2x - 3$'],
      ['Queda 3x − 3, que es 3 por x − 1.', { r: 1, s: 1, e: 1 }, '$3(x - 1)$'],
      ['Se cancela y da 3, para x distinto de 1.', { e: 3 }, '$3$'],
    ], 'Pon paréntesis al numerador que se resta.'),
    xpFila('$\\tfrac{7x + 2}{x + 4} - \\tfrac{3x - 5}{x + 4}$: arriba queda $\\square x + \\square$.', ['de x', 'número'], ['4', '7'], ['−3', '10', '3'], '2 menos −5.', '$4x + 7$.')],
    ['Multiplicar y dividir', xpMira('dibujo', 'Tercera idea: multiplicar es **de frente**; dividir, por la volteada.', { dib: vFrente, v: { p: 0, q: 0, r: 0, e: 0 }, alto: 210 }, [
      ['Dividir entre una fracción es multiplicar por su recíproca.', { p: 1 }, '$\\tfrac{x}{6} \\cdot \\tfrac{9}{x^2}$'],
      ['De frente: arriba con arriba, abajo con abajo.', { q: 1 }, '$\\tfrac{9x}{6x^2}$'],
      ['Se cancelan 3 y x.', { r: 1 }, '$\\tfrac{3}{2x}$'],
      ['Mejor cancelar antes de multiplicar.', { e: 1 }, '$\\tfrac{x}{6} \\cdot \\tfrac{9}{x \\cdot x}$'],
    ], 'Voltea la segunda y cancela antes de multiplicar.'),
    xpFila('$\\tfrac{x^2}{10} \\div \\tfrac{x}{15}$: pon el resultado simplificado.', ['arriba', 'abajo'], ['3x', '2'], ['x', '5', '150'], '$\\tfrac{x^2}{10} \\cdot \\tfrac{15}{x}$.', '$\\tfrac{3x}{2}$.')],
    ['Ahora sí, un problema', xpFila('Una bomba llena en x horas y otra en $x + 5$. Juntas, en una hora: $\\tfrac1x + \\tfrac{1}{x+5}$. Arriba queda $\\square x + \\square$.', ['de x', 'número'], ['2', '5'], ['1', '10', '6'], 'x + 5 más x.', '$\\tfrac{2x + 5}{x(x + 5)}$.')],
  ], 'Mismo tamaño para sumar; de frente para multiplicar.');

  // ---------------------------------------------------------------------------------------------------------- alg-101
  const dos = (v, K) => { const p = XM.plano(K, -1, 7, -1, 7, { H: 200 }); return p.s + XM.curva(K, p, x => v.m * x + v.b) + XM.curva(K, p, x => 6 - x, 'lf gr') + (v.px != null ? K.c(p.X(v.px), p.Y(v.py), 6, 'fA') : ''); };
  // Sumar las dos ecuaciones da una recta vertical que pasa por el mismo punto.
  const vSuma = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), P = XM.plano(K, -1, 7, -2, 10, { H: 190, gy: 2 });
    let h = P.s + XM.curva(K, P, x => (16 - 3 * x) / 2, 'la gr') + XM.curva(K, P, x => (5 * x - 8) / 2, 'lg gr') + K.t(P.X(0.1), P.Y(9.2), '3x + 2y = 16', 's ta', 'start') + K.t(P.X(6.9), P.Y(1.4), '5x − 2y = 8', 's tg', 'end');
    h += K.f(c(1 - v.e), K.t(170, 208, '+2y  y  −2y: opuestos', 'tm'));
    h += K.f(c(v.e), K.l(P.X(3), P.Y(10), P.X(3), P.Y(-2), 'lf gr') + K.t(P.X(3) + 6, P.Y(-1.2), 'x = 3', 'tf', 'start'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 1)), K.t(170, 208, 'sumadas:  8x = 24', 'b tf'));
    h += K.f(c(v.e - 1), VV.punto(P.X(3), P.Y(3.5), 'fA', 6)) + K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 208, '9 + 2y = 16 → y = 3.5', 'b ta'));
    return h + K.f(c((v.e - 2.4) * 2), K.t(170, 208, 'por −2 la recta no cambia, sí la suma', 'to'));
  };
  // Reemplazar: el punto está en las dos rectas.
  const vReemplaza = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), P = XM.plano(K, -1, 7, -2, 14, { H: 190, gy: 2 }), x = Math.max(0.5, v.x);
    let h = P.s + XM.curva(K, P, t => 2 * t - 1, 'la gr') + K.t(P.X(6.9), P.Y(12.4), 'y = 2x − 1', 's ta', 'end');
    h += K.f(c(v.e), XM.curva(K, P, t => 14 - 3 * t, 'lg gr') + K.t(P.X(0.4), P.Y(13), '3x + y = 14', 's tg', 'start'));
    h += K.f(c(v.e - 1), K.l(P.X(x), P.Y(2 * x - 1), P.X(x), P.Y(14 - 3 * x), 'lf gr d') + VV.punto(P.X(x), P.Y(2 * x - 1), 'fA', 4.5) + K.c(P.X(x), P.Y(14 - 3 * x), 4.5, 'fG'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 1)), K.t(170, 208, '3x + (2x − 1) = 14', 'b'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 208, '5x = 15', 'b tf'));
    return h + K.f(c((v.e - 2.4) * 2), K.t(170, 208, 'x = 3,  y = 2 · 3 − 1 = 5', 'b to'));
  };
  xpLec('alg-101', [
    ['Cumplir las dos', xpMira('dibujo', 'Empecemos por la idea: la solución es el punto que está **en las dos rectas**.', { dib: dos, v: { m: 1, b: 2, px: 5, py: 1 }, alto: 210 }, [
      ['La roja: los pares que suman 6.', {}, '$x + y = 6$'],
      ['El punto (5, 1) suma 6, pero no está en la otra.', {}, '$5 + 1 = 6$'],
      ['En el cruce se cumplen las dos.', { px: 2, py: 4 }, '$(2, 4)$'],
      ['Se comprueba en ambas ecuaciones.', {}, '$y = x + 2: \\ 4 = 2 + 2$'],
      ['Paralelas: ninguna. La misma recta: infinitas.', { m: -1, b: 3, px: null, py: null }, '$0 = 3 \\ \\text{no}$'],
    ], 'Una solución de un sistema cumple todas las ecuaciones.'),
    xpMueve('La roja es $x + y = 6$ y la otra, $y = x - 2$. Lleva el punto al cruce.', 300, { m: 1, b: -2, px: 1, py: 1 }, [xpRegla('px', 0, 6, 'x'), xpRegla('py', 0, 6, 'y')], { px: 4, py: 2 }, dos, '$4 + 2 = 6$ y $2 = 4 - 2$.', { lee: v => `$(${v.px}, ${v.py})$` })],
    ['Eliminar', xpMira('dibujo', 'Segunda idea: sumando las ecuaciones se **elimina** una letra.', { dib: vSuma, v: { e: 0 }, alto: 216 }, [
      ['Los de y son opuestos: 2y y −2y.', {}, '$2y - 2y = 0$'],
      ['Se suman las dos ecuaciones.', { e: 1 }, '$8x = 24$'],
      ['x vale 3; se pone en cualquiera y sale y.', { e: 2 }, '$9 + 2y = 16$'],
      ['Si no son opuestos, se multiplica antes una ecuación entera.', { e: 3 }, '$-2 \\cdot (\\ldots)$'],
    ], 'Haz opuestos los coeficientes de una letra y suma.'),
    xpFila('$2x + y = 11$ y $x - y = 1$. Pon 3x, x, y.', ['3x =', 'x', 'y'], ['12', '4', '3'], ['10', '5', '2'], 'Suma: la y se va.', '$3x = 12$; $4 - y = 1$.')],
    ['Sustituir', xpMira('dibujo', 'Tercera idea: si una letra ya está despejada, se **reemplaza** en la otra.', { dib: vReemplaza, v: { e: 0, x: 1 }, alto: 216 }, [
      ['La primera dice cuánto vale y.', {}, '$y = 2x - 1$'],
      ['Se pone ese paquete en la segunda, con paréntesis.', { e: 1 }, '$3x + (2x - 1) = 14$'],
      ['Ahora hay una sola letra.', { e: 2, x: 2.4 }, '$5x = 15$'],
      ['x es 3 y, al volver, y es 5.', { e: 3, x: 3 }, '$y = 2 \\cdot 3 - 1$'],
    ], 'Reemplaza el paquete completo y vuelve por la otra letra.'),
    xpFila('$x = y + 3$ y $2x + y = 18$. Pon 3y, y, x.', ['3y =', 'y', 'x'], ['12', '4', '7'], ['15', '5', '21'], '$2(y + 3) + y = 18$.', '$3y = 12$.')],
    ['Ahora sí, un problema', xpFila('3 jugos y 2 tortas valen 25 mil; 1 jugo y 2 tortas, 15 mil. Pon cada precio (miles).', ['jugo', 'torta'], ['5', '5'], ['10', '4', '7.5'], 'Resta las dos compras.', '2 jugos valen 10; luego $2t = 10$.')],
  ], 'El cruce: se halla eliminando o sustituyendo.');

  // ---------------------------------------------------------------------------------------------------------- alg-102
  const cor = (v, K) => { const p = XM.plano(K, -4, 4, -2, 10, { H: 200, gy: 2 }), d = Math.max(0, v.b + 1 / 4); return p.s + XM.curva(K, p, x => x * x) + XM.curva(K, p, x => x + v.b, 'lf gr') + (v.b > -0.25 ? [1, -1].map(s => { const x = 0.5 + s * Math.sqrt(d); return K.c(p.X(x), p.Y(x * x), 6, 'fA'); }).join('') : ''); };
  // Las dos fracciones simples sumadas caen sobre la curva original.
  const vPartes2 = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), P = XM.plano(K, -6, 5, -8, 8, { H: 190, gy: 2 });
    const tres = (f, cls) => XM.curva(K, P, f, cls, -6, -2.12) + XM.curva(K, P, f, cls, -1.88, 0.88) + XM.curva(K, P, f, cls, 1.12, 5);
    const ok = Math.abs(v.A - 2) < 0.02 && Math.abs(v.B - 3) < 0.02;
    let h = P.s + tres(x => (5 * x + 1) / ((x - 1) * (x + 2)), 'la gr');
    h += K.f(c(v.e), tres(x => v.A / (x - 1) + v.B / (x + 2), ok ? 'lo gr d' : 'lg gr d'));
    h += K.f(c(v.e), K.t(24, 22, `A/(x−1) + B/(x+2)`, 's tg', 'start') + K.t(316, 22, `A = ${K.sig(Math.round(v.A))}   B = ${K.sig(Math.round(v.B))}`, 's', 'end'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 208, '5x + 1 = A(x + 2) + B(x − 1)', 'b'));
    return h + K.f(c((v.e - 2.4) * 2), K.t(170, 208, '2/(x − 1) + 3/(x + 2): es la misma', 'to'));
  };
  // Un factor al cuadrado pide dos pisos.
  const vRepetido = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), P = XM.plano(K, -3, 7, -6, 14, { H: 190, gy: 4 });
    const dos = (f, cls) => XM.curva(K, P, f, cls, -3, 1.85) + XM.curva(K, P, f, cls, 2.15, 7);
    const ok = Math.abs(v.A - 3) < 0.02 && Math.abs(v.B - 7) < 0.02;
    let a = P.s + dos(x => (3 * x + 1) / (x - 2) ** 2, 'la gr') + K.f(c(v.e), dos(x => v.A / (x - 2) + v.B / (x - 2) ** 2, ok ? 'lo gr d' : 'lg gr d') +
      K.t(24, 22, 'A/(x−2) + B/(x−2)²', 's tg', 'start') + K.t(316, 22, `A = ${Math.round(v.A)}   B = ${Math.round(v.B)}`, 's', 'end'));
    a += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 208, '3x + 1 = A(x − 2) + B', 'b'));
    const Q = XM.plano(K, -4, 4, -1, 6, { H: 180 });
    const b = Q.s + XM.curva(K, Q, x => x * x + 1, 'lg gr') + K.l(Q.X(0), Q.Y(0), Q.X(0), Q.Y(1), 'lf gr') + K.t(Q.X(0) + 8, Q.Y(0.3), 'no toca el eje', 's tf', 'start') + K.t(170, 204, 'sobre x² + 1 va  Bx + C', 'b');
    return K.f(c((2.6 - v.e) * 2), a) + K.f(c((v.e - 2.4) * 2), b);
  };
  xpLec('alg-102', [
    ['Curvas que se cruzan', xpMira('dibujo', 'Empecemos por la idea: una recta y una parábola se cruzan **0, 1 o 2 veces**.', { dib: cor, v: { b: 2 }, alto: 210 }, [
      ['y = x² con y = x + 2: dos cruces.', {}, '$x^2 = x + 2$'],
      ['Se iguala y sale una cuadrática.', {}, '$x^2 - x - 2 = 0$'],
      ['x es 2 o −1: los puntos (2, 4) y (−1, 1).', {}, '$(x - 2)(x + 1) = 0$'],
      ['Si la recta baja, los cruces se juntan y desaparecen.', { b: -1.5 }, '$\\text{discriminante} < 0$'],
    ], 'Iguala, resuelve y vuelve por la otra coordenada.'),
    xpMueve('Sube la recta $y = x + b$ hasta que uno de los cruces sea el punto $(-2, 4)$.', 270, { b: 0 }, [xpRegla('b', -1, 6, 'b')], { b: 6 }, cor, '$4 = -2 + 6$; el otro cruce es $(3, 9)$.', { lee: v => `$y = x + ${v.b}$` })],
    ['Desarmar una fracción', xpMira('dibujo', 'Segunda idea: una fracción grande es **suma de fracciones simples**.', { dib: vPartes2, v: { e: 0, A: 1, B: 1 }, alto: 216 }, [
      ['Dos factores abajo: dos fracciones simples.', { e: 1 }, '$\\tfrac{A}{x-1} + \\tfrac{B}{x+2}$'],
      ['Después se quitan denominadores.', { e: 2 }, '$5x + 1 = A(x+2) + B(x-1)$'],
      ['Con x = 1 se apaga B y queda A.', { A: 2, e: 1.4 }, '$A = 2$'],
      ['Con x = −2 se apaga A y queda B.', { B: 3 }, '$B = 3$'],
      ['Al sumarlas vuelve la original.', { e: 3 }, '$\\tfrac{2}{x-1} + \\tfrac{3}{x+2}$'],
    ], 'Escoge x que apague una letra y halla la otra.'),
    xpFila('$\\tfrac{7x - 2}{x(x - 1)} = \\tfrac{A}{x} + \\tfrac{B}{x - 1}$. Pon A y B.', ['A', 'B'], ['2', '5'], ['−2', '7', '3'], 'Con x = 0: −2 = −A. Con x = 1: 5 = B.', '$\\tfrac2x + \\tfrac{5}{x-1}$.')],
    ['Cuando se repite', xpMira('dibujo', 'Tercera idea: un factor **repetido** pide una fracción por cada potencia.', { dib: vRepetido, v: { e: 0, A: 1, B: 1 }, alto: 216 }, [
      ['El factor x − 2 está al cuadrado.', { e: 1 }, '$\\tfrac{A}{x-2} + \\tfrac{B}{(x-2)^2}$'],
      ['Después se quitan denominadores.', { e: 2 }, '$3x + 1 = A(x-2) + B$'],
      ['En 2 queda B: siete.', { B: 7, e: 1.4 }, '$B = 7$'],
      ['Y comparando los de x, A es 3.', { A: 3 }, '$A = 3$'],
      ['Un cuadrático que no se factoriza lleva Bx + C.', { e: 3 }, '$\\tfrac{Bx + C}{x^2 + 1}$'],
    ], 'Repetido: una por potencia. Cuadrático irreducible: $Bx + C$.'),
    xpFila('$\\tfrac{4x + 9}{(x + 1)^2} = \\tfrac{A}{x+1} + \\tfrac{B}{(x+1)^2}$. Pon A y B.', ['A', 'B'], ['4', '5'], ['9', '13', '−4'], 'Los de x dan A; en x = −1 queda B.', '$4(x + 1) + 5$.')],
    ['Ahora sí, un problema', xpFila('Dos números suman 11 y sus cuadrados, 73. Ponlos, el menor primero.', ['menor', 'mayor'], ['3', '8'], ['5', '6', '4'], '$x^2 + (11 - x)^2 = 73$.', '$9 + 64 = 73$.')],
  ], 'Iguala para cruzar; apaga letras para desarmar.');

  // ---------------------------------------------------------------------------------------------------------- alg-71
  const ex = (v, K) => { const p = XM.plano(K, -4, 4, -1, 9, { H: 200, gy: 2 }); return p.s + XM.curva(K, p, x => v.a * v.b ** x + v.k) + K.l(18, p.Y(v.k), 322, p.Y(v.k), 'lf d') + K.c(p.X(0), p.Y(v.a + v.k), 6, 'fA'); };
  xpLec('alg-71', [
    ['Multiplicar cada paso', xpMira('dibujo', 'Empecemos por la idea: en la exponencial cada paso **multiplica** por lo mismo.', { dib: ex, v: { a: 1, b: 2, k: 0 }, alto: 210 }, [
      ['Dos a la x: 1, 2, 4, 8… cada paso duplica.', {}, '$y = 2^x$'],
      ['Hacia la izquierda se parte a la mitad, sin llegar a 0.', {}, '$2^{-3} = \\tfrac18$'],
      ['En x = 0 siempre vale 1.', {}, '$b^0 = 1$'],
      ['Con base menor que 1, baja.', { b: 0.5 }, '$y = (\\tfrac12)^x$'],
      ['La base es positiva y distinta de 1.', {}, '$b > 0, \\ b \\neq 1$'],
    ], '$y = b^x$: crece si $b > 1$ y decrece si $0 < b < 1$.'),
    xpMueve('La curva $y = a \\cdot 2^x$ corta el eje y en **3**. Mueve a.', 270, { a: 1, b: 2, k: 0 }, [xpRegla('a', 1, 5, 'a')], { a: 3 }, ex, 'En 0 vale $a \\cdot 1 = 3$.', { lee: v => `$${v.a} \\cdot 2^0 = ${v.a}$` })],
    ['El piso', xpMira('dibujo', 'Segunda idea: la **asíntota** es el piso al que se acerca.', { dib: ex, v: { a: 1, b: 2, k: 0 }, alto: 210 }, [
      ['Sin sumar nada, el piso es 0.', {}, '$y = 0$'],
      ['Si se suma 3, todo sube: el piso también.', { k: 3 }, '$y = 2^x + 3$'],
      ['Un café se enfría hacia la temperatura del cuarto: ese es su piso.', { a: 5, b: 0.6, k: 2 }, '$y = 5 \\cdot 0.6^x + 2$'],
      ['Se acerca siempre y no lo cruza.', {}, '$y > 2$'],
    ], '$y = a \\cdot b^x + k$: asíntota $y = k$.'),
    xpMueve('Mueve k hasta que el piso sea **4** y mira por dónde corta el eje.', 270, { a: 1, b: 2, k: 0 }, [xpRegla('k', 0, 5, 'k')], { k: 4 }, ex, '$y = 2^x + 4$ corta en 5.', { lee: v => `$y = 2^x + ${v.k}$` })],
    ['El número e', xpMira('dibujo', 'Tercera idea: si el crecimiento se reparte en **muchos pedacitos**, aparece e.', { dib: (v, K) => [2, 2.25, 2.44, 2.61, 2.71].map((x, i) => K.f(v.n - i, K.r(30 + i * 58, 150 - x * 40, 46, x * 40, 'fa') + K.t(53 + i * 58, 142 - x * 40, x, 's') + K.t(53 + i * 58, 168, ['1', '2', '4', '12', '365'][i], 's tm'))).join(''), v: { n: 0 }, alto: 180 }, [
      ['Un peso al 100 % anual, pagado una vez: queda 2.', { n: 1 }, '$(1 + 1)^1$'],
      ['En dos mitades: 1.5 por 1.5.', { n: 2 }, '$(1 + \\tfrac12)^2 = 2.25$'],
      ['En doce meses sube a 2.61.', { n: 4 }, '$(1 + \\tfrac{1}{12})^{12}$'],
      ['Con 365 días, 2.71. Y ya casi no sube más.', { n: 5 }, '$e \\approx 2.718$'],
    ], '$(1 + \\tfrac1n)^n$ se acerca a $e \\approx 2.718$.'),
    xpFila('Pon los valores de $y = 3 \\cdot 2^x$.', ['x = 0', 'x = 2', 'x = −1'], ['3', '12', '1.5'], ['36', '0', '6'], 'Primero la potencia, luego por 3.', '$3$, $3 \\cdot 4$ y $3 \\div 2$.')],
    ['Ahora sí, un problema', xpFila('Un cultivo de 50 células se triplica cada día. Pon las que hay el día 1 y el día 3.', ['día 1', 'día 3'], ['150', '1350'], ['450', '600', '200'], '$50 \\cdot 3^x$.', '$50 \\cdot 27 = 1350$.')],
  ], 'Cada paso multiplica; k es el piso.');

  // ---------------------------------------------------------------------------------------------------------- alg-13b
  const ahorro = (v, K) => Array.from({ length: Math.round(v.n) + 1 }, (_, i) => { const s = 100 + v.r * i, c = 100 * (1 + v.r / 100) ** i, u = 0.5; return K.r(20 + i * 52, 170 - s * u, 20, s * u, 'fa') + K.f(v.c, K.r(42 + i * 52, 170 - c * u, 20, c * u, 'fg')); }).join('');
  // Veinticuatro meses: cada barra es la anterior por 1.01.
  const vMensual = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), n = Math.max(12, v.n), X = i => 22 + i * 12.4, base = 160;
    let h = K.l(14, base, 326, base, 'lm');
    for (let i = 0; i < Math.round(n); i++) {
      const alto = 80 * K.lerp(1, 1.01 ** (i + 1), c(v.e - 2));
      h += K.f(c(v.e), K.r(X(i), base - alto, 10, alto, i < 12 ? 'fa' : 'fg', 2));
    }
    h += [0, 12, 24].filter(m => m <= n + 0.5).map(m => K.l(X(m) - 1, base, X(m) - 1, base + 8) + K.t(X(m) - 1, base + 24, `mes ${m}`, 's tm')).join('');
    h += K.f(c(1 - v.e), VV.chip(96, 60, '12 % al año', 'fa') + VV.chip(236, 60, 'cada mes', 'fg'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 1)), K.t(170, 40, '12 % ÷ 12 = 1 % cada mes', 'b ta'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 40, '2 años × 12 = 24 períodos', 'b tg'));
    return h + K.f(c((v.e - 2.4) * 2), K.t(170, 36, '× 1.01 veinticuatro veces', 'b') + K.t(170, 60, 'M = C (1 + j/m)^(m·t)', 's tm'));
  };
  xpLec('alg-13b', [
    ['Interés simple', xpMira('dibujo', 'Empecemos por la idea: en el **simple** se gana siempre sobre lo mismo.', { dib: ahorro, v: { n: 0, r: 20, c: 0 }, alto: 180 }, [
      ['Se guardan 100 al 20 % anual simple.', {}, '$C = 100$'],
      ['Cada año se ganan 20, siempre sobre los 100.', { n: 2 }, '$I = C \\cdot i \\cdot t$'],
      ['A los 5 años se han ganado 100.', { n: 5 }, '$100 \\cdot 0.2 \\cdot 5 = 100$'],
      ['Crece en línea recta, como una escalera.', {}, '$M = C(1 + it)$'],
    ], 'Simple: $M = C(1 + it)$.'),
    xpFila('300 mil al 4 % anual simple, 5 años. Pon lo que gana por año, en total y el monto (miles).', ['por año', 'en total', 'monto'], ['12', '60', '360'], ['20', '320', '1200'], 'El 4 % de 300.', '$12 \\cdot 5 = 60$.')],
    ['Interés compuesto', xpMira('dibujo', 'Segunda idea: en el **compuesto** también ganan los intereses.', { dib: ahorro, v: { n: 1, r: 20, c: 1 }, alto: 180 }, [
      ['El primer año son iguales.', {}, '$100 \\cdot 1.2 = 120$'],
      ['El segundo, el 20 % se toma de 120: ya gana más.', { n: 2 }, '$120 \\cdot 1.2 = 144$'],
      ['Cada año multiplica por 1.2.', { n: 5 }, '$100 \\cdot 1.2^5 \\approx 249$'],
      ['Crece como una exponencial.', {}, '$M = C(1 + i)^t$'],
    ], 'Compuesto: $M = C(1 + i)^t$.'),
    xpFila('500 mil al 10 % anual compuesto. Pon el monto tras 1 y tras 2 años (miles).', ['1 año', '2 años'], ['550', '605'], ['600', '510', '1000'], 'El segundo 10 % es de 550.', '$550 \\cdot 1.1 = 605$.')],
    ['La tasa del período', xpMira('dibujo', 'Tercera idea: si capitaliza cada mes, la tasa **se reparte** y los períodos se multiplican.', { dib: vMensual, v: { e: 0, n: 12 }, alto: 192 }, [
      ['Nominal 12 % anual, capitaliza mensual.', {}, '$j = 12\\,\\%, \\ m = 12$'],
      ['Cada mes paga la doceava parte: 1 %.', { e: 1 }, '$\\tfrac{12\\,\\%}{12}$'],
      ['En dos años hay 24 períodos.', { e: 2, n: 24 }, '$2 \\cdot 12 = 24$'],
      ['Y se multiplica 24 veces.', { e: 3 }, '$M = C(1 + \\tfrac{j}{m})^{mt}$'],
    ], 'Tasa por período y número de períodos.'),
    xpFila('8 % anual, capitaliza **trimestral**, 3 años. Pon la tasa del trimestre y los períodos.', ['tasa', 'períodos'], ['2 %', '12'], ['4 %', '3', '24 %'], 'Cuatro trimestres por año.', '$8 \\div 4$ y $4 \\cdot 3$.')],
    ['Ahora sí, un problema', xpFila('1000 (miles) al 10 % compuesto 2 años, o al 11 % simple 2 años. Pon los dos montos y el mejor.', ['compuesto', 'simple', 'mejor'], ['1210', '1220', 'simple'], ['compuesto', '1200', '1110'], '1000 · 1.21; 1000 + 220.', 'En solo dos años gana el simple.')],
  ], 'Simple suma; compuesto multiplica.');

  // ---------------------------------------------------------------------------------------------------------- alg-72
  const lg = (v, K) => { const p = XM.plano(K, -3, 9, -3, 4, { H: 200 }); return p.s + K.f(v.e, XM.curva(K, p, x => 2 ** x, 'lg gr') + XM.curva(K, p, x => x, 'lm d')) + XM.curva(K, p, x => (x > 0.02 ? Math.log2(x) : NaN)) + (v.x > 0 ? K.c(p.X(v.x), p.Y(Math.log2(v.x)), 6, 'fF') : ''); };
  // 32 son cinco doses; un 8 es un grupo de tres.
  const vOtraBase = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = i => 40 + i * 52;
    let h = K.t(170, 28, v.e < 0.5 ? '8 elevado a y = 32' : '32 son cinco factores 2', 'b');
    h += K.f(c(1 - v.e), VV.chip(92, 80, '8', 'fg') + VV.chip(150, 80, '8 · 8 = 64', 'fc') + K.t(260, 85, '¿32?', 'b tf'));
    h += K.f(c(v.e), [0, 1, 2, 3, 4].map(i => VV.bola(X(i), 80, 20, i < 3 ? 'fa' : 'fg', '2')).join('') + `<circle class="xf fn d" cx="${X(5)}" cy="80" r="20"/>`);
    h += K.f(c(v.e - 1), `<rect class="xf fn" x="14" y="52" width="156" height="56" rx="16" style="stroke:var(--c-ink)"/><rect class="xf fn d" x="170" y="52" width="156" height="56" rx="16" style="stroke:var(--gold)"/>` + K.t(92, 130, 'un 8 completo', 's ta') + K.t(248, 130, '⅔ de otro 8', 's tg'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 176, 'y = 1 + ⅔ = 5/3', 'B ta'));
    return h + K.f(c((v.e - 2.4) * 2), K.t(170, 162, 'doses de 32  ÷  doses de 8', 's tm') + K.t(170, 188, 'log₈ 32 = log₂ 32 / log₂ 8 = 5/3', 'b'));
  };
  xpLec('alg-72', [
    ['La pregunta del exponente', xpMira('dibujo', 'Empecemos por la idea: el logaritmo pregunta **¿a qué exponente?**', { dib: lg, v: { e: 0, x: 1 }, alto: 210 }, [
      ['¿A qué exponente va el 2 para dar 8? A 3.', { x: 8 }, '$\\log_2 8 = 3$'],
      ['Para dar 4, a 2. Para dar 1, a 0.', { x: 1 }, '$\\log_2 1 = 0$'],
      ['Para dar un medio, a −1.', { x: 0.5 }, '$\\log_2 \\tfrac12 = -1$'],
      ['De 0 o de negativos no hay: ninguna potencia de 2 los da.', {}, '$x > 0$'],
      ['Es el espejo de la exponencial.', { e: 1 }, '$\\log_b x = y \\Leftrightarrow b^y = x$'],
    ], '$\\log_b x = y$ significa $b^y = x$, con $x > 0$.'),
    xpFila('Pon cada logaritmo.', ['log₃ 81', 'log₅ 1/25', 'log₁₀ 1000'], ['4', '−2', '3'], ['27', '2', '100'], '¿A qué exponente?', '$3^4$, $5^{-2}$ y $10^3$.')],
    ['Cuentas con exponentes', xpMira('dibujo', 'Segunda idea: los logaritmos **suman** donde había producto.', { dib: (v, K) => XM.barra(K, 30, [[2, 'log₂ 4 = 2', 'fa'], [3, 'log₂ 8 = 3', 'fg']], { T: 6 }) + K.f(v.n, XM.barra(K, 80, [[5, 'log₂ 32 = 5', 'ff']], { T: 6 })) + K.t(170, 140, v.p, 'ta'), v: { n: 0, p: '' }, alto: 160 }, [
      ['4 por 8 es 32. Sus exponentes: 2 y 3.', {}, '$4 \\cdot 8 = 2^2 \\cdot 2^3$'],
      ['El del producto es la suma: 5.', { n: 1 }, '$\\log (xy) = \\log x + \\log y$'],
      ['El del cociente, la resta.', { p: 'log x/y = log x − log y' }, '$\\log \\tfrac{x}{y}$'],
      ['Y el exponente baja a multiplicar.', { p: 'log xⁿ = n log x' }, '$\\log x^n = n \\log x$'],
      ['La suma no se reparte.', {}, '$\\log(x + y) \\neq \\log x + \\log y$'],
    ], 'Producto: suma. Cociente: resta. Potencia: multiplica.'),
    xpFila('Si $\\log 2 = a$ y $\\log 3 = b$, pon cada uno.', ['log 6', 'log 8', 'log 3/2'], ['a + b', '3a', 'b − a'], ['ab', 'a³', 'a − b'], '6 = 2 · 3; 8 = 2³.', 'Suma, múltiplo y resta.')],
    ['Cambiar de base', xpMira('dibujo', 'Tercera idea: con una sola base se calculan **todas**.', { dib: vOtraBase, v: { e: 0 }, alto: 200 }, [
      ['¿8 a la qué da 32? No es entero.', {}, '$8^y = 32$'],
      ['Los dos son potencias de 2.', { e: 1 }, '$2^{3y} = 2^5$'],
      ['La respuesta es cinco tercios.', { e: 2 }, '$y = \\tfrac53$'],
      ['Es un cociente de logaritmos en base 2.', { e: 3 }, '$\\log_8 32 = \\tfrac{\\log_2 32}{\\log_2 8}$'],
    ], '$\\log_b x = \\tfrac{\\log_c x}{\\log_c b}$.'),
    xpFila('$\\log_{9} 27$ en base 3: pon arriba, abajo y el resultado.', ['log₃ 27', 'log₃ 9', 'resultado'], ['3', '2', '3/2'], ['2/3', '9', '1/3'], '¿A qué exponente va el 3?', '$\\tfrac32$.')],
    ['Ahora sí, un problema', xpFila('En una escala, $L = \\log_{10} I$. Pon L para $I = 10^4$ y cuántas veces crece I si L sube 2.', ['L', 'veces'], ['4', '100'], ['40', '2', '20'], 'Cada unidad de L es por 10.', '$10^2 = 100$ veces.')],
  ], 'El logaritmo es un exponente: por eso suma.');

  // ---------------------------------------------------------------------------------------------------------- alg-73
  // Todo en doses: 32 son cinco y cada 4 es una pareja.
  const vBase = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = i => 54 + i * 58;
    let h = K.t(170, 28, '4^(x+1) = 32', 'B') + [0, 1, 2, 3, 4].map(i => VV.bola(X(i), 76, 20, 'fg', '2')).join('') + K.t(170, 116, '32 = 2⁵: cinco doses', 's tg');
    for (let k = 0; k < 3; k++) {
      const w = Math.max(0, Math.min(1, v.p - k));
      h += K.f(c(w * 4), `<rect class="xf fn" x="${X(2 * k) - 26}" y="48" width="${K.n(w * (k === 2 ? 104 : 110))}" height="56" rx="16" style="stroke:var(--c-ink)"/>` + K.t(X(2 * k) - 26 + w * 55, 140, k === 2 ? '½' : '4 = 2²', 's ta'));
    }
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 180, 'exponentes iguales:  2x + 2 = 5', 'b'));
    return h + K.f(c((v.e - 2.4) * 2), K.t(170, 180, 'x + 1 = 2½  →  x = 3/2', 'b to'));
  };
  // 3 a la x igual a 20: la curva cruza la altura 20 entre 2 y 3.
  const vBajaLog = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), P = XM.plano(K, 0, 4, -4, 32, { H: 186, g: 1, gy: 8 }), s = Math.log(20) / Math.log(3);
    let h = P.s + XM.curva(K, P, x => 3 ** x, 'la gr') + K.l(P.X(0), P.Y(20), P.X(4), P.Y(20), 'lg gr d') + K.t(P.X(0.15), P.Y(21.6), '20', 'tg', 'start') + K.t(P.X(1), P.Y(-3.4), '1', 's tm') + K.t(P.X(2), P.Y(-3.4), '2', 's') + K.t(P.X(3), P.Y(-3.4), '3', 's');
    h += K.f(c(1 - v.e), VV.punto(P.X(2), P.Y(9), 'fA', 5) + VV.punto(P.X(3), P.Y(27), 'fA', 5) + K.t(P.X(2) - 8, P.Y(9) - 4, '9', 'ta', 'end') + K.t(P.X(3) + 10, P.Y(27) + 4, '27', 'ta', 'start'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 1)), K.t(170, 206, 'x · log 3 = log 20', 'b'));
    h += K.f(c(v.e - 1), K.l(P.X(s), P.Y(20), P.X(s), P.Y(0), 'lf gr') + VV.punto(P.X(s), P.Y(20), 'fF', 5));
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 206, 'x = log 20 / log 3 ≈ 2.73', 'b tf'));
    const m = Math.log10(20 / 3);
    return h + K.f(c((v.e - 2.4) * 2), K.c(P.X(m), P.Y(0), 6, 'fM') + K.l(P.X(m) - 9, P.Y(0) - 9, P.X(m) + 9, P.Y(0) + 9, 'lf gr') + K.t(170, 206, 'log(20/3) ≈ 0.82: no es la x', 'tf'));
  };
  // x(x − 2) = 8: dos cruces, pero el logaritmo solo existe a la derecha del 2.
  const vRevisa = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), P = XM.plano(K, -4, 6, -3, 18, { H: 186, gy: 4 });
    let h = K.f(c(v.e - 2), K.r(P.X(-4), P.Y(18), P.X(2) - P.X(-4), P.Y(-3) - P.Y(18), 'ff sn', 0)) + P.s + XM.curva(K, P, x => x * (x - 2), 'la gr');
    h += K.f(c(v.e), K.l(P.X(-4), P.Y(8), P.X(6), P.Y(8), 'lg gr d') + K.t(P.X(0.2), P.Y(9.4), '2³ = 8', 's tg', 'start'));
    h += K.f(c(v.e - 1), VV.punto(P.X(4), P.Y(8), 'fA', 6) + K.c(P.X(-2), P.Y(8), 6, v.e > 2.5 ? 'fF' : 'fG') + K.t(P.X(4) + 8, P.Y(8) + 18, 'x = 4', 'ta', 'start') + K.t(P.X(-2) - 8, P.Y(8) + 18, 'x = −2', v.e > 2.5 ? 'tf' : 'tg', 'end'));
    h += K.f(c(v.e - 2), K.l(P.X(-2) - 10, P.Y(8) - 10, P.X(-2) + 10, P.Y(8) + 10, 'lf gr') + K.t(P.X(-1), P.Y(16), 'aquí no hay log', 's tf'));
    return h + K.t(170, 206, v.e < 0.5 ? 'log₂ x(x − 2) = 3' : v.e < 1.5 ? 'x(x − 2) = 2³' : v.e < 2.5 ? '(x − 4)(x + 2) = 0' : 'solo vale x = 4', 'b');
  };
  xpLec('alg-73', [
    ['La misma base', xpMira('dibujo', 'Empecemos por la idea: con la misma base, los **exponentes** son iguales.', { dib: vBase, v: { e: 0, p: 0 }, alto: 196 }, [
      ['4 y 32 son potencias de 2.', {}, '$4 = 2^2, \\ 32 = 2^5$'],
      ['Se escriben en esa base.', { p: 1, e: 1 }, '$2^{2(x+1)} = 2^5$'],
      ['Base igual: exponentes iguales.', { p: 2, e: 2 }, '$2x + 2 = 5$'],
      ['Y se despeja la x.', { p: 2.5, e: 3 }, '$x = \\tfrac32$'],
    ], 'Misma base: iguala exponentes.'),
    xpFila('$9^{x} = 27$: pon el exponente de 3 a cada lado y x.', ['izquierda', 'derecha', 'x'], ['2x', '3', '3/2'], ['x²', '9', '3'], '9 es 3² y 27 es 3³.', '$2x = 3$.')],
    ['Bajar con logaritmo', xpMira('dibujo', 'Segunda idea: si no hay base común, el **logaritmo baja** el exponente.', { dib: vBajaLog, v: { e: 0 }, alto: 214 }, [
      ['20 no es potencia de 3: está entre 9 y 27.', {}, '$2 < x < 3$'],
      ['Logaritmo a los dos lados.', { e: 1 }, '$x \\log 3 = \\log 20$'],
      ['Se divide: es un cociente de logaritmos.', { e: 2 }, '$x = \\tfrac{\\log 20}{\\log 3}$'],
      ['No es el logaritmo del cociente.', { e: 3 }, '$\\tfrac{\\log 20}{\\log 3} \\neq \\log\\tfrac{20}{3}$'],
    ], '$b^x = c \\Rightarrow x = \\tfrac{\\log c}{\\log b}$.'),
    xpFila('$5^x = 60$: ¿entre qué enteros está x? Ponlos.', ['más que', 'menos que'], ['2', '3'], ['12', '4', '1'], '$5^2 = 25$ y $5^3 = 125$.', '$25 < 60 < 125$.')],
    ['Ecuaciones con logaritmo', xpMira('dibujo', 'Tercera idea: se **junta en un solo logaritmo** y se sube al exponente; luego se revisa.', { dib: vRevisa, v: { e: 0 }, alto: 214 }, [
      ['Suma de logaritmos: producto adentro.', {}, '$\\log_2 x(x - 2) = 3$'],
      ['Se sube: 2 al cubo.', { e: 1 }, '$x(x - 2) = 2^3$'],
      ['De ahí salen 4 y −2.', { e: 2 }, '$(x - 4)(x + 2) = 0$'],
      ['El −2 no sirve: no hay logaritmo de un negativo.', { e: 3 }, '$x > 2$'],
    ], 'Junta, sube y descarta lo que no exista.'),
    xpFila('$\\log_3 (x + 6) = 2$: pon a cuánto es igual $x + 6$ y x.', ['x + 6 =', 'x'], ['9', '3'], ['6', '8', '0'], '3 al cuadrado.', '$x = 9 - 6$.')],
    ['Ahora sí, un problema', xpFila('Un medicamento se reduce a la mitad cada 6 horas. De 80 mg, ¿cuántas mitades hasta 10 mg y cuántas horas?', ['mitades', 'horas'], ['3', '18'], ['8', '6', '24'], '80, 40, 20, 10.', '$80 \\cdot (\\tfrac12)^3 = 10$.')],
  ], 'Misma base, bajar con logaritmo o subir al exponente.');
}
