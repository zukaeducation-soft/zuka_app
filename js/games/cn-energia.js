// Preicfes · Ciencias · juegos del mundo «icf-cn-energia» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`). Gravedad 10 en todo el mundo.
const CNENER = (() => {
  const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, r3 = x => Math.round(x * 1000) / 1000;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const G = 10;
  const ARR = { tile: '●', slot: 'ahí' };
  const carro = (K, x, y, cl = 'fA') => K.r(x - 9, y - 13, 18, 9, cl, 3) + K.c(x - 5, y - 3, 3, 'fk') + K.c(x + 5, y - 3, 3, 'fk');

  // ══ icf-cn-energia-1 · Energía mecánica ══

  // El péndulo con aire: sale de una altura conocida y en cada ida el aire vuelve calor una energía fija. Se ponen dos banderines:
  // hasta dónde sube en la ida y hasta dónde en la vuelta. Al comprobar, el péndulo oscila de verdad.
  const PE = { cx: 170, cy: 22, L: 150 };
  const peTh = h => Math.acos(lim(1 - h / 100, -1, 1));
  const pePos = (lado, h) => { const a = peTh(h); return [PE.cx + lado * PE.L * Math.sin(a), PE.cy + PE.L * Math.cos(a)]; };
  const peAlt = y => (PE.cy + PE.L - y) / PE.L * 100;
  const peReal = p => { const k = p.m * G / 100, e0 = k * p.h; return { e0: r3(e0), e1: r3(e0 - p.q), e2: r3(e0 - 2 * p.q), d: r3((e0 - p.q) / k), i: r3((e0 - 2 * p.q) / k) }; };
  XG.tacto('energia-pendulo', {
    guia: [['drag', 'Sube cada banderín por el arco hasta donde llegará la lenteja en la ida y en la vuelta.', ARR]],
    pie: 'Arrastra los dos banderines por el arco.', alto: () => 228, vive: true, ms: 3200,
    ini: () => ({ d: 5, i: 5 }),
    asas: p => [{ k: 'd', min: 5, max: p.max, paso: p.paso, en: v => pePos(1, v.d), de: (x, y) => peAlt(y) },
      { k: 'i', min: 5, max: p.max, paso: p.paso, en: v => pePos(-1, v.i), de: (x, y) => peAlt(y) }],
    ok: (v, p) => { const R = peReal(p); return v.d === R.d && v.i === R.i; },
    sol: p => { const R = peReal(p); return { d: R.d, i: R.i }; },
    texto: p => { const R = peReal(p); return `${R.d} cm en la ida y ${R.i} cm en la vuelta`; },
    dib(v, K, p, f, mem) {
      const R = peReal(p), a0 = peTh(p.h), aD = peTh(R.d), aI = peTh(R.i);
      let ang = -a0 + (f ? 0 : Math.sin((mem.reloj || 0) * 2) * 0.01);
      if (f > 0 && f < 0.5) ang = -a0 + (aD + a0) * (1 - Math.cos(Math.PI * f / 0.5)) / 2;
      else if (f >= 0.5) ang = aD - (aD + aI) * (1 - Math.cos(Math.PI * (f - 0.5) / 0.5)) / 2;
      const bx = PE.cx + PE.L * Math.sin(ang), by = PE.cy + PE.L * Math.cos(ang);
      let s = K.r(120, 8, 100, 8, 'fz', 3);
      for (const h of [0, 20, 40, 60]) { const y = PE.cy + PE.L * (1 - h / 100); s += K.l(16, y, 324, y, 'lr') + K.t(336, y - 4, `${h}${h === 60 ? ' cm' : ''}`, 's tm', 'end'); }
      const arco = []; for (let g = -74; g <= 74; g += 4) arco.push([PE.cx + PE.L * Math.sin(g * Math.PI / 180), PE.cy + PE.L * Math.cos(g * Math.PI / 180)]);
      s += K.pl(arco, 'ls d');
      const [sx, sy] = pePos(-1, p.h), [dx, dy] = pePos(1, v.d), [ix, iy] = pePos(-1, v.i);
      s += K.c(sx, sy, 4, 'fg') + K.t(sx + 14, sy - 12, 'sale', 's tm', 'start');
      s += K.t(dx - 16, dy - 12, 'ida', 's ta', 'end') + K.t(ix + 16, iy - 12, 'vuelta', 's ta', 'start');
      if (f >= 0.5) { const [x, y] = pePos(1, R.d); s += K.c(x, y, 6, v.d === R.d ? 'fo' : 'fF'); }
      if (f >= 1) { const [x, y] = pePos(-1, R.i); s += K.c(x, y, 6, v.i === R.i ? 'fo' : 'fF'); }
      s += K.l(PE.cx, PE.cy, bx, by, 'lm') + K.c(PE.cx, PE.cy, 4, 'fk') + K.c(bx, by, 10, 'fA');
      return s + K.t(14, 206, `lenteja de ${p.m} kg`, 's tm', 'start') + K.t(326, 206, `sale quieta desde ${p.h} cm`, 's tm', 'end')
        + K.t(170, 222, `en cada ida, el aire vuelve calor ${p.q} J`, 's tg');
    },
    aviso: (v, p) => { const R = peReal(p); return v.d >= p.h ? 'Con roce no puede subir hasta donde salió: en cada ida una parte de su energía pasa a calor.'
      : v.d !== R.d ? 'Halla la energía con que sale (masa × 10 × altura, con la altura en metros), quítale lo que pasa a calor y vuelve a convertirla en altura.'
        : 'La ida la tienes. En la vuelta el aire le quita otra vez la misma energía: réstala de nuevo antes de hallar la altura.'; },
    bien: (v, p) => { const R = peReal(p); return `Sale con ${R.e0} J. Tras la ida le quedan ${R.e1} J: ${R.d} cm. Tras la vuelta, ${R.e2} J: ${R.i} cm. Lo que falta está en el aire, como calor.`; },
    lee: (v, p) => { const R = peReal(p); return `$${p.m} \\times 10 \\times h = ${R.e1} \\Rightarrow h = ${r2(R.d / 100)}\\text{ m}$`; },
  });

  // Las tres barras: un carro baja por una pista áspera. Se conoce de dónde salió, a qué altura va y con qué rapidez. Se arman las
  // barras de potencial, cinética y calor de ese instante. El total no se ve: sale de la altura de salida.
  const BA = { y0: 180, k: 0.65, xs: [200, 250, 300], py: 24 };
  const baReal = p => { const e = p.m * G * p.H, ep = p.m * G * p.y, ec = p.m * p.v * p.v / 2; return { e, p: ep, c: ec, q: e - ep - ec }; };
  XG.tacto('energia-barras', {
    guia: [['drag', 'Sube la punta de cada barra hasta la energía que tiene el carro en ese punto de la pista.', ARR]],
    pie: 'Arrastra la punta de las tres barras.', alto: () => 226,
    ini: () => ({ p: 0, c: 0, q: 0 }),
    asas: p => ['p', 'c', 'q'].map((k, i) => ({ k, min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [BA.xs[i], BA.y0 - v[k] * BA.k], de: (x, y) => (BA.y0 - y) / BA.k })),
    ok: (v, p) => { const R = baReal(p); return v.p === R.p && v.c === R.c && v.q === R.q; },
    sol: p => { const R = baReal(p); return { p: R.p, c: R.c, q: R.q }; },
    texto: p => { const R = baReal(p); return `${R.p} J de potencial, ${R.c} J de cinética y ${R.q} J de calor`; },
    dib(v, K, p, f) {
      const R = baReal(p), u = BA.py, top = BA.y0 - p.H * u, X = h => 24 + (p.H - h) / p.H * 106;
      // La pista con su regla de alturas y el carro en el punto que se pregunta.
      let s = K.pl([[24, top], [130, BA.y0], [152, BA.y0]], 'la gr') + K.l(8, BA.y0, 152, BA.y0, 'lm');
      for (let h = 0; h <= p.H; h++) s += K.l(17, BA.y0 - h * u, 22, BA.y0 - h * u, 'lm') + K.t(14, BA.y0 - h * u + 4, h, 's tm', 'end');
      s += K.t(8, top - 14, 'm', 's tm', 'start') + K.c(24, top, 4, 'fg') + K.t(34, top - 6, 'sale quieto', 's tm', 'start');
      const cx = X(p.y), cy = BA.y0 - p.y * u;
      s += carro(K, cx + 4, cy - 2) + K.t(cx + 18, cy - 16, `${p.v} m/s`, 's ta', 'start');
      s += K.t(10, 204, `carro de ${p.m} kg · pista áspera`, 's tm', 'start');
      // Las barras.
      s += K.l(178, BA.y0, 326, BA.y0, 'lm');
      for (let e = 0; e <= p.max; e += 50) s += K.l(178, BA.y0 - e * BA.k, 184, BA.y0 - e * BA.k, 'lm') + K.t(175, BA.y0 - e * BA.k + 4, e, 's tm', 'end');
      s += K.t(160, BA.y0 - p.max * BA.k - 14, 'J', 's tm', 'start');
      [['p', 'potencial', 'fg'], ['c', 'cinética', 'fa'], ['q', 'calor', 'fF']].forEach(([k, n, cl], i) => {
        const x = BA.xs[i], y = BA.y0 - v[k] * BA.k;
        s += K.r(x - 15, y, 30, BA.y0 - y, cl, 2) + K.t(x, BA.y0 + 15, n, 's tm') + K.t(x, y - 18, r1(v[k]), 's');
        if (f) s += K.f(f, K.c(x, BA.y0 - R[k] * BA.k, 4, v[k] === R[k] ? 'fo' : 'fF'));
      });
      const suma = r1(v.p + v.c + v.q);
      return s + K.f(f, K.t(246, 214, `suma: ${suma} J · salió con ${R.e} J`, `s ${suma === R.e ? 'to' : 'tf'}`));
    },
    aviso: (v, p) => { const R = baReal(p); return v.p !== R.p ? 'La potencial depende de la altura donde está AHORA, no de donde salió: masa × 10 × altura.'
      : v.c !== R.c ? 'La cinética es la mitad de masa × rapidez × rapidez: la rapidez entra dos veces.'
        : 'Las tres barras tienen que sumar la energía con que salió (arriba, quieto, toda era potencial): lo que falta es calor.'; },
    bien: (v, p) => { const R = baReal(p); return `Salió con ${p.m} × 10 × ${p.H} = ${R.e} J. Ahora: potencial ${R.p}, cinética ${R.c}; el resto, ${R.q} J, es calor del roce.`; },
    lee: (v, p) => { const R = baReal(p); return `$${R.p} + ${R.c} + ${R.q} = ${R.e}\\text{ J}$`; },
  });

  // La pista de dos lomos: se escoge la altura de salida para que el carrito pase el primer lomo y NO el segundo (queda en el valle,
  // donde está la bandera). Los tramos ásperos vuelven calor una energía conocida. Al lanzar, rueda de verdad.
  const LM = { y0: 190, u: 22 };
  const lmX = h => 100 - h * 80 / 6;
  const lomo = (x, a, alto) => (x > a && x < a + 60 ? alto * (1 - Math.cos(2 * Math.PI * (x - a) / 60)) / 2 : 0);
  const pista = (p, x) => (x <= 100 ? lim((100 - x) * 6 / 80, 0, 6) : lomo(x, 150, p.l1) + lomo(x, 232, p.l2));
  const lmA = p => [p.q1 / (p.m * G), p.q2 / (p.m * G)];
  const perd = (p, x) => { const [a1, a2] = lmA(p); return a1 * lim((x - 100) / 50, 0, 1) + a2 * lim((x - 210) / 22, 0, 1); };
  const lmFin = (v, p) => { const [a1, a2] = lmA(p); return v.h - a1 <= p.l1 + 1e-9 ? 'antes' : v.h - a1 - a2 <= p.l2 + 1e-9 ? 'valle' : 'sale'; };
  const lmRuta = (v, p) => {
    const fin = lmFin(v, p), x0 = lmX(v.h);
    let tope = 330;
    if (fin === 'antes') { tope = 180; for (let x = 101; x <= 180; x++) if (v.h - perd(p, x) <= pista(p, x) + 1e-9) { tope = x; break; } }
    if (fin === 'valle') { tope = 262; for (let x = 211; x <= 262; x++) if (v.h - perd(p, x) <= pista(p, x) + 1e-9) { tope = x; break; } }
    const quieto = fin === 'antes' ? Math.min(tope, 125) : fin === 'valle' ? Math.min(tope, 221) : 330;
    return { fin, x0, tope, quieto };
  };
  const lmBuenas = p => { const b = []; for (let h = 0; h <= p.max + 1e-9; h += p.paso) if (lmFin({ h }, p) === 'valle') b.push(r2(h)); return b; };
  XG.ensayo('energia-lomo', {
    guia: [['drag', 'Sube el carrito por la rampa hasta la altura de salida y toca ▶: rueda de verdad por la pista.', ARR]],
    pie: 'Escoge la altura de salida del carrito y lánzalo.', alto: () => 232, ms: 2800, vive: true,
    lanza: () => [304, 36],
    ini: () => ({ h: 0 }),
    asas: p => [{ k: 'h', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [lmX(v.h), LM.y0 - v.h * LM.u], de: (x, y) => (LM.y0 - y) / LM.u }],
    logra: (v, p) => lmFin(v, p) === 'valle',
    resultado: (v, p) => ({ antes: `Desde ${r2(v.h)} m no pasó el primer lomo: el tramo áspero le quitó energía antes de subir.`,
      valle: `Desde ${r2(v.h)} m pasó el primer lomo y no le alcanzó para el segundo: quedó en el valle.`,
      sale: `Desde ${r2(v.h)} m le sobró energía: pasó los dos lomos y se fue de largo.` }[lmFin(v, p)]),
    sol: p => ({ h: lmBuenas(p)[0] }),
    texto: p => `desde ${lmBuenas(p).join(' m, o desde ')} m`,
    aviso: () => 'Pásalo todo a julios: con masa × 10 × altura sabes cuánto pide cada lomo y cuánto trae el carrito. Réstale lo que cada tramo áspero vuelve calor.',
    bien: (v, p) => { const e = p.m * G * v.h; return `Sale con ${r1(e)} J. Tras el primer tramo áspero le quedan ${r1(e - p.q1)} y el lomo pide ${r1(p.m * G * p.l1)}: pasa. Luego le quedan ${r1(e - p.q1 - p.q2)} y el segundo pide ${r1(p.m * G * p.l2)}: no pasa.`; },
    lee: (v, p) => `$${p.m} \\times 10 \\times ${r2(v.h)} - ${p.q1} = ${r1(p.m * G * v.h - p.q1)}\\text{ J}$`,
    dib(v, K, p, t, mem) {
      const Y = x => LM.y0 - pista(p, x) * LM.u, R = lmRuta(v, p);
      const pts = [[20, LM.y0 - 6 * LM.u]]; for (let x = 100; x <= 332; x += 3) pts.push([x, Y(x)]);
      let s = K.pl(pts, 'la gr') + K.l(100, LM.y0 + 4, 150, LM.y0 + 4, 'lf d') + K.l(210, LM.y0 + 4, 232, LM.y0 + 4, 'lf d')
        + K.t(125, LM.y0 + 20, `áspero: ${p.q1} J`, 's tm') + K.t(221, LM.y0 + 20, `áspero: ${p.q2} J`, 's tm')
        + K.t(180, Y(180) - 8, `${p.l1} m`, 's tg') + K.t(262, Y(262) - 8, `${p.l2} m`, 's tg');
      for (let h = 0; h <= p.max; h++) s += K.l(lmX(h) - 6, LM.y0 - h * LM.u, lmX(h) - 1, LM.y0 - h * LM.u, 'lm') + (h ? K.t(lmX(h) - 9, LM.y0 - h * LM.u + 4, h, 's tm', 'end') : '');
      s += K.t(8, 34, 'm', 's tm', 'start') + K.l(221, LM.y0, 221, LM.y0 - 22, 'lm') + K.p([[221, LM.y0 - 22], [234, LM.y0 - 17], [221, LM.y0 - 12]], 'fg');
      s += K.t(110, 26, `carrito de ${p.m} kg · sale quieto`, 's tm', 'start');
      mem.rastros.forEach(q => { s += K.c(lmX(q.v.h) + 12, LM.y0 - q.v.h * LM.u, 4, 'fM rastro'); });
      const x = t <= 0 ? R.x0 : t < 0.75 ? R.x0 + (R.tope - R.x0) * (t / 0.75) : R.tope + (R.quieto - R.tope) * ((t - 0.75) / 0.25);
      const bota = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 3) * 1;
      s += carro(K, x, (x < 100 ? LM.y0 - (100 - x) * 6 / 80 * LM.u : Y(x)) + bota);
      if (t >= 1) s += K.r(104, 40, 160, 20, R.fin === 'valle' ? 'bien' : 'mal', 4) + K.t(184, 54, { antes: 'no pasó el primer lomo', valle: 'quedó en el valle', sale: 'se pasó de largo' }[R.fin], 's');
      return s;
    },
  });

  // El velocímetro: con los mismos frenos, la frenada mide varias veces más. Se gira la aguja hasta la rapidez que traía.
  const VE = { cx: 254, cy: 156, r: 54 };
  const veAng = (p, v) => 210 - v / p.max * 240;
  const veEn = (p, v, rad = VE.r) => { const a = veAng(p, v) * Math.PI / 180; return [VE.cx + rad * Math.cos(a), VE.cy - rad * Math.sin(a)]; };
  const veDe = (p, x, y) => { let a = Math.atan2(VE.cy - y, x - VE.cx) * 180 / Math.PI; if (a < -90) a += 360; return (210 - a) / 240 * p.max; };
  const veSol = p => p.v0 * Math.sqrt(p.d / p.d0);
  XG.tacto('energia-velocimetro', {
    guia: [['turn', 'Gira la aguja del velocímetro hasta la rapidez que traía el carro de la frenada larga.', {}]],
    pie: 'Gira la aguja del velocímetro.', alto: () => 228, ms: 1600,
    ini: () => ({ v: 0 }),
    asas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, en: v => veEn(p, v.v), de: (x, y) => veDe(p, x, y) }],
    ok: (v, p) => Math.abs(v.v - veSol(p)) < 1e-6,
    sol: p => ({ v: r3(veSol(p)) }), texto: p => `${r1(veSol(p))} km/h`,
    dib(v, K, p, f) {
      const u = 250 / p.d, x0 = 30, tuya = p.d0 * (v.v / p.v0) * (v.v / p.v0);
      let s = K.r(10, 18, 320, 36, 'fz', 6) + K.r(10, 58, 320, 36, 'fz', 6);
      [[p.d0, 42, `a ${p.v0} km/h frenó en ${p.d0} m`], [p.d, 82, `este frenó en ${p.d} m`]].forEach(([d, y, n]) => {
        s += K.l(x0, y - 3, x0 + d * u, y - 3, 'lm') + K.l(x0, y + 3, x0 + d * u, y + 3, 'lm') + K.r(x0 + d * u, y - 6, 20, 12, 'fA', 4) + K.t(x0 + 6, y - 12, n, 's tc', 'start');
      });
      s += K.l(x0, 14, x0, 98, 'ls') + K.t(324, 12, 'ahí pisan el freno', 's tm', 'end');
      if (f) s += K.f(f, K.l(x0, 104, x0 + Math.min(tuya * u, 296) * f, 104, 'la gr') + K.t(x0, 120, `a ${r1(v.v)} km/h la frenada mide ${r1(tuya)} m`, `s ${Math.abs(tuya - p.d) < 1e-6 ? 'to' : 'tf'}`, 'start'));
      // El tablero.
      s += K.r(14, 134, 158, 80, 'fc', 8) + K.t(93, 154, 'mismos frenos,', 's') + K.t(93, 170, 'misma calle seca', 's') + K.t(93, 194, '¿a cuánto iba?', 's ta');
      s += K.c(VE.cx, VE.cy, VE.r + 12, 'fc');
      for (let q = 0; q <= p.max; q += 10) { const [x1, y1] = veEn(p, q, VE.r + 6), [x2, y2] = veEn(p, q, VE.r - 1), [tx, ty] = veEn(p, q, VE.r - 14); s += K.l(x1, y1, x2, y2, 'lm') + (q % 20 ? '' : K.t(tx, ty + 4, q, 's tm')); }
      const [nx, ny] = veEn(p, v.v, VE.r - 8);
      return s + K.l(VE.cx, VE.cy, nx, ny, 'la gr') + K.c(VE.cx, VE.cy, 4, 'fk') + K.r(VE.cx - 30, VE.cy + 22, 60, 20, 'fz', 4) + K.t(VE.cx, VE.cy + 36, `${r1(v.v)} km/h`, 's tc');
    },
    aviso: (v, p) => (Math.abs(v.v - p.v0 * p.d / p.d0) < 1e-6 ? 'La frenada creció esas veces, pero la rapidez no: la energía que los frenos vuelven calor va con la rapidez al cuadrado.'
      : 'Mira cuántas veces más larga es una frenada que la otra: esa es la energía de más. La rapidez crece menos, porque en la cinética entra dos veces.'),
    bien: (v, p) => { const k = p.d / p.d0, q = Math.sqrt(k); return `${p.d} ÷ ${p.d0} = ${r1(k)} veces la frenada: ${r1(k)} veces la energía cinética. Eso son ${r1(q)} veces la rapidez: ${p.v0} × ${r1(q)} = ${r1(veSol(p))} km/h.`; },
    lee: (v, p) => { const q = r1(Math.sqrt(p.d / p.d0)); return `$${q} \\times ${q} = ${r1(p.d / p.d0)}$`; },
  });

  // Las tres bolas: A cae desde una altura fija. Se escoge la altura de B (más pesada) para que llegue con la misma rapidez que A,
  // y la de C para que llegue con el doble. Al lanzar caen de verdad y un radar marca cada llegada.
  const TB = { y0: 196, u: 32, xs: [70, 170, 270] };
  const tbV = h => Math.sqrt(2 * G * h);
  XG.ensayo('energia-tres-bolas', {
    guia: [['drag', 'Sube o baja las bolas B y C y toca ▶: caen las tres y el radar marca cada llegada.', ARR]],
    pie: 'Escoge las alturas de B y de C y suéltalas.', alto: () => 236, ms: 2200,
    lanza: () => [316, 24],
    ini: () => ({ b: 2.5, c: 2.5 }),
    asas: p => ['b', 'c'].map((k, i) => ({ k, min: p.paso, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [TB.xs[i + 1], TB.y0 - v[k] * TB.u], de: (x, y) => (TB.y0 - y) / TB.u })),
    logra: (v, p) => v.b === p.ha && v.c === 4 * p.ha,
    resultado: v => `Mira el radar: B llegó a ${tbV(v.b).toFixed(2)} m/s y C a ${tbV(v.c).toFixed(2)} m/s.`,
    sol: p => ({ b: p.ha, c: 4 * p.ha }), texto: p => `B desde ${p.ha} m y C desde ${4 * p.ha} m`,
    aviso: (v, p) => (v.b !== p.ha ? 'Sin roce, la masa no cambia la rapidez de llegada: la energía de más que trae la bola pesada es justo la que necesita para moverse.'
      : 'Para el doble de rapidez hace falta cuatro veces la energía cinética, y sin roce toda esa energía sale de la altura.'),
    bien: (v, p) => `B pesa más, pero desde ${p.ha} m llega igual que A. C necesita 2 × 2 = 4 veces la energía: 4 × ${p.ha} = ${4 * p.ha} m.`,
    lee: (v, p) => `$v \\times v = 2 \\times 10 \\times h:\\ ${r1(2 * G * p.ha)}\\ \\text{y}\\ ${r1(8 * G * p.ha)}$`,
    dib(v, K, p, t, mem) {
      const tau = t * 1.02, hs = [p.ha, v.b, v.c], rs = [8, 12, 8], va = tbV(p.ha);
      let s = K.l(30, TB.y0, 312, TB.y0, 'lm');
      for (let h = 1; h <= p.max; h++) s += K.l(30, TB.y0 - h * TB.u, 300, TB.y0 - h * TB.u, 'lr') + K.t(26, TB.y0 - h * TB.u + 4, h, 's tm', 'end');
      s += K.t(10, 24, 'm', 's tm', 'start') + K.t(170, 16, 'sin roce', 's tm');
      mem.rastros.forEach(q => { s += K.c(TB.xs[1] + 20, TB.y0 - q.v.b * TB.u, 3, 'fM rastro') + K.c(TB.xs[2] + 20, TB.y0 - q.v.c * TB.u, 3, 'fM rastro'); });
      ['A', 'B: igual que A', 'C: doble que A'].forEach((n, i) => {
        const h = hs[i], ya = Math.max(0, h - 5 * tau * tau), x = TB.xs[i], r = rs[i], cae = t > 0 && ya <= 0;
        s += K.t(x, TB.y0 + 16, `${i === 1 ? p.mb : 1} kg`, 's tm') + K.t(x, TB.y0 + 32, n, 's');
        if (t <= 0 && i === 0) s += K.t(x + 14, TB.y0 - h * TB.u - 8, `${h} m`, 's tg', 'start');
        s += K.c(x, TB.y0 - ya * TB.u - r, r, i ? 'fA' : 'fG');
        if (cae) { const bien = i === 0 || Math.abs(tbV(h) - va * i) < 1e-6; s += K.t(x, TB.y0 - 2 * r - 8, `${tbV(h).toFixed(2)} m/s`, `s ${t >= 1 ? (bien ? 'to' : 'tf') : ''}`); }
      });
      return s;
    },
  });

  // La rampa en U (va al gimnasio): la patinadora se suelta quieta desde el borde, sin roce. Se lleva al punto donde va a la rapidez
  // pedida. Sirve cualquiera de los dos lados: la rapidez depende solo de cuánto ha bajado.
  const RU = { cx: 170, ux: 28, y0: 190, uy: 30 };
  const ruY = (p, x) => p.H * (x / 5) * (x / 5);
  const ruV = (p, x) => Math.sqrt(Math.max(0, 2 * G * (p.H - ruY(p, x))));
  XG.tacto('energia-rampa-u', {
    guia: [['drag', 'Lleva a la patinadora por la rampa hasta el punto donde va a la rapidez que pide el enunciado.', ARR]],
    pie: 'Arrastra a la patinadora por la rampa.', alto: () => 228, ms: 1500,
    ini: () => ({ x: -5 }),
    asas: () => [{ k: 'x', min: -5, max: 5, paso: 0.5, cara: XG.asa.h, teclaH: true, en: (v, p) => [RU.cx + v.x * RU.ux, RU.y0 - ruY(p, v.x) * RU.uy], de: x => (x - RU.cx) / RU.ux }],
    ok: (v, p) => Math.abs(2 * G * (p.H - ruY(p, v.x)) - p.v * p.v) < 1e-6,
    sol: p => ({ x: r3(5 * Math.sqrt((p.H - p.v * p.v / (2 * G)) / p.H)) }),
    texto: p => `a ${r2(p.H - p.v * p.v / (2 * G))} m de altura, en cualquiera de los dos lados`,
    vivo: (v, p) => `$\\text{altura} = ${r2(ruY(p, v.x))}\\text{ m}$`,
    dib(v, K, p, f) {
      const X = x => RU.cx + x * RU.ux, Y = x => RU.y0 - ruY(p, x) * RU.uy, px = X(v.x), py = Y(v.x), baja = p.H - ruY(p, v.x), vel = ruV(p, v.x);
      let s = K.t(170, 18, `se suelta quieta desde ${p.H} m · sin roce`, 's tm');
      for (let h = 0; h <= p.H; h++) s += K.l(26, RU.y0 - h * RU.uy, 314, RU.y0 - h * RU.uy, h ? 'lr' : 'lm') + (h ? K.t(RU.cx, RU.y0 - h * RU.uy - 3, `${h} m`, 's tm') : '');
      const pts = []; for (let x = -5; x <= 5.001; x += 0.25) pts.push([X(x), Y(x)]);
      s += K.pl(pts, 'la gr') + K.c(X(-5), Y(-5), 4, 'fg') + K.t(X(-5) + 10, Y(-5) - 8, 'sale', 's tm', 'start');
      s += K.l(px - 9, py - 3, px + 9, py - 3, 'lm') + K.c(px, py - 12, 7, 'fA');
      if (f) {
        const m = 2 * p.H * v.x / 25, dx = RU.ux, dy = -RU.uy * m, n = Math.hypot(dx, dy) || 1, L = vel * 4 * f, bien = Math.abs(vel - p.v) < 1e-6;
        if (L > 2) s += K.ar(px, py - 12, px + dx / n * L, py - 12 + dy / n * L, 'la');
        s += K.f(f, K.t(lim(px, 60, 280), Math.max(34, py - 30), `${r1(vel)} m/s`, `s ${bien ? 'to' : 'tf'}`)
          + K.t(170, 214, `bajó ${r2(baja)} m: v × v = 20 × ${r2(baja)} = ${r1(20 * baja)}`, 's tm'));
      }
      return s;
    },
    aviso: (v, p) => (v.x === 0 ? 'En el fondo va lo más rápido que puede: ahí toda la potencial ya es cinética, y eso es más de lo que pide el enunciado.'
      : `Ahí ha bajado ${r2(p.H - ruY(p, v.x))} m y va a ${r1(ruV(p, v.x))} m/s. La rapidez depende solo de lo que ha bajado: halla qué bajada da la rapidez pedida.`),
    bien: (v, p) => { const b = p.v * p.v / (2 * G); return `Para ir a ${p.v} m/s: v × v = ${p.v * p.v} = 20 × bajada, así que bajó ${r2(b)} m y va a ${r2(p.H - b)} m de altura. Vale en los dos lados.`; },
    lee: (v, p) => `$\\tfrac12\\,v^2 = 10 \\times ${r2(p.v * p.v / (2 * G))} \\Rightarrow v = ${p.v}\\text{ m/s}$`,
  });

  // En movimiento (va al gimnasio): se sube el carrito por la rampa y, al soltarlo, baja y pasa por el radar.
  const SC = { y0: 150, u: 24 };
  const scV = (t, h) => Math.sqrt(Math.max(0, 2 * G * h - 2 * t.r / t.m));
  const scE = (t, h) => Math.max(0, t.m * G * h - t.r);
  XG.suelta('energia-suelta-carro', {
    guia: [['drag', 'Sube el carrito por la rampa hasta la altura que escojas y suéltalo: baja y pasa por el radar.', ARR]],
    alto: 214, ms: 2000, pie: 'Sube el carrito y suéltalo.',
    asa: () => ({ min: 0, max: 5, paso: 0.2, ini: 0, en: x => [SC.y0 - x * SC.u, SC.y0 - x * SC.u], de: (px, py) => (SC.y0 - py) / SC.u }),
    meta: t => t.h,
    dib(t, x, K, p, f) {
      const g = Math.min(1, f / 0.6), h = x * (1 - g * g), X = f <= 0.6 ? SC.y0 - h * SC.u : SC.y0 + (f - 0.6) / 0.4 * 140, Y = f <= 0.6 ? SC.y0 - h * SC.u : SC.y0;
      let s = K.pl([[SC.y0 - 5 * SC.u, SC.y0 - 5 * SC.u], [SC.y0, SC.y0], [332, SC.y0]], 'la gr');
      for (let k = 1; k <= 5; k++) s += K.l(SC.y0 - k * SC.u - 6, SC.y0 - k * SC.u, SC.y0 - k * SC.u - 1, SC.y0 - k * SC.u, 'lm') + K.t(SC.y0 - k * SC.u - 9, SC.y0 - k * SC.u + 4, k, 's tm', 'end');
      s += K.t(8, 20, 'm', 's tm', 'start');
      if (t.r) s += K.l(170, SC.y0 + 4, 262, SC.y0 + 4, 'lf d') + K.t(216, SC.y0 + 20, `áspero: ${t.r} J`, 's tm');
      s += K.r(156, 12, 176, 46, 'fc', 6) + K.t(164, 30, `carrito de ${t.m} kg · ${t.r ? 'con roce' : 'sin roce'}`, 's', 'start') + K.t(164, 48, `meta: ${t.rot}`, 's tg', 'start');
      s += K.l(296, SC.y0, 296, SC.y0 - 40, 'lm') + K.r(284, SC.y0 - 56, 24, 16, 'fz', 3) + K.t(296, SC.y0 - 62, 'radar', 's tm');
      s += carro(K, X + 6, Y);
      if (f >= 1) { const bien = x === t.h; s += K.r(206, 172, 120, 24, bien ? 'bien' : 'mal', 4) + K.t(266, 189, t.e ? `${r1(scE(t, x))} J` : `${r1(scV(t, x))} m/s`, 's'); }
      return s;
    },
    falla: (t, x) => (t.e ? `Desde ${x} m pasa por el radar con ${r1(scE(t, x))} J de cinética: no es lo pedido.` : `Desde ${x} m pasa por el radar a ${r1(scV(t, x))} m/s: no es lo pedido.`),
    cuenta: t => t.cuenta,
  });

  // ══ icf-cn-energia-2 · Calor y temperatura ══

  // La cocina: tres sitios donde el calor viaja de una manera distinta. Cada sitio tiene su corredera con los tres caminos.
  const CO = { x0: 204, dx: 38, ys: [64, 124, 184], n: ['— elige —', 'conducción', 'convección', 'radiación'], sol: [1, 2, 3] };
  XG.tacto('energia-caminos-cocina', {
    guia: [['drag', 'Desliza cada corredera hasta el camino por el que viaja el calor en ese sitio de la cocina.', ARR]],
    pie: 'Desliza las tres correderas.', alto: () => 232, vive: true, ms: 900,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: 3, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [CO.x0 + v[k] * CO.dx, CO.ys[i]], de: x => (x - CO.x0) / CO.dx })),
    ok: v => v.a === 1 && v.b === 2 && v.c === 3,
    sol: () => ({ a: 1, b: 2, c: 3 }), texto: () => 'el mango, conducción; el agua, convección; la mano, radiación',
    dib(v, K, p, f, mem) {
      const T = mem.reloj || 0, ll = 6 + Math.sin(T * 9) * 1.5;
      // La estufa de leña con su olla, la cuchara metida en la sopa y la mano a un lado de las brasas.
      let s = K.r(40, 176, 126, 12, 'fz', 3) + K.r(58, 190, 90, 18, 'fz', 3);
      [72, 90, 108, 126].forEach((x, i) => { s += K.p([[x - 6, 176], [x, 176 - ll - (i % 2) * 4], [x + 6, 176]], 'fF'); });
      s += K.r(62, 100, 84, 62, 'fc', 6) + K.r(66, 114, 76, 44, 'fa', 3);
      for (let i = 0; i < 3; i++) { const y = 152 - ((T * 14 + i * 13) % 36); s += K.c(84 + i * 18, y, 2, 'fn sn'); }
      s += K.ar(104, 150, 104, 122, 'lm') + K.ar(76, 124, 76, 148, 'lm') + K.ar(132, 124, 132, 148, 'lm');
      s += K.l(124, 150, 156, 70, 'lm gr') + K.c(156, 70, 5, 'fz');
      s += K.r(6, 150, 18, 30, 'fG', 6) + K.r(2, 138, 26, 16, 'fG', 6);
      [[166, 58, 1], [104, 92, 2], [16, 126, 3]].forEach(([x, y, n]) => { s += K.c(x, y, 9, 'fg') + K.t(x, y + 4, n, 's'); });
      s += K.t(96, 26, 'una olla de sopa', 's tm') + K.t(96, 42, 'sobre las brasas', 's tm');
      // Las correderas.
      const pista = ['avanza por el metal', 'lo caliente sube', 'llega sin tocar nada'];
      ['a', 'b', 'c'].forEach((k, i) => {
        const y = CO.ys[i], q = lim(Math.round(v[k]), 0, 3);
        s += K.c(188, y - 22, 8, 'fg') + K.t(188, y - 18, i + 1, 's') + K.t(264, y - 18, CO.n[q], q ? 's ta' : 's tm') + K.l(CO.x0, y, CO.x0 + 3 * CO.dx, y, 'lm gr');
        for (let j = 0; j <= 3; j++) s += K.l(CO.x0 + j * CO.dx, y - 4, CO.x0 + j * CO.dx, y + 4, 'lm');
        if (f) s += K.f(f, K.t(264, y + 24, pista[i], `s ${q === CO.sol[i] ? 'to' : 'tf'}`));
      });
      return s;
    },
    aviso: v => (v.a !== 1 ? 'El mango de la cuchara no se mueve ni toca el fuego: el calor avanza por el metal, de partícula en partícula.'
      : v.b !== 2 ? 'Dentro de la olla el agua del fondo se calienta y sube, y la de arriba baja: el calor viaja con el líquido que se mueve.'
        : 'La mano no toca las brasas y está a un lado, no encima: el aire caliente sube y no le llega. Algo viaja sin necesitar materia.'),
    bien: () => 'El mango se calienta por contacto: conducción. El agua que sube y baja: convección. La mano a un lado, sin tocar: radiación.',
  });

  // La curva de enfriamiento: el tinto pierde cada 10 minutos la mitad de lo que le falta para llegar a la temperatura del salón.
  // Se arrastran los tres puntos siguientes de la curva.
  const CU = { x0: 46, y0: 200, w: 270, h: 150, tm: 30, ym: 90 };
  const cuX = t => CU.x0 + t / CU.tm * CU.w, cuY = T => CU.y0 - T / CU.ym * CU.h;
  const cuT = (p, t) => p.amb + (p.t0 - p.amb) * Math.pow(0.5, t / 10);
  XG.tacto('energia-curva-enfria', {
    guia: [['drag', 'Baja cada punto hasta la temperatura que tendrá el tinto a los 10, 20 y 30 minutos.', ARR]],
    pie: 'Arrastra los tres puntos de la curva.', alto: () => 234,
    ini: p => ({ a: p.t0, b: p.t0, c: p.t0 }),
    asas: p => ['a', 'b', 'c'].map((k, i) => ({ k, min: p.min, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [cuX(10 * (i + 1)), cuY(v[k])], de: (x, y) => (CU.y0 - y) / CU.h * CU.ym })),
    ok: (v, p) => ['a', 'b', 'c'].every((k, i) => Math.abs(v[k] - cuT(p, 10 * (i + 1))) < 1e-6),
    sol: p => ({ a: cuT(p, 10), b: cuT(p, 20), c: cuT(p, 30) }), texto: p => `${cuT(p, 10)}, ${cuT(p, 20)} y ${cuT(p, 30)} °C`,
    dib(v, K, p, f) {
      let s = K.t(186, 14, 'un tinto en su pocillo: cada 10 minutos pierde la', 's tm') + K.t(186, 28, 'mitad de lo que le falta para llegar al salón', 's tm');
      for (let t = 0; t <= 30; t += 10) s += K.l(cuX(t), CU.y0 - CU.h, cuX(t), CU.y0, t ? 'lr' : 'lm') + K.t(cuX(t), CU.y0 + 14, t, 's tm');
      for (let T = 0; T <= 90; T += 10) s += K.l(CU.x0, cuY(T), CU.x0 + CU.w, cuY(T), T ? 'lr' : 'lm') + (T % 20 ? '' : K.t(CU.x0 - 5, cuY(T) + 4, T, 's tm', 'end'));
      s += K.t(CU.x0 + CU.w, CU.y0 + 28, 'minutos', 's tm', 'end') + K.t(8, cuY(90) + 4, '°C', 's tm', 'start');
      s += K.l(CU.x0, cuY(p.amb), CU.x0 + CU.w, cuY(p.amb), 'lg d') + K.t(CU.x0 + 8, cuY(p.amb) + 14, `el salón: ${p.amb} °C`, 's tg', 'start');
      s += K.pl([[cuX(0), cuY(p.t0)], [cuX(10), cuY(v.a)], [cuX(20), cuY(v.b)], [cuX(30), cuY(v.c)]], 'la gr') + K.c(cuX(0), cuY(p.t0), 5, 'fA') + K.t(cuX(0) + 8, cuY(p.t0) - 8, `${p.t0} °C`, 's ta', 'start');
      ['a', 'b', 'c'].forEach((k, i) => { s += K.t(cuX(10 * (i + 1)) - 2, cuY(v[k]) - 18, `${r1(v[k])}°`, 's'); });
      if (f) {
        const pts = []; for (let t = 0; t <= 30; t += 1) pts.push([cuX(t), cuY(cuT(p, t))]);
        s += K.f(f, K.pl(pts, 'lo d') + [10, 20, 30].map((t, i) => K.c(cuX(t), cuY(cuT(p, t)), 4, Math.abs(v['abc'[i]] - cuT(p, t)) < 1e-6 ? 'fo' : 'fF')).join(''));
      }
      return s;
    },
    aviso: (v, p) => ([v.a, v.b, v.c].some(x => x < p.amb) ? 'Nada se enfría por debajo del salón: cuando llega a su temperatura, el calor deja de pasar.'
      : !(v.a < p.t0 && v.b < v.a && v.c < v.b) ? 'El tinto está más caliente que el salón: solo puede perder calor, así que cada punto va más abajo que el anterior.'
        : (p.t0 - v.a === v.a - v.b && v.a - v.b === v.b - v.c) ? 'No baja parejo: cuando la diferencia con el salón se achica, el calor pasa más despacio y la curva se aplana.'
          : 'En cada punto mide lo que le falta para llegar al salón, quítale la mitad de eso y marca ahí el siguiente.'),
    bien: (v, p) => { const d = p.t0 - p.amb; return `Le faltan ${d} °C: pierde ${d / 2} y queda en ${cuT(p, 10)}. Luego le faltan ${d / 2}: pierde ${d / 4} (${cuT(p, 20)}). Luego pierde ${d / 8} (${cuT(p, 30)}). Cada vez más despacio.`; },
    lee: (v, p) => { const d = p.t0 - p.amb; return `$${p.amb} + \\tfrac{${d}}{2},\\quad ${p.amb} + \\tfrac{${d}}{4},\\quad ${p.amb} + \\tfrac{${d}}{8}$`; },
  });

  // El paseo al río: se escoge la pared del recipiente del café y la del de la gaseosa, y el color por fuera del de la gaseosa.
  // Quedan media hora al sol: el café debe seguir caliente y la gaseosa fría. Un aislante frena el calor en los dos sentidos.
  const TE = { k: [0.082, 0.04, 0.0147], n: ['metal', 'vidrio', 'icopor'], col: ['negro', 'blanco'], xs: [90, 250] };
  const teCafe = (v, p, min) => p.aire + (p.cafe - p.aire) * Math.exp(-TE.k[lim(Math.round(v.c), 0, 2)] * min);
  const teGas = (v, p, min) => { const amb = p.aire + (Math.round(v.k) ? 0 : p.sol); return amb - (amb - p.gas) * Math.exp(-TE.k[lim(Math.round(v.g), 0, 2)] * min); };
  XG.ensayo('energia-termo', {
    guia: [['drag', 'Desliza las correderas: pared de cada recipiente y color. Toca ▶ y pasa media hora al sol.', ARR]],
    pie: 'Escoge las paredes y el color, y deja pasar el tiempo.', alto: () => 240, ms: 2800, vive: true,
    lanza: () => [90, 216],
    ini: () => ({ c: 0, g: 0, k: 0 }),
    asas: () => [{ k: 'c', min: 0, max: 2, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [40 + v.c * 50, 178], de: x => (x - 40) / 50 },
      { k: 'g', min: 0, max: 2, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [200 + v.g * 50, 178], de: x => (x - 200) / 50 },
      { k: 'k', min: 0, max: 1, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [225 + v.k * 50, 222], de: x => (x - 225) / 50 }],
    logra: (v, p) => teCafe(v, p, p.min) >= p.cafeMin && teGas(v, p, p.min) <= p.gasMax,
    resultado: (v, p) => `A los ${p.min} minutos el café quedó a ${Math.round(teCafe(v, p, p.min))} °C y la gaseosa a ${Math.round(teGas(v, p, p.min))} °C.`,
    sol: () => ({ c: 2, g: 2, k: 1 }), texto: () => 'icopor para los dos, y el de la gaseosa blanco por fuera',
    aviso: v => (v.c !== 2 ? 'El café pierde calor hacia el aire: necesita la pared que más frene ese paso, la que guarda aire quieto.'
      : v.g !== 2 ? 'Un aislante no calienta ni enfría: frena el calor en los dos sentidos. A la gaseosa el calor le quiere ENTRAR.'
        : 'Al sol también llega calor por radiación: lo oscuro la absorbe casi toda y lo claro la refleja.'),
    bien: () => 'El icopor frena el calor que sale del café y también el que quiere entrar a la gaseosa; el blanco refleja la radiación del sol.',
    dib(v, K, p, t, mem) {
      const min = p.min * t, T = mem.reloj || 0, grosor = [3, 6, 11];
      let s = K.t(90, 16, `meta: ${p.cafeMin} °C o más`, 's tm') + K.t(250, 16, `meta: ${p.gasMax} °C o menos`, 's tm');
      s += K.c(170, 46, 9, 'fG'); for (let i = 0; i < 8; i++) { const a = i * 45 + T * 20, [x1, y1] = K.at(170, 46, 12, a), [x2, y2] = K.at(170, 46, 17, a); s += K.l(x1, y1, x2, y2, 'lg'); }
      s += K.t(170, 78, `aire: ${p.aire} °C`, 's tm') + K.t(170, 94, `${Math.round(min)} min`, 's');
      [['c', teCafe(v, p, min), 'café', 'fF', v.c], ['g', teGas(v, p, min), 'gaseosa', 'fa', v.g]].forEach(([k, temp, n, cl, q], i) => {
        const x = TE.xs[i], w = grosor[lim(Math.round(q), 0, 2)], claro = k === 'g' && Math.round(v.k) === 1;
        const bien = k === 'c' ? temp >= p.cafeMin : temp <= p.gasMax;
        if (t >= 1) s += K.r(x - 40, 28, 80, 22, bien ? 'bien' : 'mal', 4);
        s += K.t(x, 44, `${n}: ${Math.round(temp)} °C`, 's');
        s += K.r(x - 20 - w, 60 - w / 2, 40 + 2 * w, 84 + w, k === 'g' ? (claro ? 'fc' : 'fk') : 'fz', 6) + K.r(x - 20, 62, 40, 80, 'fn', 3) + K.r(x - 20, 76, 40, 66, cl, 3);
        s += K.t(x, 164, `pared de ${TE.n[lim(Math.round(q), 0, 2)]}`, 's ta') + K.l(x - 50, 178, x + 50, 178, 'lm gr');
        for (let j = 0; j < 3; j++) s += K.l(x - 50 + j * 50, 174, x - 50 + j * 50, 182, 'lm');
        mem.rastros.forEach((r, j) => { s += K.t(i ? 322 : 18, 76 + j * 13, `${Math.round(i ? teGas(r.v, p, p.min) : teCafe(r.v, p, p.min))}°`, 's tm rastro', i ? 'end' : 'start'); });
      });
      s += K.t(250, 206, `por fuera: ${TE.col[lim(Math.round(v.k), 0, 1)]}`, 's ta') + K.l(225, 222, 275, 222, 'lm gr') + K.l(225, 218, 225, 226, 'lm') + K.l(275, 218, 275, 226, 'lm');
      return s;
    },
  });

  // El mechero: entrega los mismos julios cada minuto. Se escogen los minutos de agua y de arena para que las dos lleguen a la misma
  // temperatura. Cada grado del agua cuesta mucho más.
  const AA = { xs: [95, 245], x0: [30, 180], w: 130 };
  const aaSube = (p, s, min) => p.pot * min / (s[0] * s[1]);
  const aaMin = (p, s) => (p.meta - p.t0) * s[0] * s[1] / p.pot;
  XG.ensayo('energia-arena-agua', {
    guia: [['drag', 'Desliza los minutos de mechero de cada vaso y toca ▶: se calientan y el termómetro sube.', ARR]],
    pie: 'Escoge los minutos de mechero de cada vaso.', alto: () => 236, ms: 2800, vive: true,
    lanza: () => [170, 116],
    ini: () => ({ a: 0, s: 0 }),
    asas: p => ['a', 's'].map((k, i) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [AA.x0[i] + v[k] / p.max * AA.w, 200], de: x => (x - AA.x0[i]) / AA.w * p.max })),
    logra: (v, p) => Math.abs(p.t0 + aaSube(p, p.agua, v.a) - p.meta) < 1e-6 && Math.abs(p.t0 + aaSube(p, p.arena, v.s) - p.meta) < 1e-6,
    resultado: (v, p) => `El agua llegó a ${r1(p.t0 + aaSube(p, p.agua, v.a))} °C y la arena a ${r1(p.t0 + aaSube(p, p.arena, v.s))} °C.`,
    sol: p => ({ a: aaMin(p, p.agua), s: aaMin(p, p.arena) }), texto: p => `${aaMin(p, p.agua)} minutos el agua y ${aaMin(p, p.arena)} la arena`,
    aviso: v => (v.a === v.s ? 'El mismo calor no sube lo mismo a los dos: cada grado del agua cuesta mucho más que cada grado de la arena.'
      : 'Calcula cuántos julios pide cada vaso: masa × lo que cuesta un grado × los grados que debe subir. Después mira cuántos minutos de mechero son.'),
    bien: (v, p) => { const d = p.meta - p.t0, qa = p.agua[0] * p.agua[1] * d, qs = p.arena[0] * p.arena[1] * d; return `Agua: ${p.agua[0]} × ${mil(p.agua[1])} × ${d} = ${mil(qa)} J, ${qa / p.pot} min. Arena: ${p.arena[0]} × ${p.arena[1]} × ${d} = ${mil(qs)} J, ${qs / p.pot} min. Al agua cada grado le cuesta más.`; },
    lee: (v, p) => { const d = p.meta - p.t0; return `$\\tfrac{${p.agua[0] * p.agua[1] * d}}{${p.pot}} = ${aaMin(p, p.agua)},\\quad \\tfrac{${p.arena[0] * p.arena[1] * d}}{${p.pot}} = ${aaMin(p, p.arena)}$`; },
    dib(v, K, p, t, mem) {
      const tau = t * Math.max(v.a, v.s, 1), T = mem.reloj || 0;
      let s = '';
      [['a', p.agua, 'agua', 'fa'], ['s', p.arena, 'arena', 'fg']].forEach(([k, su, n, cl], i) => {
        const x = AA.xs[i], min = t > 0 ? Math.min(tau, v[k]) : 0, temp = p.t0 + aaSube(p, su, min), arde = t > 0 && t < 1 && tau < v[k];
        s += K.t(x, 14, `${su[0]} kg de ${n}`, 's') + K.t(x, 28, `${mil(su[1])} J por kg y grado`, 's tm');
        if (t >= 1) s += K.r(x - 32, 34, 64, 22, Math.abs(temp - p.meta) < 1e-6 ? 'bien' : 'mal', 4);
        s += K.t(x, 50, `${r1(temp)} °C`, 's') + K.r(x - 30, 62, 60, 62, 'fc', 4) + K.r(x - 26, 80, 52, 40, cl, 2) + K.l(x - 34, 126, x + 34, 126, 'lm');
        const ll = arde ? 14 + Math.sin(T * 11 + i) * 3 + Math.sin(t * 60) * 2 : 5 + Math.sin(T * 6 + i);
        s += K.r(x - 7, 148, 14, 18, 'fz', 3) + K.p([[x - 6, 148], [x, 148 - ll], [x + 6, 148]], 'fF');
        s += K.t(x, 184, `${r1(v[k])} min de mechero`, 's ta') + K.l(AA.x0[i], 200, AA.x0[i] + AA.w, 200, 'lm gr');
        for (let q = 0; q <= p.max; q += 5) s += K.l(AA.x0[i] + q / p.max * AA.w, 196, AA.x0[i] + q / p.max * AA.w, 204, 'lm') + (q % 10 ? '' : K.t(AA.x0[i] + q / p.max * AA.w, 220, q, 's tm'));
        mem.rastros.forEach(r => { s += K.c(AA.x0[i] + r.v[k] / p.max * AA.w, 208, 3, 'fM rastro'); });
      });
      return s + K.t(170, 148, `${mil(p.pot)} J`, 's tm') + K.t(170, 162, 'por minuto', 's tm') + K.t(170, 78, `meta: ${p.meta} °C`, 's tg');
    },
  });

  // La tina: dos llaves, una de agua caliente y otra de fría. Se escogen los litros de cada una para llenar la tina con el volumen
  // y la temperatura pedidos. Al lanzar, el agua cae y el termómetro marca la mezcla.
  const MZ = { xs: [86, 254], y0: 128, u: 8 };
  const mzT = (v, p) => (v.c + v.f > 0 ? (v.c * p.tc + v.f * p.tf) / (v.c + v.f) : 0);
  const mzSol = p => { const c = p.total * (p.meta - p.tf) / (p.tc - p.tf); return { c: r3(c), f: r3(p.total - c) }; };
  XG.ensayo('energia-mezcla-tina', {
    guia: [['drag', 'Sube el nivel de cada tanque hasta los litros que usarás y toca ▶: el agua cae y se mezcla.', ARR]],
    pie: 'Escoge los litros de agua caliente y de agua fría.', alto: () => 236, ms: 2600, vive: true,
    lanza: () => [306, 200],
    ini: () => ({ c: 0, f: 0 }),
    asas: p => ['c', 'f'].map((k, i) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [MZ.xs[i], MZ.y0 - v[k] * MZ.u], de: (x, y) => (MZ.y0 - y) / MZ.u })),
    logra: (v, p) => v.c + v.f === p.total && Math.abs(mzT(v, p) - p.meta) < 1e-6,
    resultado: (v, p) => (v.c + v.f > 0 ? `La tina quedó con ${r1(v.c + v.f)} L a ${r1(mzT(v, p))} °C.` : 'No abriste ninguna llave: la tina quedó vacía.'),
    sol: p => mzSol(p), texto: p => { const S = mzSol(p); return `${S.c} L de caliente y ${S.f} L de fría`; },
    aviso: (v, p) => (v.c === v.f && v.c > 0 ? 'Con partes iguales la mezcla queda en el punto medio de las dos temperaturas. Aquí debe quedar más cerca de una de ellas: hace falta más de esa.'
      : v.c + v.f !== p.total ? 'Son dos condiciones a la vez: entre las dos llaves deben completar los litros de la tina, y además la mezcla debe quedar en la temperatura pedida.'
        : 'Lo que cede la caliente es lo que gana la fría: litros de caliente × los grados que baja = litros de fría × los grados que sube.'),
    bien: (v, p) => { const S = mzSol(p); return `La caliente baja ${p.tc - p.meta} °C y la fría sube ${p.meta - p.tf} °C: ${S.c} × ${p.tc - p.meta} = ${S.f} × ${p.meta - p.tf}. Hace falta más fría porque cada litro suyo cambia menos.`; },
    lee: (v, p) => { const S = mzSol(p); return `$\\dfrac{${S.c} \\times ${p.tc} + ${S.f} \\times ${p.tf}}{${p.total}} = ${p.meta}\\ ^\\circ\\text{C}$`; },
    dib(v, K, p, t, mem) {
      const T = mem.reloj || 0, tot = v.c + v.f, cae = t > 0 ? t : 0;
      let s = '';
      [['c', 'caliente', p.tc, 'fF'], ['f', 'fría', p.tf, 'fa']].forEach(([k, n, temp, cl], i) => {
        const x = MZ.xs[i], q = v[k] * (1 - cae), y = MZ.y0 - q * MZ.u;
        s += K.t(x, 14, `${n}: ${temp} °C`, 's') + K.r(x - 16, MZ.y0 - p.max * MZ.u - 4, 32, p.max * MZ.u + 4, 'fc', 3) + K.r(x - 16, y, 32, MZ.y0 - y, cl, 2);
        for (let L = 0; L <= p.max; L += 2) s += K.l(x + (i ? -16 : 16), MZ.y0 - L * MZ.u, x + (i ? -22 : 22), MZ.y0 - L * MZ.u, 'lm') + (L % 4 ? '' : K.t(x + (i ? -26 : 26), MZ.y0 - L * MZ.u + 4, L, 's tm', i ? 'end' : 'start'));
        s += K.t(x + (i ? 22 : -22), MZ.y0 - v[k] * MZ.u + 4, `${r1(v[k])} L`, 's ta', i ? 'start' : 'end');
        s += K.pl([[x, MZ.y0], [x, 150], [i ? 228 : 112, 150], [i ? 228 : 112, 160]], 'lm');
        if (cae > 0 && cae < 1 && v[k] > 0) s += K.l(i ? 228 : 112, 160, i ? 228 : 112, 206, i ? 'la' : 'lf');
        mem.rastros.forEach(r => { s += K.c(x + (i ? 30 : -30), MZ.y0 - r.v[k] * MZ.u, 3, 'fM rastro'); });
      });
      for (let i = 0; i < 3 && t <= 0; i++) { const y = 26 - ((T * 9 + i * 5) % 12); s += K.c(MZ.xs[0] - 8 + i * 8, y + 4, 1.6, 'fn sn'); }
      const lleno = lim(tot * cae / (2 * p.max), 0, 1) * 44;
      s += K.r(106, 160, 128, 52, 'fc', 8) + K.r(110, 208 - lleno, 120, lleno, 'fa', 4);
      s += K.t(170, 142, `la tina: ${p.total} L a ${p.meta} °C`, 's tg');
      if (t >= 1) s += K.r(114, 172, 112, 24, tot === p.total && Math.abs(mzT(v, p) - p.meta) < 1e-6 ? 'bien' : 'mal', 4) + K.t(170, 189, tot > 0 ? `${r1(tot)} L a ${r1(mzT(v, p))} °C` : 'vacía', 's');
      return s;
    },
  });

  // Convección (va al gimnasio): dónde va la resistencia para calentar TODA el agua del tanque, y dónde el hielo para enfriar TODAS
  // las latas de la nevera de icopor. Al comprobar se ven las corrientes: lo caliente sube, lo frío baja.
  const CV = { y: q => 164 - q * 46, n: ['abajo', 'en el medio', 'arriba'] };
  XG.tacto('energia-conveccion', {
    guia: [['drag', 'Sube o baja la resistencia y la bolsa de hielo hasta el sitio donde hacen bien su trabajo.', ARR]],
    pie: 'Arrastra la resistencia y la bolsa de hielo.', alto: () => 232, ms: 1700,
    ini: () => ({ r: 1, h: 1 }),
    asas: () => [{ k: 'r', min: 0, max: 2, paso: 1, cara: XG.asa.v, en: v => [90, CV.y(v.r)], de: (x, y) => (164 - y) / 46 },
      { k: 'h', min: 0, max: 2, paso: 1, cara: XG.asa.v, en: v => [250, CV.y(v.h)], de: (x, y) => (164 - y) / 46 }],
    ok: v => v.r === 0 && v.h === 2,
    sol: () => ({ r: 0, h: 2 }), texto: () => 'la resistencia abajo y el hielo arriba',
    dib(v, K, p, f) {
      const yr = CV.y(v.r), yh = CV.y(v.h);
      let s = K.t(90, 16, 'calentar TODA el agua', 's') + K.t(250, 16, 'enfriar TODAS las latas', 's') + K.t(90, 32, 'resistencia eléctrica', 's tm') + K.t(250, 32, 'bolsa de hielo', 's tm');
      s += K.r(30, 44, 120, 142, 'fc', 6) + K.r(34, 54, 112, 128, 'fa', 3) + K.r(60, yr - 4, 60, 8, 'fF', 4);
      s += K.r(190, 44, 120, 142, 'fn', 8) + K.r(198, 52, 104, 126, 'fc', 3);
      [72, 118, 162].forEach(y => { s += K.r(204, y - 9, 12, 18, 'fg', 3) + K.r(284, y - 9, 12, 18, 'fg', 3); });
      s += K.r(222, yh - 10, 56, 20, 'fa', 6) + K.t(250, yh + 4, 'hielo', 's');
      if (f) {
        // Agua: sube desde la resistencia; lo que queda debajo no se mueve.
        const top = 60, L = (yr - 14 - top) * f;
        if (L > 6) s += K.ar(90, yr - 12, 90, yr - 12 - L, 'lf') + K.ar(44, yr - 12 - L, 44, yr - 12, 'la') + K.ar(136, yr - 12 - L, 136, yr - 12, 'la');
        const M = (170 - yh - 14) * f;
        if (M > 6) s += K.ar(250, yh + 14, 250, yh + 14 + M, 'la') + K.ar(220, yh + 14 + M, 220, yh + 14, 'lf') + K.ar(280, yh + 14 + M, 280, yh + 14, 'lf');
        s += K.f(f, K.t(90, 204, v.r < 0.5 ? 'la corriente recorre todo' : 'debajo sigue fría', `s ${v.r < 0.5 ? 'to' : 'tf'}`)
          + K.t(250, 204, v.h > 1.5 ? 'el aire frío baja a todas' : 'encima siguen tibias', `s ${v.h > 1.5 ? 'to' : 'tf'}`)
          + K.t(170, 222, 'lo caliente sube · lo frío baja', 's tm'));
      }
      return s;
    },
    aviso: v => (v.r !== 0 ? 'El agua que se calienta se vuelve más liviana y sube; no baja. Mira qué parte del tanque queda sin corriente.'
      : 'El aire que se enfría se vuelve más pesado y baja; no sube. Mira qué latas se quedan sin ese aire frío.'),
    bien: () => 'Lo caliente sube y lo frío baja: la resistencia va abajo y el hielo arriba, para que la corriente de convección lo recorra todo.',
  });

  // En movimiento (va al gimnasio): se pone el termómetro en la temperatura de equilibrio y, al soltarlo, los dos cuerpos se juntan
  // y el calor pasa del caliente al frío hasta igualarse.
  const EQ = { x: 296, y0: 184, u: 1.5 };
  const eqT = t => (t.a[0] * t.a[1] + t.b[0] * t.b[1]) / (t.a[0] + t.b[0]);
  XG.suelta('energia-suelta-equilibrio', {
    guia: [['drag', 'Sube la marca hasta la temperatura en que quedarán los dos y suéltala: el calor pasa.', ARR]],
    alto: 214, ms: 2200, pie: 'Sube la marca del termómetro y suéltala.',
    asa: () => ({ min: 0, max: 100, paso: 5, ini: 0, cara: XG.asa.v, en: x => [EQ.x, EQ.y0 - x * EQ.u], de: (px, py) => (EQ.y0 - py) / EQ.u }),
    meta: t => eqT(t),
    dib(t, x, K, p, f) {
      const eq = eqT(t), wa = 42 + t.a[0] * 8, wb = 42 + t.b[0] * 8, sep = 30 * (1 - Math.min(1, f * 2.5)), g = Math.max(0, (f - 0.4) / 0.6);
      const ta = t.a[1] + (eq - t.a[1]) * g, tb = t.b[1] + (eq - t.b[1]) * g, xa = 125 - wa - sep, xb = 125 + sep;
      let s = K.t(125, 20, t.n, 's tm') + K.l(14, 160, 250, 160, 'lm');
      s += K.r(xa, 160 - wa, wa, wa, 'fF', 4) + K.t(xa + wa / 2, 160 - wa / 2 - 3, `${t.a[0]} kg`, 's') + K.t(xa + wa / 2, 160 - wa / 2 + 12, `${r1(ta)} °C`, 's');
      s += K.r(xb, 160 - wb, wb, wb, 'fa', 4) + K.t(xb + wb / 2, 160 - wb / 2 - 3, `${t.b[0]} kg`, 's') + K.t(xb + wb / 2, 160 - wb / 2 + 12, `${r1(tb)} °C`, 's');
      if (f > 0.4 && f < 1) s += K.ar(xa + wa - 16, 160 - Math.min(wa, wb) - 10, xb + 16, 160 - Math.min(wa, wb) - 10, 'lf') + K.t(125, 160 - Math.min(wa, wb) - 16, 'calor', 's tf');
      // El termómetro, con la marca que se arrastra.
      s += K.r(EQ.x - 6, EQ.y0 - 100 * EQ.u - 4, 12, 100 * EQ.u + 8, 'fc', 6) + K.r(EQ.x - 3, EQ.y0 - eq * g * EQ.u, 6, eq * g * EQ.u, 'fF', 2);
      for (let q = 0; q <= 100; q += 10) s += K.l(EQ.x - 12, EQ.y0 - q * EQ.u, EQ.x - 7, EQ.y0 - q * EQ.u, 'lm') + (q % 20 ? '' : K.t(EQ.x - 16, EQ.y0 - q * EQ.u + 4, q, 's tm', 'end'));
      s += K.t(EQ.x, 206, '°C', 's tm') + K.l(EQ.x - 10, EQ.y0 - x * EQ.u, EQ.x + 26, EQ.y0 - x * EQ.u, 'la gr') + K.t(EQ.x + 28, EQ.y0 - x * EQ.u - 6, x, 's ta', 'end');
      if (f >= 1) s += K.r(70, 176, 110, 24, x === eq ? 'bien' : 'mal', 4) + K.t(125, 193, `quedan a ${r1(eq)} °C`, 's');
      return s;
    },
    falla: (t, x) => (x > Math.max(t.a[1], t.b[1]) || x < Math.min(t.a[1], t.b[1]) ? `No pueden quedar a ${x} °C: el equilibrio siempre cae entre las dos temperaturas del comienzo.`
      : t.a[0] !== t.b[0] && Math.abs(x - (t.a[1] + t.b[1]) / 2) < 3 ? 'El punto medio solo sirve con cantidades iguales: aquí la que tiene más masa jala el equilibrio hacia su temperatura.'
        : `A ${x} °C no cuadra: lo que cede el caliente tiene que ser lo mismo que gana el frío.`),
    cuenta: t => t.cuenta,
  });

  return { peReal, baReal, lmFin, lmBuenas, veSol, tbV, ruV, cuT, teCafe, teGas, aaMin, mzSol, eqT };
})();
