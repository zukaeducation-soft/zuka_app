// Aritmética · «Sistemas numéricos y axiomas» contado con historias (spec 2026-12-27-aritmetica-narrada): el hueso de Ishango, la cuerda
// de Pitágoras, la tablilla YBC 7289, Hamilton en el puente, el USS Yorktown y los signos de Harriot. Cada lección va con xpNarra
// (js/explora-molde.js), que reparte entre las ideas los ejercicios de js/courses/aritmetica-numeros.js. Los modelos se llaman
// `nr-nm-…`. Ejemplos propios: no repiten los de los ejercicios, la evaluación ni el gimnasio.
{
  // Las sombras y los velos llevan su transparencia en el relleno: el motor de movimiento deja la opacidad de una pieza en 1.
  const tul = f => (...a) => f(...a).replace(/class="hi (velo2?|luz)"/, (_, k) => (k === 'velo' ? 'class="hi negro" fill-opacity=".2"' : `class="hi blanco" fill-opacity="${k === 'luz' ? 0.75 : 0.2}"`));
  const H = { ...HIS, r: tul(HIS.r), c: tul(HIS.c), e: tul(HIS.e), p: tul(HIS.p) }, M = SIM.modelos, R = Math.round, c01 = x => Math.max(0, Math.min(1, x)), lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const lista = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i));
  const nom = (s, k) => s.replace(/data-xk="[^"]*"/, `data-xk="${k}"`);            // dos figuras iguales, con nombres distintos
  const quieta = { mandos: {}, calc: () => ({}), lee: () => '', dice: () => '' };   // escena de historia: no se mueve con la mano
  const F = (n, d) => `\\tfrac{${n}}{${d}}`, sg = x => String(x).replace('-', '−');
  const tinta = (x, y, s, cls = '', a = 'middle') => `<text class="xt tinta ${cls}" x="${R(x * 10) / 10}" y="${R(y * 10) / 10}" style="text-anchor:${a}">${s}</text>`;
  const ficha = (x, y, s, cls = 'papel', w = 46, k = 'ficha') => H.f(1, H.r(x - w / 2, y - 14, w, 28, cls, 7) + tinta(x, y + 6, s, 'b'), k);   // un número en su tarjeta
  // Una recta numerada de noche: de lo a hi entre x0 y x1.
  const eje = (x0, x1, lo, hi, y, cada = 1, dy = 24) => H.l(x0, y, x1, y, 'lib fino') + lista(hi - lo + 1, i => { const x = x0 + i * (x1 - x0) / (hi - lo); return H.l(x, y - 5, x, y + 5, 'lib fino') + ((lo + i) % cada ? '' : H.t(x, y + dy, sg(lo + i), 's hm')); }).join('');

  // ================================================================================== alg-11 · el hueso de Ishango
  const GRUPOS = [11, 13, 17, 19], HX = i => { let g = 0, a = 0; while (g < 3 && i >= a + GRUPOS[g]) a += GRUPOS[g++]; return 42 + i * 4 + g * 9; };
  const BORDE = [38, 87, 148, 225, 305];   // dónde termina cada grupo de marcas
  // El hueso visto de cerca, con su punta de cuarzo; n: cuántas de las 60 marcas de una orilla ya se ven.
  const hueso = (y, n, k = 0) => H.p(`M12 ${y + 4} Q20 ${y - 6} 40 ${y - 4} Q170 ${y + 6} 300 ${y - 6} Q328 ${y - 8} 326 ${y + 22} Q328 ${y + 52} 300 ${y + 48} Q170 ${y + 38} 40 ${y + 48} Q20 ${y + 50} 12 ${y + 40} Z`, 'barro') + H.p(`M12 ${y + 32} Q170 ${y + 26} 326 ${y + 32} Q326 ${y + 52} 300 ${y + 48} Q170 ${y + 38} 40 ${y + 48} Q20 ${y + 50} 12 ${y + 40} Z`, 'velo')
    + H.p(`M14 ${y + 10} L2 ${y + 22} L14 ${y + 34} Q20 ${y + 22} 14 ${y + 10} Z`, 'vidrio') + lista(60, i => H.f(c01(n - i), H.l(HX(i) + 2, y + 6, HX(i) + 2, y + 27, i < k - 0.5 ? 'lir fino' : 'lig fino'), `m${i}`)).join('');
  const pez = (x, y, s = 1, cls = 'azul', k = 'pez') => H.g(x, y, s, H.p('M10 0 L21 -8 V8 Z', cls) + H.e(0, 0, 14, 7.5, cls) + H.p('M-13 2 Q0 12 12 2 Q0 5 -13 2 Z', 'velo') + H.c(-8, -1.6, 1.5, 'negro'), 0, k);
  M['nr-nm-ishango'] = {
    ...quieta, alto: 184, v: { ex: 1, n: 0, gr: 0, q: 0, luna: 0, no: 0, deuda: 0, pr: 0 },
    dib(v) {
      const z = 1 - v.ex;
      return H.noche(184) + H.f(v.ex, H.p('M0 92 L70 48 L112 78 L168 34 L238 84 L290 60 L340 90 V110 H0 Z', 'monte') + H.r(0, 88, 340, 26, 'agua') + H.p('M20 98 H78 M130 104 H196 M250 96 H310', 'lia fino') + H.suelo(108, 184, 'barro2')
        + H.p('M118 122 H232 L222 178 H128 Z', 'negro') + H.p('M124 140 H226 M127 158 H223', 'li') + H.p('M156 166 L190 160 L193 166 L158 172 Z', 'barro') + H.p('M193 160 L201 162 L193 168 Z', 'vidrio')
        + nom(H.persona(82, 172, 1.25, { tela: 3, pelo: 'gorro', mano: [32, -14] }), 'cava') + nom(H.persona(272, 172, 1.25, { tela: 1, piel: 2, mano: [-30, -20] }), 'cava2') + H.t(170, 24, 'Ishango, 1950', 'ho'), 'excava')
        + H.f(z, H.g(0, 0, 1, hueso(70, v.n).replace(/<g data-xk="m\d+" opacity="([\d.]+)">(.*?)<\/g>/g, (_, o, d) => (o > 0.5 ? d : '')), 0, 'hueso'), 'cerca')
        + H.f(v.gr, GRUPOS.map((g, i) => H.t((BORDE[i] + BORDE[i + 1]) / 2 + 4, 58, g, 'b ho')).join(''), 'grupos') + H.f(v.pr, H.t(170, 26, 'solo primos', 'b hl'), 'primos')
        + H.f(v.q, H.t(170, 158, '¿qué contaban?', 'B ho'), 'duda') + H.f(v.luna, lista(5, i => H.c(74 + i * 48, 158, 11, 'luna') + H.c(74 + i * 48 + (i - 2) * 9, 158, i === 2 ? 0 : 11, 'cielo')).join(''), 'lunas')
        + H.f(v.no, H.t(170, 26, 'con marcas: 1, 2, 3, 4…', 'hl'), 'si') + H.f(v.deuda, H.t(170, 158, 'sin marcas: 0, −1, −2, −3…', 'hr'), 'nohay');
    },
  };
  M['nr-nm-grupos'] = {
    alto: 160, v: { k: 0 },
    mandos: { k: { et: 'Hasta qué grupo', min: 0, max: 4, paso: 1, cara: 'h', en: v => { const i = Math.min(3, Math.floor(v.k)); return [BORDE[i] + (BORDE[i + 1] - BORDE[i]) * (v.k - i) + 4, 124]; }, de: x => { let i = 0; while (i < 3 && x - 4 > BORDE[i + 1]) i++; return i + (x - 4 - BORDE[i]) / (BORDE[i + 1] - BORDE[i]); } } },
    calc: v => ({ s: GRUPOS.slice(0, R(v.k)).reduce((a, b) => a + b, 0) }),
    dib: (v, K, c) => H.noche(160) + H.g(0, 0, 1, hueso(52, 60, c.s), 0, 'hueso') + GRUPOS.map((g, i) => H.t((BORDE[i] + BORDE[i + 1]) / 2 + 4, 38, g, i < v.k - 0.5 ? 'b ho' : 'b hm')).join(''),
    lee: (v, c) => (v.k ? `$${GRUPOS.slice(0, R(v.k)).join(' + ')}${v.k > 1 ? ` = ${c.s}` : ''}$` : ''),
    dice: (v, c) => (v.k ? `Llevas ${c.s} marcas en ${R(v.k)} ${R(v.k) === 1 ? 'grupo' : 'grupos'}.` : 'Arrastra la manija por el hueso, de grupo en grupo.'),
  };
  // Una marca por cada pescado. n: pescados y marcas; sig: se anuncia el siguiente.
  M['nr-nm-marcas'] = {
    ...quieta, alto: 168, v: { n: 0, sig: 0, cero: 0, sin: 0 },
    dib: v => H.noche(168) + H.suelo(74, 168, 'agua2') + lista(12, i => H.f(c01(v.n - i), pez(28 + (i % 6) * 56, 34 + (i / 6 | 0) * 28, 0.95, i % 2 ? 'vidrio' : 'azul', `z${i}`), `pz${i}`)).join('')
      + H.r(20, 92, 300, 34, 'barro', 14) + H.r(20, 114, 300, 12, 'velo', 6) + lista(12, i => H.f(c01(v.n - i), H.l(40 + i * 23, 98, 40 + i * 23, 114, 'lig'), `ra${i}`)).join('')
      + H.f(v.cero, H.t(170, 48, 'sin pescados, sin marcas', 'ho'), 'cero') + H.f(v.sin, H.t(308, 112, '…', 'B tinta'), 'sigue') + H.t(170, 152, v.n > 0.5 ? R(v.n) : '', 'B ho'),
  };
  // Ocho pescados que se van dando de a uno. g: los dados.
  M['nr-nm-reparte'] = {
    alto: 166, v: { g: 0 },
    mandos: { g: { et: 'Pescados que se dan', min: 0, max: 8, paso: 1, cara: 'h', en: v => [314 - v.g * 35, 88], de: x => (314 - x) / 35 } },
    calc: v => ({ q: 8 - v.g }),
    dib: (v, K, c) => H.noche(166) + H.r(20, 26, 300, 42, 'barro2', 10) + lista(8, i => pez(50 + i * 35, 45 + c01(v.g - (7 - i)) * 74, 0.95, i < c.q - 0.01 ? 'oro' : 'gris', `p${i}`)).join('') + H.l(314 - v.g * 35, 18, 314 - v.g * 35, 84, 'lib')
      + H.t(24, 17, 'quedan', 's hm', 'start') + H.t(80, 18, R(c.q), 'b ho') + H.t(170, 154, 'los que se dan', 's hm'),
    lee: (v, c) => `$8 - ${v.g} = ${c.q}$`, dice: (v, c) => (c.q ? `${c.q === 1 ? 'Queda' : 'Quedan'} ${c.q}: es un número natural.` : 'No queda ninguno: 0 no es un número natural.'),
  };
  // Dos números entran, el resultado cae dentro de ℕ o por fuera. x: 1 = adentro.
  M['nr-nm-cerrada'] = {
    ...quieta, alto: 172, v: { a: 60, b: 48, op: '+', res: '108', x: 1, s: 0 },
    dib: v => H.noche(172) + H.r(118, 34, 128, 124, 'velo2', 44) + H.t(150, 66, 'ℕ', 'B ha') + ficha(42, 62, R(v.a), 'barro', 54, 'fa') + H.t(42, 100, v.op, 'B ho') + ficha(42, 124, R(v.b), 'barro', 54, 'fb')
      + H.l(76, 95, 100, 95, 'lio') + H.p('M96 88 L106 95 L96 102 Z', 'oro') + H.f(v.s, ficha(292 - 110 * v.x, 104, v.res, v.x > 0.5 ? 'lima' : 'rojo', 62, 'res') + H.t(292 - 110 * v.x, 136, v.x > 0.5 ? 'se queda' : 'se sale', v.x > 0.5 ? 's hl' : 's hr'), 'sale'),
  };
  // Doce marcas; se restan b saltando a la izquierda. La zona de ℕ empieza en el 1.
  const SX = x => 22 + (x + 6) * 16.4;
  M['nr-nm-salto'] = {
    alto: 150, v: { b: 0, a: 12 },
    mandos: { b: { et: 'Cuánto se resta', min: 0, max: 17, paso: 1, cara: 'h', en: v => [SX(v.a - v.b), 62], de: (x, y, v) => v.a - ((x - 22) / 16.4 - 6) } },
    calc: v => ({ r: v.a - v.b }),
    dib: (v, K, c) => H.noche(150) + H.r(SX(1) - 8, 82, SX(12) - SX(1) + 16, 20, 'verde', 9) + eje(SX(-6), SX(12), -6, 12, 92, 2, 30) + H.t(SX(6.5), 142, 'aquí vive ℕ', 's hl') + H.p(`M${SX(v.a)} 84 V40 H${R(SX(c.r) * 10) / 10} V56`, 'lio fino') + H.t(Math.min(SX(v.a) - 6, SX(v.a - v.b / 2) + 10), 32, `− ${R(v.b)}`, 'b ho') + H.c(SX(v.a), 92, 5, 'oro') + H.c(SX(c.r), 92, 8, c.r > 0.5 ? 'lima' : 'rojo'),
    lee: (v, c) => `$${v.a} - ${v.b} = ${c.r}$`, dice: (v, c) => (c.r > 0 ? `${c.r} es natural: este caso no desmiente la regla.` : `${sg(c.r)} no es natural: este es un contraejemplo.`),
  };
  // La vara de medir el lago. T: nivel del agua; anota: la cuenta al lado.
  const LY = t => 88 - t * 9.2;
  const lago = (v, K) => H.noche(178) + H.r(0, LY(v.T), 340, 178 - LY(v.T), 'agua', 0) + H.p(`M0 ${R(LY(v.T) * 10) / 10} q14 -5 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t32 0 v7 H0 Z`, 'azul')
    + H.p('M218 178 L232 118 L262 76 L340 70 V178 Z', 'barro2') + H.p('M262 76 L340 70 V84 L256 86 Z', 'hoja2') + nom(H.persona(300, 74, 0.9, { tela: 3, piel: 2, mano: [-18, -38] }), 'mira')
    + H.r(92, 14, 14, 160, 'papel', 3) + lista(15, i => { const t = 6 - i; return H.l(92, LY(t), t % 2 ? 99 : 106, LY(t), 'lig fino') + (t % 2 ? '' : H.t(84, LY(t) + 4, sg(t), `s ${t ? '' : 'ho'}`, 'end')); }).join('') + H.l(92, LY(0), 262, LY(0), 'lio pun')
    + H.f(v.ir, H.l(134, LY(v.de), 134, LY(v.T) - (v.T > v.de ? -9 : 9), 'lir') + H.p(`M126 ${LY(v.T) - (v.T > v.de ? -10 : 10)} H142 L134 ${LY(v.T)} Z`, 'rojo'), 'baja') + H.f(v.nota ? 1 : 0, H.t(186, 34, v.nota || '', 'b ho'), 'nota');
  M['nr-nm-lago'] = {
    alto: 178, v: { T: 4, de: 4, ir: 0, nota: '' },
    mandos: { T: { et: 'Nivel del agua', min: -8, max: 6, paso: 1, cara: 'v', en: v => [180, LY(v.T)], de: (x, y) => (88 - y) / 9.2 } },
    calc: v => ({ T: v.T }), dib: lago, lee: v => `$\\text{nivel} = ${R(v.T)}$`,
    dice: v => (v.T > 0 ? `${R(v.T)} por encima de la marca del cero.` : v.T < 0 ? `${R(-v.T)} por debajo de la marca: es ${sg(R(v.T))}.` : 'Justo en la marca: el nivel es 0.'),
  };
  // Las cajas ℕ dentro de ℤ, y un resultado que cae donde le toca. z: 0 afuera, 1 en ℤ, 2 en ℕ.
  const cajas = (z, res, cu, s = 1) => { const x = [298, 184, 74][0] + (z < 1 ? z * -114 : -114 - (z - 1) * 110), y = 112; return H.noche(176) + H.r(12, 44, 236, 122, 'monte', 30) + H.r(24, 74, 104, 82, 'velo2', 26) + H.t(222, 72, 'ℤ', 'B ha') + H.t(76, 96, 'ℕ', 'b hl') + H.t(170, 28, cu, 'b ho') + H.f(s, ficha(x, y + 14, res, z > 1.5 ? 'lima' : z > 0.5 ? 'azul' : 'rojo', 62, 'cae'), 'res'); };
  M['nr-nm-cajas'] = { ...quieta, alto: 176, v: { z: 2, res: '6', cu: '10 − 4', s: 0 }, dib: v => cajas(v.z, v.res, v.cu, v.s) };
  const cota = x => String(R(x * 100) / 100);
  M['nr-nm-reparto'] = {
    alto: 176, v: { p: 1, n: 12 },
    mandos: { p: { et: 'Entre cuántas personas', min: 1, max: 6, paso: 1, cara: 'h', en: v => [40 + v.p * 44, 26], de: x => (x - 40) / 44 } },
    calc: v => ({ r: v.n / v.p, ok: v.n % v.p === 0 }),
    dib(v, K, c) {
      const p = Math.max(1, R(v.p)), ok = v.n % p === 0;
      return H.noche(176) + H.l(84, 26, 304, 26, 'li') + lista(6, i => H.t(84 + i * 44, 66, i + 1, `s ${i + 1 === p ? 'ho' : 'hm'}`)).join('') + H.t(40, 32, `${v.n} ÷`, 'b ho') + H.r(12, 76, 236, 90, 'monte', 24) + H.t(228, 98, 'ℤ', 'b ha')
        + lista(p, i => H.f(1, nom(H.persona(36 + i * 34, 158, 0.6, { tela: i % 3 + 1, piel: i % 2 + 1 }), `q${i}`), `per${i}`)).join('') + H.f(1, ficha(ok ? 228 : 294, 128, cota(v.n / p), ok ? 'lima' : 'rojo', 56, 'parte'), 'result');
    },
    lee: (v, c) => `$${v.n} \\div ${v.p} = ${cota(c.r)}$`, dice: (v, c) => (c.ok ? `A cada quien le tocan ${cota(c.r)} pescados justos: es entero.` : `Da ${cota(c.r)}: habría que partir un pescado. Se sale de ℤ.`),
  };
  // Postes en el lago y una garza que salta. x: dónde está; a, b: extremos; c: los de en medio encendidos.
  const PX = x => 24 + (x + 6) * 24.3;
  const garza = (x, y) => H.g(x, y, 1, H.l(-2, 0, -2, -16, 'lio fino') + H.l(4, 0, 4, -16, 'lio fino') + H.p('M-18 -18 Q-6 -32 10 -24 Q12 -16 2 -14 Q-10 -12 -18 -18 Z', 'papel') + H.p('M8 -22 Q18 -30 11 -40 Q8 -48 16 -50', 'lib') + H.c(17, -50, 4, 'papel') + H.p('M20 -52 L32 -48 L20 -47 Z', 'oro') + H.p('M-16 -18 Q-6 -24 4 -18 Q-6 -14 -16 -18 Z', 'gris'), 0, 'garza');
  const postes = v => H.noche(168) + H.r(0, 108, 340, 60, 'agua2', 0) + H.p('M0 108 H340 V113 H0 Z', 'agua') + lista(13, i => { const n = i - 6, en = n > v.a && n < v.b && n <= v.x + 0.01; return H.r(PX(n) - 5, 86, 10, 48, en ? 'oro' : n === v.a || n === v.b ? 'azul' : 'tronco', 3) + H.t(PX(n), 158, sg(n), `s ${en ? 'ho' : 'hm'}`); }).join('') + garza(PX(v.x) - 1, 86 - 20 * Math.abs(Math.sin(v.x * Math.PI))) + H.t(170, 24, v.nota || '', 'ho');
  M['nr-nm-postes'] = {
    alto: 168, v: { x: 0, a: -7, b: -7, nota: '' },
    mandos: { x: { et: 'Dónde para la garza', min: -4, max: 2, paso: 1, cara: 'h', en: v => [PX(v.x), 112], de: x => (x - 24) / 24.3 - 6 } },
    calc: v => ({ n: Math.max(0, Math.min(v.x, v.b - 1) - v.a) }), dib: postes,
    lee: (v, c) => `$\\text{en medio: } ${R(c.n)}$`, dice: (v, c) => (v.x >= v.b ? `Llegó. En medio quedaron ${c.n} postes; los extremos no se cuentan.` : `Va en el ${sg(R(v.x))}. Lleva ${R(c.n)} ${R(c.n) === 1 ? 'poste' : 'postes'} de en medio.`),
  };
  // El corte del terreno: campamento a 6 m, lago a 0; h: altura de quien baja.
  const EY = h => 82 - h * 8.4;
  M['nr-nm-foso'] = {
    alto: 184, v: { h: 6 },
    mandos: { h: { et: 'Altura de la excavadora', min: -10, max: 6, paso: 1, cara: 'v', en: v => [254, EY(v.h) - 8], de: (x, y) => (74 - y) / 8.4 } },
    calc: v => ({ b: 6 - v.h }),
    dib: (v, K, c) => H.noche(184) + H.r(0, EY(0), 80, 184 - EY(0), 'agua', 0) + H.p(`M60 184 L84 ${EY(0)} L128 ${EY(6)} H340 V184 Z`, 'barro2') + H.p(`M76 ${EY(-3)} H340 M68 ${EY(-7)} H340`, 'li') + H.r(188, EY(6), 44, 146, 'negro', 0) + H.p('M278 32 L302 4 L326 32 Z', 'papel') + H.p('M302 4 L326 32 H308 Z', 'velo')
      + lista(9, i => H.l(150, EY(6 - i * 2), 158, EY(6 - i * 2), 'lib fino') + H.t(144, EY(6 - i * 2) + 4, sg(6 - i * 2), 's', 'end')).join('') + H.l(154, EY(6), 154, EY(-10), 'lib fino') + H.l(0, EY(0), 188, EY(0), 'lio pun') + H.l(210, EY(6), 210, EY(v.h) - 26, 'lib fino') + nom(H.persona(210, EY(v.h) + 0, 0.42, { tela: 3, pelo: 'gorro', mano: [0, -76] }), 'baja') + H.t(40, 108, 'lago', 's'),
    lee: (v, c) => `$6 - ${c.b} = ${v.h}$`, dice: (v, c) => (!c.b ? 'Arrastra hacia abajo: está en el campamento, a 6 m.' : `Bajó ${c.b} m. Está ${v.h > 0 ? `${v.h} m sobre` : v.h < 0 ? `${-v.h} m bajo` : 'justo al nivel d'}${v.h ? ' el nivel del lago' : 'el lago'}.`),
  };
  M['nr-nm-v11'] = hisVueltas([
    () => H.p('M0 146 Q90 128 170 142 T340 138 V180 H0 Z', 'hoja2') + lista(4, i => H.l(62 + i * 64, 146, 62 + i * 64, 98, 'liv') + lista(6, k => H.e(62 + i * 64 + 11 * Math.cos(k * Math.PI / 3), 90 + 11 * Math.sin(k * Math.PI / 3), 7, 7, 'oro')).join('') + H.c(62 + i * 64, 90, 7, 'rojo2') + H.t(62 + i * 64, 168, i + 1, 'b')).join('') + H.g(292, 48, 1.3, H.e(-3, -11, 6, 9, 'vidrio') + H.e(6, -11, 6, 9, 'vidrio') + H.e(0, 0, 14, 9, 'oro') + H.p('M-5 -8 V8 M2 -9 V9', 'lig') + H.c(-13, -1, 5.5, 'negro'), 0, 'abeja'),
    () => H.r(110, 20, 120, 88, 'gris2', 4) + H.r(110, 108, 120, 56, 'negro', 0) + H.r(0, 108, 110, 72, 'tierra', 0) + H.r(230, 108, 110, 72, 'tierra', 0) + ['4', '3', '2', '1', '−1', '−2'].map((t, i) => (i < 4 ? H.r(124, 26 + i * 21, 20, 13, 'oro', 2) + H.r(150, 26 + i * 21, 20, 13, 'vidrio', 2) : H.r(122, 114 + (i - 4) * 26, 60, 18, 'gris2', 3)) + H.t(206, (i < 4 ? 37 + i * 21 : 128 + (i - 4) * 26), t, i < 4 ? 'b' : 'b hr')).join(''),
    () => H.p('M40 120 L128 22 L206 120 Z', 'piedra') + H.p('M100 52 L128 22 L152 52 L140 62 L128 52 L114 64 Z', 'nieve') + H.r(0, 120, 340, 60, 'agua', 0) + H.p('M0 120 H40 L206 120 L228 180 H0 Z', 'barro2') + H.l(0, 120, 340, 120, 'lio pun') + H.t(196, 44, 'más de 5 000 m', 'hl', 'start') + H.t(326, 112, '0: el mar', 's ho', 'end') + H.t(284, 158, 'bajo cero', 'hr'),
    () => H.r(40, 34, 260, 112, 'hoja2', 10) + H.p('M50 44 H290 V136 H50 Z M170 44 V136', 'lib fino') + H.c(170, 90, 20, 'velo2') + ficha(110, 90, '+3', 'lima', 62, 'fav') + ficha(230, 90, '−3', 'rojo', 62, 'con') + H.t(170, 168, 'diferencia de gol', 's hm'),
  ]);

  xpNarra('alg-11', {
    historia: simMira('nr-nm-ishango', 'Esta es la historia de un **hueso** que alguien usó para contar, mucho antes de que existieran las cifras.', {}, [
      ['Año 1950. A orillas de un lago del Congo, un equipo excava en un sitio llamado Ishango.', {}],
      ['Sale un hueso pequeño, que cabe en la mano, con un cuarzo en la punta.', { ex: 0 }],
      ['Está lleno de marcas. Las hicieron hace unos 20 000 años.', { n: 60 }],
      ['Y no están al azar. En una orilla van once, trece, diecisiete y diecinueve.', { gr: 1 }],
      ['Alguien contaba. ¿Qué contaba? ¿Y hasta dónde se puede llegar solo con marcas?', { q: 1 }],
    ], 'Una marca por cada cosa: así empiezan los números.'),
    recuerda: xpLazo('ari-operar-2', simHaz('nr-nm-grupos', 'Cuenta esa orilla del hueso. Pasa **la manija** por los cuatro grupos.',
      { v: { k: 0 }, hasta: (c, v) => v.k === 4, sol: { k: 4 }, predice: { q: '¿Cuántas marcas hay en total?', ops: ['50', '60', '70'], bien: 1, porque: 'Por parejas sale fácil: 11 + 19 = 30 y 13 + 17 = 30. Juntas, 60.' } }, 'Sumar es juntar marcas: $11 + 13 + 17 + 19 = 60$.')),
    ideas: [
      ['Contar con marcas', ['rr-hasta-donde'],
        simMira('nr-nm-marcas', 'Imagina a alguien de Ishango que vuelve de **pescar**. Hace una marca por cada pescado.', {}, [
          ['Un pescado, una marca. Otro pescado, otra marca.', { n: 2 }],
          ['Los números de contar se llaman naturales. Su conjunto es ℕ.', { n: 5 }, '$\\mathbb{N} = \\{1, 2, 3, 4, 5, \\ldots\\}$'],
          ['No se acaban: siempre cabe una marca más. Después de cada natural viene otro.', { n: 11, sin: 1 }, '$11 + 1 = 12$'],
          ['¿Y un día sin pesca? No hay nada que marcar.', { n: 0, sin: 0, cero: 1 }],
          ['Por eso aquí el cero no es natural. El primero es el 1.', { n: 1, cero: 0 }, '$0 \\notin \\mathbb{N}$'],
        ], 'Naturales: $1, 2, 3, \\ldots$ Siempre hay un **siguiente**, y el primero es el 1.'),
        simHaz('nr-nm-reparte', 'Hay **8** pescados y se van dando de a uno. ¿Hasta cuántos se dan si lo que queda debe seguir siendo un **natural**? Arrastra **la línea**.',
          { v: { g: 0 }, hasta: c => c.q === 1, sol: { g: 7 }, predice: { q: '¿Cuántos se pueden dar, a lo sumo?', ops: ['8', '9', '7'], bien: 2, porque: 'Con 7 queda 1, que es natural. Con 8 queda 0, que no está en ℕ.' } }, 'Quitar todo da 0, y el 0 ya está fuera de ℕ.')],
      ['Sumar cabe, restar no siempre', ['rr-contraejemplos'],
        simMira('nr-nm-cerrada', 'El hueso tiene **tres** filas de marcas: 60, 60 y 48. Juntémoslas y miremos dónde cae el resultado.', { s: 0 }, [
          ['Dos filas juntas: 108 marcas. Es otro número de contar.', { s: 1 }, '$60 + 48 = 108$'],
          ['Con las tres, 168. Sumar naturales siempre da un natural.', { a: 108, b: 60, res: '168' }, '$108 + 60 = 168$'],
          ['Multiplicar también. Se dice que ℕ es cerrado para la suma y el producto.', { a: 6, b: 8, op: '·', res: '48' }, '$6 \\cdot 8 = 48$'],
          ['Pero si hay 9 marcas, no se pueden borrar 21.', { a: 9, b: 21, op: '−', res: '¿?', x: 0 }, '$9 - 21 = \\,?$'],
          ['Un solo caso así basta para tumbar la regla. Se llama contraejemplo.', { res: '−12' }, '$9 - 21 \\notin \\mathbb{N}$'],
        ], '**Cerrado**: el resultado nunca se sale. Basta un **contraejemplo** para negarlo.'),
        simHaz('nr-nm-salto', 'Alguien afirma: «si a 12 le resto un natural, siempre queda un natural». Mueve **el salto** hasta encontrar un contraejemplo.',
          { v: { b: 3 }, hasta: c => c.r < 1, sol: { b: 12 }, predice: { q: '¿Cuál es el primero que sirve?', ops: ['Restar 13', 'Restar 12', 'Restar 11'], bien: 1, porque: '12 − 12 = 0 ya no es natural. De ahí en adelante, todos son contraejemplos.' } }, 'Restar un número **igual o mayor** se sale de ℕ.')],
      ['Nacen los enteros', ['rr-tabla-posiciones', 'rr-borde-recta'],
        simMira('nr-nm-lago', 'Al lado del lago hay una **vara**. El 0 marca la altura de la orilla en un día normal.', { T: 0, de: 0 }, [
          ['Llueve y el agua sube 4. Ese número ya lo conoces.', { T: 4, nota: '4' }, '$0 + 4 = 4$'],
          ['Llega el verano y baja 7. Pasa por el cero y sigue bajando.', { de: 4, T: -3, ir: 1, nota: '4 − 7' }],
          ['Queda 3 por debajo de la marca. Se escribe con un signo menos.', { nota: '−3' }, '$4 - 7 = -3$'],
          ['Naturales, cero y negativos forman los enteros. Su conjunto es ℤ.', { ir: 0, nota: 'ℤ' }, '$\\mathbb{Z} = \\{\\ldots, -2, -1, 0, 1, 2, \\ldots\\}$'],
          ['Si en un mes entran 2 y salen 8, el cambio es lo que entra menos lo que sale.', { de: 0, T: -6, ir: 1, nota: '2 − 8' }, '$2 - 8 = -6$'],
        ], 'ℤ junta los naturales, el **0** y los **negativos**. Ahora toda resta tiene respuesta.'),
        xpLazo('ari-signos-2', simHaz('nr-nm-lago', 'El lago está en **3** y en la sequía baja **10**. Lleva **el agua** a su nuevo nivel.',
          { v: { T: 3 }, hasta: (c, v) => v.T === -7, sol: { T: -7 }, predice: { q: '¿En qué nivel queda?', ops: ['7', '−7', '−13'], bien: 1, porque: 'Con 3 llega al cero y le faltan 7 más hacia abajo: 3 − 10 = −7.' } }, 'Si se quita más de lo que hay, el resultado queda **bajo cero**.'))],
      ['Dónde cae cada resultado', ['rr-donde-cae', 'rr-cerradura'],
        simMira('nr-nm-cajas', 'Ahora hay dos cajas, una dentro de otra: ℕ dentro de ℤ. ¿Dónde **cae** cada cuenta?', {}, [
          ['Diez menos cuatro da 6: cae en la caja pequeña.', { s: 1 }, '$6 \\in \\mathbb{N}$'],
          ['Al revés da −6: es entero, pero no natural.', { z: 1, res: '−6', cu: '4 − 10' }, '$-6 \\in \\mathbb{Z}$'],
          ['Multiplicar enteros también da un entero. Sumar, restar y multiplicar no se salen de ℤ.', { res: '−20', cu: '(−4) · 5' }],
          ['¿Y repartir? Nueve pescados entre dos personas dan 4.5. Se sale de las dos cajas.', { z: 0, res: '4.5', cu: '9 ÷ 2' }, '$4.5 \\notin \\mathbb{Z}$'],
          ['Entonces ℤ no es cerrado para la división. Un contraejemplo bastó.', { cu: 'ℤ no es cerrado para ÷' }],
        ], 'En ℤ se suma, se resta y se multiplica **sin salir**. Dividir todavía se sale.'),
        xpLazo('ari-operar-4', simHaz('nr-nm-reparto', 'Se reparten **12** pescados. Cambia **entre cuántas personas** hasta que el resultado se salga de ℤ.',
          { v: { p: 1 }, hasta: c => !c.ok, sol: { p: 5 }, predice: { q: '¿Con cuántas personas se sale?', ops: ['4', '6', '5'], bien: 2, porque: '4 y 6 dividen a 12. El 5 no: deja residuo 2, y el resultado es 2.4.' } }, 'Dividir enteros da un entero **a veces**. Para ser cerrado tendría que pasar **siempre**.'))],
      ['Vecinos sin nada en medio', ['rr-entre-enteros'],
        simMira('nr-nm-postes', 'Los enteros están como **postes** en el lago: todos a la misma distancia.', { x: -6 }, [
          ['Cada entero tiene un siguiente, un paso a la derecha. Después del 2 está el 3.', { x: 2, a: 2, b: 3, nota: '2 → 3' }],
          ['Entre dos enteros seguidos no cabe ningún otro: solo hay agua.', { x: 3, nota: 'nada en medio' }],
          ['Con los negativos pasa igual. El siguiente de −1 es 0, y el anterior es −2.', { a: -2, b: 0, x: -1, nota: '−2 · −1 · 0' }],
          ['¿Cuántos enteros hay entre −2 y 2? Sin contar los extremos: −1, 0 y 1.', { a: -2, b: 2, x: 1, nota: 'son tres' }, '$-1,\\ 0,\\ 1$'],
        ], 'Entre dos enteros **seguidos** no hay otro. «Entre» no cuenta los extremos.'),
        simHaz('nr-nm-postes', 'Una garza sale del poste **−4** y va saltando hasta el **2**. Llévala y cuenta los postes que quedan **en medio**.',
          { v: { x: -4, a: -4, b: 2 }, hasta: (c, v) => v.x === 2, sol: { x: 2 }, predice: { q: '¿Cuántos hay entre −4 y 2?', ops: ['5', '6', '7'], bien: 0, porque: '−3, −2, −1, 0 y 1. Da 6 saltos, pero en medio solo hay 5 postes.' } }, 'Saltos y postes de en medio no son lo mismo: siempre hay un salto más.')],
    ],
    aparece: simMira('nr-nm-v11', 'Naturales y enteros están **por todas partes**, no solo en los huesos.', {}, [
      ['En experimentos, las abejas aprenden a parar en la tercera o la cuarta señal: cuentan.', {}],
      ['Un ascensor usa enteros. Los sótanos quedan bajo la calle.', { s: 1 }, '$-1,\\ -2$'],
      ['Los mapas ponen el cero en el mar: arriba, las montañas; abajo, el fondo.', { s: 2 }],
      ['Y en el fútbol, un equipo puede tener diferencia de gol negativa.', { s: 3 }, '$1 - 4 = -3$'],
    ], 'ℕ responde «¿cuántos?». ℤ, además, «¿a qué lado del **cero**?».'),
    error: xpLazo('ari-signos-1', simHaz('nr-nm-lago', 'Error común: creer que **−8** es mayor que **−3** porque 8 es mayor que 3. Lleva el agua al **mayor** de esos dos niveles.',
      { v: { T: -6 }, hasta: (c, v) => v.T === -3, sol: { T: -3 }, predice: { q: '¿Con cuál queda el agua más alta?', ops: ['Con −8', 'Es igual', 'Con −3'], bien: 2, porque: '−3 está más cerca de la marca. Entre negativos, el que parece grande es el menor.' } }, 'Más arriba, o más a la derecha, es **mayor**: $-8 < -3$.')),
    errorJuegos: [],
    problema: simHaz('nr-nm-foso', 'Un campamento está **6 m** sobre el nivel de un lago. Desde ahí, una arqueóloga baja **9 m** por un foso. Llévala hasta su altura final.',
      { hasta: (c, v) => v.h === -3, sol: { h: -3 }, predice: { q: '¿Qué altura anota y dónde está?', ops: ['3, en ℕ', '−3, en ℤ', '−15, en ℤ'], bien: 1, porque: '6 − 9 = −3: entero, pero no natural. Quedó tres metros bajo el lago.' } }, '$6 - 9 = -3$: sin ℤ, esa altura no se podría escribir.'),
    final: simMira('nr-nm-ishango', 'Volvamos al **hueso** de Ishango.', { ex: 0, n: 60, gr: 1 }, [
      ['Con marcas se llega tan lejos como quieras: cada natural tiene un siguiente.', { no: 1 }, '$1, 2, 3, \\ldots$'],
      ['Pero ninguna marca dice cero, ni «me faltan tres». Eso llegó miles de años después.', { deuda: 1 }, '$\\mathbb{N} \\subset \\mathbb{Z}$'],
      ['¿Y qué contaban? Una idea es que llevaban la cuenta de la Luna.', { deuda: 0, luna: 1 }],
      ['La sorpresa: once, trece, diecisiete y diecinueve son justo los primos entre 10 y 20.', { luna: 0, no: 0, pr: 1 }],
      ['¿Lo sabían, o es casualidad? Nadie ha podido contestarlo.', { q: 1 }],
    ], 'Contar pide ℕ. Restar sin miedo pide ℤ.'),
    cierre: 'ℕ sirve para contar; ℤ añade el 0 y los negativos para que restar siempre tenga respuesta. Dividir todavía se sale.',
  });


  // ================================================================================== alg-11b · la cuerda de Pitágoras
  // Una caja de madera con una cuerda; el puente deja sonar solo la fracción p (0 a 1). onda: cuánto vibra.
  const QX = p => 30 + p * 280;
  const cuerda = (p, partes, onda = 1) => { const x = QX(p), a = 15 * onda; return H.r(18, 104, 304, 42, 'barro2', 8) + H.r(18, 134, 304, 12, 'velo', 6) + H.e(96, 122, 16, 7, 'negro') + H.e(244, 122, 16, 7, 'negro') + H.r(24, 88, 8, 20, 'tronco', 2) + H.r(308, 88, 8, 20, 'tronco', 2)
    + (partes ? lista(partes + 1, i => H.l(QX(i / partes), 106, QX(i / partes), 116, 'lib fino')).join('') : '')
    + H.f(1, H.p(`M30 90 Q${R((30 + x) / 2)} ${R(90 - a)} ${R(x * 10) / 10} 90 Q${R((30 + x) / 2)} ${R(90 + a)} 30 90 Z`, 'velo2') + H.p(`M30 90 Q${R((30 + x) / 2)} ${R(90 - a)} ${R(x * 10) / 10} 90`, 'lio'), 'suena') + H.l(x, 90, 310, 90, 'lib fino') + H.f(1, H.p(`M${R(x * 10) / 10 - 9} 106 L${R(x * 10) / 10} 88 L${R(x * 10) / 10 + 9} 106 Z`, 'oro'), 'puente'); };
  M['nr-nm-pitagoras'] = {
    ...quieta, alto: 184, v: { p: 1, partes: 0, t: '', b: '', ellos: 1, q: 0, tono: 0 },
    dib: v => H.noche(184) + H.f(v.ellos, H.r(230, 18, 12, 62, 'piedra', 2) + H.r(224, 12, 24, 8, 'piedra', 2) + H.r(290, 18, 12, 62, 'piedra', 2) + H.r(284, 12, 24, 8, 'piedra', 2) + H.r(216, 4, 100, 9, 'papel', 2) + nom(H.persona(92, 86, 0.92, { tela: 1, pelo: 'barba', mano: [26, -14] }), 'pita') + nom(H.persona(160, 86, 0.84, { tela: 2, piel: 2, mano: [-24, -14] }), 'disc'), 'gente')
      + cuerda(v.p, v.partes) + H.f(1 - v.ellos, H.t(170, 34, v.t, 'B ho') + H.t(170, 60, v.b, 'hm'), 'rotulo') + H.f(v.q, H.t(170, 172, '¿por qué suenan bien?', 'b ho'), 'duda') + H.f(v.tono, H.t(170, 172, 'números pequeños', 'b hl'), 'idea'),
  };
  M['nr-nm-puente'] = {
    alto: 184, v: { p: 12, partes: 3 },
    mandos: { p: { et: 'Dónde va el puente', min: 2, max: 12, paso: 1, cara: 'h', en: v => [QX(v.p / 12), 128], de: x => (x - 30) / 280 * 12 } },
    calc: v => ({ f: v.p / 12 }),
    dib: (v, K, c) => H.noche(184) + cuerda(c.f, v.partes) + H.p(`M30 58 V50 H${R(QX(c.f) * 10) / 10} V58`, 'lio fino') + H.t((30 + QX(c.f)) / 2, 40, 'esto suena', 's ho'),
    lee: v => `$\\text{suenan } ${F(R(v.p), 12)}\\text{ de la cuerda}$`, dice: v => (v.p === 12 ? 'La cuerda entera. Arrastra el puente para acortarla.' : v.p % 4 ? `Suenan ${R(v.p)} de 12 partes.` : `${v.p === 4 ? 'Suena' : 'Suenan'} ${v.p / 4} de los 3 tercios.`),
  };
  M['nr-nm-puente90'] = {
    alto: 184, v: { p: 18 },
    mandos: { p: { et: 'Dónde va el puente', min: 2, max: 18, paso: 1, cara: 'h', en: v => [QX(v.p / 18), 128], de: x => (x - 30) / 280 * 18 } },
    calc: v => ({ cm: v.p * 5 }),
    dib: (v, K, c) => H.noche(184) + cuerda(v.p / 18, 9) + H.p(`M30 58 V50 H${R(QX(v.p / 18) * 10) / 10} V58`, 'lio fino') + H.t(lim((30 + QX(v.p / 18)) / 2, 50, 290), 40, `${R(c.cm)} cm`, 'b ho') + H.t(30, 168, '0', 's hm') + H.t(310, 168, '90 cm', 's hm'),
    lee: (v, c) => `$${F(c.cm, 90)}\\text{ de la cuerda}$`, dice: (v, c) => (c.cm === 60 ? 'Eso es dos tercios. Falta tomar dos tercios de esto.' : `Suenan ${c.cm} cm de los 90.`),
  };
  // Una cuerda de L metros sobre una regla; se corta en n trozos de p metros.
  const RX = t => 24 + t * 42;
  const corte = (v, K) => {
    const n = Math.max(0, R(v.n)), fin = v.L + 0.001, sale = Math.min(n * v.p, 7.45);
    return H.noche(170) + H.r(RX(0), 108, 296, 22, 'barro', 3) + lista(29, i => H.l(RX(i / 4), 108, RX(i / 4), i % 4 ? 114 : 120, 'lig fino')).join('') + lista(8, i => H.t(RX(i), 148, i, 's')).join('') + H.r(RX(0), 74, Math.max(1, v.L * 42), 16, 'gris', 6)
      + lista(n, i => { const a = i * v.p, b = Math.min((i + 1) * v.p, Math.max(v.L, 0)); return b - a > 0.02 ? H.f(1, H.r(RX(a), 72, (b - a) * 42, 20, i % 2 ? 'azul' : 'lima', 5), `tr${i}`) : ''; }).join('') + (sale > fin ? H.l(RX(v.L), 98, RX(sale), 98, 'lir') : '') + H.t(lim(RX(v.L / 2), 92, 248), 58, v.rot || `${cota(v.L)} m de cuerda`, 'b ho');
  };
  M['nr-nm-corte'] = {
    alto: 170, v: { L: 7, n: 4, p: 0.5, rot: '' },
    mandos: { p: { et: 'Tamaño del trozo', min: 0.5, max: 2.5, paso: 0.25, cara: 'h', en: v => [RX(v.p), 82], de: x => (x - 24) / 42 } },
    calc: v => ({ t: v.n * v.p }), dib: corte,
    lee: (v, c) => `$${v.n} \\cdot ${cota(v.p)} = ${cota(c.t)}\\text{ m}$`,
    dice: (v, c) => (Math.abs(c.t - v.L) < 0.01 ? `Justo: ${v.n} trozos de ${cota(v.p)} m gastan los ${v.L} m.` : c.t < v.L ? `Cuatro trozos así gastan ${cota(c.t)} m: sobra cuerda.` : `Cuatro trozos así piden ${cota(c.t)} m: no alcanza.`),
  };
  // Una tira de 0 a 1 y, debajo, la lupa entre a y b.
  M['nr-nm-lupa'] = {
    ...quieta, alto: 176, v: { a: 0.5, b: 0.75, la: '1/2', lb: '3/4', lm: '5/8', s: 0, w: 1 },
    dib(v) {
      const X = t => 30 + 280 * t, a = X(v.a), b = X(v.b);
      return H.noche(176) + H.r(30, 34, 280, 14, 'barro', 4) + H.r(a, 32, Math.max(1.5, b - a), 18, 'oro', 2) + H.t(30, 24, '0', 's hm') + H.t(310, 24, '1', 's hm') + H.p(`M${R(a * 10) / 10} 52 L44 104 H296 L${R(b * 10) / 10} 52 Z`, 'velo2') + H.r(44, 104, 252, 18, 'oro', 3)
        + H.t(44, 150, v.la, 'b ha') + H.t(296, 150, v.lb, 'b ha') + H.f(v.s, H.l(170, 96, 170, 130, 'lir') + H.t(170, 150, v.lm, 'b hr'), 'medio');
    },
  };
  // Una ventana de la recta donde se arrastra un punto por pasos de 1/D.
  const ventana = (D, lo, hi, li, ls, nombra) => { const X = q => 44 + (q - lo) * 252 / (hi - lo); return {
    alto: 164, v: { q: lo },
    mandos: { q: { et: 'Dónde está el punto', min: lo, max: hi, paso: 1, cara: 'h', en: v => [X(v.q), 72], de: x => lo + (x - 44) * (hi - lo) / 252 } },
    calc: v => ({ x: v.q / D }),
    dib: (v, K, c) => H.noche(164) + H.r(44, 92, 252, 18, 'barro', 3) + lista(hi - lo + 1, i => H.l(X(lo + i), 92, X(lo + i), i % 2 ? 99 : 104, 'lig fino')).join('') + H.r(44, 92, Math.max(1, X(v.q) - 44), 18, 'oro', 3) + H.l(X(v.q), 78, X(v.q), 116, 'lir') + H.t(44, 140, li, 'b ha') + H.t(296, 140, ls, 'b ha') + H.t(170, 32, nombra(R(v.q)), 'b ho'),
    lee: (v, c) => `$${F(R(v.q), D)} = ${(Math.floor(v.q * 1e4 / D + 1e-9) / 1e4).toFixed(4).replace(/0+$/, '')}${Number.isInteger(R(v.q) * 1e4 / D) ? '' : '\\ldots'}$`, dice: v => (v.q === lo ? 'Está en el extremo. Arrástralo hacia adentro.' : v.q === hi ? 'Llegó al otro extremo: ya no está en medio.' : `Está adentro, a ${R(v.q) - lo} ${R(v.q) - lo === 1 ? 'paso' : 'pasos'} del extremo izquierdo.`),
  }; };
  M['nr-nm-media'] = ventana(24, 12, 16, '1/2', '2/3', q => ({ 12: '12/24 = 1/2', 13: '13/24', 14: '14/24 = 7/12', 15: '15/24 = 5/8', 16: '16/24 = 2/3' }[q] || ''));
  M['nr-nm-siete'] = ventana(90, 63, 72, '0.7', '0.8', q => `${q}/90`);
  // El reloj de los restos: al dividir n entre d, cada paso baja un 0 y deja otro resto.
  const divide = (n, d, k) => { const res = [n], cif = []; let r = n; for (let i = 0; i < k && r; i++) { r *= 10; cif.push(Math.floor(r / d)); r %= d; res.push(r); } return { res, cif }; };
  const reloj = (v, K) => {
    const d = Math.max(2, R(v.d)), n = R(v.n), k = Math.max(0, Math.floor(v.k + 0.01)), { res, cif } = divide(n, d, k), P = (r, s = 52) => [94 + s * Math.sin(r * 2 * Math.PI / d), 88 - s * Math.cos(r * 2 * Math.PI / d)];
    const ult = res[res.length - 1], vuelve = res.slice(0, -1).includes(ult);
    return H.noche(176) + H.c(94, 88, 60, 'monte') + lista(d, i => { const [x, y] = P(i), [a, b] = P(i, 72); return H.c(x, y, 4, res.includes(i) ? 'oro' : 'gris') + H.t(a, b + 4, i, res.includes(i) ? 's ho' : 's hm'); }).join('')
      + res.slice(1).map((r, i) => { const [a, b] = P(res[i]), [x, y] = P(r); return r === res[i] ? '' : H.l(a, b, x, y, 'lio fino'); }).join('') + H.f(1, H.c(...P(ult), 7, ult === 0 ? 'lima' : vuelve ? 'rojo' : 'azul'), 'resto')
      + H.t(248, 40, `${n} ÷ ${d}`, 'b ho') + H.t(188, 88, '0.', 'b', 'middle') + lista(8, i => H.f(i < cif.length ? 1 : 0, H.t(204 + i * 16, 88, cif[i] ?? 0, 'b'), `cf${i}`)).join('') + H.t(248, 62, ult === 0 ? 'resto 0: termina' : vuelve ? `el ${ult} ya salió: se repite` : `resto ${ult}`, ult === 0 ? 's hl' : vuelve ? 's hr' : 's ha');
  };
  M['nr-nm-restos'] = {
    alto: 176, v: { n: 5, d: 13, k: 0 },
    mandos: { k: { et: 'Cifras que se sacan', min: 0, max: 7, paso: 1, cara: 'h', en: v => [196 + v.k * 16, 122], de: x => (x - 196) / 16 } },
    calc: v => { const { res } = divide(v.n, v.d, R(v.k)), u = res[res.length - 1]; return { r: u, vuelve: res.slice(0, -1).includes(u) ? 1 : 0 }; }, dib: reloj,
    lee: (v, c) => `$\\text{resto } ${c.r}$`, dice: (v, c) => (!v.k ? `Empieza con ${v.n}. Arrastra para sacar cifras.` : c.vuelve ? `Volvió el resto ${c.r}: desde aquí las cifras se repiten.` : `${v.k} ${v.k === 1 ? 'cifra' : 'cifras'}. Queda el resto ${c.r}, que no había salido.`),
  };
  // Los factores del denominador se llenan con los doses y cincos de cada 10. f: factores en una cadena.
  const COLP = { 2: 'azul', 5: 'lima' };
  const dieces = (v, K) => {
    const f = String(v.f), k = Math.floor(v.k + 0.01), us = { 2: 0, 5: 0 }, w = f.length * 46;
    return H.noche(180) + H.t(170, 24, v.t || `${f.split('').reduce((a, b) => a * b, 1)} = ${f.split('').join(' · ')}`, 'b ho') + f.split('').map((p, i) => { const x = 170 - w / 2 + i * 46 + 3, lleno = p in us && us[p]++ < k; return H.r(x, 36, 40, 34, lleno ? COLP[p] : p in us ? 'negro' : 'rojo', 7) + (lleno || !(p in us) ? tinta(x + 20, 60, p, 'b') : H.t(x + 20, 60, p, 'b hm')); }).join('')
      + H.l(40, 154, 280, 154, 'li fino') + lista(4, i => H.f(c01(v.k - i), H.r(62 + i * 60, 80, 36, 24, 'azul', 6) + tinta(80 + i * 60, 98, '2', 'b') + H.r(62 + i * 60, 106, 36, 24, 'lima', 6) + tinta(80 + i * 60, 124, '5', 'b'), `diez${i}`)).join('');
  };
  M['nr-nm-dieces'] = {
    alto: 180, v: { f: '2225', d: 40, k: 0, t: '' },
    mandos: { k: { et: 'Cuántos dieces', min: 0, max: 4, paso: 1, cara: 'h', en: v => [40 + v.k * 60, 156], de: x => (x - 40) / 60 } },
    calc: v => ({ e: Number.isInteger(10 ** R(v.k) / v.d) ? 1 : 0 }), dib: dieces,
    lee: v => (R(v.k) ? `$${10 ** R(v.k)} \\div ${v.d} = ${String(+(10 ** R(v.k) / v.d).toFixed(3))}$` : `$1 \\div ${v.d}$`), dice: (v, c) => (!v.k ? 'Arrastra a la derecha: cada paso trae un 10, que es un 2 y un 5.' : v.k > 3 ? 'Con 3 dieces ya bastaba: aquí sobra uno.' : c.e ? `Con ${v.k} dieces se llenó todo: ${v.k} cifras y termina.` : `${v.k} ${v.k === 1 ? 'diez' : 'dieces'}: todavía falta algún factor.`),
  };
  // Dos filas de cifras con el punto en el mismo sitio: 10^k·x y 10^j·x. Si las colas son iguales, al restar se van.
  const cifras = (v, n) => (v.pre + v.per.repeat(14)).slice(0, n);
  const igual = (v, k, j) => k !== j && cifras(v, 14).slice(k, k + 6) === cifras(v, 14).slice(j, j + 6);
  const colas = (v, K) => {
    const fila = (e, y, cls, id) => H.t(14, y, `${e > 0.5 ? 10 ** R(e) : ''}x =`, 's ha', 'start') + lista(13, i => { const m = i - 1, x = 190 + (m - e + 0.5) * 20; return (m < 0 && e > 0.5) || x > 324 || x < 70 ? '' : H.t(x, y, m < 0 ? '0' : cifras(v, 13)[m], x > 190 ? `b ${cls}` : 'b'); }).join('') + H.c(190, y - 1, 2.2, 'blanco');
    const k = R(v.k), j = R(v.j), ok = igual(v, k, j) && Math.abs(v.k - k) < 0.05, ent = e => +(`0${cifras(v, 14).slice(0, e)}`);
    return H.noche(178) + (ok ? H.r(194, 50, 132, 62, 'verde', 8) : '') + H.l(190, 40, 190, 120, 'li fino') + fila(v.k, 72, ok ? 'hl' : 'hm', 'a') + fila(v.j, 102, ok ? 'hl' : 'hm', 'b') + H.l(60, 120, 326, 120, 'lib fino') + H.t(14, 146, 'resta', 's ha', 'start') + (ok ? H.t(184, 148, ent(k) - ent(j), 'b ho', 'end') + H.t(200, 148, 'las colas se van', 's hl', 'start') : H.t(200, 148, k === j ? 'es la misma fila' : 'las colas no son iguales', 's hm', 'start'));
  };
  M['nr-nm-colas'] = {
    alto: 178, v: { pre: '', per: '48', k: 0, j: 0 },
    mandos: { k: { et: 'Cuánto se corre la fila', min: 0, max: 3, paso: 1, cara: 'h', en: v => [250 - v.k * 20, 26], de: x => (250 - x) / 20 } },
    calc: v => ({ ok: igual(v, R(v.k), R(v.j)) ? 1 : 0 }), dib: colas,
    lee: (v, c) => { const e = n => (n ? `${10 ** n}x` : 'x'), t = n => +`0${cifras(v, 14).slice(0, n)}`; return c.ok ? `$${e(R(v.k))} - ${e(R(v.j))} = ${t(R(v.k)) - t(R(v.j))}$` : `$${e(R(v.k))}$`; },
    dice: (v, c) => (c.ok ? 'Las colas quedaron iguales: al restar, desaparecen.' : v.k && v.k === v.j ? 'Es la misma fila: al restar queda 0. Córrela un puesto más.' : v.k ? 'Mira las cifras después del punto: arriba y abajo no coinciden.' : 'Arrastra la fila de arriba hacia la izquierda.'),
  };
  M['nr-nm-v11b'] = hisVueltas([
    () => H.r(0, 72, 214, 38, 'tronco', 0) + H.p('M206 40 Q236 26 262 44 Q290 20 322 44 Q344 92 322 140 Q290 160 262 138 Q236 154 206 142 Q188 92 206 40 Z', 'barro2') + H.c(244, 91, 22, 'negro') + H.r(296, 70, 10, 42, 'negro', 2) + lista(4, i => H.l(0, 78 + i * 8.5, 300, 78 + i * 8.5, 'lib fino')).join('') + [6, 34, 60, 85, 108, 130, 151].map(x => H.l(x, 72, x, 110, 'li')).join('') + H.l(151, 72, 151, 110, 'lio grueso') + H.t(151, 60, '1/2', 'b ho') + H.t(100, 160, 'la mitad de la cuerda', 's hm'),
    () => H.l(120, 178, 120, 12, 'liv grueso') + lista(6, i => { const a = i * 144 * Math.PI / 180, y = 158 - i * 26, dx = 46 * Math.cos(a); return H.p(`M120 ${y} Q${R(120 + dx * 0.5)} ${y - 16} ${R(120 + dx)} ${y - 8} Q${R(120 + dx * 0.5)} ${y + 4} 120 ${y} Z`, i % 2 ? 'verde' : 'hoja'); }).join('') + H.e(120, 13, 4, 7, 'hoja') + H.p('M120 92 Q152 74 158 98', 'liv') + H.c(153, 112, 13, 'rojo') + H.c(163, 112, 13, 'rojo') + H.c(150, 107, 3, 'luz') + H.c(252, 92, 48, 'monte') + H.p(`M252 92 L252 44 A48 48 0 0 1 ${R(252 + 48 * Math.sin(2.513))} ${R(92 - 48 * Math.cos(2.513))} Z`, 'lima') + H.t(252, 164, '2/5 de vuelta', 'hl'),
    () => lista(5, i => H.l(20, 54 + i * 16, 320, 54 + i * 16, 'lib fino')).join('') + H.t(40, 80, '4', 'B') + H.t(40, 112, '4', 'B') + H.e(110, 102, 10, 7, 'papel') + H.e(110, 102, 6, 3.5, 'hueco') + H.l(119, 102, 119, 50, 'lib') + H.e(190, 94, 10, 7, 'oro') + H.l(199, 94, 199, 42, 'lio') + H.e(252, 86, 10, 7, 'oro') + H.l(261, 86, 261, 34, 'lio') + H.l(306, 54, 306, 118, 'lib') + H.t(110, 154, '1/2', 'b') + H.t(190, 154, '1/4', 'b ho') + H.t(252, 154, '1/4', 'b ho'),
    () => H.c(110, 90, 18, 'oro') + H.p('M48 90 A62 34 0 0 1 172 90 A62 34 0 0 1 48 90', 'lia fino') + H.p('M32 90 A96 56 0 0 1 224 90 A96 56 0 0 1 32 90', 'lib fino') + H.planeta(166, 76, 11, 'azul') + H.c(219, 72, 6, 'barro') + H.t(284, 66, 'Neptuno: 3', 's ha') + H.t(284, 96, 'Plutón: 2', 's ho') + H.t(284, 126, 'vueltas', 's hm'),
  ]);

  xpNarra('alg-11b', {
    historia: simMira('nr-nm-pitagoras', 'Esta historia empieza con **una cuerda** que suena, en una ciudad griega, hace unos 2500 años.', {}, [
      ['Cuentan que Pitágoras y su escuela estudiaban la música con una sola cuerda.', {}],
      ['Ponían un puente debajo, y solo un pedazo de cuerda sonaba.', { p: 0.8 }],
      ['Con la mitad, la nota era la misma, pero más aguda.', { ellos: 0, p: 0.5, partes: 2, t: '1/2', b: 'octava' }],
      ['Con dos tercios o tres cuartos salían notas que combinan muy bien.', { p: 2 / 3, partes: 3, t: '2/3', b: 'quinta' }],
      ['¿Qué tienen esos números? ¿Y qué otros números caben en la cuerda?', { q: 1 }],
    ], 'Una parte de la cuerda es una **fracción**, y cada fracción suena distinto.'),
    recuerda: xpLazo('ari-fracciones-1', simHaz('nr-nm-puente', 'La cuerda está partida en **3** partes iguales. Mueve **el puente** para que suenen 2 de esas partes.',
      { hasta: (c, v) => v.p === 8, sol: { p: 8 }, predice: { q: '¿Qué fracción de la cuerda suena?', ops: ['3/2', '2/3', '1/3'], bien: 1, porque: 'Abajo, en cuántas partes se divide: 3. Arriba, cuántas suenan: 2.' } }, 'El de abajo **parte** la cuerda; el de arriba cuenta las partes.')),
    ideas: [
      ['Un entero entre otro', ['rr-reparte-panelas'],
        simMira('nr-nm-corte', 'Con los enteros, repartir a veces se salía. Con **cuerda** siempre se puede cortar.', { L: 2, n: 3, p: 2 / 3, rot: '2 m para 3' }, [
          ['Dos metros para tres personas. A cada una le tocan dos tercios de metro.', {}, `$2 \\div 3 = ${F(2, 3)}$`],
          ['Un entero dividido entre otro es racional. Su conjunto es ℚ, por «quotient», cociente en inglés.', { rot: 'racional: a / b' }, `$${F('a', 'b')},\\ \\ b \\ne 0$`],
          ['Los enteros también están ahí: cuatro es cuatro sobre uno.', { L: 4, n: 1, p: 4, rot: '4 = 4/1' }, `$4 = ${F(4, 1)},\\ \\ -4 = ${F(-4, 1)}$`],
          ['Y los decimales que terminan: 0.75 son 75 centésimos.', { L: 1, n: 1, p: 0.75, rot: '0.75 = 75/100' }, `$0.75 = ${F(75, 100)} = ${F(3, 4)}$`],
          ['Solo hay una prohibición: abajo no va el cero. Repartir entre nadie no tiene sentido.', { L: 5, n: 0, p: 1, rot: '5/0 no existe' }],
        ], '**Racional**: un entero sobre otro, con $b \\ne 0$. Los enteros caben: $\\mathbb{Z} \\subset \\mathbb{Q}$.'),
        simHaz('nr-nm-corte', 'Corta **7 m** de cuerda en **4** trozos iguales. Arrastra **el primer corte** hasta que no falte ni sobre.',
          { v: { L: 7, n: 4, p: 0.5 }, hasta: (c, v) => v.p === 1.75, sol: { p: 1.75 }, predice: { q: '¿Cuánto mide cada trozo?', ops: ['4/7 de metro', '3 metros', '7/4 de metro'], bien: 2, porque: 'Se reparten 7 entre 4: 7/4. Es 1 metro y 3/4 más, o sea 1.75 m.' } }, `Repartir $7$ entre $4$ da $${F(7, 4)}$: lo repartido va **arriba**.`)],
      ['Siempre cabe otra', ['rr-lupa-mitad', 'rr-entre-dos'],
        simMira('nr-nm-lupa', 'Entre dos enteros seguidos no había otro entero. ¿Y entre **dos fracciones** de la cuerda?', {}, [
          ['Entre un medio y tres cuartos queda un tramo. Acerquemos la lupa.', {}],
          ['En su mitad hay otra fracción: se suman las dos y se divide entre 2.', { s: 1 }, `$\\left(${F(1, 2)} + ${F(3, 4)}\\right) \\div 2 = ${F(5, 8)}$`],
          ['¿Y entre un medio y cinco octavos? Otra vez hay una mitad.', { b: 0.625, lb: '5/8', lm: '9/16' }, `$\\left(${F(1, 2)} + ${F(5, 8)}\\right) \\div 2 = ${F(9, 16)}$`],
          ['Y otra, y otra. Nunca se acaba.', { b: 0.5625, lb: '9/16', lm: '17/32' }],
          ['Por eso una fracción no tiene «la siguiente». Se dice que ℚ es denso.', { b: 0.53125, lb: '17/32', lm: '33/64' }],
        ], 'Entre dos racionales distintos **siempre** hay otro: por ejemplo, el del medio.'),
        xpLazo('ari-fracciones-2', simHaz('nr-nm-media', 'Entre **1/2** y **2/3** parece que no cabe nada. Lleva **el punto** a la mitad exacta.',
          { hasta: (c, v) => v.q === 14, sol: { q: 14 }, predice: { q: 'Con denominador 12 son 6/12 y 8/12. ¿Cuál está en medio?', ops: ['7/12', '3/5', 'Ninguna'], bien: 0, porque: '7/12 queda a la misma distancia de las dos. 3/5 está adentro, pero no en la mitad.' } }, 'Con un **denominador común** más grande aparecen las que faltaban.'))],
      ['El reloj de los restos', ['rr-cazar-racionales'],
        simMira('nr-nm-restos', 'Para pasar una fracción a decimal se divide. El secreto está en **los restos**.', { n: 3, d: 8, k: 0 }, [
          ['Tres octavos: 3 entre 8. Cada cifra deja un resto en el reloj.', { k: 1 }, `$${F(3, 8)}$`],
          ['3, 6, 4 y llega a 0. No queda nada: el decimal termina.', { k: 3 }, `$${F(3, 8)} = 0.375$`],
          ['Ahora 1 entre 13. Los restos solo pueden ir del 0 al 12.', { n: 1, d: 13, k: 2 }, `$${F(1, 13)} = 0.07\\ldots$`],
          ['Si nunca sale 0, alguno tiene que volver. Aquí vuelve el 1.', { k: 6 }, `$${F(1, 13)} = 0.076923\\ldots$`],
          ['Y desde ahí todo se repite. La rayita marca el bloque que se repite.', { k: 7 }, '$0.\\overline{076923}$'],
        ], 'Racional = decimal que **termina** o **se repite**. Si no hace ninguna, no lo es.'),
        xpLazo('ari-operar-4', simHaz('nr-nm-restos', 'Divide **5 entre 13**. Arrastra para sacar **cifras** hasta que vuelva un resto que ya salió.',
          { v: { n: 5, d: 13, k: 0 }, hasta: c => c.vuelve === 1, sol: { k: 6 }, predice: { q: '¿Cuántas cifras puede tener el bloque, a lo sumo?', ops: ['Infinitas', '12', '13'], bien: 1, porque: 'Hay 12 restos distintos de 0. Aquí el 5 volvió antes: bastaron 6 cifras.' } }, `$${F(5, 13)} = 0.\\overline{384615}$: cuando vuelve un resto, vuelven las cifras.`))],
      ['Doses y cincos', ['rr-acaba-repite'],
        simMira('nr-nm-dieces', 'Se puede saber si termina **sin dividir**. Basta mirar los primos de abajo.', { f: '225', d: 20 }, [
          ['Un decimal que termina es una fracción sobre 10, 100, 1000… Cada 10 trae un 2 y un 5.', { k: 1 }, '$10 = 2 \\cdot 5$'],
          ['Con dos dieces se llena el 20. Entonces un veinteavo termina.', { k: 2 }, `$${F(1, 20)} = ${F(5, 100)} = 0.05$`],
          ['El 6 tiene un 3. Ningún 10 trae un 3: un sexto nunca termina.', { f: '23', d: 6, k: 4 }, `$${F(1, 6)} = 0.1666\\ldots$`],
          ['Cuidado con 21 sobre 28. Abajo hay un 7 que asusta.', { f: '227', d: 28, k: 2 }, `$${F(21, 28)}$`],
          ['Pero arriba también: se simplifica y queda tres cuartos. Sí termina.', { f: '22', d: 4 }, `$${F(21, 28)} = ${F(3, 4)} = 0.75$`],
        ], 'Primero **simplifica**. Si abajo solo quedan 2 y 5, termina; si no, se repite.'),
        xpLazo('ari-divisibilidad-3', simHaz('nr-nm-dieces', 'El 40 es 2 · 2 · 2 · 5. Trae **dieces**, los menos posibles, hasta llenar todos sus factores.',
          { v: { f: '2225', d: 40 }, hasta: (c, v) => v.k === 3, sol: { k: 3 }, predice: { q: '¿Cuántas cifras decimales tiene 1/40?', ops: ['Dos', 'Tres', 'No termina'], bien: 1, porque: 'Hacen falta tres doses, y cada 10 trae uno solo. 1/40 = 25/1000 = 0.025.' } }, 'Manda el primo que **más veces** aparece.'))],
      ['De vuelta a la fracción', ['rr-generatriz-pura', 'rr-generatriz-mixta'],
        simMira('nr-nm-colas', '¿Y al revés? Un decimal que se repite tiene una **cola** infinita. Hay un truco para quitarla.', { per: '15', k: 0, j: 0 }, [
          ['Llama x al número. Por 100, las cifras se corren dos puestos.', { k: 2 }, '$100x = 15.1515\\ldots$'],
          ['Las colas quedaron iguales. Al restar, se van.', {}, '$100x - x = 15$'],
          ['Entonces 99 veces x es 15. Se despeja y se simplifica.', {}, `$x = ${F(15, 99)} = ${F(5, 33)}$`],
          ['Si se repite una sola cifra, basta correr un puesto.', { per: '7', k: 1 }, `$9x = 7,\\ \\ x = ${F(7, 9)}$`],
          ['¿Y si hay cifras antes del bloque? Se restan dos filas ya corridas.', { pre: '1', per: '6', k: 2, j: 1 }, `$90x = 15,\\ \\ x = ${F(1, 6)}$`],
        ], 'Corre la fila hasta que **las colas** sean iguales, resta y despeja.'),
        simHaz('nr-nm-colas', 'Abajo está x = 0.484848… Corre **la fila de arriba** lo justo para que las colas queden iguales.',
          { v: { per: '48', k: 0, j: 0 }, hasta: (c, v) => v.k === 2, sol: { k: 2 }, predice: { q: '¿Por cuánto se multiplica?', ops: ['Por 100', 'Por 10', 'Por 1000'], bien: 0, porque: 'El bloque 48 tiene dos cifras: dos puestos. Queda 99x = 48, x = 16/33.' } }, 'El bloque manda: **dos** cifras, por 100; **tres**, por 1000.'),
        xpLazo('ari-decimales-4', simHaz('nr-nm-colas', 'Ahora x = 0.8333… La fila de abajo ya es 10x. Corre **la de arriba** hasta que la cola se vaya.',
          { v: { pre: '8', per: '3', k: 0, j: 1 }, hasta: c => c.ok === 1, sol: { k: 2 }, predice: { q: '¿Cuánto da 100x − 10x?', ops: ['83', '80', '75'], bien: 2, porque: '83.33… − 8.33… = 75. Entonces 90x = 75 y x = 75/90 = 5/6.' } }, `Con cifras antes del bloque se resta $10x$: $0.8\\overline{3} = ${F(5, 6)}$.`))],
    ],
    aparece: simMira('nr-nm-v11b', 'Las fracciones no se quedaron en **la cuerda** de Pitágoras.', {}, [
      ['En una guitarra, el traste 12 queda justo en la mitad de la cuerda.', {}, `$${F(1, 2)}$`],
      ['En una rama de manzano, cada hoja nueva sale girada dos quintos de vuelta.', { s: 1 }, `$${F(2, 5)}$`],
      ['La música también se escribe con fracciones: un compás se llena con partes.', { s: 2 }, `$${F(1, 2)} + ${F(1, 4)} + ${F(1, 4)} = 1$`],
      ['Y en el cielo: por cada 3 vueltas de Neptuno al Sol, Plutón da 2. ¡Como la quinta!', { s: 3 }, `$${F(2, 3)}$`],
    ], 'Partir y tomar partes: eso es un **racional**, en la madera, en una planta o en el tiempo.'),
    error: simHaz('nr-nm-siete', 'Error común: creer que **0.777…** es 7/10. Pero 7/10 es solo 0.7. Lleva **el punto** a donde de verdad está 0.777…',
      { hasta: (c, v) => v.q === 70, sol: { q: 70 }, predice: { q: '¿Qué fracción vale 0.777…?', ops: ['7/10', '7/9', '77/100'], bien: 1, porque: '10x − x = 7, así que x = 7/9. Es lo mismo que 70/90.' } }, `$0.7 = ${F(7, 10)}$ termina; $0.\\overline{7} = ${F(7, 9)}$ es un poco **más**.`),
    errorJuegos: [],
    problema: xpLazo('ari-fracciones-4', simHaz('nr-nm-puente90', 'Una cuerda mide **90 cm**. Primero suenan 2/3. Luego, **2/3 de ese pedazo**. Lleva el puente al segundo lugar.',
      { hasta: (c, v) => v.p === 8, sol: { p: 8 }, predice: { q: '¿Cuántos centímetros suenan al final?', ops: ['30 cm', '40 cm', '60 cm'], bien: 1, porque: '2/3 de 90 es 60, y 2/3 de 60 es 40. En fracción: 2/3 · 2/3 = 4/9.' } }, `$${F(2, 3)} \\cdot ${F(2, 3)} = ${F(4, 9)} = 0.444\\ldots$ de la cuerda: también es racional.`)),
    final: simMira('nr-nm-pitagoras', 'Volvamos a **la cuerda**. ¿Qué tienen los números que suenan bien?', { ellos: 0, p: 0.5, partes: 2, t: '1/2', b: 'octava' }, [
      ['Un medio, dos tercios, tres cuartos: son cocientes de enteros muy pequeños.', { p: 0.75, partes: 4, t: '3/4', b: 'cuarta', tono: 1 }],
      ['Con enteros más grandes también hay nota, pero combina menos.', { p: 32 / 45, partes: 0, t: '32/45', b: 'suena tenso', tono: 0 }],
      ['Y entre dos notas siempre cabe otra, porque ℚ es denso.', { p: 0.7, t: '7/10', b: 'otra más' }],
      ['La escuela creía que todo se podía escribir con cocientes de enteros.', { ellos: 1 }],
      ['Hasta que alguien midió la diagonal de un cuadrado. Esa historia sigue ahora.', { p: 1 / Math.SQRT2 }],
    ], 'ℚ llena la cuerda de números. ¿La llena **toda**?'),
    cierre: 'Un racional es un entero sobre otro. Su decimal termina o se repite, y entre dos siempre cabe otro.',
  });


  // ================================================================================== alg-11c · la tablilla YBC 7289
  const RAIZ2 = Math.SQRT2;
  const cuna = (x, y) => H.p(`M${x} ${y} l7 -3 l0 6 Z M${x + 7} ${y} l9 0`, 'lig fino');   // una cuña en el barro
  M['nr-nm-tablilla'] = {
    ...quieta, alto: 188, v: { cerca: 0, sq: 0, lado: 0, dia: 0, rta: 0, t: '', err: 0 },
    dib(v) {
      return H.noche(188) + H.f(1 - v.cerca, H.p('M190 150 V122 H204 V98 H222 V74 H286 V98 H304 V122 H318 V150 Z', 'barro2') + H.p('M240 150 V74 H268 V150 Z', 'velo') + H.arbol(152, 152, 0.9) + H.suelo(150, 188, 'barro') + H.r(40, 128, 88, 10, 'tronco', 3) + H.r(48, 138, 8, 34, 'tronco') + H.r(112, 138, 8, 34, 'tronco') + nom(H.persona(26, 170, 1.15, { tela: 3, piel: 2, mano: [28, -16] }), 'aprendiz') + H.e(88, 122, 17, 8, 'barro') + H.l(66, 112, 78, 118, 'lib') + H.t(170, 28, 'Babilonia, hace unos 3 700 años', 'ho'), 'taller')
        + H.f(v.cerca, H.g(0, 0, 1, H.p('M170 8 Q262 8 264 94 Q262 178 172 180 Q78 178 76 96 Q78 10 170 8 Z', 'barro') + H.p('M84 128 Q104 172 172 176 Q240 172 256 128 Q246 180 172 180 Q96 180 84 128 Z', 'velo') + H.f(v.sq, H.p('M170 24 L242 94 L170 164 L98 94 Z M98 94 H242 M170 24 V74 M170 122 V164', 'lig'), 'cuadro') + H.f(v.lado, tinta(116, 62, '30', 'b'), 'treinta') + H.f(v.dia, tinta(170, 88, '1 · 24 · 51 · 10', 's'), 'raiz') + H.f(v.rta, tinta(170, 114, '42 · 25 · 35', 's'), 'diag') + lista(4, i => cuna(206 + (i % 2) * 14, 140 + (i / 2 | 0) * 10)).join(''), 0, 'barro'), 'pieza')
        + H.f(v.t ? 1 : 0, H.t(300, 100, v.t || '', 'b ho'), 'rot');
    },
  };
  M['nr-nm-sesenta'] = {
    alto: 160, v: { q: 0 },
    mandos: { q: { et: 'Cuántos sesentavos', min: 0, max: 60, paso: 4, cara: 'h', en: v => [170 + v.q * 2.4, 112], de: x => (x - 170) / 2.4 } },
    calc: v => ({ x: 1 + v.q / 60 }),
    dib: (v, K, c) => H.noche(160) + H.r(22, 60, 144, 34, 'barro', 4) + tinta(94, 83, '1', 'b') + H.r(170, 60, 144, 34, 'monte', 4) + H.r(170, 60, Math.max(1, v.q * 2.4), 34, 'oro', 4) + lista(16, i => H.l(170 + i * 9.6, 60, 170 + i * 9.6, i % 5 ? 67 : 76, 'lib fino')).join('') + H.t(94, 46, 'un entero', 's hm') + H.t(242, 46, 'otro, en 60 partes', 's hm') + H.t(60, 144, cota(1 + R(v.q) / 60), 'B ho'),
    lee: v => `$1 + ${F(R(v.q), 60)} ${R(v.q) * 5 % 3 ? '\\approx' : '='} ${cota(1 + v.q / 60)}$`, dice: v => (v.q === 24 ? 'Ahí está: 24 sesentavos.' : `Llevas ${R(v.q)} sesentavos. En la tablilla hay 24.`),
  };
  // Un cuadrado de 2 por 2 con otro inclinado adentro: p es dónde pisa la esquina en el lado de arriba.
  const IX = 104, IY = 24, IU = 66;
  const inclina = (v, K) => { const p = v.p, P = [[p, 0], [2, p], [2 - p, 2], [0, 2 - p]].map(([a, b]) => `${R((IX + a * IU) * 10) / 10} ${R((IY + b * IU) * 10) / 10}`);
    return H.noche(178) + H.r(IX, IY, 2 * IU, 2 * IU, 'barro2', 0) + H.f(1, H.p(`M${P.join(' L')} Z`, 'oro'), 'incl') + H.f(v.g, H.l(IX + IU, IY, IX + IU, IY + 2 * IU, 'lig pun') + H.l(IX, IY + IU, IX + 2 * IU, IY + IU, 'lig pun'), 'reja') + H.f(v.d, H.l(IX + 2 * IU, IY + IU, IX + IU, IY + 2 * IU, 'lir grueso'), 'lado') + tinta(IX + IU + (v.g > 0.5 ? 26 : 0), IY + IU + (v.g > 0.5 ? -9 : 6), v.t || cota(4 - 2 * p * (2 - p)), 'b') + H.t(84, IY + IU + 4, '2 m', 'hm', 'end') + H.t(IX + IU, 174, '2 m', 'hm') + H.f(v.d, H.t(300, 122, v.n || '', 'b hr'), 'nombre'); };
  M['nr-nm-inclina'] = {
    alto: 178, v: { p: 0, g: 0, d: 0, t: '', n: '' },
    mandos: { p: { et: 'Dónde pisa la esquina', min: 0, max: 2, paso: 0.25, cara: 'h', en: v => [IX + v.p * IU, IY], de: x => (x - IX) / IU } },
    calc: v => ({ A: 4 - 2 * v.p * (2 - v.p) }), dib: inclina,
    lee: (v, c) => `$\\text{área } = ${cota(c.A)}\\text{ m}^2$`, dice: (v, c) => (v.p === 1 ? 'La esquina está en la mitad: el inclinado mide 2 m², la mitad de 4.' : `El inclinado ocupa ${cota(c.A)} m² de los 4.`),
  };
  // Primero, fracciones que se acercan a 2 al multiplicarse por sí mismas; después, los doses de cada lado.
  M['nr-nm-prueba'] = {
    ...quieta, alto: 176, v: { x: 1.96, t: '7/5', m: 0, solo: 0, fin: 0 },
    dib(v) {
      const X = q => 170 + (q - 2) * 1900, dos = (x, y, cls) => H.r(x, y, 30, 28, cls, 6) + tinta(x + 15, y + 20, '2', 'b');
      return H.noche(176) + H.f(1 - v.m, H.l(30, 104, 310, 104, 'lib') + H.l(170, 92, 170, 116, 'lio') + H.t(170, 138, '2', 'B ho') + H.t(56, 138, 'se queda corta', 's hm') + H.t(276, 138, 'se pasa', 's hm') + H.f(1, H.c(X(v.x), 104, 8, 'rojo'), 'punto') + H.t(170, 40, v.t, 'B ha'), 'recta')
        + H.f(v.m * (1 - v.fin), H.t(41, 60, 'a · a', 'b ha') + H.t(41, 124, '2 · b · b', 'b ha') + [0, 1].map(i => H.r(84 + i * 82, 36, 74, 40, 'velo2', 9) + dos(90 + i * 82, 42, 'azul') + dos(122 + i * 82, 42, 'azul') + H.r(84 + i * 82, 100, 74, 40, 'velo2', 9) + dos(90 + i * 82, 106, 'lima') + dos(122 + i * 82, 106, 'lima')).join('') + H.f(v.solo, dos(258, 106, 'rojo') + H.t(273, 158, 'sobra uno', 's hr'), 'solo'), 'parejas')
        + H.f(v.fin, H.t(170, 66, '1.41421356…', 'B ho') + H.t(170, 104, 'ni termina ni se repite', 'hm') + H.t(170, 140, 'irracional', 'B hr'), 'nombre');
    },
  };
  // Un cuadrado que crece sobre una regla; N: el área que se busca. e: tamaño de un metro en el dibujo.
  M['nr-nm-acota'] = {
    alto: 184, v: { x: 1, N: 3 },
    mandos: { x: { et: 'Lado del cuadrado', min: 1, max: 3, paso: 0.1, cara: 'h', en: v => [34 + v.x * 46, 160 - v.x * 23], de: x => (x - 34) / 46 } },
    calc: v => ({ A: v.x * v.x }),
    dib(v, K) { const s = v.x * 46, z = Math.sqrt(v.N) * 46, pasa = R(v.x * 100) ** 2 / 1e4 > v.N + 1e-9; return H.noche(184) + H.r(34, 160 - s, s, s, pasa ? 'rojo' : 'lima', 0) + H.p(`M34 ${R(160 - z)} H${R(34 + z)} V160`, 'lio pun') + H.l(28, 160, 200, 160, 'lib fino') + lista(4, i => H.l(34 + i * 46, 156, 34 + i * 46, 164, 'lib fino') + H.t(34 + i * 46, 179, i, 's hm')).join('')
      + H.t(266, 40, `área ${v.N}`, 'b ho') + H.t(266, 58, 'la línea punteada', 's hm') + H.t(266, 98, `lado ${cota(v.x)}`, 'b') + H.t(266, 126, `área ${cota(R(v.x * 100) ** 2 / 1e4)}`, pasa ? 'b hr' : 'b hl') + H.t(266, 146, pasa ? 'se pasa' : 'no llega', pasa ? 's hr' : 's hl'); },
    lee: v => `$${(+v.x).toFixed(1)}^2 = ${cota(v.x * v.x)}$`, dice: (v, c) => (c.A > v.N + 1e-9 ? `Con ${(+v.x).toFixed(1)} el área ya es ${cota(c.A)}: se pasó de ${v.N}.` : `Con ${(+v.x).toFixed(1)} el área es ${cota(c.A)}: todavía cabe en ${v.N}.`),
  };
  // Un marco cuadrado y un listón que crece por su diagonal; q en porcentaje del lado.
  const liston = (v, K) => { const s = 116, d = v.q / 50 * s * Math.SQRT1_2; return H.noche(178) + H.r(60, 40, s, s, 'tronco', 3) + H.r(70, 50, s - 20, s - 20, 'luz', 0) + H.l(118, 50, 118, 146, 'li') + H.f(1, H.p(`M56 152 L64 160 L${R(64 + d)} ${R(160 - d)} L${R(56 + d)} ${R(152 - d)} Z`, 'barro'), 'liston') + H.t(118, 175, v.l, 'b') + H.t(262, 70, v.t, 'b ho') + H.t(262, 96, v.b, 'hm'); };
  M['nr-nm-liston'] = {
    alto: 178, v: { q: 40, l: '50 cm', t: '', b: '' },
    mandos: { q: { et: 'Largo del listón', min: 40, max: 80, paso: 1, cara: 'h', en: v => [60 + v.q * 1.6405, 156 - v.q * 1.6405], de: x => (x - 60) / 1.6405 } },
    calc: () => ({}), dib: (v, K) => liston({ ...v, t: v.t || `${R(v.q)} cm`, b: v.b || 'el listón' }, K),
    lee: v => `$${R(v.q)} \\div 50 = ${cota(v.q / 50)}$`, dice: v => (v.q < 70.5 ? 'Todavía no llega a la otra esquina.' : v.q > 71.5 ? 'Se salió del marco: es muy largo.' : 'Justo de esquina a esquina.'),
  };
  // La rueda que da una vuelta; q en octavos de vuelta. Debajo, el diámetro puesto una y otra vez.
  const rueda = (v, K) => { const X = 46 + v.q * 251.3 / 8, g = v.q * Math.PI / 4; return H.noche(178) + H.suelo(130, 178, 'tierra') + H.g(X, 90, 1, H.c(0, 0, 40, 'negro') + H.c(0, 0, 33, 'gris') + lista(8, i => H.l(0, 0, 33 * Math.cos(i * Math.PI / 4), 33 * Math.sin(i * Math.PI / 4), 'lib fino')).join('') + H.c(0, 0, 6, 'oro') + H.c(-40 * Math.sin(g), 40 * Math.cos(g), 5, 'rojo'), 0, 'rueda') + H.l(46, 132, X, 132, 'lir')
    + H.f(v.m, lista(3, i => H.r(46 + i * 80, 140, 78, 12, i % 2 ? 'azul' : 'lima', 3)).join('') + H.r(286, 140, 11, 12, 'oro', 2) + H.t(170, 171, '3 diámetros y un poquito', 's'), 'diam') + H.t(170, 28, v.t || '', 'b ho'); };
  M['nr-nm-rueda'] = {
    alto: 178, v: { q: 0, m: 1, D: 4, t: '' },
    mandos: { q: { et: 'Cuánto rueda', min: 0, max: 8, paso: 1, cara: 'h', en: v => [46 + v.q * 251.3 / 8, 90], de: x => (x - 46) * 8 / 251.3 } },
    calc: v => ({ s: Math.PI * v.D * v.q / 8 }), dib: rueda,
    lee: (v, c) => `$\\text{avanza } ${cota(c.s)}\\text{ m}$`, dice: (v, c) => (v.q === 8 ? `Una vuelta completa: ${cota(c.s)} m. El punto rojo volvió al suelo.` : `Va por ${R(v.q)} ${R(v.q) === 1 ? 'octavo' : 'octavos'} de vuelta: ${cota(c.s)} m.`),
  };
  // Las casas de los números: ℕ dentro de ℤ dentro de ℚ, y aparte 𝕀. z: 0 ℕ, 1 ℤ, 2 ℚ, 3 𝕀.
  const CX = z => 50 + z * 80, casas = (v, K) => H.noche(178) + H.r(8, 30, 230, 126, 'monte', 24) + H.r(14, 48, 152, 100, 'velo2', 20) + H.r(20, 66, 64, 76, 'velo2', 16) + H.r(252, 30, 80, 126, 'barro2', 24) + H.t(214, 54, 'ℚ', 'B ha') + H.t(142, 72, 'ℤ', 'B ha') + H.t(52, 88, 'ℕ', 'b hl') + H.t(292, 58, '𝕀', 'B') + H.t(170, 21, 'todos juntos: ℝ', 'hm') + H.f(1, ficha(CX(v.z), 112, v.n, 'papel', 56, 'num'), 'fic');
  const DONDE = ['ℕ', 'ℤ', 'ℚ', '𝕀'];
  M['nr-nm-casas'] = {
    alto: 178, v: { z: 3, n: '√81', t: '', cu: '\\sqrt{81}' },
    mandos: { z: { et: 'En qué casa', min: 0, max: 3, paso: 1, cara: 'h', en: v => [CX(v.z), 142], de: x => (x - 50) / 80 } },
    calc: () => ({}), dib: casas, lee: v => `$${v.cu}$`, dice: v => `Está en ${DONDE[R(v.z)]}. ${['Ahí van los números de contar.', 'Ahí van también el 0 y los negativos.', 'Ahí van los que son un entero sobre otro.', 'Ahí van los que no son ninguna fracción.'][R(v.z)]}`,
  };
  M['nr-nm-parque'] = {
    alto: 180, v: { q: 0 },
    mandos: { q: { et: 'Cuánto ha cruzado', min: 0, max: 10, paso: 1, cara: 'h', en: v => [100 + v.q * 13.6, 160 - v.q * 13.6], de: x => (x - 100) / 13.6 } },
    calc: v => ({ m: 90 * RAIZ2 * v.q / 10 }),
    dib: (v, K, c) => H.noche(180) + H.r(100, 24, 136, 136, 'hoja2', 6) + H.p('M100 160 H236 V24', 'lib pun') + [[128, 70], [150, 50], [206, 128], [176, 142]].map(([x, y]) => H.c(x, y, 10, 'verde') + H.c(x - 3, y - 3, 6, 'hoja')).join('') + H.c(128, 48, 8, 'verde') + H.l(100, 160, 100 + v.q * 13.6, 160 - v.q * 13.6, 'lio') + H.t(168, 176, '90 m', 'b') + H.t(272, 96, '90 m', 'b') + H.t(50, 60, 'cruzando', 's hm') + H.t(50, 84, `${R(c.m)} m`, 'b ho') + H.t(50, 116, 'por el borde', 's hm') + H.t(50, 140, '180 m', 'b'),
    lee: v => `$${R(v.q) * 10}\\%\\text{ de } 90\\sqrt{2}$`, dice: (v, c) => (v.q === 10 ? 'Llegó: 127 m, porque 90 · 1.414 es más o menos 127.' : `Lleva ${R(c.m)} m por la diagonal.`),
  };
  M['nr-nm-v11c'] = hisVueltas([
    () => H.l(170, 180, 170, 120, 'liv grueso') + lista(18, i => { const a = i * Math.PI / 9; return H.g(170, 88, 1, H.e(0, -64, 9, 20, i % 2 ? 'oro' : 'fuego'), i * 20, `pet${i}`); }).join('') + H.c(170, 88, 50, 'tronco') + lista(110, i => { const a = i * 2.39996, r = 4.5 * Math.sqrt(i); return H.c(R((170 + r * Math.cos(a)) * 10) / 10, R((88 + r * Math.sin(a)) * 10) / 10, 1.9, i % 3 ? 'barro' : 'oro'); }).join(''),
    () => H.r(60, 40, 91, 129, 'papel', 2) + tinta(105, 110, 'A4', 'b') + H.r(206, 22, 129 * 0.72, 91 * 0.72, 'papel', 2) + H.r(206, 22, 64.5 * 0.72, 91 * 0.72, 'velo2', 0) + H.l(206 + 46.4, 22, 206 + 46.4, 87.5, 'lig pun') + H.t(252, 108, 'doblada: A5', 's hm') + H.t(252, 140, 'largo ÷ ancho', 's') + H.t(252, 162, '1.414', 'b ho'),
    () => H.p('M118 180 Q128 90 112 0 H206 Q190 90 204 180 Z', 'tronco') + H.p('M130 180 Q138 90 126 0 M160 180 Q158 90 162 0 M184 180 Q178 90 188 0', 'lig fino') + H.p('M121 96 Q160 112 199 96 V112 Q160 128 121 112 Z', 'oro') + lista(8, i => H.l(128 + i * 9.6, 100 + 7 * Math.sin((i + 0.5) * Math.PI / 8), 128 + i * 9.6, 107 + 7 * Math.sin((i + 0.5) * Math.PI / 8), 'lig fino')).join('') + nom(H.persona(262, 164, 1.4, { tela: 3, mano: [-40, -46] }), 'mide') + H.t(56, 76, 'vuelta ÷ π', 'b ho') + H.t(56, 98, '= grosor', 'hm'),
    () => H.c(170, 90, 74, 'negro') + H.c(170, 90, 62, 'gris2') + H.c(170, 90, 46, 'vidrio') + H.c(170, 90, 24, 'cielo') + lista(6, i => { const a = i * Math.PI / 3; return H.l(170 + 24 * Math.cos(a), 90 + 24 * Math.sin(a), 170 + 46 * Math.cos(a + 0.9), 90 + 46 * Math.sin(a + 0.9), 'lig'); }).join('') + ['1.4', '2', '2.8', '4'].map((t, i) => H.t(42 + (i > 1 ? 254 : 0), i % 2 ? 122 : 74, t, 'b ho')).join(''),
  ]);

  xpNarra('alg-11c', {
    historia: simMira('nr-nm-tablilla', 'Esta es la historia de una **tarea** escolar escrita en barro, y de un número que no se deja atrapar.', {}, [
      ['En una escuela de Babilonia, alguien aplasta una bola de barro del tamaño de una mano.', {}],
      ['Dibuja un cuadrado con sus dos diagonales.', { cerca: 1, sq: 1 }],
      ['Junto al lado escribe treinta. Y sobre la diagonal, una fila rara: 1, 24, 51 y 10.', { lado: 1, dia: 1 }],
      ['Debajo pone la respuesta: cuánto mide la diagonal.', { rta: 1 }],
      ['¿Qué número es ese de arriba? ¿Y es exacto? Eso vamos a averiguar.', { t: '¿?' }],
    ], 'La tablilla existe: es una de las piezas de matemáticas más famosas del mundo.'),
    recuerda: xpLazo('ari-decimales-4', simHaz('nr-nm-sesenta', 'En Babilonia partían la unidad en **60**, como los minutos. Lee el comienzo: 1 y **24 sesentavos**.',
      { hasta: (c, v) => v.q === 24, sol: { q: 24 }, predice: { q: '¿Cuánto es 1 y 24 sesentavos?', ops: ['1.24', '1.4', '2.4'], bien: 1, porque: '24/60 se simplifica a 2/5, que es 0.4. Con el entero, 1.4.' } }, `$1 + ${F(24, 60)} = 1.4$. Con las otras cifras, la tablilla llega a 1.414213.`)),
    ideas: [
      ['El cuadrado inclinado', ['rr-baldosa-diagonal'],
        simMira('nr-nm-inclina', 'Empecemos con un piso de **2 m por 2 m**. Son 4 metros cuadrados.', { t: '4 m²' }, [
          ['Une los puntos medios de los lados. Sale otro cuadrado, inclinado.', { p: 1, t: '¿?' }],
          ['Parte el piso en 4 baldosas. El inclinado toma la mitad de cada una.', { g: 1 }],
          ['La mitad de 4 es 2. El inclinado mide 2 metros cuadrados.', { t: '2 m²' }, '$4 \\div 2 = 2$'],
          ['Su lado es la diagonal de una baldosa de un metro. ¿Cuánto mide?', { d: 1, n: '¿?' }],
          ['Es el número positivo que multiplicado por sí mismo da 2. Se llama raíz de dos.', { n: '√2' }, '$\\sqrt{2} \\cdot \\sqrt{2} = 2$'],
        ], 'La diagonal de un cuadrado de lado 1 mide $\\sqrt{2}$: el lado de un cuadrado de **área 2**.'),
        xpLazo('alg-11b', simHaz('nr-nm-inclina', 'Ahora tú. Arrastra **la esquina** hasta que el cuadrado inclinado ocupe justo la mitad del piso.',
          { hasta: c => Math.abs(c.A - 2) < 0.001, sol: { p: 1 }, predice: { q: 'Si su área es 2, ¿cuánto mide su lado?', ops: ['√2 m', '1 m', '2 m'], bien: 0, porque: '1 · 1 = 1 se queda corto y 2 · 2 = 4 se pasa. El lado es √2, algo entre 1 y 2.' } }, 'Para hallar el lado se hace la **raíz** del área.'))],
      ['Ninguna fracción sirve', ['rr-irracionales'],
        simMira('nr-nm-prueba', 'Busquemos una **fracción** que multiplicada por sí misma dé 2.', {}, [
          ['Siete quintos se queda corto por poquito.', {}, `$${F(7, 5)} \\cdot ${F(7, 5)} = 1.96$`],
          ['Diecisiete doceavos se pasa por casi nada.', { x: 2.0069, t: '17/12' }, `$${F(17, 12)} \\cdot ${F(17, 12)} = 2.0069\\ldots$`],
          ['Si una diera justo, a por a sería igual a 2 por b por b.', { m: 1 }, '$a \\cdot a = 2 \\cdot b \\cdot b$'],
          ['En a por a, los doses van en parejas. Al otro lado siempre sobra uno. ¡No puede ser!', { solo: 1 }],
          ['Entonces raíz de 2 no es ninguna fracción. Es irracional, igual que pi, el número de los círculos.', { fin: 1 }, '$\\sqrt{2} = 1.41421356\\ldots$'],
        ], '**Irracional**: ni termina ni se repite, como $\\sqrt{2}$ o $\\pi$. $\\sqrt{9} = 3$ y $22/7$ no lo son.'),
        xpLazo('alg-11b', xpHaz('conjunto', 'Mete en la bolsa **solo los irracionales**. Los demás se quedan afuera.', { nombre: '𝕀', items: ['√2', '√9', '0.333…', '√5', '3/7', '0.1010010001…'], meta: ['√2', '√5', '0.1010010001…'], pista: '√9 es 3, y 0.333… se repite: es 1/3. En 0.1010010001… los ceros van creciendo.' }, 'Que las cifras sigan un patrón no basta: tiene que **repetirse el mismo bloque**.'))],
      ['Acorralar una raíz', ['rr-acota-raiz'],
        simMira('nr-nm-acota', 'No tiene fracción, pero sí **lugar** en la recta. Busquemos el lado de un cuadrado de área 5.', { x: 2, N: 5 }, [
          ['Con lado 2, el área es 4. No llega.', {}, '$2^2 = 4 < 5$'],
          ['Con lado 3, el área es 9. Se pasa mucho. Está entre 2 y 3.', { x: 3 }, '$3^2 = 9 > 5$'],
          ['Vamos por décimas. Con 2.2 todavía no llega.', { x: 2.2 }, '$2.2^2 = 4.84$'],
          ['Con 2.3 ya se pasa. Quedó acorralado entre los dos.', { x: 2.3 }, '$2.2 < \\sqrt{5} < 2.3$'],
          ['Con centésimas se encierra más. Se puede seguir para siempre.', { x: 2.24 }, '$2.23 < \\sqrt{5} < 2.24$'],
        ], 'Una raíz se encierra probando **áreas**.'),
        xpLazo('ari-decimales-3', simHaz('nr-nm-acota', 'Busca el lado de un cuadrado de área **3**. Agranda **el cuadrado** hasta la última décima que **no se pasa**.',
          { v: { x: 1, N: 3 }, hasta: (c, v) => Math.abs(v.x - 1.7) < 0.001, sol: { x: 1.7 }, predice: { q: '¿Cuál es la última décima que cabe?', ops: ['1.5', '1.8', '1.7'], bien: 2, porque: '1.7 · 1.7 = 2.89 cabe. 1.8 · 1.8 = 3.24 se pasa. √3 está entre las dos.' } }, '$1.7 < \\sqrt{3} < 1.8$, y $\\sqrt{3}$ queda más cerca de $1.7$.'))],
      ['Diagonales y ruedas', ['rr-regla-carpintero', 'rr-rueda-pi'],
        simMira('nr-nm-liston', 'La tablilla escondía una **receta** que sirve para cualquier cuadrado.', { q: 70.71, l: 'lado 1', t: '√2', b: 'diagonal' }, [
          ['Con lado 1, la diagonal mide raíz de 2: más o menos 1.414.', {}, '$1 \\cdot \\sqrt{2} \\approx 1.414$'],
          ['Con lado 2, todo crece al doble. La diagonal también.', { l: 'lado 2', t: '2.83' }, '$2 \\cdot \\sqrt{2} \\approx 2.83$'],
          ['Con lado 30, la diagonal es 30 veces raíz de 2.', { l: 'lado 30', t: '42.43' }, '$30 \\cdot \\sqrt{2} \\approx 42.43$'],
          ['¡Eso dice el barro! 42, 25 y 35: cuarenta y dos y un poco menos de medio.', { b: '¡la tablilla!' }],
        ], 'Diagonal del cuadrado = lado $\\cdot \\sqrt{2}$, más o menos lado $\\cdot 1.414$.'),
        simHaz('nr-nm-liston', 'Una ventana cuadrada tiene **50 cm** de lado. Alarga **el listón** hasta que cruce justo de esquina a esquina.',
          { hasta: (c, v) => v.q === 71, sol: { q: 71 }, predice: { q: '¿Cuánto mide, más o menos?', ops: ['100 cm', '71 cm', '75 cm'], bien: 1, porque: '50 · 1.414 = 70.7. Seguir el borde serían 100: la diagonal es más corta.' } }, '$50 \\cdot \\sqrt{2} \\approx 70.7$ cm. Exacto solo se escribe $50\\sqrt{2}$.'),
        simMira('nr-nm-rueda', 'Raíz de 2 no está sola. Otro irracional vive en **las ruedas**.', { D: 1, m: 0, t: 'diámetro: 1 m' }, [
          ['Esta rueda mide 1 metro de lado a lado: ese es su diámetro.', {}],
          ['Rueda hasta que el punto rojo vuelve a tocar el suelo. Una vuelta.', { q: 8, t: 'una vuelta' }],
          ['Avanzó tres diámetros y un poquito. Ese número es pi.', { m: 1, t: 'π metros' }, '$\\pi = 3.14159\\ldots$'],
          ['Pi es irracional. Veintidós séptimos se le parece, pero no es pi.', {}, `$${F(22, 7)} = 3.1428\\ldots$`],
          ['Con otra rueda pasa igual: la vuelta mide pi por el diámetro.', { t: 'vuelta = π · d' }, '$\\text{vuelta} = \\pi \\cdot d$'],
        ], 'Una vuelta mide $\\pi$ **diámetros**.'),
        simHaz('nr-nm-rueda', 'La rueda de un tractor antiguo mide **2.5 m** de diámetro. Hazla rodar **una vuelta** completa.',
          { v: { q: 0, D: 2.5, m: 1 }, hasta: (c, v) => v.q === 8, sol: { q: 8 }, predice: { q: '¿Cuánto avanza, más o menos?', ops: ['7.85 m', '5 m', '2.5 m'], bien: 0, porque: 'Tres diámetros son 7.5 m, y falta el poquito: 2.5 · 3.14 = 7.85.' } }, '$2.5 \\cdot \\pi \\approx 7.85$ m por vuelta.')],
      ['La casa más pequeña', ['rr-clasifica', 'rr-casa-numero'],
        simMira('nr-nm-casas', 'Ya están todos. Racionales e irracionales juntos forman los **reales**, ℝ: llenan la recta.', { n: '−7', z: 1, cu: '' }, [
          ['Cada número tiene una casa más pequeña. La de −7 es ℤ.', {}, '$-7 \\in \\mathbb{Z}$'],
          ['0.25 es un cuarto: su casa es ℚ.', { n: '0.25', z: 2 }, `$0.25 = ${F(1, 4)}$`],
          ['Pi no es ninguna fracción, y su doble tampoco. Viven en 𝕀, con los irracionales.', { n: 'π', z: 3 }, '$\\pi \\in \\mathbb{I},\\ \\ 2\\pi \\in \\mathbb{I}$'],
          ['Pero primero se hace la cuenta. Seis medios parece de ℚ y es 3: vive en ℕ.', { n: '6/2', z: 0 }, `$${F(6, 2)} = 3$`],
          ['Y raíz de 3 por raíz de 3 da 3. ¡Dos irracionales dieron un natural!', { n: '√3·√3' }, '$\\sqrt{3} \\cdot \\sqrt{3} = 3$'],
        ], '$\\mathbb{R}$ une ℚ e 𝕀. **Simplifica** primero y busca la casa más pequeña.'),
        xpLazo('alg-11', simHaz('nr-nm-casas', 'La ficha dice **−18/6** y está en ℚ. ¿Es su casa más pequeña? Arrástrala a donde le toca.',
          { v: { z: 2, n: '−18/6', cu: `${F(-18, 6)}` }, hasta: (c, v) => v.z === 1, sol: { z: 1 }, predice: { q: '¿Cuál es su casa más pequeña?', ops: ['ℚ', 'ℕ', 'ℤ'], bien: 2, porque: '−18/6 = −3. Es entero, pero no es de contar: no baja hasta ℕ.' } }, 'También es racional y real, pero la **más pequeña** es ℤ.'))],
    ],
    aparece: simMira('nr-nm-v11c', 'Los irracionales no viven solo en la pizarra: míralos **afuera**.', {}, [
      ['El girasol gira cada semilla un ángulo ligado al número áureo, que es irracional. Así no deja huecos.', {}],
      ['El papel: en una hoja A4, el largo es raíz de 2 veces el ancho. Al doblarla, conserva la forma.', { s: 1 }, '$\\sqrt{2}$'],
      ['Para saber el grosor de un árbol, se mide la vuelta con una cinta y se divide entre pi.', { s: 2 }, '$\\pi$'],
      ['Las cámaras: 1.4, 2, 2.8, 4. Cada número es el anterior por raíz de 2.', { s: 3 }, '$1.4 \\cdot \\sqrt{2} \\approx 2$'],
    ], 'Diagonales, vueltas y crecimiento: ahí se esconden los **irracionales**.'),
    error: simHaz('nr-nm-casas', 'Error común: creer que todo lo que lleva **√** es irracional. Lleva **√81** a su casa más pequeña.',
      { v: { z: 3, n: '√81', cu: '\\sqrt{81}' }, hasta: (c, v) => v.z === 0, sol: { z: 0 }, predice: { q: '¿Dónde vive √81?', ops: ['En 𝕀', 'En ℕ', 'En ℚ, no en ℕ'], bien: 1, porque: '9 · 9 = 81, así que √81 = 9. Es un número de contar.' } }, 'Si la raíz es **exacta**, el número no es irracional. Calcula antes de clasificar.'),
    errorJuegos: [],
    problema: xpLazo('ari-operar-2', simHaz('nr-nm-parque', 'Un parque cuadrado mide **90 m** de lado. Por el borde son 180 m de una esquina a la opuesta. Cruza por **la diagonal**.',
      { hasta: (c, v) => v.q === 10, sol: { q: 10 }, predice: { q: '¿Cuántos metros se ahorra, más o menos?', ops: ['90 m', '53 m', '30 m'], bien: 1, porque: 'La diagonal mide 90 · 1.414 ≈ 127 m. Y 180 − 127 = 53.' } }, '$90\\sqrt{2} \\approx 127$ m: el atajo ahorra unos 53 metros.')),
    final: simMira('nr-nm-tablilla', 'Volvamos al **barro**. ¿Qué era el número de arriba?', { cerca: 1, sq: 1, lado: 1, dia: 1, rta: 1 }, [
      ['Leído en sesentavos da más o menos 1.414213. ¡Casi raíz de 2!', { t: '√2' }, '$\\sqrt{2} = 1.4142135\\ldots$'],
      ['Tan bueno, que en un campo de 100 metros fallaría menos de una décima de milímetro.', { t: 'casi' }],
      ['Pero exacto no es, ni podía ser: ninguna fracción lo es.', { t: '≈' }],
      ['Más de mil años después, en Grecia, se demostró que era imposible.', { t: 'ℝ' }],
      ['Hoy lo escribimos con un signo y listo: eso sí es exacto.', { t: '√2' }],
    ], 'Una fracción se **acerca** a $\\sqrt{2}$ todo lo que quieras. Nunca llega.'),
    cierre: 'Racionales e irracionales llenan la recta: juntos son los reales.',
  });


  // ================================================================================== alg-12b · Hamilton en el puente
  M['nr-nm-hamilton'] = {
    ...quieta, alto: 184, v: { x: 0, idea: 0, piedra: 0, q: 0, gira: 0, l1: '', l2: '' },
    dib(v) {
      return H.noche(184) + H.f(1 - v.piedra, H.p('M0 112 Q90 96 170 108 T340 100 V140 H0 Z', 'hoja2') + H.r(0, 150, 340, 34, 'agua', 0) + H.p('M16 164 H70 M110 172 H180 M236 164 H300', 'lia fino') + H.p('M168 150 V92 Q240 58 340 74 V150 H316 Q312 104 262 104 Q212 104 208 150 Z', 'piedra') + H.p('M168 92 Q240 58 340 74 V82 Q240 66 168 100 Z', 'gris') + H.p('M180 112 H200 M178 128 H202 M322 104 H340 M324 124 H340', 'lig fino')
        + H.r(0, 138, 200, 13, 'barro2', 0) + H.arbol(24, 140, 0.8) + nom(H.persona(56 + v.x * 96, 140, 0.95, { tela: 1, pelo: 'barba', mano: [22, -18] }), 'ham') + nom(H.persona(26 + v.x * 96, 140, 0.88, { tela: 3, pelo: 'largo', mano: [16, -6] }), 'helen') + H.f(v.idea, H.c(56 + v.x * 96, 62, 13, 'faro') + H.c(56 + v.x * 96, 62, 7, 'oro'), 'idea') + H.t(118, 26, 'Dublín, 1843', 'ho'), 'canal')
        + H.f(v.piedra * (1 - v.gira), H.r(14, 20, 312, 120, 'piedra', 0) + H.p('M14 58 H326 M14 100 H326 M90 20 V58 M216 20 V58 M150 58 V100 M276 58 V100 M80 100 V140 M210 100 V140', 'lig') + H.r(34, 56, 272, 46, 'piedra2', 5) + H.t(170, 86, 'i² = j² = k² = ijk = −1', 'b ho') + H.g(292, 122, 1, H.p('M-6 26 L-2 2 L8 2 L12 26 Z', 'tronco') + H.p('M-2 2 L2 -24 Q10 -14 8 2 Z', 'papel'), -30, 'navaja'), 'muro')
        + H.f(v.gira, H.t(92, 44, 'i · j = k', 'B ho') + H.t(248, 44, 'j · i = −k', 'B hr') + H.r(66, 66, 52, 92, 'gris2', 8) + H.r(71, 74, 42, 74, 'vidrio', 3) + H.r(202, 86, 92, 52, 'gris2', 8) + H.r(210, 91, 74, 42, 'vidrio', 3) + H.p('M136 90 Q170 66 188 92', 'lio') + H.p('M180 90 L190 98 L194 86 Z', 'oro') + H.p('M78 134 L92 108 L106 134 Z M218 124 L236 102 L256 124 Z', 'azul'), 'gira')
        + H.f(v.q, H.t(170, 172, v.l1, 'b ho'), 'duda');
    },
  };
  // Un cultivo de 3 filas por 7 que se gira con la esquina; q: grados.
  const giro = q => [170 + 78 * Math.cos((q - 23) * Math.PI / 180), 92 + 78 * Math.sin((q - 23) * Math.PI / 180)];
  M['nr-nm-gira'] = {
    alto: 184, v: { q: 0 },
    mandos: { q: { et: 'Cuánto se gira', min: 0, max: 90, paso: 15, cara: 'xy', en: v => giro(v.q), de: (x, y) => Math.atan2(y - 92, x - 170) * 180 / Math.PI + 23 } },
    calc: () => ({}),
    dib: v => H.noche(184) + H.g(170, 92, 1, H.r(-70, -30, 140, 60, 'barro2', 6) + lista(21, i => { const x = -60 + (i % 7) * 20, y = -20 + (i / 7 | 0) * 20; return H.c(x, y, 7, 'verde') + H.c(x, y, 3, 'lima'); }).join(''), v.q, 'cultivo') + H.t(46, 40, v.q < 45 ? '3 filas' : '7 filas', 'b ho') + H.t(46, 62, v.q < 45 ? 'de 7' : 'de 3', 'b ho') + H.t(46, 150, v.q ? '21 matas' : '¿cuántas?', 'hm'),
    lee: v => (!v.q ? '$3 \\cdot 7$' : v.q < 90 ? '$3 \\cdot 7 = 21$' : '$7 \\cdot 3 = 21$'), dice: v => (v.q === 90 ? 'Ahora son 7 filas de 3. Nadie sembró ni arrancó nada.' : v.q ? `Va girado ${R(v.q)} grados. Las matas son las mismas.` : 'Son 3 filas de 7 matas. Arrastra la esquina.'),
  };
  // Dos caminos sobre la misma recta: arriba a y luego b; abajo, al revés.
  const OX = q => 130 + q * 13;
  const caminos = (v, K) => { const r = v.op === '+' ? 1 : -1, fin1 = v.op === '÷' ? v.a / v.b : v.a + r * v.b, fin2 = v.op === '÷' ? v.b / v.a : v.b + r * v.a, tramo = (d, h, y, cls, id) => H.f(1, H.r(OX(Math.min(d, h)), y, Math.max(1, Math.abs(h - d) * 13), 13, cls, 4), id);
    return H.noche(172) + eje(OX(-8), OX(14), -8, 14, 88, 2, 24) + tramo(0, v.a, 36, 'azul', 'a1') + tramo(v.a, fin1, r > 0 ? 36 : 54, 'lima', 'b1') + tramo(0, v.b, 138, 'lima', 'b2') + tramo(v.b, v.fin === undefined ? fin2 : v.fin, r > 0 ? 138 : 122, 'azul', 'a2') + H.f(1, H.c(OX(fin1), 88, 7, 'oro'), 'm1') + H.f(1, H.c(OX(v.fin === undefined ? fin2 : v.fin), 88, 7, r > 0 ? 'oro' : 'rojo'), 'm2')
      + H.t(8, 24, `${R(v.a)} ${v.op} ${R(v.b)}`, 'b ho', 'start') + H.t(8, 164, `${R(v.b)} ${v.op} ${R(v.a)}`, `b ${r > 0 ? 'ho' : 'hr'}`, 'start'); };
  M['nr-nm-caminos'] = { ...quieta, alto: 172, v: { a: 5, b: 8, op: '+' }, dib: caminos };
  M['nr-nm-alreves'] = {
    alto: 172, v: { a: 9, b: 3, op: '−', fin: 3 },
    mandos: { fin: { et: 'Dónde termina', min: -8, max: 3, paso: 1, cara: 'h', en: v => [OX(v.fin), 128], de: x => (x - 130) / 13 } },
    calc: v => ({ q: 3 - v.fin }), dib: caminos,
    lee: (v, c) => `$3 - ${c.q} = ${v.fin}$`, dice: (v, c) => (c.q === 9 ? 'Restaste 9: terminó en −6, al otro lado del cero.' : c.q > 9 ? `Restaste ${c.q}: te pasaste, eran 9.` : `Has restado ${c.q} de los 9.`),
  };
  // Una fila de números en piedras; el arco (paréntesis) abraza dos vecinas. ps: puesto de cada piedra.
  const piedras = (v, K) => {
    const N = String(v.n).split(' '), w = 72, x0 = 170 - (N.length - 1) * w / 2, ps = v.ps ? String(v.ps).split(' ').map(Number) : N.map((_, i) => i), X = i => x0 + i * w, g = X(v.g);
    return H.noche(168) + H.r(0, 116, 340, 52, 'agua2', 0) + H.r(20, 108, 300, 12, 'tronco', 3) + H.f(v.ar, H.r(g - 26, 54, w + 52, 58, 'velo2', 14) + H.p(`M${R(g - 23)} 48 Q${R(g - 34)} 82 ${R(g - 23)} 115 M${R(g + w + 23)} 48 Q${R(g + w + 34)} 82 ${R(g + w + 23)} 115`, 'lio'), 'arco')
      + N.map((t, i) => H.g(X(ps[i]), 84, 1, H.r(-23, -19, 46, 40, 'piedra', 9) + H.r(-23, 11, 46, 10, 'velo', 5) + H.t(0, 7, t, 'b'), 0, `piedra${i}`)).join('') + lista(N.length - 1, i => H.t(X(i) + w / 2, 90, v.op, 'b hm')).join('') + H.t(170, 32, v.t || '', 'b ho');
  };
  M['nr-nm-piedras'] = { ...quieta, alto: 168, v: { n: '19 36 81', ps: '', g: 0, ar: 0, op: '+', t: '' }, dib: piedras };
  const PAR = [['7 · 50 = 350', '350 \\cdot 2 \\cdot 9'], ['50 · 2 = 100', '7 \\cdot 100 \\cdot 9'], ['2 · 9 = 18', '7 \\cdot 50 \\cdot 18']];
  M['nr-nm-abraza'] = {
    alto: 168, v: { g: 0, n: '7 50 2 9', op: '·', ar: 1, t: '' },
    mandos: { g: { et: 'Qué pareja abraza', min: 0, max: 2, paso: 1, cara: 'h', en: v => [98 + v.g * 72, 140], de: x => (x - 98) / 72 } },
    calc: () => ({}), dib: (v, K) => piedras({ ...v, t: PAR[R(v.g)][0] }, K), lee: v => `$${PAR[R(v.g)][1]}$`,
    dice: v => ['Queda 350 · 2 · 9: todavía hay trabajo.', 'Queda 7 · 100 · 9: eso sale de cabeza.', 'Queda 7 · 50 · 18: todavía hay trabajo.'][R(v.g)],
  };
  // Un rectángulo de a filas por b columnas, cortado en c. nada: columnas de la derecha que se quitan.
  const muro = (v, K, alto = 168) => {
    const u = 284 / v.b, a = R(v.a), h = a * 13, y = 48, X = q => 28 + q * u, c = v.c, q = v.quita || 0, corte = c > 0.3 && c < v.b - 0.3;
    return H.noche(alto) + H.f(1, H.r(28, y, Math.max(0, c * u), h, 'barro', 0), 'iz') + H.f(1, H.r(X(c), y, Math.max(0, (v.b - c) * u), h, q > 0.5 ? 'gris2' : 'lima', 0), 'de') + lista(a + 1, i => H.l(28, y + i * 13, 312, y + i * 13, 'lig fino')).join('') + (v.b <= 52 ? lista(R(v.b) + 1, i => H.l(X(i), y, X(i), y + h, 'lig fino')).join('') : '')
      + H.t(18, y + h / 2 + 5, a, 'b ho') + (corte ? H.l(X(c), y - 12, X(c), y + h + 12, 'lir') + H.t(lim(28 + c * u / 2, 44, 290), 34, R(c), 'b') + (q ? '' : H.t(lim(X(c) + (v.b - c) * u / 2, 60, 316), 34, R(v.b - c), 'b hl')) : H.t(170, 34, R(v.b), 'b')) + H.t(170, Math.min(alto - 6, y + h + 40), v.t || '', 'b ho');
  };
  M['nr-nm-muro'] = { ...quieta, alto: 184, v: { a: 5, b: 38, c: 0, quita: 0, t: '5 · 38' }, dib: (v, K) => muro(v, K, 184) };
  const corta = (a, b) => ({
    alto: 168, v: { a, b, c: 1 },
    mandos: { c: { et: 'Dónde se corta', min: 1, max: b - 1, paso: 1, cara: 'h', en: v => [28 + v.c * 284 / b, 48 + a * 13 + 12], de: x => (x - 28) * b / 284 } },
    calc: () => ({}), dib: (v, K) => muro({ ...v, t: '' }, K), lee: v => `$${a} \\cdot ${R(v.c)} + ${a} \\cdot ${b - R(v.c)} = ${a * R(v.c)} + ${a * (b - R(v.c))}$`,
    dice: v => { const p = R(v.c), q = b - p, D = b - b % 10, [f, o] = p % 10 ? [q, p] : [p, q]; return p === D || q === D ? `${a} · ${p} sale de cabeza, y ${a} · ${q} también.` : f % 10 ? `${a} · ${p} y ${a} · ${q}: se puede, pero no es la más fácil.` : `${a} · ${f} es fácil, pero ${a} · ${o} todavía cuesta. Busca una decena más grande.`; },
  });
  M['nr-nm-corta36'] = corta(4, 36); M['nr-nm-corta52'] = corta(6, 52);
  M['nr-nm-casi'] = {
    alto: 184, v: { c: 50 },
    mandos: { c: { et: 'Cuántas columnas quedan', min: 42, max: 50, paso: 1, cara: 'h', en: v => [28 + v.c * 5.68, 163], de: x => (x - 28) / 5.68 } },
    calc: v => ({ q: (50 - v.c) * 8 }), dib: (v, K) => muro({ a: 8, b: 50, c: v.c, quita: 1 }, K, 184),
    lee: (v, c) => `$8 \\cdot 50 - ${c.q} = ${400 - c.q}$`, dice: (v, c) => (v.c === 50 ? 'Son 50 columnas de 8. Arrastra para quitar.' : `Quitaste ${50 - v.c} ${v.c === 49 ? 'columna' : 'columnas'} de 8: son ${c.q} cuadros menos.`),
  };
  // Una foto del puente que cambia de tamaño; z: tamaño actual (1 = original).
  const foto = (v, K) => { const s = Math.max(0.02, v.z) * 0.27; return H.noche(180) + H.r(170 - 36 * 0.54, 88 - 26 * 0.54, 72 * 0.54, 52 * 0.54, 'velo2', 1) + H.f(v.z > 0.01 ? 1 : 0, H.g(170, 88, s, H.r(-72, -52, 144, 104, 'papel', 4) + H.r(-66, -46, 132, 92, 'monte', 2) + H.c(40, -26, 10, 'luna') + H.r(-66, 22, 132, 24, 'agua', 0) + H.p('M-66 22 V-4 Q0 -34 66 -4 V22 H40 Q34 -8 0 -8 Q-34 -8 -40 22 Z', 'piedra'), 0, 'foto'), 'marco') + H.t(170, 174, v.t || '', 'b ho'); };
  M['nr-nm-foto'] = { ...quieta, alto: 180, v: { z: 1, t: '× 1' }, dib: foto };
  M['nr-nm-devuelve'] = {
    alto: 180, v: { k: 1 },
    mandos: { k: { et: 'Por cuánto se multiplica', min: 0.1, max: 1, paso: 0.1, cara: 'xy', en: v => [170 + v.k * 97.2, 88 - v.k * 70.2], de: (x, y) => ((x - 170) * 97.2 + (88 - y) * 70.2) / (97.2 ** 2 + 70.2 ** 2) } },
    calc: v => ({ z: 5 * v.k }), dib: (v, K) => foto({ z: 5 * v.k, t: '' }, K), lee: (v, c) => `$5 \\cdot ${cota(v.k)} = ${cota(c.z)}$`,
    dice: (v, c) => (Math.abs(c.z - 1) < 0.01 ? 'Volvió a su tamaño: 5 por 0.2 da 1.' : c.z > 1 ? `Todavía es ${cota(c.z)} veces la original.` : `Quedó más pequeña que la original: ${cota(c.z)} veces.`),
  };
  // 4 filas de 6 naranjas y 3 bananos: f filas de bananos llenas.
  M['nr-nm-reparto4'] = {
    alto: 176, v: { f: 1 },
    mandos: { f: { et: 'Cajas con sus 3 manzanas', min: 1, max: 4, paso: 1, cara: 'v', en: v => [312, 12 + v.f * 36], de: (x, y) => (y - 12) / 36 } },
    calc: v => ({ s: 24 + 3 * v.f }),
    dib: v => H.noche(176) + lista(4, i => H.r(28, 14 + i * 38, 262, 32, 'barro2', 6) + lista(6, k => H.c(46 + k * 26, 30 + i * 38, 10, 'fuego') + H.c(43 + k * 26, 27 + i * 38, 2.4, 'luz')).join('') + H.l(196, 18 + i * 38, 196, 42 + i * 38, 'lig fino') + lista(3, k => H.f(c01(v.f - i), H.c(214 + k * 28, 31 + i * 38, 10, 'rojo') + H.p(`M${214 + k * 28} ${22 + i * 38} q2 -6 7 -5`, 'liv fino'), `mz${i}${k}`)).join('')).join(''),
    lee: v => `$4 \\cdot 6 + ${R(v.f)} \\cdot 3 = ${24 + 3 * R(v.f)}$`, dice: (v, c) => (v.f === 4 ? 'Las 4 cajas tienen naranjas y manzanas: 36 frutas.' : `Van ${c.s} frutas. A ${4 - v.f} ${v.f === 3 ? 'caja le' : 'cajas les'} faltan sus manzanas.`),
  };
  M['nr-nm-v12b'] = hisVueltas([
    () => H.p('M0 150 Q90 134 170 146 T340 142 V180 H0 Z', 'hoja2') + lista(4, i => { const x = 52 + i * 78; return H.l(x, 152, x, 92, 'liv') + [[-15, -6], [15, -6], [0, -26]].map(([a, b]) => H.c(x + a, 84 + b, 15, 'verde') + H.c(x + a, 84 + b, 7, 'lima')).join(''); }).join('') + H.t(170, 26, '4 tréboles de 3 = 12 hojas', 'hl'),
    () => H.r(30, 60, 280, 22, 'tronco', 0) + H.r(30, 82, 280, 80, 'piedra2', 0) + H.p('M56 60 V26 H84 V60 Z', 'azul') + H.r(62, 16, 16, 10, 'papel', 2) + H.r(118, 36, 46, 24, 'oro', 4) + H.c(214, 46, 14, 'rojo') + H.p('M214 34 q3 -8 10 -7', 'liv') + H.r(256, 28, 34, 32, 'papel', 3) + tinta(70, 50, '12', 's') + tinta(141, 54, '7', 's') + H.t(214, 51, '3', 's') + tinta(273, 50, '8', 's') + H.r(102, 104, 136, 40, 'negro', 5) + H.t(170, 131, '30', 'B hl'),
    () => H.suelo(160, 180) + H.r(84, 14, 172, 148, 'piedra2', 3) + lista(5, i => lista(6, k => H.r(94 + k * 26 + (k > 3 ? 4 : 0), 22 + i * 27, 18, 18, k > 3 ? 'lima' : 'oro', 2)).join('')).join('') + H.t(42, 80, '5 pisos', 'b') + H.t(298, 70, '4 + 2', 'b ho') + H.t(298, 92, 'ventanas', 's hm'),
    () => H.g(92, 96, 1, H.p('M-34 -56 H-6 V6 Q26 16 34 26 Q38 40 24 40 H-34 Z', 'oro') + H.p('M-34 -46 H-6 M-34 -36 H-6', 'lig fino'), 0, 'calcetin') + H.g(238, 100, 1, H.p('M-42 -26 Q-22 -34 -8 -24 L20 -2 Q50 4 52 24 V34 H-44 Z', 'azul') + H.r(-46, 32, 100, 9, 'papel', 3) + H.p('M-4 -16 L8 -20 M6 -8 L18 -12', 'lib fino'), 0, 'zapato') + H.l(142, 96, 176, 96, 'lio') + H.p('M172 88 L184 96 L172 104 Z', 'oro') + H.t(170, 168, 'al revés no es lo mismo', 'hr'),
  ]);

  xpNarra('alg-12b', {
    historia: simMira('nr-nm-hamilton', 'Esta es la historia de alguien que buscó una cuenta durante **años** y la encontró en un puente.', {}, [
      ['William Rowan Hamilton quería inventar números nuevos, para describir el espacio.', {}],
      ['Cada mañana sus hijos le preguntaban: «¿ya puedes multiplicarlos?». Y no podía.', { x: 0.4 }],
      ['El 16 de octubre caminaba con su esposa junto al canal. De pronto, lo vio.', { x: 1, idea: 1 }],
      ['Sacó una navaja y grabó la fórmula en la piedra del puente.', { piedra: 1, idea: 0 }],
      ['Funcionaba, pero tuvo que romper una regla que usas todos los días. ¿Cuál?', { q: 1, l1: '¿qué regla rompió?' }],
    ], 'Para saber qué regla rompió, primero hay que **conocerlas**.'),
    recuerda: xpLazo('ari-operar-3', simHaz('nr-nm-gira', 'Un cultivo tiene **3 filas de 7** matas. Gíralo por **la esquina** hasta verlo acostado del otro lado.',
      { hasta: (c, v) => v.q === 90, sol: { q: 90 }, predice: { q: 'Al girarlo son 7 filas de 3. ¿Cuántas matas hay?', ops: ['10', 'Depende', '21'], bien: 2, porque: 'Son las mismas matas: 3 · 7 = 7 · 3 = 21.' } }, 'Un producto se puede mirar por filas o por columnas: da lo mismo.')),
    ideas: [
      ['Cambiar el orden', [],
        simMira('nr-nm-caminos', 'Caminemos por la orilla. ¿Importa el **orden** de los pasos?', {}, [
          ['Cinco pasos y luego ocho, u ocho y luego cinco: se llega al mismo punto.', {}, '$5 + 8 = 8 + 5$'],
          ['Eso es la propiedad conmutativa: cambiar el orden no cambia el resultado. Vale para sumar y multiplicar.', { a: 4, b: 7 }, '$a + b = b + a,\\ \\ a \\cdot b = b \\cdot a$'],
          ['¿Y restar? Diez menos cuatro da 6. Cuatro menos diez da −6. No es lo mismo.', { a: 10, b: 4, op: '−' }, '$10 - 4 \\ne 4 - 10$'],
          ['Dividir tampoco aguanta: repartir 8 entre 2 no es repartir 2 entre 8.', { a: 8, b: 2, op: '÷' }, `$8 \\div 2 = 4,\\ \\ 2 \\div 8 = ${F(1, 4)}$`],
        ], '**Conmutativa**: en sumas y productos el orden no importa. En restas y divisiones, sí.'),
        xpLazo('ari-signos-2', simHaz('nr-nm-alreves', 'Arriba está 9 − 3, que da 6. Ahora haz **3 − 9**: sal del 3 y arrastra **el final** nueve pasos atrás.',
          { hasta: (c, v) => v.fin === -6, sol: { fin: -6 }, predice: { q: '¿Dónde termina 3 − 9?', ops: ['En −6', 'En 6', 'En −12'], bien: 0, porque: 'Misma distancia al cero, pero al otro lado: 3 − 9 = −6.' } }, 'Al voltear una resta sale el **opuesto**, no el mismo número.'))],
      ['Escoger la pareja', ['rr-cambia-orden', 'rr-pareja-redonda'],
        simMira('nr-nm-piedras', 'Tres piedras por sumar: 19, 36 y 81. ¿Por **dónde** conviene empezar?', {}, [
          ['Diecinueve y ochenta y uno hacen buena pareja. Se cambia el orden: conmutativa.', { ps: '0 2 1' }, '$19 + 81 + 36$'],
          ['Los paréntesis dicen qué va primero. Escoger los grupos es la propiedad asociativa.', { ar: 1 }, '$(19 + 81) + 36$'],
          ['Queda 100 más 36. Sin lápiz.', { t: '100 + 36 = 136' }, '$100 + 36 = 136$'],
          ['Con productos pasa igual: 5 por 2 hace diez, y diez por 9 es noventa.', { n: '5 9 2', op: '·', t: '10 · 9 = 90' }, '$(5 \\cdot 2) \\cdot 9 = 90$'],
          ['Pero restando, los grupos sí cambian todo: da 3 o da 9.', { n: '10 4 3', ps: '0 1 2', op: '−', t: '(10 − 4) − 3 = 3' }, '$10 - (4 - 3) = 9$'],
        ], '**Asociativa**: en sumas y productos escoges qué pareja va primero.'),
        xpLazo('ari-operar-5', simHaz('nr-nm-abraza', 'Hay que calcular **7 · 50 · 2 · 9** de cabeza. Lleva **el paréntesis** a la pareja que más ayuda.',
          { hasta: (c, v) => v.g === 1, sol: { g: 1 }, predice: { q: '¿Qué pareja conviene primero?', ops: ['7 · 50', '50 · 2', '2 · 9'], bien: 1, porque: '50 · 2 = 100. Queda 7 · 9 = 63 con dos ceros: 6300.' } }, 'Busca la pareja que termina en **ceros**. Se vale porque el producto es asociativo.'))],
      ['Repartir una multiplicación', ['rr-rectangulo-parte', 'rr-combo-tienda', 'rr-casi-cien'],
        simMira('nr-nm-muro', 'Un muro tiene **5 filas de 38** ladrillos. ¿Cuántos son, sin hacer la cuenta larga?', {}, [
          ['Se corta el muro en 30 y 8. Son dos muros fáciles.', { c: 30, t: '5 · 30 + 5 · 8' }, '$5 \\cdot 38 = 5 \\cdot 30 + 5 \\cdot 8$'],
          ['150 más 40: ciento noventa. El 5 se repartió. Es la propiedad distributiva.', { t: '150 + 40 = 190' }, '$a(b + c) = ab + ac$'],
          ['Si falta poquito, se completa y se quita. Siete por 19 es siete por 20 menos una columna de 7.', { a: 7, b: 20, c: 19, quita: 1, t: '140 − 7 = 133' }, '$7 \\cdot 19 = 7 \\cdot 20 - 7$'],
          ['También sirve de vuelta: si el 4 está en las dos partes, se saca y se suma primero.', { a: 4, b: 30, c: 23, quita: 0, t: '4 · 30 = 120' }, '$4 \\cdot 23 + 4 \\cdot 7 = 4 \\cdot 30$'],
        ], '**Distributiva**: multiplicar el total es multiplicar cada parte y sumar.'),
        simHaz('nr-nm-corta36', 'Ahora un muro de **4 filas de 36**. Arrastra **el corte** para que las dos cuentas salgan de cabeza.',
          { hasta: (c, v) => v.c === 30 || v.c === 6, sol: { c: 30 }, predice: { q: '¿Dónde conviene cortar?', ops: ['En 18', 'En 35', 'En 30'], bien: 2, porque: '4 · 30 = 120 y 4 · 6 = 24. Juntos, 144.' } }, 'Corta en la **decena**: $4 \\cdot 36 = 120 + 24 = 144$.'),
        simHaz('nr-nm-casi', 'Para calcular **8 · 49** se parte de 8 · 50 = 400. Arrastra **el borde** hasta dejar 49 columnas.',
          { hasta: (c, v) => v.c === 49, sol: { c: 49 }, predice: { q: '¿Cuánto hay que quitarle a 400?', ops: ['1', '8', '49'], bien: 1, porque: 'Sobra una columna, y cada columna tiene 8. 400 − 8 = 392.' } }, 'Lo que sobra es una **columna entera**, no un cuadro.')],
      ['No cambiar nada y deshacer', ['rr-foto-deshace', 'rr-nombra-propiedad'],
        simMira('nr-nm-foto', 'Quedan los números que **no cambian** nada y los que **deshacen**. Mira esta foto del puente.', {}, [
          ['Sumar 0 o multiplicar por 1 deja todo igual. Son los neutros.', {}, '$a + 0 = a,\\ \\ a \\cdot 1 = a$'],
          ['La foto crece 5 veces.', { z: 5, t: '× 5' }],
          ['Para volver se multiplica por un quinto. Es su inverso: el recíproco.', { z: 1, t: '× 1/5' }, `$5 \\cdot ${F(1, 5)} = 1$`],
          ['En la suma, el inverso es el opuesto: el que hace llegar a 0.', { t: '6 + (−6) = 0' }, '$6 + (-6) = 0$'],
          ['Pero por 0 la foto desaparece. Nada la trae de vuelta: el 0 no tiene recíproco.', { z: 0, t: '× 0' }, '$0 \\cdot \\square = 1\\ ?$'],
        ], '**Neutro**: no cambia nada. **Inverso**: deshace. Dividir entre 5 es multiplicar por $\\tfrac{1}{5}$.'),
        xpLazo('ari-fracciones-4', simHaz('nr-nm-devuelve', 'La foto está ampliada **× 5**. Encógela por **la esquina** hasta que quepa justo en el marco pequeño.',
          { hasta: c => Math.abs(c.z - 1) < 0.01, sol: { k: 0.2 }, predice: { q: '¿Por cuánto se multiplica para volver?', ops: ['Por −5', 'Por 1/5', 'Por 0'], bien: 1, porque: '5 · 1/5 = 1. El −5 es el opuesto: sirve para deshacer sumas, no productos.' } }, `Un quinto es 0.2, y $5 \\cdot 0.2 = 1$: se llega al **neutro**.`))],
    ],
    aparece: simMira('nr-nm-v12b', 'Estas reglas se usan **sin nombrarlas**. Y a veces no se cumplen.', {}, [
      ['En el campo: 4 tréboles de 3 hojas, o 3 hojas en 4 tréboles. Son 12.', {}, '$4 \\cdot 3 = 3 \\cdot 4$'],
      ['En la caja del mercado, los productos pasan en cualquier orden. La cuenta no cambia.', { s: 1 }, '$12 + 8 + 7 + 3 = 30$'],
      ['En un edificio: 5 pisos con 4 ventanas de sala y 2 de cocina. Se cuentan de dos maneras.', { s: 2 }, '$5 \\cdot 4 + 5 \\cdot 2 = 5 \\cdot 6$'],
      ['Pero al vestirse el orden importa: media y zapato no es zapato y media.', { s: 3 }],
    ], 'Saber cuándo el orden **no** importa es lo que permite escoger el camino corto.'),
    error: xpLazo('ari-operar-3', simHaz('nr-nm-reparto4', 'Error común: decir que **4 · (6 + 3)** es 4 · 6 + 3. Son 4 cajas con 6 naranjas y 3 manzanas. **Llena** las que faltan.',
      { hasta: (c, v) => v.f === 4, sol: { f: 4 }, predice: { q: '¿Cuántas frutas hay en total?', ops: ['27', '36', '13'], bien: 1, porque: '27 deja tres cajas sin manzanas. Son 4 · 6 + 4 · 3 = 24 + 12 = 36.' } }, 'El de afuera multiplica a **todos** los de adentro.')),
    errorJuegos: [],
    problema: xpLazo('ari-operar-1', simHaz('nr-nm-corta52', 'Para arreglar un puente llegan **6 cajas de 52** piedras. ¿Cuántas son? Haz **el corte** que deja la cuenta más corta.',
      { hasta: (c, v) => v.c === 50 || v.c === 2, sol: { c: 50 }, predice: { q: '¿Qué propiedad te deja cortar?', ops: ['Distributiva', 'Conmutativa', 'Neutro'], bien: 0, porque: '6 · 52 = 6 · 50 + 6 · 2 = 300 + 12 = 312. El 6 se reparte.' } }, '$6 \\cdot 52 = 300 + 12 = 312$ piedras, sin escribir nada.')),
    final: simMira('nr-nm-hamilton', 'Volvamos **al puente**. Ya puedes descubrir qué regla rompió Hamilton.', { x: 1, piedra: 1 }, [
      ['Rompió la conmutativa. En sus números, el orden de un producto sí importa.', { gira: 1 }, '$i \\cdot j \\ne j \\cdot i$'],
      ['Suena raro, pero así es girar en el espacio: haz dos giros en otro orden y terminas mirando a otro lado.', { q: 1, l1: 'girar tiene orden' }],
      ['Los llamó cuaterniones. Hoy ayudan a girar videojuegos y naves espaciales.', { l1: 'cuaterniones' }],
      ['En nuestros números, las reglas se cumplen todas. Por eso puedes confiar en los atajos.', { gira: 0, q: 0 }],
    ], 'Una regla parece obvia **hasta que** alguien encuentra dónde no se cumple.'),
    cierre: 'Conmutativa, asociativa, distributiva, neutros e inversos: con esas reglas puedes cambiar una cuenta difícil por una fácil.',
  });


  // ================================================================================== alg-12c · El barco que dividió entre cero
  const crucero = (x, y, luz) => H.g(x, y, 1, H.p('M-104 -20 L104 -24 L88 6 H-92 Z', 'gris') + H.p('M-104 -20 L104 -24 L101 -17 L-101 -13 Z', 'papel') + H.r(-46, -44, 34, 23, 'piedra', 2) + H.r(-8, -58, 40, 36, 'gris', 2) + H.r(36, -40, 26, 18, 'piedra', 2) + H.r(-34, -58, 12, 14, 'gris2') + H.p('M12 -58 V-92 M4 -78 H20 M7 -86 H17 M-28 -58 V-78', 'lig') + H.c(12, -94, 3, 'rojo') + H.p('M70 -26 V-34 H94 M70 -31 H80', 'lig grueso') + H.p('M-80 -20 V-30 H-98', 'lig grueso') + lista(4, i => H.r(-3 + i * 8, -50, 5, 5, luz > 0.5 ? 'faro' : 'negro')).join('') + lista(7, i => H.c(-74 + i * 22, -5, 2.4, luz > 0.5 ? 'faro' : 'negro')).join(''), 0, 'barco');
  M['nr-nm-crucero'] = {
    ...quieta, alto: 184, v: { x: 0, luz: 1, pant: 0, n: '', r: '', q: 0, l1: '' },
    dib: v => H.noche(184) + H.f(1 - v.pant, H.p('M0 124 Q42 116 85 124 T170 124 T255 124 T340 124 V170 Q340 184 326 184 H14 Q0 184 0 170 Z', 'agua2') + crucero(118 + v.x * 74, 128, v.luz) + H.p('M0 136 Q42 128 85 136 T170 136 T255 136 T340 136 V170 Q340 184 326 184 H14 Q0 184 0 170 Z', 'agua') + H.f(v.luz, H.p(`M${R(18 + v.x * 74)} 132 h-14 M${R(10 + v.x * 74)} 140 h-10`, 'lib'), 'estela') + H.t(78, 26, 'costa de Virginia, 1997', 's ho'), 'mar')
      + H.f(v.pant, H.r(62, 16, 216, 126, 'gris2', 10) + H.r(74, 27, 192, 104, 'negro', 5) + H.p('M150 142 H190 L198 158 H142 Z', 'gris2') + H.r(120, 156, 100, 8, 'gris', 3) + H.t(170, 58, v.n, 'b hl') + H.t(170, 100, v.r, 'B hr'), 'pantalla')
      + H.f(v.q, H.t(170, 178, v.l1, 'b ho'), 'duda'),
  };
  // Un espejo en el cero: el número y su reflejo.
  const EX = q => 170 + q * 26;
  M['nr-nm-espejo'] = {
    alto: 172, v: { x: 3 },
    mandos: { x: { et: 'El número', min: -5, max: 5, paso: 1, cara: 'h', en: v => [EX(v.x), 132], de: x => (x - 170) / 26 } },
    calc: v => ({ y: -v.x }),
    dib: v => H.noche(172) + eje(EX(-6), EX(6), -6, 6, 96, 1, 24) + H.r(166, 26, 8, 70, 'vidrio', 3) + H.f(1, H.c(EX(v.x), 96, 9, 'azul') + H.l(EX(v.x), 105, EX(v.x), 126, 'lia'), 'num') + H.f(1, H.c(EX(-v.x), 60, 9, 'oro') + H.l(EX(-v.x), 69, EX(-v.x), 94, 'lio pun'), 'ref') + H.t(EX(-v.x), 44, sg(R(-v.x)), 'b ho') + H.t(52, 28, 'reflejo', 's ho') + H.t(52, 164, 'número', 's ha'),
    lee: v => `$(-1) \\cdot ${v.x < 0 ? `(${v.x})` : v.x} = ${v.x ? -v.x : 0}$`, dice: v => (v.x ? `El reflejo de ${sg(v.x)} es ${sg(-v.x)}: mismo tamaño, otro lado.` : 'El 0 es su propio reflejo.'),
  };
  // Cajas en el muelle: n viajes de k cajas; T en total.
  const muelle = v => H.noche(180) + H.r(0, 126, 340, 54, 'agua2', 0) + H.r(0, 108, 112, 22, 'tronco', 3) + H.r(236, 108, 104, 22, 'tronco', 3)
    + lista(24, i => { const q = c01(R(v.n) * v.k >= i + 1 ? 1 : v.n * v.k - i), c = i % 6, f = i / 6 | 0; return H.f(c01(v.T - i), H.r(8 + c * 16 + q * 234, 93 - f * 16 - 26 * Math.sin(Math.PI * q), 14, 14, 'oro', 2), `caja${i}`); }).join('')
    + H.g(174, 126, 0.62, H.p('M-40 -14 H40 L28 4 H-28 Z', 'rojo2') + H.r(-8, -32, 24, 18, 'papel', 2) + H.r(-3, -28, 6, 6, 'azul'), 0, 'lancha') + H.t(174, 98, v.k ? `lleva ${R(v.k)}` : 'va vacía', 's hm')
    + lista(8, i => H.f(1, H.p(`M${36 + i * 38 - 11} 152 h22 l-5 9 h-12 Z`, i < R(v.n) ? 'lima' : 'agua'), `v${i}`)).join('') + H.t(170, 26, v.t || '', 'b ho');
  M['nr-nm-lancha'] = { ...quieta, alto: 180, v: { n: 0, k: 6, T: 24, t: '' }, dib: muelle };
  const viajes = (T, k) => ({
    alto: 180, v: { n: 0 },
    mandos: { n: { et: 'Viajes', min: 0, max: 8, paso: 1, cara: 'h', en: v => [17 + v.n * 38, 156], de: x => (x - 17) / 38 } },
    calc: v => ({ q: Math.max(0, T - v.n * k) }), dib: v => muelle({ n: v.n, k, T, t: '' }), lee: v => `$${k} \\cdot ${R(v.n)} = ${k * R(v.n)}$`,
    dice: (v, c) => (k ? (c.q ? `${R(v.n) === 1 ? 'Va 1 viaje' : `Van ${R(v.n)} viajes`} y quedan ${c.q} cajas en el muelle.` : v.n * k === T ? `Con ${R(v.n)} viajes no queda ninguna.` : 'Ya no hay cajas: sobran viajes.') : `${R(v.n) === 1 ? 'Va 1 viaje' : `Van ${R(v.n)} viajes`}. Siguen las ${T} cajas en el muelle.`),
  });
  M['nr-nm-quince'] = viajes(15, 3); M['nr-nm-vacia'] = viajes(10, 0);
  // Balanza: bolsas (iz a la izquierda; d1 y d2 a la derecha) y n pesas a cada lado, m más a la derecha.
  const pesa = (x, y) => H.p(`M${x - 7} ${y} L${x - 5} ${y - 13} H${x + 5} L${x + 7} ${y} Z`, 'gris') + H.r(x - 3, y - 17, 6, 4, 'gris2', 1);
  const bolsa = (x, y, s, w) => H.p(`M${x - w} ${y} Q${x - w - 4} ${y - 24} ${x - 7} ${y - 31} L${x - 11} ${y - 38} H${x + 11} L${x + 7} ${y - 31} Q${x + w + 4} ${y - 24} ${x + w} ${y} Z`, 'oro') + tinta(x, y - 8, s, 's');
  const balanza = v => H.noche(180) + H.r(165, 78, 10, 82, 'tronco', 2) + H.r(130, 158, 80, 8, 'tronco', 3) + H.l(82, 78, 258, 78, 'lig grueso') + H.c(170, 78, 7, 'oro')
    + [82, 258].map(x => H.l(x, 78, x - 52, 118, 'lig fino') + H.l(x, 78, x + 52, 118, 'lig fino') + H.p(`M${x - 62} 118 H${x + 62} Q${x + 50} 132 ${x} 132 Q${x - 50} 132 ${x - 62} 118 Z`, 'piedra')).join('')
    + H.f(v.iz, bolsa(v.n > 0.05 || v.pes ? 48 : 82, 118, v.la, 17), 'bi') + H.f(v.d1, bolsa(v.lc ? 238 : 224, 118, v.lb, 17), 'bd') + H.f(v.d2, bolsa(280, 118, v.lc, 17), 'be')
    + lista(8, i => H.f(c01(v.n - i), pesa(76 + (i % 4) * 15, 117 - (i / 4 | 0) * 18), `pi${i}`)).join('') + lista(8, i => H.f(c01(v.n + (v.m || 0) - i), pesa(v.d1 ? 252 + (i % 4) * 15 : 232 + (i % 4) * 17, 117 - (i / 4 | 0) * 18), `pd${i}`)).join('') + H.t(170, 30, v.t || '', 'b ho');
  M['nr-nm-balanza'] = { ...quieta, alto: 180, v: { n: 5, iz: 1, d1: 1, d2: 0, la: 'A', lb: 'B', lc: '', t: '' }, dib: balanza };
  M['nr-nm-quita'] = {
    alto: 180, v: { n: 3 },
    mandos: { n: { et: 'Pesas junto a la bolsa', min: 0, max: 3, paso: 1, cara: 'h', en: v => [70 + v.n * 15, 145], de: x => (x - 70) / 15 } },
    calc: v => ({ d: R(v.n) + 5 }), dib: v => balanza({ n: v.n, m: 5, pes: 1, iz: 1, d1: 0, d2: 0, la: '?', lb: '', lc: '' }),
    lee: (v, c) => `$x${R(v.n) ? ` + ${R(v.n)}` : ''} = ${c.d}$`, dice: (v, c) => (R(v.n) ? `Junto a la bolsa hay ${R(v.n)}. Al otro lado, ${c.d}. Sigue derecha.` : 'La bolsa quedó sola: pesa lo mismo que 5 pesas.'),
  };
  // Dos flechas en la recta: de 0 a p1 y de p1 a p2.
  const PM = q => 170 + q * 78;
  const flecha = (a, b, y, cls, id) => { const d = PM(b) - PM(a), s = d < 0 ? -1 : 1; return H.f(Math.abs(d) > 6 ? 1 : 0, H.r(Math.min(PM(a), PM(b) - s * 10), y - 4, Math.max(0, Math.abs(d) - 10), 8, cls) + H.p(`M${R(PM(b) - s * 13)} ${y - 10} L${R(PM(b))} ${y} L${R(PM(b) - s * 13)} ${y + 10} Z`, cls), id); };
  M['nr-nm-prueba-menos'] = {
    ...quieta, alto: 176, v: { p1: 1, p2: 0, l1: '1', l2: '+ (−1)', t: '' },
    dib: v => H.noche(176) + eje(PM(-2), PM(2), -2, 2, 128, 1, 24) + flecha(0, v.p1, 106, 'azul', 'f1') + flecha(v.p1, v.p2, 78, 'lima', 'f2') + H.t(PM(v.p1 / 2) + (v.p1 < 0 ? -80 : 82), 111, v.l1, 'b ha') + H.t(PM(v.p1 < 0 ? -0.5 : 0.5), 62, v.l2, 'b hl') + H.f(1, H.c(PM(v.p2), 128, 7, 'oro'), 'pt') + H.t(170, 28, v.t, 'b ho'),
  };
  // El cuadro de 10 por 10 menos dos tiras de ancho d.
  M['nr-nm-esquina'] = {
    alto: 176, v: { d: 1 },
    mandos: { d: { et: 'Ancho de cada tira', min: 1, max: 6, paso: 1, cara: 'xy', en: v => [34 + (10 - v.d) * 14.4, 16 + (10 - v.d) * 14.4], de: (x, y) => 10 - (x - 34 + y - 16) / 28.8 } },
    calc: v => ({ q: 10 - v.d }),
    dib(v) { const L = 144, a = (10 - v.d) * 14.4, w = L - a; return H.noche(176) + H.f(1, H.r(34, 16, a, a, 'verde'), 'queda') + H.f(1, H.r(34 + a, 16, w, a, 'azul'), 't1') + H.f(1, H.r(34, 16 + a, a, w, 'azul'), 't2') + H.f(1, H.r(34 + a, 16 + a, w, w, 'rojo'), 'esq') + lista(11, i => H.l(34 + i * 14.4, 16, 34 + i * 14.4, 160, 'lig fino') + H.l(34, 16 + i * 14.4, 178, 16 + i * 14.4, 'lig fino')).join('')
      + H.r(200, 40, 14, 14, 'verde', 2) + H.t(222, 52, `quedan ${(10 - R(v.d)) ** 2}`, 'b hl', 'start') + H.r(200, 76, 14, 14, 'azul', 2) + H.t(222, 88, `tiras de ${R(v.d) * 10}`, 'b ha', 'start') + H.r(200, 112, 14, 14, 'rojo', 2) + H.t(222, 124, `esquina ${R(v.d) ** 2}`, 'b hr', 'start') + H.t(222, 142, 'está en las dos', 's hm', 'start'); },
    lee: v => `$100 - ${R(v.d) * 10} - ${R(v.d) * 10} + ${R(v.d) ** 2} = ${(10 - R(v.d)) ** 2}$`, dice: v => `Con tiras de ${R(v.d)} queda un cuadro de ${10 - R(v.d)} por ${10 - R(v.d)}.`,
  };
  // Dos paredes de anchos 4 y 9 con el mismo alto.
  M['nr-nm-alto'] = {
    alto: 176, v: { h: 4 },
    mandos: { h: { et: 'Alto de las dos', min: 0, max: 4, paso: 1, cara: 'v', en: v => [68, 132 - v.h * 26], de: (x, y) => (132 - y) / 26 } },
    calc: v => ({ a: 4 * v.h, b: 9 * v.h }),
    dib: v => H.noche(176) + H.suelo(132, 176, 'tierra2') + H.f(1, H.r(30, 132 - v.h * 26, 76, v.h * 26, 'barro'), 'pa') + H.f(1, H.r(140, 132 - v.h * 26, 171, v.h * 26, 'azul'), 'pb') + lista(5, i => H.l(30 + i * 19, 132 - v.h * 26, 30 + i * 19, 132, 'lig fino')).join('') + lista(10, i => H.l(140 + i * 19, 132 - v.h * 26, 140 + i * 19, 132, 'lig fino')).join('') + H.t(68, 171, 'ancho 4', 'b') + H.t(225, 171, 'ancho 9', 'b') + H.t(122, 20, `alto ${R(v.h)}`, 'b ho'),
    lee: v => `$${R(v.h)} \\cdot 4 ${R(v.h) ? '\\ne' : '='} ${R(v.h)} \\cdot 9$`, dice: (v, c) => (v.h ? `Las áreas son ${c.a} y ${c.b}: distintas, porque los anchos son distintos.` : 'Las dos áreas son 0. Y los anchos siguen siendo 4 y 9.'),
  };
  // El tablero del barco: 60 ÷ (2x − 12).
  M['nr-nm-tablero'] = {
    alto: 180, v: { x: 10 },
    mandos: { x: { et: 'Valor de x', min: 0, max: 10, paso: 1, cara: 'h', en: v => [40 + v.x * 26, 146], de: x => (x - 40) / 26 } },
    calc: v => ({ b: 2 * v.x - 12 }),
    dib(v) { const b = 2 * R(v.x) - 12, mal = b === 0; return H.noche(180) + H.r(20, 12, 300, 94, 'gris2', 10) + H.r(32, 22, 196, 74, 'negro', 5) + H.t(130, 50, '60 ÷ (2x − 12)', 'b hl') + H.t(130, 82, `60 ÷ ${b < 0 ? `(${sg(b)})` : b}`, `B ${mal ? 'hr' : 'ho'}`) + H.f(1, H.c(272, 48, 17, mal ? 'rojo' : 'verde') + H.c(267, 43, 5, 'brillo'), 'luz') + H.t(272, 86, mal ? '¡alto!' : 'se puede', `s ${mal ? 'hr' : 'hl'}`) + eje(40, 300, 0, 10, 146, 1, 26); },
    lee: (v, c) => `$2 \\cdot ${R(v.x)} - 12 = ${c.b}$`, dice: (v, c) => (c.b ? `Abajo da ${sg(c.b)}. Se puede dividir.` : 'Abajo da 0. El programa tiene que detenerse antes.'),
  };
  M['nr-nm-v12c'] = hisVueltas([
    () => H.r(112, 8, 116, 164, 'gris2', 12) + H.r(122, 18, 96, 42, 'papel', 4) + tinta(170, 47, 'Error', 'b') + lista(12, i => H.r(123 + (i % 4) * 24, 70 + (i / 4 | 0) * 32, 20, 24, i % 4 === 3 ? 'oro' : 'piedra', 4) + (i % 4 === 3 ? '' : H.t(133 + (i % 4) * 24, 87 + (i / 4 | 0) * 32, [7, 8, 9, 0, 4, 5, 6, 0, 1, 2, 3][i], 's'))).join('') + H.t(58, 92, '7 ÷ 0', 'b ho'),
    () => H.suelo(136, 180, 'tierra2') + H.carro(116, 138, 1.1) + H.reloj(272, 66, 1.5, 0, 0) + H.t(272, 126, '0 segundos', 's ho') + H.t(108, 34, 'velocidad = distancia ÷ tiempo', 's hm'),
    () => H.suelo(146, 180, 'hoja2') + H.p('M176 146 V56 H318 V146 M176 56 L188 80 H306 L318 56 M188 80 V146 M306 80 V146', 'lib') + H.p('M200 80 V146 M220 80 V146 M240 80 V146 M260 80 V146 M280 80 V146 M188 100 H306 M188 122 H306', 'lib fino') + H.persona(76, 152, 1.1, { tela: 2, mano: [18, -14] }) + H.c(116, 144, 9, 'papel') + H.p('M116 139 L121 143 L119 149 H113 L111 143 Z', 'pelo') + H.t(92, 34, '0 partidos jugados', 's ho'),
    () => H.r(34, 16, 272, 148, 'papel', 6) + H.r(34, 16, 272, 26, 'verde', 6) + lista(2, i => H.l(34 + (i + 1) * 68, 42, 34 + (i + 1) * 68, 164, 'lig fino')).join('') + lista(4, i => H.l(34, 42 + i * 30, 306, 42 + i * 30, 'lig fino')).join('') + tinta(68, 64, '80', 's') + tinta(136, 64, '4', 's') + tinta(238, 64, '20', 's') + tinta(68, 94, '80', 's') + tinta(136, 94, '0', 's') + H.r(171, 73, 134, 28, 'rojo') + tinta(238, 93, '¡DIV/0!', 'b') + tinta(68, 124, '90', 's') + tinta(136, 124, '3', 's') + tinta(238, 124, '30', 's'),
  ]);

  xpNarra('alg-12c', {
    historia: simMira('nr-nm-crucero', 'Un simple **0** dejó quieto a un **barco de guerra** en medio del mar.', {}, [
      ['El USS Yorktown navegaba frente a Virginia, con sus motores manejados por computadores.', { x: 0.6 }],
      ['Alguien de la tripulación escribió un 0 en una casilla de una base de datos.', { pant: 1, n: 'casilla: 0' }],
      ['El programa tomó ese 0 y trató de dividir entre él.', { n: 'dividir entre 0', r: '÷ 0' }],
      ['Se cayó la red del barco. Y con la red, los motores.', { pant: 0, luz: 0, x: 0.7 }],
      ['Quedó a la deriva más de dos horas. ¿Qué tiene de malo dividir entre 0?', { q: 1, l1: '¿por qué?' }],
    ], 'Las reglas de los números tienen **consecuencias**: hoy las vamos a probar.'),
    recuerda: xpLazo('ari-signos-3', simHaz('nr-nm-espejo', 'Multiplicar por −1 es mirarse en el **espejo del 0**. Arrastra **el número** hasta que su reflejo caiga en 4.',
      { hasta: (c, v) => v.x === -4, sol: { x: -4 }, predice: { q: '¿Qué número tiene su reflejo en 4?', ops: ['−4', '4', '0'], bien: 0, porque: '(−1) · (−4) = 4: menos por menos da más. Hoy sabrás por qué.' } }, 'Por −1 se cambia de lado: el reflejo de $-4$ es $4$.')),
    ideas: [
      ['Dividir es preguntar al revés', ['rr-viajes'],
        simMira('nr-nm-lancha', 'En el puerto, una lancha pasa **cajas** de un muelle al otro.', {}, [
          ['Hay 24 cajas y caben 6 por viaje. ¿Cuántos viajes son?', {}, '$24 \\div 6 = \\square$'],
          ['Con dos viajes van 12. Todavía quedan.', { n: 2 }, '$6 \\cdot 2 = 12$'],
          ['Con cuatro se acaban: 24 entre 6 es 4.', { n: 4 }, '$6 \\cdot 4 = 24$'],
          ['Dividir es esa pregunta: ¿qué número por 6 da 24?', { t: '6 · ? = 24' }, '$24 \\div 6 = 4 \\iff 6 \\cdot 4 = 24$'],
        ], '$a \\div b$ pregunta: ¿qué número **multiplicado** por $b$ da $a$?'),
        xpLazo('ari-operar-4', simHaz('nr-nm-quince', 'Ahora hay **15 cajas** y caben 3. Suma **viajes** hasta que el muelle quede vacío.',
          { hasta: (c, v) => v.n === 5, sol: { n: 5 }, predice: { q: '¿Qué número por 3 da 15?', ops: ['12', '5', '45'], bien: 1, porque: '3 · 5 = 15. Por eso 15 ÷ 3 = 5.' } }, 'Toda división se comprueba **multiplicando**: $3 \\cdot 5 = 15$.'))],
      ['Y si hay un cero', ['rr-tiene-sentido'],
        simMira('nr-nm-lancha', 'Usemos la misma pregunta con un **0**, primero arriba y después abajo.', { T: 0 }, [
          ['No hay cajas y caben 6. Hacen falta 0 viajes: esa división sí tiene respuesta.', { t: '0 ÷ 6 = 0' }, '$6 \\cdot 0 = 0$'],
          ['Ahora hay 10 cajas, pero en la lancha no cabe ninguna.', { T: 10, k: 0, t: '10 ÷ 0 = ?' }, '$0 \\cdot \\square = 10$'],
          ['Ocho viajes, y las 10 cajas siguen ahí. Ningún número por 0 da 10.', { n: 8 }, '$0 \\cdot 8 = 0 \\ne 10$'],
          ['¿Y 0 entre 0? Servirían todos: 4, 9, el que quieras. Sin una sola respuesta, tampoco vale.', { T: 0, t: '0 ÷ 0 = ?' }, '$0 \\cdot 4 = 0,\\ \\ 0 \\cdot 9 = 0$'],
        ], '**0 arriba** está bien: da 0. **0 abajo** nunca: no hay respuesta.'),
        simHaz('nr-nm-vacia', 'Compruébalo tú: 10 cajas y una lancha donde cabe **0**. Haz **los ocho viajes**.',
          { hasta: (c, v) => v.n === 8, sol: { n: 8 }, predice: { q: '¿Cuántas cajas quedan después de 8 viajes?', ops: ['2', '0', '10'], bien: 2, porque: 'Cada viaje lleva 0. Con ocho, con cien o con mil, quedan las 10.' } }, '$10 \\div 0$ **no existe**. No da 0 ni da infinito: no hay número que sirva.')],
      ['Quitar lo mismo', ['rr-balanza-cancela', 'rr-prueba-cero'],
        simMira('nr-nm-balanza', '¿Por qué cualquier número **por 0** da 0? Se prueba con una balanza.', {}, [
          ['Una bolsa y 5 pesas en cada plato. Está derecha: pesan igual.', {}, '$A + 5 = B + 5$'],
          ['Quita las 5 de los dos lados. Sigue derecha, así que las bolsas son iguales.', { n: 0 }, '$A = B$'],
          ['Ahora el truco: 0 es 0 más 0. Entonces a por 0 es a por 0, dos veces.', { la: 'a·0', lb: 'a·0', lc: 'a·0', d2: 1 }, '$a \\cdot 0 = a \\cdot (0 + 0) = a \\cdot 0 + a \\cdot 0$'],
          ['Quita una bolsa de cada plato. A la izquierda no queda nada, y sigue derecha.', { iz: 0, d1: 0, t: '0 = a · 0' }, '$0 = a \\cdot 0$'],
        ], 'Si quitas **lo mismo** de los dos lados, la igualdad se mantiene.'),
        simHaz('nr-nm-quita', 'Una bolsa y 3 pesas equilibran **8 pesas**. Quita **pesas** hasta que la bolsa quede sola; del otro lado se quitan las mismas.',
          { hasta: (c, v) => v.n === 0, sol: { n: 0 }, predice: { q: '¿Cuántas pesas vale la bolsa?', ops: ['8', '5', '11'], bien: 1, porque: 'Se quitan 3 de cada lado: 8 − 3 = 5.' } }, '$x + 3 = 8$ se vuelve $x = 5$: un **sumando** igual se cancela siempre.')],
      ['Menos por menos', ['rr-prueba-menos', 'rr-esquina-doble'],
        simMira('nr-nm-prueba-menos', 'Nadie lo decidió: las otras reglas **obligan**.', {}, [
          ['Empieza con 1 y su opuesto: adelante y atrás. Suman 0.', {}, '$1 + (-1) = 0$'],
          ['Multiplica todo por −1. Da 0, porque cualquier número por 0 es 0.', { t: '(−1) · 0 = 0' }, '$(-1) \\cdot [1 + (-1)] = 0$'],
          ['Reparte el −1. La primera parte es −1. Falta la segunda.', { p1: -1, p2: -1, l1: '(−1) · 1', l2: '¿?', t: '' }, '$(-1) + (-1)(-1) = 0$'],
          ['¿Qué lleva de −1 a 0? Solo un paso adelante: 1.', { p2: 0, l2: '1' }, '$(-1)(-1) = 1$'],
          ['Ojo con el paréntesis: con él, el menos también se multiplica por sí mismo.', { t: '(−3)² = 9,  −3² = −9' }, '$(-3)^2 = 9,\\ \\ -3^2 = -9$'],
        ], 'Menos por menos da **más** porque, si no, la distributiva fallaría.'),
        simHaz('nr-nm-esquina', 'También se ve en un cuadro de 10 × 10. Arrastra **la esquina** hasta que el verde sea de **6 × 6**.',
          { hasta: (c, v) => v.d === 4, sol: { d: 4 }, predice: { q: 'Al quitar las dos tiras, ¿cuántas veces se quita la esquina?', ops: ['Una', 'Ninguna', 'Dos'], bien: 2, porque: '100 − 40 − 40 deja 20. Se devuelve la esquina, 16: son 36.' } }, '$(10 - 4)(10 - 4) = 100 - 40 - 40 + 16$. Ese $+16$ es $(-4)(-4)$.')],
    ],
    aparece: simMira('nr-nm-v12c', 'El 0 de abajo se asoma en muchos lugares, y siempre pide **parar**.', {}, [
      ['La calculadora no se dañó. «Error» es su forma de decir: eso no tiene respuesta.', {}, '$7 \\div 0$'],
      ['Si no ha pasado tiempo, no se puede hablar de velocidad media.', { s: 1 }],
      ['Goles por partido: quien no ha jugado no tiene promedio 0. No tiene promedio.', { s: 2 }, '$0 \\div 0$'],
      ['En una hoja de cálculo, una casilla vacía abajo basta para ver este aviso.', { s: 3 }, '$80 \\div 0$'],
    ], 'Antes de dividir, mira **abajo**.'),
    error: xpLazo('ari-operar-3', simHaz('nr-nm-alto', 'Error común: de **0 · 4 = 0 · 9** sacar que 4 = 9. Baja **el techo** hasta que las dos paredes tengan la misma área.',
      { hasta: (c, v) => v.h === 0, sol: { h: 0 }, predice: { q: '¿Con qué alto son iguales las áreas?', ops: ['Con 1', 'Con 0', 'Con 4'], bien: 1, porque: 'Con alto 0 las dos áreas son 0, y los anchos siguen siendo distintos.' } }, 'Un factor se cancela solo si **no es 0**: cancelar es dividir entre él.')),
    errorJuegos: ['rr-cancela-mal'],
    problema: xpLazo('ari-operar-5', simHaz('nr-nm-tablero', 'Un programa calcula **60 ÷ (2x − 12)**. Busca **el valor de x** que debe rechazar.',
      { hasta: (c, v) => v.x === 6, sol: { x: 6 }, predice: { q: '¿Qué x deja un 0 abajo?', ops: ['12', '0', '6'], bien: 2, porque: '2 · 6 = 12 y 12 − 12 = 0. Con x = 0, abajo queda −12: sí se puede.' } }, 'Se busca cuándo lo de **abajo** vale 0: $2x = 12$, así que $x = 6$ está prohibido.')),
    final: simMira('nr-nm-crucero', 'Volvamos al **Yorktown**, que seguía quieto en el mar.', { luz: 0, x: 0.7 }, [
      ['Le pidieron al programa una respuesta que no existe.', { pant: 1, n: '¿qué número por 0', r: 'da eso?' }],
      ['Nadie le había enseñado a decir: «espera, abajo hay un 0».', { n: 'si abajo hay 0:', r: 'parar' }],
      ['Basta una línea. Hoy, quien programa revisa el divisor antes de dividir.', { q: 1, l1: 'revisar antes de dividir' }],
      ['Según la Armada, a las dos horas y 45 minutos el Yorktown volvió a andar.', { pant: 0, luz: 1, x: 1, q: 0 }],
    ], 'Saber **por qué** una cuenta no se puede hacer también es saber matemáticas.'),
    cierre: 'Dividir pregunta al revés, por 0 siempre da 0, entre 0 nunca se puede, y un factor se cancela solo si no es 0.',
  });


  // ================================================================================== alg-12d · Los signos del libro de Harriot
  M['nr-nm-harriot'] = {
    ...quieta, alto: 184, v: { dib: 0, pila: 0, lib: 0, s: 0, q: 0, l1: '' },
    dib: v => H.noche(184) + H.f(1 - v.lib, H.c(286, 40, 22, 'luna') + H.c(279, 34, 4, 'velo') + H.c(293, 46, 5, 'velo') + H.c(288, 28, 3, 'velo') + H.suelo(150, 184, 'tierra2') + H.p('M118 150 L136 104 L154 150 M136 104 V150', 'lig') + H.g(136, 100, 1, H.r(-34, -6, 72, 12, 'oro', 3) + H.r(34, -8, 16, 16, 'barro2', 3) + H.r(-42, -4, 10, 8, 'gris', 2), -28, 'tubo') + H.persona(88, 152, 1.05, { tela: 3, pelo: 'barba', mano: [18, -36] }) + H.mesa(236, 152, 0.9)
        + H.f(v.dib, H.g(214, 104, 1, H.r(-15, -19, 30, 36, 'papel', 2) + H.c(0, -2, 10, 'luna') + H.c(-3, -5, 2.4, 'velo') + H.c(4, 1, 3, 'velo'), 8, 'luna'), 'dibujo') + lista(6, i => H.f(c01(v.pila * 6 - i), H.r(238 + (i % 2) * 3, 111 - i * 5, 40, 4, i % 2 ? 'papel' : 'gris', 1), `hoja${i}`)).join('') + H.t(72, 28, 'Inglaterra, 1609', 's ho'), 'noche')
      + H.f(v.lib, H.p('M170 34 Q118 18 46 30 V150 Q118 138 170 154 Q222 138 294 150 V30 Q222 18 170 34 Z', 'barro2') + H.p('M170 38 Q120 24 54 35 V143 Q120 131 170 147 Z', 'papel') + H.p('M170 38 Q220 24 286 35 V143 Q220 131 170 147 Z', 'papel') + H.l(170, 38, 170, 147, 'lig') + H.f(1 - v.s, H.p('M70 58 H150 M70 74 H146 M70 90 H150 M70 106 H140 M190 58 H270 M190 74 H266 M190 90 H270 M190 106 H258', 'lig fino'), 'renglones')
        + H.f(v.s, H.p('M134 62 L88 88 L134 114', 'lin grueso') + H.p('M206 62 L252 88 L206 114', 'lin grueso') + tinta(111, 138, 'menor', 's') + tinta(229, 138, 'mayor', 's'), 'signos'), 'libro')
      + H.f(v.q, H.t(170, 178, v.l1, 'b ho'), 'duda'),
  };
  // Dos números en la recta, corridos s y multiplicados por k.
  const PAX = q => 170 + q * 12;
  const par = v => { const a = v.a * v.k + v.s, b = v.b * v.k + v.s, A = R(a), B = R(b); return H.noche(168) + eje(PAX(-12), PAX(12), -12, 12, 104, 3, 26) + H.f(1, H.r(Math.min(PAX(a), PAX(b)), 100, Math.abs(b - a) * 12, 8, 'velo2', 4), 'hueco') + H.l(170, 88, 170, 120, 'lio') + H.f(1, H.c(PAX(a), 104, 9, 'azul'), 'pa') + H.f(1, H.c(PAX(b), 104, 9, 'lima'), 'pb')
    + H.t(116, 50, sg(A), 'B ha') + H.t(170, 50, A < B ? '<' : A > B ? '>' : '=', 'B ho') + H.t(224, 50, sg(B), 'B hl') + H.t(170, 80, v.t || '', 's hm'); };
  M['nr-nm-par'] = { ...quieta, alto: 168, v: { a: 2, b: 5, k: 1, s: 0, t: '' }, dib: par };
  M['nr-nm-pork'] = {
    alto: 168, v: { k: 1 },
    mandos: { k: { et: 'Por cuánto se multiplica', min: -3, max: 3, paso: 1, cara: 'h', en: v => [PAX(4 * v.k), 104], de: x => (x - 170) / 48 } },
    calc: v => ({ a: v.k, b: 4 * v.k }), dib: v => par({ a: 1, b: 4, k: v.k, s: 0, t: `por ${sg(R(v.k))}` }),
    lee: v => `$${v.k} ${v.k > 0 ? '<' : v.k < 0 ? '>' : '='} ${4 * v.k}$`, dice: v => (v.k > 0 ? 'Por un positivo, el 4 sigue siendo el mayor.' : v.k < 0 ? 'Pasaron al otro lado del 0: el orden se volteó.' : 'Por 0, los dos caen en el mismo punto.'),
  };
  // El mar: el pez en −5 y el buzo donde lo lleves.
  M['nr-nm-buzo'] = {
    alto: 184, v: { x: -2 },
    mandos: { x: { et: 'Dónde está el buzo', min: -9, max: 0, paso: 1, cara: 'v', en: v => [206, 28 - v.x * 16], de: (x, y) => (28 - y) / 16 } },
    calc: v => ({ d: v.x + 5 }),
    dib: v => H.noche(184) + H.r(0, 28, 340, 156, 'agua2', 0) + H.p('M0 28 Q42 22 85 28 T170 28 T255 28 T340 28 V36 H0 Z', 'agua') + H.barco(272, 31, 0.36) + H.l(50, 28, 50, 172, 'lib') + lista(10, i => H.l(44, 28 + i * 16, 56, 28 + i * 16, 'lib fino') + H.t(36, 33 + i * 16, sg(-i), 's', 'end')).join('')
      + H.g(112, 108, 1, H.e(0, 0, 18, 9, 'fuego') + H.p('M-14 0 L-28 -9 V9 Z', 'fuego') + H.c(10, -2, 2, 'ojo'), 0, 'pez') + H.l(50, 108, 82, 108, 'lib fino pun') + H.g(170, 28 - v.x * 16, 1, H.r(-14, -6, 24, 11, 'tela2', 5) + H.r(-12, -12, 16, 6, 'oro', 3) + H.c(14, -1, 7, 'piel1') + H.r(13, -5, 8, 6, 'vidrio', 2) + H.p('M-14 0 L-28 -7 M-14 2 L-28 8', 'lig grueso'), 0, 'buzo') + H.t(300, 176, 'metros', 's hm'),
    lee: v => `$${v.x} ${v.x < -5 ? '<' : v.x > -5 ? '>' : '='} -5$`, dice: v => (v.x < -5 ? `El buzo está más abajo que el pez: ${sg(v.x)} es menor que −5.` : v.x > -5 ? `El buzo está más arriba que el pez: ${sg(v.x)} es mayor que −5.` : 'El buzo y el pez están a la misma altura.'),
  };
  // Una recta que muestra qué números cumplen; p: el que se prueba.
  const DEX = q => 170 + (q + 2) * 24;
  M['nr-nm-despeja'] = {
    ...quieta, alto: 168, v: { z: 0, p: 2, vp: 0, t: '−3x + 2 > 14', r: '' },
    dib: v => H.noche(168) + H.t(170, 38, v.t, 'B ho') + eje(DEX(-8), DEX(4), -8, 4, 112, 1, 26) + H.f(v.z, H.r(16, 107, DEX(-4) - 16, 10, 'lima', 4) + H.c(DEX(-4), 112, 9, 'lima') + H.c(DEX(-4), 112, 5, 'cielo'), 'zona') + H.f(v.vp, H.p(`M${R(DEX(v.p))} 100 l-8 -13 h16 Z`, 'oro') + H.t(DEX(v.p), 80, v.r, 'b ho'), 'prueba'),
  };
  // Se prueba un número en a·x + b (op) c.
  const prueba = (a, b, op, c, cen, txt) => { const VX = q => 170 + (q - cen) * 24, val = x => a * x + b, ok = x => (op === '>' ? val(x) > c : val(x) <= c); return {
    alto: 172, v: { x: 0 },
    mandos: { x: { et: 'El número que pruebas', min: cen - 6, max: cen + 6, paso: 1, cara: 'h', en: v => [VX(v.x), 128], de: x => (x - 170) / 24 + cen } },
    calc: v => ({ y: val(v.x), ok: ok(v.x) }),
    dib: v => { const x = R(v.x), si = ok(x); return H.noche(172) + H.t(118, 38, txt, 'b') + H.t(118, 76, `${sg(val(x))} ${op === '>' ? '>' : '≤'} ${sg(c)}`, `B ${si ? 'hl' : 'hr'}`) + H.f(1, H.c(272, 50, 24, si ? 'verde' : 'rojo') + H.p(si ? 'M261 50 L269 59 L284 41' : 'M263 41 L281 59 M281 41 L263 59', 'lib grueso'), si ? 'si' : 'no') + H.t(272, 94, si ? 'cumple' : 'no cumple', `s ${si ? 'hl' : 'hr'}`) + eje(VX(cen - 6), VX(cen + 6), cen - 6, cen + 6, 128, 1, 28); },
    lee: v => `$${a} \\cdot ${v.x < 0 ? `(${v.x})` : v.x}${b ? ` + ${b}` : ''} = ${val(v.x)}$`, dice: v => `Con x = ${sg(v.x)} da ${sg(val(v.x))}: ${ok(v.x) ? 'sí cumple' : 'no cumple'}.`,
  }; };
  M['nr-nm-cumple5'] = prueba(-5, 4, '≤', -6, 1, '−5x + 4 ≤ −6'); M['nr-nm-cumple2'] = prueba(-2, 0, '>', 6, -2, '−2x > 6');
  // Un tramo de la recta con sus bordes; ia, ib: 1 si sigue sin fin por ese lado.
  const TRX = q => 26 + q * 12;
  M['nr-nm-tramo'] = {
    ...quieta, alto: 168, v: { a: 9, b: 17, on: 0, ia: 0, ib: 0, casa: 1, t: '' },
    dib(v) { const x0 = TRX(v.a) * (1 - v.ia) + 10 * v.ia, x1 = TRX(v.b) * (1 - v.ib) + 330 * v.ib; return H.noche(168) + H.f(v.casa, H.columna(118, 82, 0.42) + H.columna(150, 82, 0.42) + H.columna(182, 82, 0.42) + H.columna(214, 82, 0.42) + H.p('M104 44 L166 22 L228 44 Z', 'piedra') + H.r(104, 82, 124, 6, 'piedra2'), 'museo') + H.f(1, H.r(x0, 111, x1 - x0, 10, 'lima', 3), 'zona') + eje(TRX(0), TRX(24), 0, 24, 116, 3, 28)
      + H.f(1 - v.ia, H.c(TRX(v.a), 116, 9, 'lima'), 'ea') + H.f(1 - v.ib, H.c(TRX(v.b), 116, 9, 'lima') + H.f(v.on, H.c(TRX(v.b), 116, 5, 'cielo'), 'vacia'), 'eb') + H.f(v.ib, H.p('M320 104 L334 116 L320 128 Z', 'lima'), 'fb') + H.f(v.ia, H.p('M20 104 L6 116 L20 128 Z', 'lima'), 'fa') + H.t(170, 62, v.casa > 0.5 ? '' : v.t, 'B ho'); },
  };
  // El tren de los niños: suben de 4 años a menos de 9.
  const EDX = q => 38 + (q - 1) * 24;
  M['nr-nm-tren'] = {
    alto: 184, v: { x: 5 },
    mandos: { x: { et: 'Edad', min: 1, max: 12, paso: 1, cara: 'h', en: v => [EDX(v.x), 146], de: x => (x - 38) / 24 + 1 } },
    calc: v => ({ ok: v.x >= 4 && v.x < 9 }),
    dib: v => H.noche(184) + H.r(EDX(4), 141, EDX(9) - EDX(4), 10, 'lima', 3) + eje(EDX(1), EDX(12), 1, 12, 146, 1, 28) + H.c(EDX(4), 146, 7, 'lima') + H.c(EDX(9), 146, 7, 'lima') + H.c(EDX(9), 146, 4, 'cielo') + H.g(R(EDX(v.x) * 10) / 10, 130, 0.4 + v.x * 0.03, H.persona(0, 0, 1, { tela: 2, mano: [14, -18] }), 0, 'nino')
      + H.r(214, 14, 112, 30, 'papel', 5) + tinta(270, 34, '[4, 9) años', 'b') + H.g(20, 20, 1, H.r(0, 0, 40, 18, 'rojo2', 4) + H.r(46, 4, 26, 14, 'azul', 3) + H.r(78, 4, 26, 14, 'oro', 3) + H.r(4, -8, 10, 9, 'gris') + lista(6, i => H.c(9 + i * 18, 21, 5, 'gris2')).join(''), 0, 'tren') + H.t(170, 62, R(v.x) >= 4 && R(v.x) < 9 ? 'puede subir' : 'no puede subir', `b ${R(v.x) >= 4 && R(v.x) < 9 ? 'hl' : 'hr'}`),
    lee: v => `$${v.x} ${v.x >= 4 && v.x < 9 ? '\\in' : '\\notin'} [4, 9)$`, dice: (v, c) => (c.ok ? `Con ${v.x} años puede subir.` : v.x === 9 ? 'Con 9 ya no: el 9 lleva paréntesis.' : `Con ${v.x} ${v.x === 1 ? 'año' : 'años'} queda fuera del tramo.`),
  };
  // Un tramo como «estar cerca del centro»; recta de 0 a 30.
  const CEX = q => 26 + q * 9.6;
  M['nr-nm-cerca'] = {
    ...quieta, alto: 168, v: { a: 9, b: 14, c: 14, cen: 0, t: '' },
    dib: v => H.noche(168) + H.f(1, H.r(CEX(v.a), 107, CEX(v.b) - CEX(v.a), 10, 'lima', 3), 'zona') + eje(CEX(0), CEX(30), 0, 30, 112, 5, 28) + H.f(1, H.c(CEX(v.a), 112, 8, 'lima'), 'a') + H.f(1, H.c(CEX(v.b), 112, 8, 'lima'), 'b') + H.f(v.cen, H.c(CEX(v.c), 112, 8, 'oro') + H.p(`M${R(CEX(v.c))} 98 Q${R(CEX((v.a + v.c) / 2))} 66 ${R(CEX(v.a))} 98 M${R(CEX(v.c))} 98 Q${R(CEX((v.b + v.c) / 2))} 66 ${R(CEX(v.b))} 98`, 'lio'), 'compas') + H.t(170, 40, v.t, 'B ho') + H.t(CEX(v.a), 164, R(v.a), 's hl') + H.t(CEX(v.b), 164, R(v.b), 's hl'),
  };
  M['nr-nm-centro'] = {
    alto: 172, v: { c: 10 },
    mandos: { c: { et: 'Dónde está el centro', min: 7, max: 23, paso: 1, cara: 'h', en: v => [CEX(v.c), 116], de: x => (x - 26) / 9.6 } },
    calc: v => ({ i: v.c - 6, d: 24 - v.c }),
    dib: v => H.noche(172) + H.r(CEX(6), 111, CEX(24) - CEX(6), 10, 'lima', 3) + eje(CEX(0), CEX(30), 0, 30, 116, 3, 28) + H.c(CEX(6), 116, 8, 'lima') + H.c(CEX(24), 116, 8, 'lima') + H.f(1, H.p(`M${R(CEX(v.c))} 98 Q${R(CEX((6 + v.c) / 2))} 50 ${R(CEX(6))} 104`, 'lia'), 'ai') + H.f(1, H.p(`M${R(CEX(v.c))} 98 Q${R(CEX((24 + v.c) / 2))} 50 ${R(CEX(24))} 104`, 'lio'), 'ad') + H.t(92, 40, `a la izquierda ${R(v.c) - 6}`, 'b ha') + H.t(250, 40, `a la derecha ${24 - R(v.c)}`, 'b ho'),
    lee: (v, c) => `$${v.c} - 6 = ${c.i},\\ \\ 24 - ${v.c} = ${c.d}$`, dice: (v, c) => (c.i === c.d ? 'Los dos bordes quedan a la misma distancia: es el centro.' : `Un borde está a ${c.i} y el otro a ${c.d}: todavía no es el centro.`),
  };
  // Un tornillo que debe medir 60 mm, con 3 de tolerancia.
  M['nr-nm-pieza'] = {
    alto: 172, v: { x: 60 },
    mandos: { x: { et: 'Largo del tornillo', min: 53, max: 66, paso: 1, cara: 'h', en: v => [40 + v.x * 4, 78], de: x => (x - 40) / 4 } },
    calc: v => ({ d: Math.abs(v.x - 60) }),
    dib: v => { const X = 40 + v.x * 4, ok = Math.abs(R(v.x) - 60) <= 3; return H.noche(172) + H.r(268, 40, 24, 76, 'verde', 3) + H.r(279, 34, 2, 88, 'papel') + H.r(40, 58, 22, 40, 'gris', 4) + H.f(1, H.r(60, 67, X - 60, 22, 'piedra', 3) + H.p(lista(Math.max(1, Math.floor((X - 84) / 9)), i => `M${80 + i * 9} 67 l5 22`).join(' '), 'lig fino'), 'tornillo') + H.t(150, 34, `${R(v.x)} mm`, `B ${ok ? 'hl' : 'hr'}`) + H.t(280, 142, '60 ± 3', 'b ho') + H.t(150, 142, ok ? 'se acepta' : 'se devuelve', `b ${ok ? 'hl' : 'hr'}`); },
    lee: (v, c) => `$|${v.x} - 60| = ${c.d}$`, dice: (v, c) => (c.d > 3 ? `Se aleja ${c.d} mm de 60: no se acepta.` : c.d ? `Se aleja ${c.d} mm de 60: se acepta.` : 'Mide justo 60 mm.'),
  };
  // Un camión de 6 t con cajas de 3 t; el puente aguanta 20 t.
  M['nr-nm-puente20'] = {
    alto: 184, v: { x: 1 },
    mandos: { x: { et: 'Cajas en el camión', min: 0, max: 6, paso: 1, cara: 'v', en: v => [146, 112 - v.x * 15], de: (x, y) => (112 - y) / 15 } },
    calc: v => ({ p: 6 + 3 * v.x }),
    dib: v => { const p = 6 + 3 * R(v.x), mal = p > 20; return H.noche(184) + H.p(`M0 140 Q170 ${mal ? 166 : 140} 340 140 V152 Q170 ${mal ? 178 : 152} 0 152 Z`, mal ? 'rojo2' : 'piedra') + H.r(20, 152, 16, 32, 'piedra2') + H.r(304, 152, 16, 32, 'piedra2') + H.f(1, H.r(92, 112, 92, 10, 'gris', 2) + H.p('M188 122 V88 H210 L222 106 V122 Z', 'azul') + H.p('M194 94 H207 L214 106 H194 Z', 'vidrio') + [108, 128, 206].map(x => H.c(x, 128, 10, 'pelo') + H.c(x, 128, 4, 'gris')).join(''), 'camion') + lista(6, i => H.f(c01(v.x - i), H.r(108, 97 - i * 15, 38, 14, 'oro', 2) + H.l(127, 97 - i * 15, 127, 111 - i * 15, 'lig fino'), `cj${i}`)).join('') + H.r(238, 18, 90, 48, 'papel', 6) + tinta(283, 38, 'máximo', 's') + tinta(283, 58, '20 t', 'b') + H.t(52, 40, `${p} t`, `B ${mal ? 'hr' : 'hl'}`) + H.t(52, 62, mal ? 'no pasa' : 'pasa', `s ${mal ? 'hr' : 'hl'}`); },
    lee: (v, c) => `$3 \\cdot ${R(v.x)} + 6 = ${c.p}$`, dice: (v, c) => (c.p > 20 ? `Pesa ${c.p} toneladas: el puente no aguanta.` : `Pesa ${c.p} toneladas: puede pasar.`),
  };
  M['nr-nm-v12d'] = hisVueltas([
    () => H.suelo(144, 180, 'tierra2') + H.r(82, 84, 7, 62, 'gris') + H.c(85, 56, 36, 'rojo') + H.c(85, 56, 27, 'papel') + tinta(85, 65, '80', 'B') + H.carro(178, 146, 0.98),
    () => H.r(112, 10, 104, 162, 'papel', 8) + H.r(120, 18, 88, 138, 'vidrio', 5) + H.p('M120 64 H208 M120 108 H208', 'lig') + lista(4, i => H.r(128 + i * 20, 38, 12, 24, 'azul', 3) + H.r(130 + i * 20, 33, 8, 6, 'gris')).join('') + lista(4, i => H.r(128 + i * 20, 84, 12, 22, 'verde', 3) + H.r(130 + i * 20, 79, 8, 6, 'gris')).join('') + H.t(276, 78, '2 a 8 °C', 'b ho') + H.t(56, 78, 'vacunas', 'hm'),
    () => H.r(40, 30, 260, 128, 'agua2', 8) + H.p('M40 142 Q110 130 170 142 T300 142 V158 H40 Z', 'barro') + H.p('M80 142 Q70 112 84 92 M92 142 Q100 116 90 100 M262 142 Q252 110 266 86', 'liv') + H.g(170, 84, 1, H.e(0, 0, 24, 13, 'oro') + H.p('M-18 0 L-38 -14 V14 Z', 'oro') + H.p('M-4 -12 V12 M8 -11 V11', 'lib') + H.c(15, -3, 2.4, 'ojo'), 0, 'pececito') + H.t(170, 22, 'de 24 a 28 °C', 'b ho'),
    () => H.r(48, 14, 244, 134, 'gris2', 10) + H.r(58, 24, 224, 114, 'negro', 5) + H.t(76, 56, 'si (vidas < 1):', 'b ha', 'start') + H.t(100, 86, 'fin del juego', 'b hl', 'start') + H.t(76, 118, 'si no: sigue', 'b ho', 'start') + H.r(130, 152, 80, 9, 'gris', 3),
  ]);

  xpNarra('alg-12d', {
    historia: simMira('nr-nm-harriot', 'Hay dos signos que escribes desde pequeño. Esta es la historia del **libro** donde se vieron por primera vez.', {}, [
      ['En 1609, Thomas Harriot apuntó un telescopio a la Luna y la dibujó. No lo publicó.', { dib: 1 }],
      ['Así era siempre: escribía muchísimo y guardaba todo. Murió en 1621.', { pila: 1 }],
      ['Diez años después, sus amigos imprimieron un libro con sus papeles.', { lib: 1 }],
      ['Allí salieron dos signos nuevos: uno que se abre y otro que se cierra.', { s: 1 }],
      ['Parecen fáciles. Pero a veces hay que voltearlos. ¿Cuándo?', { q: 1, l1: '¿cuándo se voltean?' }],
    ], 'El signo siempre se **abre** hacia el número mayor.'),
    recuerda: xpLazo('ari-signos-1', simHaz('nr-nm-buzo', 'El pez está en −5. Baja **al buzo** hasta que quede **3 metros por debajo** del pez.',
      { hasta: (c, v) => v.x === -8, sol: { x: -8 }, predice: { q: '¿Cuál es menor?', ops: ['−5', '−8', 'Son iguales'], bien: 1, porque: 'Menor es más abajo, o más a la izquierda: −8 < −5.' } }, '$a < b$ quiere decir que $b - a$ es **positivo**: $-5 - (-8) = 3$.')),
    ideas: [
      ['Lo mismo a los dos lados', ['rr-signo-tras', 'rr-balanza-voltea'],
        simMira('nr-nm-par', '2 es menor que 5. ¿Qué pasa si a los dos les haces **lo mismo**?', {}, [
          ['Súmales 4. Se corren juntos, y el orden sigue.', { s: 4, t: 'sumar 4' }, '$2 + 4 < 5 + 4$'],
          ['Multiplica por 2. Se separan, pero el orden sigue.', { s: 0, k: 2, t: 'por 2' }, '$4 < 10$'],
          ['Ahora por −2. Pasan al otro lado del 0, y el que iba adelante queda atrás.', { k: -2, t: 'por −2' }, '$-4 > -10$'],
          ['Ahí es cuando se voltea: al multiplicar o dividir por un negativo.', { k: -1, t: 'por −1' }, '$-2 > -5$'],
          ['Si también vale que sean iguales, se añade una raya: menor o igual.', { a: 5, k: 1, t: 'iguales' }, '$5 \\le 5$'],
        ], 'Solo multiplicar o dividir por un **negativo** voltea el signo. Sumar y restar, nunca.'),
        xpLazo('ari-signos-3', simHaz('nr-nm-pork', 'Aquí están 1 y 4. Arrastra **el punto del 4** hasta −12: los dos se multiplican por lo mismo.',
          { hasta: (c, v) => v.k === -3, sol: { k: -3 }, predice: { q: 'Por −3 quedan −3 y −12. ¿Cuál es mayor?', ops: ['−12', 'Iguales', '−3'], bien: 2, porque: '−3 está más a la derecha. Antes 1 < 4; ahora −3 > −12.' } }, 'Los puntos se reflejan en el 0, como en un **espejo**: por eso cambian de orden.'))],
      ['Buscar los que cumplen', ['rr-cumplen'],
        simMira('nr-nm-despeja', '¿Qué números cumplen **−3x + 2 > 14**? No es uno: son muchos.', {}, [
          ['Quita 2 de los dos lados. El signo no cambia.', { t: '−3x > 12' }, '$-3x > 12$'],
          ['Divide entre −3, que es negativo. El signo se voltea.', { t: 'x < −4', z: 1 }, '$x < -4$'],
          ['Prueba uno del tramo: con −5 da 17, y 17 es mayor que 14. Sirve.', { p: -5, vp: 1, r: '17' }, '$-3 \\cdot (-5) + 2 = 17$'],
          ['Prueba el borde: con −4 da 14 justo. No es mayor que 14: no cuenta.', { p: -4, r: '14' }, '$-3 \\cdot (-4) + 2 = 14$'],
        ], 'Despeja, voltea si divides por un negativo, y **prueba** el borde.'),
        simHaz('nr-nm-cumple5', 'Ahora **−5x + 4 ≤ −6**. Mueve **x** hasta el primer entero que cumple.',
          { hasta: (c, v) => v.x === 2, sol: { x: 2 }, predice: { q: 'Al despejar queda…', ops: ['x ≤ 2', 'x ≥ 2', 'x ≥ −2'], bien: 1, porque: '−5x ≤ −10. Al dividir entre −5 se voltea: x ≥ 2.' } }, 'Con $x = 2$ da $-6$, y $-6 \\le -6$ es cierto: aquí el **borde** sí cuenta.')],
      ['Tramos con sus bordes', ['rr-tramo-carretera', 'rr-intervalo-lee'],
        simMira('nr-nm-tramo', 'Un tramo de la recta se llama **intervalo**. Mira las horas de un museo.', {}, [
          ['Abre a las 9 en punto. A las 17 ya está cerrado.', { on: 1 }, '$9 \\le x < 17$'],
          ['El 9 cuenta: bolita rellena, corchete. El 17 no: bolita vacía, paréntesis.', { casa: 0, t: '[9, 17)' }, '$[9, 17)$'],
          ['Del 5 en adelante no hay final. Se escribe con el signo de infinito.', { a: 5, ib: 1, t: '[5, ∞)' }, '$x \\ge 5 \\iff [5, \\infty)$'],
          ['Del 8 hacia atrás, contando el 8. El infinito siempre va con paréntesis.', { b: 8, ib: 0, ia: 1, on: 0, t: '(−∞, 8]' }, '$x \\le 8 \\iff (-\\infty, 8]$'],
        ], '**Corchete**: el borde cuenta. **Paréntesis**: no cuenta.'),
        xpLazo('alg-0a', simHaz('nr-nm-tren', 'Al tren suben los de **[4, 9)** años. Mueve **la edad** hasta la mayor edad entera que puede subir.',
          { hasta: (c, v) => v.x === 8, sol: { x: 8 }, predice: { q: '¿Puede subir quien ya cumplió 9?', ops: ['Sí', 'No', 'Solo con 9 justos'], bien: 1, porque: 'El 9 lleva paréntesis: no pertenece. El 4 sí, porque lleva corchete.' } }, 'Un intervalo es un **conjunto**: $8 \\in [4, 9)$ y $9 \\notin [4, 9)$.'))],
      ['Cerca de un número', ['rr-calibrador', 'rr-centro-radio'],
        simMira('nr-nm-cerca', 'El valor absoluto de una resta es una **distancia**.', {}, [
          ['De 9 a 14 hay 5, se mire desde donde se mire.', { t: '|14 − 9| = 5' }, '$|14 - 9| = |9 - 14| = 5$'],
          ['Estar a 4 o menos del 14 es estar entre 10 y 18.', { a: 10, b: 18, cen: 1, t: '|x − 14| ≤ 4' }, '$|x - 14| \\le 4 \\iff 10 \\le x \\le 18$'],
          ['Al revés también: el centro de 10 y 18 es la mitad de su suma.', { t: '(10 + 18) ÷ 2 = 14' }, '$\\tfrac{10 + 18}{2} = 14$'],
          ['Así se fabrica. Una pieza de 20, con 2 de error, puede medir de 18 a 22.', { a: 18, b: 22, c: 20, t: '|x − 20| ≤ 2' }, '$|x - 20| \\le 2$'],
        ], '$|x - c| \\le t$ dice: estar **a lo sumo** a $t$ del centro $c$.'),
        simHaz('nr-nm-pieza', 'Este tornillo debe cumplir **|x − 60| ≤ 3**. Acorta **la punta** hasta la menor medida que se acepta.',
          { hasta: (c, v) => v.x === 57, sol: { x: 57 }, predice: { q: '¿Cuál es la menor que se acepta?', ops: ['63', '57', '3'], bien: 1, porque: '60 − 3 = 57. Hacia el otro lado, la mayor es 63.' } }, 'El error cuenta para los **dos lados**: de $57$ a $63$.'),
        simHaz('nr-nm-centro', 'Este tramo va de **6 a 24**. Mueve **el centro** hasta que quede a la misma distancia de los dos bordes.',
          { hasta: (c, v) => v.c === 15, sol: { c: 15 }, predice: { q: '¿Cuál es el centro?', ops: ['18', '30', '15'], bien: 2, porque: '(6 + 24) ÷ 2 = 15. El 18 es el largo de todo el tramo.' } }, 'De 6 a 24 se escribe $|x - 15| \\le 9$: el 9 es la **mitad** del largo.')],
    ],
    aparece: simMira('nr-nm-v12d', 'Las desigualdades ponen **límites** en todas partes.', {}, [
      ['La señal de velocidad no pide ir a 80. Pide no pasar de 80.', {}, '$v \\le 80$'],
      ['Muchas vacunas se guardan de 2 a 8 grados: a lo sumo a 3 del 5.', { s: 1 }, '$|x - 5| \\le 3$'],
      ['En un acuario tropical, el agua se cuida entre 24 y 28 grados.', { s: 2 }, '$|x - 26| \\le 2$'],
      ['Y un videojuego compara a cada instante: si te queda menos de una vida, terminó.', { s: 3 }, '$x < 1$'],
    ], 'Un límite deja pasar **un tramo** entero de números, no uno solo.'),
    error: simHaz('nr-nm-cumple2', 'Error común: de **−2x > 6** sacar x > −3. El 0 es mayor que −3, y mira: no cumple. Mueve **x** hasta el primero que sí.',
      { hasta: (c, v) => v.x === -4, sol: { x: -4 }, predice: { q: 'Bien despejado, ¿cómo queda?', ops: ['x < −3', 'x > −3', 'x < 3'], bien: 0, porque: 'Se divide entre −2 y se voltea. Con −4 da 8, y 8 > 6.' } }, 'Si dudas del signo, **prueba un número**: es la forma más rápida de saber.'),
    errorJuegos: [],
    problema: xpLazo('ari-operar-5', simHaz('nr-nm-puente20', 'El camión vacío pesa 6 toneladas y cada caja, 3. El puente aguanta **20**. Carga **todas las cajas** que pueda llevar.',
      { hasta: (c, v) => v.x === 4, sol: { x: 4 }, predice: { q: '¿Cuántas cajas como máximo?', ops: ['5', '4', '6'], bien: 1, porque: '3 · 4 + 6 = 18 pasa. Con 5 son 21, y se pasa.' } }, '$3x + 6 \\le 20$ da $3x \\le 14$. El mayor **entero** que cumple es $4$.')),
    final: simMira('nr-nm-harriot', 'Volvamos al **libro** de 1631. Falta contar una sorpresa.', { lib: 1, s: 1 }, [
      ['En los papeles de Harriot, esos signos se veían distintos.', { s: 0, q: 1, l1: 'no estaban así' }],
      ['Es probable que la forma que usas la escogiera quien preparó el libro.', { s: 1, l1: '¿quién los dibujó?' }],
      ['Sea de quien sea, la idea es buena: el lado abierto mira al mayor.', { l1: '2 < 5' }],
      ['Y ya sabes cuándo se voltea: al multiplicar o dividir los dos lados por un negativo.', { l1: '−2 > −5' }],
    ], 'Un buen signo **se explica solo** con mirarlo.'),
    cierre: 'Por un negativo, el orden se voltea. Los tramos se escriben con corchetes o paréntesis, y |x − c| ≤ t es estar cerca de c.',
  });
}
