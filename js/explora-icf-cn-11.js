// Preicfes · Ciencias Naturales, mundos 11 «Gases y Disoluciones» y 12 «Electricidad y Magnetismo» (Explora). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const puntos = (K, x, y, w, h, n) => Array.from({ length: n }, (_, i) => K.c(x + 8 + ((i * 37) % 97) / 97 * (w - 16), y + 8 + ((i * 59) % 83) / 83 * (h - 16), 3.2, 'ff')).join('');
  // Émbolo con volumen w (0 a 1).
  const emb = (v, K) => { const w = 230 * v.w; return K.r(40, 30, 250, 76, 'fn', 4) + K.r(40, 30, w, 76, 'fa', 2) + puntos(K, 40, 30, w, 76, 18) + K.r(40 + w, 26, 10, 84, 'fk', 2) + K.t(170, 140, v.t, 'ta'); };
  const globo = (v, K) => K.c(170, 76, v.r, 'fa') + K.l(170, 76 + v.r, 170, 148, 'lm') + K.t(170, 168, v.t, 'ta');
  // Vaso con 16 granos de 1 g; n·5 son los litros (26 de alto cada uno): s señala el soluto, d marca los litros, c los cuenta,
  // o pone al lado un vaso pequeño con menos soluto y más concentrado.
  const vaso = (v, K) => {
    const litros = v.n * 5, alto = litros * 26;
    let h = K.r(70, 170 - alto, 100, alto, 'fa', 0) + K.pl([[70, 46], [70, 170], [170, 170], [170, 46]], 'gr') +
      Array.from({ length: 16 }, (_, i) => K.c(78 + ((i * 0.618 + 0.1) % 1) * 84, 170 - (i + 0.5) / 16 * alto, 2.8, 'fF')).join('') + K.t(120, 26, v.t, 'ta');
    for (let L = 1; L <= Math.floor(litros + 0.01); L++) {
      const y = 170 - 26 * L;
      h += K.f(v.d, K.l(70, y, 170, y, 'lm d') + K.t(62, y + 4, `${L} L`, 's tm', 'end') + K.t(178, y + 18, `${Math.round(16 / litros)} g`, 's tg', 'start'));
    }
    h += K.f(v.d, K.t(120, 196, `16 ÷ ${Math.round(litros)} = ${Math.round(160 / litros) / 10} g/L`, 'tg'));
    h += K.f(v.s, VV.chip(264, 92, 'soluto', 'ff') + VV.flecha(236, 104, 160, 146, 'lf gr', { fluye: true }));
    h += K.f(v.c, VV.chip(120, 222, 'soluto: 16 g, igual', 'ff'));
    return h + K.f(v.o, K.r(236, 148, 60, 22, 'fa', 0) + K.pl([[236, 124], [236, 170], [296, 170], [296, 124]], 'gr') +
      Array.from({ length: 8 }, (_, i) => K.c(242 + ((i * 0.618 + 0.1) % 1) * 48, 170 - (i + 0.5) / 8 * 22, 2.8, 'fF')).join('') +
      K.t(266, 114, '8 g en 0.5 L', 's') + K.t(266, 196, '16 g/L', 'tg'));
  };
  const pila = (K, x, y) => K.l(x - 10, y, x + 10, y, 'gr') + K.l(x - 5, y + 8, x + 5, y + 8, 'gr'), bom = (K, x, y, on) => K.c(x, y, 13, on > 0.5 ? 'ff' : 'fc') + K.l(x - 6, y - 6, x + 6, y + 6, 'lm') + K.l(x - 6, y + 6, x + 6, y - 6, 'lm');
  // Serie (p = 0) o paralelo (p = 1) con dos bombillos; a y b prendidos.
  const circ = (v, K) => (v.p < 0.5 ? K.pl([[70, 70], [70, 24], [270, 24], [270, 120], [70, 120], [70, 78]], 'gr') + bom(K, 130, 24, v.a) + bom(K, 210, 24, v.b) : K.pl([[70, 70], [70, 24], [270, 24], [270, 120], [70, 120], [70, 78]], 'gr') + K.l(170, 24, 170, 120, 'gr') + bom(K, 170, 72, v.a) + bom(K, 270, 72, v.b)) + pila(K, 70, 70) + K.t(170, 154, v.t, 'ta');
  const cargas = (v, K) => { const x = v.d / 2; return K.c(170 - x, 70, 20, v.s > 0 ? 'ff' : 'fa') + K.t(170 - x, 76, v.s > 0 ? '+' : '−', 'b') + K.c(170 + x, 70, 20, 'fa') + K.t(170 + x, 76, '−', 'b') + K.l(170 - x, 110, 170 - x + (v.s > 0 ? 1 : -1) * v.f, 110, 'la gr') + K.l(170 + x, 110, 170 + x - (v.s > 0 ? 1 : -1) * v.f, 110, 'la gr') + K.t(170, 148, v.t, 'ta'); };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const r1 = x => Math.round(x * 10) / 10, clip = x => Math.max(0, Math.min(1, x));
  // Una llama con su punto más caliente, centrada en (x, y).
  const llama = (x, y, k = 1) => [['ff', k, 0], ['fg', k * 0.5, 4]].map(([t, e, b]) => {
    const X = a => Math.round((x + a * e) * 10) / 10, Y = a => Math.round((y + b + a * e) * 10) / 10;
    return `<path class="xf ${t}" d="M${X(0)} ${Y(-14)} Q${X(14)} ${Y(0)} ${X(8)} ${Y(8)} Q${X(0)} ${Y(13)} ${X(-8)} ${Y(8)} Q${X(-14)} ${Y(0)} ${X(0)} ${Y(-14)}Z"/>`;
  }).join('');
  // Circuito de 9 V: r resistencia (dientes), i corriente (electrones), o abierto, g avance de los electrones.
  const ohm = (v, K) => {
    const abierto = v.o > 0.5, pasa = v.i > 0.3 && !abierto, cable = pasa ? 'lg xv-fluye' : 'lm', n = Math.round(v.r);
    let z = [[270, 62]];
    for (let k = 0; k < n; k++) z.push([260, 62 + 66 * (k + 0.25) / n], [280, 62 + 66 * (k + 0.75) / n]);
    z.push([270, 128]);
    let h = K.pl([[70, 86], [70, 40], [270, 40], [270, 62]], cable) + K.pl(z, 'lf gr') + K.pl([[270, 128], [270, 150], [196, 150]], cable) +
      K.pl([[144, 150], [70, 150], [70, 100]], cable) + K.l(54, 86, 86, 86, 'gr') + K.l(61, 100, 79, 100, 'gr') +
      K.l(144, 150, abierto ? 188 : 196, abierto ? 128 : 150, 'gr') + K.c(144, 150, 3.5, 'fk') + K.c(196, 150, 3.5, 'fk');
    const punto = s => { const d = ((s % 620) + 620) % 620; return d < 200 ? [70 + d, 40] : d < 310 ? [270, 40 + d - 200] : d < 510 ? [270 - (d - 310), 150] : [70, 150 - (d - 510)]; };
    const quieto = Array.from({ length: 12 }, (_, k) => punto(k * 620 / 12 + 24)).filter(q => !(q[0] === 70 && q[1] > 78 && q[1] < 108) && !(q[1] === 150 && q[0] > 136 && q[0] < 204));
    if (abierto) h += K.f(v.o, quieto.map(q => K.c(q[0], q[1], 3.5, 'fM')).join(''));
    else for (let k = 0; k < Math.round(v.i * 4); k++) {
      const q = punto((k / Math.round(v.i * 4) + v.g) * 620);
      if (!(q[0] === 70 && q[1] > 78 && q[1] < 108)) h += K.c(q[0], q[1], 4, 'fG');
    }
    h += K.f(v.p, K.t(30, 99, '9 V', 'b tg')) + (n > 0 ? K.t(310, 101, `${n} Ω`, 'b tf') : '');
    h += K.f(v.c, VV.num(170, 100, abierto || n < 1 ? 0 : r1(9 / n), 'A', 'ta') + K.t(170, 122, 'corriente', 's tm'));
    return h + K.f(v.c, K.t(170, 184, abierto ? 'abierto: no pasa corriente' : n > 4 ? '9 V ÷ 6 Ω' : '9 V ÷ 3 Ω', abierto ? 'tf' : 'b'));
  };
  // Energía como área: potencia hacia arriba, horas hacia la derecha. El horno (600 W · 2 h) y 100 W durante 12 h.
  const area = (v, K) => {
    const E = VV.ejes(52, 190, 220, 130, { xmax: 12, ymax: 650, xp: 2, yp: 200, xl: 'horas', yl: 'W' }), w = E.px(v.t) - 52;
    let h = E.h + (v.p > 1 ? K.r(52, E.py(v.p), w, 190 - E.py(v.p), 'fa', 2) : '');
    h += K.f(v.k, K.r(52, E.py(500), w, 190 - E.py(500), 'fg', 2) + K.t(96, 134, '1 kWh', 'tg', 'start'));
    h += K.f(v.e, K.t(96, 96, '1 200 Wh', 'ta', 'start'));
    h += K.f(v.q, K.r(204, 40, 106, 58, 'fc', 8) + K.t(257, 60, 'recibo', 's tm') + K.t(257, 86, '1.2 kWh', 'b tg'));
    h += K.f(v.l, K.r(52, E.py(100), 220, 190 - E.py(100), 'ff', 2) + K.t(220, 162, '100 W · 12 h', 's tf') + K.t(220, 136, 'misma energía', 's tf'));
    return h + K.t(170, 20, v.r, 'ta');
  };
  // Imanes: se atraen o se repelen (g separación, f el de la derecha volteado), uno partido (m, k) y metales (j, h, q).
  const imanes = (v, K) => {
    const iman = (x, y, w, a, b, alto = 28) => K.r(x, y, w / 2, alto, a === 'N' ? 'ff' : 'fa', 3) + K.r(x + w / 2, y, w / 2, alto, b === 'N' ? 'ff' : 'fa', 3) +
      K.t(x + w / 4, y + alto / 2 + 5, a) + K.t(x + 3 * w / 4, y + alto / 2 + 5, b);
    const xd = 170 + v.g / 2, giro = Math.abs(1 - 2 * v.f);   // el de la derecha se voltea
    let h = iman(170 - v.g / 2 - 70, 14, 70, 'S', 'N') + (giro > 0.7 ? iman(xd + 35 * (1 - giro), 14, 70 * giro, v.f > 0.5 ? 'N' : 'S', v.f > 0.5 ? 'S' : 'N')
      : K.r(xd + 35 * (1 - giro), 14, Math.max(4, 70 * giro), 28, 'fc', 3));
    h += K.f(v.a * clip(1 - 2 * v.f), VV.flecha(70, 60, 126, 60, 'lg gr', { fluye: true }) + VV.flecha(270, 60, 214, 60, 'lg gr', { fluye: true }) + K.t(170, 64, 'se atraen', 's tg'));
    h += K.f(clip(2 * v.f - 1), VV.flecha(126, 60, 70, 60, 'lf gr', { fluye: true }) + VV.flecha(214, 60, 270, 60, 'lf gr', { fluye: true }) + K.t(170, 64, 'se repelen', 's tf'));
    h += K.f(v.m, v.k < 0.5 ? iman(100, 84, 140, 'N', 'S') : iman(100 - 52 * (v.k - 0.5), 84, 68, 'N', 'S') + iman(172 + 52 * (v.k - 0.5), 84, 68, 'N', 'S') +
      K.f(2 * v.k - 1, K.t(170, 130, 'dos imanes completos', 's tm')));
    const x = K.lerp(196, 118, v.h);
    h += K.f(v.j, iman(14, 168, 60, 'S', 'N') + VV.chip(x, 154, 'hierro', 'fg') + VV.chip(x, 181, 'níquel', 'fg') + VV.chip(x, 208, 'cobalto', 'fg') + K.t(118, 237, 'atrae', 's tg'));
    return h + K.f(v.q, VV.chip(270, 163, 'cobre', 'fc') + VV.chip(270, 195, 'aluminio', 'fc') + K.t(270, 237, 'no atrae', 's tm'));
  };
  // Ida: un clavo con corriente atrae (a, s clips). Vuelta: un imán que se mueve (m) prende un bombillo (b); g, el generador.
  const bobina = (v, K) => {
    const n = Math.round(v.n), fin = 118 + (n - 1) * 14, ac = v.c > 0.5 ? 'la xv-fluye' : 'lm';
    let h = K.r(80, 34, 10, 28, 'fc', 2) + K.r(90, 42, 150, 12, 'fc', 2) + K.p([[240, 42], [257, 48], [240, 54]], 'fc') +
      Array.from({ length: n }, (_, k) => K.l(110 + k * 14, 36, 118 + k * 14, 60, 'lg gr')).join('') +
      K.pl([[60, 84], [110, 84], [110, 60]], ac) + K.pl([[52, 84], [30, 84], [30, 24], [fin, 24], [fin, 36]], ac) + K.l(52, 74, 52, 94, 'gr') + K.l(60, 79, 60, 89, 'gr');
    [[276, 78, 252, 36], [300, 78, 258, 54], [264, 82, 262, 30], [292, 84, 270, 46]].forEach(([x0, y0, x1, y1], i) => {
      const f = i < 2 ? v.a : v.s;
      h += K.f(v.c, K.r(K.lerp(x0, x1, f), K.lerp(y0, y1, f), 9, 18, 'fn', 5));
    });
    h += K.f(v.c, K.t(298, 22, 'electroimán', 's tg')) + K.l(14, 108, 326, 108, 'ls');
    let abajo = Array.from({ length: 5 }, (_, k) => `<ellipse class="xl lg" cx="${184 + 8 * k}" cy="160" rx="7" ry="25"/>`).join('') +
      K.pl([[184, 185], [184, 200], [292, 200], [292, 173]], 'lm') + K.pl([[216, 135], [216, 124], [292, 124], [292, 147]], 'lm') +
      K.f(v.b, K.c(292, 160, 24, 'fg sn')) + K.c(292, 160, 13, 'fc') + K.f(v.b, K.c(292, 160, 13, 'fG'));
    const x = K.lerp(66, 156, v.m);
    // Mientras hay corriente, el imán va y viene: quieto no habría luz.
    abajo += K.f(1 - v.g, `<g class="xv-vaiven" style="--a:${v.b > 0.5 && v.q < 0.5 ? 16 : 0}px">` + K.r(x - 32, 150, 32, 20, 'fa', 2) + K.r(x, 150, 32, 20, 'ff', 2) + K.t(x - 16, 165, 'S', 's') + K.t(x + 16, 165, 'N', 's') + '</g>');
    abajo += K.f(v.b * (1 - v.g), VV.flecha(78, 190, 140, 190, 'la gr', { fluye: true }));
    abajo += K.f(1 - v.g, K.t(66, 130, 'inducción', 's tg')) + K.f(v.q * clip(1 - 2 * v.g), K.t(130, 228, 'imán quieto: no hay luz', 's tm'));
    abajo += K.f(v.g, K.l(98, 170, 180, 162, 'lm gr') + K.c(72, 172, 27, 'fn') +
      `<g class="xv-gira" style="--t:2s">${[0, 45, 90, 135].map(g => K.l(...K.at(72, 172, 26, g), ...K.at(72, 172, 26, g + 180), 'la')).join('')}</g>` +
      VV.particulas(34, 114, 40, 26, 6, { tono: 'fa', r: 3, t: 0.8, a: 10 }) + `<g class="xv-gira" style="--t:1.4s">${K.r(180, 154, 20, 12, 'ff', 2) + K.r(200, 154, 20, 12, 'fa', 2)}</g>` +
      K.f(clip(2 * v.g - 1), K.t(150, 228, 'generador de una represa', 's ta')));
    return h + K.f(v.i, abajo);
  };
  // Lata rígida: T en kelvin y P en atmósferas siguen la proporción 300 K → 2 atm; n partículas; f fuego.
  const lata = (v, K) => {
    const t = v.T < 375 ? 1.9 : v.T < 525 ? 1.3 : 0.8, alto = v.T / 600 * 106, P = 2 * (v.T / 300) * (v.n / 10);
    let h = K.r(145, 30, 30, 10, 'fk', 2) + K.r(90, 40, 140, 120, 'fc', 14) + `<rect class="xl gr" x="90" y="40" width="140" height="120" rx="14"/>` +
      VV.particulas(98, 48, 124, 104, 10, { tono: 'fa', r: 5, t, a: 22 }) + K.f((v.n - 10) / 5, VV.particulas(102, 52, 116, 96, 5, { tono: 'fa', r: 5, t, a: 22, semilla: 9 }));
    h += K.r(34, 42, 12, 118, 'fc', 6) + K.r(35, 158 - alto, 10, alto, 'ff sn', 4) + K.c(40, 168, 12, 'fF') + K.t(40, 28, `${Math.round(v.T)} K`, 's tf');
    h += K.l(230, 90, 252, 90, 'lm gr') + K.c(284, 90, 32, 'fc') + [1, 2, 3, 4].map(p => K.l(...K.at(284, 90, 27, 210 - p * 48), ...K.at(284, 90, 32, 210 - p * 48), 'lm')).join('') +
      K.l(284, 90, ...K.at(284, 90, 25, 210 - P * 48), 'lg gr') + K.c(284, 90, 3.5, 'fk') + K.t(284, 142, `${r1(P)} atm`, 'tg');
    h += K.f(v.l * (1 - v.e), K.t(160, 21, 'volumen fijo', 's tm'));
    h += K.f(v.f, `<g class="xv-late">${[122, 160, 198].map(x => llama(x, 178, 1.15)).join('')}</g>` + K.t(160, 210, '¡puede reventar!', 'tf'));
    return h + K.f(v.e, K.t(160, 212, 'P · V = n · R · T', 'b ta'));
  };
  // Dilución: 12 g de soluto; V litros (54 de alto cada uno).
  const diluye = (v, K) => {
    const alto = v.V * 54;
    let h = K.r(90, 200 - alto, 80, alto, 'fa', 0) + K.f(v.b, K.r(90, 38, 80, 108, 'fg', 0)) + K.pl([[90, 28], [90, 200], [170, 200], [170, 28]], 'gr');
    for (let L = 1; L <= 3; L++) h += K.l(82, 200 - 54 * L, 90, 200 - 54 * L, 'lm') + K.t(76, 204 - 54 * L, `${L} L`, 's tm', 'end') + K.f(v.p, K.t(178, 231 - 54 * L, '4 g', 's tg', 'start'));
    for (let i = 0; i < 12; i++) h += K.c(98 + ((i * 0.618) % 1) * 64, 200 - (i + 0.5) / 12 * alto, 3.5, 'fF');
    h += K.f(v.a, K.t(130, 19, `${r1(v.V)} L a ${r1(12 / v.V)} g/L`, 'ta') + K.t(130, 220, '12 g de soluto', 's tf'));
    h += K.f(v.m, VV.chip(272, 20, 'meta: 4 g/L', 'fg'));
    h += K.f(v.b, K.l(214, 40, 214, 143, 'lg') + K.l(209, 40, 219, 40, 'lg') + K.l(209, 143, 219, 143, 'lg') + K.t(224, 96, 'se agregan 2 L', 's tg', 'start') +
      K.l(214, 149, 214, 199, 'la') + K.l(209, 149, 219, 149, 'la') + K.l(209, 199, 219, 199, 'la') + K.t(224, 178, 'había 1 L', 's ta', 'start'));
    return h + K.f(v.f, VV.chip(262, 226, 'final: 3 L', 'ff'));
  };
  // Tres cambios en una disolución: evaporar (a), agregar soluto (b) y servir (c); m ppm; z la dosis con un cero de más.
  const tresCambios = (v, K) => {
    const vaso = (x, w) => K.pl([[x - w / 2, 50], [x - w / 2, 122], [x + w / 2, 122], [x + w / 2, 50]], 'gr');
    const sitio = (x, w, alto, i, n) => [x - w / 2 + 8 + ((i * 0.618 + 0.1) % 1) * (w - 16), 122 - (i + 0.5) / n * alto];
    let h = K.t(54, 18, 'evaporar', 's') + K.t(164, 18, 'agregar soluto', 's') + K.t(276, 18, 'servir', 's');
    const a = 60 - 30 * v.a;
    h += K.r(24, 122 - a, 60, a, 'fa', 0) + vaso(54, 60) + Array.from({ length: 8 }, (_, i) => K.c(...sitio(54, 60, a, i, 8), 3.5, 'fF')).join('') +
      K.f(v.a, VV.particulas(28, 24, 52, 34, 8, { tono: 'fa', r: 3, t: 1.1, a: 9 }));
    h += K.r(134, 62, 60, 60, 'fa', 0) + vaso(164, 60) + Array.from({ length: 8 }, (_, i) => K.c(...sitio(164, 60, 60, i, 8), 3.5, 'fF')).join('') +
      K.f(v.b, Array.from({ length: 8 }, (_, i) => K.c(142 + ((i * 0.618 + 0.55) % 1) * 44, K.lerp(32, 122 - (i + 0.95) / 8 * 60, v.b), 3.5, 'fF')).join(''));
    const c = 60 - 30 * v.c;
    h += K.r(222, 122 - c, 60, c, 'fa', 0) + vaso(252, 60) + K.f(v.c, K.r(290, 122 - 45 * v.c, 40, 45 * v.c, 'fa', 0) + K.pl([[290, 68], [290, 122], [330, 122], [330, 68]], 'gr'));
    for (let i = 0; i < 4; i++) {
      h += K.c(...sitio(252, 60, 30, i, 4), 3.5, 'fF');
      const de = [sitio(252, 60, 30, i + 4, 4)[0], sitio(252, 60, 30, i, 4)[1]], al = sitio(310, 40, 45, i, 4);
      h += K.c(K.lerp(de[0], al[0], v.c), K.lerp(de[1] - 30 * (1 - v.c), al[1], v.c), 3.5, 'fF');
    }
    h += K.f(v.a, VV.chip(54, 144, 'sube', 'ff')) + K.f(v.b, VV.chip(164, 144, 'sube', 'ff')) + K.f(v.c, VV.chip(276, 144, 'igual', 'fa'));
    h += K.f(v.m, VV.chip(170, 178, '1 ppm = 1 mg por kg', 'fg'));
    return h + K.f(v.z, VV.barra(60, 213, 220, 12, v.z * 0.1, 'fa', 'dosis indicada', '5 mg') + VV.barra(60, 244, 220, 12, v.z, 'ff', 'con un cero de más', '50 mg'));
  };

  xpLec('icf-cn-gases-1', [
    ['Boyle',
      xpMira('dibujo', 'Empecemos por la idea: con la **misma temperatura**, presión por volumen **no cambia**.', { dib: emb, v: { w: 1, t: '12 L a 1 atm' }, alto: 152 }, [
        ['El gas ocupa doce litros.', {}],
        ['Sus partículas chocan con las paredes.', {}],
        ['A la mitad, chocan el doble de seguido.', { w: 0.5, t: '6 L a 2 atm' }, '$12 \\cdot 1 = 6 \\cdot 2$'],
        ['A la cuarta parte, cuatro veces.', { w: 0.25, t: '3 L a 4 atm' }, '$3 \\cdot 4 = 12$'],
        ['El producto siempre es el mismo.', {}],
      ], 'Menos volumen, más presión.'),
      xpHaz('fichas', 'Un gas ocupa 10 L a 3 atm. Pon el producto y el volumen a 5 atm.', { slots: fila('producto', 'litros'), fichas: ['30', '6', '15', '50', '2'], meta: ['30', '6'], alto: 96, pista: 'Multiplica y después divide entre 5.' }, '$10 \\cdot 3 = 30$ y $30 \\div 5 = 6$.')],
    ['Charles',
      xpMira('dibujo', 'Segunda idea: con la **misma presión**, el volumen sigue a los **kelvin**.', { dib: globo, v: { r: 40, t: '200 K: 4 L' }, alto: 178 }, [
        ['Un globo a doscientos kelvin.', {}],
        ['Al calentarlo, sus partículas empujan más.', { r: 46, t: '300 K: 6 L' }, '$\\tfrac{4}{200} = \\tfrac{6}{300}$'],
        ['Con el doble de kelvin, el doble de volumen.', { r: 50, t: '400 K: 8 L' }],
        ['Para pasar de Celsius se suman 273.', {}, '$27 + 273 = 300$'],
        ['En Celsius la proporción no vale.', {}],
      ], 'Volumen y kelvin, en proporción.'),
      xpHaz('fichas', 'Pon 7 °C en kelvin, y el volumen de 5 L a 280 K si pasa a 560 K.', { slots: fila('kelvin', 'litros'), fichas: ['280', '10', '266', '2.5', '7'], meta: ['280', '10'], alto: 96, pista: 'Suma 273; los kelvin se duplican.' }, '$7 + 273 = 280$; el doble de 5 es 10.')],
    ['Recipiente rígido',
      xpMira('dibujo', 'Tercera idea: si el **volumen** no cambia, la **presión** sigue a los kelvin.', { dib: lata, v: { T: 300, P: 2, n: 10, f: 0, e: 0, l: 0 }, alto: 224 }, [
        ['La lata no puede crecer.', { l: 1 }],
        ['Con 1.5 veces los kelvin, 1.5 veces la presión.', { T: 450, P: 3 }, '$2 \\cdot 1.5 = 3$'],
        ['Por eso no se arroja al fuego.', { T: 600, P: 4, f: 1 }],
        ['Al inflar entran más partículas.', { T: 300, P: 3, n: 15, f: 0 }],
        ['Una sola ecuación lo reúne todo.', { e: 1 }],
      ], 'Mira qué queda fijo.'),
      xpHaz('hoja', 'Pon al margen qué queda fijo.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['el volumen', 'la temperatura'], meta: [1, 0], paras: [['Se empuja despacio una jeringa tapada'], ['Se calienta un tanque de acero cerrado']], pista: 'Alguna no va ahí: ¿cambia el tamaño o el calor?' }, 'Despacio, la temperatura no cambia; el acero no crece.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Una llanta a 2 atm y 300 K se calienta a 330 K sin cambiar de tamaño. Subraya su presión.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['1.8 atm'], ['2.2 atm'], ['32 atm']], pista: 'Los kelvin subieron un 10 %.' }, '$2 \\cdot 1.1 = 2.2$.')],
  ], 'Boyle, Charles y lo que queda fijo.');

  xpLec('icf-cn-gases-2', [
    ['Soluto y disolución',
      xpMira('dibujo', 'Empecemos por la idea: la concentración compara el **soluto** con la **disolución**.', { dib: vaso, v: { s: 0, n: 0.4, d: 0, c: 0, o: 0, t: '16 g en 2 L' }, alto: 238 }, [
        ['Los puntos son el soluto.', { s: 1 }],
        ['Dieciséis gramos en dos litros.', { s: 0, d: 1 }, '$16 \\div 2 = 8$ g/L'],
        ['Si hay más agua, están más separados.', { n: 0.8, t: '16 g en 4 L' }, '$16 \\div 4 = 4$ g/L'],
        ['El soluto es el mismo.', { c: 1 }],
        ['Mucho soluto no es lo mismo que concentrado.', { o: 1 }],
      ], 'Soluto entre disolución.'),
      xpHaz('fichas', 'Pon la concentración de 18 g en 3 L, y el porcentaje de 4 g en 80 g de disolución.', { slots: fila('g/L', '%'), fichas: ['6', '5', '54', '4', '20'], meta: ['6', '5'], alto: 96, pista: 'Divide en los dos casos.' }, '$18 \\div 3 = 6$ y $4 \\div 80 = 5\\%$.')],
    ['Diluir',
      xpMira('dibujo', 'Segunda idea: al **diluir**, concentración por volumen **no cambia**.', { dib: diluye, v: { V: 1, a: 0, m: 0, p: 0, b: 0, f: 0 }, alto: 244 }, [
        ['Un litro a doce gramos por litro.', { a: 1 }],
        ['Se quiere a cuatro gramos por litro.', { m: 1 }],
        ['Los doce gramos llenan tres litros.', { V: 3, p: 1 }, '$12 \\div 4 = 3$'],
        ['Se agregan dos, no tres.', { b: 1 }, '$3 - 1 = 2$'],
        ['Ojo: el volumen final no es lo agregado.', { f: 1 }],
      ], 'Gramos iguales; resta lo que ya había.'),
      xpHaz('fichas', '3 L a 8 g/L se llevan a 2 g/L. Pon el volumen final y el agua que se agrega.', { slots: fila('final (L)', 'agua (L)'), fichas: ['12', '9', '24', '8', '3'], meta: ['12', '9'], alto: 96, pista: 'Hay 24 g.' }, '$24 \\div 2 = 12$ y $12 - 3 = 9$.')],
    ['Otras cosas que se hacen',
      xpMira('dibujo', 'Tercera idea: **evaporar** concentra; **sacar** un poco no cambia nada.', { dib: tresCambios, v: { a: 0, b: 0, c: 0, m: 0, z: 0 }, alto: 260 }, [
        ['Menos agua, mismo soluto.', { a: 1 }],
        ['Más soluto, casi el mismo volumen.', { b: 1 }],
        ['Sale soluto y sale agua por igual.', { c: 1 }],
        ['Para cantidades mínimas: partes por millón.', { m: 1 }],
        ['En un remedio, un cero de más importa.', { z: 1 }],
      ], 'Pregunta qué salió y qué entró.'),
      xpHaz('hoja', 'De 1 L a 6 g/L se evapora medio litro de agua. Subraya la nueva concentración.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['3 g/L'], ['6 g/L'], ['12 g/L']], pista: 'Los 6 g quedan en medio litro.' }, '$6 \\div 0.5 = 12$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un agua tiene 5 mg de cloro en 4 kg; lo permitido es hasta 2 ppm. Subraya lo correcto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Cumple: 1.25 ppm'], ['No cumple: 5 ppm'], ['No cumple: 20 ppm']], pista: 'Divide los miligramos entre los kilogramos.' }, '$5 \\div 4 = 1.25$.')],
  ], 'Soluto entre disolución, diluir y lo que cambia.');

  xpLec('icf-cn-electrico-1', [
    ['Ohm',
      xpMira('dibujo', 'Empecemos por la idea: **voltaje = corriente · resistencia**.', { dib: ohm, v: { p: 0, r: 0, i: 0, c: 0, o: 0, g: 0 }, alto: 196 }, [
        ['La pila empuja con nueve voltios.', { p: 1 }],
        ['La resistencia se opone: tres ohmios.', { r: 3 }],
        ['Entonces pasan tres amperios.', { i: 3, c: 1, g: 0.4 }, '$9 \\div 3 = 3$'],
        ['Con el doble de resistencia, la mitad.', { r: 6, i: 1.5, g: 0.6 }, '$9 \\div 6 = 1.5$'],
        ['Sin camino cerrado no pasa nada.', { o: 1, i: 0 }],
      ], 'Corriente es voltaje entre resistencia.'),
      xpHaz('fichas', 'Pon la corriente de 20 V en 5 Ω, y el voltaje que hace pasar 3 A por 7 Ω.', { slots: fila('corriente', 'voltaje'), fichas: ['4 A', '21 V', '100 A', '10 V', '2 A'], meta: ['4 A', '21 V'], alto: 96, pista: 'Divide en la primera y multiplica en la segunda.' }, '$20 \\div 5 = 4$ y $3 \\cdot 7 = 21$.')],
    ['Serie y paralelo',
      xpMira('dibujo', 'Segunda idea: en **serie** hay un camino; en **paralelo**, varios.', { dib: circ, v: { p: 0, a: 1, b: 1, t: 'en serie' }, alto: 164 }, [
        ['Dos bombillos en el mismo camino.', {}],
        ['Si uno se quema, se corta el camino.', { a: 0, b: 0, t: 'se apagan los dos' }],
        ['Ahora cada uno tiene el suyo.', { p: 1, a: 1, b: 1, t: 'en paralelo' }],
        ['Si uno se quema, el otro sigue.', { a: 0, t: 'el otro sigue' }],
        ['En serie se suman las resistencias.', {}, '$4 + 6 = 10$ Ω'],
      ], 'Serie: un camino. Paralelo: varios.'),
      xpHaz('fichas', '6 V en paralelo a dos resistencias de 3 Ω. Pon la corriente de cada rama y la total.', { slots: fila('cada rama', 'total'), fichas: ['2 A', '4 A', '1 A', '6 A', '3 A'], meta: ['2 A', '4 A'], alto: 96, pista: 'Cada una recibe los 6 V.' }, '$6 \\div 3 = 2$ y $2 + 2 = 4$.')],
    ['Potencia',
      xpMira('dibujo', 'Tercera idea: **potencia = voltaje · corriente**; la energía es potencia por **tiempo**.', { dib: area, v: { p: 0, t: 0.35, e: 0, k: 0, q: 0, l: 0, r: '' }, alto: 228 }, [
        ['Un horno pequeño usa esto.', { p: 600, r: '120 V · 5 A = 600 W' }],
        ['En dos horas gasta esta energía.', { t: 2, e: 1, r: '600 W · 2 h = 1 200 Wh' }],
        ['Mil vatios hora son un kilovatio hora.', { k: 1, r: '1 000 Wh = 1 kWh' }],
        ['Eso se paga en el recibo.', { q: 1, r: 'recibo: se cobran kWh' }],
        ['Poca potencia por mucho tiempo también suma.', { l: 1, r: '100 W · 12 h = 1 200 Wh' }],
      ], 'Vatios por horas.'),
      xpHaz('fichas', 'Un televisor de 80 W encendido 5 h. Pon los Wh y los kWh.', { slots: fila('Wh', 'kWh'), fichas: ['400', '0.4', '16', '4', '40'], meta: ['400', '0.4'], alto: 96, pista: 'Multiplica y después divide entre mil.' }, '$80 \\cdot 5 = 400$ Wh.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'En serie, 12 V con 2 Ω y 4 Ω. Subraya el voltaje de la resistencia de **4 Ω**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['12 V'], ['8 V'], ['4 V']], pista: 'Halla primero la corriente.' }, '$12 \\div 6 = 2$ A y $2 \\cdot 4 = 8$ V.')],
  ], 'Ohm, caminos y vatios por horas.');

  xpLec('icf-cn-electrico-2', [
    ['Cargas',
      xpMira('dibujo', 'Empecemos por la idea: iguales se **repelen**, distintas se **atraen**; y la **distancia** importa mucho.', { dib: cargas, v: { d: 160, s: -1, f: 9, t: '' }, alto: 158 }, [
        ['Dos cargas negativas se repelen.', { t: 'iguales: se repelen' }],
        ['Una positiva y una negativa se atraen.', { s: 1, t: 'distintas: se atraen' }],
        ['Al acercarse, la fuerza crece.', { d: 80, f: 36, t: 'a la mitad: 4 veces más' }],
        ['Al alejarse, baja con el cuadrado.', { d: 200, f: 5.8, t: 'más lejos, menos' }],
        ['La carga no se crea: pasa de un cuerpo a otro.', {}],
      ], 'Al doble de lejos, la cuarta parte.'),
      xpHaz('fichas', 'Dos cargas se atraen con fuerza 100. Pon la fuerza al doble de distancia y con una carga tres veces mayor.', { slots: fila('doble distancia', 'carga · 3'), fichas: ['25', '300', '50', '900', '200'], meta: ['25', '300'], alto: 96, pista: 'La distancia, al cuadrado; la carga, no.' }, '$100 \\div 4 = 25$ y $100 \\cdot 3 = 300$.')],
    ['Imanes',
      xpMira('dibujo', 'Segunda idea: todo imán tiene **dos polos**, aunque se parta.', { dib: imanes, v: { g: 70, a: 0, f: 0, m: 0, k: 0, j: 0, h: 0, q: 0 }, alto: 244 }, [
        ['Los polos distintos se buscan.', { g: 4, a: 1 }],
        ['Polos iguales se rechazan.', { f: 1, g: 110 }],
        ['Al partirlo salen dos imanes completos.', { m: 1, k: 1 }],
        ['Atrae solo algunos metales.', { j: 1, h: 1 }],
        ['Y deja quietos a otros.', { q: 1 }],
      ], 'Dos polos, siempre.'),
      xpHaz('hoja', 'Subraya lo que un imán **sí** atrae.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Alambre de cobre'], ['Papel de aluminio'], ['Puntilla de hierro']], pista: 'No atrae todos los metales.' }, 'El hierro sí; cobre y aluminio, no.')],
    ['De ida y vuelta',
      xpMira('dibujo', 'Tercera idea: la **corriente** produce magnetismo y el **imán que se mueve**, corriente.', { dib: bobina, v: { c: 0, n: 4, a: 0, s: 0, i: 0, m: 0, b: 0, q: 0, g: 0 }, alto: 238 }, [
        ['Con corriente, el clavo atrae.', { c: 1, a: 1 }],
        ['Con más vueltas de cable es más fuerte.', { n: 8, s: 1 }],
        ['Al mover el imán aparece corriente.', { i: 1, m: 1, b: 1 }],
        ['Si se queda quieto, no.', { b: 0, q: 1 }],
        ['Así se produce casi toda la electricidad.', { g: 1, b: 1 }],
      ], 'Ida: electroimán. Vuelta: inducción.'),
      xpHaz('hoja', 'Pon al margen qué ocurre.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['inducción', 'electroimán'], meta: [1, 0], paras: [['Una cerradura que se abre con un botón y corriente'], ['Una bicicleta cuya rueda mueve un imán y prende una luz']], pista: 'Alguna no va ahí: ¿entra corriente o sale corriente?' }, 'La cerradura recibe corriente; la bicicleta la produce.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un imán quieto dentro de una bobina no prende la luz. Subraya qué hay que hacer.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Mover el imán'], ['Enfriar la bobina'], ['Pintar el imán']], pista: 'La corriente aparece con un cambio.' }, 'Al moverlo aparece corriente.')],
  ], 'Cargas, polos, y de ida y vuelta.');
}
