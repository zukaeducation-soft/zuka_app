// Preicfes · Matemáticas · mundo icf-ma-finanzas: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Lección 1 (Interés simple y compuesto) vive en un banco de alcancías y frascos; lección 2 (Cuotas, IVA y descuentos), en la
// caja registradora: recibos que se imprimen, cintas de precio que se cortan, estantes de oferta. Nada dice la respuesta
// mientras se arma: la escena muestra lo que el estudiante construye y, al comprobar o al lanzar, lo que pasa de verdad.
const MAFIN = (() => {
  const r2 = x => Math.round(x * 100) / 100;
  // 1 234.5 con espacio de miles y signo menos de verdad (en el dibujo y en las notas).
  const N = x => { const v = r2(x), [e, d] = String(Math.abs(v)).split('.'); return (v < 0 ? '−' : '') + e.replace(/\B(?=(\d{3})+$)/g, ' ') + (d ? `.${d}` : ''); };
  const T = x => N(x).replace(/ /g, '\\,').replace('−', '-');   // en TeX
  const lim = x => Math.max(0, Math.min(1, x));
  const SUP = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');

  // El tablero de palancas (como el del taxímetro): un riel con su rótulo y el valor que armó el estudiante.
  const RA = 96, RW = 170;
  const enR = (mn, mx, x) => RA + (x - mn) / (mx - mn) * RW;
  const deR = (mn, mx, px) => mn + (px - RA) / RW * (mx - mn);
  const riel = (K, y, mn, mx, paso, et, val) => {
    let s = K.t(14, y + 4, et, 's tm', 'start') + K.l(RA, y, RA + RW, y, 'lm gr');
    const n = Math.round((mx - mn) / paso), cada = Math.max(1, Math.ceil(n / 18));
    for (let k = 0; k <= n; k += cada) s += K.l(enR(mn, mx, mn + k * paso), y - 3, enR(mn, mx, mn + k * paso), y + 3, 'lm');
    return s + K.t(RA + RW + 20, y + 4, val, 's ta', 'start');
  };
  const palanca = (k, y, mn, mx, paso) => ({ k, min: mn, max: mx, paso, teclaH: true, cara: XG.asa.h, en: v => [enR(mn, mx, v[k]), y], de: x => deR(mn, mx, x) });

  // Una alcancía: cuerpo redondo, oreja, patas, hocico y ranura. `lleno` (0 a 1) la llena de monedas desde abajo.
  const cerdo = (K, x, y, w, h, lleno, cls = 'fg') => {
    const hh = lim(lleno) * (h - 16);
    return K.r(x + 16, y + h - 5, 12, 12, 'fz', 3) + K.r(x + w - 28, y + h - 5, 12, 12, 'fz', 3)
      + K.p([[x + 22, y + 8], [x + 32, y - 9], [x + 42, y + 5]], 'fc')
      + K.r(x, y, w, h, 'fc', 26) + (hh > 1 ? K.r(x + 9, y + h - 8 - hh, w - 18, hh, cls, Math.min(16, hh / 2)) : '') + K.r(x, y, w, h, 'fn', 26)
      + K.r(x + w - 4, y + h * 0.36, 13, h * 0.28, 'fc', 6) + K.c(x + w + 4, y + h * 0.5, 1.6, 'fk') + K.c(x + w - 18, y + h * 0.3, 2.4, 'fk')
      + K.l(x + w / 2 - 14, y + 8, x + w / 2 + 14, y + 8, 'lm gr');
  };
  const moneda = (K, x, y, r = 6, cls = 'fG') => K.c(x, y, r, cls) + K.c(x, y, r * 0.55, 'fn');

  // ---------------------------------------------------------------------------------------------------- lección 1
  // 1 · ¿Sobre qué gana interés el año 3? Dos frascos con lo que hay después de dos años: capital, interés del año 1 y del
  // año 2. En cada uno se sube la llave hasta la parte que gana interés. Al comprobar aparece el interés del año 3.
  const BI = { B: 206, u: 0.5, w: 96, xs: { s: 28, c: 184 } };
  const capas = (p, k) => { const i = p.C * p.r / 100; return k === 's' ? [p.C, i, i] : [p.C, i, (p.C + i) * p.r / 100]; };
  const topes = (p, k) => { let y = BI.B; return capas(p, k).map(c => (y -= c * BI.u)); };
  const baseDe = (p, k, n) => capas(p, k).slice(0, n).reduce((a, b) => a + b, 0);
  XG.tacto('base-del-interes', {
    guia: [['drag', 'Sube o baja la llave de cada frasco hasta lo que gana interés el año 3.', { tile: '●', slot: 'ahí' }]],
    pie: 'Ajusta en cada frasco la llave hasta lo que gana interés.', alto: () => 250, ms: 1500,
    ini: () => ({ s: 2, c: 2 }),
    asas: p => ['s', 'c'].map(k => ({ k, min: 1, max: 3, paso: 1, cara: XG.asa.v, en: v => [BI.xs[k] + BI.w + 22, topes(p, k)[Math.round(v[k]) - 1]],
      de: (x, y) => { const t = topes(p, k); let m = 0; t.forEach((q, i) => { if (Math.abs(q - y) < Math.abs(t[m] - y)) m = i; }); return m + 1; } })),
    ok: v => v.s === 1 && v.c === 3, sol: () => ({ s: 1, c: 3 }),
    texto: p => `simple: solo el capital (${N(p.C)}); compuesta: todo lo que hay (${N(baseDe(p, 'c', 3))})`,
    dib(v, K, p, f) {
      let s = '';
      ['s', 'c'].forEach(k => {
        const vk = Math.round(v[k]), x = BI.xs[k], cs = capas(p, k), ts = topes(p, k), base = baseDe(p, k, vk), nuevo = base * p.r / 100, bien = k === 's' ? vk === 1 : vk === 3;
        s += K.t(x + BI.w / 2, 22, k === 's' ? 'simple' : 'compuesta', 'b') + K.r(x - 4, ts[2] - 40, BI.w + 8, BI.B - ts[2] + 44, 'fc', 10);
        cs.forEach((c, i) => {
          const y0 = i ? ts[i - 1] : BI.B;
          s += K.r(x, ts[i], BI.w, y0 - ts[i], i ? 'fg' : 'fa', 2) + K.t(x + BI.w / 2, (ts[i] + y0) / 2 + 4, i ? `año ${i}: +${N(c)}` : `capital ${N(c)}`, 's');
        });
        // La llave: una abrazadera desde el fondo hasta donde llega.
        const yk = ts[vk - 1], xk = x + BI.w + 12;
        s += K.l(xk, BI.B, xk, yk, 'la gr') + K.l(xk - 6, BI.B, xk, BI.B, 'la gr') + K.l(xk - 6, yk, xk, yk, 'la gr');
        if (f) {
          const h = nuevo * BI.u * lim(f * 1.4);
          s += K.r(x, ts[2] - h, BI.w, h, bien ? 'bien' : 'mal', 2) + K.f(f, K.t(x + BI.w / 2, ts[2] - h - 6, `año 3: +${N(nuevo)}`, bien ? 's to' : 's tf'));
        }
      });
      return s + K.l(14, BI.B, 326, BI.B, 'lm') + K.t(170, BI.B + 24, `${p.r} % anual · ya pasaron dos años`, 's tm');
    },
    aviso: (v, p) => (v.s !== 1 ? `En la simple el interés se saca siempre del capital: ${p.r} % de ${N(p.C)} = ${N(p.C * p.r / 100)}, aunque el frasco tenga más.`
      : `En la compuesta gana interés todo lo que hay: ${N(baseDe(p, 'c', 3))}, y el ${p.r} % de eso es ${N(baseDe(p, 'c', 3) * p.r / 100)}.`),
    bien: (v, p) => `Simple: ${p.r} % de ${N(p.C)} = ${N(p.C * p.r / 100)}, igual que siempre. Compuesta: ${p.r} % de ${N(baseDe(p, 'c', 3))} = ${N(baseDe(p, 'c', 3) * p.r / 100)}: el interés también gana interés.`,
    lee: (v, p) => `Simple: $${p.r / 100} \\cdot ${T(p.C)} = ${T(p.C * p.r / 100)}$ · compuesta: $${p.r / 100} \\cdot ${T(baseDe(p, 'c', 3))} = ${T(baseDe(p, 'c', 3) * p.r / 100)}$`,
  });

  // 2 · Tasa y tiempo en el mismo periodo. Una tira de 24 meses: A cobra cada mes; B cobra por trimestres. Se estiran los
  // trimestres de B y se sube su pila de monedas (1 moneda = 1 %) hasta que cobren lo mismo en el plazo.
  const CT = { X: mo => 26 + mo * 11.8, yA: 50, yB: 168 };
  XG.tacto('calendario-tasas', {
    guia: [['drag', 'Estira los trimestres de B y sube su pila de monedas: cada moneda es 1 %.', { tile: '●', slot: 'ahí' }]],
    pie: 'Estira los trimestres de B y sube su pila de monedas.', alto: () => 236, ms: 1500,
    ini: () => ({ n: 2, t: 2 }),
    asas: p => [
      { k: 'n', min: 1, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [CT.X(3 * v.n), CT.yB + 28], de: x => (x - 26) / 11.8 / 3 },
      { k: 't', min: 1, max: p.tmax, paso: 1, cara: XG.asa.v, en: v => [CT.X(1.5), CT.yB - 14 - v.t * 5.6], de: (x, y) => (CT.yB - 14 - y) / 5.6 },
    ],
    ok: (v, p) => v.n === p.meses / 3 && v.t === p.m * 3, sol: p => ({ n: p.meses / 3, t: p.m * 3 }),
    texto: p => `${p.meses / 3} trimestres de ${p.m * 3} %`,
    vivo: v => `B: $${v.n}$ trimestres de $${v.t}\\,\\%$`,
    dib(v, K, p, f) {
      let s = K.t(14, CT.yA - 28, `A: ${p.m} % cada mes`, 's tm', 'start') + K.t(14, CT.yB - 86, 'B: por trimestres', 's tm', 'start');
      // La tira de meses con los años marcados (no los trimestres: esos los arma el estudiante).
      for (let mo = 0; mo <= 24; mo++) s += K.l(CT.X(mo), CT.yB + 8, CT.X(mo), CT.yB + (mo % 12 ? 13 : 18), 'lm');
      s += K.l(CT.X(0), CT.yB + 8, CT.X(24), CT.yB + 8, 'lm') + K.t(CT.X(12), CT.yB + 52, '1 año', 's tm') + K.t(CT.X(24), CT.yB + 52, '2 años', 's tm', 'end') + K.t(CT.X(0), CT.yB + 52, 'hoy', 's tm', 'start');
      // A: dos monedas por mes, durante el plazo.
      for (let mo = 0; mo < p.meses; mo++) for (let j = 0; j < p.m; j++) s += moneda(K, CT.X(mo + 0.5), CT.yA - j * 6, 4.4, 'fG');
      s += K.l(CT.X(0), CT.yA + 7, CT.X(p.meses), CT.yA + 7, 'lg') + K.t(CT.X(p.meses) + 4, CT.yA + 4, 'plazo', 's tg', 'start');
      // B: los trimestres que armó el estudiante, cada uno con su pila.
      for (let q = 0; q < v.n; q++) {
        const a = CT.X(3 * q) + 2, b = CT.X(3 * q + 3) - 2;
        s += K.l(a, CT.yB + 2, a, CT.yB - 4, 'la') + K.l(a, CT.yB - 4, b, CT.yB - 4, 'la') + K.l(b, CT.yB - 4, b, CT.yB + 2, 'la');
        for (let j = 0; j < v.t; j++) s += moneda(K, (a + b) / 2, CT.yB - 11 - j * 5.6, 4.4, q ? 'fg' : 'fG');
      }
      if (f) {
        const iA = p.C * p.m / 100 * p.meses, iB = p.C * v.t / 100 * v.n, igual = iA === iB, plazo = 3 * v.n === p.meses;
        s += K.f(f, K.t(326, CT.yA - 28, `A cobra ${N(iA)} mil`, 's tg', 'end') + K.t(326, CT.yB - 86, `B cobra ${N(iB)} mil`, igual ? 's to' : 's tf', 'end')
          + (plazo ? '' : K.l(CT.X(3 * v.n), CT.yB + 4, CT.X(p.meses), CT.yB + 4, 'lf gr d')));
      }
      return s;
    },
    aviso: (v, p) => (3 * v.n !== p.meses ? `El plazo es de ${p.meses} meses y tus ${v.n} trimestres son ${3 * v.n} meses: cuenta cuántos trimestres caben.`
      : `En un trimestre A cobra ${p.m} % tres veces; tu B cobra ${v.t} %: en el plazo serían ${N(p.C * v.t / 100 * v.n)} mil y A cobra ${N(p.C * p.m / 100 * p.meses)}.`),
    bien: (v, p) => `En el plazo caben ${p.meses / 3} trimestres; en cada uno A cobra ${p.m} % × 3 = ${p.m * 3} %. Los dos cobran ${p.m * p.meses} %: ${N(p.C * p.m * p.meses / 100)} mil.`,
    lee: (v, p) => `$${T(p.C)} \\cdot ${p.m / 100} \\cdot ${p.meses} = ${T(p.C * p.m * p.meses / 100)} = ${T(p.C)} \\cdot ${p.m * 3 / 100} \\cdot ${p.meses / 3}$`,
  });

  // 3 · La libreta borrosa: de un ahorro compuesto solo se leen los saldos de dos años seguidos. Se arman el capital y la tasa
  // con dos palancas; a la derecha crecen las columnas del ahorro armado (sin números). Al comprobar se escriben.
  const LB = { y: k => 62 + k * 30, bx: k => 206 + k * 30, B: 172, u: 0.15 };
  const saldo = (C, r, t) => C * (1 + r / 100) ** t;
  XG.tacto('libreta-borrosa', {
    guia: [['drag', 'Mueve las palancas del capital y de la tasa; las columnas crecen con tu ahorro.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma el capital y la tasa con las dos palancas.', alto: () => 262, ms: 1600,
    ini: p => ({ C: p.Cmin, r: p.rmax }),
    asas: p => [palanca('C', 214, p.Cmin, p.Cmax, p.Cpaso), palanca('r', 244, p.rmin, p.rmax, 1)],
    ok: (v, p) => r2(saldo(v.C, v.r, 2)) === p.s2 && r2(saldo(v.C, v.r, 3)) === p.s3,
    sol: p => { const r = Math.round((p.s3 / p.s2 - 1) * 100); return { C: Math.round(p.s2 / (1 + r / 100) ** 2), r }; },
    texto: p => { const r = Math.round((p.s3 / p.s2 - 1) * 100); return `${N(p.s2 / (1 + r / 100) ** 2)} mil al ${r} % anual`; },
    vivo: v => `saldo $= ${T(v.C)} \\cdot ${1 + v.r / 100}^{\\,t}$`,
    dib(v, K, p, f) {
      // La libreta: renglones de los años; los dos primeros, borrosos.
      let s = K.r(14, 24, 172, 152, 'fc', 6) + K.l(54, 28, 54, 172, 'lf') + K.t(120, 44, 'libreta de ahorro', 's tm');
      for (let k = 0; k < 4; k++) {
        s += K.l(18, LB.y(k) + 12, 182, LB.y(k) + 12, 'ls') + K.t(48, LB.y(k) + 6, `año ${k}`, 's tm', 'end');
        if (k >= 2) s += K.t(176, LB.y(k) + 6, N(k === 2 ? p.s2 : p.s3), 'b', 'end');
        else s += K.r(98, LB.y(k) - 8, 78, 18, 'fz sn', 9) + K.f(f, K.t(176, LB.y(k) + 6, N(saldo(v.C, v.r, k)), 's ta', 'end'));
      }
      // Las columnas del ahorro armado, a escala y sin números.
      for (let k = 0; k < 4; k++) {
        const h = saldo(v.C, v.r, k) * LB.u;
        s += K.r(LB.bx(k), LB.B - h, 22, h, k >= 2 ? 'fg' : 'fa', 3) + K.t(LB.bx(k) + 11, LB.B + 14, k, 's tm');
        if (f && k >= 2) { const ok = r2(saldo(v.C, v.r, k)) === (k === 2 ? p.s2 : p.s3); s += K.f(f, K.t(LB.bx(k) + 11, LB.B - h - 6, N(saldo(v.C, v.r, k)), ok ? 's to' : 's tf')); }
      }
      s += K.l(200, LB.B, 326, LB.B, 'lm') + K.t(264, 36, 'tu ahorro, año por año', 's tm');
      return s + riel(K, 214, p.Cmin, p.Cmax, p.Cpaso, 'capital', `${N(v.C)} mil`) + riel(K, 244, p.rmin, p.rmax, 1, 'tasa', `${v.r} %`);
    },
    aviso: (v, p) => `Tu ahorro tendría ${N(saldo(v.C, v.r, 2))} al año 2 y ${N(saldo(v.C, v.r, 3))} al año 3. De un año al siguiente se multiplica siempre por lo mismo.`,
    bien: (v, p) => `${N(p.s3)} ÷ ${N(p.s2)} = ${1 + v.r / 100}: la tasa es ${v.r} %. Hacia atrás se divide dos veces: ${N(p.s2)} ÷ ${1 + v.r / 100} ÷ ${1 + v.r / 100} = ${N(v.C)}.`,
    lee: (v, p) => `$\\dfrac{${T(p.s3)}}{${T(p.s2)}} = ${1 + v.r / 100}$ · $${T(v.C)} \\cdot ${1 + v.r / 100}^2 = ${T(p.s2)}$`,
  });

  // 4 · Las dos alcancías (ensayo): la simple con más tasa y la compuesta con menos. Se clava la bandera en el año en que
  // la compuesta la pasa por primera vez y se lanza: las dos se llenan año tras año. Cada bandera probada deja su rastro.
  const CA = { X: y => 30 + y * 26, yr: 206, sx: 28, cx: 190, y: 60, w: 108, h: 88 };
  const caS = (p, t) => p.C + p.C * p.s / 100 * t, caC = (p, t) => p.C * (1 + p.c / 100) ** t;
  const cruce = p => { for (let y = 1; y <= p.max; y++) if (caC(p, y) > caS(p, y) + 1e-9) return y; return p.max; };
  XG.ensayo('cruce-alcancias', {
    guia: [['drag', 'Clava la bandera en un año y toca ▶: las dos alcancías se llenan hasta ese año.', { tile: '●', slot: 'ahí' }]],
    pie: 'Clava la bandera en un año y lanza.', alto: () => 250, ms: 2600, vive: true,
    lanza: () => [316, 172],
    ini: () => ({ y: 1 }),
    asas: p => [{ k: 'y', min: 1, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [CA.X(v.y), CA.yr], de: x => (x - 30) / 26 }],
    logra: (v, p) => v.y === cruce(p),
    resultado: (v, p) => {
      const s = caS(p, v.y), c = caC(p, v.y), antes = v.y > 1 && caC(p, v.y - 1) > caS(p, v.y - 1);
      return `Año ${v.y}: simple ${N(s)} y compuesta ${N(c)} mil. ${c > s ? (antes ? 'Ya la había pasado antes.' : 'Ahí la pasa.') : 'Todavía no la pasa.'}`;
    },
    sol: p => ({ y: cruce(p) }), texto: p => `el año ${cruce(p)}`,
    aviso: () => 'La simple suma siempre lo mismo; la compuesta suma un poco más cada año, porque gana sobre lo ganado. Haz la cuenta año por año.',
    bien: (v, p) => `Año ${v.y - 1}: ${N(caS(p, v.y - 1))} contra ${N(caC(p, v.y - 1))}. Año ${v.y}: ${N(caS(p, v.y))} contra ${N(caC(p, v.y))}: ahí la compuesta adelanta, con menos tasa.`,
    lee: (v, p) => `$${T(p.C)} \\cdot ${1 + p.c / 100}^{${v.y}} \\approx ${T(caC(p, v.y))}$ · $${T(p.C)} + ${T(p.C * p.s / 100)} \\cdot ${v.y} = ${T(caS(p, v.y))}$`,
    dib(v, K, p, t, mem) {
      const tope = caC(p, p.max) * 1.02, T0 = t > 0 ? Math.min(v.y, t * v.y) : 0, salta = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2.6) * 3;
      let s = K.t(CA.sx + CA.w / 2, 24, `simple ${p.s} %`, 'b') + K.t(CA.cx + CA.w / 2, 24, `compuesta ${p.c} %`, 'b');
      s += cerdo(K, CA.sx, CA.y, CA.w, CA.h, caS(p, T0) / tope, 'fg') + cerdo(K, CA.cx, CA.y, CA.w, CA.h, caC(p, T0) / tope, 'fa');
      if (t === 0) s += moneda(K, CA.sx + CA.w / 2, CA.y - 14 + salta, 6) + moneda(K, CA.cx + CA.w / 2, CA.y - 14 - salta, 6);
      // La línea de años, la bandera y las de antes.
      s += K.l(CA.X(1) - 10, CA.yr, CA.X(p.max) + 10, CA.yr, 'lm');
      for (let y = 1; y <= p.max; y++) s += K.l(CA.X(y), CA.yr + 8, CA.X(y), CA.yr + 13, 'lm') + K.t(CA.X(y), CA.yr + 30, y, 's tm');
      s += K.t(CA.X(1) - 14, CA.yr + 30, 'año', 's tm', 'end');
      mem.rastros.forEach(r => { const x = CA.X(r.v.y), cl = caC(p, r.v.y) > caS(p, r.v.y); s += `<g class="rastro">${K.l(x, CA.yr - 4, x, CA.yr - 30, 'lm')}${K.p([[x, CA.yr - 30], [x + 12, CA.yr - 25], [x, CA.yr - 20]], 'fM')}</g>` + K.t(x, CA.yr - 36, cl ? 'C' : 'S', 's tm'); });
      const fx = CA.X(v.y);
      s += K.l(fx, CA.yr - 4, fx, CA.yr - 34, 'la gr') + K.p([[fx, CA.yr - 34], [fx + 14, CA.yr - 28], [fx, CA.yr - 22]], 'fA');
      if (t > 0) {
        const T1 = Math.round(T0 * 100) / 100;
        s += K.t(CA.sx + CA.w / 2, CA.y + CA.h + 24, N(caS(p, T1)), 'b tg') + K.t(CA.cx + CA.w / 2, CA.y + CA.h + 24, N(caC(p, T1)), 'b ta')
          + K.t(170, CA.y + CA.h / 2 + 4, `año ${Math.floor(T0)}`, 's tm');
        if (t >= 1) { const ok = caC(p, v.y) > caS(p, v.y); s += K.r(fx - 22, CA.yr - 60, 44, 20, ok ? 'bien' : 'mal', 4) + K.t(fx, CA.yr - 46, ok ? 'pasa' : 'no', 's'); }
      }
      return s;
    },
  });

  // 5 · El frasco que se duplica (ensayo): ¿cuál es la tasa compuesta más baja que duplica el ahorro en el plazo? Se elige la
  // tasa y se lanza: cada año cae su capa de interés, cada vez más gruesa. Se logra solo con la más baja que alcanza.
  const SD = { x: 118, w: 104, B: 196, H: 160 };
  const vale = (p, r, t) => p.C * (1 + r / 100) ** t;
  const minima = p => { for (let r = p.rmin; r <= p.rmax; r++) if (vale(p, r, p.n) >= 2 * p.C - 1e-9) return r; return p.rmax; };
  XG.ensayo('semilla-doble', {
    guia: [['drag', 'Elige la tasa con la palanca y toca ▶: el frasco se llena año por año.', { tile: '●', slot: 'ahí' }]],
    pie: 'Elige la tasa y lanza.', alto: () => 252, ms: 2400,
    lanza: () => [314, 120],
    ini: p => ({ r: p.rmin }),
    asas: p => [palanca('r', 230, p.rmin, p.rmax, 1)],
    logra: (v, p) => v.r === minima(p),
    resultado: (v, p) => {
      const f = vale(p, v.r, p.n), llega = f >= 2 * p.C - 1e-9;
      if (!llega) return `Con ${v.r} %: a los ${p.n} años hay ${N(f)} mil, no llega al doble.`;
      return v.r === minima(p) ? `Con ${v.r} %: llega a ${N(f)} mil, y con ${v.r - 1} % no llegaba.` : `Con ${v.r} %: llega (${N(f)} mil), pero con una tasa menor también.`;
    },
    sol: p => ({ r: minima(p) }), texto: p => `${minima(p)} %`,
    aviso: (v, p) => `Multiplica por (1 + tasa) ${p.n} veces y compara con el doble; mira también qué pasa con la tasa de abajo.`,
    bien: (v, p) => `${1 + (v.r - 1) / 100}${SUP(p.n)} ≈ ${N(vale(p, v.r - 1, p.n) / p.C)} no alcanza y ${1 + v.r / 100}${SUP(p.n)} ≈ ${N(vale(p, v.r, p.n) / p.C)} sí. Con interés simple harían falta ${Math.ceil(100 / p.n)} %.`,
    lee: (v, p) => `$${T(p.C)} \\cdot ${1 + v.r / 100}^{${p.n}} \\approx ${T(vale(p, v.r, p.n))}$`,
    dib(v, K, p, t, mem) {
      const tope = vale(p, p.rmax, p.n) * 1.04, Y = x => SD.B - x / tope * SD.H, yr = t * p.n;
      let s = K.r(SD.x - 6, SD.B - SD.H - 6, SD.w + 12, SD.H + 10, 'fc', 14) + K.r(SD.x + 8, SD.B - SD.H - 18, SD.w - 16, 12, 'fz', 4);
      s += K.r(SD.x, Y(p.C), SD.w, SD.B - Y(p.C), 'fa', 3) + K.t(SD.x + SD.w / 2, (Y(p.C) + SD.B) / 2 + 4, N(p.C), 's');
      for (let k = 1; k <= p.n; k++) {
        if (yr <= k - 1) continue;
        const a = vale(p, v.r, k - 1), b = vale(p, v.r, Math.min(k, yr));
        s += K.r(SD.x, Y(b), SD.w, Y(a) - Y(b), k % 2 ? 'fg' : 'fG', 1);
      }
      // La meta: el doble, y los niveles de las corridas de antes.
      s += K.l(SD.x - 16, Y(2 * p.C), SD.x + SD.w + 16, Y(2 * p.C), 'lf d') + K.t(SD.x - 20, Y(2 * p.C) + 4, 'el doble', 's tf', 'end');
      mem.rastros.forEach(r => { const y = Y(vale(p, r.v.r, p.n)); s += `<g class="rastro">${K.l(SD.x + SD.w + 4, y, SD.x + SD.w + 24, y, 'la')}</g>` + K.t(SD.x + SD.w + 28, y + 4, `${r.v.r} %`, 's tm', 'start'); });
      if (t > 0) s += K.t(SD.x + SD.w / 2, SD.B - SD.H - 24, `año ${Math.min(p.n, Math.floor(yr))}`, 's tm');
      if (t >= 1) { const ok = vale(p, v.r, p.n) >= 2 * p.C - 1e-9; s += K.t(SD.x - 20, Y(vale(p, v.r, p.n)) + 4, N(vale(p, v.r, p.n)), ok ? 'b to' : 'b tf', 'end'); }
      s += K.t(SD.x + SD.w / 2, SD.B + 16, `${p.n} años`, 's tm');
      return s + riel(K, 230, p.rmin, p.rmax, 1, 'tasa', `${v.r} %`);
    },
  });

  // 6 · El extracto errado: un ahorro compuesto con un año mal calculado (sumó como si fuera simple) y el error arrastrado.
  // Se reparan las columnas que haga falta; las que estaban bien se dejan. Al comprobar se ve el factor de cada año.
  const EE = { x: k => 92 + k * 58, B: 204, u: 0.036 };
  XG.tacto('extracto-errado', {
    guia: [['drag', 'Sube o baja las columnas que estén mal; deja quietas las que estén bien.', { tile: '●', slot: 'ahí' }]],
    pie: 'Repara las columnas del extracto que estén mal.', alto: () => 248, ms: 1600,
    ini: p => Object.fromEntries(p.impreso.map((x, k) => [`a${k}`, x])),
    asas: p => p.impreso.map((_, k) => ({ k: `a${k}`, min: p.min, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [EE.x(k) + 18, EE.B - v[`a${k}`] * EE.u], de: (x, y) => (EE.B - y) / EE.u })),
    ok: (v, p) => p.impreso.every((_, k) => v[`a${k}`] === vale(p, p.r, k + 1)),
    sol: p => Object.fromEntries(p.impreso.map((_, k) => [`a${k}`, vale(p, p.r, k + 1)])),
    texto: p => p.impreso.map((_, k) => N(vale(p, p.r, k + 1))).join(', '),
    dib(v, K, p, f) {
      let s = K.t(14, 24, `extracto · ${N(p.C)} mil al ${p.r} % compuesto`, 's tm', 'start');
      s += K.r(EE.x(-1) + 4, EE.B - p.C * EE.u, 28, p.C * EE.u, 'fa', 3) + K.t(EE.x(-1) + 18, EE.B + 16, 'hoy', 's tm');
      p.impreso.forEach((x0, k) => {
        const a = v[`a${k}`], h = a * EE.u, prev = k ? v[`a${k - 1}`] : p.C, ok = a === vale(p, p.r, k + 1);
        s += K.r(EE.x(k) + 4, EE.B - h, 28, h, 'fg', 3) + K.t(EE.x(k) + 18, EE.B + 16, `año ${k + 1}`, 's tm');
        if (a !== x0) s += K.l(EE.x(k), EE.B - x0 * EE.u, EE.x(k) + 36, EE.B - x0 * EE.u, 'lm d');
        if (f) s += K.f(f, K.t(EE.x(k) + 18, EE.B - h - 8, N(a), ok ? 's to' : 's tf') + K.t(EE.x(k) - 11, EE.B - h - 26, `×${N(a / prev)}`, 's tm'));
      });
      return s + K.l(14, EE.B, 326, EE.B, 'lm') + K.t(170, EE.B + 36, 'raya punteada: lo que imprimió el banco', 's tm');
    },
    aviso: (v, p) => { const k = p.impreso.findIndex((_, j) => v[`a${j}`] !== vale(p, p.r, j + 1)), prev = k ? vale(p, p.r, k) : p.C; return `Año ${k + 1}: debía ser ${N(prev)} por ${1 + p.r / 100}, y quedó en ${N(v[`a${k}`])}.`; },
    bien: (v, p) => `Cada año se multiplica por ${1 + p.r / 100}: ${[p.C, ...p.impreso.map((_, k) => vale(p, p.r, k + 1))].map(N).join(' → ')}. El banco sumó lo mismo en un año y arrastró el error.`,
    lee: (v, p) => `$${T(p.C)} \\cdot ${1 + p.r / 100}^{${p.impreso.length}} = ${T(vale(p, p.r, p.impreso.length))}$`,
  });

  // 7 · En movimiento: la moneda sube por la regla de la alcancía; al soltarla, cae por la ranura y la alcancía se llena.
  const MA = { x: 64, B: 206, H: 170 };
  XG.suelta('moneda-alcancia', {
    guia: [['drag', 'Sube la moneda por la regla hasta la cantidad y suéltala en la alcancía.', { tile: '●', slot: 'ahí' }]],
    alto: 230, ms: 1500, pie: 'Sube la moneda y suéltala.',
    asa: t => ({ min: 0, max: t.max, paso: t.paso || 5, ini: 0, cara: XG.asa.v, en: x => [MA.x, MA.B - x / t.max * MA.H], de: (px, py) => (MA.B - py) / MA.H * t.max }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.l(MA.x, MA.B, MA.x, MA.B - MA.H, 'lm gr');
      const cada = t.max <= 100 ? 10 : 20;
      for (let q = 0; q <= t.max; q += cada) s += K.l(MA.x - 6, MA.B - q / t.max * MA.H, MA.x + 6, MA.B - q / t.max * MA.H, 'lm') + K.t(MA.x - 12, MA.B - q / t.max * MA.H + 4, q, 's tm', 'end');
      s += cerdo(K, 176, 104, 118, 96, f >= 0.5 ? (x / t.max) * lim((f - 0.5) * 2) : 0, f >= 1 ? (x === t.r ? 'fo' : 'ff') : 'fg');
      if (f > 0 && f < 0.5) { const u = f * 2, cx = MA.x + (235 - MA.x) * u, cy = (MA.B - x / t.max * MA.H) * (1 - u) + 100 * u - Math.sin(u * Math.PI) * 50; s += moneda(K, cx, cy, 8); }
      if (f >= 1) s += K.t(235, 88, `${N(x)} mil`, x === t.r ? 'b to' : 'b tf');
      return s;
    },
    falla: (t, x) => (t.e && t.e[x]) || `Pusiste ${N(x)} mil. ${t.pista}`,
    cuenta: t => `$${t.c} = ${T(t.r)}$`,
  });

  // ---------------------------------------------------------------------------------------------------- lección 2
  // 8 · Las cajas gemelas (ensayo): la misma camisa pasa por dos cajas. A pone el IVA primero y después las rebajas; B, al
  // revés. Se arman el descuento (%) y el bono (mil fijos) y se lanzan: las dos cajas imprimen su recibo renglón por renglón.
  const cajas = (p, v) => { const A = p.P * (1 + p.iva / 100) * (1 - v.d / 100) - v.b, B = (p.P * (1 - v.d / 100) - v.b) * (1 + p.iva / 100); return { A: r2(A), B: r2(B) }; };
  const CG = { xa: 16, xb: 176, w: 148, y: 26 };
  const cajasSol = p => { const b = r2(p.dif / (p.iva / 100)); return { d: Math.round((1 - (p.meta / (1 + p.iva / 100) + b) / p.P) * 100), b }; };
  XG.ensayo('cajas-gemelas', {
    guia: [['drag', 'Mueve el descuento y el bono y toca ▶: las dos cajas imprimen su recibo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma el descuento y el bono y lanza las dos cajas.', alto: () => 276, ms: 2600,
    lanza: () => [318, 172],
    ini: () => ({ d: 0, b: 0 }),
    asas: p => [palanca('d', 228, 0, p.dmax, 5), palanca('b', 258, 0, p.bmax, 2)],
    logra: (v, p) => { const c = cajas(p, v); return c.B === p.meta && r2(c.A - c.B) === p.dif; },
    resultado: (v, p) => { const c = cajas(p, v); return `La caja A cobró ${N(c.A)} y la B, ${N(c.B)}: una diferencia de ${N(c.A - c.B)} mil.`; },
    sol: cajasSol,
    texto: p => { const s = cajasSol(p); return `descuento del ${s.d} % y bono de ${s.b} mil`; },
    aviso: () => 'Mueve solo el descuento: ¿cambia la diferencia entre las cajas? Multiplicar no tiene orden. El bono sí: en una caja también se le cobra IVA.',
    bien: (v, p) => `La diferencia es el ${p.iva} % del bono: ${p.iva / 100} · ${N(v.b)} = ${N(p.dif)}. En B: (${p.P} · ${N(1 - v.d / 100)} − ${N(v.b)}) · ${1 + p.iva / 100} = ${N(p.meta)}.`,
    lee: (v, p) => { const c = cajas(p, v); return `$A = ${p.P} \\cdot ${1 + p.iva / 100} \\cdot ${1 - v.d / 100} - ${v.b} = ${T(c.A)}$ · $B = (${p.P} \\cdot ${1 - v.d / 100} - ${v.b}) \\cdot ${1 + p.iva / 100} = ${T(c.B)}$`; },
    dib(v, K, p, t, mem) {
      const c = cajas(p, v), d1 = 1 - v.d / 100, I = 1 + p.iva / 100;
      const filas = {
        A: [['precio', N(p.P)], [`+ IVA ${p.iva} %`, N(p.P * I)], [`− ${v.d} %`, N(p.P * I * d1)], [`− bono ${v.b}`, N(c.A)]],
        B: [['precio', N(p.P)], [`− ${v.d} %`, N(p.P * d1)], [`− bono ${v.b}`, N(p.P * d1 - v.b)], [`+ IVA ${p.iva} %`, N(c.B)]],
      };
      let s = '';
      [['A', CG.xa], ['B', CG.xb]].forEach(([k, x]) => {
        s += K.r(x, CG.y, CG.w, 32, 'fz', 6) + K.r(x + 10, CG.y + 8, CG.w - 52, 16, 'fc', 3) + K.t(x + CG.w - 22, CG.y + 21, k, 'b tc');
        s += K.r(x + 10, CG.y + 32, CG.w - 20, 150, 'fc', 1);
        filas[k].forEach(([et, val], i) => {
          const y = CG.y + 54 + i * 24, ve = t > 0 && t > (i + 0.6) / 5.2;
          s += K.t(x + 16, y, et, 's tm', 'start') + (ve ? K.t(x + CG.w - 16, y, val, 's', 'end') : K.l(x + CG.w - 48, y - 3, x + CG.w - 16, y - 3, 'ls'));
        });
        s += K.l(x + 14, CG.y + 138, x + CG.w - 14, CG.y + 138, 'lm d') + K.t(x + 16, CG.y + 158, 'TOTAL', 'b', 'start') + (t >= 0.98 ? K.t(x + CG.w - 16, CG.y + 158, N(c[k]), 'b ta', 'end') : '');
        // Lo que cobró esta caja en la corrida de antes, en gris al pie del recibo.
        const r = mem.rastros[mem.rastros.length - 1];
        if (r) s += K.t(x + CG.w / 2, CG.y + 176, `antes: ${N(cajas(p, r.v)[k])}`, 's tm rastro');
      });
      if (t >= 0.98) { const ok = c.B === p.meta && r2(c.A - c.B) === p.dif; s += K.r(120, 2, 100, 20, ok ? 'bien' : 'mal', 4) + K.t(170, 16, `diferencia ${N(c.A - c.B)}`, 's'); }
      return s + riel(K, 228, 0, p.dmax, 5, 'descuento', `${v.d} %`) + riel(K, 258, 0, p.bmax, 2, 'bono', `${v.b} mil`);
    },
  });

  // 9 · Devolver el IVA: el recibo dice el total con IVA y el cajero restó el 19 % del total. Se arrastra la barra del precio
  // sin IVA; al comprobar, su IVA se pega al final y se ve si llega justo al total (y por qué lo del cajero no llega).
  const DI = { x: 24, u: 0.58 };
  XG.tacto('devuelve-iva', {
    guia: [['drag', 'Arrastra el final de la barra hasta el precio sin IVA.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el final de la barra del precio sin IVA.', alto: () => 214, ms: 1700,
    ini: p => ({ b: p.min + 4 * p.paso }),
    asas: p => [{ k: 'b', min: p.min, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [DI.x + v.b * DI.u, 112], de: x => (x - DI.x) / DI.u }],
    ok: (v, p) => r2(v.b * (1 + p.iva / 100)) === p.T, sol: p => ({ b: r2(p.T / (1 + p.iva / 100)) }), texto: p => `${N(p.T / (1 + p.iva / 100))} mil`,
    vivo: v => `sin IVA: $${T(v.b)}$ mil`,
    dib(v, K, p, f) {
      const caj = p.T * (1 - p.iva / 100), fin = DI.x + p.T * DI.u;
      let s = K.t(DI.x, 26, `TOTAL con IVA (${p.iva} %)`, 's tm', 'start') + K.r(DI.x, 34, p.T * DI.u, 26, 'fz', 3) + K.t(DI.x + p.T * DI.u - 6, 52, N(p.T), 'b', 'end');
      s += K.l(fin, 30, fin, 196, 'lm d');
      s += K.r(DI.x, 100, v.b * DI.u, 24, 'fa', 3) + K.t(DI.x + 8, 117, 'sin IVA', 's', 'start');
      if (f) { const iv = v.b * p.iva / 100 * lim(f * 1.3); s += K.r(DI.x + v.b * DI.u, 100, iv * DI.u, 24, r2(v.b * (1 + p.iva / 100)) === p.T ? 'bien' : 'mal', 3) + K.f(f, K.t(DI.x + (v.b + iv) * DI.u, 92, `+${N(v.b * p.iva / 100)}`, 's tg', 'end')); }
      // Lo del cajero: restó el 19 % del total; al volver a ponerle el IVA no llega.
      s += K.t(DI.x, 156, `el cajero: ${N(p.T)} − ${p.iva} % = ${N(caj)}`, 's tf', 'start') + K.r(DI.x, 164, caj * DI.u, 16, 'ff', 3);
      if (f) s += K.f(f, K.r(DI.x + caj * DI.u, 164, caj * p.iva / 100 * DI.u, 16, 'fg d', 3) + K.t(DI.x, 198, `y con su IVA llega a ${N(caj * (1 + p.iva / 100))}`, 's tf', 'start'));
      return s;
    },
    aviso: (v, p) => `${N(v.b)} más su IVA (${N(v.b * p.iva / 100)}) da ${N(v.b * (1 + p.iva / 100))}, no ${N(p.T)}. El IVA se calculó sobre el precio sin IVA.`,
    bien: (v, p) => `${N(p.T)} ÷ ${1 + p.iva / 100} = ${N(v.b)}: su ${p.iva} % es ${N(v.b * p.iva / 100)} y suman ${N(p.T)}. Restar el ${p.iva} % del total quita de más.`,
    lee: (v, p) => `$${T(v.b)} \\cdot ${1 + p.iva / 100} = ${T(v.b * (1 + p.iva / 100))}$`,
  });

  // 10 · La tijera doble: dos rebajas seguidas sobre una cinta de precio. La segunda corta un porcentaje de lo que quedó.
  // Se mueven las dos tijeras para que en total sea el descuento pedido y la segunda rebaja sea mayor que la primera.
  const TD = { x: 30, w: 270, y1: 66, y2: 140 };
  const tijeraSol = p => { for (let a = 5; a <= 50; a += 5) for (let b = a + 5; b <= 50; b += 5) if (Math.abs((100 - a) * (100 - b) - (100 - p.meta) * 100) < 1e-9) return { a, b }; return { a: 5, b: 5 }; };
  XG.tacto('tijera-doble', {
    guia: [['drag', 'Mueve las dos tijeras: la de abajo corta un pedazo de lo que dejó la de arriba.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve las dos tijeras sobre la cinta del precio.', alto: () => 232, ms: 1600,
    ini: () => ({ a: 10, b: 10 }),
    asas: () => [
      { k: 'a', min: 5, max: 50, paso: 5, teclaH: true, cara: XG.asa.h, en: v => [TD.x + TD.w * (1 - v.a / 100), TD.y1 + 34], de: x => (1 - (x - TD.x) / TD.w) * 100 },
      { k: 'b', min: 5, max: 50, paso: 5, teclaH: true, cara: XG.asa.h, en: v => [TD.x + TD.w * (1 - v.a / 100) * (1 - v.b / 100), TD.y2 + 34], de: (x, y, v) => (1 - (x - TD.x) / (TD.w * (1 - v.a / 100))) * 100 },
    ],
    ok: (v, p) => Math.abs((100 - v.a) * (100 - v.b) - (100 - p.meta) * 100) < 1e-9 && v.b > v.a,
    sol: tijeraSol,
    texto: p => { const s = tijeraSol(p); return `primero ${s.a} % y después ${s.b} %`; },
    vivo: v => `rebajas: $${v.a}\\,\\%$ y luego $${v.b}\\,\\%$`,
    dib(v, K, p, f) {
      const w1 = TD.w * (1 - v.a / 100), w2 = w1 * (1 - v.b / 100), q = (1 - v.a / 100) * (1 - v.b / 100) * 100;
      let s = K.t(TD.x, TD.y1 - 12, 'el precio entero', 's tm', 'start');
      s += K.r(TD.x, TD.y1, w1, 18, 'fa', 2) + K.r(TD.x + w1, TD.y1, TD.w - w1, 18, 'ff d', 2) + K.t(TD.x + w1 + (TD.w - w1) / 2, TD.y1 + 13, `−${v.a} %`, 's tf');
      s += K.l(TD.x + w1, TD.y1 - 6, TD.x + w1, TD.y1 + 22, 'lf gr');
      s += K.t(TD.x, TD.y2 - 12, 'lo que quedó', 's tm', 'start');
      s += K.r(TD.x, TD.y2, w2, 18, 'fa', 2) + K.r(TD.x + w2, TD.y2, w1 - w2, 18, 'ff d', 2) + K.t(TD.x + w2 + (w1 - w2) / 2, TD.y2 + 13, `−${v.b} %`, 's tf');
      s += K.l(TD.x + w2, TD.y2 - 6, TD.x + w2, TD.y2 + 22, 'lf gr') + K.l(TD.x + w1, TD.y1 + 18, TD.x + w1, TD.y2, 'lm d');
      if (f) {
        const ok = Math.abs(q - (100 - p.meta)) < 1e-9;
        s += K.f(f, K.r(TD.x, 212, TD.w * (100 - p.meta) / 100, 10, 'fg', 2) + K.t(TD.x + TD.w * (100 - p.meta) / 100 + 6, 221, `${p.meta} % menos`, 's tg', 'start')
          + K.r(TD.x, 196, w2, 10, ok ? 'bien' : 'mal', 2) + K.t(TD.x + w2 + 6, 205, `queda ${N(q)} %`, ok ? 's to' : 's tf', 'start'));
      }
      return s;
    },
    aviso: (v, p) => { const q = (1 - v.a / 100) * (1 - v.b / 100) * 100; return Math.abs(q - (100 - p.meta)) < 1e-9 ? 'Ese par da el descuento, pero el porcentaje de la segunda rebaja debe ser el mayor.' : `${100 - v.a} % de ${100 - v.b} % deja ${N(q)} %: un descuento de ${N(100 - q)} %, no de ${p.meta} %.`; },
    bien: (v, p) => `${N(1 - v.a / 100)} · ${N(1 - v.b / 100)} = ${N(1 - p.meta / 100)}: queda el ${100 - p.meta} %. Sumar ${v.a} + ${v.b} = ${v.a + v.b} no da el descuento.`,
    lee: v => `$${N(1 - v.a / 100)} \\cdot ${N(1 - v.b / 100)} = ${N((1 - v.a / 100) * (1 - v.b / 100))}$`,
  });

  // 11 · El plan de cuotas (ensayo): se perdió el plan de un crédito; quedan el primer y el último recibo. Se arman el abono
  // fijo y la tasa mensual y se lanza: los meses pasan, la deuda baja y cada cuota se parte en interés y abono.
  const plan = (p, a, r) => { let d = p.D; const c = []; while (d > 1e-9 && c.length < 40) { const ab = Math.min(a, d), i = d * r / 100; c.push({ i, ab, c: r2(ab + i) }); d = r2(d - ab); } return c; };
  const planSol = p => { for (let a = p.amin; a <= p.amax; a += 10) for (let r = p.rmin; r <= p.rmax; r += 0.5) { const c = plan(p, a, r); if (c[0].c === p.c1 && c.at(-1).c === p.cU) return { a, r }; } return { a: p.amin, r: p.rmin }; };
  const PC = { x: 26, u: 0.46, B: 182 };
  XG.ensayo('plan-de-cuotas', {
    guia: [['drag', 'Arma el abono y la tasa con las palancas y toca ▶: pasan los meses.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma el abono y la tasa y lanza el plan.', alto: () => 266, ms: 2600,
    lanza: () => [314, 176],
    ini: p => ({ a: p.amax, r: p.rmax }),
    asas: p => [palanca('a', 218, p.amin, p.amax, 10), palanca('r', 248, p.rmin, p.rmax, 0.5)],
    logra: (v, p) => { const c = plan(p, v.a, v.r); return c[0].c === p.c1 && c.at(-1).c === p.cU; },
    resultado: (v, p) => { const c = plan(p, v.a, v.r); return `Tu plan: ${c.length} cuotas; la primera de ${N(c[0].c)} y la última de ${N(c.at(-1).c)} mil.`; },
    sol: planSol,
    texto: p => { const s = planSol(p); return `abono de ${s.a} mil al ${N(s.r)} % mensual (${plan(p, s.a, s.r).length} cuotas)`; },
    aviso: () => 'La primera cuota es el abono más el interés de toda la deuda; la última, el abono más el interés de lo poquito que queda.',
    bien: (v, p) => `${N(p.c1)} − ${N(p.cU)} = ${N(p.c1 - p.cU)}: es el ${N(v.r)} % de los ${N(p.D - v.a)} que ya no se deben. Con abono de ${v.a}: ${v.a} + ${N(p.D * v.r / 100)} y ${v.a} + ${N(v.a * v.r / 100)}, en ${plan(p, v.a, v.r).length} meses.`,
    lee: (v, p) => `$${v.a} + ${v.r / 100} \\cdot ${T(p.D)} = ${T(v.a + p.D * v.r / 100)}$ · $${v.a} + ${v.r / 100} \\cdot ${v.a} = ${T(v.a * (1 + v.r / 100))}$`,
    dib(v, K, p, t, mem) {
      const c = plan(p, v.a, v.r), n = c.length, ya = t * n, cw = Math.min(24, 170 / Math.max(n, 1) - 3), hu = 0.42;
      let deuda = p.D;
      for (let k = 0; k < Math.floor(Math.min(ya, n)); k++) deuda -= c[k].ab;
      if (ya < n && ya > 0) deuda -= c[Math.floor(ya)].ab * (ya - Math.floor(ya));
      let s = K.t(PC.x, 22, 'deuda', 's tm', 'start') + K.r(PC.x, 28, p.D * PC.u, 18, 'fc', 3) + K.r(PC.x, 28, Math.max(0, deuda) * PC.u, 18, 'fa', 3);
      // Los dos recibos que quedaron.
      s += K.r(206, 56, 116, 38, 'fc', 4) + K.t(212, 71, 'primer recibo', 's tm', 'start') + K.t(316, 87, N(p.c1), 'b', 'end');
      s += K.r(206, 102, 116, 38, 'fc', 4) + K.t(212, 117, 'último recibo', 's tm', 'start') + K.t(316, 133, N(p.cU), 'b', 'end');
      mem.rastros.slice(-3).forEach((r, j) => { const q = plan(p, r.v.a, r.v.r); s += K.t(206 + j * 40, 154, N(q[0].c), 's tm rastro', 'start') + K.t(206 + j * 40, 166, N(q.at(-1).c), 's tm rastro', 'start'); });
      // Las cuotas que van saliendo: abono abajo e interés arriba.
      for (let k = 0; k < Math.min(n, Math.ceil(ya)); k++) {
        const x = PC.x + k * (cw + 3), hA = c[k].ab * hu * 0.5, hI = c[k].i * hu * 2;
        s += K.r(x, PC.B - hA, cw, hA, 'fg', 2) + K.r(x, PC.B - hA - hI, cw, hI, 'ff', 2);
      }
      s += K.l(PC.x - 4, PC.B, 198, PC.B, 'lm') + K.t(PC.x, PC.B + 16, 'cuotas: abono e interés (este, ampliado)', 's tm', 'start');
      if (t >= 1) { const ok1 = c[0].c === p.c1, ok2 = c.at(-1).c === p.cU; s += K.t(316, 71, N(c[0].c), ok1 ? 's to' : 's tf', 'end') + K.t(316, 117, N(c.at(-1).c), ok2 ? 's to' : 's tf', 'end'); }
      return s + riel(K, 218, p.amin, p.amax, 10, 'abono', `${v.a} mil`) + riel(K, 248, p.rmin, p.rmax, 0.5, 'tasa', `${N(v.r)} %`);
    },
  });

  // 12 · Lleve n, pague m: se estira el estante (cuántos se llevan) y se corre la raya entre los que se pagan y los gratis.
  // Al comprobar se ve el precio de cada uno entre las dos marcas (con un descuento y con el otro).
  const LP = { X: k => 26 + k * 36, yS: 132 };
  XG.tacto('lleva-paga', {
    guia: [['drag', 'Estira el estante y corre la raya entre los que se pagan y los gratis.', { tile: '●', slot: 'ahí' }]],
    pie: 'Estira el estante y corre la raya de los que se pagan.', alto: () => 240, ms: 1600,
    ini: () => ({ n: 4, m: 1 }),
    asas: p => [
      { k: 'n', min: 2, max: p.nmax, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [LP.X(v.n), LP.yS + 22], de: x => (x - 26) / 36, limita: v => v.m < v.n },
      { k: 'm', min: 1, max: p.nmax - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [LP.X(v.m), 34], de: x => (x - 26) / 36, limita: v => v.m < v.n },
    ],
    ok: (v, p) => v.m / v.n < 1 - p.alto / 100 && v.m / v.n > 1 - p.bajo / 100,
    sol: () => ({ n: 3, m: 2 }), texto: () => 'lleve 3, pague 2 (también sirven 6 y 4, o 8 y 5)',
    vivo: v => `lleve $${v.n}$, pague $${v.m}$`,
    dib(v, K, p, f) {
      let s = K.r(18, LP.yS, LP.X(v.n) - 10, 8, 'fz', 2);
      for (let k = 0; k < v.n; k++) {
        const x = LP.X(k) + 4, paga = k < v.m;
        s += K.r(x, 64, 28, 64, paga ? 'fa' : 'fc', 3) + K.l(x + 6, 78, x + 22, 78, 'lm') + K.l(x + 6, 86, x + 22, 86, 'lm');
        s += K.r(x + 1, 104, 26, 16, paga ? 'fg' : 'fc', 3) + K.t(x + 14, 116, paga ? N(p.precio) : '0', paga ? 's' : 's tm');
      }
      s += K.l(LP.X(v.m), 46, LP.X(v.m), 128, 'la gr d') + K.t(LP.X(v.m) - 6, 56, 'pagas', 's ta', 'end') + K.t(LP.X(v.m) + 6, 56, 'gratis', 's tm', 'start');
      if (f) {
        const u = 270 / p.precio, x0 = 30, Y = 186, unidad = p.precio * v.m / v.n, ok = v.m / v.n < 1 - p.alto / 100 && v.m / v.n > 1 - p.bajo / 100;
        const a = p.precio * (1 - p.alto / 100), b = p.precio * (1 - p.bajo / 100);
        s += K.f(f, K.r(x0 + b * u, Y - 6, (a - b) * u, 26, 'fo', 3) + K.l(x0 + a * u, Y - 10, x0 + a * u, Y + 24, 'lg') + K.l(x0 + b * u, Y - 10, x0 + b * u, Y + 24, 'lg')
          + K.t(x0 + a * u + 4, Y + 36, `−${p.alto} %: ${N(a)}`, 's tg', 'start') + K.t(x0 + b * u - 4, Y + 36, `−${p.bajo} %: ${N(b)}`, 's tg', 'end')
          + K.r(x0, Y, unidad * u * lim(f * 1.2), 14, ok ? 'bien' : 'mal', 2) + K.t(x0, Y - 12, `cada uno: ${N(unidad)} mil`, ok ? 's to' : 's tf', 'start'));
      }
      return s;
    },
    aviso: (v, p) => `Cada uno sale en ${p.precio} · ${v.m} ÷ ${v.n} = ${N(p.precio * v.m / v.n)} mil; debe quedar entre ${N(p.precio * (1 - p.bajo / 100))} y ${N(p.precio * (1 - p.alto / 100))}.`,
    bien: (v, p) => `Cada uno sale en ${N(p.precio * v.m / v.n)} mil: más barato que con ${p.alto} % (${N(p.precio * (1 - p.alto / 100))}) y más caro que con ${p.bajo} % (${N(p.precio * (1 - p.bajo / 100))}).`,
    lee: v => `$\\dfrac{${v.m}}{${v.n}} \\approx ${N(v.m / v.n)}$ del precio`,
  });

  // 13 · Parte la cuota: una deuda con cuota fija. En cada cuota se corre la raya entre el interés y el abono; lo que se
  // abona baja la deuda del mes siguiente (en cadena). La escena muestra la deuda que deja lo que el estudiante parte.
  const PL = { x: 60, w: 186, y: m => 58 + m * 60, u: 3 };
  const cadena = (p, v) => { let d = p.D; const ds = []; for (let m = 0; m < p.meses; m++) { d = r2(d - (p.cuota - v[`i${m}`])); ds.push(d); } return ds; };
  const intereses = p => { let d = p.D; const is = []; for (let m = 0; m < p.meses; m++) { const i = r2(d * p.r / 100); is.push(i); d = r2(d - (p.cuota - i)); } return is; };
  XG.tacto('parte-la-cuota', {
    guia: [['drag', 'En cada cuota, corre la raya entre el interés y el abono.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre la raya de cada cuota entre interés y abono.', alto: () => 240, ms: 1600,
    ini: p => Object.fromEntries(Array.from({ length: p.meses }, (_, m) => [`i${m}`, p.max / 2])),
    asas: p => Array.from({ length: p.meses }, (_, m) => ({ k: `i${m}`, min: 0, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [PL.x + v[`i${m}`] * PL.u, PL.y(m) + 9], de: x => (x - PL.x) / PL.u })),
    ok: (v, p) => intereses(p).every((i, m) => v[`i${m}`] === i),
    sol: p => Object.fromEntries(intereses(p).map((i, m) => [`i${m}`, i])),
    texto: p => intereses(p).map(N).join(', '),
    dib(v, K, p, f) {
      const ds = cadena(p, v), is = intereses(p);
      let s = K.t(14, 22, `cuota fija ${N(p.cuota)} · deuda ${N(p.D)} · ${p.r} % mensual`, 's tm', 'start');
      for (let m = 0; m < p.meses; m++) {
        const i = v[`i${m}`], y = PL.y(m), xi = PL.x + i * PL.u, antes = m ? ds[m - 1] : p.D;
        s += K.t(PL.x - 8, y + 13, `mes ${m + 1}`, 's tm', 'end') + K.r(PL.x, y, i * PL.u, 18, 'ff', 2) + K.r(xi, y, PL.x + PL.w - xi, 18, 'fg', 2);
        s += K.t(PL.x + 2, y - 5, `interés ${N(i)}`, 's tf', 'start') + K.t(PL.x + PL.w, y - 5, `abono ${N(p.cuota - i)}`, 's tg', 'end');
        s += K.t(PL.x + PL.w + 8, y + 6, `debía ${N(antes)}`, 's tm', 'start') + K.t(PL.x + PL.w + 8, y + 20, `queda ${N(ds[m])}`, 's', 'start');
        if (f) s += K.f(f, K.r(PL.x + is[m] * PL.u - 1.5, y - 2, 3, 22, i === is[m] ? 'fo' : 'fF', 1) + (i === is[m] ? '' : K.t(PL.x + is[m] * PL.u, y + 34, `${p.r} % de ${N(antes)}`, 's tf')));
      }
      return s;
    },
    aviso: (v, p) => { const ds = cadena(p, v), m = intereses(p).findIndex((i, k) => v[`i${k}`] !== i), antes = m ? ds[m - 1] : p.D; return `Mes ${m + 1}: se debían ${N(antes)}, y el ${p.r} % de eso es ${N(antes * p.r / 100)}, no ${N(v[`i${m}`])}.`; },
    bien: (v, p) => `${intereses(p).map(N).join(', ')}: el interés baja porque cada abono achica la deuda, y la cuota fija abona cada vez más.`,
    lee: (v, p) => intereses(p).map((i, m) => `$${p.r / 100} \\cdot ${T(m ? cadena(p, v)[m - 1] : p.D)} = ${T(i)}$`).join(' · '),
  });

  // 14 · En movimiento: la pistola de precios corre por la regla; al soltarla, la etiqueta vuela al producto.
  const PP = { X: (x, t) => 30 + (x - t.min) / (t.max - t.min) * 280, y: 176 };
  XG.suelta('pistola-precios', {
    guia: [['drag', 'Corre la pistola por la regla hasta el precio y suéltala.', { tile: '●', slot: 'ahí' }]],
    alto: 226, ms: 1400, pie: 'Corre la pistola de precios y suéltala.',
    asa: t => ({ min: t.min, max: t.max, paso: 1, ini: t.min, cara: XG.asa.h, en: x => [PP.X(x, t), PP.y + 26], de: px => t.min + (px - 30) / 280 * (t.max - t.min) }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.l(30, PP.y, 310, PP.y, 'lm gr');
      for (let q = t.min; q <= t.max; q += 10) s += K.l(PP.X(q, t), PP.y - 6, PP.X(q, t), PP.y + 6, 'lm') + K.t(PP.X(q, t), PP.y - 10, q, 's tm');
      // El producto en la vitrina y su etiqueta vacía.
      s += K.r(110, 40, 110, 80, 'fc', 8) + K.r(126, 56, 78, 48, 'fz', 6) + K.r(212, 22, 64, 26, f >= 1 ? (x === t.r ? 'bien' : 'mal') : 'fc d', 4);
      if (f > 0 && f < 1) { const u = f, cx = PP.X(x, t) * (1 - u) + 244 * u, cy = PP.y * (1 - u) + 35 * u - Math.sin(u * Math.PI) * 40; s += K.r(cx - 22, cy - 10, 44, 20, 'fg', 4) + K.t(cx, cy + 5, N(x), 's'); }
      if (f >= 1) s += K.t(244, 40, N(x), 'b');
      return s;
    },
    falla: (t, x) => (t.e && t.e[x]) || `Pusiste ${N(x)} mil. ${t.pista}`,
    cuenta: t => `$${t.c} = ${T(t.r)}$`,
  });

  return { N, T, r2, cerdo, moneda, riel, plan, cajas, cruce, minima, intereses, vale };
})();
