// Álgebra Lineal · explicación de lin-8 «Redes, mezclas y balanceo» (spec 2026-12-07-curso-algebra-lineal).
// Problemas de la vida que son sistemas lineales: un cruce de calles, un circuito, una reacción química, una recta por dos
// puntos y una mezcla. Los ejemplos no son los de los ejercicios. Piezas de dibujo locales (el kit LK no está cargado aquí).
{
  const sg = n => String(n).replace(/-/g, '−');
  const ro = x => Math.round(x);
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P, cada = 2) => {
    let h = '';
    for (let x = P.x0; x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = P.y0; y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    const yx = P.y0 < 0 ? P.Y(0) + 13 : P.Y(P.y0) + 13, xy = P.x0 < 0 ? P.X(0) - 5 : P.X(P.x0) - 5;
    for (let x = P.x0; x <= P.x1; x++) if (x && x % cada === 0) h += K.t(P.X(x), yx, sg(x), 's tm');
    for (let y = P.y0; y <= P.y1; y++) if (y && y % cada === 0) h += K.t(xy, P.Y(y) + 4, sg(y), 's tm', 'end');
    return h;
  };
  // Tramo visible de la recta y = a + bx dentro del plano P.
  const recta = (K, P, a, b, cls) => {
    const q = [];
    for (const x of [P.x0, P.x1]) { const y = a + b * x; if (y >= P.y0 && y <= P.y1) q.push([x, y]); }
    if (Math.abs(b) > 1e-9) for (const y of [P.y0, P.y1]) { const x = (y - a) / b; if (x > P.x0 && x < P.x1) q.push([x, y]); }
    return q.length > 1 ? K.l(P.X(q[0][0]), P.Y(q[0][1]), P.X(q[1][0]), P.Y(q[1][1]), cls) : '';
  };
  const REL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fle = (K, x1, y1, x2, y2, cls = 'la') => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a), n = K.n;
    const base = cls.split(' ').find(c => REL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + `<polygon class="xf ${REL[base]}" points="${n(x2)},${n(y2)} ${n(bx - s * Math.sin(a))},${n(by + s * Math.cos(a))} ${n(bx + s * Math.sin(a))},${n(by - s * Math.cos(a))}"/>`;
  };

  // 1 · un cruce de calles: lo que entra, sale
  const cruce = (K, c, ent, sal, et) => {
    const [cx, cy] = c;
    return fle(K, cx, cy - 86, cx, cy - 22, 'lg gr') + K.t(cx + 10, cy - 56, ent[0], 's tg', 'start')
      + fle(K, cx - 150, cy, cx - 22, cy, 'lg gr') + K.t(cx - 90, cy - 10, ent[1], `s ${et ? 'to' : 'tg'}`)
      + fle(K, cx, cy + 22, cx, cy + 86, 'lf gr') + K.t(cx + 10, cy + 60, sal[0], 's tf', 'start')
      + fle(K, cx + 22, cy, cx + 150, cy, 'lf gr') + K.t(cx + 90, cy - 10, sal[1], 's tf')
      + K.c(cx, cy, 18, 'fc') + K.t(cx, cy + 5, 'N', 'ta');
  };
  const nodo = (v, K) => {
    let h = K.f(v.n, K.c(170, 100, 18, 'fc') + K.t(170, 105, 'N', 'ta'));
    if (v.e > 0.01) h += K.f(v.e, cruce(K, [170, 100], ['40', v.x > 0.5 ? 'x = 15' : 'x'], ['25', '30'], v.x > 0.5));
    return h + K.f(v.ec, K.t(8, 206, 'entra: 40 + x', 's tg', 'start') + K.t(332, 206, 'sale: 25 + 30 = 55', 's tf', 'end'));
  };
  const nodoH = (v, K) => cruce(K, [170, 96], ['35', `x = ${v.x}`], ['50', '20'], v.x === 35)
    + K.t(8, 196, `entra: ${35 + v.x}`, `s ${35 + v.x === 70 ? 'to' : 'tg'}`, 'start') + K.t(332, 196, 'sale: 70', 's tf', 'end');

  // 2 · un circuito de una malla
  const zig = (K, x, y) => { const p = []; for (let k = 0; k <= 8; k++) p.push([x - 18 + k * 4.5, y + (k % 2 ? (k % 4 === 1 ? 6 : -6) : 0)]); return K.pl(p, 'la gr'); };
  const pila = (K, x, y) => K.l(x - 11, y - 5, x + 11, y - 5, 'la gr') + K.l(x - 6, y + 5, x + 6, y + 5, 'la gr');
  const malla = (K, E, R, cls = 'la') => K.l(60, 40, 102, 40, cls) + zig(K, 120, 40) + K.l(138, 40, 202, 40, cls) + zig(K, 220, 40) + K.l(238, 40, 280, 40, cls)
    + K.l(280, 40, 280, 150, cls) + K.l(60, 150, 280, 150, cls) + K.l(60, 40, 60, 90, cls) + pila(K, 60, 95) + K.l(60, 100, 60, 150, cls)
    + K.t(120, 24, `${R[0]} Ω`, 's tm') + K.t(220, 24, `${R[1]} Ω`, 's tm') + K.t(74, 100, `${E} V`, 's ta', 'start');
  const circ = (v, K) => {
    let h = K.f(v.c, malla(K, 12, [2, 4]));
    if (v.i > 0.01) h += K.f(v.i, fle(K, 200, 150, 150, 150, 'lg gr') + K.t(175, 140, 'I', 's tg'));
    return h + K.f(v.ec, K.t(170, 182, '2·I + 4·I = 12', 's ta')) + K.f(v.r, K.t(170, 206, 'I = 2 amperios', 's to'));
  };
  const circH = (v, K) => malla(K, 18, [1, 2]) + fle(K, 200, 150, 150, 150, 'lg gr') + K.t(175, 140, `I = ${v.i}`, 's tg')
    + K.t(170, 182, `1·${v.i} + 2·${v.i} = ${3 * v.i} V de 18 V`, `s ${3 * v.i === 18 ? 'to' : 'ta'}`);

  // 3 · balancear: barras de átomos a cada lado
  const BAL = (K, esp, nL, c, els, y0 = 62) => {
    const s = esp.map((e, i) => `${ro(c[i]) === 1 ? '' : `${ro(c[i])} `}${e.f}`).reduce((t, u, i) => (i ? `${t} ${i === nL ? '→' : '+'} ${u}` : u), '');
    let h = K.t(170, 22, s, 'ta') + K.t(110, 46, 'izquierda', 's tm') + K.t(230, 46, 'derecha', 's tm');
    els.forEach((E, j) => {
      const y = y0 + j * 34, L = esp.reduce((t, e, i) => t + (i < nL ? c[i] * (e.at[E] || 0) : 0), 0), R = esp.reduce((t, e, i) => t + (i >= nL ? c[i] * (e.at[E] || 0) : 0), 0), ok = ro(L) === ro(R);
      h += K.r(160 - L * 5, y, L * 5, 16, 'fa', 3) + K.r(180, y, R * 5, 16, 'fg', 3) + K.t(170, y + 13, E, `s ${ok ? 'to' : 'tf'}`)
        + K.t(332, y + 13, `${ro(L)} | ${ro(R)}`, `s ${ok ? 'to' : 'tf'}`, 'end');
    });
    return h;
  };
  const AMO = [{ f: 'N₂', at: { N: 2 } }, { f: 'H₂', at: { H: 2 } }, { f: 'NH₃', at: { N: 1, H: 3 } }];
  const amon = (v, K) => BAL(K, AMO, 2, [v.a, v.b, v.c], ['N', 'H'])
    + K.f(v.ec, K.t(170, 152, 'N: 2a = c     H: 2b = 3c', 's ta')) + K.f(v.lib, K.t(170, 174, 'una variable libre: a = 1', 's tg'));
  const PEN = [{ f: 'N₂O₅', at: { N: 2, O: 5 } }, { f: 'NO₂', at: { N: 1, O: 2 } }, { f: 'O₂', at: { O: 2 } }];
  const penH = (v, K) => BAL(K, PEN, 1, [v.a, v.b, v.c], ['N', 'O']);

  // 4 · una recta por dos puntos
  const P4 = pl({ x0: -1, x1: 5, y0: -1, y1: 9 }, 40, 206, 20);
  const dos = (v, K) => {
    let h = rej(K, P4) + K.f(v.p, K.c(P4.X(1), P4.Y(3), 5, 'fG') + K.t(P4.X(1) + 8, P4.Y(3) + 4, '(1, 3)', 's tg', 'start'))
      + K.f(v.q, K.c(P4.X(3), P4.Y(7), 5, 'fG') + K.t(P4.X(3) + 8, P4.Y(7) + 4, '(3, 7)', 's tg', 'start'));
    h += K.f(v.l, recta(K, P4, 1, 2, 'lo gr')) + K.t(180, 40, 'y = a + bx', 'ta', 'start');
    return h + K.f(v.p, K.t(180, 74, 'a + b = 3', 's tg', 'start')) + K.f(v.q, K.t(180, 96, 'a + 3b = 7', 's tg', 'start'))
      + K.f(v.l, K.t(180, 130, 'b = 2, a = 1', 's to', 'start') + K.t(180, 152, 'y = 1 + 2x', 'to', 'start'));
  };
  const P4b = pl({ x0: -3, x1: 3, y0: -2, y1: 8 }, 60, 150, 14);
  const dosH = (v, K) => rej(K, P4b) + recta(K, P4b, v.a, v.b, 'la gr') + K.c(P4b.X(-1), P4b.Y(1), 5, 'fG') + K.c(P4b.X(2), P4b.Y(7), 5, 'fG')
    + K.t(150, 40, `y = ${sg(v.a)} + ${sg(v.b)}x`, 'ta', 'start')
    + K.t(150, 70, `en x = −1: ${sg(v.a - v.b)}`, `s ${v.a - v.b === 1 ? 'to' : 'tm'}`, 'start') + K.t(150, 92, `en x = 2: ${sg(v.a + 2 * v.b)}`, `s ${v.a + 2 * v.b === 7 ? 'to' : 'tm'}`, 'start')
    + K.t(150, 118, 'pide 1 y 7', 's tg', 'start');

  // Problema: mezclar dos soluciones
  const mezcla = (v, K) => {
    const x = v.x, y = 30 - x, sal = Math.round((0.2 * x + 0.5 * y) * 10) / 10, pc = Math.round(sal / 30 * 1000) / 10, ok = x === 20;
    const jarra = (cx, lt, cls, et) => K.r(cx - 30, 44, 60, 120, 'fn', 6) + K.r(cx - 28, 162 - lt * 4, 56, lt * 4, cls, 4)
      + K.t(cx, 30, et, 's tm') + K.t(cx, 186, `${lt} L`, 's ta');
    return jarra(60, x, 'fa', 'al 20 %') + jarra(150, y, 'fg', 'al 50 %') + K.t(195, 110, '→', 'tm')
      + K.r(214, 44, 90, 120, 'fn', 6) + K.r(216, 46, 86, 116, ok ? 'fo' : 'fh', 4) + K.t(259, 30, 'mezcla: 30 L', 's tm')
      + K.t(259, 100, `${pc} %`, ok ? 'to' : 'ta') + K.t(259, 186, `sal: ${sal} L`, `s ${ok ? 'to' : 'tm'}`);
  };

  xpLec('lin-8', [
    ['Lo que entra, sale',
      xpMira('dibujo', 'Una red de calles, tubos o cables se describe con un sistema lineal: **cada nodo da una ecuación**.', { dib: nodo, v: { n: 0, e: 0, ec: 0, x: 0 }, alto: 220 }, [
        ['Un cruce de calles es un nodo: los carros que llegan son los que salen.', { n: 1 }],
        ['Llegan 40 por el norte y x por el oeste. Salen 25 al sur y 30 al este.', { e: 1 }],
        ['Lo que entra es igual a lo que sale.', { ec: 1 }, '$40 + x = 25 + 30$'],
        ['Entonces x = 15. Cada nodo de la red da una ecuación lineal como esta.', { x: 1 }, '$x = 15$'],
        ['Con varios nodos sale un sistema. Si la red tiene un ciclo, queda una variable libre.', {}],
      ], 'En cada nodo de una red lo que entra es igual a lo que sale: una ecuación lineal por nodo.'),
      xpHaz('dibujo', 'A este cruce llegan 35 carros por minuto por el norte y $x$ por el oeste; salen 50 al sur y 20 al este. Halla $x$.', { dib: nodoH, v: { x: 0 }, metas: { x: 35 }, alto: 250,
        manijas: [{ k: 'x', min: 0, max: 60, paso: 5, et: 'x (carros por minuto)' }],
        lee: v => `$35 + ${v.x} = ${35 + v.x}$ y $50 + 20 = 70$`,
        dice: v => (v.x === 35 ? 'El nodo cuadra: entran 70 y salen 70.' : `Entran ${35 + v.x} y salen 70: no cuadra.`) },
        '$35 + x = 50 + 20$, así que $x = 35$.')],
    ['Circuitos',
      xpMira('dibujo', 'En un circuito la corriente también se conserva, y las pilas ponen el lado derecho.', { dib: circ, v: { c: 0, i: 0, ec: 0, r: 0 }, alto: 220 }, [
        ['Una pila de 12 V empuja corriente por dos resistencias de 2 Ω y 4 Ω.', { c: 1 }],
        ['La corriente I es la misma en todo el lazo: en cada nodo se conserva.', { i: 1 }],
        ['Cada resistencia gasta R·I voltios; en una malla, lo gastado suma lo que da la pila.', { ec: 1 }, '$2I + 4I = 12$'],
        ['Entonces 6I = 12 y la corriente es de 2 amperios.', { r: 1 }, '$I = 2$'],
        ['Con dos mallas salen dos ecuaciones y el nodo da otra: un sistema lineal.', {}],
      ], 'Kirchhoff: las corrientes se conservan en cada nodo y en cada malla las caídas $RI$ suman lo que da la pila.'),
      xpHaz('dibujo', 'Una pila de 18 V alimenta resistencias de 1 Ω y 2 Ω en un solo lazo. Ajusta la corriente $I$.', { dib: circH, v: { i: 0 }, metas: { i: 6 }, alto: 250,
        manijas: [{ k: 'i', min: 0, max: 9, paso: 1, et: 'I (amperios)' }],
        lee: v => `$1 \\cdot ${v.i} + 2 \\cdot ${v.i} = ${3 * v.i}$`,
        dice: v => (v.i === 6 ? 'Las caídas suman 18 V: lo que da la pila.' : `Las caídas suman ${3 * v.i} V; la pila da 18 V.`) },
        '$I + 2I = 18$, así que $3I = 18$ e $I = 6$ amperios.')],
    ['Balancear es un sistema homogéneo',
      xpMira('dibujo', 'En una reacción química los átomos no se crean ni se destruyen. Eso es un sistema **homogéneo**.', { dib: amon, v: { a: 1, b: 1, c: 1, ec: 0, lib: 0 }, alto: 190 }, [
        ['Para hacer amoníaco: a N₂ + b H₂ → c NH₃. Con todo en 1, no cuadra.', {}],
        ['Cada elemento da una ecuación: átomos a la izquierda = átomos a la derecha.', { ec: 1 }, '$2a - c = 0,\\quad 2b - 3c = 0$'],
        ['Todo a un lado da ceros a la derecha: es homogéneo, con 3 incógnitas y 2 ecuaciones.', { lib: 1 }],
        ['Queda una libre. Con a = 1 sale c = 2, y de 2b = 6 sale b = 3.', { c: 2, b: 3 }, '$\\text{N}_2 + 3\\,\\text{H}_2 \\to 2\\,\\text{NH}_3$'],
        ['Duplicar todo también balancea: se eligen los enteros más pequeños.', {}],
      ], 'Balancear una reacción es resolver un homogéneo con una variable libre y tomar los enteros más pequeños.'),
      xpHaz('dibujo', 'Balancea $a\\,\\text{N}_2\\text{O}_5 \\to b\\,\\text{NO}_2 + c\\,\\text{O}_2$ con los enteros más pequeños.', { dib: penH, v: { a: 1, b: 1, c: 1 }, metas: { a: 2, b: 4, c: 1 }, alto: 300,
        manijas: [{ k: 'a', min: 1, max: 5, paso: 1, et: 'a (N₂O₅)' }, { k: 'b', min: 1, max: 5, paso: 1, et: 'b (NO₂)' }, { k: 'c', min: 1, max: 5, paso: 1, et: 'c (O₂)' }],
        lee: v => `$\\text{N}: ${2 * v.a} \\text{ y } ${v.b},\\; \\text{O}: ${5 * v.a} \\text{ y } ${2 * v.b + 2 * v.c}$`,
        dice: v => (2 * v.a === v.b && 5 * v.a === 2 * v.b + 2 * v.c ? 'Nitrógeno y oxígeno cuadran a los dos lados.' : 'Algún elemento no cuadra todavía.') },
        'Nitrógeno: $2a = b$; oxígeno: $5a = 2b + 2c$. Con $a = 2$: $b = 4$ y $10 = 8 + 2c$, así que $c = 1$.')],
    ['Mezclas y curvas por puntos',
      xpMira('dibujo', 'A veces las incógnitas son los **coeficientes** de una curva, y cada dato da una ecuación.', { dib: dos, v: { p: 0, q: 0, l: 0 }, alto: 230 }, [
        ['Una recta y = a + bx tiene dos números por encontrar: a y b.', {}],
        ['Si pasa por (1, 3), entonces a + b = 3: una ecuación lineal en a y b.', { p: 1 }],
        ['Si pasa por (3, 7), entonces a + 3b = 7. Las incógnitas son a y b, no x ni y.', { q: 1 }],
        ['Restando, 2b = 4: b = 2 y a = 1. La recta es y = 1 + 2x.', { l: 1 }, '$y = 1 + 2x$'],
        ['Con tres puntos y una parábola salen tres ecuaciones. Las mezclas funcionan igual.', {}],
      ], 'Que una curva pase por unos puntos, o que una mezcla tenga cierta composición, da un sistema lineal.'),
      xpHaz('dibujo', 'Ajusta $a$ y $b$ para que la recta $y = a + bx$ pase por $(-1, 1)$ y $(2, 7)$.', { dib: dosH, v: { a: 0, b: 0 }, metas: { a: 3, b: 2 }, alto: 270,
        manijas: [{ k: 'a', min: -2, max: 5, paso: 1, et: 'a' }, { k: 'b', min: -2, max: 4, paso: 1, et: 'b' }],
        lee: v => `$a - b = ${v.a - v.b}$, $a + 2b = ${v.a + 2 * v.b}$`,
        dice: v => (v.a === 3 && v.b === 2 ? 'La recta pasa por los dos puntos.' : 'Todavía no pasa por los dos puntos.') },
        'Los puntos dan $a - b = 1$ y $a + 2b = 7$. Restando, $3b = 6$: $b = 2$ y $a = 3$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Mezcla una solución salina al 20 % con otra al 50 % para obtener 30 L al 30 %. ¿Cuántos litros van de la primera?', { dib: mezcla, v: { x: 0 }, metas: { x: 20 }, alto: 260,
        manijas: [{ k: 'x', min: 0, max: 30, paso: 5, et: 'litros al 20 %' }],
        lee: v => `$0.2 \\cdot ${v.x} + 0.5 \\cdot ${30 - v.x} = ${Math.round((0.2 * v.x + 0.5 * (30 - v.x)) * 10) / 10}$ L de sal`,
        dice: v => (v.x === 20 ? 'La mezcla queda al 30 %: 9 litros de sal en 30.' : 'La concentración aún no es 30 %.') },
        'Con $x + y = 30$ y $0.2x + 0.5y = 9$: reemplazando $y = 30 - x$, $15 - 0.3x = 9$, así que $x = 20$ y $y = 10$.')],
  ], 'Redes, circuitos, reacciones, curvas y mezclas son sistemas lineales: cada condición del problema da una ecuación.');
}
