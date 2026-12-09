// Cálculo Integral · explicación de int-12 «Sustitución trigonométrica» (spec 2026-12-07-curso-calculo-integral). Intuición
// primero: √(9 − x²) es la altura de un círculo y con x = 3 sen θ vale 3 cos θ; cada forma de raíz es un lado de un triángulo
// rectángulo, el triángulo devuelve a x, los límites se pasan a θ, un término en x se arregla completando el cuadrado, y del
// cuarto de círculo salen el círculo y la elipse. Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const sen = g => Math.sin(g * Math.PI / 180), cos = g => Math.cos(g * Math.PI / 180);
  const RAD = { 0: '0', 15: 'π/12', 30: 'π/6', 45: 'π/4', 60: 'π/3', 75: '5π/12', 90: 'π/2' };

  // 1 · la raíz es la altura de un círculo
  const QX = 56, QY = 204, QR = 160, qpt = t => [QX + QR * sen(t), QY - QR * cos(t)];
  const cuarto = (K, a) => K.sec(QX, QY, QR, 0, 90, 'fn') + K.l(QX, QY, QX + QR + 22, QY, 'lm') + K.l(QX, QY, QX, QY - QR - 8, 'lm') + K.arc(QX, QY, QR, 0, 90, 'la gr')
    + K.t(QX, QY + 16, '0', 's tm') + K.t(QX + QR, QY + 16, `${a}`, 's tm') + K.t(QX - 8, QY - QR + 4, `${a}`, 's tm', 'end');
  const punto = (K, t, cls = 'lo gr') => {
    const [px, py] = qpt(t);
    let h = K.l(QX, QY, px, py, 'lm') + K.l(px, py, px, QY, 'lg gr') + K.l(QX, QY, px, QY, cls) + K.c(px, py, 5, 'fk');
    if (t >= 12) { const m = K.at(QX, QY, 50, 90 - t / 2); h += K.arc(QX, QY, 34, 90 - t, 90, 'la') + K.t(m[0], m[1] + 4, 'θ', 's ta'); }
    return h;
  };
  const circulo = (v, K) => {
    const t = v.t, [px, py] = qpt(t);
    let h = cuarto(K, 3) + punto(K, t) + K.t(8, 16, 'y = √(9 − x²)', 's ta', 'start') + K.t(332, 16, `θ = ${Math.round(t)}°`, 's tm', 'end');
    h += K.f(v.sombra, K.t((QX + px) / 2, QY + 32, 'x = 3 sen θ', 's to'));
    h += K.f(v.alt, K.t(px + 8, (py + QY) / 2 + 4, '3 cos θ', 's tg', 'start'));
    if (v.dx > 0.01) {
      const [qx, qy] = qpt(t + 8);
      h += K.f(v.dx, K.arc(QX, QY, QR, 82 - t, 90 - t, 'lf gr') + K.l(px, QY - 6, qx, QY - 6, 'lf gr') + K.t((px + qx) / 2, QY - 12, 'dx', 's tf') + K.t(qx + 6, qy, 'dθ', 's tf', 'start'));
    }
    return h;
  };

  // 2 · tres raíces, tres triángulos
  const TA = [40, 200], TB = [224, 200], TC = [224, 60];
  const LADOS = [['√(a² − x²)', 'x', 'a'], ['a', 'x', '√(a² + x²)'], ['a', '√(x² − a²)', 'x']];
  const SUST = ['x = a sen θ', 'x = a tan θ', 'x = a sec θ'];
  const tres = (v, K) => {
    const k = Math.max(0, Math.min(2, Math.round(v.k))), ref = Math.round(v.ref), L = ref === 2 ? ['√(4 − x²)', 'x', '2'] : LADOS[k];
    const raiz = [0, 2, 1][k];   // qué lado es la raíz: adyacente, hipotenusa u opuesto
    const lados = [[TA, TB], [TB, TC], [TA, TC]];
    let h = K.p([TA, TB, TC], 'fn') + K.pl([[TB[0] - 10, TB[1]], [TB[0] - 10, TB[1] - 10], [TB[0], TB[1] - 10]], 'lm');
    lados.forEach(([P, Q], i) => { h += K.l(P[0], P[1], Q[0], Q[1], i === raiz ? 'lo gr' : 'la gr'); });
    h += K.arc(TA[0], TA[1], 30, 0, 37, 'la') + K.t(TA[0] + 40, TA[1] - 8, 'θ', 's ta', 'start');
    h += K.t((TA[0] + TB[0]) / 2, TA[1] + 18, L[0], `s ${raiz === 0 ? 'to' : 'ta'}`) + K.t(TB[0] + 8, (TB[1] + TC[1]) / 2, L[1], `s ${raiz === 1 ? 'to' : 'ta'}`, 'start')
      + K.t((TA[0] + TC[0]) / 2 - 10, (TA[1] + TC[1]) / 2 - 10, L[2], `s ${raiz === 2 ? 'to' : 'ta'}`, 'end');
    h += K.t(8, 16, ref === 2 ? 'x = 2 sen θ' : SUST[k], 'ta', 'start') + K.t(8, 34, 'el lado resaltado es la raíz', 's tm', 'start');
    const raz = ref === 2 ? ['sen θ = x/2', 'cos θ = √(4 − x²)/2', 'θ = arcsen(x/2)'] : ['sen θ = op/hip', 'cos θ = ady/hip', 'tan θ = op/ady'];
    return h + K.f(v.ref, K.t(332, 16, raz[0], 's tg', 'end') + K.t(332, 34, raz[1], 's tg', 'end') + K.t(332, 236, raz[2], 's tg', 'end'));
  };
  // Práctica: triángulo de x = 2 tan θ con x = 3
  const HX = 44, HY = 214, HU = 28;
  const armaTri = (v, K) => {
    const B = [HX + v.ad * HU, HY], C = [B[0], HY - v.op * HU];
    return K.p([[HX, HY], B, C], 'fn') + K.l(HX, HY, B[0], B[1], 'la gr') + K.l(B[0], B[1], C[0], C[1], 'la gr') + K.l(HX, HY, C[0], C[1], 'la gr')
      + K.arc(HX, HY, 28, 0, Math.atan2(v.op, v.ad) * 180 / Math.PI, 'la') + K.t((HX + B[0]) / 2, HY + 16, `${v.ad}`, 's tm') + K.t(8, 16, 'x = 2 tan θ, con x = 3', 's ta', 'start')
      + K.t(332, 16, `tan θ = ${v.op}/${v.ad}`, 's tm', 'end');
  };

  // 3 · los límites en θ; del círculo a la elipse
  const limites = (v, K) => {
    const esc = 1 - 0.45 * v.el, pts = [];
    for (let i = 0; i <= 40; i++) { const g = Math.min(v.sw, 90) * i / 40, [x, y] = qpt(g); pts.push([x, QY - (QY - y) * esc]); }
    let h = cuarto(K, 3);
    if (v.sw > 0.5) h += K.p([[QX, QY], ...pts, [pts.at(-1)[0], QY]], 'fa');
    if (v.sw > 0.5) h += punto(K, Math.min(v.sw, 90), 'la');
    h += K.t(8, 16, '∫ √(9 − x²) dx, de x = 0 a x = 3', 's ta', 'start');
    h += K.f(v.lim, K.l(QX, QY - QR - 4, QX + 34, QY - QR - 4, 'lo') + K.t(QX + 40, QY - QR, 'θ = 0', 's to', 'start') + K.t(QX + QR - 6, QY - 12, 'θ = π/2', 's to', 'end') + K.t(332, 34, 'de θ = 0 a θ = π/2', 's to', 'end'));
    h += K.f(v.txt, K.t(QX + 70, QY - 60, '9π/4', 'to'));
    if (v.el > 0.01) {
      const e = [];
      for (let i = 0; i <= 40; i++) { const [x, y] = qpt(90 * i / 40); e.push([x, QY - (QY - y) * esc]); }
      h += K.f(v.el, K.pl(e, 'lo gr') + K.t(QX - 8, QY - QR * esc + 4, 'b', 's to', 'end') + K.t(332, 52, 'franjas × b/a: πab', 's to', 'end'));
    }
    return h;
  };

  // 4 · completar el cuadrado
  const PC = INTK.plano({ x0: -5, x1: 4, y0: -1, y1: 14 }, { x: 34, y: 40, w: 280, h: 172 });
  const cuadrado = (v, K) => {
    const s = v.s, h0 = -s, k0 = 9 * s;
    let h = INTK.ejes(K, PC, { dx: 1, dy: 2, etx: 'x', ety: 'y' }) + INTK.curva(K, PC, x => x * x, 'lm d') + INTK.curva(K, PC, x => (x - h0) ** 2 + k0, 'la gr');
    h += K.c(PC.X(h0), PC.Y(k0), 4, 'fk') + K.t(8, 16, 'y = x² + 2x + 10', 's ta', 'start');
    h += K.f(s, K.t(332, 16, '= (x + 1)² + 9', 's to', 'end'));
    h += K.f(Math.min(1, v.u), K.t(332, 34, 'u = x + 1 = 3 tan θ', 's to', 'end'));
    h += K.f(Math.max(0, v.u - 1), INTK.curva(K, PC, x => (x - 1) ** 2, 'lf d') + K.t(PC.X(3.2), PC.Y(9), '(x − 1)²', 's tf'));
    return h;
  };
  const PH = INTK.plano({ x0: -4.5, x1: 5.5, y0: -1, y1: 9 }, { x: 34, y: 40, w: 280, h: 172 });
  const vertice = (v, K) => INTK.ejes(K, PH, { dx: 1, dy: 2, rejilla: true, etx: 'x', ety: 'y' }) + INTK.curva(K, PH, x => (x - v.h) ** 2 + v.k, 'la gr')
    + K.t(8, 16, 'meta: x² − 4x + 5', 's ta', 'start') + K.t(8, 34, `vértice (${nm(v.h)}, ${nm(v.k)})`, 's tm', 'start');

  // Problema: la placa en forma de cuarto de elipse
  const OX = 40, OY = 186, OU = 26;
  const placa = (v, K) => {
    const e = [[OX, OY]], c = [];
    for (let i = 0; i <= 40; i++) { const s = Math.PI / 2 * i / 40; e.push([OX + 6 * OU * Math.cos(s), OY - 2 * OU * Math.sin(s)]); c.push([OX + 6 * OU * Math.cos(s), OY - 6 * OU * Math.sin(s)]); }
    return K.pl(c, 'lm d') + K.p(e, 'fa') + K.l(OX, OY, OX + 6 * OU + 16, OY, 'lm') + K.l(OX, OY, OX, OY - 6 * OU - 6, 'lm')
      + K.t(OX + 3 * OU, OY + 16, '6 m', 's tm') + K.t(OX - 6, OY - OU + 4, '2 m', 's tm', 'end') + K.t(OX + 4 * OU, OY - 5 * OU, 'cuarto de círculo de radio 6', 's tm', 'start')
      + K.t(332, 16, `tu área: ${v.k}π m²`, 's ta', 'end');
  };

  xpLec('int-12', [
    ['Una raíz que es un círculo',
      xpMira('dibujo', 'Una raíz como $\\sqrt{9 - x^2}$ esconde un **círculo**.', { dib: circulo, v: { t: 50, sombra: 0, alt: 0, dx: 0 }, alto: 244 }, [
        ['y = √(9 − x²) es un cuarto de círculo de radio 3: la raíz es la altura de cada punto.', { t: 50 }],
        ['Mide el ángulo θ desde el eje vertical. La sombra del punto en el eje mide x = 3 sen θ.', { t: 40, sombra: 1 }],
        ['Y su altura mide 3 cos θ. Por eso √(9 − x²) se vuelve 3 cos θ: la raíz desaparece.', { alt: 1 }, '$\\sqrt{9 - 9\\operatorname{sen}^2\\theta} = 3\\cos\\theta$'],
        ['Es la identidad 1 − sen²θ = cos²θ escondida en el círculo, y vale para cada punto.', { t: 70 }],
        ['Si θ crece un poquito, x crece 3 cos θ veces eso: dx = 3 cos θ dθ.', { dx: 1 }, '$dx = 3\\cos\\theta\\,d\\theta$'],
      ], 'Con $x = a\\operatorname{sen}\\theta$, la raíz $\\sqrt{a^2 - x^2}$ es la altura del círculo: $a\\cos\\theta$.'),
      xpHaz('dibujo', 'Con $x = 3\\operatorname{sen}\\theta$, arrastra el punto hasta que la **altura** $3\\cos\\theta$ valga **1.5**, la mitad del radio.', {
        dib: (v, K) => cuarto(K, 3) + punto(K, v.t) + K.t(8, 16, 'meta: altura = 1.5', 's ta', 'start') + K.t(332, 16, `θ = ${v.t}°`, 's tm', 'end'),
        v: { t: 15 }, metas: { t: 60 }, alto: 244,
        manijas: [{ k: 't', min: 0, max: 90, paso: 15, rot: () => 'θ', en: v => qpt(v.t), de: (x, y) => Math.atan2(x - QX, QY - y) * 180 / Math.PI }],
        lee: v => `$3\\cos ${v.t}^\\circ = ${nm(3 * cos(v.t)).replace('−', '-')}$`,
        dice: v => (v.t === 60 ? 'Eso: cos θ = 1/2 da θ = π/3, y la altura es 1.5.' : 3 * cos(v.t) > 1.5 ? 'El punto sigue muy alto: abre más el ángulo.' : 'El punto quedó muy bajo: cierra el ángulo.') },
        'La altura es $3\\cos\\theta = 1.5$ cuando $\\cos\\theta = \\tfrac12$: $\\theta = \\tfrac{\\pi}{3}$.')],
    ['Tres raíces, tres triángulos',
      xpMira('dibujo', 'Cada raíz es un **lado** de un triángulo rectángulo.', { dib: tres, v: { k: 0, ref: 0 }, alto: 244 }, [
        ['Para √(a² − x²): hipotenusa a, cateto x. Con x = a sen θ, la raíz es el otro cateto.', { k: 0 }],
        ['Con √(a² + x²), la raíz es la hipotenusa y los catetos son a y x: toca x = a tan θ.', { k: 1 }, '$a^2 + a^2\\tan^2\\theta = a^2\\sec^2\\theta$'],
        ['Con √(x² − a²), x es la hipotenusa y a el cateto pegado a θ: toca x = a sec θ.', { k: 2 }, '$a^2\\sec^2\\theta - a^2 = a^2\\tan^2\\theta$'],
        ['Después de integrar en θ hay que volver a x. El mismo triángulo da todas las razones.', { k: 0, ref: 1 }],
        ['Con x = 2 sen θ: sen θ = x/2, cos θ = √(4 − x²)/2 y θ = arcsen(x/2).', { ref: 2 }, '$\\tan\\theta = \\tfrac{x}{\\sqrt{4 - x^2}}$'],
      ], 'Cada raíz es un lado del triángulo: $a^2 - x^2$ pide seno, $a^2 + x^2$ tangente y $x^2 - a^2$ secante.'),
      xpHaz('dibujo', 'Con $x = 2\\tan\\theta$ y $x = 3$, arrastra las esquinas hasta armar el triángulo de referencia: $\\tan\\theta = \\tfrac{x}{2}$, con los lados $x$ y 2.', {
        dib: armaTri, v: { ad: 4, op: 4 }, metas: { ad: 2, op: 3 }, alto: 236,
        manijas: [
          { k: 'ad', min: 1, max: 6, paso: 1, en: v => [HX + v.ad * HU, HY], de: x => (x - HX) / HU },
          { k: 'op', min: 1, max: 6, paso: 1, en: v => [HX + v.ad * HU, HY - v.op * HU], de: (x, y) => (HY - y) / HU }],
        lee: v => `$\\tan\\theta = \\tfrac{${v.op}}{${v.ad}}$`,
        dice: v => (v.ad === 2 && v.op === 3 ? 'Eso: opuesto x = 3, junto a θ el 2, hipotenusa √13.' : v.ad === 3 && v.op === 2 ? 'Al revés: x va frente a θ y el 2 pegado a θ.' : 'Tangente es opuesto sobre adyacente: x enfrente, 2 al lado.') },
        'Opuesto 3, adyacente 2 e hipotenusa $\\sqrt{13} = \\sqrt{x^2 + 4}$: de ahí $\\operatorname{sen}\\theta = \\tfrac{x}{\\sqrt{x^2 + 4}}$.')],
    ['Límites, círculo y elipse',
      xpMira('dibujo', 'En una integral definida los **límites** también se pasan a $\\theta$.', { dib: limites, v: { sw: 0, lim: 0, txt: 0, el: 0 }, alto: 244 }, [
        ['Queremos la integral de 0 a 3 de √(9 − x²): el área bajo un cuarto de círculo de radio 3.', { sw: 0 }],
        ['Los límites cambian: x = 0 da θ = 0 y x = 3 da θ = π/2.', { lim: 1 }, '$\\int_0^3 \\sqrt{9 - x^2}\\,dx = 9\\int_0^{\\pi/2}\\cos^2\\theta\\,d\\theta$'],
        ['Mientras θ va de 0 a π/2, el punto barre todo el cuarto de círculo.', { sw: 90 }],
        ['Con cos²θ = (1 + cos 2θ)/2 sale 9π/4, sin volver a x: un cuarto del círculo.', { txt: 1 }, '$9 \\cdot \\tfrac{\\pi}{4} = \\tfrac{9\\pi}{4}$'],
        ['Cuatro cuartos dan el círculo, πa². Si se aplasta a altura b, cada franja se encoge b/a y queda πab.', { el: 1 }, '$\\pi a^2 \\cdot \\tfrac{b}{a} = \\pi ab$'],
      ], 'Los límites se pasan a $\\theta$; de ahí sale el círculo, $\\pi a^2$, y la elipse, $\\pi ab$.'),
      xpHaz('dibujo', 'Con $x = 3\\operatorname{sen}\\theta$, arrastra el punto al límite de arriba de $\\int_0^{3\\sqrt2/2}$: el $\\theta$ que da $x = \\tfrac{3\\sqrt2}{2}$.', {
        dib: (v, K) => { const X = QX + Math.SQRT1_2 * QR; return cuarto(K, 3) + K.l(X, QY - QR, X, QY, 'lf d') + K.t(X, QY - QR - 4, 'x = 3√2/2', 's tf') + punto(K, v.t) + K.t(332, 16, `θ = ${v.t}°`, 's tm', 'end'); },
        v: { t: 75 }, metas: { t: 45 }, alto: 244,
        manijas: [{ k: 't', min: 0, max: 90, paso: 15, rot: () => 'θ', en: v => qpt(v.t), de: (x, y) => Math.atan2(x - QX, QY - y) * 180 / Math.PI }],
        lee: v => `$x = 3\\operatorname{sen} ${v.t}^\\circ = ${nm(3 * sen(v.t)).replace('−', '-')}$`,
        dice: v => (v.t === 45 ? 'Eso: sen θ = √2/2 da θ = π/4, el límite nuevo.' : `Con θ = ${RAD[v.t]} la sombra es ${nm(3 * sen(v.t))}; busca 2.12.`) },
        '$\\operatorname{sen}\\theta = \\tfrac{\\sqrt2}{2}$ da $\\theta = \\tfrac{\\pi}{4}$: la integral pasa a ir de 0 a $\\tfrac{\\pi}{4}$.')],
    ['Completar el cuadrado',
      xpMira('dibujo', 'Si la raíz trae un término en $x$, primero se **completa el cuadrado**.', { dib: cuadrado, v: { s: 0, u: 0 }, alto: 236 }, [
        ['Si adentro hay un término en x, como en √(x² + 2x + 10), no encaja ninguna de las tres formas.', { s: 0 }],
        ['Completa el cuadrado: (x + 1)² da x² + 2x + 1, y faltan 9 para llegar a 10.', { s: 0.5 }, '$x^2 + 2x + 10 = (x + 1)^2 + 9$'],
        ['En la gráfica: es la parábola y = x² corrida 1 a la izquierda y subida 9.', { s: 1 }],
        ['Con u = x + 1 queda √(u² + 9): la forma de la tangente, con u = 3 tan θ.', { u: 1 }, '$u = x + 1 = 3\\tan\\theta$'],
        ['Ojo con los signos: x² − 2x pide (x − 1)². Y lo que sumas para completar, lo restas.', { u: 2 }],
      ], 'Un término en $x$ se arregla completando el cuadrado: $u = x + \\tfrac{b}{2}$ y queda una de las tres formas.'),
      xpHaz('dibujo', 'Arrastra el vértice de $y = (x - h)^2 + k$ hasta que la parábola sea $x^2 - 4x + 5$.', {
        dib: vertice, v: { h: 0, k: 3 }, metas: { h: 2, k: 1 }, alto: 236,
        manijas: [{ k: ['h', 'k'], min: [-3, 0], max: [4, 6], paso: 1, en: v => [PH.X(v.h), PH.Y(v.k)], de: (x, y) => [PH.x(x), PH.y(y)] }],
        lee: v => `$(x ${v.h < 0 ? '+' : '-'} ${Math.abs(v.h)})^2 + ${v.k} = x^2 ${v.h > 0 ? '-' : '+'} ${Math.abs(2 * v.h)}x + ${v.h * v.h + v.k}$`,
        dice: v => (v.h === 2 && v.k === 1 ? 'Eso: (x − 2)² + 1, y la raíz pide x − 2 = tan θ.' : v.h === -2 ? 'Ojo con el signo: (x + 2)² da +4x.' : v.h === 2 ? 'El término en x ya está; ahora ajusta k para que quede 5.' : 'El término en x de (x − h)² es −2hx: tiene que dar −4x.') },
        '$x^2 - 4x + 5 = (x - 2)^2 + 1$: con $u = x - 2$ queda $\\sqrt{u^2 + 1}$, y se usa $u = \\tan\\theta$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una placa de acero tiene forma de **cuarto de elipse**, con semiejes de 6 m y 2 m. Elige su área.', {
        dib: placa, v: { k: 1 }, metas: { k: 3 }, alto: 260,
        manijas: [{ k: 'k', min: 1, max: 12, paso: 1, et: 'área de la placa: k·π m²' }],
        lee: v => `Tu área: $${v.k}\\pi \\approx ${nm(v.k * Math.PI)}$ m²`,
        dice: v => (v.k === 3 ? 'Eso: π·6·2 = 12π la elipse entera, y la placa es un cuarto.' : v.k === 9 ? 'Ese es el cuarto de círculo de radio 6; la placa es más baja.' : v.k === 12 ? 'π·6·2 es la elipse entera; la placa es solo un cuarto.' : 'Toma el cuarto de círculo de radio 6 y encógelo a 2/6 de su altura.') },
        'Un cuarto de elipse es $\\tfrac{\\pi ab}{4} = \\tfrac{\\pi \\cdot 6 \\cdot 2}{4} = 3\\pi \\approx 9.42$ m².')],
  ], 'Cada raíz es un lado del triángulo: seno, tangente o secante se la comen, y el triángulo devuelve a $x$.');
}
