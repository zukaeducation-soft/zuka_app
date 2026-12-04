// Preicfes · Matemáticas · mundo base «Potencias, Raíces y Plano» (spec 2026-11-30-preicfes-ma-potencias): explicación de cada
// lección, desde cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso). Los «Tu turno» se responden sobre la escena (cuadrados
// que crecen, exponentes, el punto que se corre, la escalera de × 10, el plano con su punto); solo la práctica del examen es A–D.
// Ejemplos propios, que no salen en los ejercicios de la lección (js/courses/preicfes-ma-potencias.js).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const ABCD = ['A', 'B', 'C', 'D'];
  const M = n => String(Math.round(n)).replace('-', '−');
  const SUP = n => [...String(n)].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  const mil = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  // El número n con el punto corrido k lugares (k > 0 a la derecha).
  const corre = (n, k) => {
    const [e, d = ''] = String(n).split('.'), dig = e + d, pos = e.length + k;
    let s = pos <= 0 ? `0.${'0'.repeat(-pos)}${dig}` : pos >= dig.length ? dig + '0'.repeat(pos - dig.length) : `${dig.slice(0, pos)}.${dig.slice(pos)}`;
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s.replace(/^0+(?=\d)/, '');
  };
  const conEsp = s => { const [e, d] = s.split('.'); return mil(e) + (d ? `.${d}` : ''); };
  // Cifras quietas en sus casillas y el punto que se mueve. v { n, k, t }
  const coma = (v, K) => {
    const [e, d = ''] = String(v.n).split('.'), W = 26, x0 = 170, y = 66, k = Math.round(v.k);
    let h = K.t(170, 20, v.t || '', 'b ta');
    for (let i = -6; i <= 4; i++) {
      const c = i <= 0 ? e[e.length - 1 + i] : d[i - 1], x = x0 + (i - 0.5) * W;
      const cero = c == null && ((i > d.length && i <= k) || (i <= -e.length && i >= k));
      if (x < 6 || x > 334) continue;
      h += K.r(x - 11, y - 18, 22, 30, c != null ? 'fa' : 'fc d', 5);
      if (c != null) h += K.t(x, y + 4, c, 'b'); else if (cero) h += K.t(x, y + 4, '0', 'b tm');
    }
    return h + K.c(x0 + v.k * W, y + 10, 4.6, 'fA');
  };
  // (−4)² frente a −4²: dos tarjetas; a y b revelan cada resultado. v { a, b }
  const signo = (v, K) => {
    const card = (x, tit, paso, res, on, cls) => K.r(x, 14, 150, 106, 'fc', 10) + K.t(x + 75, 44, tit, 'b ta') + K.t(x + 75, 74, paso, 's') + (on ? K.t(x + 75, 104, res, `b ${cls}`) : '');
    return card(10, '(−4)²', '(−4) · (−4)', '= 16', v.a >= 0.5, 'ta') + card(180, '−4²', '−(4 · 4)', '= −16', v.b >= 0.5, 'tg');
  };
  // Una recta de números con el cuadrado de cada entero encima; la bandera en x. v { x, lo, hi }
  const encierra = (v, K) => {
    const lo = v.lo ?? 2, hi = v.hi ?? 7, X = t => 34 + (t - lo) / (hi - lo) * 272, y = 84;
    let h = K.l(X(lo), y, X(hi), y, 'lm');
    for (let t = lo; t <= hi; t++) h += K.l(X(t), y - 6, X(t), y + 6, 'lm') + K.t(X(t), y + 24, t, 's') + K.t(X(t), y - 20, `${t * t}`, 's tm');
    h += K.t(34, 40, 'cuadrados:', 's tm', 'start');
    if (v.x != null) h += K.l(X(v.x), y - 52, X(v.x), y, 'la') + K.p([[X(v.x), y - 52], [X(v.x) + 20, y - 45], [X(v.x), y - 38]], 'fA');
    return h + K.t(170, 136, v.t || '', 'ta');
  };
  // La escalera de potencias de diez: b marcado y la ficha k saltos más arriba. v { k, b, tb, lo, hi, t }
  const escalera = (v, K) => {
    const lo = v.lo, hi = v.hi, X = e => 30 + (e - lo) / (hi - lo) * 280, y = 84, k = Math.round(v.k);
    let h = K.l(X(lo), y, X(hi), y, 'lm') + K.t(170, 22, v.t || '', 'ta');
    for (let e = lo; e <= hi; e++) h += K.l(X(e), y - 6, X(e), y + 6, 'lm') + K.t(X(e), y + 24, `10${SUP(e)}`, 's tm');
    for (let i = 0; i < k; i++) { const a = X(v.b + i), b = X(v.b + i + 1); h += K.arc((a + b) / 2, y, (b - a) / 2, 0, 180, 'la gr') + K.t((a + b) / 2, y - (b - a) / 2 - 6, '×10', 's ta'); }
    return h + K.c(X(v.b), y, 6, 'fg') + K.t(X(v.b), y + 44, v.tb || '', 's tg') + K.c(X(v.b + v.k), y, 7, 'fA');
  };
  // Un número grande y su forma m · 10^k. v { n, m, k }
  const cient = (v, K) => {
    const k = Math.round(v.k);
    return K.t(170, 34, conEsp(v.n), 'B') + K.t(170, 80, `${v.m} · 10${SUP(k)}`, 'B ta') + K.t(170, 110, `= ${conEsp(corre(v.m, k))}`, 's tm');
  };
  // Renglones que aparecen uno a uno. v { n, l: [...] }
  const pasos = (v, K) => v.l.slice(0, Math.round(v.n)).map((s, i) => K.t(170, 30 + i * 32, s, i === v.l.length - 1 ? 'b ta' : 's')).join('');

  // El plano de −5 a 5. v { x, y, pts: [[x, y, rótulo]], cam: [x0, y0] desde donde se camina, ref: 'x' | 'y', oculto, et }
  const PU = 16, PX = x => 170 + x * PU, PY = y => 96 - y * PU;
  const plano = (v, K) => {
    let h = '';
    for (let i = -5; i <= 5; i++) h += K.l(PX(i), PY(-5), PX(i), PY(5), i ? 'lr' : 'lm') + K.l(PX(-5), PY(i), PX(5), PY(i), i ? 'lr' : 'lm');
    for (const i of [-4, -2, 2, 4]) h += K.t(PX(i), PY(0) + 13, M(i), 's tm') + K.t(PX(0) - 5, PY(i) + 4, M(i), 's tm', 'end');
    h += K.t(PX(5) + 4, PY(0) + 4, 'x', 's tm', 'start') + K.t(PX(0) + 9, PY(5) + 9, 'y', 's tm', 'start');
    if (v.ref) h += v.ref === 'x' ? K.l(PX(-5), PY(0), PX(5), PY(0), 'lg gr') : K.l(PX(0), PY(-5), PX(0), PY(5), 'lg gr');
    for (const [x, y, t] of v.pts || []) h += K.c(PX(x), PY(y), 4.5, 'fa') + (t ? K.t(PX(x) + (izq(x) ? -8 : 8), PY(y) + (bajo(y) ? 18 : -7), t, 's ta', izq(x) ? 'end' : 'start') : '');
    if (v.cam) { const [a, b] = v.cam; h += K.l(PX(a), PY(b), PX(v.x), PY(b), 'la gr') + K.l(PX(v.x), PY(b), PX(v.x), PY(v.y), 'la gr'); }
    if (v.cinta) { const [a, b] = v.cinta; h += K.l(PX(a), PY(b), PX(a + (v.d || 0)), PY(b), 'la gr'); }
    // El rótulo va debajo del punto, salvo cuando caería sobre los números del eje x.
    if (!v.oculto && v.x != null) h += K.c(PX(v.x), PY(v.y), 6, 'fA') + (v.et ? K.t(PX(v.x) + (v.x < 0 ? -9 : 9), PY(v.y) + (v.y > -0.5 && v.y < 1.6 ? -10 : 16), v.et, 's ta', v.x < 0 ? 'end' : 'start') : '');
    return h;
  };
  // Un punto pegado por debajo al eje x lleva su rótulo abajo (y a la izquierda si x es negativa), lejos de los números.
  const bajo = y => y < 0 && y >= -2.5, izq = x => x > 2 || x < 0;
  const pv = o => ({ x: 0, y: 0, cam: null, ref: null, et: '', oculto: 0, d: 0, ...o });
  const libre = (x, y) => [{ k: ['x', 'y'], min: [-5, -5], max: [5, 5], paso: 1, r: 10, en: v => [PX(v.x), PY(v.y)], de: (a, b) => [(a - 170) / PU, (96 - b) / PU] }];

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  // Un cuadrado de cuadritos que crece fila a fila: lado por lado.
  const cuadritos = (v, K) => {
    const u = 28, s = v.s, n = Math.round(s);
    let h = '';
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) h += K.f(clip(s - i) * clip(s - j), K.r(26 + i * u, 176 - (j + 1) * u, u - 3, u - 3, 'fa', 4));
    h += K.f(clip(s), K.t(n === 1 ? 22 : 26 + n * u / 2, 195, n === 1 ? 'una fila de 1' : `${n} filas de ${n}`, 's tm', n === 1 ? 'start' : 'middle'));
    h += K.f(clip(s), VV.num(258, 66, `${n} · ${n} = ${n * n}`)) + K.f(v.e, K.t(258, 108, `${n}² = ${n * n}`, 'B tg'));
    return h + K.f(v.no, `<rect class="xl lf gr" x="22" y="${176 - 2 * u - 2}" width="${5 * u + 5}" height="${2 * u + 3}" rx="7"/>` + K.t(258, 148, '5 · 2 = 10', 'b tf') + K.t(258, 170, 'son solo dos filas', 's tf'));
  };
  // 49 cuadritos sueltos que se acomodan en un cuadrado: la raíz es el lado cuando no sobra ninguno.
  const tapete = (v, K) => {
    const u = 20, s = v.s, n = Math.round(s), sueltos = Math.max(0, 49 - n * n);
    let h = K.f(clip(s), `<rect class="xl lm d" x="14" y="${K.n(176 - s * u - 2)}" width="${K.n(s * u + 2)}" height="${K.n(s * u + 2)}" rx="4"/>`), t = '';
    for (let i = 0; i < 49; i++) {
      const a = Math.floor(Math.sqrt(i)), k = i - a * a, col = k <= a ? a : k - a - 1, fil = k <= a ? k : a, f = clip(s - a), lado = mez(9, 17, f);
      t += K.r(mez(188 + 12 * (i % 5), 16 + col * u, f), mez(150 - 12 * Math.floor(i / 5), 176 - (fil + 1) * u, f), lado, lado, f > 0.99 ? 'fa' : 'fg', 3);
    }
    h += K.f(v.q, t + K.t(86, 196, n ? `lado: ${n}` : 'lado: ?', 'b ta') + K.f(clip(sueltos), K.t(217, 22, `sueltos: ${sueltos}`, 's tg')));
    h += K.f(v.r, VV.num(284, 66, '√49') + K.t(284, 102, '= 7', 'B ta') + K.t(284, 123, 'el lado', 's tm'));
    return h + K.f(v.d, K.t(284, 150, '7² = 49', 'b tg') + VV.flecha(250, 160, 318, 160, 'lg', { fluye: true }) + VV.flecha(318, 172, 250, 172, 'la', { fluye: true }) + K.t(284, 192, '√49 = 7', 'b ta'));
  };
  // El cuadrado de lado 3 repetido: al doble caben 4 y al triple, 9.
  const crece = (v, K) => {
    const u = 17, s = v.s, n = Math.round(s), m = Math.round(s / 3);
    let h = '';
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const ver = i + j ? clip((s - 3 * Math.max(i, j)) / 3) : 1, x = 24 + i * 3 * u, y = 176 - (j + 1) * 3 * u;
      let b = '';
      for (let p = 0; p < 3; p++) for (let q = 0; q < 3; q++) b += K.r(x + p * u, y + q * u, u - 2, u - 2, (i + j) % 2 ? 'fg' : 'fa', 3);
      h += K.f(ver, b + K.f(v.c, `<rect class="xl gr" x="${x - 1}" y="${y - 1}" width="${3 * u}" height="${3 * u}" rx="5"/>`));
    }
    h += K.f(v.c, Array.from({ length: m >= 2 ? m * m : 0 }, (_, k) => K.t(24 + (k % m) * 3 * u + 1.5 * u - 1, 176 - (Math.floor(k / m) * 3 + 1.5) * u + 6, k + 1, 'B')).join(''));
    h += K.f(clip(s - 2), VV.num(262, 52, `lado ${n}`) + K.t(262, 82, `área ${n * n}`, 'b'));
    return h + K.f(clip((s - 4) / 2), VV.chip(262, 118, `lado × ${m}`, 'fa') + VV.chip(262, 150, `área × ${m * m}`, 'fg'));
  };
  // Los dos números cuyo cuadrado es 49, uno a cada lado del cero.
  const gemelos = (v, K) => {
    const X = t => 170 + t * 18.5, y = 134, x2 = mez(7, -7, v.y);
    let h = K.l(14, y, 326, y, 'lm');
    for (let t = -8; t <= 8; t++) h += K.l(X(t), y - (t ? 4 : 8), X(t), y + (t ? 4 : 8), t ? 'lm' : '') + K.t(X(t), y + 24, M(t), t ? 's tm' : 's');
    h += K.f(v.q, K.r(138, 14, 64, 64, 'fg', 6) + K.t(170, 55, '49', 'B tg') + K.t(170, 96, '? · ?', 'b') + K.t(128, 52, '?', 'b tm') + K.t(212, 52, '?', 'b tm'));
    h += K.f(v.x, VV.punto(X(7 * clip(v.x)), y) + K.t(330, 112, '7 · 7 = 49', 's ta', 'end'));
    h += K.f(v.y, VV.punto(X(x2), y, 'fF') + K.t(10, 112, '(−7)(−7) = 49', 's tf', 'start'));
    h += K.f(v.d, K.cota(X(-7), 174, X(0) - 2, 174, '7 pasos', 'tf') + K.cota(X(0) + 2, 174, X(7), 174, '7 pasos', 'ta'));
    return h + K.f(v.r, `<circle class="xl lo gr xv-late" cx="${X(7)}" cy="${y}" r="15"/>` + K.t(170, 218, '√49 = 7: la positiva', 'b to'));
  };
  // Un uno al que le salen tantos ceros como dice el exponente.
  const ceros = (v, K) => {
    const e = v.e, n = Math.round(e), x0 = 170 - (40 * (1 + e) - 4) / 2;
    const nombre = ['uno', 'diez', 'cien', 'mil', 'diez mil', 'cien mil', 'un millón'][n] || '';
    let h = VV.num(170, 34, `10${SUP(n)}`);
    for (let i = 0; i < 6; i++) h += K.f(clip(i ? e - i : 2 * e - 1), VV.chip(170 + (i - (e - 1) / 2) * 46, 70, '10', 'fa'));
    h += K.f(1 - 2 * e, K.t(170, 75, 'ningún factor', 'tm'));
    h += K.r(x0, 102, 36, 50, 'fa', 7) + K.t(x0 + 18, 137, '1', 'B ta');
    for (let i = 1; i <= 6; i++) h += K.f(clip(e - i + 1), K.r(x0 + 40 * i, 102, 36, 50, 'fg', 7) + K.t(x0 + 40 * i + 18, 137, '0', 'B tg'));
    return h + K.t(170, 182, nombre, 'b') + K.t(170, 204, `ceros: ${n}`, 's tm');
  };
  // Dos trenes de factores 10 que se enganchan; con m, los números de adelante se multiplican aparte.
  const vagones = (v, K) => {
    const a = v.a, b = v.b, sitio = Math.ceil(a - 0.001), hueco = mez(44, 4, v.j), extra = 80 * clip(v.m), total = extra + 38 * (sitio + b) - 8 + hueco;
    const x0 = 170 - total / 2, xa = x0 + extra, xb = xa + 38 * sitio - 4 + hueco, na = Math.round(a), nb = Math.round(b);
    let h = '';
    for (let i = 0; i < 5; i++) h += K.f(clip(a - i), K.r(xa + 38 * i, 42, 34, 40, 'fa', 6) + K.t(xa + 38 * i + 17, 68, '10', 'b ta'));
    for (let i = 0; i < 3; i++) h += K.f(clip(b - i), K.r(xb + 38 * i, 42, 34, 40, 'fg', 6) + K.t(xb + 38 * i + 17, 68, '10', 'b tg'));
    h += K.f(2 * v.m - 1, K.r(x0, 42, 70, 40, 'ff', 6) + K.t(x0 + 35, 68, '3 · 2', 'b tf'));
    h += K.f(1 - 2 * v.j, K.t(xa + (38 * a - 4) / 2, 106, `10${SUP(na)}`, 'b ta') + K.t(xb + (38 * b - 4) / 2, 106, `10${SUP(nb)}`, 'b tg'));
    h += K.f(2 * v.j - 1, K.cota(xa, 96, xb + 38 * b - 4, 96, '') + K.t(xa + (38 * (a + b) - 8 + hueco) / 2, 130, `10${SUP(na + nb)}`, 'B to'));
    h += K.f(v.n, K.t(170, 164, v.m > 0.5 ? '3 000 · 20 = 60 000' : '100 · 1 000 = 100 000', 'b'));
    return K.f(v.g, h) + K.f(v.est, VV.chip(170, 192, '2 800 · 19 ≈ 3 000 · 20', 'fc', 'tg'));
  };

  // ------------------------------------------------------------- figuras de «Así lo pregunta el examen» (escena hoja)
  // Un terreno cuadrado con su área y la cerca punteada alrededor. n = 0 solo los datos; 1 el lado; 2 un solo lado; 3 los cuatro.
  const lote = (area, lado, u) => (K, n) => {
    const x0 = 120, y0 = 28, L = 100, x1 = x0 + L, y1 = y0 + L, f = 8;
    let h = K.r(x0, y0, L, L, 'fg', 4) + K.t(x0 + L / 2, y0 + L / 2 + 6, area, 'b tg');
    h += K.l(x0 - f, y0 - f, x1 + f, y0 - f, 'lm d') + K.l(x1 + f, y0 - f, x1 + f, y1 + f, 'lm d') + K.l(x1 + f, y1 + f, x0 - f, y1 + f, 'lm d') + K.l(x0 - f, y1 + f, x0 - f, y0 - f, 'lm d');
    const s = `${lado} ${u}`;
    if (!n) return h + K.t(170, 162, 'lado: ?', 's tm');
    if (n === 2) return h + K.l(x0, y1, x1, y1, 'la gr') + K.t(170, 154, s, 'b ta') + K.t(170, 178, 'un solo lado', 's tf');
    if (n === 1) return h + K.t(170, 154, s, 'b ta') + K.t(x0 - 14, y0 + L / 2 + 5, s, 'b ta', 'end');
    h += K.l(x0, y0, x1, y0, 'lg gr') + K.l(x1, y0, x1, y1, 'lg gr') + K.l(x1, y1, x0, y1, 'lg gr') + K.l(x0, y1, x0, y0, 'lg gr');
    return h + K.t(x0 - 14, y0 + L / 2 + 5, lado, 'b tg', 'end') + K.t(x1 + 14, y0 + L / 2 + 5, lado, 'b tg', 'start') + K.t(170, y0 - 12, lado, 's tg') + K.t(170, 154, lado, 's tg') + K.t(170, 178, `4 · ${lado} = ${4 * lado} ${u}`, 'b to');
  };
  // Las cifras de un número en casillas, con el punto donde está escrito (pt = cifras antes del punto).
  const casillasNum = (K, dig, pt, y, W = 28) => {
    const x0 = 170 - dig.length * W / 2;
    let h = '';
    [...dig].forEach((c, i) => { h += K.r(x0 + i * W + 2, y, W - 4, 30, c === '0' ? 'fc' : 'fa', 5) + K.t(x0 + i * W + W / 2, y + 21, c, 'b'); });
    return { h: h + K.c(x0 + pt * W, y + 34, 4.5, 'fA'), x0 };
  };
  // La Tierra y Marte con la distancia, y sus cifras. n = 1 el punto corre 7 lugares (3, con el resultado); n = 2 solo seis ceros.
  const marte = (K, n) => {
    let h = K.c(34, 36, 16, 'fa') + K.t(34, 70, 'Tierra', 's tm') + K.c(306, 36, 11, 'ff') + K.t(306, 70, 'Marte', 's tm');
    h += K.l(58, 36, 290, 36, 'lm d') + K.t(174, 26, '55 000 000 km', 's ta');
    const W = 28, { h: c, x0 } = casillasNum(K, '55000000', n % 2 ? 1 : 8, 86, W);
    h += c;
    if (n % 2) { for (let j = 0; j < 7; j++) h += K.arc(x0 + (7.5 - j) * W, 120, 12, 180, 360, 'lg'); h += K.t(170, 154, n === 3 ? '7 lugares: 5.5 · 10⁷' : '7 lugares', 'b tg'); }
    if (n === 2) h += `<rect class="xl lf gr" x="${x0 + 2 * W}" y="82" width="${6 * W}" height="38" rx="6"/>` + K.t(170, 154, 'seis ceros, pero el punto corre 7', 's tf');
    return h;
  };
  // Una franja del plano, de x = −7 a 3, con dos puntos a la misma altura.
  const franja = (K, A, B) => {
    const X = x => 30 + (x + 7) * 28, Y = y => 96 - y * 28;
    let h = '';
    for (let x = -7; x <= 3; x++) h += K.l(X(x), Y(-0.2), X(x), Y(2.5), x ? 'lr' : 'lm');
    for (let y = 0; y <= 2; y++) h += K.l(X(-7) - 6, Y(y), X(3) + 6, Y(y), y ? 'lr' : 'lm');
    for (const x of [-6, -4, -2, 2]) h += K.t(X(x), Y(0) + 17, M(x), 's tm');
    h += K.t(X(0) - 5, Y(1) + 4, '1', 's tm', 'end') + K.t(X(0) - 5, Y(2) + 4, '2', 's tm', 'end');
    h += K.t(X(3) + 10, Y(0) + 4, 'x', 's tm', 'start') + K.t(X(0) + 8, Y(2.5) + 4, 'y', 's tm', 'start');
    for (const [x, y] of [A, B]) h += K.c(X(x), Y(y), 5, 'fa') + K.t(X(x), Y(y) - 10, `(${M(x)}, ${M(y)})`, 's ta');
    return h;
  };

  // ------------------------------------------------------------------------------------- 1 · cuadrado y raíz cuadrada
  xpLec('icf-ma-potencias-1', [
    ['La raíz es el lado',
      xpMira('dibujo', 'La **raíz cuadrada** hace lo contrario del cuadrado: da el área y pregunta por el lado.', { dib: tapete, v: { q: 0, s: 0, r: 0, d: 0 }, alto: 204 }, [
        ['Un tapete cuadrado tiene 49 cuadritos. ¿Cuánto mide su lado?', { q: 1 }],
        ['Probemos lados: con 5 hay 25 cuadritos, muy pocos.', { s: 5 }, '$5^2 = 25$'],
        ['Con 7 hay justo 49: el lado es 7.', { s: 7 }, '$7^2 = 49$'],
        ['Eso se escribe con el signo de raíz: la raíz de 49 es 7.', { r: 1 }, '$\\sqrt{49} = 7$'],
        ['La raíz deshace el cuadrado: elevar 7 da 49 y sacar raíz vuelve a 7.', { d: 1 }, '$\\sqrt{7^2} = 7$'],
      ], 'La raíz cuadrada es el lado del cuadrado que tiene esa área: $\\sqrt{49} = 7$ porque $7 \\cdot 7 = 49$.'),
      xpHaz('potencia', 'Un tapete cuadrado tiene **81** cuadritos. Arrastra el lado hasta que el cuadrado tenga 81.', { modo: 'lado', meta: 9, max: 12 }, '$\\sqrt{81} = 9$, porque $9 \\cdot 9 = 81$.')],
    ['El signo y la potencia',
      xpMira('dibujo', 'Con números negativos hay que mirar **qué toma el cuadrado**: el número con su signo o solo el número.', { dib: signo, v: { a: 0, b: 0 }, alto: 130 }, [
        ['A la izquierda, el menos está dentro del paréntesis: se multiplica dos veces.', {}],
        ['Menos por menos da más: el resultado es 16.', { a: 1 }, '$(-4)^2 = 16$'],
        ['A la derecha no hay paréntesis: el cuadrado solo toma el 4.', { a: 1 }],
        ['Primero 4 por 4, que es 16, y después el menos: queda −16.', { a: 1, b: 1 }, '$-4^2 = -16$'],
        ['Primero la potencia y después el signo de afuera.', { a: 1, b: 1 }],
      ], 'Con paréntesis, el cuadrado toma el signo: $(-4)^2 = 16$. Sin paréntesis, solo el número: $-4^2 = -16$.'),
      xpHaz('fichas', 'Pon el valor de cada potencia.', { slots: fila('(−7)²', '−7²'), fichas: ['49', '−49', '14', '−14'], meta: ['49', '−49'], alto: 96, pista: 'Mira si el menos está dentro del paréntesis.' }, '$(-7)^2 = 49$ y $-7^2 = -49$.')],
    ['Raíces que no son exactas',
      xpMira('dibujo', 'Casi ninguna raíz es exacta. Para estimarla se **encierra** entre dos cuadrados conocidos.', { dib: encierra, v: { x: 2, lo: 2, hi: 7 }, alto: 150 }, [
        ['¿Cuánto es la raíz de 20? Ningún entero por sí mismo da 20.', { x: 2 }],
        ['4 por 4 son 16, que se queda corto.', { x: 4 }, '$4^2 = 16$'],
        ['5 por 5 son 25, que se pasa.', { x: 5 }, '$5^2 = 25$'],
        ['Como 20 está entre 16 y 25, su raíz está entre 4 y 5.', { x: 4.5 }, '$4 < \\sqrt{20} < 5$'],
        ['Y está más cerca de 4.5: 4.5 por 4.5 da 20.25.', { x: 4.5 }, '$4.5^2 = 20.25$'],
      ], 'Una raíz no exacta se encierra entre los dos cuadrados conocidos más cercanos.'),
      xpHaz('dibujo', 'Arrastra la bandera hasta $\\sqrt{12}$, en décimas: el cuadrado de tu número debe quedar lo más cerca posible de 12.', { dib: encierra, v: { x: 2, lo: 2, hi: 7 }, metas: { x: 3.5 }, alto: 196,
        manijas: [{ k: 'x', min: 2, max: 7, paso: 0.1, et: 'tu número' }], lee: v => `$${v.x}^2 = ${Math.round(v.x * v.x * 100) / 100}$`, dice: v => (v.x * v.x > 12.25 ? 'Su cuadrado se pasa de 12.' : v.x * v.x < 12.25 ? 'Su cuadrado se queda corto.' : 'Muy cerca de 12.') }, '$9 < 12 < 16$: está entre 3 y 4. Y $3.5^2 = 12.25$ es lo más cerca de 12.')],
    ['Si el lado crece',
      xpMira('dibujo', 'Cuando el lado de un cuadrado se multiplica, el área crece **mucho más**: por el número al cuadrado.', { dib: crece, v: { s: 0, c: 0 }, alto: 190 }, [
        ['Un cuadrado de lado 3 tiene 9 cuadritos.', { s: 3 }, '$3^2 = 9$'],
        ['Si el lado se duplica, a 6, el área no se duplica: son 36 cuadritos.', { s: 6 }, '$6^2 = 36$'],
        ['36 son 4 veces 9: lado por 2, área por 4.', { c: 1 }, '$2^2 = 4$'],
        ['Si el lado se triplica, a 9, hay 81 cuadritos: 9 veces los de antes.', { s: 9 }, '$3^2 = 9$'],
      ], 'Si el lado se multiplica por un número, el área se multiplica por ese número al cuadrado.'),
      xpHaz('potencia', 'Un cuadrado de lado 2 tiene 4 cuadritos. Arrastra el lado hasta uno con **16 veces** esos cuadritos.', { modo: 'lado', meta: 8, max: 10 }, '16 veces 4 son 64: lado 8. El lado creció 4 veces, porque $4^2 = 16$.')],
    ['Ahora sí, un problema',
      xpHaz('potencia', 'Una huerta cuadrada tiene **169** matas, una en cada cuadrito. Arrastra el lado hasta que la huerta tenga 169.', { modo: 'lado', meta: 13, max: 15 }, '$\\sqrt{169} = 13$: 13 matas por lado.')],
  ], 'El cuadrado es un área y la raíz es su lado; el signo depende del paréntesis y las raíces no exactas se encierran.');

  xpAmplia('icf-ma-potencias-1', {
    conecta: 'icf-ma-base-1',
    desde: [
      ['Desde cero: el cuadrado es un área',
        xpMira('dibujo', '**Elevar al cuadrado** es multiplicar un número por sí mismo. Se ve como los cuadritos de un cuadrado.', { dib: cuadritos, v: { s: 0, e: 0, no: 0 }, alto: 204 }, [
          ['En la lección de enteros multiplicar era repetir. Aquí repetimos el mismo número.', { s: 1 }],
          ['Un cuadrado de lado 3: 3 filas de 3 cuadritos.', { s: 3 }, '$3 \\cdot 3 = 9$'],
          ['Eso se escribe con un 2 pequeño arriba: 3 al cuadrado.', { e: 1 }, '$3^2 = 9$'],
          ['Con lado 5 son 5 filas de 5: 25 cuadritos.', { s: 5 }, '$5^2 = 25$'],
          ['Ojo: 5 al cuadrado no es 5 por 2. Es 5 por 5.', { no: 1 }, '$5^2 \\neq 10$'],
        ], 'Elevar al cuadrado es multiplicar un número por sí mismo: $5^2 = 5 \\cdot 5 = 25$, los cuadritos de un cuadrado de lado 5.'),
        xpHaz('potencia', 'Arrastra el lado hasta un cuadrado de **36** cuadritos.', { modo: 'lado', meta: 6, max: 10 }, '$6^2 = 36$: lado 6.'),
        xpHaz('fichas', 'Pon el valor de cada cuadrado.', { slots: fila('8²', '10²', '1²'), fichas: ['64', '100', '1', '16', '20', '2'], meta: ['64', '100', '1'], alto: 96, pista: 'Multiplica cada número por sí mismo, no por 2.' }, '$8^2 = 64$, $10^2 = 100$ y $1^2 = 1$.')],
    ],
    despues: [
      ['Más difícil: dos números con el mismo cuadrado',
        xpMira('dibujo', 'Si un número al cuadrado da 49, **hay dos respuestas**: una positiva y una negativa.', { dib: gemelos, v: { q: 0, x: 0, y: 0, d: 0, r: 0 }, alto: 226 }, [
          ['¿Qué número multiplicado por sí mismo da 49?', { q: 1 }],
          ['El 7, porque 7 por 7 es 49.', { x: 1 }, '$7 \\cdot 7 = 49$'],
          ['Pero también el −7: menos por menos da más.', { y: 1 }, '$(-7)(-7) = 49$'],
          ['Los dos están a 7 pasos del cero, uno a cada lado.', { d: 1 }, '$x^2 = 49 \\Rightarrow x = 7 \\text{ o } x = -7$'],
          ['El signo de raíz da solo el positivo: la raíz de 49 es 7.', { r: 1 }, '$\\sqrt{49} = 7$'],
        ], 'Si $x^2 = 49$, x puede ser 7 o −7. El signo de raíz, $\\sqrt{49}$, da solo el 7.'),
        xpHaz('fichas', 'Pon los **dos** números que al cuadrado dan **100**.', { slots: fila('el positivo', 'el negativo'), fichas: ['10', '−10', '50', '−50'], meta: ['10', '−10'], alto: 96, pista: 'Piensa qué número por sí mismo da 100 y no olvides el negativo.' }, '$10^2 = 100$ y $(-10)^2 = 100$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un jardín cuadrado tiene un área de 144 m². Para ponerle una cerca alrededor se necesitan:', { letras: ABCD, paras: [['12 m'], ['36 m'], ['48 m'], ['72 m']],
        figura: { alto: 188, alt: 'Un jardín cuadrado de 144 m² con una cerca punteada alrededor; el lado no se conoce.', dib: lote('144 m²', 12, 'm') } }, [
        ['Primero el lado: qué número por sí mismo da 144.', { fig: 1 }, '$\\sqrt{144} = 12$'],
        ['La A se queda con un solo lado: la cerca rodea los cuatro.', { luz: [0], nota: { 0: 'un solo lado' }, fig: 2 }],
        ['La B parte el área entre 4: eso no da ningún lado.', { luz: [1], nota: { 1: '144 ÷ 4' }, fig: 1 }],
        ['La D parte el área entre 2: tampoco.', { luz: [3], nota: { 3: '144 ÷ 2' } }],
        ['Cuatro lados de 12 son 48 m. La C es la correcta.', { luz: [2], nota: { 2: 'correcta' }, fig: 3 }, '$4 \\cdot 12 = 48$'],
      ], 'El área da el lado con la raíz; la cerca suma los cuatro lados.'),
      xpHaz('hoja', 'Una baldosa cuadrada tiene 81 cm² de área. Toca su perímetro.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['9 cm'], ['36 cm'], ['20.25 cm'], ['18 cm']],
        figura: { alto: 188, alt: 'Una baldosa cuadrada de 81 cm² con su borde punteado; el lado no se conoce.', dib: lote('81 cm²', 9, 'cm') }, pista: 'Saca primero el lado con la raíz y luego suma los cuatro lados.' }, '$\\sqrt{81} = 9$ y $4 \\cdot 9 = 36$ cm.')],
    cierre: 'El cuadrado es un área y la raíz, su lado; el signo depende del paréntesis; si el lado se multiplica, el área crece al cuadrado.',
  });

  // ----------------------------------------------------------------------------------------- 2 · potencias de diez
  xpLec('icf-ma-potencias-2', [
    ['Multiplicar potencias de diez',
      xpMira('dibujo', 'Multiplicar potencias de diez es **juntar los ceros**: los exponentes se suman.', { dib: vagones, v: { a: 2, b: 3, g: 0, j: 0, n: 0, m: 0, est: 0 }, alto: 208 }, [
        ['100 por 1 000: el primero tiene dos dieces y el segundo, tres.', { g: 1 }],
        ['Juntos son cinco dieces multiplicados: cinco ceros.', { j: 1 }, '$10^2 \\cdot 10^3 = 10^5$'],
        ['Por eso 100 por 1 000 da 100 000: los ceros se juntan.', { n: 1 }, '$100 \\cdot 1\\,000 = 100\\,000$'],
        ['Con números distintos de 10 se multiplican aparte: 3 000 por 20 son 6 con cuatro ceros.', { a: 3, b: 1, m: 1 }, '$3 \\cdot 2 \\cdot 10^{3+1} = 60\\,000$'],
        ['Para estimar, cada número se redondea a una cifra con ceros: 2 800 es casi 3 000.', { est: 1 }, '$2\\,800 \\cdot 19 \\approx 3\\,000 \\cdot 20$'],
      ], 'Al multiplicar potencias de diez se suman los exponentes: $10^2 \\cdot 10^3 = 10^5$.'),
      xpHaz('fichas', 'Junta los ceros: pon el resultado de cada producto.', { slots: fila('10² · 10⁴', '10⁵ · 10³'), fichas: ['10⁶', '10⁸', '10¹⁵', '10⁹'], meta: ['10⁶', '10⁸'], alto: 96, pista: 'Los exponentes se suman: 2 + 4 y 5 + 3.' }, '$10^{2+4} = 10^6$ y $10^{5+3} = 10^8$.')],
    ['Hacia lo pequeño',
      xpMira('dibujo', 'Con **exponente negativo** el número es menor que 1: el punto corre a la izquierda.', { dib: coma, v: { k: 0, n: '1', t: '1' }, alto: 130 }, [
        ['Empecemos en 1. Dividir entre 10 corre el punto un lugar a la izquierda.', { k: -1, t: '10⁻¹' }, '$10^{-1} = 0.1$'],
        ['Otra vez: una centésima.', { k: -2, t: '10⁻²' }, '$10^{-2} = 0.01$'],
        ['Y otra: una milésima. El exponente dice cuántos lugares.', { k: -3, t: '10⁻³' }, '$10^{-3} = 0.001$'],
        ['Por eso un milímetro es una milésima de metro.', { k: -3, t: '1 mm' }, '$1 \\text{ mm} = 10^{-3} \\text{ m}$'],
      ], 'Un exponente negativo achica: $10^{-3} = 0.001$, el punto corre tres lugares a la izquierda.'),
      xpHaz('dibujo', 'Corre el punto para multiplicar **45** por $10^{-2}$.', { dib: coma, v: { k: 0, n: '45', t: '45 × 10⁻²' }, metas: { k: -2 }, alto: 196,
        manijas: [{ k: 'k', min: -4, max: 3, paso: 1, et: '← corre el punto →' }], lee: v => `$${corre('45', v.k)}$`, dice: v => (v.k > 0 ? 'El número creció.' : v.k < 0 ? 'El número se achicó.' : 'El punto está donde empezó.') }, '$45 \\times 10^{-2} = 0.45$: dos lugares a la izquierda.')],
    ['Notación científica',
      xpMira('dibujo', 'La **notación científica** escribe un número muy grande o muy pequeño como un número entre 1 y 10 por una potencia de diez.', { dib: coma, v: { k: 0, n: '52000', t: '52 000' }, alto: 130 }, [
        ['52 000 tiene muchos ceros. Corramos el punto hasta dejar un solo número antes.', { k: 0 }],
        ['Cuatro lugares a la izquierda: queda 5.2.', { k: -4, t: '5.2' }, '$5.2$'],
        ['Para no cambiar el número, se multiplica por diez a la cuatro.', { k: -4, t: '5.2 · 10⁴' }, '$52\\,000 = 5.2 \\cdot 10^4$'],
        ['Con un número pequeño, como 0.0009, el exponente sale negativo.', { n: '9', k: -4, t: '9 · 10⁻⁴' }, '$0.0009 = 9 \\cdot 10^{-4}$'],
      ], 'Notación científica: un número entre 1 y 10 por una potencia de diez. Si el número es menor que 1, el exponente es negativo.'),
      xpHaz('dibujo', 'Escribe **6 300 000** en notación científica: mueve el exponente.', { dib: cient, v: { n: '6300000', m: '6.3', k: 0 }, metas: { k: 6 }, alto: 190,
        manijas: [{ k: 'k', min: -4, max: 8, paso: 1, et: 'exponente' }], dice: v => (v.k === 6 ? 'Es el mismo número.' : 'No es el mismo número.') }, '$6\\,300\\,000 = 6.3 \\cdot 10^6$.')],
    ['Cuántas veces más',
      xpMira('dibujo', 'Para saber **cuántas veces más grande** es algo, se cuentan los saltos de × 10 entre los dos.', { dib: escalera, v: { k: 0, b: 0, lo: -2, hi: 4, tb: 'persona', t: 'una persona: 10⁰ = 1 m' }, alto: 150 }, [
        ['Una persona mide más o menos 1 m: diez a la cero.', {}],
        ['Un edificio mide 100 m. Saltemos de 10 en 10.', { k: 2, t: 'un edificio: 10² = 100 m' }, '$10^0 \\cdot 10^2 = 10^2$'],
        ['Dos saltos de × 10: el edificio es 100 veces más alto.', { k: 2, t: 'dos saltos: 100 veces' }, '$10^2 \\div 10^0 = 10^2 = 100$'],
        ['La cuenta es restar los exponentes: 2 menos 0.', { k: 2, t: 'exponentes: 2 − 0 = 2' }, '$2 - 0 = 2$'],
      ], 'Para comparar potencias de diez se restan los exponentes: cada salto de × 10 es diez veces más.'),
      xpHaz('dibujo', 'Una pulga mide $10^{-3}$ m y un perro, 1 m. Salta desde la pulga hasta el perro.', { dib: escalera, v: { k: 0, b: -3, lo: -4, hi: 2, tb: 'pulga', t: 'un perro: 1 m' }, metas: { k: 3 }, alto: 200,
        manijas: [{ k: 'k', min: 0, max: 5, paso: 1, et: 'saltos de × 10' }], lee: v => `$10^{-3} \\cdot 10^{${v.k}} = 10^{${v.k - 3}}$` }, 'Tres saltos: el perro es $10^3 = 1\\,000$ veces más largo.')],
    ['Ahora sí, un problema',
      xpHaz('potencia', 'Un gigabyte son **mil millones** de bytes. Arrastra el exponente de 10 hasta mil millones.', { base: 10, meta: 9, max: 10 }, '$10^9 = 1\\,000\\,000\\,000$: un uno con nueve ceros.')],
  ], 'El exponente cuenta los ceros; al multiplicar se suman, al dividir se restan, y un exponente negativo achica.');

  xpAmplia('icf-ma-potencias-2', {
    conecta: 'icf-ma-potencias-1',
    desde: [
      ['Desde cero: un uno con ceros',
        xpMira('dibujo', 'Una **potencia** repite un factor. Con el 10, el exponente cuenta los ceros.', { dib: ceros, v: { e: 0 }, alto: 212 }, [
          ['Antes elevamos al cuadrado: dos factores iguales. Puede haber más.', { e: 1 }, '$10^1 = 10$'],
          ['Dos factores de 10: un uno con dos ceros.', { e: 2 }, '$10^2 = 100$'],
          ['Tres factores: un uno con tres ceros, mil.', { e: 3 }, '$10^3 = 1\\,000$'],
          ['Seis factores: un millón. No hace falta contar, basta mirar el exponente.', { e: 6 }, '$10^6 = 1\\,000\\,000$'],
          ['Y sin ningún factor, diez a la cero vale 1.', { e: 0 }, '$10^0 = 1$'],
        ], 'En una potencia de diez el exponente cuenta los ceros: $10^4 = 10\\,000$, y $10^0 = 1$.'),
        xpHaz('potencia', 'Arrastra el exponente hasta **diez millones**.', { base: 10, meta: 7, max: 8 }, '$10^7 = 10\\,000\\,000$: siete ceros.')],
    ],
    despues: [
      ['Más difícil: operar en notación científica',
        xpMira('dibujo', 'Para multiplicar en notación científica, se multiplican **aparte** los números y las potencias.', { dib: pasos, v: { n: 0, l: ['(4 · 10³) · (3 · 10⁵)', '4 · 3 = 12', '10³ · 10⁵ = 10⁸', '12 · 10⁸ = 1.2 · 10⁹'] }, alto: 150 }, [
          ['Queremos multiplicar 4 por diez a la 3, por 3 por diez a la 5.', { n: 1 }],
          ['Primero los números: 4 por 3 son 12.', { n: 2 }, '$4 \\cdot 3 = 12$'],
          ['Después las potencias: los exponentes se suman, 3 más 5.', { n: 3 }, '$10^3 \\cdot 10^5 = 10^8$'],
          ['12 no está entre 1 y 10: se corre el punto y sube un exponente.', { n: 4 }, '$12 \\cdot 10^8 = 1.2 \\cdot 10^9$'],
        ], 'Números con números y potencias con potencias; al final se deja un número entre 1 y 10.'),
        xpHaz('fichas', 'Multiplica $(2 \\cdot 10^4) \\cdot (4 \\cdot 10^6)$: pon cada parte.', { slots: fila('números', 'potencias', 'resultado'), fichas: ['8', '10¹⁰', '8 · 10¹⁰', '6', '10²⁴', '8 · 10²⁴'], meta: ['8', '10¹⁰', '8 · 10¹⁰'], alto: 96, pista: 'Multiplica 2 por 4 y suma los exponentes 4 y 6.' }, '$2 \\cdot 4 = 8$ y $10^{4+6} = 10^{10}$: $8 \\cdot 10^{10}$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'La distancia de la Tierra a Marte, en su punto más cercano, es de unos 55 000 000 km. En notación científica es:', { letras: ABCD, paras: [['55 · 10⁶ km'], ['5.5 · 10⁷ km'], ['5.5 · 10⁶ km'], ['5.5 · 10⁻⁷ km']],
        figura: { alto: 166, alt: 'La Tierra y Marte separados por 55 000 000 km, y las cifras de ese número en casillas.', dib: marte } }, [
        ['Corremos el punto hasta dejar un solo número antes: 5.5.', { fig: 1 }, '$5.5$'],
        ['La A vale lo mismo, pero 55 no está entre 1 y 10.', { luz: [0], nota: { 0: 'no es científica' } }],
        ['La C contó solo los seis ceros: el punto corrió siete lugares.', { luz: [2], nota: { 2: 'un lugar menos' }, fig: 2 }],
        ['La D tiene el exponente negativo: sería un número pequeñísimo.', { luz: [3], nota: { 3: 'signo' } }],
        ['Siete lugares: 5.5 por diez a la 7. La B es la correcta.', { luz: [1], nota: { 1: 'correcta' }, fig: 3 }, '$55\\,000\\,000 = 5.5 \\cdot 10^7$'],
      ], 'Corre el punto hasta dejar un solo número antes y cuenta los lugares; si el número es pequeño, el exponente es negativo.'),
      xpHaz('hoja', 'Toca cómo se escribe $0.00008$ en notación científica.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['8 · 10⁵'], ['8 · 10⁻⁴'], ['8 · 10⁻⁵'], ['0.8 · 10⁻⁴']],
        figura: { alto: 110, alt: 'Las cifras de 0.00008 en casillas, con el punto después del primer cero.', dib: K => K.t(170, 30, '0.00008', 'b ta') + casillasNum(K, '000008', 1, 54).h }, pista: 'Cuenta los lugares que corre el punto hasta quedar después del 8.' }, 'El punto corre 5 lugares: $8 \\cdot 10^{-5}$.')],
    cierre: 'El exponente cuenta los ceros o los lugares del punto; para comparar, se restan los exponentes.',
  });

  // ------------------------------------------------------------------------------------------ 3 · el plano cartesiano
  xpLec('icf-ma-potencias-3', [
    ['Moverse en el plano',
      xpMira('dibujo', 'Moverse de lado **cambia la x**; moverse de alto **cambia la y**.', { dib: plano, v: pv({ x: -2, y: 4, et: '(−2, 4)' }), alto: 196 }, [
        ['Una ficha está en (−2, 4).', {}],
        ['Va 5 a la derecha: a la x se le suman 5.', { x: 3, cam: [-2, 4], et: '(3, 4)' }, '$-2 + 5 = 3$'],
        ['Luego baja 3: a la y se le restan 3.', { y: 1, cam: [-2, 4], et: '(3, 1)' }, '$4 - 3 = 1$'],
        ['Llegó a (3, 1). Derecha y arriba suman; izquierda y abajo restan.', { cam: [-2, 4] }, '$(-2 + 5, 4 - 3) = (3, 1)$'],
      ], 'A la derecha se suma a la x y a la izquierda se resta; arriba se suma a la y y abajo se resta.'),
      xpHaz('dibujo', 'Sales de $(1, -2)$. Muévete **3 a la izquierda** y **4 hacia arriba**: arrastra el punto.', { dib: plano, v: pv({ x: 1, y: -2, oculto: 1, pts: [[1, -2, 'salida']] }), metas: { x: -2, y: 2 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '$(1 - 3, -2 + 4) = (-2, 2)$.')],
    ['Signos y reflejos',
      xpMira('dibujo', 'Los ejes parten el plano en **cuatro** partes. Los signos dicen en cuál está un punto.', { dib: plano, v: pv({ x: 3, y: 2, et: '(3, 2)' }), alto: 196 }, [
        ['(3, 2): los dos positivos, arriba a la derecha.', {}],
        ['Si la x es negativa, el punto pasa a la izquierda: (−3, 2).', { x: -3, et: '(−3, 2)', ref: 'y' }, '$(3, 2) \\to (-3, 2)$'],
        ['Es su reflejo en el eje y, como en un espejo: igual de lejos, del otro lado.', { ref: 'y' }],
        ['En el eje x el reflejo cambia la y: (3, 2) pasa a (3, −2).', { x: 3, y: -2, et: '(3, −2)', ref: 'x' }, '$(3, 2) \\to (3, -2)$'],
      ], 'x negativa, a la izquierda; y negativa, abajo. Reflejar en el eje y cambia el signo de x; en el eje x, el de y.'),
      xpHaz('dibujo', 'Arrastra el punto al reflejo de $(2, 4)$ en el **eje y**, la línea resaltada.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, ref: 'y', pts: [[2, 4, '(2, 4)']] }), metas: { x: -2, y: 4 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, 'En el eje y solo cambia el signo de x: $(-2, 4)$.')],
    ['Las esquinas de un rectángulo',
      xpMira('dibujo', 'En un **rectángulo**, los lados opuestos se caminan igual. Así se halla una esquina que falta.', { dib: plano, v: pv({ x: 2, y: -2, oculto: 1, pts: [[-3, 1, 'A'], [-3, -2, 'B'], [2, -2, 'C']] }), alto: 196 }, [
        ['A, B y C son tres esquinas seguidas. Falta la cuarta, D.', {}],
        ['De B a A se suben 3: la x no cambia.', {}, '$(-3, -2) \\to (-3, 1)$'],
        ['De C a D también se suben 3: D tiene la x de C.', { x: 2, y: 1, oculto: 0, et: 'D', cam: [2, -2] }, '$(2, -2 + 3)$'],
        ['D queda en (2, 1): la x de C y la y de A.', { x: 2, y: 1, oculto: 0, et: 'D (2, 1)' }, '$D = (2, 1)$'],
      ], 'En un rectángulo, la esquina que falta toma la x de una vecina y la y de la otra.'),
      xpHaz('dibujo', 'A, B y C son tres esquinas seguidas de un rectángulo. Arrastra el punto a la cuarta esquina.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, pts: [[1, 4, 'A'], [1, -1, 'B'], [-3, -1, 'C']] }), metas: { x: -3, y: 4 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, 'La x de C y la y de A: $(-3, 4)$.')],
    ['Distancia en una misma línea',
      xpMira('dibujo', 'Si dos puntos están **a la misma altura**, la distancia es la resta de sus x.', { dib: plano, v: pv({ x: -3, y: -1, oculto: 1, cinta: [-3, -1], d: 0, pts: [[-3, -1, '(−3, −1)'], [4, -1, '(4, −1)']] }), alto: 196 }, [
        ['Dos puntos con la misma y: −1. ¿Qué tan lejos están?', {}],
        ['De −3 al cero hay 3 pasos.', { d: 3 }, '$3$'],
        ['Y del cero al 4, 4 más: 7 en total.', { d: 7 }, '$3 + 4 = 7$'],
        ['La cuenta es la x mayor menos la menor: 4 − (−3) = 7.', { d: 7 }, '$4 - (-3) = 7$'],
        ['Quien hace 4 − 3 = 1 olvida el tramo del otro lado del cero.', { d: 7 }, '$4 - 3 = 1 \\text{ no}$'],
      ], 'Con la misma y, la distancia es la x mayor menos la menor; si cruza el cero, se suman los dos tramos.'),
      xpHaz('dibujo', 'Mide la distancia de $(-5, 3)$ a $(2, 3)$: arrastra la cinta desde el primero.', { dib: plano, v: pv({ oculto: 1, cinta: [-5, 3], d: 0, pts: [[-5, 3, '(−5, 3)'], [2, 3, '(2, 3)']] }), metas: { d: 7 }, alto: 236,
        manijas: [{ k: 'd', min: 0, max: 10, paso: 1, et: 'largo de la cinta' }] }, '$2 - (-5) = 7$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'La casa de Ana está en $(-3, -2)$. La de Beto queda **5 a la derecha** y **6 arriba** de la de Ana. Arrastra el punto a la casa de Beto.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, pts: [[-3, -2, 'Ana']] }), metas: { x: 2, y: 4 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '$(-3 + 5, -2 + 6) = (2, 4)$.')],
  ], 'Primero x, de lado, y después y, de alto; moverse suma o resta, reflejar cambia un signo y las distancias rectas restan.');

  xpAmplia('icf-ma-potencias-3', {
    conecta: 'icf-ma-potencias-2',
    desde: [
      ['Desde cero: dos números para un lugar',
        xpMira('dibujo', 'El **plano cartesiano** ubica un lugar con dos números: cuánto ir de lado y cuánto de alto.', { dib: plano, v: pv({ x: 0, y: 0, et: '(0, 0)' }), alto: 196 }, [
          ['Antes la recta tenía un solo número. Ahora hay dos rectas que se cruzan.', {}],
          ['El eje x va de lado y el eje y, de alto. Se cruzan en el origen.', {}, '$(0, 0)$'],
          ['Para ir a (3, 2), primero 3 a la derecha…', { x: 3, cam: [0, 0] }, '$x = 3$'],
          ['…y después 2 hacia arriba.', { y: 2, cam: [0, 0], et: '(3, 2)' }, '$(3, 2)$'],
          ['El orden importa: (2, 3) es otro lugar.', { x: 2, y: 3, et: '(2, 3)' }, '$(2, 3) \\neq (3, 2)$'],
        ], 'En un par (x, y) el primer número va de lado y el segundo, de alto, siempre desde el origen (0, 0).'),
        xpHaz('dibujo', 'Arrastra el punto hasta $(4, 1)$.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1 }), metas: { x: 4, y: 1 }, alto: 196, manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '4 a la derecha y 1 hacia arriba.'),
        xpHaz('dibujo', 'Ahora hasta $(-3, -4)$: los negativos van a la izquierda y hacia abajo.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1 }), metas: { x: -3, y: -4 }, alto: 196, manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '3 a la izquierda y 4 hacia abajo.')],
    ],
    despues: [
      ['Más difícil: por las calles y a mitad de camino',
        xpMira('dibujo', 'Entre dos puntos que no están en la misma línea, se puede ir **por las calles** o buscar el **punto medio**.', { dib: plano, v: pv({ x: -2, y: -1, oculto: 1, pts: [[-2, -1, '(−2, −1)'], [2, 3, '(2, 3)']] }), alto: 196 }, [
          ['De (−2, −1) a (2, 3). Por las calles se camina de lado y de alto.', {}],
          ['De lado, de −2 a 2: 4 cuadras.', { x: 2, oculto: 0, cam: [-2, -1] }, '$2 - (-2) = 4$'],
          ['De alto, de −1 a 3: 4 más. Por las calles son 8.', { y: 3, oculto: 0, cam: [-2, -1] }, '$4 + 4 = 8$'],
          ['A mitad de camino está el promedio de las x y el de las y.', { x: 0, y: 1, cam: null, et: '(0, 1)' }, '$\\left(\\tfrac{-2 + 2}{2}, \\tfrac{-1 + 3}{2}\\right) = (0, 1)$'],
        ], 'Por las calles se suman el tramo de lado y el de alto; el punto medio promedia las x y las y.'),
        xpHaz('dibujo', 'Arrastra el punto al **medio** entre $(-3, 2)$ y $(5, -4)$.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, pts: [[-3, 2, ''], [5, -4, '']] }), metas: { x: 1, y: -1 }, alto: 196, manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '$\\tfrac{-3 + 5}{2} = 1$ y $\\tfrac{2 - 4}{2} = -1$: $(1, -1)$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En un plano, el punto A = (−2, 3) se traslada 4 unidades a la derecha y 5 hacia abajo. Queda en:', { letras: ABCD, paras: [['(−6, 8)'], ['(2, 8)'], ['(2, −2)'], ['(3, −1)']],
        figura: { alto: 190, alt: 'El plano cartesiano con el punto A en (−2, 3).', dib: (K, n) => plano(pv([
          { oculto: 1, pts: [[-2, 3, 'A']] },
          { x: 2, y: 3, cam: [-2, 3], oculto: 1, pts: [[-2, 3, 'A']] },
          { x: 2, y: -2, cam: [-2, 3], et: '(2, −2)', pts: [[-2, 3, 'A']] },
          { x: 3, y: -1, cam: [-2, 3], et: '(3, −1)', pts: [[-2, 3, 'A']] }][n] || {}), K) } }, [
        ['A la derecha se suma a la x: −2 + 4 = 2.', { fig: 1 }, '$-2 + 4 = 2$'],
        ['La A movió todo al revés: restó a la x y sumó a la y.', { luz: [0], nota: { 0: 'al revés' } }],
        ['La B bajó sumando: hacia abajo se resta.', { luz: [1], nota: { 1: 'abajo suma' } }],
        ['La D mezcló los movimientos: sumó 5 a la x y restó 4 a la y.', { luz: [3], nota: { 3: 'mezcló' }, fig: 3 }],
        ['3 − 5 = −2: queda en (2, −2). La C es la correcta.', { luz: [2], nota: { 2: 'correcta' }, fig: 2 }, '$(2, -2)$'],
      ], 'Derecha suma a la x, abajo resta a la y: un movimiento para cada coordenada.'),
      xpHaz('hoja', 'Toca la distancia entre $(-6, 1)$ y $(2, 1)$.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['4'], ['8'], ['−8'], ['6']],
        figura: { alto: 124, alt: 'Una franja del plano con los puntos (−6, 1) y (2, 1) a la misma altura.', dib: K => franja(K, [-6, 1], [2, 1]) }, pista: 'Tienen la misma y: resta las x con su signo.' }, '$2 - (-6) = 8$.')],
    cierre: 'Primero x, de lado; luego y, de alto. Moverse suma o resta, reflejar cambia un signo y una distancia que cruza el cero suma dos tramos.',
  });
}
