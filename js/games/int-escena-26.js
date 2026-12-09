// Cálculo Integral · juegos de la lección int-26 «Bombear líquidos» (spec 2026-12-07-curso-calculo-integral). Para sacar un
// líquido de un tanque se rebana en capas horizontales: la capa a la altura y pesa ρg·A(y)·dy y sube su propia distancia hasta la
// salida, así que W = ∫ ρg·A(y)·(distancia) dy, solo donde hay líquido. Armazones de figura-kit.js (XG.figura, XG.rotula,
// XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                                        // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);                            // número para TeX
  const mil = v => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');  // 90 000
  // Plano con la misma escala en x y en y (los tanques no se deforman), centrado en cx y con el borde de arriba en top.
  const cuadro = (B, cx, top, hmax, wmax = 320) => {
    const u = Math.min(hmax / (B.y1 - B.y0), wmax / (B.x1 - B.x0)), w = u * (B.x1 - B.x0), h = u * (B.y1 - B.y0);
    return INTK.plano(B, { x: cx - w / 2, y: top, w, h });
  };
  // Simpson (exacto para los polinomios de grado ≤ 3 de estos tanques).
  const integra = (f, a, b, n = 60) => {
    if (!(b > a)) return 0;
    const h = (b - a) / n; let s = f(a) + f(b);
    for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
    return s * h / 3;
  };
  // Tanque de paredes rectas (vista de lado), agua hasta h y regla de alturas.
  const paredes = (K, P, R, H) => K.pl([[P.X(-R), P.Y(H)], [P.X(-R), P.Y(0)], [P.X(R), P.Y(0)], [P.X(R), P.Y(H)]], 'lm gr');
  const regla = (K, P, x, y1, dy = 1) => {
    let h = K.l(P.X(x), P.Y(0), P.X(x), P.Y(y1), 'lm');
    for (let y = 0; y <= y1 + 1e-9; y += dy) h += K.l(P.X(x) - 3, P.Y(y), P.X(x) + 3, P.Y(y), 'lm') + K.t(P.X(x) + 7, P.Y(y) + 4, N(y), 's tm', 'start');
    return h + K.t(P.X(x), P.Y(y1) - 8, 'y (m)', 's tm');
  };
  // Tubo de salida: sube por dentro del tanque desde el fondo y sale por la izquierda a la altura ys.
  const tubo = (K, P, xt, ys, xs) => K.l(P.X(xt), P.Y(0.25), P.X(xt), P.Y(ys), 'lm gr') + K.l(P.X(xt), P.Y(ys), P.X(xs), P.Y(ys), 'lm gr')
    + K.c(P.X(xs), P.Y(ys), 4, 'fk') + K.t(P.X(xs), P.Y(ys) - 9, 'salida', 's tm');

  // ------------------------------------------------------------------------------------ cuánto sube cada capa
  // Tanque recto de alto H, lleno, con la salida s metros por encima del borde. Se arrastra la capa hasta la que recorre d metros.
  //   params { H, R, s, d, ini, sol, trampas: { y: aviso }, mira: [recorre de más, recorre de menos], ok }
  const p1 = p => cuadro({ x0: -p.R - 1.4, x1: p.R + 2, y0: -0.5, y1: p.H + p.s + 0.9 }, 170, 26, 214);
  XG.figura('bombea-recorrido-capa', {
    ini: p => ({ y: p.ini }),
    manijas: p => { const P = p1(p); return [{ k: 'y', min: 0.5, max: p.H, paso: 0.5, rot: () => 'y', en: v => [P.X(p.R), P.Y(v.y)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.y === p.sol,
    sol: p => ({ y: p.sol }),
    texto: p => `La capa a la altura $y = ${p.sol}$: recorre $${p.H + p.s} - ${p.sol} = ${p.d}$ m`,
    alto: () => 250, pie: 'Arrastra la capa hacia arriba o hacia abajo.',
    dib(v, K, p, f) {
      const P = p1(p), top = p.H + p.s, rec = top - v.y, bien = v.y === p.sol, xa = p.R * 0.45;
      let h = K.r(P.X(-p.R), P.Y(p.H), P.X(p.R) - P.X(-p.R), P.Y(0) - P.Y(p.H), 'fa', 0) + paredes(K, P, p.R, p.H)
        + tubo(K, P, -p.R * 0.6, top, -p.R - 0.9) + regla(K, P, p.R + 1.1, top)
        + K.l(P.X(-p.R - 0.9), P.Y(top), P.X(p.R + 1.1), P.Y(top), 'lm d')
        + K.r(P.X(-p.R), P.Y(v.y + 0.14), P.X(p.R) - P.X(-p.R), P.Y(v.y - 0.14) - P.Y(v.y + 0.14), 'fk', 1)
        + K.t(8, 16, `meta: la capa que recorre ${N(p.d)} m`, 's ta', 'start');
      return h + K.f(f, K.ar(P.X(xa), P.Y(v.y) - 4, P.X(xa), P.Y(top) + 3, `${bien ? 'lo' : 'lf'} gr`)
        + K.t(P.X(xa) + 8, P.Y((v.y + top) / 2) + 4, `sube ${N(rec)} m`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `La capa en $y = ${v.y}$ sube hasta $y = ${p.H + p.s}$: recorre $${p.H + p.s} - ${v.y} = ${T(p.H + p.s - v.y)}$ m`,
    aviso: (v, p) => p.trampas[v.y] || (p.H + p.s - v.y > p.d ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------ el radio de la capa en un cono
  // Cono con la punta abajo (alto H, radio R arriba); la pared está tapada. Se arrastra el borde de la capa de altura yc hasta su
  // radio; al comprobar aparece la pared y los triángulos semejantes.   params { H, R, yc, ini, sol, max, trampas, mira, ok }
  const p2 = p => cuadro({ x0: -p.R - 1.9, x1: p.R + 1.3, y0: -0.7, y1: p.H + 1 }, 170, 12, 214);
  XG.figura('bombea-radio-cono', {
    ini: p => ({ r: p.ini }),
    manijas: p => { const P = p2(p); return [{ k: 'r', min: 0.5, max: p.max, paso: 0.5, rot: () => 'r', en: v => [P.X(v.r), P.Y(p.yc)], de: x => P.x(x) }]; },
    ok: (v, p) => v.r === p.sol,
    sol: p => ({ r: p.sol }),
    texto: p => `$\\tfrac{r}{${p.yc}} = \\tfrac{${p.R}}{${p.H}}$, así que $r = ${p.sol}$ m y $A(${p.yc}) = \\pi \\cdot ${p.sol}^2$`,
    alto: () => 240, pie: 'Arrastra el borde de la capa: la pared del tanque está tapada.',
    dib(v, K, p, f) {
      const P = p2(p), bien = v.r === p.sol, rv = p.R * p.yc / p.H;
      let h = K.l(P.X(-p.R), P.Y(p.H), P.X(p.R), P.Y(p.H), 'lm gr') + K.l(P.X(0), P.Y(0), P.X(0), P.Y(p.H), 'lm d')
        + K.c(P.X(0), P.Y(0), 4, 'fk') + K.t(P.X(0) + 8, P.Y(0) + 12, 'punta', 's tm', 'start')
        + K.t(P.X(p.R / 2), P.Y(p.H) - 8, `radio ${N(p.R)} m`, 's tm')
        + K.l(P.X(-p.R - 1.2), P.Y(0), P.X(-p.R - 1.2), P.Y(p.H), 'lm') + K.t(P.X(-p.R - 1.2) - 4, P.Y(p.H / 2), `${N(p.H)} m`, 's tm', 'end')
        + K.l(P.X(-p.R - 1.2) - 3, P.Y(0), P.X(-p.R - 1.2) + 3, P.Y(0), 'lm') + K.l(P.X(-p.R - 1.2) - 3, P.Y(p.H), P.X(-p.R - 1.2) + 3, P.Y(p.H), 'lm')
        + K.t(P.X(0) - 6, P.Y(p.yc) - 8, `y = ${N(p.yc)}`, 's ta', 'end')
        + K.r(P.X(-v.r), P.Y(p.yc) - 3, P.X(v.r) - P.X(-v.r), 6, 'fk', 2);
      h += K.f(f, K.l(P.X(0), P.Y(0), P.X(-p.R), P.Y(p.H), 'lg gr') + K.l(P.X(0), P.Y(0), P.X(p.R), P.Y(p.H), 'lg gr')
        + K.l(P.X(0), P.Y(p.yc), P.X(rv), P.Y(p.yc), 'lo gr')
        + K.t(P.X(0) - 6, P.Y(p.yc) + 18, `r = ${N(p.R)}·${N(p.yc)}/${N(p.H)} = ${N(rv)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return h;
    },
    lee: (v, p) => `$r = ${p.R} \\cdot \\tfrac{${p.yc}}{${p.H}} = ${T(p.R * p.yc / p.H)}$ m; tu radio: $${v.r}$ m`,
    aviso: (v, p) => p.trampas[v.r] || (v.r < p.sol ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------ armar la integral de una esfera a medias
  // Esfera de radio R (centro en y = R) con agua hasta y = h; la salida arriba, en y = 2R. Se arrastran el radio² de la capa, lo que
  // sube y el límite de arriba.   params { R, h, ys, W (TeX del resultado), metas, fichas, trampas, mira, ok }
  const p3 = p => cuadro({ x0: -p.R - 0.6, x1: p.R + 0.6, y0: -0.4, y1: 2 * p.R + 0.9 }, 88, 10, 160, 160);
  const SL3 = [46, 108, 170].map(y => ({ x: 258, y, w: 136, h: 34 }));
  XG.rotula('bombea-arma-integral', {
    slots: () => SL3, fichas: p => p.fichas, metas: p => p.metas, alto: () => 232,
    texto: p => `$W = \\rho g \\int_0^{${p.metas[2]}} \\pi\\,[${p.metas[0].replace(/−/g, '-').replace('²', '^2')}]\\,(${p.metas[1].replace(/−/g, '-')})\\,dy = ${p.W}\\,\\pi \\rho g$`,
    fondo(K, p, f) {
      const P = p3(p), R = p.R, rr = y => Math.sqrt(Math.max(0, R * R - (y - R) ** 2)), der = [], izq = [];
      for (let i = 0; i <= 24; i++) { const y = p.h * i / 24; der.push([P.X(rr(y)), P.Y(y)]); izq.push([P.X(-rr(y)), P.Y(y)]); }
      const cy = P.Y(R), cx = P.X(0), ru = P.X(R) - P.X(0), rs = rr(p.ys);
      let h = K.p([...der, ...izq.reverse()], 'fa') + `<circle class="xl lm gr" cx="${K.n(cx)}" cy="${K.n(cy)}" r="${K.n(ru)}"/>`
        + K.l(P.X(0), P.Y(2 * R), P.X(0), P.Y(2 * R + 0.6), 'lm gr') + K.c(P.X(0), P.Y(2 * R + 0.6), 4, 'fk') + K.t(P.X(0) + 8, P.Y(2 * R + 0.6) + 4, 'salida', 's tm', 'start')
        + K.c(cx, cy, 2.5, 'fk') + K.t(cx + 6, cy - 4, `centro y = ${N(R)}`, 's tm', 'start')
        + K.r(P.X(-rs), P.Y(p.ys) - 3, P.X(rs) - P.X(-rs), 6, 'fk', 2) + K.t(P.X(-rs) - 4, P.Y(p.ys) + 4, 'y', 's ta', 'end')
        + K.ar(P.X(-0.5), P.Y(p.ys) - 4, P.X(-0.5), P.Y(2 * R) + 4, 'lm d')
        + K.t(P.X(0), P.Y(-0.4) + 14, `agua hasta y = ${N(p.h)}`, 's tm');
      h += [['radio² de la capa', 24], ['cuánto sube', 86], ['límite de arriba', 148]].map(([s, y]) => K.t(258, y, s, 's tm')).join('');
      h += K.t(170, 214, 'W = ρg ∫ π · (radio²) · (sube) dy, de y = 0 al límite', 's ta');
      return h + K.f(f, K.l(cx, cy, P.X(rs), P.Y(p.ys), 'lo') + K.l(cx, cy, cx, P.Y(p.ys), 'lo gr') + K.l(cx, P.Y(p.ys), P.X(rs), P.Y(p.ys), 'lo gr')
        + K.t(P.X(rs / 2), P.Y(p.ys) + 14, 'r', 's to') + K.t(cx - 4, (cy + P.Y(p.ys)) / 2 + 4, 'y − 3', 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------------ hasta dónde llenarlo: el trabajo y el nivel
  // Cilindro de radio R y alto H; el agua llega hasta h y se bombea hasta el borde. Se arrastra el nivel hasta que vaciarlo cueste
  // meta·ρgπ. Al comprobar se llena el medidor de trabajo.   params { R, H, meta, ini, sol, trampas, mira: [falta, sobra], ok }
  const W4 = (p, h) => p.R * p.R * (p.H * h - h * h / 2);
  const p4 = p => cuadro({ x0: -p.R - 0.8, x1: p.R + 1.6, y0: -0.4, y1: p.H + 0.8 }, 110, 12, 218, 200);
  XG.figura('bombea-nivel-trabajo', {
    ini: p => ({ h: p.ini }),
    manijas: p => { const P = p4(p); return [{ k: 'h', min: 0.5, max: p.H, paso: 0.5, rot: () => 'h', en: v => [P.X(p.R), P.Y(v.h)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.h === p.sol,
    sol: p => ({ h: p.sol }),
    texto: p => `$h = ${p.sol}$: $${p.R === 1 ? '' : `${p.R * p.R}`}\\rho g \\pi \\int_0^{${p.sol}} (${p.H} - y)\\,dy = ${T(p.meta)}\\,\\rho g \\pi$`,
    alto: () => 250, pie: 'Arrastra el nivel del agua.',
    dib(v, K, p, f) {
      const P = p4(p), Wf = W4(p, p.H), Wv = W4(p, v.h), bien = v.h === p.sol;
      let h = K.r(P.X(-p.R), P.Y(v.h), P.X(p.R) - P.X(-p.R), P.Y(0) - P.Y(v.h), 'fa', 0) + paredes(K, P, p.R, p.H) + regla(K, P, p.R + 0.8, p.H);
      for (let y = 0.5; y < v.h - 1e-9; y += 1) h += K.ar(P.X(-p.R * 0.5), P.Y(y), P.X(-p.R * 0.5), P.Y(p.H) + 2, 'lm d');
      h += K.t(8, 16, `meta: W = ${N(p.meta)} ρgπ`, 's ta', 'start');
      // Medidor: de 0 al trabajo con el tanque lleno.
      const M = { x: 250, y: 36, w: 34, h: 190 }, yM = w => M.y + M.h - w / Wf * M.h;
      h += K.r(M.x, M.y, M.w, M.h, 'fn', 3) + K.t(M.x + M.w / 2, M.y + M.h + 16, 'trabajo', 's tm')
        + K.l(M.x - 6, yM(p.meta), M.x + M.w + 6, yM(p.meta), 'lo gr') + K.t(M.x - 8, yM(p.meta) + 4, N(p.meta), 's to', 'end')
        + K.t(M.x + M.w / 2, M.y - 8, `lleno: ${N(Wf)}`, 's tm');
      return h + K.f(f, K.r(M.x, yM(Wv), M.w, M.y + M.h - yM(Wv), bien ? 'fo' : 'fF', 2)
        + K.t(M.x + M.w + 6, yM(Wv) + 4, N(Wv), `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$W = ${p.R === 1 ? '' : `${p.R * p.R}`}\\rho g \\pi \\int_0^{${v.h}} (${p.H} - y)\\,dy = ${T(W4(p, v.h))}\\,\\rho g \\pi$`,
    aviso: (v, p) => p.trampas[v.h] || (W4(p, v.h) < p.meta ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------ la salida más alta: cuánto cuesta el tubo
  // Cilindro de radio R y alto H, lleno; la salida está s metros sobre el borde. Se arrastra la salida hasta que el trabajo sea
  // meta·ρgπ. Al comprobar, el medidor separa lo que cuesta llegar al borde y lo que cuesta el tubo.
  //   params { R, H, meta, ini, sol, max, trampas, mira: [falta, sobra], ok }
  const W5 = (p, s) => p.R * p.R * (p.H * (p.H + s) - p.H * p.H / 2);
  const p5 = p => cuadro({ x0: -p.R - 1.6, x1: p.R + 1.4, y0: -0.4, y1: p.H + p.max + 0.8 }, 110, 12, 218, 200);
  XG.figura('bombea-tubo-alto', {
    ini: p => ({ s: p.ini }),
    manijas: p => { const P = p5(p); return [{ k: 's', min: 0, max: p.max, paso: 0.5, rot: () => 's', en: v => [P.X(-p.R - 1.1), P.Y(p.H + v.s)], de: (x, y) => P.y(y) - p.H }]; },
    ok: (v, p) => v.s === p.sol,
    sol: p => ({ s: p.sol }),
    texto: p => `$s = ${p.sol}$: $\\rho g \\pi \\int_0^{${p.H}} (${p.H + p.sol} - y)\\,dy = ${T(p.meta)}\\,\\rho g \\pi$`,
    alto: () => 250, pie: 'Arrastra la salida del tubo hacia arriba.',
    dib(v, K, p, f) {
      const P = p5(p), top = p.H + v.s, Wv = W5(p, v.s), bien = v.s === p.sol, Wb = W5(p, 0), Wmax = W5(p, p.max);
      let h = K.r(P.X(-p.R), P.Y(p.H), P.X(p.R) - P.X(-p.R), P.Y(0) - P.Y(p.H), 'fa', 0) + paredes(K, P, p.R, p.H)
        + regla(K, P, p.R + 0.6, p.H + p.max) + K.l(P.X(-p.R * 0.5), P.Y(0.2), P.X(-p.R * 0.5), P.Y(top), 'lm gr')
        + K.l(P.X(-p.R * 0.5), P.Y(top), P.X(-p.R - 1.1), P.Y(top), 'lm gr') + K.t(P.X(-p.R - 1.1), P.Y(top) - 20, 'salida', 's tm')
        + K.t(8, 16, `meta: W = ${N(p.meta)} ρgπ`, 's ta', 'start');
      const M = { x: 250, y: 36, w: 34, h: 190 }, yM = w => M.y + M.h - w / Wmax * M.h;
      h += K.r(M.x, M.y, M.w, M.h, 'fn', 3) + K.t(M.x + M.w / 2, M.y + M.h + 16, 'trabajo', 's tm')
        + K.l(M.x - 6, yM(p.meta), M.x + M.w + 6, yM(p.meta), 'lo gr') + K.t(M.x - 8, yM(p.meta) + 4, N(p.meta), 's to', 'end');
      return h + K.f(f, K.r(M.x, yM(Wb), M.w, M.y + M.h - yM(Wb), 'fa', 2) + K.r(M.x, yM(Wv), M.w, yM(Wb) - yM(Wv), bien ? 'fo' : 'fF', 2)
        + K.t(M.x + M.w + 6, (yM(Wb) + M.y + M.h) / 2 + 4, 'al borde', 's tm', 'start')
        + K.t(M.x + M.w + 6, yM(Wv) + 4, `${N(Wv)}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$W = \\rho g \\pi \\int_0^{${p.H}} (${p.H + v.s} - y)\\,dy = ${T(W5(p, 0))} + ${T(W5(p, v.s) - W5(p, 0))} = ${T(W5(p, v.s))}$ (en $\\rho g \\pi$)`,
    aviso: (v, p) => p.trampas[v.s] || (W5(p, v.s) < p.meta ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------ qué capa cuesta más
  // Cono con la punta abajo (alto H, radio R arriba) partido en capas de 1 m; la salida está en y = top. Se arrastra el marcador a
  // la capa que aporta más trabajo. Al comprobar salen las barras del trabajo de cada capa.
  //   params { H, R, top, ini, sol, trampas, mira, ok }
  const capaW = (p, a) => integra(y => (p.R * y / p.H) ** 2 * (p.top - y), a, a + 1);   // en ρgπ
  const p6 = p => cuadro({ x0: -p.R - 0.6, x1: p.R + 5.4, y0: -0.4, y1: p.top + 0.6 }, 170, 14, 196);
  XG.figura('bombea-capa-mayor', {
    ini: p => ({ c: p.ini }),
    manijas: p => { const P = p6(p); return [{ k: 'c', min: 0.5, max: p.H - 0.5, paso: 1, rot: () => '◂', en: v => [P.X(p.R + 0.6), P.Y(v.c)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.c === p.sol,
    sol: p => ({ c: p.sol }),
    texto: p => `La capa de ${p.sol - 0.5} a ${p.sol + 0.5} m: $\\rho g \\pi \\int_{${p.sol - 0.5}}^{${p.sol + 0.5}} \\left(\\tfrac{${p.R}y}{${p.H}}\\right)^2 (${p.top} - y)\\,dy \\approx ${T(Math.round(capaW(p, p.sol - 0.5) * 100) / 100)}\\,\\rho g \\pi$`,
    alto: () => 230, pie: 'Arrastra el marcador a una capa.',
    dib(v, K, p, f) {
      const P = p6(p), rr = y => p.R * y / p.H, ws = [];
      let h = '';
      for (let k = 0; k < p.H; k++) {
        const a = k, b = k + 1, sel = Math.abs(k + 0.5 - v.c) < 1e-9;
        h += K.p([[P.X(-rr(a)), P.Y(a)], [P.X(rr(a)), P.Y(a)], [P.X(rr(b)), P.Y(b)], [P.X(-rr(b)), P.Y(b)]], sel ? 'fk' : 'fa');
        ws.push(capaW(p, a));
      }
      for (let k = 1; k < p.H; k++) h += K.l(P.X(-rr(k)), P.Y(k), P.X(rr(k)), P.Y(k), 'lr');
      h += K.l(P.X(0), P.Y(0), P.X(-p.R), P.Y(p.H), 'lm gr') + K.l(P.X(0), P.Y(0), P.X(p.R), P.Y(p.H), 'lm gr')
        + K.l(P.X(0), P.Y(p.H), P.X(0), P.Y(p.top), 'lm gr') + K.c(P.X(0), P.Y(p.top), 4, 'fk') + K.t(P.X(0) + 8, P.Y(p.top) + 4, 'salida', 's tm', 'start')
        + K.ar(P.X(-rr(v.c) * 0.4), P.Y(v.c), P.X(-rr(v.c) * 0.4), P.Y(p.top) + 3, 'lm d')
        + K.t(P.X(-p.R), P.Y(p.H) - 8, `radio ${N(p.R)} m`, 's tm', 'start');
      const mx = Math.max(...ws), bx = p.R + 1.4, L = 3.8;
      h += K.t(P.X(bx), P.Y(p.top) + 4, 'trabajo de cada capa', 's tm', 'start');
      return h + K.f(f, ws.map((w, k) => { const sel = Math.abs(k + 0.5 - v.c) < 1e-9, best = Math.abs(k + 0.5 - p.sol) < 1e-9;
        return K.r(P.X(bx), P.Y(k + 0.85), P.X(bx + L * w / mx) - P.X(bx), P.Y(k + 0.15) - P.Y(k + 0.85), best ? 'fo' : sel ? 'fF' : 'fn', 2)
          + K.t(P.X(bx + L * w / mx) + 4, P.Y(k + 0.5) + 4, N(w, 1), `s ${best ? 'to' : sel ? 'tf' : 'tm'}`, 'start'); }).join(''));
    },
    lee: (v, p) => `La capa de $${v.c - 0.5}$ a $${v.c + 0.5}$ m: $\\approx ${T(Math.round(capaW(p, v.c - 0.5) * 100) / 100)}\\,\\rho g \\pi$`,
    aviso: (v, p) => p.trampas[v.c] || p.mira,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------ en movimiento: el motor que vacía el tanque
  // Un motor de P vatios saca el agua (ρg = 10 000 N/m³). Se fijan los minutos que debe estar encendido y al soltar corre el
  // tiempo: el trabajo se acumula a P julios por segundo y el agua baja desde arriba (la capa de arriba sale primero).
  //   tiro { q, forma: 'caja' | 'piramide', a (ancho de la caja o lado de arriba de la pirámide), b (fondo de la caja), H, h, s, P, T, cuenta, otra }
  const RG = 10000, CT = { x: 14, y: 12, w: 150, h: 176 };
  const area7 = (t, y) => (t.forma === 'caja' ? t.a * t.b : (t.a * y / t.H) ** 2);
  const ancho7 = (t, y) => (t.forma === 'caja' ? t.a : t.a * y / t.H);
  const arriba7 = (t, l) => RG * integra(y => area7(t, y) * (t.H + t.s - y), l, t.h);   // trabajo para sacar el agua de l a h
  const W7 = t => arriba7(t, 0);
  const nivel7 = (t, w) => { if (w >= W7(t)) return 0; let lo = 0, hi = t.h; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (arriba7(t, m) > w) lo = m; else hi = m; } return (lo + hi) / 2; };
  const pl7 = t => cuadro({ x0: -t.a / 2 - 1.3, x1: t.a / 2 + 0.6, y0: -0.3, y1: t.H + t.s + 0.6 }, CT.x + CT.w / 2, CT.y, CT.h, CT.w);
  XG.tiros('bombea-motor-tanque', {
    perilla: () => ({ et: 'minutos que el motor está encendido', min: 0, max: 12, cara: v => v, lee: v => `${v} min` }),
    meta: t => t.T, alto: 200, ms: 2000, pie: 'Fija los minutos y suelta: el motor arranca.',
    dib(t, v, K, p, f) {
      const P = pl7(t), seg = v == null ? 0 : v * 60 * f, hecho = t.P * seg, l = Math.min(t.h, nivel7(t, hecho)), w = y => ancho7(t, y) / 2, top = t.H + t.s;
      let h = '';
      if (l > 1e-6) {
        const der = [], izq = [];
        for (let i = 0; i <= 12; i++) { const y = l * i / 12; der.push([P.X(w(y)), P.Y(y)]); izq.push([P.X(-w(y)), P.Y(y)]); }
        h += K.p([...der, ...izq.reverse()], 'fa');
      }
      h += K.pl([[P.X(-t.a / 2), P.Y(t.H)], [P.X(-w(0)), P.Y(0)], [P.X(w(0)), P.Y(0)], [P.X(t.a / 2), P.Y(t.H)]], 'lm gr')
        + tubo(K, P, t.forma === 'caja' ? -t.a / 4 : 0, top, -t.a / 2 - 0.9)
        + K.l(P.X(t.a / 2 + 0.3), P.Y(0), P.X(t.a / 2 + 0.3), P.Y(t.H), 'lm') + K.t(P.X(t.a / 2 + 0.3) + 4, P.Y(t.H / 2) + 4, `${N(t.H)} m`, 's tm', 'start');
      h += K.t(192, 40, `motor: ${t.P} W`, 's ta', 'start') + K.t(192, 62, `= ${t.P} J cada segundo`, 's tm', 'start');
      if (v == null) return h + K.t(192, 100, 'el agua sale por la salida', 's tm', 'start');
      h += K.t(192, 100, `t = ${N(seg / 60, 1)} min`, 's tm', 'start') + K.t(192, 122, `trabajo: ${mil(hecho)} J`, 's tm', 'start');
      const bien = v === t.T, W = W7(t), fin = f * 3 - 2;
      return h + K.f(fin, K.t(192, 150, `vaciarlo: ${mil(W)} J`, 's ta', 'start')
        + K.t(192, 172, bien ? 'vacío justo a tiempo' : t.P * v * 60 < W ? 'quedó agua' : 'sobró tiempo', `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    falla: (t, v) => { const hecho = t.P * v * 60, W = W7(t); return hecho < W ? `En ${v} min el motor hace ${mil(hecho)} J y no alcanza: vaciarlo cuesta más. Revisa cuánto sube cada capa.` : `En ${v} min el motor hace ${mil(hecho)} J: le sobra tiempo. ${t.otra || 'Revisa la distancia y hasta dónde hay agua.'}`; },
    cuenta: t => t.cuenta,
  });
})();
