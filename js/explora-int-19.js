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
