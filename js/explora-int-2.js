// Cálculo Integral · explicación de int-2 «El área con rectángulos» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// solo sabemos medir rectángulos, así que la región se parte en franjas y cada una se cambia por un rectángulo. Los ejemplos no son
// los de los ejercicios. Dibujo con un kit local del mismo estilo que INTK (las pruebas de Explora cargan solo las explicaciones).
{
  const num = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = n => String(n).split('').map(d => SUB[d] || d).join('');
  const plano = (B, c) => ({ ...B, X: x => c.x + (x - B.x0) * c.w / (B.x1 - B.x0), Y: y => c.y + c.h - (y - B.y0) * c.h / (B.y1 - B.y0) });
  const ejes = (K, P, dx = 1, dy = 1, etx = 'x', ety = 'y') => {
    let h = K.l(P.X(P.x0), P.Y(0), P.X(P.x1), P.Y(0), 'lm') + K.l(P.X(0), P.Y(P.y0), P.X(0), P.Y(P.y1), 'lm');
    for (let v = dx; v <= P.x1 + 1e-9; v += dx) h += K.l(P.X(v), P.Y(0) - 3, P.X(v), P.Y(0) + 3, 'lm') + K.t(P.X(v), P.Y(0) + 14, num(v), 's tm');
    for (let v = dy; v <= P.y1 + 1e-9; v += dy) h += K.l(P.X(0) - 3, P.Y(v), P.X(0) + 3, P.Y(v), 'lm') + K.t(P.X(0) - 6, P.Y(v) + 4, num(v), 's tm', 'end');
    return h + K.t(P.X(P.x1), P.Y(0) - 6, etx, 's tm', 'end') + K.t(P.X(0) + 6, P.Y(P.y1) + 4, ety, 's tm', 'start');
  };
  const curva = (K, P, f, a = P.x0, b = P.x1, cls = 'la gr') => {
    const q = [];
    for (let i = 0; i <= 80; i++) { const x = a + (b - a) * i / 80, y = f(x); if (y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) q.push([P.X(x), P.Y(y)]); }
    return K.pl(q, cls);
  };
  const area = (K, P, f, a, b, cls = 'fg') => { const q = [[P.X(a), P.Y(0)]]; for (let i = 0; i <= 60; i++) { const x = a + (b - a) * i / 60; q.push([P.X(x), P.Y(f(x))]); } q.push([P.X(b), P.Y(0)]); return K.p(q, cls); };
  const DES = { izq: 0, medio: 0.5, der: 1 };
  const alto = (f, x, dx, m) => f(x + DES[m] * dx);
  const rects = (K, P, f, a, b, n, m, cls = 'fa') => { const dx = (b - a) / n; let h = ''; for (let i = 0; i < n; i++) { const x = a + i * dx, y = alto(f, x, dx, m); h += K.r(P.X(x), P.Y(y), P.X(x + dx) - P.X(x), P.Y(0) - P.Y(y), cls, 0); } return h; };
  const suma = (f, a, b, n, m) => { const dx = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += alto(f, a + i * dx, dx, m) * dx; return s; };

  // 1 · el problema del área: f(x) = 1 + x²/3 en [0, 3]
  const f1 = x => 1 + x * x / 3, P1 = plano({ x0: 0, x1: 3.4, y0: 0, y1: 5 }, { x: 34, y: 24, w: 280, h: 166 });
  const uno = (v, K) => {
    const n = Math.max(1, Math.round(v.n)), dx = 3 / n;
    let h = ejes(K, P1) + (v.m > 0.5 ? '' : K.f(v.reg, area(K, P1, f1, 0, 3, 'fg')));
    if (v.m > 0.5) h += rects(K, P1, f1, 0, 3, n, 'der');
    h += curva(K, P1, f1) + K.t(8, 14, 'f(x) = 1 + x²/3', 's ta', 'start');
    if (v.xi > 0.5 && n <= 6) for (let i = 0; i <= n; i++) h += K.t(P1.X(i * dx), 222, `x${sub(i)}`, 's ta');
    return h + K.f(v.num, K.t(332, 14, `R${sub(n)} = ${num(suma(f1, 0, 3, n, 'der'))}`, 's to', 'end'));
  };
  // Tu turno: cuántas franjas de 0.5 caben en [1, 4]
  const P1b = plano({ x0: 0, x1: 4.4, y0: -1, y1: 1 }, { x: 24, y: 30, w: 300, h: 70 });
  const parte = (v, K) => {
    const n = v.n, dx = 3 / n;
    let h = K.l(P1b.X(0), P1b.Y(0), P1b.X(4.4), P1b.Y(0), 'lm');
    for (let k = 0; k <= 4; k++) h += K.l(P1b.X(k), P1b.Y(0) - 3, P1b.X(k), P1b.Y(0) + 3, 'lm') + K.t(P1b.X(k), P1b.Y(0) + 34, String(k), 's tm');
    for (let i = 0; i < n; i++) h += K.r(P1b.X(1 + i * dx) + 1, P1b.Y(0) - 22, P1b.X(1 + (i + 1) * dx) - P1b.X(1 + i * dx) - 2, 18, i % 2 ? 'fg' : 'fa', 2);
    return h + K.t(8, 14, 'el intervalo [1, 4] en n franjas', 's tm', 'start');
  };

  // 2 · tres reglas, y qué pasa si la curva sube o baja: f(x) = 1 + x²/5 en [0, 4]
  const f2 = x => 1 + x * x / 5, g2 = x => 1 + (4 - x) * (4 - x) / 5;
  const P2 = plano({ x0: 0, x1: 4.4, y0: 0, y1: 4.6 }, { x: 34, y: 26, w: 280, h: 170 });
  const NOM = { izq: 'L₄', der: 'R₄', medio: 'M₄' };
  const tres = (v, K) => {
    const f = v.dec > 0.5 ? g2 : f2;
    let h = ejes(K, P2);
    if (v.mod === 'ambos') h += v.dec > 0.5 ? rects(K, P2, f, 0, 4, 4, 'izq', 'fg') + rects(K, P2, f, 0, 4, 4, 'der', 'fa') : rects(K, P2, f, 0, 4, 4, 'der', 'fg') + rects(K, P2, f, 0, 4, 4, 'izq', 'fa');
    else h += rects(K, P2, f, 0, 4, 4, v.mod);
    h += curva(K, P2, f) + K.t(8, 14, v.dec > 0.5 ? 'una curva que baja' : 'una curva que sube', 's ta', 'start');
    if (v.mod === 'ambos') return h + K.t(332, 14, v.dec > 0.5 ? 'R₄ ≤ A ≤ L₄' : 'L₄ ≤ A ≤ R₄', 's to', 'end');
    return h + K.t(332, 14, `${NOM[v.mod]} = ${num(suma(f, 0, 4, 4, v.mod))}`, 's to', 'end');
  };
  // Tu turno: una curva que baja; ¿qué regla queda por debajo?
  const g2b = x => 4.5 - x * x / 4, REG = ['izq', 'der', 'medio'], RN = ['izquierda', 'derecha', 'punto medio'];
  const elige = (v, K) => { const m = REG[v.m]; return ejes(K, P2) + rects(K, P2, g2b, 0, 4, 4, m, 'fa') + curva(K, P2, g2b) + K.t(332, 14, `regla: ${RN[v.m]}`, 's tm', 'end'); };

  // 3 · más franjas: las tiras que sobresalen se apilan
  const f3 = x => 1 + x * x / 5, P3 = plano({ x0: 0, x1: 5.2, y0: 0, y1: 4.6 }, { x: 34, y: 26, w: 280, h: 170 });
  const pila = (v, K, f = f3, a = 0, b = 4, P = P3) => {
    const n = Math.max(1, Math.round(v.n)), dx = (b - a) / n, ancho = P.X(dx) - P.X(0);
    let h = ejes(K, P) + rects(K, P, x => Math.min(f(x), f(x + dx)), a, b, n, 'izq', 'fa');
    for (let i = 0; i < n; i++) {
      const x = a + i * dx, y1 = Math.min(f(x), f(x + dx)), y2 = Math.max(f(x), f(x + dx)), x0 = P.X(x) + (P.X(b) + 6 - P.X(x)) * (v.pila || 0);
      h += K.r(x0, P.Y(y2), ancho, P.Y(y1) - P.Y(y2), 'ff', 0);
    }
    return h + curva(K, P, f, P.x0, b);
  };
  const mas = (v, K) => { const n = Math.max(1, Math.round(v.n)); return pila(v, K) + K.t(8, 14, `n = ${n}`, 's ta', 'start') + K.t(332, 14, `R − L = ${num(16 / 5 * 4 / n)}`, 's tf', 'end'); };
  // Tu turno: f(x) = 4 − x/2 en [0, 4]; la pila debe medir a lo sumo 1
  const f3b = x => 4 - x / 2;
  const mas2 = (v, K) => pila(v, K, f3b) + K.t(8, 14, 'f(x) = 4 − x/2', 's ta', 'start') + K.t(332, 14, 'tope: R − L ≤ 1', 's tm', 'end');

  // 4 · velocidad y distancia: lecturas cada 5 s
  const T4 = [0, 5, 10, 15, 20], V4 = [2, 3, 5, 6, 6];
  const P4 = plano({ x0: 0, x1: 22, y0: 0, y1: 7 }, { x: 34, y: 30, w: 280, h: 160 });
  const vel = (v, K) => {
    let h = ejes(K, P4, 5, 1, 't (s)', 'v (m/s)');
    if (v.fase < 0.5) return h + K.r(P4.X(0), P4.Y(4), P4.X(20) - P4.X(0), P4.Y(0) - P4.Y(4), 'fa', 0) + K.l(P4.X(0), P4.Y(4), P4.X(20), P4.Y(4), 'la gr') + K.t(P4.X(10), P4.Y(2), '4 · 20 = 80 m', 'to');
    if (v.r > 0.5) for (let k = 0; k < 4; k++) { const y = V4[v.mod === 'der' ? k + 1 : k]; h += K.r(P4.X(T4[k]), P4.Y(y), P4.X(T4[k + 1]) - P4.X(T4[k]), P4.Y(0) - P4.Y(y), 'fa', 0); }
    T4.forEach((t, k) => { h += K.c(P4.X(t), P4.Y(V4[k]), 4, 'fk') + K.t(P4.X(t) + 5, P4.Y(V4[k]) - 7, String(V4[k]), 's ta', 'start'); });
    return h + (v.r > 0.5 ? K.t(332, 14, v.mod === 'der' ? 'derechos: 100 m' : 'izquierdos: 80 m', 's to', 'end') : '');
  };
  // Tu turno: lecturas cada 4 s, extremos derechos
  const T4b = [0, 4, 8, 12], V4b = [10, 8, 7, 4];
  const P4b = plano({ x0: 0, x1: 13.5, y0: 0, y1: 13 }, { x: 34, y: 26, w: 280, h: 110 });
  const frena = (v, K) => {
    let h = ejes(K, P4b, 4, 5, 't (s)', 'v (m/s)');
    T4b.forEach((t, k) => { h += K.c(P4b.X(t), P4b.Y(V4b[k]), 4, 'fk') + K.t(P4b.X(t) + 4, P4b.Y(V4b[k]) - 8, String(V4b[k]), 's ta', 'start'); });
    return h + K.t(332, 14, `odómetro: ${v.d} m`, 's tm', 'end');
  };

  // Problema: energía de una casa con lecturas de potencia cada 2 h
  const T5 = [0, 2, 4, 6, 8], W5 = [2, 5, 7, 6, 3];
  const P5 = plano({ x0: 0, x1: 9, y0: 0, y1: 8 }, { x: 34, y: 26, w: 280, h: 140 });
  const casa = (v, K) => {
    let h = ejes(K, P5, 2, 2, 't (h)', 'P (kW)');
    T5.forEach((t, k) => { h += K.c(P5.X(t), P5.Y(W5[k]), 4, 'fk') + K.t(P5.X(t) + 5, P5.Y(W5[k]) - 7, String(W5[k]), 's ta', 'start'); });
    return h + K.t(332, 14, `energía: ${v.e} kWh`, 's tm', 'end');
  };

  xpLec('int-2', [
    ['El problema del área',
      xpMira('dibujo', '¿Cuánto mide el área bajo una curva? Solo sabemos medir **rectángulos**.', { dib: uno, v: { reg: 0, n: 1, m: 0, xi: 0, num: 0 }, alto: 232 }, [
        ['Queremos el área bajo la curva, entre x = 0 y x = 3. Ninguna fórmula de colegio sirve para esa forma.', { reg: 1 }],
        ['Sí sabemos medir rectángulos: base por altura. Uno solo, alto como el borde derecho, se pasa mucho.', { m: 1 }],
        ['Mejor partir [0, 3] en n franjas iguales, de ancho Δx = (b − a)/n. Con n = 3, Δx = 1.', { n: 3 }, '$\\Delta x = \\tfrac{b - a}{n} = \\tfrac{3 - 0}{3} = 1$'],
        ['Los cortes se cuentan desde a, de Δx en Δx: el corte número i es xᵢ = a + iΔx.', { xi: 1 }, '$x_i = a + i\\,\\Delta x$'],
        ['Cada franja se cambia por un rectángulo con la altura de su borde derecho. La suma se llama R₃.', { num: 1 }, '$R_3 = 1 \\cdot (f(1) + f(2) + f(3)) \\approx 7.67$'],
        ['Con 6 franjas los rectángulos se pegan más a la curva y la suma baja a unos 6.79.', { n: 6 }, '$R_6 = 0.5 \\cdot \\sum_{i=1}^{6} f(0.5i) \\approx 6.79$'],
      ], 'El área se aproxima con rectángulos: $n$ franjas de ancho $\\Delta x = \\tfrac{b-a}{n}$ y cortes $x_i = a + i\\,\\Delta x$.'),
      xpHaz('dibujo', 'Parte $[1, 4]$ en franjas de ancho $\\Delta x = 0.5$: mueve $n$ hasta lograrlo.', { dib: parte, v: { n: 2 }, metas: { n: 6 }, alto: 176,
        manijas: [{ k: 'n', min: 1, max: 12, paso: 1, et: 'n, el número de franjas' }],
        lee: v => `$\\Delta x = \\tfrac{4 - 1}{${v.n}} = ${num(3 / v.n)}$`,
        dice: v => (v.n === 6 ? 'Seis franjas de 0.5 llenan las 3 unidades del intervalo.' : `Con ${v.n} franjas cada una mide ${num(3 / v.n)}.`) },
        'El ancho total es $4 - 1 = 3$; con $\\Delta x = 0.5$ caben $n = \\tfrac{3}{0.5} = 6$ franjas.')],
    ['Izquierda, derecha o en medio',
      xpMira('dibujo', 'Cada franja admite varios rectángulos: depende de **dónde** se mide la altura.', { dib: tres, v: { mod: 'izq', dec: 0 }, alto: 232 }, [
        ['Con la altura del borde izquierdo de cada franja sale L₄. Como la curva sube, queda por debajo.', { mod: 'izq' }, '$L_4 = 1 \\cdot (1 + 1.2 + 1.8 + 2.8) = 6.8$'],
        ['Con el borde derecho sale R₄: cada rectángulo se pasa un poco de la curva.', { mod: 'der' }, '$R_4 = 1 \\cdot (1.2 + 1.8 + 2.8 + 4.2) = 10$'],
        ['Con el punto medio sale M₄: lo que sobra a un lado casi tapa lo que falta al otro.', { mod: 'medio' }, '$M_4 = 1 \\cdot (1.05 + 1.45 + 2.25 + 3.45) = 8.2$'],
        ['Si la curva sube, la izquierda queda debajo y la derecha encima: el área queda atrapada entre las dos.', { mod: 'ambos' }, '$6.8 \\le A \\le 10$'],
        ['Si la curva baja, se invierte: la altura menor está en el borde derecho, y ahora R queda debajo.', { dec: 1 }, '$R_n \\le A \\le L_n$'],
      ], 'Hay tres reglas: $L_n$, $R_n$ y $M_n$. Si $f$ crece, $L_n \\le A \\le R_n$; si decrece, $R_n \\le A \\le L_n$.'),
      xpHaz('dibujo', 'Esta curva **baja**. Elige la regla con la que **todos** los rectángulos quedan **por debajo** de la curva.', { dib: elige, v: { m: 0 }, metas: { m: 1 }, alto: 268,
        manijas: [{ k: 'm', min: 0, max: 2, paso: 1, et: 'regla: izquierda, derecha o punto medio' }],
        lee: v => `$${['L', 'R', 'M'][v.m]}_4 = ${num(suma(g2b, 0, 4, 4, REG[v.m]))}$`,
        dice: v => (v.m === 1 ? 'Sí: en una curva que baja, el borde derecho tiene la altura menor.' : 'Mira las esquinas de arriba: algún rectángulo se sale de la curva.') },
        'Si la curva baja, la altura menor de cada franja está en su borde derecho: $R_n$ queda debajo del área.')],
    ['Más franjas, mejor',
      xpMira('dibujo', 'Entre $L_n$ y $R_n$ quedan unas **tiras**. ¿Qué pasa con ellas si hay más franjas?', { dib: mas, v: { n: 2, pila: 0 }, alto: 232 }, [
        ['Las tiras pintadas son la diferencia entre R y L: lo que R tiene de más. Con 2 franjas son gruesas.', { n: 2 }],
        ['Con 4 franjas las tiras se adelgazan y L y R se acercan.', { n: 4 }],
        ['Truco: corre todas las tiras a la derecha. Encajan una sobre otra y forman una sola columna.', { pila: 1 }],
        ['La columna mide f(b) − f(a) de alto y Δx de ancho. Por eso R − L = (f(b) − f(a))·Δx.', {}, '$R_4 - L_4 = (4.2 - 1) \\cdot 1 = 3.2$'],
        ['Con 8 franjas, Δx se parte a la mitad y la diferencia también.', { n: 8 }, '$R_8 - L_8 = 3.2 \\cdot 0.5 = 1.6$'],
        ['Si n crece sin fin, Δx tiende a 0 y L y R se aprietan contra un solo número: el área.', { n: 16 }, '$A = \\lim_{n \\to \\infty} R_n = \\lim_{n \\to \\infty} L_n$'],
      ], 'La diferencia $R_n - L_n = |f(b) - f(a)|\\,\\Delta x$ tiende a 0; el área es el límite de las sumas cuando $n \\to \\infty$.'),
      xpHaz('dibujo', 'Con $f(x) = 4 - \\tfrac{x}{2}$ en $[0, 4]$, elige el **menor** $n$ con el que la pila de tiras mida **a lo sumo 1**.', { dib: mas2, v: { n: 2, pila: 1 }, metas: { n: 8 }, alto: 268,
        manijas: [{ k: 'n', min: 1, max: 16, paso: 1, et: 'n, el número de franjas' }],
        lee: v => `$|f(4) - f(0)| \\cdot \\tfrac{4}{${v.n}} = 2 \\cdot \\tfrac{4}{${v.n}} = ${num(8 / v.n)}$`,
        dice: v => (v.n === 8 ? 'Justo: la pila mide 2 · 0.5 = 1.' : v.n < 8 ? `Con n = ${v.n} la pila mide ${num(8 / v.n)}: todavía pasa de 1.` : 'Sirve, pero hay un n más pequeño que también cumple.') },
        'La pila mide $|f(4) - f(0)| = 2$ de alto y $\\tfrac{4}{n}$ de ancho: $\\tfrac{8}{n} \\le 1$ pide $n \\ge 8$.')],
    ['Velocidad y distancia',
      xpMira('dibujo', 'Las mismas sumas sirven para algo muy distinto: la **distancia** recorrida.', { dib: vel, v: { fase: 0, r: 0, mod: 'izq' }, alto: 232 }, [
        ['A velocidad fija, distancia = velocidad × tiempo: es el área de un rectángulo en la gráfica de v contra t.', { fase: 0 }, '$4 \\cdot 20 = 80$ m'],
        ['Un ciclista que arranca cambia de velocidad. Solo hay lecturas cada 5 segundos.', { fase: 1 }],
        ['En cada tramo de 5 s suponemos la velocidad del comienzo: un rectángulo por tramo.', { r: 1 }],
        ['Cada rectángulo es velocidad × tiempo, una distancia. Su suma estima el recorrido.', {}, '$(2 + 3 + 5 + 6) \\cdot 5 = 80$ m'],
        ['Con la velocidad del final de cada tramo sale otra estimación. La distancia real queda entre las dos.', { mod: 'der' }, '$(3 + 5 + 6 + 6) \\cdot 5 = 100$ m'],
      ], 'Con una tabla de velocidades, cada tramo aporta velocidad × duración: la distancia se estima con rectángulos.'),
      xpHaz('dibujo', 'Lecturas cada 4 s: 10, 8, 7 y 4 m/s. Estima la distancia de los 12 s con los extremos **derechos**.', { dib: frena, v: { d: 40 }, metas: { d: 76 }, alto: 226,
        manijas: [{ k: 'd', min: 40, max: 120, paso: 4, et: 'odómetro (m)' }],
        lee: v => `$d \\approx ${v.d}$ m`,
        dice: v => (v.d === 76 ? 'Eso es: (8 + 7 + 4) · 4 = 76 m.' : v.d === 100 ? 'Esa sale con los extremos izquierdos.' : 'Cada tramo de 4 s usa la lectura de su final.') },
        'Tres tramos de 4 s con la velocidad del final: $(8 + 7 + 4) \\cdot 4 = 76$ m.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un medidor lee la potencia de una casa cada 2 horas: 2, 5, 7, 6 y 3 kW. Estima la **energía** de las 8 horas con los extremos **izquierdos**.', { dib: casa, v: { e: 0 }, metas: { e: 40 }, alto: 236,
        manijas: [{ k: 'e', min: 0, max: 60, paso: 2, et: 'energía estimada (kWh)' }],
        lee: v => `$E \\approx ${v.e}$ kWh`,
        dice: v => (v.e === 40 ? 'Bien: (2 + 5 + 7 + 6) · 2 = 40 kWh.' : v.e === 42 ? 'Esa sale con los extremos derechos.' : v.e === 46 ? 'Sumaste las cinco lecturas: son solo cuatro tramos.' : 'Cada tramo de 2 h aporta potencia × 2.') },
        'Energía = potencia × tiempo en cada tramo: $(2 + 5 + 7 + 6) \\cdot 2 = 40$ kWh.')],
  ], 'El área bajo una curva se aproxima con rectángulos, y es el número al que se acercan las sumas cuando las franjas se adelgazan.');
}
