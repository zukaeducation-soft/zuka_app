// Preicfes · Ciencias · juegos del mundo «icf-cn-medir» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNMEDIR = (() => {
  const r2 = x => Math.round(x * 100) / 100;
  const tope = (x, a, b) => Math.max(a, Math.min(b, x));
  const casi = (a, b) => Math.abs(a - b) < 1e-6;
  const AR = { tile: '●', slot: 'ahí' };
  // Un plano con su rejilla (x0, y0 = esquina de abajo a la izquierda).
  const PL = (x0, y0, w, h, xm, ym, xi = 0) => ({ x0, y0, w, h, xm, ym, xi, X: x => x0 + (x - xi) / (xm - xi) * w, Y: y => y0 - y / ym * h, dx: px => xi + (px - x0) / w * (xm - xi), dy: py => (y0 - py) / h * ym });
  const rejilla = (K, g, sx, sy, o = {}) => {
    let s = '';
    for (let x = g.xi; x <= g.xm + 1e-9; x += sx) s += K.l(g.X(x), g.y0 - g.h, g.X(x), g.y0, x > g.xi ? 'lr' : 'lm') + K.t(g.X(x), g.y0 + 14, r2(x), 's tm');
    for (let y = 0; y <= g.ym + 1e-9; y += sy) s += K.l(g.x0, g.Y(y), g.x0 + g.w, g.Y(y), y ? 'lr' : 'lm') + (y ? K.t(g.x0 - 5, g.Y(y) + 4, r2(y), 's tm', 'end') : '');
    if (o.ex) s += K.t(g.x0 + g.w, g.y0 + 28, o.ex, 's tm', 'end');
    if (o.ey) s += K.t(g.x0 - 4, g.y0 - g.h - 8, o.ey, 's tm', 'start');
    return s;
  };
  // Una probeta: el vidrio, sus rayas (cada `raya`, con número cada `num`) y el líquido hasta `lvl`.
  const probeta = (K, x, y0, w, h, max, raya, num, lvl, cls = 'fA') => {
    const Y = v => y0 - v / max * h;
    let s = K.r(x, Y(tope(lvl, 0, max)), w, y0 - Y(tope(lvl, 0, max)), `${cls} sn`, 0) + K.l(x, y0 - h - 8, x, y0, 'lm') + K.l(x + w, y0 - h - 8, x + w, y0, 'lm') + K.l(x, y0, x + w, y0, 'lm');
    for (let v = 0; v <= max + 1e-9; v += raya) { const n = Math.abs(v / num - Math.round(v / num)) < 1e-9; s += K.l(x, Y(v), x + (n ? 12 : 7), Y(v), 'lm') + (n ? K.t(x - 5, Y(v) + 4, r2(v), 's tm', 'end') : ''); }
    return s;
  };
  const resorte = (K, x, y1, y2, n = 9, w = 8) => K.pl([[x, y1], ...Array.from({ length: n }, (_, i) => [x + (i % 2 ? w : -w), y1 + (i + 0.5) * (y2 - y1) / n]), [x, y2]], 'lm');
  const sello = (K, x, y, w, ok, s) => K.r(x - w / 2, y - 14, w, 20, ok ? 'bien' : 'mal', 4) + K.t(x, y, s, 's');

  // ══ icf-cn-medir-1 · Unidades y prefijos ══

  // La regla rota: no tiene cero. La cinta empieza en una marca cualquiera y hay que cortar un pedazo de un largo dado: la
  // tijera va en comienzo + largo, no en la marca que dice el largo.
  const RR = { x: cm => 20 + cm * 30, y: 132 };
  XG.tacto('medir-regla-rota', {
    guia: [['drag', 'Lleva la tijera por la cinta hasta donde hay que cortar.', AR]],
    pie: 'Arrastra la tijera sobre la cinta.', alto: () => 204,
    ini: p => ({ c: p.a }),
    asas: p => [{ k: 'c', min: p.rota, max: p.max, paso: 0.1, teclaH: true, cara: XG.asa.h, en: v => [RR.x(v.c), 84], de: x => (x - 20) / 30 }],
    ok: (v, p) => casi(v.c, r2(p.a + p.largo)),
    sol: p => ({ c: r2(p.a + p.largo) }), texto: p => `corte en la marca ${r2(p.a + p.largo)} cm`,
    dib(v, K, p, f) {
      let s = `<path class="xf fc" d="M${RR.x(p.rota) + 4} ${RR.y} l-6 9 l7 8 l-7 9 l6 10 H${RR.x(p.max) + 8} V${RR.y} Z"/>`;
      for (let m = Math.round(p.rota * 10) + 2; m <= p.max * 10; m++) { const e = m % 10 === 0, h = m % 5 === 0; s += K.l(RR.x(m / 10), RR.y, RR.x(m / 10), RR.y + (e ? 14 : h ? 10 : 6), 'lm') + (e ? K.t(RR.x(m / 10), RR.y + 29, m / 10, 's tm') : ''); }
      s += K.t(RR.x(p.max) + 6, RR.y + 50, 'cm', 's tm', 'end') + K.t(20, 30, 'regla rota: ya no tiene el cero', 's tm', 'start');
      s += K.r(RR.x(p.a), 100, RR.x(p.max) + 8 - RR.x(p.a), 20, 'fn', 2) + K.r(RR.x(p.a), 100, RR.x(v.c) - RR.x(p.a), 20, 'fa', 2);
      s += K.l(RR.x(v.c), 64, RR.x(v.c), 126, 'la gr') + K.l(RR.x(p.a), 96, RR.x(p.a), RR.y, 'lm d');
      return s + K.f(f, K.cota(RR.x(p.a), 56, RR.x(v.c), 56, '') + K.t((RR.x(p.a) + RR.x(v.c)) / 2, 48, `${r2(v.c)} − ${p.a} = ${r2(v.c - p.a)} cm`, 's tg'));
    },
    aviso: (v, p) => (casi(v.c, p.largo) ? `Cortaste en la marca ${p.largo}, pero la cinta no empieza en el cero: el pedazo quedó de ${r2(v.c - p.a)} cm.`
      : `Tu pedazo va de la marca ${p.a} a la ${r2(v.c)}: mide ${r2(v.c - p.a)} cm y se pedían ${p.largo}.`),
    bien: (v, p) => `El largo es final menos comienzo: ${r2(p.a + p.largo)} − ${p.a} = ${p.largo} cm.`,
    lee: (v, p) => `$${r2(v.c)} - ${p.a} = ${r2(v.c - p.a)}$ cm`,
  });

  // ¿Esa medida tiene sentido? Cada objeto trae su número; se le pone la unidad. Al lanzar, cada medida se compara con algo conocido.
  const US = ['mm', 'cm', 'm', 'km'], UF = [0.001, 0.01, 1, 1000];
  const como = m => (m < 0.004 ? 'el grueso de una uña' : m < 0.04 ? 'el ancho de un dedo' : m < 0.4 ? 'una mano abierta' : m < 4 ? 'una persona de pie' : m < 60 ? 'un edificio' : m < 3000 ? 'unas cuadras' : m < 2e6 ? 'un viaje entre ciudades' : 'más que todo el país');
  const usY = i => 56 + i * 44, usU = (v, i) => tope(Math.round(v[`u${i}`]), 0, 3);
  const usBien = (v, p) => p.cosas.filter((c, i) => usU(v, i) === c.u).length;
  XG.ensayo('medir-unidad-sensata', {
    guia: [['drag', 'Corre cada ficha hasta la unidad que le da sentido a la medida y toca ▶.', AR]],
    pie: 'Pon la unidad de cada medida y lánzalas.', alto: () => 240, ms: 2200,
    lanza: () => [312, 222],
    ini: p => Object.fromEntries(p.cosas.map((_, i) => [`u${i}`, 0])),
    asas: p => p.cosas.map((_, i) => ({ k: `u${i}`, min: 0, max: 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [190 + v[`u${i}`] * 36, usY(i)], de: x => (x - 190) / 36 })),
    logra: (v, p) => usBien(v, p) === p.cosas.length,
    resultado: (v, p) => `Con tus unidades, ${usBien(v, p)} de las ${p.cosas.length} medidas tienen sentido.`,
    sol: p => Object.fromEntries(p.cosas.map((c, i) => [`u${i}`, c.u])), texto: p => p.cosas.map(c => `${c.n}: ${c.v} ${US[c.u]}`).join('; '),
    aviso: () => 'Compara cada medida con algo que conoces: una uña tiene un milímetro de grueso, una mano mide unos centímetros y una persona, menos de dos metros.',
    bien: (v, p) => `${p.cosas.map(c => `${c.v} ${US[c.u]}`).join(', ')}: primero la magnitud, después el tamaño de la unidad.`,
    dib(v, K, p, t, mem) {
      let s = US.map((u, j) => K.t(190 + j * 36, 26, u, 's tm')).join('');
      p.cosas.forEach((c, i) => {
        const y = usY(i), u = usU(v, i);
        if (t >= 1) s += K.r(6, y - 22, 172, 38, u === c.u ? 'bien' : 'mal', 6);
        s += K.t(12, y - 5, `${c.n}: ${c.v} ${US[u]}`, 's', 'start') + K.l(190, y, 298, y, 'lm') + US.map((_, j) => K.l(190 + j * 36, y - 4, 190 + j * 36, y + 4, 'lm')).join('');
        mem.rastros.forEach(q => { s += K.c(190 + usU(q.v, i) * 36, y - 12, 3, 'fM rastro'); });
        s += K.f(t, K.t(12, y + 10, `como ${como(c.v * UF[u])}`, 's tm', 'start'));
      });
      return s;
    },
  });

  // El podio: tres largos escritos en unidades distintas. Se predice el orden y, al lanzar, las tres tiras crecen a la misma escala.
  const pdY = i => 62 + i * 50, pdR = (v, i) => tope(Math.round(v[`r${i}`]), 0, 3);
  const pdPuesto = (p, i) => 1 + p.tiras.filter(q => q.m > p.tiras[i].m).length;
  XG.ensayo('medir-podio-unidades', {
    guia: [['drag', 'Dale a cada tira su puesto (1.º la más larga) y toca ▶: crecen a la misma escala.', AR]],
    pie: 'Ordena las tres tiras de la más larga a la más corta y lánzalas.', alto: () => 222, ms: 2200,
    lanza: () => [312, 198],
    ini: p => Object.fromEntries(p.tiras.map((_, i) => [`r${i}`, 0])),
    asas: p => p.tiras.map((_, i) => ({ k: `r${i}`, min: 0, max: 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [214 + v[`r${i}`] * 32, pdY(i)], de: x => (x - 214) / 32 })),
    logra: (v, p) => p.tiras.every((_, i) => pdR(v, i) === pdPuesto(p, i)),
    resultado: (v, p) => `Acertaste ${p.tiras.filter((_, i) => pdR(v, i) === pdPuesto(p, i)).length} de los ${p.tiras.length} puestos.`,
    sol: p => Object.fromEntries(p.tiras.map((_, i) => [`r${i}`, pdPuesto(p, i)])),
    texto: p => [...p.tiras].sort((a, b) => b.m - a.m).map(q => `${q.n} (${q.m} m)`).join(', '),
    aviso: () => 'Así como están escritas no se pueden comparar: pasa las tres a la misma unidad (a metros, por ejemplo) y ordena esos números.',
    bien: (v, p) => `En metros: ${p.tiras.map(q => `${q.n} ${q.m}`).join(', ')}. Con la misma unidad, el orden se ve solo.`,
    dib(v, K, p, t, mem) {
      const M = Math.max(...p.tiras.map(q => q.m)), gano = t >= 1 && p.tiras.every((_, i) => pdR(v, i) === pdPuesto(p, i));
      let s = ['–', '1.º', '2.º', '3.º'].map((u, j) => K.t(214 + j * 32, 28, u, 's tm')).join('');
      p.tiras.forEach((q, i) => {
        const y = pdY(i);
        s += K.t(12, y - 8, `${q.n}: ${q.t}`, 's', 'start') + K.r(12, y, 176, 9, 'fn', 3) + K.r(12, y, 176 * q.m / M * t, 9, 'fA', 3)
          + K.l(214, y, 310, y, 'lm') + [0, 1, 2, 3].map(j => K.l(214 + j * 32, y - 4, 214 + j * 32, y + 4, 'lm')).join('');
        mem.rastros.forEach(r => { s += K.c(214 + pdR(r.v, i) * 32, y - 12, 3, 'fM rastro'); });
        if (t >= 1) s += K.c(200, y + 4, 5, pdR(v, i) === pdPuesto(p, i) ? 'fo' : 'fF');
        if (gano) s += K.t(12, y + 23, `${q.m} m`, 's tg', 'start');
      });
      return s;
    },
  });

  // Correr el punto: las cifras no cambian; se mueve el punto hasta que el número quede en la unidad nueva.
  const PC = { x0: 30, w: 28, y: 112 };
  const pcN = p => p.cifras.length + 3, pcG = v => Math.round(v.g);
  const pcVal = (v, p) => Number((Number(p.cifras) * Math.pow(10, pcG(v) - pcN(p))).toPrecision(10));
  XG.tacto('medir-punto-corre', {
    guia: [['drag', 'Arrastra el punto entre las cifras hasta que el número quede en la unidad nueva.', AR]],
    pie: 'Arrastra el punto decimal entre las cifras.', alto: () => 212,
    ini: p => ({ g: pcN(p) }),
    asas: p => [{ k: 'g', min: 1, max: p.cifras.length + 5, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [PC.x0 + v.g * PC.w, 150], de: x => (x - PC.x0) / PC.w }],
    ok: (v, p) => v.g === pcN(p) + p.por,
    sol: p => ({ g: pcN(p) + p.por }), texto: p => `${pcVal({ g: pcN(p) + p.por }, p)} ${p.a}`,
    dib(v, K, p, f) {
      const d = ['0', '0', '0', ...p.cifras, '0', '0', '0'], g = pcG(v), val = pcVal(v, p), n = tope(Math.ceil(val - 1e-9), 0, 8);
      let s = K.t(170, 34, `${Number(p.cifras)} ${p.de} = ¿cuántos ${p.a}?`, 's tm');
      d.forEach((c, i) => { const vivo = i >= 3 && i < pcN(p); s += K.r(PC.x0 + i * PC.w + 2, PC.y - 26, PC.w - 4, 36, vivo ? 'fc' : 'fn', 4) + K.t(PC.x0 + (i + 0.5) * PC.w, PC.y, c, vivo ? 'b' : 'b tm'); });
      s += K.c(PC.x0 + v.g * PC.w, PC.y + 5, 4, 'fF') + K.l(PC.x0 + v.g * PC.w, PC.y + 12, PC.x0 + v.g * PC.w, 138, 'lm d') + K.t(PC.x0 + d.length * PC.w + 4, PC.y, p.a, 's tm', 'start');
      s += K.t(PC.x0 + pcN(p) * PC.w, 76, `aquí estaba (${p.de})`, 's tm') + K.l(PC.x0 + pcN(p) * PC.w, 80, PC.x0 + pcN(p) * PC.w, 86, 'lm');
      let b = K.t(26, 186, `${val} ${p.a}:`, 's tg', 'start');
      if (val > 8) b += K.t(120, 186, 'más de ocho botellas de litro', 's tm', 'start');
      else if (val < 0.2) b += K.t(120, 186, 'menos que un sorbo', 's tm', 'start');
      else for (let i = 0; i < n; i++) { const h = 26 * tope(val - i, 0, 1); b += K.r(124 + i * 22, 168, 14, 26, 'fn', 3) + K.r(124 + i * 22, 194 - h, 14, h, 'fA sn', 3) + K.r(128 + i * 22, 162, 6, 6, 'fn', 1); }
      return s + K.f(f, b);
    },
    aviso: (v, p) => (pcG(v) > pcN(p) ? `El ${p.a} es más grande que el ${p.de}: el número tiene que achicarse, y el tuyo creció a ${pcVal(v, p)}.`
      : `Corriste el punto ${pcN(p) - pcG(v)} ${pcN(p) - pcG(v) === 1 ? 'lugar' : 'lugares'} y quedó ${pcVal(v, p)} ${p.a}: cuenta los ceros del número por el que divides.`),
    bien: (v, p) => `${Number(p.cifras)} ÷ 1 000 = ${pcVal(v, p)}: el punto corre tres lugares a la izquierda, uno por cada cero.`,
    lee: (v, p) => `$${Number(p.cifras)}$ ${p.de} $= ${pcVal(v, p)}$ ${p.a}`,
  });

  // El rollo y los pedazos: el rollo viene en metros y los pedazos en centímetros. Al comprobar, el rollo se desenrolla al lado.
  const cbCm = p => Math.round(p.largo * 100);
  XG.tacto('medir-rollo-pedazos', {
    guia: [['drag', 'Arrastra la ficha para sacar pedazos; al comprobar, el rollo se desenrolla junto a ellos.', AR]],
    pie: 'Arrastra la ficha para poner pedazos.', alto: () => 214,
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [22 + v.n * 24, 150], de: x => (x - 22) / 24 }],
    ok: (v, p) => v.n * p.pieza === cbCm(p),
    sol: p => ({ n: cbCm(p) / p.pieza }), texto: p => `${cbCm(p) / p.pieza} pedazos`,
    dib(v, K, p, f) {
      const n = Math.round(v.n), sc = 296 / Math.max(cbCm(p), n * p.pieza, 1);
      let s = K.c(48, 52, 26, 'fa') + K.c(48, 52, 17, 'fc') + K.c(48, 52, 7, 'fn') + K.r(48, 70, 40 * (1 - f) + 6, 8, 'fa', 1) + K.t(96, 48, `rollo de ${p.largo} m`, 's', 'start') + K.t(96, 66, `pedazos de ${p.pieza} cm`, 's tm', 'start');
      if (!f) for (let i = 0; i < n; i++) s += K.r(23 + i * 24, 116, 22, 16, 'fg', 2);
      if (!f) s += K.t(22, 108, n ? `${n} ${n === 1 ? 'pedazo' : 'pedazos'}` : 'sin pedazos todavía', 's tm', 'start');
      let b = K.r(22, 104, cbCm(p) * sc * f, 12, 'fa', 2) + K.t(22, 98, `el rollo: ${p.largo} m = ${cbCm(p)} cm`, 's tm', 'start');
      for (let i = 0; i < n; i++) b += K.r(22 + i * p.pieza * sc + 1, 124, p.pieza * sc - 2, 12, 'fg', 2);
      b += K.t(22, 190, `${n} × ${p.pieza} cm = ${n * p.pieza} cm`, 's tg', 'start');
      return s + K.f(f, b);
    },
    aviso: (v, p) => `Tus ${Math.round(v.n)} pedazos de ${p.pieza} cm suman ${Math.round(v.n) * p.pieza} cm. Pasa primero el rollo a centímetros: las dos medidas deben ir en la misma unidad.`,
    bien: (v, p) => `${p.largo} m son ${cbCm(p)} cm, y ${cbCm(p)} ÷ ${p.pieza} = ${cbCm(p) / p.pieza} pedazos.`,
    lee: (v, p) => (v.n * p.pieza === cbCm(p) ? `$${cbCm(p)} \\div ${p.pieza} = ${cbCm(p) / p.pieza}$` : ''),
  });

  // La perilla del horno: marca minutos y la receta viene en segundos. El tiempo va de 60 en 60, no de 100 en 100.
  const HO = { cx: 170, cy: 116, r: 66 };
  const hoAng = (p, m) => 240 - m / p.max * 300;
  const hoEn = (K, p, m, r = HO.r) => K.at(HO.cx, HO.cy, r, hoAng(p, m));
  const hoDe = (p, x, y) => { let a = Math.atan2(HO.cy - y, x - HO.cx) * 180 / Math.PI; if (a < -90) a += 360; return (240 - a) / 300 * p.max; };
  const hoTxt = m => `${Math.floor(m + 1e-9)} min ${Math.round((m - Math.floor(m + 1e-9)) * 60)} s`;
  XG.tacto('medir-horno-segundos', {
    guia: [['turn', 'Gira la perilla del horno hasta el tiempo de la receta.', {}]],
    pie: 'Gira la perilla del temporizador.', alto: () => 222,
    ini: () => ({ m: 0 }),
    asas: p => [{ k: 'm', min: 0, max: p.max, paso: 0.25, cara: XG.asa.punto, en: v => hoEn(XPK, p, v.m), de: (x, y) => hoDe(p, x, y) }],
    ok: (v, p) => casi(v.m * 60, p.seg),
    sol: p => ({ m: p.seg / 60 }), texto: p => hoTxt(p.seg / 60),
    dib(v, K, p, f) {
      let s = K.r(60, 14, 220, 200, 'fz', 14) + K.c(HO.cx, HO.cy, HO.r + 12, 'fc') + K.t(170, 206, 'minutos', 's tm');
      for (let q = 0; q <= p.max * 4; q++) { const m = q / 4, e = q % 4 === 0, [x1, y1] = hoEn(K, p, m, HO.r + 8), [x2, y2] = hoEn(K, p, m, HO.r + (e ? -4 : 2)), [tx, ty] = hoEn(K, p, m, HO.r - 17); s += K.l(x1, y1, x2, y2, 'lm') + (e ? K.t(tx, ty + 4, m, 's tm') : ''); }
      const [nx, ny] = hoEn(K, p, v.m, HO.r - 6);
      s += K.f(f, K.arc(HO.cx, HO.cy, HO.r - 30, hoAng(p, 0), hoAng(p, Math.max(v.m, 0.01)), 'la gr') + K.t(HO.cx, HO.cy + 34, `${hoTxt(v.m)} = ${Math.round(v.m * 60)} s`, 's tg'));
      return s + K.l(HO.cx, HO.cy, nx, ny, 'la gr') + K.c(HO.cx, HO.cy, 7, 'fk');
    },
    aviso: (v, p) => `Pusiste ${hoTxt(v.m)}, que son ${Math.round(v.m * 60)} segundos y no ${p.seg}. Un minuto tiene 60 segundos, no 100.`,
    bien: (v, p) => `${p.seg} ÷ 60: caben ${Math.floor(p.seg / 60)} minutos (${Math.floor(p.seg / 60) * 60} s) y sobran ${p.seg % 60} s, que son ${r2((p.seg % 60) / 60)} de minuto.`,
    lee: (v, p) => (casi(v.m * 60, p.seg) ? `$${Math.floor(p.seg / 60)} \\cdot 60 + ${p.seg % 60} = ${p.seg}$ s` : ''),
  });

  // En movimiento: la receta viene en litros y la probeta marca mililitros. Se pone la marca y, al soltar, se sirve.
  const VJ = { x: 150, w: 44, y0: 198, h: 160, max: 500 };
  const vjY = v => VJ.y0 - v / VJ.max * VJ.h;
  XG.suelta('medir-vierte-receta', {
    guia: [['drag', 'Sube la marca hasta donde debe llegar el líquido y suéltala: la probeta se llena.', AR]],
    alto: 222, ms: 1700, pie: 'Sube la marca y suéltala.',
    asa: () => ({ min: 0, max: VJ.max, paso: 10, ini: 0, cara: XG.asa.v, en: x => [236, vjY(x)], de: (px, py) => (VJ.y0 - py) / VJ.h * VJ.max }),
    meta: t => t.v,
    dib(t, x, K, p, f) {
      let s = K.r(12, 22, 104, 58, 'fc', 8) + K.t(64, 42, 'la receta pide', 's tm') + K.t(64, 66, t.rot, 'b tg') + K.t(VJ.x + VJ.w / 2, 216, 'mL', 's tm');
      s += probeta(K, VJ.x, VJ.y0, VJ.w, VJ.h, VJ.max, 50, 100, x * f, 'fA') + K.l(VJ.x + VJ.w + 2, vjY(x), 224, vjY(x), 'lg d');
      if (f > 0 && f < 1) s += K.r(VJ.x + VJ.w / 2 - 2, 20, 4, vjY(x * f) - 20, 'fA sn', 0);
      if (f >= 1) s += sello(K, 286, vjY(x) + 4, 70, x === t.v, `${x} mL`);
      return s;
    },
    falla: (t, x) => (x * 10 === t.v || x === t.v * 10 ? `Serviste ${x} mL: corriste el punto un lugar de más o de menos. Un litro son mil mililitros.` : `Serviste ${x} mL, y ${t.rot} son otra cantidad: un litro tiene mil mililitros.`),
    cuenta: t => `$${t.c} = ${t.v}$ mL`,
  });

  // ══ icf-cn-medir-2 · Masa, volumen y peso ══

  // La balanza de platos: la bolsa viene en kilogramos y las pesas en gramos. Se arma el plato y, al lanzar, la balanza se inclina.
  const bpSuma = (v, p) => p.pesas.reduce((a, g, i) => a + g * Math.round(v[`n${i}`]), 0);
  const bpMeta = p => Math.round(p.kg * 1000);
  const bpSol = p => { for (let a = p.max; a >= 0; a--) for (let b = 0; b <= p.max; b++) for (let c = 0; c <= p.max; c++) if (a * p.pesas[0] + b * p.pesas[1] + c * p.pesas[2] === bpMeta(p)) return { n0: a, n1: b, n2: c }; return { n0: 0, n1: 0, n2: 0 }; };
  XG.ensayo('medir-balanza-pesas', {
    guia: [['drag', 'Sube cada pila para poner pesas en el plato y toca ▶: la balanza se suelta.', AR]],
    pie: 'Arma las pesas del plato y suelta la balanza.', alto: () => 232, ms: 2000,
    lanza: () => [312, 40],
    ini: () => ({ n0: 0, n1: 0, n2: 0 }),
    asas: p => p.pesas.map((_, i) => ({ k: `n${i}`, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [200 + i * 44, 196 - v[`n${i}`] * 20], de: (x, y) => (196 - y) / 20 })),
    logra: (v, p) => bpSuma(v, p) === bpMeta(p),
    resultado: (v, p) => (bpSuma(v, p) < bpMeta(p) ? 'La balanza se inclinó hacia la bolsa: a las pesas les falta masa.' : bpSuma(v, p) > bpMeta(p) ? 'La balanza se inclinó hacia las pesas: pusiste masa de más.' : 'La balanza quedó derecha: a cada lado hay la misma masa.'),
    sol: p => bpSol(p),
    texto: p => { const s = bpSol(p); return p.pesas.map((g, i) => `${s[`n${i}`]} de ${g} g`).join(', '); },
    aviso: (v, p) => `La bolsa viene en kilogramos y las pesas en gramos: pasa los ${p.kg} kg a gramos y arma ese total, empezando por las pesas grandes.`,
    bien: (v, p) => `${p.kg} kg son ${bpMeta(p)} g: ${p.pesas.map((g, i) => `${Math.round(v[`n${i}`])} × ${g}`).join(' + ')} = ${bpSuma(v, p)} g.`,
    lee: (v, p) => `$${p.pesas.map((g, i) => `${Math.round(v[`n${i}`])} \\cdot ${g}`).join(' + ')} = ${bpSuma(v, p)}$ g`,
    dib(v, K, p, t, mem) {
      const a = tope((bpSuma(v, p) - bpMeta(p)) / bpMeta(p) * 40, -13, 13) * t * Math.PI / 180, dy = 62 * Math.sin(a), dx = 62 * Math.cos(a), n = p.pesas.reduce((q, _, i) => q + Math.round(v[`n${i}`]), 0);
      let s = K.p([[96, 118], [82, 176], [110, 176]], 'fz') + K.l(96 - dx, 118 - dy, 96 + dx, 118 + dy, 'la gr') + K.c(96, 118, 4, 'fk');
      [[-1, 96 - dx, 118 - dy], [1, 96 + dx, 118 + dy]].forEach(([lado, x, y]) => {
        s += K.l(x, y, x - 20, y + 34, 'lm') + K.l(x, y, x + 20, y + 34, 'lm') + K.r(x - 24, y + 34, 48, 5, 'fk', 2);
        if (lado < 0) s += K.r(x - 16, y + 6, 32, 28, 'fa', 6) + K.t(x, y + 25, `${p.kg} kg`, 's');
        else for (let j = 0; j < n; j++) s += K.r(x - 17 + (j % 3) * 12, y + 26 - Math.floor(j / 3) * 8, 10, 7, 'fg', 1);
      });
      s += K.l(170, 198, 322, 198, 'lm') + K.t(244, 112, 'pesas para el plato', 's tm');
      p.pesas.forEach((g, i) => {
        const x = 200 + i * 44;
        for (let j = 0; j < Math.round(v[`n${i}`]); j++) s += K.r(x - 15, 178 - j * 20, 30, 18, 'fg', 3);
        s += K.t(x, 216, `${g} g`, 's tm');
      });
      mem.rastros.forEach((q, j) => { s += K.t(12, 22 + j * 14, `${bpSuma(q.v, p)} g: no`, 's tm rastro', 'start'); });
      return s;
    },
  });

  // Dos probetas con rayas que valen distinto: hay que pasar el mismo volumen de una a otra. Contar rayas no sirve.
  const DP = { y0: 196, h: 150 };
  XG.tacto('medir-dos-probetas', {
    guia: [['drag', 'Sube el nivel de la probeta B hasta que tenga el mismo volumen que la A.', AR]],
    pie: 'Sube el nivel de la probeta B.', alto: () => 222,
    ini: () => ({ b: 0 }),
    asas: p => [{ k: 'b', min: 0, max: p.mb, paso: p.rb, cara: XG.asa.v, en: v => [294, DP.y0 - v.b / p.mb * DP.h], de: (x, y) => (DP.y0 - y) / DP.h * p.mb }],
    ok: (v, p) => v.b === p.a,
    sol: p => ({ b: p.a }), texto: p => `${p.a} mL en la B`,
    dib(v, K, p, f) {
      const yb = DP.y0 - v.b / p.mb * DP.h, ya = DP.y0 - p.a / p.ma * DP.h;
      let s = probeta(K, 62, DP.y0, 46, DP.h, p.ma, p.ra, p.na, p.a, 'fA') + probeta(K, 218, DP.y0, 46, DP.h, p.mb, p.rb, p.nb, v.b, 'fA')
        + K.t(85, 26, 'A', 'b') + K.t(241, 26, 'B', 'b') + K.t(85, 214, 'mL', 's tm') + K.t(241, 214, 'mL', 's tm') + K.l(266, yb, 282, yb, 'lg d');
      return s + K.f(f, K.t(122, ya + 4, `${p.a} mL`, 's tg', 'start') + sello(K, 300, Math.max(30, yb - 22), 62, v.b === p.a, `${r2(v.b)} mL`));
    },
    aviso: (v, p) => (v.b / p.rb === p.a / p.ra ? `Contaste las mismas rayas, pero en A cada raya vale ${p.ra} mL y en B, ${p.rb} mL: no es el mismo volumen.`
      : `En B pusiste ${r2(v.b)} mL. Halla cuánto vale cada raya de A (lo que hay entre dos números, repartido en sus rayas) y lee su nivel.`),
    bien: (v, p) => `En A cada raya vale ${p.ra} mL: el nivel es ${p.a} mL. En B, con rayas de ${p.rb} mL, ese volumen queda en ${p.a}.`,
    lee: (v, p) => (v.b === p.a ? `$${Math.floor(p.a / p.na) * p.na} + ${(p.a % p.na) / p.ra} \\cdot ${p.ra} = ${p.a}$ mL` : ''),
  });

  // La piedra que va a hundirse: se predice hasta dónde subirá el agua. 1 cm³ ocupa 1 mL y el agua que había no se va.
  const PS = { x: 130, w: 50, y0: 206, h: 168 };
  const psY = (p, v) => PS.y0 - v / p.max * PS.h;
  XG.tacto('medir-piedra-sube', {
    guia: [['drag', 'Sube la banda de caucho hasta donde quedará el agua cuando la piedra se hunda.', AR]],
    pie: 'Sube la banda de caucho de la probeta.', alto: () => 232, vive: true, ms: 1700,
    ini: p => ({ v: p.antes }),
    asas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [212, psY(p, v.v)], de: (x, y) => (PS.y0 - y) / PS.h * p.max }],
    ok: (v, p) => v.v === p.antes + p.vol,
    sol: p => ({ v: p.antes + p.vol }), texto: p => `${p.antes + p.vol} mL`,
    dib(v, K, p, f, mem) {
      const lvl = p.antes + p.vol * tope(f * 2 - 0.6, 0, 1), mece = f ? 0 : Math.sin((mem.reloj || 0) * 1.6) * 3, py = 22 + (psY(p, p.antes * 0.45) - 22) * f, px = PS.x + PS.w / 2 + mece;
      let s = probeta(K, PS.x, PS.y0, PS.w, PS.h, p.max, p.paso, p.num, lvl, 'fA') + K.t(PS.x + PS.w / 2, 224, 'mL', 's tm')
        + K.l(PS.x + PS.w / 2, 4, px, py, 'lm') + `<ellipse class="xf fk" cx="${K.n(px)}" cy="${K.n(py + 8)}" rx="13" ry="9"/>` + K.t(40, 40, `piedra: ${p.vol} cm³`, 's', 'start');
      s += K.r(PS.x - 3, psY(p, v.v) - 2, PS.w + 6, 4, 'fF', 2) + K.l(PS.x + PS.w + 4, psY(p, v.v), 200, psY(p, v.v), 'lg d');
      return s + K.f(f >= 1 ? 1 : 0, K.t(40, 62, `${p.antes} + ${p.vol} = ${p.antes + p.vol} mL`, 's tg', 'start'));
    },
    aviso: (v, p) => (v.v === p.vol ? 'Esa marca es el volumen de la piedra sola, pero en la probeta ya había agua: la piedra la empuja hacia arriba.'
      : v.v < p.antes ? 'El agua no baja: la piedra ocupa espacio y la empuja hacia arriba.' : `La banda quedó en ${r2(v.v)} mL. El agua sube justo lo que ocupa la piedra: cada cm³ es un mL más sobre lo que ya había.`),
    bien: (v, p) => `Había ${p.antes} mL y la piedra ocupa ${p.vol} cm³, que son ${p.vol} mL: el agua sube a ${p.antes + p.vol} mL.`,
    lee: (v, p) => (v.v === p.antes + p.vol ? `$${p.antes} + ${p.vol} = ${p.antes + p.vol}$ mL` : ''),
  });

  // La caja por capas: se arma con cubitos de 1 cm³ para un volumen dado, con una condición de forma.
  const CC = { x: 60, y: 200, u: 22 };
  const ccSol = p => { for (let a = 1; a <= p.max; a++) for (let h = a + 1; h <= p.max; h++) if (a * h * p.fondo === p.vol) return { a, h }; return { a: 1, h: 1 }; };
  XG.tacto('medir-caja-capas', {
    guia: [['drag', 'Arrastra el ancho y las capas de la caja hasta que cumpla las dos condiciones.', AR]],
    pie: 'Cambia el ancho y las capas de la caja.', alto: () => 232,
    ini: () => ({ a: 1, h: 1 }),
    asas: p => [{ k: 'a', min: 1, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [CC.x + v.a * CC.u, CC.y + 16], de: x => (x - CC.x) / CC.u },
      { k: 'h', min: 1, max: p.max, paso: 1, cara: XG.asa.v, en: v => [CC.x - 18, CC.y - v.h * CC.u], de: (x, y) => (CC.y - y) / CC.u }],
    ok: (v, p) => v.a * v.h * p.fondo === p.vol && v.h > v.a,
    sol: p => ccSol(p),
    texto: p => `${ccSol(p).a} de ancho y ${ccSol(p).h} capas`,
    vivo: (v, p) => `$${v.a} \\cdot ${p.fondo}$ cubitos en cada capa, ${v.h} ${v.h === 1 ? 'capa' : 'capas'}`,
    dib(v, K, p, f) {
      const a = Math.round(v.a), h = Math.round(v.h), W = a * CC.u, H = h * CC.u, ox = p.fondo * 9, oy = p.fondo * 7;
      let s = K.p([[CC.x, CC.y - H], [CC.x + ox, CC.y - H - oy], [CC.x + W + ox, CC.y - H - oy], [CC.x + W, CC.y - H]], 'fg') + K.p([[CC.x + W, CC.y], [CC.x + W + ox, CC.y - oy], [CC.x + W + ox, CC.y - H - oy], [CC.x + W, CC.y - H]], 'fz') + K.r(CC.x, CC.y - H, W, H, 'fa', 0);
      for (let i = 1; i < a; i++) s += K.l(CC.x + i * CC.u, CC.y, CC.x + i * CC.u, CC.y - H, 'lm') + K.l(CC.x + i * CC.u, CC.y - H, CC.x + i * CC.u + ox, CC.y - H - oy, 'lm');
      for (let j = 1; j < h; j++) s += K.l(CC.x, CC.y - j * CC.u, CC.x + W, CC.y - j * CC.u, 'lm') + K.l(CC.x + W, CC.y - j * CC.u, CC.x + W + ox, CC.y - j * CC.u - oy, 'lm');
      for (let k = 1; k < p.fondo; k++) s += K.l(CC.x + k * 9, CC.y - H - k * 7, CC.x + W + k * 9, CC.y - H - k * 7, 'lm') + K.l(CC.x + W + k * 9, CC.y - k * 7, CC.x + W + k * 9, CC.y - H - k * 7, 'lm');
      s += K.t(332, 30, `fondo: ${p.fondo} cubitos`, 's tm', 'end') + K.t(332, 48, `meta: ${p.vol} cm³`, 's tm', 'end') + K.t(332, 66, 'más alta que ancha', 's tm', 'end');
      return s + K.f(f, sello(K, 286, 110, 84, a * h * p.fondo === p.vol && h > a, `${a * h * p.fondo} cm³`));
    },
    aviso: (v, p) => (v.a * v.h * p.fondo !== p.vol ? `Tu caja tiene ${v.a * p.fondo} cubitos en cada capa y ${v.h} ${v.h === 1 ? 'capa' : 'capas'}: son ${v.a * v.h * p.fondo} cm³ y se pedían ${p.vol}.`
      : 'El volumen está bien, pero la caja no quedó más alta que ancha: el mismo volumen se arma con menos ancho y más capas.'),
    bien: (v, p) => `Cada capa tiene ${v.a} · ${p.fondo} = ${v.a * p.fondo} cubitos y ${p.vol} ÷ ${v.a * p.fondo} = ${v.h} capas.`,
    lee: (v, p) => `$${v.a} \\cdot ${p.fondo} \\cdot ${v.h} = ${v.a * p.fondo * v.h}$ cm³`,
  });

  // La roca que viaja de la Luna a la Tierra: se arma lo que marcarán la balanza de platos (masa) y el dinamómetro (peso).
  const RL = { a: 104, w: 170, ym: 158, yw: 196 };
  XG.ensayo('medir-roca-viaja', {
    guia: [['drag', 'Arma lo que marcarán en la Tierra la balanza y el dinamómetro, y toca ▶: la nave trae la roca.', AR]],
    pie: 'Arma las dos lecturas en la Tierra y lanza la nave.', alto: () => 226, ms: 2400, vive: true,
    lanza: () => [170, 60],
    ini: () => ({ m: 0, w: 0 }),
    asas: p => [{ k: 'm', min: 0, max: p.mmax, paso: p.mpaso, teclaH: true, cara: XG.asa.h, en: v => [RL.a + v.m / p.mmax * RL.w, RL.ym], de: x => (x - RL.a) / RL.w * p.mmax },
      { k: 'w', min: 0, max: p.wmax, paso: p.wpaso, teclaH: true, cara: XG.asa.h, en: v => [RL.a + v.w / p.wmax * RL.w, RL.yw], de: x => (x - RL.a) / RL.w * p.wmax }],
    logra: (v, p) => v.m === p.m && v.w === p.m * p.gt,
    resultado: (v, p) => (v.m === p.m && v.w === p.m * p.gt ? 'Los dos instrumentos marcaron justo lo que armaste.' : v.m === p.m ? 'El dinamómetro no marcó lo que armaste: aquí la gravedad jala más fuerte cada kilogramo.'
      : v.w === p.m * p.gt ? 'La balanza de platos no marcó lo que armaste: compara materia con materia.' : 'Ninguno de los dos instrumentos marcó lo que armaste.'),
    sol: p => ({ m: p.m, w: p.m * p.gt }), texto: p => `${p.m} kg y ${p.m * p.gt} N`,
    aviso: (v, p) => 'La roca trae la misma materia: la balanza de platos marca igual en cualquier lugar. El dinamómetro mide la fuerza: masa por lo que jala la Tierra cada kilogramo.',
    bien: (v, p) => `La masa no cambia: ${p.m} kg. El peso sí: ${p.m} · ${p.gt} = ${p.m * p.gt} N en la Tierra (en la Luna eran ${r2(p.m * p.gl)} N).`,
    lee: (v, p) => (v.m === p.m && v.w === p.m * p.gt ? `$${p.m} \\cdot ${p.gt} = ${p.m * p.gt}$ N` : ''),
    dib(v, K, p, t, mem) {
      const fl = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2) * 1.5, nx = 138 + 64 * t;
      let s = K.r(8, 12, 128, 96, 'fz', 8) + K.t(72, 30, `LUNA · ${p.gl} N por kg`, 's tc') + K.t(18, 56, 'balanza', 's tm', 'start') + K.t(126, 56, `${p.m} kg`, 's', 'end') + K.t(18, 80, 'dinamómetro', 's tm', 'start') + K.t(126, 80, `${r2(p.m * p.gl)} N`, 's', 'end');
      s += K.r(204, 12, 128, 96, 'fc', 8) + K.t(268, 30, `TIERRA · ${p.gt} N por kg`, 's tm') + K.t(214, 56, 'balanza', 's tm', 'start') + K.t(322, 56, `${r2(v.m)} kg`, 's ta', 'end') + K.t(214, 80, 'dinamómetro', 's tm', 'start') + K.t(322, 80, `${r2(v.w)} N`, 's ta', 'end');
      if (t >= 1) s += K.c(208, 52, 4, v.m === p.m ? 'fo' : 'fF') + K.c(208, 76, 4, v.w === p.m * p.gt ? 'fo' : 'fF');
      s += `<g transform="translate(${K.n(nx)} ${K.n(112 + fl)})">` + K.p([[0, -6], [18, -6], [26, 0], [18, 6], [0, 6]], 'fA') + K.p([[0, -6], [-7, -11], [-3, 0], [-7, 11], [0, 6]], 'fk') + '</g>';
      [['m', 'balanza (kg)', RL.ym, p.mmax, p.mpaso], ['w', 'dinamóm. (N)', RL.yw, p.wmax, p.wpaso]].forEach(([k, et, y, mx, ps]) => {
        s += K.t(10, y + 4, et, 's tm', 'start') + K.l(RL.a, y, RL.a + RL.w, y, 'lm gr');
        for (let q = 0; q <= mx + 1e-9; q += ps * 2) s += K.l(RL.a + q / mx * RL.w, y - 3, RL.a + q / mx * RL.w, y + 3, 'lm');
        mem.rastros.forEach(r => { s += K.c(RL.a + r.v[k] / mx * RL.w, y - 12, 3, 'fM rastro'); });
        s += K.t(RL.a + RL.w + 8, y + 4, r2(v[k]), 's ta', 'start');
      });
      return s;
    },
  });

  // Cajitas a la jarra: la jarra viene en litros y las cajitas en cm³. Al lanzar, se vacían: queda a medias, justa o se riega.
  const CJ = { x: 126, y0: 150, w: 84, h: 112 };
  const cjCm = p => Math.round(p.jarra * 1000);
  XG.ensayo('medir-cajitas-jarra', {
    guia: [['drag', 'Arrastra la ficha para alistar cajitas y toca ▶: se vacían en la jarra.', AR]],
    pie: 'Alista las cajitas y vacíalas en la jarra.', alto: () => 222, ms: 2400,
    lanza: () => [300, 96],
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [24 + v.n * 26, 204], de: x => (x - 24) / 26 }],
    logra: (v, p) => v.n * p.caja === cjCm(p),
    resultado: (v, p) => (v.n * p.caja < cjCm(p) ? `La jarra quedó a medias: entraron ${r2(v.n * p.caja)} cm³ y le cabe más.` : v.n * p.caja > cjCm(p) ? `Se regó: ${r2(v.n * p.caja)} cm³ no caben en la jarra.` : 'La jarra quedó llena justo hasta el borde.'),
    sol: p => ({ n: cjCm(p) / p.caja }), texto: p => `${cjCm(p) / p.caja} cajitas`,
    aviso: (v, p) => `Un litro son 1 000 cm³: pasa los ${p.jarra} L de la jarra a cm³ y mira cuántas cajitas de ${p.caja} cm³ caben.`,
    bien: (v, p) => `${p.jarra} L son ${cjCm(p)} cm³, y ${cjCm(p)} ÷ ${p.caja} = ${cjCm(p) / p.caja} cajitas.`,
    lee: (v, p) => (v.n * p.caja === cjCm(p) ? `$${cjCm(p)} \\div ${p.caja} = ${cjCm(p) / p.caja}$` : ''),
    dib(v, K, p, t, mem) {
      const n = Math.round(v.n), lleno = tope(n * p.caja / cjCm(p) * t, 0, 1), riega = n * p.caja > cjCm(p) && t > cjCm(p) / (n * p.caja);
      let s = K.r(CJ.x, CJ.y0 - CJ.h * lleno, CJ.w, CJ.h * lleno, 'fg sn', 0) + K.l(CJ.x, CJ.y0 - CJ.h - 6, CJ.x, CJ.y0, 'lm') + K.l(CJ.x + CJ.w, CJ.y0 - CJ.h - 6, CJ.x + CJ.w, CJ.y0, 'lm') + K.l(CJ.x, CJ.y0, CJ.x + CJ.w, CJ.y0, 'lm')
        + K.l(CJ.x, CJ.y0 - CJ.h, CJ.x + CJ.w, CJ.y0 - CJ.h, 'lm d') + K.t(CJ.x + CJ.w / 2, 22, `jarra de ${p.jarra} L`, 's') + K.t(14, 182, `cajitas de ${p.caja} cm³`, 's tm', 'start');
      if (riega) s += K.r(CJ.x - 6, CJ.y0 - CJ.h, 6, CJ.h, 'fg sn', 0) + K.r(CJ.x + CJ.w, CJ.y0 - CJ.h, 6, CJ.h, 'fg sn', 0) + K.r(CJ.x - 24, CJ.y0, CJ.w + 48, 4, 'fg sn', 2);
      for (let i = 0; i < n; i++) s += K.r(26 + i * 26, 192, 20, 24, i < n * t - 0.01 ? 'fn' : 'fg', 2);
      mem.rastros.forEach(q => { s += K.c(24 + q.v.n * 26, 222 - 4, 3, 'fM rastro'); });
      if (t >= 1) s += sello(K, 274, 150, 96, n * p.caja === cjCm(p), `${n * p.caja} cm³`);
      return s;
    },
  });

  // En movimiento: el dinamómetro. Se pone la marca donde quedará el indicador y, al soltar, el objeto se cuelga.
  const DN = { x: 150, w: 34, y0: 34, h: 160, max: 50 };
  const dnY = n => DN.y0 + n / DN.max * DN.h;
  XG.suelta('medir-cuelga-resorte', {
    guia: [['drag', 'Baja la marca hasta donde quedará el indicador del dinamómetro y suéltala.', AR]],
    alto: 228, ms: 1700, pie: 'Baja la marca y suéltala.',
    asa: () => ({ min: 0, max: DN.max, paso: 1, ini: 0, cara: XG.asa.v, en: x => [236, dnY(x)], de: (px, py) => (py - DN.y0) / DN.h * DN.max }),
    meta: t => r2(t.m * t.g),
    dib(t, x, K, p, f) {
      const w = r2(t.m * t.g), e = 1 - Math.pow(1 - f, 2), yi = dnY(w * e);
      let s = K.r(10, 22, 112, 76, 'fc', 8) + K.t(66, 42, t.l, 's tm') + K.t(66, 62, `${t.g} N por kg`, 's') + K.t(66, 86, `${t.m} kg`, 'b tg');
      s += K.r(DN.x, DN.y0 - 12, DN.w, DN.h + 24, 'fc', 6) + K.t(DN.x + DN.w / 2, 16, 'N', 's tm');
      for (let n = 0; n <= DN.max; n += 5) s += K.l(DN.x, dnY(n), DN.x + (n % 10 ? 6 : 10), dnY(n), 'lm') + (n % 10 ? '' : K.t(DN.x - 5, dnY(n) + 4, n, 's tm', 'end'));
      s += resorte(K, DN.x + DN.w / 2 + 4, DN.y0 - 8, yi, 9, 6) + K.r(DN.x + 12, yi - 2, DN.w - 12, 4, 'fF', 1) + K.l(DN.x + DN.w / 2 + 4, yi, DN.x + DN.w / 2 + 4, DN.y0 + DN.h + 16, 'lm');
      s += K.r(DN.x + DN.w / 2 - 10, DN.y0 + DN.h + 16, 28, 14, f > 0 ? 'fk' : 'fn', 3) + K.l(DN.x + DN.w + 2, dnY(x), 224, dnY(x), 'lg d');
      if (f >= 1) s += sello(K, 292, dnY(x) + 4, 60, x === w, `${x} N`);
      return s;
    },
    falla: (t, x) => (x === t.m ? 'Esa es la masa, en kilogramos. El dinamómetro mide la fuerza con que el lugar jala al objeto, en newtons.'
      : x === t.m * 10 && t.g !== 10 ? `Eso pesaría en la Tierra. En ${t.l} cada kilogramo es jalado con ${t.g} N.` : 'El indicador no llegó a tu marca: el peso es la masa por lo que jala ese lugar a cada kilogramo.'),
    cuenta: t => `$${t.m} \\cdot ${t.g} = ${r2(t.m * t.g)}$ N`,
  });

  // ══ icf-cn-medir-3 · Gráficas de dos ejes ══

  const lee = (pts, x) => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0] + 1e-9) { const [a, b] = [pts[i - 1], pts[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return pts[pts.length - 1][1]; };
  const linea = (K, g, pts, cls) => K.pl(pts.map(([x, y]) => [g.X(x), g.Y(y)]), cls);

  // Dos lecturas encadenadas: del día a la altura de A, y de esa altura al día de B.
  const CL = p => PL(44, 186, 272, 150, p.xm, p.ym);
  const clSol = p => { const y = lee(p.A, p.dia); for (let x = 0; x <= p.xm; x++) if (casi(lee(p.B, x), y)) return x; return 0; };
  XG.tacto('medir-cruce-lineas', {
    guia: [['drag', 'Arrastra la bandera por el eje de abajo hasta el día que responde.', AR]],
    pie: 'Arrastra la bandera por el eje de abajo.', alto: () => 222,
    ini: () => ({ x: 0 }),
    asas: p => { const g = CL(p); return [{ k: 'x', min: 0, max: p.xm, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [g.X(v.x), g.y0], de: x => g.dx(x) }]; },
    ok: (v, p) => v.x === clSol(p),
    sol: p => ({ x: clSol(p) }), texto: p => `el día ${clSol(p)}`,
    dib(v, K, p, f) {
      const g = CL(p), ya = lee(p.A, p.dia), yb = lee(p.B, v.x);
      let s = rejilla(K, g, p.sx, p.sy, { ex: p.ex, ey: p.ey }) + linea(K, g, p.A, 'la gr') + linea(K, g, p.B, 'lg gr d')
        + K.t(g.X(p.A[p.A.length - 1][0]) - 4, g.Y(p.A[p.A.length - 1][1]) + 16, 'A', 'b ta', 'end') + K.t(g.X(p.B[p.B.length - 1][0]) - 12, g.Y(p.B[p.B.length - 1][1]) - 4, 'B', 'b tg', 'end');
      s += K.l(g.X(v.x), g.y0, g.X(v.x), g.Y(yb), 'lm d') + K.c(g.X(v.x), g.Y(yb), 4.5, 'fG');
      return s + K.f(f, K.l(g.X(p.dia), g.y0, g.X(p.dia), g.Y(ya), 'lo d') + K.l(g.x0, g.Y(ya), g.x0 + g.w, g.Y(ya), 'lo d') + K.c(g.X(p.dia), g.Y(ya), 4.5, 'fo') + K.t(g.x0 + 6, g.Y(ya) - 6, `${r2(ya)} ${p.ey}`, 's tg', 'start'));
    },
    aviso: (v, p) => (v.x === p.dia ? `Ese es el día en que se leyó la A. Con la altura de la A ese día, busca dónde la línea B llega a esa misma altura.`
      : `El día ${r2(v.x)} la B medía ${r2(lee(p.B, v.x))} ${p.ey}, y la A no medía eso el día ${p.dia}. Sube desde el día hasta la A, mira a la izquierda y con esa altura busca la B.`),
    bien: (v, p) => `El día ${p.dia} la A medía ${r2(lee(p.A, p.dia))} ${p.ey}; la B llega a esa altura el día ${clSol(p)}.`,
    lee: (v, p) => (v.x === clSol(p) ? `A(${p.dia}) $= ${r2(lee(p.A, p.dia))}$; B(${clSol(p)}) $= ${r2(lee(p.B, clSol(p)))}$` : ''),
  });

  // Un punto corrido: la gráfica salió de la tabla, pero una fila quedó con los dos números cambiados de eje.
  const PCO = p => PL(134, 186, 190, 160, p.xm, p.ym);
  const pcoIni = p => Object.fromEntries(p.tabla.flatMap(([x, y], i) => [[`x${i}`, i === p.malo ? p.puesto[0] : x], [`y${i}`, i === p.malo ? p.puesto[1] : y]]));
  const pcoOk = (v, p, i) => v[`x${i}`] === p.tabla[i][0] && v[`y${i}`] === p.tabla[i][1];
  XG.tacto('medir-punto-corrido', {
    guia: [['drag', 'Compara cada fila de la tabla con su punto y arrastra a su lugar el que quedó mal.', AR]],
    pie: 'Arrastra el punto que no coincide con la tabla.', alto: () => 222,
    ini: p => pcoIni(p),
    asas: p => { const g = PCO(p); return p.tabla.map((_, i) => ({ k: [`x${i}`, `y${i}`], min: 0, max: [p.xm, p.ym], paso: 1, cara: XG.asa.punto, en: v => [g.X(v[`x${i}`]), g.Y(v[`y${i}`])], de: (x, y) => [g.dx(x), g.dy(y)] })); },
    ok: (v, p) => p.tabla.every((_, i) => pcoOk(v, p, i)),
    sol: p => Object.fromEntries(p.tabla.flatMap(([x, y], i) => [[`x${i}`, x], [`y${i}`, y]])), texto: p => `el punto (${p.puesto.join(', ')}) va en (${p.tabla[p.malo].join(', ')})`,
    dib(v, K, p, f) {
      const g = PCO(p);
      let s = K.r(8, 30, 96, 26 + p.tabla.length * 24, 'fc', 6) + K.t(32, 47, p.ex, 's tm') + K.t(80, 47, p.ey, 's tm') + K.l(56, 34, 56, 52 + p.tabla.length * 24, 'lm') + K.l(12, 54, 100, 54, 'lm');
      p.tabla.forEach(([x, y], i) => { s += K.t(32, 73 + i * 24, x, 's') + K.t(80, 73 + i * 24, y, 's'); });
      s += rejilla(K, g, 1, 1, { ex: p.ex, ey: p.ey });
      return s + K.f(f, linea(K, g, p.tabla, 'lo d') + p.tabla.map((q, i) => K.c(g.X(q[0]), g.Y(q[1]), 5, pcoOk(v, p, i) ? 'fo' : 'fF')).join(''));
    },
    aviso: (v, p) => (!pcoOk(v, p, p.malo) && p.tabla.every((_, i) => i === p.malo || pcoOk(v, p, i)) ? 'Revisa fila por fila: el primer número se cuenta a lo largo del eje de abajo y el segundo, hacia arriba. Una fila quedó al revés.'
      : 'Moviste un punto que estaba bien: solo uno no coincidía con su fila de la tabla.'),
    bien: (v, p) => `La fila (${p.tabla[p.malo].join(', ')}) estaba puesta como (${p.puesto.join(', ')}): primero va ${p.ex}, a lo largo, y después ${p.ey}, hacia arriba.`,
  });

  // Barras con escala: se lee una barra que queda entre dos líneas y se construye otra a partir de ella.
  const LB = { y0: 194, h: 156 };
  const lbY = (p, v) => LB.y0 - v / p.hi * LB.h;
  XG.tacto('medir-lluvia-barras', {
    guia: [['drag', 'Sube la barra del segundo mes hasta lo que llovió.', AR]],
    pie: 'Sube la barra que falta.', alto: () => 224,
    ini: () => ({ b: 0 }),
    asas: p => [{ k: 'b', min: 0, max: p.hi, paso: p.paso, cara: XG.asa.v, en: v => [236, lbY(p, v.b)], de: (x, y) => (LB.y0 - y) / LB.h * p.hi }],
    ok: (v, p) => v.b === p.uno + p.mas,
    sol: p => ({ b: p.uno + p.mas }), texto: p => `${p.uno + p.mas} mm`,
    dib(v, K, p, f) {
      let s = K.t(40, 22, 'lluvia (mm)', 's tm', 'start');
      for (let y = 0; y <= p.hi + 1e-9; y += p.st) s += K.l(56, lbY(p, y), 310, lbY(p, y), y ? 'lr' : 'lm') + K.t(50, lbY(p, y) + 4, y, 's tm', 'end');
      s += K.r(108, lbY(p, p.uno), 48, LB.y0 - lbY(p, p.uno), 'fa', 2) + K.r(212, lbY(p, v.b), 48, LB.y0 - lbY(p, v.b), 'fg', 2) + K.t(132, 212, p.rot[0], 's tm') + K.t(236, 212, p.rot[1], 's tm');
      return s + K.f(f, K.t(132, lbY(p, p.uno) - 6, p.uno, 's tg') + K.l(156, lbY(p, p.uno), 290, lbY(p, p.uno), 'lo d') + K.cota(290, lbY(p, p.uno), 290, lbY(p, v.b), `${v.b >= p.uno ? '+' : '−'}${r2(Math.abs(v.b - p.uno))}`, 's tg'));
    },
    aviso: (v, p) => (v.b === p.mas ? `Esa barra dice que llovió ${p.mas} mm en total; el enunciado dice ${p.mas} más que el primer mes.`
      : `Tu barra marca ${r2(v.b)} mm. Lee con cuidado la primera: queda entre dos líneas, y cada línea vale ${p.st}.`),
    bien: (v, p) => `${p.rot[0]} queda a un cuarto del camino entre ${Math.floor(p.uno / p.st) * p.st} y ${Math.floor(p.uno / p.st) * p.st + p.st}: ${p.uno} mm. Con ${p.mas} más: ${p.uno + p.mas} mm.`,
    lee: (v, p) => (v.b === p.uno + p.mas ? `$${p.uno} + ${p.mas} = ${p.uno + p.mas}$ mm` : ''),
  });

  // La historia del tanque: se dibuja la gráfica de lo que pasará (se llena, espera, se vacía) y el tanque la sigue.
  const TH = p => PL(124, 186, 196, 150, p.xm, p.ym);
  const thPts = (v, p) => [[0, 0], ...p.t.map((x, i) => [x, v[`y${i}`]])];
  const thSol = p => { const a = p.llena * p.t[0]; return { y0: a, y1: a, y2: Math.max(0, a - p.saca * (p.t[2] - p.t[1])) }; };
  XG.ensayo('medir-tanque-historia', {
    guia: [['drag', 'Arrastra los tres puntos para dibujar la historia del tanque y toca ▶: el tanque la sigue.', AR]],
    pie: 'Dibuja la gráfica de los litros del tanque y lánzala.', alto: () => 232, ms: 3000,
    lanza: () => [52, 208],
    ini: () => ({ y0: 0, y1: 0, y2: 0 }),
    asas: p => { const g = TH(p); return p.t.map((x, i) => ({ k: `y${i}`, min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(x), g.Y(v[`y${i}`])], de: (px, py) => g.dy(py) })); },
    logra: (v, p) => { const s = thSol(p); return v.y0 === s.y0 && v.y1 === s.y1 && v.y2 === s.y2; },
    resultado: (v, p) => { const s = thSol(p); return v.y0 !== s.y0 ? `Con la llave abierta ${p.t[0]} min a ${p.llena} L por minuto, el tanque no queda en ${r2(v.y0)} L.` : v.y1 !== v.y0 ? 'Con todo cerrado el nivel no cambia: ese tramo debe quedar horizontal.'
      : v.y2 !== s.y2 ? `El desagüe saca ${p.saca} L cada minuto durante ${p.t[2] - p.t[1]} min: tu línea no baja eso.` : 'El tanque hizo lo que dice tu línea: se llenó, esperó y se vació.'; },
    sol: p => thSol(p), texto: p => { const s = thSol(p); return `${s.y0} L, ${s.y1} L y ${s.y2} L`; },
    aviso: () => 'En cada tramo, lo que cambia el nivel es litros por minuto multiplicado por los minutos que dura. Sube al llenar, queda horizontal con todo cerrado y baja al vaciar.',
    bien: (v, p) => `${p.llena} · ${p.t[0]} = ${p.llena * p.t[0]} L; con todo cerrado sigue igual; y ${p.saca} · ${p.t[2] - p.t[1]} = ${p.saca * (p.t[2] - p.t[1])} L menos: queda en ${thSol(p).y2}.`,
    dib(v, K, p, t, mem) {
      const g = TH(p), pts = thPts(v, p), ahora = p.t[2] * t, lvl = t > 0 ? lee(pts, ahora) : 0, hh = 110 * tope(lvl / p.ym, 0, 1);
      let s = rejilla(K, g, 1, p.paso * 2, { ex: 'minutos', ey: 'litros' });
      mem.rastros.forEach(q => { s += linea(K, g, thPts(q.v, p), 'lm rastro'); });
      s += linea(K, g, pts, 'la gr') + K.r(18, 170 - hh, 68, hh, 'fA sn', 0) + K.l(18, 54, 18, 170, 'lm') + K.l(86, 54, 86, 170, 'lm') + K.l(18, 170, 86, 170, 'lm') + K.t(52, 44, 'tanque', 's tm');
      if (t > 0) s += K.c(g.X(ahora), g.Y(lvl), 5.5, 'fG') + K.t(52, 188, `min ${r2(Math.round(ahora * 10) / 10)}`, 's tm');
      return s;
    },
  });

  // El doble de rápido: con un punto de la línea de A se saca su rapidez, y se traza la línea de B.
  const GD = p => PL(46, 190, 176, 156, p.xm, p.ym);
  const gdVa = p => p.a[1] / p.a[0];
  XG.ensayo('medir-globo-doble', {
    guia: [['drag', 'Arrastra el final de la línea del globo B y toca ▶: los dos globos suben.', AR]],
    pie: 'Traza la línea del globo B y lanza los globos.', alto: () => 236, ms: 2600, vive: true,
    lanza: () => [288, 214],
    ini: () => ({ e: 0 }),
    asas: p => { const g = GD(p); return [{ k: 'e', min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(p.x), g.Y(v.e)], de: (x, y) => g.dy(y) }]; },
    logra: (v, p) => casi(v.e / p.x, p.veces * gdVa(p)),
    resultado: (v, p) => `Tu globo B subió ${r2(v.e / p.x / gdVa(p))} veces tan rápido como el A, y debía ser ${p.veces} veces.`.replace(/, y debía ser (\d+) veces\.$/, (m, k) => (casi(v.e / p.x, p.veces * gdVa(p)) ? ': justo lo pedido.' : m)),
    sol: p => ({ e: p.veces * gdVa(p) * p.x }), texto: p => `${p.veces * gdVa(p) * p.x} m en el minuto ${p.x}`,
    aviso: (v, p) => `La rapidez es lo que sube dividido entre lo que avanza. Sácala para el globo A con su punto; el B debe subir ${p.veces} veces eso en cada minuto.`,
    bien: (v, p) => `A sube ${p.a[1]} ÷ ${p.a[0]} = ${gdVa(p)} m por minuto; B, ${p.veces * gdVa(p)}. En ${p.x} min: ${p.veces * gdVa(p)} · ${p.x} = ${p.veces * gdVa(p) * p.x} m.`,
    lee: (v, p) => `$${r2(v.e)} \\div ${p.x} = ${r2(v.e / p.x)}$ m por minuto`,
    dib(v, K, p, t, mem) {
      const g = GD(p), fin = x => Math.min(p.xm, x), mece = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 1.8) * 2, min = p.xm * t;
      let s = rejilla(K, g, 1, p.ym / 4, { ex: 'min', ey: 'm' });
      mem.rastros.forEach(q => { s += K.l(g.X(0), g.Y(0), g.X(p.x), g.Y(q.v.e), 'lm rastro'); });
      s += K.l(g.X(0), g.Y(0), g.X(fin(p.ym / gdVa(p))), g.Y(Math.min(p.ym, gdVa(p) * p.xm)), 'lg gr d') + K.c(g.X(p.a[0]), g.Y(p.a[1]), 4.5, 'fG') + K.t(g.X(p.a[0]) + 8, g.Y(p.a[1]) + 14, 'A', 'b tg', 'start');
      s += K.l(g.X(0), g.Y(0), g.X(p.x), g.Y(v.e), 'la gr') + K.t(g.X(p.x) + 16, g.Y(v.e) + 4, 'B', 'b ta', 'start');
      s += K.l(244, 190, 332, 190, 'lm') + K.l(250, 34, 250, 190, 'lr');
      [['A', 270, gdVa(p), 'fG'], ['B', 310, v.e / p.x, 'fA']].forEach(([n, x, vel, c]) => {
        const y = g.Y(tope(vel * min, 0, p.ym)) - 14;
        s += K.l(x, y + 12, x, y + 22, 'lm') + `<ellipse class="xf ${c}" cx="${K.n(x + mece)}" cy="${K.n(y)}" rx="11" ry="13"/>` + K.t(x + mece, y + 4, n, 's');
      });
      if (t > 0) s += K.t(238, 24, `min ${r2(Math.round(min * 10) / 10)}`, 's tm', 'start');
      return s;
    },
  });

  // El río que sube parejo: con dos medidas se saca la rapidez y se predice a qué hora llegará al tope.
  const RA = p => PL(46, 188, 272, 150, p.h1, p.ym, p.h0);
  const raM = p => (p.b[1] - p.a[1]) / (p.b[0] - p.a[0]);
  const raLvl = (p, h) => p.a[1] + raM(p) * (h - p.a[0]);
  const raSol = p => Math.round((p.b[0] + (p.tope - p.b[1]) / raM(p)) * 2) / 2;
  XG.tacto('medir-rio-alarma', {
    guia: [['drag', 'Arrastra el reloj por el eje de abajo hasta la hora en que el río llegará al tope.', AR]],
    pie: 'Arrastra el reloj por el eje de las horas.', alto: () => 224, ms: 1600,
    ini: p => ({ h: p.h0 }),
    asas: p => { const g = RA(p); return [{ k: 'h', min: p.h0, max: p.h1, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [g.X(v.h), g.y0], de: x => g.dx(x) }]; },
    ok: (v, p) => casi(v.h, raSol(p)),
    sol: p => ({ h: raSol(p) }), texto: p => `a las ${raSol(p)} horas`,
    dib(v, K, p, f) {
      const g = RA(p), hf = p.a[0] + (p.h1 - p.a[0]) * f, lv = raLvl(p, v.h);
      let s = rejilla(K, g, 2, 1, { ex: 'hora del día', ey: 'nivel (m)' }) + K.l(g.x0, g.Y(p.tope), g.x0 + g.w, g.Y(p.tope), 'lf d') + K.t(g.x0 + g.w, g.Y(p.tope) - 6, `se cierra el puente: ${p.tope} m`, 's tm', 'end');
      s += K.c(g.X(p.a[0]), g.Y(p.a[1]), 4.5, 'fG') + K.c(g.X(p.b[0]), g.Y(p.b[1]), 4.5, 'fG') + K.l(g.X(v.h), g.y0, g.X(v.h), g.y0 - g.h, 'lm d');
      if (f > 0) s += K.l(g.X(p.a[0]), g.Y(p.a[1]), g.X(hf), g.Y(Math.min(p.ym, raLvl(p, hf))), 'la gr');
      return s + K.f(f >= 1 ? 1 : 0, K.c(g.X(v.h), g.Y(tope(lv, 0, p.ym)), 5, casi(v.h, raSol(p)) ? 'fo' : 'fF') + K.t(g.X(v.h) + (v.h > 12 ? -8 : 8), g.Y(tope(lv, 0, p.ym)) + 16, `${r2(lv)} m`, 's tg', v.h > 12 ? 'end' : 'start'));
    },
    aviso: (v, p) => `A esa hora el río iría en ${r2(raLvl(p, v.h))} m. Mira cuánto subió entre las dos medidas, repártelo entre esas horas y cuenta cuántas subidas le faltan.`,
    bien: (v, p) => `Sube ${r2(p.b[1] - p.a[1])} m en ${p.b[0] - p.a[0]} horas: ${r2(raM(p))} m por hora. Le faltan ${r2(p.tope - p.b[1])} m: ${r2((p.tope - p.b[1]) / raM(p))} horas después de las ${p.b[0]}.`,
    lee: (v, p) => (casi(v.h, raSol(p)) ? `$${r2(p.tope - p.b[1])} \\div ${r2(raM(p))} = ${r2((p.tope - p.b[1]) / raM(p))}$ horas` : ''),
  });

  // En movimiento: el dron sigue subiendo (o bajando) igual. Se pone la marca donde irá y, al soltar, vuela.
  const DR = PL(44, 186, 272, 160, 10, 50);
  const drM = t => (t.b[1] - t.a[1]) / (t.b[0] - t.a[0]);
  XG.suelta('medir-dron-sigue', {
    guia: [['drag', 'Sube la marca hasta donde irá el dron y suéltala: el dron vuela.', AR]],
    alto: 226, ms: 1900, pie: 'Sube la marca y suéltala.',
    asa: t => ({ min: 0, max: 50, paso: 2, ini: 0, cara: XG.asa.v, en: x => [DR.X(t.x), DR.Y(x)], de: (px, py) => DR.dy(py) }),
    meta: t => r2(t.b[1] + drM(t) * (t.x - t.b[0])),
    dib(t, x, K, p, f) {
      const xf = t.a[0] + (t.x - t.a[0]) * f, yf = t.a[1] + drM(t) * (xf - t.a[0]), meta = r2(t.b[1] + drM(t) * (t.x - t.b[0]));
      let s = rejilla(K, DR, 2, 10, { ex: 'segundos', ey: 'altura (m)' }) + K.c(DR.X(t.a[0]), DR.Y(t.a[1]), 4.5, 'fG') + K.c(DR.X(t.b[0]), DR.Y(t.b[1]), 4.5, 'fG')
        + K.l(DR.X(t.x), DR.y0, DR.X(t.x), DR.y0 - DR.h, 'lm d') + K.l(DR.X(t.x) - 12, DR.Y(x), DR.X(t.x) + 12, DR.Y(x), 'lg gr');
      if (f > 0) s += K.l(DR.X(t.a[0]), DR.Y(t.a[1]), DR.X(xf), DR.Y(yf), 'la gr') + K.r(DR.X(xf) - 9, DR.Y(yf) - 4, 18, 8, 'fk', 3) + K.l(DR.X(xf) - 13, DR.Y(yf) - 6, DR.X(xf) + 13, DR.Y(yf) - 6, 'lm');
      if (f >= 1) s += sello(K, tope(DR.X(t.x) - 46, 70, 280), tope(DR.Y(x) - 12, 30, 170), 56, x === meta, `${x} m`);
      return s;
    },
    falla: () => 'El dron no pasó por tu marca: halla cuánto cambia la altura en cada segundo (lo que sube entre lo que avanza) y sigue desde el último punto.',
    cuenta: t => `$\\dfrac{${r2(t.b[1] - t.a[1])}}{${t.b[0] - t.a[0]}} = ${r2(drM(t))}$ m por segundo; a los ${t.x} s: $${r2(t.b[1] + drM(t) * (t.x - t.b[0]))}$ m`,
  });

  // ══ icf-cn-medir-4 · Directa, inversa y al cuadrado ══

  // Las compras al mismo precio por kilo: los puntos de una relación directa tienen el mismo cociente. Uno se anotó mal.
  const DI = p => PL(46, 190, 272, 156, p.xm, p.ym);
  XG.tacto('medir-directa-recta', {
    guia: [['drag', 'Busca el punto que no tiene el mismo precio por kilo y arrástralo a su lugar.', AR]],
    pie: 'Arrastra el punto que rompe la relación directa.', alto: () => 226,
    ini: p => Object.fromEntries(p.xs.map((x, i) => [`y${i}`, i === p.malo ? p.puesto : p.k * x])),
    asas: p => { const g = DI(p); return p.xs.map((x, i) => ({ k: `y${i}`, min: 0, max: p.ym, paso: 1, cara: XG.asa.v, en: v => [g.X(x), g.Y(v[`y${i}`])], de: (px, py) => g.dy(py) })); },
    ok: (v, p) => p.xs.every((x, i) => casi(v[`y${i}`], p.k * x)),
    sol: p => Object.fromEntries(p.xs.map((x, i) => [`y${i}`, p.k * x])), texto: p => `${p.xs[p.malo]} kilos cuestan ${p.k * p.xs[p.malo]} mil`,
    dib(v, K, p, f) {
      const g = DI(p);
      let s = rejilla(K, g, 2, 5, { ex: p.ex, ey: p.ey });
      s += K.f(f, K.l(g.X(0), g.Y(0), g.X(p.xm), g.Y(p.k * p.xm), 'lo d') + p.xs.map((x, i) => K.t(g.X(x) + 14, g.Y(v[`y${i}`]) + 18, `${r2(v[`y${i}`])} ÷ ${x} = ${r2(v[`y${i}`] / x)}`, 's tg', x > 6 ? 'end' : 'start')).join(''));
      return s + p.xs.map((x, i) => K.c(g.X(x), g.Y(v[`y${i}`]), 4, 'fG')).join('');
    },
    aviso: (v, p) => (!casi(v[`y${p.malo}`], p.k * p.xs[p.malo]) && p.xs.every((x, i) => i === p.malo || casi(v[`y${i}`], p.k * x)) ? 'Divide el precio entre los kilos en cada punto: en una relación directa ese cociente es siempre el mismo. Un punto no lo cumple.'
      : 'Moviste un punto que estaba bien: solo una compra se había anotado mal.'),
    bien: (v, p) => `En todos, precio ÷ kilos = ${p.k} mil por kilo: ${p.xs[p.malo]} kilos cuestan ${p.k * p.xs[p.malo]} mil, no ${p.puesto}. Los puntos quedan en una recta que sale del cero.`,
  });

  // El resorte trabado: lo que se estira es directamente proporcional a las pesas. Se cuelgan y, al comprobar, se suelta.
  const RS = { x: 206, y: 34, u: 4, hp: 10 };
  const rsUna = p => p.e1 / p.n1;
  XG.tacto('medir-resorte-pesas', {
    guia: [['drag', 'Arrastra hacia abajo para colgar pesas del resorte; al comprobar, el resorte se suelta.', AR]],
    pie: 'Cuelga pesas del resorte trabado.', alto: () => 246, vive: true, ms: 1700,
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, inv: true, cara: XG.asa.v, en: v => [262, 78 + v.n * 12], de: (x, y) => (y - 78) / 12 }],
    ok: (v, p) => casi(v.n * rsUna(p), p.meta),
    sol: p => ({ n: p.meta / rsUna(p) }), texto: p => `${p.meta / rsUna(p)} pesas`,
    dib(v, K, p, f, mem) {
      const n = Math.round(v.n), e = 1 - Math.pow(1 - f, 2), ext = n * rsUna(p) * e, yb = RS.y + 26 + ext * RS.u, mece = f ? 0 : Math.sin((mem.reloj || 0) * 2.2) * 1.2;
      // A la izquierda, lo que se sabe: el mismo resorte con sus pesas de muestra.
      let s = K.l(22, 30, 110, 30, 'lm gr') + resorte(K, 50, 30, 56 + p.e1 * RS.u, 9, 7) + K.cota(86, 56, 86, 56 + p.e1 * RS.u, `${p.e1} cm`, 's tm') + K.l(64, 56, 92, 56, 'lr');
      for (let i = 0; i < p.n1; i++) s += K.r(40, 58 + p.e1 * RS.u + i * RS.hp, 20, RS.hp - 2, 'fg', 2);
      s += K.t(22, 20, `con ${p.n1} pesas`, 's tm', 'start');
      // A la derecha, el resorte trabado con su regla en centímetros (el cero, donde cuelga sin pesas).
      s += K.l(170, 30, 300, 30, 'lm gr') + K.l(176, RS.y + 26, 176, RS.y + 26 + 24 * RS.u, 'lm');
      for (let c = 0; c <= 24; c += 3) s += K.l(170, RS.y + 26 + c * RS.u, 176, RS.y + 26 + c * RS.u, 'lm') + (c % 6 ? '' : K.t(166, RS.y + 30 + c * RS.u, c, 's tm', 'end'));
      s += K.t(160, 240, 'cm', 's tm', 'end') + K.l(176, RS.y + 26 + p.meta * RS.u, 236, RS.y + 26 + p.meta * RS.u, 'lf d') + K.t(240, RS.y + 30 + p.meta * RS.u, 'meta', 's tm', 'start');
      s += resorte(K, RS.x, 30, yb, 9, 7) + K.l(180, yb, RS.x, yb, 'la') + (f ? '' : K.r(RS.x - 16, RS.y + 16, 32, 5, 'fk', 2));
      for (let i = 0; i < n; i++) s += K.r(RS.x - 10 + mece, yb + 2 + i * RS.hp, 20, RS.hp - 2, 'fg', 2);
      return s + K.f(f >= 1 ? 1 : 0, K.t(300, 60, `${r2(n * rsUna(p))} cm`, 's tg', 'end'));
    },
    aviso: (v, p) => `Con ${Math.round(v.n)} ${Math.round(v.n) === 1 ? 'pesa' : 'pesas'} el resorte se estiró ${r2(v.n * rsUna(p))} cm. Cada pesa lo estira lo mismo: halla primero cuánto estira una sola.`,
    bien: (v, p) => `Una pesa estira ${p.e1} ÷ ${p.n1} = ${rsUna(p)} cm; para ${p.meta} cm hacen falta ${p.meta} ÷ ${rsUna(p)} = ${p.meta / rsUna(p)} pesas.`,
    lee: (v, p) => `$${Math.round(v.n)} \\cdot ${rsUna(p)} = ${r2(v.n * rsUna(p))}$ cm`,
  });

  // Las llaves de la piscina: el trabajo total (llaves por horas) no cambia. Se abren llaves y el agua corre con su reloj.
  const LL = { x: 40, y0: 196, w: 196, h: 84 };
  const llHoras = (v, p) => p.n1 * p.h1 / Math.max(1, v.n);
  XG.ensayo('medir-llaves-piscina', {
    guia: [['drag', 'Arrastra la ficha para abrir más o menos llaves y toca ▶: el agua corre y el reloj cuenta.', AR]],
    pie: 'Abre las llaves que hacen falta y deja correr el agua.', alto: () => 226, ms: 2800,
    lanza: () => [296, 150],
    ini: () => ({ n: 1 }),
    asas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [30 + (v.n - 1) * 24, 70], de: x => (x - 30) / 24 + 1 }],
    logra: (v, p) => v.n * p.meta === p.n1 * p.h1,
    resultado: (v, p) => (llHoras(v, p) > p.reloj ? `Con ${r2(v.n)} ${v.n === 1 ? 'llave' : 'llaves'}, a las ${p.reloj} horas la piscina todavía no se llena.` : `Con ${r2(v.n)} llaves la piscina se llenó en ${r2(llHoras(v, p))} horas.`),
    sol: p => ({ n: p.n1 * p.h1 / p.meta }), texto: p => `${p.n1 * p.h1 / p.meta} llaves`,
    aviso: (v, p) => `El trabajo total no cambia: ${p.n1} llaves por ${p.h1} horas. Con más llaves se tarda menos, en la misma proporción: reparte ese total entre las horas de hoy.`,
    bien: (v, p) => `El trabajo es ${p.n1} · ${p.h1} = ${p.n1 * p.h1} horas de una llave; en ${p.meta} horas: ${p.n1 * p.h1} ÷ ${p.meta} = ${p.n1 * p.h1 / p.meta} llaves.`,
    lee: (v, p) => `$${Math.round(v.n)} \\cdot ${r2(llHoras(v, p))} = ${p.n1 * p.h1}$`,
    dib(v, K, p, t, mem) {
      const n = Math.round(v.n), hora = p.reloj * t, lleno = tope(hora / llHoras(v, p), 0, 1);
      let s = K.l(18, 34, 306, 34, 'lm gr') + K.t(18, 22, `${p.n1} llaves: ${p.h1} horas · hoy: ${p.meta} horas`, 's tm', 'start');
      for (let i = 0; i < p.max; i++) { const x = 30 + i * 24, on = i < n; s += K.r(x - 4, 34, 8, 12, on ? 'fA' : 'fn', 2) + K.r(x - 8, 44, 16, 5, on ? 'fA' : 'fn', 2) + (on && t > 0 && lleno < 1 ? K.l(x, 50, x, LL.y0 - LL.h * lleno, 'la') : ''); }
      mem.rastros.forEach(q => { s += K.c(30 + (q.v.n - 1) * 24, 90, 3, 'fM rastro'); });
      s += K.r(LL.x, LL.y0 - LL.h * lleno, LL.w, LL.h * lleno, 'fA sn', 0) + K.l(LL.x, LL.y0 - LL.h - 4, LL.x, LL.y0, 'lm') + K.l(LL.x + LL.w, LL.y0 - LL.h - 4, LL.x + LL.w, LL.y0, 'lm') + K.l(LL.x, LL.y0, LL.x + LL.w, LL.y0, 'lm') + K.t(LL.x + LL.w / 2, 216, 'piscina', 's tm');
      s += K.r(256, 176, 76, 26, 'fz', 6) + K.t(294, 194, t > 0 ? `${r2(Math.round(Math.min(hora, llHoras(v, p)) * 10) / 10)} h` : '0 h', 's tc');
      return s;
    },
  });

  // La curva inversa: con un caso conocido (pintores, días) se ponen los demás puntos de la misma obra.
  const CI = p => PL(46, 190, 272, 156, p.xm, p.ym);
  XG.tacto('medir-curva-inversa', {
    guia: [['drag', 'Sube cada punto hasta los días que tardaría ese número de pintores.', AR]],
    pie: 'Sube los tres puntos.', alto: () => 226,
    ini: p => Object.fromEntries(p.xs.map((_, i) => [`y${i}`, 0])),
    asas: p => { const g = CI(p); return p.xs.map((x, i) => ({ k: `y${i}`, min: 0, max: p.ym, paso: 1, cara: XG.asa.v, en: v => [g.X(x), g.Y(v[`y${i}`])], de: (px, py) => g.dy(py) })); },
    ok: (v, p) => p.xs.every((x, i) => v[`y${i}`] * x === p.x0 * p.y0),
    sol: p => Object.fromEntries(p.xs.map((x, i) => [`y${i}`, p.x0 * p.y0 / x])), texto: p => p.xs.map(x => `${x} pintores: ${p.x0 * p.y0 / x} días`).join('; '),
    dib(v, K, p, f) {
      const g = CI(p), T = p.x0 * p.y0, curva = [];
      for (let x = T / p.ym; x <= p.xm + 1e-9; x += 0.25) curva.push([g.X(x), g.Y(T / x)]);
      let s = rejilla(K, g, 2, 2, { ex: 'pintores', ey: 'días' }) + K.c(g.X(p.x0), g.Y(p.y0), 5, 'fG') + K.t(g.X(p.x0) + 9, g.Y(p.y0) + 4, `${p.x0} pintores, ${p.y0} días`, 's tg', 'start');
      s += K.f(f, K.pl(curva, 'lo d') + p.xs.map((x, i) => K.t(g.X(x), g.Y(v[`y${i}`]) - 20, `${x} · ${r2(v[`y${i}`])} = ${r2(x * v[`y${i}`])}`, 's tg', x >= p.xm ? 'end' : 'middle')).join(''));
      return s + p.xs.map((x, i) => K.l(g.X(x), g.y0, g.X(x), g.Y(v[`y${i}`]), 'lm d')).join('');
    },
    aviso: (v, p) => (p.xs.every((x, i) => v[`y${i}`] > p.y0) ? 'Con más pintores no se tarda más: la obra es la misma y se reparte entre más manos.'
      : v.y0 - v.y1 === v.y1 - v.y2 && v.y0 !== v.y1 ? 'Tus puntos bajan lo mismo cada vez, en línea recta. En la inversa, al duplicar los pintores los días quedan a la mitad.'
        : 'Multiplica pintores por días en cada punto: debe dar siempre el mismo trabajo total que el caso conocido.'),
    bien: (v, p) => `El trabajo total es ${p.x0} · ${p.y0} = ${p.x0 * p.y0} días de un pintor: ${p.xs.map(x => `${p.x0 * p.y0} ÷ ${x} = ${p.x0 * p.y0 / x}`).join(', ')}. La curva baja cada vez menos.`,
  });

  // El cuadrado y la pintura: el área crece con el cuadrado del lado. Se traza el cuadrado y el rodillo gasta los tarros.
  const PP = { x: 28, y: 204, u: 17 };
  const ppTarros = (v, p) => v.L * v.L / (p.lado * p.lado);
  XG.ensayo('medir-patio-pintura', {
    guia: [['drag', 'Arrastra la esquina para agrandar el cuadrado y toca ▶: el rodillo gasta los tarros.', AR]],
    pie: 'Traza el cuadrado y lanza el rodillo.', alto: () => 232, ms: 2600,
    lanza: () => [296, 206],
    ini: p => ({ L: p.lado }),
    asas: p => [{ k: 'L', min: 1, max: p.max, paso: 1, cara: XG.asa.xy, en: v => [PP.x + v.L * PP.u, PP.y - v.L * PP.u], de: (x, y) => ((x - PP.x) + (PP.y - y)) / (2 * PP.u) }],
    logra: (v, p) => casi(ppTarros(v, p), p.veces),
    resultado: (v, p) => (casi(ppTarros(v, p), p.veces) ? 'Se pintó todo el cuadrado y no sobró ni una gota.' : ppTarros(v, p) < p.veces ? `El cuadrado de ${r2(v.L)} m de lado gastó ${r2(ppTarros(v, p))} de los ${p.veces} tarros: sobró pintura.`
      : `La pintura se acabó antes: ese cuadrado necesita ${r2(ppTarros(v, p))} tarros.`),
    sol: p => ({ L: p.lado * Math.sqrt(p.veces) }), texto: p => `${p.lado * Math.sqrt(p.veces)} m de lado`,
    aviso: (v, p) => 'El área no crece igual que el lado: si el lado se duplica, caben cuatro cuadrados de los pequeños. Busca qué número, multiplicado por sí mismo, da los tarros que hay.',
    bien: (v, p) => `Con ${p.veces} tarros se pinta ${p.veces} veces el área: el lado se multiplica por ${Math.sqrt(p.veces)}, porque ${Math.sqrt(p.veces)} · ${Math.sqrt(p.veces)} = ${p.veces}. Lado: ${p.lado * Math.sqrt(p.veces)} m.`,
    lee: (v, p) => `$\\left(\\dfrac{${r2(v.L)}}{${p.lado}}\\right)^2 = ${r2(ppTarros(v, p))}$ tarros`,
    dib(v, K, p, t, mem) {
      const S = v.L * PP.u, pint = tope(p.veces / ppTarros(v, p), 0, 1) * t, gast = Math.min(p.veces, ppTarros(v, p)) * t;
      let s = '';
      mem.rastros.forEach(q => { s += K.r(PP.x, PP.y - q.v.L * PP.u, q.v.L * PP.u, q.v.L * PP.u, 'fn rastro', 0); });
      s += K.r(PP.x, PP.y - S, S, S, 'fc', 0) + K.r(PP.x, PP.y - S * pint, S, S * pint, 'fa sn', 0);
      for (let i = p.lado; i < v.L - 1e-9; i += p.lado) s += K.l(PP.x + i * PP.u, PP.y, PP.x + i * PP.u, PP.y - S, 'lr') + K.l(PP.x, PP.y - i * PP.u, PP.x + S, PP.y - i * PP.u, 'lr');
      s += K.r(PP.x, PP.y - p.lado * PP.u, p.lado * PP.u, p.lado * PP.u, 'fg', 0) + K.t(PP.x + S / 2, PP.y + 16, `${r2(v.L)} m`, 's tm');
      s += K.t(332, 22, `1 tarro pinta ${p.lado} m × ${p.lado} m`, 's tm', 'end');
      for (let i = 0; i < p.veces; i++) { const x = 250 + (i % 3) * 28, y = 40 + Math.floor(i / 3) * 34; s += K.r(x, y, 20, 26, i < gast - 0.01 ? 'fn' : 'fa', 3) + K.l(x + 3, y - 3, x + 17, y - 3, 'lm'); }
      return s;
    },
  });

  // El frenado: la distancia crece con el cuadrado de la rapidez. Se pone el cono donde quedará el carro y se ve frenar.
  const FR = { x: d => 28 + d * 4.7, y: 128 };
  const frD = p => p.d1 * Math.pow(p.v2 / p.v1, 2);
  XG.tacto('medir-frenado-cono', {
    guia: [['drag', 'Lleva el cono hasta donde quedará detenido el carro.', AR]],
    pie: 'Arrastra el cono por la vía.', alto: () => 208, ms: 2000,
    ini: () => ({ d: 0 }),
    asas: p => [{ k: 'd', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [FR.x(v.d), 164], de: x => (x - 28) / 4.7 }],
    ok: (v, p) => casi(v.d, frD(p)),
    sol: p => ({ d: frD(p) }), texto: p => `${frD(p)} m`,
    dib(v, K, p, f) {
      const e = 1 - Math.pow(1 - f, 2), X = FR.x(frD(p) * e);
      let s = K.r(10, 22, 150, 44, 'fc', 8) + K.t(20, 40, `a ${p.v1} km/h frena en ${p.d1} m`, 's', 'start') + K.t(20, 58, `hoy viene a ${p.v2} km/h`, 's tg', 'start');
      s += K.r(12, FR.y - 16, 316, 30, 'fz', 4) + K.l(FR.x(0), FR.y - 16, FR.x(0), FR.y + 14, 'lf gr') + K.t(FR.x(0), FR.y - 22, 'frena aquí', 's tm', 'start');
      for (let d = 0; d <= p.max; d += 5) s += K.l(FR.x(d), FR.y + 14, FR.x(d), FR.y + (d % 10 ? 18 : 21), 'lm') + (d % 10 ? '' : K.t(FR.x(d), FR.y + 34, d, 's tm'));
      s += K.t(326, FR.y + 50, 'metros', 's tm', 'end') + K.p([[FR.x(v.d) - 6, FR.y + 12], [FR.x(v.d), FR.y - 8], [FR.x(v.d) + 6, FR.y + 12]], 'fF');
      s += K.f(f, K.l(FR.x(p.d1), FR.y - 16, FR.x(p.d1), FR.y + 14, 'lo d') + K.t(FR.x(p.d1) + 4, FR.y - 22, `a ${p.v1}`, 's tm', 'start'));
      s += K.r(X - 26, FR.y - 9, 26, 11, 'fA', 4) + K.r(X - 20, FR.y - 15, 13, 7, 'fA', 3) + K.c(X - 20, FR.y + 4, 3.5, 'fk') + K.c(X - 6, FR.y + 4, 3.5, 'fk');
      return s + K.f(f >= 1 ? 1 : 0, K.t(tope(X, 60, 300), FR.y - 22, `paró a los ${r2(frD(p))} m`, 's tg', 'end'));
    },
    aviso: (v, p) => (casi(v.d, p.d1 * p.v2 / p.v1) ? 'La rapidez creció unas veces, pero la distancia no crece esas mismas veces: crece con el cuadrado.'
      : casi(v.d, p.d1) ? 'Con más rapidez no puede frenar en la misma distancia.' : 'El carro no paró en tu cono. Mira cuántas veces creció la rapidez y multiplica ese número por sí mismo.'),
    bien: (v, p) => `La rapidez se multiplicó por ${p.v2 / p.v1}; la distancia, por ${p.v2 / p.v1}² = ${Math.pow(p.v2 / p.v1, 2)}: ${Math.pow(p.v2 / p.v1, 2)} · ${p.d1} = ${frD(p)} m.`,
    lee: (v, p) => (casi(v.d, frD(p)) ? `$${Math.pow(p.v2 / p.v1, 2)} \\cdot ${p.d1} = ${frD(p)}$ m` : ''),
  });

  // En movimiento: tres casos (directa, inversa, al cuadrado). Se pone la marca y, al soltar, la barra crece hasta su valor.
  const RN = { y0: 190, u: 2.6 };
  const rnY = x => RN.y0 - x * RN.u;
  const rnMeta = t => r2(t.tipo === 'd' ? t.y1 / t.x1 * t.x2 : t.tipo === 'i' ? t.x1 * t.y1 / t.x2 : t.y1 * Math.pow(t.x2 / t.x1, 2));
  XG.suelta('medir-relacion-lanza', {
    guia: [['drag', 'Sube la marca hasta el valor que falta y suéltala: la barra crece.', AR]],
    alto: 222, ms: 1700, pie: 'Sube la marca y suéltala.',
    asa: () => ({ min: 0, max: 60, paso: 1, ini: 0, cara: XG.asa.v, en: x => [262, rnY(x)], de: (px, py) => (RN.y0 - py) / RN.u }),
    meta: t => rnMeta(t),
    dib(t, x, K, p, f) {
      const m = rnMeta(t);
      let s = K.l(40, RN.y0, 300, RN.y0, 'lm') + K.l(52, rnY(60), 52, RN.y0, 'lm');
      for (let y = 0; y <= 60; y += 10) s += K.l(48, rnY(y), 52, rnY(y), 'lm') + K.t(44, rnY(y) + 4, y, 's tm', 'end');
      s += K.t(40, 20, t.uy, 's tm', 'start') + K.r(92, rnY(t.y1), 46, t.y1 * RN.u, 'fg', 2) + K.t(115, rnY(t.y1) - 6, t.y1, 's') + K.t(115, 208, `${t.x1} ${t.ux}`, 's tm')
        + K.r(182, rnY(m * f), 46, m * f * RN.u, 'fa', 2) + K.t(205, 208, `${t.x2} ${t.ux}`, 's tm') + K.l(176, rnY(x), 250, rnY(x), 'lg gr');
      if (f >= 1) s += sello(K, 300, tope(rnY(x) - 16, 30, 180), 52, x === m, `${x}`);
      return s;
    },
    falla: (t, x) => (t.tipo === 'i' && x < t.y1 === t.x2 < t.x1 ? 'Es inversa: se reparte un trabajo fijo. Con menos manos se tarda más, no menos.'
      : t.tipo === 'c' && casi(x, t.y1 * t.x2 / t.x1) ? 'Creció con el cuadrado: las veces que creció el tiempo se multiplican por sí mismas.'
        : 'La barra no llegó a tu marca. Decide primero el tipo: ¿se mantiene el cociente, se mantiene el producto o crece con el cuadrado?'),
    cuenta: t => (t.tipo === 'd' ? `$\\dfrac{${t.y1}}{${t.x1}} \\cdot ${t.x2} = ${rnMeta(t)}$` : t.tipo === 'i' ? `$\\dfrac{${t.x1} \\cdot ${t.y1}}{${t.x2}} = ${rnMeta(t)}$` : `$${t.y1} \\cdot ${r2(t.x2 / t.x1)}^2 = ${rnMeta(t)}$`),
  });

  return { r2 };
})();
