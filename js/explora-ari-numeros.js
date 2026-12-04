// Aritmética · «Sistemas numéricos y axiomas» rehecho (spec 2026-12-03-aritmetica-revision): la explicación de cada lección, desde
// cero, con los ejercicios intercalados (`practica`). Mira el sistema completo y por qué crece; reemplaza las explicaciones viejas de
// js/explora-alg-mundos-1-2.js (que se cargan antes). Ejemplos propios: no repiten los de los ejercicios ni los del gimnasio.
{
  const N = x => Math.round(x);
  const sg = x => String(x).replace('-', '−');
  const d1 = x => (Math.round(x * 10) / 10).toFixed(1);
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const pie = (K, v, y) => K.t(170, 22, v.t || '', 'ta') + K.t(170, y, v.r || '', 'b');
  // Un decimal partido en el punto (la parte entera termina en x y las cifras siguen desde x).
  const dtx = (K, x, y, s, cls = 'b') => {
    const i = String(s).indexOf('.');
    return i < 0 ? K.t(x, y, s, cls) : K.t(x, y, String(s).slice(0, i + 1), cls, 'end') + K.t(x, y, String(s).slice(i + 1), cls, 'start');
  };
  const persona = (K, x, y, cls = 'fa', s = 1) => K.c(x, y - 31 * s, 7 * s, cls) + K.l(x, y - 24 * s, x, y - 9 * s, 'la gr') +
    K.l(x, y - 9 * s, x - 7 * s, y, 'la') + K.l(x, y - 9 * s, x + 7 * s, y, 'la') + K.l(x - 9 * s, y - 19 * s, x + 9 * s, y - 19 * s, 'la');

  // El bus de don Julio: pasajeros que suben y bajan. v { p: pasajeros, x: 1 = no se puede, t, r }
  const bus = (v, K) => {
    const p = lim(N(v.p), 0, 12);
    let h = pie(K, v, 184) + K.l(0, 152, 340, 152, 'gr') + K.r(30, 62, 250, 78, 'fn', 12) + K.r(42, 78, 16, 56, 'fc', 3);
    for (const i of rango(6)) h += K.r(66 + i * 34, 72, 28, 26, 'fc', 4);
    for (const j of rango(p)) h += K.c(73 + (j % 6) * 34 + (j >= 6 ? 13 : 0), 86, 5, 'fa');
    h += K.c(84, 142, 12, 'fk') + K.c(240, 142, 12, 'fk') + K.t(170, 124, `pasajeros: ${p}`, 'b ta');
    h += persona(K, 310, 152, 'fg', 0.9);
    return h + K.f(v.x, K.l(120, 66, 220, 136, 'lf') + K.l(220, 66, 120, 136, 'lf'));
  };

  // La familia de los números: membranas una dentro de otra. v { n: capas (1 ℕ … 4 ℝ e 𝕀), hi: 'N' | 'Z' | 'Q' | 'I' | '', t, r }
  const familia = (v, K) => {
    const n = N(v.n);
    const capa = (k, x, y, w, hh, lab, desde) => (n >= desde ? K.r(x, y, w, hh, v.hi === k ? 'fo' : 'fn', 12) + K.t(x + 8, y + 16, lab, 'ta', 'start') : '');
    let h = pie(K, v, 204);
    h += capa('R', 8, 30, 288, 158, 'ℝ', 4) + capa('Q', 20, 50, 180, 128, 'ℚ', 3) + capa('Z', 32, 68, 120, 100, 'ℤ', 2) + capa('N', 44, 86, 64, 70, 'ℕ', 1) + capa('I', 210, 50, 76, 128, '𝕀', 4);
    if (n >= 1) h += K.t(76, 132, '1  2  3', 's');
    if (n >= 2) h += K.t(131, 104, '−4', 's') + K.t(131, 144, '0', 's');
    if (n >= 3) h += K.t(176, 104, '1/2', 's') + K.t(176, 144, '−0.75', 's');
    if (n >= 4) h += K.t(248, 104, '√2', 's') + K.t(248, 144, 'π', 's');
    // Una guía señala la caja de la que se habla.
    const P = { N: [76, 118], Z: [131, 124], Q: [176, 124], I: [248, 124], R: [270, 40] }[v.hi];
    if (P) h += K.l(310, 160, P[0], P[1], 'lg') + K.c(P[0], P[1], 4, 'fG');
    return h + persona(K, 320, 188, 'fg', 0.9);
  };

  // Recta numérica. v { lo, hi, a, pa, b, pb, s: arco de a a b, neg: sombra a la izquierda del 0, t, r }
  const recta = (v, K) => {
    const lo = N(v.lo), hi = Math.max(lo + 1, N(v.hi)), X = x => 24 + (x - lo) * 292 / (hi - lo), cada = hi - lo > 14 ? 2 : 1;
    let h = pie(K, v, 152);
    if (lo < 0) h += K.f(v.neg, K.r(X(lo) - 6, 80, X(Math.min(0, hi)) - X(lo) + 6, 20, 'ff', 4));
    h += K.l(14, 90, 326, 90, 'gr');
    for (let i = lo; i <= hi; i++) h += K.l(X(i), 84, X(i), 96, '') + ((i - lo) % cada ? '' : K.t(X(i), 116, sg(i), 's'));
    const a = lim(v.a, lo, hi), b = lim(v.b, lo, hi);
    if (v.s > 0.01 && Math.abs(X(b) - X(a)) > 2) h += K.f(v.s, K.arc((X(a) + X(b)) / 2, 84, Math.abs(X(b) - X(a)) / 2, 180, 0, 'lg'));
    h += K.f(v.pa, K.c(X(a), 90, 7, 'fG') + K.t(X(a), 70, sg(N(a)), 'b'));
    return h + K.f(v.pb, K.c(X(b), 90, 7, 'fA') + K.t(X(b), 70, sg(N(b)), 'b'));
  };

  // El termómetro del páramo. v { T: grados, t, r }
  const termo = (v, K) => {
    const T = lim(v.T, -10, 15), Y = x => 160 - (x + 10) * 120 / 25;
    let h = pie(K, v, 210) + K.r(60, 30, 20, 140, 'fc', 10) + K.r(64, Y(T), 12, 172 - Y(T), 'ff', 6) + K.c(70, 178, 14, 'ff');
    for (let x = -10; x <= 15; x += 5) h += K.l(80, Y(x), 88, Y(x), '') + K.t(92, Y(x) + 4, `${sg(x)}°`, 's', 'start');
    h += K.l(52, Y(0), 88, Y(0), 'lo');
    h += K.p([[170, 172], [244, 96], [320, 172]], 'fn') + K.p([[230, 110], [244, 96], [258, 110]], 'fc');
    h += persona(K, 200, 172, 'fa', 0.9) + K.t(256, 66, `${sg(N(T))} °C`, 'B ta');
    return h;
  };

  // La máquina de operar: dos números entran y el resultado cae dentro o fuera del conjunto. v { a, b, o: 0 + 1 − 2 · 3 ÷, dentro, set, res, t, r }
  const maquina = (v, K) => {
    const op = ['+', '−', '·', '÷'][lim(N(v.o), 0, 3)], ox = 210 + (1 - v.dentro) * 96;
    let h = pie(K, v, 184) + K.r(150, 44, 120, 104, 'fn', 40) + K.t(164, 66, v.set || '', 'b ta', 'start');
    h += K.r(14, 56, 50, 32, 'fc', 8) + K.t(39, 78, sg(N(v.a)), 'b') + K.r(14, 106, 50, 32, 'fc', 8) + K.t(39, 128, sg(N(v.b)), 'b');
    h += K.l(64, 72, 88, 97, 'lm') + K.l(64, 122, 88, 97, 'lm') + K.c(100, 97, 16, 'fa') + K.t(100, 103, op, 'b') + K.l(116, 97, ox - 28, 97, 'lm');
    h += K.r(ox - 28, 81, 56, 32, 'fc', 8) + K.t(ox, 103, v.res || '', 'b');
    return h + K.f(v.dentro, K.t(210, 136, 'se queda adentro', 's to')) + K.f(1 - v.dentro, K.t(300, 136, 'se sale', 's tf'));
  };

  // Arepas repartidas: n arepas, cada una en d pedazos; k pintados (lo de un amigo). v { n, d, k, m: amigos, t, r }
  const arepas = (v, K) => {
    const n = lim(N(v.n), 1, 4), d = lim(N(v.d), 1, 8), k = N(v.k), m = lim(N(v.m), 0, 6);
    let h = pie(K, v, 196);
    for (const i of rango(n)) {
      const x = 170 + (i - (n - 1) / 2) * 80;
      if (d === 1) h += K.c(x, 88, 32, i < k ? 'fg' : 'fc');
      else for (const j of rango(d)) h += K.sec(x, 88, 32, 90 - j * 360 / d, 90 - (j + 1) * 360 / d, i * d + j < k ? 'fg' : 'fc');
    }
    for (const j of rango(m)) h += persona(K, 170 + (j - (m - 1) / 2) * 44, 170, j === 0 ? 'fg' : 'fa', 0.7);
    return h;
  };

  // La lupa entre dos fracciones. v { q, a, b: de a/q a b/q; z: veces que se parte a la mitad; m: punto del medio; ml, t, r }
  const lupa = (v, K) => {
    const q = Math.max(1, N(v.q)), X = x => 30 + x * 280, A = X(v.a / q), B = X(v.b / q), z = lim(N(v.z), 0, 3), sub = 2 ** z;
    let h = pie(K, v, 194) + K.l(24, 60, 316, 60, 'gr');
    for (let i = 0; i <= q; i++) h += K.l(X(i / q), 54, X(i / q), 66, '');
    h += K.t(X(0), 82, '0', 's') + K.t(X(1), 82, '1', 's') + K.r(A, 56, B - A, 8, 'fo', 3);
    h += K.l(A, 64, 30, 104, 'lm') + K.l(B, 64, 310, 104, 'lm') + K.r(30, 104, 280, 60, 'fn', 8) + K.l(40, 134, 300, 134, 'gr');
    for (let j = 0; j <= sub; j++) h += K.l(40 + j * 260 / sub, 126, 40 + j * 260 / sub, 142, j % sub ? 'lm' : '');
    h += K.t(40, 158, `${N(v.a)}/${q}`, 's') + K.t(300, 158, `${N(v.b)}/${q}`, 's');
    return h + K.f(v.m, K.c(170, 134, 7, 'fG') + K.t(170, 120, v.ml || '', 's ta'));
  };

  // El reloj de los restos al dividir n entre d. v { n, d, k: pasos, t, r }
  const restos = (v, K) => {
    const d = lim(N(v.d), 2, 16), n = N(v.n) % d, k = lim(N(v.k), 0, 12), rs = [n], ds = [];
    for (let i = 0; i < 12; i++) { ds.push(Math.floor(10 * rs[i] / d)); rs.push(10 * rs[i] % d); }
    const P = r => K.at(96, 112, 66, 90 - r * 360 / d);
    let h = pie(K, v, 210) + K.c(96, 112, 66, 'fn');
    for (const r of rango(d)) { const [x, y] = P(r), [lx, ly] = K.at(96, 112, 80, 90 - r * 360 / d); h += K.c(x, y, 3, 'fc') + K.t(lx, ly + 4, r, 's tm'); }
    if (k > 0) h += K.pl(rs.slice(0, k + 1).map(P), 'lg');
    rs.slice(0, k + 1).forEach((r, i) => { const [x, y] = P(r); h += K.c(x, y, i === 0 ? 7 : 5, i > 0 && r === rs[0] ? 'fo' : i === 0 ? 'fA' : 'fG'); });
    h += K.t(252, 64, `${n} ÷ ${d}`, 'b') + K.t(250, 104, '0.', 'B', 'end') + K.t(252, 104, ds.slice(0, k).join(''), 'B', 'start');
    return h + K.t(252, 140, k ? `último resto: ${rs[k]}` : 'resto inicial', 's tm');
  };

  // Los primos del denominador. v { fr, ps: primos (texto), ver, dec, t, r }
  const primos = (v, K) => {
    let h = pie(K, v, 186) + K.r(18, 60, 92, 58, 'fc', 10) + K.t(64, 98, v.fr || '', 'B');
    const ps = String(v.ps || '').split(' ').filter(Boolean);
    ps.forEach((p, i) => { const x = 150 + i * 38; h += K.r(x - 15, 64, 30, 30, p === '2' || p === '5' ? 'fg' : 'ff', 8) + K.t(x, 85, p, 'b'); });
    if (ps.length) h += K.l(110, 89, 128, 79, 'lm');
    return h + K.t(220, 128, v.ver || '', 'b') + dtx(K, 220, 160, v.dec || '', 'B');
  };

  // Renglones de cuentas, alineados en el punto. v { fil: [[rótulo, número]], k: renglones a la vista, tc: tachar colas, t, r }
  const cuentas = (v, K) => {
    const k = N(v.k), fil = v.fil || [];
    let h = pie(K, v, 196);
    fil.slice(0, k).forEach(([lab, num], i) => {
      const y = 60 + i * 36;
      h += K.t(24, y, lab, 'ta', 'start') + dtx(K, 196, y, num, 'b');
      if (i === 2) h += K.l(110, y - 26, 330, y - 26, '');
    });
    return h + K.f(v.tc, [0, 1].filter(i => i < k).map(i => K.l(200, 54 + i * 36, 320, 54 + i * 36, 'lf')).join(''));
  };

  // El piso de baldosas 1 × 1 con la diagonal y el cuadrado inclinado. v { dg, gi, ar, la, t, r }
  const baldosas = (v, K) => {
    let h = pie(K, v, 196);
    for (const i of rango(2)) for (const j of rango(2)) h += K.r(40 + i * 56, 40 + j * 56, 56, 56, 'fc', 2);
    h += K.f(v.gi, K.p([[96, 40], [152, 96], [96, 152], [40, 96]], 'fo'));
    h += K.f(v.dg, K.l(40, 96, 96, 40, 'la'));
    return h + K.t(250, 78, v.ar || '', 'b') + K.t(250, 116, v.la || '', 'b') + persona(K, 312, 172, 'fg', 0.9);
  };

  // Acorralar una raíz entre décimas. v { lo, a, b, n, m: mostrar la raíz, t, r }
  const acota = (v, K) => {
    const lo = N(v.lo), X = x => 30 + (x - lo) * 280;
    let h = pie(K, v, 196) + K.l(22, 90, 318, 90, 'gr');
    for (let i = 0; i <= 10; i++) h += K.l(X(lo + i / 10), i % 10 ? 85 : 80, X(lo + i / 10), i % 10 ? 95 : 100, '') + (i % 10 ? K.t(X(lo + i / 10), 112, d1(lo + i / 10).slice(-2), 's tm') : K.t(X(lo + i / 10), 116, lo + i / 10, 'b'));
    const a = lim(v.a, lo, lo + 1), b = lim(v.b, lo, lo + 1);
    h += K.c(X(a), 90, 6, 'fA') + K.c(X(b), 90, 6, 'fA') + K.r(X(a), 86, X(b) - X(a), 8, 'fo', 3);
    h += K.t(24, 148, `${d1(a)}² = ${(a * a).toFixed(2)}`, '', 'start') + K.t(316, 148, `${d1(b)}² = ${(b * b).toFixed(2)}`, '', 'end');
    return h + K.f(v.m, K.c(X(Math.sqrt(v.n)), 90, 5, 'fG') + K.t(X(Math.sqrt(v.n)), 70, `√${N(v.n)}`, 'b'));
  };

  // El taller de Mateo: un marco cuadrado con su refuerzo en diagonal y la cinta métrica. v { L, c, mx, m, t, r }
  const taller = (v, K) => {
    const mx = Math.max(10, N(v.mx)), X = x => 172 + lim(x, 0, mx) / mx * 150;
    let h = pie(K, v, 196) + K.r(24, 40, 116, 116, 'fn', 2) + K.l(28, 152, 136, 44, 'la') + K.t(82, 174, `lado ${N(v.L)}`, 's');
    h += K.r(166, 112, 162, 22, 'fc', 4);
    for (let i = 0; i <= 10; i++) h += K.l(X(i * mx / 10), 112, X(i * mx / 10), i % 2 ? 120 : 126, '') + (i % 2 ? '' : K.t(X(i * mx / 10), 148, N(i * mx / 10), 's tm'));
    return h + K.f(v.m, K.c(X(v.c), 108, 6, 'fG') + K.t(X(v.c), 96, d1(v.c), 'b'));
  };

  // La rueda que da una vuelta. v { d, k: fracción de vuelta, m: mostrar la medida, t, r }
  const rueda = (v, K) => {
    const X = u => 24 + u * 40, R = 20 * v.d, k = lim(v.k, 0, 1), cx = X(k * Math.PI * v.d), cy = 140 - R;
    let h = pie(K, v, 180) + K.l(14, 140, 326, 140, 'gr');
    for (let i = 0; i <= 7; i++) h += K.l(X(i), 135, X(i), 145, '') + K.t(X(i), 160, i, 's');
    h += K.l(X(0), 140, cx, 140, 'lg') + K.c(X(0), 140, 4, 'fA') + K.c(cx, cy, R, 'fn');
    const [px, py] = K.at(cx, cy, R, -90 - k * 360);
    h += K.l(cx, cy, px, py, 'lm') + K.c(px, py, 4, 'fG');
    return h + K.f(v.m, K.t(cx, cy - R - 10, v.ml || '', 's ta'));
  };

  // Rectángulo de a por b cortado en c: la distributiva. v { a, b, c, t, r }
  const rect = (v, K) => {
    const a = N(v.a), b = Math.max(1, N(v.b)), c = lim(N(v.c), 0, b), W = 250, x0 = 60, xc = x0 + c / b * W;
    let h = pie(K, v, 184) + K.r(x0, 54, W, 90, 'fc', 3) + K.r(x0, 54, xc - x0, 90, 'fa', 3) + K.r(xc, 54, x0 + W - xc, 90, 'fg', 3);
    h += K.t(x0 - 10, 104, a, 'b', 'end') + K.t((x0 + xc) / 2, 46, c, 's') + K.t((xc + x0 + W) / 2, 46, b - c, 's');
    if (xc - x0 > 74) h += K.t((x0 + xc) / 2, 104, `${a}·${c} = ${a * c}`, 's');
    if (x0 + W - xc > 74) h += K.t((xc + x0 + W) / 2, 104, `${a}·${b - c} = ${a * (b - c)}`, 's');
    return h + (c > 0 && c < b ? K.l(xc, 48, xc, 150, 'lf') : '');
  };

  // Una foto que se amplía: z es el factor de zoom. v { z, zl, t, r }
  const foto = (v, K) => {
    const s = lim(v.z, 0.3, 2.6), w = 60 * s, hh = 40 * s, x = 170 - w / 2, y = 100 - hh / 2;
    let h = pie(K, v, 194) + K.r(x, y, w, hh, 'fn', 4);
    h += K.p([[x + 4, y + hh - 3], [x + w * 0.38, y + hh * 0.35], [x + w * 0.62, y + hh - 3]], 'fg') + K.c(x + w * 0.78, y + hh * 0.3, 5 * s, 'fA');
    return h + K.t(296, 60, v.zl || '', 'B ta');
  };

  // La balanza: baja el plato con el número mayor. v { L, R, la, lr, t, r }
  const balanza = (v, K) => {
    const g = lim((v.L - v.R) * 3, -14, 14) * Math.PI / 180, c = Math.cos(g), s = Math.sin(g);
    const lx = 170 - 110 * c, ly = 80 + 110 * s, rx = 170 + 110 * c, ry = 80 - 110 * s;
    let h = pie(K, v, 194) + K.p([[146, 172], [194, 172], [170, 150]], 'fk') + K.r(166, 80, 8, 72, 'fk', 2) + K.l(lx, ly, rx, ry, 'la');
    const plato = (x, y, lab) => K.l(x, y, x, y + 34, 'lm') + K.r(x - 40, y + 34, 80, 8, 'fc', 4) + K.t(x, y + 28, lab, 'b');
    return h + plato(lx, ly, v.la || '') + plato(rx, ry, v.lr || '') + K.c(170, 80, 5, 'fA');
  };

  // La carretilla de la obra: T bultos en viajes de p. v { T, p, t, r }
  const carretilla = (v, K) => {
    const T = lim(N(v.T), 0, 20), p = lim(N(v.p), 0, 8);
    let h = pie(K, v, 186);
    for (const i of rango(T)) h += K.r(18 + (i % 5) * 24, 146 - Math.floor(i / 5) * 18, 20, 14, 'fA', 3);
    h += K.p([[196, 112], [300, 112], [284, 142], [212, 142]], 'fn') + K.c(248, 152, 12, 'fk') + K.l(300, 112, 330, 96, 'la');
    for (const j of rango(Math.min(p, 7))) h += K.r(206 + j * 13, 98, 11, 12, 'fA', 2);
    const txt = p === 0 ? `con 0 por viaje nunca termina` : T % p ? `${T} ÷ ${p}: no da viajes justos` : `${T} ÷ ${p} = ${T / p} viajes`;
    return h + K.t(250, 72, txt, p === 0 || T % p ? 's tf' : 's to');
  };

  // El tablero de una prueba: renglones que aparecen. v { L: renglones, k, t, r }
  const tablero = (v, K) => {
    const k = N(v.k);
    let h = pie(K, v, 192) + K.r(12, 34, 262, 142, 'fn', 8);
    (v.L || []).slice(0, k).forEach((s, i) => { h += K.t(26, 62 + i * 32, s, i === k - 1 ? 'ta' : '', 'start'); });
    return h + persona(K, 308, 172, 'fg', 0.95);
  };

  // La vía con un tramo en obra. v { lo, hi, a, b, ca, cb, inf: 0, 1 = sin fin a la derecha, 2 = a la izquierda; t, r }
  const via = (v, K) => {
    const lo = N(v.lo), hi = N(v.hi), X = x => 24 + (lim(x, lo, hi) - lo) * 292 / (hi - lo), inf = N(v.inf);
    let h = pie(K, v, 176) + K.r(10, 84, 320, 30, 'fc', 4) + K.l(12, 99, 328, 99, 'lm d');
    const paso = (hi - lo) / 10;
    for (let i = 0; i <= 10; i++) h += K.l(X(lo + i * paso), 114, X(lo + i * paso), 120, '') + (i % 2 ? '' : K.t(X(lo + i * paso), 136, sg(N(lo + i * paso)), 's'));
    const xa = inf === 2 ? 10 : X(v.a), xb = inf === 1 ? 330 : X(v.b);
    h += K.r(xa, 92, xb - xa, 14, 'fo', 4);
    const punto = (x, cerr) => K.p([[x - 7, 82], [x + 7, 82], [x, 62]], 'fA') + K.c(x, 99, 6, cerr > 0.5 ? 'fG' : 'fc');
    if (inf !== 2) h += punto(X(v.a), v.ca);
    if (inf !== 1) h += punto(X(v.b), v.cb);
    return h;
  };

  // La regla del control de calidad: centro c, tolerancia tol y una medida x. v { c, tol, x, t, r }
  const control = (v, K) => {
    const X = u => 30 + (u - (v.c - 3)) * 280 / 6, ok = Math.abs(v.x - v.c) <= v.tol + 1e-9;
    let h = pie(K, v, 186) + K.r(X(v.c - v.tol), 96, X(v.c + v.tol) - X(v.c - v.tol), 14, 'fo', 4) + K.l(22, 103, 318, 103, 'gr');
    for (let i = 0; i <= 6; i++) h += K.l(X(v.c - 3 + i), 96, X(v.c - 3 + i), 110, '') + K.t(X(v.c - 3 + i), 128, N(v.c - 3 + i), 's');
    h += K.r(30, 54, X(v.x) - 30, 14, 'fA', 4) + K.c(X(v.x), 103, 6, ok ? 'fG' : 'ff');
    return h + K.t(170, 154, `|${d1(v.x)} − ${N(v.c)}| = ${d1(Math.abs(v.x - v.c))}`, ok ? 's to' : 's tf');
  };

  const sl = (k, min, max, et, paso = 1) => ({ k, min, max, paso, et });
  const mira = (dib, texto, v, momentos, idea, alto = 196) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const caja = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas, fichas, pista }, idea);

  // ================================================================================== 1 · los naturales y los enteros
  const BUS = { p: 0, x: 0, t: '', r: '' }, MAQ = { a: 5, b: 8, o: 0, dentro: 1, set: 'ℕ', res: '', t: '', r: '' };
  xpLec('alg-11', [
    ['Desde cero: los números de contar',
      mira(bus, 'Don Julio maneja un bus en Medellín. Antes de arrancar, **cuenta** a sus pasajeros.', BUS, [
        ['Sube una señora: uno. Sube un estudiante: dos. Sube un señor con un perro: tres.', { p: 3, t: 'contar', r: '1, 2, 3' }],
        ['Para contar usamos 1, 2, 3, 4… Son los números naturales: ℕ = {1, 2, 3, …}.', { p: 4, r: 'ℕ = {1, 2, 3, …}' }],
        ['Nunca se acaban: después de cada natural viene otro, sumándole 1.', { p: 9, t: 'siempre hay un siguiente', r: '9 → 10 → 11' }],
        ['¿Y el cero? Con el bus vacío no hay a quién contar: aquí el 0 no es natural.', { p: 0, t: 'bus vacío', r: '0 no está en ℕ' }],
        ['El 1 es el primero: no hay ningún natural antes que él.', { p: 1, t: 'el primero', r: 'el menor natural es 1' }],
      ], 'Naturales: los números de contar, 1, 2, 3, … Siempre hay un siguiente y el primero es 1.'),
      caja('Completa: el **siguiente** de 99 y el natural que va **antes** del 1.', [{ tex: '$\\text{siguiente de } 99$', r: '100' }, { tex: '$\\text{antes de } 1 \\text{ en } \\mathbb{N}$', r: 'ninguno' }],
        ['100', 'ninguno', '0', '98'], 'El siguiente es sumar 1. Recuerda con qué número empiezan los naturales.', 'Siempre hay un siguiente; antes del 1 no hay ningún natural.')],
    ['La caja de los naturales',
      mira(maquina, 'Imagina una **máquina** que recibe dos naturales, los opera y suelta el resultado. ¿Cae dentro de ℕ?', MAQ, [
        ['Entran 5 y 8, la máquina suma: sale 13, que también es natural.', { res: '13', t: 'sumar', r: '5 + 8 = 13' }],
        ['Con 4 y 6, multiplicando, sale 24: otra vez un natural.', { a: 4, b: 6, o: 2, res: '24', r: '4 · 6 = 24' }],
        ['Pruebes con los que pruebes, sumar o multiplicar naturales da otro natural.', { a: 17, b: 9, o: 0, res: '26', r: '17 + 9 = 26' }],
        ['Por eso se dice que ℕ es cerrado para la suma y para el producto.', { t: 'ℕ es cerrado para + y ·', r: 'nunca se sale' }],
        ['Cerrado quiere decir eso: el resultado se queda dentro de la caja.', { a: 12, b: 3, o: 2, res: '36', r: '12 · 3 = 36' }],
      ], 'Cerrado: operar dos números del conjunto siempre da otro número del mismo conjunto.'),
      caja('Opera con la máquina: ¿qué sale en cada caso?', [{ tex: '$15 + 27$', r: '42' }, { tex: '$8 \\cdot 7$', r: '56' }],
        ['42', '56', '32', '15'], 'Haz cada cuenta; los dos resultados tienen que ser naturales.', 'Suma y producto de naturales: otro natural.')],
    ['Restar a veces se sale',
      mira(bus, 'Llegan a la última parada. En el bus van **5** pasajeros y don Julio oye que **8** se quieren bajar.', { ...BUS, p: 5 }, [
        ['Van 5 pasajeros. Si se bajan 2, quedan 3: la resta 5 − 2 funciona.', { p: 3, t: 'se bajan 2', r: '5 − 2 = 3' }],
        ['Vuelven a ser 5. ¿Pueden bajarse 8? No hay 8 personas en el bus.', { p: 5, t: '¿se bajan 8?', r: '5 − 8 = ?' }],
        ['La resta 5 − 8 no tiene respuesta entre los naturales.', { x: 1, r: 'no hay natural' }],
        ['Tampoco 5 − 5: el bus queda vacío y el 0 no es natural.', { x: 0, p: 0, t: 'se bajan los 5', r: '5 − 5 = 0, fuera de ℕ' }],
        ['Basta un caso así, un contraejemplo, para decir: ℕ no es cerrado para la resta.', { t: 'un contraejemplo basta', r: 'ℕ no es cerrado para −' }],
      ], 'Restar un número igual o mayor se sale de ℕ: la resta no siempre tiene respuesta allí.'),
      caja('¿Qué da cada resta, si se puede hacer en ℕ?', [{ tex: '$12 - 5$', r: '7' }, { tex: '$5 - 12$', r: 'no está en ℕ' }],
        ['7', 'no está en ℕ', '17', '0'], 'Cuando el que se quita es mayor, no queda ningún natural.', 'Restar al revés se sale de ℕ.')],
    ['Nacen los enteros',
      mira(termo, 'Valentina sube al páramo con un termómetro. A las 6 de la tarde marca **4 °C**, y en la noche baja **7** grados.', { T: 4, t: '', r: '' }, [
        ['Empieza en 4 grados. Si baja 4, llega justo a 0.', { T: 0, t: 'baja 4', r: '4 − 4 = 0' }],
        ['Faltan 3 grados por bajar: el líquido sigue por debajo del cero.', { T: -3, t: 'baja 3 más', r: '4 − 7 = −3' }],
        ['Para medir esto necesitamos el 0 y los números negativos: −1, −2, −3…', { r: '−3 °C: tres bajo cero' }],
        ['Juntos forman los enteros: ℤ = {…, −2, −1, 0, 1, 2, …}.', { T: 2, t: 'los enteros', r: 'ℤ = {…, −1, 0, 1, …}' }],
        ['En ℤ toda resta tiene respuesta: ahora sí es cerrado para la resta.', { T: -6, t: 'restar ya no se sale', r: '2 − 8 = −6' }],
        ['Y los naturales siguen ahí: ℕ queda dentro de ℤ, como una caja dentro de otra.', { T: 5, t: 'ℕ está dentro de ℤ', r: 'ℕ ⊂ ℤ' }],
      ], 'Enteros: los naturales, el 0 y los negativos. En ℤ se suma, se resta y se multiplica sin salir.', 214),
      xpHaz('dibujo', 'A las 6 p.m. hacía **2 °C** y en la madrugada bajó **9** grados. Pon el termómetro en la temperatura de la madrugada.', { dib: termo, v: { T: 2, t: '', r: '' }, alto: 250,
        manijas: [sl('T', -10, 15, 'temperatura')], metas: { T: -7 }, pista: 'Baja primero hasta el cero y mira cuánto falta.' }, '2 − 9 = −7: siete bajo cero.')],
    ['Qué se queda adentro',
      mira(maquina, 'Ahora la máquina trabaja con **enteros**. Sumar, restar y multiplicar se quedan adentro. ¿Y dividir?', { ...MAQ, a: 3, b: 9, o: 1, set: 'ℤ', res: '−6' }, [
        ['Entran 3 y 9 y la máquina resta: sale −6, un entero.', { t: 'restar en ℤ', r: '3 − 9 = −6' }],
        ['Con −4 y 5, multiplicando, sale −20: sigue adentro.', { a: -4, b: 5, o: 2, res: '−20', r: '(−4) · 5 = −20' }],
        ['Con 12 y 4, dividiendo, sale 3: esta vez la división se quedó adentro.', { a: 12, b: 4, o: 3, res: '3', r: '12 ÷ 4 = 3' }],
        ['Pero con 7 y 2 sale 3.5, que no es entero: el resultado se sale.', { a: 7, b: 2, res: '3.5', dentro: 0, r: '7 ÷ 2 = 3.5' }],
        ['Así que ℤ no es cerrado para la división. Para arreglarlo hará falta otra caja.', { t: 'ℤ no es cerrado para ÷', r: 'próxima lección: ℚ' }],
      ], 'En ℤ se suma, se resta y se multiplica sin salir; dividir todavía se sale.'),
      caja('¿Dónde cae cada resultado?', [{ tex: '$-8 + 3$', r: '−5' }, { tex: '$9 \\div 4$', r: 'no está en ℤ' }],
        ['−5', 'no está en ℤ', '5', '−11'], 'Haz cada cuenta y pregúntate si el resultado es entero.', 'Sumar enteros da un entero; dividir puede salirse.')],
    ['Vecinos sin nada en medio',
      mira(recta, 'En la **recta** los enteros quedan como postes a la misma distancia, cada uno con un vecino a cada lado.', { lo: -5, hi: 5, a: 2, pa: 0, b: 3, pb: 0, s: 0, neg: 0, t: '', r: '' }, [
        ['El 2 y el 3 son vecinos: el 3 es el siguiente del 2.', { pa: 1, pb: 1, s: 1, t: 'vecinos', r: '2 y 3' }],
        ['Entre ellos no cabe ningún otro entero: el salto de uno es el más corto.', { r: 'entre 2 y 3: ningún entero' }],
        ['Los negativos también: el siguiente de −1 es 0 y el anterior de −1 es −2.', { a: -2, b: -1, t: 'a la izquierda', r: '−2, −1, 0' }],
        ['¿Cuántos enteros hay entre −2 y 2? Se cuentan sin los extremos: −1, 0 y 1.', { a: -2, b: 2, s: 1, neg: 1, t: 'entre −2 y 2', r: 'tres enteros' }],
        ['Más a la derecha es mayor: −1 es mayor que −4, aunque el 4 parezca grande.', { a: -4, b: -1, neg: 0, t: 'comparar', r: '−4 < −1' }],
      ], 'Cada entero tiene un anterior y un siguiente, y entre dos enteros seguidos no cabe otro.', 168),
      caja('Completa los vecinos de −10.', [{ tex: '$\\text{siguiente de } -10$', r: '−9' }, { tex: '$\\text{anterior de } -10$', r: '−11' }],
        ['−9', '−11', '9', '11'], 'El siguiente queda un paso a la derecha; el anterior, uno a la izquierda.', 'A la derecha, el siguiente; a la izquierda, el anterior.')],
    ['Errores comunes',
      mira(recta, 'Tres tropiezos que se repiten mucho con los naturales y los enteros.', { lo: -8, hi: 2, a: -7, pa: 0, b: -2, pb: 0, s: 0, neg: 0, t: '', r: '' }, [
        ['Creer que −7 es mayor que −2 porque 7 es mayor que 2.', { pa: 1, pb: 1, t: '¿−7 > −2?', r: 'no: −7 < −2' }],
        ['En la recta, −7 queda más a la izquierda: es el menor de los dos.', { s: 1, r: 'más a la izquierda, menor' }],
        ['Contar el 0 como natural: aquí ℕ empieza en 1, así que 4 − 4 se sale de ℕ.', { s: 0, a: 0, b: 0, pb: 0, t: 'el 0', r: '0 no es natural' }],
        ['Pensar que ℤ ya sirve para todo: 1 ÷ 3 sigue sin ser entero.', { pa: 0, t: 'dividir', r: '1 ÷ 3 no está en ℤ' }],
        ['Y al contar enteros entre dos números, no se cuentan los extremos.', { a: -6, b: -3, pa: 1, pb: 1, s: 1, t: 'entre −6 y −3', r: 'solo −5 y −4' }],
      ], 'Más a la izquierda es menor, el 0 no es natural y ℤ todavía no sirve para dividir.', 168),
      caja('Elige bien.', [{ tex: '$\\text{el mayor entre } -7 \\text{ y } -2$', r: '−2' }, { tex: '$\\text{¿El 0 está en } \\mathbb{N}?$', r: 'no' }],
        ['−2', '−7', 'no', 'sí'], 'Piensa en la recta: más a la derecha es mayor.', 'Más a la derecha, mayor; y ℕ empieza en 1.')],
    ['Ahora sí, un problema',
      caja('Camila tiene **20 000** pesos en su cuenta y paga una compra de **35 000** con sobregiro. ¿Cuál es su saldo y está en ℕ?', [{ tex: '$\\text{saldo}$', r: '−15 000' }, { tex: '$\\text{¿está en } \\mathbb{N}?$', r: 'no' }],
        ['−15 000', '15 000', 'no', 'sí', '55 000'], 'Al saldo se le resta la compra. Si se quita más de lo que hay, queda bajo cero.', '20 000 − 35 000 = −15 000: un entero negativo, no un natural.')],
  ], 'ℕ sirve para contar; ℤ arregla la resta, pero dividir todavía se sale.');

  // ================================================================================== 2 · los racionales
  const AR = { n: 3, d: 1, k: 0, m: 4, t: '', r: '' };
  xpLec('alg-11b', [
    ['Desde cero: repartir arepas',
      mira(arepas, 'La tía Rosa hizo **3 arepas** y llegan **4 sobrinos**. Quiere que a cada uno le toque lo mismo.', AR, [
        ['Tres arepas para cuatro: no alcanza una entera para cada uno.', { t: '3 arepas, 4 sobrinos', r: '3 ÷ 4 = ?' }],
        ['En los enteros, 3 ÷ 4 no tiene respuesta. Pero la tía no se rinde: corta.', { r: 'ningún entero sirve' }],
        ['Parte cada arepa en 4 pedazos iguales: son 12 cuartos.', { d: 4, t: 'cada arepa en cuartos', r: '3 · 4 = 12 cuartos' }],
        ['A cada sobrino le tocan 3 de esos cuartos: tres cuartos de arepa.', { k: 3, t: 'lo de un sobrino', r: '3 ÷ 4 = 3/4' }],
        ['Así nace un número nuevo: 3/4, un cociente de enteros.', { r: '3/4 es racional' }],
      ], 'Al repartir en partes iguales, el resultado es un cociente de enteros: una fracción.'),
      xpHaz('dibujo', 'Ahora son **2 arepas** para **3 sobrinos**. Córtalas en pedazos iguales y pinta lo que le toca a **uno**.', { dib: arepas, v: { n: 2, d: 1, k: 0, m: 3, t: '', r: '' }, alto: 290,
        manijas: [sl('d', 1, 8, 'pedazos por arepa'), sl('k', 0, 8, 'pedazos de un sobrino')], metas: { d: 3, k: 2 }, pista: 'Corta cada arepa en tantos pedazos como sobrinos.' }, 'Cada arepa en tercios: 6 tercios, 2 para cada uno. 2 ÷ 3 = 2/3.')],
    ['Cocientes de enteros',
      mira(familia, 'Con esas fracciones la familia crece otra vez. A la caja nueva se le llama **ℚ**, la de los racionales.', { n: 2, hi: '', t: '', r: '' }, [
        ['Ya teníamos ℕ dentro de ℤ.', { t: 'lo que había', r: 'ℕ ⊂ ℤ' }],
        ['Llega ℚ: los números a/b con a y b enteros y b distinto de 0.', { n: 3, hi: 'Q', t: 'los racionales', r: 'a/b con b ≠ 0' }],
        ['Todo entero es racional: −4 = −4/1. Por eso ℤ queda dentro de ℚ.', { hi: 'Z', r: '−4 = −4/1' }],
        ['También los decimales que terminan: −0.75 = −75/100 = −3/4.', { hi: 'Q', r: '−0.75 = −3/4' }],
        ['Lo único prohibido es el 0 abajo: 5/0 no es ningún número.', { hi: '', t: 'abajo nunca 0', r: '5/0 no existe' }],
        ['En ℚ se suma, se resta, se multiplica y se divide (menos entre 0) sin salir.', { t: 'ℚ es cerrado', r: 'ℕ ⊂ ℤ ⊂ ℚ' }],
      ], 'Racional: un cociente de enteros a/b con b distinto de 0. Todo entero es racional.', 214),
      caja('Escribe cada número como un entero sobre otro.', [{ tex: '$-6$', r: '−6/1' }, { tex: '$0.5$', r: '1/2' }],
        ['−6/1', '1/2', '6/−0', '5/1'], 'Un entero se escribe sobre 1. El decimal 0.5 es cinco décimas.', 'Enteros sobre 1; decimales que terminan, sobre 10, 100…')],
    ['Siempre cabe otro',
      mira(lupa, 'Entre dos enteros seguidos no cabe nada. ¿Pasa lo mismo con las fracciones? Miremos con una **lupa**.', { q: 4, a: 3, b: 4, z: 0, m: 0, ml: '', t: '', r: '' }, [
        ['Tomemos 3/4 y 1, que es 4/4. Parecen vecinos.', { t: 'entre 3/4 y 1', r: '¿no hay nada?' }],
        ['Con la lupa, partimos el tramo a la mitad: aparece un punto en medio.', { z: 1, m: 1, ml: '7/8', r: 'la mitad: 7/8' }],
        ['La mitad de dos números es su suma entre 2: (3/4 + 1) ÷ 2 = 7/8.', { r: '(3/4 + 1) ÷ 2 = 7/8' }],
        ['Entre 7/8 y 1 cabe otra mitad, y así sin parar.', { z: 2, ml: 'y otra…', r: 'y otra: 15/16' }],
        ['Entre dos racionales distintos siempre hay otro. Se dice que ℚ es denso.', { z: 3, t: 'ℚ es denso', r: 'infinitos en cualquier tramo' }],
      ], 'Entre dos racionales siempre cabe otro: por ejemplo, la mitad de los dos.', 200),
      caja('Encuentra la **mitad** de cada pareja.', [{ tex: '$\\text{entre } 1 \\text{ y } 2$', r: '3/2' }, { tex: '$\\text{entre } \\tfrac{1}{2} \\text{ y } 1$', r: '3/4' }],
        ['3/2', '3/4', '1/4', '2/3'], 'Suma los dos números y divide entre 2.', 'La mitad: suma entre 2.')],
    ['Termina o se repite',
      mira(primos, 'Al dividir, unos decimales **terminan** y otros **se repiten** sin fin. El secreto está en el número de abajo.', { fr: '3/8', ps: '', ver: '', dec: '', t: '', r: '' }, [
        ['Toma 3/8. Descompón el 8 en primos: 2 · 2 · 2.', { ps: '2 2 2', t: 'abajo solo hay doses', r: '8 = 2 · 2 · 2' }],
        ['Si abajo solo hay doses y cincos, se puede llegar a 10, 100 o 1 000: el decimal termina.', { ver: 'termina', dec: '0.375' }],
        ['Ahora 4/15. El 15 es 3 · 5, y el 3 no es ni 2 ni 5.', { fr: '4/15', ps: '3 5', ver: '', dec: '', t: 'aparece un 3', r: '15 = 3 · 5' }],
        ['Con un primo distinto de 2 y 5, el decimal no termina: repite un bloque para siempre.', { ver: 'se repite', dec: '0.2666…' }],
        ['Ojo: primero se simplifica. 21/28 es 3/4, y el 4 solo tiene doses.', { fr: '21/28', ps: '2 2', ver: 'es 3/4: termina', dec: '0.75', t: 'simplifica primero: 21/28 = 3/4', r: 'el 28 tenía un 7; el 4, no' }],
      ], 'Ya simplificada: si abajo solo hay 2 y 5, el decimal termina; si hay otro primo, se repite.'),
      caja('Sin dividir: ¿termina o se repite?', [{ tex: '$\\tfrac{9}{25}$', r: 'termina' }, { tex: '$\\tfrac{1}{6}$', r: 'se repite' }],
        ['termina', 'se repite', 'termina', 'se repite'], 'Descompón el de abajo: 25 y 6. ¿Aparece algo distinto de 2 y 5?', '25 = 5 · 5 termina; 6 = 2 · 3 se repite.')],
    ['Por qué se repite',
      mira(restos, 'Dividamos **1 entre 13** a mano y miremos solo los **restos**: viven en un reloj de 13 casillas.', { n: 1, d: 13, k: 0, t: '', r: '' }, [
        ['El primer resto es 1. Le ponemos un cero: 10 entre 13 da 0 y sobra 10.', { k: 1, t: 'cada paso: resto · 10', r: '10 ÷ 13 = 0, resto 10' }],
        ['100 entre 13 da 7 y sobra 9. Luego 90 entre 13 da 6 y sobra 12.', { k: 3, r: 'restos: 1, 10, 9, 12' }],
        ['Los restos solo pueden ser 0, 1, 2, … 12: hay pocas casillas en el reloj.', { k: 4, r: 'solo 13 restos posibles' }],
        ['Tarde o temprano un resto se repite, y desde ahí todo vuelve a empezar.', { k: 6, t: 'volvió el 1', r: '1/13: período 076923' }],
        ['Si algún resto da 0, la división termina. Si no, queda un período que se repite.', { r: 'resto 0: termina; si no, período' }],
      ], 'Los restos son menores que el divisor: alguno vuelve y desde ahí las cifras se repiten.', 216),
      caja('Divide **2 entre 3** mirando los restos.', [{ tex: '$\\text{primer resto después de 20} \\div 3$', r: '2' }, { tex: '$\\text{cifra que se repite}$', r: '6' }],
        ['2', '6', '3', '0'], '20 ÷ 3 da 6 y sobra 2: el mismo resto del comienzo.', 'El resto 2 vuelve enseguida: 2/3 = 0.666…')],
    ['De periódico a fracción',
      mira(cuentas, 'Todo decimal periódico es una fracción. Vamos a encontrarla para **x = 0.151515…**', { fil: [['100x =', '15.1515…'], ['x =', '0.1515…'], ['99x =', '15']], k: 0, tc: 0, t: '', r: '' }, [
        ['El período 15 tiene dos cifras: multiplicamos por 100 y el punto corre dos lugares.', { k: 1, t: 'correr el punto dos lugares', r: '100x: el punto corre 2' }],
        ['Debajo escribimos x. Las colas quedaron iguales, cifra por cifra.', { k: 2, r: 'las colas son iguales' }],
        ['Al restar, las colas infinitas se cancelan: 100x − x = 99x.', { tc: 1, k: 3, t: 'restar', r: '99x = 15' }],
        ['Despejamos: x = 15/99, y simplificando entre 3, x = 5/33.', { r: 'x = 15/99 = 5/33' }],
        ['Con un período de una cifra basta 10x: si x = 0.777…, 9x = 7 y x = 7/9.', { r: 'período de 1 cifra: 10x' }],
      ], 'Período de n cifras: multiplica por 1 seguido de n ceros, resta x y las colas se cancelan.', 204),
      caja('Halla la fracción de $0.\\overline{4} = 0.444\\ldots$', [{ tex: '$10x - x$', r: '9x' }, { tex: '$x$', r: '4/9' }],
        ['9x', '4/9', '10x', '4/10'], 'El período tiene una cifra: multiplica por 10 y resta.', '10x − x = 9x = 4, así que x = 4/9.')],
    ['Período que no empieza enseguida',
      mira(cuentas, 'En **x = 0.1666…** el 1 no se repite. Primero hay que dejar detrás del punto **solo** el período.', { fil: [['100x =', '16.666…'], ['10x =', '1.666…'], ['90x =', '15']], k: 0, tc: 0, t: '', r: '' }, [
        ['Con 10x el punto salta el 1: 10x = 1.666…, y detrás solo quedan seises.', { k: 2, t: 'dejar solo el período', r: '10x: solo seises detrás' }],
        ['Con 100x, una vuelta más del período: 100x = 16.666…', { r: '100x: una vuelta más' }],
        ['Las dos colas son seises: al restar se cancelan. 100x − 10x = 90x.', { tc: 1, k: 3, t: 'restar', r: '90x = 15' }],
        ['Entonces x = 15/90, que simplificado es 1/6.', { r: 'x = 15/90 = 1/6' }],
        ['Comprueba siempre dividiendo: 1 ÷ 6 = 0.1666… Sí coincide.', { t: 'comprobar', r: 'sí: 1/6 coincide' }],
      ], 'Período mixto: se restan dos versiones con la misma cola, por ejemplo 100x − 10x.', 204),
      caja('Ahora $0.8\\overline{3} = 0.8333\\ldots$: completa.', [{ tex: '$100x - 10x$', r: '90x' }, { tex: '$83.33\\ldots - 8.33\\ldots$', r: '75' }],
        ['90x', '75', '99x', '83'], 'Resta las dos líneas: las colas de treses se cancelan.', '90x = 75, así que x = 75/90 = 5/6.')],
    ['Errores comunes',
      mira(cuentas, 'Los tropiezos más comunes al pasar de decimal a fracción.', { fil: [['¿periódico =', '15/100?'], ['10x − x =', '9x'], ['¿mixto =', '16/99?']], k: 0, tc: 0, t: '', r: '' }, [
        ['Escribir 0.1515… como 15/100: eso es 0.15, que termina.', { k: 1, t: 'termina ≠ se repite', r: '15/100 = 0.15' }],
        ['Olvidar que 10x − x no es 10x: quedan 9x.', { k: 2, r: '10x − x = 9x' }],
        ['Tratar un período mixto como puro: 16/99 = 0.1616…, no 0.1666…', { k: 3, t: 'mixto no es puro', r: '16/99 repite el 16' }],
        ['Decidir si termina sin simplificar primero la fracción.', { t: 'simplifica antes', r: '21/28 = 3/4' }],
        ['Y poner 0 abajo: ninguna fracción tiene denominador 0.', { t: 'abajo nunca 0', r: 'b ≠ 0' }],
      ], 'Un periódico no es una fracción sobre 100; con período mixto se resta 10x.', 204),
      caja('Corrige los errores.', [{ tex: '$0.\\overline{3} \\text{ como fracción}$', r: '1/3' }, { tex: '$100x - x$', r: '99x' }],
        ['1/3', '99x', '3/10', '100x'], '0.333… sigue sin fin: no puede ser 3/10, que termina.', '0.333… = 3/9 = 1/3; y 100x − x = 99x.')],
    ['Ahora sí, un problema',
      caja('Una receta pide $\\tfrac{5}{12}$ de taza de azúcar y la báscula marca decimales. ¿Termina el decimal y cuánto es, a la centésima?', [{ tex: '$\\tfrac{5}{12}$', r: 'se repite' }, { tex: '$\\text{a la centésima}$', r: '0.42' }],
        ['se repite', '0.42', 'termina', '0.41'], '12 = 2 · 2 · 3. Para la centésima, divide y mira la tercera cifra.', '12 tiene un 3: se repite. 5 ÷ 12 = 0.4166…, a la centésima 0.42.')],
  ], 'ℚ arregla la división: cocientes de enteros, densos en la recta, con decimales que terminan o se repiten.');

  // ================================================================================== 3 · irracionales y reales
  xpLec('alg-11c', [
    ['Desde cero: la diagonal de una baldosa',
      mira(baldosas, 'Ana mira el piso de su cocina: baldosas cuadradas de **1 × 1**. Se pregunta cuánto mide la **diagonal** de una.', { dg: 0, gi: 0, ar: '', la: '', t: '', r: '' }, [
        ['Cuatro baldosas forman un cuadrado de 2 × 2: su área es 4.', { t: 'cuatro baldosas', ar: 'área 4' }],
        ['La diagonal de una baldosa va de una esquina a la otra.', { dg: 1, t: 'la diagonal de una' }],
        ['Uniendo los puntos medios sale un cuadrado inclinado cuyo lado es esa diagonal.', { gi: 1, t: 'el cuadrado inclinado' }],
        ['El inclinado cubre media baldosa de cada una de las cuatro: su área es 2.', { ar: 'área 2', r: '4 mitades = 2' }],
        ['Un cuadrado de área 2 tiene un lado que al cuadrado da 2. Ese número se llama √2.', { la: 'lado √2', r: 'diagonal = √2' }],
      ], 'La diagonal de un cuadrado de lado 1 mide √2: el lado del cuadrado de área 2.'),
      caja('El cuadrado inclinado de la cocina de Ana:', [{ tex: '$\\text{área}$', r: '2' }, { tex: '$\\text{lado}$', r: '√2' }],
        ['2', '√2', '4', '1'], 'Cuenta las mitades de baldosa que cubre. El lado al cuadrado da el área.', 'Área 2 y lado √2.')],
    ['√2 no es una fracción',
      mira(acota, '¿Será √2 una fracción, como las de la lección pasada? Busquemos un número que al cuadrado dé **2**.', { lo: 1, a: 1, b: 2, n: 2, m: 0, t: '', r: '' }, [
        ['1² = 1 se queda corto y 2² = 4 se pasa: √2 está entre 1 y 2.', { t: 'entre 1 y 2', r: '1 < √2 < 2' }],
        ['Probamos décimas: 1.4² = 1.96 no llega y 1.5² = 2.25 se pasa.', { a: 1.4, b: 1.5, r: '1.4 < √2 < 1.5' }],
        ['Con más cifras, 1.41… y 1.414…: nunca llega a dar 2 exacto.', { m: 1, r: '√2 = 1.41…' }],
        ['Se puede demostrar que ninguna fracción al cuadrado da 2: √2 no es racional.', { t: 'no es fracción', r: 'su decimal no termina ni se repite' }],
        ['A los números así se les llama irracionales. Su conjunto se escribe 𝕀.', { t: 'los irracionales', r: '√2 está en 𝕀' }],
      ], 'Irracional: un número que no es fracción; su decimal sigue sin fin y sin período.', 200),
      caja('¿Racional o irracional?', [{ tex: '$\\sqrt{25}$', r: 'racional' }, { tex: '$\\sqrt{5}$', r: 'irracional' }],
        ['racional', 'irracional', 'racional', 'irracional'], 'Si la raíz es exacta, es un entero. Si no, ninguna fracción al cuadrado la da.', '√25 = 5 es racional; √5 no es exacta: irracional.')],
    ['Acorralar una raíz',
      mira(acota, 'Aunque √5 no sea fracción, sí podemos **encerrarlo** entre dos décimas, como un perro entre dos rejas.', { lo: 2, a: 2, b: 3, n: 5, m: 0, t: '', r: '' }, [
        ['2² = 4 y 3² = 9: el 5 queda entre 4 y 9, y √5 entre 2 y 3.', { t: 'entre dos enteros', r: '2 < √5 < 3' }],
        ['Subimos por décimas: 2.1² = 4.41 y 2.2² = 4.84, todavía cortos.', { a: 2.1, b: 2.2, r: '2.2² = 4.84 < 5' }],
        ['2.3² = 5.29 ya se pasa. Así que √5 está entre 2.2 y 2.3.', { a: 2.2, b: 2.3, r: '2.2 < √5 < 2.3' }],
        ['La raíz queda dentro de la reja: √5 ≈ 2.24.', { m: 1, r: '√5 ≈ 2.24' }],
        ['Siempre igual: eleva al cuadrado y mira cuándo te pasas.', { t: 'el truco', r: 'el cuadrado decide' }],
      ], 'Para acotar √n, eleva al cuadrado candidatos: el que se queda corto y el que se pasa.', 200),
      xpHaz('dibujo', 'Encierra $\\sqrt{3}$ entre **dos décimas seguidas**.', { dib: acota, v: { lo: 1, a: 1, b: 2, n: 3, m: 0, t: '', r: '' }, alto: 280,
        manijas: [sl('a', 1, 2, 'la que se queda corta', 0.1), sl('b', 1, 2, 'la que se pasa', 0.1)], metas: { a: 1.7, b: 1.8 }, pista: 'Mira los cuadrados que salen abajo.' }, '1.7² = 2.89 < 3 < 3.24 = 1.8².')],
    ['La regla del carpintero',
      mira(taller, 'Mateo es carpintero. Para reforzar un marco **cuadrado** le pone una tabla en **diagonal**. ¿De qué largo la corta?', { L: 30, c: 0, mx: 50, m: 0, t: '', r: '' }, [
        ['El marco mide 30 cm por lado. La diagonal es más larga que el lado.', { t: 'marco de 30 cm', r: 'diagonal > 30' }],
        ['En un cuadrado de lado 1, la diagonal mide √2. Si el lado se multiplica, la diagonal también.', { r: 'diagonal = lado · √2' }],
        ['Mateo usa √2 ≈ 1.41: 30 · 1.41 = 42.3.', { c: 42.3, m: 1, r: '30 · 1.41 ≈ 42.3 cm' }],
        ['La cinta no puede marcar un número sin fin: se redondea a lo que se puede cortar.', { t: 'en la práctica', r: 'unos 42.4 cm' }],
        ['El número exacto es 30√2, irracional; la cinta da una buena aproximación.', { c: 42.4, r: '30√2 ≈ 42.4 cm' }],
        ['Si corta la tabla con 1.4 en vez de 1.41, le queda corta y el marco baila.', { c: 42, t: 'con 1.4 se queda corta', r: '30 · 1.4 = 42 cm' }],
      ], 'La diagonal de un cuadrado es el lado por √2 ≈ 1.41.', 200),
      caja('Un marco cuadrado de **10 cm** de lado. Usa $\\sqrt{2} \\approx 1.41$.', [{ tex: '$\\text{diagonal exacta}$', r: '10√2' }, { tex: '$\\text{aproximada}$', r: '14.1' }],
        ['10√2', '14.1', '20', '10.2'], 'La diagonal es el lado por √2.', '10 · 1.41 = 14.1 cm.')],
    ['π, la vuelta de la rueda',
      mira(rueda, 'Otro irracional famoso aparece al rodar. Esta rueda mide **1** de diámetro y tiene una marca abajo.', { d: 1, k: 0, m: 0, ml: '', t: '', r: '' }, [
        ['La rueda empieza a rodar sin resbalar.', { k: 0.3, t: 'rueda sin resbalar' }],
        ['Al terminar una vuelta, la marca toca el piso otra vez.', { k: 1, t: 'una vuelta completa' }],
        ['Avanzó un poco más de 3 diámetros: 3.14…', { m: 1, ml: 'π = 3.14…', r: 'una vuelta = π · diámetro' }],
        ['Ese número es π. Su decimal no termina ni se repite: π es irracional.', { t: 'π es irracional', r: 'π = 3.14…' }],
        ['22/7 o 3.14 son aproximaciones útiles, pero ninguna es π exacto.', { t: 'aproximaciones', r: '22/7 ≈ 3.14, no π' }],
        ['Desde hace miles de años se sabía que era «tres y un poco»; hoy se conocen billones de cifras.', { t: 'una historia larga', r: 'π sigue sin repetirse' }],
      ], 'Una vuelta mide π veces el diámetro; π = 3.14159… es irracional.', 186),
      caja('Una rueda de **diámetro 3** da una vuelta.', [{ tex: '$\\text{distancia exacta}$', r: '3π' }, { tex: '$\\text{a la décima}$', r: '9.4' }],
        ['3π', '9.4', '9', '6π'], 'Una vuelta mide π veces el diámetro.', '3π ≈ 3 · 3.14 = 9.42, a la décima 9.4.')],
    ['Los reales: la recta llena',
      mira(familia, 'Con racionales e irracionales la recta queda **sin huecos**. Juntos forman los números reales, **ℝ**.', { n: 3, hi: '', t: '', r: '' }, [
        ['Los racionales son densos, pero dejan huecos: √2 no está entre ellos.', { t: 'ℚ deja huecos', r: '√2 no está en ℚ' }],
        ['Los irracionales llenan esos huecos. Van en su propia caja, 𝕀, al lado de ℚ.', { n: 4, hi: 'I', t: 'llegan los irracionales', r: '√2, π, …' }],
        ['ℝ es todo junto: ℝ = ℚ ∪ 𝕀. Cada punto de la recta es un real.', { hi: 'R', t: 'los reales', r: 'ℝ = ℚ ∪ 𝕀' }],
        ['Un número no puede ser racional e irracional a la vez: las dos cajas no se tocan.', { hi: '', r: 'ℚ ∩ 𝕀 = ∅' }],
        ['Cada número vive en la caja más pequeña que lo contiene: 3 es natural, aunque también sea real.', { hi: 'N', r: '3: su casa es ℕ' }],
      ], 'ℝ = ℚ ∪ 𝕀. Cada número tiene una casa más pequeña: ℕ, ℤ, ℚ o 𝕀.', 214),
      caja('La casa más pequeña de cada número.', [{ tex: '$-\\tfrac{8}{2}$', r: 'ℤ' }, { tex: '$\\sqrt{2} + 1$', r: '𝕀' }],
        ['ℤ', '𝕀', 'ℚ', 'ℕ'], 'Simplifica primero: −8/2 es un entero. Sumar 1 a un irracional no lo vuelve fracción.', '−8/2 = −4 va en ℤ; √2 + 1 sigue siendo irracional.')],
    ['Errores comunes',
      mira(familia, 'Los errores típicos al clasificar números.', { n: 4, hi: '', t: '', r: '' }, [
        ['Ver una raíz y decir «irracional»: √9 = 3 es natural.', { hi: 'N', t: 'raíz exacta', r: '√9 = 3' }],
        ['Ver un decimal largo y decir «irracional»: 0.252525… tiene período, es racional.', { hi: 'Q', t: 'con período', r: '25 repetido = 25/99' }],
        ['Creer que 3.14 es π: es solo una aproximación racional.', { hi: 'Q', t: '3.14 no es π', r: '3.14 = 314/100' }],
        ['Operar dos irracionales y suponer que da irracional: √3 · √3 = 3.', { hi: 'N', t: 'cuidado', r: '√3 · √3 = 3' }],
        ['Y decir «real» cuando se pide la casa más pequeña: todos son reales.', { hi: 'R', r: 'la casa más pequeña' }],
      ], 'Simplifica antes de clasificar: raíces exactas, períodos y productos pueden cambiar la casa.', 214),
      caja('Clasifica bien.', [{ tex: '$\\sqrt{16}$', r: 'ℕ' }, { tex: '$0.\\overline{25}$', r: 'ℚ' }],
        ['ℕ', 'ℚ', '𝕀', 'ℝ'], 'Calcula la raíz. Un decimal con período es una fracción.', '√16 = 4 es natural; 0.2525… = 25/99 es racional.')],
    ['Ahora sí, un problema',
      caja('Un parque cuadrado tiene **50 m** de lado y un sendero en diagonal. Usa $\\sqrt{2} \\approx 1.41$.', [{ tex: '$\\text{largo exacto}$', r: '50√2' }, { tex: '$\\text{aproximado (m)}$', r: '70.5' }],
        ['50√2', '70.5', '100', '25√2', '75'], 'La diagonal es el lado por √2.', '50 · 1.41 = 70.5 m: el sendero exacto mide 50√2, un irracional.')],
  ], 'Con los irracionales la recta queda llena: ℝ = ℚ ∪ 𝕀.');

  // ================================================================================== 4 · axiomas de campo
  xpLec('alg-12b', [
    ['Desde cero: atajos de cálculo mental',
      mira(tablero, 'Lucía atiende la caja de una tienda y suma de cabeza más rápido que la calculadora. ¿Su secreto? **Reordena**.', { L: ['36 + 18 + 64', '= 36 + 64 + 18', '= 100 + 18', '= 118'], k: 0, t: '', r: '' }, [
        ['Le dictan 36 + 18 + 64.', { k: 1, t: 'la cuenta', r: '36 + 18 + 64' }],
        ['Ella mueve el 64 junto al 36, porque juntos hacen 100.', { k: 2, t: 'cambia el orden', r: '36 + 64 = 100' }],
        ['Primero los suma: 100. Después le agrega 18.', { k: 3, r: '100 + 18' }],
        ['Total: 118, y casi sin esfuerzo.', { k: 4, t: 'listo', r: '118' }],
        ['Puede hacerlo porque la suma tiene reglas: cambiar el orden y los grupos no cambia el total.', { t: 'las reglas del campo', r: 'conmutativa y asociativa' }],
        ['Hoy verás cinco reglas así. Con ellas, muchas cuentas largas se vuelven cortas y seguras.', { t: 'cinco reglas', r: 'atajos con permiso' }],
      ], 'Las propiedades de la suma y el producto son los atajos del cálculo mental.', 200),
      caja('Busca la pareja que hace un número redondo.', [{ tex: '$47 + 29 + 53$', r: '47 + 53' }, { tex: '$5 \\cdot 13 \\cdot 2$', r: '5 · 2' }],
        ['47 + 53', '5 · 2', '47 + 29', '13 · 2'], 'Busca dos números que juntos den 10, 100 o 1 000.', '47 + 53 = 100 y 5 · 2 = 10.')],
    ['El orden y los grupos',
      mira(tablero, 'Dos reglas dan esa libertad: la **conmutativa** (el orden) y la **asociativa** (los grupos).', { L: ['8 + 5 = 5 + 8', '4 · 9 = 9 · 4', '(6 + 3) + 7 = 6 + (3 + 7)', '10 − 4 ≠ 4 − 10'], k: 0, t: '', r: '' }, [
        ['Conmutativa: el orden no cambia una suma. 8 + 5 y 5 + 8 dan 13.', { k: 1, t: 'conmutativa', r: 'a + b = b + a' }],
        ['Tampoco un producto: 4 · 9 = 9 · 4 = 36.', { k: 2, r: 'a · b = b · a' }],
        ['Asociativa: los paréntesis pueden moverse. Las dos formas dan 16.', { k: 3, t: 'asociativa', r: '(a + b) + c = a + (b + c)' }],
        ['La resta no es conmutativa: 10 − 4 = 6 pero 4 − 10 = −6.', { k: 4, t: 'cuidado con la resta', r: '10 − 4 ≠ 4 − 10' }],
        ['Con la división pasa igual: 8 ÷ 2 = 4, pero 2 ÷ 8 = 1/4.', { t: 'y con la división', r: '8 ÷ 2 ≠ 2 ÷ 8' }],
        ['Con las dos reglas juntas, una suma larga se ordena como más convenga.', { t: 'juntas', r: '17 + 9 + 3 = 17 + 3 + 9 = 29' }],
        ['Con el producto pasa igual: primero 2 · 5, que da 10, y luego por 9.', { t: 'en el producto', r: '2 · 9 · 5 = 90' }],
      ], 'Suma y producto: el orden y los grupos no importan. Resta y división: sí importan.', 200),
      caja('¿Dan lo mismo?', [{ tex: '$13 \\cdot 6 \\text{ y } 6 \\cdot 13$', r: 'sí' }, { tex: '$(20 - 5) - 3 \\text{ y } 20 - (5 - 3)$', r: 'no' }],
        ['sí', 'no', 'sí', 'no'], 'Calcula los dos lados. Desconfía de la resta.', '78 = 78; pero 12 ≠ 18.')],
    ['Repartir: la distributiva',
      mira(rect, 'Para multiplicar **5 · 38** de cabeza, piensa en un rectángulo de 5 por 38 y córtalo.', { a: 5, b: 38, c: 0, t: '', r: '' }, [
        ['El área del rectángulo es 5 · 38. Calcularla de una vez cuesta.', { t: 'un rectángulo de 5 × 38', r: '5 · 38 = ?' }],
        ['Lo cortamos en 30 y 8: dos pedazos fáciles.', { c: 30, t: 'cortar en 30 y 8', r: '38 = 30 + 8' }],
        ['El de la izquierda es 5 · 30 = 150 y el otro 5 · 8 = 40.', { r: '150 + 40' }],
        ['Juntos: 190. Es la propiedad distributiva: a · (b + c) = a · b + a · c.', { t: 'distributiva', r: '5 · 38 = 190' }],
        ['Funciona con cualquier corte, pero conviene uno que deje cuentas fáciles.', { c: 19, t: 'otro corte', r: '5 · 19 + 5 · 19 = 190' }],
        ['También sirve al revés: 6 · 17 + 6 · 3 = 6 · 20 = 120. Se saca el factor común.', { t: 'al revés: factor común', r: '6·17 + 6·3 = 6·20' }],
      ], 'Distributiva: multiplicar el total es multiplicar cada parte y sumar.', 196),
      xpHaz('dibujo', 'Corta el rectángulo de **4 por 23** para calcular $4 \\cdot 23$ con una decena y lo que sobra.', { dib: rect, v: { a: 4, b: 23, c: 0, t: '', r: '' }, alto: 250,
        manijas: [sl('c', 0, 23, 'dónde cortar')], metas: { c: 20 }, cumple: v => v.c === 20 || v.c === 3, pista: 'Deja una decena exacta de un lado.' }, '4 · 20 + 4 · 3 = 80 + 12 = 92.')],
    ['Casi un número redondo',
      mira(rect, 'Con **7 · 19** conviene otra idea: 19 es casi 20. Se multiplica por 20 y se quita lo que sobra.', { a: 7, b: 20, c: 20, t: '', r: '' }, [
        ['7 · 20 = 140 es facilísimo.', { t: '7 · 20', r: '140' }],
        ['Pero 20 es 19 + 1: tenemos una columna de 7 de más.', { c: 19, t: 'una columna de más', r: '20 = 19 + 1' }],
        ['Se quita esa columna: 140 − 7 = 133.', { r: '7 · 19 = 140 − 7 = 133' }],
        ['Es la distributiva con resta: 7 · (20 − 1) = 7 · 20 − 7 · 1.', { t: 'distributiva con resta', r: 'a(b − c) = ab − ac' }],
        ['Sirve con 29, 49, 99…: cualquier número cerca de uno redondo.', { t: 'sirve con 99', r: '3 · 99 = 300 − 3 = 297' }],
        ['Y hacia arriba: 7 · 21 es 7 · 20 más una columna de 7, o sea 147.', { c: 20, t: 'hacia arriba también', r: '7 · 21 = 140 + 7 = 147' }],
      ], 'Casi redondo: multiplica por el redondo y quita lo que sobra.', 196),
      caja('Calcula como «casi redondo».', [{ tex: '$4 \\cdot 49$', r: '196' }, { tex: '$9 \\cdot 29$', r: '261' }],
        ['196', '261', '200', '270'], 'Piensa en 50 y en 30, y quita una columna.', '4 · 50 − 4 = 196 y 9 · 30 − 9 = 261.')],
    ['Neutros e inversos',
      mira(foto, 'En el celular, una foto se amplía con dos dedos. El **zoom** es una multiplicación.', { z: 1, zl: '× 1', t: '', r: '' }, [
        ['Con zoom × 1 la foto queda igual: el 1 es el neutro del producto.', { t: 'el neutro del producto', r: 'a · 1 = a' }],
        ['La amplías × 2: se ve el doble de grande.', { z: 2, zl: '× 2', t: 'ampliar', r: '1 · 2 = 2' }],
        ['Para volver, se multiplica por 1/2: 2 · 1/2 = 1. Ese 1/2 es el inverso de 2.', { z: 1, zl: '× 1/2', t: 'deshacer', r: '2 · 1/2 = 1' }],
        ['Con la suma pasa igual: sumar 0 no cambia nada, y 7 + (−7) = 0 deshace el 7.', { t: 'en la suma', r: 'a + 0 = a y a + (−a) = 0' }],
        ['El 0 es el único que no tiene inverso del producto: 0 · algo da siempre 0.', { z: 0.3, zl: '× 0', t: 'el 0 no se deshace', r: '0 no tiene inverso ·' }],
        ['Por eso dividir entre 2 es lo mismo que multiplicar por su inverso, un medio.', { z: 1, zl: '× 1/2', t: 'dividir = multiplicar por el inverso', r: 'a ÷ b = a · 1/b' }],
      ], 'Neutros: 0 para sumar y 1 para multiplicar. Inversos: el opuesto −a y el recíproco 1/a.', 200),
      caja('Completa neutros e inversos.', [{ tex: '$\\text{inverso de } 5 \\text{ para el producto}$', r: '1/5' }, { tex: '$\\text{opuesto de } -3$', r: '3' }],
        ['1/5', '3', '−5', '−1/3'], 'El inverso del producto da 1; el opuesto da 0 al sumar.', '5 · 1/5 = 1 y −3 + 3 = 0.')],
    ['Errores comunes',
      mira(tablero, 'Los errores que más se cuelan al usar las propiedades.', { L: ['12 ÷ 3 ÷ 2 ≠ 12 ÷ (3 ÷ 2)', '3 · (4 + 5) ≠ 3 · 4 + 5', '0 no tiene recíproco', 'opuesto ≠ recíproco'], k: 0, t: '', r: '' }, [
        ['Mover paréntesis en una división: 12 ÷ 3 ÷ 2 = 2, pero 12 ÷ (3 ÷ 2) = 8.', { k: 1, t: 'la división no se agrupa', r: '2 ≠ 8' }],
        ['Repartir solo a una parte: 3 · (4 + 5) es 27, no 3 · 4 + 5 = 17.', { k: 2, t: 'reparte a todas', r: '27 ≠ 17' }],
        ['Buscarle recíproco al 0: no existe.', { k: 3, r: '0 · algo = 0' }],
        ['Confundir el opuesto con el recíproco: de 4, el opuesto es −4 y el recíproco 1/4.', { k: 4, t: 'opuesto y recíproco', r: '−4 y 1/4' }],
        ['Antes de usar un atajo, comprueba que la operación lo permite.', { t: 'comprueba', r: 'solo + y · conmutan' }],
        ['Truco: una resta se vuelve suma con el opuesto, y entonces sí se puede reordenar.', { t: 'restar = sumar el opuesto', r: '30 − 7 + 7 = 30 + (−7) + 7' }],
      ], 'La distributiva reparte a todas las partes; resta y división no se reordenan.', 200),
      caja('Corrige.', [{ tex: '$2 \\cdot (6 + 1)$', r: '14' }, { tex: '$\\text{recíproco de } 4$', r: '1/4' }],
        ['14', '1/4', '13', '−4'], 'El 2 multiplica al 6 y también al 1.', '2 · 6 + 2 · 1 = 14; 4 · 1/4 = 1.')],
    ['Ahora sí, un problema',
      caja('Lucía vende **25** cuadernos a **4 000** y **25** lapiceros a **2 000**. Con la distributiva:', [{ tex: '$25 \\cdot (4\\,000 + 2\\,000)$', r: '25 · 6 000' }, { tex: '$\\text{total}$', r: '150 000' }],
        ['25 · 6 000', '150 000', '100 000', '25 · 4 000'], 'Junta lo que cuesta un cuaderno y un lapicero, y multiplica una sola vez.', '25 · 6 000 = 150 000, lo mismo que 100 000 + 50 000.')],
  ], 'Las reglas del campo (orden, grupos, distributiva, neutros e inversos) son atajos seguros.');

  // ================================================================================== 5 · consecuencias de los axiomas
  xpLec('alg-12c', [
    ['Desde cero: dividir es multiplicar al revés',
      mira(carretilla, 'En la obra hay **15 bultos** de arena y la carretilla lleva una carga igual en cada viaje.', { T: 15, p: 0, t: '', r: '' }, [
        ['Con 5 bultos por viaje: 15 ÷ 5 = 3 viajes, porque 3 · 5 = 15.', { p: 5, t: 'carga de 5', r: '15 ÷ 5 = 3' }],
        ['Dividir pregunta: ¿qué número por 5 da 15? La división se comprueba multiplicando.', { r: 'comprobación: 3 · 5 = 15' }],
        ['Con 3 por viaje: 15 ÷ 3 = 5, porque 5 · 3 = 15.', { p: 3, t: 'carga de 3', r: '15 ÷ 3 = 5' }],
        ['Con 4 por viaje no sale justo: 15 ÷ 4 no da un número entero de viajes.', { p: 4, t: 'carga de 4', r: '15 ÷ 4 = 3.75' }],
        ['Y con 0 por viaje la carretilla va y vuelve vacía: nunca termina.', { p: 0, t: 'carga de 0', r: '15 ÷ 0 = ?' }],
        ['Ningún número de viajes multiplicado por 0 da 15: 15 ÷ 0 no existe.', { t: 'no hay respuesta', r: 'nada por 0 da 15' }],
      ], 'a ÷ b es el número que multiplicado por b da a. Por eso entre 0 no se divide.', 196),
      xpHaz('dibujo', 'Ahora hay **18** bultos. Elige la carga para hacer exactamente **3** viajes.', { dib: carretilla, v: { T: 18, p: 0, t: '', r: '' }, alto: 240,
        manijas: [sl('p', 0, 8, 'bultos por viaje')], metas: { p: 6 }, pista: '¿Qué número multiplicado por 3 da 18?' }, '18 ÷ 3 = 6 porque 6 · 3 = 18.')],
    ['Por qué no se divide entre cero',
      mira(tablero, 'Usemos la regla «dividir es multiplicar al revés» para ver **qué falla** con el cero.', { L: ['0 ÷ 6 = 0 porque 0 · 6 = 0', '6 ÷ 0 = ?  · 0 = 6', '0 ÷ 0 = ?  · 0 = 0', 'entre 0: sin resultado'], k: 0, t: '', r: '' }, [
        ['0 ÷ 6 sí existe: es 0, porque 0 · 6 = 0.', { k: 1, t: 'cero arriba: bien', r: '0 ÷ 6 = 0' }],
        ['6 ÷ 0 pediría un número que por 0 dé 6. Todo número por 0 da 0: no hay ninguno.', { k: 2, t: 'cero abajo', r: '6 ÷ 0 no existe' }],
        ['0 ÷ 0 tiene el problema contrario: cualquier número por 0 da 0.', { k: 3, r: '¿1? ¿5? ¿−8? todos sirven' }],
        ['Una división debe tener un solo resultado: por eso 0 ÷ 0 tampoco se define.', { t: 'un solo resultado', r: '0 ÷ 0 no se define' }],
        ['Resumen: el 0 puede ir arriba, nunca abajo.', { k: 4, t: 'la regla', r: 'abajo nunca 0' }],
        ['Una calculadora lo dice a su manera: muestra un error al dividir entre cero.', { t: 'en la calculadora', r: 'Error' }],
      ], 'Cero arriba da 0; cero abajo no tiene resultado (ni 6 ÷ 0 ni 0 ÷ 0).', 200),
      caja('¿Tiene resultado?', [{ tex: '$0 \\div 11$', r: '0' }, { tex: '$11 \\div 0$', r: 'no existe' }],
        ['0', 'no existe', '11', '1'], 'Busca el número que multiplicado por el de abajo da el de arriba.', '0 · 11 = 0; nada por 0 da 11.')],
    ['Por cero da cero',
      mira(tablero, 'Que todo número por 0 dé 0 no es un capricho: **sale** de las reglas del campo. Mira la prueba.', { L: ['a · 0 = a · (0 + 0)', '      = a · 0 + a · 0', 'quito a · 0 a cada lado', 'a · 0 = 0'], k: 0, t: '', r: '' }, [
        ['Como 0 + 0 = 0, podemos cambiar el 0 por 0 + 0.', { k: 1, t: 'neutro de la suma', r: '0 = 0 + 0' }],
        ['Repartimos la a: a · 0 + a · 0. Es la distributiva.', { k: 2, t: 'distributiva', r: 'a(b + c) = ab + ac' }],
        ['Quedó: a · 0 es igual a a · 0 + a · 0. Quitamos a · 0 de los dos lados.', { k: 3, t: 'cancelar', r: 'lo mismo de cada lado' }],
        ['Lo que queda es a · 0 = 0. ¡Demostrado con las reglas!', { k: 4, t: 'demostrado', r: 'a · 0 = 0' }],
        ['Las demás cosas que sabes de signos también salen de las reglas, como veremos.', { t: 'consecuencias', r: 'todo sale de los axiomas' }],
        ['Fíjate: no usamos ningún «porque sí», solo reglas que ya habíamos aceptado.', { t: 'sin trampas', r: 'solo axiomas' }],
      ], 'a · 0 = 0 sale del neutro de la suma, la distributiva y la cancelación.', 200),
      caja('¿Qué regla se usa?', [{ tex: '$0 = 0 + 0$', r: 'neutro de +' }, { tex: '$a(0 + 0) = a \\cdot 0 + a \\cdot 0$', r: 'distributiva' }],
        ['neutro de +', 'distributiva', 'conmutativa', 'neutro de ×'], 'Sumar 0 no cambia nada; repartir un factor es la distributiva.', 'Neutro de la suma y distributiva.')],
    ['Menos por menos',
      mira(recta, 'Multiplicar por **−1** es como un espejo en el cero: manda cada número al otro lado.', { lo: -6, hi: 6, a: 4, pa: 0, b: -4, pb: 0, s: 0, neg: 0, t: '', r: '' }, [
        ['El 4 está a la derecha del cero.', { pa: 1, t: 'el 4', r: '4' }],
        ['(−1) · 4 = −4: el espejo lo manda a la izquierda.', { pb: 1, s: 1, t: 'por −1: al otro lado', r: '(−1) · 4 = −4' }],
        ['Si al −4 lo multiplicamos otra vez por −1, vuelve a su lugar: (−1)(−4) = 4.', { a: -4, b: 4, t: 'otra vez por −1', r: '(−1) · (−4) = 4' }],
        ['La prueba con las reglas: (−1)·[1 + (−1)] = (−1)·0 = 0.', { s: 0, t: 'la prueba', r: '(−1)·[1 + (−1)] = 0' }],
        ['Repartiendo: −1 + (−1)(−1) = 0. Y lo que sumado a −1 da 0 es el 1.', { r: '(−1)(−1) = 1' }],
        ['Por eso menos por menos da más: lo exige la distributiva.', { a: 3, b: -3, s: 1, t: 'regla de signos', r: '(−a)(−b) = ab' }],
        ['Y −a quiere decir (−1) · a, así que la regla vale con cualquier pareja de números.', { a: -3, b: 3, t: '−a es (−1) · a', r: '(−a)(−b) = (−1)(−1)ab = ab' }],
      ], 'Por −1 cada número pasa al otro lado del 0; dos veces, vuelve. Así (−1)(−1) = 1.', 168),
      caja('Con el espejo:', [{ tex: '$(-1) \\cdot 6$', r: '−6' }, { tex: '$(-1)(-1)(-5)$', r: '−5' }],
        ['−6', '−5', '6', '5'], 'Cada factor −1 manda el número al otro lado del cero.', '(−1) · 6 = −6; dos espejos devuelven el −5 a donde estaba.')],
    ['Cancelar con cuidado',
      mira(balanza, 'En una balanza derecha, si quitas **lo mismo** de los dos platos, sigue derecha. Eso es cancelar.', { L: 0, R: 0, la: 'x + 3', lr: '9', t: '', r: '' }, [
        ['La balanza está derecha: x + 3 = 9.', { t: 'una igualdad', r: 'x + 3 = 9' }],
        ['Quitamos 3 de cada plato: x = 6. Sigue derecha.', { la: 'x', lr: '6', t: 'quitar 3 de cada lado', r: 'x = 6' }],
        ['Un sumando se puede cancelar siempre.', { t: 'sumandos: siempre', r: 'a + c = b + c ⇒ a = b' }],
        ['Un factor, solo si no es 0: 0 · 2 = 0 · 7, pero 2 no es 7.', { la: '0 · 2', lr: '0 · 7', t: 'factor 0: no', r: '0 · 2 = 0 · 7 y 2 ≠ 7' }],
        ['Cancelar un factor es dividir entre él, y entre 0 no se divide.', { t: 'cancelar = dividir', r: 'ac = bc, c ≠ 0 ⇒ a = b' }],
        ['Antes de cancelar un factor, pregúntate siempre: ¿puede valer cero?', { la: 'x · c', lr: 'y · c', t: '¿c puede ser 0?', r: 'si no, se cancela' }],
      ], 'Un sumando se cancela siempre; un factor, solo si no es cero.', 200),
      caja('¿Se puede cancelar?', [{ tex: '$x + 8 = 11 + 8$', r: 'sí' }, { tex: '$x \\cdot 0 = 4 \\cdot 0$', r: 'no' }],
        ['sí', 'no', 'sí', 'no'], 'Los sumandos se cancelan siempre; los factores, solo si no son cero.', 'x = 11; pero x · 0 = 4 · 0 vale para cualquier x.')],
    ['Errores comunes',
      mira(tablero, 'Tres trampas con el cero y los signos.', { L: ['5 ÷ 0 = 0   ✗', '0 ÷ 0 = 1   ✗', '(−2)² = −4   ✗', 'x · 0 = 3 · 0 ⇒ x = 3   ✗'], k: 0, t: '', r: '' }, [
        ['Decir que 5 ÷ 0 es 0: entonces 0 · 0 daría 5, y no.', { k: 1, t: 'entre 0', r: '5 ÷ 0 no existe' }],
        ['Decir que 0 ÷ 0 = 1: cualquier número serviría, así que no se define.', { k: 2, r: '0 ÷ 0 no se define' }],
        ['Escribir (−2)² = −4: menos por menos da más, (−2)(−2) = 4.', { k: 3, t: 'signos', r: '(−2)² = 4' }],
        ['Cancelar un cero: x · 0 = 3 · 0 es cierto para cualquier x.', { k: 4, t: 'cancelar un 0', r: 'no dice nada de x' }],
        ['Si dudas, vuelve a la regla: dividir es multiplicar al revés.', { t: 'la brújula', r: 'a ÷ b = c ⇔ c · b = a' }],
        ['Otra trampa: −3² es −9, porque el cuadrado va solo sobre el 3; en cambio (−3)² es 9.', { t: 'paréntesis', r: '−3² = −9 y (−3)² = 9' }],
      ], 'El 0 nunca va abajo, (−a)² es positivo y no se cancela un factor 0.', 200),
      caja('Corrige.', [{ tex: '$(-3)^2$', r: '9' }, { tex: '$0 \\div 0$', r: 'no se define' }],
        ['9', 'no se define', '−9', '1'], 'Menos por menos da más. Con 0 ÷ 0 cualquier número serviría.', '(−3)(−3) = 9; 0 ÷ 0 no tiene un solo resultado.')],
    ['Ahora sí, un problema',
      caja('Una app calcula el precio por persona como $\\text{total} \\div (\\text{personas} - 2)$. Con **6** personas y **48 000** pesos:', [{ tex: '$\\text{precio por persona}$', r: '12 000' }, { tex: '$\\text{personas que dañan la app}$', r: '2' }],
        ['12 000', '2', '8 000', '0', '6'], 'Calcula lo de abajo primero. La app falla cuando lo de abajo da 0.', '48 000 ÷ 4 = 12 000; con 2 personas abajo queda 0 y no hay resultado.')],
  ], 'Restar, dividir y los signos salen de los axiomas: entre 0 no se divide y menos por menos da más.');

  // ================================================================================== 6 · orden y valor absoluto
  const VIA = { lo: 0, hi: 50, a: 10, b: 40, ca: 1, cb: 1, inf: 0, t: '', r: '' };
  xpLec('alg-12d', [
    ['Desde cero: comparar en la recta',
      mira(recta, 'En el colegio de Simón miden la temperatura de varias ciudades. ¿Cuál es **menor**? La recta lo decide.', { lo: -6, hi: 6, a: -5, pa: 0, b: 2, pb: 0, s: 0, neg: 0, t: '', r: '' }, [
        ['−5 queda a la izquierda de 2: se escribe −5 < 2.', { pa: 1, pb: 1, t: 'a la izquierda, menor', r: '−5 < 2' }],
        ['a < b quiere decir que b − a es positivo: 2 − (−5) = 7.', { s: 1, r: '2 − (−5) = 7 > 0' }],
        ['Entre negativos también manda la recta: −1 es mayor que −3.', { a: -3, b: -1, t: 'entre negativos', r: '−3 < −1' }],
        ['≤ quiere decir «menor o igual»: 4 ≤ 4 es cierto, pero 4 < 4 no.', { a: 4, b: 4, s: 0, pb: 0, t: 'menor o igual', r: '4 ≤ 4' }],
        ['Dados dos números distintos, siempre uno es menor que el otro.', { a: -2, b: 5, pb: 1, s: 1, t: 'tricotomía', r: 'a < b, a = b o a > b' }],
        ['Así se ordena cualquier lista de números: de izquierda a derecha en la recta.', { a: -4, b: 3, t: 'ordenar', r: '−4 < −1 < 0 < 3' }],
      ], 'a < b: a queda a la izquierda de b en la recta, es decir, b − a es positivo.', 168),
      caja('Pon el signo.', [{ tex: '$-8 \\;\\square\\; -3$', r: '<' }, { tex: '$0 \\;\\square\\; -1$', r: '>' }],
        ['<', '>', '=', '<'], 'Ubícalos en la recta: el de la izquierda es el menor.', '−8 < −3 y 0 > −1.')],
    ['Las reglas de la balanza',
      mira(balanza, 'Una desigualdad es como una **balanza inclinada**: baja el plato del número mayor.', { L: -2, R: 5, la: '−2', lr: '5', t: '', r: '' }, [
        ['−2 < 5: baja el plato del 5.', { t: '−2 < 5', r: 'baja el mayor' }],
        ['Sumamos 3 a cada lado: 1 < 8. La balanza sigue igual de inclinada.', { L: 1, R: 8, la: '1', lr: '8', t: 'sumar 3', r: '1 < 8' }],
        ['Multiplicamos por 2, un positivo: 2 < 16. Sigue igual.', { L: 2, R: 16, la: '2', lr: '16', t: 'por 2', r: '2 < 16' }],
        ['Ahora por −1: −2 y −16. ¡La balanza se voltea!', { L: -2, R: -16, la: '−2', lr: '−16', t: 'por −1', r: '−2 > −16' }],
        ['Por un negativo el orden se invierte: el que era menor pasa a ser mayor.', { t: 'se voltea', r: 'a < b y c < 0 ⇒ ac > bc' }],
        ['Con dividir pasa igual: entre un positivo se conserva y entre un negativo se voltea.', { t: 'dividir también', r: '÷ (−2) voltea el signo' }],
        ['Restar es sumar el opuesto: por eso restar tampoco voltea nada.', { t: 'restar', r: 'restar no voltea' }],
      ], 'Sumar o multiplicar por un positivo conserva el orden; por un negativo, lo voltea.', 200),
      caja('¿Qué signo queda?', [{ tex: '$3 < 7 \\;\\text{por}\\; -2: \\; -6 \\;\\square\\; -14$', r: '>' }, { tex: '$3 < 7 \\;\\text{sumar}\\; -10: \\; -7 \\;\\square\\; -3$', r: '<' }],
        ['>', '<', '=', '>'], 'Solo multiplicar o dividir por un negativo voltea el signo.', '−6 > −14 (se voltea); −7 < −3 (no se voltea).')],
    ['Despejar con cuidado',
      mira(tablero, 'Despejar una desigualdad es como una ecuación, con **una** diferencia: el signo puede voltearse.', { L: ['−3x + 2 > 14', '−3x > 12', 'x < −4   (se voltea)', 'cumplen: −5, −6, …'], k: 0, t: '', r: '' }, [
        ['Empezamos con −3x + 2 > 14.', { k: 1, t: 'la desigualdad', r: '−3x + 2 > 14' }],
        ['Restamos 2 a cada lado: −3x > 12. Restar no voltea nada.', { k: 2, t: 'restar 2', r: '−3x > 12' }],
        ['Dividimos entre −3: el signo se voltea. x < −4.', { k: 3, t: 'dividir entre −3', r: 'x < −4' }],
        ['Comprobamos con x = −5: −3(−5) + 2 = 17, y 17 > 14. Sí cumple.', { k: 4, t: 'comprobar', r: '17 > 14' }],
        ['Con x = −4 da 14 > 14, falso: el borde no entra.', { t: 'el borde', r: '−4 no cumple' }],
        ['Otra ruta sin dividir entre negativo: pasa el término con x al otro lado.', { t: 'otra ruta', r: '2 − 14 > 3x ⇒ −4 > x' }],
        ['Y con ≤ o ≥ el igual se conserva al voltear: el ≤ pasa a ser ≥.', { t: 'el igual se queda', r: '−x ≤ 2 ⇒ x ≥ −2' }],
      ], 'Al dividir o multiplicar por un negativo, el signo se voltea. Comprueba con un número.', 200),
      caja('Despeja $-2x \\le 10$.', [{ tex: '$x \\;\\square\\; -5$', r: '≥' }, { tex: '$\\text{¿cumple } x = -5?$', r: 'sí' }],
        ['≥', 'sí', '≤', 'no'], 'Al dividir entre −2, voltea el signo. El igual se conserva.', 'x ≥ −5; con −5 queda 10 ≤ 10, cierto.')],
    ['Intervalos: tramos de carretera',
      mira(via, 'En la vía a la costa anuncian una **obra**. Un tramo de la recta se escribe como **intervalo**.', VIA, [
        ['La obra va del km 10 al km 40, incluidos los dos: [10, 40].', { t: 'del 10 al 40, incluidos', r: '[10, 40]' }],
        ['Corchete: el extremo cuenta. Bolita rellena en el dibujo.', { r: '10 ≤ x ≤ 40' }],
        ['Si el km 40 no está incluido, se usa paréntesis: [10, 40).', { cb: 0, t: 'el 40 no cuenta', r: '[10, 40) · 10 ≤ x < 40' }],
        ['Si no tiene fin hacia la derecha: [10, ∞). Al infinito siempre va paréntesis.', { cb: 0, inf: 1, t: 'sin fin', r: '[10, ∞) · x ≥ 10' }],
        ['Hacia la izquierda: (−∞, 25] son todos los x ≤ 25.', { inf: 2, b: 25, cb: 1, t: 'desde siempre hasta 25', r: '(−∞, 25] · x ≤ 25' }],
        ['Un intervalo es otra forma de escribir una desigualdad: [10, 40) es 10 ≤ x < 40.', { inf: 0, a: 10, b: 40, ca: 1, cb: 0, t: 'dos formas de decirlo', r: '[10, 40) ⇔ 10 ≤ x < 40' }],
      ], 'Corchete: el extremo cuenta. Paréntesis: no cuenta, y siempre en el infinito.', 184),
      xpHaz('dibujo', 'Arma el tramo **(15, 35]**: arrastra los extremos.', { dib: via, v: { ...VIA, a: 5, b: 45, ca: 0, cb: 1 }, alto: 280,
        manijas: [sl('a', 0, 50, 'comienzo'), sl('b', 0, 50, 'final')], metas: { a: 15, b: 35 }, pista: 'El primer número es el comienzo y el segundo el final.' }, '(15, 35]: de 15 a 35, sin el 15 y con el 35.')],
    ['Distancia y tolerancia',
      mira(control, 'En una fábrica de **varillas** de 50 cm, se aceptan las que miden a lo sumo **2** cm más o menos.', { c: 50, tol: 2, x: 50, t: '', r: '' }, [
        ['|a − b| es la distancia entre a y b, sin importar cuál es mayor.', { t: 'distancia', r: '|a − b|' }],
        ['Una varilla de 49 está a |49 − 50| = 1 del ideal: se acepta.', { x: 49, t: 'mide 49', r: '|49 − 50| = 1 ≤ 2' }],
        ['Una de 52.5 está a 2.5: se rechaza.', { x: 52.5, t: 'mide 52.5', r: '|52.5 − 50| = 2.5 > 2' }],
        ['Las aceptadas cumplen |x − 50| ≤ 2: de 48 a 52.', { x: 51.5, t: 'el tramo aceptado', r: '|x − 50| ≤ 2 · [48, 52]' }],
        ['Al revés: el tramo de 48 a 52 tiene centro 50 y radio 2.', { x: 48, t: 'centro y radio', r: 'centro 50, radio 2' }],
        ['También sirve con puntos de la recta: la distancia de −2 a 5 es |−2 − 5| = 7.', { t: 'distancia en la recta', r: '|−2 − 5| = 7' }],
      ], '|x − c| ≤ t: los x a lo sumo a t de c, es decir, el tramo [c − t, c + t].', 194),
      caja('Una nevera debe estar a **4 °C** con un error de **1** grado como máximo.', [{ tex: '$\\text{mínima}$', r: '3' }, { tex: '$\\text{máxima}$', r: '5' }],
        ['3', '5', '4', '1', '6'], 'Al centro réstale y súmale el error.', '|x − 4| ≤ 1: de 3 a 5 grados.')],
    ['Errores comunes',
      mira(balanza, 'Los descuidos que más se ven con desigualdades y valor absoluto.', { L: 3, R: 1, la: '3', lr: '1', t: '', r: '' }, [
        ['Olvidar voltear el signo al multiplicar por un negativo.', { t: '3 > 1 por −1', r: '−3 < −1, no −3 > −1' }],
        ['Voltearlo al sumar un negativo: 3 > 1 y 3 − 5 > 1 − 5, sin voltear.', { L: -2, R: -4, la: '−2', lr: '−4', t: 'sumar −5', r: '−2 > −4' }],
        ['Poner corchete en el infinito: [3, ∞] está mal; va (3, ∞) o [3, ∞).', { t: 'el infinito', r: 'siempre paréntesis' }],
        ['Creer que |x − 5| es x − 5: |2 − 5| = 3, no −3.', { t: 'valor absoluto', r: '|2 − 5| = 3' }],
        ['Y olvidar que la distancia se cuenta hacia los dos lados del centro.', { t: 'dos lados', r: 'c − t y c + t' }],
        ['Ni olvidar que |x| ≤ 3 son los números de −3 a 3, no solo los de 0 a 3.', { t: '|x| ≤ 3', r: '[−3, 3]' }],
      ], 'Voltea solo con negativos al multiplicar o dividir; al infinito, paréntesis; la distancia es positiva.', 200),
      caja('Corrige.', [{ tex: '$|3 - 10|$', r: '7' }, { tex: '$x \\ge 2 \\text{ como intervalo}$', r: '[2, ∞)' }],
        ['7', '[2, ∞)', '−7', '[2, ∞]'], 'La distancia nunca es negativa. Al infinito va paréntesis.', '|3 − 10| = 7 y x ≥ 2 es [2, ∞).')],
    ['Ahora sí, un problema',
      caja('Una ruta de bus cobra igual si el viaje dura entre **20** y **40** minutos. Escríbelo como distancia: $|x - c| \\le t$.', [{ tex: '$c$', r: '30' }, { tex: '$t$', r: '10' }],
        ['30', '10', '20', '40', '60'], 'El centro está en la mitad de 20 y 40.', 'Centro 30 y radio 10: |x − 30| ≤ 10.')],
  ], 'El orden sigue reglas de balanza; los intervalos son tramos y |x − c| ≤ t una tolerancia.');

  const reparte = (id, practica) => { EXPLORA[id].practica = practica; };
  reparte('alg-11', {
    'Restar a veces se sale': ['rr-hasta-donde', 'rr-contraejemplos'], 'Nacen los enteros': ['rr-tabla-posiciones', 'rr-borde-recta'],
    'Qué se queda adentro': ['rr-donde-cae', 'rr-cerradura'], 'Vecinos sin nada en medio': ['rr-entre-enteros'], 'Ahora sí, un problema': ['rr-tiro-frontera'],
  });
  reparte('alg-11b', {
    'Desde cero: repartir arepas': ['rr-reparte-panelas'], 'Cocientes de enteros': ['rr-cazar-racionales'], 'Siempre cabe otro': ['rr-lupa-mitad', 'rr-entre-dos'],
    'Termina o se repite': ['rr-acaba-repite'], 'De periódico a fracción': ['rr-generatriz-pura'], 'Período que no empieza enseguida': ['rr-generatriz-mixta'],
    'Ahora sí, un problema': ['rr-tiro-restos'],
  });
  reparte('alg-11c', {
    'Desde cero: la diagonal de una baldosa': ['rr-baldosa-diagonal'], '√2 no es una fracción': ['rr-irracionales'], 'Acorralar una raíz': ['rr-acota-raiz'],
    'La regla del carpintero': ['rr-regla-carpintero'], 'π, la vuelta de la rueda': ['rr-rueda-pi'], 'Los reales: la recta llena': ['rr-clasifica'],
    'Errores comunes': ['rr-casa-numero'], 'Ahora sí, un problema': ['rr-tiro-raiz'],
  });
  reparte('alg-12b', {
    'Desde cero: atajos de cálculo mental': ['rr-pareja-redonda'], 'El orden y los grupos': ['rr-cambia-orden'], 'Repartir: la distributiva': ['rr-rectangulo-parte', 'rr-combo-tienda'],
    'Casi un número redondo': ['rr-casi-cien'], 'Neutros e inversos': ['rr-foto-deshace'], 'Errores comunes': ['rr-nombra-propiedad'], 'Ahora sí, un problema': ['rr-tiro-hueco'],
  });
  reparte('alg-12c', {
    'Desde cero: dividir es multiplicar al revés': ['rr-viajes'], 'Por qué no se divide entre cero': ['rr-tiene-sentido'], 'Por cero da cero': ['rr-prueba-cero'],
    'Menos por menos': ['rr-prueba-menos', 'rr-esquina-doble'], 'Cancelar con cuidado': ['rr-balanza-cancela', 'rr-cancela-mal'], 'Ahora sí, un problema': ['rr-tiro-prohibido'],
  });
  reparte('alg-12d', {
    'Las reglas de la balanza': ['rr-signo-tras', 'rr-balanza-voltea'], 'Despejar con cuidado': ['rr-cumplen'], 'Intervalos: tramos de carretera': ['rr-tramo-carretera', 'rr-intervalo-lee'],
    'Distancia y tolerancia': ['rr-calibrador', 'rr-centro-radio'], 'Ahora sí, un problema': ['rr-tiro-bascula'],
  });
}
