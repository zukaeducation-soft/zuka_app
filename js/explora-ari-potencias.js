// Aritmética · «Potenciación y radicación» contado con historias (spec 2026-12-27-aritmetica-narrada): Britney Gallivan y los doce
// dobleces (alg-21a), Arquímedes y la arena del universo (alg-21b), Kepler y los años de los planetas (alg-22a), Lichtenberg y la
// hoja que no cambia de forma (alg-22b). Cada lección va con xpNarra (js/explora-molde.js), que reparte los ejercicios de
// js/courses/aritmetica-potencias.js entre las ideas. Los ejemplos son propios: no repiten los de los ejercicios, la evaluación ni
// el gimnasio. Reemplaza las explicaciones de js/explora-alg-mundos-3-5.js (este archivo carga después).
{
  const H = HIS, M = SIM.modelos, N = Math.round, cl = x => Math.max(0, Math.min(1, x || 0));
  const lista = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i)).join('');
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
  const sup = n => String(n).split('').map(c => SUP[c]).join('');
  const quieta = { mandos: {}, calc: () => ({}), lee: () => '', dice: () => '' };
  const tinta = (x, y, s, cls = '', a = 'middle') => `<text class="xt tinta ${cls}" x="${XPK.n(x)}" y="${XPK.n(y)}" style="text-anchor:${a}">${s}</text>`;
  const nom = (s, n) => s.replace(/data-xk="[^"]*"/, `data-xk="${n}"`);
  const mil = simMil, media = x => cl(2 * x - 1);

  // ============================================================================================== alg-21a · doce dobleces
  // Un fajo de papel visto de lado: esquina de abajo a la izquierda en (x, y), ancho w, `capas` hojas de grueso t y fondo d.
  const fajo = (x, y, w, capas, t = 3, cls = 'papel', d = 20) => {
    const h = capas * t, q = d * 0.55, k = Math.min(capas, 32), e = h / k;
    return H.p(`M${XPK.n(x)} ${XPK.n(y - h)} L${XPK.n(x + d)} ${XPK.n(y - h - q)} H${XPK.n(x + w + d)} L${XPK.n(x + w)} ${XPK.n(y - h)} Z`, cls) + H.r(x, y - h, w, h, cls, 1)
      + H.p(`M${XPK.n(x + w)} ${XPK.n(y - h)} L${XPK.n(x + w + d)} ${XPK.n(y - h - q)} V${XPK.n(y - q)} L${XPK.n(x + w)} ${XPK.n(y)} Z`, cls === 'oro' ? 'barro2' : 'gris')
      + lista(k - 1, i => H.l(x + 1, y - (i + 1) * e, x + w - 1, y - (i + 1) * e, 'lin'));
  };
  // El salón y, al final, el centro comercial. n: dobleces de lo que hay en la mesa; largo: la tira por el piso.
  M['nr-pt-salon'] = {
    ...quieta, alto: 184, v: { n: 0, oro: 0, piz: 1, q: 0, no: 0, tira: 0, pila: 0, cap: 0 },
    dib(v) {
      const s0 = cl(1 - 2 * (v.tira + v.pila)), n = N(v.n);
      let s = H.noche(184) + H.suelo(146, 184);
      s += H.f(s0, H.r(112, 14, 204, 58, 'barro2', 5) + H.r(117, 19, 194, 48, 'hoja2', 3) + H.f(media(v.piz), H.t(214, 40, 'el reto', 's hm') + H.t(214, 58, '12 dobleces', 'b ho'), 'reto') + H.f(media(v.no), H.t(214, 40, 'nadie pasa', 's hm') + H.t(214, 58, 'de 7 u 8', 'b hr'), 'nadie') + H.f(media(v.q), H.t(214, 50, '¿por qué?', 'B ho'), 'duda')
        + H.mesa(216, 174, 1.6), 'aula');
      s += H.f(s0, H.g(0, 0, 1, fajo(148, 126, 130 / 2 ** Math.min(v.n, 2.6), 2 ** n, 2.4, v.oro > 0.5 ? 'oro' : 'papel', 16), 0, 'fajo'), 'enmesa');
      s += H.f(cl(2 * (v.tira + v.pila) - 1), lista(4, i => H.r(96 + i * 60, 34, 48, 70, 'gris2', 4) + H.r(100 + i * 60, 38, 40, 56, 'oro', 2)) + H.r(92, 24, 240, 7, 'piedra2', 2), 'vitrinas');
      s += H.f(cl(2 * v.tira - 1), H.g(0, 0, 1, H.p('M74 172 L88 162 H336 V172 Z', 'papel') + H.p('M74 172 H336 V175 H74 Z', 'gris') + H.c(82, 160, 11, 'papel') + H.c(82, 160, 4, 'gris2'), 0, 'tira') + H.t(214, 154, '1 200 metros', 'b ho'), 'larga');
      s += H.f(cl(2 * v.pila - 1), H.g(0, 0, 1, fajo(116, 174, 56, 30, 2.7, 'papel', 24), 0, 'pila') + H.f(v.cap, H.t(268, 132, '12 dobleces', 'hm') + H.t(268, 156, '4 096 capas', 'b ho'), 'cuantas'), 'monton');
      return s + nom(H.persona(50, 178, 1.35, { pelo: 'largo', tela: 2, mano: [22, -36 - 12 * v.oro] }), 'britney');
    },
  };
  // Una tira que se dobla: el borde derecho se lleva hacia la izquierda y el largo queda a la mitad. ver: m metros, c capas, f fracción.
  const DX = 24, DW = 272;
  M['nr-pt-doblez'] = {
    alto: 168, v: { n: 0, ver: 'c' },
    mandos: { n: { et: 'Dobleces', min: 0, max: 4, paso: 1, cara: 'h', en: v => [DX + DW / 2 ** v.n, 136], de: x => Math.log2(DW / Math.max(8, x - DX)) } },
    calc: v => ({ capas: 2 ** N(v.n), m: 1200 / 2 ** N(v.n) }),
    dib(v, K, c) {
      const w = DW / 2 ** v.n, n = N(v.n);
      return H.noche(168) + H.suelo(118, 168) + H.r(DX, 113, DW, 5, 'velo2', 2) + H.g(0, 0, 1, fajo(DX, 118, w, c.capas), 0, 'fajo')
        + H.t(316, 28, n === 1 ? '1 doblez' : `${n} dobleces`, 'hm', 'end') + H.t(316, 62, v.ver === 'm' ? `${mil(c.m)} m` : v.ver === 'f' ? `ancho: ${n ? `1/${2 ** n}` : '1'}` : c.capas === 1 ? '1 capa' : `${c.capas} capas`, 'B ho', 'end');
    },
    lee: (v, c) => { const n = N(v.n); return v.ver === 'm' ? `$1200 \\div ${2 ** n} = ${c.m}$` : v.ver === 'f' ? `$2^{${n ? -n : 0}} = ${n ? `\\tfrac{1}{${2 ** n}}` : 1}$` : `$2^{${n}} = ${c.capas}$`; },
    dice: (v, c) => (v.ver === 'm' ? `La tira mide ${mil(c.m)} metros de largo.` : v.ver === 'f' ? (N(v.n) ? `Quedó en 1 de ${2 ** N(v.n)} partes del ancho.` : 'Sin doblar: el ancho completo.') : `Con ${N(v.n)} dobleces hay ${c.capas} ${c.capas === 1 ? 'capa' : 'capas'}.`),
  };
  // Una caja de rollos de papel: k por arista; d dice si es una fila (1), un piso (2) o la caja entera (3).
  const rollo = (x, y, n) => H.g(x, y, 1, H.e(0, 0, 12, 5, 'gris') + H.r(-12, -19, 24, 19, 'papel') + H.r(3, -19, 9, 19, 'velo') + H.e(0, -19, 12, 5, 'papel') + H.e(0, -19, 11, 4.2, 'velo') + H.e(0, -19, 4, 1.7, 'negro'), 0, n);
  M['nr-pt-rollos'] = {
    alto: 180, v: { k: 1, d: 3, t: '' },
    mandos: { k: { et: 'Rollos por arista', min: 1, max: 4, paso: 1, cara: 'h', en: v => [62 + v.k * 27, 158], de: x => (x - 62) / 27 } },
    calc: v => ({ n: N(v.k) ** N(v.d) }),
    dib(v, K, c) {
      const k = N(v.k), d = N(v.d), J = d > 1 ? k : 1, L = d > 2 ? k : 1; let s = H.noche(180) + H.suelo(118, 180);
      for (let j = J - 1; j >= 0; j--) for (let l = 0; l < L; l++) for (let i = 0; i < k; i++) s += rollo(62 + i * 27 + j * 12, 140 - l * 23 - j * 9, `r${i}${j}${l}`);
      return s + H.t(262, 62, ['', 'una fila', 'un piso', 'una caja'][d], 'hm') + H.t(262, 90, `${c.n} ${c.n === 1 ? 'rollo' : 'rollos'}`, 'B ho') + H.t(262, 116, v.t || '', 'b hl');
    },
    lee: (v, c) => `$${Array(N(v.d)).fill(N(v.k)).join(' \\cdot ')} = ${c.n}$`,
    dice: (v, c) => `Con ${N(v.k)} por arista, la caja lleva ${c.n} ${c.n === 1 ? 'rollo' : 'rollos'}.`,
  };
  // Multiplicar por −2: la cinta se estira al doble y pasa al otro lado del doblez (el 0). par = 0: el menos queda afuera, −2ⁿ.
  const VU = 9, val2 = (n, par, b = 2) => (par ? (-b) ** n : -(b ** n)), entre = (f, x) => { const a = Math.floor(x), t = x - a; return f(a) + (t ? (f(a + 1) - f(a)) * t : 0); };
  M['nr-pt-voltea'] = {
    alto: 166, v: { n: 0, par: 1, b: '2' },
    mandos: { n: { et: 'Cuántos factores', min: 0, max: 4, paso: 1, cara: 'h', en: v => [170 + VU * entre(k => val2(k, v.par), v.n), 141], de: (x, y, v) => [0, 1, 2, 3, 4].reduce((a, k) => (Math.abs(170 + VU * val2(k, v.par) - x) < Math.abs(170 + VU * val2(a, v.par) - x) ? k : a), 0) } },
    calc: v => ({ r: val2(N(v.n), v.par > 0.5, +v.b) }),
    dib(v, K, c) {
      const n = N(v.n), par = v.par > 0.5, x = VU * entre(k => val2(k, par, +v.b), v.n);
      return H.noche(166) + H.r(20, 58, 150, 58, 'velo', 6) + H.g(0, 0, 1, H.r(Math.min(170, 170 + x), 70, Math.abs(x), 26, x < 0 ? 'rojo' : 'azul', 3) + H.r(Math.min(170, 170 + x), 88, Math.abs(x), 8, 'velo', 3), 0, 'cinta') + H.l(170, 52, 170, 104, 'lib pun')
        + H.l(20, 100, 320, 100, 'li') + [-16, -8, 8, 16].map(q => H.l(170 + q * VU, 97, 170 + q * VU, 104) + H.t(170 + q * VU, 116, String(q).replace('-', '−'), 's hm')).join('') + H.t(170, 116, '0', 's hm')
        + H.g(0, 0, 1, H.t(170, 24, n ? (par ? lista(n, () => `(−${v.b})`) : `−(${Array(n).fill(v.b).join(' · ')})`) : par ? '1' : '−1', 'b ho') + H.t(170, 46, `= ${String(c.r).replace('-', '−')}`, `b ${c.r < 0 ? 'hr' : 'ha'}`), 0, 'cuenta');
    },
    lee: (v, c) => `$${v.par > 0.5 ? `(-${v.b})` : `-${v.b}`}^{${N(v.n)}} = ${c.r}$`,
    dice: (v, c) => (v.par < 0.5 ? 'El menos está afuera: siempre queda a la izquierda del cero.' : N(v.n) ? `Van ${N(v.n)} vueltas al otro lado: queda ${c.r < 0 ? 'a la izquierda, negativo' : 'a la derecha, positivo'}.` : 'Todavía no hay factores: la cinta mide 1.'),
  };
  // Escalera de potencias de b: cada escalón hacia abajo divide entre b. Se ve el valor de lo ya pisado.
  const EY = i => 48 + i * 13, valE = (b, e) => (e >= 0 ? `${b ** e}` : `1/${b ** -e}`), texE = (b, e) => (e >= 0 ? `${b ** e}` : `\\tfrac{1}{${b ** -e}}`);
  M['nr-pt-escalon'] = {
    alto: 178, v: { b: '5', k: 3 },
    mandos: { k: { et: 'Exponente', min: -3, max: 3, paso: 1, cara: 'h', en: v => [38 + (3 - v.k) * 44, EY(3 - v.k) - 25], de: x => 3 - (x - 38) / 44 } },
    calc: v => ({ e: N(v.k) }),
    dib: (v, K, c) => H.noche(178) + [0, 1, 2, 3, 4, 5, 6].map(i => { const e = 3 - i, on = e === c.e; return H.r(17 + i * 44, EY(i), 42, 166 - EY(i), on ? 'oro' : e >= c.e ? 'azul' : 'gris2', 4) + (on || e >= c.e ? tinta(38 + i * 44, EY(i) + 17, `${v.b}${sup(e)}`, 'b') + tinta(38 + i * 44, EY(i) + 35, valE(v.b, e), 's') : H.t(38 + i * 44, EY(i) + 17, `${v.b}${sup(e)}`, 'b hm') + H.t(38 + i * 44, EY(i) + 35, '?', 's hm')); }).join(''),
    lee: (v, c) => `$${v.b}^{${c.e}} = ${texE(v.b, c.e)}$`,
    dice: (v, c) => (c.e === 3 ? `Arriba: ${v.b ** 3}. Cada escalón hacia abajo divide entre ${v.b}.` : `${valE(v.b, c.e + 1)} entre ${v.b} da ${valE(v.b, c.e)}.`),
  };
  // Lo que se cree (2 · n) y lo que pasa (2ⁿ), en pilas de papel.
  M['nr-pt-pilas'] = {
    alto: 180, v: { n: 4 },
    mandos: { n: { et: 'Dobleces', min: 1, max: 5, paso: 1, cara: 'v', en: v => [306, 160 - 4 * 2 ** v.n], de: (x, y) => Math.log2(Math.max(1, (160 - y) / 4)) } },
    calc: v => ({ a: 2 * N(v.n), b: 2 ** N(v.n) }),
    dib: (v, K, c) => H.noche(180) + H.suelo(160, 180) + H.g(0, 0, 1, fajo(64, 160, 60, c.a, 4, 'barro', 18), 0, 'mal') + H.g(0, 0, 1, fajo(206, 160, 60, c.b, 4, 'papel', 18), 0, 'bien')
      + H.t(16, 28, `${N(v.n)} ${N(v.n) === 1 ? 'doblez' : 'dobleces'}`, 'b hm', 'start') + H.t(94, 176, `2 · ${N(v.n)} = ${c.a}`, 'hr') + H.t(236, 176, `2${sup(N(v.n))} = ${c.b}`, 'hl'),
    lee: (v, c) => `$2 \\cdot ${N(v.n)} = ${c.a} \\qquad 2^{${N(v.n)}} = ${c.b}$`,
    dice: (v, c) => (c.a === c.b ? `Con ${N(v.n)} las dos pilas quedan iguales.` : `Se llevan ${c.b - c.a} capas de diferencia.`),
  };
  // Una hoja de 0.1 mm: a los n dobleces, la pila junto a una persona de 1.60 m.
  const PA = n => 2 ** n / 10000 * 45;
  M['nr-pt-altura'] = {
    alto: 184, v: { n: 10 },
    mandos: { n: { et: 'Dobleces', min: 10, max: 15, paso: 1, cara: 'v', en: v => [146, 168 - PA(v.n)], de: (x, y) => Math.log2(Math.max(4, 168 - y) / 45 * 10000) } },
    calc: v => ({ m: Math.round(2 ** N(v.n) / 100) / 100, c: 2 ** N(v.n) }),
    dib(v, K, c) {
      const h = PA(v.n);
      return H.noche(184) + H.suelo(168, 184) + [1, 2, 3].map(q => H.l(40, 168 - q * 45, 238, 168 - q * 45, 'li pun') + H.t(34, 172 - q * 45, `${q} m`, 's hm', 'end')).join('')
        + H.g(0, 0, 1, H.r(64, 168 - h, 58, h, 'papel', 1) + H.r(108, 168 - h, 14, h, 'velo', 1) + lista(Math.floor(h / 5), i => H.l(65, 165 - i * 5, 121, 165 - i * 5, 'lin')), 0, 'pila') + nom(H.persona(206, 170, 0.92, { tela: 3, piel: 2 }), 'alguien')
        + H.t(284, 100, `${N(v.n)} dobleces`, 'hm') + H.t(284, 122, `${mil(c.c)}`, 'b ho') + H.t(284, 138, 'capas', 's hm');
    },
    lee: (v, c) => `$2^{${N(v.n)}} = ${mil(c.c).replace(/ /g, '\\,')}$`,
    dice: (v, c) => `La pila mide ${c.m < 1 ? `${N(c.m * 100)} cm` : `${c.m} m`}.`,
  };
  const rama = (x, y, a, l, k) => { if (!k) return H.c(x, y, 2.6, 'rojo'); const p = [a - 0.42, a + 0.42].map(b => [x + l * Math.sin(b), y + l * Math.cos(b), b]); return p.map(q => H.l(x, y, q[0], q[1], k > 2 ? 'lir' : 'lir fino') + rama(q[0], q[1], q[2], l * 0.76, k - 1)).join(''); };
  M['nr-pt-v1'] = hisVueltas([
    () => [[1, 44], [2, 128], [4, 212], [8, 296]].map(([n, x]) => H.c(x, 86, 34, 'velo2') + lista(n, i => { const a = i / n * 6.283 + 0.4, d = n === 1 ? 0 : n === 2 ? 13 : 17, q = [24, 14, 11, 8.5][Math.log2(n)]; return H.c(x + d * Math.cos(a), 86 + d * Math.sin(a), q, 'barro') + H.c(x + d * Math.cos(a), 86 + d * Math.sin(a), q * 0.32, 'rojo'); }) + H.t(x, 146, n, 'b ho')).join(''),
    () => H.p('M160 20 V46', 'lib grueso') + H.g(0, 0, 1, H.p('M146 52 Q88 48 68 104 Q58 150 80 162 Q132 164 148 128 Z', 'velo2') + H.p('M174 52 Q232 48 252 104 Q262 150 240 162 Q188 164 172 128 Z', 'velo2'), 0, 'pulmon') + H.g(0, 0, 1, rama(160, 46, 0, 36, 5), 0, 'bronquios') + H.t(296, 40, '2 · 2 · 2…', 'ho'),
    () => H.r(30, 44, 280, 76, 'gris2', 8) + lista(10, i => H.r(41 + i * 26.5, 58, 20, 48, 'hueco', 6) + H.r(43 + i * 26.5, i % 3 ? 60 : 84, 16, 20, i % 3 ? 'lima' : 'gris', 4)) + H.t(170, 152, '10 interruptores: 1 024 mensajes', 'ho'),
    () => lista(8, i => H.r(24, 14 + i * 19, 40, 13, i % 2 ? 'azul' : 'oro', 3)) + lista(4, i => H.p(`M64 ${20.5 + i * 38} H86 V${39.5 + i * 38} H64 M86 ${30 + i * 38} H110`, 'lib fino') + H.r(110, 23 + i * 38, 40, 14, 'papel', 3)) + lista(2, i => H.p(`M150 ${30 + i * 76} H172 V${68 + i * 76} H150 M172 ${49 + i * 76} H196`, 'lib fino') + H.r(196, 42 + i * 76, 40, 14, 'papel', 3)) + H.p('M236 49 H258 V125 H236 M258 87 H276', 'lib fino') + H.p('M280 66 H312 Q312 92 300 96 V106 H308 V112 H284 V106 H292 V96 Q280 92 280 66 Z', 'oro'),
  ]);

  xpNarra('alg-21a', {
    historia: simMira('nr-pt-salon', 'Esta historia empieza con un reto que suena **facilísimo**: doblar por la mitad.', {}, [
      ['Pomona, California, 2001. En una clase lanzan un reto: doblar algo por la mitad doce veces.', {}],
      ['Suena fácil. Pero mucha gente repite que nadie pasa de siete u ocho dobleces.', { piz: 0, no: 1, n: 1 }],
      ['Britney Gallivan, de secundaria, lo logra con una lámina de oro finísima.', { oro: 1, n: 3, no: 0, piz: 1 }],
      ['Le piden repetirlo con papel. Y el papel se vuelve un ladrillo que ya nadie dobla.', { oro: 0, n: 4 }],
      ['Solo son doce dobleces. ¿Por qué cuesta tanto?', { piz: 0, q: 1 }],
    ], 'La respuesta está en **cuántas capas** hay después de cada doblez.'),
    recuerda: xpLazo('ari-operar-4', simHaz('nr-pt-doblez', 'Una tira de 1 200 m. Cada doblez la **divide entre 2**. Llévale el borde a la izquierda hasta que mida 150 m.',
      { v: { ver: 'm' }, hasta: (c, v) => v.n === 3, sol: { n: 3 }, predice: { q: '¿Cuántos dobleces hacen falta?', ops: ['3', '4', '8'], bien: 0, porque: '1 200, 600, 300, 150: tres mitades. Entre 8 queda dividida, pero en tres pasos.' } }, 'Tres veces entre 2 es lo mismo que una vez entre 8.')),
    ideas: [
      ['Doblar es multiplicar', ['pt-doblar'],
        simMira('nr-pt-doblez', 'Ahora no mires el largo. Cuenta las **capas** de papel.', {}, [
          ['Sin doblar hay una sola capa.', {}, '$1$'],
          ['Un doblez, y hay dos: una encima de la otra.', { n: 1 }, '$2$'],
          ['El segundo doblez vuelve dos cada una de las que ya había.', { n: 2 }, '$2 \\cdot 2 = 4$'],
          ['El tercero duplica otra vez.', { n: 3 }, '$2 \\cdot 2 \\cdot 2 = 8$'],
          ['Repetir el mismo factor se escribe corto, con un número pequeño arriba.', {}, '$2 \\cdot 2 \\cdot 2 = 2^3$'],
        ], 'Cada doblez **multiplica por 2**. Multiplicar repetido se llama **potencia**.'),
        simHaz('nr-pt-doblez', 'Dobla la tira hasta que tenga **16 capas**.',
          { hasta: c => c.capas === 16, sol: { n: 4 }, predice: { q: '¿Cuántos dobleces son?', ops: ['4', '8', '16'], bien: 0, porque: '8 es la mitad de 16, pero cada doblez duplica: 2, 4, 8, 16. Van cuatro.' } }, '$2^4 = 16$: cuatro dobleces, dieciséis capas.')],
      ['Base y exponente', ['pt-base-exp', 'pt-lado-area-vol'],
        simMira('nr-pt-rollos', 'Para tanto papel hacen falta **rollos**. Empácalos y aparecen otras potencias.', { k: 2, d: 1 }, [
          ['Una fila de 2 rollos.', { t: '2¹' }, '$2^1 = 2$'],
          ['Un piso: 2 filas de 2. Se dice «dos al cuadrado».', { d: 2, t: '2²' }, '$2 \\cdot 2 = 2^2$'],
          ['Una caja: 2 pisos iguales. Se dice «dos al cubo».', { d: 3, t: '2³' }, '$2 \\cdot 2 \\cdot 2 = 2^3$'],
          ['El número que se repite es la base. El pequeño, el exponente: cuántas veces va.', {}, '$\\text{base}^{\\,\\text{exponente}}$'],
          ['Con 4 por lado, un piso lleva 4 por 4.', { k: 4, d: 2, t: '4²' }, '$4^2 = 16$'],
        ], '**Base**: el factor que se repite. **Exponente**: cuántas veces se repite.'),
        simHaz('nr-pt-rollos', 'Alarga la arista de la caja hasta **3 rollos** de largo, 3 de fondo y 3 de alto.',
          { hasta: (c, v) => v.k === 3, sol: { k: 3 }, predice: { q: '¿Cuántos rollos lleva la caja?', ops: ['9', '27', '6'], bien: 1, porque: 'Un piso lleva 3 · 3 = 9, y son 3 pisos: 27. El exponente no multiplica a la base.' } }, '$3^3 = 27$, y no $3 \\cdot 3 = 9$.'),
        xpHaz('casillas', 'Escribe cada multiplicación como **potencia**.', { filas: [{ tex: '$6 \\cdot 6 \\cdot 6 \\cdot 6$', r: '6⁴' }, { tex: '$10 \\cdot 10 \\cdot 10$', r: '10³' }], fichas: ['6⁴', '4⁶', '10³', '30', '24'], pista: 'Cuenta cuántas veces aparece el factor: ese número es el exponente.' }, 'El factor es la base; las veces, el exponente.')],
      ['El signo y los paréntesis', ['pt-signo'],
        simMira('nr-pt-voltea', 'Doblar pasa el papel **al otro lado** de la raya. Eso hace también un factor negativo.', {}, [
          ['La raya del doblez es el cero. Multiplicar por −2 estira al doble y voltea.', { n: 1 }, '$(-2)^1 = -2$'],
          ['Otra vez por −2: vuelve a la derecha. Dos vueltas se cancelan.', { n: 2 }, '$(-2)^2 = 4$'],
          ['Con tres vueltas termina a la izquierda.', { n: 3 }, '$(-2)^3 = -8$'],
          ['Sin paréntesis, el exponente toca solo al 2. El menos espera afuera.', { n: 2, par: 0 }, '$-2^2 = -(2 \\cdot 2) = -4$'],
          ['Con base −1 solo importa si las vueltas son pares.', { par: 1, n: 4, b: '1' }, '$(-1)^{100} = 1 \\quad (-1)^{101} = -1$'],
        ], 'Base negativa: exponente **par** da positivo e **impar**, negativo. Sin paréntesis, el menos va al final.'),
        xpLazo('ari-signos-3', simHaz('nr-pt-voltea', 'Lleva la punta de la cinta hasta $(-2)^4$: **cuatro** vueltas.',
          { hasta: (c, v) => v.n === 4, sol: { n: 4 }, predice: { q: '¿Dónde termina?', ops: ['−16', '−8', '16'], bien: 2, porque: 'Cuatro vueltas son dos parejas, y cada pareja de menos da más: 4 · 4 = 16.' } }, 'Menos por menos da más: por eso los signos se cancelan **de dos en dos**.'))],
      ['Cero dobleces', ['pt-valen-igual'],
        simMira('nr-pt-doblez', '¿Y si vas **hacia atrás**, desdoblando? Cada paso divide entre 2.', { n: 3 }, [
          ['Tres dobleces, ocho capas.', {}, '$2^3 = 8$'],
          ['Desdobla una vez: la mitad.', { n: 2 }, '$2^2 = 4$'],
          ['Otra. Con exponente 1 queda la base sola.', { n: 1 }, '$2^1 = 2$'],
          ['Otra más: cero dobleces. No quedan cero capas, queda una.', { n: 0 }, '$2^0 = 1$'],
          ['Pasa con toda base que no sea cero. Aparte: uno por uno sigue dando 1, y cero por cero, 0.', { ver: 'f' }, '$1^9 = 1 \\quad 0^4 = 0$'],
        ], '$a^1 = a$ y $a^0 = 1$: sin dobleces, la hoja **sigue ahí**. ($0^0$ queda por fuera.)'),
        simHaz('nr-pt-escalon', 'En esta escalera la base es **5**. Baja la marca hasta el exponente **0**.',
          { hasta: c => c.e === 0, sol: { k: 0 }, predice: { q: '¿Cuánto vale 5⁰?', ops: ['0', '5', '1'], bien: 2, porque: '125, 25, 5… y 5 entre 5 da 1. El exponente 0 no vuelve cero a la potencia.' } }, '125, 25, 5, **1**: cada escalón divide entre la base.')],
      ['Exponente negativo', ['pt-escalera', 'pt-recorte'],
        simMira('nr-pt-escalon', 'La escalera **sigue bajando** después del 1. ¿Qué hay ahí?', { b: '2', k: 0 }, [
          ['Desde 1 se sigue dividiendo entre 2: un medio.', { k: -1 }, '$2^{-1} = \\tfrac12$'],
          ['Otro escalón: la mitad de un medio es un cuarto.', { k: -2 }, '$2^{-2} = \\tfrac14$'],
          ['Y otro: un octavo. Abajo está la potencia de siempre.', { k: -3 }, '$2^{-3} = \\tfrac{1}{2^3} = \\tfrac18$'],
          ['El menos del exponente no hace negativo el número: lo manda abajo.', { b: '10', k: -2 }, '$10^{-2} = \\tfrac{1}{100} = 0.01$'],
        ], '$a^{-n} = \\tfrac{1}{a^n}$: un pedazo **pequeño**, no un número negativo.'),
        xpLazo('ari-fracciones-4', simHaz('nr-pt-doblez', 'Mira el **ancho** que queda: la mitad, la mitad de la mitad… Dobla hasta tener **1/8** del ancho.',
          { v: { ver: 'f' }, hasta: (c, v) => v.n === 3, sol: { n: 3 }, predice: { q: '¿Qué potencia de 2 es 1/8?', ops: ['2⁻³', '2⁻⁸', '−2³'], bien: 0, porque: '1/8 es 1 entre 2 · 2 · 2: tres mitades seguidas. No es un número negativo.' } }, 'El mismo doblez hace dos cosas: $2^3$ capas y $2^{-3}$ del ancho.')),
        simHaz('nr-pt-escalon', 'Otra vez la base **5**. Baja hasta el exponente **−2**.',
          { v: { k: 0 }, hasta: c => c.e === -2, sol: { k: -2 }, predice: { q: '¿Cuánto vale 5⁻²?', ops: ['−25', '1/25', '−10'], bien: 1, porque: '1 entre 5 y otra vez entre 5: 1/25. Es pequeño, pero sigue siendo positivo.' } }, '$5^{-2} = \\tfrac{1}{5^2} = \\tfrac{1}{25}$')],
    ],
    aparece: simMira('nr-pt-v1', 'Duplicar una y otra vez: así trabajan también **el cuerpo** y las máquinas.', {}, [
      ['Empezaste siendo una célula. Se partió en dos, y cada una en dos: 2, 4, 8…', {}, '$2^3 = 8$'],
      ['Tus bronquios se dividen en dos unas 23 veces hasta llegar al fondo del pulmón.', { s: 1 }, '$2^{23}$'],
      ['Con diez interruptores de una memoria se pueden escribir 1 024 mensajes distintos.', { s: 2 }, '$2^{10} = 1024$'],
      ['Y un torneo va al revés: 8 equipos, y en tres rondas queda uno.', { s: 3 }, '$8 = 2^3$'],
    ], 'Donde cada cosa se vuelve dos, o tres, hay una **potencia**.'),
    error: simHaz('nr-pt-pilas', 'Hay quien cree que 4 dobleces dan **2 · 4** capas. Baja a 2 dobleces: ahí las dos pilas quedan **iguales**.',
      { hasta: c => c.a === c.b, sol: { n: 2 }, predice: { q: '¿Cuándo dan lo mismo 2 · n y 2ⁿ?', ops: ['Siempre', 'Solo en 1 y 2', 'Nunca'], bien: 1, porque: 'Con 1 doblez hay 2 y con 2 hay 4. Desde el tercero, multiplicar deja atrás a sumar.' } }, 'El exponente dice **cuántas veces**, no es otro factor: $2^3 = 8$.'),
    errorJuegos: [],
    problema: simHaz('nr-pt-altura', 'Una hoja tiene 0.1 mm de grueso. Dóblala hasta que la pila **pase** a una persona de 1.60 m.',
      { hasta: (c, v) => v.n === 14, sol: { n: 14 }, predice: { q: '¿Cuántos dobleces hacen falta?', ops: ['14', '160', '16 000'], bien: 0, porque: 'Con 13 mide 82 cm y el 14 la duplica: 1.64 m. Hacen falta 16 000 capas, no dobleces.' } }, '$2^{14} = 16\\,384$ capas de 0.1 mm: 1.64 m.'),
    final: simMira('nr-pt-salon', 'Vuelve con **Britney**. Ya sabes a qué se enfrentaba.', { q: 1, piz: 0, n: 4 }, [
      ['Hizo primero las cuentas: cada doblez duplica las capas y gasta papel en la curva.', {}],
      ['La salida: una tira larguísima y delgada. Papel higiénico, unos 1 200 metros.', { tira: 1, q: 0 }],
      ['27 de enero de 2002, en un centro comercial. Fueron siete u ocho horas de trabajo en el piso.', {}],
      ['Doce dobleces. La pila tenía miles de capas.', { tira: 0, pila: 1, cap: 1 }, '$2^{12} = 4096$'],
      ['¿Y uno más? Ese solo doblez agrega tantas capas como los doce anteriores juntos.', { cap: 0.99 }, '$2^{13} = 8192$'],
    ], 'Doce pasos parecen pocos. Pero no se suman: se **multiplican**.'),
    cierre: 'Una potencia repite un factor: la base dice cuál y el exponente, cuántas veces.',
  });

  // ============================================================================================== alg-21b · la arena del universo
  const ficha = (x, y, s, cls, n, q = 10) => H.g(x, y, 1, H.c(0, 0, q, cls) + H.c(-3, -3, q * 0.32, 'velo2') + tinta(0, 4, s, 's'), 0, n);
  const granos = (x, y, r, n) => lista(n, i => { const a = i * 2.39996, d = r * Math.sqrt((i + 0.5) / n) * 0.93; return H.c(x + d * Math.cos(a), y + d * Math.sin(a), 1.5 + (i % 3) * 0.35, i % 4 ? 'oro' : 'barro'); });
  M['nr-pt-arena'] = {
    ...quieta, alto: 186, v: { inf: 0, esf: 0, max: 0, q: 0, ord: 0, reg: 0, fin: 0, mas: 0 },
    dib: v => H.noche(186, { luna: [128, 32] }) + H.r(0, 116, 340, 40, 'agua') + H.r(0, 126, 340, 10, 'agua2') + H.p('M0 146 Q90 132 190 142 T340 136 V186 H0 Z', 'oro') + H.p('M150 158 Q206 104 262 154 Q208 168 150 158 Z', 'barro') + lista(26, i => H.c(12 + (i * 53) % 318, 164 + (i * 7) % 18, 1.4, 'barro2'))
      + H.f(media(v.esf), H.g(0, 0, 1, H.c(222, 76, 64, 'velo2') + granos(222, 76, 60, 130) + H.c(222, 76, 14, 'lib fino') + H.c(222, 76, 7, 'fuego') + H.c(235, 71, 3.4, 'azul') + H.c(222, 76, 64, 'lio pun'), 0, 'esfera'), 'bola')
      + H.f(media(v.inf), H.t(222, 76, '¿infinitos?', 'B hm'), 'inf') + H.f(media(v.max), H.t(222, 46, 'la última palabra', 'hm') + H.t(222, 76, '100 000 000', 'B ho'), 'max') + H.f(media(v.q), H.t(222, 80, '¿?', 'B hr'), 'q')
      + H.f(media(v.ord), H.t(222, 44, 'segundo orden', 'hm') + H.t(222, 72, 'desde 10⁸', 'B ho'), 'ord') + H.f(media(v.reg), H.t(222, 44, 'juntar es sumar', 'hm') + H.t(222, 72, '10⁸ · 10³ = 10¹¹', 'b hl'), 'reg')
      + H.f(media(v.fin), H.r(164, 146, 116, 30, 'negro', 8) + H.t(222, 167, '10⁶³ granos', 'b ho'), 'fin') + H.f(media(v.mas), H.t(222, 44, 'y aún quedaban', 'hm') + H.t(222, 72, 'nombres de sobra', 'b ho'), 'mas')
      + nom(H.persona(66, 176, 1.35, { pelo: 'barba', tela: 1, mano: [22, -34 - 16 * cl(v.esf + v.reg)] }), 'arquimedes'),
  };
  // Una cuerda de factores: m azules y n dorados. El total se cuenta de corrido.
  M['nr-pt-cuerda'] = {
    alto: 158, v: { m: 8, n: 0, b: '10', ox: 0 },
    mandos: { n: { et: 'Factores dorados', min: 0, max: 6, paso: 1, cara: 'h', en: v => [12 + v.ox + (v.m + v.n) * 21.5, 118], de: (x, y, v) => (x - 12 - v.ox) / 21.5 - v.m } },
    calc: v => ({ t: N(v.m) + N(v.n) }),
    dib(v, K, c) {
      const x = i => 22 + v.ox + i * 21.5, w = 21.5, m = v.m, n = v.n;
      return H.noche(158) + H.l(x(0) - 10, 82, x(m + n) - 10, 82, 'lib') + H.p(`M${x(0) - 8} 62 V54 H${x(m) - 14} V62`, 'lia fino') + H.t((x(0) + x(m) - w) / 2, 46, `${v.b}${sup(N(m))}`, 'b ha')
        + H.f(cl(n), H.p(`M${x(m) - 8} 62 V54 H${Math.max(x(m) - 6, x(m + n) - 14)} V62`, 'lio fino') + H.t((x(m) + x(m + n) - w) / 2, 46, `${v.b}${sup(Math.max(1, N(n)))}`, 'b ho'), 'dor')
        + lista(Math.ceil(m), i => ficha(x(i), 82, v.b, 'azul', `a${i}`)) + lista(Math.ceil(n), i => H.f(cl(n - i), ficha(x(m + i), 82, v.b, 'oro', `d${i}`), `fd${i}`)) + H.t(170, 18, `${c.t} factores`, 's hm');
    },
    lee: (v, c) => `$${v.b}^{${N(v.m)}} \\cdot ${v.b}^{${N(v.n)}} = ${v.b}^{${c.t}}$`,
    dice: (v, c) => `${N(v.m)} factores y ${N(v.n)} más: ${c.t} en total.`,
  };
  // Una fracción de factores: cada uno de abajo tacha uno de arriba.
  M['nr-pt-tacha'] = {
    alto: 172, v: { p: 6, q: 0 },
    mandos: { q: { et: 'Factores abajo', min: 0, max: 8, paso: 1, cara: 'h', en: v => [34 + v.q * 27, 150], de: x => (x - 34) / 27 } },
    calc: v => ({ e: N(v.p) - N(v.q) }),
    dib(v, K, c) {
      const x = i => 48 + i * 27, q = v.q, p = N(v.p);
      const una = (i, y, hay, ta, cls, n) => H.f(hay, H.g(x(i), y, 1, H.c(0, 0, 11.5, ta ? 'gris2' : cls) + (ta ? H.t(0, 4, '10', 's hm') + H.l(-10, 10, 10, -10, 'lir') : tinta(0, 4, '10', 's')), 0, n), `f${n}`);
      return H.noche(172) + H.l(30, 86, 270, 86, 'lib') + lista(p, i => una(i, 58, 1, i < N(q), 'azul', `n${i}`)) + lista(Math.ceil(q), i => una(i, 114, cl(q - i), i < p, 'rojo', `d${i}`))
        + H.t(306, 64, `10${sup(p)}`, 'b ha') + H.t(306, 120, `10${sup(N(q))}`, 'b hr') + H.t(48, 28, c.e > 0 ? `quedan ${c.e} arriba` : c.e < 0 ? `quedan ${-c.e} abajo` : 'no queda ninguno: 1', 'ho', 'start');
    },
    lee: (v, c) => `$\\dfrac{10^{${N(v.p)}}}{10^{${N(v.q)}}} = 10^{${c.e}}$`,
    dice: (v, c) => (c.e > 0 ? `Cada 10 de abajo se va con uno de arriba. Quedan ${c.e}.` : c.e === 0 ? 'Se van todos en parejas: queda 1.' : `Arriba ya no hay. Sobran ${-c.e} abajo.`),
  };
  // Bolsas iguales, cada una con m factores.
  M['nr-pt-bolsas'] = {
    alto: 176, v: { m: 8, g: 1, ox: 0, esf: 0 },
    mandos: { g: { et: 'Bolsas', min: 1, max: 5, paso: 1, cara: 'v', en: v => [52 + v.ox + v.m * 22, 31 + (v.g - 1) * 28], de: (x, y) => (y - 31) / 28 + 1 } },
    calc: v => ({ t: N(v.m) * N(v.g) }),
    dib(v, K, c) {
      const m = N(v.m), x = i => 34 + v.ox + i * 22;
      return H.noche(176) + lista(Math.ceil(v.g), j => H.f(cl(v.g - j), H.g(0, 31 + j * 28, 1, H.r(x(0) - 15, -13, m * 22 + 8, 26, 'barro2', 10) + lista(m, i => H.c(x(i), 0, 9.5, 'oro') + tinta(x(i), 4, '10', 's')), 0, `b${j}`) + (v.esf ? H.t(x(0) - 28, 35 + j * 28, ['ancho', 'fondo', 'alto', '', ''][j], 'hm', 'end') : ''), `fb${j}`))
        + H.t(298, 74, `${N(v.g)} ${N(v.g) === 1 ? 'bolsa' : 'bolsas'}`, 'hm') + H.t(298, 110, `10${sup(c.t)}`, 'B ho');
    },
    lee: (v, c) => `$(10^{${N(v.m)}})^{${N(v.g)}} = 10^{${c.t}}$`,
    dice: (v, c) => (N(v.g) === 1 ? `Una bolsa con ${N(v.m)} factores.` : `${N(v.g)} bolsas de ${N(v.m)} factores: ${c.t} en total.`),
  };
  // Un mosaico cuadrado: su lado es k·a (modo a) o k de d partes (modo f).
  M['nr-pt-mosaico'] = {
    alto: 182, v: { k: 1, d: '4', modo: 'a' },
    mandos: { k: { et: 'Lado', min: 1, max: 4, paso: 1, cara: 'xy', en: v => [78 + 128 / +v.d * v.k, 34 + 128 / +v.d * v.k], de: (x, y, v) => Math.max(x - 78, y - 34) / (128 / +v.d) } },
    calc: v => ({ n: N(v.k) ** 2 }),
    dib(v, K, c) {
      const d = +v.d, u = 128 / d, k = Math.ceil(v.k), f = v.modo === 'f', K0 = N(v.k);
      return H.noche(182) + H.r(70, 26, 128, 128, 'gris2', 4) + (f ? lista(d - 1, i => H.l(70 + u * (i + 1), 26, 70 + u * (i + 1), 154, 'lin') + H.l(70, 26 + u * (i + 1), 198, 26 + u * (i + 1), 'lin')) : '')
        + lista(k * k, i => { const a = i % k, b = Math.floor(i / k); return H.f(cl(v.k - Math.max(a, b)), H.g(70 + u * a, 26 + u * b, 1, H.r(1, 1, u - 2, u - 2, (a + b) % 2 ? 'azul' : 'oro', 3) + (f ? '' : tinta(u / 2, u / 2 + 5, 'a²')), 0, `t${a}${b}`), `ft${a}${b}`); })
        + H.t(70 + u * v.k / 2, 18, f ? `${K0}/${d}` : K0 === 1 ? 'a' : `${K0}a`, 'b hl') + H.t(270, 74, f ? 'del cuadrado' : 'cabe', 'hm') + H.t(270, 102, f ? `${c.n}/${d * d}` : `${c.n === 1 ? '' : c.n}a²`, 'B ho');
    },
    lee: (v, c) => (v.modo === 'f' ? `$\\left(\\tfrac{${N(v.k)}}{${v.d}}\\right)^2 = \\tfrac{${c.n}}{${v.d * v.d}}$` : `$(${N(v.k) === 1 ? '' : N(v.k)}a)^2 = ${c.n === 1 ? '' : c.n}a^2$`),
    dice: (v, c) => (v.modo === 'f' ? `${N(v.k)} ${v.k === 1 ? 'parte' : 'partes'} por lado: ${c.n} de ${v.d * v.d} cuadritos.` : `${c.n === 1 ? 'Cabe' : 'Caben'} ${c.n} ${c.n === 1 ? 'baldosa' : 'baldosas'} de lado a.`),
  };
  // Piezas de b² que se parten en dos de b.
  M['nr-pt-parte'] = {
    alto: 158, v: { b: '2', q: 3, s: 4, k: 0 },
    mandos: { k: { et: 'Piezas partidas', min: 0, max: 3, paso: 1, cara: 'h', limita: v => v.k <= v.q, en: v => [170 - (2 * v.q + v.s) * 13 + 52 * v.k, 122], de: (x, y, v) => (x - 170 + (2 * v.q + v.s) * 13) / 52 } },
    calc: v => ({ u: 2 * N(v.k) + N(v.s), f: N(v.q) - N(v.k) }),
    dib(v, K, c) {
      const o = 170 - (2 * v.q + v.s) * 13, B = v.b ** 2, x = i => o + 13 + i * 26, q = N(v.q), s = N(v.s);
      return H.noche(158) + H.t(x(0) + (2 * q - 1) * 13, 44, c.f === q ? `${B}${sup(q)}` : c.f ? `${B}${c.f > 1 ? sup(c.f) : ''} · ${v.b}${sup(2 * (q - c.f))}` : `${v.b}${sup(2 * q)}`, 'b ho') + H.t(x(2 * q) + (s - 1) * 13, 44, `${v.b}${sup(s)}`, 'b ha')
        + lista(q, i => H.f(1 - cl(v.k - i), H.g(x(2 * i) + 13, 80, 1, H.r(-24, -13, 48, 26, 'oro', 13) + tinta(0, 5, B, 'b'), 0, `g${i}`), `fg${i}`) + H.f(cl(v.k - i), H.g(x(2 * i), 80, 1, H.c(0, 0, 12, 'oro') + H.c(26, 0, 12, 'oro') + tinta(0, 5, v.b) + tinta(26, 5, v.b), 0, `p${i}`), `fp${i}`))
        + lista(s, i => H.g(x(2 * q + i), 80, 1, H.c(0, 0, 12, 'azul') + tinta(0, 5, v.b), 0, `s${i}`));
    },
    lee: (v, c) => `$${v.b ** 2}^{${N(v.q)}} \\cdot ${v.b}^{${N(v.s)}} ${c.f ? `= ${v.b ** 2}${c.f > 1 ? `^{${c.f}}` : ''} \\cdot ${v.b}^{${c.u}}` : `= ${v.b}^{${c.u}}`}$`,
    dice: (v, c) => (c.f ? `${c.f === 1 ? 'Falta' : 'Faltan'} ${c.f} por partir. Cada ${v.b ** 2} es ${v.b} · ${v.b}.` : `Todo es base ${v.b}: hay ${c.u} factores.`),
  };
  // Los exponentes como saltos: +p·q, +r, −k.
  M['nr-pt-saltos'] = {
    alto: 184, v: { p: 4, q: 2, r: 3, k: 0, s: 3 },
    mandos: { k: { et: 'Exponente que divide', min: 0, max: 9, paso: 1, cara: 'h', en: v => [24 + 24.3 * (v.p * v.q + v.r - v.k), 164], de: (x, y, v) => v.p * v.q + v.r - (x - 24) / 24.3 } },
    calc: v => ({ e: N(v.p) * N(v.q) + N(v.r) - N(v.k) }),
    dib(v, K, c) {
      const X = e => 24 + 24.3 * e, a = v.p * v.q, b = a + v.r, arco = (d, e, h, cls) => H.p(`M${K.n(X(d))} 122 Q${K.n((X(d) + X(e)) / 2)} ${122 - h} ${K.n(X(e))} 122`, cls);
      return H.noche(184) + H.l(X(0), 122, X(12), 122, 'li') + lista(13, i => H.l(X(i), 118, X(i), 126) + H.t(X(i), 141, i, 's hm'))
        + H.f(cl(v.s), arco(0, a, 110, 'lio') + H.t(76, 26, `(10${sup(N(v.p))})${sup(N(v.q))}`, 'b ho'), 's1') + H.f(cl(v.s - 1), arco(a, b, 70, 'lia') + H.t(170, 26, `· 10${sup(N(v.r))}`, 'b ha'), 's2') + H.f(cl(v.s - 2) * cl(v.k), arco(b, b - v.k, 44, 'lir') + H.t(262, 26, `÷ 10${sup(Math.max(1, N(v.k)))}`, 'b hr'), 's3')
        + H.g(X(v.s <= 1 ? a * v.s : v.s <= 2 ? a + v.r * (v.s - 1) : b - v.k * (v.s - 2)), 122, 1, H.c(0, 0, 6, 'lima'), 0, 'punta');
    },
    lee: (v, c) => `$${N(v.p) * N(v.q)} + ${N(v.r)} - ${N(v.k)} = ${c.e} \\;\\Rightarrow\\; 10^{${c.e}}$`,
    dice: (v, c) => (N(v.k) ? `Subió ${N(v.p) * N(v.q)} y ${N(v.r)}, bajó ${N(v.k)}: queda 10${sup(c.e)}.` : `Subió ${N(v.p) * N(v.q)} y luego ${N(v.r)}: va en 10${sup(c.e)}.`),
  };
  // (2 + b)²: los dos cuadrados y los dos rectángulos que se olvidan.
  M['nr-pt-binomio'] = {
    alto: 188, v: { b: 1 },
    mandos: { b: { et: 'Lo que se suma a 2', min: 1, max: 4, paso: 1, cara: 'xy', en: v => [66 + (2 + v.b) * 24, 32 + (2 + v.b) * 24], de: (x, y) => Math.max(x - 66, y - 32) / 24 - 2 } },
    calc: v => ({ t: (2 + N(v.b)) ** 2, m: 4 + N(v.b) ** 2 }),
    dib(v, K, c) {
      const u = 24, b = v.b * u, q = N(v.b), X = 54, Y = 20;
      return H.noche(188) + H.g(0, 0, 1, H.r(X, Y, 48, 48, 'azul', 3) + tinta(X + 24, Y + 29, '4', 'b'), 0, 'aa') + H.g(0, 0, 1, H.r(X + 48, Y + 48, b, b, 'oro', 3) + tinta(X + 48 + b / 2, Y + 53 + b / 2, q * q, 'b'), 0, 'bb')
        + H.g(0, 0, 1, H.r(X + 48, Y, b, 48, 'rojo', 3) + tinta(X + 48 + b / 2, Y + 29, 2 * q, 'b'), 0, 'ab') + H.g(0, 0, 1, H.r(X, Y + 48, 48, b, 'rojo', 3) + tinta(X + 24, Y + 53 + b / 2, 2 * q, 'b'), 0, 'ba')
        + H.t(X + 24, 14, '2', 'hm') + H.t(X + 48 + b / 2, 14, q, 'hm') + H.t(X - 12, Y + 29, '2', 'hm') + H.t(X - 12, Y + 53 + b / 2, q, 'hm')
        + H.t(272, 58, `4 + ${q * q} = ${c.m}`, 'ha') + H.t(272, 84, `y ${2 * q} + ${2 * q}`, 'b hr') + H.t(272, 114, `total ${c.t}`, 'b ho');
    },
    lee: (v, c) => `$(2 + ${N(v.b)})^2 = 4 + ${4 * N(v.b)} + ${N(v.b) ** 2} = ${c.t}$`,
    dice: (v, c) => `Los dos cuadrados suman ${c.m}. Los dos rectángulos ponen ${4 * N(v.b)} más.`,
  };
  // De 10⁵¹ granos hacia afuera: cada esfera es cien veces más ancha.
  M['nr-pt-universo'] = {
    alto: 192, v: { k: 0 },
    mandos: { k: { et: 'Esferas de cien en cien', min: 0, max: 3, paso: 1, cara: 'h', en: v => [106 + 20 + 23 * v.k, 96], de: x => (x - 126) / 23 } },
    calc: v => ({ e: 51 + 6 * N(v.k) }),
    dib(v, K, c) {
      const r = 20 + 23 * v.k;
      return H.noche(192) + [1, 2, 3].map(i => H.c(106, 96, 20 + 23 * i, 'lib fino pun')).join('') + H.g(0, 0, 1, H.c(106, 96, r, 'velo2') + granos(106, 96, r, 40 + N(v.k) * 45) + H.c(106, 96, r, 'lio'), 0, 'esfera') + H.g(0, 0, 1, H.c(106, 96, 6.5, 'fuego') + H.c(120, 82, 3.6, 'azul'), 0, 'tierra')
        + H.t(272, 62, 'más ancha', 's hm') + H.t(272, 84, `× 10${sup(2 * N(v.k))}`, 'b hl') + H.t(272, 112, 'granos', 's hm') + H.t(272, 146, `10${sup(c.e)}`, 'B ho');
    },
    lee: (v, c) => (N(v.k) ? `$10^{51} \\cdot (10^{${2 * N(v.k)}})^3 = 10^{${c.e}}$` : '$10^{51}$'),
    dice: (v, c) => (N(v.k) ? `A lo ancho, ${2 * N(v.k)} ceros más. En granos, ${6 * N(v.k)} más.` : 'La esfera que otros llamaban el mundo entero.'),
  };
  // Un 1 con sus ceros.
  M['nr-pt-ceros'] = {
    alto: 150, v: { n: 0 },
    mandos: { n: { et: 'Ceros', min: 0, max: 8, paso: 1, cara: 'h', en: v => [58 + v.n * 29, 118], de: x => (x - 58) / 29 } },
    calc: v => ({ x: 10 ** N(v.n) }),
    dib: v => H.noche(150) + H.r(0, 92, 340, 58, 'oro') + lista(20, i => H.c(8 + (i * 47) % 326, 100 + (i * 11) % 46, 1.3, 'barro2')) + H.g(43, 64, 1, H.r(-13, -22, 26, 44, 'papel', 5) + tinta(0, 9, '1', 'B'), 0, 'uno')
      + lista(Math.ceil(v.n), i => H.f(cl(v.n - i), H.g(72 + i * 29, 64, 1, H.r(-13, -22, 26, 44, 'azul', 5) + tinta(0, 9, '0', 'B'), 0, `c${i}`), `fc${i}`)),
    lee: v => `$10^{${N(v.n)}} = ${mil(10 ** N(v.n)).replace(/ /g, '\\,')}$`,
    dice: v => (N(v.n) ? `${N(v.n)} ${N(v.n) === 1 ? 'vez' : 'veces'} por 10: ${N(v.n)} ${N(v.n) === 1 ? 'cero' : 'ceros'}.` : 'Todavía es un solo grano.'),
  };
  const espiral = (x, y, r, cls, n) => H.g(x, y, 1, H.e(0, 0, r, r * 0.45, 'velo2') + lista(26, i => { const a = i * 0.36, d = r * i / 26; return H.c(d * Math.cos(a), d * 0.45 * Math.sin(a), 1.6, cls) + H.c(-d * Math.cos(a), -d * 0.45 * Math.sin(a), 1.6, cls); }) + H.c(0, 0, r * 0.14, 'luz'), -18, n);
  M['nr-pt-v2'] = hisVueltas([
    () => H.r(30, 60, 44, 60, 'gris2', 6) + H.c(52, 78, 9, 'negro') + H.c(52, 102, 13, 'negro') + lista(4, i => H.p(`M${92 + i * 20} ${74 - i * 11} Q${108 + i * 26} 90 ${92 + i * 20} ${106 + i * 11}`, i < 2 ? 'lia' : 'lir')) + H.t(262, 56, 'hablar: 60 dB', 'ha') + H.t(262, 84, 'una moto: 90 dB', 'hr') + H.t(262, 116, '10⁹ ÷ 10⁶', 'b ho'),
    () => H.r(34, 22, 108, 132, 'negro', 12) + H.g(0, 0, 1, H.c(88, 66, 22, 'rojo') + H.c(72, 96, 22, 'lima') + H.c(104, 96, 22, 'azul') + H.c(88, 87, 8, 'blanco'), 0, 'pixel') + H.t(242, 54, '256 rojos: 2⁸', 'hr') + H.t(242, 82, '256 verdes: 2⁸', 'hl') + H.t(242, 110, '256 azules: 2⁸', 'ha') + H.t(242, 144, '2²⁴ colores', 'b ho'),
    () => ['A', 'C', 'G', 'T'].map((l, i) => H.g(48 + i * 34, 44, 1, H.c(0, 0, 13, ['oro', 'azul', 'lima', 'rojo'][i]) + tinta(0, 5, l, 'b'), 0, `l${i}`)).join('') + H.r(30, 78, 280, 58, 'gris2', 12) + ['G', 'A', 'T'].map((l, i) => H.g(74 + i * 44, 107, 1, H.r(-18, -20, 36, 40, ['lima', 'oro', 'rojo'][i], 6) + tinta(0, 6, l, 'b'), 0, `k${i}`)).join('') + H.t(252, 102, '4 · 4 · 4', 'hm') + H.t(252, 124, '64 palabras', 'b ho') + H.t(250, 50, 'cuatro letras', 'hm'),
    () => espiral(92, 86, 66, 'azul', 'g1') + espiral(226, 48, 30, 'oro', 'g2') + espiral(286, 96, 26, 'rojo', 'g3') + espiral(210, 122, 20, 'lima', 'g4') + H.t(170, 168, 'galaxias por estrellas', 'ho'),
  ]);

  xpNarra('alg-21b', {
    historia: simMira('nr-pt-arena', 'Hace más de dos mil años, alguien quiso contar **toda** la arena.', {}, [
      ['Siracusa, siglo III antes de nuestra era. Arquímedes le escribe a Gelón, el hijo del rey.', {}],
      ['Hay quien cree, le dice, que los granos de arena son infinitos.', { inf: 1 }],
      ['Él propone algo más atrevido: contar los que llenarían el universo entero.', { inf: 0, esf: 1 }],
      ['Pero las palabras griegas para contar solo llegaban a cien millones.', { esf: 0, max: 1 }, '$100\\,000\\,000 = 10^8$'],
      ['¿Cómo se cuenta lo que no cabe en las palabras?', { max: 0, q: 1 }],
    ], 'La salida: no contar los granos, sino **los factores**.'),
    recuerda: xpLazo('ari-decimales-4', simHaz('nr-pt-ceros', 'En una semilla de amapola, decía, caben a lo sumo **10 000** granos. Ponle al 1 sus ceros.',
      { hasta: (c, v) => v.n === 4, sol: { n: 4 }, predice: { q: '¿Cómo se escribe con una potencia?', ops: ['10³', '10⁴', '4¹⁰'], bien: 1, porque: 'Cuatro ceros son cuatro veces por 10. La base es 10 y el exponente, 4.' } }, '$10\\,000 = 10^4$: el exponente cuenta los **ceros**.')),
    ideas: [
      ['Juntar: se suman', ['pt-tren'],
        simMira('nr-pt-cuerda', 'Multiplicar potencias es **amarrar dos cuerdas** de factores.', { m: 3, ox: 90 }, [
          ['Aquí hay tres factores de 10.', {}, '$10^3$'],
          ['Se amarran dos más. Todos son 10, así que se cuentan de corrido.', { n: 2 }, '$10^3 \\cdot 10^2 = 10^{3+2} = 10^5$'],
          ['Un 10 sin exponente es un solo factor. Lleva un 1 que no se escribe.', { n: 1 }, '$10^3 \\cdot 10 = 10^{3+1} = 10^4$'],
          ['Con letras pasa igual: lo que importa es que la base sea la misma.', { b: 'a', n: 4 }, '$a^3 \\cdot a^4 = a^7$'],
        ], 'Con la **misma base**: $a^m \\cdot a^n = a^{m+n}$'),
        simHaz('nr-pt-cuerda', 'Hay $10^8$ granos. Amarra factores dorados hasta llegar a **10¹³**.',
          { hasta: c => c.t === 13, sol: { n: 5 }, predice: { q: '¿Por cuánto hay que multiplicar?', ops: ['10⁵', '10¹³', '10²¹'], bien: 0, porque: 'De 8 factores a 13 faltan 5. Los exponentes se suman: 8 + 5 = 13.' } }, '$10^8 \\cdot 10^5 = 10^{13}$'),
        xpHaz('casillas', 'Junta cada pareja en **una sola** potencia.', { filas: [{ tex: '$m \\cdot m^5$', r: 'm⁶' }, { tex: '$2^3 \\cdot 2^4$', r: '2⁷' }], fichas: ['m⁶', 'm⁵', '2⁷', '4⁷', '2¹²'], pista: 'La base no cambia: solo se cuentan los factores.' }, 'La base **se queda igual**: $2^3 \\cdot 2^4$ es $2^7$, no $4^7$.')],
      ['Dividir: se restan', ['pt-cociente'],
        simMira('nr-pt-tacha', 'Dividir es **tachar parejas**: un 10 de arriba con uno de abajo.', {}, [
          ['Arriba hay seis factores de 10.', {}, '$10^6$'],
          ['Entre dos: se tachan dos parejas y quedan cuatro.', { q: 2 }, '$\\dfrac{10^6}{10^2} = 10^{6-2} = 10^4$'],
          ['Entre seis se tachan todos. Queda 1, y por eso el exponente cero vale 1.', { q: 6 }, '$\\dfrac{10^6}{10^6} = 10^0 = 1$'],
          ['Entre ocho sobran dos abajo: exponente negativo.', { q: 8 }, '$\\dfrac{10^6}{10^8} = 10^{-2} = \\dfrac{1}{10^2}$'],
        ], 'Al dividir **se resta**: $a^m \\div a^n = a^{m-n}$'),
        simHaz('nr-pt-tacha', '$10^7$ granos se reparten en montones. Agrega factores abajo hasta que cada montón tenga **10³**.',
          { v: { p: 7 }, hasta: c => c.e === 3, sol: { q: 4 }, predice: { q: '¿Cuántos montones salen?', ops: ['10⁴', '10¹⁰', '10³'], bien: 0, porque: 'Se tachan 4 parejas: 7 − 4 = 3. Son diez mil montones de mil granos.' } }, '$10^7 \\div 10^4 = 10^3$'),
        simHaz('nr-pt-tacha', 'Ahora arriba solo hay **dos** factores. Pon cinco abajo.',
          { v: { p: 2 }, hasta: (c, v) => v.q === 5, sol: { q: 5 }, predice: { q: '¿Cuánto da 10² ÷ 10⁵?', ops: ['10³', '−10³', '10⁻³'], bien: 2, porque: '2 − 5 = −3. Sobran tres abajo: es 1 entre 1 000, un número positivo.' } }, '$10^{2-5} = 10^{-3} = \\tfrac{1}{1000}$')],
      ['Potencia de potencia', ['pt-paquetes'],
        simMira('nr-pt-bolsas', 'Arquímedes pasaba de una esfera a otra **cien veces más ancha**. ¿Cuánta más arena le cabe?', { m: 2, ox: 74, esf: 1 }, [
          ['A lo ancho caben cien veces más: una bolsa con dos factores.', {}, '$10^2$'],
          ['Pero también crece hacia el fondo.', { g: 2 }, '$10^2 \\cdot 10^2$'],
          ['Y hacia arriba. Tres bolsas iguales.', { g: 3 }, '$10^2 \\cdot 10^2 \\cdot 10^2 = (10^2)^3$'],
          ['Tres bolsas de dos: seis factores. Un millón de veces más arena.', { g: 2.99 }, '$(10^2)^3 = 10^{2 \\cdot 3} = 10^6$'],
        ], 'Potencia de potencia: **se multiplican**, $(a^m)^n = a^{m \\cdot n}$'),
        simHaz('nr-pt-bolsas', 'Cada bolsa lleva $10^8$, la última palabra griega. Baja hasta tener **tres** bolsas.',
          { hasta: (c, v) => v.g === 3, sol: { g: 3 }, predice: { q: '¿Cuánto es (10⁸)³?', ops: ['10¹¹', '10²⁴', '10⁵¹²'], bien: 1, porque: 'Son 8 factores repetidos 3 veces: 8 · 3 = 24. Sumar 8 + 3 sirve para juntar dos cuerdas.' } }, '$(10^8)^3 = 10^{24}$')],
      ['El exponente se reparte', ['pt-reparte-exp'],
        simMira('nr-pt-mosaico', 'Un mosaico cuadrado de lado **3a**. ¿Cuántas baldosas de lado a lleva?', {}, [
          ['Una baldosa de lado a mide a².', {}, '$a^2$'],
          ['Con lado 3a hay tres por tres. El 3 también se eleva.', { k: 3 }, '$(3a)^2 = 3^2 \\cdot a^2 = 9a^2$'],
          ['Con una fracción sucede lo mismo: siete partes por lado, y se pintan dos.', { modo: 'f', d: '7', k: 2 }, '$\\left(\\tfrac{2}{7}\\right)^2$'],
          ['Son 4 cuadritos de 49: se elevan el de arriba y el de abajo.', { k: 1.99 }, '$\\left(\\tfrac{2}{7}\\right)^2 = \\tfrac{2^2}{7^2} = \\tfrac{4}{49}$'],
        ], 'Les llega a **todos** los factores: $(ab)^n = a^n b^n$ y $\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$'),
        simHaz('nr-pt-mosaico', 'Jala la esquina hasta que el lado mida **4a**.',
          { hasta: (c, v) => v.k === 4, sol: { k: 4 }, predice: { q: '¿Cuánto es (4a)²?', ops: ['4a²', '8a²', '16a²'], bien: 2, porque: 'Cuatro filas de cuatro: 16 baldosas. El cuadrado también le toca al 4.' } }, '$(4a)^2 = 4^2 a^2 = 16a^2$'),
        xpLazo('ari-fracciones-4', simHaz('nr-pt-mosaico', 'Este cuadrado tiene 4 partes por lado. Pinta **3/4** a lo ancho y 3/4 a lo alto.',
          { v: { modo: 'f' }, hasta: (c, v) => v.k === 3, sol: { k: 3 }, predice: { q: '¿Qué parte queda pintada?', ops: ['9/16', '6/8', '3/16'], bien: 0, porque: '3 por 3 son 9 cuadritos, y el total es 4 por 4, que da 16.' } }, '$\\tfrac34 \\cdot \\tfrac34 = \\tfrac{9}{16}$: arriba con arriba y abajo con abajo.'))],
      ['Primero, la misma base', ['pt-balanza'],
        simMira('nr-pt-parte', '¿Y si las bases son **distintas**? A veces una se esconde dentro de la otra.', { b: '5', q: 2, s: 3 }, [
          ['25 y 5 no son la misma base. Así no se pueden sumar los exponentes.', {}, '$25^2 \\cdot 5^3$'],
          ['Pero 25 es 5 por 5. Se parte el primero…', { k: 1 }, '$25 = 5^2$'],
          ['…y el segundo. Eran dos bolsas de dos.', { k: 2 }, '$25^2 = (5^2)^2 = 5^4$'],
          ['Ahora sí, todos son 5: se cuentan.', { k: 1.99 }, '$5^4 \\cdot 5^3 = 5^7$'],
        ], 'Bases distintas: busca **una común**.'),
        xpLazo('ari-divisibilidad-3', simHaz('nr-pt-parte', 'Aquí hay $4^3 \\cdot 2^4$. Pasa por encima de cada 4 para **partirlo** en factores primos.',
          { hasta: c => c.f === 0, sol: { k: 3 }, predice: { q: '¿Cuánto da 4³ · 2⁴?', ops: ['8⁷', '2⁷', '2¹⁰'], bien: 2, porque: 'Cada 4 son dos 2: salen 6, y con los 4 que había son 10 factores.' } }, '$4^3 \\cdot 2^4 = 2^6 \\cdot 2^4 = 2^{10}$'))],
      ['Varias leyes juntas', ['pt-escalones-ley'],
        simMira('nr-pt-saltos', 'Mira los exponentes como **saltos** en una recta.', { p: 3, r: 2, s: 0 }, [
          ['Primero el paréntesis: potencia de potencia, tres por dos.', { s: 1 }, '$(10^3)^2 = 10^6$'],
          ['Multiplicar suma: dos pasos adelante.', { s: 2 }, '$10^6 \\cdot 10^2 = 10^8$'],
          ['Dividir resta: cinco pasos atrás.', { s: 3, k: 5 }, '$10^8 \\div 10^5 = 10^3$'],
          ['Todo eso quedó en una sola potencia.', { k: 4.99 }, '$\\dfrac{(10^3)^2 \\cdot 10^2}{10^5} = 10^3$'],
        ], 'Orden: **paréntesis**, juntar, dividir.'),
        simHaz('nr-pt-saltos', 'La cuenta $(10^4)^2 \\cdot 10^3$ ya saltó. Divide, hacia atrás, hasta caer en **10⁴**.',
          { hasta: c => c.e === 4, sol: { k: 7 }, predice: { q: '¿Entre cuánto hay que dividir?', ops: ['10⁴', '10⁵', '10⁷'], bien: 2, porque: '4 · 2 = 8, y 8 + 3 = 11. De 11 a 4 hay que bajar 7.' } }, '$4 \\cdot 2 + 3 - 7 = 4$')],
    ],
    aparece: simMira('nr-pt-v2', 'Las leyes de los exponentes trabajan donde los números son **enormes**.', {}, [
      ['Cada 10 decibeles son diez veces más energía. De 60 a 90, mil veces más.', {}, '$10^9 \\div 10^6 = 10^3$'],
      ['Tu pantalla mezcla 256 rojos, 256 verdes y 256 azules.', { s: 1 }, '$2^8 \\cdot 2^8 \\cdot 2^8 = 2^{24}$'],
      ['Tus genes se leen de a tres letras, y hay cuatro letras posibles.', { s: 2 }, '$4^3 = (2^2)^3 = 2^6 = 64$'],
      ['Unas 10¹¹ galaxias con unas 10¹¹ estrellas cada una: es un cálculo aproximado.', { s: 3 }, '$10^{11} \\cdot 10^{11} = 10^{22}$'],
    ], 'Con exponentes, una cuenta gigante se vuelve una **suma pequeña**.'),
    error: simHaz('nr-pt-binomio', 'Hay quien reparte el cuadrado en una **suma**: $(2+3)^2 = 4 + 9$. Estira el 1 hasta 3 y compruébalo.',
      { hasta: (c, v) => v.b === 3, sol: { b: 3 }, predice: { q: '¿Cuánto da (2 + 3)²?', ops: ['13', '25', '10'], bien: 1, porque: 'Es un cuadrado de lado 5. A 4 + 9 le faltan los dos rectángulos rojos, de 6 cada uno.' } }, 'En una suma **no** se reparte: $(a+b)^2 = a^2 + 2ab + b^2$'),
    errorJuegos: ['pt-binomio-area'],
    problema: simHaz('nr-pt-universo', 'El «mundo» de entonces llenaba $10^{51}$ granos. El de Aristarco era **10⁴** veces más ancho. Crece hasta él.',
      { hasta: (c, v) => v.k === 2, sol: { k: 2 }, predice: { q: '¿Cuántos granos le caben?', ops: ['10⁵⁵', '10⁶³', '10⁶¹²'], bien: 1, porque: 'Crece en tres direcciones: (10⁴)³ = 10¹². Y 51 + 12 = 63.' } }, '$10^{51} \\cdot (10^4)^3 = 10^{51+12} = 10^{63}$'),
    final: simMira('nr-pt-arena', '**Arquímedes** terminó su cuenta. Así lo hizo.', { q: 1 }, [
      ['Donde se acababan las palabras, volvió a empezar: cien millones sería el nuevo «uno».', { q: 0, ord: 1 }, '$10^8$'],
      ['Para avanzar demostró una regla. Hoy la escribimos sumando exponentes.', { ord: 0, reg: 1 }, '$10^m \\cdot 10^n = 10^{m+n}$'],
      ['Esfera tras esfera, llegó al borde del universo de Aristarco, con el Sol en el centro.', { reg: 0, esf: 1 }],
      ['Su respuesta: a lo sumo un 1 con 63 ceros. Muchísimos, pero no infinitos.', { fin: 1 }, '$10^{63}$'],
      ['Y a sus nombres todavía les sobraba camino.', { fin: 0, esf: 0, mas: 1 }],
    ], 'No contó granos: contó **factores**, y con eso le cupo el universo.'),
    cierre: 'Un exponente cuenta factores; las leyes solo los juntan, los tachan o los repiten.',
  });

  // ============================================================================================== alg-22a · los años de los planetas
  const orbita = (r, a) => [236 + r * Math.cos(a), 82 - r * 0.92 * Math.sin(a)];
  M['nr-pt-kepler'] = {
    ...quieta, alto: 186, v: { g: 0, sis: 1, tab: 0, cuatro: 0, mal: 0, q: 0, ley: 0, imp: 0, lejos: 0 },
    dib(v) {
      const p = [[24, 5, 'azul', 5], [44, 1.9, 'rojo', 4], [66, 0.6, 'barro', 8]].map(([r, w, cl2, q], i) => { const [x, y] = orbita(r, 0.7 + i * 1.7 + v.g * w); return H.e(236, 82, r, r * 0.92, 'lib fino') + H.g(x, y, 1, H.c(0, 0, q, cl2) + H.c(-q * 0.3, -q * 0.3, q * 0.35, 'velo2'), 0, `pl${i}`); }).join('');
      return H.noche(186) + H.suelo(160, 186) + H.r(146, 8, 182, 148, 'barro2', 6) + H.r(152, 14, 170, 136, 'hueco', 3)
        + H.f(media(v.sis), p + H.g(236, 82, 1, H.c(0, 0, 11, 'fuego') + H.c(0, 0, 7, 'luna'), 0, 'sol'), 'cielo')
        + H.f(media(v.cuatro), H.t(236, 48, '4 veces más lejos', 'hm') + H.t(236, 78, '¿4 veces el tiempo?', 'hr') + H.t(236, 104, '¿16 veces?', 'hr') + H.t(236, 134, 'ni una ni otra', 's hm'), 'cuatro')
        + H.f(media(v.mal), H.t(236, 58, '8 de marzo de 1618', 'hm') + H.t(236, 92, 'la idea', 'B ho') + H.l(188, 100, 284, 72, 'lir grueso') + H.t(236, 128, 'la cuenta no da', 'hr'), 'mal')
        + H.f(media(v.q), H.t(236, 92, '¿cuánto tarda?', 'b ho'), 'q')
        + H.f(media(v.ley), H.t(236, 48, '15 de mayo de 1618', 'hm') + H.t(236, 86, 'T² = a³', 'B hl') + H.t(236, 116, 'todos cumplen', 'hm'), 'ley')
        + H.f(media(v.imp), H.g(236, 104, 1.5, H.p('M0 -26 Q-20 -36 -42 -28 V14 Q-20 6 0 16 Q20 6 42 14 V-28 Q20 -36 0 -26 Z', 'papel') + H.l(0, -26, 0, 16, 'lin') + lista(4, i => H.l(-34, -18 + i * 7, -8, -20 + i * 7, 'lin') + H.l(8, -20 + i * 7, 34, -18 + i * 7, 'lin')), 0, 'libro') + H.t(236, 42, '1619', 'B ho'), 'imp')
        + H.f(media(v.lejos), H.c(236, 82, 26, 'velo') + H.c(236, 82, 15, 'rojo') + H.e(236, 82, 60, 24, 'lib fino') + H.c(290, 92, 6, 'azul') + H.t(236, 136, 'otro sol, otro planeta', 'hm'), 'lejos')
        + H.mesa(98, 178, 0.8) + H.g(98, 145, 1, H.r(-22, -4, 26, 4, 'papel', 1) + H.r(10, -20, 6, 20, 'luz', 2) + H.p('M13 -32 Q19 -23 13 -20 Q7 -23 13 -32 Z', 'fuego'), 0, 'vela')
        + nom(H.persona(42, 180, 1.35, { pelo: 'barba', tela: 3, mano: [22, -34 - 12 * cl(v.ley + v.imp)] }), 'johannes');
    },
  };
  // Un cuadrado de baldosas: se jala la esquina.
  M['nr-pt-lado'] = {
    alto: 180, v: { s: 2, q: '' },
    mandos: { s: { et: 'Lado', min: 1, max: 9, paso: 1, cara: 'xy', en: v => [38 + 14.5 * v.s + 8, 28 + 14.5 * v.s + 8], de: (x, y) => Math.max(x - 46, y - 36) / 14.5 } },
    calc: v => ({ A: N(v.s) ** 2 }),
    dib(v, K, c) {
      const k = Math.ceil(v.s);
      return H.noche(180) + lista(k * k, i => { const a = i % k, b = Math.floor(i / k); return H.f(cl(v.s - Math.max(a, b)), H.r(38.5 + 14.5 * a, 28.5 + 14.5 * b, 13.5, 13.5, (a + b) % 2 ? 'azul' : 'agua', 2), `b${a}_${b}`); })
        + H.t(38 + 7.25 * v.s, 20, v.q === 'lado' ? '¿lado?' : N(v.s), 'b hl') + H.t(272, 62, 'baldosas', 'hm') + H.t(272, 94, c.A, 'B ho') + (v.q === 'raiz' ? H.t(272, 128, `√${c.A} = ${N(v.s)}`, 'b hl') : '');
    },
    lee: (v, c) => `$${N(v.s)} \\cdot ${N(v.s)} = ${N(v.s)}^2 = ${c.A}$`,
    dice: (v, c) => `Lado ${N(v.s)}: ${c.A} ${c.A === 1 ? 'baldosa' : 'baldosas'}.`,
  };
  const bloque = (x, y, u, n) => H.g(x, y, 1, H.r(0, -u, u, u, 'azul', 1) + H.p(`M0 ${-u} L${u * 0.42} ${-u * 1.34} H${u * 1.42} L${u} ${-u} Z`, 'vidrio') + H.p(`M${u} ${-u} L${u * 1.42} ${-u * 1.34} V${-u * 0.34} L${u} 0 Z`, 'agua2'), 0, n);
  M['nr-pt-cubo'] = {
    alto: 178, v: { k: 1 },
    mandos: { k: { et: 'Arista', min: 1, max: 4, paso: 1, cara: 'h', en: v => [44 + 24 * v.k, 160], de: x => (x - 44) / 24 } },
    calc: v => ({ V: N(v.k) ** 3 }),
    dib(v, K, c) {
      const k = N(v.k), u = 24; let s = H.noche(178) + H.suelo(128, 178);
      for (let j = k - 1; j >= 0; j--) for (let l = 0; l < k; l++) for (let i = 0; i < k; i++) if (!j || l === k - 1 || i === k - 1) s += bloque(44 + i * u + j * u * 0.42, 140 - l * u - j * u * 0.34, u, `q${i}${j}${l}`);
      return s + H.t(262, 52, 'cubitos', 'hm') + H.t(262, 84, c.V, 'B ho') + H.t(262, 112, `arista ${k}`, 'hl');
    },
    lee: (v, c) => `$${N(v.k)} \\cdot ${N(v.k)} \\cdot ${N(v.k)} = ${N(v.k)}^3 = ${c.V}$`,
    dice: (v, c) => `Arista ${N(v.k)}: ${c.V} ${c.V === 1 ? 'cubito' : 'cubitos'}.`,
  };
  // Un cuadrado que crece de décima en décima hasta el área buscada.
  M['nr-pt-decimas'] = {
    alto: 188, v: { x: 2, A: 30 },
    mandos: { x: { et: 'Lado', min: 1, max: 8, paso: 0.1, cara: 'xy', en: v => [36 + 17 * v.x, 154 - 17 * v.x], de: (x, y) => Math.max(x - 36, 154 - y) / 17 } },
    calc: v => ({ x: Math.round(v.x * 10) / 10, y: Math.round(v.x * v.x * 100) / 100 }),
    dib(v, K, c) {
      const l = 17 * v.x, X = 28, Y = 162, cerca = Math.abs(v.x - Math.sqrt(v.A)) < 0.1;
      return H.noche(188) + H.r(X, Y - l, l, l, cerca ? 'lima' : v.x * v.x > v.A ? 'rojo' : 'azul', 2) + lista(Math.floor(v.x), i => H.l(X + 17 * (i + 1), Y - l, X + 17 * (i + 1), Y, 'lin') + H.l(X, Y - 17 * (i + 1), X + l, Y - 17 * (i + 1), 'lin'))
        + H.l(X, Y, X + 144, Y, 'li') + lista(9, i => H.l(X + 17 * i, Y - 3, X + 17 * i, Y + 4) + H.t(X + 17 * i, Y + 18, i, 's hm')) + H.t(262, 38, `busco ${v.A}`, 'hl') + H.t(262, 68, 'área', 's hm') + H.t(262, 102, c.y, 'B ho') + H.t(262, 132, `lado ${c.x}`, 'ha');
    },
    lee: (v, c) => `$${c.x}^2 = ${c.y}$`,
    dice: (v, c) => (Math.abs(v.x - Math.sqrt(v.A)) < 0.1 ? `Casi: ${c.x} por ${c.x} da ${c.y}.` : c.y > v.A ? `Se pasa: ${c.y} es más que ${v.A}.` : `Falta: ${c.y} es menos que ${v.A}.`),
  };
  // Arriba el número; abajo, su cuadrado o su cubo. Al cuadrado nadie cae a la izquierda.
  M['nr-pt-espejo'] = {
    alto: 166, v: { x: 0, e: '2' },
    mandos: { x: { et: 'Número', min: -4, max: 4, paso: 1, cara: 'h', en: v => [170 + 34 * v.x, 46], de: x => (x - 170) / 34 } },
    calc: v => ({ r: N(v.x) ** +v.e }),
    dib(v, K, c) {
      const cu = v.e === '2', q = cu ? 8.5 : 2.125, y = 170 + q * v.x ** +v.e, ts = cu ? [-16, -9, -4, 0, 4, 9, 16] : [-64, -27, 0, 27, 64], m = z => String(z).replace('-', '−');
      return H.noche(166) + (cu ? H.r(26, 96, 142, 56, 'hueco', 6) + H.t(96, 114, 'aquí nadie cae', 's hr') : '') + H.l(26, 46, 314, 46, 'li') + [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(i => H.l(170 + 34 * i, 42, 170 + 34 * i, 50) + H.t(170 + 34 * i, 74, m(i), 's hm')).join('') + H.l(26, 128, 314, 128, 'li') + ts.map(i => H.l(170 + q * i, 124, 170 + q * i, 132) + H.t(170 + q * i, 147, m(i), 's hm')).join('')
        + H.l(170 + 34 * v.x, 46, y, 128, 'lio pun') + H.g(170 + 34 * v.x, 46, 1, H.c(0, 0, 8, 'azul'), 0, 'arriba') + H.g(y, 128, 1, H.c(0, 0, 8, c.r < 0 ? 'rojo' : 'oro'), 0, 'abajo') + H.t(30, 20, 'número', 's ha', 'start') + H.t(310, 100, cu ? 'su cuadrado' : 'su cubo', 's ho', 'end');
    },
    lee: (v, c) => `$${N(v.x) < 0 ? `(${N(v.x)})` : N(v.x)}^${v.e} = ${c.r}$`,
    dice: (v, c) => (N(v.x) === 0 ? 'El cero se queda en cero.' : v.e === '2' ? `${String(N(v.x)).replace('-', '−')} al cuadrado cae en ${c.r}, a la derecha.` : `${String(N(v.x)).replace('-', '−')} al cubo cae en ${String(c.r).replace('-', '−')}, de su mismo lado.`),
  };
  // Distancia a = r², años T = r³: la ley con números enteros.
  M['nr-pt-ley'] = {
    alto: 184, v: { r: 1, paso: 0 },
    mandos: { r: { et: 'Raíz de la distancia', min: 1, max: 4, paso: 1, cara: 'h', en: v => [38 + 15 * v.r ** 2, 146], de: x => Math.sqrt(Math.max(1, (x - 38) / 15)) } },
    calc: v => ({ a: N(v.r) ** 2, T: N(v.r) ** 3 }),
    dib(v, K, c) {
      const arco = (d, cls) => { const R = 15 * d, h = Math.min(R * 0.98, 58), z = Math.sqrt(R * R - h * h); return H.p(`M${K.n(38 + z)} ${K.n(92 - h)} A${R} ${R} 0 0 1 ${K.n(38 + z)} ${K.n(92 + h)}`, cls); }, a = v.r ** 2, x = 38 + 15 * a;
      return H.noche(184) + arco(1, 'lib fino') + arco(a, 'lio fino') + H.g(24, 92, 1, H.c(0, 0, 16, 'fuego') + H.c(0, 0, 11, 'luna'), 0, 'sol') + H.c(53, 92, 4, 'azul') + H.f(cl(v.r - 1), H.l(x, 100, x, 132, 'lib pun') + H.g(x, 92, 1, H.c(0, 0, 11, 'barro') + H.c(-3, -3, 4, 'velo2'), 0, 'planeta'), 'pl')
        + H.t(92, 20, `distancia ${c.a}`, 'b ha') + H.t(246, 20, `${c.T} ${c.T === 1 ? 'año' : 'años'}`, 'b ho') + H.f(media(v.paso), H.t(170, 172, `√${c.a} = ${N(v.r)}, y ${N(v.r)}³ = ${c.T}`, 'hl'), 'camino');
    },
    lee: (v, c) => `$${c.a}^{3/2} = (\\sqrt{${c.a}})^3 = ${N(v.r)}^3 = ${c.T}$`,
    dice: (v, c) => (c.a === 1 ? 'La Tierra: distancia 1 y un año por vuelta.' : `${c.a} veces más lejos del Sol que la Tierra: ${c.T} años por vuelta.`),
  };
  // Veinticinco baldosas que antes eran dos cuadrados.
  M['nr-pt-junta'] = {
    alto: 180, v: { s: 7 },
    mandos: { s: { et: 'Lado del cuadrado', min: 3, max: 8, paso: 1, cara: 'xy', en: v => [184 + 15 * v.s + 8, 26 + 15 * v.s + 8], de: (x, y) => Math.max(x - 192, y - 34) / 15 } },
    calc: v => ({ A: N(v.s) ** 2 }),
    dib(v, K, c) {
      const s = N(v.s), n = Math.min(25, c.A), T = (x, y, cls, u = 14) => H.r(x, y, u - 1, u - 1, cls, 2);
      return H.noche(180) + H.g(0, 0, 1, lista(9, i => T(22 + (i % 3) * 14, 52 + Math.floor(i / 3) * 14, 'oro')) + lista(16, i => T(84 + (i % 4) * 14, 38 + Math.floor(i / 4) * 14, 'azul')), 0, 'dos') + H.t(43, 112, '9', 'b ho') + H.t(74, 78, '+', 'b') + H.t(112, 112, '16', 'b ha') + H.t(80, 142, '25 en total', 'hm')
        + H.g(0, 0, 1, H.r(183, 25, 15 * v.s + 1, 15 * v.s + 1, 'hueco', 3), 0, 'marco') + lista(n, i => T(184 + (i % s) * 15, 26 + Math.floor(i / s) * 15, i < 9 ? 'oro' : 'azul', 15)) + H.t(184 + 7.5 * v.s, 18, `lado ${s}`, 'hl');
    },
    lee: (v, c) => `$${N(v.s)}^2 = ${c.A} ${c.A === 25 ? '= 9 + 16' : '\\neq 9 + 16'}$`,
    dice: (v, c) => (c.A === 25 ? 'Las 25 caben justas.' : c.A > 25 ? `Quedan ${c.A - 25} huecos.` : `No caben: sobran ${25 - c.A} baldosas.`),
  };
  // Júpiter da una vuelta mientras pasan T años.
  M['nr-pt-jupiter'] = {
    alto: 196, v: { T: 5 },
    mandos: { T: { et: 'Años', min: 1, max: 14, paso: 0.1, cara: 'h', en: v => [26 + 20.5 * v.T, 174], de: x => (x - 26) / 20.5 } },
    calc: v => ({ T: Math.round(v.T * 10) / 10, y: Math.round(v.T * v.T * 10) / 10 }),
    dib(v, K, c) {
      const a = Math.min(1, v.T / 11.86) * 6.2831, t = v.T * 6.2831, X = 96, Y = 72;
      return H.noche(196) + H.c(X, Y, 19, 'lib fino') + H.c(X, Y, 58, 'lib fino') + H.p(`M${X + 58} ${Y} A58 58 0 ${a > 3.1416 ? 1 : 0} 0 ${K.n(X + 58 * Math.cos(Math.min(a, 6.27)))} ${K.n(Y - 58 * Math.sin(Math.min(a, 6.27)))}`, 'lio') + H.g(X, Y, 1, H.c(0, 0, 9, 'fuego') + H.c(0, 0, 6, 'luna'), 0, 'sol') + H.g(X + 19 * Math.cos(t), Y - 19 * Math.sin(t), 1, H.c(0, 0, 4, 'azul'), 0, 'tierra')
        + H.g(X + 58 * Math.cos(a), Y - 58 * Math.sin(a), 1, H.c(0, 0, 11, 'barro') + H.r(-10, -4, 20, 3, 'barro2', 1) + H.r(-10, 2, 20, 2.5, 'papel', 1), 0, 'jupiter') + H.l(26, 150, 313, 150, 'li') + lista(15, i => H.l(26 + 20.5 * i, 146, 26 + 20.5 * i, 154) + (i % 2 ? '' : H.t(26 + 20.5 * i, 143, i, 's hm')))
        + H.t(256, 34, 'T · T debe dar 140.6', 's hm') + H.t(256, 64, `T = ${c.T}`, 'b ha') + H.t(256, 96, c.y, 'B ho');
    },
    lee: (v, c) => `$${c.T}^2 ${Number.isInteger(c.T) ? '=' : '\\approx'} ${c.y}$`,
    dice: (v, c) => (Math.abs(v.T - 11.86) < 0.1 ? 'Júpiter acaba de cerrar su vuelta.' : v.T < 11.86 ? 'A Júpiter todavía le falta para cerrar la vuelta.' : 'Se pasó: la vuelta ya había terminado.'),
  };
  M['nr-pt-v3'] = hisVueltas([
    () => H.r(40, 18, 260, 5, 'piedra', 2) + H.g(98, 22, 1, H.l(0, 0, 0, 34, 'lib') + H.c(0, 40, 9, 'oro'), 16, 'corto') + H.g(226, 22, 1, H.l(0, 0, 0, 122, 'lib') + H.c(0, 128, 9, 'azul'), 12, 'largo') + H.t(74, 96, 'largo 1', 'ho') + H.t(74, 118, 'tarda 1', 'ho') + H.t(278, 96, 'largo 4', 'ha') + H.t(278, 118, 'tarda 2', 'ha'),
    () => H.g(104, 150, 1, H.r(-56, -112, 112, 112, 'azul', 3) + H.p('M-56 -112 L-26 -134 H86 L56 -112 Z', 'vidrio') + H.p('M56 -112 L86 -134 V-22 L56 0 Z', 'agua2'), 0, 'tanque') + H.t(104, 100, '1 000 litros', 'b') + H.t(262, 76, 'cada arista:', 'hm') + H.t(262, 102, '10 decímetros', 'ho') + H.t(262, 126, 'es un metro', 'hm'),
    () => H.suelo(136, 180) + H.g(52, 140, 1, H.e(0, -7, 12, 8, 'gris') + H.c(12, -9, 5, 'gris') + H.c(10, -14, 3.4, 'piel1') + H.p('M-11 -5 Q-24 0 -28 -10', 'lin'), 0, 'raton') + H.g(222, 144, 1, H.r(-52, -40, 14, 40, 'piedra', 4) + H.r(24, -40, 14, 40, 'piedra', 4) + H.e(-6, -56, 58, 36, 'piedra') + H.c(56, -70, 24, 'piedra') + H.p('M74 -74 Q92 -50 82 -14 Q76 -10 74 -16 Q80 -44 62 -56 Z', 'piedra') + H.e(44, -68, 13, 19, 'piedra2') + H.c(62, -78, 2.6, 'negro'), 0, 'elefante') + H.t(88, 40, '10 000 veces el peso', 'ha') + H.t(88, 64, '1 000 veces el gasto', 'ho'),
    () => H.suelo(150, 180) + H.r(60, 118, 40, 34, 'barro', 2) + H.r(196, 16, 40, 136, 'barro', 2) + H.g(112, 128, 1, H.c(0, 0, 6, 'rojo'), 0, 'b1') + H.g(250, 70, 1, H.c(0, 0, 6, 'rojo'), 0, 'b2') + H.l(112, 118, 112, 100, 'lir pun') + H.l(250, 60, 250, 24, 'lir pun') + H.t(80, 88, '1 piso', 'hm') + H.t(290, 90, '4 pisos', 'hm') + H.t(290, 114, 'el doble', 'ho') + H.t(290, 130, 'de tiempo', 'ho'),
  ]);

  xpNarra('alg-22a', {
    historia: simMira('nr-pt-kepler', 'Los planetas tenían un secreto, y alguien lo buscó durante **años**.', { g: 0 }, [
      ['Linz, 1618. Johannes Kepler revisa sus tablas: la distancia de cada planeta y su año.', {}],
      ['Los más lejanos tardan más en dar la vuelta. Pero ¿cuánto más?', { g: 1.6 }],
      ['Con 4 veces la distancia no se tarda 4 veces más. Tampoco 16.', { sis: 0, cuatro: 1 }],
      ['El 8 de marzo prueba una idea. Se equivoca en la cuenta, no le da y la descarta.', { cuatro: 0, mal: 1 }],
      ['La idea era buena. ¿Cuánto tarda ese planeta?', { mal: 0, q: 1 }],
    ], 'La respuesta pide caminar una potencia **hacia atrás**.'),
    recuerda: xpLazo('alg-21a', simHaz('nr-pt-lado', 'Un cuadrado de lado 6 es una **potencia**: 6². Jala la esquina hasta el lado 6.',
      { hasta: (c, v) => v.s === 6, sol: { s: 6 }, predice: { q: '¿Cuántas baldosas tiene?', ops: ['12', '36', '24'], bien: 1, porque: 'Son 6 filas de 6: 36. El 12 es 6 · 2, y el 24 es el borde.' } }, 'Del lado al área: se eleva al **cuadrado**.')),
    ideas: [
      ['Del área al lado', ['pt-lote'],
        simMira('nr-pt-lado', 'Ahora al revés: se conoce el **área** y falta el lado.', { s: 7, q: 'lado' }, [
          ['Este cuadrado tiene 49 baldosas. ¿Cuánto mide su lado?', {}, '$\\square \\cdot \\square = 49$'],
          ['Hay que buscar un número que por sí mismo dé 49. Es 7.', { q: 'raiz' }, '$7 \\cdot 7 = 49$'],
          ['A ese lado se le llama raíz cuadrada.', { s: 6.99 }, '$\\sqrt{49} = 7$'],
          ['Con 25, el lado es 5. No es la mitad de 25: es lo que se multiplica por sí mismo.', { s: 5 }, '$\\sqrt{25} = 5$'],
          ['Pista para números grandes: 289 acaba en 9, así que su raíz acaba en 3 o en 7. Es 17.', { s: 7 }, '$\\sqrt{289} = 17$'],
        ], '**Raíz cuadrada**: el lado del cuadrado que tiene esa área.'),
        simHaz('nr-pt-lado', 'Un planeta está 4 veces más lejos del Sol que la Tierra. Sus años T cumplen T · T = **64**. Busca el lado.',
          { hasta: c => c.A === 64, sol: { s: 8 }, predice: { q: '¿Cuánto es √64?', ops: ['32', '8', '16'], bien: 1, porque: '8 · 8 = 64. El 32 es la mitad de 64, y 32 · 32 pasa de mil.' } }, '$\\sqrt{64} = 8$: ese planeta tarda **8 años**.')],
      ['Raíz cúbica y más', ['pt-cubo-raiz', 'pt-deshace'],
        simMira('nr-pt-cubo', 'También se puede volver desde el **volumen** hasta la arista.', { k: 2 }, [
          ['Ocho cubitos forman un cubo de arista 2.', {}, '$2^3 = 8$'],
          ['Volver es la raíz cúbica. El 3 pequeño, el índice, dice qué potencia se deshace.', { k: 2.01 }, '$\\sqrt[3]{8} = 2$'],
          ['En la raíz cuadrada el índice es 2, y no se escribe.', { k: 1 }, '$\\sqrt[2]{49} = \\sqrt{49}$'],
          ['Hay raíces de cualquier índice. ¿Qué número, cinco veces como factor, da 32?', { k: 2 }, '$\\sqrt[5]{32} = 2$'],
          ['Raíz y potencia con el mismo número, índice y exponente, se deshacen.', { k: 3 }, '$(\\sqrt{50})^2 = 50 \\quad \\sqrt[3]{7^3} = 7$'],
        ], 'El **índice** dice cuántas veces va el factor: $\\sqrt[n]{a} = b$ si $b^n = a$ (con $n$ par, $b \\geq 0$).'),
        simHaz('nr-pt-cubo', 'Estira la arista hasta que el cubo tenga **27** cubitos.',
          { hasta: c => c.V === 27, sol: { k: 3 }, predice: { q: '¿Cuánto es ∛27?', ops: ['9', '3', '13.5'], bien: 1, porque: '3 · 3 · 3 = 27. El 9 es 27 ÷ 3, y 9 · 9 · 9 da 729.' } }, '$\\sqrt[3]{27} = 3$, porque $3^3 = 27$.'),
        xpHaz('casillas', 'Pregúntate siempre: ¿**qué número** elevado da eso?', { filas: [{ tex: '$\\sqrt[3]{1000}$', r: '10' }, { tex: '$(\\sqrt{21})^2$', r: '21' }, { tex: '$\\sqrt[4]{81}$', r: '3' }], fichas: ['10', '21', '3', '441', '9'], pista: 'Comprueba elevando: el índice dice cuántas veces va el factor.' }, 'Una raíz se **comprueba elevando**.')],
      ['Entre dos enteros', ['pt-acota'],
        simMira('nr-pt-decimas', '¿Y si el área no es de un cuadrado **exacto**? Por ejemplo, 20.', { x: 4, A: 20 }, [
          ['Con lado 4 el área es 16. Falta.', {}, '$4^2 = 16$'],
          ['Con lado 5 es 25. Se pasa. La raíz está en medio.', { x: 5 }, '$4 < \\sqrt{20} < 5$'],
          ['Se prueba con décimas: 4.4 se queda corto.', { x: 4.4 }, '$4.4^2 = 19.36$'],
          ['Y 4.5 se pasa por poco. Es la décima más cercana.', { x: 4.5 }, '$4.5^2 = 20.25$'],
          ['Así que √20 es más o menos 4.5. Sus decimales nunca terminan.', { x: 4.47 }, '$\\sqrt{20} \\approx 4.5$'],
        ], 'Si no es exacta, está **entre dos enteros**; luego se afina con décimas.'),
        xpLazo('alg-11c', simHaz('nr-pt-decimas', 'Agranda el cuadrado hasta que su área quede lo más cerca posible de **30**.',
          { hasta: (c, v) => Math.abs(v.x - 5.5) < 0.04, sol: { x: 5.5 }, predice: { q: '¿Entre qué enteros está √30?', ops: ['5 y 6', '6 y 7', '14 y 16'], bien: 0, porque: '5² = 25 y 6² = 36: el 30 queda en medio. El 15 es la mitad, no la raíz.' } }, '$5.5^2 = 30.25$, así que $\\sqrt{30} \\approx 5.5$. El valor exacto es **irracional**.'))],
      ['Raíz de un negativo', ['pt-raiz-signo'],
        simMira('nr-pt-espejo', '¿De qué número es **−9** el cuadrado? Busca abajo.', { x: 3 }, [
          ['El cuadrado de 3 cae en 9.', {}, '$3^2 = 9$'],
          ['El de −3 también cae en 9. Por acuerdo, √9 es solo el positivo.', { x: -3 }, '$\\sqrt{9} = 3 \\quad \\sqrt{(-3)^2} = 3$'],
          ['Ninguno cae a la izquierda: √−9 no es un número real.', { x: -4 }, '$\\sqrt{-9}$'],
          ['Con el cubo es distinto: −2 cae en −8.', { e: '3', x: -2 }, '$(-2)^3 = -8$'],
          ['Entonces sí se puede volver, y con el mismo signo.', { x: -2.01 }, '$\\sqrt[3]{-8} = -2$'],
        ], 'De un negativo: índice **par**, no hay raíz real; **impar**, sale negativa.'),
        xpLazo('ari-signos-3', simHaz('nr-pt-espejo', 'Estos son **cubos**. Mueve el número de arriba hasta que el de abajo sea **−27**.',
          { v: { e: '3', x: 1 }, hasta: c => c.r === -27, sol: { x: -3 }, predice: { q: '¿Cuánto es ∛(−27)?', ops: ['No existe', '3', '−3'], bien: 2, porque: '(−3)(−3) da 9, y otra vez por −3 da −27. Con tres factores el signo queda.' } }, '$\\sqrt[3]{-27} = -3$, porque $(-3)^3 = -27$.'))],
      ['Exponente fracción', ['pt-fraccion-exp'],
        simMira('nr-pt-ley', 'Una raíz también se escribe como **exponente**. Kepler lo necesita.', {}, [
          ['¿Qué exponente hace que dos iguales, juntos, den 4? Un medio y un medio suman 1.', {}, '$4^{1/2} \\cdot 4^{1/2} = 4^1$'],
          ['Eso mismo hace la raíz de 4. Son la misma cosa.', { r: 2 }, '$4^{1/2} = \\sqrt{4} = 2$'],
          ['¿Y 3/2? Primero la raíz, luego el cubo: los años de ese planeta.', { paso: 1 }, '$4^{3/2} = (\\sqrt{4})^3 = 2^3 = 8$'],
          ['El número de abajo es el índice; el de arriba, la potencia.', { paso: 0.99 }, '$8^{2/3} = (\\sqrt[3]{8})^2 = 2^2 = 4$'],
        ], '**Abajo** el índice, **arriba** la potencia: $a^{m/n} = (\\sqrt[n]{a})^m$'),
        simHaz('nr-pt-ley', 'Aleja el planeta hasta la distancia **16**. Su año será $16^{3/2}$.',
          { hasta: c => c.a === 16, sol: { r: 4 }, predice: { q: '¿Cuántos años tarda?', ops: ['24', '64', '16'], bien: 1, porque: 'La raíz de 16 es 4, y 4 al cubo es 64. El 24 es 16 por 3/2: multiplica, no eleva.' } }, '$16^{3/2} = (\\sqrt{16})^3 = 4^3 = 64$'),
        xpHaz('casillas', 'Primero la **raíz**, después la potencia.', { filas: [{ tex: '$8^{1/3}$', r: '2' }, { tex: '$32^{3/5}$', r: '8' }, { tex: '$9^{1/2}$', r: '3' }], fichas: ['2', '8', '3', '8/3', '4.5'], pista: 'El de abajo es el índice de la raíz. No se divide ni se multiplica.' }, '$8^{1/3}$ es $\\sqrt[3]{8} = 2$, y **no** $8 \\div 3$.')],
    ],
    aparece: simMira('nr-pt-v3', 'Muchas cosas de la naturaleza van al ritmo de una **raíz**.', {}, [
      ['Un péndulo 4 veces más largo tarda solo el doble en ir y volver.', {}, '$\\sqrt{4} = 2$'],
      ['Un tanque cúbico de mil litros tiene aristas de un metro.', { s: 1 }, '$\\sqrt[3]{1000} = 10$'],
      ['Un animal 10 000 veces más pesado gasta apenas unas mil veces más energía.', { s: 2 }, '$10\\,000^{3/4} = 10^3$'],
      ['Caer de 4 pisos toma el doble de tiempo que caer de uno, sin contar el aire.', { s: 3 }, '$\\sqrt{4} = 2$'],
    ], 'Cuando algo crece **más despacio** que su causa, a menudo hay una raíz.'),
    error: simHaz('nr-pt-junta', 'Hay quien suma las raíces: 3 + 4 = **7**. Achica el marco hasta que las 25 baldosas quepan sin huecos.',
      { hasta: c => c.A === 25, sol: { s: 5 }, predice: { q: '¿Cuánto es √(9 + 16)?', ops: ['7', '5', '12.5'], bien: 1, porque: 'Son 25 baldosas: 5 por 5. Un cuadrado de lado 7 necesita 49.' } }, 'Primero se suma adentro: $\\sqrt{9+16} = \\sqrt{25} = 5$, y **no** $3 + 4$.'),
    errorJuegos: ['pt-junta-cuadrados'],
    problema: simHaz('nr-pt-jupiter', 'Júpiter está 5.2 veces más lejos del Sol que la Tierra, y 5.2³ es **140.6**. Mueve los años hasta que T · T dé eso.',
      { hasta: (c, v) => Math.abs(v.T - 11.86) < 0.1, sol: { T: 11.9 }, predice: { q: '¿Cuánto tarda Júpiter en dar una vuelta?', ops: ['5 años', '12 años', '70 años'], bien: 1, porque: '11² = 121 y 12² = 144: la raíz queda casi en 12. El 70 es la mitad de 140.' } }, '$\\sqrt{140.6} \\approx 11.9$ años. Eso tarda de **verdad**.'),
    final: simMira('nr-pt-kepler', '**Kepler** no soltó del todo su idea.', { sis: 0, mal: 1 }, [
      ['El 15 de mayo la vuelve a probar, ahora con la cuenta bien hecha.', { g: 0.01 }],
      ['Con la distancia de la Tierra como 1, los años al cuadrado dan la distancia al cubo.', { mal: 0, ley: 1 }, '$T^2 = a^3$'],
      ['Contó que al principio creyó estar soñando.', { ley: 0, sis: 1, g: 1.2 }, '$T = a^{3/2}$'],
      ['La publicó en 1619. Años después le sirvió a Newton para explicar la gravedad.', { sis: 0, imp: 1 }],
      ['Hoy esa ley, con la masa de la estrella, dice qué tan lejos giran los planetas de otros soles.', { imp: 0, lejos: 1 }],
    ], 'Quien sabe volver de una potencia puede leer **el cielo**.'),
    cierre: 'Una raíz pregunta qué número, elevado, da ese resultado.',
  });

  // ============================================================================================== alg-22b · la hoja que no cambia de forma
  const R2 = Math.SQRT2;
  // Una hoja de ancho w y largo w·r, con su doblez a media altura; (x, y) es la esquina de abajo a la izquierda.
  const pliego = (x, y, w, r, n, cls = 'papel') => H.g(x, y, 1, H.r(0, -w * r, w, w * r, cls, 1) + H.l(0, -w * r / 2, w, -w * r / 2, 'lin pun') + H.p(`M${XPK.n(w - 10)} ${XPK.n(-w * r)} L${XPK.n(w)} ${XPK.n(-w * r + 10)} H${XPK.n(w - 10)} Z`, 'gris'), 0, n);
  M['nr-pt-carta'] = {
    ...quieta, alto: 186, v: { r: 1.4, hoja: 0, med: 0, q: 0, carta: 1, si: 0, serie: 0 },
    dib(v) {
      const w = 58, h = w * v.r, X = 150, Y = 144;
      return H.noche(186) + H.suelo(160, 186) + H.r(20, 18, 74, 62, 'hueco', 4) + H.r(24, 22, 66, 54, 'velo', 2) + H.l(57, 22, 57, 76, 'lib') + H.l(24, 49, 90, 49, 'lib')
        + H.f(media(v.carta), H.g(236, 84, 1, H.r(-62, -48, 124, 92, 'papel', 3) + lista(6, i => H.l(-48, -30 + i * 12, i === 5 ? 6 : 48, -30 + i * 12, 'lin')) + H.c(44, 32, 8, 'rojo'), -4, 'carta') + H.t(236, 156, '25 de octubre de 1786', 's hm'), 'carta')
        + H.f(media(v.hoja), pliego(X, Y, w, v.r, 'entera') + H.g(X + 84, Y, 1, H.r(0, -w, h / 2, w, 'oro', 1), 0, 'media') + H.t(X + w / 2, Y + 14, 'entera', 's hm') + H.t(X + 84 + h / 4, Y + 14, 'doblada', 's ho') + H.f(media(v.si), H.t(268, 48, 'misma', 'b hl') + H.t(268, 68, 'forma', 'b hl'), 'si') + H.f(media(v.med), H.t(268, 48, 'otra', 'b hr') + H.t(268, 68, 'forma', 'b hr'), 'no') + H.f(media(v.q), H.t(256, 64, '¿?', 'B ho'), 'q'), 'hojas')
        + H.f(media(v.serie), H.g(0, 0, 1, [[130, 152, 100, 141.4, 'papel'], [231, 152, 70.7, 100, 'oro'], [231, 51, 50, 35.4, 'azul'], [282, 51, 25, 35.4, 'lima']].map(q => H.r(q[0], q[1] - q[3], q[2], q[3], q[4], 1)).join('') + tinta(180, 88, 'A4', 'B') + tinta(266, 108, 'A5', 'b') + tinta(256, 38, 'A6', 's'), 0, 'seriea'), 'serie')
        + H.mesa(92, 178, 0.62) + H.g(92, 152, 1, H.p('M-6 0 V-9 H6 V0 Z', 'negro') + H.p('M0 -8 Q14 -22 18 -38 Q6 -30 -2 -10 Z', 'papel'), 0, 'tintero')
        + nom(H.persona(42, 180, 1.35, { pelo: 'largo', tela: 3, mano: [22, -36 - 10 * cl(v.hoja + v.serie)] }), 'georg');
    },
  };
  const forma2 = r => Math.round(20 / r) / 10;
  M['nr-pt-dobla'] = {
    alto: 192, v: { r: 2 },
    mandos: { r: { et: 'Largo de la hoja', min: 1, max: 2, paso: 0.1, cara: 'v', en: v => [66, 180 - 78 * v.r], de: (x, y) => (180 - y) / 78 } },
    calc: v => ({ r: Math.round(v.r * 10) / 10, m: forma2(v.r) }),
    dib(v, K, c) {
      const ok = c.r === c.m;
      return H.noche(192) + pliego(27, 180, 78, v.r, 'entera') + H.g(136, 180, 1, H.r(0, -78, 39 * v.r, 78, ok ? 'lima' : 'oro', 1), 0, 'media') + H.t(136 + 19.5 * v.r, 92, 'doblada', 's ho') + H.t(276, 40, 'largo por cada 1', 's hm') + H.t(276, 54, 'de ancho', 's hm')
        + H.t(276, 84, `entera: ${c.r}`, 'b ha') + H.t(276, 112, `doblada: ${c.m}`, `b ${ok ? 'hl' : 'ho'}`);
    },
    lee: (v, c) => `$${c.r} : 1 \\qquad ${c.m} : 1$`,
    dice: (v, c) => (c.r === c.m ? 'Entera y doblada tienen la misma forma.' : c.r > c.m ? 'La hoja entera es más alargada que la doblada.' : 'La hoja doblada es más alargada que la entera.'),
  };
  // Ladrillos de largo √b sobre una regla; los dorados pueden ser de otra base (o).
  const LU = b => 41 * Math.sqrt(b);
  M['nr-pt-hilera'] = {
    alto: 164, v: { b: '2', o: '2', m: 1, n: 0 },
    mandos: {
      m: { et: 'Ladrillos', min: 1, max: 5, paso: 1, cara: 'h', en: v => [24 + LU(+v.b) * v.m, 48], de: (x, y, v) => (x - 24) / LU(+v.b) },
      n: { et: 'Ladrillos dorados', min: 0, max: 4, paso: 1, limita: v => LU(+v.b) * v.m + LU(+v.o) * v.n < 296, cara: 'h', en: v => [24 + LU(+v.b) * v.m + LU(+v.o) * v.n, 48], de: (x, y, v) => (x - 24 - LU(+v.b) * v.m) / LU(+v.o) },
    },
    calc: v => ({ t: N(v.m) + N(v.n), L: Math.round((N(v.m) * Math.sqrt(+v.b) + N(v.n) * Math.sqrt(+v.o)) * 10) / 10 }),
    dib(v, K) {
      const lb = LU(+v.b), lo = LU(+v.o), X = 24, lad = (x, l, cls, s, n) => H.g(x, 104, 1, H.r(1, -30, l - 2, 30, cls, 4) + H.r(1, -8, l - 2, 8, 'velo', 3) + tinta(l / 2, -9, `√${s}`, 'b'), 0, n);
      return H.noche(164) + H.r(X, 104, 296, 26, 'gris2', 2) + lista(8, i => H.l(X + 41 * i, 104, X + 41 * i, 116) + H.t(X + 41 * i, 127, i, 's hm')) + lista(Math.ceil(v.m), i => H.f(cl(v.m - i), lad(X + lb * i, lb, 'azul', v.b, `a${i}`), `fa${i}`)) + lista(Math.ceil(v.n), i => H.f(cl(v.n - i), lad(X + lb * v.m + lo * i, lo, 'oro', v.o, `d${i}`), `fd${i}`))
        + H.t(X + lb * v.m / 2, 151, `${N(v.m) > 1 ? N(v.m) : ''}√${v.b}`, 'b ha') + (N(v.n) ? H.t(Math.min(310, X + lb * v.m + lo * v.n / 2), 151, `${N(v.n) > 1 ? N(v.n) : ''}√${v.o}`, 'b ho') : '');
    },
    lee(v) { const m = N(v.m), n = N(v.n), k = (z, b) => `${z > 1 ? z : ''}\\sqrt{${b}}`; return n ? (v.b === v.o ? `$${k(m, v.b)} + ${k(n, v.b)} = ${k(m + n, v.b)}$` : `$${k(m, v.b)} + ${k(n, v.o)}$`) : m > 1 ? `$(${k(m, v.b)})^2 = ${m * m} \\cdot ${v.b} = ${m * m * v.b}$` : `$(\\sqrt{${v.b}})^2 = ${v.b}$`; },
    dice: (v, c) => (N(v.n) ? (v.b === v.o ? `${N(v.m)} y ${N(v.n)}: ${c.t} ladrillos iguales de √${v.b}.` : 'Son ladrillos de distinto largo: no se cuentan juntos.') : `${N(v.m)} ${N(v.m) === 1 ? 'ladrillo' : 'ladrillos'}: mide cerca de ${c.L}.`),
  };
  // Los primos dentro de la raíz; cada pareja sale convertida en uno.
  M['nr-pt-salen'] = {
    alto: 168, v: { f: '223 3 2'.replace(/ /g, ''), p: 0 },
    mandos: { p: { et: 'Parejas que salen', min: 0, max: 2, paso: 1, cara: 'h', en: v => [262 - 96 * v.p, 140], de: x => (262 - x) / 96 } },
    calc(v) { const f = [...v.f].map(Number), p = N(v.p), fu = [f[0], f[2]].slice(0, p).reduce((a, b) => a * b, 1); return { fu, de: f.slice(2 * p).reduce((a, b) => a * b, 1), tot: f.reduce((a, b) => a * b, 1) }; },
    dib(v, K, c) {
      const f = [...v.f], x = i => 148 + i * 36, col = d => ({ 2: 'azul', 3: 'oro', 5: 'lima' })[d];
      return H.noche(168) + H.r(118, 46, 204, 60, 'hueco', 6) + H.p('M96 82 L104 76 L114 108 L126 40 H324', 'lib grueso') + f.map((d, i) => { const j = i >> 1, s = i < 4 ? cl(v.p - j) : 0, X = x(i) + (34 + j * 34 - x(i)) * s, Y = 76 - 26 * Math.sin(s * 3.1416); return (i < 4 && i % 2 === 0 ? H.f(1 - cl(s * 3), H.r(x(i) - 16, 58, 68, 36, 'velo', 16), `par${i}`) : '') + (i % 2 && s > 0.98 && i < 4 ? '' : H.g(X, Y, 1, H.c(0, 0, 14, col(d)) + tinta(0, 5, d, 'b'), 0, `n${i}`)); }).join('')
        + H.t(50, 120, 'afuera', 's hm') + H.t(220, 26, 'adentro', 's hm') + H.t(50, 34, c.fu > 1 ? c.fu : '', 'B hl');
    },
    lee: (v, c) => `$\\sqrt{${c.tot}} = ${c.fu > 1 ? `${c.fu}\\sqrt{${c.de}}` : `\\sqrt{${[...v.f].join(' \\cdot ')}}`}$`,
    dice: (v, c) => (N(v.p) === 0 ? 'Todos siguen adentro. Mira las parejas.' : `${N(v.p) === 1 ? 'Salió una pareja' : 'Salieron dos parejas'}: ${c.fu} afuera y ${c.de} adentro.`),
  };
  // Las mismas A baldosas en filas de w: cuando es cuadrado, la raíz sale exacta.
  M['nr-pt-acomoda'] = {
    alto: 178, v: { A: '36', w: 12, t: '' },
    mandos: { w: { et: 'Baldosas por fila', min: 4, max: 12, paso: 1, cara: 'h', en: v => [30 + 14.5 * v.w, 164], de: x => (x - 30) / 14.5 } },
    calc: v => ({ h: Math.ceil(+v.A / N(v.w)), ok: N(v.w) ** 2 === +v.A }),
    dib(v, K, c) {
      const w = N(v.w), A = +v.A;
      return H.noche(178) + H.l(28, 152, 30 + 14.5 * v.w, 152, 'lio') + lista(A, i => H.r(30 + 14.5 * (i % w), 134 - 14.5 * Math.floor(i / w), 13.5, 13.5, c.ok ? 'lima' : i % 2 ? 'azul' : 'agua', 2)) + H.t(272, 50, `${A} baldosas`, 'hm') + H.t(272, 82, A % w ? `filas de ${w}` : `${w} · ${A / w}`, 'b ho') + H.t(272, 112, c.ok ? `√${A} = ${w}` : 'no es cuadrado', c.ok ? 'b hl' : 'hm');
    },
    lee: (v, c) => `$\\sqrt{${v.A}}${c.ok ? ` = ${N(v.w)}` : ''}$`,
    dice: (v, c) => (c.ok ? `Quedó un cuadrado de ${N(v.w)} por ${N(v.w)}.` : +v.A % N(v.w) ? 'La última fila queda incompleta.' : `Rectángulo de ${N(v.w)} por ${c.h}.`),
  };
  // Debajo de la raya: √b · √m es el lado de un rectángulo de b por m baldosas. Cuando m = b, la raíz desaparece.
  M['nr-pt-abajo'] = {
    alto: 184, v: { a: '12', b: '6', m: 1 },
    mandos: { m: { et: 'Lo que multiplica', min: 1, max: 8, paso: 1, cara: 'v', en: v => [44 + 15 * +v.b + 8, 22 + 17 * v.m], de: (x, y) => (y - 22) / 17 } },
    calc: v => ({ P: +v.b * N(v.m), ok: Number.isInteger(Math.sqrt(+v.b * N(v.m))), q: +v.a / Math.sqrt(+v.b * N(v.m)) }),
    dib(v, K, c) {
      const b = +v.b, m = N(v.m), fr = (x, a, d, cls, n) => H.g(x, 0, 1, H.t(0, 66, a, `b ${cls}`) + H.l(-20, 78, 20, 78, 'lib') + H.t(0, 100, d, `b ${cls}`), 0, n);
      return H.noche(184) + lista(b * Math.ceil(v.m), i => H.f(cl(v.m - Math.floor(i / b)), H.r(24 + 15 * (i % b), 14 + 17 * Math.floor(i / b), 14, 16, m === b ? 'lima' : 'azul', 2), `t${i}`)) + fr(196, v.a, `√${b}`, 'ha', 'f1') + (m > 1 ? H.t(230, 84, '·', 'b') + fr(262, `√${m}`, `√${m}`, 'ho', 'f2') : '')
        + H.t(230, 136, 'abajo queda', 's hm') + H.t(230, 162, c.ok ? `√${c.P} = ${Math.sqrt(c.P)}` : `√${c.P}`, `b ${c.ok ? 'hl' : 'hr'}`);
    },
    lee(v, c) { const m = N(v.m), k = Math.sqrt(c.P), a = v.a / k; return c.ok ? `$\\dfrac{${v.a}\\sqrt{${m}}}{${k}}${Number.isInteger(a) && a > 1 ? ` = ${a}\\sqrt{${m}}` : ''}$` : `$\\dfrac{${m > 1 ? `${v.a}\\sqrt{${m}}` : v.a}}{\\sqrt{${c.P}}}$`; },
    dice: (v, c) => (c.ok ? `${c.P} baldosas forman un cuadrado: abajo ya no hay raíz.` : `Abajo sigue una raíz: ${c.P} no es un cuadrado.`),
  };
  // a² − b²: lo que queda del cuadrado grande se vuelve un rectángulo de (a − b) por (a + b).
  M['nr-pt-corta'] = {
    alto: 176, v: { t: 0 },
    mandos: { t: { et: 'Mover el pedazo', min: 0, max: 1, paso: 0.1, cara: 'h', en: v => [54 + 124 * v.t, 58 + 64 * v.t], de: x => (x - 54) / 124 } },
    calc: v => ({ ok: v.t > 0.95 }),
    dib(v, K, c) {
      const a = 118, b = 74, d = a - b, X = 32, Y = 26, f = 1 - v.t;
      return H.noche(176) + H.f(cl(1 - 2 * v.t), H.r(X + d, Y, b, b, 'rojo2', 2) + H.t(X + d + b / 2, Y + 34, 'se quita', 's') + H.t(X + d + b / 2, Y + 52, '2', 'b'), 'fuera') + H.g(0, 0, 1, H.r(X, Y + b, a, d, 'azul', 2), 0, 'base') + H.g(X + d / 2 + (a + b / 2 - d / 2) * v.t, Y + b / 2 + (b / 2 + d / 2) * v.t, 1, H.r(-d / 2, -b / 2, d, b, 'oro', 2), 90 * v.t, 'pedazo')
        + H.f(f, H.t(X + a / 2, 17, '√5', 'b ha'), 'l1') + H.f(cl(2 * v.t - 1), H.t(X + (a + b) / 2, 164, '√5 + √2', 'b hl') + H.t(X + a + b + 34, Y + b + 27, '√5 − √2', 'b hl') + H.t(112, 62, 'un solo rectángulo', 'hm'), 'l2') + H.t(280, 42, 'área azul', 's hm') + H.t(280, 57, 'y dorada:', 's hm') + H.t(280, 84, '5 − 2', 'b ho');
    },
    lee: (v, c) => (c.ok ? '$(\\sqrt5 - \\sqrt2)(\\sqrt5 + \\sqrt2) = 3$' : '$(\\sqrt5)^2 - (\\sqrt2)^2 = 5 - 2$'),
    dice: (v, c) => (c.ok ? 'La misma área, ahora en un rectángulo.' : 'Lleva el pedazo dorado al lado del azul.'),
  };
  // La regla: √2 y √3 pegados contra √5.
  M['nr-pt-mide'] = {
    alto: 174, v: { x: 0.5 },
    mandos: { x: { et: 'Marca de la regla', min: 0, max: 4, paso: 0.1, cara: 'h', en: v => [22 + 74 * v.x, 156], de: x => (x - 22) / 74 } },
    calc: v => ({ x: Math.round(v.x * 10) / 10 }),
    dib(v, K, c) {
      const U = 74, X = 22, bar = (x, l, y, cls, s, n) => H.g(x, y, 1, H.r(0, 0, U * l, 24, cls, 3) + tinta(U * l / 2, 17, s, 'b'), 0, n);
      return H.noche(174) + bar(X, Math.sqrt(5), 28, 'lima', '√5', 'c') + bar(X, R2, 66, 'azul', '√2', 'a') + bar(X + U * R2, Math.sqrt(3), 66, 'oro', '√3', 'b') + H.r(X - 8, 100, U * 4 + 16, 32, 'gris2', 3) + lista(41, i => H.l(X + 7.4 * i, 100, X + 7.4 * i, i % 10 ? (i % 5 ? 106 : 109) : 113)) + lista(5, i => H.t(X + U * i, 127, i, 's'))
        + H.l(X + U * v.x, 20, X + U * v.x, 134, 'lir') + H.t(282, 46, c.x.toFixed(1), 'B hr');
    },
    lee: (v, c) => `$${c.x.toFixed(1)}$`,
    dice: (v, c) => (Math.abs(c.x - 3.1) < 0.05 ? 'Ahí terminan √2 y √3 pegados.' : Math.abs(c.x - 2.2) < 0.05 ? 'Ahí termina √5, mucho antes que los otros dos.' : `La marca está en ${c.x.toFixed(1)}.`),
  };
  // La hoja A4: 210 mm de ancho.
  M['nr-pt-a4'] = {
    alto: 190, v: { L: 230 },
    mandos: { L: { et: 'Largo en milímetros', min: 210, max: 330, paso: 1, cara: 'v', en: v => [76, 182 - 0.5 * v.L], de: (x, y) => (182 - y) / 0.5 } },
    calc: v => ({ L: N(v.L), e: Math.round(N(v.L) / 2.1) / 100, d: Math.round(42000 / N(v.L)) / 100 }),
    dib(v, K, c) {
      const ok = Math.abs(v.L - 297) < 2;
      return H.noche(190) + pliego(24, 182, 105, v.L / 210, 'hoja') + H.g(144, 182, 1, H.r(0, -105, 0.25 * v.L, 105, ok ? 'lima' : 'oro', 1), 0, 'media') + H.t(284, 38, `${c.L} mm`, 'b ha') + H.t(284, 68, 'entera', 's hm') + H.t(284, 88, c.e.toFixed(2), 'b ha') + H.t(284, 116, 'doblada', 's hm') + H.t(284, 136, c.d.toFixed(2), `b ${ok ? 'hl' : 'ho'}`);
    },
    lee: (v, c) => `$${c.L} \\div 210 \\approx ${c.e.toFixed(2)}$`,
    dice: (v, c) => (Math.abs(v.L - 297) < 2 ? 'Entera y doblada: la misma forma.' : v.L < 297 ? 'Le falta largo: doblada queda más alargada.' : 'Le sobra largo: doblada queda menos alargada.'),
  };
  M['nr-pt-v4'] = hisVueltas([
    () => [[0, 1], [1, 0.707], [2, 0.5], [3, 0.354]].map(([i, q]) => H.g([50, 130, 210, 290][i], 78, 1, H.c(0, 0, 32, 'negro') + H.c(0, 0, 27 * q, 'luz') + lista(6, k => { const a = k * 1.0472; return H.l(27 * q * Math.cos(a), 27 * q * Math.sin(a), 30 * Math.cos(a + 0.6), 30 * Math.sin(a + 0.6), 'lin'); }), 0, `f${i}`) + H.t([50, 130, 210, 290][i], 136, ['1.4', '2', '2.8', '4'][i], 'b ho')).join('') + H.t(170, 28, 'la abertura de una cámara', 'hm'),
    () => H.g(0, 0, 1, H.r(24, 64, 300, 40, 'barro', 4) + lista(13, i => { const x = 24 + 300 * (1 - 2 ** (-i / 12)) / 0.62; return x < 324 ? H.l(x, 64, x, 104, 'li') : ''; }) + [72, 80, 88, 96].map(y => H.l(24, y, 324, y, 'lib fino')).join('') + H.c(24 + 300 * (1 - 2 ** (-6 / 12)) / 0.62 - 6, 84, 7, 'rojo'), 0, 'mastil') + H.t(170, 38, 'seis trastes arriba', 'hm') + H.t(170, 136, 'el tono sube √2 veces', 'ho'),
    () => H.g(110, 90, 1, H.r(-52, -52, 104, 104, 'barro', 1) + H.l(-52, 52, 52, -52, 'lib grueso pun'), 0, 'baldosa') + H.t(110, 164, '30 cm', 'b ha') + H.t(262, 82, 'el corte:', 'hm') + H.t(262, 108, '30√2 ≈ 42 cm', 'b ho'),
    () => H.g(108, 146, 1, H.r(-66, -60, 132, 60, 'gris', 6) + H.r(-66, -74, 132, 16, 'gris2', 4) + H.r(-50, -44, 40, 8, 'azul', 2) + H.r(20, -46, 34, 12, 'lima', 2) + H.r(66, -36, 40, 5, 'gris2', 2), 0, 'copiadora') + H.r(180, 88, 18, 25, 'papel', 1) + H.r(150, 16, 32, 45, 'papel', 1) + H.t(262, 66, 'reducir', 'hm') + H.t(262, 94, '71 %', 'B ho') + H.t(262, 124, '1 ÷ √2', 'hl'),
  ]);

  xpNarra('alg-22b', {
    historia: simMira('nr-pt-carta', 'Detrás de la hoja **A4**, la que usan en casi todo el mundo, hay un viejo **reto de álgebra**.', {}, [
      ['Gotinga, 1786. El profesor Georg Lichtenberg le escribe una carta a un colega.', {}],
      ['Le cuenta el reto que le puso a un estudiante: doblar una hoja sin que cambie de forma.', { carta: 0, hoja: 1, q: 1 }],
      ['Una cuadrada no sirve: doblada queda alargada.', { r: 1, q: 0, med: 1 }],
      ['Una del doble de largo tampoco: doblada queda cuadrada.', { r: 1.9 }],
      ['¿Qué largo tiene la que nunca cambia?', { r: 1.5, med: 0, q: 1 }],
    ], 'Hay **una sola** forma que lo logra, y esconde una raíz.'),
    recuerda: xpLazo('alg-12', simHaz('nr-pt-dobla', 'La forma es una **razón**: largo entre ancho. Acorta la hoja hasta que entera y doblada den lo mismo.',
      { hasta: c => c.r === c.m, sol: { r: 1.4 }, predice: { q: '¿Cuántas veces el ancho es el largo?', ops: ['1.5', '1.4', '1.2'], bien: 1, porque: 'Con 1.5, doblada da 1.3. Con 1.4 da 1.4: la misma forma.' } }, 'Si r es la razón, doblada es 2 ÷ r. Iguales: $r \\cdot r = 2$, o sea $r = \\sqrt{2}$.')),
    ideas: [
      ['Ladrillos de raíz', ['pt-ladrillos'],
        simMira('nr-pt-hilera', '√2 no cabe en decimales, pero sí es un **largo**. Úsalo como ladrillo.', {}, [
          ['Este ladrillo mide √2. Por sí mismo da 2.', {}, '$\\sqrt{2} \\cdot \\sqrt{2} = 2$'],
          ['Dos seguidos miden dos veces √2. Se escribe 2√2.', { m: 2 }, '$2\\sqrt{2}$'],
          ['¿De qué número es raíz? Se eleva: el 2 da 4 y la raíz da 2.', { m: 2.01 }, '$(2\\sqrt{2})^2 = 4 \\cdot 2 = 8$'],
          ['Entonces 2√2 y √8 son el mismo largo.', { m: 1.99 }, '$2\\sqrt{2} = \\sqrt{8}$'],
          ['Con tres: 9 por 2 son 18.', { m: 3 }, '$3\\sqrt{2} = \\sqrt{9 \\cdot 2} = \\sqrt{18}$'],
        ], 'Para entrar a la raíz, **se eleva**: $k\\sqrt{n} = \\sqrt{k^2 n}$'),
        simHaz('nr-pt-hilera', 'Arma con ladrillos de √2 el largo **√32**.',
          { mueve: ['m'], hasta: (c, v) => v.m === 4, sol: { m: 4 }, predice: { q: '¿Cuántos ladrillos son?', ops: ['4', '16', '30'], bien: 0, porque: '16 · 2 = 32, y el 16 es 4 al cuadrado: son 4 ladrillos.' } }, '$4\\sqrt{2} = \\sqrt{16 \\cdot 2} = \\sqrt{32}$')],
      ['Sacar parejas', ['pt-saca-parejas'],
        simMira('nr-pt-salen', 'Ahora al revés: lo que está adentro puede **salir** si tiene pareja.', {}, [
          ['Adentro está 72, partido en primos.', {}, '$\\sqrt{72} = \\sqrt{2 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 2}$'],
          ['Dos doses hacen un cuadrado. Su raíz es 2: sale uno.', { p: 1 }, '$\\sqrt{2 \\cdot 2} = 2$'],
          ['Los dos treses igual: sale un 3. Afuera se multiplican.', { p: 2 }, '$2 \\cdot 3 = 6$'],
          ['El que no tiene pareja se queda.', { p: 1.99 }, '$\\sqrt{72} = 6\\sqrt{2}$'],
          ['Atajo: buscar el cuadrado más grande que divide a 72.', { p: 2 }, '$\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$'],
        ], 'De cada **pareja** sale uno; el solo se queda.'),
        xpLazo('ari-divisibilidad-3', simHaz('nr-pt-salen', 'Aquí hay 108 en **factores primos**. Saca todas las parejas.',
          { v: { f: '22333' }, hasta: (c, v) => v.p === 2, sol: { p: 2 }, predice: { q: '¿Cómo queda √108?', ops: ['36√3', '6√3', '3√6'], bien: 1, porque: 'Salen un 2 y un 3, que dan 6. Queda un 3 sin pareja. El 36 es lo de adentro.' } }, '$\\sqrt{108} = \\sqrt{36 \\cdot 3} = 6\\sqrt{3}$'))],
      ['Sumar las iguales', ['pt-semejantes'],
        simMira('nr-pt-hilera', '¿Cuándo se pueden **sumar** dos raíces?', { b: '5', o: '5', m: 1, n: 1 }, [
          ['Un ladrillo de √5 y otro igual son dos.', {}, '$\\sqrt{5} + \\sqrt{5} = 2\\sqrt{5}$'],
          ['Se cuentan los de afuera. La raíz solo dice de qué ladrillo se habla.', { m: 2 }, '$2\\sqrt{5} + \\sqrt{5} = 3\\sqrt{5}$'],
          ['Con ladrillos distintos no hay un solo nombre. Se deja así.', { b: '2', o: '3', m: 1, n: 1 }, '$\\sqrt{2} + \\sqrt{3}$'],
          ['A veces parecen distintos y no lo son: √8 son dos de √2.', { o: '2', m: 2 }, '$\\sqrt{8} + \\sqrt{2} = 2\\sqrt{2} + \\sqrt{2} = 3\\sqrt{2}$'],
        ], 'Primero simplifica; luego suma solo las que tienen el **mismo número adentro** (el radicando).'),
        simHaz('nr-pt-hilera', 'Los tres azules son √18. Ponle al lado **√8**, con ladrillos dorados.',
          { v: { m: 3 }, mueve: ['n'], hasta: (c, v) => v.n === 2, sol: { n: 2 }, predice: { q: '¿Cuánto da √18 + √8?', ops: ['√26', '5√2', '5√4'], bien: 1, porque: '√8 son 2 ladrillos. 3 y 2 son 5, todos de √2: el de adentro no se suma.' } }, '$3\\sqrt{2} + 2\\sqrt{2} = 5\\sqrt{2}$')],
      ['Multiplicar por dentro', ['pt-producto-raiz'],
        simMira('nr-pt-acomoda', 'Multiplicar sí deja **juntar** raíces distintas.', { A: '16', w: 8 }, [
          ['Un piso de 8 por 2 lleva 16 baldosas.', {}, '$8 \\cdot 2 = 16$'],
          ['Las mismas baldosas arman un cuadrado de 4 por 4.', { w: 4 }, '$\\sqrt{16} = 4$'],
          ['Por eso, bajo una sola raíz, se multiplican los de adentro.', { w: 4.01 }, '$\\sqrt{8} \\cdot \\sqrt{2} = \\sqrt{8 \\cdot 2} = \\sqrt{16} = 4$'],
          ['Con la división pasa igual.', { A: '45', w: 9 }, '$\\dfrac{\\sqrt{45}}{\\sqrt{5}} = \\sqrt{\\dfrac{45}{5}} = \\sqrt{9} = 3$'],
        ], 'Al multiplicar o dividir, **todo entra** en una raíz: $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$'),
        simHaz('nr-pt-acomoda', '√3 · √12: son 12 por 3 baldosas. Acorta las filas hasta formar un **cuadrado**.',
          { hasta: c => c.ok, sol: { w: 6 }, predice: { q: '¿Cuánto da √3 · √12?', ops: ['√15', '36', '6'], bien: 2, porque: 'Adentro queda 3 · 12 = 36, y la raíz de 36 es 6. El √15 sale de sumar.' } }, '$\\sqrt{3} \\cdot \\sqrt{12} = \\sqrt{36} = 6$')],
      ['Sin raíz abajo', ['pt-racionaliza'],
        simMira('nr-pt-abajo', 'De una A4 a una A5, cada lado se divide entre √2. ¿Se puede **quitar** esa raíz de abajo?', { a: '4', b: '2' }, [
          ['Abajo hay √2. Dividir a mano entre 1.4142… es incómodo.', {}, '$\\dfrac{4}{\\sqrt{2}}$'],
          ['Se multiplica por √2 arriba y abajo. Es multiplicar por 1: nada cambia.', { m: 2 }, '$\\dfrac{4}{\\sqrt{2}} \\cdot \\dfrac{\\sqrt{2}}{\\sqrt{2}}$'],
          ['Abajo, √2 por √2 es 2. La raíz pasó arriba.', { m: 2.01 }, '$\\dfrac{4\\sqrt{2}}{2} = 2\\sqrt{2}$'],
          ['En una copiadora, 1 entre √2 es el botón de 71 %.', { a: '1' }, '$\\dfrac{1}{\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2} \\approx 0.71$'],
        ], '**Racionalizar**: multiplicar arriba y abajo por la raíz de abajo.'),
        simHaz('nr-pt-abajo', 'Abajo hay **√6**. Agrega filas hasta que las baldosas formen un cuadrado.',
          { hasta: (c, v) => v.m === 6, sol: { m: 6 }, predice: { q: '¿Cómo queda 12/√6?', ops: ['2', '6√2', '2√6'], bien: 2, porque: 'Por √6 arriba y abajo: 12√6 entre 6. Y 12 entre 6 es 2.' } }, '$\\dfrac{12}{\\sqrt{6}} = \\dfrac{12\\sqrt{6}}{6} = 2\\sqrt{6}$')],
      ['La pareja contraria', ['pt-conjugado'],
        simMira('nr-pt-corta', '¿Y si abajo hay una **resta** de raíces? Mira este cuadrado.', {}, [
          ['Un cuadrado de lado √5 tiene área 5. Se le quita uno de lado √2, de área 2.', {}, '$(\\sqrt{5})^2 - (\\sqrt{2})^2 = 5 - 2$'],
          ['Lo que queda se corta y se acomoda.', { t: 0.5 }, '$5 - 2 = 3$'],
          ['Sale un rectángulo: un lado es la resta y el otro, la suma.', { t: 1 }, '$(\\sqrt{5} - \\sqrt{2})(\\sqrt{5} + \\sqrt{2}) = 3$'],
          ['Así que la resta se multiplica por la suma, arriba y abajo, y las raíces se van.', { t: 0.99 }, '$\\dfrac{6}{\\sqrt{5} - \\sqrt{2}} = \\dfrac{6(\\sqrt{5} + \\sqrt{2})}{3}$'],
        ], 'Resta por suma, **sin raíces**: $(\\sqrt{a} - \\sqrt{b})(\\sqrt{a} + \\sqrt{b}) = a - b$'),
        xpLazo('alg-21b', simHaz('nr-pt-corta', 'En $(a+b)^2$ aparecían dos rectángulos más. Aquí no: lleva el pedazo **dorado** al otro lado.',
          { hasta: c => c.ok, sol: { t: 1 }, predice: { q: '¿Por cuánto se multiplica √5 − √2?', ops: ['√5 + √2', '√5 − √2', '√3'], bien: 0, porque: 'La resta por la suma da 5 − 2 = 3. Por ella misma volverían a salir raíces.' } }, 'Ese contrario se llama **conjugado**.'))],
    ],
    aparece: simMira('nr-pt-v4', '√2 aparece cuando algo se **duplica** en dos pasos iguales.', {}, [
      ['En una cámara, de 1.4 a 2 y de 2 a 2.8 entra cada vez la mitad de luz.', {}, '$2 \\cdot \\sqrt{2} \\approx 2.8$'],
      ['En una guitarra, doce trastes duplican la frecuencia del sonido. Seis la suben √2 veces.', { s: 1 }, '$\\sqrt{2} \\cdot \\sqrt{2} = 2$'],
      ['El corte en diagonal de una baldosa de 30 cm mide unos 42.', { s: 2 }, '$30\\sqrt{2} \\approx 42.4$'],
      ['Y una copiadora pone una hoja en la mitad del papel con 71 %.', { s: 3 }, '$\\dfrac{\\sqrt{2}}{2} \\approx 0.71$'],
    ], 'El área va **al doble**; el largo, por √2.'),
    error: xpLazo('alg-22a', simHaz('nr-pt-mide', 'Hay quien junta √2 + √3 en **√5**. Lleva la marca hasta donde acaban los dos pegados.',
      { hasta: c => Math.abs(c.x - 3.1) < 0.05, sol: { x: 3.1 }, predice: { q: '¿Cuánto mide √2 + √3?', ops: ['2.2', '3.1', '5'], bien: 1, porque: 'Con décimas: 1.4 + 1.7 = 3.1. La raíz de 5 mide apenas 2.2.' } }, '$\\sqrt{2} + \\sqrt{3} \\approx 1.4 + 1.7 = 3.1$, y $\\sqrt{5} \\approx 2.2$.')),
    errorJuegos: ['pt-mide-suma'],
    problema: simHaz('nr-pt-a4', 'Una hoja A4 mide 210 mm de ancho. Alárgala hasta que, doblada, tenga la **misma forma**.',
      { hasta: (c, v) => Math.abs(v.L - 297) < 2, sol: { L: 297 }, predice: { q: '¿Cuánto es 210 · √2?', ops: ['252 mm', '297 mm', '420 mm'], bien: 1, porque: '210 · 1.414 da casi 297. Con 420 la hoja sería el doble de larga.' } }, '$210\\sqrt{2} \\approx 297$ mm: eso mide una hoja **A4**. La hoja carta tiene otra forma.'),
    final: simMira('nr-pt-carta', '**Lichtenberg** cuenta en su carta lo que encontró.', { r: 1.5, hoja: 1, carta: 0, q: 1 }, [
      ['La hoja debía medir, de largo, √2 veces su ancho.', { r: 1.414, q: 0, si: 1 }, '$r^2 = 2$'],
      ['Y entonces vino la sorpresa: el papel en que escribía ya tenía esa forma.', { hoja: 0, si: 0, carta: 1 }],
      ['En 1922, en Alemania, esa razón se volvió norma. De ahí salen A4, A5 y A6.', { carta: 0, serie: 1 }],
      ['Dos hojas A5 juntas hacen una A4. Y ninguna cambia de forma.', { serie: 0.99 }, '$297 \\div 210 \\approx \\sqrt{2}$'],
    ], 'Cada vez que doblas una hoja A4, **√2 trabaja** por ti.'),
    cierre: 'Una raíz es un largo exacto: se trabaja sin pasarla a decimales.',
  });
}
