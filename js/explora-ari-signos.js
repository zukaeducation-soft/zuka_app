// Aritmética · «Números con Signo» contado con historias (spec 2026-12-27-aritmetica-narrada): ari-signos-1 a ari-signos-3.
// El termómetro al revés de Anders Celsius (Upsala, 1742), las varillas rojas y negras de China (Liu Hui, 263) y el muro que los
// Lumière levantaron pasando la película al revés (Lyon, 1896). Los ejercicios (js/courses/aritmetica-signos.js) van intercalados y
// ningún ejemplo repite los suyos, los de la evaluación ni los del gimnasio. Va después de explora-molde.js.
{
  const H = HIS, M = SIM.modelos, R = Math.round, cl = x => Math.max(0, Math.min(1, x));
  const sg = x => String(R(x)).replace('-', '−'), par = n => (n < 0 ? `(${n})` : `${n}`);
  const lista = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i));
  const nom = (s, xk) => s.replace(/data-xk="[^"]*"/, `data-xk="${xk}"`);   // dos figuras iguales, con nombres distintos
  const cuenta = { calc: () => ({}) };
  const historia = o => ({ mandos: {}, calc: () => ({}), lee: () => '', dice: () => '', ...o });

  // ==================================================================================== ari-signos-1 · el termómetro al revés
  // Termómetro de pie: el mercurio llega a la altura y.
  const termo = (x, y1, y2, y, xk, cls = 'rojo') => H.f(1, H.r(x - 9, y1 - 10, 18, y2 - y1 + 16, 'papel', 9) + H.c(x, y2 + 10, 13, 'papel') + H.c(x, y2 + 10, 9, cls) + H.r(x - 4, y, 8, y2 + 8 - y, cls, 4) + H.r(x - 7, y1 - 4, 2, y2 - y1, 'velo', 1), xk);
  const COPOS = [[22, 30], [58, 74], [104, 22], [128, 92], [206, 60], [236, 18], [262, 84], [300, 40], [322, 104], [40, 112], [186, 26], [318, 14]];
  const nieva = o => H.f(o, COPOS.map(([x, y], i) => H.c(x, y, i % 3 ? 1.8 : 2.6, 'nieve')).join(''), 'nieva');
  // Celsius, con peluca clara.
  const anders = (x, y, s = 1, mano) => nom(H.persona(x, y, s, { pelo: 'largo', tela: 1, mano }), 'anders').replace('class="hi pelo"', 'class="hi gris"');
  const olla = (x, y, xk) => H.g(x, y, 1, H.p('M-10 -24 Q-15 -31 -9 -37 M2 -24 Q-3 -32 3 -39 M13 -24 Q8 -31 14 -37', 'li') + H.r(-17, -20, 34, 20, 'gris', 4) + H.r(-20, -22, 40, 5, 'piedra', 2) + H.r(-25, -15, 7, 4, 'piedra', 2) + H.r(18, -15, 7, 4, 'piedra', 2) + H.r(2, -17, 15, 17, 'velo', 3), 0, xk);
  const hielo = (x, y, xk) => H.g(x, y, 1, H.p('M-17 -4 L-13 -24 L12 -26 L18 -5 L6 0 H-10 Z', 'vidrio') + H.p('M12 -26 L18 -5 L6 0 L2 -20 Z', 'velo') + H.p('M-10 -8 L-7 -20 L0 -21 L-5 -9 Z', 'brillo'), 0, xk);
  // La escala de Celsius (0 arriba, 100 abajo) y la de hoy. t: grados de hoy; flip: cuánto se ha volteado.
  const TY0 = t => 122 - t * 0.86;
  M['nr-sg-celsius'] = historia({
    alto: 184, v: { t: 55, marcas: 0, lab: 0, lee: 0, flip: 0, q: 0, nev: 1 },
    dib(v) {
      const y = TY0(v.t), dx = 12 * Math.sin(Math.PI * v.flip), viejo = v.flip < 0.5;
      let s = H.noche(184) + H.suelo(148, 184, 'nieve') + nieva(v.nev) + termo(168, 36, 136, y, 'termo');
      s += H.f(v.marcas, H.l(180, 36, 238, 36, 'li pun') + H.l(180, 122, 238, 122, 'li pun') + olla(272, 48, 'olla') + hielo(272, 134, 'hielo') + H.t(272, 66, 'hierve', 's hr') + H.t(272, 100, 'se congela', 's ha'), 'marcas');
      s += H.f(v.lab, H.t(150 - dx, 41 + 86 * v.flip, '0', 'b ho', 'end') + H.t(150 - 2 * dx, 127 - 86 * v.flip, '100', 'b ho', 'end'), 'escala');
      s += H.f(v.lee, H.r(186, y - 12, 44, 23, 'hueco', 8) + H.t(208, y + 4, v.q > 0.5 ? '¿?' : viejo ? sg(100 - v.t) : sg(v.t), 'ho'), 'lectura');
      return s + anders(62, 172, 1.25, [30, -44]);
    },
  });
  // Lo que marcaba el suyo (k) y lo que marcaría uno de hoy.
  const VY = k => 26 + k * 1.24;
  M['nr-sg-vieja'] = {
    alto: 184, v: { k: 40 },
    mandos: { k: { et: 'Grados en el termómetro de Celsius', min: 0, max: 100, paso: 5, cara: 'v', inv: [1], en: v => [150, VY(v.k)], de: (x, y) => (y - 26) / 1.24 } },
    ...cuenta,
    dib: v => H.noche(184) + H.suelo(166, 184, 'nieve') + termo(150, 26, 150, VY(v.k), 'termo') + [0, 20, 40, 60, 80, 100].map(k => H.l(134, VY(k), 141, VY(k), 'li') + H.t(128, VY(k) + 4, k, k % 100 ? 's hm' : 'ho', 'end')).join('')
      + olla(226, 48, 'olla') + hielo(226, 162, 'hielo') + H.l(162, 26, 200, 26, 'li pun') + H.l(162, 150, 200, 150, 'li pun') + anders(48, 176, 1.15, [28, -46]) + H.t(276, 84, 'el suyo', 's hm') + H.t(276, 116, R(v.k), 'B ho'),
    lee: v => `$100 - ${v.k} = ${100 - v.k}$`, dice: v => (v.k > 60 ? 'Está más cerca del hielo que del agua hirviendo.' : 'Más arriba, más calor… y un número más pequeño.'),
  };
  // Upsala de noche: el charco se congela, nieva. z: rótulos de los dos lados; l: se lee el número.
  const GY = t => 88 - t * 9;
  M['nr-sg-termo'] = {
    alto: 184, v: { t: 4, l: 1, z: 0 },
    mandos: { t: { et: 'Temperatura', min: -8, max: 8, paso: 1, cara: 'v', en: v => [66, GY(v.t)], de: (x, y) => (88 - y) / 9 } },
    ...cuenta,
    dib(v) {
      const f = cl(-v.t / 1.5 + 0.2), y = GY(v.t);
      let s = H.noche(184, { luna: [312, 26] }) + H.suelo(140, 184) + H.f(f, H.suelo(140, 184, 'nieve'), 'nevado') + H.arbol(148, 146, 0.85) + H.casa(222, 148, 1);
      s += H.f(f, H.p('M189 115 L222 87 L255 115 L245 115 L222 96 L199 115 Z', 'nieve') + H.e(131, 76, 13, 5, 'nieve') + H.e(160, 74, 14, 5, 'nieve'), 'techo') + H.e(286, 162, 38, 11, 'agua') + H.f(f, H.e(286, 162, 38, 11, 'vidrio') + H.l(262, 160, 280, 165, 'lib fino') + H.l(290, 157, 308, 161, 'lib fino'), 'helado') + nieva(f);
      s += H.r(18, 8, 40, 164, 'hueco', 8) + termo(66, 16, 160, y, 'termo', v.t < -0.05 ? 'azul' : 'rojo') + [-8, -6, -4, -2, 0, 2, 4, 6, 8].map(k => H.l(49, GY(k), 57, GY(k), k ? 'li' : 'lio') + H.t(43, GY(k) + 4, v.l < 0.5 && k < 0 ? '' : sg(k), k ? 's hm' : 'ho', 'end')).join('') + H.l(78, 88, 112, 88, 'lio pun');
      return s + H.f(v.l, H.t(216, 34, `${sg(v.t)}°`, `B ${v.t < -0.05 ? 'ha' : 'hr'}`), 'grados') + H.f(v.z, H.t(84, 32, '+ sobre cero', 's hr', 'start') + H.t(84, 178, '− bajo cero', `s ${f > 0.5 ? 'tinta' : 'ha'}`, 'start'), 'lados');
    },
    lee: v => `$${v.t}^{\\circ}$`, dice: v => (v.t < 0 ? `${-v.t} bajo cero: el charco es hielo.` : v.t ? `${v.t} sobre cero: el charco es agua.` : 'Justo en la frontera: el agua empieza a congelarse.'),
  };
  // La roca de las focas: la raya tallada es el 0. La foca (t) y un pez (p).
  const RY = t => 62 - t * 13;
  const foca = (x, y) => H.g(x, y, 1, H.p('M-26 4 Q-34 -4 -38 -2 Q-34 4 -38 10 Q-30 10 -24 6 Q-8 12 12 6 Q22 2 24 -6 Q24 -15 15 -15 Q8 -14 4 -7 Q-12 -9 -26 4 Z', 'gris') + H.p('M0 5 Q2 14 -6 15 Q-8 8 -8 5 Z', 'piedra') + H.c(17, -9, 1.7, 'negro') + H.c(24, -7, 1.6, 'negro'), 0, 'foca');
  M['nr-sg-roca'] = {
    alto: 184, v: { t: 2, p: -7 },
    mandos: { t: { et: 'Dónde está la foca', min: -8, max: 3, paso: 1, cara: 'v', en: v => [226, RY(v.t)], de: (x, y) => (62 - y) / 13 } },
    ...cuenta,
    dib: v => H.noche(184) + H.p('M0 62 H340 V170 Q340 184 326 184 H14 Q0 184 0 170 Z', 'agua2') + H.p('M0 184 V58 Q8 34 34 30 Q70 24 84 48 Q100 80 98 120 L108 184 Z', 'piedra2') + H.p('M34 30 Q70 24 84 48 Q92 66 95 88 Q70 60 34 30 Z', 'velo2') + H.l(50, 62, 106, 62, 'lio grueso') + H.t(40, 67, '0', 'b ho', 'end')
      + lista(11, i => i - 8).filter(k => k).map(k => H.l(100, RY(k), 109, RY(k), 'li') + (k % 2 ? '' : H.t(118, RY(k) + 4, sg(k), 's hm', 'start'))).join('') + H.l(112, 62, 336, 62, 'lib fino')
      + H.g(286, RY(v.p), 1, H.p('M-16 0 Q-4 -11 14 0 Q-4 11 -16 0 Z M12 0 L24 -8 V8 Z', 'oro') + H.c(-8, -2, 1.6, 'negro'), 0, 'pez') + H.t(286, RY(v.p) + 24, 'el pez', 's ho') + foca(188, RY(v.t)),
    lee: v => `$${v.t}$`, dice: v => (v.t > 0 ? 'La foca está fuera del agua, sobre la raya.' : v.t ? `La foca está ${-v.t} ${v.t === -1 ? 'metro' : 'metros'} bajo la raya.` : 'La foca está justo en la raya: en 0.'),
  };
  // El termómetro se acuesta y queda la recta. g: 0 de pie, 1 acostado; x: ficha; muda: solo se leen el 0 y el 3.
  const AC = (v, n, d = 0) => { const a = v.g * Math.PI / 2, u = 9.6 + 8.4 * v.g, cx = 170, cy = 88 - 6 * v.g; return [cx + Math.sin(a) * n * u + Math.cos(a) * d, cy - Math.cos(a) * n * u + Math.sin(a) * d]; };
  M['nr-sg-acuesta'] = {
    alto: 176, v: { g: 0, x: 0, f: 0, z: 0, muda: 0 },
    mandos: { x: { et: 'Dónde está la ficha', min: -8, max: 8, paso: 1, cara: 'h', en: v => [170 + v.x * 18, 82], de: x => (x - 170) / 18 } },
    ...cuenta,
    dib(v) {
      const P = (n, d) => AC(v, n, d), pg = pts => pts.map((q, i) => `${i ? 'L' : 'M'}${q.map(K0 => R(K0 * 10) / 10).join(' ')}`).join(' ');
      let s = H.noche(176) + H.f(v.z, H.r(P(-8.6, 0)[0], 42, Math.max(0, P(0, 0)[0] - P(-8.6, 0)[0] - 8), 20, 'agua2', 8) + H.r(178, 42, Math.max(0, P(8.6, 0)[0] - 178), 20, 'rojo2', 8) + H.t(94, 56, 'negativos', 's') + H.t(250, 56, 'positivos', 's'), 'zonas');
      s += H.p(`${pg([P(-8.7, -8), P(8.7, -8), P(8.7, 8), P(-8.7, 8)])} Z`, 'papel') + H.p(pg([P(-8.4, 0), P(0, 0)]), 'lia grueso');
      for (let n = -8; n <= 8; n++) s += H.l(...P(n, 8), ...P(n, n ? 14 : 20), n ? 'li' : 'lio') + ((v.muda && n && n !== 3) || (n % 2 && v.g < 0.5) ? '' : H.t(P(n, 27)[0], P(n, 27)[1] + 6, sg(n), n ? 's hm' : 'ho'));
      const k = Math.abs(v.x);
      if (v.f > 0.01) s += H.f(v.f, lista(Math.ceil(k - 0.02), i => { const d = Math.sign(v.x), a = 170 + d * i * 18, b = 170 + d * Math.min(k, i + 1) * 18; return H.p(`M${a} 70 Q${(a + b) / 2} ${70 - 14 * Math.min(1, k - i)} ${b} 70`, 'lio'); }).join('') + H.c(170 + v.x * 18, 82, 9, 'oro'), 'ficha');
      return s;
    },
    lee: v => `$${v.x}$`, dice: v => (v.x ? `${Math.abs(v.x)} ${Math.abs(v.x) === 1 ? 'paso' : 'pasos'} a la ${v.x > 0 ? 'derecha' : 'izquierda'} del 0.` : 'Estás en el 0. Decide hacia qué lado vas.'),
  };
  // Un lazo que va de −k a k: cuántos enteros encierra.
  M['nr-sg-lazo'] = {
    alto: 150, v: { k: 1 },
    mandos: { k: { et: 'Hasta dónde llega el lazo', min: 1, max: 7, paso: 1, cara: 'h', en: v => [170 + v.k * 21 + 12, 66], de: x => (x - 182) / 21 } },
    calc: v => ({ n: 2 * v.k + 1 }),
    dib: v => H.noche(150) + H.r(158 - v.k * 21, 38, 24 + v.k * 42, 56, 'velo2', 28) + H.l(12, 66, 328, 66) + lista(15, i => i - 7).map(n => H.c(170 + n * 21, 66, 7, Math.abs(n) > v.k + 0.4 ? 'gris2' : n ? (n > 0 ? 'rojo' : 'azul') : 'oro') + H.t(170 + n * 21, 116, sg(n), Math.abs(n) > v.k + 0.4 ? 's hm' : 's')).join(''),
    lee: (v, c) => `$n = ${c.n}$`, dice: (v, c) => `De ${sg(-v.k)} a ${v.k}: el lazo encierra ${c.n} enteros.`,
  };
  // Tres noches, tres termómetros. La del medio (c) se mueve; r: rayas para comparar.
  const NY = t => 62 - t * 9;
  M['nr-sg-noches'] = {
    alto: 176, v: { a: 0, b: 0, c: 0, m: 0, r: 0 },
    mandos: { c: { et: 'La noche del medio', min: -9, max: 4, paso: 1, cara: 'v', en: v => [170, NY(v.c)], de: (x, y) => (62 - y) / 9 } },
    ...cuenta,
    dib(v) {
      const uno = (x, t, xk, cls) => termo(x, 24, 146, NY(t), xk, t < -0.05 ? 'azul' : 'rojo') + H.r(x + 16, NY(t) - 12, 34, 23, 'hueco', 7) + H.t(x + 33, NY(t) + 4, sg(t), cls);
      return H.noche(176) + H.suelo(152, 176, 'nieve') + nieva(1) + H.l(14, 62, 326, 62, 'lio pun') + H.t(20, 56, '0', 'ho', 'start') + H.f(v.r, H.l(76, NY(v.a), 326, NY(v.a), 'lia pun') + H.l(14, NY(v.b), 260, NY(v.b), 'lia pun'), 'rayas')
        + uno(76, v.a, 'noche1', 'ha') + uno(260, v.b, 'noche3', 'ha') + H.f(v.m, uno(170, v.c, 'noche2', 'ho'), 'medio');
    },
    lee: v => (v.c < v.b && v.c > v.a ? `$${v.a} < ${v.c} < ${v.b}$` : v.c === v.a ? `$${v.c} = ${v.a}$` : `$${Math.min(v.c, v.a)} < ${Math.max(v.c, v.a)}$`),
    dice: v => (v.c >= v.b ? `${sg(v.c)} no es menor que ${sg(v.b)}: todavía hace menos frío.` : v.c <= v.a ? v.c === v.a ? `${sg(v.c)} no es mayor que ${sg(v.a)}: es la misma noche.` : `Te pasaste: con ${sg(v.c)} ya no es mayor que ${sg(v.a)}.` : `${sg(v.c)} queda entre las dos noches.`),
  };
  // Media vuelta por cada signo menos: a, el número; n, cuántos menos hay; k, cuántos se han aplicado.
  const CHX = (v, i) => 170 + (i - v.n / 2) * 34;   // i = 0 … n − 1 menos; i = n, el número
  M['nr-sg-vuelta'] = {
    alto: 184, v: { a: 3, n: 1, k: 0, d: 0 },
    mandos: { k: { et: 'Cuántos menos se han leído', min: 0, max: 3, paso: 1, cara: 'h', inv: [1], en: v => [CHX(v, v.n - v.k), 54], de: (x, y, v) => v.n - ((x - 170) / 34 + v.n / 2), limita: v => v.k <= v.n } },
    ...cuenta,
    dib(v) {
      const U = 32, cy = 120, g = v.k * Math.PI, x = 170 + v.a * U * Math.cos(g), y = cy - Math.abs(v.a * U * Math.sin(g)) * 0.72;
      let s = H.noche(184) + H.l(22, cy, 318, cy) + lista(9, i => i - 4).map(n => H.l(170 + n * U, cy - 4, 170 + n * U, cy + 4, n ? 'li' : 'lio') + H.t(170 + n * U, cy + 21, sg(n), n ? 's hm' : 'ho')).join('');
      s += H.f(v.d, H.p(`M170 ${cy + 28} H${170 + v.a * U} M170 ${cy + 28} H${170 - v.a * U}`, 'lil') + H.t(170 - v.a * U / 2, cy + 42, `${v.a} pasos`, 's hl') + H.t(170 + v.a * U / 2, cy + 42, `${v.a} pasos`, 's hl'), 'pasos');
      s += H.l(170, cy, x, y, 'lio') + H.c(170, cy, 5, 'oro') + H.f(1, H.c(x, y, 12, 'oro') + H.c(x - 4, y - 4, 3.5, 'brillo'), 'disco');
      if (v.d > 0.5) return s;
      for (let i = 0; i <= v.n; i++) { const on = i === v.n || v.n - i <= v.k + 0.01; s += H.f(1, H.r(CHX(v, i) - 14, 8, 28, 28, on ? 'oro' : 'gris2', 7) + `<text class="xt ${on ? 'tinta' : 'ht'} b" x="${CHX(v, i)}" y="28" style="text-anchor:middle">${i < v.n ? '−' : v.a}</text>`, `letra${i}`); }
      return s;
    },
    lee: v => (v.k < 0.5 ? `$${v.a}$` : `$${'-('.repeat(Math.max(0, v.k - 1))}${v.k ? '-' : ''}${v.a}${')'.repeat(Math.max(0, v.k - 1))} = ${v.k % 2 ? -v.a : v.a}$`),
    dice: v => (v.k < 0.5 ? 'Arrastra hacia la izquierda para ir leyendo los menos.' : `${v.k} ${v.k === 1 ? 'media vuelta' : 'medias vueltas'}: el disco está en ${v.k % 2 ? sg(-v.a) : v.a}.`),
  };
  // Un camino con números y alguien que lo recorre. a: de dónde sale; x: dónde va; b: bandera (99 = no hay); modo: qué se escribe.
  const CX = n => 170 + n * 18;
  const trineo = (x, y, izq) => H.g(x, y, 1, `<g transform="scale(${izq ? -1 : 1} 1)">` + H.e(0, 1, 26, 3, 'sombra') + H.p('M-24 -2 H18 Q26 -3 26 -11', 'lio') + H.r(-20, -14, 32, 9, 'barro2', 3) + H.p('M-14 -14 Q-16 -36 -4 -37 Q8 -36 7 -14 Z', 'tela1') + H.p('M-4 -37 Q8 -36 7 -14 H1 Z', 'velo') + H.c(-3, -44, 8, 'piel1') + H.p('M-12 -44 Q-12 -55 -3 -55 Q6 -55 6 -44 Q-3 -49 -12 -44 Z', 'barro2') + H.p('M4 -27 L16 -22', 'brazo tela1') + '</g>', 0, 'trineo');
  const bandera = (x, y, cls, xk) => H.f(1, H.l(x, y, x, y - 40, 'lib') + H.p(`M${x} ${y - 40} L${x + 18} ${y - 33} L${x} ${y - 26} Z`, cls), xk);
  const camino = (v, fig, fondo) => {
    const x = CX(v.x), a = CX(v.a), n = Math.abs(v.x - v.a), d = Math.sign(v.x - v.a), y = 116;
    let s = fondo + (v.b < 90 ? bandera(CX(v.b), y, 'lima', 'meta') : '') + H.l(16, y + 6, 324, y + 6, 'lig') + H.l(a, y + 6, x, y + 6, d < 0 ? 'lia grueso' : 'lio grueso');
    for (let t = -8; t <= 8; t++) s += H.l(CX(t), y + 2, CX(t), y + (t ? 10 : 14), t ? 'lig fino' : 'lig') + `<text class="xt s ${t ? 'tinta' : 'tinta b'}" x="${CX(t)}" y="${y + 30}" style="text-anchor:middle">${sg(t)}</text>`;
    return s + H.f(v.p ?? 1, `<text class="xt tinta" x="${Math.max(50, Math.min(290, (x + a) / 2))}" y="${y + 50}" style="text-anchor:middle">${R(n) ? `${R(n)} ${R(n) === 1 ? 'paso' : 'pasos'}` : ''}</text>`, 'cuantos') + fig(x, y + 2, v.x < v.a - 0.01);
  };
  const LEECAMINO = {
    abs: v => `$|{${v.x}}| = ${Math.abs(v.x)}$`, dist: v => `$\\text{de } {${v.a}} \\text{ a } {${v.x}}: \\ ${Math.abs(v.x - v.a)}$`,
    suma: v => `$${v.a} + ${par(v.x - v.a)} = ${v.x}$`, resta: v => `$${v.a} - ${par(v.a - v.x)} = ${v.x}$`,
  };
  const nevado = H.noche(174) + H.p('M0 100 L46 58 L84 88 L132 40 L180 86 L226 56 L272 92 L312 62 L340 84 V110 H0 Z', 'monte') + H.p('M132 40 L117 55 L126 58 L133 53 L141 60 L148 55 Z M226 56 L213 67 L222 70 L230 66 L240 70 L243 68 Z', 'nieve') + H.suelo(98, 174, 'nieve');
  const carpa = H.g(170, 100, 1, H.p('M-22 0 L0 -34 L22 0 Z', 'oro') + H.p('M0 -34 L22 0 H8 Z', 'velo') + H.p('M-6 0 L0 -20 L6 0 Z', 'hueco'), 0, 'carpa');
  M['nr-sg-trineo'] = {
    alto: 174, v: { a: 0, x: 0, b: 99, modo: 'abs', p: 1 },
    mandos: { x: { et: 'Dónde está el trineo', min: -8, max: 8, paso: 1, cara: 'h', en: v => [CX(v.x), 122], de: x => (x - 170) / 18 } },
    ...cuenta, dib: v => camino(v, trineo, nevado + carpa), lee: v => LEECAMINO[v.modo](v),
    dice: v => (v.x === v.a ? 'Aún no se ha movido.' : `Ha recorrido ${Math.abs(v.x - v.a)} ${Math.abs(v.x - v.a) === 1 ? 'paso' : 'pasos'} hacia la ${v.x > v.a ? 'derecha' : 'izquierda'}.`),
  };
  // Dos vigías saben a qué distancia está el trineo, no de qué lado. c, d: iglesia; e, h: cabaña; r1, r2: se abren las distancias.
  const iglesia = (x, y, on) => H.g(x, y, 0.8, H.r(-12, -34, 40, 34, 'barro') + H.p('M-14 -34 H30 L22 -48 H-10 Z', 'rojo2') + H.r(-14, -54, 16, 54, 'papel') + H.p('M-17 -54 L-6 -80 L5 -54 Z', 'piedra2') + H.r(-10, -44, 8, 11, on ? 'luna' : 'hueco', 3) + H.r(10, -24, 8, 11, on ? 'luna' : 'hueco', 3), 0, 'iglesia');
  const cabana = (x, y, on) => nom(H.casa(x, y, 0.8, 'barro2'), 'cabana') + H.r(x + 9, y - 21, 8, 8, on ? 'luna' : 'hueco', 1);
  M['nr-sg-vigias'] = {
    alto: 176, v: { c: 2, d: 4, e: -5, h: 3, r1: 0, r2: 0, x: 0, tr: 1 },
    mandos: { x: { et: 'Dónde está el trineo', min: -8, max: 8, paso: 1, cara: 'h', en: v => [CX(v.x), 122], de: x => (x - 170) / 18 } },
    calc: v => ({ i: Math.abs(v.x - v.c) === v.d, j: Math.abs(v.x - v.e) === v.h }),
    dib(v, K, c) {
      const y = 116, i = v.tr < 0.5 || Math.abs(Math.abs(v.x - v.c) - v.d) < 0.01, j = v.tr < 0.5 || Math.abs(Math.abs(v.x - v.e) - v.h) < 0.01;
      const brazos = (o, d, r, cls, yy, xk) => H.f(r > 0.01 ? 1 : 0, [-1, 1].map(q => H.p(`M${CX(o)} ${yy} H${CX(o + q * d * r)}`, cls) + H.c(CX(o + q * d * r), yy, 7, cls === 'lio' ? 'oro' : 'verde')).join(''), xk);
      let s = H.noche(176) + H.suelo(98, 176, 'nieve') + iglesia(CX(v.c), 100, i) + cabana(CX(v.e), 100, j) + H.t(CX(v.c) + 2, 24, `a ${v.d}`, 'ho') + H.t(CX(v.e), 40, `a ${v.h}`, 'hl') + H.l(16, y + 6, 324, y + 6, 'lig');
      for (let t = -8; t <= 8; t++) s += H.l(CX(t), y + 2, CX(t), y + (t ? 10 : 14), 'lig fino') + `<text class="xt s tinta" x="${CX(t)}" y="${y + 30}" style="text-anchor:middle">${sg(t)}</text>`;
      return s + brazos(v.c, v.d, v.r1, 'lio', 158, 'brazo1') + brazos(v.e, v.h, v.r2, 'liv', 168, 'brazo2') + H.f(v.tr, trineo(CX(v.x), 118, v.x < 0), 'viajero');
    },
    lee: v => `$|{${v.x}} - ${par(v.c)}| = ${Math.abs(v.x - v.c)} \\qquad |{${v.x}} - ${par(v.e)}| = ${Math.abs(v.x - v.e)}$`,
    dice: (v, c) => (c.i && c.j ? 'Las dos ventanas encendidas.' : c.i ? 'La iglesia dice que sí; la cabaña, que no.' : c.j ? 'La cabaña dice que sí; la iglesia, que no.' : 'Ninguna ventana se enciende: ninguna distancia cuadra.'),
  };
  // Dos patinadores atados: uno en x y el otro siempre en su opuesto.
  M['nr-sg-patines'] = {
    alto: 168, v: { x: 3 },
    mandos: { x: { et: 'Dónde está x', min: -8, max: 8, paso: 1, cara: 'h', en: v => [CX(v.x), 122], de: x => (x - 170) / 18 } },
    ...cuenta,
    dib: v => H.noche(168) + H.p('M0 92 L60 66 L110 90 L190 60 L250 88 L300 70 L340 90 V108 H0 Z', 'monte') + H.suelo(96, 168, 'vidrio') + H.l(170, 22, 170, 118, 'lio pun') + H.l(16, 122, 324, 122, 'lig')
      + lista(17, i => i - 8).map(t => H.l(CX(t), 118, CX(t), 126, 'lig fino') + `<text class="xt s tinta" x="${CX(t)}" y="150" style="text-anchor:middle">${sg(t)}</text>`).join('')
      + nom(H.persona(CX(-v.x), 119, 0.86, { tela: 3, pelo: 'gorro', mano: [v.x > 0 ? 13 : -13, -34] }), 'opuesto') + H.t(CX(-v.x), 42, '−x', 'b hl') + nom(H.persona(CX(v.x), 119, 0.86, { tela: 1, pelo: 'gorro', mano: [v.x > 0 ? -13 : 13, -34] }), 'equis') + H.t(CX(v.x), Math.abs(v.x) < 1 ? 22 : 42, 'x', 'b ha'),
    lee: v => `$x = ${v.x} \\qquad {-x} = ${-v.x || 0}$`, dice: v => (v.x > 0 ? 'x es positivo, así que su opuesto queda bajo cero.' : v.x ? 'x ya es negativo. Mira de qué lado quedó −x.' : 'El 0 es su propio opuesto.'),
  };
  // Loma, Montana: el día que más ha cambiado la temperatura. De tres en tres grados.
  const LY = t => 26 + (12 - t) * 2.35;
  M['nr-sg-loma'] = {
    alto: 190, v: { t: -48 },
    mandos: { t: { et: 'Temperatura', min: -48, max: 12, paso: 3, cara: 'v', en: v => [78, LY(v.t)], de: (x, y) => 12 - (y - 26) / 2.35 } },
    calc: v => ({ d: v.t + 48 }),
    dib(v, K, c) {
      const f = cl(1 - c.d / 57);
      let s = H.noche(190) + H.p('M120 128 L176 70 L214 108 L262 52 L340 124 V150 H120 Z', 'monte') + H.suelo(140, 190) + H.f(f, H.suelo(140, 190, 'nieve') + H.p('M176 70 L160 87 L170 90 L178 84 L188 90 L193 87 Z M262 52 L243 73 L254 78 L264 70 L276 78 L283 71 Z', 'nieve'), 'nieve') + nieva(f) + H.casa(262, 158, 1.05) + H.r(26, 12, 44, 166, 'hueco', 8);
      s += H.f(1 - f, H.p('M136 40 Q160 30 184 40 T232 40 M150 54 Q172 45 194 54 T238 54', 'lio'), 'viento') + termo(78, 26, 167, LY(v.t), 'termo', v.t < 0 ? 'azul' : 'rojo') + [-48, -36, -24, -12, 0, 12].map(k => H.l(60, LY(k), 68, LY(k), k ? 'li' : 'lio') + H.t(54, LY(k) + 4, sg(k), k ? 's hm' : 'ho', 'end')).join('');
      return s + H.l(100, 167, 100, LY(v.t), 'lil') + H.t(110, 184, `${R(v.t) < 0 ? 'bajo cero' : 'sobre cero'}`, `s ${f > 0.4 ? 'tinta' : 'ha'}`, 'start');
    },
    lee: (v, c) => `$\\text{de } {-48} \\text{ a } {${v.t}}: \\ ${c.d}$`, dice: v => (v.t < 0 ? `Va en ${sg(v.t)}. Al 0 le faltan ${-v.t}.` : v.t ? `Ya pasó el 0: va ${v.t} grados arriba.` : 'Llegó al 0. Lo subido hasta aquí son 48.'),
  };
  M['nr-sg-v1'] = hisVueltas([
    () => H.suelo(128, 180, 'nieve') + H.r(150, 92, 120, 38, 'rojo2', 4) + H.r(150, 92, 120, 8, 'nieve', 3) + [168, 198, 228].map(x => H.r(x, 106, 16, 12, 'luna', 2)).join('') + bandera(292, 132, 'azul', 'polo') + termo(62, 36, 138, 126, 'frio', 'azul') + H.t(200, 62, '−89.2°', 'B ha') + nieva(1),
    () => H.p('M0 62 H112 L160 142 H250 L292 70 H340 V166 Q340 180 326 180 H14 Q0 180 0 166 Z', 'barro2') + H.p('M0 62 H112 L118 72 H0 Z', 'agua') + H.p('M148 122 H262 L250 142 H160 Z', 'agua') + H.l(112, 62, 336, 62, 'lio pun') + H.t(326, 54, '0: nivel del mar', 's ho', 'end') + H.l(205, 66, 205, 118, 'lib') + H.t(205, 166, 'mar Muerto: bajo −400 m', ''),
    () => H.suelo(120, 180, 'nieve') + H.g(170, 118, 1.7, H.p('M-34 6 L-28 -30 L24 -34 L34 4 L16 14 H-20 Z', 'vidrio') + H.p('M-20 4 Q-24 -12 -8 -14 Q-2 -24 8 -20 Q20 -18 18 -8 Q14 4 -20 4 Z', 'barro2') + H.p('M-14 4 Q-22 -4 -10 -8 Q0 -6 -4 4 Z', 'barro') + H.c(9, -16, 3.4, 'oro') + H.c(9, -16, 1.6, 'negro') + H.p('M-24 -4 L-20 -24 L-8 -26 L-16 -4 Z', 'brillo'), 0, 'rana') + nieva(1),
    () => H.p('M0 120 L70 62 L140 112 L220 54 L340 124 V166 Q340 180 326 180 H14 Q0 180 0 166 Z', 'monte') + H.suelo(132, 180, 'hoja2') + [[92, 158, 1], [236, 166, 1.2]].map(([x, y, s], i) => H.g(x, y, s, H.r(-9, -54, 18, 54, 'barro2', 6) + H.r(1, -54, 8, 54, 'velo', 6) + [-70, -46, -22, 0, 22, 46, 70].map(a => `<g transform="translate(0 -54) rotate(${a})">${H.e(0, -17, 5, 18, 'nieve')}</g>`).join('') + H.c(0, -56, 7, 'oro'), 0, `frailejon${i}`)).join('') + H.t(166, 34, 'madrugada: bajo cero', 's'),
  ]);

  xpNarra('ari-signos-1', {
    historia: simMira('nr-sg-celsius', 'Esta es la historia de un termómetro que contaba **al revés**.', {}, [
      ['Upsala, Suecia, 1742. Anders Celsius quiere un termómetro que diga lo mismo en todas partes.', {}],
      ['Escoge dos marcas que cualquiera puede repetir: el agua que hierve y el agua que se congela.', { marcas: 1 }],
      ['Entre las dos pone cien grados. Pero los escribe así: 0 donde hierve, 100 donde se congela.', { lab: 1 }],
      ['Con su escala, el frío hace crecer el número.', { t: 12, lee: 1 }],
      ['Hoy la usamos volteada. Y entonces, ¿qué número le toca al frío que pasa del cero?', { flip: 1, t: -10, q: 1 }],
    ], 'Al voltear la escala hicieron falta números **del otro lado del cero**.'),
    recuerda: xpLazo('ari-operar-2', simHaz('nr-sg-vieja', 'Empieza con una **resta**. Una tarde, el termómetro de Celsius marcó **85**. Lleva el mercurio hasta ahí.',
      { v: { k: 40 }, hasta: (c, v) => v.k === 85, sol: { k: 85 }, predice: { q: '¿Cuánto marcaría uno de hoy?', ops: ['85', '25', '15'], bien: 2, porque: 'Le faltaban 15 para el hielo, que hoy es el 0: 100 − 85 = 15.' } }, 'Las dos escalas miden el mismo calor, contado desde puntas opuestas.')),
    ideas: [
      ['Bajo cero', ['sg-altura'],
        simMira('nr-sg-termo', 'En el termómetro de hoy, el **0** es la frontera donde el agua se congela. ¿Y si hace más frío?', { t: 4, l: 1 }, [
          ['Por encima del cero contamos como siempre: cuatro grados.', {}, '$4$'],
          ['Cae la noche y el mercurio baja al 0. El charco empieza a volverse hielo.', { t: 0 }, '$0$'],
          ['Sigue el frío y el mercurio sigue bajando: cinco marcas más.', { t: -5 }, '$-5$'],
          ['Son cinco grados bajo cero. Se escribe con un menos y se lee «menos cinco».', {}, '$-5$'],
          ['Ese menos no resta nada: dice de qué lado del cero estás.', { z: 1 }, '$-5 \\qquad +5$'],
        ], '**Negativo**: bajo cero, con signo menos. **Positivo**: sobre cero, sin signo o con +.'),
        simHaz('nr-sg-roca', 'En 1731 Celsius mandó tallar una raya en una roca de focas, a ras del mar: ese es el **0**. Lleva la foca a **4 metros bajo** la raya.',
          { hasta: (c, v) => v.t === -4, sol: { t: -4 }, predice: { q: 'El pez está en −7. ¿Quién queda más hondo?', ops: ['La foca', 'El pez', 'Igual'], bien: 1, porque: 'La foca queda en −4. El −7 está más abajo: más lejos de la raya.' } }, 'Bajo la raya, menos. Cuatro metros abajo es $-4$.')],
      ['La recta', ['recta-muda'],
        simMira('nr-sg-acuesta', 'Un termómetro **acostado** sirve para ubicar cualquier número con signo.', {}, [
          ['Aquí está de pie, con el 0 en la mitad.', {}],
          ['Se acuesta: lo de arriba queda a la derecha y lo de abajo, a la izquierda.', { g: 1 }],
          ['Es la recta numérica. Negativos a la izquierda del 0, positivos a la derecha.', { z: 1 }],
          ['El −4 está a cuatro pasos del 0, hacia la izquierda. El 0 no cuenta como paso.', { x: -4, f: 1 }, '$-4$'],
          ['Todos juntos, con el 0, son los números enteros.', { x: 0 }, '$\\ldots, -2, -1, 0, 1, 2, \\ldots$'],
        ], 'El signo dice **hacia dónde**; la cifra, **cuántos pasos** desde el 0.'),
        simHaz('nr-sg-acuesta', 'A esta recta se le borraron casi todos los números. Lleva la ficha al **−6**.',
          { v: { g: 1, f: 1, muda: 1 }, hasta: (c, v) => v.x === -6, sol: { x: -6 }, predice: { q: '¿A cuántas marcas del 3 queda?', ops: ['3', '6', '9'], bien: 2, porque: 'Del 3 al 0 hay 3 marcas y del 0 al −6, otras 6: son 9.' } }, 'Seis pasos a la izquierda del 0: ahí vive el $-6$.'),
        xpLazo('alg-0a', simHaz('nr-sg-lazo', 'Los enteros forman un **conjunto**. Agranda el lazo hasta encerrar todos los que van de **−5 a 5**.',
          { hasta: (c, v) => v.k === 5, sol: { k: 5 }, predice: { q: '¿Cuántos elementos tendrá?', ops: ['10', '11', '5'], bien: 1, porque: 'Cinco negativos, cinco positivos y el 0, que también es entero.' } }, 'El 0 no es positivo ni negativo, pero **sí** es entero.'))],
      ['Quién es menor', ['sg-orden'],
        simMira('nr-sg-noches', 'En Upsala se anota el clima desde 1722. Compara dos noches: **−8** y **−3** grados.', {}, [
          ['La primera noche, el mercurio baja ocho marcas.', { a: -8 }, '$-8$'],
          ['La segunda baja solo tres. Hizo menos frío.', { b: -3 }, '$-3$'],
          ['Menor es el que queda más abajo; en la recta, más a la izquierda.', { r: 1 }, '$-8 < -3$'],
          ['El signo < se lee «es menor que» y su punta señala al menor.', {}, '$-8 < -3$'],
          ['Ojo: 8 es mayor que 3, pero bajo cero se voltea. Y 2 es mayor que los dos.', { m: 1, c: 2 }, '$-8 < -3 < 2$'],
        ], 'Entre dos negativos es menor **el que está más lejos del 0**.'),
        simHaz('nr-sg-noches', 'Busca una noche **más fría que −6**, pero **menos fría que −8**. Mueve el termómetro del medio.',
          { v: { a: -8, b: -6, c: -2, m: 1, r: 1 }, hasta: (c, v) => v.c === -7, sol: { c: -7 }, predice: { q: '¿Cuál sirve?', ops: ['−5', '−7', '7'], bien: 1, porque: '−7 está debajo de −6 y encima de −8. El −5 es menos frío que −6.' } }, '$-8 < -7 < -6$: de más frío a menos frío.')],
      ['El opuesto', ['sg-espejo'],
        simMira('nr-sg-vuelta', 'Los suecos voltearon la escala. También se puede **voltear un número** alrededor del 0.', { a: 3, n: 1 }, [
          ['El disco está en 3, a la derecha del 0.', {}, '$3$'],
          ['Media vuelta alrededor del 0 y cae en −3. Ese es el opuesto de 3.', { k: 1 }, '$-3$'],
          ['Los dos quedan a tres pasos del 0, en lados contrarios.', { d: 1 }],
          ['¿Y el opuesto de −3? Otra media vuelta: regresa al 3.', { d: 0, n: 2, k: 2 }, '$-(-3) = 3$'],
          ['Un menos delante de un paréntesis pide el opuesto de lo que hay adentro.', {}, '$-(-3) = 3$'],
        ], 'Cada menos es **media vuelta**: cambia de lado y conserva la distancia al 0.'),
        simHaz('nr-sg-vuelta', 'Aquí hay **tres** menos: **−(−(−4))**. Léelos de adentro hacia afuera, arrastrando hacia la izquierda.',
          { v: { a: 4, n: 3, k: 0 }, hasta: (c, v) => v.k === 3, sol: { k: 3 }, predice: { q: '¿Dónde termina el disco?', ops: ['En −4', 'En 4', 'En −12'], bien: 0, porque: 'Tres medias vueltas: −4, luego 4, luego −4. La distancia no crece.' } }, 'Vueltas impares, del otro lado; vueltas pares, donde empezó.')],
      ['El valor absoluto', ['sg-gemelos'],
        simMira('nr-sg-trineo', 'En 1736 Celsius viajó a Laponia para medir la Tierra. Un trineo no sabe de signos: cuenta **pasos**.', {}, [
          ['El campamento es el 0. El trineo sale hacia la derecha y llega al 6.', { x: 6 }, '$6$'],
          ['Otro día va a la izquierda y llega al −6. También recorrió seis pasos.', { x: -6 }, '$-6$'],
          ['Esa distancia al 0 es el valor absoluto. Se escribe entre dos rayitas.', {}, '$|{-6}| = 6$'],
          ['Una distancia no puede ser negativa: el resultado nunca lleva menos.', { x: 6 }, '$|6| = 6$'],
          ['Y si no se mueve, no recorre nada.', { x: 0 }, '$|0| = 0$'],
        ], 'Valor absoluto: **distancia al 0**. Lo comparten un número y su opuesto.'),
        simHaz('nr-sg-trineo', 'El trineo está en **3**. Llévalo al lado **izquierdo**, un paso más lejos del campamento que ahora.',
          { v: { x: 3 }, hasta: (c, v) => v.x === -4, sol: { x: -4 }, predice: { q: '¿En qué número quedará?', ops: ['2', '−2', '−4'], bien: 2, porque: '|3| = 3 y |−4| = 4. Está más lejos del 0, aunque −4 es menor que 3.' } }, '$-4 < 3$, pero $|{-4}| > |3|$: menor no es lo mismo que más cerca.')],
      ['La distancia', ['sg-pasos-entre', 'dos-radares'],
        simMira('nr-sg-trineo', '¿Y la distancia entre dos lugares que **no** son el campamento? También se cuenta en pasos.', { a: -4, x: -4, b: 3, modo: 'dist' }, [
          ['El trineo está en −4 y quiere llegar a la bandera, en 3.', {}],
          ['Primero llega al 0: cuatro pasos.', { x: 0 }, '$4$'],
          ['Después sigue hasta el 3: tres más. En lados distintos, se suman.', { x: 3 }, '$4 + 3 = 7$'],
          ['Ahora de −8 a −2, los dos del mismo lado.', { a: -8, x: -8, b: -2 }],
          ['Ahí se restan: ocho menos dos son seis pasos.', { x: -2 }, '$8 - 2 = 6$'],
        ], 'Lados distintos del 0: se **suman** las distancias. Mismo lado: se **restan**.'),
        xpLazo('ari-operar-2', simHaz('nr-sg-trineo', 'El trineo está en **−5** y la bandera, en **4**. Llévalo hasta ella.',
          { v: { a: -5, x: -5, b: 4, modo: 'dist' }, hasta: (c, v) => v.x === 4, sol: { x: 4 }, predice: { q: '¿Cuántos pasos dará?', ops: ['1', '9', '8'], bien: 1, porque: 'Cinco hasta el 0 y cuatro más: 5 + 4 = 9. Restar valdría en el mismo lado.' } }, 'El 0 parte el camino en dos tramos que se **suman**.')),
        simMira('nr-sg-vigias', 'Hay niebla. Dos vigías oyen el trineo y saben **a qué distancia** está, pero no de qué lado.', { c: 3, d: 4, e: -3, h: 2, tr: 0 }, [
          ['La iglesia está en el 3 y oye el trineo a 4 pasos.', {}],
          ['Puede estar a la izquierda o a la derecha: en −1 o en 7.', { r1: 1 }, '$-1 \\quad \\text{o} \\quad 7$'],
          ['La cabaña está en el −3 y lo oye a 2 pasos: en −5 o en −1.', { r2: 1 }, '${-5} \\quad \\text{o} \\quad {-1}$'],
          ['Solo el −1 aparece en las dos listas. Ahí está.', { x: -1, tr: 1 }, '$-1$'],
        ], 'Una distancia deja **dos** lugares. La segunda decide cuál es.'),
        xpLazo('alg-0c', simHaz('nr-sg-vigias', 'La iglesia, en 2, lo oye a **4**; la cabaña, en −5, a **3**. Mueve el trineo hasta que las **dos** ventanas se enciendan.',
          { v: { x: 0 }, hasta: c => c.i && c.j, sol: { x: -2 }, predice: { q: '¿Cuántos lugares cumplen las dos?', ops: ['Cuatro', 'Dos', 'Uno'], bien: 2, porque: '{−2, 6} y {−8, −2} solo comparten el −2: es su intersección.' } }, 'Cumplir las dos pistas es estar en la **intersección**.'))],
    ],
    aparece: simMira('nr-sg-v1', 'En cuanto hay un **punto de partida**, aparecen números a los dos lados.', {}, [
      ['Base Vostok, Antártida, 1983: la temperatura del aire más baja que se ha medido en la Tierra.', {}, '$-89.2^{\\circ}$'],
      ['La orilla del mar Muerto queda a más de 400 metros por debajo del nivel del mar.', { s: 1 }, '$-400$'],
      ['La rana de bosque pasa el invierno bajo cero, medio congelada. En primavera vuelve a saltar.', { s: 2 }],
      ['En un páramo de Colombia puede helar de madrugada y hacer sol a mediodía. Los frailejones viven así.', { s: 3 }],
    ], 'Temperaturas, alturas, pisos o deudas: primero se decide dónde está el **0**.'),
    error: simHaz('nr-sg-patines', 'Error común: creer que **−x** siempre es negativo. Los patinadores van en **x** y en su opuesto, **−x**. Mueve x hasta que **−x valga 5**.',
      { hasta: (c, v) => v.x === -5, sol: { x: -5 }, predice: { q: '¿Puede −x ser positivo?', ops: ['Nunca', 'Sí, si x < 0', 'Solo si x = 0'], bien: 1, porque: '−x es el opuesto de x. Si x = −5, entonces −x = −(−5) = 5.' } }, '$-x$ se lee «el opuesto de x», no «un negativo».'),
    problema: simHaz('nr-sg-loma', 'Loma, Montana, enero de 1972. Un viento cálido subió la temperatura de **−48** a **9** grados en **un solo día**. Hazlo tú.',
      { hasta: (c, v) => v.t === 9, sol: { t: 9 }, predice: { q: '¿Cuántos grados subió?', ops: ['39', '48', '57'], bien: 2, porque: '48 hasta el 0 y 9 más: 57 grados. Es la distancia entre −48 y 9.' } }, 'Es el mayor cambio en 24 horas que se ha medido: $48 + 9 = 57$.'),
    final: simMira('nr-sg-celsius', 'Volvamos a **Upsala**. Ya sabes qué número le toca al frío que pasa del cero.', { marcas: 1, lab: 1, t: 12, lee: 1 }, [
      ['Celsius murió en 1744 sin ver su escala volteada.', {}],
      ['Poco después ya se usaba al derecho. Nadie sabe con certeza a quién se le ocurrió.', { flip: 1 }],
      ['Con el hielo en 0, una noche de invierno queda del otro lado: es negativa.', { t: -10 }, '$-10$'],
      ['La sorpresa: en la escala de Celsius esa misma noche no lleva ningún menos.', { flip: 0 }, '$110$'],
      ['El frío es el mismo. El signo depende de dónde pongas el cero.', { flip: 1 }, '$-10$'],
    ], 'Un negativo no es «menos que nada»: está **al otro lado** del punto que elegiste.'),
    cierre: 'El signo dice el lado del cero y el valor absoluto, la distancia. Más a la izquierda, menor.',
  });


  // ==================================================================================== ari-signos-2 · las varillas rojas y negras
  const tinta = (x, y, s, cls = '', a = 'middle') => `<text class="xt tinta ${cls}" x="${x}" y="${y}" style="text-anchor:${a}">${s}</text>`;
  const varilla = (x, y, cls, o, xk) => H.f(o, H.r(x - 4, y, 8, 44, cls, 4) + H.r(x - 2, y + 4, 2, 34, 'velo2', 1), xk);
  // Animales de feria. El origen, entre las patas.
  const buey = (x, y, s, xk) => H.g(x, y, s, H.e(0, 1, 25, 3, 'sombra') + H.p('M-17 -14 V0 M-9 -12 V0 M8 -12 V0 M15 -14 V0', 'pierna') + H.p('M-23 -29 Q-23 -36 -14 -36 H12 Q22 -36 21 -24 Q20 -11 10 -11 H-14 Q-23 -12 -23 -29 Z', 'barro2') + H.p('M-23 -29 Q-31 -24 -28 -12', 'lin') + H.p('M14 -34 Q16 -44 25 -42 L34 -31 Q35 -24 28 -24 Q19 -24 14 -34 Z', 'barro2') + H.e(32, -28, 4, 4, 'piel1') + H.p('M20 -42 Q17 -51 25 -53 M27 -41 Q30 -49 36 -47', 'lib') + H.c(25, -35, 1.6, 'negro'), 0, xk);
  const oveja = (x, y, s, xk) => H.g(x, y, s, H.e(0, 1, 18, 3, 'sombra') + H.p('M-9 -10 V0 M8 -10 V0', 'pierna') + [[-11, -17], [-4, -23], [5, -23], [11, -16], [0, -13], [-6, -12], [7, -11]].map(([a, b]) => H.c(a, b, 8, 'nieve')).join('') + H.e(18, -22, 6, 7, 'pelo') + H.c(20, -23, 1.2, 'nieve'), 0, xk);
  const cerdo = (x, y, s, xk) => H.g(x, y, s, H.e(0, 1, 18, 3, 'sombra') + H.p('M-10 -8 V0 M9 -8 V0', 'pierna') + H.e(0, -15, 18, 11, 'rojo') + H.p('M10 -23 L13 -31 L18 -23 Z', 'rojo2') + H.c(15, -17, 8, 'rojo') + H.e(22, -15, 3.5, 4.5, 'rojo2') + H.c(16, -20, 1.4, 'negro') + H.p('M-18 -17 Q-25 -20 -22 -25', 'lir'), 0, xk);
  // Liu Hui: túnica larga y moño.
  const liu = (x, y, s, mano) => nom(H.persona(x, y, s, { tela: 3, mano }), 'liu') + H.g(x, y, s, H.p('M-11 -30 L11 -30 L16 -2 H-16 Z', 'tela3') + H.p('M0 -30 L11 -30 L16 -2 H4 Z', 'velo') + H.c(0, -78, 5, 'pelo') + H.l(-8, -78, 8, -78, 'lio'), 0, 'tunica');
  const VX = i => 36 + i * 22;
  // La mesa de cálculo: r rojas arriba, n negras abajo, q parejas anuladas.
  const mesa = (cuerpo, alto = 176) => H.r(0, 0, 340, alto, 'barro2', 14) + H.r(12, 4, 316, 6, 'velo', 3) + H.r(12, 14, 316, alto - 28, 'papel', 8) + cuerpo;
  M['nr-sg-varillas'] = {
    alto: 176, v: { r: 0, n: 0, q: 0, modo: 'suma', a: 0 },
    mandos: {
      r: { et: 'Varillas rojas', min: 0, max: 11, paso: 1, cara: 'h', en: v => [VX(v.r), 48], de: x => (x - 36) / 22 },
      n: { et: 'Varillas negras', min: 0, max: 11, paso: 1, cara: 'h', en: v => [VX(v.n), 124], de: x => (x - 36) / 22, limita: v => v.modo !== 'resta' || v.n <= 5 },
      q: { et: 'Parejas anuladas', min: 0, max: 11, paso: 1, cara: 'h', en: v => [VX(v.q) - 11, 86], de: x => (x - 25) / 22, limita: v => v.q <= Math.min(v.r, v.n) },
    },
    calc: v => ({ t: v.r - v.n }),
    dib: v => mesa(H.l(24, 86, 316, 86, 'lig pun')
      + lista(11, i => varilla(VX(i), 26, 'rojo', cl(v.r - i) * (1 - 0.86 * cl(v.q - i)), `ro${i}`)).join('') + lista(11, i => varilla(VX(i), 102, 'negro', cl(v.n - i) * (1 - 0.86 * cl(v.q - i)), `ne${i}`)).join('')
      + H.f(cl(v.r) * cl(v.r - v.q + 0.2), tinta(306, 54, R(v.r - v.q) ? `+${R(v.r - v.q)}` : '0', 'b'), 'cr') + H.f(cl(v.n) * cl(v.n - v.q + 0.2), tinta(306, 130, R(v.n - v.q) ? `−${R(v.n - v.q)}` : '0', 'b'), 'cn')),
    lee: (v, c) => (v.modo === 'resta' ? (v.n === 5 ? `$${c.t}$` : `$${v.a} - (-${5 - v.n}) = ${c.t}$`) : !v.r ? `$${-v.n || 0}$` : !v.n ? `$${v.r}$` : v.q === Math.min(v.r, v.n) ? `$${v.r} + (-${v.n}) = ${c.t}$` : `$${v.r} + (-${v.n})$`),
    dice: v => (v.modo === 'resta' ? (v.n ? `Has sacado ${5 - v.n} ${v.n === 4 ? 'negra' : 'negras'} de la mesa.` : 'Ya no quedan negras: solo rojas.') : !v.r ? (v.n === 1 ? '1 negra: salió 1.' : `${v.n} negras: salieron ${v.n}.`) : v.q < Math.min(v.r, v.n) ? 'Todavía queda una roja frente a una negra.' : 'Ya no quedan parejas: lo que sobra es el resultado.'),
  };
  // Diez varillas en fila: k rojas y las demás negras, unidas por parejas.
  M['nr-sg-diez'] = {
    alto: 168, v: { k: 6 },
    mandos: { k: { et: 'Cuántas son rojas', min: 0, max: 10, paso: 1, cara: 'h', en: v => [38 + v.k * 26.4, 126], de: x => (x - 38) / 26.4 } },
    calc: v => ({ t: 2 * v.k - 10, p: Math.min(v.k, 10 - v.k) }),
    dib(v) {
      const X = i => 51.2 + i * 26.4, p = Math.min(v.k, 10 - v.k);
      return mesa(lista(10, i => varilla(X(i), 68, 'negro', 1, `b${i}`) + varilla(X(i), 68, 'rojo', cl(v.k - i), `a${i}`)).join('')
        + lista(5, j => { const c = 38 + v.k * 26.4, d = 13.2 + j * 26.4; return H.f(cl(p - j), H.p(`M${c - d} 64 C${c - d} ${56 - j * 7} ${c + d} ${56 - j * 7} ${c + d} 64`, 'liv'), `par${j}`); }).join(''), 168);
    },
    lee: (v, c) => `$${v.k} + (${v.k === 10 ? 0 : -(10 - v.k)}) = ${c.t}$`, dice: (v, c) => `${c.p} ${c.p === 1 ? 'pareja se anula' : 'parejas se anulan'} y ${c.t ? `sobran ${Math.abs(c.t)} ${c.t > 0 ? 'rojas' : 'negras'}` : 'no sobra nada'}.`,
  };
  // La historia: el mercado, la mesa y Liu Hui.
  M['nr-sg-mercado'] = historia({
    alto: 184, v: { r: 0, n: 0, q: 0, b: 0, c: 0, l: 0, libro: 0, eu: 0, hoy: 0 },
    dib: v => H.noche(184) + H.p('M0 92 L50 58 L96 84 L150 48 L206 86 L262 56 L340 90 V130 H0 Z', 'monte') + H.suelo(108, 184, 'hoja2')
      + H.g(66, 112, 1, H.r(-34, -40, 6, 40, 'barro2') + H.r(28, -40, 6, 40, 'barro2') + H.p('M-52 -38 Q-34 -44 -24 -62 H24 Q34 -44 52 -38 Z', 'rojo2') + H.p('M-24 -62 H24 L20 -67 H-20 Z', 'oro') + H.r(-28, -20, 56, 20, 'barro'), 0, 'puesto')
      + H.f(v.b, oveja(40, 116, 0.8, 'ov1') + oveja(82, 118, 0.8, 'ov2'), 'vende') + H.f(v.c, buey(156, 120, 0.8, 'bu'), 'compra') + H.f(v.l, liu(292, 130, 1.12, [-24, -30]), 'sabio')
      + H.f(v.libro, H.r(196, 24, 64, 46, 'papel', 4) + [34, 44, 54].map(y => H.l(204, y, 252, y, 'lig fino')).join('') + H.t(228, 86, 'año 263', 's ho'), 'pagina')
      + H.f(v.eu, H.r(186, 18, 80, 56, 'oro', 4) + tinta(226, 42, '−2 ?', 'b') + tinta(226, 62, '«absurdo»', 's') + H.t(226, 88, 'siglo XVI', 's ho'), 'europa')
      + H.f(v.hoy, H.r(178, 12, 96, 64, 'nieve', 9) + tinta(226, 32, 'tu saldo', 's') + H.r(188, 40, 76, 26, 'rojo2', 6) + H.t(226, 59, '−200', 'b') + H.t(226, 90, 'hoy', 's ho'), 'banco')
      + H.r(84, 128, 196, 52, 'barro2', 6) + H.r(90, 132, 184, 44, 'papel', 4)
      + lista(7, i => H.f(cl(v.r - i) * (1 - 0.86 * cl(v.q - i)), H.r(102 + i * 24, 135, 6, 18, 'rojo', 3), `r${i}`) + H.f(cl(v.n - i) * (1 - 0.86 * cl(v.q - i)), H.r(102 + i * 24, 156, 6, 18, 'negro', 3), `n${i}`)).join(''),
  });
  // Un camino de mercado con números: hacia la derecha se gana, hacia la izquierda se gasta.
  const feria = H.noche(174) + H.p('M0 96 Q50 52 104 88 Q156 44 212 86 Q270 50 340 92 V110 H0 Z', 'monte') + H.suelo(96, 174, 'papel') + H.g(170, 98, 0.8, H.r(-22, -26, 44, 26, 'barro') + H.p('M-36 -24 Q-22 -30 -16 -44 H16 Q22 -30 36 -24 Z', 'rojo2') + H.r(-6, -18, 12, 18, 'hueco'), 0, 'casita');
  const mercader = (x, y, izq) => nom(H.persona(x, y, 0.82, { tela: 1, pelo: 'gorro', mano: [izq ? -20 : 20, -34] }), 'mercader') + H.g(x + (izq ? -17 : 17), y - 22, 1, H.p('M-6 0 Q-9 -10 -2 -13 H2 Q9 -10 6 0 Z', 'oro') + H.l(-3, -12, 3, -12, 'lin'), 0, 'bolsa');
  M['nr-sg-feria'] = {
    alto: 174, v: { a: 0, x: 0, b: 99, modo: 'suma', p: 1 },
    mandos: { x: { et: 'Dónde está el mercader', min: -8, max: 8, paso: 1, cara: 'h', en: v => [CX(v.x), 122], de: x => (x - 170) / 18 } },
    ...cuenta, dib: v => camino(v, mercader, feria), lee: v => LEECAMINO[v.modo](v),
    dice: v => (v.x === v.a ? `El mercader sale de ${sg(v.a)}.` : `${Math.abs(v.x - v.a)} ${Math.abs(v.x - v.a) === 1 ? 'paso' : 'pasos'} hacia la ${v.x > v.a ? 'derecha' : 'izquierda'}: llega a ${sg(v.x)}.`),
  };
  // Tres pisos: cada ladrillo es la suma de los dos de abajo.
  M['nr-sg-ladrillos'] = {
    alto: 176, v: { a: 3, b: -7, c: 0 },
    mandos: { c: { et: 'El ladrillo de abajo a la derecha', min: -7, max: 7, paso: 1, cara: 'v', en: v => [300, 88 - v.c * 8], de: (x, y) => (88 - y) / 8 } },
    calc: v => ({ d: v.a + v.b, e: v.b + v.c, t: v.a + 2 * v.b + v.c }),
    dib(v) {
      const L = (x, y, n, xk, cls) => H.f(1, H.r(x - 36, y, 72, 38, cls, 5) + H.r(x - 36, y, 72, 7, 'velo2', 5) + tinta(x, y + 26, sg(n), 'b'), xk);
      return H.noche(176) + H.suelo(152, 176, 'hoja2') + L(66, 114, v.a, 'l1', 'barro') + L(142, 114, v.b, 'l2', 'barro') + L(218, 114, v.c, 'l3', 'oro') + L(104, 72, v.a + v.b, 'l4', 'barro') + L(180, 72, v.b + v.c, 'l5', 'barro') + L(142, 30, v.a + 2 * v.b + v.c, 'l6', 'barro')
        + H.l(300, 32, 300, 144, 'li') + H.l(292, 88, 308, 88, 'lio') + H.t(322, 92, '0', 's ho') + H.t(322, 38, '7', 's hm') + H.t(322, 146, '−7', 's hm');
    },
    lee: (v, c) => `$${c.d} + ${par(c.e)} = ${c.t}$`, dice: (v, c) => `Arriba a la derecha queda ${sg(c.e)}, y en la cima, ${sg(c.t)}.`,
  };
  // El cuadrado del río Luo sobre el caparazón. d: lo que se resta a cada casilla; x: la casilla que falta; m: qué se ilumina.
  const LUO = [4, 9, 2, 3, 5, 7, 8, 1, 6];
  M['nr-sg-luo'] = {
    alto: 184, v: { d: 7, x: 3, f: 1, m: 0, t: 1 },
    mandos: { x: { et: 'La casilla que falta', min: -7, max: 5, paso: 1, cara: 'v', en: v => [300, 82 - v.x * 9], de: (x, y) => (82 - y) / 9 } },
    calc: v => ({ s: 8 - v.d + 1 - v.d + v.x }),
    dib(v) {
      let s = H.noche(184) + H.suelo(140, 184, 'agua2') + H.p('M10 160 Q40 154 70 160 T130 160 M210 172 Q240 166 270 172 T330 172', 'lib fino') + H.g(150, 94, 1, H.e(-62, -52, 18, 11, 'hoja') + H.e(62, -52, 18, 11, 'hoja') + H.e(-62, 58, 18, 11, 'hoja') + H.e(62, 58, 18, 11, 'hoja') + H.p('M66 -14 Q88 -26 100 -12 Q106 6 90 12 Q76 14 66 12 Z', 'hoja') + H.c(93, -6, 2.4, 'negro') + H.r(-76, -74, 152, 148, 'hoja2', 46) + H.r(-70, -68, 140, 136, 'velo', 42), 0, 'caparazon');
      s += H.f(cl(v.m), H.r(92, 38, 116, 40, 'oro', 8), 'fila');
      LUO.forEach((n, i) => { const x = 112 + (i % 3) * 38, y = 58 + ((i / 3) | 0) * 38, u = i === 8 && v.f > 0.5; s += H.r(x - 17, y - 17, 34, 34, u ? 'oro' : 'papel', 5) + tinta(x, y + 6, sg(u ? v.x : n - v.d), 'b'); });
      return s + H.f(v.t, H.t(38, 62, `suma ${sg(15 - 3 * v.d)}`, 's ho') + H.t(38, 100, `suma ${sg(15 - 3 * v.d)}`, 's hm') + H.t(38, 138, `suma ${sg(v.f > 0.5 ? 9 - 2 * v.d + v.x : 15 - 3 * v.d)}`, 's hm'), 'sumas') + H.f(v.f, H.l(300, 37, 300, 145, 'li') + H.l(292, 82, 308, 82, 'lio') + H.t(324, 86, '0', 's ho'), 'regla');
    },
    lee: (v, c) => `$1 - 6 + ${par(v.x)} = ${c.s}$`, dice: (v, c) => (c.s === -6 ? 'Esa fila ya suma lo mismo que las otras.' : `Esa fila suma ${sg(c.s)}: ${c.s > -6 ? 'le sobra' : 'le falta'}.`),
  };
  // El problema del libro: 6 ovejas y 8 cerdos vendidos; b bueyes comprados.
  M['nr-sg-bueyes'] = {
    alto: 190, v: { b: 0 },
    mandos: { b: { et: 'Cuántos bueyes compra', min: 0, max: 5, paso: 1, cara: 'h', en: v => [96 + v.b * 46, 166], de: x => (x - 96) / 46 } },
    calc: v => ({ m: 5400 - 1200 * v.b }),
    dib(v, K, c) {
      const y0 = 128, h = c.m * 0.0165;
      return H.noche(190) + H.suelo(148, 190, 'hoja2') + H.r(24, 26, 38, 124, 'hueco', 6) + (h >= 0 ? H.r(30, y0 - h, 26, h, 'rojo', 3) : H.r(30, y0, 26, -h * 1.6, 'gris', 3)) + H.l(18, y0, 68, y0, 'lio') + H.t(76, y0 + 4, '0', 's ho', 'start') + H.t(43, 20, sg(c.m), c.m < 0 ? 'ha' : 'ho')
        + H.t(214, 20, 'vendió', 's hm') + lista(6, i => oveja(100 + i * 18, 52, 0.52, `o${i}`)).join('') + lista(8, i => cerdo(212 + i * 15.6, 52, 0.5, `c${i}`)).join('') + H.t(214, 78, 'compra', 's hm')
        + lista(5, i => H.f(cl(v.b - i), buey(118 + i * 46, 146, 0.72, `b${i}`), `buey${i}`)).join('') + H.l(96, 166, 326, 166, 'li');
    },
    lee: (v, c) => `$5400 - 1200 \\cdot ${v.b} = ${c.m}$`, dice: (v, c) => (c.m < 0 ? `Gastó más de lo que tenía: le faltan ${-c.m}.` : `Le quedan ${c.m} monedas.`),
  };
  M['nr-sg-v2'] = hisVueltas([
    () => [30, 52, 74].map(r => H.p(`M${120 - r} 92 A${r} ${r} 0 1 0 ${120 + r} 92 A${r} ${r} 0 1 0 ${120 - r} 92`, 'li fino')).join('') + H.c(120, 92, 17, 'rojo') + tinta(120, 98, '+17') + [[30, 2, 0.4], [52, 8, 0.2], [74, 8, 0.5]].map(([r, n, g]) => lista(n, i => H.c(R(120 + r * Math.cos(g + i * 2 * Math.PI / n)), R(92 + r * Math.sin(g + i * 2 * Math.PI / n)), 5, 'azul')).join('')).join('') + H.t(264, 76, '18 electrones', 'ha') + H.t(264, 100, '17 protones', 'hr') + H.t(264, 128, 'carga −1', 'b ho'),
    () => H.suelo(104, 180, 'hoja2') + H.p('M204 104 V44 H314 V104', 'lib grueso') + lista(6, i => H.l(218 + i * 17, 46, 218 + i * 17, 102, 'li fino')).join('') + lista(3, i => H.l(206, 60 + i * 15, 312, 60 + i * 15, 'li fino')).join('') + H.c(238, 84, 9, 'nieve') + H.p('M238 79 L243 83 L241 89 H235 L233 83 Z', 'negro') + H.r(26, 30, 142, 62, 'hueco', 8) + H.t(62, 52, 'a favor', 's hm') + H.t(132, 52, 'en contra', 's hm') + H.t(62, 80, '3', 'B hr') + H.t(132, 80, '5', 'B ha') + H.t(97, 140, 'diferencia: −2', 'b'),
    () => H.p('M0 180 V120 L70 50 L118 84 L176 28 L246 96 L290 74 L340 112 V180 Z', 'monte') + H.p('M176 28 L132 70 Q150 82 146 104 Q150 134 190 150 Q230 158 236 140 Q206 122 212 96 Q222 84 224 75 Z', 'vidrio') + H.p('M176 28 L150 53 Q166 62 180 56 Q196 50 204 56 Z', 'nieve') + H.l(166, 80, 176, 92, 'lin') + H.l(172, 108, 186, 116, 'lin') + H.p('M236 146 Q262 158 292 154 T340 164', 'lia grueso') + H.t(74, 34, 'gana nieve', 's hr') + H.t(282, 134, 'pierde agua', 's ha') + nieva(1),
    () => H.suelo(96, 180, 'tierra2') + H.r(104, 18, 112, 156, 'gris2', 4) + lista(6, i => i).map(i => H.l(104, 18 + 26 * (i + 1), 216, 18 + 26 * (i + 1), 'lin') + H.t(92, 36 + 26 * i, sg(2 - i), i === 2 ? 'ho' : 's hm', 'end')).join('') + H.r(168, 18, 26, 156, 'hueco') + H.r(170, 148, 22, 24, 'oro', 3) + H.r(118, 24, 12, 13, 'luna', 2) + H.r(142, 24, 12, 13, 'luna', 2) + H.r(118, 50, 12, 13, 'luna', 2) + H.p('M234 82 V36 M228 44 L234 34 L240 44', 'lir') + H.p('M258 36 V160 M252 152 L258 162 L264 152', 'lia') + H.t(234, 24, '+2', 'hr') + H.t(278, 104, '−5', 'ha', 'start'),
  ]);

  xpNarra('ari-signos-2', {
    historia: simMira('nr-sg-mercado', 'Antes del signo menos, alguien ya sumaba negativos… con **palitos de dos colores**.', {}, [
      ['China, hace casi dos mil años. Las cuentas del mercado se hacen con varillas sobre una mesa.', {}],
      ['Rojas para lo que entra al vender.', { b: 1, r: 4 }],
      ['Negras para lo que sale al comprar.', { c: 1, n: 6 }],
      ['En el año 263, Liu Hui explica en un libro cómo juntar los dos colores.', { l: 1, libro: 1 }],
      ['Una roja y una negra, juntas, se anulan. ¿Qué queda entonces en la mesa?', { q: 2 }],
    ], 'Con dos colores se pueden sumar cantidades que **van en contra**.'),
    recuerda: xpLazo('ari-signos-1', simHaz('nr-sg-varillas', 'Cada varilla roja vale 1 y cada negra, **−1**. Pon negras hasta mostrar el **opuesto de 6**.',
      { v: { n: 2 }, mueve: ['n'], hasta: (c, v) => v.n === 6, sol: { n: 6 }, predice: { q: '¿Cuántas negras son?', ops: ['Ninguna', '6', '12'], bien: 1, porque: 'El opuesto de 6 es −6: la misma cantidad, del otro color.' } }, 'Seis negras son $-6$; seis rojas, $6$. Opuestos.')),
    ideas: [
      ['Juntar', ['sg-neutros'],
        simMira('nr-sg-varillas', 'Sumar es **juntar varillas** en la misma mesa y mirar qué queda.', { n: 4 }, [
          ['Cuatro negras y tres negras más: siete negras.', { n: 7 }, '$-4 + (-3) = -7$'],
          ['Del mismo color, se juntan y el color se queda.', {}, '$-4 + (-3) = -7$'],
          ['Ahora, seis rojas y dos negras.', { r: 6, n: 2 }, '$6 + (-2)$'],
          ['Una roja y una negra se anulan: entra uno y sale uno. Eso vale cero.', { q: 1 }, '$1 + (-1) = 0$'],
          ['Quitamos las dos parejas y quedan cuatro rojas.', { q: 2 }, '$6 + (-2) = 4$'],
        ], 'Mismo signo: se **juntan**. Signos distintos: se **anulan** por parejas.'),
        simHaz('nr-sg-varillas', 'Suma **2 + (−7)**. Arrastra por la mesa para anular **parejas** hasta que quede un solo color.',
          { v: { r: 2, n: 7 }, mueve: ['q'], hasta: (c, v) => v.q === 2, sol: { q: 2 }, predice: { q: '¿Qué va a quedar?', ops: ['9 negras', '5 negras', '5 rojas'], bien: 1, porque: 'Se van dos parejas. Había más negras: sobran 7 − 2 = 5 negras.' } }, 'Se restan las cantidades y gana el signo de la **más grande**: $-5$.'),
        simHaz('nr-sg-diez', 'Sobre la mesa hay **10** varillas. Cambia colores hasta que todas juntas valgan **−4**.',
          { hasta: c => c.t === -4, sol: { k: 3 }, predice: { q: '¿Cuántas serán rojas?', ops: ['6', '4', '3'], bien: 2, porque: 'Con 3 rojas y 7 negras se anulan 3 parejas y sobran 4 negras.' } }, 'Tres parejas valen cero: se pueden poner o quitar sin cambiar la cuenta.')],
      ['Caminar', ['termometro-cambio'],
        simMira('nr-sg-feria', 'La misma suma se puede **caminar** en la recta. El signo dice hacia dónde.', { a: -6, x: -6 }, [
          ['El mercader empieza en −6: debe seis monedas.', {}, '$-6$'],
          ['Gana cuatro: camina cuatro pasos a la derecha.', { x: -2 }, '$-6 + 4 = -2$'],
          ['Otro día empieza con 3.', { a: 3, x: 3 }, '$3$'],
          ['Gasta ocho: ocho pasos a la izquierda. Pasa por el 0 y sigue.', { x: -5 }, '$3 + (-8) = -5$'],
          ['Sumar un negativo es restar: 3 − 8 da lo mismo.', {}, '$3 - 8 = -5$'],
        ], 'Sumar un positivo va a la **derecha**; sumar un negativo, a la **izquierda**.'),
        simHaz('nr-sg-feria', 'El mercader debe siete monedas: está en **−7**. Gana **5**. Llévalo a donde queda.',
          { v: { a: -7, x: -7 }, hasta: (c, v) => v.x === -2, sol: { x: -2 }, predice: { q: '¿Dónde queda?', ops: ['En −12', 'En 2', 'En −2'], bien: 2, porque: 'Desde −7, cinco pasos a la derecha llegan a −2. Todavía debe dos.' } }, 'Ganó, pero no alcanzó a pagar todo: $-7 + 5 = -2$.')],
      ['El que falta', ['sg-salto-falta'],
        simMira('nr-sg-feria', 'A veces sabes de dónde sales y a dónde llegas. Lo que falta es **el salto**.', { a: -2, x: -2, b: 3 }, [
          ['Está en −2 y la bandera, en 3. ¿Cuánto hay que sumar?', {}, '$-2 + \\square = 3$'],
          ['Cuenta los pasos: cinco. Van a la derecha, así que es +5.', { x: 3 }, '$-2 + 5 = 3$'],
          ['Ahora sale de 4 y la bandera está en −1.', { a: 4, x: 4, b: -1 }, '$4 + \\square = -1$'],
          ['También son cinco pasos, pero a la izquierda: −5.', { x: -1 }, '$4 + (-5) = -1$'],
        ], 'Los pasos dan el **número**; la dirección, el **signo**.'),
        xpLazo('ari-signos-1', simHaz('nr-sg-feria', '**6 + ▢ = −2**. Lleva al mercader del 6 hasta la **bandera** y mira qué número faltaba.',
          { v: { a: 6, x: 6, b: -2 }, hasta: (c, v) => v.x === -2, sol: { x: -2 }, predice: { q: '¿Qué número falta?', ops: ['8', '−4', '−8'], bien: 2, porque: 'De 6 a −2 hay 6 + 2 = 8 pasos, y van a la izquierda: −8.' } }, 'La distancia entre 6 y −2 es 8. El sentido le pone el menos.'))],
      ['Restar', ['sg-opuesto-suma', 'arma-viaje'],
        simMira('nr-sg-varillas', 'Sumar es poner varillas. **Restar** es quitarlas. ¿Y si se quitan negras?', { n: 5 }, [
          ['Cinco negras en la mesa.', {}, '$-5$'],
          ['Quitamos tres negras. Perder una deuda es ganar.', { n: 2 }, '$-5 - (-3) = -2$'],
          ['Ahora, 2 menos −4. Hay dos rojas y ninguna negra que quitar.', { r: 2, n: 0 }, '$2 - (-4)$'],
          ['Ponemos cuatro parejas. No cambian nada: sigue valiendo 2.', { r: 6, n: 4 }, '$2 + 4 - 4 = 2$'],
          ['Quitamos las cuatro negras. Quedan seis rojas.', { n: 0 }, '$2 - (-4) = 2 + 4 = 6$'],
        ], 'Restar un número es **sumar su opuesto**.'),
        simHaz('nr-sg-varillas', 'Calcula **3 − (−5)**. Ya pusimos cinco parejas: la mesa vale 3. **Saca las cinco negras.**',
          { v: { r: 8, n: 5, modo: 'resta', a: 3 }, mueve: ['n'], hasta: (c, v) => v.n === 0, sol: { n: 0 }, predice: { q: '¿Cuánto valdrá la mesa?', ops: ['−2', '8', '2'], bien: 1, porque: 'Al irse las negras quedan las 8 rojas: 3 − (−5) = 3 + 5 = 8.' } }, 'Quitar cinco negras dejó lo mismo que poner cinco rojas.'),
        simMira('nr-sg-feria', 'En la recta, restar es **dar la vuelta** antes de caminar.', { a: 5, x: 5, modo: 'resta' }, [
          ['Desde 5, restar 9 son nueve pasos a la izquierda.', { x: -4 }, '$5 - 9 = -4$'],
          ['Ahora sale de −3 y resta −5.', { a: -3, x: -3 }, '$-3 - (-5)$'],
          ['El −5 iba a la izquierda. Restarlo le da la vuelta: va a la derecha.', {}, '$-3 - (-5) = -3 + 5$'],
          ['Cinco pasos a la derecha: llega a 2.', { x: 2 }, '$-3 + 5 = 2$'],
        ], 'Dos menos seguidos, $-(-5)$, son **+5**: el opuesto del opuesto.'),
        simHaz('nr-sg-feria', 'El mercader está en **−6**. Haz el viaje **−6 − (−9)**.',
          { v: { a: -6, x: -6, modo: 'resta' }, hasta: (c, v) => v.x === 3, sol: { x: 3 }, predice: { q: '¿A dónde llega?', ops: ['A −15', 'A −3', 'A 3'], bien: 2, porque: 'Restar −9 es sumar 9: nueve pasos a la derecha desde −6, y llega a 3.' } }, '$-6 - (-9) = -6 + 9 = 3$.')],
      ['Cuentas largas', ['sg-magico', 'sg-piramide'],
        simMira('nr-sg-varillas', 'Una cuenta larga: **−4 + 9 − 6 + 2**. Todo cabe en la misma mesa.', {}, [
          ['Primero, lo rojo: 9 y 2 son once rojas.', { r: 11 }, '$9 + 2 = 11$'],
          ['Después, lo negro: 4 y 6 son diez negras.', { n: 10 }, '$-4 - 6 = -10$'],
          ['Se anulan diez parejas y queda una roja.', { q: 10 }, '$11 - 10 = 1$'],
          ['Paso a paso, de izquierda a derecha, da lo mismo: 5, luego −1, luego 1.', {}, '$-4 + 9 - 6 + 2 = 1$'],
        ], 'Junta los positivos, junta los negativos y al final **compara**.'),
        simHaz('nr-sg-ladrillos', 'Cada ladrillo es la **suma de los dos de abajo**. Mueve el dorado hasta que la cima valga **−6**.',
          { hasta: c => c.t === -6, sol: { c: 5 }, predice: { q: '¿Qué número va en el dorado?', ops: ['5', '−5', '9'], bien: 0, porque: '3 − 7 = −4. Para llegar a −6 falta −2, y −7 + 5 = −2.' } }, 'Se puede ir **de arriba hacia abajo** preguntando qué falta.'),
        simMira('nr-sg-luo', 'Una leyenda china cuenta que una **tortuga** salió del río Luo con números en el caparazón.', { d: 0, x: 6, f: 0, t: 0 }, [
          ['Son nueve números, del 1 al 9, en un cuadrado.', {}],
          ['Cada fila suma 15. También las columnas y las diagonales: es mágico.', { m: 1, t: 1 }, '$4 + 9 + 2 = 15$'],
          ['Réstale 7 a cada casilla. Aparecen negativos y sigue siendo mágico.', { d: 7 }, '$-3 + 2 - 5 = -6$'],
          ['Si se borra una casilla, las otras filas dicen qué había. Con un 0, esta da −5: no es.', { f: 1, x: 0, m: 0 }],
        ], 'En un cuadrado mágico todas las líneas suman **lo mismo**.'),
        xpLazo('ari-operar-2', simHaz('nr-sg-luo', 'Cada fila debe sumar **−6**. Mueve la casilla dorada hasta que la última fila, 1, −6 y ella, también lo haga.',
          { hasta: c => c.s === -6, sol: { x: -1 }, predice: { q: '¿Qué número falta?', ops: ['−1', '1', '−11'], bien: 0, porque: '1 − 6 = −5. De −5 a −6 falta un paso a la izquierda: −1.' } }, 'Suma lo que hay y busca el salto que falta hasta $-6$.'))],
    ],
    aparece: simMira('nr-sg-v2', 'Rojas y negras siguen por todas partes. Mira quién **tira para cada lado**.', {}, [
      ['En la sal, el cloro lleva 17 protones y 18 electrones. Queda con carga −1.', {}, '$17 - 18 = -1$'],
      ['En fútbol, tres goles a favor y cinco en contra dan diferencia −2.', { s: 1 }, '$3 - 5 = -2$'],
      ['Un glaciar gana nieve y pierde hielo. Si pierde más, su balance es negativo y se encoge.', { s: 2 }],
      ['Subes dos pisos y bajas cinco: terminas en el tercer sótano.', { s: 3 }, '$2 - 5 = -3$'],
    ], 'Cuando dos cosas van en contra, se anulan y queda **la diferencia**.'),
    error: simHaz('nr-sg-feria', 'Error común: ver dos menos y pensar «da positivo». El mercader debe tres, **−3**, y gasta **4** más. Muévelo.',
      { v: { a: -3, x: -3, modo: 'resta' }, hasta: (c, v) => v.x === -7, sol: { x: -7 }, predice: { q: '¿Cuánto es −3 − 4?', ops: ['7', '−7', '1'], bien: 1, porque: 'Debía tres y gastó cuatro más: debe siete. Nada le dio la vuelta.' } }, 'Solo un menos **delante de un negativo** da la vuelta: $-(-4)$.'),
    problema: simHaz('nr-sg-bueyes', 'Del libro chino: vendió **6 ovejas** a 500 y **8 cerdos** a 300. Luego compró **5 bueyes** a 1200. Compra los bueyes.',
      { hasta: (c, v) => v.b === 5, sol: { b: 5 }, predice: { q: '¿Cómo termina?', ops: ['Sobran 600', 'En cero', 'Faltan 600'], bien: 2, porque: 'Vendió 3000 + 2400 = 5400 y compró 6000: 5400 − 6000 = −600.' } }, 'El libro lo dice igual: «faltan 600 monedas». Hoy escribimos $-600$.'),
    final: simMira('nr-sg-mercado', 'De vuelta a la mesa. Ya sabes **qué queda** cuando se juntan los colores.', { b: 1, c: 1, r: 4, n: 6, l: 1, libro: 1 }, [
      ['Cuatro rojas y seis negras: se van cuatro parejas.', { q: 4 }, '$4 + (-6)$'],
      ['Quedan dos negras. Le faltan dos.', {}, '$4 + (-6) = -2$'],
      ['En Europa, trece siglos después, todavía llamaban «absurdos» a los negativos.', { libro: 0, eu: 1 }],
      ['Y una sorpresa: aquí el rojo era lo que se tiene. Hoy, «números rojos» son deudas.', { eu: 0, hoy: 1 }],
    ], 'El color lo elige la gente. Que **se anulen** no depende de nadie.'),
    cierre: 'Mismo signo, se junta; distinto, se anula. Restar es sumar el opuesto.',
  });


  // ==================================================================================== ari-signos-3 · la película al revés
  // Muro de ladrillo con el pivote en la esquina de abajo a la derecha: gira al caer.
  const muro = (x, y, caida) => H.g(x, y, 1, H.r(-22, -84, 22, 84, 'barro') + lista(7, i => H.r(-22 + (i % 2 ? 0 : 8), -84 + i * 12, 13, 10, 'rojo2', 1)).join('') + lista(6, i => H.l(-22, -72 + i * 12, 0, -72 + i * 12, 'lin')).join(''), caida * 90, 'muro');
  const proyector = (x, y, g) => H.g(x, y, 1, H.p('M-14 0 L-24 40 M14 0 L24 40 M0 0 V40', 'lib') + H.r(-24, -30, 48, 32, 'barro2', 4) + H.r(-24, -30, 48, 8, 'velo', 4) + H.r(24, -22, 12, 14, 'gris', 2), 0, 'proyector')
    + [[-10, -46], [18, -44]].map(([a, b], i) => H.g(x + a, y + b, 1, H.c(0, 0, 14, 'gris') + H.c(0, 0, 10, 'gris2') + H.p('M0 -10 V10 M-9 -5 L9 5 M-9 5 L9 -5', 'li') + H.c(0, 0, 3, 'oro'), g, `carrete${i}`)).join('') + H.g(x - 24, y - 12, 1, H.p('M0 0 L0 -14', 'lio') + H.c(0, -14, 4, 'rojo'), g, 'manivela');
  M['nr-sg-cine'] = historia({
    alto: 184, v: { a: 0, g: 0, s: 0, br: 0 },
    dib(v) {
      const polvo = cl((v.a - 0.6) * 2.5);
      return H.r(0, 0, 340, 184, 'hueco', 14) + H.p('M56 106 L116 12 V152 Z', 'faro') + H.r(112, 8, 220, 148, 'gris2', 4) + H.r(118, 14, 208, 136, 'papel', 2) + H.r(118, 128, 208, 22, 'gris', 0)
        + muro(218, 130, v.a) + H.f(polvo, [[212, 112, 12], [232, 100, 16], [256, 94, 18], [282, 100, 15], [304, 112, 11]].map(([x, y, r]) => H.c(x, y, r, 'velo') + H.c(x + 5, y - 6, r * 0.7, 'velo')).join(''), 'polvo')
        + nom(H.persona(166, 132, 0.86, { tela: 1, pelo: 'gorro', mano: [25, -36] }), 'obrero') + nom(H.persona(142, 134, 0.86, { tela: 2, pelo: 'barba', mano: [22, -30] }), 'capataz') + proyector(38, 128, v.g)
        + H.f(cl(v.s), H.p('M150 170 H196 M188 163 L198 170 L188 177', 'lio') + H.t(208, 175, 'hacia adelante', 's ho', 'start'), 'adelante') + H.f(cl(-v.s), H.p('M196 170 H150 M158 163 L148 170 L158 177', 'lia') + H.t(208, 175, 'hacia atrás', 's ha', 'start'), 'atras')
        + H.f(v.br, H.r(136, 16, 172, 32, 'oro', 5) + tinta(222, 29, 'Brahmagupta, año 628', 's') + tinta(222, 43, 'deuda · deuda = fortuna', 's'), 'regla');
    },
  });
  // Levantar un muro por filas de seis ladrillos.
  M['nr-sg-filas'] = {
    alto: 176, v: { f: 1 },
    mandos: { f: { et: 'Filas de ladrillos', min: 0, max: 6, paso: 1, cara: 'v', inv: [1], en: v => [292, 150 - v.f * 20], de: (x, y) => (150 - y) / 20 } },
    calc: v => ({ t: 6 * v.f }),
    dib: v => H.noche(176) + H.suelo(150, 176, 'tierra2') + nom(H.persona(36, 154, 1, { tela: 1, pelo: 'gorro', mano: [28, -34] }), 'obrero') + H.l(292, 26, 292, 150, 'li')
      + lista(6, i => H.f(cl(v.f - i), lista(6, j => H.r(76 + j * 33, 131 - i * 20, 31, 18, (i + j) % 2 ? 'rojo2' : 'barro2', 2)).join(''), `fila${i}`)).join(''),
    lee: (v, c) => `$${v.f} \\cdot 6 = ${c.t}$`, dice: (v, c) => `${v.f} ${v.f === 1 ? 'fila' : 'filas'} de 6: ${c.t} ladrillos.`,
  };
  // El balde del pozo: cada vuelta del torno baja p metros.
  const PZ = d => 52 + d * 5.8;
  M['nr-sg-pozo'] = {
    alto: 184, v: { n: 0, p: 3 },
    mandos: { n: { et: 'Vueltas del torno', min: 0, max: 6, paso: 1, cara: 'v', en: v => [170, PZ(v.n * v.p) + 6], de: (x, y, v) => (y - 58) / 5.8 / v.p } },
    calc: v => ({ h: -v.n * v.p }),
    dib(v) {
      const d = v.n * v.p, y = PZ(d);
      return H.noche(184) + H.r(0, 46, 340, 138, 'tierra2', 0) + H.suelo(42, 52, 'hoja2') + H.r(134, 44, 72, 140, 'hueco') + H.r(126, 34, 8, 150, 'piedra', 2) + H.r(206, 34, 8, 150, 'piedra', 2)
        + H.p('M126 38 V8 M214 38 V8', 'lib') + H.l(118, 12, 222, 12, 'lio grueso') + H.g(226, 12, 1, H.p('M0 0 V14', 'lio') + H.c(0, 14, 4, 'rojo'), v.n * 360, 'torno') + H.l(170, 12, 170, y - 6, 'lib fino')
        + H.g(170, y, 1, H.p('M-12 -4 Q0 -18 12 -4', 'lib') + H.p('M-13 -4 H13 L10 16 H-10 Z', 'gris') + H.p('M4 -4 H13 L10 16 H4 Z', 'velo'), 0, 'balde')
        + lista(7, i => H.l(116, PZ(i * 3), 126, PZ(i * 3), i ? 'li' : 'lio') + H.t(110, PZ(i * 3) + 4, sg(-i * 3), i ? 's hm' : 'ho', 'end')).join('')
        + nom(H.persona(258, 46, 0.52, { tela: 1, mano: [-28, -44] }), 'obrero') + lista(6, i => H.f(cl(v.n - i), H.p(`M222 ${PZ(i * v.p) + 1} Q236 ${PZ((i + 0.5) * v.p)} 222 ${PZ((i + 1) * v.p) - 1}`, 'lia') + (v.p > 2 ? H.t(234, PZ((i + 0.5) * v.p) + 4, `−${R(v.p)}`, 's ha', 'start') : ''), `salto${i}`)).join('');
    },
    lee: (v, c) => `$${v.n} \\cdot (-${v.p}) = ${c.h || 0}$`, dice: (v, c) => (v.n ? `${v.n} ${v.n === 1 ? 'vuelta' : 'vueltas'}: el balde está en ${sg(c.h)}.` : 'El balde está arriba, en 0. Bájalo.'),
  };
  // La tabla sobre el tablero: k baja de 3 a −3.
  const TBY = k => 24 + (3 - k) * 23;
  M['nr-sg-tabla'] = {
    alto: 184, v: { k: 1, b: 4, w: 0 },
    mandos: { k: { et: 'Hasta qué renglón', min: -3, max: 3, paso: 1, cara: 'v', en: v => [44, TBY(v.k)], de: (x, y) => 3 - (y - 24) / 23 } },
    ...cuenta,
    dib: v => H.r(0, 0, 340, 184, 'barro2', 14) + H.r(8, 6, 324, 172, 'hoja2', 6) + H.r(72, TBY(v.k) - 11, 176, 22, 'velo', 6)
      + [3, 2, 1, 0, -1, -2, -3].map(k => { const o = cl(k - v.k + 1), y = TBY(k) + 5; return H.t(126, y, `${sg(k)}`, '', 'end') + H.t(134, y, `· (−${v.b})`, '', 'start') + H.f(o, H.t(182, y, `= ${sg(-k * v.b)}`, 'b', 'start'), `res${k}`) + (k > -3 ? H.f(cl(k - v.k) * v.w, H.p(`M260 ${y - 3} Q276 ${y + 7} 260 ${y + 17}`, 'lio') + H.t(276, y + 11, `+${v.b}`, 's ho', 'start'), `mas${k}`) : ''); }).join(''),
    lee: v => `$${v.k} \\cdot (-${v.b}) = ${-v.k * v.b || 0}$`, dice: v => (v.k > 0 ? 'Baja un renglón: el resultado sube.' : v.k ? 'Ya pasaste el 0 y el resultado sigue subiendo.' : 'Cero veces algo es 0. ¿Y debajo del cero?'),
  };
  // Un obrero en la escalera, filmado. w: peldaños por segundo; t: segundos (negativo, rebobinar).
  const EY = h => 104 - h * 8;
  M['nr-sg-escalera'] = {
    alto: 190, v: { w: -2, t: 0 },
    mandos: { t: { et: 'Segundo de la película', min: -4, max: 4, paso: 1, cara: 'h', en: v => [246 + v.t * 19, 138], de: x => (x - 246) / 19 } },
    calc: v => ({ h: v.w * v.t }),
    dib(v, K, c) {
      const y = EY(c.h);
      return H.r(0, 0, 340, 190, 'cielo', 14) + H.r(0, 0, 134, 190, 'barro', 0) + lista(8, i => H.l(0, 12 + i * 24, 134, 12 + i * 24, 'lin') + H.l(i % 2 ? 18 : 6, 12 + i * 24, i % 2 ? 18 : 6, 36 + i * 24 > 190 ? 190 : 36 + i * 24, 'lin')).join('') + H.r(34, 0, 40, 190, 'hueco')
        + lista(9, i => { const h = i * 2 - 8; return H.t(54, EY(h) + 4, sg(h), h ? 's hm' : 'ho'); }).join('') + H.l(76, EY(0), 134, EY(0), 'lio')
        + H.p('M86 32 V184 M116 32 V184', 'lig') + lista(17, i => H.l(86, EY(i - 8), 116, EY(i - 8), 'lig fino')).join('') + nom(H.persona(101, y, 0.42, { tela: 1, pelo: 'gorro', mano: [14, -46] }), 'obrero')
        + H.t(246, 26, v.w < -0.5 ? `baja ${R(-v.w)} por segundo` : v.w > 0.5 ? `sube ${R(v.w)} por segundo` : 'no se mueve', 's') + H.f(cl(v.t), H.t(246, 50, 'hacia adelante', 's ho'), 'ade') + H.f(cl(-v.t), H.t(246, 50, 'rebobinando', 's ha'), 'atr') + H.t(246, 88, sg(c.h), 'B')
        + H.r(156, 116, 180, 44, 'negro', 3) + lista(9, i => H.r(161 + i * 19, 125, 17, 26, Math.abs(i - 4 - v.t) < 0.5 ? 'oro' : 'papel', 2) + H.r(166 + i * 19, 119, 6, 3, 'papel') + H.r(166 + i * 19, 154, 6, 3, 'papel') + H.t(169.5 + i * 19, 178, sg(i - 4), i === 4 ? 's ho' : 's hm')).join('');
    },
    lee: (v, c) => `$${v.w} \\cdot ${par(v.t)} = ${c.h || 0}$`, dice: (v, c) => (v.t > 0 ? `${v.t} s después está en ${sg(c.h)}.` : v.t ? `${-v.t} s antes estaba en ${sg(c.h)}.` : 'Ahora mismo pasa por el 0.'),
  };
  // Cinco factores: k llevan signo menos y cada uno le da media vuelta a la aguja.
  M['nr-sg-aguja'] = {
    alto: 184, v: { k: 0 },
    mandos: { k: { et: 'Cuántos factores llevan menos', min: 0, max: 5, paso: 1, cara: 'h', en: v => [42 + v.k * 51.2, 58], de: x => (x - 42) / 51.2 } },
    calc: v => ({ s: v.k % 2 ? -1 : 1 }),
    dib: v => H.r(0, 0, 340, 184, 'cielo', 14) + lista(5, i => { const on = cl(v.k - i); return H.r(46 + i * 51.2, 12, 43, 32, 'papel', 6) + H.f(on, H.r(46 + i * 51.2, 12, 43, 32, 'azul', 6), `m${i}`) + tinta(67.6 + i * 51.2, 34, on > 0.5 ? '−2' : '2', 'b'); }).join('')
      + H.p('M110 176 A60 60 0 0 1 230 176', 'li') + H.p('M170 116 A60 60 0 0 1 230 176 H170 Z', 'rojo2') + H.p('M170 116 A60 60 0 0 0 110 176 H170 Z', 'agua2') + H.t(140, 164, '−', 'B') + H.t(200, 164, '+', 'B')
      + H.g(170, 172, 1, H.p('M0 -5 L50 0 L0 5 Z', 'oro') + H.c(0, 0, 8, 'oro'), -14 - 152 * (1 - Math.abs(v.k % 2 - 1)), 'aguja') + H.t(286, 128, `${R(v.k)} menos`, 's hm') + H.t(286, 156, `${Math.round(v.k) % 2 ? '−' : '+'}32`, 'b ho'),
    lee: (v, c) => `$${lista(5, i => (i < v.k ? '(-2)' : '(2)')).join('')} = ${c.s * 32}$`, dice: v => `${v.k} ${v.k === 1 ? 'media vuelta' : 'medias vueltas'}: la aguja queda en el lado ${v.k % 2 ? 'negativo' : 'positivo'}.`,
  };
  // Tres socios pagan una deuda de 18: a cada uno le tocan c.
  M['nr-sg-socios'] = {
    alto: 184, v: { c: -1 },
    mandos: { c: { et: 'Lo que le toca a cada socio', min: -8, max: 0, paso: 1, cara: 'v', en: v => [314, 96 - v.c * 9], de: (x, y) => (96 - y) / 9 } },
    calc: v => ({ t: 3 * v.c }),
    dib: v => H.r(0, 0, 340, 184, 'cielo', 14) + H.suelo(88, 184, 'tierra2') + H.r(24, 14, 34, 74, 'hueco', 4) + lista(18, i => H.f(cl(i + 1 + 3 * v.c), H.r(27, 84 - (i % 18) * 3.9, 28, 3, 'rojo', 1), `d${i}`)).join('') + H.t(41, 108, 'deuda', 's hm') + H.t(41, 128, sg(-Math.max(0, 18 + 3 * v.c)), 'b hr')
      + [0, 1, 2].map(j => nom(H.persona(108 + j * 66, 90, 0.98, { tela: j + 1, pelo: ['corto', 'barba', 'gorro'][j], mano: [18, -26] }), `socio${j}`) + H.l(90 + j * 66, 94, 126 + j * 66, 94, 'lio') + lista(8, i => H.f(cl(-v.c - i), H.r(94 + j * 66, 98 + i * 9, 28, 7, 'rojo', 2), `p${j}${i}`)).join('') + H.t(140 + j * 66, 112, sg(v.c), 'hr')).join('') + H.l(314, 96, 314, 168, 'li'),
    lee: (v, c) => `$3 \\cdot (${v.c}) = ${c.t}$`, dice: (v, c) => (c.t < -18 ? 'Pagaron de más: la deuda era de 18.' : c.t > -18 ? `Todavía faltan ${18 + c.t} por repartir.` : 'La deuda quedó repartida.'),
  };
  // Potencia como tira de película: e cuadros iguales. par: el menos se filmó; fu: hay otro menos afuera.
  M['nr-sg-tira'] = {
    alto: 164, v: { b: 2, e: 1, par: 1, fu: 0 },
    mandos: { e: { et: 'Cuántos cuadros', min: 1, max: 6, paso: 1, cara: 'h', en: v => [56 + v.e * 42, 100], de: x => (x - 56) / 42 } },
    calc: v => ({ r: (v.par ? (-v.b) ** v.e : -(v.b ** v.e)) * (v.fu ? -1 : 1) }),
    dib: v => H.r(0, 0, 340, 164, 'cielo', 14) + H.f(Math.max(1 - v.par, v.fu), H.t(34, 58, '−', 'B ha'), 'menos') + lista(6, i => H.f(cl(v.e - i), H.r(56 + i * 42, 20, 42, 62, 'negro', 2) + H.r(60 + i * 42, 30, 34, 42, 'papel', 2) + [0, 1, 2].map(j => H.r(62 + i * 42 + j * 12, 23, 6, 4, 'papel') + H.r(62 + i * 42 + j * 12, 75, 6, 4, 'papel')).join('') + tinta(77 + i * 42, 57, v.par > 0.5 ? `−${R(v.b)}` : R(v.b), 'b'), `cuadro${i}`)).join('')
      + H.l(98, 100, 308, 100, 'li') + H.t(170, 142, v.par > 0.5 ? 'el menos sale en cada cuadro' : 'el menos se quedó afuera', `s ${v.par > 0.5 ? 'ho' : 'ha'}`),
    lee: (v, c) => `$${v.fu ? '-' : ''}${v.par ? `(-${v.b})` : `-${v.b}`}^{${v.e}} = ${c.r}$`, dice: v => `${v.e} ${v.e === 1 ? 'cuadro' : 'cuadros'}: ${v.par ? `${v.e} ${v.e === 1 ? 'signo' : 'signos'} menos.` : 'un solo signo menos, afuera.'}`,
  };
  // La cuenta como guion: una toma por renglón.
  const GUION = [['', '10 − 2 · (1 − 5)²'], ['paréntesis', '10 − 2 · (−4)²'], ['potencia', '10 − 2 · 16'], ['producto', '10 − 32'], ['resta', '−22']];
  M['nr-sg-guion'] = historia({
    alto: 184, v: { n: 0 },
    dib: v => H.noche(184) + H.r(20, 8, 300, 168, 'negro', 6) + lista(7, i => H.r(25, 16 + i * 23, 8, 12, 'papel', 2) + H.r(307, 16 + i * 23, 8, 12, 'papel', 2)).join('')
      + GUION.map(([paso, t], i) => H.f(cl(v.n - i + 1), H.r(40, 13 + i * 32, 260, 28, Math.abs(v.n - i) < 0.5 ? 'oro' : 'papel', 4) + tinta(50, 32 + i * 32, paso, 's', 'start') + tinta(290, 33 + i * 32, t, 'b', 'end'), `toma${i}`)).join(''),
  });
  // Suma y producto de −2 y b, una debajo del otro.
  M['nr-sg-dos'] = {
    alto: 168, v: { b: 3 },
    mandos: { b: { et: 'El número b', min: -6, max: 6, paso: 1, cara: 'h', en: v => [170 + (v.b - 2) * 11.6, 52], de: x => (x - 170) / 11.6 + 2 } },
    calc: v => ({ s: v.b - 2, p: -2 * v.b }),
    dib(v, K, c) {
      const eje = (y, n, cls, rot, xk) => H.r(24, y - 9, 292, 18, 'hueco', 9) + H.r(Math.min(170, 170 + n * 11.6), y - 6, Math.abs(n) * 11.6, 12, cls, 3) + H.l(170, y - 14, 170, y + 14, 'lio') + H.t(28, y - 18, rot, 's hm', 'start') + H.f(1, H.t(312, y - 18, sg(n), n < 0 ? 'b ha' : 'b hr', 'end'), xk);
      return H.r(0, 0, 340, 168, 'cielo', 14) + eje(52, c.s, c.s < 0 ? 'azul' : 'rojo', `suma: −2 + ${v.b < 0 ? `(${sg(v.b)})` : sg(v.b)}`, 'ns') + eje(116, c.p, c.p < 0 ? 'azul' : 'rojo', `producto: −2 · ${v.b < 0 ? `(${sg(v.b)})` : sg(v.b)}`, 'np') + H.t(170, 154, '0', 's ho') + H.t(70, 154, 'negativo', 's ha') + H.t(270, 154, 'positivo', 's hr');
    },
    lee: (v, c) => `$-2 + ${par(v.b)} = ${c.s} \\qquad {-2} \\cdot ${par(v.b)} = ${c.p || 0}$`, dice: (v, c) => `La suma da ${sg(c.s)} y el producto, ${sg(c.p || 0)}.`,
  };
  // Bajar del nevado: 6 grados más por cada kilómetro. k: kilómetros de cambio de altura.
  M['nr-sg-nevado'] = {
    alto: 190, v: { k: 0 },
    mandos: { k: { et: 'Kilómetros de altura que cambia', min: -4, max: 0, paso: 1, cara: 'v', en: v => [96 - v.k * 49, 46 - v.k * 30], de: (x, y) => (46 - y) / 30 } },
    calc: v => ({ t: -4 - 6 * v.k }),
    dib(v, K, c) {
      const x = 96 - v.k * 49, y = 46 - v.k * 30;
      return H.noche(190) + H.p('M0 72 L40 34 Q70 18 96 40 L292 161 L340 174 V190 H0 Z', 'monte') + H.p('M0 72 L40 34 Q70 18 96 40 L128 60 L104 66 L86 56 L64 70 L40 58 L16 80 L0 84 Z', 'nieve') + H.p('M0 190 V150 Q90 120 190 100 L292 161 L340 174 V190 Z', 'hoja2')
        + [[60, 168], [110, 158], [160, 172], [214, 168]].map(([a, b], i) => H.g(a, b, 0.42, H.r(-5, -30, 10, 30, 'tronco') + H.c(0, -44, 24, 'hoja'), 0, `arb${i}`)).join('') + lista(5, i => H.l(96 + i * 49, 46 + i * 30, 104 + i * 49, 40 + i * 30, 'lib') + (i ? H.t(74 + i * 49, 62 + i * 30, `−${i} km`, 's', 'end') : H.t(112, 42, 'cima', 's', 'start'))).join('')
        + nom(H.persona(x - 15, y - 1, 0.56, { tela: 1, pelo: 'gorro' }), 'caminante') + H.r(222, 12, 104, 44, 'hueco', 8) + H.t(274, 43, `${sg(c.t)}°`, `B ${c.t < 0 ? 'ha' : 'hr'}`);
    },
    lee: (v, c) => `$-4 + (-6) \\cdot ${par(v.k)} = ${c.t}$`, dice: (v, c) => (v.k ? `${-v.k} km más abajo: ${sg(c.t)} grados.` : 'En la cima hay 4 grados bajo cero.'),
  };
  M['nr-sg-v3'] = hisVueltas([
    () => H.p('M0 70 L60 34 L120 74 L190 40 L260 78 L340 46 V180 H0 Z', 'monte') + H.p('M20 84 H320 L292 164 Q290 172 280 172 H60 Q50 172 48 164 Z', 'hueco') + H.p('M34 124 H306 L292 164 Q290 172 280 172 H60 Q50 172 48 164 Z', 'agua') + H.l(26, 98, 314, 98, 'lib pun') + H.p('M170 100 V120 M164 113 L170 122 L176 113', 'lio') + H.t(184, 114, 'hace 5 días: +10 cm', 's', 'start') + H.t(170, 148, 'hoy', 'b'),
    () => [[112, 'a'], [204, 'b']].map(([x, k]) => H.g(x, 82, 1, H.c(0, 0, 26, 'agua') + H.c(-8, -9, 7, 'brillo'), 0, `carga${k}`) + H.t(x, 91, '−', 'B')).join('') + H.p('M78 82 H36 M46 74 L34 82 L46 90 M238 82 H292 M282 74 L294 82 L282 90', 'lil') + H.t(158, 146, 'signos iguales: se empujan', ''),
    () => [[64, 1], [170, -1], [276, 1]].map(([x, d], i) => H.r(x - 38, 34, 76, 92, i ? 'vidrio' : 'papel', 6) + `<g data-xk="letra${i}" transform="translate(${x} 92) scale(${d * 1.3} 1.3)"><text class="xt tinta B" x="0" y="0" style="text-anchor:middle">R</text></g>`).join('') + H.t(64, 150, 'original', 's hm') + H.t(170, 150, 'un espejo', 's hm') + H.t(276, 150, 'dos espejos', 's ho'),
    () => H.suelo(146, 180) + H.casa(256, 152, 1.1) + termo(70, 24, 132, 96, 'noche', 'azul') + H.p('M96 96 V48 M89 57 L96 46 L103 57', 'lil') + H.t(112, 54, 'hace 4 horas: +12°', 's hl', 'start') + H.t(112, 100, 'ahora', 's hm', 'start') + H.t(112, 122, 'baja 3° cada hora', 's ha', 'start'),
  ]);

  xpNarra('ari-signos-3', {
    historia: simMira('nr-sg-cine', 'Un muro se cae… y **se levanta solo**. Pasó en una pantalla.', {}, [
      ['Lyon, Francia, 1896. Los hermanos Lumière filman a unos obreros que tumban un muro.', {}],
      ['En la pantalla empujan, el muro cae y se levanta una nube de polvo.', { a: 1, g: 720, s: 1 }],
      ['Pero esa película también la pasaban al revés, girando la manivela hacia atrás.', { s: -1, g: 540 }],
      ['El polvo se recoge y el muro se pone de pie.', { a: 0, g: 0 }],
      ['Algo que cae, visto hacia atrás, sube. ¿Le pasará lo mismo a dos signos menos?', {}],
    ], 'Hay dos «al revés»: el de lo que **cae** y el de la **manivela**.'),
    recuerda: xpLazo('ari-operar-3', simHaz('nr-sg-filas', 'Multiplicar es **repetir**. Cada fila del muro lleva 6 ladrillos. Levanta **4 filas**.',
      { hasta: (c, v) => v.f === 4, sol: { f: 4 }, predice: { q: '¿Cuántos ladrillos son?', ops: ['10', '24', '46'], bien: 1, porque: 'Son 6 + 6 + 6 + 6 = 24. Sumar 4 + 6 da 10, y eso no repite nada.' } }, '$4 \\cdot 6$ es sumar cuatro veces el 6. ¿Y si se repite un negativo?')),
    ideas: [
      ['Repetir un negativo', ['sg-patron'],
        simMira('nr-sg-pozo', 'Para la mezcla hace falta agua. Cada vuelta del torno **baja** el balde 4 metros: **−4**.', { p: 4 }, [
          ['Una vuelta: el balde queda en −4.', { n: 1 }, '$1 \\cdot (-4) = -4$'],
          ['Dos vueltas: otros 4 metros hacia abajo.', { n: 2 }, '$-4 - 4 = -8$'],
          ['Tres veces una bajada es una bajada más grande.', { n: 3 }, '$3 \\cdot (-4) = -12$'],
          ['El orden no importa: 4 por 3 es 12, y hay un solo menos.', {}, '$(-4) \\cdot 3 = -12$'],
        ], 'Positivo por negativo da **negativo**.'),
        simHaz('nr-sg-pozo', 'Ahora cada vuelta baja **3 metros**. Baja el balde hasta completar **6 vueltas**.',
          { hasta: (c, v) => v.n === 6, sol: { n: 6 }, predice: { q: '¿Dónde quedará?', ops: ['En 18', 'En 3', 'En −18'], bien: 2, porque: 'Seis bajadas de 3: 6 · (−3) = −18. Sumar 6 y −3 es otra cuenta.' } }, 'Seis veces −3 es $-18$.'),
        simMira('nr-sg-tabla', '¿Y si los **dos** números son negativos? Mira la tabla del −5, renglón por renglón.', { k: 3, b: 5, w: 1 }, [
          ['Tres veces −5 es −15.', {}, '$3 \\cdot (-5) = -15$'],
          ['Al bajar un renglón, el resultado sube 5: −10, −5…', { k: 1 }, '$-15 \\to -10 \\to -5$'],
          ['Cero veces −5 es 0.', { k: 0 }, '$0 \\cdot (-5) = 0$'],
          ['El siguiente renglón es −1. Si la tabla no se rompe, sube otros 5.', { k: -1 }, '$(-1) \\cdot (-5) = 5$'],
          ['Y sigue: 10, 15. Todos positivos.', { k: -3 }, '$(-3) \\cdot (-5) = 15$'],
        ], 'Negativo por negativo da **positivo**: es lo único que respeta el patrón.'),
        simHaz('nr-sg-tabla', 'Esta es la tabla del **−4**. Baja por los renglones hasta **−3 · (−4)**.',
          { hasta: (c, v) => v.k === -3, sol: { k: -3 }, predice: { q: '¿Cuánto dará?', ops: ['−12', '12', '−7'], bien: 1, porque: 'De 0 en adelante sigue subiendo de 4 en 4: 4, 8 y 12.' } }, 'De $-12$ a $12$, siempre subiendo de 4 en 4.')],
      ['La película al revés', ['sg-pelicula', 'taller-saltos'],
        simMira('nr-sg-escalera', 'La misma regla se ve en una película. Un obrero **baja** 2 peldaños por segundo: **−2**.', {}, [
          ['En el segundo 0 pasa por la ventana. Ese es el 0.', {}, '$0$'],
          ['Tres segundos después está en −6.', { t: 3 }, '$-2 \\cdot 3 = -6$'],
          ['Ahora rebobina: tres segundos antes es −3. Estaba arriba, en 6.', { t: -3 }, '$-2 \\cdot (-3) = 6$'],
          ['Si el obrero sube, el pasado queda abajo.', { w: 2 }, '$2 \\cdot (-3) = -6$'],
        ], 'Bajar **y** rebobinar son dos «al revés»: juntos, hacia arriba.'),
        simHaz('nr-sg-escalera', 'Baja 2 peldaños por segundo. Arrastra la película **4 segundos hacia atrás**.',
          { v: { t: 1 }, hasta: (c, v) => v.t === -4, sol: { t: -4 }, predice: { q: '¿En qué peldaño estaba?', ops: ['En −8', 'En −6', 'En 8'], bien: 2, porque: 'Si viene bajando, antes estaba más arriba: −2 · (−4) = 8.' } }, 'Si algo baja, su pasado está **arriba**.'),
        xpHaz('saltos', 'Cada salto mide **−4**. Arrastra la punta hasta caer en **12**.', { a: -4, meta: 12, min: -16, max: 16, pista: 'Con saltos hacia la izquierda, para llegar a la derecha hay que voltear la cadena.' }, 'Un número negativo de saltos **voltea** la cadena: $-4 \\cdot (-3) = 12$.')],
      ['Muchos menos', ['signos-condiciones'],
        simMira('nr-sg-aguja', '¿Y si hay más de dos factores? Cada signo menos le da **media vuelta** a la aguja.', {}, [
          ['Cinco veces el 2, sin ningún menos: 32 y la aguja en el lado positivo.', {}, '$2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 32$'],
          ['Un menos: media vuelta, al lado negativo.', { k: 1 }, '$-32$'],
          ['Dos menos: otra media vuelta y regresa.', { k: 2 }, '$32$'],
          ['Tres: negativo otra vez. El tamaño nunca cambió.', { k: 3 }, '$-32$'],
        ], 'Número **par** de menos: positivo. **Impar**: negativo.'),
        xpLazo('ari-signos-1', simHaz('nr-sg-aguja', 'Pon signo menos a los **cinco** factores. Es como sacar el **opuesto** cinco veces.',
          { v: { k: 1 }, hasta: (c, v) => v.k === 5, sol: { k: 5 }, predice: { q: '¿De qué signo será?', ops: ['Positivo', 'Negativo', 'Vale cero'], bien: 1, porque: 'Cinco es impar: dos parejas se cancelan y queda un menos suelto.' } }, 'Junta los menos **por parejas**: cada pareja desaparece.')),
        xpHaz('signos', 'Pon exactamente **dos** signos menos y mira el signo del producto.', { factores: [4, 1, 6], menos: 2, pista: 'Toca dos de los tres números; cada toque cambia su signo.' }, 'No importa **cuáles** lleven el menos, sino **cuántos**.')],
      ['Dividir', ['sg-reparte'],
        simMira('nr-sg-escalera', 'Dividir es buscar **el factor que falta**. El obrero baja 2 por segundo. ¿Cuándo pasa por cada peldaño?', {}, [
          ['¿Cuándo llega a −6? A los 3 segundos.', { t: 3 }, '$-6 \\div (-2) = 3$'],
          ['¿Y cuándo estuvo en 8? Hace 4 segundos: −4.', { t: -4 }, '$8 \\div (-2) = -4$'],
          ['Si en vez de bajar sube, a −8 le toca −4.', { w: 2 }, '$-8 \\div 2 = -4$'],
          ['Y si no se mueve, nunca llega a 8. Por eso no se divide entre 0.', { w: 0, t: 2 }, '$8 \\div 0 \\ \\text{no existe}$'],
        ], 'Misma regla: signos iguales, **positivo**; distintos, **negativo**.'),
        xpLazo('ari-operar-4', simHaz('nr-sg-socios', 'Tres socios deben **18** entre todos: **−18**. Reparte la deuda por igual.',
          { hasta: c => c.t === -18, sol: { c: -6 }, predice: { q: '¿Cuánto es −18 ÷ 3?', ops: ['6', '−6', '−15'], bien: 1, porque: 'Cada uno queda debiendo 6. Se comprueba así: 3 · (−6) = −18.' } }, 'Repartir una deuda da deudas más pequeñas: $-18 \\div 3 = -6$.'))],
      ['Potencias', ['sg-potencias'],
        simMira('nr-sg-tira', 'Una potencia es una **tira de cuadros iguales** que se multiplican. ¿El menos salió en la foto?', { b: 4, e: 2 }, [
          ['Con paréntesis, el menos sale en los dos cuadros.', {}, '$(-4)^2 = (-4)(-4) = 16$'],
          ['Sin paréntesis, se queda afuera: solo se repite el 4.', { par: 0 }, '$-4^2 = -(4 \\cdot 4) = -16$'],
          ['Tres cuadros con menos: impar, negativo.', { par: 1, e: 3 }, '$(-4)^3 = -64$'],
          ['Y si hay otro menos afuera, se aplica al final.', { e: 2, fu: 1 }, '$-(-4)^2 = -16$'],
        ], 'El exponente repite **solo lo que toca**: por eso importa el paréntesis.'),
        simHaz('nr-sg-tira', 'Alarga la tira hasta tener **(−2)⁵**.',
          { hasta: (c, v) => v.e === 5, sol: { e: 5 }, predice: { q: '¿Cuánto da?', ops: ['32', '−10', '−32'], bien: 2, porque: 'Cinco menos es impar: negativo. Y 2 · 2 · 2 · 2 · 2 = 32, no 10.' } }, 'Base negativa: exponente par, **positivo**; impar, **negativo**.')],
      ['El orden', ['sg-orden-pasos'],
        simMira('nr-sg-guion', 'Una cuenta con de todo se filma **toma por toma**, en el orden de siempre.', {}, [
          ['Aquí hay resta, producto, paréntesis y potencia.', {}, '$10 - 2 \\cdot (1 - 5)^2$'],
          ['Toma 1, el paréntesis: 1 − 5 es −4.', { n: 1 }, '$10 - 2 \\cdot (-4)^2$'],
          ['Toma 2, la potencia: el menos está adentro, da 16.', { n: 2 }, '$10 - 2 \\cdot 16$'],
          ['Toma 3, el producto. Y al final, la resta.', { n: 4 }, '$10 - 32 = -22$'],
        ], 'Paréntesis, potencias, productos y divisiones, **y al final** sumas y restas.'),
        xpHaz('capas', 'Producto y división van **antes**, de izquierda a derecha. Toca cada operación cuando le llegue el turno.', { expr: '-20 / 5 * -2 + 3', pista: 'La división está más a la izquierda: va primero.' }, '$-20 \\div 5 = -4$. Por $-2$ da $8$, y al sumar $3$ queda $11$.'),
        xpLazo('ari-operar-5', xpHaz('capas', 'Ahora con **paréntesis** y potencia. Toca las operaciones en orden.', { expr: '20 - 3 * ( 2 - 4 ) ^ 2', pista: 'Empieza por el paréntesis; la resta de afuera es lo último.' }, '$20 - 3 \\cdot (-2)^2 = 20 - 12 = 8$.'))],
    ],
    aparece: simMira('nr-sg-v3', 'Dos «al revés» se cancelan en **muchas partes**.', {}, [
      ['Un lago baja 2 cm cada día. Hace 5 días tenía 10 cm más.', {}, '$-2 \\cdot (-5) = 10$'],
      ['Dos electrones: negativo con negativo se empujan. El producto de sus cargas es positivo.', { s: 1 }, '$(-) \\cdot (-) = +$'],
      ['Un espejo voltea la letra. Otro espejo la deja como estaba.', { s: 2 }],
      ['La noche se enfría 3 grados por hora. Hace 4 horas había 12 más.', { s: 3 }, '$-3 \\cdot (-4) = 12$'],
    ], 'Voltear **dos veces** es dejar como estaba.'),
    error: simHaz('nr-sg-dos', 'Error común: usar la regla del producto en una **suma**. Mueve **b** hasta que **−2 + b** valga **−6**.',
      { hasta: (c, v) => v.b === -4, sol: { b: -4 }, predice: { q: 'Con ese mismo b, ¿cuánto da −2 · b?', ops: ['−8', '8', '−6'], bien: 1, porque: 'b es −4. La suma junta deudas y da −6; el producto voltea: 8.' } }, '«Menos por menos es más» solo sirve para **multiplicar y dividir**.'),
    problema: simHaz('nr-sg-nevado', 'En la cima de un nevado hay **−4** grados. Por cada kilómetro que subes, la temperatura cambia unos **−6**. Baja **3 kilómetros**.',
      { hasta: (c, v) => v.k === -3, sol: { k: -3 }, predice: { q: '¿Qué temperatura habrá?', ops: ['−22', '14', '30'], bien: 1, porque: 'Bajar es −3: (−6) · (−3) = 18, y −4 + 18 = 14. El producto va antes.' } }, 'Se enfría al subir, así que al bajar **se calienta**: $-4 + 18 = 14$.'),
    final: simMira('nr-sg-cine', 'De vuelta a **Lyon**. Ahora el muro que se levanta tiene su cuenta.', { a: 1, g: 720, s: 1 }, [
      ['El muro cae: eso es negativo.', {}, '$-$'],
      ['La manivela va hacia atrás: otro negativo.', { s: -1, g: 540 }, '$(-) \\cdot (-)$'],
      ['Y el muro sube. Dos al revés, al derecho.', { a: 0, g: 0 }, '$(-) \\cdot (-) = +$'],
      ['La sorpresa: esa regla ya la había escrito Brahmagupta, en la India, 1268 años antes.', { br: 1 }],
      ['La decía con dinero: deuda por deuda es fortuna.', {}, '$(-) \\cdot (-) = +$'],
    ], 'Quitar una deuda, rebobinar una caída: **menos por menos es más**.'),
    cierre: 'Signos iguales, positivo; distintos, negativo. Con muchos menos, cuenta si son pares.',
  });
}
