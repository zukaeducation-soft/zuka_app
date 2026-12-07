// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/games/lin-kit.js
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
;
//#archivo js/games/lin-escena-1.js
// Álgebra Lineal · juegos de la lección lin-1 «Vectores y combinaciones lineales» (spec 2026-12-07-curso-algebra-lineal).
// Un vector es una flecha y una lista: se suma punta con cola, se estira con un escalar, se resta «punta menos cola», y con dos
// vectores se arma una rejilla oblicua que llega (o no) a un punto. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros)
// dibujados con el kit LK (js/games/lin-kit.js) y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const sg = LK.menos;
  const tup = v => `(${v.map(x => LK.ftxt(x)).join(', ')})`;
  const tupT = v => `(${v.map(x => LK.ftex(x)).join(', ')})`;
  const fl = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const suma = (a, b) => a.map((x, i) => x + b[i]);
  const esc = (c, a) => a.map(x => c * x);
  const igual = (a, b) => a.every((x, i) => x === b[i]);
  const marca = (K, P, q, et, cls = 'fk') => K.c(P.X(q[0]), P.Y(q[1]), 5, cls) + (et ? K.t(P.X(q[0]) + 8, P.Y(q[1]) - 8, et, 's', 'start') : '');

  // ------------------------------------------------------------------ suma punta con cola: adonde termina el viaje
  // Se arrastra un punto al final del recorrido u y luego v.  v { x, y }   params { u, v, ini, ok }
  const PA = LK.plano({ x0: -7, x1: 7, y0: -5, y1: 5 }, 170, 126, 20);
  const gr = { k: ['x', 'y'], min: [-7, -5], max: [7, 5], paso: 1, en: v => [PA.X(v.x), PA.Y(v.y)], de: (x, y) => [(x - PA.ox) / PA.u, (PA.oy - y) / PA.u] };
  XG.figura('lv-punta-cola', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [gr],
    ok: (v, p) => igual([v.x, v.y], suma(p.u, p.v)),
    sol: p => { const s = suma(p.u, p.v); return { x: s[0], y: s[1] }; },
    texto: p => `$\\mathbf{u} + \\mathbf{v} = ${tupT(suma(p.u, p.v))}$`,
    alto: () => 252, pie: 'Arrastra el punto adonde termina el viaje.',
    dib(v, K, p, f) {
      const s = suma(p.u, p.v), t = esc(Math.min(1, f * 1.6), p.u);
      let h = LK.rejilla(K, PA) + fl(K, PA, [0, 0], p.u, 'la gr', 'u') + fl(K, PA, [0, 0], p.v, 'lg', 'v');
      h += K.l(PA.X(0), PA.Y(0), PA.X(v.x), PA.Y(v.y), 'lm d');
      return h + K.f(f, fl(K, PA, t, suma(t, p.v), 'lg gr d')
        + K.f(f * 2 - 1, fl(K, PA, [0, 0], s, 'lo gr', 'u + v', { lado: -1 }) + K.l(PA.X(p.v[0]), PA.Y(p.v[1]), PA.X(s[0]), PA.Y(s[1]), 'lm d')
          + K.t(8, 244, `u + v = ${tup(s)}`, 'to', 'start') + K.t(332, 244, `tu punto ${tup([v.x, v.y])} ${igual([v.x, v.y], s) ? '✓' : '✗'}`, `s ${igual([v.x, v.y], s) ? 'to' : 'tf'}`, 'end')));
    },
    lee: v => `Tu punto: $(${v.x}, ${v.y})$`,
    aviso(v, p) {
      const q = [v.x, v.y];
      if (igual(q, p.u.map((x, i) => x - p.v[i]))) return 'Ese punto es u − v: recorriste v al revés. Para sumar, v sale de la punta de u en su mismo sentido.';
      if (igual(q, p.v.map((x, i) => x - p.u[i]))) return 'Ese punto es v − u: recorriste u al revés. Los dos tramos van en su propio sentido.';
      if (igual(q, p.u) || igual(q, p.v)) return 'Te quedaste en la punta de un solo vector: falta recorrer el otro tramo.';
      return `Tu punto ${tup(q)} no es el final del viaje: pon la cola de v en la punta de u y sigue la flecha.`;
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------------- un escalar estira y voltea: c·v hasta la pared
  // Se estira (o voltea) c·v a lo largo de su recta hasta que la punta toque la pared x = pared.  v { c }
  //   params { v, c: [n, d] (la respuesta), pared, ini, ok }
  const PB = LK.plano({ x0: -7, x1: 7, y0: -4, y1: 4 }, 170, 110, 20);
  const cq = v => LK.F(v.c);
  XG.figura('lv-estira-escalar', {
    ini: p => ({ c: p.ini }),
    manijas: p => [{ k: 'c', min: -3, max: 3, paso: 0.5, rot: v => LK.ftxt(cq(v)), en: v => [PB.X(v.c * p.v[0]), PB.Y(v.c * p.v[1])],
      de: (x, y) => ((x - PB.ox) / PB.u * p.v[0] + (PB.oy - y) / PB.u * p.v[1]) / (p.v[0] ** 2 + p.v[1] ** 2) }],
    ok: (v, p) => LK.F.eq(cq(v), LK.F(p.c[0], p.c[1])),
    sol: p => ({ c: p.c[0] / p.c[1] }),
    texto: p => { const c = LK.F(p.c[0], p.c[1]); return `$c = ${LK.ftex(c)}$: $c\\mathbf{v} = ${tupT(p.v.map(x => LK.F.mul(c, x)))}$`; },
    alto: () => 222, pie: 'Arrastra la punta: la flecha solo se estira o se voltea.',
    dib(v, K, p, f) {
      const c = cq(v), w = p.v.map(x => LK.F.mul(c, x)), wn = w.map(LK.F.val), ok = LK.F.eq(c, LK.F(p.c[0], p.c[1]));
      let h = LK.rejilla(K, PB) + K.l(PB.X(-3.5 * p.v[0]), PB.Y(-3.5 * p.v[1]), PB.X(3.5 * p.v[0]), PB.Y(3.5 * p.v[1]), 'lm d')
        + K.l(PB.X(p.pared), PB.Y(-4), PB.X(p.pared), PB.Y(4), 'lf gr') + K.t(PB.X(p.pared) + (p.pared < 0 ? -6 : 6), 16, `pared x = ${sg(p.pared)}`, 's tf', p.pared < 0 ? 'end' : 'start')
        + fl(K, PB, [0, 0], wn, 'la gr', 'c·v', { lado: -1 }) + fl(K, PB, [0, 0], p.v, 'lg gr', 'v');
      return h + K.f(f, K.t(332, 214, `c = ${LK.ftxt(c)}: c·v = ${tup(w)} ${ok ? '✓' : '✗'}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const c = cq(v); return `$c = ${LK.ftex(c)}$: $c\\mathbf{v} = ${tupT(p.v.map(x => LK.F.mul(c, x)))}$`; },
    aviso(v, p) {
      const c = cq(v), x = LK.F.mul(c, p.v[0]);
      if (c.n === 0) return 'Con c = 0 la flecha se encoge hasta el origen: el vector cero no llega a ninguna pared.';
      if (LK.F.eq(c, LK.F(-p.c[0], p.c[1]))) return `Con c = ${LK.ftxt(c)} la flecha apunta hacia el otro lado: la pared queda detrás. Voltéala con un c del signo contrario.`;
      return `Con c = ${LK.ftxt(c)} la punta queda en x = ${LK.ftxt(x)}, y la pared está en x = ${sg(p.pared)}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ resta: el vector que lleva de B a A es a − b
  // Se arrastra la punta de w (desde el origen) hasta que, puesto en B, termine en A.  v { x, y }   params { a, b, ini, ok }
  XG.figura('lv-resta-dirige', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [gr],
    ok: (v, p) => igual([v.x, v.y], p.a.map((x, i) => x - p.b[i])),
    sol: p => ({ x: p.a[0] - p.b[0], y: p.a[1] - p.b[1] }),
    texto: p => `$\\mathbf{w} = \\mathbf{a} - \\mathbf{b} = ${tupT(p.a.map((x, i) => x - p.b[i]))}$`,
    alto: () => 252, pie: 'Arrastra la punta de w; su cola se queda en el origen.',
    dib(v, K, p, f) {
      const w = [v.x, v.y], llega = suma(p.b, w), ok = igual(llega, p.a);
      let h = LK.rejilla(K, PA) + fl(K, PA, [0, 0], p.a, 'lg', 'a') + fl(K, PA, [0, 0], p.b, 'lg', 'b')
        + marca(K, PA, p.a, 'A') + marca(K, PA, p.b, 'B') + fl(K, PA, [0, 0], w, 'la gr', 'w');
      const t = Math.min(1, f * 1.5), o = esc(t, p.b);
      return h + K.f(f, fl(K, PA, o, suma(o, w), 'la gr d') + K.f(f * 2 - 1, K.t(332, 16, `b + w = ${tup(llega)} ${ok ? '✓ llega a A' : '✗ no es A'}`, `s ${ok ? 'to' : 'tf'}`, 'end')));
    },
    lee: v => `$\\mathbf{w} = (${v.x}, ${v.y})$`,
    aviso(v, p) {
      const w = [v.x, v.y];
      if (igual(w, p.b.map((x, i) => x - p.a[i]))) return 'Ese vector va de A a B, al revés. El que sale de B y llega a A es «punta menos cola»: a − b.';
      if (igual(w, suma(p.a, p.b))) return 'Sumaste a y b. El desplazamiento de B a A no es una suma: es lo que le falta a b para llegar a a.';
      return 'Pon tu w con la cola en B (mira la copia punteada al comprobar): su punta todavía no cae en A.';
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------------- vectores paralelos: ¿qué múltiplo de u es?
  // Tres vectores w; a cada uno se le arrastra el escalar k con w = k·u, o «ninguno» si no es paralelo.
  //   params { u, ws: [w, w, w], metas, fichas, mira: [aviso por w], trampas: { 'i:ficha': aviso }, ok }
  const CX = [92, 178, 264];
  const razon = (u, w) => { const k = u.map((x, i) => LK.F(w[i], x)); return k.every(q => LK.F.eq(q, k[0])) ? k[0] : null; };
  XG.rotula('lv-familia-paralela', {
    slots: () => CX.map(x => ({ x: x + 20, y: 148, w: 74, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => p.ws.map((w, i) => `$\\mathbf{w}_${i + 1}$: ${razon(p.u, w) ? `$${LK.ftex(razon(p.u, w))}\\,\\mathbf{u}$` : 'no es paralelo'}`).join('; '),
    fondo(K, p, f) {
      let h = K.t(34, 20, 'u', 'tg') + LK.vec(K, 14, 28, p.u);
      p.ws.forEach((w, i) => {
        h += K.t(CX[i] + 20, 20, `w${'₁₂₃'[i]}`, 'ta') + LK.vec(K, CX[i], 28, w) + K.t(CX[i] + 20, 122, 'w = k·u, k:', 's tm');
        const k = razon(p.u, w);
        h += K.f(f, k ? K.t(CX[i] + 20, 190, `w = ${LK.ftxt(k)}·u`, 's to') : K.t(CX[i] + 20, 186, 'razones', 's tf') + K.t(CX[i] + 20, 202, 'distintas', 's tf'));
      });
      return h + K.l(64, 28, 64, 104, 'ls');
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k]?.[0] !== m); return p.trampas?.[`${i}:${q[i]?.[0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- combinación lineal: la rejilla oblicua de v₁ y v₂
  // Se arrastra el punto c₁v₁ + c₂v₂ por los nudos de la rejilla oblicua hasta llegar a b.  v { c1, c2 }
  //   params { v1, v2, b, n (rango de los coeficientes, 3), ini: [c1, c2], ok }
  const PO = p => {
    const n = p.n || 3, mx = n * (Math.abs(p.v1[0]) + Math.abs(p.v2[0])), my = n * (Math.abs(p.v1[1]) + Math.abs(p.v2[1]));
    const u = Math.min(16, Math.floor(150 / mx), Math.floor(104 / my)), X = Math.floor(158 / u), Y = Math.floor(112 / u);
    return LK.plano({ x0: -X, x1: X, y0: -Y, y1: Y }, 170, 126, u);
  };
  const comb = (p, c1, c2) => [c1 * p.v1[0] + c2 * p.v2[0], c1 * p.v1[1] + c2 * p.v2[1]];
  XG.figura('lv-rejilla-oblicua', {
    ini: p => ({ c1: p.ini[0], c2: p.ini[1] }),
    manijas: p => {
      const P = PO(p), n = p.n || 3, D = p.v1[0] * p.v2[1] - p.v2[0] * p.v1[1];
      return [{ k: ['c1', 'c2'], min: [-n, -n], max: [n, n], paso: 1, en: v => { const q = comb(p, v.c1, v.c2); return [P.X(q[0]), P.Y(q[1])]; },
        de: (x, y) => { const X = (x - P.ox) / P.u, Y = (P.oy - y) / P.u; return [(X * p.v2[1] - p.v2[0] * Y) / D, (p.v1[0] * Y - X * p.v1[1]) / D]; } }];
    },
    ok: (v, p) => igual(comb(p, v.c1, v.c2), p.b),
    sol: p => { const D = p.v1[0] * p.v2[1] - p.v2[0] * p.v1[1]; return { c1: (p.b[0] * p.v2[1] - p.v2[0] * p.b[1]) / D, c2: (p.v1[0] * p.b[1] - p.b[0] * p.v1[1]) / D }; },
    texto: p => { const s = GAMES['lv-rejilla-oblicua'].solve(p); return `$${s.c1}\\,\\mathbf{v}_1 + ${s.c2 < 0 ? `(${s.c2})` : s.c2}\\,\\mathbf{v}_2 = ${tupT(p.b)}$`; },
    alto: () => 252, pie: 'Arrastra el punto por los nudos de la rejilla inclinada.',
    dib(v, K, p, f) {
      const P = PO(p), n = (p.n || 3) + 1, q1 = esc(v.c1, p.v1), q = comb(p, v.c1, v.c2), ok = igual(q, p.b);
      let h = LK.rejilla(K, P, { cada: P.u < 14 ? 4 : 2 }) + '<g opacity="0.4">';
      for (let k = -n; k <= n; k++) {
        const a = comb(p, k, -n), b = comb(p, k, n), c = comb(p, -n, k), d = comb(p, n, k);
        h += K.l(P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), 'lg') + K.l(P.X(c[0]), P.Y(c[1]), P.X(d[0]), P.Y(d[1]), 'lo');
      }
      h += '</g>' + fl(K, P, [0, 0], p.v1, 'lg gr', 'v₁') + fl(K, P, [0, 0], p.v2, 'lo gr', 'v₂');
      h += fl(K, P, [0, 0], q1, 'lg d') + fl(K, P, q1, q, 'lo d') + K.t(8, 16, `${sg(v.c1)}·v₁ + ${sg(v.c2)}·v₂`, 's tm', 'start');
      return h + K.f(f, marca(K, P, p.b, 'b', 'fF') + K.t(332, 16, `= ${tup(q)} ${ok ? '✓' : `✗ (b = ${tup(p.b)})`}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$${v.c1}\\,\\mathbf{v}_1 + (${v.c2})\\,\\mathbf{v}_2 = ${tupT(comb(p, v.c1, v.c2))}$`,
    aviso(v, p) {
      const q = comb(p, v.c1, v.c2), s = GAMES['lv-rejilla-oblicua'].solve(p);
      if (v.c1 === s.c2 && v.c2 === s.c1) return 'Cambiaste los papeles: ese es el número de tramos de v₂ puesto en v₁. Cada coeficiente va con su propio vector.';
      return `Con esos coeficientes llegas a ${tup(q)}, y b = ${tup(p.b)}. Busca en la rejilla inclinada el nudo que cae en b.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ combinación en ℝ³: dos ingredientes, tres nutrientes
  // Dos perillas (porciones de cada ingrediente) llenan tres barras; la combinación tiene que dar el vector b.  v { c1, c2 }
  //   params { v1, v2, b, et: [nombre de cada componente], nom: [ingrediente 1, ingrediente 2], ini: [c1, c2], max, ok }
  const yB = i => 22 + i * 42;
  XG.figura('lv-dieta-barras', {
    ini: p => ({ c1: p.ini[0], c2: p.ini[1] }),
    manijas: p => [{ k: 'c1', min: 0, max: p.max || 6, paso: 1, et: `porciones de ${p.nom[0]}` }, { k: 'c2', min: 0, max: p.max || 6, paso: 1, et: `porciones de ${p.nom[1]}` }],
    ok: (v, p) => p.b.every((x, i) => v.c1 * p.v1[i] + v.c2 * p.v2[i] === x),
    sol: p => { const D = p.v1[0] * p.v2[1] - p.v2[0] * p.v1[1]; return { c1: (p.b[0] * p.v2[1] - p.v2[0] * p.b[1]) / D, c2: (p.v1[0] * p.b[1] - p.b[0] * p.v1[1]) / D }; },
    texto: p => { const s = GAMES['lv-dieta-barras'].solve(p); return `$${s.c1}\\,\\mathbf{v}_1 + ${s.c2}\\,\\mathbf{v}_2 = ${tupT(p.b)}$`; },
    alto: () => 262, ms: 1500,
    dib(v, K, p, f) {
      const M = (p.max || 6) * Math.max(...p.v1.map((x, i) => x + p.v2[i])), s = 236 / M, X0 = 90;
      let h = '';
      for (let k = 0; k <= M; k++) h += K.l(X0 + k * s, 146, X0 + k * s, k % 5 ? 150 : 154, 'lm');
      for (let k = 0; k <= M; k += 5) h += K.t(X0 + k * s, 166, `${k}`, 's tm');
      p.et.forEach((et, i) => {
        const a = v.c1 * p.v1[i], b = v.c2 * p.v2[i], ok = a + b === p.b[i];
        h += K.t(X0 - 8, yB(i) + 15, et, 's', 'end') + K.r(X0, yB(i), M * s, 22, 'fn', 4) + K.r(X0, yB(i), a * s, 22, 'fa', 4) + K.r(X0 + a * s, yB(i), b * s, 22, 'fg', 4);
        h += K.f(f, K.l(X0 + p.b[i] * s, yB(i) - 4, X0 + p.b[i] * s, yB(i) + 26, 'lf gr') + K.t(332, yB(i) + 36, `${v.c1}·${p.v1[i]} + ${v.c2}·${p.v2[i]} = ${a + b} ${ok ? '✓' : `✗ (pide ${p.b[i]})`}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
      });
      return h;
    },
    lee: (v, p) => `$${v.c1}\\,${'\\begin{bmatrix}' + p.v1.join(' \\\\ ') + '\\end{bmatrix}'} + ${v.c2}\\,${'\\begin{bmatrix}' + p.v2.join(' \\\\ ') + '\\end{bmatrix}'} = ${'\\begin{bmatrix}' + p.v1.map((x, i) => v.c1 * x + v.c2 * p.v2[i]).join(' \\\\ ') + '\\end{bmatrix}'}$`,
    aviso(v, p) {
      const mal = p.et.filter((_, i) => v.c1 * p.v1[i] + v.c2 * p.v2[i] !== p.b[i]);
      if (mal.length < 3) return `Cuadra lo demás, pero no ${mal.join(' ni ')}: las tres componentes tienen que cumplirse a la vez.`;
      return 'Ninguna componente da lo pedido todavía: compara cada barra con su número del enunciado.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------ en movimiento: un robot que solo da pasos v₁ y v₂
  // El robot da a pasos v₁ fijos; se elige cuántos pasos v₂ da después y al soltar camina.  tiro { q, v1, v2, a, b, r }
  const PR = LK.plano({ x0: -6, x1: 9, y0: -4, y1: 9 }, 128, 176, 15);
  const robot = (K, x, y) => K.r(x - 8, y - 9, 16, 12, 'fk', 3) + K.c(x - 4, y + 5, 3, 'fn') + K.c(x + 4, y + 5, 3, 'fn') + K.l(x, y - 9, x, y - 14, 'lm') + K.c(x, y - 15, 2, 'fA');
  const bandera = (K, x, y) => K.l(x, y, x, y - 22, 'lm gr') + K.p([[x, y - 22], [x + 14, y - 17], [x, y - 12]], 'fF');
  XG.tiros('lv-robot-pasos', {
    perilla: () => ({ et: 'Pasos de v₂', min: 0, max: 6, cara: v => v, lee: v => `${v} pasos de v₂` }),
    meta: t => t.r, alto: 246, ms: 1800, pie: 'Fija los pasos de v₂ y suelta: el robot camina.',
    dib(t, v, K, p, f) {
      let h = LK.rejilla(K, PR, { sin: true }) + K.t(8, 16, `v₁ = ${tup(t.v1)}   v₂ = ${tup(t.v2)}   primero ${t.a} pasos de v₁`, 's tm', 'start');
      h += bandera(K, PR.X(t.b[0]), PR.Y(t.b[1]));
      if (v == null) return h + robot(K, PR.X(0), PR.Y(0));
      const g1 = Math.min(1, f * 2), g2 = Math.max(0, f * 2 - 1), A = esc(t.a, t.v1);
      for (let k = 0; k < t.a; k++) if (g1 * t.a > k) { const a = esc(k, t.v1), b = esc(Math.min(k + 1, g1 * t.a), t.v1); h += fl(K, PR, a, b, 'lg gr'); }
      for (let k = 0; k < v; k++) if (g2 * v > k) { const a = suma(A, esc(k, t.v2)), b = suma(A, esc(Math.min(k + 1, g2 * v), t.v2)); h += fl(K, PR, a, b, 'lo gr'); }
      const pos = g2 > 0 ? suma(A, esc(g2 * v, t.v2)) : esc(g1 * t.a, t.v1), fin = suma(A, esc(v, t.v2)), ok = v === t.r;
      return h + robot(K, PR.X(pos[0]), PR.Y(pos[1])) + K.f(f * 4 - 3, K.t(332, 242, `llega a ${tup(fin)} ${ok ? '✓' : '✗'}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => `Con ${v} pasos de v₂ el robot llega a ${tup(suma(esc(t.a, t.v1), esc(v, t.v2)))}; la bandera está en ${tup(t.b)}.`,
    cuenta: t => `$${t.a}\\,\\mathbf{v}_1 + ${t.r}\\,\\mathbf{v}_2 = ${tupT(t.b)}$`,
  });
})();
;
//#archivo js/games/lin-escena-2.js
// Álgebra Lineal · juegos de la lección lin-2 «Producto punto, norma y ángulo» (spec 2026-12-07-curso-algebra-lineal).
// El producto punto multiplica componente con componente y suma; de él salen el largo (norma), la distancia, el vector unitario
// y el ángulo; su signo dice si el ángulo es agudo, recto u obtuso, y Cauchy-Schwarz lo acota. Armazones de figura-kit.js
// dibujados con el kit LK (js/games/lin-kit.js) y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const sg = LK.menos;
  const tup = v => `(${v.map(x => LK.ftxt(x)).join(', ')})`;
  const tupT = v => `(${v.map(x => LK.ftex(x)).join(', ')})`;
  const fl = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const n2 = a => dot(a, a);
  const grados = (a, b) => Math.round(Math.acos(Math.max(-1, Math.min(1, dot(a, b) / Math.sqrt(n2(a) * n2(b))))) * 180 / Math.PI);
  const marca = (K, P, q, et, cls = 'fk') => K.c(P.X(q[0]), P.Y(q[1]), 5, cls) + (et ? K.t(P.X(q[0]) + 8, P.Y(q[1]) - 8, et, 's', 'start') : '');
  const arcoEntre = (K, P, a, b, r, cls = 'fa') => K.ang([P.X(0), P.Y(0)], [P.X(a[0]), P.Y(a[1])], [P.X(b[0]), P.Y(b[1])], r, '', cls);

  // ------------------------------------------------------------------------ el producto punto como una cuenta de compras
  // Cantidades q y precios p (dos vectores de ℝ³): se arrastra cada producto q_i·p_i y la suma q·p.
  //   params { q, p, et: [nombre de cada renglón], metas, fichas, mira: [4 avisos], trampas, ok }
  const yC = i => 47 + i * 46;
  XG.rotula('lv-canasta-punto', {
    slots: () => [0, 1, 2].map(i => ({ x: 262, y: yC(i), w: 66, h: 40 })).concat([{ x: 262, y: 196, w: 66, h: 40 }]),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 222,
    texto: p => `$\\mathbf{q} \\cdot \\mathbf{p} = ${p.q.map((x, i) => `${x} \\cdot ${p.p[i]}`).join(' + ')} = ${dot(p.q, p.p)}$`,
    fondo(K, p, f) {
      let h = K.t(96, 16, 'q', 'ta') + K.t(158, 16, 'p', 'tg') + LK.vec(K, 76, 20, p.q, { h: 46 }) + LK.vec(K, 138, 20, p.p, { h: 46, cls: () => 'tg' });
      p.et.forEach((et, i) => { h += K.t(68, yC(i) + 5, et, 's tm', 'end') + K.t(126, yC(i) + 5, '·', 'tm') + K.t(222, yC(i) + 5, '→', 'tm'); });
      h += K.l(190, 174, 332, 174, 'lm') + K.t(222, 201, 'q · p =', 'ta', 'end');
      return h + K.f(f, K.t(8, 201, `${p.q.map((x, i) => x * p.p[i]).join(' + ')}`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k]?.[0] !== m); return p.trampas?.[`${i}:${q[i]?.[0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ la norma en 3D: ¿a qué altura vuela el dron?
  // El dron está a a metros al este y b al norte, atado al origen con una cuerda tensa de L metros. Se arrastra su altura z.
  //   v { z }   params { xy: [a, b], L, zmax, u (escala, 20), ini, ok }
  const cam = p => LK.p3({ cx: 150, cy: 196, u: p.u || 20, az: 35, el: 22 });
  const dron = (K, x, y) => K.r(x - 11, y - 3, 22, 6, 'fk', 3) + K.l(x - 15, y - 7, x - 5, y - 7, 'lm gr') + K.l(x + 5, y - 7, x + 15, y - 7, 'lm gr');
  XG.figura('lv-dron-altura', {
    ini: p => ({ z: p.ini }),
    manijas: p => { const C = cam(p), y0 = C.P([p.xy[0], p.xy[1], 0])[1], k = C.u * Math.cos(C.el * Math.PI / 180);
      return [{ k: 'z', min: 0, max: p.zmax || 8, paso: 1, rot: v => sg(v.z), en: v => C.P([p.xy[0], p.xy[1], v.z]), de: (x, y) => (y0 - y) / k }]; },
    ok: (v, p) => n2([...p.xy, v.z]) === p.L * p.L,
    sol: p => ({ z: Math.sqrt(p.L * p.L - n2(p.xy)) }),
    texto: p => { const z = Math.sqrt(p.L * p.L - n2(p.xy)); return `$z = ${z}$: $\\sqrt{${p.xy[0]}^2 + ${p.xy[1]}^2 + ${z}^2} = ${p.L}$`; },
    alto: () => 250, pie: 'Sube o baja el dron: la cuerda sale del origen.',
    dib(v, K, p, f) {
      const C = cam(p), [a, b] = p.xy, O = C.P([0, 0, 0]), A = C.P([a, 0, 0]), B = C.P([a, b, 0]), D = C.P([a, b, v.z]), s2 = n2([a, b, v.z]), ok = s2 === p.L * p.L;
      let h = LK.ejes3(K, C, Math.max(a, b) + 2) + K.p([O, A, B, C.P([0, b, 0])], 'fn');
      h += K.l(O[0], O[1], A[0], A[1], 'lg gr') + K.l(A[0], A[1], B[0], B[1], 'lo gr') + K.l(B[0], B[1], D[0], D[1], 'lm d');
      h += K.t((O[0] + A[0]) / 2, (O[1] + A[1]) / 2 + 16, `${a}`, 's tg') + K.t((A[0] + B[0]) / 2 + 10, (A[1] + B[1]) / 2 + 12, `${b}`, 's to');
      h += K.l(O[0], O[1], D[0], D[1], 'la gr') + dron(K, D[0], D[1] - 14) + K.t(8, 16, `cuerda: ${p.L} m`, 'ta', 'start');
      return h + K.f(f, K.t(332, 16, `‖v‖² = ${a}² + ${b}² + ${v.z}² = ${s2}`, `s ${ok ? 'to' : 'tf'}`, 'end') + K.t(332, 34, `${ok ? '✓' : '✗'} la cuerda pide ${p.L}² = ${p.L * p.L}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\|\\mathbf{v}\\| = \\sqrt{${p.xy[0]}^2 + ${p.xy[1]}^2 + ${v.z}^2} = \\sqrt{${n2([...p.xy, v.z])}}$`,
    aviso: (v, p) => { const s = n2([...p.xy, v.z]); return s > p.L * p.L ? `Con z = ${v.z}, ‖v‖ = √${s}: más que ${p.L}, la cuerda no alcanza.` : `Con z = ${v.z}, ‖v‖ = √${s}: menos que ${p.L}, la cuerda quedaría floja.`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- distancia: un punto a la misma distancia de dos
  // Se arrastra el punto P hasta que su distancia a A y a B sea d.  v { x, y }   params { A, B, d, ini, ok }
  const PE = LK.plano({ x0: -7, x1: 7, y0: -5, y1: 5 }, 170, 120, 20);
  const d2 = (a, b) => n2(a.map((x, i) => x - b[i]));
  XG.figura('lv-equidista', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-6, -4], max: [6, 4], paso: 1, en: v => [PE.X(v.x), PE.Y(v.y)], de: (x, y) => [(x - PE.ox) / PE.u, (PE.oy - y) / PE.u] }],
    ok: (v, p) => d2([v.x, v.y], p.A) === p.d * p.d && d2([v.x, v.y], p.B) === p.d * p.d,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$P = ${tupT(p.sol)}$: $\\|P - A\\| = \\|P - B\\| = ${p.d}$`,
    alto: () => 240, pie: 'Arrastra la antena P.',
    dib(v, K, p, f) {
      const q = [v.x, v.y], a = d2(q, p.A), b = d2(q, p.B), D = p.d * p.d;
      let h = LK.rejilla(K, PE) + marca(K, PE, p.A, 'A', 'fG') + marca(K, PE, p.B, 'B', 'fO');
      h += K.l(PE.X(v.x), PE.Y(v.y), PE.X(p.A[0]), PE.Y(p.A[1]), 'lg d') + K.l(PE.X(v.x), PE.Y(v.y), PE.X(p.B[0]), PE.Y(p.B[1]), 'lo d');
      return h + K.f(f, K.arc(PE.X(p.A[0]), PE.Y(p.A[1]), p.d * PE.u, 0, 360, 'lg') + K.arc(PE.X(p.B[0]), PE.Y(p.B[1]), p.d * PE.u, 0, 360, 'lo')
        + K.r(196, 6, 140, 42, 'fc', 6) + K.t(332, 22, `‖P − A‖² = ${a} ${a === D ? '✓' : '✗'}`, `s ${a === D ? 'to' : 'tf'}`, 'end') + K.t(332, 40, `‖P − B‖² = ${b} ${b === D ? '✓' : '✗'}`, `s ${b === D ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\|P - A\\|^2 = ${d2([v.x, v.y], p.A)}$, $\\|P - B\\|^2 = ${d2([v.x, v.y], p.B)}$`,
    aviso: (v, p) => `Desde tu punto, ‖P − A‖² = ${d2([v.x, v.y], p.A)} y ‖P − B‖² = ${d2([v.x, v.y], p.B)}; los dos tienen que dar ${p.d}² = ${p.d * p.d}.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ el ángulo: un panel a 45° de la viga
  // Se arrastra la punta de w hasta que forme 45° con u (cos θ = 1/√2, sin raíces: 2(u·w)² = ‖u‖²‖w‖² y u·w > 0).
  //   v { x, y }   params { u, sol, ini, ok }
  const PG = LK.plano({ x0: -6, x1: 6, y0: -5, y1: 5 }, 170, 120, 20);
  const a45 = (u, w) => n2(w) > 0 && dot(u, w) > 0 && 2 * dot(u, w) ** 2 === n2(u) * n2(w);
  XG.figura('lv-angulo-panel', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-5, -5], max: [5, 5], paso: 1, en: v => [PG.X(v.x), PG.Y(v.y)], de: (x, y) => [(x - PG.ox) / PG.u, (PG.oy - y) / PG.u] }],
    ok: (v, p) => a45(p.u, [v.x, v.y]),
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$\\mathbf{w} = ${tupT(p.sol)}$: $\\cos\\theta = \\tfrac{${dot(p.u, p.sol)}}{\\sqrt{${n2(p.u)}}\\,\\sqrt{${n2(p.sol)}}} = \\tfrac{1}{\\sqrt{2}}$`,
    alto: () => 240, pie: 'Arrastra la punta de w.',
    dib(v, K, p, f) {
      const w = [v.x, v.y], ok = a45(p.u, w);
      let h = LK.rejilla(K, PG) + fl(K, PG, [0, 0], p.u, 'lg gr', 'u') + fl(K, PG, [0, 0], w, 'la gr', 'w');
      if (!n2(w)) return h;
      return h + K.f(f, arcoEntre(K, PG, p.u, w, 26) + K.r(200, 6, 136, 42, 'fc', 6) + K.t(332, 22, `u·w = ${sg(dot(p.u, w))}`, 's', 'end')
        + K.t(332, 40, `θ ≈ ${grados(p.u, w)}° ${ok ? '✓' : '✗'}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const w = [v.x, v.y]; return n2(w) ? `$\\cos\\theta = \\tfrac{${dot(p.u, w)}}{\\sqrt{${n2(p.u)}}\\,\\sqrt{${n2(w)}}}$` : '$\\mathbf{w} = \\mathbf{0}$'; },
    aviso(v, p) {
      const w = [v.x, v.y];
      if (!n2(w)) return 'El vector cero no tiene dirección: no forma ningún ángulo.';
      const g = grados(p.u, w);
      if (g === 45) return 'Ese ángulo se ve de 45°, pero la cuenta exacta no da 1/√2: revisa con 2(u·w)² = ‖u‖²‖w‖².';
      return `El ángulo entre u y w mide unos ${g}°: ${g > 45 ? 'ciérralo' : 'ábrelo'} hasta 45°.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------ signo y Cauchy-Schwarz: el rumbo con el producto más extremo
  // w recorre los 12 puntos enteros de la circunferencia de radio 5; se busca el que da u·w más pequeño (o más grande).
  //   v { i }   params { u, modo: 'min' | 'max', ini, ok }
  const PC = LK.plano({ x0: -6, x1: 6, y0: -6, y1: 6 }, 170, 126, 18);
  const RUEDA = [[5, 0], [4, 3], [3, 4], [0, 5], [-3, 4], [-4, 3], [-5, 0], [-4, -3], [-3, -4], [0, -5], [3, -4], [4, -3]];
  const ext = p => { const vs = RUEDA.map(w => dot(p.u, w)), m = p.modo === 'max' ? Math.max(...vs) : Math.min(...vs); return vs.indexOf(m); };
  XG.figura('lv-cauchy-extremo', {
    ini: p => ({ i: p.ini }),
    manijas: () => [{ k: 'i', min: 0, max: 11, paso: 1, en: v => [PC.X(RUEDA[v.i][0]), PC.Y(RUEDA[v.i][1])],
      de: (x, y) => { const g = Math.atan2(PC.oy - y, x - PC.ox); let b = 0, m = 9; RUEDA.forEach((w, k) => { const d = Math.abs(((Math.atan2(w[1], w[0]) - g + 3 * Math.PI) % (2 * Math.PI)) - Math.PI); if (d < m) { m = d; b = k; } }); return b; } }],
    ok: (v, p) => v.i === ext(p),
    sol: p => ({ i: ext(p) }),
    texto: p => { const w = RUEDA[ext(p)]; return `$\\mathbf{w} = ${tupT(w)}$: $\\mathbf{u} \\cdot \\mathbf{w} = ${dot(p.u, w)} = ${p.modo === 'max' ? '' : '-'}\\|\\mathbf{u}\\|\\,\\|\\mathbf{w}\\|$`; },
    alto: () => 252, pie: 'Gira w por la circunferencia: siempre mide 5.',
    dib(v, K, p, f) {
      const w = RUEDA[v.i], d = dot(p.u, w), N = Math.sqrt(n2(p.u)) * 5, ok = v.i === ext(p), k = d / n2(p.u);
      let h = LK.rejilla(K, PC, { sin: true }) + K.arc(PC.X(0), PC.Y(0), 5 * PC.u, 0, 360, 'lm d') + RUEDA.map(q => K.c(PC.X(q[0]), PC.Y(q[1]), 2.5, 'fn')).join('');
      h += fl(K, PC, [0, 0], p.u, 'lg gr', 'u') + fl(K, PC, [0, 0], w, 'la gr', 'w');
      return h + K.f(f, K.l(PC.X(w[0]), PC.Y(w[1]), PC.X(k * p.u[0]), PC.Y(k * p.u[1]), 'lm d') + K.l(PC.X(0), PC.Y(0), PC.X(k * p.u[0]), PC.Y(k * p.u[1]), `${d < 0 ? 'lf' : 'lo'} gr`)
        + K.r(196, 4, 140, 42, 'fc', 6) + K.t(332, 20, `u·w = ${sg(d)} ${ok ? '✓' : '✗'}`, `s ${ok ? 'to' : 'tf'}`, 'end') + K.t(332, 38, `−${N} ≤ u·w ≤ ${N}`, 's tm', 'end'));
    },
    lee: (v, p) => `$\\mathbf{u} \\cdot \\mathbf{w} = ${p.u[0]} \\cdot ${RUEDA[v.i][0] < 0 ? `(${RUEDA[v.i][0]})` : RUEDA[v.i][0]} + ${p.u[1]} \\cdot ${RUEDA[v.i][1] < 0 ? `(${RUEDA[v.i][1]})` : RUEDA[v.i][1]} = ${dot(p.u, RUEDA[v.i])}$`,
    aviso(v, p) {
      const d = dot(p.u, RUEDA[v.i]), max = p.modo === 'max';
      if (d === 0) return 'Ese rumbo es perpendicular a u: el producto punto vale 0, ni a favor ni en contra.';
      if ((d > 0) !== max) return `u·w = ${sg(d)}: el ángulo es ${d > 0 ? 'agudo y el producto positivo' : 'obtuso y el producto negativo'}. Se pide el ${max ? 'más grande' : 'más negativo'}: ve hacia el otro lado.`;
      return `u·w = ${sg(d)}: va bien, pero todavía no es el ${max ? 'mayor' : 'menor'} posible. El extremo llega cuando w queda en la misma recta que u.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- el vector unitario: dirección de largo 1
  // Se arrastra la norma de w y las dos componentes de ŵ = w/‖w‖.   params { w, metas, fichas, mira, trampas, ok }
  const UP = { ox: 150, oy: 198, u: 13 };
  XG.rotula('lv-unitario-dirige', {
    slots: () => [50, 110, 170].map(y => ({ x: 296, y, w: 70, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 222,
    texto: p => { const N = Math.sqrt(n2(p.w)); return `$\\|\\mathbf{w}\\| = ${N}$, $\\hat{\\mathbf{w}} = ${tupT(p.w.map(x => LK.F(x, N)))}$`; },
    fondo(K, p, f) {
      const X = x => UP.ox + x * UP.u, Y = y => UP.oy - y * UP.u, N = Math.sqrt(n2(p.w)), tip = [X(p.w[0]), Y(p.w[1])];
      let h = K.l(14, UP.oy, 206, UP.oy, 'lm') + K.l(UP.ox, 10, UP.ox, 214, 'lm') + K.arc(UP.ox, UP.oy, UP.u, 0, 360, 'lm d');
      h += LK.flecha(K, UP.ox, UP.oy, tip[0], tip[1], 'la gr', 'w') + K.t(tip[0] + 2, tip[1] + 22, `(${p.w.map(sg).join(', ')})`, 's ta', 'start');
      h += K.t(254, 55, '‖w‖ =', 'ta', 'end') + K.t(254, 115, 'ŵ₁ =', 'to', 'end') + K.t(254, 175, 'ŵ₂ =', 'to', 'end');
      return h + K.f(f, LK.flecha(K, UP.ox, UP.oy, X(p.w[0] / N), Y(p.w[1] / N), 'lo gr') + K.t(UP.ox + 18, UP.oy - 4, 'ŵ', 'to', 'start')
        + K.t(8, 16, `w = ${N}·ŵ`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k]?.[0] !== m); return p.trampas?.[`${i}:${q[i]?.[0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------ en movimiento: el trabajo de una fuerza sobre una rampa
  // La fuerza es F = (fx, k); el carrito sube por d. Se fija k y al soltar sube: el trabajo F·d llena la barra.
  //   tiro { q, fx, d: [dx, dy], W, r }
  const S0 = [42, 176], SU = 26, BX = 300, B0 = 190, BS = 5;
  XG.tiros('lv-trabajo-rampa', {
    perilla: () => ({ et: 'Componente vertical de la fuerza, k', min: 0, max: 8, cara: v => v, lee: v => `F = (·, ${v})` }),
    meta: t => t.r, alto: 210, ms: 1700, pie: 'Fija k y suelta: el carrito sube y la barra mide el trabajo.',
    dib(t, v, K, p, f) {
      const E = [S0[0] + t.d[0] * SU, S0[1] - t.d[1] * SU], yW = B0 - t.W * BS;
      let h = K.l(14, S0[1], 270, S0[1], 'lm') + K.p([S0, E, [E[0], S0[1]]], 'fn') + K.l(S0[0], S0[1], E[0], E[1], 'lm gr');
      h += K.t(8, 16, `d = ${tup(t.d)}`, 's tm', 'start') + K.r(BX - 12, B0 - 160, 24, 160, 'fc', 4) + K.l(BX - 18, yW, BX + 18, yW, 'lf gr') + K.t(BX - 20, yW + 4, `${t.W} J`, 's tf', 'end');
      const g = v == null ? 0 : f, c = [S0[0] + (E[0] - S0[0]) * g, S0[1] + (E[1] - S0[1]) * g];
      h += K.r(c[0] - 12, c[1] - 16, 24, 14, 'fk', 3) + K.c(c[0] - 6, c[1] - 2, 3, 'fn') + K.c(c[0] + 6, c[1] - 2, 3, 'fn');
      if (v == null) return h + LK.flecha(K, c[0], c[1] - 9, c[0] + t.fx * 8, c[1] - 9, 'la gr') + K.t(8, 34, `F = (${sg(t.fx)}, k)`, 's ta', 'start');
      const W = t.fx * t.d[0] + v * t.d[1], ok = v === t.r;
      h += LK.flecha(K, c[0], c[1] - 9, c[0] + t.fx * 8, c[1] - 9 - v * 8, 'la gr', `(${sg(t.fx)}, ${v})`);
      h += K.r(BX - 12, B0 - Math.max(0, W) * BS * f, 24, Math.max(0, W) * BS * f, f >= 1 ? (ok ? 'fo' : 'ff') : 'fa', 4);
      return h + K.f(f * 3 - 2, K.t(BX + 16, Math.max(24, B0 - Math.max(0, W) * BS - 6), `${W} J`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const W = t.fx * t.d[0] + v * t.d[1]; return `Con k = ${v} el trabajo es F·d = ${sg(t.fx)}·${t.d[0]} + ${v}·${t.d[1]} = ${W} J; se pedían ${t.W} J.`; },
    cuenta: t => `$${t.fx < 0 ? `(${t.fx})` : t.fx} \\cdot ${t.d[0]} + k \\cdot ${t.d[1]} = ${t.W} \\;\\Rightarrow\\; k = ${t.r}$`,
  });
})();
;
//#archivo js/games/lin-escena-3.js
// Álgebra Lineal · juegos de la lección lin-3 «Ortogonalidad y proyección» (spec 2026-12-07-curso-algebra-lineal).
// Ortogonales si el producto punto es cero; la proyección es la sombra perpendicular y deja una componente ortogonal; un plano se
// describe con su normal, la distancia a un plano sale de la normal y el producto cruz da un vector perpendicular a dos. Armazones
// de figura-kit.js dibujados con el kit LK (js/games/lin-kit.js) y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const sg = LK.menos;
  const tup = v => `(${v.map(x => LK.ftxt(x)).join(', ')})`;
  const tupT = v => `(${v.map(x => LK.ftex(x)).join(', ')})`;
  const fl = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const n2 = a => dot(a, a);
  const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const resta = (a, b) => a.map((x, i) => x - b[i]);
  const mas = (a, b) => a.map((x, i) => x + b[i]);
  const por = (c, a) => a.map(x => c * x);
  // Escuadra del ángulo recto en el vértice V (px) entre las direcciones a y b (px), de lado s.
  const escuadra = (K, V, a, b, s = 9) => {
    const na = Math.hypot(...a) || 1, nb = Math.hypot(...b) || 1, A = [a[0] / na * s, a[1] / na * s], B = [b[0] / nb * s, b[1] / nb * s];
    return K.pl([[V[0] + A[0], V[1] + A[1]], [V[0] + A[0] + B[0], V[1] + A[1] + B[1]], [V[0] + B[0], V[1] + B[1]]], 'lm');
  };
  const ecPlano = (n, d) => {
    let s = '';
    n.forEach((a, i) => { if (!a) return; const t = `${Math.abs(a) === 1 ? '' : Math.abs(a)}${'xyz'[i]}`; s += s ? `${a < 0 ? ' − ' : ' + '}${t}` : `${a < 0 ? '−' : ''}${t}`; });
    return `${s} = ${sg(d)}`;
  };
  // Dos direcciones dentro del plano de normal n (para dibujarlo), de largo 1.
  const base = n => {
    const e = Math.abs(n[2]) < 0.9 * Math.sqrt(n2(n)) ? [0, 0, 1] : [1, 0, 0], a = cruz(n, e), b = cruz(n, a), u = x => por(1 / Math.sqrt(n2(x)), x);
    return [u(a), u(b)];
  };

  // ------------------------------------------------------------------------- ortogonales: la viga perpendicular
  // Se arrastra la punta de w hasta que u·w = 0 (sin que w sea el vector cero).  v { x, y }   params { u, sol, ini, ok }
  const PO = LK.plano({ x0: -7, x1: 7, y0: -6, y1: 6 }, 170, 120, 17);
  XG.figura('lv-gira-ortogonal', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-6, -6], max: [6, 6], paso: 1, en: v => [PO.X(v.x), PO.Y(v.y)], de: (x, y) => [(x - PO.ox) / PO.u, (PO.oy - y) / PO.u] }],
    ok: (v, p) => (v.x || v.y) && dot(p.u, [v.x, v.y]) === 0,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$\\mathbf{w} = ${tupT(p.sol)}$ (o un múltiplo distinto de cero): $\\mathbf{u} \\cdot \\mathbf{w} = 0$`,
    alto: () => 240, pie: 'Arrastra la punta de la viga w.',
    dib(v, K, p, f) {
      const w = [v.x, v.y], d = dot(p.u, w), ok = (v.x || v.y) && d === 0;
      let h = LK.rejilla(K, PO) + K.l(PO.X(-6 * p.u[0] / 3), PO.Y(-6 * p.u[1] / 3), PO.X(6 * p.u[0] / 3), PO.Y(6 * p.u[1] / 3), 'lg d');
      h += fl(K, PO, [0, 0], p.u, 'lg gr', 'u') + fl(K, PO, [0, 0], w, 'la gr', 'w');
      return h + K.f(f, (ok ? escuadra(K, [PO.X(0), PO.Y(0)], [p.u[0], -p.u[1]], [w[0], -w[1]], 11) : '') + K.r(214, 4, 122, 26, 'fc', 6)
        + K.t(330, 22, `u·w = ${sg(d)} ${ok ? '✓' : '✗'}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\mathbf{u} \\cdot \\mathbf{w} = ${p.u[0]} \\cdot ${v.x < 0 ? `(${v.x})` : v.x} + ${p.u[1] < 0 ? `(${p.u[1]})` : p.u[1]} \\cdot ${v.y < 0 ? `(${v.y})` : v.y} = ${dot(p.u, [v.x, v.y])}$`,
    aviso(v, p) {
      if (!v.x && !v.y) return 'El vector cero es ortogonal a todo, pero no es una viga: elige un w que tenga largo.';
      const d = dot(p.u, [v.x, v.y]);
      return d > 0 ? `u·w = ${d}: es positivo, así que el ángulo todavía es agudo. Ábrelo.` : `u·w = ${sg(d)}: es negativo, así que el ángulo es obtuso. Ciérralo.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- proyección: la sombra perpendicular sobre v
  // Se desliza el pie S = t·v por la recta de v hasta que u − S quede perpendicular a v.  v { t }
  //   params { u, v, tmin, tmax, ini, ok }   (t va de medio en medio)
  const PS = LK.plano({ x0: -3, x1: 9, y0: -2, y1: 8 }, 98, 206, 24);
  const tSol = p => LK.F.div(LK.dot(p.u, p.v), LK.dot(p.v, p.v));
  XG.figura('lv-sombra-proyeccion', {
    ini: p => ({ t: p.ini }),
    manijas: p => [{ k: 't', min: p.tmin, max: p.tmax, paso: 0.5, rot: v => LK.ftxt(LK.F(v.t)), en: v => [PS.X(v.t * p.v[0]), PS.Y(v.t * p.v[1])],
      de: (x, y) => ((x - PS.ox) / PS.u * p.v[0] + (PS.oy - y) / PS.u * p.v[1]) / n2(p.v) }],
    ok: (v, p) => LK.F.eq(LK.F(v.t), tSol(p)),
    sol: p => ({ t: LK.F.val(tSol(p)) }),
    texto: p => { const t = tSol(p); return `$\\operatorname{proy}_{\\mathbf{v}}\\mathbf{u} = \\tfrac{${dot(p.u, p.v)}}{${n2(p.v)}}\\,\\mathbf{v} = ${tupT(p.v.map(x => LK.F.mul(t, x)))}$`; },
    alto: () => 262, pie: 'Desliza el pie de la sombra por la recta de v.',
    dib(v, K, p, f) {
      const S = por(v.t, p.v), t = LK.F.val(tSol(p)), Q = por(t, p.v), ok = LK.F.eq(LK.F(v.t), tSol(p));
      let h = LK.rejilla(K, PS) + K.l(PS.X(-1.5 * p.v[0]), PS.Y(-1.5 * p.v[1]), PS.X(8.5 / Math.max(1, Math.abs(p.v[0])) * p.v[0]), PS.Y(8.5 / Math.max(1, Math.abs(p.v[0])) * p.v[1]), 'lm d');
      h += fl(K, PS, [0, 0], p.v, 'lg gr', 'v') + fl(K, PS, [0, 0], p.u, 'la gr', 'u') + K.l(PS.X(p.u[0]), PS.Y(p.u[1]), PS.X(S[0]), PS.Y(S[1]), 'lm d');
      return h + K.f(f, fl(K, PS, [0, 0], Q, 'lo gr', 'proy', { lado: -1 }) + K.l(PS.X(p.u[0]), PS.Y(p.u[1]), PS.X(Q[0]), PS.Y(Q[1]), 'lf gr')
        + escuadra(K, [PS.X(Q[0]), PS.Y(Q[1])], [p.v[0], -p.v[1]], [p.u[0] - Q[0], -(p.u[1] - Q[1])])
        + K.r(180, 230, 156, 26, 'fc', 6) + K.t(330, 248, `u·v / v·v = ${dot(p.u, p.v)}/${n2(p.v)} ${ok ? '✓' : '✗'}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const S = por(v.t, p.v), z = resta(p.u, S); return `$(\\mathbf{u} - t\\mathbf{v}) \\cdot \\mathbf{v} = ${tupT(z.map(x => LK.F(x)))} \\cdot ${tupT(p.v)} = ${LK.ftex(LK.F(dot(z, p.v)))}$`; },
    aviso(v, p) {
      if (v.t * p.v[0] === p.u[0]) return 'Dejaste caer la sombra en vertical, justo debajo de la punta de u. La proyección cae perpendicular a v, no al suelo.';
      const z = dot(resta(p.u, por(v.t, p.v)), p.v);
      return `Con t = ${LK.ftxt(LK.F(v.t))}, el segmento de la punta de u al pie no es perpendicular a v: (u − t·v)·v = ${LK.ftxt(LK.F(z))}, y debe dar 0.`;
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------- descomponer: u = proyección + componente ortogonal
  // Se arrastran las componentes de p = proy_v u y de z = u − p.   params { u, v, metas: [p1, p2, z1, z2], fichas, mira, trampas, ok }
  const CO = { ox: 22, oy: 184, s: 18 };
  XG.rotula('lv-componente-ortogonal', {
    slots: () => [[258, 62], [310, 62], [258, 150], [310, 150]].map(([x, y]) => ({ x, y, w: 46, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 206,
    texto: p => { const t = tSol(p), P = p.v.map(x => LK.F.mul(t, x)); return `$\\mathbf{p} = ${tupT(P)}$, $\\mathbf{z} = ${tupT(p.u.map((x, i) => LK.F.sub(x, P[i])))}$`; },
    fondo(K, p, f) {
      const X = x => CO.ox + x * CO.s, Y = y => CO.oy - y * CO.s, t = LK.F.val(tSol(p)), P = por(t, p.v);
      let h = K.l(X(0), Y(0), X(9), Y(0), 'lm') + K.l(X(0), Y(0), X(0), Y(9.5), 'lm') + K.l(X(0), Y(0), X(4.6 * p.v[0]), Y(4.6 * p.v[1]), 'lm d');
      h += LK.flecha(K, X(0), Y(0), X(p.v[0]), Y(p.v[1]), 'lg gr', 'v') + LK.flecha(K, X(0), Y(0), X(p.u[0]), Y(p.u[1]), 'la gr', 'u');
      h += K.t(232, 67, 'p = (', 'to', 'end') + K.t(282, 67, ',', 'tm') + K.t(336, 67, ')', 'to', 'end');
      h += K.t(232, 155, 'z = (', 'tf', 'end') + K.t(282, 155, ',', 'tm') + K.t(336, 155, ')', 'tf', 'end');
      h += K.t(334, 26, 'p, a lo largo de v', 's to', 'end') + K.t(334, 114, 'z, perpendicular a v', 's tf', 'end');
      return h + K.f(f, LK.flecha(K, X(0), Y(0), X(P[0]), Y(P[1]), 'lo gr', 'p') + LK.flecha(K, X(P[0]), Y(P[1]), X(p.u[0]), Y(p.u[1]), 'lf gr', 'z')
        + escuadra(K, [X(P[0]), Y(P[1])], [-p.v[0], p.v[1]], [p.u[0] - P[0], -(p.u[1] - P[1])]));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k]?.[0] !== m); return p.trampas?.[`${i}:${q[i]?.[0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- el plano por su normal: el poste toca el techo
  // Un techo plano pasa por P con normal n; un poste vertical sale de (a, b, 0). Se sube el punto Q = (a, b, z) hasta el techo.
  //   v { z }   params { P, n, ab: [a, b], zmax, u (escala, 26), ini, ok }
  const camT = p => LK.p3({ cx: p.cx || 150, cy: 192, u: p.u || 26, az: 35, el: 22 });
  XG.figura('lv-poste-techo', {
    ini: p => ({ z: p.ini }),
    manijas: p => { const C = camT(p), y0 = C.P([...p.ab, 0])[1], k = C.u * Math.cos(C.el * Math.PI / 180);
      return [{ k: 'z', min: 0, max: p.zmax || 6, paso: 1, rot: () => 'Q', en: v => C.P([...p.ab, v.z]), de: (x, y) => (y0 - y) / k }]; },
    ok: (v, p) => dot(p.n, resta([...p.ab, v.z], p.P)) === 0,
    sol: p => ({ z: p.P[2] - (p.n[0] * (p.ab[0] - p.P[0]) + p.n[1] * (p.ab[1] - p.P[1])) / p.n[2] }),
    texto: p => { const z = GAMES['lv-poste-techo'].solve(p).z; return `$z = ${z}$: $\\mathbf{n} \\cdot (Q - P) = ${tupT(p.n)} \\cdot ${tupT(resta([...p.ab, z], p.P))} = 0$`; },
    alto: () => 250, pie: 'Sube o baja el punto Q por el poste.',
    dib(v, K, p, f) {
      const C = camT(p), [a, b] = base(p.n), Q = [...p.ab, v.z], val = dot(p.n, resta(Q, p.P)), ok = val === 0;
      const q = s => C.P(s), pP = q(p.P), pQ = q(Q), b0 = q([...p.ab, 0]), b1 = q([...p.ab, p.zmax || 6]);
      let h = LK.ejes3(K, C, 4) + LK.plano3(K, C, por(2.4, a), por(2.4, b), p.P, 'fa', 1) + K.l(b0[0], b0[1], b1[0], b1[1], 'lm d') + K.c(b0[0], b0[1], 3, 'fk');
      h += K.c(pP[0], pP[1], 4, 'fk') + K.t(pP[0] - 8, pP[1] - 6, 'P', 's', 'end') + K.l(pP[0], pP[1], pQ[0], pQ[1], 'lm') + K.t(8, 16, `techo: ${ecPlano(p.n, dot(p.n, p.P))}`, 'ta', 'start');
      return h + K.f(f, LK.flecha3(K, C, p.P, mas(p.P, por(0.45, p.n)), 'lo gr', 'n') + K.r(186, 222, 150, 24, 'fc', 6)
        + K.t(330, 239, `n·(Q − P) = ${sg(val)} ${ok ? '✓' : '✗'}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\mathbf{n} \\cdot (Q - P) = ${tupT(p.n)} \\cdot ${tupT(resta([...p.ab, v.z], p.P))} = ${dot(p.n, resta([...p.ab, v.z], p.P))}$`,
    aviso(v, p) {
      const val = dot(p.n, resta([...p.ab, v.z], p.P));
      return val > 0 ? `n·(Q − P) = ${val}: positivo, Q quedó por encima del techo (del lado hacia donde apunta n).` : `n·(Q − P) = ${sg(val)}: negativo, Q quedó por debajo del techo.`;
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------------- distancia de un punto a un plano
  // Se arrastran |n·Q − d|, ‖n‖ y la distancia |n·Q − d| / ‖n‖.   params { n, d, Q, metas, fichas, mira, trampas, ok }
  const camD = LK.p3({ cx: 92, cy: 132, u: 17, az: 35, el: 22 });
  XG.rotula('lv-distancia-plano', {
    slots: () => [52, 116, 180].map(y => ({ x: 292, y, w: 74, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => { const a = Math.abs(dot(p.n, p.Q) - p.d), N = Math.sqrt(n2(p.n)); return `$\\tfrac{|${dot(p.n, p.Q)} - ${p.d}|}{${N}} = ${LK.ftex(LK.F(a, N))}$`; },
    fondo(K, p, f) {
      const C = camD, [a, b] = base(p.n), N = Math.sqrt(n2(p.n)), k = (dot(p.n, p.Q) - p.d) / n2(p.n), H = resta(p.Q, por(k, p.n)), O = por(p.d / n2(p.n), p.n);
      const q = C.P(p.Q), hh = C.P(H);
      let h = LK.ejes3(K, C, 3.2) + LK.plano3(K, C, por(3, a), por(3, b), O, 'fa', 1) + K.c(q[0], q[1], 4, 'fF') + K.t(q[0] + 7, q[1] - 6, 'Q', 's tf', 'start');
      h += K.t(8, 16, ecPlano(p.n, p.d), 'ta', 'start') + K.t(8, 34, `Q = ${tup(p.Q)}`, 's tf', 'start');
      h += K.t(250, 57, '|n·Q − d| =', 's', 'end') + K.t(250, 121, '‖n‖ =', 's', 'end') + K.t(250, 185, 'distancia =', 's', 'end');
      return h + K.f(f, K.l(q[0], q[1], hh[0], hh[1], 'lf gr d') + K.c(hh[0], hh[1], 3, 'fk') + K.t(8, 206, `d = ${LK.ftxt(LK.F(Math.abs(dot(p.n, p.Q) - p.d), N))}`, 's tf', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k]?.[0] !== m); return p.trampas?.[`${i}:${q[i]?.[0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- producto cruz: un vector perpendicular a los dos
  // Se arrastran las tres componentes de u × v.   params { u, v, metas, fichas, mira, trampas, ok }
  const camX = LK.p3({ cx: 262, cy: 72, u: 15, az: 35, el: 22 });
  XG.rotula('lv-cruz-componentes', {
    slots: () => [96, 170, 244].map(x => ({ x, y: 132, w: 56, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 212,
    texto: p => `$\\mathbf{u} \\times \\mathbf{v} = ${tupT(cruz(p.u, p.v))}$`,
    fondo(K, p, f) {
      const c = cruz(p.u, p.v), C = camX;
      let h = LK.mat(K, 34, 12, [['i', 'j', 'k'], p.u, p.v], { cls: i => (i === 0 ? 'tm' : i === 1 ? 'ta' : 'tg') }) + K.t(24, 59, 'u', 's ta', 'end') + K.t(24, 81, 'v', 's tg', 'end');
      h += K.t(66, 137, 'u × v = (', 'tm', 'end') + K.t(133, 137, ',', 'tm') + K.t(207, 137, ',', 'tm') + K.t(276, 137, ')', 'tm', 'start');
      h += LK.ejes3(K, C, 3) + LK.flecha3(K, C, [0, 0, 0], p.u, 'la gr', 'u') + LK.flecha3(K, C, [0, 0, 0], p.v, 'lg gr', 'v');
      const N = Math.sqrt(n2(c)), cc = por(2.6 / N, c);
      return h + K.f(f, K.p([C.P([0, 0, 0]), C.P(p.u), C.P(mas(p.u, p.v)), C.P(p.v)], 'fa') + LK.flecha3(K, C, [0, 0, 0], cc, 'lo gr', 'u×v')
        + K.t(170, 182, `u·(u × v) = ${dot(p.u, c)}   v·(u × v) = ${dot(p.v, c)}`, 's to') + K.t(170, 202, `área del paralelogramo = ‖u × v‖ = √${n2(c)}`, 's to'));
    },
    aviso(q, p) {
      const c = cruz(p.u, p.v), puso = q.map(l => l[0]);
      if (puso.every((x, i) => x === sg(-c[i]))) return 'Ese es v × u: cambiar el orden cambia el signo de todo el vector.';
      const i = p.metas.findIndex((m, k) => puso[k] !== m);
      return p.trampas?.[`${i}:${puso[i]}`] || p.mira[i];
    },
    bien: p => p.ok,
  });

  // ------------------------------------------------- en movimiento: un dron sube por una recta hasta tocar un plano
  // El dron sigue x = p + t·d; se fija t y al soltar vuela. Toca el techo si n·x = c.  tiro { q, p, d, n, c, r }
  const camR = LK.p3({ cx: 124, cy: 192, u: 22, az: 35, el: 22 });
  XG.tiros('lv-dron-plano', {
    perilla: () => ({ et: 'Tiempo de vuelo, t', min: 0, max: 6, cara: v => v, lee: v => `t = ${v}` }),
    meta: t => t.r, alto: 230, ms: 1700, pie: 'Fija t y suelta: el dron sube por la recta.',
    dib(t, v, K, p, f) {
      const C = camR, H = mas(t.p, por(t.r, t.d)), [a, b] = base(t.n);
      let h = LK.ejes3(K, C, 4) + LK.plano3(K, C, por(2.2, a), por(2.2, b), H, 'fa', 1) + LK.recta3(K, C, t.p, t.d, 0, 6.2, 'lm d');
      h += K.t(8, 16, `recta: ${tup(t.p)} + t·${tup(t.d)}`, 's tm', 'start') + K.t(8, 34, `techo: ${ecPlano(t.n, t.c)}`, 's ta', 'start');
      const s = v == null ? 0 : v * f, X = mas(t.p, por(s, t.d)), x = C.P(X), p0 = C.P(t.p);
      h += K.c(p0[0], p0[1], 3, 'fk');
      if (v != null) h += K.l(p0[0], p0[1], x[0], x[1], 'la gr');
      h += K.r(x[0] - 10, x[1] - 3, 20, 6, 'fk', 3) + K.l(x[0] - 13, x[1] - 7, x[0] - 4, x[1] - 7, 'lm gr') + K.l(x[0] + 4, x[1] - 7, x[0] + 13, x[1] - 7, 'lm gr');
      if (v == null) return h;
      const val = dot(t.n, mas(t.p, por(v, t.d))), ok = v === t.r;
      return h + K.f(f * 4 - 3, K.t(332, 220, `n·x = ${val} ${ok ? '✓ toca' : `✗ (pide ${t.c})`}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const X = mas(t.p, por(v, t.d)), val = dot(t.n, X); return `Con t = ${v} el dron queda en ${tup(X)}: n·x = ${val}, ${val > t.c ? 'atravesó' : 'no alcanza'} el techo (${t.c}).`; },
    cuenta: t => `$\\mathbf{n} \\cdot (\\mathbf{p} + t\\mathbf{d}) = ${dot(t.n, t.p)} + ${dot(t.n, t.d)}t = ${t.c} \\;\\Rightarrow\\; t = ${t.r}$`,
  });
})();
;
//#archivo js/games/lin-escena-4.js
// Álgebra Lineal · juegos de la lección lin-4 «Sistemas y matriz aumentada» (spec 2026-12-07-curso-algebra-lineal).
// Una ecuación lineal es una recta (con tres incógnitas, un plano); el sistema se guarda en su matriz aumentada y su solución es
// lo común a todas las ecuaciones. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros), dibujo con el kit LK y las
// piezas XPK; sin lienzo ni colores propios.
(() => {
  const F = LK.F, sg = LK.menos;
  // Ecuación con sus coeficientes: eq([2, −1], 3) → «2x − y = 3» (texto de la escena); tex = true para KaTeX.
  const eq = (cs, c, vs = 'xyz', tex = false) => {
    const m = tex ? '-' : '−';
    let s = '';
    cs.forEach((a, i) => {
      if (!a) return;
      const t = `${Math.abs(a) === 1 ? '' : Math.abs(a)}${vs[i]}`;
      s += s ? `${a < 0 ? ` ${m} ` : ' + '}${t}` : `${a < 0 ? m : ''}${t}`;
    });
    return `${s || '0'} = ${tex ? c : sg(c)}`;
  };
  const eqT = (cs, c, vs) => eq(cs, c, vs, true);
  // Trozo de la recta ax + by = c que cabe en el cuadro del plano, o null.
  function trozo(a, b, c, P) {
    const q = [], mete = (x, y) => { if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9 && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) q.push([x, y]); };
    if (Math.abs(b) > 1e-12) { mete(P.x0, (c - a * P.x0) / b); mete(P.x1, (c - a * P.x1) / b); }
    if (Math.abs(a) > 1e-12) { mete((c - b * P.y0) / a, P.y0); mete((c - b * P.y1) / a, P.y1); }
    let mejor = null, d = 0;
    q.forEach(u => q.forEach(w => { const e = Math.hypot(u[0] - w[0], u[1] - w[1]); if (e > d + 1e-9) { d = e; mejor = [u, w]; } }));
    return mejor;
  }
  const recta = (K, P, a, b, c, cls) => { if (!a && !b) return ''; const s = trozo(a, b, c, P); return s ? K.l(P.X(s[0][0]), P.Y(s[0][1]), P.X(s[1][0]), P.Y(s[1][1]), cls) : ''; };
  // Casos de un sistema 2×2 [[a, b, c], [d, e, f]]: 'una' (con el punto exacto), 'ninguna' o 'infinitas'.
  const caso = ([a, b, c], [d, e, f]) => {
    const D = a * e - b * d;
    if (D) return { caso: 'una', x: F(c * e - b * f, D), y: F(a * f - c * d, D) };
    return { caso: a * f === c * d && b * f === c * e ? 'infinitas' : 'ninguna' };
  };
  // Fondo suave de una fila de LK.mat (mismas medidas que el kit).
  const filaR = (K, x, y, M, o, i, cls) => K.r(x + 4, y + 4 + i * (o.h || 22), LK.matW(M, o) - 8, o.h || 22, cls, 4);
  const lineas = ['la', 'lg', 'lo'], textos = ['ta', 'tg', 'to'];

  // ------------------------------------------------------------------- tres rectas que pasan por un mismo punto
  // Un sistema de tres ecuaciones con dos incógnitas (y su matriz aumentada 3×3); se arrastra el punto a la solución.
  //   v { x, y }   params { E: [[a, b, c] × 3], sol: [x, y], ini: [x, y], mira (aviso cuando no cumple ninguna), ok }
  const PT = LK.plano({ x0: 0, x1: 8, y0: 0, y1: 7 }, 22, 206, 24);
  const OT = { w: 30, h: 26 };
  const cumple = (E, x, y) => E.map(([a, b, c]) => a * x + b * y === c);
  XG.figura('ls-tres-rectas', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [0, 0], max: [8, 7], paso: 1, en: v => [PT.X(v.x), PT.Y(v.y)], de: (x, y) => [(x - PT.ox) / PT.u, (PT.oy - y) / PT.u] }],
    ok: (v, p) => v.x === p.sol[0] && v.y === p.sol[1],
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$(x, y) = (${p.sol.join(', ')})$`,
    alto: () => 230, pie: 'Arrastra el punto que brilla.',
    dib(v, K, p, f) {
      const x = Math.round(v.x), y = Math.round(v.y), M = p.E, c = cumple(M, x, y), mx = 228, my = 40;
      let h = LK.rejilla(K, PT) + M.map(([a, b, cc], i) => recta(K, PT, a, b, cc, `${lineas[i]} gr`)).join('');
      h += K.t(mx + LK.matW(M, OT) / 2, 24, '[A | b]', 's tm');
      h += K.f(f, M.map((_, i) => filaR(K, mx, my, M, OT, i, c[i] ? 'fho' : 'fh')).join(''));
      h += LK.mat(K, mx, my, M, { ...OT, aug: 2, cls: i => textos[i] });
      M.forEach(([a, b, cc], i) => { const va = a * x + b * y; h += K.f(f, K.t(mx + LK.matW(M, OT) / 2, my + 120 + i * 18, `F${'₁₂₃'[i]}: ${sg(va)} ${c[i] ? '✓' : `≠ ${sg(cc)}`}`, `s ${c[i] ? 'to' : 'tf'}`)); });
      return h + K.f(f, K.c(PT.X(p.sol[0]), PT.Y(p.sol[1]), 7, 'fo'));
    },
    lee: (v, p) => p.E.map(([a, b]) => `$${a} \\cdot ${v.x} + ${b < 0 ? `(${b})` : b} \\cdot ${v.y} = ${a * v.x + b * v.y}$`).join(', '),
    aviso: (v, p) => {
      const c = cumple(p.E, v.x, v.y), si = c.map((z, i) => (z ? `F${i + 1}` : '')).filter(Boolean), no = c.map((z, i) => (z ? '' : `F${i + 1}`)).filter(Boolean);
      return si.length ? `Ese punto cumple ${si.join(' y ')}, pero no ${no.join(' ni ')}: la solución tiene que estar en las tres rectas.` : p.mira;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- escribir la matriz aumentada
  // Ecuaciones desordenadas (términos a los dos lados, incógnitas que faltan) y su matriz aumentada con huecos.
  //   params { E: [texto de cada ecuación], M: [[a, b, c, d] × 3] la aumentada, huecos: [[i, j], …], fichas (sobrantes),
  //            mira: [aviso por hueco], trampas: { 'k:ficha': aviso }, ok }
  const MA = { w: 46, h: 38 }, MX = 75, MY = 74;
  const celda = (i, j) => ({ x: MX + 7 + j * MA.w + MA.w / 2, y: MY + 4 + i * MA.h + MA.h / 2 });
  XG.rotula('ls-arma-aumentada', {
    slots: p => p.huecos.map(([i, j]) => ({ ...celda(i, j), w: 42, h: 34 })),
    fichas: p => [...p.huecos.map(([i, j]) => LK.ftxt(p.M[i][j])), ...p.fichas],
    metas: p => p.huecos.map(([i, j]) => LK.ftxt(p.M[i][j])),
    texto: p => `$\\left[\\begin{array}{ccc|c} ${p.M.map(r => r.join(' & ')).join(' \\\\ ')} \\end{array}\\right]$`,
    alto: () => 214,
    fondo(K, p, f) {
      const hueco = (i, j) => p.huecos.some(([a, b]) => a === i && b === j);
      let h = p.E.map((e, i) => K.t(8, 16 + i * 18, e, 's', 'start')).join('');
      h += ['x', 'y', 'z', 'b'].map((e, j) => K.t(celda(0, j).x, MY - 6, e, 's tm')).join('');
      h += LK.mat(K, MX, MY, p.M.map((r, i) => r.map((e, j) => (hueco(i, j) ? '' : e))), { ...MA, aug: 3 });
      return h + K.f(f, K.t(170, MY + 132, 'cada fila, una ecuación; cada columna, una incógnita', 's to'));
    },
    aviso: (q, p) => { const m = p.huecos.map(([i, j]) => LK.ftxt(p.M[i][j])), k = m.findIndex((x, i) => q[i][0] !== x); return p.trampas?.[`${k}:${q[k][0]}`] || p.mira[k]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------- los tres casos, desde la matriz
  // Tres matrices aumentadas 2×3; a cada una se le arrastra cuántas soluciones tiene. Al comprobar se dibujan sus rectas.
  //   params { sis: [[[a, b, c], [d, e, f]] × 3], fichas (sobrantes), mira: [aviso por sistema], trampas, ok }
  const NOM = { una: 'una', ninguna: 'ninguna', infinitas: 'infinitas' };
  const yC = i => 12 + i * 72, OC = { w: 28, h: 22 };
  const PM = (i) => LK.plano({ x0: -4, x1: 4, y0: -3, y1: 3 }, 168, yC(i) + 30, 8);
  XG.rotula('ls-casos-rectas', {
    slots: p => p.sis.map((_, i) => ({ x: 280, y: yC(i) + 28, w: 96, h: 36 })),
    fichas: p => [...p.sis.map(s => NOM[caso(...s).caso]), ...p.fichas],
    metas: p => p.sis.map(s => NOM[caso(...s).caso]),
    texto: p => p.sis.map(s => NOM[caso(...s).caso]).join('; '), alto: () => 226,
    fondo: (K, p, f) => p.sis.map((s, i) => {
      const P = PM(i), r = caso(...s);
      return (i ? K.l(8, yC(i) - 8, 332, yC(i) - 8, 'ls') : '') + LK.mat(K, 22, yC(i) + 4, s, { ...OC, aug: 2 })
        + K.r(132, yC(i) + 4, 72, 52, 'fc', 4)
        + K.f(f, recta(K, P, ...s[0], 'la gr') + recta(K, P, ...s[1], r.caso === 'infinitas' ? 'lg gr d' : 'lg gr')
          + (r.caso === 'una' && Math.abs(LK.F.val(r.x)) <= 4 && Math.abs(LK.F.val(r.y)) <= 3 ? K.c(P.X(LK.F.val(r.x)), P.Y(LK.F.val(r.y)), 3, 'fo') : ''));
    }).join(''),
    aviso: (q, p) => { const m = p.sis.map(s => NOM[caso(...s).caso]), k = m.findIndex((x, i) => q[i][0] !== x); return p.trampas?.[`${k}:${q[k][0]}`] || p.mira[k]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------- una casilla de la matriz mueve la recta
  // Matriz [[a, b, c], [d, A, B]]: se eligen A y B con dos reglas y la segunda recta se mueve en vivo. caso 'infinitas' o
  // 'ninguna'.  v { A, B }   params { L: [a, b, c], d, A0, B0, rA: [min, max], rB: [min, max], caso, paralela (aviso cuando
  // ya son paralelas pero falta el término), cruza (aviso cuando se cruzan), misma (aviso si coinciden y se pedía ninguna), ok }
  const PA = LK.plano({ x0: -4, x1: 8, y0: -2, y1: 5 }, 84, 110, 18), OA = { w: 30, h: 26 };
  XG.figura('ls-ajusta-casilla', {
    ini: p => ({ A: p.A0, B: p.B0 }),
    manijas: p => [{ k: 'A', min: p.rA[0], max: p.rA[1], paso: 1, et: 'casilla de y en la fila 2' }, { k: 'B', min: p.rB[0], max: p.rB[1], paso: 1, et: 'casilla b de la fila 2' }],
    ok: (v, p) => caso(p.L, [p.d, v.A, v.B]).caso === p.caso,
    sol: p => { const k = p.d / p.L[0]; return p.caso === 'infinitas' ? { A: k * p.L[1], B: k * p.L[2] } : { A: k * p.L[1], B: k * p.L[2] + (k * p.L[2] + 2 <= p.rB[1] ? 2 : -2) }; },
    texto: p => { const k = p.d / p.L[0]; return p.caso === 'infinitas' ? `$A = ${k * p.L[1]}$ y $B = ${k * p.L[2]}$` : `$A = ${k * p.L[1]}$ y cualquier $B \\neq ${k * p.L[2]}$`; },
    alto: () => 290,
    dib(v, K, p, f) {
      const A = Math.round(v.A), B = Math.round(v.B), [a, b, c] = p.L, r = caso(p.L, [p.d, A, B]);
      let h = LK.rejilla(K, PA) + recta(K, PA, a, b, c, 'la gr') + recta(K, PA, p.d, A, B, r.caso === 'infinitas' ? 'lg gr d' : 'lg gr');
      h += LK.mat(K, 236, 30, [[a, b, c], [p.d, A, B]], { ...OA, aug: 2, cls: i => (i ? 'tg' : 'ta'), fila: i => (i ? 'fhg' : '') });
      h += K.t(282, 18, '[A | b]', 's tm');
      const dice = r.caso === 'una' ? `se cortan en (${LK.ftxt(r.x)}, ${LK.ftxt(r.y)}): una solución` : r.caso === 'ninguna' ? 'paralelas: ninguna solución' : 'la misma recta: infinitas soluciones';
      return h + K.f(f, K.t(170, 166, dice, `s ${r.caso === p.caso ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `Fila 2: $${eqT([p.d, v.A], v.B)}$; fila 1: $${eqT(p.L.slice(0, 2), p.L[2])}$`,
    aviso: (v, p) => { const r = caso(p.L, [p.d, v.A, v.B]).caso; return r === 'una' ? p.cruza : r === 'infinitas' ? p.misma : p.paralela; },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- sistemas equivalentes: las mismas soluciones
  // El sistema S (dos rectas que se cortan en un punto) y el sistema T, al que le falta el término c de su primera fila.
  //   v { c }   params { S: [[a, b, c] × 2], T: [[a, b], [a, b, c]], c0, rc: [min, max], mira, ok }
  const PE = LK.plano({ x0: -2, x1: 8, y0: -1, y1: 7 }, 52, 178, 19), OE = { w: 28, h: 22 };
  const cS = p => { const r = caso(...p.S); return [LK.F.val(r.x), LK.F.val(r.y)]; };
  const cBuena = p => { const [x, y] = cS(p); return p.T[0][0] * x + p.T[0][1] * y; };
  XG.figura('ls-equivalente', {
    ini: p => ({ c: p.c0 }),
    manijas: p => [{ k: 'c', min: p.rc[0], max: p.rc[1], paso: 1, et: 'c, el término de la fila 1 de T' }],
    ok: (v, p) => v.c === cBuena(p),
    sol: p => ({ c: cBuena(p) }),
    texto: p => `$c = ${cBuena(p)}$`,
    alto: () => 262,
    dib(v, K, p, f) {
      const c = Math.round(v.c), [x, y] = cS(p), T = [[...p.T[0], c], p.T[1]], r = caso(...T);
      let h = LK.rejilla(K, PE) + p.S.map(s => recta(K, PE, ...s, 'lm d')).join('') + recta(K, PE, ...T[0], 'la gr') + recta(K, PE, ...T[1], 'lg gr');
      h += K.c(PE.X(x), PE.Y(y), 5, 'fk');
      h += K.t(260, 16, 'S', 's tm') + LK.mat(K, 222, 22, p.S, { ...OE, aug: 2 });
      h += K.t(260, 96, 'T', 's tm') + LK.mat(K, 222, 102, T, { ...OE, aug: 2, cls: i => (i ? 'tg' : 'ta') });
      const igual = r.caso === 'una' && LK.F.val(r.x) === x && LK.F.val(r.y) === y;
      return h + K.f(f, K.t(260, 166, r.caso === 'una' ? `T: (${LK.ftxt(r.x)}, ${LK.ftxt(r.y)})` : 'T: sin un solo punto', `s ${igual ? 'to' : 'tf'}`)
        + K.t(260, 182, `S: (${x}, ${y})`, 's tm') + K.t(260, 198, igual ? 'equivalentes' : 'no equivalentes', `s ${igual ? 'to' : 'tf'}`));
    },
    lee: (v, p) => { const [x, y] = cS(p), [a, b] = p.T[0]; return `En la solución de S: $${a} \\cdot ${x} + ${b < 0 ? `(${b})` : b} \\cdot ${y} = ${a * x + b * y}$; tu $c = ${v.c}$`; },
    aviso: (v, p) => `${p.mira} Con c = ${sg(v.c)} la primera recta de T no pasa por la solución de S.`,
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- tres planos: la recta común perfora el tercero
  // Dos planos se cortan en la recta P(t) = P0 + t·d; se desliza el punto por ella hasta que caiga en el tercer plano.
  //   v { t }   params { pl: [[a, b, c, d] × 3] (el tercero es el que se perfora), P0, dir, t, t0, rt: [min, max],
  //            nom: [texto de cada plano], mira, ok }
  const C3 = LK.p3({ cx: 150, cy: 132, u: 19, az: 38, el: 24 });
  const PtE = (p, t) => p.P0.map((x, i) => x + t * p.dir[i]);
  const evalP = (pl, X) => pl[0] * X[0] + pl[1] * X[1] + pl[2] * X[2];
  // Un trozo del plano ax + by + cz = d alrededor de su punto más cercano a Q (dos direcciones dentro del plano).
  const parche = (K, pl, Q, cls, t) => {
    const n = pl.slice(0, 3), k = (pl[3] - evalP(pl, Q)) / evalP(pl, n), o = Q.map((x, i) => x + k * n[i]);
    const ref = Math.abs(n[2]) < 0.9 * Math.hypot(...n) ? [0, 0, 1] : [1, 0, 0];
    const u = [n[1] * ref[2] - n[2] * ref[1], n[2] * ref[0] - n[0] * ref[2], n[0] * ref[1] - n[1] * ref[0]], nu = Math.hypot(...u);
    const w = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]], nw = Math.hypot(...w);
    return LK.plano3(K, C3, u.map(x => x / nu), w.map(x => x / nw), o, cls, t);
  };
  XG.figura('ls-recta-perfora', {
    ini: p => ({ t: p.t0 }),
    manijas: p => [{ k: 't', min: p.rt[0], max: p.rt[1], paso: 1, et: 't: el punto camina por la recta común' }],
    ok: (v, p) => v.t === p.t,
    sol: p => ({ t: p.t }),
    texto: p => `$t = ${p.t}$: el punto $(${PtE(p, p.t).join(', ')})$`,
    alto: () => 270,
    dib(v, K, p, f) {
      const t = Math.round(v.t), X = PtE(p, t), Xs = PtE(p, p.t), [p1, p2, p3] = p.pl;
      let h = LK.ejes3(K, C3, 4) + parche(K, p1, Xs, 'fa', 2.6) + parche(K, p2, Xs, 'fg', 2.6) + K.f(0.35 + 0.65 * f, parche(K, p3, Xs, 'fo', 2.2));
      h += LK.recta3(K, C3, p.P0, p.dir, p.rt[0] - 0.5, p.rt[1] + 0.5, 'lm gr');
      const q = C3.P(X), val = evalP(p3, X), si = val === p3[3];
      h += K.c(q[0], q[1], 6, 'fA');
      h += p.nom.map((s, i) => K.t(8, 16 + i * 18, s, `s ${['ta', 'tg', 'to'][i]}`, 'start')).join('');
      h += K.t(332, 16, `P = (${X.map(sg).join(', ')})`, 's', 'end');
      return h + K.f(f, K.t(332, 34, `en Π₃: ${sg(val)} ${si ? '✓' : `≠ ${sg(p3[3])}`}`, `s ${si ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const X = PtE(p, v.t), [a, b, c] = p.pl[2]; return `$P = (${X.join(', ')})$; en $\\Pi_3$: $${a} \\cdot ${X[0] < 0 ? `(${X[0]})` : X[0]} + ${b < 0 ? `(${b})` : b} \\cdot ${X[1] < 0 ? `(${X[1]})` : X[1]} + ${c} \\cdot ${X[2] < 0 ? `(${X[2]})` : X[2]} = ${evalP(p.pl[2], X)}$`; },
    aviso: (v, p) => { const X = PtE(p, v.t); return `${p.mira} En t = ${sg(v.t)} el punto da ${sg(evalP(p.pl[2], X))} en la ecuación de Π₃, no ${sg(p.pl[2][3])}.`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: dos caminos que se cruzan
  // Dos caminos son dos rectas. Se fija la x del cruce y al soltar un carro avanza por el camino 1 hasta esa x.
  //   tiro { q, r1: [a, b, c], r2: [a, b, c], x, et }
  const PC = LK.plano({ x0: 0, x1: 11, y0: 0, y1: 8 }, 30, 196, 24);
  const yEn = ([a, b, c], x) => F.div(F.sub(c, F.mul(a, x)), b);
  XG.tiros('ls-cruce-caminos', {
    perilla: () => ({ et: 'x del cruce', min: 0, max: 10, cara: v => v, lee: v => `x = ${v}` }),
    meta: t => t.x, alto: 214, ms: 1600, pie: 'Fija la x del cruce y suelta: el carro va por el camino 1.',
    dib(t, v, K, p, f) {
      let h = LK.rejilla(K, PC) + recta(K, PC, ...t.r1, 'la gr') + recta(K, PC, ...t.r2, 'lg gr')
        + K.t(332, 16, `camino 1: ${eq(t.r1.slice(0, 2), t.r1[2])}`, 's ta', 'end') + K.t(332, 34, `camino 2: ${eq(t.r2.slice(0, 2), t.r2[2])}`, 's tg', 'end');
      if (v == null) return h;
      const xs = v * f, ys = (t.r1[2] - t.r1[0] * xs) / t.r1[1], x0 = 0, y0 = t.r1[2] / t.r1[1];
      h += K.l(PC.X(x0), PC.Y(y0), PC.X(xs), PC.Y(ys), 'la gr d');
      h += K.r(PC.X(xs) - 8, PC.Y(ys) - 6, 16, 12, 'fA', 3);
      if (f < 1) return h;
      const y1 = yEn(t.r1, v), y2 = yEn(t.r2, v), si = LK.F.eq(y1, y2);
      return h + K.l(PC.X(v), PC.Y(0), PC.X(v), PC.Y(8), 'lm d') + K.c(PC.X(v), PC.Y(LK.F.val(y2)), 5, si ? 'fo' : 'fF')
        + K.t(332, 52, si ? `se cruzan en (${v}, ${LK.ftxt(y1)})` : `camino 1: y = ${LK.ftxt(y1)}; camino 2: y = ${LK.ftxt(y2)}`, `s ${si ? 'to' : 'tf'}`, 'end');
    },
    falla: (t, v) => `En x = ${v} el camino 1 va en y = ${LK.ftxt(yEn(t.r1, v))} y el camino 2 en y = ${LK.ftxt(yEn(t.r2, v))}: ahí no se cruzan.`,
    cuenta: t => `$${eqT(t.r1.slice(0, 2), t.r1[2])}$ y $${eqT(t.r2.slice(0, 2), t.r2[2])}$ $\\Rightarrow$ $x = ${t.x}$, $y = ${LK.ftex(yEn(t.r1, t.x))}$`,
  });
})();
;
//#archivo js/games/lin-escena-5.js
// Álgebra Lineal · juegos de la lección lin-5 «Eliminación de Gauss y Gauss-Jordan» (spec 2026-12-07-curso-algebra-lineal).
// Las operaciones elementales de fila cambian la matriz aumentada casilla por casilla sin cambiar las soluciones: se elige el
// múltiplo que anula, el factor que deja el pivote en 1, se leen pivotes y escalones y se sustituye hacia atrás. Armazones de
// figura-kit.js (XG.figura, XG.rotula, XG.tiros), dibujo con el kit LK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const F = LK.F, sg = LK.menos, ft = LK.ftxt;
  const SUB = ['₁', '₂', '₃', '₄', '₅'], fila = i => `F${SUB[i]}`;
  const Q = M => M.map(r => r.map(LK.fr));
  // Fila i más k veces la fila j (fracciones exactas).
  const suma = (M, i, k, j) => Q(M).map((r, a) => (a === i ? r.map((x, c) => F.add(x, F.mul(k, M[j][c]))) : r));
  const escala = (M, i, k) => Q(M).map((r, a) => (a === i ? r.map(x => F.mul(k, x)) : r));
  const cambia = (M, i, j) => { const N = Q(M); [N[i], N[j]] = [N[j], N[i]]; return N; };
  const pivote = r => r.slice(0, -1).findIndex(x => !F.cero(x));
  const par = q => { const s = LK.ftex(q); return LK.F.val(q) < 0 ? `(${s})` : s; };
  const filaTex = r => `(${r.slice(0, -1).map(LK.ftex).join(', ')} \\mid ${LK.ftex(r.at(-1))})`;

  // ---------------------------------------------------------------- el múltiplo que anula bajo el pivote
  // F₂ ← F₂ + k₂F₁ y F₃ ← F₃ + k₃F₁ con dos reglas; la matriz cambia en vivo.  v { k2, k3 }
  //   params { M: 3×4 aumentada (pivote en la casilla 0,0), rk: [min, max], ok }
  const OM = { w: 40, h: 30 }, XM = 150, YM = 30;
  const kBueno = (p, i) => LK.F.val(F.div(F.neg(p.M[i][0]), p.M[0][0]));
  const tras = (p, v) => suma(suma(p.M, 1, v.k2, 0), 2, v.k3, 0);
  XG.figura('ls-multiplicador-fila', {
    ini: () => ({ k2: 0, k3: 0 }),
    manijas: p => [{ k: 'k2', min: p.rk[0], max: p.rk[1], paso: 1, et: 'k₂: F₂ + k₂·F₁' }, { k: 'k3', min: p.rk[0], max: p.rk[1], paso: 1, et: 'k₃: F₃ + k₃·F₁' }],
    ok: (v, p) => v.k2 === kBueno(p, 1) && v.k3 === kBueno(p, 2),
    sol: p => ({ k2: kBueno(p, 1), k3: kBueno(p, 2) }),
    texto: p => `$k_2 = ${kBueno(p, 1)}$ y $k_3 = ${kBueno(p, 2)}$`,
    alto: () => 236,
    dib(v, K, p, f) {
      const k2 = Math.round(v.k2), k3 = Math.round(v.k3), N = tras(p, { k2, k3 }), z = [1, 2].map(i => F.cero(N[i][0]));
      let h = LK.mat(K, XM, YM, N, { ...OM, aug: 3, fila: i => (i ? '' : 'fh'), col: j => (j ? '' : 'fhg'),
        cls: (i, j) => (i && !j && f > 0.5 ? (z[i - 1] ? 'to' : 'tf') : i ? 'tg' : 'ta') });
      const yR = i => YM + 4 + i * OM.h + OM.h / 2 + 5;
      h += K.t(8, yR(0), 'F₁ (pivote)', 's ta', 'start') + K.t(8, yR(1), `F₂ + (${sg(k2)})·F₁`, 's tg', 'start') + K.t(8, yR(2), `F₃ + (${sg(k3)})·F₁`, 's tg', 'start');
      h += K.c(XM + 7 + OM.w / 2, yR(0) - 5, 13, 'fn');
      return h + K.f(f, K.t(332, 18, `bajo el pivote: ${ft(N[1][0])} y ${ft(N[2][0])}`, `s ${z[0] && z[1] ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const N = tras(p, v); return `$F_2 \\to ${filaTex(N[1])}$, $F_3 \\to ${filaTex(N[2])}$`; },
    aviso: (v, p) => {
      for (const [i, k] of [[1, v.k2], [2, v.k3]]) {
        if (k === kBueno(p, i)) continue;
        const r = F.add(p.M[i][0], F.mul(k, p.M[0][0]));
        if (k === -kBueno(p, i) && k) return `En ${fila(i)} sumaste con el signo al revés: bajo el pivote quedó ${ft(r)} en vez de 0. El múltiplo lleva el signo contrario.`;
        return `En ${fila(i)} bajo el pivote queda ${ft(r)}: el múltiplo de F₁ tiene que cancelar el ${ft(p.M[i][0])}.`;
      }
      return 'Revisa los dos múltiplos.';
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- el factor que deja el pivote en 1
  // Dos filas se multiplican por un factor (una regla por fila, con su lista de factores).  v { a, b } índices en FACT
  //   params { M: 3×4, filas: [i, j], ini: [a, b], ok }
  const FACT = [F(-3), F(-2), F(-1), F(-1, 2), F(-1, 3), F(1, 3), F(1, 2), F(1), F(2), F(3)];
  const OP = { w: 44, h: 30 };
  const iBueno = (p, i) => FACT.findIndex(q => F.eq(q, F.div(1, p.M[i][pivote(p.M[i].map(LK.fr))])));
  const tras2 = (p, v) => escala(escala(p.M, p.filas[0], FACT[v.a]), p.filas[1], FACT[v.b]);
  XG.figura('ls-normaliza-pivote', {
    ini: p => ({ a: p.ini[0], b: p.ini[1] }),
    manijas: p => [{ k: 'a', min: 0, max: FACT.length - 1, paso: 1, et: `factor de ${fila(p.filas[0])}`, rot: v => ft(FACT[v.a]) },
      { k: 'b', min: 0, max: FACT.length - 1, paso: 1, et: `factor de ${fila(p.filas[1])}`, rot: v => ft(FACT[v.b]) }],
    ok: (v, p) => v.a === iBueno(p, p.filas[0]) && v.b === iBueno(p, p.filas[1]),
    sol: p => ({ a: iBueno(p, p.filas[0]), b: iBueno(p, p.filas[1]) }),
    texto: p => p.filas.map(i => `multiplicar $F_${i + 1}$ por $${LK.ftex(FACT[iBueno(p, i)])}$`).join(' y '),
    alto: () => 236,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), N = tras2(p, { a, b }), yR = i => 30 + 4 + i * OP.h + OP.h / 2 + 5;
      const unos = p.filas.map(i => F.eq(N[i][pivote(N[i])], 1));
      let h = LK.mat(K, 140, 30, N, { ...OP, aug: 3, fila: i => (p.filas.includes(i) ? 'fhg' : ''),
        cls: (i, j) => (p.filas.includes(i) && j === pivote(N[i]) ? (f > 0.5 ? (unos[p.filas.indexOf(i)] ? 'to' : 'tf') : 'ta') : '') });
      h += K.t(8, yR(0), 'F₁', 's tm', 'start');
      p.filas.forEach((i, k) => { h += K.t(8, yR(i), `(${ft(FACT[[a, b][k]])})·${fila(i)}`, 's tg', 'start'); });
      return h + K.f(f, K.t(332, 18, unos.every(Boolean) ? 'pivotes en 1' : 'algún pivote no quedó en 1', `s ${unos.every(Boolean) ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const N = tras2(p, v); return p.filas.map(i => `$F_${i + 1} \\to ${filaTex(N[i])}$`).join(', '); },
    aviso: (v, p) => {
      for (const [k, i] of [[v.a, p.filas[0]], [v.b, p.filas[1]]]) {
        if (k === iBueno(p, i)) continue;
        const pv = LK.fr(p.M[i][pivote(p.M[i].map(LK.fr))]), r = F.mul(FACT[k], pv);
        if (F.eq(FACT[k], pv)) return `En ${fila(i)} multiplicaste por el pivote mismo: quedó ${ft(r)}. Para que quede 1 se multiplica por su inverso, 1 entre el pivote.`;
        if (F.eq(r, -1)) return `En ${fila(i)} el pivote quedó en −1: falta el signo. El inverso de un número negativo también es negativo.`;
        return `En ${fila(i)} el pivote quedó en ${ft(r)}, no en 1: busca el número que multiplicado por ${ft(pv)} da 1.`;
      }
      return 'Revisa los dos factores.';
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- la receta: qué operación se hizo en cada paso
  // Cuatro matrices seguidas; en cada flecha se arrastra la operación de fila que lleva de una a la otra.
  //   params { M: 3×4, ops: [{ t: 'suma' | 'esc' | 'cambia', i, j, k } × 3], extra: [operaciones que sobran], mira, trampas, ok }
  const OR = { w: 22, h: 18 }, POS = [[8, 26], [230, 26], [8, 150], [230, 150]];
  const nomOp = o => (o.t === 'cambia' ? `${fila(o.i)} ↔ ${fila(o.j)}`
    : o.t === 'esc' ? (LK.fr(o.k).d === 1 ? `${sg(o.k)}·${fila(o.i)}` : `(${ft(o.k)})·${fila(o.i)}`)
      : `${fila(o.i)} ${LK.F.val(o.k) < 0 ? '−' : '+'} ${Math.abs(LK.F.val(o.k)) === 1 ? '' : ft(F.mul(LK.F.val(o.k) < 0 ? -1 : 1, o.k))}${fila(o.j)}`);
  const aplica = (M, o) => (o.t === 'cambia' ? cambia(M, o.i, o.j) : o.t === 'esc' ? escala(M, o.i, o.k) : suma(M, o.i, o.k, o.j));
  const cadena = p => p.ops.reduce((a, o) => [...a, aplica(a.at(-1), o)], [Q(p.M)]);
  const SL = [[169, 57], [169, 118], [169, 181]];
  XG.rotula('ls-receta-operaciones', {
    slots: () => SL.map(([x, y]) => ({ x, y, w: 104, h: 34 })),
    fichas: p => [...p.ops.map(nomOp), ...p.extra], metas: p => p.ops.map(nomOp),
    texto: p => p.ops.map(nomOp).join(', ').replace(/F(.)/g, 'F$1'), alto: () => 226,
    fondo(K, p, f) {
      const Ms = cadena(p);
      let h = K.ar(114, 80, 224, 80, 'lm') + K.ar(250, 92, 112, 146, 'lm') + K.ar(114, 204, 224, 204, 'lm');
      Ms.forEach((M, n) => {
        const [x, y] = POS[n], o = p.ops[n - 1];
        const tocada = n ? (o.t === 'cambia' ? [o.i, o.j] : [o.i]) : [];
        h += K.t(x + 51, y - 8, n ? `paso ${n}` : 'inicio', 's tm') + LK.mat(K, x, y, M, { ...OR, aug: 3, fila: i => (tocada.includes(i) && f > 0.5 ? 'fho' : '') });
      });
      return h;
    },
    aviso: (q, p) => { const m = p.ops.map(nomOp), k = m.findIndex((x, i) => q[i][0] !== x); return p.trampas?.[`${k}:${q[k][0]}`] || p.mira[k]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------- pivotes y escalones
  // Una manija por fila: se lleva a la columna de su pivote (o a «sin», si la fila es toda de ceros). Al comprobar se dibuja
  // la escalera.  v { p0, p1, p2 } columnas (n + 1 = «sin pivote»)   params { M: 3 filas aumentadas, ini, ok }
  const OE = { w: 46, h: 50 }, XE = 40, YE = 28;
  const cx = j => XE + 7 + j * OE.w + OE.w / 2, cy = i => YE + 4 + i * OE.h + OE.h / 2;
  const pivs = p => p.M.map(r => { const k = pivote(r.map(LK.fr)); return k < 0 ? r.length : k; });
  XG.figura('ls-escalera-pivotes', {
    ini: p => ({ p0: p.ini[0], p1: p.ini[1], p2: p.ini[2] }),
    manijas: p => [0, 1, 2].map(i => ({ k: `p${i}`, min: 0, max: p.M[0].length, paso: 1, rot: () => fila(i), en: v => [cx(v[`p${i}`]), cy(i) + 16], de: x => (x - cx(0)) / OE.w })),
    ok: (v, p) => pivs(p).every((c, i) => v[`p${i}`] === c),
    sol: p => { const c = pivs(p); return { p0: c[0], p1: c[1], p2: c[2] }; },
    texto: p => pivs(p).map((c, i) => `$F_${i + 1}$: ${c === p.M[0].length ? 'sin pivote' : `columna ${c + 1}`}`).join(', '),
    alto: () => 200, pie: 'Arrastra la marca de cada fila hasta su pivote.',
    dib(v, K, p, f) {
      const n = p.M[0].length, c = pivs(p), ch = [0, 1, 2].map(i => Math.round(v[`p${i}`]));
      let h = ch.map((j, i) => (j < n ? K.r(cx(j) - OE.w / 2, cy(i) - OE.h / 2, OE.w, OE.h - 4, 'fh', 4) : '')).join('');
      h += K.f(f, c.map((j, i) => (j < n ? K.r(cx(j) - OE.w / 2, cy(i) - OE.h / 2, OE.w, OE.h - 4, ch[i] === j ? 'fho' : 'fF', 4) : '')).join(''));
      h += LK.mat(K, XE, YE, p.M, { ...OE, aug: n - 1 }).replace(/<text class="xt ([^"]*)" x="([-\d.]+)" y="([-\d.]+)"/g, (m, k, x, y) => `<text class="xt ${k}" x="${x}" y="${(+y - 9).toFixed(2)}"`);
      h += [...Array(n - 1)].map((_, j) => K.t(cx(j), YE - 8, `x${SUB[j]}`, 's tm')).join('') + K.t(cx(n - 1), YE - 8, 'b', 's tm') + K.t(cx(n), YE - 8, 'sin', 's tm');
      h += K.r(cx(n) - 18, YE + 4, 36, OE.h * 3, 'fc', 6);
      // La escalera: baja por la izquierda de cada pivote.
      const esc = [], tope = YE + 2;
      c.forEach((j, i) => { if (j >= n) return; const x = cx(j) - OE.w / 2; esc.push([x, i ? cy(i) - OE.h / 2 : tope], [x, cy(i) + OE.h / 2 - 4]); if (c[i + 1] != null && c[i + 1] < n) esc.push([cx(c[i + 1]) - OE.w / 2, cy(i) + OE.h / 2 - 4]); });
      return h + K.f(f, esc.length > 1 ? K.pl(esc, 'lo gr') : '');
    },
    lee: (v, p) => [0, 1, 2].map(i => `$F_${i + 1}$: ${v[`p${i}`] === p.M[0].length ? 'sin pivote' : `columna ${v[`p${i}`] + 1}`}`).join(', '),
    aviso: (v, p) => {
      const n = p.M[0].length, c = pivs(p);
      for (let i = 0; i < 3; i++) {
        const k = v[`p${i}`];
        if (k === c[i]) continue;
        if (c[i] === n) return `${fila(i)} es toda de ceros: no tiene pivote. Lleva su marca a «sin».`;
        if (k === n) return `${fila(i)} sí tiene pivote: su primer número distinto de cero.`;
        if (k === n - 1) return `La columna b no es de una incógnita: el pivote de ${fila(i)} está en la parte de A.`;
        if (k < c[i]) return `En esa casilla de ${fila(i)} hay un 0: el pivote es el primer número distinto de cero, de izquierda a derecha.`;
        return `En ${fila(i)} hay un número distinto de cero más a la izquierda: ese es el pivote.`;
      }
      return 'Revisa las marcas.';
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- sustitución hacia atrás desde la matriz escalonada
  // Matriz escalonada 3×4 con solución única; el valor de cada incógnita se arrastra junto a su fila, de abajo hacia arriba.
  //   params { M, extra: [fichas que sobran], mira: [aviso z, y, x], trampas, ok }
  const OS = { w: 40, h: 44 }, XS = 30, YS = 20, VAR = ['x', 'y', 'z'];
  const solu = p => LK.rref(p.M).R.map(r => r[3]);
  const yS = i => YS + 4 + i * OS.h + OS.h / 2;
  XG.rotula('ls-sustitucion-atras', {
    slots: () => [2, 1, 0].map(i => ({ x: 290, y: yS(i), w: 66, h: 36 })),
    fichas: p => [...[2, 1, 0].map(i => ft(solu(p)[i])), ...p.extra], metas: p => [2, 1, 0].map(i => ft(solu(p)[i])),
    texto: p => `$z = ${LK.ftex(solu(p)[2])}$, $y = ${LK.ftex(solu(p)[1])}$, $x = ${LK.ftex(solu(p)[0])}$`, alto: () => 226,
    fondo(K, p, f) {
      const s = solu(p);
      let h = LK.mat(K, XS, YS, p.M, { ...OS, aug: 3 }) + VAR.map((x, i) => K.t(252, yS(i) + 5, `${x} =`, 'ta', 'end')).join('');
      h += VAR.map((x, j) => K.t(XS + 7 + j * OS.w + OS.w / 2, YS - 6, x, 's tm')).join('');
      h += K.f(f, K.ar(333, yS(2) + 14, 333, yS(0) - 14, 'lm'));
      h += K.f(f, p.M.map((r, i) => {
        const t = r.slice(0, 3).map((a, j) => (F.cero(a) ? '' : `${ft(a)}·${ft(s[j])}`)).filter(Boolean).join(' + ').replace(/\+ −/g, '− ');
        return K.t(170, 178 + i * 17, `${fila(i)}: ${t} = ${ft(r[3])} ✓`, 's to');
      }).join(''));
      return h;
    },
    aviso: (q, p) => { const m = [2, 1, 0].map(i => ft(solu(p)[i])), k = m.findIndex((x, i) => q[i][0] !== x); return p.trampas?.[`${k}:${q[k][0]}`] || p.mira[k]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------- Gauss-Jordan: limpiar encima del pivote
  // La matriz ya está escalonada con pivotes 1; se anulan las casillas encima del último pivote con dos reglas.  v { a, b }
  //   params { M: 3×4, ok }
  const OL = { w: 40, h: 30 }, XL = 150, YL = 30;
  const kArriba = (p, i) => LK.F.val(F.neg(p.M[i][2]));
  const tras3 = (p, v) => suma(suma(p.M, 0, v.a, 2), 1, v.b, 2);
  XG.figura('ls-limpia-arriba', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: () => [{ k: 'a', min: -5, max: 5, paso: 1, et: 'a: F₁ + a·F₃' }, { k: 'b', min: -5, max: 5, paso: 1, et: 'b: F₂ + b·F₃' }],
    ok: (v, p) => v.a === kArriba(p, 0) && v.b === kArriba(p, 1),
    sol: p => ({ a: kArriba(p, 0), b: kArriba(p, 1) }),
    texto: p => `$a = ${kArriba(p, 0)}$ y $b = ${kArriba(p, 1)}$`,
    alto: () => 236,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), N = tras3(p, { a, b }), z = [0, 1].map(i => F.cero(N[i][2]));
      let h = LK.mat(K, XL, YL, N, { ...OL, aug: 3, fila: i => (i === 2 ? 'fh' : ''), col: j => (j === 2 ? 'fhg' : ''),
        cls: (i, j) => (j === 2 && i < 2 && f > 0.5 ? (z[i] ? 'to' : 'tf') : '') });
      const yR = i => YL + 4 + i * OL.h + OL.h / 2 + 5;
      h += K.t(8, yR(0), `F₁ + (${sg(a)})·F₃`, 's tg', 'start') + K.t(8, yR(1), `F₂ + (${sg(b)})·F₃`, 's tg', 'start') + K.t(8, yR(2), 'F₃ (pivote)', 's ta', 'start');
      h += K.c(XL + 7 + 2 * OL.w + OL.w / 2, yR(2) - 5, 13, 'fn');
      return h + K.f(f, K.t(332, 18, z[0] && z[1] ? 'columna del pivote limpia' : `encima del pivote: ${ft(N[0][2])} y ${ft(N[1][2])}`, `s ${z[0] && z[1] ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const N = tras3(p, v); return `$F_1 \\to ${filaTex(N[0])}$, $F_2 \\to ${filaTex(N[1])}$`; },
    aviso: (v, p) => {
      for (const [i, k] of [[0, v.a], [1, v.b]]) {
        if (k === kArriba(p, i)) continue;
        const r = F.add(p.M[i][2], k);
        if (k && k === -kArriba(p, i)) return `En ${fila(i)} sumaste con el signo al revés: encima del pivote quedó ${ft(r)}.`;
        return `En ${fila(i)} encima del pivote queda ${ft(r)}: como el pivote vale 1, el múltiplo es el número de encima con el signo cambiado.`;
      }
      return 'Revisa los dos múltiplos.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: restar filas hasta el cero
  // Se fija cuántas veces se resta F₁ a F₂; al soltar, las barras de F₂ cambian hasta F₂ − m·F₁.
  //   tiro { q, F1: [4 números], F2: [4 números], m }
  const XB = j => 70 + j * 62, Y0 = 150;
  const escalaB = t => { let M = 1; for (let v = 0; v <= 9; v++) t.F2.forEach((x, j) => { M = Math.max(M, Math.abs(x - v * t.F1[j])); }); return 54 / M; };
  XG.tiros('ls-resta-filas', {
    perilla: () => ({ et: 'veces que se resta F₁', min: 0, max: 9, cara: v => v, lee: v => `F₂ − ${v}·F₁` }),
    meta: t => t.m, alto: 232, ms: 1500, pie: 'Fija cuántas veces se resta F₁ y suelta.',
    dib(t, v, K, p, f) {
      const u = escalaB(t), m = v == null ? 0 : v * f, R = t.F2.map((x, j) => x - m * t.F1[j]);
      let h = LK.mat(K, 60, 8, [t.F1], { w: 62, h: 22, aug: 3, et: 'F₁', cls: j => (j ? 'ta' : 'ta') }) + K.c(60 + 7 + 31, 8 + 4 + 11, 13, 'fn');
      h += LK.mat(K, 60, 42, [t.F2], { w: 62, h: 22, aug: 3, et: 'F₂', cls: () => 'tg' });
      h += K.l(40, Y0, 330, Y0, 'lm') + ['x', 'y', 'z', 'b'].map((e, j) => K.t(XB(j) + 28, 224, e, 's tm')).join('');
      R.forEach((x, j) => {
        const hh = x * u, top = Math.min(Y0, Y0 - hh), ok = j === 0 && v != null && f >= 1;
        h += K.r(XB(j) + 10, top, 36, Math.abs(hh), j ? 'fg' : ok ? (Math.abs(x) < 1e-9 ? 'fo' : 'fF') : 'fa', 3);
        h += K.t(XB(j) + 28, x >= 0 ? top - 6 : top + Math.abs(hh) + 14, sg(Math.round(x * 10) / 10), `s ${j ? 'tg' : 'ta'}`);
      });
      if (v == null) return h;
      return h + K.t(332, 98, `F₂ − ${v}·F₁`, 's tm', 'end') + K.f(f * 3 - 2, K.t(332, 116, `bajo el pivote: ${sg(t.F2[0] - v * t.F1[0])}`, `s ${t.F2[0] - v * t.F1[0] === 0 ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const r = t.F2[0] - v * t.F1[0]; return `Con ${v} veces queda ${sg(r)} bajo el pivote: ${r * t.F1[0] > 0 ? 'falta restar más veces' : 'restaste de más'}.`; },
    cuenta: t => `$F_2 - ${t.m}F_1 = ${filaTex(t.F2.map((x, j) => F(x - t.m * t.F1[j])))}$`,
  });
})();
;
//#archivo js/games/lin-escena-6.js
// Álgebra Lineal · juegos de la lección lin-6 «Rango y tipos de solución» (spec 2026-12-07-curso-algebra-lineal).
// El rango cuenta pivotes; comparar el de A con el de [A | b] dice si hay solución y las columnas sin pivote dan las variables
// libres de la solución paramétrica. Un parámetro k en la matriz decide entre una, ninguna e infinitas. Armazones de
// figura-kit.js (XG.figura, XG.rotula, XG.tiros), dibujo con el kit LK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const F = LK.F, sg = LK.menos, ft = LK.ftxt;
  const SUB = ['₁', '₂', '₃', '₄', '₅', '₆'];
  // Trozo de la recta ax + by = c que cabe en el cuadro del plano, o null.
  function trozo(a, b, c, P) {
    const q = [], mete = (x, y) => { if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9 && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) q.push([x, y]); };
    if (Math.abs(b) > 1e-12) { mete(P.x0, (c - a * P.x0) / b); mete(P.x1, (c - a * P.x1) / b); }
    if (Math.abs(a) > 1e-12) { mete((c - b * P.y0) / a, P.y0); mete((c - b * P.y1) / a, P.y1); }
    let mejor = null, d = 0;
    q.forEach(u => q.forEach(w => { const e = Math.hypot(u[0] - w[0], u[1] - w[1]); if (e > d + 1e-9) { d = e; mejor = [u, w]; } }));
    return mejor;
  }
  const recta = (K, P, a, b, c, cls) => { if (!a && !b) return ''; const s = trozo(a, b, c, P); return s ? K.l(P.X(s[0][0]), P.Y(s[0][1]), P.X(s[1][0]), P.Y(s[1][1]), cls) : ''; };
  // Rangos de A y de [A | b] y el caso que dicen.
  const rangos = M => ({ A: LK.rango(M.map(r => r.slice(0, -1))), Ab: LK.rango(M), n: M[0].length - 1 });
  const casoDe = M => { const r = rangos(M); return r.A < r.Ab ? 'ninguna' : r.A === r.n ? 'una' : 'infinitas'; };
  const pivote = r => r.findIndex(x => !F.cero(x));
  // Escalona hacia abajo sin normalizar (para mostrar la escalera con números enteros cuando se puede).
  function escalona(M0) {
    const M = M0.map(r => r.map(LK.fr)), m = M.length, n = M[0].length - 1;
    let f = 0;
    for (let c = 0; c < n && f < m; c++) {
      let p = f; while (p < m && F.cero(M[p][c])) p++;
      if (p === m) continue;
      [M[f], M[p]] = [M[p], M[f]];
      for (let i = f + 1; i < m; i++) if (!F.cero(M[i][c])) { const t = F.div(M[i][c], M[f][c]); M[i] = M[i].map((x, j) => F.sub(x, F.mul(t, M[f][j]))); }
      f++;
    }
    return M;
  }

  // ---------------------------------------------------------------- rango de A y de [A | b] en tres escaleras
  // Tres matrices escalonadas 3×4; bajo cada una se arrastra el rango de A y el de [A | b]. Al comprobar sale el caso.
  //   params { M: [3 matrices], extra: [fichas que sobran], ok }
  const OR = { w: 22, h: 18 }, XR = [8, 119, 230], YR = 34;
  const rgs = p => p.M.flatMap(M => { const r = rangos(M); return [`${r.A}`, `${r.Ab}`]; });
  const NOMC = { una: 'una solución', ninguna: 'ninguna', infinitas: 'infinitas' };
  XG.rotula('ls-rango-escalon', {
    slots: () => XR.flatMap(x => [{ x: x + 27, y: 140, w: 44, h: 34 }, { x: x + 77, y: 140, w: 44, h: 34 }]),
    fichas: p => [...rgs(p), ...p.extra], metas: rgs,
    texto: p => p.M.map((M, i) => { const r = rangos(M); return `matriz ${i + 1}: $${r.A}$ y $${r.Ab}$`; }).join('; '), alto: () => 190,
    fondo(K, p, f) {
      return p.M.map((M, i) => {
        const x = XR[i], c = casoDe(M), r = rangos(M);
        return K.t(x + 51, 20, `matriz ${i + 1}`, 's tm') + LK.mat(K, x, YR, M, { ...OR, aug: 3, fila: k => (f > 0.5 && k >= r.A ? (pivote(M[k].map(LK.fr)) === 3 ? 'fF' : 'fc') : '') })
          + K.t(x + 27, 114, 'A', 's ta') + K.t(x + 77, 114, '[A | b]', 's tg')
          + K.f(f, K.t(x + 51, 180, NOMC[c], `s ${c === 'ninguna' ? 'tf' : 'to'}`));
      }).join('');
    },
    aviso: (q, p) => {
      const m = rgs(p), k = m.findIndex((x, i) => q[i][0] !== x), i = Math.floor(k / 2), puso = +q[k][0], bien = +m[k];
      if (k % 2 === 0) return puso > bien ? `En la matriz ${i + 1} contaste de más en A: una fila de ceros en A no suma al rango, aunque su b no sea cero.`
        : `En la matriz ${i + 1}, A tiene más filas con pivote: cuenta cada fila que no sea toda de ceros a la izquierda de la raya.`;
      return puso < bien ? `En [A | b] de la matriz ${i + 1} la columna b también cuenta: una fila (0 0 0 | c) con c distinto de 0 tiene su pivote en b.`
        : `En [A | b] de la matriz ${i + 1} el rango no puede pasar de las filas que tienen algo distinto de cero.`;
    },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------- columnas básicas y libres
  // Forma escalonada reducida; cada columna de incógnita tiene una ficha que se baja a «libre» o se deja en «básica».
  //   v { c0 … c(n−1) } (0 básica, 1 libre)   params { M: forma reducida (última columna b), ok }
  const YB = 140, YL = 184, OL = { w: 38, h: 24 };
  const nInc = p => p.M[0].length - 1;
  const XL = p => (340 - LK.matW(p.M, OL)) / 2, cxL = (p, j) => XL(p) + 7 + j * OL.w + OL.w / 2;
  const libres = p => { const piv = p.M.map(r => pivote(r.slice(0, -1).map(LK.fr))); return [...Array(nInc(p)).keys()].map(j => (piv.includes(j) ? 0 : 1)); };
  const nombres = (p, t) => libres(p).map((l, j) => (l === t ? `x${SUB[j]}` : '')).filter(Boolean).join(', ');
  XG.figura('ls-columnas-libres', {
    ini: p => Object.fromEntries([...Array(nInc(p)).keys()].map(j => [`c${j}`, 0])),
    manijas: p => [...Array(nInc(p)).keys()].map(j => ({ k: `c${j}`, min: 0, max: 1, paso: 1, rot: () => `x${SUB[j]}`, en: v => [cxL(p, j), v[`c${j}`] ? YL : YB], de: (x, y) => (y - YB) / (YL - YB) })),
    ok: (v, p) => libres(p).every((l, j) => v[`c${j}`] === l),
    sol: p => Object.fromEntries(libres(p).map((l, j) => [`c${j}`, l])),
    texto: p => `libres: ${nombres(p, 1)}; básicas: ${nombres(p, 0)}`,
    alto: () => 230, pie: 'Baja a «libre» la ficha de cada columna sin pivote.',
    dib(v, K, p, f) {
      const n = nInc(p), L = libres(p), x0 = XL(p);
      let h = K.r(8, YB - 18, 324, 36, 'fc', 6) + K.r(8, YL - 18, 324, 36, 'fc', 6) + K.t(14, YB - 22, 'básicas', 's tm', 'start') + K.t(14, YL + 30, 'libres', 's tm', 'start');
      h += [...Array(n)].map((_, j) => K.t(cxL(p, j), 18, `x${SUB[j]}`, 's tm')).join('') + K.t(cxL(p, n), 18, 'b', 's tm');
      h += LK.mat(K, x0, 24, p.M, { ...OL, aug: n, col: j => (f > 0.5 && j < n ? (L[j] ? 'fhg' : '') : ''),
        cls: (i, j) => (f > 0.5 && j === pivote(p.M[i].slice(0, -1).map(LK.fr)) ? 'to' : '') });
      h += [...Array(n)].map((_, j) => K.l(cxL(p, j), 112, cxL(p, j), YL + 14, 'ls d')).join('');
      return h + K.f(f, [...Array(n)].map((_, j) => (v[`c${j}`] !== L[j] ? K.c(cxL(p, j), v[`c${j}`] ? YL : YB, 20, 'fF') : '')).join(''));
    },
    lee: (v, p) => { const l = [...Array(nInc(p)).keys()].filter(j => v[`c${j}`]).map(j => `x_${j + 1}`); return l.length ? `libres: $${l.join(', ')}$` : 'ninguna libre'; },
    aviso: (v, p) => {
      const L = libres(p);
      for (let j = 0; j < L.length; j++) {
        if (v[`c${j}`] === L[j]) continue;
        return L[j] ? `La columna de x${SUB[j]} no tiene pivote: ninguna fila la despeja, así que x${SUB[j]} queda libre.`
          : `La columna de x${SUB[j]} tiene un pivote (un 1 que empieza una fila): x${SUB[j]} es básica, se despeja de esa fila.`;
      }
      return 'Revisa las fichas.';
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- la solución paramétrica
  // Forma reducida 3×4 con una columna libre: se arrastran el punto y la dirección de x = p + t·d.
  //   params { M, extra: [fichas que sobran], ok }
  const OP = { w: 34, h: 24 }, YP = [148, 182, 216];
  const param = p => {
    const n = p.M[0].length - 1, R = p.M.map(r => r.map(LK.fr)), piv = R.map(r => pivote(r.slice(0, -1))), lib = [...Array(n).keys()].find(j => !piv.includes(j));
    const pt = Array(n).fill(F(0)), d = Array(n).fill(F(0));
    R.forEach((r, i) => { if (piv[i] >= 0) { pt[piv[i]] = r[n]; d[piv[i]] = F.neg(r[lib]); } });
    d[lib] = F(1);
    return { pt, d, lib };
  };
  const metasP = p => { const { pt, d } = param(p); return [...pt, ...d].map(ft); };
  const VS = ['x', 'y', 'z'];
  XG.rotula('ls-arma-parametrica', {
    slots: () => [...YP.map(y => ({ x: 156, y, w: 44, h: 32 })), ...YP.map(y => ({ x: 276, y, w: 44, h: 32 }))],
    fichas: p => [...metasP(p), ...p.extra], metas: metasP,
    texto: p => { const { pt, d } = param(p); return `$(${pt.map(LK.ftex).join(', ')}) + t\\,(${d.map(LK.ftex).join(', ')})$`; }, alto: () => 240,
    fondo(K, p, f) {
      const { pt, d, lib } = param(p), n = 3;
      let h = VS.map((e, j) => K.t(8 + 7 + j * OP.w + OP.w / 2, 18, e, 's tm')).join('') + K.t(8 + 7 + 3 * OP.w + OP.w / 2, 18, 'b', 's tm');
      h += LK.mat(K, 8, 24, p.M, { ...OP, aug: n, col: j => (j === lib ? 'fhg' : '') });
      h += K.t(332, 40, `${VS[lib]} es libre: ${VS[lib]} = t`, 's tg', 'end');
      const linea = j => {
        if (j === lib) return `${VS[j]} = t`;
        const b = F.val(d[j]);
        return `${VS[j]} = ${ft(pt[j])}${b ? `${b < 0 ? ' − ' : ' + '}${Math.abs(b) === 1 ? '' : ft(F.mul(b < 0 ? -1 : 1, d[j]))}t` : ''}`;
      };
      h += K.f(f, VS.map((e, j) => K.t(332, 64 + j * 20, linea(j), 's to', 'end')).join(''));
      // Las dos columnas: punto y dirección, con sus corchetes.
      const cor = (x, l) => K.pl([[x + 6 * l, 128], [x, 128], [x, 234], [x + 6 * l, 234]], 'lk-cb');
      h += K.t(98, 186, VS.join(', ').replace(/^/, '(') + ') =', 's', 'end');
      h += cor(128, 1) + cor(184, -1) + K.t(216, 186, '+  t', '', 'middle') + cor(248, 1) + cor(304, -1);
      h += K.t(156, 122, 'punto', 's tm') + K.t(276, 122, 'dirección', 's tm');
      return h;
    },
    aviso: (q, p) => {
      const m = metasP(p), k = m.findIndex((x, i) => q[i][0] !== x), { d, lib } = param(p), j = k % 3, puso = q[k][0];
      if (k < 3) return j === lib ? `${VS[j]} es la libre: en el punto (t = 0) vale 0.` : `El punto es lo que vale cada básica cuando t = 0: mira la columna b de la fila de ${VS[j]}.`;
      if (j === lib) return `${VS[j]} = t avanza 1 por cada t: su número en la dirección es 1.`;
      if (puso === ft(F.neg(d[j]))) return `Signo: al pasar el término de ${VS[lib]} al otro lado del igual, su coeficiente cambia de signo.`;
      return `La dirección de ${VS[j]} es el número que acompaña a t: el coeficiente de ${VS[lib]} en su fila, con el signo cambiado.`;
    },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------- un parámetro k en la matriz
  // Sistema 3×3 con k en la tercera fila; la regla mueve k, la matriz y su escalera cambian en vivo. Se busca el k del caso pedido.
  //   v { k }   params { M: 3×4 (una casilla puede ser [c0, c1, c2] = c0 + c1·k + c2·k²), rk: [min, max], caso, sim, ult, ok }
  const OK6 = { w: 30, h: 24 };
  const conK = (p, k) => p.M.map(r => r.map(e => (Array.isArray(e) ? e[0] + e[1] * k + e[2] * k * k : e)));
  const kSol = p => { for (let k = p.rk[0]; k <= p.rk[1]; k++) if (casoDe(conK(p, k)) === p.caso) return k; return null; };
  XG.figura('ls-parametro-k', {
    ini: p => ({ k: p.k0 ?? 0 }),
    manijas: p => [{ k: 'k', min: p.rk[0], max: p.rk[1], paso: 1, et: 'k' }],
    ok: (v, p) => casoDe(conK(p, v.k)) === p.caso,
    sol: p => ({ k: kSol(p) }),
    texto: p => `$k = ${kSol(p)}$`,
    alto: () => 250,
    dib(v, K, p, f) {
      const k = Math.round(v.k), M = conK(p, k), E = escalona(M), c = casoDe(M);
      let h = K.t(75, 22, 'el sistema', 's tm') + K.t(265, 22, 'escalonada', 's tm');
      h += LK.mat(K, 8, 32, M, { ...OK6, aug: 3, fila: i => (i === 2 ? 'fhg' : '') }) + LK.flecha(K, 148, 72, 192, 72, 'lm');
      h += LK.mat(K, 198, 32, E, { ...OK6, aug: 3, fila: i => (i === 2 ? 'fh' : '') });
      h += K.t(170, 138, p.sim, 's tm') + K.t(170, 158, p.ult, 's tm');
      return h + K.f(f, K.t(170, 182, `con k = ${sg(k)}: ${c === 'una' ? 'una solución' : c === 'ninguna' ? 'ninguna solución' : 'infinitas soluciones'}`, `s ${c === p.caso ? 'to' : 'tf'}`));
    },
    lee: (v, p) => { const E = escalona(conK(p, v.k)); return `última fila: $(${E[2].slice(0, 3).map(LK.ftex).join(', ')} \\mid ${LK.ftex(E[2][3])})$`; },
    aviso: (v, p) => {
      const M = conK(p, v.k), E = escalona(M), c = casoDe(M), u = E[2].map(ft);
      if (c === 'una') return `Con k = ${sg(v.k)} la última fila tiene pivote en la parte de A (${u[2]}): hay un pivote por incógnita y la solución es única.`;
      if (c === 'ninguna') return `Con k = ${sg(v.k)} la última fila es (0, 0, 0 | ${u[3]}): eso dice 0 = ${u[3]}, ninguna solución, no ${p.caso === 'infinitas' ? 'infinitas' : 'lo pedido'}.`;
      return `Con k = ${sg(v.k)} la última fila es toda de ceros: los rangos coinciden y sobra una incógnita, infinitas soluciones, no ninguna.`;
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- la recta de los k
  // Un sistema 2×2 con k; sobre la recta de los valores de k se arrastra qué pasa en los dos valores especiales y en los demás.
  //   params { q: texto del sistema, E: [[a, b, c], [d, e, f]] (casillas [c0, c1, c2]), kN, kI, otro, extra, mira, trampas, ok }
  const XK = k => 170 + k * 35, YK = 64;
  const evalE = (p, k) => p.E.map(r => r.map(e => (Array.isArray(e) ? e[0] + e[1] * k + e[2] * k * k : e)));
  const mini = (K, p, k, cx, cy) => {
    const P = LK.plano({ x0: -4, x1: 4, y0: -3, y1: 3 }, cx, cy, 6), [r1, r2] = evalE(p, k), mismo = casoDe(evalE(p, k)) === 'infinitas';
    return K.r(cx - 26, cy - 20, 52, 40, 'fc', 4) + K.l(P.X(-4), P.Y(0), P.X(4), P.Y(0), 'ls') + K.l(P.X(0), P.Y(-3), P.X(0), P.Y(3), 'ls')
      + recta(K, P, ...r1, 'la') + recta(K, P, ...r2, mismo ? 'lg d' : 'lg');
  };
  const SK = p => [{ x: XK(p.kN), y: 122 }, { x: XK(p.kI), y: 122 }, { x: 170, y: 184 }];
  XG.rotula('ls-recta-de-k', {
    slots: p => SK(p).map(s => ({ ...s, w: 96, h: 34 })),
    fichas: p => ['ninguna', 'infinitas', 'una', ...p.extra], metas: () => ['ninguna', 'infinitas', 'una'],
    texto: p => `$k = ${p.kN}$: ninguna; $k = ${p.kI}$: infinitas; otro $k$: una`, alto: () => 256,
    fondo(K, p, f) {
      let h = K.t(170, 20, p.q, 's') + K.l(XK(-4) - 12, YK, XK(4) + 12, YK, 'lm');
      for (let k = -4; k <= 4; k++) h += K.l(XK(k), YK - 4, XK(k), YK + 4, 'lm') + K.t(XK(k), YK + 18, sg(k), 's tm');
      h += K.c(XK(p.kN), YK, 5, 'fn') + K.c(XK(p.kI), YK, 5, 'fn') + K.t(XK(4) + 6, YK - 10, 'k', 's tm', 'start');
      h += K.t(XK(p.kN), 100, `k = ${sg(p.kN)}`, 's ta') + K.t(XK(p.kI), 100, `k = ${sg(p.kI)}`, 's ta') + K.t(170, 162, 'cualquier otro k', 's ta');
      return h + K.f(f, mini(K, p, p.kN, XK(p.kN), 228) + mini(K, p, p.kI, XK(p.kI), 228) + mini(K, p, p.otro, 170, 228));
    },
    aviso: (q, p) => {
      const m = ['ninguna', 'infinitas', 'una'], k = m.findIndex((x, i) => q[i][0] !== x);
      if (q[k][0] === 'dos') return 'Un sistema lineal nunca tiene exactamente dos soluciones: o ninguna, o una, o infinitas.';
      return p.trampas?.[`${k}:${q[k][0]}`] || p.mira[k];
    },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------- el rango se ve en los planos
  // Tres escenas de tres planos (un punto, una recta común, un túnel); bajo cada una se arrastra «rango A y rango [A | b]».
  //   params { orden: ['punto' | 'recta' | 'tunel'] × 3, extra, ok }
  const RG = { punto: '3 y 3', recta: '2 y 2', tunel: '2 y 3' }, VER = { punto: 'una', recta: 'infinitas', tunel: 'ninguna' };
  const CXG = [60, 170, 280];
  const escena3 = (K, tipo, cx, f) => {
    const C = LK.p3({ cx, cy: 78, u: 21, az: 35, el: 22 });
    let h = '';
    if (tipo === 'punto') {
      h += LK.plano3(K, C, [1, 0, 0], [0, 1, 0], [0, 0, 0], 'fa', 1.5) + LK.plano3(K, C, [0, 1, 0], [0, 0, 1], [0, 0, 0], 'fg', 1.5) + LK.plano3(K, C, [1, 0, 0], [0, 0, 1], [0, 0, 0], 'fo', 1.5);
      const q = C.P([0, 0, 0]); h += K.f(f, K.c(q[0], q[1], 5, 'fk'));
    } else if (tipo === 'recta') {
      [0, 60, 120].forEach((g, i) => { const a = g * Math.PI / 180; h += LK.plano3(K, C, [Math.cos(a), Math.sin(a), 0], [0, 0, 1], [0, 0, 0], ['fa', 'fg', 'fo'][i], 1.5); });
      h += K.f(f, LK.recta3(K, C, [0, 0, 0], [0, 0, 1], -1.7, 1.7, 'lo gr'));
    } else {
      const V = [[-1.2, -0.7], [1.2, -0.7], [0, 1.3]];
      V.forEach((a, i) => {
        const b = V[(i + 1) % 3], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        h += LK.plano3(K, C, [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], [0, 0, 1], m, ['fa', 'fg', 'fo'][i], 1.3);
        h += K.f(f, LK.recta3(K, C, [a[0], a[1], 0], [0, 0, 1], -1.3, 1.3, 'lf'));
      });
    }
    return h;
  };
  XG.rotula('ls-rango-geometria', {
    slots: () => CXG.map(x => ({ x, y: 150, w: 70, h: 34 })),
    fichas: p => [...p.orden.map(t => RG[t]), ...p.extra], metas: p => p.orden.map(t => RG[t]),
    texto: p => p.orden.map(t => RG[t]).join('; '), alto: () => 200,
    fondo(K, p, f) {
      return K.t(170, 16, 'rango de A y rango de [A | b]', 's tm') + p.orden.map((t, i) => escena3(K, t, CXG[i], f)
        + K.f(f, K.t(CXG[i], 188, VER[t] === 'una' ? 'una solución' : VER[t], `s ${VER[t] === 'ninguna' ? 'tf' : 'to'}`))).join('');
    },
    aviso: (q, p) => {
      const k = p.orden.findIndex((t, i) => q[i][0] !== RG[t]), t = p.orden[k];
      return {
        punto: 'Esos tres planos tienen un solo punto en común: la solución es única, así que hay un pivote por cada incógnita.',
        recta: 'Esos planos comparten una recta entera: hay solución (los dos rangos son iguales) y queda una variable libre.',
        tunel: 'Esos planos se cortan de dos en dos, pero ningún punto está en los tres: no hay solución, y eso pasa cuando [A | b] tiene un pivote más que A.',
      }[t];
    },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: girar la recta hasta que sea paralela
  // Se fija k en a₂x + ky = c₂; al soltar, la segunda recta gira desde k = 0 hasta k. Paralela a la primera: ninguna solución.
  //   tiro { q, a1, b1, c1, a2, c2, k }
  const PG = LK.plano({ x0: -2, x1: 8, y0: -3, y1: 5 }, 104, 136, 22);
  const eqTx = (a, b, c) => `${a === 1 ? '' : a}x + ${b === 1 ? '' : b}y = ${c}`;
  XG.tiros('ls-gira-paralela', {
    perilla: () => ({ et: 'k', min: 0, max: 12, cara: v => v, lee: v => `k = ${v}` }),
    meta: t => t.k, alto: 214, ms: 1500, pie: 'Fija k y suelta: la segunda recta gira hasta su lugar.',
    dib(t, v, K, p, f) {
      let h = LK.rejilla(K, PG) + recta(K, PG, t.a1, t.b1, t.c1, 'la gr');
      h += K.t(8, 16, eqTx(t.a1, t.b1, t.c1), 's ta', 'start') + K.t(8, 34, `${t.a2}x + ky = ${t.c2}`, 's tg', 'start');
      if (v == null) return h;
      const kk = v * f, par = t.a1 * v === t.b1 * t.a2;
      h += recta(K, PG, t.a2, kk, t.c2, 'lg gr');
      if (f < 1) return h;
      return h + K.t(332, 16, par ? 'paralelas: ninguna solución' : 'se cortan: una solución', `s ${par ? 'to' : 'tf'}`, 'end');
    },
    falla: (t, v) => `Con k = ${v}: ${t.a1}·${v} = ${t.a1 * v} y ${t.b1}·${t.a2} = ${t.b1 * t.a2} son distintos, así que las rectas se cortan.`,
    cuenta: t => `$${t.a1} \\cdot k = ${t.b1} \\cdot ${t.a2} \\Rightarrow k = ${t.k}$`,
  });
})();
;
//#archivo js/games/lin-escena-7.js
// Álgebra Lineal · juegos de la lección lin-7 «Sistemas homogéneos e independencia lineal» (spec 2026-12-07-curso-algebra-lineal).
// Un sistema homogéneo siempre tiene la solución trivial; la pregunta es si tiene otras. Con eso se decide la independencia lineal:
// c₁v₁ + … + cₖvₖ = 0 solo con todos los c en cero. Armazones de figura-kit.js dibujados con el kit LK; sin lienzo ni colores propios.
(() => {
  const F = LK.F, sg = n => LK.menos(String(n)), num = q => LK.F.val(q);
  // Ecuación con sus coeficientes («2x − 3y = 0»); cs puede traer números.
  const eq = (cs, c, vs = 'xyz') => {
    let s = '';
    cs.forEach((a, i) => {
      if (!a) return;
      const t = `${Math.abs(a) === 1 ? '' : Math.abs(a)}${vs[i]}`;
      s += s ? `${a < 0 ? ' − ' : ' + '}${t}` : `${a < 0 ? '−' : ''}${t}`;
    });
    return `${s || '0'} = ${sg(c)}`;
  };
  // Trozo de la recta ax + by = c dentro del cuadro del plano P (de LK.plano), o ''.
  function recta(K, P, a, b, c, cls) {
    const q = [], m = (x, y) => { if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9 && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) q.push([x, y]); };
    if (Math.abs(b) > 1e-12) { m(P.x0, (c - a * P.x0) / b); m(P.x1, (c - a * P.x1) / b); }
    if (Math.abs(a) > 1e-12) { m((c - b * P.y0) / a, P.y0); m((c - b * P.y1) / a, P.y1); }
    let s = null, d = 0;
    q.forEach(u => q.forEach(w => { const e = Math.hypot(u[0] - w[0], u[1] - w[1]); if (e > d + 1e-9) { d = e; s = [u, w]; } }));
    return s ? K.l(P.X(s[0][0]), P.Y(s[0][1]), P.X(s[1][0]), P.Y(s[1][1]), cls) : '';
  }
  const fl = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const vtx = v => `(${v.map(sg).join(', ')})`;

  // ------------------------------------------------- homogéneo 2×2: ¿cuándo hay soluciones además de la trivial?
  // Sistema ax + by = 0, cx + k·y = 0. Las dos rectas pasan por el origen; con det = ak − bc = 0 son la misma recta.  v { k }
  //   params { f1: [a, b], c, k0, min, max, trampa: { k, dice }, mira, ok }
  const PR = LK.plano({ x0: -4, x1: 4, y0: -4, y1: 4 }, 236, 116, 22);
  const kD = p => num(F.div(F.mul(p.f1[1], p.c), p.f1[0]));
  const det2 = (p, k) => p.f1[0] * k - p.f1[1] * p.c;
  XG.figura('ls-x-recta-doble', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: p.min, max: p.max, paso: 1, et: 'k, la entrada que falta' }],
    ok: (v, p) => v.k === kD(p),
    sol: p => ({ k: kD(p) }),
    texto: p => `$k = ${kD(p)}$`,
    alto: () => 280, pie: 'Mueve k: la segunda recta gira alrededor del origen.',
    dib(v, K, p, f) {
      const [a, b] = p.f1, k = Math.round(v.k), d = det2(p, k);
      let h = LK.rejilla(K, PR, { cada: 2 }) + recta(K, PR, a, b, 0, 'lg gr') + recta(K, PR, p.c, k, 0, 'la gr')
        + K.t(8, 24, 'Ax = 0', 'tm', 'start') + K.t(8, 46, eq([a, b], 0), 's tg', 'start') + K.t(8, 64, eq([p.c, k], 0), 's ta', 'start')
        + LK.mat(K, 18, 82, [[a, b, 0], [p.c, k, 0]], { aug: 2, cls: (i, j) => (i === 1 && j === 1 ? 'tf' : '') })
        + K.c(PR.X(0), PR.Y(0), 4, 'fk');
      const n = LK.nulo([[a, b], [p.c, k]]);
      let pts = '';
      if (n.length) {
        const w = LK.num(n[0]), s = Math.max(...w.map(Math.abs)) || 1;
        for (let t = -4; t <= 4; t++) { const x = w[0] / s * t, y = w[1] / s * t; if (t && Math.abs(x) <= 4 && Math.abs(y) <= 4) pts += K.c(PR.X(x), PR.Y(y), 3.5, 'fO'); }
      }
      const pa = x => (x < 0 ? `(${sg(x)})` : sg(x));
      return h + K.f(f, K.t(8, 216, `det = ${pa(a)}·${pa(k)} − ${pa(b)}·${pa(p.c)} = ${sg(d)}`, `s ${d ? 'tf' : 'to'}`, 'start')
        + K.t(8, 234, d ? 'solo la trivial (0, 0)' : 'una recta entera de soluciones', `s ${d ? 'tf' : 'to'}`, 'start') + pts);
    },
    lee: (v, p) => `$\\det = ${p.f1[0]} \\cdot (${v.k}) - (${p.f1[1]})(${p.c}) = ${det2(p, v.k)}$`,
    aviso: (v, p) => (p.trampa && v.k === p.trampa.k ? p.trampa.dice : `Con k = ${sg(v.k)} las rectas solo se cruzan en el origen: la única solución es la trivial. ${p.mira}`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------ una combinación no trivial que da cero: c₁v₁ + c₂v₂ + v₃ = 0
  // Se estiran v₁ y v₂ (manijas sobre sus rectas). Al comprobar, las flechas se encadenan punta con cola y se ve dónde acaban.
  //   v { a, b }   params { v: [v₁, v₂, v₃], c: [c₁, c₂] (la buena), c0, r (alcance de las manijas), mira, cero, ok }
  const PC = LK.plano({ x0: -7, x1: 7, y0: -6, y1: 6 }, 170, 116, 17);
  const proyecta = (x, y, w) => ((x - PC.ox) / PC.u * w[0] + (PC.oy - y) / PC.u * w[1]) / (w[0] * w[0] + w[1] * w[1]);
  const fin = (v, p) => [0, 1].map(i => v.a * p.v[0][i] + v.b * p.v[1][i] + p.v[2][i]);
  XG.figura('ls-x-cadena-cero', {
    ini: p => ({ a: p.c0[0], b: p.c0[1] }),
    manijas: p => [
      { k: 'a', min: -p.r, max: p.r, paso: 1, rot: () => 'c₁', en: v => [PC.X(v.a * p.v[0][0]), PC.Y(v.a * p.v[0][1])], de: (x, y) => proyecta(x, y, p.v[0]) },
      { k: 'b', min: -p.r, max: p.r, paso: 1, rot: () => 'c₂', en: v => [PC.X(v.b * p.v[1][0]), PC.Y(v.b * p.v[1][1])], de: (x, y) => proyecta(x, y, p.v[1]) }],
    ok: (v, p) => fin(v, p).every(x => x === 0),
    sol: p => ({ a: p.c[0], b: p.c[1] }),
    texto: p => `$${p.c[0]}\\mathbf{v}_1 + (${p.c[1]})\\mathbf{v}_2 + \\mathbf{v}_3 = \\mathbf{0}$`,
    alto: () => 232, pie: 'Estira o voltea v₁ y v₂ arrastrando sus puntas.',
    dib(v, K, p, f) {
      const [v1, v2, v3] = p.v, a = Math.round(v.a), b = Math.round(v.b), A = [a * v1[0], a * v1[1]], B = [b * v2[0], b * v2[1]], O = [0, 0];
      let h = LK.rejilla(K, PC, { sin: true })
        + `<g opacity="0.5">${fl(K, PC, O, v1, 'lm', 'v₁')}${fl(K, PC, O, v2, 'lm', 'v₂')}</g>` + fl(K, PC, O, v3, 'lf', 'v₃')
        + K.t(8, 18, `c₁ = ${sg(a)}   c₂ = ${sg(b)}`, 's tm', 'start') + K.t(332, 18, 'c₁v₁ + c₂v₂ + v₃ = 0 ?', 's tm', 'end');
      const g = Math.min(1, f * 1.5);
      // Mientras se responde, c₁v₁ y c₂v₂ salen del origen; al comprobar, c₂v₂ se corre a la punta de c₁v₁ y luego entra v₃.
      const B0 = [A[0] * g, A[1] * g], B1 = [B0[0] + B[0], B0[1] + B[1]];
      h += (a ? fl(K, PC, O, A, 'la gr', 'c₁v₁') : '') + (b ? fl(K, PC, B0, B1, 'lg gr', g > 0.9 ? '' : 'c₂v₂') : '');
      if (f > 0.01) {
        const e = fin(v, p), q = Math.max(0, Math.min(1, f * 2.5 - 1.4)), C = [A[0] + B[0], A[1] + B[1]];
        h += K.f(q, fl(K, PC, C, [C[0] + v3[0], C[1] + v3[1]], 'lf gr') + K.c(PC.X(e[0]), PC.Y(e[1]), 6, e[0] || e[1] ? 'fF' : 'fO')
          + K.t(332, 222, e[0] || e[1] ? `termina en ${vtx(e)}, no en 0` : 'vuelve al origen: dependientes', `s ${e[0] || e[1] ? 'tf' : 'to'}`, 'end'));
      }
      return h + K.c(PC.X(0), PC.Y(0), 4, 'fk');
    },
    lee: (v, p) => { const e = fin(v, p); return `$${v.a}\\mathbf{v}_1 + (${v.b})\\mathbf{v}_2 + \\mathbf{v}_3 = (${e[0]}, ${e[1]})$`; },
    aviso: (v, p) => { const e = fin(v, p); return !v.a && !v.b ? p.cero : `La cadena termina en ${vtx(e)}, no en el origen. ${p.mira}`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------ tres vectores de ℝ³: el tercero en el plano de los otros dos
  // u y v generan un plano por el origen; w tiene una entrada k que se elige. Dependientes ⇔ det[u v w] = 0 ⇔ w está en el plano.
  //   v { k }   params { u, v, w: [.., null, ..] (null = k), k0, min, max, mira, ok }
  const C3 = LK.p3({ cx: 112, cy: 172, u: 20, az: 32, el: 20 });
  const wDe = (p, k) => p.w.map(x => (x == null ? k : x));
  const kW = p => { const d0= LK.det([p.u, p.v, wDe(p, 0)]), d1 = LK.det([p.u, p.v, wDe(p, 1)]); return num(F.div(F.neg(d0), F.sub(d1, d0))); };
  XG.figura('ls-x-tercer-vector', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: p.min, max: p.max, paso: 1, et: 'k, la entrada de w que falta' }],
    ok: (v, p) => LK.F.cero(LK.det([p.u, p.v, wDe(p, v.k)])),
    sol: p => ({ k: kW(p) }),
    texto: p => `$k = ${kW(p)}$`,
    alto: () => 280, pie: 'Mueve k: la flecha w cambia; u y v generan el plano.',
    dib(v, K, p, f) {
      const k = Math.round(v.k), w = wDe(p, k), d = LK.det([p.u, p.v, w]), O = [0, 0, 0];
      let h = LK.ejes3(K, C3, 5) + LK.plano3(K, C3, p.u, p.v, O, 'fh', 1.5)
        + LK.flecha3(K, C3, O, p.u, 'la gr', 'u') + LK.flecha3(K, C3, O, p.v, 'lg gr', 'v') + LK.flecha3(K, C3, O, w, 'lf gr', 'w')
        + LK.mat(K, 236, 30, LK.T([p.u, p.v, w]), { cls: (i, j) => (j === 2 && p.w[i] == null ? 'tf' : '') })
        + ['u', 'v', 'w'].map((x, j, _, cw = (LK.matW(LK.T([p.u, p.v, w])) - 14) / 3) => K.t(243 + j * cw + cw / 2, 22, x, 's tm')).join('');
      // Al comprobar: la combinación de u y v más cercana en la vertical (la sombra de w en el plano) y el determinante.
      const M = [[p.u[0], p.v[0]], [p.u[1], p.v[1]]], c = LK.inv(M);
      if (c) {
        const ab = LK.num(LK.av(c, [w[0], w[1]])), base = [0, 1, 2].map(i => ab[0] * p.u[i] + ab[1] * p.v[i]);
        const P1 = C3.P(w), P2 = C3.P(base);
        h += K.f(f, K.l(P1[0], P1[1], P2[0], P2[1], 'lm d') + K.c(P2[0], P2[1], 3.5, LK.F.cero(d) ? 'fO' : 'fM'));
      }
      return h + K.f(f, K.t(236, 128, `det = ${LK.ftxt(d)}`, `s ${LK.F.cero(d) ? 'to' : 'tf'}`, 'start')
        + K.t(236, 148, LK.F.cero(d) ? 'w está en el plano' : 'w fuera del plano', `s ${LK.F.cero(d) ? 'to' : 'tf'}`, 'start')
        + K.t(236, 166, LK.F.cero(d) ? 'dependientes' : 'independientes', `s ${LK.F.cero(d) ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$\\det[\\mathbf{u}\\;\\mathbf{v}\\;\\mathbf{w}] = ${LK.ftex(LK.det([p.u, p.v, wDe(p, v.k)]))}$`,
    aviso: (v, p) => `Con k = ${sg(v.k)} el determinante no es cero: w se sale del plano de u y v y los tres son independientes. ${p.mira}`,
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------- forma paramétrica de las soluciones de un homogéneo escalonado
  // La reducida R (2×4) de un sistema Ax = 0 con x₃ = s y x₄ = t libres. Se arrastran las entradas de los dos vectores.
  //   params { R, metas: [s₁, s₂, t₁, t₂], fichas, mira: [por hueco], trampas, ok }
  const XS = [150, 270], YF = [124, 158, 192, 226];
  XG.rotula('ls-x-forma-parametrica', {
    slots: () => [[0, 0], [0, 1], [1, 0], [1, 1]].map(([c, r]) => ({ x: XS[c], y: YF[r], w: 56, h: 30 })),
    fichas: p => p.fichas, metas: p => p.metas,
    texto: p => `$\\mathbf{x} = s(${p.metas[0]}, ${p.metas[1]}, 1, 0) + t(${p.metas[2]}, ${p.metas[3]}, 0, 1)$`.replace(/−/g, '-'),
    alto: () => 250,
    fondo(K, p, f) {
      let h = LK.mat(K, 34, 8, p.R.map(r => [...r, 0]), { aug: 4, col: j => (j < 2 ? 'fh' : ''), et: '' })
        + K.t(204, 30, 'pivotes: x₁, x₂', 's ta', 'start') + K.t(204, 50, 'libres: x₃ = s, x₄ = t', 's tg', 'start')
        + K.t(24, YF[1] + 22, 'x =', 'ta', 'start') + K.t(96, YF[1] + 22, 's', 'tg') + K.t(216, YF[1] + 22, '+   t', 'tg');
      const br = (x0, x1) => K.pl([[x0 + 6, 104], [x0, 104], [x0, 246], [x0 + 6, 246]], 'lk-cb') + K.pl([[x1 - 6, 104], [x1, 104], [x1, 246], [x1 - 6, 246]], 'lk-cb');
      h += br(XS[0] - 36, XS[0] + 36) + br(XS[1] - 36, XS[1] + 36);
      h += K.t(XS[0], YF[2] + 5, '1') + K.t(XS[0], YF[3] + 5, '0') + K.t(XS[1], YF[2] + 5, '0') + K.t(XS[1], YF[3] + 5, '1');
      // Al comprobar: R por cada vector de la solución da el vector cero (con las entradas buenas).
      const n = s => Number(String(s).replace('−', '-')), vs = [[n(p.metas[0]), n(p.metas[1]), 1, 0], [n(p.metas[2]), n(p.metas[3]), 0, 1]];
      const z = vs.map(w => LK.av(p.R, w).every(LK.F.cero));
      return h + K.f(f, K.t(204, 72, `R·vₛ = 0 ${z[0] ? '✓' : '✗'}`, 's to', 'start') + K.t(204, 90, `R·vₜ = 0 ${z[1] ? '✓' : '✗'}`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------- solución general = particular + homogénea: correr la recta del núcleo
  // Sistema A x = b con A de rango 1 (2×2). La recta de A x = 0 pasa por el origen; se arrastra P y la recta P + t·d lo sigue.
  //   v { x, y }   params { A, b, ini, sol, mira, cero, ok }
  const PT = LK.plano({ x0: -6, x1: 6, y0: -4, y1: 4 }, 170, 126, 22);
  const AP = (p, v) => p.A.map(r => r[0] * v.x + r[1] * v.y);
  XG.figura('ls-x-traslada-nucleo', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-6, -4], max: [6, 4], paso: 1, rot: () => 'P', en: v => [PT.X(v.x), PT.Y(v.y)], de: (x, y) => [(x - PT.ox) / PT.u, (PT.oy - y) / PT.u] }],
    ok: (v, p) => AP(p, v).every((r, i) => r === p.b[i]),
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$P = (${p.sol.join(', ')})$, o cualquier punto de $${eq(p.A[0], p.b[0]).replace(/−/g, '-')}$`,
    alto: () => 238, pie: 'Arrastra P: la recta del núcleo se corre con él.',
    dib(v, K, p, f) {
      const [a, b] = p.A[0], r = AP(p, v), ok = r.every((x, i) => x === p.b[i]);
      let h = LK.rejilla(K, PT, { cada: 2 }) + recta(K, PT, a, b, 0, 'lm gr d') + K.t(8, 18, `${eq(p.A[0], p.b[0])},  ${eq(p.A[1], p.b[1])}`, 's ta', 'start')
        + K.t(PT.X(-6) + 4, PT.Y(-4) - 6, 'Ax = 0', 's tm', 'start');
      h += recta(K, PT, a, b, a * v.x + b * v.y, 'la gr') + LK.flecha(K, PT.X(0), PT.Y(0), PT.X(v.x), PT.Y(v.y), 'lg', '');
      return h + K.f(f, recta(K, PT, a, b, p.b[0], 'lo gr') + K.t(332, 18, `A·P = (${r.map(sg).join(', ')}) ${ok ? '✓' : '✗'}`, `s ${ok ? 'to' : 'tf'}`, 'end')
        + K.t(332, 232, ok ? 'todas las soluciones: P + t·d' : 'esa recta no resuelve Ax = b', `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$A\\mathbf{P} = (${AP(p, v).join(', ')})$; se busca $(${p.b.join(', ')})$`,
    aviso: (v, p) => (AP(p, v).every(x => x === 0) ? p.cero : `A·P da (${AP(p, v).map(sg).join(', ')}), no (${p.b.map(sg).join(', ')}). ${p.mira}`),
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------- dos vectores de ℝ²: dependientes si son paralelos
  // v₁ fija; se arrastra la punta de v₂. Al comprobar se pinta gen{v₁, v₂}: una recta (dependientes) o todo el plano.
  //   v { x, y }   params { v1, ini, sol, mira, ok, cero }
  const PG = LK.plano({ x0: -6, x1: 6, y0: -4, y1: 4 }, 170, 122, 22);
  const cruz = (p, v) => p.v1[0] * v.y - p.v1[1] * v.x;
  XG.figura('ls-x-gen-recta', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-6, -4], max: [6, 4], paso: 1, rot: () => 'v₂', en: v => [PG.X(v.x), PG.Y(v.y)], de: (x, y) => [(x - PG.ox) / PG.u, (PG.oy - y) / PG.u] }],
    ok: (v, p) => cruz(p, v) === 0,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$\\mathbf{v}_2$ múltiplo de $\\mathbf{v}_1$, por ejemplo $(${p.sol.join(', ')})$`,
    alto: () => 232, pie: 'Arrastra la punta de v₂.',
    dib(v, K, p, f) {
      const d = cruz(p, v), O = [0, 0];
      let h = K.f(f * (d ? 1 : 0), K.r(PG.X(-6), PG.Y(4), 12 * PG.u, 8 * PG.u, 'fh', 0)) + LK.rejilla(K, PG, { cada: 2 })
        + K.f(f * (d ? 0 : 1), recta(K, PG, p.v1[1], -p.v1[0], 0, 'lo gr'))
        + fl(K, PG, O, p.v1, 'la gr', 'v₁') + (v.x || v.y ? fl(K, PG, O, [v.x, v.y], 'lg gr', 'v₂') : '') + K.c(PG.X(0), PG.Y(0), 4, 'fk');
      return h + K.f(f, K.t(8, 18, `det[v₁ v₂] = ${sg(d)}`, `s ${d ? 'tf' : 'to'}`, 'start')
        + K.t(332, 18, d ? 'gen{v₁, v₂} = ℝ²: independientes' : 'gen{v₁, v₂} es una recta', `s ${d ? 'tf' : 'to'}`, 'end'));
    },
    lee: (v, p) => `$\\det[\\mathbf{v}_1\\;\\mathbf{v}_2] = ${p.v1[0]} \\cdot (${v.y}) - (${p.v1[1]})(${v.x}) = ${cruz(p, v)}$`,
    aviso: (v, p) => `Con v₂ = (${sg(v.x)}, ${sg(v.y)}) el determinante vale ${sg(cruz(p, v))}: los dos apuntan a direcciones distintas y generan todo el plano. ${p.mira}`,
    bien: (v, p) => (!v.x && !v.y ? p.cero : p.ok),
  });

  // ------------------------------------------------------- en movimiento: el dron que vuelve a su base
  // El dron hace c₁v₁ y luego c₂v₂; se fija cuántas veces hace v₃ para volver al origen (una relación de dependencia).
  //   tiro { q, v: [v₁, v₂, v₃], c: [c₁, c₂], r }
  const PD = LK.plano({ x0: -7, x1: 7, y0: -5, y1: 5 }, 170, 92, 16);
  const ruta = (t, n) => { const a = [t.c[0] * t.v[0][0], t.c[0] * t.v[0][1]], b = [a[0] + t.c[1] * t.v[1][0], a[1] + t.c[1] * t.v[1][1]]; return [[0, 0], a, b, [b[0] + n * t.v[2][0], b[1] + n * t.v[2][1]]]; };
  XG.tiros('ls-x-dron-regresa', {
    perilla: () => ({ et: 'c₃: veces que hace v₃', min: 0, max: 6, cara: v => v, lee: v => `c₃ = ${v}` }),
    meta: t => t.r, alto: 190, ms: 1800, pie: 'Fija c₃ y suelta: el dron hace el recorrido.',
    dib(t, v, K, p, f) {
      const R = ruta(t, v ?? 0), O = [0, 0];
      let h = LK.rejilla(K, PD, { sin: true }) + K.r(PD.X(0) - 7, PD.Y(0) - 7, 14, 14, 'fc', 3) + K.t(PD.X(0) - 10, PD.Y(0) + 4, 'base', 's tm', 'end')
        + [0, 1, 2].map(i => K.t(8, 18 + i * 16, `v${'₁₂₃'[i]} = (${t.v[i].map(sg).join(', ')})`, `s ${['ta', 'tg', 'tf'][i]}`, 'start')).join('');
      // El plan: los dos primeros tramos punteados.
      const cv = (c, s) => `${c === 1 ? '' : c}${s}`;
      h += fl(K, PD, R[0], R[1], 'lm d', cv(t.c[0], 'v₁')) + fl(K, PD, R[1], R[2], 'lm d', cv(t.c[1], 'v₂'));
      if (v == null) return h + K.c(PD.X(0), PD.Y(0), 5, 'fA');
      const seg = [[R[0], R[1], 'la'], [R[1], R[2], 'lg'], [R[2], R[3], 'lf']];
      let pos = R[0];
      seg.forEach(([a, b, c], i) => {
        const g = Math.max(0, Math.min(1, f * 3 - i));
        if (g <= 0) return;
        const q = [a[0] + (b[0] - a[0]) * g, a[1] + (b[1] - a[1]) * g];
        if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 0) h += fl(K, PD, a, q, `${c} gr`); pos = q;
      });
      const e = R[3], llega = !e[0] && !e[1];
      h += K.c(PD.X(pos[0]), PD.Y(pos[1]), 6, f >= 1 ? (llega ? 'fO' : 'fF') : 'fA');
      return h + K.f(f * 3 - 2, K.t(332, 182, llega ? 'volvió a la base' : `terminó en (${e.map(sg).join(', ')})`, `s ${llega ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const e = ruta(t, v)[3]; return v === 0 ? `Sin v₃ el dron se queda en (${e.map(sg).join(', ')}).` : `Con c₃ = ${v} el dron termina en (${e.map(sg).join(', ')}), no en la base.`; },
    cuenta: t => `$${t.c[0]}\\mathbf{v}_1 + ${t.c[1]}\\mathbf{v}_2 + ${t.r}\\mathbf{v}_3 = \\mathbf{0}$`,
  });
})();
;
//#archivo js/games/lin-escena-8.js
// Álgebra Lineal · juegos de la lección lin-8 «Redes, mezclas y balanceo» (spec 2026-12-07-curso-algebra-lineal).
// Problemas reales que son sistemas lineales: lo que entra a un nodo sale (redes y circuitos), los átomos se conservan (balanceo),
// las porciones suman los nutrientes pedidos (mezclas) y una curva pasa por unos puntos (interpolación). Armazones de figura-kit.js
// dibujados con el kit LK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const sg = n => LK.menos(String(n));
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };

  // ---------------------------------------------------------------- piezas: nodos y flujos de una red
  const nodo = (K, x, y, et) => K.c(x, y, 15, 'fc') + K.t(x, y + 5, et, 'ta');
  const flujo = (K, x1, y1, x2, y2, cls = 'la') => LK.flecha(K, x1, y1, x2, y2, cls);

  // ------------------------------------------------------- red sin ciclos: cada tramo sale de un nodo
  // Camino A → B → C → D con flujos externos; se arrastra el flujo de cada tramo.
  //   params { e: { inA, outA, inB, outC, outD }, metas: [x₁, x₂, x₃], fichas, mira, trampas, ok }
  const NB = { A: [70, 70], B: [270, 70], C: [270, 186], D: [70, 186] };
  XG.rotula('ls-x-nodos-balance', {
    slots: () => [{ x: 170, y: 70, w: 56, h: 30 }, { x: 270, y: 128, w: 56, h: 30 }, { x: 170, y: 186, w: 56, h: 30 }],
    fichas: p => p.fichas, metas: p => p.metas,
    texto: p => `$x_1 = ${p.metas[0]}$, $x_2 = ${p.metas[1]}$, $x_3 = ${p.metas[2]}$`,
    alto: () => 230,
    fondo(K, p, f) {
      const { A, B, C, D } = NB, e = p.e, m = p.metas;
      let h = flujo(K, A[0] + 16, A[1], B[0] - 18, B[1]) + flujo(K, B[0], B[1] + 16, C[0], C[1] - 18) + flujo(K, C[0] - 16, C[1], D[0] + 18, D[1])
        + flujo(K, 10, A[1], A[0] - 18, A[1], 'lg') + K.t(30, A[1] - 8, String(e.inA), 's tg')
        + flujo(K, A[0], A[1] - 16, A[0], 14, 'lf') + K.t(A[0] + 10, 28, String(e.outA), 's tf', 'start')
        + flujo(K, B[0], 10, B[0], B[1] - 18, 'lg') + K.t(B[0] + 10, 28, String(e.inB), 's tg', 'start')
        + flujo(K, C[0] + 16, C[1], 330, C[1], 'lf') + K.t(312, C[1] - 8, String(e.outC), 's tf')
        + flujo(K, D[0] - 16, D[1], 10, D[1], 'lf') + K.t(30, D[1] - 8, String(e.outD), 's tf')
        + Object.entries(NB).map(([n, [x, y]]) => nodo(K, x, y, n)).join('')
        + K.t(170, 48, 'x₁', 's tm') + K.t(236, 132, 'x₂', 's tm', 'end') + K.t(170, 216, 'x₃', 's tm');
      return h + K.f(f, K.t(160, 112, `A: ${e.inA} = ${e.outA} + ${m[0]}`, 's to') + K.t(160, 130, `B: ${m[0]} + ${e.inB} = ${m[1]}`, 's to')
        + K.t(160, 148, `C: ${m[1]} = ${e.outC} + ${m[2]}`, 's to') + K.t(160, 166, `D: ${m[2]} = ${e.outD}`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------- red con un ciclo: una variable libre (la válvula)
  // Cuadrado A → B → C ← D ← A con flujos externos. x₄ = t (A → D) se fija con la válvula; los demás salen de la conservación:
  // x₁ = inA − t, x₂ = x₁ − outB, x₃ = t + inD. Se pide un valor para uno de ellos.  v { t }
  //   params { inA, outB, inD, outC, meta: { e: 1 | 2 | 3, v }, t0, max, paso, mira, ok }
  const NV = { A: [70, 62], B: [270, 62], C: [270, 182], D: [70, 182] };
  const flujos = (p, t) => [p.inA - t, p.inA - t - p.outB, t + p.inD, t];
  const SUB = ['₁', '₂', '₃', '₄'];
  XG.figura('ls-x-valvula', {
    ini: p => ({ t: p.t0 }),
    manijas: p => [{ k: 't', min: 0, max: p.max, paso: p.paso, et: 'válvula: x₄ = t' }],
    ok: (v, p) => flujos(p, v.t)[p.meta.e - 1] === p.meta.v,
    sol: p => { for (let t = 0; t <= p.max; t += p.paso) if (flujos(p, t)[p.meta.e - 1] === p.meta.v) return { t }; return { t: 0 }; },
    texto: p => { const t = GAMES['ls-x-valvula'].solve(p).t, x = flujos(p, t); return `$x_4 = ${t}$: $x_1 = ${x[0]}$, $x_2 = ${x[1]}$, $x_3 = ${x[2]}$`; },
    alto: () => 262, pie: 'Gira la válvula: x₄ cambia y la red se reacomoda.',
    dib(v, K, p, f) {
      const { A, B, C, D } = NV, t = Math.round(v.t), x = flujos(p, t), e = p.meta.e - 1;
      const et = (i, X, Y, an) => {
        const val = i === 3 ? t : x[i], meta = i === e;
        return K.t(X, Y, `x${SUB[i]} = ${i === 3 ? sg(t) : '?'}`, `s ${meta ? 'tf' : i === 3 ? 'tg' : 'tm'}`, an)
          + (i === 3 ? '' : K.f(f, K.r(X - (an === 'end' ? 56 : an === 'start' ? 2 : 28), Y - 13, 56, 18, 'fop', 4) + K.t(X, Y, `x${SUB[i]} = ${sg(val)}`, `s ${val < 0 ? 'tf' : meta ? (val === p.meta.v ? 'to' : 'tf') : 'ta'}`, an)));
      };
      let h = flujo(K, A[0] + 16, A[1], B[0] - 18, B[1], e === 0 ? 'lf' : 'la') + flujo(K, B[0], B[1] + 16, C[0], C[1] - 18, e === 1 ? 'lf' : 'la')
        + flujo(K, D[0] + 16, D[1], C[0] - 18, C[1], e === 2 ? 'lf' : 'la') + flujo(K, A[0], A[1] + 16, D[0], D[1] - 18, 'lg gr')
        + flujo(K, 10, A[1], A[0] - 18, A[1], 'lg') + K.t(30, A[1] - 8, String(p.inA), 's tg')
        + flujo(K, B[0], B[1] - 16, B[0], 12, 'lf') + K.t(B[0] + 10, 28, String(p.outB), 's tf', 'start')
        + flujo(K, 10, D[1], D[0] - 18, D[1], 'lg') + K.t(30, D[1] - 8, String(p.inD), 's tg')
        + flujo(K, C[0] + 16, C[1], 330, C[1], 'lf') + K.t(312, C[1] - 8, String(p.outC), 's tf')
        + Object.entries(NV).map(([n, [a, b]]) => nodo(K, a, b, n)).join('')
        + K.c(A[0], 122, 8, 'fc') + K.l(A[0] - 6, 122 + 6 * Math.cos(t / p.max * 3.1), A[0] + 6, 122 - 6 * Math.cos(t / p.max * 3.1), 'lg gr');
      h += et(0, 170, 48, 'middle') + et(1, 282, 126, 'start') + et(2, 170, 206, 'middle') + et(3, 58, 126, 'end');
      return h + K.t(170, 108, `se pide x${SUB[e]} = ${sg(p.meta.v)}`, 's tf') + K.f(f, K.t(170, 140, x.slice(0, 3).some(z => z < 0) ? 'un flujo negativo va al revés' : 'todos los nodos cuadran', 's tm'));
    },
    lee: (v, p) => { const x = flujos(p, v.t); return `$x_1 = ${p.inA} - ${v.t} = ${x[0]}$, $x_2 = x_1 - ${p.outB} = ${x[1]}$, $x_3 = ${v.t} + ${p.inD} = ${x[2]}$`; },
    aviso: (v, p) => { const val = flujos(p, v.t)[p.meta.e - 1]; return `Con x₄ = ${v.t}, x${SUB[p.meta.e - 1]} queda en ${sg(val)}${val < 0 ? ' (iría al revés)' : ''}; tiene que ser ${sg(p.meta.v)}. ${p.mira}`; },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------- un circuito de dos mallas (Kirchhoff)
  // Nodo: I₁ = I₂ + I₃. Malla 1: R₁I₁ + R₃I₃ = E₁. Malla 2: R₃I₃ − R₂I₂ = E₂. Se fijan I₂ e I₃ con las reglas; I₁ sale solo.
  //   v { i2, i3 }   params { R: [R₁, R₂, R₃], E: [E₁, E₂], sol: [I₂, I₃], ini, max, mira, ok }
  const zig = (K, x, y, hor) => { const pts = []; for (let k = 0; k <= 8; k++) { const s = -18 + k * 4.5, o = k % 2 ? (k % 4 === 1 ? 6 : -6) : 0; pts.push(hor ? [x + s, y + o] : [x + o, y + s]); } return K.pl(pts, 'la gr'); };
  const pila = (K, x, y) => K.l(x - 11, y - 5, x + 11, y - 5, 'la gr') + K.l(x - 6, y + 5, x + 6, y + 5, 'la gr');
  const mallas = (p, i2, i3) => { const [R1, R2, R3] = p.R, i1 = i2 + i3; return [R1 * i1 + R3 * i3, R3 * i3 - R2 * i2]; };
  XG.figura('ls-x-kirchhoff', {
    ini: p => ({ i2: p.ini[0], i3: p.ini[1] }),
    manijas: p => [{ k: 'i2', min: 0, max: p.max, paso: 1, et: 'I₂ (amperios)' }, { k: 'i3', min: 0, max: p.max, paso: 1, et: 'I₃ (amperios)' }],
    ok: (v, p) => mallas(p, v.i2, v.i3).every((x, i) => x === p.E[i]),
    sol: p => ({ i2: p.sol[0], i3: p.sol[1] }),
    texto: p => `$I_1 = ${p.sol[0] + p.sol[1]}$, $I_2 = ${p.sol[0]}$, $I_3 = ${p.sol[1]}$ A`,
    alto: () => 274, pie: 'Fija I₂ e I₃; la ley del nodo da I₁.',
    dib(v, K, p, f) {
      const [R1, R2, R3] = p.R, [E1, E2] = p.E, i2 = Math.round(v.i2), i3 = Math.round(v.i3), i1 = i2 + i3, [m1, m2] = mallas(p, i2, i3);
      const L = (a, b, c, d) => K.l(a, b, c, d, 'la');
      let h = L(40, 34, 87, 34) + zig(K, 105, 34, true) + L(123, 34, 170, 34) + L(170, 34, 217, 34) + zig(K, 235, 34, true) + L(253, 34, 300, 34)
        + L(170, 34, 170, 74) + zig(K, 170, 92, false) + L(170, 110, 170, 150) + L(40, 150, 300, 150)
        + L(40, 34, 40, 87) + pila(K, 40, 92) + L(40, 97, 40, 150) + L(300, 34, 300, 87) + pila(K, 300, 92) + L(300, 97, 300, 150)
        + K.c(170, 34, 3.5, 'fk') + K.c(170, 150, 3.5, 'fk')
        + K.t(105, 20, `R₁ = ${R1} Ω`, 's tm') + K.t(235, 20, `R₂ = ${R2} Ω`, 's tm') + K.t(182, 96, `R₃ = ${R3} Ω`, 's tm', 'start')
        + K.t(52, 96, `E₁ = ${E1} V`, 's ta', 'start') + K.t(288, 96, `E₂ = ${E2} V`, 's ta', 'end')
        + LK.flecha(K, 138, 34, 156, 34, 'lg') + K.t(147, 50, 'I₁', 's tg') + LK.flecha(K, 266, 34, 284, 34, 'lg') + K.t(275, 50, 'I₂', 's tg')
        + LK.flecha(K, 170, 120, 170, 138, 'lg') + K.t(160, 134, 'I₃', 's tg', 'end')
        + K.t(332, 190, `I₁ = I₂ + I₃ = ${i1} A`, 's tg', 'end');
      return h + K.f(f, K.t(105, 170, `${R1}·${i1} + ${R3}·${i3} = ${m1} ${m1 === E1 ? '✓' : '✗'}`, `s ${m1 === E1 ? 'to' : 'tf'}`)
        + K.t(235, 170, `${R3}·${i3} − ${R2}·${i2} = ${sg(m2)} ${m2 === E2 ? '✓' : '✗'}`, `s ${m2 === E2 ? 'to' : 'tf'}`));
    },
    lee: (v, p) => { const [m1, m2] = mallas(p, v.i2, v.i3); return `$${p.R[0]}I_1 + ${p.R[2]}I_3 = ${m1}$ y $${p.R[2]}I_3 - ${p.R[1]}I_2 = ${m2}$`; },
    aviso: (v, p) => {
      const [m1, m2] = mallas(p, v.i2, v.i3);
      return m1 !== p.E[0] ? `Malla 1: las caídas suman ${sg(m1)} V, pero la pila da ${p.E[0]} V. ${p.mira}` : `Malla 2: R₃I₃ − R₂I₂ da ${sg(m2)} V, pero E₂ es ${p.E[1]} V. ${p.mira}`;
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------- balancear una reacción: pilas de moléculas
  // Cada especie es una columna de fichas; su manija (arriba de la pila) fija el coeficiente. Al comprobar se cuentan los átomos.
  //   v { c0, c1, … }   params { esp: [{ f, at: { El: n } }], nL (cuántas van a la izquierda), sol, max, ini, mira, ok }
  const BASE = 190, PASO = 17;
  const reparte = (n, a, b) => (n === 1 ? [(a + b) / 2] : Array.from({ length: n }, (_, k) => a + k * (b - a) / (n - 1)));
  const colX = p => [...reparte(p.nL, 46, 128), ...reparte(p.esp.length - p.nL, 212, 294)];
  const coefs = (v, p) => p.esp.map((_, i) => v[`c${i}`]);
  const conteo = (p, c) => { const el = [...new Set(p.esp.flatMap(e => Object.keys(e.at)))]; return el.map(E => [E, ...[0, 1].map(lado => p.esp.reduce((s, e, i) => s + ((i < p.nL) === !lado ? c[i] * (e.at[E] || 0) : 0), 0))]); };
  const reaccion = (p, c) => p.esp.map((e, i) => `${c[i] === 1 ? '' : `${c[i]} `}${e.f}`).reduce((s, t, i) => (i ? `${s} ${i === p.nL ? '→' : '+'} ${t}` : t), '');
  XG.figura('ls-x-molecula', {
    ini: p => Object.fromEntries(p.ini.map((c, i) => [`c${i}`, c])),
    manijas: p => p.esp.map((_, i) => ({ k: `c${i}`, min: 1, max: p.max, paso: 1, rot: v => String(v[`c${i}`]),
      en: v => [colX(p)[i], BASE - v[`c${i}`] * PASO - 8], de: (x, y) => (BASE - 8 - y) / PASO })),
    ok: (v, p) => { const c = coefs(v, p); return conteo(p, c).every(([, a, b]) => a === b) && c.reduce(gcd) === 1; },
    sol: p => Object.fromEntries(p.sol.map((c, i) => [`c${i}`, c])),
    texto: p => reaccion(p, p.sol),
    alto: () => 236, pie: 'Sube o baja cada pila arrastrando su número.',
    dib(v, K, p, f) {
      const c = coefs(v, p).map(Math.round), X = colX(p);
      let h = K.t(170, 20, reaccion(p, c), 'ta') + K.t(170, BASE - 60, '→', 'tm');
      p.esp.forEach((e, i) => {
        for (let k = 0; k < c[i]; k++) h += K.r(X[i] - 30, BASE - (k + 1) * PASO + 1, 60, PASO - 3, i < p.nL ? 'fa' : 'fg', 5) + K.t(X[i], BASE - k * PASO - 4, e.f, 's');
        h += K.l(X[i] - 34, BASE + 1, X[i] + 34, BASE + 1, 'lm');
      });
      const ct = conteo(p, c), w = 320 / ct.length;
      return h + K.f(f, ct.map(([E, a, b], j) => K.t(10 + w * j + w / 2, 222, `${E}: ${a} | ${b} ${a === b ? '✓' : '✗'}`, `s ${a === b ? 'to' : 'tf'}`)).join(''));
    },
    lee: (v, p) => `$${conteo(p, coefs(v, p)).map(([E, a, b]) => `\\text{${E}}: ${a} \\text{ y } ${b}`).join(',\\; ')}$`,
    aviso: (v, p) => {
      const c = coefs(v, p), ct = conteo(p, c), mal = ct.find(([, a, b]) => a !== b);
      return mal ? `El ${mal[0]} no cuadra: ${mal[1]} a la izquierda y ${mal[2]} a la derecha. ${p.mira}` : `Está balanceada, pero todo se puede dividir entre ${c.reduce(gcd)}: usa los enteros más pequeños.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- una dieta: tres alimentos, tres nutrientes
  // M (nutriente × alimento) por las porciones x da los nutrientes. Se fijan las porciones; al comprobar se llenan las barras.
  //   v { x0, x1, x2 }   params { comida, nut, M, meta, sol, max, ini, mira, ok }
  const MX = (p, x) => p.M.map(r => r.reduce((s, a, j) => s + a * x[j], 0));
  const porciones = v => [v.x0, v.x1, v.x2];
  XG.figura('ls-x-dieta', {
    ini: p => ({ x0: p.ini[0], x1: p.ini[1], x2: p.ini[2] }),
    manijas: p => p.comida.map((c, j) => ({ k: `x${j}`, min: 0, max: p.max, paso: 1, et: `porciones de ${c}` })),
    ok: (v, p) => MX(p, porciones(v)).every((y, i) => y === p.meta[i]),
    sol: p => ({ x0: p.sol[0], x1: p.sol[1], x2: p.sol[2] }),
    texto: p => p.comida.map((c, j) => `${p.sol[j]} de ${c}`).join(', '),
    alto: () => 300, pie: 'Fija las porciones; al comprobar se llenan los nutrientes.',
    dib(v, K, p, f) {
      const x = porciones(v).map(Math.round), y = MX(p, x), top = Math.max(...p.meta, ...y, 1), s = 236 / Math.max(top, 10), CL = ['fa', 'fg', 'fo'];
      let h = p.comida.map((c, j) => K.t(74 + j * 40 + 20, 16, c, `s ${['ta', 'tg', 'to'][j]}`)).join('')
        + p.nut.map((n, i) => K.t(64, 42 + i * 22, n, 's tm', 'end')).join('')
        + LK.mat(K, 67, 22, p.M, { w: 40 }) + K.t(218, 58, '·', 'tm')
        + LK.vec(K, 226, 22, x, { cls: () => 'tg' }) + K.t(272, 58, '=', 'tm') + LK.vec(K, 282, 22, p.meta, { cls: () => 'to' });
      p.nut.forEach((n, i) => {
        const Y = 110 + i * 18, xm = 70 + p.meta[i] * s;
        h += K.t(64, Y + 10, n, 's tm', 'end') + K.r(70, Y, 236, 12, 'fc', 3) + K.l(xm, Y - 3, xm, Y + 15, 'lo gr');
        let a = 70;
        p.M[i].forEach((m, j) => { const w = m * x[j] * s * f; if (w > 0.2) h += K.r(a, Y + 1, w, 10, CL[j], 2); a += w; });
        h += K.f(f, K.t(332, Y + 10, `${y[i]}`, `s ${y[i] === p.meta[i] ? 'to' : 'tf'}`, 'end'));
      });
      return h;
    },
    lee: (v, p) => `$M\\mathbf{x} = (${MX(p, porciones(v)).join(', ')})$; se pide $(${p.meta.join(', ')})$`,
    aviso: (v, p) => { const y = MX(p, porciones(v)), i = y.findIndex((z, k) => z !== p.meta[k]); return `${p.nut[i][0].toUpperCase()}${p.nut[i].slice(1)}: da ${y[i]} y se piden ${p.meta[i]}. ${p.mira}`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- interpolación: una parábola por tres puntos
  // y = a + bx + cx². Cada punto es una ecuación lineal en (a, b, c): la matriz de Vandermonde. Se fijan a, b y c con reglas.
  //   v { a, b, c }   params { pts: [[x, y] × 3], sol: [a, b, c], ini, rangos: [[min, max] × 3], mira, ok }
  const PP = LK.plano({ x0: -3, x1: 3, y0: -2, y1: 7 }, 56, 122, 16);
  const pval = (v, x) => v.a + v.b * x + v.c * x * x;
  XG.figura('ls-x-parabola-puntos', {
    ini: p => ({ a: p.ini[0], b: p.ini[1], c: p.ini[2] }),
    manijas: p => ['a', 'b', 'c'].map((k, i) => ({ k, min: p.rangos[i][0], max: p.rangos[i][1], paso: 1, et: `${k}, ${['el término constante', 'el coeficiente de x', 'el coeficiente de x²'][i]}` })),
    ok: (v, p) => v.a === p.sol[0] && v.b === p.sol[1] && v.c === p.sol[2],
    sol: p => ({ a: p.sol[0], b: p.sol[1], c: p.sol[2] }),
    texto: p => `$a = ${p.sol[0]}$, $b = ${p.sol[1]}$, $c = ${p.sol[2]}$`,
    alto: () => 300, pie: 'Mueve a, b y c: la parábola cambia.',
    dib(v, K, p, f) {
      const w = { a: Math.round(v.a), b: Math.round(v.b), c: Math.round(v.c) };
      let h = LK.rejilla(K, PP, { cada: 2 }), tramo = [];
      const corta = () => { if (tramo.length > 1) h += K.pl(tramo, 'la gr'); tramo = []; };
      for (let k = 0; k <= 60; k++) { const x = -3 + k / 10, y = pval(w, x); if (y >= PP.y0 && y <= PP.y1) tramo.push([PP.X(x), PP.Y(y)]); else corta(); }
      corta();
      const V = p.pts.map(([x]) => [1, x, x * x]), Y = V.map(r => r[0] * w.a + r[1] * w.b + r[2] * w.c);
      p.pts.forEach(([x, y], i) => { const ok = Y[i] === y; h += K.c(PP.X(x), PP.Y(y), 5, 'fG') + K.f(f, K.c(PP.X(x), PP.Y(y), 9, ok ? 'fo' : 'ff')); });
      h += K.t(118, 18, `puntos: ${p.pts.map(q => `(${q.map(sg).join(', ')})`).join(' ')}`, 's tg', 'start')
        + LK.mat(K, 118, 30, V) + LK.vec(K, 118 + LK.matW(V) + 6, 30, [w.a, w.b, w.c], { cls: () => 'ta' })
        + K.t(118 + LK.matW(V) + 54, 66, '=', 'tm') + LK.vec(K, 118 + LK.matW(V) + 64, 30, p.pts.map(q => q[1]), { cls: () => 'tg' });
      return h + K.f(f, K.t(332, 124, `da (${Y.map(sg).join(', ')})`, `s ${Y.every((y, i) => y === p.pts[i][1]) ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$y = ${v.a} + (${v.b})x + (${v.c})x^2$: ${p.pts.map(([x]) => `$y(${x}) = ${pval(v, x)}$`).join(', ')}`,
    aviso: (v, p) => { const q = p.pts.find(([x, y]) => pval(v, x) !== y); return q ? `La curva no pasa por (${q.map(sg).join(', ')}): en x = ${sg(q[0])} vale ${sg(pval(v, q[0]))}. ${p.mira}` : p.mira; },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------- en movimiento: la balanza del oxígeno
  // Se fija cuántas moléculas de O₂ entran; al soltar, los átomos caen en el platillo y la balanza se inclina si no cuadra.
  //   tiro { q, eq: texto de la reacción con ▢, izq: otros O a la izquierda, der: O a la derecha, r }
  const plato = (K, x, y, n, cls, f) => {
    let h = K.pl([[x - 50, y - 18], [x - 42, y], [x + 42, y], [x + 50, y - 18]], 'la') + K.l(x - 50, y - 18, x, y - 66, 'lm') + K.l(x + 50, y - 18, x, y - 66, 'lm');
    for (let k = 0; k < n; k++) { const fila = Math.floor(k / 8), col = k % 8, cae = Math.max(0, Math.min(1, f * 2 - k / 16)); h += K.c(x - 36 + col * 10.3, y - 6 - fila * 10 - (1 - cae) * 40, 4.6, cae > 0.01 ? cls : 'fn'); }
    return h;
  };
  XG.tiros('ls-x-balanza-oxigeno', {
    perilla: () => ({ et: 'moléculas de O₂', min: 0, max: 8, cara: v => v, lee: v => `${v} O₂` }),
    meta: t => t.r, alto: 200, ms: 1700, pie: 'Fija cuántas O₂ entran y suelta.',
    dib(t, v, K, p, f) {
      const L = t.izq + 2 * (v ?? 0), R = t.der, d = v == null ? 0 : Math.max(-1, Math.min(1, (L - R) / 6)) * Math.min(1, f * 1.4), a = d * 0.24;
      const cx = 170, cy = 50, xl = cx - 110 * Math.cos(a), yl = cy + 110 * Math.sin(a), xr = cx + 110 * Math.cos(a), yr = cy - 110 * Math.sin(a), pl = yl + 66;
      let h = K.t(170, 20, t.eq.replace('▢', v == null ? '▢' : String(v)), 'ta')
        + K.p([[cx, cy], [cx - 12, 168], [cx + 12, 168]], 'fc') + K.l(xl, yl, xr, yr, 'la gr') + K.c(cx, cy, 4, 'fk')
        + plato(K, xl, pl, t.izq, 'ff', 1) + plato(K, xr, yr + 66, R, 'ff', 1);
      if (v != null) for (let k = 0; k < 2 * v; k++) { const j = t.izq + k, fila = Math.floor(j / 8), col = j % 8, cae = Math.max(0, Math.min(1, f * 2 - k / 16)); h += K.f(cae * 3, K.c(xl - 36 + col * 10.3, pl - 6 - fila * 10 - (1 - cae) * 40, 4.6, 'fF')); }
      return h + K.t(60, 176, 'izquierda', 's tm') + K.t(280, 176, 'derecha', 's tm')
        + K.f(f * 3 - 2, K.t(60, 194, `O: ${L}`, `s ${L === R ? 'to' : 'tf'}`) + K.t(280, 194, `O: ${R}`, `s ${L === R ? 'to' : 'tf'}`));
    },
    falla: (t, v) => `Con ${v} O₂ hay ${t.izq + 2 * v} oxígenos a la izquierda y ${t.der} a la derecha.`,
    cuenta: t => `$2 \\cdot ${t.r}${t.izq ? ` + ${t.izq}` : ''} = ${t.der}$ oxígenos a cada lado`,
  });
})();
;
//#archivo js/games/lin-escena-9.js
// Álgebra Lineal · juegos de la lección lin-9 «Programación lineal en el plano» (spec 2026-12-07-curso-algebra-lineal).
// Las restricciones son semiplanos, la región factible es su intersección y el óptimo de una función lineal está en un vértice:
// se traduce un enunciado, se busca un vértice, se desliza la recta de nivel, se gira el objetivo hasta empatar dos vértices,
// se evalúa una tabla de vértices, se minimiza un costo y, en movimiento, se avanza por un rayo hasta tocar el borde.
// Armazones de figura-kit.js dibujados con el kit LK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const sg = n => LK.menos(String(n));
  const r2 = x => Math.round(x * 100) / 100;
  const co = a => (a === 1 ? '' : sg(a));
  const lhs = r => (r[0] && r[1] ? `${co(r[0])}x + ${co(r[1])}y` : r[0] ? `${co(r[0])}x` : `${co(r[1])}y`);
  // Restricción [a, b, c] es ax + by ≤ c; con un cuarto elemento '≥' es ax + by ≥ c. Siempre x ≥ 0, y ≥ 0.
  const val = (r, x, y) => r[0] * x + r[1] * y;
  const cumple1 = (r, x, y) => (r[3] === '≥' ? val(r, x, y) >= r[2] - 1e-9 : val(r, x, y) <= r[2] + 1e-9);
  const cumple = (rs, x, y) => x >= -1e-9 && y >= -1e-9 && rs.every(r => cumple1(r, x, y));
  // Región factible (recortada a la caja del plano) como polígono ordenado.
  const region = (rs, P) => {
    const L = [...rs.map(r => [r[0], r[1], r[2]]), [1, 0, 0], [0, 1, 0], [1, 0, P.x1], [0, 1, P.y1]], pts = [];
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
      const [a, b, c] = L[i], [d, e, f] = L[j], D = a * e - b * d;
      if (Math.abs(D) < 1e-9) continue;
      const x = (c * e - b * f) / D, y = (a * f - c * d) / D;
      if (x <= P.x1 + 1e-9 && y <= P.y1 + 1e-9 && cumple(rs, x, y) && !pts.some(q => Math.hypot(q[0] - x, q[1] - y) < 1e-6)) pts.push([x, y]);
    }
    const cx = pts.reduce((s, q) => s + q[0], 0) / pts.length, cy = pts.reduce((s, q) => s + q[1], 0) / pts.length;
    return pts.sort((p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx));
  };
  // Tramo visible de la recta ax + by = c dentro de la caja del plano.
  const tramo = (P, a, b, c) => {
    const q = [], m = (x, y) => { if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9 && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9 && !q.some(u => Math.hypot(u[0] - x, u[1] - y) < 1e-6)) q.push([x, y]); };
    if (Math.abs(b) > 1e-9) { m(P.x0, (c - a * P.x0) / b); m(P.x1, (c - a * P.x1) / b); }
    if (Math.abs(a) > 1e-9) { m((c - b * P.y0) / a, P.y0); m((c - b * P.y1) / a, P.y1); }
    return q.length > 1 ? q.slice(0, 2) : null;
  };
  const linea = (K, P, a, b, c, cls) => { const t = tramo(P, a, b, c); return t ? K.l(P.X(t[0][0]), P.Y(t[0][1]), P.X(t[1][0]), P.Y(t[1][1]), cls) : ''; };
  // Plano con la región sombreada y cada restricción con su nombre junto a la recta.
  // Cada recta lleva su nombre cerca de su extremo de la derecha (o el de arriba, si es vertical); cl da su trazo.
  const escena = (K, P, rs, et = [], cls = 'fho', sin = false, cl = []) => {
    let h = LK.rejilla(K, P, { cada: 2, sin });
    const R = region(rs, P);
    if (R.length > 2) h += K.p(R.map(([x, y]) => [P.X(x), P.Y(y)]), cls);
    rs.forEach((r, i) => {
      h += linea(K, P, r[0], r[1], r[2], `${cl[i] || 'lm'} gr`);
      const t = tramo(P, r[0], r[1], r[2]);
      if (t && et[i]) { const k = Math.abs(t[0][0] - t[1][0]) < 1e-6 ? (t[0][1] > t[1][1] ? 0 : 1) : (t[0][0] > t[1][0] ? 0 : 1), q = t[k], o = t[1 - k], m = [o[0] + 0.85 * (q[0] - o[0]), o[1] + 0.85 * (q[1] - o[1])]; h += K.t(P.X(m[0]) + 5, P.Y(m[1]) - 5, et[i], 's tm', 'start'); }
    });
    return h;
  };
  const verts = (rs, P) => region(rs, { ...P, x1: 1e6, y1: 1e6 }).filter(([x, y]) => x < 1e5 && y < 1e5);

  // ------------------------------------------------------------------- traducir un enunciado a desigualdades
  //   params { col: [nombre x, nombre y], rec: [[nombre, ax, by, hay] × 2], metas: [a₁, c₁, b₂, c₂], fichas, mira, trampas, ok }
  const PT = LK.plano({ x0: 0, x1: 8, y0: 0, y1: 9 }, 264, 238, 8);
  XG.rotula('ls-x-traduce', {
    slots: () => [{ x: 98, y: 146, w: 40, h: 28 }, { x: 226, y: 146, w: 44, h: 28 }, { x: 146, y: 190, w: 40, h: 28 }, { x: 226, y: 190, w: 44, h: 28 }],
    fichas: p => p.fichas, metas: p => p.metas,
    texto: p => `${p.rec[0][0]}: $${p.metas[0]}x + y \\le ${p.metas[1]}$; ${p.rec[1][0]}: $x + ${p.metas[2]}y \\le ${p.metas[3]}$`,
    alto: () => 250,
    fondo(K, p, f) {
      const [r1, r2] = p.rec;
      let h = K.t(16, 22, `x = ${p.col[0]},  y = ${p.col[1]}`, 's tg', 'start')
        + K.t(150, 48, 'uno de x', 's tm') + K.t(220, 48, 'uno de y', 's tm') + K.t(296, 48, 'hay', 's tm')
        + p.rec.map((r, i) => K.t(16, 74 + i * 24, r[0], 's ta', 'start') + K.t(150, 74 + i * 24, String(r[1]), 's') + K.t(220, 74 + i * 24, String(r[2]), 's') + K.t(296, 74 + i * 24, String(r[3]), 's tg')).join('')
        + K.l(10, 112, 330, 112, 'ls')
        + K.t(16, 151, `${r1[0]}:`, 's tm', 'start') + K.t(122, 151, 'x  +  y  ≤', 'ta', 'start')
        + K.t(16, 195, `${r2[0]}:`, 's tm', 'start') + K.t(98, 195, 'x  +', 'ta', 'start') + K.t(170, 195, 'y  ≤', 'ta', 'start');
      const rs = [[+p.metas[0], 1, +p.metas[1]], [1, +p.metas[2], +p.metas[3]]];
      return h + K.f(f, escena(K, PT, rs, [], 'fho', true) + K.t(296, 158, 'región', 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- un vértice: dos restricciones agotadas
  // Se arrastra el punto por la rejilla hasta el vértice donde se agotan las dos restricciones pedidas.
  //   v { x, y }   params { rs, et: nombres, par: [i, j], ini, mira, ok }
  const PV = LK.plano({ x0: 0, x1: 9, y0: 0, y1: 7 }, 28, 196, 20);
  const corta = (r, s) => { const D = r[0] * s[1] - r[1] * s[0]; return [(r[2] * s[1] - r[1] * s[2]) / D, (r[0] * s[2] - r[2] * s[0]) / D]; };
  XG.figura('ls-x-vertice', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [0, 0], max: [9, 7], paso: 1, en: v => [PV.X(v.x), PV.Y(v.y)], de: (x, y) => [(x - 28) / 20, (196 - y) / 20] }],
    ok: (v, p) => { const [a, b] = corta(p.rs[p.par[0]], p.rs[p.par[1]]); return v.x === a && v.y === b; },
    sol: p => { const [x, y] = corta(p.rs[p.par[0]], p.rs[p.par[1]]); return { x, y }; },
    texto: p => { const [x, y] = corta(p.rs[p.par[0]], p.rs[p.par[1]]); return `$(${x}, ${y})$`; },
    alto: () => 214, pie: 'Arrastra el punto por la rejilla.',
    dib(v, K, p, f) {
      const x = Math.round(v.x), y = Math.round(v.y);
      let h = escena(K, PV, p.rs, [], 'fh', false, ['la', 'lg', 'lo']) + K.c(PV.X(x), PV.Y(y), 7, cumple(p.rs, x, y) ? 'fA' : 'fF');
      h += p.rs.map((r, i) => K.t(214, 30 + i * 22, `${p.et[i]}: ${lhs(r)} ≤ ${r[2]}`, `s ${['ta', 'tg', 'to'][i]}`, 'start')).join('');
      return h + K.f(f, p.rs.map((r, i) => { const s = val(r, x, y), lleno = s === r[2], pasa = s > r[2]; return K.t(214, 112 + i * 22, `${p.et[i]} ${s}/${r[2]}${lleno ? ' agotada' : pasa ? ' se pasa' : ''}`, `s ${pasa ? 'tf' : lleno ? 'to' : 'tm'}`, 'start'); }).join(''));
    },
    lee: (v, p) => `$(${v.x}, ${v.y})$: ${p.rs.map((r, i) => `${p.et[i]} ${val(r, v.x, v.y)} de ${r[2]}`).join(', ')}`,
    aviso: (v, p) => {
      const i = p.rs.findIndex(r => !cumple1(r, v.x, v.y));
      if (i >= 0) return `En (${v.x}, ${v.y}) se pasa el límite de ${p.et[i]}: ${val(p.rs[i], v.x, v.y)} de ${p.rs[i][2]}. Ese plan no se puede hacer.`;
      const ag = p.rs.map((r, k) => (val(r, v.x, v.y) === r[2] ? p.et[k] : null)).filter(Boolean);
      return ag.length ? `Ahí solo se agota${ag.length > 1 ? 'n' : ''} ${ag.join(' y ')}. ${p.mira}` : `(${v.x}, ${v.y}) está dentro de la región: no se agota ningún recurso. ${p.mira}`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- recta de nivel: subir z hasta el último contacto
  //   v { c }   params { rs, z: [p, q], max, paso, c0, mira, ok }
  const PN = LK.plano({ x0: 0, x1: 8, y0: 0, y1: 7 }, 30, 180, 22);
  const zmax = p => Math.max(...verts(p.rs, PN).map(([x, y]) => p.z[0] * x + p.z[1] * y));
  XG.figura('ls-x-nivel', {
    ini: p => ({ c: p.c0 }),
    manijas: p => [{ k: 'c', min: 0, max: p.max, paso: p.paso, et: `z = ${p.z[0]}x + ${p.z[1]}y` }],
    ok: (v, p) => Math.abs(v.c - zmax(p)) < 1e-9,
    sol: p => ({ c: zmax(p) }),
    texto: p => { const V = verts(p.rs, PN), m = zmax(p), o = V.find(([x, y]) => Math.abs(p.z[0] * x + p.z[1] * y - m) < 1e-9); return `$z_{\\max} = ${m}$ en $(${r2(o[0])}, ${r2(o[1])})$`; },
    alto: () => 250, pie: 'Sube z: la recta se corre paralela a sí misma.',
    dib(v, K, p, f) {
      const c = Math.round(v.c / p.paso) * p.paso, V = verts(p.rs, PN), zs = V.map(([x, y]) => p.z[0] * x + p.z[1] * y), m = Math.max(...zs), toca = c <= m + 1e-9;
      let h = escena(K, PN, p.rs, p.et) + linea(K, PN, p.z[0], p.z[1], c, `${toca ? 'la' : 'lf'} gr d`)
        + K.t(332, 24, `${p.z[0]}x + ${p.z[1]}y = ${c}`, toca ? 'ta' : 'tf', 'end') + K.t(332, 44, toca ? 'toca la región' : 'ya no la toca', `s ${toca ? 'tm' : 'tf'}`, 'end');
      return h + K.f(f, V.map(([x, y], i) => K.c(PN.X(x), PN.Y(y), 4.5, zs[i] === m ? 'fO' : 'fM') + (zs[i] ? K.t(PN.X(x) + 6, PN.Y(y) - 6, `${r2(zs[i])}`, `s ${zs[i] === m ? 'to' : 'tm'}`, 'start') : '')).join('')) + K.f(f, K.t(332, 64, `máximo: ${m}`, 's to', 'end'));
    },
    lee: (v, p) => `$${p.z[0]}x + ${p.z[1]}y = ${v.c}$`,
    aviso: (v, p) => (v.c < zmax(p) ? `Con z = ${v.c} la recta todavía cruza la región: hay planes que dan más. ${p.mira}` : `Con z = ${v.c} la recta ya no toca la región: ningún plan da tanto. ${p.mira}`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- girar el objetivo hasta que un borde entero sea óptimo
  //   v { p }   params { rs, q (coeficiente fijo de y), borde: [[x, y], [x, y]], max, p0, mira, ok }
  const PE = LK.plano({ x0: 0, x1: 7, y0: 0, y1: 6 }, 30, 172, 24);
  const zE = (p, k, [x, y]) => k * x + p.q * y;
  XG.figura('ls-x-empate', {
    ini: p => ({ p: p.p0 }),
    manijas: p => [{ k: 'p', min: 0, max: p.max, paso: 1, et: `p, en z = px + ${p.q}y` }],
    ok: (v, p) => zE(p, v.p, p.borde[0]) === zE(p, v.p, p.borde[1]) && verts(p.rs, PE).every(w => zE(p, v.p, w) <= zE(p, v.p, p.borde[0])),
    sol: p => { for (let k = 0; k <= p.max; k++) if (zE(p, k, p.borde[0]) === zE(p, k, p.borde[1])) return { p: k }; return { p: 0 }; },
    texto: p => { const k = GAMES['ls-x-empate'].solve(p).p; return `$p = ${k}$: $z = ${zE(p, k, p.borde[0])}$ en los dos vértices`; },
    alto: () => 244, pie: 'Cambia p: la flecha de z gira y la recta de nivel con ella.',
    dib(v, K, p, f) {
      const k = Math.round(v.p), V = verts(p.rs, PE), zs = V.map(w => zE(p, k, w)), m = Math.max(...zs);
      let h = escena(K, PE, p.rs, p.et) + K.l(PE.X(p.borde[0][0]), PE.Y(p.borde[0][1]), PE.X(p.borde[1][0]), PE.Y(p.borde[1][1]), 'lg gr')
        + linea(K, PE, k, p.q, m, 'la d');
      const L = Math.hypot(k, p.q) || 1, o = V[zs.indexOf(m)];
      h += LK.flecha(K, PE.X(o[0]), PE.Y(o[1]), PE.X(o[0]) + k / L * 40, PE.Y(o[1]) - p.q / L * 40, 'la') + K.t(332, 24, `z = ${k}x + ${p.q}y`, 'ta', 'end');
      return h + K.f(f, V.map(([x, y], i) => K.c(PE.X(x), PE.Y(y), 4.5, zs[i] === m ? 'fO' : 'fM') + K.t(PE.X(x) + 6, PE.Y(y) - 7, `${zs[i]}`, `s ${zs[i] === m ? 'to' : 'tm'}`, 'start')).join(''));
    },
    lee: (v, p) => `$z(${p.borde[0].join(', ')}) = ${zE(p, v.p, p.borde[0])}$, $z(${p.borde[1].join(', ')}) = ${zE(p, v.p, p.borde[1])}$`,
    aviso: (v, p) => {
      const a = zE(p, v.p, p.borde[0]), b = zE(p, v.p, p.borde[1]);
      return a === b ? `Los dos vértices empatan, pero otro da más: el borde no es el óptimo. ${p.mira}` : `Con p = ${v.p} gana (${(a > b ? p.borde[0] : p.borde[1]).join(', ')}): ${Math.max(a, b)} contra ${Math.min(a, b)}. ${p.mira}`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- tabla de vértices: evaluar z en cada esquina
  //   params { rs, et, z: [p, q], V: vértices (sin el origen), metas, fichas, mira, trampas, ok }
  const PTV = LK.plano({ x0: 0, x1: 8, y0: 0, y1: 8 }, 24, 190, 19);
  XG.rotula('ls-x-tabla-vertices', {
    slots: p => p.V.map((_, i) => ({ x: 300, y: 62 + i * 38, w: 52, h: 28 })),
    fichas: p => p.fichas, metas: p => p.metas,
    texto: p => p.V.map(([x, y], i) => `$z(${x}, ${y}) = ${p.metas[i]}$`).join(', '),
    alto: () => 222,
    fondo(K, p, f) {
      const zs = p.V.map(([x, y]) => p.z[0] * x + p.z[1] * y), m = Math.max(...zs);
      let h = escena(K, PTV, p.rs, []) + K.t(258, 26, `z = ${p.z[0]}x + ${p.z[1]}y`, 'ta');
      p.V.forEach(([x, y], i) => { h += K.c(PTV.X(x), PTV.Y(y), 4.5, 'fG') + K.t(PTV.X(x) + 6, PTV.Y(y) - 6, String.fromCharCode(65 + i), 's tg', 'start') + K.t(196, 67 + i * 38, `${String.fromCharCode(65 + i)} (${x}, ${y})`, 's tg', 'start') + K.t(262, 67 + i * 38, '→', 's tm'); });
      return h + K.f(f, p.V.map(([x, y], i) => (zs[i] === m ? K.c(PTV.X(x), PTV.Y(y), 9, 'fo') : '')).join('') + K.t(258, 214, `máximo: ${m}`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- minimizar un costo en una región abierta
  //   v { x, y }   params { rs (con '≥'), et, costo: [p, q], ini, mira, ok }
  const PM = LK.plano({ x0: 0, x1: 8, y0: 0, y1: 8 }, 28, 186, 20);
  const cmin = p => verts(p.rs, PM).reduce((b, w) => { const c = p.costo[0] * w[0] + p.costo[1] * w[1]; return c < b[0] ? [c, w] : b; }, [Infinity, null]);
  XG.figura('ls-x-dieta-minimo', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [0, 0], max: [8, 8], paso: 1, en: v => [PM.X(v.x), PM.Y(v.y)], de: (x, y) => [(x - 28) / 20, (186 - y) / 20] }],
    ok: (v, p) => cumple(p.rs, v.x, v.y) && p.costo[0] * v.x + p.costo[1] * v.y === cmin(p)[0],
    sol: p => { const w = cmin(p)[1]; return { x: w[0], y: w[1] }; },
    texto: p => { const [c, w] = cmin(p); return `$(${w[0]}, ${w[1]})$, con costo $${c}$`; },
    alto: () => 206, pie: 'Arrastra el plan por la rejilla.',
    dib(v, K, p, f) {
      const x = Math.round(v.x), y = Math.round(v.y), ok = cumple(p.rs, x, y), c = p.costo[0] * x + p.costo[1] * y;
      let h = escena(K, PM, p.rs, p.et, 'fhg') + K.c(PM.X(x), PM.Y(y), 7, ok ? 'fA' : 'fF')
        + p.rs.map((r, i) => K.t(204, 30 + i * 22, `${p.et[i]}: ${lhs(r)} ≥ ${r[2]}`, 's tm', 'start')).join('')
        + K.t(204, 80, `costo = ${p.costo[0]}x + ${p.costo[1]}y`, 's ta', 'start');
      return h + K.f(f, linea(K, PM, p.costo[0], p.costo[1], c, 'la d') + K.t(204, 110, `este plan: ${c}`, `s ${ok ? 'ta' : 'tf'}`, 'start')
        + verts(p.rs, PM).map((w, j) => K.t(204, 134 + j * 18, `(${w[0]}, ${w[1]}) → ${p.costo[0] * w[0] + p.costo[1] * w[1]}`, 's tm', 'start')).join(''));
    },
    lee: (v, p) => `costo $= ${p.costo[0]} \\cdot ${v.x} + ${p.costo[1]} \\cdot ${v.y} = ${p.costo[0] * v.x + p.costo[1] * v.y}$`,
    aviso: (v, p) => {
      const i = p.rs.findIndex(r => !cumple1(r, v.x, v.y));
      return i >= 0 ? `Con (${v.x}, ${v.y}) falta ${p.et[i]}: da ${val(p.rs[i], v.x, v.y)} y se piden al menos ${p.rs[i][2]}.` : `Ese plan cumple, pero cuesta ${p.costo[0] * v.x + p.costo[1] * v.y}: hay uno más barato. ${p.mira}`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: avanzar por un rayo hasta el borde
  // La producción va en una proporción fija (dx, dy); se elige t y al soltar el plan avanza por el rayo.
  //   tiro { q, d: [dx, dy], rs: [[a, b, c] × 2], et, r }
  const PR = LK.plano({ x0: 0, x1: 10, y0: 0, y1: 10 }, 30, 184, 15);
  XG.tiros('ls-x-rayo-produccion', {
    perilla: () => ({ et: 't, veces la proporción', min: 0, max: 8, cara: v => v, lee: v => `t = ${v}` }),
    meta: t => t.r, alto: 200, ms: 1600, pie: 'Fija t y suelta.',
    dib(t, v, K, p, f) {
      const [dx, dy] = t.d, T = (v ?? 0) * Math.min(1, f * 1.3), x = T * dx, y = T * dy, ok = cumple(t.rs, x, y);
      let h = escena(K, PR, t.rs, t.et) + K.l(PR.X(0), PR.Y(0), PR.X(Math.min(10, 10 * dx / Math.max(dx, dy))), PR.Y(Math.min(10, 10 * dy / Math.max(dx, dy))), 'lm d')
        + K.t(192, 24, `plan = t·(${dx}, ${dy})`, 'ta', 'start')
        + t.rs.map((r, i) => K.t(192, 52 + i * 20, `${t.et[i]}: ${lhs(r)} ≤ ${r[2]}`, 's tm', 'start')).join('');
      if (v != null) {
        h += LK.flecha(K, PR.X(0), PR.Y(0), PR.X(x), PR.Y(y), ok ? 'la' : 'lf') + K.c(PR.X(x), PR.Y(y), 6, ok ? 'fA' : 'fF');
        h += K.f(f * 3 - 2, t.rs.map((r, i) => { const s = val(r, v * dx, v * dy); return K.t(192, 110 + i * 20, `${t.et[i]}: ${s} de ${r[2]}`, `s ${s > r[2] ? 'tf' : s === r[2] ? 'to' : 'tm'}`, 'start'); }).join(''));
      }
      return h;
    },
    falla: (t, v) => { const i = t.rs.findIndex(r => val(r, v * t.d[0], v * t.d[1]) > r[2]); return i >= 0 ? `Con t = ${v} se pasa el límite de ${t.et[i]}: ${val(t.rs[i], v * t.d[0], v * t.d[1])} de ${t.rs[i][2]}.` : `Con t = ${v} todavía sobra de todo: se puede avanzar más.`; },
    cuenta: t => `$t = ${t.r}$: plan $(${t.r * t.d[0]}, ${t.r * t.d[1]})$`,
  });
})();
;
//#archivo js/games/lin-escena-10.js
// Álgebra Lineal · juegos de la lección lin-10 «Operaciones y producto de matrices» (spec 2026-12-07-curso-algebra-lineal).
// Combinar matrices con dos escalares, las tallas que encajan, la casilla de AB que sale de una fila por una columna, el orden de
// dos transformaciones (AB ≠ BA) vista en la rejilla, el espejo de una matriz simétrica, A·x como mezcla de las columnas y, en
// movimiento, un punto que viaja con la rejilla cuando se completa la matriz. Armazones de figura-kit.js; dibujo con LK y XPK.
(() => {
  const F = LK.F, ft = LK.ftxt;
  const tx = M => `\\begin{bmatrix} ${M.map(r => r.map(LK.ftex).join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;
  const vt = v => `\\begin{bmatrix} ${v.map(LK.ftex).join(' \\\\ ')} \\end{bmatrix}`;
  const par = v => `(${v.map(ft).join(', ')})`;
  const igual = (A, B) => A.length === B.length && A.every((r, i) => r.every((x, j) => F.eq(x, B[i][j])));
  const comb = (r, A, s, B) => A.map((f, i) => f.map((a, j) => F.add(F.mul(r, a), F.mul(s, B[i][j]))));
  const r2 = x => Math.round(x * 100) / 100;
  // Segmento recortado al cuadro del plano (unidades): Liang-Barsky.
  function corta(P, a, b) {
    let t0 = 0, t1 = 1;
    const dx = b[0] - a[0], dy = b[1] - a[1];
    for (const [p, q] of [[-dx, a[0] - P.x0], [dx, P.x1 - a[0]], [-dy, a[1] - P.y0], [dy, P.y1 - a[1]]]) {
      if (Math.abs(p) < 1e-12) { if (q < 0) return null; continue; }
      const r = q / p;
      if (p < 0) { if (r > t1) return null; if (r > t0) t0 = r; } else { if (r < t0) return null; if (r < t1) t1 = r; }
    }
    return [[a[0] + t0 * dx, a[1] + t0 * dy], [a[0] + t1 * dx, a[1] + t1 * dy]];
  }
  const seg = (K, P, a, b, cls) => { const c = corta(P, a, b); return c ? K.l(P.X(c[0][0]), P.Y(c[0][1]), P.X(c[1][0]), P.Y(c[1][1]), cls) : ''; };
  // La rejilla deformada por M (números), recortada al plano.
  function malla(K, P, M, o = {}) {
    const n = o.n || 9, im = ([x, y]) => [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y];
    let h = `<g opacity="${o.op ?? 0.5}">`;
    for (let k = -n; k <= n; k++) {
      const c = `${o.cls || 'la'}${k === 0 ? ' gr' : ''}`;
      h += seg(K, P, im([k, -n]), im([k, n]), c) + seg(K, P, im([-n, k]), im([n, k]), c);
    }
    return `${h}</g>`;
  }
  const imN = (M, [x, y]) => [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y];
  const en = (P, q) => [P.X(q[0]), P.Y(q[1])];

  // ------------------------------------------------------------------ r·A + s·B: dos pedidos que se mezclan
  // Se eligen r y s con dos reglas; la matriz r·A + s·B se arma casilla por casilla.  v { r, s }
  //   params { A, B, r, s, et: [nombre de A, de B], ok }
  XG.figura('lm-mezcla-escalar', {
    ini: () => ({ r: 1, s: 1 }),
    manijas: p => [{ k: 'r', min: -2, max: 5, paso: 1, et: `r: veces ${p.et[0]}` }, { k: 's', min: -2, max: 5, paso: 1, et: `s: veces ${p.et[1]}` }],
    ok: (v, p) => igual(comb(v.r, p.A, v.s, p.B), comb(p.r, p.A, p.s, p.B)),
    sol: p => ({ r: p.r, s: p.s }),
    texto: p => `$r = ${p.r}$ y $s = ${p.s}$: $${p.r}A + ${p.s}B = ${tx(comb(p.r, p.A, p.s, p.B))}$`,
    alto: () => 256, pie: 'Mueve las dos reglas.',
    dib(v, K, p, f) {
      const r = Math.round(v.r), s = Math.round(v.s), M = comb(p.r, p.A, p.s, p.B), T = comb(r, p.A, s, p.B), o = { w: 22 };
      let h = LK.mat(K, 30, 26, p.A, { ...o, et: 'A =' }) + LK.mat(K, 138, 26, p.B, { ...o, et: 'B =' })
        + LK.mat(K, 254, 26, M, { ...o, w: 20, et: 'M =', cls: () => 'tf' })
        + K.t(8, 14, p.et[0], 's tm', 'start') + K.t(118, 14, p.et[1], 's tm', 'start') + K.t(332, 14, 'meta', 's tf', 'end');
      h += K.t(140, 128, `${LK.menos(r)}·A + ${LK.menos(s)}·B =`, 'ta', 'end')
        + LK.mat(K, 148, 100, T, { w: 30, cls: (i, j) => (f > 0.5 ? (F.eq(T[i][j], M[i][j]) ? 'to' : 'tf') : 'ta') });
      return h + K.f(f, K.t(332, 172, igual(T, M) ? 'cada casilla coincide con M' : 'hay casillas que no coinciden', `s ${igual(T, M) ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$${v.r}A + ${v.s}B = ${tx(comb(v.r, p.A, v.s, p.B))}$`,
    aviso(v, p) {
      const M = comb(p.r, p.A, p.s, p.B), T = comb(v.r, p.A, v.s, p.B);
      if (v.r === p.s && v.s === p.r) return 'Quedaron al revés: r multiplica a A y s a B. Mira una casilla donde B tenga un 0.';
      let i0 = 0, j0 = 0;
      T.some((f, i) => f.some((x, j) => (!F.eq(x, M[i][j]) ? ([i0, j0] = [i, j], true) : false)));
      return `La casilla (${i0 + 1}, ${j0 + 1}) da ${ft(T[i0][j0])} y M pide ${ft(M[i0][j0])}. Cada casilla es r por la de A más s por la de B.`;
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------------------- las tallas que encajan
  // Tres matrices dibujadas como bloques; a cada producto se le arrastra su tamaño (o «no existe»).
  //   params { mats: [[nombre, m, n] × 3], pide: [[n1, n2] × 4] (nombres, con ᵀ si es la transpuesta), extra, ok }
  const talla = (p, n) => { const t = n.endsWith('ᵀ'), m = p.mats.find(x => x[0] === n.replace('ᵀ', '')); return t ? [m[2], m[1]] : [m[1], m[2]]; };
  const prod = (p, [a, b]) => { const A = talla(p, a), B = talla(p, b); return A[1] === B[0] ? `${A[0]}×${B[1]}` : 'no existe'; };
  const yT = i => 112 + i * 40;
  XG.rotula('lm-tallas-encajan', {
    slots: p => p.pide.map((_, i) => ({ x: 276, y: yT(i), w: 100, h: 34 })),
    fichas: p => [...p.pide.map(q => prod(p, q)), ...p.extra], metas: p => p.pide.map(q => prod(p, q)),
    texto: p => p.pide.map(q => `${q.join('·')}: ${prod(p, q)}`).join('; '), alto: () => 254,
    fondo(K, p, f) {
      let h = '';
      p.mats.forEach(([n, m, k], i) => {
        const x0 = 26 + i * 104, c = 9;
        for (let a = 0; a < m; a++) for (let b = 0; b < k; b++) h += K.r(x0 + b * c, 14 + a * c, c - 1.5, c - 1.5, ['fa', 'fg', 'fo'][i], 1);
        h += K.t(x0 + k * c + 8, 32, `${n}: ${m}×${k}`, '', 'start');
      });
      return h + K.t(8, 76, 'filas × columnas', 's tm', 'start') + p.pide.map((q, i) => {
        const A = talla(p, q[0]), B = talla(p, q[1]), ok = A[1] === B[0];
        return K.t(20, yT(i) + 6, q.join('·'), 'ta', 'start') + K.l(8, yT(i) - 20, 332, yT(i) - 20, 'ls')
          + K.f(f, K.t(78, yT(i) + 6, `(${A[0]}×${A[1]})(${B[0]}×${B[1]})`, 's tm', 'start') + K.t(214, yT(i) + 6, ok ? `${A[1]} = ${B[0]}` : `${A[1]} ≠ ${B[0]}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
      }).join('');
    },
    aviso(q, p) {
      const m = p.pide.map(x => prod(p, x)), i = m.findIndex((x, k) => q[k][0] !== x), y = q[i][0], [a, b] = p.pide[i], A = talla(p, a), B = talla(p, b);
      if (m[i] === 'no existe') return `${a}·${b} no existe: las columnas de ${a} (${A[1]}) y las filas de ${b} (${B[0]}) no coinciden.`;
      if (y === 'no existe') return `${a}·${b} sí existe: ${a} tiene ${A[1]} columnas y ${b} tiene ${B[0]} filas.`;
      if (y === `${B[1]}×${A[0]}`) return 'Al revés: el producto tiene las filas de la primera y las columnas de la segunda.';
      return `El tamaño de ${a}·${b} sale de las medidas de afuera: filas de ${a} y columnas de ${b}.`;
    },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------------- una casilla de AB: fila de A por columna de B
  // B arriba, A a la izquierda y AB en la esquina, con sus casillas tapadas; se arrastra la mira a la que vale `meta`.
  //   v { f, c }   params { A, B, meta }
  const XC = 146, YC = 96, WC = 34, HC = 24;
  const prodAB = p => LK.mul(p.A, p.B);
  const donde = p => { const C = prodAB(p); for (let i = 0; i < C.length; i++) for (let j = 0; j < C[0].length; j++) if (F.eq(C[i][j], p.meta)) return { f: i, c: j }; return null; };
  XG.figura('lm-mira-casilla', {
    ini: () => ({ f: 0, c: 0 }),
    manijas: p => [{ k: ['c', 'f'], min: [0, 0], max: [p.B[0].length - 1, p.A.length - 1], paso: 1, rot: () => '?',
      en: v => [XC + 7 + v.c * WC + WC / 2, YC + 4 + v.f * HC + HC / 2], de: (x, y) => [(x - XC - 7 - WC / 2) / WC, (y - YC - 4 - HC / 2) / HC] }],
    ok: (v, p) => { const d = donde(p); return v.f === d.f && v.c === d.c; },
    sol: p => donde(p),
    texto: p => { const d = donde(p); return `la casilla $(${d.f + 1}, ${d.c + 1})$ de $AB$ vale $${p.meta}$`; },
    alto: p => YC + p.A.length * HC + 36, pie: 'Arrastra la mira por las casillas de AB.',
    dib(v, K, p, f) {
      const fi = Math.round(v.f), co = Math.round(v.c), C = prodAB(p), pa = x => (LK.F.val(x) < 0 ? `(${ft(x)})` : ft(x));
      let h = K.t(8, 22, 'busca en AB', 's tm', 'start') + K.t(8, 44, `la casilla ${p.meta}`, 'ta', 'start')
        + LK.mat(K, XC, 8, p.B, { w: WC, h: 20, col: j => (j === co ? 'fh' : ''), et: 'B' })
        + LK.mat(K, 18, YC, p.A, { w: 30, h: HC, fila: i => (i === fi ? 'fh' : ''), et: 'A' })
        + LK.mat(K, XC, YC, C.map(r => r.map(() => '')), { w: WC, h: HC });
      h += K.r(XC + 7 + co * WC + 2, YC + 4 + fi * HC + 1, WC - 4, HC - 2, 'fhg', 4);
      C.forEach((r, i) => r.forEach((x, j) => { h += K.f(f, K.t(XC + 7 + j * WC + WC / 2, YC + 4 + i * HC + HC / 2 + 5, ft(x), i === fi && j === co ? (F.eq(x, p.meta) ? 'to' : 'tf') : 's tm')); }));
      const a = p.A[fi] || p.A[0], b = p.B.map(rw => rw[co] ?? rw[0]);
      return h + K.t(XC + WC * C[0].length + 30, YC + 30, 'AB', 's tm', 'start')
        + K.f(f, K.t(8, YC + p.A.length * HC + 26, `fila ${fi + 1} · columna ${co + 1}: ${a.map((x, k) => `${pa(x)}·${pa(b[k])}`).join(' + ')} = ${ft(LK.dot(a, b))}`, 's', 'start'));
    },
    lee: (v, p) => { const a = p.A[v.f], b = p.B.map(r => r[v.c]); return `$c_{${v.f + 1}${v.c + 1}} = ${a.map((x, k) => `(${LK.ftex(x)})(${LK.ftex(b[k])})`).join(' + ')} = ${LK.ftex(LK.dot(a, b))}$`; },
    aviso(v, p) {
      const C = prodAB(p), x = C[v.f][v.c];
      if (C[v.c] && C[v.c][v.f] != null && F.eq(C[v.c][v.f], p.meta)) return 'Cruzaste los papeles: la casilla (i, j) usa la fila i de A y la columna j de B, no al revés.';
      return `Esa casilla usa la fila ${v.f + 1} de A y la columna ${v.c + 1} de B: da ${ft(x)}, no ${p.meta}.`;
    },
    bien: (v, p) => `La fila ${v.f + 1} de A contra la columna ${v.c + 1} de B, pareja por pareja y sumando, da ${p.meta}.`,
  });

  // --------------------------------------------- primero una transformación, luego la otra: el orden importa (AB ≠ BA)
  // Se arrastran las puntas de T(e₁) y T(e₂); la letra F y la rejilla siguen a la matriz que se arma. v { ax, ay, bx, by }
  //   params { P1, P2 (se aplica primero P1), n1, n2, d1, d2 (qué hace cada una), ok }
  const PO = LK.plano({ x0: -3.5, x1: 3.5, y0: -3.5, y1: 3.5 }, 226, 122, 24);
  const FS = [[0, 0], [0.3, 0], [0.3, 0.6], [0.75, 0.6], [0.75, 0.9], [0.3, 0.9], [0.3, 1.2], [0.95, 1.2], [0.95, 1.5], [0, 1.5]];
  const compo = p => LK.num(LK.mul(p.P2, p.P1));
  const deV = v => [[v.ax, v.bx], [v.ay, v.by]];
  const letra = (K, P, M, cls) => K.p(FS.map(q => en(P, imN(M, q))), cls);
  XG.figura('lm-orden-composicion', {
    ini: () => ({ ax: 1, ay: 0, bx: 0, by: 1 }),
    manijas: () => [
      { k: ['ax', 'ay'], min: [-3, -3], max: [3, 3], paso: 1, rot: () => '1', en: v => en(PO, [v.ax, v.ay]), de: (x, y) => [(x - PO.ox) / PO.u, (PO.oy - y) / PO.u] },
      { k: ['bx', 'by'], min: [-3, -3], max: [3, 3], paso: 1, rot: () => '2', en: v => en(PO, [v.bx, v.by]), de: (x, y) => [(x - PO.ox) / PO.u, (PO.oy - y) / PO.u] }],
    ok: (v, p) => { const T = compo(p); return v.ax === T[0][0] && v.ay === T[1][0] && v.bx === T[0][1] && v.by === T[1][1]; },
    sol: p => { const T = compo(p); return { ax: T[0][0], ay: T[1][0], bx: T[0][1], by: T[1][1] }; },
    texto: p => `$${p.n2}${p.n1} = ${tx(LK.mul(p.P2, p.P1))}$`,
    alto: () => 244, pie: 'Arrastra 1 hasta T(e₁) y 2 hasta T(e₂).',
    dib(v, K, p, f) {
      const T = deV(v), O = en(PO, [0, 0]), R = compo(p);
      let h = LK.rejilla(K, PO, { sin: true }) + K.p(FS.map(q => en(PO, q)), 'fn')
        + K.t(8, 16, `primero ${p.n1}: ${p.d1}`, 's tm', 'start') + LK.mat(K, 34, 24, p.P1, { w: 26, h: 20, et: `${p.n1} =` })
        + K.t(8, 98, `luego ${p.n2}: ${p.d2}`, 's tm', 'start') + LK.mat(K, 34, 106, p.P2, { w: 26, h: 20, et: `${p.n2} =` })
        + K.t(8, 180, 'tu matriz', 's ta', 'start') + LK.mat(K, 34, 188, T.map(r => r.map(x => r2(x))), { w: 26, h: 20, et: 'T =', cls: () => 'ta' });
      h += malla(K, PO, T, { op: 0.35 }) + letra(K, PO, T, 'fa')
        + LK.flecha(K, ...O, ...en(PO, [v.ax, v.ay]), 'lg') + LK.flecha(K, ...O, ...en(PO, [v.bx, v.by]), 'lo');
      return h + K.f(f, malla(K, PO, R, { op: 0.55, cls: 'lf' }) + letra(K, PO, R, 'ff') + K.t(332, 236, `${p.n2}${p.n1}: primero ${p.n1}, luego ${p.n2}`, 's tf', 'end'));
    },
    lee: v => `$T = ${tx(deV(v))}$`,
    aviso(v, p) {
      const T = deV(v), rev = LK.num(LK.mul(p.P1, p.P2));
      if (igual(T, rev)) return `Ese es ${p.n1}${p.n2}: aplicaste primero ${p.n2}. Escrita como producto, la que actúa primero va a la derecha.`;
      if (igual(T, LK.num(p.P2)) || igual(T, LK.num(p.P1))) return 'Esa es una sola de las dos: el punto tiene que pasar por las dos, una después de la otra.';
      const e1 = imN(LK.num(p.P1), [1, 0]), e2 = imN(LK.num(p.P1), [0, 1]), R = compo(p);
      if (v.ax !== R[0][0] || v.ay !== R[1][0]) return `Sigue a e₁: ${p.n1} lo lleva a (${e1.map(LK.menos).join(', ')}) y después ${p.n2} mueve ese punto. La punta 1 no cae ahí.`;
      return `Sigue a e₂: ${p.n1} lo lleva a (${e2.map(LK.menos).join(', ')}) y después ${p.n2} mueve ese punto. La punta 2 no cae ahí.`;
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------------------- el espejo de una matriz simétrica
  // Matriz con huecos bajo la diagonal; cada hueco se llena con lo que hay en su espejo (S = Sᵀ).
  //   params { S (cuadrada y simétrica), huecos: [[i, j] con i > j], extra, ok }
  const XS0 = 58, YS0 = 20, WS = 44, HS = 36, cS = (i, j) => [XS0 + 7 + j * WS + WS / 2, YS0 + 4 + i * HS + HS / 2];
  XG.rotula('lm-espejo-simetrica', {
    slots: p => p.huecos.map(([i, j]) => { const [x, y] = cS(i, j); return { x, y, w: 40, h: 32 }; }),
    fichas: p => [...p.huecos.map(([i, j]) => ft(p.S[i][j])), ...p.extra], metas: p => p.huecos.map(([i, j]) => ft(p.S[i][j])),
    texto: p => p.huecos.map(([i, j]) => `$s_{${i + 1}${j + 1}} = ${LK.ftex(p.S[i][j])}$`).join(', '), alto: () => 196,
    fondo(K, p, f) {
      const n = p.S.length, hueco = (i, j) => p.huecos.some(([a, b]) => a === i && b === j);
      const M = p.S.map((r, i) => r.map((x, j) => (hueco(i, j) ? '' : x)));
      let h = K.l(...cS(0, 0), ...cS(n - 1, n - 1), 'lm d') + LK.mat(K, XS0, YS0, M, { w: WS, h: HS, et: 'S =' })
        + K.t(332, 30, 'S = Sᵀ', 'ta', 'end') + K.t(332, 50, 'la diagonal', 's tm', 'end') + K.t(332, 66, 'es el espejo', 's tm', 'end');
      p.huecos.forEach(([i, j]) => {
        const a = cS(i, j), b = cS(j, i);
        h += K.f(f, K.r(b[0] - 19, b[1] - 15, 38, 30, 'fho', 6) + K.l(a[0] + 10, a[1] - 10, b[0] - 10, b[1] + 10, 'lo d'));
      });
      return h + K.f(f, K.t(332, 186, 'cada hueco copia su espejo', 's to', 'end'));
    },
    aviso(q, p) {
      const i = p.huecos.findIndex(([a, b], k) => q[k][0] !== ft(p.S[a][b])), [a, b] = p.huecos[i];
      return `La casilla (${a + 1}, ${b + 1}) es el espejo de la (${b + 1}, ${a + 1}) respecto a la diagonal: en una simétrica valen lo mismo.`;
    },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ A·x: la mezcla de las columnas (recetas)
  // Cada columna de A es una receta (lo que gasta una tanda); x dice cuántas tandas. Las barras se arman por columnas.
  //   v { x0, x1, x2 }   params { A (3×3), x: [x0, x1, x2], filas, cols, u, ok }
  const CL = ['fa', 'fg', 'fo'], CT = ['ta', 'tg', 'to'];
  const bDe = (A, x) => LK.av(A, x);
  XG.figura('lm-recetas-columnas', {
    ini: () => ({ x0: 1, x1: 1, x2: 1 }),
    manijas: p => p.cols.map((c, j) => ({ k: `x${j}`, min: 0, max: 5, paso: 1, et: `${c}: tandas` })),
    ok: (v, p) => { const a = bDe(p.A, [v.x0, v.x1, v.x2]), b = bDe(p.A, p.x); return a.every((y, i) => F.eq(y, b[i])); },
    sol: p => ({ x0: p.x[0], x1: p.x[1], x2: p.x[2] }),
    texto: p => `$\\mathbf{x} = (${p.x.join(', ')})$: $A\\mathbf{x} = ${vt(bDe(p.A, p.x))}$`,
    alto: () => 300, pie: 'Mueve las tandas de cada receta.',
    dib(v, K, p, f) {
      const x = [v.x0, v.x1, v.x2], b = LK.num(bDe(p.A, p.x)), A = LK.num(p.A), sc = 196 / Math.max(...b), X0 = 70;
      let h = LK.mat(K, 70, 20, p.A, { w: 40, h: 18, col: j => ['fh', 'fhg', 'fho'][j] });
      p.cols.forEach((c, j) => { h += K.t(70 + 7 + j * 40 + 20, 14, c, `s ${CT[j]}`); });
      p.filas.forEach((nm, i) => {
        h += K.t(62, 20 + 4 + i * 18 + 14, nm, 's tm', 'end');
        const y = 96 + i * 24;
        let acc = 0;
        x.forEach((xj, j) => { const w = Math.max(0, Math.min(X0 + 262 - (X0 + acc * sc), xj * A[i][j] * sc)); h += K.r(X0 + acc * sc, y, w, 16, CL[j], 2); acc += xj * A[i][j]; });
        const xb = X0 + b[i] * sc;
        h += K.t(62, y + 13, nm, 's tm', 'end') + K.l(xb, y - 4, xb, y + 20, 'lf gr') + K.t(Math.min(326, xb + 4), y - 4, `${b[i]}`, 's tf', 'start');
        if (acc * sc > 262) h += K.t(332, y + 13, '›', 'tf', 'end');
        h += K.f(f, K.t(Math.min(326, X0 + Math.min(acc, 262 / sc) * sc + 6), y + 13, Math.abs(acc - b[i]) < 1e-9 ? '✓' : '✗', `s ${Math.abs(acc - b[i]) < 1e-9 ? 'to' : 'tf'}`, 'start'));
      });
      return h + K.t(332, 34, `x = (${x.map(r2).join(', ')})`, 's ta', 'end') + K.t(332, 54, `${p.u}: marcas rojas`, 's tf', 'end')
        + K.t(332, 74, 'A·x suma columnas', 's tm', 'end');
    },
    lee: (v, p) => { const x = [v.x0, v.x1, v.x2]; return `$${x.map((c, j) => `${c}${vt(p.A.map(r => r[j]))}`).join(' + ')} = ${vt(bDe(p.A, x))}$`; },
    aviso(v, p) {
      const a = bDe(p.A, [v.x0, v.x1, v.x2]), b = bDe(p.A, p.x), i = a.findIndex((y, k) => !F.eq(y, b[k]));
      return `${p.filas[i]}: tu mezcla gasta ${ft(a[i])} ${p.u} y la marca pide ${ft(b[i])}. Cada tanda suma su columna entera.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------- en movimiento: completar la matriz y ver viajar el punto
  // A tiene una casilla k; al soltar, la rejilla se deforma de la identidad a A y el punto p viaja a A·p.
  //   tiro { q, A: con 'k' en la casilla que falta, p: [x, y], k }
  const PL = LK.plano({ x0: -1, x1: 9, y0: -1, y1: 7 }, 32, 174, 24);
  const conK = (A, k) => A.map(r => r.map(x => (x === 'k' ? k : x)));
  XG.tiros('lm-lanza-rejilla', {
    perilla: () => ({ et: 'k, la casilla que falta', min: 0, max: 6, cara: v => v, lee: v => `k = ${v}` }),
    meta: t => t.k, alto: 206, ms: 1700, pie: 'Fija k y suelta: la rejilla lleva el punto.',
    dib(t, v, K, p, f) {
      const G = LK.num(LK.av(conK(t.A, t.k), t.p));
      let h = LK.rejilla(K, PL, { cada: 2 }) + LK.mat(K, 270, 30, t.A.map(r => r.map(x => (x === 'k' ? (v == null ? '?' : v) : x))), { w: 24, h: 22, et: '', cls: (i, j) => (t.A[i][j] === 'k' ? 'ta' : '') })
        + K.t(301, 20, 'A', 's tm');
      const [gx, gy] = en(PL, G);
      h += K.l(gx, gy, gx, gy - 22, 'lf gr') + K.p([[gx, gy - 22], [gx + 14, gy - 17], [gx, gy - 12]], 'ff');
      const P0 = en(PL, t.p);
      h += K.c(...P0, 5, 'fk') + K.t(P0[0] - 8, P0[1] + 4, 'p', 's', 'end');
      if (v == null) return h;
      const A = LK.num(conK(t.A, v)), M = [[1 + (A[0][0] - 1) * f, A[0][1] * f], [A[1][0] * f, 1 + (A[1][1] - 1) * f]], q = imN(M, t.p), Q = en(PL, q);
      return h + malla(K, PL, M, { op: 0.3 }) + K.l(...P0, ...Q, 'la d') + K.c(...Q, 6, f >= 1 ? (v === t.k ? 'fo' : 'fF') : 'fA');
    },
    falla: (t, v) => { const q = LK.av(conK(t.A, v), t.p), G = LK.av(conK(t.A, t.k), t.p); return `Con k = ${v}, A·p cae en ${par(q)}; la bandera está en ${par(G)}.`; },
    cuenta: t => `$${tx(conK(t.A, t.k))}${vt(t.p)} = ${vt(LK.av(conK(t.A, t.k), t.p))}$`,
  });
})();
;
//#archivo js/games/lin-escena-11.js
// Álgebra Lineal · juegos de la lección lin-11 «La matriz inversa» (spec 2026-12-07-curso-algebra-lineal).
// La inversa deshace lo que hace A: devolver la rejilla deformada a su sitio, la fórmula del 2×2, la caja que se aplana cuando no
// hay inversa, el orden al deshacer una cadena ((ABC)⁻¹ = C⁻¹B⁻¹A⁻¹), volver al origen con A⁻¹b, Gauss-Jordan sobre [A | I] y, en
// movimiento, una máquina que descifra letras. Armazones de figura-kit.js; dibujo con LK y XPK.
(() => {
  const F = LK.F, ft = LK.ftxt;
  const tx = M => `\\begin{bmatrix} ${M.map(r => r.map(LK.ftex).join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;
  const vt = v => `\\begin{bmatrix} ${v.map(LK.ftex).join(' \\\\ ')} \\end{bmatrix}`;
  const par = v => `(${v.map(ft).join(', ')})`;
  const igual = (A, B) => A.length === B.length && A.every((r, i) => r.every((x, j) => F.eq(x, B[i][j])));
  const r2 = x => Math.round(x * 100) / 100;
  function corta(P, a, b) {
    let t0 = 0, t1 = 1;
    const dx = b[0] - a[0], dy = b[1] - a[1];
    for (const [p, q] of [[-dx, a[0] - P.x0], [dx, P.x1 - a[0]], [-dy, a[1] - P.y0], [dy, P.y1 - a[1]]]) {
      if (Math.abs(p) < 1e-12) { if (q < 0) return null; continue; }
      const r = q / p;
      if (p < 0) { if (r > t1) return null; if (r > t0) t0 = r; } else { if (r < t0) return null; if (r < t1) t1 = r; }
    }
    return [[a[0] + t0 * dx, a[1] + t0 * dy], [a[0] + t1 * dx, a[1] + t1 * dy]];
  }
  const seg = (K, P, a, b, cls) => { const c = corta(P, a, b); return c ? K.l(P.X(c[0][0]), P.Y(c[0][1]), P.X(c[1][0]), P.Y(c[1][1]), cls) : ''; };
  const imN = (M, [x, y]) => [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y];
  function malla(K, P, M, o = {}) {
    const n = o.n || 9;
    let h = `<g opacity="${o.op ?? 0.5}">`;
    for (let k = -n; k <= n; k++) {
      const c = `${o.cls || 'la'}${k === 0 ? ' gr' : ''}`;
      h += seg(K, P, imN(M, [k, -n]), imN(M, [k, n]), c) + seg(K, P, imN(M, [-n, k]), imN(M, [n, k]), c);
    }
    return `${h}</g>`;
  }
  const en = (P, q) => [P.X(q[0]), P.Y(q[1])];
  const LETRA = v => (v >= 1 && v <= 26 ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[v - 1] : '—');

  // ---------------------------------------------------------------------- deshacer la deformación: B tal que BA = I
  // La rejilla está deformada por A; se arrastran las columnas de B. Al comprobar se ve BA: la identidad si B = A⁻¹.
  //   v { ax, ay, bx, by }   params { A (det ±1), ok }
  const PD = LK.plano({ x0: -3.5, x1: 3.5, y0: -3.5, y1: 3.5 }, 226, 122, 24);
  const deB = v => [[v.ax, v.bx], [v.ay, v.by]];
  const cuad = (K, P, M, cls) => K.p([[0, 0], [1, 0], [1, 1], [0, 1]].map(q => en(P, imN(M, q))), cls);
  XG.figura('lm-deshace-rejilla', {
    ini: () => ({ ax: 1, ay: 0, bx: 0, by: 1 }),
    manijas: () => [
      { k: ['ax', 'ay'], min: [-3, -3], max: [3, 3], paso: 1, rot: () => '1', en: v => en(PD, [v.ax, v.ay]), de: (x, y) => [(x - PD.ox) / PD.u, (PD.oy - y) / PD.u] },
      { k: ['bx', 'by'], min: [-3, -3], max: [3, 3], paso: 1, rot: () => '2', en: v => en(PD, [v.bx, v.by]), de: (x, y) => [(x - PD.ox) / PD.u, (PD.oy - y) / PD.u] }],
    ok: (v, p) => igual(deB(v), LK.num(LK.inv(p.A))),
    sol: p => { const B = LK.num(LK.inv(p.A)); return { ax: B[0][0], ay: B[1][0], bx: B[0][1], by: B[1][1] }; },
    texto: p => `$A^{-1} = ${tx(LK.inv(p.A))}$`,
    alto: () => 244, pie: 'Arrastra 1 y 2: son las columnas de B.',
    dib(v, K, p, f) {
      const B = deB(v), A = LK.num(p.A), BA = [[B[0][0] * A[0][0] + B[0][1] * A[1][0], B[0][0] * A[0][1] + B[0][1] * A[1][1]], [B[1][0] * A[0][0] + B[1][1] * A[1][0], B[1][0] * A[0][1] + B[1][1] * A[1][1]]];
      const O = en(PD, [0, 0]), E1 = en(PD, [1, 0]), E2 = en(PD, [0, 1]);
      let h = LK.rejilla(K, PD, { sin: true }) + malla(K, PD, A, { cls: 'lg', op: 0.45 }) + cuad(K, PD, A, 'fn')
        + K.t(8, 16, 'A deformó el plano', 's tg', 'start') + LK.mat(K, 34, 24, p.A, { w: 26, h: 20, et: 'A =' })
        + K.t(8, 98, 'tu matriz', 's ta', 'start') + LK.mat(K, 34, 106, B.map(r => r.map(r2)), { w: 26, h: 20, et: 'B =', cls: () => 'ta' })
        + K.c(...E1, 3.5, 'fk') + K.t(E1[0] + 4, E1[1] + 14, 'e₁', 's', 'start') + K.c(...E2, 3.5, 'fk') + K.t(E2[0] - 5, E2[1] - 5, 'e₂', 's', 'end');
      h += LK.flecha(K, ...O, ...en(PD, [v.ax, v.ay]), 'la') + LK.flecha(K, ...O, ...en(PD, [v.bx, v.by]), 'la');
      return h + K.f(f, malla(K, PD, BA, { cls: 'lo', op: 0.6 }) + cuad(K, PD, BA, 'fO') + K.t(8, 180, 'B·A al final:', 's to', 'start')
        + LK.mat(K, 40, 188, BA.map(r => r.map(r2)), { w: 26, h: 20, et: 'BA =', cls: () => 'to' }));
    },
    lee: (v, p) => `$B = ${tx(deB(v))}$, $BA = ${tx(LK.mul(deB(v), p.A))}$`,
    aviso(v, p) {
      const B = deB(v), A = LK.num(p.A), [[a, b], [c, d]] = A;
      if (igual(B, A)) return 'Esa es A otra vez: aplicarla dos veces deforma el doble, no deshace.';
      if (igual(B, [[d, b], [c, a]])) return 'Intercambiaste a y d, pero falta cambiarles el signo a b y a c.';
      if (igual(B, [[a, -b], [-c, d]])) return 'Cambiaste los signos de b y c, pero a y d también se intercambian.';
      if (igual(B, [[a, c], [b, d]])) return 'Esa es la transpuesta de A: voltea la matriz, pero no deshace lo que A hizo.';
      const q = LK.num(LK.mul(B, p.A));
      return `Con tu B, B·A manda e₁ a (${q[0][0]}, ${q[1][0]}) y e₂ a (${q[0][1]}, ${q[1][1]}): para deshacer, los dos deben volver a su sitio.`;
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------------------------- la fórmula del 2 × 2
  // A⁻¹ = (1 / (ad − bc)) · [d −b; −c a]: se arrastran el número de afuera y las cuatro casillas.
  //   params { A, extra, ok }
  const metasF = p => { const [[a, b], [c, d]] = p.A; return [ft(a * d - b * c), ft(d), ft(-b), ft(-c), ft(a)]; };
  XG.rotula('lm-formula-dos', {
    slots: () => [{ x: 196, y: 92, w: 42, h: 32 }, { x: 254, y: 52, w: 42, h: 32 }, { x: 304, y: 52, w: 42, h: 32 }, { x: 254, y: 96, w: 42, h: 32 }, { x: 304, y: 96, w: 42, h: 32 }],
    fichas: p => [...metasF(p), ...p.extra], metas: metasF,
    texto: p => { const [[a, b], [c, d]] = p.A; return `$A^{-1} = \\tfrac{1}{${a * d - b * c}}${tx([[d, -b], [-c, a]])}$`; }, alto: () => 196,
    fondo(K, p, f) {
      const [[a, b], [c, d]] = p.A;
      let h = LK.mat(K, 34, 38, p.A, { w: 40, h: 34, et: 'A =', cls: (i, j) => (i === j ? 'ta' : 'tg') })
        + K.t(170, 78, 'A⁻¹ =', '', 'end') + K.t(196, 58, '1', 'b') + K.l(176, 70, 216, 70, 'lm')
        + K.pl([[234, 32], [228, 32], [228, 116], [234, 116]], 'lk-cb') + K.pl([[324, 32], [330, 32], [330, 116], [324, 116]], 'lk-cb')
        + K.t(8, 22, 'el número de afuera es ad − bc', 's tm', 'start');
      return h + K.f(f, `<path class="xl lo d" d="M64 52 Q100 30 104 82" fill="none"/>`
        + K.t(8, 150, `ad − bc = ${LK.menos(a)}·${LK.menos(d)} − ${LK.menos(b)}·${LK.menos(c)} = ${LK.menos(a * d - b * c)}`, 's to', 'start')
        + K.t(8, 170, 'a y d se cambian; b y c cambian de signo', 's to', 'start') + K.t(8, 190, 'comprobación: A·A⁻¹ = I', 's tm', 'start'));
    },
    aviso(q, p) {
      const [[a, b], [c, d]] = p.A, m = metasF(p), i = m.findIndex((x, k) => q[k][0] !== x), y = q[i][0];
      if (i === 0) return y === ft(a * d + b * c) ? 'Sumaste: el número de afuera es ad − bc, con resta.' : y === ft(b * c - a * d) ? 'Restaste al revés: es ad − bc, en ese orden.' : 'El número de afuera es el determinante, ad − bc.';
      if (i === 1 || i === 4) return y === ft(i === 1 ? a : d) ? 'a y d cambian de lugar: arriba a la izquierda va d.' : 'En la diagonal van a y d, intercambiadas y con su mismo signo.';
      return y === ft(i === 2 ? b : c) ? 'b y c se quedan en su sitio, pero con el signo cambiado.' : 'Fuera de la diagonal van b y c en su sitio, con el signo cambiado.';
    },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- sin inversa: la caja de las columnas se aplana
  // Las columnas de A forman una caja en 3D; la tercera depende de k. Se busca la k que la aplana (det A = 0).  v { k }
  //   params { c: [c1, c2, c3] con 'k' donde va el número que se mueve, min, max, k0, ok }
  const conK = (c, k) => c.map(col => col.map(x => (x === 'k' ? k : x)));
  const matK = (p, k) => { const c = conK(p.c, k); return [0, 1, 2].map(i => c.map(col => col[i])); };
  const raiz = p => { for (let k = p.min; k <= p.max; k++) if (F.cero(LK.det(matK(p, k)))) return k; return null; };
  const CC = LK.p3({ cx: 130, cy: 150, u: 16, az: 32, el: 20 });
  XG.figura('lm-caja-aplanada', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: p.min, max: p.max, paso: 1, et: 'k, la casilla que se mueve' }],
    ok: (v, p) => F.cero(LK.det(matK(p, v.k))),
    sol: p => ({ k: raiz(p) }),
    texto: p => `$k = ${raiz(p)}$: $\\det A = 0$`,
    alto: () => 262, pie: 'Mueve k y mira la caja.',
    dib(v, K, p, f) {
      const k = v.k, c = conK(p.c, k).map(col => col.map(Number)), A = matK(p, Math.round(k)), d = LK.det(A), plano = F.cero(d);
      const S = (...q) => [0, 1, 2].map(i => q.reduce((s, x) => s + x[i], 0)), O = [0, 0, 0], [a, b, e] = c;
      const caras = [[O, a, S(a, b), b], [e, S(e, a), S(e, a, b), S(e, b)], [O, a, S(a, e), e], [b, S(b, a), S(a, b, e), S(b, e)], [O, b, S(b, e), e], [a, S(a, b), S(a, b, e), S(a, e)]];
      let h = LK.ejes3(K, CC, 4.2) + caras.map(q => K.p(q.map(CC.P), 'fh')).join('');
      [[O, a], [O, b], [O, e], [a, S(a, b)], [a, S(a, e)], [b, S(a, b)], [b, S(b, e)], [e, S(a, e)], [e, S(b, e)], [S(a, b), S(a, b, e)], [S(a, e), S(a, b, e)], [S(b, e), S(a, b, e)]]
        .forEach(([u, w]) => { const P = CC.P(u), Q = CC.P(w); h += K.l(P[0], P[1], Q[0], Q[1], 'lm'); });
      h += LK.flecha3(K, CC, O, a, 'lg', 'c₁') + LK.flecha3(K, CC, O, b, 'lo', 'c₂') + LK.flecha3(K, CC, O, e, 'la', 'c₃');
      h += LK.mat(K, 256, 24, matK(p, Math.round(k)), { w: 22, h: 20, et: 'A =', col: j => (j === 2 ? 'fh' : '') });
      return h + K.f(f, K.t(332, 112, `det A = ${ft(d)}`, `${plano ? 'to' : 'tf'}`, 'end') + K.t(332, 132, plano ? 'la caja se aplanó' : 'la caja tiene volumen', `s ${plano ? 'to' : 'tf'}`, 'end')
        + K.t(332, 150, plano ? 'A no tiene inversa' : 'A sí tiene inversa', `s ${plano ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\det A = ${LK.ftex(LK.det(matK(p, v.k)))}$`,
    aviso: (v, p) => `Con k = ${LK.menos(v.k)}, det A = ${ft(LK.det(matK(p, v.k)))}: la caja todavía tiene volumen y A tiene inversa. Busca la k que deja las tres columnas en un mismo plano.`,
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------- deshacer una cadena: (CBA)⁻¹ = A⁻¹B⁻¹C⁻¹
  // Arriba, la cadena x → A → B → C → y y su producto escrito; abajo, x = [ ][ ][ ] y con las inversas en el orden escrito.
  //   params { pasos: [[nombre, qué hace] × 3] en el orden en que actúan, extra, ok }
  const inv = n => `${n}⁻¹`;
  const metasC = p => p.pasos.map(q => inv(q[0]));
  XG.rotula('lm-deshaz-cadena', {
    slots: () => [{ x: 116, y: 150, w: 56, h: 38 }, { x: 178, y: 150, w: 56, h: 38 }, { x: 240, y: 150, w: 56, h: 38 }],
    fichas: p => [...metasC(p), ...p.extra], metas: metasC,
    texto: p => `$\\mathbf{x} = ${p.pasos.map(q => `${q[0]}^{-1}`).join('')}\\,\\mathbf{y}$`, alto: () => 214,
    fondo(K, p, f) {
      const X = i => 98 + i * 82;
      let h = K.t(30, 39, 'x', 'ta') + K.t(318, 39, 'y', 'ta');
      p.pasos.forEach(([n, d], i) => {
        h += K.r(X(i) - 26, 18, 52, 30, 'fc', 6) + K.t(X(i), 39, n, 'b') + K.t(X(i), 62, d, 's tm');
        h += K.ar(i ? X(i - 1) + 28 : 40, 33, X(i) - 28, 33, 'lm');
      });
      h += K.ar(X(2) + 28, 33, 308, 33, 'lm');
      h += K.t(170, 96, `escrito: y = ${p.pasos.map(q => q[0]).reverse().join('·')}·x`, 'ta') + K.t(70, 156, 'x =', 'b', 'end') + K.t(276, 156, '· y', 'b', 'start')
        + K.t(8, 120, 'para volver, con inversas:', 's tm', 'start');
      return h + K.f(f, [2, 1, 0].map((i, n) => K.t(116 + i * 62, 188, `${n + 1}.º`, 's to')).join('') + K.ar(250, 200, 110, 200, 'lo')
        + K.t(332, 120, 'actúa primero la de la derecha', 's to', 'end'));
    },
    aviso(q, p) {
      const m = metasC(p), i = m.findIndex((x, k) => q[k][0] !== x), y = q[i][0];
      if (!y.includes('⁻¹')) return 'Para deshacer hace falta una inversa: la matriz misma o su transpuesta vuelven a deformar.';
      if (y === m[2 - i]) return 'El orden quedó al revés: lo último que se hizo se deshace primero, y por eso su inversa va pegada a y.';
      return 'Cada paso se deshace con su inversa, en orden contrario: pegada a y va la inversa del último paso.';
    },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------------------- volver al origen: x = A⁻¹b
  // Te dan A⁻¹ y b; se arrastra x. Al comprobar, A lleva tu x a su imagen y se ve si cae en b.  v { x, y }
  //   params { A, b }
  const PV = LK.plano({ x0: -4.5, x1: 4.5, y0: -4.5, y1: 4.5 }, 228, 124, 18);
  const solV = p => LK.num(LK.av(LK.inv(p.A), p.b));
  XG.figura('lm-vuelve-origen', {
    ini: () => ({ x: 1, y: 1 }),
    manijas: () => [{ k: ['x', 'y'], min: [-4, -4], max: [4, 4], paso: 1, rot: () => 'x', en: v => en(PV, [v.x, v.y]), de: (x, y) => [(x - PV.ox) / PV.u, (PV.oy - y) / PV.u] }],
    ok: (v, p) => { const s = solV(p); return v.x === s[0] && v.y === s[1]; },
    sol: p => { const s = solV(p); return { x: s[0], y: s[1] }; },
    texto: p => `$\\mathbf{x} = A^{-1}\\mathbf{b} = ${vt(LK.av(LK.inv(p.A), p.b))}$`,
    alto: () => 236, pie: 'Arrastra x: A lo llevará a b.',
    dib(v, K, p, f) {
      const A = LK.num(p.A), B = en(PV, p.b), X = en(PV, [v.x, v.y]), ax = imN(A, [v.x, v.y]), AX = en(PV, ax), ok = ax[0] === p.b[0] && ax[1] === p.b[1];
      let h = LK.rejilla(K, PV, { cada: 2 }) + K.t(8, 16, 'te dan la inversa', 's tm', 'start') + LK.mat(K, 46, 24, LK.inv(p.A), { w: 26, h: 20, et: 'A⁻¹ =' })
        + K.t(8, 100, 'y el punto', 's tm', 'start') + LK.vec(K, 46, 108, p.b, { w: 26, h: 20, et: 'b =', cls: () => 'tf' })
        + K.c(...B, 5, 'fF') + K.t(B[0] + 8, B[1] - 6, 'b', 's tf', 'start');
      h += LK.flecha(K, ...en(PV, [0, 0]), ...X, 'la');
      return h + K.f(f, K.l(...X, ...AX, 'lo d') + K.c(...AX, 5, ok ? 'fo' : 'fG') + K.t(8, 184, `A·x = (${ax.map(r2).map(LK.menos).join(', ')})`, `s ${ok ? 'to' : 'tf'}`, 'start')
        + K.t(8, 202, ok ? 'cae justo en b' : 'no cae en b', `s ${ok ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$A\\mathbf{x} = ${vt(LK.av(p.A, [v.x, v.y]))}$`,
    aviso(v, p) {
      const I = LK.num(LK.inv(p.A)), tr = imN([[I[0][0], I[1][0]], [I[0][1], I[1][1]]], p.b), Ab = imN(LK.num(p.A), p.b);
      if (v.x === tr[0] && v.y === tr[1]) return 'Usaste las columnas de A⁻¹ como si fueran filas: cada coordenada de x es una fila de A⁻¹ por b.';
      if (v.x === p.b[0] && v.y === p.b[1]) return 'Ese es b mismo: x es el punto que A lleva hasta b.';
      if (v.x === Ab[0] && v.y === Ab[1]) return 'Multiplicaste b por A; para volver hace falta A⁻¹.';
      const q = imN(LK.num(p.A), [v.x, v.y]);
      return `A lleva tu x a (${q.map(LK.menos).join(', ')}), no a b. Calcula x = A⁻¹b, fila por fila.`;
    },
    bien: () => 'A⁻¹b es el único punto que A lleva a b: la solución de Ax = b.',
  });

  // ---------------------------------------------------------------- Gauss-Jordan sobre [A | I]: la derecha guarda la cuenta
  // Dos operaciones F₂ ← F₂ + k₂F₁ y F₃ ← F₃ + k₃F₁ limpian la primera columna; el bloque de la derecha registra lo hecho.
  //   v { k2, k3 }   params { A (3×3, A[0][0] = 1), ok }
  const aum = p => p.A.map((r, i) => [...r, ...[0, 1, 2].map(j => (i === j ? 1 : 0))]);
  const opera = (p, k2, k3) => { const M = aum(p); return M.map((r, i) => (i === 0 ? r : r.map((x, j) => F.add(x, F.mul(i === 1 ? k2 : k3, M[0][j]))))); };
  XG.figura('lm-registro-identidad', {
    ini: () => ({ k2: 0, k3: 0 }),
    manijas: () => [{ k: 'k2', min: -4, max: 4, paso: 1, et: 'k₂: F₂ ← F₂ + k₂·F₁' }, { k: 'k3', min: -4, max: 4, paso: 1, et: 'k₃: F₃ ← F₃ + k₃·F₁' }],
    ok: (v, p) => { const M = opera(p, v.k2, v.k3); return F.cero(M[1][0]) && F.cero(M[2][0]); },
    sol: p => ({ k2: -p.A[1][0], k3: -p.A[2][0] }),
    texto: p => `$k_2 = ${-p.A[1][0]}$, $k_3 = ${-p.A[2][0]}$`,
    alto: () => 238, pie: 'Mueve los dos multiplicadores.',
    dib(v, K, p, f) {
      const k2 = Math.round(v.k2), k3 = Math.round(v.k3), M = opera(p, k2, k3);
      let h = K.t(8, 18, `F₂ + (${LK.menos(k2)})·F₁`, 's ta', 'start') + K.t(150, 18, `F₃ + (${LK.menos(k3)})·F₁`, 's ta', 'start')
        + LK.mat(K, 70, 32, M, { w: 34, h: 24, aug: 3, et: '[A|I]', fila: i => (i === 0 ? 'fhg' : (i === 1 ? k2 : k3) ? 'fh' : ''),
          cls: (i, j) => (f > 0.5 && j === 0 && i > 0 ? (F.cero(M[i][0]) ? 'to' : 'tf') : j >= 3 ? 'tg' : '') });
      const bien = F.cero(M[1][0]) && F.cero(M[2][0]);
      return h + K.t(70 + 7 + 4 * 34 + 17, 128, 'aquí queda el registro', 's tg') + K.f(f, K.t(8, 146, bien ? 'ceros bajo el pivote: la columna 1 ya está' : 'bajo el pivote quedan números', `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$${tx(opera(p, v.k2, v.k3))}$`,
    aviso(v, p) {
      const M = opera(p, v.k2, v.k3), i = F.cero(M[1][0]) ? 2 : 1, k = i === 1 ? v.k2 : v.k3;
      if (k !== 0 && k === p.A[i][0]) return 'Ese signo hace crecer el número de abajo en vez de borrarlo: hay que restar la fila 1, no sumarla.';
      return `Bajo el pivote, en la fila ${i + 1}, quedó ${ft(M[i][0])}: el múltiplo de F₁ tiene que cancelarlo justo.`;
    },
    bien: () => 'La columna 1 quedó limpia, y el bloque de la derecha guardó las dos operaciones: es la matriz E que las hace.',
  });

  // ------------------------------------------------------------ en movimiento: la máquina que descifra
  // El par cifrado y entra a la máquina A⁻¹ y sale el par original; se fija el número de la primera letra.
  //   tiro { q, A (det ±1), y: par cifrado }
  const x1 = t => LK.num(LK.av(LK.inv(t.A), t.y))[0];
  XG.tiros('lm-lanza-cifrado', {
    perilla: () => ({ et: 'x₁, número de la primera letra', min: 0, max: 20, cara: v => v, lee: v => `${v} = ${LETRA(v)}` }),
    meta: t => x1(t), alto: 176, ms: 1700, pie: 'Fija el número y suelta el par en la máquina.',
    dib(t, v, K, p, f) {
      const I = LK.inv(t.A), xs = LK.num(LK.av(I, t.y)), g = v == null ? 0 : Math.min(1, f * 2), s = v == null ? 0 : Math.max(0, f * 2 - 1);
      let h = K.t(46, 22, 'cifrado', 's tm') + K.r(120, 34, 108, 86, 'fc', 10) + K.t(174, 26, 'máquina A⁻¹', 's ta')
        + LK.mat(K, 140, 54, I, { w: 24, h: 20 }) + K.t(294, 22, 'original', 's tm') + K.t(8, 160, 'A = 1, B = 2, …, Z = 26', 's tm', 'start');
      t.y.forEach((y, i) => { const x = 22 + 96 * g, yy = 46 + i * 44; h += K.f(1 - g * 0.9, K.r(x, yy, 48, 30, 'fa', 6) + K.t(x + 24, yy + 20, `${y}`, 'b')); });
      if (v == null) return h;
      const bien = v === xs[0];
      h += K.f(s, K.r(266, 46, 56, 30, f >= 1 ? (bien ? 'fO' : 'fF') : 'fa', 6) + K.t(294, 66, `${v} ${LETRA(v)}`, 'b') + K.r(266, 90, 56, 30, 'fg', 6) + K.t(294, 110, '?', 'b'));
      return h + K.f(s, K.ar(230, 77, 262, 61, 'lm'));
    },
    falla: (t, v) => { const xs = LK.num(LK.av(LK.inv(t.A), t.y)); return v === xs[1] ? `${v} es el número de la segunda letra: la primera sale de la fila 1 de A⁻¹.` : `${v} (${LETRA(v)}) no sale: la primera letra es la fila 1 de A⁻¹ por el par cifrado.`; },
    cuenta: t => { const I = LK.inv(t.A), m = x1(t); return `$x_1 = (${LK.ftex(I[0][0])})(${t.y[0]}) + (${LK.ftex(I[0][1])})(${t.y[1]}) = ${m} \\to \\text{${LETRA(m)}}$`; },
  });
})();
;
//#archivo js/games/lin-escena-12.js
// Álgebra Lineal · juegos de la lección lin-12 «Matrices elementales y factorización LU» (spec 2026-12-07-curso-algebra-lineal).
// Una operación de fila es multiplicar por una matriz elemental: armarla, deshacerla, verla como cizalla que baja una flecha al
// eje; guardar los multiplicadores en L, resolver Ly = b hacia abajo y Ux = y hacia arriba (con balanzas) y, en movimiento, el
// multiplicador que borra el número bajo el pivote. Armazones de figura-kit.js; dibujo con LK y XPK.
(() => {
  const F = LK.F, ft = LK.ftxt;
  const tx = M => `\\begin{bmatrix} ${M.map(r => r.map(LK.ftex).join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;
  const vt = v => `\\begin{bmatrix} ${v.map(LK.ftex).join(' \\\\ ')} \\end{bmatrix}`;
  const igual = (A, B) => A.length === B.length && A.every((r, i) => r.every((x, j) => F.eq(x, B[i][j])));
  const SUB = '₀₁₂₃₄₅', sub = n => SUB[n];
  const I3 = () => [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  function corta(P, a, b) {
    let t0 = 0, t1 = 1;
    const dx = b[0] - a[0], dy = b[1] - a[1];
    for (const [p, q] of [[-dx, a[0] - P.x0], [dx, P.x1 - a[0]], [-dy, a[1] - P.y0], [dy, P.y1 - a[1]]]) {
      if (Math.abs(p) < 1e-12) { if (q < 0) return null; continue; }
      const r = q / p;
      if (p < 0) { if (r > t1) return null; if (r > t0) t0 = r; } else { if (r < t0) return null; if (r < t1) t1 = r; }
    }
    return [[a[0] + t0 * dx, a[1] + t0 * dy], [a[0] + t1 * dx, a[1] + t1 * dy]];
  }
  const seg = (K, P, a, b, cls) => { const c = corta(P, a, b); return c ? K.l(P.X(c[0][0]), P.Y(c[0][1]), P.X(c[1][0]), P.Y(c[1][1]), cls) : ''; };
  const imN = (M, [x, y]) => [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y];
  function malla(K, P, M, o = {}) {
    const n = o.n || 9;
    let h = `<g opacity="${o.op ?? 0.5}">`;
    for (let k = -n; k <= n; k++) {
      const c = `${o.cls || 'la'}${k === 0 ? ' gr' : ''}`;
      h += seg(K, P, imN(M, [k, -n]), imN(M, [k, n]), c) + seg(K, P, imN(M, [-n, k]), imN(M, [n, k]), c);
    }
    return `${h}</g>`;
  }
  const en = (P, q) => [P.X(q[0]), P.Y(q[1])];
  // Qué hace una operación de fila, en texto de la escena.
  const opTxt = (f, c, k) => (f === c ? `F${sub(f + 1)} ← ${LK.menos(k)}·F${sub(f + 1)}` : `F${sub(f + 1)} ← F${sub(f + 1)} ${k < 0 ? '−' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}F${sub(c + 1)}`);

  // -------------------------------------------------------------------- armar la matriz elemental que hace una operación
  // Se arrastra la ficha a una casilla de E (la identidad) y se elige su número; E·A tiene que dar A′.
  //   v { c, f, k }   params { A (3×3 invertible), op: { f, c, k } (la operación que lleva A a A′) }
  const XE = 26, YE = 30, WE = 28, HE = 26;
  const deE = v => { const E = I3(); E[v.f][v.c] = v.k; return E; };
  const meta = p => LK.mul(deE(p.op), p.A);
  XG.figura('lm-arma-elemental', {
    ini: () => ({ c: 2, f: 0, k: 1 }),
    manijas: () => [
      { k: ['c', 'f'], min: [0, 0], max: [2, 2], paso: 1, rot: v => LK.menos(v.k), en: v => [XE + 7 + v.c * WE + WE / 2, YE + 4 + v.f * HE + HE / 2], de: (x, y) => [(x - XE - 7 - WE / 2) / WE, (y - YE - 4 - HE / 2) / HE] },
      { k: 'k', min: -3, max: 3, paso: 1, et: 'el número de esa casilla' }],
    ok: (v, p) => igual(LK.mul(deE(v), p.A), meta(p)),
    sol: p => ({ c: p.op.c, f: p.op.f, k: p.op.k }),
    texto: p => `$E = ${tx(deE(p.op))}$`,
    alto: () => 270, pie: 'Arrastra la ficha a una casilla y elige su número.',
    dib(v, K, p, f) {
      const fi = Math.round(v.f), co = Math.round(v.c), k = Math.round(v.k), E = deE({ f: fi, c: co, k }), EA = LK.mul(E, p.A), M = meta(p);
      let h = K.t(75, 20, 'E', 's ta') + K.t(181, 20, 'A', 's tm') + K.t(283, 20, 'A′ (la meta)', 's tf')
        + LK.mat(K, XE, YE, E.map((r, i) => r.map((x, j) => (i === fi && j === co ? '' : x))), { w: WE, h: HE }) + K.t(131, 77, '·', 'b')
        + LK.mat(K, 138, YE, p.A, { w: 24, h: HE, fila: i => (i === co ? 'fhg' : '') }) + K.t(232, 77, '=', 'b')
        + LK.mat(K, 240, YE, M, { w: 24, h: HE, cls: () => 'tf' });
      h += K.t(8, 136, fi === co ? 'en la diagonal: escala una fila' : 'fuera de la diagonal: suma un múltiplo', 's tm', 'start')
        + K.t(8, 154, opTxt(fi, co, k), 'ta', 'start');
      return h + K.f(f, K.t(130, 196, 'E·A =', '', 'end') + LK.mat(K, 138, 168, EA, { w: 24, h: 18, cls: (i, j) => (F.eq(EA[i][j], M[i][j]) ? 'to' : 'tf') }));
    },
    lee: v => `$E = ${tx(deE(v))}$`,
    aviso(v, p) {
      const o = p.op;
      if (v.f === o.c && v.c === o.f && v.k === o.k) return `Esa casilla cambia la fila ${v.f + 1} usando la ${v.c + 1}: al revés. La fila de la casilla es la que cambia; la columna, la que se suma.`;
      if (v.f === o.f && v.c === o.c) return v.k === -o.k ? 'La casilla es la buena, pero el signo quedó al revés: compara la fila que cambió en A′.' : 'La casilla es la buena; falta el número: cuántas veces se sumó la otra fila.';
      if (v.f === v.c) return 'En la diagonal, el número escala una fila entera. Aquí a una fila se le sumó un múltiplo de otra.';
      return `Tu E hace ${opTxt(v.f, v.c, v.k)}, pero de A a A′ cambió solo la fila ${o.f + 1}.`;
    },
    bien: (v, p) => `E es la identidad con ${LK.menos(p.op.k)} en la casilla (${p.op.f + 1}, ${p.op.c + 1}): multiplicar por E hace la operación de fila.`,
  });

  // ------------------------------------------------------------------------ deshacer cada operación elemental
  // Tres matrices elementales; a cada una se le arrastra la operación que la deshace.
  //   params { Es: [{ t: 'cambia', i, j } | { t: 'escala', i, k } | { t: 'suma', i, j, k }] × 3, extra, ok }
  const deEl = e => { const E = I3(); if (e.t === 'cambia') { [E[e.i], E[e.j]] = [E[e.j], E[e.i]]; } else if (e.t === 'escala') E[e.i][e.i] = e.k; else E[e.i][e.j] = e.k; return E; };
  const hace = e => (e.t === 'cambia' ? `F${sub(e.i + 1)} ↔ F${sub(e.j + 1)}` : e.t === 'escala' ? `F${sub(e.i + 1)} · ${e.k}` : `F${sub(e.i + 1)} ${e.k < 0 ? '−' : '+'} ${Math.abs(e.k) === 1 ? '' : Math.abs(e.k)}F${sub(e.j + 1)}`);
  const deshace = e => (e.t === 'cambia' ? hace(e) : e.t === 'escala' ? `F${sub(e.i + 1)} ÷ ${e.k}` : hace({ ...e, k: -e.k }));
  const deInv = e => (e.t === 'cambia' ? deEl(e) : e.t === 'escala' ? (() => { const E = I3(); E[e.i][e.i] = F(1, e.k); return E; })() : deEl({ ...e, k: -e.k }));
  const XI = i => 52 + i * 112;
  XG.rotula('lm-inversa-elemental', {
    slots: p => p.Es.map((_, i) => ({ x: XI(i), y: 150, w: 100, h: 34 })),
    fichas: p => [...p.Es.map(deshace), ...p.extra], metas: p => p.Es.map(deshace),
    texto: p => p.Es.map((e, i) => `$E_${i + 1}^{-1} = ${tx(deInv(e))}$`).join(', '), alto: () => 250,
    fondo(K, p, f) {
      let h = K.t(8, 122, 'la operación que la deshace:', 's tm', 'start');
      p.Es.forEach((e, i) => {
        h += K.t(XI(i), 16, `E${sub(i + 1)}: ${hace(e)}`, 's ta') + LK.mat(K, XI(i) - 40, 26, deEl(e), { w: 22, h: 20 });
        h += K.f(f, K.t(XI(i), 186, `E${sub(i + 1)}⁻¹`, 's to') + LK.mat(K, XI(i) - 40, 192, deInv(e), { w: 22, h: 16, cls: () => 'to' }));
      });
      return h;
    },
    aviso(q, p) {
      const m = p.Es.map(deshace), i = m.findIndex((x, k) => q[k][0] !== x), e = p.Es[i], y = q[i][0];
      if (y === hace(e) && e.t !== 'cambia') return `Esa operación repite lo que hace E${sub(i + 1)}: para deshacer, se hace lo contrario.`;
      if (e.t === 'cambia') return 'Un intercambio se deshace intercambiando otra vez las mismas dos filas.';
      if (e.t === 'escala') return `Si E${sub(i + 1)} multiplica una fila por ${e.k}, se deshace dividiendo esa misma fila entre ${e.k}.`;
      return `Si E${sub(i + 1)} suma un múltiplo de una fila, se deshace restando ese mismo múltiplo de la misma fila.`;
    },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------- eliminar es una cizalla: la flecha 1 baja al eje
  // E = [1 0; k 1] cizalla la rejilla de A; con la k justa, E·A tiene un 0 bajo el pivote y la columna 1 cae sobre el eje x.
  //   v { k }   params { A (2×2), min, max, k0 }
  const PZ = LK.plano({ x0: -1.5, x1: 3.5, y0: -3.5, y1: 4.5 }, 192, 122, 25);
  const deZ = k => [[1, 0], [k, 1]];
  const kZ = p => -p.A[1][0] / p.A[0][0];
  XG.figura('lm-cizalla-baja', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: p.min, max: p.max, paso: 1, et: 'k: F₂ ← F₂ + k·F₁' }],
    ok: (v, p) => F.cero(LK.mul(deZ(v.k), p.A)[1][0]),
    sol: p => ({ k: kZ(p) }),
    texto: p => `$k = ${kZ(p)}$: $EA = ${tx(LK.mul(deZ(kZ(p)), p.A))} = U$`,
    alto: () => 272, pie: 'Mueve k: la rejilla se tuerce.',
    dib(v, K, p, f) {
      const k = v.k, A = LK.num(p.A), EA = [[A[0][0], A[0][1]], [A[1][0] + k * A[0][0], A[1][1] + k * A[0][1]]], O = en(PZ, [0, 0]), U = LK.mul(deZ(Math.round(k)), p.A), bien = F.cero(U[1][0]);
      let h = LK.rejilla(K, PZ, { sin: true }) + malla(K, PZ, A, { cls: 'lm', op: 0.35 }) + malla(K, PZ, EA, { op: 0.45 })
        + LK.flecha(K, ...O, ...en(PZ, [EA[0][0], EA[1][0]]), 'lg', 'col 1') + LK.flecha(K, ...O, ...en(PZ, [EA[0][1], EA[1][1]]), 'lo', 'col 2')
        + K.t(8, 18, 'A', 's tm', 'start') + LK.mat(K, 30, 24, p.A, { w: 26, h: 20 })
        + K.t(8, 96, 'E (cizalla)', 's ta', 'start') + LK.mat(K, 30, 102, [[1, 0], [Math.round(k), 1]], { w: 26, h: 20, cls: (i, j) => (i === 1 && j === 0 ? 'ta' : '') });
      return h + K.f(f, K.t(8, 176, 'E·A =', 's to', 'start') + LK.mat(K, 30, 182, U, { w: 26, h: 20, cls: (i, j) => (i === 1 && j === 0 ? (bien ? 'to' : 'tf') : '') })
        + K.t(332, 18, bien ? 'la columna 1 cayó al eje x' : 'la columna 1 no está en el eje', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$EA = ${tx(LK.mul(deZ(v.k), p.A))}$`,
    aviso(v, p) {
      const U = LK.mul(deZ(v.k), p.A);
      if (v.k !== 0 && v.k === -kZ(p)) return 'Con ese signo la flecha 1 se aleja más del eje: para borrar hay que restar la fila 1, no sumarla.';
      return `Bajo el pivote quedó ${ft(U[1][0])}: la flecha 1 todavía no está sobre el eje x.`;
    },
    bien: () => 'Con un 0 bajo el pivote, E·A es triangular superior: ya es la U de la factorización.',
  });

  // ------------------------------------------------------------------ L guarda los multiplicadores de la eliminación
  // Se ven A, las tres operaciones que la llevaron a U y la L con huecos; cada hueco recibe su multiplicador.
  //   params { L (triangular inferior con unos), U, extra, ok }
  const LUs = [[1, 0], [2, 0], [2, 1]];
  const XL0 = 100, YL0 = 132, WL = 44, HL = 34, cL = (i, j) => [XL0 + 7 + j * WL + WL / 2, YL0 + 4 + i * HL + HL / 2];
  const opL = (i, j, l) => (l < 0 ? `F${sub(i + 1)} ← F${sub(i + 1)} + ${Math.abs(l) === 1 ? '' : Math.abs(l)}F${sub(j + 1)}` : `F${sub(i + 1)} ← F${sub(i + 1)} − ${l === 1 ? '' : l}F${sub(j + 1)}`);
  XG.rotula('lm-multiplicadores-l', {
    slots: () => LUs.map(([i, j]) => { const [x, y] = cL(i, j); return { x, y, w: 40, h: 30 }; }),
    fichas: p => [...LUs.map(([i, j]) => ft(p.L[i][j])), ...p.extra], metas: p => LUs.map(([i, j]) => ft(p.L[i][j])),
    texto: p => `$L = ${tx(p.L)}$`, alto: () => 250,
    fondo(K, p, f) {
      const A = LK.mul(p.L, p.U), L = p.L.map((r, i) => r.map((x, j) => (LUs.some(([a, b]) => a === i && b === j) ? '' : x)));
      let h = K.t(66, 22, 'A', 's tm') + LK.mat(K, 20, 30, A, { w: 26, h: 20 }) + K.t(278, 22, 'U', 's tm') + LK.mat(K, 232, 30, p.U, { w: 26, h: 20 })
        + LUs.map(([i, j], n) => K.t(170, 44 + n * 20, opL(i, j, LK.F.val(p.L[i][j])), 's ta')).join('') + K.ar(126, 104, 214, 104, 'lm')
        + LK.mat(K, XL0, YL0, L, { w: WL, h: HL, et: 'L =' });
      return h + K.f(f, K.t(332, 190, 'L·U = A', 'to', 'end') + K.t(332, 210, 'L guarda lo que', 's to', 'end') + K.t(332, 226, 'se restó', 's to', 'end'));
    },
    aviso(q, p) {
      const i = LUs.findIndex(([a, b], k) => q[k][0] !== ft(p.L[a][b])), [a, b] = LUs[i], y = q[i][0];
      if (y === ft(F.neg(p.L[a][b]))) return 'En L va el número que se restó: si la operación sumó una fila, el multiplicador es negativo.';
      return `La casilla (${a + 1}, ${b + 1}) de L guarda el multiplicador de la operación que borró ese lugar: cuántas veces se restó F${sub(b + 1)} de F${sub(a + 1)}.`;
    },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------------------- Ly = b: de arriba hacia abajo
  //   params { L, b, extra, ok }
  const solL = p => { const y = []; p.L.forEach((r, i) => { let s = F(p.b[i]); for (let j = 0; j < i; j++) s = F.sub(s, F.mul(r[j], y[j])); y.push(F.div(s, r[i])); }); return y; };
  const yC = i => 52 + i * 36;
  XG.rotula('lm-cascada-l', {
    slots: () => [0, 1, 2].map(i => ({ x: 212, y: yC(i), w: 46, h: 32 })),
    fichas: p => [...solL(p).map(ft), ...p.extra], metas: p => solL(p).map(ft),
    texto: p => `$\\mathbf{y} = ${vt(solL(p))}$`, alto: () => 230,
    fondo(K, p, f) {
      const y = solL(p);
      let h = LK.mat(K, 40, 30, p.L, { w: 40, h: 36, et: 'L' }) + K.pl([[192, 32], [186, 32], [186, 140], [192, 140]], 'lk-cb') + K.pl([[232, 32], [238, 32], [238, 140], [232, 140]], 'lk-cb')
        + K.t(212, 22, 'y', 's ta') + K.t(250, 92, '=', 'b') + LK.vec(K, 262, 30, p.b, { w: 36, h: 36 }) + K.t(287, 22, 'b', 's tm')
        + K.t(8, 162, 'se resuelve de arriba hacia abajo', 's tm', 'start');
      return h + K.f(f, [1, 2].map(i => K.ar(232, yC(i - 1) + 8, 232, yC(i) - 8, 'lo')).join('')
        + p.L.map((r, i) => K.t(8, 184 + i * 18, `y${sub(i + 1)} = ${LK.menos(p.b[i])}${r.slice(0, i).map((x, j) => ` − (${ft(x)})(${ft(y[j])})`).join('')} = ${ft(y[i])}`, 's to', 'start')).join(''));
    },
    aviso(q, p) {
      const m = solL(p).map(ft), i = m.findIndex((x, k) => q[k][0] !== x), y = q[i][0];
      if (i > 0 && y === ft(p.b[i])) return `Falta restar lo que ya aportan las y de arriba en la fila ${i + 1}.`;
      return `La fila ${i + 1} de L por y tiene que dar ${LK.menos(p.b[i])}: con las y de arriba ya conocidas, despeja y${sub(i + 1)}.`;
    },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------ Ux = y: de abajo hacia arriba, con balanzas
  // Cada fila de U por x es una balanza contra y: se nivela cuando la fila se cumple.  v { x0, x1, x2 }   params { U, y, ok }
  const solU = p => LK.num(LK.av(LK.inv(p.U), p.y));
  const fil = (p, v, i) => LK.F.val(LK.dot(p.U[i], [v.x0, v.x1, v.x2]));
  XG.figura('lm-atras-u', {
    ini: () => ({ x0: 0, x1: 0, x2: 0 }),
    manijas: () => [0, 1, 2].map(j => ({ k: `x${j}`, min: -3, max: 3, paso: 1, et: `x${sub(j + 1)}` })),
    ok: (v, p) => { const s = solU(p); return v.x0 === s[0] && v.x1 === s[1] && v.x2 === s[2]; },
    sol: p => { const s = solU(p); return { x0: s[0], x1: s[1], x2: s[2] }; },
    texto: p => `$\\mathbf{x} = ${vt(solU(p))}$`,
    alto: () => 300, pie: 'Mueve x₃, luego x₂ y luego x₁.',
    dib(v, K, p, f) {
      let h = LK.mat(K, 30, 8, p.U, { w: 30, h: 20, et: 'U' }) + K.t(146, 46, '·', 'b') + LK.vec(K, 154, 8, [v.x0, v.x1, v.x2].map(x => Math.round(x * 100) / 100), { w: 30, h: 20, cls: () => 'ta' })
        + K.t(212, 46, '=', 'b') + LK.vec(K, 222, 8, p.y, { w: 30, h: 20, cls: () => 'tf' });
      [0, 1, 2].forEach(i => {
        const cx = 66 + i * 104, iz = fil(p, v, i), de = LK.F.val(F(p.y[i])), a = Math.max(-1, Math.min(1, (iz - de) / 6)) * 0.35, dx = 40 * Math.cos(a), dy = 40 * Math.sin(a);
        const L = [cx - dx, 118 + dy], R = [cx + dx, 118 - dy], bien = Math.abs(iz - de) < 1e-9;
        h += K.p([[cx, 118], [cx - 9, 138], [cx + 9, 138]], 'fk') + K.l(...L, ...R, 'lm gr') + K.r(L[0] - 18, L[1] - 18, 36, 14, 'fa', 3) + K.r(R[0] - 18, R[1] - 18, 36, 14, 'fF', 3)
          + K.t(L[0], L[1] - 24, `fila ${i + 1}`, 's ta') + K.t(R[0], R[1] - 24, LK.menos(p.y[i]), 's tf')
          + K.f(f, K.t(cx, 156, `${LK.menos(Math.round(iz * 100) / 100)} ${bien ? '=' : '≠'} ${LK.menos(p.y[i])}`, `s ${bien ? 'to' : 'tf'}`));
      });
      return h;
    },
    lee: (v, p) => `$U\\mathbf{x} = ${vt(LK.av(p.U, [v.x0, v.x1, v.x2]))}$`,
    aviso(v, p) {
      const s = solU(p);
      if (v.x2 !== s[2]) return 'Empieza por abajo: la fila 3 solo tiene a x₃, y su balanza decide cuánto vale.';
      if (v.x1 !== s[1]) return 'Con x₃ ya bien, la fila 2 tiene una sola incógnita más: x₂.';
      return 'Con x₂ y x₃ listos, la fila 1 se nivela con un solo valor de x₁.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------ en movimiento: el multiplicador que borra
  // Una copia de F₁ multiplicada por ℓ baja y se le resta a F₂; con el ℓ justo, bajo el pivote queda 0.
  //   tiro { q, f1, f2 } (el pivote está en la primera columna)
  const lm = t => t.f2[0] / t.f1[0];
  XG.tiros('lm-lanza-multiplicador', {
    perilla: () => ({ et: 'ℓ, el multiplicador', min: 0, max: 6, cara: v => v, lee: v => `ℓ = ${v}` }),
    meta: lm, alto: 196, ms: 1700, pie: 'Fija ℓ y suelta: F₂ ← F₂ − ℓ·F₁.',
    dib(t, v, K, p, f) {
      const o = { w: 46, h: 26 }, y2 = 124;
      let h = LK.mat(K, 96, 24, [t.f1], { ...o, et: 'F₁', col: j => (j === 0 ? 'fhg' : '') }) + K.t(8, 104, 'F₂ ← F₂ − ℓ·F₁', 's tm', 'start');
      if (v == null) return h + LK.mat(K, 96, y2, [t.f2], { ...o, et: 'F₂' });
      const g = Math.min(1, f / 0.6), s = Math.max(0, (f - 0.6) / 0.4), yy = 24 + (y2 - 24) * g;
      const nueva = t.f2.map((x, j) => x - v * t.f1[j] * s);
      h += K.f(1 - s, LK.mat(K, 96, yy, [t.f1.map(x => v * x)], { ...o, cls: () => 'ta' }) + K.t(88, yy + 22, `${v}·F₁`, 's ta', 'end'));
      const fin = f >= 1, bien = v === lm(t);
      return h + LK.mat(K, 96, y2, [nueva.map(x => Math.round(x * 100) / 100)], { ...o, et: 'F₂', cls: (i, j) => (fin && j === 0 ? (bien ? 'to' : 'tf') : '') })
        + K.f(fin ? 1 : 0, K.t(332, 186, bien ? 'cero bajo el pivote' : 'bajo el pivote no quedó 0', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => `Con ℓ = ${v}, bajo el pivote queda ${LK.menos(t.f2[0] - v * t.f1[0])}: tiene que quedar 0.`,
    cuenta: t => `$\\ell = \\tfrac{${t.f2[0]}}{${t.f1[0]}} = ${lm(t)}$: $${t.f2[0]} - ${lm(t)} \\cdot ${t.f1[0]} = 0$`,
  });
})();
;
//#archivo js/games/lin-escena-13.js
// Álgebra Lineal · juegos de la lección lin-13 «Aplicaciones de las matrices» (spec 2026-12-07-curso-algebra-lineal).
// Grafos y su matriz de adyacencia (la flecha que falta, caminos de dos pasos con A²), cadenas de Markov (columnas que suman 1,
// el reparto del año que viene), el modelo de Leslie (la pirámide de edades), el modelo de Leontief (lo que se gasta adentro) y,
// en movimiento, las bicicletas que se reparten entre dos estaciones. Armazones de figura-kit.js; dibujo con LK y XPK.
(() => {
  const r2 = x => Math.round(x * 100) / 100;
  const dec = d => (d / 10).toFixed(1);                     // décimas enteras → «0.3»
  const tx = M => `\\begin{bmatrix} ${M.map(r => r.join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;
  const vt = v => `\\begin{bmatrix} ${v.join(' \\\\ ')} \\end{bmatrix}`;
  const SUB = '₀₁₂₃₄₅', sub = n => SUB[n];

  // ------------------------------------------------------------------------------------------------ grafo dirigido
  // Cuatro nodos en cuadro; a_ij = 1 es una flecha que sale de i y llega a j. Si hay ida y vuelta, las dos se separan un poco.
  const nodos = (x0, y0, s) => [[x0, y0], [x0 + s, y0], [x0 + s, y0 + s], [x0, y0 + s]];
  function arco(K, N, i, j, cls, dobla) {
    const [ax, ay] = N[i], [bx, by] = N[j], L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, R = 15;
    const o = dobla ? 5 : 0, nx = -uy * o, ny = ux * o;
    return LK.flecha(K, ax + ux * R + nx, ay + uy * R + ny, bx - ux * R + nx, by - uy * R + ny, cls);
  }
  function grafo(K, N, A, o = {}) {
    let h = '';
    A.forEach((r, i) => r.forEach((a, j) => {
      if (!a || i === j || (o.sin && o.sin[0] === i && o.sin[1] === j)) return;
      h += arco(K, N, i, j, o.cls ? o.cls(i, j) : 'la', A[j][i] === 1);
    }));
    return h + N.map(([x, y], i) => K.c(x, y, 13, o.nodo ? o.nodo(i) : 'fk') + K.t(x, y + 5, `${i + 1}`, 'b')).join('');
  }
  const cuad = A => LK.num(LK.mul(A, A));

  // ----------------------------------------------------------------------------- la flecha que falta en el dibujo
  // A dice dónde hay rutas; al dibujo le falta una. Se arrastra «de» al nodo donde sale y «a» al nodo donde llega.
  //   v { a, b }   params { A (4×4 de ceros y unos, diagonal 0), falta: [i, j] con a_ij = 1, ok }
  const NF = nodos(44, 46, 112);
  const cerca = (x, y) => { let k = 0; NF.forEach(([a, b], i) => { if (Math.hypot(x - a, y - b) < Math.hypot(x - NF[k][0], y - NF[k][1])) k = i; }); return k; };
  XG.figura('lm-flecha-falta', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: () => [
      { k: 'a', min: 0, max: 3, paso: 1, rot: () => 'de', en: v => [NF[v.a][0] - 16, NF[v.a][1] - 18], de: (x, y) => cerca(x + 16, y + 18) },
      { k: 'b', min: 0, max: 3, paso: 1, rot: () => 'a', en: v => [NF[v.b][0] + 16, NF[v.b][1] + 18], de: (x, y) => cerca(x - 16, y - 18) }],
    ok: (v, p) => v.a === p.falta[0] && v.b === p.falta[1],
    sol: p => ({ a: p.falta[0], b: p.falta[1] }),
    texto: p => `falta la flecha de ${p.falta[0] + 1} a ${p.falta[1] + 1}: $a_{${p.falta[0] + 1}${p.falta[1] + 1}} = 1$`,
    alto: () => 200, pie: 'Arrastra «de» al nodo donde sale y «a» al nodo donde llega.',
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), bien = a === p.falta[0] && b === p.falta[1];
      let h = grafo(K, NF, p.A, { sin: p.falta, nodo: i => (i === a ? 'fhg' : i === b ? 'fho' : 'fk') });
      if (a !== b) h += arco(K, NF, a, b, f >= 1 ? (bien ? 'lo' : 'lf') : 'lg d', p.A[b][a] === 1);
      else h += K.c(NF[a][0], NF[a][1] - 22, 9, 'fA');
      h += LK.mat(K, 196, 30, p.A, { w: 30, h: 26, fila: i => (i === a ? 'fhg' : ''), col: j => (j === b ? 'fho' : ''),
        cls: (i, j) => (i === a && j === b ? 'b' : 's tm') }) + K.t(259, 22, 'A', 's tm');
      return h + K.t(196, 156, 'fila = de dónde sale', 's tg', 'start') + K.t(196, 174, 'columna = a dónde llega', 's to', 'start')
        + K.f(f, K.t(332, 194, bien ? 'el 1 ya tiene su flecha' : 'esa no es la que falta', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `de ${v.a + 1} a ${v.b + 1}: $a_{${v.a + 1}${v.b + 1}} = ${p.A[v.a][v.b]}$`,
    aviso(v, p) {
      const [i, j] = p.falta;
      if (v.a === v.b) return 'La diagonal de A es 0: ningún nodo tiene una flecha hacia sí mismo.';
      if (v.a === j && v.b === i) return `Va al revés: el 1 de la fila ${i + 1}, columna ${j + 1} es una flecha que sale de ${i + 1} y llega a ${j + 1}.`;
      if (p.A[v.a][v.b] === 1) return 'Esa flecha ya está en el dibujo: busca un 1 de A que no tenga su flecha.';
      return `En A, la casilla (${v.a + 1}, ${v.b + 1}) es 0: de ${v.a + 1} a ${v.b + 1} no hay ruta.`;
    },
    bien: p => p.ok || 'Cada 1 de la matriz es una flecha: la fila dice de dónde sale y la columna a dónde llega.',
  });

  // ------------------------------------------------------------------- caminos de dos pasos: las casillas de A²
  // La casilla (i, j) de A² cuenta los caminos de i a j que pasan por un nodo intermedio. Se arrastran tres de ellas.
  //   params { A (4×4), pide: [[i, j] × 3], extra, ok }
  const NC = nodos(36, 40, 96);
  const XS = k => 66 + k * 104;
  XG.rotula('lm-cuenta-caminos', {
    slots: p => p.pide.map((_, k) => ({ x: XS(k), y: 222, w: 90, h: 34 })),
    fichas: p => [...p.pide.map(([i, j]) => `${cuad(p.A)[i][j]}`), ...p.extra], metas: p => p.pide.map(([i, j]) => `${cuad(p.A)[i][j]}`),
    texto: p => `$A^2 = ${tx(cuad(p.A))}$`, alto: () => 250,
    fondo(K, p, f) {
      let h = grafo(K, NC, p.A) + LK.mat(K, 206, 30, p.A, { w: 28, h: 22 }) + K.t(265, 22, 'A', 's tm');
      p.pide.forEach(([i, j], k) => { h += K.t(XS(k), 192, `de ${i + 1} a ${j + 1}`, 's ta'); });
      return h + K.t(8, 176, 'caminos de dos pasos:', 's tm', 'start')
        + K.f(f, K.t(332, 248, 'cada camino pasa por un nodo intermedio', 's to', 'end'));
    },
    aviso(q, p) {
      const m = p.pide.map(([i, j]) => `${cuad(p.A)[i][j]}`), k = m.findIndex((x, n) => q[n][0] !== x), [i, j] = p.pide[k], y = q[k][0];
      if (y === `${p.A[i][j]}`) return `Ese es el número de rutas de UN paso de ${i + 1} a ${j + 1} (la casilla de A). Con dos pasos hay que parar en otro nodo.`;
      return `De ${i + 1} a ${j + 1} en dos pasos: cuenta los nodos k con flecha ${i + 1} → k y flecha k → ${j + 1}.`;
    },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- matriz de transición: cada columna suma 1
  // P en décimas, con dos casillas tapadas; cada columna es un estado que reparte toda su gente. Barras apiladas por columna.
  //   v { a, b } en décimas   params { P (décimas enteras), huecos: [[i, j], [i, j]] en columnas distintas, est: [3 nombres], ok }
  const CF = ['fa', 'fg', 'fo'];
  const llena = (p, v) => p.P.map((r, i) => r.map((x, j) => (p.huecos[0][0] === i && p.huecos[0][1] === j ? v.a : p.huecos[1][0] === i && p.huecos[1][1] === j ? v.b : x)));
  XG.figura('lm-columna-completa', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: p => p.huecos.map(([i, j], n) => ({ k: n ? 'b' : 'a', min: 0, max: 10, paso: 1, et: `casilla (${i + 1}, ${j + 1}), en décimas` })),
    ok: (v, p) => llena(p, v)[0].every((_, j) => llena(p, v).reduce((s, r) => s + r[j], 0) === 10),
    sol: p => ({ a: p.P[p.huecos[0][0]][p.huecos[0][1]], b: p.P[p.huecos[1][0]][p.huecos[1][1]] }),
    texto: p => `$P = ${tx(p.P.map(r => r.map(dec)))}$: cada columna suma 1`,
    alto: () => 214, pie: 'Mueve las dos casillas tapadas.',
    dib(v, K, p, f) {
      const M = llena(p, v);
      const hueco = (i, j) => p.huecos.some(([a, b]) => a === i && b === j);
      let h = LK.mat(K, 64, 40, M.map(r => r.map(dec)), { w: 40, h: 26, cls: (i, j) => (hueco(i, j) ? 'ta' : 's tm') });
      p.est.forEach((e, j) => { h += K.t(64 + 7 + j * 40 + 20, 32, e.slice(0, 3), `s ${['ta', 'tg', 'to'][j]}`); });
      p.est.forEach((e, i) => { h += K.t(58, 40 + 4 + i * 26 + 18, e.slice(0, 3), 's tm', 'end'); });
      h += K.t(8, 150, 'columna = de dónde salen', 's tm', 'start') + K.t(8, 168, 'fila = a dónde llegan', 's tm', 'start');
      const B = 196, U = 130, Y1 = B - U;
      h += K.l(214, Y1, 334, Y1, 'lf d') + K.t(334, Y1 - 6, '1', 's tf', 'end');
      M[0].forEach((_, j) => {
        let acc = 0;
        const x = 222 + j * 38;
        M.forEach((r, i) => { const hh = Math.min(r[j], 12 - acc) * U / 10; if (hh > 0) h += K.r(x, B - acc * U / 10 - hh, 26, hh, CF[i], 2); acc += r[j]; });
        h += K.t(x + 13, 210, p.est[j].slice(0, 3), 's tm');
        h += K.f(f, K.t(x + 13, Math.max(14, B - Math.min(acc, 12) * U / 10 - 6), acc === 10 ? '✓' : dec(acc), `s ${acc === 10 ? 'to' : 'tf'}`));
      });
      return h;
    },
    lee: (v, p) => { const M = llena(p, v); return `columnas: $${M[0].map((_, j) => M.reduce((s, r) => s + r[j], 0) / 10).join(',\\ ')}$`; },
    aviso(v, p) {
      const M = llena(p, v), j = M[0].findIndex((_, c) => M.reduce((s, r) => s + r[c], 0) !== 10), s = M.reduce((t, r) => t + r[j], 0);
      if (M.some(r => r.reduce((t, x) => t + x, 0) === 10)) return `Las que suman 1 son las columnas, no las filas: la columna de ${p.est[j]} suma ${dec(s)}.`;
      return `La columna de ${p.est[j]} suma ${dec(s)}: todo lo que sale de ${p.est[j]} tiene que repartirse completo, y eso es 1.`;
    },
    bien: p => p.ok || 'Cada columna reparte a toda la gente de un estado: sus fracciones suman 1.',
  });

  // ---------------------------------------------------------------------- el reparto del año que viene: P·x
  // Tres ciudades; P (décimas) dice qué fracción de cada una se muda a cada otra. Se arrastra la altura de cada barra de x′.
  //   v { y0, y1, y2 } en miles   params { P (décimas enteras), x: [3], c: [3 nombres], ok }
  const sig = p => p.P.map(r => r.reduce((s, a, j) => s + a * p.x[j], 0) / 10);
  const BF = 196, UF = 7, XF = j => 196 + j * 50;
  XG.figura('lm-flujo-ciudades', {
    ini: p => ({ y0: p.x[0], y1: p.x[1], y2: p.x[2] }),
    manijas: () => [0, 1, 2].map(j => ({ k: `y${j}`, min: 0, max: 20, paso: 1, rot: () => '↕', en: v => [XF(j) + 14, BF - v[`y${j}`] * UF], de: (x, y) => (BF - y) / UF })),
    ok: (v, p) => sig(p).every((y, j) => Math.abs(y - v[`y${j}`]) < 1e-9),
    sol: p => { const s = sig(p); return { y0: s[0], y1: s[1], y2: s[2] }; },
    texto: p => `$P\\mathbf{x} = ${vt(sig(p))}$`,
    alto: () => 214, pie: 'Sube o baja cada barra del año que viene.',
    dib(v, K, p, f) {
      const s = sig(p), y = [v.y0, v.y1, v.y2];
      let h = LK.mat(K, 8, 30, p.P.map(r => r.map(dec)), { w: 34, h: 24 }) + K.t(64, 22, 'P', 's tm')
        + K.t(128, 70, '·', 'b') + LK.vec(K, 136, 30, p.x, { w: 30, h: 24 }) + K.t(157, 22, 'x', 's tm');
      p.c.forEach((c, i) => { h += K.t(8, 136 + i * 18, `${c}: ${p.x[i]} mil hoy`, 's tm', 'start'); });
      h += K.t(8, 196, 'columna j: reparto de j', 's tm', 'start');
      h += K.l(190, BF, 336, BF, 'la');
      y.forEach((yj, j) => {
        const x = XF(j), bien = Math.abs(yj - s[j]) < 1e-9;
        h += K.r(x, BF - yj * UF, 28, Math.max(0.5, yj * UF), ['fa', 'fg', 'fo'][j], 2) + K.t(x + 14, 210, p.c[j].slice(0, 4), 's tm')
          + K.t(x + 14, Math.max(12, BF - yj * UF - 10), `${r2(yj)}`, 's ta');
        h += K.f(f, K.t(x + 34, BF - 4, bien ? '✓' : '✗', `s ${bien ? 'to' : 'tf'}`, 'start'));
      });
      return h + K.t(332, 18, 'el año que viene (miles)', 's tm', 'end');
    },
    lee: (v, p) => `total: $${v.y0} + ${v.y1} + ${v.y2} = ${v.y0 + v.y1 + v.y2}$ mil`,
    aviso(v, p) {
      const s = sig(p), y = [v.y0, v.y1, v.y2], tot = p.x.reduce((a, b) => a + b, 0);
      if (y.every((yj, j) => yj === p.x[j])) return 'Así nadie se habría mudado: cada ciudad recibe de las otras y pierde a quien se va.';
      if (y.reduce((a, b) => a + b, 0) !== tot) return `La gente no aparece ni desaparece: el total tiene que seguir siendo ${tot} mil.`;
      const j = s.findIndex((z, k) => Math.abs(z - y[k]) > 1e-9);
      return `${p.c[j]} recibe de cada ciudad su fracción: la fila ${j + 1} de P por x, casilla por casilla.`;
    },
    bien: p => p.ok || 'Cada ciudad del año que viene es la fila de P por x: lo que se queda más lo que llega.',
  });

  // ------------------------------------------------------------------ la pirámide de edades: el modelo de Leslie
  // Arriba, L y x; abajo, la pirámide de este año y tres lugares para la del año que viene (crías, jóvenes y adultos).
  //   params { L (primera fila: crías por individuo; subdiagonal: fracción que sobrevive), x: [3], g: [3 nombres], ok }
  const lesl = p => p.L.map(r => r2(r.reduce((s, a, j) => s + a * p.x[j], 0)));
  const YL = i => 220 - i * 40;
  XG.rotula('lm-piramide-leslie', {
    slots: () => [0, 1, 2].map(i => ({ x: 286, y: YL(i), w: 78, h: 30 })),
    fichas: p => [...lesl(p).map(String), ...p.extra], metas: p => lesl(p).map(String),
    texto: p => `$L\\mathbf{x} = ${vt(lesl(p))}$`, alto: () => 264,
    fondo(K, p, f) {
      let h = LK.mat(K, 8, 22, p.L.map(r => r.map(String)), { w: 40, h: 22, fila: i => (i === 0 ? 'fhg' : '') }) + K.t(76, 16, 'L', 's tm')
        + K.t(150, 58, '·', 'b') + LK.vec(K, 158, 22, p.x, { w: 32, h: 22 }) + K.t(181, 16, 'x', 's tm');
      h += K.t(332, 30, 'fila 1: crías', 's tg', 'end') + K.t(332, 48, 'abajo: sobreviven', 's tm', 'end') + K.t(332, 66, 'y pasan de grupo', 's tm', 'end');
      const mx = Math.max(...p.x, ...lesl(p));
      p.x.forEach((xi, i) => {
        const w = 56 * xi / mx;
        h += K.r(92 - w, YL(i) - 12, 2 * w, 24, ['fg', 'fa', 'fo'][i], 3) + K.t(92, YL(i) + 5, `${xi}`, 's b')
          + K.t(198, YL(i) + 5, p.g[i], 's tm');
      });
      h += K.t(92, 112, 'este año', 's tm') + K.t(286, 172 - 80, 'el año que viene', 's tm');
      for (let i = 1; i < 3; i++) h += LK.flecha(K, 150, YL(i - 1) - 4, 150, YL(i) + 12, 'lm');
      return h + K.f(f, K.t(8, 256, 'la fila 1 da las crías; los demás avanzan de grupo', 's to', 'start'));
    },
    aviso(q, p) {
      const m = lesl(p).map(String), k = m.findIndex((x, n) => q[n][0] !== x), y = q[k][0];
      if (y === String(p.x[k])) return `Ese es el número de ${p.g[k]} de este año: el año que viene ese grupo se arma con lo que llega.`;
      if (k === 0) return 'Las crías del año que viene son los nacimientos: la fila 1 de L por x suma lo que aporta cada grupo.';
      return `Los ${p.g[k]} del año que viene son los ${p.g[k - 1]} de hoy que sobreviven: ${p.L[k][k - 1]} de ${p.x[k - 1]}.`;
    },
    bien: p => p.ok,
  });

  // -------------------------------------------------------------------- economía de dos sectores (Leontief)
  // Cada sector gasta parte de lo que producen los dos (C·x); lo que sobra (x − Cx) tiene que cubrir la demanda de afuera d.
  //   v { x0, x1 }   params { C (2×2, décimas como números), d: [2], s: [2 nombres], ok }
  const usa = (p, x) => p.C.map(r => r[0] * x[0] + r[1] * x[1]);
  const ecoSol = p => { const D = (1 - p.C[0][0]) * (1 - p.C[1][1]) - p.C[0][1] * p.C[1][0];
    return { x0: r2(((1 - p.C[1][1]) * p.d[0] + p.C[0][1] * p.d[1]) / D), x1: r2((p.C[1][0] * p.d[0] + (1 - p.C[0][0]) * p.d[1]) / D) }; };
  const UE = 2.2, XE = 92, YE = i => 70 + i * 74;
  XG.figura('lm-economia-dos', {
    ini: () => ({ x0: 30, x1: 30 }),
    manijas: p => p.s.map((s, i) => ({ k: `x${i}`, min: 0, max: 100, paso: 5, et: `x${sub(i + 1)}: producción de ${s}` })),
    ok: (v, p) => { const x = [v.x0, v.x1], c = usa(p, x); return c.every((ci, i) => Math.abs(x[i] - ci - p.d[i]) < 1e-9); },
    sol: p => ecoSol(p),
    texto: p => { const s = ecoSol(p); return `$\\mathbf{x} = (I - C)^{-1}\\mathbf{d} = (${s.x0}, ${s.x1})$`; },
    alto: () => 226, pie: 'Mueve la producción de cada sector.',
    dib(v, K, p, f) {
      const x = [v.x0, v.x1], c = usa(p, x);
      let h = LK.mat(K, 8, 14, p.C.map(r => r.map(String)), { w: 34, h: 20 }) + K.t(96, 32, 'C', 's tm') + K.t(332, 18, 'gastado adentro', 's ta', 'end')
        + K.t(332, 34, 'sobra para afuera', 's tg', 'end');
      p.s.forEach((s, i) => {
        const y = YE(i), sobra = x[i] - c[i], bien = Math.abs(sobra - p.d[i]) < 1e-9;
        h += K.t(XE - 6, y + 13, s, 's tm', 'end') + K.r(XE, y, Math.max(0.5, c[i] * UE), 18, 'fa', 2)
          + K.r(XE + c[i] * UE, y, Math.max(0.5, Math.max(0, sobra) * UE), 18, 'fg', 2) + K.t(XE + x[i] * UE + 4, y + 13, `${x[i]}`, 's ta', 'start');
        h += K.t(XE - 6, y + 39, 'pedido', 's tm', 'end') + K.r(XE, y + 26, p.d[i] * UE, 16, 'fo', 2) + K.t(XE + p.d[i] * UE + 4, y + 39, `${p.d[i]}`, 's to', 'start');
        h += K.f(f, K.t(332, y + 39, bien ? '✓' : '✗', `s ${bien ? 'to' : 'tf'}`, 'end'));
      });
      return h + K.t(8, 220, 'lo que sobra de cada sector tiene que igualar su pedido', 's tm', 'start');
    },
    lee: (v, p) => { const x = [v.x0, v.x1], c = usa(p, x); return `sobra: $(${r2(x[0] - c[0])}, ${r2(x[1] - c[1])})$`; },
    aviso(v, p) {
      const x = [v.x0, v.x1], c = usa(p, x);
      if (x[0] === p.d[0] && x[1] === p.d[1]) return 'Si se produce justo lo que pide afuera, no queda nada para lo que gastan los propios sectores.';
      const i = c.findIndex((ci, k) => Math.abs(x[k] - ci - p.d[k]) > 1e-9);
      return `${p.s[i]}: de ${x[i]} se gastan ${r2(c[i])} adentro y sobran ${r2(x[i] - c[i])}; el pedido de afuera es ${p.d[i]}.`;
    },
    bien: p => p.ok || 'Producción menos lo que se gasta adentro es igual a la demanda: (I − C)x = d.',
  });

  // ------------------------------------------------------ en movimiento: las bicicletas entre dos estaciones
  // P (décimas) dice qué fracción de las bicis de cada estación amanece en cada una. Se fija cuántas habrá en A y se suelta.
  //   tiro { q, P (2×2 en décimas), x: [2] }
  const bA = t => (t.P[0][0] * t.x[0] + t.P[0][1] * t.x[1]) / 10;
  const EA = [86, 120], EB = [254, 120];
  XG.tiros('lm-lanza-bicis', {
    perilla: () => ({ et: 'bicis en A mañana', min: 0, max: 20, cara: v => v, lee: v => `A: ${v} bicis` }),
    meta: t => bA(t), alto: 196, ms: 1900, pie: 'Fija cuántas bicis amanecen en A y suelta.',
    dib(t, v, K, p, f) {
      const est = ([x, y], nm, n, cls) => K.r(x - 40, y - 20, 80, 40, cls, 8) + K.t(x, y - 28, nm, 's tm') + K.t(x, y + 6, `${n}`, 'b');
      const P = t.P.map(r => r.map(dec));
      let h = LK.flecha(K, 128, 104, 212, 104, 'lm') + K.t(170, 96, P[1][0], 's tm') + LK.flecha(K, 212, 138, 128, 138, 'lm') + K.t(170, 156, P[0][1], 's tm')
        + K.t(EA[0], 176, `se queda ${P[0][0]}`, 's ta') + K.t(EB[0], 176, `se queda ${P[1][1]}`, 's ta');
      if (v == null) return h + est(EA, 'A', t.x[0], 'fk') + est(EB, 'B', t.x[1], 'fk');
      const a = t.x[0] + (bA(t) - t.x[0]) * f, b = t.x[1] - (bA(t) - t.x[0]) * f, fin = f >= 1, bien = v === bA(t);
      h += est(EA, 'A', Math.round(a), fin ? (bien ? 'fO' : 'fF') : 'fk') + est(EB, 'B', Math.round(b), 'fk');
      for (let k = 0; k < 5; k++) { const s = (f * 5 + k / 5) % 1; h += K.f(fin ? 0 : 1, K.c(128 + 84 * s, 104 - 6, 3, 'fA') + K.c(212 - 84 * s, 138 + 6, 3, 'fG')); }
      return h + K.t(EA[0], 34, `apostaste ${v}`, 's ta') + K.f(fin ? 1 : 0, K.t(332, 190, bien ? 'justo las que amanecen en A' : 'en A amanecen otras', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => `Con ${v} no cuadra: en A amanecen las ${t.P[0][0] / 10} de sus ${t.x[0]} más las ${t.P[0][1] / 10} de las ${t.x[1]} de B.`,
    cuenta: t => `$x_A = ${dec(t.P[0][0])} \\cdot ${t.x[0]} + ${dec(t.P[0][1])} \\cdot ${t.x[1]} = ${bA(t)}$`,
  });
})();
;
//#archivo js/games/lin-escena-14.js
// Álgebra Lineal · juegos de la lección lin-14 «Determinante por cofactores» (spec 2026-12-07-curso-algebra-lineal). El 2 × 2 es
// un área con signo; el 3 × 3 y el 4 × 4 se desarrollan por cofactores (por la fila o columna con más ceros) o con Sarrus; en una
// triangular basta la diagonal. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros), dibujados con el kit LK.
(() => {
  const sg = n => LK.menos(n);
  const dv = A => LK.F.val(LK.det(A));
  const menor = (A, i, j) => A.filter((_, r) => r !== i).map(r => r.filter((_, c) => c !== j));
  const cof = (A, i, j) => ((i + j) % 2 ? -1 : 1) * dv(menor(A, i, j));
  const SUB = ['₁', '₂', '₃', '₄'];
  const ij = (i, j) => `${SUB[i]}${SUB[j]}`;
  const par = n => (n < 0 ? `(${sg(n)})` : `${n}`);
  const pt = n => (n < 0 ? `(${n})` : `${n}`);   // para TeX
  const mtex = A => `\\begin{bmatrix} ${A.map(r => r.join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;

  // ------------------------------------------------------------------- 2 × 2: el área con signo del paralelogramo
  // u fijo; se arrastra la punta de v hasta que det[u v] valga meta.  v { vx, vy }
  //   params { u, meta, ini, sol, mira, trampa, ok }
  const PA = LK.plano({ x0: -5, x1: 5, y0: -4, y1: 4 }, 170, 120, 22);
  const d2 = (p, v) => p.u[0] * v.vy - p.u[1] * v.vx;
  XG.figura('ld-area-signo', {
    ini: p => ({ vx: p.ini[0], vy: p.ini[1] }),
    manijas: () => [{ k: ['vx', 'vy'], min: [-5, -4], max: [5, 4], paso: 1, rot: () => 'v', en: v => [PA.X(v.vx), PA.Y(v.vy)], de: (x, y) => [(x - PA.ox) / PA.u, (PA.oy - y) / PA.u] }],
    ok: (v, p) => d2(p, v) === p.meta,
    sol: p => ({ vx: p.sol[0], vy: p.sol[1] }),
    texto: p => `por ejemplo $\\mathbf{v} = (${p.sol[0]}, ${p.sol[1]})$: $\\det = ${p.u[0]} \\cdot ${pt(p.sol[1])} - ${p.u[1]} \\cdot ${pt(p.sol[0])} = ${p.meta}$`,
    alto: () => 240, pie: 'Arrastra la punta de v.',
    dib(v, K, p, f) {
      const [a, b] = p.u, d = d2(p, v), O = [PA.X(0), PA.Y(0)], U = [PA.X(a), PA.Y(b)], V = [PA.X(v.vx), PA.Y(v.vy)], S = [PA.X(a + v.vx), PA.Y(b + v.vy)];
      let h = LK.rejilla(K, PA) + K.p([O, U, S, V], 'fh');
      h += K.f(f, K.p([O, U, S, V], d < 0 ? 'fhg' : d > 0 ? 'fho' : 'fh'));
      h += LK.flecha(K, O[0], O[1], U[0], U[1], 'la', 'u') + (v.vx || v.vy ? LK.flecha(K, O[0], O[1], V[0], V[1], 'lg') : '');
      h += K.t(8, 16, `u = (${sg(a)}, ${sg(b)})`, 's ta', 'start') + K.t(332, 16, `meta: det[u v] = ${sg(p.meta)}`, 's tm', 'end');
      const giro = d > 0 ? 'de u a v se gira contra el reloj: +' : d < 0 ? 'de u a v se gira con el reloj: −' : 'u y v en una recta: área 0';
      return h + K.f(f, K.t(170, 228, `det = ${a}·${par(v.vy)} − ${b}·${par(v.vx)} = ${sg(d)}   (${giro})`, `s ${d === p.meta ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$\\det\\begin{bmatrix} ${p.u[0]} & ${v.vx} \\\\ ${p.u[1]} & ${v.vy} \\end{bmatrix} = ${p.u[0]} \\cdot ${pt(v.vy)} - ${p.u[1]} \\cdot ${pt(v.vx)} = ${d2(p, v)}$`,
    aviso: (v, p) => { const d = d2(p, v); return d === -p.meta ? p.trampa : `${p.mira} Con ese v el determinante vale ${sg(d)}.`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- menor y cofactor: la cruz sobre una entrada
  // Se mueve la cruz (tacha la fila y la columna de una entrada) hasta la entrada cuyo cofactor vale meta.  v { i, j }
  //   params { A (3 × 3), meta, ini: [i, j], mira, trampa, ok }
  const MW = 50, MH = 36, MX = 16, MY = 36;
  const cx = j => MX + 7 + j * MW + MW / 2, cy = i => MY + 4 + i * MH + MH / 2;
  const sol2 = p => { for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (cof(p.A, i, j) === p.meta) return { i, j }; return null; };
  XG.figura('ld-cruz-menor', {
    ini: p => ({ i: p.ini[0], j: p.ini[1] }),
    manijas: () => [{ k: ['i', 'j'], min: [0, 0], max: [2, 2], paso: 1, rot: () => '✕', en: v => [cx(v.j), cy(v.i)], de: (x, y) => [(y - cy(0)) / MH, (x - cx(0)) / MW] }],
    ok: (v, p) => cof(p.A, v.i, v.j) === p.meta,
    sol: p => sol2(p),
    texto: p => { const s = sol2(p); return `la entrada $a_{${s.i + 1}${s.j + 1}}$: $C_{${s.i + 1}${s.j + 1}} = (-1)^{${s.i + s.j + 2}} M_{${s.i + 1}${s.j + 1}} = ${p.meta}$`; },
    alto: () => 196, pie: 'Arrastra la cruz a una entrada: tacha su fila y su columna.',
    dib(v, K, p, f) {
      const { i, j } = v, M = menor(p.A, i, j), m = dv(M), s = (i + j) % 2 ? -1 : 1, c = s * m;
      let h = K.t(8, 18, `busca la entrada con C = ${sg(p.meta)}`, 's tm', 'start');
      h += LK.mat(K, MX, MY, p.A, { w: MW, h: MH, fila: r => (r === i ? 'fhg' : ''), col: q => (q === j ? 'fhg' : ''), cls: (r, q) => (r === i || q === j ? 'tm' : 'ta') });
      h += K.l(MX + 8, cy(i), MX + 7 + 3 * MW + 6, cy(i), 'lm') + K.l(cx(j), MY + 6, cx(j), MY + 3 * MH + 2, 'lm');
      h += K.t(214, 50, `menor M${ij(i, j)}:`, 's tm', 'start') + LK.mat(K, 218, 60, M, { w: 34, h: 26 });
      h += K.f(f, K.t(214, 146, `M${ij(i, j)} = ${sg(m)}`, 's', 'start') + K.t(214, 164, `signo (−1)^${i + j + 2} = ${s > 0 ? '+' : '−'}`, 's', 'start')
        + K.t(214, 182, `C${ij(i, j)} = ${sg(c)}`, `s ${c === p.meta ? 'to' : 'tf'}`, 'start'));
      // el tablero de signos, al comprobar
      const fila = r => [0, 1, 2].map(q => ((r + q) % 2 ? '−' : '+')).join(' ');
      return h + K.f(f, K.t(MX + 4, 176,`signos: ${fila(0)} / ${fila(1)} / ${fila(2)}`, 's tm', 'start'));
    },
    lee: (v, p) => { const m = dv(menor(p.A, v.i, v.j)), s = (v.i + v.j) % 2 ? -1 : 1; return `$C_{${v.i + 1}${v.j + 1}} = (-1)^{${v.i + v.j + 2}} \\cdot ${pt(m)} = ${s * m}$`; },
    aviso: (v, p) => { const m = dv(menor(p.A, v.i, v.j)); return m === p.meta ? p.trampa : `${p.mira} El cofactor de esa entrada es ${sg(cof(p.A, v.i, v.j))}.`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- desarrollo por la fila que tiene un cero
  // A 3 × 3 con un cero en la fila f; se arrastran los dos cofactores que hacen falta y el determinante.
  //   params { A, f (fila, 0-index), metas: [C de la 1.ª entrada no nula, C de la otra, det], fichas, mira, trampas, ok }
  const yR = k => 44 + k * 60;
  const noCero = p => [0, 1, 2].filter(j => p.A[p.f][j] !== 0);
  XG.rotula('ld-expande-fila', {
    slots: () => [0, 1, 2].map(k => ({ x: 290, y: yR(k), w: 74, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 200,
    texto: p => { const [a, b] = noCero(p); return `$C_{${p.f + 1}${a + 1}} = ${p.metas[0]}$, $C_{${p.f + 1}${b + 1}} = ${p.metas[1]}$ y $\\det = ${p.metas[2]}$`.replace(/−/g, '-'); },
    fondo(K, p, f) {
      const r = p.A[p.f], [a, b] = noCero(p), I = p.f;
      let h = LK.mat(K, 10, 26, p.A, { w: 36, h: 28, fila: i => (i === I ? 'fhg' : ''), cls: (i, j) => (i === I ? 'ta' : '') });
      h += K.t(10, 16, `por la fila ${I + 1}, que tiene un cero`, 's tm', 'start');
      h += K.t(10, 150, `det = ${r.map((x, j) => `${par(x)}·C${ij(I, j)}`).join(' + ')}`, 's', 'start');
      h += [`C${ij(I, a)} =`, `C${ij(I, b)} =`, 'det ='].map((t, k) => K.t(246, yR(k) + 5, t, 'ta', 'end')).join('');
      const ca = cof(p.A, I, a), cb = cof(p.A, I, b);
      return h + K.f(f, K.t(10, 172, `${par(r[a])}·${par(ca)} + ${par(r[b])}·${par(cb)} = ${sg(r[a] * ca + r[b] * cb)}`, 's to', 'start')
        + K.t(10, 190, 'la entrada 0 no aporta: su cofactor ni se calcula', 's tm', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- 4 × 4: la línea con más ceros
  // Se elige la fila o columna por donde desarrollar: un punto a la izquierda de cada fila y encima de cada columna.  v { k }
  //   k = 0…3 filas, 4…7 columnas.  params { A (4 × 4), ini, mira, ok }
  const QW = 36, QH = 28, QX = 96, QY = 48;
  const lugar = k => (k < 4 ? [QX - 18, QY + 4 + k * QH + QH / 2] : [QX + 7 + (k - 4) * QW + QW / 2, QY - 16]);
  const linea = (A, k) => (k < 4 ? A[k] : A.map(r => r[k - 4]));
  const ceros = (A, k) => linea(A, k).filter(x => x === 0).length;
  const mejor = A => { let b = 0; for (let k = 1; k < 8; k++) if (ceros(A, k) > ceros(A, b)) b = k; return b; };
  const nomL = k => (k < 4 ? `fila ${k + 1}` : `columna ${k - 3}`);
  XG.figura('ld-mejor-linea', {
    ini: p => ({ k: p.ini }),
    manijas: () => [{ k: 'k', min: 0, max: 7, paso: 1, rot: v => (v.k < 4 ? 'F' : 'C'),
      en: v => lugar(Math.round(v.k)), de: (x, y) => { let b = 0, dm = 1e9; for (let k = 0; k < 8; k++) { const [a, c] = lugar(k), e = Math.hypot(a - x, c - y); if (e < dm) { dm = e; b = k; } } return b; } }],
    ok: (v, p) => v.k === mejor(p.A),
    sol: p => ({ k: mejor(p.A) }),
    texto: p => `la ${nomL(mejor(p.A))}, con ${ceros(p.A, mejor(p.A))} ceros: $\\det = ${dv(p.A)}$`,
    alto: () => 232, pie: 'Arrastra el punto a una fila (F) o a una columna (C).',
    dib(v, K, p, f) {
      const k = Math.round(v.k), z = ceros(p.A, k), n = 4 - z;
      let h = LK.mat(K, QX, QY, p.A, { w: QW, h: QH, fila: i => (k === i ? 'fh' : ''), col: j => (k === j + 4 ? 'fh' : ''),
        cls: (i, j) => ((k < 4 ? i === k : j === k - 4) ? (p.A[i][j] === 0 ? 'to' : 'ta') : '') });
      for (let q = 0; q < 8; q++) if (q !== k) { const [a, c] = lugar(q); h += K.c(a, c, 3, 'fM'); }
      h += K.t(8, 16, 'elige por dónde desarrollar', 's tm', 'start');
      const best = mejor(p.A), b = ceros(p.A, best);
      return h + K.f(f, K.t(8, 190, `${nomL(k)}: ${z} ceros → ${n} cofactor${n === 1 ? '' : 'es'} 3×3`, `s ${k === best ? 'to' : 'tf'}`, 'start')
        + K.t(8, 210, `la mejor: ${nomL(best)} (${4 - b} cofactor${4 - b === 1 ? '' : 'es'}); det = ${sg(dv(p.A))}`, 's tm', 'start'));
    },
    lee: (v, p) => { const k = Math.round(v.k), z = ceros(p.A, k); return `Por la ${nomL(k)} hay ${z} ceros: quedan $${4 - z}$ cofactores de $3 \\times 3$`; },
    aviso: (v, p) => `${p.mira} La ${nomL(Math.round(v.k))} tiene ${ceros(p.A, Math.round(v.k))} ceros: deja ${4 - ceros(p.A, Math.round(v.k))} cofactores por calcular.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- Sarrus: tres diagonales bajan, tres suben
  //   params { A (3 × 3), metas: [suma que baja, suma que sube, det], fichas, mira, trampas, ok }
  const SW = 32, SH = 28, SX = 12, SY = 30;
  const sx = j => SX + 7 + j * SW + SW / 2, sy = i => SY + 4 + i * SH + SH / 2;
  const baja = A => [0, 1, 2].map(k => A[0][k] * A[1][(k + 1) % 3] * A[2][(k + 2) % 3]);
  const sube = A => [0, 1, 2].map(k => A[2][k] * A[1][(k + 1) % 3] * A[0][(k + 2) % 3]);
  const suma = a => a.reduce((s, x) => s + x, 0);
  XG.rotula('ld-sarrus', {
    slots: () => [0, 1, 2].map(k => ({ x: 290, y: yR(k), w: 74, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 200,
    texto: p => `bajan $${suma(baja(p.A))}$, suben $${suma(sube(p.A))}$, $\\det = ${dv(p.A)}$`,
    fondo(K, p, f) {
      let h = LK.mat(K, SX, SY, p.A, { w: SW, h: SH });
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) h += K.t(SX + 14 + (3 + j) * SW + SW / 2 + 4, sy(i) + 5, sg(p.A[i][j]), 'tm');
      const X = j => (j < 3 ? sx(j) : SX + 14 + j * SW + SW / 2 + 4);
      for (let k = 0; k < 3; k++) {
        h += K.l(X(k) - 9, sy(0) - 9, X(k + 2) + 9, sy(2) + 9, 'lo');
        h += K.l(X(k) - 9, sy(2) + 9, X(k + 2) + 9, sy(0) - 9, 'lf d');
      }
      h += K.t(SX, 16, 'se copian las dos primeras columnas', 's tm', 'start');
      h += ['bajan (+):', 'suben (−):', 'det ='].map((t, k) => K.t(248, yR(k) + 5, t, 's', 'end')).join('');
      const B = baja(p.A), S = sube(p.A);
      return h + K.f(f, K.t(SX, 150, `bajan: ${B.map(sg).join(' + ')} = ${sg(suma(B))}`, 's to', 'start')
        + K.t(SX, 170, `suben: ${S.map(sg).join(' + ')} = ${sg(suma(S))}`, 's tf', 'start')
        + K.t(SX, 190, `det = ${sg(suma(B))} − ${par(suma(S))} = ${sg(dv(p.A))}`, 's', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- triangular: solo la diagonal
  // Matriz triangular 4 × 4 con una entrada k en la diagonal; se elige k para que el determinante valga meta.  v { k }
  //   params { A (con null donde va k), pos, meta, k, k0, mira, trampa, ok }
  const pon = (p, k) => p.A.map((r, i) => r.map((x, j) => (i === p.pos && j === p.pos ? k : x)));
  XG.figura('ld-diagonal-falta', {
    ini: p => ({ k: p.k0 }),
    manijas: () => [{ k: 'k', min: -6, max: 6, paso: 1, et: 'k, la entrada que falta en la diagonal' }],
    ok: (v, p) => dv(pon(p, v.k)) === p.meta,
    sol: p => ({ k: p.k }),
    texto: p => `$k = ${p.k}$: $${pon(p, p.k).map((r, i) => pt(r[i])).join(' \\cdot ')} = ${p.meta}$`,
    alto: () => 228,
    dib(v, K, p, f) {
      const k = Math.round(v.k), A = pon(p, k), d = dv(A);
      let h = K.t(8, 16, `meta: det = ${sg(p.meta)}`, 's tm', 'start') + K.t(332, 16, 'triangular: abajo, solo ceros', 's tm', 'end');
      h += LK.mat(K, 84, 28, A.map((r, i) => r.map((x, j) => (i === p.pos && j === p.pos ? `k=${sg(k)}` : x))), { w: 40, h: 26,
        cls: (i, j) => (i === j ? (i === p.pos ? 'tf' : 'ta') : i > j ? 'tm' : '') });
      for (let i = 0; i < 4; i++) h += K.r(84 + 7 + i * 40 + 3, 28 + 4 + i * 26 + 2, 34, 22, 'fh', 4);
      return h + K.f(f, K.t(170, 160, `${A.map((r, i) => par(r[i])).join(' · ')} = ${sg(d)}`, `s ${d === p.meta ? 'to' : 'tf'}`));
    },
    lee: (v, p) => { const A = pon(p, v.k); return `$\\det = ${A.map((r, i) => pt(r[i])).join(' \\cdot ')} = ${dv(A)}$`; },
    aviso: (v, p) => (dv(pon(p, v.k)) === -p.meta ? p.trampa : `${p.mira} Con k = ${sg(v.k)} el producto de la diagonal da ${sg(dv(pon(p, v.k)))}.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- el parámetro k dentro de un 3 × 3
  // A tiene una entrada k fuera de la diagonal; se elige k para que det A valga meta. Desarrollo por la fila 1.  v { k }
  //   params { A (con 'k' en pos), pos: [i, j], meta, k, k0, mira, trampa, ok }
  const ponK = (p, k) => p.A.map((r, i) => r.map((x, j) => (i === p.pos[0] && j === p.pos[1] ? k : x)));
  XG.figura('ld-k-del-det', {
    ini: p => ({ k: p.k0 }),
    manijas: () => [{ k: 'k', min: -6, max: 6, paso: 1, et: 'k' }],
    ok: (v, p) => dv(ponK(p, v.k)) === p.meta,
    sol: p => ({ k: p.k }),
    texto: p => `$k = ${p.k}$: $\\det ${mtex(ponK(p, p.k))} = ${p.meta}$`,
    alto: () => 220,
    dib(v, K, p, f) {
      const k = Math.round(v.k), A = ponK(p, k), [pi, pj] = p.pos;
      let h = K.t(8, 16, `meta: det A = ${sg(p.meta)}`, 's tm', 'start');
      h += LK.mat(K, 20, 28, A.map((r, i) => r.map((x, j) => (i === pi && j === pj ? 'k' : x))), { w: 40, h: 30, fila: i => (i === pi ? 'fh' : ''), cls: (i, j) => (i === pi && j === pj ? 'tf' : '') });
      const t = A[pi].map((x, j) => `${j ? ((pi + j) % 2 ? ' − ' : ' + ') : (pi % 2 ? '−' : '')}${j === pj ? 'k' : par(x)}·M${ij(pi, j)}`).join('');
      h += K.t(170, 140, `det = ${t}`, 's');
      h += K.t(170, 160, `con k = ${sg(k)}`, 's ta');
      const ms = [0, 1, 2].map(j => dv(menor(A, pi, j)));
      return h + K.f(f, K.t(160, 44, `M${ij(pi, 0)} = ${sg(ms[0])}`, 's', 'start') + K.t(160, 64, `M${ij(pi, 1)} = ${sg(ms[1])}`, 's', 'start') + K.t(160, 84, `M${ij(pi, 2)} = ${sg(ms[2])}`, 's', 'start')
        + K.t(160, 108, `det = ${sg(dv(A))}`, `s ${dv(A) === p.meta ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$\\det ${mtex(ponK(p, v.k))} = ${dv(ponK(p, v.k))}$`,
    aviso: (v, p) => (v.k === p.trampaK ? p.trampa : `${p.mira} Con k = ${sg(v.k)} el determinante vale ${sg(dv(ponK(p, v.k)))}.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: la rejilla se estira y el área cuenta
  // Cada tiro trae una matriz 2 × 2; se fija su determinante y al soltar el cuadrado unidad se deforma en el paralelogramo.
  //   tiro { q, A, et }
  const PT = LK.plano({ x0: -3, x1: 6, y0: -2, y1: 5 }, 100, 160, 22);
  XG.tiros('ld-malla-area', {
    perilla: t => ({ et: t.et || 'det A', min: -12, max: 12, cara: v => sg(v), lee: v => `det = ${sg(v)}` }),
    meta: t => dv(t.A), alto: 226, ms: 1600, pie: 'Fija el determinante y suelta.',
    dib(t, v, K, p, f) {
      const A = t.A, d = dv(A);
      let h = LK.rejilla(K, PT, { sin: true }) + LK.mat(K, 246, 40, A, { w: 30, h: 26, et: '' }) + K.t(246, 30, 'A =', 's tm', 'start');
      if (v == null) return h + LK.malla(K, PT, A, { t: 0, n: 4, op: 0.3 }) + K.t(250, 140, 'el cuadrado', 's tm', 'start') + K.t(250, 156, 'unidad, área 1', 's tm', 'start');
      const g = Math.min(1, f * 1.4);
      h += LK.malla(K, PT, A, { t: g, n: 4, op: 0.3 });
      const bien = v === d;
      return h + K.t(250, 140, `tú: ${sg(v)}`, 's ta', 'start') + K.f(f * 3 - 2, K.t(250, 160, `área ${Math.abs(d)}`, 's', 'start')
        + K.t(250, 180, d > 0 ? 'mismo giro: +' : d < 0 ? 'giro al revés: −' : 'aplastado: 0', 's', 'start') + K.t(250, 200, `det = ${sg(d)}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    falla: (t, v) => { const d = dv(t.A); return v === -d ? `El área es ${Math.abs(d)}, pero el signo no: mira si e₁ y e₂ quedan con el giro al revés.` : `Con ${sg(v)} no cuadra: el paralelogramo de las columnas mide otra cosa. Cruza ad − bc.`; },
    cuenta: t => { const [[a, b], [c, d]] = t.A; return `$\\det = ${a} \\cdot ${pt(d)} - ${pt(b)} \\cdot ${pt(c)} = ${dv(t.A)}$`; },
  });
})();
;
//#archivo js/games/lin-escena-15.js
// Álgebra Lineal · juegos de la lección lin-15 «Propiedades del determinante» (spec 2026-12-07-curso-algebra-lineal). El
// determinante mide cuánto se estira el área o el volumen: si las columnas quedan en una recta (o en un plano) vale cero y la
// matriz no tiene inversa; cada operación de fila lo cambia de una forma fija; y en un producto los determinantes se multiplican,
// pero en una suma no se suman. Armazones de figura-kit.js, dibujados con el kit LK.
(() => {
  const sg = n => LK.menos(n);
  const dv = A => LK.F.val(LK.det(A));
  const par = n => (n < 0 ? `(${sg(n)})` : `${n}`);
  const pt = n => (n < 0 ? `(${n})` : `${n}`);
  const aviso = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };

  // ------------------------------------------------------------------- det = 0: el paralelogramo se aplasta
  // Primera columna u fija; la segunda es (wx, k) y su punta sube y baja. Se busca el k que hace A no invertible.  v { k }
  //   params { u, wx, k, k0, mira, ok }
  const PP = LK.plano({ x0: -1, x1: 6, y0: -3, y1: 4 }, 60, 134, 26);
  const dA = (p, k) => p.u[0] * k - p.u[1] * p.wx;
  XG.figura('ld-aplasta-columna', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: -3, max: 4, paso: 1, rot: () => 'w', en: v => [PP.X(p.wx), PP.Y(v.k)], de: (x, y) => (PP.oy - y) / PP.u }],
    ok: (v, p) => dA(p, v.k) === 0,
    sol: p => ({ k: p.k }),
    texto: p => `$k = ${p.k}$: las columnas $(${p.u.join(', ')})$ y $(${p.wx}, ${p.k})$ son paralelas y $\\det A = 0$`,
    alto: () => 236, pie: 'Arrastra la punta de la segunda columna, w.',
    dib(v, K, p, f) {
      const k = Math.round(v.k), [a, b] = p.u, M = [[a, p.wx], [b, k]], d = dA(p, k), O = [PP.X(0), PP.Y(0)], U = [PP.X(a), PP.Y(b)], W = [PP.X(p.wx), PP.Y(k)], S = [PP.X(a + p.wx), PP.Y(b + k)];
      let h = LK.rejilla(K, PP, { sin: true }) + LK.malla(K, PP, M, { n: 3, op: 0.22, sinBase: true, sinCuadro: true });
      h += K.p([O, U, S, W], 'fh') + LK.flecha(K, O[0], O[1], U[0], U[1], 'la', 'u') + LK.flecha(K, O[0], O[1], W[0], W[1], 'lg');
      h += LK.mat(K, 244, 30, M, { w: 32, h: 26, col: j => (j === 1 ? 'fhg' : ''), et: 'A =' });
      h += K.t(240, 112, 'la rejilla de fondo', 's tm', 'start') + K.t(240, 128, 'es la imagen de A', 's tm', 'start');
      return h + K.f(f, K.t(240, 160, `det = ${a}·${par(k)} − ${b}·${p.wx}`, 's', 'start') + K.t(240, 178, `= ${sg(d)}`, `s ${d === 0 ? 'to' : 'tf'}`, 'start')
        + K.t(240, 200, d === 0 ? 'cae en una recta:' : 'cubre el plano:', 's tm', 'start') + K.t(240, 216, d === 0 ? 'A no tiene inversa' : 'A es invertible', 's tm', 'start'));
    },
    lee: (v, p) => `$\\det\\begin{bmatrix} ${p.u[0]} & ${p.wx} \\\\ ${p.u[1]} & ${v.k} \\end{bmatrix} = ${p.u[0]} \\cdot ${pt(v.k)} - ${p.u[1]} \\cdot ${p.wx} = ${dA(p, v.k)}$`,
    aviso: (v, p) => `${p.mira} Con k = ${sg(v.k)} el paralelogramo todavía tiene área ${Math.abs(dA(p, v.k))}.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- cada operación de fila, su efecto
  //   params { A, ops: [texto de cada operación], metas, fichas, reglas: [lo que hace cada una], mira, trampas, ok }
  const yO = k => 46 + k * 62;
  XG.rotula('ld-tres-operaciones', {
    slots: () => [0, 1, 2].map(k => ({ x: 292, y: yO(k), w: 70, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => p.metas.map((m, k) => `${p.ops[k]}: $${m.replace('−', '-')}$`).join('; '),
    fondo(K, p, f) {
      let h = LK.mat(K, 12, 30, p.A, { w: 30, h: 26 }) + K.t(12, 18, 'la matriz A', 's tm', 'start') + K.t(12, 140, `det A = ${sg(dv(p.A))}`, 'ta', 'start');
      h += K.t(12, 166, 'cada una se hace', 's tm', 'start') + K.t(12, 182, 'sobre A sola', 's tm', 'start');
      for (let k = 0; k < 3; k++) {
        h += K.l(132, yO(k) - 28, 332, yO(k) - 28, 'ls') + K.t(132, yO(k) - 8, p.ops[k], '', 'start') + K.t(252, yO(k) + 5, 'det =', 's', 'end');
        h += K.f(f, K.t(132, yO(k) + 16, p.reglas[k], 's to', 'start'));
      }
      return h;
    },
    aviso, bien: p => p.ok,
  });

  // ------------------------------------------------------------------- det(kA) = kⁿ det A: la caja crece en las tres direcciones
  // A es 3 × 3 con det A = d0 (una caja de d0 × 1 × 1); se elige k para que det(kA) valga meta.  v { k }
  //   params { d0, meta, k, k0, mira, trampa, ok }
  XG.figura('ld-caja-escala', {
    ini: p => ({ k: p.k0 }),
    manijas: () => [{ k: 'k', min: -4, max: 4, paso: 1, et: 'k, el número que multiplica a A' }],
    ok: (v, p) => v.k ** 3 * p.d0 === p.meta,
    sol: p => ({ k: p.k }),
    texto: p => `$k = ${p.k}$: $\\det(${p.k}A) = ${p.k}^3 \\cdot ${p.d0} = ${p.meta}$`,
    alto: () => 262,
    dib(v, K, p, f) {
      const k = Math.round(v.k), a = Math.abs(k), d = k ** 3 * p.d0;
      let h = K.t(8, 16, `A es 3×3 y det A = ${p.d0}`, 's ta', 'start') + K.t(332, 16, `meta: det(kA) = ${sg(p.meta)}`, 's tm', 'end');
      h += K.caja([60, 130], 12, p.d0, 1, 1, 'fh', true) + K.t(60, 148, `A: volumen ${p.d0}`, 's tm', 'start');
      if (a) h += K.caja([200, 206], 11, p.d0 * a, a, a, k < 0 ? 'fhg' : 'fa', a <= 3);
      h += K.t(332, 40, `kA, con k = ${sg(k)}`, 's', 'end') + (k < 0 ? K.t(332, 58, 'k < 0: además se voltea', 's tf', 'end') : '');
      return h + K.f(f, K.t(8, 178, 'cada una de las 3 filas', 's tm', 'start') + K.t(8, 194, 'se multiplica por k:', 's tm', 'start')
        + K.t(8, 212, `${par(k)}³ · ${p.d0} = ${sg(d)}`, `s ${d === p.meta ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$\\det(${pt(v.k)}A) = ${pt(v.k)}^3 \\cdot ${p.d0} = ${v.k ** 3 * p.d0}$`,
    aviso: (v, p) => (v.k ** 3 * p.d0 === -p.meta ? p.trampa : `${p.mira} Con k = ${sg(v.k)}: k³ · ${p.d0} = ${sg(v.k ** 3 * p.d0)}.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- producto, transpuesta, inversa y múltiplo
  //   params { dA, dB, n, et: [rótulo de cada lugar], reglas, metas, fichas, mira, trampas, ok }
  const yP = k => 40 + k * 52;
  XG.rotula('ld-propiedades-fichas', {
    slots: p => p.metas.map((_, k) => ({ x: 292, y: yP(k), w: 70, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: p => yP(p.metas.length - 1) + 26,
    texto: p => p.et.map((e, k) => `${e} ${p.metas[k]}`).join('; '),
    fondo(K, p, f) {
      let h = K.t(8, 16, `A y B de ${p.n}×${p.n}: det A = ${sg(p.dA)}, det B = ${sg(p.dB)}`, 's ta', 'start');
      p.et.forEach((e, k) => { h += K.t(252, yP(k) + 5, e, '', 'end') + K.f(f, K.t(8, yP(k) + 5, p.reglas[k], 's to', 'start')); });
      return h;
    },
    aviso, bien: p => p.ok,
  });

  // ------------------------------------------------------------------- det(A + B) no es det A + det B
  //   params { A, B, metas: [det A, det B, det(A+B)], fichas, mira, trampas, ok }
  const xS = [56, 170, 284];
  XG.rotula('ld-suma-no-reparte', {
    slots: () => xS.map(x => ({ x, y: 128, w: 76, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 222,
    texto: p => `$\\det A = ${p.metas[0]}$, $\\det B = ${p.metas[1]}$, $\\det(A + B) = ${p.metas[2]}$`,
    fondo(K, p, f) {
      const S = p.A.map((r, i) => r.map((x, j) => x + p.B[i][j])), Ms = [p.A, p.B, S], et = ['A', 'B', 'A + B'];
      let h = '';
      Ms.forEach((M, k) => { const W = LK.matW(M, { w: 30 }); h += K.t(xS[k], 20, et[k], 'ta') + LK.mat(K, xS[k] - W / 2, 30, M, { w: 30, h: 26 }) + K.t(xS[k], 98, `det ${et[k].length > 1 ? `(${et[k]})` : et[k]}`, 's tm'); });
      h += K.t(113, 66, '+', 'ta') + K.t(227, 66, '=', 'ta');
      const [a, b, c] = Ms.map(dv), u = 11, y0 = 170;
      return h + K.f(f, K.t(8, y0, 'det A + det B', 's', 'start') + K.r(108, y0 - 11, a * u, 14, 'fh', 2) + K.r(108 + a * u, y0 - 11, b * u, 14, 'fhg', 2) + K.t(116 + (a + b) * u, y0, `${a + b}`, 's', 'start')
        + K.t(8, y0 + 26, 'det(A + B)', 's', 'start') + K.r(108, y0 + 15, c * u, 14, 'fho', 2) + K.t(116 + c * u, y0 + 26, `${c}`, 's to', 'start'));
    },
    aviso, bien: p => p.ok,
  });

  // ------------------------------------------------------------------- 3 × 3: la caja que se vuelve plana
  // Columnas a, b fijas y c = (c1, c2, k); la punta de c sube y baja. Con el k justo, c cae en el plano de a y b.  v { k }
  //   params { a, b, c: [c1, c2], k, k0, mira, ok }
  const C3 = LK.p3({ cx: 112, cy: 150, u: 26, az: 35, el: 22 });
  const M3 = (p, k) => [0, 1, 2].map(i => [p.a[i], p.b[i], [...p.c, k][i]]);
  const sumv = (...vs) => [0, 1, 2].map(i => vs.reduce((s, w) => s + w[i], 0));
  const caja = (K, C, a, b, c, cls = 'fh') => {
    const P = w => C.P(w), O = [0, 0, 0], ab = sumv(a, b), ac = sumv(a, c), bc = sumv(b, c), abc = sumv(a, b, c);
    const caras = [[O, a, ab, b], [O, a, ac, c], [O, b, bc, c], [c, ac, abc, bc], [b, ab, abc, bc], [a, ab, abc, ac]];
    return caras.map(q => K.p(q.map(P), cls)).join('') + [[O, a], [O, b], [O, c], [a, ab], [b, ab], [a, ac], [c, ac], [b, bc], [c, bc], [ab, abc], [ac, abc], [bc, abc]]
      .map(([x, y]) => { const s = P(x), t = P(y); return K.l(s[0], s[1], t[0], t[1], 'lm'); }).join('');
  };
  XG.figura('ld-caja-plana', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: -2, max: 4, paso: 1, rot: () => 'c', en: v => C3.P([...p.c, v.k]),
      de: (x, y) => { const [x0, y0] = C3.P([...p.c, 0]), [, y1] = C3.P([...p.c, 1]); return (y - y0) / (y1 - y0); } }],
    ok: (v, p) => dv(M3(p, v.k)) === 0,
    sol: p => ({ k: p.k }),
    texto: p => `$k = ${p.k}$: $\\mathbf{c} = (${p.c.join(', ')}, ${p.k})$ cae en el plano de $\\mathbf{a}$ y $\\mathbf{b}$, y $\\det = 0$`,
    alto: () => 250, pie: 'Arrastra la punta de c: sube y baja.',
    dib(v, K, p, f) {
      const k = Math.round(v.k), c = [...p.c, k], M = M3(p, k), d = dv(M);
      let h = LK.ejes3(K, C3, 3.4) + LK.plano3(K, C3, p.a, p.b, [0, 0, 0], 'fhg', 1.25) + caja(K, C3, p.a, p.b, c);
      h += LK.flecha3(K, C3, [0, 0, 0], p.a, 'la', 'a') + LK.flecha3(K, C3, [0, 0, 0], p.b, 'lo', 'b') + LK.flecha3(K, C3, [0, 0, 0], c, 'lg');
      h += LK.mat(K, 238, 32, M, { w: 28, h: 24, col: j => (j === 2 ? 'fhg' : '') }) + K.t(238, 22, '[a  b  c]', 's tm', 'start');
      h += K.t(8, 16, 'el plano de a y b, sombreado', 's tm', 'start');
      return h + K.f(f, K.t(236, 150, `det = ${sg(d)}`, `s ${d === 0 ? 'to' : 'tf'}`, 'start') + K.t(236, 170, d === 0 ? 'volumen 0: c en' : `volumen ${Math.abs(d)}`, 's', 'start')
        + K.t(236, 186, d === 0 ? 'el plano de a y b' : 'tiene grosor', 's', 'start') + K.t(236, 206, d === 0 ? 'no invertible' : 'invertible', 's tm', 'start'));
    },
    lee: (v, p) => { const M = M3(p, v.k); return `$\\det\\begin{bmatrix} ${M.map(r => r.join(' & ')).join(' \\\\ ')} \\end{bmatrix} = ${dv(M)}$`; },
    aviso: (v, p) => `${p.mira} Con k = ${sg(v.k)} la caja tiene volumen ${Math.abs(dv(M3(p, v.k)))}: c todavía sale del plano.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: la cadena de factores
  // Cada tiro: una expresión con determinantes conocidos. Se fija su valor; al soltar, cada propiedad aporta un factor y la
  // marca recorre la recta numérica multiplicando.  tiro { q, fac: [[rótulo, número o [n, d]]], et }
  const XR = x => 30 + (x + 12) / 24 * 280;
  const valF = q => (Array.isArray(q) ? LK.F(q[0], q[1]) : LK.F(q));
  const prod = t => t.fac.reduce((s, [, q]) => LK.F.mul(s, valF(q)), LK.F(1));
  XG.tiros('ld-cadena-det', {
    perilla: t => ({ et: t.et || 'el determinante', min: -12, max: 12, cara: v => sg(v), lee: v => `vale ${sg(v)}` }),
    meta: t => LK.F.val(prod(t)), alto: 184, ms: 1900, pie: 'Fija el valor y suelta.',
    dib(t, v, K, p, f) {
      const n = t.fac.length;
      let h = K.l(XR(-12), 132, XR(12), 132, 'lm');
      for (let x = -12; x <= 12; x++) h += K.l(XR(x), 128, XR(x), 136, x === 0 ? 'lm gr' : 'ls') + (x % 4 === 0 ? K.t(XR(x), 152, sg(x), 's tm') : '');
      let run = LK.F(1), xs = [1];
      t.fac.forEach(([, q]) => { run = LK.F.mul(run, valF(q)); xs.push(LK.F.val(run)); });
      const w = Math.min(92, 300 / n);
      t.fac.forEach(([et], i) => {
        const x = 20 + i * (w + 8), on = v != null && f * n > i;
        h += K.r(x, 30, w, 30, on ? 'fho' : 'fh', 6) + K.t(x + w / 2, 50, et, 's');
        if (i) h += K.t(x - 4, 50, '·', 'ta');
      });
      if (v == null) return h + K.c(XR(1), 132, 5, 'fk') + K.t(XR(1), 116, '1', 's tm');
      const s = Math.min(n, f * n), i = Math.floor(s), r = s - i, xa = xs[Math.min(i, n)], xb = xs[Math.min(i + 1, n)], cur = xa + (xb - xa) * r;
      h += K.l(XR(v), 104, XR(v), 132, 'la') + K.p([[XR(v), 104], [XR(v) + 12, 109], [XR(v), 114]], 'fAi') + K.t(XR(v), 98, 'tú', 's ta');
      h += K.c(XR(Math.max(-12.4, Math.min(12.4, cur))), 132, 6, 'fk');
      const d = xs[n], bien = v === d;
      return h + K.f(f * 3 - 2, K.t(170, 80, `= ${LK.ftxt(prod(t))}`, `${bien ? 'to' : 'tf'}`) + K.c(XR(d), 132, 8, bien ? 'fo' : 'fF'));
    },
    falla: (t, v) => (v === -LK.F.val(prod(t)) ? 'El tamaño está bien, pero el signo no: revisa los factores negativos.' : 'No cuadra: cada propiedad da un factor (kⁿ, 1/det, det de cada matriz). Multiplícalos uno por uno.'),
    cuenta: t => `$${t.fac.map(([, q]) => `${LK.ftex(valF(q))}`.replace(/^-.*$/, m => `(${m})`)).join(' \\cdot ')} = ${LK.ftex(prod(t))}$`,
  });
})();
;
//#archivo js/games/lin-escena-16.js
// Álgebra Lineal · juegos de la lección lin-16 «Adjunta, regla de Cramer y volumen» (spec 2026-12-07-curso-algebra-lineal). La
// adjunta es la transpuesta de los cofactores y A⁻¹ = adj A / det A; Cramer saca cada incógnita como un cociente de
// determinantes (de áreas, en el plano); |det| es el área o el volumen, y el factor por el que una transformación multiplica las
// áreas. Armazones de figura-kit.js, dibujados con el kit LK.
(() => {
  const sg = n => LK.menos(n);
  const dv = A => LK.F.val(LK.det(A));
  const par = n => (n < 0 ? `(${sg(n)})` : `${n}`);
  const pt = n => (n < 0 ? `(${n})` : `${n}`);
  const aviso = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const menor = (A, i, j) => A.filter((_, r) => r !== i).map(r => r.filter((_, c) => c !== j));
  const cof = (A, i, j) => ((i + j) % 2 ? -1 : 1) * dv(menor(A, i, j));
  const SUB = ['₁', '₂', '₃'];

  // ------------------------------------------------------------------- la adjunta: los cofactores, transpuestos
  // Se ve A y su adjunta con dos huecos, (1, 2) y (2, 1); abajo, det A y una entrada de A⁻¹.
  //   params { A, metas: [adj₁₂, adj₂₁, det, (A⁻¹)₁₂], fichas, mira, trampas, ok }
  const AW = 56, AH = 46, AX = 150, AY = 26;
  const ax = j => AX + 7 + j * AW + AW / 2, ay = i => AY + 4 + i * AH + AH / 2;
  const HUE = [[0, 1], [1, 0]];
  XG.rotula('ld-adjunta-fichas', {
    slots: () => [...HUE.map(([i, j]) => ({ x: ax(j), y: ay(i), w: 50, h: 40 })), { x: 100, y: 208, w: 70, h: 40 }, { x: 290, y: 208, w: 74, h: 40 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 232,
    texto: p => `$(\\operatorname{adj} A)_{12} = C_{21} = ${p.metas[0]}$, $(\\operatorname{adj} A)_{21} = C_{12} = ${p.metas[1]}$, $\\det A = ${p.metas[2]}$, $(A^{-1})_{12} = ${p.metas[3]}$`.replace(/−/g, '-'),
    fondo(K, p, f) {
      const adj = [0, 1, 2].map(i => [0, 1, 2].map(j => cof(p.A, j, i)));
      const vis = adj.map((r, i) => r.map((x, j) => (HUE.some(([a, b]) => a === i && b === j) ? ' ' : x)));
      let h = K.t(8, 20, 'A =', 's tm', 'start') + LK.mat(K, 8, 30, p.A, { w: 32, h: 30 });
      h += K.t(AX, 18, 'adj A = (matriz de cofactores)ᵀ', 's tm', 'start') + LK.mat(K, AX, AY, vis, { w: AW, h: AH });
      h += K.t(60, 213, 'det A =', '', 'end') + K.t(248, 213, '(A⁻¹)₁₂ =', '', 'end');
      return h + K.f(f, K.t(8, 150, `C₁₂ = ${sg(cof(p.A, 0, 1))} → va a (2, 1)`, 's to', 'start') + K.t(8, 168, `C₂₁ = ${sg(cof(p.A, 1, 0))} → va a (1, 2)`, 's to', 'start')
        + K.t(8, 186, `A⁻¹ = adj A / ${dv(p.A)}`, 's', 'start'));
    },
    aviso, bien: p => p.ok,
  });

  // ------------------------------------------------------------------- Cramer en el plano: un cociente de áreas
  // x·u + y·v = b. Se estira x·u; el paralelogramo (x·u, v) tiene la misma área que (b, v) justo cuando x es la solución.  v { x }
  //   params { u, v, b, x0, mira, trampa, ok }
  const PC = LK.plano({ x0: -2, x1: 10, y0: -1, y1: 7 }, 50, 178, 20);
  const D = (a, b) => a[0] * b[1] - a[1] * b[0];
  const xC = p => D(p.b, p.v) / D(p.u, p.v), yC = p => D(p.u, p.b) / D(p.u, p.v);
  XG.figura('ld-cramer-area', {
    ini: p => ({ x: p.x0 }),
    manijas: () => [{ k: 'x', min: 0, max: 5, paso: 1, et: 'x: cuántas veces u' }],
    ok: (v, p) => v.x === xC(p),
    sol: p => ({ x: xC(p) }),
    texto: p => `$x = \\dfrac{\\det[\\mathbf{b}\\;\\mathbf{v}]}{\\det[\\mathbf{u}\\;\\mathbf{v}]} = \\dfrac{${D(p.b, p.v)}}{${D(p.u, p.v)}} = ${xC(p)}$`,
    alto: () => 250,
    dib(v, K, p, f) {
      const x = Math.round(v.x), X = q => [PC.X(q[0]), PC.Y(q[1])], xu = [x * p.u[0], x * p.u[1]], O = X([0, 0]);
      const par4 = (a, b) => [O, X(a), X([a[0] + b[0], a[1] + b[1]]), X(b)];
      let h = LK.rejilla(K, PC, { sin: true });
      const s = 6, L1 = X([p.b[0] - s * p.v[0], p.b[1] - s * p.v[1]]), L2 = X([p.b[0] + s * p.v[0], p.b[1] + s * p.v[1]]);
      h += K.l(L1[0], L1[1], L2[0], L2[1], 'lm d');
      h += K.p(par4(p.b, p.v), 'fhg') + (x ? K.p(par4(xu, p.v), 'fh') : '');
      h += LK.flecha(K, O[0], O[1], ...X(p.v), 'lo', 'v') + LK.flecha(K, O[0], O[1], ...X(p.u), 'lm', 'u');
      if (x) h += LK.flecha(K, O[0], O[1], ...X(xu), 'la', `${x}u`, { lado: -1 });
      h += LK.flecha(K, O[0], O[1], ...X(p.b), 'lf', 'b');
      h += K.t(8, 14, `u = (${p.u.join(', ')})  v = (${p.v.join(', ')})  b = (${p.b.join(', ')})`, 's tm', 'start');
      h += K.t(332, 40, 'x·u + y·v = b', 's', 'end');
      const a1 = D(p.u, p.v), a2 = D(p.b, p.v);
      return h + K.f(f, K.t(332, 70, `área(u, v) = ${a1}`, 's', 'end') + K.t(332, 88, `área(b, v) = ${a2}`, 's', 'end')
        + K.t(332, 108, `x = ${a2}/${a1} = ${xC(p)}`, `s ${x === xC(p) ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\text{área}(${v.x}\\mathbf{u}, \\mathbf{v}) = ${v.x} \\cdot ${D(p.u, p.v)} = ${v.x * D(p.u, p.v)}$; $\\text{área}(\\mathbf{b}, \\mathbf{v}) = ${D(p.b, p.v)}$`,
    aviso: (v, p) => (v.x === yC(p) ? p.trampa : `${p.mira} Con x = ${v.x} el área de (x·u, v) es ${v.x * D(p.u, p.v)}.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- Cramer 3 × 3: det A, det A_k y la incógnita
  //   params { A, b, k (columna de la incógnita), nom, metas: [det A, det A_k, valor], fichas, mira, trampas, ok }
  const yK = k => 56 + k * 62;
  const conB = (p) => p.A.map((r, i) => r.map((x, j) => (j === p.k ? p.b[i] : x)));
  const ec = (r, c) => { let s = ''; r.forEach((a, i) => { if (!a) return; const t = `${Math.abs(a) === 1 ? '' : Math.abs(a)}${'xyz'[i]}`; s += s ? (a < 0 ? ` − ${t}` : ` + ${t}`) : (a < 0 ? `−${t}` : t); }); return `${s} = ${sg(c)}`; };
  XG.rotula('ld-cramer-fichas', {
    slots: () => [0, 1, 2].map(k => ({ x: 292, y: yK(k), w: 70, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => `$\\det A = ${p.metas[0]}$, $\\det A_${p.nom} = ${p.metas[1]}$ y $${p.nom} = ${p.metas[2]}$`,
    fondo(K, p, f) {
      let h = K.t(8, 16, p.A.map((r, i) => ec(r, p.b[i])).join(';   '), 's ta', 'start');
      h += K.t(8, 40, 'A', 's tm', 'start') + LK.mat(K, 20, 30, p.A, { w: 26, h: 22 });
      h += K.t(8, 136, `A${p.nom}`, 's tm', 'start') + LK.mat(K, 28, 126, conB(p), { w: 26, h: 22, col: j => (j === p.k ? 'fhg' : '') });
      h += ['det A =', `det A${p.nom} =`, `${p.nom} =`].map((t, k) => K.t(250, yK(k) + 5, t, '', 'end')).join('');
      return h + K.f(f, K.t(124, 146, `b va en la columna ${p.k + 1}`, 's to', 'start') + K.t(124, 162, `${p.nom} = det A${p.nom} / det A`, 's to', 'start'));
    },
    aviso, bien: p => p.ok,
  });

  // ------------------------------------------------------------------- el volumen de la caja es |det|
  // u y v en el piso; w = (w1, w2, h) sube o baja. Se busca una altura con volumen meta.  v { h }
  //   params { u, v, w: [w1, w2], meta, h0, sol, mira, ok }
  const C3 = LK.p3({ cx: 110, cy: 132, u: 20, az: 35, el: 22 });
  const sum = (...vs) => [0, 1, 2].map(i => vs.reduce((s, w) => s + w[i], 0));
  const cajaV = (K, C, a, b, c, cls = 'fh') => {
    const P = w => C.P(w), O = [0, 0, 0], ab = sum(a, b), ac = sum(a, c), bc = sum(b, c), abc = sum(a, b, c);
    return [[O, a, ab, b], [O, a, ac, c], [O, b, bc, c], [c, ac, abc, bc], [b, ab, abc, bc], [a, ab, abc, ac]].map(q => K.p(q.map(P), cls)).join('')
      + [[O, a], [O, b], [O, c], [a, ab], [b, ab], [a, ac], [c, ac], [b, bc], [c, bc], [ab, abc], [ac, abc], [bc, abc]].map(([x, y]) => { const s = P(x), t = P(y); return K.l(s[0], s[1], t[0], t[1], 'lm'); }).join('');
  };
  const MV = (p, h) => [0, 1, 2].map(i => [p.u[i], p.v[i], [...p.w, h][i]]);
  XG.figura('ld-volumen-caja', {
    ini: p => ({ h: p.h0 }),
    manijas: p => [{ k: 'h', min: -4, max: 4, paso: 1, rot: () => 'w', en: v => C3.P([...p.w, v.h]),
      de: (x, y) => { const [, y0] = C3.P([...p.w, 0]), [, y1] = C3.P([...p.w, 1]); return (y - y0) / (y1 - y0); } }],
    ok: (v, p) => Math.abs(dv(MV(p, v.h))) === p.meta,
    sol: p => ({ h: p.sol }),
    texto: p => `$h = ${p.sol}$: $|\\det| = ${p.meta}$ (también $h = ${-p.sol}$)`,
    alto: () => 236, pie: 'Arrastra la punta de w: sube y baja.',
    dib(v, K, p, f) {
      const h = Math.round(v.h), w = [...p.w, h], M = MV(p, h), d = dv(M);
      let s = LK.ejes3(K, C3, 3.2) + K.p([[0, 0, 0], p.u, sum(p.u, p.v), p.v].map(C3.P), 'fhg') + cajaV(K, C3, p.u, p.v, w);
      s += LK.flecha3(K, C3, [0, 0, 0], p.u, 'la', 'u') + LK.flecha3(K, C3, [0, 0, 0], p.v, 'lo', 'v') + LK.flecha3(K, C3, [0, 0, 0], w, 'lg');
      s += K.t(8, 16, `meta: volumen ${p.meta}`, 's tm', 'start') + LK.mat(K, 240, 30, M, { w: 28, h: 24, col: j => (j === 2 ? 'fhg' : '') });
      return s + K.f(f, K.t(206, 148, `det = ${sg(d)}`, 's', 'start') + K.t(206, 168, `volumen = |det| = ${Math.abs(d)}`, `s ${Math.abs(d) === p.meta ? 'to' : 'tf'}`, 'start')
        + K.t(206, 188, d < 0 ? 'det < 0: la caja' : 'base × altura', 's tm', 'start') + K.t(206, 204, d < 0 ? 'quedó volteada' : '', 's tm', 'start'));
    },
    lee: (v, p) => `$\\det = ${dv(MV(p, v.h))}$; volumen $= ${Math.abs(dv(MV(p, v.h)))}$`,
    aviso: (v, p) => `${p.mira} Con esa altura el volumen es ${Math.abs(dv(MV(p, v.h)))}.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- el factor de escala: |det T| multiplica las áreas
  // T = [[t11, t12], [0, k]] lleva un lote de área A0 a otro de área |det T|·A0. Se elige k.  v { k }
  //   params { t11, t12, lote: [[x, y]…] (polígono), a0, meta, k, k0, mira, trampa, ok }
  const PE = LK.plano({ x0: -1, x1: 6, y0: -2, y1: 6 }, 40, 184, 20);
  const T = (p, k) => [[p.t11, p.t12], [0, k]];
  const im = (M, [x, y]) => [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y];
  XG.figura('ld-escala-area', {
    ini: p => ({ k: p.k0 }),
    manijas: () => [{ k: 'k', min: -2, max: 6, paso: 1, et: 'k, la entrada de abajo de T' }],
    ok: (v, p) => Math.abs(p.t11 * v.k) * p.a0 === p.meta,
    sol: p => ({ k: p.k }),
    texto: p => `$k = ${p.k}$: $|\\det T| \\cdot ${p.a0} = ${Math.abs(p.t11 * p.k)} \\cdot ${p.a0} = ${p.meta}$`,
    alto: () => 280,
    dib(v, K, p, f) {
      const k = Math.round(v.k), M = T(p, k), X = q => [PE.X(q[0]), PE.Y(q[1])], d = p.t11 * k;
      let h = LK.rejilla(K, PE, { sin: true }) + LK.malla(K, PE, M, { n: 4, op: 0.22, sinCuadro: true });
      h += K.pl([...p.lote, p.lote[0]].map(X), 'lm d') + K.p(p.lote.map(q => X(im(M, q))), 'fa');
      h += LK.mat(K, 214, 30, [[p.t11, p.t12], [0, `k=${sg(k)}`]], { w: 40, h: 26, et: 'T =' });
      h += K.t(212, 106, `lote: área ${p.a0}`, 's tm', 'start') + K.t(212, 124, `meta: área ${p.meta}`, 's tm', 'start');
      return h + K.f(f, K.t(212, 152, `det T = ${p.t11}·${par(k)} = ${sg(d)}`, 's', 'start') + K.t(212, 172, `área = |${sg(d)}| · ${p.a0}`, 's', 'start')
        + K.t(212, 190, `= ${Math.abs(d) * p.a0}`, `s ${Math.abs(d) * p.a0 === p.meta ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$\\det T = ${p.t11} \\cdot ${pt(v.k)} = ${p.t11 * v.k}$: el área pasa de $${p.a0}$ a $${Math.abs(p.t11 * v.k) * p.a0}$`,
    aviso: (v, p) => (Math.abs(p.t11 * v.k) === p.meta ? p.trampa : `${p.mira} Con k = ${sg(v.k)} el área pasa de ${p.a0} a ${Math.abs(p.t11 * v.k) * p.a0}.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- el área del triángulo: la mitad de |det|
  // A en el origen y B fijo; C se mueve por la recta y = cy. Área = ½|det[B C]|.  v { c }
  //   params { B, cy, meta, c, c0, mira, trampa, ok }
  const PR = LK.plano({ x0: -2, x1: 11, y0: -1, y1: 5 }, 52, 150, 22);
  const aT = (p, c) => Math.abs(p.B[0] * p.cy - p.B[1] * c) / 2;
  XG.figura('ld-triangulo-area', {
    ini: p => ({ c: p.c0 }),
    manijas: p => [{ k: 'c', min: -2, max: 11, paso: 1, rot: () => 'C', en: v => [PR.X(v.c), PR.Y(p.cy)], de: x => (x - PR.ox) / PR.u }],
    ok: (v, p) => aT(p, v.c) === p.meta,
    sol: p => ({ c: p.c }),
    texto: p => `$C = (${p.c}, ${p.cy})$: $\\tfrac{1}{2}\\left|\\det\\begin{bmatrix} ${p.B[0]} & ${p.c} \\\\ ${p.B[1]} & ${p.cy} \\end{bmatrix}\\right| = ${p.meta}$`,
    alto: () => 200, pie: 'Arrastra C por su recta.',
    dib(v, K, p, f) {
      const c = Math.round(v.c), X = q => [PR.X(q[0]), PR.Y(q[1])], O = X([0, 0]), B = X(p.B), Cc = X([c, p.cy]), S = X([p.B[0] + c, p.B[1] + p.cy]);
      const d = p.B[0] * p.cy - p.B[1] * c;
      let h = LK.rejilla(K, PR) + K.l(PR.X(-2), PR.Y(p.cy), PR.X(11), PR.Y(p.cy), 'ls d');
      h += K.pl([B, S, Cc], 'lm d') + K.p([O, B, Cc], 'fa');
      h += K.c(O[0], O[1], 4, 'fk') + K.t(O[0] - 8, O[1] + 14, 'A', 's') + K.c(B[0], B[1], 4, 'fk') + K.t(B[0] + 10, B[1] + 12, 'B', 's');
      h += K.t(332, 16, `meta: área ${p.meta}`, 's tm', 'end');
      return h + K.f(f, K.t(8, 16, `det[B C] = ${p.B[0]}·${p.cy} − ${p.B[1]}·${par(c)} = ${sg(d)}`, 's', 'start')
        + K.t(8, 194, `área = ½·|${sg(d)}| = ${LK.ftxt(LK.F(Math.abs(d), 2))}`, `s ${aT(p, c) === p.meta ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$\\tfrac{1}{2}\\left|${p.B[0]} \\cdot ${p.cy} - ${p.B[1]} \\cdot ${pt(v.c)}\\right| = ${LK.ftex(LK.F(Math.abs(p.B[0] * p.cy - p.B[1] * v.c), 2))}$`,
    aviso: (v, p) => (Math.abs(p.B[0] * p.cy - p.B[1] * v.c) === p.meta ? p.trampa : `${p.mira} Con C ahí el área es ${LK.ftxt(LK.F(Math.abs(p.B[0] * p.cy - p.B[1] * v.c), 2))}.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: el tanque se llena
  // Un tanque con forma de paralelepípedo (aristas = columnas de M). Se fija su volumen; al soltar entra esa cantidad de agua.
  //   tiro { q, M (3 × 3, columnas = aristas), et }
  const CT = LK.p3({ cx: 104, cy: 176, u: 22, az: 35, el: 22 });
  const col = (M, j) => M.map(r => r[j]);
  XG.tiros('ld-tanque-volumen', {
    perilla: t => ({ et: t.et || 'volumen del tanque (m³)', min: 0, max: 24, cara: v => v, lee: v => `${v} m³` }),
    meta: t => Math.abs(dv(t.M)), alto: 230, ms: 1800, pie: 'Fija el volumen y suelta: entra esa cantidad de agua.',
    dib(t, v, K, p, f) {
      const a = col(t.M, 0), b = col(t.M, 1), c = col(t.M, 2), V = Math.abs(dv(t.M));
      let h = cajaV(K, CT, a, b, c, 'fn') + LK.flecha3(K, CT, [0, 0, 0], a, 'la', 'a') + LK.flecha3(K, CT, [0, 0, 0], b, 'lo', 'b') + LK.flecha3(K, CT, [0, 0, 0], c, 'lg', 'c');
      h += K.t(236, 22, 'aristas = columnas', 's tm', 'start') + LK.mat(K, 238, 30, t.M, { w: 28, h: 24 });
      if (v == null) return h;
      const s = Math.min(1, v / V) * Math.min(1, f * 1.25), cs = c.map(z => z * s);
      if (s > 0.001) h += cajaV(K, CT, a, b, cs, 'fa');
      const bien = v === V, sobra = v > V;
      return h + K.t(236, 140, `entran ${v} m³`, 's ta', 'start') + K.f(f * 3 - 2, K.t(236, 160, `cabe |det| = ${V} m³`, 's', 'start')
        + K.t(236, 180, bien ? 'lleno justo' : sobra ? 'se rebosa' : 'queda espacio', `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    falla: (t, v) => (v > Math.abs(dv(t.M)) ? `Con ${v} m³ el tanque se rebosa: su volumen es menor. Calcula |det| de las aristas.` : `Con ${v} m³ queda espacio: el volumen es mayor. Calcula |det| de las aristas.`),
    cuenta: t => `$V = \\left|\\det\\begin{bmatrix} ${t.M.map(r => r.join(' & ')).join(' \\\\ ')} \\end{bmatrix}\\right| = ${Math.abs(dv(t.M))}$`,
  });
})();
;
//#archivo js/games/lin-escena-17.js
// Álgebra Lineal · juegos de la lección lin-17 «Espacios vectoriales» (spec 2026-12-07-curso-algebra-lineal). Un espacio vectorial
// es cualquier conjunto donde sumar y escalar cumplen las mismas reglas que las flechas: aquí se suman flechas, matrices (como
// imágenes de cuatro píxeles), polinomios (como curvas) y señales, y se ven conjuntos que rompen una regla con su contraejemplo
// dibujado. Armazones de figura-kit.js con el kit LK; sin lienzo ni colores propios.
(() => {
  const sg = n => LK.menos(String(n));
  // Plano con escalas propias en x y en y: X(x), Y(y) a píxeles.
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, L, T, ux, uy, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const cuadro = (K, P, cada = 1) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x += 1) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y += 1) if (y % cada === 0 || y === 0) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  // Curva y = g(x) recortada al cuadro (se parte donde se sale).
  const curva = (K, P, g, cls) => {
    let h = '', tramo = [];
    const cierra = () => { if (tramo.length > 1) h += K.pl(tramo, cls); tramo = []; };
    for (let i = 0; i <= 80; i++) {
      const x = P.x0 + (P.x1 - P.x0) * i / 80, y = g(x);
      if (y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) tramo.push([P.X(x), P.Y(y)]); else cierra();
    }
    cierra();
    return h;
  };
  // Polinomio por sus coeficientes, del grado mayor al término independiente.
  const ev = c => x => c.reduce((s, a) => s * x + a, 0);
  const pot = (k, tex) => (k === 0 ? '' : k === 1 ? 'x' : tex ? `x^${k}` : `x${'⁰¹²³⁴'[k]}`);
  const ptxt = (c, tex = false) => {
    const n = c.length - 1, m = tex ? '-' : '−';
    let s = '';
    c.forEach((a, i) => {
      if (!a) return;
      const k = n - i, A = Math.abs(a), t = `${A === 1 && k ? '' : A}${pot(k, tex)}`;
      s += s ? ` ${a < 0 ? m : '+'} ${t}` : `${a < 0 ? m : ''}${t}`;
    });
    return s || '0';
  };
  const vtxt = v => `(${v.map(sg).join(', ')})`;
  const trap = (p, i, val) => p.trampas?.[`${i}:${val}`];

  // ------------------------------------------------------------------ ℝ²: la regla distributiva k(u + v) = ku + kv
  // Se arrastra la punta de w hasta k(u + v). Al comprobar salen los dos caminos: estirar la suma, o sumar lo estirado.
  //   params { u, v, k, ini: [x, y], ok }   v { x, y }
  const PD = LK.plano({ x0: -7, x1: 7, y0: -3, y1: 6 }, 170, 150, 22);
  const kuv = p => [0, 1].map(i => LK.F.mul(p.k, LK.F.add(p.u[i], p.v[i])).n);
  XG.figura('le-distribuye', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-7, -3], max: [7, 6], paso: 1, rot: () => 'w', en: v => [PD.X(v.x), PD.Y(v.y)], de: (x, y) => [(x - PD.ox) / PD.u, (PD.oy - y) / PD.u] }],
    ok: (v, p) => { const t = kuv(p); return v.x === t[0] && v.y === t[1]; },
    sol: p => { const t = kuv(p); return { x: t[0], y: t[1] }; },
    texto: p => `$${p.k}(\\mathbf{u} + \\mathbf{v}) = (${kuv(p).join(', ')})$`,
    alto: () => 236, pie: 'Arrastra la punta de w.',
    dib(v, K, p, f) {
      const { u, k } = p, w = p.v, O = [PD.X(0), PD.Y(0)], t = kuv(p), ku = u.map(a => k * a), s = [u[0] + w[0], u[1] + w[1]];
      let h = LK.rejilla(K, PD) + K.t(8, 14, `k = ${sg(k)}`, 's ta', 'start')
        + LK.flecha(K, O[0], O[1], PD.X(u[0]), PD.Y(u[1]), 'lg', 'u') + LK.flecha(K, O[0], O[1], PD.X(w[0]), PD.Y(w[1]), 'lo', 'v')
        + LK.flecha(K, O[0], O[1], PD.X(v.x), PD.Y(v.y), 'la gr');
      const bien = v.x === t[0] && v.y === t[1];
      return h + K.f(f, LK.flecha(K, O[0], O[1], PD.X(s[0]), PD.Y(s[1]), 'lm d', 'u + v')
        + LK.flecha(K, O[0], O[1], PD.X(ku[0]), PD.Y(ku[1]), 'lg d') + LK.flecha(K, PD.X(ku[0]), PD.Y(ku[1]), PD.X(t[0]), PD.Y(t[1]), 'lo d')
        + K.c(PD.X(t[0]), PD.Y(t[1]), 6, 'fo') + K.t(332, 232, `ku + kv = k(u + v) = ${vtxt(t)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `$\\mathbf{w} = (${v.x}, ${v.y})$`,
    aviso(v, p) {
      const { u, k } = p, w = p.v, es = (a, b) => v.x === a && v.y === b;
      if (es(u[0] + w[0], u[1] + w[1])) return `Ese es u + v: falta estirarlo ${k} veces.`;
      if (es(k * u[0] + w[0], k * u[1] + w[1])) return 'Estiraste solo u: el escalar multiplica a los dos sumandos.';
      if (es(u[0] + k * w[0], u[1] + k * w[1])) return 'Estiraste solo v: el escalar multiplica a los dos sumandos.';
      return 'w todavía no es k(u + v): suma primero u + v, punta con cola, y luego estira esa flecha.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- matrices como vectores: C = A + c·B, casilla por casilla
  // Una matriz 2×2 es una imagen de cuatro píxeles: cada casilla, una barra. Se elige c con la regla.  v { c }
  //   params { A, B, C, c0, mira, trampas: { 'c': aviso }, ok }
  const cSol = p => { for (let c = -6; c <= 6; c++) if ([0, 1].every(i => [0, 1].every(j => LK.F.add(p.A[i][j], LK.F.mul(c, p.B[i][j])).n === p.C[i][j]))) return c; return null; };
  const BX = [62, 132, 208, 278], BY = 134, BU = 3.6;
  const barra = (K, x, a, b, cls) => { const lo = Math.max(-11, Math.min(a, b)), hi = Math.min(11, Math.max(a, b)); return hi > lo ? K.r(x - 8, BY - hi * BU, 16, (hi - lo) * BU, cls, 2) : ''; };
  XG.figura('le-escala-matriz', {
    ini: p => ({ c: p.c0 }),
    manijas: () => [{ k: 'c', min: -4, max: 4, paso: 1, et: 'c: cuántas veces se suma B' }],
    ok: (v, p) => v.c === cSol(p),
    sol: p => ({ c: cSol(p) }),
    texto: p => `$c = ${cSol(p)}$`,
    alto: () => 236,
    dib(v, K, p, f) {
      const c = Math.round(v.c), cB = p.B.map(r => r.map(b => c * b)), S = p.A.map((r, i) => r.map((a, j) => a + cB[i][j])), bien = c === cSol(p);
      let h = K.t(62, 16, 'A', 's tg') + K.t(170, 16, 'c·B', 's ta') + K.t(280, 16, 'C', 's to')
        + LK.mat(K, 22, 22, p.A) + K.t(116, 52, '+', 'tm') + LK.mat(K, 128, 22, cB) + K.t(226, 52, '=', 'tm') + LK.mat(K, 238, 22, p.C)
        + K.l(34, BY, 306, BY, 'lm');
      ['₁₁', '₁₂', '₂₁', '₂₂'].forEach((s, k) => {
        const i = k >> 1, j = k & 1, a = p.A[i][j];
        h += K.t(BX[k], 96, `c${s}`.replace('c', 'casilla '), 's tm') + barra(K, BX[k] - 9, 0, a, 'fg') + barra(K, BX[k] + 9, a, a + cB[i][j], 'fa');
        h += K.f(f, K.l(BX[k] - 20, BY - Math.max(-11, Math.min(11, p.C[i][j])) * BU, BX[k] + 20, BY - Math.max(-11, Math.min(11, p.C[i][j])) * BU, `${S[i][j] === p.C[i][j] ? 'lo' : 'lf'} gr`));
      });
      return h + K.f(f, K.t(170, 186, bien ? 'A + c·B = C en las cuatro casillas' : 'A + c·B no da C en todas las casillas', `s ${bien ? 'to' : 'tf'}`));
    },
    lee: (v, p) => { const c = v.c; return `$A + (${c})B = \\begin{bmatrix} ${p.A[0][0] + c * p.B[0][0]} & ${p.A[0][1] + c * p.B[0][1]} \\\\ ${p.A[1][0] + c * p.B[1][0]} & ${p.A[1][1] + c * p.B[1][1]} \\end{bmatrix}$`; },
    aviso: (v, p) => p.trampas?.[v.c] || `${p.mira} Con c = ${sg(v.c)}, la casilla de arriba a la izquierda da ${sg(p.A[0][0] + v.c * p.B[0][0])} y debe dar ${sg(p.C[0][0])}.`,
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- polinomios como curvas que se suman: p + q = r
  // Se arrastra la recta q por dos puntos (en x = 0 y en x = 1); al comprobar se dibuja p + q encima de r.  v { q0, q1 }
  //   params { p: [a, b, c], r: [a, b, c], ini: [q0, q1], ok, et }
  const PP = caja(-1, 4, -6, 6, 30, 26, 56, 16);
  const qDe = p => { const d = p.r.map((a, i) => LK.F.sub(a, p.p[i])); return { a: d[1].n, b: d[2].n }; };
  XG.figura('le-suma-polinomios', {
    ini: p => ({ q0: p.ini[0], q1: p.ini[1] }),
    manijas: () => [
      { k: 'q0', min: -6, max: 6, paso: 1, rot: () => 'q', en: v => [PP.X(0), PP.Y(v.q0)], de: (x, y) => PP.y1 - (y - PP.T) / PP.uy },
      { k: 'q1', min: -6, max: 6, paso: 1, rot: () => 'q', en: v => [PP.X(1), PP.Y(v.q1)], de: (x, y) => PP.y1 - (y - PP.T) / PP.uy }],
    ok: (v, p) => { const q = qDe(p); return v.q0 === q.b && v.q1 === q.a + q.b; },
    sol: p => { const q = qDe(p); return { q0: q.b, q1: q.a + q.b }; },
    texto: p => { const q = qDe(p); return `$q(x) = ${ptxt([q.a, q.b], true)}$`; },
    alto: () => 246, pie: 'Arrastra los dos puntos de la recta q.',
    dib(v, K, p, f) {
      const a = v.q1 - v.q0, b = v.q0, g = ev(p.p), s = [p.p[0], p.p[1] + a, p.p[2] + b], bien = s.every((x, i) => x === p.r[i]);
      let h = cuadro(K, PP) + K.t(PP.X(4) - 2, PP.Y(0) - 5, 'x', 's tm', 'end')
        + curva(K, PP, g, 'lg gr') + curva(K, PP, x => a * x + b, 'la gr')
        + K.t(332, 16, `p(x) = ${ptxt(p.p)}`, 's tg', 'end') + K.t(332, 34, `q(x) = ${ptxt([a, b])}`, 's ta', 'end')
        + K.t(8, 240, `meta: r(x) = ${ptxt(p.r)}`, 's tm', 'start');
      return h + K.f(f, curva(K, PP, ev(p.r), 'lo gr d') + curva(K, PP, ev(s), 'lf')
        + K.t(332, 52, `p + q = ${ptxt(s)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `$q(x) = ${ptxt([v.q1 - v.q0, v.q0], true)}$`,
    aviso(v, p) {
      const q = qDe(p), a = v.q1 - v.q0, b = v.q0;
      if (a === -q.a && b === -q.b) return 'Restaste al revés: si p + q = r, entonces q = r − p, no p − r.';
      if (b === q.b) return 'El término independiente ya cuadra; falta el coeficiente de x: mira cuánto sube q de x = 0 a x = 1.';
      if (a === q.a) return 'La inclinación de q ya cuadra; falta el término independiente, que es q(0).';
      return 'p + q todavía no es r. Suma coeficiente a coeficiente: el de x² ya coincide, mira el de x y el número solo.';
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------- un polinomio es la lista de sus coeficientes
  // Se arma la combinación a·p + b·q casilla por casilla.  params { p, q, a, b, metas, fichas, mira, trampas, ok }
  const yC = i => 58 + i * 46;
  XG.rotula('le-coeficientes', {
    slots: () => [0, 1, 2].map(i => ({ x: 236, y: yC(i), w: 64, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 196,
    texto: p => p.metas.join(', '),
    fondo: (K, p, f) => {
      const op = `${p.a === 1 ? '' : `${p.a}·`}p ${p.b < 0 ? '−' : '+'} ${Math.abs(p.b) === 1 ? '' : `${Math.abs(p.b)}·`}q`;
      let h = K.t(8, 16, `p = ${ptxt(p.p)}`, 's tg', 'start') + K.t(332, 16, `q = ${ptxt(p.q)}`, 's ta', 'end')
        + K.t(28, yC(1) + 5, `${p.a === 1 ? '' : p.a}`, 'tm', 'middle') + LK.vec(K, 38, 31, p.p, { h: 46, w: 34 })
        + K.t(104, yC(1) + 5, p.b < 0 ? '−' : '+', 'tm') + K.t(122, yC(1) + 5, Math.abs(p.b) === 1 ? '' : `${Math.abs(p.b)}`, 'tm')
        + LK.vec(K, 132, 31, p.q, { h: 46, w: 34 }) + K.t(192, yC(1) + 5, '=', 'tm')
        + LK.mat(K, 196, 31, [[''], [''], ['']], { h: 46, w: 66 })
        + ['x²', 'x', '1'].map((s, i) => K.t(300, yC(i) + 5, s, 's tm', 'start')).join('');
      return h + K.f(f, K.t(170, 192, `${op} = ${ptxt(p.metas.map(m => +m.replace('−', '-')))}`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return trap(p, i, q[i][0]) || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------- el cero (o el opuesto) de un espacio con operaciones raras
  // V = números positivos con u ⊕ v = u·v y k ⊙ u = uᵏ. Se arrastra z por la recta.  v { z } (pasos de 1/4)
  //   params { modo: 'cero' | 'opuesto', a, ini, ok }
  const ZX = x => 30 + x * 35, ZY = 150;
  const zMeta = p => (p.modo === 'cero' ? LK.F(1) : LK.F(1, p.a));
  const zq = z => LK.F(Math.round(z * 4), 4);
  XG.figura('le-cero-raro', {
    ini: p => ({ z: p.ini }),
    manijas: () => [{ k: 'z', min: 0, max: 4, paso: 0.25, rot: () => 'z', en: v => [ZX(v.z), ZY], de: x => (x - 30) / 35 }],
    ok: (v, p) => zq(v.z).n > 0 && LK.F.eq(zq(v.z), zMeta(p)),
    sol: p => ({ z: LK.F.val(zMeta(p)) }),
    texto: p => `$z = ${LK.ftex(zMeta(p))}$`,
    alto: () => 196, pie: 'Arrastra z por la recta de los positivos.',
    dib(v, K, p, f) {
      const z = zq(v.z), xs = p.modo === 'cero' ? [2, 3] : [p.a];
      let h = K.t(8, 16, 'V: los números positivos', 's tm', 'start') + K.t(8, 34, 'u ⊕ v = u·v   k ⊙ u = uᵏ', 's ta', 'start')
        + K.t(332, 16, p.modo === 'cero' ? 'busca el cero de V' : `busca el opuesto de ${p.a}`, 's tg', 'end')
        + K.l(ZX(0), ZY, ZX(8.6), ZY, 'lm') + K.ar(ZX(8.2), ZY, ZX(8.8), ZY, 'lm');
      for (let k = 0; k <= 8; k++) h += K.l(ZX(k), ZY - 5, ZX(k), ZY + 5, 'lm') + K.t(ZX(k), ZY + 20, `${k}`, 's tm');
      h += K.c(ZX(0), ZY, 4, 'ff') + K.t(ZX(0), ZY + 36, 'fuera de V', 's tf');
      if (p.modo !== 'cero') h += K.t(ZX(1), ZY - 52, 'cero de V', 's tm') + K.l(ZX(1), ZY - 46, ZX(1), ZY - 8, 'lm d');
      return h + K.f(f, xs.map((x, i) => {
        const r = LK.F.mul(x, z), rv = Math.min(8.4, LK.F.val(r)), y = ZY - 20 - i * 26, meta = p.modo === 'cero' ? x : 1, si = LK.F.eq(r, meta), et = `${x} ⊕ ${LK.ftxt(z)} = ${LK.ftxt(r)}${si ? ' ✓' : ' ✗'}`;
        return K.c(ZX(x), ZY, 4, 'fk') + K.ar(ZX(x), y, ZX(rv), y, si ? 'lo' : 'lf') + (ZX(Math.max(x, rv)) > 250 ? K.t(ZX(Math.min(x, rv)) - 8, y + 4, et, `s ${si ? 'to' : 'tf'}`, 'end') : K.t(ZX(Math.max(x, rv)) + 8, y + 4, et, `s ${si ? 'to' : 'tf'}`, 'start'));
      }).join(''));
    },
    lee: (v, p) => { const z = zq(v.z), x = p.modo === 'cero' ? 2 : p.a; return `$${x} \\oplus ${LK.ftex(z)} = ${x} \\cdot ${LK.ftex(z)} = ${LK.ftex(LK.F.mul(x, z))}$`; },
    aviso(v, p) {
      const z = zq(v.z);
      if (!z.n) return p.modo === 'cero' ? 'El 0 de siempre ni siquiera está en V, y 2 ⊕ 0 = 0, no 2: aquí el cero es otro número.' : 'El 0 no está en V: solo hay números positivos.';
      if (p.modo !== 'cero' && LK.F.eq(z, 1)) return `1 es el cero de V, no el opuesto: ${p.a} ⊕ 1 = ${p.a}, y debía dar el cero.`;
      if (p.modo !== 'cero' && LK.F.eq(z, p.a)) return `Ese es el mismo ${p.a}: ${p.a} ⊕ ${p.a} = ${p.a * p.a}, que no es el cero de V.`;
      const x = p.modo === 'cero' ? 2 : p.a, r = LK.F.mul(x, z);
      return p.modo === 'cero' ? `2 ⊕ ${LK.ftxt(z)} = ${LK.ftxt(r)}, no 2: el cero de V deja a todo vector igual.` : `${p.a} ⊕ ${LK.ftxt(z)} = ${LK.ftxt(r)}: tiene que dar el cero de V, que es 1.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- ¿qué regla falla? con el contraejemplo dibujado
  // Cada renglón: un conjunto con sus operaciones; se arrastra la regla que falla (o «es espacio»). Al comprobar sale el
  // contraejemplo, con dos flechas en un cuadrito.  params { filas: [{ t1, t2, ce, fig: [[x, y] original, [x, y] resultado] }], metas, fichas, mira, ok }
  const yA = i => 52 + i * 62;
  const mini = (K, cx, cy, a, b) => {
    const s = 5;
    return K.l(cx - 22, cy, cx + 22, cy, 'ls') + K.l(cx, cy - 22, cx, cy + 22, 'ls') + LK.flecha(K, cx, cy, cx + a[0] * s, cy - a[1] * s, 'lg') + LK.flecha(K, cx, cy, cx + b[0] * s, cy - b[1] * s, 'lf');
  };
  XG.rotula('le-axioma-roto', {
    slots: p => p.filas.map((_, i) => ({ x: 276, y: yA(i), w: 116, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '),
    alto: p => yA(p.filas.length - 1) + 44,
    fondo: (K, p, f) => K.t(8, 16, 'Cada renglón: un conjunto con su suma y su escalar.', 's tm', 'start') + p.filas.map((r, i) => {
      const y = yA(i);
      return (i ? K.l(8, y - 31, 332, y - 31, 'ls') : '') + K.t(8, y - 8, r.t1, 's', 'start') + K.t(8, y + 9, r.t2, 's ta', 'start')
        + K.f(f, K.t(8, y + 26, r.ce, 's tf', 'start') + (r.fig ? mini(K, 196, y - 2, r.fig[0], r.fig[1]) : ''));
    }).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return trap(p, i, q[i][0]) || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------- en movimiento: una señal es un vector y k·f la amplifica
  // Se fija k y al soltar la curva crece de f a k·f; el pico tiene que tocar la línea de la meta.
  //   tiro { q, c: [coeficientes en t], H: altura de la meta, r: k, et }
  const pico = c => { const a = LK.F(c[0]), b = LK.F(c[1]), t = LK.F.div(LK.F.neg(b), LK.F.mul(2, a)); return LK.F.add(LK.F.mul(a, LK.F.mul(t, t)), LK.F.add(LK.F.mul(b, t), c[2])); };
  XG.tiros('le-amplifica-senal', {
    perilla: t => ({ et: t.et || 'k: cuántas veces se amplifica', min: 0, max: 8, cara: v => v, lee: v => `k = ${v}` }),
    meta: t => t.r, alto: 190, ms: 1500, pie: 'Fija k y suelta: la señal se estira.',
    dib(t, v, K, p, f) {
      const P = caja(0, 4, -0.4 * t.H, 1.35 * t.H, 34, 24, 70, 140 / (1.75 * t.H)), g = ev(t.c), pk = LK.F.val(pico(t.c));
      let h = K.l(P.X(0), P.Y(0), P.X(4), P.Y(0), 'lm') + K.l(P.X(0), P.Y(P.y0), P.X(0), P.Y(P.y1), 'lm') + K.t(P.X(4), P.Y(0) + 14, 't', 's tm', 'end')
        + K.l(P.X(0), P.Y(t.H), P.X(4), P.Y(t.H), 'lo d') + K.t(332, P.Y(t.H) - 5, `meta: ${t.H}`, 's to', 'end')
        + curva(K, P, g, 'lg') + K.t(8, 16, `f(t) = ${ptxt(t.c).replace(/x/g, 't')}`, 's tg', 'start');
      if (v == null) return h;
      const k = 1 + (v - 1) * f, ok = v === t.r;
      return h + curva(K, P, x => k * g(x), `${f >= 1 ? (ok ? 'lo' : 'lf') : 'la'} gr`)
        + K.f(f * 3 - 2, K.t(332, 186, `pico de ${v}·f: ${v}·${LK.ftxt(pico(t.c))} = ${LK.ftxt(LK.F.mul(v, pico(t.c)))}`, `s ${ok ? 'to' : 'tf'}`, 'end'))
        + (pk ? '' : '');
    },
    falla: (t, v) => { const r = LK.F.mul(v, pico(t.c)), H = LK.F(t.H); return LK.F.val(r) > t.H ? `Con k = ${v} el pico sube a ${LK.ftxt(r)}: se pasa de ${t.H}.` : `Con k = ${v} el pico llega a ${LK.ftxt(r)}: no alcanza ${LK.ftxt(H)}.`; },
    cuenta: t => `$${t.r} \\cdot ${LK.ftex(pico(t.c))} = ${t.H}$`,
  });
})();
;
//#archivo js/games/lin-escena-18.js
// Álgebra Lineal · juegos de la lección lin-18 «Subespacios» (spec 2026-12-07-curso-algebra-lineal). Un subespacio es un trozo del
// espacio que contiene el cero y no se deja escapar al sumar ni al escalar: rectas y planos por el origen, intersecciones, matrices
// y polinomios con una condición. Armazones de figura-kit.js con el kit LK; sin lienzo ni colores propios.
(() => {
  const sg = n => LK.menos(String(n));
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, L, T, ux, uy, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const cuadro = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const curva = (K, P, g, cls) => {
    let h = '', t = [];
    const fin = () => { if (t.length > 1) h += K.pl(t, cls); t = []; };
    for (let i = 0; i <= 80; i++) { const x = P.x0 + (P.x1 - P.x0) * i / 80, y = g(x); if (y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) t.push([P.X(x), P.Y(y)]); else fin(); }
    fin();
    return h;
  };
  const ev = c => x => c.reduce((s, a) => s * x + a, 0);
  const ptxt = (c, tex = false) => {
    const n = c.length - 1, m = tex ? '-' : '−';
    let s = '';
    c.forEach((a, i) => {
      if (!a) return;
      const k = n - i, A = Math.abs(a), t = `${A === 1 && k ? '' : A}${k === 0 ? '' : k === 1 ? 'x' : tex ? `x^${k}` : 'x²'}`;
      s += s ? ` ${a < 0 ? m : '+'} ${t}` : `${a < 0 ? m : ''}${t}`;
    });
    return s || '0';
  };
  const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  // Dos direcciones (de largo L) que generan el plano perpendicular a n, para dibujarlo.
  const base2 = (n, L = 2.6) => {
    const e = Math.abs(n[0]) <= Math.abs(n[1]) && Math.abs(n[0]) <= Math.abs(n[2]) ? [1, 0, 0] : Math.abs(n[1]) <= Math.abs(n[2]) ? [0, 1, 0] : [0, 0, 1];
    const u = cruz(n, e), v = cruz(n, u), nu = Math.hypot(...u), nv = Math.hypot(...v);
    return [u.map(x => x * L / nu), v.map(x => x * L / nv)];
  };
  const C3 = LK.p3({ cx: 170, cy: 104, u: 21, az: 35, el: 22 });

  // ------------------------------------------------------------------ una recta del plano: ¿pasa por el cero y por w?
  // Se arrastran dos puntos de la recta (en x = 0 y en x = xs).  v { b, m }   params { w, xs, ini, ok }
  const PR = caja(-4, 4, -7, 7, 26, 14, 36, 14);
  const pasaW = (v, p) => LK.F.eq(LK.F.add(v.b, LK.F.mul(LK.F.div(v.m - v.b, p.xs), p.w[0])), p.w[1]);
  XG.figura('le-recta-por-cero', {
    ini: p => ({ b: p.ini[0], m: p.ini[1] }),
    manijas: p => [
      { k: 'b', min: -7, max: 7, paso: 1, en: v => [PR.X(0), PR.Y(v.b)], de: (x, y) => PR.y1 - (y - PR.T) / PR.uy },
      { k: 'm', min: -7, max: 7, paso: 1, en: v => [PR.X(p.xs), PR.Y(v.m)], de: (x, y) => PR.y1 - (y - PR.T) / PR.uy }],
    ok: (v, p) => v.b === 0 && pasaW(v, p),
    sol: p => ({ b: 0, m: LK.F.div(p.w[1] * p.xs, p.w[0]).n }),
    texto: p => `$y = ${LK.ftex(LK.F(p.w[1], p.w[0]))}x$`,
    alto: () => 226, pie: 'Arrastra los dos puntos de la recta.',
    dib(v, K, p, f) {
      const k = LK.F.div(v.m - v.b, p.xs), g = x => v.b + LK.F.val(k) * x, sub = v.b === 0, w = pasaW(v, p);
      let h = cuadro(K, PR) + curva(K, PR, g, 'la gr') + K.c(PR.X(p.w[0]), PR.Y(p.w[1]), 6, 'fk') + K.t(PR.X(p.w[0]) + 9, PR.Y(p.w[1]) - 6, 'w', 's', 'start')
        + K.t(8, 220, `y = ${LK.ftxt(k)}x ${v.b < 0 ? '−' : '+'} ${Math.abs(v.b)}`, 's ta', 'start');
      let r = K.c(PR.X(0), PR.Y(0), 6, sub ? 'fo' : 'ff') + K.t(332, 16, sub ? 'contiene el 0 ✓' : 'no contiene el 0 ✗', `s ${sub ? 'to' : 'tf'}`, 'end')
        + K.t(332, 34, w ? 'contiene a w ✓' : 'no contiene a w ✗', `s ${w ? 'to' : 'tf'}`, 'end');
      if (!sub) {   // dos puntos de la recta y su suma, que se escapa
        const a = [1, g(1)], c = [-1, g(-1)], s = [a[0] + c[0], a[1] + c[1]];
        if (Math.abs(s[1]) <= 7) r += K.c(PR.X(a[0]), PR.Y(a[1]), 4, 'fg') + K.c(PR.X(c[0]), PR.Y(c[1]), 4, 'fg') + K.c(PR.X(s[0]), PR.Y(s[1]), 5, 'ff') + K.t(PR.X(s[0]) - 8, PR.Y(s[1]) + 16, 'suma', 's tf', 'end');
      }
      return h + K.f(f, r);
    },
    lee: (v, p) => `$y = ${LK.ftex(LK.F.div(v.m - v.b, p.xs))}x + (${v.b})$`,
    aviso: (v, p) => (v.b !== 0 ? 'La recta no pasa por el origen: le falta el cero, así que no puede ser subespacio.' : 'Ya pasa por el origen y es subespacio, pero w no está en ella: gírala.'),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ un plano de ℝ³ por el origen que contenga a w
  // Plano a·x + b·y + c·z = d con a y b fijos; se eligen c y d.  v { c, d }   params { n: [a, b], w, ini, ok }
  const cdSol = p => ({ c: LK.F.div(-(p.n[0] * p.w[0] + p.n[1] * p.w[1]), p.w[2]).n, d: 0 });
  const plTxt = (p, c, d, tex) => `${p.n[0]}x ${p.n[1] < 0 ? (tex ? '-' : '−') : '+'} ${Math.abs(p.n[1])}y ${c < 0 ? (tex ? '-' : '−') : '+'} ${Math.abs(c)}z = ${tex ? d : sg(d)}`;
  XG.figura('le-plano-ajusta', {
    ini: p => ({ c: p.ini[0], d: p.ini[1] }),
    manijas: () => [{ k: 'c', min: -4, max: 4, paso: 1, et: 'c, el coeficiente de z' }, { k: 'd', min: -4, max: 4, paso: 1, et: 'd, el término' }],
    ok: (v, p) => { const s = cdSol(p); return v.c === s.c && v.d === 0; },
    sol: p => cdSol(p),
    texto: p => `$${plTxt(p, cdSol(p).c, 0, true)}$`,
    alto: () => 286,
    dib(v, K, p, f) {
      const n = [p.n[0], p.n[1], v.c], nn = n[0] * n[0] + n[1] * n[1] + n[2] * n[2], o = n.map(x => x * v.d / nn), [a, b] = base2(n);
      const cero = v.d === 0, pw = p.n[0] * p.w[0] + p.n[1] * p.w[1] + v.c * p.w[2], w = pw === v.d;
      let h = LK.ejes3(K, C3, 3.6) + LK.plano3(K, C3, a, b, o, 'fa', 1) + LK.recta3(K, C3, o, a, -1, 1, 'la') + LK.recta3(K, C3, o, b, -1, 1, 'la');
      const O = C3.P([0, 0, 0]), W = C3.P(p.w);
      h += K.c(O[0], O[1], 4, 'fk') + LK.flecha(K, O[0], O[1], W[0], W[1], 'lo', 'w') + K.t(8, 16, plTxt(p, v.c, v.d), 's ta', 'start');
      return h + K.f(f, K.c(O[0], O[1], 7, cero ? 'fo' : 'ff') + K.t(332, 16, cero ? '0 está en el plano ✓' : 'el 0 no está ✗', `s ${cero ? 'to' : 'tf'}`, 'end')
        + K.t(332, 34, `en w: ${sg(pw)} ${w ? '= d ✓' : '≠ d ✗'}`, `s ${w ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$${plTxt(p, v.c, v.d, true)}$`,
    aviso: (v, p) => (v.d !== 0 ? 'Con d distinto de cero el origen no cumple la ecuación: el plano no pasa por el 0.' : `Ya pasa por el origen, pero w no cumple la ecuación: en w da ${sg(p.n[0] * p.w[0] + p.n[1] * p.w[1] + v.c * p.w[2])}.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- la unión de dos rectas no es cerrada bajo la suma
  // Rectas y = m1·x, y = m2·x; u en la primera, v en la segunda. Se arrastra w hasta u + v.  v { x, y }
  //   params { m1, m2, u, v, ini, ok }
  const PU = LK.plano({ x0: -5, x1: 5, y0: -5, y1: 5 }, 170, 124, 20);
  const enL = (m, x, y) => y === m * x;
  XG.figura('le-union-rectas', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-5, -5], max: [5, 5], paso: 1, rot: () => 'w', en: v => [PU.X(v.x), PU.Y(v.y)], de: (x, y) => [(x - PU.ox) / PU.u, (PU.oy - y) / PU.u] }],
    ok: (v, p) => v.x === p.u[0] + p.v[0] && v.y === p.u[1] + p.v[1],
    sol: p => ({ x: p.u[0] + p.v[0], y: p.u[1] + p.v[1] }),
    texto: p => `$\\mathbf{u} + \\mathbf{v} = (${p.u[0] + p.v[0]}, ${p.u[1] + p.v[1]})$`,
    alto: () => 240, pie: 'Arrastra la punta de w.',
    dib(v, K, p, f) {
      const O = [PU.X(0), PU.Y(0)], s = [p.u[0] + p.v[0], p.u[1] + p.v[1]], fuera = !enL(p.m1, ...s) && !enL(p.m2, ...s);
      let h = LK.rejilla(K, PU) + curva(K, PU, x => p.m1 * x, 'lg gr') + curva(K, PU, x => p.m2 * x, 'lo gr')
        + K.t(8, 16, `L₁: y = ${p.m1 === 1 ? '' : p.m1 === -1 ? '−' : sg(p.m1)}x`, 's tg', 'start') + K.t(8, 34, `L₂: y = ${p.m2 === 1 ? '' : p.m2 === -1 ? '−' : sg(p.m2)}x`, 's to', 'start')
        + LK.flecha(K, ...O, PU.X(p.u[0]), PU.Y(p.u[1]), 'lg', 'u') + LK.flecha(K, ...O, PU.X(p.v[0]), PU.Y(p.v[1]), 'lo', 'v') + LK.flecha(K, ...O, PU.X(v.x), PU.Y(v.y), 'la gr');
      return h + K.f(f, LK.flecha(K, PU.X(p.u[0]), PU.Y(p.u[1]), PU.X(s[0]), PU.Y(s[1]), 'lo d') + K.c(PU.X(s[0]), PU.Y(s[1]), 6, 'ff')
        + K.t(332, 16, fuera ? 'u + v no está en L₁ ni en L₂' : 'u + v cae en una recta', `s ${fuera ? 'tf' : 'to'}`, 'end') + K.t(332, 34, 'la unión no es cerrada', 's tf', 'end'));
    },
    lee: v => `$\\mathbf{w} = (${v.x}, ${v.y})$`,
    aviso(v, p) {
      const es = (a, b) => v.x === a && v.y === b;
      if (es(p.u[0] - p.v[0], p.u[1] - p.v[1]) || es(p.v[0] - p.u[0], p.v[1] - p.u[1])) return 'Eso es una resta: u + v suma componente con componente.';
      if (enL(p.m1, v.x, v.y) || enL(p.m2, v.x, v.y)) return 'Ese punto está sobre una de las rectas, pero no es u + v: suma las componentes.';
      return 'w todavía no es u + v: pon la cola de v en la punta de u.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- las tres pruebas, en orden: cero, suma, escalar
  // Cada renglón: un conjunto; se arrastra la primera prueba que falla, o «subespacio». Al comprobar se encienden las tres
  // luces de la prueba y sale el contraejemplo.  params { filas: [{ t1, t2, ce, luces: [cero, suma, escalar] }], metas, fichas, mira, ok }
  const yT = i => 54 + i * 60;
  XG.rotula('le-criterio-tres', {
    slots: p => p.filas.map((_, i) => ({ x: 270, y: yT(i), w: 124, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '),
    alto: p => yT(p.filas.length - 1) + 44,
    fondo: (K, p, f) => K.t(8, 16, 'Pruebas en orden: cero, suma, escalar.', 's tm', 'start') + p.filas.map((r, i) => {
      const y = yT(i);
      return (i ? K.l(8, y - 30, 332, y - 30, 'ls') : '') + K.t(8, y - 8, r.t1, 's', 'start') + K.t(8, y + 9, r.t2, 's ta', 'start')
        + K.f(f, K.t(8, y + 25, r.ce, 's tm', 'start') + ['0', '+', 'k'].map((s, j) => K.c(170 + j * 13, y - 12, 5.5, r.luces[j] ? 'fo' : 'ff') + K.t(170 + j * 13, y + 4, s, 's tm')).join(''));
    }).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- la intersección de dos planos por el origen
  // Se eligen a y b de la dirección d = (a, b, 1) hasta que la recta quede en los dos planos.  v { a, b }
  //   params { n1, n2, ini, ok }
  const dSol = p => { const d = cruz(p.n1, p.n2); return { a: LK.F.div(d[0], d[2]).n, b: LK.F.div(d[1], d[2]).n }; };
  const pTxt = n => { let s = ''; n.forEach((a, i) => { if (!a) return; const t = `${Math.abs(a) === 1 ? '' : Math.abs(a)}${'xyz'[i]}`; s += s ? ` ${a < 0 ? '−' : '+'} ${t}` : `${a < 0 ? '−' : ''}${t}`; }); return `${s} = 0`; };
  XG.figura('le-corte-planos', {
    ini: p => ({ a: p.ini[0], b: p.ini[1] }),
    manijas: () => [{ k: 'a', min: -4, max: 4, paso: 1, et: 'a, primera componente de d' }, { k: 'b', min: -4, max: 4, paso: 1, et: 'b, segunda componente de d' }],
    ok: (v, p) => { const s = dSol(p); return v.a === s.a && v.b === s.b; },
    sol: p => dSol(p),
    texto: p => { const s = dSol(p); return `$\\mathbf{d} = (${s.a}, ${s.b}, 1)$`; },
    alto: () => 286,
    dib(v, K, p, f) {
      const d = [v.a, v.b, 1], s = dSol(p), t = [s.a, s.b, 1], k = 2.4 / Math.hypot(...d), k2 = 2.4 / Math.hypot(...t), d1 = LK.dot(p.n1, d), d2 = LK.dot(p.n2, d);
      const [a1, b1] = base2(p.n1, 2.4), [a2, b2] = base2(p.n2, 2.4);
      let h = LK.ejes3(K, C3, 3.6) + LK.plano3(K, C3, a1, b1, [0, 0, 0], 'fg', 1) + LK.plano3(K, C3, a2, b2, [0, 0, 0], 'fa', 1)
        + LK.recta3(K, C3, [0, 0, 0], d, -k, k, 'lf gr') + K.t(8, 16, `Π₁: ${pTxt(p.n1)}`, 's tg', 'start') + K.t(8, 34, `Π₂: ${pTxt(p.n2)}`, 's ta', 'start')
        + K.t(332, 16, `d = (${sg(v.a)}, ${sg(v.b)}, 1)`, 's tf', 'end');
      const o1 = LK.F.cero(d1), o2 = LK.F.cero(d2);
      return h + K.f(f, LK.recta3(K, C3, [0, 0, 0], t, -k2, k2, 'lo gr') + K.t(332, 34, `n₁·d = ${LK.ftxt(d1)} ${o1 ? '✓' : '✗'}`, `s ${o1 ? 'to' : 'tf'}`, 'end')
        + K.t(332, 52, `n₂·d = ${LK.ftxt(d2)} ${o2 ? '✓' : '✗'}`, `s ${o2 ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\mathbf{n}_1 \\cdot \\mathbf{d} = ${LK.ftex(LK.dot(p.n1, [v.a, v.b, 1]))}$, $\\mathbf{n}_2 \\cdot \\mathbf{d} = ${LK.ftex(LK.dot(p.n2, [v.a, v.b, 1]))}$`,
    aviso(v, p) {
      const d = [v.a, v.b, 1], o1 = LK.F.cero(LK.dot(p.n1, d)), o2 = LK.F.cero(LK.dot(p.n2, d));
      return o1 ? 'La recta ya está en el primer plano, pero se sale del segundo.' : o2 ? 'La recta ya está en el segundo plano, pero se sale del primero.' : 'La recta no está en ninguno de los dos planos: debe cumplir las dos ecuaciones.';
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------- polinomios con una raíz fija: un subespacio de P₂
  // W = { p : p(x0) = 0 }. Se sube o baja q (q + c) hasta que esté en W; al comprobar, p + q y 2q también pasan por el punto.
  //   v { c }   params { x0, p, q (con q(0) = 0), ini, ok }
  const PW = caja(-1, 4, -6, 6, 30, 22, 56, 16);
  const cW = p => -ev([...p.q, 0])(p.x0);
  XG.figura('le-pasa-por-dos', {
    ini: p => ({ c: p.ini }),
    manijas: () => [{ k: 'c', min: -6, max: 6, paso: 1, rot: () => 'q', en: v => [PW.X(0), PW.Y(v.c)], de: (x, y) => PW.y1 - (y - PW.T) / PW.uy }],
    ok: (v, p) => v.c === cW(p),
    sol: p => ({ c: cW(p) }),
    texto: p => `$q(x) = ${ptxt([p.q[0], p.q[1], cW(p)], true)}$`,
    alto: () => 240, pie: 'Sube o baja la curva q.',
    dib(v, K, p, f) {
      const q = [p.q[0], p.q[1], v.c], g = ev(q), en = g(p.x0) === 0;
      let h = cuadro(K, PW) + K.c(PW.X(p.x0), PW.Y(0), 6, 'fk') + K.t(PW.X(p.x0), PW.Y(0) + 18, `x = ${p.x0}`, 's tm')
        + curva(K, PW, ev(p.p), 'lg gr') + curva(K, PW, g, 'la gr')
        + K.t(8, 234, `p = ${ptxt(p.p)}`, 's tg', 'start') + K.t(332, 234, `q = ${ptxt(q)}`, 's ta', 'end');
      const s = p.p.map((a, i) => a + q[i]);
      return h + K.f(f, curva(K, PW, ev(s), 'lo d') + curva(K, PW, x => 2 * g(x), 'lf d')
        + K.t(332, 16, `q(${p.x0}) = ${sg(g(p.x0))} ${en ? '✓' : '✗'}`, `s ${en ? 'to' : 'tf'}`, 'end') + K.t(332, 34, en ? 'p + q y 2q también pasan' : 'q no está en W', `s ${en ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$q(${p.x0}) = ${ev([p.q[0], p.q[1], v.c])(p.x0)}$`,
    aviso: (v, p) => `q todavía no pasa por (${p.x0}, 0): en x = ${p.x0} vale ${sg(ev([p.q[0], p.q[1], v.c])(p.x0))}, y en W tiene que valer 0.`,
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------- en movimiento: una sonda que solo viaja por gen{u}
  // La recta por el origen con dirección u es un subespacio: escalar u nunca saca a la sonda de ella.
  //   tiro { q, u, P, r }
  const PS = caja(-8, 8, -5, 5, 26, 22, 18, 15);
  XG.tiros('le-sonda-recta', {
    perilla: () => ({ et: 'k: la sonda va a k·u', min: -4, max: 5, cara: v => v, lee: v => `k = ${v}` }),
    meta: t => t.r, alto: 190, ms: 1500, pie: 'Fija k y suelta la sonda.',
    dib(t, v, K, p, f) {
      const O = [PS.X(0), PS.Y(0)], L = Math.min(t.u[0] ? 8 / Math.abs(t.u[0]) : 99, t.u[1] ? 5 / Math.abs(t.u[1]) : 99);
      let h = cuadro(K, PS) + K.l(PS.X(-L * t.u[0]), PS.Y(-L * t.u[1]), PS.X(L * t.u[0]), PS.Y(L * t.u[1]), 'lm d')
        + LK.flecha(K, ...O, PS.X(t.u[0]), PS.Y(t.u[1]), 'lg', 'u') + K.c(PS.X(t.P[0]), PS.Y(t.P[1]), 7, 'fo') + K.t(PS.X(t.P[0]), PS.Y(t.P[1]) - 11, 'estación', 's to');
      if (v == null) return h;
      const x = v * t.u[0] * f, y = v * t.u[1] * f, bien = v === t.r, cx = Math.max(-8, Math.min(8, x)), cy = Math.max(-5, Math.min(5, y));
      return h + K.l(...O, PS.X(cx), PS.Y(cy), 'la gr') + K.c(PS.X(cx), PS.Y(cy), 6, f >= 1 ? (bien ? 'fo' : 'ff') : 'fA')
        + K.f(f * 3 - 2, K.t(332, 186, `${v}·u = (${sg(v * t.u[0])}, ${sg(v * t.u[1])})`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => `Con k = ${v} la sonda queda en (${sg(v * t.u[0])}, ${sg(v * t.u[1])}): sigue en la recta, pero no en la estación.`,
    cuenta: t => `$${t.r}\\,(${t.u.join(', ')}) = (${t.P.join(', ')})$`,
  });
})();
;
//#archivo js/games/lin-escena-19.js
// Álgebra Lineal · juegos de la lección lin-19 «Espacio generado» (spec 2026-12-07-curso-algebra-lineal). El generado de unos
// vectores son todas sus combinaciones: con polinomios se mezclan curvas, con matrices se pesan casillas y en ℝ³ dos vectores
// barren un plano. Armazones de figura-kit.js con el kit LK; sin lienzo ni colores propios.
(() => {
  const sg = n => LK.menos(String(n));
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, L, T, ux, uy, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const cuadro = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const curva = (K, P, g, cls) => {
    let h = '', t = [];
    const fin = () => { if (t.length > 1) h += K.pl(t, cls); t = []; };
    for (let i = 0; i <= 80; i++) { const x = P.x0 + (P.x1 - P.x0) * i / 80, y = g(x); if (y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) t.push([P.X(x), P.Y(y)]); else fin(); }
    fin();
    return h;
  };
  const ev = c => x => c.reduce((s, a) => s * x + a, 0);
  const ptxt = (c, tex = false) => {
    const n = c.length - 1, m = tex ? '-' : '−';
    let s = '';
    c.forEach((a, i) => {
      if (!a) return;
      const k = n - i, A = Math.abs(a), t = `${A === 1 && k ? '' : A}${k === 0 ? '' : k === 1 ? 'x' : tex ? `x^${k}` : 'x²'}`;
      s += s ? ` ${a < 0 ? m : '+'} ${t}` : `${a < 0 ? m : ''}${t}`;
    });
    return s || '0';
  };
  const comb = (a, p, b, q) => p.map((x, i) => LK.F.add(LK.F.mul(a, x), LK.F.mul(b, q[i])).n);
  const igual = (u, w) => u.every((x, i) => x === w[i]);
  // Recta P0 + t·d recortada al cuadro (Liang-Barsky), o null.
  const recorta = (P, p0, d) => {
    let t0 = -1e9, t1 = 1e9;
    for (const [q, dd, lo, hi] of [[p0[0], d[0], P.x0, P.x1], [p0[1], d[1], P.y0, P.y1]]) {
      if (Math.abs(dd) < 1e-12) { if (q < lo || q > hi) return null; continue; }
      let a = (lo - q) / dd, b = (hi - q) / dd; if (a > b) [a, b] = [b, a];
      t0 = Math.max(t0, a); t1 = Math.min(t1, b);
    }
    return t0 < t1 ? [[p0[0] + t0 * d[0], p0[1] + t0 * d[1]], [p0[0] + t1 * d[0], p0[1] + t1 * d[1]]] : null;
  };

  // --------------------------------------------------------- b como combinación de dos polinomios: c₁p₁ + c₂p₂ = b
  // Dos perillas, una por peso; la curva de la mezcla se mueve en vivo y al comprobar aparece b.  v { c1, c2 }
  //   params { p1, p2, b, ini, ok }
  const PC = caja(-2, 3, -6, 8, 30, 18, 56, 12);
  const pesos = p => { for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) if (igual(comb(a, p.p1, b, p.p2), p.b)) return { c1: a, c2: b }; return null; };
  XG.figura('le-combina-curvas', {
    ini: p => ({ c1: p.ini[0], c2: p.ini[1] }),
    manijas: () => [{ k: 'c1', min: -4, max: 4, paso: 1, et: 'c₁, el peso de p₁' }, { k: 'c2', min: -4, max: 4, paso: 1, et: 'c₂, el peso de p₂' }],
    ok: (v, p) => igual(comb(v.c1, p.p1, v.c2, p.p2), p.b),
    sol: p => pesos(p),
    texto: p => { const s = pesos(p); return `$c_1 = ${s.c1}$, $c_2 = ${s.c2}$`; },
    alto: () => 286,
    dib(v, K, p, f) {
      const m = comb(v.c1, p.p1, v.c2, p.p2), bien = igual(m, p.b);
      let h = cuadro(K, PC) + curva(K, PC, ev(p.p1), 'lg') + curva(K, PC, ev(p.p2), 'lo') + curva(K, PC, ev(m), 'la gr')
        + K.t(8, 12, `p₁ = ${ptxt(p.p1)}`, 's tg', 'start') + K.t(332, 12, `p₂ = ${ptxt(p.p2)}`, 's to', 'end')
        + K.t(8, 200, `c₁p₁ + c₂p₂ = ${ptxt(m)}`, 's ta', 'start');
      return h + K.f(f, curva(K, PC, ev(p.b), 'lf gr d') + K.t(332, 200, `b = ${ptxt(p.b)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$${v.c1}\\,p_1 + (${v.c2})\\,p_2 = ${ptxt(comb(v.c1, p.p1, v.c2, p.p2), true)}$`,
    aviso(v, p) {
      const s = pesos(p);
      if (v.c1 === -s.c1 && v.c2 === -s.c2) return 'Tienes los dos pesos con el signo cambiado: esa mezcla da −b.';
      if (v.c1 === s.c1) return 'El peso de p₁ ya sirve; ajusta el de p₂ mirando un coeficiente que solo tenga p₂.';
      if (v.c2 === s.c2) return 'El peso de p₂ ya sirve; ajusta el de p₁ mirando un coeficiente que solo tenga p₁.';
      return 'La mezcla todavía no es b. Iguala coeficiente a coeficiente: cada potencia de x da una ecuación.';
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- ¿b está en el plano gen{u, v}? se ajusta su altura
  // u y v barren un plano por el origen; b = (b₁, b₂, z) y se elige z.  v { z }   params { u, v, b2: [b₁, b₂], ini, ok }
  const C3 = LK.p3({ cx: 170, cy: 108, u: 19, az: 35, el: 20 });
  const ab = p => { const M = LK.inv([[p.u[0], p.v[0]], [p.u[1], p.v[1]]]), [a, b] = LK.av(M, p.b2); return [a, b]; };
  const zSol = p => { const [a, b] = ab(p); return LK.F.add(LK.F.mul(a, p.u[2]), LK.F.mul(b, p.v[2])).n; };
  XG.figura('le-altura-en-plano', {
    ini: p => ({ z: p.ini }),
    manijas: () => [{ k: 'z', min: -6, max: 6, paso: 1, et: 'z, la tercera componente de b' }],
    ok: (v, p) => v.z === zSol(p),
    sol: p => ({ z: zSol(p) }),
    texto: p => `$z = ${zSol(p)}$`,
    alto: () => 250,
    dib(v, K, p, f) {
      const [a, b] = ab(p).map(LK.F.val), bb = [...p.b2, v.z], O = C3.P([0, 0, 0]), B = C3.P(bb), pie = [...p.b2, zSol(p)], Pp = C3.P(pie), bien = v.z === zSol(p);
      const au = p.u.map(x => x * a), U = C3.P(p.u), V = C3.P(p.v), AU = C3.P(au);
      let h = LK.ejes3(K, C3, 3.4) + LK.plano3(K, C3, p.u, p.v, [0, 0, 0], 'fa', 2.4)
        + LK.flecha(K, ...O, ...U, 'lg', 'u') + LK.flecha(K, ...O, ...V, 'lo', 'v') + LK.flecha(K, ...O, ...B, 'la gr', 'b')
        + K.t(8, 16, `u = (${p.u.map(sg).join(', ')})`, 's tg', 'start') + K.t(8, 34, `v = (${p.v.map(sg).join(', ')})`, 's to', 'start')
        + K.t(332, 16, `b = (${bb.map(sg).join(', ')})`, 's ta', 'end');
      return h + K.f(f, LK.flecha(K, ...O, ...AU, 'lg d') + LK.flecha(K, ...AU, ...Pp, 'lo d') + K.c(...Pp, 5, 'fo') + K.l(...B, ...Pp, 'lf d')
        + K.t(332, 34, `${LK.ftxt(ab(p)[0])}u + ${LK.ftxt(ab(p)[1])}v = (${pie.map(sg).join(', ')})`, 's to', 'end')
        + K.t(332, 52, bien ? 'b está en el plano ✓' : 'b se sale del plano ✗', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `$\\mathbf{b} = (\\ldots, ${v.z})$`,
    aviso: (v, p) => `Con z = ${sg(v.z)} b se sale del plano. Halla primero los pesos de u y v con las dos primeras componentes.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- pesos de tres matrices: T = a·E₁ + b·E₂ + c·E₃
  // Se arrastra a cada hueco el peso de su matriz.  params { E: [E₁, E₂, E₃], T, metas, fichas, mira, trampas, ok }
  const SX = [28, 140, 252];
  const sumaM = (E, k) => E[0].map((r, i) => r.map((_, j) => E.reduce((s, M, n) => LK.F.add(s, LK.F.mul(k[n], M[i][j])), LK.F(0)).n));
  XG.rotula('le-pesos-matrices', {
    slots: () => SX.map(x => ({ x, y: 128, w: 40, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 216,
    texto: p => `$a = ${p.metas[0]}$, $b = ${p.metas[1]}$, $c = ${p.metas[2]}$`.replace(/−/g, '-'),
    fondo: (K, p, f) => {
      let h = K.t(118, 52, 'T =', 'tm', 'end') + LK.mat(K, 126, 20, p.T, { w: 26 });
      SX.forEach((x, n) => { h += K.t(x, 100, 'abc'[n], 's tm') + LK.mat(K, x + 24, 102, p.E[n], { w: 22 }) + K.t(x + 53, 172, `E${'₁₂₃'[n]}`, 's tm') + (n < 2 ? K.t(x + 106, 134, '+', 'tm') : ''); });
      const k = p.metas.map(m => +m.replace('−', '-')), R = sumaM(p.E, k);
      return h + K.f(f, K.t(170, 202, `${k[0]}E₁ + (${sg(k[1])})E₂ + (${sg(k[2])})E₃ = [${R.map(r => r.map(sg).join(' ')).join(' ; ')}]`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------------- ¿qué generan? una recta, un plano o todo ℝ³
  // Cada renglón: unos vectores de ℝ³; se arrastra lo que generan. Al comprobar sale el rango y el dibujo de lo generado.
  //   params { filas: [[vectores]], metas, fichas, mira, ok }
  const yG = i => 52 + i * 58;
  const MC = (cx, cy) => LK.p3({ cx, cy, u: 7, az: 35, el: 22 });
  const forma = (K, vs, cx, cy) => {
    const C = MC(cx, cy), r = LK.rango(vs), O = C.P([0, 0, 0]);
    let h = LK.ejes3(K, C, 2.6).replace(/<text[^>]*>[^<]*<\/text>/g, '');
    if (r === 1) { const d = vs.find(w => w.some(x => x)), k = 2.4 / Math.hypot(...d); h += LK.recta3(K, C, [0, 0, 0], d, -k, k, 'la gr'); }
    if (r === 2) { const [a, b] = LK.rref(LK.T(vs)).piv.map(j => vs[j]), ka = 2 / Math.hypot(...a), kb = 2 / Math.hypot(...b); h += LK.plano3(K, C, a.map(x => x * ka), b.map(x => x * kb), [0, 0, 0], 'fa', 1); }
    if (r === 3) h += K.c(cx, cy, 15, 'fa');
    return h + K.c(...O, 2.5, 'fk');
  };
  XG.rotula('le-que-genera', {
    slots: p => p.filas.map((_, i) => ({ x: 280, y: yG(i), w: 100, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '),
    alto: p => yG(p.filas.length - 1) + 36,
    fondo: (K, p, f) => K.t(8, 16, 'Vectores de ℝ³: ¿qué generan?', 's tm', 'start') + p.filas.map((vs, i) => {
      const y = yG(i), t = vs.map(w => `(${w.map(sg).join(', ')})`), r = LK.rango(vs);
      return (i ? K.l(8, y - 29, 332, y - 29, 'ls') : '') + K.t(8, y - 4, t.slice(0, 2).join(', ') + (t.length > 2 ? ',' : ''), 's', 'start') + (t[2] ? K.t(8, y + 13, t[2], 's', 'start') : '')
        + K.f(f, (t[2] ? K.t(96, y + 13, `rango ${r}`, 's to', 'start') : K.t(8, y + 13, `rango ${r}`, 's to', 'start')) + forma(K, vs, 204, y));
    }).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------- el coeficiente que falta para que p esté en el generado
  // p tiene un coeficiente desconocido (el de la posición k); se elige con la regla.  v { a }
  //   params { g1, g2, p: [.., null, ..], k, ini, ok }
  const PF = caja(-2, 2, -6, 10, 46, 16, 62, 11);
  const faltante = p => {
    const kn = [0, 1, 2].filter(i => i !== p.k), M = LK.inv(kn.map(i => [p.g1[i], p.g2[i]])), [a, b] = LK.av(M, kn.map(i => p.p[i]));
    return { a, b, x: LK.F.add(LK.F.mul(a, p.g1[p.k]), LK.F.mul(b, p.g2[p.k])).n };
  };
  const conA = (p, a) => p.p.map((c, i) => (i === p.k ? a : c));
  XG.figura('le-coef-faltante', {
    ini: p => ({ a: p.ini }),
    manijas: () => [{ k: 'a', min: -6, max: 8, paso: 1, et: 'a, el coeficiente que falta' }],
    ok: (v, p) => v.a === faltante(p).x,
    sol: p => ({ a: faltante(p).x }),
    texto: p => `$a = ${faltante(p).x}$`,
    alto: () => 250,
    dib(v, K, p, f) {
      const q = conA(p, v.a), s = faltante(p), bien = v.a === s.x, c = comb(s.a, p.g1, s.b, p.g2);
      let h = cuadro(K, PF) + curva(K, PF, ev(p.g1), 'lg') + curva(K, PF, ev(p.g2), 'lo') + curva(K, PF, ev(q), 'la gr')
        + K.t(8, 12, `g₁ = ${ptxt(p.g1)}`, 's tg', 'start') + K.t(332, 12, `g₂ = ${ptxt(p.g2)}`, 's to', 'end') + K.t(8, 200, `p = ${ptxt(q)}`, 's ta', 'start');
      return h + K.f(f, curva(K, PF, ev(c), 'lf d') + K.t(332, 200, `${LK.ftxt(s.a)}g₁ + ${LK.ftxt(s.b)}g₂ = ${ptxt(c)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$p = ${ptxt(conA(p, v.a), true)}$`,
    aviso: v => `Con a = ${sg(v.a)} ninguna mezcla de g₁ y g₂ da p. Usa los dos coeficientes que ya conoces para hallar los pesos.`,
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------- dos vectores que generan una recta en vez de todo el plano
  // u fijo; v = (vx, k) con k en una perilla sobre la figura. La rejilla de combinaciones colapsa cuando v ∥ u.  v { k }
  //   params { u, vx, ini, ok }
  const PG = LK.plano({ x0: -6, x1: 6, y0: -5, y1: 5 }, 170, 124, 20);
  const kPar = p => LK.F.div(p.vx * p.u[1], p.u[0]).n;
  XG.figura('le-colapsa-recta', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: -5, max: 5, paso: 1, rot: () => 'v', en: v => [PG.X(p.vx), PG.Y(v.k)], de: (x, y) => (PG.oy - y) / PG.u }],
    ok: (v, p) => v.k === kPar(p),
    sol: p => ({ k: kPar(p) }),
    texto: p => `$\\mathbf{v} = (${p.vx}, ${kPar(p)})$`,
    alto: () => 240, pie: 'Arrastra la punta de v hacia arriba o hacia abajo.',
    dib(v, K, p, f) {
      const w = [p.vx, v.k], O = [PG.X(0), PG.Y(0)], par = LK.F.cero(LK.det([p.u, w]));
      let h = LK.rejilla(K, PG, { sin: true }), g = '';
      for (let i = -6; i <= 6; i++) {
        const a = recorta(PG, [i * p.u[0], i * p.u[1]], w), b = recorta(PG, [i * w[0], i * w[1]], p.u);
        if (a) g += K.l(PG.X(a[0][0]), PG.Y(a[0][1]), PG.X(a[1][0]), PG.Y(a[1][1]), 'lg');
        if (b && (w[0] || w[1])) g += K.l(PG.X(b[0][0]), PG.Y(b[0][1]), PG.X(b[1][0]), PG.Y(b[1][1]), 'lo');
      }
      h += `<g opacity="0.45">${g}</g>` + LK.flecha(K, ...O, PG.X(p.u[0]), PG.Y(p.u[1]), 'lg gr', 'u') + LK.flecha(K, ...O, PG.X(w[0]), PG.Y(w[1]), 'lo gr')
        + K.t(8, 16, `u = (${p.u.map(sg).join(', ')})`, 's tg', 'start') + K.t(332, 16, `v = (${sg(w[0])}, ${sg(w[1])})`, 's to', 'end');
      return h + K.f(f, K.t(170, 236, par ? 'gen{u, v} es solo una recta' : 'gen{u, v} es todo el plano', `s ${par ? 'to' : 'tf'}`)
        + K.t(332, 34, `det[u v] = ${LK.ftxt(LK.det([p.u, w]))}`, `s ${par ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\det\\begin{bmatrix} ${p.u[0]} & ${p.vx} \\\\ ${p.u[1]} & ${v.k} \\end{bmatrix} = ${LK.ftex(LK.det([p.u, [p.vx, v.k]]))}$`,
    aviso: () => 'Con ese v las combinaciones llenan todo el plano: para quedarse en una recta, v tiene que ir en la misma dirección que u.',
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------- en movimiento: un brazo que avanza a·u y luego k·v hasta el blanco
  //   tiro { q, u, v, a, b: blanco, r }
  const PB = caja(-4, 8, -4, 6, 38, 14, 22, 15.5);
  XG.tiros('le-brazo-pasos', {
    perilla: () => ({ et: 'pasos de v', min: 0, max: 6, cara: v => v, lee: v => `${v} pasos de v` }),
    meta: t => t.r, alto: 190, ms: 1700, pie: 'Fija cuántos pasos de v y suelta el brazo.',
    dib(t, v, K, p, f) {
      const O = [PB.X(0), PB.Y(0)], A = t.u.map(x => x * t.a);
      let h = cuadro(K, PB) + K.c(PB.X(t.b[0]), PB.Y(t.b[1]), 8, 'fo') + K.t(PB.X(t.b[0]) + 11, PB.Y(t.b[1]) + 4, 'blanco', 's to', 'start')
        + LK.flecha(K, ...O, PB.X(t.u[0]), PB.Y(t.u[1]), 'lg', 'u') + LK.flecha(K, ...O, PB.X(t.v[0]), PB.Y(t.v[1]), 'lo', 'v')
        + K.t(8, 186, `${t.a} ${t.a === 1 ? 'paso' : 'pasos'} de u, ya fijos`, 's tg', 'start');
      if (v == null) return h;
      const f1 = Math.min(1, f * 2), f2 = Math.max(0, f * 2 - 1), P1 = A.map(x => x * f1), P2 = [A[0] + t.v[0] * v * f2, A[1] + t.v[1] * v * f2];
      const cl = q => [Math.max(-4, Math.min(8, q[0])), Math.max(-4, Math.min(6, q[1]))], c1 = cl(P1), c2 = cl(P2), bien = v === t.r;
      return h + K.l(...O, PB.X(c1[0]), PB.Y(c1[1]), 'lg gr') + (f2 > 0 ? K.l(PB.X(c1[0]), PB.Y(c1[1]), PB.X(c2[0]), PB.Y(c2[1]), 'lo gr') : '')
        + K.c(PB.X(c2[0]), PB.Y(c2[1]), 6, f >= 1 ? (bien ? 'fo' : 'ff') : 'fA');
    },
    falla: (t, v) => { const e = [t.a * t.u[0] + v * t.v[0], t.a * t.u[1] + v * t.v[1]]; return `Con ${v} pasos de v el brazo queda en (${sg(e[0])}, ${sg(e[1])}), no en el blanco.`; },
    cuenta: t => `$${t.a}(${t.u.join(', ')}) + ${t.r}(${t.v.join(', ')}) = (${t.b.join(', ')})$`,
  });
})();
;
//#archivo js/games/lin-escena-20.js
// Álgebra Lineal · juegos de la lección lin-20 «Independencia lineal» (spec 2026-12-07-curso-algebra-lineal). Un conjunto es
// dependiente cuando una combinación con pesos no todos cero da el vector cero: un vector cae en el plano de los otros, el
// polígono de flechas se cierra, una curva es múltiplo de otra. Armazones de figura-kit.js con el kit LK; sin lienzo ni colores
// propios.
(() => {
  const sg = n => LK.menos(String(n));
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, L, T, ux, uy, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const cuadro = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const curva = (K, P, g, cls) => {
    let h = '', t = [];
    const fin = () => { if (t.length > 1) h += K.pl(t, cls); t = []; };
    for (let i = 0; i <= 80; i++) { const x = P.x0 + (P.x1 - P.x0) * i / 80, y = g(x); if (y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) t.push([P.X(x), P.Y(y)]); else fin(); }
    fin();
    return h;
  };
  const ev = c => x => c.reduce((s, a) => s * x + a, 0);
  const ptxt = (c, tex = false) => {
    const n = c.length - 1, m = tex ? '-' : '−';
    let s = '';
    c.forEach((a, i) => {
      if (!a) return;
      const k = n - i, A = Math.abs(a), t = `${A === 1 && k ? '' : A}${k === 0 ? '' : k === 1 ? 'x' : tex ? `x^${k}` : 'x²'}`;
      s += s ? ` ${a < 0 ? m : '+'} ${t}` : `${a < 0 ? m : ''}${t}`;
    });
    return s || '0';
  };
  const vt = w => `(${w.map(sg).join(', ')})`;

  // --------------------------------------------------- el tercer vector cae en el plano de los otros dos: c = (c₁, c₂, z)
  // a y b generan un plano; se elige z. Al comprobar se ve dónde corta el plano la vertical de c.  v { z }
  //   params { a, b, c2: [c₁, c₂], ini, ok }
  const C3 = LK.p3({ cx: 170, cy: 112, u: 19, az: 35, el: 20 });
  const zPlano = p => {   // la altura del plano gen{a, b} sobre (c₁, c₂), y los pesos
    const M = LK.inv([[p.a[0], p.b[0]], [p.a[1], p.b[1]]]), [al, be] = LK.av(M, p.c2);
    return { al, be, z: LK.F.add(LK.F.mul(al, p.a[2]), LK.F.mul(be, p.b[2])).n };
  };
  XG.figura('le-aplana-tercero', {
    ini: p => ({ z: p.ini }),
    manijas: () => [{ k: 'z', min: -6, max: 6, paso: 1, et: 'z, la altura de c' }],
    ok: (v, p) => v.z === zPlano(p).z,
    sol: p => ({ z: zPlano(p).z }),
    texto: p => `$z = ${zPlano(p).z}$`,
    alto: () => 250,
    dib(v, K, p, f) {
      const s = zPlano(p), c = [...p.c2, v.z], pie = [...p.c2, s.z], O = C3.P([0, 0, 0]), bien = v.z === s.z, d = LK.det([p.a, p.b, c]);
      let h = LK.ejes3(K, C3, 3.4) + LK.plano3(K, C3, p.a, p.b, [0, 0, 0], 'fa', 1.6)
        + LK.flecha(K, ...O, ...C3.P(p.a), 'lg', 'a') + LK.flecha(K, ...O, ...C3.P(p.b), 'lg', 'b') + LK.flecha(K, ...O, ...C3.P(c), 'lo gr', 'c')
        + K.t(8, 16, `a = ${vt(p.a)}`, 's tg', 'start') + K.t(8, 34, `b = ${vt(p.b)}`, 's tg', 'start') + K.t(332, 16, `c = ${vt(c)}`, 's to', 'end');
      return h + K.f(f, K.l(...C3.P(c), ...C3.P(pie), 'lf d') + K.c(...C3.P(pie), 5, 'fo')
        + K.t(332, 34, `det[a b c] = ${LK.ftxt(d)}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + K.t(332, 52, bien ? `c = ${LK.ftxt(s.al)}a + ${LK.ftxt(s.be)}b: dependientes` : 'c sale del plano: independientes', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\det[\\mathbf{a}\\ \\mathbf{b}\\ \\mathbf{c}] = ${LK.ftex(LK.det([p.a, p.b, [...p.c2, v.z]]))}$`,
    aviso: (v, p) => `Con z = ${sg(v.z)} el vector c se sale del plano de a y b: los tres siguen independientes. Busca la z que anula el determinante.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------- el polígono que se cierra: a·u + b·v + w = 0 con pesos no todos cero
  // Las tres flechas van una tras otra; si la última vuelve al origen, el conjunto {u, v, w} es dependiente.  v { a, b }
  //   params { u, v, w, ini, ok }
  const PP = LK.plano({ x0: -6, x1: 7, y0: -4, y1: 7 }, 156, 126, 16);
  const cierre = p => { const M = LK.inv([[p.u[0], p.v[0]], [p.u[1], p.v[1]]]), [a, b] = LK.av(M, p.w.map(x => -x)); return { a: a.n, b: b.n }; };
  const cl = q => [Math.max(PP.x0, Math.min(PP.x1, q[0])), Math.max(PP.y0, Math.min(PP.y1, q[1]))];
  XG.figura('le-cierra-poligono', {
    ini: p => ({ a: p.ini[0], b: p.ini[1] }),
    manijas: () => [{ k: 'a', min: -2, max: 3, paso: 1, et: 'a, el peso de u' }, { k: 'b', min: -2, max: 3, paso: 1, et: 'b, el peso de v' }],
    ok: (v, p) => { const s = cierre(p); return v.a === s.a && v.b === s.b; },
    sol: p => cierre(p),
    texto: p => { const s = cierre(p); return `$a = ${s.a}$, $b = ${s.b}$`; },
    alto: () => 280,
    dib(v, K, p, f) {
      const A = [v.a * p.u[0], v.a * p.u[1]], B = [A[0] + v.b * p.v[0], A[1] + v.b * p.v[1]], E = [B[0] + p.w[0], B[1] + p.w[1]], cerrado = !E[0] && !E[1];
      const at = q => { const c = cl(q); return [PP.X(c[0]), PP.Y(c[1])]; }, O = at([0, 0]);
      let h = LK.rejilla(K, PP, { sin: true }) + LK.flecha(K, ...O, ...at(A), 'lg gr') + LK.flecha(K, ...at(A), ...at(B), 'lo gr') + LK.flecha(K, ...at(B), ...at(E), 'lf gr', 'w')
        + K.c(...O, 5, 'fk') + K.t(8, 16, `u = ${vt(p.u)}`, 's tg', 'start') + K.t(170, 16, `v = ${vt(p.v)}`, 's to') + K.t(332, 16, `w = ${vt(p.w)}`, 's tf', 'end');
      return h + K.f(f, K.c(...at(E), 7, cerrado ? 'fo' : 'ff') + K.t(332, 202, cerrado ? 'el polígono se cierra: dependientes' : `termina en ${vt(E)}`, `s ${cerrado ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const E = [v.a * p.u[0] + v.b * p.v[0] + p.w[0], v.a * p.u[1] + v.b * p.v[1] + p.w[1]]; return `$${v.a}\\mathbf{u} + (${v.b})\\mathbf{v} + \\mathbf{w} = (${E[0]}, ${E[1]})$`; },
    aviso(v, p) {
      const s = cierre(p);
      if (v.a === s.a) return 'El peso de u ya sirve: ajusta el de v hasta que la última flecha vuelva al origen.';
      if (v.b === s.b) return 'El peso de v ya sirve: ajusta el de u hasta que la última flecha vuelva al origen.';
      return 'La última flecha no termina en el origen. Plantea las dos componentes: cada una tiene que sumar cero.';
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------- ¿qué k vuelve dependiente a un conjunto de tres polinomios de P₂?
  // p₃ = 1 + kx + x²; al comprobar se dibuja p₁ + p₂ sobre p₃ y el determinante de los coeficientes.  v { k }
  //   params { p1, p2, p3: [.., null, ..], j, ini, ok }   (j = posición del coeficiente k en p₃)
  const PK = caja(-3, 2, -4, 9, 34, 14, 56, 14);
  const conK = (p, k) => p.p3.map((c, i) => (i === p.j ? k : c));
  const kDep = p => { for (let k = -12; k <= 12; k++) if (LK.F.cero(LK.det([p.p1, p.p2, conK(p, k)]))) return k; return null; };
  const pesos3 = (p, k) => { const n = LK.nulo(LK.T([p.p1, p.p2, conK(p, k)]))[0]; return n ? n.map(q => LK.F.div(q, n[2])) : null; };
  XG.figura('le-k-dependiente', {
    ini: p => ({ k: p.ini }),
    manijas: () => [{ k: 'k', min: -4, max: 6, paso: 1, et: 'k, el coeficiente de p₃' }],
    ok: (v, p) => v.k === kDep(p),
    sol: p => ({ k: kDep(p) }),
    texto: p => `$k = ${kDep(p)}$`,
    alto: () => 260,
    dib(v, K, p, f) {
      const q3 = conK(p, v.k), d = LK.det([p.p1, p.p2, q3]), dep = LK.F.cero(d), w = pesos3(p, kDep(p));
      const mix = p.p1.map((c, i) => LK.F.add(LK.F.mul(LK.F.neg(w[0]), c), LK.F.mul(LK.F.neg(w[1]), p.p2[i])).n);
      let h = cuadro(K, PK) + curva(K, PK, ev(p.p1), 'lg') + curva(K, PK, ev(p.p2), 'lo') + curva(K, PK, ev(q3), 'la gr')
        + K.t(8, 12, `p₁ = ${ptxt(p.p1)}`, 's tg', 'start') + K.t(332, 12, `p₂ = ${ptxt(p.p2)}`, 's to', 'end') + K.t(8, 214, `p₃ = ${ptxt(q3)}`, 's ta', 'start');
      return h + K.f(f, curva(K, PK, ev(mix), 'lf d') + K.t(332, 214, `det = ${LK.ftxt(d)}`, `s ${dep ? 'to' : 'tf'}`, 'end')
        + K.t(8, 232, `${LK.ftxt(LK.F.neg(w[0]))}p₁ + ${LK.ftxt(LK.F.neg(w[1]))}p₂ = ${ptxt(mix)}`, 's tf', 'start'));
    },
    lee: (v, p) => `$p_3 = ${ptxt(conK(p, v.k), true)}$`,
    aviso: v => `Con k = ${sg(v.k)} ninguna combinación de p₁ y p₂ da p₃: los tres son independientes. Prueba sumar p₁ y p₂ con algún peso.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- ¿por qué es dependiente? o «independiente» si no lo es
  //   params { filas: [[vectores]], metas, fichas, mira, trampas, ok }
  const yD = i => 54 + i * 54;
  const MC = (cx, cy) => LK.p3({ cx, cy, u: 7, az: 35, el: 22 });
  const mini = (K, vs, cx, cy) => {
    if (vs[0].length === 2) {
      let h = K.l(cx - 22, cy, cx + 22, cy, 'lm') + K.l(cx, cy - 20, cx, cy + 20, 'lm');
      const m = Math.max(...vs.flat().map(Math.abs)) || 1;
      vs.forEach((w, i) => { h += LK.flecha(K, cx, cy, cx + w[0] * 18 / m, cy - w[1] * 18 / m, ['lg', 'lo', 'lf'][i % 3]); });
      return h;
    }
    const C = MC(cx, cy), O = C.P([0, 0, 0]), m = Math.max(...vs.flat().map(Math.abs)) || 1;
    let h = LK.ejes3(K, C, 2.6).replace(/<text[^>]*>[^<]*<\/text>/g, '');
    vs.forEach((w, i) => { const q = C.P(w.map(x => x * 2.6 / m)); h += w.some(x => x) ? LK.flecha(K, ...O, ...q, ['lg', 'lo', 'lf'][i % 3]) : K.c(...O, 4, 'ff'); });
    return h;
  };
  XG.rotula('le-por-que-depende', {
    slots: p => p.filas.map((_, i) => ({ x: 270, y: yD(i), w: 124, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '),
    alto: p => yD(p.filas.length - 1) + 36,
    fondo: (K, p, f) => K.t(8, 16, '¿Independientes? Y si no, ¿por qué?', 's tm', 'start') + p.filas.map((vs, i) => {
      const y = yD(i), t = vs.map(vt);
      return (i ? K.l(8, y - 27, 332, y - 27, 'ls') : '') + K.t(8, y - 4, t.slice(0, 2).join(', ') + (t.length > 2 ? ',' : ''), 's', 'start') + (t[2] ? K.t(8, y + 13, t[2], 's', 'start') : '')
        + K.f(f, mini(K, vs, 176, y));
    }).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // -------------------------------------------------------------- dos funciones: ¿una es múltiplo de la otra?  v { c }
  // Se dibuja g − c·f; si se vuelve la función cero para algún c, {f, g} es dependiente.
  //   params { f, g, ini, ok }   (coeficientes, mayor grado primero)
  const PM = caja(-1, 3, -6, 6, 40, 14, 66, 15);
  const cMul = p => { const i = p.f.findIndex(x => x); return LK.F.div(p.g[i], p.f[i]).n; };
  const resta = (p, c) => p.g.map((x, i) => x - c * p.f[i]);
  XG.figura('le-multiplo-funcion', {
    ini: p => ({ c: p.ini }),
    manijas: () => [{ k: 'c', min: -4, max: 4, paso: 1, et: 'c, el múltiplo de f' }],
    ok: (v, p) => resta(p, v.c).every(x => !x),
    sol: p => ({ c: cMul(p) }),
    texto: p => `$c = ${cMul(p)}$`,
    alto: () => 250,
    dib(v, K, p, f) {
      const r = resta(p, v.c), cero = r.every(x => !x);
      let h = cuadro(K, PM) + curva(K, PM, ev(p.f), 'lg') + curva(K, PM, ev(p.g), 'lo') + curva(K, PM, ev(r), 'la gr')
        + K.t(8, 12, `f = ${ptxt(p.f)}`, 's tg', 'start') + K.t(332, 12, `g = ${ptxt(p.g)}`, 's to', 'end') + K.t(8, 214, `g − (${sg(v.c)})f = ${ptxt(r)}`, 's ta', 'start');
      return h + K.f(f, K.t(332, 214, cero ? 'g − cf ≡ 0: dependientes' : 'no es la función cero', `s ${cero ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$g - (${v.c})f = ${ptxt(resta(p, v.c), true)}$`,
    aviso: v => `Con c = ${sg(v.c)} la resta no es la función cero: compara el coeficiente principal de g con el de f.`,
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------- recorrer la lista: el primer vector que sobra y lo que generan todos
  //   params { vs: [v₁…v₄], metas: [sobra, generan], fichas, mira, trampas, ok }
  const CS = LK.p3({ cx: 238, cy: 92, u: 17, az: 35, el: 20 });
  XG.rotula('le-sobra-uno', {
    slots: () => [{ x: 70, y: 196, w: 100, h: 40 }, { x: 230, y: 196, w: 100, h: 40 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: () => 240,
    fondo: (K, p, f) => {
      const O = CS.P([0, 0, 0]);
      let h = LK.ejes3(K, CS, 3) + p.vs.map((w, i) => K.t(8, 22 + i * 22, `v${'₁₂₃₄'[i]} = ${vt(w)}`, `s ${['tg', 'to', 'tf', 'ta'][i]}`, 'start')
        + LK.flecha(K, ...O, ...CS.P(w), ['lg', 'lo', 'lf', 'la'][i], `v${'₁₂₃₄'[i]}`)).join('');
      h += K.t(70, 166, 'el primero que sobra', 's tm') + K.t(230, 166, 'los cuatro generan', 's tm');
      return h + K.f(f, K.t(8, 120, p.cuenta, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------ en movimiento: el robot avanza a·u y vuelve a casa con c pasos de v
  // Si u y v son paralelos, a·u + c·v = 0 con pesos no nulos: el conjunto {u, v} es dependiente.
  //   tiro { q, u, v, a, r }
  const PR = caja(-4, 8, -5, 5, 38, 12, 22, 16);
  XG.tiros('le-vuelve-casa', {
    perilla: () => ({ et: 'pasos de v', min: 0, max: 6, cara: v => v, lee: v => `${v} pasos de v` }),
    meta: t => t.r, alto: 190, ms: 1700, pie: 'Fija cuántos pasos de v y suelta el robot.',
    dib(t, v, K, p, f) {
      const O = [PR.X(0), PR.Y(0)], A = t.u.map(x => x * t.a);
      let h = cuadro(K, PR) + K.r(PR.X(0) - 9, PR.Y(0) - 9, 18, 18, 'fo', 3) + K.t(PR.X(0), PR.Y(0) + 24, 'casa', 's to')
        + LK.flecha(K, ...O, PR.X(t.u[0]), PR.Y(t.u[1]), 'lg', 'u') + LK.flecha(K, ...O, PR.X(t.v[0]), PR.Y(t.v[1]), 'lo', 'v')
        + K.t(8, 186, `${t.a} ${t.a === 1 ? 'paso' : 'pasos'} de u, ya fijos`, 's tg', 'start');
      if (v == null) return h;
      const f1 = Math.min(1, f * 2), f2 = Math.max(0, f * 2 - 1), P1 = A.map(x => x * f1), P2 = [A[0] + t.v[0] * v * f2, A[1] + t.v[1] * v * f2];
      const c = q => [Math.max(-4, Math.min(8, q[0])), Math.max(-5, Math.min(5, q[1]))], c1 = c(P1), c2 = c(P2), bien = v === t.r;
      return h + K.l(...O, PR.X(c1[0]), PR.Y(c1[1]), 'lg gr') + (f2 > 0 ? K.l(PR.X(c1[0]), PR.Y(c1[1]), PR.X(c2[0]), PR.Y(c2[1]), 'lo gr') : '')
        + K.c(PR.X(c2[0]), PR.Y(c2[1]), 6, f >= 1 ? (bien ? 'fo' : 'ff') : 'fA');
    },
    falla: (t, v) => { const e = [t.a * t.u[0] + v * t.v[0], t.a * t.u[1] + v * t.v[1]]; return `Con ${v} pasos de v el robot queda en (${sg(e[0])}, ${sg(e[1])}), no en casa.`; },
    cuenta: t => `$${t.a}(${t.u.join(', ')}) + ${t.r}(${t.v.join(', ')}) = (0, 0)$`,
  });
})();
;
//#archivo js/games/lin-escena-21.js
// Álgebra Lineal · juegos de la lección lin-21 «Base y dimensión» (spec 2026-12-07-curso-algebra-lineal). Una base genera todo y no
// sobra nadie: su rejilla cubre el plano sin aplastarse, en ℝ³ tres flechas no caben en un plano, y todas las bases de un espacio
// tienen el mismo tamaño (la dimensión). Armazones de figura-kit.js dibujados con el kit LK; cuentas exactas con LK.
(() => {
  const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = n => String(n).split('').map(d => SUB[d]).join('');
  const tx = q => LK.ftxt(q), tup = v => `(${v.map(tx).join(', ')})`, ttex = v => `(${v.map(LK.ftex).join(', ')})`;
  const cero = q => LK.F.cero(q);
  // Recta p0 + t·d recortada al cuadro del plano (en unidades), o null.
  function corta(P, p0, d) {
    let a = -1e9, b = 1e9;
    for (const [i, lo, hi] of [[0, P.x0, P.x1], [1, P.y0, P.y1]]) {
      if (Math.abs(d[i]) < 1e-12) { if (p0[i] < lo - 1e-9 || p0[i] > hi + 1e-9) return null; continue; }
      const ta = (lo - p0[i]) / d[i], tb = (hi - p0[i]) / d[i];
      a = Math.max(a, Math.min(ta, tb)); b = Math.min(b, Math.max(ta, tb));
    }
    return a > b ? null : [[p0[0] + a * d[0], p0[1] + a * d[1]], [p0[0] + b * d[0], p0[1] + b * d[1]]];
  }
  // La rejilla oblicua de la base {b1, b2}: las rectas c₁ = k y c₂ = k, recortadas al cuadro.
  function oblicua(K, P, b1, b2, cls = 'la', n = 14) {
    let h = '';
    const seg = (p0, d) => { const s = corta(P, p0, d); if (s) h += K.l(P.X(s[0][0]), P.Y(s[0][1]), P.X(s[1][0]), P.Y(s[1][1]), cls); };
    for (let k = -n; k <= n; k++) {
      if (b2[0] || b2[1]) seg([k * b1[0], k * b1[1]], b2);
      if (b1[0] || b1[1]) seg([k * b2[0], k * b2[1]], b1);
    }
    return `<g opacity="0.55">${h}</g>`;
  }
  // Cámara 3D que mira el plano de normal n casi de frente (elevación entre 16° y 40°, giro pequeño si se puede).
  const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const CAMS = {};
  function camara(n, o) {
    const key = n.join() + JSON.stringify(o);
    if (CAMS[key]) return CAMS[key];
    const L = Math.hypot(...n) || 1; let best = null;
    for (let az = -180; az < 180; az += 5) for (let el = 16; el <= 40; el += 4) {
      const a = az * Math.PI / 180, e = el * Math.PI / 180, d = [Math.sin(a) * Math.cos(e), Math.cos(a) * Math.cos(e), Math.sin(e)];
      const sc = Math.abs(n[0] * d[0] + n[1] * d[1] + n[2] * d[2]) / L - 0.0015 * Math.abs(az);
      if (!best || sc > best[0]) best = [sc, az, el];
    }
    return (CAMS[key] = LK.p3({ ...o, az: best[1], el: best[2] }));
  }
  const flechaP = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  // Ecuación de un plano n·x = 0 en texto: «x − 2y + z».
  const ecu = n => n.map((a, i) => [a, 'xyz'[i]]).filter(([a]) => a).map(([a, v], k) => `${k ? (a < 0 ? ' − ' : ' + ') : a < 0 ? '−' : ''}${Math.abs(a) === 1 ? '' : Math.abs(a)}${v}`).join('');

  // ------------------------------------------------------------------ ¿base de ℝ²? la rejilla que se aplasta
  // b₁ fijo; se arrastra la punta de b₂ hasta que {b₁, b₂} deje de ser base (la rejilla ya no cubre el plano).  v { x, y }
  //   params { b1: [x, y], ini: [x, y], mira, ok }
  const PR = LK.plano({ x0: -5, x1: 5, y0: -4, y1: 4 }, 170, 118, 24);
  const det2 = (a, b) => a[0] * b[1] - a[1] * b[0];
  XG.figura('lb-rejilla-colapsa', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-5, -4], max: [5, 4], paso: 1, rot: () => 'b₂', en: v => [PR.X(v.x), PR.Y(v.y)], de: (x, y) => [(x - PR.ox) / PR.u, (PR.oy - y) / PR.u] }],
    ok: (v, p) => det2(p.b1, [v.x, v.y]) === 0,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$\\mathbf{b}_2$ sobre la recta de $\\mathbf{b}_1 = ${ttex(p.b1)}$, por ejemplo $${ttex(p.sol)}$`,
    alto: () => 234, pie: 'Arrastra la punta de b₂: la rejilla se deforma con ella.',
    dib(v, K, p, f) {
      const b2 = [Math.round(v.x), Math.round(v.y)], d = det2(p.b1, b2);
      let h = LK.rejilla(K, PR, { sin: true }) + oblicua(K, PR, p.b1, b2, 'la');
      h += K.p([[PR.X(0), PR.Y(0)], [PR.X(p.b1[0]), PR.Y(p.b1[1])], [PR.X(p.b1[0] + b2[0]), PR.Y(p.b1[1] + b2[1])], [PR.X(b2[0]), PR.Y(b2[1])]], 'fa');
      h += flechaP(K, PR, [0, 0], p.b1, 'lg gr', 'b₁', { lado: -1 }) + flechaP(K, PR, [0, 0], b2, 'la gr', '');
      h += K.r(6, 6, 118, 40, 'fc', 6) + K.t(14, 22, `b₁ = ${tup(p.b1)}`, 's tg', 'start') + K.t(14, 39, `b₂ = ${tup(b2)}`, 's ta', 'start');
      return h + K.f(f, K.r(196, 196, 138, 34, 'fc', 6) + K.t(265, 210, `det [b₁ b₂] = ${tx(d)}`, `s ${d ? 'tf' : 'to'}`)
        + K.t(265, 225, d ? 'la rejilla cubre el plano' : 'aplastada: no genera ℝ²', `s ${d ? 'tf' : 'to'}`));
    },
    lee: (v, p) => `$\\det\\begin{bmatrix} ${p.b1[0]} & ${v.x} \\\\ ${p.b1[1]} & ${v.y} \\end{bmatrix} = ${det2(p.b1, [v.x, v.y])}$`,
    aviso: (v, p) => `${p.mira} Con b₂ = ${tup([v.x, v.y])} el determinante vale ${tx(det2(p.b1, [v.x, v.y]))}, no 0.`,
    bien: (v, p) => (v.x || v.y ? p.ok : `${p.ok} Aun el vector cero la aplasta: un conjunto con el cero nunca es base.`),
  });

  // ------------------------------------------------------------------ ¿base de ℝ³? el tercer vector que cae al plano
  // v₁ y v₂ fijos (un plano por el origen); v₃ = (a, b, c) con c en la regla.  v { c }   params { v1, v2, v3: [a, b], c, c0, mira, ok }
  const tres = (p, c) => [p.v1, p.v2, [...p.v3, c]];
  XG.figura('lb-tercer-vector', {
    ini: p => ({ c: p.c0 }),
    manijas: () => [{ k: 'c', min: -4, max: 4, paso: 1, et: 'c, la tercera coordenada de v₃' }],
    ok: (v, p) => cero(LK.det(tres(p, v.c))),
    sol: p => ({ c: p.c }),
    texto: p => `$c = ${p.c}$: $\\mathbf{v}_3 = ${ttex([...p.v3, p.c])}$ queda en el plano de $\\mathbf{v}_1$ y $\\mathbf{v}_2$`,
    alto: () => 290,
    dib(v, K, p, f) {
      const c = Math.round(v.c), [a, b, w] = tres(p, c), d = LK.det([a, b, w]), C3 = camara(cruz(a, b), { cx: 120, cy: 132, u: Math.min(26, 110 / Math.max(...[a, b, [...p.v3, 4]].map(q => Math.hypot(...q)))) });
      let h = LK.ejes3(K, C3, 3) + LK.plano3(K, C3, a, b, [0, 0, 0], 'fa', 1.2);
      h += LK.flecha3(K, C3, [0, 0, 0], a, 'lg gr', 'v₁') + LK.flecha3(K, C3, [0, 0, 0], b, 'lo gr', 'v₂') + LK.flecha3(K, C3, [0, 0, 0], w, 'la gr', 'v₃');
      h += K.t(332, 18, `v₃ = ${tup(w)}`, 's ta', 'end');
      return h + K.f(f, LK.mat(K, 240, 30, LK.T([a, b, w]), { et: '', col: j => (j === 2 ? 'fh' : '') }) + K.t(286, 124, `det = ${tx(d)}`, `${cero(d) ? 'to' : 'tf'}`)
        + K.t(286, 142, cero(d) ? 'cae en el plano' : 'sale del plano', `s ${cero(d) ? 'to' : 'tf'}`)
        + K.t(286, 158, cero(d) ? 'no es base' : 'todavía es base', `s ${cero(d) ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$\\det\\,[\\mathbf{v}_1\\ \\mathbf{v}_2\\ \\mathbf{v}_3] = ${LK.ftex(LK.det(tres(p, v.c)))}$`,
    aviso: (v, p) => `${p.mira} Con c = ${v.c} el determinante vale ${tx(LK.det(tres(p, v.c)))}: v₃ todavía sale del plano.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ recortar: se quedan los que no son combinación
  // Vectores en fila; debajo de cada uno, «queda» o «sobra», de izquierda a derecha.
  //   params { vs: [[…] × n], metas, fichas, rel: [relación de cada uno al comprobar], mira: [aviso por lugar], ok }
  const xR = (p, i) => 170 + (i - (p.vs.length - 1) / 2) * 66;
  XG.rotula('lb-recorta-base', {
    slots: p => p.vs.map((_, i) => ({ x: xR(p, i), y: 124, w: 62, h: 36 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.map((m, i) => `$\\mathbf{v}_${i + 1}$: ${m}`).join('; '), alto: () => 176,
    fondo: (K, p, f) => p.vs.map((u, i) => {
      const W = LK.matW(u.map(e => [e]));
      return K.t(xR(p, i), 14, `v${sub(i + 1)}`, 's ta') + LK.vec(K, xR(p, i) - W / 2, 20, u, { col: () => (f > 0.5 && p.metas[i] === 'queda' ? 'fh' : '') })
        + K.f(f, K.t(xR(p, i), 160, p.rel[i] || 'nuevo', `s ${p.rel[i] ? 'tf' : 'to'}`));
    }).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ completar: el vector que saca del plano
  // W = gen{v₁, v₂} en ℝ³; con la regla se elige cuál de los candidatos se añade para tener una base.  v { k }
  //   params { v1, v2, cand: [[…] × 6], sol, k0, cero (aviso del vector cero), ok }
  const letra = k => 'abcdef'[k];
  const dentro = (p, w) => { const { R } = LK.rref(LK.T([p.v1, p.v2, w])); return [R[0][2], R[1][2]]; };
  XG.figura('lb-completa-base', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: 0, max: p.cand.length - 1, paso: 1, rot: v => letra(Math.round(v.k)), et: 'el vector que se añade' }],
    ok: (v, p) => !cero(LK.det([p.v1, p.v2, p.cand[v.k]])),
    sol: p => ({ k: p.sol }),
    texto: p => `el vector ${letra(p.sol)}, $${ttex(p.cand[p.sol])}$`,
    alto: () => 262,
    dib(v, K, p, f) {
      const k = Math.round(v.k), w = p.cand[k], C4 = camara(cruz(p.v1, p.v2), { cx: 112, cy: 136, u: 30 });
      let h = LK.ejes3(K, C4, 2.6) + LK.plano3(K, C4, p.v1, p.v2, [0, 0, 0], 'fa', 1) + K.t(14, 18, 'W = gen{v₁, v₂}', 's ta', 'start');
      h += LK.flecha3(K, C4, [0, 0, 0], p.v1, 'lg gr', 'v₁') + LK.flecha3(K, C4, [0, 0, 0], p.v2, 'lo gr', 'v₂');
      if (w.some(x => x)) h += LK.flecha3(K, C4, [0, 0, 0], w, 'lf gr', letra(k)); else h += K.c(...C4.P([0, 0, 0]), 5, 'fF');
      p.cand.forEach((u, i) => {
        const y = 30 + i * 24, d = LK.det([p.v1, p.v2, u]);
        if (i === k) h += K.r(226, y - 15, 108, 21, 'fh', 5);
        h += K.t(234, y, letra(i), `s ${i === k ? 'tf' : 'tm'}`, 'start') + K.t(250, y, tup(u), i === k ? 'tf' : '', 'start');
        if (i === k) h += K.f(f, K.t(330, y, cero(d) ? '✗' : '✓', cero(d) ? 'tf' : 'to', 'end'));
      });
      const d = LK.det([p.v1, p.v2, w]);
      return h + K.f(f, K.t(280, 186, `det = ${tx(d)}`, `s ${cero(d) ? 'tf' : 'to'}`) + K.t(280, 202, cero(d) ? 'se queda en W' : 'sale de W: base', `s ${cero(d) ? 'tf' : 'to'}`));
    },
    lee: (v, p) => `$\\det\\,[\\mathbf{v}_1\\ \\mathbf{v}_2\\ \\mathbf{w}] = ${LK.ftex(LK.det([p.v1, p.v2, p.cand[v.k]]))}$`,
    aviso: (v, p) => {
      const w = p.cand[v.k];
      if (!w.some(x => x)) return p.cero;
      const [a, b] = dentro(p, w);
      return `Ese vector ya vive en W: es ${tx(a)}·v₁ + ${tx(b)}·v₂, así que el conjunto queda dependiente.`.replace('+ −', '− ');
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ dimensión: cuántas piezas tiene una base
  // Renglones con un espacio cada uno; se arrastra su dimensión. Al comprobar sale una base de cada uno.
  //   params { filas: [[nombre, base]], metas, fichas, mira, trampas, ok }
  const yD = i => 32 + i * 54;
  XG.rotula('lb-cuenta-dimension', {
    slots: p => p.filas.map((_, i) => ({ x: 300, y: yD(i), w: 52, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: p => yD(p.filas.length - 1) + 36,
    fondo: (K, p, f) => p.filas.map(([t, b], i) => (i ? K.l(8, yD(i) - 27, 332, yD(i) - 27, 'ls') : '') + K.t(8, yD(i) + (f > 0.01 ? -2 : 5), t, 's', 'start')
      + K.f(f, K.t(8, yD(i) + 15, `base: ${b}`, 's to', 'start')) + K.t(266, yD(i) + 5, 'dim', 's tm', 'end')).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ una base de un plano: despejar y dar 1 y 0
  // W: n·x = 0 (con n₁ = 1). u = (a, 1, 0) y w = (b, 0, 1); se ajustan a y b hasta que los dos queden en W.  v { a, b }
  //   params { n: [1, n2, n3], a0, b0, ok }
  const solU = p => -p.n[1] / p.n[0], solW = p => -p.n[2] / p.n[0];
  const dot3 = (n, u) => n[0] * u[0] + n[1] * u[1] + n[2] * u[2];
  XG.figura('lb-base-del-plano', {
    ini: p => ({ a: p.a0, b: p.b0 }),
    manijas: () => [{ k: 'a', min: -4, max: 4, paso: 1, et: 'a, primera coordenada de u = (a, 1, 0)' }, { k: 'b', min: -4, max: 4, paso: 1, et: 'b, primera coordenada de w = (b, 0, 1)' }],
    ok: (v, p) => dot3(p.n, [v.a, 1, 0]) === 0 && dot3(p.n, [v.b, 0, 1]) === 0,
    sol: p => ({ a: solU(p), b: solW(p) }),
    texto: p => `$\\mathbf{u} = (${solU(p)}, 1, 0)$ y $\\mathbf{w} = (${solW(p)}, 0, 1)$`,
    alto: () => 300,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), u = [a, 1, 0], w = [b, 0, 1], U = [solU(p), 1, 0], Wv = [solW(p), 0, 1], C6 = camara(p.n, { cx: 150, cy: 112, u: 21 });
      let h = LK.ejes3(K, C6, 2.8) + LK.plano3(K, C6, U, Wv, [0, 0, 0], 'fa', 1) + K.t(8, 18, `W: ${ecu(p.n)} = 0`, 's ta', 'start');
      h += LK.flecha3(K, C6, [0, 0, 0], u, 'lg gr', 'u') + LK.flecha3(K, C6, [0, 0, 0], w, 'lo gr', 'w');
      h += K.t(332, 18, `u = ${tup(u)}`, 's tg', 'end') + K.t(332, 36, `w = ${tup(w)}`, 's to', 'end');
      const nu = dot3(p.n, u), nw = dot3(p.n, w);
      return h + K.f(f, K.r(214, 128, 120, 64, 'fc', 6) + K.t(222, 144, 'la ecuación da', 's tm', 'start') + K.t(222, 162, `en u: ${tx(nu)} ${nu ? '✗' : '✓'}`, `s ${nu ? 'tf' : 'to'}`, 'start')
        + K.t(222, 180, `en w: ${tx(nw)} ${nw ? '✗' : '✓'}`, `s ${nw ? 'tf' : 'to'}`, 'start'));
    },
    lee: (v, p) => `$${dot3(p.n, [v.a, 1, 0]) === 0 ? '\\mathbf{u} \\in W' : '\\mathbf{u} \\notin W'}$ y $${dot3(p.n, [v.b, 0, 1]) === 0 ? '\\mathbf{w} \\in W' : '\\mathbf{w} \\notin W'}$`,
    aviso: (v, p) => {
      const nu = dot3(p.n, [v.a, 1, 0]), nw = dot3(p.n, [v.b, 0, 1]);
      if (nu && nw) return `Ninguno cumple la ecuación: con u da ${tx(nu)} y con w da ${tx(nw)}. Despeja x poniendo y = 1, z = 0 y luego y = 0, z = 1.`;
      return nu ? `w ya está en W; u todavía no: la ecuación da ${tx(nu)}. Pon y = 1 y z = 0 y despeja x.` : `u ya está en W; w todavía no: la ecuación da ${tx(nw)}. Pon y = 0 y z = 1 y despeja x.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ en movimiento: cuántas direcciones quedan libres
  // Un espacio de n coordenadas y r ecuaciones independientes que las atan: la dimensión es n − r. Se fija la dimensión y al
  // soltar entran los bloques de la base a las casillas.  tiro { q, n, r, et, cas: [rótulo de cada casilla] }
  XG.tiros('lb-lanza-dimension', {
    perilla: t => ({ et: t.et, min: 0, max: t.n, cara: v => v, lee: v => `dimensión ${v}` }),
    meta: t => t.n - t.r, alto: 178, ms: 1500, pie: 'Fija la dimensión y suelta.',
    dib(t, v, K, p, f) {
      const w = Math.min(44, 300 / t.n), x0 = 170 - (w * t.n) / 2, libres = t.n - t.r;
      let h = K.t(170, 20, `${t.n} coordenadas, ${t.r} ecuaciones que las atan`, 's tm');
      for (let i = 0; i < t.n; i++) {
        h += K.r(x0 + i * w + 2, 40, w - 4, 40, 'fc', 6) + K.t(x0 + i * w + w / 2, 96, t.cas[i] || '', 's tm');
        if (f >= 1 && i >= libres) h += K.r(x0 + i * w + 2, 40, w - 4, 40, 'ff', 6);
      }
      if (v == null) return h;
      for (let i = 0; i < v; i++) {
        const g = Math.max(0, Math.min(1, f * 1.8 - i * 0.12)), x = x0 + i * w + w / 2, y = 150 - 90 * g;
        if (i < t.n) h += K.r(x - (w - 10) / 2, y - 16, w - 10, 32, f >= 1 ? (i < libres ? 'fo' : 'fF') : 'fa', 6);
        else h += K.r(Math.min(320, x0 + t.n * w + 6 + (i - t.n) * 10), 150 - 16, 8, 32, 'fF', 3);
      }
      return h + K.f(f * 3 - 2, K.t(170, 136, v === libres ? `dim = ${t.n} − ${t.r} = ${libres}` : `quedan ${libres} libres, no ${v}`, `${v === libres ? 'to' : 'tf'}`));
    },
    falla: (t, v) => (v > t.n - t.r ? `Con ${v} se pasa: cada ecuación independiente ata una coordenada, y aquí hay ${t.r}.` : `Con ${v} faltan direcciones: de ${t.n} coordenadas, ${t.r} ecuaciones atan solo ${t.r}.`),
    cuenta: t => `$\\dim = ${t.n} - ${t.r} = ${t.n - t.r}$`,
  });
})();
;
//#archivo js/games/lin-escena-22.js
// Álgebra Lineal · juegos de la lección lin-22 «Espacios fila, columna y nulo» (spec 2026-12-07-curso-algebra-lineal). La
// escalonada R de una matriz A dice todo: sus pivotes marcan qué columnas de A son base de Col A, sus filas no nulas son base de
// Fil A, y lo que queda libre es el espacio nulo; rango + nulidad = número de columnas. Armazones de figura-kit.js con el kit LK.
(() => {
  const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = n => String(n).split('').map(d => SUB[d]).join('');
  const tx = q => LK.ftxt(q), tup = v => `(${v.map(tx).join(', ')})`, ttex = v => `(${v.map(LK.ftex).join(', ')})`;
  const cero = q => LK.F.cero(q);
  const flechaP = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  function corta(P, p0, d) {
    let a = -1e9, b = 1e9;
    for (const [i, lo, hi] of [[0, P.x0, P.x1], [1, P.y0, P.y1]]) {
      if (Math.abs(d[i]) < 1e-12) { if (p0[i] < lo - 1e-9 || p0[i] > hi + 1e-9) return null; continue; }
      const ta = (lo - p0[i]) / d[i], tb = (hi - p0[i]) / d[i];
      a = Math.max(a, Math.min(ta, tb)); b = Math.min(b, Math.max(ta, tb));
    }
    return a > b ? null : [[p0[0] + a * d[0], p0[1] + a * d[1]], [p0[0] + b * d[0], p0[1] + b * d[1]]];
  }
  const unit = v => { const L = Math.hypot(...v) || 1; return v.map(x => x / L); };
  const mtex = M => `\\begin{bmatrix} ${M.map(r => r.map(LK.ftex).join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;

  // ------------------------------------------------------------------ las bases de Col A y de Fil A, leídas de R
  // Se muestran A y su escalonada R. Dos lugares para una base de Col A (columnas de A, en cualquier orden) y dos para una base
  // de Fil A (filas no nulas de R, en cualquier orden).
  //   params { A, metas: [col, col, fila, fila], fichas, trampas: { ficha: aviso }, mira: [aviso columnas, aviso filas], ok }
  const SL22 = [[104, 136], [236, 136], [104, 196], [236, 196]];
  const grupo = i => (i < 2 ? [0, 1] : [2, 3]);
  const juzgaBases = (q, p) => q.map((l, i) => {
    const g = grupo(i), f = l[0], otro = q[g[0] === i ? g[1] : g[0]][0];
    const vale = g.map(k => p.metas[k]).includes(f);
    return vale && !(f === otro && i === g[1]);
  });
  XG.rotula('lb-bases-de-a', {
    slots: () => SL22.map(([x, y]) => ({ x, y, w: 124, h: 36 })),
    fichas: p => p.fichas, metas: p => p.metas, juzga: juzgaBases, alto: () => 218,
    texto: p => `Col A: $${p.metas[0]}$ y $${p.metas[1]}$ (columnas pivote de A); Fil A: $${p.metas[2]}$ y $${p.metas[3]}$ (filas no nulas de R)`,
    fondo(K, p, f) {
      const { R, piv } = LK.rref(p.A), o = { w: 26 };
      let h = LK.mat(K, 34, 6, p.A, { ...o, et: 'A', col: j => (f > 0.5 && piv.includes(j) ? 'fh' : '') });
      h += LK.mat(K, 204, 6, R, { ...o, et: 'R', fila: i => (f > 0.5 && R[i].some(e => !cero(e)) ? 'fh' : ''), cls: (i, j) => (piv[i] === j ? 'ta' : '') });
      h += K.t(8, 110, 'base de Col A', 's tm', 'start') + K.t(8, 170, 'base de Fil A', 's tm', 'start');
      return h + K.f(f, K.t(332, 110, `pivotes en las columnas ${piv.map(j => j + 1).join(' y ')}`, 's to', 'end') + K.t(332, 170, 'filas no nulas de R', 's to', 'end'));
    },
    aviso: (q, p) => {
      const j = juzgaBases(q, p), i = j.findIndex(b => !b), fi = q[i][0];
      if (q[grupo(i)[0]][0] === q[grupo(i)[1]][0]) return 'Pusiste dos veces el mismo vector: una base no repite, cada vector aporta una dirección nueva.';
      return p.trampas[fi] || p.mira[i < 2 ? 0 : 1];
    },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ rango y nulidad: la barra de columnas
  // Una barra con una casilla por columna de A; se arrastra la división: a la izquierda el rango, a la derecha la nulidad.
  //   v { r }   params { A, r0, mira: [poco, mucho], ok }
  const BX = 30;
  const bw = p => 280 / p.A[0].length;
  XG.figura('lb-rango-barra', {
    ini: p => ({ r: p.r0 }),
    manijas: p => [{ k: 'r', min: 0, max: p.A[0].length, paso: 1, rot: () => '⇔', en: v => [BX + v.r * bw(p), 167], de: x => (x - BX) / bw(p) }],
    ok: (v, p) => v.r === LK.rango(p.A),
    sol: p => ({ r: LK.rango(p.A) }),
    texto: p => `rango ${LK.rango(p.A)} y nulidad ${p.A[0].length - LK.rango(p.A)}`,
    alto: () => 244, pie: 'Arrastra la división de la barra.',
    dib(v, K, p, f) {
      const n = p.A[0].length, r = Math.round(v.r), w = bw(p), { R, piv } = LK.rref(p.A), rk = piv.length;
      let h = LK.mat(K, 36, 4, p.A, { w: 24, et: 'A' });
      h += K.f(f, LK.mat(K, 198, 4, R, { w: 24, et: 'R', col: j => (piv.includes(j) ? 'fh' : '') }));
      for (let j = 0; j < n; j++) {
        h += K.r(BX + j * w + 2, 150, w - 4, 34, j < r ? 'fa' : 'fo', 6) + K.t(BX + j * w + w / 2, 142, `c${sub(j + 1)}`, 's tm');
        if (f > 0.5 && piv.includes(j)) h += K.c(BX + j * w + w / 2, 167, 5, 'fA');
      }
      h += K.l(BX + r * w, 146, BX + r * w, 188, 'lm');
      if (r) h += K.t(BX + (r * w) / 2, 204, `rango ${r}`, 's ta');
      if (r < n) h += K.t(BX + r * w + ((n - r) * w) / 2, 204, `nulidad ${n - r}`, 's tg');
      return h + K.f(f, K.t(170, 230, `${rk} pivotes → rango ${rk}; ${n - rk} libres → nulidad ${n - rk}`, `s ${r === rk ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$${v.r} + ${p.A[0].length - v.r} = ${p.A[0].length}$ columnas`,
    aviso: (v, p) => (v.r < LK.rango(p.A) ? `${p.mira[0]} Con rango ${v.r} quedarían ${p.A[0].length - v.r} columnas libres, y son menos.` : `${p.mira[1]} Con rango ${v.r} solo quedarían ${p.A[0].length - v.r} columnas libres, y son más.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ un vector del espacio nulo, en 3D
  // A es 2×3: cada fila es un plano por el origen (los x con fila·x = 0) y Nul A es la recta donde se cortan. Se ajustan a y b
  // para que x = (a, b, 1) quede en los dos planos.  v { a, b }   params { A, a0, b0, ok }
  const CAMS = {};
  function camara(A) {   // que los dos planos se vean abiertos: la vista que más se aleja de verlos de canto
    const key = JSON.stringify(A);
    if (CAMS[key]) return CAMS[key];
    let best = null;
    for (let az = -180; az < 180; az += 5) for (let el = 16; el <= 40; el += 4) {
      const a = az * Math.PI / 180, e = el * Math.PI / 180, d = [Math.sin(a) * Math.cos(e), Math.cos(a) * Math.cos(e), Math.sin(e)];
      const sc = Math.min(...A.map(n => Math.abs(n[0] * d[0] + n[1] * d[1] + n[2] * d[2]) / Math.hypot(...n))) - 0.0008 * Math.abs(az);
      if (!best || sc > best[0]) best = [sc, az, el];
    }
    return (CAMS[key] = LK.p3({ cx: 118, cy: 150, u: 17, az: best[1], el: best[2] }));
  }
  const ax = (p, a, b) => p.A.map(r => r[0] * a + r[1] * b + r[2]);
  const solN = p => { const n = LK.nulo(p.A)[0], z = LK.F.val(n[2]); return { a: LK.F.val(n[0]) / z, b: LK.F.val(n[1]) / z }; };
  XG.figura('lb-nulo-flecha', {
    ini: p => ({ a: p.a0, b: p.b0 }),
    manijas: () => [{ k: 'a', min: -4, max: 4, paso: 1, et: 'a, primera coordenada de x = (a, b, 1)' }, { k: 'b', min: -4, max: 4, paso: 1, et: 'b, segunda coordenada de x = (a, b, 1)' }],
    ok: (v, p) => ax(p, v.a, v.b).every(y => y === 0),
    sol: p => solN(p),
    texto: p => { const s = solN(p); return `$\\mathbf{x} = (${s.a}, ${s.b}, 1)$: $A\\mathbf{x} = \\mathbf{0}$`; },
    alto: () => 292,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), x = [a, b, 1], y = ax(p, a, b), C3 = camara(p.A);
      let h = LK.ejes3(K, C3, 3.4);
      p.A.forEach((r, i) => { const [u, w] = LK.nulo([r]).map(q => unit(q.map(LK.F.val))); h += LK.plano3(K, C3, u, w, [0, 0, 0], i ? 'fg' : 'fa', 3); });
      const n = unit(LK.nulo(p.A)[0].map(LK.F.val));
      h += K.f(f, LK.recta3(K, C3, [0, 0, 0], n, -6, 6, 'lo gr') + K.t(...C3.P(n.map(q => q * 5.6)).map((q, i) => q + (i ? -8 : 6)), 'Nul A', 's to'));
      h += LK.flecha3(K, C3, [0, 0, 0], x, 'la gr', 'x');
      h += LK.mat(K, 232, 8, p.A, { w: 22, et: 'A' }) + K.t(332, 98, `x = ${tup(x)}`, 's ta', 'end');
      h += K.t(8, 18, 'planos fila₁·x = 0 y fila₂·x = 0', 's tm', 'start');
      return h + K.f(f, K.r(228, 112, 106, 60, 'fc', 6) + K.t(281, 130, 'A·x =', 's tm') + K.t(281, 150, tup(y), y.every(q => !q) ? 'to' : 'tf')
        + K.t(281, 166, y.every(q => !q) ? 'en los dos planos' : 'fuera de Nul A', `s ${y.every(q => !q) ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$A\\,(${v.a}, ${v.b}, 1) = ${ttex(ax(p, v.a, v.b))}$`,
    aviso: (v, p) => {
      const y = ax(p, v.a, v.b), malos = y.map((q, i) => (q ? i + 1 : 0)).filter(Boolean);
      return `A·x = ${tup(y)}, no (0, 0): x se sale del plano de la fila ${malos.join(' y de la fila ')}. Resuelve el sistema con z = 1.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ Ax = b tiene solución si b está en Col A
  // A singular (2×2): sus columnas están en una recta. Se arrastra b hasta un punto que A sí alcanza; al comprobar, el plano
  // entero se aplasta sobre Col A.  v { x, y }   params { A, ini, sol, mira, ok }
  const PI = LK.plano({ x0: -5, x1: 5, y0: -4, y1: 4 }, 170, 118, 24);
  const enCol = (A, b) => A[0][0] * b[1] - A[1][0] * b[0] === 0 && A[0][1] * b[1] - A[1][1] * b[0] === 0;
  const preimagen = (A, b) => { const j = A[0][0] || A[1][0] ? 0 : 1, c = A[0][j] || A[1][j], k = (A[0][j] ? b[0] : b[1]) / c; return j ? [0, k] : [k, 0]; };
  XG.figura('lb-imagen-recta', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-5, -4], max: [5, 4], paso: 1, rot: () => 'b', en: v => [PI.X(v.x), PI.Y(v.y)], de: (x, y) => [(x - PI.ox) / PI.u, (PI.oy - y) / PI.u] }],
    ok: (v, p) => (v.x || v.y) && enCol(p.A, [v.x, v.y]) ? true : false,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$\\mathbf{b}$ sobre la recta $\\operatorname{Col} A$, por ejemplo $${ttex(p.sol)}$`,
    alto: () => 234, pie: 'Arrastra la punta de b.',
    dib(v, K, p, f) {
      const b = [Math.round(v.x), Math.round(v.y)], c1 = [p.A[0][0], p.A[1][0]], c2 = [p.A[0][1], p.A[1][1]], si = enCol(p.A, b);
      let h = LK.rejilla(K, PI, { sin: true });
      for (let i = -4; i <= 4; i++) for (let j = -3; j <= 3; j++) {   // cada punto de la cuadrícula viaja a su imagen A·(i, j): el plano se aplasta
        const q = [i + (p.A[0][0] * i + p.A[0][1] * j - i) * f, j + (p.A[1][0] * i + p.A[1][1] * j - j) * f];
        if (f > 0 && q[0] >= PI.x0 && q[0] <= PI.x1 && q[1] >= PI.y0 && q[1] <= PI.y1) h += K.c(PI.X(q[0]), PI.Y(q[1]), 2.5, "fA");
      }
      const d = c1[0] || c1[1] ? c1 : c2, sg = corta(PI, [0, 0], d);
      if (sg) h += K.f(f, K.l(PI.X(sg[0][0]), PI.Y(sg[0][1]), PI.X(sg[1][0]), PI.Y(sg[1][1]), 'lo'));
      h += flechaP(K, PI, [0, 0], c1, 'lg', 'a₁', { lado: -1 }) + flechaP(K, PI, [0, 0], c2, 'lg', 'a₂') + flechaP(K, PI, [0, 0], b, 'la gr', '');
      h += LK.mat(K, 22, 6, p.A, { w: 22, et: 'A' }) + K.r(226, 6, 108, 22, 'fc', 6) + K.t(280, 22, `b = ${tup(b)}`, 's ta');
      const x = si ? preimagen(p.A, b) : null;
      return h + K.f(f, K.r(196, 196, 138, 34, 'fc', 6) + K.t(265, 210, si ? `A·${tup(x)} = b` : 'b fuera de Col A', `s ${si ? 'to' : 'tf'}`)
        + K.t(265, 225, si ? 'Ax = b tiene solución' : 'Ax = b no tiene solución', `s ${si ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$\\mathbf{b} = (${v.x}, ${v.y}) ${enCol(p.A, [v.x, v.y]) ? '\\in' : '\\notin'} \\operatorname{Col} A$`,
    aviso: (v, p) => (!v.x && !v.y ? 'El cero siempre se alcanza (con x = 0): busca un b distinto de cero que A también alcance.' : `${p.mira} b = ${tup([v.x, v.y])} no es múltiplo de las columnas de A.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ el valor de k que baja el rango
  // A es 2×3 con una k en la segunda fila; sus filas son flechas en 3D. El rango baja a 1 cuando las dos filas quedan sobre la
  // misma recta.  v { k }   params { f1, f2: [·, ·, ·] con null en el lugar de k, k, k0, mira, ok }
  const fila2 = (p, k) => p.f2.map(e => (e == null ? k : e));
  const C5 = LK.p3({ cx: 120, cy: 156, u: 13, az: 28, el: 24 });
  XG.figura('lb-rango-con-k', {
    ini: p => ({ k: p.k0 }),
    manijas: () => [{ k: 'k', min: -6, max: 6, paso: 1, et: 'k, la entrada que falta' }],
    ok: (v, p) => LK.rango([p.f1, fila2(p, v.k)]) === 1,
    sol: p => ({ k: p.k }),
    texto: p => `$k = ${p.k}$: la segunda fila es múltiplo de la primera y el rango baja a 1`,
    alto: () => 280,
    dib(v, K, p, f) {
      const k = Math.round(v.k), A = [p.f1, fila2(p, k)], rk = LK.rango(A);
      let h = LK.ejes3(K, C5, 4) + LK.flecha3(K, C5, [0, 0, 0], A[0], 'lg gr', 'fila₁') + LK.flecha3(K, C5, [0, 0, 0], A[1], 'la gr', 'fila₂');
      h += LK.mat(K, 236, 8, A, { w: 24, et: 'A', cls: (i, j) => (i === 1 && p.f2[j] == null ? 'ta' : '') });
      const { R } = LK.rref(A);
      return h + K.f(f, K.t(282, 88, 'escalonada', 's tm') + LK.mat(K, 200, 96, R) + K.t(282, 188, `rango ${rk}`, rk === 1 ? 'to' : 'tf')
        + K.t(282, 206, rk === 1 ? 'Fil A es una recta' : 'Fil A es un plano', `s ${rk === 1 ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$\\operatorname{rango} ${mtex([p.f1, fila2(p, v.k)])} = ${LK.rango([p.f1, fila2(p, v.k)])}$`,
    aviso: (v, p) => `${p.mira} Con k = ${v.k} la fila₂ = ${tup(fila2(p, v.k))} no es múltiplo de la fila₁: rango 2.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ la relación entre columnas, leída de R
  // Una columna no pivote de R dice cómo se arma la columna de A con las columnas pivote. Lugares: los dos coeficientes y la
  // dimensión de Col A.  params { A, col, metas: [a, b, dim], fichas, mira: [3], trampas: { 'i:ficha': aviso }, ok }
  XG.rotula('lb-relacion-columnas', {
    slots: () => [{ x: 98, y: 124, w: 52, h: 36 }, { x: 214, y: 124, w: 52, h: 36 }, { x: 214, y: 174, w: 52, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 222,
    texto: p => `$\\mathbf{c}_${p.col + 1} = ${p.metas[0]}\\,\\mathbf{c}_1 ${p.metas[1].startsWith('−') ? '-' : '+'} ${p.metas[1].replace('−', '')}\\,\\mathbf{c}_2$ y $\\dim \\operatorname{Col} A = ${p.metas[2]}$`,
    fondo(K, p, f) {
      const { R } = LK.rref(p.A), o = { w: 26 }, c = p.col;
      let h = LK.mat(K, 34, 6, p.A, { ...o, et: 'A', col: j => (j === c ? 'fh' : '') }) + LK.mat(K, 204, 6, R, { ...o, et: 'R', col: j => (f > 0.5 && j === c ? 'fh' : '') });
      h += K.t(66, 129, `c${sub(c + 1)} =`, '', 'end') + K.t(126, 129, '· c₁ +', '', 'start') + K.t(242, 129, '· c₂', '', 'start') + K.t(184, 179, 'dim Col A =', '', 'end');
      const a = LK.T(p.A), suma = a[0].map((_, i) => LK.F.add(LK.F.mul(LK.fr(+p.metas[0].replace('−', '-')), a[0][i]), LK.F.mul(LK.fr(+p.metas[1].replace('−', '-')), a[1][i])));
      return h + K.f(f, K.t(170, 214, `${p.metas[0]}·${tup(a[0])} ${p.metas[1].startsWith('−') ? '−' : '+'} ${p.metas[1].replace('−', '')}·${tup(a[1])} = ${tup(suma)}`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ en movimiento: rango + nulidad = columnas
  // Una matriz m×n dibujada como columnas; se fija el número que se pide (la nulidad o el rango) y al soltar caen las fichas en
  // las columnas libres (desde la derecha) o en las columnas pivote (desde la izquierda).
  //   tiro { q, m, n, r, pide: 'nul' | 'rango', et }
  const pedido = t => (t.pide === 'nul' ? t.n - t.r : t.r);
  XG.tiros('lb-lanza-nulidad', {
    perilla: t => ({ et: t.et, min: 0, max: t.n, cara: v => v, lee: v => (t.pide === 'nul' ? `nulidad ${v}` : `rango ${v}`) }),
    meta: t => pedido(t), alto: 196, ms: 1500, pie: 'Fija el número y suelta.',
    dib(t, v, K, p, f) {
      const w = Math.min(34, 296 / t.n), x0 = 170 - (w * t.n) / 2, hc = Math.min(14, 70 / t.m), dato = t.pide === 'nul' ? `rango ${t.r}` : `nulidad ${t.n - t.r}`;
      let h = K.t(170, 18, `matriz ${t.m}×${t.n}, ${dato}`, 's tm');
      for (let j = 0; j < t.n; j++) for (let i = 0; i < t.m; i++) h += K.r(x0 + j * w + 3, 30 + i * hc, w - 6, hc - 2, 'fc', 3);
      for (let j = 0; j < t.n; j++) h += K.t(x0 + j * w + w / 2, 30 + t.m * hc + 14, `c${sub(j + 1)}`, 's tm');
      if (v == null) return h;
      const bien = v === pedido(t), base = 30 + t.m * hc + 24;
      for (let i = 0; i < v; i++) {
        const j = t.pide === 'nul' ? t.n - 1 - i : i, g = Math.max(0, Math.min(1, f * 1.8 - i * 0.12)), y = 186 - (186 - base - 14) * g;
        const cls = f >= 1 ? (i < pedido(t) ? 'fo' : 'fF') : 'fa';
        if (j >= 0 && j < t.n) h += K.r(x0 + j * w + 4, y - 14, w - 8, 26, cls, 6);
        else h += K.r(t.pide === 'nul' ? Math.max(4, x0 - 14 - (i - t.n) * 10) : Math.min(328, x0 + t.n * w + 6 + (i - t.n) * 10), y - 14, 8, 26, 'fF', 3);
      }
      const r = t.pide === 'nul' ? t.r : v, nl = t.pide === 'nul' ? v : t.n - t.r;
      return h + K.f(f * 3 - 2, K.t(170, 186, bien ? `${r} + ${nl} = ${t.n} columnas` : `${r} + ${nl} = ${r + nl}, no ${t.n}`, bien ? 'to' : 'tf'));
    },
    falla: (t, v) => (t.pide === 'nul'
      ? `Con nulidad ${v}, rango + nulidad daría ${t.r + v}; tiene que dar ${t.n}, el número de columnas.`
      : `Con rango ${v}, rango + nulidad daría ${v + t.n - t.r}; tiene que dar ${t.n}, el número de columnas.`),
    cuenta: t => (t.pide === 'nul' ? `$\\operatorname{nul} A = ${t.n} - ${t.r} = ${t.n - t.r}$` : `$\\operatorname{rango} A = ${t.n} - ${t.n - t.r} = ${t.r}$`),
  });
})();
;
//#archivo js/games/lin-escena-23.js
// Álgebra Lineal · juegos de la lección lin-23 «Coordenadas y cambio de base» (spec 2026-12-07-curso-algebra-lineal). Las
// coordenadas de un vector dependen de la base: son la receta de pasos sobre la rejilla de esa base. La misma flecha tiene una
// receta en cada rejilla, y una matriz de cambio de base traduce de una a otra. Armazones de figura-kit.js con el kit LK.
(() => {
  const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = n => String(n).split('').map(d => SUB[d]).join('');
  const tx = q => LK.ftxt(q), tup = v => `(${v.map(tx).join(', ')})`, ttex = v => `(${v.map(LK.ftex).join(', ')})`;
  const flechaP = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const comb = (c, B) => B[0].map((_, i) => B.reduce((s, b, k) => s + c[k] * b[i], 0));
  const num = s => +String(s).replace('−', '-');
  function corta(P, p0, d) {
    let a = -1e9, b = 1e9;
    for (const [i, lo, hi] of [[0, P.x0, P.x1], [1, P.y0, P.y1]]) {
      if (Math.abs(d[i]) < 1e-12) { if (p0[i] < lo - 1e-9 || p0[i] > hi + 1e-9) return null; continue; }
      const ta = (lo - p0[i]) / d[i], tb = (hi - p0[i]) / d[i];
      a = Math.max(a, Math.min(ta, tb)); b = Math.min(b, Math.max(ta, tb));
    }
    return a > b ? null : [[p0[0] + a * d[0], p0[1] + a * d[1]], [p0[0] + b * d[0], p0[1] + b * d[1]]];
  }
  function oblicua(K, P, b1, b2, cls = 'la', n = 14) {
    let h = '';
    const seg = (p0, d) => { const s = corta(P, p0, d); if (s) h += K.l(P.X(s[0][0]), P.Y(s[0][1]), P.X(s[1][0]), P.Y(s[1][1]), cls); };
    for (let k = -n; k <= n; k++) { seg([k * b1[0], k * b1[1]], b2); seg([k * b2[0], k * b2[1]], b1); }
    return `<g opacity="0.55">${h}</g>`;
  }
  // Coordenadas de v en la base {b1, b2} de ℝ² (Cramer, exactas si son enteras).
  const coord2 = (b1, b2, v) => { const d = b1[0] * b2[1] - b1[1] * b2[0]; return [(v[0] * b2[1] - v[1] * b2[0]) / d, (b1[0] * v[1] - b1[1] * v[0]) / d]; };
  // Camino de la receta: c₁ pasos de b₁ y luego c₂ pasos de b₂.
  const camino = (K, P, b1, b2, c, f, cls1 = 'lg', cls2 = 'lo') => {
    const m = comb([c[0], 0], [b1, b2]), e = comb(c, [b1, b2]);
    return flechaP(K, P, [0, 0], [m[0] * Math.min(1, f * 2), m[1] * Math.min(1, f * 2)], `${cls1} gr`, '')
      + (f > 0.5 ? flechaP(K, P, m, [m[0] + (e[0] - m[0]) * Math.min(1, f * 2 - 1), m[1] + (e[1] - m[1]) * Math.min(1, f * 2 - 1)], `${cls2} gr`, '') : '');
  };

  // ------------------------------------------------------------------ la misma flecha en la rejilla de B
  // Un punto se arrastra por los nudos de la rejilla de B; su posición son sus coordenadas en B. Hay que llevarlo a v.
  //   v { c1, c2 }   params { b1, b2, v, ini: [c1, c2], ok }
  const PD = LK.plano({ x0: -8, x1: 8, y0: -5, y1: 5 }, 170, 118, 20);
  const nudo = (p, v) => comb([v.c1, v.c2], [p.b1, p.b2]);
  XG.figura('lb-dos-rejillas', {
    ini: p => ({ c1: p.ini[0], c2: p.ini[1] }),
    manijas: p => [{ k: ['c1', 'c2'], min: [-2, -2], max: [2, 3], paso: 1, rot: () => '●',
      en: v => { const q = nudo(p, v); return [PD.X(q[0]), PD.Y(q[1])]; },
      de: (x, y) => coord2(p.b1, p.b2, [(x - PD.ox) / PD.u, (PD.oy - y) / PD.u]) }],
    ok: (v, p) => { const q = nudo(p, v); return q[0] === p.v[0] && q[1] === p.v[1]; },
    sol: p => { const c = coord2(p.b1, p.b2, p.v); return { c1: c[0], c2: c[1] }; },
    texto: p => `$[\\mathbf{v}]_B = ${ttex(coord2(p.b1, p.b2, p.v))}$`,
    alto: () => 234, pie: 'Arrastra el punto por los nudos de la rejilla de B.',
    dib(v, K, p, f) {
      const c = [Math.round(v.c1), Math.round(v.c2)], q = comb(c, [p.b1, p.b2]);
      let h = LK.rejilla(K, PD, { sin: true }) + oblicua(K, PD, p.b1, p.b2, 'la');
      h += flechaP(K, PD, [0, 0], p.b1, 'lg gr', 'b₁', { lado: -1 }) + flechaP(K, PD, [0, 0], p.b2, 'lo gr', 'b₂');
      h += K.c(PD.X(p.v[0]), PD.Y(p.v[1]), 7, 'fF') + K.t(PD.X(p.v[0]), PD.Y(p.v[1]) - 12, `v = ${tup(p.v)}`, 's tf');
      h += K.c(PD.X(q[0]), PD.Y(q[1]), 4, 'fA');
      h += K.r(6, 6, 132, 40, 'fc', 6) + K.t(14, 22, `en B: (${tx(c[0])}, ${tx(c[1])})`, 's ta', 'start') + K.t(14, 39, `en la estándar: ${tup(q)}`, 's tm', 'start');
      const bien = q[0] === p.v[0] && q[1] === p.v[1];
      return h + K.f(f, camino(K, PD, p.b1, p.b2, c, f) + K.r(196, 196, 138, 34, 'fc', 6)
        + K.t(265, 210, `${tx(c[0])}·b₁ + ${tx(c[1])}·b₂ = ${tup(q)}`.replace('+ −', '− '), `s ${bien ? 'to' : 'tf'}`) + K.t(265, 225, bien ? 'llega a v' : 'no llega a v', `s ${bien ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$${v.c1}\\,\\mathbf{b}_1 + ${v.c2}\\,\\mathbf{b}_2 = ${ttex(nudo(p, v))}$`.replace('+ -', '- '),
    aviso: (v, p) => `Ese nudo es ${v.c1}·b₁ + ${v.c2}·b₂ = ${tup(nudo(p, v))}, no ${tup(p.v)}. Cuenta los pasos de b₁ y de b₂ desde el origen.`.replace('+ −', '− ').replace('+ -', '− '),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ de la receta en B a la cuadrícula estándar
  // Se conocen las coordenadas [v]_B; se arrastra v en la cuadrícula de siempre hasta donde de verdad está.
  //   v { x, y }   params { b1, b2, c: [c1, c2], ini, ok }
  const PE = LK.plano({ x0: -5, x1: 5, y0: -4, y1: 4 }, 170, 118, 24);
  XG.figura('lb-de-b-a-estandar', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-5, -4], max: [5, 4], paso: 1, rot: () => 'v', en: v => [PE.X(v.x), PE.Y(v.y)], de: (x, y) => [(x - PE.ox) / PE.u, (PE.oy - y) / PE.u] }],
    ok: (v, p) => { const q = comb(p.c, [p.b1, p.b2]); return v.x === q[0] && v.y === q[1]; },
    sol: p => { const q = comb(p.c, [p.b1, p.b2]); return { x: q[0], y: q[1] }; },
    texto: p => `$\\mathbf{v} = ${p.c[0]}\\mathbf{b}_1 ${p.c[1] < 0 ? '-' : '+'} ${Math.abs(p.c[1])}\\mathbf{b}_2 = ${ttex(comb(p.c, [p.b1, p.b2]))}$`,
    alto: () => 234, pie: 'Arrastra la punta de v en la cuadrícula estándar.',
    dib(v, K, p, f) {
      const x = [Math.round(v.x), Math.round(v.y)], q = comb(p.c, [p.b1, p.b2]), bien = x[0] === q[0] && x[1] === q[1];
      let h = LK.rejilla(K, PE, { sin: true }) + K.f(f, oblicua(K, PE, p.b1, p.b2, 'lg'));
      h += flechaP(K, PE, [0, 0], p.b1, 'lg gr', 'b₁', { lado: -1 }) + flechaP(K, PE, [0, 0], p.b2, 'lo gr', 'b₂') + flechaP(K, PE, [0, 0], x, 'la gr', 'v');
      h += K.r(206, 6, 128, 40, 'fc', 6) + K.t(270, 22, `[v]_B = ${tup(p.c)}`, 's ta') + K.t(270, 39, `v = ${tup(x)}`, 's tm');
      return h + K.f(f, camino(K, PE, p.b1, p.b2, p.c, f, 'lf', 'lf') + K.c(PE.X(q[0]), PE.Y(q[1]), 6, 'fF')
        + K.r(196, 196, 138, 34, 'fc', 6) + K.t(265, 210, `${p.c[0]}b₁ ${p.c[1] < 0 ? '−' : '+'} ${Math.abs(p.c[1])}b₂ = ${tup(q)}`, `s ${bien ? 'to' : 'tf'}`) + K.t(265, 225, bien ? 'ahí está v' : 'v está en el punto rojo', `s ${bien ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$\\mathbf{v} = (${v.x}, ${v.y})$`,
    aviso: (v, p) => `${p.mira} Tu punto (${tx(v.x)}, ${tx(v.y)}) no es ${p.c[0]}·b₁ ${p.c[1] < 0 ? '−' : '+'} ${Math.abs(p.c[1])}·b₂.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ coordenadas de un polinomio en otra base
  // Base B = {q₁, q₂, q₃} de P₂ dibujada como columnas de coeficientes (en 1, x, x²); se arrastran los tres coeficientes de p.
  //   params { B: [[c0, c1, c2] × 3], nombres: [texto × 3], p: [c0, c1, c2], ptxt, metas, fichas, mira, trampas, ok }
  const polTxt = c => { const t = c.map((a, i) => [a, ['', 'x', 'x²'][i]]).filter(([a]) => a).map(([a, m], k) => `${k ? (a < 0 ? ' − ' : ' + ') : a < 0 ? '−' : ''}${Math.abs(a) === 1 && m ? '' : Math.abs(a)}${m}`).join(''); return t || '0'; };
  XG.rotula('lb-coord-polinomio', {
    slots: () => [0, 1, 2].map(i => ({ x: 98 + i * 72, y: 150, w: 52, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 222,
    texto: p => `$[p]_B = (${p.metas.map(m => m.replace('−', '-')).join(', ')})$`,
    fondo(K, p, f) {
      let h = K.t(170, 18, `p = ${p.ptxt}`, 'ta');
      h += LK.mat(K, 70, 30, LK.T(p.B), { w: 34, et: 'B', col: j => (f > 0.5 ? 'fh' : '') }) + K.t(194, 68, '=', 'tm') + LK.vec(K, 212, 30, p.p, { w: 34 });
      h += [0, 1, 2].map(i => K.t(70 + 7 + 17 + i * 34, 120, `q${sub(i + 1)}`, 's tg')).join('') + K.t(266, 120, 'p', 's ta');
      h += [0, 1, 2].map(i => K.t(30, 46 + i * 22, ['1', 'x', 'x²'][i], 's tm')).join('');
      h += K.t(64, 155, '[p]_B', 's ta', 'end');
      const v = p.metas.map(num), suma = comb(v, p.B);
      return h + K.f(f, K.t(170, 202, `${p.metas.map((m, i) => `${m}·q${sub(i + 1)}`).join(' + ').replace(/\+ −/g, '− ')} = ${polTxt(suma)}`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ la matriz de cambio de base, columna por columna
  // Dibujo de las dos bases B (azul) y C (verde); se llena P_{C←B}: su columna j son las coordenadas de bⱼ en C.
  //   params { B: [b1, b2], C: [c1, c2], metas: [4 entradas por filas], fichas, mira: [4], trampas, ok }
  const PM = LK.plano({ x0: -2, x1: 3, y0: -1, y1: 2.6 }, 84, 160, 34);
  const SLM = [[232, 96], [294, 96], [232, 146], [294, 146]];
  XG.rotula('lb-matriz-cambio', {
    slots: () => SLM.map(([x, y]) => ({ x, y, w: 52, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => `$P_{C \\leftarrow B} = \\begin{bmatrix} ${p.metas[0]} & ${p.metas[1]} \\\\ ${p.metas[2]} & ${p.metas[3]} \\end{bmatrix}$`.replace(/−/g, '-'),
    fondo(K, p, f) {
      let h = LK.rejilla(K, PM, { sin: true });
      h += flechaP(K, PM, [0, 0], p.C[0], 'lg gr', 'c₁', { lado: 1 }) + flechaP(K, PM, [0, 0], p.C[1], 'lg gr', 'c₂', { lado: -1 });
      h += flechaP(K, PM, [0, 0], p.B[0], 'la gr', 'b₁', { lado: -1 }) + flechaP(K, PM, [0, 0], p.B[1], 'la gr', 'b₂', { lado: 1 });
      h += K.t(8, 18, `B = {${tup(p.B[0])}, ${tup(p.B[1])}}`, 's ta', 'start') + K.t(8, 36, `C = {${tup(p.C[0])}, ${tup(p.C[1])}}`, 's tg', 'start');
      h += K.t(263, 54, 'P de B a C', 's tm') + K.t(232, 70, '[b₁]_C', 's ta') + K.t(294, 70, '[b₂]_C', 's ta');
      h += K.pl([[206, 72], [200, 72], [200, 170], [206, 170]], 'lk-cb') + K.pl([[320, 72], [326, 72], [326, 170], [320, 170]], 'lk-cb');
      if (f > 0.01) {
        const m = p.metas.map(num), k = Math.min(1, f);
        [0, 1].forEach(j => {
          const a = [m[j] * p.C[0][0], m[j] * p.C[0][1]], e = p.B[j];
          h += K.f(k, K.pl([[PM.X(0), PM.Y(0)], [PM.X(a[0]), PM.Y(a[1])], [PM.X(e[0]), PM.Y(e[1])]], 'lf d'));
        });
        h += K.f(f, K.t(263, 200, `b₁ = ${m[0]}c₁ + ${m[2]}c₂`.replace(/\+ -/g, '− ').replace(/ 1c/g, ' c'), 's to'));
      }
      return h;
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ escalera en 3D: coordenadas en una base de ℝ³
  // Con tres reglas se eligen c₁, c₂, c₃; el camino c₁b₁ → c₂b₂ → c₃b₃ se dibuja punta con cola y debe terminar en v.
  //   v { c1, c2, c3 }   params { B: [b1, b2, b3], v, ini, ok }
  const C3 = LK.p3({ cx: 96, cy: 196, u: 42, az: 30, el: 22 });
  const sol3 = p => { const M = LK.T(p.B).map((r, i) => [...r, p.v[i]]), { R } = LK.rref(M); return R.map(r => LK.F.val(r[3])); };
  XG.figura('lb-escalera-3d', {
    ini: p => ({ c1: p.ini[0], c2: p.ini[1], c3: p.ini[2] }),
    manijas: () => [1, 2, 3].map(i => ({ k: `c${i}`, min: -3, max: 3, paso: 1, et: `c${sub(i)}, pasos de b${sub(i)}` })),
    ok: (v, p) => { const q = comb([v.c1, v.c2, v.c3], p.B); return q.every((x, i) => x === p.v[i]); },
    sol: p => { const s = sol3(p); return { c1: s[0], c2: s[1], c3: s[2] }; },
    texto: p => `$[\\mathbf{v}]_B = ${ttex(sol3(p))}$`,
    alto: () => 296,
    dib(v, K, p, f) {
      const c = [Math.round(v.c1), Math.round(v.c2), Math.round(v.c3)], cls = ['lg', 'lo', 'lf'];
      let h = LK.ejes3(K, C3, 3), a = [0, 0, 0];
      p.B.forEach((b, i) => { h += LK.flecha3(K, C3, [0, 0, 0], b, 'lm', `b${sub(i + 1)}`); });
      const P = C3.P(p.v); h += K.c(P[0], P[1], 7, 'fF') + K.t(P[0] + 10, P[1] - 8, 'v', 's tf', 'start');
      c.forEach((k, i) => { const b = a.map((x, j) => x + k * p.B[i][j]); h += LK.flecha3(K, C3, a, b, `${cls[i]} gr`, ''); a = b; });
      const E = C3.P(a); h += K.c(E[0], E[1], 4, 'fA');
      h += K.r(222, 6, 112, 58, 'fc', 6) + K.t(278, 22, `v = ${tup(p.v)}`, 's tf') + K.t(278, 40, `c = ${tup(c)}`, 's ta') + K.t(278, 57, `llega a ${tup(a)}`, 's tm');
      const bien = a.every((x, i) => x === p.v[i]);
      return h + K.f(f, LK.mat(K, 230, 80, LK.T(p.B).map((r, i) => [...r, p.v[i]]), { w: 24, aug: 3, et: '' }) + K.t(278, 186, bien ? 'llega a v' : 'no llega a v', `s ${bien ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$${v.c1}\\mathbf{b}_1 + ${v.c2}\\mathbf{b}_2 + ${v.c3}\\mathbf{b}_3 = ${ttex(comb([v.c1, v.c2, v.c3], p.B))}$`.replace(/\+ -/g, '- '),
    aviso: (v, p) => { const q = comb([v.c1, v.c2, v.c3], p.B); return `La escalera termina en ${tup(q)}, no en ${tup(p.v)}. ${p.mira}`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ usar la matriz de cambio
  // P lleva coordenadas en B a coordenadas estándar: x = P·[x]_B. Se arrastran las dos entradas del resultado.
  //   params { P, c: [x]_B, metas, fichas, trampas, mira, ok }
  XG.rotula('lb-aplica-cambio', {
    slots: () => [{ x: 108, y: 132, w: 52, h: 36 }, { x: 108, y: 176, w: 52, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 206,
    texto: p => `$\\mathbf{x} = P[\\mathbf{x}]_B = (${p.metas.map(m => m.replace('−', '-')).join(', ')})$`,
    fondo(K, p, f) {
      let h = LK.mat(K, 34, 8, p.P, { w: 30, et: 'P' }) + LK.vec(K, 112, 8, p.c, { w: 30 }) + K.t(170, 44, '= x', 'tm', 'start');
      h += K.t(46, 82, 'P', 's tm') + K.t(127, 82, '[x]_B', 's ta');
      h += K.t(64, 158, 'x =', 'tm', 'end') + K.pl([[84, 112], [78, 112], [78, 196], [84, 196]], 'lk-cb') + K.pl([[132, 112], [138, 112], [138, 196], [132, 196]], 'lk-cb');
      const b1 = [p.P[0][0], p.P[1][0]], b2 = [p.P[0][1], p.P[1][1]], m = comb(p.c, [b1, b2]);
      h += K.f(f, (() => {
        const a0 = comb([p.c[0], 0], [b1, b2]), xs = [0, a0[0], m[0]], ys = [0, a0[1], m[1]];
        const B = { x0: Math.min(-1, ...xs) - 1, x1: Math.max(1, ...xs) + 1, y0: Math.min(-1, ...ys) - 1, y1: Math.max(1, ...ys) + 1 };
        const u = Math.min(16, 120 / (B.x1 - B.x0), 76 / (B.y1 - B.y0)), PA = LK.plano(B, 168 - B.x0 * u, 120 + B.y1 * u, u);
        let g = '';
        for (let x = PA.x0; x <= PA.x1; x++) g += K.l(PA.X(x), PA.Y(PA.y0), PA.X(x), PA.Y(PA.y1), x ? 'ls' : 'lm');
        for (let y = PA.y0; y <= PA.y1; y++) g += K.l(PA.X(PA.x0), PA.Y(y), PA.X(PA.x1), PA.Y(y), y ? 'ls' : 'lm');
        const a = comb([p.c[0], 0], [b1, b2]);
        return g + flechaP(K, PA, [0, 0], a, 'lg gr', '') + flechaP(K, PA, a, m, 'lo gr', '') + K.c(PA.X(m[0]), PA.Y(m[1]), 5, 'fF') + K.t(PA.X(m[0]), PA.Y(m[1]) - 9, tup(m), 's tf', 'middle');
      })());
      return h;
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ en movimiento: el robot que solo anda por B
  // Un robot avanza solo en las direcciones de la base; se fija cuántos pasos da en la dirección pedida y al soltar camina. Acierta
  // si desde ahí la otra dirección lo lleva a la caja.  tiro { q, b1, b2, v, pide: 0 | 1, et }
  const PT = LK.plano({ x0: -2, x1: 8, y0: -1, y1: 6 }, 90, 166, 19);
  const metaT = t => coord2(t.b1, t.b2, t.v)[t.pide];
  XG.tiros('lb-lanza-coordenada', {
    perilla: t => ({ et: t.et, min: 0, max: 4, cara: v => v, lee: v => `${v} pasos` }),
    meta: t => metaT(t), alto: 212, ms: 1600, pie: 'Fija los pasos y suelta.',
    dib(t, v, K, p, f) {
      const B = [t.b1, t.b2], d = B[t.pide], o = B[1 - t.pide];
      let h = LK.rejilla(K, PT, { sin: true }) + oblicua(K, PT, t.b1, t.b2, 'la', 10);
      h += flechaP(K, PT, [0, 0], d, 'lg gr', t.pide ? 'b₂' : 'b₁', { lado: -1 }) + flechaP(K, PT, [0, 0], o, 'lo gr', t.pide ? 'b₁' : 'b₂');
      h += K.r(PT.X(t.v[0]) - 7, PT.Y(t.v[1]) - 7, 14, 14, 'fF', 3) + K.t(PT.X(t.v[0]), PT.Y(t.v[1]) - 12, `caja ${tup(t.v)}`, 's tf');
      if (v == null) return h + K.c(PT.X(0), PT.Y(0), 6, 'fA');
      const g = Math.min(1, f), q = [v * d[0] * g, v * d[1] * g];
      h += K.l(PT.X(0), PT.Y(0), PT.X(q[0]), PT.Y(q[1]), 'la gr') + K.c(PT.X(q[0]), PT.Y(q[1]), 6, 'fA');
      if (f >= 1) {
        const s = corta(PT, q, o); if (s) h += K.l(PT.X(s[0][0]), PT.Y(s[0][1]), PT.X(s[1][0]), PT.Y(s[1][1]), v === metaT(t) ? 'lo d' : 'lf d');
      }
      return h + K.f(f * 3 - 2, K.r(236, 6, 98, 26, 'fc', 6) + K.t(285, 24, v === metaT(t) ? 'llega a la caja' : 'no pasa por ella', `s ${v === metaT(t) ? 'to' : 'tf'}`));
    },
    falla: (t, v) => { const c = coord2(t.b1, t.b2, t.v); return `Con ${v} pasos la otra dirección no pasa por la caja. ${v < c[t.pide] ? 'Faltan pasos' : 'Sobran pasos'}: resuelve las dos ecuaciones de la receta.`; },
    cuenta: t => { const c = coord2(t.b1, t.b2, t.v); return `$${ttex(t.v)} = ${c[0]}${ttex(t.b1)} + ${c[1]}${ttex(t.b2)}$`; },
  });
})();
;
//#archivo js/games/lin-escena-24.js
// Álgebra Lineal · juegos de la lección lin-24 «Transformaciones lineales» (spec 2026-12-07-curso-algebra-lineal). Una
// transformación lineal respeta la suma y el escalar: el origen se queda, las rectas van a rectas, los puntos igual de separados
// siguen igual de separados y basta saber qué les pasa a los vectores de una base. Armazones de figura-kit.js dibujados con LK.
(() => {
  const sg = n => LK.menos(String(n));
  const vt = v => `(${v.map(sg).join(', ')})`;
  const vx = v => `(${v.join(', ')})`;
  const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const ap = (M, v) => LK.num(LK.av(M, v));
  const suma = (a, b) => a.map((x, i) => LK.num([LK.F.add(x, b[i])])[0]);
  const por = (k, a) => a.map(x => LK.num([LK.F.mul(k, x)])[0]);
  // Recorte al cuadro de un plano (la malla deformada sale del lienzo si no se recorta).
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const asa = (P, kx, ky, mn, mx, rot) => ({ k: [kx, ky], min: mn, max: mx, paso: 1, rot, en: v => [P.X(v[kx]), P.Y(v[ky])], de: (x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u] });
  const fl = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const O = [0, 0];
  // Texto de una componente lineal: lin([2, −1]) → «2x − y».
  const lin = (cs, vs = 'xy') => { let s = ''; cs.forEach((a, i) => { if (!a) return; const t = `${Math.abs(a) === 1 ? '' : Math.abs(a)}${vs[i]}`; s += s ? `${a < 0 ? ' − ' : ' + '}${t}` : `${a < 0 ? '−' : ''}${t}`; }); return s || '0'; };
  const mas = (s, c) => (c ? `${s} ${c < 0 ? '−' : '+'} ${Math.abs(c)}` : s);

  // ------------------------------------------------------------------- la imagen de una suma es la suma de las imágenes
  // Se conocen T(u) y T(v); se arrastra el punto donde cae T(u + v).  v { x, y }   params { u, v, Tu, Tv, ini, ok }
  const PL = LK.plano({ x0: -4, x1: 4, y0: -4, y1: 4 }, 88, 120, 17), PR = LK.plano({ x0: -4, x1: 4, y0: -4, y1: 4 }, 252, 120, 17);
  XG.figura('lt-suma-imagenes', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [asa(PR, 'x', 'y', [-4, -4], [4, 4], () => '?')],
    ok: (v, p) => igual([v.x, v.y], suma(p.Tu, p.Tv)),
    sol: p => { const s = suma(p.Tu, p.Tv); return { x: s[0], y: s[1] }; },
    texto: p => `$T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v}) = ${vx(suma(p.Tu, p.Tv))}$`,
    alto: () => 206, pie: 'Arrastra el punto de la derecha hasta T(u + v).',
    dib(v, K, p, f) {
      const s = suma(p.Tu, p.Tv), uv = suma(p.u, p.v);
      let h = K.t(88, 26, 'antes de T', 's tm') + K.t(252, 26, 'después de T', 's tm') + LK.rejilla(K, PL, { sin: true }) + LK.rejilla(K, PR, { sin: true });
      h += K.pl([[PL.X(0), PL.Y(0)], [PL.X(p.u[0]), PL.Y(p.u[1])], [PL.X(uv[0]), PL.Y(uv[1])], [PL.X(p.v[0]), PL.Y(p.v[1])], [PL.X(0), PL.Y(0)]], 'lm d')
        + fl(K, PL, O, p.u, 'lg', 'u') + fl(K, PL, O, p.v, 'lo', 'v') + fl(K, PL, O, uv, 'la', 'u + v');
      h += fl(K, PR, O, p.Tu, 'lg', 'T(u)') + fl(K, PR, O, p.Tv, 'lo', 'T(v)');
      if (v.x || v.y) h += fl(K, PR, O, [v.x, v.y], 'la');
      return h + K.f(f, K.pl([[PR.X(p.Tu[0]), PR.Y(p.Tu[1])], [PR.X(s[0]), PR.Y(s[1])], [PR.X(p.Tv[0]), PR.Y(p.Tv[1])]], 'lo d')
        + K.c(PR.X(s[0]), PR.Y(s[1]), 6, 'fo') + K.t(252, 200, `T(u) + T(v) = ${vt(s)}`, `s ${igual([v.x, v.y], s) ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `Tu punto: $${vx([v.x, v.y])}$; $T(\\mathbf{u}) + T(\\mathbf{v}) = ${vx(suma(p.Tu, p.Tv))}$`,
    aviso: (v, p) => {
      const w = [v.x, v.y];
      if (igual(w, suma(p.u, p.v))) return 'Ese es u + v, pero sin transformar: lo que se pide es dónde lo deja T.';
      if (igual(w, suma(p.Tu, por(-1, p.Tv))) || igual(w, suma(p.Tv, por(-1, p.Tu)))) return 'Restaste las imágenes. La suma u + v va a la suma T(u) + T(v): arma el paralelogramo con las dos flechas.';
      return 'No hace falta conocer T: si es lineal, T(u + v) es la punta del paralelogramo que forman T(u) y T(v).';
    },
    bien: () => 'T respeta la suma: la imagen del paralelogramo es otro paralelogramo.',
  });

  // ------------------------------------------------------------------- una traslación no es lineal: el origen se mueve
  // S(x) = M·x + (b, d). Se eligen b y d con las reglas hasta que S sea lineal.  v { b, d }   params { M, b0, d0, ok }
  const PQ = LK.plano({ x0: -8, x1: 8, y0: -3, y1: 4 }, 170, 120, 18);
  const S = (p, v, [x, y]) => [p.M[0][0] * x + p.M[0][1] * y + v.b, p.M[1][0] * x + p.M[1][1] * y + v.d];
  XG.figura('lt-quita-traslado', {
    ini: p => ({ b: p.b0, d: p.d0 }),
    manijas: () => [{ k: 'b', min: -3, max: 3, paso: 1, et: 'b, lo que se suma a la primera componente' }, { k: 'd', min: -3, max: 3, paso: 1, et: 'd, lo que se suma a la segunda' }],
    ok: v => v.b === 0 && v.d === 0,
    sol: () => ({ b: 0, d: 0 }),
    texto: p => `$b = 0$ y $d = 0$: $S(x, y) = (${lin(p.M[0]).replace(/−/g, '-')}, ${lin(p.M[1]).replace(/−/g, '-')})$`,
    alto: () => 290,
    dib(v, K, p, f) {
      const b = Math.round(v.b), d = Math.round(v.d), w = { b, d };
      let h = K.t(8, 18, `S(x, y) = (${mas(lin(p.M[0]), b)}, ${mas(lin(p.M[1]), d)})`, 'ta', 'start') + LK.rejilla(K, PQ);
      const q = [[0, 0], [1, 0], [1, 1], [0, 1]].map(c => S(p, w, c));
      let pts = '';
      for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) { const [a, c] = S(p, w, [x, y]); pts += K.c(PQ.X(a), PQ.Y(c), 2.6, 'fA'); }
      h += caja('ltq', PQ, K.p(q.map(([a, c]) => [PQ.X(a), PQ.Y(c)]), 'fa') + pts)
        + K.c(PQ.X(b), PQ.Y(d), 6, 'fF') + K.t(PQ.X(b) + 9, PQ.Y(d) - 8, 'S(0)', 's tf', 'start');
      const su = S(p, w, [1, 0]), sv = S(p, w, [0, 1]), s2 = suma(su, sv), s1 = S(p, w, [1, 1]), ok = igual(s1, s2);
      return h + K.f(f, K.r(150, 26, 184, 40, 'fc', 5) + K.t(330, 42, `S(e₁) + S(e₂) = ${vt(s2)}`, `s ${ok ? 'to' : 'tf'}`, 'end')
        + K.t(330, 60, `S(e₁ + e₂) = ${vt(s1)} ${ok ? '✓' : '✗'}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$S(0, 0) = (${v.b}, ${v.d})$; una lineal deja el origen en $(0, 0)$`,
    aviso: v => (v.b === 0 || v.d === 0 ? 'Vas bien, pero S(0, 0) todavía no es el origen: falta anular la otra componente.' : 'El origen se mueve a S(0, 0) = (b, d). Una transformación lineal siempre deja el cero en el cero.'),
    bien: () => 'Sin el término que traslada, S respeta la suma y los múltiplos: ya es lineal.',
  });

  // ------------------------------------------------------------- puntos igual de separados siguen igual de separados
  // A, B, C en una recta con B en la mitad. Se conocen T(A) y T(B); se arrastra T(C).  v { x, y }   params { A, B, TA, TB, ini }
  XG.figura('lt-punto-medio', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [asa(PR, 'x', 'y', [-4, -4], [4, 4], () => 'C')],
    ok: (v, p) => igual([v.x, v.y], suma(por(2, p.TB), por(-1, p.TA))),
    sol: p => { const s = suma(por(2, p.TB), por(-1, p.TA)); return { x: s[0], y: s[1] }; },
    texto: p => `$T(C) = 2\\,T(B) - T(A) = ${vx(suma(por(2, p.TB), por(-1, p.TA)))}$`,
    alto: () => 206, pie: 'Arrastra C del lado derecho hasta donde lo deja T.',
    dib(v, K, p, f) {
      const C = suma(por(2, p.B), por(-1, p.A)), TC = suma(por(2, p.TB), por(-1, p.TA));
      let h = K.t(88, 26, 'antes de T', 's tm') + K.t(252, 26, 'después de T', 's tm') + LK.rejilla(K, PL, { sin: true }) + LK.rejilla(K, PR, { sin: true });
      h += K.l(PL.X(p.A[0]), PL.Y(p.A[1]), PL.X(C[0]), PL.Y(C[1]), 'la');
      [[p.A, 'A'], [p.B, 'B'], [C, 'C']].forEach(([q, et]) => { h += K.c(PL.X(q[0]), PL.Y(q[1]), 4.5, 'fA') + K.t(PL.X(q[0]) + 8, PL.Y(q[1]) + 4, et, 's ta', 'start'); });
      [[p.TA, 'T(A)'], [p.TB, 'T(B)']].forEach(([q, et]) => { h += K.c(PR.X(q[0]), PR.Y(q[1]), 4.5, 'fA') + K.t(PR.X(q[0]) + 8, PR.Y(q[1]) + 4, et, 's ta', 'start'); });
      return h + K.f(f, K.l(PR.X(p.TA[0]), PR.Y(p.TA[1]), PR.X(TC[0]), PR.Y(TC[1]), 'lo d') + K.c(PR.X(TC[0]), PR.Y(TC[1]), 6, 'fo')
        + K.t(252, 200, `T(C) = 2·T(B) − T(A) = ${vt(TC)}`, `s ${igual([v.x, v.y], TC) ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `Tu $T(C) = ${vx([v.x, v.y])}$; como $C = 2B - A$, $T(C) = 2T(B) - T(A) = ${vx(suma(por(2, p.TB), por(-1, p.TA)))}$`,
    aviso: (v, p) => {
      const w = [v.x, v.y];
      if (igual(w, suma(p.TA, p.TB))) return 'Sumaste T(A) + T(B). Pero C = 2B − A: lo que sirve es 2·T(B) − T(A).';
      if (igual(w, suma(por(2, p.B), por(-1, p.A)))) return 'Ese es C sin transformar. Del lado derecho, C queda tan lejos de T(B) como T(A), del otro lado.';
      return 'T(C) va en la recta de T(A) y T(B), al otro lado de T(B) y a la misma distancia: B es la mitad de A y C.';
    },
    bien: () => 'La recta fue a otra recta y la mitad siguió siendo la mitad: así actúa una transformación lineal.',
  });

  // ------------------------------------------------------- T queda decidida por lo que les hace a los vectores de una base
  // Se sabe T(u₁) = w₁ y T(u₂) = w₂; se arrastran T(e₁) y T(e₂) y el plano entero se deforma.  v { a, b, c, d }
  //   params { u1, w1, u2, w2, ini, ok }   columnas: T(e₁) = (a, b), T(e₂) = (c, d)
  const PB = LK.plano({ x0: -7, x1: 7, y0: -4, y1: 4 }, 170, 120, 22);
  const Mv = v => [[v.a, v.c], [v.b, v.d]];
  const solB = p => { const U = [[p.u1[0], p.u2[0]], [p.u1[1], p.u2[1]]], W = [[p.w1[0], p.w2[0]], [p.w1[1], p.w2[1]]]; return LK.num(LK.mul(W, LK.inv(U))); };
  XG.figura('lt-base-decide', {
    ini: () => ({ a: 1, b: 0, c: 0, d: 1 }),
    manijas: () => [asa(PB, 'a', 'b', [-3, -3], [3, 3], () => 'e₁'), asa(PB, 'c', 'd', [-3, -3], [3, 3], () => 'e₂')],
    ok: (v, p) => igual(ap(Mv(v), p.u1), p.w1) && igual(ap(Mv(v), p.u2), p.w2),
    sol: p => { const M = solB(p); return { a: M[0][0], b: M[1][0], c: M[0][1], d: M[1][1] }; },
    texto: p => { const M = solB(p); return `$T(\\mathbf{e}_1) = (${M[0][0]}, ${M[1][0]})$ y $T(\\mathbf{e}_2) = (${M[0][1]}, ${M[1][1]})$`; },
    alto: () => 236, pie: 'Arrastra las puntas de T(e₁) y T(e₂): el plano se deforma con ellas.',
    dib(v, K, p, f) {
      const M = Mv(v);
      let h = LK.rejilla(K, PB, { sin: true }) + caja('ltb', PB, LK.malla(K, PB, M, { n: 9, sinBase: true }));
      h += K.r(6, 6, 174, 22, 'fc', 5) + K.t(12, 21, `T${vt(p.u1)} = ${vt(p.w1)}   T${vt(p.u2)} = ${vt(p.w2)}`, 's ta', 'start');
      [[p.w1, 'w₁'], [p.w2, 'w₂']].forEach(([q, et]) => { h += `<circle class="xl lm d" cx="${PB.X(q[0])}" cy="${PB.Y(q[1])}" r="8"/>` + K.t(PB.X(q[0]) + 10, PB.Y(q[1]) + 16, et, 's tm', 'start'); });
      h += fl(K, PB, O, [v.a, v.b], 'lg') + fl(K, PB, O, [v.c, v.d], 'lo');
      const i1 = ap(M, p.u1), i2 = ap(M, p.u2), ok1 = igual(i1, p.w1), ok2 = igual(i2, p.w2);
      return h + K.f(f, fl(K, PB, O, i1, ok1 ? 'lo gr' : 'lf gr') + fl(K, PB, O, i2, ok2 ? 'lo gr' : 'lf gr')
        + K.t(330, 222, `T${vt(p.u1)} = ${vt(i1)} ${ok1 ? '✓' : '✗'}   T${vt(p.u2)} = ${vt(i2)} ${ok2 ? '✓' : '✗'}`, `s ${ok1 && ok2 ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const M = Mv(v); return `Con tus columnas: $T${vx(p.u1)} = ${vx(ap(M, p.u1))}$ y $T${vx(p.u2)} = ${vx(ap(M, p.u2))}$`; },
    aviso: (v, p) => {
      const M = Mv(v);
      if (igual([v.a, v.b], p.w1) && igual([v.c, v.d], p.w2)) return `Pusiste T${vt(p.u1)} como si fuera T(e₁), pero ${vt(p.u1)} no es e₁. Escribe e₁ y e₂ como combinación de los vectores dados.`;
      return `Con tus columnas, T${vt(p.u1)} da ${vt(ap(M, p.u1))} y T${vt(p.u2)} da ${vt(ap(M, p.u2))}. Escribe e₁ y e₂ como combinación de ${vt(p.u1)} y ${vt(p.u2)}.`;
    },
    bien: () => 'Dos imágenes de una base bastan: con ellas T queda decidida en todo el plano.',
  });

  // ------------------------------------------------------------------------- la prueba de la suma, casilla por casilla
  // Una función con fórmula; se arrastran T(u) + T(v), T(u + v) y el veredicto.  params { f: [texto], u, v, metas, fichas, mira, trampas, ok }
  XG.rotula('lt-prueba-suma', {
    slots: () => [{ x: 266, y: 82, w: 112, h: 40 }, { x: 266, y: 132, w: 112, h: 40 }, { x: 266, y: 182, w: 112, h: 40 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `${p.metas[0]} y ${p.metas[1]}: ${p.metas[2]} es lineal`, alto: () => 232,
    fondo: (K, p, f) => K.t(8, 22, p.f, 'ta', 'start') + K.t(8, 44, `u = ${p.u}   v = ${p.v}   u + v = ${p.uv}`, 's tm', 'start')
      + K.t(200, 87, 'T(u) + T(v) =', '', 'end') + K.t(200, 137, 'T(u + v) =', '', 'end') + K.t(200, 187, '¿es lineal?', '', 'end')
      + K.f(f, K.t(8, 224, p.cuenta, 's to', 'start')),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- una combinación de entradas da la misma combinación de salidas
  // Se conocen T(u) y T(v); con a y b se arma a·T(u) + b·T(v) hasta la meta w.  v { a, b }   params { Tu, Tv, w, sol, ini, ok }
  const PC = LK.plano({ x0: -9, x1: 9, y0: -4, y1: 5 }, 170, 116, 16);
  XG.figura('lt-combina-imagen', {
    ini: p => ({ a: p.ini[0], b: p.ini[1] }),
    manijas: () => [{ k: 'a', min: -3, max: 3, paso: 1, et: 'a, las veces de u' }, { k: 'b', min: -3, max: 3, paso: 1, et: 'b, las veces de v' }],
    ok: (v, p) => v.a === p.sol[0] && v.b === p.sol[1],
    sol: p => ({ a: p.sol[0], b: p.sol[1] }),
    texto: p => `$\\mathbf{x} = ${p.sol[0]}\\mathbf{u} + ${p.sol[1]}\\mathbf{v}$: $T(\\mathbf{x}) = ${p.sol[0]}\\,T(\\mathbf{u}) + ${p.sol[1]}\\,T(\\mathbf{v}) = ${vx(p.w)}$`.replace(/\+ -/g, '- '),
    alto: () => 290,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), A = por(a, p.Tu), R = suma(A, por(b, p.Tv)), ok = igual(R, p.w);
      let h = LK.rejilla(K, PC) + K.t(8, 18, `x = ${sg(a)}·u + ${sg(b)}·v`, 'ta', 'start');
      h += `<circle class="xl lm d" cx="${PC.X(p.w[0])}" cy="${PC.Y(p.w[1])}" r="9"/>` + K.t(PC.X(p.w[0]) + 12, PC.Y(p.w[1]) - 8, `w = ${vt(p.w)}`, 's tm', 'start');
      h += fl(K, PC, O, p.Tu, 'lg', 'T(u)') + fl(K, PC, O, p.Tv, 'lo', 'T(v)');
      h += caja('ltc', PC, (a ? fl(K, PC, O, A, 'lg d') : '') + (b ? fl(K, PC, A, R, 'lo d') : '') + (a || b ? fl(K, PC, O, R, 'la gr') : ''));
      return h + K.f(f, K.t(330, 18, `T(x) = ${vt(R)} ${ok ? '= w' : '≠ w'}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$T(\\mathbf{x}) = ${v.a}\\,T(\\mathbf{u}) + ${v.b}\\,T(\\mathbf{v}) = ${vx(suma(por(v.a, p.Tu), por(v.b, p.Tv)))}$`,
    aviso: (v, p) => (v.a === p.sol[1] && v.b === p.sol[0] ? 'Cambiaste los papeles de a y b: a multiplica a T(u) y b a T(v).'
      : `Con a = ${sg(v.a)} y b = ${sg(v.b)}, T(x) = a·T(u) + b·T(v) = ${vt(suma(por(v.a, p.Tu), por(v.b, p.Tv)))}, no ${vt(p.w)}.`),
    bien: () => 'T no mira dentro: la misma receta de u y v da la misma receta de T(u) y T(v).',
  });

  // ---------------------------------------------------------------------- en movimiento: un dron que estira la imagen
  // Se conoce T(v); el dron vuela a T(k·v) = k·T(v). Se fija k y al soltar vuela.  tiro { q, Tv, w, k, et }
  const PD = LK.plano({ x0: -13, x1: 13, y0: -6, y1: 6 }, 170, 86, 12);
  XG.tiros('lt-dron-escala', {
    perilla: t => ({ et: t.et, min: -4, max: 4, cara: v => v, lee: v => `k = ${sg(v)}` }),
    meta: t => t.k, alto: 176, ms: 1500, pie: 'Fija k y suelta: el dron vuela a k·T(v).',
    dib(t, v, K, p, f) {
      let h = LK.rejilla(K, PD, { cada: 4 }) + fl(K, PD, O, t.Tv, 'lg gr', 'T(v)');
      h += `<circle class="xl lo" cx="${PD.X(t.w[0])}" cy="${PD.Y(t.w[1])}" r="9"/>` + K.c(PD.X(t.w[0]), PD.Y(t.w[1]), 3, 'fO');
      if (v == null) return h;
      const R = por(v, t.Tv), x = R[0] * f, y = R[1] * f, ok = igual(R, t.w);
      for (let j = 1; j <= Math.abs(v) && j <= Math.abs(v) * f + 1e-9; j++) { const q = por(Math.sign(v) * j, t.Tv); h += K.c(PD.X(q[0]), PD.Y(q[1]), 2.5, 'fA'); }
      h += K.l(PD.X(0), PD.Y(0), PD.X(x), PD.Y(y), 'la d') + K.r(PD.X(x) - 7, PD.Y(y) - 4, 14, 8, f >= 1 ? (ok ? 'fo' : 'ff') : 'fA', 3)
        + K.l(PD.X(x) - 9, PD.Y(y) - 6, PD.X(x) + 9, PD.Y(y) - 6, 'la gr');
      return h + K.f(f * 3 - 2, K.t(332, 170, `${sg(v)}·T(v) = ${vt(R)}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => `Con k = ${sg(v)} el dron llega a ${vt(por(v, t.Tv))}; la meta está en ${vt(t.w)}.`,
    cuenta: t => `$T(${t.k}\\mathbf{v}) = ${t.k}\\,T(\\mathbf{v}) = ${t.k} \\cdot ${vx(t.Tv)} = ${vx(t.w)}$`,
  });
})();
;
//#archivo js/games/lin-escena-25.js
// Álgebra Lineal · juegos de la lección lin-25 «Matriz estándar y geometría del plano» (spec 2026-12-07-curso-algebra-lineal).
// Las columnas de la matriz son T(e₁) y T(e₂); girar, reflejar, proyectar, estirar y cizallar son matrices, y componer es
// multiplicar (el orden importa). La rejilla entera se deforma con LK.malla. Armazones de figura-kit.js.
(() => {
  const sg = n => LK.menos(String(n));
  const vt = v => `(${v.map(sg).join(', ')})`;
  const vx = v => `(${v.join(', ')})`;
  const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const ap = (M, v) => LK.num(LK.av(M, v));
  const mx = M => `\\begin{bmatrix} ${M.map(r => r.map(LK.ftex).join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const asa = (P, kx, ky, mn, mx2, rot) => ({ k: [kx, ky], min: mn, max: mx2, paso: 1, rot, en: v => [P.X(v[kx]), P.Y(v[ky])], de: (x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u] });
  const fl = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const O = [0, 0];
  // La letra F (no tiene simetrías: se nota si quedó girada o reflejada), movida a `en`.
  const LETRA = [[0, 0], [0, 2], [1.2, 2], [1.2, 1.6], [0.4, 1.6], [0.4, 1.2], [1, 1.2], [1, 0.8], [0.4, 0.8], [0.4, 0]];
  const fig = (P, M, en = [0, 0]) => LETRA.map(([x, y]) => { const a = x + en[0], b = y + en[1]; return [P.X(M[0][0] * a + M[0][1] * b), P.Y(M[1][0] * a + M[1][1] * b)]; });
  const llena = (K, P, M, cls, en) => K.p(fig(P, M, en), cls);
  const borde = (K, P, M, cls, en) => { const q = fig(P, M, en); return K.pl([...q, q[0]], cls); };
  const I = [[1, 0], [0, 1]];
  const Mc = v => [[v.a, v.c], [v.b, v.d]];
  const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');

  // --------------------------------------------------------------- se arrastran T(e₁) y T(e₂) y el plano entero se deforma
  // Se busca la matriz de una transformación descrita con palabras; la F punteada es la meta.  v { a, b, c, d }
  //   params { M: la matriz pedida, que: texto, trampas: [[matriz, aviso]], ok }
  const PB = LK.plano({ x0: -7, x1: 7, y0: -4, y1: 4 }, 170, 124, 22);
  XG.figura('lt-arrastra-base', {
    ini: () => ({ a: 1, b: 0, c: 0, d: 1 }),
    manijas: () => [asa(PB, 'a', 'b', [-2, -2], [2, 2], () => 'e₁'), asa(PB, 'c', 'd', [-2, -2], [2, 2], () => 'e₂')],
    ok: (v, p) => igual(Mc(v).flat(), p.M.flat()),
    sol: p => ({ a: p.M[0][0], b: p.M[1][0], c: p.M[0][1], d: p.M[1][1] }),
    texto: p => `$A = ${mx(p.M)}$`,
    alto: () => 240, pie: 'Arrastra las puntas de T(e₁) y T(e₂) hasta que la F caiga en la punteada.',
    dib(v, K, p, f) {
      const M = Mc(v), ok = igual(M.flat(), p.M.flat());
      let h = LK.rejilla(K, PB, { sin: true }) + caja('lta', PB, LK.malla(K, PB, M, { n: 9, sinBase: true, sinCuadro: true }) + llena(K, PB, M, 'fa'));
      h += borde(K, PB, p.M, 'lo d') + fl(K, PB, O, [v.a, v.b], 'lg') + fl(K, PB, O, [v.c, v.d], 'lo');
      h += K.r(6, 6, 96, 64, 'fc', 6) + LK.mat(K, 34, 12, M, { w: 26, h: 24, et: 'A =', col: j => (j ? 'fho' : 'fhg') });
      return h + K.t(332, 20, p.que, 's tm', 'end') + K.f(f, K.t(332, 230, ok ? 'la F cae justo en la meta' : 'la F no cae en la punteada', `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `Tu matriz: $${mx(Mc(v))}$ (columnas $T(\\mathbf{e}_1)$ y $T(\\mathbf{e}_2)$)`,
    aviso: (v, p) => {
      const M = Mc(v).flat();
      for (const [T, a] of p.trampas || []) if (igual(M, T.flat())) return a;
      if (igual([v.a, v.b], [p.M[0][0], p.M[1][0]])) return 'T(e₁) ya está bien; falta llevar T(e₂) a donde la transformación deja a e₂.';
      if (igual([v.c, v.d], [p.M[0][1], p.M[1][1]])) return 'T(e₂) ya está bien; falta llevar T(e₁) a donde la transformación deja a e₁.';
      return 'Piensa en el vector (1, 0) solo: ¿a dónde lo manda la transformación? Esa es la primera columna.';
    },
    bien: () => 'Las columnas de la matriz son las imágenes de e₁ y e₂: con ellas se mueve todo el plano.',
  });

  // ------------------------------------------------------------------ leer la matriz en la rejilla deformada
  // La rejilla deformada por M, con T(e₁) y T(e₂); se arrastran las cuatro entradas.  params { M, fichas, metas, trampas, mira, ok }
  const PL = LK.plano({ x0: -4, x1: 4, y0: -3, y1: 3 }, 104, 104, 22);
  XG.rotula('lt-lee-columnas', {
    slots: () => [{ x: 254, y: 84, w: 40, h: 38 }, { x: 300, y: 84, w: 40, h: 38 }, { x: 254, y: 130, w: 40, h: 38 }, { x: 300, y: 130, w: 40, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `$${mx(p.M)}$`, alto: () => 208,
    fondo: (K, p, f) => {
      const [[a, c], [b, d]] = p.M;
      let h = LK.rejilla(K, PL, { sin: true }) + caja('ltl', PL, LK.malla(K, PL, p.M, { n: 9, e1: ' ', e2: ' ' }))
        + K.t(Math.min(PL.X(a) + 6, 168), PL.Y(b) + (b > d ? -6 : 14), 'T(e₁)', 's tg', 'start') + K.t(Math.min(PL.X(c) + 6, 168), PL.Y(d) + (d >= b ? -6 : 14), 'T(e₂)', 's to', 'start');
      h += K.pl([[234, 60], [228, 60], [228, 154], [234, 154]], 'lk-cb') + K.pl([[320, 60], [326, 60], [326, 154], [320, 154]], 'lk-cb') + K.t(222, 112, 'A =', 'tm', 'end');
      h += K.t(254, 46, 'col 1', 's tg') + K.t(300, 46, 'col 2', 's to');
      return h + K.f(f, K.t(8, 188, `T(e₁) = ${vt([a, b])}`, 's tg', 'start') + K.t(8, 204, `T(e₂) = ${vt([c, d])}`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ el espejo: se gira la recta hasta que el reflejo cuadre
  // Recta por el origen con ángulo θ; la F se refleja en ella. La meta es la F punteada.  v { th }   params { th, en, ok }
  const PE = LK.plano({ x0: -7, x1: 7, y0: -4, y1: 4 }, 170, 102, 20);
  const COS = { 0: '1', 30: '√3/2', 60: '1/2', 90: '0', 120: '−1/2', 150: '−√3/2', 180: '−1', 210: '−√3/2', 240: '−1/2', 270: '0', 300: '1/2', 330: '√3/2' };
  const SEN = a => COS[(a + 270) % 360];
  const refl = th => { const t = 2 * th * Math.PI / 180; return [[Math.cos(t), Math.sin(t)], [Math.sin(t), -Math.cos(t)]]; };
  XG.figura('lt-espejo-recta', {
    ini: p => ({ th: p.th0 }),
    manijas: () => [{ k: 'th', min: 0, max: 165, paso: 15, et: 'θ, el ángulo del espejo (grados)' }],
    ok: (v, p) => v.th === p.th,
    sol: p => ({ th: p.th }),
    texto: p => `$\\theta = ${p.th}^\\circ$`,
    alto: () => 250,
    dib(v, K, p, f) {
      const th = Math.round(v.th / 15) * 15, R = refl(th), t = th * Math.PI / 180, d = [Math.cos(t) * 9, Math.sin(t) * 9];
      let h = LK.rejilla(K, PE, { sin: true }) + llena(K, PE, I, 'fg', p.en) + borde(K, PE, refl(p.th), 'lo d', p.en);
      h += caja('lte', PE, K.l(PE.X(-d[0]), PE.Y(-d[1]), PE.X(d[0]), PE.Y(d[1]), 'lm gr') + llena(K, PE, R, 'fa', p.en));
      h += K.t(8, 18, `espejo a ${th}°`, 's tm', 'start');
      const m = [[COS[2 * th % 360], SEN(2 * th % 360)], [SEN(2 * th % 360), COS[(2 * th + 180) % 360]]];
      return h + K.f(f, K.r(214, 4, 122, 60, 'fc', 6) + LK.mat(K, 246, 8, m, { w: 38, h: 24, et: 'A =' }));
    },
    lee: v => `Espejo a $${v.th}^\\circ$: la matriz es $\\begin{bmatrix} \\cos ${2 * v.th}^\\circ & \\operatorname{sen} ${2 * v.th}^\\circ \\\\ \\operatorname{sen} ${2 * v.th}^\\circ & -\\cos ${2 * v.th}^\\circ \\end{bmatrix}$`,
    aviso: (v, p) => (v.th === (p.th + 90) % 180 ? 'Ese espejo es perpendicular al bueno: la F queda al otro lado. Gíralo un cuarto de vuelta.'
      : 'El reflejo no cae sobre la punteada. El espejo pasa justo por la mitad entre cada punto y su reflejo.'),
    bien: () => 'Cada punto y su reflejo quedan a la misma distancia del espejo, en una perpendicular.',
  });

  // ------------------------------------------------------------- la sombra: proyectar un punto sobre una recta por el origen
  // Recta L con dirección u; se arrastra el pie Q de la perpendicular desde P. Al comprobar, el plano entero se aplasta en L.
  //   v { x, y }   params { u, P, ini, ok }
  const PS = LK.plano({ x0: -7, x1: 7, y0: -4, y1: 4 }, 170, 114, 22);
  const proy = p => LK.num(LK.proy(p.P, p.u));
  const Mp = p => { const n = LK.dot(p.u, p.u); return [[LK.F.div(p.u[0] * p.u[0], n), LK.F.div(p.u[0] * p.u[1], n)], [LK.F.div(p.u[0] * p.u[1], n), LK.F.div(p.u[1] * p.u[1], n)]]; };
  XG.figura('lt-proyecta-sombra', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [asa(PS, 'x', 'y', [-4, -4], [4, 4], () => 'Q')],
    ok: (v, p) => igual([v.x, v.y], proy(p)),
    sol: p => { const q = proy(p); return { x: q[0], y: q[1] }; },
    texto: p => `$Q = ${vx(proy(p))}$; la proyección es $${mx(Mp(p))}$`,
    alto: () => 232, pie: 'Arrastra Q sobre la recta, al pie de la perpendicular desde P.',
    dib(v, K, p, f) {
      const q = proy(p), d = [p.u[0] * 4, p.u[1] * 4], M = LK.num(Mp(p));
      let h = LK.rejilla(K, PS) + caja('ltp', PS, (f > 0.01 ? LK.malla(K, PS, M, { n: 9, t: f, cls: 'lo', sinBase: true }) : '') + K.l(PS.X(-d[0]), PS.Y(-d[1]), PS.X(d[0]), PS.Y(d[1]), 'la gr'));
      h += K.t(PS.X(d[0] * 0.8), PS.Y(d[1] * 0.8) - 8, 'L', 'ta') + K.c(PS.X(p.P[0]), PS.Y(p.P[1]), 5, 'fk') + K.t(PS.X(p.P[0]) + 8, PS.Y(p.P[1]) - 6, `P ${vt(p.P)}`, 's', 'start');
      h += K.l(PS.X(p.P[0]), PS.Y(p.P[1]), PS.X(v.x), PS.Y(v.y), 'lm d');
      return h + K.f(f, K.c(PS.X(q[0]), PS.Y(q[1]), 6, 'fo') + K.r(6, 6, 150, 58, 'fc', 6) + LK.mat(K, 40, 10, Mp(p), { w: 34, h: 24, et: 'A =' }));
    },
    lee: (v, p) => `$\\operatorname{proy}_L P = \\tfrac{P \\cdot \\mathbf{u}}{\\mathbf{u} \\cdot \\mathbf{u}}\\,\\mathbf{u} = ${vx(proy(p))}$; tu $Q = ${vx([v.x, v.y])}$`,
    aviso: (v, p) => {
      const enL = v.x * p.u[1] - v.y * p.u[0] === 0;
      if (enL) return 'Q ya está sobre la recta, pero el segmento PQ no queda perpendicular a ella. Corre Q por la recta.';
      return 'La sombra de P cae sobre la recta L: Q tiene que estar en L, al pie de la perpendicular que baja desde P.';
    },
    bien: () => 'La proyección manda todo el plano a la recta: cada punto cae al pie de su perpendicular.',
  });

  // ------------------------------------------------------------------ componer es multiplicar, y el orden importa
  // La F y su imagen final; se arrastra qué se hace primero, qué después y la matriz del total.  params { metas, fichas, defs, uno, dos, total, ok, mira, trampas }
  const P1 = LK.plano({ x0: -3, x1: 3, y0: -3, y1: 3 }, 84, 88, 15), P2 = LK.plano({ x0: -3, x1: 3, y0: -3, y1: 3 }, 256, 88, 15);
  XG.rotula('lt-compone-orden', {
    slots: () => [{ x: 70, y: 188, w: 84, h: 38 }, { x: 170, y: 188, w: 84, h: 38 }, { x: 274, y: 188, w: 90, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `primero ${p.metas[0]}, después ${p.metas[1]}: ${p.metas[2]}`, alto: () => 214,
    fondo: (K, p, f) => {
      let h = K.t(170, 16, p.defs, 's tm') + LK.rejilla(K, P1, { sin: true }) + LK.rejilla(K, P2, { sin: true }) + llena(K, P1, I, 'fg') + llena(K, P2, p.total, 'fa');
      h += K.t(84, 150, 'la F', 's tg') + K.t(256, 150, 'lo que debe quedar', 's ta') + K.ar(136, 88, 204, 88, 'lm');
      h += K.t(70, 166, 'primero', 's tm') + K.t(170, 166, 'después', 's tm') + K.t(274, 166, 'matriz del total', 's tm');
      return h + K.f(f, borde(K, P1, p.uno, 'lo d') + K.t(170, 78, p.medio, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ estirar los ejes: una matriz diagonal
  // diag(a, d) con dos reglas; la F se estira (y se voltea con un negativo) hasta la punteada.  v { a, d }   params { a, d, ok }
  const PD = LK.plano({ x0: -8, x1: 8, y0: -4, y1: 4 }, 170, 104, 18);
  XG.figura('lt-estira-ejes', {
    ini: () => ({ a: 1, d: 1 }),
    manijas: () => [{ k: 'a', min: -3, max: 3, paso: 1, et: 'a, cuánto se estira el eje x' }, { k: 'd', min: -3, max: 3, paso: 1, et: 'd, cuánto se estira el eje y' }],
    ok: (v, p) => v.a === p.a && v.d === p.d,
    sol: p => ({ a: p.a, d: p.d }),
    texto: p => `$A = ${mx([[p.a, 0], [0, p.d]])}$`,
    alto: () => 290,
    dib(v, K, p, f) {
      const a = Math.round(v.a), d = Math.round(v.d), M = [[a, 0], [0, d]], ok = a === p.a && d === p.d;
      let h = LK.rejilla(K, PD) + caja('ltd', PD, LK.malla(K, PD, M, { n: 9, sinBase: true, sinCuadro: true, op: 0.3 }) + llena(K, PD, M, 'fa'));
      h += borde(K, PD, [[p.a, 0], [0, p.d]], 'lo d') + K.r(6, 4, 100, 60, 'fc', 6) + LK.mat(K, 38, 8, M, { w: 26, h: 24, et: 'A =' });
      return h + K.f(f, K.t(332, 20, ok ? 'la F cae en la punteada' : 'no coincide con la punteada', `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `$A = ${mx([[v.a, 0], [0, v.d]])}$: $(x, y) \\mapsto (${v.a}x,\\; ${v.d}y)$`,
    aviso: (v, p) => {
      if (v.a === p.d && v.d === p.a) return 'Cambiaste los ejes: a estira lo horizontal y d lo vertical.';
      if (Math.abs(v.a) === Math.abs(p.a) && Math.abs(v.d) === Math.abs(p.d)) return 'El tamaño ya cuadra, pero la F quedó volteada al revés: un número negativo refleja ese eje.';
      return 'Mide la punteada: ¿cuántas veces más ancha y más alta que la F? Fíjate también hacia dónde mira.';
    },
    bien: () => 'Una matriz diagonal estira cada eje por su cuenta; un negativo, además, lo refleja.',
  });

  // ---------------------------------------------------------- en movimiento: aplicar la misma matriz una y otra vez
  // Un punto salta con A, A², A³…; se fija k y al soltar salta k veces.  tiro { q, M, x0, k, max, et }
  const PO = LK.plano({ x0: -6, x1: 6, y0: -3, y1: 3 }, 170, 86, 26);
  const orbita = (t, k) => { const out = [t.x0]; for (let j = 0; j < k; j++) out.push(ap(t.M, out[j])); return out; };
  XG.tiros('lt-orbita-potencias', {
    perilla: t => ({ et: t.et, min: 0, max: t.max, cara: v => v, lee: v => `${v} ${v === 1 ? 'vez' : 'veces'}` }),
    meta: t => t.k, alto: 176, ms: 1700, pie: 'Fija cuántas veces se aplica A y suelta.',
    dib(t, v, K, p, f) {
      const meta = orbita(t, t.k)[t.k];
      let h = LK.rejilla(K, PO) + K.c(PO.X(t.x0[0]), PO.Y(t.x0[1]), 5, 'fk') + K.t(PO.X(t.x0[0]) + 8, PO.Y(t.x0[1]) - 8, 'x₀', 's', 'start');
      h += `<circle class="xl lo" cx="${PO.X(meta[0])}" cy="${PO.Y(meta[1])}" r="10"/>` + K.c(PO.X(meta[0]), PO.Y(meta[1]), 3, 'fO');
      h += K.r(6, 4, 96, 60, 'fc', 6) + LK.mat(K, 38, 8, t.M, { w: 26, h: 24, et: 'A =' });
      if (v == null) return h;
      const pts = orbita(t, v), s = f * v, j = Math.min(v - 1, Math.floor(s)), r = s - j;
      for (let i = 1; i <= Math.min(v, Math.floor(s + 1e-9)); i++) h += K.l(PO.X(pts[i - 1][0]), PO.Y(pts[i - 1][1]), PO.X(pts[i][0]), PO.Y(pts[i][1]), 'la d') + K.c(PO.X(pts[i][0]), PO.Y(pts[i][1]), 3, 'fA');
      const a = pts[Math.max(0, j)], b = pts[Math.max(0, j) + 1] || a, x = a[0] + (b[0] - a[0]) * r, y = a[1] + (b[1] - a[1]) * r, ok = igual(pts[v], meta);
      return h + K.c(PO.X(x), PO.Y(y), 6, f >= 1 ? (ok ? 'fo' : 'ff') : 'fA') + K.f(f * 3 - 2, K.t(332, 170, `A${sup(v)}·x₀ = ${vt(pts[v])}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => `Con ${v} ${v === 1 ? 'vez' : 'veces'} el punto queda en ${vt(orbita(t, v)[v])}; la meta es ${vt(orbita(t, t.k)[t.k])}.`,
    cuenta: t => `$A^{${t.k}}\\mathbf{x}_0 = ${vx(orbita(t, t.k)[t.k])}$`,
  });
})();
;
//#archivo js/games/lin-escena-26.js
// Álgebra Lineal · juegos de la lección lin-26 «Núcleo e imagen» (spec 2026-12-07-curso-algebra-lineal). El núcleo es lo que T
// aplasta hasta el cero; la imagen, lo que alcanza (el espacio de las columnas). rango + nulidad = dimensión del dominio; T es
// inyectiva si el núcleo es solo el cero y sobreyectiva si la imagen es todo. Armazones de figura-kit.js dibujados con LK.
(() => {
  const sg = n => LK.menos(String(n));
  const vt = v => `(${v.map(sg).join(', ')})`;
  const vx = v => `(${v.join(', ')})`;
  const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const ap = (M, v) => LK.num(LK.av(M, v));
  const cero = v => v.every(x => x === 0);
  const mx = M => `\\begin{bmatrix} ${M.map(r => r.map(LK.ftex).join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const asa = (P, kx, ky, mn, mx2, rot) => ({ k: [kx, ky], min: mn, max: mx2, paso: 1, rot, en: v => [P.X(v[kx]), P.Y(v[ky])], de: (x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u] });
  const fl = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const recta = (K, P, p0, d, cls) => K.l(P.X(p0[0] - 20 * d[0]), P.Y(p0[1] - 20 * d[1]), P.X(p0[0] + 20 * d[0]), P.Y(p0[1] + 20 * d[1]), cls);
  const O = [0, 0];
  const At = (A, t) => [[1 + (A[0][0] - 1) * t, A[0][1] * t], [A[1][0] * t, 1 + (A[1][1] - 1) * t]];
  const apf = (M, v) => [M[0][0] * v[0] + M[0][1] * v[1], M[1][0] * v[0] + M[1][1] * v[1]];   // solo para dibujar a mitad de camino

  // --------------------------------------------------------- el núcleo: un vector que la matriz aplasta hasta el cero
  // Se arrastra v; al comprobar la rejilla se aplasta y v se encoge (o no) hasta el origen.  v { x, y }   params { A, ini, ok }
  const PN = LK.plano({ x0: -6, x1: 6, y0: -4, y1: 4 }, 170, 114, 24);
  XG.figura('lt-aplasta-nucleo', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [asa(PN, 'x', 'y', [-3, -3], [3, 3], () => 'v')],
    ok: (v, p) => !cero([v.x, v.y]) && cero(ap(p.A, [v.x, v.y])),
    sol: p => { const n = LK.num(LK.nulo(p.A)[0]); return { x: n[0], y: n[1] }; },
    texto: p => `$\\mathbf{v} = ${vx(LK.num(LK.nulo(p.A)[0]))}$ o un múltiplo: $A\\mathbf{v} = \\mathbf{0}$`,
    alto: () => 230, pie: 'Arrastra la punta de v.',
    dib(v, K, p, f) {
      const w = [v.x, v.y], q = apf(At(p.A, f), w), n = LK.num(LK.nulo(p.A)[0]);
      let h = LK.rejilla(K, PN) + caja('ltn', PN, (f > 0.01 ? LK.malla(K, PN, p.A, { n: 9, t: f, cls: 'lo', sinBase: true, sinCuadro: true }) : '')
        + K.f(f, recta(K, PN, O, n, 'lf d')));
      h += K.r(6, 6, 104, 62, 'fc', 6) + LK.mat(K, 40, 10, p.A, { w: 28, h: 24, et: 'A =' });
      if (!cero(w)) h += fl(K, PN, O, q, f >= 1 ? 'lf gr' : 'la gr', f < 0.01 ? 'v' : '');
      const Av = ap(p.A, w), ok = !cero(w) && cero(Av);
      return h + K.f(f, K.c(PN.X(0), PN.Y(0), 5, ok ? 'fo' : 'fk') + K.t(332, 222, `A·v = ${vt(Av)}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$A${vx([v.x, v.y])} = ${vx(ap(p.A, [v.x, v.y]))}$`,
    aviso: (v, p) => (cero([v.x, v.y]) ? 'El cero siempre está en el núcleo; aquí se busca un vector distinto de cero.'
      : `A·v = ${vt(ap(p.A, [v.x, v.y]))}, no el cero. Busca una combinación de las columnas que se anule.`),
    bien: () => 'Ese vector y todos sus múltiplos se aplastan en el origen: el núcleo es una recta.',
  });

  // ---------------------------------------------------------------- la preimagen: una solución, y todas las demás en fila
  // A tiene núcleo; se arrastra x hasta que T(x) = b. Al comprobar sale la recta de todas las soluciones.  v { x, y }   params { A, b, sol, ini }
  const PL = LK.plano({ x0: -4, x1: 4, y0: -4, y1: 4 }, 88, 116, 17), PR = LK.plano({ x0: -4, x1: 4, y0: -4, y1: 4 }, 252, 116, 17);
  XG.figura('lt-preimagen', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [asa(PL, 'x', 'y', [-3, -3], [3, 3], () => 'x')],
    ok: (v, p) => igual(ap(p.A, [v.x, v.y]), p.b),
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `por ejemplo $\\mathbf{x} = ${vx(p.sol)}$; todas las soluciones son $${vx(p.sol)} + t\\,${vx(LK.num(LK.nulo(p.A)[0]))}$`,
    alto: () => 214, pie: 'Arrastra x en el lado izquierdo.',
    dib(v, K, p, f) {
      const n = LK.num(LK.nulo(p.A)[0]), c = [p.A[0][0], p.A[1][0]], Ax = ap(p.A, [v.x, v.y]), ok = igual(Ax, p.b);
      let h = K.t(88, 22, 'dominio', 's tm') + K.t(252, 22, 'llegada', 's tm') + LK.rejilla(K, PL, { sin: true }) + LK.rejilla(K, PR, { sin: true });
      h += caja('ltpi', PR, recta(K, PR, O, c, 'lm')) + `<circle class="xl lo" cx="${PR.X(p.b[0])}" cy="${PR.Y(p.b[1])}" r="9"/>` + K.t(PR.X(p.b[0]) - 12, PR.Y(p.b[1]) + 4, 'b', 's to', 'end');
      if (v.x || v.y) h += fl(K, PL, O, [v.x, v.y], 'la');
      h += K.f(f, caja('ltpd', PL, recta(K, PL, O, n, 'lm d') + recta(K, PL, p.sol, n, 'lo gr'))
        + caja('ltpe', PR, K.c(PR.X(Ax[0]), PR.Y(Ax[1]), 5, ok ? 'fo' : 'ff')) + K.t(252, 208, `T(x) = ${vt(Ax)}`, `s ${ok ? 'to' : 'tf'}`));
      return h + K.f(f, K.t(88, 208, 'soluciones = una + núcleo', 's to'));
    },
    lee: (v, p) => `$T${vx([v.x, v.y])} = ${vx(ap(p.A, [v.x, v.y]))}$`,
    aviso: (v, p) => { const Ax = ap(p.A, [v.x, v.y]); if (cero(Ax)) return v.x || v.y ? 'Ese x está en el núcleo: T lo manda al cero, no a b.' : 'El cero va al cero, no a b.'; return `T(x) = ${vt(Ax)}, no ${vt(p.b)}. Las dos filas de A piden la misma condición sobre x.`; },
    bien: () => 'Hay muchas soluciones: la tuya más cualquier vector del núcleo. Forman una recta paralela al núcleo.',
  });

  // ------------------------------------------------------------------ rango, nulidad y dimensión del dominio
  // A y su escalonada; se arrastran rango, nulidad y n.  params { A, R, metas, fichas, mira, trampas, ok }
  XG.rotula('lt-rango-nulidad', {
    slots: () => [{ x: 288, y: 52, w: 84, h: 38 }, { x: 288, y: 106, w: 84, h: 38 }, { x: 288, y: 160, w: 84, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `rango ${p.metas[0]}, nulidad ${p.metas[1]}, dominio de dimensión ${p.metas[2]}`, alto: () => 202,
    fondo: (K, p, f) => {
      const piv = LK.rref(p.A).piv;
      return K.t(12, 16, p.que, 's tm', 'start') + LK.mat(K, 12, 24, p.A, { w: 27 }) + K.t(12, 112, 'escalonada:', 's tm', 'start')
        + LK.mat(K, 12, 118, p.R, { w: 27, col: j => (f > 0.5 && piv.includes(j) ? 'fhg' : '') })
        + K.t(240, 57, 'rango', '', 'end') + K.t(240, 111, 'nulidad', '', 'end') + K.t(240, 165, 'dim. dominio', 's', 'end')
        + K.f(f, K.t(252, 196, `${piv.length} pivotes y ${p.A[0].length - piv.length} libres`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------- el núcleo en el espacio: una recta que se va al cero
  // A de 3 × 3 con rango 2. Se arma x = (a, b, 1) con dos reglas hasta que A·x = 0.  v { a, b }   params { A, sol: [a, b], ok }
  const C3 = LK.p3({ cx: 222, cy: 100, u: 22, az: 35, el: 22 });
  XG.figura('lt-nucleo-3d', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: () => [{ k: 'a', min: -3, max: 3, paso: 1, et: 'x₁' }, { k: 'b', min: -3, max: 3, paso: 1, et: 'x₂' }],
    ok: (v, p) => cero(ap(p.A, [v.a, v.b, 1])),
    sol: p => ({ a: p.sol[0], b: p.sol[1] }),
    texto: p => `$\\mathbf{x} = (${p.sol[0]}, ${p.sol[1]}, 1)$: el núcleo es la recta $\\operatorname{gen}\\{(${p.sol[0]}, ${p.sol[1]}, 1)\\}$`,
    alto: () => 290,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), x = [a, b, 1], Ax = ap(p.A, x), ok = cero(Ax), n = [p.sol[0], p.sol[1], 1];
      const c1 = p.A.map(r => r[0]), c2 = p.A.map(r => r[1]);
      let h = LK.ejes3(K, C3, 3.2) + K.f(f, LK.plano3(K, C3, c1, c2, [0, 0, 0], 'fa', 1.3) + LK.recta3(K, C3, [0, 0, 0], n, -1.7, 1.7, 'lo gr'));
      h += LK.flecha3(K, C3, [0, 0, 0], x, 'la gr', 'x') + LK.mat(K, 12, 22, p.A, { w: 26 }) + LK.vec(K, 112, 22, [`${sg(a)}`, `${sg(b)}`, '1'], { w: 26 });
      h += K.t(12, 14, 'A', 's tm', 'start') + K.t(112, 14, 'x', 's tm', 'start');
      return h + K.f(f, K.t(12, 120, `A·x = ${vt(Ax)}`, `s ${ok ? 'to' : 'tf'}`, 'start') + K.t(12, 138, ok ? 'x está en el núcleo' : 'x no va al cero', `s ${ok ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$A(${v.a}, ${v.b}, 1) = ${vx(ap(p.A, [v.a, v.b, 1]))}$`,
    aviso: (v, p) => {
      if (v.a === -p.sol[0] && v.b === -p.sol[1]) return 'Los signos quedaron al revés: con x₃ = 1, cada fila pide un valor que cancele el de x₃.';
      const Ax = ap(p.A, [v.a, v.b, 1]), i = Ax.findIndex(z => z !== 0);
      return `A·x = ${vt(Ax)}: la fila ${i + 1} todavía no da cero. Despeja x₁ y x₂ de las filas con x₃ = 1.`;
    },
    bien: () => 'Ese vector y sus múltiplos van al cero: el núcleo es una recta del espacio y la imagen, un plano.',
  });

  // --------------------------------------------------------------- inyectiva o no: el parámetro que pega las columnas
  // A = [[1, k], [2, 6]] con una regla para k; se busca el k que la vuelve NO inyectiva.  v { k }   params { k, k0, a, c }
  const PI = LK.plano({ x0: -6, x1: 6, y0: -2, y1: 7 }, 170, 156, 16);
  const Ak = (p, k) => [[p.a[0], k], [p.a[1], p.c]];
  XG.figura('lt-inyectiva-k', {
    ini: p => ({ k: p.k0 }),
    manijas: () => [{ k: 'k', min: -5, max: 5, paso: 1, et: 'k, la esquina de arriba a la derecha' }],
    ok: (v, p) => v.k === p.k,
    sol: p => ({ k: p.k }),
    texto: p => `$k = ${p.k}$: $\\det A = ${p.a[0]} \\cdot ${p.c} - ${p.a[1]}k = 0$`,
    alto: () => 262,
    dib(v, K, p, f) {
      const k = Math.round(v.k), A = Ak(p, k), d = LK.num([LK.det(A)])[0], sing = d === 0;
      let h = LK.rejilla(K, PI) + caja('lti', PI, (f > 0.01 ? LK.malla(K, PI, A, { n: 9, t: f, cls: 'lo', sinBase: true, sinCuadro: true }) : '')
        + K.p([[0, 0], [p.a[0], p.a[1]], [p.a[0] + k, p.a[1] + p.c], [k, p.c]].map(([x, y]) => [PI.X(x), PI.Y(y)]), 'fa'));
      h += fl(K, PI, O, [p.a[0], p.a[1]], 'lg', 'T(e₁)') + fl(K, PI, O, [k, p.c], 'lo', 'T(e₂)');
      h += K.r(6, 4, 108, 62, 'fc', 6) + LK.mat(K, 40, 8, A, { w: 30, h: 24, et: 'A =', cls: (i, j) => (i === 0 && j === 1 ? 'ta' : '') });
      const n = sing ? LK.num(LK.nulo(A)[0]) : null;
      return h + K.f(f, (n ? caja('ltj', PI, recta(K, PI, O, n, 'lf gr')) : '') + K.t(332, 20, `det A = ${sg(d)}`, `s ${sing ? 'to' : 'tf'}`, 'end')
        + K.t(332, 38, sing ? `núcleo: múltiplos de ${vt(n)}` : 'núcleo: solo el 0', `s ${sing ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\det A = ${p.a[0]} \\cdot ${p.c} - ${p.a[1]} \\cdot (${v.k}) = ${p.a[0] * p.c - p.a[1] * v.k}$`,
    aviso: (v, p) => `Con k = ${sg(v.k)} las columnas no son paralelas: det A = ${sg(p.a[0] * p.c - p.a[1] * v.k)} ≠ 0 y solo el cero va al cero, así que T sí es inyectiva.`,
    bien: () => 'Con columnas paralelas el plano se aplasta en una recta: hay vectores distintos de cero que van al cero.',
  });

  // ---------------------------------------------------------- sobreyectiva o no: la imagen es lo que generan las columnas
  // A de 2 × 3 con dos columnas paralelas; se arrastra la tercera para que T NO llegue a todo ℝ².  v { x, y }   params { c1, c2, sol, ini }
  const PS = LK.plano({ x0: -7, x1: 7, y0: -4, y1: 4 }, 170, 118, 22);
  const par = (u, w) => u[0] * w[1] - u[1] * w[0] === 0;
  XG.figura('lt-sobre-columna', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [asa(PS, 'x', 'y', [-3, -3], [3, 3], () => 'c₃')],
    ok: (v, p) => par([v.x, v.y], p.c1),
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$\\mathbf{c}_3$ en la recta de $${vx(p.c1)}$, por ejemplo $${vx(p.sol)}$: la imagen es solo esa recta`,
    alto: () => 236, pie: 'Arrastra la tercera columna.',
    dib(v, K, p, f) {
      const c3 = [v.x, v.y], uno = par(c3, p.c1), A = [[p.c1[0], p.c2[0], v.x], [p.c1[1], p.c2[1], v.y]];
      let h = LK.rejilla(K, PS) + K.f(f, uno ? caja('lts', PS, recta(K, PS, O, p.c1, 'lo gr')) : K.r(PS.X(PS.x0), PS.Y(PS.y1), PS.X(PS.x1) - PS.X(PS.x0), PS.Y(PS.y0) - PS.Y(PS.y1), 'fa', 0));
      h += fl(K, PS, O, p.c1, 'lg', 'c₁') + fl(K, PS, O, p.c2, 'lg', 'c₂', { lado: -1 }) + (v.x || v.y ? fl(K, PS, O, c3, 'la gr') : '');
      h += K.r(6, 4, 136, 62, 'fc', 6) + LK.mat(K, 40, 8, A, { w: 28, h: 24, et: 'A =', col: j => (j === 2 ? 'fh' : '') });
      return h + K.f(f, K.t(332, 20, uno ? 'imagen: una recta' : 'imagen: todo el plano', `s ${uno ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `Columnas $${vx(p.c1)}$, $${vx(p.c2)}$ y $${vx([v.x, v.y])}$`,
    aviso: () => 'Con esa columna las columnas ya no están todas en una recta: generan todo el plano y T sí es sobreyectiva.',
    bien: () => 'Las tres columnas están en una sola recta: la imagen no llena ℝ², así que T no es sobreyectiva.',
  });

  // ------------------------------------------------------- en movimiento: las dimensiones se reparten entre núcleo e imagen
  // n bolitas (las dimensiones del dominio) caen al núcleo o a la imagen. Se fija la que se pide y al soltar caen.
  //   tiro { q, n, r, nu, pide: 'nul' | 'rango', et }
  const CX = (n, i) => 170 + (i - (n - 1) / 2) * 30;
  const celda = (lado, j) => [lado === 'n' ? 30 + j * 20 : 192 + j * 20, 146];
  XG.tiros('lt-reparte-dimension', {
    perilla: t => ({ et: t.et, min: 0, max: t.n, cara: v => v, lee: v => `${v}` }),
    meta: t => (t.pide === 'nul' ? t.nu : t.r), alto: 186, ms: 1700, pie: 'Fija el número y suelta: las dimensiones caen.',
    dib(t, v, K, p, f) {
      const conocido = t.pide === 'nul' ? 'i' : 'n', cap = t.pide === 'nul' ? t.r : t.nu;
      let h = K.t(170, 16, `dominio: dimensión ${t.n}`, 's tm') + K.r(14, 116, 152, 56, 'fc', 8) + K.r(176, 116, 152, 56, 'fc', 8)
        + K.t(90, 110, 'núcleo (va al 0)', 's tf') + K.t(252, 110, 'imagen', 's ta');
      for (let j = 0; j < cap; j++) { const [x, y] = celda(conocido, j); h += K.r(x - 8, y - 8, 16, 16, conocido === 'n' ? 'ff' : 'fAi', 4); }
      const ya = v != null ? Math.min(1, f * 1.4) : 0;
      for (let i = 0; i < t.n; i++) {
        const al = v == null ? null : (t.pide === 'nul' ? (i < v ? 'n' : 'i') : (i < v ? 'i' : 'n'));
        if (!al) { h += K.c(CX(t.n, i), 46, 9, 'fA'); continue; }
        const j = al === (t.pide === 'nul' ? 'n' : 'i') ? i : i - v, [x1, y1] = celda(al, j), x = CX(t.n, i) + (x1 - CX(t.n, i)) * ya, y = 46 + (y1 - 46) * ya;
        h += K.c(x, y, 7, al === 'n' ? 'fF' : 'fA');
      }
      if (v == null) return h;
      const ok = v === (t.pide === 'nul' ? t.nu : t.r);
      return h + K.f(f * 3 - 2, K.t(170, 76, `${t.n} = ${t.pide === 'nul' ? `${t.n - v} + ${v}` : `${v} + ${t.n - v}`} (rango + nulidad)`, `s ${ok ? 'to' : 'tf'}`));
    },
    falla: (t, v) => (t.pide === 'nul' ? `Con nulidad ${v}, a la imagen le quedarían ${t.n - v} dimensiones, pero el rango es ${t.r}.` : `Con rango ${v}, al núcleo le quedarían ${t.n - v} dimensiones, pero la nulidad es ${t.nu}.`),
    cuenta: t => `$${t.n} = \\operatorname{rango} + \\operatorname{nulidad} = ${t.r} + ${t.nu}$`,
  });
})();
;
//#archivo js/games/lin-escena-27.js
// Álgebra Lineal · juegos de la lección lin-27 «Representación matricial» (spec 2026-12-07-curso-algebra-lineal). La matriz de T
// respecto a una base B tiene por columnas las coordenadas en B de T(b₁), T(b₂)…; con ella [T(v)]_B = [T]_B·[v]_B. Funciona igual
// con polinomios y matrices, y al cambiar de base [T]_B = P⁻¹AP. Armazones de figura-kit.js dibujados con LK.
(() => {
  const sg = n => LK.menos(String(n));
  const vt = v => `(${v.map(sg).join(', ')})`;
  const vx = v => `(${v.join(', ')})`;
  const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const ap = (M, v) => LK.num(LK.av(M, v));
  const mx = M => `\\begin{bmatrix} ${M.map(r => r.map(LK.ftex).join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const fl = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const O = [0, 0];
  const comb = (B, c) => [c[0] * B[0][0] + c[1] * B[1][0], c[0] * B[0][1] + c[1] * B[1][1]];   // c₁b₁ + c₂b₂
  // Manija que salta de nudo en nudo de la rejilla de la base B = [b₁, b₂]: sus valores son las coordenadas en B.
  const asaB = (P, B, k1, k2, rot) => {
    const [[a, b], [c, d]] = B, D = a * d - b * c;
    return { k: [k1, k2], min: [-3, -3], max: [3, 3], paso: 1, rot, en: v => { const q = comb(B, [v[k1], v[k2]]); return [P.X(q[0]), P.Y(q[1])]; },
      de: (x, y) => { const X = (x - P.ox) / P.u, Y = (P.oy - y) / P.u; return [(X * d - Y * c) / D, (a * Y - b * X) / D]; } };
  };
  // La rejilla de una base: rectas c₁ = k (dirección b₂) y c₂ = k (dirección b₁).
  const rejB = (K, P, B, n = 6) => { let h = ''; for (let k = -n; k <= n; k++) { const p1 = comb(B, [k, -12]), p2 = comb(B, [k, 12]), q1 = comb(B, [-12, k]), q2 = comb(B, [12, k]); h += K.l(P.X(p1[0]), P.Y(p1[1]), P.X(p2[0]), P.Y(p2[1]), k ? 'ls' : 'lm') + K.l(P.X(q1[0]), P.Y(q1[1]), P.X(q2[0]), P.Y(q2[1]), k ? 'ls' : 'lm'); } return h; };
  const SUP = ['', 'x', 'x²', 'x³', 'x⁴'];
  const poly = c => { const ts = []; for (let i = c.length - 1; i >= 0; i--) { const a = c[i]; if (!a) continue; const m = Math.abs(a), t = `${m === 1 && i ? '' : m}${SUP[i]}`; ts.push(ts.length ? `${a < 0 ? ' − ' : ' + '}${t}` : `${a < 0 ? '−' : ''}${t}`); } return ts.join('') || '0'; };

  // ----------------------------------------------------------------- la matriz de una transformación de polinomios
  // T(p)(x) = p(x + 1) en P₂; se arrastra la columna de cada vector de la base.  params { metas, fichas, f, et, exp, mira, trampas, ok }
  XG.rotula('lt-columnas-polinomio', {
    slots: () => [{ x: 72, y: 150, w: 92, h: 40 }, { x: 170, y: 150, w: 92, h: 40 }, { x: 268, y: 150, w: 92, h: 40 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `columnas ${p.metas.join(', ')}`, alto: () => 212,
    fondo: (K, p, f) => K.t(170, 20, p.f, 'ta') + K.t(170, 40, p.base, 's tm')
      + K.pl([[22, 126], [16, 126], [16, 174], [22, 174]], 'lm') + K.pl([[318, 126], [324, 126], [324, 174], [318, 174]], 'lm')
      + p.et.map((e, i) => K.t(72 + 98 * i, 118, e, 's tg')).join('')
      + K.f(f, p.exp.map((e, i) => K.t(72 + 98 * i, 82, e, 's to')).join('') + K.t(170, 200, 'cada columna: las coordenadas de la imagen', 's tm')),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // --------------------------------------------------------- [T(v)]_B = [T]_B·[v]_B, contado en la rejilla oblicua de B
  // Se arrastra la salida por los nudos de la rejilla de B.  v { a, b }   params { B, M, v, ini, trampas }
  const PB = LK.plano({ x0: -9, x1: 9, y0: -6, y1: 6 }, 214, 112, 12);
  XG.figura('lt-salida-en-base', {
    ini: p => ({ a: p.ini[0], b: p.ini[1] }),
    manijas: p => [asaB(PB, p.B, 'a', 'b', () => 'T')],
    ok: (v, p) => igual([v.a, v.b], ap(p.M, p.v)),
    sol: p => { const s = ap(p.M, p.v); return { a: s[0], b: s[1] }; },
    texto: p => `$[T(\\mathbf{v})]_B = [T]_B\\,[\\mathbf{v}]_B = ${vx(ap(p.M, p.v))}$`,
    alto: () => 214, pie: 'Arrastra la salida por los nudos de la rejilla de B.',
    dib(v, K, p, f) {
      const s = ap(p.M, p.v), ok = igual([v.a, v.b], s), q = comb(p.B, p.v);
      let h = caja('ltsb', PB, rejB(K, PB, p.B, 9)) + fl(K, PB, O, p.B[0], 'lg gr', 'b₁') + fl(K, PB, O, p.B[1], 'lo gr', 'b₂');
      h += K.c(PB.X(q[0]), PB.Y(q[1]), 5, 'fk') + K.t(PB.X(q[0]) + 8, PB.Y(q[1]) - 6, 'v', 's', 'start');
      if (v.a || v.b) { const w = comb(p.B, [v.a, v.b]); h += fl(K, PB, O, w, 'la'); }
      h += K.t(12, 26, '[T]_B', 's tm', 'start') + LK.mat(K, 12, 32, p.M, { w: 26 }) + K.t(12, 112, '[v]_B', 's tm', 'start') + LK.vec(K, 12, 118, p.v, { w: 26 });
      const t = comb(p.B, s);
      return h + K.f(f, fl(K, PB, O, t, 'lo gr') + K.t(332, 206, `[T(v)]_B = ${vt(s)}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `Tu salida: $[T(\\mathbf{v})]_B = ${vx([v.a, v.b])}$; la cuenta da $${mx(p.M)}${vx(p.v)} = ${vx(ap(p.M, p.v))}$`,
    aviso: (v, p) => {
      for (const [c, a] of p.trampas || []) if (igual([v.a, v.b], c)) return a;
      return 'Multiplica [T]_B por [v]_B y cuenta esos pasos en la rejilla de B: tantos b₁ y tantos b₂.';
    },
    bien: () => 'Con la matriz en la base B, todo se cuenta en la rejilla de B: entra en B y sale en B.',
  });

  // ------------------------------------------------------------- las columnas de [T]_B: las imágenes de b₁ y b₂ en la base B
  // T es un giro; se arrastran T(b₁) y T(b₂) por los nudos de la rejilla de B y se lee la matriz.  v { a, b, c, d }   params { B, M: [T]_B, que }
  const PG = LK.plano({ x0: -7, x1: 7, y0: -6, y1: 6 }, 214, 118, 16);
  const Mc = v => [[v.a, v.c], [v.b, v.d]];
  XG.figura('lt-imagen-base-b', {
    ini: () => ({ a: 1, b: 0, c: 0, d: 1 }),
    manijas: p => [asaB(PG, p.B, 'a', 'b', () => '1'), asaB(PG, p.B, 'c', 'd', () => '2')],
    ok: (v, p) => igual(Mc(v).flat(), p.M.flat()),
    sol: p => ({ a: p.M[0][0], b: p.M[1][0], c: p.M[0][1], d: p.M[1][1] }),
    texto: p => `$[T]_B = ${mx(p.M)}$`,
    alto: () => 236, pie: 'Arrastra T(b₁) y T(b₂) por los nudos de la rejilla de B.',
    dib(v, K, p, f) {
      const w1 = comb(p.B, [v.a, v.b]), w2 = comb(p.B, [v.c, v.d]), ok = igual(Mc(v).flat(), p.M.flat());
      let h = caja('ltib', PG, rejB(K, PG, p.B, 9)) + fl(K, PG, O, p.B[0], 'lm gr', 'b₁') + fl(K, PG, O, p.B[1], 'lm gr', 'b₂', { lado: -1 });
      h += fl(K, PG, O, w1, 'lg') + fl(K, PG, O, w2, 'lo');
      h += K.t(12, 22, p.que, 's tm', 'start') + K.t(12, 50, '[T]_B', 's tm', 'start') + LK.mat(K, 12, 56, Mc(v), { w: 26, col: j => (j ? 'fho' : 'fhg') });
      const t1 = comb(p.B, [p.M[0][0], p.M[1][0]]), t2 = comb(p.B, [p.M[0][1], p.M[1][1]]);
      return h + K.f(f, `<circle class="xl lg d" cx="${PG.X(t1[0])}" cy="${PG.Y(t1[1])}" r="10"/><circle class="xl lo d" cx="${PG.X(t2[0])}" cy="${PG.Y(t2[1])}" r="10"/>`
        + K.t(12, 140, ok ? 'T(b₁) y T(b₂)' : 'aros: la meta', `s ${ok ? 'to' : 'tf'}`, 'start'));
    },
    lee: v => `Tu matriz: $[T]_B = ${mx(Mc(v))}$`,
    aviso: (v, p) => {
      if (igual([v.a, v.b], [p.M[0][1], p.M[1][1]]) && igual([v.c, v.d], [p.M[0][0], p.M[1][0]])) return 'Cambiaste las imágenes: la primera columna es la de b₁ y la segunda la de b₂.';
      if (igual([v.a, v.b], [p.M[0][0], p.M[1][0]])) return 'T(b₁) ya está; ahora gira b₂ de la misma forma y busca su nudo.';
      if (igual([v.c, v.d], [p.M[0][1], p.M[1][1]])) return 'T(b₂) ya está; ahora gira b₁ de la misma forma y busca su nudo.';
      return `Aplica la transformación a b₁ y a b₂ (${p.que}) y lleva cada flecha a ese punto, contando pasos de b₁ y b₂.`;
    },
    bien: () => 'Cada columna de [T]_B dice cuántos b₁ y cuántos b₂ forman la imagen de un vector de la base.',
  });

  // ------------------------------------------------------------- la base buena: en ella T solo estira cada eje
  // A en la base de siempre; en B = {b₁, b₂} la matriz es diagonal. Se eligen a y d.  v { a, d }   params { A, B, D }
  const PD = LK.plano({ x0: -8, x1: 8, y0: -4, y1: 4 }, 170, 104, 18);
  XG.figura('lt-base-buena', {
    ini: () => ({ a: 1, d: 1 }),
    manijas: () => [{ k: 'a', min: -3, max: 3, paso: 1, et: 'a: cuánto se estira b₁' }, { k: 'd', min: -3, max: 3, paso: 1, et: 'd: cuánto se estira b₂' }],
    ok: (v, p) => v.a === p.D[0] && v.d === p.D[1],
    sol: p => ({ a: p.D[0], d: p.D[1] }),
    texto: p => `$[T]_B = ${mx([[p.D[0], 0], [0, p.D[1]]])}$`,
    alto: () => 290,
    dib(v, K, p, f) {
      const a = Math.round(v.a), d = Math.round(v.d), ok = a === p.D[0] && d === p.D[1], [b1, b2] = p.B;
      const cuad = (k1, k2) => [[0, 0], b1.map(x => x * k1), [b1[0] * k1 + b2[0] * k2, b1[1] * k1 + b2[1] * k2], b2.map(x => x * k2)].map(([x, y]) => [PD.X(x), PD.Y(y)]);
      const r1 = ap(p.A, b1), r2 = ap(p.A, b2), real = [[0, 0], r1, [r1[0] + r2[0], r1[1] + r2[1]], r2].map(([x, y]) => [PD.X(x), PD.Y(y)]);
      let h = caja('ltbb', PD, rejB(K, PD, p.B, 9) + K.p(cuad(a, d), 'fa') + K.pl([...real, real[0]], 'lo d'));
      h += fl(K, PD, O, b1, 'lg gr', 'b₁') + fl(K, PD, O, b2, 'lg gr', 'b₂', { lado: -1 });
      h += K.r(6, 4, 100, 62, 'fc', 6) + LK.mat(K, 38, 8, p.A, { w: 26, h: 24, et: 'A =' }) + K.r(220, 4, 116, 62, 'fc', 6) + LK.mat(K, 270, 8, [[a, 0], [0, d]], { w: 26, h: 24, et: '[T]_B =' });
      return h + K.f(f, K.t(170, 190, ok ? `A·b₁ = ${a}·b₁ y A·b₂ = ${d}·b₂` : 'tu paralelogramo no es la imagen real', `s ${ok ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$[T]_B = ${mx([[v.a, 0], [0, v.d]])}$; de verdad $A\\mathbf{b}_1 = ${vx(ap(p.A, p.B[0]))}$ y $A\\mathbf{b}_2 = ${vx(ap(p.A, p.B[1]))}$`,
    aviso: (v, p) => (v.a === p.D[1] && v.d === p.D[0] ? 'Cambiaste el orden: la primera columna habla de b₁ y la segunda de b₂.'
      : 'Tu paralelogramo no coincide con el punteado, que es la imagen real del cuadro de B. ¿Cuántas veces se alarga cada lado?'),
    bien: () => 'En la base B, T no gira nada: solo estira b₁ y b₂. Por eso su matriz en B es diagonal.',
  });

  // ---------------------------------------------------------------- el orden del cambio de base: [T]_B = P⁻¹AP
  // El camino de B a la base de siempre y de vuelta; se arrastran los tres factores.  params { metas, fichas, P, A, mira, trampas, ok }
  XG.rotula('lt-orden-cambio', {
    slots: () => [{ x: 136, y: 144, w: 58, h: 40 }, { x: 202, y: 144, w: 58, h: 40 }, { x: 268, y: 144, w: 58, h: 40 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `$[T]_B = P^{-1}AP$`, alto: () => 214,
    fondo: (K, p, f) => {
      const xs = [30, 122, 218, 310], et = ['en B', 'normal', 'normal', 'en B'], fx = ['P', 'A', 'P⁻¹'];
      let h = K.t(170, 16, p.que, 's tm');
      xs.forEach((x, i) => { h += K.r(x - 28, 52, 56, 26, 'fc', 6) + K.t(x, 70, et[i], 's'); if (i < 3) h += K.ar(x + 30, 65, xs[i + 1] - 30, 65, 'lm') + K.t((x + xs[i + 1]) / 2, 46, fx[i], 's ta'); });
      h += K.t(170, 104, 'el vector va de izquierda a derecha →', 's tm') + K.t(100, 149, '[T]_B =', '', 'end');
      return h + K.f(f, K.t(170, 196, `${p.cuenta}`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- una transformación de matrices: la transpuesta
  // T(X) = Xᵀ en M₂ₓ₂ con la base E₁₁, E₁₂, E₂₁, E₂₂; se arrastra la columna de cada uno.  params { metas, fichas, mira, trampas, ok }
  const E = [[[1, 0], [0, 0]], [[0, 1], [0, 0]], [[0, 0], [1, 0]], [[0, 0], [0, 1]]], EN = ['E₁₁', 'E₁₂', 'E₂₁', 'E₂₂'];
  XG.rotula('lt-transpuesta-m2', {
    slots: () => [0, 1, 2, 3].map(i => ({ x: 262, y: 52 + i * 50, w: 128, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 232,
    fondo: (K, p, f) => K.t(8, 16, 'T(X) = Xᵀ · coordenadas en E₁₁, E₁₂, E₂₁, E₂₂', 's tm', 'start')
      + E.map((M, i) => K.t(8, 57 + i * 50, `T(${EN[i]})`, 's ta', 'start') + LK.mat(K, 60, 32 + i * 50, M, { w: 16, h: 18 })
        + K.f(f, K.t(116, 57 + i * 50, '→', 's to') + LK.mat(K, 128, 32 + i * 50, LK.T(M), { w: 16, h: 18 }))).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------- en movimiento: la matriz de un operador, aplicada una y otra vez
  // Las barras son los coeficientes de un polinomio; cada vez se multiplica por la matriz.  tiro { q, M, x0, k, max, et }
  const pot = (t, k) => { const out = [t.x0]; for (let j = 0; j < k; j++) out.push(ap(t.M, out[j])); return out; };
  XG.tiros('lt-aplica-veces', {
    perilla: t => ({ et: t.et, min: 0, max: t.max, cara: v => v, lee: v => `${v} ${v === 1 ? 'vez' : 'veces'}` }),
    meta: t => t.k, alto: 190, ms: 1700, pie: 'Fija cuántas veces se aplica la matriz y suelta.',
    dib(t, v, K, p, f) {
      const n = t.x0.length, todo = pot(t, t.max), esc = 52 / Math.max(1, ...todo.flat().map(Math.abs)), X = i => 176 + i * 40, Y0 = 112, meta = todo[t.k];
      let h = LK.mat(K, 10, 30, t.M, { w: 22, h: 20 }) + K.t(10, 22, 'la matriz', 's tm', 'start') + K.l(156, Y0, 334, Y0, 'lm');
      for (let i = 0; i < n; i++) h += K.t(X(i), 186, SUP[i] || '1', 's tm') + K.pl([[X(i) - 13, Y0 - meta[i] * esc], [X(i) + 13, Y0 - meta[i] * esc]], 'lo gr d');
      h += K.t(332, 22, `meta: ${poly(meta)}`, 's to', 'end');
      const k = v == null ? 0 : v, s = v == null ? 0 : f * k, j = Math.min(Math.max(0, k - 1), Math.floor(s)), r = Math.min(1, s - j), A = todo[Math.min(j, t.max)], B = todo[Math.min(j + 1, t.max)] || A;
      const cur = k ? A.map((a, i) => a + (B[i] - a) * r) : t.x0;
      for (let i = 0; i < n; i++) { const y = Y0 - cur[i] * esc; h += K.r(X(i) - 11, Math.min(y, Y0), 22, Math.abs(Y0 - y), v != null && f >= 1 ? (igual(todo[k], meta) ? 'fo' : 'ff') : 'fA', 3); }
      return h + K.t(332, 40, v == null ? `p = ${poly(t.x0)}` : `${k} ${k === 1 ? 'vez' : 'veces'}: ${poly(todo[Math.min(Math.round(s), k)])}`, 's ta', 'end');
    },
    falla: (t, v) => { const todo = pot(t, Math.max(v, t.k)); return igual(todo[v], todo[t.k]) ? 'Con ese número también se llega, pero antes ya se había llegado: busca el menor.' : `Con ${v} ${v === 1 ? 'vez' : 'veces'} queda ${poly(todo[v])}; la meta es ${poly(todo[t.k])}.`; },
    cuenta: t => `$A^{${t.k}}\\,${vx(t.x0)} = ${vx(pot(t, t.k)[t.k])}$`,
  });
})();
;
//#archivo js/games/lin-escena-28.js
// Álgebra Lineal · juegos de la lección lin-28 «Isomorfismos e inversas» (spec 2026-12-07-curso-algebra-lineal). Una transformación
// biyectiva se deshace con su inversa (la matriz inversa; los pasos al revés), y dos espacios de la misma dimensión son el mismo
// espacio con otros nombres: un polinomio es su lista de coeficientes. Armazones de figura-kit.js dibujados con LK.
(() => {
  const sg = n => LK.menos(String(n));
  const vt = v => `(${v.map(sg).join(', ')})`;
  const vx = v => `(${v.join(', ')})`;
  const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const ap = (M, v) => LK.num(LK.av(M, v));
  const mx = M => `\\begin{bmatrix} ${M.map(r => r.map(LK.ftex).join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const asa = (P, kx, ky, mn, mx2, rot) => ({ k: [kx, ky], min: mn, max: mx2, paso: 1, rot, en: v => [P.X(v[kx]), P.Y(v[ky])], de: (x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u] });
  const fl = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const O = [0, 0];
  const mul = (A, B) => [[A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]], [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]]];
  const I = [[1, 0], [0, 1]];
  const Mc = v => [[v.a, v.c], [v.b, v.d]];
  // La letra F (sin simetrías: se nota si quedó girada o reflejada).
  const LETRA = [[0, 0], [0, 2], [1.2, 2], [1.2, 1.6], [0.4, 1.6], [0.4, 1.2], [1, 1.2], [1, 0.8], [0.4, 0.8], [0.4, 0]];
  const fig = (P, M) => LETRA.map(([x, y]) => [P.X(M[0][0] * x + M[0][1] * y), P.Y(M[1][0] * x + M[1][1] * y)]);
  const llena = (K, P, M, cls) => K.p(fig(P, M), cls);
  const borde = (K, P, M, cls) => { const q = fig(P, M); return K.pl([...q, q[0]], cls); };
  const SUP = ['', 'x', 'x²', 'x³', 'x⁴', 'x⁵', 'x⁶', 'x⁷'];
  const poly = c => { const ts = []; for (let i = c.length - 1; i >= 0; i--) { const a = c[i]; if (!a) continue; const m = Math.abs(a), t = `${m === 1 && i ? '' : m}${SUP[i]}`; ts.push(ts.length ? `${a < 0 ? ' − ' : ' + '}${t}` : `${a < 0 ? '−' : ''}${t}`); } return ts.join('') || '0'; };

  // -------------------------------------------------------------- la matriz que deshace: se arrastran las columnas de X
  // La F ya transformada por A; se arma X y se ve X·A aplicada a la F: debe volver a su sitio.  v { a, b, c, d }   params { A, trampas }
  const PD = LK.plano({ x0: -7, x1: 7, y0: -4, y1: 4 }, 170, 118, 22);
  XG.figura('lt-deshace', {
    ini: () => ({ a: 1, b: 0, c: 0, d: 1 }),
    manijas: () => [asa(PD, 'a', 'b', [-3, -3], [3, 3], () => '1'), asa(PD, 'c', 'd', [-3, -3], [3, 3], () => '2')],
    ok: (v, p) => igual(mul(Mc(v), p.A).flat(), I.flat()),
    sol: p => { const [[a, b], [c, d]] = p.A, D = a * d - b * c; return { a: d / D, b: -c / D, c: -b / D, d: a / D }; },
    texto: p => { const [[a, b], [c, d]] = p.A, D = a * d - b * c; return `$A^{-1} = ${mx([[d / D, -b / D], [-c / D, a / D]])}$`; },
    alto: () => 236, pie: 'Arrastra las columnas de X hasta que la F vuelva a la punteada.',
    dib(v, K, p, f) {
      const X = Mc(v), XA = mul(X, p.A), ok = igual(XA.flat(), I.flat());
      let h = LK.rejilla(K, PD, { sin: true }) + caja('ltdh', PD, LK.malla(K, PD, XA, { n: 9, sinBase: true, sinCuadro: true }) + llena(K, PD, p.A, 'fg') + llena(K, PD, XA, 'fa'));
      h += borde(K, PD, I, 'lo d') + fl(K, PD, O, [v.a, v.b], 'lg') + fl(K, PD, O, [v.c, v.d], 'lo');
      h += K.r(6, 6, 98, 64, 'fc', 6) + LK.mat(K, 36, 12, p.A, { w: 26, h: 24, et: 'A =' }) + K.r(236, 6, 98, 64, 'fc', 6) + LK.mat(K, 268, 12, X, { w: 26, h: 24, et: 'X =', col: j => (j ? 'fho' : 'fhg') });
      return h + K.t(12, 92, 'verde: T(F)', 's tg', 'start') + K.f(f, K.t(332, 228, ok ? 'X·A = I: la F volvió' : `X·A = ${vt(XA[0])}, ${vt(XA[1])}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `Tu $X$: $${mx(Mc(v))}$; $XA = ${mx(mul(Mc(v), p.A))}$`,
    aviso: (v, p) => {
      const X = Mc(v), XA = mul(X, p.A);
      for (const [T, a] of p.trampas || []) if (igual(X.flat(), T.flat())) return a;
      if (igual(X.flat(), I.flat())) return 'Con X = I la F se queda donde la dejó A. Hay que mover las columnas de X.';
      if (igual([XA[0][0], XA[1][0]], [1, 0])) return 'e₁ ya vuelve a su sitio; falta que X lleve la segunda columna de A a e₂.';
      if (igual([XA[0][1], XA[1][1]], [0, 1])) return 'e₂ ya vuelve a su sitio; falta que X lleve la primera columna de A a e₁.';
      return 'X debe mandar cada columna de A de vuelta a e₁ y e₂: X·A = I. Prueba con la regla de la inversa de 2 × 2.';
    },
    bien: () => 'X·A = I: la matriz inversa deshace todo lo que hizo A, punto por punto.',
  });

  // ------------------------------------------------------------------ un polinomio es su lista de coeficientes
  // Tres perillas (a, b, c) arman p = a + bx + cx²; arriba su gráfica y su vector de ℝ³.  v { a, b, c }   params { sol, raices, que }
  const PP = LK.plano({ x0: -4, x1: 4, y0: -4, y1: 4 }, 92, 72, 16);
  XG.figura('lt-polinomio-punto', {
    ini: () => ({ a: 1, b: 0, c: 0 }),
    manijas: () => [{ k: 'a', min: -3, max: 3, paso: 1, et: 'a: término constante' }, { k: 'b', min: -3, max: 3, paso: 1, et: 'b: coeficiente de x' }, { k: 'c', min: -3, max: 3, paso: 1, et: 'c: coeficiente de x²' }],
    ok: (v, p) => igual([v.a, v.b, v.c], p.sol),
    sol: p => ({ a: p.sol[0], b: p.sol[1], c: p.sol[2] }),
    texto: p => `$${vx(p.sol)}$`,
    alto: () => 290,
    dib(v, K, p, f) {
      const q = x => v.a + v.b * x + v.c * x * x, ok = igual([v.a, v.b, v.c].map(Math.round), p.sol);
      let pts = []; for (let i = 0; i <= 64; i++) { const x = -4 + i / 8; pts.push([PP.X(x), PP.Y(q(x))]); }
      let h = LK.rejilla(K, PP, { sin: true }) + caja('ltpp', PP, K.pl(pts, 'la'));
      h += p.raices.map(r => `<circle class="xl lo d" cx="${PP.X(r)}" cy="${PP.Y(0)}" r="6"/>`).join('');
      h += K.t(210, 24, 'p(x) =', 's tm', 'start') + K.t(210, 44, poly([v.a, v.b, v.c].map(Math.round)), 's ta', 'start');
      h += K.t(210, 76, 'en ℝ³:', 's tm', 'start') + LK.vec(K, 262, 60, [v.a, v.b, v.c].map(Math.round), { w: 26, h: 22 });
      return h + K.t(332, 146, p.que, 's tm', 'end') + K.f(f, K.t(12, 146, ok ? 'corta en los aros y es mónico' : 'no es el polinomio pedido', `s ${ok ? 'to' : 'tf'}`, 'start'));
    },
    lee: v => `Tu polinomio: $${vx([v.a, v.b, v.c])}$, es decir ${poly([v.a, v.b, v.c])}`,
    aviso: (v, p) => {
      const s = [v.a, v.b, v.c], k = p.sol[2] ? s[2] / p.sol[2] : 0;
      if (k && k !== 1 && s.every((x, i) => x === k * p.sol[i])) return 'Tiene las raíces pedidas, pero el coeficiente de x² debe ser 1: ese es otro vector de ℝ³.';
      if (igual(s, [p.sol[2], p.sol[1], p.sol[0]])) return 'Lo escribiste al revés: el orden es constante, x, x².';
      if (igual(s, [p.sol[0], -p.sol[1], p.sol[2]])) return 'El coeficiente de x tiene el signo cambiado: esas serían las raíces opuestas.';
      return 'Desarrolla el producto y lee sus coeficientes en el orden constante, x, x²: esa lista es el vector.';
    },
    bien: () => 'Cada polinomio de P₂ es un vector de ℝ³ y al revés: es el mismo espacio con otro nombre.',
  });

  // --------------------------------------------------- la misma cantidad de números: una matriz de m × n para un espacio dado
  // Dos perillas (filas y columnas); las casillas se llenan con los coeficientes, en orden.  v { m, n }   params { dim, et, base, sol, max }
  XG.figura('lt-rejilla-coeficientes', {
    ini: p => ({ m: p.ini[0], n: p.ini[1] }),
    manijas: p => [{ k: 'm', min: 1, max: p.max, paso: 1, et: 'm: filas' }, { k: 'n', min: 1, max: p.max, paso: 1, et: 'n: columnas' }],
    ok: (v, p) => v.m * v.n === p.dim,
    sol: p => ({ m: p.sol[0], n: p.sol[1] }),
    texto: p => `$m \\cdot n = ${p.dim}$`,
    alto: () => 290,
    dib(v, K, p, f) {
      const m = Math.round(v.m), n = Math.round(v.n), s = Math.min(18, 150 / Math.max(m, n)), x0 = 20, y0 = 30;
      let h = K.t(12, 18, `M${'₀₁₂₃₄₅₆₇₈₉'[m] || m}ₓ${'₀₁₂₃₄₅₆₇₈₉'[n] || n}: ${m * n} casillas`, 's tm', 'start');
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const k = i * n + j; h += K.r(x0 + j * s, y0 + i * s, s - 2, s - 2, k < p.dim ? 'fa' : 'ff', 3); }
      h += K.t(210, 18, `${p.et}: ${p.dim} coeficientes`, 's tm', 'start');
      p.base.forEach((b, k) => { const y = 34 + k * 16; h += K.r(210, y - 11, 14, 14, k < m * n ? 'fa' : 'fh', 3) + K.t(230, y, b, 's', 'start'); });
      return h + K.f(f, K.t(332, 172, m * n === p.dim ? 'una casilla por coeficiente' : m * n > p.dim ? 'sobran casillas' : 'faltan casillas', `s ${m * n === p.dim ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$${v.m} \\times ${v.n} = ${v.m * v.n}$ casillas para $${p.dim}$ coeficientes`,
    aviso: (v, p) => (v.m * v.n === p.dim - 1 ? `${p.et} tiene ${p.dim} coeficientes, no ${p.dim - 1}: cuenta también el término constante.`
      : v.m * v.n < p.dim ? `Faltan casillas: ${p.et} tiene ${p.dim} coeficientes y tu matriz solo ${v.m * v.n} entradas.`
        : `Sobran casillas: tu matriz tiene ${v.m * v.n} entradas y ${p.et} solo ${p.dim} coeficientes.`),
    bien: (v, p) => `Misma dimensión, ${p.dim}: los dos espacios son isomorfos, uno se guarda en el otro sin perder nada.`,
  });

  // -------------------------------------------------------------- deshacer dos pasos: al revés y en el orden contrario
  // T = (gira θ)·(cizalla s): primero cizalla, luego gira. Se arma el deshacer: primero gira φ, luego cizalla k.  v { phi, k }   params { th, s }
  const R = g => { const c = [1, 0, -1, 0][(g / 90) % 4], sn = [0, 1, 0, -1][(g / 90) % 4]; return [[c, -sn], [sn, c]]; };
  const H = k => [[1, k], [0, 1]];
  const PS = LK.plano({ x0: -7, x1: 7, y0: -3, y1: 3 }, 170, 100, 20);
  XG.figura('lt-deshaz-pasos', {
    ini: () => ({ phi: 0, k: 0 }),
    manijas: () => [{ k: 'phi', min: 0, max: 270, paso: 90, et: 'primero: girar φ grados' }, { k: 'k', min: -3, max: 3, paso: 1, et: 'luego: cizallar con k' }],
    ok: (v, p) => igual(mul(mul(H(v.k), R(v.phi)), mul(R(p.th), H(p.s))).flat(), I.flat()),
    sol: p => ({ phi: (360 - p.th) % 360, k: -p.s }),
    texto: p => `$\\varphi = ${(360 - p.th) % 360}°,\\; k = ${sg(-p.s)}$`,
    alto: () => 290,
    dib(v, K, p, f) {
      const T = mul(R(p.th), H(p.s)), ph = Math.round(v.phi / 90) * 90, k = Math.round(v.k), S = mul(mul(H(k), R(ph)), T), ok = igual(S.flat(), I.flat());
      let h = LK.rejilla(K, PS, { sin: true }) + caja('ltdp', PS, llena(K, PS, T, 'fg') + llena(K, PS, S, 'fa'));
      h += borde(K, PS, I, 'lo d') + K.t(12, 18, `T: cizalla ${sg(p.s)} y gira ${p.th}°`, 's tg', 'start');
      return h + K.f(f, K.t(332, 172, ok ? 'la F volvió a su sitio' : 'la F no vuelve a la punteada', `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `Tu deshacer: girar $${v.phi}°$ y luego cizallar con $k = ${sg(v.k)}$`,
    aviso: (v, p) => {
      const fi = (360 - p.th) % 360;
      if (v.phi === fi) return 'El giro ya deshace el giro; ahora la cizalla: se deshace con el número opuesto.';
      if (v.k === -p.s && v.phi === p.th) return 'La cizalla está bien, pero girar otra vez lo mismo no deshace el giro: hay que girar al revés.';
      if (v.k === -p.s) return 'La cizalla está bien; falta el giro que deshace el de T (completa la vuelta).';
      return 'Lo último que hizo T fue girar: eso es lo primero que hay que deshacer, girando al revés.';
    },
    bien: () => 'La inversa deshace los pasos al revés y en el orden contrario: (GH)⁻¹ = H⁻¹G⁻¹.',
  });

  // ------------------------------------------------------- la inversa de evaluar: el polinomio que da dos valores pedidos
  // T(p) = (p(x₁), p(x₂)) en P₁ es un isomorfismo; se arma p = a + bx.  v { a, b }   params { xs, ys, sol }
  const PI = LK.plano({ x0: -2, x1: 6, y0: -4, y1: 11 }, 112, 140, 10);
  XG.figura('lt-interpola-inversa', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: () => [{ k: 'a', min: -5, max: 5, paso: 1, et: 'a: término constante' }, { k: 'b', min: -3, max: 3, paso: 1, et: 'b: pendiente' }],
    ok: (v, p) => v.a === p.sol[0] && v.b === p.sol[1],
    sol: p => ({ a: p.sol[0], b: p.sol[1] }),
    texto: p => `$p(x) = ${poly(p.sol)}$`,
    alto: () => 290,
    dib(v, K, p, f) {
      const q = x => v.a + v.b * x, ok = v.a === p.sol[0] && v.b === p.sol[1];
      let h = LK.rejilla(K, PI, { sin: true }) + caja('ltip', PI, K.l(PI.X(-2), PI.Y(q(-2)), PI.X(6), PI.Y(q(6)), 'la'));
      p.xs.forEach((x, i) => { h += `<circle class="xl lo d" cx="${PI.X(x)}" cy="${PI.Y(p.ys[i])}" r="7"/>` + K.t(PI.X(x) + 10, PI.Y(p.ys[i]) + 4, `(${x}, ${sg(p.ys[i])})`, 's to', 'start'); });
      h += K.t(214, 40, `p(x) = ${poly([Math.round(v.a), Math.round(v.b)])}`, 's ta', 'start');
      p.xs.forEach((x, i) => { h += K.t(214, 64 + 20 * i, `p(${x}) = ${sg(Math.round(q(x)))}`, 's tm', 'start'); });
      return h + K.f(f, K.t(332, 172, ok ? 'pasa por los dos puntos' : 'no pasa por los dos', `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$T(p) = (p(${p.xs[0]}), p(${p.xs[1]})) = (${sg(v.a + v.b * p.xs[0])}, ${sg(v.a + v.b * p.xs[1])})$`,
    aviso: (v, p) => {
      const y0 = v.a + v.b * p.xs[0], y1 = v.a + v.b * p.xs[1];
      if (v.a === p.sol[1] && v.b === p.sol[0]) return 'Cambiaste los papeles: a es el término constante y b el que multiplica a x.';
      if (y0 === p.ys[0]) return `Ya pasa por (${p.xs[0]}, ${sg(p.ys[0])}); gira la recta sobre ese punto hasta tocar el otro.`;
      if (y1 === p.ys[1]) return `Ya pasa por (${p.xs[1]}, ${sg(p.ys[1])}); gira la recta sobre ese punto hasta tocar el otro.`;
      return 'Escribe las dos condiciones, una por punto, y resuelve el sistema: así se aplica la inversa de T.';
    },
    bien: () => 'Dos valores determinan una sola recta: por eso T es invertible y su inversa la reconstruye.',
  });

  // ---------------------------------------------------------------------- el mismo tamaño: quién es isomorfo a quién
  // A la izquierda espacios ℝⁿ; se arrastra a su lado un espacio de la misma dimensión.  params { izq, metas, fichas, mira, trampas, ok }
  XG.rotula('lt-mismo-tamano', {
    slots: p => p.izq.map((e, i) => ({ x: 212, y: 58 + i * 56, w: 110, h: 42 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.izq.map((e, i) => `${e} ≅ ${p.metas[i]}`).join(', '), alto: p => 40 + p.izq.length * 56,
    fondo: (K, p, f) => K.t(170, 18, 'isomorfos = misma dimensión', 's tm')
      + p.izq.map((e, i) => K.t(60, 63 + i * 56, e, 'ta') + K.t(130, 63 + i * 56, '≅', 'tm') + K.f(f, K.t(282, 63 + i * 56, `dim ${p.dims[i]}`, 's to', 'start'))).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------- en movimiento: descifrar un mensaje con la matriz inversa
  // El mensaje x se cifró como c = A·x; al soltar, A⁻¹ devuelve x y cae sobre la recta.  tiro { q, A, c, pide (0 | 1), et }
  const des = t => { const [[a, b], [c, d]] = t.A, D = a * d - b * c; return [(d * t.c[0] - b * t.c[1]) / D, (a * t.c[1] - c * t.c[0]) / D]; };
  const XR = n => 150 + n * 20;
  XG.tiros('lt-descifra', {
    perilla: t => ({ et: t.et, min: 0, max: 9, cara: v => v, lee: v => `x${t.pide ? '₂' : '₁'} = ${v}` }),
    meta: t => des(t)[t.pide], alto: 180, ms: 1700, pie: 'Fija tu número y suelta: la inversa descifra el mensaje.',
    dib(t, v, K, p, f) {
      const x = des(t), m = x[t.pide];
      let h = K.t(10, 22, 'cifrado: c = A·x', 's tm', 'start') + LK.mat(K, 30, 32, t.A, { w: 24, h: 22, et: 'A =' }) + K.t(10, 104, `c = ${vt(t.c)}`, 's ta', 'start');
      h += K.l(XR(0), 130, XR(9), 130, 'lm');
      for (let n = 0; n <= 9; n++) h += K.l(XR(n), 125, XR(n), 135, 'lm') + K.t(XR(n), 152, String(n), 's tm');
      h += K.t(XR(0), 112, `x${t.pide ? '₂' : '₁'}`, 's tm', 'start');
      if (v != null) h += K.c(XR(v), 130, 6, 'fk');
      if (v != null && f > 0) {
        const y = 60 + 70 * f, xx = XR(0) + (XR(m) - XR(0)) * f;
        h += K.t(332, 40, 'A⁻¹ c', 's ta', 'end') + K.c(xx, Math.min(y, 130), 7, f >= 1 ? (v === m ? 'fo' : 'fA') : 'fA');
        if (f >= 1) h += K.t(332, 172, `x = ${vt(x)}`, `s ${v === m ? 'to' : 'tf'}`, 'end');
      }
      return h;
    },
    falla: (t, v) => { const x = des(t).slice(); x[t.pide] = v; return `Con x = ${vt(x)} el cifrado daría ${vt(ap(t.A, x))}, no ${vt(t.c)}.`; },
    cuenta: t => `$\\mathbf{x} = A^{-1}\\mathbf{c} = ${vx(des(t))}$`,
  });
})();
;
//#archivo js/games/lin-escena-29.js
// Álgebra Lineal · juegos de la lección lin-29 «Valores y vectores propios» (spec 2026-12-07-curso-algebra-lineal).
// Un vector propio es una flecha que la matriz no tuerce: A·v cae sobre la recta de v y la estira λ veces. Armazones de
// figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con el kit LK; cuentas exactas con LK.F.
(() => {
  const F = LK.F, sg = n => LK.menos(String(n)), tx = n => (n < 0 ? `(${n})` : `${n}`);
  const Av = (A, v) => LK.num(LK.av(A, v));
  const paralelo = (a, b) => a[0] * b[1] - a[1] * b[0] === 0;
  // Punto recortado al cuadro del plano (para dibujar flechas largas sin salirse): [x, y, ¿se cortó?].
  const cortar = (P, x, y) => {
    const lim = (c, a, b) => (c > 0 ? (b - 0.3) / c : c < 0 ? (a + 0.3) / c : Infinity), s = Math.min(1, lim(x, P.x0, P.x1), lim(y, P.y0, P.y1));
    return [x * s, y * s, s < 1];
  };
  const fl = (K, P, [x, y], cls, et = '', o) => { const [a, b] = cortar(P, x, y); return LK.flecha(K, P.X(0), P.Y(0), P.X(a), P.Y(b), cls, et, o); };
  // Recta por el origen con dirección d, de borde a borde del plano.
  const recta = (K, P, [dx, dy], cls) => { if (!dx && !dy) return ''; const a = cortar(P, dx * 99, dy * 99), b = cortar(P, -dx * 99, -dy * 99); return K.l(P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls); };
  // Matriz sobre una tarjeta (para que la rejilla no la ensucie).
  const tarjeta = (K, x, y, M, o = {}) => K.r(x - 6 - (o.etW || 0), y - 4, LK.matW(M, o) + 12 + (o.etW || 0), LK.matH(M, o) + 8, 'fc', 6) + LK.mat(K, x, y, M, o);
  const vtex = v => `(${v.map(String).join(', ')})`;

  // ------------------------------------------------------------------ el vector que A no tuerce
  // Se arrastra la punta de v por la rejilla; A·v la sigue. Hay que dejar v en una dirección que A solo estire λ veces.
  //   v { x, y }   params { A, lam, ini: [x, y], mira, otro (es propio, pero de otro λ), cero, ok }
  const P1 = LK.plano({ x0: -6, x1: 6, y0: -5, y1: 5 }, 170, 124, 22);
  const propios = (p, lam) => { const r = []; for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) if ((x || y) && Av(p.A, [x, y]).every((c, i) => c === lam * [x, y][i])) r.push([x, y]); return r; };
  XG.figura('lp-alinea-propio', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-2, -2], max: [2, 2], paso: 1, rot: () => 'v', en: v => [P1.X(v.x), P1.Y(v.y)], de: (x, y) => [(x - P1.ox) / P1.u, (P1.oy - y) / P1.u] }],
    ok: (v, p) => (v.x !== 0 || v.y !== 0) && Av(p.A, [v.x, v.y]).every((c, i) => c === p.lam * [v.x, v.y][i]),
    sol: p => { const [x, y] = propios(p, p.lam)[0]; return { x, y }; },
    texto: p => `$\\mathbf{v} = ${propios(p, p.lam).map(vtex).join('$ o $')}$: $A\\mathbf{v} = ${p.lam}\\mathbf{v}$`,
    alto: () => 248, pie: 'Arrastra la punta de v: A·v la sigue.',
    dib(v, K, p, f) {
      const x = Math.round(v.x), y = Math.round(v.y), w = Av(p.A, [x, y]), bien = (x || y) && w[0] === p.lam * x && w[1] === p.lam * y;
      let h = LK.rejilla(K, P1, { sin: true }) + tarjeta(K, 22, 10, p.A, { h: 20, w: 26 }) + K.t(22, 72, `se busca λ = ${sg(p.lam)}`, 's tm', 'start');
      h += K.f(f, recta(K, P1, [x, y], 'lo d') + K.t(332, 236, bien ? `A·v = ${sg(p.lam)}·v ✓` : x || y ? (paralelo(w, [x, y]) ? 'A·v cae en la recta de v, con otro λ' : 'A·v se sale de la recta de v') : 'v = 0 no cuenta', `s ${bien ? 'to' : 'tf'}`, 'end'));
      h += fl(K, P1, w, 'lf gr', 'A·v') + fl(K, P1, [x, y], 'la gr', '');
      return h + K.f(f, K.t(332, 20, `A·v = (${w.map(sg).join(', ')})`, 's tf', 'end'));
    },
    lee: (v, p) => { const w = Av(p.A, [v.x, v.y]); return `$A\\mathbf{v} = A${vtex([v.x, v.y])} = ${vtex(w)}$`; },
    aviso: (v, p) => {
      if (!v.x && !v.y) return p.cero;
      const w = Av(p.A, [v.x, v.y]);
      return paralelo(w, [v.x, v.y]) ? p.otro : `${p.mira} Ahora A·v = (${w.map(sg).join(', ')}): no es un múltiplo de v.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ las dos raíces de det(A − λI)
  // Dos reglas: λ₁ (la menor) y λ₂ (la mayor). Arriba, las matrices A − λI cambian casilla por casilla; al comprobar sale
  // la parábola del polinomio característico con los dos puntos.  v { a, b }   params { A, mira: [λ₁, λ₂], diag, signo, ok }
  const raices = A => { const t = A[0][0] + A[1][1], d = A[0][0] * A[1][1] - A[0][1] * A[1][0], s = Math.sqrt(t * t - 4 * d); return [(t - s) / 2, (t + s) / 2]; };
  const carac = (A, l) => (A[0][0] - l) * (A[1][1] - l) - A[0][1] * A[1][0];
  const menosI = (A, l) => [[A[0][0] - l, A[0][1]], [A[1][0], A[1][1] - l]];
  const GX = l => 196 + (l + 4) / 10 * 132;
  XG.figura('lp-anula-determinante', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: () => [{ k: 'a', min: -4, max: 6, paso: 1, et: 'λ₁, la menor' }, { k: 'b', min: -4, max: 6, paso: 1, et: 'λ₂, la mayor' }],
    ok: (v, p) => { const [r1, r2] = raices(p.A); return v.a === r1 && v.b === r2; },
    sol: p => { const [a, b] = raices(p.A); return { a, b }; },
    texto: p => { const [a, b] = raices(p.A), t = a + b, d = a * b; return `$\\lambda^2 ${t < 0 ? '+' : '-'} ${Math.abs(t)}\\lambda ${d < 0 ? '-' : '+'} ${Math.abs(d)} = 0$: $\\lambda_1 = ${a}$, $\\lambda_2 = ${b}$`; },
    alto: () => 290,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), Ma = menosI(p.A, a), Mb = menosI(p.A, b), da = carac(p.A, a), db = carac(p.A, b);
      let h = LK.mat(K, 82, 8, Ma, { et: 'A − λ₁I =', w: 28, h: 20 }) + LK.mat(K, 82, 84, Mb, { et: 'A − λ₂I =', w: 28, h: 20 });
      h += K.f(f, K.t(82, 72, `det = ${sg(da)} ${da === 0 ? '✓' : '✗'}`, `s ${da === 0 ? 'to' : 'tf'}`, 'start') + K.t(82, 148, `det = ${sg(db)} ${db === 0 ? '✓' : '✗'}`, `s ${db === 0 ? 'to' : 'tf'}`, 'start'));
      // La gráfica de det(A − λI) a la derecha: solo se dibuja al comprobar.
      const ls = []; for (let l = -4; l <= 6.001; l += 0.25) ls.push([l, carac(p.A, l)]);
      const lo = Math.min(...ls.map(q => q[1]), 0), hi = Math.max(...ls.map(q => q[1]), 0), GY = y => 166 - (y - lo) / ((hi - lo) || 1) * 146;
      h += K.l(196, GY(0), 328, GY(0), 'lm') + K.t(262, 14, 'det(A − λI)', 's tm');
      h += K.f(f, K.pl(ls.map(([l, y]) => [GX(l), GY(y)]), 'la gr') + K.c(GX(a), GY(da), 5, da === 0 ? 'fO' : 'fF') + K.c(GX(b), GY(db), 5, db === 0 ? 'fO' : 'fF'));
      return h + K.t(GX(-4), GY(0) + 14, '−4', 's tm') + K.t(GX(6), GY(0) + 14, '6', 's tm');
    },
    lee: (v, p) => `$\\det(A - ${tx(v.a)}I) = ${carac(p.A, v.a)}$ y $\\det(A - ${tx(v.b)}I) = ${carac(p.A, v.b)}$`,
    aviso: (v, p) => {
      const [r1, r2] = raices(p.A), da = carac(p.A, v.a), db = carac(p.A, v.b);
      if ((v.a === p.A[0][0] && v.b === p.A[1][1]) || (v.a === p.A[1][1] && v.b === p.A[0][0])) return p.diag;
      if ((v.a === -r2 && v.b === -r1) || (v.a === -r1 && v.b === -r2)) return p.signo;
      if (v.a === r2 && v.b === r1) return 'Son las dos raíces, pero al revés: la menor va en la primera regla.';
      return da !== 0 ? `${p.mira[0]} Con λ₁ = ${sg(v.a)}, det(A − λ₁I) = ${sg(da)}.` : `${p.mira[1]} Con λ₂ = ${sg(v.b)}, det(A − λ₂I) = ${sg(db)}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ tableros con una matriz y casillas rotuladas
  // Base común de los rótulos del mundo: la matriz A a la izquierda, los lugares en una columna a la derecha con su rótulo y,
  // al comprobar, las cuentas que lo confirman (líneas de p.revela). Cada juego pone su propio dibujo encima (extra).
  const yR = i => 34 + i * 46;
  const tablero = (nombre, extra) => XG.rotula(nombre, {
    slots: p => p.et.map((_, i) => ({ x: 290, y: yR(i), w: 76, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: p => 30 + p.et.length * 46,
    texto: p => p.et.map((e, i) => `${e}: $${String(p.metas[i]).replace(/−/g, '-')}$`).join('; '),
    fondo: (K, p, f) => LK.mat(K, 16, 10, p.A, { w: 26, h: 22 }) + p.et.map((e, i) => K.t(244, yR(i) + 5, e, 's', 'end')).join('')
      + extra(K, p, f) + K.f(f, (p.revela || []).map((s, i) => K.t(10, 30 + LK.matH(p.A, { h: 22 }) + 4 + i * 18, s, 's to', 'start')).join('')),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });
  // Multiplicidades: en una triangular los valores propios son la diagonal; la geométrica es la dimensión de Nul(A − λI).
  tablero('lp-multiplicidades', (K, p, f) => K.f(1 - f, K.t(10, 10 + LK.matH(p.A, { h: 22 }) + 18, 'triangular: mira la diagonal', 's tm', 'start')));
  // Traza y determinante: suman y multiplican los valores propios.
  tablero('lp-traza-determinante', (K, p, f) => {
    const y = 10 + LK.matH(p.A, { h: 22 }) + 24;
    return K.f(1 - f, K.t(10, y, 'traza: suma de la diagonal', 's tm', 'start') + K.t(10, y + 18, 'det: ad − bc', 's tm', 'start'));
  });

  // ------------------------------------------------------------------ una entrada que pone a v en su propia recta
  // Con la regla se elige la entrada b de A; la rejilla entera se deforma con A. Hay que lograr que v caiga en su propia recta.
  //   v { b }   params { A: con null en la entrada que se elige, pos: [i, j], v: [x, y], b, b0, min, max, mira, ok }
  const P4 = LK.plano({ x0: -8, x1: 8, y0: -5, y1: 5 }, 170, 104, 18);
  const conB = (p, b) => p.A.map((r, i) => r.map((e, j) => (i === p.pos[0] && j === p.pos[1] ? b : e)));
  XG.figura('lp-ajusta-entrada', {
    ini: p => ({ b: p.b0 }),
    manijas: p => [{ k: 'b', min: p.min, max: p.max, paso: 1, et: 'b, la entrada que falta' }],
    ok: (v, p) => v.b === p.b,
    sol: p => ({ b: p.b }),
    texto: p => { const w = Av(conB(p, p.b), p.v); return `$b = ${p.b}$: $A${vtex(p.v)} = ${vtex(w)} = ${w[0] / p.v[0] || w[1] / p.v[1]}${vtex(p.v)}$`; },
    alto: () => 262,
    dib(v, K, p, f) {
      const b = Math.round(v.b), A = conB(p, b), w = Av(A, p.v), bien = paralelo(w, p.v);
      let h = LK.rejilla(K, P4, { sin: true }) + LK.malla(K, P4, A, { n: 9, sinBase: true, op: 0.35 }) + recta(K, P4, p.v, 'lo d');
      h += tarjeta(K, 24, 8, A.map(r => r.map(e => e)), { h: 20, w: 26 }) + K.t(320, 22, `v = (${p.v.map(sg).join(', ')})`, 's ta', 'end');
      h += fl(K, P4, w, 'lf gr', 'A·v') + fl(K, P4, p.v, 'la gr', 'v', { lado: -1 });
      return h + K.f(f, K.t(320, 40, bien ? `A·v = ${sg(w[0] / p.v[0] || w[1] / p.v[1])}·v ✓` : 'A·v fuera de la recta', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$A${vtex(p.v)} = ${vtex(Av(conB(p, v.b), p.v))}$`,
    aviso: (v, p) => { const w = Av(conB(p, v.b), p.v); return `${p.mira} Con b = ${sg(v.b)}, A·v = (${w.map(sg).join(', ')}): no es múltiplo de (${p.v.map(sg).join(', ')}).`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ λ = 0: la rejilla se aplasta
  // La primera columna de A está fija; se arrastra la segunda. El paralelogramo de las columnas mide |det A|; cuando se vuelve
  // un segmento, A·x = 0 tiene solución no nula y 0 es valor propio.  v { x, y }   params { c1, ini, mira, ok }
  const P6 = LK.plano({ x0: -7, x1: 7, y0: -4, y1: 4 }, 170, 104, 22);
  const detC = (p, x, y) => p.c1[0] * y - p.c1[1] * x;
  XG.figura('lp-aplasta-columna', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-3, -3], max: [3, 3], paso: 1, rot: () => 'c₂', en: v => [P6.X(v.x), P6.Y(v.y)], de: (x, y) => [(x - P6.ox) / P6.u, (P6.oy - y) / P6.u] }],
    ok: (v, p) => detC(p, v.x, v.y) === 0,
    sol: p => ({ x: p.c1[0], y: p.c1[1] }),
    texto: p => `$\\mathbf{c}_2 = t\\,${vtex(p.c1)}$ (paralela a la primera): $\\det A = 0$ y $\\lambda = 0$ es valor propio`,
    alto: () => 214,
    dib(v, K, p, f) {
      const x = Math.round(v.x), y = Math.round(v.y), d = detC(p, x, y), A = [[p.c1[0], x], [p.c1[1], y]];
      let h = LK.rejilla(K, P6, { sin: true }) + K.p([[P6.X(0), P6.Y(0)], [P6.X(p.c1[0]), P6.Y(p.c1[1])], [P6.X(p.c1[0] + x), P6.Y(p.c1[1] + y)], [P6.X(x), P6.Y(y)]], 'fa');
      h += K.f(f, LK.malla(K, P6, A, { n: 7, sinBase: true, sinCuadro: true, op: 0.4, cls: 'lf' }));
      h += LK.flecha(K, P6.X(0), P6.Y(0), P6.X(p.c1[0]), P6.Y(p.c1[1]), 'lg gr', 'c₁') + LK.flecha(K, P6.X(0), P6.Y(0), P6.X(x), P6.Y(y), 'la gr', '');
      h += tarjeta(K, 24, 8, A, { h: 20, w: 26 });
      return h + K.f(f, K.t(322, 22, d === 0 ? 'det A = 0: λ = 0 ✓' : `det A = ${sg(d)} ≠ 0`, `s ${d === 0 ? 'to' : 'tf'}`, 'end')
        + K.t(322, 40, d === 0 ? 'la rejilla cae en una recta' : 'la rejilla no se aplasta', 's tm', 'end'));
    },
    lee: (v, p) => `$\\det A = ${p.c1[0]} \\cdot ${tx(v.y)} - ${p.c1[1]} \\cdot ${tx(v.x)} = ${detC(p, v.x, v.y)}$`,
    aviso: (v, p) => `${p.mira} Ahora det A = ${sg(detC(p, v.x, v.y))}: el paralelogramo todavía tiene área.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ en movimiento: estira v y suelta
  // Cada tiro trae A y un vector propio v. Se fija λ y al soltar la flecha v se estira λ veces; al final aparece A·v.
  //   tiro { q, A, v }
  const PT = LK.plano({ x0: -8, x1: 8, y0: -4, y1: 5 }, 170, 118, 18);
  const lamDe = t => { const w = Av(t.A, t.v); return t.v[0] ? w[0] / t.v[0] : w[1] / t.v[1]; };
  XG.tiros('lp-estira-y-suelta', {
    perilla: () => ({ et: 'λ: cuántas veces se estira v', min: -4, max: 6, cara: v => sg(v), lee: v => `λ = ${sg(v)}` }),
    meta: t => lamDe(t), alto: 214, ms: 1500, pie: 'Fija λ y suelta: v se estira λ veces.',
    dib(t, v, K, p, f) {
      let h = LK.rejilla(K, PT, { sin: true }) + recta(K, PT, t.v, 'lm d') + tarjeta(K, 24, 10, t.A, { h: 20, w: 26 }) + fl(K, PT, t.v, 'la gr', 'v');
      if (v == null) return h;
      const g = Math.min(1, f * 1.4), k = 1 + (v - 1) * g, w = Av(t.A, t.v), bien = v === lamDe(t);
      h += fl(K, PT, [t.v[0] * k, t.v[1] * k], 'lf gr', '');
      return h + K.f(f * 3 - 2, (() => { const [a, b] = cortar(PT, w[0], w[1]); return K.c(PT.X(a), PT.Y(b), 7, bien ? 'fO' : 'fF') + K.t(322, 22, `A·v = (${w.map(sg).join(', ')})`, `s ${bien ? 'to' : 'tf'}`, 'end'); })());
    },
    falla: (t, v) => { const w = Av(t.A, t.v); return `Con λ = ${sg(v)}, v llega a (${t.v.map(c => sg(c * v)).join(', ')}), pero A·v = (${w.map(sg).join(', ')}).`; },
    cuenta: t => `$A${vtex(t.v)} = ${vtex(Av(t.A, t.v))} = ${lamDe(t)}\\,${vtex(t.v)}$`,
  });
})();
;
//#archivo js/games/lin-escena-30.js
// Álgebra Lineal · juegos de la lección lin-30 «Diagonalización» (spec 2026-12-07-curso-algebra-lineal).
// En la base de vectores propios la matriz solo estira cada eje: A = PDP⁻¹, y las potencias se vuelven fáciles. Armazones de
// figura-kit.js dibujados con el kit LK; cuentas exactas con LK.F.
(() => {
  const sg = n => LK.menos(String(n)), tx = n => (n < 0 ? `(${n})` : `${n}`);
  const Av = (A, v) => LK.num(LK.av(A, v));
  const paralelo = (a, b) => a[0] * b[1] - a[1] * b[0] === 0;
  const vtex = v => `(${v.map(String).join(', ')})`, vtxt = v => `(${v.map(sg).join(', ')})`;
  const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] || c).join('');
  const cortar = (P, x, y) => {
    const lim = (c, a, b) => (c > 0 ? (b - 0.3) / c : c < 0 ? (a + 0.3) / c : Infinity), s = Math.min(1, lim(x, P.x0, P.x1), lim(y, P.y0, P.y1));
    return [x * s, y * s];
  };
  const fl = (K, P, [x, y], cls, et = '', o) => { const [a, b] = cortar(P, x, y); return LK.flecha(K, P.X(0), P.Y(0), P.X(a), P.Y(b), cls, et, o); };
  const flDe = (K, P, [x0, y0], [x1, y1], cls, et = '', o) => LK.flecha(K, P.X(x0), P.Y(y0), P.X(x1), P.Y(y1), cls, et, o);
  const recta = (K, P, [dx, dy], cls) => { if (!dx && !dy) return ''; const a = cortar(P, dx * 99, dy * 99), b = cortar(P, -dx * 99, -dy * 99); return K.l(P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls); };
  const tarjeta = (K, x, y, M, o = {}) => K.r(x - 6, y - 4, LK.matW(M, o) + 12, LK.matH(M, o) + 8, 'fc', 6) + LK.mat(K, x, y, M, o);
  // Valor propio de v para A (o null si A tuerce a v).
  const lamDe = (A, v) => { if (!v[0] && !v[1]) return null; const w = Av(A, v); return paralelo(w, v) ? (v[0] ? w[0] / v[0] : w[1] / v[1]) : null; };
  // Rejilla oblicua de la base p₁, p₂ (rectas paralelas a cada vector).
  const oblicua = (K, P, p1, p2, n, cls) => {
    let h = ''; const seg = (o, d) => { const a = [o[0] - n * d[0], o[1] - n * d[1]], b = [o[0] + n * d[0], o[1] + n * d[1]]; return K.l(P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls); };
    for (let k = -n; k <= n; k++) h += seg([k * p1[0], k * p1[1]], p2) + seg([k * p2[0], k * p2[1]], p1);
    return `<g opacity="0.45">${h}</g>`;
  };
  const enCuadro = (P, [x, y]) => x >= P.x0 && x <= P.x1 && y >= P.y0 && y <= P.y1;

  // ------------------------------------------------------------------ armar P y D en el mismo orden
  // P lleva los vectores propios en columnas y D los valores propios en el mismo orden. Lugares: dos columnas de P y la
  // diagonal de D.   params { A, metas: [col 1, col 2, d₁, d₂], fichas, mira, trampas, revela, ok }
  XG.rotula('lp-arma-p-y-d', {
    slots: () => [{ x: 78, y: 116, w: 74, h: 38 }, { x: 156, y: 116, w: 74, h: 38 }, { x: 240, y: 98, w: 46, h: 34 }, { x: 296, y: 136, w: 46, h: 34 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 212,
    texto: p => `$P = [\\,${p.metas[0]} \\mid ${p.metas[1]}\\,]$ y $D = \\operatorname{diag}(${p.metas[2]}, ${p.metas[3]})$`.replace(/−/g, '-'),
    fondo(K, p, f) {
      let h = LK.mat(K, 60, 8, p.A, { et: 'A =', w: 26, h: 20 }) + K.t(332, 24, 'la columna k de P va con dₖ', 's tm', 'end');
      h += K.pl([[42, 92], [36, 92], [36, 140], [42, 140]], 'lk-cb') + K.pl([[193, 92], [199, 92], [199, 140], [193, 140]], 'lk-cb') + K.l(117, 96, 117, 136, 'lm d');
      h += K.pl([[216, 76], [210, 76], [210, 158], [216, 158]], 'lk-cb') + K.pl([[318, 76], [324, 76], [324, 158], [318, 158]], 'lk-cb');
      h += K.t(296, 103, '0', 'tm') + K.t(240, 141, '0', 'tm') + K.t(117, 84, 'P', 'ta') + K.t(267, 70, 'D', 'ta');
      return h + K.f(f, (p.revela || []).map((s, i) => K.t(10, 178 + i * 18, s, 's to', 'start')).join(''));
    },
    aviso: (q, p) => {
      if (q[0][0] === p.metas[1] && q[1][0] === p.metas[0] && q[2][0] === p.metas[2]) return p.trampas.orden;
      if (q[2][0] === p.metas[3] && q[3][0] === p.metas[2]) return p.trampas.orden;
      const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas[`${i}:${q[i][0]}`] || p.mira[i];
    },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ el cuadro de la base propia solo se estira
  // Se arrastran p₁ y p₂. Al comprobar, A se aplica al paralelogramo que forman: si los dos son propios (y de rectas
  // distintas) el paralelogramo solo se estira a lo largo de sus lados.  v { ax, ay, bx, by }   params { A, ini, mira, ok }
  const P2 = LK.plano({ x0: -7, x1: 7, y0: -5, y1: 5 }, 170, 112, 20);
  XG.figura('lp-cuadro-propio', {
    ini: p => ({ ax: p.ini[0], ay: p.ini[1], bx: p.ini[2], by: p.ini[3] }),
    manijas: () => [
      { k: ['ax', 'ay'], min: [-2, -2], max: [2, 2], paso: 1, rot: () => 'p₁', en: v => [P2.X(v.ax), P2.Y(v.ay)], de: (x, y) => [(x - P2.ox) / P2.u, (P2.oy - y) / P2.u] },
      { k: ['bx', 'by'], min: [-2, -2], max: [2, 2], paso: 1, rot: () => 'p₂', en: v => [P2.X(v.bx), P2.Y(v.by)], de: (x, y) => [(x - P2.ox) / P2.u, (P2.oy - y) / P2.u] }],
    ok: (v, p) => { const a = [v.ax, v.ay], b = [v.bx, v.by], la = lamDe(p.A, a), lb = lamDe(p.A, b); return la != null && lb != null && !paralelo(a, b); },
    sol: p => ({ ax: p.sol[0], ay: p.sol[1], bx: p.sol[2], by: p.sol[3] }),
    texto: p => `$\\mathbf{p}_1 = ${vtex(p.sol.slice(0, 2))}$ y $\\mathbf{p}_2 = ${vtex(p.sol.slice(2))}$ (o múltiplos): $A\\mathbf{p}_1 = ${lamDe(p.A, p.sol.slice(0, 2))}\\mathbf{p}_1$, $A\\mathbf{p}_2 = ${lamDe(p.A, p.sol.slice(2))}\\mathbf{p}_2$`,
    alto: () => 226, pie: 'Arrastra p₁ y p₂.',
    dib(v, K, p, f) {
      const a = [Math.round(v.ax), Math.round(v.ay)], b = [Math.round(v.bx), Math.round(v.by)], Aa = Av(p.A, a), Ab = Av(p.A, b);
      const Q = (u, w) => [[0, 0], u, [u[0] + w[0], u[1] + w[1]], w].map(q => cortar(P2, q[0], q[1])).map(q => [P2.X(q[0]), P2.Y(q[1])]);
      let h = LK.rejilla(K, P2, { sin: true }) + K.p(Q(a, b), 'fa');
      h += K.f(f, K.p(Q(Aa, Ab), 'fh') + fl(K, P2, Aa, 'lf', 'Ap₁') + fl(K, P2, Ab, 'lf', 'Ap₂', { lado: -1 }));
      h += fl(K, P2, a, 'la gr', '') + fl(K, P2, b, 'lg gr', '') + tarjeta(K, 22, 10, p.A, { h: 20, w: 26 });
      const la = lamDe(p.A, a), lb = lamDe(p.A, b), bien = la != null && lb != null && !paralelo(a, b);
      return h + K.f(f, K.t(326, 22, bien ? `solo se estira: ×${sg(la)} y ×${sg(lb)}` : 'el cuadro se tuerce', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$A\\mathbf{p}_1 = ${vtex(Av(p.A, [v.ax, v.ay]))}$ y $A\\mathbf{p}_2 = ${vtex(Av(p.A, [v.bx, v.by]))}$`,
    aviso: (v, p) => {
      const a = [v.ax, v.ay], b = [v.bx, v.by], la = lamDe(p.A, a), lb = lamDe(p.A, b);
      if ((!v.ax && !v.ay) || (!v.bx && !v.by)) return 'Un vector cero no sirve de columna de P: P tiene que ser invertible.';
      if (la != null && lb != null) return 'Los dos son propios, pero están en la misma recta: P no sería invertible. Busca la otra dirección propia.';
      return `${p.mira} ${la == null ? 'A tuerce a p₁' : 'A tuerce a p₂'}: ese lado del cuadro cambia de dirección.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ cuándo no se puede: las dos direcciones se juntan
  // A = [[a, 1], [0, k]]: se elige k con la regla. Al comprobar se dibujan las rectas propias; con k = a se funden en una.
  //   v { k }   params { a, k0, min, max, mira, ok }
  const P3 = LK.plano({ x0: -8, x1: 8, y0: -5, y1: 5 }, 170, 102, 18);
  XG.figura('lp-une-direcciones', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: p.min, max: p.max, paso: 1, et: 'k, la esquina de abajo' }],
    ok: (v, p) => v.k === p.a,
    sol: p => ({ k: p.a }),
    texto: p => `$k = ${p.a}$: un solo valor propio ($${p.a}$, doble) y una sola dirección propia`,
    alto: () => 262,
    dib(v, K, p, f) {
      const k = Math.round(v.k), A = [[p.a, 1], [0, k]], una = k === p.a;
      let h = LK.rejilla(K, P3, { sin: true }) + LK.malla(K, P3, A, { n: 9, sinBase: true, op: 0.3 }) + tarjeta(K, 24, 8, A, { h: 20, w: 26 });
      h += K.f(f, recta(K, P3, [1, 0], 'lo gr') + (una ? '' : recta(K, P3, [1, k - p.a], 'lo gr d'))
        + K.t(322, 22, una ? 'una sola dirección propia' : `dos direcciones: λ = ${sg(p.a)} y λ = ${sg(k)}`, `s ${una ? 'to' : 'tf'}`, 'end')
        + K.t(322, 40, una ? 'no alcanza para armar P' : 'P sí se puede armar', 's tm', 'end'));
      return h;
    },
    lee: (v, p) => `$\\det(A - \\lambda I) = (${p.a} - \\lambda)(${v.k} - \\lambda)$`,
    aviso: (v, p) => `${p.mira} Con k = ${sg(v.k)} los valores propios ${p.a} y ${sg(v.k)} son distintos: dos direcciones propias, y A sí se diagonaliza.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ potencias con la diagonal
  // A = PDP⁻¹ ⇒ Aᵏ = PDᵏP⁻¹. Se arrastran las entradas de Dᵏ y una entrada de Aᵏ.  params { P, D, k, metas, fichas, mira, trampas, ok }
  XG.rotula('lp-potencia-diagonal', {
    slots: () => [{ x: 98, y: 112, w: 50, h: 32 }, { x: 150, y: 146, w: 50, h: 32 }, { x: 300, y: 112, w: 52, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 196,
    texto: p => `$D^{${p.k}} = \\operatorname{diag}(${p.metas[0]}, ${p.metas[1]})$ y la entrada $(1, 2)$ de $A^{${p.k}}$ es $${p.metas[2]}$`.replace(/−/g, '-'),
    fondo(K, p, f) {
      const Pi = LK.inv(p.P), Ak = LK.mul(LK.mul(p.P, p.D.map((r, i) => r.map((e, j) => (i === j ? e ** p.k : 0)))), Pi);
      let h = LK.mat(K, 30, 8, p.P, { et: 'P', w: 24, h: 20 }) + LK.mat(K, 130, 8, p.D, { et: 'D', w: 24, h: 20 }) + LK.mat(K, 246, 8, Pi, { et: 'P⁻¹', w: 24, h: 20 });
      h += K.t(170, 78, `A = PDP⁻¹  ⇒  A${sup(p.k)} = P·D${sup(p.k)}·P⁻¹`, 's tm');
      h += K.t(46, 134, `D${sup(p.k)} =`, 'ta', 'end') + K.pl([[66, 92], [60, 92], [60, 166], [66, 166]], 'lk-cb') + K.pl([[176, 92], [182, 92], [182, 166], [176, 166]], 'lk-cb');
      h += K.t(150, 117, '0', 'tm') + K.t(98, 151, '0', 'tm');
      h += K.t(228, 134, `A${sup(p.k)} =`, 'ta', 'end') + K.pl([[242, 92], [236, 92], [236, 166], [242, 166]], 'lk-cb') + K.pl([[328, 92], [334, 92], [334, 166], [328, 166]], 'lk-cb');
      const e = (i, j) => LK.ftxt(Ak[i][j]);
      h += K.t(256, 117, f > 0.5 ? e(0, 0) : '·', f > 0.5 ? 'to' : 'tm') + K.t(256, 151, f > 0.5 ? e(1, 0) : '·', f > 0.5 ? 'to' : 'tm') + K.t(300, 151, f > 0.5 ? e(1, 1) : '·', f > 0.5 ? 'to' : 'tm');
      return h + K.f(f, K.t(170, 188, `D${sup(p.k)}: cada número de la diagonal a la ${p.k}`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ coordenadas en la base propia
  // Dos reglas: c₁ y c₂. La combinación c₁p₁ + c₂p₂ se dibuja punta con cola sobre la rejilla oblicua de la base propia; hay que
  // llegar a x. Al comprobar, A estira cada tramo por su λ y aparece A·x.  v { a, b }   params { p1, p2, l1, l2, x, mira, ok }
  const P5 = LK.plano({ x0: -8, x1: 8, y0: -4, y1: 5 }, 170, 100, 18);
  const cs = p => { const D = p.p1[0] * p.p2[1] - p.p1[1] * p.p2[0]; return [(p.x[0] * p.p2[1] - p.x[1] * p.p2[0]) / D, (p.p1[0] * p.x[1] - p.p1[1] * p.x[0]) / D]; };
  XG.figura('lp-coordenadas-propias', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: () => [{ k: 'a', min: -3, max: 3, paso: 1, et: 'c₁, veces p₁' }, { k: 'b', min: -3, max: 3, paso: 1, et: 'c₂, veces p₂' }],
    ok: (v, p) => { const [a, b] = cs(p); return v.a === a && v.b === b; },
    sol: p => { const [a, b] = cs(p); return { a, b }; },
    texto: p => { const [a, b] = cs(p), ax = [a * p.l1 * p.p1[0] + b * p.l2 * p.p2[0], a * p.l1 * p.p1[1] + b * p.l2 * p.p2[1]]; return `$\\mathbf{x} = ${a}\\mathbf{p}_1 + ${tx(b)}\\mathbf{p}_2$ y $A\\mathbf{x} = ${a * p.l1}\\mathbf{p}_1 + ${tx(b * p.l2)}\\mathbf{p}_2 = ${vtex(ax)}$`; },
    alto: () => 282,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), m = [a * p.p1[0], a * p.p1[1]], z = [m[0] + b * p.p2[0], m[1] + b * p.p2[1]];
      let h = LK.rejilla(K, P5, { sin: true }) + oblicua(K, P5, p.p1, p.p2, 8, 'lg');
      h += K.c(P5.X(p.x[0]), P5.Y(p.x[1]), 7, 'fk') + K.t(P5.X(p.x[0]) + 10, P5.Y(p.x[1]) - 8, 'x', 'ta', 'start');
      if (a) h += flDe(K, P5, [0, 0], m, 'la gr', '');
      if (b && enCuadro(P5, z)) h += flDe(K, P5, m, z, 'lg gr', '');
      h += K.t(10, 22, `p₁ = ${vtxt(p.p1)}: λ = ${sg(p.l1)}`, 's ta', 'start') + K.t(10, 40, `p₂ = ${vtxt(p.p2)}: λ = ${sg(p.l2)}`, 's tg', 'start');
      const am = [a * p.l1 * p.p1[0], a * p.l1 * p.p1[1]], az = [am[0] + b * p.l2 * p.p2[0], am[1] + b * p.l2 * p.p2[1]], bien = z[0] === p.x[0] && z[1] === p.x[1];
      return h + K.f(f, (a ? flDe(K, P5, [0, 0], cortar(P5, ...am), 'lf', '') : '') + (b && enCuadro(P5, am) && enCuadro(P5, az) ? flDe(K, P5, am, az, 'lf d', '') : '')
        + (enCuadro(P5, az) ? K.c(P5.X(az[0]), P5.Y(az[1]), 6, bien ? 'fO' : 'fF') : '')
        + K.t(330, 22, `A·x = ${vtxt(az)}${bien ? ' ✓' : ''}`, `s ${bien ? 'to' : 'tf'}`, 'end') + K.t(330, 40, bien ? 'cada tramo se estiró por su λ' : 'la combinación no llega a x', 's tm', 'end'));
    },
    lee: (v, p) => `$${v.a}${vtex(p.p1)} + ${tx(v.b)}${vtex(p.p2)} = ${vtex([v.a * p.p1[0] + v.b * p.p2[0], v.a * p.p1[1] + v.b * p.p2[1]])}$`,
    aviso: (v, p) => { const z = [v.a * p.p1[0] + v.b * p.p2[0], v.a * p.p1[1] + v.b * p.p2[1]]; return `${p.mira} Con c₁ = ${sg(v.a)} y c₂ = ${sg(v.b)} se llega a (${z.map(sg).join(', ')}), no a (${p.x.map(sg).join(', ')}).`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ la imagen por partes
  // w = c₁p₁ + c₂p₂ ya está escrito; se arrastra el punto Q hasta A·w = c₁λ₁p₁ + c₂λ₂p₂.  v { x, y }
  //   params { p1, p2, l1, l2, c: [c₁, c₂], ini, mira, olvida (aviso de no estirar p₂), quieto (Q = w), ok }
  const P6 = LK.plano({ x0: -7, x1: 7, y0: -4, y1: 5 }, 170, 110, 20);
  const wDe = p => [p.c[0] * p.p1[0] + p.c[1] * p.p2[0], p.c[0] * p.p1[1] + p.c[1] * p.p2[1]];
  const AwDe = p => [p.c[0] * p.l1 * p.p1[0] + p.c[1] * p.l2 * p.p2[0], p.c[0] * p.l1 * p.p1[1] + p.c[1] * p.l2 * p.p2[1]];
  XG.figura('lp-imagen-por-partes', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-6, -4], max: [6, 4], paso: 1, rot: () => 'Q', en: v => [P6.X(v.x), P6.Y(v.y)], de: (x, y) => [(x - P6.ox) / P6.u, (P6.oy - y) / P6.u] }],
    ok: (v, p) => { const z = AwDe(p); return v.x === z[0] && v.y === z[1]; },
    sol: p => { const [x, y] = AwDe(p); return { x, y }; },
    texto: p => `$A\\mathbf{w} = ${tx(p.c[0] * p.l1)}\\mathbf{p}_1 + ${tx(p.c[1] * p.l2)}\\mathbf{p}_2 = ${vtex(AwDe(p))}$`,
    alto: () => 202,
    dib(v, K, p, f) {
      const w = wDe(p), z = AwDe(p), m = [p.c[0] * p.l1 * p.p1[0], p.c[0] * p.l1 * p.p1[1]], q = [Math.round(v.x), Math.round(v.y)], bien = q[0] === z[0] && q[1] === z[1];
      let h = LK.rejilla(K, P6, { sin: true }) + fl(K, P6, p.p1, 'la gr', 'p₁') + fl(K, P6, p.p2, 'lg gr', 'p₂', { lado: -1 }) + fl(K, P6, w, 'lm', 'w');
      h += K.t(10, 22, `λ₁ = ${sg(p.l1)}, λ₂ = ${sg(p.l2)}`, 's ta', 'start') + K.t(10, 40, `w = ${sg(p.c[0])}p₁ + ${tx(p.c[1])}p₂`.replace(/-/g, '−'), 's tm', 'start');
      h += K.f(f, flDe(K, P6, [0, 0], cortar(P6, ...m), 'lf', '') + (enCuadro(P6, m) ? flDe(K, P6, m, z, 'lf d', '') : '') + K.c(P6.X(z[0]), P6.Y(z[1]), 6, 'fO')
        + K.t(330, 22, bien ? `A·w = ${vtxt(z)} ✓` : `A·w = ${vtxt(z)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return h + K.c(P6.X(q[0]), P6.Y(q[1]), 4, 'fk');
    },
    lee: (v, p) => `$Q = (${v.x}, ${v.y})$`,
    aviso: (v, p) => {
      const w = wDe(p), sin = [p.c[0] * p.l1 * p.p1[0] + p.c[1] * p.p2[0], p.c[0] * p.l1 * p.p1[1] + p.c[1] * p.p2[1]];
      if (v.x === w[0] && v.y === w[1]) return p.quieto;
      if (v.x === sin[0] && v.y === sin[1]) return p.olvida;
      return `${p.mira} Estira la parte de p₁ por ${sg(p.l1)} y la de p₂ por ${sg(p.l2)}, y súmalas.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ en movimiento: aplicar A una y otra vez
  // Cada tiro trae A, x₀ y una meta para una coordenada. Se fija cuántas veces se aplica A y al soltar el punto salta por la
  // recta numérica de esa coordenada.  tiro { q, A, x0, i (coordenada), meta (valor), k }
  const Xk = (t, k) => { let x = t.x0.map(Number); for (let j = 0; j < k; j++) x = Av(t.A, x); return x; };
  XG.tiros('lp-salta-potencias', {
    perilla: () => ({ et: 'veces que se aplica A', min: 0, max: 8, cara: v => v, lee: v => `A${sup(v)}` }),
    meta: t => t.k, alto: 196, ms: 1800, pie: 'Fija cuántas veces se aplica A y suelta.',
    dib(t, v, K, p, f) {
      const L = Math.abs(t.meta) * 1.25, neg = t.neg, X = c => (neg ? 170 + c / L * 150 : 24 + c / L * 296), Y = 150, nom = t.i ? 'segunda' : 'primera';
      let h = LK.mat(K, 52, 8, t.A, { et: 'A =', w: 26, h: 20 }) + LK.vec(K, 196, 8, t.x0, { et: 'x₀ =', w: 26, h: 20 });
      h += K.t(332, 72, `${nom} coordenada`, 's tm', 'end') + K.l(neg ? 20 : 24, Y, 320, Y, 'lm') + K.l(X(0), Y - 6, X(0), Y + 6, 'lm') + K.t(X(0), Y + 20, '0', 's tm');
      h += K.l(X(t.meta), Y - 14, X(t.meta), Y + 14, 'lo gr') + K.t(X(t.meta), Y + 30, sg(t.meta), 's to');
      if (v == null) return h + K.c(X(t.x0[t.i]), Y, 6, 'fA');
      const cl = c => Math.max(neg ? 18 : 22, Math.min(322, X(c))), vals = Array.from({ length: v + 1 }, (_, j) => Xk(t, j)[t.i]), g = f * v, j = Math.min(v - 1, Math.floor(g));
      for (let q = 0; q < Math.min(v, Math.ceil(g)); q++) {
        const a = cl(vals[q]), b = cl(vals[q + 1]), u = q < j ? 1 : g - j, alto = Math.min(46, Math.abs(b - a) / 2 + 8);
        const pts = []; for (let s = 0; s <= u + 1e-9; s += 0.1) pts.push([a + (b - a) * s, Y - alto * Math.sin(Math.PI * s)]);
        if (pts.length > 1) h += K.pl(pts, 'la');
        if (q < j || u >= 1) h += K.c(b, Y, 3, 'fA');
      }
      const fin = vals[v], bien = fin === t.meta, pos = v ? (j < v && g < v ? cl(vals[j] + (vals[Math.min(v, j + 1)] - vals[j]) * (g - j)) : cl(fin)) : cl(vals[0]);
      return h + K.c(pos, Y, 6, f >= 1 ? (bien ? 'fO' : 'fF') : 'fA') + K.f(f * 3 - 2, K.t(170, 186, `${nom} coordenada de A${sup(v)}x₀: ${sg(fin)}`, `s ${bien ? 'to' : 'tf'}`));
    },
    falla: (t, v) => { const fin = Xk(t, v)[t.i]; return `Con A aplicada ${v} veces la coordenada vale ${sg(fin)}, no ${sg(t.meta)}.`; },
    cuenta: t => `$A^{${t.k}}\\mathbf{x}_0 = ${vtex(Xk(t, t.k))}$`,
  });
})();
;
//#archivo js/games/lin-escena-31.js
// Álgebra Lineal · juegos de la lección lin-31 «Sistemas dinámicos y estado estable» (spec 2026-12-07-curso-algebra-lineal).
// Aplicar una matriz una y otra vez: el vector se alinea con la dirección del valor propio dominante, una cadena de Markov se
// asienta en el vector propio de λ = 1 y en x' = Ax cada parte crece o se apaga como e^{λt}. Armazones de figura-kit.js
// dibujados con el kit LK.
(() => {
  const sg = n => LK.menos(String(n)), tx = n => (n < 0 ? `(${n})` : `${n}`);
  const d1 = n => { const r = Math.round(n * 10) / 10; return sg(Object.is(r, -0) ? 0 : r); };
  const Av = (A, v) => [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];
  const vtex = v => `(${v.map(String).join(', ')})`, vtxt = v => `(${v.map(sg).join(', ')})`;
  const sub = n => String(n).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[c] || c).join('');
  const cortar = (P, x, y) => {
    const lim = (c, a, b) => (c > 0 ? (b - 0.3) / c : c < 0 ? (a + 0.3) / c : Infinity), s = Math.min(1, lim(x, P.x0, P.x1), lim(y, P.y0, P.y1));
    return [x * s, y * s];
  };
  const fl = (K, P, [x, y], cls, et = '', o) => { const [a, b] = cortar(P, x, y); return LK.flecha(K, P.X(0), P.Y(0), P.X(a), P.Y(b), cls, et, o); };
  const recta = (K, P, [dx, dy], cls) => { const a = cortar(P, dx * 99, dy * 99), b = cortar(P, -dx * 99, -dy * 99); return K.l(P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls); };
  const tarjeta = (K, x, y, M, o = {}) => K.r(x - 6, y - 4, LK.matW(M, o) + 12, LK.matH(M, o) + 8, 'fc', 6) + LK.mat(K, x, y, M, o);
  const enCuadro = (P, [x, y]) => x >= P.x0 && x <= P.x1 && y >= P.y0 && y <= P.y1;
  const paralelo = (a, b) => Math.abs(a[0] * b[1] - a[1] * b[0]) < 1e-9;

  // ------------------------------------------------------------------ el reparto que ya no cambia
  // Dos estaciones de un sistema con T objetos; cada paso sale la fracción a de la primera y la fracción b de la segunda. Se
  // desliza cuántos hay en la primera: las dos flechas de lo que sale cambian en vivo; al comprobar se dibuja el paso siguiente.
  //   v { s }   params { a, b, T, paso, n: [nombre 1, nombre 2], mira, ok }
  const sigue = (p, s) => s - p.a * s + p.b * (p.T - s);
  XG.figura('lp-reparto-que-no-cambia', {
    ini: p => ({ s: p.T }),
    manijas: p => [{ k: 's', min: 0, max: p.T, paso: p.paso, et: `en ${p.n[0]}` }],
    ok: (v, p) => Math.abs(sigue(p, v.s) - v.s) < 1e-9,
    sol: p => ({ s: Math.round(p.T * p.b / (p.a + p.b)) }),
    texto: p => { const s = Math.round(p.T * p.b / (p.a + p.b)); return `$${s}$ en ${p.n[0]} y $${p.T - s}$ en ${p.n[1]}: salen $${d1(p.a * s)}$ y entran $${d1(p.b * (p.T - s))}$`.replace(/−/g, '-'); },
    alto: () => 220,
    dib(v, K, p, f) {
      const s = v.s, r = p.T - s, Y = 150, H = 110, alto = n => H * n / p.T, sale = p.a * s, entra = p.b * r, s2 = sigue(p, s);
      let h = K.l(20, Y, 320, Y, 'lm');
      const caja = (x, n, cls, nom) => K.r(x - 34, Y - alto(n), 68, alto(n), cls, 3) + K.t(x, Y + 18, nom, 's tm') + K.t(x, Y - alto(n) - 8, sg(n), 's ta');
      h += caja(80, s, 'fa', p.n[0]) + caja(260, r, 'fg', p.n[1]);
      h += LK.flecha(K, 126, 52, 214, 52, 'la', '') + K.t(170, 42, `salen ${d1(sale)}`, 's ta');
      h += LK.flecha(K, 214, 84, 126, 84, 'lg', '') + K.t(170, 104, `entran ${d1(entra)}`, 's tg');
      const bien = Math.abs(s2 - s) < 1e-9;
      h += K.f(f, K.l(42, Y - alto(s2), 118, Y - alto(s2), 'lf d') + (Math.abs(alto(s2) - alto(s)) > 16 ? K.t(42, Y - alto(s2) - 6, `luego ${d1(s2)}`, 's tf', 'start') : '')
        + K.t(170, 196, bien ? 'lo que sale = lo que entra: no cambia ✓' : (s2 < s ? `${p.n[0]} baja a ${d1(s2)}` : `${p.n[0]} sube a ${d1(s2)}`), `s ${bien ? 'to' : 'tf'}`));
      return h;
    },
    lee: (v, p) => `$${p.a}\\cdot ${v.s} \\text{ salen},\\ ${p.b}\\cdot ${p.T - v.s} \\text{ entran}$`,
    aviso: (v, p) => {
      const sale = p.a * v.s, entra = p.b * (p.T - v.s);
      return `${p.mira} Con ${v.s} en ${p.n[0]} salen ${d1(sale)} y entran ${d1(entra)}: ${sale > entra ? 'quedarían menos' : 'quedarían más'}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ hacia dónde tiende Aᵏx₀
  // Se arrastra x₀. En vivo se ve A·x₀; al comprobar, las direcciones de x₀, Ax₀, A²x₀, … se marcan en un anillo: casi todas
  // giran hacia la recta del valor propio dominante. Hay que encontrar un x₀ cuya trayectoria NO gire (sobre la otra recta).
  //   v { x, y }   params { A, dom, otra, ldom, lotra, ini, mira, ok }
  const P2 = LK.plano({ x0: -7, x1: 7, y0: -5, y1: 5 }, 120, 112, 15);
  XG.figura('lp-hacia-donde-tiende', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-2, -2], max: [2, 2], paso: 1, rot: () => 'x₀', en: v => [P2.X(v.x), P2.Y(v.y)], de: (x, y) => [(x - P2.ox) / P2.u, (P2.oy - y) / P2.u] }],
    ok: (v, p) => Boolean(v.x || v.y) && paralelo([v.x, v.y], p.otra),
    sol: p => ({ x: p.otra[0], y: p.otra[1] }),
    texto: p => `$\\mathbf{x}_0$ sobre la recta de $${vtex(p.otra)}$ ($\\lambda = ${p.lotra}$): nunca toma parte de la dirección dominante $${vtex(p.dom)}$`,
    alto: () => 224,
    dib(v, K, p, f) {
      const x = [Math.round(v.x), Math.round(v.y)], ax = Av(p.A, x);
      let h = LK.rejilla(K, P2, { sin: true }) + tarjeta(K, 18, 8, p.A, { h: 20, w: 24 });
      h += K.f(f, recta(K, P2, p.dom, 'lo gr') + recta(K, P2, p.otra, 'lg d'));
      if (x[0] || x[1]) h += fl(K, P2, ax, 'lm', 'Ax₀', { lado: -1 }) + fl(K, P2, x, 'la gr', '');
      // El anillo de direcciones, a la derecha.
      const cx = 278, cy = 112, R = 44;
      h += `<circle class="xl lm" cx="${cx}" cy="${cy}" r="${R}"/>` + K.t(cx, cy + R + 22, 'direcciones de Aᵏx₀', 's tm');
      const ang = w => Math.atan2(w[1], w[0]), pt = (w, rr) => [cx + rr * Math.cos(ang(w)), cy - rr * Math.sin(ang(w))];
      h += K.f(f, [p.dom, p.dom.map(c => -c)].map(w => { const [a, b] = pt(w, R + 8), [c, d] = pt(w, R - 8); return K.l(a, b, c, d, 'lo gr'); }).join(''));
      if (!x[0] && !x[1]) return h + K.t(cx, cy + 4, 'x₀ = 0', 's tf');
      let w = x;
      const pasos = [];
      for (let k = 0; k <= 7; k++) { pasos.push(w); w = Av(p.A, w); }
      h += K.c(...pt(pasos[0], R), 5, 'fA');
      h += K.f(f, pasos.slice(1).map((q, k) => K.c(...pt(q, R), 3 + k * 0.4, 'fO')).join(''));
      const quieto = paralelo(x, p.otra);
      return h + K.f(f, K.t(334, 22, quieto ? (p.lotra < 0 ? 'no gira: va y vuelve ✓' : 'no gira ✓') : 'gira hacia la dominante', `s ${quieto ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\mathbf{x}_0 = (${v.x}, ${v.y})$, $A\\mathbf{x}_0 = ${vtex(Av(p.A, [v.x, v.y]))}$`,
    aviso: (v, p) => {
      if (!v.x && !v.y) return 'El vector cero se queda quieto, pero no es un punto de partida: no tiene dirección.';
      if (paralelo([v.x, v.y], p.dom)) return `${p.mira} Ese x₀ ya está en la recta dominante: se estira por ${sg(p.ldom)} sin girar, pero es justo la dirección a la que todos llegan.`;
      return `${p.mira} Ese x₀ tiene una parte en ${vtxt(p.dom)}, que crece ×${sg(p.ldom)} en cada paso y termina mandando.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ una población que se mantiene
  // Matriz de dos edades: L = [[f₁, f₂], [s, 0]] (crías de jóvenes y adultos; jóvenes que sobreviven). Se desliza f₂. Las
  // barras del total se dibujan en vivo por generaciones; al comprobar aparece el valor propio dominante.
  //   v { f }   params { f1, s, min, max, paso, x0, mira, ok }
  const ldom = (p, f2) => (p.f1 + Math.sqrt(p.f1 * p.f1 + 4 * f2 * p.s)) / 2;
  XG.figura('lp-leslie-equilibrio', {
    ini: p => ({ f: p.max }),
    manijas: p => [{ k: 'f', min: p.min, max: p.max, paso: p.paso, et: 'f₂, crías por adulto' }],
    ok: (v, p) => Math.abs(ldom(p, v.f) - 1) < 1e-9,
    sol: p => ({ f: (1 - p.f1) / p.s }),
    texto: p => `$f_2 = ${(1 - p.f1) / p.s}$: $\\lambda = 1$ y la población se mantiene`,
    alto: () => 230,
    dib(v, K, p, f) {
      const L = [[p.f1, v.f], [p.s, 0]], gen = [];
      let x = p.x0.slice();
      for (let k = 0; k < 9; k++) { gen.push(x); x = Av(L, x); }
      const T0 = p.x0[0] + p.x0[1], Y = 176, H = 120, esc = n => Math.min(H, H * n / (2 * T0));
      let h = tarjeta(K, 44, 8, [[String(p.f1), String(v.f)], [String(p.s), '0']], { h: 20, w: 30, et: 'L =' });
      h += K.l(20, Y, 330, Y, 'lm') + K.l(20, Y - esc(T0), 330, Y - esc(T0), 'lm d') + K.t(330, Y - esc(T0) - 6, 'inicio', 's tm', 'end');
      gen.forEach((g, k) => {
        const X = 136 + k * 23, a = esc(g[0]), b = Math.min(H - a, esc(g[1]));
        h += K.r(X - 8, Y - a, 16, a, 'fa', 2) + K.r(X - 8, Y - a - b, 16, b, 'fg', 2) + K.t(X, Y + 16, String(k), 's tm');
        if (esc(g[0] + g[1]) >= H) h += K.t(X, Y - H - 6, '↑', 's tf');
      });
      h += K.t(136, Y + 34, 'generación', 's tm', 'start') + K.r(20, 98, 10, 10, 'fa', 2) + K.t(34, 107, 'jóvenes', 's ta', 'start') + K.r(20, 116, 10, 10, 'fg', 2) + K.t(34, 125, 'adultos', 's tg', 'start');
      const l = ldom(p, v.f), bien = Math.abs(l - 1) < 1e-9;
      return h + K.f(f, K.t(330, 22, `λ dominante ≈ ${sg(Math.round(l * 100) / 100)}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + K.t(330, 40, bien ? 'se mantiene ✓' : l > 1 ? 'crece sin parar' : 'se apaga', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$L = \\begin{bmatrix} ${p.f1} & ${v.f} \\\\ ${p.s} & 0 \\end{bmatrix}$`,
    aviso: (v, p) => {
      const l = ldom(p, v.f);
      return `${p.mira} Con f₂ = ${v.f} el valor propio dominante es ${l > 1 ? 'mayor' : 'menor'} que 1: la población ${l > 1 ? 'crece' : 'se apaga'} generación tras generación.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ tres estados en fila: el reparto estable
  // Cadena de tres estados en fila (1 ↔ 2 ↔ 3) con sus probabilidades en las flechas. Se arrastra cuántos de N hay en cada uno
  // a la larga. Al comprobar se escribe, para cada estado, lo que entra.   params { n, N, P, et, metas, fichas, mira, trampas, ok }
  XG.rotula('lp-cadena-tres', {
    slots: () => [{ x: 60, y: 172, w: 72, h: 36 }, { x: 170, y: 172, w: 72, h: 36 }, { x: 280, y: 172, w: 72, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 232,
    texto: p => `A la larga: $${p.metas.join('$, $')}$ de $${p.N}$`,
    fondo(K, p, f) {
      const X = [60, 170, 280], Y = 84, e = p.et;
      let h = K.t(170, 18, `${p.N} en total; cada paso se reparten así`, 's tm');
      X.forEach((x, i) => { h += K.c(x, Y, 24, i === 1 ? 'fhg' : i === 2 ? 'fho' : 'fh') + K.t(x, Y + 5, p.n[i], 's ta'); h += K.t(x, Y - 36, `queda ${e[i][i]}`, 's tm'); });
      h += LK.flecha(K, 86, Y - 8, 144, Y - 8, 'la', '') + K.t(115, Y - 14, e[1][0], 's ta');
      h += LK.flecha(K, 144, Y + 8, 86, Y + 8, 'lg', '') + K.t(115, Y + 24, e[0][1], 's tg');
      h += LK.flecha(K, 196, Y - 8, 254, Y - 8, 'lg', '') + K.t(225, Y - 14, e[2][1], 's tg');
      h += LK.flecha(K, 254, Y + 8, 196, Y + 8, 'lo', '') + K.t(225, Y + 24, e[1][2], 's to');
      h += X.map(x => K.t(x, 146, 'a la larga', 's tm')).join('');
      return h + K.f(f, K.t(170, 220, p.revela, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ silla de montar: x' = Ax
  // Diagrama de fase con flechitas A·x. Se arrastra el punto de partida; al comprobar, la trayectoria
  // x(t) = c₁e^{λ₁t}v₁ + c₂e^{λ₂t}v₂ se dibuja. Hay que encontrar un punto de partida que llegue al origen.
  //   v { x, y }   params { A, v1, l1, v2, l2, ini, mira, ok }   (λ₁ > 0 > λ₂)
  const P5 = LK.plano({ x0: -8, x1: 8, y0: -5, y1: 5 }, 170, 112, 19);
  const ces = (p, x) => { const D = p.v1[0] * p.v2[1] - p.v1[1] * p.v2[0]; return [(x[0] * p.v2[1] - x[1] * p.v2[0]) / D, (p.v1[0] * x[1] - p.v1[1] * x[0]) / D]; };
  XG.figura('lp-silla-de-montar', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-2, -2], max: [2, 2], paso: 1, rot: () => 'x(0)', en: v => [P5.X(v.x), P5.Y(v.y)], de: (x, y) => [(x - P5.ox) / P5.u, (P5.oy - y) / P5.u] }],
    ok: (v, p) => Boolean(v.x || v.y) && paralelo([v.x, v.y], p.v2),
    sol: p => ({ x: p.v2[0], y: p.v2[1] }),
    texto: p => `$\\mathbf{x}(0)$ sobre la recta de $${vtex(p.v2)}$: $\\mathbf{x}(t) = c\\,e^{${p.l2}t}${vtex(p.v2)} \\to \\mathbf{0}$`,
    alto: () => 224,
    dib(v, K, p, f) {
      let h = LK.rejilla(K, P5, { sin: true });
      for (let i = -7; i <= 7; i += 2) for (let j = -4; j <= 4; j += 2) {
        const w = Av(p.A, [i, j]), n = Math.hypot(...w) || 1, a = [i + 0.7 * w[0] / n, j + 0.7 * w[1] / n];
        h += K.l(P5.X(i), P5.Y(j), P5.X(a[0]), P5.Y(a[1]), 'lm') + K.c(P5.X(a[0]), P5.Y(a[1]), 1.6, 'fk');
      }
      h += tarjeta(K, 50, 8, p.A, { h: 20, w: 24, et: "x' =" });
      h += K.f(f, recta(K, P5, p.v1, 'lf d') + recta(K, P5, p.v2, 'lo d'));
      const x = [Math.round(v.x), Math.round(v.y)];
      if (!x[0] && !x[1]) return h + K.c(P5.X(0), P5.Y(0), 5, 'fA');
      const [c1, c2] = ces(p, x), pts = [];
      for (let t = 0; t <= 3 * f + 1e-9; t += 0.03) {
        const q = [c1 * Math.exp(p.l1 * t) * p.v1[0] + c2 * Math.exp(p.l2 * t) * p.v2[0], c1 * Math.exp(p.l1 * t) * p.v1[1] + c2 * Math.exp(p.l2 * t) * p.v2[1]];
        if (!enCuadro(P5, q)) break;
        pts.push([P5.X(q[0]), P5.Y(q[1])]);
      }
      if (pts.length > 1) h += K.pl(pts, 'lo gr');
      const llega = paralelo(x, p.v2);
      h += K.c(P5.X(x[0]), P5.Y(x[1]), 5, 'fA');
      return h + K.f(f, K.t(330, 22, llega ? 'llega al origen ✓' : 'se escapa', `s ${llega ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\mathbf{x}(0) = (${v.x}, ${v.y})$, $\\mathbf{x}'(0) = ${vtex(Av(p.A, [v.x, v.y]))}$`,
    aviso: (v, p) => {
      if (!v.x && !v.y) return 'Desde el origen no hay trayectoria: se queda quieto. Busca otro punto que llegue a él.';
      return `${p.mira} Ese punto tiene parte en ${vtxt(p.v1)}, que crece como ${p.l1 === 1 ? 'eᵗ' : `e^(${p.l1}t)`}: la trayectoria se escapa.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ fórmula cerrada de xₖ = Aᵏx₀
  // x₀ = c₁v₁ + c₂v₂ ⇒ xₖ = c₁λ₁ᵏv₁ + c₂λ₂ᵏv₂. Lugares: c₁, c₂ y las dos coordenadas de xₖ para el k pedido.
  //   params { A, x0, v1, l1, v2, l2, k, metas, fichas, mira, trampas, ok }
  XG.rotula('lp-formula-cerrada', {
    slots: () => [{ x: 64, y: 112, w: 48, h: 34 }, { x: 206, y: 112, w: 48, h: 34 }, { x: 140, y: 166, w: 52, h: 34 }, { x: 222, y: 166, w: 52, h: 34 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 204,
    texto: p => `$c_1 = ${p.metas[0]}$, $c_2 = ${p.metas[1]}$ y $\\mathbf{x}_{${p.k}} = (${p.metas[2]}, ${p.metas[3]})$`.replace(/−/g, '-'),
    fondo(K, p, f) {
      let h = LK.mat(K, 30, 8, p.A, { et: 'A =', w: 24, h: 20 }) + LK.vec(K, 134, 8, p.x0, { et: 'x₀ =', w: 24, h: 20 });
      h += K.t(330, 24, `v₁ = ${vtxt(p.v1)}, λ₁ = ${sg(p.l1)}`, 's ta', 'end') + K.t(330, 44, `v₂ = ${vtxt(p.v2)}, λ₂ = ${sg(p.l2)}`, 's tg', 'end');
      h += K.t(2, 117, 'xₖ =', 'ta', 'start');
      h += K.t(94, 117, `· ${sg(p.l1)}ᵏ${vtxt(p.v1)} +`, 's ta', 'start') + K.t(236, 117, `· (${sg(p.l2)})ᵏ${vtxt(p.v2)}`, 's tg', 'start');
      h += K.t(104, 171, `x${sub(p.k)} = (`, 'ta', 'end') + K.t(181, 171, ',', 'ta') + K.t(252, 171, ')', 'ta', 'start');
      const xs = [p.x0]; for (let j = 0; j < p.k; j++) xs.push(Av(p.A, xs[j]));
      return h + K.f(f, K.t(170, 198, `paso a paso: ${xs.map(vtxt).join(' → ')}`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ en movimiento: el reparto paso a paso
  // Dos estaciones; cada tiro pide cuántos habrá en una de ellas tras n pasos (o a la larga, n = 0). Se fija el valor en
  // bloques de 50 y, al soltar, las barras se reparten paso a paso hasta el final.
  //   tiro { q, P (columnas: de 1, de 2), x0, i, n (0 = a la larga), nom }
  const reparte = (t, n) => { let x = t.x0.slice(); for (let j = 0; j < n; j++) x = Av(t.P, x); return x; };
  const fin = t => { if (t.n) return reparte(t, t.n); const T = t.x0[0] + t.x0[1], a = t.P[1][0], b = t.P[0][1]; return [T * b / (a + b), T * a / (a + b)]; };
  XG.tiros('lp-generaciones', {
    perilla: t => ({ et: `en ${t.nom[t.i]} (de 50 en 50)`, min: 0, max: (t.x0[0] + t.x0[1]) / 50, cara: v => v * 50, lee: v => String(v * 50) }),
    meta: t => Math.round(fin(t)[t.i] / 50), alto: 212, ms: 2000, pie: 'Fija cuántos habrá y suelta.',
    dib(t, v, K, p, f) {
      const T = t.x0[0] + t.x0[1], Y = 172, H = 120, alto = n => H * n / T, pasos = t.n || 10;
      let h = LK.mat(K, 30, 8, t.P.map(r => r.map(String)), { et: 'P =', w: 34, h: 18 }) + K.t(330, 22, t.n ? `después de ${t.n} pasos` : 'a la larga', 's tm', 'end');
      h += K.l(150, Y, 330, Y, 'lm');
      const g = v == null ? 0 : f * pasos, k = Math.floor(g), u = g - k, a = reparte(t, k), b = reparte(t, Math.min(pasos, k + 1)), x = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
      const col = (X, n, cls, nom) => K.r(X - 26, Y - alto(n), 52, alto(n), cls, 3) + K.t(X, Y + 18, nom, 's tm');
      h += col(200, x[0], 'fa', t.nom[0]) + col(286, x[1], 'fg', t.nom[1]);
      if (v != null) {
        const X = t.i ? 286 : 200, yv = Y - alto(v * 50);
        h += K.l(X - 36, yv, X + 36, yv, 'lf') + K.t(X - 40, yv + 4, String(v * 50), 's tf', 'end');
        if (f >= 1) { const ok = v === Math.round(fin(t)[t.i] / 50); h += K.t(90, 120, `quedan ${Math.round(x[t.i])}`, `s ${ok ? 'to' : 'tf'}`); }
        h += K.t(90, 100, t.n ? `paso ${Math.min(pasos, Math.round(g))}` : `paso ${Math.min(pasos, Math.round(g))} de muchos`, 's tm');
      } else h += K.t(90, 100, `al inicio: ${t.x0[0]} y ${t.x0[1]}`, 's tm');
      return h;
    },
    falla: (t, v) => `Quedan ${Math.round(fin(t)[t.i])} en ${t.nom[t.i]}, no ${v * 50}.`,
    cuenta: t => (t.n ? `$P^{${t.n}}\\mathbf{x}_0 = ${vtex(fin(t).map(n => Math.round(n)))}$` : `$\\text{a la larga } ${vtex(fin(t).map(n => Math.round(n)))}$`),
  });
})();
;
//#archivo js/games/lin-escena-32.js
// Álgebra Lineal · juegos de la lección lin-32 «Complemento ortogonal y bases ortonormales» (spec 2026-12-07-curso-algebra-lineal).
// W⊥ como lo que hace ángulo recto con todo W, (Fil A)⊥ = Nul A, coordenadas en una base ortogonal con productos punto y matrices
// ortogonales. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros), dibujados con LK y las piezas XPK.
(() => {
  const { F, ftxt, ftex, menos } = LK;
  const sg = n => menos(n);
  const pt = x => { const s = typeof x === "object" ? ftxt(x) : sg(x); return s.startsWith("−") ? `(${s})` : s; };   // factor con paréntesis si es negativo
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  // Trozo de la recta p + t·d que cabe en el cuadro del plano P (en unidades) → [[x, y], [x, y]] o null.
  function trozo(P, p, d) {
    let t0 = -1e9, t1 = 1e9;
    for (const [i, lo, hi] of [[0, P.x0, P.x1], [1, P.y0, P.y1]]) {
      if (Math.abs(d[i]) < 1e-12) { if (p[i] < lo || p[i] > hi) return null; continue; }
      const a = (lo - p[i]) / d[i], b = (hi - p[i]) / d[i];
      t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b));
    }
    return t1 > t0 ? [[p[0] + t0 * d[0], p[1] + t0 * d[1]], [p[0] + t1 * d[0], p[1] + t1 * d[1]]] : null;
  }
  const recta = (K, P, p, d, cls) => { const s = trozo(P, p, d); return s ? K.l(P.X(s[0][0]), P.Y(s[0][1]), P.X(s[1][0]), P.Y(s[1][1]), cls) : ''; };
  // Marca de ángulo recto en el punto O (píxeles) entre las direcciones a y b (en unidades del plano).
  const recto = (K, O, a, b, s = 9) => {
    const ua = [a[0] / Math.hypot(...a), -a[1] / Math.hypot(...a)], ub = [b[0] / Math.hypot(...b), -b[1] / Math.hypot(...b)];
    return K.pl([[O[0] + ua[0] * s, O[1] + ua[1] * s], [O[0] + (ua[0] + ub[0]) * s, O[1] + (ua[1] + ub[1]) * s], [O[0] + ub[0] * s, O[1] + ub[1] * s]], 'lm');
  };
  const par = b => (b < 0 ? `(${b})` : `${b}`);
  // c₁u₁ + c₂u₂ en TeX, con los signos en su sitio.
  const comb = (c1, c2) => `${c1}\\mathbf{u}_1 ${c2 < 0 ? '-' : '+'} ${Math.abs(c2)}\\mathbf{u}_2`;
  const vtex = v => `(${v.map(x => (typeof x === 'object' ? ftex(x) : x)).join(', ')})`;
  const vtxt = v => `(${v.map(x => (typeof x === 'object' ? ftxt(x) : sg(x))).join(', ')})`;

  // ------------------------------------------------------------------- W⊥ de una recta del plano: un vector a 90°
  // W = gen{w} es una recta por el origen; se arrastra la punta de v hasta que v sea ortogonal a W (y no sea el cero).
  //   v { x, y }   params { w: [a, b], ini: [x, y], sol: [x, y] (ortogonal a w) }
  const PR = LK.plano({ x0: -6, x1: 6, y0: -4, y1: 4 }, 170, 122, 22);
  XG.figura('lw-recta-perpendicular', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-6, -4], max: [6, 4], paso: 1, rot: () => 'v', en: v => [PR.X(v.x), PR.Y(v.y)], de: (x, y) => [(x - PR.ox) / PR.u, (PR.oy - y) / PR.u] }],
    ok: (v, p) => (v.x || v.y) && dot([v.x, v.y], p.w) === 0,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$\\mathbf{v} = ${vtex(p.sol)}$ (o cualquier múltiplo no nulo)`,
    alto: () => 244, pie: 'Arrastra la punta de v.',
    dib(v, K, p, f) {
      const w = p.w, d = dot([v.x, v.y], w), O = [PR.X(0), PR.Y(0)];
      let h = LK.rejilla(K, PR) + recta(K, PR, [0, 0], w, 'lg gr') + K.t(8, 16, `W = gen{w},  w = ${vtxt(w)}`, 's tg', 'start')
        + LK.flecha(K, O[0], O[1], PR.X(w[0]), PR.Y(w[1]), 'lg', 'w', { lado: -1 });
      if (v.x || v.y) h += LK.flecha(K, O[0], O[1], PR.X(v.x), PR.Y(v.y), 'la', 'v');
      const perp = [-w[1], w[0]];
      return h + K.f(f, recta(K, PR, [0, 0], perp, 'lo d') + K.t(332, 16, `W⊥: la recta a 90°`, 's to', 'end')
        + (v.x || v.y ? K.t(170, 236, `v·w = ${pt(w[0])}·${pt(v.x)} + ${pt(w[1])}·${pt(v.y)} = ${sg(d)}`, `s ${d === 0 ? 'to' : 'tf'}`) : '')
        + (d === 0 && (v.x || v.y) ? recto(K, O, w, [v.x, v.y]) : ''));
    },
    lee: (v, p) => `$\\mathbf{v}\\cdot\\mathbf{w} = ${p.w[0]} \\cdot ${par(v.x)} + ${par(p.w[1])} \\cdot ${par(v.y)} =${dot([v.x, v.y], p.w)}$`,
    aviso: (v, p) => (!v.x && !v.y ? 'El vector cero es ortogonal a todo, pero no muestra la recta W⊥: sepáralo del origen.'
      : v.x * p.w[1] - v.y * p.w[0] === 0 ? 'Ese vector está dentro de W: es paralelo a w, no perpendicular.'
        : `El producto punto da ${sg(dot([v.x, v.y], p.w))}, no cero: v todavía no forma ángulo recto con w.`),
    bien: () => 'v·w = 0: v está en W⊥, la recta perpendicular a W. Todos sus múltiplos también.',
  });

  // ----------------------------------------------------------------------------------------- (Fil A)⊥ = Nul A
  // A es 2×3 de rango 2 (la última columna es libre); n = (n₁, n₂, 1) tiene que hacer cero el producto con cada fila.
  //   params { A, extra: [fichas que sobran] }
  const nul = p => LK.nulo(p.A)[0];
  XG.rotula('lw-nulo-filas', {
    slots: () => [{ x: 236, y: 52, w: 52, h: 36 }, { x: 236, y: 96, w: 52, h: 36 }, { x: 298, y: 190, w: 52, h: 34 }],
    fichas: p => [...nul(p).slice(0, 2).map(ftxt), String(3 - LK.rango(p.A)), ...p.extra],
    metas: p => [...nul(p).slice(0, 2).map(ftxt), String(3 - LK.rango(p.A))],
    texto: p => `$\\mathbf{n} = ${vtex(nul(p))}$; $\\dim (\\operatorname{Fil} A)^{\\perp} = ${3 - LK.rango(p.A)}$`,
    alto: () => 214,
    fondo(K, p, f) {
      const n = nul(p);
      let h = LK.mat(K, 52, 46, p.A, { et: 'A =', fila: i => (f > 0.5 ? (i ? 'fhg' : 'fh') : '') })
        + K.t(8, 22, 'filas de A', 's tm', 'start') + K.t(200, 22, 'n, ortogonal a cada fila', 's tm', 'start');
      h += K.pl([[214, 30], [208, 30], [208, 162], [214, 162]], 'lk-cb') + K.pl([[258, 30], [264, 30], [264, 162], [258, 162]], 'lk-cb')
        + K.t(236, 145, '1', '') + K.t(198, 101, 'n =', 'tm', 'end');
      h += K.t(268, 195, 'dim (Fil A)⊥ =', 's tm', 'end');
      return h + K.f(f, p.A.map((r, i) => K.t(8, 136 + i * 20, `fila ${i + 1} · n = ${r.map((a, j) => `${pt(a)}·${pt(n[j])}`).join(' + ')} = 0`, `s ${i ? 'tg' : 'ta'}`, 'start')).join(''));
    },
    aviso: (q, p) => {
      const m = [...nul(p).slice(0, 2).map(ftxt), String(3 - LK.rango(p.A))], i = m.findIndex((x, k) => q[k][0] !== x);
      if (i === 2) return 'Cuenta las variables libres: la dimensión de Nul A es 3 menos el rango de A.';
      if (q[i][0] === ftxt(LK.F.neg(nul(p)[i]))) return 'Ese número tiene el signo cambiado: revisa el producto con cada fila.';
      return 'Con ese número algún producto fila · n no da cero: n tiene que ser ortogonal a las dos filas.';
    },
    bien: () => 'n es ortogonal a cada fila, luego a todo Fil A: el complemento ortogonal de Fil A es Nul A.',
  });

  // -------------------------------------------------- coordenadas en una base ortogonal: cada una es una sombra aparte
  // Base ortogonal {u₁, u₂}; se arrastra el punto c₁u₁ + c₂u₂ por su rejilla oblicua hasta y.
  //   v { c1, c2 }   params { u1, u2, c: [c₁, c₂], ini: [c₁, c₂], r1: [min, max], r2: [min, max], B, px }
  const PO = p => LK.plano(p.B, 170, 16 + p.B.y1 * p.px, p.px);
  const yv = p => [p.c[0] * p.u1[0] + p.c[1] * p.u2[0], p.c[0] * p.u1[1] + p.c[1] * p.u2[1]];
  XG.figura('lw-coordenadas-ortogonales', {
    ini: p => ({ c1: p.ini[0], c2: p.ini[1] }),
    manijas: p => [{ k: ['c1', 'c2'], min: [p.r1[0], p.r2[0]], max: [p.r1[1], p.r2[1]], paso: 1,
      en: v => { const P = PO(p); return [P.X(v.c1 * p.u1[0] + v.c2 * p.u2[0]), P.Y(v.c1 * p.u1[1] + v.c2 * p.u2[1])]; },
      de: (x, y) => { const P = PO(p), q = [(x - P.ox) / P.u, (P.oy - y) / P.u]; return [dot(q, p.u1) / dot(p.u1, p.u1), dot(q, p.u2) / dot(p.u2, p.u2)]; } }],
    ok: (v, p) => v.c1 === p.c[0] && v.c2 === p.c[1],
    sol: p => ({ c1: p.c[0], c2: p.c[1] }),
    texto: p => `$c_1 = ${p.c[0]}$ y $c_2 = ${p.c[1]}$: $\\mathbf{y} = ${comb(p.c[0], p.c[1])}$`,
    alto: p => 16 + (p.B.y1 - p.B.y0) * p.px + 40,
    pie: 'Arrastra el punto por la rejilla de la base.',
    dib(v, K, p, f) {
      const P = PO(p), Y = yv(p), O = [P.X(0), P.Y(0)], H = 16 + (P.y1 - P.y0) * P.u;
      let h = LK.rejilla(K, P, { sin: true });
      for (let k = p.r1[0]; k <= p.r1[1]; k++) h += recta(K, P, [k * p.u1[0], k * p.u1[1]], p.u2, 'lm d');
      for (let k = p.r2[0]; k <= p.r2[1]; k++) h += recta(K, P, [k * p.u2[0], k * p.u2[1]], p.u1, 'lm d');
      h += LK.flecha(K, O[0], O[1], P.X(p.u1[0]), P.Y(p.u1[1]), 'lg', 'u₁') + LK.flecha(K, O[0], O[1], P.X(p.u2[0]), P.Y(p.u2[1]), 'lo', 'u₂', { lado: -1 })
        + K.c(P.X(Y[0]), P.Y(Y[1]), 6, 'fF') + K.t(P.X(Y[0]) + 10, P.Y(Y[1]) - 8, 'y', 'tf', 'start');
      const q = [v.c1 * p.u1[0] + v.c2 * p.u2[0], v.c1 * p.u1[1] + v.c2 * p.u2[1]];
      if (q[0] || q[1]) h += LK.flecha(K, O[0], O[1], P.X(q[0]), P.Y(q[1]), 'la');
      const s1 = [p.c[0] * p.u1[0], p.c[0] * p.u1[1]], s2 = [p.c[1] * p.u2[0], p.c[1] * p.u2[1]];
      const d1 = dot(Y, p.u1), d2 = dot(Y, p.u2), n1 = dot(p.u1, p.u1), n2 = dot(p.u2, p.u2);
      return h + K.f(f, recta(K, P, [0, 0], p.u1, 'lg') + recta(K, P, [0, 0], p.u2, 'lo')
        + K.l(P.X(Y[0]), P.Y(Y[1]), P.X(s1[0]), P.Y(s1[1]), 'lg d') + K.l(P.X(Y[0]), P.Y(Y[1]), P.X(s2[0]), P.Y(s2[1]), 'lo d')
        + K.c(P.X(s1[0]), P.Y(s1[1]), 4, 'fG') + K.c(P.X(s2[0]), P.Y(s2[1]), 4, 'fO')
        + K.t(8, H + 4, `c₁ = y·u₁ / u₁·u₁ = ${sg(d1)}/${n1} = ${ftxt(F(d1, n1))}`, 's tg', 'start')
        + K.t(8, H + 22, `c₂ = y·u₂ / u₂·u₂ = ${sg(d2)}/${n2} = ${ftxt(F(d2, n2))}`, 's to', 'start'));
    },
    lee: (v, p) => `$${comb(v.c1, v.c2)} = ${vtex([v.c1 * p.u1[0] + v.c2 * p.u2[0], v.c1 * p.u1[1] + v.c2 * p.u2[1]])}$`,
    aviso: (v, p) => (v.c1 === p.c[1] && v.c2 === p.c[0] ? 'Cambiaste el orden: la coordenada de u₁ es la sombra de y sobre u₁, y la de u₂, sobre u₂.'
      : v.c1 === p.c[0] ? 'c₁ ya está bien; ahora c₂ = y·u₂ / u₂·u₂.' : v.c2 === p.c[1] ? 'c₂ ya está bien; ahora c₁ = y·u₁ / u₁·u₁.'
        : 'La punta no cae en y. En una base ortogonal cada coordenada sale sola: c₁ = y·u₁ / u₁·u₁.'),
    bien: () => 'Base ortogonal: cada coordenada es un producto punto dividido, sin resolver ningún sistema.',
  });

  // ----------------------------------------------------------------------- normalizar: dividir entre la norma
  // u en ℝ³ con norma entera; se arrastran ‖u‖ y las tres componentes de q = u / ‖u‖.  params { u, extra }
  const nrm = u => Math.round(Math.sqrt(dot(u, u)));
  XG.rotula('lw-normaliza', {
    slots: () => [{ x: 296, y: 30, w: 56, h: 34 }, { x: 290, y: 88, w: 56, h: 34 }, { x: 290, y: 130, w: 56, h: 34 }, { x: 290, y: 172, w: 56, h: 34 }],
    fichas: p => [String(nrm(p.u)), ...p.u.map(x => ftxt(F(x, nrm(p.u)))), ...p.extra],
    metas: p => [String(nrm(p.u)), ...p.u.map(x => ftxt(F(x, nrm(p.u))))],
    texto: p => `$\\|\\mathbf{u}\\| = ${nrm(p.u)}$ y $\\mathbf{q} = ${vtex(p.u.map(x => F(x, nrm(p.u))))}$`,
    alto: () => 200,
    fondo(K, p, f) {
      const n = nrm(p.u), q = p.u.map(x => x / n), e = Math.max(...p.u.map(Math.abs)), C = LK.p3({ cx: 92, cy: 128, u: 66 / e, az: 35, el: 22 });
      let h = LK.ejes3(K, C, e + 0.6) + LK.flecha3(K, C, [0, 0, 0], p.u, 'la', 'u')
        + K.t(8, 18, `u = ${vtxt(p.u)}`, 's ta', 'start') + K.t(262, 35, '‖u‖ =', 'tm', 'end') + K.t(256, 135, 'q =', 'tm', 'end')
        + K.pl([[268, 66], [262, 66], [262, 194], [268, 194]], 'lk-cb') + K.pl([[312, 66], [318, 66], [318, 194], [312, 194]], 'lk-cb');
      const O = C.P([0, 0, 0]);
      return h + K.f(f, `<circle class="xl ls d" cx="${XPK.n(O[0])}" cy="${XPK.n(O[1])}" r="${XPK.n(C.u)}"/>` + LK.flecha3(K, C, [0, 0, 0], q, 'lo gr', 'q', { lado: -1 })
        + K.t(8, 194, `‖q‖ = 1`, 's to', 'start'));
    },
    aviso: (q, p) => {
      const n = nrm(p.u), m = [String(n), ...p.u.map(x => ftxt(F(x, n)))], i = m.findIndex((x, k) => q[k][0] !== x), g = q[i][0];
      if (i === 0) return g === String(n * n) ? 'Esa es la suma de los cuadrados: la norma es su raíz cuadrada.' : 'La norma es la raíz de la suma de los cuadrados de las componentes.';
      if (g === ftxt(F(p.u[i - 1], n * n))) return 'Dividiste entre ‖u‖²: para normalizar se divide entre ‖u‖.';
      return 'Cada componente de q es la misma de u dividida entre la norma ‖u‖.';
    },
    bien: () => 'q apunta como u y mide 1: es un vector unitario, listo para una base ortonormal.',
  });

  // ------------------------------------------------------------------ matriz ortogonal: la segunda columna
  // Q tiene columnas q₁ (dada) y q₂ (se arrastra, en pasos de 1/den). Q es ortogonal si QᵀQ = I.
  //   v { a, b } (q₂ = (a, b)/den)   params { q1: [a, b], den, ini: [a, b], sol: [a, b] }
  const QU = 15.2, QO = [170, 114];
  XG.figura('lw-columna-ortogonal', {
    ini: p => ({ a: p.ini[0], b: p.ini[1] }),
    manijas: p => [{ k: ['a', 'b'], min: [-p.den, -p.den], max: [p.den, p.den], paso: 1, rot: () => 'q₂', en: v => [QO[0] + v.a * QU * 5 / p.den, QO[1] - v.b * QU * 5 / p.den],
      de: (x, y) => [(x - QO[0]) / QU / 5 * p.den, (QO[1] - y) / QU / 5 * p.den] }],
    ok: (v, p) => dot([v.a, v.b], p.q1) === 0 && v.a * v.a + v.b * v.b === p.den * p.den,
    sol: p => ({ a: p.sol[0], b: p.sol[1] }),
    texto: p => `$\\mathbf{q}_2 = ${vtex(p.sol.map(x => F(x, p.den)))}$`,
    alto: () => 290, pie: 'Arrastra la punta de q₂.',
    dib(v, K, p, f) {
      const s = QU * 5 / p.den, X = a => QO[0] + a * s, Yp = b => QO[1] - b * s, R = QU * 5;
      let h = `<circle class="xl ls" cx="${QO[0]}" cy="${QO[1]}" r="${R}"/>` + K.l(QO[0] - R - 10, QO[1], QO[0] + R + 10, QO[1], 'lm') + K.l(QO[0], QO[1] - R - 10, QO[0], QO[1] + R + 10, 'lm')
        + K.t(QO[0] + R + 4, QO[1] - 6, '1', 's tm', 'start') + K.t(8, 18, 'circunferencia de radio 1', 's tm', 'start');
      h += LK.flecha(K, QO[0], QO[1], X(p.q1[0]), Yp(p.q1[1]), 'lg', 'q₁');
      if (v.a || v.b) h += LK.flecha(K, QO[0], QO[1], X(v.a), Yp(v.b), 'la');
      const Q = [[F(p.q1[0], p.den), F(v.a, p.den)], [F(p.q1[1], p.den), F(v.b, p.den)]], QtQ = LK.mul(LK.T(Q), Q), id = QtQ.every((r, i) => r.every((x, j) => LK.F.eq(x, i === j ? 1 : 0)));
      h += LK.mat(K, 48, 232, Q, { et: 'Q =', col: j => (j ? 'fh' : 'fhg') });
      return h + K.f(f, K.p([[X(0), Yp(0)], [X(p.q1[0]), Yp(p.q1[1])], [X(p.q1[0] + v.a), Yp(p.q1[1] + v.b)], [X(v.a), Yp(v.b)]], id ? 'fo' : 'ff')
        + LK.mat(K, 226, 232, QtQ, { et: 'QᵀQ =', cls: () => (id ? 'to' : 'tf') }));
    },
    lee: (v, p) => `$\\mathbf{q}_1\\cdot\\mathbf{q}_2 = ${ftex(F(dot([v.a, v.b], p.q1), p.den * p.den))}$ y $\\|\\mathbf{q}_2\\|^2 = ${ftex(F(v.a * v.a + v.b * v.b, p.den * p.den))}$`,
    aviso: (v, p) => {
      const pe = dot([v.a, v.b], p.q1) === 0, un = v.a * v.a + v.b * v.b === p.den * p.den;
      return !v.a && !v.b ? 'q₂ no puede ser el cero: una columna de Q tiene que medir 1.' : pe ? 'Es perpendicular a q₁, pero no mide 1: en QᵀQ la diagonal no da 1.'
        : un ? 'Mide 1, pero no es perpendicular a q₁: QᵀQ tiene algo fuera de la diagonal.' : 'q₂ ni mide 1 ni es perpendicular a q₁.';
    },
    bien: () => 'Columnas unitarias y perpendiculares: QᵀQ = I. El cuadrado unidad sigue siendo un cuadrado del mismo tamaño.',
  });

  // ------------------------------------------------------------------ el complemento de una recta de ℝ³ es un plano
  // W = gen{d} con d = (1, d₂, d₃); W⊥: x + a·y + b·z = 0. Se arrastran a, b y la dimensión de W⊥.  params { d, extra }
  XG.rotula('lw-plano-complemento', {
    slots: () => [{ x: 292, y: 70, w: 56, h: 36 }, { x: 292, y: 116, w: 56, h: 36 }, { x: 292, y: 168, w: 56, h: 36 }],
    fichas: p => [ftxt(p.d[1]), ftxt(p.d[2]), '2', ...p.extra],
    metas: p => [ftxt(p.d[1]), ftxt(p.d[2]), '2'],
    texto: p => `$W^{\\perp}: x ${p.d[1] < 0 ? '-' : '+'} ${Math.abs(p.d[1])}y ${p.d[2] < 0 ? '-' : '+'} ${Math.abs(p.d[2])}z = 0$, de dimensión 2`,
    alto: () => 214,
    fondo(K, p, f) {
      const e = Math.max(...p.d.map(Math.abs)), C = LK.p3({ cx: 92, cy: 118, u: 52 / e, az: 35, el: 22 }), [b1, b2] = LK.num(LK.gs(LK.nulo([p.d])));
      const g = v => { const n = Math.hypot(...v); return v.map(x => x / n * e * 0.9); };
      let h = K.t(8, 18, `W = gen{d},  d = ${vtxt(p.d)}`, 's ta', 'start') + K.t(196, 40, 'W⊥:  x + a·y + b·z = 0', 's tm', 'start')
        + K.t(258, 75, 'a =', 'tm', 'end') + K.t(258, 121, 'b =', 'tm', 'end') + K.t(258, 173, 'dim W⊥ =', 'tm', 'end')
        + K.f(f, LK.plano3(K, C, g(b1), g(b2), [0, 0, 0], 'fo', 1))
        + LK.ejes3(K, C, e + 0.5) + LK.recta3(K, C, [0, 0, 0], p.d, -1.2, 1.2, 'la gr') + LK.flecha3(K, C, [0, 0, 0], p.d, 'la', 'd');
      return h + K.f(f, K.t(8, 206, 'el plano W⊥ hace 90° con la recta W', 's to', 'start'));
    },
    aviso: (q, p) => {
      const m = [ftxt(p.d[1]), ftxt(p.d[2]), '2'], i = m.findIndex((x, k) => q[k][0] !== x);
      if (i === 2) return q[2][0] === '1' ? 'Uno es la dimensión de W, la recta. El complemento ocupa lo que queda de ℝ³: 3 − 1.' : 'En ℝ³, dim W + dim W⊥ = 3, y W es una recta.';
      return 'W⊥ son los x con d·x = 0: los coeficientes del plano son las componentes de d.';
    },
    bien: () => 'W⊥ = {x : d·x = 0}: el plano que tiene a d como vector normal. dim W + dim W⊥ = 1 + 2 = 3.',
  });

  // ------------------------------------------------- en movimiento: un robot recorre la coordenada c sobre u
  // tiro { q, u, y, u2 }: c = y·u / u·u (entero). Al soltar, el robot avanza c veces u y cae la sombra de y.
  const PT = LK.plano({ x0: -8, x1: 8, y0: -3, y1: 7 }, 170, 140, 18);
  const coef = t => dot(t.y, t.u) / dot(t.u, t.u);
  XG.tiros('lw-lanza-coordenada', {
    perilla: () => ({ et: 'c: cuántas veces u avanza el robot', min: 0, max: 6, cara: v => v, lee: v => `c = ${v}` }),
    meta: t => coef(t), alto: 196, ms: 1600, pie: 'Fija la coordenada c y suelta.',
    dib(t, v, K, p, f) {
      const O = [PT.X(0), PT.Y(0)];
      let h = LK.rejilla(K, PT, { sin: true }) + recta(K, PT, [0, 0], t.u, 'lg') + recta(K, PT, [0, 0], t.u2, 'lo d');
      for (let k = 1; k <= 6; k++) { const q = [PT.X(k * t.u[0]), PT.Y(k * t.u[1])]; if (q[0] > 4 && q[0] < 336 && q[1] > 4 && q[1] < 192) h += K.c(q[0], q[1], 2.5, 'fG') + K.t(q[0] + 2, q[1] + 15, k, 's tm'); }
      h += LK.flecha(K, O[0], O[1], PT.X(t.u[0]), PT.Y(t.u[1]), 'lg', 'u') + K.c(PT.X(t.y[0]), PT.Y(t.y[1]), 6, 'fF') + K.t(PT.X(t.y[0]) + 10, PT.Y(t.y[1]) - 8, 'y', 'tf', 'start');
      if (v == null) return h;
      const g = Math.min(1, f * 1.4), R = [v * t.u[0] * g, v * t.u[1] * g], c = coef(t), S = [c * t.u[0], c * t.u[1]], bien = v === c;
      h += K.c(PT.X(R[0]), PT.Y(R[1]), 7, f >= 1 ? (bien ? 'fO' : 'fF') : 'fAi');
      return h + K.f(f * 3 - 2, K.l(PT.X(t.y[0]), PT.Y(t.y[1]), PT.X(S[0]), PT.Y(S[1]), 'lf d') + K.c(PT.X(S[0]), PT.Y(S[1]), 4, 'fF')
        + K.t(332, 16, `sombra de y: c = ${c}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => (v > coef(t) ? `Con c = ${v} el robot se pasa de la sombra de y sobre la recta de u.` : `Con c = ${v} el robot se queda antes de la sombra de y.`),
    cuenta: t => `$c = \\tfrac{\\mathbf{y}\\cdot\\mathbf{u}}{\\mathbf{u}\\cdot\\mathbf{u}} = \\tfrac{${dot(t.y, t.u)}}{${dot(t.u, t.u)}} = ${coef(t)}$`,
  });
})();
;
//#archivo js/games/lin-escena-33.js
// Álgebra Lineal · juegos de la lección lin-33 «Proyección y Gram-Schmidt» (spec 2026-12-07-curso-algebra-lineal). La proyección
// como la sombra que cae a 90° sobre una recta o un plano, y = ŷ + z, el punto más cercano, Gram-Schmidt quitando la sombra paso a
// paso y la idea de A = QR. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros), dibujados con LK y las piezas XPK.
(() => {
  const { F, ftxt, ftex, menos } = LK;
  const sg = n => menos(n);
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const Fd = (a, b) => ftxt(F(a, b));
  // Ecuación n·x = 0 en texto: (2, −1, 2) → «2x − y + 2z = 0».
  const eq3 = n => {
    let s = '';
    n.forEach((a, i) => { if (!a) return; const t = `${Math.abs(a) === 1 ? '' : Math.abs(a)}${'xyz'[i]}`; s += s ? ` ${a < 0 ? '−' : '+'} ${t}` : `${a < 0 ? '−' : ''}${t}`; });
    return `${s} = 0`;
  };
  const vtxt = v => `(${v.map(x => (typeof x === 'object' ? ftxt(x) : sg(x))).join(', ')})`;
  const vtex = v => `(${v.map(x => (typeof x === 'object' ? ftex(x) : x)).join(', ')})`;
  const recta = (K, P, p, d, cls) => {
    let t0 = -1e9, t1 = 1e9;
    for (const [i, lo, hi] of [[0, P.x0, P.x1], [1, P.y0, P.y1]]) {
      if (Math.abs(d[i]) < 1e-12) { if (p[i] < lo || p[i] > hi) return ''; continue; }
      const a = (lo - p[i]) / d[i], b = (hi - p[i]) / d[i];
      t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b));
    }
    return t1 > t0 ? K.l(P.X(p[0] + t0 * d[0]), P.Y(p[1] + t0 * d[1]), P.X(p[0] + t1 * d[0]), P.Y(p[1] + t1 * d[1]), cls) : '';
  };
  const recto = (K, O, a, b, s = 9) => {
    const ua = [a[0] / Math.hypot(...a), -a[1] / Math.hypot(...a)], ub = [b[0] / Math.hypot(...b), -b[1] / Math.hypot(...b)];
    return K.pl([[O[0] + ua[0] * s, O[1] + ua[1] * s], [O[0] + (ua[0] + ub[0]) * s, O[1] + (ua[1] + ub[1]) * s], [O[0] + ub[0] * s, O[1] + ub[1] * s]], 'lm');
  };
  // Plano centrado en el lienzo: B = { x0, x1, y0, y1 } y px píxeles por unidad.
  const PL = p => LK.plano(p.B, 170 - (p.B.x0 + p.B.x1) / 2 * p.px, 24 + p.B.y1 * p.px, p.px);
  const altoPL = p => 24 + (p.B.y1 - p.B.y0) * p.px + 34;

  // ---------------------------------------------------------------- la sombra de y sobre una recta: el punto más cercano
  // Se desliza un punto t·u sobre la recta (t en medios) hasta el pie de la perpendicular desde y.
  //   v { k } (t = k/2)   params { u, y, ini, kmin, kmax, B, px }
  const tSol = p => 2 * dot(p.y, p.u) / dot(p.u, p.u);
  XG.figura('lw-sombra-recta', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: p.kmin, max: p.kmax, paso: 1, en: v => { const P = PL(p); return [P.X(v.k / 2 * p.u[0]), P.Y(v.k / 2 * p.u[1])]; },
      de: (x, y) => { const P = PL(p), q = [(x - P.ox) / P.u, (P.oy - y) / P.u]; return 2 * dot(q, p.u) / dot(p.u, p.u); } }],
    ok: (v, p) => v.k === tSol(p),
    sol: p => ({ k: tSol(p) }),
    texto: p => `$\\hat{\\mathbf{y}} = ${tSol(p) / 2}\\,\\mathbf{u} = ${vtex(p.u.map(x => x * tSol(p) / 2))}$`,
    alto: altoPL, pie: 'Desliza el punto por la recta.',
    dib(v, K, p, f) {
      const P = PL(p), O = [P.X(0), P.Y(0)], t = v.k / 2, Q = p.u.map(x => x * t), ts = tSol(p) / 2, S = p.u.map(x => x * ts), z = [p.y[0] - S[0], p.y[1] - S[1]];
      let h = LK.rejilla(K, P) + recta(K, P, [0, 0], p.u, 'lg gr') + LK.flecha(K, O[0], O[1], P.X(p.u[0]), P.Y(p.u[1]), 'lg', 'u', { lado: -1 })
        + LK.flecha(K, O[0], O[1], P.X(p.y[0]), P.Y(p.y[1]), 'lf', 'y') + K.l(P.X(p.y[0]), P.Y(p.y[1]), P.X(Q[0]), P.Y(Q[1]), 'la d');
      const H = altoPL(p);
      return h + K.f(f, LK.flecha(K, P.X(S[0]), P.Y(S[1]), P.X(p.y[0]), P.Y(p.y[1]), 'lo gr') + K.t((P.X(S[0]) + P.X(p.y[0])) / 2 + 10, (P.Y(S[1]) + P.Y(p.y[1])) / 2, 'z', 'to', 'start')
        + recto(K, [P.X(S[0]), P.Y(S[1])], p.u, z) + K.c(P.X(S[0]), P.Y(S[1]), 5, 'fO')
        + K.t(8, H - 10, `ŷ = (y·u / u·u) u = ${dot(p.y, p.u)}/${dot(p.u, p.u)} · u = ${vtxt(S)}`, 's to', 'start'));
    },
    lee: (v, p) => `$t = ${ftex(F(v.k, 2))}$: $(\\mathbf{y} - t\\mathbf{u})\\cdot\\mathbf{u} = ${ftex(F(2 * dot(p.y, p.u) - v.k * dot(p.u, p.u), 2))}$`,
    aviso: (v, p) => (v.k === 0 ? 'El origen no es la sombra de y: desde y hasta el origen el segmento no cae a 90° sobre la recta.'
      : `El segmento de y a tu punto no forma ángulo recto con la recta: hay un punto más cercano ${v.k < tSol(p) ? 'más adelante' : 'más atrás'}.`),
    bien: () => 'El segmento cae a 90°: ese pie es la proyección ŷ, el punto de la recta más cercano a y.',
  });

  // ------------------------------------------------------- la sombra sobre un plano de ℝ³: dos coeficientes, uno por eje
  // W = gen{u₁, u₂} con u₁ ⊥ u₂; se eligen c₁ y c₂ con dos reglas hasta que c₁u₁ + c₂u₂ sea la proyección ŷ.
  //   v { c1, c2 }   params { u1, u2, y, ini: [c1, c2], r: [min, max] }
  const cs = p => [dot(p.y, p.u1) / dot(p.u1, p.u1), dot(p.y, p.u2) / dot(p.u2, p.u2)];
  const yh = (p, c) => p.u1.map((x, i) => c[0] * x + c[1] * p.u2[i]);
  XG.figura('lw-sombra-plano', {
    ini: p => ({ c1: p.ini[0], c2: p.ini[1] }),
    manijas: p => [{ k: 'c1', min: p.r[0], max: p.r[1], paso: 1, et: 'c₁, cuánto de u₁' }, { k: 'c2', min: p.r[0], max: p.r[1], paso: 1, et: 'c₂, cuánto de u₂' }],
    ok: (v, p) => v.c1 === cs(p)[0] && v.c2 === cs(p)[1],
    sol: p => ({ c1: cs(p)[0], c2: cs(p)[1] }),
    texto: p => `$\\hat{\\mathbf{y}} = ${cs(p)[0]}\\mathbf{u}_1 + ${cs(p)[1]}\\mathbf{u}_2 = ${vtex(yh(p, cs(p)))}$`,
    alto: () => 300,
    dib(v, K, p, f) {
      const e = Math.max(...[...p.y, ...yh(p, cs(p))].map(Math.abs)), C0 = LK.p3({ cx: 130, cy: 110, u: 105 / e, az: 25, el: 40 });
      // Se mira desde la base propia del plano (u₁/‖u₁‖, u₂/‖u₂‖, normal): W queda como piso y z se ve en vertical.
      const nr = a => { const m = Math.hypot(...a); return a.map(x => x / m); }, E1 = nr(p.u1), E2 = nr(p.u2);
      const E3 = nr([E1[1] * E2[2] - E1[2] * E2[1], E1[2] * E2[0] - E1[0] * E2[2], E1[0] * E2[1] - E1[1] * E2[0]]);
      const sz = dot(p.y, E3) < 0 ? -1 : 1, C = { ...C0, P: a => C0.P([dot(a, E1), dot(a, E2), sz * dot(a, E3)]) };
      const c = [v.c1, v.c2], Q = yh(p, c), S = yh(p, cs(p)), sc = (a, k) => a.map(x => x * k);
      const [k1, k2] = cs(p), lo = [Math.min(0, k1) - 0.7, Math.min(0, k2) - 0.7], hi = [Math.max(0, k1) + 0.7, Math.max(0, k2) + 0.7];
      const esq = (s1, s2) => C.P(yh(p, [s1, s2]));
      let h = K.p([esq(lo[0], lo[1]), esq(hi[0], lo[1]), esq(hi[0], hi[1]), esq(lo[0], hi[1])], 'fh')
        + LK.flecha3(K, C, [0, 0, 0], p.u1, 'lg', 'u₁') + LK.flecha3(K, C, [0, 0, 0], p.u2, 'lo', 'u₂')
        + LK.flecha3(K, C, [0, 0, 0], p.y, 'lf', 'y') + K.t(8, 18, `y = ${vtxt(p.y)}`, 's tf', 'start') + K.t(332, 18, 'W = gen{u₁, u₂}', 's tm', 'end');
      if (Q.some(x => x)) h += LK.flecha3(K, C, [0, 0, 0], Q, 'la');
      const a = C.P(p.y), b = C.P(Q), s = C.P(S);
      h += K.l(a[0], a[1], b[0], b[1], 'la d') + K.c(b[0], b[1], 4, 'fAi');
      return h + K.f(f, K.l(a[0], a[1], s[0], s[1], 'lo gr') + K.c(s[0], s[1], 5, 'fO')
        + K.t(8, 196, `ŷ = ${cs(p)[0]}u₁ + ${cs(p)[1]}u₂ = ${vtxt(S)}`, 's to', 'start') + K.t(332, 196, `z = y − ŷ = ${vtxt(p.y.map((x, i) => x - S[i]))}`, 's to', 'end'));
    },
    lee: (v, p) => `$${v.c1}\\mathbf{u}_1 + (${v.c2})\\mathbf{u}_2 = ${vtex(yh(p, [v.c1, v.c2]))}$`,
    aviso: (v, p) => {
      const [a, b] = cs(p);
      if (v.c1 === b && v.c2 === a && a !== b) return 'Cambiaste los coeficientes: el de u₁ es y·u₁ / u₁·u₁.';
      if (v.c1 === a) return 'c₁ ya está bien; c₂ es y·u₂ / u₂·u₂.';
      if (v.c2 === b) return 'c₂ ya está bien; c₁ es y·u₁ / u₁·u₁.';
      if (v.c1 === dot(p.y, p.u1) || v.c2 === dot(p.y, p.u2)) return 'Falta dividir el producto punto entre la norma al cuadrado del vector de la base.';
      return 'Ese punto del plano no es el más cercano a y: como u₁ ⊥ u₂, cada coeficiente sale de su propia sombra.';
    },
    bien: () => 'y = ŷ + z: ŷ está en el plano y z es perpendicular a él. Ningún punto del plano está más cerca de y.',
  });

  // ------------------------------------------------------- Gram-Schmidt en el plano: a v₂ se le quita su sombra sobre v₁
  // Se arrastra la punta de w₂ (empieza en v₂) hasta w₂ = v₂ − (v₂·v₁ / v₁·v₁) v₁.  v { x, y }   params { v1, v2, ini, B, px }
  const w2 = p => { const c = F(dot(p.v2, p.v1), dot(p.v1, p.v1)); return p.v2.map((x, i) => LK.F.val(LK.F.sub(x, LK.F.mul(c, p.v1[i])))); };
  XG.figura('lw-quita-sombra', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: p => [{ k: ['x', 'y'], min: [p.B.x0, p.B.y0], max: [p.B.x1, p.B.y1], paso: 1, rot: () => 'w₂',
      en: v => { const P = PL(p); return [P.X(v.x), P.Y(v.y)]; }, de: (x, y) => { const P = PL(p); return [(x - P.ox) / P.u, (P.oy - y) / P.u]; } }],
    ok: (v, p) => v.x === w2(p)[0] && v.y === w2(p)[1],
    sol: p => ({ x: w2(p)[0], y: w2(p)[1] }),
    texto: p => `$\\mathbf{w}_2 = \\mathbf{v}_2 - ${Fd(dot(p.v2, p.v1), dot(p.v1, p.v1))}\\,\\mathbf{v}_1 = ${vtex(w2(p))}$`,
    alto: altoPL, pie: 'Arrastra la punta de w₂.',
    dib(v, K, p, f) {
      const P = PL(p), O = [P.X(0), P.Y(0)], H = altoPL(p), c = dot(p.v2, p.v1) / dot(p.v1, p.v1), S = p.v1.map(x => x * c), W = w2(p);
      let h = LK.rejilla(K, P, { sin: true }) + recta(K, P, [0, 0], p.v1, 'lg') + LK.flecha(K, O[0], O[1], P.X(p.v1[0]), P.Y(p.v1[1]), 'lg', 'v₁', { lado: -1 })
        + LK.flecha(K, O[0], O[1], P.X(p.v2[0]), P.Y(p.v2[1]), 'lf', 'v₂');
      if (v.x || v.y) h += LK.flecha(K, O[0], O[1], P.X(v.x), P.Y(v.y), 'la') + K.l(P.X(v.x), P.Y(v.y), P.X(p.v2[0]), P.Y(p.v2[1]), 'lm d');
      return h + K.f(f, LK.flecha(K, O[0], O[1], P.X(S[0]), P.Y(S[1]), 'lg gr') + K.l(P.X(S[0]), P.Y(S[1]), P.X(p.v2[0]), P.Y(p.v2[1]), 'lo d')
        + LK.flecha(K, O[0], O[1], P.X(W[0]), P.Y(W[1]), 'lo gr') + recto(K, O, p.v1, W)
        + K.t(8, H - 10, `sombra de v₂ sobre v₁: ${Fd(dot(p.v2, p.v1), dot(p.v1, p.v1))}·v₁ = ${vtxt(S.map(x => Math.round(x * 1000) / 1000))}`, 's tg', 'start'));
    },
    lee: (v, p) => `$\\mathbf{w}_2 = ${vtex([v.x, v.y])}$: $\\mathbf{w}_2\\cdot\\mathbf{v}_1 = ${dot([v.x, v.y], p.v1)}$`,
    aviso: (v, p) => {
      const pe = dot([v.x, v.y], p.v1) === 0, r = [p.v2[0] - v.x, p.v2[1] - v.y], par = r[0] * p.v1[1] - r[1] * p.v1[0] === 0;
      if (!v.x && !v.y) return 'w₂ no puede ser el cero: Gram-Schmidt quita solo la sombra, y v₂ no está sobre la recta de v₁.';
      if (pe) return 'Es perpendicular a v₁, pero v₂ − w₂ no es un múltiplo de v₁: a v₂ solo se le quita su sombra sobre v₁.';
      if (par) return 'Le quitaste a v₂ un múltiplo de v₁, pero no el justo: a w₂ todavía le queda sombra sobre v₁.';
      return 'w₂ tiene que salir de v₂ restándole un múltiplo de v₁ y quedar a 90° de v₁.';
    },
    bien: () => 'w₂ = v₂ menos su sombra sobre v₁: queda a 90° de v₁ y genera, con v₁, el mismo plano.',
  });

  // ----------------------------------------------------------- Gram-Schmidt, tercer paso: dos sombras que se restan
  // w₁ ⊥ w₂ ya están; w₃ = v₃ − c₁w₁ − c₂w₂. Se arrastran c₁, c₂ y las tres componentes de w₃.  params { w1, w2, v3, extra }
  const t3 = p => {
    const c1 = F(dot(p.v3, p.w1), dot(p.w1, p.w1)), c2 = F(dot(p.v3, p.w2), dot(p.w2, p.w2));
    return { c1, c2, w3: p.v3.map((x, i) => LK.F.sub(LK.F.sub(x, LK.F.mul(c1, p.w1[i])), LK.F.mul(c2, p.w2[i]))) };
  };
  const metas3 = p => { const { c1, c2, w3 } = t3(p); return [ftxt(c1), ftxt(c2), ...w3.map(ftxt)]; };
  XG.rotula('lw-tercer-vector', {
    slots: () => [{ x: 64, y: 108, w: 56, h: 36 }, { x: 64, y: 156, w: 56, h: 36 }, { x: 296, y: 80, w: 52, h: 34 }, { x: 296, y: 122, w: 52, h: 34 }, { x: 296, y: 164, w: 52, h: 34 }],
    fichas: p => [...metas3(p), ...p.extra],
    metas: metas3,
    texto: p => { const { c1, c2, w3 } = t3(p); return `$c_1 = ${ftex(c1)}$, $c_2 = ${ftex(c2)}$, $\\mathbf{w}_3 = ${vtex(w3)}$`; },
    alto: () => 222,
    fondo(K, p, f) {
      const { w3 } = t3(p), W3 = LK.num([w3])[0], e = Math.max(...[...p.w1, ...p.w2, ...p.v3].map(Math.abs)), C = LK.p3({ cx: 178, cy: 128, u: 60 / e, az: 35, el: 22 });
      let h = K.t(8, 18, `w₁ = ${vtxt(p.w1)}   w₂ = ${vtxt(p.w2)}   v₃ = ${vtxt(p.v3)}`, 's tm', 'start')
        + K.t(8, 42, 'w₃ = v₃ − c₁w₁ − c₂w₂', 'ta', 'start') + K.t(8, 66, 'c = v₃·w / w·w', 's tm', 'start')
        + K.t(32, 113, 'c₁', 'tg', 'end') + K.t(32, 161, 'c₂', 'to', 'end') + K.t(264, 127, 'w₃ =', 'tm', 'end')
        + K.pl([[276, 58], [270, 58], [270, 186], [276, 186]], 'lk-cb') + K.pl([[316, 58], [322, 58], [322, 186], [316, 186]], 'lk-cb')
        + LK.ejes3(K, C, e * 0.8) + LK.flecha3(K, C, [0, 0, 0], p.w1, 'lg', 'w₁') + LK.flecha3(K, C, [0, 0, 0], p.w2, 'lo', 'w₂') + LK.flecha3(K, C, [0, 0, 0], p.v3, 'lf', 'v₃');
      return h + K.f(f, LK.flecha3(K, C, [0, 0, 0], W3, 'la gr', 'w₃') + K.t(8, 214, 'w₃·w₁ = 0 y w₃·w₂ = 0: los tres son ortogonales', 's to', 'start'));
    },
    aviso: (q, p) => {
      const m = metas3(p), i = m.findIndex((x, k) => q[k][0] !== x), g = q[i][0];
      if (i === 0 && g === String(dot(p.v3, p.w1)) || i === 1 && g === String(dot(p.v3, p.w2))) return 'Ese es el producto punto: falta dividirlo entre w·w.';
      if (i < 2) return `c${i ? '₂' : '₁'} es la sombra de v₃ sobre w${i ? '₂' : '₁'}: v₃·w / w·w.`;
      return 'Resta componente a componente: w₃ = v₃ − c₁w₁ − c₂w₂. Comprueba que dé cero con w₁ y con w₂.';
    },
    bien: () => 'A v₃ se le quitaron sus sombras sobre w₁ y sobre w₂: w₃ es ortogonal a los dos.',
  });

  // ------------------------------------------------------------------- A = QR: R guarda las sombras y las longitudes
  // A de dos columnas (Gram-Schmidt sale con fracciones exactas); se arrastran r₁₁, r₁₂ y r₂₂.  params { A, extra }
  const qr = p => {
    const a1 = p.A.map(r => r[0]), a2 = p.A.map(r => r[1]), n1 = Math.round(Math.sqrt(dot(a1, a1))), q1 = a1.map(x => F(x, n1));
    const r12 = LK.dot(q1, a2), w = a2.map((x, i) => LK.F.sub(x, LK.F.mul(r12, q1[i]))), n2 = Math.round(Math.sqrt(LK.F.val(LK.dot(w, w))));
    return { n1, r12, n2, Q: q1.map((x, i) => [x, LK.F.div(w[i], n2)]) };
  };
  const metasQR = p => { const r = qr(p); return [String(r.n1), ftxt(r.r12), String(r.n2)]; };
  XG.rotula('lw-arma-qr', {
    slots: () => [{ x: 271, y: 66, w: 36, h: 34 }, { x: 311, y: 66, w: 36, h: 34 }, { x: 311, y: 106, w: 36, h: 34 }],
    fichas: p => [...metasQR(p), ...p.extra],
    metas: metasQR,
    texto: p => { const r = qr(p); return `$R = \\begin{bmatrix} ${r.n1} & ${ftex(r.r12)} \\\\ 0 & ${r.n2} \\end{bmatrix}$`; },
    alto: () => 214,
    fondo(K, p, f) {
      const r = qr(p), m = p.A.length, top = 40;
      let h = LK.mat(K, 34, top, p.A, { et: 'A =', h: 26 }) + K.t(104, top + 13 * m + 9, '=', 'tm') + LK.mat(K, 120, top, r.Q, { h: 26, col: j => (j ? 'fho' : 'fhg') })
        + LK.mat(K, 244, 44, [[' ', ' '], [0, ' ']], { w: 40, h: 40 }) + K.t(244, 34, 'R', 'tm', 'start') + K.t(8, 18, 'Q tiene columnas ortonormales; R es triangular', 's tm', 'start');
      return h + K.f(f, K.t(8, 166, `r₁₁ = ‖a₁‖ = ${r.n1}   r₁₂ = q₁·a₂ = ${ftxt(r.r12)}`, 's tg', 'start') + K.t(8, 186, `r₂₂ = ‖a₂ − r₁₂q₁‖ = ${r.n2}`, 's to', 'start')
        + K.t(8, 206, 'R = QᵀA: cada entrada es qᵢ·aⱼ', 's ta', 'start'));
    },
    aviso: (q, p) => {
      const r = qr(p), m = metasQR(p), i = m.findIndex((x, k) => q[k][0] !== x), g = q[i][0], a1 = p.A.map(x => x[0]), a2 = p.A.map(x => x[1]);
      if ((i === 0 && g === String(r.n1 * r.n1)) || (i === 2 && g === String(r.n2 * r.n2))) return 'Esa es la norma al cuadrado: en R va la longitud misma.';
      if (i === 1 && g === String(dot(a1, a2))) return 'r₁₂ usa el vector unitario q₁, no a₁: es q₁·a₂.';
      return i === 1 ? 'r₁₂ es la sombra de a₂ sobre q₁: el producto punto q₁·a₂.' : 'En la diagonal de R van las longitudes de lo que Gram-Schmidt deja en cada paso.';
    },
    bien: () => 'A = QR: R guarda la longitud de cada paso de Gram-Schmidt y la sombra que se quitó.',
  });

  // --------------------------------------------------------------- la receta de Gram-Schmidt, renglón por renglón
  // Tres lugares (w₁, w₂, w₃) y fichas con fórmulas; p(v, w) = (v·w / w·w) w es la sombra de v sobre w.  params { metas, fichas }
  XG.rotula('lw-receta-gs', {
    slots: () => [0, 1, 2].map(i => ({ x: 196, y: 82 + i * 52, w: 264, h: 40 })),
    fichas: p => [...p.metas, ...p.fichas], metas: p => p.metas,
    texto: p => p.metas.map((m, i) => `w${'₁₂₃'[i]} = ${m}`).join('; '),
    alto: () => 250,
    fondo(K, p, f) {
      let h = K.t(8, 20, 'p(v, w) = (v·w / w·w) w   es la sombra de v sobre w', 's tm', 'start') + K.t(8, 40, `${p.dato}`, 's ta', 'start');
      [0, 1, 2].forEach(i => { h += K.t(58, 87 + i * 52, `w${'₁₂₃'[i]} =`, 'tm', 'end'); });
      return h + K.f(f, K.t(8, 242, 'cada w nuevo resta sus sombras sobre los w anteriores', 's to', 'start'));
    },
    aviso: (q, p) => {
      const i = p.metas.findIndex((m, k) => q[k][0] !== m), g = q[i][0];
      return p.trampas?.[g] || (i === 0 ? 'El primer vector se queda como está.' : 'A cada vector nuevo se le restan sus sombras sobre los w que ya están ortogonalizados.');
    },
    bien: () => 'Se resta la sombra sobre cada w anterior, que ya son ortogonales entre sí: por eso basta restar una por una.',
  });

  // ------------------------------------------ en movimiento: una gota cae a 90° desde y hasta el plano W (n·x = 0)
  // tiro { q, n, y }: la distancia es |n·y| / ‖n‖ (entera). Se fija la distancia y al soltar cae la gota a lo largo de la normal.
  const dist = t => Math.abs(dot(t.n, t.y)) / Math.sqrt(dot(t.n, t.n));
  XG.tiros('lw-cae-sombra', {
    perilla: () => ({ et: 'd: largo de la caída hasta el plano', min: 0, max: 6, cara: v => v, lee: v => `d = ${v}` }),
    meta: t => Math.round(dist(t)), alto: 210, ms: 1700, pie: 'Fija la distancia y suelta la gota.',
    dib(t, v, K, p, f) {
      // Se dibuja en la base propia del plano (b₁, b₂, n̂): W queda como piso y la gota cae en vertical.
      const nn = Math.sqrt(dot(t.n, t.n)), sg0 = dot(t.n, t.y) < 0 ? -1 : 1, un = t.n.map(x => sg0 * x / nn), D = dist(t);
      const [b1, b2] = LK.num(LK.gs(LK.nulo([t.n]))).map(b => { const m = Math.hypot(...b); return b.map(x => x / m); });
      const Y = [dot(t.y, b1), dot(t.y, b2), D], L = Math.max(3, Math.abs(Y[0]) + 1, Math.abs(Y[1]) + 1);
      const C = LK.p3({ cx: 170, cy: 150, u: Math.min(24, 104 / L), az: 35, el: 26 });
      let h = LK.plano3(K, C, [1, 0, 0], [0, 1, 0], [0, 0, 0], 'fh', L)
        + LK.flecha3(K, C, [-(Y[0] < 0 ? -1 : 1) * (L - 1), -(Y[1] < 0 ? -1 : 1) * (L - 1), 0], [-(Y[0] < 0 ? -1 : 1) * (L - 1), -(Y[1] < 0 ? -1 : 1) * (L - 1), 2], 'lo', 'n̂') + K.c(...C.P(Y), 6, 'fF') + K.t(C.P(Y)[0] + 10, C.P(Y)[1] - 6, 'y', 'tf', 'start')
        + K.t(8, 18, `W: ${eq3(t.n)}`, 's tm', 'start');
      if (v == null) return h;
      const g = Math.min(1, f * 1.3), q = [Y[0], Y[1], D - v * g], a = C.P(Y), bq = C.P(q), bien = v === Math.round(D);
      h += K.l(a[0], a[1], bq[0], bq[1], 'la d') + K.c(bq[0], bq[1], 6, f >= 1 ? (bien ? 'fO' : 'fF') : 'fAi');
      const s = C.P([Y[0], Y[1], 0]);
      return h + K.f(f * 3 - 2, K.c(s[0], s[1], 4, 'fO') + K.t(332, 18, `distancia = |n·y| / ‖n‖ = ${Math.round(D)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => (v > dist(t) ? `Con d = ${v} la gota atraviesa el plano: la distancia es menor.` : `Con d = ${v} la gota se queda en el aire, antes de tocar el plano.`),
    cuenta: t => `$d = \\tfrac{|\\mathbf{n}\\cdot\\mathbf{y}|}{\\|\\mathbf{n}\\|} = \\tfrac{${Math.abs(dot(t.n, t.y))}}{${Math.round(Math.sqrt(dot(t.n, t.n)))}} = ${Math.round(dist(t))}$`,
  });
})();
;
//#archivo js/games/lin-escena-34.js
// Álgebra Lineal · juegos de la lección lin-34 «Mínimos cuadrados» (spec 2026-12-07-curso-algebra-lineal). La recta que mejor se
// ajusta a unos datos se ve como residuos verticales (y sus cuadrados) que se encogen; las ecuaciones normales AᵀAx = Aᵀb; el sistema
// sin solución cuyo mejor punto no es ningún vértice; y el residuo ortogonal a las columnas. Armazones de figura-kit.js (XG.figura,
// XG.rotula, XG.tiros), dibujados con LK y las piezas XPK.
(() => {
  const { F, ftxt, ftex, menos } = LK;
  const sg = n => menos(n);
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const r2 = x => Math.round(x * 100) / 100;
  const dec = x => sg(r2(x));
  // Plano de datos con escalas distintas en x y en y: B = { x0, x1, y0, y1 }, ancho en px de x0 a x1 centrado, sy px por unidad.
  const DP = (B, ancho, top, sy, cx = 170) => {
    const sx = ancho / (B.x1 - B.x0), L = cx - ancho / 2;
    return { ...B, sx, sy, X: x => L + (x - B.x0) * sx, Y: y => top + (B.y1 - y) * sy, alto: top + (B.y1 - B.y0) * sy };
  };
  // Mínimos cuadrados de y = a + m·x: [a, m]
  const ajuste = (xs, ys) => {
    const n = xs.length, Sx = xs.reduce((s, x) => s + x, 0), Sy = ys.reduce((s, x) => s + x, 0), Sxx = dot(xs, xs), Sxy = dot(xs, ys), d = n * Sxx - Sx * Sx;
    return [(Sxx * Sy - Sx * Sxy) / d, (n * Sxy - Sx * Sy) / d];
  };
  const sse = (xs, ys, f) => xs.reduce((s, x, i) => s + (ys[i] - f(x)) ** 2, 0);
  const puntos = (K, P, xs, ys) => xs.map((x, i) => K.c(P.X(x), P.Y(ys[i]), 4.5, 'fF')).join('');
  const residuos = (K, P, xs, ys, f, cls = 'lo') => xs.map((x, i) => K.l(P.X(x), P.Y(ys[i]), P.X(x), P.Y(f(x)), cls)).join('');
  const linea = (K, P, f, cls) => K.l(P.X(P.x0), P.Y(f(P.x0)), P.X(P.x1), P.Y(f(P.x1)), cls);

  // ------------------------------------------------- la recta que mejor se ajusta: dos extremos que se arrastran
  // La recta se fija con su altura en x = B.x0 y en x = B.x1 (en medios). Los residuos verticales se ven y la suma de sus
  // cuadrados se lee en vivo; gana la recta de mínimos cuadrados.  v { i, d } (alturas ×2)   params { xs, ys, ini, B, sy }
  const P1 = p => DP(p.B, 252, 28, p.sy);
  const ext = p => { const [a, m] = ajuste(p.xs, p.ys); return [Math.round(2 * (a + m * p.B.x0)), Math.round(2 * (a + m * p.B.x1))]; };
  const fDe = (v, p) => x => v.i / 2 + (v.d / 2 - v.i / 2) * (x - p.B.x0) / (p.B.x1 - p.B.x0);
  XG.figura('lw-recta-residuos', {
    ini: p => ({ i: p.ini[0], d: p.ini[1] }),
    manijas: p => ['i', 'd'].map((k, j) => ({ k, min: 2 * p.B.y0, max: 2 * p.B.y1, paso: 1,
      en: v => { const P = P1(p); return [P.X(j ? p.B.x1 : p.B.x0), P.Y(v[k] / 2)]; }, de: (x, y) => { const P = P1(p); return 2 * (P.Y(0) - y) / P.sy; } })),
    ok: (v, p) => v.i === ext(p)[0] && v.d === ext(p)[1],
    sol: p => ({ i: ext(p)[0], d: ext(p)[1] }),
    texto: p => { const [a, m] = ajuste(p.xs, p.ys); return `$y = ${dec(a)} + ${dec(m)}x$`; },
    alto: p => P1(p).alto + 34, pie: 'Arrastra los dos extremos de la recta.',
    dib(v, K, p, f) {
      const P = P1(p), g = fDe(v, p), [a, m] = ajuste(p.xs, p.ys), b = x => a + m * x, H = P.alto + 34;
      const h = LK.rejilla(K, P) + residuos(K, P, p.xs, p.ys, g, 'la d') + linea(K, P, g, 'la') + puntos(K, P, p.xs, p.ys)
        + K.t(8, 16, `suma de cuadrados de los residuos: ${dec(sse(p.xs, p.ys, g))}`, 's ta', 'start');
      return h + K.f(f, linea(K, P, b, 'lo gr') + residuos(K, P, p.xs, p.ys, b, 'lo')
        + K.t(8, H - 8, `mínimo: y = ${dec(a)} + ${dec(m)}x, suma ${dec(sse(p.xs, p.ys, b))}`, 's to', 'start'));
    },
    lee: (v, p) => `suma de cuadrados $= ${dec(sse(p.xs, p.ys, fDe(v, p)))}$`,
    aviso: (v, p) => {
      const e = sse(p.xs, p.ys, fDe(v, p)), [a, m] = ajuste(p.xs, p.ys), b = sse(p.xs, p.ys, x => a + m * x);
      const sobre = p.xs.filter((x, i) => p.ys[i] > fDe(v, p)(x) + 1e-9).length, bajo = p.xs.filter((x, i) => p.ys[i] < fDe(v, p)(x) - 1e-9).length;
      if (sobre === 0 || bajo === 0) return `Todos los puntos quedan del mismo lado de la recta: la suma de cuadrados (${dec(e)}) baja si la acercas.`;
      return `La suma de cuadrados es ${dec(e)}; hay una recta que la deja en ${dec(b)}. Mueve un extremo y mira si baja.`;
    },
    bien: () => 'Ninguna otra recta deja una suma de cuadrados de los residuos más pequeña: es la recta de mínimos cuadrados.',
  });

  // ----------------------------------------------- las ecuaciones normales: AᵀA y Aᵀb a partir de los datos
  // A tiene una columna de unos y la de los x; b son los y. Se arrastran Σx, Σx², Σy y Σxy.  params { xs, ys, extra }
  const metasN = p => [p.xs.reduce((s, x) => s + x, 0), dot(p.xs, p.xs), p.ys.reduce((s, x) => s + x, 0), dot(p.xs, p.ys)].map(String);
  XG.rotula('lw-arma-normales', {
    slots: () => [{ x: 222, y: 56, w: 40, h: 32 }, { x: 222, y: 96, w: 40, h: 32 }, { x: 304, y: 56, w: 40, h: 32 }, { x: 304, y: 96, w: 40, h: 32 }],
    fichas: p => [...metasN(p), ...p.extra],
    metas: metasN,
    texto: p => { const m = metasN(p); return `$A^TA = \\begin{bmatrix} ${p.xs.length} & ${m[0]} \\\\ ${m[0]} & ${m[1]} \\end{bmatrix}$ y $A^T\\mathbf{b} = (${m[2]}, ${m[3]})$`; },
    alto: () => 236,
    fondo(K, p, f) {
      const m = metasN(p), n = p.xs.length, top = 40, P = DP({ x0: 0, x1: Math.max(...p.xs) + 1, y0: 0, y1: Math.max(...p.ys) + 1 }, 110, 160, 60 / (Math.max(...p.ys) + 1), 80);
      let h = K.t(8, 18, `datos (x, y): ${p.xs.map((x, i) => `(${x}, ${p.ys[i]})`).join(' ')}`, 's tm', 'start')
        + LK.mat(K, 14, top, p.xs.map(x => [1, x]), { et: '', h: 22, w: 26 }) + K.t(40, top - 6, 'A', 's tm') + K.t(100, top + 11 * n + 4, '→', 'tm')
        + K.t(150, 30, 'AᵀA', 's tm') + K.t(304, 30, 'Aᵀb', 's tm')
        + K.pl([[136, 40], [130, 40], [130, 112], [136, 112]], 'lk-cb') + K.pl([[244, 40], [250, 40], [250, 112], [244, 112]], 'lk-cb')
        + K.t(160, 77, n, 'ta') + K.t(160, 117, '↗', 's tm') + K.t(160, 132, 'igual', 's tm')
        + K.pl([[280, 40], [274, 40], [274, 112], [280, 112]], 'lk-cb') + K.pl([[328, 40], [334, 40], [334, 112], [328, 112]], 'lk-cb')
        + K.t(332, 150, 'AᵀA y Aᵀb: productos punto de columnas', 's tm', 'end');
      h += LK.rejilla(K, P, { sin: true }) + puntos(K, P, p.xs, p.ys);
      const [a, mm] = ajuste(p.xs, p.ys);
      return h + K.f(f, linea(K, P, x => a + mm * x, 'lo gr') + K.t(332, 230, `AᵀA x = Aᵀb  →  y = ${dec(a)} + ${dec(mm)}x`, 's to', 'end'));
    },
    aviso: (q, p) => {
      const m = metasN(p), i = m.findIndex((x, k) => q[k][0] !== x), g = q[i][0], Sx = +m[0];
      if (i === 1 && g === String(Sx * Sx)) return 'Eso es (Σx)²: la entrada de abajo es Σx², la suma de los cuadrados.';
      if (i === 0 && g === String(p.xs.length)) return 'n ya está arriba a la izquierda: al lado va la suma de los x.';
      return ['Arriba a la derecha va (fila de unos)·(columna de x) = Σx.', 'Abajo a la derecha va (columna de x)·(columna de x) = Σx².',
        'La primera entrada de Aᵀb es (fila de unos)·b = Σy.', 'La segunda entrada de Aᵀb es (columna de x)·b = Σxy.'][i];
    },
    bien: () => 'AᵀA y Aᵀb salen de productos punto entre columnas: con ellos se resuelve el sistema normal y aparece la recta.',
  });

  // ------------------------------------ un sistema sin solución: el punto que menos falla no es ningún vértice
  // Tres rectas aᵢ·x = bᵢ en el plano (x₁, x₂) que no tienen punto común. Se arrastra x y se lee ‖Ax − b‖² en vivo.
  //   v { x, y }   params { A (3×2), b, ini, B, px }
  const xhat = p => {
    const col = j => p.A.map(r => r[j]), c0 = col(0), c1 = col(1), M = [[dot(c0, c0), dot(c0, c1)], [dot(c1, c0), dot(c1, c1)]], c = [dot(c0, p.b), dot(c1, p.b)];
    const d = M[0][0] * M[1][1] - M[0][1] * M[1][0];
    return [(M[1][1] * c[0] - M[0][1] * c[1]) / d, (M[0][0] * c[1] - M[1][0] * c[0]) / d];
  };
  const res = (p, x) => p.A.map((r, i) => p.b[i] - dot(r, x));
  const PI = p => LK.plano(p.B, 170 - (p.B.x0 + p.B.x1) / 2 * p.px, 28 + p.B.y1 * p.px, p.px);
  const altoI = p => 28 + (p.B.y1 - p.B.y0) * p.px + 54;
  const eqTxt = (r, b) => `${r[0] ? `${r[0] === 1 ? '' : sg(r[0])}x₁` : ''}${r[1] ? `${r[0] ? (r[1] < 0 ? ' − ' : ' + ') : (r[1] < 0 ? '−' : '')}${Math.abs(r[1]) === 1 ? '' : Math.abs(r[1])}x₂` : ''} = ${sg(b)}`;
  XG.figura('lw-sistema-imposible', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: p => [{ k: ['x', 'y'], min: [p.B.x0, p.B.y0], max: [p.B.x1, p.B.y1], paso: 1, rot: () => 'x',
      en: v => { const P = PI(p); return [P.X(v.x), P.Y(v.y)]; }, de: (x, y) => { const P = PI(p); return [(x - P.ox) / P.u, (P.oy - y) / P.u]; } }],
    ok: (v, p) => v.x === xhat(p)[0] && v.y === xhat(p)[1],
    sol: p => ({ x: xhat(p)[0], y: xhat(p)[1] }),
    texto: p => `$\\hat{\\mathbf{x}} = (${xhat(p).join(', ')})$`,
    alto: altoI, pie: 'Arrastra el punto x.',
    dib(v, K, p, f) {
      const P = PI(p), H = altoI(p), cls = ['lg', 'lf', 'lm'], r = res(p, [v.x, v.y]);
      let h = LK.rejilla(K, P);
      p.A.forEach((a, i) => {
        const d = [-a[1], a[0]], q = Math.abs(a[0]) > Math.abs(a[1]) ? [p.b[i] / a[0], 0] : [0, p.b[i] / a[1]];
        const ts = [];
        for (const [k, lo, hi] of [[0, P.x0, P.x1], [1, P.y0, P.y1]]) if (d[k]) ts.push([(lo - q[k]) / d[k], (hi - q[k]) / d[k]].sort((s, t) => s - t));
        const t0 = Math.max(...ts.map(t => t[0])), t1 = Math.min(...ts.map(t => t[1]));
        h += K.l(P.X(q[0] + t0 * d[0]), P.Y(q[1] + t0 * d[1]), P.X(q[0] + t1 * d[0]), P.Y(q[1] + t1 * d[1]), cls[i]);
        h += K.t(8 + i * 110, H - 30, eqTxt(a, p.b[i]), `s ${['tg', 'tf', 'tm'][i]}`, 'start');
      });
      h += K.t(8, H - 10, `‖Ax − b‖² = ${r.map(x => (x < 0 ? `(${sg(x)})²` : `${x}²`)).join(' + ')} = ${dot(r, r)}`, 's ta', 'start');
      const s = xhat(p), rs = res(p, s);
      return h + K.f(f, K.c(P.X(s[0]), P.Y(s[1]), 6, 'fO') + K.t(P.X(s[0]) + 10, P.Y(s[1]) - 8, `x̂, error ${r2(dot(rs, rs))}`, 's to', 'start'));
    },
    lee: (v, p) => { const r = res(p, [v.x, v.y]); return `$\\|A\\mathbf{x} - \\mathbf{b}\\|^2 = ${dot(r, r)}$`; },
    aviso: (v, p) => {
      const r = res(p, [v.x, v.y]), cero = r.filter(x => !x).length, s = res(p, xhat(p));
      if (cero >= 2) return `Ahí se cumplen dos ecuaciones, pero la tercera falla por ${Math.abs(r.find(x => x))}: el error total (${dot(r, r)}) no es el menor.`;
      return `El error ‖Ax − b‖² = ${dot(r, r)}; hay un punto donde baja a ${r2(dot(s, s))}. Repartir el error entre las tres ecuaciones sale mejor.`;
    },
    bien: () => 'Ningún punto cumple las tres ecuaciones, pero este hace mínimo ‖Ax − b‖²: es la solución de AᵀAx = Aᵀb.',
  });

  // ------------------------------------------------- el residuo: lo que la recta no alcanza, ortogonal a las columnas
  // Datos y recta ajustada y = c₀ + c₁x ya dados; se arrastran las componentes de r = b − Ax̂ y ‖r‖².  params { xs, ys, c, extra }
  const metasR = p => { const r = p.ys.map((y, i) => y - p.c[0] - p.c[1] * p.xs[i]); return [...r.map(sg), String(dot(r, r))]; };
  XG.rotula('lw-mide-error', {
    slots: p => [...p.xs.map((x, i) => ({ x: 296, y: 46 + i * 40, w: 48, h: 32 })), { x: 296, y: 46 + p.xs.length * 40 + 8, w: 56, h: 32 }],
    fichas: p => [...metasR(p), ...p.extra],
    metas: metasR,
    texto: p => { const m = metasR(p); return `$\\mathbf{r} = (${m.slice(0, -1).join(', ')})$, $\\|\\mathbf{r}\\|^2 = ${m[m.length - 1]}$`; },
    alto: p => 46 + p.xs.length * 40 + 8 + 46,
    fondo(K, p, f) {
      const n = p.xs.length, Ymax = Math.max(...p.ys, ...p.xs.map(x => p.c[0] + p.c[1] * x)) + 1, H = 46 + n * 40 + 54;
      const P = DP({ x0: Math.min(0, ...p.xs) - 0.5, x1: Math.max(...p.xs) + 0.5, y0: 0, y1: Ymax }, 130, 44, (H - 84) / Ymax, 82);
      const g = x => p.c[0] + p.c[1] * x;
      let h = K.t(8, 18, `recta ajustada: y = ${sg(p.c[0])} + ${sg(p.c[1])}x`, 's ta', 'start') + K.t(8, 32, 'r = b − Ax̂ : dato menos recta', 's tm', 'start')
        + LK.rejilla(K, { ...P, x0: Math.ceil(P.x0), x1: Math.floor(P.x1) }, { sin: true }) + linea(K, P, g, 'la') + residuos(K, P, p.xs, p.ys, g, 'lo d') + puntos(K, P, p.xs, p.ys);
      p.xs.forEach((x, i) => { h += K.t(268, 51 + i * 40, `x = ${x}: ${p.ys[i]} − ${sg(g(x))} =`, 's tm', 'end'); });
      h += K.t(262, 46 + n * 40 + 13, '‖r‖² =', 'tm', 'end');
      const r = p.ys.map((y, i) => y - g(p.xs[i]));
      return h + K.f(f, K.t(8, H - 8, `r·(1, …, 1) = ${r.reduce((s, x) => s + x, 0)} y r·x = ${dot(r, p.xs)}: r ⊥ columnas`, 's to', 'start'));
    },
    aviso: (q, p) => {
      const m = metasR(p), i = m.findIndex((x, k) => q[k][0] !== x), g = q[i][0], n = p.xs.length;
      if (i < n && g === sg(-Number(m[i].replace('−', '-')))) return 'El residuo es dato menos recta, b − Ax̂: cuida el signo.';
      return i < n ? 'Calcula la altura de la recta en ese x y réstala del dato.' : '‖r‖² es la suma de los cuadrados de las componentes del residuo.';
    },
    bien: () => 'El residuo de mínimos cuadrados es ortogonal a las columnas de A: por eso Aᵀ(b − Ax̂) = 0.',
  });

  // --------------------------------------------- ajustar una parábola y = a + c·x²: también es mínimos cuadrados
  // Dos perillas (a y c, enteros); la curva y sus residuos se ven en vivo.  v { a, c }   params { xs, ys, ini, ra, rc, B, sy }
  const parab = p => {
    const X2 = p.xs.map(x => x * x), n = p.xs.length, S2 = X2.reduce((s, x) => s + x, 0), S4 = dot(X2, X2), Sy = p.ys.reduce((s, x) => s + x, 0), S2y = dot(X2, p.ys), d = n * S4 - S2 * S2;
    return [(S4 * Sy - S2 * S2y) / d, (n * S2y - S2 * Sy) / d];
  };
  const P5 = p => DP(p.B, 240, 26, p.sy);
  const curva = (K, P, g, cls) => { const pts = []; for (let k = 0; k <= 60; k++) { const x = P.x0 + (P.x1 - P.x0) * k / 60, y = g(x); if (y <= P.y1 + 0.01 && y >= P.y0 - 0.01) pts.push([P.X(x), P.Y(y)]); } return pts.length > 1 ? K.pl(pts, cls) : ''; };
  XG.figura('lw-ajusta-parabola', {
    ini: p => ({ a: p.ini[0], c: p.ini[1] }),
    manijas: p => [{ k: 'a', min: p.ra[0], max: p.ra[1], paso: 1, et: 'a, la altura en x = 0' }, { k: 'c', min: p.rc[0], max: p.rc[1], paso: 1, et: 'c, cuánto se abre' }],
    ok: (v, p) => v.a === parab(p)[0] && v.c === parab(p)[1],
    sol: p => ({ a: parab(p)[0], c: parab(p)[1] }),
    texto: p => `$y = ${parab(p)[0]} + ${parab(p)[1]}x^2$`,
    alto: p => P5(p).alto + 8 + 88 + 18,
    dib(v, K, p, f) {
      const P = P5(p), g = x => v.a + v.c * x * x, [a, c] = parab(p), b = x => a + c * x * x;
      let h = LK.rejilla(K, P) + residuos(K, P, p.xs, p.ys, x => Math.max(P.y0, Math.min(P.y1, g(x))), 'la d') + curva(K, P, g, 'la') + puntos(K, P, p.xs, p.ys)
        + K.t(8, 16, `y = ${sg(v.a)} + ${sg(v.c)}x²   suma de cuadrados: ${sse(p.xs, p.ys, g)}`, 's ta', 'start');
      return h + K.f(f, curva(K, P, b, 'lo gr') + K.t(332, 16, '', 's to', 'end') + K.t(8, P.alto + 14, `columnas de A: (1, …, 1) y (x²): mínimo ${sse(p.xs, p.ys, b)}`, 's to', 'start'));
    },
    lee: (v, p) => `suma de cuadrados $= ${sse(p.xs, p.ys, x => v.a + v.c * x * x)}$`,
    aviso: (v, p) => {
      const e = sse(p.xs, p.ys, x => v.a + v.c * x * x), [a, c] = parab(p);
      if (v.a === a) return `a ya está bien; con c = ${sg(v.c)} la suma de cuadrados es ${e}. Ajusta cuánto se abre.`;
      if (v.c === c) return `c ya está bien; con a = ${sg(v.a)} la suma de cuadrados es ${e}. Sube o baja la curva.`;
      return `La suma de cuadrados es ${e}: hay una parábola que la deja en ${sse(p.xs, p.ys, x => a + c * x * x)}.`;
    },
    bien: () => 'La curva no tiene que ser recta: basta que sea combinación de columnas fijas (aquí 1 y x²) para usar mínimos cuadrados.',
  });

  // ------------------------------------------- una recta por el origen y = m·x: los residuos al cuadrado son áreas
  // Se arrastra el extremo de la recta (m en medios); cada residuo dibuja su cuadrado. Gana m = Σxy / Σx².
  //   v { k } (m = k/2)   params { xs, ys, ini, kmax, B, sy }
  const mSol = p => 2 * dot(p.xs, p.ys) / dot(p.xs, p.xs);
  const P6 = p => DP(p.B, 230, 26, p.sy);
  XG.figura('lw-pendiente-origen', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: 0, max: p.kmax, paso: 1, en: v => { const P = P6(p); return [P.X(p.B.x1), P.Y(v.k / 2 * p.B.x1)]; },
      de: (x, y) => { const P = P6(p); return 2 * (P.Y(0) - y) / P.sy / p.B.x1; } }],
    ok: (v, p) => v.k === mSol(p),
    sol: p => ({ k: mSol(p) }),
    texto: p => `$m = \\tfrac{\\sum xy}{\\sum x^2} = \\tfrac{${dot(p.xs, p.ys)}}{${dot(p.xs, p.xs)}} = ${ftex(F(mSol(p), 2))}$`,
    alto: p => P6(p).alto + 30, pie: 'Gira la recta desde su extremo.',
    dib(v, K, p, f) {
      const P = P6(p), m = v.k / 2, g = x => m * x, ms = mSol(p) / 2;
      let h = LK.rejilla(K, P);
      p.xs.forEach((x, i) => {
        const r = p.ys[i] - g(x), lado = Math.abs(r) * P.sy, X = P.X(x), Y = P.Y(p.ys[i]);
        if (lado > 0.5) h += K.r(X, Math.min(Y, P.Y(g(x))), Math.min(lado, 336 - X), lado, 'fh', 0);
      });
      h += residuos(K, P, p.xs, p.ys, g, 'la') + K.l(P.X(0), P.Y(0), P.X(p.B.x1), P.Y(g(p.B.x1)), 'la') + puntos(K, P, p.xs, p.ys)
        + K.t(8, 16, `m = ${ftxt(F(v.k, 2))}   área de los cuadrados: ${dec(sse(p.xs, p.ys, g))}`, 's ta', 'start');
      return h + K.f(f, K.l(P.X(0), P.Y(0), P.X(p.B.x1), P.Y(ms * p.B.x1), 'lo gr') + K.t(8, P.alto + 22, `m = Σxy / Σx² = ${dot(p.xs, p.ys)}/${dot(p.xs, p.xs)}: área mínima ${dec(sse(p.xs, p.ys, x => ms * x))}`, 's to', 'start'));
    },
    lee: (v, p) => `$m = ${ftex(F(v.k, 2))}$: área $= ${dec(sse(p.xs, p.ys, x => v.k / 2 * x))}$`,
    aviso: (v, p) => {
      const e = sse(p.xs, p.ys, x => v.k / 2 * x), b = sse(p.xs, p.ys, x => mSol(p) / 2 * x);
      return `Los cuadrados suman ${dec(e)}; ${v.k < mSol(p) ? 'si la recta sube un poco' : 'si la recta baja un poco'} el área total baja hasta ${dec(b)}.`;
    },
    bien: () => 'Con esa pendiente la suma de las áreas de los cuadrados es la menor posible: m = Σxy / Σx².',
  });

  // --------------------------------------- en movimiento: la recta por el origen gira hasta la pendiente elegida
  // tiro { q, xs, ys }: meta m = Σxy / Σx² (entero). Al soltar la recta gira y se ven los residuos.
  const mT = t => dot(t.xs, t.ys) / dot(t.xs, t.xs);
  const PT = DP({ x0: -3, x1: 3, y0: -7, y1: 7 }, 250, 26, 11);
  XG.tiros('lw-vuela-ajuste', {
    perilla: () => ({ et: 'm: pendiente de la recta y = m·x', min: 0, max: 5, cara: v => v, lee: v => `m = ${v}` }),
    meta: t => Math.round(mT(t)), alto: 196, ms: 1600, pie: 'Fija la pendiente y suelta.',
    dib(t, v, K, p, f) {
      let h = LK.rejilla(K, { ...PT }, { sin: true }) + puntos(K, PT, t.xs, t.ys);
      if (v == null) return h;
      const g = Math.min(1, f * 1.3), m = v * g, bien = v === Math.round(mT(t)), fn = x => m * x;
      h += residuos(K, PT, t.xs, t.ys, fn, 'la d') + K.l(PT.X(-3), PT.Y(-3 * m), PT.X(3), PT.Y(3 * m), f >= 1 ? (bien ? 'lo' : 'lf') : 'la');
      return h + K.f(f * 3 - 2, K.t(332, 16, `suma de cuadrados ${sse(t.xs, t.ys, x => v * x)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => `Con m = ${v} la suma de cuadrados es ${sse(t.xs, t.ys, x => v * x)}; con otra pendiente es ${sse(t.xs, t.ys, x => Math.round(mT(t)) * x)}.`,
    cuenta: t => `$m = \\tfrac{\\sum xy}{\\sum x^2} = \\tfrac{${dot(t.xs, t.ys)}}{${dot(t.xs, t.xs)}} = ${Math.round(mT(t))}$`,
  });
})();
;
//#archivo js/games/lin-escena-35.js
// Álgebra Lineal · juegos de la lección lin-35 «Espacios con producto interno» (spec 2026-12-07-curso-algebra-lineal). Productos
// internos con pesos (la «circunferencia» se vuelve elipse), funciones como vectores con ⟨f, g⟩ = ∫ f·g (el área con signo del
// producto), Gram-Schmidt con polinomios, la mejor constante y un producto que falla un axioma. Armazones de figura-kit.js
// (XG.figura, XG.rotula, XG.tiros), dibujados con LK y las piezas XPK.
(() => {
  const { F, ftxt, ftex, menos } = LK;
  const sg = n => menos(n);
  // Fracción a partir de un decimal (denominador hasta 5040) para mostrar integrales exactas.
  const fr = x => { for (let q = 1; q <= 5040; q++) { const p = Math.round(x * q); if (Math.abs(p / q - x) < 1e-9) return F(p, q); } return F(Math.round(x * 1000), 1000); };
  const ft = x => ftxt(fr(x)), fx = x => ftex(fr(x));
  // Polinomios como coeficientes [c₀, c₁, c₂, …].
  const mulP = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] += x * y; })); return r; };
  const evP = (a, x) => a.reduce((s, c, i) => s + c * x ** i, 0);
  const intP = (a, l, h) => a.reduce((s, c, i) => s + c * (h ** (i + 1) - l ** (i + 1)) / (i + 1), 0);
  const ip = (f, g, I) => intP(mulP(f, g), I[0], I[1]);
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const pTxt = a => {
    let s = '';
    a.forEach((c, i) => {
      if (!c) return;
      const ab = Math.abs(c), co = i && ab === 1 ? '' : ft(ab), t = `${co}${i ? 'x' : ''}${i > 1 ? SUP[i] : ''}`;
      s += s ? ` ${c < 0 ? '−' : '+'} ${t}` : `${c < 0 ? '−' : ''}${t}`;
    });
    return s || '0';
  };
  const pTex = a => pTxt(a).replace(/x([²³⁴])/g, (m, e) => `x^${SUP.indexOf(e)}`).replace(/(\d+)\/(\d+)/g, '\\tfrac{$1}{$2}').replace(/−/g, '-');
  // Lienzo de funciones: I = [a, b] en x, Y = [y0, y1]; ancho en px, top y alto en px.
  const FP = (I, Y, ancho, top, alto, cx = 170) => {
    const sx = ancho / (I[1] - I[0]), sy = alto / (Y[1] - Y[0]), L = cx - ancho / 2;
    return { x0: I[0], x1: I[1], y0: Y[0], y1: Y[1], X: x => L + (x - I[0]) * sx, Y: y => top + (Y[1] - y) * sy, abajo: top + alto };
  };
  const ejes = (K, P) => K.l(P.X(P.x0), P.Y(0), P.X(P.x1), P.Y(0), 'lm') + K.l(P.X(Math.max(P.x0, 0)), P.Y(P.y0), P.X(Math.max(P.x0, 0)), P.Y(P.y1), 'lm')
    + K.t(P.X(P.x0), P.Y(0) + 14, sg(P.x0), 's tm') + K.t(P.X(P.x1), P.Y(0) + 14, sg(P.x1), 's tm');
  const traza = (K, P, f, cls) => { const pts = []; for (let k = 0; k <= 48; k++) { const x = P.x0 + (P.x1 - P.x0) * k / 48; pts.push([P.X(x), P.Y(Math.max(P.y0, Math.min(P.y1, f(x))))]); } return K.pl(pts, cls); };
  // Área con signo de h en el intervalo: arriba del eje en un tono y abajo en otro.
  const area = (K, P, h, hasta = 1) => {
    let s = '';
    const N = 40, xe = P.x0 + (P.x1 - P.x0) * hasta;
    for (let k = 0; k < N; k++) {
      const a = P.x0 + (xe - P.x0) * k / N, b = P.x0 + (xe - P.x0) * (k + 1) / N, m = h((a + b) / 2), y = Math.max(P.y0, Math.min(P.y1, m));
      if (Math.abs(y) > 1e-9) s += K.r(P.X(a), Math.min(P.Y(y), P.Y(0)), P.X(b) - P.X(a) + 0.4, Math.abs(P.Y(y) - P.Y(0)), y > 0 ? 'fo' : 'ff', 0);
    }
    return s;
  };

  // ------------------------------------------ un producto interno con pesos: perpendicular «a su manera»
  // ⟨u, v⟩ = w₁u₁v₁ + w₂u₂v₂. Se arrastra v ≠ 0 hasta ⟨u, v⟩ = 0. La «circunferencia unidad» del producto es una elipse.
  //   v { x, y }   params { u, w, ini, sol }
  const PP = LK.plano({ x0: -4, x1: 4, y0: -4, y1: 4 }, 170, 126, 24);
  const ipw = (p, a, b) => p.w[0] * a[0] * b[0] + p.w[1] * a[1] * b[1];
  XG.figura('lw-ponderado', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-4, -4], max: [4, 4], paso: 1, rot: () => 'v', en: v => [PP.X(v.x), PP.Y(v.y)], de: (x, y) => [(x - PP.ox) / PP.u, (PP.oy - y) / PP.u] }],
    ok: (v, p) => (v.x || v.y) && ipw(p, p.u, [v.x, v.y]) === 0,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$\\langle \\mathbf{u}, \\mathbf{v}\\rangle = ${p.w[0] * p.u[0]}v_1 + ${p.w[1] * p.u[1]}v_2 = 0$, por ejemplo $\\mathbf{v} = (${p.sol.join(', ')})$`,
    alto: () => 262, pie: 'Arrastra la punta de v.',
    dib(v, K, p, f) {
      const O = [PP.X(0), PP.Y(0)], c = Math.sqrt(ipw(p, p.u, p.u)), pts = [];
      for (let k = 0; k <= 64; k++) { const t = 2 * Math.PI * k / 64; pts.push([PP.X(c * Math.cos(t) / Math.sqrt(p.w[0])), PP.Y(c * Math.sin(t) / Math.sqrt(p.w[1]))]); }
      const d = [-p.w[1] * p.u[1], p.w[0] * p.u[0]], m = 6 / Math.hypot(...d), q = [-p.u[1], p.u[0]], mq = 6 / Math.hypot(...q);
      let h = LK.rejilla(K, PP) + K.pl(pts, 'lm d') + K.l(PP.X(-q[0] * mq), PP.Y(-q[1] * mq), PP.X(q[0] * mq), PP.Y(q[1] * mq), 'ls d')
        + LK.flecha(K, O[0], O[1], PP.X(p.u[0]), PP.Y(p.u[1]), 'lg', 'u') + (v.x || v.y ? LK.flecha(K, O[0], O[1], PP.X(v.x), PP.Y(v.y), 'la', 'v') : '')
        + K.t(8, 16, `⟨u, v⟩ = ${p.w[0]}u₁v₁ + ${p.w[1]}u₂v₂`, 's ta', 'start') + K.t(332, 16, `= ${ipw(p, p.u, [v.x, v.y])}`, 's ta', 'end');
      return h + K.f(f, K.pl([[PP.X(-d[0] * m), PP.Y(-d[1] * m)], [PP.X(d[0] * m), PP.Y(d[1] * m)]], 'lo gr')
        + K.t(8, 254, 'verde: ⟨u, v⟩ = 0; la elipse: ‖v‖ fijo', 's to', 'start'));
    },
    lee: (v, p) => `$\\langle \\mathbf{u}, \\mathbf{v}\\rangle = ${p.w[0]}(${p.u[0]})(${v.x}) + ${p.w[1]}(${p.u[1]})(${v.y}) = ${ipw(p, p.u, [v.x, v.y])}$`,
    aviso: (v, p) => {
      if (!v.x && !v.y) return 'El vector cero es ortogonal a todo; se pide un v distinto de cero.';
      if (p.u[0] * v.x + p.u[1] * v.y === 0) return 'Ese v es perpendicular con el producto punto de siempre, pero aquí los pesos cambian la cuenta.';
      return `⟨u, v⟩ = ${ipw(p, p.u, [v.x, v.y])}, no 0: con los pesos, ${p.w[0] * p.u[0]}v₁ + ${p.w[1] * p.u[1]}v₂ tiene que anularse.`;
    },
    bien: () => 'Con este producto interno, u y v son ortogonales aunque no formen 90° en el dibujo: la geometría depende del producto.',
  });

  // ------------------------------------------- funciones ortogonales: el área con signo de f·g debe dar cero
  // ⟨f, g⟩ = ∫ f·g en [a, b]. g(x) = x − c; se desliza c (en pasos 1/den) hasta que ⟨f, g⟩ = 0.
  //   v { k } (c = k/den)   params { f, I, den, ini, Y }
  const cOrt = p => { const A = ip(p.f, [0, 1], p.I), B = ip(p.f, [1], p.I); return Math.round(A / B * p.den); };
  const PF = p => FP(p.I, p.Y, 250, 34, 150);
  XG.figura('lw-integral-producto', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: 0, max: p.den * Math.max(1, p.I[1]), paso: 1, et: 'c, donde g = x − c corta el eje' }],
    ok: (v, p) => v.k === cOrt(p),
    sol: p => ({ k: cOrt(p) }),
    texto: p => `$c = ${ftex(F(cOrt(p), p.den))}$: $\\int f(x)\\,(x - c)\\,dx = 0$`,
    alto: () => 34 + 150 + 22 + 64,
    dib(v, K, p, f) {
      const P = PF(p), c = v.k / p.den, g = [-c, 1], h = x => evP(p.f, x) * evP(g, x), val = ip(p.f, g, p.I);
      let s = area(K, P, h) + ejes(K, P) + traza(K, P, x => evP(p.f, x), 'lg') + traza(K, P, x => evP(g, x), 'la') + traza(K, P, h, 'lm d')
        + K.t(8, 16, `f = ${pTxt(p.f)}   g = x − ${ft(c)}`, 's ta', 'start') + K.t(332, 16, `⟨f, g⟩ = ${ft(val)}`, `s ${Math.abs(val) < 1e-9 ? 'to' : 'ta'}`, 'end')
        + K.t(332, 30, 'verde: área +   naranja: área −', 's tm', 'end');
      const cs = cOrt(p) / p.den;
      return s + K.f(f, K.c(P.X(cs), P.Y(0), 5, 'fO') + K.t(P.X(cs), P.Y(0) - 10, `c = ${ft(cs)}`, 's to'));
    },
    lee: (v, p) => `$\\langle f, g\\rangle = ${fx(ip(p.f, [-v.k / p.den, 1], p.I))}$`,
    aviso: (v, p) => {
      const val = ip(p.f, [-v.k / p.den, 1], p.I);
      return val > 0 ? `El área positiva gana (⟨f, g⟩ = ${ft(val)}): corre c hacia la derecha para que haya más área negativa.`
        : `El área negativa gana (⟨f, g⟩ = ${ft(val)}): corre c hacia la izquierda.`;
    },
    bien: () => 'Las áreas de f·g arriba y abajo del eje se compensan: ⟨f, g⟩ = 0 y las dos funciones son ortogonales.',
  });

  // ------------------------------------------------------- medir funciones: ⟨f, g⟩, ‖f‖² y ‖g‖² con integrales
  //   params { f, g, I, extra }
  const metasM = p => [ft(ip(p.f, p.g, p.I)), ft(ip(p.f, p.f, p.I)), ft(ip(p.g, p.g, p.I))];
  XG.rotula('lw-mide-funcion', {
    slots: () => [0, 1, 2].map(i => ({ x: 292, y: 56 + i * 46, w: 64, h: 34 })),
    fichas: p => [...metasM(p), ...p.extra],
    metas: metasM,
    texto: p => { const m = metasM(p); return `$\\langle f, g\\rangle = ${m[0]}$, $\\|f\\|^2 = ${m[1]}$, $\\|g\\|^2 = ${m[2]}$`; },
    alto: () => 214,
    fondo(K, p, f) {
      const ys = []; for (let k = 0; k <= 20; k++) { const x = p.I[0] + (p.I[1] - p.I[0]) * k / 20; ys.push(evP(p.f, x), evP(p.g, x)); }
      const P = FP(p.I, [Math.min(0, ...ys), Math.max(...ys) * 1.1], 140, 50, 120, 92);
      let h = K.t(8, 18, `f = ${pTxt(p.f)}   g = ${pTxt(p.g)}   en [${p.I.map(sg).join(', ')}]`, 's ta', 'start') + K.t(8, 34, '⟨f, g⟩ = ∫ f·g', 's tm', 'start')
        + area(K, P, x => evP(p.f, x) * evP(p.g, x)) + ejes(K, P) + traza(K, P, x => evP(p.f, x), 'lg') + traza(K, P, x => evP(p.g, x), 'la')
        + K.t(254, 61, '⟨f, g⟩ =', 's tm', 'end') + K.t(254, 107, '‖f‖² =', 's tg', 'end') + K.t(254, 153, '‖g‖² =', 's ta', 'end');
      return h + K.f(f, K.t(8, 206, `‖f‖² = ∫ f² y ‖g‖² = ∫ g²: el cuadrado de la «longitud»`, 's to', 'start'));
    },
    aviso: (q, p) => {
      const m = metasM(p), i = m.findIndex((x, k) => q[k][0] !== x);
      return ['Multiplica f por g y suma las potencias: ∫ xⁿ dx de 0 a 1 es 1/(n + 1).', '‖f‖² es ∫ f·f: eleva f al cuadrado antes de integrar.', '‖g‖² es ∫ g·g: eleva g al cuadrado antes de integrar.'][i];
    },
    bien: () => 'Con la integral, las funciones se miden como vectores: producto, longitud y ángulo.',
  });

  // ------------------------------------------------ Gram-Schmidt con polinomios en [−1, 1]: de x² a x² − 1/3
  //   params { I, extra }  (v₁ = 1, v₂ = x, v₃ = x²)
  const metasG = p => { const a = ip([0, 0, 1], [1], p.I), b = ip([1], [1], p.I), c = ip([0, 0, 1], [0, 1], p.I); return [ft(a), ft(b), ft(c), ft(a / b)]; };
  XG.rotula('lw-gs-polinomios', {
    slots: () => [{ x: 104, y: 92, w: 56, h: 32 }, { x: 104, y: 136, w: 56, h: 32 }, { x: 290, y: 92, w: 56, h: 32 }, { x: 290, y: 136, w: 56, h: 32 }],
    fichas: p => [...metasG(p), ...p.extra],
    metas: metasG,
    texto: p => { const m = metasG(p); return `$\\langle x^2, 1\\rangle = ${m[0]}$, $\\langle 1, 1\\rangle = ${m[1]}$, $\\langle x^2, x\\rangle = ${m[2]}$: $w_3 = x^2 - ${m[3].replace(/(\d+)\/(\d+)/, '\\tfrac{$1}{$2}')}$`; },
    alto: () => 252,
    fondo(K, p, f) {
      const m = metasG(p), c = ip([0, 0, 1], [1], p.I) / ip([1], [1], p.I), P = FP(p.I, [-0.6, 1.1], 200, 178, 64);
      let h = K.t(8, 18, `en [${p.I.map(sg).join(', ')}]: ⟨f, g⟩ = ∫ f·g   w₁ = 1, w₂ = x`, 's ta', 'start')
        + K.t(8, 40, 'w₃ = x² − (⟨x², 1⟩ / ⟨1, 1⟩)·1 − (⟨x², x⟩ / ⟨x, x⟩)·x', 's tm', 'start')
        + K.t(68, 97, '⟨x², 1⟩ =', 's tm', 'end') + K.t(68, 141, '⟨1, 1⟩ =', 's tm', 'end') + K.t(254, 97, '⟨x², x⟩ =', 's tm', 'end') + K.t(254, 141, 'cociente =', 's tm', 'end')
        + ejes(K, P) + traza(K, P, () => 1, 'lg') + traza(K, P, x => x, 'lf') + traza(K, P, x => x * x, 'lm d');
      return h + K.f(f, traza(K, P, x => x * x - c, 'lo gr') + K.t(332, 172, `w₃ = x² − ${m[3]}`, 's to', 'end'));
    },
    aviso: (q, p) => {
      const m = metasG(p), i = m.findIndex((x, k) => q[k][0] !== x);
      return ['⟨x², 1⟩ = ∫ x² dx en todo el intervalo, de −1 a 1.', '⟨1, 1⟩ = ∫ 1 dx: el largo del intervalo.', 'x³ es impar: su integral de −1 a 1 se anula.', 'El coeficiente de 1 es ⟨x², 1⟩ dividido entre ⟨1, 1⟩.'][i];
    },
    bien: () => 'w₃ = x² − 1/3 es ortogonal a 1 y a x en [−1, 1]: Gram-Schmidt funciona igual con funciones.',
  });

  // -------------------------------------------- una fórmula que no es producto interno: ⟨v, v⟩ = 0 con v ≠ 0
  // ⟨u, v⟩ = a·u₁v₁ − b·u₂v₂. Se arrastra v ≠ 0 hasta ⟨v, v⟩ = 0: falla «positiva definida».  v { x, y }   params { a, b, ini, sol }
  const vv = (p, v) => p.a * v.x * v.x - p.b * v.y * v.y;
  XG.figura('lw-falla-axioma', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-4, -4], max: [4, 4], paso: 1, rot: () => 'v', en: v => [PP.X(v.x), PP.Y(v.y)], de: (x, y) => [(x - PP.ox) / PP.u, (PP.oy - y) / PP.u] }],
    ok: (v, p) => (v.x || v.y) && vv(p, v) === 0,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$\\mathbf{v} = (${p.sol.join(', ')})$: $\\langle \\mathbf{v}, \\mathbf{v}\\rangle = ${vv(p, { x: p.sol[0], y: p.sol[1] })}$ con $\\mathbf{v} \\neq \\mathbf{0}$`,
    alto: () => 262, pie: 'Arrastra la punta de v.',
    dib(v, K, p, f) {
      const O = [PP.X(0), PP.Y(0)], s = Math.sqrt(p.a / p.b);
      let h = LK.rejilla(K, PP);
      for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const z = vv(p, { x: i, y: j }); if (z) h += K.c(PP.X(i), PP.Y(j), 2.2, z > 0 ? 'fG' : 'fF'); }
      h += (v.x || v.y ? LK.flecha(K, O[0], O[1], PP.X(v.x), PP.Y(v.y), 'la', 'v') : '')
        + K.t(8, 16, `⟨u, v⟩ = ${p.a === 1 ? '' : p.a}u₁v₁ − ${p.b === 1 ? '' : p.b}u₂v₂`, 's ta', 'start') + K.t(332, 16, `⟨v, v⟩ = ${vv(p, v)}`, 's ta', 'end')
        + K.t(332, 254, 'amarillo: positivo   naranja: negativo', 's tm', 'end');
      return h + K.f(f, K.l(PP.X(-4), PP.Y(-4 * s), PP.X(4), PP.Y(4 * s), 'lo gr') + K.l(PP.X(-4), PP.Y(4 * s), PP.X(4), PP.Y(-4 * s), 'lo gr'));
    },
    lee: (v, p) => `$\\langle \\mathbf{v}, \\mathbf{v}\\rangle = ${p.a}(${v.x})^2 - ${p.b}(${v.y})^2 = ${vv(p, v)}$`,
    aviso: (v, p) => {
      if (!v.x && !v.y) return 'Con v = 0 siempre da cero: eso sí lo permite un producto interno. Busca un v distinto de cero.';
      return vv(p, v) > 0 ? `⟨v, v⟩ = ${vv(p, v)} es positivo: pesa más la primera componente. Sube la segunda.` : `⟨v, v⟩ = ${vv(p, v)} es negativo: pesa más la segunda componente.`;
    },
    bien: () => 'Un vector no nulo con «longitud» cero: la fórmula falla el axioma ⟨v, v⟩ > 0 y no es un producto interno.',
  });

  // ------------------------------------------- la mejor constante: proyectar f sobre las constantes
  // En [0, 1] con ⟨f, g⟩ = ∫ f·g, la constante c más cercana a f es ⟨f, 1⟩ / ⟨1, 1⟩ = ∫ f.  v { k } (c = k/den)   params { f, den, ini, Y }
  const cMejor = p => Math.round(ip(p.f, [1], [0, 1]) * p.den);
  const dist2 = (p, c) => ip(p.f.map((x, i) => (i ? x : x - c)), p.f.map((x, i) => (i ? x : x - c)), [0, 1]);
  const PC = p => FP([0, 1], p.Y, 240, 34, 150);
  XG.figura('lw-mejor-constante', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: 0, max: p.den, paso: 1, en: v => { const P = PC(p); return [P.X(1) + 14, P.Y(v.k / p.den)]; }, de: (x, y) => { const P = PC(p); return (P.Y(0) - y) / (P.Y(0) - P.Y(1)) * p.den; } }],
    ok: (v, p) => v.k === cMejor(p),
    sol: p => ({ k: cMejor(p) }),
    texto: p => `$c = \\int_0^1 f\\,dx = ${ftex(F(cMejor(p), p.den))}$`,
    alto: () => 34 + 150 + 40, pie: 'Sube o baja la recta horizontal.',
    dib(v, K, p, f) {
      const P = PC(p), c = v.k / p.den, cs = cMejor(p) / p.den, H = 224;
      let s = area(K, P, x => evP(p.f, x) - c) + ejes(K, P) + K.t(P.X(0) - 6, P.Y(1) + 4, '1', 's tm', 'end') + traza(K, P, x => evP(p.f, x), 'lg')
        + K.l(P.X(0), P.Y(c), P.X(1) + 14, P.Y(c), 'la') + K.t(8, 16, `f = ${pTxt(p.f)}   c = ${ft(c)}`, 's ta', 'start')
        + K.t(332, 16, `‖f − c‖² = ${ft(dist2(p, c))}`, 's ta', 'end');
      return s + K.f(f, K.l(P.X(0), P.Y(cs), P.X(1), P.Y(cs), 'lo gr') + K.t(8, H - 8, `c = ⟨f, 1⟩ / ⟨1, 1⟩ = ∫ f = ${ft(cs)}`, 's to', 'start'));
    },
    lee: (v, p) => `$\\|f - c\\|^2 = ${fx(dist2(p, v.k / p.den))}$`,
    aviso: (v, p) => {
      const c = v.k / p.den, sobra = ip(p.f, [1], [0, 1]) - c;
      return sobra > 0 ? `La curva queda más tiempo por encima de c = ${ft(c)}: sube la recta y ‖f − c‖² bajará.` : `La curva queda más tiempo por debajo de c = ${ft(c)}: baja la recta.`;
    },
    bien: () => 'La mejor constante es la proyección de f sobre las constantes: ⟨f, 1⟩ / ⟨1, 1⟩, el promedio de f.',
  });

  // -------------------------------------- en movimiento: el área del producto se barre hasta el valor elegido
  // tiro { q, f, g, I }: meta ⟨f, g⟩ = ∫ f·g (entero). Al soltar se barre el área de f·g.
  const PB = { y0: 0, top: 30, alto: 140 };
  XG.tiros('lw-barre-integral', {
    perilla: () => ({ et: 'valor de ⟨f, g⟩ = ∫ f·g', min: 0, max: 6, cara: v => v, lee: v => `⟨f, g⟩ = ${v}` }),
    meta: t => Math.round(ip(t.f, t.g, t.I)), alto: 196, ms: 1700, pie: 'Elige el valor y suelta.',
    dib(t, v, K, p, f) {
      const h = x => evP(t.f, x) * evP(t.g, x), top = Math.max(...Array.from({ length: 21 }, (_, k) => h(t.I[0] + (t.I[1] - t.I[0]) * k / 20))) * 1.1;
      const P = FP(t.I, [0, top], 220, PB.top, PB.alto, 150), M = ip(t.f, t.g, t.I);
      let s = ejes(K, P) + traza(K, P, h, 'lm') + K.t(8, 16, `f·g = ${pTxt(mulP(t.f, t.g))}`, 's ta', 'start');
      if (v == null) return s;
      const g = Math.min(1, f * 1.2), bien = v === Math.round(M), alt = v / (t.I[1] - t.I[0]);
      s = area(K, P, h, g) + s + K.r(296, PB.top + PB.alto - Math.min(PB.alto, alt / top * PB.alto), 22, Math.min(PB.alto, alt / top * PB.alto), bien && f >= 1 ? 'fo' : 'fh', 2)
        + K.t(307, PB.top + PB.alto + 16, v, 's ta');
      return s + K.f(f * 3 - 2, K.t(332, 16, `área = ${Math.round(M)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => (v > ip(t.f, t.g, t.I) ? `Con ${v} te pasaste: el área de f·g en el intervalo es menor.` : `Con ${v} te quedaste corto: el área de f·g es mayor.`),
    cuenta: t => `$\\langle f, g\\rangle = \\int_{${t.I[0]}}^{${t.I[1]}} ${pTex(mulP(t.f, t.g))}\\,dx = ${Math.round(ip(t.f, t.g, t.I))}$`,
  });
})();
;
//#archivo js/games/lin-escena-36.js
// Álgebra Lineal · juegos de la lección lin-36 «Matrices simétricas y teorema espectral» (spec 2026-12-07-curso-algebra-lineal).
// Una matriz simétrica vuelve el círculo unidad una elipse cuyos ejes son perpendiculares: son sus vectores propios, y los
// semiejes, sus valores propios. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con el kit LK y las piezas
// XPK; cuentas exactas con LK.F (los ángulos se comparan como enteros). Sin lienzo ni colores propios.
(() => {
  const F = LK.F, sg = x => LK.menos(String(x)), r2 = x => sg(Math.round(x * 100) / 100 + 0);
  const rad = g => g * Math.PI / 180;
  const ang = d => ((Math.round(Math.atan2(d[1], d[0]) * 180 / Math.PI) % 360) + 360) % 360;
  const num = M => M.map(r => r.map(x => LK.F.val(x)));
  const avN = (A, v) => [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];
  const vtx = v => `(${v.map(x => LK.ftxt(x)).join(', ')})`;
  const vtex = v => `(${v.map(x => LK.ftex(x)).join(', ')})`;
  const mtex = M => `\\begin{bmatrix} ${M.map(r => r.map(x => LK.ftex(x)).join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;
  // Ficha de texto («−4/5») a TeX.
  const tt = s => { const [a, b] = s.replace('−', '-').split('/'); return b ? LK.ftex(F(+a, +b)) : a; };
  const eqv = (u, v) => u.every((x, i) => F.eq(x, v[i]));
  // Imagen del círculo de radio r por la matriz M (2×2, números).
  const elipse = (K, P, M, cls, r = 1) => {
    const pts = [];
    for (let k = 0; k <= 72; k++) { const a = rad(k * 5), x = r * Math.cos(a), y = r * Math.sin(a); pts.push([P.X(M[0][0] * x + M[0][1] * y), P.Y(M[1][0] * x + M[1][1] * y)]); }
    return K.pl(pts, cls);
  };
  // Recta por el origen con dirección d, recortada al cuadro del plano.
  const eje = (K, P, d, cls) => {
    const L = Math.hypot(d[0], d[1]), u = [d[0] / L, d[1] / L];
    const lim = s => Math.min(...[0, 1].map(i => (Math.abs(u[i]) < 1e-9 ? Infinity : (s * u[i] > 0 ? [P.x1, P.y1][i] : -[P.x0, P.y0][i]) / Math.abs(u[i]))));
    const a = lim(1), b = lim(-1);
    return K.l(P.X(u[0] * a), P.Y(u[1] * a), P.X(-u[0] * b), P.Y(-u[1] * b), cls);
  };
  // Flecha recortada: si el vector se sale de radio R, se dibuja a escala.
  const corta = (v, R) => { const L = Math.hypot(v[0], v[1]); return L > R ? [v[0] * R / L, v[1] * R / L, true] : [v[0], v[1], false]; };

  // ------------------------------------------------------------- el eje de la elipse: girar u hasta que A·u siga su recta
  // A simétrica 2×2; se gira el vector unitario u (de 15 en 15 grados) hasta un eje de la elipse en que se vuelve el círculo.
  //   params { A, ev: [dos vectores propios enteros], lam: [sus valores], pide: índice del eje pedido, ini, mira, trampa, ok }
  const PE = LK.plano({ x0: -4.2, x1: 4.2, y0: -3.3, y1: 3.3 }, 170, 130, 37);
  const angs = d => [ang(d), (ang(d) + 180) % 360];
  XG.figura('lq-eje-elipse', {
    ini: p => ({ t: p.ini }),
    manijas: () => [{ k: 't', min: 0, max: 345, paso: 15, rot: () => 'u', en: v => [PE.X(Math.cos(rad(v.t))), PE.Y(Math.sin(rad(v.t)))],
      de: (x, y) => { let a = Math.atan2(PE.oy - y, x - PE.ox) * 180 / Math.PI; if (a < -7.5) a += 360; return a; } }],
    ok: (v, p) => angs(p.ev[p.pide]).includes(v.t),
    sol: p => ({ t: ang(p.ev[p.pide]) }),
    texto: p => { const a = ang(p.ev[p.pide]); return `$\\mathbf{u}$ a $${a}^\\circ$ o a $${(a + 180) % 360}^\\circ$: $A\\mathbf{u} = ${p.lam[p.pide]}\\,\\mathbf{u}$`; },
    alto: () => 260, pie: 'Gira u: la flecha A·u se mueve con él.',
    dib(v, K, p, f) {
      const A = num(p.A), u = [Math.cos(rad(v.t)), Math.sin(rad(v.t))], Au = avN(A, u);
      let h = LK.rejilla(K, PE, { sin: true }) + elipse(K, PE, [[1, 0], [0, 1]], 'lm d') + elipse(K, PE, A, 'la')
        + LK.mat(K, 34, 6, p.A, { et: 'A =' });
      h += K.f(f, p.ev.map((e, i) => eje(K, PE, e, i === p.pide ? 'lo d' : 'lm d')).join('')
        + p.ev.map((e, i) => { const L = Math.hypot(e[0], e[1]), w = [e[0] / L * Math.abs(p.lam[i]), e[1] / L * Math.abs(p.lam[i])]; return K.c(PE.X(w[0]), PE.Y(w[1]), 4, i === p.pide ? 'fO' : 'fM') + K.t(PE.X(w[0]) + 8, PE.Y(w[1]) - 6, `λ = ${sg(p.lam[i])}`, `s ${i === p.pide ? 'to' : 'tm'}`, 'start'); }).join(''));
      h += LK.flecha(K, PE.X(0), PE.Y(0), PE.X(Au[0]), PE.Y(Au[1]), 'lf', 'A·u') + LK.flecha(K, PE.X(0), PE.Y(0), PE.X(u[0]), PE.Y(u[1]), 'lg', '');
      const bien = angs(p.ev[p.pide]).includes(v.t);
      return h + K.f(f, K.t(332, 18, bien ? `A·u = ${sg(p.lam[p.pide])}·u ✓` : 'A·u sale de la recta de u ✗', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const Au = avN(num(p.A), [Math.cos(rad(v.t)), Math.sin(rad(v.t))]); return `$\\mathbf{u} = (\\cos ${v.t}^\\circ, \\operatorname{sen} ${v.t}^\\circ)$, $A\\mathbf{u} \\approx (${r2(Au[0]).replace('−', '-')}, ${r2(Au[1]).replace('−', '-')})$`; },
    aviso(v, p) {
      const A = num(p.A), u = [Math.cos(rad(v.t)), Math.sin(rad(v.t))], Au = avN(A, u);
      if (Math.abs(Au[0] * u[1] - Au[1] * u[0]) < 1e-9) return p.trampa;
      const g = Math.round(Math.acos(Math.max(-1, Math.min(1, (Au[0] * u[0] + Au[1] * u[1]) / Math.hypot(...Au)))) * 180 / Math.PI);
      return `${p.mira} Ahí A·u se separa ${g}° de la recta de u.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- el segundo eje: perpendicular al primero
  // Se da un vector propio q₁ de una simétrica; se arrastra la punta de v (entera) hasta un vector propio del otro valor.
  //   params { A, q1, l1, l2, q2 (solución), ini, mira, nulo, mismo, ok }
  const PS = LK.plano({ x0: -3.4, x1: 3.4, y0: -3.4, y1: 3.4 }, 176, 124, 34);
  const esPropio = (A, v, l) => (v[0] || v[1]) && eqv(LK.av(A, v), v.map(x => l * x));
  XG.figura('lq-segundo-eje', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-3, -3], max: [3, 3], paso: 1, rot: () => 'v', en: v => [PS.X(v.x), PS.Y(v.y)], de: (x, y) => [(x - PS.ox) / PS.u, (PS.oy - y) / PS.u] }],
    ok: (v, p) => !!esPropio(p.A, [v.x, v.y], p.l2),
    sol: p => ({ x: p.q2[0], y: p.q2[1] }),
    texto: p => `$\\mathbf{v} = (${p.q2.join(', ')})$ o su opuesto: $A\\mathbf{v} = ${p.l2}\\mathbf{v}$`,
    alto: () => 250, pie: 'Arrastra la punta de v.',
    dib(v, K, p, f) {
      const A = num(p.A), w = [v.x, v.y], Aw = avN(A, w), [ax, ay, esc] = corta(Aw, 3.3);
      let h = LK.rejilla(K, PS, { cada: 1 }) + eje(K, PS, p.q1, 'lg d') + LK.flecha(K, PS.X(0), PS.Y(0), PS.X(p.q1[0]), PS.Y(p.q1[1]), 'lg', 'q₁')
        + LK.mat(K, 34, 6, p.A, { et: 'A =' }) + K.t(8, 82, `A·q₁ = ${sg(p.l1)}·q₁`, 's tg', 'start');
      h += K.f(f, eje(K, PS, [-p.q1[1], p.q1[0]], 'lo d') + K.pl([[PS.X(0.3 * p.q1[0] / Math.hypot(...p.q1)), PS.Y(0.3 * p.q1[1] / Math.hypot(...p.q1))],
        [PS.X(0.3 * (p.q1[0] - p.q1[1]) / Math.hypot(...p.q1)), PS.Y(0.3 * (p.q1[1] + p.q1[0]) / Math.hypot(...p.q1))], [PS.X(-0.3 * p.q1[1] / Math.hypot(...p.q1)), PS.Y(0.3 * p.q1[0] / Math.hypot(...p.q1))]], 'lo'));
      if (v.x || v.y) h += LK.flecha(K, PS.X(0), PS.Y(0), PS.X(ax), PS.Y(ay), 'lf', esc ? 'A·v (a escala)' : 'A·v', { lado: -1 }) + LK.flecha(K, PS.X(0), PS.Y(0), PS.X(v.x), PS.Y(v.y), 'la', '');
      const d = p.q1[0] * v.x + p.q1[1] * v.y, bien = !!esPropio(p.A, w, p.l2);
      return h + K.f(f, K.t(332, 18, `q₁·v = ${sg(d)}`, `s ${d === 0 ? 'to' : 'tf'}`, 'end') + K.t(332, 36, bien ? `A·v = ${sg(p.l2)}·v ✓` : 'v no es el otro eje ✗', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$A\\mathbf{v} = A(${v.x}, ${v.y}) = ${vtex(LK.av(p.A, [v.x, v.y]))}$`,
    aviso(v, p) {
      if (!v.x && !v.y) return p.nulo;
      if (p.q1[0] * v.y - p.q1[1] * v.x === 0) return p.mismo;
      return `${p.mira} Ahora q₁·v = ${sg(p.q1[0] * v.x + p.q1[1] * v.y)}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- Q y D: normalizar los vectores propios y ordenar los valores
  // Se dan A (simétrica 2×2) y dos vectores propios v₁, v₂; la segunda columna de Q ya está. Se arrastran la primera columna
  // de Q (v₁ normalizado) y la diagonal de D (en el orden de las columnas).  params { A, v1, v2, q2: [texto, texto], fichas,
  // metas: [q₁₁, q₂₁, d₁, d₂], mira, trampas, ok }
  const corchetes = (K, x0, x1, y0, y1) => K.pl([[x0 + 6, y0], [x0, y0], [x0, y1], [x0 + 6, y1]], 'lk-cb') + K.pl([[x1 - 6, y0], [x1, y0], [x1, y1], [x1 - 6, y1]], 'lk-cb');
  XG.rotula('lq-arma-q-d', {
    slots: () => [{ x: 206, y: 40, w: 54, h: 36 }, { x: 206, y: 84, w: 54, h: 36 }, { x: 206, y: 150, w: 54, h: 36 }, { x: 270, y: 194, w: 54, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 232,
    texto: p => `$\\mathbf{q}_1 = (${tt(p.metas[0])}, ${tt(p.metas[1])})$, $D = \\operatorname{diag}(${tt(p.metas[2])}, ${tt(p.metas[3])})$`,
    fondo(K, p, f) {
      const P = LK.plano({ x0: -5, x1: 5, y0: -5, y1: 5 }, 82, 168, 8.5);
      let h = LK.mat(K, 44, 6, p.A, { et: 'A =' })
        + K.l(P.X(-5), P.Y(0), P.X(5), P.Y(0), 'lm') + K.l(P.X(0), P.Y(-5), P.X(0), P.Y(5), 'lm')
        + LK.flecha(K, P.X(0), P.Y(0), P.X(p.v1[0]), P.Y(p.v1[1]), 'la', '') + LK.flecha(K, P.X(0), P.Y(0), P.X(p.v2[0]), P.Y(p.v2[1]), 'lg', '')
        + K.t(8, 82, `v₁ = ${vtx(p.v1)}`, 's ta', 'start') + K.t(8, 100, `v₂ = ${vtx(p.v2)}`, 's tg', 'start');
      h += K.t(166, 67, 'Q =', 'tm', 'end') + corchetes(K, 172, 300, 18, 106) + K.t(270, 45, p.q2[0], '') + K.t(270, 89, p.q2[1], '')
        + K.t(166, 177, 'D =', 'tm', 'end') + corchetes(K, 172, 300, 128, 216) + K.t(270, 155, '0', '') + K.t(206, 199, '0', '');
      return h + K.f(f, K.t(8, 226, 'A = Q·D·Qᵀ, con Qᵀ·Q = I ✓', 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- la suma espectral: a·P₁ + b·P₂ = A
  // P₁ y P₂ proyectan sobre las rectas de q₁ y q₂. Dos reglas fijan a y b; la elipse y las flechas a·q̂₁, b·q̂₂ responden.
  //   params { A, q: [q1, q2], l: [a, b] solución, ini: [a, b], rng: [min, max], mira, trampa, ok }
  const PP = LK.plano({ x0: -6.2, x1: 6.2, y0: -6.2, y1: 6.2 }, 94, 104, 12.5);
  const proyM = q => { const n = LK.dot(q, q); return [[F.div(q[0] * q[0], n), F.div(q[0] * q[1], n)], [F.div(q[1] * q[0], n), F.div(q[1] * q[1], n)]]; };
  const suma = (p, a, b) => { const P1 = proyM(p.q[0]), P2 = proyM(p.q[1]); return P1.map((r, i) => r.map((x, j) => F.add(F.mul(a, x), F.mul(b, P2[i][j])))); };
  XG.figura('lq-suma-espectral', {
    ini: p => ({ a: p.ini[0], b: p.ini[1] }),
    manijas: p => [{ k: 'a', min: p.rng[0], max: p.rng[1], paso: 1, et: 'a: lo que se estira sobre q₁' }, { k: 'b', min: p.rng[0], max: p.rng[1], paso: 1, et: 'b: lo que se estira sobre q₂' }],
    ok: (v, p) => suma(p, v.a, v.b).every((r, i) => eqv(r, p.A[i])),
    sol: p => ({ a: p.l[0], b: p.l[1] }),
    texto: p => `$a = ${p.l[0]}$, $b = ${p.l[1]}$: $A = ${p.l[0]}P_1 + (${p.l[1]})P_2$`,
    alto: () => 300,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), M = num(suma(p, a, b)), [q1, q2] = p.q, n1 = Math.hypot(...q1), n2 = Math.hypot(...q2);
      let h = eje(K, PP, q1, 'lm d') + eje(K, PP, q2, 'lm d') + K.l(PP.X(-6.2), PP.Y(0), PP.X(6.2), PP.Y(0), 'ls') + K.l(PP.X(0), PP.Y(-6.2), PP.X(0), PP.Y(6.2), 'ls')
        + elipse(K, PP, [[1, 0], [0, 1]], 'lm d') + elipse(K, PP, M, 'la')
        + LK.flecha(K, PP.X(0), PP.Y(0), PP.X(a * q1[0] / n1), PP.Y(a * q1[1] / n1), 'lg', 'a·q̂₁') + LK.flecha(K, PP.X(0), PP.Y(0), PP.X(b * q2[0] / n2), PP.Y(b * q2[1] / n2), 'lo', 'b·q̂₂', { lado: -1 });
      h += LK.mat(K, 240, 4, p.A, { et: 'A =' }) + K.t(190, 78, `q₁ = ${vtx(q1)}`, 's tg', 'start') + K.t(190, 96, `q₂ = ${vtx(q2)}`, 's to', 'start')
        + K.t(190, 124, 'a·P₁ + b·P₂ =', 's tm', 'start');
      const R = suma(p, a, b), bien = R.every((r, i) => eqv(r, p.A[i]));
      return h + K.f(f, LK.mat(K, 240, 132, R, { cls: (i, j) => (F.eq(R[i][j], p.A[i][j]) ? 'to' : 'tf') }) + K.t(332, 198, bien ? 'la suma da A ✓' : 'la suma no da A ✗', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$${v.a}P_1 + (${v.b})P_2 = ${mtex(suma(p, v.a, v.b))}$`,
    aviso: (v, p) => (v.a === p.l[1] && v.b === p.l[0] ? p.trampa : `${p.mira} Con a = ${sg(v.a)} y b = ${sg(v.b)} la casilla de arriba a la izquierda da ${LK.ftxt(suma(p, v.a, v.b)[0][0])}.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- el tercer eje en el espacio
  // A simétrica 3×3 con dos vectores propios dados; se arrastran las entradas del tercero (perpendicular a los dos; vale
  // también su opuesto) y su valor propio (por la traza).  params { A, q1, q2, l1, l2, metas: [x, y, z, λ₃], fichas, mira, trampas, ok }
  const opuesto = s => (s === '0' ? '0' : s.startsWith('−') ? s.slice(1) : `−${s}`);
  const juzga3 = (q, p) => {
    const v = q.slice(0, 3).map(l => l[0]), igual = v.every((x, i) => x === p.metas[i]) || v.every((x, i) => x === opuesto(p.metas[i]));
    return [0, 1, 2].map(i => igual || v[i] === p.metas[i]).concat(q[3][0] === p.metas[3]);
  };
  const C3 = LK.p3({ cx: 86, cy: 140, u: 26, az: 35, el: 22 });
  XG.rotula('lq-tercer-eje', {
    slots: () => [{ x: 214, y: 156, w: 40, h: 32 }, { x: 260, y: 156, w: 40, h: 32 }, { x: 306, y: 156, w: 40, h: 32 }, { x: 266, y: 206, w: 56, h: 34 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 236, juzga: juzga3,
    texto: p => `$\\mathbf{q}_3 = (${p.metas.slice(0, 3).join(', ').replace(/−/g, '-')})$ (o su opuesto) y $\\lambda_3 = ${p.metas[3].replace('−', '-')}$`,
    fondo(K, p, f) {
      const un = (q, s) => { const L = Math.hypot(...q); return q.map(x => x / L * s); };
      const q3 = p.metas.slice(0, 3).map(s => Number(s.replace('−', '-')));
      let h = LK.ejes3(K, C3, 2.4) + LK.flecha3(K, C3, [0, 0, 0], un(p.q1, 2.2), 'la', 'q₁') + LK.flecha3(K, C3, [0, 0, 0], un(p.q2, 2.2), 'lg', 'q₂');
      h += LK.mat(K, 214, 4, p.A, { et: 'A =' })
        + K.t(178, 100, `q₁ = ${vtx(p.q1)}, λ₁ = ${sg(p.l1)}`, 's ta', 'start') + K.t(178, 118, `q₂ = ${vtx(p.q2)}, λ₂ = ${sg(p.l2)}`, 's tg', 'start')
        + K.t(190, 161, 'q₃ =', 'tm', 'end') + K.t(234, 211, 'λ₃ =', 'tm', 'end');
      return h + K.f(f, LK.flecha3(K, C3, [0, 0, 0], un(q3, 2.2), 'lo', 'q₃') + K.t(8, 228, 'q₃ ⟂ q₁ y q₃ ⟂ q₂; λ₁ + λ₂ + λ₃ = traza', 's to', 'start'));
    },
    aviso: (q, p) => { const j = juzga3(q, p), i = j.findIndex(x => !x); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- A·x por partes: proyectar, estirar y sumar
  // Se ve x descompuesto sobre los ejes q₁, q₂ de una simétrica; se arrastra el punto donde cae A·x.
  //   params { A, q: [q1, q2], l: [λ₁, λ₂], x, B: { x0, x1, y0, y1 }, o: [ox, oy, u], ini, mira, trampa, quieto, ok }
  const comp = (p, i) => F.div(LK.dot(p.x, p.q[i]), LK.dot(p.q[i], p.q[i]));
  const Ax = p => LK.av(p.A, p.x);
  XG.figura('lq-estira-componentes', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: p => { const P = LK.plano(p.B, ...p.o); return [{ k: ['x', 'y'], min: [p.B.x0, p.B.y0], max: [p.B.x1, p.B.y1], paso: 1, en: v => [P.X(v.x), P.Y(v.y)], de: (x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u] }]; },
    ok: (v, p) => eqv([v.x, v.y], Ax(p)),
    sol: p => { const r = Ax(p); return { x: F.val(r[0]), y: F.val(r[1]) }; },
    texto: p => `$A\\mathbf{x} = ${vtex(Ax(p))}$`,
    alto: () => 244, pie: 'Arrastra el punto adonde crees que cae A·x.',
    dib(v, K, p, f) {
      const P = LK.plano(p.B, ...p.o), [q1, q2] = p.q, c = [0, 1].map(i => F.val(comp(p, i))), x = p.x;
      const P1 = [c[0] * q1[0], c[0] * q1[1]], P2 = [c[1] * q2[0], c[1] * q2[1]];
      let h = LK.rejilla(K, P) + eje(K, P, q1, 'lm d') + eje(K, P, q2, 'lm d');
      h += K.l(P.X(P1[0]), P.Y(P1[1]), P.X(x[0]), P.Y(x[1]), 'lg d') + K.l(P.X(P2[0]), P.Y(P2[1]), P.X(x[0]), P.Y(x[1]), 'lg d')
        + K.c(P.X(P1[0]), P.Y(P1[1]), 3, 'fG') + K.c(P.X(P2[0]), P.Y(P2[1]), 3, 'fG')
        + LK.flecha(K, P.X(0), P.Y(0), P.X(x[0]), P.Y(x[1]), 'lg', 'x');
      h += LK.mat(K, 270, 30, p.A) + K.t(301, 20, 'A', 's tm') + K.t(301, 104, `q₁ = ${vtx(q1)}`, 's tm') + K.t(301, 122, `q₂ = ${vtx(q2)}`, 's tm')
        + K.t(301, 144, `λ₁ = ${sg(p.l[0])}`, 's tm') + K.t(301, 162, `λ₂ = ${sg(p.l[1])}`, 's tm');
      const r = Ax(p).map(F.val), S1 = P1.map(z => z * p.l[0]), S2 = P2.map(z => z * p.l[1]), bien = v.x === r[0] && v.y === r[1];
      h += K.f(f, LK.flecha(K, P.X(0), P.Y(0), P.X(S1[0]), P.Y(S1[1]), 'lo', '') + LK.flecha(K, P.X(0), P.Y(0), P.X(S2[0]), P.Y(S2[1]), 'lo', '')
        + K.l(P.X(S1[0]), P.Y(S1[1]), P.X(r[0]), P.Y(r[1]), 'lo d') + K.l(P.X(S2[0]), P.Y(S2[1]), P.X(r[0]), P.Y(r[1]), 'lo d') + K.c(P.X(r[0]), P.Y(r[1]), 6, 'fO')
        + K.t(301, 190, bien ? 'cae ahí ✓' : 'no cae ahí ✗', `s ${bien ? 'to' : 'tf'}`));
      return h + LK.flecha(K, P.X(0), P.Y(0), P.X(v.x), P.Y(v.y), 'la', 'A·x', { lado: -1 });
    },
    lee: (v, p) => `$A\\mathbf{x} = ${p.l[0]} \\cdot ${LK.ftex(comp(p, 0))}\\,\\mathbf{q}_1 + (${p.l[1]}) \\cdot ${LK.ftex(comp(p, 1))}\\,\\mathbf{q}_2 = ${vtex(Ax(p))}$; tu punto: $(${v.x}, ${v.y})$`,
    aviso(v, p) {
      if (v.x === p.x[0] && v.y === p.x[1]) return p.quieto;
      const t = [0, 1].map(i => p.q[0][i] * F.val(comp(p, 0)) * p.l[1] + p.q[1][i] * F.val(comp(p, 1)) * p.l[0]);
      if (v.x === t[0] && v.y === t[1]) return p.trampa;
      return p.mira;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- en movimiento: A^k x sin multiplicar matrices
  // q₁ = (1, 1) y q₂ = (1, −1) son los ejes de A; x = c₁q₁ + c₂q₂. Al soltar, el punto salta k veces: A^k x = c₁λ₁^k q₁ + c₂λ₂^k q₂.
  //   tiro { q, l: [λ₁, λ₂], c: [c₁, c₂], k, i (coordenada pedida: 0 = x, 1 = y), min, max, et }
  const QQ = [[1, 1], [1, -1]];
  const camino = t => [...Array(t.k + 1).keys()].map(j => [0, 1].map(i => t.c[0] * t.l[0] ** j * QQ[0][i] + t.c[1] * t.l[1] ** j * QQ[1][i]));
  const metaP = t => camino(t)[t.k][t.i];
  XG.tiros('lq-potencia-espectral', {
    perilla: t => ({ et: t.et, min: t.min, max: t.max, cara: v => v, lee: v => `${t.i ? 'y' : 'x'} = ${sg(v)}` }),
    meta: t => metaP(t), alto: 236, ms: 1800, pie: 'Fija la coordenada y suelta: el punto salta k veces.',
    dib(t, v, K, p, f) {
      const pts = camino(t), xs = pts.map(q => q[0]).concat(t.i ? [] : [t.min, t.max]), ys = pts.map(q => q[1]).concat(t.i ? [t.min, t.max] : []);
      const x0 = Math.min(0, ...xs) - 1, x1 = Math.max(0, ...xs) + 1, y0 = Math.min(0, ...ys) - 1, y1 = Math.max(0, ...ys) + 1;
      const u = Math.min(300 / (x1 - x0), 180 / (y1 - y0)), P = LK.plano({ x0, x1, y0, y1 }, 20 - x0 * u, 214 + y0 * u, u);
      let h = K.l(P.X(x0), P.Y(0), P.X(x1), P.Y(0), 'lm') + K.l(P.X(0), P.Y(y0), P.X(0), P.Y(y1), 'lm') + eje(K, P, QQ[0], 'ls d') + eje(K, P, QQ[1], 'ls d')
        + K.t(332, 16, `λ₁ = ${sg(t.l[0])} sobre q₁ = (1, 1), λ₂ = ${sg(t.l[1])} sobre q₂ = (1, −1)`, 's tm', 'end')
        + K.c(P.X(pts[0][0]), P.Y(pts[0][1]), 5, 'fG') + K.t(P.X(pts[0][0]) + 8, P.Y(pts[0][1]) - 8, 'x', 's tg', 'start');
      if (v == null) return h;
      h += t.i ? K.l(P.X(x0), P.Y(v), P.X(x1), P.Y(v), 'la d') + K.t(P.X(x1), P.Y(v) - 5, `y = ${sg(v)}`, 's ta', 'end')
        : K.l(P.X(v), P.Y(y0), P.X(v), P.Y(y1), 'la d') + K.t(P.X(v) + 5, P.Y(y1) + 12, `x = ${sg(v)}`, 's ta', 'start');
      const s = f * t.k, j = Math.min(t.k - 1, Math.floor(s)), e = s - j, a = pts[j], b = pts[j + 1], q = [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e];
      for (let m = 1; m <= j; m++) h += K.l(P.X(pts[m - 1][0]), P.Y(pts[m - 1][1]), P.X(pts[m][0]), P.Y(pts[m][1]), 'lf') + K.c(P.X(pts[m][0]), P.Y(pts[m][1]), 3, 'fF');
      h += K.l(P.X(a[0]), P.Y(a[1]), P.X(q[0]), P.Y(q[1]), 'lf') + K.c(P.X(q[0]), P.Y(q[1]), 6, 'fF');
      if (f >= 1) { const bien = v === metaP(t); h += K.c(P.X(pts[t.k][0]), P.Y(pts[t.k][1]), 8, bien ? 'fO' : 'fF') + K.t(170, 232, `A${t.k > 1 ? ['', '', '²', '³', '⁴'][t.k] : ''}x = (${pts[t.k].map(sg).join(', ')}) ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`); }
      return h;
    },
    falla(t, v) {
      const m = metaP(t);
      return v < m ? 'Te quedaste corto: cada componente se multiplica por su λ elevado a la k, no por λ una sola vez.'
        : 'Te pasaste: revisa el signo de λ₂ elevado a la k y suma las dos partes.';
    },
    cuenta: t => { const pts = camino(t), r = pts[t.k]; return `$A^{${t.k}}\\mathbf{x} = ${t.c[0]} \\cdot (${t.l[0]})^{${t.k}}\\,\\mathbf{q}_1 ${t.c[1] < 0 ? '-' : '+'} ${Math.abs(t.c[1])} \\cdot (${t.l[1]})^{${t.k}}\\,\\mathbf{q}_2 = (${r.join(', ')})$`; },
  });
})();
;
//#archivo js/games/lin-escena-37.js
// Álgebra Lineal · juegos de la lección lin-37 «Formas cuadráticas y cónicas» (spec 2026-12-07-curso-algebra-lineal).
// Una forma cuadrática q(x) = xᵀAx tiene su matriz simétrica; girar los ejes a los vectores propios de A borra el término
// cruzado, y sus valores propios dicen la forma de las curvas y superficies de nivel. Armazones de figura-kit.js (XG.figura,
// XG.rotula, XG.tiros) con el kit LK y las piezas XPK; cuentas exactas con LK.F. Sin lienzo ni colores propios.
(() => {
  const F = LK.F, sg = x => LK.menos(String(x)), r2 = x => sg(Math.round(x * 100) / 100 + 0);
  const rad = g => g * Math.PI / 180;
  const ang = d => ((Math.round(Math.atan2(d[1], d[0]) * 180 / Math.PI) % 360) + 360) % 360;
  const num = M => M.map(r => r.map(x => F.val(x)));
  const qN = (A, d) => A[0][0] * d[0] * d[0] + 2 * A[0][1] * d[0] * d[1] + A[1][1] * d[1] * d[1];
  const vtx = v => `(${v.map(x => LK.ftxt(x)).join(', ')})`;
  const tt = s => { const [a, b] = s.replace('−', '-').split('/'); return b ? LK.ftex(F(+a, +b)) : a; };
  // Polinomio a x² + b xy + c y² en texto de la escena (con «−») o en TeX.
  const forma = ([a, b, c], tex = false) => {
    const m = tex ? '-' : '−', sq = tex ? '^2' : '²';
    let s = '';
    [[a, `x${sq}`], [b, 'xy'], [c, `y${sq}`]].forEach(([k, t]) => {
      if (!k) return;
      const n = `${Math.abs(k) === 1 ? '' : Math.abs(k)}${t}`;
      s += s ? ` ${k < 0 ? m : '+'} ${n}` : `${k < 0 ? m : ''}${n}`;
    });
    return s || '0';
  };
  // Curva de nivel xᵀAx = c (A numérica 2×2): en cada dirección d, el radio r con r²·q(d) = c; se corta donde se sale de R.
  function nivel(K, P, A, c, cls, R) {
    let h = '', seg = [];
    const cierra = () => { if (seg.length > 1) h += K.pl(seg, cls); seg = []; };
    for (let k = 0; k <= 240; k++) {
      const a = rad(k * 1.5), d = [Math.cos(a), Math.sin(a)], q = qN(A, d);
      if (q * c > 1e-9 && Math.sqrt(c / q) <= R) { const r = Math.sqrt(c / q); seg.push([P.X(r * d[0]), P.Y(r * d[1])]); } else cierra();
    }
    cierra();
    return h;
  }
  const eje = (K, P, d, cls) => {
    const L = Math.hypot(d[0], d[1]), u = [d[0] / L, d[1] / L];
    const lim = s => Math.min(...[0, 1].map(i => (Math.abs(u[i]) < 1e-9 ? Infinity : (s * u[i] > 0 ? [P.x1, P.y1][i] : -[P.x0, P.y0][i]) / Math.abs(u[i]))));
    const a = lim(1), b = lim(-1);
    return K.l(P.X(u[0] * a), P.Y(u[1] * a), P.X(-u[0] * b), P.Y(-u[1] * b), cls);
  };
  const corchetes = (K, x0, x1, y0, y1) => K.pl([[x0 + 6, y0], [x0, y0], [x0, y1], [x0 + 6, y1]], 'lk-cb') + K.pl([[x1 - 6, y0], [x1, y0], [x1, y1], [x1 - 6, y1]], 'lk-cb');
  const aviso1 = (q, p) => { const i = (p.metas || metasF(p)).findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };

  // ------------------------------------------------------------- la matriz de la forma: el término cruzado se reparte
  // q = a x² + b xy + c y²; se arrastran las cuatro entradas de su matriz simétrica. Al comprobar salen dos curvas de nivel.
  //   params { co: [a, b, c], niveles: [c₁, c₂], fichas, mira, trampas, ok } (metas = [a, b/2, b/2, c])
  const metasF = p => [p.co[0], F(p.co[1], 2), F(p.co[1], 2), p.co[2]].map(x => LK.ftxt(x));
  const PF = LK.plano({ x0: -3.2, x1: 3.2, y0: -3.2, y1: 3.2 }, 274, 126, 17);
  XG.rotula('lq-forma-matriz', {
    slots: () => [{ x: 108, y: 82, w: 54, h: 38 }, { x: 170, y: 82, w: 54, h: 38 }, { x: 108, y: 130, w: 54, h: 38 }, { x: 170, y: 130, w: 54, h: 38 }],
    fichas: p => p.fichas, metas: p => metasF(p), alto: () => 220,
    texto: p => { const m = metasF(p).map(tt); return `$A = \\begin{bmatrix} ${m[0]} & ${m[1]} \\\\ ${m[2]} & ${m[3]} \\end{bmatrix}$`; },
    fondo(K, p, f) {
      const m = metasF(p), A = [[p.co[0], p.co[1] / 2], [p.co[1] / 2, p.co[2]]];
      let h = K.t(170, 22, `q(x, y) = ${forma(p.co)}`, '') + K.t(70, 112, 'A =', 'tm', 'end') + corchetes(K, 76, 202, 58, 154)
        + K.t(140, 186, 'q = xᵀ A x', 's tm') + K.t(140, 204, 'A simétrica: a₁₂ = a₂₁', 's tm');
      return h + K.f(f, K.l(PF.X(-3.2), PF.Y(0), PF.X(3.2), PF.Y(0), 'ls') + K.l(PF.X(0), PF.Y(-3.2), PF.X(0), PF.Y(3.2), 'ls')
        + p.niveles.map((c, i) => nivel(K, PF, A, c, i ? 'lg' : 'la', 3.2)).join('')
        + K.t(274, 196, `curvas q = ${p.niveles.join(' y ')}`, 's tm') + K.t(274, 214, `a₁₂ = a₂₁ = ${m[1]} ✓`, 's to'));
    },
    aviso: aviso1, bien: p => p.ok,
  });

  // ------------------------------------------------------------- girar los ejes hasta borrar el término cruzado
  // Una cónica xᵀAx = c y unos ejes nuevos y₁, y₂ que se giran (de 15 en 15 grados). En los ejes de A el término y₁y₂ se va.
  //   params { A, c, ev: [dos vectores propios enteros], ini, R, mira, ok }
  const PG = LK.plano({ x0: -5.4, x1: 5.4, y0: -4.1, y1: 4.1 }, 170, 132, 30);
  const giro = (A, t) => { const e1 = [Math.cos(rad(t)), Math.sin(rad(t))], e2 = [-e1[1], e1[0]];
    const B = (u, w) => u[0] * (A[0][0] * w[0] + A[0][1] * w[1]) + u[1] * (A[1][0] * w[0] + A[1][1] * w[1]);
    return [B(e1, e1), 2 * B(e1, e2), B(e2, e2)]; };
  const angs180 = p => p.ev.map(e => ang(e) % 180);
  const limpio = x => (Math.abs(x) < 1e-9 ? 0 : x);
  XG.figura('lq-gira-conica', {
    ini: p => ({ t: p.ini }),
    manijas: () => [{ k: 't', min: 0, max: 165, paso: 15, rot: () => 'y₁', en: v => [PG.X(3 * Math.cos(rad(v.t))), PG.Y(3 * Math.sin(rad(v.t)))],
      de: (x, y) => { let a = Math.atan2(PG.oy - y, x - PG.ox) * 180 / Math.PI; if (a < -7.5) a += 180; if (a >= 172.5) a -= 180; if (a < -7.5) a += 180; return a; } }],
    ok: (v, p) => angs180(p).includes(v.t),
    sol: p => ({ t: Math.min(...angs180(p)) }),
    texto: p => { const t = Math.min(...angs180(p)), [a, , c] = giro(num(p.A), t); return `$\\theta = ${t}^\\circ$: $${Math.round(a)}y_1^2 ${c < 0 ? '-' : '+'} ${Math.abs(Math.round(c))}y_2^2 = ${p.c}$`; },
    alto: () => 264, pie: 'Gira el eje y₁: el y₂ lo acompaña.',
    dib(v, K, p, f) {
      const A = num(p.A), e1 = [Math.cos(rad(v.t)), Math.sin(rad(v.t))];
      let h = LK.rejilla(K, PG, { sin: true }) + nivel(K, PG, A, p.c, 'lf gr', 5.4)
        + K.t(8, 18, `${forma([A[0][0], 2 * A[0][1], A[1][1]])} = ${p.c}`, 's tf', 'start');
      h += eje(K, PG, e1, 'la') + eje(K, PG, [-e1[1], e1[0]], 'lg')
        + K.t(PG.X(4.6 * e1[0]) + 6, PG.Y(4.6 * e1[1]) - 6, 'y₁', 's ta', 'start') + K.t(PG.X(-3.6 * e1[1]) + 6, PG.Y(3.6 * e1[0]) - 6, 'y₂', 's tg', 'start');
      const [a, b, c] = giro(A, v.t).map(limpio), bien = angs180(p).includes(v.t);
      return h + K.f(f, K.r(150, 236, 182, 24, 'fc', 6) + K.t(241, 253, `${r2(a)}y₁² ${b < 0 ? '−' : '+'} ${r2(Math.abs(b))}y₁y₂ ${c < 0 ? '−' : '+'} ${r2(Math.abs(c))}y₂²`, `s ${bien ? 'to' : 'tf'}`));
    },
    lee: (v, p) => { const [a, b, c] = giro(num(p.A), v.t).map(limpio); return `Con $\\theta = ${v.t}^\\circ$: $${r2(a).replace('−', '-')}y_1^2 ${b < 0 ? '-' : '+'} ${r2(Math.abs(b))}y_1y_2 ${c < 0 ? '-' : '+'} ${r2(Math.abs(c))}y_2^2 = ${p.c}$`; },
    aviso: (v, p) => `${p.mira} Con θ = ${v.t}° el término y₁y₂ todavía vale ${r2(limpio(giro(num(p.A), v.t)[1]))}.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- la frontera de lo definido positivo
  // q = a x² + 2k·xy + d y², con k ≥ 0 en una regla. Las curvas de nivel pasan de elipses a rectas y a hipérbolas.
  //   params { a, d, k (solución), ini, max, menos, mas, ok }
  const PD = LK.plano({ x0: -7, x1: 7, y0: -4.4, y1: 4.4 }, 170, 116, 22);
  const lams = (p, k) => { const m = (p.a + p.d) / 2, r = Math.sqrt(((p.a - p.d) / 2) ** 2 + k * k); return [m + r, m - r]; };
  XG.figura('lq-frontera-definida', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'k, la mitad del coeficiente de xy' }],
    ok: (v, p) => v.k === p.k,
    sol: p => ({ k: p.k }),
    texto: p => `$k = ${p.k}$: $\\det A = ${p.a} \\cdot ${p.d} - ${p.k}^2 = 0$`,
    alto: () => 272,
    dib(v, K, p, f) {
      const k = Math.round(v.k), A = [[p.a, k], [k, p.d]], [l1, l2] = lams(p, k), det = p.a * p.d - k * k;
      let h = K.l(PD.X(-7), PD.Y(0), PD.X(7), PD.Y(0), 'ls') + K.l(PD.X(0), PD.Y(-4.4), PD.X(0), PD.Y(4.4), 'ls')
        + [p.a * 1.5, p.a * 6].map((c, i) => nivel(K, PD, A, c, i ? 'la' : 'la gr', 5) + nivel(K, PD, A, -c, i ? 'lf' : 'lf gr', 5)).join('')
        + K.r(6, 4, 164, 24, 'fc', 6) + K.t(12, 21, `q = ${forma([p.a, 2 * k, p.d])}`, 's', 'start');
      return h + K.f(f, K.r(188, 4, 146, 44, 'fc', 6) + K.t(328, 21, `λ = ${r2(l1)} y ${r2(l2)}`, 's', 'end')
        + K.t(328, 40, `det A = ${sg(det)} ${det === 0 ? '✓' : '✗'}`, `s ${det === 0 ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const [l1, l2] = lams(p, v.k); return `$\\det A = ${p.a} \\cdot ${p.d} - ${v.k}^2 = ${p.a * p.d - v.k * v.k}$; $\\lambda \\approx ${r2(l1).replace('−', '-')}$ y $${r2(l2).replace('−', '-')}$`; },
    aviso: (v, p) => `${v.k < p.k ? p.menos : p.mas} Con k = ${v.k}, det A = ${sg(p.a * p.d - v.k * v.k)}.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- la ecuación en los ejes principales
  // Cónica xᵀAx = c con sus ejes y₁ (q₁) y y₂ (q₂) dibujados; se arrastran los coeficientes λ₁, λ₂ y los dos semiejes.
  //   params { A, c, q: [q1, q2], metas: [λ₁, λ₂, s₁, s₂], fichas, mira, trampas, ok }
  const plR = p => { const s = p.metas.slice(2).map(x => F.val(F(...x.replace('−', '-').split('/').map(Number)))), R = Math.max(...s) + 0.6; return [LK.plano({ x0: -R, x1: R, y0: -R, y1: R }, 86, 122, 70 / R), R, s]; };
  XG.rotula('lq-ecuacion-principal', {
    slots: () => [{ x: 212, y: 66, w: 52, h: 36 }, { x: 212, y: 112, w: 52, h: 36 }, { x: 296, y: 168, w: 52, h: 34 }, { x: 296, y: 212, w: 52, h: 34 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 236,
    texto: p => `$${tt(p.metas[0])}y_1^2 + ${tt(p.metas[1])}y_2^2 = ${p.c}$; semiejes $${tt(p.metas[2])}$ y $${tt(p.metas[3])}$`,
    fondo(K, p, f) {
      const A = num(p.A), [PR, R, s] = plR(p), [q1, q2] = p.q, n1 = Math.hypot(...q1), n2 = Math.hypot(...q2);
      let h = K.t(240, 22, `${forma([A[0][0], 2 * A[0][1], A[1][1]])} = ${p.c}`, '')
        + K.l(PR.X(-R), PR.Y(0), PR.X(R), PR.Y(0), 'ls') + K.l(PR.X(0), PR.Y(-R), PR.X(0), PR.Y(R), 'ls')
        + eje(K, PR, q1, 'la') + eje(K, PR, q2, 'lg')
        + K.t(PR.X(0.86 * R * q1[0] / n1) + 6, PR.Y(0.86 * R * q1[1] / n1) - 4, 'y₁', 's ta', 'start') + K.t(PR.X(0.86 * R * q2[0] / n2) + 6, PR.Y(0.86 * R * q2[1] / n2) - 4, 'y₂', 's tg', 'start')
        + K.t(8, 228, `y₁ sobre ${vtx(q1)}, y₂ sobre ${vtx(q2)}`, 's tm', 'start')
        + K.t(244, 71, 'y₁²   +', '', 'start') + K.t(244, 117, `y₂²   = ${p.c}`, '', 'start')
        + K.t(174, 173, 'semieje en y₁:', 's tm', 'start') + K.t(174, 217, 'semieje en y₂:', 's tm', 'start');

      return h + K.f(f, nivel(K, PR, A, p.c, 'lo gr', R)
        + K.c(PR.X(s[0] * q1[0] / n1), PR.Y(s[0] * q1[1] / n1), 4, 'fO') + K.c(PR.X(s[1] * q2[0] / n2), PR.Y(s[1] * q2[1] / n2), 4, 'fO'));
    },
    aviso: aviso1, bien: p => p.ok,
  });

  // ------------------------------------------------------------- el vértice, en la rejilla de los ejes principales
  // La rejilla girada de los ejes y₁, y₂ (vectores propios de A); la cónica xᵀAx = c no se ve hasta comprobar. Se arrastra el
  // punto a un extremo del eje pedido.  params { A, c, q: [q1, q2], lam: [λ₁, λ₂], sols: [[a, b], …], trampas: [[a, b], …],
  // ini, mira, trampa, ok }
  const OV = [170, 131], UV = 26;
  const base = p => p.q.map(q => { const L = Math.hypot(...q); return [q[0] / L, q[1] / L]; });
  const pantalla = (p, a, b) => { const [e1, e2] = base(p); return [OV[0] + UV * (a * e1[0] + b * e2[0]), OV[1] - UV * (a * e1[1] + b * e2[1])]; };
  const esta = (L, a, b) => L.some(([x, y]) => x === a && y === b);
  XG.figura('lq-vertice-rotado', {
    ini: p => ({ a: p.ini[0], b: p.ini[1] }),
    manijas: p => [{ k: ['a', 'b'], min: [-3, -3], max: [3, 3], paso: 1, en: v => pantalla(p, v.a, v.b),
      de: (x, y) => { const [e1, e2] = base(p), d = [(x - OV[0]) / UV, (OV[1] - y) / UV]; return [d[0] * e1[0] + d[1] * e1[1], d[0] * e2[0] + d[1] * e2[1]]; } }],
    ok: (v, p) => esta(p.sols, v.a, v.b),
    sol: p => ({ a: p.sols[0][0], b: p.sols[0][1] }),
    texto: p => `$(y_1, y_2) = (${p.sols.map(s => s.join(', ')).join(')$ o $(')})$`,
    alto: () => 262, pie: 'Arrastra el punto por la rejilla girada.',
    dib(v, K, p, f) {
      const [e1, e2] = base(p), A = num(p.A), q = p.lam[0] * v.a * v.a + p.lam[1] * v.b * v.b;
      let h = K.l(OV[0] - 150, OV[1], OV[0] + 150, OV[1], 'ls') + K.l(OV[0], OV[1] - 125, OV[0], OV[1] + 125, 'ls');
      for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) { const [x, y] = pantalla(p, a, b); h += K.c(x, y, 1.8, 'fM'); }
      const ex = (e, s) => [OV[0] + UV * 4 * s * e[0], OV[1] - UV * 4 * s * e[1]];
      h += K.l(...ex(e1, -1), ...ex(e1, 1), 'la') + K.l(...ex(e2, -1), ...ex(e2, 1), 'lg')
        + K.t(ex(e1, 1)[0] + 4, ex(e1, 1)[1] + 14, 'y₁', 's ta', 'start') + K.t(ex(e2, 1)[0] + 6, ex(e2, 1)[1] + 4, 'y₂', 's tg', 'start')
        + K.t(8, 18, `${forma([A[0][0], 2 * A[0][1], A[1][1]])} = ${p.c}`, 's', 'start');
      const [x, y] = pantalla(p, v.a, v.b), bien = esta(p.sols, v.a, v.b);
      h += K.l(OV[0], OV[1], x, y, 'lm d');
      return h + K.f(f, nivel(K, LK.plano({ x0: -6, x1: 6, y0: -5, y1: 5 }, OV[0], OV[1], UV), A, p.c, 'lo gr', 5)
        + p.sols.map(([a, b]) => K.c(...pantalla(p, a, b), 5, 'fO')).join('')
        + K.r(186, 232, 148, 26, 'fc', 6) + K.t(328, 250, `q(${v.a}, ${v.b}) = ${sg(q)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$${p.lam[0]}y_1^2 + ${p.lam[1]}y_2^2 = ${p.lam[0]} \\cdot ${v.a * v.a} + ${p.lam[1]} \\cdot ${v.b * v.b} = ${p.lam[0] * v.a * v.a + p.lam[1] * v.b * v.b}$`,
    aviso: (v, p) => (esta(p.trampas, v.a, v.b) ? p.trampa : `${p.mira} Ahí la forma vale ${p.lam[0] * v.a * v.a + p.lam[1] * v.b * v.b}, no ${p.c}, o el punto no está en el eje pedido.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- superficies de nivel en el espacio
  // Forma de tres variables con su matriz A y tres direcciones propias; se arrastra el valor propio de cada una. Al comprobar
  // sale la superficie de nivel q = c en sus ejes.  params { A, dirs: [tres vectores], c, metas: [λ, λ, λ], fichas, sup, mira, trampas, ok }
  const C3 = LK.p3({ cx: 90, cy: 128, u: 22, az: 30, el: 20 });
  // Superficie Σ λᵢ yᵢ² = c dibujada por anillos alrededor del eje de mayor |λ| con signo propio (dos hojas o elipsoide).
  function cuadrica(K, p) {
    const L = p.metas.map(s => Number(s.replace('−', '-'))), e = p.dirs.map(d => { const n = Math.hypot(...d); return d.map(x => x / n); });
    const pos = L.map((l, i) => i).filter(i => L[i] * p.c > 0), neg = L.map((l, i) => i).filter(i => L[i] * p.c < 0);
    const pt = y => [0, 1, 2].map(j => y[0] * e[0][j] + y[1] * e[1][j] + y[2] * e[2][j]);
    let h = '';
    const anillo = (fijo, s, otros, rad) => {
      const pts = [];
      for (let k = 0; k <= 48; k++) { const a = k * Math.PI / 24, y = [0, 0, 0]; y[fijo] = s; y[otros[0]] = rad[0] * Math.cos(a); y[otros[1]] = rad[1] * Math.sin(a); pts.push(C3.P(pt(y))); }
      return K.pl(pts, 'lo');
    };
    if (pos.length === 1) {   // dos hojas alrededor del eje pos[0]
      const i = pos[0], o = neg, a = Math.sqrt(p.c / L[i]);
      for (const sgn of [1, -1]) for (const s of [1.08, 1.35, 1.7]) { const t = s * a, r = o.map(j => Math.sqrt((L[i] * t * t - p.c) / -L[j])); h += anillo(i, sgn * t, o, r); }
    } else if (pos.length === 2) {   // una hoja alrededor del eje neg[0]
      const i = neg[0], o = pos;
      for (const t of [-1.4, -0.7, 0, 0.7, 1.4]) { const r = o.map(j => Math.sqrt((p.c - L[i] * t * t) / L[j])); h += anillo(i, t, o, r); }
    } else {   // elipsoide
      const r = L.map(l => Math.sqrt(p.c / l));
      for (const t of [-0.8, -0.4, 0, 0.4, 0.8]) { const k = Math.sqrt(1 - t * t); h += anillo(2, t * r[2], [0, 1], [k * r[0], k * r[1]]); }
    }
    return h;
  }
  XG.rotula('lq-cuadrica-3d', {
    slots: () => [{ x: 312, y: 108, w: 40, h: 32 }, { x: 312, y: 152, w: 40, h: 32 }, { x: 312, y: 196, w: 40, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 238,
    texto: p => `$\\lambda = ${p.metas.map(tt).join(',\\ ')}$: ${p.sup}`,
    fondo(K, p, f) {
      const e = p.dirs.map(d => { const n = Math.hypot(...d); return d.map(x => x / n * 1.6); });
      let h = LK.ejes3(K, C3, 2) + e.map((d, i) => LK.flecha3(K, C3, [0, 0, 0], d, ['la', 'lg', 'lf'][i], ['d₁', 'd₂', 'd₃'][i])).join('')
        + LK.mat(K, 218, 4, p.A, { et: 'A =' })
        + p.dirs.map((d, i) => K.t(172, 113 + 44 * i, `${['d₁', 'd₂', 'd₃'][i]} = ${vtx(d)}: λ =`, 's', 'start')).join('');
      return h + K.f(f, cuadrica(K, p) + K.t(170, 232, `q = ${p.c}: ${p.sup}`, 's to'));
    },
    aviso: aviso1, bien: p => p.ok,
  });

  // ------------------------------------------------------------- en movimiento: el extremo de q en el círculo unidad
  // Un punto recorre el círculo unidad y una barra marca q en cada lugar. Se fija el máximo (o el mínimo) y al soltar el punto
  // da la vuelta.  tiro { q, A, f (la forma en texto), pide: 'max' | 'min', min, max, et }
  const PC = LK.plano({ x0: -1.3, x1: 1.3, y0: -1.3, y1: 1.3 }, 92, 124, 66);
  const extremo = t => { const A = t.A, m = (A[0][0] + A[1][1]) / 2, r = Math.sqrt(((A[0][0] - A[1][1]) / 2) ** 2 + A[0][1] ** 2); return t.pide === 'max' ? m + r : m - r; };
  const GX = 258;
  XG.tiros('lq-maximo-circulo', {
    perilla: t => ({ et: t.et, min: t.min, max: t.max, cara: v => v, lee: v => `${t.pide === 'max' ? 'máximo' : 'mínimo'} = ${sg(v)}` }),
    meta: t => Math.round(extremo(t)), alto: 226, ms: 2200, pie: 'Fija el valor y suelta: el punto da la vuelta al círculo.',
    dib(t, v, K, p, f) {
      const A = t.A, gmin = t.min, gmax = t.max, GY = y => 206 - (y - gmin) / (gmax - gmin) * 170;
      let h = K.l(PC.X(-1.3), PC.Y(0), PC.X(1.3), PC.Y(0), 'ls') + K.l(PC.X(0), PC.Y(-1.3), PC.X(0), PC.Y(1.3), 'ls')
        + K.t(8, 18, t.f, 's', 'start') + K.l(GX, GY(gmin), GX, GY(gmax), 'lm');
      h += `<circle class="xl lm" cx="${PC.X(0)}" cy="${PC.Y(0)}" r="66"/>`;
      for (let k = gmin; k <= gmax; k++) if (k % 2 === 0 || gmax - gmin <= 10) h += K.l(GX - 4, GY(k), GX + 4, GY(k), 'lm') + K.t(GX - 8, GY(k) + 4, sg(k), 's tm', 'end');
      if (v == null) return h;
      h += K.l(GX - 22, GY(v), GX + 50, GY(v), 'la d') + K.t(GX + 52, GY(v) + 4, 'tú', 's ta', 'start');
      const n = Math.max(1, Math.round(f * 96)), q = th => qN(A, [Math.cos(th), Math.sin(th)]);
      let mejor = q(0);
      for (let k = 0; k <= n; k++) { const x = q(k * Math.PI / 48); mejor = t.pide === 'max' ? Math.max(mejor, x) : Math.min(mejor, x); }
      const th = n * Math.PI / 48, d = [Math.cos(th), Math.sin(th)], ahora = q(th);
      h += LK.flecha(K, PC.X(0), PC.Y(0), PC.X(d[0]), PC.Y(d[1]), 'lg', '') + K.c(PC.X(d[0]), PC.Y(d[1]), 6, 'fG')
        + K.r(GX + 8, Math.min(GY(ahora), GY(Math.max(gmin, 0))), 14, Math.abs(GY(ahora) - GY(Math.max(gmin, 0))), 'fg', 2)
        + K.l(GX + 4, GY(mejor), GX + 30, GY(mejor), 'lf gr');
      if (f >= 1) { const m = Math.round(extremo(t)), bien = v === m; h += K.t(332, 218, `${t.pide === 'max' ? 'máximo' : 'mínimo'} = ${sg(m)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'); }
      return h;
    },
    falla: (t, v) => (t.pide === 'max' ? (v < extremo(t) ? 'Muy bajo: en la dirección del vector propio de λ mayor, q da más.' : 'Muy alto: en el círculo unidad q nunca pasa del valor propio mayor.')
      : (v > extremo(t) ? 'Muy alto: en la dirección del vector propio de λ menor, q da menos.' : 'Muy bajo: en el círculo unidad q nunca baja del valor propio menor.')),
    cuenta: t => { const A = t.A, l = [extremo({ ...t, pide: 'max' }), extremo({ ...t, pide: 'min' })].map(Math.round); return `$\\lambda = ${l[0]}$ y $${l[1]}$: en $\\|\\mathbf{x}\\| = 1$ el ${t.pide === 'max' ? 'máximo' : 'mínimo'} es $${t.pide === 'max' ? l[0] : l[1]}$ (traza $${A[0][0] + A[1][1]}$, det $${A[0][0] * A[1][1] - A[0][1] * A[1][0]}$)`; },
  });
})();
;
//#archivo js/explora-lin-1.js
// Álgebra Lineal · explicación de lin-1 «Vectores y combinaciones lineales» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: un vector es una flecha y una lista; sumar es encadenar viajes, un escalar estira o voltea, y con dos
// vectores se teje una rejilla inclinada. Los ejemplos no son los de los ejercicios. Dibujo con piezas XPK (el kit LK de los
// juegos no se carga en las explicaciones: las piezas que hacen falta van aquí).
{
  const sg = n => String(n).replace('-', '−');
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P, nums = true) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    if (!nums) return h;
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) if (x && x % 2 === 0) h += K.t(P.X(x), P.Y(0) + 13, sg(x), 's tm');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) if (y && y % 2 === 0) h += K.t(P.X(0) - 5, P.Y(y) + 4, sg(y), 's tm', 'end');
    return h;
  };
  // Flecha con punta llena del color de su trazo.
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' }, TX = { la: 'ta', lg: 'tg', lf: 'tf', lo: 'to', lm: 'tm' };
  const fl = (K, P, a, b, cls = 'la', et = '') => {
    const x1 = P.X(a[0]), y1 = P.Y(a[1]), x2 = P.X(b[0]), y2 = P.Y(b[1]), L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const g = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(g), by = y2 - hd * Math.sin(g), c = cls.split(' ')[0];
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(g), by + s * Math.cos(g)], [bx + s * Math.sin(g), by - s * Math.cos(g)]], RELL[c] || 'fAi')
      + (et ? K.t(x2 + 12 * Math.cos(g) - 10 * Math.sin(g), y2 + 12 * Math.sin(g) + 10 * Math.cos(g) + 4, et, TX[c] || 'ta') : '');
  };
  const pt = (K, P, q, et, cls = 'fk') => K.c(P.X(q[0]), P.Y(q[1]), 5, cls) + (et ? K.t(P.X(q[0]) + 8, P.Y(q[1]) - 8, et, 's', 'start') : '');
  const lerp = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);

  // 1 · flecha y lista
  const P1 = pl({ x0: -2, x1: 8, y0: -2, y1: 5 }, 62, 170, 26);
  const flecha = (v, K) => {
    let h = rej(K, P1) + K.f(v.a, fl(K, P1, [0, 0], [3, 2], 'la gr', 'v'));
    h += K.f(v.c, K.l(P1.X(0), P1.Y(0), P1.X(3), P1.Y(0), 'lg d') + K.l(P1.X(3), P1.Y(0), P1.X(3), P1.Y(2), 'lo d')
      + K.t(P1.X(1.5), P1.Y(0) + 26, '3', 'tg') + K.t(P1.X(3) + 8, P1.Y(1) + 4, '2', 'to', 'start') + K.t(8, 16, 'v = (3, 2)', 'ta', 'start'));
    const o = lerp([0, 0], [4, 1], v.m);
    h += K.f(v.m, fl(K, P1, o, [o[0] + 3, o[1] + 2], 'la d', 'v') + pt(K, P1, o, '', 'fn'));
    if (v.l > 0.5) h += K.t(332, 16, v.l > 1.5 ? 'ℝ⁵: (3, 7, 2, 9, 4)' : 'ℝ³: (2, −1, 4)', 'tf', 'end');
    return h;
  };
  // 2 · sumar y estirar: u = (1, 3), v = (3, −1)
  const P2 = pl({ x0: -5, x1: 7, y0: -3, y1: 6 }, 146, 158, 24);
  const U = [1, 3], V = [3, -1], S = [4, 2];
  const sumar = (v, K) => {
    let h = rej(K, P2) + fl(K, P2, [0, 0], U, 'la gr', 'u') + fl(K, P2, [0, 0], V, 'lg gr', 'v');
    const o = lerp([0, 0], U, v.s);
    h += K.f(v.s, fl(K, P2, o, [o[0] + 3, o[1] - 1], 'lg d'));
    h += K.f(v.r, fl(K, P2, [0, 0], S, 'lo gr', 'u + v'));
    h += K.f(v.q, fl(K, P2, V, S, 'la d'));
    if (v.e > 0.01) { const c = v.c, w = [c * U[0], c * U[1]]; h += K.f(v.e, fl(K, P2, [0, 0], w, 'lf gr', c === -1 ? '−u' : `${Number.isInteger(c) ? sg(c) : ''}u`)); }
    return h;
  };
  const W = [-2, 1];
  const estira = (v, K) => rej(K, P2) + K.l(P2.X(4), P2.Y(-3), P2.X(4), P2.Y(6), 'lf gr') + K.t(P2.X(4) + 6, 16, 'x = 4', 's tf', 'start')
    + K.l(P2.X(-6), P2.Y(3), P2.X(7), P2.Y(-3.5), 'lm d') + fl(K, P2, [0, 0], W, 'lg gr', 'w') + fl(K, P2, [0, 0], [v.c * W[0], v.c * W[1]], 'la gr');
  // 3 · combinaciones: v₁ = (1, 1), v₂ = (−1, 2)
  const P3 = pl({ x0: -6, x1: 6, y0: -3, y1: 7 }, 170, 168, 22);
  const A1 = [1, 1], A2 = [-1, 2], cb = (a, b, c1, c2) => [c1 * a[0] + c2 * b[0], c1 * a[1] + c2 * b[1]];
  const tejer = (K, a, b, op) => {
    let h = `<g opacity="${op}">`;
    for (let k = -4; k <= 4; k++) {
      const p = cb(a, b, k, -4), q = cb(a, b, k, 4), r = cb(a, b, -4, k), s = cb(a, b, 4, k);
      h += K.l(P3.X(p[0]), P3.Y(p[1]), P3.X(q[0]), P3.Y(q[1]), 'lg') + K.l(P3.X(r[0]), P3.Y(r[1]), P3.X(s[0]), P3.Y(s[1]), 'lo');
    }
    return `${h}</g>`;
  };
  const combina = (v, K) => {
    const B2 = v.par > 0.5 ? [2, 2] : A2;
    let h = rej(K, P3) + K.f(v.g, tejer(K, A1, B2, 0.4)) + fl(K, P3, [0, 0], A1, 'lg gr', 'v₁') + fl(K, P3, [0, 0], B2, 'lo gr', 'v₂');
    h += K.f(v.p, fl(K, P3, [0, 0], A1, 'lg d') + fl(K, P3, A1, [-1, 5], 'lo d'));
    h += K.f(v.b, pt(K, P3, [-1, 5], 'b', 'fF'));
    if (v.par > 0.5) h += K.t(332, 16, 'v₂ = 2v₁: solo una recta', 's tf', 'end');
    return h;
  };
  const juntaP = (v, K) => {
    const q = cb(A1, A2, v.c1, v.c2);
    return rej(K, P3) + tejer(K, A1, A2, 0.35) + fl(K, P3, [0, 0], A1, 'lg gr', 'v₁') + fl(K, P3, [0, 0], A2, 'lo gr', 'v₂')
      + K.c(P3.X(0), P3.Y(3), 6, 'fF') + K.t(P3.X(0) + 9, P3.Y(3) - 8, 'b', 's tf', 'start') + K.t(8, 16, `${sg(v.c1)}·v₁ + ${sg(v.c2)}·v₂ = (${sg(q[0])}, ${sg(q[1])})`, 's tm', 'start');
  };
  // Problema: un bote con dos motores
  const P4 = pl({ x0: 0, x1: 9, y0: 0, y1: 8 }, 30, 180, 19);
  const bote = (v, K) => {
    const a = [2 * v.a, v.a], q = [2 * v.a, v.a + v.b];
    return rej(K, P4) + K.r(P4.X(6) - 10, P4.Y(7) - 6, 20, 12, 'fk', 3) + K.t(P4.X(6), P4.Y(7) - 12, 'muelle (6, 7)', 's', 'middle')
      + fl(K, P4, [0, 0], a, 'lg gr') + fl(K, P4, a, q, 'lo gr') + K.c(P4.X(q[0]), P4.Y(q[1]), 6, 'fA')
      + K.t(332, 16, 'motor A: (2, 1) por hora', 's tg', 'end') + K.t(332, 34, 'motor B: (0, 1) por hora', 's to', 'end');
  };

  xpLec('lin-1', [
    ['Flechas y listas',
      xpMira('dibujo', 'Un **vector** guarda dos cosas a la vez: cuánto y hacia dónde.', { dib: flecha, v: { a: 0, c: 0, m: 0, l: 0 }, alto: 226 }, [
        ['Un vector es una flecha: esta va 3 cuadros a la derecha y 2 hacia arriba.', { a: 1 }],
        ['Esos dos números son sus componentes, y se escribe como una lista: v = (3, 2).', { c: 1 }, '$\\mathbf{v} = (3, 2)$'],
        ['Si la flecha se traslada sin girarla ni estirarla, sigue siendo el mismo vector.', { m: 1 }],
        ['Lo que cuenta es el recorrido de la cola a la punta: 3 a la derecha y 2 arriba.', {}, '$(3, 2)$'],
        ['En el espacio hacen falta tres números: (2, −1, 4) es una flecha de ℝ³.', { l: 1 }, '$(2, -1, 4) \\in \\mathbb{R}^3$'],
        ['Y una lista de n números, como los precios de cinco productos, es un vector de ℝⁿ.', { l: 2 }, '$(3, 7, 2, 9, 4) \\in \\mathbb{R}^5$'],
      ], 'Un vector es una flecha (cuánto y hacia dónde) y una lista de componentes; en $\\mathbb{R}^n$ lleva $n$ números.'),
      xpHaz('dibujo', 'Un velero va del muelle $(1, 1)$ a la boya $(4, -1)$. Arrastra la punta del vector, con la cola en el origen, para que sea su **desplazamiento**.', {
        dib: (v, K) => rej(K, P1) + K.c(P1.X(1), P1.Y(1), 5, 'fk') + K.c(P1.X(4), P1.Y(-1), 5, 'fF') + K.t(P1.X(1) - 8, P1.Y(1) - 8, 'muelle', 's', 'end')
          + K.t(P1.X(4) + 8, P1.Y(-1) + 4, 'boya', 's', 'start') + fl(K, P1, [0, 0], [v.x, v.y], 'la gr'),
        v: { x: 1, y: 3 }, metas: { x: 3, y: -2 }, alto: 226,
        manijas: [{ k: ['x', 'y'], min: [-2, -2], max: [8, 5], paso: 1, en: v => [P1.X(v.x), P1.Y(v.y)], de: (x, y) => [(x - P1.ox) / P1.u, (P1.oy - y) / P1.u] }],
        lee: v => `$(${v.x}, ${v.y})$`,
        dice: v => (v.x === 3 && v.y === -2 ? 'Ese es: punta menos cola, (4 − 1, −1 − 1).' : 'Todavía no: cuenta cuánto cambia la x y cuánto la y del muelle a la boya.') },
        'El desplazamiento de un punto a otro es punta menos cola: $(4, -1) - (1, 1) = (3, -2)$.')],
    ['Sumar y estirar',
      xpMira('dibujo', 'Con vectores se hacen dos operaciones: **sumar** y **multiplicar por un número**.', { dib: sumar, v: { s: 0, r: 0, q: 0, e: 0, c: 1 }, alto: 250 }, [
        ['Sumar es encadenar viajes: primero u = (1, 3) y luego v = (3, −1).', {}],
        ['Se pone la cola de v en la punta de u; el viaje completo va del origen a la nueva punta.', { s: 1 }],
        ['Esa flecha es u + v = (4, 2): se suman las componentes una por una.', { r: 1 }, '$(1 + 3,\\; 3 - 1) = (4, 2)$'],
        ['En el otro orden se llega al mismo punto: las dos rutas forman un paralelogramo.', { q: 1 }, '$\\mathbf{u} + \\mathbf{v} = \\mathbf{v} + \\mathbf{u}$'],
        ['Multiplicar por 2 estira: 2u tiene el doble de largo y la misma dirección.', { e: 1, c: 2 }, '$2\\mathbf{u} = (2, 6)$'],
        ['Con un número negativo se voltea: −u apunta al revés. Restar v es sumar −v.', { c: -1 }, '$\\mathbf{u} - \\mathbf{v} = \\mathbf{u} + (-1)\\mathbf{v}$'],
      ], 'Se suma punta con cola (componente a componente); $c\\mathbf{v}$ estira si $|c| > 1$, encoge si $|c| < 1$ y voltea si $c < 0$.'),
      xpHaz('dibujo', 'La flecha es $c\\,\\mathbf{w}$ con $\\mathbf{w} = (-2, 1)$. Estírala o voltéala hasta que su punta toque la recta $x = 4$.', { dib: estira, v: { c: 1 }, metas: { c: -2 }, alto: 240,
        manijas: [{ k: 'c', min: -3, max: 2, paso: 1, en: v => [P2.X(v.c * W[0]), P2.Y(v.c * W[1])], de: (x, y) => ((x - P2.ox) / P2.u * W[0] + (P2.oy - y) / P2.u * W[1]) / 5, rot: v => sg(v.c) }],
        lee: v => `$${v.c}\\,\\mathbf{w} = (${-2 * v.c}, ${v.c})$`,
        dice: v => (v.c === -2 ? 'La punta toca x = 4: el número negativo volteó la flecha.' : v.c > 0 ? 'Así apunta a la izquierda; la recta está a la derecha.' : 'Va bien volteada, pero la punta no está en x = 4.') },
        'La x de $c\\mathbf{w}$ es $-2c$; para que valga 4, $c = -2$: la flecha se voltea y se estira al doble.')],
    ['Combinaciones lineales',
      xpMira('dibujo', 'Con dos vectores y dos números se arma casi cualquier punto del plano.', { dib: combina, v: { g: 0, p: 0, b: 0, par: 0 }, alto: 240 }, [
        ['Con v₁ = (1, 1) y v₂ = (−1, 2) se arman combinaciones c₁v₁ + c₂v₂, con c₁ y c₂ números.', {}],
        ['Sus múltiplos enteros tejen una rejilla inclinada: cada nudo es una combinación.', { g: 1 }],
        ['¿Se llega a b = (−1, 5)? Un tramo de v₁ y dos de v₂ caen justo ahí.', { b: 1, p: 1 }, '$1(1, 1) + 2(-1, 2) = (-1, 5)$'],
        ['Hallar c₁ y c₂ es resolver un sistema: una ecuación por cada componente.', {}, '$c_1 - c_2 = -1,\\quad c_1 + 2c_2 = 5$'],
        ['Si v₂ fuera paralelo a v₁, como (2, 2), la rejilla se aplasta en una sola recta.', { par: 1, p: 0 }],
        ['Entonces solo se llega a los puntos de esa recta, y b queda por fuera.', {}, '$(2, 2) = 2(1, 1)$'],
      ], 'Llegar a $\\mathbf{b}$ con $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2$ es resolver un sistema. Dos vectores paralelos solo generan una recta.'),
      xpHaz('dibujo', 'Con los mismos $\\mathbf{v}_1 = (1, 1)$ y $\\mathbf{v}_2 = (-1, 2)$, arrastra la combinación hasta el punto $\\mathbf{b} = (0, 3)$.', { dib: juntaP, v: { c1: 2, c2: -1 }, metas: { c1: 1, c2: 1 }, alto: 240,
        manijas: [{ k: ['c1', 'c2'], min: [-1, -1], max: [2, 2], paso: 1, en: v => { const q = cb(A1, A2, v.c1, v.c2); return [P3.X(q[0]), P3.Y(q[1])]; },
          de: (x, y) => { const X = (x - P3.ox) / P3.u, Y = (P3.oy - y) / P3.u; return [(2 * X + Y) / 3, (Y - X) / 3]; } }],
        lee: v => `$${v.c1}\\,\\mathbf{v}_1 + (${v.c2})\\,\\mathbf{v}_2$`,
        dice: v => (v.c1 === 1 && v.c2 === 1 ? 'Llegaste: un tramo de cada uno.' : 'Ese nudo no es b: sigue la rejilla inclinada.') },
        '$\\mathbf{v}_1 + \\mathbf{v}_2 = (1 - 1,\\; 1 + 2) = (0, 3)$: $c_1 = c_2 = 1$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un bote tiene dos motores: el A lo mueve $(2, 1)$ por hora y el B, $(0, 1)$. ¿Cuántas horas debe andar cada uno para llegar al muelle $(6, 7)$?', { dib: bote, v: { a: 1, b: 1 }, metas: { a: 3, b: 4 }, alto: 290,
        manijas: [{ k: 'a', min: 0, max: 6, paso: 1, et: 'horas del motor A' }, { k: 'b', min: 0, max: 6, paso: 1, et: 'horas del motor B' }],
        lee: v => `$${v.a}(2, 1) + ${v.b}(0, 1) = (${2 * v.a}, ${v.a + v.b})$`,
        dice: v => (v.a === 3 && v.b === 4 ? 'El bote atraca: (6, 7) es combinación de los dos motores.' : 2 * v.a === 6 ? 'La x ya cuadra; falta la y.' : 'La x solo la da el motor A: mira cuántas horas hacen 6.') },
        'La x solo viene del motor A: $2a = 6$, $a = 3$. La y: $3 + b = 7$, $b = 4$.')],
  ], 'Un vector es flecha y lista: se suma punta con cola, un escalar lo estira o voltea, y combinar es resolver un sistema.');
}
;
//#archivo js/explora-lin-2.js
// Álgebra Lineal · explicación de lin-2 «Producto punto, norma y ángulo» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: el producto punto multiplica pareja por pareja y suma; de él salen el largo, la distancia y el ángulo, y su
// signo dice si el ángulo es agudo, recto u obtuso. Los ejemplos no son los de los ejercicios. Piezas XPK (el kit LK de los juegos
// no se carga en las explicaciones).
{
  const sg = n => String(n).replace('-', '−');
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P, nums = true) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    if (!nums) return h;
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) if (x && x % 2 === 0) h += K.t(P.X(x), P.Y(0) + 13, sg(x), 's tm');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) if (y && y % 2 === 0) h += K.t(P.X(0) - 5, P.Y(y) + 4, sg(y), 's tm', 'end');
    return h;
  };
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' }, TX = { la: 'ta', lg: 'tg', lf: 'tf', lo: 'to', lm: 'tm' };
  const fl = (K, P, a, b, cls = 'la', et = '') => {
    const x1 = P.X(a[0]), y1 = P.Y(a[1]), x2 = P.X(b[0]), y2 = P.Y(b[1]), L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const g = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(g), by = y2 - hd * Math.sin(g), c = cls.split(' ')[0];
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(g), by + s * Math.cos(g)], [bx + s * Math.sin(g), by - s * Math.cos(g)]], RELL[c] || 'fAi')
      + (et ? K.t(x2 + 12 * Math.cos(g) - 10 * Math.sin(g), y2 + 12 * Math.sin(g) + 10 * Math.cos(g) + 4, et, TX[c] || 'ta') : '');
  };

  // 1 · pareja por pareja: u = (2, 3), v = (4, 1)
  const P1 = pl({ x0: 0, x1: 5, y0: 0, y1: 4 }, 24, 180, 30);
  const pareja = (v, K) => {
    let h = rej(K, P1, false) + fl(K, P1, [0, 0], [2, 3], 'la gr', 'u') + fl(K, P1, [0, 0], [4, 1], 'lg gr', 'v');
    h += K.t(214, 30, 'u', 'ta') + K.t(254, 30, 'v', 'tg') + K.t(214, 60, '2', 'ta') + K.t(254, 60, '4', 'tg') + K.t(214, 90, '3', 'ta') + K.t(254, 90, '1', 'tg');
    h += K.f(v.t, K.t(234, 60, '·', 'tm') + K.t(234, 90, '·', 'tm') + K.t(278, 60, '→ 8', 'to', 'start') + K.t(278, 90, '→ 3', 'to', 'start'));
    h += K.f(v.s, K.l(270, 102, 330, 102, 'lm') + K.t(330, 124, 'u · v = 11', 'to', 'end'));
    return h + K.f(v.r, K.t(330, 160, '(1, 2, 3) · (4, 0, −1)', 's tf', 'end') + K.t(330, 178, '= 4 + 0 − 3 = 1', 's tf', 'end'));
  };
  const P1b = pl({ x0: -2, x1: 6, y0: -2, y1: 4 }, 70, 160, 28);
  const punto = (v, K) => rej(K, P1b) + fl(K, P1b, [0, 0], [1, 2], 'lg gr', '(1, 2)') + fl(K, P1b, [0, 0], [v.x, v.y], 'la gr', 'w')
    + K.t(332, 16, `(1, 2) · w = ${sg(v.x + 2 * v.y)}`, v.x + 2 * v.y === 4 ? 'to' : 'ta', 'end');

  // 2 · largo y distancia: v = (3, 4)
  const P2 = pl({ x0: -1, x1: 6, y0: -1, y1: 5 }, 46, 172, 30);
  const largo = (v, K) => {
    let h = rej(K, P2, false) + fl(K, P2, [0, 0], [3, 4], 'la gr', 'v');
    h += K.f(v.tri, K.l(P2.X(0), P2.Y(0), P2.X(3), P2.Y(0), 'lg gr') + K.l(P2.X(3), P2.Y(0), P2.X(3), P2.Y(4), 'lo gr')
      + K.t(P2.X(1.5), P2.Y(0) + 16, '3', 'tg') + K.t(P2.X(3) + 8, P2.Y(2) + 5, '4', 'to', 'start') + K.t(P2.X(1.2), P2.Y(2.4), '5', 'ta'));
    h += K.f(v.uni, K.arc(P2.X(0), P2.Y(0), P2.u, 0, 360, 'lm d') + fl(K, P2, [0, 0], [0.6, 0.8], 'lo gr') + K.t(P2.X(0) - 8, P2.Y(1) - 4, 'v/‖v‖', 's to', 'end'));
    return h + K.f(v.d, K.c(P2.X(0), P2.Y(1), 5, 'fk') + K.c(P2.X(4), P2.Y(4), 5, 'fk') + K.l(P2.X(0), P2.Y(1), P2.X(4), P2.Y(4), 'lf gr d')
      + K.t(332, 16, 'distancia = ‖(4, 3)‖ = 5', 's tf', 'end'));
  };
  const cinco = (v, K) => rej(K, P2) + K.arc(P2.X(0), P2.Y(0), 5 * P2.u, 0, 90, 'lm d') + fl(K, P2, [0, 0], [3, 4], 'lg', '(3, 4)') + fl(K, P2, [0, 0], [v.x, v.y], 'la gr')
    + K.t(332, 16, `‖·‖² = ${v.x * v.x + v.y * v.y}`, v.x * v.x + v.y * v.y === 25 ? 'to' : 'ta', 'end');

  // 3 · ángulo y signo: u = (4, 0); w = 3(cos a, sen a)
  const P3 = pl({ x0: -5, x1: 5, y0: -4, y1: 4 }, 170, 118, 24);
  const angulo = (v, K) => {
    const r = v.a * Math.PI / 180, w = [3 * Math.cos(r), 3 * Math.sin(r)], d = 4 * w[0];
    let h = rej(K, P3, false) + fl(K, P3, [0, 0], [4, 0], 'lg gr', 'u') + fl(K, P3, [0, 0], w, 'la gr', 'w');
    if (v.a > 2) h += K.ang([P3.X(0), P3.Y(0)], [P3.X(4), P3.Y(0)], [P3.X(w[0]), P3.Y(w[1])], 22, '', 'fa');
    const dice = Math.abs(d) < 0.2 ? ['u · w = 0: recto', 'to'] : d > 0 ? ['u · w > 0: agudo', 'tg'] : ['u · w < 0: obtuso', 'tf'];
    h += K.t(332, 16, dice[0], dice[1], 'end');
    return h + K.f(v.t, fl(K, P3, [0, 0], [-2, 3], 'lo gr') + fl(K, P3, [-2, 3], [2, 3], 'lg d') + fl(K, P3, [0, 0], [2, 3], 'lf gr', 'u + v') + K.t(8, 16, '‖u + v‖ ≤ ‖u‖ + ‖v‖', 's tf', 'start'));
  };
  const RUMBO = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
  const rk = v => RUMBO[((Math.round(v.k || 0) % 8) + 8) % 8];
  const gira = (v, K) => { const w = rk(v), d = 2 * w[0] + w[1];
    return rej(K, P3, false) + RUMBO.map(q => K.c(P3.X(3 * q[0]), P3.Y(3 * q[1]), 3, 'fn')).join('') + fl(K, P3, [0, 0], [2, 1], 'lg gr', 'u')
      + fl(K, P3, [0, 0], [3 * w[0], 3 * w[1]], 'la gr', 'w') + K.t(332, 16, `u · w ${d > 0 ? '> 0' : d < 0 ? '< 0' : '= 0'}`, d < 0 ? 'to' : 'ta', 'end'); };

  // Problema: la base de la aspiradora sobre la pared y = 5
  const P4 = pl({ x0: -4, x1: 7, y0: 0, y1: 6 }, 106, 196, 24);
  const aspira = (v, K) => {
    const d2 = (v.x - 1) ** 2 + 16;
    return rej(K, P4) + K.l(P4.X(-4), P4.Y(5), P4.X(7), P4.Y(5), 'lm gr') + K.t(P4.X(7), P4.Y(5) - 6, 'pared y = 5', 's tm', 'end')
      + K.c(P4.X(1), P4.Y(1), 7, 'fk') + K.t(P4.X(1) + 10, P4.Y(1) + 16, 'robot (1, 1)', 's', 'start') + K.l(P4.X(1), P4.Y(1), P4.X(v.x), P4.Y(5), 'la d')
      + K.r(P4.X(v.x) - 9, P4.Y(5) - 7, 18, 14, 'fA', 3) + K.t(8, 16, `distancia² = ${d2}`, d2 === 25 ? 'to' : 'ta', 'start');
  };

  xpLec('lin-2', [
    ['Pareja por pareja',
      xpMira('dibujo', 'El **producto punto** convierte dos vectores en un solo número.', { dib: pareja, v: { t: 0, s: 0, r: 0 }, alto: 200 }, [
        ['El producto punto toma dos vectores y devuelve un número. Aquí u = (2, 3) y v = (4, 1).', {}],
        ['Se multiplican las componentes que ocupan el mismo lugar: 2 por 4 y 3 por 1.', { t: 1 }, '$2 \\cdot 4 = 8,\\quad 3 \\cdot 1 = 3$'],
        ['Y se suman esos productos: u · v = 8 + 3 = 11. Es un número, no una flecha.', { s: 1 }, '$\\mathbf{u} \\cdot \\mathbf{v} = 11$'],
        ['En ℝ³ es igual, con tres parejas: (1, 2, 3) · (4, 0, −1) = 4 + 0 − 3 = 1.', { r: 1 }, '$\\mathbf{u} \\cdot \\mathbf{v} = u_1v_1 + u_2v_2 + u_3v_3$'],
        ['El orden no importa: u · v = v · u. Y v · v suma los cuadrados de v.', {}, '$\\mathbf{v} \\cdot \\mathbf{v} = 4^2 + 1^2 = 17$'],
      ], 'El producto punto multiplica pareja por pareja y suma: $\\mathbf{u} \\cdot \\mathbf{v} = u_1v_1 + \\dots + u_nv_n$, un número.'),
      xpHaz('dibujo', 'Arrastra la punta de $\\mathbf{w}$ hasta un lugar donde $(1, 2) \\cdot \\mathbf{w} = 4$.', { dib: punto, v: { x: 4, y: 3 }, alto: 230,
        manijas: [{ k: ['x', 'y'], min: [-2, -2], max: [6, 4], paso: 1, en: v => [P1b.X(v.x), P1b.Y(v.y)], de: (x, y) => [(x - P1b.ox) / P1b.u, (P1b.oy - y) / P1b.u] }],
        cumple: v => v.x + 2 * v.y === 4, sol: { x: 2, y: 1 }, lee: v => `$1 \\cdot ${v.x} + 2 \\cdot ${v.y} = ${v.x + 2 * v.y}$`,
        dice: v => (v.x + 2 * v.y === 4 ? 'Da 4. Y no es el único: hay toda una recta de puntos así.' : `Da ${sg(v.x + 2 * v.y)}; tiene que dar 4.`) },
        'Sirven $(2, 1)$, $(0, 2)$, $(4, 0)$…: todos cumplen $x + 2y = 4$.')],
    ['Largo y distancia',
      xpMira('dibujo', 'El producto punto de un vector **consigo mismo** da su largo al cuadrado.', { dib: largo, v: { tri: 0, uni: 0, d: 0 }, alto: 210 }, [
        ['El largo de un vector se llama norma. Para v = (3, 4) se mira el triángulo de sus componentes.', { tri: 1 }],
        ['Por Pitágoras, ‖v‖² = 3² + 4² = 25, así que ‖v‖ = 5.', {}, '$\\|\\mathbf{v}\\| = \\sqrt{3^2 + 4^2} = 5$'],
        ['Eso es la raíz de v · v. En ℝ³ igual: ‖(1, 2, 2)‖ = √(1 + 4 + 4) = 3.', {}, '$\\|\\mathbf{v}\\| = \\sqrt{\\mathbf{v} \\cdot \\mathbf{v}}$'],
        ['Dividir v entre su norma da un vector de largo 1 con la misma dirección: el unitario.', { uni: 1 }, '$\\tfrac{1}{5}(3, 4) = (\\tfrac{3}{5}, \\tfrac{4}{5})$'],
        ['La distancia entre dos puntos es la norma de su diferencia: de (0, 1) a (4, 4) hay 5.', { d: 1 }, '$\\|(4, 4) - (0, 1)\\| = \\|(4, 3)\\| = 5$'],
        ['Una norma nunca es negativa, y solo el vector cero mide 0.', {}],
      ], 'Norma $\\sqrt{\\mathbf{v} \\cdot \\mathbf{v}}$, distancia $\\|\\mathbf{u} - \\mathbf{v}\\|$ y unitario $\\mathbf{v}/\\|\\mathbf{v}\\|$.'),
      xpHaz('dibujo', 'Arrastra la punta a otro punto entero, distinto de $(3, 4)$, que esté a distancia **exacta 5** del origen.', { dib: cinco, v: { x: 2, y: 2 }, alto: 210,
        manijas: [{ k: ['x', 'y'], min: [-1, -1], max: [6, 5], paso: 1, en: v => [P2.X(v.x), P2.Y(v.y)], de: (x, y) => [(x - P2.ox) / P2.u, (P2.oy - y) / P2.u] }],
        cumple: v => v.x * v.x + v.y * v.y === 25 && !(v.x === 3 && v.y === 4), sol: { x: 4, y: 3 }, lee: v => `$${v.x}^2 + ${v.y}^2 = ${v.x * v.x + v.y * v.y}$`,
        dice: v => (v.x * v.x + v.y * v.y === 25 ? (v.x === 3 && v.y === 4 ? 'Ese es (3, 4); busca otro.' : 'Mide 5: está sobre el arco de radio 5.') : 'La suma de los cuadrados tiene que dar 25.') },
        '$(4, 3)$, $(5, 0)$ y $(0, 5)$ miden 5: la suma de sus cuadrados es 25.')],
    ['El ángulo y su signo',
      xpMira('dibujo', 'El producto punto también **mide ángulos**.', { dib: angulo, v: { a: 30, t: 0 }, alto: 236 }, [
        ['El ángulo entre dos vectores sale del producto punto: cos θ = (u · w) / (‖u‖ ‖w‖).', {}, '$\\cos\\theta = \\tfrac{\\mathbf{u} \\cdot \\mathbf{w}}{\\|\\mathbf{u}\\|\\,\\|\\mathbf{w}\\|}$'],
        ['Con ángulo agudo el producto punto es positivo: los vectores van más o menos juntos.', { a: 50 }],
        ['Con ángulo recto vale 0: por ejemplo (1, 2) · (2, −1) = 2 − 2 = 0.', { a: 90 }, '$\\cos 90° = 0$'],
        ['Con ángulo obtuso es negativo: los vectores tiran hacia lados casi opuestos.', { a: 150 }],
        ['Como el coseno vive entre −1 y 1, |u · w| ≤ ‖u‖ ‖w‖: es la desigualdad de Cauchy-Schwarz.', { a: 180 }, '$|\\mathbf{u} \\cdot \\mathbf{w}| \\le \\|\\mathbf{u}\\|\\,\\|\\mathbf{w}\\|$'],
        ['Y un lado de un triángulo no supera a los otros dos juntos: la desigualdad triangular.', { t: 1 }, '$\\|\\mathbf{u} + \\mathbf{v}\\| \\le \\|\\mathbf{u}\\| + \\|\\mathbf{v}\\|$'],
      ], 'El signo de $\\mathbf{u} \\cdot \\mathbf{w}$ dice el ángulo: positivo agudo, cero recto, negativo obtuso.'),
      xpHaz('dibujo', 'Con $\\mathbf{u} = (2, 1)$, gira $\\mathbf{w}$ hasta que el ángulo entre los dos sea **obtuso**.', { dib: gira, v: { k: 1 }, alto: 236,
        manijas: [{ k: 'k', min: 0, max: 7, paso: 1, en: v => [P3.X(3 * rk(v)[0]), P3.Y(3 * rk(v)[1])],
          de: (x, y) => { const g = Math.atan2(P3.oy - y, x - P3.ox); return ((Math.round(g / (Math.PI / 4)) % 8) + 8) % 8; } }],
        cumple: v => 2 * rk(v)[0] + rk(v)[1] < 0, sol: { k: 4 }, lee: v => `$\\mathbf{u} \\cdot \\mathbf{w} = ${2 * rk(v)[0] + rk(v)[1]}$`,
        dice: v => (2 * rk(v)[0] + rk(v)[1] < 0 ? 'Producto negativo: el ángulo es obtuso.' : 'El producto todavía no es negativo: abre más el ángulo.') },
        'El ángulo es obtuso cuando $\\mathbf{u} \\cdot \\mathbf{w} < 0$: por ejemplo $\\mathbf{w} = (-1, 0)$ da $-2$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una aspiradora robot está en $(1, 1)$. Su base va pegada a la pared $y = 5$ y debe quedar a **5 m** del robot. Arrastra la base por la pared.', { dib: aspira, v: { x: 1 }, alto: 220,
        manijas: [{ k: 'x', min: -3, max: 6, paso: 1, cara: 'h', en: v => [P4.X(v.x), P4.Y(5)], de: x => (x - P4.ox) / P4.u }],
        cumple: v => v.x === 4 || v.x === -2, sol: { x: 4 }, lee: v => `$(${v.x} - 1)^2 + (5 - 1)^2 = ${(v.x - 1) ** 2 + 16}$`,
        dice: v => ((v.x - 1) ** 2 + 16 === 25 ? 'Justo 5 m: la diferencia es (±3, 4).' : 'La distancia al cuadrado tiene que dar 25.') },
        'La diferencia es $(x - 1, 4)$ y su norma al cuadrado, $(x - 1)^2 + 16 = 25$: $x - 1 = \\pm 3$, así que $x = 4$ o $x = -2$.')],
  ], 'El producto punto da el largo, la distancia y el ángulo; su signo dice el tipo de ángulo y Cauchy-Schwarz lo acota.');
}
;
//#archivo js/explora-lin-3.js
// Álgebra Lineal · explicación de lin-3 «Ortogonalidad, proyecciones, rectas y planos» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: perpendicular es producto punto cero; la proyección es la sombra que cae en ángulo recto; un plano en el
// espacio queda dicho por su normal, y de ella salen la distancia y el producto cruz. Los ejemplos no son los de los ejercicios.
// Piezas XPK (el kit LK de los juegos no se carga en las explicaciones).
{
  const sg = n => String(n).replace('-', '−');
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P, nums = true) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    if (!nums) return h;
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) if (x && x % 2 === 0) h += K.t(P.X(x), P.Y(0) + 13, sg(x), 's tm');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) if (y && y % 2 === 0) h += K.t(P.X(0) - 5, P.Y(y) + 4, sg(y), 's tm', 'end');
    return h;
  };
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' }, TX = { la: 'ta', lg: 'tg', lf: 'tf', lo: 'to', lm: 'tm' };
  // Flecha con punta llena entre dos puntos en píxeles.
  const flx = (K, x1, y1, x2, y2, cls = 'la', et = '') => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const g = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(g), by = y2 - hd * Math.sin(g), c = cls.split(' ')[0];
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(g), by + s * Math.cos(g)], [bx + s * Math.sin(g), by - s * Math.cos(g)]], RELL[c] || 'fAi')
      + (et ? K.t(x2 + 12 * Math.cos(g) - 10 * Math.sin(g), y2 + 12 * Math.sin(g) + 10 * Math.cos(g) + 4, et, TX[c] || 'ta') : '');
  };
  const fl = (K, P, a, b, cls, et) => flx(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et);
  // Escuadra del ángulo recto en el vértice V (px) entre las direcciones a y b (px).
  const escuadra = (K, V, a, b, s = 9) => {
    const na = Math.hypot(...a) || 1, nb = Math.hypot(...b) || 1, A = [a[0] / na * s, a[1] / na * s], B = [b[0] / nb * s, b[1] / nb * s];
    return K.pl([[V[0] + A[0], V[1] + A[1]], [V[0] + A[0] + B[0], V[1] + A[1] + B[1]], [V[0] + B[0], V[1] + B[1]]], 'lm');
  };
  // Cámara 3D (x a la derecha-adelante, y al fondo, z arriba), como la del kit de los juegos.
  const AZ = 35 * Math.PI / 180, EL = 22 * Math.PI / 180, CA = Math.cos(AZ), SA = Math.sin(AZ), CE = Math.cos(EL), SE = Math.sin(EL);
  const cam = (cx, cy, u) => ({ cx, cy, u, P: ([x, y, z]) => [cx + (x * CA - y * SA) * u, cy - (z * CE - (x * SA + y * CA) * SE) * u] });
  const ejes = (K, C, L = 3.5) => [[L, 0, 0, 'x'], [0, L, 0, 'y'], [0, 0, L, 'z']].map(([x, y, z, e]) => {
    const a = C.P([0, 0, 0]), b = C.P([x, y, z]);
    return K.l(a[0], a[1], b[0], b[1], 'lm') + K.t(b[0] + (e === 'z' ? 0 : 8), b[1] + (e === 'z' ? -6 : 4), e, 's tm');
  }).join('');
  const fl3 = (K, C, a, b, cls, et) => { const p = C.P(a), q = C.P(b); return flx(K, p[0], p[1], q[0], q[1], cls, et); };
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const uni = a => { const n = Math.sqrt(dot(a, a)); return a.map(x => x / n); };
  // Trozo del plano de normal n que pasa por O, de semilado s.
  const plano = (K, C, n, O, s, cls = 'fa') => {
    const e = Math.abs(n[2]) < 0.9 * Math.sqrt(dot(n, n)) ? [0, 0, 1] : [1, 0, 0], a = uni(cruz(n, e)), b = uni(cruz(n, a));
    const q = (i, j) => C.P([0, 1, 2].map(k => O[k] + s * (i * a[k] + j * b[k])));
    return K.p([q(-1, -1), q(1, -1), q(1, 1), q(-1, 1)], cls);
  };
  const frac3 = k => (k % 3 === 0 ? `${k / 3}` : `${k}/3`);

  // 1 · perpendiculares: u = (2, 1), w = (−1, 2)
  const P1 = pl({ x0: -3, x1: 4, y0: -1, y1: 4 }, 120, 168, 30);
  const recto = (v, K) => {
    let h = rej(K, P1, false) + fl(K, P1, [0, 0], [2, 1], 'lg gr', 'u') + fl(K, P1, [0, 0], [-1, 2], 'la gr', 'w');
    h += K.f(v.e, escuadra(K, [P1.X(0), P1.Y(0)], [2, -1], [-1, -2], 11) + K.t(332, 16, '(2, 1) · (−1, 2) = −2 + 2 = 0', 's to', 'end'));
    h += K.f(v.p, fl(K, P1, [2, 1], [1, 3], 'la d') + fl(K, P1, [0, 0], [1, 3], 'lo gr', 'u + w') + K.t(332, 34, '‖u + w‖² = 10 = 5 + 5', 's to', 'end'));
    return h + K.f(v.c, K.c(P1.X(0), P1.Y(0), 5, 'fk') + K.t(P1.X(0) - 8, P1.Y(0) + 16, '0', 's', 'end'));
  };
  const P1b = pl({ x0: -4, x1: 4, y0: -4, y1: 4 }, 170, 118, 24);
  const busca = (v, K) => {
    const d = v.x + 3 * v.y, ok = d === 0 && (v.x || v.y);
    return rej(K, P1b) + K.l(P1b.X(-4 / 3), P1b.Y(-4), P1b.X(4 / 3), P1b.Y(4), 'lg d') + fl(K, P1b, [0, 0], [1, 3], 'lg gr', '(1, 3)')
      + fl(K, P1b, [0, 0], [v.x, v.y], 'la gr', 'w') + (ok ? escuadra(K, [P1b.X(0), P1b.Y(0)], [1, -3], [v.x, -v.y], 10) : '')
      + K.t(332, 16, `(1, 3) · w = ${sg(d)}`, ok ? 'to' : 'ta', 'end');
  };

  // 2 · la sombra: u = (−1, 5) sobre v = (1, 1) → p = (2, 2), z = (−3, 3)
  const P2 = pl({ x0: -2, x1: 5, y0: -1, y1: 6 }, 104, 190, 26);
  const sombra = (v, K) => {
    let h = rej(K, P2, false) + K.l(P2.X(-1), P2.Y(-1), P2.X(5), P2.Y(5), 'lm d') + fl(K, P2, [0, 0], [1, 1], 'lg gr', 'v') + fl(K, P2, [0, 0], [-1, 5], 'la gr', 'u');
    h += K.f(v.luz, [0, 1, 2].map(k => flx(K, P2.X(-1 - k * 0.6), P2.Y(5 - k * 0.6), P2.X(0.2 - k * 0.6), P2.Y(3.8 - k * 0.6), 'lm d')).join('') + K.t(8, 16, 'luz perpendicular a v', 's tm', 'start'));
    h += K.f(v.p, fl(K, P2, [0, 0], [2, 2], 'lo gr', 'p') + K.t(332, 16, 'p = (4/2) · v = (2, 2)', 's to', 'end'));
    return h + K.f(v.z, K.l(P2.X(-1), P2.Y(5), P2.X(2), P2.Y(2), 'lf gr') + escuadra(K, [P2.X(2), P2.Y(2)], [-1, 1], [-3, -3], 9)
      + K.t(P2.X(0.4), P2.Y(3.9), 'z', 'tf') + K.t(332, 34, 'z = u − p = (−3, 3)', 's tf', 'end'));
  };
  const P2b = pl({ x0: -2, x1: 6, y0: -5, y1: 2 }, 76, 64, 26);
  const pie = (v, K) => {
    const S = [v.t, -v.t], z = [5 - S[0], 1 - S[1]], d = z[0] - z[1], ok = v.t === 2;
    return rej(K, P2b) + K.l(P2b.X(-1.5), P2b.Y(1.5), P2b.X(5), P2b.Y(-5), 'lm d') + fl(K, P2b, [0, 0], [1, -1], 'lg gr', 'v') + fl(K, P2b, [0, 0], [5, 1], 'la gr', 'u')
      + K.l(P2b.X(5), P2b.Y(1), P2b.X(S[0]), P2b.Y(S[1]), ok ? 'lf gr' : 'lm d') + (ok ? escuadra(K, [P2b.X(2), P2b.Y(-2)], [-1, -1], [3, -3]) : '')
      + K.t(332, 238, `(u − t·v) · v = ${sg(d)}`, ok ? 'to' : 'ta', 'end');
  };

  // 3 · rectas y planos: el plano 2x + y + 2z = 4 (normal (2, 1, 2), de largo 3)
  const C3 = cam(150, 158, 30), N3 = [2, 1, 2], O3 = N3.map(x => x * 4 / 9);
  const espacio = (v, K) => {
    let h = ejes(K, C3, 3) + K.f(v.pl, plano(K, C3, N3, O3, 1.6) + K.t(8, 16, '2x + y + 2z = 4', 'ta', 'start'));
    h += K.f(v.n, fl3(K, C3, O3, O3.map((x, i) => x + N3[i] * 0.4), 'lo gr', 'n = (2, 1, 2)'));
    const a = C3.P([-0.5, -1.5, -0.5]), b = C3.P([2, 1, 2]), X = C3.P([1, 0, 1]);
    h += K.f(v.r, K.l(a[0], a[1], b[0], b[1], 'lg gr') + K.c(X[0], X[1], 4, 'fk') + K.t(8, 34, 'recta (0, −1, 0) + t(1, 1, 1)', 's tg', 'start'));
    const Q = C3.P([3, 1, 2]), H = C3.P([3 - 14 / 9, 1 - 7 / 9, 2 - 14 / 9]);
    h += K.f(v.d, K.c(Q[0], Q[1], 4, 'fF') + K.l(Q[0], Q[1], H[0], H[1], 'lf gr d') + K.t(Q[0] + 8, Q[1] - 4, 'Q', 's tf', 'start') + K.t(332, 16, 'distancia = |11 − 4| / 3 = 7/3', 's tf', 'end'));
    return h + K.f(v.x, fl3(K, C3, [0, 0, 0], [1, 0, 1], 'la gr', 'u') + fl3(K, C3, [0, 0, 0], [0, 1, 0], 'lg gr', 'v') + fl3(K, C3, [0, 0, 0], [-1, 0, 1], 'lo gr', 'u × v')
      + K.t(332, 214, '(1, 0, 1) × (0, 1, 0) = (−1, 0, 1)', 's to', 'end'));
  };
  const C3b = cam(140, 150, 22), A3 = [2, 1, 1], N3b = [1, 2, 2];
  const subePlano = (v, K) => {
    const val = dot(N3b, A3), ok = v.d === val, a = C3b.P(A3);
    let h = ejes(K, C3b, 3.4) + plano(K, C3b, N3b, N3b.map(x => x * v.d / 9), 1.8, ok ? 'fG' : 'fa') + K.c(a[0], a[1], 5, 'fF') + K.t(a[0] + 8, a[1] - 6, 'A (2, 1, 1)', 's tf', 'start');
    h += K.l(316, 44, 316, 204, 'lm') + K.t(304, 30, 'd', 's tm') + K.t(8, 16, `x + 2y + 2z = ${v.d}`, ok ? 'to' : 'ta', 'start');
    return h + K.t(8, 214, `en A: 2 + 2 + 2 = ${val}`, 's tm', 'start');
  };

  // Problema: la lámpara (0, 0, h) a 3 m del plano x + 2y + 2z = 1
  const C4 = cam(150, 196, 20), N4 = [1, 2, 2], O4 = N4.map(x => x / 9);
  const ejes4 = (K, C) => [[3, 0, 0, 'x'], [0, 3, 0, 'y'], [0, 0, 7.5, 'z']].map(([x, y, z, e]) => {
    const a = C.P([0, 0, 0]), b = C.P([x, y, z]);
    return K.l(a[0], a[1], b[0], b[1], 'lm') + K.t(b[0] + (e === 'z' ? 0 : 8), b[1] + (e === 'z' ? -6 : 4), e, 's tm');
  }).join('');
  const lampara = (v, K) => {
    const h0 = v.h, k = dot(N4, [0, 0, h0]) - 1, Q = C4.P([0, 0, h0]), H = C4.P([0, 0, h0].map((x, i) => x - k * N4[i] / 9)), ok = Math.abs(k) === 9;
    let h = ejes4(K, C4) + plano(K, C4, N4, O4, 3, 'fa') + K.t(8, 16, 'plano x + 2y + 2z = 1', 'ta', 'start');
    h += K.l(Q[0], Q[1], H[0], H[1], ok ? 'lo gr d' : 'lf d') + K.c(Q[0], Q[1], 6, 'fO') + K.t(Q[0] - 10, Q[1] + 4, 'lámpara', 's', 'end');
    return h + K.t(332, 16, `distancia = ${frac3(Math.abs(k))}`, ok ? 'to' : 'ta', 'end');
  };

  xpLec('lin-3', [
    ['Perpendiculares',
      xpMira('dibujo', 'Dos vectores son **perpendiculares** cuando su producto punto es cero.', { dib: recto, v: { e: 0, p: 0, c: 0 }, alto: 200 }, [
        ['Aquí u = (2, 1) y w = (−1, 2). A simple vista forman una esquina recta.', {}],
        ['Su producto punto es 2 · (−1) + 1 · 2 = 0. Producto cero quiere decir ángulo recto.', { e: 1 }, '$\\mathbf{u} \\cdot \\mathbf{w} = 0 \\iff \\mathbf{u} \\perp \\mathbf{w}$'],
        ['A esos vectores se les llama ortogonales. En ℝ³ igual: (1, 1, 1) · (1, −2, 1) = 0.', {}, '$1 - 2 + 1 = 0$'],
        ['Con dos vectores ortogonales vale Pitágoras: el largo al cuadrado de la suma es la suma de los cuadrados.', { p: 1 }, '$\\|\\mathbf{u} + \\mathbf{w}\\|^2 = \\|\\mathbf{u}\\|^2 + \\|\\mathbf{w}\\|^2$'],
        ['El vector cero es ortogonal a todos, porque su producto punto con cualquiera da 0.', { c: 1 }],
      ], 'Ortogonales quiere decir producto punto cero: $\\mathbf{u} \\cdot \\mathbf{w} = 0$. Para ellos vale Pitágoras.'),
      xpHaz('dibujo', 'Arrastra la punta de $\\mathbf{w}$ hasta un punto donde quede **perpendicular** a $(1, 3)$, sin dejarla en el origen.', { dib: busca, v: { x: 3, y: 2 }, alto: 236,
        manijas: [{ k: ['x', 'y'], min: [-4, -4], max: [4, 4], paso: 1, en: v => [P1b.X(v.x), P1b.Y(v.y)], de: (x, y) => [(x - P1b.ox) / P1b.u, (P1b.oy - y) / P1b.u] }],
        cumple: v => v.x + 3 * v.y === 0 && (v.x !== 0 || v.y !== 0), sol: { x: 3, y: -1 }, lee: v => `$1 \\cdot ${v.x} + 3 \\cdot ${v.y} = ${v.x + 3 * v.y}$`,
        dice: v => (v.x + 3 * v.y === 0 ? (v.x || v.y ? 'Producto cero: forman ángulo recto.' : 'El cero no da una dirección: busca otro.') : 'El producto punto tiene que dar 0.') },
        'Sirven $(3, -1)$ y $(-3, 1)$: los dos cumplen $x + 3y = 0$ y están sobre la recta punteada.')],
    ['Sombras: la proyección',
      xpMira('dibujo', 'La **proyección** de u sobre v es la sombra de u cuando la luz cae perpendicular a v.', { dib: sombra, v: { luz: 0, p: 0, z: 0 }, alto: 210 }, [
        ['Queremos saber cuánto de u = (−1, 5) va en la dirección de v = (1, 1).', {}],
        ['Imagina una luz que cae en ángulo recto sobre la recta de v: u deja una sombra sobre ella.', { luz: 1 }],
        ['La sombra es un múltiplo de v: u · v entre v · v da 2, así que p = (2, 2).', { p: 1 }, '$\\operatorname{proy}_{\\mathbf{v}}\\mathbf{u} = \\tfrac{\\mathbf{u} \\cdot \\mathbf{v}}{\\mathbf{v} \\cdot \\mathbf{v}}\\,\\mathbf{v}$'],
        ['Lo que sobra, z = u − p = (−3, 3), cae en ángulo recto sobre v: z · v = 0.', { z: 1 }, '$\\mathbf{z} = \\mathbf{u} - \\mathbf{p},\\quad \\mathbf{z} \\cdot \\mathbf{v} = 0$'],
        ['Así u queda partido en dos: una parte a lo largo de v y otra perpendicular.', {}, '$\\mathbf{u} = \\mathbf{p} + \\mathbf{z}$'],
      ], 'La proyección es $\\tfrac{\\mathbf{u} \\cdot \\mathbf{v}}{\\mathbf{v} \\cdot \\mathbf{v}}\\mathbf{v}$; lo que sobra es perpendicular a v.'),
      xpHaz('dibujo', 'Con $\\mathbf{u} = (5, 1)$ y $\\mathbf{v} = (1, -1)$, desliza el pie $t\\mathbf{v}$ por la recta hasta donde el segmento a la punta de $\\mathbf{u}$ caiga en **ángulo recto**.', { dib: pie, v: { t: 0 }, alto: 250,
        manijas: [{ k: 't', min: -1, max: 4, paso: 1, en: v => [P2b.X(v.t), P2b.Y(-v.t)], de: (x, y) => ((x - P2b.ox) / P2b.u - (P2b.oy - y) / P2b.u) / 2 }],
        cumple: v => v.t === 2, sol: { t: 2 }, lee: v => `$(\\mathbf{u} - ${v.t}\\mathbf{v}) \\cdot \\mathbf{v} = ${(5 - v.t) - (1 + v.t)}$`,
        dice: v => (v.t === 2 ? 'Ángulo recto: ese es el pie de la proyección.' : 'El segmento todavía no es perpendicular a v.') },
        '$t = \\tfrac{5 - 1}{2} = 2$: la proyección es $(2, -2)$ y lo que sobra, $(3, 3)$, es perpendicular a $(1, -1)$.')],
    ['Rectas y planos en el espacio',
      xpMira('dibujo', 'En el espacio, un plano se describe con un vector **perpendicular** a él: su normal.', { dib: espacio, v: { pl: 0, n: 0, r: 0, d: 0, x: 0 }, alto: 230 }, [
        ['Un plano en el espacio es como una hoja infinita. Este es 2x + y + 2z = 4.', { pl: 1 }],
        ['Sus coeficientes forman la normal n = (2, 1, 2): la flecha que sale del plano en ángulo recto.', { n: 1 }, '$\\mathbf{n} \\cdot (X - P) = 0 \\iff ax + by + cz = d$'],
        ['Una recta es un punto más múltiplos de una dirección. Esta toca el plano en t = 1, en (1, 0, 1).', { r: 1 }, '$X = \\mathbf{p} + t\\mathbf{d}$'],
        ['La distancia de Q = (3, 1, 2) al plano se mide por la normal: |11 − 4| entre ‖n‖ = 3.', { d: 1 }, '$\\tfrac{|\\mathbf{n} \\cdot Q - d|}{\\|\\mathbf{n}\\|} = \\tfrac{7}{3}$'],
        ['El producto cruz da un vector perpendicular a dos: (1, 0, 1) × (0, 1, 0) = (−1, 0, 1).', { x: 1 }, '$\\mathbf{u} \\times \\mathbf{v} = (u_2v_3 - u_3v_2,\\, u_3v_1 - u_1v_3,\\, u_1v_2 - u_2v_1)$'],
        ['Su largo, √2, es el área del paralelogramo que forman los dos vectores.', {}, '$\\|\\mathbf{u} \\times \\mathbf{v}\\| = \\text{área}$'],
      ], 'Un plano es $\\mathbf{n} \\cdot (X - P) = 0$; a él se llega por la normal, y $\\mathbf{u} \\times \\mathbf{v}$ es perpendicular a los dos.'),
      xpHaz('dibujo', 'Mueve el número $d$ del plano $x + 2y + 2z = d$ hasta que el plano pase por el punto $A = (2, 1, 1)$.', { dib: subePlano, v: { d: 2 }, alto: 226,
        manijas: [{ k: 'd', min: 0, max: 10, paso: 1, cara: 'v', en: v => [316, 204 - v.d * 16], de: (x, y) => (204 - y) / 16 }],
        cumple: v => v.d === 6, sol: { d: 6 }, lee: v => `$2 + 2 \\cdot 1 + 2 \\cdot 1 = 6$ y $d = ${v.d}$`,
        dice: v => (v.d === 6 ? 'El plano pasa por A: A cumple la ecuación.' : v.d < 6 ? 'El plano quedó por debajo de A: sube d.' : 'El plano quedó por encima de A: baja d.') },
        'A está en el plano si cumple la ecuación: $2 + 2 \\cdot 1 + 2 \\cdot 1 = 6$, así que $d = 6$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una lámpara cuelga en $(0, 0, h)$ sobre una rampa plana $x + 2y + 2z = 1$. Debe quedar a **3 m** de la rampa. Sube o baja la lámpara.', { dib: lampara, v: { h: 1 }, alto: 220,
        manijas: [{ k: 'h', min: 0, max: 7, paso: 1, cara: 'v', en: v => C4.P([0, 0, v.h]), de: (x, y) => (196 - y) / (20 * CE) }],
        cumple: v => v.h === 5, sol: { h: 5 }, lee: v => `$\\tfrac{|2 \\cdot ${v.h} - 1|}{3} = ${v.h === 5 ? 3 : `\\tfrac{${Math.abs(2 * v.h - 1)}}{3}`}$`,
        dice: v => (v.h === 5 ? 'Justo 3 m, medidos por la normal.' : 'La distancia tiene que dar 3: |2h − 1| debe ser 9.') },
        'La distancia es $\\tfrac{|0 + 0 + 2h - 1|}{\\sqrt{1 + 4 + 4}} = \\tfrac{|2h - 1|}{3} = 3$, así que $2h - 1 = 9$ y $h = 5$.')],
  ], 'Ortogonal es producto punto cero; la proyección es la sombra perpendicular, y la normal describe un plano.');
}
;
//#archivo js/explora-lin-4.js
// Álgebra Lineal · explicación de lin-4 «Sistemas y matriz aumentada» (spec 2026-12-07-curso-algebra-lineal). Intuición
// primero: una ecuación lineal es una recta (o un plano), la solución es lo común y la matriz aumentada guarda solo los números.
// Los ejemplos no son los de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  const LK = (() => {
    const n2 = x => Math.round(x * 100) / 100, txt = x => sg(x);
    const ancho = s => { let w = 0; for (const ch of String(s)) w += /[0-9−\-+=]/.test(ch) ? 7.4 : /[a-zλ]/.test(ch) ? 6.6 : ch === '/' ? 4.6 : 7; return w; };
    const colW = (M, o = {}) => o.w || Math.max(24, ...M.flat().map(s => ancho(txt(s)) + 12));
    const matW = (M, o = {}) => colW(M, o) * M[0].length + 14;
    const cor = (K, x, y, h, l) => K.pl([[x + 6 * l, y], [x, y], [x, y + h], [x + 6 * l, y + h]], 'lk-cb');
    function mat(K, x, y, M, o = {}) {
      const w = colW(M, o), h = o.h || 22, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
      let s = '';
      for (let i = 0; i < m; i++) { const c = o.fila?.(i); if (c) s += K.r(x + 4, y + 4 + i * h, W - 8, h, c, 4); }
      s += cor(K, x, y, H, 1) + cor(K, x + W, y, H, -1);
      if (o.aug != null) s += K.l(x + 7 + o.aug * w, y + 5, x + 7 + o.aug * w, y + H - 5, 'lm');
      M.forEach((r, i) => r.forEach((e, j) => { s += K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, txt(e), o.cls?.(i, j) || ''); }));
      return s;
    }
    const plano = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
    function rejilla(K, P, o = {}) {
      let h = '';
      for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
      for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
      const cada = o.cada || 2, yx = P.y0 < 0 ? P.Y(0) + 13 : P.Y(P.y0) + 13, xy = P.x0 < 0 ? P.X(0) - 5 : P.X(P.x0) - 5;
      for (let x = Math.ceil(P.x0); x <= P.x1; x++) if (x && x % cada === 0) h += K.t(P.X(x), yx, sg(x), 's tm');
      for (let y = Math.ceil(P.y0); y <= P.y1; y++) if (y && y % cada === 0) h += K.t(xy, P.Y(y) + 4, sg(y), 's tm', 'end');
      return h;
    }
    function p3({ cx = 170, cy = 130, u = 30, az = 35, el = 22 } = {}) {
      const a = az * Math.PI / 180, e = el * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e);
      return { P: ([x, y, z]) => { const X = x * ca - y * sa, Y = x * sa + y * ca; return [cx + X * u, cy - (z * ce - Y * se) * u]; } };
    }
    const ejes3 = (K, C, L) => [[L, 0, 0, 'x'], [0, L, 0, 'y'], [0, 0, L, 'z']].map(([x, y, z, et]) => {
      const a = C.P([0, 0, 0]), b = C.P([x, y, z]); return K.l(a[0], a[1], b[0], b[1], 'lm') + K.t(b[0] + (et === 'z' ? 0 : 8), b[1] + (et === 'z' ? -6 : 4), et, 's tm');
    }).join('');
    const plano3 = (K, C, u, v, o, cls, t) => { const q = (s, r) => C.P([0, 1, 2].map(i => o[i] + s * u[i] + r * v[i])); return K.p([q(-t, -t), q(t, -t), q(t, t), q(-t, t)], cls); };
    const recta3 = (K, C, p, d, t0, t1, cls) => { const a = C.P(p.map((x, i) => x + t0 * d[i])), b = C.P(p.map((x, i) => x + t1 * d[i])); return K.l(a[0], a[1], b[0], b[1], cls); };
    return { mat, matW, plano, rejilla, p3, ejes3, plano3, recta3, menos: sg };
  })();
  const trozo = (a, b, c, P) => {
    const q = [], m = (x, y) => { if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9 && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) q.push([x, y]); };
    if (Math.abs(b) > 1e-9) { m(P.x0, (c - a * P.x0) / b); m(P.x1, (c - a * P.x1) / b); }
    if (Math.abs(a) > 1e-9) { m((c - b * P.y0) / a, P.y0); m((c - b * P.y1) / a, P.y1); }
    let s = null, d = 0;
    q.forEach(u => q.forEach(w => { const e = Math.hypot(u[0] - w[0], u[1] - w[1]); if (e > d + 1e-9) { d = e; s = [u, w]; } }));
    return s;
  };
  const rec = (K, P, a, b, c, cls) => { if (!a && !b) return ''; const s = trozo(a, b, c, P); return s ? K.l(P.X(s[0][0]), P.Y(s[0][1]), P.X(s[1][0]), P.Y(s[1][1]), cls) : ''; };
  const par = n => (n < 0 ? `(${n})` : `${n}`);

  // 1 · ecuaciones y soluciones
  const P1 = LK.plano({ x0: 0, x1: 8, y0: 0, y1: 7 }, 22, 204, 24);
  const PTS = [[0, 6], [1, 4], [2, 2], [3, 0]];
  const ecs = (v, K) => {
    let h = LK.rejilla(K, P1) + PTS.map(([x, y], k) => (k < Math.round(v.n) ? K.c(P1.X(x), P1.Y(y), 5, 'fA') : '')).join('');
    h += K.f(v.nl, K.t(332, 18, '2x + y = 6   lineal', 's to', 'end'));
    h += K.f(v.nl - 1, K.t(332, 36, 'x·y = 6   no lineal', 's tf', 'end') + K.t(332, 54, 'x² + y = 6   no lineal', 's tf', 'end'));
    h += K.f(v.r1, rec(K, P1, 2, 1, 6, 'la gr') + K.t(P1.X(0) + 8, P1.Y(6) - 6, '2x + y = 6', 's ta', 'start'));
    h += K.f(v.r2, rec(K, P1, 1, -1, 0, 'lg gr') + K.t(P1.X(6) + 6, P1.Y(6) + 16, 'x − y = 0', 's tg', 'start'));
    return h + K.f(v.z, K.c(P1.X(2), P1.Y(2), 9, 'fo') + K.t(P1.X(2) + 12, P1.Y(2) + 20, '(2, 2)', 's to', 'start'));
  };
  const haz1 = (v, K) => LK.rejilla(K, P1) + rec(K, P1, 1, 1, 5, 'la gr') + rec(K, P1, 1, -2, -1, 'lg gr')
    + K.t(332, 18, 'x + y = 5', 's ta', 'end') + K.t(332, 36, 'x − 2y = −1', 's tg', 'end');

  // 2 · ninguna, una o infinitas
  const P2 = LK.plano({ x0: -5, x1: 5, y0: -3, y1: 4 }, 170, 132, 22);
  const C2 = LK.p3({ cx: 170, cy: 130, u: 22, az: 35, el: 22 });
  const OTRA = { una: [1, -1, -1, 'x − y = −1', 'se cortan: una solución'], ninguna: [1, 1, -2, 'x + y = −2', 'paralelas: ninguna solución'],
    infinitas: [2, 2, 6, '2x + 2y = 6', 'la misma recta: infinitas soluciones'] };
  const casos = (v, K) => {
    if (v.caso === 'planos') {
      return LK.ejes3(K, C2, 3.5) + LK.plano3(K, C2, [1, 0, 0], [0, 1, 0], [0, 0, 1], 'fa', 2.2) + LK.plano3(K, C2, [0, 1, 0], [0, 0, 1], [1, 0, 0], 'fg', 2.2)
        + LK.plano3(K, C2, [1, 0, 0], [0, 0, 1], [0, 1, 0], 'fo', 2.2) + (() => { const q = C2.P([1, 1, 1]); return K.c(q[0], q[1], 6, 'fk'); })()
        + K.t(170, 252, 'tres planos con un solo punto común', 's tm');
    }
    const o = OTRA[v.caso];
    return LK.rejilla(K, P2) + rec(K, P2, 1, 1, 3, 'la gr') + rec(K, P2, o[0], o[1], o[2], v.caso === 'infinitas' ? 'lf gr d' : 'lf gr')
      + K.t(8, 18, 'x + y = 3', 's ta', 'start') + K.t(332, 18, o[3], 's tf', 'end') + K.t(170, 252, o[4], 's tm')
      + (v.caso === 'una' ? K.c(P2.X(1), P2.Y(2), 6, 'fo') : '');
  };
  const haz2 = (v, K) => LK.rejilla(K, P2) + rec(K, P2, 1, 1, 1, 'la gr') + rec(K, P2, v.a, 2, 3, 'lf gr')
    + K.t(8, 18, 'x + y = 1', 's ta', 'start') + K.t(332, 18, `${sg(v.a)}x + 2y = 3`, 's tf', 'end');

  // 3 · la matriz aumentada
  const CRUDAS = ['x + 2y = 9 − z', '3y = x + 1', '2z − 4 = y'], ORDEN = ['x + 2y + z = 9', '−x + 3y + 0z = 1', '0x − y + 2z = 4'];
  const M3 = [[1, 2, 1, 9], [-1, 3, 0, 1], [0, -1, 2, 4]], O3 = { w: 26, h: 26 };
  const matriz = (v, K) => {
    let h = K.t(8, 22, 'como llega', 's tm', 'start') + K.f(v.ord, K.t(104, 22, 'ordenada', 's tm', 'start'));
    CRUDAS.forEach((e, i) => { h += K.t(8, 52 + i * 30, e, 's', 'start') + K.f(v.ord, K.t(104, 52 + i * 30, ORDEN[i], 's ta', 'start')); });
    h += K.f(v.cero, K.r(160, 54, 28, 22, 'fho', 4) + K.r(102, 114, 28, 22, 'fho', 4));
    const k = Math.round(v.k), vis = M3.map((r, i) => r.map(e => (i < k ? e : '')));
    h += K.f(v.k, LK.mat(K, 210, 30, vis, { ...O3, aug: 3, fila: i => (i < k && v.eqv > 0.5 && i === 1 ? 'fh' : '') }));
    h += K.f(v.col, ['x', 'y', 'z', 'b'].map((e, j) => K.t(210 + 7 + j * 26 + 13, 22, e, 's tm')).join(''));
    h += K.f(v.k, K.t(269, 132, '[A | b]', 's tm'));
    return h + K.f(v.eqv, K.t(170, 172, 'reordenar o escalar filas: mismas soluciones', 's to'));
  };
  const HZ3 = [[3, -2, -1, 5], [-2, 1, 0, -4]], hueco3 = [[0, 1], [1, 0], [1, 3]];
  const slot3 = (i, j) => ({ x: 120 + 7 + j * 44 + 22, y: 64 + 4 + i * 40 + 20, w: 40, h: 34 });
  const fondo3 = K => K.t(8, 18, '3x − z = 2y + 5', 's', 'start') + K.t(8, 38, 'y + 4 = 2x', 's', 'start')
    + ['x', 'y', 'z', 'b'].map((e, j) => K.t(120 + 7 + j * 44 + 22, 58, e, 's tm')).join('')
    + LK.mat(K, 120, 64, HZ3.map((r, i) => r.map((e, j) => (hueco3.some(([a, b]) => a === i && b === j) ? '' : e))), { w: 44, h: 40, aug: 3 });

  // 4 · tres incógnitas: planos
  const C4 = LK.p3({ cx: 160, cy: 134, u: 26, az: 38, el: 24 });
  const tres = (v, K) => {
    let h = LK.ejes3(K, C4, 3.6);
    h += K.f(v.p1, LK.plano3(K, C4, [1, 0, 0], [0, 1, 0], [1.2, 1.6, 2], 'fa', 1.9) + K.t(8, 18, 'z = 2', 's ta', 'start'));
    h += K.f(v.p2, LK.plano3(K, C4, [0, 1, 0], [0, 0, 1], [1, 1.6, 1.2], 'fg', 1.9) + K.t(8, 36, 'x = 1', 's tg', 'start'));
    h += K.f(v.rec, LK.recta3(K, C4, [1, 0, 2], [0, 1, 0], -0.6, 3.8, 'lm gr') + K.t(332, 18, 'recta común: (1, t, 2)', 's tm', 'end'));
    h += K.f(v.p3, LK.plano3(K, C4, [1, 0, 0], [0, 0, 1], [1.2, 3, 1.2], 'fo', 1.7) + K.t(8, 54, 'y = 3', 's to', 'start'));
    const q = C4.P([1, 3, 2]);
    return h + K.f(v.pt, K.c(q[0], q[1], 7, 'fk') + K.t(q[0] + 10, q[1] - 10, '(1, 3, 2)', 's to', 'start'));
  };
  const C4b = LK.p3({ cx: 160, cy: 120, u: 24, az: 38, el: 24 });
  const haz4 = (v, K) => {
    const X = [v.t, 4 - v.t, 1], q = C4b.P(X);
    return LK.ejes3(K, C4b, 3.6) + LK.plano3(K, C4b, [0.7071, -0.7071, 0], [0, 0, 1], [2, 2, 1], 'fa', 2.4) + LK.plano3(K, C4b, [1, 0, 0], [0, 1, 0], [2, 2, 1], 'fg', 2.2)
      + LK.recta3(K, C4b, [0, 4, 1], [1, -1, 0], -2.2, 5.2, 'lm gr') + K.c(q[0], q[1], 6, 'fA')
      + K.t(8, 18, 'x + y = 4', 's ta', 'start') + K.t(8, 36, 'z = 1', 's tg', 'start') + K.t(332, 18, `P = (${sg(v.t)}, ${sg(4 - v.t)}, 1)`, 's', 'end');
  };

  // Problema: camisetas y gorras
  const P5 = LK.plano({ x0: 0, x1: 12, y0: 0, y1: 13 }, 24, 172, 12);
  const tienda = (v, K) => {
    const a = v.c + v.g, b = 20 * v.c + 15 * v.g;
    return LK.rejilla(K, P5, { cada: 4 }) + rec(K, P5, 1, 1, 12, 'la gr') + rec(K, P5, 20, 15, 205, 'lg gr') + K.c(P5.X(v.c), P5.Y(v.g), 6, 'fA')
      + LK.mat(K, 200, 30, [[1, 1, 12], [20, 15, 205]], { w: 34, h: 26, aug: 2, cls: i => (i ? 'tg' : 'ta') })
      + K.t(332, 112, `${v.c} + ${v.g} = ${a}`, a === 12 ? 's to' : 's tf', 'end') + K.t(332, 130, `20·${v.c} + 15·${v.g} = ${b}`, b === 205 ? 's to' : 's tf', 'end');
  };

  xpLec('lin-4', [
    ['Ecuaciones y soluciones',
      xpMira('dibujo', 'Una ecuación **lineal** tiene muchas soluciones, y juntas dibujan algo.', { dib: ecs, v: { n: 0, nl: 0, r1: 0, r2: 0, z: 0 }, alto: 230 }, [
        ['Una ecuación lineal tiene sus incógnitas solas y a la primera potencia, como 2x + y = 6.', { nl: 1 }],
        ['En cambio, x·y = 6 o x² + y = 6 no son lineales: multiplican incógnitas o las elevan.', { nl: 2 }],
        ['Muchos pares cumplen 2x + y = 6: (0, 6), (1, 4), (2, 2) y (3, 0). Mira dónde caen.', { n: 4 }, '$2 \\cdot 1 + 4 = 6$'],
        ['Todos quedan en fila: las soluciones de una ecuación lineal forman una recta.', { r1: 1 }],
        ['Otra ecuación, x − y = 0, es otra recta. Una solución del sistema cumple las dos a la vez.', { r2: 1 }],
        ['Esa solución es el cruce de las rectas, el punto (2, 2).', { z: 1 }, '$2 \\cdot 2 + 2 = 6 \\quad 2 - 2 = 0$'],
      ], 'Una ecuación lineal es una recta; una solución del sistema es un punto que está en todas sus rectas.'),
      xpHaz('dibujo', 'Arrastra el punto hasta la solución del sistema $x + y = 5$, $x - 2y = -1$.', { dib: haz1, v: { x: 6, y: 5 }, alto: 230,
        manijas: [{ k: ['x', 'y'], min: [0, 0], max: [8, 7], paso: 1, en: v => [P1.X(v.x), P1.Y(v.y)], de: (x, y) => [(x - P1.ox) / P1.u, (P1.oy - y) / P1.u] }],
        cumple: v => v.x + v.y === 5 && v.x - 2 * v.y === -1, sol: { x: 3, y: 2 },
        lee: v => `$${v.x} + ${v.y} = ${v.x + v.y}$ y $${v.x} - 2 \\cdot ${v.y} = ${v.x - 2 * v.y}$`,
        dice: v => { const a = v.x + v.y === 5, b = v.x - 2 * v.y === -1; return a && b ? 'Cumple las dos: es el cruce de las rectas.' : a ? 'Cumple la primera, no la segunda: síguelo por su recta.' : b ? 'Cumple la segunda, no la primera.' : 'Todavía no cumple ninguna de las dos.'; } },
        'El punto $(3, 2)$: $3 + 2 = 5$ y $3 - 4 = -1$.')],
    ['Ninguna, una o infinitas',
      xpMira('dibujo', 'Un sistema lineal solo puede tener **tres** clases de respuesta.', { dib: casos, v: { caso: 'una' }, alto: 262 }, [
        ['Dos rectas del plano pueden cortarse en un punto: el sistema tiene una sola solución.', { caso: 'una' }, '$x + y = 3,\\; x - y = -1 \\Rightarrow (1, 2)$'],
        ['O ser paralelas: nunca se tocan y el sistema no tiene solución.', { caso: 'ninguna' }],
        ['O ser la misma recta escrita dos veces: infinitas soluciones.', { caso: 'infinitas' }, '$2x + 2y = 6$ es $x + y = 3$ por 2'],
        ['No hay otra opción: un sistema lineal nunca tiene exactamente dos soluciones.', { caso: 'infinitas' }],
        ['Con tres incógnitas cada ecuación es un plano, y pasa lo mismo: un punto, una recta entera o nada.', { caso: 'planos' }],
        ['Si un sistema tiene al menos una solución se llama consistente; si no tiene ninguna, inconsistente.', { caso: 'planos' }],
      ], 'Un sistema lineal tiene ninguna, una o infinitas soluciones; con solución se llama consistente.'),
      xpHaz('dibujo', 'Elige $a$ para que el sistema $x + y = 1$, $ax + 2y = 3$ **no tenga solución**.', { dib: haz2, v: { a: 0 }, metas: { a: 2 }, alto: 262,
        manijas: [{ k: 'a', min: -4, max: 4, paso: 1, et: 'a, el coeficiente de x' }],
        lee: v => `$${v.a}x + 2y = 3$`,
        dice: v => (v.a === 2 ? 'Paralelas y distintas: ningún punto cumple las dos.' : 'Todavía se cortan: un punto cumple las dos.') },
        'Con $a = 2$ queda $2x + 2y = 3$, es decir $x + y = 1.5$: paralela a $x + y = 1$ y distinta.')],
    ['La matriz aumentada',
      xpMira('dibujo', 'Para trabajar un sistema basta con sus **números**, bien ordenados.', { dib: matriz, v: { ord: 0, cero: 0, k: 0, col: 0, eqv: 0 }, alto: 184 }, [
        ['Un sistema puede llegar desordenado: incógnitas a los dos lados y alguna que falta.', {}],
        ['Primero se pasa todo a la izquierda, en el orden x, y, z. Al cruzar el igual, un término cambia de signo.', { ord: 1 }],
        ['Una incógnita que no aparece no se borra: lleva un 0 en su lugar.', { cero: 1 }],
        ['Ahora se copian solo los números: cada ecuación es una fila de la matriz.', { k: 3, cero: 0 }],
        ['Las columnas son x, y, z y, tras la raya, b: lo de la derecha del igual. Es la matriz aumentada.', { col: 1 }],
        ['Reordenar las filas o multiplicar una por un número distinto de cero no cambia las soluciones.', { eqv: 1 }],
      ], 'La matriz aumentada [A | b] guarda una fila por ecuación y una columna por incógnita, en el mismo orden.'),
      xpHaz('fichas', 'Ordena cada ecuación y completa su matriz aumentada: arrastra los números que faltan.', {
        slots: hueco3.map(([i, j]) => slot3(i, j)), fichas: ['−2', '−2', '−4', '2', '4', '0'], meta: ['−2', '−2', '−4'], alto: 162, fondo: fondo3 },
        'Ordenadas: $3x - 2y - z = 5$ y $-2x + y + 0z = -4$.')],
    ['Tres incógnitas, tres planos',
      xpMira('dibujo', 'Con x, y, z la idea es la misma, pero en el **espacio**.', { dib: tres, v: { p1: 0, p2: 0, rec: 0, p3: 0, pt: 0 }, alto: 250 }, [
        ['Con tres incógnitas, una ecuación como z = 2 ya no es una recta: es un plano, aquí horizontal.', { p1: 1 }],
        ['x = 1 es otro plano, vertical. Dos planos que no son paralelos se cortan en una recta.', { p2: 1 }],
        ['Los puntos de esa recta, (1, t, 2), cumplen las dos ecuaciones. Falta la tercera.', { rec: 1 }],
        ['El plano y = 3 corta la recta en un solo punto: (1, 3, 2), la solución del sistema.', { p3: 1, pt: 1 }],
        ['Con otros planos, la recta común puede quedar dentro del tercero (infinitas) o no tocarlo (ninguna).', {}],
      ], 'Una ecuación con tres incógnitas es un plano; la solución del sistema es lo que comparten los planos.'),
      xpHaz('dibujo', 'Los planos $x + y = 4$ y $z = 1$ comparten los puntos $(t, 4 - t, 1)$. Mueve $t$ hasta que el punto esté también en $x - y = 2$.', { dib: haz4, v: { t: 0 }, metas: { t: 3 }, alto: 262,
        manijas: [{ k: 't', min: -2, max: 5, paso: 1, et: 't' }],
        lee: v => `$x - y = ${v.t} - ${par(4 - v.t)} = ${2 * v.t - 4}$`,
        dice: v => (v.t === 3 ? 'El punto (3, 1, 1) está en los tres planos.' : `Da x − y = ${sg(2 * v.t - 4)}; tiene que dar 2.`) },
        'Con $t = 3$: $(3, 1, 1)$ y $3 - 1 = 2$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una tienda vendió 12 artículos, camisetas a 20 mil y gorras a 15 mil, y recibió 205 mil. Ajusta cuántas camisetas y cuántas gorras.', { dib: tienda, v: { c: 2, g: 2 }, metas: { c: 5, g: 7 }, alto: 290,
        manijas: [{ k: 'c', min: 0, max: 12, paso: 1, et: 'camisetas' }, { k: 'g', min: 0, max: 12, paso: 1, et: 'gorras' }],
        lee: v => `$${v.c} + ${v.g} = ${v.c + v.g}$ y $20 \\cdot ${v.c} + 15 \\cdot ${v.g} = ${20 * v.c + 15 * v.g}$`,
        dice: v => { const a = v.c + v.g === 12, b = 20 * v.c + 15 * v.g === 205; return a && b ? 'Las dos ecuaciones se cumplen: es el cruce de las rectas.' : a ? 'Son 12 artículos, pero el dinero no da 205.' : b ? 'El dinero da 205, pero no son 12 artículos.' : 'Ninguna de las dos ecuaciones se cumple todavía.'; } },
        'Con $y = 12 - x$: $20x + 15(12 - x) = 205$, $5x = 25$, $x = 5$ camisetas y $7$ gorras.')],
  ], 'Un sistema lineal se guarda en su matriz aumentada; su solución es lo común a todas las ecuaciones: ninguna, una o infinitas.');
}
;
//#archivo js/explora-lin-5.js
// Álgebra Lineal · explicación de lin-5 «Eliminación de Gauss y Gauss-Jordan» (spec 2026-12-07-curso-algebra-lineal). Intuición
// primero: tres operaciones de fila que no cambian las soluciones, la escalera de pivotes, la sustitución hacia atrás y la forma
// reducida, donde la última columna ya es la respuesta. Los ejemplos no son los de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  const LK = (() => {
    const txt = x => sg(x);
    const ancho = s => { let w = 0; for (const ch of String(s)) w += /[0-9−\-+=]/.test(ch) ? 7.4 : /[a-zλ]/.test(ch) ? 6.6 : ch === '/' ? 4.6 : 7; return w; };
    const colW = (M, o = {}) => o.w || Math.max(24, ...M.flat().map(s => ancho(txt(s)) + 12));
    const cor = (K, x, y, h, l) => K.pl([[x + 6 * l, y], [x, y], [x, y + h], [x + 6 * l, y + h]], 'lk-cb');
    function mat(K, x, y, M, o = {}) {
      const w = colW(M, o), h = o.h || 22, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
      let s = '';
      for (let i = 0; i < m; i++) { const c = o.fila?.(i); if (c) s += K.r(x + 4, y + 4 + i * h, W - 8, h, c, 4); }
      s += cor(K, x, y, H, 1) + cor(K, x + W, y, H, -1);
      if (o.aug != null) s += K.l(x + 7 + o.aug * w, y + 5, x + 7 + o.aug * w, y + H - 5, 'lm');
      M.forEach((r, i) => r.forEach((e, j) => { s += K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, txt(e), o.cls?.(i, j) || ''); }));
      return s;
    }
    return { mat };
  })();
  // «F₂ + k·F₁» escrito como se lee.
  const SUB = ['₁', '₂', '₃'];
  const op = (k, a, b) => (k === 0 ? `F${SUB[a]}` : k < 0 ? `F${SUB[a]} − ${k === -1 ? '' : -k}F${SUB[b]}` : `F${SUB[a]} + ${k === 1 ? '' : k}F${SUB[b]}`);
  const flecha = (K, x0, x1, y, et) => K.l(x0, y, x1, y, 'lm') + K.pl([[x1 - 6, y - 4], [x1, y], [x1 - 6, y + 4]], 'lm') + K.t((x0 + x1) / 2, y - 8, et, 's to');
  const O2 = { w: 34, h: 28, aug: 2 }, O3 = { w: 34, h: 28, aug: 3 };

  // 1 · tres operaciones de fila
  const M0 = [[2, 4, 10], [3, 1, 5]], M1 = [[1, 2, 5], [3, 1, 5]], M2 = [[1, 2, 5], [0, -5, -10]];
  const PASO = {
    cambia: [M0, [[3, 1, 5], [2, 4, 10]], 'F₁ ↔ F₂', i => 'fh', 'intercambiar dos filas'],
    escala: [M0, M1, '½F₁', i => (i === 0 ? 'fh' : ''), 'escalar una fila'],
    suma: [M1, M2, 'F₂ − 3F₁', i => (i === 1 ? 'fh' : ''), 'sumar un múltiplo de otra fila'],
  };
  const ops = (v, K) => {
    if (v.p === 'ini') return K.t(170, 24, 'la matriz aumentada de un sistema', 's tm') + LK.mat(K, 112, 46, M0, O2) + K.t(170, 140, '2x + 4y = 10   y   3x + y = 5', 's tm');
    const [a, b, et, fila, nom] = PASO[v.p];
    return K.t(170, 24, nom, 's tm') + LK.mat(K, 20, 46, a, O2) + flecha(K, 142, 198, 82, et) + LK.mat(K, 204, 46, b, { ...O2, fila })
      + K.f(v.eq, K.t(170, 150, 'antes y después, la solución es (1, 2)', 's to'));
  };
  const H1 = [[2, 1, 4], [6, 5, 8]];
  const haz1 = (v, K) => {
    const R = [H1[0], H1[1].map((e, j) => e + v.k * H1[0][j])];
    return K.t(56, 22, 'pivote', 's tm') + LK.mat(K, 20, 30, H1, { ...O2, cls: (i, j) => (i === 0 && j === 0 ? 'to' : '') })
      + flecha(K, 142, 198, 66, op(v.k, 1, 0)) + LK.mat(K, 204, 30, R, { ...O2, fila: i => (i === 1 ? 'fh' : ''), cls: (i, j) => (i === 1 && j === 0 ? (R[1][0] ? 'tf' : 'to') : '') });
  };

  // 2 · la escalera de Gauss
  const ESC = [
    [[1, 2, 1, 4], [2, 5, 1, 8], [-1, 1, 3, 3]],
    [[1, 2, 1, 4], [0, 1, -1, 0], [-1, 1, 3, 3]],
    [[1, 2, 1, 4], [0, 1, -1, 0], [0, 3, 4, 7]],
    [[1, 2, 1, 4], [0, 1, -1, 0], [0, 0, 7, 7]],
  ];
  const ESC_OP = ['', 'F₂ − 2F₁', 'F₃ + F₁', 'F₃ − 3F₂'], ESC_FILA = [-1, 1, 2, 2];
  const X0 = 20, Y0 = 40, W = 34, H = 28;
  const celda = (i, j) => [X0 + 7 + j * W, Y0 + 4 + i * H];
  const bx = j => X0 + 7 + j * W, by = i => Y0 + 4 + i * H;
  const escalera = K => K.pl([[bx(0), by(1)], [bx(1), by(1)], [bx(1), by(2)], [bx(2), by(2)], [bx(2), by(3)]], 'lo gr');
  const gauss = (v, K) => {
    const e = Math.round(v.e);
    let h = ['x', 'y', 'z', 'b'].map((et, j) => K.t(celda(0, j)[0] + W / 2, Y0 - 6, et, 's tm')).join('');
    h += K.f(v.piv, [0, 1, 2].map(i => { const [x, y] = celda(i, i); return i <= Math.max(0, e - 1) || v.esc > 0.5 ? K.r(x + 3, y + 3, W - 6, H - 6, 'fho', 4) : ''; }).join(''));
    h += LK.mat(K, X0, Y0, ESC[e], { ...O3, fila: i => (i === ESC_FILA[e] ? 'fh' : '') });
    if (e) h += K.t(255, 90, ESC_OP[e], 's to');
    return h + K.f(v.esc, escalera(K) + K.t(255, 120, 'forma escalonada', 's to') + K.t(170, 166, 'pivotes 1, 1 y 7: debajo de cada uno, solo ceros', 's tm'));
  };
  const HZ2 = [[1, -1, 2, 1], [0, 1, 3, 2], [0, 2, 5, 6]];
  const slot2 = j => ({ x: 20 + 7 + j * 40 + 20, y: 30 + 4 + 3 * 40 + 20, w: 36, h: 34 });
  const fondo2 = K => ['x', 'y', 'z', 'b'].map((et, j) => K.t(20 + 7 + j * 40 + 20, 22, et, 's tm')).join('')
    + LK.mat(K, 20, 30, [...HZ2, [0, '', '', '']], { w: 40, h: 40, aug: 3, fila: i => (i === 3 ? 'fh' : '') })
    + K.t(268, 122, 'F₃ − 2F₂', 's to') + K.t(268, 194, 'nueva fila 3', 's tm');

  // 3 · sustitución hacia atrás
  const SUST = ESC[3], ECS = ['x + 2y + z = 4', 'y − z = 0', '7z = 7'], VAL = ['x = 1', 'y = 1', 'z = 1'];
  const atras = (v, K) => {
    const act = v.x > 0.5 ? 0 : v.y > 0.5 ? 1 : v.z > 0.5 ? 2 : -1;
    let h = LK.mat(K, 14, 24, SUST, { ...O3, fila: i => (i === act ? 'fh' : '') });
    ECS.forEach((t, i) => { h += K.f(v.eq, K.t(188, 24 + 4 + i * 28 + 19, t, 's', 'start')); });
    h += K.f(v.z, K.t(332, 81, VAL[2], 's to', 'end')) + K.f(v.y, K.t(332, 53, VAL[1], 's to', 'end')) + K.f(v.x, K.t(332, 25, VAL[0], 's to', 'end'));
    return h + K.f(v.ok, K.t(170, 140, 'la solución es (1, 1, 1): de abajo hacia arriba', 's to'));
  };
  const HZ3 = [[1, -1, 2, 5], [0, 1, 1, 4], [0, 0, 2, 6]];
  const slot3 = i => ({ x: 290, y: 24 + 4 + i * 40 + 20, w: 44, h: 34 });
  const fondo3 = K => LK.mat(K, 20, 24, HZ3, { w: 40, h: 40, aug: 3 }) + ['x =', 'y =', 'z ='].map((t, i) => K.t(262, 24 + 4 + i * 40 + 25, t, '', 'end')).join('');

  // 4 · Gauss-Jordan
  const GJ = [ESC[3], [[1, 2, 1, 4], [0, 1, -1, 0], [0, 0, 1, 1]], [[1, 2, 1, 4], [0, 1, 0, 1], [0, 0, 1, 1]],
    [[1, 2, 0, 3], [0, 1, 0, 1], [0, 0, 1, 1]], [[1, 0, 0, 1], [0, 1, 0, 1], [0, 0, 1, 1]]];
  const GJ_OP = ['', '(1/7)F₃', 'F₂ + F₃', 'F₁ − F₃', 'F₁ − 2F₂'], GJ_FILA = [-1, 2, 1, 0, 0];
  const jordan = (v, K) => {
    const g = Math.round(v.g);
    let h = ['x', 'y', 'z', 'b'].map((et, j) => K.t(celda(0, j)[0] + W / 2, Y0 - 6, et, 's tm')).join('');
    h += K.f(v.red, [0, 1, 2].map(i => { const [x, y] = celda(i, i); return K.r(x + 3, y + 3, W - 6, H - 6, 'fhg', 4); }).join(''));
    h += LK.mat(K, X0, Y0, GJ[g], { ...O3, fila: i => (i === GJ_FILA[g] ? 'fh' : '') });
    if (g) h += K.t(255, 90, GJ_OP[g], 's to');
    return h + K.f(v.red, K.t(255, 120, 'forma reducida', 's tg') + K.t(170, 166, 'la última columna ya es la solución (1, 1, 1)', 's to'));
  };
  const H4 = [[1, 4, 9], [0, 1, 2]];
  const haz4 = (v, K) => {
    const R = [H4[0].map((e, j) => e + v.k * H4[1][j]), H4[1]];
    return LK.mat(K, 20, 30, H4, { ...O2, cls: (i, j) => (i === 0 && j === 1 ? 'to' : '') })
      + flecha(K, 142, 198, 66, op(v.k, 0, 1)) + LK.mat(K, 204, 30, R, { ...O2, fila: i => (i === 0 ? 'fh' : ''), cls: (i, j) => (i === 0 && j === 1 ? (R[0][1] ? 'tf' : 'to') : '') });
  };

  // Problema: entradas de cine
  const CI = [[1, 1, 30], [8, 5, 201]], OC = { w: 38, h: 28, aug: 2 };
  const cine = (v, K) => {
    const R = [CI[0], CI[1].map((e, j) => e + v.k * CI[0][j])];
    return ['a', 'n', 'b'].map((et, j) => K.t(14 + 7 + j * 38 + 19, 22, et, 's tm')).join('')
      + LK.mat(K, 14, 30, CI, OC) + flecha(K, 146, 194, 66, op(v.k, 1, 0)) + LK.mat(K, 198, 30, R, { ...OC, fila: i => (i === 1 ? 'fh' : '') })
      + K.t(170, 122, `${sg(R[1][0])}a + ${sg(R[1][1])}n = ${sg(R[1][2])}`, 's', 'middle');
  };

  xpLec('lin-5', [
    ['Tres operaciones de fila',
      xpMira('dibujo', 'Una matriz aumentada se puede **transformar** sin tocar sus soluciones.', { dib: ops, v: { p: 'ini', eq: 0 }, alto: 170 }, [
        ['Esta matriz guarda el sistema 2x + 4y = 10 y 3x + y = 5. Su solución es (1, 2).', { p: 'ini' }],
        ['Intercambiar: dos filas cambian de lugar. Son las mismas ecuaciones en otro orden.', { p: 'cambia' }, '$F_1 \\leftrightarrow F_2$'],
        ['Escalar: una fila se multiplica por un número distinto de cero, aquí por un medio.', { p: 'escala' }, '$\\tfrac{1}{2}F_1$'],
        ['Sumar: a una fila se le suma un múltiplo de otra. Así aparece un cero debajo del 1.', { p: 'suma' }, '$F_2 - 3F_1$'],
        ['Ninguna de las tres cambia la solución: el sistema nuevo es equivalente al de antes.', { eq: 1 }],
      ], 'Intercambiar, escalar por un número distinto de cero y sumar un múltiplo de otra fila no cambian las soluciones.'),
      xpHaz('dibujo', 'Elige $k$ para que $F_2 + kF_1$ ponga un **cero** debajo del pivote 2.', { dib: haz1, v: { k: 0 }, metas: { k: -3 }, alto: 190,
        manijas: [{ k: 'k', min: -5, max: 5, paso: 1, et: 'k, las veces que se suma F₁' }],
        lee: v => `$6 + ${v.k < 0 ? `(${v.k})` : v.k} \\cdot 2 = ${6 + 2 * v.k}$`,
        dice: v => (6 + 2 * v.k === 0 ? 'Cero debajo del pivote: la segunda fila ya no tiene x.' : 6 + 2 * v.k > 0 ? 'Todavía queda x en la segunda fila: resta más veces F₁.' : 'Te pasaste: el número quedó negativo.') },
        'Con $k = -3$: $6 - 3 \\cdot 2 = 0$ y la fila queda $[\\,0 \\;\\; 2 \\mid -4\\,]$.')],
    ['La escalera de Gauss',
      xpMira('dibujo', 'El método de **Gauss** baja columna por columna dejando ceros debajo de cada pivote.', { dib: gauss, v: { e: 0, piv: 0, esc: 0 }, alto: 180 }, [
        ['Se empieza por la primera columna: su número de arriba, el 1, es el primer pivote.', { piv: 1 }],
        ['F₂ − 2F₁ pone un cero debajo del pivote, en la segunda fila.', { e: 1 }],
        ['F₃ + F₁ pone el otro cero. La primera columna ya está lista.', { e: 2 }],
        ['El pivote de la segunda fila es su 1. F₃ − 3F₂ deja un cero debajo de él.', { e: 3 }],
        ['Cada fila empieza más a la derecha que la de arriba: es la forma escalonada.', { esc: 1 }],
        ['Si aparece una fila de puros ceros, se deja al final, debajo de la escalera.', {}],
      ], 'En la forma escalonada cada fila empieza más a la derecha que la anterior y debajo de cada pivote hay ceros.'),
      xpHaz('fichas', 'Haz $F_3 - 2F_2$ y escribe la nueva tercera fila: arrastra sus números.', {
        slots: [1, 2, 3].map(slot2), fichas: ['0', '−1', '2', '4', '11', '−2'], meta: ['0', '−1', '2'], alto: 220, fondo: fondo2 },
        '$5 - 2 \\cdot 3 = -1$ y $6 - 2 \\cdot 2 = 2$: la fila queda $[\\,0 \\;\\; 0 \\;\\; -1 \\mid 2\\,]$.')],
    ['Sustitución hacia atrás',
      xpMira('dibujo', 'La escalera se resuelve **de abajo hacia arriba**.', { dib: atras, v: { eq: 0, z: 0, y: 0, x: 0, ok: 0 }, alto: 160 }, [
        ['Cada fila de la escalera vuelve a ser una ecuación, y la última tiene una sola incógnita.', { eq: 1 }],
        ['7z = 7 da z = 1. Se empieza siempre por abajo.', { z: 1 }],
        ['Con z = 1, la segunda fila, y − z = 0, da y = 1.', { y: 1 }],
        ['Con y y z conocidas, la primera fila queda x + 2 + 1 = 4, y da x = 1.', { x: 1 }, '$x + 2 \\cdot 1 + 1 = 4$'],
        ['La solución (1, 1, 1) cumple también el sistema del principio: las operaciones no la cambiaron.', { ok: 1 }],
      ], 'Desde la forma escalonada se despeja la última incógnita y se sustituye hacia arriba, fila por fila.'),
      xpHaz('fichas', 'Resuelve la escalera de abajo hacia arriba: arrastra el valor de cada incógnita.', {
        slots: [2, 1, 0].map(slot3), fichas: ['3', '1', '0', '6', '7', '2'], meta: ['3', '1', '0'], alto: 160, fondo: fondo3 },
        '$2z = 6$ da $z = 3$; $y + 3 = 4$ da $y = 1$; $x - 1 + 6 = 5$ da $x = 0$.')],
    ['Gauss-Jordan',
      xpMira('dibujo', 'Gauss-Jordan sigue limpiando hasta que la respuesta **se lee sola**.', { dib: jordan, v: { g: 0, red: 0 }, alto: 180 }, [
        ['Se parte de la escalera. Primero cada pivote se vuelve 1: la tercera fila se divide por 7.', { g: 1 }],
        ['Ahora se ponen ceros también encima de los pivotes, empezando por el de abajo.', { g: 2 }],
        ['F₁ − F₃ limpia la tercera columna de la primera fila.', { g: 3 }],
        ['F₁ − 2F₂ limpia la segunda columna. A la izquierda queda la identidad.', { g: 4 }],
        ['Es la forma escalonada reducida: la columna b ya es la solución, sin sustituir nada.', { red: 1 }],
      ], 'En la forma reducida cada pivote es 1 y es lo único distinto de cero en su columna.'),
      xpHaz('dibujo', 'Elige $k$ para que $F_1 + kF_2$ deje un **cero encima** del pivote de la segunda fila.', { dib: haz4, v: { k: 0 }, metas: { k: -4 }, alto: 190,
        manijas: [{ k: 'k', min: -6, max: 6, paso: 1, et: 'k, las veces que se suma F₂' }],
        lee: v => `$4 + ${v.k < 0 ? `(${v.k})` : v.k} \\cdot 1 = ${4 + v.k}$`,
        dice: v => (v.k === -4 ? 'Queda x = 1 y y = 2: la respuesta se lee en la última columna.' : 4 + v.k > 0 ? 'Todavía hay y en la primera fila: resta más veces F₂.' : 'Te pasaste: ahora el número es negativo.') },
        'Con $k = -4$: $9 - 4 \\cdot 2 = 1$, y la matriz queda $[\\,1 \\;\\; 0 \\mid 1\\,]$, $[\\,0 \\;\\; 1 \\mid 2\\,]$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un cine vendió 30 entradas, de adulto a 8 mil y de niño a 5 mil, por 201 mil. Elige $k$ para que $F_2 + kF_1$ deje un cero debajo del pivote.', { dib: cine, v: { k: 0 }, metas: { k: -8 }, alto: 200,
        manijas: [{ k: 'k', min: -10, max: 2, paso: 1, et: 'k, las veces que se suma F₁' }],
        lee: v => `$${8 + v.k}a + ${5 + v.k}n = ${201 + 30 * v.k}$`,
        dice: v => (v.k === -8 ? 'Queda −3n = −39: n = 13 niños, y 30 − 13 = 17 adultos.' : v.k === -5 ? 'Así se borra n, no a: busca el cero en la primera columna.' : 8 + v.k > 0 ? 'Todavía hay adultos en la segunda fila: resta más veces F₁.' : 'Te pasaste: el número de la primera columna quedó negativo.') },
        'Con $k = -8$: $-3n = -39$, así que $n = 13$ entradas de niño y $a = 30 - 13 = 17$ de adulto.')],
  ], 'Con operaciones de fila se llega a la escalera de Gauss y se sustituye hacia atrás, o se sigue hasta la forma reducida y se lee.');
}
;
//#archivo js/explora-lin-6.js
// Álgebra Lineal · explicación de lin-6 «Rango y tipos de solución» (spec 2026-12-07-curso-algebra-lineal). Intuición primero:
// el rango cuenta pivotes, comparar el de A con el de [A | b] dice si hay solución, las columnas sin pivote son libres y dan la
// solución paramétrica, y un parámetro k cambia el caso donde anula un pivote. Los ejemplos no son los de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  const LK = (() => {
    const txt = x => sg(x);
    const ancho = s => { let w = 0; for (const ch of String(s)) w += /[0-9−\-+=]/.test(ch) ? 7.4 : /[a-zλ]/.test(ch) ? 6.6 : ch === '/' ? 4.6 : 7; return w; };
    const colW = (M, o = {}) => o.w || Math.max(24, ...M.flat().map(s => ancho(txt(s)) + 12));
    const cor = (K, x, y, h, l) => K.pl([[x + 6 * l, y], [x, y], [x, y + h], [x + 6 * l, y + h]], 'lk-cb');
    function mat(K, x, y, M, o = {}) {
      const w = colW(M, o), h = o.h || 22, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
      let s = '';
      for (let i = 0; i < m; i++) { const c = o.fila?.(i); if (c) s += K.r(x + 4, y + 4 + i * h, W - 8, h, c, 4); }
      s += cor(K, x, y, H, 1) + cor(K, x + W, y, H, -1);
      if (o.aug != null) s += K.l(x + 7 + o.aug * w, y + 5, x + 7 + o.aug * w, y + H - 5, 'lm');
      M.forEach((r, i) => r.forEach((e, j) => { s += K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, txt(e), o.cls?.(i, j) || ''); }));
      return s;
    }
    const plano = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
    function rejilla(K, P) {
      let h = '';
      for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
      for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
      return h;
    }
    return { mat, plano, rejilla };
  })();
  const trozo = (a, b, c, P) => {
    const q = [], m = (x, y) => { if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9 && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) q.push([x, y]); };
    if (Math.abs(b) > 1e-9) { m(P.x0, (c - a * P.x0) / b); m(P.x1, (c - a * P.x1) / b); }
    if (Math.abs(a) > 1e-9) { m((c - b * P.y0) / a, P.y0); m((c - b * P.y1) / a, P.y1); }
    let s = null, d = 0;
    q.forEach(u => q.forEach(w => { const e = Math.hypot(u[0] - w[0], u[1] - w[1]); if (e > d + 1e-9) { d = e; s = [u, w]; } }));
    return s;
  };
  const rec = (K, P, a, b, c, cls) => { if (!a && !b) return ''; const s = trozo(a, b, c, P); return s ? K.l(P.X(s[0][0]), P.Y(s[0][1]), P.X(s[1][0]), P.Y(s[1][1]), cls) : ''; };
  const par = n => (n < 0 ? `(${n})` : `${n}`);

  // 1 · el rango cuenta pivotes
  const R1 = {
    una: [[1, 2, -1, 4], [0, 1, 3, 2], [0, 0, 2, 6]],
    infinitas: [[1, 2, -1, 4], [0, 1, 3, 2], [0, 0, 0, 0]],
    ninguna: [[1, 2, -1, 4], [0, 1, 3, 2], [0, 0, 0, 3]],
  };
  const RG1 = { una: [3, 3], infinitas: [2, 2], ninguna: [2, 3] }, O1 = { w: 34, h: 28, aug: 3 };
  const rango = (v, K) => {
    const M = R1[v.m], [a, b] = RG1[v.m];
    let h = ['x', 'y', 'z', 'b'].map((e, j) => K.t(20 + 7 + j * 34 + 17, 30, e, 's tm')).join('');
    h += LK.mat(K, 20, 36, M, { ...O1, fila: i => (i < a ? 'fho' : i < b ? 'fF' : '') });
    h += K.f(v.rA, K.t(250, 70, `rango A = ${a}`, 's ta'));
    h += K.f(v.rAb, K.t(250, 94, `rango [A | b] = ${b}`, 's tg') + K.t(250, 124, v.m === 'una' ? 'una solución' : v.m === 'ninguna' ? 'ninguna solución' : 'infinitas soluciones', `s ${v.m === 'ninguna' ? 'tf' : 'to'}`));
    return h;
  };
  const HZ1 = [[2, 1, 0, 3], [0, 0, 0, -2], [0, 0, 0, 0]];
  const fondo1 = K => ['x', 'y', 'z', 'b'].map((e, j) => K.t(20 + 7 + j * 34 + 17, 18, e, 's tm')).join('') + LK.mat(K, 20, 24, HZ1, O1)
    + K.t(256, 40, 'rango A', 's ta') + K.t(256, 104, 'rango [A | b]', 's tg');

  // 2 · libres y solución paramétrica
  const N2 = [[1, 0, 1, 2], [0, 1, -2, 1], [0, 0, 0, 0]], O2 = { w: 34, h: 26, aug: 3 };
  const libre = (v, K) => {
    let h = ['x', 'y', 'z', 'b'].map((e, j) => K.t(8 + 7 + j * 34 + 17, 22, e, 's tm')).join('');
    h += K.f(v.lib, K.r(8 + 7 + 2 * 34 + 2, 30, 30, 80, 'fhg', 4));
    h += LK.mat(K, 8, 28, N2, { ...O2, cls: (i, j) => (v.piv > 0.5 && i === j && i < 2 ? 'to' : '') });
    h += K.f(v.piv, K.t(98, 134, 'x, y básicas', 's to')) + K.f(v.lib, K.t(98, 150, 'z libre: z = t', 's tg'));
    h += K.f(v.des, K.t(332, 46, 'x = 2 − t', 's', 'end') + K.t(332, 68, 'y = 1 + 2t', 's', 'end') + K.t(332, 90, 'z = t', 's tg', 'end'));
    h += K.f(v.vec, K.t(250, 134, '(2, 1, 0) + t (−1, 2, 1)', 's to'));
    return h + K.f(v.t, K.t(250, 156, 't = 1: (1, 3, 1)', 's tm') + K.t(250, 174, 't = 2: (0, 5, 2)', 's tm'));
  };
  const N2b = [[1, 0, -1, 3], [0, 1, 2, -2], [0, 0, 0, 0]], XB2 = j => 214 + j * 42, Y02 = 104;
  const haz2 = (v, K) => {
    const val = [3 + v.t, -2 - 2 * v.t, v.t];
    let h = LK.mat(K, 8, 24, N2b, { w: 30, h: 24, aug: 3 });
    h += K.t(8, 128, `x = 3 + t`, 's', 'start') + K.t(8, 146, 'y = −2 − 2t', 's', 'start') + K.t(8, 164, 'z = t', 's tg', 'start');
    h += K.l(196, Y02, 332, Y02, 'lm');
    val.forEach((x, j) => {
      const hh = x * 9, top = Math.min(Y02, Y02 - hh);
      h += K.r(XB2(j), top, 30, Math.abs(hh), j === 1 ? (x === 0 ? 'fo' : 'fA') : 'fa', 3);
      h += K.t(XB2(j) + 15, x >= 0 ? top - 5 : top + Math.abs(hh) + 13, sg(x), 's') + K.t(XB2(j) + 15, 178, 'xyz'[j], 's tm');
    });
    return h;
  };

  // 3 · el teorema del rango
  const caja = (K, cx, cy, w, t, cls = 'fc') => K.r(cx - w / 2, cy - 14, w, 28, cls, 6) + K.t(cx, cy + 4, t, 's');
  const teorema = (v, K) => {
    let h = K.f(v.d1, caja(K, 170, 28, 220, 'rango A  frente a  rango [A | b]'));
    h += K.f(v.d2, K.ar(110, 42, 70, 82, 'lm') + K.t(70, 60, 'distintos', 's tm', 'end') + caja(K, 62, 96, 96, 'ninguna', 'fF'));
    h += K.f(v.d3, K.ar(230, 42, 240, 82, 'lm') + K.t(246, 64, 'iguales a r', 's tm', 'start') + caja(K, 240, 96, 120, 'r  frente a  n'));
    h += K.f(v.d4, K.ar(220, 110, 190, 148, 'lm') + K.t(196, 128, 'r = n', 's tm', 'end') + caja(K, 182, 162, 70, 'una', 'fho'));
    return h + K.f(v.d5, K.ar(260, 110, 290, 148, 'lm') + K.t(282, 128, 'r < n', 's tm', 'start') + caja(K, 292, 162, 84, 'infinitas', 'fho') + K.t(292, 192, 'n − r libres', 's tm'));
  };
  const FILAS3 = ['A: 2    [A | b]: 3    n = 3', 'A: 2    [A | b]: 2    n = 4', 'A: 3    [A | b]: 3    n = 3'];
  const fondo3 = K => FILAS3.map((t, i) => K.t(8, 46 + i * 48, t, 's', 'start') + (i ? K.l(8, 18 + i * 48, 332, 18 + i * 48, 'ls') : '')).join('');

  // 4 · un parámetro k
  const P4 = LK.plano({ x0: -3, x1: 5, y0: -4, y1: 4 }, 245, 96, 15), O4 = { w: 48, h: 24, aug: 2 };
  const conk = (v, K) => {
    const k = Math.round(v.k);
    let h = K.t(8, 20, 'x − y = 1   y   2x + ky = 5', 's', 'start');
    h += LK.mat(K, 8, 30, [[1, -1, 1], [2, 'k', 5]], O4);
    h += K.f(v.esc, K.t(84, 106, 'F₂ − 2F₁', 's to') + LK.mat(K, 8, 114, [[1, -1, 1], [0, 'k + 2', 3]], { ...O4, fila: i => (i ? 'fh' : '') }));
    h += K.f(v.rec, LK.rejilla(K, P4) + rec(K, P4, 1, -1, 1, 'la gr') + rec(K, P4, 2, v.k, 5, 'lg gr') + K.t(245, 172, `k = ${sg(k)}: ${k === -2 ? 'paralelas, ninguna' : 'se cortan, una'}`, `s ${k === -2 ? 'tf' : 'to'}`));
    return h;
  };
  const P4b = LK.plano({ x0: -3, x1: 5, y0: -3, y1: 3 }, 245, 84, 14);
  const haz4 = (v, K) => LK.mat(K, 8, 24, [[1, -2, 1], [0, v.k + 4, 2]], { w: 38, h: 26, aug: 2, fila: i => (i ? 'fh' : '') })
    + K.t(8, 104, 'x − 2y = 1', 's ta', 'start') + K.t(8, 122, `2x + ${par(v.k)}y = 4`, 's tg', 'start') + K.t(8, 140, 'escalonada: F₂ − 2F₁', 's tm', 'start')
    + LK.rejilla(K, P4b) + rec(K, P4b, 1, -2, 1, 'la gr') + rec(K, P4b, 2, v.k, 4, 'lg gr');

  // Problema: la alcancía
  const MON = [['100', 'a'], ['200', 'b'], ['500', 'c']];
  const alcancia = (v, K) => {
    const n = [3 * v.t - 6, 18 - 4 * v.t, v.t];
    let h = K.t(8, 18, 'a + b + c = 12      100a + 200b + 500c = 3000', 's tm', 'start');
    MON.forEach(([d, l], i) => {
      const y = 50 + i * 42;
      h += K.t(8, y + 4, `${d} · ${l}`, 's', 'start');
      for (let k = 0; k < Math.min(Math.max(n[i], 0), 10); k++) h += K.c(96 + k * 19, y, 8, ['fa', 'fg', 'fO'][i]);
      if (n[i] > 10) h += K.t(96 + 10 * 19, y + 4, '…', 's tm', 'start');
      h += K.t(332, y + 4, `${l} = ${sg(n[i])}`, `s ${n[i] < 0 ? 'tf' : ''}`, 'end');
    });
    return h + K.t(170, 182, `${n[0] + n[1] + n[2]} monedas, ${100 * n[0] + 200 * n[1] + 500 * n[2]} pesos`, 's tm');
  };

  xpLec('lin-6', [
    ['El rango cuenta pivotes',
      xpMira('dibujo', 'El **rango** dice cuántas ecuaciones de verdad quedan después de escalonar.', { dib: rango, v: { m: 'una', rA: 0, rAb: 0 }, alto: 150 }, [
        ['El rango de una matriz es cuántos pivotes tiene su forma escalonada: las filas que no quedan en ceros.', { rA: 1 }],
        ['Aquí A tiene tres pivotes, y [A | b] también: rango 3 y 3. El sistema tiene una sola solución.', { rAb: 1 }],
        ['Si la última fila queda toda en ceros, los dos rangos bajan a 2: hay solución, pero sobra una incógnita.', { m: 'infinitas' }],
        ['Con (0 0 0 | 3) abajo, A tiene rango 2 y [A | b] tiene 3: dice 0 = 3.', { m: 'ninguna' }],
        ['[A | b] nunca tiene menos pivotes que A: como mucho uno más, y ese está en la columna b.', {}],
      ], 'El rango es el número de pivotes; el de [A | b] es igual al de A o uno más.'),
      xpHaz('fichas', 'La matriz ya está escalonada. Arrastra el rango de $A$ y el de $[A \\mid b]$.', {
        slots: [{ x: 256, y: 64, w: 44, h: 34 }, { x: 256, y: 128, w: 44, h: 34 }], fichas: ['1', '2', '3', '0'], meta: ['1', '2'], alto: 150, fondo: fondo1 },
        'En $A$ solo la primera fila tiene pivote: rango 1. En $[A \\mid b]$ la fila $(0\\,0\\,0 \\mid -2)$ suma uno: rango 2. No hay solución.')],
    ['Libres y solución paramétrica',
      xpMira('dibujo', 'Cuando sobran incógnitas, algunas quedan **libres** y la solución se escribe con un parámetro.', { dib: libre, v: { piv: 0, lib: 0, des: 0, vec: 0, t: 0 }, alto: 186 }, [
        ['En esta forma reducida hay pivotes en las columnas de x y de y: esas incógnitas son básicas.', { piv: 1 }],
        ['La columna de z no tiene pivote: z es libre, puede valer lo que sea. Se le pone nombre: z = t.', { lib: 1 }],
        ['Cada fila despeja su básica: queda x = 2 − t y también y = 1 + 2t.', { des: 1 }, '$x + z = 2,\; y - 2z = 1$'],
        ['Juntas forman un punto más t veces una dirección: una recta entera de soluciones.', { vec: 1 }, '$(x, y, z) = (2, 1, 0) + t\\,(-1, 2, 1)$'],
        ['Con t = 1 sale (1, 3, 1); con t = 2, (0, 5, 2). Cada valor de t es otra solución.', { t: 1 }],
      ], 'Las columnas sin pivote son libres; las básicas se despejan y la solución es un punto más t veces una dirección.'),
      xpHaz('dibujo', 'La solución es $x = 3 + t$, $y = -2 - 2t$, $z = t$. Mueve $t$ hasta la solución con $y = 0$.', { dib: haz2, v: { t: 1 }, metas: { t: -1 }, alto: 232,
        manijas: [{ k: 't', min: -3, max: 2, paso: 1, et: 't, el valor de la libre z' }],
        lee: v => `$(x, y, z) = (${3 + v.t}, ${-2 - 2 * v.t}, ${v.t})$`,
        dice: v => (v.t === -1 ? 'Con t = −1 la barra de y llega a cero: la solución (2, 0, −1).' : -2 - 2 * v.t > 0 ? 'La y todavía es positiva: sube t.' : 'La y quedó negativa: baja t.') },
        'Con $t = -1$: $(3 - 1,\\; -2 + 2,\\; -1) = (2, 0, -1)$.')],
    ['El teorema del rango',
      xpMira('dibujo', 'Con dos números, los rangos, se sabe si un sistema tiene **ninguna, una o infinitas** soluciones.', { dib: teorema, v: { d1: 0, d2: 0, d3: 0, d4: 0, d5: 0 }, alto: 200 }, [
        ['Primero se compara el rango de A con el de [A | b].', { d1: 1 }],
        ['Si son distintos, [A | b] tiene un pivote en la columna b: una fila 0 = c. Ninguna solución.', { d2: 1 }],
        ['Si son iguales, digamos r, hay solución. Falta compararlo con n, el número de incógnitas.', { d3: 1 }],
        ['Si r = n, cada incógnita tiene su pivote: una sola solución.', { d4: 1 }],
        ['Si r < n, quedan n − r variables libres: infinitas soluciones.', { d5: 1 }],
      ], 'Rangos distintos: ninguna. Iguales a n: una. Iguales pero menores que n: infinitas, con n − r libres.'),
      xpHaz('fichas', 'Con los rangos y el número de incógnitas $n$, arrastra cuántas soluciones tiene cada sistema.', {
        slots: [0, 1, 2].map(i => ({ x: 280, y: 42 + i * 48, w: 96, h: 34 })), fichas: ['ninguna', 'infinitas', 'una', 'dos'], meta: ['ninguna', 'infinitas', 'una'], alto: 160, fondo: fondo3 },
        'Rangos 2 y 3: ninguna. Iguales a 2 con 4 incógnitas: infinitas, con 2 libres. Iguales a 3 con 3 incógnitas: una.')],
    ['Sistemas con un parámetro',
      xpMira('dibujo', 'Si la matriz trae una letra $k$, el caso **depende de $k$**.', { dib: conk, v: { esc: 0, rec: 0, k: 1 }, alto: 182 }, [
        ['Esta matriz tiene una letra, k. Se escalona igual que siempre, dejando k indicada.', {}],
        ['F₂ − 2F₁ deja la fila (0, k + 2 | 3). Todo depende de si k + 2 es cero.', { esc: 1 }],
        ['Con k = 1 el pivote k + 2 vale 3: dos pivotes y las rectas se cortan. Una solución.', { rec: 1 }],
        ['Con k = −2 la fila queda (0, 0 | 3), que dice 0 = 3: rectas paralelas, ninguna solución.', { k: -2 }],
        ['Aquí nunca hay infinitas: para eso también tendría que anularse el 3 de la columna b.', {}],
      ], 'Con un parámetro se escalona dejando k indicada; el caso cambia en los k que anulan un pivote.'),
      xpHaz('dibujo', 'El sistema $x - 2y = 1$, $2x + ky = 4$ escalona a $(0,\\; k + 4 \\mid 2)$. Elige $k$ para que **no tenga solución**.', { dib: haz4, v: { k: 0 }, metas: { k: -4 }, alto: 214,
        manijas: [{ k: 'k', min: -6, max: 6, paso: 1, et: 'k' }],
        lee: v => `fila 2: $(0,\\; ${v.k + 4} \\mid 2)$`,
        dice: v => (v.k === -4 ? 'La fila queda (0, 0 | 2): 0 = 2, rectas paralelas.' : 'El pivote k + 4 no es cero: las rectas se cortan.') },
        'Con $k = -4$: $k + 4 = 0$ y la fila es $(0\\;\\; 0 \\mid 2)$, que dice $0 = 2$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una alcancía tiene 12 monedas de 100, 200 y 500 pesos que suman 3000. Escalonando, con $c = t$: $a = 3t - 6$, $b = 18 - 4t$. Mueve $t$ hasta que haya tantas de 100 como de 500.', { dib: alcancia, v: { t: 1 }, metas: { t: 3 }, alto: 236,
        manijas: [{ k: 't', min: 1, max: 5, paso: 1, et: 't, las monedas de 500' }],
        lee: v => `$(a, b, c) = (${3 * v.t - 6}, ${18 - 4 * v.t}, ${v.t})$`,
        dice: v => { const a = 3 * v.t - 6, b = 18 - 4 * v.t; return a < 0 || b < 0 ? 'Cumple las ecuaciones, pero no hay monedas negativas.' : a === v.t ? '3 de 100, 6 de 200 y 3 de 500: 12 monedas y 3000 pesos.' : `Hay ${a} de 100 y ${v.t} de 500: todavía no son iguales.`; } },
        'Con $t = 3$: $a = 3$, $b = 6$, $c = 3$. Hay infinitas soluciones, pero solo $t = 2, 3, 4$ dan monedas que existen.')],
  ], 'El rango decide: distinto en A y en [A | b], ninguna; igual al número de incógnitas, una; menor, infinitas con libres.');
}
;
//#archivo js/explora-lin-7.js
// Álgebra Lineal · explicación de lin-7 «Sistemas homogéneos e independencia lineal» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: un homogéneo siempre tiene la trivial; la pregunta es si tiene más. Los ejemplos no son los de los ejercicios.
// Las piezas de dibujo son locales (el kit LK vive con los juegos y aquí no está cargado), con el mismo trazo que LK.
{
  const sg = n => String(n).replace(/-/g, '−');
  const r1 = x => Math.round(x * 10) / 10;
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P, cada = 2) => {
    let h = '';
    for (let x = P.x0; x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = P.y0; y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    const yx = P.y0 < 0 ? P.Y(0) + 13 : P.Y(P.y0) + 13, xy = P.x0 < 0 ? P.X(0) - 5 : P.X(P.x0) - 5;
    for (let x = P.x0; x <= P.x1; x++) if (x && x % cada === 0) h += K.t(P.X(x), yx, sg(x), 's tm');
    for (let y = P.y0; y <= P.y1; y++) if (y && y % cada === 0) h += K.t(xy, P.Y(y) + 4, sg(y), 's tm', 'end');
    return h;
  };
  const rec = (K, P, a, b, c, cls) => {
    const q = [], m = (x, y) => { if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9 && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) q.push([x, y]); };
    if (Math.abs(b) > 1e-9) { m(P.x0, (c - a * P.x0) / b); m(P.x1, (c - a * P.x1) / b); }
    if (Math.abs(a) > 1e-9) { m((c - b * P.y0) / a, P.y0); m((c - b * P.y1) / a, P.y1); }
    let s = null, d = 0;
    q.forEach(u => q.forEach(w => { const e = Math.hypot(u[0] - w[0], u[1] - w[1]); if (e > d + 1e-9) { d = e; s = [u, w]; } }));
    return s ? K.l(P.X(s[0][0]), P.Y(s[0][1]), P.X(s[1][0]), P.Y(s[1][1]), cls) : '';
  };
  // Flecha con punta llena, como LK.flecha.
  const REL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fle = (K, x1, y1, x2, y2, cls = 'la', et = '') => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a), n = K.n;
    const base = cls.split(' ').find(c => REL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + `<polygon class="xf ${REL[base]}" points="${n(x2)},${n(y2)} ${n(bx - s * Math.sin(a))},${n(by + s * Math.cos(a))} ${n(bx + s * Math.sin(a))},${n(by - s * Math.cos(a))}"/>`
      + (et ? K.t(x2 + 12 * Math.cos(a) - 10 * Math.sin(a), y2 + 12 * Math.sin(a) + 10 * Math.cos(a) + 4, et, { la: 'ta', lg: 'tg', lf: 'tf', lo: 'to', lm: 'tm' }[base]) : '');
  };
  const fv = (K, P, a, b, cls, et) => fle(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et);
  // Matriz con corchetes (como LK.mat): M de textos o números, w ancho de columna.
  const mat = (K, x, y, M, w = 26, cls = () => '') => {
    const H = 22 * M.length + 8, W = w * M[0].length + 14;
    return K.pl([[x + 6, y], [x, y], [x, y + H], [x + 6, y + H]], 'lk-cb') + K.pl([[x + W - 6, y], [x + W, y], [x + W, y + H], [x + W - 6, y + H]], 'lk-cb')
      + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * 22 + 16, sg(e), cls(i, j))).join('')).join('');
  };

  // 1 · siempre hay solución: dos rectas por el origen
  const P1 = pl({ x0: -4, x1: 4, y0: -4, y1: 4 }, 222, 118, 23);
  const th0 = Math.atan2(-3, 1), th1 = Math.atan2(1, 2);
  const triv = (v, K) => {
    const t = th0 + (th1 - th0) * v.giro, d = [Math.cos(t), Math.sin(t)];
    let h = rej(K, P1) + K.f(v.r1, rec(K, P1, 1, -2, 0, 'lg gr') + K.t(8, 22, 'x − 2y = 0', 's tg', 'start'))
      + K.f(v.r2, rec(K, P1, d[1], -d[0], 0, 'la gr') + K.t(8, 42, v.giro > 0.99 ? '2x − 4y = 0' : v.giro < 0.01 ? '3x + y = 0' : 'gira…', 's ta', 'start'))
      + K.f(v.o, K.c(P1.X(0), P1.Y(0), 6, 'fO') + K.t(P1.X(0) + 10, P1.Y(0) + 18, '(0, 0)', 's to', 'start'));
    for (let k = -3; k <= 3; k++) if (k) h += K.f(v.rec, K.c(P1.X(2 * k * 0.66), P1.Y(k * 0.66), 3.5, 'fO'));
    return h + mat(K, 8, 60, [[1, -2, 0], [v.giro > 0.5 ? 2 : 3, v.giro > 0.5 ? -4 : 1, 0]], 26);
  };
  const triH = (v, K) => rej(K, P1) + rec(K, P1, 1, 3, 0, 'lg gr') + rec(K, P1, 2, v.k, 0, 'la gr') + K.t(8, 22, 'x + 3y = 0', 's tg', 'start')
    + K.t(8, 42, `2x + ${sg(v.k)}y = 0`, 's ta', 'start') + K.c(P1.X(0), P1.Y(0), 4, 'fk');

  // 2 · particular más homogénea
  const P2 = pl({ x0: -4, x1: 5, y0: -3, y1: 5 }, 128, 150, 22);
  const part = (v, K) => {
    const q = [1 + v.t, 2 - v.t];
    return rej(K, P2) + K.f(v.n, rec(K, P2, 1, 1, 0, 'lm gr') + K.t(P2.X(-4) + 4, P2.Y(4) + 4, 'x + y = 0', 's tm', 'start'))
      + K.f(v.b, rec(K, P2, 1, 1, 3, 'la gr') + K.t(332, 24, 'x + y = 3', 's ta', 'end'))
      + K.f(v.p, K.c(P2.X(1), P2.Y(2), 5, 'fA') + K.t(P2.X(1) + 9, P2.Y(2) - 8, 'p', 's ta', 'start'))
      + (v.t > 0.05 ? fv(K, P2, [1, 2], q, 'lg', '') + K.c(P2.X(q[0]), P2.Y(q[1]), 6, 'fO')
        + K.t(332, 44, `p + h = (${sg(r1(q[0]))}, ${sg(r1(q[1]))})`, 's to', 'end') : '');
  };
  const partH = (v, K) => rej(K, P2) + rec(K, P2, 1, 1, 0, 'lm gr d') + rec(K, P2, 1, 1, 3, 'la') + K.c(P2.X(1), P2.Y(2), 4, 'fA')
    + K.t(P2.X(1) + 8, P2.Y(2) - 8, 'p', 's ta', 'start') + K.t(332, 24, `${sg(v.x)} + ${sg(v.y)} = ${sg(v.x + v.y)}`, v.x + v.y === 3 ? 'to' : 'ta', 'end');

  // 3 · independencia con el homogéneo
  const P3 = pl({ x0: -2, x1: 6, y0: -1, y1: 5 }, 92, 168, 26);
  const indep = (v, K) => {
    const O = [0, 0], A = [1, 2], B = [3, 1], C = [4, 3];
    let h = rej(K, P3) + K.f(v.a, fv(K, P3, O, A, 'la gr', 'v₁')) + K.f(v.b, fv(K, P3, O, B, 'lg gr', 'v₂'))
      + K.f(v.c3 * (1 - v.cad), fv(K, P3, O, C, 'lf gr', 'v₃'));
    if (v.cad > 0.01) h += K.f(v.cad, fv(K, P3, A, C, 'lg gr', '') + fv(K, P3, C, O, 'lf gr', '−v₃') + K.c(P3.X(0), P3.Y(0), 6, 'fO'));
    return h + mat(K, 258, 20, v.c3 > 0.5 ? [[1, 3, 4], [2, 1, 3]] : [[1, 3], [2, 1]], 22, (i, j) => (j === 2 ? 'tf' : ''));
  };
  const P3b = pl({ x0: -1, x1: 5, y0: -3, y1: 7 }, 70, 150, 17);
  const indH = (v, K) => rej(K, P3b) + fv(K, P3b, [0, 0], [1, 3], 'la gr', 'u') + (v.t ? fv(K, P3b, [0, 0], [2, v.t], 'lg gr', 'w') : '')
    + rec(K, P3b, 3, -1, 0, 'lm d') + K.t(332, 40, `det = ${sg(v.t - 6)}`, v.t === 6 ? 'to' : 'ta', 'end') + K.t(332, 60, `w = (2, ${sg(v.t)})`, 's tm', 'end');

  // Problema: mezclar dos tintes para obtener un tercero
  const COMP = ['rojo', 'azul', 'blanco'], U = [1, 0, 2], V = [0, 1, 1], W = [2, 3, 7];
  const tinte = (v, K) => {
    let h = K.t(8, 18, 'litros de pigmento por galón', 's tm', 'start');
    COMP.forEach((n, i) => {
      const y = 40 + i * 44, m = v.a * U[i] + v.b * V[i], ok = m === W[i];
      h += K.t(60, y + 15, n, 's tm', 'end') + K.r(68, y, W[i] * 30, 22, 'fn', 4) + K.l(68 + W[i] * 30, y - 4, 68 + W[i] * 30, y + 26, 'lo gr')
        + K.r(68, y + 2, v.a * U[i] * 30, 18, 'fa', 3) + K.r(68 + v.a * U[i] * 30, y + 2, v.b * V[i] * 30, 18, 'fg', 3)
        + K.t(332, y + 15, `${m} de ${W[i]}`, `s ${ok ? 'to' : 'tm'}`, 'end');
    });
    return h;
  };

  xpLec('lin-7', [
    ['Siempre hay una solución',
      xpMira('dibujo', 'Un sistema **homogéneo** tiene ceros a la derecha. Eso le garantiza algo.', { dib: triv, v: { r1: 0, r2: 0, giro: 0, o: 0, rec: 0 }, alto: 230 }, [
        ['Un sistema es homogéneo si todos sus términos de la derecha son cero: Ax = 0.', { r1: 1 }, '$x - 2y = 0$'],
        ['Cada ecuación es una recta que pasa por el origen, porque (0, 0) la cumple.', { r2: 1 }, '$3x + y = 0$'],
        ['Por eso nunca es inconsistente: x = 0 siempre sirve. Es la solución trivial.', { o: 1 }, '$\\mathbf{x} = \\mathbf{0}$'],
        ['Si las rectas se cruzan, el origen es la única solución.', {}, '$\\det = 1 + 6 = 7 \\neq 0$'],
        ['Si la segunda gira hasta coincidir con la primera, toda la recta resuelve el sistema.', { giro: 1, rec: 1 }, '$2x - 4y = 0$'],
        ['Con más incógnitas que ecuaciones siempre sobra una libre: infinitas soluciones.', {}],
      ], 'Un homogéneo siempre tiene la trivial; tiene más soluciones cuando queda una variable libre.'),
      xpHaz('dibujo', 'Sistema $x + 3y = 0$, $2x + ky = 0$. Elige $k$ para que tenga soluciones **no triviales**.', { dib: triH, v: { k: 0 }, metas: { k: 6 }, alto: 260,
        manijas: [{ k: 'k', min: -8, max: 8, paso: 1, et: 'k' }],
        lee: v => `$\\det = 1 \\cdot (${v.k}) - 3 \\cdot 2 = ${v.k - 6}$`,
        dice: v => (v.k === 6 ? 'Las dos rectas son la misma: infinitas soluciones.' : 'Se cruzan solo en el origen: solo la trivial.') },
        'Con $k = 6$ la segunda ecuación es la primera por 2: la misma recta.')],
    ['Particular más homogénea',
      xpMira('dibujo', 'El homogéneo también sirve para entender los sistemas que **no** lo son.', { dib: part, v: { n: 0, b: 0, p: 0, t: 0 }, alto: 230 }, [
        ['Ahora un sistema con lado derecho: x + y = 3. Primero miramos su homogéneo, x + y = 0.', { n: 1 }],
        ['Las soluciones de x + y = 3 forman otra recta, paralela a la del homogéneo.', { b: 1 }],
        ['Una solución cualquiera, p = (1, 2), se llama particular.', { p: 1 }, '$1 + 2 = 3$'],
        ['Si a p le sumas una solución h del homogéneo, sigues en la recta: A(p + h) = b + 0.', { t: 2 }, '$(1, 2) + 2(1, -1) = (3, 0)$'],
        ['Así salen todas: solución general = una particular + las del homogéneo.', {}, '$\\mathbf{x} = \\mathbf{p} + t(1, -1)$'],
      ], 'Las soluciones de $A\\mathbf{x} = \\mathbf{b}$ son una particular más todas las del homogéneo.'),
      xpHaz('dibujo', 'Arrastra el punto a **otra** solución de $x + y = 3$, distinta de $\\mathbf{p} = (1, 2)$.', { dib: partH, v: { x: -2, y: -2 }, alto: 230,
        manijas: [{ k: ['x', 'y'], min: [-4, -3], max: [5, 5], paso: 1, en: v => [P2.X(v.x), P2.Y(v.y)], de: (x, y) => [(x - 128) / 22, (150 - y) / 22] }],
        cumple: v => v.x + v.y === 3 && v.x !== 1, sol: { x: 3, y: 0 }, lee: v => `$(${v.x}, ${v.y}) - (1, 2) = (${v.x - 1}, ${v.y - 2})$`,
        dice: v => (v.x + v.y === 3 ? (v.x === 1 ? 'Esa es p: busca otra.' : 'Otra solución: le sumaste a p una del homogéneo.') : `Da ${v.x + v.y}; tiene que dar 3.`) },
        'Por ejemplo $(3, 0) = (1, 2) + 2(1, -1)$: la diferencia con $\\mathbf{p}$ resuelve $x + y = 0$.')],
    ['Independencia, con el homogéneo',
      xpMira('dibujo', 'Con un homogéneo se decide si unos vectores son **independientes**.', { dib: indep, v: { a: 0, b: 0, c3: 0, cad: 0 }, alto: 200 }, [
        ['¿Hay c₁, c₂ no ambos cero con c₁v₁ + c₂v₂ = 0? Tomemos v₁ = (1, 2), v₂ = (3, 1).', { a: 1, b: 1 }],
        ['Es un sistema homogéneo con v₁ y v₂ como columnas. Su determinante es 1 − 6 = −5.', {}, '$\\det\\begin{bmatrix} 1 & 3 \\\\ 2 & 1 \\end{bmatrix} = -5$'],
        ['Determinante distinto de cero: solo la trivial. Son independientes.', {}],
        ['Añade v₃ = (4, 3). Ahora hay tres vectores en el plano.', { c3: 1 }],
        ['v₁ + v₂ − v₃ = 0: la cadena vuelve al origen sin que todos los c sean cero.', { cad: 1 }, '$\\mathbf{v}_1 + \\mathbf{v}_2 - \\mathbf{v}_3 = \\mathbf{0}$'],
        ['Son dependientes: v₃ no aporta una dirección nueva; ya está en gen{v₁, v₂}.', {}],
      ], 'Independientes: el homogéneo con esos vectores como columnas tiene solo la solución trivial.'),
      xpHaz('dibujo', 'Elige $t$ para que $\\{(1, 3), (2, t)\\}$ sea **dependiente**.', { dib: indH, v: { t: 0 }, metas: { t: 6 }, alto: 260,
        manijas: [{ k: 't', min: -3, max: 7, paso: 1, et: 't' }],
        lee: v => `$\\det\\begin{bmatrix} 1 & 2 \\\\ 3 & ${v.t} \\end{bmatrix} = ${v.t - 6}$`,
        dice: v => (v.t === 6 ? 'w = 2u: están en la misma recta, son dependientes.' : 'Apuntan a direcciones distintas: independientes.') },
        'Con $t = 6$, $(2, 6) = 2(1, 3)$: uno es múltiplo del otro.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un tinte trae (rojo, azul, blanco) = (1, 0, 2) por galón, otro (0, 1, 1). ¿Con cuántos de cada uno sale el tinte (2, 3, 7)?', { dib: tinte, v: { a: 0, b: 0 }, metas: { a: 2, b: 3 }, alto: 270,
        manijas: [{ k: 'a', min: 0, max: 4, paso: 1, et: 'galones del primero' }, { k: 'b', min: 0, max: 4, paso: 1, et: 'galones del segundo' }],
        lee: v => `$${v.a}(1, 0, 2) + ${v.b}(0, 1, 1) = (${v.a}, ${v.b}, ${2 * v.a + v.b})$`,
        dice: v => (v.a === 2 && v.b === 3 ? 'Sale exacto: el tercer tinte es combinación de los otros dos. Son dependientes.' : 'Todavía no cuadra: compara barra por barra.') },
        'Rojo pide 2 del primero y azul 3 del segundo; el blanco confirma: $2 \\cdot 2 + 3 = 7$. Los tres vectores son dependientes.')],
  ], 'Un homogéneo siempre tiene la trivial; si tiene más, sus columnas son dependientes y alguna es combinación de las otras.');
}
;
//#archivo js/explora-lin-8.js
// Álgebra Lineal · explicación de lin-8 «Redes, mezclas y balanceo» (spec 2026-12-07-curso-algebra-lineal).
// Problemas de la vida que son sistemas lineales: un cruce de calles, un circuito, una reacción química, una recta por dos
// puntos y una mezcla. Los ejemplos no son los de los ejercicios. Piezas de dibujo locales (el kit LK no está cargado aquí).
{
  const sg = n => String(n).replace(/-/g, '−');
  const ro = x => Math.round(x);
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P, cada = 2) => {
    let h = '';
    for (let x = P.x0; x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = P.y0; y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    const yx = P.y0 < 0 ? P.Y(0) + 13 : P.Y(P.y0) + 13, xy = P.x0 < 0 ? P.X(0) - 5 : P.X(P.x0) - 5;
    for (let x = P.x0; x <= P.x1; x++) if (x && x % cada === 0) h += K.t(P.X(x), yx, sg(x), 's tm');
    for (let y = P.y0; y <= P.y1; y++) if (y && y % cada === 0) h += K.t(xy, P.Y(y) + 4, sg(y), 's tm', 'end');
    return h;
  };
  // Tramo visible de la recta y = a + bx dentro del plano P.
  const recta = (K, P, a, b, cls) => {
    const q = [];
    for (const x of [P.x0, P.x1]) { const y = a + b * x; if (y >= P.y0 && y <= P.y1) q.push([x, y]); }
    if (Math.abs(b) > 1e-9) for (const y of [P.y0, P.y1]) { const x = (y - a) / b; if (x > P.x0 && x < P.x1) q.push([x, y]); }
    return q.length > 1 ? K.l(P.X(q[0][0]), P.Y(q[0][1]), P.X(q[1][0]), P.Y(q[1][1]), cls) : '';
  };
  const REL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fle = (K, x1, y1, x2, y2, cls = 'la') => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a), n = K.n;
    const base = cls.split(' ').find(c => REL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + `<polygon class="xf ${REL[base]}" points="${n(x2)},${n(y2)} ${n(bx - s * Math.sin(a))},${n(by + s * Math.cos(a))} ${n(bx + s * Math.sin(a))},${n(by - s * Math.cos(a))}"/>`;
  };

  // 1 · un cruce de calles: lo que entra, sale
  const cruce = (K, c, ent, sal, et) => {
    const [cx, cy] = c;
    return fle(K, cx, cy - 86, cx, cy - 22, 'lg gr') + K.t(cx + 10, cy - 56, ent[0], 's tg', 'start')
      + fle(K, cx - 150, cy, cx - 22, cy, 'lg gr') + K.t(cx - 90, cy - 10, ent[1], `s ${et ? 'to' : 'tg'}`)
      + fle(K, cx, cy + 22, cx, cy + 86, 'lf gr') + K.t(cx + 10, cy + 60, sal[0], 's tf', 'start')
      + fle(K, cx + 22, cy, cx + 150, cy, 'lf gr') + K.t(cx + 90, cy - 10, sal[1], 's tf')
      + K.c(cx, cy, 18, 'fc') + K.t(cx, cy + 5, 'N', 'ta');
  };
  const nodo = (v, K) => {
    let h = K.f(v.n, K.c(170, 100, 18, 'fc') + K.t(170, 105, 'N', 'ta'));
    if (v.e > 0.01) h += K.f(v.e, cruce(K, [170, 100], ['40', v.x > 0.5 ? 'x = 15' : 'x'], ['25', '30'], v.x > 0.5));
    return h + K.f(v.ec, K.t(8, 206, 'entra: 40 + x', 's tg', 'start') + K.t(332, 206, 'sale: 25 + 30 = 55', 's tf', 'end'));
  };
  const nodoH = (v, K) => cruce(K, [170, 96], ['35', `x = ${v.x}`], ['50', '20'], v.x === 35)
    + K.t(8, 196, `entra: ${35 + v.x}`, `s ${35 + v.x === 70 ? 'to' : 'tg'}`, 'start') + K.t(332, 196, 'sale: 70', 's tf', 'end');

  // 2 · un circuito de una malla
  const zig = (K, x, y) => { const p = []; for (let k = 0; k <= 8; k++) p.push([x - 18 + k * 4.5, y + (k % 2 ? (k % 4 === 1 ? 6 : -6) : 0)]); return K.pl(p, 'la gr'); };
  const pila = (K, x, y) => K.l(x - 11, y - 5, x + 11, y - 5, 'la gr') + K.l(x - 6, y + 5, x + 6, y + 5, 'la gr');
  const malla = (K, E, R, cls = 'la') => K.l(60, 40, 102, 40, cls) + zig(K, 120, 40) + K.l(138, 40, 202, 40, cls) + zig(K, 220, 40) + K.l(238, 40, 280, 40, cls)
    + K.l(280, 40, 280, 150, cls) + K.l(60, 150, 280, 150, cls) + K.l(60, 40, 60, 90, cls) + pila(K, 60, 95) + K.l(60, 100, 60, 150, cls)
    + K.t(120, 24, `${R[0]} Ω`, 's tm') + K.t(220, 24, `${R[1]} Ω`, 's tm') + K.t(74, 100, `${E} V`, 's ta', 'start');
  const circ = (v, K) => {
    let h = K.f(v.c, malla(K, 12, [2, 4]));
    if (v.i > 0.01) h += K.f(v.i, fle(K, 200, 150, 150, 150, 'lg gr') + K.t(175, 140, 'I', 's tg'));
    return h + K.f(v.ec, K.t(170, 182, '2·I + 4·I = 12', 's ta')) + K.f(v.r, K.t(170, 206, 'I = 2 amperios', 's to'));
  };
  const circH = (v, K) => malla(K, 18, [1, 2]) + fle(K, 200, 150, 150, 150, 'lg gr') + K.t(175, 140, `I = ${v.i}`, 's tg')
    + K.t(170, 182, `1·${v.i} + 2·${v.i} = ${3 * v.i} V de 18 V`, `s ${3 * v.i === 18 ? 'to' : 'ta'}`);

  // 3 · balancear: barras de átomos a cada lado
  const BAL = (K, esp, nL, c, els, y0 = 62) => {
    const s = esp.map((e, i) => `${ro(c[i]) === 1 ? '' : `${ro(c[i])} `}${e.f}`).reduce((t, u, i) => (i ? `${t} ${i === nL ? '→' : '+'} ${u}` : u), '');
    let h = K.t(170, 22, s, 'ta') + K.t(110, 46, 'izquierda', 's tm') + K.t(230, 46, 'derecha', 's tm');
    els.forEach((E, j) => {
      const y = y0 + j * 34, L = esp.reduce((t, e, i) => t + (i < nL ? c[i] * (e.at[E] || 0) : 0), 0), R = esp.reduce((t, e, i) => t + (i >= nL ? c[i] * (e.at[E] || 0) : 0), 0), ok = ro(L) === ro(R);
      h += K.r(160 - L * 5, y, L * 5, 16, 'fa', 3) + K.r(180, y, R * 5, 16, 'fg', 3) + K.t(170, y + 13, E, `s ${ok ? 'to' : 'tf'}`)
        + K.t(332, y + 13, `${ro(L)} | ${ro(R)}`, `s ${ok ? 'to' : 'tf'}`, 'end');
    });
    return h;
  };
  const AMO = [{ f: 'N₂', at: { N: 2 } }, { f: 'H₂', at: { H: 2 } }, { f: 'NH₃', at: { N: 1, H: 3 } }];
  const amon = (v, K) => BAL(K, AMO, 2, [v.a, v.b, v.c], ['N', 'H'])
    + K.f(v.ec, K.t(170, 152, 'N: 2a = c     H: 2b = 3c', 's ta')) + K.f(v.lib, K.t(170, 174, 'una variable libre: a = 1', 's tg'));
  const PEN = [{ f: 'N₂O₅', at: { N: 2, O: 5 } }, { f: 'NO₂', at: { N: 1, O: 2 } }, { f: 'O₂', at: { O: 2 } }];
  const penH = (v, K) => BAL(K, PEN, 1, [v.a, v.b, v.c], ['N', 'O']);

  // 4 · una recta por dos puntos
  const P4 = pl({ x0: -1, x1: 5, y0: -1, y1: 9 }, 40, 206, 20);
  const dos = (v, K) => {
    let h = rej(K, P4) + K.f(v.p, K.c(P4.X(1), P4.Y(3), 5, 'fG') + K.t(P4.X(1) + 8, P4.Y(3) + 4, '(1, 3)', 's tg', 'start'))
      + K.f(v.q, K.c(P4.X(3), P4.Y(7), 5, 'fG') + K.t(P4.X(3) + 8, P4.Y(7) + 4, '(3, 7)', 's tg', 'start'));
    h += K.f(v.l, recta(K, P4, 1, 2, 'lo gr')) + K.t(180, 40, 'y = a + bx', 'ta', 'start');
    return h + K.f(v.p, K.t(180, 74, 'a + b = 3', 's tg', 'start')) + K.f(v.q, K.t(180, 96, 'a + 3b = 7', 's tg', 'start'))
      + K.f(v.l, K.t(180, 130, 'b = 2, a = 1', 's to', 'start') + K.t(180, 152, 'y = 1 + 2x', 'to', 'start'));
  };
  const P4b = pl({ x0: -3, x1: 3, y0: -2, y1: 8 }, 60, 150, 14);
  const dosH = (v, K) => rej(K, P4b) + recta(K, P4b, v.a, v.b, 'la gr') + K.c(P4b.X(-1), P4b.Y(1), 5, 'fG') + K.c(P4b.X(2), P4b.Y(7), 5, 'fG')
    + K.t(150, 40, `y = ${sg(v.a)} + ${sg(v.b)}x`, 'ta', 'start')
    + K.t(150, 70, `en x = −1: ${sg(v.a - v.b)}`, `s ${v.a - v.b === 1 ? 'to' : 'tm'}`, 'start') + K.t(150, 92, `en x = 2: ${sg(v.a + 2 * v.b)}`, `s ${v.a + 2 * v.b === 7 ? 'to' : 'tm'}`, 'start')
    + K.t(150, 118, 'pide 1 y 7', 's tg', 'start');

  // Problema: mezclar dos soluciones
  const mezcla = (v, K) => {
    const x = v.x, y = 30 - x, sal = Math.round((0.2 * x + 0.5 * y) * 10) / 10, pc = Math.round(sal / 30 * 1000) / 10, ok = x === 20;
    const jarra = (cx, lt, cls, et) => K.r(cx - 30, 44, 60, 120, 'fn', 6) + K.r(cx - 28, 162 - lt * 4, 56, lt * 4, cls, 4)
      + K.t(cx, 30, et, 's tm') + K.t(cx, 186, `${lt} L`, 's ta');
    return jarra(60, x, 'fa', 'al 20 %') + jarra(150, y, 'fg', 'al 50 %') + K.t(195, 110, '→', 'tm')
      + K.r(214, 44, 90, 120, 'fn', 6) + K.r(216, 46, 86, 116, ok ? 'fo' : 'fh', 4) + K.t(259, 30, 'mezcla: 30 L', 's tm')
      + K.t(259, 100, `${pc} %`, ok ? 'to' : 'ta') + K.t(259, 186, `sal: ${sal} L`, `s ${ok ? 'to' : 'tm'}`);
  };

  xpLec('lin-8', [
    ['Lo que entra, sale',
      xpMira('dibujo', 'Una red de calles, tubos o cables se describe con un sistema lineal: **cada nodo da una ecuación**.', { dib: nodo, v: { n: 0, e: 0, ec: 0, x: 0 }, alto: 220 }, [
        ['Un cruce de calles es un nodo: los carros que llegan son los que salen.', { n: 1 }],
        ['Llegan 40 por el norte y x por el oeste. Salen 25 al sur y 30 al este.', { e: 1 }],
        ['Lo que entra es igual a lo que sale.', { ec: 1 }, '$40 + x = 25 + 30$'],
        ['Entonces x = 15. Cada nodo de la red da una ecuación lineal como esta.', { x: 1 }, '$x = 15$'],
        ['Con varios nodos sale un sistema. Si la red tiene un ciclo, queda una variable libre.', {}],
      ], 'En cada nodo de una red lo que entra es igual a lo que sale: una ecuación lineal por nodo.'),
      xpHaz('dibujo', 'A este cruce llegan 35 carros por minuto por el norte y $x$ por el oeste; salen 50 al sur y 20 al este. Halla $x$.', { dib: nodoH, v: { x: 0 }, metas: { x: 35 }, alto: 250,
        manijas: [{ k: 'x', min: 0, max: 60, paso: 5, et: 'x (carros por minuto)' }],
        lee: v => `$35 + ${v.x} = ${35 + v.x}$ y $50 + 20 = 70$`,
        dice: v => (v.x === 35 ? 'El nodo cuadra: entran 70 y salen 70.' : `Entran ${35 + v.x} y salen 70: no cuadra.`) },
        '$35 + x = 50 + 20$, así que $x = 35$.')],
    ['Circuitos',
      xpMira('dibujo', 'En un circuito la corriente también se conserva, y las pilas ponen el lado derecho.', { dib: circ, v: { c: 0, i: 0, ec: 0, r: 0 }, alto: 220 }, [
        ['Una pila de 12 V empuja corriente por dos resistencias de 2 Ω y 4 Ω.', { c: 1 }],
        ['La corriente I es la misma en todo el lazo: en cada nodo se conserva.', { i: 1 }],
        ['Cada resistencia gasta R·I voltios; en una malla, lo gastado suma lo que da la pila.', { ec: 1 }, '$2I + 4I = 12$'],
        ['Entonces 6I = 12 y la corriente es de 2 amperios.', { r: 1 }, '$I = 2$'],
        ['Con dos mallas salen dos ecuaciones y el nodo da otra: un sistema lineal.', {}],
      ], 'Kirchhoff: las corrientes se conservan en cada nodo y en cada malla las caídas $RI$ suman lo que da la pila.'),
      xpHaz('dibujo', 'Una pila de 18 V alimenta resistencias de 1 Ω y 2 Ω en un solo lazo. Ajusta la corriente $I$.', { dib: circH, v: { i: 0 }, metas: { i: 6 }, alto: 250,
        manijas: [{ k: 'i', min: 0, max: 9, paso: 1, et: 'I (amperios)' }],
        lee: v => `$1 \\cdot ${v.i} + 2 \\cdot ${v.i} = ${3 * v.i}$`,
        dice: v => (v.i === 6 ? 'Las caídas suman 18 V: lo que da la pila.' : `Las caídas suman ${3 * v.i} V; la pila da 18 V.`) },
        '$I + 2I = 18$, así que $3I = 18$ e $I = 6$ amperios.')],
    ['Balancear es un sistema homogéneo',
      xpMira('dibujo', 'En una reacción química los átomos no se crean ni se destruyen. Eso es un sistema **homogéneo**.', { dib: amon, v: { a: 1, b: 1, c: 1, ec: 0, lib: 0 }, alto: 190 }, [
        ['Para hacer amoníaco: a N₂ + b H₂ → c NH₃. Con todo en 1, no cuadra.', {}],
        ['Cada elemento da una ecuación: átomos a la izquierda = átomos a la derecha.', { ec: 1 }, '$2a - c = 0,\\quad 2b - 3c = 0$'],
        ['Todo a un lado da ceros a la derecha: es homogéneo, con 3 incógnitas y 2 ecuaciones.', { lib: 1 }],
        ['Queda una libre. Con a = 1 sale c = 2, y de 2b = 6 sale b = 3.', { c: 2, b: 3 }, '$\\text{N}_2 + 3\\,\\text{H}_2 \\to 2\\,\\text{NH}_3$'],
        ['Duplicar todo también balancea: se eligen los enteros más pequeños.', {}],
      ], 'Balancear una reacción es resolver un homogéneo con una variable libre y tomar los enteros más pequeños.'),
      xpHaz('dibujo', 'Balancea $a\\,\\text{N}_2\\text{O}_5 \\to b\\,\\text{NO}_2 + c\\,\\text{O}_2$ con los enteros más pequeños.', { dib: penH, v: { a: 1, b: 1, c: 1 }, metas: { a: 2, b: 4, c: 1 }, alto: 300,
        manijas: [{ k: 'a', min: 1, max: 5, paso: 1, et: 'a (N₂O₅)' }, { k: 'b', min: 1, max: 5, paso: 1, et: 'b (NO₂)' }, { k: 'c', min: 1, max: 5, paso: 1, et: 'c (O₂)' }],
        lee: v => `$\\text{N}: ${2 * v.a} \\text{ y } ${v.b},\\; \\text{O}: ${5 * v.a} \\text{ y } ${2 * v.b + 2 * v.c}$`,
        dice: v => (2 * v.a === v.b && 5 * v.a === 2 * v.b + 2 * v.c ? 'Nitrógeno y oxígeno cuadran a los dos lados.' : 'Algún elemento no cuadra todavía.') },
        'Nitrógeno: $2a = b$; oxígeno: $5a = 2b + 2c$. Con $a = 2$: $b = 4$ y $10 = 8 + 2c$, así que $c = 1$.')],
    ['Mezclas y curvas por puntos',
      xpMira('dibujo', 'A veces las incógnitas son los **coeficientes** de una curva, y cada dato da una ecuación.', { dib: dos, v: { p: 0, q: 0, l: 0 }, alto: 230 }, [
        ['Una recta y = a + bx tiene dos números por encontrar: a y b.', {}],
        ['Si pasa por (1, 3), entonces a + b = 3: una ecuación lineal en a y b.', { p: 1 }],
        ['Si pasa por (3, 7), entonces a + 3b = 7. Las incógnitas son a y b, no x ni y.', { q: 1 }],
        ['Restando, 2b = 4: b = 2 y a = 1. La recta es y = 1 + 2x.', { l: 1 }, '$y = 1 + 2x$'],
        ['Con tres puntos y una parábola salen tres ecuaciones. Las mezclas funcionan igual.', {}],
      ], 'Que una curva pase por unos puntos, o que una mezcla tenga cierta composición, da un sistema lineal.'),
      xpHaz('dibujo', 'Ajusta $a$ y $b$ para que la recta $y = a + bx$ pase por $(-1, 1)$ y $(2, 7)$.', { dib: dosH, v: { a: 0, b: 0 }, metas: { a: 3, b: 2 }, alto: 270,
        manijas: [{ k: 'a', min: -2, max: 5, paso: 1, et: 'a' }, { k: 'b', min: -2, max: 4, paso: 1, et: 'b' }],
        lee: v => `$a - b = ${v.a - v.b}$, $a + 2b = ${v.a + 2 * v.b}$`,
        dice: v => (v.a === 3 && v.b === 2 ? 'La recta pasa por los dos puntos.' : 'Todavía no pasa por los dos puntos.') },
        'Los puntos dan $a - b = 1$ y $a + 2b = 7$. Restando, $3b = 6$: $b = 2$ y $a = 3$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Mezcla una solución salina al 20 % con otra al 50 % para obtener 30 L al 30 %. ¿Cuántos litros van de la primera?', { dib: mezcla, v: { x: 0 }, metas: { x: 20 }, alto: 260,
        manijas: [{ k: 'x', min: 0, max: 30, paso: 5, et: 'litros al 20 %' }],
        lee: v => `$0.2 \\cdot ${v.x} + 0.5 \\cdot ${30 - v.x} = ${Math.round((0.2 * v.x + 0.5 * (30 - v.x)) * 10) / 10}$ L de sal`,
        dice: v => (v.x === 20 ? 'La mezcla queda al 30 %: 9 litros de sal en 30.' : 'La concentración aún no es 30 %.') },
        'Con $x + y = 30$ y $0.2x + 0.5y = 9$: reemplazando $y = 30 - x$, $15 - 0.3x = 9$, así que $x = 20$ y $y = 10$.')],
  ], 'Redes, circuitos, reacciones, curvas y mezclas son sistemas lineales: cada condición del problema da una ecuación.');
}
;
//#archivo js/explora-lin-9.js
// Álgebra Lineal · explicación de lin-9 «Programación lineal en el plano» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: una restricción es un semiplano, la región factible es su intersección, y al correr la recta de nivel el
// óptimo aparece en un vértice. Los ejemplos no son los de los ejercicios. Piezas de dibujo locales (el kit LK no está cargado).
{
  const sg = n => String(n).replace(/-/g, '−');
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P) => {
    let h = '';
    for (let x = P.x0; x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = P.y0; y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    for (let x = 2; x <= P.x1; x += 2) h += K.t(P.X(x), P.Y(0) + 13, sg(x), 's tm');
    for (let y = 2; y <= P.y1; y += 2) h += K.t(P.X(0) - 5, P.Y(y) + 4, sg(y), 's tm', 'end');
    return h;
  };
  const ok1 = (r, x, y) => r[0] * x + r[1] * y <= r[2] + 1e-9;
  const dentro = (rs, x, y) => x >= -1e-9 && y >= -1e-9 && rs.every(r => ok1(r, x, y));
  // Región factible recortada a la caja del plano, como polígono ordenado.
  const region = (rs, P) => {
    const L = [...rs, [1, 0, 0], [0, 1, 0], [1, 0, P.x1], [0, 1, P.y1]], q = [];
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
      const [a, b, c] = L[i], [d, e, f] = L[j], D = a * e - b * d;
      if (Math.abs(D) < 1e-9) continue;
      const x = (c * e - b * f) / D, y = (a * f - c * d) / D;
      if (x <= P.x1 + 1e-9 && y <= P.y1 + 1e-9 && dentro(rs, x, y) && !q.some(u => Math.hypot(u[0] - x, u[1] - y) < 1e-6)) q.push([x, y]);
    }
    const cx = q.reduce((s, u) => s + u[0], 0) / q.length, cy = q.reduce((s, u) => s + u[1], 0) / q.length;
    return q.sort((u, w) => Math.atan2(u[1] - cy, u[0] - cx) - Math.atan2(w[1] - cy, w[0] - cx));
  };
  const sombra = (K, P, rs, cls = 'fho') => K.p(region(rs, P).map(([x, y]) => [P.X(x), P.Y(y)]), cls);
  // Tramo visible de la recta ax + by = c.
  const rec = (K, P, a, b, c, cls) => {
    const q = [], m = (x, y) => { if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9 && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9 && !q.some(u => Math.hypot(u[0] - x, u[1] - y) < 1e-6)) q.push([x, y]); };
    if (Math.abs(b) > 1e-9) { m(P.x0, (c - a * P.x0) / b); m(P.x1, (c - a * P.x1) / b); }
    if (Math.abs(a) > 1e-9) { m((c - b * P.y0) / a, P.y0); m((c - b * P.y1) / a, P.y1); }
    return q.length > 1 ? K.l(P.X(q[0][0]), P.Y(q[0][1]), P.X(q[1][0]), P.Y(q[1][1]), cls) : '';
  };
  const P = pl({ x0: 0, x1: 8, y0: 0, y1: 6 }, 30, 170, 24);
  const asa = [{ k: ['x', 'y'], min: [0, 0], max: [8, 6], paso: 1, en: v => [P.X(v.x), P.Y(v.y)], de: (x, y) => [(x - 30) / 24, (170 - y) / 24] }];

  // 1 · una restricción es un semiplano
  const S1 = [[2, 1, 6]];
  const semi = (v, K) => rej(K, P) + K.f(v.s, sombra(K, P, S1)) + K.f(v.l, rec(K, P, 2, 1, 6, 'la gr') + K.t(232, 24, '2x + y = 6', 'ta', 'start'))
    + K.f(v.p1, K.c(P.X(1), P.Y(1), 6, 'fO') + K.t(232, 54, '(1, 1): 3 ≤ 6', 's to', 'start'))
    + K.f(v.p2, K.c(P.X(3), P.Y(3), 6, 'fF') + K.t(232, 76, '(3, 3): 9 > 6', 's tf', 'start'))
    + K.f(v.q, K.t(232, 110, 'x ≥ 0, y ≥ 0', 's tg', 'start'));
  const S1h = [[1, 2, 8]];
  const semiH = (v, K) => rej(K, P) + sombra(K, P, S1h) + rec(K, P, 1, 2, 8, 'la gr') + K.t(232, 24, 'x + 2y ≤ 8', 'ta', 'start')
    + K.c(P.X(v.x), P.Y(v.y), 7, v.x + 2 * v.y <= 8 ? 'fA' : 'fF') + K.t(232, 54, `${v.x} + ${2 * v.y} = ${v.x + 2 * v.y}`, `s ${v.x + 2 * v.y === 8 ? 'to' : 'tm'}`, 'start');

  // 2 · región factible y vértices
  const S2 = [[1, 2, 8], [1, 0, 4]];
  const V2 = [[0, 0], [4, 0], [4, 2], [0, 4]];
  const reg = (v, K) => rej(K, P) + K.f(v.r, sombra(K, P, S2)) + K.f(v.a, rec(K, P, 1, 2, 8, 'la gr') + K.t(232, 24, 'x + 2y ≤ 8', 'ta', 'start'))
    + K.f(v.b, rec(K, P, 1, 0, 4, 'lg gr') + K.t(232, 46, 'x ≤ 4', 'tg', 'start'))
    + K.f(v.v, V2.map(([x, y]) => K.c(P.X(x), P.Y(y), 5, 'fO')).join(''))
    + K.f(v.c, K.c(P.X(4), P.Y(2), 9, 'fo') + K.t(232, 80, 'x + 2y = 8', 's ta', 'start') + K.t(232, 98, 'x = 4', 's tg', 'start') + K.t(232, 120, '→ (4, 2)', 's to', 'start'));
  const S2h = [[1, 1, 6], [1, 3, 12]];
  const regH = (v, K) => rej(K, P) + sombra(K, P, S2h) + rec(K, P, 1, 1, 6, 'la gr') + rec(K, P, 1, 3, 12, 'lg gr')
    + K.t(232, 24, 'x + y ≤ 6', 'ta', 'start') + K.t(232, 46, 'x + 3y ≤ 12', 'tg', 'start')
    + K.c(P.X(v.x), P.Y(v.y), 7, dentro(S2h, v.x, v.y) ? 'fA' : 'fF');

  // 3 · rectas de nivel
  const nivel = (v, K) => {
    const c = Math.round(v.c * 10) / 10;
    let h = rej(K, P) + sombra(K, P, S2) + rec(K, P, 1, 2, 8, 'lm') + rec(K, P, 1, 0, 4, 'lm') + K.t(232, 24, 'z = x + y', 'ta', 'start');
    if (c > 0.05) h += rec(K, P, 1, 1, c, 'lf gr d') + K.t(232, 48, `z = ${c}`, 'tf', 'start');
    for (const k of [2, 4]) if (c > k + 0.4) h += rec(K, P, 1, 1, k, 'lm d');
    return h + K.f(v.o, K.c(P.X(4), P.Y(2), 9, 'fo') + K.t(232, 76, 'óptimo: (4, 2)', 's to', 'start'));
  };
  const nivH = (v, K) => rej(K, P) + sombra(K, P, S2) + rec(K, P, 1, 2, 8, 'lm') + rec(K, P, 1, 0, 4, 'lm')
    + rec(K, P, 2, 1, v.c, `${v.c <= 10 ? 'la' : 'lf'} gr d`) + K.t(232, 24, `2x + y = ${v.c}`, v.c <= 10 ? 'ta' : 'tf', 'start')
    + K.t(232, 46, v.c <= 10 ? 'toca la región' : 'ya no la toca', 's tm', 'start');

  // Problema: dos artesanías
  const S4 = [[2, 1, 10], [1, 3, 15]];
  const arte = (v, K) => {
    const ok = dentro(S4, v.x, v.y);
    return rej(K, P) + sombra(K, P, S4) + rec(K, P, 2, 1, 10, 'la gr') + rec(K, P, 1, 3, 15, 'lg gr')
      + K.t(232, 24, 'barro: 2x + y ≤ 10', 's ta', 'start') + K.t(232, 44, 'horas: x + 3y ≤ 15', 's tg', 'start')
      + K.c(P.X(v.x), P.Y(v.y), 7, ok ? 'fA' : 'fF') + K.t(232, 76, ok ? `z = ${3 * v.x + 4 * v.y}` : 'fuera', `s ${ok ? 'ta' : 'tf'}`, 'start');
  };

  xpLec('lin-9', [
    ['Semiplanos',
      xpMira('dibujo', 'Cuando los recursos son limitados, cada límite es una desigualdad lineal. Así se ve en el plano.', { dib: semi, v: { l: 0, p1: 0, p2: 0, s: 0, q: 0 }, alto: 200 }, [
        ['Una restricción como 2x + y ≤ 6 parte el plano con la recta 2x + y = 6.', { l: 1 }],
        ['Prueba un punto: (1, 1) da 2 + 1 = 3, que no pasa de 6. Ese lado cumple.', { p1: 1 }],
        ['En cambio (3, 3) da 9, que pasa de 6: el otro lado no cumple.', { p2: 1 }],
        ['La restricción es un semiplano: la recta y todo el lado del origen.', { s: 1 }, '$2x + y \\le 6$'],
        ['Como no se fabrican cantidades negativas, se añaden x ≥ 0 y y ≥ 0.', { q: 1 }],
      ], 'Una restricción $ax + by \\le c$ es un semiplano; un punto de prueba dice de qué lado.'),
      xpHaz('dibujo', 'Arrastra el punto a un plan que **agote justo** la restricción $x + 2y \\le 8$, con $x$ y $y$ positivos.', { dib: semiH, v: { x: 7, y: 5 }, alto: 200, manijas: asa,
        cumple: v => v.x + 2 * v.y === 8 && v.x > 0 && v.y > 0, sol: { x: 4, y: 2 },
        lee: v => `$${v.x} + 2 \\cdot ${v.y} = ${v.x + 2 * v.y}$`,
        dice: v => (v.x + 2 * v.y === 8 ? (v.x > 0 && v.y > 0 ? 'Está sobre la recta: el recurso se agota justo.' : 'Está en la recta, pero sobre un eje.') : v.x + 2 * v.y < 8 ? 'Cumple, pero aún sobra recurso.' : 'Se pasa: ese plan no se puede.') },
        'Sirven $(2, 3)$, $(4, 2)$ o $(6, 1)$: todos dan $x + 2y = 8$.')],
    ['Región factible y vértices',
      xpMira('dibujo', 'Con varias restricciones, los planes posibles tienen que cumplirlas **todas**.', { dib: reg, v: { a: 0, b: 0, r: 0, v: 0, c: 0 }, alto: 200 }, [
        ['Dos restricciones: x + 2y ≤ 8 y x ≤ 4, además de x, y ≥ 0.', { a: 1, b: 1 }],
        ['La región factible es la intersección de los semiplanos: un polígono.', { r: 1 }],
        ['Sus esquinas son los vértices. Cada una es el cruce de dos rectas del borde.', { v: 1 }],
        ['Por ejemplo, x + 2y = 8 con x = 4 da 2y = 4: el vértice (4, 2).', { c: 1 }, '$x = 4,\\; y = 2$'],
        ['Los vértices son (0, 0), (4, 0), (4, 2) y (0, 4).', {}],
      ], 'La región factible es la intersección de los semiplanos; sus vértices salen de resolver dos ecuaciones a la vez.'),
      xpHaz('dibujo', 'Arrastra el punto al vértice donde se cortan $x + y = 6$ y $x + 3y = 12$.', { dib: regH, v: { x: 0, y: 0 }, metas: { x: 3, y: 3 }, alto: 200, manijas: asa,
        lee: v => `$x + y = ${v.x + v.y}$, $x + 3y = ${v.x + 3 * v.y}$`,
        dice: v => (v.x === 3 && v.y === 3 ? 'Las dos se agotan a la vez: es el vértice.' : 'En ese punto no se agotan las dos.') },
        'Restando las ecuaciones, $2y = 6$: $y = 3$ y $x = 3$.')],
    ['Rectas de nivel',
      xpMira('dibujo', 'Entre todos los planes posibles, ¿cuál da **más ganancia**? Las rectas de nivel lo muestran.', { dib: nivel, v: { c: 0, o: 0 }, alto: 200 }, [
        ['En esta región queremos el plan que haga más grande z = x + y.', {}],
        ['Los planes con z = 2 forman una recta. Todos dan la misma ganancia.', { c: 2 }, '$x + y = 2$'],
        ['Los de z = 4 forman otra recta, paralela a la anterior y más lejos del origen.', { c: 4 }],
        ['Al subir z la recta se corre. La última que toca la región es z = 6.', { c: 6, o: 1 }, '$z_{\\max} = 6$'],
        ['Ese último contacto es un vértice: basta comparar z en las esquinas.', {}],
      ], 'Al subir $z$ la recta de nivel se corre paralela; el último punto que toca la región es un vértice.'),
      xpHaz('dibujo', 'En la misma región, sube $z = 2x + y$ hasta el **mayor valor** que todavía toca la región.', { dib: nivH, v: { c: 0 }, metas: { c: 10 }, alto: 240,
        manijas: [{ k: 'c', min: 0, max: 14, paso: 1, et: 'z = 2x + y' }],
        lee: v => `$2x + y = ${v.c}$`,
        dice: v => (v.c === 10 ? 'Toca solo en el vértice (4, 2): es el máximo.' : v.c < 10 ? 'Todavía cruza la región: se puede más.' : 'Ya no toca la región.') },
        'En los vértices: $z(4, 0) = 8$, $z(4, 2) = 10$ y $z(0, 4) = 4$. El máximo es 10.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un artesano hace $x$ jarrones y $y$ platos: barro $2x + y \\le 10$, horas $x + 3y \\le 15$. Gana $z = 3x + 4y$. Arrastra el mejor plan.', { dib: arte, v: { x: 0, y: 0 }, metas: { x: 3, y: 4 }, alto: 200, manijas: asa,
        lee: v => `$z = 3 \\cdot ${v.x} + 4 \\cdot ${v.y} = ${3 * v.x + 4 * v.y}$`,
        dice: v => (v.x === 3 && v.y === 4 ? 'Es el vértice con mayor ganancia: z = 25.' : dentro(S4, v.x, v.y) ? 'Ese plan se puede, pero hay uno que gana más.' : 'Ese plan se pasa de algún límite.') },
        'Los vértices son $(5, 0)$, $(3, 4)$ y $(0, 5)$, con $z = 15$, $25$ y $20$. El mejor es $(3, 4)$.')],
  ], 'Las restricciones forman un polígono y el mejor plan está en uno de sus vértices: se hallan y se compara $z$.');
}
;
//#archivo js/explora-lin-10.js
// Álgebra Lineal · explicación de lin-10 «Operaciones y producto de matrices» (spec 2026-12-07-curso-algebra-lineal). Intuición
// primero: se suma y se escala casilla por casilla, el producto cruza una fila con una columna, el orden importa y la transpuesta
// invierte el orden de un producto. Los ejemplos no son los de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  function mat(K, x, y, M, o = {}) {
    const w = o.w || 30, h = o.h || 24, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
    const cor = (x0, l) => K.pl([[x0 + 6 * l, y], [x0, y], [x0, y + H], [x0 + 6 * l, y + H]], 'lk-cb');
    let s = '';
    for (let i = 0; i < m; i++) { const c = o.fila?.(i); if (c) s += K.r(x + 4, y + 4 + i * h, W - 8, h, c, 4); }
    for (let j = 0; j < n; j++) { const c = o.col?.(j); if (c) s += K.r(x + 7 + j * w, y + 2, w, H - 4, c, 4); }
    s += cor(x, 1) + cor(x + W, -1);
    M.forEach((r, i) => r.forEach((e, j) => { s += K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), o.cls?.(i, j) || ''); }));
    if (o.et) s += K.t(x + W / 2, y - 6, o.et, 's tm');
    return s;
  }
  const mW = (M, w = 30) => w * M[0].length + 14;
  const mul = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, a, k) => s + a * B[k][j], 0)));

  // 1 · sumar y escalar
  const A1 = [[1, 2], [0, 3]], B1 = [[2, 0], [1, 1]], S1 = [[3, 2], [1, 4]], E1 = [[2, 4], [0, 6]];
  const suma = (v, K) => {
    let h = mat(K, 14, 30, A1, { et: 'A', fila: i => (v.c >= 0 && Math.floor(v.c / 2) === i ? 'fh' : '') }) + K.t(96, 62, '+', 'b')
      + mat(K, 108, 30, B1, { et: 'B' }) + K.t(190, 62, '=', 'b');
    const vis = S1.map((r, i) => r.map((e, j) => (i * 2 + j <= v.c ? e : '')));
    h += mat(K, 202, 30, vis, { et: 'A + B', cls: (i, j) => (i * 2 + j === v.c ? 'to' : '') });
    h += K.f(v.e, K.t(14, 132, '2A', 's tm', 'start') + mat(K, 44, 112, E1) + K.t(126, 136, 'cada casilla por 2', 's to', 'start'));
    return h + K.f(v.n, K.t(170, 178, 'solo se suman matrices de la misma talla', 's tf'));
  };
  const H1A = [[1, -1], [2, 0]], H1B = [[0, 1], [1, 3]];
  const fondo1 = K => mat(K, 8, 30, H1A, { et: 'A' }) + K.t(84, 62, '+ 2', 'b') + mat(K, 104, 30, H1B, { et: 'B' }) + K.t(184, 62, '=', 'b')
    + mat(K, 196, 30, [['', ''], ['', '']], { w: 52, h: 40 });
  const slot1 = (i, j) => ({ x: 196 + 7 + j * 52 + 26, y: 30 + 4 + i * 40 + 20, w: 46, h: 34 });

  // 2 · fila por columna
  const A2 = [[1, 2], [3, 1]], B2 = [[2, 1], [0, 1]], C2 = mul(A2, B2);
  const prod = (v, K) => {
    const i = Math.round(v.i), j = Math.round(v.j), a = A2[i], b = B2.map(r => r[j]);
    let h = mat(K, 112, 14, B2, { et: '', col: c => (c === j && v.ver ? 'fhg' : '') }) + K.t(186, 38, 'B', 's tm', 'start')
      + mat(K, 14, 82, A2, { fila: r => (r === i && v.ver ? 'fh' : '') }) + K.t(8, 76, 'A', 's tm', 'start');
    const vis = C2.map((r, a2) => r.map((e, b2) => (a2 * 2 + b2 < v.n ? e : '')));
    h += mat(K, 112, 82, vis, { cls: (r, c) => (r === i && c === j ? 'to' : '') }) + K.t(186, 106, 'AB', 's tm', 'start');
    return h + K.f(v.ver, K.t(14, 160, `fila ${i + 1} · columna ${j + 1}: ${sg(a[0])}·${sg(b[0])} + ${sg(a[1])}·${sg(b[1])} = ${sg(a[0] * b[0] + a[1] * b[1])}`, 's ta', 'start'));
  };
  const H2A = [[2, 0], [1, 1]], H2B = [[1, 3], [2, 1]];
  const fondo2 = K => mat(K, 8, 30, H2A, { et: 'A' }) + mat(K, 84, 30, H2B, { et: 'B' }) + K.t(166, 62, '=', 'b')
    + mat(K, 180, 30, [['', ''], ['', '']], { w: 52, h: 40 });
  const slot2 = (i, j) => ({ x: 180 + 7 + j * 52 + 26, y: 30 + 4 + i * 40 + 20, w: 46, h: 34 });

  // 3 · el orden importa
  const BA = mul(B2, A2);
  const orden = (v, K) => {
    let h = mat(K, 14, 30, C2, { et: 'AB' }) + K.f(v.ba, K.t(96, 62, '≠', 'b') + mat(K, 110, 30, BA, { et: 'BA', cls: () => 'tf' }));
    h += K.f(v.t, K.t(14, 128, 'tallas: (2×3)(3×4) da 2×4', 's tm', 'start') + K.t(14, 148, 'las del medio tienen que coincidir', 's ta', 'start'));
    return h + K.f(v.tr, K.t(216, 50, '(AB)ᵀ = BᵀAᵀ', 's to', 'start') + K.t(216, 70, 'el orden se invierte', 's tm', 'start')
      + mat(K, 228, 84, C2[0].map((_, j) => C2.map(r => r[j]))) + K.t(265, 158, '(AB)ᵀ', 's tm'));
  };
  const talla = (v, K) => {
    const ok = v.n === 3;
    let h = K.r(30, 40, 70, 46, 'fa', 6) + K.t(65, 68, '2 × 3', 'b') + K.t(65, 32, 'A', 's tm') + K.t(120, 68, '·', 'b')
      + K.r(140, 30, 40 + v.n * 10, 66, 'fg', 6) + K.t(160 + v.n * 5, 68, `${v.n} × 4`, 'b') + K.t(160 + v.n * 5, 22, 'B', 's tm');
    h += K.l(88, 104, 88, 116, ok ? 'lo' : 'lf') + K.l(150, 104, 150, 116, ok ? 'lo' : 'lf') + K.l(88, 116, 150, 116, ok ? 'lo' : 'lf');
    return h + K.t(170, 140, ok ? 'AB existe y es 2 × 4' : 'AB no existe: 3 y ' + v.n + ' no coinciden', `s ${ok ? 'to' : 'tf'}`);
  };

  // Problema: dos tiendas y dos productos
  const Q = [[3, 2], [1, 4]], PR = [2, 5];
  const fondo4 = K => K.t(30, 22, 'pan', 's tm') + K.t(66, 22, 'leche', 's tm') + mat(K, 14, 30, Q, { w: 36 })
    + K.t(98, 62, '·', 'b') + mat(K, 110, 30, PR.map(x => [x]), { w: 36 })
    + K.t(130, 22, 'precio', 's tm') + K.t(170, 62, '=', 'b') + mat(K, 184, 30, [[''], ['']], { w: 60, h: 40 })
    + K.t(270, 58, 'tienda Sur', 's tm', 'start') + K.t(270, 98, 'tienda Norte', 's tm', 'start');
  const slot4 = i => ({ x: 184 + 7 + 30, y: 30 + 4 + i * 40 + 20, w: 54, h: 34 });

  xpLec('lin-10', [
    ['Sumar y escalar',
      xpMira('dibujo', 'Dos matrices de la misma talla se suman **casilla por casilla**.', { dib: suma, v: { c: -1, e: 0, n: 0 }, alto: 190 }, [
        ['Una matriz es una tabla de números. A y B tienen dos filas y dos columnas: son de talla 2 × 2.', { c: -1 }],
        ['Para sumarlas se toma cada casilla de A con la casilla de B que está en el mismo lugar.', { c: 0 }, '$1 + 2 = 3$'],
        ['Así, casilla por casilla, hasta llenar A + B.', { c: 3 }, '$A + B = \\begin{bmatrix} 3 & 2 \\\\ 1 & 4 \\end{bmatrix}$'],
        ['Escalar es multiplicar cada casilla por el mismo número: 2A duplica todas.', { e: 1 }],
        ['Si las tallas no coinciden, una casilla quedaría sin pareja: esa suma no existe.', { n: 1 }],
      ], 'Se suman matrices de la misma talla casilla por casilla; un escalar multiplica todas las casillas.'),
      xpHaz('fichas', 'Calcula $A + 2B$: arrastra cada casilla del resultado.', {
        slots: [slot1(0, 0), slot1(0, 1), slot1(1, 0), slot1(1, 1)], fichas: ['1', '1', '4', '6', '3', '0', '−1'], meta: ['1', '1', '4', '6'], alto: 140, fondo: fondo1 },
        '$2B = \\begin{bmatrix} 0 & 2 \\\\ 2 & 6 \\end{bmatrix}$ y $A + 2B = \\begin{bmatrix} 1 & 1 \\\\ 4 & 6 \\end{bmatrix}$.')],
    ['Fila por columna',
      xpMira('dibujo', 'En el producto, cada casilla **cruza una fila de A con una columna de B**.', { dib: prod, v: { i: 0, j: 0, n: 0, ver: 0 }, alto: 180 }, [
        ['La casilla (1, 1) de AB usa la fila 1 de A y la columna 1 de B.', { ver: 1 }],
        ['Se multiplican pareja por pareja y se suman: 1 · 2 + 2 · 0 = 2.', { n: 1 }],
        ['La casilla (1, 2) usa la misma fila y la columna 2: 1 · 1 + 2 · 1 = 3.', { j: 1, n: 2 }],
        ['La fila 2 de A con la columna 1 de B da 3 · 2 + 1 · 0 = 6.', { i: 1, j: 0, n: 3 }],
        ['Y la última: 3 · 1 + 1 · 1 = 4. Cada casilla es una fila contra una columna.', { j: 1, n: 4 }],
      ], 'La casilla (i, j) de AB es la fila i de A por la columna j de B: productos pareja por pareja, sumados.'),
      xpHaz('fichas', 'Calcula $AB$ casilla por casilla: arrastra cada número.', {
        slots: [slot2(0, 0), slot2(0, 1), slot2(1, 0), slot2(1, 1)], fichas: ['2', '6', '3', '4', '5', '1'], meta: ['2', '6', '3', '4'], alto: 140, fondo: fondo2 },
        '$AB = \\begin{bmatrix} 2 & 6 \\\\ 3 & 4 \\end{bmatrix}$: la fila $(1, 1)$ con las columnas da $1 + 2 = 3$ y $3 + 1 = 4$.')],
    ['El orden importa',
      xpMira('dibujo', 'Multiplicar al revés casi nunca da lo mismo.', { dib: orden, v: { ba: 0, t: 0, tr: 0 }, alto: 170 }, [
        ['Con las matrices de antes, AB tiene 2, 3, 6 y 4.', {}],
        ['BA cruza las filas de B con las columnas de A, y sale otra matriz: AB ≠ BA.', { ba: 1 }],
        ['Para multiplicar, las columnas de la primera deben ser tantas como las filas de la segunda.', { t: 1 }],
        ['La transpuesta cambia filas por columnas. La de un producto invierte el orden: (AB)ᵀ = BᵀAᵀ.', { tr: 1 }],
        ['Una matriz que es igual a su transpuesta se llama simétrica: se refleja en la diagonal.', {}],
      ], 'En general AB ≠ BA; el producto pide tallas que encajen y (AB)ᵀ = BᵀAᵀ.'),
      xpHaz('dibujo', 'A es de talla 2 × 3. Elige cuántas filas debe tener $B$ (con 4 columnas) para que $AB$ exista.', { dib: talla, v: { n: 1 }, metas: { n: 3 }, alto: 160,
        manijas: [{ k: 'n', min: 1, max: 5, paso: 1, et: 'filas de B' }],
        lee: v => `$(2 \\times 3)(${v.n} \\times 4)$`,
        dice: v => (v.n === 3 ? 'Encajan: la fila de A y la columna de B tienen 3 números cada una.' : 'Una fila de A tiene 3 números y una columna de B tendría otro número: no se pueden emparejar.') },
        'Con 3 filas, $(2 \\times 3)(3 \\times 4)$ da una matriz de $2 \\times 4$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Dos tiendas venden pan y leche a 2 y 5 mil. Las cantidades de cada una están en la matriz. Arrastra lo que recibe cada tienda.', {
        slots: [slot4(0), slot4(1)], fichas: ['16', '22', '13', '17', '7'], meta: ['16', '22'], alto: 130, fondo: fondo4 },
        'Fila por columna: Sur $3 \\cdot 2 + 2 \\cdot 5 = 16$ y Norte $1 \\cdot 2 + 4 \\cdot 5 = 22$ mil.')],
  ], 'Se suma y se escala casilla por casilla; el producto cruza filas con columnas, depende del orden y (AB)ᵀ = BᵀAᵀ.');
}
;
//#archivo js/explora-lin-11.js
// Álgebra Lineal · explicación de lin-11 «La matriz inversa» (spec 2026-12-07-curso-algebra-lineal). Intuición primero: la
// inversa deshace lo que hizo la matriz, la fórmula de 2×2, Gauss-Jordan sobre [A|I], cuándo no existe (todo cae en una recta) y
// el orden al deshacer un producto. Los ejemplos no son los de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  function mat(K, x, y, M, o = {}) {
    const w = o.w || 30, h = o.h || 24, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
    const cor = (x0, l) => K.pl([[x0 + 6 * l, y], [x0, y], [x0, y + H], [x0 + 6 * l, y + H]], 'lk-cb');
    let s = '';
    for (let i = 0; i < m; i++) { const c = o.fila?.(i); if (c) s += K.r(x + 4, y + 4 + i * h, W - 8, h, c, 4); }
    s += cor(x, 1) + cor(x + W, -1);
    if (o.aug != null) s += K.l(x + 7 + o.aug * w, y + 5, x + 7 + o.aug * w, y + H - 5, 'lm');
    M.forEach((r, i) => r.forEach((e, j) => { s += K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), o.cls?.(i, j) || ''); }));
    if (o.et) s += K.t(x + W / 2, y - 6, o.et, 's tm');
    return s;
  }
  const r2 = x => Math.round(x * 100) / 100;
  const flecha = (K, x0, y0, x1, y1, cls) => { const a = Math.atan2(y1 - y0, x1 - x0), c = Math.cos(a), s = Math.sin(a);
    return K.l(x0, y0, x1, y1, cls) + K.p([[x1, y1], [x1 - 9 * c + 4 * s, y1 - 9 * s - 4 * c], [x1 - 9 * c - 4 * s, y1 - 9 * s + 4 * c]], cls === 'lg' ? 'fg' : cls === 'lo' ? 'fo' : 'fA'); };
  // Un plano pequeño: origen (ox, oy), u píxeles por unidad.
  const PL = (ox, oy, u) => ({ X: x => ox + x * u, Y: y => oy - y * u });
  const ejes = (K, P, x0, x1, y0, y1) => K.l(P.X(x0), P.Y(0), P.X(x1), P.Y(0), 'la') + K.l(P.X(0), P.Y(y0), P.X(0), P.Y(y1), 'la');
  const cuadro = (K, P, M, cls) => K.p([[0, 0], [1, 0], [1, 1], [0, 1]].map(([x, y]) => [P.X(M[0][0] * x + M[0][1] * y), P.Y(M[1][0] * x + M[1][1] * y)]), cls);

  // 1 · deshacer
  const P1 = PL(40, 150, 30);
  const deshacer = (v, K) => {
    const sx = 1 + 1 * v.t - 1 * v.b * v.t, sy = 1 + 2 * v.t - 2 * v.b * v.t;
    let h = ejes(K, P1, -0.5, 3.4, -0.3, 4.4) + cuadro(K, P1, [[1, 0], [0, 1]], 'fA') + cuadro(K, P1, [[sx, 0], [0, sy]], 'fa');
    h += mat(K, 196, 20, [[2, 0], [0, 3]], { et: 'A' }) + K.f(v.b, mat(K, 196, 96, [['1/2', 0], [0, '1/3']], { w: 40, et: 'A⁻¹' }));
    return h + K.f(v.I, K.t(330, 186, 'A⁻¹A = I: todo vuelve a su lugar', 's to', 'end'));
  };
  const haz1 = (v, K) => {
    const s = 4 * v.k;
    let h = ejes(K, PL(30, 120, 24), -0.4, 4.6, -0.4, 1.6) + cuadro(K, PL(30, 120, 24), [[s, 0], [0, 1]], Math.abs(s - 1) < 1e-9 ? 'fg' : 'fa');
    h += K.t(30 + 24 * 4, 136, '4', 's tm') + K.t(30 + 24, 136, '1', 's tm');
    return h + mat(K, 186, 40, [[r2(v.k), 0], [0, 1]], { w: 38 }) + K.t(278, 70, '·', 'b') + mat(K, 284, 40, [[4, 0], [0, 1]], { w: 20 });
  };

  // 2 · la fórmula de 2×2 y resolver con ella
  const F2 = [[3, 1], [5, 2]];
  const formula = (v, K) => {
    let h = mat(K, 14, 30, F2, { et: 'A', cls: (i, j) => (v.p >= 1 && i === j ? 'tg' : v.p >= 2 && i !== j ? 'tf' : '') });
    h += K.f(v.d, K.t(14, 116, 'det A = 3 · 2 − 1 · 5 = 1', 's ta', 'start'));
    h += K.f(v.p >= 1 ? 1 : 0, K.t(110, 62, '→', 'b') + mat(K, 128, 30, v.p >= 2 ? [[2, -1], [-5, 3]] : [[2, 1], [5, 3]], { cls: (i, j) => (i === j ? 'tg' : v.p >= 2 ? 'tf' : '') }));
    h += K.f(v.p >= 3 ? 1 : 0, K.t(218, 62, '÷ 1', 'b') + K.t(250, 40, 'A⁻¹', 's to', 'start'));
    return h + K.f(v.x, K.t(14, 150, 'Ax = (4, 7)  →  x = A⁻¹(4, 7) = (1, 1)', 's to', 'start'));
  };
  const fondo2 = K => mat(K, 14, 30, [[2, 3], [1, 2]], { et: 'A' }) + K.t(110, 62, '→', 'b') + K.t(150, 22, 'A⁻¹', 's tm')
    + mat(K, 128, 30, [['', ''], ['', '']], { w: 52, h: 40 });
  const slot2 = (i, j) => ({ x: 128 + 7 + j * 52 + 26, y: 30 + 4 + i * 40 + 20, w: 46, h: 34 });

  // 3 · Gauss-Jordan sobre [A|I]
  const GJ = [[[1, 2, 1, 0], [1, 3, 0, 1]], [[1, 2, 1, 0], [0, 1, -1, 1]], [[1, 0, 3, -2], [0, 1, -1, 1]]];
  const GJ_OP = ['', 'F₂ − F₁', 'F₁ − 2F₂'];
  const jordan = (v, K) => {
    const g = Math.round(v.g);
    let h = mat(K, 30, 30, GJ[g], { w: 36, h: 28, aug: 2, fila: i => (g === 1 && i === 1) || (g === 2 && i === 0) ? 'fh' : '' });
    if (g) h += K.t(240, 62, GJ_OP[g], 's to', 'start');
    h += K.t(30 + 7 + 36, 22, 'A', 's tm') + K.t(30 + 7 + 3 * 36, 22, 'I', 's tm');
    return h + K.f(v.fin, K.t(30 + 7 + 36, 118, 'I', 's tg') + K.t(30 + 7 + 3 * 36, 118, 'A⁻¹', 's to') + K.t(170, 150, 'donde estaba A quedó I; a la derecha, A⁻¹', 's tm'));
  };
  const haz3 = (v, K) => {
    const R = [[1, 1, 1, 0], [2 + v.k, 3 + v.k, 0 + v.k, 1]];
    return mat(K, 14, 30, [[1, 1, 1, 0], [2, 3, 0, 1]], { w: 30, h: 26, aug: 2 }) + K.t(162, 62, '→', 'b')
      + mat(K, 176, 30, R, { w: 30, h: 26, aug: 2, fila: i => (i === 1 ? 'fh' : ''), cls: (i, j) => (i === 1 && j === 0 ? (R[1][0] ? 'tf' : 'to') : '') });
  };

  // 4 · cuando no existe
  const P4 = PL(170, 110, 22);
  const plana = (v, K) => {
    const a = [2, 1], b = [4 - 2 * v.c, 2 + 1 * v.c];
    let h = ejes(K, P4, -6.5, 6.5, -4, 4) + cuadro(K, P4, [[a[0], b[0]], [a[1], b[1]]], 'fa');
    h += flecha(K, P4.X(0), P4.Y(0), P4.X(a[0]), P4.Y(a[1]), 'lg') + flecha(K, P4.X(0), P4.Y(0), P4.X(b[0]), P4.Y(b[1]), 'lo');
    h += mat(K, 8, 12, [[2, r2(b[0])], [1, r2(b[1])]], { w: 34 }) + K.t(30, 86, `det = ${sg(r2(2 * b[1] - b[0]))}`, 's ta', 'start');
    return h + K.f(v.n, K.t(332, 196, 'det 0: el plano cae en una recta', 's tf', 'end'));
  };
  const haz4 = (v, K) => {
    const d = 1 * v.k - 2 * 3, P = PL(170, 104, 18);
    return ejes(K, P, -8, 8, -4, 4.6) + cuadro(K, P, [[1, 2], [3, v.k]], d === 0 ? 'fF' : 'fa')
      + flecha(K, P.X(0), P.Y(0), P.X(1), P.Y(3), 'lg') + flecha(K, P.X(0), P.Y(0), P.X(2), P.Y(v.k > 4.6 ? 4.6 : v.k < -4 ? -4 : v.k), 'lo')
      + mat(K, 8, 12, [[1, 2], [3, v.k]]) + K.t(8, 92, `det = ${sg(d)}`, 's ta', 'start');
  };

  // Problema: un mensaje cifrado
  const fondo5 = K => mat(K, 14, 30, [[3, 2], [1, 1]], { et: 'A' }) + K.t(96, 62, 'x =', 'b') + mat(K, 116, 30, [[18], [7]], { et: 'y' })
    + K.t(176, 62, '→  x =', 's', 'start') + mat(K, 232, 30, [[''], ['']], { w: 56, h: 40 });
  const slot5 = i => ({ x: 232 + 7 + 28, y: 30 + 4 + i * 40 + 20, w: 50, h: 34 });

  xpLec('lin-11', [
    ['Deshacer una matriz',
      xpMira('dibujo', 'La inversa de $A$ es la matriz que **deshace** lo que $A$ hizo.', { dib: deshacer, v: { t: 0, b: 0, I: 0 }, alto: 200 }, [
        ['A estira el plano: el doble a lo ancho y el triple a lo alto. El cuadro unidad se vuelve un rectángulo.', { t: 1 }],
        ['Para volver atrás hay que encoger: a la mitad a lo ancho y a un tercio a lo alto.', { b: 1 }],
        ['Esa es A⁻¹. Aplicar A y después A⁻¹ deja todo como estaba: A⁻¹A = I, la identidad.', { I: 1 }],
        ['Al deshacer un producto se va en orden contrario, como quitarse primero los zapatos y luego las medias.', {}, '$(AB)^{-1} = B^{-1}A^{-1}$'],
      ], 'La inversa deshace la matriz: AA⁻¹ = A⁻¹A = I. Y (AB)⁻¹ = B⁻¹A⁻¹, en orden contrario.'),
      xpHaz('dibujo', 'Elige el número $k$ que deshace el estiramiento por 4: el rectángulo tiene que volver a ser el cuadro unidad.', { dib: haz1, v: { k: 1 }, metas: { k: 0.25 }, alto: 160,
        manijas: [{ k: 'k', min: 0, max: 1, paso: 0.25, et: 'k, lo que se encoge' }],
        lee: v => `$${r2(v.k)} \\cdot 4 = ${r2(4 * v.k)}$`,
        dice: v => (v.k === 0.25 ? 'Un cuarto de 4 es 1: el cuadro volvió a su tamaño.' : 4 * v.k > 1 ? 'Todavía queda estirado: encoge más.' : 'Encogiste de más.') },
        'Con $k = \\tfrac{1}{4}$: $\\tfrac{1}{4} \\cdot 4 = 1$, y el producto es la identidad.')],
    ['La fórmula de 2 × 2',
      xpMira('dibujo', 'Para una matriz de $2 \\times 2$ la inversa tiene **una receta corta**.', { dib: formula, v: { p: 0, d: 0, x: 0 }, alto: 170 }, [
        ['Primero el determinante: el producto de la diagonal menos el de la otra, 3 · 2 − 1 · 5 = 1.', { d: 1 }],
        ['Se cambian de lugar los dos números de la diagonal principal.', { p: 1 }],
        ['A los otros dos se les cambia el signo.', { p: 2 }],
        ['Y todo se divide por el determinante. Si el determinante es 0, no hay inversa.', { p: 3 }, '$A^{-1} = \\tfrac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$'],
        ['Con la inversa se resuelve un sistema de una vez: x = A⁻¹b.', { x: 1 }],
      ], 'La inversa de [a b; c d] es [d −b; −c a] dividida por ad − bc, que no puede ser 0.'),
      xpHaz('fichas', 'Halla la inversa de $A$ con la receta: arrastra cada casilla.', {
        slots: [slot2(0, 0), slot2(0, 1), slot2(1, 0), slot2(1, 1)], fichas: ['2', '−3', '−1', '2', '3', '1'], meta: ['2', '−3', '−1', '2'], alto: 140, fondo: fondo2 },
        '$\\det A = 4 - 3 = 1$; se cambian 2 y 2, y 3 y 1 cambian de signo: $A^{-1} = \\begin{bmatrix} 2 & -3 \\\\ -1 & 2 \\end{bmatrix}$.')],
    ['Gauss-Jordan sobre [A | I]',
      xpMira('dibujo', 'Para cualquier tamaño, se pone $I$ al lado de $A$ y se reduce **toda la fila**.', { dib: jordan, v: { g: 0, fin: 0 }, alto: 170 }, [
        ['A la izquierda va A y a la derecha la identidad. Las operaciones de fila tocan las dos mitades.', { g: 0 }],
        ['F₂ − F₁ pone un cero debajo del primer pivote.', { g: 1 }],
        ['F₁ − 2F₂ pone un cero encima del segundo pivote. A la izquierda ya está I.', { g: 2 }],
        ['Lo que quedó a la derecha es A⁻¹: las mismas operaciones que llevan A a I llevan I a A⁻¹.', { fin: 1 }],
      ], 'Se reduce [A | I] hasta [I | A⁻¹]; si a la izquierda no se puede llegar a I, A no tiene inversa.'),
      xpHaz('dibujo', 'Elige $k$ para que $F_2 + kF_1$ ponga un **cero** debajo del pivote, en toda la fila de $[A \\mid I]$.', { dib: haz3, v: { k: 0 }, metas: { k: -2 }, alto: 120,
        manijas: [{ k: 'k', min: -4, max: 2, paso: 1, et: 'k, las veces que se suma F₁' }],
        lee: v => `$F_2 = (${[2 + v.k, 3 + v.k].join(', ')} \\mid ${v.k}, 1)$`,
        dice: v => (v.k === -2 ? 'Cero debajo del pivote, y la parte de la derecha también cambió.' : 'Debajo del pivote todavía no hay un cero.') },
        'Con $k = -2$ la fila queda $(0, 1 \\mid -2, 1)$: la operación se hace también en la mitad de $I$.')],
    ['Cuando no existe',
      xpMira('dibujo', 'Si $A$ aplasta el plano sobre una recta, **nada** lo puede desaplastar.', { dib: plana, v: { c: 1, n: 0 }, alto: 200 }, [
        ['Las columnas de A son las flechas donde caen los ejes. Juntas forman un paralelogramo.', { c: 1 }],
        ['Si la segunda columna se acerca a la recta de la primera, el paralelogramo se aplana.', { c: 0.4 }],
        ['Cuando queda sobre la misma recta, el área es 0: el determinante es 0.', { c: 0, n: 1 }],
        ['Muchos puntos caen en el mismo lugar, así que no hay cómo saber de dónde venía cada uno: no hay inversa.', {}],
      ], 'A es invertible si y solo si det A ≠ 0: sus columnas no caen sobre una misma recta.'),
      xpHaz('dibujo', 'Elige $k$ para que esta matriz **no** tenga inversa.', { dib: haz4, v: { k: 2 }, metas: { k: 6 }, alto: 190,
        manijas: [{ k: 'k', min: -2, max: 8, paso: 1, et: 'k, la casilla de abajo' }],
        lee: v => `$\\det = 1 \\cdot ${v.k < 0 ? `(${v.k})` : v.k} - 2 \\cdot 3 = ${v.k - 6}$`,
        dice: v => (v.k === 6 ? 'Las dos flechas quedaron sobre la misma recta: no hay inversa.' : 'El paralelogramo todavía tiene área: esa matriz sí se puede deshacer.') },
        'Con $k = 6$, $\\det = 6 - 6 = 0$: la segunda columna es el doble de la primera.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un mensaje $\\mathbf{x}$ se cifró como $\\mathbf{y} = A\\mathbf{x}$. Con $A^{-1}$, recupera el mensaje: arrastra sus dos números.', {
        slots: [slot5(0), slot5(1)], fichas: ['4', '3', '18', '7', '2'], meta: ['4', '3'], alto: 140, fondo: fondo5 },
        '$\\det A = 1$ y $A^{-1} = \\begin{bmatrix} 1 & -2 \\\\ -1 & 3 \\end{bmatrix}$: $\\mathbf{x} = (18 - 14, -18 + 21) = (4, 3)$.')],
  ], 'La inversa deshace la matriz; existe si y solo si el determinante no es 0, y se halla con la fórmula o con [A | I].');
}
;
//#archivo js/explora-lin-12.js
// Álgebra Lineal · explicación de lin-12 «Matrices elementales y factorización LU» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: una operación de fila es multiplicar por la identidad con esa operación hecha, cada una se deshace con otra
// elemental, la eliminación guarda sus multiplicadores en L y A = LU se resuelve con dos sustituciones. Los ejemplos no son los
// de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  function mat(K, x, y, M, o = {}) {
    const w = o.w || 30, h = o.h || 24, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
    const cor = (x0, l) => K.pl([[x0 + 6 * l, y], [x0, y], [x0, y + H], [x0 + 6 * l, y + H]], 'lk-cb');
    let s = '';
    for (let i = 0; i < m; i++) { const c = o.fila?.(i); if (c) s += K.r(x + 4, y + 4 + i * h, W - 8, h, c, 4); }
    s += cor(x, 1) + cor(x + W, -1);
    M.forEach((r, i) => r.forEach((e, j) => { s += K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), o.cls?.(i, j) || ''); }));
    if (o.et) s += K.t(x + W / 2, y - 6, o.et, 's tm');
    return s;
  }
  const mul = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, a, k) => s + a * B[k][j], 0)));

  // 1 · una operación, una matriz
  const A1 = [[2, 1], [4, 5]], E1 = [[1, 0], [-2, 1]], EA1 = mul(E1, A1);
  const elem = (v, K) => {
    let h = K.f(v.i, mat(K, 14, 30, E1, { et: 'E', cls: (i, j) => (i === 1 && j === 0 ? 'to' : '') }) + K.t(96, 62, '·', 'b'));
    h += mat(K, 108, 30, A1, { et: 'A', fila: i => (i === 1 && v.f ? 'fh' : '') }) + K.t(190, 62, '=', 'b');
    h += K.f(v.r, mat(K, 204, 30, EA1, { et: 'EA', fila: i => (i === 1 ? 'fh' : '') }));
    h += K.f(v.f, K.t(170, 128, 'F₂ ← F₂ − 2F₁', 's to'));
    return h + K.f(v.i, K.t(170, 154, 'E es la identidad con −2 en la fila 2, columna 1', 's tm'));
  };
  const fondo1 = K => K.t(170, 20, 'la matriz que hace F₂ ← F₂ + 3F₁', 's tm') + mat(K, 120, 32, [['', ''], ['', '']], { w: 46, h: 40 }) + K.t(110, 74, 'E =', 'b', 'end');
  const slot1 = (i, j) => ({ x: 120 + 7 + j * 46 + 23, y: 32 + 4 + i * 40 + 20, w: 40, h: 34 });

  // 2 · deshacer cada operación
  const INV = [['F₁ ↔ F₂', 'F₁ ↔ F₂', 'se cambian otra vez'], ['F₂ · 5', 'F₂ ÷ 5', 'se divide'], ['F₂ − 2F₁', 'F₂ + 2F₁', 'se suma lo que se restó']];
  const deshace = (v, K) => {
    let h = '';
    INV.forEach(([a, b, d], i) => {
      const y = 36 + i * 46;
      h += K.f(v.n > i ? 1 : 0.25, K.r(14, y - 18, 120, 30, 'fA', 6) + K.t(74, y + 2, a, 'b') + K.l(142, y - 3, 186, y - 3, 'lm')
        + K.p([[186, y - 7], [194, y - 3], [186, y + 1]], 'fA') + K.r(200, y - 18, 120, 30, 'fG', 6) + K.t(260, y + 2, b, 'b')
        + K.t(170, y + 24, d, 's tm'));
    });
    return h + K.f(v.e, K.t(170, 178, 'la inversa de una elemental es otra elemental', 's to'));
  };
  const haz2 = (v, K) => {
    const P = mul([[1, 0], [v.k, 1]], [[1, 0], [-2, 1]]), ok = P[1][0] === 0;
    return mat(K, 14, 30, [[1, 0], [v.k, 1]], { cls: (i, j) => (i === 1 && j === 0 ? 'ta' : '') }) + K.t(96, 62, '·', 'b') + mat(K, 108, 30, [[1, 0], [-2, 1]])
      + K.t(190, 62, '=', 'b') + mat(K, 204, 30, P, { cls: (i, j) => (i === 1 && j === 0 ? (ok ? 'to' : 'tf') : '') });
  };

  // 3 · A = LU
  const LU = (v, K) => {
    let h = mat(K, 14, 30, A1, { et: 'A' }) + K.f(v.u, K.t(96, 62, '→', 'b') + mat(K, 110, 30, [[2, 1], [0, 3]], { et: 'U', cls: (i, j) => (i === 1 && j === 0 ? 'to' : '') }));
    h += K.f(v.u, K.t(140, 122, 'F₂ − 2F₁', 's to'));
    h += K.f(v.l, K.t(206, 62, 'L =', 'b', 'start') + mat(K, 240, 30, [[1, 0], [2, 1]], { cls: (i, j) => (i === 1 && j === 0 ? 'tg' : '') }));
    h += K.f(v.l, K.t(276, 122, 'guarda el 2', 's tg'));
    return h + K.f(v.ok, K.t(170, 156, 'LU = [2 1; 4 5] = A', 's to'));
  };
  const fondo3 = K => mat(K, 14, 30, [[3, 1], [-6, 2]], { et: 'A' }) + K.t(96, 62, '=', 'b')
    + mat(K, 110, 30, [[1, 0], ['', 1]], { w: 46, h: 40, et: 'L' }) + mat(K, 220, 30, [[3, 1], [0, '']], { w: 46, h: 40, et: 'U' });
  const slot3 = [{ x: 110 + 7 + 23, y: 30 + 4 + 40 + 20, w: 40, h: 34 }, { x: 220 + 7 + 46 + 23, y: 30 + 4 + 40 + 20, w: 40, h: 34 }];

  // 4 · dos sustituciones
  const sust = (v, K) => {
    let h = mat(K, 14, 30, [[1, 0], [2, 1]], { et: 'L' }) + K.t(96, 62, 'y =', 'b') + mat(K, 116, 30, [[4], [14]], { et: 'b' });
    h += K.f(v.y, K.t(200, 50, 'y₁ = 4', 's ta', 'start') + K.t(200, 74, 'y₂ = 14 − 2 · 4 = 6', 's ta', 'start'));
    h += K.f(v.u, mat(K, 14, 120, [[2, 1], [0, 3]], { et: 'U' }) + K.t(96, 152, 'x = y', 'b'));
    h += K.f(v.x, K.t(200, 142, 'x₂ = 6 ÷ 3 = 2', 's to', 'start') + K.t(200, 166, 'x₁ = (4 − 2) ÷ 2 = 1', 's to', 'start'));
    return h;
  };
  const fondo4 = K => mat(K, 8, 30, [[1, 0], [-1, 1]], { et: 'L' }) + mat(K, 80, 30, [[1, 2], [0, 2]], { et: 'U' }) + K.t(170, 62, 'b = (5, 1)', 's', 'start')
    + K.t(8, 134, 'y₂', 's', 'start') + K.t(118, 134, 'x₂', 's', 'start') + K.t(228, 134, 'x₁', 's', 'start');
  const slot4 = k => ({ x: 64 + k * 110, y: 130, w: 64, h: 34 });

  // Problema: entradas con dos precios
  const fondo5 = K => K.t(8, 22, 'x₁ + x₂ = 10 y 3x₁ + 5x₂ = 38', 's', 'start') + mat(K, 8, 36, [[1, 1], [3, 5]], { et: '' }) + K.t(84, 68, '=', 'b')
    + mat(K, 96, 36, [[1, 0], ['ℓ', 1]]) + mat(K, 170, 36, [[1, 1], [0, 2]]) + K.t(8, 134, 'ℓ', 's', 'start') + K.t(92, 134, 'y₂', 's', 'start')
    + K.t(176, 134, 'x₂', 's', 'start') + K.t(260, 134, 'x₁', 's', 'start');
  const slot5 = k => ({ x: 50 + k * 84, y: 130, w: 50, h: 34 });

  xpLec('lin-12', [
    ['Una operación, una matriz',
      xpMira('dibujo', 'Cada operación de fila se puede hacer **multiplicando por una matriz**.', { dib: elem, v: { f: 0, r: 0, i: 0 }, alto: 170 }, [
        ['Con la operación F₂ ← F₂ − 2F₁ la segunda fila de A pierde dos veces la primera.', { f: 1 }],
        ['El resultado tiene un cero debajo del 2: la eliminación dio su primer paso.', { r: 1 }],
        ['La misma operación hecha a la identidad da una matriz elemental E.', { i: 1 }],
        ['Multiplicar por E a la izquierda hace la operación: EA es la A ya transformada.', {}, '$EA = \\begin{bmatrix} 2 & 1 \\\\ 0 & 3 \\end{bmatrix}$'],
      ], 'Una matriz elemental es la identidad con una operación de fila; multiplicar por ella a la izquierda hace esa operación.'),
      xpHaz('fichas', 'Arma la matriz elemental de $2 \\times 2$ que hace $F_2 \\leftarrow F_2 + 3F_1$.', {
        slots: [slot1(0, 0), slot1(0, 1), slot1(1, 0), slot1(1, 1)], fichas: ['1', '0', '3', '1', '−3', '0'], meta: ['1', '0', '3', '1'], alto: 140, fondo: fondo1 },
        'Es la identidad con un 3 en la fila 2, columna 1: $E = \\begin{bmatrix} 1 & 0 \\\\ 3 & 1 \\end{bmatrix}$.')],
    ['Cada una se deshace',
      xpMira('dibujo', 'Toda matriz elemental tiene inversa, y esa inversa es **otra elemental**.', { dib: deshace, v: { n: 0, e: 0 }, alto: 190 }, [
        ['Un intercambio de filas se deshace repitiéndolo.', { n: 1 }],
        ['Multiplicar una fila por 5 se deshace dividiéndola entre 5.', { n: 2 }],
        ['Restar dos veces F₁ se deshace sumando dos veces F₁.', { n: 3 }],
        ['Por eso cada operación de fila tiene vuelta atrás y nunca se pierde información.', { e: 1 }],
      ], 'Las inversas: el mismo intercambio, dividir por el número, y sumar en vez de restar.'),
      xpHaz('dibujo', 'Elige $k$ para que la primera matriz deshaga a la segunda: el producto tiene que ser la identidad.', { dib: haz2, v: { k: 0 }, metas: { k: 2 }, alto: 110,
        manijas: [{ k: 'k', min: -4, max: 4, paso: 1, et: 'k, la casilla de abajo' }],
        lee: v => `$${v.k < 0 ? `(${v.k})` : v.k} + (-2) = ${v.k - 2}$`,
        dice: v => (v.k === 2 ? 'Queda la identidad: sumar 2F₁ deshace restar 2F₁.' : 'Todavía no es la identidad: la casilla de abajo no es 0.') },
        'Con $k = 2$: $2 - 2 = 0$ y el producto es $I$.')],
    ['A = LU',
      xpMira('dibujo', 'La eliminación lleva $A$ a una triangular $U$, y **guarda** lo que hizo en $L$.', { dib: LU, v: { u: 0, l: 0, ok: 0 }, alto: 170 }, [
        ['Se elimina debajo del pivote: con F₂ − 2F₁, A se vuelve la triangular U.', { u: 1 }],
        ['El 2 que se restó no se pierde: se guarda en L, debajo de su diagonal de unos.', { l: 1 }],
        ['L por U deshace la eliminación y devuelve A.', { ok: 1 }, '$A = LU$'],
        ['Con más filas se guarda un multiplicador por cada cero que se hizo, cada uno en su casilla de L.', {}],
      ], 'A = LU: U es la escalera de la eliminación y L guarda los multiplicadores bajo su diagonal de unos.'),
      xpHaz('fichas', 'Factoriza $A = LU$: arrastra el multiplicador de $L$ y la casilla que falta en $U$.', {
        slots: slot3, fichas: ['−2', '4', '2', '0', '3'], meta: ['−2', '4'], alto: 140, fondo: fondo3 },
        'Para borrar el $-6$ se hace $F_2 - (-2)F_1$: $\\ell = -2$ y $u_{22} = 2 + 2 = 4$.')],
    ['Dos sustituciones',
      xpMira('dibujo', 'Con $A = LU$, el sistema $A\\mathbf{x} = \\mathbf{b}$ se parte en **dos sistemas fáciles**.', { dib: sust, v: { y: 0, u: 0, x: 0 }, alto: 190 }, [
        ['Primero Ly = b. L es triangular de abajo: se resuelve de arriba hacia abajo.', { y: 1 }],
        ['Después Ux = y. U es triangular de arriba.', { u: 1 }],
        ['Se resuelve de abajo hacia arriba: primero x₂ y luego x₁.', { x: 1 }],
        ['Si cambia b, L y U sirven otra vez: solo se repiten las dos sustituciones.', {}],
      ], 'Se resuelve Ly = b hacia abajo y luego Ux = y hacia arriba; L y U sirven para cualquier b.'),
      xpHaz('fichas', 'Resuelve con $L\\mathbf{y} = \\mathbf{b}$ y luego $U\\mathbf{x} = \\mathbf{y}$: arrastra $y_2$, $x_2$ y $x_1$ ($y_1 = 5$).', {
        slots: [slot4(0), slot4(1), slot4(2)], fichas: ['6', '3', '−1', '−4', '4', '1'], meta: ['6', '3', '−1'], alto: 160, fondo: fondo4 },
        '$y_2 = 1 + 5 = 6$; $2x_2 = 6$ da $x_2 = 3$; $x_1 + 6 = 5$ da $x_1 = -1$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Se vendieron 10 entradas, de 3 y de 5 mil, por 38 mil: $x_1 + x_2 = 10$ y $3x_1 + 5x_2 = 38$. Con $A = LU$, arrastra $\\ell$, $y_2$, $x_2$ y $x_1$.', {
        slots: [slot5(0), slot5(1), slot5(2), slot5(3)], fichas: ['3', '8', '4', '6', '28', '5'], meta: ['3', '8', '4', '6'], alto: 160, fondo: fondo5 },
        '$\\ell = 3$; $y = (10, 38 - 30) = (10, 8)$; $2x_2 = 8$ da $x_2 = 4$ y $x_1 = 10 - 4 = 6$.')],
  ], 'Cada operación de fila es una matriz elemental; la eliminación da A = LU y el sistema se resuelve con dos sustituciones.');
}
;
//#archivo js/explora-lin-13.js
// Álgebra Lineal · explicación de lin-13 «Grafos y cadenas de Markov» (spec 2026-12-07-curso-algebra-lineal). Intuición
// primero: una red se guarda en una tabla de ceros y unos, A² cuenta caminos de dos pasos, una matriz de transición reparte a todos
// (columnas que suman 1) y P·x predice el paso siguiente; Leslie e insumo-producto son otras matrices que predicen. Los ejemplos no
// son los de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  function mat(K, x, y, M, o = {}) {
    const w = o.w || 30, h = o.h || 24, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
    const cor = (x0, l) => K.pl([[x0 + 6 * l, y], [x0, y], [x0, y + H], [x0 + 6 * l, y + H]], 'lk-cb');
    let s = '';
    for (let i = 0; i < m; i++) { const c = o.fila?.(i); if (c) s += K.r(x + 4, y + 4 + i * h, W - 8, h, c, 4); }
    for (let j = 0; j < n; j++) { const c = o.col?.(j); if (c) s += K.r(x + 7 + j * w, y + 2, w, H - 4, c, 4); }
    s += cor(x, 1) + cor(x + W, -1);
    M.forEach((r, i) => r.forEach((e, j) => { s += K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), o.cls?.(i, j) || ''); }));
    if (o.et) s += K.t(x + W / 2, y - 6, o.et, 's tm');
    return s;
  }
  const r1 = x => Math.round(x * 10) / 10;
  // Flecha de nodo a nodo, recortada en el borde de los círculos; si hay ida y vuelta se separa un poco.
  function arco(K, N, i, j, cls, dobla) {
    const [ax, ay] = N[i], [bx, by] = N[j], L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, R = 15, o = dobla ? 5 : 0;
    const x0 = ax + ux * R - uy * o, y0 = ay + uy * R + ux * o, x1 = bx - ux * R - uy * o, y1 = by - uy * R + ux * o;
    return K.l(x0, y0, x1 - ux * 8, y1 - uy * 8, cls) + K.p([[x1, y1], [x1 - ux * 9 - uy * 4, y1 - uy * 9 + ux * 4], [x1 - ux * 9 + uy * 4, y1 - uy * 9 - ux * 4]], cls === 'lo' ? 'fo' : cls === 'lg' ? 'fg' : 'fA');
  }
  const grafo = (K, N, A, cls = () => 'la', nodo = () => 'fk') => {
    let h = '';
    A.forEach((r, i) => r.forEach((a, j) => { if (a && i !== j) h += arco(K, N, i, j, cls(i, j), A[j][i] === 1); }));
    return h + N.map(([x, y], i) => K.c(x, y, 13, nodo(i)) + K.t(x, y + 5, `${i + 1}`, 'b')).join('');
  };

  // 1 · una red en una tabla
  const N1 = [[50, 40], [150, 40], [100, 128]], A1 = [[0, 1, 1], [0, 0, 1], [1, 0, 0]];
  const tabla = (v, K) => {
    const i = Math.round(v.f);
    let h = grafo(K, N1, A1, (a, b) => (v.ver && a === i ? 'lg' : 'la'), k => (v.ver && k === i ? 'fhg' : 'fk'));
    h += mat(K, 206, 30, A1.map((r, a) => r.map((e, b) => (a < v.n ? e : ''))), { fila: a => (v.ver && a === i ? 'fhg' : '') }) + K.t(259, 22, 'A', 's tm');
    return h + K.f(v.ver, K.t(206, 140, 'fila: de dónde sale', 's tg', 'start') + K.t(206, 158, 'columna: a dónde llega', 's tm', 'start'));
  };
  const N1b = [[40, 40], [140, 40], [90, 128]], A1b = [[0, 1, 0], [1, 0, 1], [1, 1, 0]];
  const fondo1 = K => grafo(K, N1b, A1b) + K.t(200, 30, 'la fila 2 de A', 's tm', 'start') + mat(K, 196, 44, [['', '', '']], { w: 44, h: 40 });
  const slot1 = j => ({ x: 196 + 7 + j * 44 + 22, y: 44 + 4 + 20, w: 38, h: 34 });

  // 2 · caminos de dos pasos
  const N2 = [[46, 44], [150, 44], [150, 140], [46, 140]], A2 = [[0, 1, 0, 1], [0, 0, 1, 0], [0, 0, 0, 0], [0, 0, 1, 0]];
  const caminos = (v, K) => {
    const c = Math.round(v.c);
    const en = (a, b) => (c === 1 && ((a === 0 && b === 1) || (a === 1 && b === 2))) || (c === 2 && ((a === 0 && b === 3) || (a === 3 && b === 2)));
    let h = grafo(K, N2, A2, (a, b) => (en(a, b) ? (c === 1 ? 'lg' : 'lo') : 'la'), k => (k === 0 || k === 2 ? 'fhg' : 'fk'));
    h += K.t(200, 36, 'de 1 a 3 en dos pasos', 's tm', 'start');
    h += K.f(c >= 1 ? 1 : 0, K.t(200, 62, '1 → 2 → 3', 's tg', 'start')) + K.f(c >= 2 ? 1 : 0, K.t(200, 84, '1 → 4 → 3', 's to', 'start'));
    return h + K.f(v.s, K.t(200, 118, '(A²)₁₃ = Σ a₁ₖ aₖ₃ = 2', 's ta', 'start') + K.t(200, 140, 'A³, A⁴…: más pasos', 's tm', 'start'));
  };
  const N2b = [[46, 40], [150, 40], [150, 130], [46, 130]], A2b = [[0, 1, 1, 1], [0, 0, 1, 0], [0, 0, 0, 1], [0, 1, 0, 0]];
  const fondo2 = K => grafo(K, N2b, A2b) + K.t(198, 50, 'caminos de dos', 's tm', 'start') + K.t(198, 68, 'pasos de 1 a 3', 's tm', 'start');
  const slot2 = { x: 250, y: 108, w: 60, h: 34 };

  // 3 · matriz de transición y estado siguiente
  const P3 = [[0.9, 0.3], [0.1, 0.7]];
  const markov = (v, K) => {
    let h = mat(K, 14, 30, P3.map(r => r.map(String)), { w: 40, col: j => (v.col && j === 0 ? 'fhg' : '') }) + K.t(56, 22, 'P', 's tm');
    h += K.t(34, 108, 'de A', 's tm') + K.t(74, 108, 'de B', 's tm');
    h += K.f(v.col, K.t(14, 132, 'columna A: 0.9 + 0.1 = 1', 's tg', 'start'));
    const a = 60 + (66 - 60) * v.x, b = 40 + (34 - 40) * v.x, B = 176;
    h += K.r(220, B - a * 1.6, 34, a * 1.6, 'fa', 3) + K.r(270, B - b * 1.6, 34, b * 1.6, 'fo', 3)
      + K.t(237, B + 14, 'A', 's tm') + K.t(287, B + 14, 'B', 's tm') + K.t(237, B - a * 1.6 - 6, `${r1(a)}`, 's ta') + K.t(287, B - b * 1.6 - 6, `${r1(b)}`, 's to');
    return h + K.f(v.x, K.t(14, 160, 'Px = (66, 34)', 's ta', 'start'));
  };
  const haz3 = (v, K) => {
    const p = v.k / 10, ok = v.k === 4;
    return mat(K, 14, 30, [['0.6', '0.2'], [(p).toFixed(1), '0.8']], { w: 44, cls: (i, j) => (i === 1 && j === 0 ? 'ta' : '') }) + K.t(62, 22, 'P', 's tm')
      + K.r(180, 116 - 60, 30, 60 * 0.6, 'fa', 2) + K.r(180, 116 - 60 * (0.6 + p), 30, 60 * p, 'fg', 2) + K.l(170, 56, 220, 56, ok ? 'lo' : 'lf')
      + K.t(195, 132, 'columna 1', 's tm') + K.t(226, 60, '1', 's tm', 'start');
  };

  // 4 · otras matrices que predicen
  const otras = (v, K) => {
    let h = K.f(v.l, mat(K, 14, 30, [[0, 4], ['0.5', 0]], { w: 34 }) + K.t(50, 22, 'L', 's tm') + K.t(14, 106, 'fila 1: crías por adulto', 's tg', 'start')
      + K.t(14, 124, 'abajo: la mitad sobrevive', 's tm', 'start'));
    h += K.f(v.p, K.t(14, 150, 'x = (10, 6)  →  Lx = (24, 5)', 's ta', 'start'));
    h += K.f(v.c, mat(K, 200, 30, [['0.1', '0.3'], ['0.2', '0.1']], { w: 40 }) + K.t(240, 22, 'C', 's tm') + K.t(200, 106, 'Cx: lo que se gasta', 's tm', 'start')
      + K.t(200, 124, 'adentro', 's tm', 'start'));
    return h + K.f(v.d, K.t(200, 150, '(I − C)x = d', 's to', 'start'));
  };
  const haz4 = (v, K) => {
    const used = 0.5 * v.x, sobra = v.x - used, ok = sobra === 30;
    return K.t(8, 26, 'cada unidad gasta 0.5 adentro', 's tm', 'start') + K.r(20, 50, used * 2.4, 22, 'fa', 2) + K.r(20 + used * 2.4, 50, sobra * 2.4, 22, 'fg', 2)
      + K.t(24 + v.x * 2.4, 66, `${v.x}`, 's ta', 'start') + K.r(20, 84, 72, 18, 'fo', 2) + K.t(96, 98, 'pedido 30', 's to', 'start')
      + K.t(20, 130, `sobra ${sg(sobra)}`, `s ${ok ? 'to' : 'tm'}`, 'start');
  };

  // Problema: dos estaciones de patinetas
  const fondo5 = K => mat(K, 14, 30, [['0.5', '0.2'], ['0.5', '0.8']], { w: 44 }) + K.t(64, 22, 'P', 's tm') + K.t(126, 62, '·', 'b')
    + mat(K, 136, 30, [[20], [10]]) + K.t(158, 22, 'x', 's tm') + K.t(188, 62, '=', 'b') + mat(K, 202, 30, [[''], ['']], { w: 56, h: 40 });
  const slot5 = i => ({ x: 202 + 7 + 28, y: 30 + 4 + i * 40 + 20, w: 50, h: 34 });

  xpLec('lin-13', [
    ['Una red en una tabla',
      xpMira('dibujo', 'Un grafo dirigido se guarda en una **matriz de ceros y unos**.', { dib: tabla, v: { f: 0, n: 0, ver: 0 }, alto: 170 }, [
        ['Tres puntos y unas flechas entre ellos: es un grafo dirigido, como una red de calles de una sola vía.', {}],
        ['La matriz de adyacencia tiene un 1 en la fila i, columna j si hay una flecha de i a j.', { n: 1, ver: 1 }],
        ['Del nodo 2 sale una sola flecha, hacia 3: su fila tiene un único 1.', { n: 2, f: 1 }],
        ['Del nodo 3 sale una flecha hacia 1. La diagonal es 0: nadie va a sí mismo.', { n: 3, f: 2 }],
      ], 'En la matriz de adyacencia, a_ij = 1 si hay flecha de i a j: la fila dice de dónde sale y la columna a dónde llega.'),
      xpHaz('fichas', 'Escribe la **fila 2** de la matriz de adyacencia de este grafo.', {
        slots: [slot1(0), slot1(1), slot1(2)], fichas: ['1', '0', '1', '0', '1'], meta: ['1', '0', '1'], alto: 160, fondo: fondo1 },
        'Del nodo 2 salen flechas hacia 1 y hacia 3: la fila es $(1, 0, 1)$.')],
    ['Caminos de dos pasos',
      xpMira('dibujo', 'Al multiplicar $A$ por sí misma se **cuentan caminos**.', { dib: caminos, v: { c: 0, s: 0 }, alto: 180 }, [
        ['¿De cuántas formas se va de 1 a 3 con exactamente dos flechas?', { c: 0 }],
        ['Una forma pasa por 2: la flecha 1 → 2 y luego 2 → 3.', { c: 1 }],
        ['Otra pasa por 4: 1 → 4 y luego 4 → 3. No hay más.', { c: 2 }],
        ['La casilla (1, 3) de A² suma a₁ₖ · aₖ₃: cada producto vale 1 solo si las dos flechas existen.', { s: 1 }],
        ['Así A² cuenta caminos de dos pasos, A³ de tres pasos, y así sucesivamente.', {}],
      ], 'La casilla (i, j) de Aᵏ cuenta los caminos de k pasos de i a j.'),
      xpHaz('fichas', '¿Cuántos caminos de **dos** pasos hay de 1 a 3?', {
        slots: [slot2], fichas: ['1', '2', '3', '0'], meta: ['1'], alto: 160, fondo: fondo2 },
        'Solo $1 \\to 2 \\to 3$. La flecha directa $1 \\to 3$ es de un paso, y por 4 no se llega a 3.')],
    ['Matriz de transición',
      xpMira('dibujo', 'Una matriz de transición **reparte**: cada columna dice a dónde va la gente de un estado.', { dib: markov, v: { col: 0, x: 0 }, alto: 190 }, [
        ['Dos gimnasios, A y B. Cada mes, de A se queda el 90 % y el 10 % pasa a B.', { col: 1 }],
        ['De los de B, el 30 % pasa a A y el 70 % se queda. Cada columna suma 1.', {}],
        ['Con 60 en A y 40 en B, el mes que viene A tiene 66.', { x: 1 }, '$0.9 \\cdot 60 + 0.3 \\cdot 40 = 66$'],
        ['Y B queda con 34. Nadie se pierde: el total sigue en 100.', {}, '$0.1 \\cdot 60 + 0.7 \\cdot 40 = 34$'],
        ['Aplicar P otra vez da el mes siguiente: P²x, P³x…', {}],
      ], 'En una matriz de transición cada columna suma 1; Px da el estado del paso siguiente y conserva el total.'),
      xpHaz('dibujo', 'Completa la casilla que falta para que $P$ sea una matriz de transición.', { dib: haz3, v: { k: 0 }, metas: { k: 4 }, alto: 150,
        manijas: [{ k: 'k', min: 0, max: 10, paso: 1, et: 'la casilla, en décimas' }],
        lee: v => `$0.6 + ${(v.k / 10).toFixed(1)} = ${((6 + v.k) / 10).toFixed(1)}$`,
        dice: v => (v.k === 4 ? 'La columna 1 reparte a todos: suma 1.' : v.k < 4 ? 'A la columna le falta: alguien quedaría sin lugar.' : 'La columna pasa de 1: habría más gente de la que había.') },
        'La columna 1 tiene $0.6 + 0.4 = 1$.')],
    ['Otras matrices que predicen',
      xpMira('dibujo', 'Con la misma idea, una matriz **predice** poblaciones y economías.', { dib: otras, v: { l: 0, p: 0, c: 0, d: 0 }, alto: 170 }, [
        ['En el modelo de Leslie, la primera fila dice cuántas crías tiene cada grupo de edad.', { l: 1 }],
        ['Y debajo de la diagonal, qué fracción sobrevive y pasa al grupo siguiente.', { p: 1 }],
        ['En el modelo de insumo-producto, C dice cuánto gasta cada sector de lo que producen todos.', { c: 1 }],
        ['Lo que sobra, x − Cx, es lo que se vende afuera: tiene que igualar la demanda d.', { d: 1 }],
      ], 'Leslie: Lx es la población del año siguiente. Insumo-producto: se produce x con (I − C)x = d.'),
      xpHaz('dibujo', 'Cada unidad producida gasta 0.5 adentro. Elige la producción para que lo que sobra cubra un pedido de 30.', { dib: haz4, v: { x: 30 }, metas: { x: 60 }, alto: 140,
        manijas: [{ k: 'x', min: 0, max: 100, paso: 10, et: 'producción x' }],
        lee: v => `$${v.x} - 0.5 \\cdot ${v.x} = ${v.x / 2}$`,
        dice: v => (v.x === 60 ? 'De 60 se gastan 30 adentro y sobran 30: el pedido queda cubierto.' : v.x === 30 ? 'Producir solo el pedido no alcanza: la mitad se gasta adentro.' : 'Lo que sobra no es 30.') },
        '$x - 0.5x = 30$ da $x = 60$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Dos estaciones de patinetas: cada noche se reparten según $P$. Hoy hay 20 en la primera y 10 en la segunda. Arrastra cuántas amanecen en cada una.', {
        slots: [slot5(0), slot5(1)], fichas: ['12', '18', '20', '10', '15'], meta: ['12', '18'], alto: 140, fondo: fondo5 },
        '$P\\mathbf{x} = (0.5 \\cdot 20 + 0.2 \\cdot 10,\\ 0.5 \\cdot 20 + 0.8 \\cdot 10) = (12, 18)$: siguen siendo 30.')],
  ], 'Una red cabe en una matriz y Aᵏ cuenta caminos; una matriz de transición reparte y Px predice el paso siguiente.');
}
;
//#archivo js/explora-lin-14.js
// Álgebra Lineal · explicación de lin-14 «Determinante por cofactores» (spec 2026-12-07-curso-algebra-lineal). Intuición primero:
// el determinante 2 × 2 como área con signo, luego menores y cofactores, el desarrollo por una línea y los atajos (Sarrus y
// triangulares). Los ejemplos no son los de los ejercicios. Piezas locales con el mismo trazo del kit LK (aquí LK aún no está
// cargado en todas las pruebas).
{
  const sg = n => String(n).replace('-', '−');
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fl = (K, x1, y1, x2, y2, cls = 'la', et = '', dx = 8, dy = -6) => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a);
    const base = cls.split(' ').find(c => RELL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(a), by + s * Math.cos(a)], [bx + s * Math.sin(a), by - s * Math.cos(a)]], RELL[base])
      + (et ? K.t(x2 + dx, y2 + dy, et, `s ${base === 'lg' ? 'tg' : base === 'lo' ? 'to' : base === 'lf' ? 'tf' : 'ta'}`, 'start') : '');
  };
  // Matriz con corchetes: (x, y) arriba a la izquierda. `cls(i, j)` da la clase de cada entrada.
  const mat = (K, x, y, M, w = 26, h = 22, cls = () => 's') => {
    const W = w * M[0].length + 14, H = h * M.length + 8, c = (X, l) => K.pl([[X + 6 * l, y], [X, y], [X, y + H], [X + 6 * l, y + H]], 'lk-cb');
    return c(x, 1) + c(x + W, -1) + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), cls(i, j))).join('')).join('');
  };
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const par = (P, a, b) => [[P.X(0), P.Y(0)], [P.X(a[0]), P.Y(a[1])], [P.X(a[0] + b[0]), P.Y(a[1] + b[1])], [P.X(b[0]), P.Y(b[1])]];
  const d2 = (a, b) => a[0] * b[1] - a[1] * b[0];

  // 1 · el área con signo
  const P1 = caja(-1, 8, -1, 6, 30, 16, 26, 26), U1 = [4, 1], V1 = [2, 3];
  const area = (v, K) => {
    const V = [2, 3 - 2.5 * v.pl], O = [P1.X(0), P1.Y(0)], at = q => [P1.X(q[0]), P1.Y(q[1])], d = Math.round(d2(U1, V) * 2) / 2;
    let h = rej(K, P1) + K.f(v.ar, K.p(par(P1, U1, V), v.gi ? 'fhg' : 'fh'));
    h += fl(K, ...O, ...at(U1), 'lg', 'u') + fl(K, ...O, ...at(V), 'lo', 'v', -18, -4);
    h += K.f(v.ar, K.t(332, 18, `área = ${Math.abs(d)}`, 's ta', 'end'));
    h += K.f(v.gi, K.t(332, 36, `det[u v] = ${sg(d)}`, 's to', 'end') + K.t(332, 54, `det[v u] = ${sg(-d)}`, 's tf', 'end'));
    return h;
  };
  const P1b = caja(-4, 5, -3, 5, 30, 14, 30, 24);
  const busca = (v, K) => {
    const O = [P1b.X(0), P1b.Y(0)], W = [v.x, v.y], d = d2([2, 1], W);
    return rej(K, P1b) + K.p(par(P1b, [2, 1], W), d === 5 ? 'fhg' : 'fh') + fl(K, ...O, P1b.X(2), P1b.Y(1), 'lg', 'u') + fl(K, ...O, P1b.X(v.x), P1b.Y(v.y), 'la gr', 'v')
      + K.t(332, 14, `det = ${sg(d)}`, `s ${d === 5 ? 'to' : 'ta'}`, 'end');
  };

  // 2 · menores y cofactores
  const M2 = [[3, 1, 2], [1, 4, 0], [2, 5, 1]];
  const cof = (v, K) => {
    const tacha = (i, j) => v.cr && (i === 0 || j === 1);
    let h = K.t(8, 16, 'A', 's ta', 'start') + mat(K, 20, 24, M2, 30, 26, (i, j) => (tacha(i, j) ? (i === 0 && j === 1 ? 's to' : 's tm') : 's'));
    h += K.f(v.cr, K.l(24, 41, 128, 41, 'lf') + K.l(65, 28, 65, 110, 'lf'));
    h += K.f(v.me, K.t(150, 46, 'M₁₂ = det', 's', 'start') + mat(K, 220, 26, [[1, 0], [2, 1]], 24, 22) + K.t(300, 60, '= 1', 's to', 'start'));
    h += K.f(v.si, mat(K, 20, 130, [['+', '−', '+'], ['−', '+', '−'], ['+', '−', '+']], 30, 26, (i, j) => ((i + j) % 2 ? 's tf' : 's tg')) + K.t(150, 170, 'signo (−1)ⁱ⁺ʲ', 's', 'start'));
    h += K.f(v.co, K.t(150, 196, 'C₁₂ = −M₁₂ = −1', 's tf', 'start'));
    h += K.f(v.de, K.t(150, 222, 'det A = 12 − 1 − 6 = 5', 's ta', 'start'));
    return h;
  };
  const c23 = (v, K) => mat(K, 20, 24, M2, 30, 26, (i, j) => (i === 1 || j === 2 ? 's tm' : 's')) + K.l(24, 65, 128, 65, 'lf') + K.l(125, 28, 125, 110, 'lf')
    + K.t(150, 50, 'C₂₃ = (−1)²⁺³ · M₂₃', 's', 'start') + K.t(150, 76, `tu valor: ${sg(v.c)}`, `s ${v.c === -13 ? 'to' : 'ta'}`, 'start');

  // 3 · atajos
  const P3 = [[2, 1, 0], [1, 3, 1], [0, 2, 4]], T3 = [[2, 5, 1], [0, 3, 4], [0, 0, -1]];
  const atajo = (v, K) => {
    const w = 28, X = j => 26 + j * w, Y = i => 40 + i * 24;
    let h = K.t(8, 16, 'Sarrus: copia las dos primeras columnas', 's tm', 'start');
    for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) h += K.t(X(j), Y(i), sg(P3[i][j % 3]), j > 2 ? 's tm' : 's');
    h += K.l(X(2.5), 26, X(2.5), 94, 'ls d');
    for (let s = 0; s < 3; s++) h += K.f(v.ba, K.l(X(s) - 4, Y(0) - 8, X(s + 2) + 4, Y(2) - 2, 'lg')) + K.f(v.su, K.l(X(s) - 4, Y(2) - 2, X(s + 2) + 4, Y(0) - 8, 'lf'));
    h += K.f(v.ba, K.t(180, 36, 'bajan: 24 + 0 + 0 = 24', 's tg', 'start'));
    h += K.f(v.su, K.t(180, 58, 'suben: 0 + 4 + 4 = 8', 's tf', 'start'));
    h += K.f(v.su, K.t(180, 84, 'det = 24 − 8 = 16', 's ta', 'start'));
    h += K.f(v.tr, mat(K, 20, 120, T3, 30, 26, (i, j) => (i === j ? 's ta' : i > j ? 's tm' : 's')) + K.t(150, 150, 'triangular: ceros abajo', 's tm', 'start'));
    h += K.f(v.pr, K.t(150, 176, 'det = 2 · 3 · (−1) = −6', 's to', 'start'));
    return h;
  };
  const cero = (v, K) => {
    const N = [[2, 0, 1], [1, 3, 0], [4, 0, v.a]], d = 3 * (2 * v.a - 4);
    return mat(K, 20, 24, N, 30, 26, (i, j) => (j === 1 ? 's to' : 's')) + K.r(64, 26, 28, 84, 'fh', 4)
      + K.t(150, 46, 'columna 2: un solo término', 's to', 'start') + K.t(150, 72, `det = 3·(2·${sg(v.a)} − 4)`, 's', 'start') + K.t(150, 98, `= ${sg(d)}`, `s ${d === 6 ? 'to' : 'ta'}`, 'start');
  };

  // Problema: el sprite que se aplasta
  const PS = caja(-1, 9, -1, 10, 40, 14, 20, 20);
  const sprite = (v, K) => {
    const a = [2, 3], b = [v.t, 6], d = d2(a, b), O = [PS.X(0), PS.Y(0)];
    return rej(K, PS) + K.p(par(PS, [1, 0], [0, 1]), 'fhg') + K.p(par(PS, a, b), d ? 'fh' : 'fhg') + fl(K, ...O, PS.X(2), PS.Y(3), 'lg', 'T(e₁)') + fl(K, ...O, PS.X(v.t), PS.Y(6), 'lo', 'T(e₂)', -46, -4)
      + K.t(332, 18, `det T = ${sg(d)}`, `s ${d ? 'ta' : 'to'}`, 'end') + K.t(332, 36, d ? `área × ${Math.abs(d)}` : 'aplastado', 's tm', 'end');
  };

  xpLec('lin-14', [
    ['Un número con signo',
      xpMira('dibujo', 'El **determinante** de dos vectores mide el área del paralelogramo que forman, con un signo que dice hacia dónde gira.', { dib: area, v: { ar: 0, gi: 0, pl: 0 }, alto: 210 }, [
        ['Dos flechas, u = (4, 1) y v = (2, 3), salen del origen.', {}],
        ['Juntas arman un paralelogramo. Su área es 4·3 − 1·2 = 10.', { ar: 1 }, '$\\det\\begin{bmatrix} 4 & 2 \\\\ 1 & 3 \\end{bmatrix} = 4 \\cdot 3 - 2 \\cdot 1 = 10$'],
        ['Si cambias el orden, el área es la misma pero el giro va al revés: el signo cambia.', { gi: 1 }],
        ['Ahora baja la punta de v hasta que quede en la misma recta que u.', { pl: 1 }],
        ['El paralelogramo se aplasta y el determinante vale 0: los dos vectores son paralelos.', {}, '$4 \\cdot 0.5 - 1 \\cdot 2 = 0$'],
      ], 'En 2 × 2, $\\det = ad - bc$ es el área con signo del paralelogramo de las columnas; vale 0 si son paralelas.'),
      xpHaz('dibujo', 'Con $\\mathbf{u} = (2, 1)$, arrastra la punta de $\\mathbf{v}$ hasta que $\\det[\\mathbf{u}\\;\\mathbf{v}] = 5$.', { dib: busca, v: { x: 3, y: 0 }, alto: 220,
        manijas: [{ k: ['x', 'y'], min: [-4, -3], max: [5, 5], paso: 1, en: v => [P1b.X(v.x), P1b.Y(v.y)], de: (x, y) => [(x - 30) / 30 - 4, 5 - (y - 14) / 24] }],
        cumple: v => 2 * v.y - v.x === 5, sol: { x: 1, y: 3 }, lee: v => `$2 \\cdot ${v.y} - 1 \\cdot ${v.x} = ${2 * v.y - v.x}$`,
        dice: v => (2 * v.y - v.x === 5 ? 'Área 5 y el giro de u a v va en contra del reloj.' : 2 * v.y - v.x === -5 ? 'Área 5, pero con signo −: el giro va al revés.' : 'Todavía no: mira el área del paralelogramo.') },
        'Cualquier $\\mathbf{v}$ con $2v_2 - v_1 = 5$ sirve, como $(1, 3)$ o $(-1, 2)$: todos quedan en una recta paralela a $\\mathbf{u}$.')],
    ['Menores y cofactores',
      xpMira('dibujo', 'En $3 \\times 3$ el determinante se arma con determinantes $2 \\times 2$ más chicos: los **menores**.', { dib: cof, v: { cr: 0, me: 0, si: 0, co: 0, de: 0 }, alto: 236 }, [
        ['Para la entrada de la fila 1 y columna 2, tacha su fila y su columna.', { cr: 1 }],
        ['Lo que queda es una matriz 2 × 2. Su determinante es el menor M₁₂ = 1.', { me: 1 }, '$M_{12} = \\det\\begin{bmatrix} 1 & 0 \\\\ 2 & 1 \\end{bmatrix} = 1$'],
        ['Cada casilla lleva un signo, como un tablero de ajedrez que empieza en +.', { si: 1 }],
        ['El cofactor es el menor con su signo. En la casilla (1, 2) el signo es −.', { co: 1 }, '$C_{12} = (-1)^{1+2} M_{12} = -1$'],
        ['El determinante es cada entrada de la fila 1 por su cofactor, todo sumado.', { de: 1 }, '$3 \\cdot 4 + 1 \\cdot (-1) + 2 \\cdot (-3) = 5$'],
      ], 'El cofactor $C_{ij} = (-1)^{i+j} M_{ij}$; el determinante es la suma de entrada por cofactor a lo largo de una fila.'),
      xpHaz('dibujo', 'En la misma matriz, mueve el número hasta el **cofactor** $C_{23}$ (fila 2, columna 3).', { dib: c23, v: { c: 0 }, alto: 150,
        manijas: [{ k: 'c', min: -15, max: 15, paso: 1, et: 'C₂₃' }], metas: { c: -13 }, lee: v => `$C_{23} = ${v.c}$`,
        dice: v => (v.c === -13 ? 'Eso: el menor vale 13 y la casilla (2, 3) lleva signo −.' : v.c === 13 ? 'Ese es el menor; falta el signo de la casilla (2, 3).' : 'Calcula el 2 × 2 que queda sin la fila 2 ni la columna 3.') },
        '$M_{23} = \\det\\begin{bmatrix} 3 & 1 \\\\ 2 & 5 \\end{bmatrix} = 13$ y $(-1)^{2+3} = -1$: $C_{23} = -13$.')],
    ['Atajos que ahorran cuentas',
      xpMira('dibujo', 'Se puede desarrollar por **cualquier** fila o columna y da lo mismo. Hay atajos para no hacer de más.', { dib: atajo, v: { ba: 0, su: 0, tr: 0, pr: 0 }, alto: 200 }, [
        ['Conviene la fila o columna con más ceros: cada cero borra un término entero.', {}],
        ['En 3 × 3, Sarrus: copia dos columnas y multiplica las diagonales que bajan.', { ba: 1 }, '$2 \\cdot 3 \\cdot 4 + 1 \\cdot 1 \\cdot 0 + 0 \\cdot 1 \\cdot 2 = 24$'],
        ['Luego resta las que suben. Aquí queda 24 − 8 = 16. Solo sirve en 3 × 3.', { su: 1 }],
        ['Si debajo de la diagonal todo es cero, la matriz es triangular.', { tr: 1 }],
        ['Su determinante es el producto de la diagonal: desarrollando por la columna 1 sale solo.', { pr: 1 }, '$2 \\cdot 3 \\cdot (-1) = -6$'],
      ], 'Desarrolla por la línea con más ceros; en 3 × 3 sirve Sarrus y en una triangular basta multiplicar la diagonal.'),
      xpHaz('dibujo', 'La columna 2 tiene dos ceros. Desarrolla por ella y elige $a$ para que $\\det = 6$.', { dib: cero, v: { a: 0 }, alto: 150,
        manijas: [{ k: 'a', min: -3, max: 6, paso: 1, et: 'a' }], metas: { a: 3 }, lee: v => `$\\det = ${3 * (2 * v.a - 4)}$`,
        dice: v => (v.a === 3 ? 'Justo: 3 · (6 − 4) = 6.' : 'Por la columna 2 solo queda el 3 por su cofactor.') },
        'Por la columna 2 queda $3 \\cdot \\det\\begin{bmatrix} 2 & 1 \\\\ 4 & a \\end{bmatrix} = 3(2a - 4)$, que vale 6 con $a = 3$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un juego deforma cada sprite con $T = \\begin{bmatrix} 2 & t \\\\ 3 & 6 \\end{bmatrix}$. ¿Qué $t$ lo **aplasta** en una línea?', { dib: sprite, v: { t: 1 }, alto: 250,
        manijas: [{ k: 't', min: -1, max: 6, paso: 1, et: 't' }], metas: { t: 4 }, lee: v => `$\\det T = 12 - 3 \\cdot ${v.t} = ${12 - 3 * v.t}$`,
        dice: v => (v.t === 4 ? 'El cuadro quedó en una línea: det T = 0.' : 'Todavía tiene área: el determinante no es cero.') },
        '$\\det T = 2 \\cdot 6 - 3t = 12 - 3t$, que vale 0 con $t = 4$: las dos columnas quedan paralelas y el sprite pierde su área.')],
  ], 'El determinante es el área (o volumen) con signo; se calcula por cofactores a lo largo de la línea con más ceros.');
}
;
//#archivo js/explora-lin-15.js
// Álgebra Lineal · explicación de lin-15 «Propiedades del determinante» (spec 2026-12-07-curso-algebra-lineal). Intuición
// primero: cada operación de fila le hace algo visible al paralelogramo (voltear, estirar, cizallar sin cambiar el área); luego el
// escalar kA, el producto, la inversa y la transpuesta. Los ejemplos no son los de los ejercicios. Piezas locales con el mismo
// trazo del kit LK (aquí LK aún no está cargado en todas las pruebas).
{
  const sg = n => String(n).replace('-', '−');
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fl = (K, x1, y1, x2, y2, cls = 'la', et = '', dx = 8, dy = -6) => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a);
    const base = cls.split(' ').find(c => RELL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(a), by + s * Math.cos(a)], [bx + s * Math.sin(a), by - s * Math.cos(a)]], RELL[base])
      + (et ? K.t(x2 + dx, y2 + dy, et, `s ${base === 'lg' ? 'tg' : base === 'lo' ? 'to' : base === 'lf' ? 'tf' : 'ta'}`, 'start') : '');
  };
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const par = (P, a, b) => [[P.X(0), P.Y(0)], [P.X(a[0]), P.Y(a[1])], [P.X(a[0] + b[0]), P.Y(a[1] + b[1])], [P.X(b[0]), P.Y(b[1])]];
  const d2 = (a, b) => a[0] * b[1] - a[1] * b[0];
  const r1 = n => Math.round(n * 10) / 10;

  // 1 · las tres operaciones de fila
  const P1 = caja(-1, 9, -1, 7, 30, 14, 26, 24), U1 = [3, 1], V1 = [1, 2];
  const filas = (v, K) => {
    const k = 1 + v.es, V = [(V1[0] + 3 * v.ci) * k, (V1[1] + v.ci) * k], O = [P1.X(0), P1.Y(0)], d = r1(d2(U1, V)) * (v.sw > 0.5 ? -1 : 1);
    let h = rej(K, P1) + K.p(par(P1, U1, V), v.sw > 0.5 ? 'fho' : 'fh');
    h += fl(K, ...O, P1.X(U1[0]), P1.Y(U1[1]), 'lg', v.sw > 0.5 ? 'fila 2' : 'fila 1') + fl(K, ...O, P1.X(V[0]), P1.Y(V[1]), 'lo', v.sw > 0.5 ? 'fila 1' : 'fila 2', -40, -6);
    h += K.t(332, 18, `det = ${sg(d)}`, `s ${d === 5 ? 'ta' : 'to'}`, 'end');
    h += K.f(v.sw, K.t(332, 36, 'intercambiar: cambia el signo', 's tf', 'end'));
    h += K.f(v.es, K.t(332, 54, 'una fila × 2: área × 2', 's to', 'end'));
    h += K.f(v.ci, K.t(332, 72, 'sumar un múltiplo: igual', 's tg', 'end'));
    return h;
  };
  const P1b = caja(-9, 8, -2, 5, 16, 14, 18, 18);
  const cizalla = (v, K) => {
    const W = [1 + 3 * v.k, 2 + v.k], O = [P1b.X(0), P1b.Y(0)];
    return rej(K, P1b) + K.p(par(P1b, U1, W), W[1] === 0 ? 'fhg' : 'fh') + fl(K, ...O, P1b.X(3), P1b.Y(1), 'lg', 'u') + fl(K, ...O, P1b.X(W[0]), P1b.Y(W[1]), 'la gr', 'v + k·u', -20, -8)
      + K.t(332, 14, `área = ${d2(U1, W)}`, 's tg', 'end');
  };

  // 2 · el escalar kA
  const P2 = caja(0, 3, 0, 3, 30, 30, 40, 40);
  const pr3 = (x, y, z) => [210 + 34 * x + 18 * y, 150 - 34 * z - 12 * y];
  const cubo = (K, s, cls) => {
    const c = [[0, 0, 0], [s, 0, 0], [s, s, 0], [0, s, 0], [0, 0, s], [s, 0, s], [s, s, s], [0, s, s]].map(q => pr3(...q));
    return [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].map(([a, b]) => K.l(...c[a], ...c[b], cls)).join('');
  };
  const escala = (v, K) => {
    const s = 1 + v.do;
    let h = rej(K, P2) + K.p(par(P2, [s, 0], [0, s]), 'fh') + K.p(par(P2, [1, 0], [0, 1]), 'fhg');
    h += K.t(30, 18, `2 × 2: área × ${r1(s * s)}`, 's ta', 'start');
    h += K.f(v.tr, cubo(K, 1 + v.cu, 'la') + cubo(K, 1, 'lg') + K.t(332, 18, `3 × 3: volumen × ${r1((1 + v.cu) ** 3)}`, 's ta', 'end'));
    h += K.f(v.ne, K.t(332, 180, 'det(−A) = (−1)³ det A = −det A', 's tf', 'end'));
    return h;
  };
  const kA = (v, K) => {
    const s = Math.abs(v.k) / 2;
    return rej(K, P2) + K.p(par(P2, [s, 0], [0, s]), 'fh') + K.p(par(P2, [0.5, 0], [0, 0.5]), 'fhg')
      + K.t(332, 40, 'A es 2 × 2, det A = 3', 's', 'end') + K.t(332, 64, `det(kA) = ${v.k * v.k}·3 = ${3 * v.k * v.k}`, `s ${3 * v.k * v.k === 27 ? 'to' : 'ta'}`, 'end');
  };

  // 3 · producto, inversa y transpuesta
  const mini = (K, ox, a, b, et) => {
    const P = caja(-0.5, 3.5, -0.5, 4, ox, 30, 24, 24), O = [P.X(0), P.Y(0)];
    return rej(K, P) + K.p(par(P, a, b), 'fh') + fl(K, ...O, P.X(a[0]), P.Y(a[1]), 'lg') + fl(K, ...O, P.X(b[0]), P.Y(b[1]), 'lo') + K.t(ox + 48, 160, et, 's', 'middle');
  };
  const producto = (v, K) => {
    let h = mini(K, 6, [1, 0], [0, 1], 'área 1') + K.f(v.a, mini(K, 116, [2, 0], [0, 1], 'A: área 2')) + K.f(v.b, mini(K, 226, [2, 0], [1, 3], 'B·A: área 6'));
    h += K.f(v.a, K.t(108, 94, '→', 'tm', 'middle')) + K.f(v.b, K.t(218, 94, '→', 'tm', 'middle'));
    h += K.f(v.b, K.t(8, 186, 'det(BA) = 3 · 2 = 6', 's ta', 'start'));
    h += K.f(v.i, K.t(8, 204, 'det(A⁻¹) = 1/2', 's to', 'start'));
    h += K.f(v.t, K.t(332, 186, 'det Aᵀ = det A', 's tg', 'end'));
    h += K.f(v.s, K.t(332, 204, 'det(A + B): no se reparte', 's tf', 'end'));
    return h;
  };
  const prodB = (v, K) => {
    const d = 4 * v.b, bar = (x, n, et, cls) => K.r(x, 120 - Math.min(Math.abs(n), 24) * 4, 40, Math.min(Math.abs(n), 24) * 4, cls, 3) + K.t(x + 20, 140, et, 's', 'middle') + K.t(x + 20, 158, sg(n), 's tm', 'middle');
    return K.l(20, 120, 320, 120, 'lm') + bar(40, 4, 'det A', 'fa') + bar(150, v.b, 'det B', 'fo') + bar(260, d, 'det(AB)', d === -12 ? 'fg' : 'fF')
      + K.t(332, 14, `det(AB) = 4 · ${sg(v.b)} = ${sg(d)}`, `s ${d === -12 ? 'to' : 'ta'}`, 'end');
  };

  // Problema: tres pasadas por la misma máquina
  const copia = (v, K) => {
    const d = 2 * v.a, pasos = [1, d, d * d, d * d * d];
    let h = K.l(20, 160, 320, 160, 'lm');
    pasos.forEach((n, i) => {
      const hgt = Math.max(2, Math.min(130, n * 130 / 64));
      h += K.r(30 + i * 76, 160 - hgt, 44, hgt, i === 3 ? (n === 64 ? 'fg' : 'fa') : 'fh', 3) + K.t(52 + i * 76, 178, `× ${sg(n)}`, 's', 'middle')
        + K.t(52 + i * 76, 196, ['antes', '1 vez', '2 veces', '3 veces'][i], 's tm', 'middle');
    });
    return h + K.t(332, 18, `área final × ${sg(d * d * d)}`, `s ${d * d * d === 64 ? 'to' : 'ta'}`, 'end');
  };

  xpLec('lin-15', [
    ['Lo que hace cada operación',
      xpMira('dibujo', 'Las filas de una matriz $2 \\times 2$ son dos flechas, y $|\\det|$ es el área entre ellas. Mira qué le hace cada **operación de fila**.', { dib: filas, v: { sw: 0, es: 0, ci: 0 }, alto: 214 }, [
        ['Las filas (3, 1) y (1, 2) encierran un paralelogramo de área 5.', {}, '$3 \\cdot 2 - 1 \\cdot 1 = 5$'],
        ['Intercambiar las dos filas no mueve el dibujo, pero el giro va al revés: det = −5.', { sw: 1 }],
        ['Multiplicar una fila por 2 estira un lado: el área y el determinante se doblan.', { sw: 0, es: 1 }],
        ['Sumar a una fila un múltiplo de otra la desliza en paralelo: el área no cambia.', { es: 0, ci: 1 }, '$(1, 2) + 1 \\cdot (3, 1) = (4, 3)$'],
        ['Por eso al escalonar solo cuentan los intercambios y las filas que multiplicas.', {}],
      ], 'Intercambiar cambia el signo, multiplicar una fila por $k$ multiplica el det por $k$, y sumar un múltiplo de otra no lo cambia.'),
      xpHaz('dibujo', 'Súmale a $\\mathbf{v} = (1, 2)$ el múltiplo $k\\mathbf{u}$ de $\\mathbf{u} = (3, 1)$ que la deja **horizontal**. Mira el área.', { dib: cizalla, v: { k: 1 }, alto: 200,
        manijas: [{ k: 'k', min: -3, max: 2, paso: 1, et: 'k' }], metas: { k: -2 }, lee: v => `$\\mathbf{v} + ${v.k}\\mathbf{u} = (${1 + 3 * v.k}, ${2 + v.k})$`,
        dice: v => (v.k === -2 ? 'Quedó horizontal y el área sigue en 5.' : 'Todavía no está horizontal; el área no cambia con k.') },
        'Con $k = -2$ queda $(-5, 0)$. El área sigue en 5: así se hacen ceros sin cambiar el determinante.')],
    ['El escalar por toda la matriz',
      xpMira('dibujo', 'Multiplicar **toda** la matriz por $k$ no es lo mismo que multiplicar una fila.', { dib: escala, v: { do: 0, tr: 0, cu: 0, ne: 0 }, alto: 200 }, [
        ['Un cuadrado de área 1. Multiplicar la matriz por 2 estira las dos filas.', {}],
        ['Cada lado se dobla, así que el área se multiplica por 2 · 2 = 4.', { do: 1 }, '$\\det(2A) = 2^2 \\det A$'],
        ['En 3 × 3 son tres filas: un cubo de lado doble tiene volumen 8 veces mayor.', { tr: 1, cu: 1 }, '$\\det(2A) = 2^3 \\det A$'],
        ['En general, con n filas, det(kA) = kⁿ · det A.', {}],
        ['Con k = −1 en 3 × 3 sale (−1)³ = −1: el signo cambia.', { ne: 1 }],
      ], 'Si $A$ es $n \\times n$, $\\det(kA) = k^n \\det A$: el escalar sale una vez por cada fila.'),
      xpHaz('dibujo', '$A$ es $2 \\times 2$ con $\\det A = 3$. Elige $k$ para que $\\det(kA) = 27$.', { dib: kA, v: { k: 1 }, alto: 160,
        manijas: [{ k: 'k', min: -4, max: 4, paso: 1, et: 'k' }], cumple: v => 3 * v.k * v.k === 27, sol: { k: 3 }, lee: v => `$\\det(${v.k}A) = ${v.k}^2 \\cdot 3 = ${3 * v.k * v.k}$`,
        dice: v => (3 * v.k * v.k === 27 ? 'k² · 3 = 27: el área creció 9 veces.' : v.k === 9 ? 'Ese k sirve si fuera una sola fila.' : 'Recuerda: en 2 × 2 el escalar sale al cuadrado.') },
        '$k^2 \\cdot 3 = 27$ da $k^2 = 9$: $k = 3$ o $k = -3$.')],
    ['Producto, inversa y transpuesta',
      xpMira('dibujo', 'Aplicar una matriz y luego otra **multiplica** los factores de área.', { dib: producto, v: { a: 0, b: 0, i: 0, t: 0, s: 0 }, alto: 214 }, [
        ['Empieza con el cuadrado de área 1.', {}],
        ['A estira el ancho al doble: área 2. Así que det A = 2.', { a: 1 }],
        ['Después B, con det B = 3, triplica el área que le llegue: 2 · 3 = 6.', { b: 1 }, '$\\det(BA) = \\det B \\cdot \\det A = 6$'],
        ['La inversa deshace A, así que divide el área: det(A⁻¹) = 1/det A.', { i: 1 }],
        ['La transpuesta tiene el mismo determinante. Pero el de A + B no se reparte.', { t: 1, s: 1 }],
      ], '$\\det(AB) = \\det A \\det B$, $\\det(A^{-1}) = \\tfrac{1}{\\det A}$ y $\\det A^T = \\det A$; con la suma no hay regla.'),
      xpHaz('dibujo', 'Si $\\det A = 4$, elige $\\det B$ para que $\\det(AB) = -12$.', { dib: prodB, v: { b: 1 }, alto: 170,
        manijas: [{ k: 'b', min: -6, max: 6, paso: 1, et: 'det B' }], metas: { b: -3 }, lee: v => `$\\det(AB) = 4 \\cdot ${v.b} = ${4 * v.b}$`,
        dice: v => (v.b === -3 ? 'Eso: 4 · (−3) = −12.' : v.b === -16 ? 'No se resta: se multiplica.' : 'Los determinantes se multiplican.') },
        '$4 \\cdot \\det B = -12$ da $\\det B = -3$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una foto pasa **tres veces** por una máquina que la deforma con $A = \\begin{bmatrix} 2 & 1 \\\\ 0 & a \\end{bmatrix}$. Su área debe crecer 64 veces.', { dib: copia, v: { a: 1 }, alto: 210,
        manijas: [{ k: 'a', min: 1, max: 4, paso: 1, et: 'a' }], metas: { a: 2 }, lee: v => `$\\det(A^3) = (2 \\cdot ${v.a})^3 = ${(2 * v.a) ** 3}$`,
        dice: v => (v.a === 2 ? 'det A = 4 y 4³ = 64.' : 'Cada pasada multiplica el área por det A.') },
        '$\\det(A^3) = (\\det A)^3 = (2a)^3 = 64$ da $2a = 4$, así que $a = 2$.')],
  ], 'Las propiedades del determinante salen de mirar el área: voltear, estirar, deslizar y componer.');
}
;
//#archivo js/explora-lin-16.js
// Álgebra Lineal · explicación de lin-16 «Adjunta, regla de Cramer y volumen» (spec 2026-12-07-curso-algebra-lineal). Intuición
// primero: la adjunta como cofactores transpuestos, Cramer como cociente de áreas, y el determinante como área de triángulos y
// volumen de cajas. Los ejemplos no son los de los ejercicios. Piezas locales con el mismo trazo del kit LK (aquí LK aún no está
// cargado en todas las pruebas).
{
  const sg = n => String(n).replace('-', '−');
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fl = (K, x1, y1, x2, y2, cls = 'la', et = '', dx = 8, dy = -6) => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a);
    const base = cls.split(' ').find(c => RELL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(a), by + s * Math.cos(a)], [bx + s * Math.sin(a), by - s * Math.cos(a)]], RELL[base])
      + (et ? K.t(x2 + dx, y2 + dy, et, `s ${base === 'lg' ? 'tg' : base === 'lo' ? 'to' : base === 'lf' ? 'tf' : 'ta'}`, 'start') : '');
  };
  const mat = (K, x, y, M, w = 26, h = 22, cls = () => 's') => {
    const W = w * M[0].length + 14, H = h * M.length + 8, c = (X, l) => K.pl([[X + 6 * l, y], [X, y], [X, y + H], [X + 6 * l, y + H]], 'lk-cb');
    return c(x, 1) + c(x + W, -1) + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), cls(i, j))).join('')).join('');
  };
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const par = (P, a, b) => [[P.X(0), P.Y(0)], [P.X(a[0]), P.Y(a[1])], [P.X(a[0] + b[0]), P.Y(a[1] + b[1])], [P.X(b[0]), P.Y(b[1])]];
  const d2 = (a, b) => a[0] * b[1] - a[1] * b[0];

  // 1 · la adjunta
  const adj = (v, K) => {
    let h = K.t(8, 18, 'A', 's ta', 'start') + mat(K, 22, 26, [[4, 3], [2, 2]]) + K.t(100, 60, 'det A = 2', 's', 'start');
    h += K.f(v.c, K.t(8, 112, 'C', 's to', 'start') + mat(K, 22, 120, [[2, -2], [-3, 4]], 26, 22, (i, j) => ((i + j) % 2 ? 's tf' : 's')) + K.t(100, 150, 'cofactores', 's tm', 'start'));
    h += K.f(v.t, K.t(196, 18, 'adj A = Cᵀ', 's to', 'start') + mat(K, 210, 26, [[2, -3], [-2, 4]], 26, 22, (i, j) => (i !== j ? 's tf' : 's')));
    h += K.f(v.p, K.t(196, 112, 'A · adj A = 2I', 's ta', 'start'));
    h += K.f(v.i, K.t(196, 138, 'A⁻¹ = adj A / 2', 's tg', 'start') + mat(K, 210, 148, [['1', '−3/2'], ['−1', '2']], 40, 22));
    return h;
  };
  const inv = (v, K) => mat(K, 22, 26, [[5, 2], [7, 3]]) + K.t(100, 60, 'det = 1', 's', 'start')
    + K.t(8, 120, '(A⁻¹)₂₁ = (adj A)₂₁ / det = C₁₂ / 1', 's', 'start') + K.t(8, 146, `tu valor: ${sg(v.e)}`, `s ${v.e === -7 ? 'to' : 'ta'}`, 'start');

  // 2 · Cramer como cociente de áreas
  const P2 = caja(-1, 9, -1, 6, 40, 14, 26, 26), U2 = [3, 1], V2 = [1, 2], B2 = [7, 4];
  const cramer = (v, K) => {
    const O = [P2.X(0), P2.Y(0)], at = q => [P2.X(q[0]), P2.Y(q[1])];
    let h = rej(K, P2) + K.f(v.a, K.p(par(P2, U2, V2), 'fhg')) + K.f(v.b, K.p(par(P2, B2, V2), 'fh'));
    h += fl(K, ...O, ...at(U2), 'lg', 'u', 6, 14) + fl(K, ...O, ...at(V2), 'lo', 'v', -18, -4) + fl(K, ...O, ...at(B2), 'lf', 'b');
    h += K.f(v.x, fl(K, ...O, ...at([6, 2]), 'la d', '2u', 4, 16) + K.l(...at([6 - 2, 2 - 4]), ...at([6 + 1.5, 2 + 3]), 'lm d'));
    h += K.f(v.a, K.t(332, 18, 'área(u, v) = 5', 's tg', 'end')) + K.f(v.b, K.t(332, 36, 'área(b, v) = 10', 's tf', 'end'));
    h += K.f(v.x, K.t(332, 54, 'x = 10 / 5 = 2', 's ta', 'end')) + K.f(v.y, K.t(332, 72, 'y = det[u b] / 5 = 1', 's to', 'end'));
    return h;
  };
  const P2b = caja(-1, 7, -1, 8, 40, 14, 22, 22), U3 = [2, 1], V3 = [1, 2], B3 = [5, 7];
  const cramerY = (v, K) => {
    const O = [P2b.X(0), P2b.Y(0)], yv = [v.y * V3[0], v.y * V3[1]], a1 = d2(U3, yv), a2 = d2(U3, B3);
    return rej(K, P2b) + K.p(par(P2b, U3, B3), 'fhg') + (v.y ? K.p(par(P2b, U3, yv), 'fh') : '') + fl(K, ...O, P2b.X(2), P2b.Y(1), 'lg', 'u', 6, 14)
      + fl(K, ...O, P2b.X(B3[0]), P2b.Y(B3[1]), 'lf', 'b') + (v.y ? fl(K, ...O, P2b.X(yv[0]), P2b.Y(yv[1]), 'la', `${v.y}v`, -26, -4) : '')
      + K.t(332, 18, `área(u, ${v.y}v) = ${a1}`, `s ${a1 === a2 ? 'to' : 'ta'}`, 'end') + K.t(332, 36, `área(u, b) = ${a2}`, 's tf', 'end');
  };

  // 3 · triángulos y cajas
  const P3 = caja(-1, 6, -1, 5, 20, 14, 24, 24);
  const pr3 = (x, y, z) => [240 + 22 * x + 12 * y, 190 - 22 * z - 9 * y];
  const ladrillo = (K, a, b, c, cls) => {
    const S = (...q) => q.reduce((s, w) => s.map((e, i) => e + w[i]), [0, 0, 0]);
    const V = [[0, 0, 0], a, S(a, b), b, c, S(a, c), S(a, b, c), S(b, c)].map(q => pr3(...q));
    return [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].map(([i, j]) => K.l(...V[i], ...V[j], cls)).join('');
  };
  const volumen = (v, K) => {
    const O = [P3.X(0), P3.Y(0)], at = q => [P3.X(q[0]), P3.Y(q[1])], P = [4, 1], Q = [1, 3];
    let h = rej(K, P3) + K.f(v.pa, K.p(par(P3, P, Q), 'fh')) + K.p([O, at(P), at(Q)], 'fhg') + fl(K, ...O, ...at(P), 'lg', 'P', 4, 14) + fl(K, ...O, ...at(Q), 'lo', 'Q', -18, -4);
    h += K.f(v.pa, K.t(20, 196, 'paralelogramo: 4·3 − 1·1 = 11', 's tm', 'start')) + K.f(v.tr, K.t(20, 214, 'triángulo: 11 / 2 = 5.5', 's tg', 'start'));
    h += K.f(v.cj, ladrillo(K, [2, 0, 0], [1, 2, 0], [0, 1, 3], 'la') + K.t(332, 18, 'aristas como columnas', 's tm', 'end'));
    h += K.f(v.vo, K.t(332, 214, 'volumen = |2·2·3| = 12', 's ta', 'end'));
    return h;
  };
  const triC = (v, K) => {
    const O = [P3.X(0), P3.Y(0)], at = q => [P3.X(q[0]), P3.Y(q[1])], d = 3 * v.c - 1;
    return rej(K, P3) + K.l(...at([1, -1]), ...at([1, 5]), 'lm d') + K.p([O, at([3, 1]), at([1, v.c])], Math.abs(d) === 8 ? 'fhg' : 'fh')
      + fl(K, ...O, ...at([3, 1]), 'lg', 'B', 4, 14) + K.c(...at([1, v.c]), 5, 'fo') + K.t(P3.X(1) - 10, P3.Y(v.c) - 6, 'C', 's to', 'end')
      + K.t(332, 18, `área = |${sg(d)}| / 2`, `s ${Math.abs(d) === 8 ? 'to' : 'ta'}`, 'end');
  };

  // Problema: entradas de cine
  const PB = caja(0, 7, 0, 6, 30, 14, 34, 30);
  const entradas = (v, K) => {
    const seg = (f, cls) => { const pts = []; for (let x = 0; x <= 7; x += 0.25) { const y = f(x); if (y >= 0 && y <= 6) pts.push([PB.X(x), PB.Y(y)]); } return K.pl(pts, cls); };
    const ok = v.x === 4 && v.y === 3;
    return rej(K, PB) + seg(x => 11 - 2 * x, 'lg gr') + seg(x => (13 - x) / 3, 'lo gr') + K.c(PB.X(v.x), PB.Y(v.y), 6, ok ? 'fg' : 'fa')
      + K.t(PB.X(3.5) + 4, PB.Y(4), '2x + y = 11', 's tg', 'start') + K.t(PB.X(0.2), PB.Y(4.7) - 6, 'x + 3y = 13', 's to', 'start')
      + K.t(332, 214, ok ? 'cumple las dos' : `2x + y = ${2 * v.x + v.y},  x + 3y = ${v.x + 3 * v.y}`, `s ${ok ? 'to' : 'ta'}`, 'end');
  };

  xpLec('lin-16', [
    ['La adjunta',
      xpMira('dibujo', 'Con los cofactores se arma la inversa **sin eliminación**: es la idea de la **adjunta**.', { dib: adj, v: { c: 0, t: 0, p: 0, i: 0 }, alto: 210 }, [
        ['Esta matriz A tiene determinante 4·2 − 3·2 = 2.', {}],
        ['Calcula el cofactor de cada casilla: el menor con su signo de tablero.', { c: 1 }],
        ['Ahora transpón: las filas pasan a columnas. Eso es la adjunta.', { t: 1 }],
        ['Al multiplicar A por su adjunta sale det A en la diagonal y ceros fuera.', { p: 1 }, '$A \\operatorname{adj} A = (\\det A) I$'],
        ['Dividiendo entre det A queda la inversa.', { i: 1 }, '$A^{-1} = \\tfrac{1}{2}\\begin{bmatrix} 2 & -3 \\\\ -2 & 4 \\end{bmatrix}$'],
      ], 'La adjunta es la transpuesta de los cofactores y $A^{-1} = \\tfrac{1}{\\det A}\\operatorname{adj} A$ cuando $\\det A \\neq 0$.'),
      xpHaz('dibujo', 'Para $\\begin{bmatrix} 5 & 2 \\\\ 7 & 3 \\end{bmatrix}$, mueve el número hasta la entrada $(2, 1)$ de la **inversa**.', { dib: inv, v: { e: 0 }, alto: 160,
        manijas: [{ k: 'e', min: -9, max: 9, paso: 1, et: '(A⁻¹)₂₁' }], metas: { e: -7 }, lee: v => `$(A^{-1})_{21} = ${v.e}$`,
        dice: v => (v.e === -7 ? 'Eso: C₁₂ = −7 va al lugar (2, 1).' : v.e === -2 ? 'Ese es C₂₁: la adjunta está transpuesta.' : v.e === 7 ? 'Falta el signo de la casilla (1, 2).' : 'Busca el cofactor que la transposición lleva a ese lugar.') },
        'La entrada $(2, 1)$ de la adjunta es $C_{12} = -7$ y $\\det = 15 - 14 = 1$: $(A^{-1})_{21} = -7$.')],
    ['Cramer: un cociente de áreas',
      xpMira('dibujo', 'Para resolver $x\\mathbf{u} + y\\mathbf{v} = \\mathbf{b}$ basta comparar **áreas**.', { dib: cramer, v: { a: 0, b: 0, x: 0, y: 0 }, alto: 200 }, [
        ['Buscamos cuántas u y cuántas v forman b = (7, 4).', {}],
        ['El paralelogramo de u y v mide det[u v] = 5.', { a: 1 }],
        ['El de b y v mide det[b v] = 10.', { b: 1 }],
        ['Deslizar b por v no cambia esa área: b da lo mismo que 2u. Así x = 10/5 = 2.', { x: 1 }, '$x = \\tfrac{\\det[\\mathbf{b}\\;\\mathbf{v}]}{\\det[\\mathbf{u}\\;\\mathbf{v}]} = 2$'],
        ['Igual para y: se cambia la columna de v por b. Sale y = 1.', { y: 1 }, '$y = \\tfrac{\\det[\\mathbf{u}\\;\\mathbf{b}]}{5} = \\tfrac{5}{5} = 1$'],
      ], 'Cramer: cada incógnita es $\\det A_k / \\det A$, con la columna $k$ cambiada por $\\mathbf{b}$.'),
      xpHaz('dibujo', 'Con $\\mathbf{u} = (2, 1)$, $\\mathbf{v} = (1, 2)$ y $\\mathbf{b} = (5, 7)$, estira $\\mathbf{v}$ hasta que $(\\mathbf{u}, y\\mathbf{v})$ tenga el área de $(\\mathbf{u}, \\mathbf{b})$.', { dib: cramerY, v: { y: 0 }, alto: 230,
        manijas: [{ k: 'y', min: 0, max: 4, paso: 1, et: 'y' }], metas: { y: 3 }, lee: v => `$y = ${v.y}$: área $${3 * v.y}$ frente a $9$`,
        dice: v => (v.y === 3 ? 'Iguales: y = 9 / 3 = 3.' : 'Las dos áreas todavía no coinciden.') },
        '$\\det[\\mathbf{u}\\;\\mathbf{v}] = 3$ y $\\det[\\mathbf{u}\\;\\mathbf{b}] = 14 - 5 = 9$: $y = 3$. Y $x = \\tfrac{10 - 7}{3} = 1$.')],
    ['Triángulos y cajas',
      xpMira('dibujo', 'El determinante mide **áreas** en el plano y **volúmenes** en el espacio.', { dib: volumen, v: { pa: 0, tr: 0, cj: 0, vo: 0 }, alto: 226 }, [
        ['Un triángulo con un vértice en el origen y los otros en P = (4, 1) y Q = (1, 3).', {}],
        ['Con P y Q se arma un paralelogramo de área 11.', { pa: 1 }, '$\\det\\begin{bmatrix} 4 & 1 \\\\ 1 & 3 \\end{bmatrix} = 11$'],
        ['El triángulo es justo la mitad: 5.5.', { tr: 1 }],
        ['En el espacio, tres aristas forman una caja inclinada.', { cj: 1 }],
        ['Su volumen es el valor absoluto del determinante de las tres aristas.', { vo: 1 }, '$\\det\\begin{bmatrix} 2 & 1 & 0 \\\\ 0 & 2 & 1 \\\\ 0 & 0 & 3 \\end{bmatrix} = 12$'],
      ], 'Área del triángulo $= \\tfrac{1}{2}|\\det|$; volumen del paralelepípedo $= |\\det|$ de sus aristas.'),
      xpHaz('dibujo', 'El triángulo tiene vértices $(0, 0)$, $(3, 1)$ y $C = (1, c)$. Sube o baja $C$ hasta que el **área sea 4**.', { dib: triC, v: { c: 0 }, alto: 190,
        manijas: [{ k: 'c', min: -1, max: 5, paso: 1, en: v => [P3.X(1), P3.Y(v.c)], de: (x, y) => 5 - (y - 14) / 24 }], cumple: v => Math.abs(3 * v.c - 1) === 8, sol: { c: 3 },
        lee: v => `$\\tfrac{1}{2}|3 \\cdot ${v.c} - 1| = \\tfrac{${Math.abs(3 * v.c - 1)}}{2}$`,
        dice: v => (Math.abs(3 * v.c - 1) === 8 ? 'Área 4: el determinante vale 8.' : Math.abs(3 * v.c - 1) === 4 ? 'Ese |det| es 4, pero el triángulo es la mitad.' : 'Mira el determinante: el área es su mitad.') },
        '$\\det\\begin{bmatrix} 3 & 1 \\\\ 1 & c \\end{bmatrix} = 3c - 1$ y $\\tfrac{1}{2}|3c - 1| = 4$ da $c = 3$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un grupo paga 11 por 2 entradas de adulto y 1 de niño, y 13 por 1 de adulto y 3 de niño. Lleva el punto a los **precios** $(x, y)$.', { dib: entradas, v: { x: 1, y: 1 }, alto: 226,
        manijas: [{ k: ['x', 'y'], min: [0, 0], max: [7, 6], paso: 1, en: v => [PB.X(v.x), PB.Y(v.y)], de: (x, y) => [(x - 30) / 34, 6 - (y - 14) / 30] }],
        metas: { x: 4, y: 3 }, lee: v => `$2 \\cdot ${v.x} + ${v.y} = ${2 * v.x + v.y}$, $${v.x} + 3 \\cdot ${v.y} = ${v.x + 3 * v.y}$`,
        dice: v => (v.x === 4 && v.y === 3 ? 'Adulto 4 y niño 3: cumple las dos cuentas.' : 'El punto debe quedar en las dos rectas a la vez.') },
        '$\\det A = 5$, $\\det A_x = 33 - 13 = 20$ y $\\det A_y = 26 - 11 = 15$: adulto $x = 4$ y niño $y = 3$.')],
  ], 'Con el determinante se invierte (adjunta), se resuelve (Cramer) y se mide (áreas y volúmenes).');
}
;
//#archivo js/explora-lin-17.js
// Álgebra Lineal · explicación de lin-17 «Espacios vectoriales» (spec 2026-12-07-curso-algebra-lineal). Intuición primero: las
// reglas de las flechas, luego otros objetos que las cumplen (polinomios, matrices) y un conjunto que rompe una. Los ejemplos no
// son los de los ejercicios. Piezas locales con el mismo trazo del kit LK (aquí LK aún no está cargado en todas las pruebas).
{
  const sg = n => String(n).replace('-', '−');
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  // Flecha con punta llena del color de su trazo.
  const fl = (K, x1, y1, x2, y2, cls = 'la', et = '', dx = 8, dy = -6) => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a);
    const base = cls.split(' ').find(c => RELL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(a), by + s * Math.cos(a)], [bx + s * Math.sin(a), by - s * Math.cos(a)]], RELL[base])
      + (et ? K.t(x2 + dx, y2 + dy, et, `s ${base === 'lg' ? 'tg' : base === 'lo' ? 'to' : base === 'lf' ? 'tf' : 'ta'}`, 'start') : '');
  };
  // Matriz con corchetes: (x, y) arriba a la izquierda; columnas de w y filas de h.
  const mat = (K, x, y, M, w = 26, h = 22) => {
    const W = w * M[0].length + 14, H = h * M.length + 8, c = (X, l) => K.pl([[X + 6 * l, y], [X, y], [X, y + H], [X + 6 * l, y + H]], 'lk-cb');
    return c(x, 1) + c(x + W, -1) + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), 's')).join('')).join('');
  };
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const curva = (K, P, g, cls) => {
    let h = '', t = [];
    const fin = () => { if (t.length > 1) h += K.pl(t, cls); t = []; };
    for (let i = 0; i <= 60; i++) { const x = P.x0 + (P.x1 - P.x0) * i / 60, y = g(x); if (y >= P.y0 && y <= P.y1) t.push([P.X(x), P.Y(y)]); else fin(); }
    fin();
    return h;
  };

  // 1 · las reglas de las flechas
  const P1 = caja(-4, 9, -3, 7, 40, 20, 20, 20), U = [3, 1], V = [1, 2];
  const reglas = (v, K) => {
    const O = [P1.X(0), P1.Y(0)], at = q => [P1.X(q[0]), P1.Y(q[1])], S = [4, 3];
    let h = rej(K, P1) + fl(K, ...O, ...at(U), 'lg', 'u') + fl(K, ...O, ...at(V), 'lo', 'v', -18, -4);
    h += K.f(v.s, fl(K, ...at(U), ...at(S), 'lo d') + fl(K, ...O, ...at(S), 'la gr', 'u + v', 8, 4));
    h += K.f(v.c, fl(K, ...at(V), ...at(S), 'lg d') + K.t(332, 16, 'u + v = v + u', 's ta', 'end'));
    h += K.f(v.z, K.c(...O, 5, 'fk') + K.t(O[0] - 8, O[1] + 16, '0', 's', 'end') + K.t(332, 34, 'u + 0 = u', 's tm', 'end'));
    h += K.f(v.o, fl(K, ...O, ...at([-3, -1]), 'lf', '−u', -24, 14) + K.t(332, 52, 'u + (−u) = 0', 's tf', 'end'));
    h += K.f(v.k, fl(K, ...O, ...at([8, 6]), 'la', '2(u + v)', -60, -4) + K.t(332, 70, '2(u + v) = 2u + 2v', 's ta', 'end'));
    return h;
  };
  const P1b = caja(-5, 5, -4, 4, 30, 14, 28, 26);
  const opuesto = (v, K) => { const O = [P1b.X(0), P1b.Y(0)], s = [3 + v.x, -2 + v.y];
    return rej(K, P1b) + fl(K, ...O, P1b.X(3), P1b.Y(-2), 'lg', 'v') + fl(K, ...O, P1b.X(v.x), P1b.Y(v.y), 'la gr') + K.t(332, 14, `v + w = (${sg(s[0])}, ${sg(s[1])})`, `s ${s[0] || s[1] ? 'ta' : 'to'}`, 'end'); };

  // 2 · polinomios y matrices
  const P2 = caja(-2, 3, -3, 4, 22, 22, 40, 24);
  const pp = x => x * x - 2, qq = x => 1 - x;
  const otros = (v, K) => {
    let h = rej(K, P2) + curva(K, P2, pp, 'lg gr') + K.t(22, 14, 'p(x) = x² − 2', 's tg', 'start');
    h += K.f(v.q, curva(K, P2, qq, 'lo gr') + K.t(222, 14, 'q(x) = 1 − x', 's to', 'end'));
    h += K.f(v.s, curva(K, P2, x => pp(x) + qq(x), 'la gr') + K.t(22, 214, 'p + q = x² − x − 1', 's ta', 'start'));
    h += K.f(v.e, curva(K, P2, x => 2 * pp(x), 'lf d') + K.t(22, 230, '2p = 2x² − 4', 's tf', 'start'));
    h += K.f(v.m, mat(K, 252, 18, [[1, 2], [0, -1]], 24) + K.t(292, 90, '+', 'tm') + mat(K, 252, 96, [[3, -1], [2, 2]], 24) + K.t(292, 168, '=', 'tm') + mat(K, 252, 172, [[4, 1], [2, 1]], 24));
    return h;
  };
  const P2b = caja(-2, 3, -6, 8, 30, 14, 56, 12);
  const sinCuad = (v, K) => { const c = v.c, g = x => (2 + c) * x * x + x - 3 * c;
    return rej(K, P2b) + curva(K, P2b, x => 2 * x * x + x, 'lg') + curva(K, P2b, x => x * x - 3, 'lo') + curva(K, P2b, g, 'la gr')
      + K.t(332, 14, `p + c·q = ${sg(2 + c)}x² + x ${c > 0 ? '−' : '+'} ${Math.abs(3 * c)}`, 's ta', 'end'); };

  // 3 · operaciones raras y una regla que falla
  const NX = x => 30 + x * 28;
  const raro = (v, K) => {
    let h = K.t(8, 16, 'positivos: u ⊕ v = u·v,  k ⊙ u = uᵏ', 's ta', 'start') + K.l(NX(0), 64, NX(10.5), 64, 'lm');
    for (let k = 0; k <= 10; k++) h += K.l(NX(k), 60, NX(k), 68, 'lm') + K.t(NX(k), 84, `${k}`, 's tm');
    h += K.f(v.a, K.c(NX(2), 64, 4, 'fk') + K.c(NX(5), 64, 4, 'fk') + K.ar(NX(5), 44, NX(10), 44, 'lo') + K.t(NX(10), 36, '2 ⊕ 5 = 10', 's to', 'end'));
    h += K.f(v.b, K.c(NX(1), 64, 6, 'fo') + K.t(NX(1), 100, 'el cero', 's to'));
    const P = caja(-1, 5, -1, 3, 60, 120, 30, 26), O = [P.X(0), P.Y(0)];
    h += K.f(v.c, rej(K, P) + K.t(8, 116, 'ℝ²,  k ⊙ (a, b) = (ka, 0)', 's tg', 'start') + fl(K, ...O, P.X(3), P.Y(2), 'lg', 'v'));
    h += K.f(v.d, fl(K, ...O, P.X(3), P.Y(0), 'lf gr', '1 ⊙ v', 8, 14) + K.t(332, 170, '1 ⊙ v ≠ v', 's tf', 'end'));
    return h;
  };
  const NXb = x => 30 + x * 28;
  const eleva = (v, K) => {
    let h = K.t(8, 16, 'positivos: k ⊙ u = uᵏ', 's ta', 'start') + K.l(NXb(0), 70, NXb(10.5), 70, 'lm');
    for (let k = 0; k <= 10; k++) h += K.l(NXb(k), 66, NXb(k), 74, 'lm') + K.t(NXb(k), 92, `${k}`, 's tm');
    return h + K.c(NXb(2), 70, 4, 'fk') + K.t(NXb(2), 50, 'u = 2', 's tm');
  };

  // Problema: una foto de cuatro píxeles se oscurece
  const FOTO = [[2, 5], [0, 3]];
  const foto = (v, K) => {
    const R = FOTO.map(r => r.map(a => a - v.k)), mx = Math.max(...R.flat());
    let h = mat(K, 20, 30, FOTO) + K.t(100, 60, `− ${v.k}·`, 'tm') + mat(K, 128, 30, [[1, 1], [1, 1]]) + K.t(210, 60, '=', 'tm') + mat(K, 226, 30, R);
    R.flat().forEach((a, i) => { const x = 60 + i * 66; h += K.l(x - 20, 170, x + 20, 170, 'lm') + (a > 0 ? K.r(x - 10, 170 - a * 14, 20, a * 14, 'fa', 2) : a < 0 ? K.r(x - 10, 170, 20, -a * 14, 'ff', 2) : '') + K.t(x, 254, sg(a), 's'); });
    return h + K.t(332, 18, `el más claro: ${sg(mx)}`, `s ${mx === 2 ? 'to' : 'ta'}`, 'end');
  };

  xpLec('lin-17', [
    ['Las reglas del juego',
      xpMira('dibujo', 'Las flechas del plano se suman y se estiran siguiendo unas **reglas** que nunca fallan.', { dib: reglas, v: { s: 0, c: 0, z: 0, o: 0, k: 0 }, alto: 236 }, [
        ['Dos flechas, u y v. Ya sabes sumarlas: la cola de la segunda en la punta de la primera.', { s: 1 }, '$(3, 1) + (1, 2) = (4, 3)$'],
        ['Da igual el orden: u + v y v + u llegan al mismo punto. Es la primera regla.', { c: 1 }],
        ['El vector cero no mueve nada: u más cero sigue siendo u.', { z: 1 }],
        ['Cada vector tiene su opuesto, que lo devuelve al origen: u + (−u) = 0.', { o: 1 }],
        ['El escalar estira y reparte: 2(u + v) es lo mismo que 2u + 2v.', { k: 1 }, '$2(4, 3) = (6, 2) + (2, 4) = (8, 6)$'],
        ['Son diez reglas como estas. Todo conjunto donde se cumplan se llama espacio vectorial.', {}],
      ], 'Un espacio vectorial es un conjunto con suma y escalar que cumplen las diez reglas de las flechas.'),
      xpHaz('dibujo', 'Arrastra la punta de $\\mathbf{w}$ hasta el **opuesto** de $\\mathbf{v} = (3, -2)$: el que sumado a $\\mathbf{v}$ da el cero.', { dib: opuesto, v: { x: 1, y: 1 }, alto: 236,
        manijas: [{ k: ['x', 'y'], min: [-5, -4], max: [5, 4], paso: 1, en: v => [P1b.X(v.x), P1b.Y(v.y)], de: (x, y) => [(x - 30) / 28 - 5, 4 - (y - 14) / 26] }],
        metas: { x: -3, y: 2 }, lee: v => `$\\mathbf{v} + \\mathbf{w} = (${3 + v.x}, ${-2 + v.y})$`,
        dice: v => (v.x === -3 && v.y === 2 ? 'v + w = 0: w es el opuesto de v.' : 'v + w todavía no es el cero: vuelve hasta el origen.') },
        'El opuesto de $(3, -2)$ es $(-3, 2)$: apunta al lado contrario con el mismo largo.')],
    ['Otros vectores',
      xpMira('dibujo', 'Las reglas no son solo de flechas: **polinomios** y **matrices** también las cumplen.', { dib: otros, v: { q: 0, s: 0, e: 0, m: 0 }, alto: 240 }, [
        ['El polinomio p(x) = x² − 2 también es un vector. Se dibuja como una curva.', {}],
        ['Otro, q(x) = 1 − x. Sumarlos es sumar sus alturas en cada x.', { q: 1 }],
        ['La suma p + q = x² − x − 1 sale de sumar coeficiente con coeficiente.', { s: 1 }, '$(1, 0, -2) + (0, -1, 1) = (1, -1, -1)$'],
        ['Escalar también: 2p dobla todas las alturas, y sus coeficientes se doblan.', { e: 1 }, '$2(1, 0, -2) = (2, 0, -4)$'],
        ['Con las matrices pasa igual: se suman y se escalan casilla por casilla.', { m: 1 }],
        ['Por eso los polinomios P₂ y las matrices 2×2 son espacios vectoriales.', {}],
      ], 'Polinomios, matrices y funciones se suman y escalan con las mismas reglas: también son vectores.'),
      xpHaz('dibujo', 'Con $p = 2x^2 + x$ y $q = x^2 - 3$, elige $c$ para que $p + cq$ **no tenga** término en $x^2$.', { dib: sinCuad, v: { c: 1 }, alto: 236,
        manijas: [{ k: 'c', min: -4, max: 4, paso: 1, et: 'c' }], metas: { c: -2 },
        lee: v => `$p + (${v.c})q = ${2 + v.c}x^2 + x ${v.c > 0 ? '-' : '+'} ${Math.abs(3 * v.c)}$`,
        dice: v => (v.c === -2 ? 'El x² se canceló: queda una recta.' : 'Todavía queda término en x²: la curva sigue doblada.') },
        'El coeficiente de $x^2$ es $2 + c$, que vale cero con $c = -2$: queda $x + 6$.')],
    ['Cuando una regla falla',
      xpMira('dibujo', 'Las operaciones pueden ser **otras**. A veces las reglas se cumplen igual; a veces no.', { dib: raro, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 228 }, [
        ['En los positivos, «sumar» puede ser multiplicar: 2 ⊕ 5 = 10.', { a: 1 }],
        ['Ahí el cero es el 1, porque 5 ⊕ 1 = 5. El 0 de siempre ni está en el conjunto.', { b: 1 }],
        ['El escalar es elevar: 2 ⊙ 2 = 2² = 4. Con esas operaciones se cumplen las diez reglas.', {}, '$2 \\odot 2 = 2^2 = 4$'],
        ['Otro caso: ℝ² con k ⊙ (a, b) = (ka, 0). ¿Qué le hace el 1 a v = (3, 2)?', { c: 1 }],
        ['1 ⊙ v = (3, 0), que no es v. La regla 1·v = v falla: eso ya no es espacio.', { d: 1 }, '$1 \\odot (3, 2) = (3, 0) \\neq (3, 2)$'],
        ['Basta un contraejemplo, un solo vector, para que una regla falle.', {}],
      ], 'El cero de un espacio puede ser otro número; y un solo contraejemplo tumba una regla.'),
      xpHaz('dibujo', 'En los positivos con $u \\oplus v = uv$ y $k \\odot u = u^k$, arrastra el punto hasta $3 \\odot 2$.', { dib: eleva, v: { z: 6 }, alto: 120,
        manijas: [{ k: 'z', min: 1, max: 10, paso: 1, rot: () => '?', en: v => [NXb(v.z), 70], de: x => (x - 30) / 28 }],
        metas: { z: 8 }, lee: v => `$3 \\odot 2 = 2^3$; tu punto: $${v.z}$`,
        dice: v => (v.z === 8 ? 'Justo: 2³ = 8.' : v.z === 6 ? 'Eso sería 3 · 2: aquí el escalar eleva.' : 'Todavía no: el escalar 3 eleva al cubo.') },
        '$3 \\odot 2 = 2^3 = 8$: el escalar se vuelve exponente.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una foto de 2×2 píxeles se oscurece restando $k$ veces la máscara de unos. ¿Qué $k$ deja el píxel **más claro** en 2?', { dib: foto, v: { k: 0 }, alto: 260,
        manijas: [{ k: 'k', min: 0, max: 5, paso: 1, et: 'k' }], metas: { k: 3 },
        lee: v => `$A - ${v.k}M$: el más claro queda en $${5 - v.k}$`,
        dice: v => (v.k === 3 ? 'El píxel de 5 bajó a 2.' : v.k < 3 ? 'Todavía está muy claro: resta más.' : 'Te pasaste: quedó más oscuro que 2.') },
        'El más claro vale 5 y cada resta le quita 1: $5 - k = 2$ da $k = 3$. Restar la máscara es restar un vector de cuatro componentes.')],
  ], 'Todo lo que se suma y se escala con las diez reglas es un espacio vectorial: flechas, polinomios, matrices o señales.');
}
;
//#archivo js/explora-lin-18.js
// Álgebra Lineal · explicación de lin-18 «Subespacios» (spec 2026-12-07-curso-algebra-lineal). Intuición primero: un trozo del
// espacio del que no se escapa nadie al sumar ni al escalar; luego las tres pruebas, los planos de ℝ³ y la intersección. Los
// ejemplos no son los de los ejercicios. Piezas locales con el mismo trazo del kit LK.
{
  const sg = n => String(n).replace('-', '−');
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fl = (K, x1, y1, x2, y2, cls = 'la', et = '', dx = 8, dy = -6) => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a);
    const base = cls.split(' ').find(c => RELL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(a), by + s * Math.cos(a)], [bx + s * Math.sin(a), by - s * Math.cos(a)]], RELL[base])
      + (et ? K.t(x2 + dx, y2 + dy, et, `s ${base === 'lg' ? 'tg' : base === 'lo' ? 'to' : base === 'lf' ? 'tf' : 'ta'}`, 'start') : '');
  };
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const curva = (K, P, g, cls) => {
    let h = '', t = [];
    const fin = () => { if (t.length > 1) h += K.pl(t, cls); t = []; };
    for (let i = 0; i <= 60; i++) { const x = P.x0 + (P.x1 - P.x0) * i / 60, y = g(x); if (y >= P.y0 && y <= P.y1) t.push([P.X(x), P.Y(y)]); else fin(); }
    fin();
    return h;
  };
  // Cámara 3D como la de LK.p3.
  const p3 = (cx, cy, u, az = 35, el = 22) => {
    const a = az * Math.PI / 180, e = el * Math.PI / 180;
    return ([x, y, z]) => { const X = x * Math.cos(a) - y * Math.sin(a), Y = x * Math.sin(a) + y * Math.cos(a); return [cx + X * u, cy - (z * Math.cos(e) - Y * Math.sin(e)) * u]; };
  };
  const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const parche = (K, P, n, L, cls) => {
    const e = Math.abs(n[0]) <= Math.abs(n[1]) && Math.abs(n[0]) <= Math.abs(n[2]) ? [1, 0, 0] : Math.abs(n[1]) <= Math.abs(n[2]) ? [0, 1, 0] : [0, 0, 1];
    const u = cruz(n, e), v = cruz(n, u), nu = Math.hypot(...u), nv = Math.hypot(...v), q = (s, t) => P([0, 1, 2].map(i => s * u[i] * L / nu + t * v[i] * L / nv));
    return K.p([q(-1, -1), q(1, -1), q(1, 1), q(-1, 1)], cls);
  };
  const ejes = (K, P, L) => [[L, 0, 0, 'x'], [0, L, 0, 'y'], [0, 0, L, 'z']].map(([x, y, z, t]) => { const b = P([x, y, z]), a = P([0, 0, 0]); return K.l(a[0], a[1], b[0], b[1], 'lm') + K.t(b[0] + 6, b[1] + 4, t, 's tm', 'start'); }).join('');

  // 1 · una recta por el origen frente a otra que no pasa
  const P1 = caja(-6, 6, -4, 5, 26, 14, 24, 24);
  const recta = (v, K) => {
    const O = [P1.X(0), P1.Y(0)], at = q => [P1.X(q[0]), P1.Y(q[1])];
    let h = rej(K, P1) + curva(K, P1, x => x / 2, 'la gr') + fl(K, ...O, ...at([2, 1]), 'lg', 'u');
    h += K.f(v.a, fl(K, ...O, ...at([4, 2]), 'lg d', '2u', 2, 16) + fl(K, ...O, ...at([-2, -1]), 'lf', '−u', -28, 4));
    h += K.f(v.b, K.c(...at([-4, -2]), 4, 'fk') + K.c(...at([6, 3]), 4, 'fk') + K.t(P1.X(6) - 4, P1.Y(3) - 10, 'siguen en la recta', 's to', 'end'));
    h += K.f(v.c, curva(K, P1, x => x / 2 + 2, 'lf gr') + K.c(...at([-2, 1]), 4, 'fg') + K.c(...at([2, 3]), 4, 'fg') + K.c(...at([0, 4]), 6, 'ff') + K.t(P1.X(0) + 9, P1.Y(4) - 4, 'suma: (0, 4)', 's tf', 'start'));
    h += K.f(v.d, K.c(...O, 7, 'ff') + K.t(P1.X(0) + 10, P1.Y(0) + 18, 'falta el 0', 's tf', 'start'));
    return h;
  };
  const P1b = caja(-5, 5, -4, 4, 30, 12, 28, 24);
  const mueve = (v, K) => rej(K, P1b) + curva(K, P1b, x => -x + v.b, 'la gr') + K.c(P1b.X(0), P1b.Y(0), 5, v.b === 0 ? 'fo' : 'fk')
    + K.t(332, 12 + 14, `y = −x ${v.b < 0 ? '−' : '+'} ${Math.abs(v.b)}`, 's ta', 'end');

  // 2 · las tres pruebas en el semiplano y ≥ 0
  const P2 = caja(-5, 5, -3, 4, 26, 36, 24, 24);
  const pruebas = (v, K) => {
    const O = [P2.X(0), P2.Y(0)], at = q => [P2.X(q[0]), P2.Y(q[1])];
    let h = K.r(P2.X(-5), P2.Y(4), 240, 4 * 24, 'fa', 0) + rej(K, P2) + K.t(8, 16, 'W: el semiplano y ≥ 0', 's ta', 'start');
    const luz = (j, si, on) => K.f(on, K.c(250 + j * 30, 16, 8, si ? 'fo' : 'ff') + K.t(250 + j * 30, 40, ['0', '+', 'k'][j], 's tm'));
    h += luz(0, 1, v.z) + K.f(v.z, K.c(...O, 6, 'fo'));
    h += luz(1, 1, v.s) + K.f(v.s, fl(K, ...O, ...at([-3, 1]), 'lg') + fl(K, ...O, ...at([2, 2]), 'lg') + fl(K, ...O, ...at([-1, 3]), 'lo gr', 'suma'));
    h += luz(2, 0, v.k) + K.f(v.k, fl(K, ...O, ...at([3, 1]), 'lg', 'v') + fl(K, ...O, ...at([-3, -1]), 'lf gr', '−v', -26, 14));
    h += K.f(v.w, K.t(170, 214, 'una prueba falla: no es subespacio', 's tf'));
    return h;
  };
  const cruzEjes = K => { const P = caja(-4, 4, -2, 2, 60, 12, 28, 24); return rej(K, P) + K.l(P.X(-4), P.Y(0), P.X(4), P.Y(0), 'la gr') + K.l(P.X(0), P.Y(-2), P.X(0), P.Y(2), 'la gr')
    + K.t(8, 20, 'los dos ejes', 's ta', 'start') + ['¿0?', '¿suma?', '¿k·v?'].map((s, i) => K.t(48 + i * 98, 128, s, 's tm')).join(''); };

  // 3 · planos de ℝ³: intersección sí, unión no
  const C = p3(170, 112, 24);
  const N1 = [1, 1, -1], N2 = [1, -1, 0];
  const planos = (v, K) => {
    let h = ejes(K, C, 3.4);
    h += K.f(v.p, parche(K, C, N1, 2.6, 'fa') + K.t(8, 16, 'x + y − z = 0', 's ta', 'start'));
    h += K.f(v.q, parche(K, C, N2, 2.6, 'fg') + K.t(8, 34, 'x − y = 0', 's tg', 'start'));
    const d = cruz(N1, N2), k = 3 / Math.hypot(...d), a = C(d.map(x => -x * k)), b = C(d.map(x => x * k));
    h += K.f(v.r, K.l(a[0], a[1], b[0], b[1], 'lo gr') + K.t(332, 16, 'intersección: una recta', 's to', 'end'));
    const u = C([1, 0, 1]), w = C([1, 1, 0]), s = C([2, 1, 1]), O = C([0, 0, 0]);
    h += K.f(v.u, fl(K, ...O, ...u, 'la') + fl(K, ...O, ...w, 'lg') + fl(K, ...O, ...s, 'lf gr', 'u + v') + K.t(332, 34, 'la suma no está en ninguno', 's tf', 'end'));
    return h + K.c(...O, 4, 'fk');
  };
  const PQ = caja(-3, 2, -4, 5, 30, 14, 56, 20);
  const raiz = (v, K) => { const g = x => x * x + 2 * x + v.c;
    return rej(K, PQ) + K.c(PQ.X(-1), PQ.Y(0), 6, 'fk') + K.t(PQ.X(-1), PQ.Y(0) + 20, 'x = −1', 's tm') + curva(K, PQ, g, 'la gr')
      + K.t(332, 20, `q = x² + 2x ${v.c < 0 ? '−' : '+'} ${Math.abs(v.c)}`, 's ta', 'end'); };

  // Problema: caudales que se conservan
  const tubos = (v, K) => {
    const ok = 3 + 4 === v.z;
    return K.l(30, 70, 150, 110, 'la gr') + K.l(30, 160, 150, 110, 'lg gr') + K.l(150, 110, 300, 110, 'lo gr') + K.c(150, 110, 8, 'fk')
      + K.t(40, 60, 'x = 3 L/s', 's ta', 'start') + K.t(40, 182, 'y = 4 L/s', 's tg', 'start') + K.t(300, 98, `z = ${v.z} L/s`, 's to', 'end')
      + K.r(178, 101, Math.min(120, v.z * 12), 18, 'fo', 4) + K.t(170, 230, `entra ${3 + 4}, sale ${v.z}`, `s ${ok ? 'to' : 'tf'}`)
      + K.t(332, 16, 'x + y − z = 0', 's tm', 'end');
  };

  xpLec('lin-18', [
    ['Un espacio dentro de otro',
      xpMira('dibujo', 'Algunos trozos del plano son **cerrados**: ni sumando ni estirando se sale de ellos.', { dib: recta, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 236 }, [
        ['Dentro del plano vive la recta y = x/2. Toma un vector suyo, u = (2, 1).', {}],
        ['Estíralo: 2u y −u caen en la misma recta. Escalando no se sale.', { a: 1 }],
        ['Suma dos vectores de la recta y el resultado sigue en ella.', { b: 1 }, '$(-4, -2) + (6, 3) = (2, 1)$'],
        ['Por eso esa recta es un subespacio: un espacio vectorial dentro de otro.', {}],
        ['La recta y = x/2 + 2 no pasa por el origen. Dos de sus puntos suman algo fuera de ella.', { c: 1 }, '$(-2, 1) + (2, 3) = (0, 4)$'],
        ['Además le falta el cero. Esa recta no es subespacio.', { d: 1 }],
      ], 'Un subespacio es un trozo del espacio del que no se sale al sumar ni al escalar.'),
      xpHaz('dibujo', 'Desliza la recta $y = -x + b$ hasta que sea un **subespacio** del plano.', { dib: mueve, v: { b: 3 }, alto: 236,
        manijas: [{ k: 'b', min: -4, max: 4, paso: 1, et: 'b' }], metas: { b: 0 },
        lee: v => `$y = -x + (${v.b})$`, dice: v => (v.b === 0 ? 'Pasa por el origen: ahora sí es subespacio.' : 'No pasa por el origen: le falta el cero.') },
        'Con $b = 0$ la recta $y = -x$ pasa por el origen y es cerrada bajo suma y escalar.')],
    ['Las tres pruebas',
      xpMira('dibujo', 'No hace falta revisar las diez reglas: bastan **tres pruebas**.', { dib: pruebas, v: { z: 0, s: 0, k: 0, w: 0 }, alto: 226 }, [
        ['Para saber si W es subespacio se revisan tres cosas, en orden.', {}],
        ['Primera: ¿está el cero? El semiplano de arriba, y ≥ 0, sí lo tiene.', { z: 1 }],
        ['Segunda: ¿la suma de dos de W queda en W? Dos flechas hacia arriba suman hacia arriba.', { s: 1 }],
        ['Tercera: ¿k·v queda en W para todo k? Con k = −1 la flecha apunta hacia abajo.', { k: 1 }],
        ['Falló una prueba: el semiplano no es subespacio, aunque tenga el cero.', { w: 1 }],
      ], 'Cero, suma y escalar: si W pasa las tres, es subespacio; si falla una, no.'),
      xpHaz('fichas', 'W son los puntos de los **dos ejes** juntos. Pon «sí» o «no» bajo cada prueba: ¿la pasa?', {
        slots: [{ x: 48, y: 158, w: 70, h: 40 }, { x: 146, y: 158, w: 70, h: 40 }, { x: 244, y: 158, w: 70, h: 40 }],
        fichas: ['sí', 'sí', 'no', 'no'], meta: ['sí', 'no', 'sí'], alto: 206, fondo: cruzEjes },
        'El cero está y $k\\mathbf{v}$ sigue en su eje, pero $(1, 0) + (0, 1) = (1, 1)$ no está en ningún eje: falla la suma.')],
    ['Planos, matrices y polinomios',
      xpMira('dibujo', 'En $\\mathbb{R}^3$ los subespacios son rectas y planos **por el origen**.', { dib: planos, v: { p: 0, q: 0, r: 0, u: 0 }, alto: 226 }, [
        ['En ℝ³, el plano x + y − z = 0 pasa por el origen: es subespacio.', { p: 1 }],
        ['Otro plano por el origen, x − y = 0, también lo es.', { q: 1 }],
        ['Lo que tienen en común, su intersección, es una recta por el origen: otro subespacio.', { r: 1 }],
        ['La unión de los dos planos no: un vector de cada uno suma algo que no está en ninguno.', { u: 1 }, '$(1, 0, 1) + (1, 1, 0) = (2, 1, 1)$'],
        ['Con matrices y polinomios es igual: las simétricas, o los p con p(3) = 0, pasan las tres pruebas.', {}],
      ], 'Intersección de subespacios: subespacio. Unión: casi nunca, porque falla la suma.'),
      xpHaz('dibujo', 'En $P_2$, $W = \\{p : p(-1) = 0\\}$ es un subespacio. Elige $c$ para que $q = x^2 + 2x + c$ esté en $W$.', { dib: raiz, v: { c: -2 }, alto: 214,
        manijas: [{ k: 'c', min: -3, max: 4, paso: 1, et: 'c' }], metas: { c: 1 },
        lee: v => `$q(-1) = 1 - 2 + (${v.c}) = ${v.c - 1}$`, dice: v => (v.c === 1 ? 'q pasa por (−1, 0): está en W.' : 'q todavía no pasa por (−1, 0).') },
        '$q(-1) = 1 - 2 + c$, que es cero con $c = 1$: $q = (x + 1)^2$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'En un nudo de tuberías los caudales $(x, y, z)$ que se conservan cumplen $x + y - z = 0$ y forman un subespacio. Si $x = 3$ e $y = 4$, ¿cuánto vale $z$?', { dib: tubos, v: { z: 2 }, alto: 244,
        manijas: [{ k: 'z', min: 0, max: 10, paso: 1, et: 'z, lo que sale' }], metas: { z: 7 },
        lee: v => `$3 + 4 - ${v.z} = ${7 - v.z}$`, dice: v => (v.z === 7 ? 'Entra lo mismo que sale: el flujo se conserva.' : v.z < 7 ? 'Sale menos de lo que entra.' : 'Sale más de lo que entra.') },
        '$z = x + y = 7$. Sumar dos flujos que se conservan, o duplicar uno, da otro que se conserva: por eso es subespacio.')],
  ], 'Un subespacio contiene el cero y es cerrado bajo suma y escalar: rectas y planos por el origen, intersecciones, soluciones de Ax = 0.');
}
;
//#archivo js/explora-lin-19.js
// Álgebra Lineal · explicación de lin-19 «Espacio generado» (spec 2026-12-07-curso-algebra-lineal). Intuición primero: con dos
// flechas y sus pesos se llega a cualquier punto del plano; luego lo que generan uno, dos o tres vectores en ℝ³, la pregunta
// «¿está b en el generado?» con curvas, y una mezcla de alimentos. Los ejemplos no son los de los ejercicios. Piezas locales
// con el mismo trazo del kit LK.
{
  const sg = n => String(n).replace('-', '−');
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fl = (K, x1, y1, x2, y2, cls = 'la', et = '', dx = 8, dy = -6) => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a);
    const base = cls.split(' ').find(c => RELL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(a), by + s * Math.cos(a)], [bx + s * Math.sin(a), by - s * Math.cos(a)]], RELL[base])
      + (et ? K.t(x2 + dx, y2 + dy, et, `s ${base === 'lg' ? 'tg' : base === 'lo' ? 'to' : base === 'lf' ? 'tf' : 'ta'}`, 'start') : '');
  };
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const curva = (K, P, g, cls) => {
    let h = '', t = [];
    const fin = () => { if (t.length > 1) h += K.pl(t, cls); t = []; };
    for (let i = 0; i <= 60; i++) { const x = P.x0 + (P.x1 - P.x0) * i / 60, y = g(x); if (y >= P.y0 && y <= P.y1) t.push([P.X(x), P.Y(y)]); else fin(); }
    fin();
    return h;
  };
  // Cámara 3D como la de LK.p3.
  const p3 = (cx, cy, u, az = 35, el = 22) => {
    const a = az * Math.PI / 180, e = el * Math.PI / 180;
    return ([x, y, z]) => { const X = x * Math.cos(a) - y * Math.sin(a), Y = x * Math.sin(a) + y * Math.cos(a); return [cx + X * u, cy - (z * Math.cos(e) - Y * Math.sin(e)) * u]; };
  };
  const ejes = (K, P, L) => [[L, 0, 0, 'x'], [0, L, 0, 'y'], [0, 0, L, 'z']].map(([x, y, z, t]) => { const b = P([x, y, z]), a = P([0, 0, 0]); return K.l(a[0], a[1], b[0], b[1], 'lm') + K.t(b[0] + 6, b[1] + 4, t, 's tm', 'start'); }).join('');

  // 1 · dos flechas y sus pesos llegan a cualquier punto
  const U = [2, 1], V = [-1, 2];
  const P1 = caja(-4, 6, -2, 6, 30, 14, 28, 26);
  const at1 = q => [P1.X(q[0]), P1.Y(q[1])];
  const mezcla = (v, K) => {
    const O = at1([0, 0]);
    let h = rej(K, P1) + fl(K, ...O, ...at1(U), 'lg', 'u') + fl(K, ...O, ...at1(V), 'lo', 'v', -18, -6);
    h += K.f(v.a, fl(K, ...O, ...at1([4, 2]), 'lg gr', '2u', 4, 16));
    h += K.f(v.b, fl(K, ...at1([4, 2]), ...at1([3, 4]), 'lo gr') + K.c(...at1([3, 4]), 5, 'fk') + K.t(P1.X(3) + 9, P1.Y(4) - 6, '2u + v = (3, 4)', 's ta', 'start'));
    if (v.c) {
      let g = '';
      for (let i = -3; i <= 3; i++) {
        g += K.l(...at1([i * U[0] - 3 * V[0], i * U[1] - 3 * V[1]]), ...at1([i * U[0] + 3 * V[0], i * U[1] + 3 * V[1]]), 'lg');
        g += K.l(...at1([i * V[0] - 3 * U[0], i * V[1] - 3 * U[1]]), ...at1([i * V[0] + 3 * U[0], i * V[1] + 3 * U[1]]), 'lo');
      }
      h += `<g opacity="0.35">${g}</g>` + K.t(332, 230, 'las combinaciones cubren el plano', 's tm', 'end');
    }
    return h;
  };
  const A2 = [1, 1], B2 = [1, -1];
  const P1b = caja(-2, 6, -3, 4, 50, 10, 28, 18);
  const llega = (v, K) => {
    const at = q => [P1b.X(q[0]), P1b.Y(q[1])], O = at([0, 0]), m = [v.a * A2[0], v.a * A2[1]], f = [m[0] + v.b * B2[0], m[1] + v.b * B2[1]];
    return rej(K, P1b) + K.c(...at([4, 2]), 8, 'fo') + K.t(P1b.X(4) + 12, P1b.Y(2) + 4, 'meta', 's to', 'start')
      + fl(K, ...O, ...at(m), 'lg gr') + fl(K, ...at(m), ...at(f), 'lo gr') + K.c(...at(f), 4, 'fk')
      + K.t(8, 152, `${v.a}u + (${sg(v.b)})v = (${sg(f[0])}, ${sg(f[1])})`, 's ta', 'start');
  };

  // 2 · lo que generan uno, dos o tres vectores en ℝ³
  const C = p3(170, 120, 26);
  const gen3 = (v, K) => {
    const O = C([0, 0, 0]), a = [1, 0, 1], b = [0, 1, 1], c = [1, 1, 2], d = [0, 0, 2];
    let h = ejes(K, C, 3.2);
    h += K.f(v.r, K.l(...C(a.map(x => -2.4 * x)), ...C(a.map(x => 2.4 * x)), 'la gr') + K.t(8, 16, 'gen{a}: una recta', 's ta', 'start'));
    h += K.f(v.p, K.p([[-2, -2], [2, -2], [2, 2], [-2, 2]].map(([s, t]) => C(a.map((x, i) => s * x + t * b[i]))), 'fa') + K.t(8, 34, 'gen{a, b}: un plano', 's tg', 'start'));
    h += fl(K, ...O, ...C(a), 'la', 'a') + K.f(v.p, fl(K, ...O, ...C(b), 'lg', 'b'));
    h += K.f(v.c, fl(K, ...O, ...C(c), 'lo gr', 'a + b') + K.t(332, 16, 'c = a + b no agrega nada', 's to', 'end'));
    h += K.f(v.d, fl(K, ...O, ...C(d), 'lf gr', 'd', 8, 2) + K.t(332, 34, 'd sale del plano: todo ℝ³', 's tf', 'end'));
    return h + K.c(...O, 4, 'fk');
  };
  const tresFilas = K => [['(2, 0, 0), (0, 3, 0)', 34], ['(1, −1, 2), (−3, 3, −6)', 104], ['(1, 0, 0), (0, 1, 0), (0, 0, 1)', 174]]
    .map(([t, y]) => K.t(8, y, t, 's', 'start') + K.l(8, y + 34, 332, y + 34, 'ls')).join('');

  // 3 · ¿está b en el generado? con curvas
  const PC = caja(-2, 2, -4, 8, 40, 14, 66, 15);
  const curvas = (v, K) => {
    let h = rej(K, PC) + curva(K, PC, x => 1 + x, 'lg') + curva(K, PC, x => x * x, 'lo')
      + K.t(8, 16, 'g₁ = 1 + x', 's tg', 'start') + K.t(332, 16, 'g₂ = x²', 's to', 'end');
    h += K.f(v.b, curva(K, PC, x => 2 + 2 * x - x * x, 'la gr') + K.t(8, 214, 'b = 2 + 2x − x²', 's ta', 'start'));
    h += K.f(v.m, curva(K, PC, x => 2 * (1 + x) - x * x, 'lf d') + K.t(332, 214, '2g₁ − g₂ = b ✓', 's to', 'end'));
    h += K.f(v.n, curva(K, PC, x => 2 + 3 * x, 'lf gr') + K.t(8, 232, 'c = 2 + 3x: pide 2 y 3 al mismo peso ✗', 's tf', 'start'));
    return h;
  };
  const P3b = caja(-1, 8, -2, 5, 30, 14, 32, 24);
  const enRecta = (v, K) => {
    const at = q => [P3b.X(q[0]), P3b.Y(q[1])], O = at([0, 0]), ok = v.t === 3;
    return rej(K, P3b) + K.l(...at([-1, -0.5]), ...at([8, 4]), 'la gr') + fl(K, ...O, ...at([2, 1]), 'lg', 'u', 2, 16)
      + K.c(...at([6, v.t]), 6, ok ? 'fo' : 'ff') + K.t(P3b.X(6) + 10, P3b.Y(v.t) + 4, `b = (6, ${sg(v.t)})`, `s ${ok ? 'to' : 'tf'}`, 'start')
      + K.t(8, 198, 'gen{u}: la recta de u', 's ta', 'start');
  };

  // Problema: dos alimentos y una dieta
  const dieta = (v, K) => {
    const pro = 2 * v.a + v.b, car = v.a + 3 * v.b, bar = (y, val, meta, cls, et) => K.t(8, y + 14, et, 's tm', 'start') + K.r(110, y, Math.min(200, val * 20), 20, cls, 4)
      + K.l(110 + meta * 20, y - 6, 110 + meta * 20, y + 26, 'lf gr') + K.t(110 + meta * 20, y - 10, `meta ${meta}`, 's tf') + K.t(332, y + 14, `${val}`, `s ${val === meta ? 'to' : 'tm'}`, 'end');
    return K.t(8, 18, 'A = (2, 1) por porción', 's tg', 'start') + K.t(332, 18, 'B = (1, 3) por porción', 's to', 'end')
      + bar(58, pro, 7, 'fg', 'proteína') + bar(118, car, 6, 'fo', 'energía');
  };

  xpLec('lin-19', [
    ['Mezclar vectores',
      xpMira('dibujo', 'Con dos flechas y un peso para cada una se llega a muchos puntos: eso es una **combinación lineal**.', { dib: mezcla, v: { a: 0, b: 0, c: 0 }, alto: 236 }, [
        ['Tienes dos flechas, u = (2, 1) y v = (−1, 2).', {}],
        ['Estira u con peso 2: llegas a 2u = (4, 2).', { a: 1 }],
        ['Desde ahí avanza un v: el punto es 2u + v = (3, 4).', { b: 1 }, '$2(2, 1) + (-1, 2) = (3, 4)$'],
        ['Cambiando los dos pesos llegas a cualquier punto del plano.', { c: 1 }],
      ], 'Una combinación lineal estira cada vector con su peso y suma los resultados.'),
      xpHaz('dibujo', 'Con $\\mathbf{u} = (1, 1)$ y $\\mathbf{v} = (1, -1)$, elige los pesos $a$ y $b$ para llegar a la meta $(4, 2)$.', { dib: llega, v: { a: 1, b: 2 }, alto: 236,
        manijas: [{ k: 'a', min: -2, max: 5, paso: 1, et: 'a, el peso de u' }, { k: 'b', min: -3, max: 3, paso: 1, et: 'b, el peso de v' }], metas: { a: 3, b: 1 },
        lee: v => `$${v.a}(1, 1) + (${v.b})(1, -1) = (${v.a + v.b}, ${v.a - v.b})$`,
        dice: v => (v.a === 3 && v.b === 1 ? 'Llegaste: 3u + v = (4, 2).' : 'Todavía no: compara cada componente con la meta.') },
        'Se necesita $a + b = 4$ y $a - b = 2$: sumando, $a = 3$, y entonces $b = 1$.')],
    ['El generado',
      xpMira('dibujo', 'Todas las combinaciones de unos vectores forman su **espacio generado**.', { dib: gen3, v: { r: 0, p: 0, c: 0, d: 0 }, alto: 226 }, [
        ['Un solo vector a: sus múltiplos llenan una recta por el origen.', { r: 1 }],
        ['Con b, que no es paralelo a a, las combinaciones llenan un plano.', { p: 1 }],
        ['Un tercero que ya está en el plano no agrega nada nuevo.', { c: 1 }, '$\\mathbf{c} = \\mathbf{a} + \\mathbf{b}$'],
        ['Uno que se sale del plano completa todo el espacio.', { d: 1 }],
        ['El generado siempre tiene el cero y es cerrado: es un subespacio.', {}],
      ], 'gen{v₁, …, vₖ} es el conjunto de todas sus combinaciones; siempre es un subespacio.'),
      xpHaz('fichas', 'Arrastra lo que genera cada grupo de vectores de $\\mathbb{R}^3$. Sobra una ficha.', {
        slots: [{ x: 280, y: 30, w: 100, h: 40 }, { x: 280, y: 100, w: 100, h: 40 }, { x: 280, y: 170, w: 100, h: 40 }],
        fichas: ['una recta', 'un plano', 'todo ℝ³', 'solo el 0'], meta: ['un plano', 'una recta', 'todo ℝ³'], alto: 214, fondo: tresFilas },
        'Dos no paralelos: un plano. Uno $-3$ veces el otro: una recta. Los tres ejes: todo $\\mathbb{R}^3$.')],
    ['¿Está b en el generado?',
      xpMira('dibujo', 'Preguntar si $\\mathbf{b}$ está en el generado es buscar pesos que lo armen: un **sistema** de ecuaciones.', { dib: curvas, v: { b: 0, m: 0, n: 0 }, alto: 240 }, [
        ['Dos polinomios, g₁ = 1 + x y g₂ = x², son vectores de P₂.', {}],
        ['¿Está b = 2 + 2x − x² en su generado? Hay que hallar los pesos.', { b: 1 }],
        ['El x² solo viene de g₂: su peso es −1. El término 2 solo de g₁: su peso es 2.', { b: 1, m: 1 }, '$2g_1 - g_2 = 2 + 2x - x^2$'],
        ['El polinomio 2 + 3x pediría a g₁ dos pesos distintos: no está en el generado.', { b: 1, m: 1, n: 1 }],
      ], 'b está en el generado si el sistema de pesos tiene solución; si no la tiene, b se queda afuera.'),
      xpHaz('dibujo', 'El generado de $\\mathbf{u} = (2, 1)$ es una recta. Mueve $t$ para que $\\mathbf{b} = (6, t)$ esté en $\\operatorname{gen}\\{\\mathbf{u}\\}$.', { dib: enRecta, v: { t: -1 }, alto: 236,
        manijas: [{ k: 't', min: -2, max: 5, paso: 1, et: 't, la segunda componente' }], metas: { t: 3 },
        lee: v => `$\\mathbf{b} = (6, ${v.t})$`,
        dice: v => (v.t === 3 ? 'b = 3u: está en la recta.' : 'b no es un múltiplo de u: se sale de la recta.') },
        'Para llegar a la primera componente hace falta el peso $3$: $3\\mathbf{u} = (6, 3)$, así que $t = 3$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una porción de A da 2 de proteína y 1 de energía; una de B, 1 y 3. ¿Cuántas porciones de cada uno dan exactamente $(7, 6)$?', { dib: dieta, v: { a: 1, b: 0 }, alto: 236,
        manijas: [{ k: 'a', min: 0, max: 6, paso: 1, et: 'porciones de A' }, { k: 'b', min: 0, max: 6, paso: 1, et: 'porciones de B' }], metas: { a: 3, b: 1 },
        lee: v => `$${v.a}(2, 1) + ${v.b}(1, 3) = (${2 * v.a + v.b}, ${v.a + 3 * v.b})$`,
        dice: v => (v.a === 3 && v.b === 1 ? 'La dieta es una combinación exacta de A y B.' : 'Ajusta las porciones hasta que las dos barras toquen su meta.') },
        '$2a + b = 7$ y $a + 3b = 6$ dan $a = 3$, $b = 1$: el vector $(7, 6)$ está en el generado de $(2, 1)$ y $(1, 3)$.')],
  ], 'El generado de unos vectores son todas sus combinaciones; b está en él si el sistema de pesos tiene solución.');
}
;
//#archivo js/explora-lin-20.js
// Álgebra Lineal · explicación de lin-20 «Independencia lineal» (spec 2026-12-07-curso-algebra-lineal). Intuición primero:
// un vector sobra si su dirección ya estaba; luego la prueba del cero, el determinante como área que se aplana y unos paquetes
// de una tienda. Los ejemplos no son los de los ejercicios. Piezas locales con el mismo trazo del kit LK.
{
  const sg = n => String(n).replace('-', '−');
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fl = (K, x1, y1, x2, y2, cls = 'la', et = '', dx = 8, dy = -6) => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a);
    const base = cls.split(' ').find(c => RELL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(a), by + s * Math.cos(a)], [bx + s * Math.sin(a), by - s * Math.cos(a)]], RELL[base])
      + (et ? K.t(x2 + dx, y2 + dy, et, `s ${base === 'lg' ? 'tg' : base === 'lo' ? 'to' : base === 'lf' ? 'tf' : 'ta'}`, 'start') : '');
  };
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const p3 = (cx, cy, u, az = 35, el = 22) => {
    const a = az * Math.PI / 180, e = el * Math.PI / 180;
    return ([x, y, z]) => { const X = x * Math.cos(a) - y * Math.sin(a), Y = x * Math.sin(a) + y * Math.cos(a); return [cx + X * u, cy - (z * Math.cos(e) - Y * Math.sin(e)) * u]; };
  };
  const ejes = (K, P, L) => [[L, 0, 0, 'x'], [0, L, 0, 'y'], [0, 0, L, 'z']].map(([x, y, z, t]) => { const b = P([x, y, z]), a = P([0, 0, 0]); return K.l(a[0], a[1], b[0], b[1], 'lm') + K.t(b[0] + 6, b[1] + 4, t, 's tm', 'start'); }).join('');

  // 1 · un vector sobra cuando su dirección ya estaba
  const P1 = caja(-2, 6, -2, 6, 50, 14, 28, 26);
  const at1 = q => [P1.X(q[0]), P1.Y(q[1])];
  const sobra = (v, K) => {
    const O = at1([0, 0]);
    let h = rej(K, P1) + fl(K, ...O, ...at1([1, 2]), 'lg', 'u', 6, -4) + K.f(v.v, fl(K, ...O, ...at1([3, 1]), 'lo', 'v', 6, 4));
    h += K.f(v.v, K.t(332, 16, 'u y v: dos direcciones', 's to', 'end'));
    h += K.f(v.w, fl(K, ...O, ...at1([2, 4]), 'lf gr', 'w = 2u', 6, -2) + K.t(332, 34, 'w ya estaba en la recta de u', 's tf', 'end'));
    h += K.f(v.c, fl(K, ...at1([2, 4]), ...at1([0, 0]), 'lf d') + K.t(8, 232, '2u − w = 0, con pesos que no son cero', 's tf', 'start'));
    return h;
  };
  const U2 = [2, 1], V2 = [-1, 1], W2 = [-1, -5];
  const P1b = caja(-3, 6, -1, 5, 40, 10, 28, 22);
  const cierra = (v, K) => {
    const at = q => [P1b.X(Math.max(-3, Math.min(6, q[0]))), P1b.Y(Math.max(-1, Math.min(5, q[1])))];
    const A = [v.a * U2[0], v.a * U2[1]], B = [A[0] + v.b * V2[0], A[1] + v.b * V2[1]], E = [B[0] + W2[0], B[1] + W2[1]];
    return rej(K, P1b) + fl(K, ...at([0, 0]), ...at(A), 'lg gr') + fl(K, ...at(A), ...at(B), 'lo gr') + fl(K, ...at(B), ...at(E), 'lf gr', 'w')
      + K.c(...at([0, 0]), 5, 'fk') + K.t(8, 162, `termina en (${sg(E[0])}, ${sg(E[1])})`, 's ta', 'start');
  };

  // 2 · la prueba del cero en ℝ³
  const C = p3(170, 126, 30);
  const prueba = (v, K) => {
    const O = C([0, 0, 0]), a = [1, 0, 0], b = [0, 1, 1];
    let h = ejes(K, C, 2.8) + K.p([[-1.6, -1.6], [1.6, -1.6], [1.6, 1.6], [-1.6, 1.6]].map(([s, t]) => C(a.map((x, i) => s * x + t * b[i]))), 'fa')
      + fl(K, ...O, ...C(a), 'lg', 'a') + fl(K, ...O, ...C(b), 'lg', 'b');
    h += K.f(v.c, fl(K, ...O, ...C([1, 1, 2]), 'lo gr', 'c') + K.t(332, 16, 'c sale del plano', 's to', 'end'));
    h += K.f(v.s, K.t(332, 34, 'solo 0a + 0b + 0c = 0', 's to', 'end'));
    h += K.f(v.d, fl(K, ...O, ...C([1, 2, 2]), 'lf gr', 'd', 8, 10) + K.t(8, 16, 'd = a + 2b, dentro del plano', 's tf', 'start'));
    h += K.f(v.e, K.t(8, 34, 'a + 2b − d = 0: dependientes', 's tf', 'start'));
    return h + K.c(...O, 4, 'fk');
  };
  const filas = K => [['(1, 0), (0, 2)', 34], ['(3, 6), (1, 2)', 104], ['(1, 0, 0), (0, 0, 0)', 174]]
    .map(([t, y]) => K.t(8, y, t, 's', 'start') + K.l(8, y + 34, 332, y + 34, 'ls')).join('');

  // 3 · el determinante como área que se aplana
  const P3 = caja(-1, 7, -1, 4, 40, 14, 32, 26);
  const area = (v, K) => {
    const at = q => [P3.X(q[0]), P3.Y(q[1])], u = [2, 1], w = [v.k, 2], O = at([0, 0]), kr = Math.round(v.k), d = 4 - kr;
    return rej(K, P3) + K.p([O, at(u), at([u[0] + w[0], u[1] + w[1]]), at(w)], 'fa') + fl(K, ...O, ...at(u), 'lg', 'u', 6, 10) + fl(K, ...O, ...at(w), 'lo', 'v')
      + K.t(332, 16, `det = 2·2 − 1·${sg(kr)} = ${sg(d)}`, `s ${d ? 'ta' : 'tf'}`, 'end') + K.t(8, 182, d ? 'área ≠ 0: independientes' : 'área 0: dependientes', `s ${d ? 'to' : 'tf'}`, 'start');
  };

  // Problema: paquetes de una tienda
  const paquetes = (v, K) => {
    const fila = (y, et, na, nb, meta) => {
      let h = K.t(8, y + 14, et, 's tm', 'start'), x = 92;
      for (let i = 0; i < meta; i++) h += K.r(92 + i * 26, y, 22, 20, 'fa', 3);
      for (let i = 0; i < na && x < 320; i++, x += 26) h += K.r(x + 3, y + 3, 16, 14, 'fg', 2);
      for (let i = 0; i < nb && x < 320; i++, x += 26) h += K.r(x + 3, y + 3, 16, 14, 'fo', 2);
      return h + K.t(332, y + 34, `${na + nb} de ${meta}`, `s ${na + nb === meta ? 'to' : 'tm'}`, 'end');
    };
    return K.t(8, 16, 'A = (2, 1)', 's tg', 'start') + K.t(170, 16, 'B = (1, 3)', 's to') + K.t(332, 16, 'C = (4, 7)', 's ta', 'end')
      + fila(40, 'cuadernos', 2 * v.a, v.b, 4) + fila(94, 'lápices', v.a, 3 * v.b, 7);
  };

  xpLec('lin-20', [
    ['Nadie sobra',
      xpMira('dibujo', 'Un vector **sobra** cuando su dirección ya la daban los otros.', { dib: sobra, v: { v: 0, w: 0, c: 0 }, alto: 238 }, [
        ['Empieza con u = (1, 2): una dirección.', {}],
        ['v = (3, 1) apunta a otro lado: aporta una dirección nueva.', { v: 1 }],
        ['w = (2, 4) es 2u: ya estaba en la recta de u, no aporta nada.', { v: 1, w: 1 }],
        ['Por eso hay pesos que no son todos cero y dan el vector cero.', { v: 1, w: 1, c: 1 }, '$2\\mathbf{u} + 0\\mathbf{v} - \\mathbf{w} = \\mathbf{0}$'],
        ['Un conjunto donde nadie sobra se llama linealmente independiente.', { v: 1 }],
      ], 'Independientes: ningún vector es combinación de los otros. Dependientes: alguno sobra.'),
      xpHaz('dibujo', 'Con $\\mathbf{u} = (2, 1)$, $\\mathbf{v} = (-1, 1)$ y $\\mathbf{w} = (-1, -5)$, elige $a$ y $b$ para que $a\\mathbf{u} + b\\mathbf{v} + \\mathbf{w}$ vuelva al origen.', { dib: cierra, v: { a: 1, b: 1 }, alto: 250,
        manijas: [{ k: 'a', min: 0, max: 4, paso: 1, et: 'a, el peso de u' }, { k: 'b', min: 0, max: 4, paso: 1, et: 'b, el peso de v' }], metas: { a: 2, b: 3 },
        lee: v => `$${v.a}\\mathbf{u} + ${v.b}\\mathbf{v} + \\mathbf{w} = (${2 * v.a - v.b - 1}, ${v.a + v.b - 5})$`,
        dice: v => (v.a === 2 && v.b === 3 ? 'El camino se cierra: los tres son dependientes.' : 'Todavía no vuelve al origen.') },
        '$2a - b = 1$ y $a + b = 5$ dan $a = 2$, $b = 3$: una combinación no trivial da el cero.')],
    ['La prueba del cero',
      xpMira('dibujo', 'Para saber si son independientes se busca **otra** forma de llegar al cero, además de todos los pesos en cero.', { dib: prueba, v: { c: 0, s: 0, d: 0, e: 0 }, alto: 226 }, [
        ['a y b generan un plano por el origen.', {}],
        ['c = (1, 1, 2) se sale de ese plano.', { c: 1 }],
        ['Entonces la única forma de sumar cero es con los tres pesos en cero: independientes.', { c: 1, s: 1 }],
        ['En cambio d = (1, 2, 2) está en el plano: es a + 2b.', { d: 1 }],
        ['Con d hay pesos no nulos que dan cero: el conjunto {a, b, d} es dependiente.', { d: 1, e: 1 }],
      ], 'Si c₁v₁ + … + cₖvₖ = 0 solo con todos los pesos en cero, son independientes.'),
      xpHaz('fichas', 'Arrastra «independiente» o «dependiente» a cada conjunto.', {
        slots: [{ x: 270, y: 30, w: 124, h: 40 }, { x: 270, y: 100, w: 124, h: 40 }, { x: 270, y: 170, w: 124, h: 40 }],
        fichas: ['independiente', 'dependiente', 'independiente', 'dependiente'], meta: ['independiente', 'dependiente', 'dependiente'], alto: 214, fondo: filas },
        'Los ejes van en direcciones distintas. $(3, 6) = 3(1, 2)$. Un conjunto con el cero siempre es dependiente.')],
    ['Con el determinante',
      xpMira('dibujo', 'Dos vectores del plano forman un paralelogramo: su **determinante** es su área con signo.', { dib: area, v: { k: 1 }, alto: 200 }, [
        ['u = (2, 1) y v = (1, 2) forman un paralelogramo de área 3.', {}],
        ['Si v se inclina hacia u, el paralelogramo se adelgaza.', { k: 3 }],
        ['Cuando v es paralelo a u, el área es cero: v = 2u.', { k: 4 }, '$\\det\\begin{bmatrix} 2 & 4 \\\\ 1 & 2 \\end{bmatrix} = 0$'],
        ['Determinante cero quiere decir dependientes; distinto de cero, independientes.', { k: 4 }],
      ], 'Con n vectores de ℝⁿ: independientes exactamente cuando su determinante no es cero.'),
      xpHaz('dibujo', 'Con $\\mathbf{u} = (2, 1)$ y $\\mathbf{v} = (k, 2)$, elige $k$ para que el área sea cero y los dos sean **dependientes**.', { dib: area, v: { k: 0 }, alto: 236,
        manijas: [{ k: 'k', min: -1, max: 7, paso: 1, et: 'k, la primera componente de v' }], metas: { k: 4 },
        lee: v => `$\\det = 4 - ${v.k} = ${4 - v.k}$`,
        dice: v => (v.k === 4 ? 'El paralelogramo se aplanó: v = 2u.' : 'Todavía tiene área: siguen independientes.') },
        '$\\det = 2 \\cdot 2 - 1 \\cdot k = 4 - k$, que es cero con $k = 4$: entonces $\\mathbf{v} = (4, 2) = 2\\mathbf{u}$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una tienda arma paquetes: A trae 2 cuadernos y 1 lápiz; B, 1 y 3. ¿Con cuántos A y B se arma el paquete C de 4 cuadernos y 7 lápices?', { dib: paquetes, v: { a: 0, b: 1 }, alto: 236,
        manijas: [{ k: 'a', min: 0, max: 4, paso: 1, et: 'paquetes A' }, { k: 'b', min: 0, max: 4, paso: 1, et: 'paquetes B' }], metas: { a: 1, b: 2 },
        lee: v => `$${v.a}(2, 1) + ${v.b}(1, 3) = (${2 * v.a + v.b}, ${v.a + 3 * v.b})$`,
        dice: v => (v.a === 1 && v.b === 2 ? 'C = A + 2B: el paquete C sobra, se arma con los otros.' : 'Ajusta hasta llenar las dos filas exactas.') },
        '$a = 1$, $b = 2$: como $\\mathbf{C} = \\mathbf{A} + 2\\mathbf{B}$, los tres paquetes son dependientes.')],
  ], 'Independientes: ningún vector sobra, solo los pesos cero dan el cero; con n vectores de ℝⁿ, determinante distinto de cero.');
}
