// Preicfes · Ciencias · juegos del mundo «icf-cn-materia» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const MATERIA = (() => {
  const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const azar = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const ARR = [['drag', 'Arrastra las piezas de la escena hasta dejarla como debe quedar.', { tile: '●', slot: 'ahí' }]];
  const LANZA = t => [['drag', t, { tile: '●', slot: 'ahí' }]];
  // Asas sobre un riel horizontal o vertical.
  const hAsa = (k, x0, w, y, min, max, paso) => ({ k, min, max, paso, teclaH: true, cara: XG.asa.h, en: v => [x0 + (v[k] - min) / (max - min) * w, y], de: x => min + (x - x0) / w * (max - min) });
  const vAsa = (k, x, y0, h, min, max, paso) => ({ k, min, max, paso, cara: XG.asa.v, en: v => [x, y0 - (v[k] - min) / (max - min) * h], de: (px, py) => min + (y0 - py) / h * (max - min) });
  const riel = (K, x0, w, y, n) => { let s = K.l(x0, y, x0 + w, y, 'lm gr'); for (let i = 0; i <= n; i++) s += K.l(x0 + i / n * w, y - 4, x0 + i / n * w, y + 4, 'lm'); return s; };
  const llama = (K, x, y, e = 1) => K.p([[x - 6 * e, y], [x, y - 15 * e], [x + 6 * e, y]], 'ff');
  const vaso = (K, x, y, w, h, niv, cls = 'ag') => (niv > 0.5 ? K.r(x + 1, y + h - niv, w - 2, niv, cls, 2) : '') + K.pl([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], 'la');
  const letra = (x, y, s) => `<g class="xp-tok"><circle cx="${r2(x)}" cy="${r2(y)}" r="12"/><text x="${r2(x)}" y="${r2(y + 5)}" style="text-anchor:middle">${s}</text></g>`;
  const velo = (K, o, s) => `<g opacity="${K.n(cl(o, 0, 1))}">${s}</g>`;
  // Tabla de solubilidad [[°C, g]] leída a cualquier temperatura (entre dos datos, en línea recta).
  const tabla = (S, T) => {
    if (T <= S[0][0]) return S[0][1];
    for (let i = 1; i < S.length; i++) if (T <= S[i][0]) return r1(lerp(S[i - 1][1], S[i][1], (T - S[i - 1][0]) / (S[i][0] - S[i - 1][0])));
    return S[S.length - 1][1];
  };

  // ══ icf-cn-materia-1 · Estados y propiedades ══

  // Tres frascos en un cuarto frío: con la perilla de cada uno se dejan sus partículas juntas y quietas, juntas pero resbalando
  // o libres. El estado sale de comparar la temperatura del cuarto con la de fusión y la de ebullición de cada sustancia.
  const FE = { X: [58, 168, 278], top: 86, bot: 190 }, FEN = ['sólido', 'líquido', 'gas'], ABC = ['a', 'b', 'c'];
  const feEst = (q, T) => (T < q[1] ? 0 : T < q[2] ? 1 : 2);
  const fePart = (i, j, e, rel) => {
    const a = azar(i * 31 + j), b = azar(i * 17 + j * 7 + 3);
    const S = [(j % 3 - 1) * 10, FE.bot - 8 - Math.floor(j / 3) * 10], L = j < 5 ? [-20 + j * 10, FE.bot - 8] : [-15 + (j - 5) * 10, FE.bot - 17];
    const G = [-20 + a * 40, FE.top + 12 + b * (FE.bot - FE.top - 26)];
    const P = e <= 1 ? [lerp(S[0], L[0], e), lerp(S[1], L[1], e)] : [lerp(L[0], G[0], e - 1), lerp(L[1], G[1], e - 1)];
    const amp = e <= 1 ? lerp(0.7, 2, e) : lerp(2, 6, e - 1);
    return [cl(P[0] + Math.sin(rel * (3 + a * 2) + j) * amp, -22, 20), cl(P[1] + Math.cos(rel * (2.6 + b * 2) + j * 2) * amp * (e > 1 ? 1 : 0.35), FE.top + 6, FE.bot - 5)];
  };
  XG.tacto('materia-frascos-estado', {
    guia: [['drag', 'Sube o baja la perilla de cada frasco: las partículas se sueltan o se juntan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve la perilla de cada frasco.', alto: () => 214, vive: true,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ABC.map((k, i) => vAsa(k, FE.X[i] + 40, 172, 64, 0, 2, 1)),
    ok: (v, p) => p.sus.every((q, i) => v[ABC[i]] === feEst(q, p.T)),
    sol: p => Object.fromEntries(p.sus.map((q, i) => [ABC[i], feEst(q, p.T)])),
    texto: p => p.sus.map(q => `${q[0]}: ${FEN[feEst(q, p.T)]}`).join(', '),
    dib(v, K, p, f, mem) {
      const rel = mem.reloj || 0;
      let s = K.r(96, 6, 148, 24, 'fz', 6) + K.t(170, 23, `cuarto frío: ${K.sig(p.T)} °C`, 's tc');
      p.sus.forEach((q, i) => {
        const X = FE.X[i], e = cl(v[ABC[i]], 0, 2), bien = Math.round(e) === feEst(q, p.T);
        s += K.t(X, 48, q[0], 's') + K.t(X, 62, `derrite ${K.sig(q[1])} °C`, 's tm') + K.t(X, 75, `hierve ${K.sig(q[2])} °C`, 's tm');
        s += K.r(X - 28, FE.top, 54, FE.bot - FE.top, f > 0 ? (bien ? 'bien' : 'mal') : 'fc', 8) + K.r(X - 12, FE.top - 6, 22, 7, 'fz', 2);
        for (let j = 0; j < 9; j++) { const [x, y] = fePart(i, j, e, rel); s += K.c(X - 1 + x, y, 4, 'fA sn'); }
        s += K.l(X + 40, 172, X + 40, 108, 'lm') + [0, 1, 2].map(n => K.l(X + 36, 172 - n * 32, X + 44, 172 - n * 32, 'lm')).join('');
        s += K.f(f, K.t(X, 206, FEN[feEst(q, p.T)], bien ? 's to' : 's tf'));
      });
      return s;
    },
    aviso(v, p) {
      const i = p.sus.findIndex((q, j) => v[ABC[j]] !== feEst(q, p.T)), q = p.sus[Math.max(0, i)];
      return `Revisa el frasco de ${q[0]}: ubica los ${K0(p.T)} °C frente a la temperatura a la que se derrite (${K0(q[1])}) y a la que hierve (${K0(q[2])}).`;
    },
    bien: (v, p) => `A ${K0(p.T)} °C: por debajo de la temperatura a la que se derrite, sólido; entre las dos, líquido; por encima de la que hierve, gas.`,
  });
  function K0(x) { return String(x).replace('-', '−'); }

  // La vela sobre la balanza: se derrite (cambio físico: la cera sigue en el plato) y se quema (cambio químico: se va como gas).
  const velaM = (p, min) => p.m0 - p.quema * min;
  XG.ensayo('materia-vela-balanza', {
    guia: LANZA('Arrastra los minutos que arderá la vela y toca ▶: la balanza muestra lo que queda.'),
    pie: 'Escoge los minutos y enciende la vela.', alto: () => 236, ms: 2600, vive: true,
    lanza: () => [306, 208],
    ini: () => ({ t: 0 }),
    asas: p => [hAsa('t', 40, 216, 208, 0, p.max, 1)],
    logra: (v, p) => Math.abs(velaM(p, v.t) - p.meta) < 1e-6,
    resultado: (v, p) => `Tras ${r1(v.t)} min la balanza marca ${r1(velaM(p, v.t))} g: los ${r1(p.derrite * v.t)} g derretidos siguen en el plato.`,
    sol: p => ({ t: (p.m0 - p.meta) / p.quema }), texto: p => `${(p.m0 - p.meta) / p.quema} minutos`,
    aviso: () => 'La cera derretida sigue siendo cera y sigue en el plato. La balanza solo baja por lo que se quema, que se va al aire como gas.',
    bien: (v, p) => `Solo se van los ${r1(p.m0 - p.meta)} g que se queman: ${r1(p.m0 - p.meta)} ÷ ${p.quema} = ${r1((p.m0 - p.meta) / p.quema)} min. Derretirse es un cambio físico: esa cera sigue ahí.`,
    lee: (v, p) => `$${p.m0} - ${p.quema} \\times ${r1(v.t)} = ${r1(velaM(p, v.t))}$ g`,
    dib(v, K, p, t, mem) {
      const min = v.t * t, m = velaM(p, min), alto = Math.max(8, 84 * (1 - (p.quema + p.derrite) * min / p.m0)), charco = Math.min(46, p.derrite * min * 1.7), rel = mem.reloj || 0;
      let s = K.r(60, 150, 160, 30, 'fz', 6) + K.r(104, 157, 72, 17, 'fc', 3) + K.t(140, 170, `${r1(m).toFixed(1)} g`, 's') + K.r(50, 142, 180, 8, 'fc', 3);
      if (charco > 0.5) s += `<ellipse class="xf fg" cx="140" cy="141" rx="${K.n(14 + charco)}" ry="4"/>`;
      s += K.r(128, 140 - alto, 24, alto, 'fg', 3) + K.l(140, 140 - alto, 140, 134 - alto, 'lm');
      if (t < 1) s += llama(K, 140 + Math.sin(rel * 7) * 1.2, 134 - alto, 0.9);
      if (t > 0) for (let j = 0; j < 4; j++) { const u = (t * 3 + j / 4) % 1; s += velo(K, t < 1 ? 0.55 * (1 - u) : 0.25, K.c(140 + Math.sin(j * 2.1 + u * 5) * 9, 112 - alto - u * 34, 3 + u * 3, 'fM')); }
      s += K.r(236, 40, 98, 86, 'fc', 6) + K.t(285, 58, 'se quema', 's tm') + K.t(285, 73, `${p.quema} g cada minuto`, 's') + K.t(285, 96, 'se derrite', 's tm') + K.t(285, 111, `${p.derrite} g cada minuto`, 's');
      s += riel(K, 40, 216, 208, p.max);
      for (let n = 0; n <= p.max; n += 2) s += K.t(40 + n / p.max * 216, 196, n, 's tm');
      mem.rastros.forEach(q => { s += K.c(40 + q.v.t / p.max * 216, 208, 4, 'fM rastro'); });
      return s + K.t(40, 231, `minutos encendida: ${r1(v.t)}`, 's ta', 'start');
    },
  });

  // La curva de calentamiento: cuatro puntos (cuando empieza y termina de derretirse, cuando rompe a hervir y más tarde).
  const CC = { x0: 46, y0: 196, w: 278, h: 160 };
  const ccX = (p, m) => CC.x0 + m / p.tmax * CC.w, ccY = (p, T) => CC.y0 - (T - p.T0) / 160 * CC.h;
  const CCK = ['a', 'b', 'c', 'd'], CCS = [0, 0, 100, 100];
  XG.tacto('materia-curva-calor', {
    guia: [['drag', 'Sube cada punto hasta la temperatura que marca el termómetro en ese minuto.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra los cuatro puntos de la gráfica.', alto: () => 228,
    ini: p => Object.fromEntries(CCK.map(k => [k, p.T0])),
    asas: p => CCK.map((k, i) => ({ k, min: p.T0, max: p.T0 + 160, paso: 10, cara: XG.asa.v, en: v => [ccX(p, p.t[i]), ccY(p, v[k])], de: (x, y) => p.T0 + (CC.y0 - y) / CC.h * 160 })),
    ok: v => CCK.every((k, i) => v[k] === CCS[i]),
    sol: () => Object.fromEntries(CCK.map((k, i) => [k, CCS[i]])),
    texto: p => `0 °C del minuto ${p.t[0]} al ${p.t[1]} y 100 °C del ${p.t[2]} al ${p.t[3]}`,
    dib(v, K, p, f) {
      let s = K.l(CC.x0, CC.y0, CC.x0 + CC.w, CC.y0, 'lm') + K.l(CC.x0, CC.y0, CC.x0, CC.y0 - CC.h, 'lm') + K.t(CC.x0 - 4, 30, '°C', 's tm', 'end');
      [0, 50, 100].forEach(T => { s += K.l(CC.x0, ccY(p, T), CC.x0 + CC.w, ccY(p, T), 'ls') + K.t(CC.x0 - 6, ccY(p, T) + 4, T, 's tm', 'end'); });
      s += K.t(CC.x0 - 6, CC.y0 + 4, K0(p.T0), 's tm', 'end');
      p.t.forEach(m => { s += K.l(ccX(p, m), CC.y0, ccX(p, m), CC.y0 + 5, 'lm') + K.t(ccX(p, m), CC.y0 + 17, m, 's tm'); });
      s += K.t(CC.x0, CC.y0 + 17, 0, 's tm') + K.t(CC.x0 + CC.w / 2 - 30, CC.y0 + 30, 'minutos', 's tm');
      const pts = [[CC.x0, ccY(p, p.T0)], ...CCK.map((k, i) => [ccX(p, p.t[i]), ccY(p, v[k])])];
      s += K.pl(pts, 'la gr');
      const bien = [[CC.x0, ccY(p, p.T0)], ...CCS.map((T, i) => [ccX(p, p.t[i]), ccY(p, T)])];
      s += K.f(f, K.pl(bien, 'lo d') + ['hielo', 'hielo + agua', 'agua', 'agua + vapor'].map((n, i) => K.t((bien[i][0] + bien[i + 1][0]) / 2, 24, n, 's to')).join('')
        + p.t.slice(0, 3).map(m => K.l(ccX(p, m), 30, ccX(p, m), CC.y0, 'ls d')).join(''));
      return s;
    },
    aviso: (v, p) => (v.a !== v.b ? `Del minuto ${p.t[0]} al ${p.t[1]} el hielo se está derritiendo: mientras dura un cambio de estado, la energía no sube la temperatura.`
      : v.c !== v.d ? `Del minuto ${p.t[2]} al ${p.t[3]} el agua ya está hirviendo: mientras hierve, la energía la vuelve vapor y la temperatura no cambia.`
        : v.a !== 0 ? 'El tramo plano del hielo va a una temperatura fija: aquella a la que se derrite. Recuerda cuál es.' : 'El segundo tramo plano va a la temperatura a la que hierve el agua junto al mar. Recuerda cuál es.'),
    bien: () => 'Mientras cambia de estado la temperatura se queda quieta: en 0 °C al derretirse y en 100 °C al hervir, a nivel del mar.',
  });

  // La probeta con tres capas: cada objeto baja hasta encontrar un líquido más denso que él. Solo se dan masa y volumen.
  const FC = { ys: [40, 72, 112, 152, 184], lane: [224, 260, 296] };
  const fcY = k => { const a = cl(k, 0, 4), i = Math.min(3, Math.floor(a)); return lerp(FC.ys[i], FC.ys[i + 1], a - i); };
  const fcK = y => { const ys = FC.ys; if (y <= ys[0]) return 0; for (let i = 0; i < 4; i++) if (y <= ys[i + 1]) return i + (y - ys[i]) / (ys[i + 1] - ys[i]); return 4; };
  const fcNivel = (p, o) => 1 + p.liq.filter(l => l[1] < o[2] / o[3]).length;
  const FCD = ['fuera', 'flota arriba de todo', 'queda entre la primera y la segunda capa', 'queda entre la segunda y la tercera capa', 'se va al fondo'];
  XG.tacto('materia-flota-capas', {
    guia: [['drag', 'Baja cada objeto por la probeta hasta la altura donde se queda quieto.', { tile: 'A', slot: 'ahí' }]],
    pie: 'Arrastra cada objeto dentro de la probeta.', alto: () => 206,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: p => p.obj.map((o, i) => ({ k: ABC[i], min: 0, max: 4, paso: 1, inv: true, en: v => [FC.lane[i], fcY(v[ABC[i]])], de: (x, y) => fcK(y), cara: (x, y) => letra(x, y, o[0]) })),
    ok: (v, p) => p.obj.every((o, i) => v[ABC[i]] === fcNivel(p, o)),
    sol: p => Object.fromEntries(p.obj.map((o, i) => [ABC[i], fcNivel(p, o)])),
    texto: p => p.obj.map(o => `${o[0]} ${FCD[fcNivel(p, o)]}`).join('; '),
    dib(v, K, p, f) {
      const cls = ['fg', 'ag', 'ff'];
      let s = K.r(202, 56, 118, 138, 'fc', 5) + K.t(196, 62, 'g/cm³', 's tm', 'end');
      p.liq.forEach((l, i) => { s += K.r(203, FC.ys[i + 1], 116, 40, cls[i], 0) + K.t(196, FC.ys[i + 1] + 24, `${l[0]} ${l[1]}`, 's tm', 'end'); });
      p.obj.forEach((o, i) => {
        const y = 78 + i * 44, n = fcNivel(p, o);
        s += K.t(10, y, `${o[0]} · ${o[1]}`, 's', 'start') + K.t(10, y + 14, `${o[2]} g · ${o[3]} cm³`, 's tm', 'start');
        s += K.f(f, K.t(10, y + 28, `${r2(o[2] / o[3])} g/cm³`, 's to', 'start') + K.arc(FC.lane[i], fcY(n), 16, 0, 360, Math.round(v[ABC[i]]) === n ? 'lo' : 'lf'));
        if (f > 0) s += letra(FC.lane[i], fcY(v[ABC[i]]), o[0]);
      });
      return s;
    },
    aviso(v, p) {
      const o = p.obj.find((q, i) => v[ABC[i]] !== fcNivel(p, q)) || p.obj[0];
      return `Revisa el objeto ${o[0]}: no importa qué tan grande o pesado sea. Reparte sus gramos entre sus cm³ y compara ese número con el de cada líquido.`;
    },
    bien: (v, p) => p.obj.map(o => `${o[0]}: ${o[2]} ÷ ${o[3]} = ${r2(o[2] / o[3])} g/cm³, ${FCD[fcNivel(p, o)]}`).join('. ') + '.',
  });

  // La olla en la montaña: la altura cambia la temperatura a la que hierve; la llama solo cambia qué tan pronto hierve.
  const OA = { x0: 40, w: 210, y0: 190, h: 110 };
  const oaXY = (p, h) => [OA.x0 + h / p.max * OA.w, OA.y0 - h / p.max * OA.h], oaTeb = (p, h) => 100 - h / p.cada;
  XG.ensayo('materia-olla-altura', {
    guia: LANZA('Lleva la olla por la ladera, escoge la llama y toca ▶: el termómetro muestra a cuánto hierve.'),
    pie: 'Lleva la olla a una altura, escoge la llama y enciende.', alto: () => 244, ms: 2800,
    lanza: () => [308, 44],
    ini: () => ({ h: 0, ll: 1 }),
    asas: p => [{ k: 'h', min: 0, max: p.max, paso: p.cada, teclaH: true, en: v => oaXY(p, v.h), de: x => (x - OA.x0) / OA.w * p.max }, hAsa('ll', 226, 60, 226, 1, 3, 1)],
    logra: (v, p) => Math.abs(oaTeb(p, v.h) - p.meta) < 1e-6,
    resultado: (v, p) => `A ${Math.round(v.h)} m el agua hirvió a ${r1(oaTeb(p, v.h))} °C y de ahí no pasó, con la llama en ${Math.round(v.ll)}.`,
    sol: p => ({ h: (100 - p.meta) * p.cada, ll: 1 }), texto: p => `a ${(100 - p.meta) * p.cada} m de altura, con cualquier llama`,
    aviso: () => 'Más llama no sube la temperatura a la que hierve el agua: solo la hace hervir antes. Lo que la cambia es la altura: cuenta cuántos grados debe bajar.',
    bien: (v, p) => `De 100 a ${p.meta} °C hay ${100 - p.meta} grados; a ${p.cada} m por grado son ${(100 - p.meta) * p.cada} m. La llama solo decide qué tan pronto hierve.`,
    lee: (v, p) => `$100 - ${Math.round(v.h)} \\div ${p.cada} = ${r1(oaTeb(p, v.h))}$ °C`,
    dib(v, K, p, t, mem) {
      const [x, y] = oaXY(p, v.h), Teb = oaTeb(p, v.h), llega = 1 / (0.8 + v.ll * 0.6), T = t > 0 ? Math.min(Teb, 15 + (Teb - 15) * t / llega) : 15;
      let s = K.p([[10, 200], [OA.x0, OA.y0], [OA.x0 + OA.w, OA.y0 - OA.h], [272, 94], [332, 200]], 'fz');
      for (let h = 0; h <= p.max; h += p.cada * 2) { const [a, b] = oaXY(p, h); s += K.l(a, b, a + 5, b + 7, 'lm') + K.t(a + 8, b + 18, `${h} m`, 's tm', 'start'); }
      mem.rastros.forEach(q => { const [a, b] = oaXY(p, q.v.h); s += K.c(a, b, 4, 'fM rastro'); });
      s += llama(K, x, y - 6, 0.45 + v.ll * 0.2) + K.r(x - 13, y - 32, 26, 15, 'fc', 3) + K.l(x - 16, y - 32, x + 16, y - 32, 'la') + K.t(x, y - 40, `${Math.round(v.h)} m`, 's ta');
      if (t > 0 && T >= Teb - 0.01) for (let j = 0; j < 3; j++) { const u = (t * (2 + v.ll) + j / 3) % 1; s += velo(K, 0.6 * (1 - u), K.c(x - 6 + j * 6, y - 50 - u * 22, 3 + u * 3, 'fM')); }
      s += K.r(14, 10, 108, 46, 'fc', 6) + K.t(68, 27, 'termómetro del agua', 's tm') + K.t(68, 46, `${r1(T)} °C`, t >= 1 ? (Math.abs(Teb - p.meta) < 1e-6 ? 'b to' : 'b tf') : 'b');
      return s + K.t(218, 230, 'llama', 's tm', 'end') + riel(K, 226, 60, 226, 2) + K.t(296, 230, Math.round(v.ll), 's ta', 'start');
    },
  });

  // La botella en el congelador: la masa no cambia, pero el hielo ocupa más (0.92 g por cm³).
  const BC = { y0: 206, h: 160 }, bcY = c => BC.y0 - (c - 250) / 250 * BC.h;
  XG.ensayo('materia-botella-congela', {
    guia: LANZA('Arrastra el nivel del agua de la botella y toca ▶: se congela y se ve cuánto ocupa el hielo.'),
    pie: 'Pon el nivel del agua y congela la botella.', alto: () => 232, ms: 2600,
    lanza: () => [300, 196],
    ini: p => ({ a: p.min }),
    asas: p => [{ k: 'a', min: p.min, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [150, bcY(v.a)], de: (x, y) => 250 + (BC.y0 - y) / BC.h * 250 }],
    logra: (v, p) => Math.abs(v.a / p.d - p.cap) < 0.5,
    resultado(v, p) {
      const h = v.a / p.d;
      return `${r1(v.a)} g de agua dieron ${r1(h)} cm³ de hielo: ${h > p.cap + 0.5 ? 'no cupo y la botella se rajó' : h < p.cap - 0.5 ? `sobraron ${r1(p.cap - h)} cm³` : 'llenó la botella justo'}.`;
    },
    sol: p => ({ a: Math.round(p.cap * p.d) }), texto: p => `${Math.round(p.cap * p.d)} cm³ de agua`,
    aviso: p => 'Al congelarse, el agua conserva sus gramos pero ocupa más espacio. Calcula cuántos gramos de hielo caben en la botella llena: esa es el agua que puedes poner.',
    bien: (v, p) => `La masa no cambia al congelarse: ${p.cap} cm³ de hielo son ${p.cap} × ${p.d} = ${Math.round(p.cap * p.d)} g, que como agua ocupan ${Math.round(p.cap * p.d)} cm³.`,
    lee: (v, p) => `$${r1(v.a)} \\div ${p.d} = ${r1(v.a / p.d)}$ cm³ de hielo`,
    dib(v, K, p, t, mem) {
      const vol = v.a * (1 + (1 / p.d - 1) * t), raja = vol > p.cap + 0.5, top = bcY(Math.min(vol, p.cap));
      let s = K.r(84, 24, 24, 24, 'fc', 3) + K.r(82, 18, 28, 8, 'fz', 2) + K.r(60, 46, 72, 170, t >= 1 ? (raja ? 'mal' : Math.abs(vol - p.cap) < 0.5 ? 'bien' : 'fc') : 'fc', 8);
      s += K.r(61, top, 70, 215 - top, t > 0.4 ? 'cu' : 'ag', 4);
      for (let c = 300; c <= 500; c += 50) s += K.l(60, bcY(c), 69, bcY(c), 'lm') + K.t(54, bcY(c) + 4, c, 's tm', 'end');
      s += K.t(54, 30, 'cm³', 's tm', 'end');
      mem.rastros.forEach(q => { s += K.l(62, bcY(q.v.a), 130, bcY(q.v.a), 'lm d rastro'); });
      if (raja && t > 0) s += K.pl([[70, 60], [84, 78], [76, 96], [92, 118]], 'lf') + K.pl([[124, 54], [112, 74], [120, 92]], 'lf');
      s += K.r(192, 30, 136, 112, 'fz', 8) + K.t(260, 52, 'CONGELADOR', 's tc') + K.t(260, 78, '−18 °C', 'b tc') + K.t(260, 104, 'agua: 1 g cada cm³', 's tc') + K.t(260, 122, `hielo: ${p.d} g cada cm³`, 's tc');
      return s + K.t(240, 170, t > 0 ? `hielo: ${r1(vol)} cm³` : `agua: ${r1(v.a)} g`, 's', 'middle');
    },
  });

  // En movimiento: la sal sube la densidad del agua hasta igualar la del alimento, que entonces queda a media agua.
  const hsDw = (t, x) => (t.V + x) / t.V;
  XG.suelta('materia-huevo-sal', {
    guia: [['drag', 'Arrastra el salero hasta los gramos de sal y suéltalo: se disuelve y el alimento sube o se queda.', { tile: '●', slot: 'ahí' }]],
    alto: 238, ms: 2200, pie: 'Arrastra el salero y suéltalo.',
    asa: () => ({ min: 0, max: 60, paso: 5, ini: 0, cara: XG.asa.h, en: x => [50 + x / 60 * 240, 208], de: px => (px - 50) / 240 * 60 }),
    meta: t => Math.round(t.V * (t.d - 1)),
    dib(t, x, K, p, f) {
      const dw = hsDw(t, x), igual = Math.abs(dw - t.d) < 1e-9, y = lerp(150, igual ? 108 : dw > t.d ? 66 : 150, f);
      let s = K.r(96, 50, 148, 118, 'fc', 6) + K.r(97, 58, 146, 109, 'ag', 5) + velo(K, Math.min(0.45, x / 130) * f, K.r(97, 58, 146, 109, 'fM', 5));
      s += `<ellipse class="xf fg" cx="170" cy="${K.n(y)}" rx="24" ry="15"/>` + K.t(170, y + 4, t.obj, 's');
      s += K.t(14, 28, `${t.obj}: ${t.d} g/cm³`, 's', 'start') + K.t(326, 28, `agua: ${t.V} cm³`, 's tm', 'end');
      s += riel(K, 50, 240, 208, 12);
      for (let n = 0; n <= 60; n += 10) s += K.t(50 + n * 4, 194, n, 's tm');
      if (f >= 1) s += K.r(252, 86, 84, 40, igual ? 'bien' : 'mal', 6) + K.t(294, 102, 'agua salada', 's') + K.t(294, 118, `${r2(dw)} g/cm³`, 's');
      return s + K.t(170, 233, `sal: ${x} g`, 's ta');
    },
    falla: (t, x) => (hsDw(t, x) < t.d ? `Con ${x} g el agua queda en ${r2(hsDw(t, x))} g/cm³, menos densa que ${t.art} ${t.obj}: sigue en el fondo.`
      : `Con ${x} g el agua queda en ${r2(hsDw(t, x))} g/cm³, más densa que ${t.art} ${t.obj}: sube y flota.`),
    cuenta: t => `$\\dfrac{${t.V} + ${Math.round(t.V * (t.d - 1))}}{${t.V}} = ${t.d}$ g/cm³`,
  });

  // ══ icf-cn-materia-2 · Mezclas y separación ══

  // La lupa de partículas: una sustancia pura, una mezcla homogénea y una heterogénea se distinguen por lo que hay adentro.
  const LM = { X: [58, 170, 282] }, LMN = ['', 'una sola sustancia', 'mezcla homogénea', 'mezcla heterogénea'];
  const lmVista = (K, X, k, i, rel) => {
    if (k < 1) return K.t(X, 147, '?', 'b tm');
    let s = '';
    for (let j = 0; j < 12; j++) {
      const a = azar(j * 5 + 1), b = azar(j * 9 + 4), oro = k === 2 ? j % 3 === 0 : k === 3 && j >= 7, ang = j * 2.4 + a, rad = 8 + ((j * 7) % 5) * 4.4;
      let x = Math.cos(ang) * rad, y = Math.sin(ang) * rad;
      if (k === 3) { x = oro ? (j - 9) * 9 : -22 + (j % 4) * 14 + a * 4; y = oro ? 17 + (j % 2) * 7 : -18 + Math.floor(j / 4) * 12 + b * 3; }
      const m = oro && k === 3 ? 0.3 : 1.6;
      s += K.c(X + x + Math.sin(rel * (2 + a * 2) + j + i) * m, 140 + y + Math.cos(rel * (2.3 + b) + j * 2) * m, oro ? 4.6 : 4, oro ? 'fG sn' : 'fA sn');
    }
    return s;
  };
  XG.tacto('materia-lupa-mezcla', {
    guia: [['drag', 'Desliza el botón de cada lupa para cambiar la vista de partículas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Desliza cada lupa hasta su vista.', alto: () => 238, vive: true,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ABC.map((k, i) => ({ k, min: 0, max: 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [LM.X[i] - 30 + v[k] * 20, 200], de: x => (x - LM.X[i] + 30) / 20 })),
    ok: (v, p) => p.fr.every((q, i) => v[ABC[i]] === q[1]),
    sol: p => Object.fromEntries(p.fr.map((q, i) => [ABC[i], q[1]])),
    texto: p => p.fr.map(q => `${q[0]}: ${LMN[q[1]]}`).join('; '),
    dib(v, K, p, f, mem) {
      let s = '';
      p.fr.forEach((q, i) => {
        const X = LM.X[i], k = cl(Math.round(v[ABC[i]]), 0, 3), bien = k === q[1];
        s += vaso(K, X - 17, 10, 34, 40, 30) + (q[1] === 3 ? K.r(X - 16, 43, 32, 7, 'fG', 2) : '') + K.t(X, 68, q[0], 's');
        s += K.c(X, 140, 36, 'fc') + lmVista(K, X, k, i, mem.reloj || 0) + K.arc(X, 140, 36, 0, 360, f > 0 ? (bien ? 'lo' : 'lf') : 'la') + K.l(X + 26, 166, X + 40, 180, 'la gr');
        s += riel(K, X - 30, 60, 200, 3) + K.f(f, K.t(X, 230, LMN[q[1]], bien ? 's to' : 's tf'));
      });
      return s;
    },
    aviso(v, p) {
      const q = p.fr.find((r, i) => v[ABC[i]] !== r[1]) || p.fr[0];
      return q[1] === 1 ? `En el frasco de ${q[0]} hay una sola sustancia: en su lupa no puede haber partículas de otra clase.`
        : q[1] === 2 ? `Que el frasco de ${q[0]} se vea parejo no lo hace puro: la otra sustancia sigue ahí, repartida por igual entre el agua.`
          : `En el frasco de ${q[0]} los granos no se reparten: quedan juntos, aparte del agua. Por eso a simple vista se distinguen dos partes.`;
    },
    bien: () => 'Pura: un solo tipo de partícula. Homogénea: dos tipos repartidos por igual. Heterogénea: dos tipos, cada uno en su zona.',
  });

  // El embudo de decantación recién agitado: se decide cuántos cm³ dejar salir para que arriba quede solo el menos denso.
  const elV = l => l[2] / l[1];
  XG.tacto('materia-embudo-llave', {
    guia: [['drag', 'Sube la marca hasta los cm³ que vas a dejar salir por la llave.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la marca de lo que dejarás salir.', alto: () => 230,
    ini: () => ({ s: 0 }),
    asas: p => [vAsa('s', 296, 212, 160, 0, p.max, p.paso)],
    ok: (v, p) => Math.abs(v.s - elV(p.abajo)) < 1e-6,
    sol: p => ({ s: Math.round(elV(p.abajo)) }), texto: p => `dejar salir ${Math.round(elV(p.abajo))} cm³`,
    dib(v, K, p, f) {
      const Va = elV(p.abajo), Vo = elV(p.arriba), tot = Va + Vo, e = 110 / tot, posa = Math.min(1, f * 2), sale = v.s * Math.max(0, f * 2 - 1);
      const agua = Math.max(0, Va - sale), aceite = Vo - Math.max(0, sale - Va), cae = Math.min(sale, Va), cae2 = Math.max(0, sale - Va), e2 = 66 / tot;
      let s = K.r(60, 14, 70, 114, 'fc', 10) + K.r(91, 128, 8, 20, 'fc', 1) + K.r(82, 134, 26, 5, 'fz', 2);
      s += K.r(61, 126 - agua * e, 68, agua * e, 'ag', 3) + K.r(61, 126 - (agua + aceite) * e, 68, aceite * e, 'fg', 3);
      s += velo(K, 1 - posa, K.r(61, 16, 68, 110, 'fM', 8)) + (f === 0 ? K.t(95, 74, 'turbio', 's') : '');
      s += vaso(K, 54, 152, 82, 70, 0) + K.r(55, 221 - cae * e2, 80, cae * e2, 'ag', 2) + K.r(55, 221 - (cae + cae2) * e2, 80, cae2 * e2, 'fg', 2);
      [p.arriba, p.abajo].forEach((l, i) => { s += K.t(196, 50 + i * 62, l[0], 's') + K.t(196, 65 + i * 62, `${l[2]} g`, 's tm') + K.t(196, 80 + i * 62, `${l[1]} g/cm³`, 's tm'); });
      s += K.l(296, 212, 296, 52, 'lm') + K.t(276, 36, 'dejar salir', 's tm') + K.t(296, 228, 'cm³', 's tm');
      for (let c = 0; c <= p.max; c += 50) s += K.l(292, 212 - c / p.max * 160, 300, 212 - c / p.max * 160, 'lm') + (c % 100 ? '' : K.t(286, 216 - c / p.max * 160, c, 's tm', 'end'));
      if (f >= 1) s += K.t(200, 186, 'queda en el embudo', 's tm') + K.t(200, 202, `${r1(agua)} de ${p.abajo[0]}`, agua > 0.5 ? 's tf' : 's to') + K.t(200, 216, `${r1(aceite)} de ${p.arriba[0]}`, aceite < Vo - 0.5 ? 's tf' : 's to');
      return s;
    },
    aviso: (v, p) => (v.s < elV(p.abajo) ? `Todavía quedaría ${p.abajo[0]} debajo: sale primero el líquido más denso, y su volumen es su masa entre su densidad.`
      : `Se te iría ${p.arriba[0]} al vaso: solo debe salir el líquido de abajo, el más denso. Su volumen es su masa entre su densidad.`),
    bien: (v, p) => `El más denso (${p.abajo[0]}) queda abajo y sale primero: ${p.abajo[2]} ÷ ${p.abajo[1]} = ${r1(elV(p.abajo))} cm³. Arriba quedan los ${r1(elV(p.arriba))} cm³ de ${p.arriba[0]}.`,
  });

  // Destilar: hierve primero lo que hierve a menor temperatura, y su vapor solo se recoge si el tubo se enfría.
  const dvH = (p, T) => p.liq.filter(l => T >= l[1]);
  const dvTubo = u => (u < 0.2 ? [96, 88 - u * 90] : u < 0.4 ? [96 + (u - 0.2) * 170, 70] : u < 0.9 ? [130 + (u - 0.4) * 240, 70 + (u - 0.4) * 120] : [250, 130 + (u - 0.9) * 200]);
  XG.ensayo('materia-destila-vapor', {
    guia: LANZA('Escoge la temperatura del matraz, abre o cierra el agua fría y toca ▶: se ve qué llega al frasco.'),
    pie: 'Escoge la temperatura y el agua fría, y enciende.', alto: () => 244, ms: 2800,
    lanza: () => [306, 196],
    ini: () => ({ T: 40, f: 0 }),
    asas: () => [vAsa('T', 24, 214, 140, 40, 110, 5), hAsa('f', 176, 40, 50, 0, 1, 1)],
    logra(v, p) { const h = dvH(p, v.T); return Math.round(v.f) === 1 && h.length === 1 && h[0] === p.liq[p.quiere]; },
    resultado(v, p) {
      const h = dvH(p, v.T).map(l => l[0]);
      return !h.length ? `A ${r1(v.T)} °C nada hierve: no sale vapor.` : Math.round(v.f) !== 1 ? `Hirvió ${h.join(' y ')}, pero sin agua fría el vapor se fue al aire.`
        : h.length > 1 ? `Al frasco pasaron ${h.join(' y ')}: salieron revueltos.` : `Al frasco pasó solo ${h[0]}, otra vez líquido.`;
    },
    sol: p => ({ T: Math.ceil((p.liq[0][1] + p.liq[1][1]) / 10) * 5, f: 1 }), texto: p => `entre ${p.liq[0][1]} y ${p.liq[1][1]} °C, con el agua fría abierta`,
    aviso: (v, p) => (Math.round(v.f) !== 1 ? 'Destilar es hervir y además enfriar el vapor para que vuelva a ser líquido: sin agua fría en el tubo, el vapor se pierde.'
      : `Para que salga solo ${p.liq[p.quiere][0]}, el matraz debe estar a una temperatura en la que ya hierva ese líquido y todavía no hiervan los otros.`),
    bien: (v, p) => `Entre ${p.liq[0][1]} y ${p.liq[1][1]} °C solo hierve el ${p.liq[0][0]}; su vapor se enfría en el tubo y cae líquido al frasco. Los demás se quedan en el matraz.`,
    dib(v, K, p, t, mem) {
      const h = dvH(p, v.T), frio = Math.round(v.f) === 1;
      let s = K.l(24, 214, 24, 74, 'lm') + K.t(24, 62, '°C', 's tm');
      for (let T = 40; T <= 110; T += 10) s += K.l(20, 214 - (T - 40) * 2, 28, 214 - (T - 40) * 2, 'lm') + K.t(38, 218 - (T - 40) * 2, T, 's tm', 'start');
      mem.rastros.forEach(q => { s += K.c(24, 214 - (q.v.T - 40) * 2, 4, 'fM rastro'); });
      s += K.p([[142, 82], [150, 66], [236, 109], [228, 125]], frio ? 'ag' : 'fc') + K.pl([[96, 122], [96, 70], [130, 70], [250, 130], [250, 152]], 'la gr');
      s += K.c(96, 150, 30, 'fc') + K.sec(96, 150, 29, 180, 360, 'ag') + K.t(96, 146, `${r1(v.T)} °C`, 's') + llama(K, 96, 204, 1) + K.r(84, 204, 24, 6, 'fz', 2);
      s += riel(K, 176, 40, 50, 1) + K.t(196, 32, 'agua fría', 's tm') + K.t(230, 54, frio ? 'abierta' : 'cerrada', 's ta', 'start');
      s += K.t(330, 76, 'hierven a', 's tm', 'end') + p.liq.map((l, i) => K.t(330, 92 + i * 14, `${l[0]}: ${l[1]} °C`, 's', 'end')).join('');
      s += vaso(K, 228, 152, 44, 58, t > 0 && h.length && frio ? 40 * t : 0, h.length > 1 ? 'fM' : 'fg');
      if (t > 0 && h.length) {
        for (let j = 0; j < 4; j++) { const u = (t * 4 + j / 4) % 1; s += K.c(84 + j * 8, 170 - u * 18, 2.5, 'fc'); }
        for (let j = 0; j < 3; j++) { const u = (t * 3 + j / 3) % 1; if (frio || u < 0.45) { const [x, y] = dvTubo(u); s += K.c(x, y, 3.5, u > 0.5 ? 'fg' : 'fM sn'); } }
        if (!frio) for (let j = 0; j < 3; j++) { const u = (t * 3 + j / 3) % 1; s += velo(K, 0.6 * (1 - u), K.c(250 + Math.sin(j + u * 4) * 10, 146 - u * 30, 4 + u * 4, 'fM')); }
      }
      if (t >= 1) s += K.t(250, 230, h.length && frio ? h.map(l => l[0]).join(' + ') : 'vacío', 's');
      return s;
    },
  });

  // El filtro: en el papel quedan los granos; lo disuelto pasa con el agua. Y entre los dos está toda la masa.
  XG.tacto('materia-filtro-pasa', {
    guia: [['drag', 'Sube las dos barras: los gramos que quedan en el papel y los que llegan al vaso.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la punta de las dos barras.', alto: () => 230,
    ini: () => ({ r: 0, v: 100 }),
    asas: () => [vAsa('r', 190, 200, 130, 0, 60, 10), vAsa('v', 280, 200, 130, 100, 200, 10)],
    ok: (v, p) => v.r === p.arena && v.v === p.agua + p.azucar,
    sol: p => ({ r: p.arena, v: p.agua + p.azucar }), texto: p => `${p.arena} g en el papel y ${p.agua + p.azucar} g en el vaso`,
    dib(v, K, p, f) {
      const yr = 200 - v.r / 60 * 130, yv = 200 - (v.v - 100) / 100 * 130;
      let s = K.t(80, 24, 'agua + azúcar + arena', 's tm') + K.p([[40, 40], [120, 40], [86, 94], [74, 94]], 'fc') + K.r(76, 94, 8, 24, 'fc', 1);
      s += velo(K, 1 - f, K.p([[48, 46], [112, 46], [84, 90], [76, 90]], 'fM')) + vaso(K, 44, 128, 72, 76, 30 + 24 * f);
      s += K.f(f, [0, 1, 2, 3, 4, 5].map(j => K.c(64 + j * 6.4, 62 + (j % 2) * 9 + (j === 2 || j === 3 ? 12 : 0), 3.4, 'fG sn')).join('') + [0, 1, 2, 3, 4].map(j => K.c(56 + j * 12, 186 - (j % 3) * 9, 1.6, 'fF sn')).join('')
        + K.t(126, 70, 'arena', 's to', 'start') + K.t(122, 168, 'agua y', 's to', 'start') + K.t(122, 182, 'azúcar', 's to', 'start'));
      s += K.l(168, 200, 304, 200, 'lm') + K.r(176, yr, 28, 200 - yr, f >= 1 ? (v.r === p.arena ? 'bien' : 'mal') : 'fg', 2) + K.r(266, yv, 28, 200 - yv, f >= 1 ? (v.v === p.agua + p.azucar ? 'bien' : 'mal') : 'ag', 2);
      return s + K.t(190, 218, 'en el papel', 's tm') + K.t(280, 218, 'en el vaso', 's tm') + K.t(190, yr - 19, `${r1(v.r)} g`, 's') + K.t(280, yv - 19, `${r1(v.v)} g`, 's');
    },
    aviso: (v, p) => (v.r !== p.arena ? 'El papel detiene granos, no lo que está disuelto: piensa qué sustancias pasan por sus huecos junto con el agua.'
      : 'Nada se pierde al filtrar: todo lo que no quedó en el papel llegó al vaso, también lo que va disuelto en el agua.'),
    bien: (v, p) => `En el papel, solo la arena: ${p.arena} g. Al vaso pasan el agua y el azúcar disuelta: ${p.agua} + ${p.azucar} = ${p.agua + p.azucar} g. Entre los dos está toda la mezcla.`,
  });

  // La cadena de separación: tres pasos, cuatro aparatos posibles. La corrida muestra qué sale de cada paso.
  const CSM = ['imán', 'filtro', 'olla abierta', 'destilador'], CSL = ['I', 'F', 'O', 'D'], CSX = [62, 150, 238];
  const csCorre = v => {
    let lote = ['hierro', 'arena', 'sal', 'agua'];
    const puros = [], pasos = [];
    ABC.forEach(k => {
      const m = cl(Math.round(v[k]), 0, 3);
      if (m < 2) {
        const sale = lote.filter(q => q === 'hierro' || (m === 1 && q === 'arena' && lote.includes('agua')) || (m === 1 && q === 'hierro'));
        const fuera = m === 0 ? lote.filter(q => q === 'hierro') : (lote.includes('agua') ? sale : []);
        if (fuera.length === 1) puros.push(fuera[0]);
        lote = lote.filter(q => !fuera.includes(q));
        return pasos.push({ m, a: fuera.length ? fuera.join(' + ') : 'no sale nada', b: '' });
      }
      if (!lote.includes('agua')) return pasos.push({ m, a: 'no sale nada', b: '' });
      const resto = lote.filter(q => q !== 'agua');
      if (m === 3) puros.push('agua');
      if (resto.length === 1) puros.push(resto[0]);
      lote = [];
      pasos.push({ m, a: (m === 3 ? 'agua recogida' : 'el agua se va') + (resto.length ? ', queda' : ''), b: resto.join(', ') });
    });
    return { puros, pasos, lote };
  };
  const csAparato = (K, m, x, y) => (m === 0 ? K.arc(x, y, 14, 0, 180, 'lf gr') + K.l(x - 14, y, x - 14, y + 16, 'lf gr') + K.l(x + 14, y, x + 14, y + 16, 'lf gr') + K.r(x - 18, y + 16, 8, 6, 'fz', 1) + K.r(x + 10, y + 16, 8, 6, 'fz', 1)
    : m === 1 ? K.p([[x - 20, y - 14], [x + 20, y - 14], [x + 3, y + 8], [x - 3, y + 8]], 'fc') + K.l(x, y + 8, x, y + 16, 'la') + vaso(K, x - 12, y + 12, 24, 14, 6)
      : m === 2 ? K.r(x - 16, y - 6, 32, 18, 'fz', 3) + llama(K, x, y + 26, 0.8) + K.pl([[x - 6, y - 10], [x - 9, y - 16], [x - 5, y - 22]], 'lm') + K.pl([[x + 6, y - 10], [x + 3, y - 16], [x + 7, y - 22]], 'lm')
        : K.c(x - 10, y + 2, 11, 'fc') + K.pl([[x - 10, y - 9], [x - 10, y - 18], [x + 4, y - 18], [x + 16, y - 2], [x + 16, y + 6]], 'la') + vaso(K, x + 9, y + 4, 14, 12, 5) + llama(K, x - 10, y + 26, 0.7));
  XG.ensayo('materia-cadena-separa', {
    guia: LANZA('Sube o baja el botón de cada paso para cambiar su aparato y toca ▶: la mezcla recorre la cadena.'),
    pie: 'Escoge el aparato de cada paso y pon a andar la cadena.', alto: () => 250, ms: 3200,
    lanza: () => [310, 96],
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ABC.map((k, i) => ({ k, min: 0, max: 3, paso: 1, inv: true, cara: XG.asa.v, en: v => [CSX[i], 150 + v[k] * 16], de: (x, y) => (y - 150) / 16 })),
    logra: v => csCorre(v).puros.length === 4,
    resultado(v) {
      const c = csCorre(v), falta = ['hierro', 'arena', 'sal', 'agua'].filter(q => !c.puros.includes(q));
      return `Por separado salió: ${c.puros.join(', ') || 'nada'}.${falta.length ? ` Sin recuperar: ${falta.join(', ')}.` : ''}`;
    },
    sol: () => ({ a: 0, b: 1, c: 3 }), texto: () => 'imán, filtro y destilador, en ese orden',
    aviso(v) {
      const m = ABC.map(k => Math.round(v[k]));
      return m.includes(2) ? 'A olla abierta el vapor se va al aire: así el agua no se recupera. Hace falta enfriar ese vapor y recogerlo.'
        : m.indexOf(1) > -1 && (m.indexOf(0) < 0 || m.indexOf(1) < m.indexOf(0)) ? 'El filtro detiene juntos los granos de hierro y de arena: saca antes lo que tiene una propiedad que la arena no tiene.'
          : m.indexOf(3) > -1 && m.indexOf(3) < 2 ? 'Si quitas el agua antes de tiempo, la sal queda revuelta con lo demás. Lo disuelto se deja para el final.'
            : 'Cada paso debe aprovechar una diferencia: lo que un imán atrae, el tamaño de los granos y, de último, lo que está disuelto.';
    },
    bien: () => 'Imán: sale el hierro. Filtro: la arena queda en el papel. Destilador: el agua se evapora, se enfría y se recoge, y la sal queda. Lo disuelto va de último.',
    dib(v, K, p, t, mem) {
      const c = csCorre(v), act = t > 0 && t < 1 ? Math.min(2, Math.floor(t * 3)) : -1;
      let s = K.t(150, 18, 'balde: hierro + arena + sal disuelta + agua', 's tm');
      ABC.forEach((k, i) => {
        const X = CSX[i], m = cl(Math.round(v[k]), 0, 3), ya = t > (i + 0.7) / 3;
        s += K.r(X - 38, 34, 76, 100, act === i ? 'fa' : 'fc', 8) + K.t(X, 50, `paso ${i + 1}`, 's tm') + csAparato(K, m, X, 80) + K.t(X, 126, CSM[m], 's');
        s += K.l(X, 150, X, 198, 'lm') + [0, 1, 2, 3].map(n => K.l(X - 4, 150 + n * 16, X + 4, 150 + n * 16, 'lm')).join('');
        if (i < 2) s += K.ar(X + 40, 84, X + 48, 84, 'lm');
        if (ya) s += K.t(X, 222, c.pasos[i].a, 's') + K.t(X, 238, c.pasos[i].b, 's tm');
      });
      mem.rastros.forEach((q, j) => { s += K.t(310, 150 + j * 14, ABC.map(k => CSL[cl(Math.round(q.v[k]), 0, 3)]).join('·'), 's tm rastro'); });
      if (t >= 1) s += K.r(286, 196, 48, 22, c.puros.length === 4 ? 'bien' : 'mal', 5) + K.t(310, 211, `${c.puros.length} de 4`, 's');
      return s;
    },
  });

  // La torre de tamices: cada malla detiene lo que es más ancho que sus huecos.
  const ttOp = (p, k) => p.op[cl(Math.round(k), 0, p.op.length - 1)];
  const ttPiso = (p, v, g) => (g[1] > ttOp(p, v.a) ? 0 : g[1] > ttOp(p, v.b) ? 1 : 2);
  const ttQueda = (p, v) => [0, 1, 2].map(n => p.gr.filter(g => ttPiso(p, v, g) === n).map(g => g[0]));
  XG.ensayo('materia-tamices-torre', {
    guia: LANZA('Desliza el hueco de cada malla y toca ▶: la torre se sacude y cada grano cae hasta donde puede.'),
    pie: 'Escoge el hueco de las dos mallas y sacude la torre.', alto: () => 236, ms: 2400,
    lanza: () => [300, 200],
    ini: () => ({ a: 0, b: 0 }),
    asas: p => [hAsa('a', 204, 100, 84, 0, p.op.length - 1, 1), hAsa('b', 204, 100, 140, 0, p.op.length - 1, 1)],
    logra: (v, p) => ttQueda(p, v).every(q => q.length === 1),
    resultado(v, p) { const q = ttQueda(p, v).map(r => r.join(' y ') || 'nada'); return `Arriba: ${q[0]}. En medio: ${q[1]}. En la bandeja: ${q[2]}.`; },
    sol: p => ({ a: p.op.findIndex(o => o > p.gr[1][1] && o < p.gr[0][1]), b: p.op.findIndex(o => o > p.gr[2][1] && o < p.gr[1][1]) }),
    texto: p => `arriba, huecos entre ${p.gr[1][1]} y ${p.gr[0][1]} mm; abajo, entre ${p.gr[2][1]} y ${p.gr[1][1]} mm`,
    aviso: () => 'Cada malla detiene los granos más anchos que sus huecos y deja pasar los demás. Arriba debe quedarse solo el más grande; en medio, solo el mediano.',
    bien: (v, p) => `Arriba, huecos entre ${p.gr[1][1]} y ${p.gr[0][1]} mm: solo se queda el ${p.gr[0][0]}. Abajo, entre ${p.gr[2][1]} y ${p.gr[1][1]} mm: se queda el ${p.gr[1][0]} y pasa la ${p.gr[2][0]}.`,
    dib(v, K, p, t, mem) {
      const ys = [72, 128, 184], rad = [5, 2.6, 1.5], cls = ['fv', 'fc', 'fG sn'], tiembla = t > 0 && t < 1 ? Math.sin(t * 60) * 2 : 0;
      let s = K.t(170, 18, p.gr.map(g => `${g[0]} ${g[1]} mm`).join(' · '), 's tm') + `<g transform="translate(${K.n(tiembla)} 0)">` + K.l(70, 56, 70, 196, 'lm') + K.l(170, 56, 170, 196, 'lm');
      [v.a, v.b].forEach((k, i) => { const sp = 3 + ttOp(p, k) * 2.2, y = 80 + i * 56; s += K.l(70, y, 170, y, 'la'); for (let x = 72; x < 170; x += sp) s += K.l(x, y - 3, x, y + 3, 'lm'); });
      s += K.r(64, 192, 112, 8, 'fz', 3);
      p.gr.forEach((g, i) => {
        const fin = ys[ttPiso(p, v, g)];
        for (let j = 0; j < 6; j++) s += K.c(82 + j * 15 + i * 4, lerp(72 - i * 5, fin, Math.min(1, t * 1.5)) - rad[i] - (j % 2) * (i ? 3 : 0), rad[i], cls[i]);
      });
      s += '</g>' + K.t(254, 60, `malla de arriba: ${ttOp(p, v.a)} mm`, 's') + riel(K, 204, 100, 84, p.op.length - 1) + K.t(254, 116, `malla de abajo: ${ttOp(p, v.b)} mm`, 's') + riel(K, 204, 100, 140, p.op.length - 1);
      mem.rastros.forEach((q, j) => { s += K.t(204, 176 + j * 14, `${ttOp(p, q.v.a)} y ${ttOp(p, q.v.b)} mm`, 's tm rastro', 'start'); });
      return s + K.t(120, 222, 'bandeja', 's tm');
    },
  });

  // En movimiento: el sol evapora el agua de la bandeja y la sal queda toda.
  const ssMeta = t => Math.round(t.agua != null ? t.M - t.agua : t.M * t.pc / 100);
  XG.suelta('materia-salina-sol', {
    guia: [['drag', 'Arrastra tu apuesta de sal y suéltala: el sol seca la bandeja y se ve cuánta quedó.', { tile: '●', slot: 'ahí' }]],
    alto: 238, ms: 2400, pie: 'Arrastra tu apuesta y suéltala.',
    asa: () => ({ min: 0, max: 60, paso: 5, ini: 0, cara: XG.asa.h, en: x => [50 + x * 4, 208], de: px => (px - 50) / 4 }),
    meta: t => ssMeta(t),
    dib(t, x, K, p, f) {
      const m = ssMeta(t), agua = 30 * (1 - f), sal = m / 60 * 22 * f;
      let s = K.c(292, 40, 17, 'fG') + [0, 1, 2, 3, 4, 5, 6, 7].map(j => { const a = j * Math.PI / 4; return K.l(292 + Math.cos(a) * 22, 40 + Math.sin(a) * 22, 292 + Math.cos(a) * 28, 40 + Math.sin(a) * 28, 'lg'); }).join('');
      s += K.t(14, 26, `bandeja: ${t.M} g de disolución`, 's', 'start') + K.t(14, 42, t.agua != null ? `hecha con ${t.agua} g de agua` : `${t.pc} % es sal`, 's tm', 'start');
      s += K.r(58, 122, 184, 42, 'fc', 4) + K.r(60, 162 - sal - agua, 180, agua, 'ag', 2) + K.r(60, 162 - sal, 180, sal, 'fz', 2);
      if (f > 0 && f < 1) for (let j = 0; j < 4; j++) { const u = (f * 3 + j / 4) % 1; s += velo(K, 0.7 * (1 - u), K.ar(84 + j * 44, 116 - u * 20, 84 + j * 44, 100 - u * 20, 'lm')); }
      if (f >= 1) s += K.r(100, 76, 140, 26, x === m ? 'bien' : 'mal', 6) + K.t(170, 93, `quedaron ${m} g de sal`, 's');
      s += riel(K, 50, 240, 208, 12);
      for (let n = 0; n <= 60; n += 10) s += K.t(50 + n * 4, 194, n, 's tm');
      return s + K.t(170, 233, `tu apuesta: ${x} g de sal`, 's ta');
    },
    falla: (t, x) => `Apostaste ${x} g y quedaron ${ssMeta(t)} g: ${t.agua != null ? 'la sal es lo que le falta al agua para completar toda la disolución' : 'el porcentaje se saca sobre toda la disolución, y la sal no se evapora'}.`,
    cuenta: t => (t.agua != null ? `$${t.M} - ${t.agua} = ${ssMeta(t)}$ g de sal` : `$${t.M} \\times ${t.pc / 100} = ${ssMeta(t)}$ g de sal`),
  });

  // ══ icf-cn-materia-3 · Solubilidad ══

  // Tres vasos con 100 g de agua a distinta temperatura: insaturado a la mitad, saturado justo y saturado con sobrante.
  const VS = { X: [54, 164, 274] }, VSP = { mitad: 'la mitad del máximo', justa: 'saturado justo', fondo: 'saturado y con fondo' };
  const vsMeta = (p, i) => (p.pide[i] === 'mitad' ? p.S[i][1] / 2 : p.pide[i] === 'justa' ? p.S[i][1] : p.S[i][1] + p.fondo);
  XG.tacto('materia-vaso-saturado', {
    guia: [['drag', 'Sube el botón de cada vaso hasta los gramos de polvo que le vas a echar.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra los gramos que echas a cada vaso.', alto: () => 236,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ABC.map((k, i) => vAsa(k, VS.X[i] + 44, 192, 96, 0, 60, 5)),
    ok: (v, p) => ABC.every((k, i) => v[k] === vsMeta(p, i)),
    sol: p => Object.fromEntries(ABC.map((k, i) => [k, vsMeta(p, i)])),
    texto: p => ABC.map((k, i) => `${vsMeta(p, i)} g a ${p.S[i][0]} °C`).join(', '),
    dib(v, K, p, f) {
      let s = '';
      ABC.forEach((k, i) => {
        const X = VS.X[i], g = v[k], cabe = p.S[i][1], fondo = Math.max(0, g - cabe), bien = g === vsMeta(p, i);
        s += K.t(X, 18, `${p.S[i][0]} °C`, 's') + K.t(X, 33, `caben ${cabe} g`, 's tm') + K.t(X, 56, `echas ${r1(g)} g`, 's ta');
        s += K.p([[X - 3 - g / 6, 88], [X + 3 + g / 6, 88], [X, 86 - g / 4]], 'fA') + vaso(K, X - 28, 96, 56, 96, 72);
        s += velo(K, f * Math.min(g, cabe) / 60 * 0.7, K.r(X - 27, 120, 54, 71, 'fA sn', 2)) + K.f(f, K.r(X - 27, 191 - fondo * 1.2, 54, fondo * 1.2, 'fA', 1));
        s += K.l(X + 44, 192, X + 44, 96, 'lm') + [0, 20, 40, 60].map(n => K.l(X + 40, 192 - n * 1.6, X + 48, 192 - n * 1.6, 'lm')).join('');
        s += K.t(X, 212, VSP[p.pide[i]], 's tm') + K.f(f, K.t(X, 228, `al fondo: ${r1(fondo)} g`, bien ? 's to' : 's tf'));
      });
      return s;
    },
    aviso(v, p) {
      const i = Math.max(0, ABC.findIndex((k, j) => v[k] !== vsMeta(p, j)));
      return p.pide[i] === 'mitad' ? `El vaso de ${p.S[i][0]} °C: mira cuánto le cabe a esa temperatura y pon la mitad. Así queda insaturado: todavía admite más.`
        : p.pide[i] === 'justa' ? `El vaso de ${p.S[i][0]} °C: saturado justo es tener disuelto exactamente el máximo de esa temperatura, sin que sobre nada.`
          : `El vaso de ${p.S[i][0]} °C: se disuelve hasta el máximo y lo demás se va al fondo. Echa el máximo y, además, lo que debe sobrar.`;
    },
    bien: (v, p) => ABC.map((k, i) => `A ${p.S[i][0]} °C caben ${p.S[i][1]} g: ${p.pide[i] === 'mitad' ? `la mitad son ${vsMeta(p, i)}` : p.pide[i] === 'justa' ? `saturado justo con ${vsMeta(p, i)}` : `con ${vsMeta(p, i)} sobran ${p.fondo}`}`).join('. ') + '.',
  });

  // Agitar o calentar: agitar solo apura; para que quepa más (sin agregar agua) hay que calentar.
  const acMin = p => { for (let T = 20; T <= 80; T += 10) if (tabla(p.S, T) >= p.echa) return T; return 80; };
  XG.ensayo('materia-agita-calienta', {
    guia: LANZA('Desliza el agitador y la temperatura de la plancha y toca ▶: se ve cuánto polvo queda en el fondo.'),
    pie: 'Escoge cuánto agitar y cuánto calentar, y enciende.', alto: () => 240, ms: 2800, vive: true,
    lanza: () => [312, 152],
    ini: () => ({ rpm: 0, T: 20 }),
    asas: () => [hAsa('rpm', 52, 96, 212, 0, 3, 1), hAsa('T', 190, 108, 212, 20, 80, 10)],
    logra: (v, p) => v.T === acMin(p),
    resultado(v, p) {
      const S = tabla(p.S, v.T);
      return S < p.echa ? `A ${r1(v.T)} °C caben ${S} g: quedan ${r1(p.echa - S)} g en el fondo${v.rpm > 0 ? ', por más que agites' : ''}.`
        : v.T > acMin(p) ? `Se disolvió todo, pero a ${r1(v.T)} °C calentaste más de lo necesario.` : `A ${r1(v.T)} °C caben ${S} g: se disolvieron los ${p.echa} g.`;
    },
    sol: p => ({ rpm: 0, T: acMin(p) }), texto: p => `calentar hasta ${acMin(p)} °C; agitar no cambia cuánto cabe`,
    aviso: p => 'Agitar solo apura: no cambia cuánto cabe. Busca en la tabla la primera temperatura en la que cabe todo el polvo que echaste.',
    bien: (v, p) => `A ${acMin(p)} °C caben ${tabla(p.S, acMin(p))} g, más que los ${p.echa} g: se disuelve todo. Agitar solo hace que pase más rápido.`,
    dib(v, K, p, t, mem) {
      const T = lerp(20, v.T, Math.min(1, t * 1.5)), ini = Math.max(0, p.echa - tabla(p.S, 20)), fin = Math.max(0, p.echa - tabla(p.S, v.T)), sed = lerp(ini, fin, Math.min(1, t * (1 + v.rpm))), ang = (mem.reloj || 0) * v.rpm * 3 + t * v.rpm * 30;
      let s = K.r(40, 172, 140, 20, 'fz', 4) + vaso(K, 60, 60, 100, 112, 84) + K.r(61, 171 - sed * 0.7, 98, sed * 0.7, 'fM', 1);
      s += K.l(110 - Math.cos(ang) * 14, 166, 110 + Math.cos(ang) * 14, 166, 'la gr') + K.t(110, 50, `${r1(T)} °C`, 's ta');
      s += K.t(264, 26, 'caben en 100 g de agua', 's tm') + p.S.map((q, i) => K.t(264, 46 + i * 16, `${q[0]} °C: ${q[1]} g`, 's')).join('');
      if (t >= 1) s += K.r(64, 100, 92, 24, fin > 0 ? 'mal' : v.T === acMin(p) ? 'bien' : 'fc', 5) + K.t(110, 116, fin > 0 ? `fondo: ${r1(fin)} g` : 'todo disuelto', 's');
      s += riel(K, 52, 96, 212, 3) + K.t(100, 236, `agitar: ${Math.round(v.rpm)}`, 's tm') + riel(K, 190, 108, 212, 6) + K.t(244, 236, `calentar hasta ${r1(v.T)} °C`, 's tm');
      mem.rastros.forEach(q => { s += K.c(190 + (q.v.T - 20) / 60 * 108, 212, 4, 'fM rastro'); });
      return s;
    },
  });

  // Sólido y gas al calentar: los dos cambian, pero hacia lados contrarios.
  const grY = (x, max) => 200 - x / max * 150;
  XG.tacto('materia-gas-reves', {
    guia: [['drag', 'Sube o baja la punta de cada barra hasta donde queda al calentar el agua.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la punta de las dos barras.', alto: () => 232, vive: true,
    ini: p => ({ s: p.sol[1], g: p.gas[1] }),
    asas: () => [vAsa('s', 126, 200, 150, 0, 60, 5), vAsa('g', 296, 200, 150, 0, 15, 1)],
    ok: (v, p) => v.s === p.sol[1] + p.sol[2] && v.g === p.gas[1] - p.gas[2],
    sol: p => ({ s: p.sol[1] + p.sol[2], g: p.gas[1] - p.gas[2] }), texto: p => `${p.sol[1] + p.sol[2]} g del sólido y ${p.gas[1] - p.gas[2]} mg del gas`,
    dib(v, K, p, f, mem) {
      const rel = mem.reloj || 0, ys = grY(v.s, 60), yg = grY(v.g, 15), s0 = grY(p.sol[1], 60), g0 = grY(p.gas[1], 15);
      let s = K.t(70, 16, p.sol[0], 's') + K.t(70, 30, 'sólido · en 100 g de agua', 's tm') + K.t(240, 16, p.gas[0], 's') + K.t(240, 30, 'gas · en 1 L de agua', 's tm');
      s += vaso(K, 14, 96, 66, 104, 80) + K.t(47, 86, '60 °C', 's tf') + [0, 1, 2, 3].map(j => K.r(22 + j * 13, 190 - (j % 2) * 5, 9, 9, 'fA', 1)).join('');
      s += vaso(K, 184, 96, 66, 104, 80) + K.t(217, 86, '60 °C', 's tf');
      for (let j = 0; j < 5; j++) { const u = (rel * 0.35 + j / 5) % 1; s += velo(K, 1 - u, K.c(194 + j * 11, 194 - u * 74, 2.4, 'fc')); }
      s += K.l(106, 200, 146, 200, 'lm') + K.r(114, ys, 24, 200 - ys, f >= 1 ? (v.s === p.sol[1] + p.sol[2] ? 'bien' : 'mal') : 'fa', 2) + K.l(108, s0, 144, s0, 'lm d') + K.t(104, s0 + 4, '20 °C', 's tm', 'end') + K.t(126, ys - 19, `${r1(v.s)} g`, 's');
      s += K.l(276, 200, 316, 200, 'lm') + K.r(284, yg, 24, 200 - yg, f >= 1 ? (v.g === p.gas[1] - p.gas[2] ? 'bien' : 'mal') : 'fg', 2) + K.l(278, g0, 314, g0, 'lm d') + K.t(274, g0 + 4, '20 °C', 's tm', 'end') + K.t(296, yg - 19, `${r1(v.g)} mg`, 's');
      return s + K.f(f, K.t(70, 224, 'caliente cabe más', 's to') + K.t(240, 224, 'caliente cabe menos', 's to'));
    },
    aviso: (v, p) => (v.g >= p.gas[1] ? 'Con los gases pasa al revés que con casi todos los sólidos: piensa en lo que hace el gas de una gaseosa cuando se entibia.'
      : v.s <= p.sol[1] ? 'En casi todos los sólidos, calentar el agua hace que quepa más, no menos.' : 'Vas hacia el lado correcto en las dos: ahora usa justo los cambios que da el enunciado, sumando en una y restando en la otra.'),
    bien: (v, p) => `Al sólido le cabe más en caliente: ${p.sol[1]} + ${p.sol[2]} = ${p.sol[1] + p.sol[2]} g. Al gas, menos: ${p.gas[1]} − ${p.gas[2]} = ${p.gas[1] - p.gas[2]} mg; el resto se escapa.`,
  });

  // La curva de solubilidad a partir de lo que quedó en el fondo: lo que cupo es lo echado menos lo que sobró.
  const CS = { x0: 52, y0: 186, w: 262, h: 150 };
  const csX = T => CS.x0 + (T - 10) / 80 * CS.w, csY = g => CS.y0 - g / 70 * CS.h;
  XG.tacto('materia-curva-solub', {
    guia: [['drag', 'Sube cada punto hasta los gramos que se disolvieron a esa temperatura.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra los cuatro puntos de la curva.', alto: () => 226,
    ini: () => Object.fromEntries(CCK.map(k => [k, 0])),
    asas: p => CCK.map((k, i) => ({ k, min: 0, max: 70, paso: 5, cara: XG.asa.v, en: v => [csX(p.T[i]), csY(v[k])], de: (x, y) => (CS.y0 - y) / CS.h * 70 })),
    ok: (v, p) => CCK.every((k, i) => v[k] === p.echa - p.fondo[i]),
    sol: p => Object.fromEntries(CCK.map((k, i) => [k, p.echa - p.fondo[i]])),
    texto: p => p.T.map((T, i) => `${p.echa - p.fondo[i]} g a ${T} °C`).join(', '),
    dib(v, K, p, f) {
      let s = K.l(CS.x0, CS.y0, CS.x0 + CS.w, CS.y0, 'lm') + K.l(CS.x0, CS.y0, CS.x0, CS.y0 - CS.h, 'lm') + K.t(CS.x0 + 6, 28, 'gramos disueltos en 100 g de agua', 's tm', 'start');
      for (let g = 10; g <= 70; g += 10) s += K.l(CS.x0, csY(g), CS.x0 + CS.w, csY(g), 'ls') + (g % 20 ? '' : K.t(CS.x0 - 6, csY(g) + 4, g, 's tm', 'end'));
      p.T.forEach((T, i) => { s += K.l(csX(T), CS.y0, csX(T), CS.y0 + 5, 'lm') + K.t(csX(T), CS.y0 + 18, `${T} °C`, 's') + K.t(csX(T), CS.y0 + 33, `fondo ${p.fondo[i]} g`, 's tm'); });
      s += K.pl(CCK.map((k, i) => [csX(p.T[i]), csY(v[k])]), 'la gr');
      return s + K.f(f, K.pl(p.T.map((T, i) => [csX(T), csY(p.echa - p.fondo[i])]), 'lo d') + K.t(250, 172, 'aquí se disuelve todo', 's to') + K.t(124, 52, 'aquí sobra: va al fondo', 's to'));
    },
    aviso: (v, p) => (CCK.every((k, i) => v[k] === p.fondo[i]) ? 'Pusiste lo que quedó en el fondo. La solubilidad es lo otro: lo que sí alcanzó a disolverse de todo lo que se echó.'
      : `De los ${p.echa} g que se echaron cada vez, lo que no está en el fondo fue lo que cupo disuelto. Revisa esa resta en cada temperatura.`),
    bien: (v, p) => `Lo disuelto es lo echado menos el fondo: ${p.fondo.map(x => `${p.echa} − ${x} = ${p.echa - x}`).join(', ')}. La curva sube: en caliente cabe más.`,
  });

  // Enfriar para cristalizar: los cristales son la diferencia entre lo que cabía en caliente y lo que cabe en frío, por el agua.
  const EC = { x0: 36, y0: 150, w: 120, h: 110 };
  const ecX = T => EC.x0 + (T - 20) / 60 * EC.w, ecY = g => EC.y0 - (g - 30) / 40 * EC.h;
  const ecCris = (p, agua, T) => Math.max(0, agua / 100 * (tabla(p.S, 80) - tabla(p.S, T)));
  const ecSol = p => {
    for (let a = 50; a <= 300; a += 50) for (let T = 20; T <= 80; T += 20) if (Math.abs(ecCris(p, a, T) - p.meta) < 0.01) return { agua: a, T };
    return { agua: 100, T: 20 };
  };
  XG.ensayo('materia-enfria-cristal', {
    guia: LANZA('Arrastra el nivel del agua y la temperatura final, y toca ▶: al enfriar caen los cristales.'),
    pie: 'Escoge el agua y hasta dónde enfriar, y pon a enfriar.', alto: () => 240, ms: 2800,
    lanza: () => [170, 220],
    ini: () => ({ agua: 50, T: 80 }),
    asas: () => [{ k: 'agua', min: 50, max: 300, paso: 50, cara: XG.asa.v, en: v => [300, 206 - v.agua / 300 * 120], de: (x, y) => (206 - y) / 120 * 300 }, hAsa('T', 36, 120, 176, 20, 80, 20)],
    logra: (v, p) => Math.abs(ecCris(p, v.agua, v.T) - p.meta) < 0.01,
    resultado: (v, p) => `Con ${r1(v.agua)} g de agua había ${r1(v.agua / 100 * tabla(p.S, 80))} g disueltos; a ${r1(v.T)} °C caben ${r1(v.agua / 100 * tabla(p.S, v.T))}: salieron ${r1(ecCris(p, v.agua, v.T))} g.`,
    sol: p => ecSol(p),
    texto(p) { const s = ecSol(p); return `${s.agua} g de agua, enfriada hasta ${s.T} °C`; },
    aviso: () => 'Los cristales son lo que cabía a 80 °C menos lo que cabe a la temperatura final. La curva habla de 100 g de agua: con otra cantidad, todo cambia en la misma proporción.',
    bien(v, p) { const k = v.agua / 100; return `Con ${v.agua} g de agua todo va por ${r1(k)}: a 80 °C caben ${r1(k * tabla(p.S, 80))} g y a ${v.T} °C, ${r1(k * tabla(p.S, v.T))}. La diferencia, ${r1(ecCris(p, v.agua, v.T))} g, sale como cristales.`; },
    dib(v, K, p, t, mem) {
      const T = lerp(80, v.T, t), cris = ecCris(p, v.agua, T), niv = v.agua / 300 * 120;
      let s = K.t(96, 18, 'caben en 100 g de agua', 's tm') + K.l(EC.x0, EC.y0, EC.x0 + EC.w, EC.y0, 'lm') + K.l(EC.x0, EC.y0, EC.x0, EC.y0 - EC.h, 'lm') + K.pl(p.S.map(q => [ecX(q[0]), ecY(q[1])]), 'la');
      p.S.forEach(q => { s += K.c(ecX(q[0]), ecY(q[1]), 3, 'fA') + K.t(ecX(q[0]) + 2, ecY(q[1]) - 8, `${q[1]} g`, 's') + K.t(ecX(q[0]), 200, q[0], 's tm'); });
      mem.rastros.forEach(q => { s += K.c(ecX(q.v.T), ecY(tabla(p.S, q.v.T)), 5, 'fM rastro'); });
      s += K.c(ecX(T), ecY(tabla(p.S, T)), 6, 'fG') + riel(K, 36, 120, 176, 3) + K.t(60, 216, 'enfriar hasta (°C)', 's tm');
      s += K.t(241, 34, `${r1(v.agua)} g de agua`, 's ta') + K.t(241, 50, t > 0 ? `${r1(T)} °C` : 'saturada a 80 °C', 's tm') + vaso(K, 196, 66, 90, 140, niv);
      s += K.r(197, 205 - cris * 0.5, 88, cris * 0.5, 'fA', 1) + [0, 100, 200, 300].map(n => K.l(286, 206 - n * 0.4, 292, 206 - n * 0.4, 'lm')).join('');
      if (t >= 1) s += K.r(196, 212, 128, 22, Math.abs(cris - p.meta) < 0.01 ? 'bien' : 'mal', 5) + K.t(260, 227, `cristales: ${r1(cris)} g`, 's');
      return s;
    },
  });

  // El agua justa: lo que cabe crece con el agua. Se busca la menor agua que disuelve todo.
  const ajCabe = (p, agua) => p.S * agua / 100, ajY = a => 206 - a / 400 * 150;
  XG.ensayo('materia-agua-justa', {
    guia: LANZA('Arrastra el nivel del agua del vaso y toca ▶: se revuelve y se ve si queda sal en el fondo.'),
    pie: 'Pon el nivel del agua y revuelve.', alto: () => 236, ms: 2400,
    lanza: () => [300, 196],
    ini: p => ({ agua: p.min }),
    asas: p => [{ k: 'agua', min: p.min, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [234, ajY(v.agua)], de: (x, y) => (206 - y) / 150 * 400 }],
    logra: (v, p) => Math.abs(ajCabe(p, v.agua) - p.echa) < 1e-6,
    resultado(v, p) {
      const c = ajCabe(p, v.agua);
      return c < p.echa - 1e-6 ? `En ${r1(v.agua)} g de agua caben ${r1(c)} g: quedan ${r1(p.echa - c)} g de sal en el fondo.`
        : c > p.echa + 1e-6 ? `Se disolvió todo, pero sobró agua: todavía cabrían ${r1(c - p.echa)} g más.` : `En ${r1(v.agua)} g de agua caben justo los ${p.echa} g: saturada y sin sobrante.`;
    },
    sol: p => ({ agua: Math.round(p.echa / p.S * 100) }), texto: p => `${Math.round(p.echa / p.S * 100)} g de agua`,
    aviso: p => 'Lo que cabe crece con el agua: con el doble de agua, el doble. Averigua cuántas veces cabe el máximo de 100 g en la sal que quieres disolver.',
    bien: (v, p) => `${p.echa} ÷ ${p.S} = ${r1(p.echa / p.S)} veces lo que cabe en 100 g de agua: hacen falta ${r1(p.echa / p.S)} × 100 = ${Math.round(p.echa / p.S * 100)} g de agua.`,
    lee: (v, p) => `$${p.S} \\times ${r2(v.agua / 100)} = ${r1(ajCabe(p, v.agua))}$ g caben`,
    dib(v, K, p, t, mem) {
      const sed = lerp(p.echa, Math.max(0, p.echa - ajCabe(p, v.agua)), t), hs = sed / p.echa * 30, c = ajCabe(p, v.agua);
      let s = vaso(K, 90, 40, 130, 166, 206 - ajY(v.agua)) + velo(K, t * 0.3, K.r(91, ajY(v.agua), 128, 206 - ajY(v.agua), 'fM', 2));
      if (hs > 0.5) s += K.p([[108, 205], [202, 205], [176, 205 - hs], [134, 205 - hs]], 'fc');
      for (let a = 100; a <= 400; a += 100) s += K.l(90, ajY(a), 99, ajY(a), 'lm') + K.t(84, ajY(a) + 4, a, 's tm', 'end');
      s += K.t(86, 30, 'g de agua', 's tm', 'end');
      mem.rastros.forEach(q => { s += K.l(92, ajY(q.v.agua), 218, ajY(q.v.agua), 'lm d rastro'); });
      s += K.t(292, 58, `sal: ${p.echa} g`, 's') + K.t(292, 76, `caben ${p.S} g`, 's tm') + K.t(292, 90, 'en 100 g de agua', 's tm');
      if (t >= 1) s += K.r(250, 110, 86, 40, Math.abs(c - p.echa) < 1e-6 ? 'bien' : 'mal', 6) + K.t(293, 126, sed > 0.05 ? 'en el fondo' : 'se disolvió', 's') + K.t(293, 142, sed > 0.05 ? `${r1(sed)} g` : c > p.echa + 1e-6 ? 'y sobra agua' : 'justo', 's');
      return s;
    },
  });

  // En movimiento: se apuesta cuánto queda en el fondo; el máximo depende del agua que haya.
  const cfCabe = t => t.S * t.agua / 100, cfMeta = t => Math.round(t.echa - cfCabe(t));
  XG.suelta('materia-cuchara-fondo', {
    guia: [['drag', 'Arrastra tu apuesta de lo que quedará en el fondo y suéltala: el polvo cae y se revuelve.', { tile: '●', slot: 'ahí' }]],
    alto: 238, ms: 2400, pie: 'Arrastra tu apuesta y suéltala.',
    asa: () => ({ min: 0, max: 40, paso: 2, ini: 0, cara: XG.asa.h, en: x => [50 + x * 6, 208], de: px => (px - 50) / 6 }),
    meta: t => cfMeta(t),
    dib(t, x, K, p, f) {
      const m = cfMeta(t), niv = 40 + t.agua / 200 * 60, cae = Math.min(1, f * 2.5), sed = m / 40 * 26 * Math.max(0, f * 1.6 - 0.6);
      let s = K.t(14, 22, `${t.n}: caben ${t.S} g`, 's', 'start') + K.t(14, 37, 'en 100 g de agua', 's tm', 'start') + K.t(326, 22, `vaso: ${t.agua} g de agua`, 's', 'end') + K.t(326, 37, `echas ${t.echa} g`, 's ta', 'end');
      s += vaso(K, 110, 50, 120, 120, niv) + velo(K, f * 0.45, K.r(111, 170 - niv, 118, niv, 'fA sn', 2)) + K.r(111, 169 - sed, 118, sed, 'fA', 1);
      if (f < 0.4) for (let j = 0; j < 7; j++) s += K.c(140 + j * 10, lerp(44, 164 - (j % 3) * 4, cae), 2.4, 'fA sn');
      if (f >= 1) s += K.r(240, 96, 94, 40, x === m ? 'bien' : 'mal', 6) + K.t(287, 112, 'al fondo', 's') + K.t(287, 128, `${m} g`, 's');
      s += riel(K, 50, 240, 208, 10);
      for (let n = 0; n <= 40; n += 8) s += K.t(50 + n * 6, 194, n, 's tm');
      return s + K.t(170, 233, `tu apuesta: ${x} g en el fondo`, 's ta');
    },
    falla: (t, x) => `Apostaste ${x} g y quedaron ${cfMeta(t)} g: en ${t.agua} g de agua caben ${r1(cfCabe(t))} g, y lo que pasa de ahí se va al fondo.`,
    cuenta: t => `$${t.echa} - ${r1(cfCabe(t))} = ${cfMeta(t)}$ g en el fondo`,
  });

  return { tabla };
})();
