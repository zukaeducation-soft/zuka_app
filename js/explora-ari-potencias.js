// Aritmética · «Potenciación y radicación» (spec 2026-12-03-aritmetica-revision): la explicación de cada lección, desde
// cero, con los ejercicios intercalados (`practica`). Reemplaza las de js/explora-alg-mundos-3-5.js (se cargan antes).
// Ejemplos propios: no repiten los de los ejercicios ni los del gimnasio.
{
  const N = x => Math.round(x);
  const cl = x => Math.min(1, Math.max(0, x || 0));
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
  const sup = n => String(n).split('').map(c => SUP[c] || c).join('');
  const val = (b, e) => (e >= 0 ? `${b ** e}` : `1/${b ** -e}`);
  const primos = n => { const f = []; let m = n; for (let d = 2; d * d <= m; d++) while (m % d === 0) { f.push(d); m /= d; } if (m > 1) f.push(m); return f; };
  const pie = (K, v, y) => K.t(170, 22, v.t || '', 'ta') + K.t(170, y, v.r || '', 'b');
  const lado = (K, v) => K.t(255, 64, v.t || '', 'ta') + K.t(255, 104, v.r || '', 'b');
  const ficha = (K, x, y, t, cls = 'fc', r = 11) => K.c(x, y, r, cls) + K.t(x, y + 4, t, 's');
  const radical = (K, x0, x1, y, h) => K.pl([[x0 - 18, y + h * 0.55], [x0 - 12, y + h * 0.45], [x0 - 6, y + h], [x0, y], [x1, y]], 'gr');

  // La hoja que se dobla. v { n: dobleces, abre: 0 doblada · 1 abierta, t, r }
  const hoja = (v, K) => {
    const n = N(v.n), a = cl(v.abre), cols = 2 ** Math.ceil(n / 2), filas = 2 ** Math.floor(n / 2), x0 = 50, y0 = 36, W = 240, H = 110, w = W / cols, h = H / filas;
    let s = pie(K, v, 172) + K.r(x0, y0, W, H, 'fn d', 4) + K.r(x0, y0, w + (W - w) * a, h + (H - h) * a, 'fa', 2);
    let g = '';
    for (let i = 1; i < cols; i++) g += K.l(x0 + i * w, y0, x0 + i * w, y0 + H, 'lm');
    for (let i = 1; i < filas; i++) g += K.l(x0, y0 + i * h, x0 + W, y0 + i * h, 'lm');
    s += K.f(a, g);
    if (a < 0.5) for (const i of rango(Math.min(2 ** n, 16))) s += K.l(x0 + 3, y0 + h + 4 + i * 2.2, x0 + w - 3, y0 + h + 4 + i * 2.2, 'lm');
    return s;
  };
  // Cajas dentro de cajas. v { k: cuántas en cada nivel, niv: 1, 2 o 3 niveles, t, r }
  const cajas = (v, K) => {
    const k = Math.max(1, N(v.k)), bw = Math.min(70, 300 / k - 8), niv = v.niv || 1;
    let h = pie(K, v, 176);
    for (const i of rango(k)) {
      const x = 170 + (i - (k - 1) / 2) * (bw + 8) - bw / 2;
      h += K.r(x, 40, bw, 112, 'fn gr', 6);
      for (const j of rango(k)) {
        const y = 46 + j * (100 / k), hh = 100 / k - 6;
        h += K.f(niv - 1, K.r(x + 6, y, bw - 12, hh, 'fc', 4));
        for (const q of rango(k)) h += K.f(niv - 2, K.c(x + 6 + (q + 0.5) * (bw - 12) / k, y + hh / 2, Math.min(6, (bw - 12) / k / 2 - 1), 'fa'));
      }
    }
    return h;
  };
  // Baldosas en cuadrado y, si c > 0, un cubo de s × s × c. v { s, c, t, r }
  const baldosas = (v, K) => {
    const s = Math.max(1, N(v.s)), c = N(v.c || 0), S = Math.min(110, s * 24), u = S / s, x0 = c > 0 ? 30 : 170 - S / 2, y0 = 40 + (110 - S) / 2;
    let h = pie(K, v, 178) + K.r(x0, y0, S, S, 'fa', 2);
    for (let i = 1; i < s; i++) h += K.l(x0 + i * u, y0, x0 + i * u, y0 + S, 'lr') + K.l(x0, y0 + i * u, x0 + S, y0 + i * u, 'lr');
    if (c > 0) h += K.caja([255, 152], Math.min(14, 104 / (0.8 * s + c)), s, s, c, 'fg', true);
    return h;
  };
  // Factores en fila, con o sin signo. v { n, neg (1 = base negativa entre paréntesis), fuera (1 = menos afuera), k (multiplicados), b, t, r }
  const signos = (v, K) => {
    const n = N(v.n), k = N(v.k), neg = N(v.neg), b = N(v.b) || 2, w = Math.min(64, 280 / Math.max(n, 1));
    let h = pie(K, v, 164);
    const X = i => 170 + (i - (n - 1) / 2) * w;
    for (const i of rango(n)) h += K.r(X(i) - w / 2 + 3, 56, w - 6, 34, neg ? 'ff' : 'fa', 6) + K.t(X(i), 78, neg ? `(−${b})` : `${b}`, 's');
    if (N(v.fuera) && n) h += K.t(X(0) - w / 2 - 12, 80, '−', 'B tf');
    if (neg) {
      for (let i = 0; i + 1 < Math.min(k, n); i += 2) h += K.pl([[X(i), 96], [X(i), 104], [X(i + 1), 104], [X(i + 1), 96]], 'lo') + K.t((X(i) + X(i + 1)) / 2, 124, '+', 'b to');
      if (k >= n && n % 2) h += K.t(X(n - 1), 124, '−', 'b tf');
    }
    return h;
  };
  // Escalera de potencias. v { b, hi, lo, k: escalón marcado, ver: desde qué exponente se ven los valores, t, r }
  const escalera = (v, K) => {
    const b = N(v.b), hi = N(v.hi), lo = N(v.lo), n = hi - lo + 1, w = 300 / n, Y = i => 46 + i * 12, k = N(v.k), ver = N(v.ver);
    let h = pie(K, v, 180);
    for (const i of rango(n)) {
      const e = hi - i, x = 20 + i * w;
      h += K.r(x, Y(i), w - 1, 156 - Y(i), e === k ? 'fn gr' : 'fc', 3) + K.t(x + w / 2, Y(i) + 13, `${b}${sup(e)}`, 's');
      h += K.t(x + w / 2, Y(i) - 4, e >= ver ? val(b, e) : '?', e === k ? 's ta' : e >= ver ? 's' : 's tm');
    }
    h += K.pl(rango(n).map(i => [20 + (i + 0.5) * w, Y(i) - 18]), 'lm');
    const i = hi - k;
    if (i >= 0 && i < n - 1) h += K.ar(20 + (i + 0.6) * w, 164, 20 + (i + 1.4) * w, 164, 'lo');
    return h;
  };
  // Árbol que se ramifica. v { k: ramas por nudo, n: niveles (puede ser fraccionario mientras crece), t, r }
  const arbol = (v, K) => {
    const k = Math.max(1, N(v.k)), L = Math.max(0, v.n || 0), Y = l => 158 - l * 22, X = (l, i) => 20 + (i + 0.5) * 300 / k ** l;
    let h = pie(K, v, 184) + K.l(20, 160, 320, 160, 'lm') + K.c(170, 158, 4, 'fk');
    for (let l = 1; l <= Math.ceil(L); l++) {
      const q = Math.min(1, L - (l - 1));
      for (const i of rango(k ** l)) {
        const a = [X(l - 1, Math.floor(i / k)), Y(l - 1)], b = [X(l, i), Y(l)];
        h += K.l(a[0], a[1], a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, 'lg');
      }
    }
    const f = Math.floor(L);
    if (f >= 1 && k ** f <= 81) for (const i of rango(k ** f)) h += K.c(X(f, i), Y(f) - 3, Math.min(4, 120 / k ** f), 'fa');
    return h;
  };
  // Filas de factores: producto (q = 0) o cociente con tachones (q = 1). v { a, c, q, tacha, b, t, r }
  const tren = (v, K) => {
    const a = N(v.a), c = N(v.c), b = v.b ?? 3;
    let h = pie(K, v, 170);
    if (!N(v.q)) {
      const T = a + c, u = Math.min(32, 300 / Math.max(T, 1)), x0 = 170 - T * u / 2;
      h += K.l(10, 120, 330, 120, 'lm');
      for (const i of rango(T)) h += K.r(x0 + i * u + 1, 72, u - 2, 34, i < a ? 'fa' : 'fg', 5) + K.t(x0 + (i + 0.5) * u, 94, b, 's') + K.c(x0 + (i + 0.3) * u, 113, 4, 'fk') + K.c(x0 + (i + 0.7) * u, 113, 4, 'fk') + (i ? K.l(x0 + i * u - 2, 100, x0 + i * u + 2, 100, 'gr') : '');
      if (a) h += K.t(x0 + a * u / 2, 62, `${b}${sup(a)}`, 's ta');
      if (c) h += K.t(x0 + (a + c / 2) * u, 62, `${b}${sup(c)}`, 's tg');
      return h;
    }
    const u = 30, M = Math.max(a, c, 1), x0 = 170 - M * u / 2;
    h += K.l(x0 - 6, 96, x0 + M * u + 6, 96, 'gr');
    for (const i of rango(a)) h += K.r(x0 + i * u + 2, 58, u - 4, 32, 'fa', 5) + K.t(x0 + (i + 0.5) * u, 79, b, 's');
    for (const i of rango(c)) h += K.r(x0 + i * u + 2, 102, u - 4, 32, 'fg', 5) + K.t(x0 + (i + 0.5) * u, 123, b, 's');
    let x = '';
    for (const i of rango(Math.min(a, c))) x += K.l(x0 + i * u + 2, 138, x0 + i * u + u - 2, 54, 'lf gr');
    return h + K.f(cl(v.tacha), x);
  };
  // Paquetes: c cajas de a factores b; la caja dice `et` o bᵃ. v { c, a, b, abre, et, t, r }
  const paq = (v, K) => {
    const c = Math.max(1, N(v.c)), a = N(v.a), ab = cl(v.abre), bw = Math.min(70, 300 / c - 8);
    let h = pie(K, v, 168);
    for (const i of rango(c)) {
      const x = 170 + (i - (c - 1) / 2) * (bw + 8) - bw / 2, cu = Math.min(20, (bw - 6) / Math.min(Math.max(a, 1), 3));
      h += K.r(x, 50, bw, 80, 'fn gr', 6) + K.f(1 - ab * 2, K.t(x + bw / 2, 96, v.et || `${v.b}${sup(a)}`, 'b'));
      for (const j of rango(a)) h += K.f(ab * 2 - 1, ficha(K, x + 3 + (bw - 6 - cu * Math.min(a, 3)) / 2 + cu * (j % 3 + 0.5), 66 + Math.floor(j / 3) * 24, v.b, 'fa', Math.min(9, cu / 2 - 0.5)));
    }
    return h;
  };
  // El exponente reparte: n copias de (num · l) se reacomodan. v { n, num, l, f, t, r }
  const grupos = (v, K) => {
    const n = Math.max(1, N(v.n)), f = cl(v.f), W = 96, x0 = 170 - n * W / 2;
    let h = pie(K, v, 178);
    for (const i of rango(n)) {
      const gx = x0 + i * W, y = 66 + 54 * f;
      h += K.f(1 - f, K.r(gx + 6, 44, W - 12, 44, 'fn gr', 8));
      h += ficha(K, gx + 30 + (60 + i * 34 - gx - 30) * f, y, v.num, 'fa', 13) + ficha(K, gx + 66 + (204 + i * 34 - gx - 66) * f, y, v.l, 'fg', 13);
    }
    return h + K.f(f, K.t(60 + (n - 1) * 17, 154, `${v.num}${sup(n)}`, 's ta') + K.t(204 + (n - 1) * 17, 154, `${v.l}${sup(n)}`, 's tg'));
  };
  // (a + b)² como cuadrado de baldosas. v { a, b, rej, rect, t, r }
  const binomio = (v, K) => {
    const a = Math.max(1, N(v.a)), b = Math.max(1, N(v.b)), n = a + b, S = 140, u = S / n, x0 = 24, y0 = 34, A = a * u, re = cl(v.rect);
    let h = K.r(x0, y0, A, A, 'fa', 2) + K.r(x0 + A, y0 + A, S - A, S - A, 'fg', 2) + K.r(x0 + A, y0, S - A, A, 'fc', 2) + K.r(x0, y0 + A, A, S - A, 'fc', 2);
    h += K.f(re, K.r(x0 + A, y0, S - A, A, 'fk', 2) + K.r(x0, y0 + A, A, S - A, 'fk', 2) + K.t(x0 + A + (S - A) / 2, y0 + A / 2 + 5, a * b, 's') + K.t(x0 + A / 2, y0 + A + (S - A) / 2 + 5, a * b, 's'));
    let g = '';
    for (let i = 1; i < n; i++) g += K.l(x0 + i * u, y0, x0 + i * u, y0 + S, 'lr') + K.l(x0, y0 + i * u, x0 + S, y0 + i * u, 'lr');
    return h + K.f(cl(v.rej), g) + K.t(x0 + A / 2, y0 + A / 2 + 5, a * a, 's') + K.t(x0 + A + (S - A) / 2, y0 + A + (S - A) / 2 + 5, b * b, 's') + lado(K, v);
  };
  // Torre de factores, con los de arriba tachados. v { n, x: tachados, g: tamaño de cada grupo de color, t, r }
  const torre = (v, K) => {
    const n = Math.max(0, v.n || 0), x = N(v.x || 0), u = Math.min(9, 130 / Math.max(n, 12)), g = v.g || 1;
    let h = K.l(60, 164, 200, 164, 'lm');
    for (const i of rango(Math.ceil(n))) {
      const tach = i >= N(n) - x;
      h += K.f(Math.min(1, n - i), K.r(100, 164 - (i + 1) * u, 60, u - 1.5, tach ? 'fc' : Math.floor(i / g) % 2 ? 'fg' : 'fa', 2) + (tach ? K.l(94, 164 - (i + 0.5) * u, 166, 164 - (i + 0.5) * u, 'lf') : ''));
    }
    return h + lado(K, v);
  };
  // El lote cuadrado. v { s: lado, rej, m: lado más grande del dibujo, t, r }
  const lote = (v, K) => {
    const s = Math.max(0, v.s || 0), u = 130 / (v.m || 10), L = s * u, x0 = 30, y0 = 30;
    let h = K.r(x0, y0, L, L, 'fg', 2) + K.r(x0, y0, L, L, 'fn d', 2), g = '';
    for (let i = 1; i < N(s); i++) g += K.l(x0 + i * u, y0, x0 + i * u, y0 + L, 'lr') + K.l(x0, y0 + i * u, x0 + L, y0 + i * u, 'lr');
    if (s >= 0.5) h += K.t(x0 + L / 2, y0 + L + 16, `${N(s)} m`, 's');
    return h + K.f(cl(v.rej), g) + lado(K, v);
  };
  // La recta con los cuadrados perfectos encima. v { hi, k: tramo marcado (−1 ninguno), sq, n, pt, t, r }
  const recta = (v, K) => {
    const hi = N(v.hi) || 10, u = 280 / hi, X = x => 30 + x * u, k = N(v.k);
    let h = pie(K, v, 172) + K.l(22, 96, 318, 96, 'gr');
    for (let i = 0; i <= hi; i++) h += K.l(X(i), 88, X(i), 104, '') + K.t(X(i), 122, i, 's');
    if (k >= 0) h += K.r(X(k), 82, u, 28, 'fn gr', 6);
    h += K.f(cl(v.sq), rango(hi + 1).map(i => K.t(X(i), 74, i * i, 's tm')).join(''));
    if (v.n) h += K.f(cl(v.pt), K.c(X(Math.sqrt(v.n)), 96, 5, 'fo') + K.t(X(Math.sqrt(v.n)), 144, `√${v.n}`, 's to'));
    return h;
  };
  // Ladrillos de largo √rad y una viga de √n. v { rad, k, n, esc: píxeles por unidad, t, r }
  const ladr = (v, K) => {
    const r = N(v.rad), k = Math.max(0, v.k || 0), sc = v.esc || 40, w = Math.sqrt(r) * sc;
    let h = pie(K, v, 168) + K.l(20, 48, 320, 48, 'lm');
    for (let i = 0; i <= Math.min(Math.ceil(k), 300 / w); i++) h += K.l(20 + i * w, 42, 20 + i * w, 52, 'lm');
    for (const i of rango(Math.ceil(k))) h += K.f(Math.min(1, k - i), K.r(20 + i * w + 1, 56, w - 2, 28, i % 2 ? 'fa' : 'fg', 3) + (w > 26 ? K.t(20 + (i + 0.5) * w, 75, `√${r}`, 's') : ''));
    if (v.n >= 1) h += K.r(20, 102, Math.sqrt(v.n) * sc, 24, 'fk', 3) + K.t(26, 119, `√${N(v.n)}`, 's', 'start');
    return h;
  };
  // Factores primos dentro de la raíz; las parejas salen. v { n, sale, t, r }
  const rad = (v, K) => {
    const n = N(v.n), f = primos(n), s = cl(v.sale), items = [];
    for (let i = 0; i < f.length;) { if (f[i] === f[i + 1]) { items.push([f[i], true]); i += 2; } else { items.push([f[i], false]); i++; } }
    let h = pie(K, v, 166) + radical(K, 110, 320, 56, 46), x = 128, o = 0;
    for (const [q, par] of items) {
      if (par) { const ox = 40 + o++ * 30; h += ficha(K, x + (ox - x) * s, 80 - Math.sin(Math.PI * s) * 24, q, 'fa') + K.f(1 - s, ficha(K, x + 26, 80, q, 'fa')); x += 60; }
      else { h += ficha(K, x, 80, q, 'fg'); x += 34; }
    }
    return h;
  };
  // Rectángulo de √p por √q y el cuadrado de la misma área. v { p, q, f, lp, lq, t, r }
  const rect = (v, K) => {
    const sc = 30, W = Math.sqrt(v.q) * sc, H = Math.sqrt(v.p) * sc, f = cl(v.f), S = Math.sqrt(v.p * v.q) * 22;
    let h = pie(K, v, 182) + K.r(50, 50, W, H, 'fa', 2) + K.t(50 + W / 2, 44, v.lq || `√${N(v.q)}`, 's ta') + K.t(44, 50 + H / 2 + 4, v.lp || `√${N(v.p)}`, 's tg', 'end');
    h += K.l(50, 58 + H, 50 + W, 58 + H, 'lm') + K.l(50, 54 + H, 50, 62 + H, 'lm') + K.l(50 + W, 54 + H, 50 + W, 62 + H, 'lm') + K.l(50, 50 + H, 50 + W, 50, 'lr');
    return h + K.f(f, K.ar(56 + W, 50 + H / 2, 194, 50 + S / 2, 'lo') + K.r(200, 50, S, S, 'fg', 2) + K.t(200 + S / 2, 44, 'misma área', 's tm'));
  };
  // El conjugado: el cuadrado de √a menos el de √b se reacomoda en un rectángulo. v { a, b, f, t, r }
  const conj = (v, K) => {
    const sc = 90 / Math.sqrt(v.a), A = 90, B = Math.sqrt(v.b) * sc, f = cl(v.f), x0 = 24, y0 = 40;
    let h = pie(K, v, 178) + K.r(x0, y0, A, A, 'fa', 2) + K.r(x0 + A - B, y0 + A - B, B, B, 'fc', 2) + K.r(x0 + A - B, y0 + A - B, B, B, 'fn d', 2);
    h += K.t(x0 + A / 2, y0 - 6, `√${N(v.a)}`, 's ta') + K.t(x0 + A - B / 2, y0 + A + 14, `√${N(v.b)}`, 's tm');
    h += K.l(x0 + A - B, y0, x0 + A - B, y0 + A - B, 'lr') + K.ar(x0 + A + 6, y0 + (A - B) / 2, 144, 58 + (A - B) / 2, 'lo');
    return h + K.f(f, K.r(150, 58, A + B, A - B, 'fa', 2) + K.t(150 + (A + B) / 2, 52, `√${N(v.a)} + √${N(v.b)}`, 's') + K.t(150, 58 + A - B + 16, `alto √${N(v.a)} − √${N(v.b)}`, 's', 'start'));
  };
  // Dos barras: la cuenta bien hecha y la del error (pueden ser negativas). v { a, b, la, lb, t, r }
  const barras2 = (v, K) => {
    const M = Math.max(Math.abs(v.a || 0), Math.abs(v.b || 0), 1e-9), s = 140 / M;
    const bar = (y, x, cls) => (x >= 0 ? K.r(170, y, x * s, 26, cls, 3) : K.r(170 + x * s, y, -x * s, 26, cls, 3));
    return pie(K, v, 178) + K.l(170, 40, 170, 150, 'lm') + bar(58, v.a || 0, 'fo') + K.t(170, 52, v.la || '', 's to') + bar(118, v.b || 0, 'ff') + K.t(170, 112, v.lb || '', 's tf');
  };
  const sl = (k, min, max, et) => ({ k, min, max, paso: 1, et });
  const mira = (dib, texto, v, momentos, idea, alto = 190) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);

  // ============================================================================================= 1 · potencias y exponentes
  xpLec('alg-21a', [
    ['Desde cero: doblar una hoja',
      mira(hoja, 'Toma una hoja de papel, dóblala por la mitad y cuenta las **capas** cada vez.', { n: 0, abre: 0, t: '', r: '' }, [
        ['Sin doblar, la hoja es una sola capa de papel.', { t: 'sin doblar', r: '1 capa' }],
        ['Un doblez por la mitad: ahora hay dos capas, una encima de la otra.', { n: 1, t: '1 doblez', r: '2 capas' }],
        ['Otro doblez: cada una de las dos capas se vuelve dos. Son cuatro.', { n: 2, t: '2 dobleces', r: '2 · 2 = 4 capas' }],
        ['Un tercer doblez duplica otra vez: ocho capas.', { n: 3, t: '3 dobleces', r: '2 · 2 · 2 = 8' }],
        ['Con cuatro dobleces son dieciséis. Al abrir la hoja se ven los rectángulos.', { n: 4, abre: 1, t: '4 dobleces, abierta', r: '2 · 2 · 2 · 2 = 16' }],
        ['Multiplicar el 2 cuatro veces se escribe corto: un 2 con un 4 pequeño arriba.', { r: '2⁴ = 16' }],
      ], 'Cada doblez multiplica las capas por 2: cuatro dobleces son 2⁴ = 16.'),
      xpHaz('dibujo', 'Dobla la hoja hasta que tenga **8** capas.', { dib: hoja, v: { n: 0, abre: 0, t: '', r: '' }, alto: 240,
        manijas: [sl('n', 0, 6, 'dobleces')], metas: { n: 3 }, pista: 'Cada doblez duplica: 1, 2, 4… cuenta las veces.' }, 'Tres dobleces: 2 · 2 · 2 = 2³ = 8 capas.')],
    ['Base y exponente',
      mira(cajas, 'Una **potencia** es una multiplicación de factores iguales, escrita en corto.', { k: 2, niv: 1, t: '', r: '' }, [
        ['Una viajera lleva 2 maletas.', { t: '2 maletas', r: '2' }],
        ['Dentro de cada maleta hay 2 bolsos: 2 · 2 = 4 bolsos.', { niv: 2, t: 'bolsos en las maletas', r: '2 · 2 = 4' }],
        ['Y dentro de cada bolso, 2 estuches: 2 · 2 · 2 = 8 estuches.', { niv: 3, t: 'estuches en los bolsos', r: '2 · 2 · 2 = 8' }],
        ['El 2 que se repite se llama base. Se escribe grande.', { r: 'base: 2' }],
        ['Cuántas veces se repite se llama exponente. Va pequeño, arriba a la derecha.', { r: 'exponente: 3, o sea 2³' }],
        ['Se lee «dos a la tres» o «dos al cubo». Ojo: 2³ = 8, no 2 · 3 = 6.', { r: '2³ = 8' }],
      ], 'Base: el factor que se repite. Exponente: cuántas veces se repite.'),
      xpHaz('casillas', 'Escribe cada multiplicación como **potencia**.', { filas: [{ tex: '$6 \\cdot 6 \\cdot 6 \\cdot 6$', r: '6⁴' }, { tex: '$10 \\cdot 10 \\cdot 10$', r: '10³' }], fichas: ['6⁴', '4⁶', '10³', '30', '24'], pista: 'Cuenta cuántas veces aparece el factor: ese número es el exponente.' }, 'El factor es la base; las veces, el exponente.')],
    ['Cuadrados y cubos',
      mira(baldosas, '¿Por qué se dice «al cuadrado» y «al cubo»? Por las **baldosas** y los **cubitos**.', { s: 1, c: 0, t: '', r: '' }, [
        ['Un piso cuadrado de 3 baldosas de lado.', { s: 3, t: 'lado 3', r: '3 filas de 3' }],
        ['Tiene 3 filas de 3: 3 · 3 = 9 baldosas. Eso es 3², «tres al cuadrado».', { r: '3² = 9' }],
        ['Si el lado es 4, son 4 · 4 = 16 baldosas: 4².', { s: 4, t: 'lado 4', r: '4² = 16' }],
        ['Ahora apilamos capas iguales sobre un piso de 3 por 3: una caja de cubitos.', { s: 3, c: 1, t: 'una capa de 9', r: '9 cubitos' }],
        ['Con 3 capas de 9, el cubo tiene 3 · 3 · 3 = 27 cubitos. Eso es 3³.', { c: 3, t: '3 capas', r: '3³ = 27' }],
        ['El área multiplica el lado dos veces; el volumen, tres veces.', { r: 'lado² y arista³' }],
      ], 'Cuadrado: lado · lado = lado². Cubo: arista · arista · arista = arista³.'),
      xpHaz('dibujo', 'Arma un cubo de **2** cubitos por arista: pon el lado del piso y las capas.', { dib: baldosas, v: { s: 1, c: 0, t: '', r: '' }, alto: 268,
        manijas: [sl('s', 1, 6, 'lado del piso'), sl('c', 0, 6, 'capas')], metas: { s: 2, c: 2 }, pista: 'Un cubo tiene tantas capas como cubitos por lado.' }, '2 · 2 · 2 = 2³ = 8 cubitos.')],
    ['El signo y los paréntesis',
      mira(signos, 'Con números negativos, los **paréntesis** deciden qué se repite.', { n: 0, neg: 1, fuera: 0, k: 0, b: 2, t: '', r: '' }, [
        ['(−2)⁴ repite el −2 cuatro veces, porque está entre paréntesis.', { n: 4, t: '(−2)⁴', r: '(−2)(−2)(−2)(−2)' }],
        ['Menos por menos da más: cada pareja de negativos da positivo.', { k: 4, r: '(+4) · (+4) = 16' }],
        ['Sin paréntesis, en −2⁴ el exponente toca solo al 2, y el menos se pone al final.', { neg: 0, fuera: 1, k: 0, t: '−2⁴', r: '−(2 · 2 · 2 · 2) = −16' }],
        ['Con exponente impar, (−2)³: una pareja se cancela y un negativo queda solo.', { neg: 1, fuera: 0, n: 3, k: 3, t: '(−2)³', r: '(+4) · (−2) = −8' }],
        ['Regla: base negativa con exponente par da positivo; con impar, negativo.', { t: 'par: más · impar: menos', r: '(−2)⁴ = 16 · (−2)³ = −8' }],
        ['Con la base −1 se ve claro: (−1)¹⁰⁰ = 1 y (−1)¹⁰¹ = −1. Solo importa si el exponente es par.', { t: 'base −1', r: '(−1)¹⁰⁰ = 1 · (−1)¹⁰¹ = −1' }],
      ], 'El exponente toca solo lo que tiene pegado; un paréntesis incluye el signo.'),
      xpHaz('casillas', 'Pon el **valor** de cada potencia.', { filas: [{ tex: '$(-4)^2$', r: '16' }, { tex: '$-4^2$', r: '−16' }, { tex: '$(-1)^7$', r: '−1' }], fichas: ['16', '−16', '−1', '1', '8'], pista: 'Mira si el menos está dentro del paréntesis y si el exponente es par o impar.' }, 'Con paréntesis se eleva el signo; sin paréntesis, no.')],
    ['Exponente 1 y exponente 0',
      mira(escalera, 'Una **escalera de potencias** de 2: cada escalón hacia abajo divide entre 2.', { b: 2, hi: 4, lo: -3, k: 4, ver: 1, t: '', r: '' }, [
        ['Arriba está 2⁴ = 16. Un escalón abajo, 2³ = 8: se dividió entre 2.', { k: 3, t: 'bajar = dividir entre 2', r: '16 ÷ 2 = 8' }],
        ['Seguimos: 2² = 4 y 2¹ = 2. Con exponente 1 queda la base sola.', { k: 1, r: '2¹ = 2' }],
        ['Un escalón más: 2 ÷ 2 = 1. Ese escalón es 2⁰.', { k: 0, ver: 0, r: '2⁰ = 1' }],
        ['No es cero: el exponente 0 dice que no hay factores, y queda el 1 de partida.', { r: '2⁰ = 1, no 0' }],
        ['Pasa con cualquier base distinta de cero: 9⁰ = 1 y 100⁰ = 1.', { t: 'cualquier base', r: 'a⁰ = 1' }],
        ['El caso 0⁰ queda por fuera: bajar desde 0¹ = 0 obligaría a dividir entre cero.', { t: 'el caso 0⁰', r: 'sin valor en esta lección' }],
      ], 'Exponente 1: la base sola. Exponente 0: siempre 1.'),
      xpHaz('casillas', 'Completa con lo que vale cada una.', { filas: [{ tex: '$12^1$', r: '12' }, { tex: '$12^0$', r: '1' }, { tex: '$0^4$', r: '0' }], fichas: ['12', '1', '0', '120', '4'], pista: 'Exponente 1 deja la base; exponente 0 deja 1; cero por cero da cero.' }, '12¹ = 12, 12⁰ = 1 y 0⁴ = 0.')],
    ['Exponente negativo',
      mira(escalera, '¿Y si seguimos **bajando** después de 2⁰? Aparecen los exponentes negativos.', { b: 2, hi: 4, lo: -3, k: 0, ver: 0, t: '', r: '' }, [
        ['Desde 2⁰ = 1 bajamos: 1 ÷ 2 es un medio. Ese escalón es 2⁻¹.', { k: -1, ver: -1, r: '2⁻¹ = 1/2' }],
        ['Otro escalón: un medio entre 2 es un cuarto. 2⁻² = 1/4.', { k: -2, ver: -2, r: '2⁻² = 1/4' }],
        ['Y 2⁻³ = 1/8: un octavo, como partir una arepa en 8 pedazos.', { k: -3, ver: -3, r: '2⁻³ = 1/8' }],
        ['Fíjate: 1/8 es 1 entre 2³. El signo menos manda la potencia abajo.', { r: '2⁻³ = 1/2³' }],
        ['Un exponente negativo no da un número negativo: da un pedazo pequeño.', { t: 'negativo no es menor que cero', r: '2⁻³ es positivo' }],
        ['Con base 10 pasa igual: 10⁻² = 1/100 = 0.01, como un centavo de cada peso.', { b: 10, hi: 2, lo: -3, k: -2, ver: -3, t: 'en la escalera de 10', r: '10⁻² = 0.01' }],
      ], 'a⁻ⁿ = 1/aⁿ: el exponente negativo da el recíproco de la potencia.'),
      xpHaz('dibujo', 'En la escalera de **10**, lleva la marca al escalón que vale $\\tfrac{1}{1000}$.', { dib: escalera, v: { b: 10, hi: 3, lo: -3, k: 3, ver: 1, t: 'cada escalón abajo: ÷ 10', r: '' }, alto: 244,
        manijas: [sl('k', -3, 3, 'escalón')], metas: { k: -3 }, pista: 'Cada escalón abajo divide entre 10: 10, 1, 1/10…' }, '10⁻³ = 1/10³ = 1/1000.')],
    ['Errores comunes',
      mira(barras2, 'Cuatro tropiezos típicos con las potencias. Míralos una vez para **no caer** en ellos.', { a: 0, b: 0, la: '', lb: '', t: '', r: '' }, [
        ['Error 1: confundir 3⁴ con 3 · 4. Uno es 81 y el otro, 12.', { a: 81, b: 12, la: '3⁴ = 81', lb: '3 · 4 = 12', t: 'repetir no es multiplicar por' }],
        ['Error 2: creer que 5⁰ es 0. Bajando la escalera, 5⁰ = 1.', { a: 1, b: 0, la: '5⁰ = 1', lb: '0 está mal', t: 'exponente cero' }],
        ['Error 3: creer que 4⁻¹ es negativo. Es un cuarto, mayor que cero.', { a: 0.25, b: -4, la: '4⁻¹ = 1/4', lb: '−4 está mal', t: 'exponente negativo' }],
        ['Error 4: olvidar el paréntesis. (−6)² = 36, pero −6² = −36.', { a: 36, b: -36, la: '(−6)² = 36', lb: '−6² = −36', t: 'el paréntesis cuenta' }],
        ['Error 5: cambiar el orden. 2³ = 8 pero 3² = 9: base y exponente no se intercambian.', { a: 8, b: 9, la: '2³ = 8', lb: '3² = 9', t: 'el orden importa' }],
        ['Antes de calcular, pregúntate qué se repite y cuántas veces.', { t: '¿qué se repite?', r: 'base y exponente' }],
      ], 'Repetir no es multiplicar por el exponente; a⁰ = 1; a⁻¹ es un pedazo.'),
      xpHaz('casillas', 'Pon el valor correcto, no el del error.', { filas: [{ tex: '$2^5$', r: '32' }, { tex: '$8^0$', r: '1' }, { tex: '$10^{-1}$', r: '0.1' }], fichas: ['32', '10', '1', '0', '0.1', '−10'], pista: 'Desarma cada potencia: cinco doses, ningún factor y un décimo.' }, '2⁵ = 32, 8⁰ = 1 y 10⁻¹ = 0.1.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un aviso se reenvía: cada persona lo manda a **3** personas nuevas. ¿En cuántas rondas llega a **81** personas nuevas a la vez?', { dib: arbol, v: { k: 3, n: 0, t: '', r: '' }, alto: 244,
        manijas: [sl('n', 0, 5, 'rondas')], metas: { n: 4 }, pista: 'En cada ronda las personas nuevas se multiplican por 3: 3, 9…' }, '3 · 3 · 3 · 3 = 3⁴ = 81: cuatro rondas.')],
  ], 'Una potencia repite un factor: la base se multiplica tantas veces como diga el exponente.');

  // ============================================================================================= 2 · leyes de los exponentes
  xpLec('alg-21b', [
    ['Desde cero: juntar filas de factores',
      mira(tren, 'Una potencia es una **fila de factores** iguales. ¿Qué pasa al juntar dos filas?', { a: 0, c: 0, q: 0, b: 3, t: '', r: '' }, [
        ['Aquí está 3²: una fila con dos factores 3.', { a: 2, t: '3²', r: '3 · 3' }],
        ['Y aquí 3⁴: otra fila con cuatro factores 3.', { c: 4, t: '3² y 3⁴', r: '3 · 3 · 3 · 3' }],
        ['Multiplicarlas es poner una fila detrás de la otra.', { t: '3² · 3⁴', r: '2 + 4 factores' }],
        ['En total hay seis factores 3: el resultado es 3⁶.', { r: '3² · 3⁴ = 3⁶' }],
        ['Con la misma base, los exponentes se suman. La base no cambia.', { t: 'misma base', r: 'aᵐ · aⁿ = aᵐ⁺ⁿ' }],
        ['Otro ejemplo: 3¹ · 3³. Un factor y tres factores son cuatro: 3⁴ = 81.', { a: 1, c: 3, t: '3¹ · 3³', r: '1 + 3 = 4, o sea 3⁴' }],
        ['Con letras es igual: m⁵ · m² = m⁷, aunque no sepamos cuánto vale m.', { t: 'con letras', r: 'm⁵ · m² = m⁷' }],
      ], 'Juntar potencias de la misma base suma los exponentes.'),
      xpHaz('casillas', 'Junta las filas en **una** potencia.', { filas: [{ tex: '$5^2 \\cdot 5^3$', r: '5⁵' }, { tex: '$y \\cdot y^6$', r: 'y⁷' }], fichas: ['5⁵', '5⁶', '25⁵', 'y⁷', 'y⁶'], pista: 'Suma los exponentes; una letra sola tiene exponente 1.' }, '2 + 3 = 5 y 1 + 6 = 7.')],
    ['Dividir: cancelar factores',
      mira(tren, 'Dividir potencias de la misma base es **tachar** factores iguales arriba y abajo.', { a: 5, c: 2, q: 1, tacha: 0, b: 6, t: '', r: '' }, [
        ['6⁵ ÷ 6²: arriba cinco factores 6 y abajo dos.', { t: '6⁵ / 6²', r: 'arriba 5, abajo 2' }],
        ['Cada 6 de abajo se cancela con uno de arriba, porque 6 ÷ 6 = 1.', { tacha: 1, r: 'se tachan 2 parejas' }],
        ['Arriba quedan 5 − 2 = 3 factores: el resultado es 6³.', { r: '6⁵ ÷ 6² = 6³' }],
        ['Si arriba y abajo hay los mismos, se tachan todos y queda 1, que es 6⁰.', { a: 3, c: 3, t: '6³ / 6³', r: '6⁰ = 1' }],
        ['Si sobran abajo, como en 6² ÷ 6⁵, quedan tres abajo: 1/6³ = 6⁻³.', { a: 2, c: 5, t: '6² / 6⁵', r: '2 − 5 = −3' }],
        ['Regla: al dividir con la misma base, exponente de arriba menos el de abajo.', { r: 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ' }],
        ['Comprobación con números: 6⁵ ÷ 6² = 7 776 ÷ 36 = 216, y 6³ también es 216.', { a: 5, c: 2, t: 'comprobación', r: '7 776 ÷ 36 = 216 = 6³' }],
      ], 'Dividir potencias de igual base resta los exponentes: arriba menos abajo.'),
      xpHaz('casillas', 'Divide restando exponentes.', { filas: [{ tex: '$\\tfrac{4^7}{4^3}$', r: '4⁴' }, { tex: '$\\tfrac{y^2}{y^6}$', r: 'y⁻⁴' }], fichas: ['4⁴', '4¹⁰', '1⁴', 'y⁻⁴', 'y⁴', 'y³'], pista: 'Arriba menos abajo, aunque dé negativo.' }, '7 − 3 = 4 y 2 − 6 = −4.')],
    ['Paquetes: potencia de potencia',
      mira(paq, 'A veces una potencia entera se repite: es una **potencia de potencia**.', { c: 1, a: 2, b: 5, abre: 0, t: '', r: '' }, [
        ['(5²)³ son tres paquetes iguales y cada paquete es 5².', { c: 3, t: '(5²)³', r: '5² · 5² · 5²' }],
        ['Abrimos los paquetes: cada uno trae dos factores 5.', { abre: 1, r: '2 + 2 + 2 factores' }],
        ['Tres paquetes de dos factores son 3 · 2 = 6 factores: 5⁶.', { r: '(5²)³ = 5⁶' }],
        ['Con cuatro paquetes de 5³ serían 4 · 3 = 12 factores.', { c: 4, a: 3, abre: 0, t: '(5³)⁴', r: '5³ · 5³ · 5³ · 5³' }],
        ['Al abrirlos: 3 + 3 + 3 + 3 = 12. Se multiplican los exponentes.', { abre: 1, r: '(aᵐ)ⁿ = aᵐ·ⁿ' }],
        ['Ojo: (5³)⁴ no es 5⁷. Los paquetes multiplican exponentes; juntar filas los suma.', { t: 'no confundir', r: '(5³)⁴ = 5¹² y no 5⁷' }],
      ], 'Potencia de una potencia: los exponentes se multiplican.'),
      xpHaz('casillas', 'Escribe como **una** potencia.', { filas: [{ tex: '$(7^4)^2$', r: '7⁸' }, { tex: '$(x^5)^3$', r: 'x¹⁵' }], fichas: ['7⁸', '7⁶', '49⁴', 'x¹⁵', 'x⁸'], pista: 'Cuántos paquetes por cuántos factores en cada uno.' }, '4 · 2 = 8 y 5 · 3 = 15.')],
    ['Repartir el exponente',
      mira(grupos, 'Si dentro del paréntesis hay una **multiplicación**, el exponente le llega a cada factor.', { n: 2, num: '3', l: 'a', f: 0, t: '', r: '' }, [
        ['(3a)² es el paquete 3a escrito dos veces.', { t: '(3a)²', r: '(3a) · (3a)' }],
        ['Se reacomodan: los números con los números y las letras con las letras.', { f: 1, r: '3 · 3 · a · a' }],
        ['Queda 3² · a² = 9a². El exponente llegó a los dos factores.', { r: '(3a)² = 9a²' }],
        ['Con (5b)³: tres copias que se reacomodan en 5 · 5 · 5 · b · b · b.', { n: 3, num: '5', l: 'b', f: 0, t: '(5b)³', r: '' }],
        ['Queda 5³ · b³ = 125b³.', { f: 1, r: '(5b)³ = 125b³' }],
        ['Con fracciones pasa igual: (2/7)² = 2² / 7² = 4/49.', { t: 'en fracciones', r: '(a/b)ⁿ = aⁿ/bⁿ' }],
        ['Pero si adentro hay una suma, como (3 + a)², el exponente no se reparte.', { t: 'solo con multiplicación', r: '(3 + a)² ≠ 9 + a²' }],
      ], 'El exponente de un paréntesis llega a cada factor de adentro.'),
      xpHaz('casillas', 'Reparte el exponente.', { filas: [{ tex: '$(4y)^2$', r: '16y²' }, { tex: '$\\left(\\tfrac{1}{3}\\right)^3$', r: '1/27' }], fichas: ['16y²', '4y²', '8y', '1/27', '1/9', '3/27'], pista: 'Eleva cada factor; en la fracción, arriba y abajo.' }, '4² · y² = 16y² y 1³/3³ = 1/27.')],
    ['Primero la misma base',
      mira(paq, 'Las leyes solo sirven con la **misma base**. A veces hay que cambiar la base primero.', { c: 3, a: 2, b: 2, abre: 0, et: '4', t: '', r: '' }, [
        ['Queremos 4³ · 2⁴, pero las bases son distintas: 4 y 2.', { t: '4³ · 2⁴', r: 'bases distintas' }],
        ['Cada 4 es 2 · 2. Abrimos las tres cajas de 4.', { abre: 1, r: '4 = 2²' }],
        ['Entonces 4³ = (2²)³ = 2⁶: seis factores 2.', { r: '4³ = 2⁶' }],
        ['Ahora sí hay una sola base: 2⁶ · 2⁴ = 2¹⁰.', { r: '2⁶ · 2⁴ = 2¹⁰' }],
        ['Nunca se juntan las bases: 4³ · 2⁴ no es 8⁷.', { t: 'error típico', r: '8⁷ está mal' }],
        ['Otro caso: 27 = 3³, así que 27² · 3 = 3⁶ · 3 = 3⁷.', { t: '27² · 3', r: '= 3⁶ · 3 = 3⁷' }],
        ['Pregunta clave antes de cada ley: ¿las bases ya son iguales? Si no, se descomponen.', { t: 'pregunta clave', r: 'misma base primero' }],
      ], 'Antes de usar una ley, escribe todo con la misma base.'),
      xpHaz('casillas', 'Pasa todo a base **2**.', { filas: [{ tex: '$8$', r: '2³' }, { tex: '$8^2 \\cdot 2$', r: '2⁷' }], fichas: ['2³', '2⁴', '2⁷', '16³', '2⁶'], pista: '8 es 2 · 2 · 2; luego paquetes y juntar.' }, '8 = 2³; 8² = 2⁶ y 2⁶ · 2 = 2⁷.')],
    ['Varias leyes seguidas',
      mira(torre, 'Una cuenta larga son varias leyes, **una por paso**. Las vemos con una torre de factores.', { n: 0, x: 0, g: 3, t: '(a³)² · a² ÷ a⁵', r: '' }, [
        ['Simplifiquemos (a³)² · a² ÷ a⁵ paso a paso.', { t: '(a³)² · a² ÷ a⁵', r: 'torre vacía' }],
        ['Paréntesis primero: dos paquetes de tres son seis factores a.', { n: 6, r: '(a³)² = a⁶' }],
        ['Juntamos a²: dos factores más, la torre llega a ocho.', { n: 8, r: 'a⁶ · a² = a⁸' }],
        ['Dividir entre a⁵ tacha cinco factores de la torre.', { x: 5, r: 'a⁸ ÷ a⁵' }],
        ['Quedan tres: el resultado es a³.', { r: '= a³' }],
        ['Orden: paréntesis, después juntar y al final dividir.', { t: 'una ley por paso', r: 'a³' }],
        ['Comprobación con a = 2: (2³)² · 2² ÷ 2⁵ = 64 · 4 ÷ 32 = 8, que es 2³.', { r: 'con a = 2: 8 = 2³' }],
      ], 'Paso a paso: paréntesis, juntar, dividir.'),
      xpHaz('dibujo', 'Arma la torre de $(b^2)^4$: mueve cuántos factores **b** tiene.', { dib: torre, v: { n: 0, x: 0, g: 2, t: '(b²)⁴', r: '' }, alto: 236,
        manijas: [sl('n', 0, 12, 'factores b')], metas: { n: 8 }, pista: 'Cuatro paquetes de dos factores cada uno.' }, '(b²)⁴ = b⁸: ocho factores.')],
    ['Errores comunes',
      mira(binomio, 'El error más famoso: elevar una **suma** como si fuera una multiplicación.', { a: 2, b: 3, rej: 0, rect: 0, t: '', r: '' }, [
        ['Muchos creen que (2 + 3)² es 2² + 3² = 13.', { t: '(2 + 3)²', r: '¿2² + 3² = 13?' }],
        ['Dibujemos el cuadrado de lado 2 + 3 = 5: tiene 25 baldosas.', { rej: 1, r: '5² = 25' }],
        ['Los cuadrados de 2 y de 3 solo cubren 4 + 9 = 13.', { r: '4 + 9 = 13' }],
        ['Faltan dos rectángulos de 2 · 3 = 6 baldosas cada uno.', { rect: 1, r: '2 · 6 = 12' }],
        ['Completo: 4 + 12 + 9 = 25. Así, (a + b)² = a² + 2ab + b².', { r: '4 + 12 + 9 = 25' }],
        ['Y otro error: 2³ · 2⁴ no es 4⁷. La base se queda: 2⁷.', { t: 'la base no cambia', r: '2³ · 2⁴ = 2⁷' }],
      ], 'Una suma al cuadrado trae dos rectángulos más; al juntar potencias la base no cambia.'),
      xpHaz('casillas', 'Pon el valor correcto de cada una.', { filas: [{ tex: '$(1 + 4)^2$', r: '25' }, { tex: '$1^2 + 4^2$', r: '17' }, { tex: '$3^2 \\cdot 3^3$', r: '3⁵' }], fichas: ['25', '17', '3⁵', '9⁵', '3⁶'], pista: 'En la primera suma adentro antes de elevar; en la última, la base se queda.' }, '5² = 25, 1 + 16 = 17 y 3²⁺³ = 3⁵.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una memoria guarda $2^{20}$ bytes y cada foto ocupa $2^{10}$ bytes. ¿Cuántas fotos caben? Arma la torre del **exponente**.', { dib: torre, v: { n: 0, x: 0, g: 1, t: '2²⁰ ÷ 2¹⁰ = 2^?', r: '' }, alto: 236,
        manijas: [sl('n', 0, 20, 'exponente')], metas: { n: 10 }, pista: 'Dividir potencias de la misma base resta los exponentes.' }, '2²⁰ ÷ 2¹⁰ = 2¹⁰ = 1024 fotos.')],
  ], 'Las leyes cuentan factores: juntar suma, dividir resta y los paquetes multiplican.');

  // ============================================================================================= 3 · raíces y exponentes racionales
  xpLec('alg-22a', [
    ['Desde cero: del área al lado',
      mira(lote, 'Un lote cuadrado mide **49 m²**. ¿Cuánto mide cada lado? Probemos.', { s: 0, rej: 0, m: 10, t: 'área: 49 m²', r: '' }, [
        ['Probamos con lado 5: 5 · 5 = 25 m². Se queda corto.', { s: 5, r: '5² = 25' }],
        ['Con lado 8: 8 · 8 = 64 m². Se pasa.', { s: 8, r: '8² = 64' }],
        ['Con lado 7: 7 · 7 = 49 m². ¡Justo!', { s: 7, rej: 1, r: '7² = 49' }],
        ['Buscar el lado a partir del área se llama sacar la raíz cuadrada.', { r: '√49 = 7' }],
        ['El símbolo √ pregunta: ¿qué número multiplicado por sí mismo da esto?', { t: '√ deshace el cuadrado', r: '√49 = 7' }],
        ['No hay que probar a ciegas: 49 termina en 9, así que el lado termina en 3 o en 7.', { r: 'termina en 3 o en 7' }],
      ], 'La raíz cuadrada convierte el área de un cuadrado en su lado.'),
      xpHaz('dibujo', 'Un patio cuadrado tiene **36 m²**. Mueve su lado.', { dib: lote, v: { s: 1, rej: 0, m: 10, t: 'área: 36 m²', r: '' }, alto: 246,
        manijas: [sl('s', 1, 10, 'lado (m)')], metas: { s: 6 }, pista: 'Busca el número que por sí mismo da 36.' }, '6 · 6 = 36: √36 = 6.')],
    ['Deshacer la potencia',
      mira(baldosas, 'La **raíz** es lo contrario de la potencia: la deshace.', { s: 5, c: 0, t: '', r: '' }, [
        ['5² = 25, entonces √25 = 5. Del área volvemos al lado.', { t: 'cuadrado', r: '√25 = 5' }],
        ['Con cubos: un cubo de 27 cubitos, ¿cuántos van por arista?', { s: 3, c: 3, t: '27 cubitos', r: '? · ? · ? = 27' }],
        ['3 · 3 · 3 = 27: la arista es 3. Eso es la raíz cúbica.', { r: '∛27 = 3' }],
        ['El numerito de la raíz se llama índice: dice cuántos factores iguales se buscan.', { s: 2, c: 2, t: '∛8', r: '2 · 2 · 2 = 8' }],
        ['Si no hay numerito, el índice es 2: es la raíz cuadrada.', { c: 0, t: 'sin numerito: índice 2', r: '√4 = 2' }],
        ['Lo de adentro se llama radicando. En ∛8, el radicando es 8.', { s: 2, c: 2, t: '∛8', r: 'índice 3, radicando 8' }],
      ], 'La raíz de índice n busca n factores iguales que den el radicando.'),
      xpHaz('casillas', 'Deshaz cada potencia.', { filas: [{ tex: '$\\sqrt{49}$', r: '7' }, { tex: '$\\sqrt[3]{1000}$', r: '10' }, { tex: '$\\sqrt[5]{32}$', r: '2' }], fichas: ['7', '10', '2', '24', '333', '16'], pista: 'El índice dice cuántas veces se repite el factor. Comprueba multiplicando.' }, '7² = 49, 10³ = 1000 y 2⁵ = 32.')],
    ['Raíces que no son exactas',
      mira(recta, '¿Qué pasa con √20? No hay un entero que por sí mismo dé 20. Vamos a **acotarla**.', { hi: 10, k: -1, sq: 0, n: 20, pt: 0, t: '', r: '' }, [
        ['Los cuadrados perfectos son 1, 4, 9, 16, 25… Los ponemos sobre la recta.', { sq: 1, t: 'cuadrados perfectos' }],
        ['20 no es un cuadrado perfecto: su raíz no es un número entero.', { t: '√20', r: '20 no está en la lista' }],
        ['20 queda entre 16 y 25, que son 4² y 5².', { k: 4, r: '16 < 20 < 25' }],
        ['Entonces √20 está entre 4 y 5.', { r: '4 < √20 < 5' }],
        ['Más cerca de 4, porque 20 está más cerca de 16: √20 ≈ 4.47.', { pt: 1, r: '√20 ≈ 4.47' }],
        ['Encerrar la raíz entre dos enteros seguidos se llama acotar.', { t: 'acotar', r: '' }],
      ], 'Una raíz inexacta queda entre las raíces de los cuadrados perfectos vecinos.'),
      xpHaz('dibujo', '¿Entre qué enteros está $\\sqrt{30}$? Arrastra el tramo.', { dib: recta, v: { hi: 10, k: 0, sq: 1, n: 0, pt: 0, t: '√30', r: '' }, alto: 186,
        manijas: [{ k: 'k', min: 0, max: 9, paso: 1, en: v => [30 + (v.k + 0.5) * 28, 96], de: x => (x - 30) / 28 - 0.5 }], metas: { k: 5 }, pista: 'Busca los cuadrados perfectos que rodean a 30.' }, '25 < 30 < 36: entre 5 y 6.')],
    ['Índice par y números negativos',
      mira(signos, '¿Tiene raíz un número **negativo**? Depende del índice.', { n: 2, neg: 0, fuera: 0, k: 0, b: 5, t: '', r: '' }, [
        ['5 · 5 = 25. Y también (−5) · (−5) = 25: menos por menos da más.', { neg: 1, k: 2, t: '(−5)²', r: '= 25, positivo' }],
        ['Ningún número real multiplicado por sí mismo da negativo.', { t: '√(−25)', r: 'no existe en los reales' }],
        ['Por acuerdo, √25 es la raíz positiva: √25 = 5.', { neg: 0, k: 0, t: '√25', r: '= 5' }],
        ['Con índice impar sí se puede: (−2)³ = −8.', { n: 3, neg: 1, k: 3, b: 2, t: '(−2)³', r: '= −8' }],
        ['Entonces ∛(−8) = −2: la raíz impar conserva el signo.', { t: '∛(−8)', r: '= −2' }],
        ['Por eso una calculadora marca error con √(−4): ningún número real sirve.', { t: '√(−4)', r: 'error en los reales' }],
      ], 'Índice par: un negativo adentro no tiene raíz real. Índice impar: el signo se conserva.'),
      xpHaz('casillas', 'Pon el resultado, o **no existe**.', { filas: [{ tex: '$\\sqrt[3]{-64}$', r: '−4' }, { tex: '$\\sqrt{-1}$', r: 'no existe' }, { tex: '$\\sqrt[3]{-1000}$', r: '−10' }], fichas: ['−4', 'no existe', '−10', '4', '10', '−1'], pista: 'Mira si el índice es par o impar antes de buscar el número.' }, 'Impar conserva el signo; par con negativo no existe.')],
    ['Raíz y cuadrado se deshacen',
      mira(lote, 'Si elevas al cuadrado y luego sacas la raíz, **vuelves** al número de partida. Casi siempre.', { s: 0, rej: 0, m: 10, t: '', r: '' }, [
        ['Un lado de 6 m da un lote de 36 m². La raíz de 36 devuelve el lado: 6.', { s: 6, rej: 1, t: 'área: 36 m²', r: '√(6²) = 6' }],
        ['Con lado 9 pasa lo mismo: 9² = 81 y √81 = 9. La raíz deshace el cuadrado.', { s: 9, t: 'área: 81 m²', r: '√(9²) = 9' }],
        ['Y al revés: un lote de lado √50 tiene un área de justo 50, porque (√50)² = 50.', { s: 7, rej: 0, t: 'lado √50, casi 7 m', r: '(√50)² = 50' }],
        ['Cuidado con los negativos: (−6)² = 36, pero √36 = 6. El resultado sale positivo.', { s: 6, rej: 1, t: '(−6)² = 36', r: '√((−6)²) = 6, no −6' }],
        ['Un lado nunca es negativo: la raíz cuadrada siempre entrega el valor positivo.', { r: '√(x²) ≥ 0' }],
        ['Con raíz cúbica no pasa eso: ∛((−2)³) = ∛(−8) = −2, el signo se conserva.', { t: 'índice impar', r: '∛((−2)³) = −2' }],
      ], 'La raíz cuadrada deshace el cuadrado, pero siempre entrega el valor positivo.'),
      xpHaz('casillas', 'Deshaz cada pareja de raíz y cuadrado.', { filas: [{ tex: '$\\sqrt{17^2}$', r: '17' }, { tex: '$(\\sqrt{13})^2$', r: '13' }, { tex: '$\\sqrt{(-7)^2}$', r: '7' }], fichas: ['17', '13', '7', '−7', '289', '169'], pista: 'La raíz y el cuadrado se deshacen; la raíz cuadrada nunca entrega un negativo.' }, '√(17²) = 17, (√13)² = 13 y √((−7)²) = √49 = 7.')],
    ['Exponente fraccionario',
      mira(baldosas, 'Un exponente también puede ser una **fracción**. El de abajo dice la raíz.', { s: 3, c: 0, t: '', r: '' }, [
        ['9 a la 1/2 significa √9 = 3: el lado de un cuadrado de 9 baldosas.', { t: '9 a la 1/2', r: '= √9 = 3' }],
        ['¿Por qué? Porque 9 a la 1/2 por sí mismo da 9 a la 1/2 + 1/2, o sea 9.', { r: '1/2 + 1/2 = 1' }],
        ['Y 8 a la 1/3 es ∛8 = 2: el cubo de 8 cubitos tiene arista 2.', { s: 2, c: 2, t: '8 a la 1/3', r: '∛8 = 2' }],
        ['Ahora 8 a la 2/3: primero la raíz cúbica, 2; después al cuadrado, 4.', { c: 0, t: '8 a la 2/3', r: '(∛8)² = 2² = 4' }],
        ['Regla: el número de abajo es la raíz y el de arriba, la potencia.', { r: 'a^(m/n) = (ⁿ√a)ᵐ' }],
        ['Otro: 32 a la 3/5. La raíz quinta de 32 es 2, y 2³ = 8.', { s: 2, c: 0, t: '32 a la 3/5', r: '(⁵√32)³ = 2³ = 8' }],
      ], 'a^(m/n): primero la raíz de índice n y después la potencia m.'),
      xpHaz('casillas', 'Calcula cada exponente fraccionario.', { filas: [{ tex: '$25^{1/2}$', r: '5' }, { tex: '$1000^{1/3}$', r: '10' }, { tex: '$4^{3/2}$', r: '8' }], fichas: ['5', '10', '8', '12.5', '6', '333'], pista: 'Primero la raíz que dice el de abajo, después la potencia de arriba.' }, '√25 = 5, ∛1000 = 10 y (√4)³ = 8.')],
    ['Errores comunes',
      mira(barras2, 'Cuatro errores típicos con raíces. Las barras comparan lo **correcto** con el error.', { a: 0, b: 0, la: '', lb: '', t: '', r: '' }, [
        ['Error 1: la raíz no se reparte en una suma. √(9 + 16) no es √9 + √16.', { a: 5, b: 7, la: '√(9 + 16) = 5', lb: '√9 + √16 = 7', t: 'raíz de una suma' }],
        ['Primero se suma adentro: 9 + 16 = 25, y √25 = 5. No 3 + 4 = 7.', { r: '√25 = 5' }],
        ['Error 2: confundir la raíz con la mitad. √36 = 6, no 18.', { a: 6, b: 18, la: '√36 = 6', lb: '36 ÷ 2 = 18', t: 'raíz no es mitad', r: '' }],
        ['Error 3: decir que √(−25) = −5. No existe, porque (−5)² = 25.', { a: 0, b: -5, la: '√(−25): no existe', lb: '−5 está mal', t: 'índice par' }],
        ['Error 4: leer 8 a la 1/3 como 8/3. Es ∛8 = 2.', { a: 2, b: 2.67, la: '8 a la 1/3 = 2', lb: '8/3 ≈ 2.67', t: 'exponente fraccionario' }],
      ], 'La raíz no se reparte en sumas, no es la mitad y con índice par no admite negativos.'),
      xpHaz('casillas', 'Pon el valor correcto de cada una.', { filas: [{ tex: '$\\sqrt{144 + 25}$', r: '13' }, { tex: '$\\sqrt{144} + \\sqrt{25}$', r: '17' }], fichas: ['13', '17', '169', '12.5'], pista: 'En la primera se suma adentro antes de sacar la raíz.' }, '√169 = 13, pero 12 + 5 = 17.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una huerta cuadrada tiene **400 m²** y se va a cercar. Mueve el lado: ¿cuántos metros de cerca lleva **cada** lado?', { dib: lote, v: { s: 1, rej: 0, m: 25, t: 'área: 400 m²', r: '' }, alto: 246,
        manijas: [sl('s', 1, 25, 'lado (m)')], metas: { s: 20 }, pista: 'Busca el número que por sí mismo da 400: piensa en 4 y en 100.' }, '20 · 20 = 400: cada lado mide 20 m.')],
  ], 'La raíz deshace la potencia: busca factores iguales, y el exponente fraccionario la escribe.');

  // ============================================================================================= 4 · simplificar y racionalizar
  xpLec('alg-22b', [
    ['Desde cero: ladrillos de largo √2',
      mira(ladr, 'Imagina **ladrillos** que miden √2 de largo, casi 1.41. ¿Qué medidas se arman con ellos?', { rad: 2, k: 0, n: 0, esc: 40, t: '', r: '' }, [
        ['Un ladrillo mide √2: casi 1.41 de largo.', { k: 1, t: 'un ladrillo de √2', r: '√2 ≈ 1.41' }],
        ['Dos ladrillos en fila miden 2√2, casi 2.83.', { k: 2, r: '2√2 ≈ 2.83' }],
        ['Ahora una viga de √8. Mide… ¡lo mismo!', { n: 8, t: 'viga de √8', r: '√8 ≈ 2.83' }],
        ['Porque 8 = 4 · 2 y √4 = 2: √8 = 2√2.', { r: '√8 = √(4 · 2) = 2√2' }],
        ['Con tres ladrillos: 3√2 = √(9 · 2) = √18.', { k: 3, n: 18, t: 'viga de √18', r: '3√2 = √18' }],
        ['Simplificar una raíz es contar cuántos ladrillos iguales caben en ella.', { t: 'simplificar', r: 'k√n = √(k² · n)' }],
      ], 'k√n = √(k² · n): el número de afuera entra a la raíz elevado al cuadrado.'),
      xpHaz('dibujo', '¿Cuántos ladrillos de $\\sqrt5$ miden lo mismo que una viga de $\\sqrt{45}$?', { dib: ladr, v: { rad: 5, k: 1, n: 45, esc: 40, t: '', r: '' }, alto: 236,
        manijas: [sl('k', 1, 6, 'ladrillos')], metas: { k: 3 }, pista: '45 es 9 por 5, y la raíz de 9 es 3.' }, '√45 = √(9 · 5) = 3√5.')],
    ['Sacar factores de la raíz',
      mira(rad, '¿Cómo se simplifica √72? Se buscan **parejas** de factores iguales.', { n: 72, sale: 0, t: '√72', r: '' }, [
        ['Partimos 72 en factores primos: 2 · 2 · 2 · 3 · 3.', { r: '72 = 2 · 2 · 2 · 3 · 3' }],
        ['Buscamos parejas de factores iguales: dos doses y dos treses.', { r: '(2 · 2) · 2 · (3 · 3)' }],
        ['De cada pareja sale un solo factor, porque √(2 · 2) = 2.', { sale: 1, r: 'salen un 2 y un 3' }],
        ['Afuera queda 2 · 3 = 6 y adentro el 2 que no tenía pareja.', { r: '√72 = 6√2' }],
        ['Atajo: 72 = 36 · 2, y 36 es un cuadrado perfecto: √36 = 6.', { t: 'el cuadrado perfecto más grande', r: '√72 = √36 · √2 = 6√2' }],
        ['Comprobación: 6√2 ≈ 6 · 1.414 ≈ 8.49, y √72 ≈ 8.49. Coinciden.', { r: '6√2 ≈ 8.49 ≈ √72' }],
      ], 'De cada pareja de factores iguales sale uno; lo que no tiene pareja se queda adentro.'),
      xpHaz('casillas', 'Simplifica al máximo.', { filas: [{ tex: '$\\sqrt{50}$', r: '5√2' }, { tex: '$\\sqrt{20}$', r: '2√5' }, { tex: '$\\sqrt{80}$', r: '4√5' }], fichas: ['5√2', '2√5', '4√5', '25√2', '10√2', '2√20'], pista: 'Busca el cuadrado perfecto más grande que divide a cada número.' }, '50 = 25 · 2, 20 = 4 · 5 y 80 = 16 · 5.')],
    ['Sumar radicales semejantes',
      mira(ladr, 'Las raíces se suman como objetos: solo se juntan las que son **iguales**.', { rad: 5, k: 0, n: 0, esc: 18, t: '', r: '' }, [
        ['3√5 son tres ladrillos de √5.', { k: 3, t: '3√5 + 4√5', r: 'tres ladrillos' }],
        ['4√5 son cuatro más. Juntos son siete ladrillos: 7√5.', { k: 7, r: '3√5 + 4√5 = 7√5' }],
        ['Se suman como manzanas: 3 manzanas y 4 manzanas son 7 manzanas.', { r: '3a + 4a = 7a' }],
        ['Si los ladrillos son distintos, como √2 + √3, no se juntan en uno.', { rad: 2, k: 1, esc: 40, t: '√2 + √3', r: 'no es √5' }],
        ['A veces se parecen después de simplificar: √8 + √2 = 2√2 + √2 = 3√2.', { k: 3, t: '√8 + √2', r: '= 3√2' }],
        ['Igual al restar: 5√3 − 2√3 = 3√3. De cinco ladrillos se quitan dos.', { rad: 3, k: 3, t: '5√3 − 2√3', r: '= 3√3' }],
      ], 'Solo se suman raíces iguales: se suman los números de afuera.'),
      xpHaz('casillas', 'Suma las raíces.', { filas: [{ tex: '$2\\sqrt7 + 5\\sqrt7$', r: '7√7' }, { tex: '$\\sqrt{18} + \\sqrt{2}$', r: '4√2' }], fichas: ['7√7', '10√7', '4√2', '√20', '7√14'], pista: 'Simplifica primero; después suma los números de afuera.' }, '2 + 5 = 7 y √18 = 3√2, más √2.')],
    ['Multiplicar y dividir radicales',
      mira(rect, 'Para multiplicar o dividir raíces del mismo índice se opera **por dentro**.', { p: 2, q: 8, f: 0, t: '', r: '' }, [
        ['Un rectángulo de √2 por √8. ¿Cuál es su área?', { t: '√2 · √8', r: 'área = ?' }],
        ['Se multiplica por dentro: √2 · √8 = √16 = 4.', { r: '√(2 · 8) = √16 = 4' }],
        ['Tiene la misma área que un cuadrado de lado 2: 2 · 2 = 4.', { f: 1, r: '4 = 2 · 2' }],
        ['Para dividir, también por dentro: √45 ÷ √5 = √9 = 3.', { p: 5, q: 9, f: 0, t: '√45 ÷ √5', r: '√(45 ÷ 5) = √9 = 3' }],
        ['Es el otro lado de un rectángulo de área √45 con un lado de √5.', { r: 'otro lado: 3' }],
        ['Regla: √a · √b = √(a · b) y √a ÷ √b = √(a ÷ b).', { t: 'por dentro', r: '√a · √b = √(ab)' }],
      ], 'Con el mismo índice, las raíces se multiplican y se dividen por dentro.'),
      xpHaz('casillas', 'Opera por dentro.', { filas: [{ tex: '$\\sqrt3 \\cdot \\sqrt{12}$', r: '6' }, { tex: '$\\sqrt{80} \\div \\sqrt{5}$', r: '4' }], fichas: ['6', '4', '√15', '16', '36'], pista: 'Junta bajo una sola raíz y busca el cuadrado perfecto.' }, '√36 = 6 y √16 = 4.')],
    ['Racionalizar con una raíz',
      mira(rect, '¿Cuánto es 4/√2? Con una raíz **abajo** es difícil medir y comparar.', { p: 2, q: 8, f: 0, lq: '?', t: '4 / √2', r: '' }, [
        ['La raíz está en el denominador. Queremos que abajo quede un número entero.', { r: 'raíz abajo' }],
        ['Truco: multiplicar arriba y abajo por √2. La fracción no cambia de valor.', { r: '(4 · √2) / (√2 · √2)' }],
        ['Abajo, √2 · √2 = 2: la raíz desaparece.', { r: '4√2 / 2' }],
        ['Se simplifica: 4√2 / 2 = 2√2.', { lq: '2√2', r: '4/√2 = 2√2' }],
        ['En el dibujo: un rectángulo de área 4 y lado √2 tiene el otro lado 2√2.', { f: 1, r: '√2 · 2√2 = 4' }],
        ['Esto se llama racionalizar: dejar el denominador sin raíz.', { t: 'racionalizar', r: '' }],
      ], 'Racionalizar: multiplicar arriba y abajo por la raíz de abajo.'),
      xpHaz('casillas', 'Racionaliza y simplifica.', { filas: [{ tex: '$\\tfrac{5}{\\sqrt5}$', r: '√5' }, { tex: '$\\tfrac{12}{\\sqrt6}$', r: '2√6' }], fichas: ['√5', '5√5', '2√6', '12√6', '√6'], pista: 'Multiplica arriba y abajo por la raíz de abajo y divide.' }, '5√5 / 5 = √5 y 12√6 / 6 = 2√6.')],
    ['Racionalizar con el conjugado',
      mira(conj, '¿Y si abajo hay **dos términos**, como √5 − √2? Ahí sirve el conjugado.', { a: 5, b: 2, f: 0, t: '1 / (√5 − √2)', r: '' }, [
        ['Multiplicar solo por √5 no basta: abajo quedaría otra raíz.', { r: 'no alcanza con una raíz' }],
        ['El conjugado es el mismo par con el signo del medio cambiado: √5 + √2.', { r: 'conjugado: √5 + √2' }],
        ['En el dibujo: el cuadrado de √5 menos el de √2 deja una L de área 5 − 2.', { r: 'área de la L: 5 − 2' }],
        ['La L se reacomoda en un rectángulo de (√5 + √2) por (√5 − √2).', { f: 1, r: '(√5 + √2)(√5 − √2)' }],
        ['Su área es 5 − 2 = 3: un número sin raíz. Los productos cruzados se cancelan.', { r: '= 3' }],
        ['Así, 1/(√5 − √2) = (√5 + √2)/3.', { t: 'racionalizado', r: '(√5 + √2) / 3' }],
      ], 'Con dos términos se multiplica por el conjugado: abajo quedan los cuadrados restados.'),
      xpHaz('casillas', 'Multiplica por el conjugado.', { filas: [{ tex: '$(\\sqrt6 - \\sqrt2)(\\sqrt6 + \\sqrt2)$', r: '4' }, { tex: '$(\\sqrt{10} + 3)(\\sqrt{10} - 3)$', r: '1' }], fichas: ['4', '1', '8', '19', '√4'], pista: 'Cada término al cuadrado y se restan.' }, '6 − 2 = 4 y 10 − 9 = 1.')],
    ['Errores comunes',
      mira(barras2, 'Cuatro errores típicos con radicales. Las barras miden lo **correcto** y el error.', { a: 0, b: 0, la: '', lb: '', t: '', r: '' }, [
        ['Error 1: √2 + √3 no es √5. Midiendo: 1.41 + 1.73 = 3.14, y √5 ≈ 2.24.', { a: 3.14, b: 2.24, la: '√2 + √3 ≈ 3.14', lb: '√5 ≈ 2.24', t: 'no se suman por dentro' }],
        ['Error 2: sacar sin raíz. √18 = 3√2, no 9√2: de 9 sale 3.', { a: 4.24, b: 12.73, la: '3√2 ≈ 4.24', lb: '9√2 ≈ 12.73', t: 'de la pareja sale la raíz' }],
        ['Error 3: racionalizar solo abajo. 2/√3 no es 2/3: arriba también se multiplica.', { a: 1.15, b: 0.67, la: '2/√3 ≈ 1.15', lb: '2/3 ≈ 0.67', t: 'arriba y abajo' }],
        ['Error 4: multiplicar por el mismo par. (√5 − √2) por sí mismo deja raíces.', { a: 3, b: 0.68, la: 'con el conjugado: 3', lb: 'mismo par ≈ 0.68', t: 'signo cambiado' }],
        ['Error 5: no simplificar. √20 + √5 no es √25 = 5: es 2√5 + √5 = 3√5 ≈ 6.71.', { a: 6.71, b: 5, la: '3√5 ≈ 6.71', lb: '√25 = 5', t: 'simplifica primero' }],
        ['Truco para comprobar: calcula con decimales los dos lados de la igualdad.', { t: 'comprobar', r: '3√2 ≈ 4.24 ≈ √18' }],
      ], 'No se suman por dentro, sale la raíz de la pareja y se multiplica arriba y abajo.'),
      xpHaz('casillas', 'Pon el resultado correcto.', { filas: [{ tex: '$\\sqrt{2} + \\sqrt{2}$', r: '2√2' }, { tex: '$\\sqrt{2} \\cdot \\sqrt{2}$', r: '2' }], fichas: ['2√2', '2', '4', '√2', '2√4'], pista: 'Sumar junta ladrillos; multiplicar va por dentro.' }, 'Dos ladrillos de √2, y √4 = 2.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una repisa mide $\\sqrt{75}$ dm. ¿Cuántas tablillas de $\\sqrt3$ dm caben justas, una tras otra?', { dib: ladr, v: { rad: 3, k: 1, n: 75, esc: 30, t: '', r: '' }, alto: 236,
        manijas: [sl('k', 1, 7, 'tablillas')], metas: { k: 5 }, pista: '75 es 25 por 3: simplifica la raíz.' }, '√75 = √(25 · 3) = 5√3: cinco tablillas.')],
  ], 'Simplificar saca parejas, se suman raíces iguales y racionalizar deja el denominador sin raíz.');

  const reparte = (id, practica) => { EXPLORA[id].practica = practica; };
  reparte('alg-21a', {
    'Desde cero: doblar una hoja': ['pt-doblar'], 'Base y exponente': ['pt-base-exp'], 'Cuadrados y cubos': ['pt-lado-area-vol'], 'El signo y los paréntesis': ['pt-signo'],
    'Exponente 1 y exponente 0': ['pt-escalera'], 'Exponente negativo': ['pt-recorte'], 'Errores comunes': ['pt-valen-igual'], 'Ahora sí, un problema': ['pt-arbol-tiro'],
  });
  reparte('alg-21b', {
    'Desde cero: juntar filas de factores': ['pt-tren'], 'Dividir: cancelar factores': ['pt-cociente'], 'Paquetes: potencia de potencia': ['pt-paquetes'], 'Repartir el exponente': ['pt-reparte-exp'],
    'Primero la misma base': ['pt-balanza'], 'Varias leyes seguidas': ['pt-escalones-ley'], 'Errores comunes': ['pt-binomio-area'], 'Ahora sí, un problema': ['pt-tiro-leyes'],
  });
  reparte('alg-22a', {
    'Desde cero: del área al lado': ['pt-lote'], 'Deshacer la potencia': ['pt-cubo-raiz', 'pt-deshace'], 'Raíces que no son exactas': ['pt-acota'], 'Índice par y números negativos': ['pt-raiz-signo'],
    'Exponente fraccionario': ['pt-fraccion-exp'], 'Errores comunes': ['pt-junta-cuadrados'], 'Ahora sí, un problema': ['pt-tiro-raiz'],
  });
  reparte('alg-22b', {
    'Desde cero: ladrillos de largo √2': ['pt-ladrillos'], 'Sacar factores de la raíz': ['pt-saca-parejas'], 'Sumar radicales semejantes': ['pt-semejantes'], 'Multiplicar y dividir radicales': ['pt-producto-raiz'],
    'Racionalizar con una raíz': ['pt-racionaliza'], 'Racionalizar con el conjugado': ['pt-conjugado'], 'Errores comunes': ['pt-mide-suma'], 'Ahora sí, un problema': ['pt-tiro-saca'],
  });
}
