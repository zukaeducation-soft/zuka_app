// Cálculo Integral · juegos de la lección int-27 «Presión de líquidos» (spec 2026-12-07-curso-calculo-integral). La presión a la
// profundidad h es P = ρgh (se mide desde la superficie); sobre una placa vertical la presión cambia con h, así que se parte en
// franjas horizontales (cada una a una sola profundidad) y F = ∫ ρg·h·w(h) dh; el resultado es ρg·h̄·A, con h̄ la profundidad del
// centro de la placa (no la de un borde). Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con las piezas XPK;
// sin lienzo ni colores propios. En todos, ρg se da en kN/m³ (agua: 10, con g = 10), las fuerzas en kN y las presiones en kPa.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  const ok2 = (a, b) => Math.abs(a - b) < 1e-9;
  // Simpson con n pares (exacta para polinomios de grado ≤ 3).
  const simpson = (g, a, b, n = 200) => {
    if (!(b > a)) return 0;
    const dx = (b - a) / n; let s = g(a) + g(b);
    for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * g(a + i * dx);
    return s * dx / 3;
  };
  // Placa con ancho lineal: w(h) va de wa a la profundidad a hasta wb a la profundidad b.
  const ancho = p => h => p.wa + (p.wb - p.wa) * (h - p.a) / (p.b - p.a);
  const areaP = p => (p.wa + p.wb) * (p.b - p.a) / 2;
  const momento = p => simpson(h => h * ancho(p)(h), p.a, p.b, 2);   // ∫ h w(h) dh, exacta
  // Agua: un rectángulo claro con su superficie; y una regla de profundidad (0 arriba) a la izquierda.
  const agua = (K, x0, x1, ys, yb) => K.r(x0, ys, x1 - x0, yb - ys, 'fh', 0) + K.l(x0, ys, x1, ys, 'la gr');
  const regla = (K, x, Y, d0, d1, paso = 1, u = 'm') => {
    let h = K.l(x, Y(d0), x, Y(d1), 'lm');
    for (let d = d0; d <= d1 + 1e-9; d += paso) h += K.l(x - 3, Y(d), x + 3, Y(d), 'lm') + K.t(x - 6, Y(d) + 4, `${N(d)}${d === d0 ? ` ${u}` : ''}`, 's tm', 'end');
    return h;
  };
  const marca = (bien, s) => `s ${bien ? 'to' : 'tf'}`;

  // ------------------------------------------------------------------------------- la presión crece con la profundidad: P = ρgh
  // Un sensor se arrastra dentro de un tanque; la profundidad se lee en la regla (desde la superficie). Hay que dejarlo donde la
  // presión del líquido es P. Al comprobar se pinta la columna de líquido que pesa encima y sale la lectura.
  //   params { liq, rg (ρg en kN/m³), P (kPa), H (hondo del tanque), sol, ini, ok }
  const Y1 = p => d => 44 + d * 184 / p.H;
  XG.figura('presion-profundidad', {
    ini: p => ({ h: p.ini }),
    manijas: p => { const Y = Y1(p); return [{ k: 'h', min: 0, max: p.H, paso: 0.5, en: v => [180, Y(v.h)], de: (x, y) => (y - 44) * p.H / 184 }]; },
    ok: (v, p) => v.h === p.sol,
    sol: p => ({ h: p.sol }),
    texto: p => `$h = \\tfrac{P}{\\rho g} = \\tfrac{${p.P}}{${p.rg}} = ${p.sol}$ m bajo la superficie`,
    alto: () => 250, pie: 'Arrastra el sensor: la regla mide la profundidad.',
    dib(v, K, p, f) {
      const Y = Y1(p), P = p.rg * v.h, bien = v.h === p.sol;
      let h = K.t(8, 16, `${p.liq}: ρg = ${N(p.rg)} kN/m³`, 's ta', 'start') + K.t(332, 16, `meta: P = ${N(p.P)} kPa`, 's ta', 'end')
        + agua(K, 110, 250, Y(0), Y(p.H)) + K.l(110, Y(0) - 14, 110, Y(p.H), 'lm gr') + K.l(250, Y(0) - 14, 250, Y(p.H), 'lm gr') + K.l(110, Y(p.H), 250, Y(p.H), 'lm gr')
        + regla(K, 92, Y, 0, p.H) + K.t(256, Y(0) - 4, 'superficie', 's tm', 'start') + K.t(256, Y(p.H) - 4, 'fondo', 's tm', 'start')
        + K.l(180, Y(0), 180, Y(v.h), 'lm d') + K.t(206, Y(v.h) + 4, `h = ${N(v.h)} m`, 's tm', 'start');
      h += K.f(f, K.r(168, Y(0), 24, Y(v.h) - Y(0), 'fa', 0)
        + K.t(332, 36, `P = ${N(p.rg)} · ${N(v.h)} = ${N(P)} kPa ${bien ? '✓' : '✗'}`, marca(bien), 'end'));
      return h;
    },
    lee: (v, p) => `$h = ${T(v.h)}$ m: $P = \\rho g\\,h = ${p.rg} \\cdot ${T(v.h)} = ${T(p.rg * v.h)}$ kPa`,
    aviso: (v, p) => {
      if (v.h === p.H - p.sol) return 'Contaste la profundidad desde el fondo. La presión la hace el líquido que hay encima: h se mide desde la superficie hacia abajo.';
      if (p.rg !== 10 && ok2(v.h, p.P / 10)) return `Con ${N(v.h)} m tendrías ${N(p.P)} kPa en agua (ρg = 10), pero el líquido es ${p.liq}, con ρg = ${N(p.rg)}: ${p.rg < 10 ? 'pesa menos y hay que bajar más' : 'pesa más y hay que bajar menos'}.`;
      const P = p.rg * v.h;
      return `A ${N(v.h)} m la presión es ${N(p.rg)} · ${N(v.h)} = ${N(P)} kPa: ${P < p.P ? 'todavía falta bajar' : 'te pasaste'}. Despeja h de P = ρg·h.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- una franja horizontal: ρg·h·w(h) y dónde pesa más
  // Una placa triangular (base arriba, punta abajo) bajo el agua. Se arrastra una franja horizontal: toda ella está a la misma
  // profundidad h y tiene ancho w(h). Hay que dejarla donde soporta la mayor fuerza por metro de alto, ρg·h·w(h). Al comprobar
  // sale, a la derecha, el perfil de ρg·h·w para todas las profundidades.   params { a, b (profundidad de la base y la punta), B
  //   (ancho de la base), rg, sol, ini, tw (w(h) en TeX), ok }
  const Y2 = d => 40 + 44 * d;
  const w2 = p => h => p.B * (p.b - h) / (p.b - p.a);
  XG.figura('presion-franja', {
    ini: p => ({ h: p.ini }),
    manijas: p => [{ k: 'h', min: p.a, max: p.b, paso: 0.25, en: v => [214, Y2(v.h)], de: (x, y) => (y - 40) / 44 }],
    ok: (v, p) => v.h === p.sol,
    sol: p => ({ h: p.sol }),
    texto: p => `$\\rho g\\,h\\,w(h) = ${p.rg}\\,h \\cdot ${p.tw}$ es máxima en $h = ${p.sol}$ m`,
    alto: () => 250, pie: 'Arrastra la franja: toda ella está a la misma profundidad.',
    dib(v, K, p, f) {
      const W = w2(p), X = u => 128 + 26 * u, w = W(v.h), bien = v.h === p.sol, G = h => p.rg * h * W(h);
      let mx = 0; for (let i = 0; i <= 60; i++) mx = Math.max(mx, G(p.a + (p.b - p.a) * i / 60));
      const XB = q => 238 + 88 * q / mx;
      let h = agua(K, 36, 226, Y2(0), 236) + regla(K, 30, Y2, 0, 4)
        + K.p([[X(-p.B / 2), Y2(p.a)], [X(p.B / 2), Y2(p.a)], [X(0), Y2(p.b)]], 'fg')
        + K.r(X(-w / 2), Y2(v.h) - 4, X(w / 2) - X(-w / 2), 8, 'fo', 0) + K.l(X(w / 2), Y2(v.h), 214, Y2(v.h), 'lm d')
        + K.t(8, 16, 'Placa con la punta abajo', 's ta', 'start') + K.t(332, 16, `h = ${N(v.h)} m, w = ${N(w)} m`, 's tm', 'end');
      const perfil = []; for (let i = 0; i <= 60; i++) { const hh = p.a + (p.b - p.a) * i / 60; perfil.push([XB(G(hh)), Y2(hh)]); }
      h += K.f(f, K.l(238, Y2(p.a), 238, Y2(p.b), 'lm') + K.pl(perfil, 'la gr') + K.c(XB(G(v.h)), Y2(v.h), 4, bien ? 'fo' : 'ff')
        + K.t(332, 34, `ρg·h·w = ${N(G(v.h), 1)} kN/m ${bien ? '✓' : '✗'}`, marca(bien), 'end'));
      return h;
    },
    lee: (v, p) => `$h = ${T(v.h)}$, $w = ${T(w2(p)(v.h))}$: $\\rho g\\,h\\,w = ${T(p.rg * v.h * w2(p)(v.h))}$ kN por metro de alto`,
    aviso: (v, p) => {
      if (v.h >= p.b - 0.5) return 'Abajo la presión es la mayor, pero la franja es tan angosta que casi no tiene área: soporta poco.';
      if (v.h <= p.a + 0.25) return 'Arriba la franja es la más ancha, pero ahí la presión es la menor: no es la que más soporta.';
      if (v.h === (p.a + p.b) / 2) return 'Es la mitad de la placa, pero no la franja que más soporta: compara el producto h·w un poco más arriba.';
      return `Ahí ρg·h·w vale ${N(p.rg * v.h * w2(p)(v.h), 1)} kN por metro. ${v.h < p.sol ? 'Más abajo' : 'Más arriba'} el producto h·w todavía crece.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------ armar la integral: límites, profundidad y ancho
  // Una compuerta con forma de trapecio en la pared de un canal. Se arrastran a F = ρg ∫ □→□ (□)(□) dh los límites (las
  // profundidades de sus bordes), la profundidad de la franja y su ancho. Al comprobar se pinta una franja y sale la fuerza.
  //   params { a, b, wa, wb, rg, metas, fichas, trampas, mira: [4], tF (fuerza en texto), tw, ok }
  const Y3 = d => 26 + 34 * d;
  XG.rotula('presion-arma', {
    slots: () => [{ x: 70, y: 206, w: 46, h: 30 }, { x: 70, y: 168, w: 46, h: 30 }, { x: 150, y: 187, w: 70, h: 36 }, { x: 250, y: 187, w: 82, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 228,
    texto: p => `$F = ${p.rg} \\int_{${p.a}}^{${p.b}} h\\,(${p.tw})\\,dh = ${p.tF}$ kN`,
    fondo(K, p, f) {
      const W = h => p.wa + (p.wb - p.wa) * (h - p.a) / (p.b - p.a), X = u => 200 + 22 * u;
      let h = agua(K, 40, 320, Y3(0), Y3(3.6)) + regla(K, 34, Y3, 0, 3)
        + K.p([[X(-p.wa / 2), Y3(p.a)], [X(p.wa / 2), Y3(p.a)], [X(p.wb / 2), Y3(p.b)], [X(-p.wb / 2), Y3(p.b)]], 'fg')
        + K.t(X(p.wa / 2) + 6, Y3(p.a) + 4, `${N(p.wa)} m`, 's tm', 'start') + K.t(X(p.wb / 2) + 6, Y3(p.b) + 4, `${N(p.wb)} m`, 's tm', 'start')
        + K.t(332, 16, `ρg = ${N(p.rg)} kN/m³`, 's ta', 'end');
      h += K.t(8, 192, `${p.rg}`, 'ta', 'start') + K.t(32, 196, '∫', 'ta') + K.t(110, 192, '(', 'ta') + K.t(193, 192, ')(', 'ta') + K.t(296, 192, ') dh', 'ta', 'start');
      const m = (p.a + p.b) / 2;
      return h + K.f(f, K.r(X(-W(m) / 2), Y3(m) - 4, 22 * W(m), 8, 'fo', 0) + K.l(X(W(m) / 2) + 2, Y3(m), 300, Y3(m), 'lm d')
        + K.t(332, Y3(m) - 6, 'h desde arriba', 's to', 'end') + K.t(332, 140, `F = ${p.fF} kN`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------------- la profundidad del centro: F = ρg·h̄·A, no la de un borde
  // Una placa de ancho lineal bajo el agua. Se arrastra una línea de profundidad h: ¿con cuál, multiplicando ρg·h·A, sale la fuerza
  // de verdad F = ∫ ρg·h·w dh? Al comprobar salen las dos cuentas y el centro de la placa.
  //   params { a, b, wa, wb, rg, sol, ini, mx (fondo de la regla), forma, ok }
  const Y4 = d => 36 + 38 * d;
  XG.figura('presion-centro', {
    ini: p => ({ h: p.ini }),
    manijas: p => [{ k: 'h', min: 0, max: p.mx, paso: 0.25, en: v => [300, Y4(v.h)], de: (x, y) => (y - 36) / 38 }],
    ok: (v, p) => v.h === p.sol,
    sol: p => ({ h: p.sol }),
    texto: p => `$\\bar h = \\tfrac{1}{A}\\int_{${p.a}}^{${p.b}} h\\,w(h)\\,dh = \\tfrac{${T(momento(p))}}{${T(areaP(p))}} = ${p.sol}$ m, y $F = \\rho g\\,\\bar h\\,A = ${T(p.rg * momento(p))}$ kN`,
    alto: () => 250, pie: 'Arrastra la línea a la profundidad que, por el área, da la fuerza.',
    dib(v, K, p, f) {
      const X = u => 150 + 30 * u, A = areaP(p), F = p.rg * momento(p), Fh = p.rg * v.h * A, bien = v.h === p.sol;
      let h = agua(K, 40, 316, Y4(0), Y4(p.mx)) + regla(K, 34, Y4, 0, p.mx)
        + K.p([[X(-p.wa / 2), Y4(p.a)], [X(p.wa / 2), Y4(p.a)], [X(p.wb / 2), Y4(p.b)], [X(-p.wb / 2), Y4(p.b)]], 'fg')
        + K.l(40, Y4(v.h), 316, Y4(v.h), 'lo gr d') + K.t(276, Y4(v.h) - 6, `h = ${N(v.h)}`, 's to', 'end')
        + K.t(8, 16, `${p.forma}: A = ${N(A)} m²`, 's ta', 'start') + K.t(332, 16, '¿ρg·h·A = F?', 's tm', 'end');
      h += K.f(f, K.c(X(0), Y4(momento(p) / A), 5, 'fo') + K.t(X(0) - 8, Y4(momento(p) / A) + 4, 'centro', 's to', 'end')
        + K.t(332, 34, `F = ${N(F, 1)} kN; ρg·h·A = ${N(Fh, 1)} kN ${bien ? '✓' : '✗'}`, marca(bien), 'end'));
      return h;
    },
    lee: (v, p) => `$\\rho g\\,h\\,A = ${p.rg} \\cdot ${T(v.h)} \\cdot ${T(areaP(p))} = ${T(p.rg * v.h * areaP(p))}$ kN; la fuerza es $${T(p.rg * momento(p))}$ kN`,
    aviso: (v, p) => {
      const A = areaP(p), F = p.rg * momento(p), Fh = p.rg * v.h * A, mid = (p.a + p.b) / 2;
      if (v.h === mid && mid !== p.sol) return 'Esa es la mitad de la altura de la placa, pero no su centro: donde la placa es más ancha hay más área y el centro se corre hacia allá.';
      if (v.h === p.a) return `Esa es la profundidad del borde de arriba: ahí la presión es la menor y ρg·h·A = ${N(Fh, 1)} kN se queda corta.`;
      if (v.h === p.b) return `Esa es la profundidad del borde de abajo: ahí la presión es la mayor y ρg·h·A = ${N(Fh, 1)} kN se pasa.`;
      return `Con h = ${N(v.h)} m sale ρg·h·A = ${N(Fh, 1)} kN, ${Fh < F ? 'menos' : 'más'} que la fuerza de verdad. Busca la profundidad del centro de la placa.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ la represa: la fuerza crece con el cuadrado de la altura
  // Un muro rectangular de ancho W contiene agua hasta la altura H. Se da la fuerza con H₀ y se pide subir el nivel hasta otra
  // fuerza. La cuña de presión crece con H y su área también. Al comprobar sale F(H) = ρg·W·H²/2.
  //   params { W, rg, H0, F (meta), sol, lin (el error de pensar que crece en línea recta), max, ini, ok }
  const Z5 = z => 226 - 23 * z;
  const F5 = (p, H) => p.rg * p.W * H * H / 2;
  XG.figura('presion-represa', {
    ini: p => ({ H: p.ini }),
    manijas: p => [{ k: 'H', min: 0.5, max: p.max, paso: 0.5, en: v => [130, Z5(v.H)], de: (x, y) => (226 - y) / 23 }],
    ok: (v, p) => v.H === p.sol,
    sol: p => ({ H: p.sol }),
    texto: p => `$F(H) = \\int_0^H ${p.rg}\\,h \\cdot ${p.W}\\,dh = ${T(p.rg * p.W / 2)}H^2$, y $${T(p.rg * p.W / 2)}H^2 = ${p.F}$ da $H = ${p.sol}$ m`,
    alto: () => 250, pie: 'Arrastra la superficie del agua.',
    dib(v, K, p, f) {
      const bien = v.H === p.sol, F = F5(p, v.H);
      let h = agua(K, 40, 236, Z5(v.H), Z5(0)) + K.r(236, Z5(p.max + 0.6), 14, Z5(0) - Z5(p.max + 0.6), 'fg', 0) + K.l(30, Z5(0), 300, Z5(0), 'lm gr')
        + K.p([[236, Z5(v.H)], [236, Z5(0)], [236 - 9 * v.H, Z5(0)]], 'fa');
      for (let z = 0; z <= p.max + 1e-9; z += 1) h += K.l(256, Z5(z), 262, Z5(z), 'lm') + K.t(266, Z5(z) + 4, `${z}${z === 0 ? ' m' : ''}`, 's tm', 'start');
      h += K.l(40, Z5(p.H0), 236, Z5(p.H0), 'lm d') + K.t(44, Z5(p.H0) - 5, `con ${N(p.H0)} m: ${N(F5(p, p.H0))} kN`, 's tm', 'start')
        + K.t(8, 16, `muro de ${N(p.W)} m de ancho`, 's ta', 'start') + K.t(332, 16, `meta: F = ${N(p.F)} kN`, 's ta', 'end')
        + K.t(152, Z5(v.H) - 8, `H = ${N(v.H)} m`, 's tm', 'start');
      h += K.f(f, K.ar(236 - 3 * v.H - 30, Z5(v.H / 3), 234, Z5(v.H / 3), 'lo gr')
        + K.t(332, 34, `F = ${N(p.rg * p.W / 2)} · ${N(v.H)}² = ${N(F)} kN ${bien ? '✓' : '✗'}`, marca(bien), 'end'));
      return h;
    },
    lee: (v, p) => `$H = ${T(v.H)}$ m: $F = ${T(p.rg * p.W / 2)} \\cdot ${T(v.H)}^2 = ${T(F5(p, v.H))}$ kN`,
    aviso: (v, p) => {
      if (v.H === p.lin) return 'Subiste la altura en la misma proporción que la fuerza, pero al subir el agua crece la presión y también el área mojada: la fuerza crece con el cuadrado de H.';
      const F = F5(p, v.H);
      return `Con H = ${N(v.H)} m la fuerza es ${N(F)} kN: ${F < p.F ? 'falta' : 'sobra'}. Recuerda que F crece con H².`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- la ventana que baja: la fuerza va con el centro
  // Una ventana cuadrada de lado L en la pared de un acuario. Se arrastra hacia abajo (su borde de arriba a la profundidad d) hasta
  // que la fuerza sea k veces la que tiene con el borde en la superficie. Al comprobar sale F = ρg·(d + L/2)·L².
  //   params { L, rg, k, sol, trap (el error de multiplicar la profundidad del borde de abajo), max, ini, ok }
  const Y6 = d => 40 + 26 * d;
  const F6 = (p, d) => p.rg * p.L * p.L * (d + p.L / 2);
  XG.figura('presion-ventana', {
    ini: p => ({ d: p.ini }),
    manijas: p => [{ k: 'd', min: 0, max: p.max, paso: 0.5, en: v => [170, Y6(v.d + p.L / 2)], de: (x, y) => (y - 40) / 26 - p.L / 2 }],
    ok: (v, p) => v.d === p.sol,
    sol: p => ({ d: p.sol }),
    texto: p => `$F(d) = ${p.rg} \\cdot ${p.L * p.L} \\cdot (d + ${T(p.L / 2)}) = ${T(p.k * F6(p, 0))}$ da $d = ${p.sol}$ m`,
    alto: () => 250, pie: 'Arrastra la ventana hacia abajo.',
    dib(v, K, p, f) {
      const s = 26 * p.L, F = F6(p, v.d), meta = p.k * F6(p, 0), bien = v.d === p.sol;
      let h = agua(K, 40, 310, Y6(0), Y6(p.max + p.L + 0.4)) + regla(K, 34, Y6, 0, p.max + p.L)
        + K.r(170 - s / 2, Y6(v.d), s, s, 'fg', 2) + K.l(170 + s / 2 + 4, Y6(v.d), 300, Y6(v.d), 'lm d')
        + K.t(304, Y6(v.d) + 4, `d = ${N(v.d)}`, 's tm', 'end')
        + K.t(8, 16, `con el borde en la superficie: ${N(F6(p, 0))} kN`, 's tm', 'start') + K.t(332, 16, `meta: ${N(meta)} kN`, 's ta', 'end');
      h += K.f(f, K.c(170, Y6(v.d + p.L / 2), 4, 'fo') + K.t(170 + s / 2 + 6, Y6(v.d + p.L / 2) + 4, `centro a ${N(v.d + p.L / 2)} m`, 's to', 'start')
        + K.t(332, 34, `F = ${N(p.rg)} · ${N(v.d + p.L / 2)} · ${N(p.L * p.L)} = ${N(F)} kN ${bien ? '✓' : '✗'}`, marca(bien), 'end'));
      return h;
    },
    lee: (v, p) => `$d = ${T(v.d)}$ m: centro a $${T(v.d + p.L / 2)}$ m y $F = ${T(F6(p, v.d))}$ kN`,
    aviso: (v, p) => {
      if (v.d === p.trap) return `Multiplicaste la profundidad del borde de abajo (de ${N(p.L)} a ${N(p.k * p.L)} m). La fuerza va con la profundidad del centro de la ventana, no con la de un borde.`;
      const F = F6(p, v.d), meta = p.k * F6(p, 0);
      return `Con el borde a ${N(v.d)} m el centro queda a ${N(v.d + p.L / 2)} m y F = ${N(F)} kN: ${F < meta ? 'falta bajar' : 'te pasaste'}.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------- en movimiento: la compuerta que se abre sola con cierta fuerza
  // Un embalse con una compuerta en el muro (de z₀ a z₁ sobre el fondo, ancho lineal de w₀ a w₁). Se fija la altura del agua y al
  // soltar el agua sube: la fuerza sobre la compuerta crece y, si llega al límite, la compuerta se abre.
  //   tiro { q, F (límite en kN), z0, z1, w0, w1, otras: { altura: aviso }, cuenta }   params { rg, tiros }
  const ZT = z => 214 - 24 * z;
  const fuerza = (t, rg, H) => {
    const w = z => t.w0 + (t.w1 - t.w0) * (z - t.z0) / (t.z1 - t.z0), top = Math.min(t.z1, H);
    return rg * simpson(z => (H - z) * w(z), t.z0, top);
  };
  XG.tiros('presion-compuerta', {
    perilla: () => ({ et: 'altura del agua sobre el fondo', min: 0, max: 7, cara: v => v, lee: v => `${v} m` }),
    meta: (t, p) => { for (let H = 1; H <= 7; H++) if (Math.abs(fuerza(t, p.rg, H) - t.F) < 1e-6) return H; return -1; },
    alto: 236, ms: 2000, pie: 'Fija la altura del agua y suelta: el embalse se llena.',
    dib(t, v, K, p, f) {
      const s = v == null ? 0 : v * f, F = fuerza(t, p.rg, s), abre = v != null && F >= t.F - 1e-6;
      const X = u => 300 + 6 * u;
      let h = K.l(30, ZT(0), 262, ZT(0), 'lm gr') + K.l(250, ZT(7.4), 250, ZT(t.z1), 'lm gr') + K.l(250, ZT(t.z0), 250, ZT(0), 'lm gr')
        + (s > 0 ? agua(K, 36, 250, ZT(s), ZT(0)) : '');
      for (let z = 1; z <= 7; z++) h += K.l(30, ZT(z), 36, ZT(z), 'lm') + K.t(26, ZT(z) + 4, `${z}`, 's tm', 'end');
      const L = 24 * (t.z1 - t.z0);
      h += abre ? K.l(250, ZT(t.z1), 250 + L * 0.7, ZT(t.z1) + L * 0.7, 'lf gr') + K.ar(250, ZT((t.z0 + Math.min(s, t.z1)) / 2), 290, ZT(t.z0) + 4, 'la')
        : K.l(250, ZT(t.z1), 250, ZT(t.z0), 'lo gr');
      // la compuerta vista de frente, a la derecha
      h += K.p([[X(-t.w0 / 2 * 4), ZT(t.z0)], [X(t.w0 / 2 * 4), ZT(t.z0)], [X(t.w1 / 2 * 4), ZT(t.z1)], [X(-t.w1 / 2 * 4), ZT(t.z1)]], 'fg')
        + K.t(300, ZT(t.z1) - 8, 'de frente', 's tm');
      h += K.t(8, 16, `se abre con ${N(t.F)} kN`, 's ta', 'start');
      if (v == null) return h;
      return h + K.t(8, 228, `agua a ${N(s, 1)} m: F = ${N(F, 1)} kN`, 's tm', 'start')
        + (f >= 1 ? K.t(332, 228, abre ? (Math.abs(F - t.F) < 1e-6 ? 'se abre justo al llegar' : 'se abrió antes') : 'sigue cerrada', 's tm', 'end') : '');
    },
    falla: (t, v, p) => {
      if (t.otras?.[v]) return t.otras[v];
      const F = fuerza(t, p.rg, v);
      return F < t.F ? `Con el agua a ${v} m la fuerza es ${N(F, 1)} kN: no alcanza los ${N(t.F)} kN.` : `Con el agua a ${v} m la fuerza ya es ${N(F, 1)} kN: la compuerta se abrió antes de que el agua llegara ahí.`;
    },
    cuenta: t => t.cuenta,
  });
})();
