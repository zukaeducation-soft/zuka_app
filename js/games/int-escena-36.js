// Cálculo Integral · juegos de la lección int-36 «Radio e intervalo de convergencia» (spec 2026-12-07-curso-calculo-integral).
// Una serie de potencias Σ cₙ(x − a)ⁿ es un polinomio que no termina; la prueba de la razón da un límite L = |x − a|/R y la serie
// converge si L < 1: en el intervalo de centro a y radio R. En los extremos L = 1 y la prueba no decide: cada extremo se revisa
// aparte. Casos R = 0 (solo el centro) y R = ∞ (toda la recta). Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros),
// dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  // Recta numérica de lo a hi entre los píxeles x0 y x1.
  const recta = (lo, hi, x0 = 24, x1 = 316) => ({ lo, hi, X: v => x0 + (v - lo) / (hi - lo) * (x1 - x0), x: px => lo + (px - x0) / (x1 - x0) * (hi - lo) });
  // Eje con marcas cada d (y el número debajo) a la altura y.
  function eje(K, L, y, d = 1, et = 'x') {
    let h = K.l(L.X(L.lo), y, L.X(L.hi), y, 'lm');
    for (let v = Math.ceil(L.lo / d - 1e-9) * d; v <= L.hi + 1e-9; v += d) h += K.l(L.X(v), y - 4, L.X(v), y + 4, 'lm') + K.t(L.X(v), y + 18, N(v), 's tm');
    return h + K.t(L.X(L.hi) + 3, y - 6, et, 's tm', 'start');
  }
  // Franja de convergencia de a − R a a + R sobre la recta (R = ∞: toda la recta; R = 0: solo el centro).
  function franja(K, L, y, a, R, cls = 'fa', ci = false, cd = false) {
    if (R === 0) return K.c(L.X(a), y, 6, cls);
    if (!Number.isFinite(R)) return K.r(L.X(L.lo), y - 6, L.X(L.hi) - L.X(L.lo), 12, cls, 3) + K.t(L.X(L.lo) - 2, y + 5, '←', 's ta', 'end') + K.t(L.X(L.hi) + 2, y + 5, '→', 's ta', 'start');
    const i = L.X(clamp(a - R, L.lo, L.hi)), d = L.X(clamp(a + R, L.lo, L.hi));
    return K.r(i, y - 6, d - i, 12, cls, 3) + K.t(i, y + 6, ci ? '[' : '(', 'ta') + K.t(d, y + 6, cd ? ']' : ')', 'ta');
  }
  const ojo = (bien, s, y = 16) => K => K.t(332, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');
  const intTex = (i, d, ci, cd) => `${ci ? '[' : '('}${T(i)}, ${T(d)}${cd ? ']' : ')'}`;
  const intTxt = (i, d, ci, cd) => `${ci ? '[' : '('}${N(i)}, ${N(d)}${cd ? ']' : ')'}`;

  // ----------------------------------------------------------------- donde la razón no decide: los extremos, L = 1
  // Serie Σ nᵏ (x − a)ⁿ / bⁿ (radio b). Se arrastra x por la recta; abajo, los diez primeros términos cambian en vivo (se achican,
  // crecen o se quedan iguales). Se busca un punto donde el límite de la razón vale 1. Al comprobar sale la franja y L.
  //   params { a, b, k, ef, tl (TeX de |x − a|/b), lo, hi, ini, centro (aviso si se midió R desde 0), ok }
  const W1 = 280;
  const L1 = p => recta(p.lo - 0.5, p.hi + 0.5);
  const termino = (p, x, n) => n ** p.k * ((x - p.a) / p.b) ** n;
  XG.figura('radio-conv-indeciso', {
    ini: p => ({ x: p.ini }),
    manijas: p => { const L = L1(p); return [{ k: 'x', min: p.lo, max: p.hi, paso: 0.5, rot: () => 'x', en: v => [L.X(v.x), 56], de: x => L.x(x) }]; },
    ok: (v, p) => v.x === p.a - p.b || v.x === p.a + p.b,
    sol: p => ({ x: p.a + p.b }),
    texto: p => `$x = ${p.a - p.b}$ y $x = ${p.a + p.b}$: ahí $\\lim \\left|\\tfrac{a_{n+1}}{a_n}\\right| = ${p.tl} = 1$ y la prueba de la razón no decide`,
    alto: () => W1, pie: 'Arrastra x: abajo cambian los términos de la serie.',
    dib(v, K, p, f) {
      const L = L1(p), Lv = Math.abs(v.x - p.a) / p.b, bien = Lv === 1, y0 = 182;
      let h = K.t(8, 18, p.ef, 's ta', 'start') + eje(K, L, 56) + K.c(L.X(p.a), 56, 4, 'fn');
      h += K.f(f, franja(K, L, 56, p.a, p.b, 'fo'));
      h += K.t(8, 104, 'los términos aₙ para n = 1, 2, …, 10', 's tm', 'start') + K.l(30, y0, 320, y0, 'lm');
      for (let n = 1; n <= 10; n++) {
        const t = termino(p, v.x, n), c = clamp(t, -2, 2), x = 34 + (n - 1) * 28, alto = Math.abs(c) * 32;
        h += K.r(x, c >= 0 ? y0 - alto : y0, 18, Math.max(alto, 0.5), 'fa', 2);
        if (Math.abs(t) > 2) h += K.t(x + 9, c > 0 ? y0 - alto - 4 : y0 + alto + 12, c > 0 ? '↑' : '↓', 's ta');
      }
      return h + K.f(f, K.t(8, W1 - 8, `L = ${N(Lv)}: ${Lv < 1 ? 'converge' : Lv > 1 ? 'diverge' : 'la razón no decide'}`, `s ${bien ? 'to' : 'tf'}`, 'start')
        + ojo(bien, bien ? 'L = 1' : `L = ${N(Lv)}`)(K));
    },
    lee: (v, p) => `$x = ${T(v.x)}$: $L = ${p.tl} = ${T(Math.abs(v.x - p.a) / p.b)}$`,
    aviso: (v, p) => {
      const d = Math.abs(v.x - p.a);
      if (v.x === p.a) return 'Ese es el centro: ahí todos los términos desde n = 1 son 0 y la serie converge sin dudas. Busca el borde.';
      if (Math.abs(v.x) === p.b) return p.centro;
      if (d < p.b) return `En x = ${N(v.x)} los términos se achican: el límite de la razón es menor que 1 y la prueba sí decide (converge).`;
      return `En x = ${N(v.x)} los términos crecen: el límite de la razón es mayor que 1 y la prueba sí decide (diverge).`;
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------------- armar la prueba de la razón: L, R, centro, intervalo
  // Se arrastran las fichas a «lím |aₙ₊₁/aₙ| =», «R =», «centro =» y «converge en»; al comprobar se pinta el intervalo en la recta.
  //   params { ef, a, R, lo, hi, metas, fichas, trampas: { 'lugar:ficha': aviso }, mira: [4], ok }
  XG.rotula('radio-conv-arma', {
    slots: () => [{ x: 254, y: 58, w: 132, h: 34 }, { x: 122, y: 106, w: 64, h: 34 }, { x: 290, y: 106, w: 64, h: 34 }, { x: 254, y: 154, w: 132, h: 34 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 240,
    texto: p => `$\\lim \\left|\\tfrac{a_{n+1}}{a_n}\\right| = ${p.tL}$, $R = ${p.R}$, centro $${p.a}$: converge en $(${p.a - p.R}, ${p.a + p.R})$ y los extremos se revisan aparte`,
    fondo(K, p, f) {
      const L = recta(p.lo, p.hi);
      let h = K.t(8, 18, p.ef, 'ta', 'start')
        + K.t(8, 63, 'lím |aₙ₊₁ / aₙ| =', 's tm', 'start') + K.t(8, 111, 'radio R =', 's tm', 'start') + K.t(164, 111, 'centro =', 's tm', 'start')
        + K.t(8, 159, 'converge (sin extremos) en', 's tm', 'start') + eje(K, L, 204, 2);
      return h + K.f(f, franja(K, L, 204, p.a, p.R, 'fo') + K.c(L.X(p.a), 204, 4, 'fo'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------- el radio en una regla: de 0 a ∞
  // Una regla con radios posibles (0, 1/4, 1/3, 1/2, 1, 2, 3, 4, ∞). Al mover la manija, la franja de convergencia crece o se
  // achica alrededor del centro. Se busca el radio de la serie. Al comprobar sale el límite de la razón.
  //   params { a, ef, lim (texto del límite de la razón), ini, sol (índice), trampas: { índice: aviso }, mira, ok }
  const RS = [0, 1 / 4, 1 / 3, 1 / 2, 1, 2, 3, 4, Infinity], RT = ['0', '1/4', '1/3', '1/2', '1', '2', '3', '4', '∞'];
  const RTX = ['0', '\\tfrac{1}{4}', '\\tfrac{1}{3}', '\\tfrac{1}{2}', '1', '2', '3', '4', '\\infty'];
  const RX = k => 52 + k * 30;
  XG.figura('radio-conv-banda', {
    ini: p => ({ k: p.ini }),
    manijas: () => [{ k: 'k', min: 0, max: 8, paso: 1, rot: v => RT[v.k], en: v => [RX(v.k), 190], de: x => (x - 52) / 30 }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$${p.limTex}$, así que $R = ${RTX[p.sol]}$`,
    alto: () => 236, pie: 'Arrastra el radio por la regla: la franja crece o se achica.',
    dib(v, K, p, f) {
      const L = recta(p.a - 5.5, p.a + 5.5), bien = v.k === p.sol;
      let h = K.t(8, 18, p.ef, 'ta', 'start') + eje(K, L, 100) + K.f(1 - f, franja(K, L, 100, p.a, RS[v.k], 'fa')) + K.f(f, franja(K, L, 100, p.a, RS[p.sol], 'fo'))
        + K.c(L.X(p.a), 100, 4, 'fo') + K.t(L.X(p.a), 80, 'centro', 's tm');
      h += K.l(RX(0), 190, RX(8), 190, 'lm') + RT.map((t, k) => K.l(RX(k), 186, RX(k), 194, 'lm') + K.t(RX(k), 218, t, 's tm')).join('') + K.t(8, 166, 'radio R', 's tm', 'start');
      return h + K.f(f, K.t(8, 44, p.lim, 's to', 'start') + ojo(bien, `R = ${RT[p.sol]}`)(K));
    },
    lee: (v, p) => `Tu radio: $R = ${RTX[v.k]}$; $${p.limTex}$`,
    aviso: (v, p) => p.trampas?.[v.k] || p.mira,
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------- el abanico: los polinomios se pegan dentro del intervalo
  // Sumas parciales Sₙ(x) = Σ_{n=0}^{N} ((x − a)/b)ⁿ para varios N: dentro del intervalo se pegan a una curva y fuera se abren.
  // Se arrastran p y q a los extremos del intervalo de convergencia. Al comprobar sale la suma 1/(1 − u) en el intervalo.
  //   params { a, b, ef, fl (texto de la suma), Ns, B, ini: [p, q], mn, mx, ok }
  const C4 = { x: 30, y: 34, w: 290, h: 190 };
  const parcial = (p, N) => x => { const u = (x - p.a) / p.b; let s = 0; for (let n = 0; n <= N; n++) s += u ** n; return s; };
  XG.figura('radio-conv-abanico', {
    ini: p => ({ i: p.ini[0], d: p.ini[1] }),
    manijas: p => { const P = INTK.plano(p.B, C4); return [['i', 'p'], ['d', 'q']].map(([k, r]) => ({ k, min: p.mn, max: p.mx, paso: 0.5, rot: () => r, en: v => [P.X(v[k]), P.Y(0)], de: x => P.x(x) })); },
    ok: (v, p) => v.i === p.a - p.b && v.d === p.a + p.b,
    sol: p => ({ i: p.a - p.b, d: p.a + p.b }),
    texto: p => `$p = ${p.a - p.b}$, $q = ${p.a + p.b}$: la serie converge en $(${p.a - p.b}, ${p.a + p.b})$, donde suma $${p.flTex}$`,
    alto: () => 250, pie: 'Arrastra p y q: la ventana debe abarcar donde los polinomios se pegan.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C4), lo = Math.min(v.i, v.d), hi = Math.max(v.i, v.d), bien = v.i === p.a - p.b && v.d === p.a + p.b;
      let h = K.r(P.X(lo), P.Y(P.y1), P.X(hi) - P.X(lo), P.Y(P.y0) - P.Y(P.y1), 'fn', 0) + INTK.ejes(K, P, { dx: 1, dy: 2 });
      p.Ns.forEach((n, j) => { h += INTK.curva(K, P, parcial(p, n), j === p.Ns.length - 1 ? 'la gr' : 'la'); });
      h += K.t(8, 18, `${p.ef}: sumas parciales con N = ${p.Ns.join(', ')}`, 's ta', 'start');
      const e = 1e-3, fl = x => 1 / (1 - (x - p.a) / p.b);
      return h + K.f(f, INTK.curva(K, P, fl, 'lo gr', p.a - p.b + e, p.a + p.b - e) + [p.a - p.b, p.a + p.b].map(x => K.c(P.X(x), P.Y(0), 5, 'fo')).join('')
        + K.t(8, 246, `suma: ${p.fl}`, 's to', 'start') + ojo(bien, `(${N(p.a - p.b)}, ${N(p.a + p.b)})`, 246)(K));
    },
    lee: (v, p) => `Tu ventana: de $${T(v.i)}$ a $${T(v.d)}$; la serie converge en $(${p.a - p.b}, ${p.a + p.b})$`,
    aviso: (v, p) => {
      const s0 = p.a - p.b, s1 = p.a + p.b;
      if (v.i > v.d) return 'La ventana quedó al revés: p es el extremo izquierdo y q el derecho.';
      if (v.i === -p.b && v.d === p.b) return p.centro;
      if (v.i < s0) return 'Por la izquierda la ventana se pasa: cerca de p los polinomios ya se abren como un abanico.';
      if (v.i > s0) return 'Por la izquierda te quedaste corto: a la izquierda de p los polinomios todavía se pegan a una sola curva.';
      if (v.d > s1) return 'Por la derecha la ventana se pasa: cerca de q los polinomios ya se abren como un abanico.';
      return 'Por la derecha te quedaste corto: a la derecha de q los polinomios todavía se pegan a una sola curva.';
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------- el intervalo completo: dónde van los extremos y si entran o no
  // Se arrastran los dos extremos por la recta (su ficha muestra «(» o «[») y dos interruptores dicen si cada extremo entra.
  //   params { a, R, ef, lo, hi, mi: [min, max] izquierdo, md: [min, max] derecho, ini, ext: [{ x, s, c, por }, { … }], centro,
  //   mira, ok }
  const L5 = p => recta(p.lo - 0.5, p.hi + 0.5);
  const SW = [{ k: 'ci', x: 92, et: 'extremo izquierdo' }, { k: 'cd', x: 252, et: 'extremo derecho' }];
  const sol5 = p => ({ i: p.a - p.R, d: p.a + p.R, ci: p.ext[0].c ? 1 : 0, cd: p.ext[1].c ? 1 : 0 });
  const ok5 = (v, p) => v.i === p.a - p.R && v.d === p.a + p.R && !!v.ci === p.ext[0].c && !!v.cd === p.ext[1].c;
  XG.figura('radio-conv-intervalo', {
    ini: p => ({ ...p.ini }),
    manijas: p => {
      const L = L5(p);
      return [{ k: 'i', min: p.mi[0], max: p.mi[1], paso: 1, rot: v => (v.ci ? '[' : '('), en: v => [L.X(v.i), 66], de: x => L.x(x) },
        { k: 'd', min: p.md[0], max: p.md[1], paso: 1, rot: v => (v.cd ? ']' : ')'), en: v => [L.X(v.d), 66], de: x => L.x(x) },
        ...SW.map(s => ({ k: s.k, min: 0, max: 1, paso: 1, en: v => [s.x, v[s.k] ? 140 : 176], de: (x, y) => (y < 158 ? 1 : 0) }))];
    },
    ok: ok5,
    sol: sol5,
    texto: p => `$R = ${p.R}$ con centro $${p.a}$; en $x = ${p.ext[0].x}$ ${p.ext[0].c ? 'converge' : 'diverge'} y en $x = ${p.ext[1].x}$ ${p.ext[1].c ? 'converge' : 'diverge'}: el intervalo es $${intTex(p.a - p.R, p.a + p.R, p.ext[0].c, p.ext[1].c)}$`,
    alto: () => 262, pie: 'Arrastra los extremos por la recta y decide con los interruptores si cada uno entra.',
    dib(v, K, p, f) {
      const L = L5(p), s = sol5(p), bien = ok5(v, p);
      let h = K.t(8, 18, p.ef, 'ta', 'start') + eje(K, L, 66) + K.c(L.X(p.a), 66, 4, 'fo');
      h += K.r(L.X(Math.min(v.i, v.d)), 60, Math.abs(L.X(v.d) - L.X(v.i)), 12, 'fn', 3);
      for (const w of SW) h += K.l(w.x, 140, w.x, 176, 'lm gr') + K.t(w.x, 120, w.et, 's tm') + K.t(w.x + 22, 144, 'entra', 's tm', 'start') + K.t(w.x + 22, 180, 'no entra', 's tm', 'start');
      const eT = e => `x = ${N(e.x)}: ${e.s} ${e.c ? 'converge' : 'diverge'} (${e.por})`;
      return h + K.f(f, K.r(L.X(s.i), 80, L.X(s.d) - L.X(s.i), 6, 'fo', 2) + K.t(8, 222, eT(p.ext[0]), 's to', 'start') + K.t(8, 242, eT(p.ext[1]), 's to', 'start')
        + ojo(bien, intTxt(s.i, s.d, s.ci, s.cd), 258)(K));
    },
    lee: (v, p) => `Tu intervalo: $${intTex(v.i, v.d, v.ci, v.cd)}$`,
    aviso: (v, p) => {
      const e = p.ext;
      if (!(v.i === p.a - p.R && v.d === p.a + p.R)) return v.i === -p.R && v.d === p.R ? p.centro : p.mira;
      const di = x => `En x = ${N(x.x)} queda ${x.s}, que ${x.c ? `converge (${x.por}): ese extremo sí entra.` : `diverge (${x.por}): ese extremo no entra.`}`;
      if (!!v.ci !== e[0].c) return di(e[0]);
      return di(e[1]);
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------------- sustituir los extremos en la serie
  // Se arrastra a cada extremo la serie numérica que queda al poner esa x, y al final el intervalo. Al comprobar se pinta.
  //   params { ef, a, R, ci, cd (si entra cada extremo), lo, hi, metas, fichas, trampas, mira: [3], ok }
  XG.rotula('radio-conv-sustituye', {
    slots: () => [{ x: 250, y: 62, w: 132, h: 36 }, { x: 250, y: 112, w: 132, h: 36 }, { x: 250, y: 162, w: 132, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 244,
    texto: p => `En $x = ${p.a - p.R}$ queda ${p.tx[0]} y en $x = ${p.a + p.R}$ queda ${p.tx[1]}: el intervalo es $${intTex(p.a - p.R, p.a + p.R, p.ci, p.cd)}$`,
    fondo(K, p, f) {
      const L = recta(p.lo, p.hi);
      let h = K.t(8, 18, `${p.ef}   (R = ${N(p.R)})`, 'ta', 'start')
        + K.t(8, 67, `en x = ${N(p.a - p.R)} queda`, 's tm', 'start') + K.t(8, 117, `en x = ${N(p.a + p.R)} queda`, 's tm', 'start')
        + K.t(8, 167, 'intervalo de convergencia', 's tm', 'start') + eje(K, L, 210, 2);
      return h + K.f(f, franja(K, L, 210, p.a, p.R, 'fo', p.ci, p.cd));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- en movimiento: la sonda que sale del centro hasta el borde
  // Se fija una x (en medios) y al soltar sale una sonda desde el centro; abajo crecen los términos |x − a|ⁿ/Rⁿ. Al llegar dice
  // L = |x − a|/R. Se busca el extremo pedido del intervalo.   tiro { q, ef, a, R, lado (1 derecho, −1 izquierdo), cuenta }
  const LS = recta(-0.5, 8.5);
  const metaS = t => Math.round(2 * (t.a + t.lado * t.R));
  XG.tiros('radio-conv-sonda', {
    perilla: t => ({ et: `extremo ${t.lado > 0 ? 'derecho' : 'izquierdo'} del intervalo`, min: 0, max: 16, cara: v => N(v / 2), lee: v => `x = ${N(v / 2)}` }),
    meta: t => metaS(t), alto: 232, ms: 1800, pie: 'Fija la x y suelta: la sonda sale del centro.',
    dib(t, v, K, p, f) {
      let h = K.t(8, 18, t.ef, 'ta', 'start') + eje(K, LS, 70) + K.c(LS.X(t.a), 70, 4, 'fo') + K.t(LS.X(t.a), 50, 'centro', 's tm');
      if (v == null) return h;
      const x = v / 2, xs = t.a + (x - t.a) * f, Lv = Math.abs(x - t.a) / t.R, y0 = 176, bien = v === metaS(t);
      h += K.l(LS.X(t.a), 70, LS.X(xs), 70, 'la gr') + K.c(LS.X(xs), 70, 7, 'fa');
      h += K.t(8, 112, 'términos |x − a|ⁿ / Rⁿ', 's tm', 'start') + K.l(30, y0, 320, y0, 'lm');
      for (let n = 1; n <= 9; n++) {
        const u = (Math.abs(xs - t.a) / t.R) ** n, al = Math.min(u, 2) * 26;
        h += K.r(36 + (n - 1) * 31, y0 - al, 18, Math.max(al, 0.5), 'fa', 2) + (u > 2 ? K.t(45 + (n - 1) * 31, y0 - al - 4, '↑', 's ta') : '');
      }
      if (f < 1) return h;
      return h + franja(K, LS, 70, t.a, t.R, 'fo') + K.t(8, 214, `L = |x − a|/R = ${N(Lv)}: ${Lv < 1 ? 'converge' : Lv > 1 ? 'diverge' : 'es el borde'}`, `s ${bien ? 'to' : 'tf'}`, 'start');
    },
    falla: (t, v) => {
      const x = v / 2, Lv = Math.abs(x - t.a) / t.R, lado = Math.sign(x - t.a);
      if (x === t.lado * t.R) return `Mediste el radio desde el 0, pero la sonda sale del centro ${N(t.a)}.`;
      if (v === Math.round(2 * (t.a - t.lado * t.R))) return `Ese es el extremo del otro lado del centro: se pide el ${t.lado > 0 ? 'derecho' : 'izquierdo'}.`;
      if (lado === 0) return 'Ese es el centro: ahí siempre converge. El borde está a una distancia R.';
      if (lado !== t.lado) return `Esa x queda del otro lado del centro: se pide el extremo ${t.lado > 0 ? 'derecho' : 'izquierdo'}.`;
      return Lv < 1 ? `En x = ${N(x)} todavía converge (L = ${N(Lv)} < 1): el borde está más lejos.` : `En x = ${N(x)} ya diverge (L = ${N(Lv)} > 1): te pasaste del borde.`;
    },
    cuenta: t => t.cuenta,
  });
})();
