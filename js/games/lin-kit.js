// Álgebra Lineal · kit común de dibujo y de cuentas exactas (spec 2026-12-07-curso-algebra-lineal). Lo usan los juegos
// (js/games/lin-escena-N.js) y las explicaciones (js/explora-lin-N.js) del curso, para que todo el curso se vea igual: matrices con
// corchetes de verdad, vectores columna, planos con su rejilla, la rejilla deformada por una matriz, flechas con punta llena y
// un espacio 3D en perspectiva que se puede girar. Dibuja con las piezas XPK y las clases de css/explora.css (nada de colores
// propios). Las cuentas son exactas, con fracciones: LK.F.
//
// Cuentas (puras; se prueban en Node):
//   LK.F(n, d)          fracción {n, d} reducida; LK.fr(x) convierte un número o una fracción; .add .sub .mul .div .neg .eq .val
//   LK.ftex(q) / LK.ftxt(q)   la fracción en TeX (\tfrac{3}{4}, −2) o en texto de la escena (¾ no: «3/4», «−2»)
//   LK.mul(A, B), LK.T(A), LK.det(A), LK.inv(A) (null si no tiene), LK.rref(A) → { R, piv }, LK.rango(A), LK.nulo(A) (base)
//   LK.dot(u, v), LK.norma(u), LK.proy(u, v) (de u sobre v), LK.av(A, v) (A·v), LK.gs(vs) (Gram-Schmidt, sin normalizar)
//   (las de matrices aceptan números o fracciones y devuelven fracciones; LK.num(M) las pasa a números)
// Dibujo (devuelven SVG; K son las piezas XPK):
//   LK.mat(K, x, y, M, o)     matriz con corchetes; (x, y) = esquina de arriba a la izquierda del corchete. o = { w: ancho de
//                             columna, h: alto de fila, aug: columnas a la izquierda de la raya de la aumentada, cls(i, j) → clase
//                             del texto de una entrada, fila(i) / col(j) → clase del fondo resaltado, et: rótulo a la izquierda
//                             («A =»), par: true para paréntesis } → también LK.matW(M, o) y LK.matH(M, o), su tamaño
//   LK.vec(K, x, y, v, o)     vector columna (una matriz de una columna)
//   LK.plano(B, ox, oy, u)    plano cartesiano: B = { x0, x1, y0, y1 } en unidades; X(x), Y(y) a píxeles
//   LK.rejilla(K, P, o)       rejilla con ejes y números cada o.cada (2); o.sin = sin números
//   LK.flecha(K, x1, y1, x2, y2, cls, et, o)  flecha con punta llena y rótulo cerca de la punta (o.lado: 1 o −1)
//   LK.malla(K, P, M, o)      la imagen de la rejilla por la matriz M (2×2): rectas deformadas, el cuadrado unidad deformado
//                             (relleno fa) y las flechas de M·e₁ y M·e₂; o = { n: cuántas rectas, cls, sinBase, sinCuadro, t }
//                             con t de 0 a 1 la malla va de la identidad a M (para animar)
//   LK.p3(o)                  cámara 3D: o = { cx, cy, u, az, el } (azimut y elevación en grados) → { P([x,y,z]) → [px, py], ... }
//   LK.ejes3(K, C, L)         ejes x, y, z de largo L con sus letras
//   LK.flecha3(K, C, a, b, cls, et)   flecha de a a b en 3D
//   LK.plano3(K, C, u, v, o, cls, t)  paralelogramo o + s·u + t·v con s, t en [−t, t] (un trozo de plano por el origen o por o)
//   LK.recta3(K, C, p, d, t0, t1, cls) recta p + t·d
const LK = (() => {
  // ------------------------------------------------------------------------------------------------ fracciones exactas
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const F = (n, d = 1) => {
    if (typeof n === 'object') return n;
    if (!Number.isInteger(n) || !Number.isInteger(d)) {   // decimal: a fracción con denominador hasta 10⁶
      const k = 1e6, N = Math.round(n * k), D = Math.round(d * k);
      return F(N, D);
    }
    if (d === 0) throw new Error('LK.F: denominador cero');
    const g = gcd(n, d), s = d < 0 ? -1 : 1;
    return { n: s * n / g + 0, d: s * d / g };
  };
  const fr = x => (typeof x === 'object' ? x : F(x));
  const add = (a, b) => { a = fr(a); b = fr(b); return F(a.n * b.d + b.n * a.d, a.d * b.d); };
  const neg = a => { a = fr(a); return F(-a.n, a.d); };
  const sub = (a, b) => add(a, neg(b));
  const mulq = (a, b) => { a = fr(a); b = fr(b); return F(a.n * b.n, a.d * b.d); };
  const div = (a, b) => { a = fr(a); b = fr(b); if (!b.n) throw new Error('LK: división entre cero'); return F(a.n * b.d, a.d * b.n); };
  const eq = (a, b) => { a = fr(a); b = fr(b); return a.n === b.n && a.d === b.d; };
  const val = a => { a = fr(a); return a.n / a.d; };
  const cero = a => fr(a).n === 0;
  const menos = s => String(s).replace(/-/g, '−');
  const ftxt = q => { q = fr(q); return menos(q.d === 1 ? `${q.n}` : `${q.n}/${q.d}`); };
  const ftex = q => { q = fr(q); return q.d === 1 ? `${q.n}` : `${q.n < 0 ? '-' : ''}\\tfrac{${Math.abs(q.n)}}{${q.d}}`; };
  Object.assign(F, { add, sub, mul: mulq, div, neg, eq, val, cero });

  // ------------------------------------------------------------------------------------------------ matrices y vectores
  const Q = M => M.map(r => r.map(fr));
  const num = M => (Array.isArray(M[0]) ? M.map(r => r.map(val)) : M.map(val));
  const T = A => A[0].map((_, j) => A.map(r => r[j]));
  const mul = (A, B) => { A = Q(A); B = Q(B); return A.map(r => B[0].map((_, j) => r.reduce((s, a, k) => add(s, mulq(a, B[k][j])), F(0)))); };
  const av = (A, v) => mul(A, v.map(x => [x])).map(r => r[0]);
  function rref(A0) {
    const A = Q(A0), m = A.length, n = A[0].length, piv = [];
    let f = 0;
    for (let c = 0; c < n && f < m; c++) {
      let p = f; while (p < m && cero(A[p][c])) p++;
      if (p === m) continue;
      [A[f], A[p]] = [A[p], A[f]];
      const k = A[f][c]; A[f] = A[f].map(x => div(x, k));
      for (let i = 0; i < m; i++) if (i !== f && !cero(A[i][c])) { const t = A[i][c]; A[i] = A[i].map((x, j) => sub(x, mulq(t, A[f][j]))); }
      piv.push(c); f++;
    }
    return { R: A, piv };
  }
  const rango = A => rref(A).piv.length;
  function det(A0) {
    const A = Q(A0), n = A.length; let d = F(1);
    for (let c = 0; c < n; c++) {
      let p = c; while (p < n && cero(A[p][c])) p++;
      if (p === n) return F(0);
      if (p !== c) { [A[c], A[p]] = [A[p], A[c]]; d = neg(d); }
      d = mulq(d, A[c][c]);
      for (let i = c + 1; i < n; i++) { const t = div(A[i][c], A[c][c]); A[i] = A[i].map((x, j) => sub(x, mulq(t, A[c][j]))); }
    }
    return d;
  }
  function inv(A) {
    const n = A.length, { R, piv } = rref(A.map((r, i) => [...r, ...A.map((_, j) => (i === j ? 1 : 0))]));
    if (piv.length < n || piv[n - 1] !== n - 1) return null;
    return R.map(r => r.slice(n));
  }
  function nulo(A) {   // base del espacio nulo (vectores de fracciones), una por variable libre
    const n = A[0].length, { R, piv } = rref(A), libres = [...Array(n).keys()].filter(j => !piv.includes(j));
    return libres.map(l => { const v = Array(n).fill(F(0)); v[l] = F(1); piv.forEach((c, i) => { v[c] = neg(R[i][l]); }); return v; });
  }
  const dot = (u, v) => u.reduce((s, a, i) => add(s, mulq(a, v[i])), F(0));
  const norma = u => Math.sqrt(val(dot(u, u)));
  const proy = (u, v) => { const k = div(dot(u, v), dot(v, v)); return v.map(x => mulq(k, x)); };
  const gs = vs => { const out = []; for (const v of vs) { let w = v.map(fr); for (const o of out) { const p = proy(w, o); w = w.map((x, i) => sub(x, p[i])); } out.push(w); } return out; };

  // ------------------------------------------------------------------------------------------------------------ dibujo
  const n2 = x => Math.round(x * 100) / 100;
  const txt = x => (typeof x === 'string' ? menos(x) : ftxt(x));
  const ancho = s => { let w = 0; for (const ch of String(s)) w += /[0-9]/.test(ch) ? 7.4 : /[−\-+=]/.test(ch) ? 7.4 : /[a-zλ]/.test(ch) ? 6.6 : ch === '/' ? 4.6 : 7; return w; };
  const colW = (M, o = {}) => o.w || Math.max(24, ...M.flat().map(s => ancho(txt(s)) + 12));
  const matW = (M, o = {}) => colW(M, o) * M[0].length + 14;
  const matH = (M, o = {}) => (o.h || 22) * M.length + 8;
  // Corchete: líneas finas con dos patitas (o paréntesis con un arco).
  const corchete = (K, x, y, h, lado, par) => (par
    ? `<path class="xl lk-cb" d="M${n2(x + 5 * lado)} ${n2(y)} Q${n2(x - 4 * lado)} ${n2(y + h / 2)} ${n2(x + 5 * lado)} ${n2(y + h)}" fill="none"/>`
    : K.pl([[x + 6 * lado, y], [x, y], [x, y + h], [x + 6 * lado, y + h]], 'lk-cb'));
  function mat(K, x, y, M, o = {}) {
    const w = colW(M, o), h = o.h || 22, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
    let s = '';
    if (o.et) s += K.t(x - 6, y + H / 2 + 5, o.et, o.etc || 'tm', 'end');
    for (let i = 0; i < m; i++) { const c = o.fila?.(i); if (c) s += K.r(x + 4, y + 4 + i * h, W - 8, h, c, 4); }
    for (let j = 0; j < n; j++) { const c = o.col?.(j); if (c) s += K.r(x + 7 + j * w, y + 2, w, H - 4, c, 4); }
    s += corchete(K, x, y, H, 1, o.par) + corchete(K, x + W, y, H, -1, o.par);
    if (o.aug != null) s += K.l(x + 7 + o.aug * w, y + 5, x + 7 + o.aug * w, y + H - 5, 'lm');
    M.forEach((r, i) => r.forEach((e, j) => {
      s += K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, txt(e), o.cls?.(i, j) || '');
    }));
    return s;
  }
  const vec = (K, x, y, v, o = {}) => mat(K, x, y, v.map(e => [e]), o);

  const plano = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  function rejilla(K, P, o = {}) {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    if (o.sin) return h;
    const cada = o.cada || 2, yx = P.y0 < 0 ? P.Y(0) + 13 : P.Y(P.y0) + 13, xy = P.x0 < 0 ? P.X(0) - 5 : P.X(P.x0) - 5;
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) if (x && x % cada === 0) h += K.t(P.X(x), yx, menos(x), 's tm');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) if (y && y % cada === 0) h += K.t(xy, P.Y(y) + 4, menos(y), 's tm', 'end');
    return h + K.t(P.X(P.x1) - 2, P.Y(0) - 6, o.ex || 'x', 's tm', 'end') + K.t(P.X(0) + 6, P.Y(P.y1) + 10, o.ey || 'y', 's tm', 'start');
  }
  // Flecha con punta llena (triángulo) del color de su trazo: cls de línea (la, lg, lf, lo…) y su relleno equivalente.
  const RELLENO = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  function flecha(K, x1, y1, x2, y2, cls = 'la', et = '', o = {}) {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return et ? K.t(x2 + 8, y2 - 6, et, o.tc || 'ta', 'start') : '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a);
    const base = cls.split(' ').find(c => RELLENO[c]) || 'la';
    let h = K.l(x1, y1, bx, by, `${cls} gv`) + `<polygon class="xf ${RELLENO[base]}" points="${n2(x2)},${n2(y2)} ${n2(bx - s * Math.sin(a))},${n2(by + s * Math.cos(a))} ${n2(bx + s * Math.sin(a))},${n2(by - s * Math.cos(a))}"/>`;
    if (et) {
      const lado = o.lado || 1, px = x2 + 12 * Math.cos(a) - lado * 10 * Math.sin(a), py = y2 + 12 * Math.sin(a) + lado * 10 * Math.cos(a);
      h += K.t(px, py + 4, et, o.tc || (base === 'lg' ? 'tg' : base === 'lf' ? 'tf' : base === 'lo' ? 'to' : base === 'lm' ? 'tm' : 'ta'));
    }
    return h;
  }
  // La imagen de la rejilla entera por M (con t, a medio camino entre la identidad y M).
  function malla(K, P, M, o = {}) {
    const t = o.t == null ? 1 : o.t, A = [[1 + (M[0][0] - 1) * t, M[0][1] * t], [M[1][0] * t, 1 + (M[1][1] - 1) * t]];
    const im = ([x, y]) => [P.X(A[0][0] * x + A[0][1] * y), P.Y(A[1][0] * x + A[1][1] * y)];
    const n = o.n || 6, cls = o.cls || 'la';
    let h = `<g opacity="${o.op || 0.45}">`;
    for (let k = -n; k <= n; k++) {
      const a = im([k, -n]), b = im([k, n]), c = im([-n, k]), d = im([n, k]);
      h += K.l(a[0], a[1], b[0], b[1], `${cls}${k === 0 ? ' gr' : ''}`) + K.l(c[0], c[1], d[0], d[1], `${cls}${k === 0 ? ' gr' : ''}`);
    }
    h += '</g>';
    if (!o.sinCuadro) h += K.p([im([0, 0]), im([1, 0]), im([1, 1]), im([0, 1])], o.fcls || 'fa');
    if (!o.sinBase) {
      const O = im([0, 0]), e1 = im([1, 0]), e2 = im([0, 1]);
      h += flecha(K, O[0], O[1], e1[0], e1[1], 'lg', o.e1 || 'T(e₁)') + flecha(K, O[0], O[1], e2[0], e2[1], 'lo', o.e2 || 'T(e₂)');
    }
    return h;
  }

  // ------------------------------------------------------------------------------------------------------------- 3D
  function p3({ cx = 170, cy = 130, u = 30, az = 35, el = 22 } = {}) {
    const a = az * Math.PI / 180, e = el * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e);
    // x hacia la derecha-adelante, y hacia la derecha-fondo, z hacia arriba (mano derecha); proyección ortográfica girada.
    const P = ([x, y, z]) => { const X = x * ca - y * sa, Y = x * sa + y * ca; return [cx + X * u, cy - (z * ce - Y * se) * u]; };
    const prof = ([x, y, z]) => (x * sa + y * ca) * ce + z * se;   // más grande = más al fondo (para ordenar)
    return { P, prof, u, az, el, cx, cy };
  }
  function ejes3(K, C, L = 4, o = {}) {
    let h = '';
    [[L, 0, 0, 'x'], [0, L, 0, 'y'], [0, 0, L, 'z']].forEach(([x, y, z, et]) => {
      const a = C.P([-(o.neg ?? 0) * x / L, -(o.neg ?? 0) * y / L, -(o.neg ?? 0) * z / L]), b = C.P([x, y, z]);
      h += K.l(a[0], a[1], b[0], b[1], 'lm') + K.t(b[0] + (et === 'z' ? 0 : 8), b[1] + (et === 'z' ? -6 : 4), et, 's tm');
    });
    return h;
  }
  const flecha3 = (K, C, a, b, cls = 'la', et = '', o) => { const p = C.P(a), q = C.P(b); return flecha(K, p[0], p[1], q[0], q[1], cls, et, o); };
  function plano3(K, C, u, v, o = [0, 0, 0], cls = 'fa', t = 2) {
    const q = (s, r) => C.P([0, 1, 2].map(i => o[i] + s * u[i] + r * v[i]));
    return K.p([q(-t, -t), q(t, -t), q(t, t), q(-t, t)], cls);
  }
  const recta3 = (K, C, p, d, t0, t1, cls = 'la') => { const a = C.P(p.map((x, i) => x + t0 * d[i])), b = C.P(p.map((x, i) => x + t1 * d[i])); return K.l(a[0], a[1], b[0], b[1], cls); };

  return { F, fr, ftxt, ftex, menos, num, T, mul, av, rref, rango, det, inv, nulo, dot, norma, proy, gs,
    mat, vec, matW, matH, plano, rejilla, flecha, malla, p3, ejes3, flecha3, plano3, recta3 };
})();
