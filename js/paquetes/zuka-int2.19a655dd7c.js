// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-int-14.js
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
;
//#archivo js/explora-int-15.js
// Cálculo Integral · explicación de int-15 «Intervalos infinitos» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// un área sin final se corta en t y se deja crecer; si se estabiliza, converge. Luego la regla de 1/xᵖ, toda la recta partida en
// dos colas, las exponenciales (densidades) y la energía para escapar. Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const tx = v => String(Math.round(v * 1000) / 1000);
  const Ap = (p, t) => (Math.abs(p - 1) < 1e-9 ? Math.log(t) : (t ** (1 - p) - 1) / (1 - p));

  // 1 · un área que no termina: 1/x² desde 1, cortada en t; abajo la función área A(t) = 1 − 1/t
  const A1 = INTK.plano({ x0: 0, x1: 11, y0: 0, y1: 1.15 }, { x: 34, y: 24, w: 280, h: 120 });
  const G1 = INTK.plano({ x0: 0, x1: 11, y0: 0, y1: 1.3 }, { x: 34, y: 170, w: 280, h: 62 });
  const f1 = x => 1 / (x * x), g1 = t => 1 - 1 / t;
  const corta = (v, K) => INTK.ejes(K, A1, { dx: 1, dy: 0, etx: 'x', ety: '' }) + INTK.area(K, A1, f1, 1, v.t, 'fa') + INTK.curva(K, A1, f1, 'la gr', 1, 11)
    + K.l(A1.X(v.t), A1.Y(0), A1.X(v.t), A1.Y(f1(v.t)) - 12, 'lo gr') + K.t(A1.X(v.t), A1.Y(f1(v.t)) - 16, `t = ${nm(v.t, 1)}`, 's to')
    + K.t(332, 14, `área de 1 a t = ${nm(g1(v.t))}`, 's ta', 'end') + K.t(8, 14, 'f(x) = 1/x²', 's tm', 'start')
    + K.f(v.col, INTK.ejes(K, G1, { dx: 2, dy: 1, etx: 't', ety: 'A(t)' }) + INTK.curva(K, G1, g1, 'lf gr', 1, v.t)
      + K.f(v.lim, K.l(G1.X(0), G1.Y(1), G1.X(11), G1.Y(1), 'lo d') + K.t(G1.X(11), G1.Y(1) - 5, 'límite 1', 's to', 'end')));
  const PH1 = INTK.plano({ x0: 0, x1: 11, y0: 0, y1: 1.15 }, { x: 34, y: 28, w: 280, h: 160 });

  // 2 · converge o diverge: 1/xᵖ con su función área
  const A2 = INTK.plano({ x0: 0, x1: 10, y0: 0, y1: 1.15 }, { x: 34, y: 24, w: 280, h: 104 });
  const G2 = INTK.plano({ x0: 0, x1: 10, y0: 0, y1: 2.6 }, { x: 34, y: 150, w: 280, h: 82 });
  const potencia = (v, K) => {
    const f = x => x ** -v.p, a = Ap(v.p, v.t);
    return INTK.ejes(K, A2, { dx: 1, dy: 0, etx: 'x', ety: '' }) + INTK.area(K, A2, f, 1, v.t, 'fa') + INTK.curva(K, A2, f, 'la gr', 1, 10)
      + K.t(8, 14, `f(x) = 1/xᵖ con p = ${nm(v.p, 1)}`, 's ta', 'start') + K.t(332, 14, `área de 1 a ${nm(v.t, 1)} = ${nm(a)}`, 's tm', 'end')
      + INTK.ejes(K, G2, { dx: 2, dy: 1, etx: 't', ety: 'A(t)' }) + INTK.curva(K, G2, t => Ap(v.p, t), 'lf gr', 1, v.t)
      + K.f(v.regla, K.l(G2.X(0), G2.Y(0.5), G2.X(10), G2.Y(0.5), 'lo d') + K.t(G2.X(10), G2.Y(0.5) - 5, '1/(p − 1) = 0.5', 's to', 'end'));
  };
  const PH2 = INTK.plano({ x0: 0, x1: 10, y0: 0, y1: 1.15 }, { x: 34, y: 28, w: 280, h: 150 });

  // 3 · toda la recta: la campana 1/(1 + x²) y la impar x/4
  const A3 = INTK.plano({ x0: -6, x1: 6, y0: -1.7, y1: 1.7 }, { x: 34, y: 26, w: 280, h: 190 });
  const colas = (v, K) => {
    const f = x => (1 - v.imp) / (1 + x * x) + v.imp * x / 4;
    return INTK.ejes(K, A3, { dx: 2, dy: 0, etx: 'x', ety: '' }) + INTK.area(K, A3, f, -v.a, 0, 'fg') + INTK.area(K, A3, f, 0, v.b, 'fa') + INTK.curva(K, A3, f)
      + K.t(8, 14, v.imp > 0.5 ? 'f(x) = x/4' : 'f(x) = 1/(1 + x²)', 's ta', 'start')
      + K.t(A3.X(-3), A3.Y(-1.4), 'cola izquierda', 's tg') + K.t(A3.X(3), A3.Y(-1.4), 'cola derecha', 's ta');
  };
  const PH3 = INTK.plano({ x0: -6, x1: 6, y0: 0, y1: 1.2 }, { x: 34, y: 30, w: 280, h: 140 });

  // 4 · exponenciales: c·e^(−kx) desde 0
  const A4 = INTK.plano({ x0: 0, x1: 6, y0: 0, y1: 4.4 }, { x: 34, y: 26, w: 280, h: 190 });
  const expo = (v, K) => {
    const f = x => v.c * Math.exp(-v.k * x), a = v.c / v.k * (1 - Math.exp(-v.k * v.t));
    return INTK.ejes(K, A4, { dx: 1, dy: 1, etx: 'x', ety: '' }) + INTK.area(K, A4, f, 0, v.t, 'fa') + INTK.curva(K, A4, f)
      + K.l(A4.X(v.t), A4.Y(0), A4.X(v.t), A4.Y(Math.min(4.4, f(v.t))) - 10, 'lo gr')
      + K.t(332, 14, `área de 0 a ${nm(v.t, 1)} = ${nm(a)}`, 's ta', 'end') + K.t(8, 14, `f(x) = ${nm(v.c, 1)} · e^(−${nm(v.k, 1)}x)`, 's tm', 'start')
      + K.f(v.uno, K.t(A4.X(3), A4.Y(2.4), 'área total = 1', 's to'));
  };
  const PH4 = INTK.plano({ x0: 0, x1: 6, y0: 0, y1: 1.1 }, { x: 34, y: 30, w: 280, h: 150 });

  // Problema: la energía para escapar de una luna
  const P5 = INTK.plano({ x0: 0, x1: 14, y0: 0, y1: 3.1 }, { x: 34, y: 30, w: 280, h: 150 });
  const f5 = r => 24 / (r * r), tope5 = E => (E >= 8 ? Infinity : 24 / (8 - E));
  const escapa = (v, K) => {
    const h = tope5(v.E), hasta = Math.min(h, 14);
    return INTK.ejes(K, P5, { dx: 2, dy: 1, etx: 'r', ety: 'F(r)' }) + INTK.area(K, P5, f5, 3, hasta, 'fa') + INTK.curva(K, P5, f5, 'la gr', 3, 14)
      + K.t(8, 14, 'F(r) = 24/r², desde la superficie r = 3', 's tm', 'start')
      + K.t(332, 200, h === Infinity ? 'el cohete escapa' : `sube hasta r = ${nm(h, 1)} y cae`, 's ta', 'end');
  };

  xpLec('int-15', [
    ['Un área que no termina',
      xpMira('dibujo', 'Un área que sigue **sin fin** puede valer un número. Se corta en $t$ y se deja crecer $t$.', { dib: corta, v: { t: 1.5, col: 0, lim: 0 }, alto: 244 }, [
        ['Bajo 1/x², desde x = 1, el área sigue hacia la derecha sin fin. ¿Puede valer un número?', { t: 1.5 }],
        ['El truco: cortar en t. De 1 a t sí sabemos calcular: con t = 2 el área es 0.5.', { t: 2 }, '$\\int_1^t \\tfrac{dx}{x^2} = 1 - \\tfrac{1}{t}$'],
        ['Con t = 5 el área es 0.8; con t = 10, ya 0.9. Crece, pero cada vez menos.', { t: 10 }, '$1 - \\tfrac15 = 0.8,\\quad 1 - \\tfrac{1}{10} = 0.9$'],
        ['Abajo va la función área A(t). Sube, pero se acerca a 1 y nunca lo pasa.', { col: 1 }],
        ['Ese límite es el valor del área sin fin: la integral converge y vale 1.', { lim: 1 }, '$\\int_1^{\\infty} \\tfrac{dx}{x^2} = \\lim_{t\\to\\infty}\\left(1 - \\tfrac1t\\right) = 1$'],
        ['Si el límite no existe o es infinito, decimos que la integral diverge.', { t: 6 }],
      ], 'La integral impropia $\\int_a^{\\infty} f$ es $\\lim_{t\\to\\infty}\\int_a^t f$: converge si el límite es un número.'),
      xpHaz('dibujo', 'Bajo $\\tfrac{1}{x^2}$, cuya área total desde 1 es 1, arrastra **t** hasta que lo pintado sea **0.75** del total.', {
        dib: (v, K) => INTK.ejes(K, PH1, { dx: 1, dy: 0, etx: 'x', ety: '' }) + INTK.area(K, PH1, f1, 1, v.t, 'fa') + INTK.curva(K, PH1, f1, 'la gr', 1, 11) + K.t(8, 14, 'meta: lo pintado = 0.75', 's ta', 'start'),
        v: { t: 2 }, metas: { t: 4 }, alto: 214,
        manijas: [{ k: 't', min: 1.5, max: 10, paso: 0.5, rot: () => 't', en: v => [PH1.X(v.t), PH1.Y(0)], de: x => PH1.x(x) }],
        lee: v => `$\\int_1^{${v.t}} \\tfrac{dx}{x^2} = 1 - \\tfrac{1}{${v.t}} = ${tx(g1(v.t))}$`,
        dice: v => (v.t === 4 ? 'Justo: 1 − 1/4 = 0.75. Falta 1/4, la cola de 4 a ∞.' : `Lo pintado es ${nm(g1(v.t))}; la meta es 0.75.`) },
        'De 1 a $t$ el área es $1 - \\tfrac1t$, que vale 0.75 en $t = 4$; la cola de 4 a $\\infty$ vale $\\tfrac14$.')],
    ['Converge o diverge',
      xpMira('dibujo', 'Dos curvas que bajan a 0 pueden tener áreas **muy distintas**.', { dib: potencia, v: { p: 1, t: 2, regla: 0 }, alto: 244 }, [
        ['Cambiemos a 1/x. También baja a 0, y se parece mucho a 1/x².', { p: 1, t: 2 }],
        ['Pero su área de 1 a t es ln t: con t = 10 ya va en 2.3, y sigue subiendo.', { t: 10 }, '$\\int_1^t \\tfrac{dx}{x} = \\ln t$'],
        ['ln t crece despacio, pero sin tope. El límite es infinito: la integral diverge.', { t: 10 }, '$\\lim_{t\\to\\infty}\\ln t = \\infty$'],
        ['Con 1/xᵖ y p > 1, el exponente 1 − p es negativo: ese término se va a 0.', { p: 3, t: 2 }, '$\\int_1^t \\tfrac{dx}{x^p} = \\tfrac{1 - t^{1-p}}{p - 1}$'],
        ['Con p = 3 el área se estabiliza en 0.5. Con p ≤ 1 nunca se estabiliza.', { t: 10, regla: 1 }, '$\\int_1^{\\infty} \\tfrac{dx}{x^p} = \\tfrac{1}{p - 1}$ si $p > 1$'],
        ['Moraleja: que la curva baje a 0 no basta. Importa qué tan rápido baja.', { p: 2 }],
      ], '$\\int_1^{\\infty} \\tfrac{dx}{x^p}$ converge si y solo si $p > 1$, y vale $\\tfrac{1}{p - 1}$. Que $f \\to 0$ no basta.'),
      xpHaz('dibujo', 'Elige $p$ para que $\\int_1^{\\infty} \\tfrac{dx}{x^p}$ valga $\\tfrac{1}{3}$.', {
        dib: (v, K) => INTK.ejes(K, PH2, { dx: 1, dy: 0, etx: 'x', ety: '' }) + INTK.area(K, PH2, x => x ** -v.p, 1, 10, 'fa') + INTK.curva(K, PH2, x => x ** -v.p, 'la gr', 1, 10) + K.t(8, 14, `1/xᵖ con p = ${nm(v.p, 1)}`, 's ta', 'start'),
        v: { p: 1 }, metas: { p: 4 }, alto: 200,
        manijas: [{ k: 'p', min: 0.5, max: 5, paso: 0.5, et: 'p, el exponente' }],
        lee: v => (v.p > 1 ? `$\\int_1^{\\infty} x^{-${v.p}}\\,dx = \\tfrac{1}{${v.p} - 1} = ${tx(1 / (v.p - 1))}$` : '$\\int_1^t x^{-p}\\,dx \\to \\infty$: diverge'),
        dice: v => (v.p === 4 ? 'Eso: 1/(4 − 1) = 1/3.' : v.p <= 1 ? 'Con p ≤ 1 el área no tiene tope: diverge.' : `Con p = ${nm(v.p, 1)} el área es ${nm(1 / (v.p - 1))}; la meta es 1/3.`) },
        'Para $p > 1$ el valor es $\\tfrac{1}{p - 1}$; vale $\\tfrac13$ cuando $p - 1 = 3$, es decir $p = 4$.')],
    ['Toda la recta: dos colas',
      xpMira('dibujo', 'Si el área sigue sin fin **hacia los dos lados**, se parte en dos colas.', { dib: colas, v: { a: 2, b: 2, imp: 0 }, alto: 232 }, [
        ['Ahora el área sigue hacia los dos lados. Bajo 1/(1 + x²) se ve como una campana.', { a: 2, b: 2 }],
        ['Se parte en 0 y cada cola se estudia sola. La derecha tiende a π/2.', { b: 6 }, '$\\int_0^t \\tfrac{dx}{1 + x^2} = \\arctan t \\to \\tfrac{\\pi}{2}$'],
        ['La izquierda también da π/2. Las dos convergen, así que el total es π.', { a: 6 }, '$\\int_{-\\infty}^{\\infty} \\tfrac{dx}{1 + x^2} = \\tfrac{\\pi}{2} + \\tfrac{\\pi}{2} = \\pi$'],
        ['Cuidado con f(x) = x/4: de −t a t lo de abajo cancela lo de arriba y siempre da 0.', { imp: 1, a: 4, b: 4 }, '$\\int_{-t}^{t} \\tfrac{x}{4}\\,dx = 0$'],
        ['Pero la cola derecha sola es t²/8, que crece sin tope. Esa cola diverge, y la integral también.', { a: 0, b: 6 }, '$\\int_0^t \\tfrac{x}{4}\\,dx = \\tfrac{t^2}{8} \\to \\infty$'],
        ['Regla: las dos colas deben converger por separado. El límite de −t a t no es la definición.', { a: 6 }],
      ], '$\\int_{-\\infty}^{\\infty} f = \\int_{-\\infty}^0 f + \\int_0^{\\infty} f$, y las dos colas deben converger por separado.'),
      xpHaz('dibujo', 'Sea $f(x) = e^{-|x|}$: cada cola vale 1. Elige el valor de $\\int_{-\\infty}^{\\infty} f(x)\\,dx$.', {
        dib: (v, K) => { const f = x => Math.exp(-Math.abs(x)); return INTK.ejes(K, PH3, { dx: 2, dy: 0, etx: 'x', ety: '' }) + INTK.area(K, PH3, f, -6, 0, 'fg') + INTK.area(K, PH3, f, 0, 6, 'fa') + INTK.curva(K, PH3, f) + K.t(8, 14, 'f(x) = e^(−|x|)', 's ta', 'start'); },
        v: { d: 0 }, metas: { d: 2 }, alto: 190,
        manijas: [{ k: 'd', min: 0, max: 4, paso: 0.5, et: 'tu valor de la integral' }],
        lee: v => `Tu valor: $${v.d}$`,
        dice: v => (v.d === 2 ? 'Eso: 1 por la derecha más 1 por la izquierda.' : v.d === 1 ? 'Esa es una sola cola: falta la otra.' : 'Suma lo que vale cada cola.') },
        'Cada cola converge: $\\int_0^{\\infty} e^{-x}\\,dx = 1$ y la izquierda, por simetría, también. El total es $1 + 1 = 2$.')],
    ['Exponenciales y probabilidad',
      xpMira('dibujo', 'Una exponencial que **decae** deja un área finita.', { dib: expo, v: { k: 1, c: 1, t: 1, uno: 0 }, alto: 232 }, [
        ['Bajo e^(−x), desde 0, pintamos hasta t. Con t = 1 el área es 0.63.', { t: 1 }, '$\\int_0^t e^{-x}\\,dx = 1 - e^{-t}$'],
        ['Con t = 6 ya es casi 1: e^(−t) se va a 0 tan rápido que el área se estabiliza en 1.', { t: 6 }, '$\\int_0^{\\infty} e^{-x}\\,dx = 1$'],
        ['Si la curva cae k veces más rápido, el área se encoge: con e^(−4x) vale 1/4.', { k: 4 }, '$\\int_0^{\\infty} e^{-kx}\\,dx = \\tfrac{1}{k}$'],
        ['Una densidad de probabilidad debe tener área total 1: la probabilidad de que algo pase.', { t: 6 }],
        ['Para que e^(−4x) sea densidad, se multiplica por 4: el 4 compensa el 1/4.', { c: 4, uno: 1 }, '$\\int_0^{\\infty} 4e^{-4x}\\,dx = 1$'],
      ], 'Si $k > 0$, $\\int_0^{\\infty} e^{-kx}\\,dx = \\tfrac{1}{k}$. Una densidad debe tener área total 1.'),
      xpHaz('dibujo', 'Elige $k$ para que el área bajo $e^{-kx}$, de 0 a $\\infty$, sea **0.5**.', {
        dib: (v, K) => { const f = x => Math.exp(-v.k * x); return INTK.ejes(K, PH4, { dx: 1, dy: 0, etx: 'x', ety: '' }) + INTK.area(K, PH4, f, 0, 6, 'fa') + INTK.curva(K, PH4, f) + K.t(8, 14, `e^(−kx) con k = ${nm(v.k, 1)}`, 's ta', 'start'); },
        v: { k: 0.5 }, metas: { k: 2 }, alto: 200,
        manijas: [{ k: 'k', min: 0.5, max: 4, paso: 0.5, et: 'k, la rapidez de la caída' }],
        lee: v => `$\\int_0^{\\infty} e^{-${v.k}x}\\,dx = \\tfrac{1}{${v.k}} = ${tx(1 / v.k)}$`,
        dice: v => (v.k === 2 ? 'Eso: 1/2 = 0.5.' : `Con k = ${nm(v.k, 1)} el área es ${nm(1 / v.k)}; la meta es 0.5.`) },
        'El área es $\\tfrac{1}{k}$; vale 0.5 cuando $k = 2$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una luna frena a un cohete con $F(r) = \\tfrac{24}{r^2}$ desde $r = 3$. Para escapar paga el área bajo $F$ hasta el infinito. Elige la energía **mínima**.', {
        dib: escapa, v: { E: 0 }, metas: { E: 8 }, alto: 210,
        manijas: [{ k: 'E', min: 0, max: 12, paso: 1, et: 'energía del lanzamiento' }],
        lee: v => `Gasta de 3 a $s$: $\\int_3^{s} \\tfrac{24}{r^2}\\,dr = 8 - \\tfrac{24}{s}$; tu energía: $${v.E}$`,
        dice: v => (v.E === 8 ? 'Justo: 24/3 = 8 alcanza para toda la cola.' : v.E < 8 ? `Con ${v.E} sube hasta r = ${nm(tope5(v.E), 1)} y cae.` : 'Escapa, pero sobra energía: busca la mínima.') },
        '$\\int_3^{\\infty} \\tfrac{24}{r^2}\\,dr = \\lim_{s\\to\\infty}\\left(8 - \\tfrac{24}{s}\\right) = 8$: con 8 unidades el cohete escapa justo.')],
  ], 'Un área sin fin es un límite: converge si se estabiliza, como bajo $\\tfrac{1}{x^p}$ con $p > 1$; cada cola, por separado.');
}
;
//#archivo js/explora-int-16.js
// Cálculo Integral · explicación de int-16 «Discontinuidades y comparación» (spec 2026-12-07-curso-calculo-integral). Intuición
// primero: si la curva se dispara, el área se mide desde un punto t que se acerca a la asíntota; junto a 0, 1/xᵖ tiene área finita
// solo si p < 1; una asíntota adentro obliga a partir; y sin primitiva se compara con un techo o un piso. Los ejemplos no son los
// de los ejercicios.
{
  // Plano con escalas propias: B en unidades, c la caja en píxeles.
  const pl = (B, c) => { const ux = c.w / (B.x1 - B.x0), uy = c.h / (B.y1 - B.y0); return { ...B, c, X: x => c.x + (x - B.x0) * ux, Y: y => c.y + c.h - (y - B.y0) * uy, xi: px => B.x0 + (px - c.x) / ux, yi: py => B.y0 + (c.y + c.h - py) / uy }; };
  const nm = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  const tx = (v, d = 3) => String(Math.round(v * 10 ** d) / 10 ** d);
  // Curva cortada donde sale del cuadro (junto a una asíntota se pierde por arriba).
  const curva = (K, P, f, cls = 'la gr', a = P.x0, b = P.x1, n = 120) => {
    let h = '', q = [];
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n, y = f(x);
      if (Number.isFinite(y) && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) q.push([P.X(x), P.Y(y)]);
      else { if (q.length > 1) h += K.pl(q, cls); q = []; }
    }
    return q.length > 1 ? h + K.pl(q, cls) : h;
  };
  // Área entre f y el eje de a a b, recortada al cuadro (f del mismo signo en todo el tramo).
  const area = (K, P, f, a, b, cls = 'fa', n = 80) => {
    if (!(b - a > 1e-6)) return '';
    const up = [], dn = [];
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = Math.max(P.y0, Math.min(P.y1, f(x))); up.push([P.X(x), P.Y(y)]); dn.push([P.X(x), P.Y(0)]); }
    return K.p([...up, ...dn.reverse()], cls);
  };
  const ejes = (K, P, dx = 1, etx = 'x') => {
    const oy = Math.max(P.y0, 0), ox = Math.min(Math.max(P.x0, 0), P.x1);
    let h = K.l(P.X(P.x0), P.Y(oy), P.X(P.x1), P.Y(oy), 'lm') + K.l(P.X(ox), P.Y(P.y0), P.X(ox), P.Y(P.y1), 'lm');
    for (let v = Math.ceil(P.x0 / dx) * dx; v <= P.x1 + 1e-9; v += dx) if (Math.abs(v - ox) > 1e-9) h += K.l(P.X(v), P.Y(oy) - 3, P.X(v), P.Y(oy) + 3, 'lm') + K.t(P.X(v), P.Y(oy) + 14, nm(v), 's tm');
    return h + K.t(P.X(P.x1) + 4, P.Y(oy) - 6, etx, 's tm', 'start');
  };
  // Columna de nivel: valores de 0 a max (la marca de arriba, ∞, si se pide).
  const columna = (K, C, L, et, inf) => {
    let h = K.r(C.c.x, C.c.y, C.c.w, C.c.h, 'fc', 4);
    for (let y = 1; y <= C.y1 - 0.5; y++) h += K.l(C.c.x, C.Y(y), C.c.x + 8, C.Y(y), 'lm') + K.t(C.c.x - 4, C.Y(y) + 4, inf && y === C.y1 - 0.5 ? '∞' : String(y), 's tm', 'end');
    return h + K.r(C.c.x + 3, C.Y(L), C.c.w - 6, C.Y(0) - C.Y(L), 'fa', 2) + K.t(C.X(0.5), C.c.y + C.c.h + 16, et, 's tm');
  };

  // 1 · cuando la curva se dispara: 1/∛x en (0, 8]
  const f1 = x => 1 / Math.cbrt(x), A1 = t => 1.5 * (4 - Math.cbrt(t * t));
  const P1 = pl({ x0: 0, x1: 8, y0: 0, y1: 3 }, { x: 34, y: 30, w: 280, h: 170 });
  const dispara = (v, K) => {
    let h = ejes(K, P1) + K.t(34, 16, 'f(x) = 1/∛x', 's ta', 'start');
    if (v.t < 8) h += area(K, P1, f1, v.t, 8) + K.l(P1.X(v.t), P1.Y(0), P1.X(v.t), P1.Y(Math.min(3, f1(v.t))), 'lo gr') + K.t(332, 16, `área de t a 8 = ${nm(A1(v.t), 2)}`, 's ta', 'end');
    return h + curva(K, P1, f1, 'la gr', 0.0005, 8) + K.f(v.lim, K.t(P1.X(4), P1.Y(2.4), 't → 0⁺: el área tiende a 6', 's to'));
  };
  const f1b = x => 1 / (2 * Math.sqrt(x)), P1b = pl({ x0: 0, x1: 9, y0: 0, y1: 2 }, { x: 30, y: 30, w: 210, h: 150 }), C1b = pl({ x0: 0, x1: 1, y0: 0, y1: 5.5 }, { x: 270, y: 30, w: 40, h: 150 });

  // 2 · la regla de p junto a 0
  const P2 = pl({ x0: 0, x1: 1, y0: 0, y1: 6 }, { x: 34, y: 30, w: 220, h: 170 });
  const A2 = (p, t) => (p === 1 ? -Math.log(t) : (1 - t ** (1 - p)) / (1 - p));
  const reglap = (v, K) => {
    const g = x => 1 / x ** v.p;
    return ejes(K, P2, 0.5) + area(K, P2, g, v.t, 1) + curva(K, P2, g, 'la gr', 0.0005, 1) + K.l(P2.X(v.t), P2.Y(0), P2.X(v.t), P2.Y(Math.min(6, g(v.t))), 'lo gr')
      + K.t(34, 16, `f(x) = 1/xᵖ con p = ${v.lab}`, 's ta', 'start') + K.t(332, 60, `t = ${nm(v.t, 2)}`, 's tm', 'end') + K.t(332, 80, `área = ${nm(A2(v.p, v.t), 2)}`, 's ta', 'end')
      + K.f(v.fin, K.t(332, 120, v.p < 1 ? 'tiene tope' : 'sin tope', `s ${v.p < 1 ? 'to' : 'tf'}`, 'end'));
  };
  const P2b = pl({ x0: 0, x1: 1, y0: 0, y1: 6 }, { x: 34, y: 24, w: 200, h: 130 });

  // 3 · una asíntota adentro: 1/x² en [−1, 1] y 1/∛x en [−1, 8]
  const g3 = x => 1 / (x * x), h3 = x => 1 / Math.cbrt(x);
  const P3a = pl({ x0: -1, x1: 1, y0: 0, y1: 6 }, { x: 34, y: 30, w: 280, h: 170 }), P3b = pl({ x0: -1, x1: 8, y0: -3, y1: 3 }, { x: 34, y: 30, w: 280, h: 170 });
  const adentro = (v, K) => {
    if (v.ej) {
      return ejes(K, P3b) + area(K, P3b, h3, -1, -0.001, 'ff') + area(K, P3b, h3, 0.001, 8, 'fa') + curva(K, P3b, h3, 'la gr', -1, -0.0005) + curva(K, P3b, h3, 'la gr', 0.0005, 8)
        + K.l(P3b.X(0), P3b.Y(-3), P3b.X(0), P3b.Y(3), 'lf d') + K.t(34, 16, 'f(x) = 1/∛x en [−1, 8]', 's ta', 'start')
        + K.t(P3b.X(-0.5), P3b.Y(-2.6), '−1.5', 's tf') + K.t(P3b.X(4), P3b.Y(1.4), '6', 's ta') + K.t(332, 16, 'total 4.5', 's to', 'end');
    }
    let h = ejes(K, P3a, 0.5) + area(K, P3a, g3, -1, -0.01) + area(K, P3a, g3, 0.01, 1) + curva(K, P3a, g3, 'la gr', -1, -0.001) + curva(K, P3a, g3, 'la gr', 0.001, 1)
      + K.t(34, 16, 'f(x) = 1/x² en [−1, 1]', 's ta', 'start');
    h += K.f(v.mal, K.t(332, 16, '[−1/x]₋₁¹ = −2 ✗', 's tf', 'end'));
    h += K.f(v.corte, K.l(P3a.X(0), P3a.Y(0), P3a.X(0), P3a.Y(6), 'lf gr d') + K.t(P3a.X(0) + 6, P3a.Y(5.4), 'se parte aquí', 's tf', 'start'));
    return h + K.f(v.der, K.t(P3a.X(0.55), P3a.Y(3.2), '1/t − 1 → ∞', 's tf'));
  };
  const k3 = x => 1 / Math.cbrt(x * x), P3c = pl({ x0: -1, x1: 1, y0: 0, y1: 5 }, { x: 34, y: 30, w: 220, h: 140 });

  // 4 · comparar: techo y piso
  const F4 = [x => Math.cos(x) ** 2 / Math.sqrt(x), x => (1 + Math.exp(-x)) / x], G4 = [x => 1 / Math.sqrt(x), x => 1 / x];
  const P4 = pl({ x0: 0, x1: 3, y0: 0, y1: 4 }, { x: 34, y: 30, w: 280, h: 170 });
  const compara = (v, K) => {
    const e = Math.round(v.ej), f = F4[e], g = G4[e];
    let h = ejes(K, P4) + area(K, P4, f, 0.002, 3) + curva(K, P4, f, 'la gr', 0.0005, 3)
      + K.t(34, 16, v.ej ? 'f(x) = (1 + e⁻ˣ)/x' : 'f(x) = cos²x/√x', 's ta', 'start');
    h += K.f(v.g, curva(K, P4, g, 'lg gr d', 0.0005, 3) + K.t(332, 16, v.ej ? 'piso g = 1/x: área sin tope' : 'techo g = 1/√x: área finita', 's tg', 'end'));
    return h + K.f(v.fin, K.t(332, 40, v.ej ? '⇒ f diverge' : '⇒ f converge', 's to', 'end'));
  };
  const f4b = x => Math.cos(x) ** 2 / (x * x), P4b = pl({ x0: 1, x1: 8, y0: 0, y1: 0.6 }, { x: 34, y: 30, w: 280, h: 130 });

  // Problema: la válvula que arranca con un chorro enorme, q(t) = 2/√t L/s
  const q5 = t => 2 / Math.sqrt(t), P5 = pl({ x0: 0, x1: 4, y0: 0, y1: 5 }, { x: 30, y: 30, w: 210, h: 150 }), C5 = pl({ x0: 0, x1: 1, y0: 0, y1: 12.5 }, { x: 274, y: 30, w: 40, h: 150 });

  xpLec('int-16', [
    ['Cuando la curva se dispara',
      xpMira('dibujo', 'Si la curva no tiene altura en un punto, el área se mide con un **límite**.', { dib: dispara, v: { t: 8, lim: 0 }, alto: 214 }, [
        ['Esta curva, 1/∛x, se dispara junto a x = 0: ahí no tiene altura y F(b) − F(a) no sirve tal cual.', { t: 8 }],
        ['El truco: empezar en un t a la derecha, donde todo va bien. Con t = 1, el área es 4.5.', { t: 1 }, '$\\int_1^8 x^{-1/3}\\,dx = \\tfrac32(4 - 1) = 4.5$'],
        ['Acerquemos t a 0: con t = 0.064 el área ya es 5.76. Crece, pero cada vez menos.', { t: 0.064 }, '$\\tfrac32\\left(4 - 0.16\\right) = 5.76$'],
        ['Con t = 0.008 el área es 5.94. Se acerca a 6 y nunca lo pasa.', { t: 0.008 }, '$\\tfrac32\\left(4 - 0.04\\right) = 5.94$'],
        ['Ese límite es la integral impropia. Si existe, la integral converge; si no, diverge.', { lim: 1 }, '$\\int_0^8 \\tfrac{dx}{\\sqrt[3]{x}} = \\lim_{t \\to 0^+} \\int_t^8 \\tfrac{dx}{\\sqrt[3]{x}} = 6$'],
      ], 'Si $f$ se dispara en $a$: $\\int_a^b f = \\lim_{t \\to a^+} \\int_t^b f$. Converge si el límite existe.'),
      xpHaz('dibujo', 'Arrastra el **nivel** hasta el valor de $\\int_0^9 \\tfrac{dx}{2\\sqrt{x}}$. Ayuda: $\\int_t^9 \\tfrac{dx}{2\\sqrt{x}} = 3 - \\sqrt{t}$.', {
        dib: (v, K) => ejes(K, P1b) + area(K, P1b, f1b, 1, 9) + curva(K, P1b, f1b, 'la gr', 0.01, 9) + K.l(P1b.X(1), P1b.Y(0), P1b.X(1), P1b.Y(f1b(1)), 'lo gr')
          + K.t(30, 16, 'de t = 1 a 9: área 2', 's ta', 'start') + columna(K, C1b, v.L, 'nivel', false),
        v: { L: 1 }, metas: { L: 3 }, alto: 210,
        manijas: [{ k: 'L', min: 0.5, max: 5, paso: 0.5, en: v => [C1b.X(0.5), C1b.Y(v.L)], de: (x, y) => C1b.yi(y) }],
        lee: v => `Tu nivel: $${v.L}$`,
        dice: v => (v.L === 3 ? 'Eso: 3 − √t se acerca a 3 cuando t → 0⁺.' : v.L === 2 ? 'Ese es el área desde t = 1; la meta es el límite cuando t → 0⁺.' : 'Mira a qué se acerca 3 − √t cuando t se va a 0.') },
        '$\\lim_{t \\to 0^+} (3 - \\sqrt{t}) = 3$: la integral converge a 3.')],
    ['La regla de p junto a cero',
      xpMira('dibujo', 'La curva $\\tfrac{1}{x^p}$ entre 0 y 1: ¿cuándo encierra área **finita**?', { dib: reglap, v: { p: 0.5, lab: '1/2', t: 0.25, fin: 0 }, alto: 214 }, [
        ['Con p = 1/2, el área desde t hasta 1 es 2 − 2√t: si t → 0, se acerca a 2.', { t: 0.01 }, '$\\int_t^1 \\tfrac{dx}{\\sqrt{x}} = 2 - 2\\sqrt{t} \\to 2$'],
        ['Con p = 1 el área desde t es −ln t. Cuando t → 0 crece sin tope: diverge.', { p: 1, lab: '1', t: 0.01, fin: 1 }, '$\\int_t^1 \\tfrac{dx}{x} = -\\ln t \\to \\infty$'],
        ['Con p = 2 es peor: el área 1/t − 1 explota. La curva sube demasiado rápido junto a 0.', { p: 2, lab: '2', t: 0.25 }, '$\\int_t^1 \\tfrac{dx}{x^2} = \\tfrac{1}{t} - 1 \\to \\infty$'],
        ['La regla: entre 0 y 1, la integral de 1/x^p converge solo si p < 1, y vale 1/(1 − p).', { p: 1 / 3, lab: '1/3', t: 0.01 }, '$\\int_0^1 \\tfrac{dx}{x^p} = \\tfrac{1}{1-p}$ si $p < 1$'],
        ['Es al revés que hacia el infinito, donde hace falta p > 1. Con p = 1 diverge en los dos casos.', { p: 1, lab: '1', t: 0.01 }],
      ], 'Junto a 0, $\\int_0^1 \\tfrac{dx}{x^p}$ converge si y solo si $p < 1$, y vale $\\tfrac{1}{1-p}$.'),
      xpHaz('dibujo', 'Arrastra **p** hasta que $\\int_0^1 \\tfrac{dx}{x^p}$ valga **5**.', {
        dib: (v, K) => { const p = v.d / 10, g = x => 1 / x ** p; return ejes(K, P2b, 0.5) + area(K, P2b, g, 0.002, 1) + curva(K, P2b, g, 'la gr', 0.0005, 1) + K.t(34, 14, `f(x) = 1/xᵖ con p = ${nm(p)}`, 's ta', 'start'); },
        v: { d: 15 }, metas: { d: 8 }, alto: 230,
        manijas: [{ k: 'd', min: 1, max: 15, paso: 1, et: 'p en décimas (8 es p = 0.8)' }],
        lee: v => { const p = v.d / 10; return p < 1 ? `$\\int_0^1 \\tfrac{dx}{x^{${p}}} = \\tfrac{1}{1 - ${p}} = ${tx(1 / (1 - p))}$` : `Con $p = ${p}$ la integral diverge`; },
        dice: v => { const p = v.d / 10; return v.d === 8 ? 'Eso: 1/(1 − 0.8) = 5.' : p >= 1 ? 'Con p ≥ 1 el área junto a 0 no tiene tope.' : `Con p = ${nm(p)} el área vale ${nm(1 / (1 - p))}; la meta es 5.`; } },
        '$\\tfrac{1}{1-p} = 5$ da $1 - p = 0.2$, es decir $p = 0.8$.')],
    ['Una asíntota adentro',
      xpMira('dibujo', 'Si la curva se dispara **dentro** del intervalo, hay que partir.', { dib: adentro, v: { ej: 0, mal: 0, corte: 0, der: 0 }, alto: 214 }, [
        ['Ahora la curva se dispara en medio: 1/x² en [−1, 1] tiene una asíntota en x = 0.', {}],
        ['Si se aplica F(b) − F(a) sin mirar, −1/x de −1 a 1 da −2. ¡Negativo, con f positiva!', { mal: 1 }, '$\\left[-\\tfrac{1}{x}\\right]_{-1}^{1} = -1 - 1 = -2$'],
        ['La regla pide f continua en todo [a, b]. Se parte en x = 0 y cada lado lleva su límite.', { corte: 1 }, '$\\int_{-1}^{1} = \\int_{-1}^{0} + \\int_{0}^{1}$'],
        ['Y el lado derecho diverge (p = 2). Basta un lado que diverja: la integral entera diverge.', { der: 1 }, '$\\int_t^1 \\tfrac{dx}{x^2} = \\tfrac{1}{t} - 1 \\to \\infty$'],
        ['Otro caso: 1/∛x en [−1, 8]. Partida en 0, los lados dan −1.5 y 6: converge a 4.5.', { ej: 1 }, '$\\tfrac32\\left[x^{2/3}\\right]$: $-1.5 + 6 = 4.5$'],
      ], 'Con una asíntota en $c$ dentro de $[a, b]$: $\\int_a^c f + \\int_c^b f$, y las dos deben converger.'),
      xpHaz('dibujo', 'Halla $\\int_{-1}^{1} \\tfrac{dx}{\\sqrt[3]{x^2}}$ y arrastra el **valor**. Una primitiva es $3\\sqrt[3]{x}$; parte en $x = 0$.', {
        dib: (v, K) => ejes(K, P3c, 0.5) + area(K, P3c, k3, -1, -0.002) + area(K, P3c, k3, 0.002, 1) + curva(K, P3c, k3, 'la gr', -1, -0.0005) + curva(K, P3c, k3, 'la gr', 0.0005, 1)
          + K.l(P3c.X(0), P3c.Y(0), P3c.X(0), P3c.Y(5), 'lm d') + K.t(34, 16, 'f(x) = 1/∛(x²)', 's ta', 'start') + K.t(332, 80, `tu valor: ${v.V}`, 's ta', 'end'),
        v: { V: 0 }, metas: { V: 6 }, alto: 230,
        manijas: [{ k: 'V', min: 0, max: 8, paso: 1, et: 'valor de la integral' }],
        lee: v => `Tu valor: $${v.V}$`,
        dice: v => (v.V === 6 ? 'Eso: cada lado da 3 y los dos convergen.' : v.V === 3 ? 'Ese es un solo lado; falta el otro.' : 'Cada lado es 3∛x evaluado con un límite hacia 0.') },
        '$\\int_{-1}^{0} = 0 - 3\\sqrt[3]{-1} = 3$ y $\\int_0^1 = 3 - 0 = 3$: en total 6.')],
    ['Comparar: techo y piso',
      xpMira('dibujo', 'Sin primitiva, se compara con una curva **conocida**.', { dib: compara, v: { ej: 0, g: 0, fin: 0 }, alto: 214 }, [
        ['¿Converge la integral de cos²x/√x entre 0 y 3? No hay primitiva a mano: se compara con algo conocido.', {}],
        ['Como cos²x ≤ 1, la curva queda debajo de 1/√x: un techo. Y ese techo encierra área finita (p = 1/2).', { g: 1 }, '$0 \\le \\tfrac{\\cos^2 x}{\\sqrt{x}} \\le \\tfrac{1}{\\sqrt{x}}$'],
        ['Si el techo tiene área finita, lo de abajo también: converge.', { fin: 1 }],
        ['Al revés: (1 + e⁻ˣ)/x queda encima de 1/x, un piso cuya área no tiene tope. Entonces diverge.', { ej: 1 }, '$\\tfrac{1 + e^{-x}}{x} \\ge \\tfrac{1}{x}$'],
        ['Ojo con el sentido: estar debajo de algo infinito, o encima de algo finito, no dice nada.', { g: 0, fin: 0 }],
      ], 'Techo con área finita: converge. Piso con área infinita: diverge. Lo demás no concluye.'),
      xpHaz('dibujo', 'Desliza **c** hasta el techo más bajo: $\\tfrac{c}{x^2}$ debe quedar encima de $\\tfrac{\\cos^2 x}{x^2}$ en todo $[1, \\infty)$.', {
        dib: (v, K) => ejes(K, P4b) + curva(K, P4b, f4b) + curva(K, P4b, x => v.c / (x * x), 'lg gr d') + K.t(34, 16, 'f(x) = cos²x/x²', 's ta', 'start') + K.t(332, 16, `techo ${nm(v.c)}/x²`, 's tg', 'end'),
        v: { c: 3 }, metas: { c: 1 }, alto: 230,
        manijas: [{ k: 'c', min: 0.5, max: 3, paso: 0.5, et: 'constante c del techo' }],
        lee: v => `$g(x) = \\tfrac{${v.c}}{x^2}$`,
        dice: v => (v.c === 1 ? 'Eso: cos²x ≤ 1 y 1/x² encierra área finita: converge.' : v.c < 1 ? 'Ese g cruza a f cerca de x = π: no es techo.' : 'Es techo, pero se puede bajar más.') },
        'Como $\\cos^2 x \\le 1$, el techo más bajo es $\\tfrac{1}{x^2}$, con área finita: la integral converge.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Al abrir una válvula el caudal es $q(t) = \\tfrac{2}{\\sqrt{t}}$ L/s: enorme al principio. Arrastra el **nivel** a los litros que salen en los primeros 4 s.', {
        dib: (v, K) => ejes(K, P5, 1, 't') + area(K, P5, q5, 0.002, 4) + curva(K, P5, q5, 'la gr', 0.0005, 4) + K.t(30, 16, 'caudal q(t) en L/s', 's tm', 'start') + columna(K, C5, v.V, 'litros', false),
        v: { V: 1 }, metas: { V: 8 }, alto: 210,
        manijas: [{ k: 'V', min: 1, max: 12, paso: 1, en: v => [C5.X(0.5), C5.Y(v.V)], de: (x, y) => C5.yi(y) }],
        lee: v => `Tu nivel: $${v.V}$ L`,
        dice: v => (v.V === 8 ? 'Eso: 4√t de 0 a 4 da 8 litros, aunque el chorro arranque enorme.' : 'Integra 2/√t desde s hasta 4 y haz s → 0⁺.') },
        '$\\int_0^4 \\tfrac{2}{\\sqrt{t}}\\,dt = \\lim_{s \\to 0^+} \\left(8 - 4\\sqrt{s}\\right) = 8$ litros: finito.')],
  ], 'Si $f$ se dispara, la integral es un límite a cada lado; $\\int_0^1 x^{-p}$ converge si $p < 1$, y se compara con techos y pisos.');
}
;
//#archivo js/explora-int-17.js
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
;
//#archivo js/explora-int-18.js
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
;
//#archivo js/explora-int-19.js
// Cálculo Integral · explicación de int-19 «Arandelas» (spec 2026-12-07-curso-calculo-integral). Intuición primero: un disco
// con un hueco tiene área π(R² − r²); si la región que gira no toca el eje, cada rebanada es así y el volumen suma esas áreas;
// los radios se miden desde el eje de giro y, con un eje vertical, las arandelas se acuestan y se integra en y. Los sólidos van en
// 2D con perspectiva sencilla (elipses). Los ejemplos no son los de los ejercicios. Dibujo con INTK (carga antes, con los juegos).
{
  const nm = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  const E = 0.3;
  const ovalo = (cx, cy, rx, ry, t0 = 0, t1 = 2 * Math.PI, n = 40) => { const q = []; for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n; q.push([cx + rx * Math.cos(t), cy - ry * Math.sin(t)]); } return q; };
  // Arandela de pie (eje horizontal) y media arandela hacia un lado del eje: hacia arriba (dir 1) o abajo (−1).
  const arandela = (K, cx, cy, R, r, cls = 'fg') => (R > 0.5 ? K.p(ovalo(cx, cy, E * R, R), cls) : '') + (r > 0.5 ? K.p(ovalo(cx, cy, E * r, r), 'fc') : '');
  const media = (K, cx, cy, R, r, dir, cls = 'fg') => (R < 0.5 ? '' : K.p([...ovalo(cx, cy, E * R, dir * R, 0, Math.PI), ...(r > 0.5 ? ovalo(cx, cy, E * r, dir * r, 0, Math.PI).reverse() : [[cx, cy]])], cls));
  // Media arandela acostada (eje vertical), hacia la izquierda (dir −1) o la derecha (1).
  const mediaH = (K, cx, cy, R, r, dir, cls = 'fg') => (R < 0.5 ? '' : K.p([...ovalo(cx, cy, dir * R, E * R, -Math.PI / 2, Math.PI / 2), ...(r > 0.5 ? ovalo(cx, cy, dir * r, E * r, -Math.PI / 2, Math.PI / 2).reverse() : [[cx, cy]])], cls));

  // 1 · un disco con un hueco, de frente
  const disco = (v, K) => {
    const cx = 96, cy = 116, u = 28, q = K.at(cx, cy, 3 * u, 135);
    let h = K.c(cx, cy, 3 * u, 'fg') + (v.r > 0.02 ? K.c(cx, cy, v.r * u, 'fc') + K.l(cx, cy, cx + v.r * u, cy, 'la gr') + K.t(cx + v.r * u / 2, cy - 6, `r = ${nm(v.r)}`, 's ta') : '');
    h += K.l(cx, cy, q[0], q[1], 'lm') + K.t(q[0] + 2, q[1] - 8, 'R = 3', 's tm', 'end');
    h += K.f(v.rest, K.t(266, 60, 'π·3² − π·2²', 's ta') + K.t(266, 82, '= 9π − 4π = 5π', 's to'));
    h += K.f(v.mal, K.c(266, 140, 28, 'ff') + K.t(266, 188, 'π(R − r)² = π', 's tf'));
    return h + K.f(v.grosor, arandela(K, 254, 148, 50, 33) + arandela(K, 270, 148, 50, 33) + K.t(262, 216, 'grosor Δx', 's tm'));
  };
  const turno1 = (v, K) => {
    const cx = 110, cy = 120, u = 22;
    let h = K.c(cx, cy, 4 * u, 'fg') + K.c(cx, cy, v.r * u, 'fc') + K.l(cx, cy, cx + v.r * u, cy, 'la gr');
    const q = K.at(cx, cy, 4 * u, 135);
    return h + K.l(cx, cy, q[0], q[1], 'lm') + K.t(q[0] + 2, q[1] - 8, 'R = 4', 's tm', 'end') + K.t(332, 16, 'meta: área = 12π', 's ta', 'end');
  };

  // 2 · rebanar el sólido: la región entre y = x + 1 y y = 1 gira alrededor del eje x
  const P2 = () => INTK.plano({ x0: -0.3, x1: 3.4, y0: -4.4, y1: 4.4 }, { x: 30, y: 18, w: 270, h: 200 });
  const rebana = (v, K) => {
    const P = P2(), F = x => x + 1, G = () => 1, mF = x => -(x + 1), mG = () => -1, u = P.uy;
    let h = INTK.ejes(K, P, { dx: 1, dy: 2, etx: 'x', ety: 'y' });
    h += K.f(v.gira, INTK.area(K, P, mG, 0, 3, 'fh', mF) + INTK.curva(K, P, mF, 'la d', 0, 3) + INTK.curva(K, P, mG, 'la d', 0, 3));
    h += INTK.area(K, P, F, 0, 3, 'fa', G) + INTK.curva(K, P, F, 'la gr', 0, 3) + INTK.curva(K, P, G, 'la gr', 0, 3);
    h += K.t(P.X(2.1), P.Y(3.9), 'y = x + 1', 's ta', 'start') + K.t(P.X(3), P.Y(0.45), 'y = 1', 's ta');
    if (v.pila > 0.01) for (let x = 0; x <= 3.001; x += 0.375) h += K.f(v.pila, arandela(K, P.X(x), P.Y(0), F(x) * u, u));
    h += K.f(v.corte, arandela(K, P.X(v.x), P.Y(0), F(v.x) * u, u) + K.l(P.X(v.x), P.Y(0), P.X(v.x), P.Y(F(v.x)), 'lo gr') + K.l(P.X(v.x) + 4, P.Y(0), P.X(v.x) + 4, P.Y(1), 'lf gr')
      + K.t(332, 40, `R = ${nm(F(v.x))}`, 's to', 'end') + K.t(332, 58, 'r = 1', 's tf', 'end'));
    return h;
  };
  const turno2 = (v, K) => {
    const P = INTK.plano({ x0: -0.3, x1: 4.6, y0: -2.6, y1: 2.6 }, { x: 30, y: 24, w: 270, h: 170 }), u = P.uy;
    let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' });
    h += INTK.area(K, P, () => 2, 0, 4, 'fa', () => 1) + INTK.area(K, P, () => -1, 0, 4, 'fh', () => -2);
    h += arandela(K, P.X(4), P.Y(0), 2 * u, u) + K.t(P.X(0.1), P.Y(2) - 6, 'y = 2', 's ta', 'start') + K.t(P.X(0.1), P.Y(1) + 14, 'y = 1', 's ta', 'start');
    return h + K.t(332, 16, `tu valor: V = ${v.V}π`, 's ta', 'end');
  };

  // 3 · ejes que no son el eje x: la región entre y = 2 y y = x²/2
  const P3 = () => INTK.plano({ x0: -0.4, x1: 2.6, y0: -1.6, y1: 3.6 }, { x: 34, y: 22, w: 230, h: 200 });
  const ejeK = (v, K) => {
    const P = P3(), F = () => 2, G = x => x * x / 2, k = v.k, x = 1, f1 = 2, g1 = 0.5;
    const lj = Math.abs(f1 - k) >= Math.abs(g1 - k) ? f1 : g1, cc = lj === f1 ? g1 : f1, s = (f1 + g1) / 2 > k ? 1 : -1;
    let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + INTK.area(K, P, F, 0, 2, 'fa', G) + INTK.curva(K, P, F, 'la gr', 0, 2) + INTK.curva(K, P, G, 'la gr', 0, 2);
    h += K.t(P.X(0.05), P.Y(2) - 6, 'y = 2', 's ta', 'start') + K.t(P.X(1.6), P.Y(0.6), 'y = x²/2', 's ta', 'start');
    h += K.l(P.X(P.x0), P.Y(k), P.X(P.x1), P.Y(k), 'lg gr d') + K.t(332, P.Y(k) + 4, `y = ${nm(k)}`, 's tg', 'end');
    h += K.f(v.rad, media(K, P.X(x), P.Y(k), Math.abs(lj - k) * P.uy, Math.abs(cc - k) * P.uy, s) + K.l(P.X(x) - 3, P.Y(k), P.X(x) - 3, P.Y(lj), 'lo gr') + K.t(8, 14, `R = ${nm(Math.abs(lj - k))}`, 's to', 'start'));
    h += K.f(v.rhue, K.l(P.X(x) + 3, P.Y(k), P.X(x) + 3, P.Y(cc), 'lf gr') + K.t(80, 14, `r = ${nm(Math.abs(cc - k))}`, 's tf', 'start'));
    return h + K.f(v.regla, K.t(332, 14, 'radio = |curva − k|', 's ta', 'end'));
  };
  const turno3 = (v, K) => {
    const P = P3();
    let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + INTK.area(K, P, () => 2, 0, 2, 'fa', x => x * x / 2) + INTK.curva(K, P, () => 2, 'la gr', 0, 2) + INTK.curva(K, P, x => x * x / 2, 'la gr', 0, 2);
    h += K.l(P.X(P.x0), P.Y(3), P.X(P.x1), P.Y(3), 'lg gr d') + K.t(332, P.Y(3) + 4, 'y = 3', 's tg', 'end') + K.l(P.X(1), P.Y(P.y0), P.X(1), P.Y(P.y1), 'ls d');
    return h + media(K, P.X(1), P.Y(3), v.R * P.uy, 0, -1) + K.l(P.X(1), P.Y(3), P.X(1), P.Y(3 - v.R), 'la gr') + K.t(8, 14, 'corte en x = 1', 's tm', 'start');
  };

  // 4 · eje vertical: la región entre x = y y x = 2, con y de 0 a 2
  const P4 = () => INTK.plano({ x0: -2.3, x1: 3.5, y0: -0.4, y1: 2.6 }, { x: 22, y: 24, w: 296, h: 186 });
  const vertical = (v, K) => {
    const P = P4(), h0 = v.h, y = v.y, izq = y, der = 2;
    const lj = Math.abs(izq - h0) >= Math.abs(der - h0) ? izq : der, cc = lj === izq ? der : izq, dir = (izq + der) / 2 > h0 ? 1 : -1;
    let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' });
    h += K.f(v.gira, K.p([[P.X(0), P.Y(0)], [P.X(-2), P.Y(0)], [P.X(-2), P.Y(2)]], 'fh'));
    h += K.p([[P.X(0), P.Y(0)], [P.X(2), P.Y(0)], [P.X(2), P.Y(2)]], 'fa') + K.l(P.X(0), P.Y(0), P.X(2), P.Y(2), 'la gr') + K.l(P.X(2), P.Y(0), P.X(2), P.Y(2), 'la gr');
    h += K.t(P.X(0.9), P.Y(1.5), 'x = y', 's ta', 'end') + K.t(P.X(2) + 4, P.Y(0.3), 'x = 2', 's ta', 'start');
    h += K.l(P.X(h0), P.Y(P.y0), P.X(h0), P.Y(P.y1), 'lg gr d') + K.t(P.X(h0) - 4, P.Y(P.y1) + 12, `x = ${nm(h0)}`, 's tg', 'end');
    h += K.f(v.corte, mediaH(K, P.X(h0), P.Y(y), Math.abs(lj - h0) * P.ux, Math.abs(cc - h0) * P.ux, dir)
      + K.l(P.X(h0), P.Y(y) - 3, P.X(lj), P.Y(y) - 3, 'lo gr') + K.l(P.X(h0), P.Y(y) + 3, P.X(cc), P.Y(y) + 3, 'lf gr')
      + K.t(8, 14, `R = ${nm(Math.abs(lj - h0))}   r = ${nm(Math.abs(cc - h0))}`, 's ta', 'start'));
    return h;
  };
  const turno4 = (v, K) => {
    const P = P4();
    let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + K.p([[P.X(0), P.Y(0)], [P.X(2), P.Y(0)], [P.X(2), P.Y(2)]], 'fa') + K.l(P.X(0), P.Y(0), P.X(2), P.Y(2), 'la gr');
    h += K.l(P.X(3), P.Y(P.y0), P.X(3), P.Y(P.y1), 'lg gr d') + K.t(P.X(3) - 4, P.Y(P.y1) + 12, 'x = 3', 's tg', 'end') + K.l(P.X(P.x0), P.Y(1), P.X(P.x1), P.Y(1), 'ls d');
    return h + mediaH(K, P.X(3), P.Y(1), v.R * P.ux, 0, -1) + K.l(P.X(3), P.Y(1), P.X(3 - v.R), P.Y(1), 'la gr') + K.t(8, 14, 'corte en y = 1', 's tm', 'start');
  };

  // Problema: la pieza del torno (región entre y = x + 1 y y = 2, de x = 1 a 4; eje del torno y = 5)
  const P5 = () => INTK.plano({ x0: -0.3, x1: 4.6, y0: -0.6, y1: 5.8 }, { x: 30, y: 22, w: 270, h: 176 });
  const torno = (v, K) => {
    const P = P5();
    let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + INTK.area(K, P, x => x + 1, 1, 4, 'fa', () => 2) + INTK.curva(K, P, x => x + 1, 'la gr', 1, 4) + INTK.curva(K, P, () => 2, 'la gr', 1, 4);
    h += K.l(P.X(P.x0), P.Y(5), P.X(P.x1), P.Y(5), 'lg gr d') + K.t(P.X(0.05), P.Y(5) - 6, 'eje del torno: y = 5', 's tg', 'start');
    h += K.t(P.X(2.1), P.Y(3.6), 'y = x + 1', 's ta', 'end') + K.t(P.X(2.5), P.Y(2) + 14, 'y = 2', 's ta');
    return h + K.t(332, 16, `tu valor: ${v.V}π cm³`, 's ta', 'end');
  };

  xpLec('int-19', [
    ['Un disco con un hueco',
      xpMira('dibujo', 'Una arandela es un disco al que le quitaron un **disco del centro**.', { dib: disco, v: { r: 0, rest: 0, mal: 0, grosor: 0 }, alto: 230 }, [
        ['Un disco de radio R = 3 tiene área π·3² = 9π. Así es la rebanada de un sólido macizo.', { r: 0 }, '$A = \\pi R^2 = 9\\pi$'],
        ['Ahora le abrimos un hueco de radio r = 2 en el centro: queda un anillo, una arandela.', { r: 2 }],
        ['Su área es la del disco grande menos la del hueco: 9π − 4π = 5π.', { rest: 1 }, '$A = \\pi R^2 - \\pi r^2 = \\pi(R^2 - r^2)$'],
        ['Ojo: π(R − r)² es el área de un disco de radio 1, que vale π. Eso no es el anillo.', { mal: 1 }, '$\\pi(R - r)^2 = \\pi \\neq 5\\pi$'],
        ['Si la arandela tiene un grosor Δx, su volumen es su área por ese grosor.', { mal: 0, grosor: 1 }, '$\\Delta V = \\pi(R^2 - r^2)\\,\\Delta x$'],
      ], 'El área de una arandela es $\\pi(R^2 - r^2)$: los cuadrados se restan, no los radios.'),
      xpHaz('dibujo', 'Un anillo tiene borde exterior $R = 4$. Arrastra el borde del **hueco** hasta que su área sea $12\\pi$.', {
        dib: turno1, v: { r: 3.5 }, metas: { r: 2 }, alto: 226,
        manijas: [{ k: 'r', min: 0.5, max: 3.5, paso: 0.5, rot: () => 'r', en: v => [110 + v.r * 22, 120], de: x => (x - 110) / 22 }],
        lee: v => `$\\pi(4^2 - ${v.r}^2) = ${nm(16 - v.r * v.r)}\\pi$`,
        dice: v => (v.r === 2 ? 'Eso: 16π − 4π = 12π.' : 16 - v.r * v.r > 12 ? 'Sobra material: agranda el hueco.' : 'Falta material: achica el hueco.') },
        '$\\pi(16 - r^2) = 12\\pi$ da $r^2 = 4$: el hueco mide $r = 2$.')],
    ['Rebanar el sólido',
      xpMira('dibujo', 'Si la región que gira **no toca el eje**, cada rebanada es una arandela.', { dib: rebana, v: { gira: 0, corte: 0, x: 2, pila: 0 }, alto: 234 }, [
        ['Esta región, entre y = x + 1 y y = 1 hasta x = 3, gira alrededor del eje x.', { gira: 0 }],
        ['Al girar, el borde de arriba traza la pared de afuera y el de abajo, la pared de un túnel.', { gira: 1 }],
        ['Cortamos en un x cualquiera: la rebanada es una arandela con R = x + 1 y r = 1.', { corte: 1, x: 2 }, '$R = x + 1,\\quad r = 1$'],
        ['Su área cambia con x: cerca de x = 0 el anillo es delgado y en x = 3 es grueso.', { x: 0.5 }, '$A(x) = \\pi\\left((x + 1)^2 - 1^2\\right)$'],
        ['Sumamos rebanadas de 0 a 3 y las afinamos: el volumen es la integral de esa área.', { corte: 0, pila: 1 }, '$V = \\pi\\int_0^3 \\left((x+1)^2 - 1\\right)dx = 18\\pi$'],
      ], 'Con arandelas, $V = \\pi\\int_a^b \\left(R(x)^2 - r(x)^2\\right)dx$.'),
      xpHaz('dibujo', 'La región entre $y = 2$ y $y = 1$, de $x = 0$ a $x = 4$, gira alrededor del eje $x$: sale un tubo. Elige su volumen, $V/\\pi$.', {
        dib: turno2, v: { V: 0 }, metas: { V: 12 }, alto: 210,
        manijas: [{ k: 'V', min: 0, max: 20, paso: 1, et: 'volumen ÷ π' }],
        lee: v => `Tu valor: $V = ${v.V}\\pi$`,
        dice: v => (v.V === 12 ? 'Eso: π(2² − 1²)·4 = 12π.' : v.V === 4 ? 'Ese es π(2 − 1)²·4: restaste los radios antes de elevar.' : v.V === 16 ? 'Ese es el cilindro macizo: falta quitar el hueco.' : 'Cada rebanada mide π(2² − 1²); el tubo mide 4 de largo.') },
        'Cada arandela mide $\\pi(4 - 1) = 3\\pi$ y el tubo tiene largo 4: $V = 12\\pi$.')],
    ['Ejes que no son el eje x',
      xpMira('dibujo', 'Un radio es la **distancia al eje de giro**, esté donde esté.', { dib: ejeK, v: { k: -1, rad: 0, rhue: 0, regla: 0 }, alto: 236 }, [
        ['La región entre y = 2 y y = x²/2 gira ahora alrededor de la recta y = −1.', { k: -1 }],
        ['Los radios se miden desde y = −1, no desde el eje x: R va de −1 hasta y = 2.', { rad: 1 }, '$R = 2 - (-1) = 3$'],
        ['El hueco llega hasta la parábola: r = x²/2 − (−1). En x = 1 mide 1.5.', { rhue: 1 }, '$r = \\tfrac{x^2}{2} + 1$'],
        ['Si el eje sube a y = 3, todo se voltea: la curva más lejana del eje es la de abajo.', { k: 3 }, '$R = 3 - \\tfrac{x^2}{2},\\quad r = 3 - 2 = 1$'],
        ['La regla: cada radio es |curva − k|. El de afuera sale de la curva más lejana del eje.', { regla: 1 }, '$V = \\pi\\int_a^b \\left(R^2 - r^2\\right)dx$'],
      ], 'Con el eje $y = k$, cada radio es $|\\text{curva} - k|$; el de afuera sale de la curva más lejana.'),
      xpHaz('dibujo', 'La misma región gira alrededor de $y = 3$. En el corte $x = 1$, arrastra el radio de afuera **R** hasta su medida.', {
        dib: turno3, v: { R: 0.5 }, metas: { R: 2.5 }, alto: 236,
        manijas: [{ k: 'R', min: 0, max: 4.5, paso: 0.5, rot: () => 'R', en: v => { const P = P3(); return [P.X(1), P.Y(3 - v.R)]; }, de: (x, y) => 3 - P3().y(y) }],
        lee: v => `$R = ${v.R}$`,
        dice: v => (v.R === 2.5 ? 'Eso: del eje y = 3 hasta la parábola, que en x = 1 vale 0.5.' : v.R === 1 ? 'Ese es el hueco: llega a la curva cercana, y = 2.' : v.R === 0.5 ? 'Esa es la altura de la parábola, medida desde el eje x.' : 'Baja desde y = 3 hasta la curva más lejana.') },
        'Con el eje arriba, la curva más lejana es la parábola: $R = 3 - \\tfrac{1}{2} = 2.5$.')],
    ['Un eje vertical',
      xpMira('dibujo', 'Si el eje es vertical, las arandelas **se acuestan** y se integra en $y$.', { dib: vertical, v: { h: 0, gira: 0, corte: 0, y: 1 }, alto: 230 }, [
        ['Ahora el triángulo entre x = y y x = 2, con y de 0 a 2, gira alrededor del eje y.', { h: 0 }],
        ['Al girar, cada punto da una vuelta horizontal: el sólido es un cilindro con un hueco en forma de cono.', { gira: 1 }],
        ['Cortamos con una recta horizontal a la altura y = 1: la rebanada es una arandela acostada.', { corte: 1 }, '$R = 2,\\quad r = y$'],
        ['Los radios dependen de y y los límites son alturas: se integra de y = 0 a y = 2.', { y: 1.5 }, '$V = \\pi\\int_0^2 (4 - y^2)\\,dy = \\tfrac{16\\pi}{3}$'],
        ['Con el eje en x = 3 cada radio es 3 − x: el de afuera sale de la curva izquierda.', { h: 3, gira: 0, y: 1 }, '$R = 3 - y,\\quad r = 3 - 2 = 1$'],
      ], 'Con el eje $x = h$: radios $|x(y) - h|$ e integral en $y$.'),
      xpHaz('dibujo', 'La misma región gira alrededor de $x = 3$. En el corte $y = 1$, arrastra el radio de afuera **R** hasta su medida.', {
        dib: turno4, v: { R: 0.5 }, metas: { R: 2 }, alto: 230,
        manijas: [{ k: 'R', min: 0, max: 4, paso: 0.5, rot: () => 'R', en: v => { const P = P4(); return [P.X(3 - v.R), P.Y(1)]; }, de: x => 3 - P4().x(x) }],
        lee: v => `$R = ${v.R}$`,
        dice: v => (v.R === 2 ? 'Eso: del eje x = 3 hasta la recta x = y, que en y = 1 está en x = 1.' : v.R === 1 ? 'Ese es el hueco: llega a la curva cercana, x = 2.' : 'Ve desde el eje x = 3 hacia la izquierda, hasta la curva más lejana.') },
        'En $y = 1$ la recta está en $x = 1$: $R = 3 - 1 = 2$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una pieza de bronce sale de girar la región entre $y = x + 1$ y $y = 2$ ($1 \\le x \\le 4$, en cm) alrededor del eje del torno, $y = 5$. Elige $V/\\pi$.', {
        dib: torno, v: { V: 0 }, metas: { V: 18 }, alto: 218,
        manijas: [{ k: 'V', min: 0, max: 40, paso: 1, et: 'volumen ÷ π (cm³)' }],
        lee: v => `Tu valor: $V = ${v.V}\\pi$ cm³`,
        dice: v => (v.V === 18 ? 'Eso: π∫₁⁴ (9 − (4 − x)²) dx = π(27 − 9) = 18π cm³.' : v.V === 27 ? 'Ese sale con los radios medidos desde el eje x; el eje del torno es y = 5.' : v.V === 9 ? 'Ese es π∫(R − r)²: hay que restar los cuadrados.' : 'Desde y = 5: R llega a y = 2 y r a la recta y = x + 1.') },
        'Con el eje arriba, $R = 5 - 2 = 3$ y $r = 5 - (x + 1) = 4 - x$: $V = \\pi\\int_1^4 \\left(9 - (4 - x)^2\\right)dx = 18\\pi$ cm³.')],
  ], 'Arandelas: $V = \\pi\\int (R^2 - r^2)$, con radios medidos desde el eje de giro; con eje vertical, en $y$.');
}
;
//#archivo js/explora-int-20.js
// Cálculo Integral · explicación de int-20 «Cascarones cilíndricos» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// una tira paralela al eje de giro barre un tubo hueco que, desenrollado, es una lámina de largo 2πr; la región se llena con tubos
// anidados como capas de cebolla y su suma es 2π∫(radio)(altura) dx. Luego cuándo conviene frente a las arandelas y el radio con
// el eje desplazado. Los ejemplos no son los de los ejercicios. Dibujos con INTK y las piezas XPK (óvalos para las bocas).
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const tx = (v, d = 3) => String(Math.round(v * 10 ** d) / 10 ** d);
  const ovalo = (K, cx, cy, rx, ry, cls, n = 36) => {
    const q = [];
    for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n; q.push([cx + Math.max(rx, 0.4) * Math.cos(a), cy + Math.max(ry, 0.4) * Math.sin(a)]); }
    return K.p(q, cls);
  };
  const borde = (K, cx, cy, rx, ry, cls, n = 36) => {
    const q = [];
    for (let i = 0; i <= n; i++) { const a = 2 * Math.PI * i / n; q.push([cx + Math.max(rx, 0.4) * Math.cos(a), cy + Math.max(ry, 0.4) * Math.sin(a)]); }
    return K.pl(q, cls);
  };
  // Pared de un tubo parado, de la boca de arriba (yT) a la de abajo (yB).
  const tubo = (K, cx, yT, yB, rx, ry, cls, n = 24) => {
    const q = [];
    for (let i = 0; i <= n; i++) { const a = Math.PI * i / n; q.push([cx + rx * Math.cos(a), yB + ry * Math.sin(a)]); }
    for (let i = n; i >= 0; i--) { const a = Math.PI * i / n; q.push([cx + rx * Math.cos(a), yT + ry * Math.sin(a)]); }
    return K.p(q, cls);
  };

  // 1 · un tubo de radio 2, altura 3 y grosor 0.25 que se desenrolla
  const U1 = 16, X1 = 40, Y1 = 150;
  const rollo = (v, K) => {
    const cx = 92, yT = 34, yB = yT + 3 * U1, rx = 2 * U1, ry = 0.3 * rx, op = 1 - 0.55 * v.abre;
    let h = `<g opacity="${tx(op, 2)}">` + tubo(K, cx, yT, yB, rx, ry, 'fa') + ovalo(K, cx, yT, rx, ry, 'fg') + ovalo(K, cx, yT, rx - 4, ry - 1.2, 'fn') + '</g>'
      + K.l(cx, yT + ry, cx, yB + ry, 'lf gr d');
    h += K.f(v.med, K.l(cx, yT, cx + rx, yT, 'lm') + K.t(150, 36, 'radio 2', 's tm', 'start') + K.t(150, 56, 'altura 3', 's tm', 'start') + K.t(150, 76, 'grosor 0.25', 's tm', 'start'));
    const L = 4 * Math.PI * U1 * v.abre;
    if (L > 1) h += K.p([[X1, Y1], [X1 + L, Y1], [X1 + L + 6, Y1 - 6], [X1 + 6, Y1 - 6]], 'fg') + K.r(X1, Y1, L, 3 * U1, 'fa', 0);
    if (v.media > 0.01) h += K.r(X1, Y1, 2 * Math.PI * U1 * v.media, 3 * U1, 'ff', 0) + K.f(v.media, K.t(X1 + Math.PI * U1, Y1 + 28, 'media vuelta', 's tf'));
    h += K.f(v.largo, K.l(X1, 214, X1 + 4 * Math.PI * U1, 214, 'lm') + [1, 2, 3, 4].map(k => K.l(X1 + k * Math.PI * U1, 210, X1 + k * Math.PI * U1, 218, 'lm')
      + K.t(X1 + k * Math.PI * U1, 230, k === 1 ? 'π' : `${k}π`, 's tm')).join('') + K.t(X1, 230, '0', 's tm') + K.t(332, 16, 'largo = 2πr = 4π', 's ta', 'end'));
    h += K.f(v.vol, K.t(332, 112, 'V ≈ 4π · 3 · 0.25 = 3π', 's to', 'end'));
    return h;
  };
  const rolloHaz = (v, K) => {
    const cx = 110, yT = 40, yB = yT + 3 * 24, rx = v.r * 24, ry = 0.28 * rx;
    return tubo(K, cx, yT, yB, rx, ry, 'fa') + ovalo(K, cx, yT, rx, ry, 'fg') + ovalo(K, cx, yT, Math.max(rx - 8, 1), Math.max(ry - 2.2, 0.5), 'fn')
      + K.l(cx, yT, cx + rx, yT, 'lf gr') + K.t(8, 16, 'meta: un tubo de 7.5π', 's ta', 'start')
      + K.t(332, 150, 'altura 3, grosor 0.5', 's tm', 'end');
  };

  // 2 · la región bajo y = 4 − x, de 0 a 4, girando sobre el eje y: cascarones anidados
  const P2 = INTK.plano({ x0: -4.4, x1: 4.6, y0: -0.6, y1: 4.8 }, { x: 16, y: 26, w: 308, h: 190 });
  const g2 = x => 4 - x;
  const capa = (K, x, cls) => {
    const rx = x * P2.ux, ry = 0.2 * rx;
    return tubo(K, P2.X(0), P2.Y(g2(x)), P2.Y(0), rx, ry, cls) + borde(K, P2.X(0), P2.Y(g2(x)), rx, ry, 'lm');
  };
  const cebolla = (v, K) => {
    const n = Math.round(v.n);
    let h = '';
    if (n > 0) for (let i = n; i >= 1; i--) h += capa(K, 4 * (i - 0.5) / n, 'fh');
    else if (v.gira > 0.01) h += `<g opacity="${tx(Math.min(1, v.gira), 2)}">${capa(K, v.x, 'fh')}</g>`;
    h += INTK.ejes(K, P2, { dx: 1, dy: 1, etx: 'x', ety: '' }) + INTK.area(K, P2, g2, 0, 4, 'fc') + INTK.curva(K, P2, g2, 'la gr', 0, 4)
      + K.l(P2.X(0), P2.Y(P2.y0), P2.X(0), P2.Y(P2.y1), 'lo d') + K.t(P2.X(2.6) + 6, P2.Y(g2(2.6)) - 6, 'y = 4 − x', 's ta', 'start');
    if (v.tira > 0.5 && n === 0) h += K.r(P2.X(v.x - 0.1), P2.Y(g2(v.x)), 0.2 * P2.ux, g2(v.x) * P2.uy, 'fa', 0);
    if (v.gira > 0.5 && n === 0) h += K.t(8, 16, `radio ${nm(v.x, 1)}, altura ${nm(g2(v.x), 1)}`, 's ta', 'start');
    if (n > 0) h += K.t(8, 16, `${n} cascarones`, 's ta', 'start');
    return h;
  };
  const cebollaHaz = (v, K) => cebolla({ n: 0, gira: 1, tira: 1, x: v.x }, K) + K.t(332, 16, 'meta: r·h = 3, junto al eje', 's to', 'end');

  // 3 · la región bajo y = x²(3 − x), de 0 a 3: arandelas (hay que despejar x) o cascarones (no)
  const P3 = INTK.plano({ x0: -0.4, x1: 4.4, y0: -0.5, y1: 4.8 }, { x: 30, y: 26, w: 290, h: 190 });
  const g3 = x => x * x * (3 - x);
  const raiz = (y, a, b) => { for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if ((g3(m) - y) * (g3(a) - y) <= 0) b = m; else a = m; } return (a + b) / 2; };
  const cubica = (v, K) => {
    let h = INTK.ejes(K, P3, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + INTK.area(K, P3, g3, 0, 3, 'fc') + INTK.curva(K, P3, g3, 'la gr', 0, 3.2)
      + K.l(P3.X(0), P3.Y(P3.y0), P3.X(0), P3.Y(P3.y1), 'lo d') + K.t(P3.X(2.4) + 8, P3.Y(g3(2.4)) - 8, 'y = x²(3 − x)', 's ta', 'start');
    if (v.cut > 0.01) {
      const x1 = raiz(3, 0, 2), x2 = raiz(3, 2, 3);
      h += K.f(v.cut, K.r(P3.X(x1), P3.Y(3.08), (x2 - x1) * P3.ux, 0.16 * P3.uy, 'fo', 0) + K.c(P3.X(x1), P3.Y(3), 4, 'fk') + K.c(P3.X(x2), P3.Y(3), 4, 'fk'));
      h += K.f(v.mal, K.t(P3.X(x1), P3.Y(3) + 18, 'x₁ = ?', 's tf') + K.t(P3.X(x2), P3.Y(3) + 18, 'x₂ = ?', 's tf'));
    }
    if (v.tira > 0.01) h += K.f(v.tira, K.r(P3.X(v.x - 0.08), P3.Y(g3(v.x)), 0.16 * P3.ux, g3(v.x) * P3.uy, 'fa', 0)
      + K.t(P3.X(v.x) + 8, P3.Y(g3(v.x) / 2), `altura ${nm(g3(v.x), 2)}`, 's ta', 'start'));
    return h;
  };
  const cubicaHaz = (v, K) => {
    const b = v.b;
    return INTK.ejes(K, P3, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + INTK.area(K, P3, g3, 0, Math.min(b, 3), 'fa') + INTK.curva(K, P3, g3, 'la gr', 0, 4.4)
      + K.l(P3.X(b), P3.Y(0), P3.X(b), P3.Y(P3.y1), 'lo d') + K.t(8, 16, 'el límite de arriba b', 's ta', 'start');
  };

  // 4 · la región bajo y = 1 + x, de 0 a 2, girando sobre una recta vertical x = k
  const P4 = INTK.plano({ x0: -3.4, x1: 4.4, y0: -0.5, y1: 3.8 }, { x: 16, y: 26, w: 308, h: 186 });
  const g4 = x => 1 + x, XS4 = 1.2;
  const ejeK = (v, K) => {
    const k = v.k, rx = Math.abs(XS4 - k) * P4.ux, ry = 0.18 * rx;
    let h = INTK.ejes(K, P4, { dx: 1, dy: 1, etx: 'x', ety: 'y' });
    h += K.f(v.show, borde(K, P4.X(k), P4.Y(g4(XS4)), rx, ry, 'lm d') + borde(K, P4.X(k), P4.Y(0), rx, ry, 'lm d'));
    h += INTK.area(K, P4, g4, 0, 2, 'fa') + INTK.curva(K, P4, g4, 'la gr', 0, 2) + K.t(P4.X(2) + 6, P4.Y(3) + 4, 'y = 1 + x', 's ta', 'start')
      + K.r(P4.X(XS4 - 0.08), P4.Y(g4(XS4)), 0.16 * P4.ux, g4(XS4) * P4.uy, 'fg', 0)
      + K.f(v.alt, K.t(P4.X(XS4) + 10, P4.Y(1.6), 'altura 1 + x', 's tg', 'start'));
    h += K.f(v.show, K.l(P4.X(k), P4.Y(P4.y0), P4.X(k), P4.Y(P4.y1), 'lo gr d') + (k > 2 ? K.t(P4.X(k) + 4, P4.Y(0.6), 'eje', 's to', 'start') : K.t(P4.X(k) + 4, P4.Y(3.5), 'eje', 's to', 'start')));
    h += K.f(v.r, K.ar(P4.X(k), P4.Y(0.4), P4.X(XS4 - 0.08), P4.Y(0.4), 'lf') + (v.lab === 0 ? '' : K.t(8, 16, v.der > 0.5 ? 'radio = 3 − x' : 'radio = x + 1', 's tf', 'start')));
    h += K.f(v.mal, K.ar(P4.X(0), P4.Y(1.0), P4.X(XS4 - 0.08), P4.Y(1.0), 'lm d') + K.t(332, 16, 'r = x: sería girar en el eje y ✗', 's tf', 'end'));
    return h;
  };
  const ejeHaz = (v, K) => ejeK({ k: v.k, show: 1, alt: 0, r: 1, der: 0, mal: 0, lab: 0 }, K) + K.t(332, 16, 'meta: radio 3.2 en x = 1.2', 's ta', 'end');

  // Problema: un buje de bronce, el rectángulo 1 ≤ x ≤ b, 0 ≤ y ≤ 2, girado sobre el eje y
  const P5 = INTK.plano({ x0: -6.4, x1: 6.4, y0: -0.6, y1: 3.4 }, { x: 14, y: 40, w: 312, h: 170 });
  const buje = (v, K) => {
    const R = v.b * P5.ux, r = P5.ux, top = P5.Y(2), bot = P5.Y(0);
    return tubo(K, P5.X(0), top, bot, R, 0.18 * R, 'fh') + ovalo(K, P5.X(0), top, R, 0.18 * R, 'fg') + ovalo(K, P5.X(0), top, r, 0.18 * r, 'fn')
      + INTK.ejes(K, P5, { dx: 1, dy: 1, etx: 'x', ety: '', rotx: x => (x % 2 === 0 ? nm(x) : '') }) + K.r(P5.X(1), P5.Y(2), (v.b - 1) * P5.ux, 2 * P5.uy, 'fa', 0)
      + K.l(P5.X(0), P5.Y(P5.y0), P5.X(0), P5.Y(P5.y1), 'lo d') + K.t(8, 16, 'meta: 30π cm³ de bronce', 's ta', 'start');
  };

  xpLec('int-20', [
    ['Un cascarón es un tubo delgado',
      xpMira('dibujo', 'Una tira delgada que gira **paralela** al eje barre un tubo hueco: un **cascarón**.', { dib: rollo, v: { med: 0, abre: 0, largo: 0, vol: 0, media: 0 }, alto: 240 }, [
        ['Este tubo de pared delgada es lo que barre una tira alta al dar una vuelta alrededor de un eje.', {}],
        ['Tiene radio 2, altura 3 y una pared de grosor 0.25, como un rollo de cartón.', { med: 1 }],
        ['Córtalo a lo largo por la línea punteada y desenróllalo: queda una lámina casi plana.', { abre: 1 }],
        ['El largo de la lámina es la vuelta completa del tubo: 2π por el radio.', { largo: 1 }, '$\\text{largo} = 2\\pi r = 4\\pi$'],
        ['Su volumen es largo por alto por grosor, como el de una caja muy delgada.', { vol: 1 }, '$\\Delta V \\approx 2\\pi r\\,h\\,\\Delta x = 3\\pi$'],
        ['Sin el 2 solo tendrías media vuelta: la mitad del material.', { media: 1 }, '$\\Delta V = 2\\pi r\\,h\\,\\Delta x$'],
      ], 'Un cascarón desenrollado es una lámina de largo $2\\pi r$: su volumen es $2\\pi r\\,h\\,\\Delta x$.'),
      xpHaz('dibujo', 'Un tubo tiene altura 3 y grosor 0.5. Arrastra su **radio** hasta que el volumen del tubo sea **7.5π**.', {
        dib: rolloHaz, v: { r: 1 }, metas: { r: 2.5 }, alto: 170,
        manijas: [{ k: 'r', min: 0.5, max: 4, paso: 0.5, rot: () => 'r', en: v => [110 + v.r * 24, 40], de: x => (x - 110) / 24 }],
        lee: v => `$2\\pi \\cdot ${v.r} \\cdot 3 \\cdot 0.5 = ${tx(3 * v.r)}\\pi$`,
        dice: v => (v.r === 2.5 ? 'Justo: 2π · 2.5 · 3 · 0.5 = 7.5π.' : `Ese tubo tiene ${nm(3 * v.r)}π; la meta es 7.5π.`) },
        'El tubo vale $2\\pi r \\cdot 3 \\cdot 0.5 = 3\\pi r$: es $7.5\\pi$ con $r = 2.5$.')],
    ['Sumar cascarones',
      xpMira('dibujo', 'Una región que gira se llena con cascarones **anidados**, como capas de cebolla.', { dib: cebolla, v: { tira: 0, gira: 0, x: 1.5, n: 0 }, alto: 232 }, [
        ['La región bajo y = 4 − x, de 0 a 4, gira alrededor del eje y.', {}],
        ['Toma una tira vertical delgada en x: es paralela al eje de giro.', { tira: 1 }],
        ['Al girar barre un cascarón. Su radio es x y su altura, la de la curva.', { gira: 1 }, '$r = x,\\quad h = 4 - x$'],
        ['Toda la región se llena con cascarones, uno dentro del otro.', { n: 4 }, '$V \\approx \\sum 2\\pi x_i\\,(4 - x_i)\\,\\Delta x$'],
        ['Con capas más delgadas, la suma se vuelve una integral.', { n: 10 }, '$V = 2\\pi\\int_0^4 x(4 - x)\\,dx = \\tfrac{64\\pi}{3}$'],
        ['La regla: 2π por radio por altura, sumado a lo largo de x.', { n: 0, x: 2.5 }, '$V = 2\\pi\\int_a^b (\\text{radio})(\\text{altura})\\,dx$'],
      ], 'Con cascarones, $V = 2\\pi\\int_a^b (\\text{radio})(\\text{altura})\\,dx$; sobre el eje $y$ el radio es $x$.'),
      xpHaz('dibujo', 'En la misma región, arrastra la tira hasta el cascarón con **radio × altura = 3** que queda más cerca del eje.', {
        dib: cebollaHaz, v: { x: 2.5 }, metas: { x: 1 }, alto: 232,
        manijas: [{ k: 'x', min: 0.5, max: 3.5, paso: 0.5, rot: () => 'x', en: v => [P2.X(v.x), P2.Y(0)], de: x => P2.x(x) }],
        lee: v => `$r \\cdot h = ${v.x} \\cdot ${tx(4 - v.x)} = ${tx(v.x * (4 - v.x))}$`,
        dice: v => (v.x === 1 ? 'Eso: radio 1 y altura 3.' : v.x === 3 ? 'Radio 3 por altura 1 también da 3, pero ese queda lejos del eje.' : `Aquí r·h = ${nm(v.x * (4 - v.x))}; la meta es 3.`) },
        'La tira en $x$ tiene $r \\cdot h = x(4 - x)$, que vale 3 en $x = 1$ y en $x = 3$; cerca del eje, $x = 1$.')],
    ['¿Cascarones o arandelas?',
      xpMira('dibujo', 'Los dos métodos dan el mismo volumen, pero a veces uno es **mucho más fácil**.', { dib: cubica, v: { cut: 0, mal: 0, tira: 0, x: 1 }, alto: 232 }, [
        ['Ahora gira sobre el eje y la región bajo y = x²(3 − x), de 0 a 3.', {}],
        ['Con arandelas se corta en horizontal: cada corte toca la curva dos veces.', { cut: 1 }],
        ['Sus radios son las x que cumplen x²(3 − x) = y: hay que despejar x de una cúbica.', { mal: 1 }, '$x^2(3 - x) = 3$: despejar $x$ es difícil'],
        ['Con cascarones la tira es vertical: radio x y altura f(x), sin despejar nada.', { cut: 0, mal: 0, tira: 1 }, '$r = x,\\quad h = x^2(3 - x)$'],
        ['La integral sale directa: un polinomio.', { x: 2 }, '$V = 2\\pi\\int_0^3 x^3(3 - x)\\,dx = \\tfrac{243\\pi}{10}$'],
        ['Tira paralela al eje: cascarón. Perpendicular: disco o arandela. Las dos dan el mismo volumen.', { x: 2.5 }],
      ], 'Si para las arandelas habría que despejar $x$ de una curva difícil, los cascarones lo evitan; el volumen es el mismo.'),
      xpHaz('dibujo', 'En el mismo sólido, arrastra el límite de arriba **b** de $2\\pi\\int_0^b x \\cdot x^2(3 - x)\\,dx$ hasta donde termina la región.', {
        dib: cubicaHaz, v: { b: 1 }, metas: { b: 3 }, alto: 232,
        manijas: [{ k: 'b', min: 1, max: 4, paso: 0.5, rot: () => 'b', en: v => [P3.X(v.b), P3.Y(0)], de: x => P3.x(x) }],
        lee: v => `límite de arriba $b = ${v.b}$; la curva vale $${tx(g3(v.b))}$ ahí`,
        dice: v => (v.b === 3 ? 'Eso: la curva vuelve al eje en x = 3.' : v.b > 3 ? 'Pasado x = 3 la curva queda bajo el eje: ya no hay región.' : 'Todavía queda región a la derecha.') },
        'Los límites de los cascarones son valores de $x$: la región termina donde la curva vuelve al eje, en $x = 3$.')],
    ['El eje desplazado',
      xpMira('dibujo', 'Si el eje de giro no es el eje y, el radio se mide **desde el eje**.', { dib: ejeK, v: { k: -1, show: 0, alt: 0, r: 0, mal: 0, der: 0 }, alto: 232 }, [
        ['La región bajo y = 1 + x, de 0 a 2, gira ahora alrededor de la recta x = −1.', { show: 1 }],
        ['La tira en x sigue teniendo la altura de la curva, 1 + x.', { alt: 1 }, '$h = 1 + x$'],
        ['Pero su radio es la distancia al eje: de −1 a x hay x + 1, no x.', { r: 1 }, '$r = x - (-1) = x + 1$'],
        ['Usar r = x sería girar sobre el eje y: otro sólido, más pequeño.', { mal: 1 }],
        ['El volumen suma esos cascarones de 0 a 2.', { mal: 0 }, '$V = 2\\pi\\int_0^2 (x + 1)(1 + x)\\,dx = \\tfrac{52\\pi}{3}$'],
        ['Si el eje está a la derecha, en x = 3, el radio es 3 − x.', { k: 3, der: 1 }, '$r = 3 - x$'],
      ], 'Con el eje en $x = k$ el radio es la distancia $|x - k|$: $x - k$ si el eje está a la izquierda, $k - x$ si a la derecha.'),
      xpHaz('dibujo', 'La misma región gira alrededor de una recta $x = k$ a la izquierda. Arrastra el eje hasta que la tira en $x = 1.2$ tenga radio **3.2**.', {
        dib: ejeHaz, v: { k: 0 }, metas: { k: -2 }, alto: 232,
        manijas: [{ k: 'k', min: -3, max: 0, paso: 0.5, rot: () => 'k', en: v => [P4.X(v.k), P4.Y(0)], de: x => P4.x(x) }],
        lee: v => `$r = 1.2 - (${tx(v.k)}) = ${tx(1.2 - v.k)}$`,
        dice: v => (v.k === -2 ? 'Eso: de −2 a 1.2 hay 1.2 + 2 = 3.2.' : `Con el eje en x = ${nm(v.k)} el radio es ${nm(1.2 - v.k)}.`) },
        'El radio es $x - k = 1.2 - k$, que vale 3.2 con $k = -2$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un buje de bronce sale al girar alrededor del eje $y$ el rectángulo $1 \\le x \\le b$, $0 \\le y \\le 2$ (en cm). Arrastra **b** hasta que use **30π cm³**.', {
        dib: buje, v: { b: 1.5 }, metas: { b: 4 }, alto: 230,
        manijas: [{ k: 'b', min: 1.5, max: 6, paso: 0.5, rot: () => 'b', en: v => [P5.X(v.b), P5.Y(0)], de: x => P5.x(x) }],
        lee: v => `$V = 2\\pi\\int_1^{${v.b}} x \\cdot 2\\,dx = ${tx(2 * (v.b * v.b - 1))}\\pi$`,
        dice: v => (v.b === 4 ? 'Justo: 2π(16 − 1) = 30π cm³.' : `El buje usa ${nm(2 * (v.b * v.b - 1))}π cm³; la meta es 30π.`) },
        'Cada cascarón tiene radio $x$ y altura 2: $V = 2\\pi\\int_1^b 2x\\,dx = 2\\pi(b^2 - 1) = 30\\pi$ con $b = 4$.')],
  ], 'Un cascarón vale $2\\pi r\\,h\\,\\Delta x$: $V = 2\\pi\\int (\\text{radio})(\\text{altura})\\,dx$, con el radio medido desde el eje de giro.');
}
;
//#archivo js/explora-int-21.js
// Cálculo Integral · explicación de int-21 «Curvas paramétricas» (spec 2026-12-07-curso-calculo-integral). Intuición primero: un
// punto que se mueve con un reloj deja un rastro (la curva); el reloj pone sentido y rapidez y se borra para ver la forma; la misma
// curva admite otros relojes (la circunferencia, la cicloide); la tangente sigue la velocidad (y′ sobre x′) y el área suma franjas
// de ancho dx = x′ dt. Los ejemplos no son los de los ejercicios.
{
  const N = (v, d = 2) => INTK.num(v, d);
  const PI = Math.PI;
  const piU = k => ['0', 'π/4', 'π/2', '3π/4', 'π', '5π/4', '3π/2', '7π/4', '2π'][k] ?? N(k * PI / 4);
  // El rastro de (X(t), Y(t)) entre a y b, recortado al cuadro del plano.
  const traza = (K, P, X, Y, a, b, cls = 'la gr', n = 120) => {
    if (Math.abs(b - a) < 1e-9) return '';
    const out = []; let cur = [];
    for (let i = 0; i <= n; i++) {
      const t = a + (b - a) * i / n, x = X(t), y = Y(t);
      if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9 && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) cur.push([P.X(x), P.Y(y)]);
      else { if (cur.length > 1) out.push(cur); cur = []; }
    }
    if (cur.length > 1) out.push(cur);
    return out.map(q => K.pl(q, cls)).join('');
  };
  const flecha = (K, P, X, Y, t, cls = 'lo gr', largo = 22, h = 1e-4) => {
    const x = P.X(X(t)), y = P.Y(Y(t)), dx = P.X(X(t + h)) - x, dy = P.Y(Y(t + h)) - y, m = Math.hypot(dx, dy);
    return m < 1e-12 ? '' : K.ar(x, y, x + dx / m * largo, y + dy / m * largo, cls);
  };

  // 1 · un móvil con reloj: x = 2t − 1, y = t², de t = −1.5 a t = 2
  const X1 = t => 2 * t - 1, Y1 = t => t * t, P1 = INTK.plano({ x0: -4.5, x1: 3.5, y0: -0.5, y1: 4.5 }, { x: 40, y: 26, w: 270, h: 150 });
  const movil = (v, K) => {
    let h = INTK.ejes(K, P1, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + K.t(332, 16, 'x = 2t − 1,  y = t²', 's ta', 'end');
    h += K.f(v.elim, traza(K, P1, x => x, x => (x + 1) ** 2 / 4, -4.5, 3.5, 'lf d') + K.t(P1.X(-3.6), P1.Y(3.6), 'y = (x + 1)²/4', 's tf', 'start'));
    h += K.f(v.rastro, traza(K, P1, X1, Y1, -1.5, v.t));
    if (v.marcas > 0.01) for (let t = -1.5; t <= v.t + 1e-9; t += 0.5) h += K.f(v.marcas, K.c(P1.X(X1(t)), P1.Y(Y1(t)), 2.8, 'fa'));
    return h + K.c(P1.X(X1(v.t)), P1.Y(Y1(v.t)), 6, 'fk') + K.f(v.marcas, flecha(K, P1, X1, Y1, v.t)) + K.t(8, 16, `t = ${N(v.t)}`, 's ta', 'start');
  };

  // 2 · la misma circunferencia con otro reloj: x = cos(kt), y = sen(kt), t de 0 a 2π·fin
  const PC = INTK.plano({ x0: -1.7, x1: 1.7, y0: -1.3, y1: 1.3 }, { x: 70, y: 26, w: 200, h: 153 });
  const reloj = (v, K) => {
    const k = v.k, fin = 2 * PI * v.fin, R = PC.X(1) - PC.X(0), kk = Math.round(k);
    let h = K.arc(PC.X(0), PC.Y(0), R, 0, 360, 'lm d') + K.c(PC.X(1), PC.Y(0), 4, 'fk');
    h += K.t(8, 16, `x = cos(${kk === 1 ? '' : kk === -1 ? '−' : N(kk)}t),  y = sen(${kk === 1 ? '' : kk === -1 ? '−' : N(kk)}t)`, 's ta', 'start');
    if (Math.abs(k) > 1e-6 && fin > 1e-6) {
      const paso = 2 * PI / Math.abs(k);
      for (let j = 0; j * paso < fin - 1e-9; j++) { const r = 1 + 0.1 * j; h += traza(K, PC, t => r * Math.cos(k * t), t => r * Math.sin(k * t), j * paso, Math.min(fin, (j + 1) * paso), j ? 'lf gr' : 'la gr', 80); }
      h += flecha(K, PC, t => Math.cos(k * t), t => Math.sin(k * t), fin, 'lo gr');
      h += K.t(332, 200, `${N(Math.abs(k) * v.fin, 1)} vuelta(s), ${k > 0 ? 'antihorario' : 'horario'}`, 's to', 'end');
    }
    return h + K.c(PC.X(Math.cos(k * fin)), PC.Y(Math.sin(k * fin)), 5.5, 'fk');
  };
  const PC2 = INTK.plano({ x0: -2.8, x1: 2.8, y0: -2.3, y1: 2.3 }, { x: 70, y: 22, w: 200, h: 164 });
  const tresCuartos = (v, K) => {
    const fin = v.T * PI / 4;
    return K.arc(PC2.X(0), PC2.Y(0), PC2.X(2) - PC2.X(0), 0, 360, 'lm d') + K.l(PC2.X(-2.5), PC2.Y(0), PC2.X(2.5), PC2.Y(0), 'ls') + K.l(PC2.X(0), PC2.Y(-2.2), PC2.X(0), PC2.Y(2.2), 'ls')
      + traza(K, PC2, t => 2 * Math.cos(t), t => 2 * Math.sin(t), 0, fin) + K.c(PC2.X(2 * Math.cos(fin)), PC2.Y(2 * Math.sin(fin)), 5.5, 'fk')
      + K.t(8, 16, 'x = 2 cos t,  y = 2 sen t', 's ta', 'start') + K.t(332, 16, `0 ≤ t ≤ ${piU(v.T)}`, 's tm', 'end');
  };

  // 2b · la cicloide de una rueda de radio 2 (misma escala en x y en y)
  const RC = 2, BC = { x0: -2.4, x1: 13.4, y0: -0.3, y1: 4.8 }, uC = 280 / (BC.x1 - BC.x0), PCi = INTK.plano(BC, { x: 30, y: 150 - (BC.y1 - BC.y0) * uC, w: 280, h: (BC.y1 - BC.y0) * uC });
  const cx = th => RC * (th - Math.sin(th)), cy = th => RC * (1 - Math.cos(th));
  const rueda = (v, K) => {
    const th = v.th, R = PCi.X(RC) - PCi.X(0);
    let h = K.l(PCi.X(BC.x0), PCi.Y(0), PCi.X(BC.x1), PCi.Y(0), 'lm gr') + K.l(PCi.X(4 * PI), PCi.Y(0) - 4, PCi.X(4 * PI), PCi.Y(0) + 4, 'lm') + K.t(PCi.X(4 * PI), PCi.Y(0) + 16, '4π', 's tm');
    h += K.f(v.alto, K.l(PCi.X(0), PCi.Y(2 * RC), PCi.X(BC.x1), PCi.Y(2 * RC), 'lf d') + K.t(PCi.X(BC.x1), PCi.Y(2 * RC) - 6, 'altura 2r = 4', 's tf', 'end'));
    h += K.arc(PCi.X(RC * th), PCi.Y(RC), R, 0, 360, 'la gr') + K.l(PCi.X(RC * th), PCi.Y(RC), PCi.X(cx(th)), PCi.Y(cy(th)), 'lm') + traza(K, PCi, cx, cy, 0, th, 'lo gr');
    h += K.c(PCi.X(cx(th)), PCi.Y(cy(th)), 5, 'fk') + K.f(v.cen, K.c(PCi.X(RC * th), PCi.Y(RC), 3, 'fa') + K.t(PCi.X(RC * th), PCi.Y(2 * RC) - 8, `centro (${N(RC * th, 1)}, 2)`, 's ta'));
    return h + K.t(8, 16, `θ = ${N(th)}`, 's ta', 'start');
  };
  const ruedaK = (v, K) => rueda({ th: v.k * PI / 4, cen: 0, alto: 0 }, K) + K.l(PCi.X(BC.x0), PCi.Y(2), PCi.X(BC.x1), PCi.Y(2), 'lf d') + K.t(332, PCi.Y(2) - 6, 'altura 2', 's tf', 'end');

  // 3 · la tangente sigue la velocidad: x = t³ − 3t, y = t²
  const X3 = t => t ** 3 - 3 * t, Y3 = t => t * t, dX3 = t => 3 * t * t - 3, dY3 = t => 2 * t;
  const P3 = INTK.plano({ x0: -2.6, x1: 2.6, y0: -0.5, y1: 4.5 }, { x: 50, y: 26, w: 250, h: 150 });
  const pendiente = (v, K) => {
    const t = v.t, x = P3.X(X3(t)), y = P3.Y(Y3(t)), a = dX3(t), b = dY3(t), d = [a * P3.ux, -b * P3.uy], m = Math.hypot(...d);
    let h = INTK.ejes(K, P3, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + traza(K, P3, X3, Y3, -2, 2) + K.t(8, 16, 'x = t³ − 3t,  y = t²', 's ta', 'start');
    if (m > 1e-9) {
      const u = d.map(q => q / m);
      h += K.f(v.tan, K.l(x - u[0] * 70, y - u[1] * 70, x + u[0] * 70, y + u[1] * 70, 'lf gr'));
      h += K.f(v.vel, K.ar(x, y, x + u[0] * Math.min(60, 10 + m / 6), y + u[1] * Math.min(60, 10 + m / 6), 'lo gr') + K.t(332, 16, `x′ = ${N(a)},  y′ = ${N(b)}`, 's to', 'end'));
    }
    return h + K.c(x, y, 5.5, 'fk') + K.t(x + 10, y + 16, `t = ${N(t)}`, 's tm', 'start');
  };

  // 4 · el área con reloj: x = 3t, y = t² + 1, de t = 0 a T
  const X4 = t => 3 * t, Y4 = t => t * t + 1, P4 = INTK.plano({ x0: -0.5, x1: 7, y0: -0.5, y1: 5.5 }, { x: 40, y: 26, w: 270, h: 150 });
  const area = (v, K) => {
    const T = v.T, pts = []; for (let i = 0; i <= 40; i++) { const t = T * i / 40; pts.push([P4.X(X4(t)), P4.Y(Y4(t))]); }
    let h = (T > 1e-6 ? K.p([...pts, [P4.X(X4(T)), P4.Y(0)], [P4.X(0), P4.Y(0)]], 'fa') : '') + INTK.ejes(K, P4, { dx: 1, dy: 1, etx: 'x', ety: 'y' });
    if (v.franjas > 0.01) for (let t = 0; t < 2 - 1e-9; t += 0.25) h += K.f(v.franjas, K.r(P4.X(X4(t)), P4.Y(Y4(t)), P4.X(X4(t + 0.25)) - P4.X(X4(t)), P4.Y(0) - P4.Y(Y4(t)), 'fg', 0) + K.l(P4.X(X4(t)), P4.Y(Y4(t)), P4.X(X4(t)), P4.Y(0), 'lm'));
    h += traza(K, P4, X4, Y4, 0, 2) + K.t(8, 16, 'x = 3t,  y = t² + 1', 's ta', 'start');
    h += K.f(v.franjas, K.t(P4.X(4.5), P4.Y(1.2), 'ancho dx = x′ dt', 's tg'));
    h += K.f(1 - v.rev, flecha(K, P4, X4, Y4, 1.2, 'lo gr') + K.t(P4.X(0), P4.Y(1) - 10, 't = 0', 's tm', 'start') + K.t(P4.X(6), P4.Y(5) + 18, 't = 2', 's tm', 'end'));
    h += K.f(v.rev, flecha(K, P4, t => 6 - 3 * t, t => (2 - t) ** 2 + 1, 0.8, 'lf gr') + K.t(P4.X(3.2), P4.Y(4.4), 'al revés: x′ < 0', 's tf'));
    return h + K.t(332, 16, `A = ${N(T ** 3 + 3 * T)}`, 's to', 'end');
  };

  // Problema: el dron de reparto, x = 4t, y = 6t − t²
  const X5 = t => 4 * t, Y5 = t => 6 * t - t * t, P5 = INTK.plano({ x0: -1, x1: 26, y0: -0.5, y1: 10.5 }, { x: 40, y: 26, w: 270, h: 130 });
  const dron = (v, K) => INTK.ejes(K, P5, { dx: 4, dy: 2, etx: 'x', ety: 'y' }) + traza(K, P5, X5, Y5, 0, 6, 'lm d') + traza(K, P5, X5, Y5, 0, v.t)
    + K.r(P5.X(X5(v.t)) - 9, P5.Y(Y5(v.t)) - 4, 18, 8, 'fk', 2) + K.t(8, 16, 'x = 4t,  y = 6t − t²', 's ta', 'start') + K.t(332, 16, `altura ${N(Y5(v.t))} m`, 's tm', 'end');

  xpLec('int-21', [
    ['Un móvil con reloj',
      xpMira('dibujo', 'Una curva paramétrica es un punto que se mueve: el **reloj** $t$ dice dónde está.', { dib: movil, v: { t: -1.5, rastro: 0, marcas: 0, elim: 0 }, alto: 200 }, [
        ['Un reloj marca el tiempo t; en cada instante el punto tiene una posición (x(t), y(t)).', { t: -1, rastro: 1 }],
        ['Al correr el reloj, el punto deja un rastro: esa es la curva.', { t: 2 }, '$x = 2t - 1,\\quad y = t^2$'],
        ['Las marcas van cada medio segundo: donde se separan, el móvil va más rápido. La flecha dice el sentido.', { marcas: 1 }],
        ['Para ver la forma se borra el reloj: de x = 2t − 1 se despeja t.', { elim: 0.4 }, '$t = \\tfrac{x + 1}{2}$'],
        ['Al reemplazar queda una parábola: la ecuación da la forma, pero no el sentido ni la rapidez.', { elim: 1 }, '$y = \\tfrac{(x + 1)^2}{4}$'],
        ['Ojo: el reloj solo corrió de −1.5 a 2, así que el móvil recorrió solo ese trozo de la parábola.', { marcas: 0 }],
      ], 'Una curva paramétrica $(x(t), y(t))$ es un móvil con reloj: el rastro es la curva; el reloj da sentido y rapidez.'),
      xpHaz('dibujo', 'Con $x = 2t - 1$, $y = t^2$, arrastra el reloj **t** hasta el instante en que el móvil cruza el **eje y**.', {
        dib: movil, v: { t: 2, rastro: 1, marcas: 1, elim: 0 }, metas: { t: 0.5 }, alto: 230,
        manijas: [{ k: 't', min: -1.5, max: 2, paso: 0.5, et: 'el reloj: t' }],
        lee: v => `$t = ${v.t}$: $(x, y) = (${N(X1(v.t)).replace('−', '-')}, ${N(Y1(v.t))})$`,
        dice: v => (v.t === 0.5 ? 'Eso: x = 2(0.5) − 1 = 0, y el móvil está sobre el eje y.' : `Ahí x = ${N(X1(v.t))}; en el eje y, x vale 0.`) },
      'El eje $y$ es donde $x = 0$: $2t - 1 = 0$ da $t = \\tfrac{1}{2}$.')],
    ['La misma curva, otro reloj',
      xpMira('dibujo', 'Una misma curva se puede recorrer con **relojes distintos**.', { dib: reloj, v: { k: 1, fin: 0 }, alto: 210 }, [
        ['Con cos t y sen t, de 0 a 2π, el móvil da una vuelta en sentido antihorario.', { fin: 1 }],
        ['Con cos 2t y sen 2t es la misma circunferencia, pero da dos vueltas en el mismo tiempo.', { k: 2 }],
        ['Con cos(−t) y sen(−t), otra vez la misma curva y una vuelta, pero en sentido horario.', { k: -1 }],
        ['Si el reloj solo corre de 0 a π, con cos t y sen t recorre media circunferencia.', { k: 1, fin: 0.5 }],
        ['La curva es el conjunto de puntos; la parametrización dice cómo, cuándo y cuántas veces se recorre.', { fin: 1 }],
        ['En todas, la identidad del seno y el coseno borra el reloj: queda x² + y² = 1.', {}, '$\\cos^2 t + \\operatorname{sen}^2 t = 1$'],
      ], 'La curva es el conjunto de puntos; la parametrización es cómo se recorre: sentido, rapidez y cuántas veces.'),
      xpHaz('dibujo', 'Con $x = 2\\cos t$, $y = 2\\operatorname{sen} t$, arrastra el final del reloj **T** para que, desde $t = 0$, el móvil recorra justo **tres cuartos** de vuelta.', {
        dib: tresCuartos, v: { T: 2 }, metas: { T: 6 }, alto: 230,
        manijas: [{ k: 'T', min: 1, max: 8, paso: 1, et: 'final del reloj: T (cuartos de π)', rot: v => piU(v.T) }],
        lee: v => `El reloj corre de $0$ a $\\tfrac{${v.T}\\pi}{4}$: ${v.T / 8} de vuelta`,
        dice: v => (v.T === 6 ? 'Eso: 3π/2 es tres cuartos de 2π.' : `Con T = ${piU(v.T)} recorre ${v.T}/8 de la vuelta.`) },
      'Una vuelta es $2\\pi$; tres cuartos son $\\tfrac{3}{4} \\cdot 2\\pi = \\tfrac{3\\pi}{2}$.'),
      xpMira('dibujo', 'Una curva famosa con reloj: la **cicloide**, el camino de un punto de una rueda.', { dib: rueda, v: { th: 0, cen: 0, alto: 0 }, alto: 170 }, [
        ['Una rueda de radio r = 2 rueda sin resbalar. Marcamos el punto de su borde que toca el suelo.', { th: 0.3 }],
        ['Al girar un ángulo θ, la rueda avanza el arco de su borde, rθ: el centro va a (rθ, r).', { th: 1.5, cen: 1 }, '$\\text{centro} = (r\\theta,\\ r)$'],
        ['El punto queda a r del centro, girado θ hacia atrás. Su camino es la cicloide.', { th: 2.4, cen: 0 }, '$x = r(\\theta - \\operatorname{sen}\\theta),\\ y = r(1 - \\cos\\theta)$'],
        ['Con θ = π el punto va arriba de todo, a altura 2r = 4: el diámetro de la rueda.', { th: PI, alto: 1 }],
        ['Con θ = 2π vuelve al suelo: la rueda avanzó su perímetro, 2πr = 4π.', { th: 2 * PI }],
      ], 'Cicloide: $x = r(\\theta - \\operatorname{sen}\\theta)$, $y = r(1 - \\cos\\theta)$; un arco mide $2\\pi r$ de ancho y $2r$ de alto.'),
      xpHaz('dibujo', 'Con la misma rueda de radio 2, arrastra **θ** hasta el ángulo en que el punto del borde está a altura **2** por **segunda** vez.', {
        dib: ruedaK, v: { k: 2 }, metas: { k: 6 }, alto: 200,
        manijas: [{ k: 'k', min: 0, max: 8, paso: 1, et: 'θ (cuartos de π)', rot: v => piU(v.k) }],
        lee: v => `$y = 2(1 - \\cos\\theta) = ${N(cy(v.k * PI / 4)).replace('−', '-')}$`,
        dice: v => (v.k === 6 ? 'Eso: cos(3π/2) = 0 y y = 2, ya bajando.' : v.k === 2 ? 'Ahí está a altura 2, pero subiendo: es la primera vez.' : `Ahí la altura es ${N(cy(v.k * PI / 4))}.`) },
      '$2(1 - \\cos\\theta) = 2$ pide $\\cos\\theta = 0$: $\\theta = \\tfrac{\\pi}{2}$ (subiendo) y $\\theta = \\tfrac{3\\pi}{2}$ (bajando).')],
    ['La pendiente: y′ sobre x′',
      xpMira('dibujo', 'La tangente a una curva paramétrica sigue la **velocidad** del móvil.', { dib: pendiente, v: { t: -1.5, vel: 0, tan: 0 }, alto: 200 }, [
        ['En cada instante el móvil tiene una velocidad (x′(t), y′(t)): una flecha que apunta a lo largo de la curva.', { t: 1.5, vel: 1 }],
        ['La tangente sigue esa flecha. Su pendiente es lo que sube entre lo que avanza: y′ sobre x′.', { tan: 1 }, '$\\tfrac{dy}{dx} = \\tfrac{y\'(t)}{x\'(t)}$'],
        ['En t = 1.5: x′ = 3.75 y y′ = 3, así que la pendiente es 0.8.', {}, '$\\tfrac{3}{3.75} = 0.8$'],
        ['Si y′ = 0 y x′ ≠ 0, la flecha va de lado: tangente horizontal, aquí en (0, 0).', { t: 0 }],
        ['Si x′ = 0 y y′ ≠ 0, la flecha sube derecho: tangente vertical, aquí en (−2, 1).', { t: 1 }],
        ['Ojo con el orden: es y′ sobre x′. Al revés se obtiene la pendiente de otra recta.', {}],
      ], '$\\tfrac{dy}{dx} = \\tfrac{y\'(t)}{x\'(t)}$: horizontal si $y\' = 0$ (y $x\' \\neq 0$); vertical si $x\' = 0$ (y $y\' \\neq 0$).'),
      xpHaz('dibujo', 'Con $x = t^3 - 3t$, $y = t^2$, mueve **t** hasta el **otro** punto donde la tangente es **vertical**.', {
        dib: pendiente, v: { t: 1, vel: 1, tan: 1 }, metas: { t: -1 }, alto: 230,
        manijas: [{ k: 't', min: -2, max: 2, paso: 0.5, et: 'el reloj: t' }],
        lee: v => `$x'(${v.t}) = ${N(dX3(v.t)).replace('−', '-')}$, $y'(${v.t}) = ${N(dY3(v.t)).replace('−', '-')}$`,
        dice: v => (v.t === -1 ? 'Eso: x′(−1) = 0 y y′(−1) = −2. Tangente vertical en (2, 1).' : v.t === 1 ? 'Ese es el que ya viste; busca otro t con x′ = 0.' : v.t === 0 ? 'Ahí y′ = 0: la tangente es horizontal.' : 'Ahí x′ no es 0: la tangente no es vertical.') },
      '$x\'(t) = 3t^2 - 3 = 0$ da $t = \\pm 1$; en $t = -1$, $y\' = -2 \\neq 0$: tangente vertical en $(2, 1)$.')],
    ['El área con reloj',
      xpMira('dibujo', 'El área bajo una curva paramétrica se suma con **franjas** que el reloj va dejando.', { dib: area, v: { T: 2, franjas: 0, rev: 0 }, alto: 200 }, [
        ['El área bajo una curva es ∫ y dx: muchas franjas de alto y y de ancho dx.', { franjas: 1 }],
        ['Con reloj, en un tic dt la x avanza dx = x′(t) dt. Cada franja mide y(t) · x′(t) dt.', {}, '$dA = y(t)\\,x\'(t)\\,dt$'],
        ['Los límites son los del reloj: los valores de t al principio y al final, no los de x.', {}, '$A = \\int_0^2 y(t)\\,x\'(t)\\,dt$'],
        ['Aquí x = 3t, así que x′ = 3, y el área sale 14.', { franjas: 0 }, '$\\int_0^2 3(t^2 + 1)\\,dt = 14$'],
        ['Si el móvil fuera de derecha a izquierda, x′ < 0 y la integral saldría negativa.', { rev: 1 }],
        ['Entonces se integra desde el t del extremo izquierdo hasta el del derecho, aunque el de abajo sea mayor.', {}, '$A = \\int_{t_{izq}}^{t_{der}} y\\,x\'\\,dt$'],
      ], 'El área es $\\int y(t)\\,x\'(t)\\,dt$, con los límites del reloj, del extremo izquierdo al derecho.'),
      xpHaz('dibujo', 'Con $x = 3t$, $y = t^2 + 1$, arrastra el final del reloj **T** para que el área bajo la curva, desde $t = 0$, sea **4**.', {
        dib: area, v: { T: 2, franjas: 0, rev: 0 }, metas: { T: 1 }, alto: 230,
        manijas: [{ k: 'T', min: 0.5, max: 2, paso: 0.5, et: 'final del reloj: T' }],
        lee: v => `$\\int_0^{${v.T}} 3(t^2 + 1)\\,dt = ${N(v.T ** 3 + 3 * v.T)}$`,
        dice: v => (v.T === 1 ? 'Eso: 1 + 3 = 4.' : `El área llega a ${N(v.T ** 3 + 3 * v.T)}; la meta es 4.`) },
      '$\\int_0^T 3(t^2 + 1)\\,dt = T^3 + 3T$, que vale 4 en $T = 1$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un dron de reparto vuela con $x = 4t$, $y = 6t - t^2$ (metros y segundos). Arrastra **t** al instante en que vuela **horizontal**, en lo más alto.', {
        dib: dron, v: { t: 0.5 }, metas: { t: 3 }, alto: 220,
        manijas: [{ k: 't', min: 0, max: 6, paso: 0.5, et: 'el reloj: t (s)' }],
        lee: v => `$y'(${v.t}) = 6 - 2(${v.t}) = ${N(6 - 2 * v.t).replace('−', '-')}$`,
        dice: v => (v.t === 3 ? 'Eso: y′ = 0 y x′ = 4: vuela horizontal a 9 m.' : v.t < 3 ? 'Todavía sube: y′ = 6 − 2t es positiva.' : 'Ya baja: y′ = 6 − 2t es negativa.') },
      'Horizontal es $y\'(t) = 0$ con $x\'(t) \\neq 0$: $6 - 2t = 0$ da $t = 3$, con $x\' = 4$. Ahí está en $(12, 9)$.')],
  ], 'Una curva paramétrica es un móvil con reloj: su pendiente es $y\'$ sobre $x\'$ y su área, $\\int y\\,x\'\\,dt$ con los límites del reloj.');
}
;
//#archivo js/explora-int-22.js
// Cálculo Integral · explicación de int-22 «Longitud de arco y superficie» (spec 2026-12-07-curso-calculo-integral). Intuición
// primero: un polígono inscrito mide la curva cada vez mejor; cada tramo es la hipotenusa del triangulito ds; en paramétricas la
// raíz es la rapidez; al girar, cada ds barre una banda 2π·y·ds. Los ejemplos no son los de los ejercicios.
{
  const N = (v, d = 2) => INTK.num(v, d);
  const tx = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d);

  // 1 · polígonos inscritos en y = 3x − 0.75x²
  const f1 = x => 3 * x - 0.75 * x * x, A1 = INTK.plano({ x0: 0, x1: 4, y0: 0, y1: 3.4 }, { x: 34, y: 30, w: 280, h: 170 });
  const poli = (f, a, b, n) => { let s = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) s += Math.hypot(h, f(a + (i + 1) * h) - f(a + i * h)); return s; };
  const pol1 = (v, K) => {
    const n = Math.max(1, Math.round(v.n)), h = 4 / n, q = [];
    for (let i = 0; i <= n; i++) q.push([A1.X(i * h), A1.Y(f1(i * h))]);
    let s = INTK.ejes(K, A1, { dx: 1, dy: 1 }) + INTK.curva(K, A1, f1, 'la gr') + K.pl(q, 'lf gr') + q.map(p => K.c(p[0], p[1], 3, 'fk')).join('')
      + K.t(8, 16, `${n} tramo${n > 1 ? 's' : ''}: polígono = ${N(poli(f1, 0, 4, n), 2)}`, 's tf', 'start');
    s += K.f(v.tri, K.p([[A1.X(0), A1.Y(0)], [A1.X(2), A1.Y(0)], [A1.X(2), A1.Y(3)]], 'fn') + K.t(A1.X(1), A1.Y(0) - 6, 'Δx = 2', 's tm') + K.t(A1.X(2) + 6, A1.Y(1.5), 'Δy = 3', 's tm', 'start'));
    return s + K.f(v.lim, K.t(332, 16, 'curva: L ≈ 7.54', 's to', 'end'));
  };
  const A1h = INTK.plano({ x0: -0.5, x1: 6.5, y0: -0.4, y1: 6.4 }, { x: 40, y: 14, w: 196, h: 190 });
  const tramo = (v, K) => INTK.ejes(K, A1h, { dx: 1, dy: 1, rejilla: true }) + K.p([[A1h.X(0), A1h.Y(0)], [A1h.X(3), A1h.Y(0)], [A1h.X(3), A1h.Y(v.dy)]], 'fn')
    + K.l(A1h.X(0), A1h.Y(0), A1h.X(3), A1h.Y(v.dy), 'la gr') + K.t(244, 40, 'Δx = 3', 's tm', 'start') + K.t(244, 62, `Δy = ${v.dy}`, 's ta', 'start') + K.t(244, 94, 'meta: mide 5', 's ta', 'start');

  // 2 · el triangulito en y = x·√x
  const f2 = x => x ** 1.5, d2 = x => 1.5 * Math.sqrt(x), A2 = INTK.plano({ x0: 0, x1: 1.5, y0: 0, y1: 1.9 }, { x: 34, y: 28, w: 230, h: 180 });
  const tri2 = (v, K) => {
    const x0 = 0.55, dx = v.dx, y0 = f2(x0), dy = d2(x0) * dx;
    let s = INTK.ejes(K, A2, { dx: 0.5, dy: 0.5 }) + INTK.curva(K, A2, f2, 'la gr', 0, 4 / 3)
      + K.p([[A2.X(x0), A2.Y(y0)], [A2.X(x0 + dx), A2.Y(y0)], [A2.X(x0 + dx), A2.Y(y0 + dy)]], 'fn')
      + K.l(A2.X(x0), A2.Y(y0), A2.X(x0 + dx), A2.Y(y0 + dy), 'lo gr') + K.t(A2.X(x0 + dx / 2), A2.Y(y0) + 14, 'dx', 's tm')
      + K.t(A2.X(x0 + dx / 2) - 8, A2.Y(y0 + dy / 2), 'ds', 's to', 'end');
    s += K.f(v.dy, K.t(A2.X(x0 + dx) + 6, A2.Y(y0 + dy / 2) + 4, 'dy = y′·dx', 's tm', 'start'));
    return s + K.f(v.todo, INTK.curva(K, A2, f2, 'lo gr', 0, 4 / 3) + K.t(332, 16, 'L = 56/27 ≈ 2.07', 's to', 'end'));
  };
  const f2h = x => x * x / 2, A2h = INTK.plano({ x0: 0, x1: 3.2, y0: 0, y1: 5.2 }, { x: 34, y: 20, w: 230, h: 180 });
  const tri2h = (v, K) => {
    const dx = 0.4, y0 = f2h(v.x), dy = v.x * dx;
    return INTK.ejes(K, A2h, { dx: 1, dy: 1 }) + INTK.curva(K, A2h, f2h, 'la gr') + K.p([[A2h.X(v.x), A2h.Y(y0)], [A2h.X(v.x + dx), A2h.Y(y0)], [A2h.X(v.x + dx), A2h.Y(y0 + dy)]], 'fn')
      + K.l(A2h.X(v.x), A2h.Y(y0), A2h.X(v.x + dx), A2h.Y(y0 + dy), 'lo gr') + K.t(8, 16, 'y = x²/2,  y′ = x', 's ta', 'start');
  };

  // 3 · curvas con reloj: el círculo de radio 2
  const C3 = { cx: 110, cy: 118, s: 40 };
  const reloj = (v, K) => {
    const t = v.t, R = 2, X = a => C3.cx + C3.s * R * Math.cos(a), Y = a => C3.cy - C3.s * R * Math.sin(a), q = [];
    for (let i = 0; i <= 80; i++) q.push([X(t * i / 80), Y(t * i / 80)]);
    let s = K.l(20, C3.cy, 200, C3.cy, 'lm') + K.l(C3.cx, 20, C3.cx, 216, 'lm') + K.arc(C3.cx, C3.cy, C3.s * R, 0, 360, 'lm d')
      + (t > 0 ? K.pl(q, 'lo gr') : '') + K.c(X(t), Y(t), 6, 'fk');
    s += K.f(v.vel, K.ar(X(t), Y(t), X(t) - 0.7 * C3.s * Math.sin(t), Y(t) - 0.7 * C3.s * Math.cos(t), 'lf gr') + K.t(332, 40, 'flecha: velocidad (x′, y′)', 's tf', 'end'));
    return s + K.t(332, 16, `t = ${N(t)}`, 's ta', 'end') + K.t(332, 70, `recorrido = 2t = ${N(2 * t)}`, 's to', 'end');
  };
  const reloj3 = (v, K) => {
    const t = v.k * Math.PI / 4, R = 3, s0 = 28, X = a => 110 + s0 * R * Math.cos(a), Y = a => 106 - s0 * R * Math.sin(a), q = [];
    for (let i = 0; i <= 80; i++) q.push([X(t * i / 80), Y(t * i / 80)]);
    return K.l(14, 106, 206, 106, 'lm') + K.l(110, 14, 110, 198, 'lm') + K.arc(110, 106, s0 * R, 0, 360, 'lm d') + (t > 0 ? K.pl(q, 'lo gr') : '') + K.c(X(t), Y(t), 6, 'fk')
      + K.t(332, 30, 'x = 3 cos t, y = 3 sen t', 's ta', 'end') + K.t(332, 54, `T = ${v.k}·π/4`, 's tm', 'end');
  };

  // 4 · girar la curva: y = √x alrededor del eje x
  const f4 = x => Math.sqrt(x), A4 = INTK.plano({ x0: -0.2, x1: 2.3, y0: -1.7, y1: 1.7 }, { x: 34, y: 20, w: 200, h: 196 });
  const elipse = (K, P, x, r, cls) => { const q = []; for (let i = 0; i <= 36; i++) { const a = 2 * Math.PI * i / 36; q.push([P.X(x) + r * P.ux * 0.25 * Math.cos(a), P.Y(r * Math.sin(a))]); } return K.pl(q, cls); };
  const gira = (v, K) => {
    let s = K.l(A4.X(-0.2), A4.Y(0), A4.X(2.3), A4.Y(0), 'lm d') + INTK.curva(K, A4, f4, 'la gr', 0, 2);
    s += K.f(v.giro, INTK.curva(K, A4, x => -f4(x), 'lm', 0, 2) + [0.5, 1, 1.5, 2].map(x => elipse(K, A4, x, f4(x), 'lm')).join(''));
    s += K.f(v.banda, K.p([[A4.X(1), A4.Y(1)], [A4.X(1.4), A4.Y(f4(1.4))], [A4.X(1.4), A4.Y(-f4(1.4))], [A4.X(1), A4.Y(-1)]], 'fa')
      + elipse(K, A4, 1, 1, 'lo') + elipse(K, A4, 1.4, f4(1.4), 'lo') + K.t(248, 60, 'banda 2πy·ds', 's to', 'start'));
    s += K.f(v.dx, K.l(A4.X(1), A4.Y(1), A4.X(1.4), A4.Y(f4(1.4)), 'lf gr') + K.t(248, 84, 'ds > dx', 's tf', 'start'));
    return s + K.f(v.res, K.t(248, 120, 'S = 13π/3', 's to', 'start'));
  };
  const A4h = INTK.plano({ x0: -0.3, x1: 5.5, y0: -2.6, y1: 2.6 }, { x: 34, y: 20, w: 240, h: 160 });
  const cilindro = (v, K) => K.l(A4h.X(-0.3), A4h.Y(0), A4h.X(5.5), A4h.Y(0), 'lm d') + K.r(A4h.X(0), A4h.Y(2), A4h.X(v.b) - A4h.X(0), A4h.Y(-2) - A4h.Y(2), 'fn', 0)
    + K.l(A4h.X(0), A4h.Y(2), A4h.X(v.b), A4h.Y(2), 'la gr') + K.l(A4h.X(0), A4h.Y(-2), A4h.X(v.b), A4h.Y(-2), 'lm')
    + elipse(K, A4h, 0, 2, 'lm') + elipse(K, A4h, v.b, 2, 'lm') + K.t(8, 14, 'y = 2 gira en torno al eje x', 's ta', 'start');

  // Problema: el tobogán y = ⅓(x² + 2)^{3/2}
  const f5 = x => (x * x + 2) ** 1.5 / 3, A5 = INTK.plano({ x0: 0, x1: 3.8, y0: 0, y1: 19 }, { x: 34, y: 26, w: 280, h: 170 });
  const tobogan = (v, K) => INTK.ejes(K, A5, { dx: 1, dy: 5 }) + INTK.curva(K, A5, f5, 'lm', 0, 3.6) + INTK.curva(K, A5, f5, 'la gr', 0, v.b)
    + K.l(A5.X(v.b), A5.Y(0), A5.X(v.b), A5.Y(f5(v.b)), 'lm d') + K.c(A5.X(v.b), A5.Y(f5(v.b)), 4, 'fk') + K.t(8, 16, 'meta: tubo de 12 m', 's ta', 'start');

  xpLec('int-22', [
    ['Medir con reglas rectas',
      xpMira('dibujo', 'Una curva no se mide con regla, pero un **polígono** sí.', { dib: pol1, v: { n: 1, tri: 0, lim: 0 }, alto: 230 }, [
        ['Esta curva no se puede medir con una regla. El truco: unir dos de sus puntos con un tramo recto.', { n: 1 }, '$P_1 = 4$'],
        ['Con dos tramos se parece más. Cada tramo es la hipotenusa de un triángulo.', { n: 2, tri: 1 }, '$2\\sqrt{2^2 + 3^2} \\approx 7.21$'],
        ['Con cuatro tramos el polígono crece y se pega más a la curva.', { n: 4, tri: 0 }, '$P_4 \\approx 7.42$'],
        ['Con ocho casi no se ve la diferencia. El polígono siempre queda un poco más corto.', { n: 8 }, '$P_8 \\approx 7.51$'],
        ['La longitud L es el límite: la suma de √(Δx² + Δy²) con tramos cada vez más cortos.', { n: 16, lim: 1 }, '$L = \\lim_{n \\to \\infty} \\sum \\sqrt{\\Delta x^2 + \\Delta y^2}$'],
      ], 'La longitud de una curva es el límite de los polígonos inscritos: cada tramo mide $\\sqrt{\\Delta x^2 + \\Delta y^2}$.'),
      xpHaz('dibujo', 'Un tramo recto avanza $\\Delta x = 3$. Arrastra su punta para que el tramo mida **5**.', {
        dib: tramo, v: { dy: 1 }, metas: { dy: 4 }, alto: 220,
        manijas: [{ k: 'dy', min: 0, max: 6, paso: 1, en: v => [A1h.X(3), A1h.Y(v.dy)], de: (x, y) => A1h.y(y) }],
        lee: v => `$\\sqrt{3^2 + ${v.dy}^2} = ${tx(Math.hypot(3, v.dy))}$`,
        dice: v => (v.dy === 4 ? 'Eso: √(9 + 16) = 5.' : `Ese tramo mide ${N(Math.hypot(3, v.dy))}.`) },
        'Cada tramo es una hipotenusa: $\\sqrt{3^2 + 4^2} = 5$.')],
    ['El triangulito ds',
      xpMira('dibujo', 'De cerca, un pedacito de curva es casi recto: el **triangulito**.', { dib: tri2, v: { dx: 0.5, dy: 0, todo: 0 }, alto: 230 }, [
        ['Toma un pedacito de curva que avanza dx. Es casi recto: lo llamamos ds.', { dx: 0.5 }],
        ['Lo que sube es dy. Para un dx pequeño, dy ≈ y′·dx: la pendiente por lo que avanza.', { dy: 1 }, '$dy = y\'\\,dx$'],
        ['Pitágoras: ds = √(dx² + dy²). Al sacar dx de la raíz queda un 1 más (y′)².', { dx: 0.25 }, '$ds = \\sqrt{1 + (y\')^2}\\,dx$'],
        ['Aquí y = x√x, y′ = 1.5√x y (y′)² = 2.25x. Sin el 1 solo medirías lo que sube.', { dx: 0.15 }, '$1 + (y\')^2 = 1 + \\tfrac94 x$'],
        ['Se suman todos los ds de 0 a 4/3: la curva mide 56/27, un poco más de 2.', { todo: 1 }, '$L = \\int_0^{4/3} \\sqrt{1 + \\tfrac94 x}\\,dx = \\tfrac{56}{27}$'],
      ], 'La longitud es $L = \\int_a^b \\sqrt{1 + (y\')^2}\\,dx$: el 1 viene de $dx$ y la raíz de Pitágoras.'),
      xpHaz('dibujo', 'En $y = \\tfrac{x^2}{2}$ la derivada es $y\' = x$. Arrastra **x** hasta el punto donde cada pedacito cumple $ds = \\sqrt5\\,dx$.', {
        dib: tri2h, v: { x: 0.5 }, metas: { x: 2 }, alto: 226,
        manijas: [{ k: 'x', min: 0, max: 2.5, paso: 0.5, rot: () => 'x', en: v => [A2h.X(v.x), A2h.Y(0)], de: x => A2h.x(x) }],
        lee: v => `$\\sqrt{1 + (y')^2} = \\sqrt{1 + ${v.x}^2} = ${tx(Math.sqrt(1 + v.x * v.x))}$`,
        dice: v => (v.x === 2 ? 'Eso: 1 + 2² = 5.' : `Ahí 1 + (y′)² = ${N(1 + v.x * v.x)}.`) },
        'Se necesita $1 + x^2 = 5$, o sea $x = 2$: ahí la curva sube 2 por cada 1 que avanza.')],
    ['Curvas con reloj',
      xpMira('dibujo', 'Si la curva la recorre un punto con reloj, la raíz es su **rapidez**.', { dib: reloj, v: { t: 0, vel: 0 }, alto: 230 }, [
        ['Un punto se mueve con reloj: x = 2 cos t, y = 2 sen t. Recorre un círculo de radio 2.', { t: 0.8 }],
        ['En un instante dt avanza x′dt de lado y y′dt hacia arriba: otra vez un triangulito.', { vel: 1 }, '$ds = \\sqrt{x\'^2 + y\'^2}\\,dt$'],
        ['La raíz es la rapidez. Aquí x′ = −2 sen t y y′ = 2 cos t: la rapidez siempre es 2.', { t: 2 }, '$\\sqrt{4\\operatorname{sen}^2 t + 4\\cos^2 t} = 2$'],
        ['Lo recorrido es la rapidez acumulada. De 0 a π, media vuelta: 2π.', { t: Math.PI }, '$L = \\int_0^{\\pi} 2\\,dt = 2\\pi$'],
        ['Ojo: es lo que se recorre. Si el punto repasa el mismo arco, ese arco cuenta otra vez.', { t: 7.5 }, '$\\int_0^{7.5} 2\\,dt = 15$'],
      ], 'En paramétricas, $L = \\int \\sqrt{x\'^2 + y\'^2}\\,dt$: la rapidez acumulada.'),
      xpHaz('dibujo', 'Un punto sigue $x = 3\\cos t$, $y = 3\\operatorname{sen} t$. Mueve **T** hasta que haya recorrido $3\\pi$.', {
        dib: reloj3, v: { k: 1 }, metas: { k: 4 }, alto: 250,
        manijas: [{ k: 'k', min: 0, max: 8, paso: 1, et: 'tiempo T, en cuartos de π' }],
        lee: v => `$L = \\int_0^{T} 3\\,dt = 3T = ${tx(3 * v.k / 4)}\\pi$`,
        dice: v => (v.k === 4 ? 'Eso: rapidez 3 durante π, media vuelta.' : `Con ese T recorre ${N(3 * v.k / 4)}π.`) },
        'La rapidez es $\\sqrt{9\\operatorname{sen}^2 t + 9\\cos^2 t} = 3$, así que $3T = 3\\pi$ y $T = \\pi$.')],
    ['Girar la curva',
      xpMira('dibujo', 'Al girar una curva alrededor del eje x se forma una **superficie**.', { dib: gira, v: { giro: 0, banda: 0, dx: 0, res: 0 }, alto: 236 }, [
        ['La curva y = √x, de 0 a 2, gira alrededor del eje x y barre una superficie, como una lámpara.', { giro: 1 }],
        ['Un pedacito ds, a altura y, barre una banda: una cinta de largo 2πy y ancho ds.', { banda: 1 }, '$dS = 2\\pi y\\,ds$'],
        ['Por eso va ds y no dx: la banda está inclinada y es más ancha que dx.', { dx: 1 }],
        ['Se suman todas las bandas de a hasta b.', {}, '$S = \\int_a^b 2\\pi y\\sqrt{1 + (y\')^2}\\,dx$'],
        ['Aquí y·√(1 + (y′)²) = √(x + 1/4), y la superficie da 13π/3.', { res: 1 }, '$S = 2\\pi\\int_0^2 \\sqrt{x + \\tfrac14}\\,dx = \\tfrac{13\\pi}{3}$'],
      ], 'El área de una superficie de revolución es $S = \\int_a^b 2\\pi y\\,ds$, con $ds = \\sqrt{1 + (y\')^2}\\,dx$.'),
      xpHaz('dibujo', 'La recta $y = 2$, de $x = 0$ a $x = b$, gira y forma un cilindro. Arrastra **b** hasta que su área lateral sea $12\\pi$.', {
        dib: cilindro, v: { b: 1 }, metas: { b: 3 }, alto: 206,
        manijas: [{ k: 'b', min: 0.5, max: 5, paso: 0.5, rot: () => 'b', en: v => [A4h.X(v.b), A4h.Y(0)], de: x => A4h.x(x) }],
        lee: v => `$S = 2\\pi \\cdot 2 \\cdot ${v.b} = ${tx(4 * v.b)}\\pi$`,
        dice: v => (v.b === 3 ? 'Eso: cada banda mide 2π·2·dx y son 3 de ancho.' : `Con b = ${N(v.b)} el área es ${N(4 * v.b)}π.`) },
        'Aquí $y\' = 0$ y $ds = dx$: $S = \\int_0^b 2\\pi \\cdot 2\\,dx = 4\\pi b = 12\\pi$ da $b = 3$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un tobogán tiene el perfil $y = \\tfrac13(x^2 + 2)^{3/2}$ (metros). Arrastra **b** hasta donde alcanza un tubo de **12 m** medido desde $x = 0$.', {
        dib: tobogan, v: { b: 1 }, metas: { b: 3 }, alto: 226,
        manijas: [{ k: 'b', min: 0.5, max: 3.5, paso: 0.5, rot: () => 'b', en: v => [A5.X(v.b), A5.Y(0)], de: x => A5.x(x) }],
        lee: v => `$L = \\tfrac{b^3}{3} + b = ${tx(v.b ** 3 / 3 + v.b)}$`,
        dice: v => (v.b === 3 ? 'Eso: 9 + 3 = 12 m.' : v.b ** 3 / 3 + v.b < 12 ? 'Al tubo todavía le sobra: sigue.' : 'El tubo no alcanza hasta ahí.') },
        'Con $y\' = x\\sqrt{x^2 + 2}$, $1 + (y\')^2 = (x^2 + 1)^2$: la raíz es exacta y $L = \\tfrac{b^3}{3} + b = 12$ da $b = 3$.')],
  ], 'La longitud suma triangulitos: $L = \\int \\sqrt{1 + (y\')^2}\\,dx$ o $\\int \\sqrt{x\'^2 + y\'^2}\\,dt$; al girar, $S = \\int 2\\pi y\\,ds$.');
}
;
//#archivo js/explora-int-23.js
// Cálculo Integral · explicación de int-23 «Coordenadas polares» (spec 2026-12-07-curso-calculo-integral). Intuición primero: un
// punto es un giro y una distancia; el ángulo se decide con los signos de x y de y; un punto tiene muchos nombres (r negativo
// camina hacia atrás); r = f(θ) dibuja circunferencias, cardioides y rosas; las simetrías salen de un cambio de variable y la
// tangente de dy/dθ. Los ejemplos no son los de los ejercicios.
{
  const RAD = Math.PI / 180;
  const at = (cx, cy, r, g) => [cx + r * Math.cos(g * RAD), cy - r * Math.sin(g * RAD)];
  const giro = (cx, cy, x, y) => { let a = Math.atan2(cy - y, x - cx) / RAD; if (a < -15) a += 360; return a; };
  const nm = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  const tx = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d);
  const curva = (K, cx, cy, u, rf, a, b, cls = 'la gr', n = 200) => {
    if (!(b - a > 0.5)) return '';
    const out = []; let cur = [];
    for (let i = 0; i <= n; i++) { const g = a + (b - a) * i / n, r = rf(g); if (Number.isFinite(r)) cur.push(at(cx, cy, r * u, g)); else { if (cur.length > 1) out.push(cur); cur = []; } }
    if (cur.length > 1) out.push(cur);
    return out.map(q => K.pl(q, cls)).join('');
  };
  const rejilla = (K, cx, cy, u, R) => {
    let h = '';
    for (let k = 1; k <= R; k++) h += K.arc(cx, cy, k * u, 0, 360, 'ls') + K.t(cx + k * u, cy + 13, String(k), 's tm');
    for (let g = 0; g < 360; g += 30) { const [x, y] = at(cx, cy, R * u, g); h += K.l(cx, cy, x, y, 'ls'); }
    return h + K.l(cx - R * u - 8, cy, cx + R * u + 8, cy, 'lm') + K.l(cx, cy - R * u - 8, cx, cy + R * u + 8, 'lm');
  };

  // 1 · un giro y una distancia
  const O1 = { cx: 150, cy: 124, u: 26 };
  const punto = (v, K) => {
    const { cx, cy, u } = O1, r = v.r, g = v.g, [qx, qy] = at(cx, cy, r * u, g), X = r * Math.cos(g * RAD), Y = r * Math.sin(g * RAD);
    let h = rejilla(K, cx, cy, u, 4) + K.sec(cx, cy, 20, 0, g, 'fa') + K.l(cx, cy, qx, qy, 'la gr') + K.c(qx, qy, 5, 'fk');
    const [tx1, ty1] = at(cx, cy, 30, g / 2);
    if (g > 8) h += K.t(tx1 + 4, ty1 + 4, 'θ', 's ta', 'start');
    h += K.f(v.cart, K.l(qx, qy, qx, cy, 'lg d') + K.l(cx, cy, qx, cy, 'lg gr') + K.t((cx + qx) / 2, cy + (Y < 0 ? -6 : 16), 'x', 's tg')
      + K.t(qx + (X < 0 ? -6 : 6), (qy + cy) / 2 + 4, 'y', 's tg', X < 0 ? 'end' : 'start') + K.t(332, 16, `(x, y) = (${nm(X)}, ${nm(Y)})`, 's tg', 'end'));
    const [mx, my] = at(cx, cy, 100, -45);
    h += K.f(v.mal, K.l(cx, cy, mx, my, 'lf d') + K.t(mx + 4, my + 4, 'arctan: −45°', 's tf', 'start'));
    return h + K.t(8, 16, `(r, θ) = (${nm(r)}, ${Math.round(g)}°)`, 's ta', 'start');
  };

  // 2 · un punto, muchos nombres
  const O2 = { cx: 170, cy: 120, u: 24 };
  const nombres = (v, K) => {
    const { cx, cy, u } = O2, [ex, ey] = at(cx, cy, 86, v.g), [bx, by] = at(cx, cy, 86, v.g + 180), [qx, qy] = at(cx, cy, v.r * u, v.g), [px, py] = at(cx, cy, 2 * u, 60);
    let h = rejilla(K, cx, cy, u, 3) + K.l(cx, cy, ex, ey, 'la') + K.l(cx, cy, bx, by, 'lm d');
    h += K.f(v.marca, K.c(px, py, 7, 'fa') + K.t(px + 10, py - 8, 'P', 's ta', 'start'));
    if (Math.abs(v.r) > 0.05) h += K.l(cx, cy, qx, qy, v.r > 0 ? 'la gr' : 'lf gr');
    return h + K.c(qx, qy, 5, 'fk') + K.t(8, 16, `(r, θ) = (${nm(v.r)}, ${Math.round(v.g)}°)`, 's ta', 'start');
  };

  // 3 · curvas polares
  const O3 = { cx: 170, cy: 120, u: 24 };
  const CURVAS = [
    ['r = 2', g => 2, 'T0'],
    ['θ = 60°', null, null],
    ['r = 4 cos θ', g => 4 * Math.cos(g * RAD), 'T2'],
    ['r = 2 − 2 sen θ', g => 2 - 2 * Math.sin(g * RAD), 'T3'],
    ['r = 3 sen 2θ', g => 3 * Math.sin(2 * g * RAD), 'T4'],
    ['r = 3 sen 3θ', g => 3 * Math.sin(3 * g * RAD), 'T5'],
  ];
  const curvas = (v, K) => {
    const { cx, cy, u } = O3, k = Math.max(0, Math.min(5, Math.round(v.k))), [et, rf, T] = CURVAS[k];
    let h = K.l(cx - 108, cy, cx + 108, cy, 'lm') + K.l(cx, cy - 108, cx, cy + 108, 'lm') + K.arc(cx, cy, 2 * u, 0, 360, 'ls') + K.arc(cx, cy, 4 * u, 0, 360, 'ls');
    if (rf) {
      const t = v[T], [qx, qy] = at(cx, cy, rf(t) * u, t);
      h += curva(K, cx, cy, u, rf, 0, t) + (t > 0.5 ? K.c(qx, qy, 4, 'fk') : '') + K.t(332, 16, `θ de 0° a ${Math.round(t)}°`, 's tm', 'end');
    } else {
      const [a, b] = at(cx, cy, 104, 60), [c, d] = at(cx, cy, 104, 240);
      h += K.l(c, d, a, b, 'la gr') + K.sec(cx, cy, 18, 0, 60, 'fa');
    }
    return h + K.t(8, 16, et, 's ta', 'start');
  };
  const O3h = { cx: 170, cy: 116, u: 44 };
  const rosa = (v, K) => {
    const { cx, cy, u } = O3h;
    return K.l(cx - 96, cy, cx + 96, cy, 'lm') + K.l(cx, cy - 96, cx, cy + 96, 'lm') + curva(K, cx, cy, u, g => 2 * Math.cos(v.n * g * RAD), 0, 360, 'la gr', 480)
      + K.t(8, 16, `r = 2 cos(${v.n}θ)`, 's ta', 'start');
  };

  // 4 · simetrías y tangentes
  const O4 = { cx: 170, cy: 124, u: 26 };
  const SIM = [g => 2 + Math.cos(g * RAD), g => 2 + Math.sin(g * RAD), g => { const c = Math.cos(2 * g * RAD); return c >= -1e-12 ? 2 * Math.sqrt(Math.max(0, c)) : NaN; }];
  const simetria = (v, K) => {
    const { cx, cy, u } = O4, k = Math.max(0, Math.min(3, Math.round(v.k)));
    let h = K.l(cx - 100, cy, cx + 100, cy, 'lm') + K.l(cx, cy - 100, cx, cy + 100, 'lm');
    if (k < 3) {
      h += curva(K, cx, cy, u, SIM[k], 0, 360, 'la gr', 300);
      if (k === 0) h += K.f(v.esp, K.l(cx - 104, cy, cx + 104, cy, 'lo gr d') + K.t(332, 16, 'espejo: eje x', 's to', 'end'));
      if (k === 1) h += K.f(v.esp, K.l(cx, cy - 100, cx, cy + 100, 'lo gr d') + K.t(332, 16, 'espejo: eje y', 's to', 'end'));
      if (k === 2) { const [a, b] = at(cx, cy, SIM[2](20) * u, 20), [c, d] = at(cx, cy, SIM[2](20) * u, 200); h += K.l(a, b, c, d, 'lo d') + K.c(a, b, 4, 'fk') + K.c(c, d, 4, 'fk') + K.c(cx, cy, 3, 'fo') + K.t(332, 16, 'media vuelta: el polo', 's to', 'end'); }
      return h + K.t(8, 16, ['r = 2 + cos θ', 'r = 2 + sen θ', 'r² = 4 cos 2θ'][k], 's ta', 'start');
    }
    const g = v.g, r = 3 * Math.sin(g * RAD), [qx, qy] = at(cx, cy, r * u, g), dx = 3 * Math.cos(2 * g * RAD), dy = 3 * Math.sin(2 * g * RAD), L = Math.hypot(dx, dy) || 1;
    h += curva(K, cx, cy, u, t => 3 * Math.sin(t * RAD), 0, 180, 'la gr') + K.l(qx - 60 * dx / L, qy + 60 * dy / L, qx + 60 * dx / L, qy - 60 * dy / L, 'lo gr') + K.c(qx, qy, 5, 'fk');
    return h + K.t(8, 16, `r = 3 sen θ   θ = ${Math.round(g)}°`, 's ta', 'start');
  };
  const O4h = { cx: 110, cy: 126, u: 26 };
  const r4h = g => 4 * Math.cos(g * RAD);
  const tangente = (v, K) => {
    const { cx, cy, u } = O4h, g = v.g, r = r4h(g), [qx, qy] = at(cx, cy, r * u, g), y = r * Math.sin(g * RAD);
    const dx = -4 * Math.sin(2 * g * RAD), dy = 4 * Math.cos(2 * g * RAD), L = Math.hypot(dx, dy) || 1;
    return K.l(cx - 20, cy, cx + 124, cy, 'lm') + K.l(cx, cy - 70, cx, cy + 70, 'lm') + curva(K, cx, cy, u, r4h, 0, 180, 'la gr')
      + K.l(qx, qy, qx, cy, 'lm d') + K.l(qx - 55 * dx / L, qy + 55 * dy / L, qx + 55 * dx / L, qy - 55 * dy / L, 'lo gr') + K.c(qx, qy, 6, 'fk')
      + K.t(8, 16, 'r = 4 cos θ', 's ta', 'start') + K.t(332, 16, `θ = ${g}°   y = ${nm(y)}`, 's tm', 'end');
  };

  // Problema: el micrófono cardioide
  const O5 = { cx: 150, cy: 120, u: 46, RR: 106 };
  const micro = (v, K) => {
    const { cx, cy, u, RR } = O5, r = 1 + Math.cos(v.g * RAD), [sx, sy] = at(cx, cy, RR, v.g), [qx, qy] = at(cx, cy, r * u, v.g);
    const pts = []; for (let i = 0; i <= 120; i++) pts.push(at(cx, cy, (1 + Math.cos(i * 3 * RAD)) * u, i * 3));
    return K.p(pts, 'fa') + K.pl(pts, 'la gr') + K.l(cx - 40, cy, cx + 112, cy, 'lm') + K.arc(cx, cy, u, 0, 360, 'ls') + K.arc(cx, cy, 2 * u, 0, 360, 'ls')
      + K.l(cx, cy, sx, sy, 'lm d') + K.r(cx - 5, cy - 8, 10, 16, 'fk', 4) + K.c(qx, qy, 5, 'fo')
      + K.t(8, 16, 'sensibilidad r = 1 + cos θ', 's ta', 'start') + K.t(332, 16, `capta ${nm(r)} de 2`, 's to', 'end');
  };

  xpLec('int-23', [
    ['Un giro y una distancia',
      xpMira('dibujo', 'Un punto también se ubica con **un giro y una distancia**.', { dib: punto, v: { r: 3, g: 0, cart: 0, mal: 0 }, alto: 240 }, [
        ['En polares un punto se ubica con dos datos: el giro θ desde el eje x y la distancia r al polo.', { g: 50 }],
        ['Las patas del triángulo dan las cartesianas: x = r cos θ, y = r sen θ.', { cart: 1 }, '$x = r\\cos\\theta,\\quad y = r\\operatorname{sen}\\theta$'],
        ['De vuelta, r sale de Pitágoras. Para el punto (−2, 2), r = √8 ≈ 2.83.', { r: 2.83, g: 135 }, '$r = \\sqrt{x^2 + y^2}$'],
        ['El ángulo cumple tan θ = y/x = −1. Pero arctan(−1) = −45°, y ese rayo apunta al cuarto cuadrante.', { mal: 1 }, '$\\arctan(-1) = -45^\\circ$'],
        ['Con x < 0 y y > 0 el punto está en el segundo cuadrante: se suma 180° y θ = 135°.', { mal: 0.3 }, '$\\theta = -45^\\circ + 180^\\circ = 135^\\circ$'],
      ], 'Un punto es $(r, \\theta)$: $x = r\\cos\\theta$, $y = r\\operatorname{sen}\\theta$. El ángulo se decide con los signos de $x$ y $y$.'),
      xpHaz('dibujo', 'Una boya está en el punto cartesiano $(0, -3)$. Arrastra el punto a sus coordenadas polares, con $r > 0$.', {
        dib: punto, v: { r: 2, g: 30, cart: 1, mal: 0 }, metas: { r: 3, g: 270 }, alto: 240,
        manijas: [{ k: ['r', 'g'], min: [1, 0], max: [4, 330], paso: [1, 30], en: v => at(O1.cx, O1.cy, v.r * O1.u, v.g), de: (x, y) => [Math.hypot(x - O1.cx, y - O1.cy) / O1.u, giro(O1.cx, O1.cy, x, y)] }],
        lee: v => `$(${v.r}, ${v.g}^\\circ) \\to (x, y) = (${tx(v.r * Math.cos(v.g * RAD))}, ${tx(v.r * Math.sin(v.g * RAD))})$`,
        dice: v => (v.r === 3 && v.g === 270 ? 'Eso: a 3 del polo, girando 270°, justo hacia abajo.' : `Ese punto es (x, y) = (${nm(v.r * Math.cos(v.g * RAD))}, ${nm(v.r * Math.sin(v.g * RAD))}).`) },
        '$(0, -3)$ está a 3 del polo, sobre el eje $y$ negativo: $(3, 270^\\circ)$.')],
    ['Un punto, muchos nombres',
      xpMira('dibujo', 'El mismo punto tiene **muchos nombres** en polares.', { dib: nombres, v: { g: 0, r: 2, marca: 1 }, alto: 236 }, [
        ['Este punto P es (2, 60°): se gira 60° y se caminan 2 pasos sobre el rayo.', { g: 60 }],
        ['Si se da una vuelta más, se llega al mismo sitio: (2, 420°) es el mismo punto.', { g: 420 }, '$(2, 60^\\circ) = (2, 420^\\circ)$'],
        ['Ahora gira a 240°: el rayo mira justo al lado contrario de P.', { g: 240 }],
        ['Con r = −2 se caminan dos pasos hacia atrás del rayo: otra vez P.', { r: -2 }, '$(2, 60^\\circ) = (-2, 240^\\circ)$'],
        ['Por eso un punto tiene infinitos nombres. El polo es r = 0, con cualquier giro.', { r: 0 }, '$(r, \\theta) = (-r, \\theta + 180^\\circ)$'],
      ], 'Un punto tiene muchos nombres: $(r, \\theta) = (r, \\theta + 360^\\circ) = (-r, \\theta + 180^\\circ)$.'),
      xpHaz('dibujo', 'Ubica el punto $(-2, 90^\\circ)$: gira el rayo desde el aro y elige $r$ abajo.', {
        dib: nombres, v: { g: 0, r: 1, marca: 0 }, metas: { g: 90, r: -2 }, alto: 262,
        manijas: [{ k: 'g', min: 0, max: 330, paso: 30, rot: () => 'θ', en: v => at(O2.cx, O2.cy, 86, v.g), de: (x, y) => giro(O2.cx, O2.cy, x, y) },
          { k: 'r', min: -3, max: 3, paso: 1, et: 'r (negativo: hacia atrás del rayo)' }],
        lee: v => `$(${v.r}, ${v.g}^\\circ)$`,
        dice: v => (v.r === -2 && v.g === 90 ? 'Eso: el rayo mira arriba y r = −2 baja hasta (0, −2).' : v.r < 0 ? `Con r < 0 el punto queda detrás del rayo de ${v.g}°.` : 'Con r ≥ 0 el punto queda sobre el rayo, no detrás.') },
        '$(-2, 90^\\circ)$: el rayo mira hacia arriba y $r < 0$ baja al punto $(0, -2)$.')],
    ['Curvas polares',
      xpMira('dibujo', 'Una ecuación $r = f(\\theta)$ es un **lápiz que gira**: a cada giro, una distancia.', { dib: curvas, v: { k: 0, T0: 0, T2: 0, T3: 0, T4: 0, T5: 0 }, alto: 240 }, [
        ['La ecuación más simple, r = 2: todos los puntos a distancia 2 del polo. Es una circunferencia.', { T0: 360 }],
        ['θ = 60° fija el giro y deja libre a r, incluso negativo: es una recta que pasa por el polo.', { k: 1 }],
        ['r = 4 cos θ es otra circunferencia (x² + y² = 4x): queda completa con θ de 0° a 180°.', { k: 2, T2: 180 }, '$r^2 = 4r\\cos\\theta \\Rightarrow x^2 + y^2 = 4x$'],
        ['r = 2 − 2 sen θ es una cardioide: un corazón con la punta en el polo, aquí apuntando abajo.', { k: 3, T3: 360 }],
        ['r = 3 sen 2θ es una rosa de 4 pétalos: con n par en sen nθ salen 2n pétalos.', { k: 4, T4: 360 }],
        ['r = 3 sen 3θ solo tiene 3: con n impar salen n, y la curva se completa en 180°.', { k: 5, T5: 180 }, '$n$ impar: $n$ pétalos; $n$ par: $2n$'],
      ], 'Circunferencias, rectas, cardioides y rosas: en $r = a\\operatorname{sen}(n\\theta)$ hay $n$ pétalos si $n$ es impar y $2n$ si es par.'),
      xpHaz('dibujo', 'Mueve $n$ hasta que la rosa $r = 2\\cos(n\\theta)$ tenga **16** pétalos.', {
        dib: rosa, v: { n: 1 }, metas: { n: 8 }, alto: 262,
        manijas: [{ k: 'n', min: 1, max: 10, paso: 1, et: 'n en r = 2 cos(nθ)' }],
        lee: v => `$r = 2\\cos(${v.n}\\theta)$`,
        dice: v => { const k = v.n % 2 ? v.n : 2 * v.n; return v.n === 8 ? 'Eso: n = 8 es par y da 2n = 16 pétalos.' : `Con n = ${v.n} hay ${k} pétalos.`; } },
        'Con $n = 8$, par, la rosa tiene $2n = 16$ pétalos.')],
    ['Simetrías y tangentes',
      xpMira('dibujo', 'Un **cambio de variable** dice si hay espejo, y $\\tfrac{dy}{d\\theta}$ dice dónde la curva va plana.', { dib: simetria, v: { k: 0, esp: 0, g: 30 }, alto: 240 }, [
        ['Cambiar θ por −θ no altera cos θ: r = 2 + cos θ se refleja en el eje x.', { esp: 1 }, '$\\cos(-\\theta) = \\cos\\theta$'],
        ['Cambiar θ por π − θ no altera sen θ: r = 2 + sen θ se refleja en el eje y.', { k: 1 }, '$\\operatorname{sen}(\\pi - \\theta) = \\operatorname{sen}\\theta$'],
        ['En r² = 4 cos 2θ, cambiar r por −r no cambia nada: es simétrica respecto al polo.', { k: 2 }, '$(-r)^2 = r^2$'],
        ['Para la tangente, la curva es x = r cos θ, y = r sen θ, con θ de parámetro.', { k: 3, g: 30 }, '$\\dfrac{dy}{dx} = \\dfrac{dy/d\\theta}{dx/d\\theta}$'],
        ['Es horizontal donde dy/dθ = 0: en r = 3 sen θ, arriba del todo, con θ = 90°.', { g: 90 }],
        ['Y es vertical donde dx/dθ = 0: aquí en θ = 45°, el punto más a la derecha.', { g: 45 }],
      ], 'θ → −θ: eje x; θ → π − θ: eje y; r → −r: el polo. Tangente horizontal donde $\\tfrac{dy}{d\\theta} = 0$.'),
      xpHaz('dibujo', 'En la circunferencia $r = 4\\cos\\theta$, arrastra el punto por la mitad de arriba hasta donde la tangente es **horizontal**.', {
        dib: tangente, v: { g: 0 }, metas: { g: 45 }, alto: 220,
        manijas: [{ k: 'g', min: 0, max: 75, paso: 15, en: v => at(O4h.cx, O4h.cy, r4h(v.g) * O4h.u, v.g), de: (x, y) => { const a = Math.atan2(O4h.cy - y, x - O4h.cx) / RAD; return a < 0 ? 0 : a; } }],
        lee: v => `$y = 4\\cos\\theta\\operatorname{sen}\\theta = ${tx(r4h(v.g) * Math.sin(v.g * RAD))}$`,
        dice: v => (v.g === 45 ? 'Eso: la altura y = 2 sen 2θ es máxima en 45°.' : `Ahí la altura es y = ${nm(r4h(v.g) * Math.sin(v.g * RAD))}; busca la mayor.`) },
        '$y = 4\\cos\\theta\\operatorname{sen}\\theta = 2\\operatorname{sen}2\\theta$ es máxima en $\\theta = 45^\\circ$: ahí $\\tfrac{dy}{d\\theta} = 0$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un micrófono cardioide capta $r = 1 + \\cos\\theta$: de frente ($\\theta = 0$) capta 2. Arrastra la fuente de sonido, entre $0^\\circ$ y $180^\\circ$, hasta donde capta **la mitad**.', {
        dib: micro, v: { g: 30 }, metas: { g: 90 }, alto: 236,
        manijas: [{ k: 'g', min: 0, max: 180, paso: 15, rot: () => '♪', en: v => at(O5.cx, O5.cy, O5.RR, v.g), de: (x, y) => { const a = Math.atan2(O5.cy - y, x - O5.cx) / RAD; return a < -90 ? 180 : a < 0 ? 0 : a; } }],
        lee: v => `$r = 1 + \\cos ${v.g}^\\circ = ${tx(1 + Math.cos(v.g * RAD))}$`,
        dice: v => (v.g === 90 ? 'Eso: de lado, cos θ = 0 y capta 1, la mitad de 2.' : `Ahí capta ${nm(1 + Math.cos(v.g * RAD))}; la mitad de 2 es 1.`) },
        '$1 + \\cos\\theta = 1$ pide $\\cos\\theta = 0$: de lado, a $90^\\circ$, el micrófono capta la mitad.')],
  ], 'Un punto es $(r, \\theta)$ con el ángulo en su cuadrante; $r = f(\\theta)$ dibuja circunferencias, caracoles y rosas.');
}
;
//#archivo js/explora-int-24.js
// Cálculo Integral · explicación de int-24 «Área y longitud en polares» (spec 2026-12-07-curso-calculo-integral). Intuición
// primero: en polares el área se corta en sectores (½ r² Δθ), una hoja va de un cero de r al siguiente, la curva se cuenta una
// sola vez, entre dos curvas se restan los cuadrados y la longitud sale del triangulito de lados r Δθ y Δr. Los ejemplos no son
// los de los ejercicios.
{
  const RAD = Math.PI / 180;
  const nm = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  const tx = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d);
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
  const piTxt = (n, d = 1) => { const g = mcd(n, d) || 1, a = n / g, b = d / g; return a === 0 ? '0' : `${a < 0 ? '−' : ''}${Math.abs(a) === 1 ? '' : Math.abs(a)}π${b === 1 ? '' : `/${b}`}`; };
  const piTex = (n, d = 1) => { const g = mcd(n, d) || 1, a = n / g, b = d / g; if (a === 0) return '0'; const k = Math.abs(a) === 1 ? '' : Math.abs(a); return b === 1 ? `${a < 0 ? '-' : ''}${k}\\pi` : `${a < 0 ? '-' : ''}\\tfrac{${k}\\pi}{${b}}`; };
  const gTxt = g => piTxt(g, 180), gTex = g => piTex(g, 180);
  const pt = (O, S, r, g) => [O[0] + S * r * Math.cos(g * RAD), O[1] - S * r * Math.sin(g * RAD)];
  const grados = (O, x, y, lo) => { let g = Math.atan2(O[1] - y, x - O[0]) / RAD; if (g < lo) g += 360; return g; };
  const muestras = (a, b) => { const n = Math.max(6, Math.ceil(Math.abs(b - a) / 2)), l = []; for (let i = 0; i <= n; i++) l.push(a + (b - a) * i / n); return l; };
  const traza = (K, O, S, f, a, b, cls = 'la gr') => (b - a > 0.2 ? K.pl(muestras(a, b).map(g => pt(O, S, f(g * RAD), g)), cls) : '');
  const barre = (K, O, S, f, a, b, cls = 'fa') => (b - a > 0.2 ? K.p([O, ...muestras(a, b).map(g => pt(O, S, f(g * RAD), g))], cls) : '');
  const entre = (K, O, S, fR, fr, a, b, cls = 'fa') => (b - a > 0.2 ? K.p([...muestras(a, b).map(g => pt(O, S, fR(g * RAD), g)), ...muestras(a, b).reverse().map(g => pt(O, S, fr(g * RAD), g))], cls) : '');
  const area = (f, a, b) => { if (!(b > a)) return 0; const n = 600, h = (b - a) * RAD / n; let s = 0; for (let i = 0; i <= n; i++) { const r = f(a * RAD + i * h); s += r * r * (i === 0 || i === n ? 1 : i % 2 ? 4 : 2); } return s * h / 6; };
  const rejilla = (K, O, S, rmax) => {
    let h = '';
    for (let k = 1; k <= rmax; k++) h += K.arc(O[0], O[1], k * S, 0, 360, 'ls');
    for (let g = 0; g < 180; g += 30) { const [x1, y1] = pt(O, S, rmax, g), [x2, y2] = pt(O, S, -rmax, g); h += K.l(x1, y1, x2, y2, g % 90 ? 'ls' : 'lm'); }
    return h;
  };

  // 1 · sectores, no rectángulos: r = 2 + cos θ
  const O1 = [170, 124], S1 = 34, f1 = t => 2 + Math.cos(t);
  const sectores = (v, K) => {
    const n = Math.round(v.n);
    let h = rejilla(K, O1, S1, 3);
    if (n >= 1) {
      const d = 360 / n; let s = 0;
      for (let i = 0; i < n; i++) { const r = f1((i + 0.5) * d * RAD); s += 0.5 * r * r * d * RAD; h += K.sec(O1[0], O1[1], r * S1, i * d, (i + 1) * d, i === 0 && v.uno > 0.5 ? 'fo' : 'fa') + K.l(O1[0], O1[1], ...pt(O1, S1, r, i * d), 'lm'); }
      h += K.t(8, 16, `${n} sectores`, 's ta', 'start') + K.t(332, 16, `Σ ½ r² Δθ ≈ ${nm(s)}`, 's ta', 'end');
    }
    h += K.f(v.lleno, barre(K, O1, S1, f1, 0, 360, 'fa') + K.t(332, 16, 'área = 9π/2 ≈ 14.14', 's to', 'end'));
    h += traza(K, O1, S1, f1, 0, 360) + K.c(O1[0], O1[1], 4, 'fk') + K.t(O1[0] - 6, O1[1] + 16, 'polo', 's tm', 'end');
    if (v.uno > 0.5 && n >= 4) { const d = 360 / n, r = f1(d / 2 * RAD), [ax, ay] = pt(O1, S1, r + 0.35, d / 2); h += K.t(ax, ay + 4, 'Δθ', 's to', 'start') + K.t(...pt(O1, S1, r / 2, -10), 'r', 's to'); }
    return h;
  };
  const O1h = [170, 118], S1h = 40;

  // 2 · una hoja y una sola vuelta: r = 2 sen 3θ
  const O2 = [170, 124], S2 = 45, f2 = t => 2 * Math.sin(3 * t);
  const rosa = (v, K) => {
    const b = v.b;
    let h = rejilla(K, O2, S2, 2) + traza(K, O2, S2, f2, 0, 180, 'lm d') + K.t(8, 16, 'r = 2 sen 3θ', 's ta', 'start');
    h += K.f(v.hoja, barre(K, O2, S2, f2, 0, 60, 'fa')) + K.f(v.todo, barre(K, O2, S2, f2, 0, 180, 'fa'));
    if (b > 180) h += barre(K, O2, S2, f2, 180, b, 'ff');
    h += traza(K, O2, S2, f2, 0, Math.min(b, 180)) + (b > 180 ? traza(K, O2, S2, f2, 180, b, 'lf gr') : '');
    return h + K.l(O2[0], O2[1], ...pt(O2, 100, 1, b), 'lm') + K.c(...pt(O2, S2, f2(b * RAD), b), 4, 'fk') + K.t(332, 16, `θ = ${Math.round(b)}°`, 's tm', 'end');
  };
  const O2h = [170, 140], S2h = 50, f2h = t => 2 * Math.sin(t);

  // 3 · entre dos curvas: círculo r = 3 sen θ y cardioide r = 1 + sen θ
  const O3 = [170, 172], S3 = 45, R3 = t => 3 * Math.sin(t), r3 = t => 1 + Math.sin(t);
  const dos = (v, K) => {
    let h = rejilla(K, O3, S3, 3) + K.f(v.fill, entre(K, O3, S3, R3, r3, 30, 150, 'fa'));
    if (v.tira > 0.01) h += K.f(v.tira, entre(K, O3, S3, R3, r3, 84, 96, 'fo') + K.t(O3[0] + 12, O3[1] - 2.6 * S3, 'R', 's to', 'start') + K.t(O3[0] + 12, O3[1] - 1.5 * S3, 'r', 's to', 'start'));
    h += traza(K, O3, S3, R3, 0, 180) + traza(K, O3, S3, r3, 0, 360, 'lg gr') + K.c(O3[0], O3[1], 4, 'fk');
    h += K.t(8, 16, 'afuera: r = 3 sen θ', 's ta', 'start') + K.t(8, 34, 'adentro: r = 1 + sen θ', 's tg', 'start');
    h += K.f(v.cut, [30, 150].map(g => K.l(O3[0], O3[1], ...pt(O3, S3, 1.5, g), 'lo') + K.c(...pt(O3, S3, 1.5, g), 4, 'fo')).join('') + K.t(332, 16, 'cortes: π/6 y 5π/6', 's to', 'end'));
    return h + K.f(v.mal, K.t(332, 34, '½(R − r)² ✗', 's tf', 'end'));
  };
  const O3h = [170, 182], S3h = 60, R3h = t => 2 * Math.sin(t);

  // 4 · la longitud: el triangulito de lados r Δθ y Δr; luego el círculo r = 2 sen θ
  const O4 = [150, 150], S4 = 40, O4c = [170, 206], S4c = 60;
  const largo = (v, K) => {
    if (v.c < 0.5) {
      const a = 50, b = 72, r1 = f1(a * RAD), r2 = f1(b * RAD), P1 = pt(O4, S4, r1, a), P2 = pt(O4, S4, r2, b), Q = pt(O4, S4, r1, b);
      let h = rejilla(K, O4, S4, 3) + traza(K, O4, S4, f1, 0, 360) + K.t(8, 16, 'r = 2 + cos θ', 's ta', 'start') + K.c(O4[0], O4[1], 4, 'fk');
      h += K.l(O4[0], O4[1], ...P1, 'lm d') + K.l(O4[0], O4[1], ...Q, 'lm d');
      return h + K.f(v.tri, K.arc(O4[0], O4[1], r1 * S4, a, b, 'lo gr') + K.l(...Q, ...P2, 'lf gr') + K.l(...P1, ...P2, 'la gr')
        + K.t(...pt(O4, S4, r1 + 0.45, (a + b) / 2), 'r Δθ', 's to') + K.t(Q[0] - 6, Q[1] - 2, 'Δr', 's tf', 'end') + K.t(P2[0] + 30, P2[1] + 34, 'Δs', 's ta'));
    }
    const f = t => 2 * Math.sin(t), L = 2 * v.b * RAD;
    return rejilla(K, O4c, S4c, 2) + traza(K, O4c, S4c, f, 0, 180, 'lm d') + traza(K, O4c, S4c, f, 0, v.b, 'lo gr') + K.c(O4c[0], O4c[1], 4, 'fk')
      + K.t(8, 16, 'r = 2 sen θ', 's ta', 'start') + K.t(332, 16, `L = ${nm(L)}`, 's to', 'end')
      + (v.b > 1 ? K.c(...pt(O4c, S4c, f(v.b * RAD), v.b), 5, 'fk') : '');
  };
  const O4h = [60, 110], S4h = 30;

  // Problema: el micrófono cardioide r = 2 + 2 cos θ
  const O5 = [130, 112], S5 = 24, f5 = t => 2 + 2 * Math.cos(t);

  xpLec('int-24', [
    ['Sectores, no rectángulos',
      xpMira('dibujo', 'En polares el área se barre con **sectores**, como rebanadas de pizza.', { dib: sectores, v: { n: 0, uno: 0, lleno: 0 }, alto: 236 }, [
        ['En polares la curva se mide desde el polo con un radio que gira, como r = 2 + cos θ.', {}],
        ['No sirven rectángulos parados en un eje: cortamos en rebanadas, sectores. Con 6 ya se parece.', { n: 6 }, '$A \\approx \\sum \\tfrac12 r_i^2\\,\\Delta\\theta$'],
        ['Un sector de radio r y ángulo Δθ es casi un triángulo de base rΔθ y altura r: ½ r² Δθ.', { uno: 1 }, '$\\tfrac12 \\cdot r \\cdot r\\,\\Delta\\theta = \\tfrac12 r^2\\,\\Delta\\theta$'],
        ['Con 24 sectores casi no sobra ni falta nada: la suma se acerca a 14.14.', { n: 24, uno: 0 }],
        ['En el límite la suma es una integral. El ½ viene del sector: sin él, el área saldría doble.', { n: 0, lleno: 1 }, '$A = \\tfrac12\\int_0^{2\\pi} (2 + \\cos\\theta)^2\\,d\\theta = \\tfrac{9\\pi}{2}$'],
      ], 'En polares el área se suma con sectores de área $\\tfrac12 r^2\\,\\Delta\\theta$: $A = \\tfrac12\\int_\\alpha^\\beta r^2\\,d\\theta$.'),
      xpHaz('dibujo', 'En el círculo $r = 2$, arrastra el borde del sector hasta que su área sea $\\pi$.', {
        dib: (v, K) => rejilla(K, O1h, S1h, 2) + K.sec(O1h[0], O1h[1], 2 * S1h, 0, v.g, 'fa') + K.arc(O1h[0], O1h[1], 2 * S1h, 0, 360, 'la gr')
          + K.l(O1h[0], O1h[1], ...pt(O1h, S1h, 2, 0), 'la gr') + K.l(O1h[0], O1h[1], ...pt(O1h, S1h, 2, v.g), 'la gr') + K.t(8, 16, 'meta: área = π', 's ta', 'start'),
        v: { g: 30 }, metas: { g: 90 }, alto: 220,
        manijas: [{ k: 'g', min: 15, max: 345, paso: 15, en: v => pt(O1h, S1h, 2, v.g), de: (x, y) => grados(O1h, x, y, 7.5) }],
        lee: v => `$A = \\tfrac12 \\cdot 2^2 \\cdot ${gTex(v.g)} = ${piTex(4 * v.g, 360)}$`,
        dice: v => (v.g === 90 ? 'Justo: ½ · 4 · π/2 = π.' : v.g === 45 ? 'Con π/4 el área es π/2: sin el ½ habrías creído que ya era π.' : `Con ${gTxt(v.g)} el área es ${piTxt(4 * v.g, 360)}; la meta es π.`) },
        'Con $r = 2$, $\\tfrac12 \\cdot 4 \\cdot \\theta = \\pi$ da $\\theta = \\tfrac{\\pi}{2}$: un cuarto del círculo.')],
    ['Una hoja y una sola vuelta',
      xpMira('dibujo', 'Antes de integrar: ¿entre qué ángulos se dibuja lo que quieres medir, **una sola vez**?', { dib: rosa, v: { b: 0, hoja: 0, todo: 0 }, alto: 236 }, [
        ['En la rosa r = 2 sen 3θ el radio sale del polo, crece y vuelve: la primera hoja.', { b: 60 }],
        ['Una hoja va de un cero de r al siguiente: aquí, de θ = 0 a θ = π/3.', { hoja: 1 }, '$A_{\\text{hoja}} = \\tfrac12\\int_0^{\\pi/3} 4\\operatorname{sen}^2 3\\theta\\,d\\theta = \\tfrac{\\pi}{3}$'],
        ['Entre π/3 y 2π/3 r es negativo: el punto sale al lado contrario y dibuja la hoja de abajo.', { b: 120, hoja: 0 }],
        ['En θ = π ya están las tres hojas: la rosa entera mide π, tres veces π/3.', { b: 180, todo: 1 }, '$\\tfrac12\\int_0^{\\pi} 4\\operatorname{sen}^2 3\\theta\\,d\\theta = \\pi$'],
        ['Si θ sigue hasta 2π, la curva pasa otra vez por encima y la integral cuenta cada hoja dos veces.', { b: 360 }, '$\\tfrac12\\int_0^{2\\pi} r^2\\,d\\theta = 2\\pi$, el doble'],
      ], 'Una hoja va de un cero de $r$ al siguiente; la curva entera se integra en el intervalo donde se traza una sola vez.'),
      xpHaz('dibujo', 'Arrastra $\\beta$ para que $\\tfrac12\\int_0^{\\beta} r^2\\,d\\theta$ cubra el círculo $r = 2\\operatorname{sen}\\theta$ **una sola vez**.', {
        dib: (v, K) => rejilla(K, O2h, S2h, 2) + traza(K, O2h, S2h, f2h, 0, 180, 'lm d') + barre(K, O2h, S2h, f2h, 0, Math.min(v.b, 180), 'fa')
          + (v.b > 180 ? barre(K, O2h, S2h, f2h, 180, v.b, 'ff') : '') + traza(K, O2h, S2h, f2h, 0, v.b) + K.l(O2h[0], O2h[1], ...pt(O2h, 80, 1, v.b), 'lm')
          + K.t(8, 16, 'r = 2 sen θ', 's ta', 'start'),
        v: { b: 45 }, metas: { b: 180 }, alto: 236,
        manijas: [{ k: 'b', min: 15, max: 360, paso: 15, en: v => pt(O2h, 80, 1, v.b), de: (x, y) => grados(O2h, x, y, 7.5) }],
        lee: v => `$\\tfrac12\\int_0^{${gTex(v.b)}} 4\\operatorname{sen}^2\\theta\\,d\\theta \\approx ${tx(area(f2h, 0, v.b))}$`,
        dice: v => (v.b === 180 ? 'Justo: de 0 a π el círculo se traza una vez y su área es π.' : v.b < 180 ? 'Todavía falta un pedazo del círculo por barrer.' : 'Te pasaste de π: el círculo se vuelve a trazar y esa parte se cuenta dos veces.') },
        'El círculo $r = 2\\operatorname{sen}\\theta$ se cierra en $\\theta = \\pi$, y su área es $\\pi$.')],
    ['Entre dos curvas',
      xpMira('dibujo', 'Para el área entre dos curvas polares: **cortes** primero, luego sector grande menos sector chico.', { dib: dos, v: { cut: 0, fill: 0, tira: 0, mal: 0 }, alto: 226 }, [
        ['Buscamos la parte del círculo r = 3 sen θ fuera de la cardioide r = 1 + sen θ.', {}],
        ['Primero los cortes: se igualan los radios y salen θ = π/6 y θ = 5π/6.', { cut: 1 }, '$3\\operatorname{sen}\\theta = 1 + \\operatorname{sen}\\theta \\Rightarrow \\operatorname{sen}\\theta = \\tfrac12$'],
        ['Cada rebanada delgada va del radio de adentro, r, al de afuera, R: es un sector grande menos uno chico.', { tira: 1 }],
        ['Por eso se restan los cuadrados: ½(R² − r²)Δθ. Elevar la resta, ½(R − r)², da otra cosa.', { mal: 1 }, '$A = \\tfrac12\\int_{\\pi/6}^{5\\pi/6} (R^2 - r^2)\\,d\\theta$'],
        ['Aquí la zona mide justo π. El polo también es común a las dos curvas, pero la ecuación no lo encuentra.', { fill: 1, tira: 0, mal: 0 }, '$\\tfrac12\\int_{\\pi/6}^{5\\pi/6} \\left(9\\operatorname{sen}^2\\theta - (1 + \\operatorname{sen}\\theta)^2\\right) d\\theta = \\pi$'],
      ], 'Entre dos curvas polares: los límites son los cortes y $A = \\tfrac12\\int_\\alpha^\\beta (R^2 - r^2)\\,d\\theta$.'),
      xpHaz('dibujo', 'Arrastra el rayo hasta donde se cortan $r = 2\\operatorname{sen}\\theta$ y $r = 1$ en el **primer cuadrante**.', {
        dib: (v, K) => rejilla(K, O3h, S3h, 1) + traza(K, O3h, S3h, R3h, 0, 180) + K.arc(O3h[0], O3h[1], S3h, 0, 360, 'lg gr') + K.l(O3h[0], O3h[1], ...pt(O3h, 140, 1, v.g), 'lf')
          + K.t(8, 16, 'r = 2 sen θ', 's ta', 'start') + K.t(8, 34, 'r = 1', 's tg', 'start'),
        v: { g: 120 }, metas: { g: 30 }, alto: 250,
        manijas: [{ k: 'g', min: 15, max: 165, paso: 15, en: v => pt(O3h, 140, 1, v.g), de: (x, y) => grados(O3h, x, y, -82) }],
        lee: v => `$\\theta = ${gTex(v.g)}$: $2\\operatorname{sen}\\theta = ${tx(R3h(v.g * RAD))}$`,
        dice: v => (v.g === 30 ? 'Eso: 2 sen θ = 1 da sen θ = ½, θ = π/6.' : v.g === 150 ? 'Ese también es un corte, pero en el segundo cuadrante.' : `En ${gTxt(v.g)} el círculo da r = ${nm(R3h(v.g * RAD))}, no 1.`) },
        'Se igualan los radios: $2\\operatorname{sen}\\theta = 1$ da $\\theta = \\tfrac{\\pi}{6}$ en el primer cuadrante.')],
    ['La longitud de la curva',
      xpMira('dibujo', 'Para medir el **largo** de una curva polar, mira un trocito con lupa.', { dib: largo, v: { tri: 0, c: 0, b: 0 }, alto: 236 }, [
        ['Partimos la curva en trocitos. En cada uno el punto gira un poco y se aleja o acerca del polo.', { tri: 1 }],
        ['Al girar Δθ avanza r·Δθ de lado; al cambiar el radio avanza Δr. Los dos tramos forman casi un ángulo recto.', {}, '$\\Delta s \\approx \\sqrt{(r\\,\\Delta\\theta)^2 + (\\Delta r)^2}$'],
        ['Se saca Δθ de la raíz y en el límite sale la fórmula. Aquí no va el ½ de los sectores.', {}, '$L = \\int_\\alpha^\\beta \\sqrt{r^2 + (r\')^2}\\,d\\theta$'],
        ['Ejemplo: r = 2 sen θ. Bajo la raíz queda 4 sen²θ + 4 cos²θ, que es 4.', { tri: 0, c: 1 }, '$\\sqrt{r^2 + (r\')^2} = \\sqrt{4} = 2$'],
        ['De 0 a π el círculo se recorre una vez: L = 2π, su circunferencia. Hasta 2π saldría el doble.', { b: 180 }, '$L = \\int_0^{\\pi} 2\\,d\\theta = 2\\pi$'],
        ['La raíz nunca es negativa: si queda √(4 cos²θ), eso es 2|cos θ|, y se parte donde cambia de signo.', {}],
      ], 'La longitud en polares es $L = \\int_\\alpha^\\beta \\sqrt{r^2 + (r\')^2}\\,d\\theta$, recorriendo la curva una sola vez.'),
      xpHaz('dibujo', 'La curva $r = 4\\cos\\theta$ es un círculo. Elige con la regla su **longitud**, recorrido una sola vez.', {
        dib: (v, K) => traza(K, O4h, S4h, t => 4 * Math.cos(t), 0, 180) + K.l(O4h[0], O4h[1], O4h[0] + 130, O4h[1], 'lm') + K.c(O4h[0], O4h[1], 4, 'fk')
          + K.t(200, 60, 'r = 4 cos θ', 's ta', 'start') + K.t(200, 82, 'r′ = −4 sen θ', 's tm', 'start') + K.t(200, 120, `tu L = ${v.k === 1 ? '' : v.k}π`, 's ta', 'start'),
        v: { k: 1 }, metas: { k: 4 }, alto: 240,
        manijas: [{ k: 'k', min: 1, max: 8, paso: 1, et: 'L, en múltiplos de π' }],
        lee: v => `Tu valor: $L = ${v.k === 1 ? '' : v.k}\\pi$`,
        dice: v => (v.k === 4 ? 'Eso: la raíz vale 4 y θ va de 0 a π: L = 4π.' : v.k === 8 ? 'Eso es dar dos vueltas: el círculo r = 4 cos θ se cierra en θ = π.' : 'Bajo la raíz queda 16 cos²θ + 16 sen²θ = 16. ¿Entre qué ángulos se integra?') },
        '$\\sqrt{16\\cos^2\\theta + 16\\operatorname{sen}^2\\theta} = 4$ y el círculo se recorre con $\\theta \\in [0, \\pi]$: $L = 4\\pi$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un micrófono capta el sonido dentro de la cardioide $r = 2 + 2\\cos\\theta$ (en metros). ¿Cuánta área cubre? Elige el valor con la regla.', {
        dib: (v, K) => rejilla(K, O5, S5, 4) + barre(K, O5, S5, f5, 0, 360, 'fa') + traza(K, O5, S5, f5, 0, 360) + K.c(O5[0], O5[1], 5, 'fk')
          + K.t(O5[0] - 8, O5[1] + 18, 'micrófono', 's tm', 'end') + K.t(332, 40, 'r = 2 + 2cos θ', 's ta', 'end') + K.t(332, 62, `tu área: ${v.k}π m²`, 's ta', 'end'),
        v: { k: 1 }, metas: { k: 6 }, alto: 240,
        manijas: [{ k: 'k', min: 1, max: 12, paso: 1, et: 'área, en múltiplos de π (m²)' }],
        lee: v => `Tu valor: $A = ${v.k === 1 ? '' : v.k}\\pi$ m²`,
        dice: v => (v.k === 6 ? 'Eso: ½∫(2 + 2cos θ)² dθ de 0 a 2π da 6π m².' : v.k === 12 ? 'Ese valor olvida el ½ del sector: es el doble.' : v.k === 3 ? 'Esa es solo la mitad de arriba, de 0 a π.' : 'Desarrolla (2 + 2cos θ)² y usa cos²θ = (1 + cos 2θ)/2.') },
        '$\\tfrac12\\int_0^{2\\pi} (4 + 8\\cos\\theta + 4\\cos^2\\theta)\\,d\\theta = \\tfrac12(8\\pi + 0 + 4\\pi) = 6\\pi$ m².')],
  ], 'En polares el área es $\\tfrac12\\int r^2\\,d\\theta$ ; entre curvas se restan cuadrados; el largo es $\\int\\sqrt{r^2 + r\'^2}\\,d\\theta$.');
}
;
//#archivo js/explora-int-25.js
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
;
//#archivo js/explora-int-26.js
// Cálculo Integral · explicación de int-26 «Bombear líquidos» (spec 2026-12-07-curso-calculo-integral). Intuición primero: el agua
// de un tanque no sube toda lo mismo, así que se rebana en capas; cada capa pesa ρg·A(y)·dy y sube su distancia hasta la salida, y
// el trabajo es la suma (una integral) solo donde hay agua. Los ejemplos no son los de los ejercicios.
{
  // Plano con la misma escala en x y en y, centrado en cx (las escalas de INTK, escritas aquí para no depender del kit).
  const pl = (B, cx, top, h) => { const u = h / (B.y1 - B.y0), w = u * (B.x1 - B.x0), c = { x: cx - w / 2, y: top, w, h };
    return { ...B, c, u, X: x => c.x + (x - B.x0) * u, Y: y => c.y + c.h - (y - B.y0) * u, xi: px => B.x0 + (px - c.x) / u, yi: py => B.y0 + (c.y + c.h - py) / u }; };
  const nm = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  const tx = (v, d = 3) => String(Math.round(v * 10 ** d) / 10 ** d);
  const mil = v => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const regla = (K, P, x, y1) => {
    let h = K.l(P.X(x), P.Y(0), P.X(x), P.Y(y1), 'lm');
    for (let y = 0; y <= y1 + 1e-9; y++) h += K.l(P.X(x) - 3, P.Y(y), P.X(x) + 3, P.Y(y), 'lm') + K.t(P.X(x) + 7, P.Y(y) + 4, nm(y), 's tm', 'start');
    return h;
  };
  const caja = (K, P, a, H) => K.pl([[P.X(-a), P.Y(H)], [P.X(-a), P.Y(0)], [P.X(a), P.Y(0)], [P.X(a), P.Y(H)]], 'lm gr');
  const agua = (K, P, a, h0, h1, cls = 'fa') => (h1 > h0 ? K.r(P.X(-a), P.Y(h1), P.X(a) - P.X(-a), P.Y(h0) - P.Y(h1), cls, 0) : '');
  const salida = (K, P, x, y, cls = 'fk') => K.c(P.X(x), P.Y(y), 4, cls) + K.t(P.X(x), P.Y(y) - 9, 'salida', 's tm');

  // 1 · capas que suben: tanque recto de 3 m, lleno, salida en el borde
  const P1 = pl({ x0: -2.6, x1: 3.4, y0: -0.4, y1: 4 }, 150, 16, 210);
  const capas = (v, K) => {
    let h = agua(K, P1, 1.5, 0, 3) + caja(K, P1, 1.5, 3) + regla(K, P1, 2.2, 3) + salida(K, P1, 0, 3);
    h += K.f(v.fl, K.ar(P1.X(-1), P1.Y(2.7), P1.X(-1), P1.Y(3) + 3, 'lo gr') + K.ar(P1.X(1), P1.Y(0.3), P1.X(1), P1.Y(3) + 3, 'lf gr')
      + K.t(P1.X(-1) - 6, P1.Y(2.6) + 4, 'poco', 's to', 'end') + K.t(P1.X(1) + 6, P1.Y(1.5), 'todo', 's tf', 'start'));
    for (let k = 1; k < 6; k++) h += K.f(v.n, K.l(P1.X(-1.5), P1.Y(k / 2), P1.X(1.5), P1.Y(k / 2), 'lr'));
    h += K.f(v.sel, K.r(P1.X(-1.5), P1.Y(v.y + 0.25), P1.X(1.5) - P1.X(-1.5), P1.Y(v.y) - P1.Y(v.y + 0.25), 'fk', 0)
      + K.t(P1.X(-1.5) - 6, P1.Y(v.y + 0.12) + 4, 'y', 's ta', 'end'));
    h += K.f(v.d, K.ar(P1.X(0.6), P1.Y(v.y + 0.25), P1.X(0.6), P1.Y(3) + 3, 'la gr') + K.t(P1.X(0.6) + 6, P1.Y((v.y + 3) / 2), '3 − y', 's ta', 'start'));
    return h + K.f(v.form, K.t(8, 14, 'W = ∫ ρg · A · (3 − y) dy', 's ta', 'start'));
  };
  const PH1 = pl({ x0: -2.6, x1: 3.4, y0: -0.4, y1: 4.2 }, 150, 12, 200);

  // 2 · la forma del tanque: cono con la punta abajo (alto 4, radio 2) y esfera de radio 2
  const P2 = pl({ x0: -3, x1: 3.4, y0: -0.4, y1: 4.6 }, 150, 16, 210);
  const forma = (v, K) => {
    const y = v.y, r = y / 2, cono = 1 - v.esf;
    let h = K.f(cono, K.p([[P2.X(0), P2.Y(0)], [P2.X(2), P2.Y(4)], [P2.X(-2), P2.Y(4)]], 'fa') + K.l(P2.X(0), P2.Y(0), P2.X(2), P2.Y(4), 'lm gr') + K.l(P2.X(0), P2.Y(0), P2.X(-2), P2.Y(4), 'lm gr')
      + K.l(P2.X(-2), P2.Y(4), P2.X(2), P2.Y(4), 'lm gr') + K.t(P2.X(1), P2.Y(4) - 8, 'radio 2', 's tm')
      + K.r(P2.X(-r), P2.Y(y) - 3, P2.X(r) - P2.X(-r), 6, 'fk', 2)
      + K.f(v.tri, K.l(P2.X(0), P2.Y(0), P2.X(0), P2.Y(4), 'lo d') + K.l(P2.X(0), P2.Y(y), P2.X(r), P2.Y(y), 'lo gr') + K.l(P2.X(0), P2.Y(4), P2.X(2), P2.Y(4), 'lo gr')
        + K.t(P2.X(r / 2), P2.Y(y) + 14, 'r', 's to') + K.t(P2.X(0) - 6, P2.Y(y / 2), 'y', 's to', 'end') + K.t(P2.X(0) - 6, P2.Y(3.4), '4', 's to', 'end')));
    const rs = Math.sqrt(Math.max(0, 4 - (y - 2) ** 2));
    h += K.f(v.esf, `<circle class="xf fa" cx="${K.n(P2.X(0))}" cy="${K.n(P2.Y(2))}" r="${K.n(2 * P2.u)}"/>` + `<circle class="xl lm gr" cx="${K.n(P2.X(0))}" cy="${K.n(P2.Y(2))}" r="${K.n(2 * P2.u)}"/>`
      + K.r(P2.X(-rs), P2.Y(y) - 3, P2.X(rs) - P2.X(-rs), 6, 'fk', 2) + K.c(P2.X(0), P2.Y(2), 3, 'fk')
      + K.l(P2.X(0), P2.Y(2), P2.X(rs), P2.Y(y), 'lo') + K.l(P2.X(0), P2.Y(2), P2.X(0), P2.Y(y), 'lo gr') + K.t(P2.X(rs / 2), P2.Y(y) + 14, 'r', 's to')
      + K.t(P2.X(0) + 6, P2.Y(2) - 6, 'centro', 's tm', 'start'));
    return h + regla(K, P2, 2.7, 4) + K.t(8, 14, `capa en y = ${nm(y)}: r = ${nm(v.esf > 0.5 ? rs : r)}`, 's ta', 'start');
  };
  const PH2 = pl({ x0: -4, x1: 4, y0: -0.6, y1: 4.8 }, 170, 16, 196);

  // 3 · por encima del borde y a medias: cilindro de radio 1 y 4 m, salida 1 m sobre el borde
  const P3 = pl({ x0: -2.4, x1: 2.6, y0: -0.4, y1: 5.6 }, 150, 14, 216);
  const medias = (v, K) => {
    let h = agua(K, P3, 1, 0, v.h) + caja(K, P3, 1, 4) + regla(K, P3, 1.6, 5)
      + K.l(P3.X(-0.6), P3.Y(0.2), P3.X(-0.6), P3.Y(4 + v.s), 'lm gr') + K.l(P3.X(-0.6), P3.Y(4 + v.s), P3.X(-1.8), P3.Y(4 + v.s), 'lm gr') + salida(K, P3, -1.8, 4 + v.s);
    h += K.f(v.fl, K.r(P3.X(-1), P3.Y(1.12), P3.X(1) - P3.X(-1), 6, 'fk', 1) + K.ar(P3.X(0.4), P3.Y(1.1), P3.X(0.4), P3.Y(4 + v.s) + 3, 'lo gr')
      + K.t(P3.X(0.4) - 5, P3.Y(2.6), '5 − y', 's to', 'end'));
    h += K.f(v.mal, K.ar(P3.X(-0.2), P3.Y(0), P3.X(-0.2), P3.Y(1) + 3, 'lf gr') + K.t(P3.X(-0.2) - 6, P3.Y(0.5) + 4, 'y: lo ya subido', 's tf', 'end'));
    return h + K.f(v.lim, K.l(P3.X(-1.3), P3.Y(v.h), P3.X(1.3), P3.Y(v.h), 'la d') + K.t(8, 14, `se integra de 0 a ${nm(v.h)}`, 's ta', 'start'));
  };
  const PH3 = pl({ x0: -2, x1: 3.4, y0: -0.4, y1: 4.6 }, 150, 12, 200);
  const W3 = h => 4 * h - h * h / 2;

  // Problema: la cisterna enterrada (2 m de hondo, borde 1 m bajo el suelo, base 3 × 2 m)
  const P5 = pl({ x0: -2.4, x1: 2.6, y0: -0.4, y1: 3.8 }, 110, 18, 176);
  const cisterna = (v, K) => {
    const hecho = 400 * 60 * v.t, q = Math.min(4, hecho / 60000), l = 3 - Math.sqrt(1 + 2 * q);
    let h = K.r(P5.X(-2.4), P5.Y(3), P5.X(2.6) - P5.X(-2.4), P5.Y(-0.4) - P5.Y(3), 'fn', 0) + K.l(P5.X(-2.4), P5.Y(3), P5.X(2.6), P5.Y(3), 'lm gr')
      + K.t(P5.X(2.4), P5.Y(3) - 6, 'suelo', 's tm', 'end') + K.r(P5.X(-1.5), P5.Y(2), P5.X(1.5) - P5.X(-1.5), P5.Y(0) - P5.Y(2), 'fc', 0)
      + agua(K, P5, 1.5, 0, Math.max(0, l)) + caja(K, P5, 1.5, 2) + regla(K, P5, 2, 3)
      + K.l(P5.X(-0.8), P5.Y(0.2), P5.X(-0.8), P5.Y(3.3), 'lm gr') + K.l(P5.X(-0.8), P5.Y(3.3), P5.X(-1.8), P5.Y(3.3), 'lm gr') + salida(K, P5, -1.8, 3.3);
    return h + K.t(226, 60, 'motor: 400 W', 's ta', 'start') + K.t(226, 84, `t = ${nm(v.t)} min`, 's tm', 'start') + K.t(226, 108, `trabajo: ${mil(hecho)} J`, 's tm', 'start');
  };

  xpLec('int-26', [
    ['Capas que suben',
      xpMira('dibujo', 'El agua de un tanque **no sube toda lo mismo**.', { dib: capas, v: { fl: 0, n: 0, sel: 0, y: 1, d: 0, form: 0 }, alto: 236 }, [
        ['Un tanque de 3 m de alto, lleno de agua. La bomba la saca por el borde.', {}],
        ['Levantar un balde es peso por distancia. Aquí no: el agua de arriba sale ya y la del fondo sube 3 m.', { fl: 1 }, '$W = F \\cdot d$ no basta'],
        ['Por eso rebanamos el agua en capas delgadas. En cada capa, todo el agua sube casi lo mismo.', { fl: 0, n: 1 }],
        ['La capa a la altura y, de grosor dy, tiene volumen A·dy y pesa ρg·A·dy.', { sel: 1 }, '$dF = \\rho g\\,A\\,dy$'],
        ['A esa capa le faltan 3 − y metros para el borde: su trabajo es peso por esa distancia.', { d: 1 }, '$dW = \\rho g\\,A\\,(3 - y)\\,dy$'],
        ['Sumar todas las capas, del fondo a la superficie, es integrar de 0 a 3.', { form: 1 }, '$W = \\int_0^3 \\rho g\\,A\\,(3 - y)\\,dy$'],
      ], 'Se rebana el líquido en capas: cada una pesa $\\rho g\\,A(y)\\,dy$ y sube su propia distancia; el trabajo es la suma.'),
      xpHaz('dibujo', 'El tanque tiene 3 m y la salida está **0.5 m** sobre el borde. Arrastra la capa que tiene que subir **2 m**.', {
        dib: (v, K) => agua(K, PH1, 1.5, 0, 3) + caja(K, PH1, 1.5, 3) + regla(K, PH1, 2.2, 4) + K.l(PH1.X(0), PH1.Y(3), PH1.X(0), PH1.Y(3.5), 'lm gr') + salida(K, PH1, 0, 3.5)
          + K.r(PH1.X(-1.5), PH1.Y(v.y + 0.12), PH1.X(1.5) - PH1.X(-1.5), PH1.Y(v.y - 0.12) - PH1.Y(v.y + 0.12), 'fk', 1),
        v: { y: 0.5 }, metas: { y: 1.5 }, alto: 220,
        manijas: [{ k: 'y', min: 0.5, max: 3, paso: 0.5, en: v => [PH1.X(1.5), PH1.Y(v.y)], de: (x, y) => PH1.yi(y) }],
        lee: v => `La capa en $y = ${v.y}$ sube $3.5 - ${v.y} = ${tx(3.5 - v.y)}$ m`,
        dice: v => (v.y === 1.5 ? 'Eso: de 1.5 hasta la salida, en 3.5, hay 2 m.' : v.y === 2 ? 'Esa sube 2 m hasta el borde, pero la salida está más arriba.' : `Esa capa sube ${nm(3.5 - v.y)} m.`) },
        'La salida está en $3.5$: la capa en $y$ sube $3.5 - y$, que vale 2 en $y = 1.5$.')],
    ['La forma del tanque',
      xpMira('dibujo', 'Si las paredes no son rectas, las capas cambian de **tamaño**.', { dib: forma, v: { y: 2, tri: 0, esf: 0 }, alto: 236 }, [
        ['Este tanque es un cono con la punta abajo: 4 m de alto y 2 m de radio arriba.', { y: 2 }],
        ['La capa a la altura y es un disco. Su radio r sale de dos triángulos con la misma forma.', { tri: 1 }],
        ['Arriba, radio 2 a 4 m de la punta; en la capa, radio r a y metros. Entonces r/y = 2/4.', { y: 3 }, '$r = \\tfrac{y}{2}$'],
        ['El área de la capa cambia con y: las capas altas son más anchas y pesan más.', { y: 3.6 }, '$A(y) = \\pi \\left(\\tfrac{y}{2}\\right)^2$'],
        ['En una esfera de radio 2, con el centro en y = 2, el radio de la capa sale de Pitágoras.', { esf: 1, y: 1 }, '$r^2 = 2^2 - (y - 2)^2$'],
        ['La capa del centro es la más ancha; cerca del fondo y de la tapa casi no hay agua.', { y: 2 }, '$A(y) = \\pi\\,[4 - (y - 2)^2]$'],
      ], 'El área de la capa, $A(y)$, sale de la forma del tanque: semejanza en un cono, Pitágoras en una esfera.'),
      xpHaz('dibujo', 'Un cono con la punta abajo mide **4 m** de alto y **3 m** de radio arriba; la pared está tapada. Arrastra el borde de la capa en **y = 2**.', {
        dib: (v, K) => K.l(PH2.X(-3), PH2.Y(4), PH2.X(3), PH2.Y(4), 'lm gr') + K.c(PH2.X(0), PH2.Y(0), 4, 'fk') + K.l(PH2.X(0), PH2.Y(0), PH2.X(0), PH2.Y(4), 'lm d')
          + K.t(PH2.X(1.5), PH2.Y(4) - 8, 'radio 3', 's tm') + regla(K, PH2, 3.6, 4) + K.r(PH2.X(-v.r), PH2.Y(2) - 3, PH2.X(v.r) - PH2.X(-v.r), 6, 'fk', 2),
        v: { r: 3 }, metas: { r: 1.5 }, alto: 220,
        manijas: [{ k: 'r', min: 0.5, max: 3, paso: 0.5, en: v => [PH2.X(v.r), PH2.Y(2)], de: x => PH2.xi(x) }],
        lee: v => `$r = 3 \\cdot \\tfrac{2}{4} = 1.5$; tu radio: $${v.r}$`,
        dice: v => (v.r === 1.5 ? 'Eso: a mitad de altura, la mitad del radio.' : v.r === 3 ? 'Ese es el radio de arriba; más abajo el cono se angosta.' : `Con r = ${nm(v.r)} no se cumple r/2 = 3/4.`) },
        'Por semejanza, $\\tfrac{r}{2} = \\tfrac{3}{4}$: $r = 1.5$ y la capa tiene área $\\pi \\cdot 1.5^2$.')],
    ['Hasta la salida y solo con agua',
      xpMira('dibujo', 'Dos detalles cambian la cuenta: **dónde sale** el agua y **hasta dónde** hay.', { dib: medias, v: { h: 4, s: 0, fl: 0, mal: 0, lim: 0 }, alto: 246 }, [
        ['Ahora el tubo de la bomba sube 1 m por encima del borde de este tanque de 4 m.', { s: 1 }],
        ['La capa en y no para en el borde: sube hasta la salida, en y = 5. Le faltan 5 − y.', { fl: 1 }, '$d(y) = 5 - y$'],
        ['Error típico: usar y como distancia. La y dice cuánto ya subió la capa, no cuánto le falta.', { mal: 1 }],
        ['Si el tanque está a medias, el agua llega solo hasta su nivel. Arriba no hay capas.', { mal: 0, fl: 0, h: 2 }],
        ['Por eso se integra de 0 al nivel del agua, no hasta el borde del tanque.', { lim: 1 }, '$W = \\int_0^{2} \\rho g\\,\\pi\\,(5 - y)\\,dy$'],
      ], 'La distancia es lo que le falta a la capa hasta la salida; y se integra solo donde hay líquido.'),
      xpHaz('dibujo', 'Un tanque recto de 3 m tiene la salida **1 m** sobre el borde. Mueve el nivel del agua hasta que vaciarlo cueste $6\\,\\rho g A$.', {
        dib: (v, K) => agua(K, PH3, 1.2, 0, v.h) + caja(K, PH3, 1.2, 3) + regla(K, PH3, 1.9, 4) + K.l(PH3.X(-0.6), PH3.Y(0.2), PH3.X(-0.6), PH3.Y(4), 'lm gr')
          + K.l(PH3.X(-0.6), PH3.Y(4), PH3.X(-1.6), PH3.Y(4), 'lm gr') + salida(K, PH3, -1.6, 4) + K.t(332, 16, `W = ${nm(W3(v.h), 3)} ρgA`, 's ta', 'end'),
        v: { h: 3 }, metas: { h: 2 }, alto: 214,
        manijas: [{ k: 'h', min: 0.5, max: 3, paso: 0.5, en: v => [PH3.X(1.2), PH3.Y(v.h)], de: (x, y) => PH3.yi(y) }],
        lee: v => `$W = \\rho g A \\int_0^{${v.h}} (4 - y)\\,dy = ${tx(W3(v.h))}\\,\\rho g A$`,
        dice: v => (v.h === 2 ? 'Eso: de 0 a 2 las capas suben de 4 a 2 m, y suman 6.' : W3(v.h) < 6 ? 'Todavía no llega a 6: hace falta más agua.' : 'Pasa de 6: sobra agua.') },
        '$W(h) = \\rho g A\\int_0^h (4 - y)\\,dy = \\rho g A\\,(4h - \\tfrac{h^2}{2})$, que vale 6 en $h = 2$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una cisterna llena de **3 × 2 m** de base y **2 m** de hondo tiene el borde **1 m** bajo el suelo. Un motor de **400 W** sube el agua al suelo ($g = 10$). ¿Cuántos minutos?', {
        dib: cisterna, v: { t: 0 }, metas: { t: 10 }, alto: 214,
        manijas: [{ k: 't', min: 0, max: 15, paso: 1, et: 'minutos con el motor encendido' }],
        lee: v => `Trabajo del motor: $400 \\cdot ${60 * v.t} = ${400 * 60 * v.t}$ J`,
        dice: v => (v.t === 10 ? 'Justo: 240 000 J en 600 s. La cisterna queda vacía.' : 400 * 60 * v.t < 240000 ? 'Todavía queda agua: cada capa sube 3 − y hasta el suelo.' : 'Ya estaba vacía antes: sobra tiempo.') },
        'Cada capa sube $3 - y$: $W = 6 \\cdot 10^4\\int_0^2 (3 - y)\\,dy = 240\\,000$ J, y $240\\,000 / 400 = 600$ s $= 10$ min.')],
  ], 'Bombear es sumar capas: $W = \\int \\rho g\\,A(y)\\,(\\text{distancia hasta la salida})\\,dy$, solo donde hay líquido.');
}
;
//#archivo js/explora-int-27.js
// Cálculo Integral · explicación de int-27 «Presión de líquidos» (spec 2026-12-07-curso-calculo-integral). Intuición primero: la
// presión es el peso de la columna de líquido que hay encima (P = ρgh, desde la superficie); en una placa vertical no hay una sola
// presión, así que se parte en franjas horizontales y se integra; y el resultado es ρg por la profundidad del centro por el área.
// Los ejemplos no son los de los ejercicios. Agua con ρg = 10 kN/m³ (g = 10).
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const aguaX = (K, x0, x1, ys, yb) => K.r(x0, ys, x1 - x0, yb - ys, 'fh', 0) + K.l(x0, ys, x1, ys, 'la gr');
  const reglaX = (K, x, Y, d0, d1) => {
    let h = K.l(x, Y(d0), x, Y(d1), 'lm');
    for (let d = d0; d <= d1 + 1e-9; d += 1) h += K.l(x - 3, Y(d), x + 3, Y(d), 'lm') + K.t(x - 6, Y(d) + 4, `${d}${d === d0 ? ' m' : ''}`, 's tm', 'end');
    return h;
  };

  // 1 · la presión es el peso de la columna
  const Y1 = d => 40 + 22 * d;
  const columna = (v, K) => {
    let h = aguaX(K, 60, 236, Y1(0), Y1(8)) + K.l(60, Y1(8), 236, Y1(8), 'lm gr') + reglaX(K, 52, Y1, 0, 8)
      + K.f(v.col, K.r(140, Y1(0), 22, Y1(v.h) - Y1(0), 'fa', 0)) + K.r(140, Y1(v.h), 22, 6, 'fg', 0)
      + K.t(168, Y1(v.h) + 6, `${nm(v.h, 1)} m`, 's tm', 'start');
    h += K.f(v.kn, K.t(332, 18, '1 m³ de agua ≈ 10 kN', 's ta', 'end'));
    h += K.f(v.P, K.t(332, 36, `P = 10 · ${nm(v.h, 1)} = ${nm(10 * v.h, 0)} kPa`, 's to', 'end'));
    h += K.f(v.forma, aguaX(K, 270, 290, Y1(0), Y1(8)) + K.l(270, Y1(0) - 6, 270, Y1(8), 'lm') + K.l(290, Y1(0) - 6, 290, Y1(8), 'lm') + K.l(270, Y1(8), 290, Y1(8), 'lm')
      + K.r(272, Y1(v.h), 16, 6, 'fg', 0) + K.t(296, Y1(v.h) + 6, 'misma P', 's to', 'start'));
    return h;
  };
  const buzo = (v, K) => aguaX(K, 60, 300, Y1(0), Y1(8)) + reglaX(K, 52, Y1, 0, 8) + K.c(180, Y1(v.h), 8, 'fg')
    + K.t(196, Y1(v.h) + 4, `${nm(v.h, 1)} m`, 's tm', 'start') + K.t(8, 16, 'mar: ρg ≈ 10 kN/m³', 's ta', 'start');

  // 2 · franjas horizontales: compuerta de 3 m de ancho entre 1 m y 4 m
  const Y2 = d => 30 + 40 * d, X2 = u => 110 + 40 * u;
  const franjas = (v, K) => {
    let h = aguaX(K, 40, 316, Y2(0), Y2(4.5)) + reglaX(K, 34, Y2, 0, 4) + K.r(X2(0), Y2(1), X2(3) - X2(0), Y2(4) - Y2(1), 'fg', 0);
    let fl = '';
    for (let d = 1; d <= 4; d += 0.5) fl += K.ar(250 + 12 * d, Y2(d), 250, Y2(d), 'la');
    h += K.f(v.fl, fl + K.t(332, Y2(1) - 8, '10 kPa', 's ta', 'end') + K.t(332, Y2(4) + 16, '40 kPa', 's ta', 'end'));
    h += K.f(v.fr, K.r(X2(0), Y2(v.k) - 5, X2(3) - X2(0), 10, 'fo', 0) + K.t(X2(3) + 6, Y2(v.k) + 4, `h = ${nm(v.k, 1)}`, 's to', 'start'));
    h += K.f(v.ver, K.r(X2(1.3), Y2(1), 16, Y2(4) - Y2(1), 'ff', 0) + K.t(X2(1.5), Y2(1) - 6, 'de 10 a 40 kPa', 's tf'));
    if (v.n >= 1) { const n = Math.round(v.n); for (let i = 0; i < n; i++) h += K.l(X2(0), Y2(1 + 3 * i / n), X2(3), Y2(1 + 3 * i / n), 'lm'); }
    return h;
  };
  const Y2b = d => 30 + 40 * d;
  const compuerta = (v, K) => {
    let h = aguaX(K, 40, 316, Y2b(0), Y2b(3.4)) + reglaX(K, 34, Y2b, 0, 3) + K.r(130, Y2b(0), 80, Y2b(3) - Y2b(0), 'fg', 0);
    for (let i = 1; i < 6; i++) h += K.l(130, Y2b(i / 2), 210, Y2b(i / 2), 'lm');
    return h + K.t(216, Y2b(1.5), '2 m de ancho', 's tm', 'start') + K.t(332, 16, `tu fuerza: ${v.F} kN`, 's ta', 'end');
  };

  // 3 · la profundidad del centro: ventana de 3 m entre 1 m y 3 m
  const Y3 = d => 30 + 40 * d, X3 = u => 100 + 40 * u;
  const centro = (v, K) => {
    let h = aguaX(K, 40, 316, Y3(0), Y3(4.2)) + reglaX(K, 34, Y3, 0, 4);
    h += K.f(1 - v.tri, K.r(X3(0), Y3(1), X3(3) - X3(0), Y3(3) - Y3(1), 'fg', 0));
    h += K.f(v.tri, K.p([[X3(1.5), Y3(1)], [X3(3), Y3(4)], [X3(0), Y3(4)]], 'fg') + K.l(40, Y3(3), 316, Y3(3), 'lo gr d') + K.t(332, Y3(3) - 6, 'centro: a 2/3', 's to', 'end'));
    h += K.f(v.lin * (1 - v.tri), K.l(40, Y3(2), 316, Y3(2), 'lo gr d') + K.t(332, Y3(2) - 6, '20 kPa en toda el área', 's to', 'end'));
    h += K.f(v.cen * (1 - v.tri), K.c(X3(1.5), Y3(2), 5, 'fo'));
    h += K.f(v.bordes, K.t(X3(3) + 8, Y3(1) + 4, 'borde: 60 kN', 's tf', 'start') + K.t(X3(3) + 8, Y3(3) + 4, 'borde: 180 kN', 's tf', 'start'));
    return h;
  };
  const Y3b = d => 30 + 28 * d;
  const placa = (v, K) => aguaX(K, 40, 300, Y3b(0), Y3b(7)) + reglaX(K, 34, Y3b, 0, 7) + K.r(130, Y3b(2), 56, Y3b(6) - Y3b(2), 'fg', 0)
    + K.l(40, Y3b(v.h), 300, Y3b(v.h), 'lo gr d') + K.t(196, Y3b(4) + 4, '2 m de ancho', 's tm', 'start') + K.t(332, 16, `h = ${nm(v.h, 1)} m`, 's tm', 'end');

  // Problema: la escotilla del tanque
  const Y5 = d => 40 + 30 * d;
  const F5 = d => 10 * 1 * (d + 0.5);
  const escotilla = (v, K) => aguaX(K, 60, 280, Y5(0), Y5(6)) + reglaX(K, 52, Y5, 0, 6) + K.r(155, Y5(v.d), 30, 30, F5(v.d) > 25 ? 'ff' : 'fg', 2)
    + K.t(196, Y5(v.d) + 6, `borde a ${nm(v.d, 1)} m`, 's tm', 'start') + K.t(8, 18, 'el cerrojo aguanta 25 kN', 's ta', 'start')
    + K.t(332, 18, `F = ${nm(F5(v.d), 1)} kN`, `s ${F5(v.d) > 25 ? 'tf' : 'tm'}`, 'end');

  xpLec('int-27', [
    ['La presión y la profundidad',
      xpMira('dibujo', 'La presión del agua es el **peso** de la columna que hay encima.', { dib: columna, v: { h: 2, col: 0, kn: 0, P: 0, forma: 0 }, alto: 232 }, [
        ['Bajo el agua, todo lo de encima pesa. Mira un cuadrito de 1 m² a cierta profundidad.', {}],
        ['Encima tiene una columna de agua: a 2 m de hondo, 2 m³ que se apoyan en ese metro cuadrado.', { col: 1 }],
        ['Un metro cúbico de agua pesa unos 9.8 kN; con g = 10 lo redondeamos a 10 kN.', { kn: 1 }, '$\\rho g \\approx 10\\ \\text{kN/m}^3$'],
        ['A 2 m la presión es 20 kPa. A 5 m la columna crece y la presión sube a 50 kPa.', { P: 1, h: 5 }, '$P = \\rho g\\,h$'],
        ['La forma del recipiente no importa: en un tubo angosto, a 5 m, la presión es la misma.', { forma: 1 }],
      ], 'La presión a la profundidad $h$ es $P = \\rho g\\,h$, con $h$ medida desde la superficie.'),
      xpHaz('dibujo', 'Un buzo baja en el mar ($\\rho g \\approx 10$ kN/m³). Arrástralo hasta donde el agua le hace una presión de **60 kPa**.', {
        dib: buzo, v: { h: 0 }, metas: { h: 6 }, alto: 232,
        manijas: [{ k: 'h', min: 0, max: 8, paso: 0.5, en: v => [180, Y1(v.h)], de: (x, y) => (y - 40) / 22 }],
        lee: v => `$P = 10 \\cdot ${v.h} = ${10 * v.h}$ kPa`,
        dice: v => (v.h === 6 ? 'Eso: 10 · 6 = 60 kPa, a 6 m bajo la superficie.' : `A ${nm(v.h, 1)} m la presión es ${nm(10 * v.h, 0)} kPa.`) },
        '$h = \\tfrac{60}{10} = 6$ m bajo la superficie.')],
    ['Franjas horizontales',
      xpMira('dibujo', 'En una placa **vertical** la presión cambia con la profundidad: hay que partirla.', { dib: franjas, v: { fl: 0, fr: 0, k: 1.5, ver: 0, n: 0 }, alto: 226 }, [
        ['Una compuerta vertical de 3 m de ancho, entre 1 m y 4 m de profundidad.', {}],
        ['Arriba la presión es de 10 kPa y abajo de 40 kPa: no hay una sola P para multiplicar.', { fl: 1 }],
        ['Una franja horizontal está toda a la misma profundidad h: en ella la presión sí es una sola.', { fr: 1 }],
        ['Su fuerza es presión por área: ρg·h por su ancho w y su alto Δh.', { k: 3 }, '$\\Delta F = \\rho g\\,h\\,w(h)\\,\\Delta h$'],
        ['Una franja vertical no sirve: va de poca a mucha presión, igual que la compuerta entera.', { fr: 0, ver: 1 }],
        ['Con franjas horizontales cada vez más finas, la suma se vuelve una integral.', { ver: 0, n: 12 }, '$F = \\int_a^b \\rho g\\,h\\,w(h)\\,dh$'],
      ], 'La fuerza sobre una placa vertical es $F = \\int_a^b \\rho g\\,h\\,w(h)\\,dh$, con franjas horizontales.'),
      xpHaz('dibujo', 'Una compuerta de 2 m de ancho va de la superficie a 3 m de profundidad ($\\rho g = 10$). Sube la barra hasta la **fuerza** del agua, en kN.', {
        dib: compuerta, v: { F: 0 }, metas: { F: 90 }, alto: 246,
        manijas: [{ k: 'F', min: 0, max: 200, paso: 10, et: 'fuerza en kN' }],
        lee: v => `Tu valor: $F = ${v.F}$ kN`,
        dice: v => (v.F === 90 ? 'Eso: cada franja soporta 10·h·2 dh, y de 0 a 3 suman 90 kN.' : 'Integra 10·h·2 de 0 a 3: la profundidad de cada franja por su ancho.') },
        '$F = \\int_0^3 10\\,h \\cdot 2\\,dh = 10h^2\\big|_0^3 = 90$ kN.')],
    ['La profundidad del centro',
      xpMira('dibujo', 'La integral da lo mismo que la presión **del centro** por el área.', { dib: centro, v: { lin: 0, cen: 0, bordes: 0, tri: 0 }, alto: 210 }, [
        ['Una ventana de 3 m de ancho entre 1 m y 3 m de profundidad. Con franjas, F = 120 kN.', {}, '$F = \\int_1^3 10\\,h \\cdot 3\\,dh = 120$ kN'],
        ['¿Qué presión, en toda el área, daría lo mismo? 120 kN entre 6 m² son 20 kPa: la de 2 m.', { lin: 1 }],
        ['Esos 2 m son justo la profundidad del centro de la ventana.', { cen: 1 }, '$F = \\rho g\\,\\bar h\\,A$'],
        ['Con el borde de arriba saldrían 60 kN y con el de abajo 180: uno se queda corto, el otro se pasa.', { bordes: 1 }],
        ['Si la placa es más ancha abajo, su centro baja: en un triángulo con la punta arriba, está a 2/3.', { bordes: 0, tri: 1 }],
      ], '$F = \\rho g\\,\\bar h\\,A$, con $\\bar h$ la profundidad del centro de la placa, no la de un borde.'),
      xpHaz('dibujo', 'Una placa de 2 m de ancho va de 2 m a 6 m de profundidad. Arrastra la línea a la profundidad $\\bar h$ con la que $F = \\rho g\\,\\bar h\\,A$.', {
        dib: placa, v: { h: 0 }, metas: { h: 4 }, alto: 236,
        manijas: [{ k: 'h', min: 0, max: 7, paso: 0.5, en: v => [290, Y3b(v.h)], de: (x, y) => (y - 30) / 28 }],
        lee: v => `$\\rho g\\,h\\,A = 10 \\cdot ${v.h} \\cdot 8 = ${80 * v.h}$ kN`,
        dice: v => (v.h === 4 ? 'Eso: el centro está a 4 m y F = 10 · 4 · 8 = 320 kN.' : v.h === 2 || v.h === 6 ? 'Esa es la profundidad de un borde; busca la del centro.' : 'Busca el punto medio de la placa: es un rectángulo.') },
        'En un rectángulo el centro está a la mitad: $\\bar h = 4$ m, y $F = 10 \\cdot 4 \\cdot 8 = 320$ kN.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un tanque tiene en la pared una escotilla cuadrada de 1 m de lado; su cerrojo aguanta **25 kN**. Arrástrala a la mayor profundidad que resiste.', {
        dib: escotilla, v: { d: 0 }, metas: { d: 2 }, alto: 232,
        manijas: [{ k: 'd', min: 0, max: 5, paso: 0.5, en: v => [170, Y5(v.d + 0.5)], de: (x, y) => (y - 40) / 30 - 0.5 }],
        lee: v => `$F = 10 \\cdot ${v.d + 0.5} \\cdot 1 = ${F5(v.d)}$ kN`,
        dice: v => (v.d === 2 ? 'Eso: con el borde a 2 m, el centro está a 2.5 m y F = 25 kN, justo el límite.' : F5(v.d) > 25 ? 'Ahí el cerrojo no aguanta: súbela.' : 'Aún aguanta: puede bajar más.') },
        'Con el borde de arriba a $d$, el centro está a $d + 0.5$ y $F = 10(d + 0.5) = 25$ da $d = 2$ m.')],
  ], 'La presión es $\\rho g h$; sobre una placa vertical se suman franjas horizontales: $F = \\int \\rho g\\,h\\,w(h)\\,dh = \\rho g\\,\\bar h\\,A$.');
}
;
//#archivo js/explora-int-28.js
// Cálculo Integral · explicación de int-28 «Centro de masa y Pappus» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// una regla con pesas se equilibra donde los momentos se compensan (un promedio pesado); una lámina se parte en franjas que son
// pesas con centro a media altura; la simetría y las piezas ahorran cuentas; y al girar una región, su centroide da una vuelta y
// el volumen es el área por ese recorrido. Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const gira = (pts, cx, cy, th) => pts.map(([x, y]) => [cx + (x - cx) * Math.cos(th) - (y - cy) * Math.sin(th), cy + (x - cx) * Math.sin(th) + (y - cy) * Math.cos(th)]);
  const elipse = (cx, cy, rx, ry, n = 48) => Array.from({ length: n + 1 }, (_, i) => [cx + rx * Math.cos(2 * Math.PI * i / n), cy + ry * Math.sin(2 * Math.PI * i / n)]);

  // 1 · el balancín: una regla de 8 con pesas
  const XR = x => 34 + x * 34, YR = 100;
  const regla = (K, ms, v) => {
    const M = ms.reduce((s, [, m]) => s + m, 0), tau = ms.reduce((s, [x, m]) => s + m * (x - v.p), 0);
    const th = (v.a > 0.5 ? v.tilt : 0) * Math.max(-1, Math.min(1, tau / (M * 1.2))) * 14 * Math.PI / 180, cx = XR(v.p);
    let h = K.l(XR(0), 176, XR(8), 176, 'lm');
    for (let k = 0; k <= 8; k++) h += K.l(XR(k), 172, XR(k), 180, 'lm') + K.t(XR(k), 194, String(k), 's tm');
    h += K.f(1 - v.a, K.r(XR(0) - 2, 104, 12, 72, 'fn', 1) + K.r(XR(8) - 10, 104, 12, 72, 'fn', 1));
    h += K.f(v.a, K.p([[cx, YR + 4], [cx - 14, 148], [cx + 14, 148]], 'fg'));
    h += K.p(gira([[XR(0) - 6, YR - 4], [XR(8) + 6, YR - 4], [XR(8) + 6, YR + 4], [XR(0) - 6, YR + 4]], cx, YR, th), 'fk');
    for (const [x, m] of ms) {
      const w = 12 + 4 * m, al = 10 + 3 * m, [tx, ty] = gira([[XR(x), YR - 10 - al]], cx, YR, th)[0];
      h += K.p(gira([[XR(x) - w / 2, YR - 4 - al], [XR(x) + w / 2, YR - 4 - al], [XR(x) + w / 2, YR - 4], [XR(x) - w / 2, YR - 4]], cx, YR, th), 'fa') + K.t(tx, ty, `${m} kg`, 's ta');
    }
    return { h, tau };
  };
  const M1 = [[2, 3], [6, 1]];
  const balancin = (v, K) => {
    const { h, tau } = regla(K, M1, v), izq = M1.filter(([x]) => x < v.p).reduce((s, [x, m]) => s + m * (v.p - x), 0), der = M1.filter(([x]) => x > v.p).reduce((s, [x, m]) => s + m * (x - v.p), 0);
    return h + K.f(v.mo, K.t(8, 18, `izquierda: ${nm(izq)}   derecha: ${nm(der)}`, 's to', 'start'))
      + K.f(v.a * v.tilt, K.t(332, 18, Math.abs(tau) < 0.05 ? 'en equilibrio' : `cae a la ${tau > 0 ? 'derecha' : 'izquierda'}`, 's tm', 'end'));
  };
  const M1b = [[1, 2], [3, 2], [7, 4]];

  // 2 · una lámina en franjas: la región bajo y = 3 − x
  const f2 = x => 3 - x, P2 = INTK.plano({ x0: -0.3, x1: 3.6, y0: -0.3, y1: 3.6 }, { x: 40, y: 22, w: 200, h: 200 });
  const franjas = (v, K) => {
    let h = INTK.ejes(K, P2, { dx: 1, dy: 1 });
    const n = Math.round(v.n);
    if (n < 1) h += INTK.area(K, P2, f2, 0, 3, 'fa');
    else for (let i = 0; i < n; i++) {
      const dx = 3 / n, m = (i + 0.5) * dx;
      h += K.r(P2.X(i * dx), P2.Y(f2(m)), P2.X(dx) - P2.X(0), P2.Y(0) - P2.Y(f2(m)), 'fa', 0) + K.l(P2.X(i * dx), P2.Y(f2(m)), P2.X(i * dx), P2.Y(0), 'lm');
      h += K.f(v.dots, K.c(P2.X(m), P2.Y(f2(m) / 2), 3.5, 'fo'));
    }
    h += INTK.curva(K, P2, f2, 'la gr', 0, 3) + K.t(P2.X(1.6), P2.Y(1.9), 'y = 3 − x', 's ta', 'start');
    h += K.f(v.dots, K.t(250, 60, 'centro:', 's to', 'start') + K.t(250, 78, '(x, f/2)', 's to', 'start'));
    h += K.f(v.cen, K.l(P2.X(1), P2.Y(0), P2.X(1), P2.Y(1), 'lo d') + K.l(P2.X(0), P2.Y(1), P2.X(1), P2.Y(1), 'lo d') + K.c(P2.X(1), P2.Y(1), 6, 'fo')
      + K.t(250, 130, 'se sostiene', 's to', 'start') + K.t(250, 148, 'en (1, 1)', 's to', 'start'));
    return h;
  };
  const f2b = x => 2 * x, P2b = INTK.plano({ x0: -0.3, x1: 3.5, y0: -0.4, y1: 6.6 }, { x: 40, y: 20, w: 200, h: 210 });

  // 3 · simetría y piezas
  const P3 = INTK.plano({ x0: -0.5, x1: 6.5, y0: -0.5, y1: 3.8 }, { x: 34, y: 26, w: 280, h: 172 });
  const PZ = [[0, 2, 0, 2], [2, 6, 0, 1]];
  const piezas = (v, K) => {
    let h = INTK.ejes(K, P3, { dx: 1, dy: 1 });
    const par = x => 3 - (x - 2) ** 2;
    h += K.f(v.s, INTK.area(K, P3, par, 2 - Math.sqrt(3), 2 + Math.sqrt(3), 'fa') + INTK.curva(K, P3, par, 'la gr', 2 - Math.sqrt(3), 2 + Math.sqrt(3))
      + K.l(P3.X(2), P3.Y(-0.3), P3.X(2), P3.Y(3.6), 'lo gr d') + K.t(P3.X(2) + 6, P3.Y(3.4), 'eje de simetría', 's to', 'start'));
    h += K.f(v.pz, PZ.map(([a, b, c, d]) => K.r(P3.X(a), P3.Y(d), P3.X(b) - P3.X(a), P3.Y(c) - P3.Y(d), 'fa', 0)).join(''));
    h += K.f(v.pz * v.w, PZ.map(([a, b, c, d]) => K.c(P3.X((a + b) / 2), P3.Y((c + d) / 2), 4, 'fg') + K.t(P3.X((a + b) / 2), P3.Y(d) - 6, `área ${(b - a) * (d - c)}`, 's tg')).join(''));
    const T3 = [[0, 0], [6, 0], [3, 3]];
    h += K.f(v.tr, K.p(T3.map(([x, y]) => [P3.X(x), P3.Y(y)]), 'fa') + T3.map(([x, y]) => K.c(P3.X(x), P3.Y(y), 3.5, 'fg')).join('')
      + K.l(P3.X(3), P3.Y(3), P3.X(3), P3.Y(0), 'lm d') + K.c(P3.X(3), P3.Y(1), 6, 'fo') + K.t(P3.X(3) + 10, P3.Y(1) + 4, '(3, 1)', 's to', 'start'));
    return h;
  };

  // 4 · Pappus: un cuadrado de lado 2 que gira alrededor del eje vertical
  const P4 = INTK.plano({ x0: -6.5, x1: 6.5, y0: -2.6, y1: 2.6 }, { x: 20, y: 30, w: 300, h: 120 });
  const pappus = (v, K) => {
    const u = P4.ux, ry = 0.24, d = v.d;
    let h = K.l(P4.X(0), 24, P4.X(0), 156, 'lm d') + K.t(P4.X(0) + 6, 166, 'eje', 's tm', 'start');
    h += K.f(v.tor, [1, -1].map(y => [d - 1, d + 1].map(R => K.pl(elipse(P4.X(0), P4.Y(y), R * u, R * u * ry), 'lg')).join('')).join('')
      + [-1, 1].map(s => K.l(P4.X(s * (d + 1)), P4.Y(1), P4.X(s * (d + 1)), P4.Y(-1), 'lg')).join(''));
    h += K.r(P4.X(-d - 1), P4.Y(1), 2 * u, 2 * u, 'fn', 0) + K.r(P4.X(d - 1), P4.Y(1), 2 * u, 2 * u, 'fa', 0) + K.c(P4.X(d), P4.Y(0), 3.5, 'fo');
    h += K.f(v.path, K.pl(elipse(P4.X(0), P4.Y(0), d * u, d * u * ry), 'lo gr d') + K.t(332, 18, `recorre 2π·${nm(d)}`, 's to', 'end'));
    h += K.f(v.bo, K.l(P4.X(d - 1), P4.Y(-1.6), P4.X(d - 1), P4.Y(1.6), 'lf gr') + K.t(P4.X(d - 1), P4.Y(-2.2), 'no: el borde', 's tf'));
    return h;
  };
  const P4b = INTK.plano({ x0: -3.6, x1: 3.6, y0: -0.4, y1: 3.4 }, { x: 34, y: 30, w: 272, h: 144 });

  // Problema: una pieza de torno con sección de 2 × 3
  const P5 = INTK.plano({ x0: -9, x1: 9, y0: -2.2, y1: 2.2 }, { x: 14, y: 40, w: 312, h: 76 });
  const torno = (v, K) => {
    const u = P5.ux;
    return K.l(P5.X(0), 34, P5.X(0), 122, 'lm d') + K.t(P5.X(0) + 6, 132, 'eje', 's tm', 'start')
      + K.pl(elipse(P5.X(0), P5.Y(0), v.d * u, v.d * u * 0.22), 'lo d')
      + K.r(P5.X(-v.d - 1), P5.Y(1.5), 2 * u, 3 * u, 'fn', 0) + K.r(P5.X(v.d - 1), P5.Y(1.5), 2 * u, 3 * u, 'fa', 0) + K.c(P5.X(v.d), P5.Y(0), 3.5, 'fo')
      + K.t(8, 18, 'meta: 60π cm³', 's ta', 'start') + K.t(332, 18, 'sección de 2 × 3 cm', 's tm', 'end');
  };

  xpLec('int-28', [
    ['El balancín',
      xpMira('dibujo', 'Antes de las láminas, una regla con pesas: ¿dónde se apoya para que no se caiga?', { dib: balancin, v: { p: 4, a: 0, tilt: 0, mo: 0 }, alto: 204 }, [
        ['Una regla con dos pesas: 3 kg en x = 2 y 1 kg en x = 6. Busquemos dónde apoyarla.', {}],
        ['Si la apoyamos en la mitad, x = 4, la pesa grande la tumba hacia la izquierda.', { a: 1, tilt: 1 }],
        ['Cada pesa empuja con su masa por su distancia al apoyo. A eso se le llama momento.', { mo: 1 }, '$m_1 d_1 \\text{ frente a } m_2 d_2$'],
        ['En x = 3 se equilibra: 3 kg a 1 m de un lado, 1 kg a 3 m del otro.', { p: 3 }, '$3 \\cdot 1 = 1 \\cdot 3$'],
        ['La cuenta general: los momentos respecto al origen sobre la masa total. Es un promedio pesado.', {}, '$\\bar x = \\dfrac{\\sum m_i x_i}{\\sum m_i} = \\dfrac{3 \\cdot 2 + 1 \\cdot 6}{4} = 3$'],
      ], 'Un balancín se equilibra en $\\bar x = \\tfrac{\\sum m_i x_i}{\\sum m_i}$: los momentos sobre la masa total.'),
      xpHaz('dibujo', 'Pesas de 2 kg en $x = 1$, 2 kg en $x = 3$ y 4 kg en $x = 7$. Arrastra el **apoyo** hasta que la regla quede en equilibrio.', {
        dib: (v, K) => { const { h, tau } = regla(K, M1b, { ...v, a: 1, tilt: 1 }); return h + K.t(332, 18, Math.abs(tau) < 1e-9 ? 'en equilibrio' : `cae a la ${tau > 0 ? 'derecha' : 'izquierda'}`, 's tm', 'end'); },
        v: { p: 2 }, metas: { p: 4.5 }, alto: 204,
        manijas: [{ k: 'p', min: 0, max: 8, paso: 0.5, rot: () => '▲', en: v => [XR(v.p), 138], de: x => (x - 34) / 34 }],
        lee: v => `Apoyo en $${v.p}$`,
        dice: v => (v.p === 4.5 ? 'Eso: 2·1 + 2·3 + 4·7 = 36 entre 8 kg da 4.5.' : 'La pesa de 4 kg cuenta el doble: el apoyo se corre hacia ella.') },
        '$\\bar x = \\tfrac{2 \\cdot 1 + 2 \\cdot 3 + 4 \\cdot 7}{8} = \\tfrac{36}{8} = 4.5$: más cerca de la pesa grande que el promedio sin pesar.')],
    ['Una lámina en franjas',
      xpMira('dibujo', 'Una lámina de lata no tiene pesas sueltas: tiene la masa repartida. La partimos en **franjas**.', { dib: franjas, v: { n: 0, dots: 0, cen: 0 }, alto: 236 }, [
        ['Una lámina con la forma de la región bajo y = 3 − x. ¿En qué punto se sostiene en un dedo?', {}],
        ['La partimos en franjas verticales. Cada una es casi un rectángulo y pesa como su área: f(x)·Δx.', { n: 6 }],
        ['El centro de cada franja está en x, a media altura: f(x)/2. Ahí la tratamos como una pesa.', { dots: 1 }],
        ['Para x̄ cada franja pesa f·Δx y su brazo es x. Se suma y se divide por el área total.', {}, '$\\bar x = \\dfrac{1}{A}\\int_a^b x\\,f(x)\\,dx$'],
        ['Para ȳ el brazo es la altura del centro, f/2. Masa por brazo da ½ f².', {}, '$\\bar y = \\dfrac{1}{A}\\int_a^b \\tfrac12 f(x)^2\\,dx$'],
        ['Aquí A = 4.5 y los dos momentos dan 4.5: la lámina se sostiene en (1, 1).', { n: 0, dots: 0, cen: 1 }, '$\\bar x = \\tfrac{4.5}{4.5} = 1, \\quad \\bar y = \\tfrac{4.5}{4.5} = 1$'],
      ], 'Centroide de una lámina: $\\bar x = \\tfrac{1}{A}\\int x f\\,dx$ y $\\bar y = \\tfrac{1}{A}\\int \\tfrac12 f^2\\,dx$.'),
      xpHaz('dibujo', 'La lámina bajo $y = 2x$ en $[0, 3]$ tiene $A = 9$ y $\\bar x = 2$. Arrastra el punto por la recta $x = 2$ hasta la altura $\\bar y$.', {
        dib: (v, K) => INTK.ejes(K, P2b, { dx: 1, dy: 1 }) + INTK.area(K, P2b, f2b, 0, 3, 'fa') + INTK.curva(K, P2b, f2b, 'la gr', 0, 3)
          + K.l(P2b.X(2), P2b.Y(0), P2b.X(2), P2b.Y(6.4), 'lo d') + K.t(P2b.X(1.2), P2b.Y(5), 'y = 2x', 's ta', 'end') + K.t(332, 18, `ȳ = ${nm(v.y, 1)}`, 's ta', 'end'),
        v: { y: 5 }, metas: { y: 2 }, alto: 246,
        manijas: [{ k: 'y', min: 0, max: 6, paso: 0.5, rot: () => 'ȳ', en: v => [P2b.X(2), P2b.Y(v.y)], de: (x, y) => P2b.y(y) }],
        lee: v => `$\\bar y = ${v.y}$`,
        dice: v => (v.y === 2 ? 'Eso: ½·∫4x² dx = 18, y 18 / 9 = 2.' : v.y === 4 ? 'Ese es el doble: se te fue el ½ de ½ f².' : 'Calcula ∫ ½ (2x)² dx de 0 a 3 y divide por el área.') },
        '$M_x = \\int_0^3 \\tfrac12 (2x)^2\\,dx = 18$ y $\\bar y = \\tfrac{18}{9} = 2$: un tercio de la altura del triángulo.')],
    ['Simetría y piezas',
      xpMira('dibujo', 'Dos atajos: la **simetría** y partir la figura en **piezas** sencillas.', { dib: piezas, v: { s: 1, pz: 0, w: 0, tr: 0 }, alto: 214 }, [
        ['Si una lámina es simétrica respecto a una recta, su centro de masa está sobre esa recta.', {}],
        ['Esta región es simétrica respecto a x = 2: sin integrar, ya sabemos que x̄ = 2.', {}, '$\\bar x = 2$'],
        ['Una figura hecha de piezas: un cuadrado de 2 × 2 y un rectángulo de 4 × 1.', { s: 0, pz: 1 }],
        ['Cada pieza se cambia por una pesa en su propio centro, con masa igual a su área. Y se hace el balancín.', { w: 1 }, '$\\bar x = \\dfrac{\\sum A_i x_i}{\\sum A_i}$'],
        ['Un triángulo tiene el centroide en el promedio de sus vértices: a un tercio de su altura.', { pz: 0, w: 0, tr: 1 }, '$\\left(\\tfrac{0 + 6 + 3}{3}, \\tfrac{0 + 0 + 3}{3}\\right) = (3, 1)$'],
      ], 'Simetría: el centroide está sobre el eje. Piezas: cada una es una pesa de masa igual a su área, en su centro.'),
      xpHaz('dibujo', 'Arrastra el punto a la $\\bar x$ de la figura hecha con el cuadrado de $2 \\times 2$ y el rectángulo de $4 \\times 1$.', {
        dib: (v, K) => piezas({ s: 0, pz: 1, w: 1, tr: 0 }, K) + K.l(P3.X(v.x), P3.Y(-0.3), P3.X(v.x), P3.Y(3.4), 'lo d') + K.t(332, 18, `x̄ = ${nm(v.x, 1)}`, 's ta', 'end'),
        v: { x: 5 }, metas: { x: 2.5 }, alto: 214,
        manijas: [{ k: 'x', min: 0, max: 6, paso: 0.5, rot: () => 'x̄', en: v => [P3.X(v.x), P3.Y(0)], de: x => P3.x(x) }],
        lee: v => `$\\bar x = ${v.x}$`,
        dice: v => (v.x === 2.5 ? 'Eso: (4·1 + 4·4) / 8 = 2.5.' : v.x === 3 ? 'Ese es el centro del contorno; el cuadrado concentra mucha área a la izquierda.' : 'Cada pieza pesa como su área (4 y 4) y va en su centro.') },
        'Las dos piezas tienen área 4, con centros en $x = 1$ y $x = 4$: $\\bar x = \\tfrac{4 \\cdot 1 + 4 \\cdot 4}{8} = 2.5$.')],
    ['El teorema de Pappus',
      xpMira('dibujo', 'Al **girar** una región alrededor de un eje, su centroide da una vuelta. Eso basta para el volumen.', { dib: pappus, v: { d: 3, tor: 0, path: 0, bo: 0 }, alto: 186 }, [
        ['Gira una región alrededor de un eje que no la corta: se forma un sólido con hueco, un anillo.', { tor: 1 }],
        ['Pappus: el volumen es el área de la región por la distancia que recorre su centroide.', { path: 1 }, '$V = A \\cdot 2\\pi d$'],
        ['Este cuadrado de lado 2 tiene el centro a 3 del eje: en una vuelta recorre 2π · 3 = 6π.', {}],
        ['Volumen: 4 · 6π = 24π. Con arandelas sale igual: π(4² − 2²) · 2 = 24π.', {}, '$V = 4 \\cdot 6\\pi = 24\\pi$'],
        ['Ojo: cuenta la distancia del centroide, no la del borde. Y la vuelta mide 2πd, no πd.', { bo: 1 }],
      ], 'Pappus: $V = A \\cdot 2\\pi d$, con $d$ la distancia del centroide al eje.'),
      xpHaz('dibujo', 'El triángulo $(0, 0)$, $(3, 0)$, $(0, 3)$ gira alrededor del eje $y$: es un cono de $9\\pi$. Arrastra $\\bar x$ hasta que Pappus dé $9\\pi$.', {
        dib: (v, K) => K.l(P4b.X(0), 24, P4b.X(0), 180, 'lm d') + K.l(P4b.X(-3.4), P4b.Y(0), P4b.X(3.4), P4b.Y(0), 'lm')
          + K.p([[P4b.X(0), P4b.Y(0)], [P4b.X(-3), P4b.Y(0)], [P4b.X(0), P4b.Y(3)]], 'fn') + K.p([[P4b.X(0), P4b.Y(0)], [P4b.X(3), P4b.Y(0)], [P4b.X(0), P4b.Y(3)]], 'fa')
          + K.pl(elipse(P4b.X(0), P4b.Y(1), v.x * P4b.ux, v.x * P4b.ux * 0.22), 'lo d') + K.t(332, 18, `V = 4.5 · 2π · ${nm(v.x, 1)}`, 's ta', 'end'),
        v: { x: 2.5 }, metas: { x: 1 }, alto: 196,
        manijas: [{ k: 'x', min: 0, max: 3, paso: 0.5, rot: () => 'x̄', en: v => [P4b.X(v.x), P4b.Y(1)], de: x => P4b.x(x) }],
        lee: v => `$V = 4.5 \\cdot 2\\pi \\cdot ${v.x} = ${nm(9 * v.x, 1)}\\pi$`,
        dice: v => (v.x === 1 ? 'Eso: el centroide del triángulo es el promedio de sus vértices, x̄ = 1.' : `Con x̄ = ${nm(v.x, 1)} sale ${nm(9 * v.x, 1)}π; el cono mide 9π.`) },
        '$A = 4.5$ y $\\bar x = \\tfrac{0 + 3 + 0}{3} = 1$: $V = 4.5 \\cdot 2\\pi \\cdot 1 = 9\\pi$, el volumen del cono.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'En un torno se hace un anillo girando un rectángulo de $2 \\times 3$ cm alrededor de un eje. Debe gastar $60\\pi$ cm³ de metal. Arrastra la sección a la distancia justa.', {
        dib: torno, v: { d: 1.5 }, metas: { d: 5 }, alto: 146,
        manijas: [{ k: 'd', min: 1, max: 8, paso: 0.5, rot: () => 'd', en: v => [P5.X(v.d), P5.Y(0)], de: x => P5.x(x) }],
        lee: v => `$V = 6 \\cdot 2\\pi \\cdot ${v.d} = ${nm(12 * v.d, 1)}\\pi$ cm³`,
        dice: v => (v.d === 5 ? 'Eso: el centro recorre 10π y 6 · 10π = 60π cm³.' : v.d === 4 || v.d === 6 ? 'Esa es la distancia de un borde; cuenta el centro del rectángulo.' : `Con d = ${nm(v.d, 1)} salen ${nm(12 * v.d, 1)}π cm³; la meta es 60π.`) },
        'El área es 6 y el centroide es el centro del rectángulo: $6 \\cdot 2\\pi d = 60\\pi$ da $d = 5$ cm.')],
  ], 'El centro de masa es un promedio pesado de momentos; con simetría y piezas se ahorran cuentas, y Pappus da volúmenes con el centroide.');
}
;
//#archivo js/explora-int-29.js
// Cálculo Integral · explicación de int-29 «Sucesiones y su límite» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// una sucesión es una lista de puntos (n, aₙ); converge si sus términos acaban dentro de cualquier banda alrededor del límite; se
// calcula dividiendo por la potencia mayor, pasando a f(x) para L'Hôpital y con rⁿ; oscilar no es converger, y una sucesión atrapada
// entre dos que van al mismo límite también va ahí. Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  // Los términos n1…n2 como puntos (los de fuera del cuadro no se dibujan).
  const pts = (K, P, a, n1, n2, cls = 'fA', r = 3.4) => {
    let h = '';
    for (let n = n1; n <= n2; n++) { const y = a(n); if (Number.isFinite(y) && y >= P.y0 && y <= P.y1) h += K.c(P.X(n), P.Y(y), r, typeof cls === 'function' ? cls(n) : cls); }
    return h;
  };
  const fila = (K, P, y, cls) => K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), cls);

  // 1 · puntos, no curva
  const P1 = INTK.plano({ x0: 0, x1: 8.6, y0: -1.3, y1: 2.4 }, { x: 34, y: 40, w: 284, h: 176 }), a1 = n => (n + 1) / n, cos2 = x => Math.cos(2 * Math.PI * x);
  const lista = (v, K) => {
    const k = Math.round(v.k), q = 1 - v.osc;
    let h = INTK.ejes(K, P1, { dx: 1, dy: 1, etx: 'n', ety: 'aₙ' });
    h += K.f(v.lst * q, K.t(8, 16, 'a₁ = 2, a₂ = 1.5, a₃ ≈ 1.33, a₄ = 1.25, …', 's ta', 'start'));
    h += K.f(v.cur * q, INTK.curva(K, P1, a1, 'lg gr', 0.45, 8.6) + fila(K, P1, 1, 'lo d') + K.t(332, 34, 'f(x) = (x + 1)/x', 's tg', 'end'));
    if (k >= 1) h += K.f(q, pts(K, P1, a1, 1, k));
    h += K.f(v.osc, INTK.curva(K, P1, cos2, 'lg gr', 0, 8.6) + pts(K, P1, () => 1, 1, 8) + K.t(332, 34, 'f(x) = cos(2πx)', 's tg', 'end'));
    return h;
  };
  const P1b = INTK.plano({ x0: 0, x1: 8.6, y0: 0, y1: 3.4 }, { x: 34, y: 34, w: 284, h: 184 }), a1b = n => 3 - 4 / n;

  // 2 · la banda de ancho ε
  const P2 = INTK.plano({ x0: 0, x1: 14.6, y0: -1.3, y1: 3.3 }, { x: 34, y: 40, w: 284, h: 172 }), a2 = n => 1 + 2 * (n % 2 ? -1 : 1) / n;
  const banda = (v, K) => {
    const N = Math.round(v.N), sup = P2.Y(1 + v.eps), inf = P2.Y(1 - v.eps);
    let h = K.f(v.band, K.r(P2.X(0), sup, P2.X(P2.x1) - P2.X(0), inf - sup, 'fa', 0) + K.l(P2.X(0), sup, P2.X(P2.x1), sup, 'lo d') + K.l(P2.X(0), inf, P2.X(P2.x1), inf, 'lo d')
      + K.t(8, 34, `banda: 1 ± ${nm(v.eps)}`, 's to', 'start'));
    h += INTK.ejes(K, P2, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ' }) + fila(K, P2, 1, 'lm d') + K.t(8, 16, 'aₙ = 1 + 2(−1)ⁿ/n', 's ta', 'start');
    h += pts(K, P2, a2, 1, 14, n => (v.band > 0.5 && Math.abs(a2(n) - 1) >= v.eps - 1e-9 ? 'ff' : 'fA'));
    h += K.f(v.nl, K.l(P2.X(N), 40, P2.X(N), 212, 'la gr d') + K.t(P2.X(N) + (N > 10 ? -5 : 5), 50, `N = ${N}`, 's ta', N > 10 ? 'end' : 'start'));
    return h;
  };
  const P2b = INTK.plano({ x0: 0, x1: 12.6, y0: 0.6, y1: 3.4 }, { x: 34, y: 34, w: 284, h: 170 }), a2b = n => 3 - 2 / n;

  // 3 · cómo se calcula: dividir, pasar a x y rⁿ
  const C3 = { x: 34, y: 40, w: 284, h: 172 };
  const P3a = INTK.plano({ x0: 0, x1: 12.6, y0: 0, y1: 3.6 }, C3), a3a = n => (3 * n * n + n) / (n * n + 5);
  const P3b = INTK.plano({ x0: 0, x1: 12.6, y0: -0.05, y1: 0.45 }, C3), lnx = x => Math.log(x) / x;
  const P3c = INTK.plano({ x0: 0, x1: 12.6, y0: -2.2, y1: 2.2 }, C3);
  const calcula = (v, K) => {
    let h = K.f(v.s1, INTK.ejes(K, P3a, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ' }) + pts(K, P3a, a3a, 1, 12) + K.t(8, 16, 'aₙ = (3n² + n)/(n² + 5)', 's ta', 'start')
      + K.f(v.lim, fila(K, P3a, 3, 'lo gr d') + K.t(332, P3a.Y(3) - 6, 'nivel 3', 's to', 'end')));
    h += K.f(v.s2, INTK.ejes(K, P3b, { dx: 2, dy: 0.1, etx: 'n', ety: 'aₙ' }) + pts(K, P3b, lnx, 1, 12) + K.t(8, 16, 'aₙ = ln n / n', 's ta', 'start')
      + K.f(v.cur, INTK.curva(K, P3b, lnx, 'lg gr', 0.75, 12.6) + K.t(332, 34, 'f(x) = ln x / x', 's tg', 'end'))
      + K.f(v.l0, fila(K, P3b, 0, 'lo gr d') + K.t(P3b.X(10), P3b.Y(0) - 8, 'nivel 0', 's to')));
    h += K.f(v.s3, K.r(P3c.X(0), P3c.Y(1), P3c.X(P3c.x1) - P3c.X(0), P3c.Y(-1) - P3c.Y(1), 'fa', 0) + INTK.ejes(K, P3c, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ' })
      + pts(K, P3c, n => v.r ** n, 1, 12) + K.t(8, 16, `aₙ = rⁿ con r = ${nm(v.r)}`, 's ta', 'start'));
    return h;
  };
  const P3d = INTK.plano({ x0: 0, x1: 12.6, y0: 0, y1: 8 }, { x: 34, y: 34, w: 284, h: 180 }), a3d = n => (5 * n * n - 2) / (n * n + 4 * n);

  // 4 · saltar y apretar
  const P4 = INTK.plano({ x0: 0, x1: 12.6, y0: -1.4, y1: 2.2 }, { x: 34, y: 40, w: 284, h: 176 });
  const sg = n => (n % 2 ? -1 : 1), fact = n => { let r = 1; for (let k = 2; k <= n; k++) r *= k; return r; };
  const aprieta = (v, K) => {
    let h = INTK.ejes(K, P4, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ' });
    h += K.f(v.o1, pts(K, P4, sg, 1, 12) + K.t(8, 16, 'aₙ = (−1)ⁿ', 's ta', 'start'));
    h += K.f(v.o2, pts(K, P4, n => sg(n) * n / (n + 1), 1, 12, n => (n % 2 ? 'fg' : 'fA')) + fila(K, P4, 1, 'la d') + fila(K, P4, -1, 'lg d')
      + K.t(8, 16, 'aₙ = (−1)ⁿ · n/(n + 1)', 's ta', 'start') + K.t(332, 34, 'pares → 1, impares → −1', 's tm', 'end'));
    h += K.f(v.o3, pts(K, P4, n => sg(n) / n, 1, 12) + K.t(8, 16, 'aₙ = (−1)ⁿ/n', 's ta', 'start')
      + K.f(v.env, INTK.curva(K, P4, x => 1 / x, 'lg gr', 0.75, 12.6) + INTK.curva(K, P4, x => -1 / x, 'lg gr', 0.75, 12.6) + fila(K, P4, 0, 'lo gr d')
        + K.t(332, 34, '−1/n ≤ aₙ ≤ 1/n', 's tg', 'end')));
    h += K.f(v.o4, pts(K, P4, n => 2 ** n / fact(n), 1, 12) + K.t(8, 16, 'aₙ = 2ⁿ/n!', 's ta', 'start')
      + K.f(v.b4, INTK.curva(K, P4, x => 4 / x, 'lg gr', 1.85, 12.6) + fila(K, P4, 0, 'lo gr d') + K.t(332, 34, '0 < aₙ ≤ 4/n', 's tg', 'end')));
    return h;
  };
  const P4b = INTK.plano({ x0: 0, x1: 12.6, y0: -1.1, y1: 3.2 }, { x: 34, y: 34, w: 284, h: 184 }), a4b = n => Math.sin(n) / (n * n);

  // Problema: la sal del estanque
  const P5 = INTK.plano({ x0: 0, x1: 12.6, y0: 0, y1: 52 }, { x: 34, y: 34, w: 284, h: 184 }), sal = n => 10 + 40 * 0.8 ** n;

  xpLec('int-29', [
    ['Puntos, no curva',
      xpMira('dibujo', 'Una sucesión es una **lista** de números; como función de $n$ se dibuja con puntos sueltos.', { dib: lista, v: { lst: 0, k: 0, cur: 0, osc: 0 }, alto: 232 }, [
        ['Una sucesión es una lista ordenada: a₁, a₂, a₃… Cada término tiene su puesto n.', { lst: 1 }],
        ['Una regla da cada término. Con aₙ = (n + 1)/n: a₁ = 2, a₂ = 1.5, a₃ ≈ 1.33.', { k: 3 }, '$a_n = \\tfrac{n+1}{n}$'],
        ['Como función de n se dibuja con puntos: n solo toma 1, 2, 3… Entre dos puntos no hay nada.', { k: 8 }],
        ['La curva f(x) = (x + 1)/x pasa por todos los puntos. Si f(x) → 1, los puntos también.', { cur: 1 }, '$\\lim_{x\\to\\infty} f(x) = 1 \\Rightarrow \\lim_{n\\to\\infty} a_n = 1$'],
        ['Al revés no vale: f(x) = cos(2πx) oscila sin parar, pero en cada entero vale 1.', { osc: 1 }, '$a_n = \\cos(2\\pi n) = 1$ para todo $n$'],
      ], 'Una sucesión son los puntos $(n, a_n)$; si $f(x) \\to L$ y $a_n = f(n)$, entonces $a_n \\to L$, pero no al revés.'),
      xpHaz('dibujo', 'Para $a_n = 3 - \\tfrac{4}{n}$, arrastra el punto del término $a_4$ a su altura.', {
        dib: (v, K) => INTK.ejes(K, P1b, { dx: 1, dy: 1, etx: 'n', ety: 'aₙ' }) + pts(K, P1b, n => (n === 4 ? NaN : a1b(n)), 1, 8, 'fA', 3)
          + K.l(P1b.X(4), P1b.Y(0), P1b.X(4), P1b.Y(v.y), 'lm d') + K.t(8, 16, 'aₙ = 3 − 4/n', 's ta', 'start'),
        v: { y: 0 }, metas: { y: 2 }, alto: 236,
        manijas: [{ k: 'y', min: 0, max: 3, paso: 0.5, rot: () => 'a₄', en: v => [P1b.X(4), P1b.Y(v.y)], de: (x, y) => P1b.y(y) }],
        lee: v => `Tu altura: $a_4 = ${v.y}$`,
        dice: v => (v.y === 2 ? 'Eso: a₄ = 3 − 4/4 = 2. El punto está en n = 4, no entre dos enteros.' : 'Reemplaza n por 4 en la regla y calcula.') },
        '$a_4 = 3 - \\tfrac{4}{4} = 2$: cada término sale de poner su puesto en la regla.')],
    ['La banda de ancho ε',
      xpMira('dibujo', 'Converger a $L$ quiere decir que, desde algún puesto, todos los términos quedan **tan cerca de L como se pida**.', { dib: banda, v: { band: 0, eps: 0.6, N: 4, nl: 0 }, alto: 236 }, [
        ['Los términos de aₙ = 1 + 2(−1)ⁿ/n saltan arriba y abajo de 1, cada vez más cerca.', {}],
        ['Pinta una banda alrededor de 1: ε hacia arriba y ε hacia abajo. Aquí ε = 0.6.', { band: 1 }, '$|a_n - 1| < 0.6$'],
        ['Al principio hay términos fuera. Desde n = 4 todos quedan dentro y ya no vuelven a salir.', { nl: 1 }, '$\\tfrac{2}{n} < 0.6 \\iff n > 3.3$'],
        ['Con una banda más angosta, ε = 0.15, hay que esperar más: desde n = 14.', { eps: 0.15, N: 14 }, '$\\tfrac{2}{n} < 0.15 \\iff n > 13.3$'],
        ['Converger a 1 es esto: para cada ε, por pequeño que sea, existe un N así.', {}, '$|a_n - 1| < \\varepsilon$ para todo $n \\ge N$'],
        ['Si para alguna banda siempre vuelve a salir algún término, la sucesión no converge a ese número.', { eps: 0.6, N: 4 }],
      ], '$a_n \\to L$ si para cada banda $L \\pm \\varepsilon$ hay un $N$ desde el cual ningún término sale.'),
      xpHaz('dibujo', 'Para $a_n = 3 - \\tfrac{2}{n}$ y la banda $3 \\pm 0.3$, arrastra **N** al primer puesto desde el cual ningún término sale.', {
        dib: (v, K) => {
          const sup = P2b.Y(3.3), inf = P2b.Y(2.7);
          return K.r(P2b.X(0), sup, P2b.X(P2b.x1) - P2b.X(0), inf - sup, 'fa', 0) + K.l(P2b.X(0), sup, P2b.X(P2b.x1), sup, 'lo d') + K.l(P2b.X(0), inf, P2b.X(P2b.x1), inf, 'lo d')
            + INTK.ejes(K, P2b, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ' }) + pts(K, P2b, a2b, 1, 12) + K.l(P2b.X(v.N), 34, P2b.X(v.N), 204, 'la gr d') + K.t(8, 16, 'aₙ = 3 − 2/n', 's ta', 'start');
        },
        v: { N: 12 }, metas: { N: 7 }, alto: 244,
        manijas: [{ k: 'N', min: 1, max: 12, paso: 1, rot: () => 'N', en: v => [P2b.X(v.N), 224], de: x => P2b.x(x) }],
        lee: v => `$N = ${v.N}$: $|a_N - 3| = ${nm(2 / v.N, 3)}$`,
        dice: v => (v.N === 7 ? 'Eso: desde n = 7 todos quedan a menos de 0.3 de 3.' : v.N < 7 ? 'Después de ese N todavía sale algún término.' : 'Desde antes ya no sale ninguno: busca el primero.') },
        '$\\tfrac{2}{n} < 0.3$ pide $n > 6.7$: $a_6$ está a $0.33$ y sale; desde $N = 7$ ya ninguno sale.')],
    ['Cómo se calcula',
      xpMira('dibujo', 'Para calcular el límite: se **divide** por la potencia mayor, se **pasa a x** para usar L’Hôpital, y $r^n$ tiene su regla.', { dib: calcula, v: { s1: 1, lim: 0, s2: 0, cur: 0, l0: 0, s3: 0, r: 0.7 }, alto: 232 }, [
        ['Para aₙ = (3n² + n)/(n² + 5), divide arriba y abajo por n²: lo que lleva 1/n se va a 0.', { lim: 1 }, '$\\tfrac{3 + 1/n}{1 + 5/n^2} \\to \\tfrac{3}{1} = 3$'],
        ['Con aₙ = ln n / n eso no alcanza. Y aₙ no se deriva: solo existe en los enteros.', { s1: 0, s2: 1 }],
        ['Se pasa a f(x) = ln x / x, con x real: la misma regla, ahora como curva por los puntos.', { cur: 1 }],
        ['L’Hôpital con f: (1/x)/1 = 1/x → 0. Como f(x) → 0, los puntos también.', { l0: 1 }, '$\\lim_{x\\to\\infty} \\tfrac{\\ln x}{x} = \\lim_{x\\to\\infty} \\tfrac{1/x}{1} = 0$'],
        ['Con rⁿ: si |r| < 1, cada término es una fracción del anterior y se encoge hacia 0.', { s2: 0, s3: 1 }, '$|r| < 1 \\Rightarrow r^n \\to 0$'],
        ['Si r = 1 se queda en 1; si r > 1 crece sin tope; si r ≤ −1 salta sin acercarse.', { r: 1.25 }, '$r^n$ converge solo si $-1 < r \\le 1$'],
      ], 'Se divide por la potencia mayor; L’Hôpital se usa con $f(x)$, nunca con $a_n$; y $r^n \\to 0$ si $|r| < 1$.'),
      xpHaz('dibujo', 'Arrastra la línea al límite de $a_n = \\tfrac{5n^2 - 2}{n^2 + 4n}$.', {
        dib: (v, K) => INTK.ejes(K, P3d, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ' }) + pts(K, P3d, a3d, 1, 12) + fila(K, P3d, v.L, 'lo gr d') + K.t(8, 16, 'aₙ = (5n² − 2)/(n² + 4n)', 's ta', 'start'),
        v: { L: 1 }, metas: { L: 5 }, alto: 232,
        manijas: [{ k: 'L', min: 0, max: 8, paso: 0.5, rot: () => 'L', en: v => [P3d.X(12.2), P3d.Y(v.L)], de: (x, y) => P3d.y(y) }],
        lee: v => `Tu nivel: $L = ${v.L}$`,
        dice: v => (v.L === 5 ? 'Eso: al dividir por n² queda (5 − 2/n²)/(1 + 4/n) → 5.' : 'Los primeros puntos engañan: divide arriba y abajo por n² y mira qué queda.') },
        '$\\tfrac{5 - 2/n^2}{1 + 4/n} \\to \\tfrac{5}{1} = 5$, aunque $a_{12}$ apenas va en $3.7$: la sucesión sube despacio.')],
    ['Saltar y apretar',
      xpMira('dibujo', 'Estar acotada **no** basta para converger; pero una sucesión **atrapada** entre dos que van al mismo límite, sí converge.', { dib: aprieta, v: { o1: 1, o2: 0, o3: 0, env: 0, o4: 0, b4: 0 }, alto: 232 }, [
        ['aₙ = (−1)ⁿ salta entre −1 y 1 para siempre. Está acotada, pero no se acerca a ningún número.', {}, '$(-1)^n$ diverge'],
        ['Con (−1)ⁿ·n/(n + 1), los pares se acercan a 1 y los impares a −1. Dos destinos: diverge.', { o1: 0, o2: 1 }],
        ['(−1)ⁿ/n también salta, pero entre −1/n y 1/n, que se cierran sobre 0.', { o2: 0, o3: 1, env: 1 }],
        ['Si bₙ ≤ aₙ ≤ cₙ y las dos cotas van a L, aₙ queda atrapada: también va a L.', {}, '$-\\tfrac{1}{n} \\le \\tfrac{(-1)^n}{n} \\le \\tfrac{1}{n} \\Rightarrow \\tfrac{(-1)^n}{n} \\to 0$'],
        ['2ⁿ/n! = (2/1)(2/2)(2/3)…(2/n): cada factor después del segundo es menor que 1.', { o3: 0, env: 0, o4: 1 }],
        ['Queda 0 < 2ⁿ/n! ≤ 2 · 1 · (2/n) = 4/n, que va a 0. Por compresión, 2ⁿ/n! → 0.', { b4: 1 }, '$0 < \\tfrac{2^n}{n!} \\le \\tfrac{4}{n} \\to 0$'],
      ], 'Oscilar acotada no es converger; si $b_n \\le a_n \\le c_n$ y $b_n, c_n \\to L$, entonces $a_n \\to L$.'),
      xpHaz('dibujo', 'Para $a_n = \\tfrac{\\operatorname{sen} n}{n^2}$, arrastra **c** para que las curvas $\\pm\\tfrac{c}{n^2}$ sean las que salen de $-1 \\le \\operatorname{sen} n \\le 1$.', {
        dib: (v, K) => INTK.ejes(K, P4b, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ' }) + INTK.curva(K, P4b, x => v.c / (x * x), 'lg gr', 0.9, 12.6) + INTK.curva(K, P4b, x => -v.c / (x * x), 'lg gr', 0.9, 12.6)
          + pts(K, P4b, a4b, 1, 12, n => (Math.abs(a4b(n)) > v.c / (n * n) + 1e-12 ? 'ff' : 'fA')) + K.t(8, 16, 'aₙ = sen n / n²', 's ta', 'start'),
        v: { c: 3 }, metas: { c: 1 }, alto: 236,
        manijas: [{ k: 'c', min: 0, max: 3, paso: 0.5, rot: () => 'c', en: v => [P4b.X(1), P4b.Y(v.c)], de: (x, y) => P4b.y(y) }],
        lee: v => `$-\\tfrac{${v.c}}{n^2} \\le a_n \\le \\tfrac{${v.c}}{n^2}$`,
        dice: v => (v.c === 1 ? 'Eso: −1/n² ≤ sen n/n² ≤ 1/n², y las dos cotas van a 0.' : v.c < 1 ? 'Algún término se escapa de las curvas.' : 'Encierra, pero no es la cota que sale de dividir −1 ≤ sen n ≤ 1 por n².') },
        'Dividiendo por $n^2$: $|a_n| \\le \\tfrac{1}{n^2}$, y $\\tfrac{1}{n^2} \\to 0$; por compresión, $a_n \\to 0$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un estanque recibe agua nueva cada día y su sal queda en $c_n = 10 + 40 \\cdot 0.8^n$ mg/L. Arrastra la línea al nivel al que se acerca.', {
        dib: (v, K) => INTK.ejes(K, P5, { dx: 2, dy: 10, etx: 'día', ety: 'mg/L' }) + pts(K, P5, sal, 1, 12) + fila(K, P5, v.L, 'lo gr d') + K.t(8, 16, 'cₙ = 10 + 40 · 0.8ⁿ', 's ta', 'start'),
        v: { L: 50 }, metas: { L: 10 }, alto: 236,
        manijas: [{ k: 'L', min: 0, max: 50, paso: 2, rot: () => 'L', en: v => [P5.X(12.2), P5.Y(v.L)], de: (x, y) => P5.y(y) }],
        lee: v => `Tu nivel: $${v.L}$ mg/L`,
        dice: v => (v.L === 10 ? 'Eso: 0.8ⁿ → 0, así que cₙ → 10 + 40 · 0 = 10.' : 'Los primeros días engañan: mira qué le pasa a 0.8ⁿ cuando n crece.') },
        'Como $|0.8| < 1$, $0.8^n \\to 0$ y $c_n \\to 10$ mg/L: la sal del agua que entra.')],
  ], 'Converge si sus puntos acaban en cualquier banda alrededor del límite; se calcula con reglas, con $f(x)$, con $r^n$ o atrapándola.');
}
;
//#archivo js/explora-int-30.js
// Cálculo Integral · explicación de int-30 «Monotonía y recurrencias» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// los puntos de una sucesión suben o bajan (se ve con la diferencia o el cociente); una sucesión que sube y tiene techo no tiene más
// remedio que acercarse al techo más bajo; en una recurrencia la telaraña se amontona donde la curva corta la diagonal; y despejar
// L = g(L) solo vale cuando ya se sabe que converge. Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const puntos = (K, P, a, n0, n1, cls = 'fa', r = 4) => {
    let h = '';
    for (let n = n0; n <= n1; n++) { const y = a(n); if (Number.isFinite(y) && y >= P.y0 && y <= P.y1) h += K.c(P.X(n), P.Y(y), r, typeof cls === 'function' ? cls(n) : cls); }
    return h;
  };
  // Telaraña de aₙ₊₁ = g(aₙ) desde a₁, con `pasos` (medios pasos redondeados); se corta al salir del cuadro.
  const telarana = (K, P, g, a1, pasos, cls = 'lo gr') => {
    const den = (x, y) => x >= P.x0 && x <= P.x1 && y >= P.y0 && y <= P.y1, pts = [[P.X(a1), P.Y(0)]], seg = Math.round(pasos * 2);
    let x = a1;
    for (let i = 0; i < seg; i++) {
      const y = g(x);
      if (i % 2 === 0) { if (!den(x, y)) break; pts.push([P.X(x), P.Y(y)]); } else { if (!den(y, y)) break; pts.push([P.X(y), P.Y(y)]); x = y; }
    }
    return pts.length > 1 ? K.pl(pts, cls) : '';
  };
  // Término n de aₙ₊₁ = g(aₙ) desde a₁.
  const termino = (g, a1, n) => { let a = a1; for (let i = 1; i < n; i++) a = g(a); return a; };

  // 1 · sube o baja: aₙ = 2n/(n + 1) (diferencia) y bₙ = n·0.7ⁿ (cociente)
  const P1 = INTK.plano({ x0: 0, x1: 8.6, y0: 0, y1: 2.3 }, { x: 34, y: 40, w: 280, h: 172 });
  const a1f = n => 2 * n / (n + 1), b1f = n => n * 0.7 ** n;
  const sube = (v, K) => {
    const nA = Math.round(v.n);
    let h = INTK.ejes(K, P1, { dx: 1, dy: 0.5, etx: 'n', ety: '' })
      + K.f(1 - v.q, K.t(8, 18, 'aₙ = 2n/(n + 1)', 's ta', 'start') + puntos(K, P1, a1f, 1, nA, 'fa'))
      + K.f(v.q, K.t(8, 18, 'bₙ = n·0.7ⁿ', 's ta', 'start') + puntos(K, P1, b1f, 1, 8, n => (v.mark > 0.5 ? (n < 3 ? 'fg' : 'fo') : 'fa')));
    let fl = '';
    for (let n = 1; n < Math.min(nA, 8); n++) fl += K.ar(P1.X(n) + 5, P1.Y(a1f(n)) - 2, P1.X(n + 1) - 6, P1.Y(a1f(n + 1)) + 1, 'lo');
    h += K.f(v.dif * (1 - v.q), fl + K.t(332, 18, 'cada uno sube', 's to', 'end'));
    h += K.f(v.mark, K.t(P1.X(3), P1.Y(b1f(3)) - 12, 'el mayor: b₃', 's to') + K.t(332, 18, 'desde n = 3 baja', 's to', 'end'));
    return h;
  };
  const P1b = INTK.plano({ x0: 0, x1: 10.6, y0: 0, y1: 3.8 }, { x: 34, y: 34, w: 286, h: 178 }), c1 = n => n * n / 1.5 ** n;

  // 2 · acotada y monótona: aₙ = 4 − 3/2ⁿ; y (−1)ⁿ, acotada pero sin límite
  const P2 = INTK.plano({ x0: 0, x1: 8.6, y0: -1.6, y1: 6.6 }, { x: 34, y: 30, w: 270, h: 190 });
  const a2 = n => 4 - 3 / 2 ** n;
  const techo = (v, K) => {
    let h = INTK.ejes(K, P2, { dx: 1, dy: 1, etx: 'n', ety: '' })
      + K.f(1 - v.osc, K.t(8, 18, 'aₙ = 4 − 3/2ⁿ', 's ta', 'start') + puntos(K, P2, a2, 1, Math.round(v.n), 'fa')
        + K.f(v.techo, K.l(P2.X(0.2), P2.Y(v.M), P2.X(8.5), P2.Y(v.M), 'lo gr') + K.t(P2.X(8.5), P2.Y(v.M) - 6, `techo ${nm(v.M, 1)}`, 's to', 'end'))
        + K.f(v.lim, K.t(P2.X(2.5), P2.Y(4) - 8, 'aₙ → 4', 's tg')));
    h += K.f(v.osc, K.t(8, 18, 'cₙ = (−1)ⁿ', 's ta', 'start') + K.l(P2.X(0.2), P2.Y(1), P2.X(8.5), P2.Y(1), 'lm d') + K.l(P2.X(0.2), P2.Y(-1), P2.X(8.5), P2.Y(-1), 'lm d')
      + puntos(K, P2, n => (-1) ** n, 1, 8, 'ff') + K.t(332, 18, 'acotada, sin límite', 's tf', 'end'));
    return h;
  };
  const P2b = INTK.plano({ x0: 0, x1: 9.5, y0: 0, y1: 4.5 }, { x: 34, y: 30, w: 262, h: 190 }), d2 = n => 2 - 1 / (n * n);

  // 3 · recurrencia y telaraña: aₙ₊₁ = aₙ/2 + 2, a₁ = 0
  const P3 = INTK.plano({ x0: -0.3, x1: 5.3, y0: -0.3, y1: 5.3 }, { x: 70, y: 28, w: 196, h: 196 }), g3 = x => x / 2 + 2;
  const diag = (K, P) => K.l(P.X(P.x0), P.Y(P.y0), P.X(P.x1), P.Y(P.y1), 'lm d') + K.t(P.X(P.x1) + 4, P.Y(P.y1) + 12, 'y = x', 's tm', 'start');
  const red = (v, K) => INTK.ejes(K, P3, { dx: 1, dy: 1, etx: 'aₙ', ety: 'aₙ₊₁' }) + K.t(8, 16, 'aₙ₊₁ = aₙ/2 + 2,  a₁ = 0', 's ta', 'start')
    + INTK.curva(K, P3, g3, 'la gr') + K.f(v.diag, diag(K, P3)) + telarana(K, P3, g3, 0, v.k)
    + K.f(v.pts, K.c(P3.X(4), P3.Y(4), 5, 'fo') + K.t(P3.X(4) + 8, P3.Y(4) + 16, 'L = 4', 's to', 'start'));
  const g3b = x => Math.sqrt(x + 6);

  // 4 · primero converger: aₙ₊₁ = 2aₙ − 3
  const P4 = INTK.plano({ x0: 0, x1: 6.6, y0: 0, y1: 21 }, { x: 40, y: 44, w: 270, h: 170 }), g4 = x => 2 * x - 3;
  const despeja = (v, K) => {
    const n = Math.round(v.n);
    let h = INTK.ejes(K, P4, { dx: 1, dy: 5, etx: 'n', ety: '' }) + K.l(P4.X(0.2), P4.Y(3), P4.X(6.5), P4.Y(3), 'lg d') + K.t(P4.X(6.5), P4.Y(3) - 6, 'L = 3', 's tg', 'end')
      + puntos(K, P4, k => termino(g4, v.a1, k), 1, n, 'fa');
    for (let k = 1; k <= n; k++) { const y = termino(g4, v.a1, k); if (y <= 21) h += K.t(P4.X(k) + 7, P4.Y(y) - 6, nm(y, 1), 's tm', 'start'); }
    h += K.f(v.eq, K.t(8, 18, 'L = 2L − 3  →  L = 3', 's ta', 'start')) + K.f(v.tacha, K.t(8, 36, 'pero no hay límite: crece sin cota', 's tf', 'start'))
      + K.f(v.orden, K.t(40, 234, '1) monótona  2) acotada  3) despejar L', 's to', 'start'));
    return h;
  };
  const P4b = INTK.plano({ x0: 0, x1: 6.6, y0: -12, y1: 24 }, { x: 40, y: 26, w: 270, h: 170 });
  const regla = (K, a) => {
    let h = K.l(40, 214, 310, 214, 'lm');
    for (let k = 0; k <= 6; k++) h += K.l(40 + k * 45, 210, 40 + k * 45, 218, 'lm') + K.t(40 + k * 45, 238, String(k), 's tm');
    return h + K.t(8, 218, 'a₁', 's tm', 'start') + K.t(332, 238, `a₁ = ${nm(a)}`, 's ta', 'end');
  };

  // Problema: los árboles del parque
  const P5 = INTK.plano({ x0: 0, x1: 16.4, y0: 0, y1: 850 }, { x: 44, y: 30, w: 256, h: 190 }), g5 = x => 0.9 * x + 50;
  const parque = (v, K) => INTK.ejes(K, P5, { dx: 2, dy: 200, etx: 'n', ety: '' }) + K.t(8, 16, 'Pₙ₊₁ = 0.9·Pₙ + 50,  P₁ = 200', 's ta', 'start')
    + puntos(K, P5, n => termino(g5, 200, n), 1, 15, 'fa', 3.5)
    + K.l(P5.X(0.2), P5.Y(v.L), P5.X(16.2), P5.Y(v.L), 'lo gr d') + K.t(P5.X(0.4), P5.Y(v.L) - 6, `nivel ${v.L}`, 's to', 'start');

  xpLec('int-30', [
    ['Sube o baja',
      xpMira('dibujo', 'Una sucesión es una lista de números: se dibuja como **puntos**, uno por cada $n$.', { dib: sube, v: { n: 0, dif: 0, q: 0, mark: 0 }, alto: 236 }, [
        ['Aquí aₙ = 2n/(n + 1): un punto por cada n = 1, 2, 3… Son puntos sueltos, no una curva.', { n: 7 }],
        ['Si cada término supera al anterior, la sucesión es creciente; si siempre queda abajo, decreciente.', { dif: 1 }],
        ['Para saberlo sin dibujar se resta un término del siguiente. Si da positivo para todo n, sube.', {}, '$a_{n+1} - a_n = \\tfrac{2(n+1)}{n+2} - \\tfrac{2n}{n+1} = \\tfrac{2}{(n+1)(n+2)} > 0$'],
        ['Otra: bₙ = n·0.7ⁿ. Restar es incómodo con potencias; con términos positivos conviene dividir.', { q: 1, dif: 0 }],
        ['Si el cociente del siguiente sobre el actual es menor que 1, el siguiente es más chico.', {}, '$\\tfrac{b_{n+1}}{b_n} = 0.7\\left(1 + \\tfrac{1}{n}\\right) < 1 \\iff n > 2.3$'],
        ['Así bₙ sube hasta b₃ y desde ahí baja siempre: es decreciente a partir de n = 3.', { mark: 1 }],
      ], 'Creciente si $a_{n+1} - a_n > 0$ para todo $n$; con términos positivos también sirve $\\tfrac{a_{n+1}}{a_n} > 1$.'),
      xpHaz('dibujo', 'La sucesión $c_n = \\tfrac{n^2}{1.5^n}$ sube y luego baja. Arrastra **N** al primer $n$ desde el que **baja siempre**.', {
        dib: (v, K) => K.r(P1b.X(v.N - 0.4), P1b.Y(3.8), P1b.X(10.6) - P1b.X(v.N - 0.4), P1b.Y(0) - P1b.Y(3.8), 'fn', 0)
          + INTK.ejes(K, P1b, { dx: 1, dy: 1, etx: 'n', ety: '' }) + K.t(8, 18, 'cₙ = n²/1.5ⁿ', 's ta', 'start') + puntos(K, P1b, c1, 1, 10, 'fa')
          + K.t(332, 18, `n ≥ ${v.N}`, 's tm', 'end'),
        v: { N: 1 }, metas: { N: 5 }, alto: 240,
        manijas: [{ k: 'N', min: 1, max: 10, paso: 1, rot: () => 'N', en: v => [P1b.X(v.N), P1b.Y(0)], de: x => P1b.x(x) }],
        lee: v => `$\\tfrac{c_{${v.N + 1}}}{c_{${v.N}}} = ${nm(c1(v.N + 1) / c1(v.N), 3)}$`,
        dice: v => (v.N === 5 ? 'Eso: el cociente (1 + 1/n)²/1.5 es menor que 1 desde n = 5, y c₅ es el mayor.' : v.N < 5 ? 'Desde ahí todavía hay subidas: compara cada término con el siguiente.' : 'Desde ahí baja, pero ya bajaba antes: busca el primer n.') },
        '$\\tfrac{c_{n+1}}{c_n} = \\tfrac{(1 + 1/n)^2}{1.5}$: en $n = 4$ vale $\\approx 1.04$ y en $n = 5$ vale $0.96$. Baja desde $n = 5$.')],
    ['Con techo',
      xpMira('dibujo', 'Una sucesión que sube **y tiene techo** no tiene más remedio que acercarse a algo.', { dib: techo, v: { n: 0, techo: 0, M: 6, lim: 0, osc: 0 }, alto: 236 }, [
        ['Esta sucesión sube: 2.5, 3.25, 3.63… ¿Sube para siempre o hay algo que la detiene?', { n: 8 }],
        ['Un techo es una cota superior: ningún término lo pasa. El 6 sirve; el 5 también.', { techo: 1, M: 5 }],
        ['El techo más bajo posible es 4: los términos se le acercan tanto como quieras sin pasarlo.', { M: 4 }],
        ['Creciente y con techo: se amontona contra el techo más bajo. Ese es el límite.', { lim: 1 }, '$\\text{creciente y acotada} \\Rightarrow \\text{converge}$'],
        ['Ojo: el techo solo no basta. (−1)ⁿ vive entre −1 y 1 y salta para siempre: acotada, sin límite.', { osc: 1 }],
      ], 'Toda sucesión monótona y acotada converge; una creciente, a su menor cota superior. Acotada sola no basta.'),
      xpHaz('dibujo', 'La sucesión $d_n = 2 - \\tfrac{1}{n^2}$ crece. Baja el techo **M** hasta la **menor** cota superior.', {
        dib: (v, K) => INTK.ejes(K, P2b, { dx: 1, dy: 1, etx: 'n', ety: '' }) + K.t(8, 18, 'dₙ = 2 − 1/n²', 's ta', 'start') + puntos(K, P2b, d2, 1, 8, 'fa')
          + K.l(P2b.X(0.2), P2b.Y(v.M), P2b.X(9.4), P2b.Y(v.M), 'lo gr') + K.t(P2b.X(0.3), P2b.Y(v.M) - 6, `M = ${nm(v.M)}`, 's to', 'start'),
        v: { M: 4 }, metas: { M: 2 }, alto: 240,
        manijas: [{ k: 'M', min: 0, max: 4, paso: 0.5, rot: () => 'M', en: v => [P2b.X(9), P2b.Y(v.M)], de: (x, y) => P2b.y(y) }],
        lee: v => `$M = ${v.M}$`,
        dice: v => (v.M === 2 ? 'Eso: ningún término llega a 2, pero se le acercan tanto como quieras.' : v.M < 2 ? 'Algún término pasa por encima: dₙ se acerca a 2 desde abajo.' : 'Es cota, pero no la menor: puedes bajarla más.') },
        '$d_n = 2 - \\tfrac{1}{n^2} < 2$ siempre, y para $M < 2$ hay un $n$ con $\\tfrac{1}{n^2} < 2 - M$: el techo más bajo es 2.')],
    ['Una regla que se usa a sí misma',
      xpMira('dibujo', 'En una **recurrencia** cada término sale del anterior: $a_{n+1} = g(a_n)$.', { dib: red, v: { diag: 0, k: 0, pts: 0 }, alto: 240 }, [
        ['Aquí aₙ₊₁ = aₙ/2 + 2, empezando en 0: 0, 2, 3, 3.5… Cada término usa el anterior.', {}],
        ['La recta y = x/2 + 2 hace la cuenta, y la diagonal y = x devuelve el resultado al eje.', { diag: 1 }],
        ['Subes a la recta, cruzas a la diagonal y vuelves a subir: es la telaraña. Cada esquina es un término.', { k: 2 }],
        ['Los escalones se achican y se amontonan donde la recta corta la diagonal.', { k: 8 }],
        ['Ahí el término siguiente es igual al anterior: L = L/2 + 2, o sea L = 4.', { pts: 1 }, '$L = \\tfrac{L}{2} + 2 \\Rightarrow L = 4$'],
      ], 'Si $a_{n+1} = g(a_n)$ converge, su límite cumple $L = g(L)$: está donde $y = g(x)$ corta la diagonal.'),
      xpHaz('dibujo', 'La sucesión $a_1 = 1$, $a_{n+1} = \\sqrt{a_n + 6}$ converge. Arrastra **L** por la diagonal hasta donde se amontona la telaraña.', {
        dib: (v, K) => INTK.ejes(K, P3, { dx: 1, dy: 1, etx: 'aₙ', ety: 'aₙ₊₁' }) + K.t(8, 16, 'aₙ₊₁ = √(aₙ + 6),  a₁ = 1', 's ta', 'start')
          + INTK.curva(K, P3, g3b, 'la gr', 0) + diag(K, P3) + telarana(K, P3, g3b, 1, 6),
        v: { L: 5 }, metas: { L: 3 }, alto: 240,
        manijas: [{ k: 'L', min: 0, max: 5, paso: 0.5, rot: () => 'L', en: v => [P3.X(v.L), P3.Y(v.L)], de: (x, y) => (P3.x(x) + P3.y(y)) / 2 }],
        lee: v => `$L = ${v.L}$, $\\sqrt{L + 6} = ${nm(g3b(v.L))}$`,
        dice: v => (v.L === 3 ? 'Eso: √(3 + 6) = 3. Ahí el término siguiente es igual al anterior.' : `√(${nm(v.L)} + 6) = ${nm(g3b(v.L))}, no es igual a L.`) },
        '$L = \\sqrt{L + 6}$ da $L^2 - L - 6 = 0$, o sea $L = 3$ (la raíz $-2$ no sirve: hay una raíz cuadrada).')],
    ['Primero converger, después despejar',
      xpMira('dibujo', 'Despejar $L = g(L)$ es fácil. El peligro es hacerlo **sin saber** si hay límite.', { dib: despeja, v: { eq: 0, n: 0, tacha: 0, a1: 4, orden: 0 }, alto: 244 }, [
        ['Con aₙ₊₁ = 2aₙ − 3, despejar da L = 2L − 3, o sea L = 3. ¿Entonces converge a 3?', { eq: 1 }, '$L = 2L - 3 \\Rightarrow L = 3$'],
        ['Empezando en 4: 4, 5, 7, 11, 19… Se aleja de 3 cada vez más rápido.', { n: 5 }],
        ['L = 3 solo dice: si hubiera límite, sería 3. Pero esta sucesión no tiene límite.', { tacha: 1 }],
        ['Solo empezando en 3 se queda quieta. Cualquier otro inicio se escapa.', { a1: 3, tacha: 0 }],
        ['El orden correcto: probar que es monótona y acotada, y después despejar L.', { orden: 1 }],
      ], 'Despejar $L = g(L)$ solo vale si ya sabes que converge; si no, el número que sale no significa nada.'),
      xpHaz('dibujo', 'Con $a_{n+1} = 2a_n - 3$, arrastra la semilla $a_1$ al único inicio con el que la sucesión **converge**.', {
        dib: (v, K) => {
          let h = INTK.ejes(K, P4b, { dx: 1, dy: 6, etx: 'n', ety: '' }) + K.t(8, 16, 'aₙ₊₁ = 2aₙ − 3', 's ta', 'start') + regla(K, v.a);
          for (let k = 1; k <= 6; k++) { const y = termino(g4, v.a, k); if (y >= P4b.y0 && y <= P4b.y1) h += K.c(P4b.X(k), P4b.Y(y), 4, 'fa'); }
          return h;
        },
        v: { a: 5 }, metas: { a: 3 }, alto: 248,
        manijas: [{ k: 'a', min: 0, max: 6, paso: 0.5, rot: () => 'a₁', en: v => [40 + v.a * 45, 214], de: x => (x - 40) / 45 }],
        lee: v => `$a_1 = ${v.a}$, $a_2 = ${nm(g4(v.a))}$, $a_3 = ${nm(g4(g4(v.a)))}$`,
        dice: v => (v.a === 3 ? 'Eso: 2·3 − 3 = 3. Se queda quieta para siempre.' : v.a > 3 ? 'Arriba de 3 cada término se aleja hacia arriba.' : 'Debajo de 3 cada término cae más y más.') },
        'Solo $a_1 = 3$ da una sucesión constante; con otro inicio, la distancia a 3 se duplica en cada paso.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un parque tiene 200 árboles. Cada año se tala el 10 % y se siembran 50: $P_{n+1} = 0.9\\,P_n + 50$. Arrastra la línea al número de árboles en que se **estabiliza**.', {
        dib: parque, v: { L: 800 }, metas: { L: 500 }, alto: 246,
        manijas: [{ k: 'L', min: 0, max: 800, paso: 50, rot: () => 'L', en: v => [P5.X(15.8), P5.Y(v.L)], de: (x, y) => P5.y(y) }],
        lee: v => `$0.9 \\cdot ${v.L} + 50 = ${nm(g5(v.L))}$`,
        dice: v => (v.L === 500 ? 'Eso: 0.9·500 + 50 = 500. Cada año se talan 50 árboles y se siembran 50.' : `0.9·${v.L} + 50 = ${nm(g5(v.L))}: ese número ${g5(v.L) > v.L ? 'seguiría subiendo' : 'seguiría bajando'}.`) },
        'Crece ($P_{n+1} - P_n = 50 - 0.1P_n > 0$ si $P_n < 500$) y no pasa de 500: converge, y $L = 0.9L + 50$ da $L = 500$.')],
  ], 'Monótona y acotada converge; en $a_{n+1} = g(a_n)$ el límite cumple $L = g(L)$, pero solo después de saber que converge.');
}
;
//#archivo js/explora-int-31.js
// Cálculo Integral · explicación de int-31 «Series geométricas y telescópicas» (spec 2026-12-07-curso-calculo-integral). Intuición
// primero: una serie se suma por tandas (una pila de sumas parciales que se estabiliza o no); la geométrica se estabiliza en
// a/(1 − r) si |r| < 1; un decimal periódico es una geométrica; en una telescópica todo se cancela por parejas; y la armónica no se
// detiene aunque sus términos vayan a 0. Los ejemplos no son los de los ejercicios.
{
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  const fr = (n, d) => { const g = mcd(n, d) || 1; return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`; };

  // 1 · la pila de sumas parciales: aₙ = 3/2ⁿ
  const P1 = INTK.plano({ x0: 0.3, x1: 10.7, y0: 0, y1: 3.6 }, { x: 34, y: 34, w: 280, h: 180 });
  const a1 = n => 3 / 2 ** n, S1 = n => 3 - 3 / 2 ** n;
  const pila = (v, K) => {
    let h = INTK.ejes(K, P1, { dx: 1, dy: 1, etx: 'n', ety: '' });
    const n = Math.round(v.n), w = P1.X(0.6) - P1.X(0);
    for (let k = 1; k <= n; k++) {
      const x = P1.X(k - 0.3);
      h += K.r(x, P1.Y(S1(k - 1)), w, P1.Y(0) - P1.Y(S1(k - 1)), 'fn', 0) + K.r(x, P1.Y(S1(k)), w, P1.Y(S1(k - 1)) - P1.Y(S1(k)), 'fa', 0);
    }
    h += K.t(8, 18, 'Sₙ: una pila con un término más', 's ta', 'start');
    h += K.f(v.lim, K.l(P1.X(0.3), P1.Y(3), P1.X(10.7), P1.Y(3), 'lo gr d') + K.t(P1.X(10.7), P1.Y(3) - 6, 'lím Sₙ = 3', 's to', 'end'));
    h += K.f(v.ceros, [...Array(10)].map((_, i) => K.c(P1.X(i + 1), P1.Y(a1(i + 1)), 3.5, 'fg')).join('') + K.t(332, 34, 'puntos: aₙ → 0', 's tg', 'end'));
    return h;
  };
  // Su práctica: Sₙ = 6n/(2n + 1)
  const P1b = INTK.plano({ x0: 0.3, x1: 8.7, y0: 0, y1: 5 }, { x: 34, y: 30, w: 280, h: 170 });
  const S1b = n => 6 * n / (2 * n + 1);

  // 2 · geométrica a = 3, r = 2/3 (y r = 1.2, que diverge)
  const P2 = INTK.plano({ x0: 0.3, x1: 8.7, y0: 0, y1: 12 }, { x: 34, y: 30, w: 280, h: 186 });
  const geo = (v, K) => {
    let h = INTK.ejes(K, P2, { dx: 1, dy: 3, etx: 'n', ety: '' });
    const n = Math.round(v.n), w = P2.X(0.5) - P2.X(0), pts = [];
    let s = 0;
    for (let k = 1; k <= n; k++) { const t = 3 * (2 / 3) ** (k - 1); s += t; h += K.r(P2.X(k) - w / 2, P2.Y(t), w, P2.Y(0) - P2.Y(t), 'fa', 0); pts.push([P2.X(k), P2.Y(s)]); }
    if (pts.length > 1) h += K.pl(pts, 'lg');
    h += pts.map(q => K.c(q[0], q[1], 4, 'fg')).join('') + K.t(8, 18, 'barras: términos · puntos: Sₙ', 's tm', 'start');
    h += K.f(v.lim, K.l(P2.X(0.3), P2.Y(9), P2.X(8.7), P2.Y(9), 'lo gr d') + K.t(P2.X(8.7), P2.Y(9) - 6, 'a/(1 − r) = 9', 's to', 'end'));
    let d = 0; const dv = [];
    for (let k = 1; k <= 8; k++) { d += 3 * 1.2 ** (k - 1); if (d <= 12) dv.push([P2.X(k), P2.Y(d)]); }
    h += K.f(v.div, K.pl(dv, 'lf gr') + dv.map(q => K.c(q[0], q[1], 4, 'ff')).join('') + K.t(332, 34, 'r = 1.2: se escapa', 's tf', 'end'));
    return h;
  };
  const P2b = INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: 5.5 }, { x: 34, y: 30, w: 280, h: 170 });

  // 2b · decimales periódicos en la recta
  const X2 = x => 34 + x * 272;
  const linea = (K, y, sums, lim, et, cls = 'fa') => K.l(34, y, 306, y, 'lm') + K.t(34, y + 18, '0', 's tm') + K.t(306, y + 18, '1', 's tm')
    + sums.map((s, i) => K.c(X2(s), y, 4 - i * 0.6, cls)).join('') + K.t(8, y - 12, et, 's ta', 'start') + (lim == null ? '' : K.l(X2(lim), y - 9, X2(lim), y + 9, 'lo gr'));
  const decimal = (v, K) => {
    const n = Math.max(1, Math.round(v.n)), s7 = [0.7, 0.77, 0.777].slice(0, n);
    let h = linea(K, 62, s7, v.lim > 0.5 ? 7 / 9 : null, '0.(7) = 7/10 + 7/100 + ⋯');
    h += K.f(v.lim, K.t(X2(7 / 9), 92, '7/9', 's to'));
    h += K.f(v.dos, linea(K, 132, [0.12, 0.1212], 4 / 33, '0.(12) = 12/100 + 12/10⁴ + ⋯', 'fg') + K.t(X2(4 / 33), 162, '4/33', 's to'));
    h += K.f(v.nueve, linea(K, 202, [0.9, 0.99, 0.999], 1, '0.(9) = 9/10 + 9/100 + ⋯', 'fg') + K.t(300, 186, '¡llega a 1!', 's to', 'end'));
    return h;
  };

  // 3 · telescópica 1/(n(n + 1)): arriba +1/n, abajo −1/(n + 1), un lugar corrido
  const XT = j => 40 + j * 44;
  const tele = (v, K) => {
    let h = '';
    for (let j = 0; j < 6; j++) {
      const sobra = j === 0;
      h += K.f(v.fil, K.r(XT(j) - 19, 44, 38, 30, sobra && v.plega > 0.5 ? 'fa' : 'fn', 6) + K.t(XT(j), 64, `+${fr(1, j + 1)}`, 's ta'));
      if (j >= 1) {
        h += K.f(v.fil, K.r(XT(j) - 19, 104, 38, 30, 'fn', 6) + K.t(XT(j), 124, `−${fr(1, j + 1)}`, 's tg'));
        h += K.f(v.canc, K.l(XT(j), 76, XT(j), 102, 'lo gr') + K.t(XT(j) + 8, 92, '0', 's to', 'start'));
      }
    }
    h += K.f(v.fil, K.t(8, 64, '+', 'ta', 'start') + K.t(8, 124, '−', 'tg', 'start') + K.t(XT(5) + 27, 124, '⋯', 'tg'));
    h += K.f(v.plega, K.r(XT(5) + 34, 104, 44, 30, 'ff', 6) + K.t(XT(5) + 56, 124, '−1/(n+1)', 's tf') + K.t(8, 168, 'quedan: el primero (+1) y el último', 's ta', 'start'));
    h += K.f(v.fin, K.t(8, 196, 'Sₙ = 1 − 1/(n + 1) → 1', 's to', 'start'));
    return h + K.t(8, 18, 'aₙ = 1/n − 1/(n + 1)', 's ta', 'start');
  };
  const P3b = INTK.plano({ x0: 0.3, x1: 8.7, y0: 0, y1: 1.5 }, { x: 34, y: 30, w: 280, h: 170 });
  const S3b = n => 1 / 2 - 1 / (n + 2);

  // 4 · la armónica en grupos dobles
  const P4 = INTK.plano({ x0: 0.3, x1: 16.7, y0: 0, y1: 1.15 }, { x: 34, y: 40, w: 280, h: 160 });
  const grupo = n => (n === 1 ? 0 : Math.ceil(Math.log2(n)));
  const armonica = (v, K) => {
    let h = INTK.ejes(K, P4, { dx: 1, dy: 0.5, etx: 'n', ety: '', rotx: x => (x % 4 === 0 || x === 1 ? String(x) : '') });
    const g = Math.round(v.g), w = P4.X(0.7) - P4.X(0);
    for (let n = 1; n <= 16; n++) {
      const j = grupo(n);
      h += K.r(P4.X(n) - w / 2, P4.Y(1 / n), w, P4.Y(0) - P4.Y(1 / n), j <= g && j >= 2 ? (j % 2 ? 'fg' : 'fa') : 'fn', 0);
    }
    for (let j = 2; j <= 4; j++) {
      const lo = 2 ** (j - 1) + 1, hi = 2 ** j, y = 1 / hi;
      h += K.f(g >= j ? 1 : 0, K.l(P4.X(lo) - w / 2, P4.Y(y), P4.X(hi) + w / 2, P4.Y(y), 'lo gr d') + K.t((P4.X(lo) + P4.X(hi)) / 2, P4.Y(y) - 16 - (j === 2 ? 30 : 0), '≥ 1/2', 's to'));
    }
    h += K.t(8, 18, 'barras: 1/n', 's tm', 'start');
    h += K.f(v.cota, K.t(332, 18, 'cada grupo doble: ≥ 1/2', 's to', 'end'));
    h += K.f(v.fin, K.t(332, 36, 'aₙ → 0, pero Σ 1/n = ∞', 's tf', 'end'));
    return h;
  };
  const P4b = INTK.plano({ x0: 0.3, x1: 10.7, y0: 0, y1: 3.2 }, { x: 34, y: 30, w: 200, h: 170 });
  const H = n => { let s = 0; for (let i = 1; i <= n; i++) s += 1 / i; return s; };

  // Problema: el multiplicador del gasto
  const P5 = INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: 45 }, { x: 34, y: 40, w: 196, h: 160 }), Q5 = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: 240 }, { x: 270, y: 30, w: 40, h: 180 });
  const gasto = (v, K) => {
    let h = K.l(34, P5.Y(0), 230, P5.Y(0), 'lm') + K.t(8, 18, 'rondas: 40, 30, 22.5, … millones', 's ta', 'start');
    for (let k = 1; k <= 8; k++) { const t = 40 * 0.75 ** (k - 1); h += K.r(P5.X(k) - 9, P5.Y(t), 18, P5.Y(0) - P5.Y(t), k === 1 ? 'fa' : 'fn', 0) + K.t(P5.X(k), P5.Y(0) + 14, String(k), 's tm'); }
    h += K.t(132, 230, 'ronda', 's tm');
    h += K.r(Q5.X(0), Q5.Y(240), 40, Q5.Y(0) - Q5.Y(240), 'fn', 2) + K.r(Q5.X(0), Q5.Y(v.T), 40, Q5.Y(0) - Q5.Y(v.T), 'fa', 0);
    for (let k = 0; k <= 240; k += 80) h += K.t(Q5.X(0) - 4, Q5.Y(k) + 4, String(k), 's tm', 'end');
    return h + K.t(290, 230, `total: ${v.T}`, 's ta');
  };

  xpLec('int-31', [
    ['Una pila de sumas',
      xpMira('dibujo', 'Una serie suma **infinitos** términos. Se suma por tandas: una pila que crece.', { dib: pila, v: { n: 1, lim: 0, ceros: 0 }, alto: 234 }, [
        ['Una serie suma infinitos términos: a₁ + a₂ + a₃ + ⋯. ¿Cómo se suma algo que no termina?', {}],
        ['Por tandas: S₁ = a₁, S₂ = a₁ + a₂, S₃ = a₁ + a₂ + a₃… Son las sumas parciales.', { n: 3 }, '$S_n = a_1 + a_2 + \\cdots + a_n$'],
        ['Cada suma parcial es una pila con un término más encima.', { n: 6 }],
        ['Aquí los términos se achican tan rápido que la pila se estabiliza cerca de 3.', { n: 10, lim: 1 }],
        ['La suma de la serie es el límite de la pila. Si la pila no se estabiliza, la serie diverge.', {}, '$\\sum_{n=1}^{\\infty} a_n = \\lim_{n\\to\\infty} S_n$'],
        ['Ojo: los términos aₙ van a 0, pero la suma es 3. El límite de aₙ no es la suma.', { ceros: 1 }],
      ], 'La suma de una serie es el límite de sus sumas parciales $S_n$; si no existe, la serie diverge.'),
      xpHaz('dibujo', 'Las sumas parciales de una serie son $S_n = \\tfrac{6n}{2n+1}$. Elige el **valor de la serie**.', {
        dib: (v, K) => {
          let h = INTK.ejes(K, P1b, { dx: 1, dy: 1, etx: 'n', ety: '' });
          for (let n = 1; n <= 8; n++) h += K.c(P1b.X(n), P1b.Y(S1b(n)), 4, 'fa');
          return h + K.l(P1b.X(0.3), P1b.Y(v.L), P1b.X(8.7), P1b.Y(v.L), 'lo gr d') + K.t(332, 18, `tu valor: ${v.L}`, 's ta', 'end') + K.t(8, 18, 'puntos: Sₙ', 's tm', 'start');
        },
        v: { L: 0 }, metas: { L: 3 }, alto: 236,
        manijas: [{ k: 'L', min: 0, max: 5, paso: 0.5, et: 'valor de la serie' }],
        lee: v => `Tu valor: $${v.L}$`,
        dice: v => (v.L === 3 ? 'Eso: 6n/(2n + 1) se acerca a 6/2 = 3.' : v.L === 0 ? 'Cero sería el límite de los términos, no de la pila.' : 'Mira hacia dónde va Sₙ cuando n es muy grande.') },
        '$\\lim_{n\\to\\infty} \\tfrac{6n}{2n+1} = \\tfrac{6}{2} = 3$: la serie suma 3.')],
    ['Series geométricas',
      xpMira('dibujo', 'En una geométrica cada término es el anterior **por la misma razón**.', { dib: geo, v: { n: 1, lim: 0, div: 0 }, alto: 240 }, [
        ['Cada término es el anterior por la misma razón r. Aquí a = 3 y r = 2/3.', { n: 4 }, '$3 + 2 + \\tfrac{4}{3} + \\tfrac{8}{9} + \\cdots$'],
        ['La pila Sₙ sube, pero cada vez menos: los términos se achican.', { n: 8 }],
        ['Truco: Sₙ − r·Sₙ deja solo el primero y el último. Así sale una fórmula para Sₙ.', {}, '$S_n = \\tfrac{a(1 - r^n)}{1 - r}$'],
        ['Si |r| < 1, rⁿ → 0 y la pila se acerca a a/(1 − r). Aquí: 3/(1/3) = 9.', { lim: 1 }, '$\\sum_{n=1}^{\\infty} a r^{n-1} = \\tfrac{a}{1-r}$'],
        ['Si |r| ≥ 1 los términos no se achican: con r = 1.2 la pila se escapa. Diverge.', { div: 1 }],
        ['Y a es el primer término que aparece: en Σ desde n = 2 de 5·(1/2)ⁿ, a = 5/4, no 5.', { div: 0 }, '$\\sum_{n=2}^{\\infty} 5\\left(\\tfrac{1}{2}\\right)^{n} = \\tfrac{5/4}{1 - 1/2} = \\tfrac{5}{2}$'],
      ], 'Si $|r| < 1$, la geométrica suma $\\tfrac{a}{1-r}$, con $a$ el primer término; si $|r| \\ge 1$, diverge.'),
      xpHaz('dibujo', 'Con razón $r = \\tfrac{3}{4}$, ¿qué primer término $a$ hace que la serie **sume 8**? Arrastra la primera barra.', {
        dib: (v, K) => {
          let h = INTK.ejes(K, P2b, { dx: 1, dy: 1, etx: 'n', ety: '' });
          for (let k = 1; k <= 8; k++) { const t = v.a * 0.75 ** (k - 1); h += K.r(P2b.X(k) - 9, P2b.Y(t), 18, P2b.Y(0) - P2b.Y(t), k === 1 ? 'fa' : 'fn', 0); }
          return h + K.t(332, 18, 'meta: que la serie sume 8', 's ta', 'end');
        },
        v: { a: 4 }, metas: { a: 2 }, alto: 236,
        manijas: [{ k: 'a', min: 0.5, max: 5, paso: 0.5, rot: () => 'a', en: v => [P2b.X(1), P2b.Y(v.a)], de: (x, y) => P2b.y(y) }],
        lee: v => `$a = ${v.a}$: $\\tfrac{${v.a}}{1 - 3/4} = ${v.a * 4}$`,
        dice: v => (v.a === 2 ? 'Eso: 2/(1 − 3/4) = 2/(1/4) = 8.' : `Con a = ${v.a} la serie suma ${v.a}/(1/4) = ${v.a * 4}; la meta es 8.`) },
        '$\\tfrac{a}{1 - 3/4} = 8$ da $a = 8 \\cdot \\tfrac{1}{4} = 2$.'),
      xpMira('dibujo', 'Un decimal que se repite es una **geométrica** escondida.', { dib: decimal, v: { n: 1, lim: 0, dos: 0, nueve: 0 }, alto: 226 }, [
        ['0.777… es 0.7 + 0.07 + 0.007 + ⋯: cada término es el anterior entre 10.', {}],
        ['Las sumas parciales 0.7, 0.77, 0.777… se apiñan cerca de un punto.', { n: 3 }],
        ['Es geométrica con a = 7/10 y r = 1/10: suma (7/10)/(9/10) = 7/9.', { lim: 1 }, '$0.\\overline{7} = \\tfrac{7/10}{1 - 1/10} = \\tfrac{7}{9}$'],
        ['Con un bloque de dos cifras, cada bloque se corre dos lugares: r = 1/100.', { dos: 1 }, '$0.\\overline{12} = \\tfrac{12/100}{1 - 1/100} = \\tfrac{12}{99} = \\tfrac{4}{33}$'],
        ['Y 0.999… es (9/10)/(9/10) = 1: no es «casi 1», es exactamente 1.', { nueve: 1 }, '$0.\\overline{9} = 1$'],
      ], 'Un decimal periódico es una geométrica: $a$ es el primer bloque y $r$ corre tantas cifras como tiene el bloque.'),
      xpHaz('dibujo', '$0.8333\\ldots = 0.8 + 0.03 + 0.003 + \\cdots$. Arrastra el punto hasta la **fracción** que es (la recta va en doceavos).', {
        dib: (v, K) => {
          let h = K.l(34, 120, 306, 120, 'lm');
          for (let k = 0; k <= 12; k++) h += K.l(X2(k / 12), 114, X2(k / 12), 126, 'lm');
          for (const [k, s] of [[0, '0'], [3, '1/4'], [6, '1/2'], [9, '3/4'], [12, '1']]) h += K.t(X2(k / 12), 146, s, 's tm');
          return h + K.l(X2(0), 120, X2(v.k / 12), 120, 'la gr') + K.t(8, 30, '0.8333… = 0.8 + 0.03 + 0.003 + ⋯', 's ta', 'start') + K.t(332, 70, `${fr(v.k, 12)}`, 's ta', 'end');
        },
        v: { k: 6 }, metas: { k: 10 }, alto: 170,
        manijas: [{ k: 'k', min: 0, max: 12, paso: 1, rot: () => '•', en: v => [X2(v.k / 12), 120], de: x => (x - 34) / 272 * 12 }],
        lee: v => `$\\tfrac{${v.k}}{12}$`,
        dice: v => (v.k === 10 ? 'Eso: 8/10 + (3/100)/(9/10) = 8/10 + 1/30 = 25/30 = 5/6.' : 'Separa 0.8 y suma la geométrica 0.03 + 0.003 + ⋯ con a = 3/100.') },
        '$\\tfrac{8}{10} + \\tfrac{3/100}{1 - 1/10} = \\tfrac{8}{10} + \\tfrac{1}{30} = \\tfrac{25}{30} = \\tfrac{5}{6} = \\tfrac{10}{12}$.')],
    ['Telescópicas',
      xpMira('dibujo', 'Si cada término es una **resta**, en la suma casi todo se cancela.', { dib: tele, v: { fil: 0, canc: 0, plega: 0, fin: 0 }, alto: 210 }, [
        ['El término 1/(n(n + 1)) se parte en fracciones parciales: una resta de dos fracciones.', {}, '$\\tfrac{1}{n(n+1)} = \\tfrac{1}{n} - \\tfrac{1}{n+1}$'],
        ['Escribe la suma así: arriba los positivos, abajo los negativos de cada término.', { fil: 1 }],
        ['Cada −1/k queda bajo el +1/k del término siguiente: se cancelan por parejas.', { canc: 1 }],
        ['Como un catalejo que se pliega: de Sₙ solo quedan el primero y el último.', { plega: 1 }, '$S_n = 1 - \\tfrac{1}{n+1}$'],
        ['Cuando n crece, 1/(n + 1) → 0: la serie suma 1.', { fin: 1 }, '$\\sum_{n=1}^{\\infty} \\tfrac{1}{n(n+1)} = 1$'],
      ], 'En una telescópica se parte el término en fracciones parciales; en $S_n$ todo se cancela menos los extremos.'),
      xpHaz('dibujo', 'La serie $\\sum_{n=1}^{\\infty} \\tfrac{1}{(n+1)(n+2)} = \\sum \\left(\\tfrac{1}{n+1} - \\tfrac{1}{n+2}\\right)$. Elige su **suma**.', {
        dib: (v, K) => {
          let h = INTK.ejes(K, P3b, { dx: 1, dy: 0.5, etx: 'n', ety: '' });
          for (let n = 1; n <= 8; n++) h += K.c(P3b.X(n), P3b.Y(S3b(n)), 4, 'fa');
          return h + K.l(P3b.X(0.3), P3b.Y(v.L), P3b.X(8.7), P3b.Y(v.L), 'lo gr d') + K.t(332, 18, `tu suma: ${v.L}`, 's ta', 'end') + K.t(8, 18, 'puntos: Sₙ', 's tm', 'start');
        },
        v: { L: 1.5 }, metas: { L: 0.5 }, alto: 236,
        manijas: [{ k: 'L', min: 0, max: 1.5, paso: 0.25, et: 'suma de la serie' }],
        lee: v => `Tu suma: $${v.L}$`,
        dice: v => (v.L === 0.5 ? 'Eso: sobrevive el primer positivo, 1/2; el último negativo va a 0.' : v.L === 1 ? 'El primer positivo es 1/2, no 1: la serie empieza en 1/(2·3).' : 'Escribe los primeros términos y mira cuál queda sin pareja.') },
        '$S_n = \\tfrac{1}{2} - \\tfrac{1}{n+2} \\to \\tfrac{1}{2}$.')],
    ['La armónica no se detiene',
      xpMira('dibujo', 'Que los términos vayan a 0 **no basta**: la armónica lo muestra.', { dib: armonica, v: { g: 1, cota: 0, fin: 0 }, alto: 226 }, [
        ['1 + 1/2 + 1/3 + 1/4 + ⋯: los términos van a 0. ¿La pila se estabiliza?', {}],
        ['Agrupa: 1/3 + 1/4 es al menos 1/4 + 1/4 = 1/2.', { g: 2 }],
        ['De 1/5 a 1/8 hay cuatro términos, cada uno ≥ 1/8: suman al menos 1/2.', { g: 3 }],
        ['Cada grupo doble aporta al menos 1/2: con k grupos la pila pasa de 1 + k/2.', { g: 4, cota: 1 }, '$S_{2^k} \\ge 1 + \\tfrac{k}{2}$'],
        ['Eso crece sin tope: la armónica diverge. Muy despacio: para pasar de 10 hacen falta 12 367 términos.', {}],
        ['Lección: que aₙ → 0 no basta para que una serie converja.', { fin: 1 }, '$\\tfrac{1}{n} \\to 0$, pero $\\sum \\tfrac{1}{n} = \\infty$'],
      ], 'La armónica $\\sum \\tfrac{1}{n}$ diverge: cada grupo doble aporta al menos $\\tfrac{1}{2}$, aunque $\\tfrac{1}{n} \\to 0$.'),
      xpHaz('dibujo', 'Suma términos de la armónica $1 + \\tfrac{1}{2} + \\tfrac{1}{3} + \\cdots$ hasta que la pila pase **por primera vez** de 2.', {
        dib: (v, K) => {
          let h = INTK.ejes(K, P4b, { dx: 1, dy: 1, etx: 'n', ety: '' });
          for (let k = 1; k <= 10; k++) h += K.r(P4b.X(k) - 7, P4b.Y(1 / k), 14, P4b.Y(0) - P4b.Y(1 / k), k <= v.n ? 'fa' : 'fn', 0);
          const Y = y => P4b.Y(y), s = H(v.n);
          h += K.r(268, Y(Math.min(s, 3.2)), 36, Y(0) - Y(Math.min(s, 3.2)), 'fa', 0) + K.l(260, Y(2), 312, Y(2), 'lo gr d') + K.t(312, Y(2) - 5, 'meta 2', 's to', 'end');
          return h + K.t(286, 222, `${v.n} términos`, 's tm') + K.t(8, 18, 'barras: 1/n · columna: la pila', 's tm', 'start');
        },
        v: { n: 1 }, metas: { n: 4 }, alto: 232,
        manijas: [{ k: 'n', min: 1, max: 10, paso: 1, et: 'términos sumados' }],
        lee: v => `$S_{${v.n}} \\approx ${Math.round(H(v.n) * 100) / 100}$`,
        dice: v => (v.n === 4 ? 'Eso: 1 + 1/2 + 1/3 + 1/4 ≈ 2.08; con tres términos era 1.83.' : v.n < 4 ? 'Todavía no llega a 2: agrega términos.' : 'Ya pasó de 2, pero antes ya había pasado: busca el primero.') },
        '$S_3 = 1 + \\tfrac{1}{2} + \\tfrac{1}{3} \\approx 1.83$ y $S_4 \\approx 2.08$: pasa de 2 con 4 términos. Para pasar de 3 ya hacen falta 11.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un pueblo recibe 40 millones. Cada quien gasta en el pueblo el 75 % de lo que recibe. Arrastra la barra hasta el **total** que circula.', {
        dib: gasto, v: { T: 40 }, metas: { T: 160 }, alto: 240,
        manijas: [{ k: 'T', min: 0, max: 240, paso: 10, rot: () => 'T', en: v => [290, Q5.Y(v.T)], de: (x, y) => Q5.y(y) }],
        lee: v => `Tu total: $${v.T}$ millones`,
        dice: v => (v.T === 160 ? 'Eso: 40/(1 − 0.75) = 40/0.25 = 160 millones.' : v.T === 40 ? 'Eso es solo la primera ronda: el dinero sigue dando vueltas.' : 'Cada ronda es la anterior por 0.75: suma la geométrica 40 + 30 + 22.5 + ⋯.') },
        '$40 + 30 + 22.5 + \\cdots = \\tfrac{40}{1 - 0.75} = \\tfrac{40}{0.25} = 160$ millones: cuatro veces la inversión.')],
  ], 'Una serie vale el límite de sus sumas parciales: la geométrica, $\\tfrac{a}{1-r}$ si $|r| < 1$; la armónica, infinito.');
}
;
//#archivo js/explora-int-32.js
// Cálculo Integral · explicación de int-32 «Divergencia y prueba de la integral» (spec 2026-12-07-curso-calculo-integral).
// Intuición primero: si los términos no se achican hasta 0 la suma no se detiene (y al revés no vale: la armónica); los términos
// como rectángulos de ancho 1 quedan bajo o sobre la curva, y por eso serie e integral van juntas; las series p y el residuo.
// Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const tx = (v, d = 4) => String(Math.round(v * 10 ** d) / 10 ** d);
  const H = n => { let s = 0; for (let k = 1; k <= n; k++) s += 1 / k; return s; };

  // 1 · si los términos no bajan a 0
  const P1 = INTK.plano({ x0: 0, x1: 12.6, y0: 0, y1: 2.4 }, { x: 34, y: 30, w: 206, h: 160 }), B1 = { x: 276, y: 30, w: 36, h: 160 };
  const t1 = (h, n) => (h ? 1 / n : (2 * n + 1) / (n + 1));
  const pila = (v, K) => {
    const h = v.h > 0.5, n = Math.max(1, Math.round(v.n)), top = h ? 4 : 24, Q = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: top }, B1);
    let s = INTK.ejes(K, P1, { dx: 2, dy: 0.5, etx: 'n', ety: 'aₙ' });
    s += K.f(v.lim, K.l(P1.X(0), P1.Y(2), P1.X(P1.x1), P1.Y(2), 'lo gr d') + K.t(P1.X(P1.x1), P1.Y(2) - 6, 'aₙ → 2', 's to', 'end'));
    const blq = k => (k < 2 ? 0 : Math.ceil(Math.log2(k)));
    for (let k = 1; k <= n; k++) s += K.c(P1.X(k), P1.Y(t1(h, k)), 4, h && v.blk > 0.5 && blq(k) % 2 ? 'fg' : 'fa');
    s += K.t(8, 16, h ? 'aₙ = 1/n' : 'aₙ = (2n + 1)/(n + 1)', 's ta', 'start');
    let S = 0; for (let k = 1; k <= n; k++) S += t1(h, k);
    s += K.f(v.s, K.r(B1.x, B1.y, B1.w, B1.h, 'fn', 2) + K.r(B1.x, Q.Y(S), B1.w, Q.Y(0) - Q.Y(S), 'fa', 0)
      + K.t(B1.x + B1.w / 2, B1.y + B1.h + 16, `S${n === 12 ? '₁₂' : 'ₙ'} = ${nm(S, 1)}`, 's ta') + K.t(B1.x - 4, B1.y + 10, nm(top), 's tm', 'end'));
    s += K.f(h ? v.blk : 0, K.t(240, 16, 'cada bloque ≥ 1/2', 's tg', 'end'));
    return s;
  };
  const P1b = INTK.plano({ x0: 0, x1: 13.4, y0: 0, y1: 3.2 }, { x: 34, y: 30, w: 270, h: 170 });
  const t1b = n => (5 * n - 1) / (2 * n);

  // 2 · rectángulos contra la curva: f(x) = x^(−1.5)
  const f2 = x => x ** -1.5, P2 = INTK.plano({ x0: 0, x1: 7.5, y0: 0, y1: 1.15 }, { x: 34, y: 30, w: 280, h: 170 });
  const encaje = (v, K) => {
    let s = INTK.ejes(K, P2, { dx: 1, dy: 0.5, ety: '' }) + K.f(v.ar, INTK.area(K, P2, f2, 1, P2.x1, 'fn'))
      + K.f(v.o, INTK.rects(K, P2, f2, 1, 7, 6, 'izq', 'fg')) + K.f(v.u, INTK.rects(K, P2, f2, 1, 7, 6, 'der', 'fa'))
      + INTK.curva(K, P2, f2, v.dec > 0.5 ? 'lo gr' : 'la gr', 0.95, P2.x1);
    for (let n = 1; n <= 7; n++) s += K.c(P2.X(n), P2.Y(f2(n)), 4, 'fa');
    s += K.t(332, 16, 'f(x) = x^(−1.5),  aₙ = f(n)', 's ta', 'end');
    s += K.f(v.o, K.t(P2.X(3.4), P2.Y(0.62), 'encima: a₁, a₂, …', 's tg', 'start')) + K.f(v.u, K.t(P2.X(3.4), P2.Y(0.46), 'debajo: a₂, a₃, …', 's ta', 'start'));
    s += K.f(v.c, K.t(P2.X(3.4), P2.Y(0.3), 'suma ≤ 1 + 2 = 3', 's to', 'start'));
    return s;
  };
  const f2b = x => x * x * Math.exp(-x), P2b = INTK.plano({ x0: 0, x1: 8.5, y0: 0, y1: 0.62 }, { x: 34, y: 30, w: 280, h: 170 });

  // 3 · series p y el residuo
  const P3 = INTK.plano({ x0: 0, x1: 12.6, y0: 0, y1: 1.1 }, { x: 34, y: 30, w: 280, h: 170 });
  const seriep = (v, K) => {
    const F = x => x ** -v.p, N = Math.round(v.N);
    let s = INTK.ejes(K, P3, { dx: 2, dy: 0.5, etx: 'n', ety: '' }) + K.f(1 - v.tail, INTK.area(K, P3, F, 1, P3.x1, 'fn'))
      + K.f(v.tail, INTK.rects(K, P3, F, 0, N, N, 'der', 'fg') + INTK.rects(K, P3, F, N, 12, 12 - N, 'der', 'fa'))
      + K.f(v.ar, INTK.area(K, P3, F, N, P3.x1, 'fn') + K.l(P3.X(N), P3.Y(0), P3.X(N), P3.Y(F(N)), 'lo gr d'))
      + INTK.curva(K, P3, F, 'la gr', 1, P3.x1);
    for (let n = 1; n <= 12; n++) s += K.c(P3.X(n), P3.Y(Math.min(F(n), P3.y1)), 3.5, 'fa');
    let S = 0; for (let n = 1; n <= 12; n++) S += F(n);
    s += K.t(8, 16, `p = ${nm(v.p, 1)}:  S₁₂ = ${nm(S)}`, 's ta', 'start');
    s += K.f(v.tail, K.t(332, 34,`sumado hasta N = ${N}; lo que falta: R${N === 4 ? '₄' : '_N'}`, 's tg', 'end'));
    return s;
  };
  const P3b = INTK.plano({ x0: 0, x1: 13, y0: 0, y1: 0.07 }, { x: 34, y: 30, w: 280, h: 170 }), f3b = x => x ** -4;

  // Problema: bloques apilados sobre el borde de una mesa
  const X0 = 110, U = 70, YB = 204;
  const bloques = (v, K) => {
    const n = Math.round(v.n), bh = Math.min(12, 168 / n);
    let s = K.r(10, YB, X0 - 10, 14, 'fn', 0) + K.l(X0, YB, X0, YB + 14, 'lm');
    let der = X0 + U * H(n) / 2;
    for (let i = 1; i <= n; i++) {
      let r = X0; for (let j = i; j <= n; j++) r += U / (2 * j);
      s += K.r(r - U, YB - (n - i + 1) * bh, U, bh - 1, i % 2 ? 'fa' : 'fg', 1);
    }
    s += K.l(X0 + U * 1.5, 24, X0 + U * 1.5, YB + 14, 'lo d') + K.t(X0 + U * 1.5 + 4, 34, '1.5 m', 's to', 'start');
    s += K.l(X0, YB + 24, der, YB + 24, 'la gr') + K.t(der + 6, YB + 28, `saliente ${nm(H(n) / 2)} m`, 's ta', 'start');
    return s + K.t(8, 16, `${n} bloque${n > 1 ? 's' : ''} de 1 m`, 's ta', 'start');
  };

  xpLec('int-32', [
    ['Si los términos no bajan a 0',
      xpMira('dibujo', 'Una serie suma **infinitos** términos. Si no se achican hasta 0, la suma no se detiene.', { dib: pila, v: { n: 1, lim: 0, s: 0, h: 0, blk: 0 }, alto: 226 }, [
        ['Una serie suma infinitos términos. Aquí cada término es aₙ = (2n + 1)/(n + 1).', { n: 4 }],
        ['Los puntos se apilan cerca de 2, no de 0: cada término aporta casi 2.', { n: 12, lim: 1 }],
        ['Entonces la suma parcial crece unos 2 por paso: la pila no se detiene nunca.', { s: 1 }, '$S_n \\approx 2n \\to \\infty$'],
        ['Es la prueba del término: si los términos no tienden a 0, la serie diverge.', { lim: 0 }, '$\\lim a_n \\ne 0 \\ \\Rightarrow\\ \\sum a_n \\text{ diverge}$'],
        ['Al revés no vale. En la armónica, aₙ = 1/n sí baja a 0… y la pila sigue subiendo.', { h: 1 }],
        ['En bloques: 1/3 + 1/4 pasa de 1/2, y 1/5 + … + 1/8 también. Siempre cabe otro medio.', { blk: 1 }, '$\\tfrac13 + \\tfrac14 > \\tfrac12,\\quad \\tfrac15 + \\dots + \\tfrac18 > \\tfrac12$'],
      ], 'Si $a_n \\not\\to 0$, $\\sum a_n$ diverge. Pero $a_n \\to 0$ no basta para converger: la armónica diverge.'),
      xpHaz('dibujo', 'Arrastra **L** a la altura a la que se acercan los términos de $a_n = \\tfrac{5n - 1}{2n}$. ¿Puede converger la serie?', {
        dib: (v, K) => {
          let s = INTK.ejes(K, P1b, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ' }) + K.l(P1b.X(0), P1b.Y(v.L), P1b.X(P1b.x1), P1b.Y(v.L), 'lg gr d');
          for (let n = 1; n <= 12; n++) s += K.c(P1b.X(n), P1b.Y(t1b(n)), 4, 'fa');
          return s + K.t(8, 16, 'aₙ = (5n − 1)/(2n)', 's ta', 'start');
        },
        v: { L: 0 }, metas: { L: 2.5 }, alto: 236,
        manijas: [{ k: 'L', min: 0, max: 3, paso: 0.5, rot: () => 'L', en: v => [P1b.X(13), P1b.Y(v.L)], de: (x, y) => P1b.y(y) }],
        lee: v => `$L = ${v.L}$`,
        dice: v => (v.L === 2.5 ? 'Eso: los términos van a 2.5, no a 0, así que la serie diverge.' : 'Divide arriba y abajo entre n: ¿a qué se acerca cada término?') },
        '$\\tfrac{5n - 1}{2n} = \\tfrac{5}{2} - \\tfrac{1}{2n} \\to 2.5 \\ne 0$: la serie diverge por la prueba del término.')],
    ['Rectángulos contra la curva',
      xpMira('dibujo', 'Cada término es un **rectángulo** de ancho 1. Comparado con la curva, la serie y la integral van juntas.', { dib: encaje, v: { o: 0, u: 0, ar: 0, c: 0, dec: 0 }, alto: 226 }, [
        ['Los términos aₙ = 1/n^1.5 son las alturas de la curva f(x) = x^(−1.5) en los enteros.', {}],
        ['Cada aₙ es un rectángulo de ancho 1 y área aₙ. Pegado a la derecha de n, queda encima de la curva.', { o: 1 }, '$\\int_1^{\\infty} f\\,dx \\le \\sum_{n=1}^{\\infty} a_n$'],
        ['Pegado a la izquierda de n, como f baja, queda debajo: desde a₂ todo cabe bajo la curva.', { o: 0, u: 1 }, '$\\sum_{n=2}^{\\infty} a_n \\le \\int_1^{\\infty} f\\,dx$'],
        ['Quedan amarradas: si la integral es finita, la serie también; si crece sin fin, la serie igual.', { ar: 1 }],
        ['Aquí la integral vale 2: la serie converge y suma menos de a₁ + 2 = 3.', { c: 1 }, '$\\sum a_n \\le 1 + 2 = 3$'],
        ['Ojo: los rectángulos solo encajan si f es positiva y decreciente desde donde se empieza.', { c: 0, dec: 1 }],
      ], 'Si $f$ es positiva, continua y decreciente con $a_n = f(n)$, $\\sum a_n$ y $\\int_1^{\\infty} f\\,dx$ convergen o divergen juntas.'),
      xpHaz('dibujo', 'Para $\\sum n^2 e^{-n}$, con $f(x) = x^2 e^{-x}$, arrastra **m** al menor entero desde el que $f$ es decreciente.', {
        dib: (v, K) => {
          let s = INTK.ejes(K, P2b, { dx: 1, dy: 0.2, ety: '' }) + INTK.area(K, P2b, f2b, v.m, P2b.x1, 'fn') + K.l(P2b.X(v.m), P2b.Y(0), P2b.X(v.m), P2b.Y(P2b.y1), 'lg gr d')
            + INTK.curva(K, P2b, f2b, 'la gr', 0, P2b.x1);
          for (let n = 1; n <= 8; n++) s += K.c(P2b.X(n), P2b.Y(f2b(n)), 4, 'fa');
          return s + K.t(332, 16, 'f(x) = x² e^(−x)', 's ta', 'end');
        },
        v: { m: 6 }, metas: { m: 2 }, alto: 236,
        manijas: [{ k: 'm', min: 1, max: 6, paso: 1, rot: () => 'm', en: v => [P2b.X(v.m), P2b.Y(0)], de: x => P2b.x(x) }],
        lee: v => `$m = ${v.m}$`,
        dice: v => (v.m === 2 ? 'Eso: la cima está en x = 2 y desde ahí la curva solo baja.' : v.m < 2 ? 'Entre 1 y 2 la curva todavía sube: desde ahí no es decreciente.' : 'Desde ahí también baja, pero hay un entero menor que sirve.') },
        '$f\'(x) = x e^{-x}(2 - x) < 0$ para $x > 2$: la prueba se aplica desde $n = 2$, y los primeros términos no cambian si converge.')],
    ['Series p y el residuo',
      xpMira('dibujo', 'Con $f(x) = \\tfrac{1}{x^p}$ sale la **serie p**. Y la misma curva dice cuánto falta al cortar la suma.', { dib: seriep, v: { p: 1.5, N: 4, tail: 0, ar: 0 }, alto: 226 }, [
        ['La curva f(x) = 1/xᵖ da la serie p. Su integral de 1 a ∞ es finita solo si p > 1.', { p: 2 }, '$\\sum \\tfrac{1}{n^p} \\text{ converge} \\iff p > 1$'],
        ['Con p = 1/2 los términos bajan muy despacio y el área no tiene techo: la serie diverge.', { p: 0.5 }],
        ['Con p = 1 tampoco alcanza: es la armónica, justo en el borde, y diverge.', { p: 1 }],
        ['Con p = 2 bajan rápido y el área es finita: converge. Y √n/n³ = 1/n^2.5 también es serie p.', { p: 2 }],
        ['Si se suma hasta N, lo que falta es el residuo: los rectángulos después de N.', { tail: 1 }, '$R_N = a_{N+1} + a_{N+2} + \\dots$'],
        ['Esos rectángulos caben bajo la curva desde N: el residuo no pasa de esa integral.', { ar: 1 }, '$R_N \\le \\int_N^{\\infty} f(x)\\,dx = \\tfrac{1}{4}$'],
      ], 'La serie $p$ converge si y solo si $p > 1$, y $\\int_{N+1}^{\\infty} f \\le R_N \\le \\int_N^{\\infty} f$.'),
      xpHaz('dibujo', 'Se suma $\\sum \\tfrac{1}{n^4}$ hasta $N$. Arrastra **N** al menor valor con el que la cota $\\int_N^{\\infty} \\tfrac{dx}{x^4}$ no pasa de 0.001.', {
        dib: (v, K) => {
          const b = 1 / (3 * v.N ** 3);
          return INTK.ejes(K, P3b, { dx: 2, dy: 0.02, etx: 'n', ety: '' }) + INTK.rects(K, P3b, f3b, 0, v.N, v.N, 'der', 'fg') + INTK.area(K, P3b, f3b, v.N, P3b.x1, 'fn')
            + INTK.rects(K, P3b, f3b, v.N, 13, 13 - v.N, 'der', 'fa') + INTK.curva(K, P3b, f3b, 'la gr', 1.5, P3b.x1)
            + K.t(332, 16, `cota: 1/(3N³) = ${tx(b, 5)}`, `s ${b <= 0.001 ? 'to' : 'tf'}`, 'end');
        },
        v: { N: 1 }, metas: { N: 7 }, alto: 236,
        manijas: [{ k: 'N', min: 1, max: 12, paso: 1, rot: () => 'N', en: v => [P3b.X(v.N), P3b.Y(0)], de: x => P3b.x(x) }],
        lee: v => `$N = ${v.N}$: $\\int_{${v.N}}^{\\infty} \\tfrac{dx}{x^4} = ${tx(1 / (3 * v.N ** 3), 5)}$`,
        dice: v => (v.N === 7 ? 'Eso: 1/(3·343) ≈ 0.00097, ya no pasa de 0.001.' : v.N < 7 ? 'La cota todavía pasa de 0.001: suma más términos.' : 'Sirve, pero con menos términos ya alcanza.') },
        'La cota es $\\tfrac{1}{3N^3}$: con $N = 6$ da $0.0015$ y con $N = 7$, $\\tfrac{1}{1029} \\approx 0.00097$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Con $n$ bloques de 1 m apilados en una mesa, el saliente es $\\tfrac{1}{2}\\big(1 + \\tfrac12 + \\dots + \\tfrac1n\\big)$. Busca el menor $n$ que pase 1.5 m.', {
        dib: bloques, v: { n: 1 }, metas: { n: 11 }, alto: 246,
        manijas: [{ k: 'n', min: 1, max: 16, paso: 1, et: 'bloques' }],
        lee: v => `$n = ${v.n}$: saliente $= \\tfrac{1}{2}H_{${v.n}} \\approx ${tx(H(v.n) / 2, 3)}$ m`,
        dice: v => (v.n === 11 ? 'Eso: con 11 bloques el saliente es de unos 1.51 m.' : v.n < 11 ? `El saliente es ${nm(H(v.n) / 2)} m: aún no pasa 1.5 m.` : 'Ya pasa 1.5 m, pero con menos bloques también.') },
        'Con 10 bloques sobresale 1.46 m y con 11, 1.51 m. La armónica diverge: con bloques suficientes se sobresale cuanto se quiera.')],
  ], 'Si $a_n \\not\\to 0$, diverge. Si $f$ es positiva y decreciente, serie e integral van juntas: la serie $p$ converge solo con $p > 1$.');
}
;
//#archivo js/explora-int-33.js
// Cálculo Integral · explicación de int-33 «Pruebas de comparación» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// una pila de términos positivos que va debajo de otra con techo también tiene techo; encima de una que crece sin fin, crece sin
// fin; en los otros sentidos no se sabe nada. Cuando la desigualdad no sale, se divide: si aₙ/bₙ se estabiliza en un número
// positivo, las dos series hacen lo mismo; con 0 o ∞ solo sirve un sentido. Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  // Altura de una pila con los primeros k términos (k puede ir a medias, para animar).
  const pila = (t, k) => { let s = 0, n = 1; for (; n <= Math.floor(k); n++) s += t(n); return s + (k - Math.floor(k)) * t(n); };

  // 1 · debajo de una que converge: aₙ = 1/(2ⁿ + 3) y bₙ = 1/2ⁿ
  const a1 = n => 1 / (2 ** n + 3), b1 = n => 1 / 2 ** n;
  const P1 = INTK.plano({ x0: 0.4, x1: 7.6, y0: 0, y1: 0.56 }, { x: 34, y: 44, w: 180, h: 166 });
  const COL = { x: 262, y: 44, w: 44, h: 166 }, Q1 = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: 1.2 }, COL);
  const barras = (K, P, a, b, n, vb) => {
    let h = '';
    for (let k = 1; k <= n; k++) {
      h += K.f(vb, K.r(P.X(k) - 8, P.Y(b(k)), 16, P.Y(0) - P.Y(b(k)), 'fn', 0) + K.l(P.X(k) - 8, P.Y(b(k)), P.X(k) + 8, P.Y(b(k)), 'lg gr'));
      h += K.r(P.X(k) - 5, P.Y(a(k)), 10, P.Y(0) - P.Y(a(k)), 'fa', 0);
    }
    return h;
  };
  const debajo = (v, K) => {
    let h = INTK.ejes(K, P1, { dx: 1, dy: 0.25, etx: 'n', ety: '' }) + barras(K, P1, a1, b1, 7, v.b)
      + K.t(8, 18, 'aₙ = 1/(2ⁿ + 3)', 's ta', 'start') + K.f(v.b, K.t(8, 34, 'bₙ = 1/2ⁿ', 's tg', 'start'));
    h += K.r(COL.x, COL.y, COL.w, COL.h, 'fn', 2) + K.t(COL.x + COL.w / 2, COL.y + COL.h + 16, 'sumas', 's tm');
    if (v.k > 0) {
      const hb = pila(b1, v.k), ha = pila(a1, v.k);
      h += K.f(v.b, K.r(COL.x + 3, Q1.Y(hb), 18, Q1.Y(0) - Q1.Y(hb), 'fg', 0)) + K.r(COL.x + 23, Q1.Y(ha), 18, Q1.Y(0) - Q1.Y(ha), 'fa', 0);
    }
    h += K.f(v.te, K.l(COL.x - 8, Q1.Y(1), COL.x + COL.w + 8, Q1.Y(1), 'lo gr') + K.t(COL.x + COL.w / 2, Q1.Y(1) - 6, 'techo 1', 's to'));
    return h + K.f(v.lab, K.t(332, 18, 'Σ aₙ ≈ 0.55', 's ta', 'end'));
  };
  // Tu turno: aₙ = 4/(3ⁿ + n) bajo bₙ = 4/3ⁿ; el techo se arrastra.
  const a1b = n => 4 / (3 ** n + n), b1b = n => 4 / 3 ** n;
  const P1b = INTK.plano({ x0: 0.4, x1: 7.6, y0: 0, y1: 1.5 }, { x: 34, y: 44, w: 180, h: 166 });
  const Q1b = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: 4 }, COL);

  // 2 · el sentido que sirve
  const P2 = INTK.plano({ x0: 0, x1: 12.5, y0: 0, y1: 1.1 }, { x: 34, y: 44, w: 270, h: 146 });
  const puntos = (K, P, t, cls, n0 = 1, n1 = 12) => { let h = ''; for (let n = n0; n <= n1; n++) h += K.c(P.X(n), P.Y(Math.min(t(n), P.y1)), 2.8, cls); return h; };
  const sentido = (v, K) => {
    let h = INTK.ejes(K, P2, { dx: 2, dy: 0.5, etx: 'n', ety: '' }) + INTK.curva(K, P2, x => 1 / x, 'lg gr', 0.92, 12.5) + K.t(P2.X(3) + 8, P2.Y(1 / 3) - 4, '1/n', 's tg', 'start');
    h += K.f(v.s1, puntos(K, P2, n => 1 / Math.sqrt(n), 'fa') + K.t(P2.X(7), P2.Y(1 / Math.sqrt(7)) - 10, '1/√n', 's ta'));
    h += K.f(v.p1, K.t(332, 18, 'encima de la armónica: diverge', 's to', 'end'));
    h += K.f(v.s2, puntos(K, P2, n => 1 / (n + 2), 'fo') + K.t(P2.X(9), P2.Y(1 / 11) - 12, '1/(n + 2)', 's to'));
    h += K.f(v.s3, puntos(K, P2, n => 1 / (n * n), 'ff', 2) + K.t(P2.X(5), P2.Y(0) - 8, '1/n²', 's tf') + K.t(332, 34, 'debajo de 1/n hay de todo', 's tf', 'end'));
    return h + K.f(v.t, K.t(8, 216, '≤ una que converge: converge', 's to', 'start') + K.t(184, 216, '≥ una que diverge: diverge', 's to', 'start')
      + K.t(8, 234, '≤ una que diverge: nada', 's tf', 'start') + K.t(184, 234, '≥ una que converge: nada', 's tf', 'start'));
  };
  // Tu turno: aₙ = 1/(n + √n) y tres comparaciones ciertas; solo una concluye.
  const a2b = n => 1 / (n + Math.sqrt(n));
  const CAND = [[x => 1 / x, 'aₙ ≤ 1/n (debajo de la armónica)'], [x => 1 / (2 * x), 'aₙ ≥ 1/(2n), porque n + √n ≤ 2n'], [x => 1 / Math.sqrt(x), 'aₙ ≤ 1/√n (debajo de otra que diverge)']];
  const P2b = INTK.plano({ x0: 0, x1: 12.5, y0: 0, y1: 1.1 }, { x: 34, y: 44, w: 270, h: 120 });

  // 3 · comparar en el límite: aₙ = (n² + 10)/(n⁴ + 1) frente a 1/n²
  const a3 = n => (n * n + 10) / (n ** 4 + 1), r3 = n => a3(n) * n * n;
  const PA3 = INTK.plano({ x0: 0.5, x1: 10.5, y0: 0, y1: 1.2 }, { x: 40, y: 36, w: 260, h: 80 });
  const PR3 = INTK.plano({ x0: 0, x1: 30.5, y0: 0, y1: 6 }, { x: 40, y: 146, w: 260, h: 70 });
  const limite = (v, K) => {
    let h = INTK.ejes(K, PA3, { dx: 2, dy: 0.5, etx: 'n', ety: '' }) + INTK.curva(K, PA3, x => 1 / (x * x), 'lg gr', 0.92, 10.5)
      + puntos(K, PA3, a3, 'fa', 1, 10) + K.t(8, 18, 'aₙ = (n² + 10)/(n⁴ + 1)', 's ta', 'start') + K.t(PA3.X(4) + 6, PA3.Y(1 / 16) - 10, '1/n²', 's tg', 'start');
    if (v.r > 0.01) {
      h += INTK.ejes(K, PR3, { dx: 10, dy: 2, etx: 'n', ety: 'aₙ/bₙ' });
      for (let n = 1; n <= Math.floor(v.r); n++) h += K.c(PR3.X(n), PR3.Y(r3(n)), 2.6, 'fo');
    }
    h += K.f(v.lin, K.l(PR3.X(0), PR3.Y(1), PR3.X(30.5), PR3.Y(1), 'lo d')) + K.f(v.L, K.t(PR3.X(30.5), PR3.Y(1) - 6, 'L = 1', 's to', 'end'));
    return h + K.f(v.dom, K.t(332, 18, 'manda n²/n⁴ = 1/n²', 's to', 'end'));
  };
  // Tu turno: aₙ = (2n² + 1)/(n³ + 4) y bₙ = 1/nᵖ; el cociente se dibuja en vivo.
  const a3b = n => (2 * n * n + 1) / (n ** 3 + 4);
  const PR3b = INTK.plano({ x0: 0, x1: 30.5, y0: 0, y1: 4 }, { x: 44, y: 46, w: 250, h: 120 });

  // 4 · límite 0 o ∞
  const PZ = INTK.plano({ x0: 0.5, x1: 20.5, y0: 0, y1: 1.1 }, { x: 40, y: 40, w: 200, h: 64 });
  const PI = INTK.plano({ x0: 0.5, x1: 20.5, y0: 0, y1: 5 }, { x: 40, y: 146, w: 200, h: 62 });
  const cero = (v, K) => {
    let h = INTK.ejes(K, PZ, { dx: 5, dy: 0.5, etx: 'n', ety: '' }) + INTK.ejes(K, PI, { dx: 5, dy: 2, etx: 'n', ety: '' });
    h += K.f(v.z, puntos(K, PZ, n => 1 / n, 'fa', 1, 20) + K.t(40, 28, '1/(n·2ⁿ) ÷ 1/2ⁿ = 1/n → 0', 's ta', 'start'));
    h += K.f(v.zt, K.t(332, 56, 'Σ 1/2ⁿ', 's tm', 'end') + K.t(332, 74, 'converge', 's tm', 'end') + K.t(332, 96, '⇒ converge', 's to', 'end'));
    h += K.f(v.i, puntos(K, PI, n => Math.sqrt(n), 'fg', 1, 20) + K.t(40, 134, '1/√n ÷ 1/n = √n → ∞', 's tg', 'start'));
    h += K.f(v.it, K.t(332, 162, 'Σ 1/n', 's tm', 'end') + K.t(332, 180, 'diverge', 's tm', 'end') + K.t(332, 202, '⇒ diverge', 's to', 'end'));
    return h + K.f(v.nada, K.t(170, 236, '0 con Σbₙ que diverge, o ∞ con Σbₙ que converge: nada', 's tf'));
  };
  // Tu turno: aₙ = ln n / n² y bₙ = 1/n³: el cociente n·ln n → ∞ y Σ bₙ converge.
  const PR4b = INTK.plano({ x0: 1.5, x1: 12.5, y0: 0, y1: 30 }, { x: 44, y: 46, w: 250, h: 110 });
  const VERED = ['Σ aₙ converge', 'Σ aₙ diverge', 'no se concluye nada'];

  // Problema: la energía que llega a una antena
  const E5 = n => (n + 4) / (n ** 3 + 1);
  const P5 = INTK.plano({ x0: 0.5, x1: 10.5, y0: 0, y1: 2.7 }, { x: 40, y: 46, w: 260, h: 120 });

  xpLec('int-33', [
    ['Debajo de una que converge',
      xpMira('dibujo', 'Una serie que **no sabemos sumar** se puede acorralar con otra que sí.', { dib: debajo, v: { b: 0, k: 0, te: 0, lab: 0 }, alto: 236 }, [
        ['No sabemos sumar aₙ = 1/(2ⁿ + 3). Pero sus términos son positivos y se pueden dibujar.', {}],
        ['Al lado va bₙ = 1/2ⁿ: mismo numerador y denominador menor, así que cada bₙ es más alto.', { b: 1 }],
        ['Apilamos los términos: la pila de aₙ crece, pero cada piso es más bajo que el de bₙ.', { k: 4 }],
        ['La pila de bₙ es una geométrica: por más pisos que se pongan, nunca pasa de 1.', { k: 8, te: 1 }, '$\\sum_{n=1}^{\\infty} \\tfrac{1}{2^n} = 1$'],
        ['La pila de aₙ, más baja, tampoco pasa de 1: crece y tiene techo, así que se estabiliza.', { lab: 1 }, '$0 \\le a_n \\le b_n$ y $\\sum b_n$ converge $\\Rightarrow \\sum a_n$ converge'],
      ], 'Si $0 \\le a_n \\le b_n$ y $\\sum b_n$ converge, $\\sum a_n$ converge y su suma no pasa de $\\sum b_n$.'),
      xpHaz('dibujo', 'Cada término de $a_n = \\tfrac{4}{3^n + n}$ es menor que $\\tfrac{4}{3^n}$. Arrastra el **techo** a la cota de $\\sum a_n$ que da esa comparación.', {
        dib: (v, K) => {
          let h = INTK.ejes(K, P1b, { dx: 1, dy: 0.5, etx: 'n', ety: '' }) + barras(K, P1b, a1b, b1b, 7, 1)
            + K.t(8, 18, 'aₙ = 4/(3ⁿ + n)', 's ta', 'start') + K.t(8, 34, 'bₙ = 4/3ⁿ', 's tg', 'start');
          h += K.r(COL.x, COL.y, COL.w, COL.h, 'fn', 2);
          for (let k = 0; k <= 4; k++) h += K.t(COL.x - 4, Q1b.Y(k) + 4, String(k), 's tm', 'end');
          return h + K.l(COL.x - 8, Q1b.Y(v.c), COL.x + COL.w + 8, Q1b.Y(v.c), 'lo gr') + K.t(COL.x + COL.w / 2, COL.y + COL.h + 16, `techo ${nm(v.c, 1)}`, 's to');
        },
        v: { c: 0 }, metas: { c: 2 }, alto: 236,
        manijas: [{ k: 'c', min: 0, max: 4, paso: 0.5, en: v => [318, Q1b.Y(v.c)], de: (x, y) => Q1b.y(y) }],
        lee: v => `Techo en $${v.c}$`,
        dice: v => (v.c === 2 ? 'Eso: 4/3 + 4/9 + … = (4/3)/(1 − 1/3) = 2, y la pila de aₙ queda debajo.' : 'La cota es la suma entera de la geométrica de encima: 4/3 + 4/9 + 4/27 + …') },
        '$\\sum_{n=1}^{\\infty} \\tfrac{4}{3^n} = \\tfrac{4/3}{1 - 1/3} = 2$: $\\sum a_n$ converge y es menor que 2.')],
    ['El sentido que sirve',
      xpMira('dibujo', 'Comparar sirve en **dos** sentidos; en los otros dos no dice nada.', { dib: sentido, v: { s1: 0, p1: 0, s2: 0, s3: 0, t: 0 }, alto: 244 }, [
        ['Ahora aₙ = 1/√n. Sus puntos van encima de la curva 1/n, la de la armónica, que diverge.', { s1: 1 }],
        ['Encima de una pila sin techo, la pila de aₙ tampoco tiene techo: la serie diverge.', { p1: 1 }, '$a_n \\ge b_n$ y $\\sum b_n$ diverge $\\Rightarrow \\sum a_n$ diverge'],
        ['Ahora 1/(n + 2): va debajo de 1/n. ¿Eso dice que diverge?', { s1: 0, p1: 0, s2: 1 }],
        ['No: 1/n² también va debajo de 1/n y su serie converge. Debajo de una que diverge cabe de todo.', { s3: 1 }],
        ['Lo mismo encima de una que converge. Solo dos sentidos concluyen algo.', { s2: 0, s3: 0, t: 1 }],
      ], 'Debajo de una que converge, converge; encima de una que diverge, diverge. Los otros dos sentidos no dicen nada.'),
      xpHaz('dibujo', 'Para $a_n = \\tfrac{1}{n + \\sqrt n}$ las tres comparaciones son ciertas. Mueve la regla a la única que **concluye** algo.', {
        dib: (v, K) => {
          const [g, et] = CAND[v.k];
          return INTK.ejes(K, P2b, { dx: 2, dy: 0.5, etx: 'n', ety: '' }) + INTK.curva(K, P2b, g, 'lg gr', 0.92, 12.5) + puntos(K, P2b, a2b, 'fa')
            + K.t(8, 18, 'aₙ = 1/(n + √n)', 's ta', 'start') + K.t(8, 34, et, 's tg', 'start');
        },
        v: { k: 0 }, metas: { k: 1 }, alto: 236,
        manijas: [{ k: 'k', min: 0, max: 2, paso: 1, et: 'comparación' }],
        lee: v => `Comparación ${v.k + 1}`,
        dice: v => (v.k === 1 ? 'Eso: aₙ va encima de 1/(2n), cuya serie diverge, así que Σ aₙ diverge.' : 'Es cierta, pero va debajo de una serie que diverge: no concluye nada.') },
        'Como $n + \\sqrt n \\le 2n$, $a_n \\ge \\tfrac{1}{2n}$, y $\\sum \\tfrac{1}{2n}$ diverge: $\\sum a_n$ diverge.')],
    ['Comparar en el límite',
      xpMira('dibujo', 'Cuando la desigualdad no sale, se **divide** en vez de comparar.', { dib: limite, v: { r: 0, lin: 0, L: 0, dom: 0 }, alto: 240 }, [
        ['aₙ = (n² + 10)/(n⁴ + 1) se parece a 1/n², pero siempre queda un poco encima: así no concluye.', {}],
        ['Otra idea: dividir. El cociente aₙ/bₙ dice cuántas veces cabe bₙ en aₙ.', { r: 3 }],
        ['Al crecer n el cociente baja hacia 1: para n grande, aₙ y 1/n² casi coinciden.', { r: 30, lin: 1 }],
        ['Si el cociente va a un número L positivo y finito, aₙ ≈ L·bₙ: las dos series hacen lo mismo.', { L: 1 }, '$\\lim \\tfrac{a_n}{b_n} = L,\\ 0 < L < \\infty$'],
        ['Para escoger bₙ se deja lo que manda: n² arriba y n⁴ abajo dan 1/n². Converge.', { dom: 1 }, '$a_n \\approx \\tfrac{n^2}{n^4} = \\tfrac{1}{n^2}$'],
      ], 'Si $\\tfrac{a_n}{b_n} \\to L$ con $0 < L < \\infty$, las dos series hacen lo mismo; $b_n$ sale de lo que manda.'),
      xpHaz('dibujo', 'Para $a_n = \\tfrac{2n^2 + 1}{n^3 + 4}$, mueve $p$ hasta que el cociente con $\\tfrac{1}{n^p}$ se **estabilice** en un número positivo.', {
        dib: (v, K) => {
          let h = INTK.ejes(K, PR3b, { dx: 10, dy: 1, etx: 'n', ety: 'aₙ·nᵖ' }) + K.t(8, 18, 'aₙ = (2n² + 1)/(n³ + 4)', 's ta', 'start') + K.t(8, 34, `bₙ = 1/nᵖ con p = ${nm(v.p, 1)}`, 's tg', 'start');
          for (let n = 1; n <= 30; n++) { const r = a3b(n) * n ** v.p; h += K.c(PR3b.X(n), PR3b.Y(Math.min(r, 4)), 2.6, r > 4 ? 'ff' : 'fa'); }
          return h;
        },
        v: { p: 0 }, metas: { p: 1 }, alto: 240,
        manijas: [{ k: 'p', min: 0, max: 3, paso: 0.5, et: 'exponente p' }],
        lee: v => `$p = ${v.p}$`,
        dice: v => (v.p === 1 ? 'Eso: el cociente tiende a 2 y Σ 1/n diverge, así que la serie diverge.' : v.p < 1 ? 'El cociente se va a 0: bₙ todavía es grande. Sube p.' : 'El cociente crece sin fin: bₙ ya es muy chica. Baja p.') },
        '$a_n \\approx \\tfrac{2}{n}$: con $p = 1$ el cociente tiende a 2 y $\\sum \\tfrac1n$ diverge, así que $\\sum a_n$ diverge.')],
    ['Si el límite es 0 o ∞',
      xpMira('dibujo', 'Con cociente 0 o ∞ todavía se concluye, pero en **un solo** sentido.', { dib: cero, v: { z: 0, zt: 0, i: 0, it: 0, nada: 0 }, alto: 244 }, [
        ['Si aₙ/bₙ va a 0, aₙ termina siendo mucho más chica que bₙ.', { z: 1 }],
        ['Eso sirve si Σ bₙ converge: más chica que una que converge, converge.', { zt: 1 }, '$\\tfrac{a_n}{b_n} \\to 0$ y $\\sum b_n$ converge $\\Rightarrow \\sum a_n$ converge'],
        ['Si aₙ/bₙ va a ∞, aₙ termina siendo mucho más grande que bₙ.', { i: 1 }],
        ['Eso sirve si Σ bₙ diverge: más grande que una que diverge, diverge.', { it: 1 }, '$\\tfrac{a_n}{b_n} \\to \\infty$ y $\\sum b_n$ diverge $\\Rightarrow \\sum a_n$ diverge'],
        ['Al revés no se concluye: es el sentido inútil de antes, solo que en el límite.', { nada: 1 }],
      ], 'Con $L = 0$ solo sirve una $\\sum b_n$ que converge; con $L = \\infty$, una que diverge.'),
      xpHaz('dibujo', 'Para $a_n = \\tfrac{\\ln n}{n^2}$ y $b_n = \\tfrac{1}{n^3}$ el cociente $n \\ln n$ crece sin fin, y $\\sum b_n$ converge. Mueve la regla a lo que se concluye.', {
        dib: (v, K) => {
          let h = INTK.ejes(K, PR4b, { dx: 2, dy: 10, etx: 'n', ety: 'aₙ/bₙ' }) + K.t(8, 18, 'aₙ/bₙ = n·ln n → ∞', 's ta', 'start') + K.t(8, 34, 'Σ 1/n³ converge', 's tg', 'start');
          for (let n = 2; n <= 12; n++) h += K.c(PR4b.X(n), PR4b.Y(n * Math.log(n)), 2.8, 'fa');
          return h + K.t(332, 34, VERED[v.k], 's to', 'end');
        },
        v: { k: 0 }, metas: { k: 2 }, alto: 236,
        manijas: [{ k: 'k', min: 0, max: 2, paso: 1, et: 'qué se concluye' }],
        lee: v => VERED[v.k],
        dice: v => (v.k === 2 ? 'Eso: más grande que una que converge no dice nada. Con bₙ = 1/n^1.5 sí se decide.' : 'aₙ termina más grande que bₙ, y Σ bₙ converge: encima de una que converge cabe de todo.') },
        'Con $L = \\infty$ hace falta una $\\sum b_n$ que diverja; aquí converge, así que esta comparación no concluye nada.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una antena recibe en el paso $n$ una energía $E_n = \\tfrac{n + 4}{n^3 + 1}$ julios. Mueve $p$ a la serie $\\tfrac{1}{n^p}$ con la que se compara en el límite.', {
        dib: (v, K) => {
          let h = INTK.ejes(K, P5, { dx: 2, dy: 0.5, etx: 'n', ety: '' }) + INTK.curva(K, P5, x => 1 / x ** v.p, 'lg gr', 0.6, 10.5) + puntos(K, P5, E5, 'fa', 1, 10)
            + K.t(8, 18, 'Eₙ = (n + 4)/(n³ + 1)', 's ta', 'start') + K.t(8, 34, `bₙ = 1/nᵖ con p = ${nm(v.p, 1)}`, 's tg', 'start');
          return h;
        },
        v: { p: 0 }, metas: { p: 2 }, alto: 236,
        manijas: [{ k: 'p', min: 0, max: 4, paso: 0.5, et: 'exponente p' }],
        lee: v => `$p = ${v.p}$`,
        dice: v => (v.p === 2 ? 'Eso: Eₙ ≈ n/n³ = 1/n², el cociente va a 1 y Σ 1/n² converge: la energía total es finita.' : 'Con esa p el cociente Eₙ·nᵖ no va a un número positivo: deja el término que manda.') },
        'Mandan $n$ y $n^3$: $E_n \\approx \\tfrac{1}{n^2}$, $\\lim E_n n^2 = 1$ y $\\sum \\tfrac{1}{n^2}$ converge: la energía total es finita.')],
  ], 'Con términos positivos se compara con una serie conocida: directo en el sentido útil, o en el límite con lo que manda.');
}
;
//#archivo js/explora-int-34.js
// Cálculo Integral · explicación de int-34 «Series alternantes» (spec 2026-12-07-curso-calculo-integral). Intuición primero: las
// sumas parciales saltan a un lado y al otro; si los saltos se achican y se van a 0, se encierran en un punto (Leibniz); la suma queda
// entre dos sumas seguidas, así que el error es menor que el salto que falta; con y sin signos (absoluta o condicional); y una
// condicional reordenada cambia de suma. Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = n => String(n).split('').map(c => SUB[+c]).join('');
  const parcial = (b, n) => { let s = 0; for (let k = 1; k <= n; k++) s += (k % 2 ? 1 : -1) * b(k); return s; };
  const regla = (K, P, y, d = 0.5) => {
    let h = K.l(P.X(P.x0), y, P.X(P.x1), y, 'lm');
    for (const t of INTK.marcas(P.x0, P.x1, d)) h += K.l(P.X(t), y - 3, P.X(t), y + 3, 'lm') + K.t(P.X(t), y + 15, nm(t, 1), 's tm');
    return h;
  };
  // Escalera de saltos: la fila k va de S₍ₖ₋₁₎ a Sₖ. Muestra hasta m saltos (m puede ser fraccionario mientras se anima).
  const escalera = (K, P, b, m, y0, dy, et = true) => {
    let h = '';
    const n = Math.floor(m + 1e-9), u = m - n;
    for (let k = 1; k <= n + (u > 0.02 ? 1 : 0); k++) {
      const a = parcial(b, k - 1), z = parcial(b, k), e = k <= n ? z : a + (z - a) * u, y = y0 + (k - 1) * dy;
      h += K.l(P.X(a), y, P.X(e), y, k % 2 ? 'la' : 'lg') + K.c(P.X(e), y, 3.5, k % 2 ? 'fa' : 'fg');
      if (et && k <= n) h += K.t(P.X(z) + (k % 2 ? 8 : -8), y + 4, `S${sub(k)}`, 's tm', k % 2 ? 'start' : 'end');
    }
    return h;
  };

  // 1 · saltos que van y vienen: bₙ = 3/(n + 2) (o, si `mal`, unos que no van a 0)
  const P1 = INTK.plano({ x0: -0.05, x1: 1.15, y0: 0, y1: 1 }, { x: 24, y: 0, w: 292, h: 1 });
  const b1 = mal => n => (1 - mal) * 3 / (n + 2) + mal * (0.45 + 0.55 / n);
  const vaiven = (v, K) => {
    const b = b1(v.mal), m = v.n, n = Math.floor(m + 1e-9);
    let h = regla(K, P1, 214) + escalera(K, P1, b, m, 44, 16);
    h += K.f(v.sig, K.t(8, 18, '+ b₁ − b₂ + b₃ − b₄ + …', 's ta', 'start'));
    if (v.caja > 0.01 && n >= 2) {
      const a = parcial(b, n - 1), z = parcial(b, n);
      h += K.f(v.caja, K.r(P1.X(Math.min(a, z)), 192, Math.abs(P1.X(z) - P1.X(a)), 14, 'fn', 2) + K.t(332, 18, 'encerrada', 's to', 'end'));
    }
    h += K.f(v.S * (1 - v.mal), K.l(P1.X(0.5794), 36, P1.X(0.5794), 214, 'lo gr d') + K.t(P1.X(0.5794), 200, 'S ≈ 0.58', 's to'));
    h += K.f(v.mal, K.t(332, 18, 'bₙ → 0.45: no se cierra', 's tf', 'end'));
    return h;
  };
  // Práctica: bₙ = n/(n² + 5), ¿desde dónde bajan?
  const bp1 = n => n / (n * n + 5), PB1 = INTK.plano({ x0: 0.3, x1: 8.7, y0: 0, y1: 0.27 }, { x: 34, y: 34, w: 280, h: 150 });
  const barras1 = (v, K) => {
    let h = INTK.ejes(K, PB1, { dx: 1, dy: 0, etx: 'n', ety: '' }) + K.t(8, 18, 'bₙ = n/(n² + 5)', 's ta', 'start');
    for (let n = 1; n <= 8; n++) h += K.r(PB1.X(n) - 10, PB1.Y(bp1(n)), 20, PB1.Y(0) - PB1.Y(bp1(n)), n >= v.N ? 'fa' : 'fn', 2);
    return h;
  };

  // 2 · cuánto falta: la horquilla entre Sₙ y Sₙ₊₁
  const b2 = n => 3 / (n + 2);
  const horquilla = (v, K) => {
    const m = Math.round(v.n), a = parcial(b2, m), z = parcial(b2, m + 1);
    let h = regla(K, P1, 214) + escalera(K, P1, b2, m + v.band, 40, 15);
    h += K.f(v.band, K.r(P1.X(Math.min(a, z)), 192, Math.abs(P1.X(z) - P1.X(a)), 14, 'fn', 2));
    h += K.f(v.omit, K.l(P1.X(0.5794), 32, P1.X(0.5794), 214, 'lo gr d') + K.t(332, 18, `|S − S${sub(m)}| < b${sub(m + 1)} = ${nm(b2(m + 1))}`, 's to', 'end'));
    h += K.t(8, 18, `estás en S${sub(m)}`, 's ta', 'start');
    h += K.f(v.trampa, K.t(332, 34, `no b${sub(m)} = ${nm(b2(m))}`, 's tf', 'end'));
    return h;
  };
  // Práctica: bₙ = 2/n², tolerancia 0.05
  const bp2 = n => 2 / (n * n);
  const cota2 = (v, K) => {
    const n = v.n, c = bp2(n + 1), esc = 220 / 0.5;
    return K.t(8, 18, 'bₙ = 2/n²   tolerancia 0.05', 's ta', 'start')
      + K.t(8, 66, `S${sub(n)}: falta b${sub(n + 1)}`, 's tm', 'start') + K.r(100, 56, Math.min(c, 0.5) * esc, 14, c < 0.05 ? 'fa' : 'fg', 0)
      + K.t(8, 106, 'tolerancia', 's tm', 'start') + K.r(100, 96, 0.05 * esc, 14, 'fk', 0)
      + K.t(332, 150, `b${sub(n + 1)} = ${nm(c, 3)}`, 's tm', 'end');
  };

  // 3 · absoluta o condicional: bₙ = 1/(3nᵉ)
  const CA = { x: 34, y: 34, w: 280, h: 70 }, CB = { x: 34, y: 124, w: 280, h: 70 };
  const dos = (v, K) => {
    const e = v.e, A = INTK.plano({ x0: 0, x1: 41, y0: 0, y1: 0.36 }, CA), B = INTK.plano({ x0: 0, x1: 41, y0: 0, y1: 1.6 }, CB);
    let sa = 0, sb = 0; const pa = [], pb = [];
    for (let n = 1; n <= 40; n++) { const t = 1 / (3 * n ** e); sa += (n % 2 ? 1 : -1) * t; sb += t; pa.push([A.X(n), A.Y(sa)]); pb.push([B.X(n), B.Y(Math.min(sb, 1.6))]); }
    let h = K.r(CA.x, CA.y, CA.w, CA.h, 'fn', 4) + K.pl(pa, 'la gr') + K.t(CA.x + 6, CA.y + 14, e < 1.5 ? 'con signos: Σ(−1)ⁿ⁺¹/(3n)' : 'con signos: Σ(−1)ⁿ⁺¹/(3n²)', 's ta', 'start');
    h += K.f(v.abs, K.r(CB.x, CB.y, CB.w, CB.h, 'fn', 4) + K.pl(pb, 'lg gr') + K.t(CB.x + 6, CB.y + 14, e < 1.5 ? 'sin signos: Σ 1/(3n)' : 'sin signos: Σ 1/(3n²)', 's tg', 'start'));
    const et = Math.round(v.et);
    if (et) h += K.t(332, 18, ['', 'condicional', 'absoluta', 'absoluta ⇒ converge'][et], `s ${et === 1 ? 'tf' : 'to'}`, 'end');
    return h;
  };
  // Práctica: el menor p (de 0.5 en 0.5) con convergencia absoluta
  const PP = INTK.plano({ x0: 0, x1: 41, y0: 0, y1: 8 }, { x: 34, y: 34, w: 280, h: 140 });
  const absP = (v, K) => {
    let s = 0; const pts = [];
    for (let n = 1; n <= 40; n++) { s += 1 / n ** v.p; pts.push([PP.X(n), PP.Y(Math.min(s, 8))]); }
    return INTK.ejes(K, PP, { dx: 10, dy: 2, etx: 'n', ety: '' }) + K.pl(pts, 'lg gr') + K.t(8, 18, `Σ 1/nᵖ con p = ${nm(v.p, 1)}`, 's tg', 'start');
  };

  // 4 · reordenar: p positivos y q negativos de 1 − 1/2 + 1/3 − …
  const reord = (p, q, bloques) => {
    const pts = []; let s = 0, i = 0, j = 0, t = 0;
    for (let b = 0; b < bloques; b++) {
      for (let k = 0; k < p; k++) { i++; s += 1 / (2 * i - 1); t++; pts.push([t / (p + q), s]); }
      for (let k = 0; k < q; k++) { j++; s -= 1 / (2 * j); t++; pts.push([t / (p + q), s]); }
    }
    return pts;
  };
  const PR = INTK.plano({ x0: 0, x1: 24, y0: 0, y1: 1.5 }, { x: 34, y: 34, w: 280, h: 160 });
  const orden = (v, K) => {
    const p = Math.max(1, Math.round(v.p));
    let h = INTK.ejes(K, PR, { dx: 4, dy: 0.5, etx: '', ety: 'S' }) + K.t(PR.X(24), PR.Y(0) + 28, 'bloques', 's tm', 'end');
    h += K.l(PR.X(0), PR.Y(Math.log(2)), PR.X(24), PR.Y(Math.log(2)), 'lm d') + K.t(PR.X(24), PR.Y(Math.log(2)) + 14, 'ln 2 ≈ 0.69', 's tm', 'end');
    h += K.pl([[PR.X(0), PR.Y(0)], ...reord(p, 1, 24).map(([x, y]) => [PR.X(x), PR.Y(y)])], 'la gr');
    h += K.t(8, 18, p === 1 ? '1 − 1/2 + 1/3 − 1/4 + …' : '1 + 1/3 − 1/2 + 1/5 + 1/7 − 1/4 + …', 's ta', 'start');
    h += K.f(v.sep, K.t(332, 34, 'positivos → ∞, negativos → −∞', 's tf', 'end'));
    h += K.f(v.lin, K.l(PR.X(0), PR.Y(1.5 * Math.log(2)), PR.X(24), PR.Y(1.5 * Math.log(2)), 'lo gr d') + K.t(PR.X(24), PR.Y(1.5 * Math.log(2)) - 6, '1.5·ln 2 ≈ 1.04', 's to', 'end'));
    h += K.f(v.abs, K.t(332, 34, 'absoluta: el orden no importa', 's to', 'end'));
    return h;
  };
  const PQ = INTK.plano({ x0: 0, x1: 20, y0: -0.2, y1: 1.2 }, { x: 34, y: 34, w: 280, h: 150 });
  const ordenQ = (v, K) => {
    const q = v.q;
    let h = INTK.ejes(K, PQ, { dx: 4, dy: 0.5, etx: '', ety: 'S' }) + K.t(PQ.X(20), PQ.Y(-0.2) + 14, 'bloques', 's tm', 'end');
    h += K.l(PQ.X(0), PQ.Y(0.35), PQ.X(20), PQ.Y(0.35), 'lo gr d') + K.t(PQ.X(20), PQ.Y(0.35) - 6, 'meta ≈ 0.35', 's to', 'end');
    h += K.pl([[PQ.X(0), PQ.Y(0)], ...reord(1, q, 20).map(([x, y]) => [PQ.X(x), PQ.Y(y)])], 'la gr');
    return h + K.t(8, 18, `1 positivo y luego ${q} negativo${q > 1 ? 's' : ''}`, 's ta', 'start');
  };

  // Problema: el péndulo que se amortigua; vaivenes de 0.8ⁿ⁻¹ m
  const PN = INTK.plano({ x0: -0.05, x1: 1.1, y0: 0, y1: 1 }, { x: 24, y: 0, w: 292, h: 1 });
  const bpen = n => 0.8 ** (n - 1), Spen = 1 / 1.8;
  const pendulo = (v, K) => {
    const n = v.n, x = parcial(bpen, n), c = bpen(n + 1);
    let h = regla(K, PN, 150) + K.t(8, 18, `tras ${n} vaivenes`, 's ta', 'start');
    h += K.r(PN.X(x - c), 112, Math.max(1, PN.X(x + c) - PN.X(x - c)), 12, c < 0.1 ? 'fa' : 'fg', 0) + K.t(8, 106, `falta un vaivén de ${nm(c, 3)} m`, 's tm', 'start');
    h += K.l(PN.X(x), 60, PN.X(x), 150, 'lm') + K.c(PN.X(x), 60, 8, 'fa') + K.l(PN.X(x), 30, PN.X(x), 52, 'lm');
    return h + K.t(332, 18, 'meta: menos de 0.1 m', 's tm', 'end');
  };

  xpLec('int-34', [
    ['Saltos que van y vienen',
      xpMira('dibujo', 'En una serie **alternante** los signos se turnan y las sumas parciales saltan a un lado y al otro.', { dib: vaiven, v: { n: 0, sig: 0, caja: 0, S: 0, mal: 0 }, alto: 232 }, [
        ['Una serie alternante cambia de signo en cada término: suma, resta, suma, resta…', { sig: 1 }, '$\\sum (-1)^{n+1} b_n,\\ b_n > 0$'],
        ['Cada suma parcial es un salto: a la derecha, luego a la izquierda, cada vez más corto.', { n: 4 }],
        ['Si los saltos se achican, cada vaivén cae dentro del anterior: las sumas quedan encerradas.', { n: 7, caja: 1 }],
        ['Si además los saltos se van a 0, el encierro se cierra en un punto: la suma S.', { n: 10, S: 1, caja: 0 }],
        ['Esa es la prueba de Leibniz. Basta que bₙ baje desde algún n: los primeros términos no cambian nada.', { sig: 0 }, '$b_{n+1} \\le b_n,\\ b_n \\to 0 \\Rightarrow$ converge'],
        ['Ojo: si bₙ no va a 0, los saltos no se achican y la serie diverge aunque alterne.', { mal: 1, S: 0 }],
      ], 'Leibniz: si $b_n$ baja (desde algún $n$) y $b_n \\to 0$, la serie alternante converge.'),
      xpHaz('dibujo', 'Arrastra la bandera **N** al primer $n$ desde el que las barras de $b_n = \\tfrac{n}{n^2+5}$ ya nunca suben.', {
        dib: barras1, v: { N: 6 }, metas: { N: 2 }, alto: 232,
        manijas: [{ k: 'N', min: 1, max: 8, paso: 1, rot: () => 'N', en: v => [PB1.X(v.N), PB1.Y(0) + 34], de: x => PB1.x(x) }],
        lee: v => `$b_{${v.N}} \\approx ${nm(bp1(v.N), 3)}$`,
        dice: v => (v.N === 2 ? 'Eso: b₁ ≈ 0.17 < b₂ ≈ 0.22 y desde ahí siempre bajan.' : v.N < 2 ? 'En n = 1 todavía suben: b₁ < b₂.' : 'Desde ahí bajan, pero ya bajaban antes.') },
        '$b_1 = \\tfrac{1}{6} < b_2 = \\tfrac{2}{9}$, y desde $n = 2$ cada término es menor que el anterior.')],
    ['Cuánto falta para la suma',
      xpMira('dibujo', 'La suma $S$ siempre queda entre dos sumas parciales **seguidas**.', { dib: horquilla, v: { n: 4, band: 0, omit: 0, trampa: 0 }, alto: 232 }, [
        ['Tras cuatro saltos estamos en S₄. ¿Qué tan lejos queda la suma S?', {}],
        ['El próximo salto, b₅, nos lleva al otro lado de S: S queda entre S₄ y S₅.', { band: 1 }],
        ['Entonces la distancia de S₄ a S es menor que ese salto que faltaba.', { omit: 1 }, '$|S - S_n| < b_{n+1}$'],
        ['Más saltos, horquilla más estrecha: tras ocho saltos el error ya es menor que b₉.', { n: 8 }],
        ['Trampa común: la cota no es el último término sumado sino el primero que falta.', { trampa: 1 }],
      ], 'El error de cortar en $S_n$ es menor que el primer término omitido: $|S - S_n| < b_{n+1}$.'),
      xpHaz('dibujo', 'Para $\\sum (-1)^{n+1}\\tfrac{2}{n^2}$, desliza **n** al menor número de términos que asegura un error menor que **0.05**.', {
        dib: cota2, v: { n: 1 }, metas: { n: 6 }, alto: 210,
        manijas: [{ k: 'n', min: 1, max: 10, paso: 1, et: 'términos sumados' }],
        lee: v => `$b_{${v.n + 1}} = \\tfrac{2}{${(v.n + 1) ** 2}} \\approx ${nm(bp2(v.n + 1), 3)}$`,
        dice: v => (v.n === 6 ? 'Eso: b₇ = 2/49 ≈ 0.041 < 0.05, y b₆ ≈ 0.056 no alcanzaba.' : v.n < 6 ? 'El término que falta aún es mayor que 0.05.' : 'Basta, pero con menos también alcanza.') },
        'Se busca el primer $b_{n+1} = \\tfrac{2}{(n+1)^2} < 0.05$: $(n+1)^2 > 40$, así que $n + 1 = 7$ y $n = 6$.')],
    ['Con signos y sin signos',
      xpMira('dibujo', 'Quitar los signos dice qué tan **firme** es la convergencia.', { dib: dos, v: { e: 1, abs: 0, et: 0 }, alto: 210 }, [
        ['Con signos, la serie de 1/(3n) converge por Leibniz: sus sumas se encierran.', {}],
        ['Sin signos, Σ 1/(3n) es un tercio de la armónica: crece sin parar.', { abs: 1 }],
        ['Converge con signos pero no sin ellos: eso se llama convergencia condicional.', { et: 1 }, '$\\sum a_n$ converge, $\\sum |a_n|$ diverge'],
        ['Con 1/(3n²) los valores absolutos también convergen: convergencia absoluta.', { e: 2, et: 2 }, '$\\sum |a_n|$ converge'],
        ['Si Σ|aₙ| converge, la serie converge sin importar los signos, alternen o no.', { et: 3 }],
      ], 'Absoluta: $\\sum |a_n|$ converge. Condicional: $\\sum a_n$ converge pero $\\sum |a_n|$ no.'),
      xpHaz('dibujo', 'En $\\sum (-1)^{n+1}\\tfrac{1}{n^p}$, con $p$ de 0.5 en 0.5, desliza **p** al **menor** valor con convergencia **absoluta**.', {
        dib: absP, v: { p: 0.5 }, metas: { p: 1.5 }, alto: 230,
        manijas: [{ k: 'p', min: 0.5, max: 3, paso: 0.5, et: 'exponente p' }],
        lee: v => `$p = ${v.p}$`,
        dice: v => (v.p === 1.5 ? 'Eso: Σ 1/n^1.5 es una serie p con p > 1, converge.' : v.p < 1.5 ? 'Con p ≤ 1 la serie sin signos diverge: es condicional.' : 'Es absoluta, pero hay un p menor que también.') },
        'La serie sin signos es una serie $p$: converge solo si $p > 1$. De 0.5 en 0.5, el menor es $p = 1.5$.')],
    ['Cambiar el orden',
      xpMira('dibujo', 'En una serie condicional el **orden** de los términos cambia la suma.', { dib: orden, v: { p: 1, sep: 0, lin: 0, abs: 0 }, alto: 232 }, [
        ['La serie 1 − 1/2 + 1/3 − 1/4 + … suma ln 2 ≈ 0.69, pero solo condicionalmente.', {}],
        ['Sus positivos solos suman infinito, y sus negativos también: todo depende del orden.', { sep: 1 }],
        ['Tomemos dos positivos por cada negativo: 1 + 1/3 − 1/2 + 1/5 + 1/7 − 1/4 + …', { p: 2, sep: 0 }],
        ['Mismos términos, otra suma: la curva se aplana en 1.5·ln 2 ≈ 1.04.', { lin: 1 }, '$\\tfrac{3}{2}\\ln 2 \\neq \\ln 2$'],
        ['Con una serie absolutamente convergente esto no pasa: cualquier orden da la misma suma.', { abs: 1 }],
      ], 'Una condicional reordenada puede sumar otra cosa; una absoluta suma lo mismo en cualquier orden.'),
      xpHaz('dibujo', 'Reordena $1 - \\tfrac{1}{2} + \\tfrac{1}{3} - \\cdots$ con **1** positivo y luego **q** negativos. Desliza q hasta que la suma se aplane en la meta.', {
        dib: ordenQ, v: { q: 1 }, metas: { q: 2 }, alto: 240,
        manijas: [{ k: 'q', min: 1, max: 4, paso: 1, et: 'negativos por cada positivo' }],
        lee: v => `$q = ${v.q}$`,
        dice: v => (v.q === 2 ? 'Eso: con dos negativos por positivo la suma baja a la mitad de ln 2.' : v.q < 2 ? 'La suma se queda arriba de la meta: faltan negativos.' : 'Bajó de más: sobran negativos.') },
        'Con un positivo y dos negativos, la suma baja a $\\tfrac{1}{2}\\ln 2 \\approx 0.35$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un péndulo se mueve 1 m a la derecha, 0.8 m a la izquierda, 0.64 a la derecha… Desliza **n** al menor número de vaivenes que lo deja a menos de **0.1 m** de donde se detiene.', {
        dib: pendulo, v: { n: 1 }, metas: { n: 11 }, alto: 210,
        manijas: [{ k: 'n', min: 1, max: 15, paso: 1, et: 'vaivenes' }],
        lee: v => `$|S - S_{${v.n}}| < 0.8^{${v.n}} \\approx ${nm(0.8 ** v.n, 3)}$`,
        dice: v => (v.n === 11 ? 'Eso: el vaivén que falta mide 0.8¹¹ ≈ 0.086 m, menos que 0.1.' : v.n < 11 ? 'El vaivén que falta todavía mide 0.1 m o más.' : 'Basta, pero con menos vaivenes también alcanza.') },
        'Tras $n$ vaivenes falta uno de $0.8^n$ m: $0.8^{10} \\approx 0.107$ no alcanza y $0.8^{11} \\approx 0.086$ sí.')],
  ], 'Alternante: Leibniz da la convergencia, $b_{n+1}$ acota el error, y absoluta o condicional decide si el orden importa.');
}
;
//#archivo js/explora-int-35.js
// Cálculo Integral · explicación de int-35 «Razón y raíz» (spec 2026-12-07-curso-calculo-integral). Intuición primero: si cada
// término es el anterior por un número que se acerca a L < 1, la cola es más chica que una geométrica y la serie converge; con
// factoriales el cociente se cancela; con potencias n la raíz deshace la potencia; y con L = 1 ninguna de las dos decide. Los
// ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const fac = n => { let s = 1; for (let k = 2; k <= n; k++) s *= k; return s; };
  // Barras a₁ … aₙ escaladas en un plano.
  const barras = (K, P, vals, cls = 'fn') => vals.map((a, i) => { const n = i + 1, y = Math.min(P.y1, Math.max(0, a)); return K.r(P.X(n - 0.3), P.Y(y), P.X(n + 0.3) - P.X(n - 0.3), P.Y(0) - P.Y(y), cls, 0); }).join('');
  const linea = (K, P, y, cls) => K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), cls);

  // 1 · el cociente de vecinos: aₙ = n/2ⁿ
  const a1 = n => n / 2 ** n, B1 = INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: 0.56 }, { x: 34, y: 28, w: 280, h: 90 });
  const R1 = INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: 1.1 }, { x: 34, y: 140, w: 280, h: 86 });
  const vecinos = (v, K) => {
    let h = K.t(8, 16, 'aₙ = n / 2ⁿ', 's ta', 'start') + barras(K, B1, Array.from({ length: 8 }, (_, i) => a1(i + 1))) + K.l(34, B1.Y(0), 314, B1.Y(0), 'lm');
    h += K.f(v.g, INTK.curva(K, B1, x => 0.6 * 0.6 ** (x - 1), 'lo gr d', 1, 8.5) + K.t(314, B1.Y(0.18), 'cola < geométrica', 's to', 'end'));
    let pts = '';
    for (let n = 1; n <= 8; n++) pts += K.c(R1.X(n), R1.Y(a1(n + 1) / a1(n)), 4, 'fa');
    h += K.f(v.q, INTK.ejes(K, R1, { dx: 1, dy: 0.5, etx: 'n', ety: '' }) + K.t(36, R1.caja.y - 6, 'aₙ₊₁ / aₙ', 's tm', 'start') + pts);
    return h + K.f(v.L, linea(K, R1, 0.5, 'la d') + K.t(314, R1.Y(0.5) - 6, 'L = 1/2', 's ta', 'end'));
  };
  const a1b = n => (n + 1) / 4 ** n, P1b = INTK.plano({ x0: 0.4, x1: 6.6, y0: 0, y1: 2.1 }, { x: 34, y: 30, w: 250, h: 190 });

  // 2 · factoriales que se cancelan
  const caja = (K, x, y, s, cls) => K.r(x, y, 34, 30, cls, 4) + K.t(x + 17, y + 20, s, 's tm');
  const factorial = (v, K) => {
    let h = K.t(8, 18, '(n + 1)! con n = 5', 's ta', 'start');
    for (let k = 1; k <= 6; k++) h += caja(K, 20 + (k - 1) * 44, 36, `${k}`, k === 6 ? 'fa' : 'fn');
    h += K.t(8, 92, 'n! con n = 5', 's tm', 'start');
    for (let k = 1; k <= 5; k++) h += caja(K, 20 + (k - 1) * 44, 100, `${k}`, 'fn');
    h += K.f(v.tach, [1, 2, 3, 4, 5].map(k => K.l(20 + (k - 1) * 44, 66, 54 + (k - 1) * 44, 36, 'lf gr') + K.l(20 + (k - 1) * 44, 130, 54 + (k - 1) * 44, 100, 'lf gr')).join('')
      + K.t(332, 18, 'queda 6 = n + 1', 's to', 'end'));
    const B = INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: fac(8) / 3 ** 8 * 1.1 }, { x: 34, y: 150, w: 280, h: 76 });
    h += K.f(v.bar, barras(K, B, Array.from({ length: 8 }, (_, i) => fac(i + 1) / 3 ** (i + 1)), 'fa') + K.l(34, B.Y(0), 314, B.Y(0), 'lm') + K.t(36, 146, 'aₙ = n!/3ⁿ', 's ta', 'start'));
    return h + K.f(v.q, K.t(332, 146, 'aₙ₊₁/aₙ = (n + 1)/3', 's to', 'end'));
  };

  // 3 · la raíz deshace la potencia: aₙ = (n/(2n+1))ⁿ
  const b3 = n => n / (2 * n + 1), P3 = INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: 0.62 }, { x: 34, y: 34, w: 280, h: 186 });
  const raiz = (v, K) => {
    let h = INTK.ejes(K, P3, { dx: 1, dy: 0.1, etx: 'n', ety: '' }) + K.t(8, 18, 'aₙ = (n / (2n + 1))ⁿ', 's ta', 'start')
      + barras(K, P3, Array.from({ length: 8 }, (_, i) => b3(i + 1) ** (i + 1)));
    let pts = '';
    for (let n = 1; n <= 8; n++) pts += K.c(P3.X(n), P3.Y(b3(n)), 4, 'fo');
    h += K.f(v.pts, pts + K.t(314, P3.Y(b3(8)) - 10, 'ⁿ√aₙ', 's to', 'end'));
    h += K.f(v.L, linea(K, P3, 0.5, 'lo d') + K.t(48, P3.Y(0.5) - 6, '1/2', 's to', 'start'));
    return h + K.f(v.g, INTK.curva(K, P3, x => 0.5 ** x, 'la gr', 1, 8.5) + K.t(314, 36, 'se pega a (1/2)ⁿ', 's ta', 'end'));
  };
  const P3b = INTK.plano({ x0: 0.4, x1: 6.6, y0: 0, y1: 4.2 }, { x: 34, y: 30, w: 250, h: 190 });

  // 4 · L = 1: Σ 1/n y Σ 1/n²
  const P4 = INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: 1.08 }, { x: 34, y: 30, w: 280, h: 120 });
  const empate = (v, K) => {
    let h = K.t(8, 18, 'Σ 1/n diverge', 's ta', 'start') + K.t(150, 18, 'Σ 1/n² converge', 's tg', 'start') + K.l(34, P4.Y(0), 314, P4.Y(0), 'lm');
    for (let n = 1; n <= 8; n++) h += K.r(P4.X(n - 0.34), P4.Y(1 / n), P4.X(0.3) - P4.X(0), P4.Y(0) - P4.Y(1 / n), 'fa', 0) + K.r(P4.X(n + 0.04), P4.Y(1 / n ** 2), P4.X(0.3) - P4.X(0), P4.Y(0) - P4.Y(1 / n ** 2), 'fg', 0);
    let pts = '';
    for (let n = 1; n <= 8; n++) pts += K.c(P4.X(n), P4.Y(n / (n + 1)), 3.5, 'fa') + K.c(P4.X(n), P4.Y((n / (n + 1)) ** 2), 3.5, 'fg');
    h += K.f(v.q, pts + K.t(314, P4.Y(0.2), 'puntos: aₙ₊₁/aₙ', 's tm', 'end'));
    h += K.f(v.L, linea(K, P4, 1, 'lf gr d') + K.t(314, P4.Y(1) - 6, 'L = 1 en las dos', 's tf', 'end'));
    const fila = (y, a, b) => K.t(20, y, a, 's ta', 'start') + K.t(332, y, b, 's to', 'end');
    return h + K.f(v.tabla, fila(178, 'factoriales o cⁿ', 'razón') + fila(200, 'todo elevado a la n', 'raíz') + fila(222, 'cociente de polinomios', 'p-serie o comparación'));
  };
  const P4b = INTK.plano({ x0: 0.4, x1: 6.6, y0: 0, y1: 3.2 }, { x: 34, y: 30, w: 250, h: 190 });

  // Problema: las amplitudes de un amortiguador, Aₙ = n²·cⁿ
  const P5 = INTK.plano({ x0: 0.4, x1: 10.6, y0: 0, y1: 1.1 }, { x: 34, y: 40, w: 280, h: 170 });
  const amort = (v, K) => {
    const vals = Array.from({ length: 10 }, (_, i) => (i + 1) ** 2 * v.c ** (i + 1)), hi = Math.max(...vals);
    return K.t(8, 16, 'amplitudes Aₙ = n² · cⁿ', 's ta', 'start') + K.t(8, 32, `c = ${nm(v.c, 1)} (barras a escala de la mayor)`, 's tm', 'start')
      + barras(K, P5, vals.map(a => a / hi), 'fa') + K.l(34, P5.Y(0), 314, P5.Y(0), 'lm');
  };
  // Una práctica con la línea L sobre las barras de los términos.
  const conL = (P, vals, et) => (v, K) => INTK.ejes(K, P, { dx: 1, dy: P.y1 > 3 ? 1 : 0.5, etx: 'n', ety: '' }) + K.t(8, 16, et, 's ta', 'start')
    + barras(K, P, vals.map(a => Math.min(a, P.y1))) + linea(K, P, 1, 'lf d') + linea(K, P, v.L, 'la gr') + K.t(332, 16, `tu L = ${nm(v.L)}`, 's ta', 'end');

  xpLec('int-35', [
    ['El cociente de vecinos',
      xpMira('dibujo', 'Para saber si una serie converge, se compara **cada término con el anterior**.', { dib: vecinos, v: { q: 0, L: 0, g: 0 }, alto: 240 }, [
        ['Los términos n/2ⁿ bajan. ¿Bajan lo bastante rápido para que la suma no crezca sin fin?', {}],
        ['Mira cada término frente al anterior: el cociente aₙ₊₁/aₙ dice por cuánto se multiplica.', { q: 1 }],
        ['Aquí el cociente es (n + 1)/(2n). Al crecer n, se acerca a 1/2.', { L: 1 }, '$\\tfrac{a_{n+1}}{a_n} = \\tfrac{n+1}{2n} \\to \\tfrac{1}{2}$'],
        ['Desde cierto n, cada término es menos de 0.6 veces el anterior: la cola queda bajo una geométrica.', { g: 1 }],
        ['Una geométrica de razón menor que 1 suma algo finito; la cola, que es más chica, también.', {}],
        ['Esa es la prueba de la razón: con L < 1 converge y con L > 1 los términos crecen y diverge.', {}, '$L = \\lim \\left|\\tfrac{a_{n+1}}{a_n}\\right|$'],
      ], 'Prueba de la razón: $L = \\lim \\left|\\tfrac{a_{n+1}}{a_n}\\right|$; con $L < 1$ converge y con $L > 1$ diverge.'),
      xpHaz('dibujo', 'Para $\\sum \\tfrac{n+1}{4^n}$, arrastra **L** al límite del cociente $\\tfrac{a_{n+1}}{a_n}$.', {
        dib: conL(P1b, Array.from({ length: 6 }, (_, i) => a1b(i + 1)), 'aₙ = (n + 1)/4ⁿ'),
        v: { L: 2 }, metas: { L: 0.25 }, alto: 246,
        manijas: [{ k: 'L', min: 0, max: 2, paso: 0.25, rot: () => 'L', en: v => [300, P1b.Y(v.L)], de: (x, y) => P1b.y(y) }],
        lee: v => `Tu valor: $L = ${v.L}$`,
        dice: v => (v.L === 0.25 ? 'Eso: (n + 2)/(n + 1) tiende a 1 y queda 1/4. Converge.' : 'Cancela las potencias de 4 y haz crecer n en lo que queda.') },
        '$\\tfrac{a_{n+1}}{a_n} = \\tfrac{n+2}{n+1}\\cdot\\tfrac{1}{4} \\to \\tfrac{1}{4}$: $L < 1$ y la serie converge.')],
    ['Factoriales que se cancelan',
      xpMira('dibujo', 'Con **factoriales**, el cociente se simplifica casi entero.', { dib: factorial, v: { tach: 0, bar: 0, q: 0 }, alto: 236 }, [
        ['(n + 1)! es n! con un factor más al final: 1 · 2 ··· n · (n + 1).', {}],
        ['Al dividir (n + 1)! entre n!, todo se cancela menos el último factor: queda n + 1, no 1.', { tach: 1 }, '$\\tfrac{(n+1)!}{n!} = n + 1$'],
        ['Para aₙ = n!/3ⁿ el cociente queda (n + 1)/3, que crece sin fin.', { q: 1 }, '$\\tfrac{a_{n+1}}{a_n} = \\tfrac{(n+1)!}{n!}\\cdot\\tfrac{3^n}{3^{n+1}} = \\tfrac{n+1}{3}$'],
        ['L = ∞ > 1: desde a₄ cada término es mayor que el anterior, y la serie diverge.', { bar: 1 }],
        ['Con factoriales casi siempre conviene la razón: se cancelan y queda algo sencillo.', {}],
      ], 'Con factoriales se usa la razón: $\\tfrac{(n+1)!}{n!} = n + 1$.'),
      xpHaz('dibujo', 'Los términos de $\\sum \\tfrac{n!}{10^n}$ bajan y luego crecen. Arrastra **n** al primer valor con $a_{n+1} > a_n$.', {
        dib: (v, K) => {
          const P = INTK.plano({ x0: 0, x1: 16, y0: 0, y1: 1.7 }, { x: 34, y: 40, w: 280, h: 150 }), r = (v.n + 1) / 10;
          let h = INTK.ejes(K, P, { dx: 2, dy: 0.5, etx: 'n', ety: '' }) + linea(K, P, 1, 'lf d') + K.t(8, 16, 'cociente aₙ₊₁/aₙ = (n + 1)/10', 's ta', 'start');
          for (let n = 1; n <= 15; n++) h += K.c(P.X(n), P.Y((n + 1) / 10), 3, n === v.n ? 'fo' : 'fn');
          return h + K.t(332, 34, `con n = ${v.n}: ${nm(r)} ${r > 1 ? '> 1' : r < 1 ? '< 1' : '= 1'}`, 's to', 'end');
        },
        v: { n: 1 }, metas: { n: 10 }, alto: 220,
        manijas: [{ k: 'n', min: 1, max: 15, paso: 1, et: 'n' }],
        lee: v => `$\\tfrac{a_{${v.n + 1}}}{a_{${v.n}}} = \\tfrac{${v.n + 1}}{10}$`,
        dice: v => (v.n === 10 ? 'Eso: 11/10 > 1. Desde ahí crecen y la serie diverge.' : v.n === 9 ? 'Con n = 9 el cociente es 10/10 = 1: a₁₀ es igual a a₉, no mayor.' : 'Busca el primer n con (n + 1)/10 mayor que 1.') },
        '$\\tfrac{a_{n+1}}{a_n} = \\tfrac{n+1}{10} > 1$ desde $n = 10$. El cociente tiende a $\\infty$: la serie diverge.')],
    ['La raíz para potencias n',
      xpMira('dibujo', 'Si **todo el término** está elevado a la $n$, conviene sacar la raíz $n$-ésima.', { dib: raiz, v: { pts: 0, L: 0, g: 0 }, alto: 240 }, [
        ['Aquí todo el término está elevado a la n. El cociente se enreda; la raíz n-ésima no.', {}],
        ['ⁿ√aₙ deshace la potencia: para aₙ = (n/(2n + 1))ⁿ queda la base n/(2n + 1).', { pts: 1 }, '$\\sqrt[n]{a_n} = \\tfrac{n}{2n+1}$'],
        ['Al crecer n, esa base se acerca a 1/2.', { L: 1 }, '$\\tfrac{n}{2n+1} \\to \\tfrac{1}{2}$'],
        ['Entonces aₙ se parece a (1/2)ⁿ: los términos se pegan a una geométrica de razón 1/2.', { g: 1 }],
        ['La regla es la misma de la razón: L < 1 converge, L > 1 diverge y L = 1 no decide.', {}, '$L = \\lim \\sqrt[n]{|a_n|}$'],
      ], 'Prueba de la raíz: $L = \\lim \\sqrt[n]{|a_n|}$, con la misma regla que la razón.'),
      xpHaz('dibujo', 'Para $\\sum \\left(\\tfrac{3n}{n+4}\\right)^n$, arrastra **L** al límite de $\\sqrt[n]{a_n}$.', {
        dib: conL(P3b, Array.from({ length: 6 }, (_, i) => 3 * (i + 1) / (i + 5)), 'raíces ⁿ√aₙ = 3n/(n + 4)'),
        v: { L: 0 }, metas: { L: 3 }, alto: 246,
        manijas: [{ k: 'L', min: 0, max: 4, paso: 0.5, rot: () => 'L', en: v => [300, P3b.Y(v.L)], de: (x, y) => P3b.y(y) }],
        lee: v => `Tu valor: $L = ${v.L}$`,
        dice: v => (v.L === 3 ? 'Eso: 3n/(n + 4) tiende a 3 > 1. Los términos crecen y la serie diverge.' : 'Divide arriba y abajo entre n y haz crecer n.') },
        '$\\sqrt[n]{a_n} = \\tfrac{3n}{n+4} \\to 3$: $L > 1$ y la serie diverge.')],
    ['Cuando L = 1, y cuál escoger',
      xpMira('dibujo', 'Hay series en las que la razón y la raíz **no dicen nada**.', { dib: empate, v: { q: 0, L: 0, tabla: 0 }, alto: 236 }, [
        ['Σ 1/n diverge y Σ 1/n² converge. Mira qué dice la razón de cada una.', {}],
        ['Los cocientes n/(n + 1) y (n/(n + 1))² suben los dos hacia 1.', { q: 1 }],
        ['Las dos dan L = 1, y solo una converge: con L = 1 la prueba no decide.', { L: 1 }],
        ['Pasa con todo cociente de polinomios: ahí se usan la p-serie o la comparación.', {}],
        ['Para escoger, mira la forma del término: factoriales, potencias n o polinomios.', { tabla: 1 }],
      ], 'Con $L = 1$ ni la razón ni la raíz deciden: se usa otra prueba.'),
      xpHaz('dibujo', 'Para $\\sum \\tfrac{2n+1}{n^3}$, arrastra **L** a lo que da la prueba de la razón.', {
        dib: conL(P4b, Array.from({ length: 6 }, (_, i) => { const n = i + 1, a = m => (2 * m + 1) / m ** 3; return a(n + 1) / a(n); }), 'cocientes aₙ₊₁/aₙ'),
        v: { L: 0 }, metas: { L: 1 }, alto: 246,
        manijas: [{ k: 'L', min: 0, max: 3, paso: 0.25, rot: () => 'L', en: v => [300, P4b.Y(v.L)], de: (x, y) => P4b.y(y) }],
        lee: v => `Tu valor: $L = ${v.L}$`,
        dice: v => (v.L === 1 ? 'Eso: L = 1 y la razón no decide. Comparando con 3/n² se ve que converge.' : 'Es un cociente de polinomios: haz crecer n en el cociente.') },
        '$\\tfrac{a_{n+1}}{a_n} \\to 1$: no decide. Como $\\tfrac{2n+1}{n^3} \\le \\tfrac{3}{n^2}$, converge por comparación.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un amortiguador oscila y en la oscilación $n$ su amplitud es $A_n = n^2 c^n$ cm. Arrastra **c** al mayor valor con el que la razón asegura que $\\sum A_n$ es finita.', {
        dib: amort, v: { c: 1.5 }, metas: { c: 0.9 }, alto: 236,
        manijas: [{ k: 'c', min: 0.1, max: 1.5, paso: 0.1, et: 'c' }],
        lee: v => `$\\tfrac{A_{n+1}}{A_n} = \\left(\\tfrac{n+1}{n}\\right)^2 \\cdot ${v.c} \\to ${v.c}$`,
        dice: v => (v.c === 0.9 ? 'Eso: L = 0.9 < 1 y la suma de amplitudes es finita.' : v.c === 1 ? 'Con c = 1 la razón da 1: no decide (y las amplitudes no se apagan).' : v.c > 1 ? 'Con ese c, L > 1: las amplitudes crecen.' : 'Con ese c converge, pero hay uno mayor que también sirve.') },
        '$\\tfrac{A_{n+1}}{A_n} = \\left(\\tfrac{n+1}{n}\\right)^2 c \\to c$: converge si $c < 1$. El mayor de la regla es $c = 0.9$.')],
  ], 'Razón con factoriales y potencias $c^n$, raíz con potencias $n$; $L < 1$ converge, $L > 1$ diverge y $L = 1$ no decide.');
}
;
//#archivo js/explora-int-36.js
// Cálculo Integral · explicación de int-36 «Radio e intervalo de convergencia» (spec 2026-12-07-curso-calculo-integral). Intuición
// primero: una serie de potencias es un polinomio que no termina, y sus sumas parciales se pegan a una curva solo cerca del centro;
// la razón da L = |x − a|/R y de ahí el radio; los casos R = 0 y R = ∞; en los extremos la razón da 1 y se revisan aparte. Los
// ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const tx = (v, d = 3) => String(Math.round(v * 10 ** d) / 10 ** d);
  const recta = (lo, hi, x0 = 24, x1 = 316) => ({ lo, hi, X: v => x0 + (v - lo) / (hi - lo) * (x1 - x0), x: px => lo + (px - x0) / (x1 - x0) * (hi - lo) });
  const eje = (K, L, y, d = 1) => {
    let h = K.l(L.X(L.lo), y, L.X(L.hi), y, 'lm');
    for (let v = Math.ceil(L.lo / d - 1e-9) * d; v <= L.hi + 1e-9; v += d) h += K.l(L.X(v), y - 4, L.X(v), y + 4, 'lm') + K.t(L.X(v), y + 17, nm(v), 's tm');
    return h;
  };
  // Franja de a − R a a + R con sus extremos «(» o «[».
  const franja = (K, L, y, a, R, cls = 'fa', ci = false, cd = false) => {
    if (R === 0) return K.c(L.X(a), y, 6, cls);
    if (!Number.isFinite(R)) return K.r(L.X(L.lo), y - 6, L.X(L.hi) - L.X(L.lo), 12, cls, 3) + K.t(L.X(L.lo) - 2, y + 5, '←', 's ta', 'end') + K.t(L.X(L.hi) + 2, y + 5, '→', 's ta', 'start');
    const i = L.X(Math.max(L.lo, a - R)), d = L.X(Math.min(L.hi, a + R));
    return K.r(i, y - 6, d - i, 12, cls, 3) + K.t(i, y + 6, ci ? '[' : '(', 'ta') + K.t(d, y + 6, cd ? ']' : ')', 'ta');
  };

  // 1 · un polinomio que no termina: Σ xⁿ y sus sumas parciales
  const P1 = INTK.plano({ x0: -1.6, x1: 1.6, y0: -1.5, y1: 6 }, { x: 34, y: 30, w: 280, h: 190 });
  const S = n => x => { let s = 0; for (let k = 0; k <= n; k++) s += x ** k; return s; };
  const poli = (v, K) => {
    let h = K.f(v.ab, K.r(P1.X(-1), P1.Y(P1.y1), P1.X(1) - P1.X(-1), P1.Y(P1.y0) - P1.Y(P1.y1), 'fn', 0)) + INTK.ejes(K, P1, { dx: 0.5, dy: 1 });
    for (const n of [1, 2, 4, 8]) if (v.N >= n - 0.01) h += INTK.curva(K, P1, S(n), n === 8 ? 'la gr' : 'la');
    h += K.f(v.lim, INTK.curva(K, P1, x => 1 / (1 - x), 'lo gr', P1.x0, 0.98));
    h += K.t(8, 18, `Sₙ(x) = 1 + x + x² + … + xⁿ${v.N >= 1 ? `   (hasta n = ${Math.round(v.N)})` : ''}`, 's ta', 'start');
    h += K.f(v.ab, K.t(P1.X(-0.5), P1.Y(4.2), 'aquí se pegan', 's tm'));
    return h + K.f(v.c, K.c(P1.X(0), P1.Y(1), 6, 'fo') + K.t(P1.X(0) + 10, P1.Y(1) + 18, 'centro', 's to', 'start'));
  };
  const P1b = INTK.plano({ x0: -1, x1: 1, y0: -0.5, y1: 9 }, { x: 34, y: 30, w: 280, h: 186 });
  const suma = (v, K) => INTK.ejes(K, P1b, { dx: 0.25, dy: 1 }) + INTK.curva(K, P1b, x => 1 / (1 - x), 'la gr', -1, 0.95)
    + K.l(P1b.X(-1), P1b.Y(4), P1b.X(1), P1b.Y(4), 'lo d') + K.t(P1b.X(-1) + 4, P1b.Y(4) - 6, 'suma 4', 's to', 'start')
    + K.l(P1b.X(v.x), P1b.Y(0), P1b.X(v.x), P1b.Y(1 / (1 - v.x)), 'lm d') + K.c(P1b.X(v.x), P1b.Y(1 / (1 - v.x)), 5, 'fa')
    + K.t(332, 18, `suma: ${nm(1 / (1 - v.x))}`, 's ta', 'end');

  // 2 · el radio con la razón: Σ n xⁿ / 2ⁿ
  const L2 = recta(-4.5, 4.5);
  const razon = (v, K) => {
    const Lv = Math.abs(v.x) / 2, G = recta(0, 2, 60, 300);
    let h = K.t(8, 18, 'Σ n xⁿ / 2ⁿ', 'ta', 'start') + eje(K, L2, 76) + K.f(v.band, franja(K, L2, 76, 0, 2, 'fo'))
      + K.c(L2.X(0), 76, 4, 'fo') + K.c(L2.X(v.x), 76, 7, 'fa') + K.t(L2.X(v.x), 56, `x = ${nm(v.x, 1)}`, 's ta');
    h += K.f(v.g, K.t(8, 150, 'L', 's tm', 'start') + K.l(G.X(0), 146, G.X(2), 146, 'lm') + K.r(G.X(0), 140, G.X(Math.min(Lv, 2)) - G.X(0), 12, Lv < 1 ? 'fa' : 'ff', 3)
      + K.l(G.X(1), 132, G.X(1), 160, 'lo gr') + K.t(G.X(1), 178, '1', 's to') + K.t(332, 200, `L = |x|/2 = ${nm(Lv)}: ${Lv < 1 ? 'converge' : Lv > 1 ? 'diverge' : 'no decide'}`, 's ta', 'end'));
    return h;
  };
  const L2b = recta(-5, 4);
  const borde = (v, K) => {
    const R = v.b + 1;
    return K.t(8, 18, 'Σ n²(x + 1)ⁿ / 2ⁿ', 'ta', 'start') + eje(K, L2b, 110) + franja(K, L2b, 110, -1, Math.max(R, 0), 'fa')
      + K.c(L2b.X(-1), 110, 4, 'fo') + K.t(L2b.X(-1), 90, 'centro', 's tm') + K.t(332, 180, `franja de ${nm(-1 - Math.max(R, 0))} a ${nm(v.b)}`, 's ta', 'end');
  };

  // 3 · R = 0 y R = ∞
  const L3 = recta(-4.5, 4.5);
  const casos = (v, K) => {
    let h = K.f(v.r1, K.t(8, 34, 'Σ n! xⁿ', 'ta', 'start') + eje(K, L3, 66)) + K.f(v.p, franja(K, L3, 66, 0, 0, 'fo') + K.t(L3.X(0), 48, 'solo x = 0', 's to'))
      + K.f(v.q1, K.c(L3.X(1), 66, 6, 'ff') + K.c(L3.X(-2), 66, 6, 'ff') + K.t(L3.X(1), 48, 'diverge', 's tf') + K.t(L3.X(-2), 48, 'diverge', 's tf'));
    h += K.f(v.r2, K.t(8, 116, 'Σ xⁿ / n!', 'ta', 'start') + eje(K, L3, 148)) + K.f(v.all, franja(K, L3, 148, 0, Infinity, 'fo') + K.t(L3.X(0), 130, 'toda la recta', 's to'));
    h += K.f(v.x0, K.t(8, 198, 'converge en x₀ = 3', 'ta', 'start') + eje(K, L3, 230) + franja(K, L3, 230, 0, 3, 'fa') + K.c(L3.X(3), 230, 6, 'fo')
      + K.t(L3.X(0), 212, 'converge seguro', 's to'));
    return h;
  };
  const RS = [0, 1 / 4, 1 / 3, 1 / 2, 1, 2, 3, 4, Infinity], RT = ['0', '1/4', '1/3', '1/2', '1', '2', '3', '4', '∞'], RX = k => 52 + k * 30;
  const regla = (v, K) => K.t(8, 18, 'Σ 3ⁿ xⁿ / n!', 'ta', 'start') + eje(K, L3, 90) + franja(K, L3, 90, 0, RS[v.k], 'fa') + K.c(L3.X(0), 90, 4, 'fo')
    + K.l(RX(0), 180, RX(8), 180, 'lm') + RT.map((t, k) => K.l(RX(k), 176, RX(k), 184, 'lm') + K.t(RX(k), 208, t, 's tm')).join('') + K.t(8, 156, 'radio R', 's tm', 'start');

  // 4 · los extremos: tres series con R = 1
  const L4 = recta(-2, 2, 120, 316);
  const FILAS = [['Σ xⁿ', false, false, 'r1'], ['Σ xⁿ/n', true, false, 'r2'], ['Σ xⁿ/n²', true, true, 'r3']];
  const extremos = (v, K) => FILAS.map(([s, ci, cd, k], j) => {
    const y = 48 + j * 66;
    return K.t(8, y + 5, s, 'ta', 'start') + eje(K, L4, y) + K.f(v[k], franja(K, L4, y, 0, 1, 'fo', ci, cd))
      + K.f(v.e, K.c(L4.X(-1), y, 5, 'fo') + K.c(L4.X(1), y, 5, 'fo')) + K.f(v.q, K.t(L4.X(-1), y - 12, '?', 's to') + K.t(L4.X(1), y - 12, '?', 's to'))
      + K.f(v.t, K.t(8, y + 24, ['(−1, 1)', '[−1, 1)', '[−1, 1]'][j], 's to', 'start'));
  }).join('');
  const L4b = recta(-2, 2, 40, 300);
  const SW = [{ k: 'ci', x: 92, et: 'en x = −1' }, { k: 'cd', x: 252, et: 'en x = 1' }];
  const llaves = (v, K) => {
    let h = K.t(8, 18, 'Σ (−1)ⁿ xⁿ / n   (R = 1)', 'ta', 'start') + eje(K, L4b, 62) + franja(K, L4b, 62, 0, 1, 'fa', v.ci === 1, v.cd === 1);
    for (const w of SW) h += K.l(w.x, 140, w.x, 176, 'lm gr') + K.t(w.x, 120, w.et, 's tm') + K.t(w.x + 22, 144, 'entra', 's tm', 'start') + K.t(w.x + 22, 180, 'no entra', 's tm', 'start');
    return h;
  };

  // Problema: el sensor calibrado en 20 °C
  const L5 = recta(10, 30, 30, 310);
  const sensor = (v, K) => K.t(8, 18, 'Σ (T − 20)ⁿ / (n²·5ⁿ)', 'ta', 'start') + eje(K, L5, 110, 5)
    + K.r(L5.X(Math.min(v.a, v.b)), 104, Math.abs(L5.X(v.b) - L5.X(v.a)), 12, 'fa', 3) + K.c(L5.X(20), 110, 4, 'fo') + K.t(L5.X(20), 90, 'calibración', 's tm')
    + K.t(332, 170, `de ${v.a} °C a ${v.b} °C`, 's ta', 'end') + K.t(L5.X(30) + 2, 140, 'T', 's tm', 'start');

  xpLec('int-36', [
    ['Un polinomio que no termina',
      xpMira('dibujo', 'Una **serie de potencias** es un polinomio que nunca termina; sus sumas parciales son polinomios comunes.', { dib: poli, v: { N: 0, lim: 0, ab: 0, c: 0 }, alto: 232 }, [
        ['Una serie de potencias es un polinomio que nunca termina: 1 + x + x² + x³ + …', { N: 1 }, '$\\sum_{n=0}^{\\infty} x^n = 1 + x + x^2 + x^3 + \\cdots$'],
        ['Si la cortamos en xⁿ queda un polinomio común: la suma parcial Sₙ. Aquí van S₁ y S₂.', { N: 2 }],
        ['Con más términos, cerca de 0 los polinomios se pegan a una sola curva: 1/(1 − x).', { N: 8, lim: 1 }, '$\\tfrac{1}{1 - x}$'],
        ['Lejos de 0 se abren como un abanico: ahí la suma no se estabiliza.', { ab: 1 }],
        ['Cada x fija da una serie de números. Esta converge si |x| < 1: es la geométrica de razón x.', { lim: 0 }],
        ['En el centro, x = 0, siempre converge: todos los términos son 0 menos el primero.', { c: 1 }],
      ], 'Una serie de potencias es un polinomio infinito: para cada $x$ converge o no, y en el centro siempre converge.'),
      xpHaz('dibujo', 'Mueve **x** hasta el punto donde la serie $1 + x + x^2 + \\cdots$ suma **4**.', {
        dib: suma, v: { x: 0 }, metas: { x: 0.75 }, alto: 232,
        manijas: [{ k: 'x', min: -0.875, max: 0.875, paso: 0.125, rot: () => 'x', en: v => [P1b.X(v.x), P1b.Y(0)], de: x => P1b.x(x) }],
        lee: v => `$1 + x + x^2 + \\cdots = \\tfrac{1}{1 - x} = ${tx(1 / (1 - v.x))}$`,
        dice: v => (v.x === 0.75 ? 'Eso: 1/(1 − 0.75) = 4.' : 'Mira la altura del punto sobre la curva: debe llegar a la línea de 4.') },
        '$\\sum x^n = \\tfrac{1}{1 - x}$ si $|x| < 1$: con $x = \\tfrac{3}{4}$ suma $4$.')],
    ['El radio con la razón',
      xpMira('dibujo', 'Con $x$ fija se usa la **prueba de la razón**: el límite depende de dónde está $x$.', { dib: razon, v: { x: 1, g: 0, band: 0 }, alto: 214 }, [
        ['¿Para qué x converge Σ n xⁿ/2ⁿ? Fijamos una x y le aplicamos la prueba de la razón.', {}, '$a_n = \\tfrac{n\\,x^n}{2^n}$'],
        ['Se divide un término entre el anterior: queda (n + 1)/n por |x|/2.', { g: 1 }, '$\\left|\\tfrac{a_{n+1}}{a_n}\\right| = \\tfrac{n+1}{n}\\cdot\\tfrac{|x|}{2}$'],
        ['Cuando n crece, (n + 1)/n tiende a 1. El límite es L = |x|/2: depende de dónde está x.', { x: 1.5 }],
        ['Si x se aleja del centro, L crece. En x = 3, L = 1.5: la serie diverge.', { x: 3 }],
        ['La razón pide L < 1, o sea |x| < 2. Ese 2 es el radio de convergencia R.', { x: 1, band: 1 }, '$\\tfrac{|x|}{2} < 1 \\iff |x| < 2 = R$'],
        ['Con centro a, la cuenta da |x − a| < R: un intervalo de a − R a a + R.', { x: -1.5 }, '$|x - a| < R$'],
      ], 'La razón da $L = \\tfrac{|x - a|}{R}$: converge si $|x - a| < R$ y diverge si $|x - a| > R$.'),
      xpHaz('dibujo', 'La serie $\\sum \\tfrac{n^2 (x + 1)^n}{2^n}$ tiene centro $-1$. Arrastra el **borde derecho** de su franja de convergencia.', {
        dib: borde, v: { b: 3 }, metas: { b: 1 }, alto: 200,
        manijas: [{ k: 'b', min: -1, max: 3.5, paso: 0.5, rot: () => 'b', en: v => [L2b.X(v.b), 110], de: x => L2b.x(x) }],
        lee: v => `Borde derecho en $x = ${v.b}$: radio $${v.b + 1}$ desde el centro $-1$`,
        dice: v => (v.b === 1 ? 'Eso: la razón da |x + 1|/2, así que R = 2 y el borde es −1 + 2 = 1.' : v.b === 2 ? 'Ese es R medido desde 0; el centro es −1.' : 'La razón da |x + 1|/2: halla R y súmalo al centro −1.') },
        '$\\tfrac{(n+1)^2}{n^2}\\cdot\\tfrac{|x + 1|}{2} \\to \\tfrac{|x + 1|}{2} < 1$: $R = 2$ y la franja va de $-3$ a $1$.')],
    ['R = 0 y R = ∞',
      xpMira('dibujo', 'El radio puede ser **cero** o **infinito**.', { dib: casos, v: { r1: 0, q1: 0, p: 0, r2: 0, all: 0, x0: 0 }, alto: 262 }, [
        ['Hay series que solo convergen en su centro. Mira Σ n! xⁿ.', { r1: 1 }],
        ['Su razón es (n + 1)·|x|. Para cualquier x ≠ 0 eso crece sin límite: diverge.', { q1: 1 }, '$\\left|\\tfrac{a_{n+1}}{a_n}\\right| = (n+1)|x| \\to \\infty$'],
        ['Solo en x = 0 la serie converge. El intervalo es un punto: R = 0.', { q1: 0, p: 1 }],
        ['En el otro extremo está Σ xⁿ/n!. Su razón es |x|/(n + 1).', { r2: 1 }, '$\\left|\\tfrac{a_{n+1}}{a_n}\\right| = \\tfrac{|x|}{n+1} \\to 0$'],
        ['Eso tiende a 0 para toda x, menor que 1: converge en toda la recta, R = ∞.', { all: 1 }],
        ['Y si una serie converge en un x₀, converge en todo punto más cerca del centro que x₀.', { x0: 1 }],
      ], '$R = 0$: solo el centro. $R = \\infty$: toda la recta. Si converge en $x_0$, converge más cerca del centro.'),
      xpHaz('dibujo', 'Arrastra por la regla el radio de convergencia de $\\sum \\tfrac{3^n x^n}{n!}$.', {
        dib: regla, v: { k: 4 }, metas: { k: 8 }, alto: 222,
        manijas: [{ k: 'k', min: 0, max: 8, paso: 1, rot: v => RT[v.k], en: v => [RX(v.k), 180], de: x => (x - 52) / 30 }],
        lee: v => `Tu radio: $R = ${RT[v.k] === '∞' ? '\\infty' : RT[v.k]}$`,
        dice: v => (v.k === 8 ? 'Eso: la razón 3|x|/(n + 1) tiende a 0 para toda x.' : v.k === 6 ? 'El 3 no es el radio: la razón 3|x|/(n + 1) tiende a 0 sea cual sea x.' : 'Calcula la razón: 3|x|/(n + 1). ¿A qué tiende cuando n crece?') },
        '$\\tfrac{3|x|}{n+1} \\to 0 < 1$ para toda $x$: $R = \\infty$.')],
    ['Los extremos, uno por uno',
      xpMira('dibujo', 'En los **extremos** la razón no decide: cada uno se revisa aparte.', { dib: extremos, v: { e: 0, q: 0, t: 0, r1: 0, r2: 0, r3: 0 }, alto: 214 }, [
        ['En los extremos, |x − a| = R, la razón da exactamente 1: la prueba no decide.', { e: 1 }, '$L = \\tfrac{|x - a|}{R} = 1$'],
        ['Hay que poner cada extremo en la serie y usar otra prueba. Tres series con R = 1:', { e: 0, q: 1 }],
        ['Σ xⁿ: en x = 1 suma 1 + 1 + …; en x = −1 oscila. Ningún extremo entra.', { q: 0, r1: 1 }],
        ['Σ xⁿ/n: en x = 1 es la armónica y diverge; en x = −1 alterna y converge.', { r2: 1 }],
        ['Σ xⁿ/n²: en x = ±1 es una serie p con p = 2. Los dos extremos entran.', { r3: 1 }],
        ['Mismo radio, tres intervalos distintos: los extremos siempre se revisan aparte.', { t: 1 }],
      ], 'En $x = a \\pm R$ la razón no decide: cada extremo se sustituye en la serie y se revisa con otra prueba.'),
      xpHaz('dibujo', 'La serie $\\sum \\tfrac{(-1)^n x^n}{n}$ tiene $R = 1$. Decide con los interruptores si entra cada extremo.', {
        dib: llaves, v: { ci: 0, cd: 0 }, metas: { ci: 0, cd: 1 }, alto: 196,
        manijas: SW.map(s => ({ k: s.k, min: 0, max: 1, paso: 1, en: v => [s.x, v[s.k] ? 140 : 176], de: (x, y) => (y < 158 ? 1 : 0) })),
        lee: v => `Tu intervalo: $${v.ci ? '[' : '('}-1, 1${v.cd ? ']' : ')'}$`,
        dice: v => (v.ci === 0 && v.cd === 1 ? 'Eso: en x = 1 queda Σ (−1)ⁿ/n, que converge; en x = −1, Σ 1/n, que diverge.' : 'Pon cada extremo en la serie: (−1)ⁿ(−1)ⁿ = 1 y (−1)ⁿ·1ⁿ = (−1)ⁿ.') },
        'En $x = 1$ queda $\\sum \\tfrac{(-1)^n}{n}$ (converge) y en $x = -1$, $\\sum \\tfrac{1}{n}$ (diverge): $(-1, 1]$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un sensor se calibra en 20 °C con la serie $\\sum \\tfrac{(T - 20)^n}{n^2\\,5^n}$. Arrastra **a** y **b** a los extremos del rango de $T$ donde converge.', {
        dib: sensor, v: { a: 10, b: 30 }, metas: { a: 15, b: 25 }, alto: 190,
        manijas: ['a', 'b'].map(k => ({ k, min: 10, max: 30, paso: 1, rot: () => k, en: v => [L5.X(v[k]), 110], de: x => L5.x(x) })),
        lee: v => `De $${v.a}$ °C a $${v.b}$ °C`,
        dice: v => (v.a === 15 && v.b === 25 ? 'Eso: R = 5 y en T = 15 y T = 25 queda una serie p con p = 2: entran los dos.' : 'La razón da |T − 20|/5: halla R y mide desde 20 hacia los dos lados.') },
        '$R = 5$ y en los extremos queda $\\sum \\tfrac{(\\pm 1)^n}{n^2}$, que converge: de 15 °C a 25 °C, extremos incluidos.')],
  ], 'Una serie de potencias converge en un intervalo de centro $a$ y radio $R$, que da la razón, y cada extremo se revisa aparte.');
}
;
//#archivo js/explora-int-37.js
// Cálculo Integral · explicación de int-37 «Funciones como series» (spec 2026-12-07-curso-calculo-integral). Intuición primero: la
// geométrica 1 + x + x² + … se pega a 1/(1 − x) entre −1 y 1 y es el molde; sustituyendo, multiplicando, derivando e integrando
// término a término salen otras funciones (con su radio y, al integrar, su constante). Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  // Suma parcial de una serie de potencias: coeficiente c(n) por x^(e(n)), de n = 0 a N − 1.
  const parcial = (c, e, N) => x => { let s = 0; for (let n = 0; n < N; n++) s += c(n) * x ** e(n); return s; };

  // 1 · el molde: 1/(1 − x) y sus sumas parciales
  const P1 = INTK.plano({ x0: -1.8, x1: 1.6, y0: -2.5, y1: 6 }, { x: 34, y: 30, w: 280, h: 190 });
  const molde = (v, K) => {
    let h = K.f(v.band, K.r(P1.X(-1), P1.Y(P1.y1), P1.X(1) - P1.X(-1), P1.Y(P1.y0) - P1.Y(P1.y1), 'fn', 0))
      + INTK.ejes(K, P1, { dx: 1, dy: 2 }) + INTK.curva(K, P1, x => 1 / (1 - x), 'la gr') + K.t(P1.X(0.55), P1.Y(5.6), 'y = 1/(1 − x)', 's ta', 'end');
    if (v.n > 0) h += INTK.curva(K, P1, parcial(() => 1, n => n, Math.round(v.n)), 'lg gr') + K.t(332, 18, `${Math.round(v.n)} términos`, 's tg', 'end');
    h += K.f(v.band, K.t(P1.X(0), P1.Y(P1.y0) + 14, 'aquí sirve: −1 < x < 1', 's to'));
    return h;
  };
  const P1b = { x: 40, y: 40, w: 90, h: 170 };
  const pila = (v, K) => {
    const Y = 2, sc = P1b.h / Y, by = P1b.y + P1b.h;
    let h = K.l(P1b.x, by, P1b.x + P1b.w, by, 'lm') + K.l(P1b.x, by, P1b.x, P1b.y, 'lm') + K.l(P1b.x, by - 1.25 * sc, P1b.x + P1b.w + 10, by - 1.25 * sc, 'lo d')
      + K.t(P1b.x + P1b.w + 12, by - 1.25 * sc + 4, 'meta 1.25', 's to', 'start') + K.t(P1b.x - 6, by - sc + 4, '1', 's tm', 'end');
    let s = 0;
    for (let n = 0; n < 8; n++) { const t = v.x ** n; h += K.r(P1b.x + 12, by - (s + t) * sc, P1b.w - 24, t * sc, n % 2 ? 'fg' : 'fa', 0); s += t; }
    h += K.t(P1b.x + P1b.w / 2, 26, '1 + x + … + x⁷', 's tm');
    for (let n = 0; n < 8; n++) h += K.r(196 + n * 16, 170 - 100 * v.x ** n, 12, 100 * v.x ** n, 'fa', 0) + K.t(202 + n * 16, 184, String(n), 's tm');
    return h + K.t(256, 60, 'términos xⁿ', 's tm') + K.l(192, 170, 326, 170, 'lm');
  };

  // 2 · sustituir: 1/(1 + x²) = Σ (−1)ⁿ x²ⁿ
  const P2 = INTK.plano({ x0: -2.2, x1: 2.2, y0: -0.8, y1: 1.6 }, { x: 34, y: 30, w: 280, h: 190 });
  const sustituye = (v, K) => {
    let h = K.f(v.band, K.r(P2.X(-1), P2.Y(P2.y1), P2.X(1) - P2.X(-1), P2.Y(P2.y0) - P2.Y(P2.y1), 'fn', 0))
      + INTK.ejes(K, P2, { dx: 1, dy: 0.5 }) + INTK.curva(K, P2, x => 1 / (1 + x * x), 'la gr') + K.t(8, 18, 'y = 1/(1 + x²)', 's ta', 'start');
    if (v.n > 0) h += INTK.curva(K, P2, parcial(n => (-1) ** n, n => 2 * n, Math.round(v.n)), 'lg gr');
    h += K.f(v.u, K.t(332, 18, 'u = −x²', 's to', 'end'));
    h += K.f(v.mul, INTK.curva(K, P2, x => x / (1 + x * x), 'lo gr') + K.t(332, 36, 'y = x/(1 + x²)', 's to', 'end'));
    return h;
  };
  const P2b = INTK.plano({ x0: -4.5, x1: 4.5, y0: -0.6, y1: 1.4 }, { x: 34, y: 30, w: 280, h: 170 });

  // 3 · derivar término a término: las fichas del molde bajan
  const P3 = INTK.plano({ x0: -0.95, x1: 0.95, y0: -0.3, y1: 9 }, { x: 34, y: 112, w: 280, h: 100 });
  const deriva = (v, K) => {
    const arr = ['1', 'x', 'x²', 'x³', 'x⁴'], aba = ['0', '1', '2x', '3x²', '4x³'];
    let h = '';
    arr.forEach((s, i) => { h += K.r(26 + i * 62, 14, 50, 24, 'fn', 6) + K.t(51 + i * 62, 31, s, 's ta'); });
    h += K.f(v.d, arr.map((_, i) => K.l(51 + i * 62, 42, 51 + i * 62, 58, 'lm') + K.r(26 + i * 62, 62, 50, 24, i === 0 && v.cero ? 'ff' : 'fn', 6) + K.t(51 + i * 62, 79, aba[i], `s ${i === 0 && v.cero ? 'tf' : 'tg'}`)).join(''));
    h += INTK.ejes(K, P3, { dx: 0.5, dy: 4, rotx: x => nm(x) }) + K.f(v.band, K.r(P3.X(-0.95), P3.Y(P3.y1), P3.X(0.95) - P3.X(-0.95), P3.Y(P3.y0) - P3.Y(P3.y1), 'fn', 0));
    h += K.f(v.r, INTK.curva(K, P3, x => 1 / (1 - x) ** 2, 'la gr') + INTK.curva(K, P3, parcial(n => n + 1, n => n, 5), 'lg d') + K.t(332, 108, 'y = 1/(1 − x)²', 's ta', 'end'));
    return h;
  };

  // 4 · integrar término a término: ln(1 + x) y su constante
  const P4 = INTK.plano({ x0: -0.95, x1: 1.6, y0: -2.2, y1: 2.4 }, { x: 34, y: 30, w: 280, h: 190 });
  const lnS = parcial(n => (-1) ** n / (n + 1), n => n + 1, 9);
  const integra = (v, K) => {
    let h = INTK.ejes(K, P4, { dx: 0.5, dy: 1, rotx: x => nm(x) }) + K.t(8, 18, 'C + x − x²/2 + x³/3 − …', 's ta', 'start');
    if (v.fam > 0) for (const C of [-1.5, -0.75, 0.75, 1.5]) h += K.f(v.fam, INTK.curva(K, P4, x => C + lnS(x), 'lm'));
    h += INTK.curva(K, P4, x => v.C + lnS(x), 'lg gr', -0.95, 1);
    h += K.f(v.pt, K.c(P4.X(0), P4.Y(0), 5, 'fo') + K.t(P4.X(0) + 8, P4.Y(0) + 18, 'en x = 0: ln 1 = 0 = C', 's to', 'start'));
    h += K.f(v.ln, INTK.curva(K, P4, x => Math.log(1 + x), 'la gr') + K.t(332, 36, 'y = ln(1 + x)', 's ta', 'end'));
    return h;
  };
  const P4b = INTK.plano({ x0: -0.95, x1: 1.6, y0: -2.2, y1: 3.4 }, { x: 34, y: 30, w: 280, h: 190 });

  // Problema: lanzar una moneda hasta que salga cara
  const P5 = INTK.plano({ x0: 0, x1: 9, y0: 0, y1: 0.6 }, { x: 40, y: 40, w: 190, h: 150 }), CB = { x: 272, y: 30, w: 44, h: 170 };
  const moneda = (v, K) => {
    let h = INTK.ejes(K, P5, { dx: 1, dy: 0.2, etx: 'n', ety: '', roty: y => nm(y) }) + K.t(8, 18, 'términos n/2ⁿ', 's ta', 'start');
    for (let n = 1; n <= 8; n++) { const t = n / 2 ** n; h += K.r(P5.X(n - 0.35), P5.Y(t), P5.X(0.7) - P5.X(0), P5.Y(0) - P5.Y(t), n % 2 ? 'fa' : 'fg', 0); }
    const Y = y => CB.y + CB.h - y / 5 * CB.h;
    h += K.r(CB.x, CB.y, CB.w, CB.h, 'fn', 2) + K.r(CB.x, Y(v.m), CB.w, Y(0) - Y(v.m), 'fk', 0);
    for (let k = 0; k <= 5; k++) h += K.t(CB.x - 4, Y(k) + 4, String(k), 's tm', 'end');
    return h + K.t(CB.x + CB.w / 2, CB.y + CB.h + 18, `promedio: ${nm(v.m, 1)}`, 's tm');
  };

  xpLec('int-37', [
    ['La geométrica como molde',
      xpMira('dibujo', 'Una función con forma de fracción puede escribirse como un **polinomio que no se acaba**.', { dib: molde, v: { n: 0, band: 0 }, alto: 232 }, [
        ['Esta es y = 1/(1 − x). La meta: escribirla como un polinomio sin fin.', {}],
        ['Empezamos con 1 + x: una recta que la toca en x = 0.', { n: 2 }],
        ['Con 1 + x + x² + x³ se pega más. Cada término corrige un poco al anterior.', { n: 4 }],
        ['Con nueve términos casi no se distinguen… pero solo entre −1 y 1.', { n: 9, band: 1 }],
        ['Fuera de esa franja los términos crecen y la suma se dispara: ahí la serie no sirve.', { n: 10 }],
        ['Es la geométrica de razón x. Este es el molde de toda la lección.', {}, '$\\frac{1}{1 - x} = \\sum_{n=0}^{\\infty} x^n, \\quad |x| < 1$'],
      ], 'La geométrica $\\sum x^n$ vale $\\tfrac{1}{1 - x}$ cuando $|x| < 1$: es el molde de las demás series.'),
      xpHaz('dibujo', 'La suma completa $1 + x + x^2 + \\dots$ debe valer **1.25**. Mueve la razón $x$ hasta lograrlo.', {
        dib: pila, v: { x: 0 }, metas: { x: 0.2 }, alto: 250,
        manijas: [{ k: 'x', min: 0, max: 0.9, paso: 0.1, et: 'razón x' }],
        lee: v => `$1 + x + x^2 + \\dots = \\tfrac{1}{1 - ${v.x}} = ${nm(1 / (1 - v.x))}$`,
        dice: v => (v.x === 0.2 ? 'Eso: 1/(1 − 0.2) = 1/0.8 = 1.25.' : 'La suma completa es 1/(1 − x): iguálala a 1.25.') },
        '$\\tfrac{1}{1 - x} = 1.25$ da $1 - x = 0.8$: $x = 0.2$.')],
    ['Sustituir en el molde',
      xpMira('dibujo', 'Si una función se parece a $\\tfrac{1}{1 - u}$, basta **cambiar la x del molde** por esa u.', { dib: sustituye, v: { n: 0, band: 0, u: 0, mul: 0 }, alto: 232 }, [
        ['Ahora y = 1/(1 + x²). Existe para todo x, pero no tiene la forma del molde… todavía.', {}],
        ['Como 1 + x² = 1 − (−x²), queda 1/(1 − u) con u = −x².', { u: 1 }, '$\\frac{1}{1 + x^2} = \\frac{1}{1 - (-x^2)}$'],
        ['En el molde se cambia cada x por −x²: sale 1 − x² + x⁴ − x⁶ + …', { n: 4 }, '$\\sum_{n=0}^{\\infty} (-x^2)^n = \\sum_{n=0}^{\\infty} (-1)^n x^{2n}$'],
        ['La condición también se sustituye: |−x²| < 1, o sea |x| < 1.', { band: 1, n: 8 }],
        ['La curva sigue en todo x, pero la serie solo sirve en la franja. Ojo con eso.', { n: 9 }],
        ['Multiplicar por x corre las potencias: x/(1 + x²) = x − x³ + x⁵ − …, mismo radio.', { mul: 1, n: 0 }, '$\\frac{x}{1 + x^2} = \\sum_{n=0}^{\\infty} (-1)^n x^{2n+1}$'],
      ], 'Se sustituye $u$ en el molde y en la condición $|u| < 1$; multiplicar por $x^m$ corre los exponentes.'),
      xpHaz('dibujo', 'La serie de $\\tfrac{1}{1 + x^2/9}$ sale con $u = -\\tfrac{x^2}{9}$. Arrastra el borde **r** de la franja hasta el radio donde sirve.', {
        dib: (v, K) => K.r(P2b.X(-v.r), P2b.Y(P2b.y1), P2b.X(v.r) - P2b.X(-v.r), P2b.Y(P2b.y0) - P2b.Y(P2b.y1), 'fn', 0) + INTK.ejes(K, P2b, { dx: 1, dy: 0.5 })
          + INTK.curva(K, P2b, x => 1 / (1 + x * x / 9), 'la gr') + K.t(8, 18, 'y = 1/(1 + x²/9)', 's ta', 'start'),
        v: { r: 1 }, metas: { r: 3 }, alto: 236,
        manijas: [{ k: 'r', min: 0.5, max: 4, paso: 0.5, rot: () => 'r', en: v => [P2b.X(v.r), P2b.Y(0)], de: x => P2b.x(x) }],
        lee: v => `$|x| < ${v.r}$`,
        dice: v => (v.r === 3 ? 'Eso: |x²/9| < 1 da x² < 9, o sea |x| < 3.' : v.r === 1 ? 'El 1 es el radio en u. Pide |x²/9| < 1 y despeja x.' : 'Pide |−x²/9| < 1 y despeja x.') },
        '$\\left|-\\tfrac{x^2}{9}\\right| < 1$ da $x^2 < 9$: el radio es 3, no 1.')],
    ['Derivar término a término',
      xpMira('dibujo', 'Dentro de su radio, una serie se **deriva como un polinomio**: cada término por su lado.', { dib: deriva, v: { d: 0, cero: 0, r: 0, band: 0 }, alto: 232 }, [
        ['Arriba, los términos del molde: 1, x, x², x³, x⁴…', {}],
        ['Cada término se deriva solo: el exponente pasa al frente y baja uno.', { d: 1 }, '$\\frac{d}{dx}\\, x^n = n\\,x^{n-1}$'],
        ['El 1 se vuelve 0 y desaparece: la nueva suma empieza en n = 1. Cuidado con el índice.', { cero: 1 }],
        ['Lo que queda es la serie de la derivada: 1/(1 − x)² = 1 + 2x + 3x² + …', { r: 1 }, '$\\frac{1}{(1 - x)^2} = \\sum_{n=1}^{\\infty} n\\,x^{n-1}$'],
        ['El radio no cambia: la nueva serie sirve en el mismo |x| < 1.', { band: 1 }],
      ], 'Derivando término a término: $\\tfrac{1}{(1 - x)^2} = \\sum_{n=1}^{\\infty} n x^{n-1}$, con el mismo radio.'),
      xpHaz('dibujo', 'En $\\tfrac{1}{(1 - x)^2} = \\sum c_n x^n$, ¿cuánto vale el coeficiente $c_9$ de $x^9$? Mueve el valor.', {
        dib: (v, K) => K.r(30, 40, 120, 36, 'fn', 8) + K.t(90, 64, 'x¹⁰ del molde', 's ta') + K.l(150, 58, 196, 58, 'lm') + K.t(173, 50, 'd/dx', 's tm')
          + K.r(196, 40, 120, 36, 'fn', 8) + K.t(256, 64, `${v.c}·x⁹`, 's tg') + K.t(170, 120, `c₉ = ${v.c}`, 'ta'),
        v: { c: 0 }, metas: { c: 10 }, alto: 200,
        manijas: [{ k: 'c', min: 0, max: 12, paso: 1, et: 'coeficiente c₉' }],
        lee: v => `$c_9 = ${v.c}$`,
        dice: v => (v.c === 10 ? 'Eso: x¹⁰ se deriva a 10x⁹.' : v.c === 9 ? 'El x⁹ sale de derivar x¹⁰: baja el 10.' : 'Busca qué término del molde, al derivarlo, deja x⁹.') },
        'El $x^9$ de la derivada viene de $x^{10}$, que baja un 10: $c_9 = 10$.')],
    ['Integrar término a término',
      xpMira('dibujo', 'También se **integra término a término**… pero toda integral trae su constante.', { dib: integra, v: { fam: 0, C: 0.75, pt: 0, ln: 0 }, alto: 232 }, [
        ['Cada xⁿ se integra a xⁿ⁺¹/(n + 1): el exponente sube y se divide entre él.', {}, '$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$'],
        ['Integrando 1/(1 + x) = 1 − x + x² − … sale C + x − x²/2 + …', {}, '$\\int \\frac{dx}{1 + x} = C + \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{n+1}}{n+1}$'],
        ['Esa C no se ve en la serie: hay una curva por cada C, una familia entera.', { fam: 1 }],
        ['Para hallarla se mira x = 0: todos los términos valen 0 y ln(1 + 0) = 0. Entonces C = 0.', { fam: 0, C: 0, pt: 1 }],
        ['Así ln(1 + x) = x − x²/2 + x³/3 − …, con el mismo radio 1.', { ln: 1 }, '$\\ln(1 + x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{n+1}}{n+1}$'],
        ['Igual con 1/(1 + x²): arctan x = x − x³/3 + x⁵/5 − …, con C = arctan 0 = 0.', { pt: 0 }, '$\\arctan x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+1}}{2n+1}$'],
      ], 'Integrando término a término sale la serie más una constante, que se halla en $x = 0$; el radio no cambia.'),
      xpHaz('dibujo', 'Una función cumple $g\'(x) = \\tfrac{1}{1 + x}$ y $g(0) = 1.5$. Su serie es $C + x - \\tfrac{x^2}{2} + \\dots$: arrastra la curva hasta la **C** correcta.', {
        dib: (v, K) => INTK.ejes(K, P4b, { dx: 0.5, dy: 1, rotx: x => nm(x) }) + INTK.curva(K, P4b, x => v.C + lnS(x), 'lg gr', -0.95, 1)
          + K.c(P4b.X(0), P4b.Y(1.5), 5, 'fo') + K.t(P4b.X(0) + 8, P4b.Y(1.5) - 8, 'g(0) = 1.5', 's to', 'start'),
        v: { C: 0 }, metas: { C: 1.5 }, alto: 236,
        manijas: [{ k: 'C', min: -2, max: 3, paso: 0.5, rot: () => 'C', en: v => [P4b.X(0), P4b.Y(v.C)], de: (x, y) => P4b.y(y) }],
        lee: v => `$C = ${v.C}$`,
        dice: v => (v.C === 1.5 ? 'Eso: en x = 0 la serie vale C, y g(0) = 1.5.' : v.C === 0 ? 'Sin constante la curva pasa por el origen: olvidaste C.' : 'En x = 0 la serie vale C: ¿cuánto vale g ahí?') },
        'En $x = 0$ todos los términos se anulan y la serie vale $C$; como $g(0) = 1.5$, $C = 1.5$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Se lanza una moneda hasta que sale cara: el promedio de lanzamientos es $\\sum \\tfrac{n}{2^n}$. Usa $\\sum n x^n = \\tfrac{x}{(1 - x)^2}$ y sube la barra hasta ese promedio.', {
        dib: moneda, v: { m: 0 }, metas: { m: 2 }, alto: 236,
        manijas: [{ k: 'm', min: 0, max: 5, paso: 0.5, rot: () => 'm', en: v => [CB.x + CB.w / 2, CB.y + CB.h - v.m / 5 * CB.h], de: (x, y) => (CB.y + CB.h - y) / CB.h * 5 }],
        lee: v => `Tu promedio: $${v.m}$`,
        dice: v => (v.m === 2 ? 'Eso: con x = 1/2, (1/2)/(1/2)² = 2 lanzamientos.' : v.m === 4 ? 'Ese 4 es Σ n xⁿ⁻¹: falta multiplicar por x = 1/2.' : 'Usa x/(1 − x)² con x = 1/2.') },
        'Con $x = \\tfrac{1}{2}$: $\\tfrac{x}{(1 - x)^2} = \\tfrac{1/2}{1/4} = 2$ lanzamientos en promedio.')],
  ], 'El molde $\\tfrac{1}{1 - x} = \\sum x^n$ se sustituye, se multiplica, se deriva y se integra; cuidado con el radio y la constante.');
}
;
//#archivo js/explora-int-38.js
// Cálculo Integral · explicación de int-38 «Taylor y Maclaurin» (spec 2026-12-07-curso-calculo-integral). Intuición primero: un
// polinomio que copia el valor, la pendiente, la curvatura… de f en un punto; derivar n veces xⁿ deja n!, de ahí cₙ = f⁽ⁿ⁾(a)/n!;
// el ciclo de derivadas del seno y el coseno; la binomial para cualquier k; y combinar series para límites e integrales. Los
// ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const fa = n => (n <= 1 ? 1 : n * fa(n - 1));
  // Polinomio de Taylor de grado n de eˣ centrado en a.
  const Te = (n, a) => x => { let s = 0; for (let k = 0; k <= n; k++) s += Math.exp(a) * (x - a) ** k / fa(k); return s; };

  // 1 · copiar las derivadas: eˣ y sus polinomios
  const P1 = INTK.plano({ x0: -2.5, x1: 2.5, y0: -1.5, y1: 7 }, { x: 34, y: 30, w: 280, h: 190 });
  const copia = (v, K) => {
    const a = v.a, n = Math.round(v.n);
    let h = INTK.ejes(K, P1, { dx: 1, dy: 2 }) + INTK.curva(K, P1, Math.exp, 'lg gr') + K.t(P1.X(2.4), P1.Y(6.5), 'y = eˣ', 's tg', 'end');
    h += INTK.curva(K, P1, Te(n, a), 'la gr') + K.c(P1.X(a), P1.Y(Math.exp(a)), 5, 'fo');
    h += K.t(8, 18, `T${'₀₁₂₃'[n]}: copia ${['el valor', 'valor y pendiente', 'hasta la curvatura', 'tres derivadas'][n]}`, 's ta', 'start');
    h += K.f(v.d, K.t(8, 38, 'derivar n veces xⁿ deja n!', 's to', 'start'));
    return h + K.f(v.c, K.t(332, 18, a ? 'centro a = 1' : 'centro 0', 's to', 'end'));
  };
  const P1b = INTK.plano({ x0: -2.2, x1: 2.2, y0: -1, y1: 12 }, { x: 34, y: 30, w: 280, h: 160 });

  // 2 · el ciclo del seno
  const P2 = INTK.plano({ x0: -5, x1: 5, y0: -2.4, y1: 2.4 }, { x: 34, y: 92, w: 280, h: 140 });
  const DS = ['sen', 'cos', '−sen', '−cos'], V0 = ['0', '1', '0', '−1'];
  const ps = (n, cos) => x => { let s = 0; for (let k = 0; k < n; k++) { const m = cos ? 2 * k : 2 * k + 1; s += (k % 2 ? -1 : 1) * x ** m / fa(m); } return s; };
  const ciclo = (v, K) => {
    let h = '';
    DS.forEach((d, i) => {
      const x = 52 + i * 76;
      h += K.f(v.ci, K.r(x - 28, 14, 56, 24, 'fn', 6) + K.t(x, 31, d, 's ta') + (i < 3 ? K.ar(x + 30, 26, x + 46, 26, 'lm') : ''))
        + K.f(v.va, K.t(x, 58, `en 0: ${V0[i]}`, `s ${V0[i] === '0' ? 'tm' : 'to'}`));
    });
    h += K.f(v.ci, K.t(332, 31, '↺', 'ta', 'end'));
    h += INTK.ejes(K, P2, { dx: 1, dy: 1 }) + INTK.curva(K, P2, v.cs ? Math.cos : Math.sin, 'lg gr');
    if (v.n >= 1) h += INTK.curva(K, P2, ps(Math.round(v.n), v.cs), 'la gr') + K.t(8, 84, `${Math.round(v.n)} término${v.n >= 1.5 ? 's' : ''}`, 's ta', 'start');
    return h + K.t(332, 84, v.cs ? 'y = cos x' : 'y = sen x', 's tg', 'end');
  };

  // 3 · la binomial con k = −1/2
  const P3 = INTK.plano({ x0: -0.9, x1: 1.6, y0: 0, y1: 3 }, { x: 34, y: 30, w: 280, h: 180 });
  const Cb = (k, n) => { let c = 1; for (let i = 0; i < n; i++) c *= (k - i); return c / fa(n); };
  const Tb = (k, n) => x => { let s = 0; for (let m = 0; m <= n; m++) s += Cb(k, m) * x ** m; return s; };
  const binom = (v, K) => {
    let h = INTK.ejes(K, P3, { dx: 0.5, dy: 1 }) + K.l(P3.X(1), P3.Y(0), P3.X(1), P3.Y(3), 'lm d') + K.l(P3.X(-1), P3.Y(0), P3.X(-1), P3.Y(3), 'lm d');
    h += K.f(v.cu, INTK.curva(K, P3, x => 1 / Math.sqrt(1 + x), 'lg gr', -0.85, 1.6) + K.t(P3.X(-0.6), P3.Y(2.6), 'y = 1/√(1 + x)', 's tg', 'start'));
    if (v.n >= 1) h += INTK.curva(K, P3, Tb(-0.5, Math.round(v.n)), 'la gr') + K.t(332, 18, `${Math.round(v.n) + 1} términos`, 's ta', 'end');
    h += K.f(v.e, INTK.curva(K, P3, x => (1 + x) ** 2, 'lo gr') + K.t(P3.X(0.9), P3.Y(2.8), 'y = (1 + x)²', 's to', 'end'));
    h += K.f(v.fa, K.t(8, 18, 'derivadas en 0: k, k(k − 1), k(k − 1)(k − 2), …', 's to', 'start'));
    return h + K.f(v.r, K.t(P3.X(1), P3.Y(0.2), '|x| < 1', 's to', 'end'));
  };

  // 4 · un límite con series: (eˣ − 1 − x)/x² → 1/2
  const P4 = INTK.plano({ x0: -3, x1: 3, y0: -0.2, y1: 2.2 }, { x: 34, y: 30, w: 280, h: 190 });
  const h4 = x => (Math.abs(x) < 1e-6 ? NaN : (Math.exp(x) - 1 - x) / (x * x));
  const limite = (v, K) => INTK.ejes(K, P4, { dx: 1, dy: 0.5 }) + K.f(v.g, INTK.curva(K, P4, h4, 'la gr', -3, 3) + K.t(8, 18, 'y = (eˣ − 1 − x)/x²', 's ta', 'start'))
    + K.f(v.g, K.c(P4.X(0), P4.Y(0.5), 5, 'fn')) + K.f(v.h, K.l(P4.X(-3), P4.Y(0.5), P4.X(3), P4.Y(0.5), 'lo d'))
    + K.t(332, 18, ['en eˣ: x → x³', '0/0 en x = 0', 'se cancelan 1 y x', 'límite 1/2', 'término a término'][Math.round(v.k)], 's to', 'end');

  // Problema: el carrito de v(t) = sen t / t
  const P5 = INTK.plano({ x0: 0, x1: 1.6, y0: 0, y1: 1.15 }, { x: 34, y: 24, w: 280, h: 110 });
  const XT = d => 34 + (d - 0.8) / 0.3 * 272, YT = 196;
  const carrito = (v, K) => {
    let h = INTK.ejes(K, P5, { dx: 0.5, dy: 0.5, etx: 't', ety: 'v' }) + INTK.area(K, P5, t => (t ? Math.sin(t) / t : 1), 0, 1, 'fn')
      + INTK.curva(K, P5, t => (t ? Math.sin(t) / t : 1), 'la gr') + K.t(332, 20, 'v = sen t / t', 's ta', 'end');
    h += K.l(34, YT, 306, YT, 'lm');
    for (let k = 0; k <= 6; k++) { const d = 0.8 + k * 0.05; h += K.l(XT(d), YT - 4, XT(d), YT + 4, 'lm') + K.t(XT(d), YT + 18, nm(d), 's tm'); }
    return h + K.r(XT(v.d) - 14, YT - 30, 28, 14, 'fa', 3) + K.t(8, 160, `distancia: ${nm(v.d)} m`, 's ta', 'start');
  };

  xpLec('int-38', [
    ['Copiar las derivadas',
      xpMira('dibujo', 'Un polinomio puede **imitar** a una función cerca de un punto si copia su valor, su pendiente, su curvatura…', { dib: copia, v: { n: 0, a: 0, c: 0, d: 0 }, alto: 232 }, [
        ['Queremos un polinomio que imite a eˣ cerca de 0. Primero copiamos su valor: T₀ = 1.', {}],
        ['Luego la pendiente: eˣ sube con pendiente 1 en 0, así que T₁ = 1 + x es la recta tangente.', { n: 1 }],
        ['Después la curvatura: un término con x² dobla la recta y la pega más a la curva.', { n: 2 }],
        ['Derivar n veces cₙxⁿ deja cₙ · n!. Para copiar la derivada n-ésima hay que dividir entre n!.', { d: 1 }, '$c_n = \\tfrac{f^{(n)}(0)}{n!}$'],
        ['En eˣ todas las derivadas valen 1 en 0: cada coeficiente es 1/n!.', { n: 3, d: 0 }, '$e^x = 1 + x + \\tfrac{x^2}{2!} + \\tfrac{x^3}{3!} + \\cdots$'],
        ['Con otro centro a se copia todo en a: derivadas en a y potencias de (x − a).', { a: 1, c: 1 }, '$f(x) = \\sum \\tfrac{f^{(n)}(a)}{n!}(x - a)^n$'],
      ], 'La serie de Taylor de $f$ en $a$ es $\\sum \\tfrac{f^{(n)}(a)}{n!}(x - a)^n$; con $a = 0$ se llama de Maclaurin.'),
      xpHaz('dibujo', 'Una función cumple $g\'\'(0) = 10$. Arrastra el coeficiente $c_2$ que lleva $x^2$ en su serie de Maclaurin.', {
        dib: (v, K) => INTK.ejes(K, P1b, { dx: 1, dy: 2 }) + INTK.curva(K, P1b, x => v.c * x * x, 'la gr') + K.t(8, 18, `y = ${nm(v.c)}x²`, 's ta', 'start'),
        v: { c: 0 }, metas: { c: 5 }, alto: 240,
        manijas: [{ k: 'c', min: 0, max: 10, paso: 1, et: 'coeficiente de x²' }],
        lee: v => `$c_2 = ${v.c}$`,
        dice: v => (v.c === 5 ? 'Eso: 10 / 2! = 5.' : v.c === 10 ? 'Falta dividir entre 2! = 2.' : 'Divide la segunda derivada entre 2!.') },
        '$c_2 = \\tfrac{g\'\'(0)}{2!} = \\tfrac{10}{2} = 5$: derivar dos veces $5x^2$ da 10.')],
    ['Seno y coseno',
      xpMira('dibujo', 'Las derivadas del seno **dan vueltas**, y eso decide qué potencias van en su serie.', { dib: ciclo, v: { ci: 0, va: 0, n: 0, cs: 0 }, alto: 240 }, [
        ['Al derivar el seno se pasa por cos, −sen y −cos, y se vuelve a sen: un ciclo de cuatro.', { ci: 1 }],
        ['Evaluadas en 0, esas derivadas dan 0, 1, 0, −1, y luego otra vez lo mismo.', { va: 1 }],
        ['Los ceros borran las potencias pares: el seno solo lleva x, x³, x⁵…, con signos alternos.', { n: 1 }, '$\\operatorname{sen} x = x - \\tfrac{x^3}{3!} + \\tfrac{x^5}{5!} - \\cdots$'],
        ['Cada término nuevo pega la suma al seno un poco más lejos del 0.', { n: 4 }],
        ['El coseno empieza el ciclo un paso después: en 0 da 1, 0, −1, 0 y solo lleva pares.', { cs: 1, n: 3 }, '$\\cos x = 1 - \\tfrac{x^2}{2!} + \\tfrac{x^4}{4!} - \\cdots$'],
      ], 'El seno lleva solo potencias impares y el coseno solo pares, con signos alternos y el factorial abajo.'),
      xpHaz('dibujo', 'En la serie del coseno, ¿qué lleva el término $\\tfrac{x^8}{8!}$? Elige $+$, $-$ o $0$ (no va).', {
        dib: (v, K) => K.t(170, 40, '1 − x²/2! + x⁴/4! − x⁶/6! …  x⁸/8!', 's ta') + K.t(170, 80, v.s > 0 ? '+ x⁸/8!' : v.s < 0 ? '− x⁸/8!' : 'sin x⁸', 'ta'),
        v: { s: 0 }, metas: { s: 1 }, alto: 150,
        manijas: [{ k: 's', min: -1, max: 1, paso: 1, et: 'signo del término' }],
        lee: v => `Signo: $${v.s > 0 ? '+' : v.s < 0 ? '-' : '0'}$`,
        dice: v => (v.s === 1 ? 'Eso: la octava derivada del coseno es cos, y en 0 vale 1.' : v.s === 0 ? 'x⁸ es potencia par: en el coseno sí va.' : 'Los signos alternan: x⁴ lleva +, x⁶ −, y x⁸…') },
        'Ocho derivadas son dos vueltas del ciclo: $\\cos^{(8)}(0) = \\cos 0 = 1$, así que el término es $+\\tfrac{x^8}{8!}$.')],
    ['La serie binomial',
      xpMira('dibujo', 'Con Taylor, **(1 + x)ᵏ** tiene serie para cualquier exponente, no solo los enteros.', { dib: binom, v: { n: 0, cu: 0, r: 0, e: 0, fa: 0 }, alto: 232 }, [
        ['Con k entero positivo, (1 + x)ᵏ se desarrolla y se acaba: (1 + x)² = 1 + 2x + x².', { e: 1 }],
        ['Sus derivadas en 0 son k, k(k − 1), k(k − 1)(k − 2)…: cada una baja un factor.', { e: 0, fa: 1 }],
        ['Divididas entre n! dan los coeficientes, y la fórmula sirve para cualquier k.', { cu: 1 }, '$(1 + x)^k = 1 + kx + \\tfrac{k(k-1)}{2!}x^2 + \\tfrac{k(k-1)(k-2)}{3!}x^3 + \\cdots$'],
        ['Con k = −1/2 sale 1 − x/2 + 3x²/8 − 5x³/16 + …, que imita a 1/√(1 + x).', { fa: 0, n: 3 }],
        ['Si k no es entero positivo la serie no se acaba, y converge cuando |x| < 1.', { n: 6, r: 1 }],
      ], 'Para cualquier $k$, $(1 + x)^k = \\sum \\tfrac{k(k-1)\\cdots(k-n+1)}{n!}x^n$ cuando $|x| < 1$.'),
      xpHaz('dibujo', 'Arrastra el coeficiente de $x^2$ en la serie de $(1 + x)^{-2}$.', {
        dib: (v, K) => K.t(170, 40, '(1 + x)⁻² = 1 − 2x + c₂x² + …', 's ta') + K.t(170, 80, `c₂ = ${nm(v.c)}`, 'ta'),
        v: { c: 0 }, metas: { c: 3 }, alto: 150,
        manijas: [{ k: 'c', min: -6, max: 6, paso: 1, et: 'coeficiente de x²' }],
        lee: v => `$c_2 = ${v.c}$`,
        dice: v => (v.c === 3 ? 'Eso: (−2)(−3)/2! = 3.' : v.c === 6 ? 'Eso es k(k − 1): falta dividir entre 2!.' : 'Usa k(k − 1)/2! con k = −2.') },
        '$\\tfrac{k(k-1)}{2!} = \\tfrac{(-2)(-3)}{2} = 3$: $(1 + x)^{-2} = 1 - 2x + 3x^2 - \\cdots$.')],
    ['Combinar series',
      xpMira('dibujo', 'Las series conocidas se **combinan**, y con eso se rompen límites e integrales difíciles.', { dib: limite, v: { g: 0, h: 0, k: 0 }, alto: 232 }, [
        ['Para la serie de e^(x³) no hay que derivar: basta poner x³ donde iba x en la de eˣ.', {}, '$e^{x^3} = 1 + x^3 + \\tfrac{x^6}{2!} + \\cdots$'],
        ['Un límite 0/0 se vuelve fácil. Esta función parece atascada en x = 0.', { g: 1, k: 1 }],
        ['Con la serie, eˣ − 1 − x = x²/2! + x³/3! + …: el 1 y la x se cancelan.', { k: 2 }, '$e^x - 1 - x = \\tfrac{x^2}{2!} + \\tfrac{x^3}{3!} + \\cdots$'],
        ['Al dividir entre x² queda 1/2 + x/6 + …, que tiende a 1/2.', { h: 1, k: 3 }],
        ['Y una integral sin primitiva elemental se hace término a término.', { k: 4 }, '$\\int e^{x^3}dx = C + x + \\tfrac{x^4}{4} + \\tfrac{x^7}{7 \\cdot 2!} + \\cdots$'],
      ], 'Sustituir y multiplicar series conocidas da nuevas series, útiles para límites e integrales.'),
      xpHaz('dibujo', 'Con la serie de $e^{2x}$, arrastra el valor de $\\lim_{x \\to 0} \\tfrac{e^{2x} - 1}{x}$.', {
        dib: (v, K) => K.t(170, 40, 'e²ˣ = 1 + 2x + (2x)²/2! + …', 's ta') + K.t(170, 80, `límite = ${nm(v.L)}`, 'ta'),
        v: { L: 0 }, metas: { L: 2 }, alto: 150,
        manijas: [{ k: 'L', min: 0, max: 4, paso: 0.5, et: 'límite' }],
        lee: v => `$L = ${v.L}$`,
        dice: v => (v.L === 2 ? 'Eso: (2x + 2x² + …)/x = 2 + 2x + … → 2.' : v.L === 1 ? 'Ese es el de eˣ: aquí cada x va multiplicada por 2.' : 'Resta 1, divide entre x y deja que x → 0.') },
        '$\\tfrac{e^{2x} - 1}{x} = \\tfrac{2x + 2x^2 + \\cdots}{x} = 2 + 2x + \\cdots \\to 2$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un carrito va a $v(t) = \\tfrac{\\operatorname{sen} t}{t}$ m/s. Con tres términos de su serie, arrastra el carrito a lo que recorre de 0 a 1 s (en centésimas).', {
        dib: carrito, v: { d: 0.8 }, metas: { d: 0.95 }, alto: 224,
        manijas: [{ k: 'd', min: 0.8, max: 1.1, paso: 0.01, rot: () => 'd', en: v => [XT(v.d), YT], de: x => 0.8 + (x - 34) / 272 * 0.3 }],
        lee: v => `$d \\approx ${v.d}$ m`,
        dice: v => (v.d === 0.95 ? 'Eso: 1 − 1/18 + 1/600 ≈ 0.946 m.' : v.d === 1 ? 'Ese es solo el primer término: el de t²/3! resta.' : v.d === 0.94 ? 'Casi: suma también el tercer término, 1/600.' : 'Divide la serie del seno entre t e integra de 0 a 1.') },
        '$\\int_0^1 \\tfrac{\\operatorname{sen} t}{t}\\,dt = 1 - \\tfrac{1}{18} + \\tfrac{1}{600} - \\cdots \\approx 0.946$ m.')],
  ], 'La serie de Taylor copia todas las derivadas en el centro: $c_n = \\tfrac{f^{(n)}(a)}{n!}$; las conocidas se combinan.');
}
;
//#archivo js/explora-int-39.js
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
