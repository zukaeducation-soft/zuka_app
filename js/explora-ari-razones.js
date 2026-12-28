// Aritmética · mundo «Razones, proporciones y porcentajes» contado con historias (spec 2026-12-27-aritmetica-narrada): el cuerpo que
// dibujó Leonardo, la sombra con la que Eratóstenes midió la Tierra, las raciones de Shackleton, las cuentas de Florence Nightingale,
// el impuesto de Maurice Lauré y las ballenas jorobadas. Cada lección va con xpNarra (js/explora-molde.js): se explica dentro de la
// historia, se predice y se mueve la figura, y los ejercicios quedan intercalados. Los modelos se llaman `nr-rz-…`.
// Ejemplos propios: no repiten los de los ejercicios, la evaluación ni el gimnasio.
{
  const H = HIS, M = SIM.modelos, R = Math.round, c01 = x => Math.max(0, Math.min(1, x));
  const D1 = x => R(x * 10) / 10, D2 = x => R(x * 100) / 100;
  const lista = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i));
  const nom = (s, k) => s.replace(/data-xk="[^"]*"/, `data-xk="${k}"`);            // dos figuras iguales, con nombres distintos
  const quieta = { mandos: {}, calc: () => ({}), lee: () => '', dice: () => '' };   // escena de historia: no se mueve con la mano
  const T = (n, d) => `\\tfrac{${n}}{${d}}`;
  const mil = n => String(R(n)).replace(/\B(?=(\d{3})+$)/g, ' '), milT = n => String(R(n)).replace(/\B(?=(\d{3})+$)/g, '\\,');
  const tinta = (x, y, s, cls = '', a = 'middle') => `<text class="xt tinta ${cls}" x="${D1(x)}" y="${D1(y)}" style="text-anchor:${a}">${s}</text>`;
  const cota = (x1, x2, y, s, cls = 'lib', tx = 'hm') => H.l(x1, y, x2, y, `${cls} fino`) + H.l(x1, y - 4, x1, y + 4, `${cls} fino`) + H.l(x2, y - 4, x2, y + 4, `${cls} fino`) + (s ? H.t((x1 + x2) / 2, y + 16, s, `s ${tx}`) : '');
  const alza = (x, y1, y2, cls = 'lib') => H.l(x, y1, x, y2, `${cls} fino`) + H.l(x - 4, y1, x + 4, y1, `${cls} fino`) + H.l(x - 4, y2, x + 4, y2, `${cls} fino`);

  // ======================================================================================= 1 · el cuerpo que dibujó Leonardo
  // Hombre de frente, con la cabeza en 1/8 de la estatura y los brazos abiertos tan largos como ella. En unidades de 100 de alto.
  const gira = (pts, g, px, py, m) => `M${pts.map(([x, y]) => { const t = g * Math.PI / 180, a = x - px, b = y - py; return `${D2(m * (px + a * Math.cos(t) - b * Math.sin(t)))} ${D2(py + a * Math.sin(t) + b * Math.cos(t))}`; }).join(' L')} Z`;
  const brazo = (g, c, m = 1) => H.p(gira([[-10, -84.5], [-40, -83], [-44, -83.2], [-49, -82], [-50, -80.8], [-48, -79.6], [-43, -79], [-40, -79], [-10, -76]], g, -11, -81, m), c);
  const pierna = (g, c, m = 1) => H.p(gira([[-8.6, -50], [-7.4, -26], [-5.8, -4], [-8.6, -1.6], [-8.2, 0], [-1.8, 0], [-1.7, -4], [-1.2, -26], [-0.3, -48]], g, -4, -48, m), c);
  const hombre = (x, y, alto, o = {}) => {
    const c = o.piel || 'piel3', dos = (g, q = c) => brazo(g, q) + brazo(g, q, -1), pie = (g, q = c) => pierna(g, q) + pierna(g, q, -1);
    return H.g(x, y, alto / 100, (o.abre > 0.02 ? dos(35 * o.abre, o.atras || 'barro2') + pie(20 * o.abre, o.atras || 'barro2') : '') + dos(0) + pie(0) + H.r(-3, -89, 6, 7, c) + H.p('M-12.5 -83.5 Q0 -87 12.5 -83.5 L10 -66 L9 -49 H-9 L-10 -66 Z', c) + H.p('M0 -85 Q9 -85 12.5 -83.5 L10 -66 L9 -49 H0 Z', 'velo')
      + H.p('M-9.4 -56 H9.4 L8.6 -43 H1 L0 -47 L-1 -43 H-8.6 Z', o.tela || 'tela1') + H.p('M-6.4 -93 Q-8 -101 0 -101 Q8 -101 6.4 -93 L6.6 -86 L-6.6 -86 Z', 'pelo') + H.e(0, -93.4, 4.7, 5.9, c) + H.p('M-4.7 -94.6 Q-3 -99.4 0 -99.2 Q3 -99.4 4.7 -94.6 Q5 -100 0 -100 Q-5 -100 -4.7 -94.6 Z', 'pelo'), 0, o.nombre || 'hombre');
  };
  // Cuerpo con cabeza de hc píxeles y estatura h: al estirarlo cambian sus razones.
  const cuerpo = (x, y, h, hc, o = {}) => {
    const b = Math.max(1, h - hc), w = Math.min(hc, 24), c = o.piel || 'piel3', t = o.tela || 'tela1';
    return H.g(x, y, 1, H.e(0, 1, w * 1.1, 2.6, 'sombra') + H.r(-w * 0.62, -b * 0.52, w * 0.5, b * 0.52, 'gris2', w * 0.15) + H.r(w * 0.12, -b * 0.52, w * 0.5, b * 0.52, 'gris2', w * 0.15)
      + H.r(-w * 1.05, -b * 0.95, w * 0.34, b * 0.52, c, w * 0.17) + H.r(w * 0.71, -b * 0.95, w * 0.34, b * 0.52, c, w * 0.17) + H.r(-w * 0.75, -b * 0.99, w * 1.5, b * 0.55, t, w * 0.3) + H.r(0, -b * 0.99, w * 0.75, b * 0.55, 'velo', w * 0.3)
      + H.e(0, -b - hc * 0.5, hc * 0.4, hc * 0.5, c) + H.p(`M${D2(-hc * 0.42)} ${D2(-b - hc * 0.5)} Q${D2(-hc * 0.42)} ${D2(-b - hc * 1.04)} 0 ${D2(-b - hc * 1.04)} Q${D2(hc * 0.42)} ${D2(-b - hc * 1.04)} ${D2(hc * 0.42)} ${D2(-b - hc * 0.5)} Q${D2(hc * 0.2)} ${D2(-b - hc * 0.78)} 0 ${D2(-b - hc * 0.74)} Q${D2(-hc * 0.2)} ${D2(-b - hc * 0.78)} ${D2(-hc * 0.42)} ${D2(-b - hc * 0.5)} Z`, 'pelo'), 0, o.nombre || 'cuerpo');
  };
  const cabecita = (x, y, hc, k) => H.g(x, y, hc / 20, H.e(0, -10, 8, 10, 'piel3') + H.p('M-8.4 -10 Q-8.4 -20.6 0 -20.6 Q8.4 -20.6 8.4 -10 Q4 -15.5 0 -15 Q-4 -15.5 -8.4 -10 Z', 'pelo') + H.c(-3, -9, 1, 'negro') + H.c(3, -9, 1, 'negro') + H.l(-2.4, -4.4, 2.4, -4.4, 'lin'), 0, k);

  M['nr-rz-vitru'] = {
    ...quieta, alto: 184, v: { li: 0, sq: 0, ci: 0, q: 0, ca: 0, ma: 0, pi: 0, mo: 0 },
    dib(v) {
      const y = 170, h = 116, x = 170, u = h / 8;
      return H.noche(184) + H.f(1 - v.mo, H.r(74, 8, 192, 170, 'barro', 4) + H.r(74, 8, 6, 170, 'barro2', 3) + H.f(v.sq, H.p(`M${x - h / 2} ${y} V${y - h} H${x + h / 2} V${y} Z`, 'lig fino'), 'cuadrado') + H.f(v.ci, `<circle class="hi lig fino" cx="${x}" cy="${y - 70.6}" r="70.6"/>`, 'circulo') + hombre(x, y, h, { abre: v.ci }), 'hojaL')
        + H.f((1 - v.mo) * (1 - v.q) * (1 - v.ca), H.persona(306, 176, 1.05, { pelo: 'barba', tela: 3, mano: [-24, -42] }) + H.t(300, 82, 'Leonardo', 's hm'), 'leo')
        + H.f(v.li, H.libro(36, 172, 0.8) + H.t(36, 130, 'Vitruvio', 's hm'), 'vitruvio')
        + H.f(v.ca, lista(8, i => H.r(274, y - (i + 1) * u + 0.7, 13, u - 1.4, i === 7 ? 'oro' : 'gris2', 2)).join('') + H.t(292, 66, 'cabeza', 's ho', 'start') + H.t(306, 86, '1 : 8', 'ho'), 'ca')
        + H.f(v.ma, lista(10, i => H.r(x - h / 2 + i * h / 10 + 0.6, 39, h / 10 - 1.2, 8, i === 0 ? 'azul' : 'gris2', 2)).join('') + H.t(36, 40, 'mano', 's ha') + H.t(36, 60, '1 : 10', 'ha'), 'ma')
        + H.f(v.pi, H.t(306, 132, 'pie', 's hl') + H.t(306, 152, '1 : 7', 'hl'), 'pi')
        + H.f(v.q, H.t(36, 60, '¿y en un', 's ho') + H.t(36, 76, 'gigante?', 's ho') + H.t(304, 60, '¿y en una', 's ho') + H.t(304, 76, 'miniatura?', 's ho'), 'duda')
        + H.f(v.mo, H.c(170, 94, 74, 'oro') + H.c(170, 94, 56, 'gris') + `<circle class="hi lig fino" cx="170" cy="92" r="46"/>` + hombre(170, 138, 76, { abre: 1, piel: 'gris2', atras: 'piedra', tela: 'piedra2', nombre: 'moneda' }) + H.c(140, 60, 16, 'brillo'), 'mon');
    },
  };
  // Cuántas cabezas caben en la estatura (un palmo son cuatro dedos).
  M['nr-rz-cabezas'] = {
    alto: 184, v: { n: 1 },
    mandos: { n: { et: 'Cabezas apiladas', min: 1, max: 9, paso: 1, cara: 'v', en: v => [272, 174 - 18 * v.n], de: (x, y) => (174 - y) / 18 } },
    calc: v => ({ s: 24 - 3 * v.n }),
    dib(v) {
      const n = R(v.n);
      return H.noche(184) + hombre(116, 174, 144) + alza(14, 30, 174) + H.t(20, 112, '24', 'b ho', 'start') + H.t(20, 128, 'palmos', 's hm', 'start') + H.l(116, 30, 250, 30, 'lil pun')
        + lista(n, i => cabecita(236, 174 - 18 * i, 18, `cab${i}`)).join('') + H.t(222, 172, '3 palmos', 's hm', 'end') + H.t(311, 98, 3 * n, `b ${n > 8 ? 'hr' : 'ho'}`) + H.t(311, 114, 'palmos', 's hm');
    },
    lee: v => `$3 \\cdot ${v.n} = ${3 * v.n}$`,
    dice: (v, c) => (c.s > 0 ? `Faltan ${c.s} palmos para llegar a la coronilla.` : c.s < 0 ? 'Se pasó: la pila es más alta que la persona.' : 'La pila llega justo a la coronilla.'),
  };
  // Dos figuras (y un recién nacido): la resta cambia, el cociente no.
  M['nr-rz-figuras'] = {
    ...quieta, alto: 184, v: { b: 0, n: 0, re: 0, di: 0, bb: 0 },
    dib(v) {
      const uno = (x, cm, hc, o, on, col) => H.f(on, cuerpo(x, 158, cm * 0.76, hc * 0.76, o) + alza(x - 38, 158 - cm * 0.76, 158, col) + H.l(x + 30, 158 - cm * 0.76, x + 30, 158 - (cm - hc) * 0.76, 'lio'), `fig${x}`)
        + H.f(on, H.t(x, 176, `${cm} cm · ${hc} cm`, 's hm'), `rot${x}`);
      return H.noche(184) + H.r(8, 158, 324, 5, 'tierra', 2) + uno(66, 176, 22, { nombre: 'adulta' }, 1, 'lib') + uno(182, 88, 11, { piel: 'gris', tela: 'gris', nombre: 'estatua' }, v.b, 'lib') + uno(286, 48, 12, { tela: 'tela3', nombre: 'bebe' }, v.bb, 'lib')
        + H.f(v.re, H.t(112, 60, '176 − 22', 's hr', 'start') + H.t(112, 78, '154', 'b hr', 'start') , 'resta1') + H.f(v.re * v.b, H.t(222, 60, '88 − 11', 's hr', 'start') + H.t(222, 78, '77', 'b hr', 'start'), 'resta2')
        + H.f(v.di, H.t(112, 24, '176 ÷ 22', 's hl', 'start') + H.t(112, 43, '8', 'b hl', 'start') + H.t(222, 24, '88 ÷ 11', 's hl', 'start') + H.t(222, 43, '8', 'b hl', 'start'), 'divide') + H.f(v.bb, H.t(286, 96, '48 ÷ 12 = 4', 'ho'), 'bebeD');
    },
  };
  // La estatura se estira; la cabeza no.
  M['nr-rz-estatua'] = {
    alto: 184, v: { e: 15 },
    mandos: { e: { et: 'Estatura', min: 15, max: 60, paso: 5, cara: 'v', en: v => [214, 172 - 2.6 * v.e], de: (x, y) => (172 - y) / 2.6 } },
    calc: v => ({ q: v.e / 5 }),
    dib: v => H.noche(184) + H.r(96, 172, 150, 6, 'piedra', 2) + cuerpo(150, 172, v.e * 2.6, 13, { piel: 'barro', tela: 'barro2' }) + H.l(150, 172 - 2.6 * v.e, 200, 172 - 2.6 * v.e, 'lil pun')
      + lista(Math.floor(v.e / 5 + 1e-6), i => H.r(100, 172 - 13 * (i + 1) + 1, 10, 11, i % 2 ? 'gris2' : 'oro', 2)).join('') + H.t(52, 90, 'cabeza', 's hm') + H.t(52, 108, '5 cm', 'ho') + H.t(286, 90, 'estatura', 's hm') + H.t(286, 110, `${R(v.e)} cm`, 'b hl'),
    lee: v => `$${v.e} \\div 5 = ${D1(v.e / 5)}$`,
    dice: (v, c) => (c.q === 8 ? 'Caben ocho cabezas, como en el original.' : c.q < 8 ? `Caben ${c.q} cabezas: todavía parece un niño.` : `Caben ${c.q} cabezas: ya parece un zancudo.`),
  };
  // Los cuatro cuartos que marca Leonardo: rodilla, mitad del cuerpo, pecho y coronilla. r: la razón escrita.
  M['nr-rz-cuartos'] = {
    ...quieta, alto: 184, v: { m: 0, a: 0, b: 0, t: 0, r: '', w: '' },
    dib(v) {
      const y = 174, h = 152, q = h / 4, X = 176;
      return H.noche(184) + hombre(88, y, h) + H.f(v.m, lista(5, i => H.l(14, y - i * q, X + 30, y - i * q, 'li pun')).join(''), 'marcas')
        + lista(4, i => H.r(X, y - (i + 1) * q + 1.5, 26, q - 3, 'gris2', 4) + H.f(i === 0 ? v.a : v.b, H.r(X, y - (i + 1) * q + 1.5, 26, q - 3, i === 0 ? 'oro' : 'azul', 4), `cuarto${i}`)).join('')
        + H.f(v.t, H.p(`M210 ${y - 2} H217 V${y - h + 2} H210`, 'lil fino'), 'todo') + H.t(274, 84, v.r, 'B') + H.t(274, 108, v.w, 's hm');
    },
  };
  // 12 frascos azules y 18 ocres en g grupos iguales.
  M['nr-rz-frascos'] = {
    alto: 176, v: { g: 1 },
    mandos: { g: { et: 'Cuántos grupos', min: 1, max: 6, paso: 1, cara: 'h', en: v => [20 + 300 / v.g, 108], de: x => 300 / Math.max(1, x - 20) } },
    calc: v => { const g = R(v.g); return { a: Math.floor(12 / g), b: Math.floor(18 / g), ra: 12 % g, rb: 18 % g }; },
    dib(v, K, c) {
      const g = R(v.g), w = 300 / g, por = Math.max(1, Math.floor((w - 6) / 19)), fr = (x, y, cls) => H.r(x - 6, y - 6, 12, 15, cls, 3) + H.r(x - 3.5, y - 11, 7, 5, 'gris', 1) + H.r(x - 4, y - 3, 2.5, 8, 'brillo', 1);
      const filas = Math.ceil(c.a / por);
      return H.noche(176) + lista(g, i => H.r(21 + i * w, 14, w - 2, 118, 'monte', 9) + lista(c.a, k => fr(20 + i * w + w / 2 + (k % por - (Math.min(por, c.a) - 1) / 2) * 19, 34 + Math.floor(k / por) * 23, 'azul')).join('')
        + lista(c.b, k => fr(20 + i * w + w / 2 + (k % por - (Math.min(por, c.b) - 1) / 2) * 19, 40 + (filas + Math.floor(k / por)) * 23, 'oro')).join('')).join('')
        + (c.ra + c.rb ? H.t(20, 158, 'sobran', 's hr', 'start') + lista(c.ra, k => fr(76 + k * 19, 155, 'azul')).join('') + lista(c.rb, k => fr(80 + (c.ra + k) * 19, 155, 'oro')).join('') : H.t(170, 158, `en cada grupo: ${c.a} azules y ${c.b} ocres`, 'ho'));
    },
    lee: (v, c) => (c.ra + c.rb ? '' : `$12 : 18 = ${c.a} : ${c.b}$`),
    dice: (v, c) => (c.ra + c.rb ? `Con ${R(v.g)} grupos sobran frascos: no sirve.` : R(v.g) === 6 ? 'Seis grupos iguales. Ya no se pueden partir más.' : `${R(v.g) === 1 ? 'Un solo grupo' : `${R(v.g)} grupos iguales`}. ¿Se puede partir más?`),
  };
  // Mezcla por tandas: 1 balde de cal con 3 de arena. mal: la que sale de sumar 2 a cada una.
  const balde = (x, y, cls) => H.p(`M${x - 12} ${y - 19} H${x + 12} L${x + 9} ${y} H${x - 9} Z`, 'piedra2') + H.p(`M${x - 11} ${y - 16} H${x + 11} L${x + 8.4} ${y - 2} H${x - 8.4} Z`, cls) + H.e(x, y - 18, 11, 3, cls);
  M['nr-rz-mezcla'] = {
    alto: 170, v: { k: 1, mal: 0, tot: 1 },
    mandos: { k: { et: 'Tandas de mezcla', min: 1, max: 7, paso: 1, cara: 'h', en: v => [18 + 42 * v.k, 26], de: x => (x - 18) / 42 } },
    calc: v => ({ t: 4 * v.k }),
    dib(v) {
      const k = R(v.k);
      return H.noche(170) + H.r(8, 150, 324, 5, 'barro2', 2) + lista(7, i => H.f(i < k ? 1 : 0, lista(4, j => balde(39 + 42 * i, 150 - 26 * j, j === 3 ? 'papel' : 'oro')).join(''), `tanda${i}`)).join('') + H.l(18 + 42 * v.k, 38, 18 + 42 * v.k, 150, 'lil pun')
        + H.f(v.mal, lista(2, i => balde(81 + 30 * i, 150 - 26, 'papel') + balde(81 + 30 * i, 150, 'oro')).join('') + H.t(236, 92, '1 + 2 de cal', 's hr') + H.t(236, 110, '3 + 2 de arena', 's hr') + H.t(236, 132, '3 : 5', 'b hr'), 'mala')
        + H.f(v.tot * (1 - v.mal), H.t(334 - 12, 166, `cal ${k} · arena ${3 * k} · en total ${4 * k}`, 's ho', 'end'), 'suma');
    },
    lee: v => `$${R(v.k)} : ${3 * R(v.k)}$`,
    dice: (v, c) => (c.t === 24 ? 'Van 24 baldes: la mezcla alcanza justo.' : c.t < 24 ? `Van ${c.t} baldes. Hacen falta 24.` : `Van ${c.t} baldes: sobra mezcla.`),
  };
  // Dos bolsas de azul: cuánto cuesta cada onza.
  const moneda = (x, y, q = 6) => H.c(x, y, q, 'oro') + H.c(x, y, q * 0.6, 'velo');
  M['nr-rz-azul'] = {
    ...quieta, alto: 176, v: { u: 0, g: 0 },
    dib(v) {
      const fila = (y, n, p, k) => H.t(16, y - 8, `${n} onzas por ${n * p} monedas`, 's hm', 'start') + lista(n, i => { const x = 16 + i * (30 + 8 * v.u); return H.r(x, y, 28 + 6 * v.u, 44, 'monte', 5) + lista(p, j => moneda(x + 8 + (6 + 3 * v.u) * (j % 3), y + 9 + 12 * Math.floor(j / 3), 4)).join(''); }).join('') + H.f(v.g, H.t(16 + n * 38 + 8, y + 28, `${p} cada una`, k, 'start'), `cada${y}`);
      return H.noche(176) + fila(34, 5, 8, 'hr') + fila(112, 6, 7, 'hl');
    },
  };
  // Seis onzas que en total cuestan 54 monedas: qué tan alta es cada pila.
  M['nr-rz-onza'] = {
    alto: 176, v: { p: 2 },
    mandos: { p: { et: 'Monedas por onza', min: 1, max: 12, paso: 1, cara: 'v', en: v => [308, 148 - 10.5 * v.p], de: (x, y) => (148 - y) / 10.5 } },
    calc: v => ({ s: 54 - 6 * v.p }),
    dib: v => H.noche(176) + H.r(14, 148, 312, 5, 'barro2', 2) + lista(6, i => H.g(38 + i * 46, 171, 1, H.p('M-11 0 Q-14 -12 -5 -15 H5 Q14 -12 11 0 Z', 'azul') + H.r(-5, -18, 10, 4, 'papel', 1), 0, `onza${i}`) + lista(R(v.p), j => H.e(38 + i * 46, 143 - 10.5 * j, 14, 4.6, 'barro2') + H.e(38 + i * 46, 141 - 10.5 * j, 14, 4.6, 'oro')).join('')).join('')
      + H.l(20, 148 - 10.5 * v.p, 296, 148 - 10.5 * v.p, 'lil pun'),
    lee: v => `$6 \\cdot ${R(v.p)} = ${6 * R(v.p)}$`,
    dice: (v, c) => (c.s > 0 ? `Vas en ${54 - c.s} monedas. Faltan ${c.s} para 54.` : c.s < 0 ? `Vas en ${54 - c.s} monedas: te pasaste de 54.` : 'Las seis pilas suman 54 monedas.'),
  };
  // Un plano arriba y el terreno abajo. esc: metros por cada centímetro.
  const torre = (x, y, s, k) => H.g(x, y, s, H.r(-9, -40, 18, 40, 'barro') + H.r(-9, -40, 6, 40, 'velo2') + H.p('M-12 -40 H12 V-48 H7 V-44 H3 V-48 H-3 V-44 H-7 V-48 H-12 Z', 'barro2') + H.r(-3, -13, 6, 13, 'negro', 3) + H.r(-2, -32, 4, 7, 'negro', 2), 0, k);
  M['nr-rz-plano'] = {
    alto: 184, v: { d: 1, esc: 40, n: '1 cm : 40 m', muro: 0 },
    mandos: { d: { et: 'Centímetros en el plano', min: 1, max: 14, paso: 1, cara: 'h', en: v => [36 + 20 * v.d, 48], de: x => (x - 36) / 20 } },
    calc: v => ({ m: v.d * v.esc }),
    dib(v, K, c) {
      const a = 36, b = 36 + 20 * v.d;
      return H.noche(184) + H.r(12, 10, 316, 74, 'papel', 5) + H.r(12, 10, 5, 74, 'gris', 2) + lista(15, i => H.l(a + 20 * i, 82, a + 20 * i, i % 5 ? 77 : 73, 'lig fino')).join('') + H.l(a, 48, b, 48, 'lia grueso') + H.c(a, 48, 5, 'azul') + tinta(322, 26, v.n, 's', 'end') + tinta(26, 30, `${R(v.d)} cm`, 'b', 'start')
        + H.p('M0 156 Q90 146 170 154 T340 152 V170 Q340 184 326 184 H14 Q0 184 0 170 Z', 'tierra') + (v.muro ? H.r(a, 120, b - a, 34, 'barro', 2) + H.r(a, 120, b - a, 4, 'barro2', 2) : torre(a, 156, 0.8, 'torre1') + torre(b, 156, 0.8, 'torre2')) + cota(a, b, 164, '') + H.t(Math.max(60, (a + b) / 2), 181, `${mil(c.m)} m`, 'ho');
    },
    lee: (v, c) => `$${R(v.d)}\\,\\text{cm} \\to ${milT(c.m)}\\,\\text{m}$`,
    dice: (v, c) => `${R(v.d)} cm en el plano son ${mil(c.m)} metros de verdad.`,
  };
  // Ampliar un retrato de 4 × 6 hasta 12 de alto: w es el ancho nuevo.
  const retrato = (x, y, sx, sy, k) => `<g data-bio="" data-xk="${k}" transform="translate(${D1(x)} ${D1(y)}) scale(${D2(sx)} ${D2(sy)})">${H.r(0, 0, 40, 60, 'barro2', 2) + H.r(3, 3, 34, 54, 'monte') + H.p('M3 40 Q12 30 20 38 T37 34 V57 H3 Z', 'hoja2') + H.p('M7 57 Q8 42 20 41 Q32 42 33 57 Z', 'tela3') + H.p('M11 42 Q8 14 20 13 Q32 14 29 42 Z', 'pelo') + H.r(17, 33, 6, 10, 'piel1') + H.e(20, 26, 7, 9.4, 'piel1') + H.c(17.2, 25, 1, 'negro') + H.c(22.8, 25, 1, 'negro') + H.p('M17.4 30.4 Q20 32.4 22.6 30.4', 'lin')}</g>`;
  M['nr-rz-retrato'] = {
    alto: 176, v: { w: 10 },
    mandos: { w: { et: 'Ancho nuevo', min: 4, max: 14, paso: 1, cara: 'h', en: v => [150 + 10 * v.w, 82], de: x => (x - 150) / 10 } },
    calc: v => ({ ok: v.w === 8 }),
    dib: v => H.noche(176) + retrato(26, 52, 1, 1, 'chico') + H.t(46, 130, '4 de ancho', 's hm') + H.t(46, 146, '6 de alto', 's hm') + H.p('M88 82 H112 M104 74 L112 82 L104 90', 'lib') + retrato(150, 22, v.w / 4, 2, 'grande') + alza(136, 22, 142) + H.t(128, 134, '12', 'ho', 'end') + H.t(150 + 5 * v.w, 163, `${R(v.w)} de ancho`, 'ho'),
    lee: (v, c) => `$${R(v.w)} : 12 ${c.ok ? '=' : '\\neq'} 4 : 6$`,
    dice: (v, c) => (c.ok ? 'Se reconoce: es la misma cara, más grande.' : v.w > 8 ? 'La cara quedó ancha: no es la misma persona.' : 'La cara quedó flaca: no es la misma persona.'),
  };
  // Una huella de 24 cm: cuántos pies hay en la estatura.
  const huella = (x, y, s, k, rot = 0) => H.g(x, y, s, H.p('M-6 0 Q-9 -8 -6 -16 Q-10 -30 -6 -37 Q1 -41 7 -36 Q10 -28 5 -17 Q8 -7 5 0 Q0 4 -6 0 Z', 'negro') + H.c(-5, -42, 3.4, 'negro') + H.c(0.6, -43.6, 2.2, 'negro') + H.c(4.6, -42, 1.9, 'negro') + H.c(7.8, -39.4, 1.7, 'negro'), rot, k);
  M['nr-rz-huella'] = {
    alto: 184, v: { e: 120 },
    mandos: { e: { et: 'Estatura', min: 120, max: 200, paso: 8, cara: 'v', en: v => [262, 174 - 0.78 * v.e], de: (x, y) => (174 - y) / 0.78 } },
    calc: v => ({ q: v.e / 24 }),
    dib: v => H.noche(184) + H.p('M8 174 V60 Q60 50 112 60 V174 Z', 'barro') + huella(60, 146, 1.5, 'pista', 12) + H.t(60, 42, 'huella: 24 cm', 's hm') + H.r(120, 174, 212, 4, 'tierra2', 2) + H.r(150, 174 - 0.78 * 204, 18, 0.78 * 204, 'gris2', 2)
      + lista(Math.floor(v.e / 24 + 1e-6), i => H.r(152, 174 - 18.72 * (i + 1) + 1, 14, 16.7, i % 2 ? 'azul' : 'oro', 3)).join('') + cuerpo(212, 174, 0.78 * v.e, 0.78 * v.e / 8, { tela: 'tela2' }) + H.l(150, 174 - 0.78 * v.e, 250, 174 - 0.78 * v.e, 'lil pun') + H.t(300, 172, `${R(v.e)} cm`, 'ho'),
    lee: v => `$${R(v.e)} \\div 24 = ${D1(v.e / 24)}$`,
    dice: (v, c) => (c.q === 7 ? 'Siete pies, uno sobre otro, llegan justo a la coronilla.' : `En esta estatura caben ${D1(c.q)} pies.`),
  };
  const bici = (x, y, g) => { const rueda = (cx, k) => H.g(cx, y, 1, `<circle class="hi li" cx="0" cy="0" r="30"/>` + H.c(0, 0, 3, 'gris') + lista(6, i => H.l(0, 0, D2(30 * Math.cos(i * Math.PI / 3)), D2(30 * Math.sin(i * Math.PI / 3)), 'li')).join(''), g * 3, k);
    return rueda(x - 52, 'ruedaA') + rueda(x + 52, 'ruedaB') + H.g(x, y, 1, H.p('M-52 0 L-28 -42 H26 L-4 0 Z M-28 -42 L-4 0 M26 -42 L52 0 M26 -42 L22 -56 H34', 'lia') + H.r(-38, -52, 20, 5, 'papel', 2) + H.p('M-4 -13 L-52 -5 M-4 13 L-52 5', 'li'), 0, 'marco') + H.g(x - 4, y, 1, H.c(0, 0, 13, 'oro') + H.l(0, 0, 0, 20, 'lio') + H.r(-6, 18, 12, 4, 'papel', 1), g, 'plato'); };
  M['nr-rz-v1'] = hisVueltas([
    (K, v) => H.r(20, 158, 300, 5, 'tierra', 2) + H.r(86, 32, 168, 94.5, 'gris2', 6) + H.r(90, 36, 160, 90, 'agua2', 2) + H.p('M90 126 L130 80 L160 108 L196 66 L250 126 Z', 'monte') + H.c(218, 56, 9, 'luna') + lista(15, i => H.l(100 + 10 * i, 36, 100 + 10 * i, 126, 'li')).join('') + lista(8, i => H.l(90, 46 + 10 * i, 250, 46 + 10 * i, 'li')).join('') + H.p('M150 128 H190 L198 158 H142 Z', 'gris2') + H.t(170, 24, '16 : 9', 'ho'),
    (K, v) => H.r(20, 150, 300, 5, 'tierra', 2) + bici(156, 118, 120 * c01(v.t)) + H.t(280, 60, '48 dientes', 's hm') + H.t(280, 78, '16 dientes', 's hm') + H.t(280, 102, '3 : 1', 'b ho'),
    () => H.g(120, 150, 1, H.p('M-42 -96 H42 L30 0 H-30 Z', 'vidrio') + H.p('M-39 -72 H39 L30 0 H-30 Z', 'papel') + H.p('M-33.6 -28 H33.6 L30 0 H-30 Z', 'barro2') + H.r(-34, -86, 6, 70, 'brillo', 3), 0, 'vaso') + H.t(190, 100, '3 partes de leche', '', 'start') + H.t(190, 142, '1 parte de café', 'ho', 'start') + H.r(40, 152, 160, 5, 'barro2', 2),
    () => H.r(20, 160, 300, 5, 'tierra', 2) + cuerpo(110, 160, 132, 16.5, { nombre: 'mayor' }) + cuerpo(226, 160, 60, 15, { tela: 'tela3', nombre: 'nene' }) + H.t(110, 176, '1 : 8', 'ho') + H.t(226, 176, '1 : 4', 'ho'),
  ]);

  xpNarra('alg-12', {
    historia: simMira('nr-rz-vitru', 'Esta es la historia de un **dibujo** que cabe en un cuadrado y en un círculo a la vez.', {}, [
      ['Hacia 1490, Leonardo da Vinci tiene una hoja de papel y quiere meter en ella un cuerpo entero.', {}],
      ['Ha leído a Vitruvio, un arquitecto romano que comparaba las partes del cuerpo.', { li: 1 }],
      ['Leonardo lo comprueba: con los brazos abiertos, una persona mide lo mismo que de pies a cabeza.', { sq: 1 }],
      ['Si abre brazos y piernas, la figura también cabe en un círculo.', { ci: 1 }],
      ['¿Cómo se anotan las medidas para que sirvan en un gigante y en una miniatura?', { li: 0, q: 1 }],
    ], 'No se anotan centímetros. Se anotan **razones**.'),
    recuerda: xpLazo('ari-fracciones-2', simHaz('nr-rz-cabezas', 'Vitruvio contaba en palmos: la persona mide **24** y su cabeza, **3**. Apila cabezas hasta llegar a la coronilla.',
      { hasta: c => c.s === 0, sol: { n: 8 }, predice: { q: '¿Qué fracción de la estatura es la cabeza?', ops: ['1/21', '1/8', '3/8'], bien: 1, porque: 'Es 3/24. Arriba y abajo se divide entre 3 y queda 1/8.' } }, 'Simplificar deja la comparación en sus números más pequeños: $\\tfrac{3}{24} = \\tfrac{1}{8}$.')),
    ideas: [
      ['Comparar dividiendo', [],
        simMira('nr-rz-figuras', 'Hay dos maneras de comparar dos medidas: **restar** o **dividir**.', {}, [
          ['Esta persona mide 176 centímetros y su cabeza, 22.', {}],
          ['Restando, hay 154 centímetros de diferencia.', { re: 1 }, '$176 - 22 = 154$'],
          ['Su estatua mide la mitad. Ahora la diferencia es otra: 77.', { b: 1 }, '$88 - 11 = 77$'],
          ['Pero al dividir, las dos dan 8. Por eso se parecen.', { di: 1 }, '$176 \\div 22 = 88 \\div 11 = 8$'],
          ['En un recién nacido la cabeza cabe unas 4 veces. Otra razón, otra forma.', { bb: 1 }, '$48 \\div 12 = 4$'],
        ], 'Una **razón** compara dos cantidades **dividiendo**: dice cuántas veces cabe una en la otra.'),
        simHaz('nr-rz-estatua', 'Haces una figura de barro con la cabeza de **5 cm**. Estira **la estatura** para que se parezca al dibujo de Leonardo: 8 cabezas.',
          { hasta: c => c.q === 8, sol: { e: 40 }, predice: { q: '¿Cuánto debe medir?', ops: ['13 cm', '40 cm', '45 cm'], bien: 1, porque: 'Ocho cabezas de 5 son 40. Sumar 5 + 8 no cuenta cabezas.' } }, 'La razón es 8: la estatura es **8 veces** la cabeza, no 8 centímetros más.')],
      ['Parte y todo', ['rz-parte-todo'],
        simMira('nr-rz-cuartos', 'Leonardo marca el cuerpo en **cuatro partes iguales**.', {}, [
          ['Las marcas caen en la rodilla, la mitad del cuerpo, el pecho y la coronilla.', { m: 1 }],
          ['Del suelo a la rodilla hay 1 parte. De la rodilla para arriba, 3.', { a: 1, b: 1, r: '1 : 3', w: 'abajo : arriba' }, '$1 : 3$'],
          ['Se lee «1 a 3». El orden importa: si nombras primero lo de arriba, es 3 a 1.', { r: '3 : 1', w: 'arriba : abajo' }, '$3 : 1$'],
          ['También se compara una parte con todo el cuerpo. Entonces es 1 a 4.', { t: 1, r: '1 : 4', w: 'abajo : todo' }, `$1 : 4 = ${T(1, 4)}$`],
          ['Una razón se puede escribir como fracción o como decimal.', {}, `$1 : 4 = ${T(1, 4)} = 0.25$`],
        ], 'Fíjate en **qué se compara**: parte con parte, o parte con el **todo**.'),
        xpLazo('ari-divisibilidad-4', simHaz('nr-rz-frascos', 'En el taller hay **12** frascos azules y **18** ocres. Mueve el borde: arma el mayor número de grupos iguales, sin sobrantes.',
          { hasta: (c, v) => v.g === 6, sol: { g: 6 }, predice: { q: 'Azules a ocres, en lo más simple:', ops: ['3 : 2', '2 : 5', '2 : 3'], bien: 2, porque: 'Se divide entre 6 y queda 2 a 3. El 2 : 5 compara con el total.' } }, 'Se simplifica con el máximo común divisor. Y de **todos** los frascos, los azules son $2 : 5$.'))],
      ['La misma razón, más grande', ['rz-receta-jugo', 'rz-razon-equiv'],
        simMira('nr-rz-mezcla', 'Vitruvio también daba recetas. Para pegar piedras: **1** balde de cal por **3** de arena de mina.', { k: 1 }, [
          ['Una tanda: 1 de cal, 3 de arena. En total, 4 baldes.', {}, '$1 : 3$'],
          ['Si el muro crece, se repite la tanda. Dos tandas: 2 y 6.', { k: 2 }, '$2 : 6 = 1 : 3$'],
          ['Con cinco tandas, todo va multiplicado por 5.', { k: 5 }, '$5 : 15 = 1 : 3$'],
          ['Sumar lo mismo a cada una no sirve: 3 y 5 ya es otra mezcla.', { k: 1, mal: 1 }, '$3 : 5 \\neq 1 : 3$'],
          ['Razones equivalentes: se multiplican o se dividen las dos por el mismo número.', { k: 4, mal: 0 }, '$4 : 12 = 1 : 3$'],
        ], 'Para agrandar una mezcla se **multiplican** todas sus partes por lo mismo.'),
        simHaz('nr-rz-mezcla', 'Un muro pide **24 baldes** de mezcla en total, con la misma receta: 1 de cal por 3 de arena. Agrega tandas.',
          { v: { k: 1 }, hasta: c => c.t === 24, sol: { k: 6 }, predice: { q: '¿Cuántos baldes son de cal?', ops: ['8', '6', '3'], bien: 1, porque: 'Cada tanda tiene 4 baldes, no 3: salen 24 ÷ 4 = 6 tandas.' } }, 'Con el total se cuentan las partes: $1 + 3 = 4$. Luego se divide.')],
      ['Cuánto toca por cada uno', ['rz-precio-unidad', 'rz-compara-ofertas'],
        simMira('nr-rz-azul', 'El azul era carísimo. Dos vendedores ofrecen bolsas **distintas**.', {}, [
          ['Uno pide 40 monedas por 5 onzas. El otro, 42 por 6.', {}],
          ['Comparar 40 con 42 engaña: no traen la misma cantidad.', { u: 0.4 }],
          ['Reparte las monedas entre las onzas de cada bolsa.', { u: 1 }],
          ['En la primera, cada onza sale a 8. En la segunda, a 7.', { g: 1 }, '$40 \\div 5 = 8 \\quad 42 \\div 6 = 7$'],
          ['La segunda es más barata, aunque la bolsa cueste más.', {}],
        ], 'La **razón unitaria** dice cuánto toca por **cada uno**. Con ella se comparan ofertas.'),
        xpLazo('ari-operar-4', simHaz('nr-rz-onza', 'Un tercer vendedor pide **54 monedas** por **6 onzas**. Sube las pilas, todas iguales, hasta pagar justo.',
          { hasta: c => c.s === 0, sol: { p: 9 }, predice: { q: '¿A cómo sale cada onza?', ops: ['48', '9', '8'], bien: 1, porque: 'Se reparte: 54 ÷ 6 = 9 monedas. Es la oferta más cara de las tres.' } }, 'Precio de uno: el total **dividido** entre cuántos vienen.'))],
      ['Mapas y planos', ['rz-escala-mapa', 'rz-plano-casa'],
        simMira('nr-rz-plano', 'En 1502, Leonardo dibujó la ciudad de **Imola** vista desde el cielo. Un mapa también es una razón.', { d: 1 }, [
          ['Supón que cada centímetro del papel vale 40 metros de calle.', {}, '$1\\,\\text{cm} : 40\\,\\text{m}$'],
          ['Entre estas torres hay 5 centímetros. Son 5 veces 40 metros.', { d: 5 }, '$5 \\cdot 40 = 200\\,\\text{m}$'],
          ['Al revés, 480 metros de calle ocupan 12 centímetros.', { d: 12 }, '$480 \\div 40 = 12\\,\\text{cm}$'],
          ['Sin unidades, se pasa todo a centímetros: 40 metros son 4 000.', { n: '1 : 4 000' }, '$1 : 4\\,000$'],
        ], 'La **escala** dice cuánto mide de verdad cada centímetro del papel.'),
        simHaz('nr-rz-plano', 'Un plano tiene escala **1 : 200**: cada centímetro son 200 cm, o sea 2 m. Dibuja un muro que de verdad mide **8 m**.',
          { v: { d: 1, esc: 2, n: '1 : 200', muro: 1 }, hasta: c => c.m === 8, sol: { d: 4 }, predice: { q: '¿Cuánto mide en el plano?', ops: ['16 cm', '4 cm', '25 cm'], bien: 1, porque: 'Cada centímetro vale 2 metros: 8 ÷ 2 = 4.' } }, 'Del plano a la realidad se multiplica. De la realidad al plano se **divide**.')],
    ],
    aparece: simMira('nr-rz-v1', 'Las razones de Leonardo siguen por **todas partes**.', { t: 0 }, [
      ['Una pantalla ancha mide 16 partes de largo por 9 de alto, sea celular o televisor.', {}, '$16 : 9$'],
      ['En esta bicicleta, una vuelta del pedal son tres vueltas de la rueda.', { s: 1, t: 1 }, '$48 : 16 = 3 : 1$'],
      ['Un café con leche puede ser 1 parte de café por 3 de leche.', { s: 2 }, '$1 : 3$'],
      ['Y quien dibuja sabe que un bebé no es un adulto pequeño: cambia la razón.', { s: 3 }, '$1 : 4 \\neq 1 : 8$'],
    ], 'Donde algo se agranda sin **deformarse**, hay una razón que no cambia.'),
    error: simHaz('nr-rz-retrato', 'Error común: ampliar **sumando**. Un retrato de 4 × 6 pasa a 12 de alto. Subió 6, así que alguien sumó 6 al ancho. Corrígelo.',
      { hasta: c => c.ok, sol: { w: 8 }, predice: { q: '¿Qué ancho necesita?', ops: ['10', '8', '6'], bien: 1, porque: 'El alto se multiplicó por 2. El ancho también: 4 · 2 = 8.' } }, 'Ampliar es **multiplicar**. Si sumas lo mismo a los dos lados, la cara se deforma.'),
    problema: simHaz('nr-rz-huella', 'Leonardo anotó: el **pie** es un séptimo de la estatura. En la arena hay una huella de **24 cm**. ¿Cuánto mide, más o menos, quien la dejó?',
      { hasta: c => c.q === 7, sol: { e: 168 }, predice: { q: 'Tu cálculo:', ops: ['144 cm', '192 cm', '168 cm'], bien: 2, porque: 'Pie y estatura van 1 a 7: son 24 · 7 = 168 centímetros.' } }, 'Con una razón y **una** medida se calcula la otra. Es un estimado: cada cuerpo varía.'),
    final: simMira('nr-rz-vitru', 'Volvamos a la hoja. Leonardo no escribe centímetros: escribe **partes**.', { sq: 1, ci: 1 }, [
      ['La cabeza es un octavo de la estatura.', { ca: 1 }, `$1 : 8 = ${T(1, 8)}$`],
      ['La mano, un décimo.', { ma: 1 }, `$1 : 10 = ${T(1, 10)}$`],
      ['Vitruvio decía que el pie es un sexto. Leonardo midió y escribió otra cosa: un séptimo.', { pi: 1 }, `$1 : 7 = ${T(1, 7)}$`],
      ['Como son razones, sirven en cualquier tamaño: un mural, un afiche, un sello.', {}],
      ['Hoy ese hombre cabe en la moneda italiana de un euro. Y nadie lo ve deformado.', { ca: 0, ma: 0, pi: 0, mo: 1 }],
    ], 'Las medidas cambian con el tamaño. Las **razones** no.'),
    cierre: 'Una razón compara dividiendo; si multiplicas todo por lo mismo, no cambia.',
  });

  // ======================================================================================= 2 · Eratóstenes mide la Tierra
  const sol = (x, y, q = 15) => H.g(x, y, 1, lista(8, i => H.l(D2((q + 4) * Math.cos(i * Math.PI / 4)), D2((q + 4) * Math.sin(i * Math.PI / 4)), D2((q + 9) * Math.cos(i * Math.PI / 4)), D2((q + 9) * Math.sin(i * Math.PI / 4)), 'lio')).join('') + H.c(0, 0, q, 'luna'), 0, 'sol');
  const pozo = (x, y, on = 1) => H.r(x - 17, y, 34, 50, 'piedra2') + H.r(x - 12, y, 24, 47, 'hueco') + H.f(on, H.p(`M${x - 12} ${y} H${x + 12} V${y + 40} H${x - 12} Z`, 'faro') + H.r(x - 12, y + 38, 24, 9, 'luna', 2), 'fondo') + H.f(1 - on, H.r(x - 12, y + 38, 24, 9, 'agua2', 2), 'fondoN') + H.r(x - 20, y - 11, 40, 12, 'piedra', 3) + H.l(x - 20, y - 5, x + 20, y - 5, 'lin');
  const globo = (x, y, q) => H.c(x, y, q, 'agua') + H.p(`M${D1(x - q * 0.7)} ${D1(y - q * 0.45)} Q${D1(x - q * 0.2)} ${D1(y - q * 0.95)} ${D1(x + q * 0.3)} ${D1(y - q * 0.7)} Q${D1(x + q * 0.5)} ${D1(y - q * 0.2)} ${D1(x + q * 0.1)} ${D1(y + q * 0.5)} Q${D1(x - q * 0.2)} ${D1(y + q * 0.3)} ${D1(x - q * 0.25)} ${D1(y - q * 0.1)} Z`, 'verde');
  const punto = (x, y, q, g) => [x + q * Math.sin(g * Math.PI / 180), y - q * Math.cos(g * Math.PI / 180)];   // 0 arriba, a favor del reloj
  const cuna = (x, y, q, a, b, cls) => (b - a < 0.2 ? '' : b - a >= 359.9 ? H.c(x, y, q, cls) : H.p(`M${x} ${y} L${punto(x, y, q, a).map(D2).join(' ')} A${q} ${q} 0 ${b - a > 180 ? 1 : 0} 1 ${punto(x, y, q, b).map(D2).join(' ')} Z`, cls));

  const TY = x => 598 - Math.sqrt(480 * 480 - (x - 90) * (x - 90));   // el suelo es curvo: solo así una vara da sombra y la otra no
  M['nr-rz-erato'] = {
    ...quieta, alto: 184, v: { li: 1, po: 0, va: 0, di: 0, q: 0, gl: 0, an: 0, vu: 0, to: 0 },
    dib(v) {
      const camp = 1 - v.gl;
      return H.noche(184)
        + H.f(v.li, lista(4, i => H.columna(40 + i * 34, 164, 1.3).replace('data-xk="columna"', `data-xk="col${i}"`)).join('') + H.p('M14 76 L92 44 L170 76 Z', 'papel') + H.r(10, 164, 170, 7, 'gris', 1) + H.persona(224, 170, 1.15, { pelo: 'barba', tela: 2, mano: [20, -36] }) + H.libro(268, 170, 0.8) + H.t(258, 60, 'Eratóstenes', 'ho') + H.t(92, 34, 'Alejandría', 's hm'), 'biblio')
        + H.f(camp * v.po, H.p(`M0 ${D1(TY(0))} ${lista(17, i => `L${20 * i} ${D1(TY(20 * i))}`).join(' ')} L328 181 L324 184 H14 Q0 184 0 170 Z`, 'barro') + sol(186, 26, 11) + lista(3, i => H.l(78 + 12 * i, 40, 78 + 12 * i, i === 1 ? 154 : 104, 'lio pun')).join('') + pozo(90, 118) + tinta(42, 146, 'Siena') + H.t(38, 72, 'sin sombra', 's ho'), 'siena')
        + H.f(camp * v.va, H.p('M259 152 L265 151 L286 160 L281 163 Z', 'negro') + H.p('M259 151 L265 153 L286.5 95 L280.5 93 Z', 'tronco') + H.l(272, 40, 272, 92, 'lio pun') + H.l(284, 40, 284, 157, 'lio pun') + H.l(296, 40, 296, 162, 'lio pun') + tinta(277, 180, 'Alejandría', 's') + H.f(1 - v.q, H.t(250, 112, 'sombra', 's ho', 'end'), 'somb'), 'alej')
        + H.f(camp * v.di, H.p(`M112 ${D1(TY(112) + 10)} ${lista(15, i => `L${112 + 10 * (i + 1)} ${D1(TY(112 + 10 * (i + 1)) + 10)}`).join(' ')}`, 'lin') + tinta(178, 162, '5 000 estadios', 's'), 'camino')
        + H.f(v.q, H.r(128, 60, 108, 52, 'negro', 8) + H.t(182, 82, '¿y la Tierra', 's ho') + H.t(182, 100, 'entera?', 's ho'), 'duda')
        + H.f(v.gl, globo(112, 92, 62) + cuna(112, 92, 62, 0, 7.2 + 352.8 * v.vu, 'velo2') + lista(50, i => (i * 7.2 <= 7.2 + 352.8 * v.vu ? H.l(...punto(112, 92, 62, i * 7.2), ...punto(112, 92, 70, i * 7.2), i < 2 ? 'lio fino' : 'li') : '')).join('') + H.f(v.an, cuna(112, 92, 74, 0, 7.2, 'oro') + H.t(132, 16, '7.2°', 'ho', 'start'), 'ang') + H.f(v.to, H.t(262, 72, 'la vuelta entera', 's hm') + H.t(262, 96, '250 000', 'b hl') + H.t(262, 114, 'estadios', 's hl'), 'total'), 'globo');
    },
  };
  // Dos varas al mismo sol: la sombra es siempre dos tercios de la altura. a1, a2: alturas; s2: sombra que se arrastra.
  const vara = (x, y, a, s, cls, k) => H.f(1, H.p(`M${D1(x - 2)} ${y} H${D1(x + 2)} L${D1(x + 3 + s)} ${y + 9} H${D1(x - 6 + s)} Z`, 'negro') + H.r(x - 3, y - a, 6, a, cls, 2) + H.r(x - 3, y - a, 2, a, 'velo2', 1), k);
  M['nr-rz-sombras'] = {
    alto: 176, v: { s: 1, h: 6, t1: 'vara', t2: 'columna', pr: 0 },
    mandos: { s: { et: 'Sombra larga', min: 1, max: 9, paso: 1, cara: 'h', en: v => [176 + 14 * v.s, 154], de: x => (x - 176) / 14 } },
    calc: v => ({ ok: 3 * v.s === 2 * v.h }),
    dib(v, K, c) {
      const u = 14, y = 146, justo = Math.abs(v.s - v.h * 2 / 3) < 0.06;
      return H.noche(176) + sol(36, 28, 11) + H.suelo(y, 176, 'barro') + vara(56, y, 3 * u, 2 * u, 'barro', 'corta') + H.l(56, y - 3 * u, 56 + 2 * u, y + 3, 'lio pun') + H.t(44, y - 14, '3', 'ho', 'end') + tinta(72, y + 25, '2')
        + H.f(v.h > 0.1 ? 1 : 0, vara(176, y, v.h * u, v.s * u, 'papel', 'larga') + H.t(164, y - v.h * u / 2, D1(v.h), 'ho', 'end') + H.l(176, y - v.h * u, 176 + v.h * u * 2 / 3, y + 3, 'lio pun') + H.t(200 + 14 * Math.max(v.s, v.h * 2 / 3), y - 6, R(v.s), justo ? 'hl' : 'hr'), 'dos')
        + H.f(v.pr, H.t(258, 30, '3 es a 2', 's hm') + H.t(258, 48, `como ${D1(v.h)} es a ${R(v.s)}`, 's hm'), 'lectura');
    },
    lee: (v, c) => `$${T(3, 2)} ${c.ok ? '=' : '\\neq'} ${T(D1(v.h), v.s)}$`,
    dice: (v, c) => (c.ok ? 'La sombra llega justo donde termina el rayo de sol.' : 3 * v.s < 2 * v.h ? 'El rayo cae más lejos: la sombra es más larga.' : 'La sombra se pasó del rayo de sol.'),
  };
  // Producto cruzado: dos losas de la misma área. a × d arriba, b × c abajo.
  M['nr-rz-losas'] = {
    alto: 172, v: { a: 4, d: 9, b: 6, x: 2, ta: '4 · 9', dos: 1, ej: 0 },
    mandos: { x: { et: 'El número que falta', min: 1, max: 12, paso: 1, cara: 'h', en: v => [96 + 17 * v.x, 90 + 6 * v.b], de: x => (x - 96) / 17 } },
    calc: v => ({ s: v.a * v.d - v.b * v.x }),
    dib(v, K, c) {
      const u = 17, celdas = (x0, y0, w, h, cls, k) => H.f(1, lista(R(h), j => lista(Math.ceil(w - 0.02), i => H.r(x0 + i * u + 0.8, y0 + j * 12 + 0.8, Math.min(1, w - i) * u - 1.6, 10.4, cls, 2)).join('')).join(''), k);
      return H.noche(172) + celdas(96, 18, v.d, v.a, 'oro', 'arriba') + H.t(84, 42, `${R(v.a)} · ${R(v.d)}`, 'ho', 'end') + H.t(84, 64, R(v.a * v.d), 'b ho', 'end')
        + H.f(v.dos, celdas(96, 90, v.x, v.b, c.s < -0.01 ? 'rojo' : 'azul', 'abajo') + H.t(84, 114, `${R(v.b)} · ${R(v.x)}`, 'ha', 'end') + H.t(84, 136, R(v.b * v.x), 'b ha', 'end'), 'losa2');
    },
    lee: (v, c) => `$${v.b} \\cdot ${v.x} = ${v.b * v.x}$`,
    dice: (v, c) => (c.s === 0 ? 'Las dos losas tienen los mismos cuadros.' : c.s > 0 ? `A la losa azul le faltan ${c.s} cuadros.` : `A la losa azul le sobran ${-c.s} cuadros.`),
  };
  // Caravana: días contra estadios, sobre una recta que sale de cero.
  const camello = (x, y, s = 1) => H.g(x, y, s, H.e(0, 1, 22, 3, 'sombra') + H.p('M-15 0 L-14 -18 M-9 0 L-9 -18 M8 0 L8 -18 M14 0 L13 -18', 'lin') + H.r(-16, -20, 4, 20, 'barro2', 1) + H.r(-9, -20, 4, 20, 'barro', 1) + H.r(6, -20, 4, 20, 'barro', 1) + H.r(12, -20, 4, 20, 'barro2', 1) + H.p('M-18 -20 Q-20 -32 -8 -32 Q-2 -46 6 -32 Q16 -32 17 -22 Q24 -22 24 -38 L32 -39 Q33 -34 27 -33 Q28 -16 16 -17 Z', 'barro') + H.r(-6, -34, 14, 9, 'rojo2', 2) + H.c(28, -37, 1, 'negro'), 0, 'camello');
  M['nr-rz-camino'] = {
    alto: 184, v: { d: 10, ra: 0, li: 1 },
    mandos: { d: { et: 'Días de viaje', min: 5, max: 50, paso: 5, cara: 'xy', en: v => [56 + 5 * v.d, 150 - 2.4 * v.d], de: x => (x - 56) / 5 } },
    calc: v => ({ e: 100 * v.d }),
    dib(v, K, c) {
      const x = 56 + 5 * v.d, y = 150 - 2.4 * v.d;
      return H.noche(184) + lista(5, i => H.l(56, 126 - 24 * i, 316, 126 - 24 * i, 'li pun') + H.t(50, 130 - 24 * i, mil(1000 * (i + 1)), 's hm', 'end')).join('') + H.l(56, 22, 56, 150, 'lib fino') + H.l(56, 150, 322, 150, 'lib fino') + lista(5, i => H.t(106 + 50 * i, 166, 10 * (i + 1), 's hm')).join('') + H.t(322, 181, 'días', 's hm', 'end') + H.t(64, 18, 'estadios', 's hm', 'start')
        + H.f(v.li, H.l(56, 150, 306, 30, 'lia'), 'recta') + H.l(x, y, x, 150, 'lio pun') + H.l(56, y, x, y, 'lio pun') + H.c(x, y, 5, 'oro') + camello(Math.min(300, x), 150, 0.62) + H.t(Math.min(230, Math.max(110, x - 40)), Math.max(16, y - 18), mil(c.e), 'b ho');
    },
    lee: (v, c) => `$${milT(c.e)} \\div ${R(v.d)} = 100$`,
    dice: (v, c) => `En ${R(v.d)} días, la caravana recorre ${mil(c.e)} estadios.`,
  };
  // Copiar 24 rollos: escribas por días, siempre el mismo rectángulo.
  M['nr-rz-rollos'] = {
    alto: 184, v: { e: 2, d: 12, li: 0 },
    mandos: { d: { et: 'Días', min: 1, max: 12, paso: 1, cara: 'v', en: v => [52 + 28 * v.e, 144 - 10.5 * v.d], de: (x, y) => (144 - y) / 10.5 } },
    calc: v => ({ t: v.e * v.d }),
    dib(v, K, c) {
      const e = Math.max(1, v.e), n = Math.abs(c.t - 24) < 1.4 ? 24 : R(c.t), curva = lista(23, i => { const q = 2 + i * 0.3; return `${D1(52 + 28 * q)} ${D1(144 - 10.5 * 24 / q)}`; });
      return H.noche(184) + H.l(52, 12, 52, 144, 'lib fino') + H.l(52, 144, 326, 144, 'lib fino') + lista(Math.ceil(e - 0.02), i => lista(Math.ceil(v.d - 0.02), j => H.r(53 + 28 * i, 144 - 10.5 * (j + 1) + 1, 26 * Math.min(1, e - i), 8.5, n > 24 ? 'rojo' : 'oro', 3) + H.r(53 + 28 * i, 144 - 10.5 * (j + 1) + 1, 3, 8.5, 'barro2', 2)).join('')).join('')
        + H.f(v.li, H.p(`M${curva.join(' L')}`, 'lil pun'), 'curva') + lista(8, i => H.f(i < e - 0.5 ? 1 : 0, nom(H.persona(66 + 28 * i, 180, 0.42, { tela: i % 3 + 1, piel: i % 2 ? 2 : 3, pelo: i % 3 ? 'corto' : 'barba', mano: [13, -34] }), `esc${i}`), `pers${i}`)).join('')
        + H.t(44, 42, R(v.d), 'b ho', 'end') + H.t(44, 58, 'días', 's hm', 'end') + H.t(44, 106, n, `b ${n === 24 ? 'hl' : 'hr'}`, 'end') + H.t(44, 122, 'rollos', 's hm', 'end');
    },
    lee: (v, c) => `$${R(v.e)} \\cdot ${R(v.d)} = ${c.t}$`,
    dice: (v, c) => (c.t === 24 ? 'Los 24 rollos quedan copiados, ni uno más.' : c.t < 24 ? `Copian ${c.t} rollos: faltan ${24 - c.t}.` : `Copiarían ${c.t} rollos, y solo hay 24.`),
  };
  // Taxi: 4 mil al subir y 2 mil por kilómetro. No pasa por el cero.
  M['nr-rz-taxi'] = {
    alto: 184, v: { k: 5 },
    mandos: { k: { et: 'Kilómetros', min: 1, max: 12, paso: 1, cara: 'xy', en: v => [50 + 22 * v.k, 129.2 - 8.4 * v.k], de: x => (x - 50) / 22 } },
    calc: v => ({ p: 4 + 2 * v.k }),
    dib(v, K, c) {
      const x = 50 + 22 * v.k, y = q => 146 - 4.2 * q;
      return H.noche(184) + H.l(50, 14, 50, 146, 'lib fino') + H.l(50, 146, 326, 146, 'lib fino') + H.l(50, y(4), 314, y(28), 'lia') + H.c(50, y(4), 4, 'azul') + H.t(56, y(4) + 14, '4 mil al subir', 's ha', 'start') + H.l(x, y(c.p), x, 146, 'lio pun') + H.r(x - 5, y(c.p), 10, 4.2 * c.p, 'oro', 2) + H.r(x - 5, y(4), 10, 16.8, 'fuego', 2)
        + H.t(Math.max(120, x - 30), y(c.p) - 8, `${R(c.p)} mil`, 'b ho', 'end') + H.carro(x, 182, 0.42).replace(/<path class="hi faro"[^>]*>/, '');
    },
    lee: (v, c) => `$4 + 2 \\cdot ${R(v.k)} = ${R(c.p)}$`,
    dice: (v, c) => `${R(v.k)} km cuestan ${R(c.p)} mil: cada kilómetro sale a ${D2(c.p / v.k)} mil.`,
  };
  // La Tierra: cuántas tajadas de 7.2 grados caben en la vuelta.
  M['nr-rz-tierra'] = {
    alto: 184, v: { n: 1 },
    mandos: { n: { et: 'Tajadas de 7.2 grados', min: 1, max: 50, paso: 1, cara: 'xy', en: v => punto(110, 92, 70, 7.2 * v.n), de: (x, y) => { const g = (Math.atan2(x - 110, 92 - y) * 180 / Math.PI + 360) % 360; return g < 3.6 ? 50 : g / 7.2; } } },
    calc: v => ({ g: 7.2 * v.n, e: 5000 * v.n }),
    dib: (v, K, c) => H.noche(184) + globo(110, 92, 58) + cuna(110, 92, 58, 0, c.g, 'faro') + cuna(110, 92, 58, 0, 7.2, 'oro') + lista(R(v.n) + 1, i => H.l(...punto(110, 92, 58, 7.2 * i), ...punto(110, 92, 64, 7.2 * i), 'lio fino')).join('') + H.t(262, 40, 'ángulo', 's hm') + H.t(262, 62, `${D1(c.g)}°`, 'b ho') + H.t(262, 100, 'camino', 's hm') + H.t(262, 122, mil(c.e), 'b hl') + H.t(262, 138, 'estadios', 's hm'),
    lee: (v, c) => `$${T('5\\,000', '7.2^\\circ')} = ${T(milT(c.e), `${D1(c.g)}^\\circ`)}$`,
    dice: (v, c) => (v.n === 50 ? 'Vuelta completa: 50 tajadas iguales.' : `${R(v.n) === 1 ? 'Va 1 tajada' : `Van ${R(v.n)} tajadas`}. La vuelta completa son 360 grados.`),
  };
  const engrane = (x, y, q, n, g, cls, k) => H.g(x, y, 1, lista(n, i => H.p(`M${D2(q * Math.cos((i - 0.26) * 2 * Math.PI / n))} ${D2(q * Math.sin((i - 0.26) * 2 * Math.PI / n))} L${D2((q + 6) * Math.cos((i - 0.14) * 2 * Math.PI / n))} ${D2((q + 6) * Math.sin((i - 0.14) * 2 * Math.PI / n))} L${D2((q + 6) * Math.cos((i + 0.14) * 2 * Math.PI / n))} ${D2((q + 6) * Math.sin((i + 0.14) * 2 * Math.PI / n))} L${D2(q * Math.cos((i + 0.26) * 2 * Math.PI / n))} ${D2(q * Math.sin((i + 0.26) * 2 * Math.PI / n))} Z`, cls)).join('') + H.c(0, 0, q + 0.6, cls) + H.c(0, 0, q * 0.62, 'velo') + H.c(0, 0, 4, 'negro') + H.c(q * 0.42, 0, 3.4, 'papel'), g, k);
  M['nr-rz-v2'] = hisVueltas([
    (K, v) => H.suelo(140, 180) + H.p('M30 46 Q32 28 54 32 Q66 16 86 28 Q110 24 108 46 Z', 'gris') + H.p('M66 48 L52 82 H66 L54 116 L86 72 H70 L82 48 Z', 'luna') + H.persona(270, 164, 0.95, { tela: 1, mano: [16, -56] }) + H.f(v.t, H.p('M130 84 Q142 100 130 116 M150 74 Q168 100 150 126 M172 64 Q194 100 172 136', 'lia'), 'onda') + H.t(200, 30, '3 segundos = 1 km', 'ho'),
    () => H.r(30, 78, 150, 34, 'vidrio', 5) + H.r(34, 82, 74, 26, 'azul', 3) + lista(8, i => H.c(44 + (i % 4) * 18, 89 + (i % 2) * 12, 3, 'papel')).join('') + H.r(108, 76, 9, 38, 'gris2', 2) + H.r(116, 90, 100, 10, 'gris', 3) + H.r(214, 74, 9, 42, 'gris', 3) + H.r(14, 90, 18, 10, 'gris', 2) + H.l(284, 95, 234, 95, 'lio') + H.p('M242 88 L234 95 L242 102', 'lio') + H.t(170, 146, 'mitad de espacio, doble de presión', 'ho'),
    (K, v) => engrane(116, 96, 46, 24, 90 * v.t, 'oro', 'grande') + engrane(196, 96, 23, 12, -180 * v.t + 15, 'azul', 'chica') + H.t(116, 168, '24 dientes · 1 vuelta', 's ho') + H.t(256, 58, '12 dientes', 's ha') + H.t(262, 76, '2 vueltas', 's ha'),
    () => H.r(20, 156, 300, 5, 'barro2', 2) + retrato(40, 86, 1.1, 1.1, 'foto1') + retrato(150, 30, 2.05, 2.05, 'foto2') + H.t(62, 74, '4 × 6', 'ho') + H.t(272, 100, '8 × 12', 'ho'),
  ]);

  xpNarra('alg-12e', {
    historia: simMira('nr-rz-erato', 'Esta es la historia de alguien que midió la Tierra con **una sombra**.', {}, [
      ['Hacia el 240 a. C., Eratóstenes está a cargo de la gran biblioteca de Alejandría, en Egipto.', {}],
      ['Cuentan que supo algo raro: en Siena, al sur, un día de junio el Sol ilumina el fondo de un pozo.', { li: 0, po: 1 }],
      ['Allá, a mediodía, nada da sombra. Pero en Alejandría, ese mismo día, una vara sí.', { va: 1 }],
      ['Entre las dos ciudades hay unos 5 000 estadios, la medida de los griegos.', { di: 1 }],
      ['¿Se puede saber cuánto mide la Tierra entera con ese pedacito?', { q: 1 }],
    ], 'Sí, si el pedacito y la vuelta entera guardan la **misma razón**.'),
    recuerda: xpLazo('alg-12', simHaz('nr-rz-sombras', 'A cierta hora, una vara de **3** codos da una sombra de **2**. Al lado hay una columna de **6** codos. Arrastra su sombra.',
      { v: { s: 1, h: 6 }, hasta: c => c.ok, sol: { s: 4 }, predice: { q: '¿Cuánto mide esa sombra?', ops: ['5 codos', '4 codos', '9 codos'], bien: 1, porque: 'La columna mide el doble y su sombra también. Sumar 3 daría 5: no.' } }, 'El Sol es el mismo: altura y sombra van siempre $3 : 2$.')),
    ideas: [
      ['Dos razones iguales', ['rz-sombras'],
        simMira('nr-rz-sombras', 'Cuando dos razones valen lo mismo, forman una **proporción**.', { s: 2, h: 3, pr: 0 }, [
          ['Dos varas iguales dan sombras iguales. Hasta aquí, nada nuevo.', {}, `$${T(3, 2)} = ${T(3, 2)}$`],
          ['Si una mide el doble, su sombra también.', { h: 6, s: 4 }, `$${T(3, 2)} = ${T(6, 4)}$`],
          ['Se lee: 3 es a 2 como 6 es a 4.', { pr: 1 }, `$${T(3, 2)} = ${T(6, 4)}$`],
          ['Con el triple pasa igual. Las dos razones valen 1.5.', { h: 9, s: 6 }, '$3 \\div 2 = 9 \\div 6 = 1.5$'],
          ['Si una sombra no cumple, algo se midió mal, o el Sol ya se movió.', { s: 4 }, `$${T(3, 2)} \\neq ${T(9, 4)}$`],
        ], '**Proporción**: dos razones iguales. Lo que multiplica a una, multiplica a la otra.'),
        simHaz('nr-rz-sombras', 'Ahora mide otra: una columna de **7.5** codos, a la misma hora. La vara sigue en 3 a 2. ¿Hasta dónde llega **la sombra**?',
          { v: { s: 1, h: 7.5 }, hasta: c => c.ok, sol: { s: 5 }, predice: { q: 'La sombra mide…', ops: ['5 codos', '6.5 codos', '15 codos'], bien: 0, porque: '7.5 es 3 por 2.5. Y 2 por 2.5 da 5. El 6.5 sale de sumar.' } }, 'El factor puede ser decimal: aquí todo se multiplica por **2.5**.')],
      ['Multiplicar en cruz', ['rz-cruzados', 'rz-balanza-prop'],
        simMira('nr-rz-losas', 'Hay un atajo para hallar el número que falta: los **productos cruzados**.', { a: 3, d: 4, b: 2, x: 6, dos: 0 }, [
          ['En 3 sobre 2 igual a 6 sobre 4, multiplica en cruz: 3 por 4 da 12.', {}, `$${T(3, 2)} = ${T(6, 4)} \\quad 3 \\cdot 4 = 12$`],
          ['Y 2 por 6 también da 12. En una proporción, siempre coinciden.', { dos: 1 }, '$2 \\cdot 6 = 12$'],
          ['Ahora falta uno: 4 es a 6 como x es a 9.', { a: 4, d: 9, b: 6, x: 3 }, `$${T(4, 6)} = ${T('x', 9)}$`],
          ['Un producto está completo: 4 por 9, 36. El otro también debe dar 36.', {}, '$6 \\cdot x = 36$'],
          ['Entonces x es 36 entre 6. Esa es la que cuadra.', { x: 6 }, '$x = 36 \\div 6 = 6$'],
        ], 'En una proporción, los **productos cruzados** son iguales.'),
        xpLazo('ari-fracciones-2', simHaz('nr-rz-losas', 'Resuelve $\\tfrac{5}{4} = \\tfrac{x}{8}$. La losa dorada es $5 \\cdot 8$. Estira la azul, que es $4 \\cdot x$, hasta que tengan **los mismos cuadros**.',
          { v: { a: 5, d: 8, b: 4, x: 2 }, hasta: c => c.s === 0, sol: { x: 10 }, predice: { q: '¿Cuánto vale x?', ops: ['9', '10', '40'], bien: 1, porque: '5 · 8 = 40, y 40 ÷ 4 = 10. El 9 sale de sumar 4 arriba y abajo.' } }, 'El que falta: multiplica los dos que se cruzan y **divide** entre el que queda.'))],
      ['Crecen juntas', ['rz-tabla-directa', 'rz-recta-origen'],
        simMira('nr-rz-camino', 'Cuentan que la distancia a Siena se sabía por las **caravanas**: 100 estadios cada día.', { d: 10 }, [
          ['En 10 días, 1 000 estadios.', {}, '$1\\,000 \\div 10 = 100$'],
          ['Con el doble de días, el doble de camino.', { d: 20 }, '$2\\,000 \\div 20 = 100$'],
          ['Con el triple, el triple. La división da siempre 100: es la constante.', { d: 30 }, '$3\\,000 \\div 30 = 100$'],
          ['Eso es proporción directa. Su dibujo es una recta que sale del cero.', { d: 5 }, '$y = 100 \\cdot x$'],
        ], '**Directa**: si una se duplica, la otra también. El **cociente** no cambia.'),
        simHaz('nr-rz-camino', 'La caravana avanza **100 estadios** por día. Llévala por la recta hasta Siena, a **5 000** estadios.',
          { v: { d: 15 }, hasta: c => c.e === 5000, sol: { d: 50 }, predice: { q: '¿Cuántos días tarda?', ops: ['500', '5', '50'], bien: 2, porque: 'Se divide entre la constante: 5 000 ÷ 100 = 50 días.' } }, 'Con la **constante** se va y se vuelve: días · 100, o estadios ÷ 100.')],
      ['Una sube y la otra baja', ['rz-tabla-inversa', 'rz-llaves-tanque'],
        simMira('nr-rz-rollos', 'En la biblioteca hay que copiar **24 rollos**. Cada escriba copia uno por día.', { e: 2, d: 12 }, [
          ['Dos escribas tardan 12 días.', {}, '$2 \\cdot 12 = 24$'],
          ['Con el doble de escribas, la mitad de los días.', { e: 4, d: 6 }, '$4 \\cdot 6 = 24$'],
          ['Con seis, solo 4 días. El rectángulo cambia de forma, no de tamaño.', { e: 6, d: 4 }, '$6 \\cdot 4 = 24$'],
          ['Eso es proporción inversa: lo que no cambia es el producto.', { li: 1 }, '$x \\cdot y = 24$'],
        ], '**Inversa**: si una se duplica, la otra se reduce a la mitad. El **producto** no cambia.'),
        xpLazo('ari-operar-3', simHaz('nr-rz-rollos', 'Llegan más y ahora son **8 escribas** para los mismos 24 rollos. Baja los **días** hasta que alcance justo.',
          { v: { e: 8, d: 12 }, hasta: c => c.t === 24, sol: { d: 3 }, predice: { q: 'Dos tardaban 12 días. ¿Y ocho?', ops: ['48 días', '3 días', '6 días'], bien: 1, porque: 'Son 4 veces más manos: 4 veces menos días. 8 · 3 = 24.' } }, 'Más manos, **menos** días. Pregúntate siempre hacia dónde va.'))],
    ],
    aparece: simMira('nr-rz-v2', 'Directas e inversas te rodean, aunque nadie las **nombre**.', { t: 0 }, [
      ['El trueno tarda unos 3 segundos por cada kilómetro. Cuentas 6: cayó a unos 2.', { t: 1 }, '$6 \\div 3 = 2\\,\\text{km}$'],
      ['Tapa una jeringa y empuja: con la mitad de espacio, el aire aprieta el doble. Inversa.', { s: 1 }],
      ['Dos engranajes: el de la mitad de dientes da el doble de vueltas.', { s: 2, t: 2 }, '$24 \\cdot 1 = 12 \\cdot 2$'],
      ['Ampliar una foto es directa: ancho y alto crecen juntos.', { s: 3 }, `$${T(4, 6)} = ${T(8, 12)}$`],
    ], 'Pregunta clave: si una se **duplica**, ¿qué hace la otra?'),
    error: simHaz('nr-rz-taxi', 'Error común: creer que todo lo que crece es proporcional. Un taxi cobra **4 mil** al subir y **2 mil** por km. Lleva el taxi hasta **10 km**.',
      { hasta: (c, v) => v.k === 10, sol: { k: 10 }, predice: { q: 'Si 5 km cuestan 14 mil, 10 km cuestan…', ops: ['28 mil', '24 mil', '19 mil'], bien: 1, porque: 'Los 4 mil de subir se pagan una sola vez: 4 + 2 · 10 = 24.' } }, 'La recta no sale del **cero**: doble de camino, pero no doble de precio.'),
    problema: simHaz('nr-rz-tierra', 'Eratóstenes midió la sombra: **7.2°**. A ese pedazo de la Tierra le tocan **5 000** estadios. Recorre la vuelta entera.',
      { hasta: (c, v) => v.n === 50, sol: { n: 50 }, predice: { q: '¿Cuánto mide toda la vuelta, 360°?', ops: ['36 000', '250 000', '1 800 000'], bien: 1, porque: '360 ÷ 7.2 = 50 pedazos, y 50 · 5 000 = 250 000 estadios.' } }, 'Directa: $\\tfrac{5\\,000}{7.2} = \\tfrac{C}{360}$. El ángulo y el camino crecen juntos.'),
    final: simMira('nr-rz-erato', 'Volvamos a la sombra. Con ella, **Eratóstenes** le dio la vuelta al mundo sin salir de Egipto.', { li: 0, gl: 1 }, [
      ['El ángulo entre las dos ciudades es 1 parte de 50 de la circunferencia.', { an: 1 }, `$${T('7.2', '360')} = ${T(1, 50)}$`],
      ['Entonces la vuelta entera son 50 caminos de Alejandría a Siena.', { vu: 1 }, '$50 \\cdot 5\\,000$'],
      ['Le dio 250 000 estadios.', { to: 1 }, '$250\\,000$'],
      ['No sabemos cuánto medía su estadio. Según cuál se use, salen entre 39 000 y 46 000 kilómetros.', {}],
      ['La medida actual es de unos 40 000. Con una vara, un pozo y una proporción.', { an: 0 }],
    ], 'Un pedazo bien medido y una **proporción** alcanzan para el planeta entero.'),
    cierre: 'Directa: el cociente no cambia. Inversa: el producto no cambia.',
  });

  // ======================================================================================= 3 · las raciones de Shackleton
  const caja = (x, y, s, k, t = '') => H.g(x, y, s, H.r(-16, -24, 32, 24, 'barro', 2) + H.r(-16, -24, 32, 5, 'barro2', 2) + H.r(-16, -5, 32, 5, 'barro2', 2) + H.r(-16, -24, 4, 24, 'barro2') + H.r(12, -24, 4, 24, 'barro2') + (t ? tinta(0, -9, t, 's') : ''), 0, k);
  const marino = (x, y, s, i, k = 'mar', mano) => nom(H.persona(x, y, s, { tela: i % 3 + 1, piel: i % 4 === 3 ? 2 : 1, pelo: i % 5 === 2 ? 'barba' : 'gorro', mano: mano || [13, -30] }), `${k}${i}`);
  const perro = (x, y, s, k) => H.g(x, y, s, H.e(0, 1, 17, 2.4, 'sombra') + H.r(-13, -10, 3.6, 10, 'gris', 1) + H.r(-7, -10, 3.6, 10, 'gris', 1) + H.r(5, -10, 3.6, 10, 'gris', 1) + H.r(10, -10, 3.6, 10, 'gris', 1) + H.p('M-15 -18 Q-24 -28 -18 -30 Q-14 -28 -12 -21 Z', 'papel') + H.e(0, -14, 15, 7, 'papel') + H.p('M9 -16 L13 -30 L17 -25 L21 -30 L22 -23 L29 -19 L27 -14 L16 -11 Z', 'papel') + H.c(21, -20.5, 1.2, 'negro') + H.c(28.4, -18, 1.4, 'negro') + H.r(6, -21, 4, 13, 'rojo', 2), 0, k);
  const iglu = (x, y, s, k, cls = 'verde') => H.g(x, y, s, H.p('M-26 0 L0 -40 L26 0 Z', cls) + H.p('M0 -40 L26 0 H10 Z', 'velo') + H.p('M-7 0 L0 -16 L7 0 Z', 'negro'), 0, k);
  const endurance = (x, y, s, rot) => H.g(x, y, s, H.r(-34, -92, 3, 78, 'tronco') + H.r(0, -100, 3, 86, 'tronco') + H.r(32, -88, 3, 74, 'tronco') + H.l(-46, -74, -20, -74, 'lig') + H.l(-46, -54, -20, -54, 'lig') + H.l(-12, -82, 15, -82, 'lig') + H.l(-12, -60, 15, -60, 'lig') + H.l(1, -100, 66, -18, 'li') + H.l(-32, -92, 1, -76, 'li') + H.l(-56, -18, -33, -90, 'li') + H.p('M-60 -20 H72 L52 8 H-50 Z', 'barro2') + H.p('M-60 -20 H72 L69 -14 H-58 Z', 'papel') + H.r(-22, -30, 28, 11, 'gris', 1), rot, 'endurance');
  const hielo = (y, alto) => H.p(`M0 ${y} L26 ${y - 6} L60 ${y + 2} L108 ${y - 5} L150 ${y + 1} L204 ${y - 6} L252 ${y + 2} L300 ${y - 4} L340 ${y} V${alto - 14} Q340 ${alto} 326 ${alto} H14 Q0 ${alto} 0 ${alto - 14} Z`, 'nieve');

  M['nr-rz-hielo'] = {
    ...quieta, alto: 184, v: { ba: 1, ge: 0, co: 0, q: 0, mar: 0, bo: 0, re: 0 },
    dib: v => H.noche(184, { luna: [306, 26] }) + H.f(1 - v.mar, H.f(v.ba, endurance(170, 116, 1, -4 - 10 * v.ge), 'barcoH') + hielo(112, 184) + H.f(v.ba, H.p('M96 122 L118 96 L136 122 Z M208 124 L228 90 L250 122 Z', 'vidrio') + H.p('M118 96 L136 122 H126 Z M228 90 L250 122 H238 Z', 'velo'), 'bloques')
        + H.f(v.ge, lista(28, i => marino(24 + (i % 14) * 22.4, 150 + 26 * Math.floor(i / 14), 0.34, i)).join(''), 'hombres'), 'banquisa')
      + H.f(v.co, H.r(18, 14, 150, 74, 'papel', 5) + H.r(18, 14, 5, 74, 'gris', 2) + tinta(96, 36, '28 hombres') + tinta(96, 56, 'raciones completas:', 's') + tinta(96, 78, '56 días', 'b'), 'lista')
      + H.f(v.q, H.t(250, 34, '¿para cuánto', 's ho') + H.t(250, 50, 'alcanza?', 's ho'), 'duda')
      + H.f(v.mar, H.p('M0 96 L30 60 L58 84 L92 40 L128 78 L150 104 V140 H0 Z', 'piedra2') + H.p('M92 40 L104 54 L92 60 L80 54 Z M30 60 L40 70 L28 74 L20 72 Z', 'nieve') + H.r(0, 116, 340, 54, 'agua2') + H.p('M0 116 Q40 110 80 116 T160 116 T240 116 T340 116 V126 H0 Z', 'agua') + H.p('M0 170 H340 Q340 184 326 184 H14 Q0 184 0 170 Z', 'agua2') + lista(22, i => marino(10 + (i % 11) * 12.6, 114 + 12 * Math.floor(i / 11), 0.24, i, 'isla')).join('') + H.t(76, 28, 'isla Elefante', 's hm')
        + H.f(v.bo, H.g(180 + 100 * v.bo, 140, 1, H.p('M-28 -10 H28 L20 4 H-20 Z', 'papel') + H.r(-1, -46, 2.4, 38, 'tronco') + H.p('M3 -44 L22 -14 H3 Z', 'barro') + lista(6, i => H.c(-20 + i * 7.4, -13, 3, i % 2 ? 'azul' : 'oro')).join(''), 0, 'caird') + H.t(262, 164, 'seis hombres', 's hm'), 'bote')
        + H.f(v.re, H.g(224, 140, 0.8, H.p('M-48 -16 H50 L40 6 H-40 Z', 'gris2') + H.r(-20, -34, 34, 18, 'papel', 2) + H.r(-6, -58, 11, 26, 'rojo', 1) + H.c(4, -70, 8, 'gris') + H.c(16, -80, 6, 'gris') + H.r(-46, -13, 94, 3, 'papel'), 0, 'yelcho') + H.t(296, 88, '30 de agosto', 's hm') + H.t(296, 104, 'de 1916', 's hm'), 'rescate'), 'marH'),
  };
  // 910 libras entre siete perros.
  M['nr-rz-perros'] = {
    alto: 176, v: { p: 60 },
    mandos: { p: { et: 'Libras por perro', min: 60, max: 160, paso: 10, cara: 'v', en: v => [316, 138 - 0.72 * v.p], de: (x, y) => (138 - y) / 0.72 } },
    calc: v => ({ s: 910 - 7 * v.p }),
    dib: v => H.noche(176) + hielo(146, 176) + lista(7, i => H.r(22 + 40 * i, 138 - 0.72 * v.p, 26, 0.72 * v.p - 14, 'barro', 4) + H.r(22 + 40 * i, 138 - 0.72 * v.p, 26, 5, 'barro2', 3) + perro(35 + 40 * i, 162, 0.78, `perro${i}`)).join('') + H.l(18, 138 - 0.72 * v.p, 300, 138 - 0.72 * v.p, 'lil pun') + H.t(20, 20, `${R(v.p)} libras cada uno`, 'ho', 'start'),
    lee: v => `$7 \\cdot ${R(v.p)} = ${7 * R(v.p)}$`,
    dice: (v, c) => (c.s === 0 ? 'La carga completa queda repartida.' : c.s > 0 ? `Llevan ${910 - c.s} libras. Quedan ${c.s} en el trineo.` : `Eso suma ${910 - c.s} libras, y solo hay 910.`),
  };
  // Cajas de galletas: 300 en cada una. f1, f2, f3: renglones de la tabla.
  M['nr-rz-cajas'] = {
    alto: 172, v: { k: 2, f1: 0, f2: 0, f3: 0, x: 0 },
    mandos: { k: { et: 'Cajas', min: 1, max: 9, paso: 1, cara: 'h', en: v => [16 + 34 * v.k, 40], de: x => (x - 16) / 34 } },
    calc: v => ({ g: 300 * v.k }),
    dib(v, K, c) {
      const tabla = H.f(v.f1, H.r(168, 14, 158, 82, 'papel', 5) + tinta(196, 34, 'cajas', 's') + tinta(276, 34, 'galletas', 's') + tinta(196, 52, '2') + tinta(276, 52, '600'), 'fila1') + H.f(v.f2, tinta(196, 70, '1') + tinta(276, 70, '300'), 'fila2') + H.f(v.f3, tinta(196, 88, '5') + tinta(276, 88, '1 500'), 'fila3') + H.f(v.x, H.r(168, 76, 158, 20, 'velo2', 4) + tinta(196, 88, '5') + tinta(276, 88, 'x'), 'filaX');
      return H.noche(172) + hielo(138, 172) + lista(9, i => H.f(i < v.k - 0.5 ? 1 : 0, caja(33 + 34 * i, 140, 0.98, `caja${i}`, '300'), `cj${i}`)).join('') + (v.f1 + v.x > 0.01 ? tabla : H.l(16 + 34 * v.k, 52, 16 + 34 * v.k, 140, 'lil pun')) + tinta(170, 163, `${mil(c.g)} galletas`);
    },
    lee: (v, c) => `$${R(v.k)} \\cdot 300 = ${milT(c.g)}$`,
    dice: (v, c) => (c.g === 2100 ? 'Justo: 2 100 galletas.' : c.g < 2100 ? `Van ${mil(c.g)} galletas. Faltan ${mil(2100 - c.g)}.` : `Van ${mil(c.g)}: son más de las que piden.`),
  };
  // Si los hombres se duplican, ¿qué hace lo otro? a: comida, b: días, c: temperatura.
  M['nr-rz-doble'] = {
    ...quieta, alto: 180, v: { d: 0, a: 1, b: 0, c: 0 },
    dib(v) {
      const tit = (t, cls) => H.t(250, 30, t, cls);
      return H.noche(180) + hielo(146, 180) + lista(8, i => H.f(i < 4 ? 1 : v.d, marino(26 + (i % 4) * 32, i < 4 ? 164 : 124, 0.8, i), `m${i}`)).join('') + H.t(76, 30, v.d > 0.5 ? '8 hombres' : '4 hombres', 'ho') + H.p('M156 92 H176 M168 84 L176 92 L168 100', 'lib')
        + H.f(v.a, tit('comida por día', 'hm') + lista(4, i => H.f(i < 2 ? 1 : v.d, caja(226 + (i % 2) * 48, i < 2 ? 150 : 124, 1.2, `co${i}`), `cc${i}`)).join('') + H.f(v.d, H.t(250, 62, 'el doble', 'b hl'), 'ra'), 'casoA')
        + H.f(v.b, tit('días que dura', 'hm') + lista(6, i => H.f(i < 3 ? 1 : 1 - v.d, H.r(202 + (i % 3) * 34, 84 + Math.floor(i / 3) * 30, 28, 24, 'papel', 3) + H.r(202 + (i % 3) * 34, 84 + Math.floor(i / 3) * 30, 28, 7, 'rojo', 3) + tinta(216 + (i % 3) * 34, 105 + Math.floor(i / 3) * 30, i + 1, 's'), `dia${i}`)).join('') + H.f(v.d, H.t(250, 66, 'la mitad', 'b hr'), 'rb'), 'casoB')
        + H.f(v.c, tit('temperatura', 'hm') + H.r(242, 74, 16, 62, 'papel', 8) + H.c(250, 138, 13, 'papel') + H.c(250, 138, 9, 'rojo') + H.r(247, 108, 6, 28, 'rojo', 2) + H.t(270, 112, '−20°', 'ho', 'start') + H.f(v.d, H.t(250, 62, 'igual', 'b ha'), 'rc'), 'casoC');
    },
  };
  // El James Caird, de la isla Elefante a Georgia del Sur: 800 millas a 40 por día.
  M['nr-rz-bote'] = {
    alto: 172, v: { d: 4, r: 40 },
    mandos: { d: { et: 'Días de viaje', min: 2, max: 24, paso: 1, cara: 'h', en: v => [40 + 11.5 * v.d, 92], de: x => (x - 40) / 11.5 } },
    calc: v => ({ m: v.r * v.d }),
    dib(v, K, c) {
      const x = 40 + 11.5 * v.d, X = 270;
      return H.noche(172, { luna: [170, 24] }) + H.p('M0 112 L14 78 L30 96 L44 112 Z', 'piedra2') + H.p(`M${X - 14} 112 L${X + 14} 58 L${X + 30} 82 L${X + 46} 62 L340 104 V112 Z`, 'piedra') + H.p(`M${X + 14} 58 L${X + 22} 70 L${X + 13} 74 L${X + 6} 72 Z M${X + 46} 62 L${X + 55} 73 L${X + 44} 77 L${X + 38} 73 Z`, 'nieve') + H.r(0, 112, 340, 46, 'agua2') + H.p('M0 112 Q20 104 40 112 T80 112 T120 112 T160 112 T200 112 T240 112 T280 112 T340 112 V122 H0 Z', 'agua') + H.p('M0 156 H340 V158 Q340 172 326 172 H14 Q0 172 0 158 Z', 'agua2')
        + H.g(x, 122, 0.9, H.p('M-28 -10 H28 L20 4 H-20 Z', 'papel') + H.r(-1, -44, 2.4, 36, 'tronco') + H.p('M-3 -42 L-22 -14 H-3 Z', 'barro') + lista(6, i => H.c(-20 + i * 7.4, -13, 3, i % 2 ? 'azul' : 'oro')).join(''), 0, 'caird') + cota(40, X, 138, '') + H.t(155, 156, '800 millas', 's hm') + H.t(20, 28, `día ${R(v.d)}`, 'b ho', 'start') + H.t(320, 28, `${R(c.m)} millas`, 'b hl', 'end');
    },
    lee: (v, c) => `$${R(v.d)} \\cdot ${v.r} = ${R(c.m)}$`,
    dice: (v, c) => (c.m === 800 ? 'Tierra a la vista: 800 millas.' : c.m < 800 ? `Llevan ${R(c.m)} millas. Faltan ${R(800 - c.m)}.` : `Serían ${R(c.m)} millas: se pasaron de la isla.`),
  };
  // Raciones: hombres × días, siempre la misma área. tot: raciones que hay.
  M['nr-rz-raciones'] = {
    alto: 180, v: { h: 28, d: 56, li: 0, tot: 1568 },
    mandos: { d: { et: 'Días', min: 14, max: 112, paso: 7, cara: 'v', en: v => [70 + 4.4 * v.h, 152 - 1.16 * v.d], de: (x, y) => (152 - y) / 1.16 } },
    calc: v => ({ t: v.h * v.d }),
    dib(v, K, c) {
      const w = 4.4 * v.h, a = 1.16 * v.d, igual = Math.abs(c.t - v.tot) < 24, X = q => 70 + 4.4 * q, Y = q => 152 - 1.16 * q;
      return H.noche(180) + H.l(70, 14, 70, 152, 'lib fino') + H.l(70, 152, 326, 152, 'lib fino') + H.r(70, 152 - a, w, a, igual ? 'oro' : c.t > v.tot ? 'rojo' : 'azul', 3) + lista(Math.floor(v.d / 14 + 0.01), i => H.l(70, 152 - 16.24 * (i + 1), 70 + w, 152 - 16.24 * (i + 1), 'lin')).join('') + lista(Math.floor(v.h / 4 + 0.01) - 1, i => H.l(X(4 * (i + 1)), 152 - a, X(4 * (i + 1)), 152, 'lin')).join('')
        + H.f(v.li, H.p(`M${lista(25, i => { const q = 14 + 1.75 * i; return `${D1(X(q))} ${D1(Y(v.tot / q))}`; }).join(' L')}`, 'lil pun'), 'curva') + H.t(64, 84, R(v.d), 'b ho', 'end') + H.t(64, 100, 'días', 's hm', 'end') + H.t(70 + w / 2, 170, `${R(v.h)} hombres`, 'ho') + H.t(326, 30, mil(igual ? v.tot : c.t), `b ${igual ? 'hl' : 'hr'}`, 'end') + H.t(326, 46, 'raciones', 's hm', 'end');
    },
    lee: (v, c) => `$${R(v.h)} \\cdot ${R(v.d)} = ${milT(c.t)}$`,
    dice: (v, c) => (c.t === v.tot ? `Se gastan justo las ${mil(v.tot)} raciones que hay.` : c.t < v.tot ? `Sobran ${mil(v.tot - c.t)} raciones: alcanza para más días.` : `Faltan ${mil(c.t - v.tot)} raciones: no alcanza para tantos días.`),
  };
  // Cocineros por horas: en cada casilla se derriten dos ollas de nieve.
  const olla = (x, y, s = 1) => H.p(`M${D1(x - 8 * s)} ${D1(y - 9 * s)} H${D1(x + 8 * s)} L${D1(x + 7 * s)} ${D1(y)} H${D1(x - 7 * s)} Z`, 'gris') + H.e(x, y - 9 * s, 8 * s, 2.6 * s, 'agua');
  M['nr-rz-ollas'] = {
    alto: 184, v: { c: 5, h: 1, uno: 0 },
    mandos: { h: { et: 'Horas', min: 1, max: 6, paso: 1, cara: 'v', en: v => [66 + 44 * v.c, 146 - 21 * v.h], de: (x, y) => (146 - y) / 21 } },
    calc: v => ({ o: 2 * v.c * v.h }),
    dib: (v, K, c) => H.noche(184) + lista(6, i => lista(Math.ceil(v.h - 0.05), j => (i < v.c - 0.5 ? H.g(67 + 44 * i, 125 - 21 * j, 1, H.r(0, 1, 42, 19, i + j === 0 && v.uno > 0.5 ? 'verde' : 'monte', 4) + olla(11, 16) + olla(31, 16), 0, `cel${i}${j}`) : '')).join('') + H.f(i < v.c - 0.5 ? 1 : 0, marino(88 + 44 * i, 182, 0.42, i, 'coc', [13, -44]), `cc${i}`)).join('') + H.t(56, 84, R(v.h), 'b ho', 'end') + H.t(56, 100, R(v.h) === 1 ? 'hora' : 'horas', 's hm', 'end') + H.t(56, 164, R(c.o), 'b hl', 'end') + H.t(56, 179, 'ollas', 's hm', 'end'),
    lee: (v, c) => `$${R(v.c)} \\cdot ${R(v.h)} \\cdot 2 = ${R(c.o)}$`,
    dice: (v, c) => (c.o === 30 ? 'Las 30 ollas están listas.' : c.o < 30 ? `Van ${c.o} ollas. Hacen falta 30.` : `Salen ${c.o} ollas: más de las 30 que piden.`),
  };
  // Montar carpas: cada una pide 8 horas de una persona. n hombres, m carpas, t horas.
  M['nr-rz-carpas'] = {
    alto: 180, v: { n: 8, m: 5, t: 1, f1: 0, f2: 0, txt: '' },
    mandos: { t: { et: 'Horas', min: 1, max: 12, paso: 1, cara: 'h', en: v => [36 + 23 * v.t, 154], de: x => (x - 36) / 23 } },
    calc: v => ({ k: v.n * v.t / 8 }),
    dib: (v, K, c) => H.noche(180) + hielo(108, 180) + lista(8, i => H.f(i < v.n - 0.5 ? 1 : 0, marino(20 + 17 * i, 116, 0.6, i, 'obr', [12, -40]), `o${i}`)).join('') + lista(5, i => H.f(i < v.m - 0.5 ? 1 : 0, H.p(`M${166 + 34 * i} 114 L${182 + 34 * i} 88 L${198 + 34 * i} 114 Z`, 'gris') + iglu(182 + 34 * i, 114, 0.62 * Math.max(0.02, c01(c.k - i)), `carpa${i}`, 'rojo'), `t${i}`)).join('')
      + H.r(36, 146, 276, 16, 'gris2', 8) + H.r(36, 146, 23 * v.t, 16, 'azul', 8) + lista(13, i => H.l(36 + 23 * i, 164, 36 + 23 * i, 168, 'lig fino')).join('') + tinta(20, 159, R(v.t), 'b') + tinta(326, 159, 'h', '') + H.t(20, 26, `${R(v.n)} hombres · ${R(v.m)} carpas`, 'ho', 'start') + H.t(322, 26, v.txt, 'hl', 'end'),
    lee: v => `$${R(v.t)}\\,\\text{h}$`,
    dice: (v, c) => (Math.abs(c.k - v.m) < 1e-6 ? `Las ${R(v.m)} carpas quedan en pie.` : c.k < v.m ? `Van ${D1(c.k)} carpas de ${R(v.m)}. Falta tiempo.` : 'Ya acabaron hace rato: sobra tiempo.'),
  };
  // Tres ollas, cada una con su estufa.
  M['nr-rz-hervir'] = {
    alto: 180, v: { t: 2 },
    mandos: { t: { et: 'Minutos', min: 2, max: 40, paso: 2, cara: 'h', en: v => [34 + 6.8 * v.t, 158], de: x => (x - 34) / 6.8 } },
    calc: v => ({ g: Math.min(100, 100 * v.t / 12) }),
    dib(v, K, c) {
      const f = c.g / 100;
      return H.noche(180) + lista(3, i => { const x = 66 + 104 * i; return H.r(x - 32, 118, 64, 10, 'gris2', 3) + H.p(`M${x - 14} 118 Q${x - 18} 104 ${x - 8} 98 Q${x - 6} 108 ${x} 94 Q${x + 6} 108 ${x + 8} 98 Q${x + 18} 104 ${x + 14} 118 Z`, 'fuego') + H.r(x - 28, 50, 56, 44, 'gris', 6) + H.r(x - 24, 56, 48, 34, f >= 1 ? 'agua' : 'agua2', 4) + H.r(x - 24, 90 - 34 * f, 48, 34 * f, 'azul', 4) + H.r(x - 38, 58, 10, 6, 'gris', 2) + H.r(x + 28, 58, 10, 6, 'gris', 2) + H.f(f >= 0.999 ? 1 : 0, H.p(`M${x - 12} 44 Q${x - 18} 34 ${x - 12} 26 M${x} 44 Q${x - 6} 34 ${x} 24 M${x + 12} 44 Q${x + 6} 34 ${x + 12} 26`, 'lib fino') + H.c(x - 8, 66, 3, 'papel') + H.c(x + 6, 74, 4, 'papel') + H.c(x + 12, 63, 2.4, 'papel'), `vapor${i}`); }).join('') + H.l(34, 158, 306, 158, 'li') + H.t(v.t < 20 ? 306 : 34, 149, `${R(v.t)} minutos`, 'ho', v.t < 20 ? 'end' : 'start');
    },
    lee: v => `$${R(v.t)}\\,\\text{min}$`,
    dice: (v, c) => (v.t < 12 ? 'Las tres se calientan a la vez. Todavía no hierven.' : v.t === 12 ? 'Las tres hierven al mismo tiempo.' : 'Ya hervían desde antes: se está perdiendo el agua.'),
  };
  // 2 520 libras, 28 hombres, una libra diaria cada uno.
  M['nr-rz-bodega'] = {
    alto: 180, v: { d: 10 },
    mandos: { d: { et: 'Días', min: 10, max: 100, paso: 5, cara: 'h', en: v => [30 + 2.8 * v.d, 156], de: x => (x - 30) / 2.8 } },
    calc: v => ({ q: 2520 - 28 * v.d }),
    dib: (v, K, c) => H.noche(180) + hielo(134, 180) + lista(18, i => H.f(c01(c.q / 140 - i), H.g(38 + (i % 9) * 33, 136 - 31 * Math.floor(i / 9), 1, H.p('M-13 0 Q-17 -18 -7 -23 L-9 -28 H9 L7 -23 Q17 -18 13 0 Z', 'barro') + H.p('M-7 -23 H7', 'lin') + H.p('M4 0 Q12 -12 5 -23 L7 -23 Q17 -18 13 0 Z', 'velo'), 0, `saco${i}`), `sc${i}`)).join('') + H.t(20, 30, `quedan ${mil(Math.max(0, c.q))} libras`, 'ho', 'start') + H.t(322, 30, `día ${R(v.d)}`, 'b hl', 'end') + H.l(58, 156, 310, 156, 'lig fino') + H.l(30, 156, 30 + 2.8 * v.d, 156, 'lia'),
    lee: v => `$28 \\cdot ${R(v.d)} = ${milT(28 * v.d)}$`,
    dice: (v, c) => (c.q === 0 ? 'Se acabó justo el último saco.' : c.q > 0 ? `Han comido ${mil(28 * v.d)} libras. Todavía hay.` : 'Para tantos días no alcanza: la comida ya se acabó.'),
  };
  M['nr-rz-v3'] = hisVueltas([
    () => H.g(110, 158, 1.1, H.r(-26, -78, 52, 78, 'barro2', 8) + H.r(-14, -96, 28, 18, 'papel', 3) + H.r(-26, -54, 52, 34, 'papel') + H.r(-20, -34, 40, 4, 'rojo'), 0, 'jarabe') + H.persona(230, 158, 0.8, { tela: 3 }) + H.r(196, 158, 68, 8, 'gris', 2) + H.t(230, 76, '18 kilos', 'ho') + H.t(110, 34, '10 mg por kilo', 'ho'),
    () => H.r(20, 150, 300, 6, 'barro2', 2) + lista(8, i => H.g(60 + (i % 4) * 46, 146 - Math.floor(i / 4) * 24, 1, H.e(0, -8, 20, 9, 'oro') + H.e(-4, -10, 9, 3, 'velo2') + H.c(6, -7, 2, 'barro2') + H.c(-9, -6, 1.6, 'barro2'), 0, `arepa${i}`)).join('') + H.r(256, 98, 48, 52, 'papel', 4) + tinta(280, 128, 'harina', 's') + H.t(130, 82, 'el doble de arepas', 'ho') + H.t(280, 84, 'doble', 's hl'),
    () => H.r(46, 60, 100, 50, 'verde', 5) + H.c(96, 85, 17, 'velo2') + tinta(96, 91, '10', 'b') + H.p('M160 85 H184 M175 77 L184 85 L175 93', 'lib') + H.r(200, 44, 100, 34, 'azul', 5) + H.r(200, 92, 100, 34, 'azul', 5) + tinta(250, 66, 'pesos') + tinta(250, 114, 'pesos') + H.t(170, 152, 'cambiar moneda: directa', 'ho'),
    () => H.r(30, 122, 280, 46, 'papel', 8) + H.r(38, 130, 264, 38, 'agua', 6) + lista(3, i => H.p(`M${70 + 70 * i} 60 V92 Q${70 + 70 * i} 108 ${90 + 70 * i} 108`, 'lia grueso') + H.p(`M${92 + 70 * i} 108 Q${108 + 70 * i} 108 ${112 + 70 * i} 132 M${92 + 70 * i} 110 Q${102 + 70 * i} 112 ${102 + 70 * i} 134`, 'lib fino')).join('') + H.t(170, 38, 'más mangueras, menos tiempo', 'ho'),
  ]);

  xpNarra('alg-12f', {
    historia: simMira('nr-rz-hielo', 'Esta es la historia de **28 hombres** atrapados en el hielo, y de su despensa.', {}, [
      ['Octubre de 1915. El hielo de la Antártida aprieta al barco Endurance hasta quebrarlo.', {}],
      ['28 hombres, con Ernest Shackleton al mando, bajan al hielo con botes, trineos y perros.', { ge: 1 }],
      ['Nadie sabe dónde están. Ningún rescate viene en camino.', { ba: 0 }],
      ['Shackleton hace la cuenta: hay raciones completas para 56 días.', { co: 1 }],
      ['¿Y si comen la mitad? ¿Y si son menos? ¿Para cuánto alcanza?', { q: 1 }],
    ], 'Tres datos y una incógnita: eso resuelve la **regla de tres**.'),
    recuerda: xpLazo('alg-12', simHaz('nr-rz-perros', 'En una marcha, un equipo de **7 perros** arrastró **910 libras**. Sube la carga, igual para todos, hasta completarla.',
      { hasta: c => c.s === 0, sol: { p: 130 }, predice: { q: '¿Cuánto le toca a cada perro?', ops: ['903 libras', '130 libras', '91 libras'], bien: 1, porque: 'Lo de uno se halla dividiendo: 910 ÷ 7 = 130.' } }, 'Cuánto toca **por cada uno**: la razón unitaria.')),
    ideas: [
      ['Pasar por uno', ['rz-unidad-camino', 'rz-gasolina'],
        simMira('nr-rz-cajas', 'Para el viaje en bote cargan **2 cajas** con **600 galletas**. ¿Cuántas traen 5 cajas iguales?', { k: 2 }, [
          ['Se anota lo que se sabe: 2 cajas, 600 galletas.', { f1: 1 }],
          ['Y lo que falta, con un nombre: 5 cajas, x galletas.', { x: 1 }],
          ['Primero, una sola caja. Son la mitad: 300.', { k: 1, f2: 1 }, '$600 \\div 2 = 300$'],
          ['Ahora sí, cinco cajas: cinco veces 300.', { k: 5, x: 0, f3: 1 }, '$5 \\cdot 300 = 1\\,500$'],
          ['Es lo mismo que una proporción con productos cruzados.', {}, `$${T(600, 2)} = ${T('x', 5)}$`],
        ], '**Regla de tres**: baja a uno dividiendo y sube multiplicando.'),
        simHaz('nr-rz-cajas', 'Ahora al revés: hacen falta **2 100 galletas**. Son las mismas cajas, 2 por cada 600. Agrega **cajas**.',
          { v: { k: 2 }, hasta: c => c.g === 2100, sol: { k: 7 }, predice: { q: '¿Cuántas cajas son?', ops: ['3', '5', '7'], bien: 2, porque: 'Una caja trae 300, y 2 100 ÷ 300 = 7.' } }, 'La misma regla: lo de **uno** sirve para ir y para volver.')],
      ['¿Directa o inversa?', ['rz-viaje-bus'],
        simMira('nr-rz-doble', 'Antes de hacer cuentas, una pregunta: si los hombres son el **doble**, ¿qué hace lo otro?', {}, [
          ['Cuatro hombres comen dos cajas al día.', {}],
          ['Ocho comen el doble. Suben juntas: directa.', { d: 1 }],
          ['Otra pregunta: con la misma despensa, cuatro hombres comen seis días.', { a: 0, b: 1, d: 0 }],
          ['Si son ocho, dura la mitad. Una sube y la otra baja: inversa.', { d: 1 }],
          ['Y la temperatura no cambia porque haya más gente. Ahí no hay regla de tres.', { b: 0, c: 1 }],
        ], 'Duplica una. Si la otra se duplica, **directa**; si se parte en dos, **inversa**; si no, ninguna.'),
        simHaz('nr-rz-bote', 'Un bote debe cruzar 800 millas. A **50** millas por día tarda **16 días**. Con mal tiempo avanza solo **40** al día. Llévalo a la isla.',
          { hasta: c => c.m === 800, sol: { d: 20 }, predice: { q: '¿Cuántos días tarda?', ops: ['12.8 días', '20 días', '26 días'], bien: 1, porque: 'Más lento, más días: 50 · 16 = 800, y 800 ÷ 40 = 20.' } }, 'Velocidad y tiempo son **inversas**: el camino, su producto, no cambia.')],
      ['El total que no cambia', ['rz-pintores', 'rz-raciones'],
        simMira('nr-rz-raciones', 'Raciones completas: **28 hombres**, **56 días**. ¿Qué es lo que está fijo?', {}, [
          ['Cada hombre gasta una ración por día. En total hay 1 568.', {}, '$28 \\cdot 56 = 1\\,568$'],
          ['Si fueran la mitad de hombres, durarían el doble de días.', { h: 14, d: 112 }, '$14 \\cdot 112 = 1\\,568$'],
          ['Si fueran el doble, la mitad.', { h: 56, d: 28 }, '$56 \\cdot 28 = 1\\,568$'],
          ['La despensa es la misma: el rectángulo solo cambia de forma.', { li: 1 }],
          ['En la inversa se multiplica primero, y después se divide.', { h: 28, d: 56 }, `$x = ${T('28 \\cdot 56', '\\text{hombres}')}$`],
        ], '**Inversa**: multiplica los que se conocen y divide entre el nuevo.'),
        xpLazo('alg-12e', simHaz('nr-rz-raciones', 'Supón que en el campamento fueran **32 hombres**, con las mismas 1 568 raciones. Baja **los días** hasta que alcance justo.',
          { v: { h: 32, d: 84 }, hasta: c => c.t === 1568, sol: { d: 49 }, predice: { q: '28 hombres comían 56 días. ¿Y 32?', ops: ['64 días', '52 días', '49 días'], bien: 2, porque: '1 568 ÷ 32 = 49. El 64 sale de tratarla como directa.' } }, 'Revisa el resultado: más hombres, **menos** días. 49 tiene sentido; 64 no.'))],
      ['Varias cosas a la vez', ['rz-costureras', 'rz-compuesta-factores'],
        simMira('nr-rz-ollas', 'Para beber hay que derretir nieve. **2 cocineros**, en **3 horas**, sacan **12 ollas**.', { c: 2, h: 3 }, [
          ['Dibuja cada hora de cada cocinero. Son 2 por 3: seis casillas.', {}, '$2 \\cdot 3 = 6$'],
          ['Las 12 ollas se reparten: 2 en cada casilla.', { uno: 1 }, '$12 \\div 6 = 2$'],
          ['Eso saca un cocinero en una hora. Es la unidad de todo a la vez.', { c: 1, h: 1 }, '$1 \\cdot 1 \\cdot 2 = 2$'],
          ['Con 4 cocineros y 5 horas hay 20 casillas: 40 ollas.', { c: 4, h: 5, uno: 0 }, '$4 \\cdot 5 \\cdot 2 = 40$'],
        ], 'Regla de tres **compuesta**: halla lo que hace uno en una hora, y luego multiplica.'),
        simHaz('nr-rz-ollas', 'Hoy hacen falta **30 ollas** y hay **5 cocineros**. Cada uno saca 2 por hora. Agrega **horas**.',
          { v: { c: 5, h: 1 }, hasta: c => c.o === 30, sol: { h: 3 }, predice: { q: '¿Cuántas horas?', ops: ['6 horas', '15 horas', '3 horas'], bien: 2, porque: 'Los cinco sacan 10 ollas por hora, y 30 ÷ 10 = 3.' } }, 'Primero lo que rinden **todos** en una hora. Después se divide.'),
        simMira('nr-rz-carpas', 'Otro camino: un **factor** por cada dato. 4 hombres montan 3 carpas en 6 horas.', { n: 4, m: 3, t: 6 }, [
          ['¿Cuánto tardan 8 hombres con 5 carpas? Se cambia un dato a la vez.', {}],
          ['Hombres: de 4 a 8. Más hombres, menos horas: es inversa, y el factor va volteado.', { n: 8, t: 3, txt: '6 · 4/8 = 3' }, `$6 \\cdot ${T(4, 8)} = 3$`],
          ['Carpas: de 3 a 5. Más carpas, más horas: directa.', { m: 5, t: 5, txt: '3 · 5/3 = 5' }, `$3 \\cdot ${T(5, 3)} = 5$`],
          ['En una sola línea, los dos factores juntos.', {}, `$6 \\cdot ${T(4, 8)} \\cdot ${T(5, 3)} = 5$`],
        ], 'Directa: **nuevo sobre viejo**. Inversa: **viejo sobre nuevo**.'),
        xpLazo('ari-fracciones-4', simHaz('nr-rz-carpas', 'Ahora son **6 hombres** y **3 carpas**. Recuerda: 4 hombres montaban 3 en 6 horas. Corre **el tiempo** hasta que queden en pie.',
          { v: { n: 6, m: 3, t: 1 }, hasta: (c, v) => v.t === 4, sol: { t: 4 }, predice: { q: '¿Qué cuenta da las horas?', ops: ['6 · 6/4 = 9', '6 · 4/6 = 4', '6 − 2 = 4'], bien: 1, porque: 'Más hombres, menos horas: el factor va volteado, 4/6. Restar es casualidad.' } }, 'Las carpas no cambiaron: su factor es 1. Solo cuentan los **hombres**.'))],
    ],
    aparece: simMira('nr-rz-v3', 'La regla de tres se usa todos los días, muchas veces sin **papel**.', {}, [
      ['Un jarabe se da según el peso: a 10 miligramos por kilo, un niño de 18 kilos toma 180.', {}, '$18 \\cdot 10 = 180$'],
      ['¿El doble de arepas? El doble de harina, de agua y de sal.', { s: 1 }],
      ['Cambiar dinero de un país a otro es una directa.', { s: 2 }],
      ['Y llenar una piscina con más mangueras, una inversa.', { s: 3 }],
    ], 'Primero decide si es **directa** o **inversa**. La cuenta viene después.'),
    error: simHaz('nr-rz-hervir', 'Error común: usar la regla de tres donde no va. Una olla hierve en **12 minutos**. Hay **tres**, cada una en su estufa. Deja correr el tiempo.',
      { hasta: (c, v) => v.t === 12, sol: { t: 12 }, predice: { q: '¿En cuánto hierven las tres?', ops: ['36 minutos', '4 minutos', '12 minutos'], bien: 2, porque: 'Cada una tiene su fuego y se calientan a la vez. Tres ollas, los mismos 12.' } }, 'Si una cantidad **no afecta** a la otra, no hay regla de tres.'),
    problema: simHaz('nr-rz-bodega', 'De los restos del barco sacaron más comida. Supón **2 520 libras**, y una libra diaria para cada uno de los **28**. ¿Cuántos días comen?',
      { hasta: c => c.q === 0, sol: { d: 90 }, predice: { q: 'Tu cálculo:', ops: ['252 días', '70 días', '90 días'], bien: 2, porque: 'Entre todos gastan 28 libras al día, y 2 520 ÷ 28 = 90.' } }, 'Shackleton también lo calculó: a una libra por día, unos **tres meses**.'),
    final: simMira('nr-rz-hielo', 'Volvamos al hielo. Las cuentas de **Shackleton** decían 56 días. Estuvieron allí mucho más.', { ge: 1 }, [
      ['Guardaron las raciones y comieron foca y pingüino. Menos gasto por día, más días.', { ba: 0 }],
      ['En abril de 1916 el hielo se abrió. En tres botes llegaron a la isla Elefante.', { mar: 1 }],
      ['Seis siguieron en un bote, con comida para un mes, a buscar ayuda.', { bo: 1 }],
      ['Cruzaron unas 800 millas en 16 días y, tras varios intentos, volvieron con un barco.', { bo: 0, re: 1 }, '$800 \\div 16 = 50$'],
      ['Los 22 que esperaban seguían vivos. Se salvaron los 28.', {}, '$22 + 6 = 28$'],
    ], 'Saber para cuánto alcanza ayuda a **decidir a tiempo**.'),
    cierre: 'Decide primero: directa o inversa. Después baja a uno, o multiplica por los factores.',
  });

  // ======================================================================================= 4 · los porcentajes de Florence Nightingale
  const cama = (x, y, s, k, oc = 1, tela = 'azul') => H.g(x, y, s, H.r(-22, -26, 3, 26, 'gris2', 1) + H.r(20, -16, 3, 16, 'gris2', 1) + H.r(-20, -14, 41, 7, 'papel', 2) + H.r(-18, -19, 11, 6, 'nieve', 3) + (oc ? H.c(-12, -21, 4.6, 'piel1') + H.p('M-16.4 -22 A4.6 4.6 0 0 1 -7.6 -22 Q-12 -24.4 -16.4 -22 Z', 'pelo') : '') + H.p(`M-6 -14 Q-4 ${oc ? -21 : -15} 6 ${oc ? -20 : -15} L20 ${oc ? -17 : -15} V-7 H-6 Z`, tela), 0, k);
  const farol = (x, y, s = 1) => H.c(x, y, 24 * s, 'faro') + H.r(x - 4 * s, y - 8 * s, 8 * s, 14 * s, 'oro', 2) + H.r(x - 5.5 * s, y + 5 * s, 11 * s, 3 * s, 'gris2', 1) + H.r(x - 5.5 * s, y - 10 * s, 11 * s, 3 * s, 'gris2', 1) + H.l(x, y - 10 * s, x, y - 15 * s, 'lig');
  // Diagrama de abril de 1854 a marzo de 1855: el área de cada porción es proporcional a la tasa de ese mes.
  const ROSA = [1.4, 6.2, 4.7, 150, 328.5, 312.2, 197, 340.6, 631.5, 1022.8, 822.8, 480.3], HERIDAS = [0, 0, 0, 0, 0.4, 32.1, 51.7, 115.8, 41.7, 30.7, 16.3, 12.8];
  const petalo = (x, y, i, t, cls, q) => { const rr = q * Math.sqrt(t / 1022.8); return rr < 1 ? '' : cuna(x, y, D2(rr), 30 * i + 75, 30 * i + 105, cls); };

  M['nr-rz-escutari'] = {
    ...quieta, alto: 184, v: { x: 60, ca: 0, nu: 0, q: 0, ro: 0, he: 0, fe: 0, ju: 0, me: 0 },
    dib: v => H.noche(184)
      + H.f(1 - v.ro, lista(3, i => H.p(`M${46 + 100 * i} 78 V38 Q${46 + 100 * i} 20 ${64 + 100 * i} 20 Q${82 + 100 * i} 20 ${82 + 100 * i} 38 V78 Z`, 'cielo') + H.l(64 + 100 * i, 20, 64 + 100 * i, 78, 'li') + H.l(46 + 100 * i, 50, 82 + 100 * i, 50, 'li')).join('') + H.r(0, 132, 340, 40, 'barro2') + H.r(0, 164, 340, 20, 'barro2', 12) + lista(5, i => cama(38 + 66 * i, 140, 1.1, `camaA${i}`, 1, i % 2 ? 'gris' : 'azul')).join('') + lista(5, i => cama(60 + 62 * i, 178, 1.1, `camaB${i}`, 1, i % 2 ? 'azul' : 'gris')).join('')
        + H.persona(v.x, 152, 1.35, { pelo: 'largo', tela: 2, mano: [22, -36] }) + farol(v.x + 31, 106, 0.9), 'sala')
      + H.f(v.ca, H.r(196, 12, 132, 100, 'papel', 5) + H.r(196, 12, 6, 100, 'rojo2', 2) + tinta(265, 31, 'enero de 1855', 's') + H.f(v.nu, tinta(210, 53, 'enfermedad', 's', 'start') + tinta(320, 53, '2 761', '', 'end') + tinta(210, 74, 'heridas', 's', 'start') + tinta(320, 74, '83', '', 'end') + tinta(210, 95, 'otras', 's', 'start') + tinta(320, 95, '324', '', 'end'), 'cifras'), 'cuaderno')
      + H.f(v.q, H.r(6, 12, 108, 36, 'negro', 8) + H.t(60, 35, '¿y de un vistazo?', 's ho'), 'duda')
      + H.f(v.ro, H.r(8, 8, 196, 168, 'papel', 6) + lista(12, i => petalo(106, 114, i, ROSA[i], 'azul', 88)).join('') + H.f(v.he, lista(12, i => petalo(106, 114, i, HERIDAS[i], 'rojo', 88)).join(''), 'heridas') + H.c(106, 114, 2, 'negro') + H.persona(272, 178, 1, { pelo: 'largo', tela: 2, mano: [-24, -34] })
        + H.f(v.he, H.r(214, 22, 11, 11, 'azul', 2) + H.t(231, 32, 'enfermedad', 's hm', 'start') + H.r(214, 42, 11, 11, 'rojo', 2) + H.t(231, 52, 'heridas', 's hm', 'start'), 'leyenda') + H.f(v.fe, H.t(272, 74, 'febrero', 's hm') + H.t(272, 94, '43 %', 'b hr'), 'feb') + H.f(v.ju, H.t(272, 74, 'junio', 's hm') + H.t(272, 94, '2 %', 'b hl'), 'jun'), 'rosa'),
  };
  // Tablero de cien cuadros. n: pintados; a de b: camas ocupadas.
  M['nr-rz-cien'] = {
    alto: 180, v: { n: 5, a: 0, b: 0 },
    mandos: { n: { et: 'Cuadros pintados', min: 5, max: 100, paso: 5, cara: 'h', en: v => [20 + 1.5 * v.n, 162], de: x => (x - 20) / 1.5 } },
    calc: v => ({ n: v.n }),
    dib: v => H.noche(180) + H.r(20, 8, 150, 140, 'monte', 3) + lista(10, i => { const k = 14 * Math.max(0, Math.min(10, v.n - 10 * i)); return H.r(20 + 15 * i, D1(148 - k), 15, D1(k), 'oro'); }).join('') + H.p(lista(9, i => `M${35 + 15 * i} 8 V148 M20 ${22 + 14 * i} H170`).join(' '), 'lin fino') + H.l(20, 162, 170, 162, 'lig fino')
      + H.t(258, 34, `${R(v.n)} %`, 'b ho') + H.t(258, 52, `${R(v.n)} de cada 100`, 's hm') + (v.b > 0.5 ? lista(R(v.b), i => cama(v.b > 6 ? 200 + 24 * (i % 5) : 208 + 50 * (i % 3), (v.b > 6 ? 92 : 104) + (v.b > 6 ? 24 : 44) * Math.floor(i / (v.b > 6 ? 5 : 3)), v.b > 6 ? 0.46 : 0.9, `cc${i}`, i < v.a ? 1 : 0, i < v.a ? 'oro' : 'gris2')).join('') : H.t(258, 104, D2(R(v.n) / 100), 'b ha') + H.t(258, 122, 'en decimal', 's hm')),
    lee: v => `$${T(R(v.n), 100)} = ${R(v.n)}\\%$`,
    dice: v => `${R(v.n)} de cada 100. ${v.b ? `En la sala, ${v.a} de cada ${v.b}.` : ''}`,
  };
  // Una venda: arriba el porcentaje, abajo los centímetros.
  M['nr-rz-venda'] = {
    alto: 160, v: { p: 10, t: 250 },
    mandos: { p: { et: 'Porcentaje de la venda', min: 5, max: 100, paso: 5, cara: 'h', en: v => [30 + 2.8 * v.p, 80], de: x => (x - 30) / 2.8 } },
    calc: v => ({ q: v.p * v.t / 100 }),
    dib(v, K, c) {
      const x = 30 + 2.8 * v.p;
      return H.noche(160) + H.r(30, 62, 280, 36, 'velo') + H.r(30, 62, x - 30, 36, 'nieve') + H.p(lista(10, i => `M${58 + 28 * i} 62 V98`).join(' '), 'lig fino') + H.p(lista(11, i => `M${30 + 28 * i} 56 V62 M${30 + 28 * i} 98 V104`).join(' '), 'lib fino') + H.l(30, 56, 310, 56, 'lib fino') + H.l(30, 104, 310, 104, 'lib fino') + H.p(`M${D1(x)} 62 V98`, 'lio')
        + H.t(30, 48, '0 %', 's hm') + H.t(306, 48, '100 %', 's hm') + H.t(30, 120, '0', 's hm') + H.t(306, 120, `${v.t} cm`, 's hm') + H.t(Math.min(250, Math.max(76, x)), 32, `${R(v.p)} %`, 'b ho') + H.t(Math.min(240, Math.max(82, x)), 140, `${D1(c.q)} cm`, 'b ha');
    },
    lee: (v, c) => `$${D2(v.p / 100)} \\cdot ${v.t} = ${D1(c.q)}$`,
    dice: (v, c) => `El ${R(v.p)} % de ${v.t} es ${D1(c.q)}.`,
  };
  // Un pan largo partido en trozos iguales: medios, cuartos, quintos, décimos.
  M['nr-rz-pan'] = {
    alto: 160, v: { n: 1, d: '4', t: 320 },
    mandos: { n: { et: 'Trozos', min: 1, max: 4, paso: 1, cara: 'h', en: v => [30 + 280 * v.n / +v.d, 84], de: (x, y) => (x - 30) / 70 } },
    calc: v => ({ q: v.t * v.n / +v.d, p: 100 * v.n / +v.d }),
    dib(v, K, c) {
      const x = 30 + 280 * v.n / +v.d;
      return H.noche(160) + H.r(16, 112, 308, 8, 'barro2', 3) + H.r(30, 60, 280, 52, 'barro', 24) + H.p(`M54 60 H${D1(Math.max(54, Math.min(286, x)))} V112 H54 Q30 112 30 86 Q30 60 54 60 Z`, 'oro') + (c.p > 99.5 ? H.r(262, 60, 48, 52, 'oro', 24) : '') + H.p('M48 70 Q170 62 292 70', 'li') + H.p(lista(+v.d - 1, i => `M${D1(30 + 280 * (i + 1) / +v.d)} 61 V111`).join(' '), v.d === '100' ? 'lin fino' : 'lin') + H.l(x, 54, x, 118, 'lio')
        + H.t(Math.max(70, Math.min(262, 30 + (x - 30) / 2)), 44, `${R(c.p)} %`, 'b ho') + H.t(Math.max(70, Math.min(262, 30 + (x - 30) / 2)), 144, D1(c.q), 'b hl') + H.t(326, 26, `todo: ${v.t}`, 's hm', 'end');
    },
    lee: (v, c) => `$${v.t} \\div ${v.d} ${R(v.n) > 1 ? `\\cdot ${R(v.n)}` : ''} = ${D1(c.q)}$`,
    dice: (v, c) => `${R(v.n)} de ${v.d} partes: el ${R(c.p)} %, o sea ${D1(c.q)}.`,
  };
  // Camas en diez columnas: cada columna es el 10 %.
  M['nr-rz-camas'] = {
    alto: 184, v: { p: 10, t: 60, e: 1, oc: 0 },
    mandos: { p: { et: 'Porcentaje de camas', min: 5, max: 100, paso: 5, cara: 'h', en: v => [20 + 3 * v.p, 164], de: x => (x - 20) / 3 } },
    calc: v => ({ o: v.p * v.t / 100 }),
    dib(v, K, c) {
      const fil = R(v.t / 10);
      return H.noche(184) + H.t(20, 26, `${R(c.o)} de ${v.oc > 0.5 ? '?' : v.t} camas`, 'ho', 'start') + H.f(v.e, H.t(320, 26, `${R(v.p)} %`, 'b hl', 'end'), 'porc') + lista(10, i => lista(fil, j => cama(35 + 30 * i, 50 + (150 - 38) / fil * (j + 0.55) - 4, 0.56, `k${i}_${j}`, i * fil + j < c.o - 0.02 ? 1 : 0, i * fil + j < c.o - 0.02 ? 'oro' : 'gris2')).join('')).join('') + H.l(20, 164, 320, 164, 'lig fino');
    },
    lee: (v, c) => `$${T(R(c.o), v.t)} = ${D2(v.p / 100)}$`,
    dice: (v, c) => `${R(c.o)} camas ocupadas de ${v.t}: el ${R(v.p)} %.`,
  };
  // Hallar el total: cada bloque es el 10 %.
  M['nr-rz-total'] = {
    alto: 160, v: { k: 3, u: 9, f: 3 },
    mandos: { k: { et: 'Bloques de 10 %', min: 3, max: 11, paso: 1, cara: 'h', en: v => [24 + 26 * v.k, 124], de: x => (x - 24) / 26 } },
    calc: v => ({ n: v.k * v.u, p: 10 * v.k }),
    dib: (v, K, c) => H.noche(160) + lista(11, i => H.f(i < v.k - 0.5 ? 1 : 0, H.r(24 + 26 * i + 1, 66, 24, 44, i < v.f ? 'oro' : i < 10 ? 'azul' : 'rojo', 4) + tinta(24 + 26 * i + 13, 93, v.u, ''), `bl${i}`)).join('') + H.l(284, 54, 284, 122, 'lil pun') + H.t(284, 48, '100 %', 's hl') + H.t(24 + 13 * v.f, 58, `${10 * v.f} %`, 's ho') + H.l(24 + 26 * v.k, 62, 24 + 26 * v.k, 122, 'lio pun') + H.t(300, 26, `${R(c.n)} camas`, 'b ho', 'end') + H.t(24, 26, `llega al ${R(c.p)} %`, 'ha', 'start'),
    lee: (v, c) => `$${R(v.k)} \\cdot ${v.u} = ${R(c.n)}$`,
    dice: (v, c) => (c.p === 100 ? 'Diez bloques: el hospital completo.' : c.p < 100 ? `Va el ${R(c.p)} %. Falta para el 100 %.` : 'Más del 100 %: te pasaste del total.'),
  };
  // Una planta contra su altura de antes. p: porcentaje de la altura vieja.
  M['nr-rz-planta'] = {
    alto: 184, v: { p: 100, b: 40, ce: 0 },
    mandos: { p: { et: 'Porcentaje de la altura', min: 50, max: 300, paso: 25, cara: 'v', en: v => [228, 160 - 0.46 * v.p], de: (x, y) => (160 - y) / 0.46 } },
    calc: v => ({ q: v.b * v.p / 100 }),
    dib(v, K, c) {
      const mata = (x, a, k) => H.f(1, H.p(`M${x} 160 Q${x - 4} ${D1(160 - a / 2)} ${x} ${D1(160 - a)}`, 'liv grueso') + lista(Math.max(1, Math.floor(a / 15)), i => { const y = D1(160 - 14 - 15 * i), d = i % 2 ? 1 : -1; return H.p(`M${x} ${y} Q${x + 8 * d} ${D1(y - 12)} ${x + 22 * d} ${D1(y - 8)} Q${x + 12 * d} ${D1(y + 2)} ${x} ${y} Z`, i % 2 ? 'hoja' : 'hoja2'); }).join('') + H.e(x, D1(160 - a), 5, 7, 'verde'), k);
      return H.noche(184) + H.f(1 - v.ce, H.suelo(160, 184, 'barro2') + H.l(60, 160 - 46, 300, 160 - 46, 'lil pun') + H.t(56, 118, '100 %', 's hl', 'end') + mata(110, 46, 'antes') + mata(200, 0.46 * v.p, 'hoy') + tinta(110, 178, `antes: ${v.b} cm`, 's') + tinta(222, 178, `hoy: ${R(c.q)} cm`, 's') + H.t(322, 28, `${R(v.p)} %`, 'b ho', 'end'), 'matas')
        + H.f(v.ce, lista(10, i => H.g(20 + 15 * i, 20, 1, lista(10, j => H.r(0.7, 14 * j + 0.7, 13.6, 12.6, 'monte', 2)).join(''), 0, `mc${i}`)).join('') + H.r(20.7, 146.7, 6.8, 12.6, 'oro', 1) + H.t(252, 80, '0.5 %', 'b ho') + H.t(252, 100, 'medio cuadro', 's hm') + H.t(252, 116, 'de cien', 's hm'), 'medio');
    },
    lee: (v, c) => `$${D2(v.p / 100)} \\cdot ${v.b} = ${R(c.q)}$`,
    dice: (v, c) => (v.p > 100 ? `Mide el ${R(v.p)} % de antes: ya pasó de la raya verde.` : v.p === 100 ? 'El 100 %: mide lo mismo que antes.' : 'Menos del 100 %: más baja que antes.'),
  };
  // Dos salas: la cuenta engaña, el porcentaje compara.
  M['nr-rz-dossalas'] = {
    alto: 184, v: { p: 5 },
    mandos: { p: { et: 'Porcentaje de la sala B', min: 5, max: 40, paso: 5, cara: 'v', en: v => [268, 142 - 2.7 * v.p], de: (x, y) => (142 - y) / 2.7 } },
    calc: v => ({ n: 60 * v.p / 100 }),
    dib: (v, K, c) => H.noche(184) + H.l(30, 142, 316, 142, 'lib fino') + lista(4, i => H.l(30, 142 - 27 * (i + 1), 316, 142 - 27 * (i + 1), 'li pun') + H.t(26, 146 - 27 * (i + 1), `${10 * (i + 1)}`, 's hm', 'end')).join('') + H.r(76, 115, 44, 27, 'azul', 4) + H.t(98, 108, '10 %', 'b ha') + H.r(222, 142 - 2.7 * v.p, 44, 2.7 * v.p, c.n > 12.01 ? 'rojo' : 'oro', 4) + H.t(214, 138 - 2.7 * v.p + 14, `${R(v.p)} %`, 'b ho', 'end') + H.t(98, 160, 'sala A', '') + H.t(98, 176, '30 de 300', 's hm') + H.t(244, 160, 'sala B', '') + H.t(244, 176, '12 de 60', 's hm'),
    lee: (v, c) => `$${D2(v.p / 100)} \\cdot 60 = ${R(c.n)}$`,
    dice: (v, c) => (c.n === 12 ? 'Justo 12 enfermos de 60.' : c.n < 12 ? `Con ${R(v.p)} % serían ${R(c.n)} enfermos, y hay 12.` : `Con ${R(v.p)} % serían ${R(c.n)} enfermos: demasiados.`),
  };
  // Enero de 1855: 2 761 de 3 168.
  M['nr-rz-torta'] = {
    alto: 184, v: { p: 40 },
    mandos: { p: { et: 'Porcentaje', min: 5, max: 100, paso: 1, cara: 'xy', en: v => punto(110, 92, 64, 3.6 * v.p), de: (x, y) => { const g = (Math.atan2(x - 110, 92 - y) * 180 / Math.PI + 360) % 360; return g < 1.8 ? 100 : g / 3.6; } } },
    calc: v => ({ n: 31.68 * v.p }),
    dib: (v, K, c) => H.noche(184) + H.c(110, 92, 64, 'gris2') + cuna(110, 92, 64, 0, 3.6 * v.p, Math.abs(v.p - 87) < 1.2 ? 'azul' : 'agua') + lista(20, i => H.l(...punto(110, 92, 66, 18 * i), ...punto(110, 92, i % 5 ? 70 : 74, 18 * i), 'li')).join('') + H.t(262, 44, 'por enfermedad', 's hm') + H.t(262, 70, `${R(v.p)} %`, 'b ha') + H.t(262, 108, mil(R(c.n)), 'b ho') + H.t(262, 126, 'de 3 168', 's hm'),
    lee: v => `$${D2(v.p / 100)} \\cdot 3\\,168 \\approx ${milT(R(31.68 * v.p))}$`,
    dice: (v, c) => (Math.abs(v.p - 87) <= 1 ? 'Casi las 2 761 muertes por enfermedad.' : c.n < 2761 ? `Eso serían ${mil(R(c.n))} muertes. Fueron 2 761.` : `Eso serían ${mil(R(c.n))}: más de las 2 761.`),
  };
  M['nr-rz-v4'] = hisVueltas([
    () => H.r(0, 60, 340, 108, 'agua2') + H.r(0, 150, 340, 30, 'agua2', 14) + H.p('M150 60 L166 34 L182 44 L196 26 L214 60 Z', 'nieve') + H.p('M118 60 H250 L240 112 L206 162 L160 158 L128 104 Z', 'vidrio') + H.p('M190 60 H250 L240 112 L206 162 Z', 'velo') + H.l(0, 60, 340, 60, 'li') + H.t(70, 44, 'a la vista: 10 %', 's ho') + H.t(64, 116, 'bajo el agua:', 's hm') + H.t(64, 136, '90 %', 'b hl'),
    () => H.r(124, 14, 92, 156, 'negro', 14) + H.r(130, 24, 80, 136, 'cielo', 8) + H.r(146, 72, 44, 24, 'papel', 4) + H.r(190, 79, 4, 10, 'papel', 1) + H.r(149, 75, 7.6, 18, 'rojo', 2) + H.t(170, 124, '20 %', 'b hr') + H.t(270, 88, 'quedan 20', 's hm') + H.t(270, 104, 'de cada 100', 's hm'),
    () => lista(3, i => lista(5, j => H.r(44 + 36 * j, 44 + 34 * i, 33, 31, 'barro2', 4) + H.r(49 + 36 * j, 48 + 34 * i, 23, 21, 'barro', 3)).join('')).join('') + H.t(278, 86, 'cacao', 's hm') + H.t(278, 110, '70 %', 'b ho'),
    () => lista(10, i => lista(10, j => H.c(50 + 14 * i, 24 + 14 * j, 4.6, 10 * i + j < 21 ? 'rojo' : 'gris')).join('')).join('') + H.t(262, 74, 'oxígeno', 's hm') + H.t(262, 98, '21 %', 'b hr') + H.t(262, 118, 'del aire', 's hm'),
  ]);

  xpNarra('alg-13', {
    historia: simMira('nr-rz-escutari', 'Esta es la historia de una enfermera que salvó vidas con **un dibujo**.', {}, [
      ['Noviembre de 1854. Florence Nightingale llega con 38 enfermeras a un hospital de guerra, en Turquía.', {}],
      ['Las salas están repletas y los desagües, tapados. De noche recorre las camas con una lámpara.', { x: 240 }],
      ['Además de cuidar, anota: quién muere, cuándo y de qué.', { x: 130, ca: 1 }],
      ['Enero de 1855: 2 761 mueren por enfermedad. Por heridas de guerra, solo 83.', { nu: 1 }],
      ['¿Cómo lograr que unos generales entiendan esto de un vistazo?', { q: 1 }],
    ], 'Con números sobre la **misma base**: de cada cien, ¿cuántos?'),
    recuerda: xpLazo('ari-fracciones-2', simHaz('nr-rz-cien', 'En una sala de **20 camas** hay **9** ocupadas. Pinta el mismo pedazo en un tablero de **100** cuadros.',
      { v: { n: 5, a: 9, b: 20 }, hasta: (c, v) => v.n === 45, sol: { n: 45 }, predice: { q: '9 de 20 es lo mismo que… de 100', ops: ['89', '45', '9'], bien: 1, porque: 'Fracciones equivalentes: 20 · 5 = 100 y 9 · 5 = 45. Sumar 80 no sirve.' } }, 'La fracción equivalente con **denominador 100**.')),
    ideas: [
      ['De cada cien', ['rz-pinta-cien', 'rz-porc-fraccion'],
        simMira('nr-rz-cien', '**Por ciento** quiere decir «de cada cien». El tablero tiene cien cuadros.', { n: 1 }, [
          ['Un cuadro es el 1 %.', {}, `$1\\% = ${T(1, 100)} = 0.01$`],
          ['Tres columnas son treinta cuadros: el 30 %.', { n: 30 }, `$30\\% = ${T(30, 100)} = ${T(3, 10)}$`],
          ['Un cuarto del tablero es el 25 %.', { n: 25 }, `$25\\% = ${T(25, 100)} = ${T(1, 4)}$`],
          ['Tres cuartos, el 75 %.', { n: 75 }, `$75\\% = ${T(75, 100)} = ${T(3, 4)}$`],
          ['Para tener el decimal, divide entre 100. Ojo: 8 % es 0.08, no 0.8.', { n: 8 }, '$8\\% = 8 \\div 100 = 0.08$'],
        ], 'Un porcentaje, una fracción sobre 100 y un decimal: el mismo número con **tres trajes**.'),
        simHaz('nr-rz-cien', 'En otra sala están ocupadas **3 de cada 5** camas. Píntalo en el **tablero** de cien.',
          { v: { n: 5, a: 3, b: 5 }, hasta: (c, v) => v.n === 60, sol: { n: 60 }, predice: { q: '¿Qué porcentaje es?', ops: ['35 %', '53 %', '60 %'], bien: 2, porque: 'De 5 a 100 se multiplica por 20, y 3 · 20 = 60.' } }, 'Lleva el denominador a **100** y lee el numerador.')],
      ['El tanto por ciento de algo', ['rz-ahorro-porc', 'rz-tanque-porc'],
        simMira('nr-rz-venda', 'Una venda mide **300 cm**. ¿Cuánto es el **45 %**?', { p: 100, t: 300 }, [
          ['La venda entera es el 100 %.', {}, '$100\\% \\to 300$'],
          ['Se parte en diez tramos. Uno es el 10 %: 30 centímetros.', { p: 10 }, '$300 \\div 10 = 30$'],
          ['Cuatro tramos, el 40 %: 120.', { p: 40 }, '$4 \\cdot 30 = 120$'],
          ['El 5 % es la mitad de un tramo: 15. Con él, 45 % son 135.', { p: 45 }, '$120 + 15 = 135$'],
          ['O de una sola vez: escribe el 45 % como decimal y multiplica.', {}, '$0.45 \\cdot 300 = 135$'],
        ], 'El % de una cantidad: pásalo a **decimal** y multiplica.'),
        xpLazo('ari-decimales-3', simHaz('nr-rz-venda', 'Otra venda mide **250 cm**. Desenrolla el **30 %**.',
          { hasta: (c, v) => v.p === 30, sol: { p: 30 }, predice: { q: '¿Cuántos centímetros son?', ops: ['30 cm', '75 cm', '220 cm'], bien: 1, porque: 'El 10 % es 25, y tres veces 25 son 75. También 0.30 · 250.' } }, '30 % no son 30: depende de **cuánto** es el total.'))],
      ['De cabeza', ['rz-cabeza'],
        simMira('nr-rz-pan', 'Hay porcentajes que salen sin lápiz. Mira **240 raciones** de pan.', { t: 240, d: '2' }, [
          ['50 % es la mitad.', {}, '$240 \\div 2 = 120$'],
          ['25 % es la mitad de la mitad: un cuarto.', { d: '4' }, '$240 \\div 4 = 60$'],
          ['20 % es una de cinco partes.', { d: '5' }, '$240 \\div 5 = 48$'],
          ['10 % es una de diez. Basta correr el punto un lugar.', { d: '10' }, '$240 \\div 10 = 24$'],
          ['Y 1 % es una de cien: el punto corre dos lugares.', { d: '100' }, '$240 \\div 100 = 2.4$'],
        ], 'La mitad, 50 %. Un cuarto, 25 %. Un quinto, 20 %. Un décimo, 10 %. Con esas piezas armas **casi todos**.'),
        simHaz('nr-rz-pan', 'Ahora son **320 raciones**, en cuartos. Toma el **75 %**.',
          { hasta: (c, v) => v.n === 3, sol: { n: 3 }, predice: { q: 'De cabeza, ¿cuántas son?', ops: ['240', '80', '75'], bien: 0, porque: 'Un cuarto es 80, y 75 % son tres cuartos: 3 · 80 = 240.' } }, '75 % es 50 % más 25 %: 160 + 80.')],
      ['¿Qué porcentaje? ¿Y el total?', ['rz-bus-sillas', 'rz-hallar-total'],
        simMira('nr-rz-camas', 'De **60 camas** hay **18** ocupadas. ¿Qué porcentaje es?', { p: 30, e: 0 }, [
          ['Divide la parte entre el total.', {}, `$${T(18, 60)} = 18 \\div 60 = 0.3$`],
          ['0.3 son 30 de cada 100. Se ve: tres de las diez columnas.', { e: 1 }, '$0.3 = 30\\%$'],
          ['Otra pregunta: 24 camas son el 40 % de un hospital. ¿Cuántas tiene?', { p: 40, oc: 1 }, '$40\\% \\to 24$'],
          ['Baja al 10 %: 24 entre 4 son 6, una columna.', { p: 10 }, '$24 \\div 4 = 6$'],
          ['Y sube al 100 %: diez veces 6.', { p: 100, oc: 0 }, '$10 \\cdot 6 = 60$'],
        ], '¿Qué %? **Parte entre total**. ¿El total? Baja a 10 % o a 1 % y sube a 100 %.'),
        simHaz('nr-rz-camas', 'Hoy hay **21** camas ocupadas de las **60**. Corre hasta tener esas 21.',
          { hasta: c => c.o === 21, sol: { p: 35 }, predice: { q: '¿Qué porcentaje es?', ops: ['21 %', '39 %', '35 %'], bien: 2, porque: '21 ÷ 60 = 0.35. El 21 % serían apenas unas 13 camas.' } }, 'Parte entre total, y el decimal por **100**.'),
        xpLazo('alg-12f', simHaz('nr-rz-total', 'En otro hospital, **27 camas** son el **30 %**. Agrega bloques de 10 % hasta el hospital completo.',
          { hasta: c => c.p === 100, sol: { k: 10 }, predice: { q: '¿Cuántas camas tiene en total?', ops: ['57', '90', '81'], bien: 1, porque: '27 ÷ 3 = 9 es el 10 %. Diez veces 9 son 90.' } }, 'Es una regla de tres: 30 % es a 27 como **100 %** es a x.'))],
      ['Más de cien, menos de uno', [],
        simMira('nr-rz-planta', '¿Puede haber **150 %**? Sí, si se compara con lo de antes.', {}, [
          ['100 % es todo lo de antes: 40 centímetros.', {}, '$1 \\cdot 40 = 40$'],
          ['150 % es todo eso y la mitad más.', { p: 150 }, '$1.5 \\cdot 40 = 60$'],
          ['200 % es el doble.', { p: 200 }, '$2 \\cdot 40 = 80$'],
          ['Y hay menos de 1 %: medio cuadro de los cien es 0.5 %.', { ce: 1 }, '$0.5\\% = 0.005$'],
        ], 'Más de 100 %: **más que el total** de referencia. Menos de 1 %: ni un cuadro.'),
        simHaz('nr-rz-planta', 'La planta medía **40 cm**. Hazla crecer hasta el **250 %** de esa altura.',
          { hasta: (c, v) => v.p === 250, sol: { p: 250 }, predice: { q: '¿Cuánto mide ahora?', ops: ['290 cm', '100 cm', '10 cm'], bien: 1, porque: '250 % es 2.5 veces: 2.5 · 40 = 100.' } }, '250 % **de** 40 es dos veces y media 40.')],
    ],
    aparece: simMira('nr-rz-v4', 'Los porcentajes sirven para comparar **cualquier cosa**.', {}, [
      ['De un iceberg asoma cerca del 10 %. El otro 90 % va bajo el agua.', {}, '$10\\% + 90\\% = 100\\%$'],
      ['Batería al 20 %: queda la quinta parte.', { s: 1 }, `$20\\% = ${T(1, 5)}$`],
      ['Un chocolate con 70 % de cacao trae 70 gramos en cada 100.', { s: 2 }, '$0.7 \\cdot 100 = 70$'],
      ['Y el aire que respiras tiene cerca de 21 % de oxígeno.', { s: 3 }, '$21\\% = 0.21$'],
    ], 'Siempre pregunta: ¿el porcentaje **de qué**?'),
    error: simHaz('nr-rz-dossalas', 'Error común: comparar cuentas sin mirar el total. Sala A: **30 enfermos de 300**. Sala B: **12 de 60**. Levanta la barra de **B** a su porcentaje.',
      { hasta: c => c.n === 12, sol: { p: 20 }, predice: { q: '¿Dónde es más probable enfermar?', ops: ['En A', 'En B', 'Es igual'], bien: 1, porque: '30 de 300 es 10 %. 12 de 60 es 20 %: el doble, aunque sean menos.' } }, 'Más enfermos no es más **riesgo**. Para comparar grupos distintos, porcentajes.'),
    problema: simHaz('nr-rz-torta', 'Enero de 1855: murieron **3 168** soldados, **2 761** por enfermedad. Abre la porción azul hasta esa cantidad.',
      { hasta: (c, v) => Math.abs(v.p - 87) <= 1, sol: { p: 87 }, predice: { q: '¿Qué porcentaje fue por enfermedad?', ops: ['Cerca de 28 %', 'Cerca de 61 %', 'Cerca de 87 %'], bien: 2, porque: '2 761 ÷ 3 168 ≈ 0.87: de cada 100 muertes, 87 eran por enfermedad.' } }, 'Las heridas fueron 83 de 3 168: menos del **3 %**.'),
    final: simMira('nr-rz-escutari', 'Volvamos al hospital. **Nightingale** convirtió sus tablas en un dibujo que nadie pudo ignorar.', { ro: 1 }, [
      ['Un círculo con doce porciones, una por mes. El área dice cuántos morían.', {}],
      ['Azul, enfermedad. Rojo, heridas. Casi todo es azul.', { he: 1 }],
      ['En febrero de 1855 morían unos 43 de cada 100 pacientes.', { fe: 1 }, '$42.7\\% \\approx 43\\%$'],
      ['En marzo se limpiaron los desagües y el agua. En junio morían 2 de cada 100.', { fe: 0, ju: 1 }, '$2.2\\% \\approx 2\\%$'],
      ['Pocos años después fue la primera mujer en la sociedad de estadística de su país.', { ju: 0 }],
    ], 'Un porcentaje bien puesto se entiende de **un vistazo**.'),
    cierre: 'Por ciento es de cada cien. Decimal por cantidad da la parte; parte entre total da el porcentaje.',
  });

  // ======================================================================================= 5 · Maurice Lauré y el impuesto escondido en el pan
  const baguette = (x, y, s = 1, k = 'pan') => H.g(x, y, s, H.r(-34, -14, 68, 16, 'barro', 8) + H.p('M-32 -8 Q0 -20 32 -8 Q0 -13 -32 -8 Z', 'oro') + H.p('M-20 -12 L-12 -3 M-6 -13 L2 -3 M8 -13 L16 -3', 'li'), 0, k);
  const trigo = (x, y, s = 1, k = 'trigo') => H.g(x, y, s, lista(5, i => H.l(-8 + 4 * i, 0, -16 + 8 * i, -40, 'lio')).join('') + lista(5, i => H.e(-16 + 8 * i, -46, 3.2, 8, 'oro') + H.e(-19 + 8 * i, -38, 2.4, 5, 'luna') + H.e(-13 + 8 * i, -38, 2.4, 5, 'luna')).join('') + H.r(-9, -20, 18, 5, 'barro2', 2), 0, k);
  const harina = (x, y, s = 1, k = 'harina') => H.g(x, y, s, H.p('M-17 0 Q-21 -26 -13 -38 L-15 -44 H15 L13 -38 Q21 -26 17 0 Z', 'papel') + H.p('M-13 -38 H13', 'lin') + H.c(0, -19, 8, 'oro') + H.p('M5 0 Q14 -20 9 -38 L13 -38 Q21 -26 17 0 Z', 'velo'), 0, k);
  const franco = (x, y, s = 1, k = 'fr') => H.g(x, y, s, H.c(0, 0, 9, 'oro') + H.c(0, 0, 6.6, 'luna') + H.p('M-2.4 4 V-4 H3 M-2.4 0 H1.6', 'lin'), 0, k);

  M['nr-rz-iva'] = {
    ...quieta, alto: 184, v: { ci: 1, ca: 0, im: 0, so: 0, la: 0, q: 0, hoy: 0, mu: 0 },
    dib: v => H.noche(184)
      + H.f(v.ci, H.r(0, 150, 340, 20, 'piedra2') + H.r(0, 164, 340, 20, 'piedra2', 12) + H.p('M40 150 L52 104 L58 104 L62 58 L66 22 L70 58 L74 104 L80 104 L92 150 H82 Q66 128 50 150 Z', 'gris') + H.l(56, 104, 76, 104, 'lin') + H.l(60, 74, 72, 74, 'lin') + H.r(150, 66, 170, 84, 'barro', 3) + H.r(144, 56, 182, 14, 'rojo2', 4) + H.r(160, 82, 88, 46, 'velo2', 3) + H.r(262, 84, 40, 66, 'barro2', 2) + baguette(204, 108, 0.7, 'panA') + baguette(204, 124, 0.7, 'panB') + H.t(235, 46, 'panadería', 's ho') + H.persona(120, 168, 1.1, { tela: 1, mano: [18, -34] }) + tinta(66, 178, 'París', 's'), 'ciudad')
      + H.f(v.ca, trigo(56, 112, 1.15) + harina(170, 112, 1.15) + baguette(286, 104, 1.05, 'panC') + H.p('M92 88 H128 M120 81 L128 88 L120 95 M210 88 H242 M234 81 L242 88 L234 95', 'lib') + H.t(56, 136, 'campesino', 's hm') + H.t(170, 136, 'molino', 's hm') + H.t(286, 136, 'panadera', 's hm')
        + H.f(v.im, lista(3, i => H.g(56 + 115 * i, 34, 1, H.r(-30, -13, 60, 24, 'rojo', 5) + tinta(0, 4, 'impuesto', 's'), 0, `imp${i}`)).join(''), 'impuestos')
        + H.f(v.so, H.t(170, 168, 'impuesto sobre impuesto', 'hr'), 'sobre'), 'cadena')
      + H.f(v.la, H.persona(270, 178, 1.5, { tela: 3, mano: [-26, -40] }) + H.t(270, 50, 'Maurice Lauré', 's hm') + H.r(20, 28, 190, 104, 'papel', 6) + H.r(20, 28, 6, 104, 'azul', 2) + tinta(118, 56, 'solo sobre el valor') + tinta(118, 76, 'que cada uno añade') + H.f(1 - v.hoy, tinta(118, 112, 'I · V · A', 'b'), 'sigla') + H.f(v.hoy, tinta(118, 112, '÷ 1.20', 'b'), 'cuenta'), 'laure')
      + H.f(v.q, H.r(20, 140, 190, 30, 'negro', 8) + H.t(115, 160, '¿y para quitarlo?', 's ho'), 'duda')
      + H.f(v.mu, globo(110, 92, 60) + lista(16, i => franco(...punto(110, 92, 22 + 26 * (i % 2) + 5 * (i % 3), 22.5 * i), 0.6, `frm${i}`)).join('') + H.t(262, 82, 'más de 170', 'b ho') + H.t(262, 102, 'países', 's hm'), 'mundo'),
  };
  // Vagones de precio: base y lo que se le suma o se le quita. p con signo.
  M['nr-rz-pila'] = {
    alto: 180, v: { b: 80, p: 0, s: 1 },
    mandos: { p: { et: 'Porcentaje', min: 0, max: 50, paso: 5, cara: 'v', en: v => [246, 156 - v.b * (1 + v.s * v.p / 100)], de: (x, y, v) => ((156 - y) / v.b - 1) * 100 * v.s } },
    calc: v => ({ q: v.b * (1 + v.s * v.p / 100), d: v.b * v.p / 100 }),
    dib(v, K, c) {
      const Y = q => 156 - q, alto = v.b * v.p / 100;
      return H.noche(180) + H.l(20, 156, 320, 156, 'lib fino') + H.r(66, Y(v.b), 66, v.b, 'oro', 4) + H.t(99, Y(v.b) - 8, v.b, 'b ho') + H.t(99, 173, 'antes', 's hm') + H.p(`M136 ${Y(v.b)} H250`, 'lil pun')
        + H.r(178, Y(v.s > 0 ? v.b : c.q), 66, v.s > 0 ? v.b : c.q, 'oro', 4) + (v.p > 0.2 ? H.r(178, v.s > 0 ? Y(c.q) : Y(v.b), 66, alto, v.s > 0 ? 'verde' : 'velo2', 3) : '') + H.t(211, 173, 'después', 's hm') + H.t(172, v.s > 0 ? Y(v.b) - 8 : Y(v.b) + 22, `${v.s > 0 ? '+' : '−'}${D1(c.d)}`, v.s > 0 ? 'hl' : 'hr', 'end') + H.t(322, 40, D1(c.q), 'b ho', 'end') + H.t(322, 58, `${v.s > 0 ? '+' : '−'}${R(v.p)} %`, 's hm', 'end');
    },
    lee: (v, c) => `$${v.b} ${v.s > 0 ? '+' : '-'} ${D1(c.d)} = ${D1(c.q)}$`,
    dice: (v, c) => `${R(v.p)} % de ${v.b} es ${D1(c.d)}. Queda en ${D1(c.q)}.`,
  };
  // El factor como palanca sobre una recta de 0 a 2.
  M['nr-rz-factor'] = {
    alto: 160, v: { f: 1, b: 40, u: '' },
    mandos: { f: { et: 'Factor', min: 0.5, max: 1.6, paso: 0.05, cara: 'h', en: v => [20 + 180 * v.f, 92], de: x => (x - 20) / 180 } },
    calc: v => ({ q: v.b * v.f, p: 100 * (v.f - 1) }),
    dib(v, K, c) {
      const x = 20 + 180 * v.f, sube = v.f >= 1;
      return H.noche(160) + H.r(20, 78, Math.min(180, 180 * v.f), 28, 'oro', 4) + (sube ? H.r(200, 78, 180 * (v.f - 1), 28, 'verde', 2) : H.r(x, 78, 180 * (1 - v.f), 28, 'velo2', 2)) + H.l(200, 62, 200, 118, 'lib pun') + H.l(20, 118, 320, 118, 'lib fino') + lista(7, i => H.l(20 + 45 * i, 114, 20 + 45 * i, 122, 'lib fino')).join('') + H.t(20, 138, '0', 's hm') + H.t(200, 138, '1', 's hm') + H.t(110, 138, '0.5', 's hm') + H.t(290, 138, '1.5', 's hm')
        + H.t(200, 54, 'como estaba', 's hm') + H.t(24, 26, `× ${D2(v.f)}`, 'b ho', 'start') + H.t(320, 26, `${sube ? '+' : '−'}${R(Math.abs(c.p))} %`, `b ${sube ? 'hl' : 'hr'}`, 'end') + H.t(110, 26, v.b ? `${v.b} → ${D1(c.q)}` : '', 'hm', 'start');
    },
    lee: (v, c) => `$${v.b} \\cdot ${D2(v.f)} = ${D1(c.q)}$`,
    dice: (v, c) => (Math.abs(v.f - 1) < 0.001 ? 'Por 1 no cambia: es el 100 %.' : v.f > 1 ? `Es el 100 % y ${R(c.p)} % más.` : `Queda el ${R(100 * v.f)} % de lo que había.`),
  };
  // Deshacer un porcentaje: busca el precio de antes; la escena le suma el impuesto.
  M['nr-rz-atras'] = {
    alto: 180, v: { x: 120, f: 1.2, m: 180, te: '+20 %' },
    mandos: { x: { et: 'Precio de antes', min: 90, max: 200, paso: 5, cara: 'h', en: v => [20 + 1.3 * v.x, 54], de: x => (x - 20) / 1.3 } },
    calc: v => ({ q: v.x * v.f }),
    dib(v, K, c) {
      const X = q => 20 + 1.3 * q, ok = Math.abs(c.q - v.m) < 0.6;
      return H.noche(180) + H.r(20, 40, 1.3 * v.x, 28, 'azul', 4) + H.t(20, 32, 'antes', 's hm', 'start') + tinta(48, 60, R(v.x), 'b', 'start') + H.p(`M${D1(20 + 0.65 * v.x)} 74 V96 M${D1(14 + 0.65 * v.x)} 88 L${D1(20 + 0.65 * v.x)} 96 L${D1(26 + 0.65 * v.x)} 88`, 'lib') + H.t(32 + 0.65 * v.x, 92, `× ${v.f}`, 'ho', 'start') + H.r(20, 106, Math.min(300, 1.3 * c.q), 28, ok ? 'verde' : 'oro', 4) + tinta(48, 126, D1(c.q), 'b', 'start') + H.l(X(v.m), 98, X(v.m), 146, 'lil pun') + H.t(Math.min(300, X(v.m)), 164, `debe dar ${v.m}`, 's hl') + H.t(322, 26, v.te, 'hm', 'end');
    },
    lee: (v, c) => `$${R(v.x)} \\cdot ${v.f} = ${D1(c.q)}$`,
    dice: (v, c) => (Math.abs(c.q - v.m) < 0.6 ? `Con ${v.te} da justo ${v.m}.` : c.q < v.m ? `Con ${v.te} da ${D1(c.q)}: se queda corto.` : `Con ${v.te} da ${D1(c.q)}: se pasa.`),
  };
  // Cuánto subió: el precio de antes partido en diez, y la diferencia medida con esas partes.
  M['nr-rz-subio'] = {
    alto: 180, v: { p: 0, a: 80, b: 92, co: 0, ba: 0 },
    mandos: { p: { et: 'Porcentaje de aumento', min: 0, max: 40, paso: 5, cara: 'v', en: v => [262, 154 - 0.92 * (100 + v.p)], de: (x, y) => (154 - y) / 0.92 - 100 } },
    calc: v => ({ q: v.a * (1 + v.p / 100), m: 100 * (v.b / v.a - 1) }),
    dib(v, K, c) {
      const Y = q => 154 - 0.92 * 100 * q / v.a;
      return H.noche(180) + H.l(20, 154, 320, 154, 'lib fino') + H.r(60, Y(v.a), 56, 92, 'azul', 4) + H.p(lista(9, i => `M60 ${D1(154 - 9.2 * (i + 1))} H116`).join(' '), 'lin fino') + H.t(54, 112, v.a, 'b ha', 'end') + H.f(v.ba, H.t(88, Y(v.a) - 8, '100 %', 's hl'), 'cien') + H.t(88, 171, 'antes', 's hm') + H.r(136, Y(v.b), 56, 154 - Y(v.b), 'oro', 4) + H.t(164, Y(v.b) - 8, v.b, 'b ho') + H.t(164, 171, 'ahora', 's hm') + H.p(`M116 ${Y(v.a)} H290`, 'lil pun')
        + H.f(v.co, H.r(136, Y(v.b), 56, Y(v.a) - Y(v.b), 'verde', 3) + tinta(164, (Y(v.a) + Y(v.b)) / 2 + 5, `+${v.b - v.a}`, 's'), 'dif') + H.r(228, Y(c.q), 32, 92, 'velo2', 3) + (v.p > 0.2 ? H.r(228, Y(c.q), 32, 0.92 * v.p, 'verde', 2) : '') + H.t(292, Y(c.q) + 5, `+${R(v.p)} %`, 'hl', 'start') + H.t(244, 171, D1(c.q), 's hm');
    },
    lee: (v, c) => `$${v.a} \\cdot ${D2(1 + v.p / 100)} = ${D1(c.q)}$`,
    dice: (v, c) => (Math.abs(c.q - v.b) < 0.1 ? `Llega justo a ${v.b}.` : c.q < v.b ? `Con ${R(v.p)} % llega a ${D1(c.q)}. Falta.` : `Con ${R(v.p)} % llega a ${D1(c.q)}. Se pasa.`),
  };
  // Los mismos 10 mil de descuento en dos precios.
  M['nr-rz-diez'] = {
    alto: 180, v: { p: 25 },
    mandos: { p: { et: 'Porcentaje de descuento', min: 5, max: 50, paso: 5, cara: 'h', en: v => [310 - 2.6 * v.p, 118], de: x => (310 - x) / 2.6 } },
    calc: v => ({ d: 2 * v.p }),
    dib: (v, K, c) => H.noche(180) + H.t(50, 30, 'gorra: 40 mil', 's ho', 'start') + H.r(50, 38, 52, 24, 'oro', 4) + H.r(89, 38, 13, 24, 'rojo', 3) + H.t(110, 56, '−10 mil = 25 %', 'hr', 'start') + H.t(50, 94, 'chaqueta: 200 mil', 's ho', 'start') + H.r(50, 102, 260, 32, 'oro', 5) + H.r(310 - 2.6 * v.p, 102, 2.6 * v.p, 32, c.d > 10.05 ? 'rojo' : 'verde', 4) + H.l(297, 98, 297, 140, 'lib pun') + H.t(297, 154, '−10 mil', 's hm') + H.t(50, 164, `−${R(v.p)} % = −${R(c.d)} mil`, 'b hr', 'start'),
    lee: (v, c) => `$${D2(v.p / 100)} \\cdot 200 = ${R(c.d)}$`,
    dice: (v, c) => (c.d === 10 ? 'Esos sí son 10 mil menos.' : `Un ${R(v.p)} % de 200 mil son ${R(c.d)} mil: es más de 10.`),
  };
  // Tres ventas del mismo pan: 40, 70 y 120 francos sin impuesto. Cada quien entrega el 20 % de lo que añadió.
  M['nr-rz-cadena'] = {
    alto: 184, v: { t: 2 },
    mandos: { t: { et: 'Impuesto que entrega la panadera', min: 2, max: 26, paso: 2, cara: 'v', en: v => [304, 146 - 4.2 * v.t], de: (x, y) => (146 - y) / 4.2 } },
    calc: v => ({ s: 8 + 6 + v.t }),
    dib(v, K, c) {
      const col = (x, partes, k) => H.f(1, partes.map(([a, b, cls]) => H.r(x, 146 - b, 44, b - a - 1, cls, 2)).join(''), k);
      return H.noche(184) + H.l(20, 146, 324, 146, 'lib fino') + col(28, [[0, 40, 'verde']], 'c1') + col(104, [[0, 40, 'gris2'], [40, 70, 'verde']], 'c2') + col(180, [[0, 70, 'gris2'], [70, 120, 'verde']], 'c3') + H.t(50, 98, '40', 'ho') + H.t(126, 68, '70', 'ho') + H.t(202, 20, '120', 'ho') + tinta(50, 130, '+40', 's') + tinta(126, 96, '+30', 's') + tinta(202, 56, '+50', 's') + H.t(50, 162, 'campesino', 's hm') + H.t(126, 162, 'molino', 's hm') + H.t(202, 162, 'panadera', 's hm') + H.t(50, 179, 'entrega 8', 's hr') + H.t(126, 179, 'entrega 6', 's hr') + H.r(290, 146 - 4.2 * v.t, 28, 4.2 * v.t, 'rojo', 3) + H.t(304, 162, 'entrega', 's hm') + H.t(304, 179, R(v.t), 'hr') + H.t(232, 40, `total: ${R(c.s)}`, 'hl', 'start');
    },
    lee: (v, c) => `$8 + 6 + ${R(v.t)} = ${R(c.s)}$`,
    dice: (v, c) => (c.s === 24 ? 'Entre los tres entregan 24, el 20 % de 120.' : `Entre los tres serían ${R(c.s)}. El 20 % de 120 es otro número.`),
  };
  M['nr-rz-v5'] = hisVueltas([
    () => H.r(106, 8, 128, 164, 'papel', 4) + lista(4, i => H.r(120, 26 + 18 * i, 62 - 8 * (i % 2), 5, 'gris', 2) + H.r(200, 26 + 18 * i, 22, 5, 'gris2', 2)).join('') + H.l(118, 102, 222, 102, 'lin') + tinta(120, 122, 'valor', 's', 'start') + tinta(222, 122, '100', 's', 'end') + tinta(120, 140, 'IVA 19 %', 's', 'start') + tinta(222, 140, '19', 's', 'end') + tinta(120, 160, 'total', '', 'start') + tinta(222, 160, '119', '', 'end'),
    () => H.suelo(150, 180) + H.persona(70, 160, 1.2, { tela: 2, mano: [20, -40] }) + lista(6, i => H.r(146 + 28 * i, 146 - 60 * Math.pow(1.08, i), 20, 60 * Math.pow(1.08, i), i === 5 ? 'verde' : 'azul', 3)).join('') + H.t(226, 32, 'salario: +8 % cada año', 's ho'),
    () => H.r(36, 40, 116, 92, 'gris', 8) + H.r(48, 52, 92, 34, 'negro', 4) + H.r(56, 60, 34, 18, 'cielo', 2) + H.r(44, 126, 100, 12, 'papel', 2) + H.r(196, 88, 34, 46, 'papel', 2) + tinta(213, 122, 'A', 'b') + H.r(262, 74, 44, 60, 'papel', 2) + tinta(284, 114, 'A', 'b') + H.p('M236 108 H254 M248 102 L254 108 L248 114', 'lib') + H.t(246, 48, '130 % = × 1.3', 'ho'),
    () => H.r(84, 20, 172, 140, 'papel', 8) + H.r(84, 20, 172, 40, 'rojo', 8) + tinta(170, 47, 'lleva 3, paga 2', '') + lista(3, i => baguette(170, 88 + 22 * i, 0.9, `ofer${i}`)).join('') + H.t(296, 100, '−33 %', 'b hr'),
  ]);

  xpNarra('alg-13c', {
    historia: simMira('nr-rz-iva', 'Esta es la historia de un impuesto **escondido** dentro del pan.', {}, [
      ['Francia, hacia 1950. Una barra de pan pasa por muchas manos antes de llegar a la mesa.', {}],
      ['El campesino le vende al molino, y el molino a la panadera.', { ci: 0, ca: 1 }],
      ['En cada venta se cobra impuesto. Y el siguiente paga impuesto sobre ese impuesto.', { im: 1, so: 1 }],
      ['El funcionario Maurice Lauré propone otra regla: que cada uno pague solo por el valor que añadió.', { ca: 0, la: 1 }],
      ['Pero queda un problema: si el precio ya trae el impuesto adentro, ¿cómo se quita?', { q: 1 }],
    ], 'Todo aumento y todo descuento es **una multiplicación**. Y se puede deshacer.'),
    recuerda: xpLazo('alg-13', simHaz('nr-rz-venda', 'Antes de subir precios, recuerda: ¿cuánto es el **20 %** de **150**? Desenrolla la venda hasta ahí.',
      { v: { p: 5, t: 150 }, hasta: (c, v) => v.p === 20, sol: { p: 20 }, predice: { q: '20 % de 150 es…', ops: ['30', '20', '130'], bien: 0, porque: '0.20 · 150 = 30. O dos veces el 10 %, que es 15.' } }, 'Decimal por cantidad: $0.20 \\cdot 150 = 30$.')),
    ideas: [
      ['Subir y bajar', ['rz-etiqueta-desc', 'rz-propina'],
        simMira('nr-rz-pila', 'Un aumento se calcula sobre el **precio de antes** y se le suma.', { b: 80, p: 0 }, [
          ['Una harina vale 80. Sube 25 %.', {}],
          ['El 25 % de 80 es 20.', { p: 25 }, '$0.25 \\cdot 80 = 20$'],
          ['Se suma: ahora vale 100.', {}, '$80 + 20 = 100$'],
          ['Con un descuento se resta. 25 % menos de 80 deja 60.', { s: -1 }, '$80 - 20 = 60$'],
          ['También puedes ver lo que queda: si quitan 25 %, pagas el 75 %.', {}, '$0.75 \\cdot 80 = 60$'],
        ], 'Descuento de 25 % = pagar el **75 %**.'),
        simHaz('nr-rz-pila', 'Un canasto vale **90 mil** y tiene **30 %** de descuento. Baja la columna.',
          { v: { b: 90, p: 0, s: -1 }, hasta: (c, v) => v.p === 30, sol: { p: 30 }, predice: { q: '¿Cuánto se paga?', ops: ['60 mil', '27 mil', '63 mil'], bien: 2, porque: 'El 30 % de 90 es 27, y 90 − 27 = 63. Restar 30 no es quitar 30 %.' } }, 'O de una vez, lo que queda: $0.70 \\cdot 90 = 63$.')],
      ['Un solo factor', ['rz-factor', 'rz-iva'],
        simMira('nr-rz-factor', 'Subir o bajar se hace en **un paso**: multiplicar por un factor.', { b: 40 }, [
          ['El precio de antes es el 100 %: por 1 se queda igual.', {}, '$40 \\cdot 1 = 40$'],
          ['Subir 20 % es tener el 120 %: por 1.20.', { f: 1.2 }, '$1 + 0.20 = 1.20$'],
          ['Bajar 20 % es quedarse con el 80 %: por 0.80.', { f: 0.8 }, '$1 - 0.20 = 0.80$'],
          ['Subir 60 %: por 1.60.', { f: 1.6 }, '$1 + 0.60 = 1.60$'],
          ['Factor mayor que 1, sube. Menor que 1, baja.', { f: 1 }],
        ], 'Subir $p\\%$: por $1 + \\tfrac{p}{100}$. Bajar $p\\%$: por $1 - \\tfrac{p}{100}$.'),
        xpLazo('ari-decimales-3', simHaz('nr-rz-factor', 'El arriendo del molino, de **40**, sube **5 %**. Pon el **factor**.',
          { hasta: (c, v) => Math.abs(v.f - 1.05) < 0.001, sol: { f: 1.05 }, predice: { q: '¿Por cuánto se multiplica?', ops: ['1.5', '1.05', '0.05'], bien: 1, porque: '5 % es 0.05, y 1 + 0.05 = 1.05. Por 1.5 subiría 50 %.' } }, 'Cuidado con el cero: 5 % es **0.05**. Nuevo precio, $40 \\cdot 1.05 = 42$.'))],
      ['Volver al precio de antes', ['rz-precio-original', 'rz-quita-iva'],
        simMira('nr-rz-atras', 'Un pan ya trae **20 %** de impuesto y cuesta **120**. ¿Cuánto valía sin él?', { x: 120, m: 120 }, [
          ['Al de antes se le multiplicó por 1.20 y dio 120.', {}, '$x \\cdot 1.20 = 120$'],
          ['¿Y si le quito el 20 % a 120? Da 96. Probemos.', { x: 96 }, '$120 - 24 = 96$'],
          ['Si a 96 le sumas su 20 %, llega a 115.2. No es.', {}, '$96 \\cdot 1.20 = 115.2$'],
          ['Para deshacer una multiplicación, se divide.', { x: 100 }, '$120 \\div 1.20 = 100$'],
        ], 'Para volver atrás, **divide** entre el factor.'),
        simHaz('nr-rz-atras', 'Una máquina cuesta **180** con el **20 %** ya incluido. Busca el precio de **antes**.',
          { hasta: c => Math.abs(c.q - 180) < 0.01, sol: { x: 150 }, predice: { q: '¿Cuánto valía sin impuesto?', ops: ['144', '160', '150'], bien: 2, porque: '180 ÷ 1.20 = 150. El 144 le quita 20 % a 180, que no es la base.' } }, 'El 20 % se calculó sobre 150, no sobre **180**.')],
      ['¿Cuánto cambió?', ['rz-cuanto-subio'],
        simMira('nr-rz-subio', 'Una entrada pasó de **50** a **60**. ¿Qué porcentaje subió?', { a: 50, b: 60, p: 0 }, [
          ['Primero, la diferencia: 10.', { co: 1 }, '$60 - 50 = 10$'],
          ['¿Con qué se compara? Con el precio de antes, que es el 100 %.', { ba: 1 }, `$${T(10, 50)} = 0.20$`],
          ['Entonces, la entrada subió 20 %.', { p: 20 }, '$0.20 = 20\\%$'],
          ['Otra forma: nuevo entre viejo da el factor.', {}, '$60 \\div 50 = 1.20$'],
        ], 'Cambio en %: **diferencia ÷ precio de antes**.'),
        simHaz('nr-rz-subio', 'El pan pasó de **80** a **92**. Sube la columna de la derecha hasta igualarlo.',
          { hasta: c => Math.abs(c.q - 92) < 0.01, sol: { p: 15 }, predice: { q: '¿Qué porcentaje subió?', ops: ['15 %', '12 %', '13 %'], bien: 0, porque: 'Subió 12, y 12 ÷ 80 = 0.15. Entre 92 daría 13 %: base equivocada.' } }, 'Subió 12 **pesos**, pero 15 **por ciento**.')],
    ],
    aparece: simMira('nr-rz-v5', 'Aumentos y descuentos, en la vida de **todos los días**.', {}, [
      ['En una factura de Colombia: valor, IVA de 19 % y total.', {}, '$100 \\cdot 1.19 = 119$'],
      ['Un salario que sube 8 % se multiplica por 1.08.', { s: 1 }, '$1 + 0.08 = 1.08$'],
      ['En la fotocopiadora, 130 % agranda la letra: por 1.3.', { s: 2 }],
      ['«Lleva 3, paga 2»: pagas dos tercios. Es un descuento de 33 %.', { s: 3 }, `$1 - ${T(2, 3)} \\approx 0.33$`],
    ], 'Traduce cada anuncio a **su factor**.'),
    error: simHaz('nr-rz-diez', 'Error común: creer que los mismos pesos son el mismo porcentaje. A una **gorra** de 40 mil le quitan 10 mil. A una **chaqueta** de 200 mil, también.',
      { hasta: c => c.d === 10, sol: { p: 5 }, predice: { q: 'En la gorra es 25 %. ¿Y en la chaqueta?', ops: ['25 %', '5 %', '10 %'], bien: 1, porque: '10 ÷ 200 = 0.05. Los mismos 10 mil pesan mucho menos ahí.' } }, 'El porcentaje depende de la **base**. Pregunta siempre: ¿de qué precio?'),
    problema: xpLazo('ari-operar-1', simHaz('nr-rz-cadena', 'El trigo se vende en **40**, la harina en **70** y el pan en **120**. Cada uno entrega el **20 %** de lo que añadió. Pon lo de la panadera.',
      { hasta: (c, v) => v.t === 10, sol: { t: 10 }, predice: { q: 'La panadera añadió 50. ¿Cuánto entrega?', ops: ['24', '10', '14'], bien: 1, porque: 'Solo por lo que añadió: 20 % de 50 es 10. El resto ya lo pagaron.' } }, '$8 + 6 + 10 = 24$, justo el 20 % de 120. Nadie paga impuesto **sobre impuesto**.')),
    final: simMira('nr-rz-iva', 'Volvamos al pan. La idea de **Lauré** se volvió ley el 10 de abril de 1954.', { ci: 0, la: 1 }, [
      ['La llamaron impuesto al valor añadido. En Colombia le decimos IVA.', {}],
      ['Hoy en Francia la tasa general es 20 %. Para ponerlo: por 1.20.', {}, '$100 \\cdot 1.20 = 120$'],
      ['Y para quitarlo, no se resta 20 %: se divide entre 1.20.', { hoy: 1 }, '$120 \\div 1.20 = 100$'],
      ['Más de 170 países usan ya un impuesto así.', { la: 0, mu: 1 }],
    ], 'Poner un porcentaje es **multiplicar**; quitarlo, **dividir**.'),
    cierre: 'Subir o bajar es multiplicar por un factor. Volver es dividir entre él.',
  });

  // ======================================================================================= 6 · las ballenas jorobadas que volvieron
  const ballena = (x, y, s = 1, k = 'ballena', rot = 0) => H.g(x, y, s, H.p('M-60 2 Q-60 -26 -22 -28 Q20 -28 46 -5 L56 -26 Q67 -20 64 -5 Q77 -4 77 8 L48 9 Q24 27 -24 25 Q-56 23 -60 2 Z', 'gris') + H.p('M-59 8 Q-52 24 -24 25 Q6 26 28 17 Q-16 18 -59 8 Z', 'papel') + H.p('M8 -26 Q18 -36 24 -20 Z', 'gris2') + H.p('M-24 8 Q-20 34 6 44 Q6 22 -6 9 Z', 'gris2') + H.c(-41, -3, 3.6, 'negro'), rot, k);
  const ballenero = (x, y, s = 1) => H.g(x, y, s, H.p('M-52 -14 H56 L44 8 H-44 Z', 'rojo2') + H.p('M-52 -14 H56 L54 -9 H-50 Z', 'papel') + H.r(-20, -34, 30, 20, 'papel', 2) + H.r(-15, -29, 7, 7, 'cielo', 1) + H.r(-3, -29, 7, 7, 'cielo', 1) + H.r(-12, -56, 11, 22, 'negro', 1) + H.c(-4, -66, 7, 'gris') + H.c(8, -74, 5, 'gris') + H.r(40, -22, 5, 9, 'gris2', 1) + H.l(38, -22, 58, -30, 'lin grueso'), 0, 'ballenero');
  const mar = (y, alto) => H.r(0, y, 340, alto - y, 'agua2', 14) + H.r(0, y, 340, 30, 'agua2') + H.p(`M0 ${y} Q20 ${y - 6} 40 ${y} T80 ${y} T120 ${y} T160 ${y} T200 ${y} T240 ${y} T280 ${y} T340 ${y} V${y + 9} H0 Z`, 'agua');

  M['nr-rz-ballena'] = {
    ...quieta, alto: 184, v: { n: 27, ba: 0, an: '1830', to: '27 000', q: 0, ca: 0, gr: 0 },
    dib: v => H.noche(184) + mar(66, 184) + lista(27, i => H.f(i < 1 ? 1 : c01(v.n - i), ballena(34 + 34 * (i % 9), 98 + 30 * Math.floor(i / 9), 0.23, `b${i}`), `bb${i}`)).join('') + H.t(18, 28, v.an, 'b ho', 'start') + H.t(18, 46, `${v.to} ballenas`, 'hl', 'start')
      + H.f(v.gr, ballena(236, 112, 0.85, 'madre') + ballena(148, 118, 0.38, 'cria'), 'familia')
      + H.f(v.ba, ballenero(262, 64, 0.72), 'barcoB') + H.f(v.ca, H.p('M286 26 V44 Q286 50 279 50 Q273 49 274 44 Q276 40 282 41 V28 L298 24 V40 Q298 46 291 46 Q285 45 286 40', 'lio'), 'canto') + H.f(v.q, H.r(14, 144, 184, 30, 'negro', 8) + H.t(106, 164, '¿subir 98 % alcanza?', 'ho'), 'duda'),
  };
  // Tres columnas: al principio, tras el primer cambio y tras el segundo (p2 se mide sobre la del medio).
  M['nr-rz-escalones'] = {
    alto: 184, v: { b: 500, f1: 1.2, t1: '+20 %', p2: 0, m1: 1, m2: 1 },
    mandos: { p2: { et: 'Baja del segundo año', min: 0, max: 60, paso: 5, cara: 'v', en: v => [306, 156 - 0.19 * v.b * v.f1 * (1 - v.p2 / 100)], de: (x, y, v) => 100 * (1 - (156 - y) / (0.19 * v.b * v.f1)) } },
    calc: v => ({ a: v.b * v.f1, c: v.b * v.f1 * (1 - v.p2 / 100), d: v.b * v.f1 * v.p2 / 100 }),
    dib(v, K, c) {
      const Y = q => 156 - 0.19 * q;
      return H.noche(184) + H.l(20, 156, 324, 156, 'lib fino') + H.r(34, Y(v.b), 60, 0.19 * v.b, 'azul', 4) + H.t(64, Y(v.b) - 8, v.b, 'b ha') + H.t(64, 173, 'al empezar', 's hm') + H.p(`M94 ${D1(Y(v.b))} H320`, 'li pun')
        + H.f(v.m1, H.r(136, Y(c.a), 60, 0.19 * c.a, 'azul', 4) + H.r(136, Y(c.a), 60, 0.19 * (c.a - v.b), 'verde', 3) + H.t(166, Y(c.a) - 8, R(c.a), 'b hl') + H.t(166, 173, v.t1, 's hl'), 'uno') + H.f(v.m1 * v.m2, (v.p2 > 0.2 ? H.r(238, Y(c.a), 60, 0.19 * c.d, 'velo2', 3) : '') + H.r(238, Y(c.c), 60, 0.19 * c.c, 'oro', 4) + tinta(260, Y(c.c) + 20, R(c.c), 'b') + H.t(268, 173, `−${R(v.p2)} %`, 's hr'), 'dos');
    },
    lee: (v, c) => `$${R(c.a)} - ${R(c.d)} = ${R(c.c)}$`,
    dice: (v, c) => `El ${R(v.p2)} % de ${R(c.a)} es ${R(c.d)}. Quedan ${R(c.c)}.`,
  };
  // El cuadro entero es el 100 %. Lo que queda después de dos descuentos es ancho por alto.
  M['nr-rz-cuadro'] = {
    alto: 184, v: { a: 0.8, b: 1, et: '' },
    mandos: { b: { et: 'Lo que deja el segundo', min: 0.1, max: 1, paso: 0.1, cara: 'v', en: v => [30 + 150 * v.a, 164 - 140 * v.b], de: (x, y) => (164 - y) / 140 } },
    calc: v => ({ q: v.a * v.b }),
    dib: (v, K, c) => H.noche(184) + H.r(30, 24, 150, 140, 'monte', 3) + H.r(30, 164 - 140 * v.b, 150 * v.a, 140 * v.b, 'oro', 3) + H.p(lista(9, i => `M${45 + 15 * i} 24 V164 M30 ${38 + 14 * i} H180`).join(' '), 'li fino') + H.t(30 + 75 * v.a, 179, D2(v.a), 'ho') + H.t(26, 164 - 70 * v.b + 5, D2(v.b), 's ho', 'end') + H.t(262, 56, 'queda', 's hm') + H.t(262, 80, `${R(100 * c.q)} %`, 'b ho') + H.t(262, 118, 'descuento total', 's hm') + H.t(262, 142, `${R(100 - 100 * c.q)} %`, 'b hr'),
    lee: (v, c) => `$${D2(v.a)} \\cdot ${D2(v.b)} = ${D2(c.q)}$`,
    dice: (v, c) => `El segundo quita ${R(100 - 100 * v.b)} % de lo que quedaba. Se paga el ${R(100 * c.q)} %.`,
  };
  // Un cambio que se repite cada año.
  M['nr-rz-anios'] = {
    alto: 184, v: { n: 0, r: 1.07, b: 100, me: 200 },
    mandos: { n: { et: 'Años', min: 0, max: 14, paso: 1, cara: 'h', en: v => [36 + 20 * v.n, 164], de: x => (x - 36) / 20 } },
    calc: v => ({ q: v.b * Math.pow(v.r, v.n) }),
    dib(v, K, c) {
      const u = 48 / v.b;
      return H.noche(184) + H.l(24, 148, 330, 148, 'lib fino') + lista(15, i => H.f(c01(v.n - i + 1), H.r(28 + 20 * i, 148 - u * v.b * Math.pow(v.r, i), 16, u * v.b * Math.pow(v.r, i), Math.abs(i - R(v.n)) < 0.5 ? 'oro' : 'azul', 3), `an${i}`)).join('') + H.f(v.me ? 1 : 0, H.l(24, 148 - u * v.me, 330, 148 - u * v.me, 'lil pun') + H.t(326, 142 - u * v.me, `el doble: ${v.me}`, 's hl', 'end'), 'meta') + H.t(24, 26, `año ${R(v.n)}`, 'hm', 'start') + H.t(90, 26, mil(R(c.q)), 'b ho', 'start') + H.t(326, 26, `× ${D2(v.r)} cada año`, 's hm', 'end') + H.l(36, 164, 316, 164, 'lig fino');
    },
    lee: (v, c) => `$${v.b} \\cdot ${v.r}^{${R(v.n)}} \\approx ${milT(R(c.q))}$`,
    dice: (v, c) => (c.q < v.me ? `Año ${R(v.n)}: ${R(c.q)}. Todavía no llega al doble.` : `Año ${R(v.n)}: ${R(c.q)}. Ya pasó del doble.`),
  };
  // Después de una caída, ¿cuánto hay que subir para volver?
  M['nr-rz-subida'] = {
    alto: 184, v: { b: 100, q: 40, p: 0, tc: '−60 %' },
    mandos: { p: { et: 'Porcentaje de subida', min: 0, max: 200, paso: 10, cara: 'v', en: v => [306, 154 - 116 * v.q / v.b * (1 + v.p / 100)], de: (x, y, v) => ((154 - y) / (116 * v.q / v.b) - 1) * 100 } },
    calc: v => ({ x: v.q * (1 + v.p / 100) }),
    dib(v, K, c) {
      const e = 116 / v.b, Y = q => 154 - e * q;
      return H.noche(184) + H.l(20, 154, 324, 154, 'lib fino') + H.r(40, Y(v.b), 54, e * v.b, 'azul', 4) + H.t(67, Y(v.b) - 8, R(v.b), 'b ha') + H.t(67, 171, 'antes', 's hm') + H.l(94, Y(v.b), 326, Y(v.b), 'lil pun') + H.r(138, Y(v.b), 54, e * (v.b - v.q), 'velo', 3) + H.r(138, Y(v.q), 54, e * v.q, 'fuego', 4) + H.t(165, Y(v.q) - 8, R(v.q), 'b ho') + H.t(165, 171, v.tc, 's hr') + H.r(236, Y(v.q), 54, e * v.q, 'fuego', 4) + (v.p > 0.5 ? H.r(236, Y(c.x), 54, e * (c.x - v.q), 'verde', 3) : '') + H.t(263, Math.max(14, Y(c.x) - 8), D1(c.x), 'b hl') + H.t(263, 171, `+${R(v.p)} %`, 's hl');
    },
    lee: (v, c) => `$${v.q} \\cdot ${D2(1 + v.p / 100)} = ${D1(c.x)}$`,
    dice: (v, c) => (Math.abs(c.x - v.b) < 0.1 ? `Volvió a ${v.b}: justo donde estaba.` : c.x < v.b ? `Llega a ${D1(c.x)}. Falta para ${v.b}.` : `Llega a ${D1(c.x)}: más de lo que había.`),
  };
  // Doblar y doblar: 450, 900, 1 800…
  M['nr-rz-dobles'] = {
    alto: 184, v: { k: 0 },
    mandos: { k: { et: 'Veces que se dobla', min: 0, max: 7, paso: 1, cara: 'h', en: v => [34 + 38 * v.k, 164], de: x => (x - 34) / 38 } },
    calc: v => ({ q: 450 * Math.pow(2, v.k) }),
    dib(v, K, c) {
      const a = i => 1.6 * Math.pow(2, i), corta = i => Math.min(108, a(i));
      return H.noche(184) + H.l(18, 148, 326, 148, 'lib fino') + lista(8, i => H.f(c01(v.k - i + 1), H.r(20 + 38 * i, 148 - corta(i), 28, corta(i), i === 7 ? 'verde' : Math.abs(i - v.k) < 0.5 ? 'oro' : 'azul', 3), `do${i}`)).join('') + H.l(18, 148 - 1.6 * 60, 326, 148 - 1.6 * 60, 'lil pun') + H.t(20, 44, '27 000', 's hl', 'start') + H.t(20, 24, `${mil(R(c.q))} ballenas`, 'b ho', 'start') + H.t(322, 24, `× ${R(Math.pow(2, R(v.k)))}`, 'b ha', 'end') + H.l(34, 164, 300, 164, 'lig fino');
    },
    lee: (v, c) => `$450 \\cdot ${R(Math.pow(2, R(v.k)))} = ${milT(R(c.q))}$`,
    dice: (v, c) => (c.q < 27000 ? `Tras doblar ${R(v.k)} ${R(v.k) === 1 ? 'vez' : 'veces'} hay ${mil(R(c.q))}. Falta.` : `Tras doblar ${R(v.k)} veces hay ${mil(R(c.q))}. ¡Pasó la raya!`),
  };
  M['nr-rz-v6'] = hisVueltas([
    () => H.p('M0 60 H126 V120 H0 Z', 'luna') + H.p('M126 60 H216 V120 H126 Z', 'oro') + H.p('M216 60 H340 V120 H216 Z', 'barro2') + H.r(120, 40, 14, 100, 'gris2', 4) + H.r(210, 40, 14, 100, 'gris2', 4) + tinta(60, 95, '100 %') + tinta(172, 95, '50 %') + H.t(284, 95, '25 %', '') + H.t(170, 164, 'dos vidrios oscuros', 's hm'),
    () => H.l(24, 146, 320, 146, 'lib fino') + lista(5, i => H.r(50 + 54 * i, 146 - 112 / Math.pow(2, i), 34, 112 / Math.pow(2, i), i ? 'azul' : 'rojo', 4) + H.t(67 + 54 * i, 164, `${4 * i} h`, 's hm')).join('') + H.t(230, 40, 'remedio en la sangre', 's ho'),
    () => lista(8, i => H.g(200 + 34 * (i % 4), 74 + 40 * Math.floor(i / 4), 1, H.r(-13, -7, 26, 14, 'verde', 7) + H.c(-4, 0, 2.4, 'barro2') + H.c(5, 1, 1.8, 'barro2'), 20 * (i % 3) - 20, `bac${i}`)).join('') + H.g(60, 94, 1.4, H.r(-13, -7, 26, 14, 'verde', 7) + H.c(-4, 0, 2.4, 'barro2'), 10, 'bacA') + H.p('M96 94 H160 M150 86 L160 94 L150 102', 'lib') + H.t(128, 78, '1 hora', 's ho') + H.t(60, 140, '1', 'b ho') + H.t(250, 158, '8', 'b hl'),
    () => H.r(0, 150, 340, 18, 'barro2') + H.r(0, 160, 340, 20, 'barro2', 10) + lista(5, i => lista(3 + i, j => H.e(56 + 56 * i, 146 - 9 * j, 19, 6.5, 'oro') + H.e(56 + 56 * i, 144 - 9 * j, 19, 6.5, 'luna')).join('')).join('') + H.t(170, 48, 'ahorro: × 1.05 cada año', 'ho'),
  ]);

  xpNarra('alg-13d', {
    historia: simMira('nr-rz-ballena', 'Esta es la historia de unas **ballenas** que casi desaparecen.', {}, [
      ['Atlántico Sur, 1830. Nadan unas 27 000 ballenas jorobadas. Los machos cantan bajo el agua.', { ca: 1 }],
      ['Llegan los barcos con arpones. A comienzos del siglo XX cazan unas 25 000 en doce años.', { ca: 0, ba: 1, an: '1916', to: 'unas pocas', n: 3 }],
      ['Hacia 1955 quedan unas 450.', { n: 0, an: '1955', to: '450' }],
      ['Se prohíbe cazarlas. Las que quedan empiezan a tener crías, año tras año.', { ba: 0, gr: 1, an: 'años 60', to: 'pocas' }],
      ['Si bajaron 98 %, ¿basta con que suban 98 % para volver?', { q: 1 }],
    ], 'Un cambio tras otro no se suma: cada uno mira **lo que dejó el anterior**.'),
    recuerda: xpLazo('alg-13c', simHaz('nr-rz-factor', 'En una bahía hay **300** ballenas y ese año aumentan **10 %**. Pon el **factor**.',
      { v: { f: 1, b: 300 }, hasta: (c, v) => Math.abs(v.f - 1.1) < 0.001, sol: { f: 1.1 }, predice: { q: '¿Por cuánto se multiplica?', ops: ['10', '1.01', '1.10'], bien: 2, porque: '10 % es 0.10, y 1 + 0.10 = 1.10. Quedan 330 ballenas.' } }, 'Cada cambio tiene **su factor**. Ahora vamos a encadenarlos.')),
    ideas: [
      ['El segundo mira al primero', ['rz-dos-escalones'],
        simMira('nr-rz-escalones', 'Una población sube **20 %** y luego baja **20 %**. ¿Queda igual?', { m1: 0 }, [
          ['El primer año hay 500 ballenas.', {}],
          ['Sube 20 %: el 20 % de 500 es 100. Ahora hay 600.', { m1: 1, m2: 0 }, '$500 \\cdot 1.20 = 600$'],
          ['Baja 20 %. Pero ahora es el 20 % de 600: son 120.', { m2: 1, p2: 20 }, '$0.20 \\cdot 600 = 120$'],
          ['Quedan 480, no 500.', {}, '$600 - 120 = 480$'],
          ['El porcentaje era el mismo. La base, no.', {}, '$480 < 500$'],
        ], 'Cada cambio se calcula sobre **el resultado anterior**.'),
        simHaz('nr-rz-escalones', 'Otra bahía: **400** ballenas suben **25 %** y al año siguiente bajan **40 %**. Baja la última **columna**.',
          { v: { b: 400, f1: 1.25, t1: '+25 %', p2: 0 }, hasta: (c, v) => v.p2 === 40, sol: { p2: 40 }, predice: { q: '¿Cuántas quedan?', ops: ['340', '300', '385'], bien: 1, porque: '400 · 1.25 = 500, y el 40 % de 500 es 200. Restar 15 % daría 340.' } }, 'Primero 500, y **sobre 500** se calcula el 40 %.')],
      ['Los factores se multiplican', ['rz-factor-total', 'rz-cadena', 'rz-dos-descuentos'],
        simMira('nr-rz-cuadro', 'El museo de ballenas descuenta **30 %**, y otro **10 %** sobre lo que queda.', { a: 1, b: 1 }, [
          ['El cuadro entero es el precio: el 100 %.', {}, '$1 \\cdot 1 = 1$'],
          ['Quitar 30 % deja 0.7 de ancho.', { a: 0.7 }, '$1 - 0.30 = 0.70$'],
          ['Quitar 10 % de lo que queda deja 0.9 de alto.', { b: 0.9 }, '$1 - 0.10 = 0.90$'],
          ['Se paga 0.7 por 0.9: 63 cuadros de cien.', {}, '$0.7 \\cdot 0.9 = 0.63$'],
          ['El descuento real es 37 %, no 40 %. Y al revés da igual.', { a: 0.9, b: 0.7 }, '$0.9 \\cdot 0.7 = 0.63$'],
        ], 'Los porcentajes no se suman: los **factores se multiplican**, en cualquier orden.'),
        xpLazo('ari-decimales-3', simHaz('nr-rz-cuadro', 'Una tienda descuenta **20 %**, y además **50 %** de lo que queda. Baja el borde hasta el segundo **descuento**.',
          { hasta: (c, v) => Math.abs(v.b - 0.5) < 0.001, sol: { b: 0.5 }, predice: { q: '¿Cuánto descuento es en total?', ops: ['70 %', '40 %', '60 %'], bien: 2, porque: '0.8 · 0.5 = 0.40: pagas el 40 %, así que te descuentan el 60 %.' } }, 'Ojo: 0.40 es **lo que pagas**. El descuento es lo que falta para 1.')),
        simMira('nr-rz-factor', 'Con una subida y una bajada se hace igual. Sube **60 %** y baja **50 %**.', { b: 50, f: 1 }, [
          ['Mira un precio que empieza en 50.', {}, '$50$'],
          ['Sube 60 %: por 1.6.', { f: 1.6 }, '$50 \\cdot 1.6 = 80$'],
          ['Baja 50 %: por 0.5. Todo junto es un solo factor, 0.8.', { f: 0.8 }, '$1.6 \\cdot 0.5 = 0.8$'],
          ['Un factor de 0.8 es bajar 20 %. No subió 10 %.', {}, '$0.8 - 1 = -0.20$'],
        ], 'Multiplica los factores y compara el resultado **con 1**.'),
        simHaz('nr-rz-factor', 'Un precio de **100** sube **50 %** y después baja **20 %**. Pon el **factor total**.',
          { v: { f: 1, b: 100 }, hasta: (c, v) => Math.abs(v.f - 1.2) < 0.001, sol: { f: 1.2 }, predice: { q: 'En total, el precio…', ops: ['sube 20 %', 'sube 30 %', 'baja 10 %'], bien: 0, porque: '1.5 · 0.8 = 1.2, o sea 20 % más. El 30 % sale de restar.' } }, 'Un solo factor, **1.2**, resume los dos cambios.')],
      ['El mismo cambio muchas veces', ['rz-repite', 'rz-depreciacion'],
        simMira('nr-rz-anios', 'Una población de **1 000** crece **10 %** cada año.', { b: 1000, r: 1.1, me: 0 }, [
          ['Primer año: por 1.1. Son 1 100.', { n: 1 }, '$1\\,000 \\cdot 1.1 = 1\\,100$'],
          ['Segundo año: otra vez por 1.1, pero sobre 1 100.', { n: 2 }, '$1\\,100 \\cdot 1.1 = 1\\,210$'],
          ['Tres veces 1.1 se escribe con un 3 pequeño arriba.', { n: 3 }, '$1.1 \\cdot 1.1 \\cdot 1.1 = 1.1^{3}$'],
          ['Son 1 331. No creció 30 %, sino 33.1 %.', {}, '$1.1^{3} = 1.331$'],
          ['Si perdiera 10 % cada año, sería por 0.9 cada vez: 729.', { n: 3, r: 0.9 }, '$0.9 \\cdot 0.9 \\cdot 0.9 = 0.729$'],
        ], 'Mismo cambio, muchas veces: **el factor por sí mismo**, una vez por año.'),
        simHaz('nr-rz-anios', 'Unas ballenas crecen **7 %** cada año, y empiezan siendo **100**. Avanza **los años** hasta el primero que pase del doble.',
          { hasta: (c, v) => v.n === 11, sol: { n: 11 }, predice: { q: '¿Cuándo pasan de 200?', ops: ['Año 15', 'Año 11', 'Año 29'], bien: 1, porque: 'Sumando 7 cada año serían 15. Pero cada año el 7 % es de más ballenas.' } }, 'Crecer sobre lo crecido **acelera**: por eso 11 y no 15.')],
      ['Deshacer una caída', ['rz-vuelve'],
        simMira('nr-rz-subida', 'De **200** ballenas quedan **50**: cayó **75 %**. ¿Cuánto debe subir para volver?', { b: 200, q: 50, tc: '−75 %' }, [
          ['Quedó una cuarta parte.', {}, '$200 \\cdot 0.25 = 50$'],
          ['Si sube 75 %, llega apenas a 87.5.', { p: 75 }, '$50 \\cdot 1.75 = 87.5$'],
          ['Hay que multiplicar por 4: eso es subir 300 %.', { p: 300 }, '$50 \\cdot 4 = 200$'],
          ['¿De dónde sale el 4? De dividir entre el factor de la caída.', {}, '$1 \\div 0.25 = 4$'],
        ], 'Para deshacer una caída se sube **más** de lo que se bajó, porque la base es menor.'),
        xpLazo('alg-13c', simHaz('nr-rz-subida', 'Otra vez: de **100** quedan **40**. Cayó **60 %**. Sube la última columna hasta volver a **100**.',
          { hasta: c => Math.abs(c.x - 100) < 0.01, sol: { p: 150 }, predice: { q: '¿Qué porcentaje debe subir?', ops: ['60 %', '100 %', '150 %'], bien: 2, porque: '1 ÷ 0.4 = 2.5, y por 2.5 es subir 150 %. Con 60 % llega a 64.' } }, 'Faltan 60, pero comparados con **40**: $60 \\div 40 = 1.5$.'))],
    ],
    aparece: simMira('nr-rz-v6', 'Cambios sobre cambios, por **todas partes**.', {}, [
      ['Dos vidrios que dejan pasar la mitad de la luz: juntos dejan pasar un cuarto.', {}, '$0.5 \\cdot 0.5 = 0.25$'],
      ['De ciertos remedios, el cuerpo elimina la mitad cada cuatro horas. Luego, la mitad de lo que queda.', { s: 1 }],
      ['Una bacteria que se duplica cada 20 minutos son ocho en una hora.', { s: 2 }, '$2 \\cdot 2 \\cdot 2 = 8$'],
      ['Un ahorro que gana 5 % al año gana también sobre lo ganado.', { s: 3 }, '$1.05 \\cdot 1.05 = 1.1025$'],
    ], 'Si el cambio mira lo que hay **ahora**, se multiplica.'),
    error: simHaz('nr-rz-cuadro', 'Error común: sumar. Un anuncio dice «**40 %** de descuento, y **60 %** más sobre lo que queda». Baja el borde.',
      { v: { a: 0.6, b: 1 }, hasta: (c, v) => Math.abs(v.b - 0.4) < 0.001, sol: { b: 0.4 }, predice: { q: '40 + 60 = 100. ¿Sale gratis?', ops: ['Sí, gratis', 'Pagas 24 %', 'Pagas 50 %'], bien: 1, porque: 'Pagas 0.6 · 0.4 = 0.24. El segundo solo quita parte de lo que quedaba.' } }, 'Dos descuentos seguidos **nunca suman**: el segundo tiene menos de dónde quitar.'),
    problema: simHaz('nr-rz-dobles', 'Quedaban **450** ballenas y antes había **27 000**. Dobla y dobla hasta pasar la **raya**.',
      { hasta: (c, v) => v.k === 6, sol: { k: 6 }, predice: { q: '¿Cuántas veces hay que doblar?', ops: ['60 veces', '30 veces', '6 veces'], bien: 2, porque: '27 000 ÷ 450 = 60, y al doblar 6 veces ya se multiplica por 64.' } }, 'Seis dobles seguidos: $2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 64$.'),
    final: simMira('nr-rz-ballena', 'Volvamos al mar. ¿Alcanzaba con subir **98 %**?', { n: 0, an: '1955', to: '450' }, [
      ['No. Con 98 % más habría apenas unas 890.', { n: 0.9, an: 'con 98 % más', to: '890' }, '$450 \\cdot 1.98 = 891$'],
      ['Había que multiplicar por 60. Eso es subir 5 900 %.', { n: 27, an: 'por 60', to: '27 000' }, '$27\\,000 \\div 450 = 60$'],
      ['Parecía imposible. Pero cada año nacían crías de más madres.', { n: 9, an: 'los años 90', to: 'miles de' }],
      ['En 2019, un estudio calculó unas 25 000: el 93 % de las que hubo.', { n: 25, an: '2019', to: '25 000' }, '$25\\,000 \\div 27\\,000 \\approx 0.93$'],
      ['Y los machos siguen cantando.', { ca: 1 }],
    ], 'Un cambio pequeño, repetido sin parar, **mueve montañas**. O ballenas.'),
    cierre: 'Cada cambio mira el anterior: multiplica los factores, nunca sumes los porcentajes.',
  });
}
