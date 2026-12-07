// Cálculo Integral · explicación de int-4 «Propiedades y valor medio» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// las reglas de la integral son las de las áreas; m y M atrapan el área; el promedio es la altura que nivela la montaña.
// Los ejemplos no son los de los ejercicios.
{
  const num = (v, d = 1) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  // Plano: B = { x0, x1, y0, y1 } en unidades y caja { x, y, w, h } en píxeles.
  const pl = (B, c) => { const ux = c.w / (B.x1 - B.x0), uy = c.h / (B.y1 - B.y0); return { ...B, X: x => c.x + (x - B.x0) * ux, Y: y => c.y + c.h - (y - B.y0) * uy, x: px => B.x0 + (px - c.x) / ux, y: py => B.y0 + (c.y + c.h - py) / uy }; };
  const ejes = (K, P, dx = 1, dy = 1) => {
    let h = '';
    for (let x = P.x0; x <= P.x1 + 1e-9; x += dx) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), 'ls') + K.t(P.X(x), P.Y(P.y0) + 14, num(x), 's tm');
    for (let y = P.y0; y <= P.y1 + 1e-9; y += dy) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), 'ls') + (y ? K.t(P.X(P.x0) - 6, P.Y(y) + 4, num(y), 's tm', 'end') : '');
    return h + K.l(P.X(P.x0), P.Y(0), P.X(P.x1), P.Y(0), 'lm') + K.l(P.X(P.x0), P.Y(P.y0), P.X(P.x0), P.Y(P.y1), 'lm');
  };
  const pts = (P, f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [P.X(x), P.Y(f(x))]; });
  const curva = (K, P, f, a, b, cls = 'la gr') => K.pl(pts(P, f, a, b), cls);
  const area = (K, P, f, a, b, cls = 'fa', g = () => 0) => (b > a ? K.p([...pts(P, f, a, b), ...pts(P, g, a, b).reverse()], cls) : '');
  const poli = q => x => { for (let i = 0; i < q.length - 1; i++) if (x <= q[i + 1][0] + 1e-12 || i === q.length - 2) return q[i][1] + (q[i + 1][1] - q[i][1]) * (x - q[i][0]) / (q[i + 1][0] - q[i][0]); return q.at(-1)[1]; };

  // 1 · reglas: f(x) = 1 + x/2 en [0, 6], área 15
  const f1 = x => 1 + x / 2, P1 = pl({ x0: 0, x1: 6, y0: 0, y1: 9 }, { x: 34, y: 24, w: 270, h: 180 });
  const izq1 = c => c + c * c / 4;
  const reglas = (v, K) => {
    const g = x => v.k * f1(x);
    let h = ejes(K, P1);
    h += v.cut > 0.5 ? area(K, P1, g, 0, 2, 'fg') + area(K, P1, g, 2, 6, 'fa') : area(K, P1, g, 0, 6, 'fa');
    h += curva(K, P1, g, 0, 6) + K.f(v.tot, K.t(P1.X(4), P1.Y(1), `área ${num(15 * v.k)}`, 'ta'));
    h += K.f(v.cut, K.l(P1.X(2), P1.Y(0), P1.X(2), P1.Y(g(2)), 'lf gr') + K.t(P1.X(1), P1.Y(0.5), '3', 's tg') + K.t(P1.X(4), P1.Y(2.3), '12', 's ta'));
    h += K.f(v.cero, K.l(P1.X(4), P1.Y(0), P1.X(4), P1.Y(g(4)), 'lo gr') + K.t(P1.X(4) + 6, P1.Y(g(4)) - 8, '∫₄⁴ f = 0', 's to', 'start'));
    h += K.f(v.rev, K.ar(P1.X(6), 14, P1.X(0) + 4, 14, 'lf') + K.t(P1.X(3), 30, 'de 6 a 0: −15', 's tf'));
    return h;
  };
  const pared = (v, K) => { const c = v.c, L = izq1(c);
    return ejes(K, P1) + area(K, P1, f1, 0, c, 'fg') + area(K, P1, f1, c, 6, 'fa') + curva(K, P1, f1, 0, 6) + K.l(P1.X(c), P1.Y(0), P1.X(c), P1.Y(f1(c)), 'lf gr')
      + K.t(40, 16, `izquierda ${num(L, 2)}`, 's tg', 'start') + K.t(304, 16, `derecha ${num(15 - L, 2)}`, 's ta', 'end'); };

  // 2 · comparar y acotar: f(x) = 5 − (x − 2)²/2 en [0, 4]
  const f2 = x => 5 - (x - 2) ** 2 / 2, P2 = pl({ x0: 0, x1: 5, y0: 0, y1: 8 }, { x: 34, y: 28, w: 270, h: 176 });
  const cotas = (v, K) => {
    let h = ejes(K, P2) + K.f(v.M, K.r(P2.X(0), P2.Y(5), P2.X(4) - P2.X(0), P2.Y(0) - P2.Y(5), 'fF', 0)) + area(K, P2, f2, 0, 4, 'fa')
      + K.f(v.m, K.r(P2.X(0), P2.Y(3), P2.X(4) - P2.X(0), P2.Y(0) - P2.Y(3), 'fo', 0));
    h += K.f(v.g, curva(K, P2, x => f2(x) + 1.5, 0, 4, 'lg gr') + K.t(P2.X(4) + 6, P2.Y(f2(4) + 1.5), 'g', 's tg', 'start')) + curva(K, P2, f2, 0, 4) + K.t(P2.X(4) + 6, P2.Y(f2(4)) + 4, 'f', 's ta', 'start');
    h += K.f(v.m, K.l(P2.X(0), P2.Y(3), P2.X(4.6), P2.Y(3), 'lo gr') + K.t(P2.X(4.7), P2.Y(3) + 14, 'm = 3', 's to', 'start'));
    h += K.f(v.M, K.l(P2.X(0), P2.Y(5), P2.X(4.6), P2.Y(5), 'lf gr') + K.t(P2.X(4.7), P2.Y(5) - 6, 'M = 5', 's tf', 'start'));
    return h + K.f(v.t, K.c(P2.X(2), P2.Y(5), 6, 'fk') + K.c(P2.X(0), P2.Y(3), 5, 'fk') + K.c(P2.X(4), P2.Y(3), 5, 'fk'));
  };
  const h2 = x => 4 + x - x * x / 4, P2b = pl({ x0: 0, x1: 6, y0: 0, y1: 8 }, { x: 34, y: 20, w: 252, h: 184 });
  const techo = (v, K) => ejes(K, P2b) + area(K, P2b, h2, 0, 6, 'fa') + curva(K, P2b, h2, 0, 6)
    + K.l(P2b.X(0), P2b.Y(v.M), P2b.X(6), P2b.Y(v.M), 'lf gr') + K.t(40, 14, `M·6 = ${v.M * 6}`, 's tf', 'start');

  // 3 · nivelar la montaña: perfil (0,2) (2,8) (4,2) (6,2), área 24, promedio 4
  const Q3 = [[0, 2], [2, 8], [4, 2], [6, 2]], P3 = pl({ x0: 0, x1: 6, y0: 0, y1: 9 }, { x: 34, y: 24, w: 270, h: 180 });
  const monta = (v, K) => {
    const q = Q3.map(([x, y]) => [x, y + (4 - y) * v.t]), F = poli(q), F0 = poli(Q3);
    let h = ejes(K, P3) + area(K, P3, F, 0, 6, 'fa') + K.pl(q.map(([x, y]) => [P3.X(x), P3.Y(y)]), 'la gr');
    h += K.f(v.h * (1 - v.t), area(K, P3, x => Math.max(F0(x), 4), 0, 6, 'ff', () => 4) + area(K, P3, () => 4, 0, 6, 'fo', x => Math.min(F0(x), 4)));
    h += K.f(v.h, K.l(P3.X(0), P3.Y(4), P3.X(6), P3.Y(4), 'lo gr d') + K.t(P3.X(6) + 4, P3.Y(4) + 4, '4', 's to', 'start'));
    h += K.t(304, 16, 'área 24', 's ta', 'end');
    return h + K.f(v.c, [2 / 3, 10 / 3].map(c => K.c(P3.X(c), P3.Y(4), 6, 'fk') + K.l(P3.X(c), P3.Y(0), P3.X(c), P3.Y(4), 'lm d') + K.t(P3.X(c), P3.Y(0) - 6, 'c', 's')).join(''));
  };
  const T3 = [[0, 0], [2, 8], [4, 4]], f3 = poli(T3), P3b = pl({ x0: 0, x1: 4, y0: 0, y1: 9 }, { x: 40, y: 22, w: 240, h: 182 });
  const nivel = (v, K) => ejes(K, P3b) + area(K, P3b, f3, 0, 4, 'fa') + K.pl(T3.map(([x, y]) => [P3b.X(x), P3b.Y(y)]), 'la gr')
    + K.r(P3b.X(0), P3b.Y(v.h), P3b.X(4) - P3b.X(0), P3b.Y(0) - P3b.Y(v.h), 'fo', 0) + K.l(P3b.X(0), P3b.Y(v.h), P3b.X(4), P3b.Y(v.h), 'lo gr')
    + K.t(304, 14, `rectángulo ${num(4 * v.h)}`, 's to', 'end');
  const punto = (v, K) => ejes(K, P3b) + area(K, P3b, f3, 0, 4, 'fa') + K.pl(T3.map(([x, y]) => [P3b.X(x), P3b.Y(y)]), 'la gr')
    + K.l(P3b.X(0), P3b.Y(5), P3b.X(4), P3b.Y(5), 'lo d') + K.t(P3b.X(4) + 4, P3b.Y(5) + 4, '5', 's to', 'start')
    + K.l(P3b.X(v.c), P3b.Y(0), P3b.X(v.c), P3b.Y(f3(v.c)), 'lf gr') + K.c(P3b.X(v.c), P3b.Y(f3(v.c)), 5, 'fk') + K.t(304, 14, `f(${num(v.c)}) = ${num(f3(v.c))}`, 's tf', 'end');

  // Problema: potencia de un panel solar de 6 h a 18 h (sube a 6 kW al mediodía)
  const T4 = [[6, 0], [12, 6], [18, 0]], f4 = poli(T4), P4 = pl({ x0: 6, x1: 18, y0: 0, y1: 7 }, { x: 34, y: 22, w: 264, h: 168 });
  const panel = (v, K) => ejes(K, P4, 2, 1) + area(K, P4, f4, 6, 18, 'fa') + K.pl(T4.map(([x, y]) => [P4.X(x), P4.Y(y)]), 'la gr')
    + K.r(P4.X(6), P4.Y(v.p), P4.X(18) - P4.X(6), P4.Y(0) - P4.Y(v.p), 'fo', 0) + K.l(P4.X(6), P4.Y(v.p), P4.X(18), P4.Y(v.p), 'lo gr')
    + K.t(40, 14, 'kW', 's tm', 'start') + K.t(304, 14, `${num(v.p)} kW · 12 h = ${num(12 * v.p)} kWh`, 's to', 'end');

  xpLec('int-4', [
    ['Reglas de la integral',
      xpMira('dibujo', 'La integral de una función positiva es un **área**, y las áreas siguen reglas que ya conoces.', { dib: reglas, v: { tot: 0, cut: 0, cero: 0, rev: 0, k: 1 }, alto: 230 }, [
        ['Esta es la región bajo f entre 0 y 6. Su área es la integral: aquí vale 15.', { tot: 1 }, '$\\int_0^6 f(x)\\,dx = 15$'],
        ['Una pared en x = 2 parte el área en dos piezas, de 3 y de 12. Juntas suman 15.', { cut: 1 }, '$\\int_0^2 f + \\int_2^6 f = 3 + 12 = 15$'],
        ['Si una integral empieza y termina en el mismo punto no hay franja: vale 0.', { cero: 1 }, '$\\int_4^4 f(x)\\,dx = 0$'],
        ['Recorrer de 6 hacia 0 es ir al revés: la misma área, con el signo cambiado.', { rev: 1, cero: 0 }, '$\\int_6^0 f(x)\\,dx = -\\int_0^6 f(x)\\,dx = -15$'],
        ['Si la altura se duplica, el área también: las constantes salen de la integral.', { k: 2, rev: 0, cut: 0 }, '$\\int_0^6 2f(x)\\,dx = 2 \\cdot 15 = 30$'],
        ['Y la integral de una suma es la suma de las integrales. Juntas: linealidad.', {}, '$\\int (af + bg) = a\\int f + b\\int g$'],
      ], 'Las integrales se parten, se escalan y se suman como áreas; con límites iguales dan 0 y al revés cambian de signo.'),
      xpHaz('dibujo', 'Con la misma f, $\\int_0^6 f = 15$. Mueve la pared **c** hasta que la pieza de la derecha, $\\int_c^6 f\\,dx$, valga **7**.', { dib: pared, v: { c: 1 }, metas: { c: 4 }, alto: 230,
        manijas: [{ k: 'c', min: 0, max: 6, paso: 1, en: v => [P1.X(v.c), P1.Y(0)], de: x => P1.x(x) }],
        lee: v => `$\\int_0^{${v.c}} f + \\int_{${v.c}}^6 f = ${num(izq1(v.c), 2)} + ${num(15 - izq1(v.c), 2)} = 15$`,
        dice: v => (v.c === 4 ? 'Justo: a la izquierda quedan 8 y a la derecha 7. Las piezas suman 15.' : 15 - izq1(v.c) > 7 ? 'A la derecha sobra área: corre la pared hacia la derecha.' : 'A la derecha falta área: corre la pared hacia la izquierda.') },
        'Si a la derecha deben quedar 7, a la izquierda quedan $15 - 7 = 8$: la pared va en $c = 4$.')],
    ['Comparar y acotar',
      xpMira('dibujo', 'Sin calcular una integral ya se puede decir **entre qué valores** está.', { dib: cotas, v: { g: 0, m: 0, M: 0, t: 0 }, alto: 230 }, [
        ['Si g va siempre por encima de f, la región bajo g contiene a la de f: su integral es mayor.', { g: 1 }, '$f \\le g \\;\\Rightarrow\\; \\int_a^b f \\le \\int_a^b g$'],
        ['Una recta horizontal también es una función. Bájala hasta el punto más bajo de f en [0, 4]: m = 3.', { g: 0, m: 1 }],
        ['Como f nunca baja de 3, el rectángulo de altura 3 queda debajo de toda la región.', {}, '$m(b-a) = 3 \\cdot 4 = 12$'],
        ['Sube otra recta hasta el punto más alto, M = 5: su rectángulo cubre toda la región.', { M: 1 }, '$M(b-a) = 5 \\cdot 4 = 20$'],
        ['El área queda atrapada entre los dos rectángulos.', {}, '$12 \\le \\int_0^4 f(x)\\,dx \\le 20$'],
        ['Ojo: el máximo está adentro, en x = 2. En las dos puntas f vale 3: mirar solo los extremos engaña.', { t: 1 }],
        ['Y si los límites van al revés, las dos integrales cambian de signo y la desigualdad se voltea.', {}, '$\\int_4^0 f \\ge \\int_4^0 g$'],
      ], 'Con el mínimo m y el máximo M de f en [a, b]: m(b − a) ≤ ∫ f ≤ M(b − a). Mayor función, mayor integral.'),
      xpHaz('dibujo', 'Arrastra la recta **M** hasta la altura más baja que quede **por encima de toda la curva** en $[0, 6]$.', { dib: techo, v: { M: 8 }, metas: { M: 5 }, alto: 230,
        manijas: [{ k: 'M', min: 0, max: 8, paso: 1, en: v => [P2b.X(6) + 20, P2b.Y(v.M)], de: (x, y) => P2b.y(y) }],
        lee: v => `$\\int_0^6 f(x)\\,dx \\le ${v.M} \\cdot 6 = ${v.M * 6}$`,
        dice: v => (v.M === 5 ? 'Toca el punto más alto, en x = 2: la cota de arriba es 5 · 6 = 30.' : v.M < 5 ? 'La curva se sale por encima de M: súbela.' : 'Queda por encima, pero sobra espacio: bájala hasta tocar la curva.') },
        'El punto más alto está adentro: en $x = 2$ la curva vale $4 + 2 - 1 = 5$. Así $\\int_0^6 f \\le 30$.')],
    ['Nivelar la montaña',
      xpMira('dibujo', 'El **valor promedio** de una función no es el promedio de dos números: es una altura.', { dib: monta, v: { t: 0, h: 0, c: 0 }, alto: 230 }, [
        ['Piensa en la región como un montón de arena sobre [0, 6]. Su área es 24.', {}, '$\\int_0^6 f(x)\\,dx = 24$'],
        ['Aplana la arena sin sacar ni meter: queda un rectángulo con la misma área.', { t: 1 }],
        ['Su altura es el valor promedio de f: el área repartida en todo el ancho.', { h: 1 }, '$f_{\\text{prom}} = \\tfrac{1}{6 - 0}\\int_0^6 f(x)\\,dx = \\tfrac{24}{6} = 4$'],
        ['Vuelve la montaña: lo que sobresale de la línea llena justo los huecos de debajo.', { t: 0 }],
        ['f es continua y pasa por arriba y por debajo de 4: en algún punto c la toca. Aquí, en dos.', { c: 1 }, '$f(c) = 4$'],
        ['Ese es el teorema del valor medio para integrales: el área es f(c) por el ancho.', {}, '$\\int_a^b f(x)\\,dx = f(c)(b-a)$'],
      ], 'El valor promedio es el área entre el ancho; si f es continua, existe c en [a, b] con f(c) igual a ese promedio.'),
      xpHaz('dibujo', 'La región del dibujo tiene área 20 sobre $[0, 4]$. Arrastra la altura **h** del rectángulo hasta **nivelarla**: misma área.', { dib: nivel, v: { h: 8 }, metas: { h: 5 }, alto: 230,
        manijas: [{ k: 'h', min: 0, max: 9, paso: 0.5, en: v => [P3b.X(4) + 24, P3b.Y(v.h)], de: (x, y) => P3b.y(y) }],
        lee: v => `$4 \\cdot ${v.h} = ${num(4 * v.h)}$ contra el área $20$`,
        dice: v => (v.h === 5 ? 'Nivelado: 4 · 5 = 20. El promedio de f en [0, 4] es 5.' : 4 * v.h > 20 ? 'El rectángulo tiene más área que la región: bájalo.' : 'El rectángulo tiene menos área que la región: súbelo.') },
        'La altura que nivela es $\\tfrac{20}{4} = 5$: el valor promedio. No es la mitad del pico, que es 4: es área entre ancho.'),
      xpHaz('dibujo', 'El promedio de esa f es 5. Mueve **c** hasta un punto donde $f(c) = 5$: el c del teorema del valor medio.', { dib: punto, v: { c: 0 }, cumple: v => f3(v.c) === 5, sol: { c: 3.5 }, alto: 230,
        manijas: [{ k: 'c', min: 0, max: 4, paso: 0.5, en: v => [P3b.X(v.c), P3b.Y(0)], de: x => P3b.x(x) }],
        lee: v => `$f(${v.c}) = ${num(f3(v.c))}$`,
        dice: v => (f3(v.c) === 5 ? 'Ahí f vale su promedio. En la subida hay otro, en 1.25: c no tiene por qué ser único.' : `Ahí f vale ${num(f3(v.c))}; busca dónde vale 5.`) },
        'Bajando, $f(x) = 8 - 2(x - 2)$ y $f(c) = 5$ da $c = 3.5$; subiendo, $4c = 5$ da otro, $c = 1.25$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un panel solar entrega una potencia que sube de 0 a 6 kW entre las 6 y las 12 h, y baja a 0 a las 18 h. ¿Qué potencia **constante** daría la misma energía?', { dib: panel, v: { p: 0 }, metas: { p: 3 }, alto: 262,
        manijas: [{ k: 'p', min: 0, max: 6, paso: 0.5, et: 'potencia constante (kW)' }],
        lee: v => `$${v.p} \\cdot 12 = ${num(12 * v.p)}$ kWh`,
        dice: v => (v.p === 3 ? 'Justo: 3 kW durante 12 h dan los 36 kWh del triángulo.' : 12 * v.p > 36 ? 'Así darías más energía que el panel: baja la potencia.' : 'Así darías menos energía que el panel: sube la potencia.') },
        'La energía es el área del triángulo: $\\tfrac{12 \\cdot 6}{2} = 36$ kWh. La potencia promedio es $\\tfrac{36}{12} = 3$ kW.')],
  ], 'Las integrales se parten y se escalan como áreas, se acotan con m y M, y su promedio es la altura que nivela la región.');
}
