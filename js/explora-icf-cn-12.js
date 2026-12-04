// Preicfes · Ciencias Naturales, mundo 13 «Ciencia y Sociedad» (Explora, escenas «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Una persona de palitos con la cabeza en (x, y).
  const gente = (K, x, y, tono) => K.c(x, y, 7, tono) + K.r(x - 9, y + 9, 18, 22, tono, 7);
  // Vacuna y antibiótico: a defensas con memoria, b el antibiótico y las bacterias, c un virus, d resistentes, e protegidos.
  const remedios = (v, K) => {
    let h = K.t(70, 18, 'vacuna', 's ta') + K.t(250, 18, 'antibiótico', 's tg') + K.l(140, 30, 140, 128, 'ls') + K.c(70, 72, 22, 'fa') + K.c(70, 72, 8, 'fA');
    h += K.f(v.a, [[36, 44], [104, 44], [36, 100], [104, 100]].map(([x, y], i) => `<g class="xv-flota" style="--xd:-${i * 6 / 10}s">${K.l(x, y + 9, x, y, 'la gr') + K.l(x, y, x - 6, y - 7, 'la gr') + K.l(x, y, x + 6, y - 7, 'la gr')}</g>`).join('') +
      K.t(70, 128, 'memoria', 's ta'));
    const px = K.lerp(154, 196, v.b);
    h += K.r(px, 62, 34, 18, 'fc', 9) + K.r(px, 62, 17, 18, 'fg', 9);
    const rod = (x, y, tono) => K.r(x, y, 40, 14, tono, 7);
    h += K.f(1 - v.c, [[266, 42], [278, 68], [262, 94]].map(([x, y]) => rod(x, y, 'fo') + K.f(v.b, K.l(x + 12, y - 1, x + 28, y + 15, 'lf gr') + K.l(x + 12, y + 15, x + 28, y - 1, 'lf gr'))).join(''));
    h += K.f(v.c * clip(1 - 2 * v.d), `<g class="xv-flota">${Array.from({ length: 10 }, (_, i) => K.l(...K.at(284, 72, 17, i * 36), ...K.at(284, 72, 27, i * 36), 'lf') + K.c(...K.at(284, 72, 27, i * 36), 3, 'fF')).join('') + K.c(284, 72, 17, 'ff')}</g>` +
      K.t(260, 125, 'virus: no sirve', 's tf'));
    h += [[236, 40], [288, 50], [240, 66], [290, 82], [246, 96]].map(([x, y], i) => K.f(clip(v.d * 5 - i), rod(x, y, 'ff') + K.r(x - 3, y - 3, 46, 20, 'fn d', 10))).join('') + K.f(clip(2 * v.d - 1), K.t(260, 129, 'resistentes', 's tf'));
    let abajo = K.l(14, 142, 326, 142, 'ls');
    for (let i = 0; i < 8; i++) {
      const x = 38 + i * 38, tono = i === 0 ? 'ff' : i === 5 ? 'fc' : 'fa';
      abajo += gente(K, x, 168, tono) + (tono === 'fa' ? K.t(x, 190, '✓', 's') : '');
    }
    abajo += `<g class="xv-vibra">${K.c(54, 157, 4, 'fF')}</g>` + K.l(55, 174, 63, 182, 'lf gr') + K.l(55, 182, 63, 174, 'lf gr') + K.t(170, 222, 'casi todos protegidos: no circula', 's ta');
    return h + K.f(v.e, abajo);
  };
  // 500 personas con cinturón (cada punto son 5) y 20 sin él, y sus riesgos como barras a la misma escala.
  const riesgos = (v, K) => {
    let h = K.t(89, 18, 'con cinturón', 's ta') + K.t(250, 18, 'sin cinturón', 's tg');
    for (let i = 0; i < 100; i++) h += K.c(49 + (i % 10) * 9, 34 + Math.floor(i / 10) * 9, 3, i === 44 && v.a > 0.5 ? 'fF' : 'fM');
    for (let i = 0; i < 20; i++) h += K.c(214 + (i % 5) * 18, 42 + Math.floor(i / 5) * 18, 6, [6, 12, 13].includes(i) && v.b > 0.5 ? 'fF' : 'fM');
    h += K.t(89, 134, '1 punto = 5 personas', 's tm') + K.t(250, 134, '1 punto = 1 persona', 's tm') + K.f(v.a, K.t(89, 154, '5 de 500', 'ta')) + K.f(v.b, K.t(250, 154, '3 de 20', 'tg'));
    h += K.f(v.c, K.t(170, 78, '5 > 3', 'b tf'));
    h += K.f(v.d, VV.barra(30, 180, 280, 12, v.d / 15, 'fa', 'riesgo con cinturón', '1 %') + VV.barra(30, 213, 280, 12, v.d, 'ff', 'riesgo sin cinturón', '15 %'));
    return h + K.f(v.e, K.r(40, 26, 99, 94, 'fn d', 10) + K.r(202, 30, 96, 80, 'fn d', 10) + VV.chip(170, 242, 'grupos de distinto tamaño', 'fg'));
  };
  // Rayos X (a), ecografía (b), resonancia (c), el cuidado con el ADN (d) y la balanza de beneficio y riesgo (e).
  const imagenes = (v, K) => {
    let h = K.t(60, 18, 'rayos X', 's') + K.t(170, 18, 'ecografía', 's') + K.t(280, 18, 'resonancia', 's') + K.l(115, 28, 115, 126, 'ls') + K.l(225, 28, 225, 126, 'ls');
    h += K.r(26, 58, 68, 52, 'fa', 16) + K.r(44, 76, 32, 12, 'fk', 5) + K.f(v.a, [34, 60, 86].map(x => VV.flecha(x, 28, x, x === 60 ? 74 : 120, 'lg gr', { fluye: true })).join(''));
    h += K.r(158, 28, 24, 13, 'fc', 4) + K.c(170, 96, 30, 'fa') + K.c(161, 89, 9, 'ff') + K.c(176, 103, 12, 'ff') +
      K.f(v.b, `<g class="xv-late">${[13, 23, 33].map(r => K.arc(170, 42, r, 235, 305, 'lg gr')).join('')}</g>`);
    h += K.c(280, 76, 40, 'fc') + K.c(280, 76, 26, 'fa') + K.f(v.c, K.arc(272, 73, 10, 40, 320, 'lg gr') + K.arc(289, 80, 10, 220, 500, 'lg gr') +
      `<g class="xv-orbita" style="transform-origin:280px 76px">${K.c(280, 43, 5, 'fG')}</g>` + VV.chip(280, 134, 'sin metales', 'fc'));
    const hebra = (f, cls) => [[16, 56], [68, 108]].map(([a, b]) => K.pl(Array.from({ length: 11 }, (_, i) => { const x = a + (b - a) * i / 10; return [x, 160 + f * 12 * Math.sin((x - 16) / 9)]; }), cls)).join('');
    h += K.f(v.d, VV.flecha(60, 118, 60, 142, 'lf gr') + [22, 31, 40, 49, 76, 85, 94, 103].map(x => K.l(x, 160 - 12 * Math.sin((x - 16) / 9), x, 160 + 12 * Math.sin((x - 16) / 9), 'lm')).join('') +
      hebra(1, 'la gr') + hebra(-1, 'lg gr') + K.pl([[60, 148], [66, 157], [58, 163], [64, 172]], 'lf gr') + K.t(62, 192, 'puede dañar el ADN', 's tf'));
    const t = 12 * v.e;
    return h + K.f(v.e, K.p([[230, 196], [218, 222], [242, 222]], 'fc') + K.l(170, 196 + t, 290, 196 - t, 'gr') + K.l(170, 196 + t, 170, 212 + t, 'lm') + K.l(290, 196 - t, 290, 212 - t, 'lm') +
      VV.chip(170, 224 + t, 'beneficio', 'fa') + VV.chip(290, 224 - t, 'riesgo', 'ff'));
  };
  // Fuentes de energía: a renovables, n la noche, b la batería, c quemar combustibles, d minerales, e todo el ciclo.
  const energias = (v, K) => {
    const noche = v.n > 0.5;
    let h = K.f(1 - 0.8 * v.n, K.c(38, 42, 15, 'fG') + [0, 45, 90, 135, 180, 225, 270, 315].map(g => K.l(...K.at(38, 42, 20, g), ...K.at(38, 42, 27, g), 'lg gr')).join('')) +
      K.f(v.n, K.c(90, 30, 11, 'fa') + K.c(96, 25, 9, 'fop sn'));
    h += VV.suelo(150, 10, 330) + K.p([[20, 122], [70, 104], [84, 128], [34, 146]], 'fa') + K.l(45, 113, 59, 137, 'la') + K.l(27, 134, 77, 116, 'la') + K.l(132, 72, 132, 150, 'gr') +
      `<g class="xv-orbita" style="transform-origin:132px 72px;--t:3s">${[90, 210, 330].map(g => K.l(132, 72, ...K.at(132, 72, 32, g), 'la gr')).join('')}</g>` + K.c(132, 72, 4, 'fk');
    h += K.f(v.b, K.r(166, 108, 30, 40, 'fc', 4) + K.r(175, 102, 12, 6, 'fk', 2) + K.r(169, 145 - 28 * (1 - 0.6 * v.n), 24, 28 * (1 - 0.6 * v.n), 'fg', 2) + K.t(181, 168, 'batería', 's tm'));
    h += K.r(246, 108, 66, 42, 'fz', 2) + K.r(288, 68, 16, 40, 'fz', 2) + K.p([[208, 149], [224, 149 - 18 * (1 - 0.65 * v.c)], [240, 149]], 'fM') +
      K.f(v.c, VV.particulas(244, 22, 66, 44, 12, { tono: 'fM', r: 5, t: 1.8, a: 10 }));
    h += K.f(v.a, VV.chip(70, 170, 'renovables', 'fa')) + K.f(v.c, VV.chip(272, 170, 'se acaban', 'ff'));
    h += K.f(v.d, K.p([[20, 208], [28, 194], [40, 197], [43, 208]], 'fg') + K.p([[36, 212], [48, 200], [60, 212]], 'fa') + K.t(70, 208, 'paneles y baterías: minerales', 's tg', 'start'));
    return h + K.f(v.e, VV.chip(60, 236, 'fabricar', 'fa') + VV.flecha(104, 236, 142, 236, 'la gr', { fluye: true }) + VV.chip(170, 236, 'usar', 'fa') + VV.flecha(198, 236, 236, 236, 'la gr', { fluye: true }) + VV.chip(280, 236, 'desechar', 'fa'));
  };
  // Efecto invernadero: a luz que entra, b calor que sube, p/q/w calor retenido, t temperatura, h sin gases, f muchos gases.
  const invernadero = (v, K) => {
    let h = K.r(10, 62, 320, 30, 'fc d', 8) + K.t(322, 55, 'gases', 's ta', 'end') + K.f(1 - v.h, VV.particulas(16, 65, 308, 24, 9, { tono: 'fa', r: 4, t: 2, a: 12 })) +
      K.f(v.f, VV.particulas(24, 66, 292, 22, 16, { tono: 'fa', r: 4, t: 1.6, a: 10, semilla: 7 }));
    h += K.c(30, 28, 15, 'fG') + K.r(10, 170, 320, 22, 'fo', 4) + K.f(v.h, K.r(10, 170, 320, 22, 'fa', 4));
    h += K.f(v.a, VV.flecha(50, 40, 106, 166, 'lg gr', { fluye: true }) + VV.flecha(70, 34, 146, 166, 'lg gr', { fluye: true }));
    [[176, v.p], [218, v.q], [258, v.w]].forEach(([x, r]) => {
      h += K.f(v.b * (1 - r), VV.flecha(x, 166, x, 34, 'lf gr', { fluye: true }));
      h += K.f(v.b * r, VV.flecha(x - 8, 166, x - 8, 92, 'lf gr', { fluye: true }) + K.arc(x, 92, 8, 180, 0, 'lf gr') + VV.flecha(x + 8, 92, x + 8, 166, 'lf gr', { fluye: true }));
    });
    h += K.r(294, 104, 10, 50, 'fc', 5) + K.r(295, 152 - 46 * v.t, 8, 46 * v.t, 'ff sn', 3) + K.c(299, 157, 8, 'fF');
    h += K.f(v.f, K.r(18, 148, 30, 22, 'fz', 2) + K.r(36, 128, 9, 20, 'fz', 2) + VV.particulas(28, 98, 28, 28, 6, { tono: 'fM', r: 3, t: 1.2, a: 7 }) + K.r(58, 162, 10, 8, 'fg', 1) + K.r(76, 162, 10, 8, 'fg', 1));
    return h + K.f(clip(2 * v.h - 1), K.t(170, 214, 'sin gases: planeta helado', 'ta')) + K.f(clip(2 * v.f - 1), K.t(170, 214, 'más gases, más calor', 'tf'));
  };
  // Reducir (a), reutilizar (b) y reciclar (c) con la energía que gasta cada una; las pilas (d) y el compost (e).
  const residuos = (v, K) => {
    const fila3 = (y, w, f, tono, rot, nivel, dice) => K.f(f, K.r(14, y, w, 32, tono, 9) + K.t(14 + w / 2, y + 21, rot, 's') + VV.barra(254, y + 18, 66, 10, nivel * f, 'ff') + K.t(287, y + 12, dice, 's tm'));
    let h = K.t(287, 12, 'energía', 's tf') + fila3(14, 226, v.a, 'fa', '1 · reducir: sin bolsa', 0, 'nada') + fila3(54, 192, v.b, 'fg', '2 · reutilizar: otra vez', 0.15, 'poca') +
      fila3(94, 158, v.c, 'ff', '3 · reciclar: fundir', 0.6, 'más');
    let pila = K.r(34, 146, 24, 38, 'fc', 3) + K.r(41, 141, 10, 5, 'fk', 1) + K.r(34, 158, 24, 12, 'fg', 1) + K.r(14, 196, 144, 22, 'fa', 5) + VV.onda(20, 203, 132, 2, 28, v.d, 'la');
    for (let i = 0; i < 4; i++) { const f = clip(v.d * 2 - i * 0.3); pila += K.f(f, K.c(K.lerp(60, 74 + i * 20, f), K.lerp(172, 208 + (i % 2) * 5, f), 3.5, 'fF')); }
    h += K.f(v.d, pila + K.t(86, 238, 'pilas: van aparte', 's tf'));
    const alto = 30 * v.e;
    return h + K.f(v.e, K.p([[214, 180], [306, 180], [296, 218], [224, 218]], 'fc') + [[234, 192], [250, 206], [276, 194], [288, 208], [262, 190]].map(([x, y], i) => K.c(x, y, 5, i % 2 ? 'fg' : 'ff')).join('') +
      K.l(260, 180, 260, 180 - alto, 'lo gr') + K.p([[260, 180 - alto], [244, 172 - alto], [248, 183 - alto]], 'fo') + K.p([[260, 180 - alto], [276, 168 - alto], [274, 181 - alto]], 'fo') + K.t(260, 238, 'orgánico: compost', 's tg'));
  };
  // Un testimonio (a), la gráfica del dolor (b), el placebo (c), los casos que no se muestran (j, d) y la comparación (e).
  const testimonio = (v, K) => {
    let h = K.c(30, 28, 11, 'fa') + K.r(18, 41, 24, 22, 'fa', 8) + K.f(v.a, K.p([[52, 28], [66, 20], [66, 36]], 'fc') + VV.chip(136, 28, '«a mí me sirvió»', 'fc'));
    h += K.l(40, 150, 320, 150, 'lm') + K.l(40, 150, 40, 80, 'lm') + K.t(46, 80, 'dolor', 's tm', 'start') + K.t(320, 166, 'días', 's tm', 'end');
    const y = u => 112 - 24 * Math.sin(2 * Math.PI * 1.5 * u + 0.3) + 6 * u;
    if (v.b > 0.02) { const pts = Array.from({ length: 51 }, (_, i) => { const u = v.b * i / 50; return [40 + 275 * u, y(u)]; }); h += K.pl(pts, 'la gr') + VV.punto(pts[50][0], pts[50][1], 'fA', 5); }
    h += K.f(clip(v.b * 3 - 2), K.l(260, 76, 260, 150, 'lg d') + K.t(256, 70, 'ahí lo tomó', 's tg'));
    h += K.f(v.c, VV.chip(272, 22, 'placebo', 'fg') + K.t(272, 51, 'esperar mejorar', 's tg'));
    for (let i = 0; i < 6; i++) {
      const bien = i % 2 === 0, x = K.lerp(55 + i * 46, [50, 80, 230, 260, 110, 290][i], v.e), oculto = bien ? 0 : v.d;
      h += K.f(v.j * (1 - 0.82 * oculto), gente(K, x, 186 + 14 * oculto, v.e > 0.5 ? 'fc' : bien ? 'fa' : 'fc'));
    }
    h += K.f(clip(2 * v.d - 1), K.t(170, 242, 'los que no mejoraron no aparecen', 's tm'));
    return h + K.f(clip(2 * v.e - 1), K.t(80, 134 + 38, '¿?', 'b tm') + K.t(260, 134 + 38, '¿?', 'b tm') + K.l(170, 176, 170, 230, 'lm d') + K.t(80, 242, 'con remedio', 's ta') + K.t(260, 242, 'sin remedio', 's tg'));
  };
  // Doce personas de dos edades: a se reparten al azar, b pastillas iguales, c nadie sabe, d se revela, e con pocos casos.
  const ensayo = (v, K) => {
    const vieja = [0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0], destino = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [0, 3], [1, 2], [1, 4], [1, 5], [0, 4], [0, 5], [1, 3]];
    let h = K.t(170, 20, v.a > 0.5 ? 'al azar: grupos parecidos' : 'dos colores: dos edades', 's tm');
    vieja.forEach((t, i) => {
      const [g, k] = destino[i], x = K.lerp(30 + i * 25.5, (g ? 230 : 50) + (k % 3) * 30, v.a), y = K.lerp(50, 44 + Math.floor(k / 3) * 44, v.a);
      h += K.f(1 - 0.85 * v.e * (k % 3 > 0 ? 1 : 0), gente(K, x, y, t ? 'fg' : 'fa'));
    });
    h += K.f(v.a, K.t(80, 134, 'grupo A', 's') + K.t(260, 134, 'grupo B', 's'));
    const pastilla = (x, tono) => K.r(x - 20, 143, 40, 17, 'fc', 8) + K.f(v.d, K.r(x - 20, 143, 40, 17, tono, 8)) + K.l(x, 143, x, 160, 'lm');
    h += K.f(v.b, pastilla(80, 'fg') + pastilla(260, 'fc'));
    h += K.f(v.c * (1 - v.d), gente(K, 170, 146, 'fc') + K.l(161, 145, 179, 145, 'gr') + [124, 216, 170].map((x, i) => `<g class="xv-flota" style="--xd:-${i * 5 / 10}s">${K.t(x, i === 2 ? 130 : 158, '?', 'b tg')}</g>`).join(''));
    h += K.f(v.d, K.t(80, 180, 'remedio', 's tg') + K.t(260, 180, 'placebo', 's tm'));
    return h + K.f(v.d * clip(1 - 2 * v.e), VV.chip(170, 208, 'único cambio: el remedio', 'fg')) + K.f(clip(2 * v.e - 1), VV.chip(170, 208, 'pocos casos: ¿será azar?', 'ff'));
  };
  // La ciencia mide (a); la sociedad decide en una balanza (b); quién pagó (c), quién lo repitió (d) y decidir sin datos (e).
  const decidir = (v, K) => {
    const g = 200 - 150 * v.a;
    let h = K.f(v.a, K.c(74, 62, 36, 'fc') + K.arc(74, 62, 28, 20, 200, 'la gr') + K.l(74, 62, ...K.at(74, 62, 27, g), 'lg gr') + K.c(74, 62, 4, 'fk') +
      K.t(74, 118, '¿cuánto contamina?', 's ta') + VV.chip(74, 138, 'datos', 'fa'));
    const t = 12 * v.e;
    h += K.f(v.b, K.p([[250, 52], [236, 108], [264, 108]], 'fc') + K.l(200, 52 - t, 300, 52 + t, 'gr') + K.l(200, 52 - t, 200, 70 - t, 'lm') + K.l(300, 52 + t, 300, 70 + t, 'lm') +
      K.f(1 - v.e, VV.chip(200, 82 - t, 'datos', 'fa')) + VV.chip(298, 82 + t, 'valores', 'fg') + K.t(250, 132, '¿se permite?', 's tg'));
    const doc = (x, extra) => K.r(x, 164, 56, 50, 'fc', 6) + [176, 186, 196].map(y => K.l(x + 8, y, x + 40, y, 'lm')).join('') + extra;
    const bien = x => K.l(x + 36, 202, x + 41, 208, 'lo gr') + K.l(x + 41, 208, x + 51, 196, 'lo gr');
    h += K.f(v.c, doc(40, VV.chip(96, 168, '$', 'ff')) + K.t(68, 234, '¿quién pagó?', 's tf'));
    h += K.f(clip(v.d * 2), doc(152, bien(152))) + K.f(clip(v.d * 2 - 1), doc(222, bien(222))) + K.f(v.d, K.t(215, 234, '¿lo repitieron otros?', 's tg'));
    return h + K.f(v.e, K.t(250, 152, 'sin datos sale caro', 's tf'));
  };

  xpLec('icf-cn-cts-1', [
    ['Prevenir y curar',
      xpMira('dibujo', 'Empecemos por la idea: **vacuna** previene, **antibiótico** mata **bacterias**; contra virus, no.', { dib: remedios, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 232 }, [
        ['Deja memoria para reconocer al virus.', { a: 1 }],
        ['Este solo sirve contra bacterias.', { b: 1 }],
        ['La gripa es un virus: no sirve.', { c: 1 }],
        ['Y favorece a las bacterias resistentes.', { d: 1 }],
        ['Si casi todos están protegidos, no circula.', { e: 1 }],
      ], 'Prevenir no es curar.'),
      xpHaz('hoja', 'Un niño tiene varicela, causada por un virus. Subraya lo que **no** sirve.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Reposo y líquidos'], ['Un antibiótico contra el virus'], ['No contagiar a otros']], pista: '¿Contra qué actúa el antibiótico?' }, 'Los antibióticos no actúan contra virus.')],
    ['Comparar riesgos',
      xpMira('dibujo', 'Segunda idea: los riesgos se comparan en **proporción**.', { dib: riesgos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 258 }, [
        ['Con cinturón, 5 heridos de 500.', { a: 1 }, '$5 \\div 500$'],
        ['Sin cinturón, 3 heridos de 20.', { b: 1 }, '$3 \\div 20$'],
        ['Cinco es más que tres…', { c: 1 }],
        ['…pero el riesgo fue quince veces menor.', { c: 0, d: 1 }, '$15 \\div 1 = 15$'],
        ['Los grupos no eran del mismo tamaño.', { e: 1 }],
      ], 'Divide cada caso entre su grupo.'),
      xpHaz('fichas', 'Con vacuna enfermaron 6 de 300; sin ella, 9 de 90. Pon los dos riesgos.', { slots: fila('con', 'sin'), fichas: ['2 %', '10 %', '6 %', '9 %', '3 %'], meta: ['2 %', '10 %'], alto: 96, pista: 'Divide cada uno entre su grupo.' }, '$6 \\div 300$ y $9 \\div 90$.')],
    ['Ver por dentro',
      xpMira('dibujo', 'Tercera idea: cada tecnología **ve** algo y tiene su **cuidado**.', { dib: imagenes, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 252 }, [
        ['Atraviesan la carne y paran en el hueso.', { a: 1 }],
        ['Sirve para ver a un bebé.', { b: 1 }],
        ['Muestra tejidos blandos; sin metales.', { c: 1 }],
        ['Su energía puede dañar el ADN.', { d: 1 }],
        ['Se compara el beneficio con el riesgo.', { e: 1 }],
      ], 'Beneficio frente a riesgo.'),
      xpHaz('hoja', 'Pon al margen la técnica más adecuada.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['ecografía', 'rayos X'], meta: [1, 0], paras: [['Ver si un brazo se quebró'], ['Ver el corazón de un bebé por nacer']], pista: 'Alguna no va ahí: ¿hueso o bebé?' }, 'El hueso detiene los rayos X; el sonido no daña el ADN.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Se enfermaron 40 vacunados y 30 sin vacunar». Subraya el dato que **falta**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['El color de la vacuna'], ['El nombre del médico'], ['Cuántos había en cada grupo']], pista: '¿Con qué se divide?' }, 'Sin el tamaño de los grupos no hay riesgo que comparar.')],
  ], 'Prevenir, comparar y ver por dentro.');

  xpLec('icf-cn-cts-2', [
    ['Energía',
      xpMira('dibujo', 'Empecemos por la idea: toda fuente de energía tiene **ventajas** y **costos**.', { dib: energias, v: { a: 0, n: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 252 }, [
        ['Estas fuentes son renovables.', { a: 1 }],
        ['Por eso hacen falta baterías.', { n: 1, b: 1 }],
        ['Sueltan gases al quemarse.', { n: 0, c: 1 }],
        ['Paneles y baterías exigen minerales.', { d: 1 }],
        ['Se decide mirando todo el ciclo.', { e: 1 }],
      ], 'Ventajas y costos de principio a fin.'),
      xpHaz('hoja', 'Subraya la **desventaja** de los paneles solares.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Se repone cada día'], ['De noche no producen'], ['No sueltan humo al funcionar']], pista: 'Las otras son ventajas.' }, 'De noche hace falta guardar energía.')],
    ['Efecto invernadero',
      xpMira('dibujo', 'Segunda idea: el efecto invernadero es **necesario**; el problema es su **aumento**.', { dib: invernadero, v: { a: 0, b: 0, p: 0, q: 0, w: 0, t: 0.25, h: 0, f: 0 }, alto: 226 }, [
        ['La luz pasa y calienta el suelo.', { a: 1, t: 0.45 }],
        ['El suelo devuelve calor.', { b: 1 }],
        ['Una parte no se escapa.', { q: 1, t: 0.6 }],
        ['Sin eso, el planeta sería helado.', { q: 0, h: 1, t: 0.06 }],
        ['Al quemar y talar, los gases aumentan.', { p: 1, q: 1, h: 0, f: 1, t: 0.95 }],
      ], 'Necesario, pero sin exceso.'),
      xpHaz('fichas', 'Un carro suelta 2 kg de CO₂ por cada 10 km. Pon los kg en 150 km y en un mes de 900 km.', { slots: fila('150 km', '900 km'), fichas: ['30', '180', '75', '300', '90'], meta: ['30', '180'], alto: 96, pista: 'Cuenta cuántos tramos de 10 km hay.' }, '$15 \\cdot 2 = 30$ y $90 \\cdot 2 = 180$.')],
    ['Residuos',
      xpMira('dibujo', 'Tercera idea: primero **reducir**, después **reutilizar** y al final **reciclar**.', { dib: residuos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 248 }, [
        ['Lo que no se produce no contamina.', { a: 1 }],
        ['Usar otra vez casi no gasta.', { b: 1 }],
        ['Reciclar también gasta energía.', { c: 1 }],
        ['Sus metales ensucian agua y suelo.', { d: 1 }],
        ['Lo orgánico sirve de compost.', { e: 1 }],
      ], 'En ese orden.'),
      xpHaz('hoja', 'Subraya la acción que es **reducir**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Fundir botellas'], ['Sembrar en una lata vieja'], ['Llevar vaso propio y no pedir uno']], pista: 'Evita que el residuo aparezca.' }, 'No se produce el vaso desechable.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Se quiere saber si una turbina afecta a los murciélagos. Subraya lo mejor.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Contarlos antes y después, y en un lugar sin turbina'], ['Preguntar si les gustan'], ['Suponer que no']], pista: 'Mide y compara.' }, 'Comparar permite corregir.')],
  ], 'Costos, aumento y reducir primero.');

  xpLec('icf-cn-cts-3', [
    ['Testimonio y prueba',
      xpMira('dibujo', 'Empecemos por la idea: un **testimonio** no es una **prueba**.', { dib: testimonio, v: { a: 0, b: 0, c: 0, j: 0, d: 0, e: 0 }, alto: 250 }, [
        ['Un testimonio puede ser sincero.', { a: 1 }],
        ['Pero quizá habría mejorado igual.', { b: 1 }],
        ['O fue el efecto de esperarlo.', { c: 1 }],
        ['Y solo se muestran los casos buenos.', { j: 1, d: 1 }],
        ['Por eso hace falta comparar.', { d: 0, e: 1 }],
      ], 'Sincero no es lo mismo que probado.'),
      xpHaz('hoja', 'Subraya la evidencia **más sólida** de que un jarabe sirve.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Mil comentarios'], ['Lo toma una cantante'], ['Mejoró más que uno falso, al azar']], pista: 'Busca una comparación.' }, 'Hay grupo de control y azar.')],
    ['Un buen experimento',
      xpMira('dibujo', 'Segunda idea: **azar**, **control** y **doble ciego** dejan **un solo** cambio.', { dib: ensayo, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 228 }, [
        ['Así no quedan los sanos a un lado.', { a: 1 }],
        ['Todos creen recibir lo mismo.', { b: 1 }],
        ['Ni el paciente ni quien mide lo sabe.', { c: 1 }],
        ['Si hay diferencia, se sabe de qué es.', { d: 1 }],
        ['Con pocos casos, puede ser el azar.', { e: 1 }],
      ], 'Cambiar una sola cosa.'),
      xpHaz('hoja', 'Pon al margen qué regla se **incumplió**.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['control', 'azar'], meta: [1, 0], paras: [['Los jóvenes tomaron el remedio y los viejos, el falso'], ['Todos tomaron el remedio']], pista: 'Alguna no va ahí: ¿cómo se repartieron o con quién se comparó?' }, 'Se repartió por edad; y no hubo con quién comparar.')],
    ['Datos y valores',
      xpMira('dibujo', 'Tercera idea: la ciencia **mide**; la sociedad **decide** con datos y valores.', { dib: decidir, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 244 }, [
        ['Esta se responde midiendo.', { a: 1 }],
        ['Esta también mira lo que importa.', { b: 1 }],
        ['Si lo pagó el vendedor, con cuidado.', { c: 1 }],
        ['Un estudio solo casi nunca basta.', { d: 1 }],
        ['Decidir sin datos sale caro.', { e: 1 }],
      ], 'Datos primero, y después valores.'),
      xpHaz('hoja', 'Subraya la pregunta que la ciencia **sola** puede responder.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['¿Cuántos decibeles hay en la plaza?'], ['¿Debe cerrarse la discoteca?'], ['¿Es justo el cobro?']], pista: '¿Cuál basta con medir?' }, 'Los decibeles se miden; lo demás también se valora.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Con remedio mejoran 45 de 60; con placebo, 30 de 60. Pon los puntos de diferencia y cuántos de más mejoraron.', { slots: fila('puntos', 'de más'), fichas: ['25', '15', '75', '50', '45'], meta: ['25', '15'], alto: 96, pista: 'Pasa cada grupo a porcentaje.' }, '$75\\% - 50\\% = 25$ puntos y $45 - 30 = 15$.')],
  ], 'Comparar, un solo cambio y decidir.');
}
