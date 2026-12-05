// Preicfes · Ciencias · mundo icf-cn-indaga (Indagación Científica): juegos de manipulación directa de sus dos lecciones
// (spec 2026-12-04-ciencias-ejercicios). Va después de js/games/tacto-kit.js; cada juego trae su guía (`guia`).
const CNIND = (() => {
  const R = Math.round, cl = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
  const suave = t => t * t * (3 - 2 * t);
  const r1 = x => Math.round(x * 10) / 10;
  const idx = (x, n) => cl(R(x), 0, n - 1);
  const bio = (x, y, s, nombre, o) => (typeof BIO !== 'undefined' && BIO[nombre] ? `<g data-bio="1">${BIO.en(x, y, s, nombre, o)}</g>` : '');
  const mano = [['drag', 'Arrastra las fichas redondas de la escena. Nada dice si vas bien hasta que compruebes.', { tile: '●', slot: 'ahí' }]];
  const manoLanza = txt => [['drag', txt, { tile: '●', slot: 'ahí' }]];
  const maceta = (K, x, y, w, cls = 'fg') => K.p([[x - w, y], [x + w, y], [x + w * 0.72, y + 18], [x - w * 0.72, y + 18]], cls) + K.r(x - w - 2, y - 4, w * 2 + 4, 5, cls, 2);

  // ══ icf-cn-indaga-1 · Preguntas, variables y control ══

  // 1 · Macetas justas (tacto, viva): la maceta A es la de comparar; la B arranca distinta en todo. Se arregla B para que la
  // única diferencia sea el abono. Al comprobar, las dos plantas crecen y se ve si la diferencia se le puede cobrar al abono.
  const MJ = { x0: 104, w: 160, filas: [['agua', 172, 1, 5, 1, 'vasos'], ['luz', 200, 2, 10, 2, 'h'], ['abono', 228, 0, 3, 1, 'cdas']] };
  const mjX = (f, x) => MJ.x0 + (x - f[2]) / (f[3] - f[2]) * MJ.w;
  const mjAlt = v => 4 + 2 * (3 - Math.abs(v.agua - 3)) + v.luz + 2 * v.abono;
  const mjJusto = (v, p) => v.agua === p.a.agua && v.luz === p.a.luz;
  XG.tacto('indaga-macetas-justas', {
    guia: mano, pie: 'Arregla la maceta B con las tres fichas.', alto: () => 250, vive: true, ms: 1900,
    ini: p => ({ ...p.ini }),
    asas: () => MJ.filas.map(f => ({ k: f[0], min: f[2], max: f[3], paso: f[4], teclaH: true, cara: XG.asa.h, en: v => [mjX(f, v[f[0]]), f[1]], de: x => f[2] + (x - MJ.x0) / MJ.w * (f[3] - f[2]) })),
    ok: (v, p) => mjJusto(v, p) && v.abono > 0,
    sol: p => ({ agua: p.a.agua, luz: p.a.luz, abono: 2 }),
    texto: p => `B con ${p.a.agua} vasos de agua y ${p.a.luz} h de luz, como A, y con abono`,
    vivo: v => `B: ${v.agua} vasos de agua · ${v.luz} h de luz · ${v.abono} cucharadas de abono`,
    aviso: (v, p) => {
      const d = [v.agua !== p.a.agua && 'el agua', v.luz !== p.a.luz && 'la luz'].filter(Boolean);
      if (d.length) return `Entre A y B también cambia ${d.join(' y ')}: si B crece distinto, no sabrás si fue por el abono o por eso.`;
      return 'Las dos macetas quedaron sin abono: son iguales en todo y no hay nada que comparar.';
    },
    bien: (v, p) => `A y B reciben la misma agua y la misma luz; solo B lleva abono. Los ${mjAlt(v) - mjAlt({ ...p.a, abono: 0 })} cm de más se le pueden cobrar al abono.`,
    lee: (v, p) => `A: ${mjAlt({ ...p.a, abono: 0 })} cm · B: ${mjAlt(v)} cm`,
    dib(v, K, p, f, mem) {
      const A = { ...p.a, abono: 0 }, vaiven = f > 0 ? 0 : Math.sin((mem.reloj || 0) * 1.6) * 2.2;
      let s = '';
      [[A, 92, 'A'], [v, 248, 'B']].forEach(([m, x, nom]) => {
        const alt = mjAlt(m), e = 0.45 + suave(f) * alt / 14 * 0.62, top = 118 - 34 * e;
        s += K.t(x - 62, 26, nom, 'b', 'start') + K.c(x + 46, 26, 5 + m.luz * 0.9, 'fG');
        for (let i = 0; i < R(m.agua); i++) s += K.c(x - 60 + i * 10, 44, 3.2, 'ag2');
        s += `<g transform="rotate(${K.n(vaiven)} ${x} 118)">${bio(x, 118 - 17 * e, e, 'mata')}</g>` + maceta(K, x, 120, 22);
        for (let i = 0; i < R(m.abono) * 3; i++) s += K.c(x - 14 + i * 3.6, 118.5, 1.5, 'fk');
        s += K.f(f, K.t(x, Math.max(58, top - 6), `${r1(alt)} cm`, 's'));
      });
      const justo = mjJusto(v, p) && v.abono > 0;
      s += K.f(f, K.t(170, 154, justo ? 'Solo cambia el abono: la diferencia es suya' : 'Así no se sabe qué causó la diferencia', `s ${justo ? 'to' : 'tf'}`));
      MJ.filas.forEach(fl => {
        const [k, y, mn, mx, ps, u] = fl, xa = mjX(fl, A[k]);
        s += K.t(12, y + 4, k, 's tm', 'start') + K.l(MJ.x0, y, MJ.x0 + MJ.w, y, 'lm gr');
        for (let q = mn; q <= mx + 1e-9; q += ps) s += K.l(mjX(fl, q), y - 3, mjX(fl, q), y + 3, 'lm');
        s += K.p([[xa, y - 8], [xa - 5, y - 16], [xa + 5, y - 16]], 'fG') + K.t(xa + 9, y - 10, 'A', 's tg', 'start');
        s += K.t(MJ.x0 + MJ.w + 16, y + 4, `${r1(v[k])} ${u}`, 's', 'start');
      });
      return s;
    },
  });

  // 2 · Vasos con pastilla (ensayo): tres vasos, cada uno con su nivel de agua y su termómetro. La pregunta es por la
  // temperatura: tiene que ser distinta en los tres y el agua, la misma. Al lanzar, las pastillas se disuelven a su ritmo.
  const VA = { cx: [62, 170, 278], ml: [100, 150, 200], gr: [10, 25, 40, 55], seg: [90, 50, 30, 20], aj: [8, 0, -6] };
  const vaT = (v, i) => VA.seg[idx(v['t' + i], 4)] + VA.aj[idx(v['a' + i], 3)];
  const vaAguas = v => v.a1 === v.a2 && v.a2 === v.a3;
  const vaTemps = v => v.t1 !== v.t2 && v.t2 !== v.t3 && v.t1 !== v.t3;
  XG.ensayo('indaga-vasos-pastilla', {
    guia: manoLanza('En cada vaso, sube o baja el agua y el termómetro. Luego toca ▶ y las pastillas se disuelven.'),
    pie: 'Arma los tres vasos y lanza.', alto: () => 250, ms: 2600, lanza: () => [170, 226],
    ini: p => ({ ...p.ini }),
    asas: () => [1, 2, 3].flatMap(i => {
      const cx = VA.cx[i - 1];
      return [
        { k: 'a' + i, min: 0, max: 2, paso: 1, cara: XG.asa.v, en: v => [cx - 6, 132 - v['a' + i] * 18], de: (x, y) => (132 - y) / 18 },
        { k: 't' + i, min: 0, max: 3, paso: 1, cara: XG.asa.v, en: v => [cx + 40, 162 - v['t' + i] * 19], de: (x, y) => (162 - y) / 19 },
      ];
    }),
    logra: v => vaAguas(v) && vaTemps(v),
    resultado: v => `Tiempos: ${vaT(v, 1)} s, ${vaT(v, 2)} s y ${vaT(v, 3)} s.${!vaAguas(v) ? ' Pero el agua no era la misma en los tres vasos.' : !vaTemps(v) ? ' Pero hay vasos con la misma temperatura.' : ''}`,
    sol: () => ({ a1: 1, a2: 1, a3: 1, t1: 0, t2: 1, t3: 3 }),
    texto: () => 'la misma cantidad de agua en los tres vasos y una temperatura distinta en cada uno',
    aviso: v => (!vaAguas(v) ? 'Los vasos no tenían la misma agua: un tiempo distinto podría venir del agua y no de la temperatura.' : 'Para ver el efecto de la temperatura, cada vaso necesita una temperatura distinta; lo demás, igual.'),
    bien: () => 'Misma agua, misma pastilla y tres temperaturas: lo único que cambia es lo que se quiere estudiar. Con más calor, la pastilla dura menos.',
    lee: v => [1, 2, 3].map(i => `${VA.gr[idx(v['t' + i], 4)]} °C: ${vaT(v, i)} s`).join(' · '),
    dib(v, K, p, t, mem) {
      let s = '';
      mem.rastros.forEach((r, j) => { s += K.t(170, 16 + j * 13, `intento ${j + 1}: ${[1, 2, 3].map(i => vaT(r.v, i)).join(', ')} s`, 's tm'); });
      [1, 2, 3].forEach(i => {
        const cx = VA.cx[i - 1], a = cl(v['a' + i], 0, 2), g = cl(v['t' + i], 0, 3), h = 40 + a * 18, T = vaT(v, i), pr = t > 0 ? Math.min(1, t * 98 / T) : 0, tx = cx + 40;
        s += K.r(cx - 28, 84, 50, 88, 'fc', 4) + K.r(cx - 27, 172 - h, 48, h, 'ag', 2);
        if (pr < 1) s += K.c(cx - 3, 165, 6.5 * (1 - pr), 'fz');
        if (pr > 0 && pr < 1) for (let b = 0; b < 5; b++) s += K.c(cx - 19 + b * 8, 170 - ((t * 9 + b * 0.23) % 1) * (h - 6), 2, 'fn');
        if (pr >= 1) s += K.t(cx - 3, 76, `${T} s`, 's');
        s += K.l(tx, 100, tx, 166, 'lm gr') + K.l(tx, 166, tx, 162 - g * 19, 'lf') + K.c(tx, 170, 5, 'fF');
        s += K.t(cx + 4, 190, `${VA.ml[idx(a, 3)]} mL · ${VA.gr[idx(g, 4)]} °C`, 's tm');
      });
      if (t >= 1) { const ok = vaAguas(v) && vaTemps(v); s += K.t(170, 210, ok ? 'Solo cambió la temperatura: comparación justa' : 'Cambió más de una cosa (o no cambió la temperatura)', `s ${ok ? 'to' : 'tf'}`); }
      return s;
    },
  });

  // 3 · Repartir los grupos (ensayo): ocho macetas, cuatro grandes y cuatro pequeñas. Se suben al estante «con abono» las que
  // lo van a recibir. Los dos grupos tienen que ser parejos: mismo número y la misma mezcla de tamaños.
  const RG = { x: i => 30 + i * 40, y: v => 186 - v * 96 };
  const rgAlt = (p, i, con) => (p.tam[i] ? 12 : 8) + (con ? 4 : 0);
  const rgGrupos = (v, p) => {
    const g = [[], []];
    p.tam.forEach((_, i) => g[idx(v['m' + i], 2)].push(i));
    const prom = (l, con) => (l.length ? r1(l.reduce((a, i) => a + rgAlt(p, i, con), 0) / l.length) : null);
    return { sin: g[0], con: g[1], pSin: prom(g[0], false), pCon: prom(g[1], true), gCon: g[1].filter(i => p.tam[i]).length, gSin: g[0].filter(i => p.tam[i]).length };
  };
  const rgParejo = (v, p) => { const g = rgGrupos(v, p); return g.con.length === g.sin.length && g.gCon === g.gSin; };
  XG.ensayo('indaga-reparte-grupos', {
    guia: manoLanza('Sube al estante de arriba las macetas que recibirán abono. Luego toca ▶ y deja pasar un mes.'),
    pie: 'Reparte las macetas en dos estantes y lanza.', alto: () => 256, ms: 2400, lanza: () => [170, 234],
    ini: p => Object.fromEntries(p.tam.map((_, i) => ['m' + i, 0])),
    asas: p => p.tam.map((_, i) => ({ k: 'm' + i, min: 0, max: 1, paso: 1, cara: XG.asa.v, en: v => [RG.x(i), RG.y(v['m' + i])], de: (x, y) => (186 - y) / 96 })),
    logra: (v, p) => rgParejo(v, p),
    resultado(v, p) {
      const g = rgGrupos(v, p);
      if (g.pCon == null || g.pSin == null) return `Todas quedaron ${g.pCon == null ? 'sin' : 'con'} abono: no hay con qué comparar.`;
      return `Con abono promediaron ${g.pCon} cm y sin abono, ${g.pSin} cm.${rgParejo(v, p) ? '' : ' Pero los grupos no eran parejos.'}`;
    },
    sol(p) {
      let g = 0, c = 0;
      return Object.fromEntries(p.tam.map((t, i) => ['m' + i, t ? (g++ < 2 ? 1 : 0) : (c++ < 2 ? 1 : 0)]));
    },
    texto: () => 'cuatro macetas con abono y cuatro sin abono, con dos grandes y dos pequeñas en cada grupo',
    aviso(v, p) {
      const g = rgGrupos(v, p);
      if (g.con.length !== g.sin.length) return 'Los grupos no tienen el mismo número de macetas: un grupo de control sirve cuando es igual al otro en todo, menos en el abono.';
      return 'Un grupo se quedó con más macetas grandes: si crece más, no sabrás si fue por el abono o por el tamaño de la maceta.';
    },
    bien: () => 'Los dos grupos tienen dos macetas grandes y dos pequeñas: lo único distinto es el abono, y los 4 cm de diferencia son suyos.',
    lee(v, p) { const g = rgGrupos(v, p); return g.pCon == null || g.pSin == null ? '' : `con abono: ${g.pCon} cm · sin abono: ${g.pSin} cm`; },
    dib(v, K, p, t, mem) {
      const g = rgGrupos(v, p);
      let s = K.l(12, 110, 328, 110, 'lm') + K.l(12, 206, 328, 206, 'lm') + K.t(14, 36, 'con abono', 's tg', 'start') + K.t(14, 134, 'sin abono (control)', 's tm', 'start');
      p.tam.forEach((big, i) => {
        const con = cl(v['m' + i], 0, 1), x = RG.x(i), y = RG.y(con), w = big ? 14 : 9.5, alt = rgAlt(p, i, con > 0.5);
        const e = (0.34 + 0.4 * suave(t) * alt / 16) * (big ? 1 : 0.82);
        s += bio(x, y + 2 - 17 * e, e, 'mata') + maceta(K, x, y + 2, w, con > 0.5 ? 'fg' : 'fz');
      });
      if (t >= 1) s += (g.pCon != null ? K.t(326, 36, `promedio: ${g.pCon} cm`, 's', 'end') : '') + (g.pSin != null ? K.t(326, 134, `promedio: ${g.pSin} cm`, 's', 'end') : '');
      mem.rastros.forEach((r, j) => { const q = rgGrupos(r.v, p); s += K.t(14, 228 + j * 13, `intento ${j + 1}: ${q.pCon == null || q.pSin == null ? 'un solo grupo' : `${q.pCon} y ${q.pSin} cm`}`, 's tm', 'start'); });
      return s;
    },
  });

  // 4 · La zona probada (tacto): se midió la espuma de la levadura en unas pocas temperaturas. Con dos fichas se marca hasta
  // dónde vale la conclusión. Al comprobar aparecen las medidas que nadie hizo: después de cierto calor, la espuma cae.
  const zx = T => 30 + (T - 10) / 50 * 280;
  const zExt = p => [Math.min(...p.datos.map(d => d[0])), Math.max(...p.datos.map(d => d[0]))];
  XG.tacto('indaga-zona-probada', {
    guia: mano, pie: 'Marca con las dos fichas la zona que los datos respaldan.', alto: () => 236, ms: 1700,
    ini: () => ({ a: 10, b: 60 }),
    asas: () => ['a', 'b'].map(k => ({ k, min: 10, max: 60, paso: 5, teclaH: true, cara: XG.asa.h, en: v => [zx(v[k]), 196], de: x => 10 + (x - 30) / 280 * 50, limita: v => v.a < v.b })),
    ok: (v, p) => { const [m, M] = zExt(p); return v.a === m && v.b === M; },
    sol: p => { const [m, M] = zExt(p); return { a: m, b: M }; },
    texto: p => { const [m, M] = zExt(p); return `de ${m} a ${M} °C, que es lo que se midió`; },
    aviso: (v, p) => { const [m, M] = zExt(p); return v.a < m || v.b > M ? 'Tu zona llega hasta temperaturas que nadie midió: ahí el patrón puede cambiar, y los datos no dicen nada.' : 'Dejaste por fuera temperaturas que sí se midieron y que siguen el patrón: la conclusión también las cubre.'; },
    bien: () => 'La conclusión vale para lo que se midió. Más allá, la levadura se daña con el calor y la espuma cae: sin medir, nadie podía saberlo.',
    lee: v => `conclusión válida de ${v.a} a ${v.b} °C`,
    dib(v, K, p, f) {
      const [m, M] = zExt(p), ok = v.a === m && v.b === M;
      let s = K.r(zx(v.a), 40, zx(v.b) - zx(v.a), 132, 'fa sn', 4) + K.t(170, 18, `«De ${K.n(v.a)} a ${K.n(v.b)} °C: más calor, más espuma»`, 's');
      s += K.l(22, 172, 320, 172, 'lm') + K.t(14, 52, 'cm de espuma', 's tm', 'start');
      for (let T = 10; T <= 60; T += 10) s += K.t(zx(T), 226, T, 's tm');
      s += K.t(326, 226, '°C', 's tm', 'end');
      p.datos.forEach(([T, e]) => { s += K.r(zx(T) - 8, 172 - e * 12, 16, e * 12, 'fA', 2) + K.t(zx(T), 166 - e * 12, e, 's'); });
      s += K.f(f, p.resto.map(([T, e]) => K.r(zx(T) - 8, 172 - e * 12, 16, e * 12, 'fz d', 2)).join(''));
      s += K.f(f, K.t(170, 34, ok ? 'Justo lo que se midió' : v.a < m || v.b > M ? 'La zona incluye temperaturas sin medir' : 'Quedaron medidas por fuera', `s ${ok ? 'to' : 'tf'}`));
      return s;
    },
  });

  // 5 · El dato que debilita (tacto): tres barras sostienen una tendencia. La cuarta se arrastra hasta un resultado que
  // vaya en contra. Al comprobar se ve si ese dato sigue la tendencia o la rompe.
  const dby = g => 180 - g * 0.75;
  XG.tacto('indaga-dato-debilita', {
    guia: mano, pie: 'Sube la cuarta barra hasta un resultado que debilite la conclusión.', alto: () => 220, ms: 1300,
    ini: () => ({ g: 0 }),
    asas: () => [{ k: 'g', min: 0, max: 200, paso: 20, cara: XG.asa.v, en: v => [250, dby(v.g)], de: (x, y) => (180 - y) / 0.75 }],
    ok: (v, p) => v.g > 0 && v.g < p.datos[p.datos.length - 1],
    sol: () => ({ g: 60 }),
    texto: p => `cualquier peso menor que ${p.datos[p.datos.length - 1]} g: rompe la tendencia`,
    aviso: () => 'Ese resultado sigue la tendencia de las otras tres barras. Eso apoya la conclusión; para debilitarla hace falta un dato que la contradiga.',
    bien: (v, p) => `Con ${p.rot[3]} pesó menos que con ${p.rot[2]}: ese dato va en contra de la conclusión y obliga a revisarla.`,
    lee: v => `cuarta medida: ${v.g} g`,
    dib(v, K, p, f) {
      const X = [70, 130, 190, 250], d = p.datos, ok = v.g > 0 && v.g < d[2];
      let s = K.t(170, 16, `«${p.frase}»`, 's') + K.l(40, 180, 300, 180, 'lm');
      d.forEach((g, i) => { s += K.r(X[i] - 14, dby(g), 28, g * 0.75, 'fA', 3) + K.t(X[i], dby(g) - 6, `${g} g`, 's'); });
      p.rot.forEach((h, i) => { s += K.t(X[i], 198, h, 's tm'); });
      s += K.l(X[0], dby(d[0]), X[3], dby(d[2] + (d[2] - d[1])), 'lm d');
      s += K.r(X[3] - 14, dby(v.g), 28, v.g * 0.75, 'fg', 3) + (v.g > 0 ? K.t(X[3] + 22, dby(v.g) + 4, `${K.n(v.g)} g`, 's', 'start') : K.t(X[3], 168, '?', 'b tm'));
      s += K.f(f, K.t(170, 36, ok ? 'Rompe la tendencia: debilita la conclusión' : 'Sigue la tendencia: la apoya', `s ${ok ? 'to' : 'tf'}`));
      return s;
    },
  });

  // 6 · El control del hielo (ensayo): un plato con hielo y sal ya está armado. Se arma el plato de control con tres fichas
  // (cubos, sal, lugar) y se deja derretir. El control bueno es igual en todo, menos en la sal.
  const HI = { x0: 112, w: 150, filas: [['c', 170, 1, 5], ['s', 198, 0, 3], ['l', 226, 0, 2]], lugar: ['nevera', 'mesa', 'ventana'], base: [180, 60, 35] };
  const hiX = (f, x) => HI.x0 + (x - f[2]) / (f[3] - f[2]) * HI.w;
  const hiT = m => R(HI.base[idx(m.l, 3)] * (m.s > 0.5 ? 7 : 10) * (7 + cl(m.c, 1, 5)) / 100);
  const hiOk = (v, p) => v.c === p.exp.c && v.s === 0 && v.l === p.exp.l;
  XG.ensayo('indaga-hielo-control', {
    guia: manoLanza('Arma el plato de control con las tres fichas y toca ▶: los dos platos se derriten.'),
    pie: 'Arma el plato de control y lanza.', alto: () => 248, ms: 2600, lanza: () => [306, 198],
    ini: p => ({ ...p.ini }),
    asas: () => HI.filas.map(f => ({ k: f[0], min: f[2], max: f[3], paso: 1, teclaH: true, cara: XG.asa.h, en: v => [hiX(f, v[f[0]]), f[1]], de: x => f[2] + (x - HI.x0) / HI.w * (f[3] - f[2]) })),
    logra: (v, p) => hiOk(v, p),
    resultado: (v, p) => `Con sal: ${hiT(p.exp)} min. Tu control: ${hiT(v)} min.${v.s > 0 ? ' Pero tu control también lleva sal.' : v.l !== p.exp.l ? ' Pero está en otro lugar.' : v.c !== p.exp.c ? ' Pero tiene otra cantidad de hielo.' : ''}`,
    sol: p => ({ c: p.exp.c, s: 0, l: p.exp.l }),
    texto: p => `${p.exp.c} cubos, sin sal y en la ${HI.lugar[p.exp.l]}, igual que el plato con sal`,
    aviso: (v, p) => (v.s > 0 ? 'Si el control también lleva sal, no hay con qué comparar el efecto de la sal.' : v.l !== p.exp.l ? 'El control está en otro lugar: recibe otro calor, y la diferencia de tiempos podría venir de ahí y no de la sal.' : 'El control tiene otra cantidad de hielo: más o menos cubos tardan distinto, con sal o sin ella.'),
    bien: (v, p) => `Mismo hielo y mismo lugar; solo falta la sal. Con sal tardó ${hiT(p.exp)} min y sin sal ${hiT(v)} min: la sal hizo derretir más rápido.`,
    lee: (v, p) => `con sal: ${hiT(p.exp)} min · control: ${hiT(v)} min`,
    dib(v, K, p, t, mem) {
      const Te = hiT(p.exp), Tc = hiT(v), Tm = Math.max(Te, Tc);
      let s = '';
      [[p.exp, 90, 'con sal', Te], [v, 250, 'tu control', Tc]].forEach(([m, x, nom, T]) => {
        const n = R(cl(m.c, 1, 5)), pr = t > 0 ? Math.min(1, t * Tm / T) : 0, l = idx(m.l, 3), lado = 15 * (1 - pr);
        s += K.t(x, 20, nom, 's') + K.t(x - 8, 42, HI.lugar[l], 's tm') + (l === 2 ? K.c(x + 34, 38, 8, 'fG') : l === 0 ? K.r(x + 26, 30, 14, 16, 'fa', 2) : K.l(x + 24, 44, x + 44, 44, 'lm'));
        s += K.r(x - 52, 104, 104, 9, 'fc', 4) + K.r(x - 44 * pr, 100, 88 * pr, 5, 'ag', 2);
        for (let i = 0; i < n; i++) {
          const cx = x - (n - 1) * 9 + i * 18;
          s += K.r(cx - lado / 2, 103 - lado, lado, lado, 'ag2', 2);
          if (pr < 1) for (let q = 0; q < R(cl(m.s, 0, 3)); q++) s += K.c(cx - 4 + q * 4, 101 - lado, 1.3, 'fk');
        }
        if (pr >= 1) s += K.t(x, 134, `${T} min`, 's');
      });
      if (mem.rastros.length) s += K.t(250, 150, `antes: ${mem.rastros.map(r => hiT(r.v)).join(', ')} min`, 's tm');
      const nom = { c: `cubos: ${R(v.c)}`, s: `sal: ${R(v.s)} cdas`, l: HI.lugar[idx(v.l, 3)] };
      HI.filas.forEach(f => {
        s += K.t(12, f[1] + 4, nom[f[0]], 's', 'start') + K.l(HI.x0, f[1], HI.x0 + HI.w, f[1], 'lm gr');
        for (let q = f[2]; q <= f[3]; q++) s += K.l(hiX(f, q), f[1] - 3, hiX(f, q), f[1] + 3, 'lm');
      });
      return s;
    },
  });

  // 7 · El carro y su promedio (suelta, en movimiento): cuatro corridas del mismo carro dan cuatro distancias. Se lleva la
  // bandera al promedio y se suelta: las cuatro marcas se juntan en él.
  const cpx = x => 30 + (x - 40) / 60 * 290;
  const prom = t => t.datos.reduce((a, b) => a + b, 0) / t.datos.length;
  XG.suelta('indaga-carro-promedio', {
    guia: [['drag', 'Lleva la bandera hasta el promedio de las cuatro corridas y suéltala.', { tile: '●', slot: 'ahí' }]],
    alto: 200, ms: 1700, pie: 'Lleva la bandera al promedio y suéltala.',
    asa: () => ({ min: 40, max: 100, paso: 1, ini: 40, cara: XG.asa.h, en: x => [cpx(x), 152], de: px => 40 + (px - 30) / 290 * 60 }),
    meta: t => prom(t),
    falla: (t, x) => `Tu bandera quedó ${x < prom(t) ? 'antes' : 'después'} del promedio: suma las cuatro distancias y reparte la suma entre cuatro.`,
    cuenta: t => `$\\tfrac{${t.datos.join(' + ')}}{${t.datos.length}} = ${prom(t)}\\text{ cm}$`,
    dib(t, x, K, p, f) {
      const m = prom(t), u = suave(f), px = cpx(x);
      let s = K.t(170, 18, 'Cuatro corridas del mismo carro, desde la misma altura', 's tm') + K.t(170, 38, `${t.datos.join(' · ')} cm`, 's');
      s += K.r(14, 108, 312, 22, 'fz', 6) + K.l(20, 119, 320, 119, 'lm d');
      for (let q = 40; q <= 100; q += 10) s += K.l(cpx(q), 130, cpx(q), 135, 'lm') + K.t(cpx(q), 147, q, 's tm');
      t.datos.forEach((d, i) => { const cx = lerp(cpx(d), cpx(m), u); s += K.r(cx - 9, 112, 18, 9, 'fA', 3) + K.c(cx - 5, 123, 2.6, 'fk') + K.c(cx + 5, 123, 2.6, 'fk') + (f < 0.2 ? K.t(cx, 100 - (i % 2) * 13, d, 's') : ''); });
      s += K.l(px, 108, px, 62, 'lm') + K.p([[px, 62], [px + 16, 68], [px, 74]], 'fF');
      if (f >= 1) s += K.r(110, 166, 120, 24, x === m ? 'bien' : 'mal', 5) + K.t(170, 182, `promedio: ${m} cm`, 's');
      return s;
    },
  });

  // ══ icf-cn-indaga-2 · Datos y conclusiones ══

  // 1 · Barras que dicen (tacto): dos series de barras, color de la olla y tamaño de la llama. Se arman para que digan «el
  // color no influye» y «más llama, menos tiempo». La primera barra de cada serie ya está medida.
  const BD = { x: { c1: 90, c2: 130, l1: 250, l2: 290 }, y: v => 186 - v * 10.5 };
  const bdColor = (v, p) => v.c1 === p.fijo && v.c2 === p.fijo;
  const bdLlama = (v, p) => v.l1 < p.fijo && v.l2 < v.l1 && v.l2 >= 1;
  XG.tacto('indaga-barras-dicen', {
    guia: mano, pie: 'Sube o baja las cuatro barras sueltas.', alto: () => 232, ms: 1300,
    ini: p => ({ ...p.ini }),
    asas: () => Object.keys(BD.x).map(k => ({ k, min: 0, max: 12, paso: 1, cara: XG.asa.v, en: v => [BD.x[k], BD.y(v[k])], de: (x, y) => (186 - y) / 10.5 })),
    ok: (v, p) => bdColor(v, p) && bdLlama(v, p),
    sol: p => ({ c1: p.fijo, c2: p.fijo, l1: p.fijo - 2, l2: p.fijo - 4 }),
    texto: p => `las tres ollas en ${p.fijo} min y las barras de la llama cada vez más bajas`,
    aviso: (v, p) => (!bdColor(v, p) ? 'Mira las barras del color: si una olla tarda distinto que las otras, la gráfica dice que el color sí influye.' : 'Mira las barras de la llama: si no van bajando al subir la llama, la gráfica no dice que más llama acorte el tiempo.'),
    bien: () => 'Barras iguales dicen «esto no influye»; barras que bajan en orden dicen «a más llama, menos tiempo». La forma de la gráfica es la conclusión.',
    lee: () => '',
    dib(v, K, p, f) {
      const noms = [['negra', 50, p.fijo], ['gris', 90, v.c1], ['roja', 130, v.c2], ['baja', 210, p.fijo], ['media', 250, v.l1], ['alta', 290, v.l2]];
      let s = K.r(22, 34, 136, 156, 'fc', 6) + K.r(182, 34, 136, 156, 'fc', 6) + K.t(90, 222, 'color de la olla', 's tm') + K.t(250, 222, 'tamaño de la llama', 's tm');
      noms.forEach(([n, x, val], i) => {
        const fija = i % 3 === 0;
        s += K.r(x - 13, BD.y(val), 26, val * 10.5, fija ? 'fz' : 'fA', 3) + K.t(x, 204, n, 's tm') + K.t(x, BD.y(val) - (fija ? 6 : 20), `${K.n(val)} min`, 's');
      });
      s += K.f(f, K.t(90, 24, bdColor(v, p) ? 'no influye' : 'aquí sí cambia', `s ${bdColor(v, p) ? 'to' : 'tf'}`) + K.t(250, 24, bdLlama(v, p) ? 'más llama, menos tiempo' : 'no dice eso', `s ${bdLlama(v, p) ? 'to' : 'tf'}`));
      return s;
    },
  });

  // 2 · El péndulo y sus dos tablas (ensayo, vivo): una tabla muestra que la masa no cambia el período; la otra, que con el
  // cuádruple de largo el período es el doble. Se arma el péndulo que tarda lo que pide la meta y se suelta.
  const PE = { x: 110, y: 20, u: 0.75, m0: 40, mw: 140 };
  const peT = L => R(20 * Math.sqrt(L / 100)) / 10;
  XG.ensayo('indaga-pendulo-doble', {
    guia: manoLanza('Baja o sube la pesa para cambiar el largo y mueve la ficha de la masa. Toca ▶ y el péndulo oscila.'),
    pie: 'Arma el péndulo y suéltalo.', alto: () => 260, ms: 3200, vive: true, lanza: () => [312, 236],
    ini: p => ({ ...p.ini }),
    asas: () => [
      { k: 'L', min: 25, max: 200, paso: 25, cara: XG.asa.v, inv: true, en: v => [PE.x, PE.y + v.L * PE.u], de: (x, y) => (y - PE.y) / PE.u },
      { k: 'm', min: 50, max: 200, paso: 50, teclaH: true, cara: XG.asa.h, en: v => [PE.m0 + (v.m - 50) / 150 * PE.mw, 236], de: x => 50 + (x - PE.m0) / PE.mw * 150 },
    ],
    logra: (v, p) => peT(v.L) === p.meta,
    resultado: (v, p) => `Con ${v.L} cm y ${v.m} g, cada ida y vuelta tardó ${peT(v.L)} s.${peT(v.L) < p.meta ? ' Le faltó tiempo.' : peT(v.L) > p.meta ? ' Se pasó.' : ''}`,
    sol(p) { let L = 25; while (L < 200 && peT(L) !== p.meta) L += 25; return { L, m: p.ini.m }; },
    texto: p => { let L = 25; while (L < 200 && peT(L) !== p.meta) L += 25; return `un péndulo de ${L} cm, con cualquier masa`; },
    aviso: () => 'Mira las dos tablas: en una el tiempo no se mueve aunque cambie la masa; en la otra, al cuadruplicar el largo el tiempo se duplica.',
    bien: (v, p) => `La masa no influye. El largo sí: con el cuádruple de largo, el doble de tiempo. De 50 cm (1.4 s) a ${v.L} cm, ${p.meta} s.`,
    lee: v => `${v.L} cm · ${v.m} g · período ${peT(v.L)} s`,
    dib(v, K, p, t, mem) {
      const T = peT(v.L), len = v.L * PE.u, ang = t > 0 ? 0.4 * Math.cos(2 * Math.PI * 6 * t / T) * (1 - t * t * t) : 0.03 * Math.sin((mem.reloj || 0) * 2);
      const bx = PE.x + Math.sin(ang) * len, by = PE.y + Math.cos(ang) * len;
      let s = K.t(14, 14, `largo: ${K.n(v.L)} cm`, 's', 'start') + K.l(PE.x - 26, PE.y, PE.x + 26, PE.y, 'lm gr') + K.l(PE.x, PE.y, bx, by, 'la') + K.c(bx, by, 6 + v.m / 40, 'fA');
      s += K.r(196, 10, 132, 68, 'fc', 6) + K.t(204, 25, 'con 50 cm de largo', 's tm', 'start');
      [50, 100, 200].forEach((m, i) => { s += K.t(204, 41 + i * 14, `${m} g: 1.4 s`, 's', 'start'); });
      s += K.r(196, 84, 132, 68, 'fc', 6) + K.t(204, 99, 'con 100 g de masa', 's tm', 'start');
      [25, 50, 100].forEach((L, i) => { s += K.t(204, 115 + i * 14, `${L} cm: ${peT(L).toFixed(1)} s`, 's', 'start'); });
      s += K.t(262, 172, `meta: ${p.meta} s`, 's tg');
      s += K.r(212, 180, 100, 24, t >= 1 ? (T === p.meta ? 'bien' : 'mal') : 'fc', 5) + K.t(262, 197, t >= 1 ? `${T.toFixed(1)} s` : t > 0 ? 'midiendo…' : 'cronómetro', 's');
      mem.rastros.forEach((r, j) => { s += K.t(14, 30 + j * 13, `${K.n(r.v.L)} cm: ${peT(r.v.L).toFixed(1)} s`, 's tm', 'start'); });
      s += K.t(14, 218, 'masa', 's tm', 'start') + K.l(PE.m0, 236, PE.m0 + PE.mw, 236, 'lm gr') + K.t(PE.m0 + PE.mw + 18, 240, `${K.n(v.m)} g`, 's', 'start');
      for (let m = 50; m <= 200; m += 50) s += K.l(PE.m0 + (m - 50) / 150 * PE.mw, 233, PE.m0 + (m - 50) / 150 * PE.mw, 239, 'lm');
      return s;
    },
  });

  // 3 · La prueba que aísla (tacto, dos fichas): cinco pruebas de secado con tres condiciones. Se escogen las dos que solo se
  // diferencian en la condición que se pregunta. Los tiempos están tapados: aparecen al comprobar.
  const sy = i => 64 + i * 30;
  const sDifs = (v, p) => { const a = p.filas[idx(v.a, p.filas.length)], b = p.filas[idx(v.b, p.filas.length)]; return [0, 1, 2].filter(k => a[k] !== b[k]); };
  const sOk = (v, p) => { const d = sDifs(v, p); return v.a !== v.b && d.length === 1 && d[0] === p.aisla; };
  const sSol = p => { for (let a = 0; a < p.filas.length; a++) for (let b = a + 1; b < p.filas.length; b++) if (sOk({ a, b }, p)) return { a, b }; return { a: 0, b: 1 }; };
  XG.tacto('indaga-secado-aisla', {
    guia: [['drag', 'Lleva cada ficha a una de las dos pruebas que quieres comparar.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge dos pruebas con las dos fichas.', alto: () => 222, ms: 1300,
    ini: p => ({ ...p.ini }),
    asas: p => [['a', 20], ['b', 320]].map(([k, x]) => ({ k, min: 0, max: p.filas.length - 1, paso: 1, inv: true, cara: XG.asa.v, en: v => [x, sy(v[k])], de: (xx, y) => (y - 64) / 30 })),
    ok: (v, p) => sOk(v, p),
    sol: p => sSol(p),
    texto: p => { const s = sSol(p); return `las pruebas ${s.a + 1} y ${s.b + 1}: solo cambia ${p.nom[p.aisla]}`; },
    aviso(v, p) {
      const d = sDifs(v, p);
      if (v.a === v.b) return 'Las dos fichas están en la misma prueba: para comparar hacen falta dos pruebas distintas.';
      if (d.length > 1) return `Entre esas dos pruebas cambian a la vez ${d.map(k => p.nom[k]).join(' y ')}: no se puede saber cuál hizo la diferencia.`;
      return `Ese par solo se diferencia en ${p.nom[d[0]]}: aísla eso, pero la pregunta es por ${p.nom[p.aisla]}.`;
    },
    bien(v, p) { const a = p.filas[v.a], b = p.filas[v.b]; return `Las dos pruebas son iguales en todo menos en ${p.nom[p.aisla]}: los ${Math.abs(a[3] - b[3])} min de diferencia solo pueden venir de ahí.`; },
    lee(v, p) { const a = p.filas[idx(v.a, 5)], b = p.filas[idx(v.b, 5)]; return `${a[3]} min frente a ${b[3]} min`; },
    dib(v, K, p, f) {
      const ia = idx(v.a, p.filas.length), ib = idx(v.b, p.filas.length), ok = sOk({ a: ia, b: ib }, p);
      let s = K.t(64, 38, 'tela', 's tm') + K.t(134, 38, 'lugar', 's tm') + K.t(206, 38, 'ventilador', 's tm') + K.t(276, 38, 'tiempo', 's tm');
      p.filas.forEach((fl, i) => {
        const el = i === ia || i === ib, y = sy(i);
        s += K.r(38, y - 13, 264, 26, el ? (f >= 1 ? (ok ? 'bien' : 'mal') : 'fa') : 'fc', 5);
        s += K.t(64, y + 4, fl[0], 's') + K.t(134, y + 4, fl[1], 's') + K.t(206, y + 4, fl[2], 's') + (el && f > 0 ? K.f(f, K.t(276, y + 4, `${fl[3]} min`, 's')) : K.t(276, y + 4, '?', 's tm'));
      });
      s += K.f(f, K.t(170, 212, ok ? `Solo cambia ${p.nom[p.aisla]}: comparación limpia` : 'Así no queda aislado lo que se pregunta', `s ${ok ? 'to' : 'tf'}`));
      return s;
    },
  });

  // 4 · El calor detrás (tacto, viva): helados y bañistas suben juntos. Hay dos fichas: una regala helados y otra mueve el
  // termómetro. Se pide llenar la piscina; solo el calor lo logra. La piscina no muestra nada hasta comprobar.
  const CT = { y: T => 190 - (T - 15) * 5.5, hx: h => 92 + h * 1.6 };
  const ctHel = v => 4 * (v.T - 15) + v.h, ctBan = v => 3 * (v.T - 15);
  XG.tacto('indaga-calor-detras', {
    guia: mano, pie: 'Hay dos fichas: los helados que regalas y el termómetro.', alto: () => 250, vive: true, ms: 1900,
    ini: p => ({ ...p.ini }),
    asas: () => [
      { k: 'T', min: 15, max: 35, paso: 5, cara: XG.asa.v, en: v => [36, CT.y(v.T)], de: (x, y) => 15 + (190 - y) / 5.5 },
      { k: 'h', min: 0, max: 60, paso: 10, teclaH: true, cara: XG.asa.h, en: v => [CT.hx(v.h), 232], de: x => (x - 92) / 1.6 },
    ],
    ok: (v, p) => ctBan(v) === p.meta,
    sol: p => ({ T: 15 + p.meta / 3, h: 0 }),
    texto: p => `un día de ${15 + p.meta / 3} °C; regalar helados no cambia la piscina`,
    vivo: v => `helados que salen hoy: ${ctHel(v)}`,
    aviso: v => (v.h > 0 ? 'Regalar helados sube los helados, pero no trae bañistas: las dos cosas subían juntas porque a las dos las mueve el calor.' : 'Con esa temperatura no llegan tantos: mira en la tabla cuántos bañistas más hay por cada 5 °C de más.'),
    bien: (v, p) => `El calor es la causa de las dos cosas: con ${v.T} °C llegan ${p.meta} bañistas, regales helados o no. Ir juntos no es causar.`,
    lee: v => `${v.T} °C · ${ctHel(v)} helados · ${ctBan(v)} bañistas`,
    dib(v, K, p, f, mem) {
      const hel = ctHel(v), ban = ctBan(v), n = R(ban / 5 * suave(f)), late = f > 0 ? 0 : Math.sin((mem.reloj || 0) * 2.4);
      let s = '';
      p.dias.forEach((T, i) => { s += K.t(64, 16 + i * 14, `${T} °C: ${4 * (T - 15)} helados y ${3 * (T - 15)} bañistas`, 's tm', 'start'); });
      s += K.c(304, 28, 9 + (v.T - 15) * 0.35 + late * 0.8, 'fG');
      s += K.l(36, 78, 36, 192, 'lm gr') + K.l(36, 192, 36, CT.y(v.T), 'lf') + K.c(36, 198, 6, 'fF') + K.t(36, 222, `${K.n(v.T)} °C`, 's');
      s += K.r(88, 150, 104, 34, 'fc', 5) + K.t(140, 204, `helados: ${R(hel)}`, 's');
      for (let i = 0; i < Math.min(14, R(hel / 10)); i++) { const x = 98 + (i % 7) * 14, y = 148 - Math.floor(i / 7) * 22; s += K.p([[x - 4, y - 10], [x + 4, y - 10], [x, y]], 'fg') + K.c(x, y - 13, 4.5, i < R((hel - v.h) / 10) ? 'fa' : 'fv'); }
      s += K.l(92, 232, 188, 232, 'lm gr') + K.t(200, 236, `regalas ${K.n(v.h)}`, 's tm', 'start');
      s += K.r(214, 112, 112, 72, 'ag', 10);
      for (let i = 0; i < n; i++) s += K.c(230 + (i % 4) * 27, 128 + Math.floor(i / 4) * 20, 5, 'fA');
      s += f > 0 ? K.t(270, 204, `bañistas: ${R(ban * suave(f))}`, 's') : K.t(270, 152, '¿cuántos llegan?', 's tm');
      if (f >= 1) s += K.r(222, 80, 96, 22, ban === p.meta ? 'bien' : 'mal', 5) + K.t(270, 95, `meta: ${p.meta}`, 's');
      return s;
    },
  });

  // 5 · El carro de cuerda (ensayo): dos corridas viejas dejaron su marca (vueltas de cuerda y distancia). Se le da cuerda al
  // carro para que pare en la bandera: si la distancia es proporcional a las vueltas, la cuenta sale de las dos marcas.
  const ccx = d => 24 + d * 2;
  XG.ensayo('indaga-carro-cuerda', {
    guia: manoLanza('Dale cuerda al carro con la ficha y toca ▶: el carro sale y se ve dónde para.'),
    pie: 'Dale cuerda al carro y lánzalo.', alto: () => 232, ms: 2000, lanza: () => [306, 196],
    ini: () => ({ n: 0 }),
    asas: () => [{ k: 'n', min: 0, max: 10, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [40 + v.n * 20, 196], de: x => (x - 40) / 20 }],
    logra: (v, p) => v.n * p.u === p.meta,
    resultado: (v, p) => `Con ${v.n} vueltas el carro paró en ${v.n * p.u} cm.${v.n * p.u < p.meta ? ' Le faltó.' : v.n * p.u > p.meta ? ' Se pasó.' : ''}`,
    sol: p => ({ n: p.meta / p.u }),
    texto: p => `${p.meta / p.u} vueltas, a ${p.u} cm por vuelta`,
    aviso: p => 'Mira las dos marcas viejas: con el doble de vueltas, el doble de distancia. Saca cuánto avanza por cada vuelta.',
    bien: (v, p) => `Doble de vueltas, doble de distancia: es proporcional. Cada vuelta da ${p.u} cm, así que ${p.meta} cm piden ${p.meta} ÷ ${p.u} = ${v.n} vueltas.`,
    lee: (v, p) => `$${v.n} \\times ${p.u} = ${v.n * p.u}\\text{ cm}$`,
    dib(v, K, p, t, mem) {
      const d = v.n * p.u, X = ccx(d * suave(t)), mx = ccx(p.meta);
      let s = K.r(14, 98, 316, 24, 'fz', 6) + K.l(20, 110, 324, 110, 'lm d');
      for (let q = 0; q <= 150; q += 15) s += K.l(ccx(q), 122, ccx(q), q % 30 ? 126 : 129, 'lm') + (q % 30 ? '' : K.t(ccx(q), 142, q, 's tm'));
      s += K.t(326, 156, 'cm', 's tm', 'end');
      p.previos.forEach(n => { const x = ccx(n * p.u); s += K.l(x, 98, x, 72, 'lm') + K.t(x, 66, `${n} vueltas`, 's tm'); });
      s += K.l(mx, 98, mx, 50, 'lm') + K.p([[mx, 50], [mx + 16, 56], [mx, 62]], 'fF') + K.t(mx + 20, 48, 'meta', 's', 'start');
      mem.rastros.forEach(r => { const x = ccx(r.v.n * p.u); s += K.l(x, 122, x, 132, 'lf') + K.t(x, 156, `${K.n(r.v.n)} v`, 's tf'); });
      s += K.r(X - 14, 100, 28, 12, 'fA', 4) + K.r(X - 7, 93, 14, 8, 'fA', 3) + K.c(X - 8, 114, 3.6, 'fk') + K.c(X + 8, 114, 3.6, 'fk');
      if (t >= 1) s += K.r(110, 8, 120, 24, d === p.meta ? 'bien' : 'mal', 5) + K.t(170, 24, `paró en ${K.n(d)} cm`, 's');
      s += K.t(14, 176, `cuerda: ${K.n(v.n)} vueltas`, 's', 'start') + K.l(40, 196, 240, 196, 'lm gr');
      for (let q = 0; q <= 10; q++) s += K.l(40 + q * 20, 193, 40 + q * 20, 199, 'lm');
      return s;
    },
  });

  // 6 · El apoyo en el promedio (tacto): cuatro medidas repetidas son cuatro pesas iguales sobre una regla. Se lleva el apoyo
  // al valor que mejor las resume. Al comprobar, la regla se suelta: solo queda quieta si el apoyo está en el promedio.
  const ax = x => 30 + (x - 24) * 20;
  const aMed = p => p.datos.reduce((a, b) => a + b, 0) / p.datos.length;
  XG.tacto('indaga-apoyo-promedio', {
    guia: mano, pie: 'Lleva el apoyo al valor que resume las cuatro medidas.', alto: () => 214, ms: 1500,
    ini: () => ({ a: 24 }),
    asas: () => [{ k: 'a', min: 24, max: 38, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [ax(v.a), 164], de: x => 24 + (x - 30) / 20 }],
    ok: (v, p) => v.a === aMed(p),
    sol: p => ({ a: aMed(p) }),
    texto: p => `$\\tfrac{${p.datos.join(' + ')}}{${p.datos.length}} = ${aMed(p)}$ ${p.u}`,
    aviso: (v, p) => `El apoyo quedó ${v.a < aMed(p) ? 'antes' : 'después'} del promedio y la regla se inclinó: suma las cuatro medidas y reparte la suma entre cuatro.`,
    bien: (v, p) => `El promedio es el punto de equilibrio de las medidas: (${p.datos.join(' + ')}) ÷ ${p.datos.length} = ${aMed(p)} ${p.u}.`,
    lee: (v, p) => `apoyo en ${v.a} ${p.u}`,
    dib(v, K, p, f) {
      const m = aMed(p), x = ax(v.a), ang = cl((m - v.a) * 3, -7, 7) * suave(f), ok = v.a === m;
      let s = `<g transform="rotate(${K.n(ang)} ${K.n(x)} 112)">` + K.r(20, 108, 300, 8, 'fc', 3);
      for (let q = 24; q <= 38; q++) s += K.l(ax(q), 108, ax(q), q % 2 ? 111 : 114, 'lm');
      p.datos.forEach(d => { s += K.r(ax(d) - 9, 90, 18, 18, 'fA', 3) + K.t(ax(d), 84, d, 's'); });
      s += '</g>' + K.p([[x, 117], [x - 12, 142], [x + 12, 142]], 'fz') + K.l(14, 142, 326, 142, 'lm');
      for (let q = 24; q <= 38; q += 2) s += K.t(ax(q), 200, q, 's tm');
      s += K.t(326, 186, p.u, 's tm', 'end') + K.t(170, 40, `apoyo en ${K.n(v.a)}`, 's');
      s += K.f(f, K.t(170, 22, ok ? 'En equilibrio: ahí está el promedio' : 'Se inclina: el promedio no está ahí', `s ${ok ? 'to' : 'tf'}`));
      return s;
    },
  });

  // 7 · La probeta que gotea (suelta, en movimiento): tres lecturas a ritmo parejo. Se marca hasta dónde llegará el agua en un
  // minuto que nadie ha medido y se suelta: el agua sube de verdad. La probeta solo llega a 100 mL.
  const py = x => 206 - x * 1.6;
  const gCrudo = t => t.niv[2] + (t.min - 3) * (t.niv[1] - t.niv[0]);
  const gReal = t => Math.min(100, gCrudo(t));
  XG.suelta('indaga-probeta-gotea', {
    guia: [['drag', 'Sube la marca hasta donde crees que llegará el agua y suéltala: la gotera sigue.', { tile: '●', slot: 'ahí' }]],
    alto: 236, ms: 2200, pie: 'Sube la marca y suéltala.',
    asa: t => ({ min: 0, max: 100, paso: 5, ini: t.niv[2], cara: XG.asa.v, en: x => [262, py(x)], de: (px, y) => (206 - y) / 1.6 }),
    meta: t => gReal(t),
    falla: (t, x) => `El agua quedó ${x < gReal(t) ? 'más arriba' : 'más abajo'} que tu marca: mira cuánto sube en cada minuto y cuántos minutos faltan.`,
    cuenta: t => (gCrudo(t) > 100 ? `$${t.niv[2]} + ${t.min - 3} \\times ${t.niv[1] - t.niv[0]} = ${gCrudo(t)} \\to 100\\text{ mL (se rebosa)}$` : `$${t.niv[2]} + ${t.min - 3} \\times ${t.niv[1] - t.niv[0]} = ${gCrudo(t)}\\text{ mL}$`),
    dib(t, x, K, p, f) {
      const real = gReal(t), w = lerp(t.niv[2], real, suave(f)), yx = py(x);
      let s = K.r(170, 8, 20, 12, 'fz', 3) + K.c(180, f > 0 && f < 1 ? 24 + ((f * 9) % 1) * (py(w) - 26) : 26, 2.8, 'ag2');
      s += K.r(150, 40, 60, 168, 'fc', 6) + K.r(151, py(w), 58, 207 - py(w), 'ag', 2);
      for (let g = 0; g <= 100; g += 10) s += K.l(210, py(g), g % 20 ? 214 : 217, py(g), 'lm') + (g % 20 ? '' : K.t(221, py(g) + 4, g, 's tm', 'start'));
      s += K.t(180, 226, 'mL', 's tm');
      s += K.r(12, 58, 116, 86, 'fc', 6);
      t.niv.forEach((n, i) => { s += K.t(22, 78 + i * 16, `minuto ${i + 1}: ${n} mL`, 's', 'start'); });
      s += K.t(22, 132, `minuto ${t.min}: ?`, 's tg', 'start');
      s += K.l(150, yx, 250, yx, 'lf') + K.t(282, yx + 4, `${x} mL`, 's', 'start');
      if (f >= 1) s += K.r(12, 158, 116, 26, x === real ? 'bien' : 'mal', 5) + K.t(70, 175, `llegó a ${real} mL`, 's') + (gCrudo(t) > 100 ? K.t(70, 202, 'se rebosó', 's tf') : '');
      return s;
    },
  });

  return { peT, hiT, mjAlt };
})();
