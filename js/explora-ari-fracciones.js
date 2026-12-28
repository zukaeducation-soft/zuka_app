// Aritmética · mundo «Fracciones» contado con historias (spec 2026-12-27-aritmetica-narrada): los panes de Ahmes, la hamburguesa de un
// tercio, el compás de «Take Five», las arvejas de Mendel y el epitafio de Diofanto. Cada lección va con xpNarra (js/explora-molde.js):
// se explica dentro de la historia, se predice y se mueve la figura, y los ejercicios quedan intercalados. Los modelos se llaman
// `nr-fr-…`. Ejemplos propios: no repiten los de los ejercicios, la evaluación ni el gimnasio.
{
  const H = HIS, M = SIM.modelos, R = Math.round, c01 = x => Math.max(0, Math.min(1, x));
  const lista = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i));
  const nom = (s, k) => s.replace(/data-xk="[^"]*"/, `data-xk="${k}"`);            // dos figuras iguales, con nombres distintos
  const quieta = { mandos: {}, calc: () => ({}), lee: () => '', dice: () => '' };   // escena de historia: no se mueve con la mano
  const T = (n, d) => `\\tfrac{${n}}{${d}}`;
  const tinta = (x, y, s, cls = '') => `<text class="xt tinta ${cls}" x="${R(x * 10) / 10}" y="${R(y * 10) / 10}" style="text-anchor:middle">${s}</text>`;
  // Un pan largo en d tajadas; las k primeras, doradas. Con sk: 'carne', 'surco', 'cinta', 'papiro' o 'barra' cambia la materia.
  const PIEL = { pan: ['barro', 'oro'], carne: ['rojo2', 'fuego'], surco: ['tronco', 'verde'], cinta: ['gris2', 'azul'], papiro: ['barro', 'azul'], barra: ['gris2', 'lima'] };
  const pan = (x, y, w, h, d = 1, k = 0, sk = 'pan') => {
    d = Math.max(1, R(d)); const u = w / d, g = u > 14 ? 1 : 0.5, rx = d === 1 ? Math.min(16, h / 2) : Math.min(6, u / 3), [a, b] = PIEL[sk];
    return lista(d, i => H.r(x + i * u + g, y, u - 2 * g, h, a, rx) + (k > i ? H.r(x + i * u + g, y, (u - 2 * g) * c01(k - i), h, b, rx) : '') + H.r(x + i * u + g, y + h * 0.72, u - 2 * g, h * 0.28, 'velo', rx)
      + (sk === 'pan' && u > 11 ? H.r(x + i * u + u * 0.22, y + h * 0.18, u * 0.56, h * 0.14, 'velo2', h * 0.07) : '')
      + (sk === 'carne' && u > 9 ? H.c(x + (i + 0.3) * u, y + h * 0.3, 1.7, 'velo2') + H.c(x + (i + 0.62) * u, y + h * 0.5, 1.4, 'velo2') : '')).join('');
  };
  // Tajada redonda, en grados desde arriba y a favor del reloj.
  const tajada = (cx, cy, r, a, b, cls) => {
    const q = g => `${R((cx + r * Math.sin(g * Math.PI / 180)) * 100) / 100} ${R((cy - r * Math.cos(g * Math.PI / 180)) * 100) / 100}`;
    return b - a < 0.3 ? '' : H.p(`M${cx} ${cy} L${q(a)} A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${q(Math.min(b, a + 359.8))} Z`, cls);
  };
  const giro = (x, y, cx, cy) => (Math.atan2(x - cx, cy - y) * 180 / Math.PI + 360) % 360;   // el ángulo que marca el dedo

  // ------------------------------------------------------------------------------------------------- escenas de varias lecciones
  // Tortas largas: n pedazos de 1/d que llenan unidades enteras, una tras otra.
  const UX = (n, d) => { const q = Math.max(0, Math.ceil(n / d - 1e-9) - 1); return 14 + q * 78 + (n - q * d) / d * 72; };
  const unidades = v => { const d = R(v.d); return lista(4, q => H.f(v.n > q * d + 0.01 || q < (v.min || 1) ? 1 : 0.35, pan(14 + q * 78, 50, 72, 40, d, v.n - q * d, v.sk) + lista(d, i => H.f(q * d + i < v.a - 0.01 ? 1 : 0, H.r(15 + q * 78 + i * 72 / d, 50, 72 / d - 2, 40, 'azul', 5), `ya${q}${i}`)).join(''), `unidad${q}`)).join(''); };
  M['nr-fr-unidades'] = {
    alto: 150, v: { n: 0, d: 5, a: 0, sk: 'pan', min: 1, mix: 0, uno: 'pan', son: 'panes' },
    mandos: { n: { et: 'Cuántos pedazos', min: 0, max: 20, paso: 1, cara: 'h', en: v => [UX(v.n, v.d), 104], limita: v => v.n <= 4 * v.d,
      de: (x, y, v) => { const t = (x - 14) / 78, q = Math.max(0, Math.min(3, Math.floor(t))); return (q + Math.min(1, (t - q) * 78 / 72)) * v.d; } } },
    calc: v => ({ e: Math.floor(R(v.n) / v.d), s: R(v.n) % v.d }),
    dib: v => H.noche(150) + H.r(6, 91, 328, 7, 'barro2', 3) + unidades(v) + lista(4, q => H.t(50 + q * 78, 38, q + 1, `s ${v.n >= (q + 1) * v.d - 0.01 ? 'hl' : 'hm'}`)).join('')
      + H.f(v.mix, H.t(170, 134, `${Math.floor(R(v.n) / v.d)} enteros y ${R(v.n) % v.d}/${v.d}`, 'b ho'), 'mixto'),
    lee: (v, c) => (v.n ? `$${T(R(v.n), v.d)}${c.e ? ` = ${c.e}${c.s ? `\\,${T(c.s, v.d)}` : ''}` : ''}$` : ''),
    dice: (v, c) => (!v.n ? 'Arrastra: cada paso pone un pedazo más.' : !c.e ? `${R(v.n) === 1 ? 'Va 1 pedazo' : `Van ${R(v.n)} pedazos`}: todavía no se completa ${v.uno === 'hora' ? 'una' : 'un'} ${v.uno}.` : `Van ${R(v.n)} pedazos: ${c.e} ${c.e === 1 ? v.uno : v.son} complet${v.uno === 'hora' ? 'a' : 'o'}${c.e === 1 ? '' : 's'}${c.s ? ` y ${c.s} más` : ', sin sobrantes'}.`),
  };
  // Lo que de verdad mide (arriba) y la fracción que alguien dijo (abajo): se cambia el número de abajo hasta que coincidan.
  M['nr-fr-dicho'] = {
    alto: 168, v: { a: 3, b: 7, n: 3, d: 4, sk: 'pan', ta: 'lo que hay', tb: 'lo que dijeron' },
    mandos: { d: { et: 'En cuántas partes', min: 3, max: 10, paso: 1, cara: 'h', en: v => [30 + 280 * v.n / v.d, 148], de: (x, y, v) => 280 * v.n / Math.max(1, x - 30), limita: v => v.d >= v.n } },
    calc: v => ({ ok: v.a * v.d === v.b * v.n }),
    dib: v => H.noche(168) + H.t(30, 20, v.ta, 's hm', 'start') + pan(30, 28, 280, 36, v.b, v.a, v.sk) + H.t(30, 88, v.tb, 's hm', 'start') + pan(30, 96, 280, 36, v.d, v.n, v.sk)
      + H.l(30 + 280 * v.a / v.b, 22, 30 + 280 * v.a / v.b, 140, 'lil pun') + H.t(310, 88, `${v.n}/${R(v.d)}`, 'b ho', 'end') + H.t(310, 20, v.tapa && !(v.a * v.d === v.b * v.n) ? '?' : `${v.a}/${v.b}`, 'b hl', 'end'),
    lee: (v, c) => v.tapa && !c.ok ? `$${T(v.n, R(v.d))}$` : `$${T(v.n, R(v.d))} ${c.ok ? '=' : v.n / v.d > v.a / v.b ? '>' : '<'} ${T(v.a, v.b)}$`,
    dice: (v, c) => (c.ok ? 'Ahora las dos barras llegan a la misma raya.' : v.n / v.d > v.a / v.b ? 'Se pasa de la raya: los pedazos de abajo son muy grandes.' : 'No llega a la raya: los pedazos de abajo son muy pequeños.'),
  };

  // ============================================================================================= 1 · los panes de Ahmes
  // Seis panes para diez personas. es: el escriba con su papiro; ge: la gente; p: panes; c: cortes; r: mitades repartidas; z: décimos.
  const GX = i => 24 + i * 32.4;
  M['nr-fr-egipto'] = {
    ...quieta, alto: 184, v: { es: 1, ge: 0, p: 0, q: 0, c: 0, r: 0, z: 0, m: 0, t: 0, pa: 0 },
    dib(v) {
      const w = 44, h = 17, px = j => 14 + j * 53.5;
      let s = H.noche(184, { luna: [310, 20] }) + H.f(1 - v.ge * 0.55, H.piramide(252, 128, 0.85) + nom(H.piramide(306, 128, 0.55), 'piramide2'), 'lejos') + H.suelo(127, 184);
      s += H.f(v.es, nom(H.persona(62, 172, 1.55, { piel: 3, pelo: 'largo', tela: 2, mano: [26, -34] }), 'ahmes') + H.r(104, 84, 98, 62, 'barro', 3) + H.r(98, 80, 8, 70, 'barro2', 4) + H.r(200, 80, 8, 70, 'barro2', 4)
        + tinta(152, 106, '6 panes') + tinta(152, 126, '10 personas'), 'escriba');
      s += H.f(v.ge, lista(10, i => nom(H.persona(GX(i), 178, 0.6, { piel: i % 2 ? 2 : 3, tela: i % 3 + 1, pelo: i % 3 ? 'corto' : 'largo', mano: [13 - 10 * v.m, -30 - 28 * v.m] }), `gente${i}`)).join(''), 'gente');
      for (let j = 0; j < 6; j++) {
        const on = c01(v.p - j); if (on < 0.01) continue;
        if (j < 5) s += [0, 1].map(k => { const x0 = px(j) + k * (w / 2 + v.c * 1.5), x1 = GX(2 * j + k) - w / 4 - 2; return H.f(on, H.r(x0 + (x1 - x0) * v.r, 46 + 60 * v.r, w / 2 - v.c, h, v.r > 0.5 ? 'oro' : 'barro', 5) + H.r(x0 + (x1 - x0) * v.r, 46 + 60 * v.r + h * 0.7, w / 2 - v.c, h * 0.3, 'velo', 4), `mitad${j}${k}`); }).join('');
        else s += lista(10, i => { const x0 = px(5) + i * w / 10, x1 = GX(i) + w / 4 - 0.5; return H.f(on, H.r(x0 + (x1 - x0) * v.z, 46 + 60 * v.z, w / 10 - 0.4, h, v.z > 0.5 ? 'fuego' : 'barro', 1.5), `decimo${i}`); }).join('');
        s += H.f(on * Math.max(0, 1 - 5 * (v.c + v.r + v.z)), H.r(px(j), 46, w, h, 'barro', 5) + H.r(px(j), 46 + h * 0.7, w, h * 0.3, 'velo', 4), `entero${j}`);   // el pan sin cortar
      }
      return s + H.f(v.q, H.t(116, 90, '¿cuánto le toca a cada quien?', 'ho'), 'duda') + H.f(v.p > 5.5 ? 1 - v.r : 0, H.t(14, 34, 'seis panes', 's hm', 'start'), 'seis') + H.f(v.t, H.t(170, 48, 'cinco décimos + un décimo', 'ho') + H.t(170, 70, 'seis décimos', 'b hl'), 'dicho')
        + H.f(v.pa, H.r(92, 14, 156, 58, 'barro', 3) + H.r(86, 10, 8, 66, 'barro2', 4) + H.r(246, 10, 8, 66, 'barro2', 4) + tinta(170, 38, 'un medio') + tinta(170, 60, 'y un décimo'), 'papiro');
    },
  };
  // Panes enteros por rondas: 26 panes, 10 personas.
  M['nr-fr-rondas'] = {
    alto: 180, v: { k: 0 },
    mandos: { k: { et: 'Rondas completas', min: 0, max: 3, paso: 1, cara: 'v', en: v => [324, 126 - v.k * 17], de: (x, y) => (126 - y) / 17 } },
    calc: v => ({ s: 26 - 10 * v.k }),
    dib(v, K, c) {
      const k = R(v.k);
      return H.noche(180) + H.suelo(146, 180) + lista(26, i => H.f(i >= 10 * v.k ? 1 : 0, H.r(16 + (i % 13) * 22.6, 14 + (i / 13 | 0) * 15, 20, 11, 'barro', 5), `pila${i}`)).join('')
        + lista(10, i => nom(H.persona(22 + i * 29.6, 174, 0.52, { piel: i % 2 ? 2 : 3, tela: i % 3 + 1, pelo: i % 3 ? 'corto' : 'largo', mano: [3, -58] }), `ob${i}`)).join('')
        + lista(30, i => H.f(i < 10 * k ? 1 : 0, H.r(13 + (i % 10) * 29.6, 113 - (i / 10 | 0) * 17, 20, 11, i < 26 ? 'oro' : 'hueco', 5), `dado${i}`)).join('')
        + H.t(170, 62, c.s < 0 ? `faltan ${-c.s}` : `quedan ${R(c.s)}`, c.s < 0 ? 'hr' : 'ho');
    },
    lee: (v, c) => (c.s < 0 ? `$10 \\cdot ${v.k} = ${10 * v.k} > 26$` : `$26 = 10 \\cdot ${v.k} + ${c.s}$`),
    dice: (v, c) => (c.s < 0 ? 'Para esa ronda no alcanza: cuatro personas se quedan sin pan.' : v.k ? `Cada persona tiene ${v.k} ${v.k === 1 ? 'pan' : 'panes'}. ¿Alcanza para otra ronda?` : 'Arrastra hacia arriba: cada paso es un pan para cada persona.'),
  };
  // El pan del centro de la lección. mal: cortes disparejos; k: tajadas tomadas; arr, aba: los dos números.
  const MALO = [0, 0.14, 0.46, 0.62, 1];
  M['nr-fr-pan'] = {
    alto: 164, v: { d: 4, k: 1, mal: 0, arr: 1, aba: 1, nota: '' },
    mandos: {
      k: { et: 'Cuántas tajadas', min: 0, max: 10, paso: 1, cara: 'h', en: v => [30 + 280 * v.k / v.d, 88], de: (x, y, v) => (x - 30) * v.d / 280, limita: v => v.k <= v.d },
      d: { et: 'Entre cuántos se reparte', min: 2, max: 10, paso: 1, cara: 'h', en: v => [30 + 280 / v.d, 88], de: x => 280 / Math.max(1, x - 30) },
    },
    calc: v => ({ p: v.k / v.d }),
    dib(v) {
      const d = Math.max(1, R(v.d));
      let s = H.noche(164) + H.r(14, 74, 312, 8, 'barro2', 4);
      if (v.mal > 0.01) s += lista(4, i => { const a = i / 4 + (MALO[i] - i / 4) * v.mal, b = (i + 1) / 4 + (MALO[i + 1] - (i + 1) / 4) * v.mal; return H.r(31 + 280 * a, 30, 280 * (b - a) - 2, 44, 'barro', 6) + H.r(31 + 280 * a, 62, 280 * (b - a) - 2, 12, 'velo', 6); }).join('');
      else s += pan(30, 30, 280, 44, d, v.k);
      return s + H.f(v.arr, H.t(170, 116, R(v.k), 'b ho'), 'arriba') + H.f(Math.max(v.arr, v.aba), H.l(156, 122, 184, 122, 'lib fino'), 'raya') + H.f(v.aba, H.t(170, 141, d, 'b ha'), 'abajo')
        + H.f(v.arr * v.aba > 0.5 ? 1 : v.arr, H.t(148, 116, 'se toman', 's ho', 'end'), 'dn') + H.f(v.aba, H.t(148, 141, 'partes iguales', 's ha', 'end'), 'dd') + H.t(170, 126, v.nota, 'b ho');
    },
    lee: v => `$${T(R(v.k), R(v.d))}$`,
    dice: v => `El pan va en ${R(v.d)} partes iguales. Cada una es 1/${R(v.d)}.`,
  };
  // El cuchillo repite la primera tajada: 28 dedos para 4 personas.
  M['nr-fr-corte'] = {
    alto: 172, v: { s: 4 },
    mandos: { s: { et: 'Dedos por tajada', min: 4, max: 9, paso: 1, cara: 'h', en: v => [30 + 10 * v.s, 80], de: x => (x - 30) / 10 } },
    calc: v => ({ s: 28 - 4 * v.s }),
    dib(v) {
      const n = 4, x = 30, s0 = v.s * 10, ult = i => Math.min(280, (i + 1) * s0) - Math.min(280, i * s0);
      return H.noche(172) + H.suelo(140, 172) + lista(29, i => H.l(x + i * 10, 14, x + i * 10, i % 7 ? 18 : 22, 'li')).join('') + lista(n, i => H.r(x + i * s0 + 1, 26, ult(i) - 2, 38, ult(i) < s0 - 0.5 ? 'rojo' : 'oro', 5) + H.r(x + i * s0 + 1, 54, ult(i) - 2, 10, 'velo', 5) + tinta(x + i * s0 + ult(i) / 2, 50, R(ult(i) / 10), 'b')).join('')
        + H.f(n * s0 < 279 ? 1 : 0, H.r(x + n * s0 + 1, 26, Math.max(0, 279 - n * s0), 38, 'barro2', 5), 'sobra') + H.l(x + s0, 20, x + s0, 80, 'lib')
        + lista(n, i => nom(H.persona(66 + i * 70, 168, 0.72, { piel: i % 2 ? 2 : 3, tela: i % 3 + 1, pelo: i % 2 ? 'corto' : 'largo', mano: [12, -54] }), `com${i}`)).join('');
    },
    lee: (v, c) => (c.s >= 0 ? `$4 \\cdot ${v.s} = ${4 * v.s}$, \\ ${c.s ? `$\\text{sobran } ${c.s}$` : '$\\text{no sobra nada}$'}`.replace(', \\ ', ' · ') : `$4 \\cdot ${v.s} = ${4 * v.s} > 28$`),
    dice: (v, c) => (c.s > 0 ? `Sobran ${c.s} dedos de pan: las tajadas pueden ser más largas.` : c.s < 0 ? 'A la última persona le toca menos: así no son partes iguales.' : 'Cuatro tajadas del mismo largo y no sobra pan.'),
  };
  // Pan redondo: lo que se comieron y lo que queda en la bandeja.
  M['nr-fr-queda'] = {
    alto: 172, v: { d: 9, n: 0 },
    mandos: { n: { et: 'Tajadas que se comieron', min: 0, max: 8, paso: 1, cara: 'xy', en: v => [104 + 62 * Math.sin(v.n * 2 * Math.PI / v.d), 86 - 62 * Math.cos(v.n * 2 * Math.PI / v.d)], de: (x, y, v) => giro(x, y, 104, 86) * v.d / 360 } },
    calc: v => ({ q: v.d - v.n }),
    dib(v, K, c) {
      const g = 360 / v.d;
      return H.noche(172) + H.c(104, 86, 76, 'gris2') + H.c(104, 86, 70, 'hueco') + lista(v.d, i => (i >= v.n - 0.01 ? tajada(104, 86, 62, i * g + 1.2, (i + 1) * g - 1.2, 'barro') + tajada(104, 86, 48, i * g + 3, (i + 1) * g - 3, 'oro') : tajada(104, 86, 62, i * g + 1.2, (i + 1) * g - 1.2, 'velo2'))).join('')
        + H.t(256, 56, 'se comieron', 's hm') + H.t(256, 80, R(v.n), 'b ha') + H.t(256, 112, 'quedan', 's hm') + H.t(256, 136, R(c.q), 'b ho');
    },
    lee: (v, c) => `$\\text{quedan } ${T(c.q, v.d)}$`,
    dice: (v, c) => (c.q === 4 ? 'Quedan 4 en la bandeja. Lo demás se lo comieron.' : `Se han comido ${v.n} de ${v.d}. En la bandeja quedan ${c.q}.`),
  };
  // 24 jarras: g grupos iguales, k tomadas; c: cuántas son de cerveza (para las clases).
  const jarra = (x, y, cls) => H.p(`M${x - 5} ${y - 13} H${x + 5} L${x + 4} ${y - 8} Q${x + 11} ${y + 2} ${x + 4} ${y + 14} H${x - 4} Q${x - 11} ${y + 2} ${x - 4} ${y - 8} Z`, cls) + H.r(x - 6, y - 15, 12, 3, 'velo2', 1);
  M['nr-fr-jarras'] = {
    alto: 156, v: { g: 0, k: 0, c: 0, l: 0 },
    mandos: { k: { et: 'Cuántas jarras', min: 0, max: 24, paso: 1, cara: 'h', en: v => [20 + v.k * 12.5, 138], de: x => (x - 20) / 12.5 } },
    calc: v => ({ p: 24 / Math.max(1, v.g) }),
    dib(v) {
      const g = R(v.g), w = g ? 300 / g : 0;
      return H.noche(156) + lista(g, i => H.r(21 + i * w, 20, w - 2, 98, i * 24 / g < v.k - 0.01 ? 'monte' : 'velo2', 8)).join('')
        + lista(24, i => jarra(20 + ((i / 2 | 0) + 0.5) * 25, 46 + (i % 2) * 46, v.c ? (i < v.c - 0.01 ? 'oro' : 'azul') : i < v.k - 0.01 ? 'oro' : 'barro2')).join('') + H.f(v.c ? c01(2 * v.l) * c01(3 - 2 * v.l) : 0, H.p('M20 122 V128 H320 V122', 'lib fino') + H.t(170, 148, 'todo el grupo: 24', 'ho'), 'todas') + H.f(c01(2 * v.l - 3), H.p('M20 122 V128 H106 V122', 'lio fino') + H.t(63, 148, 'cerveza: 7', 'ho') + H.p('M109 122 V128 H320 V122', 'lia fino') + H.t(214, 148, 'agua: 17', 'ha'), 'clases') + H.f(v.c ? 0 : 1, H.l(20 + v.k * 12.5, 14, 20 + v.k * 12.5, 124, 'lil pun'), 'corte');
    },
    lee: v => `$${R(v.k)} \\text{ de } 24$`,
    dice: v => `Llevas ${R(v.k)} ${R(v.k) === 1 ? 'jarra' : 'jarras'}. Mira cuántos grupos completos van.`,
  };
  // Una vara de tres codos; cada codo, siete palmos.
  M['nr-fr-codos'] = {
    alto: 164, v: { k: 0 },
    mandos: { k: { et: 'Cuántos palmos', min: 0, max: 21, paso: 1, cara: 'h', en: v => [20 + v.k * 100 / 7, 73], de: x => (x - 20) * 7 / 100 } },
    calc: v => ({ e: Math.floor(v.k / 7), s: v.k % 7 }),
    dib: v => H.noche(164) + H.r(20, 60, 300, 26, 'barro', 3) + H.r(20, 60, v.k * 100 / 7, 26, 'oro', 3) + H.r(20, 78, 300, 8, 'velo', 3) + lista(22, i => H.l(20 + i * 100 / 7, i % 7 ? 60 : 54, 20 + i * 100 / 7, i % 7 ? 71 : 92, 'lin')).join('')
      + lista(4, i => H.t(20 + i * 100, 112, i, 'b ho')).join('') + lista(21, i => H.f(c01(v.k - i), H.p(`M${R(200 + i * 1000 / 7) / 10} 54 Q${R(200 + (i + 0.5) * 1000 / 7) / 10} 34 ${R(200 + (i + 1) * 1000 / 7) / 10} 54`, 'lil fino'), `salto${i}`)).join('')
      + H.suelo(136, 164, 'agua') + H.p('M0 136 Q14 130 28 136 T56 136 T84 136 T112 136 T140 136 T168 136 T196 136 T224 136 T252 136 T280 136 T308 136 T340 136 V142 H0 Z', 'agua2') + H.t(20, 26, 'codos', 's hm', 'start') + H.t(320, 26, 'cada salto: 1 palmo', 's hl', 'end'),
    lee: v => `$${T(R(v.k), 7)}$`,
    dice: (v, c) => (!v.k ? 'Arrastra: cada salto es un palmo, un séptimo de codo.' : `${v.k} ${v.k === 1 ? 'palmo' : 'palmos'}: ${c.e ? `${c.e} ${c.e === 1 ? 'codo' : 'codos'}${c.s ? ` y ${c.s} más` : ' justos'}` : 'todavía no llega a un codo'}.`),
  };
  // Un solo codo, en dedos: 7 palmos de 4 dedos.
  M['nr-fr-dedos'] = {
    alto: 144, v: { n: 0 },
    mandos: { n: { et: 'Cuántos dedos', min: 0, max: 28, paso: 1, cara: 'h', en: v => [30 + v.n * 10, 100], de: x => (x - 30) / 10 } },
    calc: v => ({ p: v.n / 4 }),
    dib: v => H.noche(144) + lista(7, i => H.r(30.5 + i * 40, 40, 39, 40, i % 2 ? 'barro' : 'barro2', 2) + H.r(30.5 + i * 40, 40, Math.max(0, Math.min(39, v.n * 10 - i * 40)), 40, 'oro', 2)).join('') + lista(29, i => H.l(30 + i * 10, i % 4 ? 68 : 40, 30 + i * 10, 80, 'lin')).join('')
      + H.l(30 + v.n * 10, 32, 30 + v.n * 10, 100, 'lil') + H.t(30, 26, 'un codo real: 28 dedos', 's hm', 'start') + H.t(310, 130, `${R(v.n)} dedos`, 'ho', 'end'),
    lee: v => `$${R(v.n)} \\text{ de } 28$`,
    dice: v => (v.n % 4 ? `Vas en ${R(v.n)} ${R(v.n) === 1 ? 'dedo' : 'dedos'}: ese palmo quedó a medias.` : `${R(v.n)} dedos son ${v.n / 4} de los 7 palmos del codo.`),
  };
  M['nr-fr-v1'] = hisVueltas([
    () => H.c(170, 84, 56, 'gris2') + tajada(170, 84, 56, 0, 180, 'luna') + [[186, 62, 7], [202, 96, 9], [182, 118, 5]].map(q => H.c(...q, 'velo')).join('') + H.t(256, 80, 'la mitad', 'ho', 'start') + H.t(256, 98, 'iluminada', 's hm', 'start'),
    () => H.planeta(84, 82, 52, 'agua') + H.p('M52 56 Q70 36 92 44 Q98 58 82 66 Q74 82 62 78 Q50 72 52 56 Z M94 74 Q116 70 122 86 Q118 108 102 118 Q92 98 94 74 Z', 'hoja') + lista(10, i => H.r(166 + i * 15.6, 66, 14, 34, i < 7 ? 'azul' : 'hoja', 3)).join('') + H.t(220, 122, '7 de agua', 's ha') + H.t(300, 122, '3 de tierra', 's hl'),
    () => lista(5, i => H.l(52 + i * 59, 92, 52 + i * 59, 132) + H.e(52 + i * 59, 68, 22, 26, i ? 'azul' : 'rojo') + H.e(45 + i * 59, 58, 5, 8, 'velo2')).join('') + H.t(52, 152, 'oxígeno', 's hr') + H.t(226, 152, 'casi todo, nitrógeno', 's ha'),
    () => H.p('M70 132 A100 100 0 0 1 270 132 Z', 'gris2') + H.p('M84 132 A86 86 0 0 1 256 132 Z', 'hueco') + lista(5, i => H.l(170 - 84 * Math.cos(i * Math.PI / 4), 132 - 84 * Math.sin(i * Math.PI / 4), 170 - 72 * Math.cos(i * Math.PI / 4), 132 - 72 * Math.sin(i * Math.PI / 4), 'lib')).join('') + H.l(170, 132, 170 + 64 * Math.cos(Math.PI / 4), 132 - 64 * Math.sin(Math.PI / 4), 'lir') + H.c(170, 132, 7, 'rojo') + H.t(104, 156, 'vacío', 's hm') + H.t(236, 156, 'lleno', 's hm') + H.t(256, 62, '3/4', 'b ho', 'start'),
  ]);

  xpNarra('ari-fracciones-1', {
    historia: simMira('nr-fr-egipto', 'Esta es la historia de seis panes, diez personas y un **escriba** en apuros.', {}, [
      ['Egipto, hace unos 3 500 años. Ahmes copia en un papiro problemas que ya eran viejos.', {}],
      ['Los primeros hablan de repartir pan. Y siempre hay diez personas en la fila.', { es: 0, ge: 1 }],
      ['Con diez panes sería fácil, uno para cada quien. Pero en uno de ellos solo hay seis.', { p: 6 }],
      ['Nadie va a recibir un pan entero, y todos deben recibir lo mismo.', { m: 1 }],
      ['¿Cómo se corta? ¿Y cómo se escribe una cantidad más pequeña que uno?', { q: 1 }],
    ], 'Para nombrar lo que es menos que uno hacen falta las **fracciones**.'),
    recuerda: xpLazo('ari-operar-4', simHaz('nr-fr-rondas', 'Un buen día llegan **26 panes** para diez personas. Reparte rondas completas, hasta que no alcance para otra.',
      { v: { k: 0 }, hasta: (c, v) => v.k === 2, sol: { k: 2 }, predice: { q: '¿Cuántos panes quedan sin repartir?', ops: ['6', '2', '16'], bien: 0, porque: 'Dos rondas gastan 20 panes: 26 = 10 · 2 + 6. El 2 es lo que recibe cada persona.' } }, 'La división deja un residuo: **seis panes** que no se pueden dar enteros.')),
    ideas: [
      ['Partes iguales', ['corta-iguales'],
        simMira('nr-fr-pan', 'Un pan se puede cortar de mil maneras. Solo una sirve para **repartir**.', { d: 1, k: 0, arr: 0, aba: 0, nota: 'un pan entero' }, [
          ['Este pan completo es el entero, o la unidad.', {}],
          ['Dos pedazos iguales: cada uno es una mitad.', { d: 2, k: 1, nota: 'una mitad' }],
          ['Cuatro pedazos iguales: cada uno es un cuarto.', { d: 4, nota: 'un cuarto' }],
          ['También son cuatro pedazos, pero disparejos. Ninguno es un cuarto.', { mal: 1, nota: 'disparejos' }],
          ['Las fracciones solo nombran partes iguales.', { mal: 0, nota: 'cuatro cuartos' }],
        ], 'Una **fracción** nombra partes **iguales**.'),
        simHaz('nr-fr-corte', 'Este pan mide **28 dedos** y es para cuatro. El cuchillo repite tu primera tajada: arrástrala hasta que todos reciban lo mismo.',
          { v: { s: 4 }, hasta: c => c.s === 0, sol: { s: 7 }, predice: { q: '¿Cuántos dedos mide cada tajada?', ops: ['4', '14', '7'], bien: 2, porque: 'Repartir 28 entre 4 da 7. El 4 dice cuántas tajadas son, no cuánto miden.' } }, 'Partes iguales: el largo se divide entre el número de partes.')],
      ['Arriba y abajo', ['fr-torta'],
        simMira('nr-fr-pan', 'Una fracción se escribe con **dos números** y una raya.', { d: 10, k: 0, arr: 0, aba: 0 }, [
          ['Un pan para diez: se corta en diez partes iguales. Ese 10 va abajo.', { aba: 1 }],
          ['El de abajo es el denominador: dice en cuántas partes se cortó.', {}],
          ['Toma tres tajadas. Ese 3 va arriba y es el numerador.', { k: 3, arr: 1 }, `$${T(3, 10)}$`],
          ['Se lee «tres décimos». Con otros cortes serían tercios, quintos, sextos…', {}],
          ['Las diez tajadas juntas vuelven a ser el pan entero.', { k: 10 }, `$${T(10, 10)} = 1$`],
        ], '**Abajo**: en cuántas partes iguales se cortó. **Arriba**: cuántas se toman.'),
        simHaz('nr-fr-pan', 'Este pan era para cuatro: a cada quien, $\\tfrac{1}{4}$. Llegan más y ahora son **ocho**. Arrastra el borde de la tajada.',
          { v: { d: 4, k: 1 }, mueve: ['d'], hasta: (c, v) => v.d === 8, sol: { d: 8 }, predice: { q: 'La tajada de 1/8, junto a la de 1/4, es…', ops: ['el doble', 'la mitad', 'igual'], bien: 1, porque: 'El pan es el mismo. Con el doble de personas, cada tajada es la mitad.' } }, 'Número más grande **abajo**, tajadas más **pequeñas**.'),
        simHaz('nr-fr-queda', 'Un pan redondo de nueve tajadas llega a la mesa. Arrastra el borde: lo que recorres se lo comen. Para cuando **queden 4**.',
          { hasta: c => c.q === 4, sol: { n: 5 }, predice: { q: '¿Qué fracción del pan se comieron?', ops: ['4/9', '5/4', '5/9'], bien: 2, porque: 'De 9 quedan 4: faltan 5. El entero sigue siendo el pan completo, 9 novenos.' } }, 'Lo comido y lo que queda completan el entero: $\\tfrac{5}{9}$ y $\\tfrac{4}{9}$.')],
      ['Un grupo también se parte', ['fr-grupo', 'fr-del-conjunto'],
        simMira('nr-fr-jarras', 'A los obreros les pagaban con pan y **cerveza**. Aquí hay 24 jarras.', { g: 0, k: 0 }, [
          ['El entero no tiene que ser una sola cosa. Ahora el entero son las 24 jarras.', {}],
          ['Para sacar tercios, se arman tres grupos iguales. Cada uno tiene 8.', { g: 3 }, '$24 \\div 3 = 8$'],
          ['Un tercio de las jarras es un grupo.', { k: 8 }, `$${T(1, 3)} \\text{ de } 24 = 8$`],
          ['Dos tercios son dos grupos.', { k: 16 }, `$${T(2, 3)} \\text{ de } 24 = 2 \\cdot 8 = 16$`],
        ], 'Abajo: cuántos **grupos iguales**. Arriba: cuántos grupos se toman.'),
        xpLazo('ari-divisibilidad-1', simHaz('nr-fr-jarras', 'De las 24 jarras, $\\tfrac{5}{6}$ van para la obra. Ya están en seis grupos iguales: arrastra **el corte** hasta tomar esa parte.',
          { v: { g: 6, k: 0 }, hasta: (c, v) => v.k === 20, sol: { k: 20 }, predice: { q: '¿Cuántas jarras son?', ops: ['5', '20', '19'], bien: 1, porque: 'Cada grupo tiene 24 ÷ 6 = 4 jarras, y cinco grupos son 20.' } }, '6 es divisor de 24: por eso los grupos salen justos.')),
        simMira('nr-fr-jarras', '¿Y si en el grupo hay **dos clases** de jarras? Mira cuál es el entero.', { g: 0, k: 0, c: 24 }, [
          ['Siete jarras tienen cerveza. Las otras 17, agua.', { c: 7 }, '$7 + 17 = 24$'],
          ['¿Qué fracción de las jarras tiene cerveza? Abajo van todas, las 24.', { l: 1 }, `$${T('?', 24)}$`],
          ['Arriba, solo las de cerveza.', { l: 2 }, `$${T(7, 24)}$`],
          ['Escribir 7 sobre 17 compararía cerveza con agua, no con el grupo.', { l: 1 }],
          ['Las dos partes juntas completan el grupo.', { l: 2 }, `$${T(7, 24)} \\ \\text{y} \\ ${T(17, 24)} \\to ${T(24, 24)}$`],
        ], 'Con dos clases, abajo va **todo** el grupo.'),
        xpHaz('casillas', 'En la obra hay **7** panaderas y **6** cargadores. ¿Qué fracción **del grupo** es cada oficio?',
          { filas: [{ tex: '$\\text{panaderas}$', r: '7/13' }, { tex: '$\\text{cargadores}$', r: '6/13' }, { tex: '$\\text{todo el grupo}$', r: '13/13' }], fichas: ['7/13', '6/13', '13/13', '7/6', '6/7'], pista: 'Cuenta primero cuántas personas hay en total.' }, 'El entero es el grupo: 13 personas.')],
      ['Un punto en la recta', ['fr-en-recta'],
        simMira('nr-fr-codos', 'Los egipcios medían con una vara: el **codo real**, que tenía siete palmos.', {}, [
          ['Cada codo está partido en siete partes iguales. Un palmo es un séptimo de codo.', { k: 1 }, `$${T(1, 7)}$`],
          ['Desde el 0 se cuentan saltos. Cuatro palmos son cuatro séptimos.', { k: 4 }, `$${T(4, 7)}$`],
          ['Con siete saltos se completa un codo.', { k: 7 }, `$${T(7, 7)} = 1$`],
          ['Y nadie obliga a parar: el que sigue es ocho séptimos.', { k: 8 }, `$${T(8, 7)}$`],
        ], 'Cada fracción es un **punto**: abajo, el tamaño del salto; arriba, cuántos saltos.'),
        xpLazo('ari-signos-1', simHaz('nr-fr-codos', 'Es la misma recta de los números con signo, con marcas entre enteros. Lleva **la medida** a $\\tfrac{16}{7}$ de codo.',
          { v: { k: 0 }, hasta: (c, v) => v.k === 16, sol: { k: 16 }, predice: { q: '¿Dónde va a caer?', ops: ['Antes del 1', 'Entre 1 y 2', 'Entre 2 y 3'], bien: 2, porque: 'Dos codos gastan 14 palmos, y sobran 2: queda poco después del 2.' } }, 'Si arriba hay más que abajo, el punto pasa del **1**.'))],
      ['Más de un entero', ['fr-mixto'],
        simMira('nr-fr-unidades', 'Cuando un pan no alcanza, se empieza **otro**.', { d: 3, n: 0 }, [
          ['Dos tercios: menos que un pan. Es una fracción propia.', { n: 2 }, `$${T(2, 3)} < 1$`],
          ['Tres tercios: un pan justo.', { n: 3 }, `$${T(3, 3)} = 1$`],
          ['Siete tercios llenan dos panes y empiezan otro. Es impropia: pasa de 1.', { n: 7 }, `$${T(7, 3)} > 1$`],
          ['También se dice «dos enteros y un tercio». Eso es un número mixto.', { mix: 1 }, `$${T(7, 3)} = 2\\,${T(1, 3)}$`],
          ['Es una división: el cociente son los enteros; el residuo, los pedazos sueltos.', {}, '$7 = 2 \\cdot 3 + 1$'],
        ], 'De **impropia** a **mixto**: se divide.'),
        xpLazo('ari-operar-4', simHaz('nr-fr-unidades', 'Una familia recibe $3\\,\\tfrac{2}{5}$ de pan. Van cortados en **quintos**: pon pedazos hasta completarla.',
          { v: { d: 5, n: 0 }, hasta: (c, v) => v.n === 17, sol: { n: 17 }, predice: { q: '¿Cuántos quintos son?', ops: ['10', '17', '6'], bien: 1, porque: 'Tres panes son 3 · 5 = 15 quintos, y 2 más son 17.' } }, '**Mixto** a **impropia**: entero por el de abajo, más el de arriba.'))],
    ],
    aparece: simMira('nr-fr-v1', 'Las fracciones no se quedaron en la **panadería**.', {}, [
      ['En cuarto creciente vemos iluminada la mitad de la cara de la Luna.', {}, `$${T(1, 2)}$`],
      ['Unos siete décimos de la superficie de la Tierra son agua.', { s: 1 }, `$${T(7, 10)}$`],
      ['De cada cinco partes del aire que respiras, cerca de una es oxígeno.', { s: 2 }, `$${T(1, 5)}$`],
      ['Y la aguja del tanque de un carro habla en cuartos.', { s: 3 }, `$${T(3, 4)}$`],
    ], 'Cuando algo se parte en partes **iguales**, hay una fracción.'),
    error: simHaz('nr-fr-dicho', 'Error común: de un pan se comieron **3** tajadas y quedan **4**. Alguien dice: «se comieron $\\tfrac{3}{4}$». Cambia los cortes de abajo hasta que diga la verdad.',
      { v: { a: 3, b: 7, n: 3, d: 4, tapa: 1, ta: 'el pan', tb: 'lo que dijo' }, hasta: c => c.ok, sol: { d: 7 }, predice: { q: '¿Qué fracción se comieron?', ops: ['3/7', '3/4', '4/3'], bien: 0, porque: 'El pan tenía 3 + 4 = 7 tajadas, y ese total va abajo.' } }, 'Abajo van **todas** las partes, no solo las que quedaron.'),
    errorJuegos: ['fr-lee-dibujo'],
    problema: simHaz('nr-fr-dedos', 'Un codo real tenía 28 dedos. Un carpintero necesita una tabla de $\\tfrac{5}{7}$ de codo. ¿Hasta qué **dedo** corta?',
      { hasta: (c, v) => v.n === 20, sol: { n: 20 }, predice: { q: '¿En qué dedo va el corte?', ops: ['5', '4', '20'], bien: 2, porque: 'Un séptimo del codo son 28 ÷ 7 = 4 dedos, y cinco séptimos, 20.' } }, 'El codo es el grupo: 28 dedos en siete partes iguales.'),
    final: simMira('nr-fr-egipto', 'Volvamos a la fila. Seis panes, diez personas. Así se llega a lo que escribió **Ahmes**.', { es: 0, ge: 1, p: 6 }, [
      ['Parte cinco panes por la mitad. Salen diez mitades: una para cada quien.', { c: 1, r: 1, m: 1 }, `$${T(1, 2)}$`],
      ['El sexto pan lo corta en diez: un décimo más para todos.', { z: 1 }, `$${T(1, 10)}$`],
      ['Medio pan son cinco décimos. Con el otro, seis décimos.', { t: 1 }, `$${T(6, 10)}$`],
      ['La sorpresa: los egipcios casi siempre escribían fracciones con un 1 arriba.', { t: 0 }],
      ['Por eso el papiro no dice seis décimos. Dice: un medio y un décimo.', { pa: 1 }, `$${T(1, 2)} \\ \\ ${T(1, 10)}$`],
    ], 'Seis panes entre diez: a cada quien, $\\tfrac{6}{10}$ de pan.'),
    cierre: 'Abajo, en cuántas partes iguales se corta el entero; arriba, cuántas se toman.',
  });

  // ============================================================================================= 2 · la hamburguesa de un tercio
  // Una hamburguesa apoyada en (x, y); g: qué tan gruesa va la carne.
  const burger = (x, y, s, k, g = 1) => nom(H.g(x, y, s, H.e(0, 1, 40, 4, 'sombra') + H.r(-36, -11, 72, 11, 'barro2', 6) + H.r(-38, -13 - 13 * g, 76, 13 * g + 2, 'rojo2', 6) + H.r(-38, -13 - 4 * g, 76, 4 * g, 'velo', 3)
    + H.p(`M-39 ${-13 * g - 13} H39 L26 ${-13 * g - 6} L14 ${-13 * g - 13} Z`, 'oro') + H.p(`M-42 ${-13 * g - 13} Q-34 ${-13 * g - 24} -24 ${-13 * g - 17} T-6 ${-13 * g - 17} T12 ${-13 * g - 17} T30 ${-13 * g - 17} L42 ${-13 * g - 14} Q38 ${-13 * g - 10} 30 ${-13 * g - 13} Z`, 'verde')
    + H.p(`M-38 ${-13 * g - 19} Q-36 ${-13 * g - 50} 0 ${-13 * g - 50} Q36 ${-13 * g - 50} 38 ${-13 * g - 19} Z`, 'barro') + H.p(`M-28 ${-13 * g - 32} Q-22 ${-13 * g - 44} -4 ${-13 * g - 45} Q-20 ${-13 * g - 38} -22 ${-13 * g - 30} Z`, 'velo2')
    + [[-10, -38], [4, -43], [16, -36], [2, -31], [25, -28]].map(q => H.e(q[0], q[1] - 13 * g, 2.6, 1.5, 'papel')).join('')), k);
  // El mostrador: a: la rival; b: la nueva; m: mismo precio; n: gente que duda; e: encuesta; co: comparación en doceavos; di: la diferencia.
  M['nr-fr-local'] = {
    ...quieta, alto: 184, v: { a: 1, b: 0, m: 0, n: 0, e: 0, co: 0, di: 0 },
    dib(v) {
      let s = H.noche(184) + lista(9, i => H.p(`M${8 + i * 36} 0 H${44 + i * 36} V14 Q${26 + i * 36} 26 ${8 + i * 36} 14 Z`, i % 2 ? 'papel' : 'rojo')).join('') + H.suelo(140, 184, 'barro2') + H.r(0, 136, 340, 8, 'barro');
      s += H.f(v.a, burger(84, 137, 0.86, 'burger1', 0.8), 'rival') + H.f(v.b, burger(250, 137, 0.98, 'burger2', 1.25), 'nueva');
      s += H.f(v.a * (1 - v.co), H.r(54, 38, 60, 22, 'papel', 5) + tinta(84, 54, '1/4 libra'), 'letrero1') + H.f(v.b * (1 - v.co), H.r(220, 36, 60, 22, 'oro', 5) + tinta(250, 52, '1/3 libra'), 'letrero2');
      s += H.f(v.m, H.r(125, 88, 80, 24, 'lima', 6) + tinta(165, 104, 'igual precio', 's'), 'precio');
      s += H.f(v.n, nom(H.persona(158, 180, 0.8, { tela: 1, pelo: 'largo', mano: [-16, -44] }), 'cliente1') + nom(H.persona(188, 180, 0.8, { tela: 3, piel: 2, mano: [16, -40] }), 'cliente2'), 'clientes');
      s += H.f(v.e, H.p('M132 34 H206 Q214 34 214 42 V66 Q214 74 206 74 H178 L170 84 L166 74 H132 Q124 74 124 66 V42 Q124 34 132 34 Z', 'papel') + tinta(169, 51, '3 es menos', 's') + tinta(169, 66, 'que 4…', 's'), 'globo');
      s += H.f(v.co, pan(24, 27, 292, 18, 12, 3, 'carne') + pan(24, 49, 292, 18, 12, 4, 'carne') + tinta(36, 40, '1/4', 's') + tinta(36, 62, '1/3', 's'), 'doceavos');
      return s + H.f(v.di, H.r(97.5, 48, 23, 20, 'lima', 4) + H.t(166, 104, '+1/12 de libra', 'hl'), 'extra');
    },
  };
  // Una libra de carne que se reparte en d porciones; al lado, el tamaño de cada una.
  M['nr-fr-libra'] = {
    alto: 160, v: { d: 4 },
    mandos: { d: { et: 'Cuántas porciones salen', min: 2, max: 8, paso: 1, cara: 'h', en: v => [24 + 292 / v.d, 72], de: x => 292 / Math.max(1, x - 24) } },
    calc: v => ({ g: 454 / v.d }),
    dib: v => H.noche(160) + H.t(24, 18, 'una libra de carne', 's hm', 'start') + pan(24, 26, 292, 34, v.d, 1, 'carne') + H.r(20, 148, 300, 6, 'gris2', 3) + burger(170, 149, 0.86, 'burger1', 3.2 / v.d) + H.t(290, 130, `1/${R(v.d)}`, 'b ho'),
    lee: v => `$1 \\div ${R(v.d)} = ${T(1, R(v.d))}$`,
    dice: v => `Salen ${R(v.d)} porciones. Cada una es 1/${R(v.d)} de libra.`,
  };
  // Dos barras de carne del mismo largo. Arriba a/b; abajo la misma barra en e pedazos, de los que se toman n.
  M['nr-fr-onzas'] = {
    alto: 164, v: { a: 3, b: 4, e: 16, n: 0, ta: 'en cuartos', tb: 'en onzas: 16 por libra' },
    mandos: { n: { et: 'Cuántos pedazos', min: 0, max: 40, paso: 1, cara: 'h', en: v => [24 + 292 * v.n / v.e, 144], de: (x, y, v) => (x - 24) * v.e / 292, limita: v => v.n <= v.e } },
    calc: v => ({ s: Math.sign(R(v.n) * v.b - v.a * v.e) }),
    dib: v => H.noche(164) + H.t(24, 18, v.ta, 's hm', 'start') + pan(24, 26, 292, 34, v.b, v.a, v.sk || 'carne') + H.t(316, 18, `${v.a}/${v.b}`, 'b ho', 'end') + H.t(24, 84, v.tb, 's hm', 'start') + pan(24, 92, 292, 34, v.e, v.n, v.sk || 'carne') + H.l(24 + 292 * v.a / v.b, 22, 24 + 292 * v.a / v.b, 132, 'lil pun'),
    lee: (v, c) => `$${T(R(v.n), v.e)} ${c.s ? (c.s > 0 ? '>' : '<') : '='} ${T(v.a, v.b)}$`,
    dice: (v, c) => (c.s < 0 ? `Con ${R(v.n)} ${R(v.n) === 1 ? 'pedazo' : 'pedazos'} no se llega todavía a la raya.` : c.s ? 'Te pasaste de la raya: ahora hay más que arriba.' : 'Llegan a la misma raya: es la misma cantidad.'),
  };
  // Un bloque de a/b que se corta en f tiras a lo largo: todo se multiplica por f.
  M['nr-fr-corta'] = {
    alto: 164, v: { a: 3, b: 7, f: 1 },
    mandos: { f: { et: 'En cuántas tiras se corta cada pedazo', min: 1, max: 6, paso: 1, cara: 'v', en: v => [326, 20 + 108 / v.f], de: (x, y) => 108 / Math.max(1, y - 20) } },
    calc: v => ({ n: v.a * v.f, d: v.b * v.f }),
    dib(v) {
      const f = Math.max(1, R(v.f)), w = 286 / v.b, h = 108 / f;
      return H.noche(164) + lista(v.b * f, i => { const x = i % v.b, y = i / v.b | 0; return H.r(24 + x * w + 1, 20 + y * h + 1, w - 2, h - 2, x < v.a ? 'fuego' : 'rojo2', 4) + H.r(24 + x * w + 1, 20 + y * h + h * 0.74, w - 2, h * 0.26 - 1, 'velo', 4); }).join('')
        + H.l(310, 20 + h, 326, 20 + h, 'lib fino') + H.t(24, 150, `claros: ${v.a * f}`, 'ho', 'start') + H.t(310, 150, `en total: ${v.b * f}`, 'ha', 'end');
    },
    lee: v => `$${T(`${v.a} \\cdot ${R(v.f)}`, `${v.b} \\cdot ${R(v.f)}`)} = ${T(v.a * R(v.f), v.b * R(v.f))}$`,
    dice: (v, c) => (v.f < 2 ? 'Arrastra hacia arriba: el cuchillo corta todos los pedazos a la vez.' : `Cada pedazo se volvió ${v.f}. Hay ${c.d} en total y ${c.n} son claros.`),
  };
  // d pedazos, n claros, juntados en bloques de b.
  M['nr-fr-bloques'] = {
    alto: 144, v: { n: 18, d: 30, b: 1 },
    mandos: { b: { et: 'Tamaño del bloque', min: 1, max: 10, paso: 1, cara: 'h', en: v => [20 + v.b * 300 / v.d, 112], de: (x, y, v) => (x - 20) * v.d / 300 } },
    calc(v) { const b = R(v.b); return { ok: v.n % b === 0 && v.d % b === 0, b }; },
    dib(v, K, c) {
      const b = Math.max(1, R(v.b)), u = 300 / v.d, m = Math.ceil(v.d / b);
      return H.noche(144) + pan(20, 34, 300, 40, v.d, v.n, 'carne') + (b > 1 ? lista(m, i => { const mix = (i * b < v.n && (i + 1) * b > v.n) || (i + 1) * b > v.d; return H.p(`M${R((21.5 + i * b * u) * 10) / 10} 80 V88 H${R((18.5 + Math.min(v.d, (i + 1) * b) * u) * 10) / 10} V80`, mix ? 'lir' : (i + 1) * b <= v.n ? 'lio' : 'lia'); }).join('') : '')
        + H.l(20 + v.b * u, 28, 20 + v.b * u, 112, 'lib fino') + H.t(20, 22, b > 1 ? `bloques de ${b}` : 'pedazo por pedazo', 's hm', 'start') + H.t(320, 134, c.ok ? `${v.n / b} de ${v.d / b} ${b > 1 ? 'bloques' : 'pedazos'}` : 'así no salen justos', c.ok ? 'hl' : 'hr', 'end');
    },
    lee: (v, c) => (c.ok ? `$${T(v.n, v.d)} = ${T(v.n / c.b, v.d / c.b)}$` : `$${c.b} \\text{ no divide a los dos}$`),
    dice: (v, c) => (c.b === 1 ? 'Arrastra para juntar pedazos en bloques más grandes.' : c.ok ? `Con bloques de ${c.b} todo sale justo. ¿Habrá uno mayor?` : `Con bloques de ${c.b}, alguno queda mezclado o incompleto.`),
  };
  // Dos fracciones, una debajo de la otra; mi: la raya de la mitad; D: pedazos comunes; si: el signo.
  M['nr-fr-dos'] = {
    ...quieta, alto: 172, v: { a: 2, b: 5, c: 2, e: 7, D: 0, mi: 0, si: 0, k: 1 },
    dib(w) {
      const v = { ...w, a: R(w.a), b: R(w.b), c: R(w.c), e: R(w.e) }, D = R(v.D), A = D ? R(v.a * D / v.b) : v.a, C = D ? R(v.c * D / v.e) : v.c, x = v.a / v.b, y = v.c / v.e;
      return H.noche(172) + H.t(24, 22, D ? `${A}/${D}` : `${v.a}/${v.b}`, 'b ho', 'start') + pan(24, 30, 292, 34, D || v.b, A * v.k, 'carne') + H.t(24, 92, D ? `${C}/${D}` : `${v.c}/${v.e}`, 'b ho', 'start') + pan(24, 100, 292, 34, D || v.e, C * v.k, 'carne')
        + H.f(v.mi, H.l(170, 22, 170, 140, 'lib pun') + H.t(170, 18, 'la mitad', 's hm'), 'mitad') + H.f(v.si, H.t(170, 160, `${v.a}/${v.b} ${x > y ? '&gt;' : '&lt;'} ${v.c}/${v.e}`, 'b hl'), 'signo');
    },
  };
  // Hasta la mitad y un poco más: d pedazos, n tomados.
  M['nr-fr-mitad'] = {
    alto: 140, v: { d: 11, n: 0 },
    mandos: { n: { et: 'Cuántos pedazos', min: 0, max: 11, paso: 1, cara: 'h', en: v => [24 + 292 * v.n / v.d, 112], de: (x, y, v) => (x - 24) * v.d / 292 } },
    calc: v => ({ s: 2 * v.n - v.d }),
    dib: v => H.noche(140) + pan(24, 36, 292, 46, v.d, v.n, 'carne') + H.l(170, 26, 170, 92, 'lil pun') + H.t(170, 20, 'la mitad', 's hl'),
    lee: (v, c) => `$${T(R(v.n), v.d)} ${c.s > 0 ? '>' : '<'} ${T(1, 2)}$`,
    dice: (v, c) => (c.s > 0 ? `${R(v.n)} onceavos ya pasaron de la mitad.` : `${R(v.n)} ${R(v.n) === 1 ? 'onceavo' : 'onceavos'}: todavía no se llega a la mitad.`),
  };
  // Entre 1/4 y 1/3: se corta la libra en D y se mira si una marca cae en la zona.
  const dentro = D => lista(D, i => i).filter(i => i * 4 > D && i * 3 < D);
  M['nr-fr-entre'] = {
    alto: 156, v: { D: 4, z: 1 },
    mandos: { D: { et: 'En cuántos pedazos se corta', min: 4, max: 12, paso: 1, cara: 'h', en: v => [24 + 292 / v.D, 122], de: x => 292 / Math.max(1, x - 24) } },
    calc: v => ({ q: dentro(R(v.D)) }),
    dib(v) {
      const D = Math.max(1, R(v.D)), q = dentro(D), x = f => 24 + 292 * f;
      return H.noche(156) + pan(24, 48, 292, 44, D, 1, 'carne') + H.f(v.z, H.r(x(1 / 4), 40, 292 / 12, 60, 'velo2') + H.l(x(1 / 4), 34, x(1 / 4), 100, 'lia') + H.l(x(1 / 3), 34, x(1 / 3), 100, 'lio') + H.t(x(1 / 4) - 4, 28, '1/4', 'ha', 'end') + H.t(x(1 / 3) + 4, 28, '1/3', 'ho', 'start'), 'zona')
        + q.map(i => H.f(1, H.l(x(i / D), 40, x(i / D), 100, 'lil') + H.t(x(i / D) + 60, 122, `${i}/${D}`, 'b hl'), `entra${i}`)).join('') + H.t(316, 146, `pedazos de 1/${D}`, 's hm', 'end');
    },
    lee: (v, c) => (c.q.length ? `$${T(1, 4)} < ${T(c.q[0], R(v.D))} < ${T(1, 3)}$` : ''),
    dice: (v, c) => (c.q.length ? `Una marca de 1/${R(v.D)} cae en medio.` : `Con pedazos de 1/${R(v.D)} ninguna marca cae adentro. Corta más fino.`),
  };
  // Una llave que se abre en dieciseisavos de pulgada sobre una tuerca de 5/8.
  M['nr-fr-llave'] = {
    alto: 172, v: { n: 4 },
    mandos: { n: { et: 'Abertura de la llave', min: 4, max: 15, paso: 1, cara: 'h', en: v => [110 + v.n * 11, 142], de: x => (x - 110) / 11 } },
    calc: v => ({ s: v.n - 10 }),
    dib(v) {
      const a = 110, b = 110 + v.n * 11, t = v.n >= 9.99;
      return H.noche(172) + H.f(1, `<polygon class="hi gris" points="110,${t ? 74 : 40} 137,${t ? 48 : 14} 193,${t ? 48 : 14} 220,${t ? 74 : 40} 193,${t ? 100 : 66} 137,${t ? 100 : 66}"/>` + H.c(165, t ? 74 : 40, 15, 'gris2') + H.c(165, t ? 74 : 40, 10, 'hueco'), 'tuerca')
        + H.r(a - 24, 58, 23, 62, 'papel', 5) + H.r(b + 1, 58, 23, 62, 'papel', 5) + H.r(a - 24, 104, b - a + 48, 26, 'papel', 8) + H.r(a - 24, 120, b - a + 48, 10, 'velo', 5) + H.r(20, 108, a - 30, 16, 'papel', 8)
        + lista(17, i => H.l(a + i * 11, 142, a + i * 11, 142 + (i % 4 ? 6 : 11), 'li')).join('') + H.t(a, 168, '0', 's hm') + H.t(a + 176, 168, '1 pulgada', 's hm') + H.t(28, 34, 'tuerca: 5/8', 's ho', 'start');
    },
    lee: v => `$${T(R(v.n), 16)}$`,
    dice: (v, c) => (c.s < 0 ? `Con ${v.n}/16 la tuerca no entra.` : c.s ? `Con ${v.n}/16 la llave queda floja.` : 'Abraza la tuerca justo: ni floja ni apretada.'),
  };
  M['nr-fr-v2'] = hisVueltas([
    () => [[66, 40, '/2'], [170, 20, '/4'], [274, 10, '/8']].map(([x, q, t]) => H.c(x, 78, 46, 'gris2') + H.c(x, 78, 42, 'piedra2') + lista(6, i => H.l(x + 42 * Math.cos(i * Math.PI / 3), 78 + 42 * Math.sin(i * Math.PI / 3), x + q * Math.cos(i * Math.PI / 3 + 0.7), 78 + q * Math.sin(i * Math.PI / 3 + 0.7), 'lin')).join('') + H.c(x, 78, q, 'luna') + H.t(x, 150, `f${t}`, 'b ho')).join(''),
    () => H.c(104, 90, 66, 'gris') + H.c(104, 90, 60, 'papel') + tajada(104, 90, 58, 0, 90, 'oro') + lista(12, i => H.l(104 + 52 * Math.sin(i * Math.PI / 6), 90 - 52 * Math.cos(i * Math.PI / 6), 104 + 58 * Math.sin(i * Math.PI / 6), 90 - 58 * Math.cos(i * Math.PI / 6), 'lin')).join('') + H.l(104, 90, 104, 42, 'lig') + H.l(104, 90, 150, 90, 'lig') + H.c(104, 90, 4, 'negro') + H.t(256, 78, '15 de 60', 'b ha') + H.t(256, 106, 'un cuarto de hora', 's ho'),
    () => H.p('M54 44 H132 L124 136 H62 Z', 'vidrio') + H.p('M59 90 H128 L124 136 H62 Z', 'papel') + H.p('M208 44 H286 L278 136 H216 Z', 'vidrio') + H.p('M213 90 H282 L278 136 H216 Z', 'papel') + H.l(60, 90, 78, 90, 'lig') + [67, 113].map(y => H.l(214, y, 232, y, 'lig fino')).join('') + H.l(214, 90, 232, 90, 'lig') + H.t(93, 160, '1/2 taza', 'ho') + H.t(247, 160, '2/4 de taza', 'ho') + H.t(170, 96, '=', 'B hl'),
    () => H.r(50, 24, 240, 118, 'gris2', 8) + H.r(58, 32, 224, 102, 'azul', 3) + H.p('M58 134 L112 74 L146 108 L190 62 L282 134 Z', 'monte') + H.c(240, 58, 12, 'luna') + H.r(150, 142, 40, 10, 'gris2') + H.r(126, 150, 88, 6, 'gris2', 3) + H.t(170, 174, '1920 de ancho, 1080 de alto', 's ho'),
  ]);

  xpNarra('ari-fracciones-2', {
    historia: simMira('nr-fr-local', 'Esta es la historia de una **hamburguesa** que lo tenía todo para ganar.', {}, [
      ['Años 80. En Estados Unidos triunfa una hamburguesa con un cuarto de libra de carne.', {}],
      ['Una cadena de hamburguesas de Estados Unidos responde con otra de un tercio de libra.', { b: 1 }],
      ['Cuesta lo mismo y, en las pruebas de sabor, la gente la prefiere.', { m: 1 }],
      ['Pero casi nadie la pide. El dueño manda a preguntar por qué.', { m: 0, n: 1 }],
      ['Más de la mitad se queja: ¿por qué pagar lo mismo por menos carne?', { e: 1 }],
    ], '¿De verdad traía **menos** carne? Hay que aprender a comparar fracciones.'),
    recuerda: xpLazo('ari-fracciones-1', simHaz('nr-fr-libra', 'De una libra salen 4 porciones de $\\tfrac{1}{4}$. Arrastra **el primer corte** hasta que salgan porciones de $\\tfrac{1}{3}$.',
      { v: { d: 4 }, hasta: (c, v) => v.d === 3, sol: { d: 3 }, predice: { q: 'La porción de 1/3, junto a la de 1/4, será…', ops: ['más pequeña', 'igual', 'más grande'], bien: 2, porque: 'La misma libra entre menos porciones da pedazos más grandes, aunque 3 sea menos que 4.' } }, 'El número de abajo dice en cuántos se reparte: si **baja**, el pedazo **crece**.')),
    ideas: [
      ['La misma cantidad', ['fraccion-gemela'],
        simMira('nr-fr-onzas', 'La misma carne puede tener **varios nombres**.', { a: 1, b: 2, e: 2, n: 1, ta: 'media libra', tb: 'la misma barra' }, [
          ['Media libra: una parte de dos.', {}, `$${T(1, 2)}$`],
          ['Corta la barra de abajo en cuatro. Ahora son dos pedazos.', { e: 4, n: 2 }, `$${T(1, 2)} = ${T(2, 4)}$`],
          ['Córtala en ocho: cuatro pedazos.', { e: 8, n: 4 }, `$${T(1, 2)} = ${T(4, 8)}$`],
          ['Cambian los números, pero la carne llega siempre a la misma raya.', { e: 12, n: 6 }, `$${T(1, 2)} = ${T(6, 12)}$`],
        ], '**Equivalentes**: la misma cantidad.'),
        simHaz('nr-fr-onzas', 'Una libra tiene **16 onzas**. Arriba hay $\\tfrac{3}{4}$ de libra. Pon abajo la misma carne, en onzas.',
          { v: { n: 1 }, hasta: c => c.s === 0, sol: { n: 12 }, predice: { q: '¿Cuántas onzas son?', ops: ['3', '12', '15'], bien: 1, porque: 'Cada cuarto de libra son 4 onzas: 3 · 4 = 12. Tres cuartos son doce dieciseisavos.' } }, '$\\tfrac{3}{4}$ y $\\tfrac{12}{16}$ son la misma carne.')],
      ['Cortar más fino', ['fr-amplifica'],
        simMira('nr-fr-corta', 'No hace falta medir. Hay una manera segura de fabricar **equivalentes**.', { a: 4, b: 9, f: 1 }, [
          ['Cuatro novenos: 9 pedazos, y 4 son claros.', {}, `$${T(4, 9)}$`],
          ['Un corte a lo largo parte en dos todos los pedazos, claros y oscuros.', { f: 2 }, `$${T('4 \\cdot 2', '9 \\cdot 2')} = ${T(8, 18)}$`],
          ['Con tres tiras, todo se multiplica por 3.', { f: 3 }, `$${T('4 \\cdot 3', '9 \\cdot 3')} = ${T(12, 27)}$`],
          ['La carne es la misma. Eso se llama amplificar.', {}, `$${T(4, 9)} = ${T(12, 27)}$`],
        ], '**Amplificar**: los dos por el mismo número.'),
        xpLazo('ari-operar-3', simHaz('nr-fr-corta', 'Hay $\\tfrac{3}{7}$ de un bloque. Sube **el cuchillo** hasta que el bloque tenga **35** pedazos en total.',
          { v: { a: 3, b: 7, f: 1 }, hasta: c => c.d === 35, sol: { f: 5 }, predice: { q: '¿Cuántos pedazos claros habrá?', ops: ['31', '3', '15'], bien: 2, porque: 'De 7 a 35 se multiplica por 5, y arriba también: 3 · 5 = 15. Sumar 28 a los dos no funciona.' } }, 'Filas por columnas: el mismo 5 multiplica arriba y abajo.'))],
      ['Juntar pedazos', ['fr-simplifica', 'fr-escalera', 'fr-gemelas'],
        simMira('nr-fr-bloques', 'Ahora al revés: muchos pedacitos se juntan en **bloques** grandes.', { n: 30, d: 48, b: 1 }, [
          ['Treinta pedazos de 48. Son muchos para imaginarlos.', {}, `$${T(30, 48)}$`],
          ['Júntalos de a dos: se dividen los dos números entre 2.', { b: 2 }, `$${T(30, 48)} = ${T(15, 24)}$`],
          ['Todavía hay un número que divide a 15 y a 24: el 3.', { b: 6 }, `$${T(15, 24)} = ${T(5, 8)}$`],
          ['A 5 y a 8 solo los divide el 1. Esta fracción es irreducible.', {}, `$${T(5, 8)}$`],
          ['Dos fracciones son equivalentes si terminan en la misma irreducible.', {}],
        ], '**Simplificar**: dividir arriba y abajo por el mismo número, hasta que solo sirva el 1.'),
        xpLazo('ari-divisibilidad-4', simHaz('nr-fr-bloques', 'Hay **18** pedazos claros de 30. Júntalos en el bloque **más grande** que no mezcle colores ni deje sueltos.',
          { v: { n: 18, d: 30, b: 1 }, hasta: c => c.b === 6, sol: { b: 6 }, predice: { q: '¿De qué tamaño es ese bloque?', ops: ['6', '2', '9'], bien: 0, porque: '6 es el máximo común divisor de 18 y 30. El 9 divide a 18, pero no a 30.' } }, 'Dividir entre el **máximo común divisor** simplifica de una sola vez: $\\tfrac{18}{30} = \\tfrac{3}{5}$.')),
        xpHaz('casillas', 'Simplifica cada una hasta el final. Dos de ellas eran la **misma** cantidad.',
          { filas: [{ tex: `$${T(21, 49)}$`, r: '3/7' }, { tex: `$${T(12, 28)}$`, r: '3/7' }, { tex: `$${T(10, 14)}$`, r: '5/7' }], fichas: ['3/7', '3/7', '5/7', '6/14', '7/3'], pista: 'Busca el número más grande que divide a los dos.' }, 'Si acaban en la misma irreducible, son equivalentes.')],
      ['¿Cuál es mayor?', ['fr-signos'],
        simMira('nr-fr-dos', 'A veces basta con **mirar** para saber cuál es mayor.', { a: 3, b: 8, c: 3, e: 11, k: 1 }, [
          ['Las dos toman tres pedazos. ¿Cuáles son más grandes?', {}],
          ['Los octavos: se reparte entre menos. El signo se abre hacia la mayor.', { si: 1 }, `$${T(3, 8)} > ${T(3, 11)}$`],
          ['Otro truco: mirar la mitad. Cuatro novenos no llegan a ella.', { a: 4, b: 9, c: 6, e: 11, si: 0, mi: 1 }, `$${T(4, 9)} < ${T(1, 2)}$`],
          ['Seis onceavos sí pasan. Sin hacer cuentas, ya se sabe.', { si: 1 }, `$${T(4, 9)} < ${T(6, 11)}$`],
        ], 'Mismo número arriba: gana el de abajo **menor**. O compara cada una con la **mitad**.'),
        simHaz('nr-fr-mitad', 'Una barra va cortada en **onceavos**. Avanza hasta la primera fracción que pase de la mitad.',
          { v: { n: 2 }, hasta: (c, v) => v.n === 6, sol: { n: 6 }, predice: { q: '¿Cuál es la primera?', ops: ['5/11', '6/11', '7/11'], bien: 1, porque: 'La mitad de 11 es 5.5: con 5 todavía falta, y con 6 ya se pasó.' } }, 'La mitad de abajo es tu **referencia**.'),
        simMira('nr-fr-dos', 'Si están muy cerca, hay que cortarlas en pedazos del **mismo tamaño**.', { a: 4, b: 9, c: 5, e: 12, k: 1 }, [
          ['Cuatro novenos y cinco doceavos: a ojo casi no se nota.', {}],
          ['36 se divide entre 9 y entre 12. Sirve para las dos.', { D: 36 }, `$${T(4, 9)} = ${T(16, 36)} \\qquad ${T(5, 12)} = ${T(15, 36)}$`],
          ['Ahora los pedazos son iguales y solo hay que contarlos.', {}, '$16 > 15$'],
          ['Gana la de más pedazos.', { si: 1 }, `$${T(4, 9)} > ${T(5, 12)}$`],
        ], 'Con pedazos del **mismo tamaño** gana la que tiene más.'),
        simHaz('nr-fr-onzas', '¿Qué trae más carne: $\\tfrac{4}{7}$ o $\\tfrac{3}{5}$ de libra? $\\tfrac{3}{5}$ son 21 pedazos de 35. Pon abajo los de $\\tfrac{4}{7}$, **también de 35**.',
          { v: { a: 4, b: 7, e: 35, n: 5, ta: 'cuatro séptimos', tb: 'la misma libra, en 35' }, hasta: c => c.s === 0, sol: { n: 20 }, predice: { q: '¿Cuál es mayor?', ops: ['4/7', '3/5', 'iguales'], bien: 1, porque: 'Son 20 pedazos de 35 contra 21 de 35. Gana 3/5, por muy poquito.' } }, 'Igualar los de abajo convierte la duda en un conteo.')],
      ['Siempre cabe otra', ['entre-fracciones'],
        simMira('nr-fr-entre', '¿Podría existir una hamburguesa **entre** la de $\\tfrac{1}{4}$ y la de $\\tfrac{1}{3}$?', { D: 4, z: 1 }, [
          ['Con cuartos no: ninguna marca cae en la zona clara.', {}],
          ['Con doceavos, los bordes son tres y cuatro. En medio no hay nada.', { D: 12 }, `$${T(1, 4)} = ${T(3, 12)} \\qquad ${T(1, 3)} = ${T(4, 12)}$`],
          ['Corta cada doceavo en dos: los bordes son seis y ocho.', { D: 24 }, `$${T(6, 24)} \\qquad ${T(8, 24)}$`],
          ['Y aparece el siete.', {}, `$${T(1, 4)} < ${T(7, 24)} < ${T(1, 3)}$`],
        ], 'Si no hay hueco, **corta más fino**.'),
        simHaz('nr-fr-entre', 'Busca **otra**. Arrastra el borde del primer pedazo: corta cada vez más fino hasta que una marca caiga adentro.',
          { v: { D: 4 }, hasta: c => c.q.length > 0, sol: { D: 7 }, predice: { q: '¿Cuántas fracciones hay entre 1/4 y 1/3?', ops: ['Muchísimas', 'Ninguna', 'Solo 7/24'], bien: 0, porque: '2/7 cae ahí, 3/10 también, y 3/11. Cortando más fino siempre aparece otra.' } }, 'Entre dos fracciones distintas **siempre** cabe otra.')],
    ],
    aparece: simMira('nr-fr-v2', 'Lo que confundió a los clientes lo usan a diario **otros oficios**.', {}, [
      ['En una cámara, f/8 abre menos que f/2. Número grande abajo, hueco pequeño.', {}, `$${T(1, 8)} < ${T(1, 2)}$`],
      ['Quince minutos de sesenta: por eso se dice un cuarto de hora.', { s: 1 }, `$${T(15, 60)} = ${T(1, 4)}$`],
      ['¿Se perdió el pocillo de media taza? Sirven dos de un cuarto.', { s: 2 }, `$${T(1, 2)} = ${T(2, 4)}$`],
      ['Una pantalla de 1920 por 1080 se anuncia simplificada: 16 a 9.', { s: 3 }, `$${T(1920, 1080)} = ${T(16, 9)}$`],
    ], 'Simplificar y comparar fracciones es parte de muchos oficios.'),
    error: simHaz('nr-fr-dicho', 'Error común: «sumo 1 arriba y abajo y da lo mismo: $\\tfrac{1}{3} = \\tfrac{2}{4}$». Mira las barras y cambia **los cortes** hasta que 2 pedazos sí valgan $\\tfrac{1}{3}$.',
      { v: { a: 1, b: 3, n: 2, d: 4, sk: 'carne', ta: 'un tercio', tb: 'con 2 pedazos' }, hasta: c => c.ok, sol: { d: 6 }, predice: { q: 'Si arriba hay 2, ¿qué va abajo?', ops: ['4', '5', '6'], bien: 2, porque: 'Arriba se multiplicó por 2, así que abajo también: 3 · 2 = 6.' } }, 'Equivalentes: multiplicar o dividir, **nunca** sumar o restar.'),
    problema: simHaz('nr-fr-llave', 'Una tuerca mide $\\tfrac{5}{8}$ de **pulgada** y la llave se abre en dieciseisavos. Ábrela hasta que abrace justo la tuerca.',
      { v: { n: 4 }, hasta: c => c.s === 0, sol: { n: 10 }, predice: { q: '¿Qué abertura sirve?', ops: ['5/16', '13/16', '10/16'], bien: 2, porque: 'De 8 a 16 se multiplica por 2: 5/8 = 10/16. Sumar 8 daría 13/16, y quedaría floja.' } }, 'En un taller, $\\tfrac{5}{8}$ y $\\tfrac{10}{16}$ son la misma llave.'),
    final: simMira('nr-fr-local', 'Ya puedes contestarles a los **clientes** de aquella encuesta.', { b: 1, n: 1, e: 1 }, [
      ['Vieron que 3 es menos que 4 y creyeron que un tercio era menos que un cuarto.', {}],
      ['Corta las dos libras en doce pedazos iguales.', { n: 0, e: 0, co: 1 }, `$${T(1, 4)} = ${T(3, 12)} \\qquad ${T(1, 3)} = ${T(4, 12)}$`],
      ['La nueva traía un pedazo más: un doceavo de libra, casi 38 gramos.', { di: 1 }, `$${T(1, 3)} > ${T(1, 4)}$`],
      ['Más carne, mejor sabor y el mismo precio. Y fracasó.', { di: 0 }],
      ['El dueño contó años después que la venció una fracción mal leída.', { n: 1 }],
    ], 'Un tercio es **más** que un cuarto: se reparte entre menos.'),
    cierre: 'Multiplicar o dividir arriba y abajo no cambia la cantidad; para comparar, pedazos del mismo tamaño.',
  });

  // ============================================================================================= 3 · «Take Five», cinco cuartos
  // Una nota de música: t = 1 redonda, 2 blanca, 4 negra, 8 corchea, 16 semicorchea (el número es el de abajo de su fracción).
  const nota = (x, y, t, cls = 'papel') => H.e(x, y, 6, 4.4, cls) + (t < 4 ? H.e(x, y, 3.4, 2.1, 'hueco') : '') + (t > 1 ? H.r(x + 4.4, y - 23, 1.7, 23, cls, 0.8) : '')
    + (t > 4 ? H.p(`M${x + 5} ${y - 23} q9 5 5 14 q0 -6 -5 -8 Z`, cls) : '') + (t > 8 ? H.p(`M${x + 5} ${y - 16} q9 5 5 14 q0 -6 -5 -8 Z`, cls) : '');
  // El cuarteto en el escenario. b: pulsos por compás; on: los que ya sonaron; num: el 5/4 del papel; tr: 3 + 2; di: el disco.
  M['nr-fr-club'] = {
    ...quieta, alto: 186, v: { b: 4, on: 0, luz: 0, num: 0, tr: 0, di: 0 },
    dib(v) {
      const px = i => 74 + i * 48;
      let s = H.noche(186) + H.f(1 - v.di, H.p('M70 0 H110 L150 158 H36 Z', 'velo2') + H.p('M230 0 H270 L308 158 H196 Z', 'velo2'), 'focos') + H.suelo(156, 186, 'barro2') + H.r(0, 153, 340, 5, 'barro');
      s += H.f(1 - v.di, nom(H.persona(112, 160, 0.92, { piel: 1, tela: 2, mano: [-22, -30] }), 'pianista') + H.l(38, 126, 38, 158, 'lin') + H.l(84, 126, 84, 158, 'lin') + H.p('M22 124 V104 Q40 98 54 104 Q68 111 90 109 V124 Z', 'negro') + H.p('M24 103 L78 70 L90 108 Q68 110 54 103 Q40 97 24 103 Z', 'gris2') + H.r(80, 116, 20, 5, 'papel', 1), 'piano');
      s += H.f(1 - v.di, nom(H.persona(184, 150, 0.92, { piel: 2, tela: 1, mano: [20, -44] }), 'baterista') + H.l(206, 112, 220, 100, 'lin') + H.l(150, 104, 150, 158, 'lib fino') + H.l(222, 104, 222, 158, 'lib fino') + H.e(150, 103, 17, 3.4, 'oro') + H.e(222, 103, 17, 3.4, 'oro') + H.r(154, 116, 24, 16, 'rojo2', 4) + H.r(192, 116, 24, 16, 'rojo2', 4) + H.c(185, 141, 19, 'rojo') + H.c(185, 141, 15, 'papel'), 'bateria');
      s += H.f(1 - v.di, nom(H.persona(280, 162, 0.98, { piel: 1, tela: 3, mano: [-15, -36] }), 'saxofonista') + H.p('M273 98 L262 102 L256 136 Q254 146 247 145 Q241 143 242 132 L232 128 Q230 152 246 154 Q260 155 264 138 L269 106 L275 102 Z', 'oro') + [112, 120, 128].map(y => H.c(262.5 - (y - 112) * 0.17, y, 1.8, 'barro2')).join(''), 'saxo');
      s += H.f(v.di, H.c(170, 104, 74, 'negro') + [64, 54, 44].map(r => H.c(170, 104, r, r === 54 ? 'hueco' : 'negro')).join('') + H.c(170, 104, 29, 'oro') + H.c(170, 104, 4, 'hueco') + tinta(170, 94, 'Take', 's') + tinta(170, 122, 'Five', 's'), 'disco');
      s += lista(5, i => H.f((i < 4 ? 1 : c01(v.b - 4)) * (1 - v.di), H.c(px(i), 28, 15, i < v.on - 0.01 ? (v.tr > 0.5 && i > 2 ? 'azul' : 'oro') : 'gris2') + (i < v.on - 0.01 ? tinta(px(i), 33, i + 1, 'b') : H.t(px(i), 33, i + 1, 'b hm')), `pulso${i}`)).join('');
      return s + H.f(v.num, H.r(298, 34, 34, 62, 'papel', 4) + tinta(315, 59, 5, 'B') + tinta(315, 88, 4, 'B'), 'partitura') + H.f(v.tr, H.p('M60 50 V56 H184 V50', 'lio fino') + H.t(122, 72, '3/4', 'b ho') + H.p('M204 50 V56 H280 V50', 'lia fino') + H.t(242, 72, '2/4', 'b ha'), 'grupos');
    },
  };
  // Dos sumandos en fila y, debajo, la misma cinta en D pedazos por entero. L: cuántos enteros caben; nt: con notas encima.
  const SX = 24, SW = 292;
  M['nr-fr-suma'] = {
    alto: 172, v: { a: 1, b: 2, c: 1, d: 8, D: 8, n: 0, L: 1, nt: 1, ver: 1 },
    mandos: { n: { et: 'Cuántos pedazos', min: 0, max: 24, paso: 1, cara: 'h', en: v => [SX + SW * v.n / v.D / v.L, 154], de: (x, y, v) => (x - SX) * v.D * v.L / SW, limita: v => v.n <= v.D * v.L } },
    calc: v => ({ s: Math.sign(R(v.n) * v.b * v.d - (v.a * v.d + v.c * v.b) * v.D) }),
    dib(w) {
      const v = { ...w, a: R(w.a), b: Math.max(1, R(w.b)), c: R(w.c), d: Math.max(1, R(w.d)), D: R(w.D) }, u = SW / v.L, x1 = SX + u * v.a / v.b, x2 = x1 + u * v.c / v.d;
      const p = (x, d, cls, i) => H.r(x + i * u / d + 1, 48, u / d - 2, 34, cls, 6) + H.r(x + i * u / d + 1, 73, u / d - 2, 9, 'velo', 5) + (v.nt > 0.5 ? nota(x + (i + 0.5) * u / d - 2, 40, d, cls) : '');
      return H.noche(172) + H.r(SX, 48, SW, 34, 'hueco', 6) + lista(v.a, i => p(SX, v.b, 'azul', i)).join('') + lista(v.c, i => p(x1, v.d, 'oro', i)).join('') + (v.L > 1 ? H.l(SX + u, 44, SX + u, 140, 'lib pun') : '')
        + H.f(v.ver, pan(SX, 106, SW, 28, v.D * v.L, v.n, 'barra') + H.t(SX, 100, `pedazos de 1/${v.D}`, 's hm', 'start') + H.l(x2, 44, x2, 140, 'lil pun'), 'comun')
        + (v.nt > 0.5 ? '' : H.t(SX + u * v.a / v.b / 2, 40, `${v.a}/${v.b}`, 'b ha') + (v.c ? H.t((x1 + x2) / 2, 40, `${v.c}/${v.d}`, 'b ho') : ''));
    },
    lee: (v, c) => (c.s ? `$${T(R(v.n), v.D)}$` : `$${T(v.a, v.b)} + ${T(v.c, v.d)} = ${T(R(v.n), v.D)}$`),
    dice: (v, c) => (c.s < 0 ? `Van ${R(v.n)}/${v.D}: todavía falta para llegar a la raya.` : c.s ? 'Te pasaste de la raya.' : 'La medida coincide con las dos juntas.'),
  };
  // Dos golpes que se repiten: cada p pasos y cada q pasos.
  M['nr-fr-golpes'] = {
    alto: 164, v: { p: 6, q: 9, k: 0 },
    mandos: { k: { et: 'En qué paso', min: 0, max: 30, paso: 1, cara: 'h', en: v => [20 + v.k * 10, 142], de: x => (x - 20) / 10 } },
    calc: v => ({ a: v.k > 0 && v.k % v.p === 0, b: v.k > 0 && v.k % v.q === 0 }),
    dib: v => H.noche(164) + H.l(20 + v.k * 10, 26, 20 + v.k * 10, 142, 'lil fino') + [[50, v.p, 'azul', 'ha'], [104, v.q, 'oro', 'ho']].map(([y, p, cls, t]) => H.t(12, y - 20, `cada ${p}`, `s ${t}`, 'start') + H.l(20, y, 320, y, 'li') + lista(Math.floor(30 / p) + 1, i => H.c(20 + i * p * 10, y, Math.abs(i * p - v.k) < 0.3 ? 13 : 9.5, cls) + tinta(20 + i * p * 10, y + 4, i * p, 's')).join('')).join(''),
    lee: v => `$${R(v.k)}$`,
    dice: (v, c) => (!v.k ? 'En el 0 suenan los dos, pero ese no cuenta. Sigue a la derecha.' : c.a && c.b ? `En el ${v.k} suenan los dos a la vez.` : c.a ? `En el ${v.k} suena el azul, pero el otro no.` : c.b ? `En el ${v.k} suena el dorado, pero el otro no.` : `En el ${v.k} no hay golpes que coincidan.`),
  };
  // Una cinta de t pedazos de 1/D: lo ocupado (o y p) y lo que se va llenando (n).
  M['nr-fr-falta'] = {
    alto: 154, v: { t: 10, D: 8, o: 3, p: 0, n: 0, to: 'ya sonó', tn: 'falta', nt: 0 },
    mandos: { n: { et: 'Cuántos pedazos faltan', min: 0, max: 20, paso: 1, cara: 'h', en: v => [SX + SW * (v.o + v.p + v.n) / v.t, 104], de: (x, y, v) => (x - SX) * v.t / SW - v.o - v.p, limita: v => v.o + v.p + v.n <= v.t } },
    calc: v => ({ s: v.t - v.o - v.p - v.n }),
    dib(v) {
      const w = SW / v.t, y = 44;
      return H.noche(154) + pan(SX, y, SW, 40, v.t, 0, 'barra') + lista(v.t, i => { const op = c01(v.o + v.p + v.n - i); return H.f(op, H.r(SX + i * w + 1, y, w - 2, 40, i < v.o - 0.01 ? 'azul' : i < v.o + v.p - 0.01 ? 'oro' : 'lima', Math.min(6, w / 3)), `lleno${i}`); }).join('')
        + lista(Math.floor(v.t / v.D) + 1, i => H.l(SX + i * v.D * w, 36, SX + i * v.D * w, 92, 'lib fino') + H.t(SX + i * v.D * w, 30, i, 'b hm')).join('') + H.t(SX, 145, v.to, 's ha', 'start') + H.f(c01(v.n * 5), H.t(316, 146, `${v.tn}: ${R(v.n)}/${v.D}`, 'b hl', 'end'), 'cuanto');
    },
    lee: (v, c) => (c.s ? `$${T(R(v.n), v.D)}$` : `$${T(v.o + v.p, v.D)} + ${T(R(v.n), v.D)} = ${T(v.t, v.D)}$`),
    dice: (v, c) => (c.s ? `Llevas ${R(v.n)}. Todavía hay espacio sin llenar.` : 'Lleno justo, sin que sobre ni falte.'),
  };
  // Un compás de 5/4 con negras (x) y corcheas (y).
  M['nr-fr-compas'] = {
    alto: 176, v: { x: 0, y: 0 },
    mandos: {
      x: { et: 'Negras', min: 0, max: 5, paso: 1, cara: 'h', en: v => [20 + v.x * 60, 118], de: x => (x - 20) / 60, limita: v => 2 * v.x + v.y <= 10 },
      y: { et: 'Corcheas', min: 0, max: 10, paso: 1, cara: 'h', en: v => [20 + v.x * 60 + v.y * 30, 156], de: (x, y, v) => (x - 20 - v.x * 60) / 30, limita: v => 2 * v.x + v.y <= 10 },
    },
    calc: v => ({ t: 2 * v.x + v.y, c: v.x + v.y }),
    dib: (v, K, c) => H.noche(176) + H.r(20, 62, 300, 40, 'hueco', 6) + lista(R(v.x), i => H.r(21 + i * 60, 62, 58, 40, 'azul', 6) + nota(48 + i * 60, 54, 4, 'azul')).join('') + lista(Math.min(R(v.y), 10 - 2 * R(v.x)), i => H.r(21 + v.x * 60 + i * 30, 62, 28, 40, 'oro', 6) + nota(33 + v.x * 60 + i * 30, 54, 8, 'oro')).join('')
      + lista(6, i => H.l(20 + i * 60, 58, 20 + i * 60, 106, 'li')).join('') + H.t(20, 20, `notas: ${R(c.c)}`, 'b ho', 'start') + H.t(320, 20, 'compás de 5/4', 's hm', 'end') + H.l(20 + v.x * 60, 102, 20 + v.x * 60, 118, 'lia fino') + H.l(Math.min(320, 20 + v.x * 60 + v.y * 30), 102, Math.min(320, 20 + v.x * 60 + v.y * 30), 156, 'lio fino'),
    lee: (v, c) => `$${T(v.x, 4)} + ${T(v.y, 8)} = ${T(c.t, 8)}$`,
    dice: (v, c) => (c.t < 10 ? `${c.c === 1 ? 'Va 1 nota' : `Van ${c.c} notas`} y ${c.t === 9 ? 'falta 1 octavo' : `faltan ${10 - c.t} octavos`} para llenar el compás.` : c.c === 7 ? 'Compás lleno, con siete notas.' : `Está lleno, pero con ${c.c} notas.`),
  };
  M['nr-fr-v3'] = hisVueltas([
    () => H.l(60, 24, 60, 172, 'lig') + H.r(62, 28, 200, 56, 'oro') + H.r(62, 84, 200, 28, 'azul') + H.r(62, 112, 200, 28, 'rojo') + tinta(162, 62, '1/2', 'b') + tinta(162, 103, '1/4', 'b') + tinta(162, 131, '1/4', 'b'),
    () => H.r(0, 52, 340, 128, 'agua') + H.p('M128 52 L144 34 L160 42 L176 26 L198 52 Z', 'blanco') + H.p('M112 52 H216 L226 88 L200 130 L170 160 L138 128 L104 92 Z', 'vidrio') + H.p('M170 52 H216 L226 88 L200 130 L170 160 Z', 'velo') + H.t(240, 40, '1/10', 'b hl', 'start') + H.t(240, 112, '9/10', 'b ho', 'start'),
    () => H.p('M60 40 H140 L132 140 H68 Z', 'vidrio') + H.p('M64.2 90 H135.8 L132 140 H68 Z', 'barro') + H.p('M62.2 65 H137.8 L135.8 90 H64.2 Z', 'oro') + H.l(64, 90, 82, 90, 'lig') + H.l(62, 65, 80, 65, 'lig') + H.t(156, 122, '1/2 taza de harina', 'ho', 'start') + H.t(156, 82, '1/4 de azúcar', 'ho', 'start') + H.t(156, 52, 'llega a 3/4', 'hl', 'start'),
    () => tajada(100, 90, 64, 0, 120, 'agua') + tajada(100, 90, 64, 120, 210, 'verde') + tajada(100, 90, 64, 210, 360, 'oro') + H.p('M124 62 a13 13 0 1 0 12 20 a11 11 0 0 1 -12 -20 Z', 'luna') + H.t(182, 66, '1/3 dormir: 8 horas', 'ha', 'start') + H.t(182, 92, '1/4 estudiar: 6 horas', 'hl', 'start') + H.t(182, 118, '5/12 libres: 10 horas', 'ho', 'start'),
  ]);

  xpNarra('ari-fracciones-3', {
    historia: simMira('nr-fr-club', 'Esta es la historia de un ritmo **raro** que nadie esperaba oír en la radio.', {}, [
      ['Nueva York, 1959. Casi todo el jazz cuenta de a cuatro: uno, dos, tres, cuatro.', { on: 4 }],
      ['Joe Morello, el baterista de un cuarteto, quiere algo menos común.', { on: 0 }],
      ['Pide una pieza de cinco pulsos. La escribe Paul Desmond, el saxofonista.', { b: 5, on: 5 }],
      ['En la partitura, ese compás se anota con dos números: un 5 y un 4.', { num: 1 }],
      ['¿Cómo se llenan justo cinco cuartos, con notas largas y cortas?', { num: 1, on: 2 }],
    ], 'Cada nota dura una **fracción**. Llenar un compás es **sumar** fracciones.'),
    recuerda: xpLazo('ari-fracciones-2', simHaz('nr-fr-onzas', 'La **redonda** es el entero. La **negra** dura $\\tfrac{1}{4}$ de ella y la semicorchea, $\\tfrac{1}{16}$. Pon abajo las semicorcheas que duran una negra.',
      { v: { a: 1, b: 4, e: 16, n: 0, sk: 'barra', ta: 'una negra', tb: 'en semicorcheas' }, hasta: c => c.s === 0, sol: { n: 4 }, predice: { q: '¿Cuántas semicorcheas son?', ops: ['4', '12', '16'], bien: 0, porque: 'De 4 a 16 se multiplica por 4, así que arriba también: 1/4 = 4/16.' } }, 'Equivalentes: la misma duración, partida en notas más cortas.')),
    ideas: [
      ['Pedazos iguales se cuentan', ['fr-junta'],
        simMira('nr-fr-suma', 'La **corchea** dura $\\tfrac{1}{8}$. Suenan tres y luego otras dos.', { a: 3, b: 8, c: 0, d: 8, D: 8, n: 0, ver: 0 }, [
          ['Tres corcheas son tres octavos.', {}, `$${T(3, 8)}$`],
          ['Suenan dos más. Todas duran lo mismo.', { c: 2 }, `$${T(3, 8)} + ${T(2, 8)}$`],
          ['Entonces basta con contar: cinco octavos.', { ver: 1, n: 5 }, `$${T(3, 8)} + ${T(2, 8)} = ${T(5, 8)}$`],
          ['El 8 no se suma: dice de qué tamaño es cada pedazo, y eso no cambió.', {}],
          ['Restar es igual: a siete octavos les quitas dos y quedan cinco.', { a: 7, c: 0 }, `$${T(7, 8)} - ${T(2, 8)} = ${T(5, 8)}$`],
        ], 'Mismo tamaño: se cuentan los de **arriba**.'),
        simHaz('nr-fr-suma', 'Ahora suenan **7** octavos y después **4** más. Mide cuánto dura todo.',
          { v: { a: 7, b: 8, c: 4, d: 8, D: 8, L: 2, n: 0 }, hasta: c => c.s === 0, sol: { n: 11 }, predice: { q: '¿Cuánto dura?', ops: ['11/16', '11/8', '3/8'], bien: 1, porque: 'Son 7 + 4 = 11 octavos. Pasó de un entero: 11/8 = 1 y 3/8.' } }, 'La suma puede pasar de **1**: $\\tfrac{11}{8} = 1\\,\\tfrac{3}{8}$.')],
      ['Primero, el mismo tamaño', ['fr-comun', 'fr-suma-arma'],
        simMira('nr-fr-suma', '¿Y si las notas duran **distinto**? Una blanca, $\\tfrac{1}{2}$, y una corchea, $\\tfrac{1}{8}$.', { a: 1, b: 2, c: 1, d: 8, D: 8, n: 0, ver: 0 }, [
          ['Son dos notas, pero no son «dos» de nada: sus tamaños no se parecen.', {}],
          ['Corta la blanca en octavos. Una mitad son cuatro octavos.', { ver: 1, n: 4 }, `$${T(1, 2)} = ${T(4, 8)}$`],
          ['Ahora todo está en octavos, y se cuenta.', { n: 5 }, `$${T(4, 8)} + ${T(1, 8)} = ${T(5, 8)}$`],
          ['A ese 8 se le llama denominador común.', {}, `$${T(1, 2)} + ${T(1, 8)} = ${T(5, 8)}$`],
        ], 'Distinto tamaño: primero **iguala** los de abajo.'),
        xpLazo('ari-divisibilidad-5', simHaz('nr-fr-golpes', 'Para sumar $\\tfrac{1}{6}$ y $\\tfrac{2}{9}$ sirve un número que esté en las dos filas. Lleva **la raya** al primero, sin contar el 0.',
          { hasta: (c, v) => c.a && c.b && v.k === 18, sol: { k: 18 }, predice: { q: '¿Cuál es el primero?', ops: ['15', '54', '18'], bien: 2, porque: 'Es el mínimo común múltiplo: 6 · 3 y 9 · 2. El 54 también sirve, pero es más grande.' } }, 'El denominador común más pequeño es el **mínimo común múltiplo**.')),
        simMira('nr-fr-suma', 'Con dieciochoavos ya se puede terminar esa **suma**.', { a: 1, b: 6, c: 2, d: 9, D: 18, n: 0, nt: 0, ver: 0 }, [
          ['Un sexto y dos novenos, uno detrás del otro.', {}, `$${T(1, 6)} + ${T(2, 9)}$`],
          ['De 6 a 18 se multiplica por 3: son tres dieciochoavos.', { ver: 1, n: 3 }, `$${T(1, 6)} = ${T(3, 18)}$`],
          ['De 9 a 18, por 2: son cuatro.', { n: 7 }, `$${T(2, 9)} = ${T(4, 18)}$`],
          ['Tres y cuatro, siete. Listo.', {}, `$${T(3, 18)} + ${T(4, 18)} = ${T(7, 18)}$`],
        ], 'Busca el múltiplo común, amplifica y suma.'),
        simHaz('nr-fr-suma', 'Una negra, $\\tfrac{1}{4}$, y **tres semicorcheas**, $\\tfrac{3}{16}$. Mide cuánto duran juntas.',
          { v: { a: 1, b: 4, c: 3, d: 16, D: 16, n: 0 }, hasta: c => c.s === 0, sol: { n: 7 }, predice: { q: '¿Cuánto suman?', ops: ['4/20', '4/16', '7/16'], bien: 2, porque: 'La negra son 4 semicorcheas: 4/16 + 3/16 = 7/16.' } }, 'Si un denominador es múltiplo del otro, ese ya sirve.')],
      ['Lo que falta', ['resta-falta'],
        simMira('nr-fr-falta', 'Un compás de $\\tfrac{5}{4}$ ya empezó. ¿Cuánto **falta** para terminarlo?', { t: 5, D: 4, o: 0, n: 0, to: '' }, [
          ['Cinco cuartos: un entero y un cuarto más.', {}, `$${T(5, 4)} = 1\\,${T(1, 4)}$`],
          ['Ya sonaron tres octavos. Entonces hay que ver todo en octavos.', { t: 10, D: 8, o: 3, to: 'ya sonó: 3/8' }, `$${T(5, 4)} = ${T(10, 8)}$`],
          ['Lo que falta es una resta: el total menos lo que sonó.', { n: 7 }, `$${T(10, 8)} - ${T(3, 8)} = ${T(7, 8)}$`],
          ['Se comprueba sumando: lo que sonó y lo que falta dan el total.', {}, `$${T(3, 8)} + ${T(7, 8)} = ${T(10, 8)}$`],
        ], '**Restar** dice cuánto falta o cuánto se usó.'),
        simHaz('nr-fr-falta', 'De este compás de $\\tfrac{5}{4}$ ya sonó una blanca, $\\tfrac{1}{2}$. **Llena** el resto con octavos.',
          { v: { t: 10, D: 8, o: 4, n: 0, to: 'ya sonó: 1/2' }, hasta: c => c.s === 0, sol: { n: 6 }, predice: { q: '¿Cuánto falta?', ops: ['4/2', '6/8', '6/4'], bien: 1, porque: '5/4 son 10/8 y 1/2 son 4/8. Faltan 6 octavos.' } }, '$\\tfrac{5}{4} - \\tfrac{1}{2} = \\tfrac{10}{8} - \\tfrac{4}{8} = \\tfrac{6}{8}$')],
      ['Con números mixtos', ['fr-cinta'],
        simMira('nr-fr-unidades', 'El cuarteto **ensaya** el lunes $1\\,\\tfrac{3}{4}$ horas y el martes $1\\,\\tfrac{2}{4}$.', { d: 4, a: 0, n: 0, sk: 'barra', uno: 'hora', son: 'horas' }, [
          ['El lunes: una hora y tres cuartos. En cuartos son siete.', { a: 7, n: 7 }, `$1\\,${T(3, 4)} = ${T(7, 4)}$`],
          ['El martes son seis cuartos más.', { n: 13 }, `$1\\,${T(2, 4)} = ${T(6, 4)}$`],
          ['Trece cuartos en total.', {}, `$${T(7, 4)} + ${T(6, 4)} = ${T(13, 4)}$`],
          ['Son tres horas completas y un cuarto.', { mix: 1 }, `$${T(13, 4)} = 3\\,${T(1, 4)}$`],
        ], 'Mixtos: pásalos a **impropias** y suma.'),
        simHaz('nr-fr-unidades', 'El miércoles ensayan $1\\,\\tfrac{1}{3}$ horas y el jueves $1\\,\\tfrac{1}{3}$ más. Agrega **los tercios** del jueves a los del miércoles.',
          { v: { d: 3, a: 4, n: 4, sk: 'barra', uno: 'hora', son: 'horas' }, hasta: (c, v) => v.n === 8, sol: { n: 8 }, predice: { q: '¿Cuántas horas van?', ops: ['2 y 2/3', '2 y 2/6', '3 y 1/3'], bien: 0, porque: 'Son 4/3 + 4/3 = 8/3, que hacen 2 horas y 2/3.' } }, 'Enteros con enteros y pedazos con pedazos del mismo tamaño.')],
      ['Llenar justo', ['fr-suman-uno', 'piezas-exactas'],
        simMira('nr-fr-suma', '¿Cuándo una suma completa **un entero**?', { a: 5, b: 8, c: 0, d: 8, D: 8, n: 5 }, [
          ['Cinco octavos: faltan tres para llegar a ocho.', {}, `$${T(5, 8)}$`],
          ['Con tres octavos se llena.', { c: 3, n: 8 }, `$${T(5, 8)} + ${T(3, 8)} = ${T(8, 8)} = 1$`],
          ['Una blanca y tres corcheas no alcanzan: siete octavos.', { a: 1, b: 2, n: 7 }, `$${T(1, 2)} + ${T(3, 8)} = ${T(7, 8)} < 1$`],
          ['Dos tercios y media se pasan: siete sextos.', { a: 2, b: 3, c: 1, d: 2, D: 6, n: 7, L: 2, nt: 0 }, `$${T(2, 3)} + ${T(1, 2)} = ${T(7, 6)} > 1$`],
        ], 'Suma **1** si arriba y abajo son iguales.'),
        xpLazo('ari-operar-2', simHaz('nr-fr-compas', 'Llena el compás de $\\tfrac{5}{4}$ con **7 notas**: unas negras, de $\\tfrac{1}{4}$, y otras corcheas, de $\\tfrac{1}{8}$.',
          { hasta: c => c.t === 10 && c.c === 7, sol: { x: 3, y: 4 }, predice: { q: 'Cinco negras lo llenan. ¿Cómo caben más?', ops: ['con más negras', 'con corcheas', 'no se puede'], bien: 1, porque: 'Una negra deja sitio a dos corcheas y suma una nota: 3 negras y 4 corcheas.' } }, '$\\tfrac{3}{4} + \\tfrac{4}{8} = \\tfrac{6}{8} + \\tfrac{4}{8} = \\tfrac{10}{8}$')),
        xpHaz('casillas', 'Primero estima: ¿llega a **1**, se pasa o no alcanza? Luego pon cada resultado.',
          { filas: [{ tex: `$${T(3, 7)} + ${T(4, 7)}$`, r: '1' }, { tex: `$${T(2, 7)} + ${T(1, 3)}$`, r: '13/21' }, { tex: `$${T(5, 6)} + ${T(1, 2)}$`, r: '4/3' }], fichas: ['4/3', '13/21', '1', '3/10', '7/14'], pista: 'Dos fracciones menores que la mitad no llegan a 1.' }, 'La **mitad** sirve para estimar una suma.')],
    ],
    aparece: simMira('nr-fr-v3', 'Pedazos que **completan** algo hay en todas partes.', {}, [
      ['La bandera de Colombia: media amarilla, un cuarto azul y un cuarto roja.', {}, `$${T(1, 2)} + ${T(1, 4)} + ${T(1, 4)} = 1$`],
      ['Un iceberg flota con cerca de un décimo afuera. Lo demás va hundido.', { s: 1 }, `$1 - ${T(1, 10)} = ${T(9, 10)}$`],
      ['En la cocina se suman tazas: media de harina y un cuarto de azúcar.', { s: 2 }, `$${T(1, 2)} + ${T(1, 4)} = ${T(3, 4)}$`],
      ['Y el día: si duermes ocho horas y estudias seis, te quedan diez.', { s: 3 }, `$${T(1, 3)} + ${T(1, 4)} = ${T(7, 12)}$`],
    ], 'Sumar para juntar; restar para saber lo que queda.'),
    error: simHaz('nr-fr-dicho', 'Error común: «dos negras suman $\\tfrac{1}{4} + \\tfrac{1}{4} = \\tfrac{2}{8}$». Mira cuánto duran arriba y corrige **los cortes** de abajo.',
      { v: { a: 2, b: 4, n: 2, d: 8, sk: 'barra', ta: 'dos negras', tb: 'lo que dijo' }, hasta: c => c.ok, sol: { d: 4 }, predice: { q: 'Con 2/8, la suma queda…', ops: ['como una negra', 'bien', 'más larga'], bien: 0, porque: '2/8 es lo mismo que 1/4: como si la segunda negra no hubiera sonado.' } }, 'Los de abajo **no** se suman: dicen el tamaño.'),
    problema: simHaz('nr-fr-falta', 'Alquilan el estudio por **3 horas**. Afinar tomó $\\tfrac{1}{2}$ hora y grabar, $1\\,\\tfrac{1}{3}$. ¿Cuánto tiempo queda? Llénalo en sextos.',
      { v: { t: 18, D: 6, o: 3, p: 8, n: 0, to: 'afinar y grabar', tn: 'queda' }, hasta: c => c.s === 0, sol: { n: 7 }, predice: { q: '¿Cuánto queda?', ops: ['1 y 1/6', '1 y 2/5', '1 y 5/6'], bien: 0, porque: 'Se usaron 3/6 + 8/6 = 11/6. De 18/6 quedan 7/6, que es 1 hora y 1/6: 70 minutos.' } }, '$3 - \\tfrac{1}{2} - 1\\,\\tfrac{1}{3} = \\tfrac{18}{6} - \\tfrac{11}{6} = \\tfrac{7}{6}$'),
    final: simMira('nr-fr-club', 'Volvamos al estudio, en **1959**. Ya sabes leer ese 5 sobre 4.', { b: 5, num: 1 }, [
      ['Cada compás son cinco negras: un entero y un cuarto.', { on: 5 }, `$${T(5, 4)} = 1\\,${T(1, 4)}$`],
      ['Una forma de contarlo es tres y dos. La suma da justo.', { tr: 1 }, `$${T(3, 4)} + ${T(2, 4)} = ${T(5, 4)}$`],
      ['Desmond creía que solo serviría de excusa para un solo de batería.', { tr: 0, on: 0 }],
      ['Y pasó lo contrario: es uno de los discos de jazz más vendidos.', { di: 1, num: 0 }],
      ['Se llama «Take Five»: toma cinco. Búscala y cuenta los pulsos.', { di: 0.99 }],
    ], 'Cinco cuartos: la suma que hizo famoso a un ritmo.'),
    cierre: 'Para sumar o restar, primero pedazos del mismo tamaño; después se cuentan los de arriba.',
  });

  // ============================================================================================= 4 · las arvejas de Mendel
  // Una arveja lisa (o arrugada, con ar) de radio r.
  const arveja = (x, y, r, ar, cls = ar ? 'oro' : 'verde') => (ar ? H.p(lista(12, i => { const a = i * Math.PI / 6, q = i % 2 ? r * 0.8 : r * 1.06; return `${i ? 'L' : 'M'}${R((x + q * Math.cos(a)) * 10) / 10} ${R((y + q * Math.sin(a)) * 10) / 10}`; }).join(' ') + ' Z', cls) + H.p(`M${x - r * 0.5} ${y - r * 0.1} q${r * 0.4} ${-r * 0.5} ${r * 0.9} ${-r * 0.1}`, 'lin fino') + H.p(`M${x - r * 0.4} ${y + r * 0.4} q${r * 0.4} ${-r * 0.3} ${r * 0.8} 0`, 'lin fino')
    : H.c(x, y, r, cls) + H.c(x - r * 0.3, y - r * 0.35, r * 0.28, 'velo2'));
  // Una mata de arveja trepando por su estaca.
  const mata = (x, y, s, k) => nom(H.g(x, y, s, H.r(-1.5, -92, 3, 92, 'tronco') + H.p('M0 0 Q12 -14 0 -28 T0 -56 T0 -86', 'lil') + [[-1, -20], [1, -34], [-1, -50], [1, -64], [-1, -78]].map(([d, h]) => H.e(d * 9, h, 8, 5, 'hoja')).join('')
    + H.p('M8 -48 Q24 -50 26 -34 Q16 -32 8 -48 Z', 'verde') + H.p('M-8 -62 Q-24 -62 -26 -46 Q-16 -46 -8 -62 Z', 'verde') + H.c(-5, -88, 4.5, 'papel') + H.c(2, -91, 4.5, 'papel')), k);
  // ge: el huerto; cr: el cruce; h1: hijas; n2: nietas; cu: el cuadro; oc: las que esconden lo arrugado.
  M['nr-fr-huerta'] = {
    ...quieta, alto: 186, v: { ge: 1, cr: 0, h1: 0, n2: 0, cu: 0, oc: 0 },
    dib(v) {
      let s = H.noche(186) + H.f(v.ge, H.r(14, 60, 120, 82, 'gris2') + H.p('M8 60 L74 26 L140 60 Z', 'barro2') + [34, 66, 98].map(x => H.r(x, 80, 16, 30, 'oro', 8)).join('') + H.r(70, 10, 5, 22, 'gris') + H.r(63, 16, 19, 5, 'gris'), 'convento') + H.suelo(142, 186, 'hoja');
      s += H.f(v.ge, [178, 224, 306].map((x, i) => mata(x, 156, 0.95, `mata${i}`)).join('') + nom(H.persona(262, 170, 1.05, { piel: 1, tela: 1, mano: [-22, -46] }), 'mendel'), 'jardin');
      s += H.f(v.cr, arveja(96, 78, 26) + arveja(244, 78, 26, true) + H.t(170, 88, '×', 'B hm') + H.t(96, 128, 'siempre lisa', 's hl') + H.t(244, 128, 'siempre arrugada', 's ho'), 'cruce');
      s += H.f(v.h1, lista(8, i => arveja(58 + i * 32, 78, 14)).join('') + H.t(170, 124, 'todas lisas', 'b hl'), 'hijas');
      s += H.f(v.n2, lista(24, i => { const ar = i % 4 === 3; return arveja(44 + (i % 12) * 23, 56 + (i / 12 | 0) * 28, 10.5, ar, ar ? 'oro' : i % 4 && v.oc > 0.5 ? 'agua' : 'verde'); }).join('') + H.f(1 - v.oc, H.t(110, 128, 'lisas: 5474', 'b hl') + H.t(250, 128, 'arrugadas: 1850', 'ho'), 'cuentas') + H.f(v.oc, H.t(170, 122, 'azules: lisas que esconden', 'ha') + H.t(170, 138, 'lo arrugado', 'ha'), 'ocultas'), 'nietas');
      return s + H.f(v.cu, lista(4, i => { const x = 118 + (i % 2) * 54, y = 34 + (i / 2 | 0) * 54; return H.r(x, y, 52, 52, i === 3 ? 'hueco' : 'cielo', 6) + arveja(x + 26, y + 26, 16, i === 3, i === 3 ? 'oro' : i ? 'agua' : 'verde'); }).join('') + H.t(144, 24, 'lisa', 's hl') + H.t(198, 24, 'arrugada', 's ho') + H.t(108, 64, 'lisa', 's hl', 'end') + H.t(108, 118, 'arrugada', 's ho', 'end'), 'cuadro');
    },
  };
  // Vainas de 9 arvejas, una encima de otra.
  const vaina = (x, y, w, n, r) => H.r(x, y - r - 5, w, 2 * r + 10, 'hoja', r + 5) + H.p(`M${x + 4} ${y} q-14 -4 -16 -12 q12 0 18 6 Z`, 'verde') + H.r(x + 5, y - r - 1, w - 10, 2 * r + 2, 'hoja2', r) + lista(n, i => arveja(x + 6 + (i + 0.5) * (w - 12) / n, y, r)).join('');
  M['nr-fr-vainas'] = {
    alto: 180, v: { k: 1, n: 9 },
    mandos: { k: { et: 'Cuántas vainas', min: 1, max: 6, paso: 1, cara: 'v', en: v => [316, 8 + v.k * 26], de: (x, y) => (y - 8) / 26 } },
    calc: v => ({ t: v.k * v.n }),
    dib: (v, K, c) => H.noche(180) + lista(6, i => H.f(c01(v.k - i), vaina(34, 21 + i * 26, 250, v.n, 7.5), `vaina${i}`)).join('') + H.t(170, 175, `${R(v.k)} ${R(v.k) === 1 ? 'vaina' : 'vainas'}, ${R(c.t)} arvejas`, 'ho'),
    lee: (v, c) => `$${v.k} \\cdot ${v.n} = ${c.t}$`,
    dice: (v, c) => `Cada vaina que agregas suma ${v.n} arvejas: van ${c.t}.`,
  };
  // k surcos; cada uno gasta a/d de saco.
  M['nr-fr-tandas'] = {
    alto: 150, v: { a: 2, d: 3, k: 0 },
    mandos: { k: { et: 'Cuántos surcos', min: 0, max: 6, paso: 1, cara: 'h', en: v => [UX(v.k * v.a, v.d), 108], limita: v => v.k * v.a <= 4 * v.d,
      de: (x, y, v) => { const t = (x - 14) / 78, q = Math.max(0, Math.min(3, Math.floor(t))); return (q + Math.min(1, (t - q) * 78 / 72)) * v.d / v.a; } } },
    calc: v => ({ n: R(v.k) * v.a }),
    dib: v => H.noche(150) + lista(4, q => H.p(`M${24 + q * 78} 40 Q${50 + q * 78} 32 ${76 + q * 78} 40 L${84 + q * 78} 48 H${16 + q * 78} Z`, 'barro2') + pan(14 + q * 78, 48, 72, 44, v.d, 0, 'surco') + lista(v.d, i => H.f(c01(v.k * v.a - q * v.d - i), H.r(15 + q * 78 + i * 72 / v.d, 48, 72 / v.d - 2, 44, Math.floor((q * v.d + i) / v.a) % 2 ? 'oro' : 'azul', 5), `s${q}${i}`)).join('') + H.t(50 + q * 78, 26, q + 1, 's hm')).join('') + H.t(320, 138, `surcos: ${R(v.k)}`, 'b ho', 'end'),
    lee: (v, c) => { const e = Math.floor(c.n / v.d), s = c.n % v.d; return `$${R(v.k)} \\cdot ${T(v.a, v.d)} = ${T(c.n, v.d)}${e && s ? ` = ${e}\\,${T(s, v.d)}` : ''}$`; },
    dice: (v, c) => (v.k ? `Con ${R(v.k)} ${R(v.k) === 1 ? 'surco' : 'surcos'} van ${c.n} pedazos de 1/${v.d} de saco.` : 'Arrastra: cada paso abona un surco más.'),
  };
  // Un lote: a de b columnas sembradas y, de ellas, c de d filas en flor.
  const CX = 26, CY = 20, CW = 284, CH = 112;
  M['nr-fr-lote'] = {
    alto: 172, v: { a: 4, b: 5, c: 0, d: 3, to: 1, que: 'en flor' },
    mandos: {
      c: { et: 'Cuántas franjas', min: 0, max: 6, paso: 1, cara: 'v', en: v => [CX + CW * v.a / v.b, CY + CH * v.c / v.d], de: (x, y, v) => (y - CY) * v.d / CH, limita: v => v.c <= v.d },
      d: { et: 'En cuántas franjas', min: 1, max: 6, paso: 1, cara: 'v', en: v => [326, CY + CH / v.d], de: (x, y) => CH / Math.max(1, y - CY) },
    },
    calc: v => ({ n: v.a * R(v.c), t: v.b * R(v.d) }),
    dib(v, K, c) {
      const d = Math.max(1, R(v.d)), w = CW / v.b, h = CH / d;
      return H.noche(172) + lista(v.b * d, i => { const x = i % v.b, y = i / v.b | 0, on = x < v.a - 0.01, fl = on && y < v.c - 0.01; return H.r(CX + x * w + 1, CY + y * h + 1, w - 2, h - 2, fl ? 'oro' : on ? 'verde' : 'tronco', 4) + (fl ? H.c(CX + (x + 0.5) * w, CY + (y + 0.5) * h, Math.min(w, h) * 0.2, 'blanco') : ''); }).join('')
        + H.f(v.to, H.t(CX, 158, `${v.que}: ${c.n}`, 'ho', 'start') + H.t(CX + CW, 158, `todo el lote: ${c.t}`, 'hm', 'end'), 'conteo');
    },
    lee: (v, c) => `$${T(R(v.c), R(v.d))} \\cdot ${T(v.a, v.b)} = ${T(c.n, c.t)}$`,
    dice: (v, c) => (c.n ? `Son ${c.n} cuadros de los ${c.t} del lote completo.` : 'Verde: lo sembrado. Baja la franja para escoger una parte de eso.'),
  };
  // Cuántas veces cabe s en t (todo en pedazos de 1/D).
  M['nr-fr-cabe'] = {
    alto: 172, v: { t: 6, D: 3, s: 1, k: 0, ta: '' },
    mandos: { k: { et: 'Cuántas veces', min: 0, max: 8, paso: 0.5, cara: 'h', en: v => [SX + SW * v.k * v.s / v.t, 134], de: (x, y, v) => (x - SX) * v.t / SW / v.s, limita: v => v.k * v.s <= v.t + 0.01 } },
    calc: v => ({ s: v.t - v.k * v.s }),
    dib(q) {
      const v = { ...q, k: Math.min(q.k, q.t / q.s) }, w = SW / v.t, u = w * v.s;
      return H.noche(172) + pan(SX, 34, SW, 32, v.t, 0, 'surco') + lista(Math.floor(v.t / v.D) + 1, i => H.l(SX + i * v.D * w, 28, SX + i * v.D * w, 70, 'lib fino') + H.t(SX + i * v.D * w, 22, i, 's hm')).join('')
        + lista(Math.ceil(v.k - 0.01), i => { const p = c01(v.k - i); return H.r(SX + i * u + 1, 76, Math.max(1, u * p - 2), 34, i % 2 ? 'oro' : 'verde', 7) + (p > 0.98 ? tinta(SX + (i + 0.5) * u, 98, i + 1, 'b') : p > 0.48 && p < 0.52 ? tinta(SX + (i + 0.25) * u, 98, '½', 'b') : ''); }).join('') + H.l(SX + v.k * u, 30, SX + v.k * u, 116, 'lil pun') + H.t(316, 165, v.ta, 's hm', 'end');
    },
    lee: v => `$${v.k % 1 ? `${Math.floor(v.k) || ''}\\,${T(1, 2)}` : v.k} \\text{ ${v.k === 1 || v.k === 0.5 ? 'vez' : 'veces'}}$`,
    dice: (v, c) => (c.s > 0.01 ? 'Todavía queda espacio. Sigue poniendo.' : 'Se llenó justo: ya sabes cuántas veces cabe.'),
  };
  // Una mata de 10 cm que se multiplica por n/5.
  M['nr-fr-estira'] = {
    alto: 172, v: { n: 10, d: 5, b: 10 },
    mandos: { n: { et: 'Por cuánto se multiplica', min: 1, max: 10, paso: 1, cara: 'v', en: v => [286, 150 - 13 * v.n], de: (x, y) => (150 - y) / 13 } },
    calc: v => ({ r: v.b * v.n / v.d }),
    dib(v, K, c) {
      const planta = (x, h, k) => H.f(1, H.r(x - 2, 150 - h, 4, h, 'verde', 2) + lista(Math.floor(h / 16), i => H.e(x + (i % 2 ? 11 : -11), 150 - 10 - i * 16, 10, 5, 'hoja')).join('') + H.c(x, 150 - h, 6, 'papel') + H.c(x, 150 - h, 2.6, 'oro'), k);
      return H.noche(172) + H.suelo(150, 172, 'tronco') + H.l(60, 85, 300, 85, 'lia pun') + H.t(58, 80, '10 cm', 's ha', 'start') + planta(110, 65, 'antes') + planta(230, 13 * v.n, 'despues') + H.l(236, 150 - 13 * v.n, 286, 150 - 13 * v.n, 'lil fino') + H.t(110, 166, 'antes', 's') + H.t(230, 166, `${R(c.r)} cm`, 'ho') + H.t(20, 26, `× ${R(v.n)}/${v.d}`, 'b hl', 'start');
    },
    lee: (v, c) => `$10 \\cdot ${T(R(v.n), v.d)} = ${R(c.r)}$`,
    dice: (v, c) => (v.n > v.d ? 'Multiplicas por más de 1: la mata crece.' : v.n === v.d ? 'Multiplicas por 1: queda igual.' : 'Multiplicas por menos de 1: la mata queda más baja.'),
  };
  M['nr-fr-v4'] = hisVueltas([
    () => [[22, 124, 88, 1], [166, 62, 88, 2], [248, 62, 44, 4]].map(([x, w, h, n]) => H.r(x, 90 - h / 2, w, h, 'papel', 2) + H.l(x + w / 2, 90 - h / 2, x + w / 2, 90 + h / 2, 'lig pun') + H.t(x + w / 2, 160, n === 1 ? 'la hoja' : `1/${n}`, 'b ho')).join('') + H.t(327, 96, '…', 'b hm'),
    () => H.p('M52 62 H136 L128 144 H60 Z', 'papel') + H.p('M136 76 q28 2 22 26 q-6 20 -27 18', 'lib grueso') + H.p('M56.8 94 H131.2 L128 144 H60 Z', 'barro2') + H.p('M78 50 q-8 -12 0 -22 M100 50 q-8 -12 0 -22', 'lib fino') + [[196, 88], [232, 44], [268, 22], [304, 11]].map(([x, h], i) => H.r(x - 12, 144 - h, 24, h, 'oro', 3) + H.t(x, 164, ['0 h', '5 h', '10 h', '15 h'][i], 's hm')).join(''),
    () => H.p('M44 36 H124 L116 142 H52 Z', 'vidrio') + H.p('M46.3 66 H121.7 L116 142 H52 Z', 'papel') + H.p('M212 36 H292 L284 142 H220 Z', 'vidrio') + H.p('M217.2 105 H286.8 L284 142 H220 Z', 'papel') + H.l(138, 90, 196, 90, 'lil') + H.p('M192 82 L206 90 L192 98 Z', 'lima') + H.t(168, 78, 'la mitad', 's hl') + H.t(84, 164, '3/4 de taza', 'ho') + H.t(252, 164, '3/8 de taza', 'ho'),
    () => H.p('M34 60 Q34 46 46 44 V26 H62 V44 Q74 46 74 60 V146 H34 Z', 'azul') + H.r(34, 82, 40, 34, 'papel') + tinta(54, 104, '2 L', 'b') + lista(10, i => H.p(`M${100 + (i % 5) * 44} ${40 + (i / 5 | 0) * 58} h30 l-4 40 h-22 Z`, 'vidrio') + H.p(`M${101 + (i % 5) * 44} ${50 + (i / 5 | 0) * 58} h28 l-3 30 h-22 Z`, 'agua')).join('') + H.t(206, 166, '10 vasos de 1/5 de litro', 'ho'),
  ]);

  xpNarra('ari-fracciones-4', {
    historia: simMira('nr-fr-huerta', 'Esta es la historia de un **monje** que contaba arvejas, y de una fracción que se repetía.', {}, [
      ['Hacia 1860, Gregor Mendel cultiva miles de arvejas en el huerto de su convento.', {}],
      ['Cruza plantas de arveja lisa con plantas de arveja arrugada.', { ge: 0, cr: 1 }],
      ['Las hijas salen todas lisas. Lo arrugado parece haberse perdido.', { cr: 0, h1: 1 }],
      ['Pero en las nietas vuelve: 5474 lisas y 1850 arrugadas.', { h1: 0, n2: 1 }],
      ['Casi exactamente una de cada cuatro. ¿De dónde sale ese cuarto?', { n2: 0.99 }, `$${T(1850, 7324)} \\approx ${T(1, 4)}$`],
    ], 'La respuesta es una **multiplicación** de fracciones.'),
    recuerda: xpLazo('ari-operar-3', simHaz('nr-fr-vainas', 'Cada vaina de esta mata trae **9 arvejas**. Agrega vainas hasta tener 45.',
      { v: { k: 1, n: 9 }, hasta: c => c.t === 45, sol: { k: 5 }, predice: { q: '¿Cuántas vainas son?', ops: ['5', '36', '9'], bien: 0, porque: '5 · 9 = 45: multiplicar es repetir el mismo grupo.' } }, 'Multiplicar: tantas veces el mismo grupo.')),
    ideas: [
      ['Varias veces un pedazo', ['fr-veces'],
        simMira('nr-fr-tandas', 'Cada surco gasta $\\tfrac{2}{3}$ de **saco** de abono.', { a: 2, d: 3, k: 0 }, [
          ['Un surco: dos pedazos de un tercio.', { k: 1 }, `$${T(2, 3)}$`],
          ['Dos surcos: cuatro tercios. Ya se abrió el segundo saco.', { k: 2 }, `$2 \\cdot ${T(2, 3)} = ${T(4, 3)}$`],
          ['Cinco surcos: diez tercios.', { k: 5 }, `$5 \\cdot ${T(2, 3)} = ${T(10, 3)} = 3\\,${T(1, 3)}$`],
          ['Solo se multiplica arriba: hay más pedazos, pero del mismo tamaño.', {}],
        ], 'Entero por fracción: se multiplica **arriba**.'),
        simHaz('nr-fr-tandas', 'Otro abono rinde más: cada surco gasta $\\tfrac{3}{8}$ de saco. Abona **seis surcos**.',
          { v: { a: 3, d: 8, k: 0 }, hasta: (c, v) => v.k === 6, sol: { k: 6 }, predice: { q: '¿Cuántos sacos se gastan?', ops: ['2 y 1/4', '18/48', '6 y 3/8'], bien: 0, porque: 'Son 6 · 3 = 18 octavos: 2 sacos y 2/8, que es 1/4. El 8 no se multiplica.' } }, '$6 \\cdot \\tfrac{3}{8} = \\tfrac{18}{8} = 2\\,\\tfrac{1}{4}$')],
      ['La parte de una parte', ['parte-de-parte'],
        simMira('nr-fr-lote', 'En un huerto como el de Mendel se siembran $\\tfrac{2}{3}$ de un **lote**. La mitad de eso ya tiene flores.', { a: 2, b: 3, c: 0, d: 1, to: 0 }, [
          ['Verde: lo sembrado, dos de tres columnas.', {}, `$${T(2, 3)}$`],
          ['Corta el lote en dos franjas y toma una, solo de lo verde.', { d: 2, c: 1 }, `$${T(1, 2)} \\text{ de } ${T(2, 3)}$`],
          ['Hay dos cuadros con flor. El lote entero tiene seis.', { to: 1 }, `$${T(2, 6)}$`],
          ['Ese «de» es una multiplicación.', {}, `$${T(1, 2)} \\cdot ${T(2, 3)} = ${T(2, 6)} = ${T(1, 3)}$`],
        ], '«Una parte **de** otra» es multiplicar.'),
        simHaz('nr-fr-lote', 'En otro lote están sembrados $\\tfrac{4}{5}$ y de eso florecieron $\\tfrac{2}{3}$. Baja **la franja** hasta tomar esa parte.',
          { v: { a: 4, b: 5, c: 0, d: 3 }, mueve: ['c'], hasta: (c, v) => v.c === 2, sol: { c: 2 }, predice: { q: '¿Qué parte del lote tiene flores?', ops: ['6/8', '8/15', '8/12'], bien: 1, porque: 'Son 2 · 4 = 8 cuadros en flor, de 3 · 5 = 15 en todo el lote, sembrado o no.' } }, 'Abajo va **todo** el lote, no solo lo sembrado.')],
      ['Arriba por arriba, abajo por abajo', ['fr-producto'],
        simMira('nr-fr-lote', 'El dibujo esconde una **regla** corta.', { a: 3, b: 4, c: 0, d: 3, to: 0 }, [
          ['Un tercio de tres cuartos. Arriba: una franja por tres columnas.', { c: 1 }, `$1 \\cdot 3 = 3$`],
          ['Abajo: tres franjas por cuatro columnas.', { to: 1 }, `$${T('1 \\cdot 3', '3 \\cdot 4')} = ${T(3, 12)}$`],
          ['Con dos franjas: dos por tres arriba.', { c: 2 }, `$${T(2, 3)} \\cdot ${T(3, 4)} = ${T(6, 12)}$`],
          ['Seis de doce es la mitad. Se puede ver antes: el 3 está arriba y abajo.', {}, `$${T(6, 12)} = ${T(1, 2)}$`],
          ['Si un número divide a uno de arriba y a uno de abajo, simplifica primero.', {}],
        ], 'Arriba por arriba, abajo por abajo.'),
        xpLazo('ari-fracciones-2', simHaz('nr-fr-bloques', '$\\tfrac{2}{9} \\cdot \\tfrac{3}{4}$ da 6 pedazos de 36. Júntalos en el bloque **más grande** que sirva.',
          { v: { n: 6, d: 36, b: 1 }, hasta: c => c.b === 6, sol: { b: 6 }, predice: { q: '¿Cuánto es, simplificado?', ops: ['5/13', '6/36', '1/6'], bien: 2, porque: '6 y 36 se dividen entre 6: queda 1/6. Quitando antes el 2 y el 3 sale igual.' } }, 'Simplificar antes o después da lo **mismo**.'))],
      ['¿Cuántas veces cabe?', ['fr-cabe'],
        simMira('nr-fr-cabe', 'Hay **2 litros** de agua y una regadera pequeña.', { t: 6, D: 3, s: 1, k: 0 }, [
          ['A la regadera le cabe un tercio de litro. En un litro hay tres tercios.', { k: 3 }, `$1 \\div ${T(1, 3)} = 3$`],
          ['En dos litros, seis. Dividir es preguntar cuántas veces cabe.', { k: 6 }, `$2 \\div ${T(1, 3)} = 6$`],
          ['Si le cabe el doble, dos tercios, se llena la mitad de veces.', { s: 2, k: 3 }, `$2 \\div ${T(2, 3)} = 3$`],
          ['Son seis tercios repartidos de a dos. Con pedazos iguales, se divide y ya.', {}, '$6 \\div 2 = 3$'],
        ], '**Dividir**: cuántas veces cabe una en la otra.'),
        xpLazo('ari-operar-4', simHaz('nr-fr-cabe', 'Hay $\\tfrac{5}{2}$ kilos de semilla y bolsas de $\\tfrac{5}{8}$ de kilo. **Llena** bolsas hasta acabar la semilla.',
          { v: { t: 20, D: 8, s: 5, k: 0, ta: 'cada cuadro: 1/8 de kilo' }, hasta: c => Math.abs(c.s) < 0.01, sol: { k: 4 }, predice: { q: '¿Cuántas bolsas salen?', ops: ['5', '2', '4'], bien: 2, porque: '5/2 son 20 octavos, y 20 ÷ 5 = 4. Hay más bolsas que kilos porque son pequeñas.' } }, 'Con pedazos del mismo tamaño se dividen los de arriba.'))],
      ['Voltear y multiplicar', ['fr-voltea', 'fr-reparte'],
        simMira('nr-fr-cabe', 'Hay un camino **más corto** para dividir.', { t: 3, D: 3, s: 1, k: 0 }, [
          ['En un litro, un tercio cabe tres veces.', { k: 3 }, `$1 \\div ${T(1, 3)} = 3$`],
          ['Dos tercios es el doble y cabe la mitad: una vez y media, tres medios.', { s: 2, k: 1.5 }, `$1 \\div ${T(2, 3)} = ${T(3, 2)}$`],
          ['En cuatro litros cabe cuatro veces eso.', { t: 12, k: 6 }, `$4 \\div ${T(2, 3)} = 4 \\cdot ${T(3, 2)} = 6$`],
          ['La segunda fracción, volteada, se llama recíproco. La primera no se toca.', {}, `$${T(2, 3)} \\to ${T(3, 2)}$`],
        ], 'Dividir: multiplicar por el **recíproco**.'),
        simHaz('nr-fr-cabe', 'Quedan $\\tfrac{5}{3}$ de litro y la medida es de $\\tfrac{2}{3}$. **Sirve** hasta que no quede nada. La última puede ser media.',
          { v: { t: 5, D: 3, s: 2, k: 0, ta: 'cada cuadro: 1/3 de litro' }, hasta: c => Math.abs(c.s) < 0.01, sol: { k: 2.5 }, predice: { q: '¿Cuántas medidas salen?', ops: ['2 y 1/2', '10/9', '3'], bien: 0, porque: '5/3 · 3/2 = 15/6 = 5/2. Multiplicar sin voltear daría 10/9.' } }, '$\\tfrac{5}{3} \\div \\tfrac{2}{3} = \\tfrac{5}{3} \\cdot \\tfrac{3}{2} = 2\\,\\tfrac{1}{2}$'),
        simHaz('nr-fr-lote', 'Otra división: $\\tfrac{4}{5}$ de lote se reparten entre **3 ayudantes**. Mueve el corte hasta tener tres franjas: una para cada quien.',
          { v: { que: 'para cada quien', a: 4, b: 5, c: 1, d: 1 }, mueve: ['d'], hasta: (c, v) => v.d === 3, sol: { d: 3 }, predice: { q: '¿Qué parte del lote le toca a cada quien?', ops: ['4/15', '12/5', '4/2'], bien: 0, porque: 'Dividir entre 3 es tomar un tercio: 4/5 · 1/3 = 4/15.' } }, 'Entre 3 es lo mismo que por $\\tfrac{1}{3}$: el entero también se voltea.')],
    ],
    aparece: simMira('nr-fr-v4', 'La parte de una parte aparece más de lo que **crees**.', {}, [
      ['Dobla una hoja por la mitad, y otra vez: queda un cuarto.', {}, `$${T(1, 2)} \\cdot ${T(1, 2)} = ${T(1, 4)}$`],
      ['La cafeína baja a la mitad cada cinco horas, más o menos.', { s: 1 }, `$${T(1, 2)} \\cdot ${T(1, 2)} \\cdot ${T(1, 2)} = ${T(1, 8)}$`],
      ['Media receta de tres cuartos de taza: tres octavos.', { s: 2 }, `$${T(1, 2)} \\cdot ${T(3, 4)} = ${T(3, 8)}$`],
      ['Y dos litros de jugo alcanzan para diez vasos de un quinto.', { s: 3 }, `$2 \\div ${T(1, 5)} = 10$`],
    ], '«De» multiplica; «cuántas veces cabe» divide.'),
    error: simHaz('nr-fr-estira', 'Error común: «multiplicar siempre **agranda**». Esta mata mide 10 cm. Multiplícala por algo que la deje en 6 cm.',
      { hasta: c => R(c.r * 10) === 60, sol: { n: 3 }, predice: { q: '¿Por cuánto hay que multiplicar?', ops: ['Por más de 1', 'Por menos de 1', 'No se puede'], bien: 1, porque: '10 · 3/5 = 6: se toma solo una parte. Al dividir entre menos de 1, crece.' } }, 'Por **menos de 1** achica; entre menos de 1, agranda.'),
    errorJuegos: ['fr-crece'],
    problema: simHaz('nr-fr-cabe', 'Un tanque tiene $\\tfrac{8}{3}$ de litro y cada mata necesita $\\tfrac{4}{9}$. ¿Para cuántas alcanza? **Riégalas**.',
      { v: { t: 24, D: 9, s: 4, k: 0, ta: 'cada cuadro: 1/9 de litro' }, hasta: c => Math.abs(c.s) < 0.01, sol: { k: 6 }, predice: { q: '¿Qué operación lo dice?', ops: ['8/3 · 4/9', '8/3 ÷ 4/9', '8/3 − 4/9'], bien: 1, porque: 'Se pregunta cuántas veces cabe: 8/3 · 9/4 = 72/12 = 6 matas.' } }, '$\\tfrac{8}{3} \\div \\tfrac{4}{9} = \\tfrac{8}{3} \\cdot \\tfrac{9}{4} = 6$'),
    final: simMira('nr-fr-huerta', 'Volvamos al huerto. Cada hija lisa guardaba dos **instrucciones**: una lisa y una arrugada.', { ge: 0, cu: 1 }, [
      ['Cada una pasa solo una de las dos, al azar: la mitad de las veces, la arrugada.', {}, `$${T(1, 2)}$`],
      ['Para salir arrugada, la nieta debe recibirla de los dos lados.', { cu: 0.99 }, `$${T(1, 2)} \\cdot ${T(1, 2)} = ${T(1, 4)}$`],
      ['Ese es el cuarto que Mendel contaba. Lo demás, tres cuartos, sale liso.', { cu: 0, n2: 1 }],
      ['La sorpresa: dos de cada tres lisas esconden lo arrugado.', { oc: 1 }, `$${T(2, 3)} \\cdot ${T(3, 4)} = ${T(1, 2)}$`],
      ['Publicó todo en 1866 y casi nadie le hizo caso. Hoy abre los libros de genética.', { oc: 0.99 }],
    ], 'La mitad **de** la mitad: un cuarto.'),
    cierre: '«De» es multiplicar, arriba por arriba y abajo por abajo; «cuántas veces cabe» es dividir, y se voltea la segunda.',
  });

  // ============================================================================================= 5 · el epitafio de Diofanto
  // Los seis tramos de la vida que cuenta el acertijo, sobre 84 años.
  const VIDA = [[14, 'agua', 'niñez'], [7, 'verde', ''], [12, 'oro', 'boda'], [5, 'fuego', ''], [42, 'azul', 'el hijo'], [4, 'rojo', '']];
  const pilar = (x, y, h) => H.r(x - 13, y - 6, 26, 6, 'piedra2') + H.r(x - 9, y - h + 8, 18, h - 14, 'piedra') + [-5, 0, 5].map(d => H.r(x + d - 0.7, y - h + 10, 1.4, h - 18, 'velo')).join('') + H.r(x - 14, y - h, 28, 8, 'piedra2');
  // tu: la tumba; k: tramos dibujados; an: con sus años; fa: el faro de Alejandría.
  M['nr-fr-tumba'] = {
    ...quieta, alto: 188, v: { tu: 0, k: 0, an: 0, h: 1 },
    dib(v) {
      let x = 24; const e = 292 / 84;
      let s = H.noche(188, { luna: [32, 30] }) + H.suelo(126, 188) + H.f(1 - v.tu, H.r(196, 116, 144, 12, 'agua') + H.p('M232 118 L240 62 H268 L276 118 Z', 'piedra') + H.p('M242 62 L245 34 H263 L266 62 Z', 'piedra2') + H.r(247, 20, 14, 14, 'piedra') + H.p('M254 4 Q264 14 257 21 H251 Q244 14 254 4 Z', 'fuego') + H.p('M254 14 L190 2 V30 Z', 'velo2'), 'faro');
      s += H.f(1 - v.tu, nom(H.persona(108, 142, 1.25, { piel: 2, pelo: 'barba', tela: 1, mano: [22, -40] }), 'diofanto') + H.hoja(130, 74, 38, 44, [['?', 1]]), 'sabio');
      s += H.f(v.tu, pilar(84, 128, 94) + pilar(256, 128, 94) + H.p('M62 36 L170 8 L278 36 Z', 'piedra2') + H.r(66, 34, 208, 8, 'piedra') + H.p('M112 128 V62 Q112 48 126 48 H214 Q228 48 228 62 V128 Z', 'piedra') + lista(4, i => H.r(130, 86 + i * 9, i === 3 ? 50 : 80, 2.4, 'velo', 1)).join('') + tinta(170, 74, 'Diofanto', 'b') + H.r(230, 122, 11, 6, 'barro2', 2) + H.p('M235.5 108 Q241 116 237.5 122 H233.5 Q230 116 235.5 108 Z', 'fuego'), 'tumba');
      s += H.f(c01(v.k * 4 + v.an), H.r(24, 144, 292, 18, 'hueco', 4), 'vida');
      VIDA.forEach(([n, cls, t], i) => { const op = c01(v.k - i); s += H.f(op, H.r(x + 0.6, 144, n * e - 1.2, 18, cls, 3) + (t ? H.t(x + n * e / 2, 178, v.an ? `${n}` : t, 's') : v.an ? H.t(x + n * e / 2, 178, `${n}`, 's') : ''), `tramo${i}`); x += n * e; });
      return s;
    },
  };
  // Una cantidad N partida en d; se toman k partes. val: escribe cuánto vale cada una.
  M['nr-fr-tira'] = {
    alto: 140, v: { N: 63, d: 9, k: 0, val: 0, que: 'rollos' },
    mandos: { k: { et: 'Cuántas partes', min: 0, max: 12, paso: 1, cara: 'h', en: v => [SX + SW * v.k / v.d, 102], de: (x, y, v) => (x - SX) * v.d / SW, limita: v => v.k <= v.d } },
    calc: v => ({ c: R(v.k) * v.N / v.d }),
    dib(v, K, c) {
      const w = SW / v.d;
      return H.noche(140) + H.p(`M${SX} 30 V24 H${SX + SW} V30`, 'lib fino') + H.t(170, 18, `${v.N} ${v.que}`, 'b hm') + lista(v.d, i => H.r(SX + i * w + 1, 38, w - 2, 42, i < v.k - 0.01 ? 'oro' : 'barro', 5) + H.r(SX + i * w + 1, 38, 5, 42, 'velo', 3) + H.r(SX + (i + 1) * w - 6, 38, 5, 42, 'velo', 3) + (v.val > 0.5 ? tinta(SX + (i + 0.5) * w, 64, v.N / v.d, 'b') : '')).join('')
        + H.f(c01(v.val * v.k), H.t(SX, 128, `se toman ${R(c.c)}`, 'b ho', 'start'), 'toma');
    },
    lee: (v, c) => `$${T(R(v.k), v.d)} \\text{ de } ${v.N}$`,
    dice: v => `Llevas ${R(v.k)} de las ${v.d} partes iguales.`,
  };
  // Una cinta de N: primero a/b del total y luego c/d (q = 0 del total, q = 1 de lo que queda). x: hasta dónde va la marca.
  M['nr-fr-cercas'] = {
    alto: 180, v: { N: 72, a: 1, b: 6, c: 1, d: 4, q: 0, x: 0, m1: 1, m2: 1, que: 'años' },
    mandos: { x: { et: 'Hasta dónde', min: 0, max: 90, paso: 1, cara: 'h', en: v => [SX + SW * Math.min(1, v.x / v.N), 136], de: (x, y, v) => (x - SX) * v.N / SW, limita: v => v.x <= v.N } },
    calc(v) { const p = v.N * v.a / v.b, r = v.N - p, u = (v.q ? r : v.N) / v.d; return { p, r, u, f: p + v.c * u }; },
    dib(q, K, c) {
      const v = { ...q, x: Math.min(q.x, q.N) }, e = SW / v.N, X = n => SX + n * e, n2 = Math.floor((v.N - c.p) / c.u + 0.001);
      return H.noche(180) + H.r(SX, 54, SW, 36, 'barro2', 6) + H.r(SX, 54, Math.max(0, Math.min(v.x, c.p) * e), 36, 'azul', 6) + (v.x > c.p ? H.r(X(c.p), 54, (v.x - c.p) * e, 36, 'oro', 6) : '') + H.r(SX, 80, SW, 10, 'velo', 5)
        + H.f(v.m1, lista(v.b + 1, i => H.l(X(i * v.N / v.b), 44, X(i * v.N / v.b), 62, 'lia fino')).join('') + H.t(SX, 38, `todo, en ${v.b} partes`, 's ha', 'start'), 'primeras')
        + H.f(v.m2 * (v.c ? 1 : 0), H.p(`M${X(c.p)} 96 V102 H${X(v.q ? v.N : c.p + n2 * c.u)} V96`, 'lio fino') + lista(n2 + 1, i => H.l(X(c.p + i * c.u), 82, X(c.p + i * c.u), 102, 'lio fino')).join('') + H.t(316, 118, v.q ? `lo que queda, en ${v.d}` : `partes de 1/${v.d} del total`, 's ho', 'end'), 'segundas')
        + H.l(X(v.x), 48, X(v.x), 103, 'lil fino') + H.t(316, 38, `${v.N} ${v.que}`, 's hm', 'end') + H.t(SX, 174, `marca: ${R(v.x)}`, 'hl', 'start');
    },
    lee: v => `$${R(v.x)} \\text{ de } ${v.N}$`,
    dice: (v, c) => (v.x < c.p ? 'Todavía vas dentro de la primera parte.' : v.x === c.p ? 'Justo donde termina la primera parte.' : v.c ? 'Vas en la segunda parte. Cuenta sus pedazos.' : 'Pasaste la parte que se pide.'),
  };
  // Se conocen a pedazos, que juntos valen P; se agregan pedazos iguales hasta completar el total.
  M['nr-fr-total'] = {
    alto: 154, v: { P: 27, a: 3, b: 8, t: 3, val: 1, que: '' },
    mandos: { t: { et: 'Cuántos pedazos en total', min: 1, max: 10, paso: 1, cara: 'h', en: v => [SX + v.t * 29, 104], de: x => (x - SX) / 29, limita: v => v.t >= v.a } },
    calc: v => ({ u: v.P / v.a, n: R(v.t) * v.P / v.a }),
    dib: (v, K, c) => H.noche(154) + H.p(`M${SX} 32 V26 H${SX + R(v.a) * 29} V32`, 'lio fino') + H.t(SX, 19, `se sabe: ${R(v.P)}`, 'ho', 'start') + H.r(SX, 40, 290, 40, 'hueco', 6) + lista(10, i => H.f(c01(v.t - i), H.r(SX + i * 29 + 1, 40, 27, 40, i < v.a - 0.01 ? 'oro' : 'azul', 5) + (v.val > 0.5 ? tinta(SX + i * 29 + 14.5, 65, R(c.u), 'b') : ''), `p${i}`)).join('') + H.t(316, 19, v.que, 's hm', 'end') + H.t(SX, 146, `pedazos: ${R(v.t)}`, 'hm', 'start') + H.t(316, 146, v.val > 0.5 ? `total: ${R(c.n)}` : '', 'b hl', 'end'),
    lee: (v, c) => `$${R(v.t)} \\cdot ${c.u} = ${c.n}$`,
    dice: (v, c) => (v.t < v.b ? `Con ${R(v.t)} pedazos hay ${R(c.n)}. El entero necesita más.` : v.t === v.b ? `Están los ${v.b} pedazos del entero.` : `El entero solo tenía ${v.b} pedazos.`),
  };
  // Las cuatro preguntas: 0 «parte de», 1 «cuántas caben», 2 juntar, 3 quitar.
  M['nr-fr-ops'] = {
    ...quieta, alto: 156, v: { o: 0 },
    dib(v) {
      const o = R(v.o), q = [
        () => H.t(170, 34, '2/3 de 12', 'b ho') + lista(12, i => H.c(58 + i * 20 + (i / 4 | 0) * 4, 84, 8, i < 8 ? 'oro' : 'gris2')).join('') + lista(3, i => H.r(46 + i * 84, 66, 82, 36, 'velo2', 8)).join(''),
        () => H.t(170, 34, '¿cuántos 3/4 caben en 3?', 'b ho') + pan(26, 66, 288, 36, 12, 0, 'surco') + lista(4, i => H.r(27 + i * 72, 66, 70, 36, i % 2 ? 'oro' : 'verde', 6) + tinta(62 + i * 72, 90, i + 1, 'b')).join(''),
        () => H.t(170, 34, '1/2 y 1/3, juntos', 'b ho') + H.r(26, 66, 288, 36, 'hueco', 6) + H.r(27, 66, 142, 36, 'azul', 6) + H.r(171, 66, 94, 36, 'oro', 6) + tinta(98, 90, '1/2', 'b') + tinta(218, 90, '1/3', 'b'),
        () => H.t(170, 34, 'a 4/5 le quitan 1/2', 'b ho') + H.r(26, 66, 288, 36, 'hueco', 6) + H.r(27, 66, 229, 36, 'azul', 6) + H.r(113, 66, 143, 36, 'rojo', 6) + tinta(70, 90, 'queda', 's') + tinta(184, 90, 'se va 1/2', 's')][o];
      return H.noche(156) + H.f(1, q(), `caso${o}`) + H.t(170, 136, ['multiplicar', 'dividir', 'sumar', 'restar'][o], 'b hl');
    },
  };
  // El acertijo completo: se prueba una edad N y se ve si los tramos la llenan.
  const EY = 2.9;
  M['nr-fr-edad'] = {
    alto: 170, v: { N: 42 },
    mandos: { N: { et: 'Edad de prueba', min: 36, max: 100, paso: 1, cara: 'h', en: v => [SX + EY * v.N, 146], de: x => (x - SX) / EY } },
    calc: v => ({ s: v.N / 6 + v.N / 12 + v.N / 7 + 5 + v.N / 2 + 4 }),
    dib(v, K, c) {
      let x = SX; const q = [v.N / 6, v.N / 12, v.N / 7, 5, v.N / 2, 4];
      return H.noche(170) + H.t(SX, 24, `edad de prueba: ${R(v.N)}`, 'hl', 'start') + H.r(SX, 32, EY * v.N, 26, 'lima', 5) + H.t(SX, 80, 'los tramos del acertijo', 's hm', 'start') + q.map((n, i) => { const s = H.r(x + 0.5, 88, Math.max(1, n * EY - 1), 26, VIDA[i][1], 4); x += n * EY; return s; }).join('')
        + tinta(SX + v.N * EY / 12, 105, '1/6', 's') + tinta(SX + EY * (v.N * 11 / 28 + 5 + v.N / 4), 105, 'la mitad', 's') + H.l(SX + EY * v.N, 28, SX + EY * v.N, 146, 'lil pun');
    },
    lee: (v, c) => `$\\text{suma: } ${R(c.s * 10) / 10}$`,
    dice: (v, c) => (v.N === 84 ? 'Los tramos llenan la vida justo.' : c.s > v.N ? 'Los tramos se pasan de la edad: prueba con más años.' : 'Los tramos no alcanzan: prueba con menos años.'),
  };
  M['nr-fr-v5'] = hisVueltas([
    () => H.c(84, 34, 18, 'azul') + H.p('M58 58 Q84 48 110 58 L104 116 H98 V168 H70 V116 H64 Z', 'vidrio') + H.p('M61.6 94 H106.4 L104 116 H98 V168 H70 V116 H64 Z', 'azul') + H.t(150, 72, 'persona de 70 kg', 'hm', 'start') + H.t(150, 98, '3/5 de agua', 'b ha', 'start') + H.t(150, 124, 'unos 42 kg', 'b ho', 'start'),
    () => H.r(24, 26, 170, 116, 'hoja', 4) + H.r(32, 34, 154, 100, 'hoja2', 2) + H.l(109, 34, 109, 134, 'lib fino') + H.p('M109 62 a22 22 0 1 0 0.1 0 M32 58 H54 V110 H32 M186 58 H164 V110 H186', 'lib fino') + H.c(120, 92, 5, 'papel') + H.t(212, 72, '90 minutos', 'hm', 'start') + H.t(212, 98, '+ 1/3', 'b hl', 'start') + H.t(212, 124, '30 más', 'b ho', 'start'),
    () => H.p('M0 142 Q90 118 180 138 T340 132 V180 H0 Z', 'gris') + H.e(60, 154, 18, 5, 'gris2') + H.e(280, 152, 24, 6, 'gris2') + H.planeta(296, 44, 22, 'agua') + H.c(110, 72, 16, 'papel') + H.r(100, 66, 21, 12, 'azul', 6) + H.r(94, 88, 32, 34, 'papel', 8) + H.r(86, 92, 10, 26, 'gris2', 4) + H.r(96, 120, 12, 22, 'papel', 4) + H.r(112, 120, 12, 22, 'papel', 4) + H.t(148, 92, 'en la Tierra: 60', 'hm', 'start') + H.t(148, 116, 'en la Luna: 10', 'b ho', 'start'),
    () => H.p('M66 44 L84 30 Q100 42 116 30 L134 44 L156 72 L138 84 L130 74 V146 H70 V74 L62 84 L44 72 Z', 'rojo') + H.p('M84 30 Q100 42 116 30 Q112 48 100 48 Q88 48 84 30 Z', 'velo') + H.p('M196 58 H290 V116 H196 L176 87 Z', 'oro') + H.c(190, 87, 4, 'hueco') + tinta(242, 82, '48 000', 's') + tinta(242, 103, '− 1/4', 'b') + H.t(236, 144, 'pagas 36 000', 'b hl'),
  ]);

  xpNarra('ari-fracciones-5', {
    historia: simMira('nr-fr-tumba', 'Esta es la historia de una **vida** contada solo con fracciones.', {}, [
      ['Alejandría, hace unos 1 700 años. Diofanto resolvía acertijos de números.', {}],
      ['Cuentan que en su tumba escribieron uno más: el de su vida.', { tu: 1 }],
      ['Un sexto fue niñez. Un doceavo después tuvo barba, y un séptimo después se casó.', { k: 3 }],
      ['Cinco años más tarde nació un hijo, que vivió la mitad que su padre.', { k: 5 }],
      ['El padre murió cuatro años después. ¿Cuántos años vivió?', { k: 6 }],
    ], 'Para responder hay que saber **de qué** es cada fracción.'),
    recuerda: xpLazo('ari-fracciones-1', simHaz('nr-fr-cercas', 'Una vida de 90 años, partida en quintos. Lleva **la marca** al final de los dos primeros quintos.',
      { v: { N: 90, a: 2, b: 5, c: 0, d: 1, x: 0 }, hasta: (c, v) => v.x === 36, sol: { x: 36 }, predice: { q: '¿A qué edad cae?', ops: ['18', '36', '45'], bien: 1, porque: 'Cada quinto son 90 ÷ 5 = 18 años. Dos quintos, 36.' } }, 'Abajo, en cuántas partes; arriba, cuántas se toman.')),
    ideas: [
      ['La fracción de una cantidad', ['fr-de-cantidad'],
        simMira('nr-fr-tira', 'La biblioteca de Alejandría guardaba rollos. Toma $\\tfrac{4}{9}$ de **63**.', { N: 63, d: 9, k: 0, val: 0, que: 'rollos' }, [
          ['El entero no es un pan: son los 63 rollos.', {}, `$${T(4, 9)} \\text{ de } 63$`],
          ['Divide entre 9 para saber cuánto vale una parte.', { val: 1 }, '$63 \\div 9 = 7$'],
          ['Ahora toma cuatro de esas partes.', { k: 4 }, '$4 \\cdot 7 = 28$'],
          ['Es una multiplicación: cuatro novenos por 63.', {}, `$${T(4, 9)} \\cdot 63 = 28$`],
        ], 'Divide entre el de abajo, por el de arriba.'),
        simHaz('nr-fr-tira', 'De **56 rollos**, $\\tfrac{3}{8}$ hablan de estrellas. Toma esa parte.',
          { v: { N: 56, d: 8, k: 0, val: 0, que: 'rollos' }, hasta: c => c.c === 21, sol: { k: 3 }, predice: { q: '¿Cuántos rollos son?', ops: ['7', '24', '21'], bien: 2, porque: 'Una parte son 56 ÷ 8 = 7 rollos, y tres partes son 21.' } }, '$\\tfrac{3}{8} \\cdot 56 = 3 \\cdot 7 = 21$')],
      ['Dos partes del mismo total', ['fr-reparto'],
        simMira('nr-fr-cercas', 'En una vida de **72 años**, un sexto fue niñez y un cuarto, estudio.', { N: 72, a: 1, b: 6, c: 1, d: 4, x: 0, m2: 0 }, [
          ['Un sexto de 72 son 12 años.', { x: 12 }, `$${T(1, 6)} \\cdot 72 = 12$`],
          ['El cuarto también es de los 72: son 18.', { m2: 1 }, `$${T(1, 4)} \\cdot 72 = 18$`],
          ['Se cuenta desde donde terminó la niñez, hasta los 30.', { x: 30 }, '$12 + 18 = 30$'],
          ['Lo que queda es una resta.', {}, '$72 - 30 = 42$'],
        ], 'Mismo total: cada una aparte, y se suman.'),
        simHaz('nr-fr-cercas', 'De 80 años, $\\tfrac{1}{5}$ fue niñez y $\\tfrac{3}{8}$ **de los 80**, viajes, enseguida. Lleva la marca al final de los viajes.',
          { v: { N: 80, a: 1, b: 5, c: 3, d: 8, x: 0 }, hasta: (c, v) => v.x === 46, sol: { x: 46 }, predice: { q: '¿A qué edad terminaron los viajes?', ops: ['46', '30', '40'], bien: 0, porque: 'La niñez son 16 años y los viajes 30. Van uno tras otro: 46.' } }, 'Suma los años, o suma antes las fracciones: da igual.')],
      ['Una parte de lo que queda', ['corta-barra'],
        simMira('nr-fr-cercas', 'Cuatro palabras lo cambian todo: «de lo que **queda**».', { N: 90, a: 1, b: 3, c: 1, d: 4, q: 1, x: 0, m2: 0, que: 'monedas' }, [
          ['De 90 monedas, gastas un tercio: 30.', { x: 30 }, `$${T(1, 3)} \\cdot 90 = 30$`],
          ['Quedan 60. Ese es ahora el entero.', { m2: 1 }, '$90 - 30 = 60$'],
          ['Gastas un cuarto de lo que queda: 15.', { x: 45 }, `$${T(1, 4)} \\cdot 60 = 15$`],
          ['Quedan 45. Si el cuarto fuera de las 90, serían 22 y media.', {}, '$60 - 15 = 45$'],
        ], '«De lo que queda»: cambia el **entero**.'),
        xpLazo('ari-fracciones-4', simHaz('nr-fr-cercas', 'De 70 monedas gastas $\\tfrac{2}{7}$, y luego $\\tfrac{3}{5}$ **de lo que queda**. Lleva la marca hasta todo lo gastado.',
          { v: { N: 70, a: 2, b: 7, c: 3, d: 5, q: 1, x: 0, que: 'monedas' }, hasta: (c, v) => v.x === 50, sol: { x: 50 }, predice: { q: '¿Cuánto gastaste en total?', ops: ['62', '50', '30'], bien: 1, porque: 'Primero 20 y quedan 50. Tres quintos de 50 son 30: van 50. El 62 usa las 70.' } }, 'Es la parte de una parte: $\\tfrac{3}{5}$ de $\\tfrac{5}{7}$.'))],
      ['Del pedazo al total', ['total-escondido'],
        simMira('nr-fr-total', 'Ahora al revés: se sabe **el pedazo** y falta el total.', { P: 27, a: 3, b: 8, t: 3, val: 0, que: '3/8 del total' }, [
          ['Tres octavos de una vida son 27 años.', {}, `$${T(3, 8)} \\to 27$`],
          ['Esos 27 son tres pedazos iguales: 9 cada uno.', { val: 1 }, '$27 \\div 3 = 9$'],
          ['El entero tiene ocho pedazos.', { t: 8 }, '$8 \\cdot 9 = 72$'],
          ['Se divide entre el de arriba. Es dividir entre la fracción.', {}, `$27 \\div ${T(3, 8)} = 27 \\cdot ${T(8, 3)} = 72$`],
        ], 'Entre el de arriba, por el de abajo.'),
        simHaz('nr-fr-total', '$\\tfrac{5}{6}$ de un viaje fueron **40 días**. Agrega pedazos hasta completar el viaje.',
          { v: { P: 40, a: 5, b: 6, t: 5, val: 0, que: '5/6 del viaje' }, hasta: (c, v) => v.t === 6, sol: { t: 6 }, predice: { q: '¿Cuántos días duró todo?', ops: ['33', '48', '45'], bien: 1, porque: 'Cada sexto son 40 ÷ 5 = 8 días, y seis sextos son 48. El total tiene que ser mayor que 40.' } }, 'Comprueba: $\\tfrac{5}{6}$ de 48 son 40.')],
      ['Empezar por el final', ['desde-el-final'],
        simMira('nr-fr-total', 'Gastas $\\tfrac{1}{4}$, luego la mitad de lo que queda, y te quedan **18**. ¿Cuánto tenías?', { P: 18, a: 1, b: 2, t: 1, que: 'antes del segundo gasto' }, [
          ['Empieza por el final. Los 18 son la otra mitad.', {}, `$${T(1, 2)} \\to 18$`],
          ['Antes de ese gasto había 36.', { t: 2 }, '$2 \\cdot 18 = 36$'],
          ['Si gastaste un cuarto, esos 36 son los tres cuartos que quedaron.', { P: 36, a: 3, b: 4, t: 3, que: 'al comienzo' }, `$${T(3, 4)} \\to 36$`],
          ['Cada cuarto son 12. Al comienzo había 48.', { t: 4 }, '$4 \\cdot 12 = 48$'],
        ], 'Deshaz los pasos, del último al primero.'),
        simHaz('nr-fr-total', 'Alguien gasta $\\tfrac{1}{3}$ de sus monedas, luego $\\tfrac{1}{7}$ de lo que queda, y termina con **36**. Primero: ¿cuántas tenía antes del segundo gasto?',
          { v: { P: 36, a: 6, b: 7, t: 6, val: 0, que: 'lo que había antes' }, hasta: (c, v) => v.t === 7, sol: { t: 7 }, predice: { q: '¿Qué fracción son esas 36?', ops: ['6/7', '1/7', '2/3'], bien: 0, porque: 'Gastó un séptimo, así que quedaron seis: cada uno vale 6, y siete son 42.' } }, 'Si se fue $\\tfrac{1}{7}$, lo que queda es $\\tfrac{6}{7}$.'),
        simHaz('nr-fr-total', 'Esas **42** eran lo que quedó del primer gasto, que fue $\\tfrac{1}{3}$. Completa el total del comienzo.',
          { v: { P: 42, a: 2, b: 3, t: 2, val: 0, que: 'al comienzo' }, hasta: (c, v) => v.t === 3, sol: { t: 3 }, predice: { q: '¿Cuántas monedas tenía?', ops: ['126', '63', '56'], bien: 1, porque: '42 son dos tercios: cada tercio, 21. Tres tercios son 63.' } }, 'De 63 se van 21, quedan 42; se van 6, quedan 36.')],
      ['¿Qué operación es?', ['fr-que-operacion'],
        simMira('nr-fr-ops', 'Lo difícil no es la cuenta: es **escogerla**.', { o: 0 }, [
          ['«Una parte de» algo: multiplica.', {}, `$${T(2, 3)} \\cdot 12 = 8$`],
          ['«Cuántas veces cabe» o «para cuántas alcanza»: divide.', { o: 1 }, `$3 \\div ${T(3, 4)} = 4$`],
          ['Juntar pedazos del mismo entero: suma.', { o: 2 }, `$${T(1, 2)} + ${T(1, 3)} = ${T(5, 6)}$`],
          ['Quitar, o ver cuánto falta: resta.', { o: 3 }, `$${T(4, 5)} - ${T(1, 2)} = ${T(3, 10)}$`],
        ], 'Mira qué pasa en el dibujo, no los números.'),
        xpHaz('casillas', 'Escoge la **operación** de cada pregunta y pon su resultado.',
          { filas: [{ tex: `$${T(3, 5)} \\text{ de } 45$`, r: '27' }, { tex: `$${T(1, 8)} \\text{ que caben en } 3$`, r: '24' }, { tex: `$${T(1, 6)} \\text{ y } ${T(1, 2)} \\text{ juntos}$`, r: '2/3' }, { tex: `$${T(2, 3)} \\text{ sin } ${T(1, 9)}$`, r: '5/9' }], fichas: ['5/9', '75', '2/3', '27', '3/8', '24'], pista: 'Imagina la escena: ¿se toma una parte, se llena algo, se junta o se quita?' }, 'La palabra «de», después de una fracción, casi siempre multiplica.')],
    ],
    aparece: simMira('nr-fr-v5', 'Tomar la parte de una cantidad es de todos los **días**.', {}, [
      ['Unos tres quintos del peso de una persona adulta son agua.', {}, `$${T(3, 5)} \\cdot 70 = 42$`],
      ['El tiempo extra del fútbol es un tercio de los 90 minutos.', { s: 1 }, `$${T(1, 3)} \\cdot 90 = 30$`],
      ['En la Luna, una balanza marcaría cerca de un sexto.', { s: 2 }, `$${T(1, 6)} \\cdot 60 = 10$`],
      ['Y un descuento de un cuarto deja tres cuartos del precio.', { s: 3 }, `$${T(3, 4)} \\cdot 48\\,000 = 36\\,000$`],
    ], 'Primero, el entero: ¿un cuarto **de qué**?'),
    error: simHaz('nr-fr-cercas', 'Error común: «de 88 monedas gasté la mitad, y luego la mitad **de lo que quedaba**: no me queda nada». Marca lo que de verdad gastó.',
      { v: { N: 88, a: 1, b: 2, c: 1, d: 2, q: 1, x: 0, que: 'monedas' }, hasta: (c, v) => v.x === 66, sol: { x: 66 }, predice: { q: '¿Cuántas le quedan?', ops: ['0', '44', '22'], bien: 2, porque: 'La segunda mitad es de 44, no de 88: gasta 44 y 22, y quedan 22.' } }, 'Media y media solo hacen uno si son del **mismo** entero.'),
    errorJuegos: ['fr-resto'],
    problema: xpLazo('ari-divisibilidad-5', simHaz('nr-fr-edad', 'El acertijo: $\\tfrac{1}{6}$, $\\tfrac{1}{12}$ y $\\tfrac{1}{7}$ de la vida, 5 años, la **mitad** de la vida y 4 años. Busca la edad en que todo cuadra.',
      { hasta: (c, v) => v.N === 84, sol: { N: 84 }, predice: { q: '¿Qué edad se divide justo entre 6, 12 y 7?', ops: ['72', '84', '90'], bien: 1, porque: 'El mínimo común múltiplo de 6, 12 y 7 es 84. Y 14 + 7 + 12 + 5 + 42 + 4 = 84.' } }, 'La edad es un múltiplo de 6, 12 y 7: **84**.')),
    final: simMira('nr-fr-tumba', 'Con el **84** se puede leer la vida entera.', { tu: 1, k: 0, an: 1 }, [
      ['Un sexto, un doceavo y un séptimo: 14, 7 y 12 años. Se casó a los 33.', { k: 3 }, '$14 + 7 + 12 = 33$'],
      ['A los 38 nació el hijo.', { k: 4 }, '$33 + 5 = 38$'],
      ['El hijo vivió 42 años, la mitad de 84.', { k: 5 }, `$${T(1, 2)} \\cdot 84 = 42$`],
      ['El padre vivió cuatro más y murió a los 84.', { k: 6 }, '$38 + 42 + 4 = 84$'],
      ['La sorpresa: de su vida casi no se sabe nada más que este acertijo.', { k: 6 }],
    ], 'Cada fracción, de su entero; y al final todo suma 84.'),
    cierre: 'Antes de operar, pregunta de qué es la fracción: del total, de lo que queda, o del total que buscas.',
  });
}
