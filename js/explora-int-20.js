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
