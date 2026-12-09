// Cálculo Integral · juegos de la lección int-37 «Funciones como series» (spec 2026-12-07-curso-calculo-integral). El molde es la
// geométrica 1/(1 − u) = Σ uⁿ, válida si |u| < 1: se sustituye u (y la condición se resuelve para x: el radio puede cambiar), se
// multiplica por potencias de x (se corren los exponentes), y se deriva o se integra término a término (el radio no cambia; al
// integrar aparece una constante, que se halla en x = 0). Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con
// INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sup = n => String(n).split('').map(c => SUP[c]).join('');
  const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };
  const sub = n => String(n).split('').map(c => SUB[c]).join('');
  const ojo = (K, bien, s, y = 16) => K.t(332, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');

  // ---------------------------------------------------------------------- la pila: 1 + x + x² + … vale 1/(1 − x)
  // A la izquierda se apilan los primeros seis términos xⁿ (lo que se alcanza a ver); a la derecha, cada término como barrita.
  // Se arrastra x por su riel hasta que la suma COMPLETA llegue a la meta T. Los seis visibles no alcanzan: hay que pensar en
  // 1/(1 − x). Al comprobar se apilan todos los demás términos y sale el total.
  //   params { T, sol, ini, mx, paso, uno (la x que da x + x² + … = T, sin el 1), Y (alto de la escala), ok }
  const PI = { x: 34, y: 26, w: 90, h: 196 }, RX = 176, RW = 140, RY = 232;
  const geo = x => 1 / (1 - x);
  const pilaY = p => INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.Y }, PI);
  XG.figura('serie-funcion-pila', {
    ini: p => ({ x: p.ini }),
    manijas: p => [{ k: 'x', min: 0, max: p.mx, paso: p.paso, rot: () => 'x', en: v => [RX + RW * v.x, RY], de: x => (x - RX) / RW }],
    ok: (v, p) => v.x === p.sol,
    sol: p => ({ x: p.sol }),
    texto: p => `$x = ${p.sol}$: $1 + x + x^2 + \\dots = \\tfrac{1}{1 - ${p.sol}} = ${p.T}$`,
    alto: () => 252, pie: 'Arrastra x por el riel: los términos cambian de tamaño.',
    dib(v, K, p, f) {
      const Q = pilaY(p), bien = v.x === p.sol;
      let h = K.l(PI.x, Q.Y(0), PI.x + PI.w, Q.Y(0), 'lm') + K.l(PI.x, Q.Y(0), PI.x, Q.Y(p.Y), 'lm');
      for (let k = 1; k <= p.Y; k++) h += K.l(PI.x - 3, Q.Y(k), PI.x + 3, Q.Y(k), 'lm') + K.t(PI.x - 6, Q.Y(k) + 4, N(k), 's tm', 'end');
      h += K.l(PI.x, Q.Y(p.T), PI.x + PI.w + 10, Q.Y(p.T), 'lo d') + K.t(PI.x + PI.w + 12, Q.Y(p.T) + 4, `meta ${N(p.T)}`, 's to', 'start');
      // Los seis primeros términos, apilados.
      let s = 0;
      for (let n = 0; n < 6; n++) {
        const t = v.x ** n, a = Math.min(s + t, p.Y);
        if (a > s) h += K.r(PI.x + 14, Q.Y(a), PI.w - 28, Q.Y(s) - Q.Y(a), n % 2 ? 'fg' : 'fa', 0);
        s += t;
      }
      // Los demás, solo al comprobar: crecen poco a poco.
      if (f > 0) {
        const tot = v.x < 1 ? geo(v.x) : p.Y, hasta = s + (Math.min(tot, p.Y) - s) * f;
        if (hasta > s) h += K.r(PI.x + 14, Q.Y(Math.min(hasta, p.Y)), PI.w - 28, Q.Y(Math.min(s, p.Y)) - Q.Y(Math.min(hasta, p.Y)), 'fk', 0);
      }
      h += K.t(PI.x + PI.w / 2, 16, '1 + x + x² + … + x⁵', 's tm');
      // Riel de x y los términos como barritas.
      h += K.l(RX, RY, RX + RW, RY, 'lm');
      for (const [x, et] of [[0, '0'], [0.5, '0.5'], [1, '1']]) h += K.l(RX + RW * x, RY - 4, RX + RW * x, RY + 4, 'lm') + K.t(RX + RW * x, RY + 16, et, 's tm');
      const by = 196, bh = 120;
      h += K.t(RX + RW / 2, 46, 'términos xⁿ', 's tm');
      for (let n = 0; n < 8; n++) {
        const t = v.x ** n, x = 182 + n * 18;
        h += K.r(x, by - bh * t, 14, bh * t, 'fa', 0) + K.t(x + 7, by + 14, `x${sup(n)}`, 's tm');
      }
      h += K.l(178, by, 332, by, 'lm') + K.t(RX - 8, RY + 4, 'x', 's ta', 'end');
      return h + K.f(f, ojo(K, bien, `suma = ${N(geo(v.x))}`, 30));
    },
    lee: (v, p) => `$x = ${T(v.x)}$: $1 + x + x^2 + \\dots = \\tfrac{1}{1 - ${T(v.x)}} = ${T(geo(v.x))}$`,
    aviso: (v, p) => {
      if (v.x === p.uno) return `Con x = ${N(v.x)} da ${N(p.T)} la suma x + x² + x³ + …, sin el 1. La serie empieza en n = 0: el primer término es x⁰ = 1.`;
      if (v.x === 0) return 'Con x = 0 solo queda el 1: los demás términos valen 0. Sube x.';
      return geo(v.x) < p.T
        ? `Con x = ${N(v.x)} la suma completa es 1/(1 − x) = ${N(geo(v.x))}: falta. Los seis de la pila no son todo; resuelve 1/(1 − x) = ${N(p.T)}.`
        : `Con x = ${N(v.x)} la suma completa es 1/(1 − x) = ${N(geo(v.x))}: se pasa. Resuelve 1/(1 − x) = ${N(p.T)}.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------- la ventana: dónde sirve la serie de 1/(k + x²)
  // La función 1/(k + x²) existe en todo x. Su serie sale del molde con u = −x²/k: (1/k) Σ (−x²/k)ⁿ. Se arrastran a y b por el
  // eje hasta el intervalo donde la serie sirve (|u| < 1, o sea |x| < √k). Al comprobar se dibujan las sumas parciales: se pegan
  // a la curva adentro y se disparan afuera.   params { k, R, B, mn, mx, a0, b0, ok }
  const CV = { x: 30, y: 30, w: 284, h: 190 };
  const fk = p => x => 1 / (p.k + x * x);
  const parcial = (p, n) => x => { let s = 0, u = 1; for (let i = 0; i <= n; i++) { s += u; u *= -x * x / p.k; } return s / p.k; };
  XG.figura('serie-funcion-ventana', {
    ini: p => ({ a: p.a0, b: p.b0 }),
    manijas: p => { const P = INTK.plano(p.B, CV); return ['a', 'b'].map(k => ({ k, min: p.mn, max: p.mx, paso: 0.5, rot: () => k, en: v => [P.X(v[k]), P.Y(0)], de: x => P.x(x) })); },
    ok: (v, p) => v.a === -p.R && v.b === p.R,
    sol: p => ({ a: -p.R, b: p.R }),
    texto: p => `$\\left|-\\tfrac{x^2}{${p.k}}\\right| < 1 \\iff |x| < ${p.R}$: la serie sirve en $(${-p.R}, ${p.R})$`,
    alto: () => 250, pie: 'Arrastra a y b: entre ellos va la franja donde crees que sirve la serie.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, CV), lo = Math.min(v.a, v.b), hi = Math.max(v.a, v.b), bien = v.a === -p.R && v.b === p.R;
      let h = K.r(P.X(lo), P.Y(P.y1), P.X(hi) - P.X(lo), P.Y(P.y0) - P.Y(P.y1), 'fn', 0)
        + INTK.ejes(K, P, { dx: 1, dy: 0.1, rotx: x => N(x), roty: y => N(y, 1) })
        + INTK.curva(K, P, fk(p), 'la gr')
        + [v.a, v.b].map(x => K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), 'lm d')).join('')
        + K.t(8, 16, `y = 1/(${p.k} + x²)`, 's ta', 'start');
      h += K.f(f, INTK.curva(K, P, parcial(p, 8), 'lg') + INTK.curva(K, P, parcial(p, 9), 'lg')
        + [-p.R, p.R].map(x => K.c(P.X(x), P.Y(0), 5, 'fo')).join('')
        + ojo(K, bien, `R = ${N(p.R)}`));
      return h;
    },
    lee: (v, p) => `$a = ${T(v.a)}$, $b = ${T(v.b)}$; la serie sirve si $|x| < ${p.R}$`,
    aviso: (v, p) => {
      if (v.a === p.R && v.b === -p.R) return 'La franja va al revés: a es el borde de la izquierda y b el de la derecha.';
      if (Math.abs(v.a) === 1 && Math.abs(v.b) === 1) return `El 1 es el radio en u, no en x. Con u = −x²/${p.k}, |u| < 1 pide x² < ${p.k}.`;
      if (v.a === p.mn && v.b === p.mx) return 'La curva existe en todo x, pero la serie no: fuera del radio sus términos crecen sin parar.';
      if (v.a === -p.R) return 'El borde a está bien; b no. El intervalo es simétrico: |x| < R.';
      if (v.b === p.R) return 'El borde b está bien; a no. El intervalo es simétrico: |x| < R.';
      return `Escribe 1/(${p.k} + x²) como (1/${p.k})·1/(1 − u) y pide |u| < 1; resuelve para x.`;
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------- sustituir y multiplicar: la serie de xᵐ/(1 + c·x)
  // Se arrastran a su lugar la u del molde, el término general (multiplicado por xᵐ) y el radio. Al comprobar, sobre la curva se
  // dibuja una suma parcial que se le pega solo dentro del radio.
  //   params { ef, u, gen, R, fichas, c, m, B, trampas, mira, ok }
  const CS = { x: 34, y: 8, w: 280, h: 92 };
  XG.rotula('serie-funcion-sustituye', {
    slots: () => [{ x: 266, y: 128, w: 78, h: 32 }, { x: 220, y: 172, w: 128, h: 32 }, { x: 190, y: 214, w: 64, h: 32 }],
    fichas: p => p.fichas, metas: p => [p.u, p.gen, p.R], alto: () => 236,
    texto: p => `$${p.tex} = \\sum_{n=0}^{\\infty} ${p.texGen}$, para $|x| < ${p.texR}$`,
    fondo(K, p, f) {
      const P = INTK.plano(p.B, CS), F = x => x ** p.m / (1 + p.c * x), S = x => { let s = 0; for (let n = 0; n <= 9; n++) s += (-p.c) ** n * x ** (n + p.m); return s; };
      let h = INTK.ejes(K, P, { dx: 0.5, dy: 1, rotx: x => N(x) }) + INTK.curva(K, P, F, 'la gr') + K.t(332, 16, `y = ${p.ef}`, 's ta', 'end');
      h += K.t(12, 133, `1/(1 + ${p.c}x) = Σ uⁿ con u =`, 's', 'start')
        + K.t(12, 177, `${p.ef} = Σ`, 's', 'start') + K.t(288, 177, '(n ≥ 0)', 's tm', 'start')
        + K.t(12, 219, 'la serie vale si |x| <', 's', 'start');
      return h + K.f(f, INTK.curva(K, P, S, 'lg') + K.r(P.X(-1 / p.c), P.Y(P.y1), P.X(1 / p.c) - P.X(-1 / p.c), P.Y(P.y0) - P.Y(P.y1), 'fn', 0));
    },
    aviso: (q, p) => { const m = [p.u, p.gen, p.R], i = m.findIndex((x, k) => q[k][0] !== x); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------------- derivar término a término: los coeficientes nuevos
  // Arriba el molde y su gráfica; abajo la derivada 1/(1 − x)² = □ + □x + □x² + □x³ + …: se arrastra cada coeficiente. Al
  // comprobar se dibuja el polinomio armado sobre la curva de la derivada.   params { fichas, metas, trampas, mira, ok }
  const CD = { x: 34, y: 8, w: 280, h: 96 };
  XG.rotula('serie-funcion-deriva', {
    slots: () => [{ x: 34, y: 206, w: 44, h: 32 }, { x: 106, y: 206, w: 44, h: 32 }, { x: 184, y: 206, w: 44, h: 32 }, { x: 264, y: 206, w: 44, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 232,
    texto: () => '$\\frac{1}{(1 - x)^2} = 1 + 2x + 3x^2 + 4x^3 + \\dots = \\sum_{n=1}^{\\infty} n x^{n-1}$, para $|x| < 1$',
    fondo(K, p, f) {
      const P = INTK.plano({ x0: -0.95, x1: 0.95, y0: -0.3, y1: 8 }, CD), cs = p.metas.map(Number);
      let h = INTK.ejes(K, P, { dx: 0.5, dy: 2, rotx: x => N(x) }) + INTK.curva(K, P, x => 1 / (1 - x), 'lm gr') + INTK.curva(K, P, x => 1 / (1 - x) ** 2, 'la gr')
        + K.t(8, 16, 'y = 1/(1 − x)²', 's ta', 'start') + K.t(332, 16, 'y = 1/(1 − x)', 's tm', 'end');
      h += K.t(12, 136, '1/(1 − x) = 1 + x + x² + x³ + x⁴ + …', 's', 'start') + K.t(12, 164, 'derivando término a término:', 's tm', 'start')
        + K.t(330, 164, '1/(1 − x)² =', 's ta', 'end');
      h += K.t(62, 211, '+', 's', 'middle') + K.t(130, 211, 'x +', 's', 'start') + K.t(208, 211, 'x² +', 's', 'start') + K.t(288, 211, 'x³ …', 's', 'start');
      return h + K.f(f, INTK.curva(K, P, x => cs.reduce((s, c, i) => s + c * x ** i, 0), 'lg d'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------------- integrar término a término: la serie y su constante
  // Para ln(c − x): se arrastra el término de f′, el término integrado, la constante C y el radio. Al comprobar se dibuja una suma
  // parcial sobre la curva, pegada a ella dentro del radio.   params { c, fichas, metas, trampas, mira, ok }
  const CI = { x: 34, y: 6, w: 280, h: 82 };
  XG.rotula('serie-funcion-integra', {
    slots: () => [{ x: 168, y: 140, w: 90, h: 32 }, { x: 236, y: 182, w: 172, h: 32 }, { x: 92, y: 224, w: 64, h: 32 }, { x: 262, y: 224, w: 54, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 246,
    texto: p => `$\\ln(${p.c} - x) = \\ln ${p.c} - \\sum_{n=0}^{\\infty} \\frac{x^{n+1}}{(n+1)\\,${p.c}^{n+1}}$, para $|x| < ${p.c}$`,
    fondo(K, p, f) {
      const c = p.c, P = INTK.plano({ x0: -c - 0.6, x1: c + 0.2, y0: -1.2, y1: 2.4 }, CI);
      const S = x => { let s = Math.log(c); for (let n = 0; n <= 10; n++) s -= x ** (n + 1) / ((n + 1) * c ** (n + 1)); return s; };
      let h = INTK.ejes(K, P, { dx: 1, dy: 1 }) + INTK.curva(K, P, x => Math.log(c - x), 'la gr', P.x0, c - 0.01) + K.t(8, 16, `y = ln(${c} − x)`, 's ta', 'start');
      h += K.t(12, 110, `f′(x) = −1/(${c} − x) = −(1/${c})·1/(1 − x/${c})`, 's', 'start')
        + K.t(12, 145, 'f′(x) = −Σ', 's', 'start') + K.t(216, 145, '(n ≥ 0)', 's tm', 'start')
        + K.t(12, 187, '∫: f(x) = C − Σ', 's', 'start')
        + K.t(12, 229, 'C =', 's', 'start') + K.t(176, 229, 'radio R =', 's', 'start');
      return h + K.f(f, INTK.curva(K, P, S, 'lg', -c + 0.05, c - 0.05) + K.c(P.X(0), P.Y(Math.log(c)), 4, 'fo'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------------------- la suma Σ n·xⁿ: una barra que se llena
  // A la izquierda, los términos n·xⁿ como barras; a la derecha una barra que el estudiante sube hasta el valor de la suma, que sale
  // de derivar el molde y multiplicar por x: x/(1 − x)². Al comprobar, los términos se apilan en la barra.
  //   params { num, den, mx, paso, sol, ini, Yt (alto de la escala de términos), trampas, mira, ok }
  const CT = { x: 40, y: 40, w: 190, h: 170 }, CB = { x: 272, y: 30, w: 44, h: 190 };
  const xr = p => p.num / p.den, sumaN = p => xr(p) / (1 - xr(p)) ** 2;
  const barra = p => INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.mx }, CB);
  XG.figura('serie-funcion-suma-n', {
    ini: p => ({ S: p.ini }),
    manijas: p => { const Q = barra(p); return [{ k: 'S', min: 0, max: p.mx, paso: p.paso, rot: () => 'S', en: v => [CB.x + CB.w / 2, Q.Y(v.S)], de: (x, y) => Q.y(y) }]; },
    ok: (v, p) => v.S === p.sol,
    sol: p => ({ S: p.sol }),
    texto: p => `$\\sum_{n=1}^{\\infty} n\\left(\\tfrac{${p.num}}{${p.den}}\\right)^n = \\frac{x}{(1 - x)^2}\\Big|_{x = ${p.num}/${p.den}} = ${p.sol}$`,
    alto: () => 250, pie: 'Sube la barra hasta el valor de la suma.',
    dib(v, K, p, f) {
      const x = xr(p), P = INTK.plano({ x0: 0, x1: 13, y0: 0, y1: p.Yt }, CT), Q = barra(p), S = sumaN(p), bien = v.S === p.sol;
      let h = INTK.ejes(K, P, { dx: 2, dy: p.Yt / 4, etx: 'n', ety: '', roty: y => N(y) });
      for (let n = 1; n <= 12; n++) { const t = n * x ** n; h += K.r(P.X(n - 0.35), P.Y(Math.min(t, p.Yt)), P.X(0.7) - P.X(0), P.Y(0) - P.Y(Math.min(t, p.Yt)), n % 2 ? 'fa' : 'fg', 0); }
      h += K.t(8, 16, `términos n·(${p.num}/${p.den})ⁿ`, 's ta', 'start');
      h += K.r(CB.x, CB.y, CB.w, CB.h, 'fn', 2) + K.r(CB.x, Q.Y(v.S), CB.w, Q.Y(0) - Q.Y(v.S), 'fk', 0);
      const dk = p.mx > 6 ? 2 : 1;
      for (let k = 0; k <= p.mx + 1e-9; k += dk) h += K.l(CB.x, Q.Y(k), CB.x + CB.w, Q.Y(k), 'ls') + K.t(CB.x - 4, Q.Y(k) + 4, N(k), 's tm', 'end');
      h += K.t(CB.x + CB.w / 2, CB.y + CB.h + 18, `tu suma: ${N(v.S)}`, 's tm');
      // Al comprobar: los términos se apilan en la barra.
      if (f > 0) {
        let s = 0, n = 1;
        while (n < 80 && s < S * f - 1e-9) { const t = Math.min(n * x ** n, S * f - s); h += K.r(CB.x + 8, Q.Y(Math.min(s + t, p.mx)), CB.w - 16, Q.Y(Math.min(s, p.mx)) - Q.Y(Math.min(s + t, p.mx)), n % 2 ? 'fa' : 'fg', 0); s += t; n++; }
      }
      return h + K.f(f, ojo(K, bien, `Σ = ${N(S)}`, 16));
    },
    lee: (v, p) => `Tu suma: $${T(v.S)}$; $\\sum n x^n = \\tfrac{x}{(1 - x)^2}$ con $x = \\tfrac{${p.num}}{${p.den}}$ da $${T(sumaN(p))}$`,
    aviso: (v, p) => p.trampas?.[String(v.S)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------- en movimiento: lanzar el coeficiente a su columna
  // Las columnas son los coeficientes c₀, c₁, … del molde 1/(1 − x) (todos 1). Se fija el valor de c_k de la serie transformada y
  // al soltar las columnas se transforman (sustituir, derivar, correr) y la ficha vuela a la columna k: cae justo si es su altura.
  //   tiro { q, et, op (texto), a (u = a·x), der (se deriva), m (se multiplica por xᵐ), k, otras: { v: aviso }, cuenta }
  const coef = (t, n) => { const j = n - t.m; if (j < 0) return 0; return t.a ** j * (t.der ? j + 1 : 1); };
  const CL = { x: 40, y: 34, w: 280, h: 150 };
  const PL = INTK.plano({ x0: -0.6, x1: 7.6, y0: -6, y1: 12 }, CL);
  XG.tiros('serie-funcion-lanza-coeficiente', {
    perilla: () => ({ et: 'valor del coeficiente', min: 0, max: 12, cara: v => v, lee: v => `c = ${v}` }),
    meta: t => coef(t, t.k), alto: 214, ms: 2000, pie: 'Fija el coeficiente y suelta: la ficha vuela a su columna.',
    dib(t, v, K, p, f) {
      const P = PL, g = v == null ? 0 : Math.min(1, f * 1.6);
      let h = INTK.ejes(K, P, { dx: 1, dy: 4, etx: 'n', ety: 'cₙ', rotx: () => '' }) + K.t(8, 16, `1/(1 − x)  →  ${t.op}`, 's ta', 'start');
      for (let n = 0; n <= 7; n++) {
        const c = 1 + (coef(t, n) - 1) * g, y = Math.max(P.y0, Math.min(P.y1, c)), top = Math.min(P.Y(y), P.Y(0));
        h += K.r(P.X(n - 0.3), top, P.X(0.6) - P.X(0), Math.abs(P.Y(y) - P.Y(0)), n === t.k ? 'fk' : g > 0 ? 'fa' : 'fn', 0);
        h += K.t(P.X(n), 206, `c${sub(n)}`, `s ${n === t.k ? 'to' : 'tm'}`);
      }
      if (v == null) return h + K.t(332, 16, `buscas c${sub(t.k)}`, 's to', 'end');
      // La ficha sale de la izquierda a la altura v y cae en la columna k.
      const ff = Math.max(0, (f - 0.35) / 0.65), x = -0.4 + (t.k + 0.4) * ff, yv = Math.min(P.y1, v), y = yv + 4 * Math.sin(Math.PI * ff), real = coef(t, t.k), bien = v === real;
      h += K.c(P.X(x), P.Y(Math.min(P.y1, y)), 7, bien || f < 1 ? 'fo' : 'ff') + K.t(P.X(x), P.Y(Math.min(P.y1, y)) - 11, N(v), 's to');
      if (f >= 1) h += K.t(332, 16, `c${sub(t.k)} = ${N(real)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');
      return h;
    },
    falla: (t, v) => t.otras?.[v] || `Con ${v} la ficha no cae en la columna: c${sub(t.k)} es otro. Sigue el término x${sup(t.k)} en la transformación.`,
    cuenta: t => t.cuenta,
  });
})();
