// Cálculo Integral · explicación de int-14 «Trapecio y Simpson» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// cuando no hay primitiva, el área se calcula con números; los rectángulos dejan picos, los trapecios siguen la curva con rectas
// y Simpson con parábolas. Luego, cuándo se pasa cada regla y cuántas franjas hacen falta. Los ejemplos no son los de los
// ejercicios. Dibujo con INTK (las pruebas de Explora cargan js/games/int-kit.js).
{
  const num = (v, d = 2) => INTK.num(v, d);
  const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = n => String(n).split('').map(d => SUB[d] || d).join('');
  const cuerdas = (K, P, f, a, b, n, cls = 'fa') => {
    const dx = (b - a) / n, xs = Array.from({ length: n + 1 }, (_, i) => a + i * dx);
    return K.p([[P.X(a), P.Y(0)], ...xs.map(x => [P.X(x), P.Y(f(x))]), [P.X(b), P.Y(0)]], cls) + K.pl(xs.map(x => [P.X(x), P.Y(f(x))]), 'la')
      + xs.map(x => K.l(P.X(x), P.Y(0), P.X(x), P.Y(f(x)), 'lm')).join('');
  };
  const trap = (f, a, b, n) => { const dx = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += 2 * f(a + i * dx); return s * dx / 2; };
  const simp = (f, a, b, n) => { const dx = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * dx); return s * dx / 3; };

  // 1 · techos inclinados: f(x) = 1 + x³/9 en [0, 3]
  const f1 = x => 1 + x ** 3 / 9, P1 = INTK.plano({ x0: 0, x1: 3.3, y0: 0, y1: 4.5 }, { x: 34, y: 26, w: 280, h: 166 });
  const techos = (v, K) => {
    let h = INTK.ejes(K, P1, { dx: 1, dy: 1 });
    if (v.m === 0) h += INTK.area(K, P1, f1, 0, 3, 'fg');
    if (v.m === 1) h += INTK.rects(K, P1, f1, 0, 3, 3, 'izq', 'fa');
    if (v.m >= 2) h += cuerdas(K, P1, f1, 0, 3, 3);
    h += INTK.curva(K, P1, f1, 'lg gr', 0, 3) + K.t(8, 14, 'f(x) = 1 + x³/9', 's ta', 'start');
    if (v.y > 0.5) [0, 1, 2, 3].forEach(i => { h += K.t(P1.X(i), P1.Y(f1(i)) - 10, `y${sub(i)}`, 's ta'); });
    if (v.p > 0.5) [1, 2, 2, 1].forEach((w, i) => { h += K.t(P1.X(i), 222, `×${w}`, 's to'); });
    return h + K.f(v.num, K.t(332, 14, v.m === 1 ? `L₃ = ${num(INTK.suma(f1, 0, 3, 3, 'izq'))}` : `T₃ = ${num(trap(f1, 0, 3, 3))}`, 's to', 'end'));
  };
  // Tu turno: lecturas 2, 3, 5, 6 cada 1 s
  const T1b = [2, 3, 5, 6], P1b = INTK.plano({ x0: 0, x1: 3.4, y0: 0, y1: 7 }, { x: 34, y: 26, w: 256, h: 120 });
  const tabla1 = (v, K) => {
    let h = INTK.ejes(K, P1b, { dx: 1, dy: 2, etx: 't (s)', ety: 'v' });
    h += K.p([[P1b.X(0), P1b.Y(0)], ...T1b.map((y, i) => [P1b.X(i), P1b.Y(y)]), [P1b.X(3), P1b.Y(0)]], 'fa') + K.pl(T1b.map((y, i) => [P1b.X(i), P1b.Y(y)]), 'la gr');
    T1b.forEach((y, i) => { h += K.c(P1b.X(i), P1b.Y(y), 4, 'fk') + K.t(P1b.X(i) + 5, P1b.Y(y) - 7, String(y), 's ta', 'start'); });
    return h + K.t(332, 14, `T₃ = ${num(v.T, 1)} m`, 's tm', 'end');
  };

  // 2 · por encima o por debajo: una curva que se abre hacia arriba y otra hacia abajo
  const fa = x => 0.6 + 0.15 * (x - 0.5) ** 2, fb = x => 3.4 - 0.15 * (x - 0.5) ** 2;
  const P2 = INTK.plano({ x0: 0, x1: 4.3, y0: 0, y1: 4.4 }, { x: 34, y: 26, w: 280, h: 170 });
  const concava = (v, K) => {
    const f = v.c > 0.5 ? fb : fa;
    let h = INTK.ejes(K, P2, { dx: 1, dy: 1 });
    if (v.r === 'T') h += cuerdas(K, P2, f, 0, 4, 2);
    if (v.r === 'M') h += INTK.rects(K, P2, f, 0, 4, 2, 'medio', 'fa');
    if (v.r === 'M' && v.tg > 0.5) [1, 3].forEach(m => { const d = v.c > 0.5 ? -0.3 * (m - 0.5) : 0.3 * (m - 0.5); h += K.l(P2.X(m - 1), P2.Y(f(m) - d), P2.X(m + 1), P2.Y(f(m) + d), 'lo d'); });
    h += INTK.curva(K, P2, f, 'lg gr', 0, 4) + K.t(8, 14, v.c > 0.5 ? 'cóncava hacia abajo' : 'cóncava hacia arriba', 's ta', 'start');
    const A = v.c > 0.5 ? 13.6 - 0.15 * (3.5 ** 3 + 0.5 ** 3) / 3 : 2.4 + 0.15 * (3.5 ** 3 + 0.5 ** 3) / 3;
    const est = v.r === 'T' ? trap(f, 0, 4, 2) : v.r === 'M' ? INTK.suma(f, 0, 4, 2, 'medio') : null;
    return h + (est == null ? '' : K.t(332, 14, `${v.r}₂ = ${num(est)}   A ≈ ${num(A)}`, 's to', 'end'));
  };
  // Tu turno: qué forma hace que el trapecio se quede corto
  const FORMAS = [x => 0.8 + 0.3 * x * x, x => 0.8 + 1.2 * x, x => 0.8 + 2.4 * x - 0.3 * x * x], FNOM = ['cóncava hacia arriba', 'recta', 'cóncava hacia abajo'];
  const P2b = INTK.plano({ x0: 0, x1: 4.3, y0: 0, y1: 6 }, { x: 34, y: 26, w: 280, h: 160 });
  const forma = (v, K) => INTK.ejes(K, P2b, { dx: 1, dy: 2 }) + cuerdas(K, P2b, FORMAS[v.k], 0, 4, 2) + INTK.curva(K, P2b, FORMAS[v.k], 'lg gr', 0, 4) + K.t(332, 14, FNOM[v.k], 's tm', 'end');

  // 3 · Simpson: parábolas por tres puntos; f(x) = 2 + sen(x) en [0, 4]
  const f3 = x => 2 + Math.sin(x), P3 = INTK.plano({ x0: 0, x1: 4.3, y0: 0, y1: 3.6 }, { x: 34, y: 26, w: 280, h: 166 });
  const parab = (f, a, b) => { const m = (a + b) / 2, d = (b - a) / 2, y0 = f(a), y1 = f(m), y2 = f(b); return x => { const u = (x - m) / d; return y1 + (y2 - y0) / 2 * u + (y0 - 2 * y1 + y2) / 2 * u * u; }; };
  const simpson = (v, K) => {
    const n = v.n, dx = 4 / n;
    let h = INTK.ejes(K, P3, { dx: 1, dy: 1 });
    if (v.par > 0.5) for (let k = 0; k < n / 2; k++) { const a = 2 * k * dx, b = a + 2 * dx; h += INTK.area(K, P3, parab(f3, a, b), a, b, k % 2 ? 'fg' : 'fa') + INTK.curva(K, P3, parab(f3, a, b), 'la', a, b); }
    else h += cuerdas(K, P3, f3, 0, 4, n);
    for (let i = 0; i <= n; i++) h += K.c(P3.X(i * dx), P3.Y(f3(i * dx)), 3.5, 'fk') + (v.w > 0.5 ? K.t(P3.X(i * dx), 222, `${i === 0 || i === n ? 1 : i % 2 ? 4 : 2}`, 's to') : '');
    h += INTK.curva(K, P3, f3, 'lg gr', 0, 4) + K.t(8, 14, 'f(x) = 2 + sen x', 's ta', 'start');
    return h + K.f(v.num, K.t(332, 14, v.par > 0.5 ? `S${sub(n)} = ${num(simp(f3, 0, 4, n))}` : `T${sub(n)} = ${num(trap(f3, 0, 4, n))}`, 's to', 'end'));
  };
  // Tu turno: el peso del corte x₄ con n = 6
  const P3b = INTK.plano({ x0: 0, x1: 6.4, y0: 0, y1: 3.6 }, { x: 34, y: 26, w: 280, h: 130 });
  const peso = (v, K) => {
    let h = INTK.ejes(K, P3b, { dx: 1, dy: 1 });
    for (let k = 0; k < 3; k++) h += INTK.area(K, P3b, parab(f3, 2 * k, 2 * k + 2), 2 * k, 2 * k + 2, k % 2 ? 'fg' : 'fa');
    const ps = [1, 4, 2, 4, v.w, 4, 1];
    for (let i = 0; i <= 6; i++) h += K.c(P3b.X(i), P3b.Y(f3(i)), 3.5, i === 4 ? 'fo' : 'fk') + K.t(P3b.X(i), P3b.Y(0) + 30, String(ps[i]), i === 4 ? 's ta' : 's tm');
    return h + K.t(332, 14, 'pesos de S₆', 's tm', 'end');
  };

  // 4 · cuánto se equivoca: f(x) = 1/x en [1, 3]; el error baja con n² (trapecio) y n⁴ (Simpson)
  const f4 = x => 1 / x, P4 = INTK.plano({ x0: 0, x1: 3.3, y0: 0, y1: 1.2 }, { x: 34, y: 30, w: 280, h: 150 });
  const error = (v, K) => {
    const n = Math.max(1, Math.round(v.n));
    let h = INTK.ejes(K, P4, { dx: 1, dy: 0.5 }) + cuerdas(K, P4, f4, 1, 3, n) + INTK.curva(K, P4, f4, 'lg gr', 1, 3) + K.t(8, 14, 'f(x) = 1/x en [1, 3]', 's ta', 'start');
    const eT = Math.abs(trap(f4, 1, 3, n) - Math.log(3)), eS = n % 2 ? null : Math.abs(simp(f4, 1, 3, n) - Math.log(3));
    h += K.t(332, 14, `error T${sub(n)} ≈ ${num(eT * 1000, 1)} milésimas`, 's to', 'end');
    return h + (v.s > 0.5 && eS != null ? K.t(332, 32, `error S${sub(n)} ≈ ${num(eS * 1000, 2)} milésimas`, 's ta', 'end') : '');
  };
  // Tu turno: f(x) = x⁴ en [0, 1], cota del trapecio ≤ 0.01
  const P4b = INTK.plano({ x0: 0, x1: 1.1, y0: 0, y1: 1.1 }, { x: 34, y: 26, w: 280, h: 130 });
  const elige = (v, K) => INTK.ejes(K, P4b, { dx: 0.5, dy: 0.5 }) + cuerdas(K, P4b, x => x ** 4, 0, 1, v.n) + INTK.curva(K, P4b, x => x ** 4, 'lg gr', 0, 1)
    + K.t(8, 14, 'f(x) = x⁴, K = 12', 's ta', 'start') + K.t(332, 14, `n = ${v.n}`, 's tm', 'end');

  // Problema: el área de un estanque medido cada 2 m
  const A5 = [0, 6, 9, 6, 0], P5 = INTK.plano({ x0: 0, x1: 8.6, y0: -5, y1: 5 }, { x: 34, y: 24, w: 280, h: 140 });
  const estanque = (v, K) => {
    let h = K.p([...A5.map((w, i) => [P5.X(2 * i), P5.Y(w / 2)]), ...A5.map((w, i) => [P5.X(2 * i), P5.Y(-w / 2)]).reverse()], 'fg');
    A5.forEach((w, i) => { h += K.l(P5.X(2 * i), P5.Y(w / 2), P5.X(2 * i), P5.Y(-w / 2), 'la') + K.t(P5.X(2 * i), P5.Y(w / 2) - 6, `${w} m`, 's ta') + K.t(P5.X(2 * i), 182, `${2 * i}`, 's tm'); });
    return h + K.t(8, 14, 'anchos del estanque cada 2 m', 's tm', 'start') + K.t(332, 14, `área: ${v.A} m²`, 's tm', 'end');
  };

  xpLec('int-14', [
    ['Techos inclinados',
      xpMira('dibujo', 'Hay integrales sin primitiva conocida. Entonces el área se calcula **con números**, franja por franja.', { dib: techos, v: { m: 0, y: 0, p: 0, num: 0 }, alto: 232 }, [
        ['Queremos el área bajo esta curva entre 0 y 3, y la vamos a estimar con franjas de ancho 1.', { m: 0 }],
        ['Con rectángulos, cada franja deja un pico sin cubrir: el techo es plano y la curva sube.', { m: 1, num: 1 }, '$L_3 = 1 \\cdot (y_0 + y_1 + y_2)$'],
        ['Mejor un techo inclinado: una recta que une los dos puntos de la curva. Cada franja es un trapecio.', { m: 2, num: 0, y: 1 }],
        ['Un trapecio de ancho Δx y lados y₀, y₁ tiene área Δx·(y₀ + y₁)/2: base por altura promedio.', {}, '$\\Delta x \\cdot \\tfrac{y_0 + y_1}{2}$'],
        ['Al sumar, cada corte de adentro es lado de dos trapecios: cuenta doble. Los extremos cuentan una vez.', { p: 1 }, '$T_n = \\tfrac{\\Delta x}{2}(y_0 + 2y_1 + \\dots + 2y_{n-1} + y_n)$'],
        ['El resultado es justo el promedio de las sumas con extremos izquierdos y derechos.', { num: 1 }, '$T_3 = \\tfrac{1}{2}(1 + 2.22 + 3.78 + 4) = 5.5 = \\tfrac{L_3 + R_3}{2}$'],
      ], 'La regla del trapecio une con rectas los puntos de la curva: $T_n = \\tfrac{\\Delta x}{2}(y_0 + 2y_1 + \\dots + 2y_{n-1} + y_n)$.'),
      xpHaz('dibujo', 'Un ciclista lee su velocidad cada segundo: 2, 3, 5 y 6 m/s. Lleva $T_3$ a la distancia que da el **trapecio**.', { dib: tabla1, v: { T: 6 }, metas: { T: 12 }, alto: 226,
        manijas: [{ k: 'T', min: 0, max: 20, paso: 0.5, et: 'distancia estimada (m)' }],
        lee: v => `$T_3 \\approx ${num(v.T, 1)}$ m`,
        dice: v => (v.T === 12 ? 'Eso es: ½·(2 + 6 + 10 + 6) = 12 m.' : v.T === 16 ? 'Sumaste las lecturas pero falta el ½ del trapecio… y duplicar las de adentro.' : v.T === 8 ? 'Te faltó duplicar las lecturas de adentro.' : 'Los extremos pesan 1, las de adentro 2, y todo por Δx/2.') },
        'Con $\\Delta x = 1$: $T_3 = \\tfrac{1}{2}(2 + 2 \\cdot 3 + 2 \\cdot 5 + 6) = \\tfrac{24}{2} = 12$ m.')],
    ['Por encima o por debajo',
      xpMira('dibujo', '¿El trapecio se **pasa** o se **queda corto**? Depende de hacia dónde se dobla la curva.', { dib: concava, v: { c: 0, r: '', tg: 0 }, alto: 232 }, [
        ['Esta curva se abre hacia arriba, como una taza: es cóncava hacia arriba.', { r: '' }],
        ['La recta entre dos puntos de una taza queda por encima de la curva. Cada trapecio se pasa un poco.', { r: 'T' }, '$T_n > A$'],
        ['El punto medio hace lo contrario: su techo plano equivale a la tangente del centro, que queda debajo.', { r: 'M', tg: 1 }, '$M_n < A$'],
        ['Si la curva se dobla hacia abajo, como un arco, todo se invierte: las cuerdas quedan debajo.', { c: 1, r: 'T', tg: 0 }, '$T_n < A$'],
        ['Y el punto medio se pasa. En curvas suaves, su error es cerca de la mitad del del trapecio.', { r: 'M', tg: 1 }, '$M_n > A$'],
      ], 'Cóncava hacia arriba: $M_n \\le A \\le T_n$. Cóncava hacia abajo: $T_n \\le A \\le M_n$.'),
      xpHaz('dibujo', 'Elige la forma de la curva con la que el **trapecio se queda corto**: los techos quedan por debajo de la curva.', { dib: forma, v: { k: 0 }, metas: { k: 2 }, alto: 252,
        manijas: [{ k: 'k', min: 0, max: 2, paso: 1, et: 'forma de la curva' }],
        lee: v => FNOM[v.k],
        dice: v => (v.k === 2 ? 'Sí: en un arco, cada cuerda pasa por debajo.' : v.k === 1 ? 'En una recta el trapecio es exacto: ni se pasa ni se queda corto.' : 'En una taza las cuerdas van por encima: el trapecio se pasa.') },
        'Si la curva es cóncava hacia abajo, la cuerda entre dos de sus puntos queda debajo: el trapecio subestima.')],
    ['Parábolas: Simpson',
      xpMira('dibujo', 'Una recta no se dobla; una **parábola** sí. ¿Y si los techos fueran parábolas?', { dib: simpson, v: { n: 4, par: 0, w: 0, num: 1 }, alto: 232 }, [
        ['Con 4 franjas, el trapecio ya se acerca, pero sus techos rectos no siguen la curva.', { par: 0 }],
        ['Por tres puntos pasa una sola parábola. Simpson toma las franjas de dos en dos y usa esa parábola.', { par: 1 }],
        ['El área bajo una parábola de dos franjas es Δx/3 por la suma de sus alturas con pesos 1, 4, 1.', {}, '$\\tfrac{\\Delta x}{3}(y_0 + 4y_1 + y_2)$'],
        ['Al pegar parábolas, el corte que comparten dos de ellas suma 1 + 1: queda con peso 2.', { w: 1 }, '$S_n = \\tfrac{\\Delta x}{3}(y_0 + 4y_1 + 2y_2 + \\dots + 4y_{n-1} + y_n)$'],
        ['Por eso n debe ser par: cada parábola usa dos franjas. Con 4 franjas, ya casi da el área exacta.', {}, '$S_4 \\approx 9.664$, exacta $\\approx 9.654$'],
      ], 'Simpson usa parábolas sobre pares de franjas: pesos $1, 4, 2, 4, \\dots, 4, 1$, factor $\\tfrac{\\Delta x}{3}$ y $n$ par.'),
      xpHaz('dibujo', 'Con $n = 6$ hay tres parábolas. Pon el **peso** del corte $x_4$, el punto marcado.', { dib: peso, v: { w: 1 }, metas: { w: 2 }, alto: 226,
        manijas: [{ k: 'w', min: 1, max: 4, paso: 1, et: 'peso de x₄' }],
        lee: v => `peso de $x_4$: ${v.w}`,
        dice: v => (v.w === 2 ? 'Sí: x₄ es el final de una parábola y el comienzo de otra.' : v.w === 4 ? 'El peso 4 es de los centros (x₁, x₃, x₅). x₄ es un borde.' : 'x₄ lo comparten dos parábolas: cada una le da 1.') },
        '$x_4$ es el borde común de la segunda y la tercera parábola: recibe 1 + 1 = 2.')],
    ['Cuánto se equivoca',
      xpMira('dibujo', 'Sin saber el área exacta, ¿cómo saber cuánto se equivoca una regla? Con una **cota**.', { dib: error, v: { n: 2, s: 0 }, alto: 232 }, [
        ['El error viene de cuánto se dobla la curva, y eso lo mide f″. Si |f″| ≤ K, hay cota.', { n: 2 }, '$|E_T| \\le \\tfrac{K(b - a)^3}{12n^2}$'],
        ['Con el doble de franjas el error baja a la cuarta parte, porque n está al cuadrado.', { n: 4 }],
        ['Simpson es mucho mejor: su error baja con n⁴. Aquí K acota |f⁽⁴⁾|, la cuarta derivada.', { s: 1 }, '$|E_S| \\le \\tfrac{K(b - a)^5}{180n^4}$'],
        ['Con el doble de franjas, el error de Simpson baja más de diez veces (cerca de 16 si n es grande).', { n: 8 }],
        ['Para elegir n: se busca K, se pone la cota menor que la precisión y se despeja n.', {}, '$\\tfrac{K(b-a)^3}{12n^2} \\le \\varepsilon$'],
      ], 'Con $K$ que acota $|f\'\'|$ (o $|f^{(4)}|$ en Simpson), la cota del error dice cuántas franjas hacen falta.'),
      xpHaz('dibujo', 'Para $\\int_0^1 x^4\\,dx$ con el trapecio, $f\'\' = 12x^2 \\le 12$. Elige el **menor** $n$ con cota de error **a lo sumo 0.01**.', { dib: elige, v: { n: 2 }, metas: { n: 10 }, alto: 226,
        manijas: [{ k: 'n', min: 1, max: 20, paso: 1, et: 'n, el número de franjas' }],
        lee: v => `$\\tfrac{12 \\cdot 1^3}{12 \\cdot ${v.n}^2} = ${num(1 / v.n ** 2, 4)}$`,
        dice: v => (v.n === 10 ? 'Justo: 1/100 = 0.01.' : v.n < 10 ? `Con n = ${v.n} la cota es ${num(1 / v.n ** 2, 4)}: todavía pasa de 0.01.` : 'Sirve, pero hay un n más pequeño.') },
        'La cota es $\\tfrac{12 \\cdot 1}{12n^2} = \\tfrac{1}{n^2} \\le 0.01$, así que $n^2 \\ge 100$ y $n = 10$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un estanque mide 8 m de largo. Su ancho, cada 2 m, es 0, 6, 9, 6 y 0 m. Estima su **área** con **Simpson**.', { dib: estanque, v: { A: 20 }, metas: { A: 44 }, alto: 236,
        manijas: [{ k: 'A', min: 0, max: 80, paso: 2, et: 'área estimada (m²)' }],
        lee: v => `$A \\approx ${v.A}$ m²`,
        dice: v => (v.A === 44 ? 'Bien: (2/3)·(0 + 24 + 18 + 24 + 0) = 44 m².' : v.A === 42 ? 'Esa sale con el trapecio.' : v.A === 66 ? 'Usaste Δx/2: Simpson va con Δx/3.' : 'Pesos 1, 4, 2, 4, 1 y el factor Δx/3.') },
        'Con $\\Delta x = 2$ y $n = 4$: $S_4 = \\tfrac{2}{3}(0 + 4 \\cdot 6 + 2 \\cdot 9 + 4 \\cdot 6 + 0) = \\tfrac{2}{3} \\cdot 66 = 44$ m².')],
  ], 'Sin primitiva, el área se estima con trapecios o con Simpson ($n$ par); la cota del error dice cuántas franjas bastan.');
}
