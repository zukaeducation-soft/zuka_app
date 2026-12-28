// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/games/ma-finanzas.js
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
;
//#archivo js/games/ma-medida.js
// Preicfes · Matemáticas · mundo icf-ma-medida: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Tres ambientes: el jardín de Perímetro y área (huertas, canteros, corrales), la pista y la plaza de Figuras compuestas y
// círculos (carriles, fuentes, ventanas en arco) y los tanques de Volumen y capacidad (grifos, peceras, cajas). Nada dice el
// resultado mientras se responde: la escena muestra lo que se arma y al comprobar (o al lanzar) se ve lo que pasa de verdad.
const MAMED = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const piT = k => (k === 1 ? '\\pi' : `${N(k)}\\pi`);           // en TeX
  const piS = k => (k === 1 ? 'π' : `${N(k)}π`);                 // en pantalla
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const n2 = x => Math.round(x * 100) / 100;
  const GR = Math.PI / 180;
  const at = (x, y, r, g) => [x + r * Math.cos(g * GR), y - r * Math.sin(g * GR)];
  // XG.tacto y XG.ensayo no pasan `vive` al juego registrado: aquí se marca, para que la escena que se mueve sola cuente como dinámica.
  const tacto = (name, d) => { XG.tacto(name, d); if (d.vive && GAMES[name]) GAMES[name].vive = true; };
  const ensayo = (name, d) => { XG.ensayo(name, d); if (d.vive && GAMES[name]) GAMES[name].vive = true; };
  const ola = (K, x0, x1, y, amp, ph, cls = 'lr', paso = 12) => { const pts = []; for (let x = x0; x <= x1 + 0.1; x += paso) pts.push([x, y + amp * Math.sin(x / 22 + ph)]); return K.pl(pts, cls); };
  const elip = (cx, cy, rx, ry, cls) => `<ellipse class="xf ${cls}" cx="${n2(cx)}" cy="${n2(cy)}" rx="${n2(Math.max(0, rx))}" ry="${n2(Math.max(0, ry))}"/>`;
  const elipL = (cx, cy, rx, ry, cls) => `<ellipse class="xl ${cls}" cx="${n2(cx)}" cy="${n2(cy)}" rx="${n2(Math.max(0, rx))}" ry="${n2(Math.max(0, ry))}"/>`;
  // Cilindro de pie: base en yb, alto H (px), radio horizontal rx; `lleno` px de agua desde abajo.
  const cil = (K, cx, yb, rx, H, cls = 'fc', lleno = 0, ry = 8) => {
    let s = elip(cx, yb, rx, ry, cls) + K.r(cx - rx, yb - H, 2 * rx, H, cls, 0);
    if (lleno > 0.5) s += elip(cx, yb, rx, ry, 'ag2') + K.r(cx - rx, yb - lleno, 2 * rx, lleno, 'ag2', 0) + elip(cx, yb - lleno, rx, ry, 'ag');
    return s + K.l(cx - rx, yb - H, cx - rx, yb) + K.l(cx + rx, yb - H, cx + rx, yb) + elipL(cx, yb - H, rx, ry, '');
  };
  const DRAG = { tile: '●', slot: 'ahí' };

  // ============================================================================ Lección 1 · Perímetro y área (el jardín)
  // 1 · La huerta doble: se arma un rectángulo que cumpla a la vez la cerca (borde) y la tierra (superficie).
  const HD = { x0: 56, y0: 200, u: 16 };
  const solHD = p => { for (let w = p.wm; w >= 1; w--) for (let h = 1; h <= p.hm; h++) if (2 * (w + h) === p.P && w * h === p.A) return { w, h }; return { w: 1, h: 1 }; };
  tacto('huerta-doble', {
    guia: [['drag', 'Arrastra la esquina de la huerta: cambian su frente y su fondo.', DRAG]],
    pie: 'Arrastra la esquina de la huerta.', alto: () => 236,
    ini: () => ({ w: 1, h: 1 }),
    asas: p => [{ k: ['w', 'h'], min: [1, 1], max: [p.wm, p.hm], paso: [1, 1], cara: XG.asa.xy, en: v => [HD.x0 + v.w * HD.u, HD.y0 - v.h * HD.u], de: (x, y) => [(x - HD.x0) / HD.u, (HD.y0 - y) / HD.u] }],
    ok: (v, p) => 2 * (v.w + v.h) === p.P && v.w * v.h === p.A,
    sol: solHD,
    texto: p => { const s = solHD(p); return `${s.w} m por ${s.h} m`; },
    vivo: v => `$${N(v.w)}$ m de frente y $${N(v.h)}$ m de fondo`,
    dib(v, K, p, f) {
      const { x0, y0, u } = HD, W = v.w * u, H = v.h * u;
      let s = K.l(x0, y0, x0 + p.wm * u + 8, y0, 'lm') + K.l(x0, y0, x0, y0 - p.hm * u - 8, 'lm');
      for (let i = 0; i <= p.wm; i++) s += K.l(x0 + i * u, y0, x0 + i * u, y0 + 4, 'lm') + (i % 2 === 0 ? K.t(x0 + i * u, y0 + 17, i, 's tm') : '');
      for (let j = 1; j <= p.hm; j += 2) s += K.l(x0 - 4, y0 - j * u, x0, y0 - j * u, 'lm') + K.t(x0 - 8, y0 - j * u + 4, j, 's tm', 'end');
      s += K.t(x0 + p.wm * u + 10, y0 + 4, 'm', 's tm', 'start');
      // El letrero con lo que pide la huerta (los datos del enunciado, no la respuesta).
      s += K.r(214, 14, 112, 44, 'fc', 6) + K.t(270, 31, `cerca: ${p.P} m`, 's tg') + K.t(270, 49, `tierra: ${p.A} m²`, 's ta');
      s += K.r(x0, y0 - H, W, H, 'su', 2);
      for (let y = y0 - u / 2; y > y0 - H + 1; y -= u / 2) s += K.l(x0 + 4, y, x0 + W - 4, y, 'lr');   // surcos
      let g = '';
      for (let i = 1; i < v.w; i++) g += K.l(x0 + i * u, y0 - H, x0 + i * u, y0, 'ls');
      for (let j = 1; j < v.h; j++) g += K.l(x0, y0 - j * u, x0 + W, y0 - j * u, 'ls');
      const ty = Math.max(4, y0 - H - 44);
      s += K.f(f, g + K.pl([[x0, y0], [x0, y0 - H], [x0 + W, y0 - H], [x0 + W, y0], [x0, y0]], 'lg gr')
        + K.r(x0 + W / 2 - 46, ty, 92, 36, 'fc', 5) + K.t(x0 + W / 2, ty + 14, `cerca ${N(2 * (v.w + v.h))} m`, 's tg') + K.t(x0 + W / 2, ty + 30, `tierra ${N(v.w * v.h)} m²`, 's ta'));
      return s;
    },
    aviso: v => `Tu huerta lleva ${N(2 * (v.w + v.h))} m de cerca y ${N(v.w * v.h)} m² de tierra. La cerca suma los cuatro lados; la tierra es frente por fondo.`,
    bien: (v, p) => `${v.w} por ${v.h}: cerca 2 · (${v.w} + ${v.h}) = ${p.P} m y tierra ${v.w} · ${v.h} = ${p.A} m². Cumple las dos cosas a la vez.`,
    lee: v => `$2(${v.w} + ${v.h}) = ${2 * (v.w + v.h)}$ y $${v.w} \\cdot ${v.h} = ${v.w * v.h}$`,
  });

  // 2 · La cometa del listón: un listón se corta en dos y cada pedazo es una diagonal. El papel es la mitad de la caja.
  const CM = { x0: 44, y: 216, u: 18, cx: 170, cy: 100, s: 6 };
  const solCM = p => { for (let c = 2; c <= p.L - 2; c++) if (c * (p.L - c) === 2 * p.A) return { c }; return { c: 2 }; };
  tacto('cometa-liston', {
    guia: [['drag', 'Arrastra el corte del listón: cada pedazo es una varilla de la cometa.', DRAG]],
    pie: 'Arrastra el corte del listón.', alto: () => 240, vive: true,
    ini: () => ({ c: 3 }),
    asas: p => [{ k: 'c', min: 2, max: p.L - 2, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [CM.x0 + v.c * CM.u, CM.y], de: x => (x - CM.x0) / CM.u }],
    ok: (v, p) => v.c * (p.L - v.c) === 2 * p.A,
    sol: solCM,
    texto: p => { const c = solCM(p).c; return `varillas de ${c} y ${p.L - c}`; },
    vivo: (v, p) => `varillas de $${N(v.c)}$ y $${N(p.L - v.c)}$`,
    dib(v, K, p, f, mem) {
      const { x0, y, u, cx, cy, s: e } = CM, c = v.c, d = p.L - c, hx = c * e, hy = d * e, r = mem.reloj || 0, bob = Math.sin(r * 1.6) * 2;
      let s = `<g transform="translate(0 ${n2(bob)})">`;
      s += K.f(f, K.r(cx - hx, cy - hy, 2 * hx, 2 * hy, 'fn d', 0) + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => K.p([[cx + a * hx, cy + b * hy], [cx, cy + b * hy], [cx + a * hx, cy]], 'fg')).join(''));
      s += K.p([[cx - hx, cy], [cx, cy - hy], [cx + hx, cy], [cx, cy + hy]], 'fa');
      s += K.l(cx - hx, cy, cx + hx, cy, 'lg gr') + K.l(cx, cy - hy, cx, cy + hy, 'la gr');
      // La cola, que se mece con el viento.
      const cola = [[cx, cy + hy]];
      for (let i = 1; i <= 5; i++) cola.push([cx - 14 * i, Math.min(196, cy + hy + 4 * i + Math.sin(r * 2.2 + i) * 5)]);
      s += K.pl(cola, 'lm') + cola.slice(1).map(([a, b]) => K.p([[a - 4, b - 3], [a + 4, b + 3], [a + 4, b - 3], [a - 4, b + 3]], 'fF sn')).join('');
      s += K.f(f, K.t(cx + hx + 8, cy - hy + 14, `caja ${N(c * d)}`, 's tm', 'start') + K.t(cx + hx + 8, cy - hy + 30, `papel ${N(c * d / 2)}`, 's ta', 'start'));
      s += '</g>';
      // El listón partido: el pedazo dorado es la varilla acostada; el otro, la parada.
      s += K.r(x0, y - 5, c * u, 10, 'fg', 3) + K.r(x0 + c * u, y - 5, d * u, 10, 'fa', 3);
      s += K.t(x0 + c * u / 2, y - 12, N(c), 's tg') + K.t(x0 + c * u + d * u / 2, y - 12, N(d), 's ta');
      return s + K.t(x0, y + 20, `listón de ${p.L} dm`, 's tm', 'start');
    },
    aviso: (v, p) => { const d = p.L - v.c; return `Con varillas de ${N(v.c)} y ${N(d)}, la caja vale ${N(v.c * d)} y la cometa, la mitad: ${N(v.c * d / 2)} de papel.`; },
    bien: (v, p) => { const d = p.L - v.c; return `Varillas de ${v.c} y ${d}: la caja vale ${v.c} · ${d} = ${v.c * d} y la cometa, la mitad: ${p.A}.`; },
    lee: (v, p) => `$\\tfrac{${v.c} \\cdot ${p.L - v.c}}{2} = ${N(v.c * (p.L - v.c) / 2)}$`,
  });

  // 3 · El cantero y el camino: dos esquinas en la cerca y la tercera, una estaca sobre el camino de piedras.
  const EC = { x0: 30, y0: 196, u: 20 };
  const enCamino = (v, p) => v.y === v.x - p.k;
  tacto('estaca-camino', {
    guia: [['drag', 'Arrastra la estaca: el cantero cambia con ella.', DRAG]],
    pie: 'Arrastra la estaca del cantero.', alto: () => 226, vive: true,
    ini: () => ({ x: 2, y: 1 }),
    asas: () => [{ k: ['x', 'y'], min: [0, 1], max: [14, 8], paso: [1, 1], cara: XG.asa.xy, en: v => [EC.x0 + v.x * EC.u, EC.y0 - v.y * EC.u], de: (x, y) => [(x - EC.x0) / EC.u, (EC.y0 - y) / EC.u] }],
    ok: (v, p) => enCamino(v, p) && p.b * v.y === 2 * p.A,
    sol: p => { const y = 2 * p.A / p.b; return { x: y + p.k, y }; },
    texto: p => `la estaca a ${2 * p.A / p.b} m de la cerca, sobre el camino`,
    vivo: (v, p) => (enCamino(v, p) ? 'La estaca está sobre el camino.' : 'La estaca no está sobre el camino.'),
    dib(v, K, p, f, mem) {
      const { x0, y0, u } = EC, X = g => x0 + g * u, Y = g => y0 - g * u, r = mem.reloj || 0;
      let s = '';
      for (let i = 0; i <= 14; i++) s += K.l(X(i), Y(0), X(i), Y(8.6), 'ls');
      for (let j = 1; j <= 8; j++) s += K.l(X(0), Y(j), X(14), Y(j), 'ls');
      for (let g = p.k + 1; g <= 14; g++) if (g - p.k <= 8) s += elip(X(g), Y(g - p.k), 9, 6, 'fz');   // el camino de piedras
      s += K.p([[X(1), Y(0)], [X(1 + p.b), Y(0)], [X(v.x), Y(v.y)]], 'su');
      s += K.l(X(0) - 6, y0, X(14) + 6, y0, 'gr');
      for (let i = 0; i <= 14; i += 2) s += K.r(X(i) - 2, y0 - 6, 4, 12, 'fz', 1);   // la cerca
      s += K.c(X(1), y0, 5, 'fG') + K.c(X(1 + p.b), y0, 5, 'fG') + K.t(X(1 + p.b / 2), y0 + 18, `${p.b} m`, 's tg');
      s += K.l(X(v.x), Y(v.y), X(v.x), Y(v.y) - 14, 'gr');   // la estaca
      // Una mariposa que va y viene sobre el jardín.
      const mx = 268 + 26 * Math.sin(r * 0.9), my = 30 + 8 * Math.sin(r * 2.3), a = 4 + 2 * Math.sin(r * 9);
      s += K.p([[mx, my], [mx - 7, my - a], [mx - 7, my + a]], 'fF sn') + K.p([[mx, my], [mx + 7, my - a], [mx + 7, my + a]], 'fF sn');
      s += K.f(f, K.l(X(v.x), Y(v.y), X(v.x), y0, 'lf d') + K.t(X(v.x) + 6, (Y(v.y) + y0) / 2 + 4, `${N(v.y)} m`, 's tf', 'start')
        + K.t((X(1) + X(1 + p.b) + X(v.x)) / 3, (2 * y0 + Y(v.y)) / 3 + 4, `${N(p.b * v.y / 2)} m²`, 's ta'));
      return s;
    },
    aviso: (v, p) => `Tu cantero tiene base ${p.b} y altura ${N(v.y)} (la distancia de la estaca a la cerca): ${N(p.b * v.y / 2)} m².${enCamino(v, p) ? '' : ' Y la estaca no quedó en el camino.'}`,
    bien: (v, p) => `La altura es la distancia de la estaca a la cerca: ${p.b} · ${v.y} ÷ 2 = ${p.A}. Correr la estaca de lado no cambia el área.`,
    lee: (v, p) => `$\\tfrac{${p.b} \\cdot ${v.y}}{2} = ${N(p.b * v.y / 2)}$`,
  });

  // 4 · Las baldosas del patio: se ve una sola baldosa; al comprobar se cubre el patio entero.
  const BP = { x0: 50, y0: 40, k: 0.8 };
  tacto('baldosa-patio', {
    guia: [['drag', 'Arrastra la esquina de la baldosa: cambia su tamaño.', DRAG]],
    pie: 'Arrastra la esquina de la baldosa.', alto: () => 222,
    ini: () => ({ L: 50 }),
    asas: () => [{ k: 'L', min: 10, max: 60, paso: 5, cara: XG.asa.xy, en: v => [BP.x0 + v.L * BP.k, BP.y0 + v.L * BP.k], de: (x, y) => ((x - BP.x0) + (y - BP.y0)) / (2 * BP.k) }],
    ok: (v, p) => Math.abs((p.W / v.L) * (p.H / v.L) - p.n) < 1e-9,
    sol: p => ({ L: Math.sqrt(p.W * p.H / p.n) }),
    texto: p => `baldosas de ${Math.sqrt(p.W * p.H / p.n)} cm`,
    vivo: v => `baldosa de $${v.L}$ cm de lado`,
    dib(v, K, p, f) {
      const { x0, y0, k } = BP, W = p.W * k, H = p.H * k, l = v.L * k;
      let s = K.r(x0, y0, W, H, 'fc', 2);
      for (let m = 1; m <= p.W / 100; m++) s += K.l(x0 + m * 80, y0 - 10, x0 + m * 80, y0 - 4, 'lm') + K.t(x0 + m * 80, y0 - 14, `${m} m`, 's tm');
      for (let m = 1; m <= p.H / 100; m++) s += K.l(x0 - 10, y0 + m * 80, x0 - 4, y0 + m * 80, 'lm') + K.t(x0 - 12, y0 + m * 80 + 4, `${m} m`, 's tm', 'end');
      for (let c = 10; c < p.W; c += 10) s += K.l(x0 + c * k, y0 - 4, x0 + c * k, y0 - 1, 'lm');
      let g = '';
      for (let x = l; x < W - 0.5; x += l) g += K.l(x0 + x, y0, x0 + x, y0 + H, 'lr');
      for (let y = l; y < H - 0.5; y += l) g += K.l(x0, y0 + y, x0 + W, y0 + y, 'lr');
      s += K.f(f, g) + K.r(x0, y0, l, l, 'fa', 1);
      s += K.f(f, K.r(x0 + W / 2 - 52, y0 + H / 2 - 13, 104, 26, 'fc', 6) + K.t(x0 + W / 2, y0 + H / 2 + 5, `${N(p.W * p.H / v.L / v.L)} baldosas`, 's ta'));
      return s + K.t(x0 + W / 2, y0 + H + 20, `patio de ${p.W / 100} m por ${p.H / 100} m`, 's tm');
    },
    aviso: (v, p) => `Con baldosas de ${v.L} cm caben ${N(p.W / v.L)} por fila y ${N(p.H / v.L)} filas: ${N(p.W * p.H / v.L / v.L)} baldosas.`,
    bien: (v, p) => { const m2 = p.W * p.H / 10000, por = p.n / m2; return `${p.n} baldosas en ${N(m2)} m² son ${N(por)} por metro cuadrado: ${N(Math.sqrt(por))} por cada metro de lado, de 100 ÷ ${N(Math.sqrt(por))} = ${v.L} cm.`; },
    lee: (v, p) => `$\\tfrac{${p.W}}{${v.L}} \\cdot \\tfrac{${p.H}}{${v.L}} = ${N(p.W * p.H / v.L / v.L)}$`,
  });

  // 5 · El corral contra el río (ensayo): la cerca no cambia; se lanza y el pasto dice cuánto encierra.
  const CR = { cx: 170, top: 58, u: 11 };
  const frente = (v, p) => p.cerca - 2 * v.h;
  ensayo('corral-rio', {
    guia: [['drag', 'Arrastra la esquina del corral y toca ▶: se llena de pasto.', DRAG]],
    pie: 'Arrastra la esquina del corral y lánzalo.', alto: () => 236, ms: 1900, vive: true, intentos: 4,
    lanza: () => [312, 214],
    ini: () => ({ h: 1 }),
    asas: p => [{ k: 'h', min: 1, max: p.cerca / 2 - 1, paso: 1, cara: XG.asa.v, en: v => [CR.cx + frente(v, p) * CR.u / 2, CR.top + v.h * CR.u], de: (x, y) => (y - CR.top) / CR.u }],
    logra: (v, p) => v.h === p.cerca / 4,
    resultado: (v, p) => `Ese corral encierra ${N(frente(v, p) * v.h)} m² de pasto.`,
    sol: p => ({ h: p.cerca / 4 }),
    texto: p => `fondo ${p.cerca / 4} m y frente ${p.cerca / 2} m`,
    aviso: (v, p) => `Si el fondo es h, el frente es ${p.cerca} − 2h: no siempre gana el cuadrado. Prueba fondos vecinos y compara.`,
    bien: (v, p) => `Fondo ${v.h} y frente ${frente(v, p)}: ${frente(v, p) * v.h} m², el máximo. No es un cuadrado: el río ahorra un lado de cerca.`,
    lee: (v, p) => `$${N(frente(v, p))} \\cdot ${N(v.h)} = ${N(frente(v, p) * v.h)}$`,
    dib(v, K, p, t, mem) {
      const { cx, top, u } = CR, r = mem.reloj || 0, caja = (w, h) => [cx - w * u / 2, cx + w * u / 2, top + h * u];
      let s = K.r(0, 14, 340, top - 14, 'ag', 0) + ola(K, 0, 340, 28, 3, r * 2) + ola(K, 0, 340, 42, 2.5, r * 2 + 2) + K.l(0, top, 340, top, 'lm');
      s += K.t(18, 34, 'río', 's tm', 'start');
      mem.rastros.forEach(q => {
        const [a, b, y] = caja(frente(q.v, p), q.v.h);
        s += K.pl([[a, top], [a, y], [b, y], [b, top]], 'lm d rastro') + K.t(b + 4, y - 4, `${N(frente(q.v, p) * q.v.h)} m²`, 's tm rastro', 'start');
      });
      const w = frente(v, p), [a, b, y] = caja(w, v.h);
      if (t > 0) {
        const hh = (y - top) * t;
        s += K.r(a, top, b - a, hh, 'su', 0);
        if (t > 0.6) for (let k = 0; k < Math.min(6, Math.floor(w * v.h / 10)); k++) { const ox = a + 8 + (b - a - 16) * ((k * 37) % 100) / 100, oy = top + 8 + Math.max(0, hh - 16) * ((k * 61) % 100) / 100; s += elip(ox, oy, 6, 4, 'fc'); }
      }
      s += K.pl([[a, top], [a, y], [b, y], [b, top]], 'lg gr');
      for (let k = 0; k <= v.h; k += 2) s += K.r(a - 2, top + k * u - 3, 4, 6, 'fz', 1) + K.r(b - 2, top + k * u - 3, 4, 6, 'fz', 1);
      s += K.t(a - 6, (top + y) / 2 + 4, N(v.h), 's tg', 'end') + K.t(cx, y + 16, N(w), 's tg');
      if (t >= 1) s += K.r(cx - 38, (top + y) / 2 - 12, 76, 24, 'fc', 6) + K.t(cx, (top + y) / 2 + 5, `${N(w * v.h)} m²`, 'ta');
      s += K.c(30, 214, 12, 'fn') + K.c(30, 214, 7, 'fn') + K.t(48, 218, `${p.cerca} m de cerca`, 's tm', 'start');
      return s;
    },
  });

  // 6 · La huerta a escala (ensayo): la misma forma con más abono. Se lanza y el abono y la cerca se cuentan.
  const HE = { x0: 150, y0: 214, u: 13 };
  const mismaForma = (v, p) => v.w * p.b === v.h * p.a || v.w * p.a === v.h * p.b;
  ensayo('huerta-escala', {
    guia: [['drag', 'Arrastra la esquina de la huerta nueva y toca ▶ para abonarla.', DRAG]],
    pie: 'Arma la huerta nueva y lánzala.', alto: () => 240, ms: 1900,
    lanza: () => [312, 30],
    ini: () => ({ w: 1, h: 1 }),
    asas: () => [{ k: ['w', 'h'], min: [1, 1], max: [12, 10], paso: [1, 1], cara: XG.asa.xy, en: v => [HE.x0 + v.w * HE.u, HE.y0 - v.h * HE.u], de: (x, y) => [(x - HE.x0) / HE.u, (HE.y0 - y) / HE.u] }],
    logra: (v, p) => v.w * v.h === p.a * p.b * p.k && mismaForma(v, p),
    resultado: (v, p) => `Tu huerta pidió ${N(v.w * v.h)} sacos de abono y ${N(2 * (v.w + v.h))} m de cerca${mismaForma(v, p) ? '' : ', y no tiene la forma de la de antes'}.`,
    sol: p => { const q = Math.sqrt(p.k); return { w: p.a * q, h: p.b * q }; },
    texto: p => { const q = Math.sqrt(p.k); return `${p.a * q} m por ${p.b * q} m`; },
    aviso: () => 'Misma forma quiere decir que los dos lados crecen por igual. Si cada lado se multiplica por un número, el abono se multiplica por ese número dos veces.',
    bien: (v, p) => `Lados por ${N(Math.sqrt(p.k))}: ${v.w} por ${v.h}. El abono se multiplica por ${p.k} (${v.w * v.h} sacos) y la cerca solo por ${N(Math.sqrt(p.k))} (${2 * (v.w + v.h)} m).`,
    lee: v => `$${N(v.w)} \\cdot ${N(v.h)} = ${N(v.w * v.h)}$ sacos`,
    dib(v, K, p, t, mem) {
      const { x0, y0, u } = HE;
      let s = K.l(18, y0, 330, y0, 'lm');
      // La huerta de antes, con lo que pidió.
      s += K.r(26, y0 - p.b * u, p.a * u, p.b * u, 'su', 2) + K.pl([[26, y0], [26, y0 - p.b * u], [26 + p.a * u, y0 - p.b * u], [26 + p.a * u, y0]], 'lg');
      s += K.t(26 + p.a * u / 2, y0 + 16, p.a, 's tm') + K.t(22, y0 - p.b * u / 2 + 4, p.b, 's tm', 'end');
      s += K.t(22, y0 - p.b * u - 30, `antes: ${p.a * p.b} sacos`, 's tg', 'start') + K.t(22, y0 - p.b * u - 14, `y ${2 * (p.a + p.b)} m de cerca`, 's tg', 'start');
      mem.rastros.forEach(q => { s += K.r(x0, y0 - q.v.h * u, q.v.w * u, q.v.h * u, 'fn d rastro', 0) + K.t(x0 + q.v.w * u - 3, y0 - q.v.h * u + 12, `${N(q.v.w * q.v.h)}`, 's tm rastro', 'end'); });
      const W = v.w * u, H = v.h * u, cw = Math.round(v.w), ch = Math.round(v.h);
      s += K.r(x0, y0 - H, W, H, 'su', 2);
      if (t > 0) {
        const ver = Math.floor(cw * ch * t);
        for (let k = 0; k < ver; k++) { const i = k % cw, j = Math.floor(k / cw); s += K.c(x0 + (i + 0.5) * u, y0 - (j + 0.5) * u, 3, 'fz sn'); }
        s += K.f(cl(t * 2 - 1), K.pl([[x0, y0], [x0, y0 - H], [x0 + W, y0 - H], [x0 + W, y0], [x0, y0]], 'lg gr'));
      } else s += K.pl([[x0, y0], [x0, y0 - H], [x0 + W, y0 - H], [x0 + W, y0]], 'la');
      s += K.t(x0 + W / 2, y0 + 16, N(v.w), 's ta') + K.t(x0 - 4, y0 - H / 2 + 4, N(v.h), 's ta', 'end');
      if (t >= 1) { const ty = Math.max(14, y0 - H - 34); s += K.r(x0 + W / 2 - 54, ty, 108, 26, 'fc', 6) + K.t(x0 + W / 2, ty + 18, `${N(v.w * v.h)} sacos · ${N(2 * (v.w + v.h))} m`, 's ta'); }
      return s;
    },
  });

  // 7 · El abono justo (suelta): se sube la cantidad de sacos y, al soltar, el abono cae sobre el cantero.
  const AB = { gx: 304, g0: 206, gu: 4, cx: 140, cy: 120, u: 17 };
  const forma = t => {
    const { cx, cy, u } = AB;
    if (t.f === 'tri') return [[cx - t.b * u / 2, cy + t.h * u / 2], [cx + t.b * u / 2, cy + t.h * u / 2], [cx - t.b * u / 2 + t.b * u * 0.65, cy - t.h * u / 2]];
    if (t.f === 'trap') return [[cx - t.B * u / 2, cy + t.h * u / 2], [cx + t.B * u / 2, cy + t.h * u / 2], [cx + t.b * u / 2, cy - t.h * u / 2], [cx - t.b * u / 2, cy - t.h * u / 2]];
    return [[cx - t.d * u / 2, cy], [cx, cy - t.D * u / 2], [cx + t.d * u / 2, cy], [cx, cy + t.D * u / 2]];
  };
  const areaDe = t => (t.f === 'tri' ? t.b * t.h / 2 : t.f === 'trap' ? (t.B + t.b) / 2 * t.h : t.d * t.D / 2);
  XG.suelta('abono-lanza', {
    guia: [['drag', 'Sube el saco hasta los sacos que van y suéltalo: el abono cae.', DRAG]],
    pie: 'Sube los sacos y suelta.', alto: 236, ms: 1700,
    asa: () => ({ min: 0, max: 40, paso: 1, ini: 0, cara: XG.asa.v, en: x => [AB.gx, AB.g0 - x * AB.gu], de: (px, py) => (AB.g0 - py) / AB.gu }),
    meta: t => areaDe(t),
    dib(t, x, K, p, f) {
      const { gx, g0, gu, u, cx, cy } = AB, pts = forma(t), m = areaDe(t);
      let s = K.p(pts, 'su');
      if (f > 0) {
        const cub = cl(x / m) * cl(f * 1.4);
        s += `<polygon class="xf fz sn" opacity="${n2(0.7 * cub)}" points="${pts.map(q => q.map(n2).join(',')).join(' ')}"/>`;
        if (x > m && f > 0.5) for (let k = 0; k < Math.min(12, x - m); k++) s += K.c(250 + (k % 4) * 8, 200 - Math.floor(k / 4) * 8, 4, 'fz sn');
      }
      s += K.p(pts, 'fn');
      if (t.f === 'tri') s += K.t(cx, cy + t.h * u / 2 + 16, `${t.b} m`, 's tg') + K.l(pts[2][0], pts[2][1], pts[2][0], pts[0][1], 'lf d') + K.t(pts[2][0] + 6, cy + 4, `${t.h} m`, 's tf', 'start');
      else if (t.f === 'trap') s += K.t(cx, cy + t.h * u / 2 + 16, `${t.B} m`, 's tg') + K.t(cx, cy - t.h * u / 2 - 8, `${t.b} m`, 's tg') + K.l(cx, cy - t.h * u / 2, cx, cy + t.h * u / 2, 'lf d') + K.t(cx + 6, cy + 4, `${t.h} m`, 's tf', 'start');
      else s += K.l(pts[0][0], cy, pts[2][0], cy, 'lg d') + K.l(cx, pts[1][1], cx, pts[3][1], 'lf d') + K.t(pts[2][0] + 6, cy + 4, `${t.d} m`, 's tg', 'start') + K.t(cx + 6, pts[1][1] + 12, `${t.D} m`, 's tf', 'start');
      // La regla de los sacos.
      s += K.l(gx, g0, gx, g0 - 40 * gu, 'lm gr');
      for (let k = 0; k <= 40; k += 5) s += K.l(gx - 5, g0 - k * gu, gx + 5, g0 - k * gu, 'lm') + (k % 10 === 0 ? K.t(gx - 10, g0 - k * gu + 4, k, 's tm', 'end') : '');
      s += K.r(gx - 6, g0 - x * gu, 12, x * gu, 'fz', 2) + K.t(gx, g0 + 18, 'sacos', 's tm');
      return s + K.t(18, 226, 'un saco por metro cuadrado', 's tm', 'start');
    },
    falla: (t, x) => { const m = areaDe(t), e = (t.e || {})[x]; return `${x < m ? `Con ${x} sacos queda tierra sin abono.` : 'Sobran sacos: el abono se sale del cantero.'}${e ? ` ${e}` : ''}`; },
    cuenta: t => `${t.c} = ${areaDe(t)}`,
  });

  // ============================================================== Lección 2 · Figuras compuestas y círculos (pista y plaza)
  // 1 · La salida escalonada (ensayo): el carril de afuera es más largo en las curvas. Se adelanta su salida y corren.
  const PS = { cx: 170, cy: 112, xa: 95, xb: 245, R1: 48, R2: 64, xs: 110 };
  const vuelta = R => 2 * (PS.xb - PS.xa) + 2 * Math.PI * R;
  // Punto del carril de radio R a d px de la salida (sentido: por la recta de abajo hacia la derecha).
  const enCarril = (R, d) => {
    const { cy, xa, xb, xs } = PS, P = vuelta(R); let q = ((d % P) + P) % P;
    const tr = [xb - xs, Math.PI * R, xb - xa, Math.PI * R];
    if (q <= tr[0]) return [xs + q, cy + R]; q -= tr[0];
    if (q <= tr[1]) return at(xb, cy, R, -90 + q / R / GR); q -= tr[1];
    if (q <= tr[2]) return [xb - q, cy - R]; q -= tr[2];
    if (q <= tr[3]) return at(xa, cy, R, 90 + q / R / GR); q -= tr[3];
    return [xa + q, cy + R];
  };
  const pistaReal = p => ({ L1: 2 * p.recta + 2 * Math.PI * p.r, L2: 2 * p.recta + 2 * Math.PI * (p.r + p.g) });
  const marcaPi = p => Math.PI * vuelta(PS.R2) / pistaReal(p).L2;   // px que mide π metros en el carril de afuera
  ensayo('pista-escalonada', {
    guia: [['drag', 'Adelanta al corredor de afuera y toca ▶: corren la vuelta.', DRAG]],
    pie: 'Adelanta la salida del carril de afuera y lanza la carrera.', alto: () => 236, ms: 2600, vive: true, intentos: 3,
    lanza: () => [312, 214],
    ini: () => ({ s: 0 }),
    asas: p => [{ k: 's', min: 0, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [PS.xs + v.s * marcaPi(p), PS.cy + PS.R2], de: x => (x - PS.xs) / marcaPi(p) }],
    logra: (v, p) => v.s === 2 * p.g,
    resultado: (v, p) => { const d = 2 * p.g - v.s; return d > 0 ? `El de afuera llegó ${piS(d)} m detrás del de adentro.` : d < 0 ? `El de afuera llegó ${piS(-d)} m antes: le diste de más.` : 'Llegaron juntos a la meta.'; },
    sol: p => ({ s: 2 * p.g }),
    texto: p => `${piS(2 * p.g)} m de ventaja`,
    aviso: (v, p) => `Las rectas miden lo mismo. Las dos curvas de cada carril forman un círculo entero, y el de afuera tiene un radio ${p.g} m mayor.`,
    bien: (v, p) => `2π · ${p.r + p.g} − 2π · ${p.r} = 2π · ${p.g} = ${piS(2 * p.g)} m, unos ${N(2 * p.g * Math.PI)} m: con esa ventaja llegan juntos.`,
    lee: (v, p) => `$2\\pi \\cdot ${p.r + p.g} - 2\\pi \\cdot ${p.r} = ${piT(2 * p.g)}$`,
    dib(v, K, p, t, mem) {
      const { cx, cy, xa, xb, R1, R2, xs } = PS, r = mem.reloj || 0, mk = marcaPi(p), { L1, L2 } = pistaReal(p);
      const carril = (R, cls) => K.l(xa, cy + R, xb, cy + R, cls) + K.l(xa, cy - R, xb, cy - R, cls) + K.arc(xb, cy, R, -90, 90, cls) + K.arc(xa, cy, R, 90, 270, cls);
      let s = K.r(xa, cy - R1 + 8, xb - xa, 2 * R1 - 16, 'su sn', 0) + K.c(xa, cy, R1 - 8, 'su sn') + K.c(xb, cy, R1 - 8, 'su sn');
      s += carril(R2 + 8, 'lm') + carril(R1 - 8, 'lm') + carril((R1 + R2) / 2, 'ls');
      s += K.l(xs, cy + R1 - 8, xs, cy + R2 + 8, 'gr');   // salida y meta
      for (let k = 1; k <= p.max; k++) s += K.l(xs + k * mk, cy + R2 + 8, xs + k * mk, cy + R2 + (k % 4 ? 11 : 14), 'lm') + (k % 4 === 0 ? K.t(xs + k * mk, cy + R2 + 26, piS(k), 's tm') : '');
      // La bandera de la meta, que ondea.
      const fy = cy + R1 - 30, o = Math.sin(r * 4) * 3;
      s += K.l(xs, cy + R1 - 8, xs, fy, 'lm') + K.p([[xs, fy], [xs + 16, fy + 4 + o], [xs, fy + 10]], 'fF sn');
      mem.rastros.forEach(q => { const [x, y] = enCarril(R2, q.v.s * mk); s += K.c(x, y, 6, 'fA rastro'); });
      const T2 = L2 - v.s * Math.PI, tau = t * Math.max(L1, T2);
      const d1 = Math.min(tau, L1) / L1 * vuelta(R1), d2 = (v.s * Math.PI + Math.min(tau, T2)) / L2 * vuelta(R2);
      const [x1, y1] = enCarril(R1, d1), [x2, y2] = enCarril(R2, d2);
      s += K.c(x1, y1, 7, 'fG') + K.c(x2, y2, 7, 'fA');
      if (t >= 1) {
        const dif = 2 * p.g - v.s;
        s += K.r(cx - 70, cy - 14, 140, 28, 'fc', 6) + K.t(cx, cy + 5, dif === 0 ? 'empate' : dif > 0 ? `afuera: −${piS(dif)} m` : `afuera: +${piS(-dif)} m`, 's ta');
      }
      return s + K.t(18, 228, `carril de afuera: ${p.g} m más lejos del centro`, 's tm', 'start');
    },
  });

  // 2 · La plaza y la fuente: el borde decide el radio grande; el andén, lo que queda al quitar la fuente.
  const PF = { cx: 170, cy: 120, u: 10 };
  tacto('plaza-fuente', {
    guia: [['drag', 'Arrastra el borde de la plaza y el de la fuente.', DRAG]],
    pie: 'Arrastra el borde de la plaza (derecha) y el de la fuente (izquierda).', alto: () => 240, vive: true,
    ini: () => ({ R: 9, r: 1 }),
    asas: () => [
      { k: 'R', min: 1, max: 10, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [PF.cx + v.R * PF.u, PF.cy], de: x => (x - PF.cx) / PF.u, limita: v => v.r < v.R },
      { k: 'r', min: 1, max: 9, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [PF.cx - v.r * PF.u, PF.cy], de: x => (PF.cx - x) / PF.u, limita: v => v.r < v.R }],
    ok: (v, p) => 2 * v.R === p.borde && v.R * v.R - v.r * v.r === p.anden,
    sol: p => ({ R: p.borde / 2, r: Math.sqrt(p.borde * p.borde / 4 - p.anden) }),
    texto: p => `plaza de radio ${p.borde / 2} y fuente de radio ${Math.sqrt(p.borde * p.borde / 4 - p.anden)}`,
    vivo: v => `plaza de radio $${N(v.R)}$ y fuente de radio $${N(v.r)}$`,
    dib(v, K, p, f, mem) {
      const { cx, cy, u } = PF, R = v.R * u, r = v.r * u, t = mem.reloj || 0;
      let s = K.c(cx, cy, R, 'fz');
      for (let g = 0; g < 360; g += 30) { const [a, b] = at(cx, cy, r, g), [c, d] = at(cx, cy, R, g); s += K.l(a, b, c, d, 'lr'); }
      [45, 135, 225, 315].forEach(g => { const [a, b] = at(cx, cy, (R + r) / 2, g); if (R - r > 14) s += K.c(a, b, 3, 'fG sn'); });
      s += K.c(cx, cy, r, 'ag');
      for (let k = 0; k < 3; k++) s += K.c(cx, cy, r * (0.25 + ((t * 0.45 + k / 3) % 1) * 0.7), 'fn lr');
      s += K.c(cx, cy, 3, 'fk') + K.l(cx, cy, cx + R, cy, 'lg d') + K.l(cx, cy, cx - r, cy, 'la d');
      const ty = cy - R - 8 < 14 ? cy + R + 16 : cy - R - 8;
      s += K.f(f, K.c(cx, cy, R, 'fn lg gr') + K.t(cx, ty, `borde ${piS(2 * v.R)}`, 's tg')
        + K.r(cx - 44, cy + (R + r) / 2 - 10, 88, 20, 'fc', 5) + K.t(cx, cy + (R + r) / 2 + 5, `andén ${piS(v.R * v.R - v.r * v.r)}`, 's ta'));
      return s;
    },
    aviso: v => `Tu plaza tiene ${piS(2 * v.R)} de borde y su andén mide ${piS(v.R * v.R - v.r * v.r)}: el andén es la plaza menos la fuente.`,
    bien: (v, p) => `Borde ${piS(p.borde)}: radio ${v.R}. Plaza ${piS(v.R * v.R)} menos fuente ${piS(v.r * v.r)} deja ${piS(p.anden)} de andén.`,
    lee: v => `$\\pi \\cdot ${v.R}^2 - \\pi \\cdot ${v.r}^2 = ${piT(v.R * v.R - v.r * v.r)}$`,
  });

  // 3 · El aspersor: un sector que moja un área y tiene un borde curvo; dos manijas, el ángulo y el alcance.
  const AS = { cx: 170, cy: 126, u: 11, dial: 114 };
  const angDe = (x, y) => { let g = Math.atan2(AS.cy - y, x - AS.cx) / GR; if (g <= 0.0001) g += 360; return g; };
  tacto('aspersor-sector', {
    guia: [['drag', 'Gira el aspersor por el borde y arrastra su alcance.', DRAG]],
    pie: 'Arrastra el ángulo por el borde y el alcance por dentro.', alto: () => 246, vive: true,
    ini: () => ({ t: 60, r: 2 }),
    asas: () => [
      { k: 't', min: 15, max: 360, paso: 15, en: v => at(AS.cx, AS.cy, AS.dial, v.t), de: (x, y) => angDe(x, y) },
      { k: 'r', min: 1, max: 10, paso: 1, cara: XG.asa.xy, en: v => at(AS.cx, AS.cy, v.r * AS.u, v.t / 2), de: (x, y) => Math.hypot(x - AS.cx, y - AS.cy) / AS.u }],
    ok: (v, p) => v.t * v.r === 180 * p.arco && v.t * v.r * v.r === 360 * p.area,
    sol: p => { const r = 2 * p.area / p.arco; return { t: 180 * p.arco / r, r }; },
    texto: p => { const r = 2 * p.area / p.arco; return `${180 * p.arco / r}° y ${r} m de alcance`; },
    vivo: v => `abierto $${v.t}^\\circ$ y alcance $${N(v.r)}$ m`,
    dib(v, K, p, f, mem) {
      const { cx, cy, u, dial } = AS, R = v.r * u, t = mem.reloj || 0;
      let s = K.c(cx, cy, dial, 'fn ls');
      for (let g = 0; g < 360; g += 45) { const [a, b] = at(cx, cy, dial - 5, g), [c, d] = at(cx, cy, dial + 5, g); s += K.l(a, b, c, d, 'lm'); }
      s += K.sec(cx, cy, R, 0, v.t, 'ag');
      for (let k = 0; k < 3; k++) { const rr = R * ((t * 0.5 + k / 3) % 1); if (rr > 4) s += K.arc(cx, cy, rr, 0, v.t, 'la d'); }
      s += K.l(cx, cy, cx + R, cy, 'lm') + K.l(cx, cy, ...at(cx, cy, R, v.t), 'lm');
      s += K.l(cx, cy, ...at(cx, cy, dial, v.t), 'ls d') + K.c(cx, cy, 6, 'fk');
      const [ax, ay] = at(cx, cy, R / 2, v.t / 2), [bx, by] = at(cx, cy, R + 16, v.t / 2);
      s += K.f(f, K.arc(cx, cy, R, 0, v.t, 'lg gr') + K.t(ax, ay + 4, piS(n2(v.t * v.r * v.r / 360)), 's ta') + K.t(bx, by + 4, piS(n2(v.t * v.r / 180)), 's tg'));
      return s;
    },
    aviso: v => `Ese riego moja ${piS(n2(v.t * v.r * v.r / 360))} m² y su borde curvo mide ${piS(n2(v.t * v.r / 180))} m.`,
    bien: (v, p) => `Área entre arco da r ÷ 2, así que r = ${v.r}. El círculo entero mide ${piS(v.r * v.r)}; ${v.t}° es la parte que deja ${piS(p.area)} de área y ${piS(p.arco)} de borde.`,
    lee: v => `$\\tfrac{${v.t}}{360} \\cdot \\pi \\cdot ${v.r}^2 = ${piT(n2(v.t * v.r * v.r / 360))}$`,
  });

  // 4 · La cabra y el granero (ensayo): amarrada a la esquina, el granero le tapa un cuarto de vuelta.
  const CB = { px: 150, py: 104, u: 12 };
  ensayo('cabra-cuerda', {
    guia: [['drag', 'Estira la cuerda de la cabra y toca ▶: sale a comer.', DRAG]],
    pie: 'Ajusta la cuerda y suelta a la cabra.', alto: () => 236, ms: 2400, vive: true, intentos: 3,
    lanza: () => [312, 214],
    ini: () => ({ L: 1 }),
    asas: p => [{ k: 'L', min: 1, max: p.lado, paso: 1, cara: XG.asa.xy, en: v => [CB.px + v.L * CB.u * Math.SQRT1_2, CB.py + v.L * CB.u * Math.SQRT1_2], de: (x, y) => Math.hypot(x - CB.px, y - CB.py) / CB.u }],
    logra: (v, p) => 3 * v.L * v.L === 4 * p.area,
    resultado: v => `La cabra comió ${piS(n2(0.75 * v.L * v.L))} m² de pasto.`,
    sol: p => ({ L: Math.sqrt(4 * p.area / 3) }),
    texto: p => `una cuerda de ${Math.sqrt(4 * p.area / 3)} m`,
    aviso: () => 'El granero le tapa a la cabra un cuarto de vuelta: come tres cuartos de un círculo cuyo radio es la cuerda.',
    bien: (v, p) => `¾ · π · ${v.L}² = ¾ · ${v.L * v.L}π = ${piS(p.area)}. Sin el granero comería ${piS(v.L * v.L)}.`,
    lee: v => `$\\tfrac34 \\cdot \\pi \\cdot ${N(v.L)}^2 = ${piT(n2(0.75 * v.L * v.L))}$`,
    dib(v, K, p, t, mem) {
      const { px, py, u } = CB, r = mem.reloj || 0, L = v.L * u, side = p.lado * u;
      let s = '';
      for (let k = 0; k < 6; k++) { const xx = 214 + (k * 19) % 100, yy = 30 + (k * 23) % 60, o = Math.sin(r * 2 + k) * 2; s += K.l(xx, yy, xx + o, yy - 7, 'lo'); }
      mem.rastros.forEach(q => { s += K.arc(px, py, q.v.L * u, 180, 450, 'lm d rastro'); });
      if (t > 0) s += K.sec(px, py, L, 180, 180 + 270 * t, 'su');
      s += K.r(px - side, py - side, side, side, 'fc', 2) + K.l(px - side, py - side, px, py, 'lm') + K.l(px, py - side, px - side, py, 'lm');
      s += K.t(px - side / 2, py - side / 2 + 4, 'granero', 's tm');
      const g = t > 0 ? 180 + 270 * t : -45, [gx, gy] = at(px, py, L, g), bob = t > 0 ? 0 : Math.sin(r * 3) * 1.5;
      s += K.l(px, py, gx, gy + bob, 'lg') + K.c(px, py, 4, 'fk');
      s += elip(gx, gy + bob, 9, 6, 'fc') + K.c(gx + 7, gy - 4 + bob, 4, 'fc') + K.l(gx + 9, gy - 8 + bob, gx + 12, gy - 12 + bob, 'lm');
      if (t >= 1) s += K.r(px + 14, py + 20, 80, 24, 'fc', 6) + K.t(px + 54, py + 37, `${piS(n2(0.75 * v.L * v.L))} m²`, 's ta');
      return s + K.t(18, 226, `granero de ${p.lado} m de lado`, 's tm', 'start');
    },
  });

  // 5 · El marco de la ventana: rectángulo y medio círculo. Solo el borde de afuera lleva varilla.
  const MV = { cx: 170, y0: 232, u: 11 };
  tacto('marco-ventana', {
    guia: [['drag', 'Arrastra la esquina de la ventana: cambian su ancho y su alto.', DRAG]],
    pie: 'Arrastra la esquina de la ventana.', alto: () => 250,
    ini: () => ({ w: 2, h: 2 }),
    asas: () => [{ k: ['w', 'h'], min: [2, 1], max: [12, 10], paso: [2, 1], cara: XG.asa.xy, en: v => [MV.cx + v.w * MV.u / 2, MV.y0 - v.h * MV.u], de: (x, y) => [(x - MV.cx) * 2 / MV.u, (MV.y0 - y) / MV.u] }],
    ok: (v, p) => v.w + 2 * v.h === p.recto && v.w === 2 * p.curvo,
    sol: p => ({ w: 2 * p.curvo, h: (p.recto - 2 * p.curvo) / 2 }),
    texto: p => `${2 * p.curvo} de ancho y ${(p.recto - 2 * p.curvo) / 2} de alto`,
    vivo: v => `$${N(v.w)}$ de ancho y $${N(v.h)}$ de alto (sin el arco)`,
    dib(v, K, p, f) {
      const { cx, y0, u } = MV, W = v.w * u, H = v.h * u, R = W / 2, yt = y0 - H;
      let s = '';
      for (let y = y0, row = 0; y > 10; y -= 16, row++) { s += K.l(10, y, 330, y, 'ls'); for (let x = 10 + (row % 2) * 24; x < 330; x += 48) s += K.l(x, y, x, y - 16, 'ls'); }
      s += K.r(cx - W / 2, yt, W, H, 'ag', 0) + K.sec(cx, yt, R, 0, 180, 'ag');
      s += K.l(cx - W / 2, yt, cx + W / 2, yt, 'lm d') + K.l(cx, yt - R, cx, y0, 'lm');
      s += K.pl([[cx - W / 2, yt], [cx - W / 2, y0], [cx + W / 2, y0], [cx + W / 2, yt]], 'lg gr') + K.arc(cx, yt, R, 0, 180, 'lg gr');
      s += K.t(cx + W / 2 + 8, yt + H / 2 + 4, N(v.h), 's tg', 'start');
      const ty = yt - R - 34 < 4 ? y0 - 30 : yt - R - 34;
      s += K.f(f, K.r(cx - 70, ty, 140, 24, 'fc', 6) + K.t(cx, ty + 17, `varilla ${N(v.w + 2 * v.h)} + ${piS(v.w / 2)}`, 's ta'));
      return s;
    },
    aviso: v => `Tu marco lleva ${N(v.w + 2 * v.h)} de varilla recta y ${piS(v.w / 2)} de curva: el arco es media vuelta de radio ${N(v.w / 2)}, y la línea bajo el arco no lleva varilla.`,
    bien: (v, p) => `Media vuelta de radio ${v.w / 2} mide ${piS(p.curvo)}; lo recto: ${v.w} + ${v.h} + ${v.h} = ${p.recto}. El lado bajo el arco no se cuenta.`,
    lee: v => `$${v.w} + 2 \\cdot ${v.h} + \\pi \\cdot ${N(v.w / 2)}$`,
  });

  // 6 · El patio de la casa: el patio quita piso, pero sus dos paredes de fondo agregan contorno.
  const PP = { x0: 60, x1: 280, y0: 30, y1: 206, cx: 170, u: 22 };
  const solPP = p => { const d = (p.contorno - 2 * (p.W + p.H)) / 2; return { a: (p.W * p.H - p.piso) / d, d }; };
  tacto('plano-patio', {
    guia: [['drag', 'Arrastra la esquina del patio: cambian su ancho y su fondo.', DRAG]],
    pie: 'Arrastra la esquina del patio.', alto: () => 236,
    ini: () => ({ a: 2, d: 1 }),
    asas: () => [{ k: ['a', 'd'], min: [2, 1], max: [8, 6], paso: [1, 1], cara: XG.asa.xy, en: v => [PP.cx + v.a * PP.u / 2, PP.y1 - v.d * PP.u], de: (x, y) => [(x - PP.cx) * 2 / PP.u, (PP.y1 - y) / PP.u] }],
    ok: (v, p) => p.W * p.H - v.a * v.d === p.piso && 2 * (p.W + p.H) + 2 * v.d === p.contorno,
    sol: solPP,
    texto: p => { const s = solPP(p); return `patio de ${s.a} m por ${s.d} m`; },
    vivo: v => `patio de $${N(v.a)}$ m por $${N(v.d)}$ m`,
    dib(v, K, p, f) {
      const { x0, x1, y0, y1, cx, u } = PP, a = v.a * u / 2, d = v.d * u;
      const casa = [[x0, y0], [x1, y0], [x1, y1], [cx + a, y1], [cx + a, y1 - d], [cx - a, y1 - d], [cx - a, y1], [x0, y1]];
      let s = K.p(casa, 'fc') + K.l(x0, 100, 132, 100, 'lm') + K.l(214, y0, 214, 100, 'lm');
      s += K.r(cx - a, y1 - d, 2 * a, d, 'su', 0) + K.c(cx, y1 - d / 2, Math.min(12, d / 2.6), 'fo');
      s += K.pl(casa.concat([casa[0]]), 'gr');
      s += K.t((x0 + x1) / 2, y0 - 8, `${p.W} m`, 's tm') + K.t(x1 + 8, (y0 + y1) / 2 + 4, `${p.H} m`, 's tm', 'start');
      s += K.f(f, K.pl(casa.concat([casa[0]]), 'lg gr') + K.r(x0 + 10, 44, 116, 42, 'fc', 6) + K.t(x0 + 68, 61, `piso ${N(p.W * p.H - v.a * v.d)} m²`, 's ta') + K.t(x0 + 68, 78, `contorno ${N(2 * (p.W + p.H) + 2 * v.d)} m`, 's tg'));
      return s;
    },
    aviso: (v, p) => `Ese plano tiene ${N(p.W * p.H - v.a * v.d)} m² de piso y ${N(2 * (p.W + p.H) + 2 * v.d)} m de contorno: el patio quita piso, pero sus dos paredes de fondo agregan contorno.`,
    bien: (v, p) => `Contorno ${2 * (p.W + p.H)} + 2 · ${v.d} = ${p.contorno} (las dos paredes del patio). Piso ${p.W * p.H} − ${v.a} · ${v.d} = ${p.piso}.`,
    lee: (v, p) => `$${p.W * p.H} - ${v.a} \\cdot ${v.d} = ${p.W * p.H - v.a * v.d}$`,
  });

  // 7 · La rueda de medir (suelta): se marcan las vueltas y, al soltar, la rueda rueda por el camino curvo.
  const OD = { cx: 170, cy: 104, R: 70, x0: 40, y: 214, u: 22 };
  XG.suelta('odometro-rueda', {
    guia: [['drag', 'Corre la marca hasta las vueltas que necesita y suelta la rueda.', DRAG]],
    pie: 'Marca las vueltas y suelta la rueda.', alto: 236, ms: 2200,
    asa: () => ({ min: 0, max: 12, paso: 1, ini: 0, cara: XG.asa.h, en: n => [OD.x0 + n * OD.u, OD.y], de: px => (px - OD.x0) / OD.u }),
    meta: t => t.L / t.c,
    dib(t, n, K, p, f) {
      const { cx, cy, R, x0, y, u } = OD, a0 = -90, a1 = -90 + 360 * t.frac, rw = 13;
      let s = K.c(cx, cy, R - 10, 'su') + K.arc(cx, cy, R, a0, a1, 'lg gr');
      const [fx, fy] = at(cx, cy, R, a1);
      s += K.l(fx, fy, fx, fy - 22, 'lm') + K.p([[fx, fy - 22], [fx + 14, fy - 18], [fx, fy - 13]], 'fF sn');
      const avance = f > 0 ? cl(f) * n * t.c / t.L : 0, g = a0 + 360 * t.frac * avance, [wx, wy] = at(cx, cy, R + rw, g), giro = f > 0 ? n * 360 * cl(f) : 0;
      s += K.c(wx, wy, rw, 'fc') + K.c(wx, wy, 2.5, 'fk');
      for (let k = 0; k < 3; k++) { const [a, b] = at(wx, wy, rw, giro + k * 120); s += K.l(wx, wy, a, b, 'lm'); }
      s += K.l(x0, y, x0 + 12 * u, y, 'lm gr');
      for (let k = 0; k <= 12; k++) s += K.l(x0 + k * u, y - 4, x0 + k * u, y + 4, 'lm') + (k % 2 === 0 ? K.t(x0 + k * u, y + 19, k, 's tm') : '');
      s += K.r(x0, y - 3, n * u, 6, 'fa', 2) + K.t(x0 + 12 * u + 6, y - 8, 'vueltas', 's tm', 'end');
      return s;
    },
    falla: (t, n) => { const m = t.L / t.c, e = (t.e || {})[n]; return `Con ${n} vueltas ${n < m ? 'se quedó corta' : 'se pasó'}. Compara lo que avanza una vuelta (el borde de la rueda) con lo que mide el camino.${e ? ` ${e}` : ''}`; },
    cuenta: t => `\\dfrac{${piT(t.L)}}{${piT(t.c)}} = ${t.L / t.c}`,
  });

  // ==================================================================== Lección 3 · Volumen y capacidad (tanques y piscinas)
  // 1 · El grifo y la alarma (ensayo): se da la altura del tanque y se abre el grifo; la alarma suena a su hora.
  const GA = { cx: 160, yb: 218, u: 13, rx: 14 };
  ensayo('grifo-alarma', {
    guia: [['drag', 'Sube el borde del tanque y toca ▶: se abre el grifo.', DRAG]],
    pie: 'Dale la altura al tanque y abre el grifo.', alto: () => 244, ms: 2600, vive: true, intentos: 3,
    lanza: () => [312, 222],
    ini: () => ({ h: 1 }),
    asas: () => [{ k: 'h', min: 1, max: 12, paso: 1, cara: XG.asa.v, en: v => [GA.cx, GA.yb - v.h * GA.u], de: (x, y) => (GA.yb - y) / GA.u }],
    logra: (v, p) => v.h * p.r * p.r === p.caudal * p.min,
    resultado: (v, p) => { const lleno = v.h * p.r * p.r / p.caudal; return lleno < p.min ? `Se llenó a los ${N(lleno)} minutos y siguió botando agua hasta la alarma.` : lleno > p.min ? `Sonó la alarma con el agua a ${N(p.caudal * p.min / (p.r * p.r))} dm de ${N(v.h)}: le faltó.` : 'Se llenó justo cuando sonó la alarma.'; },
    sol: p => ({ h: p.caudal * p.min / (p.r * p.r) }),
    texto: p => `${p.caudal * p.min / (p.r * p.r)} dm de alto`,
    aviso: (v, p) => `La base mide π · ${p.r}² = ${piS(p.r * p.r)}; en ${p.min} minutos entran ${p.min} · ${piS(p.caudal)} = ${piS(p.min * p.caudal)}. La altura es cuántas capas de ${piS(p.r * p.r)} caben.`,
    bien: (v, p) => `${piS(p.min * p.caudal)} ÷ ${piS(p.r * p.r)} = ${v.h} dm: el tanque se llena justo con la alarma.`,
    lee: (v, p) => `$\\pi \\cdot ${p.r}^2 \\cdot ${N(v.h)} = ${piT(n2(p.r * p.r * v.h))}$`,
    dib(v, K, p, t, mem) {
      const { cx, yb, u, rx } = GA, R = p.r * rx, H = v.h * u, r = mem.reloj || 0, nivel = p.caudal * p.min * t / (p.r * p.r), lleno = Math.min(nivel, v.h) * u, bota = nivel > v.h;
      let s = K.l(20, yb + 8, 250, yb + 8, 'lm');
      mem.rastros.forEach(q => { s += elipL(cx, yb - q.v.h * u, R, 8, 'lm d rastro'); });
      s += cil(K, cx, yb, R, H, 'fc', t > 0 ? lleno : 0);
      if (bota && t > 0) s += K.l(cx - R, yb - H, cx - R - 6, yb + 6, 'la d xv-fluye') + K.l(cx + R, yb - H, cx + R + 6, yb + 6, 'la d xv-fluye') + elip(cx, yb + 10, R + 30 * cl((nivel - v.h) / 4), 4, 'ag');
      // El grifo y su chorro (solo corre al lanzar; antes gotea).
      s += K.r(50, 30, 70, 10, 'fz', 3) + K.r(110, 30, 10, 22, 'fz', 2);
      if (t > 0 && t < 1) s += `<line class="xl la xv-fluye" x1="115" y1="52" x2="115" y2="${n2(yb - lleno)}" style="stroke-width:4"/>`;
      else s += K.c(115, 56 + ((r * 40) % 30), 2.5, 'fA sn');
      s += K.t(52, 22, `${piS(p.caudal)} L por minuto`, 's tm', 'start');
      s += K.t(cx, yb + 24, `radio ${p.r} dm`, 's tm') + K.t(cx + R + 8, yb - H / 2 + 4, N(v.h), 's ta', 'start');
      // El reloj: la manecilla va de 0 a la alarma.
      const kx = 286, ky = 70, kr = 30;
      s += K.c(kx, ky, kr, 'fc') + K.t(kx, ky + kr + 16, `alarma: ${p.min} min`, 's tm');
      for (let k = 0; k < 12; k++) { const [a, b] = at(kx, ky, kr - 4, 90 - k * 30), [c, d] = at(kx, ky, kr, 90 - k * 30); s += K.l(a, b, c, d, 'lm'); }
      s += K.l(kx, ky, ...at(kx, ky, kr - 8, 90 - 360 * t), 'la gr');
      if (t >= 1) for (let k = 0; k < 3; k++) s += K.arc(kx, ky, kr + 6 + k * 5, 30 + k * 6, 150 - k * 6, 'lf');
      return s;
    },
  });

  // 2 · Dos conos y un vaso: se vacían los dos conos; el vaso debe quedar justo lleno.
  const CV = { yb: 210, u: 8, rx: 22 };
  tacto('conos-vaso', {
    guia: [['drag', 'Sube el borde del vaso hasta la altura que te parezca.', DRAG]],
    pie: 'Dale al vaso su altura.', alto: () => 236,
    ini: () => ({ h: 1 }),
    asas: p => [{ k: 'h', min: 1, max: p.a + p.b, paso: 1, cara: XG.asa.v, en: v => [250, CV.yb - v.h * CV.u], de: (x, y) => (CV.yb - y) / CV.u }],
    ok: (v, p) => 3 * v.h === p.a + p.b,
    sol: p => ({ h: (p.a + p.b) / 3 }),
    texto: p => `un vaso de ${(p.a + p.b) / 3} de alto`,
    vivo: v => `vaso de $${N(v.h)}$ de alto`,
    dib(v, K, p, f) {
      const { yb, u, rx } = CV, cono = (cx, H, frac) => {
        const top = yb - H * u, q = Math.cbrt(cl(frac));   // el agua que queda: un cono pequeño en la punta
        let s = K.p([[cx - rx, top], [cx + rx, top], [cx, yb]], 'fc');
        if (q > 0.01) s += K.p([[cx - rx * q, yb - H * u * q], [cx + rx * q, yb - H * u * q], [cx, yb]], 'ag2');
        return s + elipL(cx, top, rx, 6, '') + K.l(cx - 8, yb + 6, cx + 8, yb + 6, 'gr') + K.t(cx, top - 10, N(H), 's tg');
      };
      const vaciar = cl(f * 1.3), sube = (p.a + p.b) / 3 * vaciar, nivel = Math.min(sube, v.h), sobra = sube - v.h;
      let s = K.l(16, yb + 10, 324, yb + 10, 'lm');
      s += cono(52, p.a, 1 - vaciar) + cono(122, p.b, 1 - vaciar);
      s += cil(K, 250, yb, rx, v.h * u, 'fc', nivel * u, 6);
      if (sobra > 0.01 && f > 0.3) s += K.l(250 + rx, yb - v.h * u, 250 + rx + 6, yb + 8, 'la d') + elip(250, yb + 12, rx + 4 + sobra * 3, 3, 'ag');
      s += K.t(250 + rx + 8, yb - v.h * u / 2 + 4, N(v.h), 's ta', 'start') + K.t(87, yb + 26, 'conos de igual base', 's tm') + K.t(250, yb + 26, 'vaso', 's tm');
      return s;
    },
    aviso: (v, p) => `Cada cono llena la tercera parte de un vaso de su misma base y su misma altura. Tu vaso mide ${N(v.h)}: mira si los dos conos lo llenan, lo dejan corto o lo rebosan.`,
    bien: (v, p) => `${p.a} ÷ 3 = ${p.a / 3} y ${p.b} ÷ 3 = ${p.b / 3}: el agua sube ${v.h} y el vaso de ${v.h} queda justo lleno.`,
    lee: (v, p) => `$\\tfrac{${p.a}}{3} + \\tfrac{${p.b}}{3} = ${N((p.a + p.b) / 3)}$`,
  });

  // 3 · La piedra en la pecera: se ajusta la piedra cúbica; al comprobar baja y el agua sube (o no) hasta la marca.
  const PZ = { x0: 26, yb: 230, u: 6, kx: 266, ky: 44 };
  tacto('piedra-pecera', {
    guia: [['drag', 'Arrastra la esquina de la piedra: cambia su tamaño.', DRAG]],
    pie: 'Ajusta el tamaño de la piedra.', alto: () => 244, vive: true, ms: 1800,
    ini: () => ({ a: 4 }),
    asas: () => [{ k: 'a', min: 2, max: 14, paso: 1, cara: XG.asa.xy, en: v => [PZ.kx + v.a * PZ.u / 2, PZ.ky + v.a * PZ.u], de: (x, y) => ((x - PZ.kx) / (PZ.u / 2) + (y - PZ.ky) / PZ.u) / 2 }],
    ok: (v, p) => v.a * v.a * v.a === p.A * p.B * p.sube,
    sol: p => ({ a: Math.round(Math.cbrt(p.A * p.B * p.sube)) }),
    texto: p => `una piedra de ${Math.round(Math.cbrt(p.A * p.B * p.sube))} cm de arista`,
    vivo: v => `piedra de $${N(v.a)}$ cm de arista`,
    dib(v, K, p, f, mem) {
      const { x0, yb, u, kx, ky } = PZ, W = p.A * u, Ht = 30 * u, r = mem.reloj || 0, lado = v.a * u;
      const baja = cl(f * 2), hunde = cl(f * 2 - 1), sube = v.a * v.a * v.a / (p.A * p.B) * hunde, nivel = Math.min(p.agua + sube, 30), ys = yb - nivel * u;
      const pxC = kx + (x0 + W / 2 - kx) * baja, pyTop = ky + ((yb - lado) - ky) * hunde;
      let s = K.r(x0, ys, W, yb - ys, 'ag', 0) + ola(K, x0, x0 + W, ys, 1.6, r * 2.4, 'la', 10);
      const fx = x0 + 16 + ((r * 18) % (W - 34));
      s += elip(fx, yb - 30, 7, 4, 'fG sn') + K.p([[fx - 7, yb - 30], [fx - 13, yb - 35], [fx - 13, yb - 25]], 'fG sn');
      s += K.pl([[x0, yb - Ht], [x0, yb], [x0 + W, yb], [x0 + W, yb - Ht]], 'gr');
      const ym = yb - (p.agua + p.sube) * u;
      s += K.l(x0 + W - 14, ym, x0 + W + 8, ym, 'lf gr') + K.t(x0 + W + 10, ym + 4, 'marca', 's tf', 'start');
      s += K.t(x0 + W / 2, yb + 14, `fondo ${p.A} por ${p.B} cm`, 's tm');
      // La grúa y la piedra.
      s += K.l(190, 18, 330, 18, 'lm gr') + K.l(pxC, 18, pxC, pyTop, 'lm');
      s += K.r(pxC - lado / 2, pyTop, lado, lado, 'fz', 3);
      s += K.f(f > 0.95 ? 1 : 0, K.t(x0 + W / 2, ys - 8, `sube ${N(sube)} cm`, 's ta'));
      return s;
    },
    aviso: (v, p) => `Una piedra de ${v.a} cm ocupa ${mil(v.a ** 3)} cm³: en un fondo de ${p.A * p.B} cm² el agua sube ${N(v.a ** 3 / (p.A * p.B))} cm.`,
    bien: (v, p) => `La franja que sube mide ${p.A} · ${p.B} · ${p.sube} = ${mil(p.A * p.B * p.sube)} cm³. Un cubo de ${v.a} · ${v.a} · ${v.a} la ocupa justo.`,
    lee: v => `$${N(v.a)}^3 = ${mil(v.a ** 3).replace(' ', '\\,')}$ cm³`,
  });

  // 4 · Forrar la caja: guardar lo pedido y gastar el papel pedido, a la vez.
  const FC = { o: [140, 222], u: 12 };
  const iso = (x, y, z) => XPK.iso(FC.o, FC.u, x, y, z);
  const solFC = p => { for (let a = 1; a <= 6; a++) for (let h = 1; h <= 12; h++) if (a * a * h === p.V && 2 * a * a + 4 * a * h === p.S) return { a, h }; return { a: 1, h: 1 }; };
  tacto('forra-caja', {
    guia: [['drag', 'Arrastra la esquina de la base y la tapa de la caja.', DRAG]],
    pie: 'Arrastra el borde de la base (derecha) y la tapa (arriba).', alto: () => 240,
    ini: () => ({ a: 2, h: 2 }),
    asas: () => [
      { k: 'a', min: 1, max: 6, paso: 1, cara: XG.asa.h, teclaH: true, en: v => iso(v.a, 0, 0), de: x => (x - FC.o[0]) / (FC.u * 0.866) },
      { k: 'h', min: 1, max: 12, paso: 1, cara: XG.asa.v, en: v => iso(0, v.a, v.h), de: (x, y, v) => (FC.o[1] - v.a * FC.u * 0.4 - y) / FC.u }],
    ok: (v, p) => v.a * v.a * v.h === p.V && 2 * v.a * v.a + 4 * v.a * v.h === p.S,
    sol: solFC,
    texto: p => { const s = solFC(p); return `base de ${s.a} por ${s.a} y alto ${s.h}`; },
    vivo: v => `base $${N(v.a)}$ por $${N(v.a)}$ y alto $${N(v.h)}$`,
    dib(v, K, p, f) {
      let s = K.l(20, FC.o[1] + 6, 320, FC.o[1] + 6, 'lm') + K.caja(FC.o, FC.u, v.a, v.a, v.h, 'fa', f > 0.5);
      s += K.r(232, 18, 96, 42, 'fc', 6) + K.t(280, 35, `guardar ${p.V}`, 's ta') + K.t(280, 53, `papel ${p.S}`, 's tg');
      s += K.f(f, K.r(232, 70, 96, 42, 'fc', 6) + K.t(280, 87, `cabe ${N(v.a * v.a * v.h)}`, 's ta') + K.t(280, 105, `piel ${N(2 * v.a * v.a + 4 * v.a * v.h)}`, 's tg'));
      return s;
    },
    aviso: v => `Esa caja guarda ${N(v.a * v.a * v.h)} cubitos y su piel mide ${N(2 * v.a * v.a + 4 * v.a * v.h)}: dos tapas de ${N(v.a * v.a)} y cuatro costados de ${N(v.a * v.h)}.`,
    bien: (v, p) => `Base ${v.a} por ${v.a} y alto ${v.h}: ${v.a * v.a} · ${v.h} = ${p.V} por dentro; tapas 2 · ${v.a * v.a} y costados 4 · ${v.a * v.h}: ${p.S} de papel.`,
    lee: v => `$${v.a}^2 \\cdot ${v.h} = ${v.a * v.a * v.h}$ y $2 \\cdot ${v.a * v.a} + 4 \\cdot ${v.a * v.h} = ${2 * v.a * v.a + 4 * v.a * v.h}$`,
  });

  // 5 · La caja de las esquinas (ensayo): se cortan cuadrados en las esquinas y se doblan; ¿qué corte guarda más?
  const CE = { x0: 24, y0: 42, u: 13 };
  const volCaja = (c, p) => (p.L - 2 * c) * (p.W - 2 * c) * c;
  const mejorCorte = p => { let b = 0.5; for (let c = 0.5; c < p.W / 2; c += 0.5) if (volCaja(c, p) > volCaja(b, p)) b = c; return b; };
  ensayo('caja-esquinas', {
    guia: [['drag', 'Arrastra el corte de la esquina y toca ▶: la caja se dobla y se llena.', DRAG]],
    pie: 'Elige el corte de las esquinas y arma la caja.', alto: () => 240, ms: 2200, intentos: 4,
    lanza: () => [312, 222],
    ini: () => ({ c: 0.5 }),
    asas: p => [{ k: 'c', min: 0.5, max: p.W / 2 - 0.5, paso: 0.5, cara: XG.asa.xy, en: v => [CE.x0 + v.c * CE.u, CE.y0 + v.c * CE.u], de: (x, y) => ((x - CE.x0) + (y - CE.y0)) / (2 * CE.u) }],
    logra: (v, p) => v.c === mejorCorte(p),
    resultado: (v, p) => `Con cortes de ${N(v.c)} cm, la caja guarda ${N(volCaja(v.c, p))} cm³.`,
    sol: p => ({ c: mejorCorte(p) }),
    texto: p => `cortes de ${mejorCorte(p)} cm`,
    aviso: () => 'Cortar poco deja la caja bajita; cortar mucho, la deja angosta. Compara las corridas: la que más guarda queda en medio.',
    bien: (v, p) => `Con cortes de ${v.c}: ${p.L - 2 * v.c} · ${p.W - 2 * v.c} · ${v.c} = ${volCaja(v.c, p)} cm³, más que con ${v.c - 0.5} (${N(volCaja(v.c - 0.5, p))}) o con ${v.c + 0.5} (${N(volCaja(v.c + 0.5, p))}).`,
    lee: (v, p) => `$${N(p.L - 2 * v.c)} \\cdot ${N(p.W - 2 * v.c)} \\cdot ${N(v.c)} = ${N(volCaja(v.c, p))}$`,
    dib(v, K, p, t, mem) {
      const { x0, y0, u } = CE, W = p.L * u, H = p.W * u, c = v.c * u;
      let s = K.r(x0, y0, W, H, 'fg', 2);
      [[x0, y0], [x0 + W - c, y0], [x0, y0 + H - c], [x0 + W - c, y0 + H - c]].forEach(([a, b]) => { s += K.r(a, b, c, c, 'fop', 0) + K.r(a, b, c, c, 'fn d', 0); });
      s += K.l(x0 + c, y0 + c, x0 + W - c, y0 + c, 'lm d') + K.l(x0 + c, y0 + H - c, x0 + W - c, y0 + H - c, 'lm d') + K.l(x0 + c, y0 + c, x0 + c, y0 + H - c, 'lm d') + K.l(x0 + W - c, y0 + c, x0 + W - c, y0 + H - c, 'lm d');
      s += K.t(x0 + W / 2, y0 - 8, `${p.L} cm`, 's tm') + K.t(x0 + W + 6, y0 + H / 2 + 4, `${p.W}`, 's tm', 'start');
      mem.rastros.forEach((q, j) => { s += K.r(x0, y0, q.v.c * u, q.v.c * u, 'fn d rastro', 0) + K.t(x0 + W + 24, y0 + 6 + j * 15, `${N(q.v.c)} → ${N(volCaja(q.v.c, p))} cm³`, 's tm rastro', 'start'); });
      if (t > 0) {
        const z = v.c * cl(t / 0.55), o = [250, 206], a = p.L - 2 * v.c, b = p.W - 2 * v.c, q = 5;
        s += K.caja(o, q, a, b, z, 'fc', false);
        if (t > 0.55) s += K.caja(o, q, a, b, z * cl((t - 0.55) / 0.45), 'ag2', false);
        if (t >= 1) s += K.t(250, 228, `${N(volCaja(v.c, p))} cm³`, 's ta');
      }
      return s;
    },
  });

  // 6 · El tanque de la casa: el agua tiene que alcanzar para los días pedidos.
  const TD = { x0: 40, x1: 160, yb: 150, u: 60 };
  tacto('tanque-dias', {
    guia: [['drag', 'Sube o baja el nivel del agua del tanque.', DRAG]],
    pie: 'Arrastra el nivel del agua.', alto: () => 236, vive: true,
    ini: () => ({ h: 0.2 }),
    asas: () => [{ k: 'h', min: 0.1, max: 2, paso: 0.1, cara: XG.asa.v, en: v => [(TD.x0 + TD.x1) / 2, TD.yb - v.h * TD.u], de: (x, y) => (TD.yb - y) / TD.u }],
    ok: (v, p) => Math.abs(v.h * p.a * p.b * 1000 - p.diario * p.dias) < 1e-6,
    sol: p => ({ h: Math.round(p.diario * p.dias / (p.a * p.b * 1000) * 1000) / 1000 }),
    texto: p => `${N(p.diario * p.dias / (p.a * p.b * 1000))} m de agua`,
    vivo: v => `agua hasta $${N(v.h)}$ m`,
    dib(v, K, p, f, mem) {
      const { x0, x1, yb, u } = TD, r = mem.reloj || 0, ys = yb - v.h * u, dias = v.h * p.a * p.b * 1000 / p.diario;
      let s = K.l(x0 + 10, yb, x0 - 4, 226, 'lm gr') + K.l(x1 - 10, yb, x1 + 4, 226, 'lm gr') + K.l(x0 + 4, 190, x1 - 4, 190, 'lm');
      s += K.r(x0, yb - 2 * u, x1 - x0, 2 * u, 'fc', 3) + K.r(x0, ys, x1 - x0, yb - ys, 'ag', 0) + ola(K, x0, x1, ys, 1.4, r * 2.2, 'la', 10);
      s += K.pl([[x0, yb - 2 * u], [x0, yb], [x1, yb], [x1, yb - 2 * u]], 'gr');
      s += K.r((x0 + x1) / 2 - 54, yb + 5, 108, 16, 'fc', 4) + K.t((x0 + x1) / 2, yb + 16, `fondo ${N(p.a)} m por ${N(p.b)} m`, 's tm');
      // La casa y su llave que gotea.
      s += K.pl([[x1, yb - 20], [236, yb - 20], [236, 150]], 'lm') + K.p([[200, 150], [262, 120], [324, 150]], 'fz') + K.r(206, 150, 112, 76, 'fc', 2) + K.r(270, 188, 22, 38, 'fz', 2);
      s += K.r(228, 162, 14, 6, 'fz', 2) + K.c(235, 172 + ((r * 30) % 16), 2.2, 'fA sn');
      s += K.t(262, 110, `${p.diario} L al día`, 's tm');
      // El calendario: al comprobar se pintan los días que alcanza.
      for (let k = 0; k < 8; k++) {
        const x = 182 + k * 18;
        s += K.r(x, 24, 16, 18, 'fc', 3) + K.t(x + 8, 37, k + 1, 's tm');
        if (f > 0) { const q = cl(dias * cl(f) - k); if (q > 0) s += K.r(x, 24 + 18 * (1 - q), 16, 18 * q, 'ag2', 2); }
      }
      s += K.t(182, 58, `meta: ${p.dias} días`, 's tg', 'start');
      return s;
    },
    aviso: (v, p) => `Con el agua a ${N(v.h)} m hay ${N(v.h * p.a * p.b)} m³, o sea ${mil(v.h * p.a * p.b * 1000)} litros: alcanzan para ${N(v.h * p.a * p.b * 1000 / p.diario)} días.`,
    bien: (v, p) => `${p.dias} · ${p.diario} = ${mil(p.dias * p.diario)} L = ${N(p.dias * p.diario / 1000)} m³; en un fondo de ${N(p.a)} · ${N(p.b)} = ${N(p.a * p.b)} m² el agua sube ${N(v.h)} m.`,
    lee: (v, p) => `$${N(v.h)} \\cdot ${N(p.a * p.b)} = ${N(v.h * p.a * p.b)}$ m³`,
  });

  // 7 · ¿Hasta dónde llega? (suelta): se pone la marca y, al soltar, se vierte el agua (o la arena).
  const NV = { x0: 128, x1: 228, yb: 214, u: 11 };
  const nivelDe = t => (t.k === 'caja' ? t.vol / t.base : t.k === 'cil' ? t.vol / (t.r * t.r) : t.H / 3);
  XG.suelta('nivel-predice', {
    guia: [['drag', 'Pon la marca donde crees que llega y suelta: se vierte.', DRAG]],
    pie: 'Pon la marca y suelta.', alto: 236, ms: 1800,
    asa: () => ({ min: 0, max: 15, paso: 1, ini: 0, cara: XG.asa.v, en: x => [NV.x1 + 16, NV.yb - x * NV.u], de: (px, py) => (NV.yb - py) / NV.u }),
    meta: t => nivelDe(t),
    dib(t, x, K, p, f) {
      const { x0, x1, yb, u } = NV, lvl = nivelDe(t) * cl(f), top = yb - 15 * u;
      let s = K.l(16, yb + 6, 324, yb + 6, 'lm');
      if (t.k === 'cil') s += cil(K, (x0 + x1) / 2, yb, (x1 - x0) / 2, 15 * u, 'fc', lvl * u, 7);
      else s += K.r(x0, top, x1 - x0, 15 * u, 'fc', 0) + (lvl > 0 ? K.r(x0, yb - lvl * u, x1 - x0, lvl * u, t.k === 'pir' ? 'fg' : 'ag2', 0) : '') + K.pl([[x0, top], [x0, yb], [x1, yb], [x1, top]], 'gr');
      for (let k = 0; k <= 15; k++) s += K.l(x1 + 2, yb - k * u, x1 + (k % 5 ? 6 : 9), yb - k * u, 'lm');
      s += K.l(x0, yb - x * u, x1, yb - x * u, 'lf d');
      if (t.k === 'pir') {
        const q = 1 - cl(f * 1.2), H = t.H * u, cx = 64, w = 46;
        s += K.p([[cx - w, yb], [cx + w, yb], [cx, yb - H]], 'fc');
        if (q > 0.01) { const k = Math.cbrt(q); s += K.p([[cx - w * k, yb - H * (1 - k)], [cx + w * k, yb - H * (1 - k)], [cx, yb - H]], 'fg'); }
        s += K.t(cx, yb - H - 8, `altura ${t.H}`, 's tg') + K.t(cx, yb + 20, 'misma base', 's tm');
      } else s += K.t((x0 + x1) / 2, yb + 22, t.k === 'cil' ? `radio ${t.r}` : `fondo ${t.base} dm²`, 's tm');
      return s;
    },
    falla: (t, x) => { const m = nivelDe(t), e = (t.e || {})[x]; return `${x > m ? 'No llegó hasta tu marca.' : 'Pasó tu marca.'}${e ? ` ${e}` : ''}`; },
    cuenta: t => t.c,
  });

  return { N, mil, piS, piT, cil, ola, at };
})();
;
//#archivo js/games/ma-espacio.js
// Preicfes · Matemáticas · mundo icf-ma-espacio: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
//   Lección 1 · estudio de espejos: el espejo que se coloca, el clavo del giro, el caleidoscopio, el proyector, el orden de dos
//     movimientos, el vitral que se amplía y la veleta.
//   Lección 2 · taller de cajas: el molde que se dobla en vivo, las sombras de una torre, la mesa que gira, la carpa que cierra,
//     la etiqueta que se enrolla, el molde que se repara y el dado que rueda. Trae su propio motor 3D mínimo (V3) y el plegado de
//     moldes de cubo (MOLDE), que el armazón no tenía.
//   Lección 3 · radar y coordenadas: el barco del radar, la estaca del cuadrado, el contraejemplo del radio, el dron atado al
//     rincón, la antena entre dos pueblos, el regreso en la niebla y el faro.
const MAESP = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');   // en pantalla
  const T = x => String(Math.round(x * 100) / 100);                      // en TeX
  const ease = t => 1 - (1 - t) * (1 - t);
  const suave = t => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t));
  const casi = (a, b) => Math.abs(a - b) < 1e-6;
  const mismo = (A, B) => A.length === B.length && A.every(p => B.some(q => casi(p[0], q[0]) && casi(p[1], q[1])));
  const r6 = x => Math.round(x * 1e6) / 1e6;
  const gira = ([x, y], [cx, cy], g) => { const a = g * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), dx = x - cx, dy = y - cy; return [r6(cx + dx * c - dy * s), r6(cy + dx * s + dy * c)]; };
  const ang = (x, y, cx, cy) => (Math.atan2(cy - y, x - cx) * 180 / Math.PI + 360) % 360;   // en pantalla, contra el reloj
  const vuelta = g => (g > 352.5 ? 0 : g);
  // Plano cartesiano en pantalla.
  const plano = G => ({ ...G, X: x => G.ox + x * G.u, Y: y => G.oy - y * G.u, gx: sx => (sx - G.ox) / G.u, gy: sy => (G.oy - sy) / G.u });
  const red = (K, G, num = true) => {
    let s = K.r(G.X(G.x0) - 6, G.Y(G.y1) - 6, (G.x1 - G.x0) * G.u + 12, (G.y1 - G.y0) * G.u + 12, 'fc', 8);
    for (let i = G.x0; i <= G.x1; i++) s += K.l(G.X(i), G.Y(G.y0), G.X(i), G.Y(G.y1), i === 0 ? 'lm' : 'lr');
    for (let j = G.y0; j <= G.y1; j++) s += K.l(G.X(G.x0), G.Y(j), G.X(G.x1), G.Y(j), j === 0 ? 'lm' : 'lr');
    if (num) {
      if (G.y0 <= 0 && G.y1 >= 0) for (let i = G.x0; i <= G.x1; i++) if (i && i % 2 === 0) s += K.t(G.X(i), G.Y(0) + 13, N(i), 's tm');
      if (G.x0 <= 0 && G.x1 >= 0) for (let j = G.y0; j <= G.y1; j++) if (j && j % 2 === 0) s += K.t(G.X(0) - 4, G.Y(j) + 4, N(j), 's tm', 'end');
    }
    return s;
  };
  const pts = (G, P) => P.map(([x, y]) => [G.X(x), G.Y(y)]);
  const lado = (dx, dy) => [dx > 0 ? `${N(dx)} a la derecha` : dx < 0 ? `${N(-dx)} a la izquierda` : '', dy > 0 ? `${N(dy)} hacia arriba` : dy < 0 ? `${N(-dy)} hacia abajo` : ''].filter(Boolean).join(' y ');
  const G1 = plano({ x0: -6, x1: 6, y0: -4, y1: 4, u: 24, ox: 170, oy: 120 });
  const enRed = v => [G1.X(v.x), G1.Y(v.y)];
  const deRed = (x, y) => [G1.gx(x), G1.gy(y)];

  // ───────────────────────────── Lección 1 · estudio de espejos ─────────────────────────────

  // 1 · El espejo que se coloca: se corre y se gira un espejo; al comprobar, la figura se dobla sobre él y cae (o no) en la silueta.
  // El error típico, reflejar en el eje equivocado o en una recta que no pasa por la mitad, se ve al doblarse.
  const NORM = { 0: [0, 1], 45: [-1, 1], 90: [1, 0], 135: [1, 1] };
  const A4 = a => [0, 45, 90, 135].reduce((b, c) => (Math.abs(c - a) < Math.abs(b - a) ? c : b), 0);
  const refleja = (P, a, d) => { const [nx, ny] = NORM[A4(a)], k = (nx * P[0] + ny * P[1] - d) / (nx * nx + ny * ny); return [r6(P[0] - 2 * k * nx), r6(P[1] - 2 * k * ny)]; };
  const pie = (a, d) => { const [nx, ny] = NORM[A4(a)], q = nx * nx + ny * ny; return [d * nx / q, d * ny / q]; };
  const recta = (a, d, tex) => {
    const A = A4(a), m = tex ? '-' : '−', s = Math.abs(d) < 1e-9 ? '' : d > 0 ? ` + ${T(d)}` : ` ${m} ${T(-d)}`, v = tex ? T(d) : N(d);
    return A === 0 ? `y = ${v}` : A === 90 ? `x = ${v}` : A === 45 ? `y = x${s}` : `y = ${m}x${s}`;
  };
  const recorta = (F, t, G) => {
    let lo = -1e9, hi = 1e9;
    [[F[0], t[0], G.x0, G.x1], [F[1], t[1], G.y0, G.y1]].forEach(([f, d, a, b]) => {
      if (Math.abs(d) < 1e-9) { if (f < a - 1e-9 || f > b + 1e-9) { lo = 1; hi = 0; } } else { const s1 = (a - f) / d, s2 = (b - f) / d; lo = Math.max(lo, Math.min(s1, s2)); hi = Math.min(hi, Math.max(s1, s2)); }
    });
    return lo > hi ? null : [[F[0] + lo * t[0], F[1] + lo * t[1]], [F[0] + hi * t[0], F[1] + hi * t[1]]];
  };
  const espejo = (K, a, d) => {
    const [nx, ny] = NORM[A4(a)], seg = recorta(pie(a, d), [-ny, nx], G1);
    if (!seg) return '';
    const [[x1, y1], [x2, y2]] = pts(G1, seg), L = Math.hypot(x2 - x1, y2 - y1) || 1, ox = -(y2 - y1) / L * 3, oy = (x2 - x1) / L * 3;
    return `<line class="xl lr" x1="${K.n(x1 + ox)}" y1="${K.n(y1 + oy)}" x2="${K.n(x2 + ox)}" y2="${K.n(y2 + oy)}" style="stroke-width:5"/>` + K.l(x1, y1, x2, y2, 'la gr');
  };
  const silEsp = p => p.fig.map(P => refleja(P, p.a, p.d));
  XG.tacto('espejo-silueta', {
    guia: [['drag', 'Corre el espejo y gíralo con su otra asa; al comprobar, la figura se dobla sobre él.', { tile: '●', slot: 'ahí' }]],
    pie: 'Coloca el espejo: una asa lo corre y la otra lo gira.', alto: () => 236,
    ini: p => ({ a: p.ini[0], d: p.ini[1] }),
    asas: () => [
      { k: 'd', min: -4, max: 4, paso: 0.5, cara: XG.asa.xy, en: v => { const F = pie(v.a, v.d); return [G1.X(F[0]), G1.Y(F[1])]; }, de: (x, y, v) => { const [nx, ny] = NORM[A4(v.a)]; return nx * G1.gx(x) + ny * G1.gy(y); } },
      { k: 'a', min: 0, max: 135, paso: 45, cara: XG.asa.punto, en: v => { const F = pie(v.a, v.d); return XPK.at(G1.X(F[0]), G1.Y(F[1]), 72, A4(v.a)); }, de: (x, y, v) => { const F = pie(v.a, v.d), g = ang(x, y, G1.X(F[0]), G1.Y(F[1])) % 180; return g > 157.5 ? 0 : g; } },
    ],
    ok: (v, p) => mismo(p.fig.map(P => refleja(P, v.a, v.d)), silEsp(p)),
    sol: p => ({ a: p.a, d: p.d }), texto: p => `el espejo sobre la recta ${recta(p.a, p.d)}`,
    vivo: v => `$\\text{espejo: } ${recta(v.a, v.d, true)}$`,
    dib(v, K, p, f) {
      const sil = silEsp(p), img = p.fig.map(P => refleja(P, v.a, v.d));
      let s = red(K, G1) + K.p(pts(G1, sil), 'fn d') + K.p(pts(G1, p.fig), 'fa') + espejo(K, v.a, v.d);
      if (f > 0) {
        const e = suave(f), mid = p.fig.map((P, i) => [P[0] + (img[i][0] - P[0]) * e, P[1] + (img[i][1] - P[1]) * e]);
        s += K.f(Math.min(1, f * 2), p.fig.map((P, i) => K.l(G1.X(P[0]), G1.Y(P[1]), G1.X(img[i][0]), G1.Y(img[i][1]), 'lm d')).join(''));
        s += K.p(pts(G1, mid), f >= 1 ? (mismo(img, sil) ? 'fo' : 'ff') : 'fg');
      }
      return s;
    },
    aviso: (v, p) => (A4(v.a) === A4(p.a)
      ? 'La dirección del espejo va bien, pero no pasa por la mitad entre cada punto y su silueta: cada uno debe quedar igual de lejos del espejo.'
      : 'Al doblarse, la figura cayó volteada hacia otro lado: la línea que une cada punto con su silueta debe cruzar el espejo en ángulo recto.'),
    bien: () => 'Cada vértice y su copia quedan igual de lejos del espejo, y la línea que los une lo cruza en ángulo recto.',
    lee: v => `$${recta(v.a, v.d, true)}$`,
  });

  // 2 · El clavo del giro (ensayo): se clava el centro y la figura gira un cuarto de vuelta; cada intento deja su huella.
  const silGiro = p => p.fig.map(P => gira(P, p.c, p.g));
  const caeGiro = (v, p) => mismo(p.fig.map(P => gira(P, [v.x, v.y], p.g)), silGiro(p));
  XG.ensayo('centro-giro', {
    guia: [['drag', 'Arrastra el clavo y toca ▶: la figura gira alrededor de él.', { tile: '●', slot: 'ahí' }]],
    pie: 'Clava el centro del giro y lánzalo.', alto: () => 236, ms: 1900,
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    asas: () => [{ k: ['x', 'y'], min: [G1.x0, G1.y0], max: [G1.x1, G1.y1], paso: 1, cara: XG.asa.xy, en: enRed, de: deRed }],
    logra: caeGiro,
    resultado: (v, p) => (caeGiro(v, p) ? 'Giró un cuarto de vuelta y cayó justo sobre la silueta.' : `Giró alrededor de (${N(v.x)}, ${N(v.y)}), pero cayó corrida de la silueta.`),
    sol: p => ({ x: p.c[0], y: p.c[1] }), texto: p => `el clavo en (${N(p.c[0])}, ${N(p.c[1])})`,
    aviso: () => 'El centro queda a la misma distancia de cada vértice y de su copia, y los ve formar un ángulo recto: gira a mano un vértice un cuarto de vuelta.',
    bien: () => 'Desde el clavo, cada vértice y su copia quedan a la misma distancia y forman un ángulo recto.',
    lee: v => `$\\text{centro} = (${T(v.x)}, ${T(v.y)})$`,
    dib(v, K, p, t, mem) {
      const C = [v.x, v.y], e = suave(t);
      let s = red(K, G1) + K.p(pts(G1, silGiro(p)), 'fn d');
      mem.rastros.forEach(r => { s += K.p(pts(G1, p.fig.map(P => gira(P, [r.v.x, r.v.y], p.g))), 'fa rastro') + K.c(G1.X(r.v.x), G1.Y(r.v.y), 4, 'fk rastro'); });
      if (t > 0) p.fig.forEach(P => { const d = Math.hypot(P[0] - C[0], P[1] - C[1]); if (d > 0.01) { const a0 = Math.atan2(P[1] - C[1], P[0] - C[0]) * 180 / Math.PI; s += K.arc(G1.X(C[0]), G1.Y(C[1]), d * G1.u, a0, a0 + p.g * e, 'lm d'); } });
      const ahora = p.fig.map(P => gira(P, C, p.g * e));
      s += K.p(pts(G1, ahora), t >= 1 ? (caeGiro(v, p) ? 'fo' : 'ff') : 'fa');
      return s + K.c(G1.X(C[0]), G1.Y(C[1]), 5, 'fk') + K.c(G1.X(C[0]), G1.Y(C[1]), 2, 'fc');
    },
  });

  // 3 · El caleidoscopio: dos espejos con bisagra. La figura se refleja en el fijo y luego en el que se gira; se busca la abertura
  // con que el doble reflejo la deja girada lo pedido (dos reflejos = un giro del doble del ángulo entre los espejos).
  const KO = { x: 170, y: 136, R: 112 };
  const KM = [[40, 12], [80, 12], [80, 22], [56, 22], [56, 36], [40, 36]];
  const enK = ([x, y]) => [KO.x + x, KO.y - y];
  const refK = ([x, y], th) => { const c = Math.cos(2 * th * Math.PI / 180), s = Math.sin(2 * th * Math.PI / 180); return [x * c + y * s, x * s - y * c]; };
  XG.tacto('caleidoscopio', {
    guia: [['turn', 'Gira el segundo espejo; al comprobar, la figura se refleja en los dos.', {}]],
    pie: 'Gira el espejo móvil del caleidoscopio.', alto: () => 270,
    ini: p => ({ t: p.ini }),
    asas: () => [{ k: 't', min: 15, max: 165, paso: 15, cara: XG.asa.xy, en: v => XPK.at(KO.x, KO.y, 98, v.t), de: (x, y) => { const g = ang(x, y, KO.x, KO.y); return g > 270 ? 0 : g > 180 ? 180 : g; } }],
    ok: (v, p) => (2 * v.t) % 360 === p.g % 360,
    sol: p => ({ t: p.g / 2 }), texto: p => `los espejos abiertos ${N(p.g / 2)}°`,
    vivo: v => `$\\text{abertura: } ${T(v.t)}^\\circ$`,
    dib(v, K, p, f) {
      const th = v.t, sil = KM.map(P => gira(P, [0, 0], p.g));
      let s = K.c(KO.x, KO.y, KO.R, 'fc') + K.arc(KO.x, KO.y, KO.R - 6, 0, 359.95, 'lr') + K.sec(KO.x, KO.y, 66, 0, th, 'fa');
      s += K.p(sil.map(enK), 'fn d') + K.p(KM.map(enK), 'fa');
      const m1 = XPK.at(KO.x, KO.y, KO.R, 0), m2 = XPK.at(KO.x, KO.y, KO.R, th);
      s += K.l(KO.x, KO.y, m1[0], m1[1], 'la gr') + K.l(KO.x, KO.y, m2[0], m2[1], 'la gr') + K.c(KO.x, KO.y, 5, 'fk');
      if (f > 0) {
        const r1 = KM.map(P => [P[0], -P[1]]), r2 = r1.map(P => refK(P, th)), bien = (2 * th) % 360 === p.g % 360;
        s += K.f(Math.min(1, f * 2.2), K.p(r1.map(enK), 'fg'));
        s += K.f(Math.max(0, f * 2.2 - 1.1), K.p(r2.map(enK), f >= 1 ? (bien ? 'fo' : 'ff') : 'fg'));
        if (f >= 1) s += K.t(KO.x, KO.y + KO.R + 18, `giró ${N((2 * th) % 360)}°`, bien ? 'to' : 'tf');
      }
      return s;
    },
    aviso: v => `Con los espejos abiertos ${N(v.t)}°, la figura quedó girada ${N((2 * v.t) % 360)}°: dos reflejos seguidos giran el doble del ángulo entre los espejos.`,
    bien: v => `Abiertos ${N(v.t)}°: un espejo la voltea, el otro la vuelve a voltear, y entre los dos la giran ${N(2 * v.t)}°.`,
  });

  // 4 · El proyector (ensayo): se pone la lámpara y el factor; al lanzar, la luz amplía la figura desde la lámpara.
  const RAIL = { x: 70, w: 180, y: 246 };
  const silPro = p => p.fig.map(([x, y]) => [p.o[0] + p.k * (x - p.o[0]), p.o[1] + p.k * (y - p.o[1])]);
  const imgPro = (v, p, m) => p.fig.map(([x, y]) => [v.x + m * (x - v.x), v.y + m * (y - v.y)]);
  XG.ensayo('proyector-homotecia', {
    guia: [['drag', 'Pon la lámpara, elige el factor en la regla y toca ▶: la luz amplía la figura.', { tile: '●', slot: 'ahí' }]],
    pie: 'Coloca la lámpara y el factor del proyector.', alto: () => 272, ms: 1800,
    ini: p => ({ x: p.ini[0], y: p.ini[1], k: 1 }),
    asas: () => [
      { k: ['x', 'y'], min: [G1.x0, G1.y0], max: [G1.x1, G1.y1], paso: 1, cara: XG.asa.xy, en: enRed, de: deRed },
      { k: 'k', min: 1, max: 4, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [RAIL.x + (v.k - 1) / 3 * RAIL.w, RAIL.y], de: x => 1 + (x - RAIL.x) / RAIL.w * 3 },
    ],
    logra: (v, p) => mismo(imgPro(v, p, v.k), silPro(p)),
    resultado: (v, p) => {
      if (mismo(imgPro(v, p, v.k), silPro(p))) return 'La imagen cayó justo sobre la pantalla.';
      const k = v.k === p.k, o = v.x === p.o[0] && v.y === p.o[1];
      return k ? 'El tamaño quedó bien, pero la imagen cayó corrida.' : o ? 'Salió del lugar correcto, pero con otro tamaño.' : 'Ni el tamaño ni el lugar coinciden con la pantalla.';
    },
    sol: p => ({ x: p.o[0], y: p.o[1], k: p.k }), texto: p => `la lámpara en (${N(p.o[0])}, ${N(p.o[1])}) y factor ${N(p.k)}`,
    aviso: () => 'Las rectas que unen cada vértice con su copia pasan todas por la lámpara, y la copia queda tantas veces más lejos como dice el factor.',
    bien: (v, p) => `Las rectas de cada vértice a su copia se cruzan en la lámpara, y cada copia queda ${N(p.k)} veces más lejos que el original.`,
    lee: v => `$\\text{lámpara } (${T(v.x)}, ${T(v.y)}),\\ k = ${T(v.k)}$`,
    dib(v, K, p, t, mem) {
      const e = suave(t), m = 1 + (v.k - 1) * e, img = imgPro(v, p, m), L = [G1.X(v.x), G1.Y(v.y)];
      let s = red(K, G1) + K.p(pts(G1, silPro(p)), 'fn d');
      mem.rastros.forEach(r => { s += K.p(pts(G1, imgPro(r.v, p, r.v.k)), 'fa rastro') + K.c(G1.X(r.v.x), G1.Y(r.v.y), 4, 'fG rastro'); });
      if (t > 0) s += K.f(Math.min(1, t * 3), img.map(Q => K.l(L[0], L[1], G1.X(Q[0]), G1.Y(Q[1]), 'lg d')).join(''));
      s += K.p(pts(G1, p.fig), 'fa');
      if (t > 0) s += K.p(pts(G1, img), t >= 1 ? (mismo(imgPro(v, p, v.k), silPro(p)) ? 'fo' : 'ff') : 'fg');
      s += K.c(L[0], L[1], 11, 'fn') + K.c(L[0], L[1], 7, 'fG');
      // La regla del factor.
      s += K.t(14, RAIL.y + 4, 'factor', 's tm', 'start') + K.l(RAIL.x, RAIL.y, RAIL.x + RAIL.w, RAIL.y, 'lm gr');
      for (let q = 1; q <= 4; q++) s += K.l(RAIL.x + (q - 1) / 3 * RAIL.w, RAIL.y - 5, RAIL.x + (q - 1) / 3 * RAIL.w, RAIL.y + 5, 'lm') + K.t(RAIL.x + (q - 1) / 3 * RAIL.w, RAIL.y + 20, `×${q}`, 's tm');
      return s;
    },
  });

  // 5 · Dos movimientos en orden (ensayo): la figura se refleja en el eje y y luego se corre con la flecha que se arma.
  const silOrd = p => p.fig.map(([x, y]) => [-x + p.w[0], y + p.w[1]]);
  const finOrd = (v, p) => p.fig.map(([x, y]) => [-x + v.x, y + v.y]);
  XG.ensayo('orden-movimientos', {
    guia: [['drag', 'Arrastra la punta de la flecha y toca ▶: primero se refleja y luego se corre.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la flecha del corrimiento y lanza los dos movimientos.', alto: () => 236, ms: 2200,
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    asas: () => [{ k: ['x', 'y'], min: [G1.x0, G1.y0], max: [G1.x1, G1.y1], paso: 1, cara: XG.asa.xy, en: enRed, de: deRed }],
    logra: (v, p) => mismo(finOrd(v, p), silOrd(p)),
    resultado: (v, p) => (mismo(finOrd(v, p), silOrd(p)) ? 'Primero se volteó y luego se corrió: cayó justo en la silueta.' : `Quedó ${[v.x > p.w[0] ? 'a la derecha' : v.x < p.w[0] ? 'a la izquierda' : '', v.y > p.w[1] ? 'arriba' : v.y < p.w[1] ? 'abajo' : ''].filter(Boolean).join(' y ')} de la silueta. El orden importa: la flecha se mide desde la figura ya volteada.`),
    sol: p => ({ x: p.w[0], y: p.w[1] }), texto: p => `la flecha (${N(p.w[0])}, ${N(p.w[1])})`,
    aviso: () => 'Haz los movimientos en su orden: refleja primero la figura en el eje y (la x cambia de signo) y mide la flecha desde esa figura volteada hasta la silueta.',
    bien: () => 'Al reflejar, cada x cambia de signo; luego la flecha suma lo mismo a todos los puntos y la figura cae en la silueta.',
    lee: v => `$\\vec w = (${T(v.x)}, ${T(v.y)})$`,
    dib(v, K, p, t, mem) {
      let s = red(K, G1) + `<line class="xl lr" x1="${G1.X(0) + 3}" y1="${G1.Y(G1.y0)}" x2="${G1.X(0) + 3}" y2="${G1.Y(G1.y1)}" style="stroke-width:5"/>` + K.l(G1.X(0), G1.Y(G1.y0), G1.X(0), G1.Y(G1.y1), 'la gr') + K.t(G1.X(0) + 8, G1.Y(G1.y1) + 12, 'espejo', 's ta', 'start');
      s += K.p(pts(G1, silOrd(p)), 'fn d');
      mem.rastros.forEach(r => { s += K.p(pts(G1, finOrd(r.v, p)), 'fa rastro'); });
      const a = suave(Math.min(1, t / 0.5)), b = suave(Math.max(0, (t - 0.5) / 0.5));
      const ahora = p.fig.map(([x, y]) => [x * (1 - 2 * a) + v.x * b, y + v.y * b]);
      s += K.p(pts(G1, ahora), t >= 1 ? (mismo(finOrd(v, p), silOrd(p)) ? 'fo' : 'ff') : 'fa');
      if (t === 0 && (v.x || v.y)) s += K.ar(G1.X(0), G1.Y(0), G1.X(v.x), G1.Y(v.y), 'lg gr');
      return s;
    },
  });

  // 6 · El vitral que se amplía: homotecia desde la esquina marcada; la copia debe gastar tantas veces el vidrio del original.
  const VI = { x: 40, y: 228, u: 11 };
  XG.tacto('pintura-ampliada', {
    guia: [['drag', 'Arrastra la esquina de la copia; al comprobar, se llena de vitrales como el original.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la esquina de la copia del vitral.', alto: () => 250,
    ini: () => ({ k: 1.5 }),
    asas: p => { const vx = p.w * VI.u, vy = p.h * VI.u; return [{ k: 'k', min: 1, max: 9, paso: 0.5, cara: XG.asa.xy, en: v => [VI.x + vx * v.k, VI.y - vy * v.k], de: (x, y) => ((x - VI.x) * vx + (VI.y - y) * vy) / (vx * vx + vy * vy) }]; },
    ok: (v, p) => casi(v.k * v.k, p.veces), sol: p => ({ k: Math.sqrt(p.veces) }), texto: p => `factor ${N(Math.sqrt(p.veces))}`,
    vivo: v => `$\\text{factor } k = ${T(v.k)}$`,
    dib(v, K, p, f) {
      const W = p.w * VI.u, H = p.h * VI.u, k = v.k, lim = Math.min(9.6, (330 - VI.x) / W, (VI.y - 8) / H);
      let s = K.r(VI.x, VI.y - H * k, W * k, H * k, 'fa', 0) + K.l(VI.x, VI.y, VI.x + W * lim, VI.y - H * lim, 'lm d');
      if (f > 0) {
        let g = '';
        for (let i = 1; i < k - 1e-9; i++) g += K.l(VI.x + i * W, VI.y, VI.x + i * W, VI.y - H * k, 'lr') + K.l(VI.x, VI.y - i * H, VI.x + W * k, VI.y - i * H, 'lr');
        const bien = casi(k * k, p.veces);
        s += K.f(f, g + K.t(326, 30, `${N(k)} × ${N(k)} = ${N(k * k)} vitrales`, bien ? 'to' : 'tf', 'end'));
      }
      s += K.r(VI.x, VI.y - H, W, H, 'fg', 0) + K.c(VI.x, VI.y, 4, 'fk') + K.t(VI.x + W + 6, VI.y - 4, 'original', 's tg', 'start');
      return s;
    },
    aviso: (v, p) => `Con factor ${N(v.k)} el vidrio crece ${N(v.k)} × ${N(v.k)} = ${N(v.k * v.k)} veces, y debía crecer ${p.veces}: los lados y el área no crecen lo mismo.`,
    bien: (v, p) => `Los lados crecieron ${N(v.k)} veces y el vidrio ${N(v.k)} × ${N(v.k)} = ${p.veces} veces: caben ${p.veces} vitrales como el original.`,
    lee: v => `$k^2 = ${T(v.k * v.k)}$`,
  });

  // 7 · La veleta (suelta): se lleva la manivela al giro y, al soltar, la veleta gira contra el reloj alrededor del clavo.
  const VE = { x: 112, y: 128, dx: 262, dy: 120, dr: 50 };
  const VELA = [[-3, 0], [3, 0], [3, 50], [40, 60], [3, 70], [-3, 72]];
  const vela = (b, g) => VELA.map(P => gira(P, [0, 0], b - 90 + g)).map(([x, y]) => [VE.x + x, VE.y - y]);
  XG.suelta('gira-bandera', {
    guia: [['turn', 'Lleva la manivela al ángulo y suéltala: la veleta gira contra el reloj.', {}]],
    alto: 236, ms: 1500, pie: 'Gira la manivela y suelta.',
    asa: () => ({ min: 0, max: 315, paso: 45, ini: 0, cara: XG.asa.xy, en: x => XPK.at(VE.dx, VE.dy, VE.dr, x), de: (px, py) => vuelta(ang(px, py, VE.dx, VE.dy)) }),
    meta: t => t.g,
    dib(t, x, K, p, f) {
      let s = K.p(vela(t.b, t.g), 'fn d');
      if (f > 0) s += K.arc(VE.x, VE.y, 30, t.b, t.b + x * f, 'lg gr');
      s += K.p(vela(t.b, x * f), f >= 1 ? (x === t.g ? 'fo' : 'ff') : 'fa') + K.c(VE.x, VE.y, 5, 'fk');
      // La manivela: una rueda con sus marcas, contra el reloj desde la derecha.
      s += K.c(VE.dx, VE.dy, VE.dr + 8, 'fc') + K.c(VE.dx, VE.dy, 4, 'fk');
      for (let g = 0; g < 360; g += 45) { const a = XPK.at(VE.dx, VE.dy, VE.dr + 8, g), b = XPK.at(VE.dx, VE.dy, VE.dr + 2, g); s += K.l(a[0], a[1], b[0], b[1], 'lm'); }
      [[0, '0°'], [90, '90°'], [180, '180°'], [270, '270°']].forEach(([g, e]) => { const q = XPK.at(VE.dx, VE.dy, VE.dr + 21, g); s += K.t(q[0], q[1] + 4, e, 's tm'); });
      const q = XPK.at(VE.dx, VE.dy, VE.dr, x);
      s += K.l(VE.dx, VE.dy, q[0], q[1], 'la gr') + (x ? K.arc(VE.dx, VE.dy, 18, 0, x, 'la') : '');
      return s + K.t(VE.x, 222, 'clavo', 's tm');
    },
    falla: (t, x) => (x === 360 - t.g ? 'Ese giro va con el reloj: contra el reloj se sube desde la derecha hacia arriba.' : `Con ${x}° la veleta no cae sobre la punteada: mira hacia dónde apuntaba el mástil antes y después.`),
    cuenta: t => `$\\text{giró } ${t.g}^\\circ$`,
  });

  // ───────────────────────────── Lección 2 · taller de cajas ─────────────────────────────
  // Un motor 3D mínimo: cámara que gira (yaw) y se inclina (pitch); se pintan las caras de atrás hacia adelante.
  const V3 = {
    cam(C, [x, y, z]) {
      const cy = Math.cos(C.yaw), sy = Math.sin(C.yaw), x1 = x * cy - y * sy, y1 = x * sy + y * cy, cp = Math.cos(C.pitch), sp = Math.sin(C.pitch);
      return [C.cx + C.s * x1, C.cy - C.s * (z * cp + y1 * sp), y1 * cp - z * sp];
    },
    ve: (C, [nx, ny, nz]) => -(nx * Math.sin(C.yaw) + ny * Math.cos(C.yaw)) * Math.cos(C.pitch) + nz * Math.sin(C.pitch) > 1e-6,
    pinta(K, C, caras) {
      return caras.map(c => { const q = c.p.map(P => V3.cam(C, P)); return { ...c, q, d: q.reduce((a, b) => a + b[2], 0) / q.length }; })
        .sort((a, b) => b.d - a.d)
        .map(c => K.p(c.q.map(z => [z[0], z[1]]), c.cls) + (c.et ? K.t(c.q.reduce((a, b) => a + b[0], 0) / c.q.length, c.q.reduce((a, b) => a + b[1], 0) / c.q.length + 5, c.et, c.tcls || 'b') : '')).join('');
    },
    rotZ: ([x, y, z], g, [cx, cy]) => { const c = Math.cos(g), s = Math.sin(g), dx = x - cx, dy = y - cy; return [cx + dx * c - dy * s, cy + dx * s + dy * c, z]; },
  };
  // Cubo unidad: sus seis caras con su normal.
  const CARAS = [[[0, 0, 1], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]], [[0, 0, -1], [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 0, 0]]], [[0, -1, 0], [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]]], [[0, 1, 0], [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0]]], [[-1, 0, 0], [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]]], [[1, 0, 0], [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]]]];
  // Construcción de cubos (lista [x, y, z]) girada g radianes alrededor de c, sin las caras escondidas.
  const torre = (cubos, g, c, C, cls) => {
    const hay = new Set(cubos.map(q => q.join(','))), out = [];
    cubos.forEach(([x, y, z]) => CARAS.forEach(([n, P]) => {
      if (hay.has([x + n[0], y + n[1], z + n[2]].join(','))) return;
      if (!V3.ve(C, V3.rotZ(n, g, [0, 0]))) return;
      out.push({ p: P.map(([a, b, e]) => V3.rotZ([x + a, y + b, z + e], g, c)), cls: n[2] === 1 ? `${cls} b` : cls });
    }));
    return out;
  };

  // Moldes de cubo que se doblan en vivo. Columna → x, fila → −y; cada cara gira 90° sobre la arista que la une con su madre.
  const MOLDE = (() => {
    const k = (c, r) => `${c},${r}`;
    function arbol(cel, raiz) {
      const idx = new Map(cel.map((q, i) => [k(q[0], q[1]), i])), padre = cel.map(() => -2), cola = [raiz];
      padre[raiz] = -1;
      while (cola.length) {
        const i = cola.shift(), [c, r] = cel[i];
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dc, dr]) => { const j = idx.get(k(c + dc, r + dr)); if (j != null && padre[j] === -2) { padre[j] = i; cola.push(j); } });
      }
      return padre;
    }
    const esquinas = ([c, r]) => [[c, -r, 0], [c + 1, -r, 0], [c + 1, -r - 1, 0], [c, -r - 1, 0]];
    const bisagra = (P, Q) => { const o = [Q[0] - P[0], -(Q[1] - P[1]), 0]; return { A: [P[0] + 0.5 + o[0] * 0.5, -P[1] - 0.5 + o[1] * 0.5, 0], o, d: [-o[1], o[0], 0] }; };
    // Gira X alrededor de la bisagra b: la parte que salía en la dirección o se levanta hacia +z.
    const giraB = (X, b, th) => {
      const r = [X[0] - b.A[0], X[1] - b.A[1], X[2]], a = r[0] * b.o[0] + r[1] * b.o[1], e = r[0] * b.d[0] + r[1] * b.d[1], c = Math.cos(th), s = Math.sin(th), a2 = a * c - r[2] * s;
      return [b.A[0] + b.d[0] * e + b.o[0] * a2, b.A[1] + b.d[1] * e + b.o[1] * a2, a * s + r[2] * c];
    };
    function pliega(cel, raiz, th) {
      const padre = arbol(cel, raiz);
      return cel.map((q, i) => {
        const cadena = [];
        for (let j = i; padre[j] >= 0; j = padre[j]) cadena.push(bisagra(cel[padre[j]], cel[j]));
        return esquinas(q).map(X => cadena.reduce((Y, b) => giraB(Y, b, th), X));
      });
    }
    const centros = (cel, raiz) => pliega(cel, raiz, Math.PI / 2).map(P => [0, 1, 2].map(j => Math.round(P.reduce((a, b) => a + b[j], 0) / 4 * 1000) / 1000));
    const bloque = cel => cel.some(([c, r]) => [[1, 0], [0, 1], [1, 1]].every(([a, b]) => cel.some(q => q[0] === c + a && q[1] === r + b)));
    function cierra(cel, raiz = 0) {
      if (cel.length !== 6 || bloque(cel) || arbol(cel, raiz).some(x => x === -2)) return false;
      return new Set(centros(cel, raiz).map(q => q.join(','))).size === 6;
    }
    const opuesta = (cel, raiz, i) => { const C = centros(cel, raiz); return C.findIndex((q, j) => j !== i && Math.abs(Math.hypot(q[0] - C[i][0], q[1] - C[i][1], q[2] - C[i][2]) - 1) < 1e-3); };
    return { pliega, centros, cierra, opuesta };
  })();
  // Cámara para un molde: la raíz queda quieta y el molde entero se ve centrado.
  const camMolde = (cel, raiz, s, cx, cy, yaw = 0) => {
    const xs = cel.map(q => q[0]), ys = cel.map(q => q[1]), mx = (Math.min(...xs) + Math.max(...xs) + 1) / 2, my = -(Math.min(...ys) + Math.max(...ys) + 1) / 2;
    const rc = [cel[raiz][0] + 0.5, -cel[raiz][1] - 0.5], pitch = 0.95;
    return { rc, C: { yaw, pitch, s, cx: cx - s * (mx - rc[0]), cy: cy + s * Math.sin(pitch) * (my - rc[1]) } };
  };
  const enCelda = (M, c, r) => { const P = V3.cam(M.C, [c + 0.5 - M.rc[0], -r - 0.5 - M.rc[1], 0]); return [P[0], P[1]]; };
  const deCelda = (M, x, y) => { const X = (x - M.C.cx) / M.C.s + M.rc[0], Y = (M.C.cy - y) / (M.C.s * Math.sin(M.C.pitch)) + M.rc[1]; return [X - 0.5, -Y - 0.5]; };
  const dibMolde = (K, cel, raiz, th, M, cls) => V3.pinta(K, M.C, MOLDE.pliega(cel, raiz, th).map((P, i) => ({ p: P.map(q => [q[0] - M.rc[0], q[1] - M.rc[1], q[2]]), ...cls(i) })));

  // 1 · El molde que se dobla (ensayo, predice y mira): se pone la moneda en la cara que quedará enfrente de la estrella; al lanzar,
  // el molde se dobla en vivo y se ve dónde quedó.
  const DC = { s: 44, cx: 170, cy: 112 };
  const celEn = (cel, c, r) => cel.findIndex(q => q[0] === Math.round(c) && q[1] === Math.round(r));
  XG.ensayo('dobla-caja', {
    guia: [['drag', 'Pon la moneda en la cara que crees opuesta a la estrella y toca ▶: el molde se dobla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon la moneda y dobla el molde.', alto: () => 236, ms: 2600, intentos: 2,
    ini: p => ({ c: p.cel[p.ini][0], r: p.cel[p.ini][1] }),
    asas: p => { const M = camMolde(p.cel, p.raiz, DC.s, DC.cx, DC.cy), xs = p.cel.map(q => q[0]), ys = p.cel.map(q => q[1]); return [{ k: ['c', 'r'], min: [Math.min(...xs), Math.min(...ys)], max: [Math.max(...xs), Math.max(...ys)], paso: 1, r: 11, cara: XG.asa.punto, limita: v => celEn(p.cel, v.c, v.r) >= 0 && celEn(p.cel, v.c, v.r) !== p.est, en: v => enCelda(M, v.c, v.r), de: (x, y) => deCelda(M, x, y) }]; },
    logra: (v, p) => celEn(p.cel, v.c, v.r) === MOLDE.opuesta(p.cel, p.raiz, p.est),
    resultado: (v, p) => (celEn(p.cel, v.c, v.r) === MOLDE.opuesta(p.cel, p.raiz, p.est) ? 'La moneda quedó justo enfrente de la estrella.' : 'La moneda quedó en una cara vecina de la estrella, no enfrente.'),
    sol: p => { const j = MOLDE.opuesta(p.cel, p.raiz, p.est); return { c: p.cel[j][0], r: p.cel[j][1] }; },
    texto: () => 'la cara que no toca a la estrella',
    aviso: () => 'Dos caras en línea recta con una sola en medio quedan opuestas; si el molde da un giro, sigue la cara que se dobla sobre la estrella.',
    bien: () => 'La cara opuesta es la única que no comparte arista con la estrella: al doblar, quedan una frente a la otra.',
    dib(v, K, p, t, mem) {
      const yaw = 0.55 * ease(Math.max(0, (t - 0.68) / 0.32)), th = Math.PI / 2 * suave(Math.min(1, t / 0.68)), M = camMolde(p.cel, p.raiz, DC.s, DC.cx, DC.cy, yaw);
      const i = celEn(p.cel, v.c, v.r), bien = i >= 0 && i === MOLDE.opuesta(p.cel, p.raiz, p.est);
      let s = dibMolde(K, p.cel, p.raiz, th, M, j => ({ cls: j === p.est ? 'fg' : t >= 1 && j === i ? (bien ? 'fo' : 'ff') : 'fa', et: j === p.est ? '★' : j === i ? '●' : '', tcls: j === p.est ? 'b tg' : 'b' }));
      if (t === 0) mem.rastros.forEach(r => { const [x, y] = enCelda(M, r.v.c, r.v.r); s += K.l(x - 7, y - 7, x + 7, y + 7, 'lf rastro') + K.l(x - 7, y + 7, x + 7, y - 7, 'lf rastro'); });
      return s;
    },
  });

  // 2 · Las sombras de la torre: se suben las torres en el plano; al encender las lámparas, sus sombras deben llenar las dos
  // siluetas pedidas, con la menor cantidad de cubos.
  const ST = { x: 50, w: 52, g: 6, tops: [140, 206], u: 10.5 };
  const KS = [['a0', 'a1', 'a2'], ['b0', 'b1', 'b2']];
  const alturas = v => KS.map(f => f.map(k => v[k]));
  const frente = h => [0, 1, 2].map(c => Math.max(h[0][c], h[1][c]));
  const ladoV = h => h.map(f => Math.max(...f));
  const suma = v => KS.flat().reduce((a, k) => a + v[k], 0);
  const cumpleST = (v, p) => { const h = alturas(v); return frente(h).join() === p.cols.join() && ladoV(h).join() === p.filas.join(); };
  const todasST = () => Array.from({ length: 15625 }, (_, n) => { const v = {}; KS.flat().forEach(k => { v[k] = n % 5; n = Math.floor(n / 5); }); return v; });
  const MINIMO = {};
  const minimo = p => { const key = p.cols.join() + '|' + p.filas.join(); if (MINIMO[key] == null) MINIMO[key] = Math.min(99, ...todasST().filter(v => cumpleST(v, p)).map(suma)); return MINIMO[key]; };
  XG.tacto('sombras-torre', {
    guia: [['slide', 'Sube o baja cada torre en el plano; al comprobar, las lámparas proyectan sus sombras.', { vert: true }]],
    pie: 'Sube las torres del plano.', alto: () => 276,
    ini: () => ({ a0: 1, a1: 1, a2: 1, b0: 1, b1: 1, b2: 1 }),
    asas: () => KS.flatMap((f, r) => f.map((k, c) => ({ k, min: 0, max: 4, paso: 1, r: 11, cara: XG.asa.v, en: v => [ST.x + c * (ST.w + ST.g) + ST.w / 2, ST.tops[r] + 50 - v[k] * ST.u], de: (x, y) => (ST.tops[r] + 50 - y) / ST.u }))),
    ok: (v, p) => cumpleST(v, p) && suma(v) === minimo(p),
    sol: p => todasST().find(v => cumpleST(v, p) && suma(v) === minimo(p)),
    texto: p => `${minimo(p)} cubos, con cada sombra hecha por la torre más alta de su columna o de su fila`,
    vivo: v => `$${suma(v)}\\ \\text{cubos}$`,
    dib(v, K, p, f) {
      const h = alturas(v), F = frente(h), L = ladoV(h), bienF = F.join() === p.cols.join(), bienL = L.join() === p.filas.join();
      let s = K.t(14, 82, 'sombra de frente', 's tm', 'start') + K.l(ST.x - 4, 130, ST.x + 3 * (ST.w + ST.g), 130, 'lm');
      [0, 1, 2].forEach(c => {
        const x = ST.x + c * (ST.w + ST.g) + ST.w / 2 - 15;
        s += K.f(f, K.r(x, 130 - F[c] * 11, 30, F[c] * 11, bienF ? 'fo' : 'ff', 0));
        s += K.r(x, 130 - p.cols[c] * 11, 30, p.cols[c] * 11, 'fn d', 0);
      });
      const xl = ST.x + 3 * (ST.w + ST.g) + 6;
      s += K.t(xl, ST.tops[0] - 8, 'sombra de lado', 's tm', 'start') + K.l(xl, ST.tops[0], xl, ST.tops[1] + 56, 'lm');
      [0, 1].forEach(r => {
        const y = ST.tops[r] + 13;
        s += K.f(f, K.r(xl, y, L[r] * 12, 30, bienL ? 'fo' : 'ff', 0));
        s += K.r(xl, y, p.filas[r] * 12, 30, 'fn d', 0);
      });
      ['atrás', 'adelante'].forEach((e, r) => { s += K.t(ST.x - 6, ST.tops[r] + 32, e, 's tm', 'end'); });
      KS.forEach((fila, r) => fila.forEach((k, c) => {
        const x = ST.x + c * (ST.w + ST.g), y = ST.tops[r];
        s += K.r(x, y, ST.w, 56, 'fc', 6);
        for (let i = 0; i < Math.floor(v[k] + 1e-9); i++) s += K.r(x + 11, y + 50 - (i + 1) * ST.u + 1.5, 30, ST.u - 2, 'cu', 2);
      }));
      // La torre en perspectiva, viva.
      const o = [282, 76], u = 11, cubos = [];
      KS.forEach((fila, r) => fila.forEach((k, c) => { for (let z = 0; z < Math.floor(v[k] + 1e-9); z++) cubos.push([c, r === 0 ? 1 : 0, z]); }));
      cubos.sort((a, b) => (b[0] + b[1]) - (a[0] + a[1]) || a[2] - b[2]).forEach(([x, y, z]) => { s += K.caja(K.iso(o, u, x, y, z), u, 1, 1, 1, 'cu', false); });
      if (f > 0) s += K.f(f, K.t(14, 22, `${suma(v)} cubos`, cumpleST(v, p) && suma(v) === minimo(p) ? 'to' : 'tf', 'start'));
      return s;
    },
    aviso: (v, p) => {
      const h = alturas(v);
      if (frente(h).join() !== p.cols.join()) return 'La sombra de frente no coincide: en cada columna se ve solamente su torre más alta.';
      if (ladoV(h).join() !== p.filas.join()) return 'La sombra de lado no coincide: en cada fila se ve solamente su torre más alta.';
      return `Las dos sombras coinciden, pero sobran cubos (${suma(v)}): busca una torre que haga de las dos sombras a la vez.`;
    },
    bien: (v, p) => `Cada sombra la hace la torre más alta de su columna o de su fila; con ${minimo(p)} cubos no sobra ninguno.`,
  });

  // 3 · La mesa giratoria (ensayo, predice y mira): se dibuja en la tarjeta la silueta que verá el ojo de la izquierda; al lanzar,
  // la mesa gira un cuarto de vuelta (con el ojo encima) y el lado del ojo queda de frente.
  const MG = { x: 26, base: 250, u: 13, C: { yaw: -0.6, pitch: 0.62, s: 25, cx: 214, cy: 150 } };
  const izq = p => p.h.map(f => Math.max(...f));
  XG.ensayo('mesa-giratoria', {
    guia: [['slide', 'Sube las tres barras de la tarjeta y toca ▶: la mesa gira y muestra lo que ve el ojo.', { vert: true }]],
    pie: 'Dibuja en la tarjeta la silueta que verá el ojo y gira la mesa.', alto: () => 270, ms: 2600,
    ini: () => ({ a: 1, b: 1, c: 1 }),
    asas: () => ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: 4, paso: 1, r: 11, cara: XG.asa.v, en: v => [MG.x + i * 32 + 13, MG.base - v[k] * MG.u], de: (x, y) => (MG.base - y) / MG.u })),
    logra: (v, p) => [v.a, v.b, v.c].join() === izq(p).join(),
    resultado: (v, p) => ([v.a, v.b, v.c].join() === izq(p).join() ? 'Desde la izquierda se ve justo lo que dibujaste.' : 'Desde la izquierda se ve otra silueta: compárala con tu tarjeta.'),
    sol: p => { const [a, b, c] = izq(p); return { a, b, c }; },
    texto: p => `las alturas ${izq(p).join(', ')}, de atrás hacia adelante`,
    aviso: () => 'Desde la izquierda cada fila se ve como una sola torre, la más alta; la fila de atrás queda a la izquierda del ojo.',
    bien: () => 'Cada barra es la torre más alta de su fila; la fila de atrás aparece a la izquierda del ojo y la de adelante, a la derecha.',
    lee: v => `$${v.a},\\ ${v.b},\\ ${v.c}$`,
    dib(v, K, p, t, mem) {
      const g = Math.PI / 2 * suave(t), C = MG.C, cubos = [];
      p.h.forEach((f, r) => f.forEach((n, c) => { for (let z = 0; z < n; z++) cubos.push([c - 1.5, 0.5 - r, z]); }));
      const disco = Array.from({ length: 28 }, (_, k) => V3.cam(C, [2.5 * Math.cos(k * Math.PI / 14), 2.5 * Math.sin(k * Math.PI / 14), 0])).map(q => [q[0], q[1]]);
      let s = K.p(disco, 'fc');
      const marca = V3.cam(C, V3.rotZ([0, -2.3, 0], g, [0, 0])); s += K.c(marca[0], marca[1], 3, 'fM');
      const ojo = V3.cam(C, V3.rotZ([-2.9, 0, 0.6], g, [0, 0]));
      s += V3.pinta(K, C, torre(cubos, g, [0, 0], C, 'cu'));
      s += K.c(ojo[0], ojo[1], 9, 'fc') + K.c(ojo[0], ojo[1], 4, 'fk') + K.t(ojo[0], ojo[1] - 14, 'ojo', 's tm');
      // La tarjeta.
      s += K.r(MG.x - 10, MG.base - 84, 116, 98, 'fc', 8) + K.t(MG.x + 48, MG.base - 68, 'lo que verá el ojo', 's tm') + K.l(MG.x - 4, MG.base, MG.x + 94, MG.base, 'lm');
      const real = izq(p), bien = [v.a, v.b, v.c].join() === real.join();
      if (t >= 1) real.forEach((n, i) => { s += K.r(MG.x + i * 32, MG.base - n * MG.u, 26, n * MG.u, bien ? 'fo' : 'ff', 0); });
      mem.rastros.forEach(r => ['a', 'b', 'c'].forEach((k, i) => { s += K.l(MG.x + i * 32, MG.base - r.v[k] * MG.u, MG.x + i * 32 + 26, MG.base - r.v[k] * MG.u, 'lf rastro'); }));
      ['a', 'b', 'c'].forEach((k, i) => { const n = Math.max(0, v[k]); s += K.r(MG.x + i * 32, MG.base - n * MG.u, 26, n * MG.u, t >= 1 ? 'fn d' : 'fa', 0); });
      return s;
    },
  });

  // 4 · La carpa que cierra: se estira la cara triangular del molde; al comprobar, las cuatro caras se levantan y la punta debe
  // tocar la argolla del poste (altura, media base y cara forman un triángulo rectángulo).
  const PC = { yaw: 0, pitch: 0.95, s: 13, cx: 170, cy: 124 };
  const altoPunta = (sl, b) => (sl > b / 2 ? Math.sqrt(sl * sl - b * b / 4) : 0);
  XG.tacto('cierra-piramide', {
    guia: [['drag', 'Estira la cara del molde; al comprobar, las cuatro caras se levantan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Estira las caras de la carpa.', alto: () => 262,
    ini: () => ({ sl: 2 }),
    asas: p => [{ k: 'sl', min: 1, max: 8, paso: 0.5, cara: XG.asa.v, en: v => [PC.cx, PC.cy + PC.s * Math.sin(PC.pitch) * (p.b / 2 + v.sl)], de: (x, y) => (y - PC.cy) / (PC.s * Math.sin(PC.pitch)) - p.b / 2 }],
    ok: (v, p) => casi(altoPunta(v.sl, p.b), p.h), sol: p => ({ sl: Math.sqrt(p.h * p.h + p.b * p.b / 4) }), texto: p => `caras de ${N(Math.sqrt(p.h * p.h + p.b * p.b / 4))} m de alto`,
    dib(v, K, p, f) {
      const m = p.b / 2, sl = v.sl, aT = sl > m ? Math.acos(m / sl) : Math.PI / 2, a = aT * suave(f), hp = altoPunta(sl, p.b), bien = casi(hp, p.h);
      const tri = g => [[-m, -m, 0], [m, -m, 0], [0, -m - sl * Math.cos(a), sl * Math.sin(a)]].map(q => V3.rotZ(q, g, [0, 0]));
      const caras = [{ p: [[-m, -m, 0], [m, -m, 0], [m, m, 0], [-m, m, 0]], cls: 'fc' }, ...[0, 1, 2, 3].map(k => ({ p: tri(k * Math.PI / 2), cls: f >= 1 ? (bien ? 'fo' : 'ff') : k === 0 ? 'fg' : 'fa' }))];
      let s = V3.pinta(K, PC, caras);
      const b0 = V3.cam(PC, [0, 0, 0]), b1 = V3.cam(PC, [0, 0, p.h]);
      s += K.l(b0[0], b0[1], b1[0], b1[1], 'lm d') + `<ellipse class="xl lg" cx="${K.n(b1[0])}" cy="${K.n(b1[1])}" rx="7" ry="3"/>` + K.t(b1[0] + 12, b1[1] + 4, `argolla a ${p.h} m`, 's tg', 'start');
      const e = V3.cam(PC, [m, m, 0]), e2 = V3.cam(PC, [-m, m, 0]);
      s += K.t((e[0] + e2[0]) / 2, e[1] - 6, `base ${p.b} m`, 's tm');
      if (f >= 1) { const q = V3.cam(PC, [0, 0, hp]); s += K.t(q[0] - 12, q[1] - 8, sl > m ? `punta a ${N(hp)} m` : 'no se juntan', bien ? 'to' : 'tf', 'end'); }
      return s;
    },
    aviso: (v, p) => (v.sl <= p.b / 2 ? 'Con caras tan cortas, las puntas no alcanzan a juntarse sobre el centro.' : `Con caras de ${N(v.sl)} m la punta queda a ${N(altoPunta(v.sl, p.b))} m: la cara es la hipotenusa de un triángulo con la altura y media base.`),
    bien: (v, p) => `Altura ${p.h} y media base ${N(p.b / 2)}: ${p.h * p.h} + ${N(p.b * p.b / 4)} = ${N(v.sl * v.sl)}, y la cara mide ${N(v.sl)} m.`,
    lee: (v, p) => `$h = \\sqrt{${T(v.sl)}^2 - ${T(p.b / 2)}^2}$`,
  });

  // 5 · La etiqueta de la lata (ensayo): se corta la tira de un largo y, al lanzar, se enrolla sobre la tapa.
  const EL = { x: 70, y: 96, u: 6 };
  const vueltaL = p => 2 * 3.14 * p.r;
  XG.ensayo('enrolla-etiqueta', {
    guia: [['drag', 'Corta la tira a un largo y toca ▶: se enrolla sobre la tapa.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corta la etiqueta y enróllala.', alto: () => 210, ms: 2200, lanza: () => [312, 40],
    ini: () => ({ L: 10 }),
    asas: () => [{ k: 'L', min: 5, max: 40, paso: 0.2, teclaH: true, cara: XG.asa.h, en: v => [EL.x + v.L * EL.u, EL.y + 64], de: x => (x - EL.x) / EL.u }],
    logra: (v, p) => casi(v.L, vueltaL(p)),
    resultado: (v, p) => { const d = Math.round((v.L - vueltaL(p)) * 10) / 10; return casi(d, 0) ? 'Cerró justo: sin hueco y sin montarse.' : d < 0 ? `Faltaron ${N(-d)} cm para cerrar la vuelta.` : `Sobraron ${N(d)} cm: se montó sobre sí misma.`; },
    sol: p => ({ L: Math.round(vueltaL(p) * 10) / 10 }), texto: p => `${N(vueltaL(p))} cm`,
    aviso: () => 'La etiqueta da una vuelta completa a la tapa: mide lo mismo que su circunferencia, 2 por 3.14 por el radio, y no el diámetro.',
    bien: (v, p) => `Una vuelta completa: 2 × 3.14 × ${p.r} = ${N(vueltaL(p))} cm.`,
    lee: v => `$L = ${T(v.L)}\\ \\text{cm}$`,
    dib(v, K, p, t, mem) {
      const R = p.r * EL.u, cx = EL.x, cy = EL.y - 20, L = v.L, s0 = L * suave(t), a0 = -90, aE = a0 + s0 / p.r * 180 / Math.PI, Cv = vueltaL(p);
      let s = K.c(cx, cy, R, 'fc') + K.l(cx, cy, cx + R, cy, 'lm d') + K.t(cx + R / 2, cy - 5, `${p.r} cm`, 's tm') + K.c(cx, cy, 2.5, 'fk');
      if (s0 > 0.01) {
        s += K.arc(cx, cy, R + 4, a0, a0 + Math.min(aE - a0, 359.9), 'lg gr');
        if (aE - a0 > 360) s += K.arc(cx, cy, R + 9, a0, aE - 360, 'lf gr');
      }
      // Lo que queda suelto sale tangente desde donde va el enrollado.
      const q = XPK.at(cx, cy, R + 4, aE), ta = (aE + 90) * Math.PI / 180, resto = (L - s0) * EL.u;
      if (resto > 0.5 && t > 0) s += `<line class="xl lg" x1="${K.n(q[0])}" y1="${K.n(q[1])}" x2="${K.n(q[0] + resto * Math.cos(ta))}" y2="${K.n(q[1] - resto * Math.sin(ta))}" style="stroke-width:8"/>`;
      if (t >= 1) {
        const bien = casi(L, Cv);
        if (!bien && L < Cv) s += K.arc(cx, cy, R + 4, aE, a0 + 360, 'lf gr') + K.t(cx + R + 30, cy + 4, 'hueco', 'tf', 'start');
        else s += K.t(cx + R + 30, cy + 4, bien ? 'cierra' : 'se monta', bien ? 'to' : 'tf', 'start');
      }
      // La regla y la tira que se corta.
      const y = EL.y + 76;
      if (t === 0) s += `<line class="xl lg" x1="${EL.x}" y1="${EL.y + 64}" x2="${K.n(EL.x + L * EL.u)}" y2="${EL.y + 64}" style="stroke-width:8"/>`;
      s += K.l(EL.x, y, EL.x + 40 * EL.u, y, 'lm');
      for (let c = 0; c <= 40; c++) s += K.l(EL.x + c * EL.u, y, EL.x + c * EL.u, y + (c % 5 ? 3 : 7), 'lm') + (c % 10 || !c ? '' : K.t(EL.x + c * EL.u, y + 20, c, 's tm'));
      s += K.t(EL.x - 6, y + 4, 'cm', 's tm', 'end');
      mem.rastros.forEach(r => { s += K.l(EL.x + r.v.L * EL.u, y - 8, EL.x + r.v.L * EL.u, y + 8, 'lf rastro'); });
      return s;
    },
  });

  // 6 · El molde que se repara: falta la tapa; se pega donde el molde cierre la caja y la tapa quede con su bisagra en la cara de la
  // estrella (la cara que falta tiene cuatro lugares donde cierra, uno por cada arista; solo uno la cuelga de la estrella).
  const RM = { s: 40, cx: 170, cy: 110 };
  const celRM = (p, v) => [...p.fijas, [Math.round(v.c), Math.round(v.r)]];
  const pegada = (p, v) => Math.abs(p.fijas[p.est][0] - v.c) + Math.abs(p.fijas[p.est][1] - v.r) === 1;
  const vale = (p, v) => MOLDE.cierra(celRM(p, v), p.raiz) && pegada(p, v);
  const vecina = (p, v) => !p.fijas.some(q => q[0] === v.c && q[1] === v.r) && p.fijas.some(q => Math.abs(q[0] - v.c) + Math.abs(q[1] - v.r) === 1);
  const camRM = p => camMolde([...p.fijas, p.marco[0], p.marco[1]], p.raiz, RM.s, RM.cx, RM.cy);
  XG.tacto('repara-molde', {
    guia: [['drag', 'Arrastra la tapa a un borde del molde; al comprobar, el molde se dobla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pega la tapa en un borde del molde.', alto: () => 240,
    ini: p => ({ c: p.ini[0], r: p.ini[1] }),
    asas: p => { const M = camRM(p); return [{ k: ['c', 'r'], min: p.marco[0], max: p.marco[1], paso: 1, r: 12, cara: XG.asa.xy, limita: v => vecina(p, v), en: v => enCelda(M, v.c, v.r), de: (x, y) => deCelda(M, x, y) }]; },
    ok: (v, p) => vale(p, v),
    sol: p => { for (let c = p.marco[0][0]; c <= p.marco[1][0]; c++) for (let r = p.marco[0][1]; r <= p.marco[1][1]; r++) if (vecina(p, { c, r }) && vale(p, { c, r })) return { c, r }; return { c: 0, r: 0 }; },
    texto: () => 'la tapa pegada a la estrella, en el único borde donde el molde cierra',
    dib(v, K, p, f) {
      const M = camRM(p), cel = celRM(p, v), cierra = MOLDE.cierra(cel, p.raiz), bien = vale(p, v);
      let s = '';
      for (let c = p.marco[0][0]; c <= p.marco[1][0]; c++) for (let r = p.marco[0][1]; r <= p.marco[1][1]; r++) { if (!vecina(p, { c, r })) continue; const [x, y] = enCelda(M, c, r); s += K.c(x, y, 2.5, 'fM'); }
      const th = Math.PI / 2 * suave(cierra ? f : Math.min(f, 0.7));
      s += dibMolde(K, cel, p.raiz, th, M, j => ({ cls: j === p.est ? 'fg' : j === 5 ? (f >= 1 ? (bien ? 'fo' : 'ff') : 'fA') : 'fa', et: j === p.est ? '★' : j === 5 ? 'tapa' : '', tcls: j === p.est ? 'b tg' : 's tc' }));
      if (f >= 1) s += K.t(170, 230, cierra ? (bien ? 'cierra, y la tapa cuelga de la estrella' : 'cierra, pero la tapa no cuelga de la estrella') : 'no cierra: dos caras chocan', bien ? 'to' : 'tf');
      return s;
    },
    aviso: (v, p) => (MOLDE.cierra(celRM(p, v), p.raiz) ? 'El molde cierra, pero la bisagra de la tapa quedó en otra cara: la tapa debe ir pegada a un borde de la estrella.' : pegada(p, v) ? 'La tapa está pegada a la estrella, pero así el molde no cierra: al doblarlo, la tapa cae sobre una cara que ya está.' : 'Así el molde no cierra: al doblarlo, dos caras caen en el mismo lado de la caja.'),
    bien: () => 'Ese es el único borde de la estrella donde la tapa cae en el lado vacío de la caja: el molde cierra y la tapa cuelga de la estrella.',
  });

  // 7 · El dado que rueda (suelta): se elige el número que quedará arriba y, al soltar, el dado rueda de verdad.
  const DD = { C: { yaw: -0.5, pitch: 0.5, s: 46, cx: 120, cy: 118 }, y: 210, x0: 86, dx: 40 };
  const rodar = (et, dir) => (dir === 'adelante' ? { T: et.B, F: et.T, D: et.F, B: et.D, R: et.R, L: et.L } : { T: et.L, R: et.T, D: et.R, L: et.D, F: et.F, B: et.B });
  const etDado = t => ({ T: t.T, F: t.F, R: t.R, D: 7 - t.T, B: 7 - t.F, L: 7 - t.R });
  const arriba = t => { let e = etDado(t); for (let i = 0; i < t.n; i++) e = rodar(e, t.dir); return e.T; };
  const CARAD = [['T', [0, 0, 1], [[-0.5, -0.5, 1], [0.5, -0.5, 1], [0.5, 0.5, 1], [-0.5, 0.5, 1]]], ['D', [0, 0, -1], [[-0.5, -0.5, 0], [-0.5, 0.5, 0], [0.5, 0.5, 0], [0.5, -0.5, 0]]], ['F', [0, -1, 0], [[-0.5, -0.5, 0], [0.5, -0.5, 0], [0.5, -0.5, 1], [-0.5, -0.5, 1]]], ['B', [0, 1, 0], [[-0.5, 0.5, 0], [-0.5, 0.5, 1], [0.5, 0.5, 1], [0.5, 0.5, 0]]], ['L', [-1, 0, 0], [[-0.5, -0.5, 0], [-0.5, -0.5, 1], [-0.5, 0.5, 1], [-0.5, 0.5, 0]]], ['R', [1, 0, 0], [[0.5, -0.5, 0], [0.5, 0.5, 0], [0.5, 0.5, 1], [0.5, -0.5, 1]]]];
  const dado = (K, t, f, x) => {
    const C = DD.C, n = t.n, fin = f >= 1, w = Math.min(n - 1e-9, f * n), k = fin ? n : Math.floor(w), th = fin ? 0 : suave(w - k) * Math.PI / 2;
    let e = etDado(t); for (let i = 0; i < k; i++) e = rodar(e, t.dir);
    const ad = t.dir === 'adelante';
    const mueve = P => {
      const Q = ad ? [P[0], P[1] - k, P[2]] : [P[0] + k, P[1], P[2]];
      if (ad) { const y0 = -k - 0.5, dy = Q[1] - y0; return [Q[0], y0 + dy * Math.cos(th) - Q[2] * Math.sin(th), dy * Math.sin(th) + Q[2] * Math.cos(th)]; }
      const x0 = k + 0.5, dx = Q[0] - x0; return [x0 + dx * Math.cos(th) + Q[2] * Math.sin(th), Q[1], -dx * Math.sin(th) + Q[2] * Math.cos(th)];
    };
    const giraN = nn => (ad ? [nn[0], nn[1] * Math.cos(th) - nn[2] * Math.sin(th), nn[1] * Math.sin(th) + nn[2] * Math.cos(th)] : [nn[0] * Math.cos(th) + nn[2] * Math.sin(th), nn[1], -nn[0] * Math.sin(th) + nn[2] * Math.cos(th)]);
    const caras = CARAD.filter(([, nn]) => V3.ve(C, giraN(nn))).map(([q, , P]) => ({ p: P.map(mueve), cls: fin && q === 'T' ? (e.T === x ? 'fo' : 'ff') : q === 'T' ? 'fc b' : 'fc', et: String(e[q]) }));
    return V3.pinta(K, C, caras);
  };
  XG.suelta('dado-vuelca', {
    guia: [['drag', 'Lleva la ficha al número que quedará arriba y suelta: el dado rueda.', { tile: '●', slot: 'ahí' }]],
    alto: 236, ms: 1700, pie: 'Elige el número y suelta para que el dado ruede.',
    asa: () => ({ min: 1, max: 6, paso: 1, ini: 1, cara: (px, py, x) => `<g class="xp-tok"><circle cx="${XPK.n(px)}" cy="${XPK.n(py)}" r="14"/><text x="${XPK.n(px)}" y="${XPK.n(py + 5)}">${x}</text></g>`, en: x => [DD.x0 + (x - 1) * DD.dx, DD.y], de: px => 1 + (px - DD.x0) / DD.dx }),
    meta: t => arriba(t),
    dib(t, x, K, p, f) {
      let s = dado(K, t, f, x);
      const fl = t.dir === 'adelante' ? (t.n > 1 ? `rueda ${t.n} veces hacia ti` : 'rueda una vez hacia ti') : 'rueda una vez a la derecha';
      s += K.t(326, 26, fl, 's ta', 'end');
      for (let n = 1; n <= 6; n++) s += K.r(DD.x0 + (n - 1) * DD.dx - 15, DD.y - 15, 30, 30, 'fc', 7) + K.t(DD.x0 + (n - 1) * DD.dx, DD.y + 5, n, 's tm');
      return s + K.t(DD.x0 - 22, DD.y + 5, 'arriba:', 's tm', 'end');
    },
    falla: (t, x) => { const e = etDado(t), ad = t.dir === 'adelante'; return x === (ad ? e.F : e.R) ? 'Ese número estaba a la vista y se va hacia donde rueda el dado: arriba sube la cara del lado contrario.' : x === (ad ? e.R : e.F) ? 'Esa cara está de lado: al rodar en esa dirección no se mueve de su sitio. Arriba sube la cara del lado contrario.' : 'Arriba no queda ese: piensa qué cara viene desde el lado contrario al que rueda; las opuestas suman 7.'; },
    cuenta: t => `$\\text{arriba: } ${arriba(t)}$`,
  });

  // ───────────────────────────── Lección 3 · radar y coordenadas ─────────────────────────────

  // 1 · El radar (ensayo): el barco da vueltas alrededor de la isla; se fija el ángulo y la distancia de la sonda para que llegue
  // al mismo tiempo que el barco. La estela dice cuánto avanza el barco en un minuto.
  const RD = { x: 170, y: 140, u: 13, rim: 124 };
  const metaR = p => ({ g: (p.g0 + p.w * p.min) % 360, r: p.r0 });
  const barco = (K, x, y, g, cls) => K.p([[-9, -4], [7, -4], [11, 0], [7, 4], [-9, 4]].map(q => gira(q, [0, 0], g + 90)).map(([a, b]) => [x + a, y - b]), cls);
  XG.ensayo('radar-barco', {
    guia: [['turn', 'Gira el rayo desde el borde, corre la sonda sobre él y toca ▶ para lanzarla.', {}]],
    pie: 'Fija el ángulo y la distancia de la sonda del radar.', alto: () => 290, ms: 2600, vive: true,
    ini: () => ({ g: 0, r: 2 }),
    asas: () => [
      { k: 'g', min: 0, max: 345, paso: 15, cara: XG.asa.xy, en: v => XPK.at(RD.x, RD.y, RD.rim, v.g), de: (x, y) => vuelta(ang(x, y, RD.x, RD.y)) },
      { k: 'r', min: 1, max: 7, paso: 1, cara: XG.asa.punto, en: v => XPK.at(RD.x, RD.y, v.r * RD.u, v.g), de: (x, y, v) => { const a = v.g * Math.PI / 180; return ((x - RD.x) * Math.cos(a) - (y - RD.y) * Math.sin(a)) / RD.u; } },
    ],
    logra: (v, p) => { const m = metaR(p); return v.g === m.g && v.r === m.r; },
    resultado: (v, p) => { const m = metaR(p); return v.g === m.g && v.r === m.r ? 'La sonda y el barco llegaron juntos.' : v.g === m.g ? 'Buen rumbo, pero la sonda no cayó en el anillo del barco.' : 'Cuando la sonda llegó, el barco estaba en otro lugar.'; },
    sol: p => metaR(p), texto: p => { const m = metaR(p); return `${m.r} anillos a ${m.g}°`; },
    aviso: () => 'El barco no cambia de anillo: solo cambia su ángulo. Mira cuánto avanzó entre las marcas de la estela y súmale eso por cada minuto que tarda la sonda.',
    bien: (v, p) => `En ${p.min} minutos el barco avanza ${p.w * p.min}°: de ${p.g0}° pasa a ${metaR(p).g}°, siempre en el anillo ${p.r0}.`,
    lee: v => `$(${T(v.r)};\\ ${T(v.g)}^\\circ)$`,
    dib(v, K, p, t, mem) {
      const { x, y, u } = RD;
      let s = K.c(x, y, 8 * u + 6, 'fc');
      for (let r = 1; r <= 8; r++) s += K.arc(x, y, r * u, 0, 359.95, r % 2 ? 'lr' : 'lm');
      for (let g = 0; g < 360; g += 30) { const a = XPK.at(x, y, 8 * u + 6, g), b = XPK.at(x, y, 8 * u - 2, g), q = XPK.at(x, y, 8 * u + 18, g); s += K.l(a[0], a[1], b[0], b[1], 'lm') + K.t(q[0], q[1] + 4, `${g}°`, 's tm'); }
      // El barrido que gira solo.
      if (t === 0 && mem.reloj) { const b = (mem.reloj * 50) % 360; s += `<g opacity=".28">${K.sec(x, y, 8 * u, b - 24, b, 'fo')}</g>`; }
      // El barco: estela de los minutos anteriores y su lugar.
      const gb = p.g0 + p.w * p.min * suave(t), P = XPK.at(x, y, p.r0 * u, gb);
      [2, 1].forEach(k => { const q = XPK.at(x, y, p.r0 * u, p.g0 - p.w * k); s += K.c(q[0], q[1], 3.5, k === 2 ? 'fM rastro' : 'fM'); });
      s += K.arc(x, y, p.r0 * u, p.g0 - 2 * p.w, gb, 'lm d');
      mem.rastros.forEach(r => { const q = XPK.at(x, y, r.v.r * u, r.v.g); s += K.l(q[0] - 6, q[1] - 6, q[0] + 6, q[1] + 6, 'lf rastro') + K.l(q[0] - 6, q[1] + 6, q[0] + 6, q[1] - 6, 'lf rastro'); });
      const m = metaR(p), bien = v.g === m.g && v.r === m.r;
      s += barco(K, P[0], P[1], gb, t >= 1 && bien ? 'fo' : 'fG');
      // El rayo y la sonda.
      const R = XPK.at(x, y, 8 * u, v.g), S = XPK.at(x, y, v.r * u * suave(t), v.g), D = XPK.at(x, y, v.r * u, v.g);
      s += K.l(x, y, R[0], R[1], 'la') + K.c(x, y, 4, 'fk');
      if (t > 0) s += K.c(S[0], S[1], 5, t >= 1 ? (bien ? 'fo' : 'fF') : 'fA');
      if (t >= 1 && !bien) s += K.c(D[0], D[1], 9, 'fn d');
      return s;
    },
  });

  // 2 · La estaca del cuadrado: con A y B ya clavadas, se ponen C y D para cerrar una cerca cuadrada hacia el lago.
  const GQ = plano({ x0: 0, x1: 7, y0: -2, y1: 7, u: 22, ox: 93, oy: 214 });
  const esqCD = p => { const [a, b] = p.A, [c, d] = p.B, wx = c - a, wy = d - b; return { cx: c - wy, cy: d + wx, dx: a - wy, dy: b + wx }; };
  XG.tacto('estaca-cuadrada', {
    guia: [['drag', 'Arrastra las estacas C y D hasta cerrar la cerca; al comprobar, se miden lados y esquinas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Clava las estacas C y D.', alto: () => 264,
    ini: p => ({ cx: p.ini[0], cy: p.ini[1], dx: p.ini[2], dy: p.ini[3] }),
    asas: () => [
      { k: ['cx', 'cy'], min: [GQ.x0, GQ.y0], max: [GQ.x1, GQ.y1], paso: 1, cara: XG.asa.xy, en: v => [GQ.X(v.cx), GQ.Y(v.cy)], de: (x, y) => [GQ.gx(x), GQ.gy(y)], limita: v => !(v.cx === v.dx && v.cy === v.dy) },
      { k: ['dx', 'dy'], min: [GQ.x0, GQ.y0], max: [GQ.x1, GQ.y1], paso: 1, cara: XG.asa.xy, en: v => [GQ.X(v.dx), GQ.Y(v.dy)], de: (x, y) => [GQ.gx(x), GQ.gy(y)], limita: v => !(v.cx === v.dx && v.cy === v.dy) },
    ],
    ok: (v, p) => { const m = esqCD(p); return v.cx === m.cx && v.cy === m.cy && v.dx === m.dx && v.dy === m.dy; },
    sol: p => esqCD(p), texto: p => { const m = esqCD(p); return `C en (${m.cx}, ${m.cy}) y D en (${m.dx}, ${m.dy})`; },
    vivo: v => `$C(${T(v.cx)}, ${T(v.cy)})\\quad D(${T(v.dx)}, ${T(v.dy)})$`,
    dib(v, K, p, f) {
      let s = K.r(GQ.X(0), 4, 7 * GQ.u, 16, 'fa', 8) + K.t(GQ.X(3.5), 16, 'lago', 's ta') + red(K, GQ);
      const Q = [p.A, p.B, [v.cx, v.cy], [v.dx, v.dy]], S = pts(GQ, Q), m = esqCD(p), bien = v.cx === m.cx && v.cy === m.cy && v.dx === m.dx && v.dy === m.dy;
      s += K.p(S, f >= 1 ? (bien ? 'fo' : 'ff') : 'fn') + K.pl([...S, S[0]], 'lg d');
      ['A', 'B'].forEach((e, i) => { s += K.c(S[i][0], S[i][1], 6, 'fG') + K.t(S[i][0] + (i ? 10 : -10), S[i][1] + 16, e, 'b tg'); });
      s += K.t(S[2][0] + 14, S[2][1] - 8, 'C', 'b ta') + K.t(S[3][0] - 14, S[3][1] - 8, 'D', 'b ta');
      if (f > 0) {
        let r = '';
        for (let i = 0; i < 4; i++) { const P = Q[i], Q2 = Q[(i + 1) % 4], L2 = (Q2[0] - P[0]) ** 2 + (Q2[1] - P[1]) ** 2; r += K.t((S[i][0] + S[(i + 1) % 4][0]) / 2 + 8, (S[i][1] + S[(i + 1) % 4][1]) / 2 - 6, `√${L2}`, 's tm', 'start'); }
        s += K.f(f, r);
      }
      return s;
    },
    aviso: () => 'Gira la flecha de A a B un cuarto de vuelta, contra el reloj: lo que avanzaba a la derecha ahora sube y lo que subía ahora va a la izquierda. Esa flecha lleva de B a C y de A a D.',
    bien: (v, p) => { const [a, b] = p.A, [c, d] = p.B; return `De A a B se avanza (${N(c - a)}, ${N(d - b)}); girada un cuarto de vuelta queda (${N(-(d - b))}, ${N(c - a)}): los cuatro lados miden √${(c - a) ** 2 + (d - b) ** 2} y las esquinas son rectas.`; },
  });

  // 3 · El contraejemplo del radio: alguien dice que a cierta distancia del origen solo están los puntos sobre los ejes; se
  // arrastra un punto que le lleve la contraria. Al comprobar, el compás traza todos los que están a esa distancia.
  const GR = plano({ x0: -10, x1: 10, y0: -10, y1: 10, u: 11, ox: 170, oy: 122 });
  XG.tacto('otro-radio', {
    guia: [['drag', 'Arrastra el punto; al comprobar, el compás traza todos los que están a esa distancia.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el punto por la cuadrícula.', alto: () => 246,
    ini: p => ({ x: p.d, y: 0 }),
    asas: () => [{ k: ['x', 'y'], min: [GR.x0, GR.y0], max: [GR.x1, GR.y1], paso: 1, cara: XG.asa.xy, en: v => [GR.X(v.x), GR.Y(v.y)], de: (x, y) => [GR.gx(x), GR.gy(y)] }],
    ok: (v, p) => v.x !== 0 && v.y !== 0 && v.x * v.x + v.y * v.y === p.d * p.d,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }), texto: p => `por ejemplo (${p.sol[0]}, ${p.sol[1]})`,
    vivo: v => `$(${T(v.x)}, ${T(v.y)})$`,
    dib(v, K, p, f) {
      let s = red(K, GR);
      const P = [GR.X(v.x), GR.Y(v.y)], O = [GR.X(0), GR.Y(0)], d2 = v.x * v.x + v.y * v.y, bien = v.x !== 0 && v.y !== 0 && d2 === p.d * p.d;
      s += K.l(O[0], O[1], P[0], P[1], 'la d') + K.c(O[0], O[1], 4, 'fk');
      if (f > 0) s += K.f(f, K.arc(O[0], O[1], p.d * GR.u * Math.min(1, f * 1.2), 0, 359.95, 'lg gr') + K.pl([O, [P[0], O[1]], P], 'lm d') + K.t(P[0] + 10, P[1] - 10, `√${N(d2)}`, bien ? 'to' : 'tf', 'start'));
      return s + K.c(P[0], P[1], 5, f >= 1 ? (bien ? 'fo' : 'fF') : 'fA');
    },
    aviso: (v, p) => (v.x === 0 || v.y === 0 ? 'Ese punto está sobre un eje: es justo de los que él ya nombró. Busca uno que no esté sobre los ejes.' : `Ese punto está a √${v.x * v.x + v.y * v.y} del origen; para estar a ${p.d}, los cuadrados de sus dos coordenadas deben sumar ${p.d * p.d}.`),
    bien: (v, p) => `${v.x * v.x} + ${v.y * v.y} = ${p.d * p.d}: ese punto está a ${p.d} del origen y no está sobre los ejes. La afirmación era falsa.`,
  });

  // 4 · El dron atado al rincón: el cable debe quedar tenso y el dron, sobre la línea pintada del piso. Una asa mueve su sombra en
  // el piso y la otra, su altura.
  const DR = { ox: 170, oy: 124, u: 12 };
  const iso3 = (x, y, z) => [DR.ox + (x - y) * DR.u * 0.866, DR.oy + (x + y) * DR.u * 0.4 - z * DR.u];
  XG.tacto('dron-rincon', {
    guia: [['drag', 'Mueve la sombra del dron en el piso y súbelo con la otra asa; al comprobar, el cable se tensa.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve el dron: su sombra y su altura.', alto: () => 262,
    ini: () => ({ x: 2, y: 4, z: 6 }),
    asas: p => [
      { k: ['x', 'y'], min: [0, 0], max: [p.lado, p.lado], paso: 1, r: 11, cara: XG.asa.xy, en: v => iso3(v.x, v.y, 0), de: (sx, sy) => { const a = (sx - DR.ox) / (DR.u * 0.866), b = (sy - DR.oy) / (DR.u * 0.4); return [(a + b) / 2, (b - a) / 2]; } },
      { k: 'z', min: 1, max: p.alto, paso: 1, r: 11, cara: XG.asa.v, en: v => iso3(v.x, v.y, v.z), de: (sx, sy, v) => (iso3(v.x, v.y, 0)[1] - sy) / DR.u },
    ],
    ok: (v, p) => v.x === v.y && v.x * v.x + v.y * v.y + v.z * v.z === p.cable * p.cable,
    sol: p => ({ x: p.sol[0], y: p.sol[1], z: p.sol[2] }), texto: p => `el dron en (${p.sol.join(', ')})`,
    vivo: v => `$(${T(v.x)}, ${T(v.y)}, ${T(v.z)})$`,
    dib(v, K, p, f) {
      const L = p.lado, Hh = p.alto, P = iso3;
      let s = K.p([P(0, 0, 0), P(L, 0, 0), P(L, L, 0), P(0, L, 0)], 'fc') + K.p([P(0, 0, 0), P(0, 0, Hh), P(0, L, Hh), P(0, L, 0)], 'fa') + K.p([P(0, 0, 0), P(0, 0, Hh), P(L, 0, Hh), P(L, 0, 0)], 'fa');
      for (let i = 1; i < L; i++) s += K.l(...P(i, 0, 0), ...P(i, L, 0), 'lr') + K.l(...P(0, i, 0), ...P(L, i, 0), 'lr');
      const E = P(L, L, 0);
      s += K.l(...P(0, 0, 0), ...E, 'lg gr') + K.t(E[0], E[1] + 18, 'línea pintada', 's tg');
      const D = P(v.x, v.y, Math.max(1, v.z)), Sh = P(v.x, v.y, 0), O = P(0, 0, 0), c2 = v.x * v.x + v.y * v.y + v.z * v.z, bien = v.x === v.y && c2 === p.cable * p.cable;
      s += `<ellipse class="xf fM" cx="${K.n(Sh[0])}" cy="${K.n(Sh[1])}" rx="9" ry="4"/>` + K.l(Sh[0], Sh[1], D[0], D[1], 'lm d');
      s += K.c(O[0], O[1], 4, 'fk') + K.t(O[0], O[1] - 8, 'rincón', 's tm');
      if (f > 0) s += K.f(f, K.l(O[0], O[1], D[0], D[1], bien ? 'lo gr' : 'lf gr') + K.t((O[0] + D[0]) / 2 - 10, (O[1] + D[1]) / 2, `√${c2}`, bien ? 'to' : 'tf', 'end'));
      else { const M = [(O[0] + D[0]) / 2, Math.max(O[1], D[1]) + 26]; s += `<path class="xl lm d" d="M${K.n(O[0])} ${K.n(O[1])} Q${K.n(M[0])} ${K.n(M[1])} ${K.n(D[0])} ${K.n(D[1])}"/>`; }
      s += K.r(D[0] - 12, D[1] - 4, 24, 8, 'fA', 4) + K.l(D[0] - 15, D[1] - 7, D[0] - 5, D[1] - 7, 'la') + K.l(D[0] + 5, D[1] - 7, D[0] + 15, D[1] - 7, 'la');
      return s;
    },
    aviso: (v, p) => (v.x !== v.y ? 'El dron debe ir sobre la línea pintada: ahí sus dos coordenadas del piso son iguales.' : `En (${v.x}, ${v.y}, ${v.z}) el cable mediría √${v.x * v.x + v.y * v.y + v.z * v.z}: para medir ${p.cable}, los tres cuadrados deben sumar ${p.cable * p.cable}.`),
    bien: (v, p) => `${v.x * v.x} + ${v.y * v.y} + ${v.z * v.z} = ${p.cable * p.cable}: el cable de ${p.cable} m queda tenso y el dron vuela sobre la línea.`,
  });

  // 5 · La antena entre dos pueblos (ensayo): se pone la antena en la carretera y, al lanzar, la señal sale en ondas; debe llegar a
  // los dos pueblos al mismo tiempo.
  const GA = plano({ x0: 0, x1: 10, y0: 0, y1: 7, u: 26, ox: 40, oy: 216 });
  const dist = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
  XG.ensayo('antena-pueblos', {
    guia: [['drag', 'Corre la antena por la carretera y toca ▶: la señal sale en ondas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon la antena en la carretera y enciéndela.', alto: () => 250, ms: 2400, lanza: () => [44, 22],
    ini: () => ({ x: 0 }),
    asas: () => [{ k: 'x', min: 0, max: 9, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [GA.X(v.x), GA.Y(0)], de: x => GA.gx(x) }],
    logra: (v, p) => casi(dist([v.x, 0], p.A) ** 2, dist([v.x, 0], p.B) ** 2),
    resultado: (v, p) => { const a = dist([v.x, 0], p.A), b = dist([v.x, 0], p.B); return casi(a * a, b * b) ? 'La señal llegó a los dos pueblos al mismo tiempo.' : `La señal llegó primero a ${a < b ? 'A' : 'B'}: ese pueblo quedó más cerca.`; },
    sol: p => ({ x: p.sol }), texto: p => `la antena en (${N(p.sol)}, 0)`,
    aviso: () => 'La antena debe quedar igual de lejos de A y de B. Con Pitágoras, cada distancia sale de lo que se avanza de lado y de lo que se sube.',
    bien: (v, p) => `Desde (${N(v.x)}, 0): ${N((v.x - p.A[0]) ** 2)} + ${p.A[1] ** 2} = ${N((v.x - p.B[0]) ** 2)} + ${p.B[1] ** 2}, y las dos distancias son iguales.`,
    lee: (v, p) => `$\\sqrt{${T((v.x - p.A[0]) ** 2 + p.A[1] ** 2)}}\\ \\text{y}\\ \\sqrt{${T((v.x - p.B[0]) ** 2 + p.B[1] ** 2)}}$`,
    dib(v, K, p, t, mem) {
      let s = red(K, GA) + K.r(GA.X(0) - 6, GA.Y(0) - 5, 10 * GA.u + 12, 10, 'fz', 4) + K.t(GA.X(10), GA.Y(0) + 22, 'carretera', 's tm', 'end');
      const a = dist([v.x, 0], p.A), b = dist([v.x, 0], p.B), R = Math.max(a, b) * 1.08 * suave(t), Q = [GA.X(v.x), GA.Y(0)];
      mem.rastros.forEach(r => { s += K.l(GA.X(r.v.x), GA.Y(0) - 10, GA.X(r.v.x), GA.Y(0) + 10, 'lf rastro'); });
      if (t > 0) for (let k = 0; k < 3; k++) { const rr = R - k * 0.9; if (rr > 0.1) s += K.arc(Q[0], Q[1], rr * GA.u, 0, 180, k ? 'lr' : 'lg'); }
      [['A', p.A, a], ['B', p.B, b]].forEach(([e, P, d]) => {
        const S = [GA.X(P[0]), GA.Y(P[1])], luz = t > 0 && R >= d - 1e-9;
        s += K.p([[S[0] - 10, S[1] + 8], [S[0] + 10, S[1] + 8], [S[0] + 10, S[1] - 3], [S[0], S[1] - 11], [S[0] - 10, S[1] - 3]], luz ? 'fG' : 'fc') + K.t(S[0] + 15, S[1] + 4, e, 'b', 'start');
        if (t >= 1) s += K.l(Q[0], Q[1], S[0], S[1], 'lm d') + K.t((Q[0] + S[0]) / 2 + 6, (Q[1] + S[1]) / 2, `√${N(d * d)}`, casi(a * a, b * b) ? 's to' : 's tf', 'start');
      });
      return s + K.l(Q[0], Q[1], Q[0], Q[1] - 22, 'la gr') + K.c(Q[0], Q[1] - 24, 4, 'fA');
    },
  });

  // 6 · El regreso en la niebla (ensayo): el puerto no se ve; con la bitácora del viaje de ida se fija el rumbo y la distancia del
  // regreso. Al lanzar, el barco navega y la niebla se abre.
  const NB = { x: 170, y: 136, u: 13, ring: 30 };
  const metaN = p => ({ g: (p.g0 + 180) % 360, r: p.r0 });
  const puerto = p => XPK.at(NB.x, NB.y, p.r0 * NB.u, (p.g0 + 180) % 360);
  XG.ensayo('niebla-puerto', {
    guia: [['turn', 'Gira el rumbo en la rosa, corre la distancia y toca ▶: el barco navega en la niebla.', {}]],
    pie: 'Fija el rumbo y la distancia del regreso.', alto: () => 270, ms: 2400, vive: true,
    ini: () => ({ g: 0, r: 4 }),
    asas: () => [
      { k: 'g', min: 0, max: 345, paso: 15, cara: XG.asa.punto, en: v => XPK.at(NB.x, NB.y, NB.ring, v.g), de: (x, y) => vuelta(ang(x, y, NB.x, NB.y)) },
      { k: 'r', min: 4, max: 9, paso: 1, cara: XG.asa.xy, en: v => XPK.at(NB.x, NB.y, v.r * NB.u, v.g), de: (x, y, v) => { const a = v.g * Math.PI / 180; return ((x - NB.x) * Math.cos(a) - (y - NB.y) * Math.sin(a)) / NB.u; } },
    ],
    logra: (v, p) => { const m = metaN(p); return v.g === m.g && v.r === m.r; },
    resultado: (v, p) => { const E = XPK.at(NB.x, NB.y, v.r * NB.u, v.g), P = puerto(p), d = Math.hypot(E[0] - P[0], E[1] - P[1]) / NB.u; return d < 1e-6 ? 'Llegó al puerto: la niebla se abrió sobre el faro.' : `El barco quedó a ${N(Math.round(d * 10) / 10)} millas del puerto.`; },
    sol: p => metaN(p), texto: p => { const m = metaN(p); return `${m.r} millas a ${m.g}°`; },
    aviso: () => 'Para volver se hace el mismo viaje al revés: la misma distancia y el rumbo opuesto, que es media vuelta (180°) más.',
    bien: (v, p) => `${p.g0}° + 180° = ${metaN(p).g}°: misma distancia, rumbo opuesto, y el barco vuelve al puerto.`,
    lee: v => `$(${T(v.r)};\\ ${T(v.g)}^\\circ)$`,
    dib(v, K, p, t, mem) {
      let s = '';
      const E = XPK.at(NB.x, NB.y, v.r * NB.u * suave(t), v.g), Pt = puerto(p), m = metaN(p), bien = v.g === m.g && v.r === m.r, r = mem.reloj || 0;
      mem.rastros.forEach(q => { const F = XPK.at(NB.x, NB.y, q.v.r * NB.u, q.v.g); s += K.l(NB.x, NB.y, F[0], F[1], 'lm d rastro') + K.c(F[0], F[1], 4, 'fM rastro'); });
      if (t >= 1) s += K.c(Pt[0], Pt[1], 16, bien ? 'fo' : 'fg') + K.p([[Pt[0] - 4, Pt[1] + 8], [Pt[0] + 4, Pt[1] + 8], [Pt[0] + 2, Pt[1] - 10], [Pt[0] - 2, Pt[1] - 10]], 'fG') + K.t(Pt[0] + 20, Pt[1] + 4, 'puerto', 's tg', 'start');
      // La niebla, que se mueve sola.
      let n = '';
      [[40, 70, 70], [270, 90, 80], [110, 220, 80], [280, 230, 70], [200, 170, 60], [60, 170, 50]].forEach(([x, y, w], k) => { n += `<ellipse class="xf fc sn" cx="${K.n(x + Math.sin(r * 0.4 + k) * 8)}" cy="${y}" rx="${w}" ry="${K.n(w * 0.42)}"/>`; });
      s += `<g opacity=".62">${n}</g>`;
      if (t > 0) s += K.l(NB.x, NB.y, E[0], E[1], 'la gr');
      // La rosa del rumbo alrededor del barco.
      s += K.arc(NB.x, NB.y, NB.ring, 0, 359.95, 'lm');
      for (let g = 0; g < 360; g += 45) { const a = XPK.at(NB.x, NB.y, NB.ring + 4, g), b = XPK.at(NB.x, NB.y, NB.ring - 3, g); s += K.l(a[0], a[1], b[0], b[1], 'lm'); }
      const z = XPK.at(NB.x, NB.y, NB.ring + 10, 0); s += K.t(z[0], z[1] - 6, '0°', 's tm', 'start');
      if (t === 0) { const R2 = XPK.at(NB.x, NB.y, v.r * NB.u, v.g); s += K.l(NB.x, NB.y, R2[0], R2[1], 'la d'); }
      s += barco(K, E[0], E[1], v.g - 90, 'fG');
      s += K.r(8, 6, 216, 36, 'fc', 8) + K.t(16, 21, 'bitácora de la ida:', 's tm', 'start') + K.t(16, 36, `${p.r0} millas a ${p.g0}° desde el puerto`, 's ta', 'start');
      return s;
    },
  });

  // 7 · El faro (suelta): el bote pide ayuda desde un punto del plano; se apunta el haz y, al soltar, el faro barre hasta ahí.
  const GF = plano({ x0: -6, x1: 6, y0: -6, y1: 6, u: 16, ox: 170, oy: 120 });
  const angF = t => (Math.atan2(t.y, t.x) * 180 / Math.PI + 360) % 360;
  XG.suelta('haz-del-faro', {
    guia: [['turn', 'Gira el haz del faro hacia el bote y suelta: el faro barre hasta ahí.', {}]],
    alto: 236, ms: 1600, pie: 'Apunta el haz del faro y suelta.',
    asa: () => ({ min: 0, max: 345, paso: 15, ini: 0, cara: XG.asa.xy, en: x => XPK.at(GF.ox, GF.oy, 76, x), de: (px, py) => vuelta(ang(px, py, GF.ox, GF.oy)) }),
    meta: t => Math.round(angF(t)),
    dib(t, x, K, p, f) {
      let s = red(K, GF);
      const a = x * suave(f), B = [GF.X(t.x), GF.Y(t.y)], ga = Math.round(angF(t)), H = XPK.at(GF.ox, GF.oy, 104, a);
      s += `<g opacity=".45">${K.sec(GF.ox, GF.oy, 104, a - 7, a + 7, 'fg')}</g>` + K.l(GF.ox, GF.oy, H[0], H[1], 'lg');
      const visto = f > 0 && Math.abs(((a - ga) % 360 + 540) % 360 - 180) < 8;
      if (visto || f >= 1) s += barco(K, B[0], B[1], 0, f >= 1 ? (x === ga ? 'fo' : 'fF') : 'fG');
      s += K.r(GF.ox - 6, GF.oy - 6, 12, 12, 'fk', 2) + K.c(GF.ox, GF.oy - 9, 4, 'fG');
      return s;
    },
    falla: (t, x) => { const cuad = g => Math.floor((((g % 360) + 360) % 360) / 90); return cuad(x) !== cuad(Math.round(angF(t))) ? 'El haz apuntó a otro cuadrante: mira los signos de x y de y para saber hacia dónde está el bote.' : 'El cuadrante va bien, pero el ángulo no: compara cuánto se va de lado con cuánto sube o baja.'; },
    cuenta: t => `$(${t.x}, ${t.y})\\ \\to\\ ${Math.round(angF(t))}^\\circ$`,
  });

  return { N, mismo, gira, refleja, MOLDE, V3, minimo };
})();
;
//#archivo js/games/ma-frecuencias.js
// Preicfes · Matemáticas · mundo icf-ma-frecuencias: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Tres ambientes, uno por lección: la jornada electoral del colegio (urnas, papeletas, torniquete), la pista de atletismo
// (cronómetros, histogramas de tiempos y la línea de las semanas) y la sala de redacción del periódico escolar (gráficas que
// engañan y se reparan). La escena nunca escribe la respuesta mientras se arma.
const MAFR = (() => {
  const n2 = x => Math.round(x * 100) / 100;
  const N = x => String(n2(x)).replace('-', '−');
  const suma = a => a.reduce((x, y) => x + y, 0);
  const rx = (r, v) => r.x0 + (v - r.min) / (r.max - r.min) * (r.x1 - r.x0);
  const dx = (r, px) => r.min + (px - r.x0) / (r.x1 - r.x0) * (r.max - r.min);
  const riel = (K, r, et) => {
    let s = K.l(r.x0, r.y, r.x1, r.y, 'lm gr');
    const k = Math.round((r.max - r.min) / (r.paso || 1));
    if (k <= 45) for (let i = 0; i <= k; i++) { const x = r.x0 + i / k * (r.x1 - r.x0); s += K.l(x, r.y - 3, x, r.y + 3, 'lm'); }
    return s + (et ? K.t(14, r.y - 9, et, 's tm', 'start') : '');
  };
  const asaRiel = (k, r, extra = {}) => ({ k, min: r.min, max: r.max, paso: r.paso || 1, teclaH: true, cara: XG.asa.h, en: v => [rx(r, v[k]), r.y], de: x => dx(r, x), ...extra });
  const COL = ['fa', 'fg', 'ff'], TCOL = ['ta', 'tg', 'tf'];
  const pap = (K, x, y, cls, w = 14, h = 9) => K.r(x - w / 2, y - h / 2, w, h, cls, 2) + K.l(x - w / 2 + 3, y, x + w / 2 - 3, y, 'lm');
  const mezcla = (n, semilla = 7) => {
    const a = Array.from({ length: n }, (_, i) => i);
    let s = semilla;
    for (let i = n - 1; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const ease = t => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));
  const persona = (K, x, y, cls) => K.c(x, y - 9, 3.6, cls) + K.r(x - 4, y - 5, 8, 6, cls, 2);
  const marca = (K, x, y, ok) => K.t(x, y, ok ? '✓' : '✗', ok ? 's to' : 's tf');

  // ═════════════ Lección 1 · la jornada electoral ═════════════

  // 1 · El escrutinio (ensayo, construye con condiciones: suma 100 %). La urna de vidrio deja ver las papeletas de tres
  // colores; se corta la barra del 100 % en tres pedazos y se abre la urna: cada papeleta vuela a su pedazo. Si el pedazo
  // es pequeño, las papeletas no caben; si es grande, sobra espacio. No se dice cuántas son de cada color.
  const EU = { x0: 30, x1: 310, y: 158, h: 26, ry: 214 };
  const euUrna = i => [40 + (i % 7) * 19, 44 + Math.floor(i / 7) * 15];
  const euPaso = p => 100 / suma(p.k);
  XG.ensayo('escrutinio-urna', {
    guia: [['drag', 'Corre los dos cortes de la barra y toca ▶: la urna se abre y cada papeleta vuela a su pedazo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corta la barra del cien por ciento en tres pedazos y abre la urna.', alto: () => 250, ms: 2600,
    lanza: () => [316, 26],
    ini: () => ({ a: 0, b: 100 }),
    asas: p => { const r = { x0: EU.x0, x1: EU.x1, y: EU.ry, min: 0, max: 100, paso: euPaso(p) }; return ['a', 'b'].map(k => asaRiel(k, r, { limita: v => v.a <= v.b })); },
    logra: (v, p) => v.a === p.k[0] * euPaso(p) && v.b === (p.k[0] + p.k[1]) * euPaso(p),
    resultado: (v, p) => {
      const cap = [v.a, v.b - v.a, 100 - v.b].map(x => Math.round(x / euPaso(p))), d = p.k.map((k, i) => cap[i] - k);
      if (d.every(x => x === 0)) return 'Cada papeleta cayó en su pedazo: los tres cuadran.';
      return d.map((x, i) => `${p.nom[i]}: ${x === 0 ? 'cuadra' : x > 0 ? `sobró sitio para ${x}` : `no cupieron ${-x}`}`).join('. ') + '.';
    },
    sol: p => ({ a: p.k[0] * euPaso(p), b: (p.k[0] + p.k[1]) * euPaso(p) }),
    texto: p => `cortes en ${p.k[0] * euPaso(p)} % y ${(p.k[0] + p.k[1]) * euPaso(p)} %`,
    aviso: (v, p) => `Son ${suma(p.k)} papeletas y la barra entera es el 100 %: cada papeleta ocupa 100 ÷ ${suma(p.k)} = ${euPaso(p)} %. Cuenta las de cada color antes de cortar.`,
    bien: (v, p) => `${p.k.map((k, i) => `${p.nom[i]}: ${k} de ${suma(p.k)} = ${k * euPaso(p)} %`).join('; ')}. Juntos, 100 %.`,
    lee: v => `$${v.a}\\,\\% + ${v.b - v.a}\\,\\% + ${100 - v.b}\\,\\% = 100\\,\\%$`,
    dib(v, K, p, t, mem) {
      const U = suma(p.k), w = (EU.x1 - EU.x0) / U, X = q => EU.x0 + q / 100 * (EU.x1 - EU.x0);
      const orden = mezcla(U, 11), color = [];
      p.k.forEach((k, i) => { for (let j = 0; j < k; j++) color.push(i); });
      let s = K.r(26, 30, 146, 80, 'fc', 8) + K.r(76, 26, 46, 6, 'fk', 2) + K.t(99, 124, 'la urna', 's tm');
      p.nom.forEach((nm, i) => { s += pap(K, 200, 52 + i * 24, COL[i]) + K.t(214, 56 + i * 24, nm, 's', 'start'); });
      const cortes = [0, v.a, v.b, 100];
      s += K.t(EU.x0, EU.y - 8, '0 %', 's tm', 'start') + K.t(EU.x1, EU.y - 8, '100 %', 's tm', 'end');
      for (let i = 0; i < 3; i++) {
        const x1 = X(cortes[i]), x2 = X(cortes[i + 1]);
        s += K.r(x1, EU.y, x2 - x1, EU.h, COL[i], 2);
        if (x2 - x1 > 40 && t === 0) s += K.t((x1 + x2) / 2, EU.y + 17, p.nom[i], 's');
      }
      for (let q = 0; q <= U; q++) s += K.l(EU.x0 + q * w, EU.y + EU.h, EU.x0 + q * w, EU.y + EU.h + 3, 'lm');
      (mem.rastros || []).forEach(r => { [r.v.a, r.v.b].forEach(c => { s += K.l(X(c), EU.y - 6, X(c), EU.y, 'lf rastro'); }); });
      if (t === 0) s += riel(K, { x0: EU.x0, x1: EU.x1, y: EU.ry, min: 0, max: 100, paso: euPaso(p) }) + K.l(X(v.a), EU.y + EU.h, X(v.a), EU.ry - 12, 'lm d') + K.l(X(v.b), EU.y + EU.h, X(v.b), EU.ry - 12, 'lm d');
      const cap = [v.a, v.b - v.a, 100 - v.b].map(x => Math.round(x * U / 100)), cuenta = [0, 0, 0];
      const destino = orden.map(oi => {
        const c = color[oi], j = cuenta[c]++;
        if (j < cap[c]) return { c, x: X(cortes[c]) + (j + 0.5) * w, y: EU.y + EU.h / 2, ok: true };
        return { c, x: X(cortes[c + 1]) - w / 2, y: EU.y - 14 - (j - cap[c]) * 10, ok: false };
      });
      orden.forEach((oi, gi) => {
        const [ux, uy] = euUrna(gi), d = destino[gi], u = ease((t - gi / U * 0.72) / 0.28);
        const x = ux + (d.x - ux) * u, y = uy + (d.y - uy) * u - Math.sin(Math.PI * u) * 34;
        s += pap(K, x, y, u >= 1 && !d.ok ? 'mal' : COL[d.c], u > 0 ? Math.min(14, w - 1.5) : 14);
      });
      if (t >= 1) {
        for (let i = 0; i < 3; i++) {
          const x1 = X(cortes[i]), x2 = X(cortes[i + 1]), dd = cap[i] - p.k[i];
          for (let j = p.k[i]; j < cap[i]; j++) s += K.r(x1 + j * w + 1, EU.y + 2, w - 2, EU.h - 4, 'fc d', 2);
          if (x2 - x1 > 14 || dd) s += K.t(Math.max(EU.x0 + 8, Math.min(EU.x1 - 8, (x1 + x2) / 2)), EU.y + EU.h + 18, dd === 0 ? '✓' : dd > 0 ? `+${dd}` : `−${-dd}`, dd === 0 ? 's to' : 's tf');
        }
      }
      return s;
    },
  });

  // 2 · Arma la encuesta (tacto, construye con condiciones): cuatro columnas de personas; las condiciones del enunciado
  // («como máximo», «el doble», «más de») solo se revisan al comprobar.
  const AE = { y0: 220, dy: 13, x: i => 70 + i * 67 };
  const aeCumple = (r, F) => (r[0] === 'suma' ? suma(r[1].map(i => F[i])) === r[2] : F[r[1][0]] === 2 * F[r[1][1]]);
  XG.tacto('arma-encuesta', {
    guia: [['drag', 'Sube o baja cada columna de personas; las condiciones se revisan al comprobar.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma las cuatro columnas de la encuesta.', alto: () => 250,
    ini: () => ({ f0: 0, f1: 0, f2: 0, f3: 0 }),
    asas: p => [0, 1, 2, 3].map(i => ({ k: `f${i}`, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [AE.x(i), AE.y0 - v[`f${i}`] * AE.dy - 14], de: (x, y) => (AE.y0 - 14 - y) / AE.dy })),
    ok: (v, p) => p.f.every((f, i) => v[`f${i}`] === f),
    sol: p => Object.fromEntries(p.f.map((f, i) => [`f${i}`, f])),
    texto: p => p.f.map((f, i) => `${p.val[i]}: ${f}`).join(', '),
    aviso: (v, p) => {
      const F = [0, 1, 2, 3].map(i => v[`f${i}`]);
      for (const r of p.reglas) if (!aeCumple(r, F)) return r[0] === 'suma' ? `«${r[3]}» pide ${r[2]} personas y tus columnas dan ${suma(r[1].map(i => F[i]))}.` : `«${r[2]}»: revisa esas dos columnas.`;
      return `En la gráfica hay ${suma(F)} personas y la encuesta fue a ${p.n}.`;
    },
    bien: (v, p) => `${p.f.map((f, i) => `${p.val[i]}: ${f}`).join(' · ')}. Cumple todas las condiciones y suma ${p.n}.`,
    vivo: v => `En la gráfica hay ${v.f0 + v.f1 + v.f2 + v.f3} personas.`,
    lee: v => `$${v.f0} + ${v.f1} + ${v.f2} + ${v.f3} = ${v.f0 + v.f1 + v.f2 + v.f3}$`,
    dib(v, K, p, f) {
      const F = [0, 1, 2, 3].map(i => v[`f${i}`]);
      let s = K.t(170, 22, p.titulo, 's tm') + K.l(30, AE.y0 + 2, 310, AE.y0 + 2, 'lm');
      F.forEach((h, i) => {
        for (let j = 0; j < h; j++) s += persona(K, AE.x(i), AE.y0 - j * AE.dy, 'fa');
        s += K.t(AE.x(i), AE.y0 + 18, p.val[i], 's tm') + K.t(AE.x(i) + 22, AE.y0 - h * AE.dy - 4, h, 's ta', 'start');
      });
      if (f > 0) {
        const lin = p.reglas.map(r => [aeCumple(r, F), r[0] === 'suma' ? r[3] : r[2]]);
        lin.push([suma(F) === p.n, `en total, ${p.n}`]);
        s += K.f(f, K.r(14, 32, 312, 16 * lin.length + 6, 'fc', 6) + lin.map(([ok, t], i) => marca(K, 26, 47 + i * 16, ok) + K.t(38, 47 + i * 16, t, 's', 'start')).join(''));
      }
      return s;
    },
  });

  // 3 · El voto tardío (ensayo, predice y mira): ya se contaron unos votos y llegan más para un solo candidato. Antes de
  // echarlos, se mueven las agujas de dos medidores a los porcentajes que quedarán. Al correr, cada aguja se convierte en
  // papeletas (su parte del total nuevo) y se pone junto a la urna real: si no coinciden, se ve.
  const VT = { g: [[92, 178], [248, 178]], r: 56 };
  const vtPunto = (i, val) => { const a = (180 - 1.8 * val) * Math.PI / 180, [cx, cy] = VT.g[i]; return [cx + VT.r * Math.cos(a), cy - VT.r * Math.sin(a)]; };
  const vtVal = (i, x, y) => { const [cx, cy] = VT.g[i]; let a = Math.atan2(cy - y, x - cx) * 180 / Math.PI; if (a < -90) a = 180; a = Math.max(0, Math.min(180, a)); return (180 - a) / 1.8; };
  const vtNuevo = p => p.k.map((k, i) => k + (i === p.para ? p.llegan : 0));
  XG.ensayo('voto-tardio', {
    guia: [['drag', 'Gira las dos agujas a los porcentajes que crees que quedarán y toca ▶: llegan los votos.', { tile: '●', slot: 'ahí' }]],
    pie: 'Predice con las agujas y echa los votos que llegan.', alto: () => 244, ms: 3000, intentos: 2,
    lanza: () => [170, 222],
    ini: p => { const T = suma(p.k); return { pa: p.k[0] * 100 / T, pb: p.k[1] * 100 / T }; },
    asas: p => { const ps = 100 / (suma(p.k) + p.llegan); return ['pa', 'pb'].map((k, i) => ({ k, min: 0, max: 100, paso: ps, en: v => vtPunto(i, v[k]), de: (x, y) => vtVal(i, x, y) })); },
    logra: (v, p) => { const nv = vtNuevo(p), T = suma(nv); return v.pa === nv[0] * 100 / T && v.pb === nv[1] * 100 / T; },
    resultado: (v, p) => { const T = suma(vtNuevo(p)); return `Tus agujas piden ${N(v.pa * T / 100)} papeletas para ${p.nom[0]} y ${N(v.pb * T / 100)} para ${p.nom[1]}, de ${T}.`; },
    sol: p => { const nv = vtNuevo(p), T = suma(nv); return { pa: nv[0] * 100 / T, pb: nv[1] * 100 / T }; },
    texto: p => { const nv = vtNuevo(p), T = suma(nv); return `${p.nom[0]}: ${nv[0] * 100 / T} %, ${p.nom[1]}: ${nv[1] * 100 / T} %`; },
    aviso: (v, p) => `${p.nom[0]} sigue con ${p.k[0]} votos, pero el total ya no es ${suma(p.k)}: todas las partes se calculan otra vez con el total nuevo.`,
    bien: (v, p) => { const nv = vtNuevo(p), T = suma(nv); return `${p.nom[0]}: ${nv[0]} de ${T} = ${nv[0] * 100 / T} %; ${p.nom[1]}: ${nv[1]} de ${T} = ${nv[1] * 100 / T} %. Nadie le quitó votos a ${p.nom[0]} y su parte bajó.`; },
    lee: (v, p) => `$\\text{${p.nom[0]}: } ${v.pa}\\,\\% \\qquad \\text{${p.nom[1]}: } ${v.pb}\\,\\%$`,
    dib(v, K, p, t, mem) {
      const T0 = suma(p.k), nv = vtNuevo(p), T = suma(nv), u1 = Math.min(1, t / 0.5), u2 = ease((t - 0.5) / 0.45);
      const sx = i => 44 + i * 58, alto = j => 92 - j * 6;
      const llego = Math.floor(u1 * p.llegan + 1e-9);
      let s = K.l(20, 95, 200, 95, 'lm');
      p.nom.forEach((nm, i) => {
        const extra = i === p.para ? llego : 0;
        for (let j = 0; j < p.k[i] + extra; j++) s += K.r(sx(i) - 9, alto(j) - 5, 18, 4.6, COL[i], 1);
        s += K.t(sx(i), 110, nm, 's tm');
        if (u2 > 0) {
          const pr = [v.pa, v.pb, 100 - v.pa - v.pb][i], g = Math.max(0, Math.round(pr * T / 100)), ok = g === nv[i] && pr >= 0, gg = Math.round(g * u2);
          s += K.r(sx(i) + 11, alto(gg) + 1, 10, gg * 6, u2 >= 1 ? (ok ? 'bien' : 'mal') : 'fc d', 1);
        }
      });
      s += K.t(268, 22, `llegan ${p.llegan} para ${p.nom[p.para]}`, 's');
      for (let j = 0; j < p.llegan - llego; j++) s += pap(K, 232 + j * 18, 42, COL[p.para]);
      [['pa', 0], ['pb', 1]].forEach(([k, i]) => {
        const [cx, cy] = VT.g[i], antes = p.k[i] * 100 / T0;
        s += K.arc(cx, cy, VT.r, 0, 180, 'lm gr') + K.t(cx - VT.r, cy + 16, '0', 's tm') + K.t(cx + VT.r, cy + 16, '100 %', 's tm');
        for (let q = 0; q <= 100; q += 10) { const [ax, ay] = vtPunto(i, q); s += K.l(ax, ay, cx + (ax - cx) * 0.88, cy + (ay - cy) * 0.88, 'lm'); }
        const [ax, ay] = vtPunto(i, antes);
        s += K.c(cx + (ax - cx) * 0.8, cy + (ay - cy) * 0.8, 2.6, 'fM') + K.t(cx + (ax - cx) * 0.6, cy + (ay - cy) * 0.6 + 4, 'antes', 's tm');
        (mem.rastros || []).forEach(r => { const [qx, qy] = vtPunto(i, r.v[k]); s += K.l(cx, cy, qx, qy, 'lf rastro'); });
        const [nx, ny] = vtPunto(i, v[k]);
        s += K.l(cx, cy, nx, ny, 'la gr') + K.c(cx, cy, 4, 'fk') + K.t(cx, cy + 34, p.nom[i], `s ${TCOL[i]}`);
      });
      return s;
    },
  });

  // 4 · El torniquete (ensayo, de acumulados a frecuencias): el torniquete de la entrada solo cuenta acumulado y sus
  // lecturas están en los tableros de cada hora. Se arma cuánta gente entró en cada hora y se abre la puerta: el contador
  // corre y sella cada tablero con lo que de verdad marcó.
  const TQ = { x: i => 60 + i * 70, base: 233, u: 3 };
  const tqAcu = f => f.reduce((a, x) => [...a, (a.length ? a[a.length - 1] : 0) + x], []);
  const tqF = v => [0, 1, 2, 3].map(i => v[`h${i}`]);
  XG.ensayo('torniquete', {
    guia: [['drag', 'Sube cada barra con la gente que entró en esa hora y toca ▶: el torniquete cuenta.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma cuántas personas entraron en cada hora y abre la puerta.', alto: () => 262, ms: 3200, vive: true,
    lanza: () => [318, 100],
    ini: () => ({ h0: 0, h1: 0, h2: 0, h3: 0 }),
    asas: p => [0, 1, 2, 3].map(i => ({ k: `h${i}`, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [TQ.x(i), TQ.base - v[`h${i}`] * TQ.u], de: (x, y) => (TQ.base - y) / TQ.u })),
    logra: (v, p) => tqAcu(tqF(v)).every((x, i) => x === p.acu[i]),
    resultado: (v, p) => {
      const a = tqAcu(tqF(v)), mal = a.findIndex((x, i) => x !== p.acu[i]);
      return `El torniquete marcó ${a.join(', ')}: ${mal < 0 ? 'igual que los tableros' : `a las ${p.horas[mal]} no coincide`}.`;
    },
    sol: p => Object.fromEntries(p.acu.map((x, i) => [`h${i}`, x - (i ? p.acu[i - 1] : 0)])),
    texto: p => p.acu.map((x, i) => x - (i ? p.acu[i - 1] : 0)).join(', '),
    aviso: () => 'El torniquete suma todo lo de antes: lo que entró en una hora es lo que marcaba al final de esa hora menos lo que marcaba al empezarla.',
    bien: (v, p) => p.acu.map((x, i) => (i ? `${x} − ${p.acu[i - 1]} = ${x - p.acu[i - 1]}` : `${x}`)).join('; ') + '. Las barras son las diferencias de los tableros.',
    lee: v => `$${v.h0} + ${v.h1} + ${v.h2} + ${v.h3} = ${v.h0 + v.h1 + v.h2 + v.h3}$`,
    dib(v, K, p, t, mem) {
      const f = tqF(v), a = tqAcu(f);
      let s = '';
      p.horas.forEach((h, i) => {
        s += K.r(TQ.x(i) - 30, 10, 60, 40, 'fc', 6) + K.t(TQ.x(i), 25, h, 's tm') + K.t(TQ.x(i), 44, p.acu[i], 'b');
        (mem.rastros || []).forEach((r, j) => { s += K.t(TQ.x(i), 76 + j * 11, tqAcu(tqF(r.v))[i], 's tm rastro'); });
      });
      const hora = Math.min(3, Math.floor(t * 4)), fr = t >= 1 ? 1 : t * 4 - hora, cont = t > 0 ? Math.round((hora ? a[hora - 1] : 0) + f[hora] * fr) : 0;
      const giro = Math.sin((mem.reloj || 0) * 2 + t * 30) * 6;
      s += K.l(14, 116, 330, 116, 'ls') + K.r(26, 100, 6, 22, 'fk', 1) + K.l(29, 111, 42, 106 + giro, 'la gr');
      s += K.r(232, 96, 66, 22, 'fc', 4) + K.t(265, 112, cont, 's ta');
      if (t > 0 && t < 1) for (let j = 0; j < 3; j++) { const x = 14 + ((t * 40 + j / 3) % 1) * 210; s += persona(K, x, 116, 'fA'); }
      p.horas.forEach((h, i) => { if (t > 0 && (hora > i || t >= 1)) s += K.t(TQ.x(i), 64, a[i], a[i] === p.acu[i] ? 's to' : 's tf'); });
      s += K.l(30, TQ.base, 300, TQ.base, 'lm');
      f.forEach((x, i) => {
        s += K.r(TQ.x(i) - 18, TQ.base - x * TQ.u, 36, x * TQ.u, 'fa', 2) + K.t(TQ.x(i) + 24, TQ.base - x * TQ.u + 4, x, 's ta', 'start');
        s += K.t(TQ.x(i), TQ.base + 12, 'antes de', 's tm') + K.t(TQ.x(i), TQ.base + 24, p.horas[i], 's tm');
      });
      return s;
    },
  });

  // 5 · Urnas gemelas (tacto): dos sedes de distinto tamaño; se corre la marca del sí en la urna grande hasta que el sí sea
  // la misma parte en las dos. Las urnas tienen distinto alto: igualar alturas no sirve, hay que pensar en la parte.
  const UG = { u: 18, g: 3, base: 204 };
  const ugUrna = (K, x0, cols, total, si) => {
    const filas = Math.ceil(total / cols);
    let s = K.r(x0 - 5, UG.base - filas * 15 - 5, cols * (UG.u + UG.g) + 7, filas * 15 + 9, 'fc', 6);
    for (let i = 0; i < total; i++) { const c = i % cols, r = Math.floor(i / cols); s += K.r(x0 + c * (UG.u + UG.g), UG.base - (r + 1) * 15, UG.u, 12, i < si ? 'fa' : 'fc', 2); }
    return s;
  };
  const ugY = s => UG.base - s * 4;
  XG.tacto('urnas-gemelas', {
    guia: [['drag', 'Sube o baja la marca del sí de la urna grande; al comprobar se comparan las dos partes.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre la marca del sí en la urna grande.', alto: () => 246,
    ini: () => ({ s: 0 }),
    asas: p => [{ k: 's', min: 0, max: p.b[1], paso: 1, cara: XG.asa.v, en: v => [320, ugY(v.s)], de: (x, y) => (UG.base - y) / 4 }],
    ok: (v, p) => v.s * p.a[1] === p.a[2] * p.b[1],
    sol: p => ({ s: p.a[2] * p.b[1] / p.a[1] }),
    texto: p => `${p.a[2] * p.b[1] / p.a[1]} votos por el sí en ${p.b[0]}`,
    aviso: (v, p) => `${v.s} de ${p.b[1]} es una parte ${v.s / p.b[1] > p.a[2] / p.a[1] ? 'mayor' : 'menor'} que ${p.a[2]} de ${p.a[1]}. Mira cuántos de cada grupo pequeño dijeron sí en ${p.a[0]} y repítelo en ${p.b[0]}.`,
    bien: (v, p) => `${p.a[2]} de ${p.a[1]} = ${N(100 * p.a[2] / p.a[1])} %; ${v.s} de ${p.b[1]} = ${N(100 * v.s / p.b[1])} %. Distinta cantidad, la misma parte.`,
    vivo: (v, p) => `${p.b[0]}: ${v.s} votos por el sí de ${p.b[1]}.`,
    lee: (v, p) => `$\\tfrac{${p.a[2]}}{${p.a[1]}} \\text{ y } \\tfrac{${v.s}}{${p.b[1]}}$`,
    dib(v, K, p, f) {
      const ca = 34 + p.cols[0] * 10.5, cb = 150 + p.cols[1] * 10.5;
      let s = ugUrna(K, 34, p.cols[0], p.a[1], p.a[2]) + ugUrna(K, 150, p.cols[1], p.b[1], v.s);
      s += K.t(ca, 24, `${p.a[0]}: ${p.a[1]} votos`, 's') + K.t(cb, 24, `${p.b[0]}: ${p.b[1]} votos`, 's') + K.r(30, 44, 10, 8, 'fa', 2) + K.t(44, 52, 'sí', 's ta', 'start');
      s += K.l(320, UG.base, 320, ugY(p.b[1]), 'lm gr') + K.t(320, UG.base + 16, 'sí', 's tm');
      if (f > 0) {
        const ok = v.s * p.a[1] === p.a[2] * p.b[1];
        s += K.f(f, K.t(ca, 230, `${N(100 * p.a[2] / p.a[1])} %`, 's ta') + K.t(cb, 230, `${N(100 * v.s / p.b[1])} %`, ok ? 's to' : 's tf'));
      }
      return s;
    },
  });

  // 6 · El colegio entero (tacto): de la parte en una muestra a la parte en todo el colegio. Se pinta el colegio (bloques
  // de 20) con la misma frecuencia relativa de la muestra.
  const CE = { x0: 22, x1: 312, y: 200 };
  XG.tacto('colegio-entero', {
    guia: [['drag', 'Corre la pintura por los bloques del colegio; al comprobar se comparan las dos partes.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pinta en el colegio a los que esperas que respondan igual.', alto: () => 240,
    ini: () => ({ c: 0 }),
    asas: p => [asaRiel('c', { x0: CE.x0, x1: CE.x1, y: CE.y, min: 0, max: p.N, paso: 10 })],
    ok: (v, p) => v.c * p.m === p.k * p.N,
    sol: p => ({ c: p.k * p.N / p.m }),
    texto: p => `${p.k * p.N / p.m} estudiantes`,
    aviso: (v, p) => `${v.c} de ${p.N} no es la misma parte que ${p.k} de ${p.m}. Halla qué parte de la muestra respondió así y toma esa misma parte del colegio.`,
    bien: (v, p) => `${p.k} de ${p.m} = ${N(100 * p.k / p.m)} %, y el ${N(100 * p.k / p.m)} % de ${p.N} son ${v.c}.`,
    vivo: (v, p) => `Pintaste ${v.c} de ${p.N}.`,
    lee: v => `$${v.c}$`,
    dib(v, K, p, f) {
      let s = K.t(30, 22, `la muestra: ${p.m}`, 's tm', 'start');
      for (let i = 0; i < p.m; i++) s += K.c(36 + (i % 20) * 12, 36 + Math.floor(i / 20) * 12, 4, i < p.k ? 'fA' : 'fc');
      s += K.t(22, 82, `el colegio: ${p.N} (cada bloque, 20)`, 's tm', 'start');
      for (let b = 0; b < p.N / 20; b++) {
        const x = 22 + (b % 10) * 29, y = 92 + Math.floor(b / 10) * 21, lleno = Math.max(0, Math.min(1, (v.c - b * 20) / 20));
        s += K.r(x, y, 26, 16, 'fc', 3) + (lleno > 0 ? K.r(x, y, 26 * lleno, 16, 'fa', 3) : '');
      }
      s += riel(K, { x0: CE.x0, x1: CE.x1, y: CE.y, min: 0, max: p.N, paso: 20 });
      if (f > 0) s += K.f(f, K.t(90, 230, `muestra: ${N(100 * p.k / p.m)} %`, 's ta') + K.t(250, 230, `colegio: ${N(100 * v.c / p.N)} %`, v.c * p.m === p.k * p.N ? 's to' : 's tf'));
      return s;
    },
  });

  // 7 · La urna del total (suelta): se conoce una parte y su porcentaje; se arrastra el tamaño de la urna y, al soltar,
  // las papeletas conocidas se ponen y el puntero dice qué parte son.
  const UT = { x0: 40, x1: 300, y: 214, min: 10, max: 80 };
  XG.suelta('urna-total', {
    guia: [['drag', 'Arrastra el tamaño de la urna y suéltalo: se ve qué parte son los votos conocidos.', { tile: '●', slot: 'ahí' }]],
    alto: 236, ms: 1700,
    asa: () => ({ min: UT.min, max: UT.max, paso: 2, ini: UT.min, cara: XG.asa.h, en: x => [rx(UT, x), UT.y], de: px => dx(UT, px) }),
    meta: t => t.k * 100 / t.pc,
    falla: (t, x) => `Con ${x} votos, los ${t.k} serían el ${N(100 * t.k / x)} %, no el ${t.pc} %.`,
    cuenta: t => `$${t.pc}\\,\\% \\text{ de } ${t.k * 100 / t.pc} = ${t.k}$`,
    dib(t, x, K, p, f) {
      let s = K.r(84, 24, 172, Math.ceil(x / 10) * 11 + 8, 'fc', 6) + K.t(170, 16, `urna de ${x} votos`, 's tm');
      for (let i = 0; i < x; i++) {
        const lleno = f > 0 && i < Math.round(t.k * Math.min(1, f / 0.5));
        s += K.r(90 + (i % 10) * 16.4, 30 + Math.floor(i / 10) * 11, 14, 8, lleno ? 'fa' : 'fc d', 2);
      }
      const X = q => 40 + q / 100 * 260;
      s += K.r(40, 130, 260, 14, 'fc', 3) + K.l(X(t.pc), 124, X(t.pc), 150, 'lg gr') + K.t(X(t.pc), 120, `${t.pc} %`, 's tg');
      s += K.t(40, 162, '0 %', 's tm') + K.t(300, 162, '100 %', 's tm');
      if (f > 0.5) { const q = Math.min(100, 100 * t.k / x) * ease((f - 0.5) / 0.4); s += K.r(40, 130, X(q) - 40, 14, 'fa', 3) + K.p([[X(q), 150], [X(q) - 5, 158], [X(q) + 5, 158]], 'fk'); }
      return s + riel(K, { ...UT, paso: 10 }) + K.t(UT.x0, UT.y + 18, UT.min, 's tm') + K.t(UT.x1, UT.y + 18, UT.max, 's tm');
    },
  });

  // ═════════════ Lección 2 · la pista de atletismo ═════════════

  // 1 · El dato borroso (tacto, con varias respuestas): el tablero oficial muestra el histograma; en la planilla un tiempo
  // quedó borroso. Se arrastra a un tiempo que cuadre: cualquiera del intervalo que falta (el borde de la derecha no).
  const DP = { x0: 36, x1: 300, y: 196 };
  const dpX = (p, x) => DP.x0 + (x - p.desde) / (p.ancho * p.n) * (DP.x1 - DP.x0);
  const dpBin = (p, x) => Math.floor((x - p.desde) / p.ancho);
  const dpCuenta = (p, x) => { const h = Array(p.n).fill(0); [...p.datos, x].forEach(d => { const j = dpBin(p, d); if (j >= 0 && j < p.n) h[j]++; }); return h; };
  const dpFalta = p => { const h = Array(p.n).fill(0); p.datos.forEach(d => { h[dpBin(p, d)]++; }); return h.findIndex((x, i) => x < p.h[i]); };
  XG.tacto('dato-perdido', {
    guia: [['drag', 'Arrastra el tiempo borroso por la recta; al comprobar se arma su histograma junto al oficial.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el tiempo borroso.', alto: () => 250,
    ini: p => ({ x: p.ini }),
    asas: p => [{ k: 'x', min: p.desde, max: p.desde + p.ancho * p.n - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [dpX(p, v.x), 232], de: px => p.desde + (px - DP.x0) / (DP.x1 - DP.x0) * p.ancho * p.n }],
    ok: (v, p) => dpCuenta(p, v.x).every((h, i) => h === p.h[i]),
    sol: p => ({ x: p.sol }),
    texto: p => { const a = p.desde + dpFalta(p) * p.ancho; return `un tiempo de ${a} a ${a + p.ancho - 1} ${p.uni}`; },
    aviso: (v, p) => {
      const j = dpBin(p, v.x), a = p.desde + j * p.ancho, borde = v.x === a && j > 0;
      return `${v.x} ${p.uni} cae en [${a}, ${a + p.ancho}): esa barra quedaría con ${dpCuenta(p, v.x)[j]} y el tablero dice ${p.h[j]}.${borde ? ` El ${a} es el comienzo de ese intervalo, no el final del anterior.` : ''}`;
    },
    bien: (v, p) => { const a = p.desde + dpBin(p, v.x) * p.ancho; return `${v.x} ${p.uni} cae en [${a}, ${a + p.ancho}) y esa barra llega a ${p.h[dpBin(p, v.x)]}, como el tablero. Sirve cualquier tiempo de ${a} a ${a + p.ancho - 1}; el ${a + p.ancho} no.`; },
    vivo: (v, p) => `El tiempo borroso está en ${v.x} ${p.uni}.`,
    lee: (v, p) => `$${v.x}\\ \\text{${p.uni}}$`,
    dib(v, K, p, f) {
      const bw = (DP.x1 - DP.x0) / p.n, hy = 64 / (Math.max(...p.h) + 1);
      let s = K.r(18, 8, 304, 106, 'fc', 8) + K.t(28, 24, 'tablero oficial', 's tm', 'start');
      p.h.forEach((h, i) => { s += K.r(DP.x0 + i * bw, 94 - h * hy, bw, h * hy, 'fa', 0); });
      if (f > 0) { const c = dpCuenta(p, v.x); s += K.f(f, c.map((h, i) => K.r(DP.x0 + i * bw + 8, 94 - h * hy, bw - 16, h * hy, h === p.h[i] ? 'bien' : 'mal', 0)).join('')); }
      for (let i = 0; i <= p.n; i++) s += K.t(DP.x0 + i * bw, 108, p.desde + i * p.ancho, 's tm');
      s += K.l(DP.x0, DP.y, DP.x1, DP.y, 'lm');
      for (let x = p.desde; x <= p.desde + p.ancho * p.n; x++) { const big = (x - p.desde) % p.ancho === 0; s += K.l(dpX(p, x), DP.y, dpX(p, x), DP.y + (big ? 7 : 3), 'lm') + (big ? K.t(dpX(p, x), DP.y + 19, x, 's tm') : ''); }
      const pila = {};
      p.datos.forEach(d => { const j = pila[d] = (pila[d] || 0) + 1; s += K.c(dpX(p, d), DP.y - 6 - (j - 1) * 9, 3.8, 'fA'); });
      s += K.c(dpX(p, v.x), DP.y - 6 - (pila[v.x] || 0) * 9, 4.6, 'fc d') + K.l(dpX(p, v.x), DP.y + 2, dpX(p, v.x), 220, 'lm d');
      return s + K.t(DP.x1 + 8, DP.y + 4, p.uni, 's tm', 'start');
    },
  });

  // 2 · Funde los intervalos (ensayo, predice y mira): el histograma pasa a intervalos del doble de ancho. Se predice con
  // tres marcos la altura de cada barra nueva; al correr, las barras vecinas se montan una sobre otra.
  const FI = { x0: 50, base: 206, u: 10 };
  const fiSuma = (p, i) => p.h[2 * i] + p.h[2 * i + 1];
  XG.ensayo('funde-intervalos', {
    guia: [['drag', 'Sube cada marco a la altura que crees que tendrá la barra nueva y toca ▶: las barras se juntan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Predice la altura de las tres barras nuevas y júntalas.', alto: () => 250, ms: 2600, intentos: 2,
    lanza: () => [318, 28],
    ini: () => ({ n0: 0, n1: 0, n2: 0 }),
    asas: p => [0, 1, 2].map(i => ({ k: `n${i}`, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [FI.x0 + 40 * (2 * i + 1), FI.base - v[`n${i}`] * FI.u], de: (x, y) => (FI.base - y) / FI.u })),
    logra: (v, p) => [0, 1, 2].every(i => v[`n${i}`] === fiSuma(p, i)),
    resultado: (v, p) => { const b = [0, 1, 2].filter(i => v[`n${i}`] === fiSuma(p, i)).length; return b === 3 ? 'Los tres marcos quedaron justos.' : `Quedaron justos ${b} de los 3 marcos.`; },
    sol: p => ({ n0: fiSuma(p, 0), n1: fiSuma(p, 1), n2: fiSuma(p, 2) }),
    texto: p => [0, 1, 2].map(i => fiSuma(p, i)).join(', '),
    aviso: () => 'Una barra nueva cubre el tramo de dos barras viejas vecinas: los datos no cambian, solo se juntan.',
    bien: (v, p) => [0, 1, 2].map(i => `${p.h[2 * i]} + ${p.h[2 * i + 1]} = ${fiSuma(p, i)}`).join('; ') + '. Con el doble de ancho, cada barra suma dos vecinas.',
    lee: (v, p) => `$${[0, 1, 2].map(i => `[${p.desde + i * 2 * p.ancho},\\ ${p.desde + (i + 1) * 2 * p.ancho}):\\ ${v[`n${i}`]}`).join('\\quad ')}$`,
    dib(v, K, p, t, mem) {
      const u = ease(t / 0.7);
      let s = K.t(170, 22, `de ${p.ancho} ${p.uni} a ${2 * p.ancho} ${p.uni}`, 's tm') + K.l(30, FI.base, 310, FI.base, 'lm');
      for (let i = 0; i <= 6; i++) s += K.l(FI.x0 + 40 * i, FI.base, FI.x0 + 40 * i, FI.base + (i % 2 ? 4 : 8), 'lm') + K.t(FI.x0 + 40 * i, FI.base + 20, p.desde + i * p.ancho, i % 2 ? 's tm' : 's');
      p.h.forEach((h, i) => {
        const izq = i % 2 === 0, x = FI.x0 + 40 * i - (izq ? 0 : 40 * u), y = FI.base - h * FI.u - (izq ? 0 : p.h[i - 1] * FI.u * u);
        s += K.r(x, y, 40, h * FI.u, t >= 0.7 ? 'fa' : 'fc', 0) + (t === 0 ? K.t(x + 20, y - 4, h, 's tm') : '');
      });
      (mem.rastros || []).forEach(r => { [0, 1, 2].forEach(i => { const y = FI.base - r.v[`n${i}`] * FI.u; s += K.l(FI.x0 + 80 * i + 4, y, FI.x0 + 80 * i + 76, y, 'lf rastro'); }); });
      [0, 1, 2].forEach(i => {
        const h = v[`n${i}`], ok = h === fiSuma(p, i);
        s += K.r(FI.x0 + 80 * i + 2, FI.base - h * FI.u, 76, h * FI.u, t >= 0.7 ? (ok ? 'bien' : 'mal') : 'fn d', 0);
        if (t === 0) s += K.t(FI.x0 + 80 * i + 62, FI.base - h * FI.u - 4, h, 's ta');
      });
      return s;
    },
  });

  // 3 · El ancho justo (ensayo): los tiempos vienen de dos grupos. Se escoge el ancho de los intervalos: con poco ancho hay
  // muchas barras; con mucho, las dos montañas se funden. Se busca el más ancho que todavía muestra los dos grupos.
  const AJ = { x0: 30, x1: 312, y: 168, min: 20, max: 46 };
  const ajX = x => rx(AJ, x);
  const ajBarras = (p, w) => { const nb = Math.floor((Math.max(...p.datos) - p.desde) / w) + 1; return Array.from({ length: nb }, (_, k) => p.datos.filter(x => x >= p.desde + k * w && x < p.desde + (k + 1) * w).length); };
  const ajPicos = h => { const c = h.filter((x, i) => i === 0 || x !== h[i - 1]); let n = 0; for (let i = 0; i < c.length; i++) { const l = i ? c[i - 1] : -1, r = i < c.length - 1 ? c[i + 1] : -1; if (c[i] > l && c[i] > r) n++; } return n; };
  const ajMejor = p => { let m = 0; for (let w = p.wmin; w <= p.wmax; w++) if (ajPicos(ajBarras(p, w)) >= 2) m = w; return m; };
  XG.ensayo('ancho-justo', {
    guia: [['drag', 'Corre el primer corte para escoger el ancho y toca ▶: los tiempos caen en sus barras.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge el ancho de los intervalos y arma el histograma.', alto: () => 236, ms: 2400,
    lanza: () => [318, 26],
    ini: p => ({ w: p.wmin }),
    asas: p => [{ k: 'w', min: p.wmin, max: p.wmax, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [ajX(p.desde + v.w), 212], de: x => dx(AJ, x) - p.desde }],
    logra: (v, p) => v.w === ajMejor(p),
    resultado: (v, p) => { const h = ajBarras(p, v.w), m = ajPicos(h); return `Con ancho ${v.w} salieron ${h.length} barras y ${m >= 2 ? 'se ven las dos montañas' : 'las dos montañas se fundieron en una'}.${m >= 2 && v.w < ajMejor(p) ? ' Aún cabe un ancho mayor.' : ''}`; },
    sol: p => ({ w: ajMejor(p) }),
    texto: p => `ancho de ${ajMejor(p)} ${p.uni}`,
    aviso: () => 'Con intervalos angostos hay muchas barras y la forma se ve rota; si son demasiado anchos, un intervalo se traga el hueco entre los dos grupos.',
    bien: (v, p) => `Con ${v.w} ${p.uni} quedan ${ajBarras(p, v.w).join(', ')}: dos montañas y un valle. Un ancho más y el valle desaparece.`,
    lee: (v, p) => `$\\text{ancho } ${v.w}\\ \\text{${p.uni}}$`,
    dib(v, K, p, t, mem) {
      const h = ajBarras(p, v.w), u = ease(t / 0.75), bu = 9;
      let s = K.t(150, 20, `${p.datos.length} tiempos de la carrera`, 's tm') + K.l(AJ.x0, AJ.y, AJ.x1, AJ.y, 'lm');
      for (let x = AJ.min; x <= AJ.max; x += 2) s += K.l(ajX(x), AJ.y, ajX(x), AJ.y + 4, 'lm') + ((x - AJ.min) % 6 === 0 ? K.t(ajX(x), AJ.y + 17, x, 's tm') : '');
      for (let c = p.desde; c <= AJ.max; c += v.w) s += K.l(ajX(c), 34, ajX(c), AJ.y, 'lr');
      (mem.rastros || []).forEach(r => { s += K.l(ajX(p.desde + r.v.w), AJ.y + 22, ajX(p.desde + r.v.w), AJ.y + 30, 'lf rastro'); });
      const pila = {}, alt = Array(h.length).fill(0);
      p.datos.forEach(d => {
        const j = pila[d] = (pila[d] || 0) + 1, b = Math.floor((d - p.desde) / v.w), k = alt[b]++;
        const x0 = ajX(d), y0 = 140 - (j - 1) * 8, x1 = ajX(p.desde + b * v.w + v.w / 2), y1 = AJ.y - 5 - k * bu;
        s += t === 0 ? K.c(x0, y0, 3.4, 'fA') : K.r(x0 + (x1 - x0) * u - 5, y0 + (y1 - y0) * u - 4, 10, 8, 'fA', 1);
      });
      if (t >= 0.75) h.forEach((q, i) => { s += K.r(ajX(p.desde + i * v.w), AJ.y - q * bu, ajX(p.desde + (i + 1) * v.w) - ajX(p.desde + i * v.w), q * bu, 'fa', 0); });
      return s + K.t(AJ.x1, AJ.y + 17, p.uni, 's tm', 'end');
    },
  });

  // 4 · Lo que el histograma calla (tacto): un corte cae dentro de una barra; se corre la franja con lo menos y lo más
  // que pueden ser. Al comprobar, los datos escondidos de esa barra se ven a un lado y a otro.
  const CH = { x0: 40, x1: 220, base: 190, u: 11, rx: 280, ry0: 200, ry1: 40 };
  const chY = (p, c) => CH.ry0 - c / p.max * (CH.ry0 - CH.ry1);
  const chLim = p => { const j = p.bordes.findIndex((b, i) => p.corte > b && p.corte < p.bordes[i + 1]); return { j, lo: suma(p.h.slice(0, j)), hi: suma(p.h.slice(0, j + 1)) }; };
  XG.tacto('cota-histograma', {
    guia: [['drag', 'Corre los dos extremos de la franja: lo menos y lo más que pueden ser.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre lo menos y lo más de la franja.', alto: () => 240,
    ini: p => ({ lo: 0, hi: p.max }),
    asas: p => [['lo', CH.rx - 16], ['hi', CH.rx + 16]].map(([k, x]) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.v, limita: v => v.lo <= v.hi, en: v => [x, chY(p, v[k])], de: (px, py) => (CH.ry0 - py) / (CH.ry0 - CH.ry1) * p.max })),
    ok: (v, p) => { const L = chLim(p); return v.lo === L.lo && v.hi === L.hi; },
    sol: p => { const L = chLim(p); return { lo: L.lo, hi: L.hi }; },
    texto: p => { const L = chLim(p); return `de ${L.lo} a ${L.hi}`; },
    aviso: (v, p) => (v.lo !== chLim(p).lo ? `Lo menos: cuenta solo las barras que quedan enteras antes de ${p.corte}.` : `Lo más: la barra que corta el ${p.corte} podría tener todos sus datos antes del corte.`),
    bien: (v, p) => { const L = chLim(p), a = p.bordes[L.j], b = p.bordes[L.j + 1]; return `Seguro: ${L.lo}. La barra [${a}, ${b}) tiene ${p.h[L.j]} y pueden caer de 0 a ${p.h[L.j]} antes de ${p.corte}: de ${L.lo} a ${L.hi}.`; },
    vivo: v => `Tu franja va de ${v.lo} a ${v.hi}.`,
    lee: v => `$${v.lo} \\le \\text{cuántos} \\le ${v.hi}$`,
    dib(v, K, p, f) {
      const n = p.h.length, bw = (CH.x1 - CH.x0) / n, X = x => CH.x0 + (x - p.bordes[0]) / (p.bordes[n] - p.bordes[0]) * (CH.x1 - CH.x0), L = chLim(p);
      let s = K.l(CH.x0 - 6, CH.base, CH.x1 + 6, CH.base, 'lm');
      p.h.forEach((h, i) => { s += K.r(CH.x0 + i * bw, CH.base - h * CH.u, bw, h * CH.u, i === L.j ? 'fg' : 'fa', 0) + K.t(CH.x0 + i * bw + bw / 2, CH.base - h * CH.u - 5, h, 's'); });
      p.bordes.forEach(b => { s += K.t(X(b), CH.base + 16, b, 's tm'); });
      s += K.l(X(p.corte), 40, X(p.corte), CH.base + 4, 'lf d') + K.t(X(p.corte), 34, `${p.corte} ${p.uni}`, 's tf');
      s += K.t(CH.x0 - 20, 18, `¿cuántos ${p.que} ${p.corte} ${p.uni}?`, 's tm', 'start');
      if (f > 0) {
        const x0 = CH.x0 + L.j * bw;
        let q = '';
        for (let k = 0; k < p.h[L.j]; k++) { const yy = CH.base - 8 - Math.floor(k / 3) * 9; q += K.c(x0 + 6 + (k % 3) * 6, yy, 2.6, 'fk') + K.c(x0 + bw - 18 + (k % 3) * 6, yy, 2.6, 'fM'); }
        s += K.f(f, q + K.t(x0 + bw / 2, CH.base - p.h[L.j] * CH.u - 18, '¿dónde?', 's tg'));
      }
      s += K.l(CH.rx, CH.ry0, CH.rx, CH.ry1, 'lm gr');
      for (let c = 0; c <= p.max; c++) s += K.l(CH.rx - (c % 5 ? 3 : 6), chY(p, c), CH.rx + (c % 5 ? 3 : 6), chY(p, c), 'lm') + (c % 5 === 0 ? K.t(CH.rx + 32, chY(p, c) + 4, c, 's tm', 'start') : '');
      s += K.r(CH.rx - 5, chY(p, v.hi), 10, chY(p, v.lo) - chY(p, v.hi), 'fA', 2);
      if (f > 0) s += K.f(f, K.r(CH.rx - 3, chY(p, L.hi), 6, chY(p, L.lo) - chY(p, L.hi), 'bien', 2));
      return s;
    },
  });

  // 5 · La lupa de los tramos (ensayo): la gráfica de líneas de las semanas. Se pone la lupa sobre un tramo y se marca
  // cuánto subió; al correr, la lupa mide de verdad ese tramo.
  const LT = { x: i => 72 + i * 34, y: v => 178 - (v - 10) * 4, ry: 238, rx0: 60, rx1: 300 };
  const ltSube = p => p.val.slice(1).map((x, i) => x - p.val[i]);
  const ltMax = p => { const d = ltSube(p); return { k: d.indexOf(Math.max(...d)), m: Math.max(...d) }; };
  XG.ensayo('lupa-tramos', {
    guia: [['drag', 'Pon la lupa sobre un tramo, marca en la regla cuánto subió y toca ▶: la lupa lo mide.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon la lupa sobre un tramo y marca cuánto subió.', alto: () => 262, ms: 2200,
    lanza: () => [318, 26],
    ini: () => ({ k: 0, m: 0 }),
    asas: p => [
      { k: 'k', min: 0, max: p.val.length - 2, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [LT.x(v.k + 0.5), 207], de: x => (x - 72) / 34 - 0.5 },
      asaRiel('m', { x0: LT.rx0, x1: LT.rx1, y: LT.ry, min: 0, max: p.max, paso: 1 })],
    logra: (v, p) => { const M = ltMax(p); return v.k === M.k && v.m === M.m; },
    resultado: (v, p) => { const r = ltSube(p)[v.k]; return `En ese tramo ${r > 0 ? `subió ${r}` : r < 0 ? `bajó ${-r}` : 'no cambió'}; tu regla marcaba ${v.m}.${r === ltMax(p).m ? '' : ' Hay un tramo que sube más.'}`; },
    sol: p => ltMax(p),
    texto: p => { const M = ltMax(p); return `de la semana ${M.k + 1} a la ${M.k + 2}: subió ${M.m}`; },
    aviso: () => 'Lo que sube un tramo es el valor de llegada menos el de salida. El punto más alto no es lo mismo que la mayor subida.',
    bien: (v, p) => { const M = ltMax(p); return `De ${p.val[M.k]} a ${p.val[M.k + 1]}: sube ${M.m}, más que cualquier otro tramo. El punto más alto, ${Math.max(...p.val)}, no es donde más sube.`; },
    lee: v => `$\\text{subió } ${v.m}$`,
    dib(v, K, p, t, mem) {
      const R = { x0: LT.rx0, x1: LT.rx1, min: 0, max: p.max };
      let s = '';
      for (let g = 10; g <= 40; g += 5) s += K.l(30, LT.y(g), 316, LT.y(g), 'ls') + (g % 10 === 0 ? K.t(26, LT.y(g) + 4, g, 's tm', 'end') : '');
      s += K.pl(p.val.map((x, i) => [LT.x(i), LT.y(x)]), 'la gr');
      p.val.forEach((x, i) => { s += K.c(LT.x(i), LT.y(x), 3.6, 'fA') + K.t(LT.x(i), LT.y(x) - 9, x, 's') + K.t(LT.x(i), 196, i + 1, 's tm'); });
      s += K.t(10, 196, p.et, 's tm', 'start');
      (mem.rastros || []).forEach(r => { const q = Math.round(r.v.k); s += K.c(LT.x(q + 0.5), (LT.y(p.val[q]) + LT.y(p.val[q + 1])) / 2, 15, 'fn rastro'); });
      const kk = Math.round(v.k), cx = LT.x(v.k + 0.5), cy = (LT.y(p.val[kk]) + LT.y(p.val[kk + 1])) / 2;
      s += K.c(cx, cy, 17, 'fn') + K.l(cx + 12, cy + 12, cx + 20, cy + 22, 'lm gr') + K.l(cx, 186, cx, 200, 'lm d');
      s += riel(K, { ...R, y: LT.ry, paso: 1 }) + K.t(LT.rx0, LT.ry - 10, 'cuánto subió', 's tm', 'start');
      for (let q = 0; q <= p.max; q += 4) s += K.t(rx(R, q), LT.ry + 17, q, 's tm');
      if (t > 0) {
        const a = p.val[kk], r = p.val[kk + 1] - a, u = ease(t / 0.6);
        s += K.ar(LT.x(kk + 1) + 8, LT.y(a), LT.x(v.k + 1) + 8, LT.y(a + r * u), r >= 0 ? 'lo gr' : 'lf gr');
        if (t >= 0.6 && r > 0) s += K.r(LT.rx0, LT.ry - 5, rx(R, Math.min(r, p.max)) - LT.rx0, 10, r === v.m ? 'bien' : 'mal', 2);
      }
      return s;
    },
  });

  // 6 · La última semana (tacto, con varias respuestas): se pone el punto de la semana nueva para que sea la mayor subida
  // de todas sin pasar de un tope. Las subidas se escriben al comprobar.
  const US = { x: i => 40 + i * 52, y: v => 200 - v * 8 / 3 };
  XG.tacto('ultima-semana', {
    guia: [['drag', 'Sube o baja el punto de la última semana; al comprobar se escriben las subidas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve el punto de la última semana.', alto: () => 232,
    ini: p => ({ v: p.val[p.val.length - 1] }),
    asas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [US.x(p.val.length), US.y(v.v)], de: (x, y) => (200 - y) * 3 / 8 }],
    ok: (v, p) => v.v - p.val[p.val.length - 1] > Math.max(...ltSube(p)) && v.v <= p.tope,
    sol: p => ({ v: p.sol }),
    texto: p => `más de ${p.val[p.val.length - 1] + Math.max(...ltSube(p))} y hasta ${p.tope} km`,
    aviso: (v, p) => (v.v > p.tope ? `Se pasa del tope de ${p.tope}.` : `La subida de la semana ${p.val.length + 1} sería ${N(v.v - p.val[p.val.length - 1])}; ya hubo una subida de ${Math.max(...ltSube(p))}.`),
    bien: (v, p) => `Sube ${v.v - p.val[p.val.length - 1]} desde ${p.val[p.val.length - 1]}: más que cualquier otra semana, y no pasa de ${p.tope}.`,
    vivo: (v, p) => `Semana ${p.val.length + 1}: ${v.v} km.`,
    lee: v => `$${v.v}\\ \\text{km}$`,
    dib(v, K, p, f) {
      let s = '';
      for (let g = 0; g <= p.max; g += 10) s += K.l(30, US.y(g), 320, US.y(g), 'ls') + K.t(26, US.y(g) + 4, g, 's tm', 'end');
      s += K.l(30, US.y(p.tope), 320, US.y(p.tope), 'lf d') + K.t(320, US.y(p.tope) - 5, `tope ${p.tope}`, 's tf', 'end');
      const pts = [...p.val, v.v];
      s += K.pl(pts.map((x, i) => [US.x(i), US.y(x)]), 'la gr');
      pts.forEach((x, i) => { s += K.c(US.x(i), US.y(x), 3.6, 'fA') + (i < p.val.length ? K.t(US.x(i), US.y(x) - 9, x, 's') : '') + K.t(US.x(i), 218, `sem ${i + 1}`, 's tm'); });
      if (f > 0) s += K.f(f, pts.slice(1).map((x, i) => { const d = x - pts[i]; return K.t(US.x(i + 0.5), Math.max(US.y(x), US.y(pts[i])) + 16, d > 0 ? `+${d}` : N(d), i === pts.length - 2 ? 's tg' : 's tm'); }).join(''));
      return s;
    },
  });

  // 7 · ¿En qué barra cae? (suelta): un tiempo cae justo en un borde; según el corchete o el paréntesis, va en una barra o
  // en la otra. Se lleva la bola sobre una barra y, al soltarla, cae.
  const CB = { x: i => 74 + i * 48, base: 200 };
  const cbInt = (t, i) => (t.izq ? `[${t.bordes[i]}, ${t.bordes[i + 1]})` : `(${t.bordes[i]}, ${t.bordes[i + 1]}]`);
  const cbMeta = t => t.bordes.slice(0, -1).findIndex((a, i) => (t.izq ? t.dato >= a && t.dato < t.bordes[i + 1] : t.dato > a && t.dato <= t.bordes[i + 1]));
  const bola = (x, y, txt) => `<g class="xp-tok"><circle cx="${n2(x)}" cy="${n2(y)}" r="16"/><text x="${n2(x)}" y="${n2(y + 4)}" style="font-size:11px">${txt}</text></g>`;
  XG.suelta('cae-en-barra', {
    guia: [['drag', 'Lleva la bola sobre la barra donde va ese tiempo y suéltala.', { tile: '●', slot: 'ahí' }]],
    alto: 232, ms: 1400,
    asa: t => ({ min: 0, max: 5, paso: 1, ini: 5, en: x => [CB.x(x), 52], de: px => (px - 74) / 48, cara: (px, py) => bola(px, py, t.dato) }),
    meta: t => cbMeta(t),
    falla: (t, x) => {
      if (x > 4) return 'La bola no cayó en ninguna barra.';
      const a = t.bordes[x], b = t.bordes[x + 1];
      if ((t.dato === a && !t.izq) || (t.dato === b && t.izq)) return `El ${t.dato} es un borde que ${cbInt(t, x)} deja afuera: el paréntesis no lo incluye.`;
      return `El ${t.dato} no está entre ${a} y ${b}.`;
    },
    cuenta: t => `$${t.dato} \\in ${cbInt(t, cbMeta(t)).replace(', ', ',\\ ')}$`,
    dib(t, x, K, p, f) {
      let s = K.l(40, CB.base, 312, CB.base, 'lm') + K.t(40, 20, `tiempos en ${p.uni}`, 's tm', 'start');
      t.h.forEach((h, i) => {
        s += K.r(CB.x(i) - 22, CB.base - h * 14, 44, h * 14, 'fa', 0) + (f >= 0.7 && i === x ? K.r(CB.x(i) - 22, CB.base - (h + 1) * 14, 44, 14, 'fA', 0) : '');
        s += K.t(CB.x(i), CB.base + 16, cbInt(t, i), 's tm');
      });
      s += K.r(300, 70, 28, 6, 'fz', 2) + K.l(314, 76, 314, 92, 'lm');
      if (f > 0 && f < 0.7) { const j = Math.min(4, x), y = 52 + (CB.base - t.h[j] * 14 - 18 - 52) * ease(f / 0.7); s += bola(CB.x(x), y, t.dato); }
      return s;
    },
  });

  // ═════════════ Lección 3 · la sala de redacción ═════════════

  // 1 · Estira al cien (ensayo, predice y mira): dos barras de cantidades de distinto tamaño. Se predice el corte de las
  // barras del 100 %; al correr, las barras de cantidades se estiran hasta el mismo alto.
  const EC = { base: 210, top: 60, fx: [190, 262], cu: 1.6 };
  const ecPc = g => 100 * g[1] / g[2];
  XG.ensayo('estira-al-cien', {
    guia: [['drag', 'Sube el corte de cada barra del 100 % adonde crees que quedará y toca ▶: las barras se estiran.', { tile: '●', slot: 'ahí' }]],
    pie: 'Predice los cortes de las barras del cien por ciento.', alto: () => 240, ms: 2400, intentos: 2,
    lanza: () => [318, 26],
    ini: () => ({ c0: 0, c1: 0 }),
    asas: p => [0, 1].map(i => ({ k: `c${i}`, min: 0, max: 100, paso: 5, cara: XG.asa.v, en: v => [EC.fx[i] + 22, EC.base - v[`c${i}`] * 1.5], de: (x, y) => (EC.base - y) / 1.5 })),
    logra: (v, p) => p.g.every((g, i) => v[`c${i}`] === ecPc(g)),
    resultado: (v, p) => { const b = p.g.filter((g, i) => v[`c${i}`] === ecPc(g)).length; return b === 2 ? 'Los dos cortes quedaron justos.' : `Quedó justo ${b} de los 2 cortes.`; },
    sol: p => ({ c0: ecPc(p.g[0]), c1: ecPc(p.g[1]) }),
    texto: p => p.g.map(g => `${g[0]}: ${ecPc(g)} %`).join(', '),
    aviso: (v, p) => `Cada barra del 100 % mide su sede contra su propio total: divide los que ${p.que} entre el total de esa sede.`,
    bien: (v, p) => p.g.map(g => `${g[0]}: ${g[1]} de ${g[2]} = ${ecPc(g)} %`).join('. ') + '. Más personas no siempre es una parte mayor.',
    lee: (v, p) => `$\\text{${p.g[0][0]}: } ${v.c0}\\,\\% \\qquad \\text{${p.g[1][0]}: } ${v.c1}\\,\\%$`,
    dib(v, K, p, t, mem) {
      const u = ease(t / 0.65);
      let s = K.l(24, EC.base, 316, EC.base, 'lm') + K.t(70, 22, 'cantidades', 's tm') + K.t(240, 22, 'del 100 %', 's tm');
      p.g.forEach((g, i) => {
        const x0 = 40 + i * 60, H = g[2] * EC.cu, h = g[1] * EC.cu, x = x0 + (EC.fx[i] + 2 - x0) * u, sc = 1 + ((EC.base - EC.top) / H - 1) * u;
        s += K.r(x, EC.base - H * sc, 40, H * sc, 'fc', 2) + K.r(x, EC.base - h * sc, 40, h * sc, 'fa', 2);
        if (t === 0) s += K.t(x0 + 20, EC.base - H - 6, g[2], 's') + K.t(x0 + 20, EC.base - h / 2 + 4, g[1], 's ta') + K.t(x0 + 20, EC.base + 16, g[0], 's tm');
        s += K.r(EC.fx[i], EC.top, 44, EC.base - EC.top, 'fn d', 2) + K.t(EC.fx[i] + 22, EC.base + 16, g[0], 's tm');
        (mem.rastros || []).forEach(r => { const y = EC.base - r.v[`c${i}`] * 1.5; s += K.l(EC.fx[i], y, EC.fx[i] + 44, y, 'lf rastro'); });
        const y = EC.base - v[`c${i}`] * 1.5, ok = v[`c${i}`] === ecPc(g);
        s += K.l(EC.fx[i] - 4, y, EC.fx[i] + 48, y, t >= 0.65 ? (ok ? 'lo gr' : 'lf gr') : 'la gr');
      });
      return s + K.t(184, EC.top + 4, '100 %', 's tm', 'end') + K.t(184, EC.base, '0 %', 's tm', 'end');
    },
  });

  // 2 · El eje cortado (tacto, repara la escena): el periódico cortó el eje y una barra parece varias veces otra. Se corre
  // el comienzo y el tope del eje; las barras reaccionan en vivo.
  const EJ = { top: 34, base: 176, R1: { x0: 92, x1: 300, y: 214, min: 0, max: 100, paso: 20 }, R2: { x0: 92, x1: 300, y: 252, min: 100, max: 300, paso: 20 } };
  const ejTope = p => Math.ceil(Math.max(...p.val) / 20) * 20;
  XG.tacto('eje-cortado', {
    guia: [['drag', 'Corre dónde empieza y dónde termina el eje; las barras cambian en vivo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Repara el comienzo y el tope del eje.', alto: () => 272,
    ini: () => ({ b: 100, t: 300 }),
    asas: () => [asaRiel('b', EJ.R1, { limita: v => v.t > v.b }), asaRiel('t', EJ.R2, { limita: v => v.t > v.b })],
    ok: (v, p) => v.b === 0 && v.t === ejTope(p),
    sol: p => ({ b: 0, t: ejTope(p) }),
    texto: p => `eje de 0 a ${ejTope(p)}`,
    aviso: (v, p) => (v.b !== 0 ? `Con el eje desde ${v.b}, la barra de ${p.nom[2]} parece muchas veces la de ${p.nom[0]}: en barras, la altura entera es el dato, desde cero.`
      : v.t < Math.max(...p.val) ? `La barra de ${p.nom[2]} se sale del tope.` : 'Cabe, pero sobra espacio arriba: busca el tope más bajo, de 20 en 20, que alcance todas las barras.'),
    bien: (v, p) => `Desde 0, la barra de ${p.nom[2]} mide ${N(p.val[2] / p.val[0])} veces la de ${p.nom[0]}, como los datos; ${ejTope(p)} es el primer tope de 20 en 20 que la contiene.`,
    vivo: v => `El eje va de ${v.b} a ${v.t}.`,
    lee: v => `$${v.b} \\to ${v.t}$`,
    dib(v, K, p, f) {
      const H = EJ.base - EJ.top, Y = q => EJ.base - (q - v.b) / (v.t - v.b) * H, salto = (v.t - v.b) / 20 > 8 ? 40 : 20;
      let s = K.l(64, EJ.top, 64, EJ.base, 'lm') + K.l(64, EJ.base, 310, EJ.base, 'lm');
      for (let q = v.b; q <= v.t; q += salto) s += K.l(60, Y(q), 310, Y(q), 'ls') + K.t(56, Y(q) + 4, q, 's tm', 'end');
      p.val.forEach((q, i) => {
        const x = 96 + i * 72, yt = Math.max(EJ.top - 10, Y(q));
        s += K.r(x, yt, 46, EJ.base - yt, 'fa', 0) + (Y(q) < EJ.top - 10 ? K.t(x + 23, EJ.top - 14, '↑ se sale', 's tf') : '');
        s += K.t(x + 23, EJ.base + 16, p.nom[i], 's');
      });
      if (v.b > 0) s += K.pl([[58, EJ.base - 6], [64, EJ.base - 10], [70, EJ.base - 2]], 'lf');
      s += riel(K, EJ.R1, 'empieza en') + riel(K, EJ.R2, 'tope');
      if (f > 0) {
        const ver = Math.max(0, EJ.base - Y(p.val[2])) / Math.max(1, EJ.base - Y(p.val[0]));
        s += K.f(f, K.r(140, 6, 180, 34, 'fc', 6) + K.t(230, 20, `${p.nom[2]} parece ${N(ver)} veces ${p.nom[0]}`, 's') + K.t(230, 34, `y es ${N(p.val[2] / p.val[0])} veces`, 's ta'));
      }
      return s;
    },
  });

  // 3 · La torta al revés (tacto, reconstruye la causa): se ven los ángulos de la torta y una sola cantidad; se arman las
  // otras columnas de personas.
  const TR = { c: [90, 116], r: 58, x: [190, 240, 290], base: 206, u: 4 };
  const trTotal = p => p.k * 360 / p.sec[p.fijo][1];
  const trLibres = p => [0, 1, 2].filter(i => i !== p.fijo);
  XG.tacto('torta-al-reves', {
    guia: [['drag', 'Sube o baja las columnas que faltan; al comprobar se comparan con la torta.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma las columnas que faltan.', alto: () => 240,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => trLibres(p).map((i, j) => ({ k: 'ab'[j], min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [TR.x[i], TR.base - v['ab'[j]] * TR.u - 12], de: (x, y) => (TR.base - 12 - y) / TR.u })),
    ok: (v, p) => trLibres(p).every((i, j) => v['ab'[j]] === trTotal(p) * p.sec[i][1] / 360),
    sol: p => Object.fromEntries(trLibres(p).map((i, j) => ['ab'[j], trTotal(p) * p.sec[i][1] / 360])),
    texto: p => p.sec.map(s => `${s[0]}: ${trTotal(p) * s[1] / 360}`).join(', '),
    aviso: (v, p) => `En la torta, ${p.sec[p.fijo][0]} ocupa ${p.sec[p.fijo][1]}° de 360°: esa misma parte del total son ${p.k} personas. Halla primero el total.`,
    bien: (v, p) => { const T = trTotal(p); return `${p.sec[p.fijo][1]}° de 360° es ${p.k} de ${T}. ${p.sec.filter((s, i) => i !== p.fijo).map(s => `${s[0]}: ${s[1]}° son ${T * s[1] / 360}`).join('; ')}.`; },
    vivo: (v, p) => `En las columnas hay ${v.a + v.b + p.k} personas.`,
    lee: (v, p) => `$${v.a} + ${p.k} + ${v.b} = ${v.a + v.b + p.k}$`,
    dib(v, K, p, f) {
      const [cx, cy] = TR.c;
      let a0 = 90, s = '';
      p.sec.forEach((q, i) => {
        s += K.sec(cx, cy, TR.r, a0 - q[1], a0, COL[i]);
        const m = K.at(cx, cy, TR.r * 0.6, a0 - q[1] / 2); s += K.t(m[0], m[1] + 4, `${q[1]}°`, 's');
        const e = K.at(cx, cy, TR.r + 16, a0 - q[1] / 2); s += K.t(e[0], e[1] + 4, q[0], `s ${TCOL[i]}`);
        a0 -= q[1];
      });
      for (let g = 0; g < 360; g += 30) { const [x1, y1] = K.at(cx, cy, TR.r, g), [x2, y2] = K.at(cx, cy, TR.r + 4, g); s += K.l(x1, y1, x2, y2, 'lm'); }
      const cnt = [0, 0, 0];
      cnt[p.fijo] = p.k; trLibres(p).forEach((i, j) => { cnt[i] = v['ab'[j]]; });
      s += K.l(170, TR.base, 316, TR.base, 'lm');
      cnt.forEach((c, i) => {
        for (let j = 0; j < c; j++) s += K.r(TR.x[i] - 14, TR.base - (j + 1) * TR.u + 0.6, 28, TR.u - 1.2, COL[i], 0);
        s += K.t(TR.x[i], TR.base + 16, p.sec[i][0], 's tm') + K.t(TR.x[i] + 17, TR.base - c * TR.u - 2, c, `s ${TCOL[i]}`, 'start');
      });
      if (f > 0) { const T = suma(cnt) || 1; s += K.f(f, cnt.map((c, i) => K.t(TR.x[i], TR.base + 30, `${N(c / T * 360)}°`, Math.abs(c / T * 360 - p.sec[i][1]) < 1e-6 ? 's to' : 's tf')).join('')); }
      return s;
    },
  });

  // 4 · El titular (ensayo, contraejemplo): los porcentajes de la gráfica no cambian; se corre el tamaño de la otra sede
  // hasta que, con esos mismos porcentajes, el titular quede falso. Al correr, la gente que recicla sale de cada patio.
  const TP = { x0: 96, b: 18, R: { x0: 96, x1: 312, y: 192, min: 50, max: 600, paso: 50 } };
  const tpCuenta = (p, S) => [p.a[1] * p.a[2] / 100, S * p.b[1] / 100];
  XG.ensayo('titular-personas', {
    guia: [['drag', 'Corre el tamaño del patio de la otra sede y toca ▶: sale la gente que recicla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre el tamaño de la otra sede y cuenta quiénes reciclan.', alto: () => 250, ms: 2400,
    lanza: () => [318, 26],
    ini: () => ({ S: 50 }),
    asas: () => [asaRiel('S', TP.R)],
    logra: (v, p) => { const [a, b] = tpCuenta(p, v.S); return b > a && tpCuenta(p, v.S - TP.R.paso)[1] <= a && v.S <= p.tope; },   // el menor tamaño que lo deja falso
    resultado: (v, p) => { const [a, b] = tpCuenta(p, v.S); return `Con ${v.S} en ${p.b[0]} reciclan ${b}; en ${p.a[0]}, ${a}.${v.S > p.tope ? ` Pero ${p.b[0]} pasó de ${p.tope}.` : b > a && tpCuenta(p, v.S - TP.R.paso)[1] > a ? ' Falso, pero con menos ya bastaba.' : ''}`; },
    sol: p => { let S = TP.R.min; while (tpCuenta(p, S)[1] <= tpCuenta(p, S)[0]) S += TP.R.paso; return { S }; },
    texto: p => { let S = TP.R.min; while (tpCuenta(p, S)[1] <= tpCuenta(p, S)[0]) S += TP.R.paso; return `${p.b[0]} con ${S} estudiantes`; },
    aviso: (v, p) => `Los porcentajes no cambian; cambia de cuántas personas es cada parte. Busca cuántos estudiantes necesita ${p.b[0]} para que su ${p.b[1]} % supere al ${p.a[2]} % de ${p.a[1]}.`,
    bien: (v, p) => { const [a, b] = tpCuenta(p, v.S); return `Con ${v.S}, el ${p.b[1]} % son ${b}, más que los ${a} de ${p.a[0]}: la parte es menor, pero las personas son más.`; },
    lee: (v, p) => `$${p.b[1] / 100} \\cdot ${v.S} = ${tpCuenta(p, v.S)[1]}$`,
    dib(v, K, p, t, mem) {
      const [ca, cb] = tpCuenta(p, v.S), u = ease(t / 0.6), u2 = ease((t - 0.55) / 0.4);
      let s = K.r(14, 10, 220, 76, 'fc', 6) + K.t(24, 26, p.titular, 's', 'start');
      [p.a, p.b].forEach((g, i) => {
        const pc = i ? g[1] : g[2], y = 40 + i * 22;
        s += K.t(24, y + 11, g[0], 's tm', 'start') + K.r(70, y, 120, 14, 'fc', 2) + K.r(70, y, 1.2 * pc, 14, 'fa', 2) + K.t(196, y + 11, `${pc} %`, 's', 'start');
      });
      const fila = (y, n, pc, nm) => {
        let q = K.t(14, y + 12, nm, 's tm', 'start');
        for (let b = 0; b < n / 50; b++) q += K.r(TP.x0 + b * TP.b, y, TP.b - 3, 16, 'fc', 2) + (t > 0 ? K.r(TP.x0 + b * TP.b, y, (TP.b - 3) * pc / 100 * u, 16, 'fA', 2) : '');
        return q;
      };
      s += fila(102, p.a[1], p.a[2], `${p.a[0]} ${p.a[1]}`) + fila(136, v.S, p.b[1], `${p.b[0]} ${v.S}`);
      s += K.l(rx(TP.R, p.tope) + 1, 130, rx(TP.R, p.tope) + 1, 158, 'lf d');
      (mem.rastros || []).forEach(r => { s += K.l(rx(TP.R, r.v.S), TP.R.y - 8, rx(TP.R, r.v.S), TP.R.y + 8, 'lf rastro'); });
      s += riel(K, TP.R) + K.t(rx(TP.R, p.tope), TP.R.y + 20, p.tope, 's tf');
      if (u2 > 0) {
        s += K.t(14, 228, 'reciclan', 's tm', 'start');
        s += K.r(84, 216, ca * 0.5 * u2, 9, 'fa', 2) + K.r(84, 230, cb * 0.5 * u2, 9, cb > ca ? 'bien' : 'mal', 2);
        if (t >= 1) s += K.t(90 + ca * 0.5, 224, ca, 's', 'start') + K.t(90 + cb * 0.5, 238, cb, 's', 'start');
      }
      return s;
    },
  });

  // 5 · La bolsa del dibujo (tacto, repara la escena): el periódico agrandó la bolsa en alto y en ancho a la vez. Se corre
  // la esquina hasta que el área (lo que ve el ojo) guarde la razón de los kilos.
  const BA = { x0: 130, base: 210, w: 28, h: 34 };
  const bolsa = (K, x, y, w, h, cls) => K.r(x, y + h * 0.14, w, h * 0.86, cls, Math.min(10, w / 4)) + K.p([[x + w * 0.3, y + h * 0.15], [x + w * 0.5, y], [x + w * 0.7, y + h * 0.15]], cls);
  XG.tacto('bolsa-area', {
    guia: [['drag', 'Arrastra la esquina de la bolsa grande: crece o se encoge sin deformarse.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la esquina de la bolsa grande.', alto: () => 236,
    ini: () => ({ k: 4 }),
    asas: () => [{ k: 'k', min: 1, max: 4, paso: 0.25, cara: XG.asa.xy, en: v => [BA.x0 + BA.w * v.k, BA.base - BA.h * v.k], de: (x, y) => ((x - BA.x0) * BA.w + (BA.base - y) * BA.h) / (BA.w * BA.w + BA.h * BA.h) }],
    ok: (v, p) => Math.abs(v.k * v.k - p.b[1] / p.a[1]) < 1e-9,
    sol: p => ({ k: Math.sqrt(p.b[1] / p.a[1]) }),
    texto: p => `${Math.sqrt(p.b[1] / p.a[1])} veces más alta y más ancha`,
    aviso: (v, p) => (v.k * v.k > p.b[1] / p.a[1] ? `Así el área de ${p.b[0]} es ${N(v.k * v.k)} veces la de ${p.a[0]}: el ojo ve el área, no solo el alto.` : `Ahora el área de ${p.b[0]} es solo ${N(v.k * v.k)} veces la de ${p.a[0]}.`),
    bien: v => `${v.k} veces más alta y ${v.k} más ancha: ${v.k} · ${v.k} = ${v.k * v.k} veces el área, como los kilos.`,
    vivo: (v, p) => `${p.b[0]}: ${v.k} veces más alta y ${v.k} veces más ancha.`,
    lee: v => `$${v.k} \\times ${v.k}$`,
    dib(v, K, p, f) {
      let s = K.t(20, 22, 'reciclaje en el periódico', 's tm', 'start') + K.l(16, BA.base, 324, BA.base, 'lm');
      s += bolsa(K, 50, BA.base - BA.h, BA.w, BA.h, 'fg') + K.t(64, BA.base + 16, `${p.a[0]}: ${p.a[1]} kg`, 's');
      const W = BA.w * v.k, H = BA.h * v.k;
      s += bolsa(K, BA.x0, BA.base - H, W, H, 'fa') + K.t(BA.x0 + W / 2, BA.base + 16, `${p.b[0]}: ${p.b[1]} kg`, 's');
      if (f > 0) {
        let q = '';
        for (let i = 0; i < Math.ceil(v.k - 1e-9); i++) for (let j = 0; j < Math.ceil(v.k - 1e-9); j++) {
          const w = BA.w * Math.min(1, v.k - i), h = BA.h * Math.min(1, v.k - j);
          q += K.r(BA.x0 + i * BA.w, BA.base - j * BA.h - h, w, h, 'fn d', 0);
        }
        s += K.f(f, q + K.t(258, 54, `área: ${N(v.k * v.k)} bolsas`, 's') + K.t(258, 70, `kilos: ${p.b[1] / p.a[1]} veces`, 's ta'));
      }
      return s;
    },
  });

  // 6 · El eje estirado (tacto, repara la escena): las rayas del eje están igual de separadas pero dicen números que no
  // avanzan igual. Se corren las rayas a su sitio honesto; las barras se redibujan con el eje del estudiante.
  const EE = { x: 70, y0: 210, u: 9 };
  const eeAlto = (v, val, p) => { const t = [[0, 0], ...p.ticks.map((q, i) => [q, v[`t${i}`]]), [p.top, 20]]; for (let i = 1; i < t.length; i++) if (val <= t[i][0]) return t[i - 1][1] + (val - t[i - 1][0]) / (t[i][0] - t[i - 1][0]) * (t[i][1] - t[i - 1][1]); return 20; };
  XG.tacto('eje-estirado', {
    guia: [['drag', 'Sube o baja cada raya del eje; las barras se redibujan con tu eje.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre las rayas del eje a su sitio.', alto: () => 236,
    ini: p => Object.fromEntries(p.ticks.map((q, i) => [`t${i}`, (i + 1) * 5])),
    asas: p => p.ticks.map((q, i) => ({ k: `t${i}`, min: 1, max: 19, paso: 1, cara: XG.asa.v, limita: v => p.ticks.every((z, j) => j === 0 || v[`t${j}`] > v[`t${j - 1}`]), en: v => [EE.x, EE.y0 - v[`t${i}`] * EE.u], de: (x, y) => (EE.y0 - y) / EE.u })),
    ok: (v, p) => p.ticks.every((q, i) => v[`t${i}`] === q / p.top * 20),
    sol: p => Object.fromEntries(p.ticks.map((q, i) => [`t${i}`, q / p.top * 20])),
    texto: p => p.ticks.map(q => `${q}: a ${q}/${p.top} de la altura`).join(', '),
    aviso: (v, p) => { const i = Math.max(0, p.ticks.findIndex((q, j) => v[`t${j}`] !== q / p.top * 20)); return `La raya del ${p.ticks[i]} debe quedar a la misma parte de la altura que ${p.ticks[i]} es de ${p.top}.`; },
    bien: (v, p) => `${p.ticks.map(q => `${q} es ${q}/${p.top} de ${p.top}`).join(', ')}: cada raya a esa parte de la altura. Ahora cada barra mide lo que debe.`,
    lee: (v, p) => `$${p.ticks.map((q, i) => `${q}\\!:\\ ${v[`t${i}`]}`).join(',\\ ')}$`,
    dib(v, K, p, f) {
      let s = K.l(EE.x, EE.y0, EE.x, EE.y0 - 20 * EE.u, 'lm gr') + K.l(EE.x, EE.y0, 320, EE.y0, 'lm');
      s += K.t(EE.x - 18, EE.y0 + 4, '0', 's tm', 'end') + K.l(EE.x, EE.y0 - 20 * EE.u, 320, EE.y0 - 20 * EE.u, 'ls') + K.t(EE.x - 18, EE.y0 - 20 * EE.u + 4, p.top, 's tm', 'end');
      p.ticks.forEach((q, i) => { const y = EE.y0 - v[`t${i}`] * EE.u; s += K.l(EE.x, y, 320, y, 'ls') + K.t(EE.x - 18, y + 4, q, 's', 'end'); });
      p.val.forEach(([nm, val], i) => {
        const x = 106 + i * 54, h = eeAlto(v, val, p) * EE.u;
        s += K.r(x, EE.y0 - h, 36, h, 'fa', 0) + K.t(x + 18, EE.y0 + 16, nm, 's') + K.t(x + 18, EE.y0 - h - 5, val, 's ta');
      });
      if (f > 0) { let q = ''; for (let z = 10; z < p.top; z += 10) q += K.l(EE.x, EE.y0 - z / p.top * 20 * EE.u, EE.x + 10, EE.y0 - z / p.top * 20 * EE.u, 'lo'); s += K.f(f, q); }
      return s;
    },
  });

  // 7 · El abanico (suelta): se abre un sector de la torta arrastrando su borde por el círculo; al soltar se rellena.
  const AB = { c: [170, 120], r: 82 };
  const abMeta = t => (t.pc ? t.pc * 3.6 : t.k ? t.k / t.n * 360 : t.fr[0] / t.fr[1] * 360);
  const abPunto = g => [AB.c[0] + AB.r * Math.sin(g * Math.PI / 180), AB.c[1] - AB.r * Math.cos(g * Math.PI / 180)];
  XG.suelta('abanico-grados', {
    guia: [['drag', 'Arrastra el borde del sector alrededor del círculo y suéltalo.', { tile: '●', slot: 'ahí' }]],
    alto: 228, ms: 1500,
    asa: () => ({ min: 9, max: 351, paso: 9, ini: 9, cara: XG.asa.xy, en: x => abPunto(x), de: (px, py) => { let g = Math.atan2(px - AB.c[0], AB.c[1] - py) * 180 / Math.PI; if (g < 0) g += 360; return g; } }),
    meta: t => abMeta(t),
    falla: (t, x) => `Abriste ${x}°: es el ${N(x / 3.6)} % del círculo y se pedía el ${N(abMeta(t) / 3.6)} %.`,
    cuenta: t => '$' + (t.pc ? `${t.pc / 100} \\cdot 360^\\circ = ${abMeta(t)}^\\circ` : t.k ? `\\tfrac{${t.k}}{${t.n}} \\cdot 360^\\circ = ${abMeta(t)}^\\circ` : `\\tfrac{${t.fr[0]}}{${t.fr[1]}} \\cdot 360^\\circ = ${abMeta(t)}^\\circ`) + '$',
    dib(t, x, K, p, f) {
      const [cx, cy] = AB.c;
      let s = K.c(cx, cy, AB.r, 'fc');
      for (let g = 0; g < 360; g += 9) { const [a, b] = K.at(cx, cy, AB.r, 90 - g), [c2, d2] = K.at(cx, cy, AB.r - (g % 45 ? 4 : 9), 90 - g); s += K.l(a, b, c2, d2, 'lm'); }
      [[0, '0°'], [90, '90°'], [180, '180°'], [270, '270°']].forEach(([g, tx]) => { const [a, b] = K.at(cx, cy, AB.r + 15, 90 - g); s += K.t(a, b + 4, tx, 's tm'); });
      s += K.sec(cx, cy, AB.r, 90 - x, 90, f > 0 ? 'fA' : 'fa') + K.l(cx, cy, cx, cy - AB.r, 'lm');
      if (f > 0.5) s += K.f((f - 0.5) * 2, K.t(cx, cy + 5, `${x}°`, 'b'));
      return s;
    },
  });

  return { suma, N };
})();
;
//#archivo js/games/ma-datos.js
// Preicfes · Matemáticas · mundo icf-ma-datos: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Tres ambientes: datos-1 la redacción del periódico «El Vigía» (Marta revisa las gráficas antes de imprimir), datos-2 el estadio
// del club juvenil (la entrenadora Paola y sus estadísticas) y datos-3 la encuestadora (Laura y los sondeos del municipio).
const MADAT = (() => {
  const r2 = x => Math.round(x * 100) / 100;
  const casi = (a, b) => Math.abs(a - b) < 1e-6;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const suma = a => a.reduce((s, x) => s + x, 0);
  const media = a => suma(a) / a.length;
  const mediana = a => { const b = [...a].sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };
  const moda = a => {   // la moda única, o null si hay empate
    const c = {}; a.forEach(x => { c[x] = (c[x] || 0) + 1; });
    const mx = Math.max(...Object.values(c)), ks = Object.keys(c).filter(k => c[k] === mx);
    return ks.length === 1 && mx > 1 ? +ks[0] : null;
  };
  const DRAG = { tile: '●', slot: 'ahí' };
  // Riel horizontal de una palanca (como el tablero del taxímetro).
  const riel = (K, y, a, w, mn, mx, ps, et, val) => {
    let s = K.t(14, y + 4, et, 's tm', 'start') + K.l(a, y, a + w, y, 'lm gr');
    const n = Math.round((mx - mn) / ps);
    for (let i = 0; i <= n; i += Math.max(1, Math.round(n / 10))) s += K.l(a + i / n * w, y - 3, a + i / n * w, y + 3, 'lm');
    return s + K.t(a + w + 8, y + 4, val, 's ta', 'start');
  };
  const enR = (a, w, mn, mx, x) => a + (x - mn) / (mx - mn) * w;
  const deR = (a, w, mn, mx, px) => mn + (px - a) / w * (mx - mn);

  // ══════════════ icf-ma-datos-1 · Leer tablas y gráficas (la redacción de «El Vigía») ══════════════

  // La tinta se corrió y la gráfica perdió los números del eje. Con dos datos de la libreta del periodista se reconstruye la
  // escala: dónde empieza el eje (el piso) y cuánto vale cada raya. Al lanzar, la rotativa imprime los números.
  const RE = { base: 176, L: 22, bx: i => 64 + i * 34, a: 84, w: 150, y1: 206, y2: 228 };
  const reLee = (v, u) => v.b + v.p * u;
  const reSol = p => { const [[i, x], [j, y]] = p.saben, ui = p.barras[i][1], uj = p.barras[j][1], m = (y - x) / (uj - ui); return { b: x - m * ui, p: m }; };
  XG.ensayo('rotula-eje', {
    guia: [['drag', 'Ajusta el piso del eje y lo que vale cada raya, y toca ▶: la rotativa imprime los números.', DRAG]],
    pie: 'Reconstruye la escala del eje y lanza la rotativa.', alto: () => 244, ms: 2400,
    lanza: () => [314, 150],
    ini: p => ({ b: p.bmin, p: p.pmin }),
    asas: p => [['b', p.bmin, p.bmax, p.bpaso, RE.y1], ['p', p.pmin, p.pmax, p.ppaso, RE.y2]].map(([k, mn, mx, ps, y]) => ({ k, min: mn, max: mx, paso: ps, teclaH: true, cara: XG.asa.h, en: v => [enR(RE.a, RE.w, mn, mx, v[k]), y], de: x => deR(RE.a, RE.w, mn, mx, x) })),
    logra: (v, p) => p.saben.every(([i, x]) => casi(reLee(v, p.barras[i][1]), x)),
    resultado: (v, p) => `Con piso ${v.b} y ${v.p} por raya, ${p.saben.map(([i]) => `${p.barras[i][0]} marcaría ${r2(reLee(v, p.barras[i][1]))}`).join(' y ')}.`,
    sol: p => reSol(p), texto: p => { const s = reSol(p); return `el eje empieza en ${s.b} y cada raya vale ${s.p}`; },
    aviso: (v, p) => { const [[i, x], [j, y]] = p.saben; return `Entre ${p.barras[i][0]} y ${p.barras[j][0]} hay ${p.barras[j][1] - p.barras[i][1]} rayas y ${y - x} de diferencia: eso dice cuánto vale cada raya. Luego bájate hasta la raya de abajo.`; },
    bien: (v, p) => { const s = reSol(p); return `Cada raya vale ${s.p} y el eje no empieza en 0, sino en ${s.b}: por eso las barras se ven más distintas de lo que son.`; },
    lee: v => `$\\text{valor} = ${v.b} + ${v.p} \\cdot \\text{rayas}$`,
    dib(v, K, p, t, mem) {
      let s = K.r(10, 10, 214, 184, 'fc', 2) + K.t(117, 26, 'VENTAS DE LA SEMANA', 's tm');
      for (let i = 0; i <= 6; i++) {
        const y = RE.base - i * RE.L;
        s += K.l(44, y, 216, y, i ? 'ls' : 'lm');
        s += t > 0 ? K.f(t, K.t(40, y + 4, r2(reLee(v, i)), 's', 'end')) : K.c(30, y, 5, 'fM rastro');
      }
      p.barras.forEach(([et, u], i) => {
        const x = RE.bx(i), top = RE.base - u * RE.L;
        s += K.r(x - 12, top, 24, RE.base - top, p.saben.some(q => q[0] === i) ? 'fg' : 'fa', 2) + K.t(x, RE.base + 14, et, 's tm');
        if (t > 0) s += K.f(t, K.t(x, top - 5, r2(reLee(v, u)), 's'));
      });
      // La libreta del periodista.
      s += K.r(232, 30, 96, 92, 'fc', 4) + K.t(280, 46, 'libreta', 's tm');
      p.saben.forEach(([i, x], k) => {
        s += K.t(240, 68 + k * 22, p.barras[i][0], 's', 'start') + K.t(320, 68 + k * 22, x, 's tg', 'end');
        if (t >= 1) s += K.r(236, 54 + k * 22, 88, 20, casi(reLee(v, p.barras[i][1]), x) ? 'bien' : 'mal', 4);
      });
      mem.rastros.forEach((r, k) => { s += K.t(280, 136 + k * 12, `${r.v.b} y ${r.v.p}`, 's tm rastro'); });
      return s + riel(K, RE.y1, RE.a, RE.w, p.bmin, p.bmax, p.bpaso, 'piso', v.b) + riel(K, RE.y2, RE.a, RE.w, p.pmin, p.pmax, p.ppaso, 'por raya', v.p);
    },
  });

  // La tabla manchada: dos casillas se borraron con la tinta. Una se recupera por su fila y la otra por su columna; al comprobar,
  // la tabla entera se llena y cuadran todos los totales.
  const TM = { x: [8, 64, 110, 156, 202, 248], y: [40, 64, 94, 124, 154], g: [282, 320], g0: 196, gh: 140 };
  const tmY = (p, x) => TM.g0 - x / p.max * TM.gh;
  XG.tacto('tabla-manchada', {
    guia: [['drag', 'Sube o baja las dos reglas de tinta hasta el número que va en cada casilla manchada.', DRAG]],
    pie: 'Arrastra las dos reglas de tinta.', alto: () => 222,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => ['a', 'b'].map((k, i) => ({ k, min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [TM.g[i], tmY(p, v[k])], de: (x, y) => (TM.g0 - y) / TM.gh * p.max })),
    ok: (v, p) => v.a === p.ver[p.a[0]][p.a[1]] && v.b === p.ver[p.b[0]][p.b[1]],
    sol: p => ({ a: p.ver[p.a[0]][p.a[1]], b: p.ver[p.b[0]][p.b[1]] }),
    texto: p => `a = ${p.ver[p.a[0]][p.a[1]]} y b = ${p.ver[p.b[0]][p.b[1]]}`,
    vivo: v => `$a = ${v.a}, \\; b = ${v.b}$`,
    dib(v, K, p, f) {
      let s = K.t(124, 26, 'LECTORES DE EL VIGÍA', 's tm');
      p.cols.forEach((c, j) => { s += K.t((TM.x[j + 1] + TM.x[j + 2]) / 2, 58, c, 's tm'); });
      for (let i = 0; i < 4; i++) s += K.l(TM.x[0], TM.y[i + 1], TM.x[5], TM.y[i + 1], i === 2 ? 'lm' : 'ls');
      s += K.l(TM.x[4], TM.y[0] + 10, TM.x[4], TM.y[4], 'lm');
      p.filas.forEach((fi, i) => {
        s += K.t(TM.x[0] + 2, TM.y[i + 1] + 20, fi, 's', 'start');
        p.ver[i].forEach((x, j) => {
          const cx = (TM.x[j + 1] + TM.x[j + 2]) / 2, cy = TM.y[i + 1] + 20, es = q => q[0] === i && q[1] === j;
          if (es(p.a) || es(p.b)) {
            const k = es(p.a) ? 'a' : 'b', bien = v[k] === x;
            s += K.r(cx - 19, cy - 15, 38, 22, f ? (bien ? 'fo' : 'ff') : 'fg', 8) + K.t(cx, cy, f ? x : `${k}: ${v[k]}`, 's');
          } else if (p.ocultos.some(q => q[0] === i && q[1] === j)) s += f ? K.f(f, K.t(cx, cy, x, 's to')) : K.c(cx, cy - 4, 9, 'fM rastro');
          else s += K.t(cx, cy, x, 's');
        });
      });
      ['a', 'b'].forEach((k, i) => {
        s += K.l(TM.g[i], TM.g0, TM.g[i], TM.g0 - TM.gh, 'lm gr') + K.t(TM.g[i], 214, k, 'b tg');
        for (let x = 0; x <= p.max; x += 10) s += K.l(TM.g[i] - 4, tmY(p, x), TM.g[i] + 4, tmY(p, x), 'lm');
      });
      return s;
    },
    aviso: (v, p) => (v.a !== p.ver[p.a[0]][p.a[1]] ? `La casilla a está en la fila de ${p.filas[p.a[0]]}: esa fila tiene su total completo. Quítale lo que ya se ve.`
      : `La casilla b está en la columna de ${p.cols[p.b[1]]}: esa columna tiene su total. Quítale lo que ya se ve.`),
    bien: () => 'Una casilla sale de su fila y la otra de su columna: en una tabla de doble entrada los totales mandan en las dos direcciones.',
    lee: (v, p) => `$${p.ver[p.a[0]].slice(0, 3).join(' + ')} = ${p.ver[p.a[0]][3]}$`,
  });

  // De las barras a la torta: la gráfica de barras tiene su escala; con ella se lee cada categoría y se abren los sectores de la
  // torta (360° es el total, que no está escrito: hay que sumar).
  const TB = { x0: 34, base: 186, h: 140, cx: 252, cy: 104, r: 66 };
  const tbAng = (x, y) => { let a = Math.atan2(x - TB.cx, TB.cy - y) * 180 / Math.PI; if (a < 0) a += 360; return a; };
  const tbEn = (a, r = TB.r) => [TB.cx + r * Math.sin(a * Math.PI / 180), TB.cy - r * Math.cos(a * Math.PI / 180)];
  const tbSol = p => { const T = suma(p.vals); return { a: p.vals[0] / T * 360, b: (p.vals[0] + p.vals[1]) / T * 360 }; };
  const TBC = ['fa', 'fg', 'fo'];
  XG.tacto('torta-desde-barras', {
    guia: [['drag', 'Gira los dos bordes de la torta hasta que cada sector tenga su parte de la vuelta.', DRAG]],
    pie: 'Arrastra los dos bordes de los sectores.', alto: () => 232,
    ini: () => ({ a: 120, b: 240 }),
    asas: () => ['a', 'b'].map(k => ({ k, min: 6, max: 354, paso: 6, limita: v => v.a < v.b, en: v => tbEn(v[k]), de: (x, y) => tbAng(x, y) })),
    ok: (v, p) => { const s = tbSol(p); return casi(v.a, s.a) && casi(v.b, s.b); },
    sol: p => tbSol(p), texto: p => { const s = tbSol(p); return `${p.cats[0]} hasta ${s.a}° y ${p.cats[1]} hasta ${s.b}°`; },
    dib(v, K, p, f) {
      let s = K.t(90, 22, p.titulo, 's tm');
      for (let y = 0; y <= p.ym; y += p.sy) s += K.l(TB.x0, TB.base - y / p.ym * TB.h, 148, TB.base - y / p.ym * TB.h, y ? 'ls' : 'lm') + K.t(TB.x0 - 4, TB.base - y / p.ym * TB.h + 4, y, 's tm', 'end');
      p.vals.forEach((x, i) => { const bx = 56 + i * 34, top = TB.base - x / p.ym * TB.h; s += K.r(bx - 12, top, 24, TB.base - top, TBC[i], 2) + K.t(bx, TB.base + 14, p.cats[i], 's tm'); });
      const ang = [0, v.a, v.b, 360];
      for (let i = 0; i < 3; i++) s += K.sec(TB.cx, TB.cy, TB.r, 90 - ang[i + 1], 90 - ang[i], TBC[i]);
      s += K.l(TB.cx, TB.cy, TB.cx, TB.cy - TB.r, 'lm');
      if (f) {
        const T = suma(p.vals), sol = tbSol(p), sa = [0, sol.a, sol.b, 360];
        p.vals.forEach((x, i) => { const [tx, ty] = tbEn((sa[i] + sa[i + 1]) / 2, TB.r * 0.6); s += K.f(f, K.t(tx, ty + 4, `${r2(x / T * 100)} %`, 's')); });
        s += K.f(f, K.l(TB.cx, TB.cy, ...tbEn(sol.a, TB.r + 8), 'lo d') + K.l(TB.cx, TB.cy, ...tbEn(sol.b, TB.r + 8), 'lo d'));
      }
      return s + p.cats.map((c, i) => K.r(186 + i * 50, 200, 10, 10, TBC[i], 2) + K.t(199 + i * 50, 209, c, 's', 'start')).join('');
    },
    aviso: (v, p) => `Lee cada barra con la escala (las rayas van de ${p.sy} en ${p.sy}), súmalas para el total y piensa qué fracción de la vuelta le toca a cada una.`,
    bien: (v, p) => { const T = suma(p.vals); return `En total son ${T}: ${p.vals.map((x, i) => `${p.cats[i]} ${x} de ${T}`).join(', ')}. Cada fracción del total es la misma fracción de 360°.`; },
    lee: (v, p) => { const T = suma(p.vals); return `$\\tfrac{${p.vals[0]}}{${T}} \\cdot 360^\\circ = ${r2(p.vals[0] / T * 360)}^\\circ$`; },
  });

  // El precio que sube y vuelve: el café subió un porcentaje en enero; ¿cuánto debe bajar en febrero para volver a lo de diciembre?
  // La palanca pone la bajada y la gráfica corre. El error típico: bajar el mismo porcentaje que subió.
  const VP = { X: [84, 166, 248], a: 100, w: 140, ry: 222 };
  const vpY = (p, x) => 196 - (x - p.lo) / (p.hi - p.lo) * 140;
  const vpFin = (v, p) => p.antes * (1 + p.sube / 100) * (1 - v.q / 100);
  XG.ensayo('vuelve-precio', {
    guia: [['drag', 'Mueve la palanca de la bajada de febrero y toca ▶: la gráfica del precio corre.', DRAG]],
    pie: 'Pon la bajada de febrero y lanza la gráfica.', alto: () => 240, ms: 2400, vive: true,
    lanza: () => [314, 110],
    ini: () => ({ q: 0 }),
    asas: p => [{ k: 'q', min: 0, max: p.qmax, paso: p.qpaso, teclaH: true, cara: XG.asa.h, en: v => [enR(VP.a, VP.w, 0, p.qmax, v.q), VP.ry], de: x => deR(VP.a, VP.w, 0, p.qmax, x) }],
    logra: (v, p) => casi(vpFin(v, p), p.antes),
    resultado: (v, p) => { const f = vpFin(v, p); return `Bajando ${v.q} % en febrero, el café cerró en ${mil(f)}: ${casi(f, p.antes) ? 'igual que en diciembre.' : f > p.antes ? 'más caro que en diciembre.' : 'más barato que en diciembre.'}`; },
    sol: p => ({ q: r2(100 - 100 / (1 + p.sube / 100)) }), texto: p => `bajar ${r2(100 - 100 / (1 + p.sube / 100))} %`,
    aviso: (v, p) => `La subida se calculó sobre ${mil(p.antes)}; la bajada se calcula sobre el precio de enero, que es mayor. Quitar el mismo porcentaje quita más pesos.`,
    bien: (v, p) => { const e = p.antes * (1 + p.sube / 100); return `En enero vale ${mil(e)}; para volver hay que quitarle ${mil(e - p.antes)}, que de ${mil(e)} es el ${r2((e - p.antes) / e * 100)} %.`; },
    lee: (v, p) => `$${p.antes} \\cdot ${r2(1 + p.sube / 100)} \\cdot ${r2(1 - v.q / 100)} = ${r2(vpFin(v, p))}$`,
    dib(v, K, p, t, mem) {
      const Y = x => vpY(p, Math.max(p.lo, x)), e = p.antes * (1 + p.sube / 100), fin = vpFin(v, p);
      // La cinta de la bolsa que corre arriba.
      const off = t > 0 ? 0 : ((mem.reloj || 0) * 30) % 170;
      let s = K.r(10, 10, 320, 20, 'fz', 3);
      for (let k = -1; k < 2; k++) s += K.t(20 + k * 170 + off, 25, `CAFÉ ▲ ${p.sube} %  ARROZ ▼ 3 %`, 's tc', 'start');
      s += K.r(0, 8, 10, 24, 'fc sn', 0) + K.r(330, 8, 10, 24, 'fc sn', 0);
      for (let x = p.lo; x <= p.hi; x += p.sy) s += K.l(54, vpY(p, x), 280, vpY(p, x), x === p.lo ? 'lm' : 'ls') + K.t(50, vpY(p, x) + 4, mil(x), 's tm', 'end');
      ['diciembre', 'enero', 'febrero'].forEach((m, i) => { s += K.t(VP.X[i], 210, m, 's tm'); });
      s += K.l(54, Y(p.antes), 280, Y(p.antes), 'lg d') + K.c(VP.X[0], Y(p.antes), 5, 'fG') + K.c(VP.X[1], Y(e), 5, 'fA') + K.l(VP.X[0], Y(p.antes), VP.X[1], Y(e), 'la gr');
      mem.rastros.forEach(r => { s += K.l(VP.X[1], Y(e), VP.X[2], Y(vpFin(r.v, p)), 'lm rastro'); });
      if (t > 0) { const yy = e + (fin - e) * t, xx = VP.X[1] + (VP.X[2] - VP.X[1]) * t; s += K.l(VP.X[1], Y(e), xx, Y(yy), 'la gr') + K.c(xx, Y(yy), 5, 'fF'); }
      if (t >= 1) s += K.r(258, Y(fin) + 8, 62, 20, casi(fin, p.antes) ? 'bien' : 'mal', 4) + K.t(289, Y(fin) + 23, mil(fin), 's');
      return s + riel(K, VP.ry, VP.a, VP.w, 0, p.qmax, p.qpaso, 'baja feb.', `${v.q} %`);
    },
  });

  // El titular contra su gráfica: «si en marzo la línea sube más que en febrero, marzo creció más en porcentaje». Se arrastra el
  // punto de marzo hasta un caso que lo desmienta: sube más suscriptores, pero crece menos en porcentaje.
  const TC = { X: [80, 170, 260], base: 196, h: 130 };
  const tcY = (p, x) => TC.base - x / p.ym * TC.h;
  const tcOk = (v, p) => { const [a, b] = p.vals; return v.m - b > b - a && (v.m - b) / b < (b - a) / a; };
  XG.tacto('titular-contra', {
    guia: [['drag', 'Sube o baja el punto de marzo hasta un valor que desmienta el titular.', DRAG]],
    pie: 'Arrastra el punto de marzo.', alto: () => 222,
    ini: p => ({ m: p.vals[1] }),
    asas: p => [{ k: 'm', min: p.min, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [TC.X[2], tcY(p, v.m)], de: (x, y) => (TC.base - y) / TC.h * p.ym }],
    ok: (v, p) => tcOk(v, p),
    sol: p => { let m = p.vals[1] * 2 - p.vals[0] + p.paso; while (!tcOk({ m }, p) && m < p.ym) m += p.paso; return { m }; },
    texto: p => { const [a, b] = p.vals; return `más de ${2 * b - a} y menos de ${b + b * (b - a) / a}`; },
    vivo: v => `marzo: ${v.m} suscriptores`,
    dib(v, K, p, f) {
      let s = K.r(10, 10, 320, 46, 'fc', 2) + K.r(10, 10, 320, 5, 'fz', 0) + K.t(170, 32, '«Marzo sube más que febrero:', 's') + K.t(170, 49, 'creció más en porcentaje»', 's');
      for (let y = 0; y <= p.ym; y += p.sy) s += K.l(40, tcY(p, y), 300, tcY(p, y), y ? 'ls' : 'lm') + K.t(36, tcY(p, y) + 4, y, 's tm', 'end');
      const pts = [...p.vals, v.m].map((y, i) => [TC.X[i], tcY(p, y)]);
      s += K.pl(pts, 'la gr') + pts.slice(0, 2).map(([x, y]) => K.c(x, y, 5, 'fG')).join('');
      ['enero', 'febrero', 'marzo'].forEach((m, i) => { s += K.t(TC.X[i], 212, m, 's tm'); });
      if (f) {
        const [a, b] = p.vals;
        s += K.f(f, K.t(120, tcY(p, (a + b) / 2) + 18, `+${b - a} (${r2((b - a) / a * 100)} %)`, 's to') + K.t(206, tcY(p, (b + v.m) / 2) - 14, `+${v.m - b} (${r2((v.m - b) / b * 100)} %)`, `s ${tcOk(v, p) ? 'to' : 'tf'}`, 'end'));
      }
      return s;
    },
    aviso: (v, p) => { const [a, b] = p.vals; return v.m - b <= b - a ? `Así marzo no sube más que febrero, que subió ${b - a}. Primero tiene que subir más.` : `Así marzo sí crece más en porcentaje y el titular quedaría bien. El porcentaje de marzo se calcula sobre ${b}, no sobre ${a}.`; },
    bien: (v, p) => { const [a, b] = p.vals; return `Marzo sube ${v.m - b}, más que ${b - a}, pero sobre ${b} es solo el ${r2((v.m - b) / b * 100)} %, menos que el ${r2((b - a) / a * 100)} % de febrero. El titular se cae.`; },
    lee: (v, p) => `$\\tfrac{${v.m} - ${p.vals[1]}}{${p.vals[1]}} = ${r2((v.m - p.vals[1]) / p.vals[1] * 100)}\\,\\%$`,
  });

  // Dos gráficas con escalas distintas: se lee la de un municipio y se sube la barra del otro hasta lo que le toca (unas veces más).
  const DE = { base: 186, h: 136, xa: 90, xb: 250 };
  const deVal = p => p.a * p.veces;
  XG.tacto('dos-escalas', {
    guia: [['drag', 'Sube la barra de la gráfica de la derecha hasta lo que le toca, leyendo bien cada escala.', DRAG]],
    pie: 'Arrastra la barra de la derecha.', alto: () => 222,
    ini: () => ({ b: 0 }),
    asas: p => [{ k: 'b', min: 0, max: p.bm, paso: p.paso, cara: XG.asa.v, en: v => [DE.xb, DE.base - v.b / p.bm * DE.h], de: (x, y) => (DE.base - y) / DE.h * p.bm }],
    ok: (v, p) => casi(v.b, deVal(p)),
    sol: p => ({ b: deVal(p) }), texto: p => `${deVal(p)} mm`,
    dib(v, K, p, f) {
      let s = '';
      [[p.ca, DE.xa, p.am, p.as], [p.cb, DE.xb, p.bm, p.bs]].forEach(([et, x, m, st], i) => {
        const x0 = x - 50;
        s += K.r(x - 82, 12, 156, 204, 'fc', 2) + K.t(x - 4, 30, et, 's tm');
        for (let y = 0; y <= m; y += st) s += K.l(x0, DE.base - y / m * DE.h, x0 + 110, DE.base - y / m * DE.h, y ? 'ls' : 'lm') + K.t(x0 - 4, DE.base - y / m * DE.h + 4, y, 's tm', 'end');
        const val = i ? v.b : p.a, top = DE.base - val / m * DE.h;
        s += K.r(x - 16, top, 32, DE.base - top, i ? 'fg' : 'fa', 2) + K.t(x - 4, DE.base + 18, 'mm de lluvia', 's tm');
        if (f) s += K.f(f, K.t(x, top - 6, val, 's'));
      });
      return s;
    },
    aviso: (v, p) => `Primero lee la barra de ${p.ca}: sus rayas van de ${p.as} en ${p.as}. Después mira que en ${p.cb} cada raya vale ${p.bs}, no lo mismo.`,
    bien: (v, p) => `${p.ca} marca ${p.a} mm; ${p.veces} veces eso son ${deVal(p)} mm, que en la otra escala queda en otro lugar aunque las barras se parezcan.`,
    lee: (v, p) => `$${p.a} \\cdot ${p.veces} = ${deVal(p)}$`,
  });

  // En movimiento (al gimnasio): la rotativa. Se sube la barra nueva hasta su valor y, al soltarla, el rodillo la imprime.
  const PB = { base: 186, h: 140, max: 150, xa: 120, xb: 200 };
  const pbY = x => PB.base - x / PB.max * PB.h;
  XG.suelta('prensa-barra', {
    guia: [['drag', 'Sube la barra nueva hasta su valor y suéltala: la rotativa la imprime.', DRAG]],
    alto: 214, ms: 1800, pie: 'Sube la barra y suéltala.',
    asa: () => ({ min: 0, max: PB.max, paso: 2, ini: 0, cara: XG.asa.v, en: x => [PB.xb, pbY(x)], de: (px, py) => (PB.base - py) / PB.h * PB.max }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.r(10, 10, 320, 196, 'fc', 2) + K.t(290, 34, 'EL VIGÍA', 's tm');
      for (let y = 0; y <= PB.max; y += 30) s += K.l(56, pbY(y), 250, pbY(y), y ? 'ls' : 'lm') + K.t(52, pbY(y) + 4, y, 's tm', 'end');
      if (t.antes) s += K.r(PB.xa - 18, pbY(t.antes[1]), 36, PB.base - pbY(t.antes[1]), 'fa', 2) + K.t(PB.xa, PB.base + 14, t.antes[0], 's tm') + K.t(PB.xa, pbY(t.antes[1]) - 6, t.antes[1], 's');
      if (t.torta) { const [g] = t.torta; s += K.c(PB.xa, 90, 30, 'fc') + K.sec(PB.xa, 90, 30, 90 - g, 90, 'fg') + K.t(PB.xa, 140, `${g}°`, 's tm'); }
      s += K.r(PB.xb - 18, pbY(x), 36, PB.base - pbY(x), 'fg', 2) + K.t(PB.xb, PB.base + 14, t.nuevo, 's tm');
      if (f > 0) {
        const rx = 40 + 260 * Math.min(1, f);
        s += K.r(rx - 8, 18, 16, 176, 'fz', 8);
        if (f >= 1) s += K.r(PB.xb - 26, pbY(x) - 26, 52, 20, casi(x, t.r) ? 'bien' : 'mal', 4) + K.t(PB.xb, pbY(x) - 11, x, 's');
      }
      return s;
    },
    falla: (t, x) => (t.antes ? `Con ${x} el cambio sería de ${r2(x - t.antes[1])}, el ${r2((x - t.antes[1]) / t.antes[1] * 100)} % de ${t.antes[1]}.` : `Con ${x} serían ${r2(x / t.torta[1] * 360)}° de la torta, no ${t.torta[0]}°.`),
    cuenta: t => (t.antes ? `$${t.antes[1]} \\cdot ${r2(t.r / t.antes[1])} = ${t.r}$` : `$\\tfrac{${t.torta[0]}}{360} \\cdot ${t.torta[1]} = ${t.r}$`),
  });

  // ══════════════ icf-ma-datos-2 · Promedio, mediana y moda (el estadio del club juvenil) ══════════════

  // El balancín: los datos son pesas sobre una regla y el promedio es el punto de equilibrio. Un dato extremo cambia; antes de
  // verlo, se predice dónde quedará el equilibrio y dónde la mediana. El error típico: creer que la mediana se mueve igual.
  const BL = { x: u => 20 + u * 10, y: 128 };
  const blDatos = p => p.datos.map((d, i) => (i === p.cambia[0] ? p.cambia[1] : d));
  XG.ensayo('balancin-datos', {
    guia: [['drag', 'Pon el triángulo en el nuevo equilibrio y la bandera en la nueva mediana; toca ▶ y mira.', DRAG]],
    pie: 'Predice el nuevo equilibrio y la nueva mediana, y lanza.', alto: () => 226, ms: 3000,
    lanza: () => [314, 34],
    ini: p => ({ f: media(p.datos), m: mediana(p.datos) }),
    asas: () => [
      { k: 'f', min: 0, max: 30, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [BL.x(v.f), 172], de: x => (x - 20) / 10 },
      { k: 'm', min: 0, max: 30, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [BL.x(v.m), 64], de: x => (x - 20) / 10 },
    ],
    logra: (v, p) => casi(v.f, media(blDatos(p))) && casi(v.m, mediana(blDatos(p))),
    resultado: (v, p) => {
      const M = media(blDatos(p)), lado = v.f < M ? 'derecha' : v.f > M ? 'izquierda' : '';
      return `${lado ? `Sobre tu triángulo el balancín se fue a la ${lado}` : 'El balancín quedó quieto sobre tu triángulo'}; tu bandera ${casi(v.m, mediana(blDatos(p))) ? 'sí' : 'no'} quedó en el dato del centro.`;
    },
    sol: p => ({ f: media(blDatos(p)), m: mediana(blDatos(p)) }),
    texto: p => `equilibrio en ${r2(media(blDatos(p)))} y mediana en ${mediana(blDatos(p))}`,
    aviso: (v, p) => `El dato que cambió suma ${p.cambia[1] - p.datos[p.cambia[0]]} más al total: repártelo entre los ${p.datos.length} datos. Y la mediana solo mira quién queda en el centro de la fila.`,
    bien: (v, p) => { const d = blDatos(p); return `Suman ${suma(d)}: el equilibrio pasa a ${r2(media(d))}. El dato del centro sigue siendo ${mediana(d)}: a la mediana no le importa cuán lejos se fue el extremo.`; },
    lee: (v, p) => { const d = blDatos(p); return `$\\bar{x} = \\tfrac{${suma(d)}}{${d.length}} = ${r2(media(d))}, \\; \\text{Me} = ${mediana(d)}$`; },
    dib(v, K, p, t, mem) {
      const d0 = p.datos, d1 = blDatos(p), i = p.cambia[0], M = media(d1);
      const mov = Math.min(1, t * 2), pos = d0.map((x, k) => (k === i ? x + (d1[k] - x) * (t > 0 ? mov : 0) : x));
      const tilt = t > 0.5 ? Math.max(-9, Math.min(9, (M - v.f) * 1.4)) * Math.min(1, (t - 0.5) * 2) : 0, piv = t > 0.5 ? v.f : media(d0);
      const rot = (x, y) => { const a = tilt * Math.PI / 180, dx = x - BL.x(piv), dy = y - BL.y; return [BL.x(piv) + dx * Math.cos(a) - dy * Math.sin(a), BL.y + dx * Math.sin(a) + dy * Math.cos(a)]; };
      let s = K.t(20, 22, `antes: equilibrio en ${r2(media(d0))}, mediana ${mediana(d0)}`, 's tm', 'start');
      s += K.t(20, 38, `cambia: ${d0[i]} → ${d1[i]}`, 's tf', 'start');
      s += K.l(20, 198, 320, 198, 'lm');
      for (let u = 0; u <= 30; u += 2) s += K.l(BL.x(u), 194, BL.x(u), 202, 'lm') + (u % 6 ? '' : K.t(BL.x(u), 216, u, 's tm'));
      const [a1, a2] = [rot(BL.x(0), BL.y), rot(BL.x(30), BL.y)];
      s += K.l(a1[0], a1[1], a2[0], a2[1], 'la gr');
      pos.forEach((x, k) => { const [cx, cy] = rot(BL.x(x), BL.y - 9); s += K.r(cx - 7, cy - 7, 14, 14, k === i ? 'fF' : 'fA', 3); });
      s += K.p([[BL.x(piv), BL.y + 2], [BL.x(piv) - 9, BL.y + 18], [BL.x(piv) + 9, BL.y + 18]], 'fz');
      mem.rastros.forEach(r => { s += K.c(BL.x(r.v.f), 186, 3, 'fM rastro') + K.c(BL.x(r.v.m), 50, 3, 'fM rastro'); });
      s += K.l(BL.x(v.f), 150, BL.x(v.f), 186, 'lm d') + K.t(BL.x(v.f), 160, 'promedio', 's tm') + K.l(BL.x(v.m), 72, BL.x(v.m), 104, 'lg d') + K.t(BL.x(v.m) + 14, 68, 'mediana', 's tg', 'start');
      if (t >= 0.75) { const Md = mediana(d1); s += K.f((t - 0.75) * 4, K.p([[BL.x(Md), 88], [BL.x(Md) + 12, 93], [BL.x(Md), 98]], 'fG')); }
      return s;
    },
  });

  // Cinco notas que cumplen a la vez el promedio, la mediana y la moda pedidos: los cinco jueces suben sus paletas. La fila de abajo
  // las ordena sola; los resúmenes solo salen al comprobar.
  const CN = { x: i => 60 + i * 54, y0: 186, h: 130 };
  const cnY = (p, x) => CN.y0 - (x - p.lo) / (p.hi - p.lo) * CN.h;
  const cnVals = v => [0, 1, 2, 3, 4].map(i => v[`n${i}`]);
  const cnOk = (v, p) => { const a = cnVals(v), mo = moda(a); return casi(media(a), p.media) && casi(mediana(a), p.mediana) && mo !== null && casi(mo, p.moda); };
  XG.tacto('cinco-notas', {
    guia: [['drag', 'Sube o baja la paleta de cada juez hasta que las cinco notas cumplan las tres condiciones.', DRAG]],
    pie: 'Arrastra la paleta de cada juez.', alto: () => 236,
    ini: p => Object.fromEntries([0, 1, 2, 3, 4].map(i => [`n${i}`, p.lo])),
    asas: p => [0, 1, 2, 3, 4].map(i => ({ k: `n${i}`, min: p.lo, max: p.hi, paso: p.paso, cara: XG.asa.v, en: v => [CN.x(i), cnY(p, v[`n${i}`])], de: (x, y) => p.lo + (CN.y0 - y) / CN.h * (p.hi - p.lo) })),
    ok: (v, p) => cnOk(v, p),
    sol: p => Object.fromEntries(p.ejemplo.map((x, i) => [`n${i}`, x])), texto: p => p.ejemplo.join(', '),
    dib(v, K, p, f) {
      let s = K.t(170, 20, `promedio ${p.media} · mediana ${p.mediana} · moda ${p.moda}`, 's tg');
      for (let x = p.lo; x <= p.hi; x += 1) s += K.l(30, cnY(p, x), 300, cnY(p, x), 'ls') + K.t(26, cnY(p, x) + 4, x, 's tm', 'end');
      [0, 1, 2, 3, 4].forEach(i => { const x = CN.x(i), y = cnY(p, v[`n${i}`]); s += K.l(x, y, x, CN.y0 + 4, 'lm gr') + K.r(x - 16, y - 12, 32, 24, 'fc', 6) + K.t(x, y + 4, v[`n${i}`], 's') + K.t(x, CN.y0 + 18, `juez ${i + 1}`, 's tm'); });
      // La fila ordenada (sin resúmenes).
      const ord = cnVals(v).sort((a, b) => a - b), X = x => 40 + (x - p.lo) / (p.hi - p.lo) * 260;
      s += K.l(40, 226, 300, 226, 'lm');
      const vistos = {};
      ord.forEach(x => { vistos[x] = (vistos[x] || 0) + 1; s += K.c(X(x), 222 - (vistos[x] - 1) * 8, 3.5, 'fA'); });
      if (f) { const a = cnVals(v); s += K.f(f, K.l(30, cnY(p, media(a)), 300, cnY(p, media(a)), 'lo d') + K.t(304, cnY(p, media(a)) + 4, `${r2(media(a))}`, 's to', 'start')); }
      return s;
    },
    aviso: (v, p) => {
      const a = cnVals(v), mo = moda(a);
      if (!casi(mediana(a), p.mediana)) return 'Ordénalas de menor a mayor: la del medio tiene que ser la mediana pedida.';
      if (mo === null || !casi(mo, p.moda)) return 'La moda debe repetirse más que cualquier otra nota, y sin empates.';
      return `Las cinco deben sumar ${r2(p.media * 5)}: así el promedio da lo pedido.`;
    },
    bien: (v, p) => `Suman ${r2(p.media * 5)}, la del centro es ${p.mediana} y la que más se repite es ${p.moda}: las tres condiciones a la vez.`,
    lee: v => `$${cnVals(v).sort((a, b) => a - b).join(',\\ ')}$`,
  });

  // El estadio con dos tribunas: la norte tiene su número de hinchas y su edad promedio; la sur, otra edad promedio. Se elige
  // cuántos llegan a la sur para que la edad promedio de todo el estadio sea la pedida. El error típico: promediar los dos promedios.
  const EP = { a: 84, w: 150, ry: 230 };
  const epEdad = (v, p) => (p.n1 * p.e1 + v.n * p.e2) / (p.n1 + v.n);
  XG.ensayo('estadio-promedio', {
    guia: [['drag', 'Mueve los hinchas de la tribuna sur y toca ▶: entran y el tablero calcula la edad promedio.', DRAG]],
    pie: 'Elige cuántos entran a la tribuna sur y lanza.', alto: () => 246, ms: 2600, vive: true,
    lanza: () => [316, 118],
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [enR(EP.a, EP.w, 0, p.max, v.n), EP.ry], de: x => deR(EP.a, EP.w, 0, p.max, x) }],
    logra: (v, p) => casi(epEdad(v, p), p.meta),
    resultado: (v, p) => `Con ${v.n} hinchas en la sur, la edad promedio del estadio fue ${r2(epEdad(v, p))} años.`,
    sol: p => ({ n: p.n1 * (p.meta - p.e1) / (p.e2 - p.meta) }), texto: p => `${p.n1 * (p.meta - p.e1) / (p.e2 - p.meta)} hinchas`,
    aviso: (v, p) => `Cada hincha de la sur tiene ${p.e2 - p.meta} años de más y cada uno de la norte ${p.meta - p.e1} de menos frente a la meta: los de más tienen que compensar justo a los de menos.`,
    bien: (v, p) => { const n = p.n1 * (p.meta - p.e1) / (p.e2 - p.meta); return `${p.n1} · ${p.meta - p.e1} = ${n} · ${p.e2 - p.meta}: lo que falta abajo lo llenan los de arriba. Con grupos de distinto tamaño, el promedio no queda en la mitad.`; },
    lee: (v, p) => `$\\tfrac{${p.n1} \\cdot ${p.e1} + ${v.n} \\cdot ${p.e2}}{${p.n1} + ${v.n}} = ${r2(epEdad(v, p))}$`,
    dib(v, K, p, t, mem) {
      const ola = k => (t > 0 ? 0 : Math.sin((mem.reloj || 0) * 4 + k) * 3);
      let s = K.r(60, 66, 220, 108, 'fo', 10) + K.l(170, 66, 170, 174, 'lm') + K.c(170, 120, 22, 'fn') + K.r(60, 102, 20, 36, 'fn', 0) + K.r(260, 102, 20, 36, 'fn', 0);
      // Tribunas y banderas.
      s += K.r(60, 24, 220, 36, 'fz', 4) + K.r(60, 180, 220, 36, 'fz', 4);
      [[52, 24], [288, 24], [52, 180], [288, 180]].forEach(([x, y], k) => { s += K.l(x, y, x, y + 26, 'lm') + K.p([[x, y], [x + 12 * (x < 170 ? -1 : 1) + ola(k), y + 5], [x, y + 10]], 'fF'); });
      const nN = Math.round(p.n1 / p.cada), nS = Math.round(v.n / p.cada * (t > 0 ? Math.min(1, t * 1.4) : 0));
      for (let k = 0; k < nN; k++) s += K.c(68 + (k % 21) * 10, 32 + Math.floor(k / 21) * 10, 3.5, 'fc');
      for (let k = 0; k < Math.min(nS, 63); k++) s += K.c(68 + (k % 21) * 10, 188 + Math.floor(k / 21) * 10, 3.5, 'fG');
      s += K.t(8, 80, `norte`, 's tm', 'start') + K.t(8, 94, `${p.n1}`, 's tm', 'start') + K.t(8, 108, `${p.e1} años`, 's tm', 'start') + K.t(8, 160, 'sur', 's tm', 'start') + K.t(8, 174, `${p.e2} años`, 's tm', 'start');
      mem.rastros.forEach((r, k) => { s += K.t(334, 150 + k * 13, `${r.v.n}`, 's tm rastro', 'end'); });
      if (t > 0) s += K.r(124, 106, 92, 28, t >= 1 ? (casi(epEdad(v, p), p.meta) ? 'bien' : 'mal') : 'fc', 6) + K.t(170, 125, `${r2(p.e1 + (epEdad(v, p) - p.e1) * Math.min(1, t))} años`, 's');
      else s += K.t(170, 156, `meta: ${p.meta} años`, 's tg');
      return s + riel(K, EP.ry, EP.a, EP.w, 0, p.max, p.paso, 'en la sur', v.n);
    },
  });

  // El marcador dañado: un partido quedó mal digitado. La liga publicó el promedio y la mediana de verdad. Se arregla moviendo una
  // sola barra: el promedio dice cuánto sobra en total y la mediana decide cuál de las barras es la culpable.
  const MD = { x: i => 50 + i * 38, base: 190, h: 120 };
  const mdY = (p, x) => MD.base - x / p.max * MD.h;
  const mdVals = (v, p) => p.impreso.map((_, i) => v[`g${i}`]);
  const mdOk = (v, p) => { const a = mdVals(v, p); return a.filter((x, i) => x !== p.impreso[i]).length === 1 && casi(media(a), p.media) && casi(mediana(a), p.mediana); };
  XG.tacto('marcador-danado', {
    guia: [['drag', 'Sube o baja la barra del partido mal digitado; solo una está mal.', DRAG]],
    pie: 'Arrastra la barra que está mal.', alto: () => 222,
    ini: p => Object.fromEntries(p.impreso.map((x, i) => [`g${i}`, x])),
    asas: p => p.impreso.map((_, i) => ({ k: `g${i}`, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [MD.x(i), mdY(p, v[`g${i}`])], de: (x, y) => (MD.base - y) / MD.h * p.max })),
    ok: (v, p) => mdOk(v, p),
    sol: p => { const s = Object.fromEntries(p.impreso.map((x, i) => [`g${i}`, x])); s[`g${p.malo}`] = p.bueno; return s; },
    texto: p => `el partido ${p.malo + 1} era ${p.bueno}`,
    dib(v, K, p, f) {
      let s = K.r(184, 8, 146, 40, 'fz', 6) + K.t(257, 24, 'LA LIGA PUBLICÓ', 's tc') + K.t(257, 41, `promedio ${p.media} · mediana ${p.mediana}`, 's tc');
      s += K.t(14, 26, 'goles por partido', 's tm', 'start');
      for (let x = 0; x <= p.max; x += 2) s += K.l(30, mdY(p, x), 314, mdY(p, x), x ? 'ls' : 'lm') + K.t(26, mdY(p, x) + 4, x, 's tm', 'end');
      p.impreso.forEach((x0, i) => {
        const x = MD.x(i), y = v[`g${i}`], cambio = y !== x0;
        s += K.r(x - 13, mdY(p, y), 26, MD.base - mdY(p, y), cambio ? 'fg' : 'fa', 2) + K.t(x, MD.base + 14, `P${i + 1}`, 's tm');
        if (cambio) s += K.l(x - 15, mdY(p, x0), x + 15, mdY(p, x0), 'lm d');
      });
      if (f) { const a = mdVals(v, p); s += K.f(f, K.l(30, mdY(p, media(a)), 314, mdY(p, media(a)), 'lo d') + K.t(318, mdY(p, media(a)) + 4, r2(media(a)), 's to', 'start') + K.t(170, 216, `mediana ${mediana(a)}`, 's to')); }
      return s;
    },
    aviso: (v, p) => {
      const a = mdVals(v, p), n = a.filter((x, i) => x !== p.impreso[i]).length;
      if (n !== 1) return 'Solo un partido quedó mal: deja las demás barras como estaban y cambia una sola.';
      if (!casi(media(a), p.media)) return `Con promedio ${p.media} en ${a.length} partidos, el total tiene que ser ${p.media * a.length}: mira cuánto sobra ahora.`;
      return 'El promedio ya cuadra, pero la mediana no: hay otra barra que, al bajar, deja el dato correcto en el centro.';
    },
    bien: (v, p) => `Con ${p.media} de promedio en ${p.impreso.length} partidos debían ser ${p.media * p.impreso.length} goles: sobraban ${suma(p.impreso) - p.media * p.impreso.length}. Dos barras podían perderlos, pero solo una deja la mediana en ${p.mediana}.`,
    lee: (v, p) => `$${[...mdVals(v, p)].sort((a, b) => a - b).join(',\\ ')}$`,
  });

  // El boletín de la escuela de fútbol: tres notas con peso. Se sube la del partido hasta lo justo y, al lanzar, los tres tubos
  // (anchos como su peso) vacían su nota en el de la nota final.
  const BP = { y0: 190, h: 130, x: [40, 100, 168], w: [36, 36, 48], fx: 262, fw: 50 };
  const bpY = x => BP.y0 - (x - 1) / 4 * BP.h;
  const bpFin = (v, p) => (p.notas[0] * p.pesos[0] + p.notas[1] * p.pesos[1] + v.x * p.pesos[2]) / 100;
  const bpSol = p => r2((p.meta * 100 - p.notas[0] * p.pesos[0] - p.notas[1] * p.pesos[1]) / p.pesos[2]);
  XG.ensayo('boletin-ponderado', {
    guia: [['drag', 'Sube la nota del partido y toca ▶: los tres tubos llenan el de la nota final.', DRAG]],
    pie: 'Ajusta la nota del partido y lanza el boletín.', alto: () => 222, ms: 2400,
    lanza: () => [314, 30],
    ini: () => ({ x: 1 }),
    asas: () => [{ k: 'x', min: 1, max: 5, paso: 0.1, cara: XG.asa.v, en: v => [BP.x[2] + BP.w[2] / 2, bpY(v.x)], de: (x, y) => 1 + (BP.y0 - y) / BP.h * 4 }],
    logra: (v, p) => Math.abs(bpFin(v, p) - p.meta) < 1e-6,
    resultado: (v, p) => `Con ${r2(v.x)} en el partido, la nota final quedó en ${r2(bpFin(v, p))}.`,
    sol: p => ({ x: bpSol(p) }), texto: p => `${bpSol(p)} en el partido`,
    aviso: () => 'No es el promedio simple de las tres: cada nota pesa su porcentaje. Calcula lo que ya aportan las dos primeras y lo que le falta a la meta.',
    bien: (v, p) => { const ya = (p.notas[0] * p.pesos[0] + p.notas[1] * p.pesos[1]) / 100; return `Las dos primeras aportan ${r2(ya)}; faltan ${r2(p.meta - ya)}, y entre ${r2(p.pesos[2] / 100)} eso da ${bpSol(p)} en el partido.`; },
    lee: (v, p) => `$${p.notas[0]} \\cdot ${r2(p.pesos[0] / 100)} + ${p.notas[1]} \\cdot ${r2(p.pesos[1] / 100)} + ${r2(v.x)} \\cdot ${r2(p.pesos[2] / 100)} = ${r2(bpFin(v, p))}$`,
    dib(v, K, p, t, mem) {
      const notas = [p.notas[0], p.notas[1], v.x];
      let s = '';
      for (let x = 1; x <= 5; x++) s += K.l(28, bpY(x), 326, bpY(x), 'ls') + K.t(24, bpY(x) + 4, x, 's tm', 'end');
      p.cats.forEach((c, i) => {
        const x = BP.x[i], w = BP.w[i], lv = 1 + (notas[i] - 1) * (t > 0 ? 1 - 0.3 * Math.min(1, t) : 1);
        s += K.r(x, bpY(5), w, BP.h, 'fc', 3) + K.r(x, bpY(lv), w, BP.y0 - bpY(lv), i === 2 ? 'fg' : 'fa', 3) + K.t(x + w / 2, BP.y0 + 14, c, 's tm') + K.t(x + w / 2, BP.y0 + 28, `${p.pesos[i]} %`, 's tm');
        if (i < 2) s += K.t(x + w / 2, bpY(notas[i]) - 5, notas[i], 's');
        if (t > 0 && t < 1) s += K.c(x + w + 4 + (BP.fx - x - w) * t, bpY(4.6) + 10 * Math.sin(t * 6 + i), 3, 'fA');
      });
      const fin = 1 + (bpFin(v, p) - 1) * Math.min(1, t);
      s += K.r(BP.fx, bpY(5), BP.fw, BP.h, 'fc', 3) + (t > 0 ? K.r(BP.fx, bpY(fin), BP.fw, BP.y0 - bpY(fin), 'fA', 3) : '') + K.t(BP.fx + BP.fw / 2, BP.y0 + 14, 'final', 's tm');
      s += K.l(BP.fx - 6, bpY(p.meta), BP.fx + BP.fw + 6, bpY(p.meta), 'lg gr') + K.t(BP.fx - 8, bpY(p.meta) + 4, `meta ${p.meta}`, 's tg', 'end');
      mem.rastros.forEach(r => { s += K.l(BP.fx, bpY(bpFin(r.v, p)), BP.fx + BP.fw, bpY(bpFin(r.v, p)), 'lm rastro'); });
      if (t >= 1) s += K.r(BP.fx - 2, bpY(fin) - 24, BP.fw + 4, 20, Math.abs(bpFin(v, p) - p.meta) < 1e-6 ? 'bien' : 'mal', 4) + K.t(BP.fx + BP.fw / 2, bpY(fin) - 9, r2(bpFin(v, p)), 's');
      return s;
    },
  });

  // Las tallas del uniforme: un diagrama de puntos (cuántos jugadores por talla) que se arma con condiciones a la vez.
  const TL = { x: i => 70 + i * 50, base: 192, d: 22 };
  const tlDatos = (v, p) => p.tallas.flatMap((t, i) => Array(Math.round(v[`c${i}`])).fill(t));
  XG.tacto('talla-camisetas', {
    guia: [['drag', 'Sube o baja cada columna de puntos (jugadores de esa talla) hasta cumplir todas las condiciones.', DRAG]],
    pie: 'Arrastra la cima de cada columna.', alto: () => 226,
    ini: p => Object.fromEntries(p.tallas.map((_, i) => [`c${i}`, 0])),
    asas: p => p.tallas.map((_, i) => ({ k: `c${i}`, min: 0, max: 5, paso: 1, cara: XG.asa.v, en: v => [TL.x(i), TL.base - v[`c${i}`] * TL.d], de: (x, y) => (TL.base - y) / TL.d })),
    ok: (v, p) => { const d = tlDatos(v, p); return d.length === p.n && moda(d) === p.moda && casi(mediana(d), p.mediana) && casi(media(d), p.media); },
    sol: p => Object.fromEntries(p.sol.map((x, i) => [`c${i}`, x])), texto: p => p.tallas.map((t, i) => `${p.sol[i]} de la ${t}`).join(', '),
    dib(v, K, p, f) {
      let s = K.r(10, 8, 320, 30, 'fz', 6) + K.t(170, 28, `${p.n} jugadores · moda ${p.moda} · mediana ${p.mediana} · promedio ${p.media}`, 's tc');
      s += K.l(40, TL.base + 10, 300, TL.base + 10, 'lm');
      p.tallas.forEach((t, i) => {
        for (let k = 0; k < v[`c${i}`]; k++) s += K.c(TL.x(i), TL.base - k * TL.d, 8, 'fA');
        s += K.t(TL.x(i), TL.base + 26, `talla ${t}`, 's tm');
      });
      s += K.t(330, 64, `${tlDatos(v, p).length}`, 'b', 'end') + K.t(330, 80, 'jugadores', 's tm', 'end');
      if (f) { const d = tlDatos(v, p); s += K.f(f, K.t(170, 56, d.length ? `moda ${moda(d) ?? '—'} · mediana ${mediana(d)} · promedio ${r2(media(d))}` : 'sin jugadores', 's to')); }
      return s;
    },
    aviso: (v, p) => { const d = tlDatos(v, p); return d.length !== p.n ? `Tienen que ser ${p.n} jugadores en total.` : moda(d) !== p.moda ? `La talla ${p.moda} debe tener más jugadores que cualquier otra, sin empate.` : !casi(mediana(d), p.mediana) ? 'Cuenta desde la talla más pequeña: el jugador del centro tiene que caer en la mediana pedida.' : `Las ${p.n} tallas deben sumar ${p.n * p.media} para que el promedio dé ${p.media}.`; },
    bien: (v, p) => `La moda puede quedar lejos del centro: la talla ${p.moda} es la más repetida, aunque la mediana y el promedio sean ${p.mediana}.`,
    lee: (v, p) => `$\\tfrac{${tlDatos(v, p).join(' + ') || 0}}{${p.n}}$`,
  });

  // En movimiento (al gimnasio): la línea de nivel. Se lleva la línea a la altura del promedio y, al soltarla, las barras se
  // emparejan: lo que sobra arriba llena lo que falta abajo.
  const NT = { base: 186, h: 140 };
  XG.suelta('nivel-tribuna', {
    guia: [['drag', 'Lleva la línea a la altura del promedio y suéltala: las barras se emparejan.', DRAG]],
    alto: 214, ms: 2000, pie: 'Lleva la línea de nivel y suéltala.',
    asa: t => ({ min: 0, max: t.max, paso: 0.5, ini: 0, cara: XG.asa.v, en: x => [306, NT.base - x / t.max * NT.h], de: (px, py) => (NT.base - py) / NT.h * t.max }),
    meta: t => media(t.d),
    dib(t, x, K, p, f) {
      const Y = y => NT.base - y / t.max * NT.h, M = media(t.d), n = t.d.length, w = 230 / n;
      let s = K.t(20, 22, t.et, 's tm', 'start');
      for (let y = 0; y <= t.max; y += t.max / 4) s += K.l(34, Y(y), 290, Y(y), y ? 'ls' : 'lm') + K.t(30, Y(y) + 4, r2(y), 's tm', 'end');
      t.d.forEach((d, i) => { const h = d + (M - d) * Math.min(1, f), bx = 44 + i * w; s += K.r(bx, Y(h), w - 8, NT.base - Y(h), 'fa', 2) + (f > 0 ? '' : K.t(bx + (w - 8) / 2, NT.base + 14, d, 's tm')); });
      s += K.l(34, Y(x), 300, Y(x), 'lg gr d');
      if (f >= 1) s += K.r(240, Y(x) - 26, 54, 20, casi(x, M) ? 'bien' : 'mal', 4) + K.t(267, Y(x) - 11, r2(x), 's');
      return s;
    },
    falla: (t, x) => `Con la línea en ${x}, las barras juntarían ${r2(x * t.d.length)}, pero entre todas suman ${suma(t.d)}.`,
    cuenta: t => `$\\tfrac{${t.d.join(' + ')}}{${t.d.length}} = ${r2(media(t.d))}$`,
  });

  // ══════════════ icf-ma-datos-3 · Muestras y conclusiones (la encuestadora del municipio) ══════════════

  // La encuesta del estadio: se hizo solo a la salida del partido. Se repara repartiendo las entrevistas por zonas con la misma
  // mezcla del municipio; al lanzar, la camioneta recorre las zonas y sale la composición de la muestra.
  const EE = { x: [68, 172, 276], base: 190, h: 110, z: [[14, 122], [126, 218], [222, 326]] };
  const eeY = (p, x) => EE.base - x / p.n * EE.h;
  const eeSol = p => Object.fromEntries(p.pct.map((q, i) => [`z${i}`, p.n * q / 100]));
  XG.ensayo('encuesta-estadio', {
    guia: [['drag', 'Sube las entrevistas de cada zona y toca ▶: la camioneta recorre el municipio.', DRAG]],
    pie: 'Reparte las entrevistas por zona y lanza la camioneta.', alto: () => 240, ms: 2800,
    lanza: () => [314, 220],
    ini: p => Object.fromEntries(p.pct.map((_, i) => [`z${i}`, 0])),
    asas: p => p.pct.map((_, i) => ({ k: `z${i}`, min: 0, max: p.n, paso: p.paso, cara: XG.asa.v, en: v => [EE.x[i], eeY(p, v[`z${i}`])], de: (x, y) => (EE.base - y) / EE.h * p.n })),
    logra: (v, p) => p.pct.every((q, i) => casi(v[`z${i}`], p.n * q / 100)),
    resultado: (v, p) => { const T = suma(p.pct.map((_, i) => v[`z${i}`])); return T ? `Tu muestra: ${T} entrevistas, ${p.zonas.map((z, i) => `${z} ${r2(v[`z${i}`] / T * 100)} %`).join(', ')}.` : 'La camioneta volvió sin entrevistas.'; },
    sol: p => eeSol(p), texto: p => p.zonas.map((z, i) => `${z} ${p.n * p.pct[i] / 100}`).join(', '),
    aviso: (v, p) => `Son ${p.n} entrevistas en total y cada zona lleva su parte: el porcentaje de la zona, pero de las ${p.n} entrevistas, no de la población.`,
    bien: (v, p) => `${p.zonas.map((z, i) => `${p.pct[i]} % de ${p.n} = ${p.n * p.pct[i] / 100}`).join('; ')}. La muestra ya se parece al municipio, no solo a quien va al estadio.`,
    lee: (v, p) => `$${p.pct.map((_, i) => v[`z${i}`]).join(' + ')} = ${suma(p.pct.map((_, i) => v[`z${i}`]))}$`,
    dib(v, K, p, t, mem) {
      let s = '';
      EE.z.forEach(([a, b], i) => {
        s += K.r(a, 24, b - a, 176, ['fa', 'fg', 'fo'][i], 10) + K.t((a + b) / 2, 42, p.zonas[i], 's') + K.t((a + b) / 2, 58, `${p.pct[i]} % del pueblo`, 's tm');
        const x = EE.x[i], y = eeY(p, v[`z${i}`]);
        s += K.l(x, EE.base, x, EE.base - EE.h, 'lm') + K.r(x - 9, y, 18, EE.base - y, 'fc', 3) + K.t(x + 16, y + 4, v[`z${i}`], 's', 'start');
        mem.rastros.forEach(r => { s += K.l(x - 12, eeY(p, r.v[`z${i}`]), x + 12, eeY(p, r.v[`z${i}`]), 'lm rastro'); });
      });
      // El estadio de la primera encuesta, tachado.
      s += K.r(24, 168, 26, 16, 'fc', 8) + K.l(20, 164, 54, 188, 'lf') + K.t(37, 196, 'estadio', 's tm');
      const T = suma(p.pct.map((_, i) => v[`z${i}`]));
      s += K.t(14, 224, `entrevistas: ${T} de ${p.n}`, 's tm', 'start');
      if (t > 0) { const k = Math.min(2.99, t * 3), i = Math.floor(k), x = EE.z[i][0] + (EE.z[i][1] - EE.z[i][0]) * (k - i); s += K.r(x - 12, 202, 24, 10, 'fF', 4) + K.c(x - 6, 214, 3, 'fk') + K.c(x + 6, 214, 3, 'fk'); }
      return s;
    },
  });

  // ¿En cada barrio gana la mayoría? Un porcentaje de la muestra prefiere el parque. Se pinta cuántos lo prefieren en cada barrio
  // hasta un caso que desmienta «en cada barrio la mayoría prefiere el parque».
  const MB = { g: [[22, 6], [184, 4]], c: 15, ry: 186, w: 136 };
  const mbOk = (v, p) => v.a + v.b === p.si && (2 * v.a < p.n[0] || 2 * v.b < p.n[1]);
  XG.tacto('mayoria-barrios', {
    guia: [['drag', 'Mueve el pincel de cada barrio para pintar cuántos prefieren el parque.', DRAG]],
    pie: 'Arrastra el pincel bajo cada barrio.', alto: () => 214,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => ['a', 'b'].map((k, i) => ({ k, min: 0, max: p.n[i], paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [MB.g[i][0] + v[k] / p.n[i] * MB.w, MB.ry], de: x => (x - MB.g[i][0]) / MB.w * p.n[i] })),
    ok: (v, p) => mbOk(v, p),
    sol: p => { for (let a = 0; a <= p.n[0]; a += p.paso) if (p.si - a >= 0 && p.si - a <= p.n[1] && mbOk({ a, b: p.si - a }, p)) return { a, b: p.si - a }; return { a: 0, b: 0 }; },
    texto: p => `que en algún barrio menos de la mitad prefiera el parque y que en total sean ${p.si}`,
    vivo: (v, p) => `en total: ${v.a + v.b} de ${p.n[0] + p.n[1]}`,
    dib(v, K, p, f) {
      let s = K.r(10, 8, 320, 30, 'fc', 4) + K.t(170, 28, '«En cada barrio la mayoría quiere el parque»', 's');
      ['a', 'b'].forEach((k, i) => {
        const [x0, filas] = MB.g[i], n = p.n[i], per = n / filas, w = MB.w / per;
        s += K.t(x0 + MB.w / 2, 56, `${p.barrios[i]}: ${n}`, 's tm');
        for (let j = 0; j < n; j++) s += K.c(x0 + (j % per) * w + w / 2, 70 + Math.floor(j / per) * MB.c, 4.5, j < v[k] ? 'fG' : 'fc');
        s += K.l(x0, MB.ry, x0 + MB.w, MB.ry, 'lm gr');
        if (f) s += K.f(f, K.t(x0 + MB.w / 2, 206, `${r2(v[k] / n * 100)} %`, `s ${2 * v[k] < n ? 'tf' : 'to'}`));
      });
      return s;
    },
    aviso: (v, p) => (v.a + v.b !== p.si ? `En total tienen que ser ${p.si} de ${p.n[0] + p.n[1]}: así la muestra completa da el porcentaje del enunciado.` : 'Así en los dos barrios gana el parque. Carga más votos en un barrio para que en el otro queden menos de la mitad.'),
    bien: (v, p) => `En total ${p.si} de ${p.n[0] + p.n[1]}, pero en ${2 * v.a < p.n[0] ? p.barrios[0] : p.barrios[1]} no llega a la mitad. Un porcentaje global no dice lo que pasa en cada grupo.`,
    lee: (v, p) => `$\\tfrac{${v.a}}{${p.n[0]}} = ${r2(v.a / p.n[0] * 100)}\\,\\%, \\; \\tfrac{${v.b}}{${p.n[1]}} = ${r2(v.b / p.n[1] * 100)}\\,\\%$`,
  });

  // El lago de los peces marcados: con la proporción de marcados en la pesca se estima cuántos peces hay. Se pone el tamaño del
  // lago (los peces se redibujan con esa proporción) y la red saca su pesca.
  const LM = { a: 84, w: 150, ry: 222 };
  const lmSol = p => p.marcados * p.pesca / p.conMarca;
  XG.ensayo('lago-marcados', {
    guia: [['drag', 'Mueve la palanca del tamaño del lago y toca ▶: la red saca una pesca.', DRAG]],
    pie: 'Estima cuántos peces hay y lanza la red.', alto: () => 240, ms: 2600, vive: true,
    lanza: () => [314, 196],
    ini: p => ({ N: p.min }),
    asas: p => [{ k: 'N', min: p.min, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [enR(LM.a, LM.w, p.min, p.max, v.N), LM.ry], de: x => deR(LM.a, LM.w, p.min, p.max, x) }],
    logra: (v, p) => casi(v.N, lmSol(p)),
    resultado: (v, p) => `En un lago de ${v.N} con ${p.marcados} marcados, una pesca de ${p.pesca} traería unos ${r2(p.pesca * p.marcados / v.N)} marcados; salieron ${p.conMarca}.`,
    sol: p => ({ N: lmSol(p) }), texto: p => `unos ${lmSol(p)} peces`,
    aviso: (v, p) => `En la pesca, ${p.conMarca} de ${p.pesca} tenían marca. En el lago entero, los ${p.marcados} marcados deben ser esa misma fracción del total.`,
    bien: (v, p) => `${p.conMarca} de ${p.pesca} es la fracción ${r2(p.conMarca / p.pesca)}; si ${p.marcados} son esa fracción del lago, hay ${p.marcados} ÷ ${r2(p.conMarca / p.pesca)} = ${lmSol(p)} peces.`,
    lee: (v, p) => `$\\tfrac{${p.marcados}}{${v.N}} \\overset{?}{=} \\tfrac{${p.conMarca}}{${p.pesca}}$`,
    dib(v, K, p, t, mem) {
      const R = (mem.reloj || 0), n = Math.round(v.N / 10), mk = Math.round(p.marcados / 10);
      let s = `<ellipse class="xf fa" cx="160" cy="108" rx="150" ry="80"/>`;
      for (let k = 0; k < n; k++) {
        const fi = k * 2.399, rad = 0.2 + 0.72 * ((k * 37) % 100) / 100, ang = fi + (t > 0 ? 0 : R * 0.3 * (k % 2 ? 1 : -1));
        const x = 160 + 132 * rad * Math.cos(ang), y = 108 + 64 * rad * Math.sin(ang);
        s += `<ellipse class="xf ${k < mk ? 'fG' : 'fc'}" cx="${K.n(x)}" cy="${K.n(y)}" rx="5" ry="2.6"/>`;
      }
      s += K.t(334, 20, `marcados: ${p.marcados}`, 's tg', 'end') + K.t(334, 36, `pesca: ${p.conMarca} de ${p.pesca}`, 's', 'end');
      mem.rastros.forEach((r, k) => { s += K.t(6, 20 + k * 13, `${r.v.N}`, 's tm rastro', 'start'); });
      if (t > 0) {
        const x = 30 + 250 * Math.min(1, t);
        s += K.l(x, 36, x, 180, 'lm gr') + K.r(x - 30, 36, 30, 144, 'fn d', 4);
        if (t >= 1) { const esp = p.pesca * p.marcados / v.N; s += K.r(104, 90, 112, 36, casi(esp, p.conMarca) ? 'bien' : 'mal', 6) + K.t(160, 106, `${r2(esp)} marcados`, 's') + K.t(160, 120, `esperados en ${p.pesca}`, 's tm'); }
      }
      return s + riel(K, LM.ry, LM.a, LM.w, p.min, p.max, p.paso, 'peces', v.N);
    },
  });

  // El afiche de campaña: con el eje cortado, una diferencia pequeña se ve enorme. Se sube el piso del eje hasta que la barra de
  // una candidata se vea las veces pedidas la del otro; el afiche solo se imprime al comprobar.
  const AP = { base: 190, h: 150 };
  const apY = (p, x) => AP.base - x / p.top * AP.h;
  const apSol = p => (p.k * p.b - p.a) / (p.k - 1);
  XG.tacto('afiche-piso', {
    guia: [['drag', 'Sube el piso del eje en la regla; el afiche se imprime al comprobar.', DRAG]],
    pie: 'Arrastra el piso del eje.', alto: () => 222,
    ini: () => ({ piso: 0 }),
    asas: p => [{ k: 'piso', min: 0, max: p.b - 1, paso: 1, cara: XG.asa.v, en: v => [44, apY(p, v.piso)], de: (x, y) => (AP.base - y) / AP.h * p.top }],
    ok: (v, p) => casi(p.a - v.piso, p.k * (p.b - v.piso)),
    sol: p => ({ piso: apSol(p) }), texto: p => `el eje empieza en ${apSol(p)} %`,
    vivo: v => `el eje empieza en ${v.piso} %`,
    dib(v, K, p, f) {
      // La regla con el piso y los datos reales, a escala desde 0.
      let s = K.t(44, 26, 'regla', 's tm');
      for (let x = 0; x <= p.top; x += 10) s += K.l(38, apY(p, x), 50, apY(p, x), 'lm') + K.t(32, apY(p, x) + 4, x, 's tm', 'end');
      s += K.l(44, AP.base, 44, apY(p, p.top), 'lm') + K.l(34, apY(p, v.piso), 126, apY(p, v.piso), 'lg d');
      s += K.r(68, apY(p, p.a), 18, AP.base - apY(p, p.a), 'fa', 2) + K.r(98, apY(p, p.b), 18, AP.base - apY(p, p.b), 'fc', 2) + K.t(77, AP.base + 14, p.nom[0], 's tm') + K.t(107, AP.base + 14, p.nom[1], 's tm');
      // El afiche.
      s += K.r(150, 14, 180, 198, 'fc', 4) + K.r(150, 14, 180, 22, 'fz', 4) + K.t(240, 30, '¡VOTA BIEN!', 's tc');
      if (!f) return s + K.t(240, 120, 'se imprime', 's tm') + K.t(240, 136, 'al comprobar', 's tm');
      const top = Math.max(p.a, p.b), Y = x => 184 - (x - v.piso) / (top - v.piso) * 124;
      s += K.f(f, K.r(186, Y(p.a), 40, 184 - Y(p.a), 'fA', 2) + K.r(254, Y(p.b), 40, 184 - Y(p.b), 'fM', 2) + K.t(206, Y(p.a) - 6, `${p.a} %`, 's') + K.t(274, Y(p.b) - 6, `${p.b} %`, 's') + K.l(170, 184, 310, 184, 'lm') + K.t(166, 188, v.piso, 's tm', 'end') + K.t(206, 202, p.nom[0], 's tm') + K.t(274, 202, p.nom[1], 's tm'));
      return s;
    },
    aviso: (v, p) => `En el afiche cada barra mide lo que su dato sobresale del piso: ${p.a} − piso y ${p.b} − piso. La primera tiene que ser ${p.k} veces la segunda.`,
    bien: (v, p) => `Desde ${apSol(p)}, ${p.nom[0]} sobresale ${p.a - apSol(p)} y ${p.nom[1]} ${p.b - apSol(p)}: se ve ${p.k} veces más alta, aunque la diferencia real es de ${p.a - p.b} puntos.`,
    lee: (v, p) => `$${p.a} - ${v.piso} = ${p.k} \\cdot (${p.b} - ${v.piso})$`,
  });

  // Juntar dos sondeos: el del centro y el de la vereda tienen tamaños distintos. Se sube el porcentaje de la vereda hasta que,
  // juntos, den lo publicado. Los tubos son anchos como su muestra: el más ancho pesa más.
  const JS = { base: 186, h: 140 };
  const jsY = x => JS.base - x / 100 * JS.h;
  const jsSol = p => (p.total * (p.n1 + p.n2) - p.p1 * p.n1) / p.n2;
  XG.tacto('junta-sondeos', {
    guia: [['drag', 'Sube o baja el nivel del sondeo de la vereda hasta que los dos juntos den lo publicado.', DRAG]],
    pie: 'Arrastra el nivel del tubo de la vereda.', alto: () => 222,
    ini: () => ({ x: 0 }),
    asas: () => [{ k: 'x', min: 0, max: 100, paso: 5, cara: XG.asa.v, en: v => [184, jsY(v.x)], de: (x, y) => (JS.base - y) / JS.h * 100 }],
    ok: (v, p) => casi(v.x, jsSol(p)),
    sol: p => ({ x: jsSol(p) }), texto: p => `${jsSol(p)} % en la vereda`,
    dib(v, K, p, f) {
      let s = K.t(14, 24, '% que dice sí', 's tm', 'start');
      for (let x = 0; x <= 100; x += 20) s += K.l(34, jsY(x), 320, jsY(x), x ? 'ls' : 'lm') + K.t(30, jsY(x) + 4, `${x}`, 's tm', 'end');
      const tubo = (x, w, lv, cls, et) => K.r(x, jsY(100), w, JS.h, 'fc', 4) + K.r(x, jsY(lv), w, JS.base - jsY(lv), cls, 4) + K.t(x + w / 2, JS.base + 16, et, 's tm');
      s += tubo(50, p.n1 / 2, p.p1, 'fa', `${p.lugares[0]} (${p.n1})`) + K.t(50 + p.n1 / 4, jsY(p.p1) - 6, `${p.p1} %`, 's');
      s += tubo(184 - p.n2 / 4, p.n2 / 2, v.x, 'fg', `${p.lugares[1]} (${p.n2})`);
      s += K.r(254, jsY(100), 56, JS.h, 'fc', 4) + K.l(248, jsY(p.total), 316, jsY(p.total), 'lg gr') + K.t(282, jsY(p.total) - 6, `${p.total} %`, 's tg') + K.t(282, JS.base + 16, 'publicado', 's tm');
      if (f) { const j = (p.p1 * p.n1 + v.x * p.n2) / (p.n1 + p.n2); s += K.f(f, K.r(254, jsY(j), 56, JS.base - jsY(j), 'fo', 4) + K.t(282, jsY(j) + 16, `${r2(j)} %`, 's')); }
      return s;
    },
    aviso: (v, p) => `No es el punto medio entre ${p.p1} % y lo de la vereda: el centro tiene ${p.n1} encuestados y la vereda ${p.n2}. Cuenta personas: ${p.total} % de ${p.n1 + p.n2} dicen sí.`,
    bien: (v, p) => `${p.total} % de ${p.n1 + p.n2} son ${p.total * (p.n1 + p.n2) / 100}; el centro aporta ${p.p1 * p.n1 / 100}; quedan ${(p.total * (p.n1 + p.n2) - p.p1 * p.n1) / 100} de ${p.n2}: el ${jsSol(p)} %.`,
    lee: (v, p) => `$\\tfrac{${p.p1 * p.n1 / 100} + ${r2(v.x * p.n2 / 100)}}{${p.n1 + p.n2}} = ${r2((p.p1 * p.n1 + v.x * p.n2) / (p.n1 + p.n2))}\\,\\%$`,
  });

  // Más, pero menos: el colegio con más estudiantes que reciclan no es por fuerza el de mayor porcentaje. Se arma el colegio B
  // (su tamaño y cuántos reciclan) hasta un caso que lo demuestre.
  const MP = { base: 192, h: 140, max: 200 };
  const mpY = x => MP.base - x / MP.max * MP.h;
  const mpOk = (v, p) => v.R > p.a[0] && v.R * p.a[1] < p.a[0] * v.T;
  XG.tacto('mas-pero-menos', {
    guia: [['drag', 'Arrastra el tamaño del colegio B (asa derecha) y cuántos reciclan (asa izquierda).', DRAG]],
    pie: 'Arrastra las dos asas del colegio B.', alto: () => 222,
    ini: () => ({ T: 20, R: 0 }),
    asas: () => [
      { k: 'T', min: 20, max: MP.max, paso: 20, limita: v => v.R <= v.T, cara: XG.asa.v, en: v => [268, mpY(v.T)], de: (x, y) => (MP.base - y) / MP.h * MP.max },
      { k: 'R', min: 0, max: MP.max, paso: 5, limita: v => v.R <= v.T, cara: XG.asa.v, en: v => [206, mpY(v.R)], de: (x, y) => (MP.base - y) / MP.h * MP.max },
    ],
    ok: (v, p) => mpOk(v, p),
    sol: p => { for (let T = 20; T <= MP.max; T += 20) for (let R = 0; R <= T; R += 5) if (mpOk({ T, R }, p)) return { T, R }; return { T: 20, R: 0 }; },
    texto: p => `más de ${p.a[0]} que reciclan y menos del ${r2(p.a[0] / p.a[1] * 100)} %`,
    vivo: v => `B: ${v.R} de ${v.T} reciclan`,
    dib(v, K, p, f) {
      let s = K.r(10, 8, 320, 30, 'fc', 4) + K.t(170, 28, '«Donde más reciclan, mayor porcentaje»', 's');
      for (let x = 0; x <= MP.max; x += 50) s += K.l(34, mpY(x), 300, mpY(x), x ? 'ls' : 'lm') + K.t(30, mpY(x) + 4, x, 's tm', 'end');
      const edif = (x, T, R, et) => K.r(x, mpY(T), 50, MP.base - mpY(T), 'fc', 2) + K.r(x, mpY(R), 50, MP.base - mpY(R), 'fo', 2) + K.t(x + 25, MP.base + 16, et, 's tm');
      s += edif(80, p.a[1], p.a[0], 'colegio A') + K.t(105, mpY(p.a[1]) - 6, `${p.a[0]} de ${p.a[1]}`, 's') + edif(212, v.T, v.R, 'colegio B');
      if (f) s += K.f(f, K.t(105, mpY(p.a[1]) - 22, `${r2(p.a[0] / p.a[1] * 100)} %`, 's to') + K.t(237, Math.max(52, mpY(v.T) - 8), `${r2(v.R / v.T * 100)} %`, `s ${mpOk(v, p) ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => (v.R <= p.a[0] ? `Primero B necesita más estudiantes que reciclan que A: más de ${p.a[0]}.` : 'Así B también gana en porcentaje. Haz el colegio B más grande sin que reciclen tantos.'),
    bien: (v, p) => `B tiene ${v.R} que reciclan, más que los ${p.a[0]} de A, pero sobre ${v.T} es el ${r2(v.R / v.T * 100)} %: contar y comparar proporciones no es lo mismo.`,
    lee: (v, p) => `$\\tfrac{${v.R}}{${v.T}} = ${r2(v.R / v.T * 100)}\\,\\% \\;\\text{y}\\; \\tfrac{${p.a[0]}}{${p.a[1]}} = ${r2(p.a[0] / p.a[1] * 100)}\\,\\%$`,
  });

  // En movimiento (al gimnasio): de la muestra a la ciudad. Se lleva el contador hasta la estimación y, al soltarlo, la ciudad se
  // ilumina en esa proporción.
  const EC = { x0: 30, w: 270, y: 168 };
  XG.suelta('estima-ciudad', {
    guia: [['drag', 'Lleva el contador hasta tu estimación para toda la ciudad y suéltalo.', DRAG]],
    alto: 214, ms: 1900, pie: 'Lleva el contador y suéltalo.',
    asa: t => ({ min: 0, max: t.pob / 1000, paso: 0.5, ini: 0, cara: XG.asa.h, en: x => [EC.x0 + x / (t.pob / 1000) * EC.w, EC.y], de: px => (px - EC.x0) / EC.w * t.pob / 1000 }),
    meta: t => t.pob * t.si / t.n / 1000,
    dib(t, x, K, p, f) {
      const M = t.pob / 1000, ed = 12;
      let s = K.t(20, 22, `muestra al azar: ${t.si} de ${t.n}`, 's tg', 'start');
      for (let i = 0; i < ed; i++) {
        const h = 40 + ((i * 53) % 70), bx = EC.x0 + i * (EC.w / ed), luz = f > 0 && i < Math.round(ed * (x / M) * Math.min(1, f));
        s += K.r(bx + 2, 140 - h, EC.w / ed - 4, h, luz ? 'fG' : 'fz', 2);
      }
      s += K.l(EC.x0, EC.y, EC.x0 + EC.w, EC.y, 'lm gr');
      for (let k = 0; k <= 4; k++) s += K.l(EC.x0 + k * EC.w / 4, EC.y + 6, EC.x0 + k * EC.w / 4, EC.y + 12, 'lm') + K.t(EC.x0 + k * EC.w / 4, EC.y + 26, mil(t.pob * k / 4), 's tm');
      if (f >= 1) { const cx = Math.max(40, Math.min(300, EC.x0 + x / M * EC.w)); s += K.r(cx - 34, 144, 68, 18, casi(x, t.pob * t.si / t.n / 1000) ? 'bien' : 'mal', 4) + K.t(cx, 158, mil(x * 1000), 's'); }
      return s;
    },
    falla: (t, x) => `${mil(x * 1000)} de ${mil(t.pob)} es el ${r2(x * 1000 / t.pob * 100)} %, y en la muestra fue el ${r2(t.si / t.n * 100)} %.`,
    cuenta: t => `$\\tfrac{${t.si}}{${t.n}} \\cdot ${t.pob} = ${t.pob * t.si / t.n}$`,
  });

  return { r2, casi, mil, media, mediana, moda };
})();
;
//#archivo js/games/ma-azar.js
// Preicfes · Matemáticas · mundo icf-ma-azar: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Cuatro ambientes: la heladería de la feria (sumar o multiplicar), la carpa de premios (orden o no), la ruleta nocturna
// (probabilidad simple) y la libreta de doble entrada (tablas y eventos que dependen). Nada dice la respuesta mientras se
// arma: los números que la delatan salen al comprobar o al correr la escena con lo que armó el estudiante.
const MAZAR = (() => {
  const R = Math.round;
  const fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  const C = (n, k) => (k < 0 || k > n ? 0 : fact(n) / (fact(k) * fact(n - k)));
  const P = (n, k) => (k < 0 || k > n ? 0 : fact(n) / fact(n - k));
  // Busca en una rejilla de valores enteros la primera combinación que cumple.
  const busca = (rangos, ok) => {
    const ks = Object.keys(rangos);
    const va = (i, v) => {
      if (i === ks.length) return ok(v) ? v : null;
      const [a, b] = rangos[ks[i]];
      for (let x = a; x <= b; x++) { const r = va(i + 1, { ...v, [ks[i]]: x }); if (r) return r; }
      return null;
    };
    return va(0, {});
  };
  // Palanca del tablero (como el taxímetro): se arrastra a lo largo de un riel.
  const lev = (k, y, x0, w, min, max, paso = 1) => ({ k, min, max, paso, teclaH: true, cara: XG.asa.h,
    en: v => [x0 + (v[k] - min) / (max - min) * w, y], de: x => min + (x - x0) / w * (max - min) });
  const riel = (K, y, x0, w, min, max, paso, et, val) => {
    let s = K.t(12, y + 4, et, 's tm', 'start') + K.l(x0, y, x0 + w, y, 'lm gr');
    for (let q = min; q <= max + 1e-9; q += paso) s += K.l(x0 + (q - min) / (max - min) * w, y - 3, x0 + (q - min) / (max - min) * w, y + 3, 'lm');
    return s + K.t(x0 + w + 10, y + 4, val, 's ta', 'start');
  };
  const ticket = (K, x, y, w, l1, l2) => K.r(x, y, w, l2 ? 40 : 24, 'fg', 6) + K.t(x + w / 2, y + 16, l1, 's tg') + (l2 ? K.t(x + w / 2, y + 32, l2, 's tg') : '');
  const caja = (K, x, y, w, txt, bien) => K.r(x, y, w, 22, bien ? 'bien' : 'mal', 5) + K.t(x + w / 2, y + 15, txt, 's');
  const fr = (a, b) => `${a}/${b}`;
  const rastros = (K, mem, x, y, f, a = 'end') => (mem.rastros.length ? K.t(x, y, mem.rastros.map(r => f(r.v)).join('   '), 's tm rastro', a) : '');

  // ══════════════════════════ Lección 1 · la heladería de la feria: ¿se suma o se multiplica? ══════════════════════════

  // 1 · Ensayo: se arma la vitrina (sabores y toppings) y la máquina enumera las copas; deben salir las copas pedidas y,
  // a la vez, los pedidos de una sola cosa. El error de sumar cuando se multiplica sale en la misma corrida.
  const vitrina = p => v => v.a * v.b === p.copas && v.a + v.b === p.sueltos && v.b > v.a;
  XG.ensayo('heladeria-copas', {
    guia: [['drag', 'Mueve las palancas de sabores y toppings y toca ▶: la máquina arma todas las copas posibles.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la vitrina con las dos palancas y pon a correr la máquina.', alto: () => 252, ms: 2400, vive: true,
    lanza: () => [314, 222],
    ini: () => ({ a: 1, b: 1 }),
    asas: () => [lev('a', 208, 92, 150, 1, 9), lev('b', 236, 92, 150, 1, 9)],
    logra: (v, p) => vitrina(p)(v),
    resultado: v => `Tu vitrina dio ${v.a * v.b} copas de sabor y topping, y ${v.a + v.b} pedidos de una sola cosa.`,
    sol: p => busca({ a: [1, 9], b: [1, 9] }, vitrina(p)),
    texto: p => { const s = busca({ a: [1, 9], b: [1, 9] }, vitrina(p)); return `${s.a} sabores y ${s.b} toppings`; },
    aviso: (v, p) => `Una copa es un sabor y además un topping: se multiplica. Un pedido suelto es una cosa o la otra: se suma. Busca dos números que den ${p.copas} al multiplicarlos y ${p.sueltos} al sumarlos.`,
    bien: v => `${v.a} · ${v.b} = ${v.a * v.b} copas (sabor y topping) y ${v.a} + ${v.b} = ${v.a + v.b} pedidos de una sola cosa.`,
    lee: v => `$${v.a} \\cdot ${v.b} = ${v.a * v.b} \\qquad ${v.a} + ${v.b} = ${v.a + v.b}$`,
    dib(v, K, p, t, mem) {
      const a = R(v.a), b = R(v.b), n = a * b, hechas = t > 0 ? Math.floor(t * n + 1e-9) : 0, bob = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2.4) * 1.5;
      let s = '';
      for (let i = 0; i < 10; i++) s += K.r(i * 34, 0, 34, 10, i % 2 ? 'fc' : 'ff', 0);
      s += K.t(12, 32, 'sabores', 's tm', 'start') + K.t(12, 74, 'toppings', 's tm', 'start');
      for (let i = 0; i < a; i++) s += K.c(82 + i * 16, 28 + (i % 2 ? bob : -bob), 6.5, 'fA');
      for (let j = 0; j < b; j++) s += K.r(66, 66 + j * 13, 9, 9, 'ff', 2);
      if (t > 0) for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) {
        const k = j * a + i;
        s += K.p([[76 + i * 16, 66 + j * 13], [88 + i * 16, 66 + j * 13], [85 + i * 16, 76 + j * 13], [79 + i * 16, 76 + j * 13]], k < hechas ? 'fA' : 'fc');
      }
      s += ticket(K, 232, 20, 98, `pedido: ${p.copas} copas`, `y ${p.sueltos} sueltos`);
      if (t > 0) s += K.t(281, 82, `copas: ${hechas}`, 's ta');
      if (t >= 1) s += caja(K, 232, 92, 98, `${n} copas`, n === p.copas) + caja(K, 232, 120, 98, `${a + b} sueltos`, a + b === p.sueltos);
      s += rastros(K, mem, 330, 168, r => `${R(r.a)}·${R(r.b)}`);
      return s + riel(K, 208, 92, 150, 1, 9, 1, 'sabores', a) + riel(K, 236, 92, 150, 1, 9, 1, 'toppings', b);
    },
  });

  // 2 · Puentes y lanchas: tramos que se recorren seguidos (se multiplican) y la ruta aparte (se suma), dos condiciones a la vez.
  const viaB = (v, p) => p.ab * R(v.x);
  const puentes = p => v => p.ab * v.x + v.y === p.total && p.ab * v.x === p.veces * v.y;
  XG.tacto('puentes-ruta', {
    guia: [['drag', 'Sube o baja el asa del río para poner puentes y corre la de abajo para poner lanchas.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 1, y: 1 }), alto: () => 222, pie: 'Arrastra los puentes del río y las lanchas de abajo.',
    asas: () => [{ k: 'x', min: 1, max: 8, paso: 1, cara: XG.asa.v, en: v => [240, 150 - v.x * 14], de: (x, y) => (150 - y) / 14 },
      { k: 'y', min: 1, max: 8, paso: 1, cara: XG.asa.h, en: v => [60 + v.y * 22, 206], de: x => (x - 60) / 22 }],
    ok: (v, p) => puentes(p)(v),
    sol: p => busca({ x: [1, 8], y: [1, 8] }, puentes(p)),
    texto: p => { const s = busca({ x: [1, 8], y: [1, 8] }, puentes(p)); return `${s.x} puentes y ${s.y} lanchas`; },
    vivo: v => `${R(v.x)} puentes · ${R(v.y)} lanchas`,
    dib(v, K, p, f) {
      const x = R(v.x), y = R(v.y);
      let s = K.r(226, 8, 28, 210, 'fa', 6);
      for (let i = 0; i < p.ab; i++) { const o = (i - (p.ab - 1) / 2) * 9; s += K.pl([[40, 110], [96 + o, 70 + o], [170, 44]], 'lm'); }
      for (let i = 0; i < x; i++) { const o = (i - (x - 1) / 2) * 8; s += K.pl([[170, 44], [236, 62 + o], [300, 110]], 'la gr'); }
      for (let j = 0; j < y; j++) s += K.pl([[40, 110], [80, 150 + j * 6], [262, 150 + j * 6], [300, 110]], 'lg d');
      [[40, 110, 'A'], [170, 44, 'B'], [300, 110, 'C']].forEach(([cx, cy, n]) => { s += K.c(cx, cy, 13, 'fz') + K.t(cx, cy + 5, n, 'b'); });
      s += K.t(40, 140, 'feria', 's tm') + K.t(300, 140, 'parqueo', 's tm') + K.t(240, 196, 'río', 's tm');
      return s + K.f(f, K.r(8, 4, 150, 50, 'fc', 6) + K.t(83, 22, `por B: ${p.ab} · ${x} = ${p.ab * x}`, 's ta') + K.t(83, 42, `directo: ${y}`, 's tg'));
    },
    aviso: (v, p) => `Por B hay ${p.ab} · ${R(v.x)} = ${viaB(v, p)} rutas y directo ${R(v.y)}: en total ${viaB(v, p) + R(v.y)}. Por B debe haber ${p.veces} veces lo de directo.`,
    bien: (v, p) => `Tramos seguidos se multiplican: ${p.ab} · ${v.x} = ${viaB(v, p)}. Ir por B o directo se suma: ${viaB(v, p)} + ${v.y} = ${p.total}.`,
    lee: (v, p) => `$${p.ab} \\cdot ${v.x} + ${v.y} = ${viaB(v, p) + v.y}$`,
  });

  // 3 · Los carnés de la feria: se corre un círculo sobre el otro hasta que el cruce cuente bien a toda la gente.
  const cxB = x => 250 - x * 5.2;
  XG.tacto('carnet-feria', {
    guia: [['drag', 'Corre el círculo de la derecha sobre el otro: lo que queda adentro de los dos es el cruce.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 0 }), alto: () => 222, pie: 'Arrastra el círculo de la derecha.',
    asas: p => [{ k: 'x', min: 0, max: p.b, paso: 1, cara: XG.asa.h, en: v => [cxB(v.x), 190], de: x => (250 - x) / 5.2 }],
    ok: (v, p) => p.a + p.b - v.x + p.nin === p.tot, sol: p => ({ x: p.a + p.b + p.nin - p.tot }), texto: p => `${p.a + p.b + p.nin - p.tot} compraron las dos cosas`,
    dib(v, K, p, f) {
      const x = R(v.x), c = cxB(v.x);
      let s = K.c(110, 108, 72, 'fa') + K.c(c, 108, 66, 'fg');
      s += K.t(110, 26, p.ea, 's ta') + K.t(Math.min(c, 290), 32, p.eb, 's tg') + K.t(330, 214, `ninguno: ${p.nin}`, 's tm', 'end');
      const der = Math.min(182, c + 66), izq = Math.max(c - 66, 38);
      s += K.t((38 + Math.min(izq, 182)) / 2, 114, p.a - x, 'b') + K.t((Math.max(der, 182) + c + 66) / 2, 114, p.b - x, 'b');
      if (x > 0) s += K.t((izq + der) / 2, 114, x, 'b tf');
      return s + K.f(f, K.t(150, 214, `${p.a - x} + ${x} + ${p.b - x} + ${p.nin} = ${p.a + p.b - x + p.nin}`, 's ta'));
    },
    aviso: (v, p) => `Así quedan ${p.a - R(v.x)} + ${R(v.x)} + ${p.b - R(v.x)} + ${p.nin} = ${p.a + p.b - R(v.x) + p.nin} personas, y en la feria hubo ${p.tot}.`,
    bien: (v, p) => `${p.a} + ${p.b} cuenta dos veces a los del cruce: ${p.a + p.b} + ${p.nin} − ${p.tot} = ${v.x} compraron las dos cosas.`,
    lee: (v, p) => `$${p.a} + ${p.b} - ${v.x} + ${p.nin} = ${p.tot}$`,
  });

  // 4 · Ensayo: el panel de luces. Se escoge cuántos interruptores y la máquina recorre todos los diseños: cada interruptor
  // duplica. Se logra con el menor número que alcanza lo pedido.
  const dis = n => 2 ** R(n);
  const minLuces = p => { let n = 1; while (dis(n) < p.min) n++; return n; };
  XG.ensayo('panel-patrones', {
    guia: [['drag', 'Corre la palanca para poner interruptores y toca ▶: el panel muestra todos sus diseños.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge cuántos interruptores tiene el panel y ponlo a correr.', alto: () => 228, ms: 2600,
    lanza: () => [314, 206],
    ini: () => ({ n: 1 }),
    asas: () => [lev('n', 206, 70, 180, 1, 10)],
    logra: (v, p) => dis(v.n) >= p.min && dis(v.n - 1) < p.min,
    resultado: (v, p) => `Con ${v.n} interruptores salieron ${dis(v.n)} diseños. ${dis(v.n) < p.min ? 'No alcanzan.' : dis(v.n - 1) >= p.min ? 'Alcanzan, pero sobra al menos un interruptor.' : 'Justo.'}`,
    sol: p => ({ n: minLuces(p) }),
    texto: p => `${minLuces(p)} interruptores`,
    aviso: (v, p) => `Con 1 interruptor hay 2 diseños y cada interruptor nuevo duplica los que había. Busca el primero que llegue a ${p.min}.`,
    bien: (v, p) => `${v.n - 1} interruptores dan ${dis(v.n - 1)}, que no alcanzan; ${v.n} dan ${dis(v.n)}, que sí llegan a ${p.min}.`,
    lee: v => `$2^{${v.n}} = ${dis(v.n)}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), tot = 2 ** n, k = t > 0 ? Math.min(tot - 1, Math.floor(t * tot)) : 0, w = 28, x0 = 170 - n * w / 2;
      let s = K.r(12, 14, 316, 96, 'fc', 10);
      for (let i = 0; i < n; i++) {
        const on = t > 0 && ((k >> (n - 1 - i)) & 1), x = x0 + i * w + 5;
        s += K.r(x, 30, 18, 40, 'fz', 5) + K.c(x + 9, on ? 40 : 60, 7, on ? 'fG' : 'fM') + K.c(x + 9, 88, 5, on ? 'fG' : 'fc');
      }
      s += ticket(K, 20, 124, 150, `pedido: al menos ${p.min}`, 'con los menos posibles');
      if (t > 0) s += K.t(250, 140, `diseño ${k + 1}`, 'b ta');
      if (t >= 1) s += caja(K, 194, 150, 112, `${tot} diseños`, tot >= p.min && tot / 2 < p.min);
      s += rastros(K, mem, 330, 186, r => `${R(r.n)}→${dis(r.n)}`);
      return s + riel(K, 206, 70, 180, 1, 10, 1, 'luces', n);
    },
  });

  // 5 · La carta de sándwiches con dos combinaciones prohibidas: se alarga la carta de rellenos.
  XG.tacto('menu-veto', {
    guia: [['drag', 'Corre el borde derecho de la carta para poner más o menos rellenos.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ r: 2 }), alto: () => 210, pie: 'Arrastra el borde de la carta de rellenos.',
    asas: () => [{ k: 'r', min: 2, max: 10, paso: 1, cara: XG.asa.h, en: v => [84 + v.r * 24, 186], de: x => (x - 84) / 24 }],
    ok: (v, p) => p.panes * v.r - p.veta === p.total, sol: p => ({ r: (p.total + p.veta) / p.panes }), texto: p => `${(p.total + p.veta) / p.panes} rellenos`,
    dib(v, K, p, f) {
      const r = R(v.r), panes = ['integral', 'blanco', 'maíz'];
      let s = '';
      for (let j = 0; j < r; j++) s += K.t(96 + j * 24, 26, j + 1, 's tm');
      panes.forEach((nm, i) => {
        s += K.t(80, 56 + i * 44, nm, 's', 'end');
        for (let j = 0; j < r; j++) {
          const vet = i === 0 && j < p.veta, x = 85 + j * 24, y = 36 + i * 44;
          s += K.r(x, y, 22, 34, vet ? 'fc' : 'fa', 5);
          if (vet) s += K.l(x + 4, y + 4, x + 18, y + 30, 'lf') + K.l(x + 18, y + 4, x + 4, y + 30, 'lf');
        }
      });
      s += K.l(84 + r * 24, 30, 84 + r * 24, 172, 'lm d');
      return s + K.f(f, K.t(200, 206, `${p.panes} · ${r} − ${p.veta} = ${p.panes * r - p.veta}`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.r)} rellenos hay ${p.panes} · ${R(v.r)} = ${p.panes * R(v.r)} parejas, menos las ${p.veta} prohibidas: ${p.panes * R(v.r) - p.veta}.`,
    bien: (v, p) => `Cada pan va con cada relleno: ${p.panes} · ${v.r} = ${p.panes * v.r}; sin las ${p.veta} prohibidas quedan ${p.total}.`,
    lee: (v, p) => `$${p.panes} \\cdot ${v.r} - ${p.veta} = ${p.total}$`,
  });

  // 6 · El código de la taquilla: dos letras distintas y un dígito. Se arma cuántas letras hay en la rueda.
  const letras = p => busca({ k: [2, 10] }, v => v.k * (v.k - 1) * 10 === p.total);
  XG.tacto('codigo-casillas', {
    guia: [['drag', 'Sube o baja la pila de letras: la segunda casilla tiene las mismas menos la que ya se usó.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ k: 2 }), alto: () => 214, pie: 'Arrastra la pila de letras.',
    asas: () => [{ k: 'k', min: 2, max: 10, paso: 1, cara: XG.asa.v, en: v => [96, 186 - v.k * 15], de: (x, y) => (186 - y) / 15 }],
    ok: (v, p) => v.k * (v.k - 1) * 10 === p.total, sol: p => letras(p), texto: p => `${letras(p).k} letras`,
    dib(v, K, p, f) {
      const k = R(v.k), L = 'ABCDEFGHIJ';
      let s = K.t(60, 206, '1.ª letra', 's tm') + K.t(150, 206, '2.ª letra', 's tm') + K.t(250, 206, 'dígito', 's tm');
      for (let i = 0; i < k; i++) {
        s += K.r(42, 178 - i * 15, 36, 13, 'fa', 3) + K.t(60, 189 - i * 15, L[i], 's');
        s += K.r(132, 178 - i * 15, 36, 13, i === 0 ? 'fc' : 'fa', 3) + K.t(150, 189 - i * 15, L[i], 's' + (i === 0 ? ' tm' : ''));
      }
      s += K.l(134, 190, 166, 178, 'lf');
      for (let d = 0; d < 10; d++) s += K.r(232, 178 - d * 15, 36, 13, 'fg', 3) + K.t(250, 189 - d * 15, d, 's');
      return s + K.f(f, K.t(170, 18, `${k} · ${k - 1} · 10 = ${k * (k - 1) * 10}`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.k)} letras salen ${R(v.k)} · ${R(v.k) - 1} · 10 = ${R(v.k) * (R(v.k) - 1) * 10} códigos, y deben ser ${p.total}.`,
    bien: (v, p) => `La segunda letra no puede repetir la primera: ${v.k} · ${v.k - 1} · 10 = ${p.total} códigos.`,
    lee: v => `$${v.k} \\cdot ${v.k - 1} \\cdot 10 = ${v.k * (v.k - 1) * 10}$`,
  });

  // 7 · En movimiento: se apilan copas hasta el número que responde y, al soltar, se sirven una por una.
  XG.suelta('torre-copas', {
    guia: [['drag', 'Sube la torre de copas hasta el número que responde y suelta: se sirven una por una.', { tile: '●', slot: 'ahí' }]],
    alto: 232, ms: 1600, pie: 'Apila las copas y suelta.',
    asa: () => ({ min: 0, max: 30, paso: 1, ini: 0, cara: XG.asa.v, en: x => [150, 214 - x * 6], de: (px, py) => (214 - py) / 6 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const n = R(x), llenas = f > 0 ? Math.floor(f * n + 1e-9) : 0;
      let s = K.r(60, 216, 220, 8, 'fz', 3);
      for (let q = 0; q <= 30; q += 5) s += K.l(104, 214 - q * 6, 112, 214 - q * 6, 'lm') + K.t(98, 218 - q * 6, q, 's tm', 'end');
      for (let i = 0; i < n; i++) { const y = 214 - (i + 1) * 6; s += K.p([[132, y], [168, y], [164, y + 6], [136, y + 6]], i < llenas ? 'fA' : 'fc'); }
      if (f >= 1) s += K.t(200, 214 - n * 6 + 4, `${n} copas`, 'ta', 'start');
      return s + K.c(260, 60, 22, 'fg') + K.t(260, 66, '?', 'b tg');
    },
    falla: (t, x) => `Apilaste ${x} copas. ${(t.e && t.e[x]) || 'Si se hace una cosa y además otra, se multiplica; si se lleva una sola, se suma.'}`,
    cuenta: t => `$${t.c}$`,
  });

  // ══════════════════════════ Lección 2 · la carpa de premios: ¿importa el orden? ══════════════════════════

  // 1 · Ensayo: candidatos y puestos. La máquina cuenta los podios (con orden) y los agrupa en comités (sin orden).
  const podio = p => v => v.k <= v.n && P(v.n, v.k) === p.podios && C(v.n, v.k) === p.comites;
  XG.ensayo('podio-o-comite', {
    guia: [['drag', 'Mueve las palancas de candidatos y puestos y toca ▶: los podios se juntan en comités.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma los candidatos y los puestos y pon a contar.', alto: () => 254, ms: 2600,
    lanza: () => [314, 226],
    ini: () => ({ n: 3, k: 1 }),
    asas: () => [{ ...lev('n', 212, 92, 150, 3, 10), limita: v => v.k <= v.n }, { ...lev('k', 240, 92, 150, 1, 5), limita: v => v.k <= v.n }],
    logra: (v, p) => podio(p)(v),
    resultado: v => `Con ${v.n} candidatos y ${v.k} puestos salieron ${P(v.n, v.k)} podios y ${C(v.n, v.k)} comités.`,
    sol: p => busca({ n: [3, 10], k: [1, 5] }, podio(p)),
    texto: p => { const s = busca({ n: [3, 10], k: [1, 5] }, podio(p)); return `${s.n} candidatos y ${s.k} puestos`; },
    aviso: (v, p) => `En un podio importa quién queda en cada puesto; en un comité no. Cada comité aparece en tantos podios como órdenes tienen sus miembros: ${p.podios} ÷ ${p.comites} dice cuántos órdenes.`,
    bien: v => `Con orden salen ${P(v.n, v.k)} podios; cada comité aparece ${fact(v.k)} veces, así que ${P(v.n, v.k)} ÷ ${fact(v.k)} = ${C(v.n, v.k)} comités.`,
    lee: v => `$${P(v.n, v.k)} \\div ${v.k}! = ${C(v.n, v.k)}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), k = Math.min(R(v.k), n), pod = P(n, k), com = C(n, k);
      let s = '';
      for (let i = 0; i < n; i++) s += K.c(40 + i * 30, 26, 10, i < k && t > 0 ? 'fA' : 'fc') + K.t(40 + i * 30, 30, i + 1, 's');
      for (let i = 0; i < k; i++) { const h = 50 - i * 8; s += K.r(20 + i * 26, 150 - h, 24, h, i === 0 ? 'fg' : 'fa', 3) + K.t(32 + i * 26, 166, `${i + 1}.º`, 's tm'); }
      s += K.t(20, 92, 'podio', 's tm', 'start') + K.r(176, 120, 130, 30, 'fc', 8) + K.t(241, 166, 'comité', 's tm');
      for (let i = 0; i < k; i++) s += K.c(191 + i * 25, 112, 8, 'fa');
      s += ticket(K, 160, 50, 170, `pedido: ${p.podios} podios`, `y ${p.comites} comités`);
      if (t > 0) s += K.t(70, 186, `podios: ${Math.floor(Math.min(1, t * 2) * pod + 1e-9)}`, 's ta') + K.t(241, 186, `comités: ${t > 0.5 ? Math.floor((t - 0.5) * 2 * com + 1e-9) : 0}`, 's tg');
      if (t >= 1) s += K.t(156, 186, pod === p.podios && com === p.comites ? '✓' : '✗', pod === p.podios && com === p.comites ? 'b to' : 'b tf');
      s += rastros(K, mem, 330, 102, r => `${R(r.n)},${R(r.k)}`);
      return s + riel(K, 212, 92, 150, 3, 10, 1, 'candidatos', n) + riel(K, 240, 92, 150, 1, 5, 1, 'puestos', R(v.k));
    },
  });

  // 2 · Fichas iguales: se corre la raya que dice cuántas fichas son la misma letra; los órdenes que se ven distintos bajan.
  const iguales = p => busca({ a: [1, p.len] }, v => fact(p.len) / fact(v.a) === p.total);
  XG.tacto('fichas-iguales', {
    guia: [['drag', 'Corre la raya: las fichas de la izquierda son la misma letra repetida.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ a: 1 }), alto: () => 190, pie: 'Arrastra la raya de las fichas iguales.',
    asas: p => [{ k: 'a', min: 1, max: p.len, paso: 1, cara: XG.asa.h, en: v => [37 + v.a * 46, 146], de: x => (x - 37) / 46 }],
    ok: (v, p) => fact(p.len) / fact(v.a) === p.total, sol: p => iguales(p), texto: p => `la A está ${iguales(p).a} veces`,
    dib(v, K, p, f) {
      const a = R(v.a), L = 'BCDEFGH';
      let s = K.t(170, 30, `una palabra de ${p.len} letras`, 's tm');
      for (let i = 0; i < p.len; i++) { const x = 40 + i * 46, ig = i < a; s += K.r(x, 60, 40, 48, ig ? 'fg' : 'fa', 8) + K.t(x + 20, 92, ig ? 'A' : L[i - a], 'b'); }
      s += K.l(37 + a * 46, 50, 37 + a * 46, 128, 'lf d');
      return s + K.f(f, K.t(170, 180, `${fact(p.len)} ÷ ${a}! = ${fact(p.len)} ÷ ${fact(a)} = ${fact(p.len) / fact(a)}`, 's ta'));
    },
    aviso: (v, p) => `Con la A ${R(v.a)} veces, los ${fact(p.len)} órdenes se dividen entre ${R(v.a)}! = ${fact(R(v.a))}: quedan ${fact(p.len) / fact(R(v.a))}.`,
    bien: (v, p) => `Las ${v.a} A se ordenan entre sí de ${fact(v.a)} maneras que se ven iguales: ${fact(p.len)} ÷ ${fact(v.a)} = ${p.total}.`,
    lee: (v, p) => `$\\dfrac{${p.len}!}{${v.a}!} = ${fact(p.len) / fact(v.a)}$`,
  });

  // 3 · Ensayo: el torneo todos contra todos. Se escoge cuántos equipos y el calendario dibuja cada partido.
  const equipos = p => busca({ n: [3, 14] }, v => v.n * (v.n - 1) / 2 === p.partidos);
  XG.ensayo('torneo-cruces', {
    guia: [['drag', 'Corre la palanca para poner equipos y toca ▶: se dibuja una línea por cada partido.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge cuántos equipos y arma el calendario.', alto: () => 236, ms: 2600,
    lanza: () => [314, 214],
    ini: () => ({ n: 3 }),
    asas: () => [lev('n', 214, 70, 170, 3, 14)],
    logra: (v, p) => v.n * (v.n - 1) / 2 === p.partidos,
    resultado: v => `Con ${v.n} equipos, el calendario tuvo ${v.n * (v.n - 1) / 2} partidos.`,
    sol: p => equipos(p), texto: p => `${equipos(p).n} equipos`,
    aviso: (v, p) => `Cada equipo juega con todos los demás, pero A contra B es el mismo partido que B contra A: cuenta con orden y divide entre 2 hasta llegar a ${p.partidos}.`,
    bien: v => `${v.n} · ${v.n - 1} = ${v.n * (v.n - 1)} con orden; cada partido salió dos veces: ${v.n * (v.n - 1) / 2}.`,
    lee: v => `$\\dfrac{${v.n} \\cdot ${v.n - 1}}{2} = ${v.n * (v.n - 1) / 2}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), E = n * (n - 1) / 2, m = t > 0 ? Math.floor(t * E + 1e-9) : 0, pt = i => K.at(124, 100, 80, 90 + i * 360 / n);
      let s = '', c = 0;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { if (c < m) { const [a, b] = [pt(i), pt(j)]; s += K.l(a[0], a[1], b[0], b[1], 'la'); } c++; }
      for (let i = 0; i < n; i++) { const [x, y] = pt(i); s += K.c(x, y, 9, 'fg') + K.t(x, y + 4, i + 1, 's'); }
      s += ticket(K, 236, 20, 96, `${p.partidos} partidos`);
      if (t > 0) s += K.t(284, 70, `partidos: ${m}`, 's ta');
      if (t >= 1) s += caja(K, 236, 80, 96, `${E} partidos`, E === p.partidos);
      s += rastros(K, mem, 330, 186, r => `${R(r.n)}→${R(r.n) * (R(r.n) - 1) / 2}`);
      return s + riel(K, 214, 70, 170, 3, 14, 1, 'equipos', n);
    },
  });

  // 4 · El jurado mixto: dos elecciones sin orden que se hacen a la vez. Se alarga la banca de los profesores.
  const banca = p => busca({ h: [2, 9] }, v => C(p.m, 2) * C(v.h, 2) === p.total);
  XG.tacto('jurado-bancas', {
    guia: [['drag', 'Corre el final de la banca de abajo para sentar más o menos profesores.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ h: 2 }), alto: () => 210, pie: 'Arrastra el final de la banca de abajo.',
    asas: () => [{ k: 'h', min: 2, max: 9, paso: 1, cara: XG.asa.h, en: v => [56 + v.h * 30, 150], de: x => (x - 56) / 30 }],
    ok: (v, p) => C(p.m, 2) * C(v.h, 2) === p.total, sol: p => banca(p), texto: p => `${banca(p).h} profesores`,
    dib(v, K, p, f) {
      const h = R(v.h);
      let s = K.t(16, 36, 'profesoras', 's tm', 'start') + K.r(40, 70, 36 * p.m + 10, 8, 'fz', 3);
      for (let i = 0; i < p.m; i++) s += K.c(63 + i * 36, 58, 11, 'fa');
      s += K.t(16, 120, 'profesores', 's tm', 'start') + K.r(40, 162, h * 30 + 4, 8, 'fz', 3);
      for (let i = 0; i < h; i++) s += K.c(60 + i * 30, 150, 10, 'fg');
      return s + K.f(f, K.t(170, 198, `${C(p.m, 2)} parejas · ${C(h, 2)} parejas = ${C(p.m, 2) * C(h, 2)} jurados`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.h)} profesores hay ${C(R(v.h), 2)} parejas de ellos; por ${C(p.m, 2)} parejas de profesoras dan ${C(p.m, 2) * C(R(v.h), 2)} jurados.`,
    bien: (v, p) => `De ${p.m} profesoras salen ${C(p.m, 2)} parejas y de ${v.h} profesores, ${C(v.h, 2)}: se escogen las dos cosas, ${C(p.m, 2)} · ${C(v.h, 2)} = ${p.total}.`,
    lee: (v, p) => `$\\tfrac{${p.m} \\cdot ${p.m - 1}}{2} \\cdot \\tfrac{${v.h} \\cdot ${v.h - 1}}{2} = ${p.total}$`,
  });

  // 5 · Lleva o deja: escoger los que se llevan es escoger los que se quedan. Se corre la raya del estante.
  const lleva = p => busca({ k: [0, p.n] }, v => C(p.n, v.k) === p.maneras && v.k > p.n / 2);
  XG.tacto('lleva-o-deja', {
    guia: [['drag', 'Corre la raya del estante: los libros de la izquierda se van en la maleta.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ k: 0 }), alto: () => 210, pie: 'Arrastra la raya del estante.',
    asas: p => [{ k: 'k', min: 0, max: p.n, paso: 1, cara: XG.asa.h, en: v => [36 + v.k * 34, 180], de: x => (x - 36) / 34 }],
    ok: (v, p) => C(p.n, v.k) === p.maneras && v.k > p.n / 2, sol: p => lleva(p), texto: p => `se lleva ${lleva(p).k} libros`,
    dib(v, K, p, f) {
      const k = R(v.k);
      let s = K.r(26, 150, 290, 8, 'fz', 2);
      for (let i = 0; i < p.n; i++) { const h = 70 + (i * 37 % 5) * 8, x = 40 + i * 34, va = i < k; s += K.r(x, 150 - h - (va ? 14 : 0), 26, h, va ? 'fA' : 'fc', 3); }
      s += K.l(36 + k * 34, 40, 36 + k * 34, 166, 'lf d') + K.t(28, 24, 'se lleva', 's ta', 'start') + K.t(312, 24, 'se queda', 's tm', 'end');
      return s + K.f(f, K.t(170, 204, `escoger ${k} = dejar ${p.n - k}: ${C(p.n, k)} maneras`, 's ta'));
    },
    aviso: (v, p) => `Llevar ${R(v.k)} da ${C(p.n, R(v.k))} maneras. Escoger los que te llevas es lo mismo que escoger los que dejas.`,
    bien: (v, p) => `Llevarse ${v.k} es dejar ${p.n - v.k}: los dos dan ${p.maneras} maneras, y ${v.k} es más de la mitad.`,
    lee: (v, p) => `$\\binom{${p.n}}{${v.k}} = \\binom{${p.n}}{${p.n - v.k}} = ${p.maneras}$`,
  });

  // 6 · Dos libros amarrados: se amarran como un solo bloque que se ordena por dentro.
  const estante = p => busca({ n: [3, 8] }, v => 2 * fact(v.n - 1) === p.total);
  XG.tacto('libros-amarrados', {
    guia: [['drag', 'Corre el final del estante para poner más o menos libros; los dos amarrados van juntos.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ n: 3 }), alto: () => 200, pie: 'Arrastra el final del estante.',
    asas: () => [{ k: 'n', min: 3, max: 8, paso: 1, cara: XG.asa.h, en: v => [40 + v.n * 34, 172], de: x => (x - 40) / 34 }],
    ok: (v, p) => 2 * fact(v.n - 1) === p.total, sol: p => estante(p), texto: p => `${estante(p).n} libros`,
    dib(v, K, p, f) {
      const n = R(v.n);
      let s = K.r(26, 150, Math.max(60, n * 34 + 20), 8, 'fz', 2);
      for (let i = 0; i < n; i++) s += K.r(40 + i * 34, 76, 26, 74, i < 2 ? 'fg' : 'fa', 3);
      s += K.r(36, 104, 64, 10, 'ff', 4) + K.t(70, 64, 'amarrados', 's tf');
      return s + K.f(f, K.t(170, 194, `2 · ${n - 1}! = 2 · ${fact(n - 1)} = ${2 * fact(n - 1)}`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.n)} libros, el bloque y los demás son ${R(v.n) - 1} cosas: ${R(v.n) - 1}! = ${fact(R(v.n) - 1)} órdenes, por 2 dentro del bloque.`,
    bien: (v, p) => `El bloque cuenta como un libro: ${v.n - 1}! = ${fact(v.n - 1)} órdenes, y por dentro se ordena de 2 maneras: ${p.total}.`,
    lee: v => `$2 \\cdot ${v.n - 1}! = ${2 * fact(v.n - 1)}$`,
  });

  // 7 · En movimiento: el martillo de la feria. Se sube el disco hasta el número que responde y, al soltar, sube de verdad.
  XG.suelta('martillo-feria', {
    guia: [['drag', 'Sube el disco hasta el número que responde y suelta: el martillo lo lanza.', { tile: '●', slot: 'ahí' }]],
    alto: 236, ms: 1500, pie: 'Sube el disco y suelta.',
    asa: () => ({ min: 0, max: 45, paso: 1, ini: 0, cara: XG.asa.v, en: x => [200, 214 - x * 4], de: (px, py) => (214 - py) / 4 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const n = R(x), e = f > 0 ? 1 - (1 - f) ** 2 : 0, y = 214 - (f > 0 ? n * e : n) * 4, da = f >= 1 && n === t.r;
      let s = K.r(186, 26, 28, 194, 'fc', 6) + K.c(200, 20, 12, da ? 'fG' : 'fz');
      for (let q = 0; q <= 45; q += 5) s += K.l(214, 214 - q * 4, 222, 214 - q * 4, 'lm') + K.t(228, 218 - q * 4, q, 's tm', 'start');
      s += K.r(60, 206, 110, 14, 'fz', 4) + K.r(84, 170, 16, 40, 'fa', 3) + K.r(64, 160, 56, 18, 'ff', 4);
      s += K.r(188, y - 5, 24, 10, 'fA', 4);
      if (f >= 1) s += K.t(262, y + 4, n, 'b ta', 'start');
      return s;
    },
    falla: (t, x) => `Subió hasta ${x}. ${(t.e && t.e[x]) || 'Pregunta si cambiar el orden da otra cosa: si sí, no se divide; si no, se divide entre los órdenes.'}`,
    cuenta: t => `$${t.c}$`,
  });

  // ══════════════════════════ Lección 3 · la ruleta nocturna: favorables entre posibles ══════════════════════════

  // Giros de prueba: una sucesión fija (la misma cada vez) para que la frecuencia se acerque a la probabilidad.
  const giros = (seed, n, m) => { let s = seed % 2147483646 + 1; const r = []; for (let i = 0; i < n; i++) { s = s * 16807 % 2147483647; r.push(Math.floor((s - 1) / 2147483646 * m)); } return r; };
  const color = (q, o, c) => (q < o ? 0 : q < o + c ? 1 : 2);
  const pinta = p => v => v.o + v.c <= p.n && v.o * p.oroDe === p.n && v.c === p.veces * (p.n - v.o - v.c);

  // 1 · Ensayo, dos mundos: se pinta la ruleta (oro y coral) para que cumpla dos probabilidades; al girar 120 veces, las
  // barras de frecuencia se acercan a lo que se pintó.
  XG.ensayo('ruleta-pintada', {
    guia: [['drag', 'Pinta la ruleta con las dos palancas (oro y coral) y toca ▶: gira 120 veces y las barras cuentan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pinta las casillas de la ruleta y ponla a girar.', alto: () => 262, ms: 3000, vive: true,
    lanza: () => [314, 234],
    ini: () => ({ o: 0, c: 0 }),
    asas: p => [{ ...lev('o', 220, 92, 150, 0, p.n), limita: v => v.o + v.c <= p.n }, { ...lev('c', 248, 92, 150, 0, p.n), limita: v => v.o + v.c <= p.n }],
    logra: (v, p) => pinta(p)(v),
    resultado: (v, p) => { const g = giros(v.o * 13 + v.c * 7 + 5, 120, p.n).map(q => color(q, v.o, v.c)); return `En 120 giros salió oro ${g.filter(x => !x).length}, coral ${g.filter(x => x === 1).length} y gris ${g.filter(x => x === 2).length} veces.`; },
    sol: p => busca({ o: [0, p.n], c: [0, p.n] }, pinta(p)),
    texto: p => { const s = busca({ o: [0, p.n], c: [0, p.n] }, pinta(p)); return `${s.o} de oro, ${s.c} coral y ${p.n - s.o - s.c} grises`; },
    aviso: (v, p) => `Oro debe ser una de cada ${p.oroDe} casillas. Con las que queden, coral tiene que tener ${p.veces} veces las casillas grises: reparte el resto en partes de 1 + ${p.veces}.`,
    bien: (v, p) => `${v.o} de ${p.n} es 1/${p.oroDe}; quedan ${p.n - v.o}: ${v.c} coral y ${p.n - v.o - v.c} grises, y el coral sale el doble de fácil.`,
    lee: (v, p) => `$P(\\text{oro}) = \\tfrac{${v.o}}{${p.n}} \\quad P(\\text{coral}) = \\tfrac{${v.c}}{${p.n}} \\quad P(\\text{gris}) = \\tfrac{${p.n - v.o - v.c}}{${p.n}}$`,
    dib(v, K, p, t, mem) {
      const o = R(v.o), c = Math.max(0, Math.min(R(v.c), p.n - o)), ang = t > 0 ? (1 - (1 - t) ** 3) * 2160 : Math.sin((mem.reloj || 0) * 1.5) * 4;
      let s = '';
      for (let i = 0; i < p.n; i++) { const a = 90 - i * 360 / p.n - ang, cl = ['fG', 'ff', 'fc'][color(i, o, c)]; s += K.sec(96, 112, 80, a - 360 / p.n, a, cl); }
      s += K.c(96, 112, 10, 'fz') + K.p([[90, 20], [102, 20], [96, 36]], 'fk');
      const g = giros(o * 13 + c * 7 + 5, 120, p.n), hasta = t > 0 ? Math.floor(t * 120) : 0, cnt = [0, 0, 0];
      for (let i = 0; i < hasta; i++) cnt[color(g[i], o, c)]++;
      ['oro', 'coral', 'gris'].forEach((nm, i) => {
        const x = 206 + i * 42, h = hasta ? cnt[i] / hasta * 150 : 0;
        s += K.l(x - 4, 180, x + 34, 180, 'lm') + K.r(x, 180 - h, 30, h, ['fG', 'ff', 'fc'][i], 3) + K.t(x + 15, 196, nm, 's tm');
        if (hasta) s += K.t(x + 15, 174 - h, cnt[i], 's');
      });
      if (t > 0) s += K.t(268, 16, `giro ${hasta}`, 's ta');
      return s + riel(K, 220, 92, 150, 0, p.n, 1, 'oro', o) + riel(K, 248, 92, 150, 0, p.n, 1, 'coral', c);
    },
  });

  // 2 · Dos urnas parejas: a la urna B se le echan verdes hasta que sacar naranja sea igual de probable que en A.
  XG.tacto('urnas-parejas', {
    guia: [['drag', 'Sube el asa de la urna B para echarle bolas verdes.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ v: 0 }), alto: () => 222, pie: 'Arrastra el asa de la urna B.',
    asas: () => [{ k: 'v', min: 0, max: 20, paso: 1, cara: XG.asa.v, en: v => [322, 196 - v.v * 7.5], de: (x, y) => (196 - y) / 7.5 }],
    ok: (v, p) => p.b * p.ta === p.a * (p.b + v.v), sol: p => ({ v: p.b * p.ta / p.a - p.b }), texto: p => `${p.b * p.ta / p.a - p.b} verdes`,
    dib(v, K, p, f) {
      const n = R(v.v);
      let s = K.pl([[14, 60], [14, 206], [146, 206], [146, 60]], 'gr') + K.t(80, 46, 'urna A', 's tm');
      for (let i = 0; i < p.ta; i++) s += K.c(34 + (i % 5) * 23, 192 - Math.floor(i / 5) * 23, 9.5, i < p.a ? 'ff' : 'fo');
      s += K.pl([[164, 46], [164, 206], [308, 206], [308, 46]], 'gr') + K.t(236, 32, 'urna B', 's tm');
      for (let i = 0; i < p.b + n; i++) s += K.c(180 + (i % 6) * 23, 192 - Math.floor(i / 6) * 23, 9.5, i < p.b ? 'ff' : 'fo');
      return s + K.f(f, K.t(80, 24, `${p.a}/${p.ta}`, 'b ta') + K.t(236, 16, `${p.b}/${p.b + n}`, 'b ta'));
    },
    aviso: (v, p) => `En B quedaron ${p.b} naranjas de ${p.b + R(v.v)} bolas. En A son ${p.a} de ${p.ta}: compara qué parte del total es naranja en cada una.`,
    bien: (v, p) => `${p.b} de ${p.b + v.v} es la misma parte que ${p.a} de ${p.ta}: las dos urnas dan naranja igual de fácil.`,
    lee: (v, p) => `$\\tfrac{${p.a}}{${p.ta}} = \\tfrac{${p.b}}{${p.b + v.v}}$`,
  });

  // 3 · La tabla de dos dados: se arrastra la suma por su regla y se iluminan sus parejas.
  const pares = s => { let c = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === s) c++; return c; };
  const suma = p => busca({ s: [2, 12] }, v => pares(v.s) * p.den === 36 && v.s > p.mayor);
  XG.tacto('dados-suma', {
    guia: [['drag', 'Corre la ficha por la regla de las sumas: se encienden las parejas que dan esa suma.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ s: 2 }), alto: () => 222, pie: 'Arrastra la ficha de la suma.',
    asas: () => [{ k: 's', min: 2, max: 12, paso: 1, cara: XG.asa.h, en: v => [30 + (v.s - 2) * 16.8, 206], de: x => (x - 30) / 16.8 + 2 }],
    ok: (v, p) => pares(v.s) * p.den === 36 && v.s > p.mayor, sol: p => suma(p), texto: p => `la suma ${suma(p).s}`,
    dib(v, K, p, f) {
      const s0 = R(v.s);
      let s = '';
      for (let a = 1; a <= 6; a++) { s += K.t(20, 35 + (a - 1) * 28, a, 's tm') + K.t(44 + (a - 1) * 28, 12, a, 's tm'); }
      for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) s += K.r(31 + (b - 1) * 28, 17 + (a - 1) * 28, 26, 26, a + b === s0 ? 'fA' : 'fc', 4);
      s += K.l(30, 206, 198, 206, 'lm gr');
      for (let q = 2; q <= 12; q++) s += K.t(30 + (q - 2) * 16.8, 192, q, 's tm');
      s += K.t(268, 60, '36 parejas', 's tm') + K.t(268, 80, 'igual de probables', 's tm');
      return s + K.f(f, K.t(268, 124, `${pares(s0)}/36`, 'B ta'));
    },
    aviso: (v, p) => `La suma ${R(v.s)} sale en ${pares(R(v.s))} de las 36 parejas; 1/${p.den} de 36 son ${36 / p.den} parejas. Y la suma debe pasar de ${p.mayor}.`,
    bien: (v, p) => `La suma ${v.s} sale en ${pares(v.s)} parejas: ${pares(v.s)}/36 = 1/${p.den}, y es mayor que ${p.mayor}.`,
    lee: v => `$\\tfrac{${pares(v.s)}}{36}$`,
  });

  // 4 · Ensayo: la chinche. Con la proporción vista en una muestra, se escoge cuántos lanzamientos hacer para esperar cierto
  // número de puntas arriba; la máquina lanza y cuenta.
  const arriba = (N, p) => Math.floor(N * p.k / p.n + 1e-9);
  const sube = (i, p) => Math.floor((i + 1) * p.k / p.n) > Math.floor(i * p.k / p.n);
  XG.ensayo('chinche-mil', {
    guia: [['drag', 'Corre la palanca para decidir cuántas chinches lanzar y toca ▶: caen y se cuentan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge cuántos lanzamientos hacer y lanza.', alto: () => 230, ms: 2600,
    lanza: () => [314, 208],
    ini: () => ({ N: 0 }),
    asas: () => [lev('N', 208, 70, 200, 0, 300, 10)],
    logra: (v, p) => v.N * p.k === p.meta * p.n,
    resultado: (v, p) => `En ${v.N} lanzamientos cayeron ${arriba(v.N, p)} con la punta arriba.`,
    sol: p => ({ N: p.meta * p.n / p.k }),
    texto: p => `${p.meta * p.n / p.k} lanzamientos`,
    aviso: (v, p) => `En la muestra cayeron ${p.k} de ${p.n} con la punta arriba. Con esa misma proporción, busca cuántos lanzamientos dan ${p.meta}.`,
    bien: (v, p) => `${p.k} de ${p.n} es la proporción; ${v.N} lanzamientos dan ${v.N} · ${p.k}/${p.n} = ${p.meta} con la punta arriba.`,
    lee: (v, p) => `$\\tfrac{${p.k}}{${p.n}} \\cdot ${v.N} = ${arriba(v.N, p)}$`,
    dib(v, K, p, t, mem) {
      const N = R(v.N / 10) * 10, hay = t > 0 ? Math.floor(t * N) : 0;
      const pin = (x, y, up, cl) => (up ? K.l(x, y + 3, x, y - 3, cl) + K.c(x, y + 3, 1.8, 'fk') : K.l(x - 3, y, x + 3, y, cl) + K.c(x - 3, y, 1.8, 'fk'));
      let s = K.t(16, 18, `muestra: ${p.n} lanzamientos`, 's tm', 'start');
      for (let i = 0; i < p.n; i++) s += pin(20 + i * 7.6, 34, sube(i, p), 'la');
      let up = 0;
      for (let i = 0; i < hay; i++) { const u = sube(i, p); if (u) up++; s += pin(22 + (i % 30) * 10, 58 + Math.floor(i / 30) * 12, u, u ? 'lg' : 'lm'); }
      s += ticket(K, 196, 2, 140, `queremos ${p.meta} arriba`);
      if (t > 0) s += K.t(170, 186, `arriba: ${up} de ${hay}`, 's ta');
      s += rastros(K, mem, 330, 186, r => `${R(r.N)}→${arriba(R(r.N), p)}`);
      return s + riel(K, 208, 70, 200, 0, 300, 10, 'lanzar', N);
    },
  });

  // 5 · La rifa más tacaña: la menor cantidad de premios con la que la rifa B ya es más probable que la A.
  const rifa = p => busca({ q: [0, p.nb] }, v => v.q * p.na > p.ka * p.nb && (v.q - 1) * p.na <= p.ka * p.nb);
  XG.tacto('rifa-minima', {
    guia: [['drag', 'Corre la raya de la rifa B: las boletas de la izquierda tienen premio.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ q: 0 }), alto: () => 206, pie: 'Arrastra la raya de los premios de la rifa B.',
    asas: p => [{ k: 'q', min: 0, max: p.nb, paso: 1, cara: XG.asa.h, en: v => [18 + v.q * 25, 188], de: x => (x - 18) / 25 }],
    ok: (v, p) => v.q * p.na > p.ka * p.nb && (v.q - 1) * p.na <= p.ka * p.nb, sol: p => rifa(p), texto: p => `${rifa(p).q} premios`,
    dib(v, K, p, f) {
      const q = R(v.q), bol = (x, y, w, pr) => K.r(x, y, w, 34, pr ? 'fg' : 'fc', 4) + (pr ? K.t(x + w / 2, y + 23, '★', 's tg') : '');
      let s = K.t(16, 30, 'rifa A', 's tm', 'start');
      for (let i = 0; i < p.na; i++) s += bol(30 + i * 28, 40, 24, i < p.ka);
      s += K.t(16, 112, 'rifa B', 's tm', 'start');
      for (let i = 0; i < p.nb; i++) s += bol(20 + i * 25, 122, 21, i < q);
      s += K.l(18 + q * 25, 116, 18 + q * 25, 166, 'lf d');
      return s + K.f(f, K.t(326, 30, `A: ${(p.ka / p.na).toFixed(2)}`, 's ta', 'end') + K.t(326, 112, `B: ${(q / p.nb).toFixed(2)}`, 's ta', 'end'));
    },
    aviso: (v, p) => `B con ${R(v.q)} premios da ${R(v.q)}/${p.nb}; A da ${p.ka}/${p.na}. Pásalas a decimal y compara; con un premio menos, B ya no debe ganar.`,
    bien: (v, p) => `${v.q}/${p.nb} ≈ ${(v.q / p.nb).toFixed(2)} supera ${p.ka}/${p.na} = ${(p.ka / p.na).toFixed(2)}, y con ${v.q - 1} premios (${((v.q - 1) / p.nb).toFixed(2)}) no alcanzaba.`,
    lee: (v, p) => `$\\tfrac{${v.q}}{${p.nb}} > \\tfrac{${p.ka}}{${p.na}}$`,
  });

  // 6 · El frasco de caramelos: lo contrario completa 1. Se pintan los de menta.
  XG.tacto('caramelos-menta', {
    guia: [['drag', 'Corre el asa bajo el frasco: los caramelos de la izquierda se vuelven de menta.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ m: 0 }), alto: () => 210, pie: 'Arrastra el asa bajo el frasco.',
    asas: p => [{ k: 'm', min: 0, max: p.n, paso: 1, cara: XG.asa.h, en: v => [64 + v.m * 10, 192], de: x => (x - 64) / 10 }],
    ok: (v, p) => (p.n - v.m) * p.no[1] === p.no[0] * p.n, sol: p => ({ m: p.n - p.no[0] * p.n / p.no[1] }), texto: p => `${p.n - p.no[0] * p.n / p.no[1]} de menta`,
    dib(v, K, p, f) {
      const m = R(v.m);
      let s = K.pl([[90, 34], [90, 172], [250, 172], [250, 34]], 'gr') + K.r(82, 22, 176, 12, 'fz', 4);
      for (let i = 0; i < p.n; i++) s += K.c(108 + (i % 6) * 25, 156 - Math.floor(i / 6) * 28, 10, i < m ? 'fo' : 'ff');
      s += K.l(64, 192, 304, 192, 'lm') + K.t(270, 60, 'menta', 's to', 'start') + K.t(270, 80, 'fresa', 's tf', 'start');
      return s + K.f(f, K.t(170, 14, `no menta: ${p.n - m}/${p.n}`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.m)} de menta, los que no son de menta son ${p.n - R(v.m)} de ${p.n}. Lo que pasa y lo que no completan 1.`,
    bien: (v, p) => `No menta: ${p.n - v.m}/${p.n} = ${p.no[0]}/${p.no[1]}; menta: ${v.m}/${p.n}, lo que falta para 1.`,
    lee: (v, p) => `$1 - \\tfrac{${p.no[0]}}{${p.no[1]}} = \\tfrac{${v.m}}{${p.n}}$`,
  });

  // 7 · En movimiento: el dardo sobre la escala de 0 a 1. Se apunta y, al soltar, vuela.
  XG.suelta('dardo-escala', {
    guia: [['drag', 'Apunta la mira sobre la escala de 0 a 1 y suelta: el dardo vuela hasta ahí.', { tile: '●', slot: 'ahí' }]],
    alto: 200, ms: 1300, pie: 'Apunta y suelta el dardo.',
    asa: () => ({ min: 0, max: 100, paso: 5, ini: 50, cara: XG.asa.h, en: x => [30 + x * 2.8, 150], de: px => (px - 30) / 2.8 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const X = 30 + x * 2.8, da = f >= 1 && x === t.r;
      let s = K.r(20, 70, 300, 50, 'fc', 8) + K.l(30, 95, 310, 95, 'lm gr');
      [[0, '0'], [25, '1/4'], [50, '1/2'], [75, '3/4'], [100, '1']].forEach(([q, et]) => { s += K.l(30 + q * 2.8, 84, 30 + q * 2.8, 106, 'lm') + K.t(30 + q * 2.8, 62, et, 's tm'); });
      for (let q = 5; q < 100; q += 5) if (q % 25) s += K.l(30 + q * 2.8, 90, 30 + q * 2.8, 100, 'lr');
      if (f > 0) { const px = 170 + (X - 170) * f, py = 190 - 95 * f - Math.sin(Math.PI * f) * 40; s += K.l(px, py, px, py + 18, 'la gr') + K.p([[px - 4, py], [px + 4, py], [px, py - 8]], 'fA'); }
      else s += K.l(X, 106, X, 140, 'la d');
      if (f >= 1) s += K.c(X, 95, 6, da ? 'fG' : 'fA') + K.t(X, 136, String(x / 100), 'b ta');
      return s;
    },
    falla: (t, x) => `El dardo cayó en ${x / 100}. ${(t.e && t.e[x]) || 'Cuenta los casos que sirven y divídelos entre todos los casos posibles.'}`,
    cuenta: t => `$${t.c}$`,
  });

  // ══════════════════════════ Lección 4 · la libreta de doble entrada: lo que depende ══════════════════════════

  // 1 · Ensayo: la urna de la que se sacan dos bolas sin devolver. Se arma para que la primera roja salga una parte de las
  // veces y las dos rojas, otra; al correr se dibuja el árbol con lo que salió de esa urna.
  const dosRojas = p => v => { const t = v.r + v.b; return t >= 2 && v.r * p.pri[1] === p.pri[0] * t && v.r * (v.r - 1) * p.dos[1] === p.dos[0] * t * (t - 1); };
  XG.ensayo('urna-dos-rojas', {
    guia: [['drag', 'Mete bolas rojas y blancas con las dos palancas y toca ▶: se sacan dos, sin devolver la primera.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la urna con las dos palancas y saca dos bolas.', alto: () => 254, ms: 2600,
    lanza: () => [314, 226],
    ini: () => ({ r: 0, b: 0 }),
    asas: () => [lev('r', 212, 92, 150, 0, 10), lev('b', 240, 92, 150, 0, 10)],
    logra: (v, p) => dosRojas(p)(v),
    resultado: v => { const t = v.r + v.b; return t < 2 ? 'Con menos de dos bolas no se pueden sacar dos.' : `Tu urna: primera roja ${fr(v.r, t)}; después, otra roja ${fr(Math.max(0, v.r - 1), t - 1)}.`; },
    sol: p => busca({ r: [0, 10], b: [0, 10] }, dosRojas(p)),
    texto: p => { const s = busca({ r: [0, 10], b: [0, 10] }, dosRojas(p)); return `${s.r} rojas y ${s.b} blancas`; },
    aviso: (v, p) => `La primera roja debe salir ${fr(p.pri[0], p.pri[1])} de las veces; para la segunda hay una roja menos y una bola menos. Multiplica las dos ramas: debe dar ${fr(p.dos[0], p.dos[1])}.`,
    bien: v => `${fr(v.r, v.r + v.b)} · ${fr(v.r - 1, v.r + v.b - 1)} = ${fr(v.r * (v.r - 1), (v.r + v.b) * (v.r + v.b - 1))}: la segunda rama ya cambió porque no se devolvió la primera.`,
    lee: v => `$\\tfrac{${v.r}}{${v.r + v.b}} \\cdot \\tfrac{${Math.max(0, v.r - 1)}}{${Math.max(1, v.r + v.b - 1)}}$`,
    dib(v, K, p, t, mem) {
      const r = R(v.r), b = R(v.b), n = r + b, sale = t > 0.2 && n >= 2 && r >= 1;
      let s = K.pl([[16, 20], [16, 120], [128, 120], [128, 20]], 'gr') + K.t(72, 140, 'urna', 's tm');
      for (let i = 0; i < n; i++) s += K.c(32 + (i % 5) * 20, 108 - Math.floor(i / 5) * 20, 8, (i < r ? 'ff' : 'fc') + (sale && i === 0 ? ' rastro' : ''));
      s += ticket(K, 150, 156, 176, `1.ª roja: ${fr(p.pri[0], p.pri[1])}`, `las dos rojas: ${fr(p.dos[0], p.dos[1])}`);
      if (t > 0 && n >= 2) {
        s += K.c(160, 72, 5, 'fz') + K.f(Math.min(1, t * 2), K.l(160, 72, 236, 40, 'la gr') + K.c(236, 40, 8, 'ff') + K.t(194, 46, fr(r, n), 's ta') + K.l(160, 72, 236, 104, 'lm') + K.c(236, 104, 8, 'fc') + K.t(194, 106, fr(b, n), 's tm'));
        s += K.f(Math.max(0, t * 2 - 1), K.l(244, 40, 316, 40, 'la gr') + K.c(316, 40, 8, 'ff') + K.t(280, 32, fr(Math.max(0, r - 1), n - 1), 's ta'));
      }
      if (t >= 1 && n >= 2) s += caja(K, 150, 126, 176, `dos rojas: ${fr(r * Math.max(0, r - 1), n * (n - 1))}`, dosRojas(p)({ r, b }));
      s += rastros(K, mem, 16, 160, q => `${R(q.r)}R ${R(q.b)}B`, 'start');
      return s + riel(K, 212, 92, 150, 0, 10, 1, 'rojas', r) + riel(K, 240, 92, 150, 0, 10, 1, 'blancas', b);
    },
  });

  // 2 · La tabla del bus: se llena la casilla que falta para que, entre quienes usan bus, la probabilidad de la mañana cumpla.
  XG.tacto('tabla-bus', {
    guia: [['drag', 'Alarga la barra de la casilla «mañana · bus»: la de al lado se ajusta sola.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 0 }), alto: () => 210, pie: 'Arrastra la barra de la casilla que falta.',
    asas: p => [{ k: 'x', min: 0, max: p.m, paso: 1, cara: XG.asa.h, en: v => [118 + v.x * 5, 86], de: x => (x - 118) / 5 }],
    ok: (v, p) => v.x * p.cond[1] === p.cond[0] * (v.x + p.bt), sol: p => ({ x: p.cond[0] * p.bt / (p.cond[1] - p.cond[0]) }), texto: p => `${p.cond[0] * p.bt / (p.cond[1] - p.cond[0])} de la mañana usan bus`,
    dib(v, K, p, f) {
      const x = R(v.x);
      let s = K.t(165, 30, 'bus', 's ta') + K.t(275, 30, 'sin bus', 's tm');
      s += K.t(18, 90, `mañana (${p.m})`, 's', 'start') + K.t(18, 140, `tarde (${p.t})`, 's', 'start');
      s += K.l(112, 40, 112, 170, 'lm') + K.l(222, 40, 222, 170, 'lm') + K.l(14, 112, 330, 112, 'lm') + K.l(14, 40, 330, 40, 'lm');
      s += K.r(118, 78, x * 5, 16, 'fA', 3) + K.t(165, 70, x, 's');
      s += K.r(228, 78, (p.m - x) * 5, 16, 'fc', 3) + K.t(275, 70, p.m - x, 's tm');
      s += K.r(118, 128, p.bt * 5, 16, 'fA', 3) + K.t(165, 122, p.bt, 's') + K.r(228, 128, (p.t - p.bt) * 5, 16, 'fc', 3) + K.t(275, 122, p.t - p.bt, 's tm');
      s += K.t(165, 190, `usan bus: ${x + p.bt}`, 's ta');
      return s + K.f(f, K.t(278, 190, `mañana: ${x}/${x + p.bt}`, 's ta'));
    },
    aviso: (v, p) => `Entre los que usan bus hay ${R(v.x) + p.bt}, y de ellos ${R(v.x)} son de la mañana: ${R(v.x)}/${R(v.x) + p.bt}. Abajo va solo el total de los que usan bus.`,
    bien: (v, p) => `Entre los ${v.x + p.bt} que usan bus, ${v.x} son de la mañana: ${v.x}/${v.x + p.bt} = ${fr(p.cond[0], p.cond[1])}.`,
    lee: (v, p) => `$\\tfrac{${v.x}}{${v.x} + ${p.bt}} = \\tfrac{${p.cond[0]}}{${p.cond[1]}}$`,
  });

  // 3 · Ensayo: las dos alarmas en 100 noches. Se ajusta cada probabilidad de falla y la cuadrícula se llena noche a noche:
  // las dos fallan en el rectángulo que comparten (por eso se multiplica).
  const alarmas = p => v => v.a * v.b === p.ambas && v.b === p.veces * v.a;
  XG.ensayo('noches-alarma', {
    guia: [['drag', 'Ajusta cuánto falla cada alarma con las palancas y toca ▶: se llenan 100 noches.', { tile: '●', slot: 'ahí' }]],
    pie: 'Ajusta las dos alarmas y corre las 100 noches.', alto: () => 262, ms: 3000,
    lanza: () => [314, 228],
    ini: () => ({ a: 0, b: 0 }),
    asas: () => [lev('a', 214, 92, 150, 0, 10), lev('b', 242, 92, 150, 0, 10)],
    logra: (v, p) => alarmas(p)(v),
    resultado: v => `En 100 noches fallaron las dos en ${v.a * v.b}; A falló en ${v.a * 10} y B en ${v.b * 10}.`,
    sol: p => busca({ a: [0, 10], b: [0, 10] }, alarmas(p)),
    texto: p => { const s = busca({ a: [0, 10], b: [0, 10] }, alarmas(p)); return `A falla ${s.a / 10} y B ${s.b / 10}`; },
    aviso: (v, p) => `Que fallen las dos es el rectángulo común: (falla A) · (falla B) de las 100 noches. Busca dos décimas, B igual a ${p.veces} veces A, cuyo producto dé ${p.ambas} de 100.`,
    bien: v => `${v.a / 10} · ${v.b / 10} = ${v.a * v.b / 100}: ${v.a * v.b} de 100 noches fallan las dos, y B falla el doble que A.`,
    lee: v => `$${v.a / 10} \\cdot ${v.b / 10} = ${v.a * v.b / 100}$`,
    dib(v, K, p, t, mem) {
      const a = R(v.a), b = R(v.b), hay = t > 0 ? Math.floor(t * 100) : 0;
      let s = K.r(30, 20, 140, 140, 'fc', 2);
      s += K.r(30, 164, a * 14, 6, 'ff', 2) + K.r(174, 20, 6, b * 14, 'fg', 2) + K.t(30, 186, 'falla A', 's tf', 'start') + K.t(186, 16, 'falla B', 's tg', 'start');
      let dos = 0;
      for (let k = 0; k < hay; k++) {
        const i = k % 10, j = Math.floor(k / 10), fa = i < a, fb = j < b;
        if (fa && fb) dos++;
        s += K.r(31 + i * 14, 21 + j * 14, 12, 12, fa && fb ? 'fF' : fa ? 'ff' : fb ? 'fg' : 'fa', 2);
      }
      s += ticket(K, 194, 40, 138, 'B falla el doble que A', `y las dos en ${p.ambas} de 100`);
      if (t > 0) s += K.t(263, 110, `noche ${hay}`, 's ta') + K.t(263, 128, `las dos: ${dos}`, 's tf');
      s += rastros(K, mem, 330, 186, r => `${R(r.a) / 10}·${R(r.b) / 10}`);
      return s + riel(K, 214, 92, 150, 0, 10, 1, 'falla A', a / 10) + riel(K, 242, 92, 150, 0, 10, 1, 'falla B', b / 10);
    },
  });

  // 4 · La bolsa antes y después: sale una dorada y no se devuelve. Se echan azules para que la segunda cumpla.
  XG.tacto('bolsa-segunda', {
    guia: [['drag', 'Corre el asa para echar azules; la segunda bolsa es la misma sin la dorada que salió.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ a: 0 }), alto: () => 214, pie: 'Arrastra el asa bajo la bolsa de la izquierda.',
    asas: () => [{ k: 'a', min: 0, max: 15, paso: 1, cara: XG.asa.h, en: v => [24 + v.a * 8.5, 196], de: x => (x - 24) / 8.5 }],
    ok: (v, p) => (p.d - 1) * p.cond[1] === p.cond[0] * (p.d - 1 + v.a), sol: p => ({ a: (p.d - 1) * p.cond[1] / p.cond[0] - (p.d - 1) }), texto: p => `${(p.d - 1) * p.cond[1] / p.cond[0] - (p.d - 1)} azules`,
    dib(v, K, p, f) {
      const a = R(v.a), bolsa = (x0, d) => {
        let s = K.p([[x0 + 10, 60], [x0 + 140, 60], [x0 + 130, 176], [x0 + 20, 176]], 'fc');
        for (let i = 0; i < d + a; i++) s += K.c(x0 + 34 + (i % 5) * 21, 162 - Math.floor(i / 5) * 21, 8.5, i < d ? 'fG' : 'fa');
        return s;
      };
      let s = bolsa(10, p.d) + bolsa(186, p.d - 1) + K.t(85, 50, 'antes', 's tm') + K.t(261, 50, 'después', 's tm');
      s += K.ar(150, 100, 196, 100, 'lg') + K.c(173, 82, 8.5, 'fG') + K.t(173, 26, 'sale una dorada', 's tg');
      s += K.l(24, 196, 152, 196, 'lm');
      return s + K.f(f, K.t(261, 202, `otra dorada: ${p.d - 1}/${p.d - 1 + a}`, 's ta'));
    },
    aviso: (v, p) => `Después de sacar la dorada quedan ${p.d - 1} doradas de ${p.d - 1 + R(v.a)} bolas. La segunda se mide en la bolsa de después.`,
    bien: (v, p) => `Quedan ${p.d - 1} doradas de ${p.d - 1 + v.a}: ${p.d - 1}/${p.d - 1 + v.a} = ${fr(p.cond[0], p.cond[1])}.`,
    lee: (v, p) => `$\\tfrac{${p.d - 1}}{${p.d - 1 + v.a}} = \\tfrac{${p.cond[0]}}{${p.cond[1]}}$`,
  });

  // 5 · Contraejemplo de dependencia: se ajustan los días tarde con lluvia hasta que la lluvia ya no cambie la probabilidad.
  XG.tacto('lluvia-tarde', {
    guia: [['drag', 'Corre el asa de los días con lluvia: los de la izquierda son días en que el bus llegó tarde.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 0 }), alto: () => 214, pie: 'Arrastra el asa de los días con lluvia.',
    asas: p => [{ k: 'x', min: 0, max: p.ll, paso: 1, cara: XG.asa.h, en: v => [30 + v.x * 12, 100], de: x => (x - 30) / 12 }],
    ok: (v, p) => v.x * p.sec === p.st * p.ll, sol: p => ({ x: p.st * p.ll / p.sec }), texto: p => `${p.st * p.ll / p.sec} días tarde con lluvia`,
    dib(v, K, p, f) {
      const x = R(v.x), dia = (cx, cy, tarde, lluvia) => K.r(cx, cy, 20, 18, tarde ? 'ff' : 'fc', 4) + (lluvia ? K.l(cx + 6, cy + 5, cx + 4, cy + 13, 'la') + K.l(cx + 13, cy + 5, cx + 11, cy + 13, 'la') : K.c(cx + 10, cy + 9, 4, 'fg'));
      let s = K.t(16, 24, `${p.ll} días con lluvia`, 's ta', 'start');
      for (let i = 0; i < p.ll; i++) s += dia(30 + (i % 10) * 24, 34 + Math.floor(i / 10) * 24, i < x, true);
      s += K.l(30, 100, 270, 100, 'lm') + K.t(16, 128, `${p.sec} días secos`, 's tm', 'start');
      for (let i = 0; i < p.sec; i++) s += dia(30 + (i % 10) * 24, 138 + Math.floor(i / 10) * 22, i < p.st, false);
      s += K.r(290, 34, 14, 14, 'ff', 3) + K.t(288, 64, 'tarde', 's tf', 'start');
      return s + K.f(f, K.t(330, 120, `${x}/${p.ll}`, 's ta', 'end') + K.t(330, 210, `${p.st}/${p.sec}`, 's ta', 'end'));
    },
    aviso: (v, p) => `Con lluvia llegó tarde ${R(v.x)} de ${p.ll} días; sin lluvia, ${p.st} de ${p.sec}. Para que la lluvia no cambie nada, las dos partes deben ser iguales.`,
    bien: (v, p) => `${v.x}/${p.ll} = ${p.st}/${p.sec}: llueva o no, el bus llega tarde con la misma probabilidad. Los dos hechos son independientes.`,
    lee: (v, p) => `$\\tfrac{${v.x}}{${p.ll}} = \\tfrac{${p.st}}{${p.sec}}$`,
  });

  // 6 · Dos semáforos seguidos: el cuadrado de área. Se baja el borde del verde del segundo.
  XG.tacto('dos-semaforos', {
    guia: [['drag', 'Baja el borde del verde del segundo semáforo: el rectángulo común es pasar los dos en verde.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ b: 0 }), alto: () => 210, pie: 'Arrastra el borde del verde del segundo semáforo.',
    asas: () => [{ k: 'b', min: 0, max: 8, paso: 1, cara: XG.asa.v, en: v => [202, 24 + v.b * 20], de: (x, y) => (y - 24) / 20 }],
    ok: (v, p) => p.a[0] * v.b * p.meta[1] === p.a[1] * 8 * p.meta[0], sol: p => ({ b: p.a[1] * 8 * p.meta[0] / (p.a[0] * p.meta[1]) }), texto: p => `el segundo en verde ${p.a[1] * 8 * p.meta[0] / (p.a[0] * p.meta[1])}/8 del tiempo`,
    dib(v, K, p, f) {
      const b = R(v.b), wa = 160 * p.a[0] / p.a[1];
      let s = K.r(30, 24, 160, 160, 'fc', 2) + K.r(30, 24, wa, 160, 'fo', 2) + K.r(30, 24, 160, b * 20, 'fg', 2) + K.r(30, 24, wa, b * 20, 'fA', 2);
      for (let i = 1; i < 8; i++) s += K.l(30, 24 + i * 20, 190, 24 + i * 20, 'lr');
      for (let i = 1; i < p.a[1]; i++) s += K.l(30 + i * 160 / p.a[1], 24, 30 + i * 160 / p.a[1], 184, 'lr');
      s += K.t(30 + wa / 2, 202, `1.º en verde: ${fr(p.a[0], p.a[1])}`, 's to') + K.t(226, 40, '2.º en verde', 's tg', 'start');
      return s + K.f(f, K.t(274, 120, `${fr(p.a[0], p.a[1])} · ${b}/8`, 's ta') + K.t(274, 140, `= ${fr(p.a[0] * b, p.a[1] * 8)}`, 's ta'));
    },
    aviso: (v, p) => `El rectángulo común ocupa ${fr(p.a[0], p.a[1])} · ${R(v.b)}/8 del cuadrado, y debe ocupar ${fr(p.meta[0], p.meta[1])}.`,
    bien: (v, p) => `${fr(p.a[0], p.a[1])} · ${v.b}/8 = ${fr(p.a[0] * v.b, p.a[1] * 8)} = ${fr(p.meta[0], p.meta[1])}: dos cosas que no se afectan se multiplican.`,
    lee: (v, p) => `$\\tfrac{${p.a[0]}}{${p.a[1]}} \\cdot \\tfrac{${v.b}}{8} = \\tfrac{${p.meta[0]}}{${p.meta[1]}}$`,
  });

  // 7 · En movimiento: la canica que rueda y cae en el vaso del porcentaje que responde.
  XG.suelta('canica-vasos', {
    guia: [['drag', 'Corre la mira sobre el vaso del porcentaje que responde y suelta: la canica rueda y cae.', { tile: '●', slot: 'ahí' }]],
    alto: 210, ms: 1600, pie: 'Apunta al vaso y suelta la canica.',
    asa: () => ({ min: 0, max: 60, paso: 5, ini: 60, cara: XG.asa.h, en: x => [30 + x / 5 * 23, 120], de: px => (px - 30) / 23 * 5 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const X = 30 + x / 5 * 23, da = f >= 1 && x === t.r;
      let s = K.l(14, 30, 120, 70, 'lm gr') + K.l(120, 70, 320, 70, 'lm');
      for (let i = 0; i <= 12; i++) { const cx = 30 + i * 23; s += K.p([[cx - 9, 150], [cx + 9, 150], [cx + 7, 178], [cx - 7, 178]], da && i * 5 === x ? 'fo' : 'fc') + K.t(cx, 196, i * 5, 's tm'); }
      if (f > 0) {
        let bx, by;
        if (f * 1.6 < 1) { bx = 14 + (X - 14) * f * 1.6; by = bx < 120 ? 30 + (bx - 14) * 40 / 106 : 70; } else { bx = X; by = 70 + 98 * Math.min(1, (f * 1.6 - 1) / 0.6) ** 2; }
        s += K.c(bx, by - 7, 7, 'fA');
      } else s += K.c(20, 24, 7, 'fA') + K.l(X, 106, X, 144, 'la d');
      if (f >= 1) s += K.t(X, 142, `${x} %`, 'b ta');
      return s;
    },
    falla: (t, x) => `Cayó en el vaso de ${x} %. ${(t.e && t.e[x]) || 'Seguidos se multiplican; mira si la primera vez cambia lo que queda.'}`,
    cuenta: t => `$${t.c}$`,
  });

  return { fact, C, P, pares };
})();
;
//#archivo js/games/espacio-escena.js
// Ejercicios de «Movimientos y Vistas» (Preicfes, icf-ma-espacio; spec 2026-11-25-preicfes-estructura): movimientos en el plano y
// coordenadas. Armazones en figura-kit, conteo-escena y proposiciones-escena. La imagen completa aparece al comprobar.
(() => {
  const neutro = ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.'], M = 6, U = 17, X = x => 170 + x * U, Y = y => 112 - y * U;
  const red = K => { let h = ''; for (let i = -M; i <= M; i++) h += K.l(X(i), Y(-M), X(i), Y(M), i ? 'lr' : 'lm') + K.l(X(-M), Y(i), X(M), Y(i), i ? 'lr' : 'lm'); for (const i of [-4, -2, 2, 4]) h += K.t(X(i), Y(0) + 14, i, 's tm') + K.t(X(0) - 6, Y(i) + 4, i, 's tm', 'end'); return h; };
  const poli = (K, ps, cls) => K.p(ps.map(([x, y]) => [X(x), Y(y)]), cls);
  // Un punto de la figura y su imagen: se arrastra la imagen de A.  T(q, p) lleva cada punto a su imagen.
  const imagen = (nombre, d) => XG.figura(nombre, {
    ini: () => ({ x: 0, y: 0 }), alto: () => 224, ms: 1100, pie: 'Arrastra el punto a donde queda A.',
    manijas: () => [{ k: ['x', 'y'], min: [-M, -M], max: [M, M], paso: 1, r: 10, en: v => [X(v.x), Y(v.y)], de: (x, y) => [(x - 170) / U, (112 - y) / U] }],
    ok(v, p) { const [x, y] = d.T(p.A, p); return v.x === x && v.y === y; }, sol(p) { const [x, y] = d.T(p.A, p); return { x, y }; }, texto: p => `(${d.T(p.A, p).join(', ')})`,
    dib: (v, K, p, f) => red(K) + (d.fondo?.(K, p) || '') + poli(K, [p.A, ...p.otros], 'fa') + K.t(X(p.A[0]), Y(p.A[1]) - 8, 'A', 'b ta') + K.f(f, poli(K, [p.A, ...p.otros].map(q => d.T(q, p)), 'fg')),
    aviso: (v, p) => d.aviso?.(v, p) || 'A no queda ahí.', bien: (v, p) => `A queda en (${d.T(p.A, p).join(', ')}).`,
  });
  imagen('traslada-punto', { T: ([x, y], p) => [x + p.v[0], y + p.v[1]], aviso: (v, p) => (v.x === p.A[0] + p.v[0] ? 'El movimiento de lado está bien: mira cuánto sube o baja.' : v.y === p.A[1] + p.v[1] ? 'La altura está bien: mira cuánto va de lado.' : 'Cuenta los cuadros desde A, no desde el origen.') });
  imagen('refleja-punto', { T: ([x, y], p) => (p.eje === 'y' ? [-x, y] : p.eje === 'x' ? [x, -y] : [y, x]), fondo: (K, p) => (p.eje === 'y' ? K.l(X(0), Y(-M), X(0), Y(M), 'lg gr') : p.eje === 'x' ? K.l(X(-M), Y(0), X(M), Y(0), 'lg gr') : K.l(X(-M), Y(-M), X(M), Y(M), 'lg gr')), aviso: () => 'La imagen queda igual de lejos de la línea, justo al frente.' });
  imagen('rota-punto', { T: ([x, y], p) => (p.g === 90 ? [-y || 0, x] : p.g === 180 ? [-x, -y] : [y, -x || 0]), fondo: K => K.c(X(0), Y(0), 5, 'fF'), aviso: (v, p) => (Math.abs(v.x ** 2 + v.y ** 2 - p.A[0] ** 2 - p.A[1] ** 2) < 1e-9 ? 'Está a la misma distancia del centro, pero no es ese giro.' : 'Al girar no cambia la distancia al centro.') });
  imagen('homotecia-punto', { T: ([x, y], p) => [x * p.k, y * p.k], fondo: K => K.c(X(0), Y(0), 5, 'fF'), aviso: (v, p) => (p.k < 0 && v.x === p.A[0] * -p.k && v.y === p.A[1] * -p.k ? 'Con factor negativo pasa al otro lado del centro.' : 'Multiplica la distancia desde el centro, en la misma recta.') });
  XG.renglones('que-movimiento', { w: 108, x: 274 });
  XG.frases('que-se-conserva');
  XG.ascensor('sube-movimiento', 100, 2, neutro);

  // ---------------------------------------------------------------------------------------------------------- coordenadas
  const libre = (nombre, d) => XG.figura(nombre, {
    ini: () => ({ x: 0, y: 0 }), alto: () => 224, ms: 900, pie: d.pie, manijas: () => [{ k: ['x', 'y'], min: [-M, -M], max: [M, M], paso: 1, r: 10, en: v => [X(v.x), Y(v.y)], de: (x, y) => [(x - 170) / U, (112 - y) / U] }],
    ok(v, p) { const [x, y] = d.meta(p); return v.x === x && v.y === y; }, sol(p) { const [x, y] = d.meta(p); return { x, y }; }, texto: p => `(${d.meta(p).join(', ')})`, dib: (v, K, p, f) => red(K) + d.dib(v, K, p, f), aviso: d.aviso, bien: d.bien,
  });
  // Cuarto vértice de un paralelogramo ABCD: D = A + C − B.
  const cuarto = p => [p.A[0] + p.C[0] - p.B[0], p.A[1] + p.C[1] - p.B[1]];
  libre('cuarto-vertice', { pie: 'Arrastra el vértice D.', meta: cuarto, dib: (v, K, p, f) => K.pl([p.A, p.B, p.C].map(([x, y]) => [X(x), Y(y)]), 'la gr') + [['A', p.A], ['B', p.B], ['C', p.C]].map(([t, [x, y]]) => K.c(X(x), Y(y), 4, 'fa') + K.t(X(x) + 9, Y(y) - 7, t, 'b ta')).join('') + K.f(f, K.pl([p.C, [v.x, v.y], p.A].map(([x, y]) => [X(x), Y(y)]), 'lg gr')),
    aviso: () => 'Los lados opuestos deben ir igual: lo que se camina de B a A, se camina de C a D.', bien: (v) => `D = (${v.x}, ${v.y}).` });
  // Punto del segmento AB que lo parte en dos.
  libre('punto-medio', { pie: 'Arrastra el punto medio.', meta: p => [(p.A[0] + p.B[0]) / 2, (p.A[1] + p.B[1]) / 2], dib: (v, K, p, f) => [['A', p.A], ['B', p.B]].map(([t, [x, y]]) => K.c(X(x), Y(y), 5, 'fa') + K.t(X(x) + 9, Y(y) - 7, t, 'b ta')).join('') + K.f(f, K.l(X(p.A[0]), Y(p.A[1]), X(p.B[0]), Y(p.B[1]), 'la gr')),
    aviso: (v, p) => (2 * v.x === p.A[0] + p.B[0] ? 'La x está bien; promedia las y.' : 2 * v.y === p.A[1] + p.B[1] ? 'La y está bien; promedia las x.' : 'Promedia las x y promedia las y.'), bien: v => `(${v.x}, ${v.y}) está a igual distancia de A y de B.` });
  // Coordenadas polares de un punto sobre un eje.  params { P: [x, y], r, g }
  XG.figura('polar-gira', {
    ini: () => ({ g: 0, r: 1 }), alto: () => 312, ms: 1000, pie: 'Mueve el giro y los pasos.', manijas: () => [{ k: 'g', min: 0, max: 345, paso: 15, et: 'giro (°)' }, { k: 'r', min: 1, max: 6, paso: 1, et: 'pasos' }],
    ok: (v, p) => v.g === p.g && v.r === p.r, sol: p => ({ g: p.g, r: p.r }), texto: p => `${p.r} pasos a ${p.g}°`,
    dib(v, K, p, f) { const q = K.at(X(0), Y(0), 70, v.g); return red(K) + K.c(X(p.P[0]), Y(p.P[1]), 6, 'fa') + K.l(X(0), Y(0), ...q, 'lg gr') + K.c(X(0), Y(0), 4, 'fF') + K.f(f, K.c(...K.at(X(0), Y(0), v.r * U, v.g), 8, 'fg')); },
    aviso: (v, p) => (v.g !== p.g ? 'No mira hacia el punto: el giro empieza a la derecha y va contra el reloj.' : 'Mira bien, pero camina otra distancia.'), bien: (v, p) => `(${p.P.join(', ')}) es ${p.r} pasos a ${p.g}°.`,
  });
  XG.renglones('polar-a-cartesiana', { w: 92, x: 274 });
  XG.frases('mismo-polar');
  XG.rotula('caja-coordenadas', {
    slots: p => p.metas.map((_, i) => ({ x: 262, y: 34 + i * 48, w: 112, h: 40 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: p => Math.max(190, 34 + p.metas.length * 48 - 18),
    fondo(K, p) { const o = [84, 156], u = 22, c = (x, y, z) => K.iso(o, u, x, y, z), L = (a, b) => K.l(...c(...a), ...c(...b), 'gr'), [a, b, h] = p.d, V = [[0, 0, 0], [a, 0, 0], [0, b, 0], [0, 0, h], [a, b, 0], [a, 0, h], [0, b, h], [a, b, h]]; return [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [2, 4], [2, 6], [3, 5], [3, 6], [4, 7], [5, 7], [6, 7]].map(([i, j]) => L(V[i], V[j])).join('') + p.ver.map(([t, q], i) => { const [x, y] = c(...q); return K.c(x, y, 5, 'fF') + K.t(x + 8, y - 6, t, 'b ta', 'start'); }).join('') + K.t(c(a + 0.6, 0, 0)[0], c(a + 0.6, 0, 0)[1] + 10, 'x', 's tm') + K.t(c(0, b + 0.6, 0)[0], c(0, b + 0.6, 0)[1], 'y', 's tm') + K.t(c(0, 0, h + 0.5)[0], c(0, 0, h + 0.5)[1], 'z', 's tm') + p.ver.map(([t], i) => K.t(196, 39 + i * 48, t, 'b', 'end')).join(''); },
    aviso(q, p) { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; }, bien: p => p.ok,
  });
  XG.ascensor('sube-distancia', 60, 1, neutro);
})();
;
//#archivo js/games/medir-escena.js
// Preicfes · Ciencias · mundo base «Medir y Leer Datos» (spec 2026-11-30-preicfes-cn-medir): instrumentos de medida y gráficas de
// dos ejes sobre XG.figura. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que se eligió.
// Va después de conteo-escena.js, proposiciones-escena.js y espacio-escena.js (usa sus armazones).
//   regla-mide       params { a, b, max, et }            v { l }  largo en cm (a y b en mm, el objeto va de a a b)
//   probeta-desplaza params { antes, despues, max, paso } v { v }  volumen de la piedra en mL
//   llena-probeta    params { meta, max, paso, pide }     v { v }  mL que se llenan
//   balanza-masa     params { pesas: [g…], max, paso }    v { g }  masa del objeto en gramos
//   peso-planeta     params { m, g, lugar, max, paso }    v { w }  peso en newtons (m en kg)
//   pon-dato         params { xm, ym, sx, sy, ex, ey, x, y, otros } v { x, y }  el punto del dato
//   caida-cuadrado   params { k, t, max, paso }           v { d }  distancia caída: k · t²
(() => {
  const N = x => String(Math.round(x * 100) / 100);
  const mil = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------------ la regla
  const RX = (mm, p) => 30 + mm / p.max * 280;
  XG.figura('regla-mide', {
    ini: () => ({ l: 0 }),
    manijas: p => [{ k: 'l', min: 0, max: p.max / 10, paso: 0.1, et: 'largo (cm)' }],
    ok: (v, p) => R(v.l * 10) === p.b - p.a, sol: p => ({ l: (p.b - p.a) / 10 }),
    texto: p => `$${N(p.b / 10)} - ${N(p.a / 10)} = ${N((p.b - p.a) / 10)}$ cm`,
    alto: () => 200, ms: 1500, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const y = 96;
      let h = K.r(RX(p.a, p), 30, RX(p.b, p) - RX(p.a, p), 22, 'fa', 6) + K.t((RX(p.a, p) + RX(p.b, p)) / 2, 22, p.et, 's ta');
      h += K.l(RX(p.a, p), 52, RX(p.a, p), y, 'lm d') + K.l(RX(p.b, p), 52, RX(p.b, p), y, 'lm d');
      h += K.r(22, y, 296, 46, 'fc', 4);
      for (let mm = 0; mm <= p.max; mm++) {
        const big = mm % 10 === 0, med = mm % 5 === 0;
        h += K.l(RX(mm, p), y, RX(mm, p), y + (big ? 18 : med ? 13 : 8), big ? 'la' : 'lm');
        if (big) h += K.t(RX(mm, p), y + 34, mm / 10, 's');
      }
      h += K.t(170, y + 62, 'cm', 's tm');
      if (f > 0) {
        const x2 = RX(p.a + R(v.l * 10) * Math.min(1, f), p), ok = R(v.l * 10) === p.b - p.a;
        h += K.l(RX(p.a, p), 70, x2, 70, `${ok && f >= 1 ? 'lo' : 'lg'} gr`);
        if (f >= 1) h += K.t((RX(p.a, p) + x2) / 2, 66, `${N(v.l)} cm`, `s ${ok ? 'to' : 'tg'}`);
      }
      return h;
    },
    lee: v => `$${N(v.l)}$ cm`,
    aviso: (v, p) => (R(v.l * 10) === p.b && p.a ? 'Esa es la marca donde termina: el objeto no empieza en el cero.' : R(v.l * 10) > p.b - p.a ? 'Quedó más largo que el objeto.' : 'Quedó más corto que el objeto.'),
    bien: (v, p) => `Mide ${N((p.b - p.a) / 10)} cm.`,
  });

  // ------------------------------------------------------------------------------------------------------ la probeta
  // Una probeta: marcas cada (max/10); nivel en mL; piedra opcional dentro.
  const probeta = (K, x, mL, p, cls, rotulo, piedra) => {
    const Y = v => 188 - v / p.max * 150;
    let h = K.r(x - 26, 36, 52, 154, 'fc', 6) + K.r(x - 24, Y(mL), 48, 188 - Y(mL), cls, 3);
    for (let i = 1; i <= 10; i++) h += K.l(x - 26, Y(p.max * i / 10), x - (i % 5 ? 18 : 12), Y(p.max * i / 10), 'lm');
    for (const i of [5, 10]) h += K.t(x - 30, Y(p.max * i / 10) + 4, mil(p.max * i / 10), 's tm', 'end');
    if (piedra) h += K.c(x, 176, 11, 'fF');
    return h + K.t(x, 206, rotulo, 's tm');
  };
  XG.figura('probeta-desplaza', {
    ini: () => ({ v: 0 }),
    manijas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, et: 'volumen de la piedra (mL)' }],
    ok: (v, p) => v.v === p.despues - p.antes, sol: p => ({ v: p.despues - p.antes }),
    texto: p => `$${p.despues} - ${p.antes} = ${p.despues - p.antes}$ mL`,
    alto: () => 240, ms: 1500, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const Y = q => 188 - q / p.max * 150;
      let h = probeta(K, 92, p.antes, p, 'fa', 'antes') + probeta(K, 248, p.despues, p, 'fa', 'con la piedra', true);
      h += K.t(92, Y(p.antes) - 6, `${p.antes} mL`, 's ta') + K.t(248, Y(p.despues) - 6, `${p.despues} mL`, 's ta');
      if (f > 0) {
        const alto = Math.min(1, f) * v.v, ok = v.v === p.despues - p.antes;
        h += K.l(290, Y(p.antes), 290, Y(p.antes + alto), `${ok && f >= 1 ? 'lo' : 'lg'} gr`);
        if (f >= 1) h += K.t(296, Y(p.antes + v.v / 2) + 4, `${v.v}`, `s ${ok ? 'to' : 'tg'}`, 'start');
      }
      return h;
    },
    lee: v => `$${v.v}$ mL`,
    aviso: (v, p) => (v.v === p.despues ? 'Ese es el nivel con la piedra: falta quitar el agua que ya había.' : v.v > p.despues - p.antes ? 'La piedra subió menos que eso.' : 'La piedra hizo subir más el agua.'),
    bien: (v, p) => `La piedra ocupa ${v.v} mL.`,
  });
  XG.figura('llena-probeta', {
    ini: () => ({ v: 0 }),
    manijas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, et: 'mililitros' }],
    ok: (v, p) => v.v === p.meta, sol: p => ({ v: p.meta }),
    texto: p => `${p.pide} son $${mil(p.meta)}$ mL`,
    alto: () => 240, ms: 1400, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const Y = q => 188 - q / p.max * 150;
      let h = K.r(100, 8, 140, 22, 'fc', 8) + K.t(170, 24, `Pide: ${p.pide}`, 's ta') + probeta(K, 170, v.v, p, 'fa', `${mil(v.v)} mL`);
      if (f >= 1) h += K.l(140, Y(p.meta), 200, Y(p.meta), `${v.v === p.meta ? 'lo' : 'lg'} d gr`) + K.t(208, Y(p.meta) + 4, 'la raya buena', 's tm', 'start');
      return h;
    },
    lee: v => `$${mil(v.v)}$ mL`,
    aviso: (v, p) => (v.v > p.meta ? 'Pasaste la cantidad pedida: revisa cuántos mililitros tiene un litro.' : 'Falta líquido: revisa cuántos mililitros tiene un litro.'),
    bien: (v, p) => `${p.pide}: ${mil(v.v)} mL.`,
  });

  // ------------------------------------------------------------------------------------------------------ la balanza
  XG.figura('balanza-masa', {
    ini: () => ({ g: 0 }),
    manijas: p => [{ k: 'g', min: 0, max: p.max, paso: p.paso, et: 'masa del objeto (g)' }],
    ok: (v, p) => v.g === p.pesas.reduce((a, b) => a + b, 0), sol: p => ({ g: p.pesas.reduce((a, b) => a + b, 0) }),
    texto: p => `$${p.pesas.join(' + ')} = ${mil(p.pesas.reduce((a, b) => a + b, 0))}$ g`,
    alto: () => 206, ms: 1500, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      // Mientras se responde, la balanza está derecha. Al comprobar, a la izquierda va la masa dicha: el lado pesado baja.
      const total = p.pesas.reduce((a, b) => a + b, 0), g = f >= 1 ? (v.g === total ? 0 : v.g < total ? -12 : 12) : 0, yl = 112 + g, yr = 112 - g;
      let h = K.p([[150, 188], [190, 188], [170, 130]], 'fa') + K.l(40, yl, 300, yr, 'la gr');
      h += K.r(24, yl - 46, 72, 44, 'fa', 8) + K.t(60, yl - 19, '?', 'B') + K.t(60, yl - 52, 'objeto', 's tm');
      const w = Math.min(34, 110 / p.pesas.length);
      p.pesas.forEach((m, i) => { const x = 252 - p.pesas.length * w / 2 + i * w; h += K.r(x + 1, yr - 24 - (i % 2) * 28, w - 2, 22, 'fg', 4) + K.t(x + w / 2, yr - 8 - (i % 2) * 28, m, 's'); });
      if (f >= 1) h += K.t(170, 204, v.g === total ? 'quedó derecha' : 'se inclinó', `s ${v.g === total ? 'to' : 'tg'}`);
      return h;
    },
    lee: v => `$${mil(v.g)}$ g`,
    aviso: (v, p) => (v.g > p.pesas.reduce((a, b) => a + b, 0) ? 'Ese objeto tendría más masa que las pesas: la balanza bajaría de su lado.' : 'Faltan gramos: suma todas las pesas.'),
    bien: v => `El objeto tiene ${mil(v.g)} g.`,
  });

  // ------------------------------------------------------------------------------------------------------ el dinamómetro
  XG.figura('peso-planeta', {
    ini: () => ({ w: 0 }),
    manijas: p => [{ k: 'w', min: 0, max: p.max, paso: p.paso, et: 'peso (newtons)' }],
    ok: (v, p) => Math.abs(v.w - p.m * p.g) < 1e-6, sol: p => ({ w: R(p.m * p.g * 100) / 100 }),
    texto: p => `$P = m \\cdot g = ${p.m} \\cdot ${p.g} = ${N(p.m * p.g)}$ N`,
    alto: () => 220, ms: 1600, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const total = p.m * p.g, y = 60 + (f >= 1 ? Math.min(70, 70 * v.w / p.max) : 40) * 1;
      let h = K.r(10, 8, 320, 30, 'fc', 8) + K.t(170, 28, `${p.lugar}: g = ${p.g} N por cada kg`, 's ta') + K.l(110, 44, 230, 44, 'la gr') + K.l(170, 44, 170, 56, 'lm');
      let zig = []; for (let i = 0; i <= 10; i++) zig.push([170 + (i % 2 ? 12 : -12), 56 + (y - 56) * i / 10]);
      h += K.pl(zig, 'lm') + K.r(130, y, 80, 46, 'fa', 8) + K.t(170, y + 28, `${p.m} kg`, 'b');
      if (f >= 1) h += K.t(170, 214, v.w === total ? `el resorte marca ${N(total)} N` : 'el resorte marca otra cosa', `s ${v.w === total ? 'to' : 'tg'}`);
      return h;
    },
    lee: v => `$${N(v.w)}$ N`,
    aviso: (v, p) => (v.w === p.m ? 'Esa es la masa en kilogramos: el peso es la masa multiplicada por g.' : v.w > p.m * p.g ? 'Quedó más peso del que corresponde.' : 'Quedó menos peso del que corresponde.'),
    bien: (v, p) => `${p.m} kg pesan ${N(v.w)} N allí.`,
  });

  // ------------------------------------------------------------------------------------------------------ el dato en el plano
  const PX = (x, p) => 52 + x / p.xm * 262, PY = (y, p) => 172 - y / p.ym * 142;
  XG.figura('pon-dato', {
    ini: () => ({ x: 0, y: 0 }), alto: () => 224, ms: 1200, pie: 'Arrastra el punto.',
    manijas: p => [{ k: ['x', 'y'], min: [0, 0], max: [p.xm, p.ym], paso: [p.sx, p.sy], r: 10, en: v => [PX(v.x, p), PY(v.y, p)], de: (a, b) => [(a - 52) / 262 * p.xm, (172 - b) / 142 * p.ym] }],
    ok: (v, p) => v.x === p.x && v.y === p.y, sol: p => ({ x: p.x, y: p.y }),
    texto: p => `${p.ex} $${p.x}$ y ${p.ey} $${p.y}$`,
    dib(v, K, p, f) {
      let h = '';
      for (let x = 0; x <= p.xm; x += p.sx) h += K.l(PX(x, p), 30, PX(x, p), 172, x ? 'lr' : 'lm') + K.t(PX(x, p), 188, x, 's tm');
      for (let y = 0; y <= p.ym; y += p.sy) h += K.l(52, PY(y, p), 314, PY(y, p), y ? 'lr' : 'lm') + K.t(46, PY(y, p) + 4, y, 's tm', 'end');
      h += K.t(188, 206, p.ex, 's ta') + K.t(54, 20, p.ey, 's ta', 'start');
      h += (p.otros || []).map(([a, b]) => K.c(PX(a, p), PY(b, p), 4.5, 'fa')).join('');
      if (f >= 1) h += K.l(PX(p.x, p), PY(0, p), PX(p.x, p), PY(p.y, p), 'lo d') + K.l(PX(0, p), PY(p.y, p), PX(p.x, p), PY(p.y, p), 'lo d');
      return h;
    },
    lee: (v, p) => `$(${v.x}, ${v.y})$`,
    aviso: (v, p) => (v.x === p.y && v.y === p.x ? 'Quedaron cambiados: el primer valor va en el eje de abajo.' : v.x !== p.x ? `Revisa el eje de abajo: ${p.ex}.` : `Revisa el eje de la izquierda: ${p.ey}.`),
    bien: (v, p) => `Ese dato va en ${p.ex} ${v.x} y ${p.ey} ${v.y}.`,
  });

  // ------------------------------------------------------------------------------------------------------ al cuadrado
  XG.figura('caida-cuadrado', {
    ini: () => ({ d: 0 }),
    manijas: p => [{ k: 'd', min: 0, max: p.max, paso: p.paso, et: 'metros caídos' }],
    ok: (v, p) => v.d === p.k * p.t * p.t, sol: p => ({ d: p.k * p.t * p.t }),
    texto: p => `$${p.k} \\cdot ${p.t}^2 = ${p.k * p.t * p.t}$ m`,
    alto: () => 246, ms: 1700, pie: 'Mueve la perilla. Al comprobar, la pelota cae.',
    dib(v, K, p, f) {
      const top = 34, H = 170, Y = m => top + m / p.max * H;
      let h = K.t(84, 22, 'segundos → metros', 's tm') + K.l(190, top, 190, top + H, 'lm');
      for (let t = 1; t < p.t; t++) h += K.c(190, Y(p.k * t * t), 5, 'fa') + K.t(206, Y(p.k * t * t) + 4, `${t} s: ${p.k * t * t} m`, 's', 'start');
      h += K.c(190, Y(0), 5, 'fa') + K.t(174, Y(0) + 4, '0 s: 0 m', 's', 'end') + K.t(206, top + H + 22, `${p.t} s: ¿cuántos metros?`, 's ta', 'middle');
      const d = f > 0 ? v.d * Math.min(1, f) : 0;
      h += K.c(190, Y(d), 9, 'fF');
      if (f >= 1) h += K.l(160, Y(p.k * p.t * p.t), 220, Y(p.k * p.t * p.t), `${v.d === p.k * p.t * p.t ? 'lo' : 'lg'} d gr`);
      return h;
    },
    lee: v => `$${v.d}$ m`,
    aviso: (v, p) => { const k = p.k, t = p.t; return v.d === k * (t - 1) ** 2 + k * (2 * t - 3) ? 'No suma lo mismo cada segundo: las diferencias van creciendo.' : v.d === k * t * (t - 1) || v.d === k * t ? 'No es proporcional al tiempo: crece con el tiempo al cuadrado.' : v.d > k * t * t ? 'Cayó menos que eso.' : 'Cayó más que eso.'; },
    bien: (v, p) => `En ${p.t} segundos cae ${v.d} m.`,
  });

  // ------------------------------------------------------------------------------------------------------ renglones, frases y cuenta
  XG.renglones('convierte-unidades', { w: 84, x: 270 });
  XG.renglones('que-mide', { w: 112, x: 264 });
  XG.renglones('tipo-relacion', { w: 100, x: 270 });
  XG.frases('elige-unidad', 'Toca todas las medidas razonables.');
  XG.frases('toca-ejes', 'Toca todas las oraciones correctas.');
  XG.cuenta('escalera-unidades', 108, (K, p, f) => {
    const w = 320 / p.escalones.length;
    return p.escalones.map((t, i) => K.r(10 + i * w + 3, 16 + i * 14, w - 6, 34, i === 0 ? 'fa' : 'fc', 8) + K.t(10 + (i + 0.5) * w, 38 + i * 14, t, 'b') + (i ? K.t(10 + (i + 0.5) * w, 66 + i * 14, p.por[i - 1], 's ta') : '')).join('');
  });
  XG.ascensor('sube-medida', 400, 10, ['Subió de más: revisa por cuánto se multiplica o se divide.', 'Se quedó corto: revisa por cuánto se multiplica o se divide.']);
  XG.ascensor('sube-dato', 60, 1, ['Te pasaste: vuelve a leer los datos.', 'Te quedaste corto: vuelve a leer los datos.']);
})();
;
//#archivo js/games/dispersion-escena.js
// Ejercicios de «Dispersión y Comparación», «Números y Sucesiones» y «Ciencia y Sociedad» (Preicfes; spec
// 2026-11-25-preicfes-estructura). Armazones en figura-kit, conteo-escena, logica-kit y proposiciones-escena. La escena no dice el
// resultado mientras se responde.
(() => {
  const neutro = ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.'], N = x => Math.round(x * 100) / 100, sum = d => d.reduce((a, b) => a + b, 0);
  const EJE = (K, hi, y, paso = 1, lo = 0) => { const X = x => 24 + (x - lo) / (hi - lo) * 292; let h = K.l(24, y, 316, y, 'lm'); for (let i = lo; i <= hi; i += paso) h += K.l(X(i), y - 4, X(i), y + 4, 'lm') + K.t(X(i), y + 18, i, 's tm'); return [X, h]; };
  const puntos = (K, d, X, y, cls = 'fa') => { const n = {}; return d.map(x => { n[x] = (n[x] || 0) + 1; return K.c(X(x), y - 4 - n[x] * 13, 6, cls); }).join(''); };
  // ---------------------------------------------------------------------------------------------- rango, varianza, desviación
  // Punto de equilibrio: las desviaciones suman 0.  params { d, hi }
  XG.figura('desvios-cero', {
    ini: () => ({ m: 0 }), alto: () => 210, ms: 1000, pie: 'Mueve el punto de apoyo.', manijas: p => [{ k: 'm', min: 0, max: p.hi, paso: 1, et: 'apoyo' }], ok: (v, p) => v.m * p.d.length === sum(p.d), sol: p => ({ m: sum(p.d) / p.d.length }), texto: p => `${sum(p.d) / p.d.length}`,
    dib(v, K, p, f) { const [X, h] = EJE(K, p.hi, 92, p.hi > 12 ? 2 : 1), s = sum(p.d.map(x => x - v.m)); return h + puntos(K, p.d, X, 92) + K.l(X(v.m), 92, X(v.m), 70, 'lg d') + K.p([[X(v.m), 115], [X(v.m) - 8, 129], [X(v.m) + 8, 129]], 'fg') + K.f(f, K.t(170, 148, `desviaciones: ${s > 0 ? '+' : ''}${N(s)}`, 'b')); },
    aviso: (v, p) => (v.m * p.d.length < sum(p.d) ? 'Las desviaciones de la derecha pesan más.' : 'Las desviaciones de la izquierda pesan más.'), bien: (v) => `Alrededor de ${v.m} las desviaciones suman 0: es el promedio.`,
  });
  // Cambia el dato mayor hasta un rango pedido.  params { d (sin el mayor), rango, hi }
  XG.figura('mueve-rango', {
    ini: p => ({ x: Math.max(...p.d) }), alto: () => 190, ms: 900, pie: 'Mueve el dato mayor.', manijas: p => [{ k: 'x', min: Math.max(...p.d), max: p.hi, paso: 1, et: 'dato mayor' }], ok: (v, p) => v.x - Math.min(...p.d) === p.rango, sol: p => ({ x: Math.min(...p.d) + p.rango }), texto: p => `${Math.min(...p.d) + p.rango}`,
    dib(v, K, p, f) { const [X, h] = EJE(K, p.hi, 92, p.hi > 12 ? 2 : 1); return h + puntos(K, p.d, X, 92) + K.c(X(v.x), 75, 6, 'ff') + K.f(f, K.l(X(Math.min(...p.d)), 120, X(v.x), 120, 'la gr') + K.t(170, 138, `${N(v.x)} − ${Math.min(...p.d)} = ${N(v.x - Math.min(...p.d))}`, 'b')); },
    aviso: (v, p) => (v.x === p.rango ? 'Ese es el rango: falta contarlo desde el dato menor.' : v.x - Math.min(...p.d) < p.rango ? 'Con ese dato el rango es menor.' : 'Con ese dato el rango es mayor.'), bien: (v, p) => `De ${Math.min(...p.d)} a ${v.x} hay ${p.rango}.`,
  });
  XG.renglones('varianza-pasos', { w: 80, x: 280 });
  XG.frases('mas-disperso');
  XG.renglones('suma-igual', { w: 84, x: 278 });
  XG.renglones('elige-regular', { w: 92, x: 276 });
  XG.ascensor('sube-varianza', 60, 1, neutro);
  // --------------------------------------------------------------------------------------------------- percentiles y cajas
  const mediana = d => (d.length % 2 ? d[(d.length - 1) / 2] : (d[d.length / 2 - 1] + d[d.length / 2]) / 2), cuart = d => { const m = Math.floor(d.length / 2); return [mediana(d.slice(0, m)), mediana(d), mediana(d.slice(-m))]; };
  // Arma la caja de unos datos ordenados.  params { d, hi }
  XG.figura('arma-caja', {
    ini: () => ({ a: 0, b: 0, c: 0 }), alto: () => 300, ms: 1000, pie: 'Mueve los tres cortes.', manijas: p => [['a', 'primer cuartil'], ['b', 'mediana'], ['c', 'tercer cuartil']].map(([k, et]) => ({ k, min: 0, max: p.hi, paso: 1, et })),
    ok(v, p) { const q = cuart(p.d); return v.a === q[0] && v.b === q[1] && v.c === q[2]; }, sol(p) { const [a, b, c] = cuart(p.d); return { a, b, c }; }, texto: p => cuart(p.d).join(', '),
    dib(v, K, p, f) { const [X, h] = EJE(K, p.hi, 84, p.hi > 12 ? 2 : 1), lo = Math.min(...p.d), hi = Math.max(...p.d); return h + puntos(K, p.d, X, 84) + K.f(f, K.l(X(lo), 124, X(hi), 124, 'gr') + K.r(X(Math.min(v.a, v.c)), 110, Math.abs(X(v.c) - X(v.a)), 28, 'fa', 2) + K.l(X(v.b), 110, X(v.b), 138, 'lg gr')); },
    aviso(v, p) { const q = cuart(p.d); return v.b !== q[1] ? 'La mediana deja la misma cantidad de datos a cada lado.' : v.a !== q[0] ? 'El primer cuartil es la mediana de la mitad de abajo.' : 'El tercer cuartil es la mediana de la mitad de arriba.'; }, bien: (v) => `Cuartiles ${v.a}, ${v.b} y ${v.c}.`,
  });
  const caja = (K, q, X, y, cls) => K.l(X(q[0]), y, X(q[4]), y, 'gr') + K.l(X(q[0]), y - 8, X(q[0]), y + 8, 'gr') + K.l(X(q[4]), y - 8, X(q[4]), y + 8, 'gr') + K.r(X(q[1]), y - 12, X(q[3]) - X(q[1]), 24, cls, 2) + K.l(X(q[2]), y - 12, X(q[2]), y + 12, 'lg gr');
  XG.renglones('lee-caja', { w: 72, x: 282, y0: 118, fondo(K, p) { const [X, h] = EJE(K, p.hi, 58, p.paso); return h + caja(K, p.q, X, 26, 'fa'); } });
  XG.renglones('compara-cajas', { w: 72, x: 282, y0: 148, fondo(K, p) { const [X, h] = EJE(K, p.hi, 92, p.paso); return h + caja(K, p.A, X, 20, 'fa') + caja(K, p.B, X, 60, 'ff') + K.t(10, 24, 'A', 'b ta', 'start') + K.t(10, 64, 'B', 'b tf', 'start'); } });
  // Cuántos quedan por debajo de un percentil.  params { n, pc, max }
  XG.figura('percentil-puesto', {
    ini: () => ({ k: 0 }), alto: () => 190, ms: 900, pie: 'Mueve cuántos quedan por debajo.', manijas: p => [{ k: 'k', min: 0, max: p.n, paso: p.paso || 1, et: 'por debajo' }], ok: (v, p) => v.k * 100 === p.n * p.pc, sol: p => ({ k: p.n * p.pc / 100 }), texto: p => `${p.n * p.pc / 100}`,
    dib(v, K, p, f) { const w = 292 * v.k / p.n; return K.r(24, 40, 292, 34, 'fc', 3) + K.r(24, 40, w, 34, 'fa', 3) + K.t(24, 30, '0', 's tm') + K.t(316, 30, `${p.n} personas`, 's tm', 'end') + K.f(f, K.t(170, 104, `${N(v.k)} de ${p.n}: ${N(v.k / p.n * 100)} %`, 'b')); },
    aviso: (v, p) => (v.k === p.pc ? 'El percentil es un porcentaje, no el número de personas.' : v.k * 100 < p.n * p.pc ? 'Son menos que ese porcentaje.' : 'Son más que ese porcentaje.'), bien: (v, p) => `${v.k} de ${p.n} es el ${p.pc} %.`,
  });
  XG.frases('dice-la-caja');
  XG.ascensor('sube-percentil', 100, 2, neutro);
  // ------------------------------------------------------------------------------------------------------------ correlación
  // Predice con la tendencia.  params { pts, m, b, x, tol, hx, hy }
  XG.figura('predice-nube', {
    ini: () => ({ y: 0 }), alto: () => 224, ms: 1000, pie: 'Mueve la predicción.', manijas: p => [{ k: 'y', min: 0, max: p.hy, paso: 1, et: 'predicción' }], ok: (v, p) => Math.abs(v.y - (p.m * p.x + p.b)) <= p.tol, sol: p => ({ y: p.m * p.x + p.b }), texto: p => `cerca de ${p.m * p.x + p.b}`,
    dib(v, K, p, f) { const X = x => 36 + x / p.hx * 280, Y = y => 140 - y / p.hy * 124; return K.l(36, 140, 320, 140, 'lm') + K.l(36, 10, 36, 140, 'lm') + p.pts.map(([x, y]) => K.c(X(x), Y(y), 5, 'fa')).join('') + K.l(X(p.x), 140, X(p.x), 12, 'lm d') + K.t(X(p.x), 156, p.x, 's tm') + K.c(X(p.x), Y(v.y), 7, 'ff') + [p.hy / 2, p.hy].map(y => K.t(30, Y(y) + 4, y, 's tm', 'end')).join('') + K.f(f, K.l(X(0), Y(p.b), X(p.hx), Y(p.m * p.hx + p.b), 'lg d')); },
    aviso: (v, p) => (v.y < p.m * p.x + p.b ? 'Queda por debajo de la tendencia.' : 'Queda por encima de la tendencia.'), bien: (v, p) => `La tendencia pasa cerca de ${p.m * p.x + p.b}.`,
  });
  // El punto que se sale de la tendencia.  params { pts: [[x, y]], raro, hx, hy }
  const PX = (p, q) => [40 + q[0] / p.hx * 264, 150 - q[1] / p.hy * 130];
  XG.marca('punto-raro', {
    sitios: p => p.pts.map(q => ({ x: PX(p, q)[0], y: PX(p, q)[1], w: 24, h: 24 })), cara: (K, p, i) => K.c(...PX(p, p.pts[i]), 5, 'fa'), alto: () => 176, nombre: (p, i) => `punto ${i + 1}`, fondo: K => K.l(30, 160, 320, 160, 'lm') + K.l(30, 8, 30, 160, 'lm'),
    sol: p => [p.raro], aviso: () => 'Ese sigue la tendencia de los demás, o falta uno: busca el que está lejos del grupo.', bien: p => p.ok, texto: p => `(${p.pts[p.raro].join(', ')})`, pie: 'Toca el punto que se sale.',
  });
  XG.renglones('signo-correlacion', { w: 92, x: 276 });
  XG.renglones('fuerza-r', { w: 116, x: 270 });
  XG.renglones('tercer-factor', { w: 130, x: 262 });
  XG.frases('causa-o-no');
  XG.ascensor('sube-nube', 60, 1, neutro);

  // ===================================================================================== Números y Sucesiones
  // Punto de una fracción en la recta.  params { n, d, hi }
  XG.figura('fraccion-recta', {
    ini: () => ({ k: 0 }), alto: () => 180, ms: 900, pie: 'Mueve el punto.', manijas: p => [{ k: 'k', min: 0, max: p.hi * p.partes, paso: 1, et: 'marcas' }], ok: (v, p) => v.k * p.d === p.n * p.partes, sol: p => ({ k: p.n * p.partes / p.d }), texto: p => `${p.n * p.partes / p.d} marcas`,
    dib(v, K, p, f) { const T = p.hi * p.partes, X = k => 30 + k / T * 280; let h = K.l(30, 60, 310, 60, 'gr'); for (let i = 0; i <= T; i++) h += K.l(X(i), i % p.partes ? 55 : 50, X(i), i % p.partes ? 65 : 70, 'lm') + (i % p.partes ? '' : K.t(X(i), 86, i / p.partes, 's')); return h + K.c(X(v.k), 60, 7, 'ff') + K.t(170, 24, p.et, 'b') + K.f(f, K.t(170, 110, `${N(v.k)} de ${p.partes}: ${N(v.k / p.partes)}`, 'b')); },
    aviso: (v, p) => (v.k * p.d < p.n * p.partes ? 'Ese punto vale menos.' : 'Ese punto vale más.'), bien: (v, p) => `${v.k} marcas de ${p.partes} por unidad.`,
  });
  // Exponente de una notación científica.  params { m, et, e, lo, hi }
  const SUP = n => [...String(n)].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  XG.figura('coma-cientifica', {
    ini: () => ({ e: 0 }), alto: () => 170, ms: 900, pie: 'Mueve el exponente.', manijas: p => [{ k: 'e', min: p.lo, max: p.hi, paso: 1, et: 'exponente' }], ok: (v, p) => v.e === p.e, sol: p => ({ e: p.e }), texto: p => `${p.m} · 10${SUP(p.e)}`,
    dib(v, K, p, f) { const e = Math.round(v.e); return K.t(170, 40, p.et, 'B') + K.t(170, 84, `${p.m} · 10${SUP(e)}`, 'B ta') + K.f(f, K.t(170, 112, e === p.e ? 'son iguales' : 'no son iguales', 's tm')); },
    aviso: (v, p) => (Math.sign(v.e) !== Math.sign(p.e) ? 'Mira si el número es mayor que 10 o menor que 1.' : Math.abs(v.e) > Math.abs(p.e) ? 'Corriste la coma de más.' : 'A la coma le faltó correr.'), bien: (v, p) => `La coma corre ${Math.abs(p.e)} lugares.`,
  });
  XG.renglones('fraccion-decimal', { w: 76, x: 280 });
  XG.renglones('opera-cientifica', { w: 96, x: 272 });
  XG.frases('entre-los-dos');
  XG.renglones('a-que-conjunto', { w: 112, x: 270 });
  XG.ascensor('sube-fraccion', 100, 2, neutro);
  // Cuánto se cruzan dos grupos.  params { a, b, total, A, B, fuera }
  XG.figura('cruce-grupos', {
    ini: () => ({ k: 0 }), alto: () => 200, ms: 1000, pie: 'Mueve los que están en los dos.', manijas: p => [{ k: 'k', min: 0, max: Math.min(p.a, p.b), paso: 1, et: 'en los dos' }], ok: (v, p) => p.a + p.b - v.k + p.fuera === p.total, sol: p => ({ k: p.a + p.b + p.fuera - p.total }), texto: p => `${p.a + p.b + p.fuera - p.total}`,
    dib(v, K, p, f) { return K.r(20, 10, 300, 126, 'fn', 6) + K.c(130, 74, 50, 'fa') + K.c(210, 74, 50, 'fg') + K.t(28, 26, `${p.A}: ${p.a}`, 's ta', 'start') + K.t(312, 26, `${p.B}: ${p.b}`, 's tg', 'end') + K.t(170, 79, Math.round(v.k), 'b') + K.t(300, 128, p.fuera, 's tm') + K.f(f, K.t(112, 79, p.a - Math.round(v.k), 'b') + K.t(228, 79, p.b - Math.round(v.k), 'b')); },
    aviso(v, p) { const t = p.a + p.b - v.k + p.fuera; return t > p.total ? 'Así habría más personas que el total: se están contando dos veces.' : 'Así sobrarían personas sin ubicar.'; }, bien: (v, p) => `${p.a} + ${p.b} − ${v.k} + ${p.fuera} = ${p.total}.`,
  });
  // Zonas de dos conjuntos.  params { pide, zonas, mira: [por zona], ok }
  const ZN = [[104, 84, 'solo A'], [170, 84, 'A y B'], [236, 84, 'solo B'], [298, 146, 'fuera']];
  XG.marca('pinta-zona', {
    sitios: () => ZN.map(([x, y]) => ({ x, y, w: 44, h: 40 })), cara: (K, p, i, on) => K.t(ZN[i][0], ZN[i][1] + 6, on ? '✓' : '', 'b ta'), alto: () => 176, nombre: (p, i) => ZN[i][2], fondo: K => K.r(12, 8, 316, 160, 'fn', 8) + K.c(134, 84, 62, 'fa') + K.c(206, 84, 62, 'fg') + K.t(70, 30, 'A', 'b ta') + K.t(270, 30, 'B', 'b tg'),
    sol: p => p.zonas, aviso(on, p) { const i = on.findIndex((x, k) => x !== p.zonas.includes(k)); return p.mira[i]; }, bien: p => p.ok, texto: p => p.zonas.map(i => ZN[i][2]).join('; '), pie: 'Toca todas las zonas que cumplen.',
  });
  XG.rotula('llena-zonas', {
    slots: () => [{ x: 102, y: 84, w: 50, h: 38 }, { x: 170, y: 84, w: 46, h: 38 }, { x: 238, y: 84, w: 50, h: 38 }, { x: 290, y: 146, w: 50, h: 34 }], fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.map((m, i) => `${ZN[i][2]}: ${m}`).join('; '), alto: () => 176, fondo: (K, p) => K.r(12, 8, 316, 160, 'fn', 8) + K.c(134, 84, 62, 'fa') + K.c(206, 84, 62, 'fg') + K.t(66, 28, p.A, 's ta') + K.t(274, 28, p.B, 's tg'),
    aviso(q, p) { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; }, bien: p => p.ok,
  });
  XG.renglones('cuantos-conjunto', { w: 64, x: 284 });
  XG.frases('verdad-conjuntos');
  XG.ascensor('sube-conjunto', 60, 1, neutro);
  // Qué término vale lo pedido.  params { a, d (suma) | r (razón), meta, max }
  const term = (p, n) => (p.r ? p.a * p.r ** (n - 1) : p.a + p.d * (n - 1)), cual = p => { let n = 1; while (n < p.max && Math.abs(term(p, n) - p.meta) > 1e-9) n++; return n; };
  XG.figura('que-termino', {
    ini: () => ({ n: 1 }), alto: () => 176, ms: 900, pie: 'Mueve el lugar.', manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: 'lugar' }], ok: (v, p) => Math.abs(term(p, v.n) - p.meta) < 1e-9, sol: p => ({ n: cual(p) }), texto: p => `el lugar ${cual(p)}`,
    dib(v, K, p, f) { const n = Math.round(v.n); return [1, 2, 3].map(i => K.r(28 + (i - 1) * 62, 30, 54, 38, 'fa', 5) + K.t(55 + (i - 1) * 62, 55, N(term(p, i)), 'b')).join('') + K.t(224, 55, '…', 'b') + K.r(246, 30, 66, 38, 'ff', 5) + K.t(279, 55, p.meta, 'b') + K.t(279, 84, `lugar ${n}`, 's tm') + K.f(f, K.t(170, 110, `en el lugar ${n} está ${N(term(p, n))}`, 's')); },
    aviso(v, p) { return `En el lugar ${v.n} está ${N(term(p, v.n))}.`; }, bien: (v, p) => `En el lugar ${v.n} está ${p.meta}.`,
  });
  XG.renglones('suma-o-multiplica', { w: 108, x: 272 });
  XG.renglones('se-acerca-a', { w: 76, x: 280 });
  XG.renglones('lugar-lejano', { w: 76, x: 280 });
  XG.frases('tiene-limite');
  // Cuántas mitades hasta que falte a lo sumo 1/tope.  params { tope, max }
  XG.figura('mitades-faltan', {
    ini: () => ({ n: 0 }), alto: () => 176, ms: 1000, pie: 'Mueve cuántos pasos.', manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: 'pasos' }], ok: (v, p) => v.n === Math.ceil(Math.log2(p.tope)), sol: p => ({ n: Math.ceil(Math.log2(p.tope)) }), texto: p => `${Math.ceil(Math.log2(p.tope))} pasos`,
    dib(v, K, p, f) { const n = Math.round(v.n); return K.l(30, 60, 310, 60, 'lm') + K.t(30, 84, '0', 's') + K.t(310, 84, 'meta', 's') + [1, 2, 3].map(i => K.c(30 + 280 * (1 - 0.5 ** i), 60, 4, 'fa')).join('') + K.f(f, K.r(30, 54, 280 * (1 - 0.5 ** n), 12, 'fg', 2) + K.t(170, 110, n ? `falta 1/${2 ** n}` : 'falta todo', 'b')); },
    aviso: (v, p) => (2 ** v.n < p.tope ? `Con ${v.n} todavía falta ${v.n ? `1/${2 ** v.n}` : 'todo'}.` : 'Ya alcanzaba con menos pasos.'), bien: (v) => `Falta 1/${2 ** v.n}.`,
  });
  XG.ascensor('sube-sucesion', 100, 2, neutro);

  // ======================================================================================== Ciencia y Sociedad
  XG.renglones('riesgo-grupos', { w: 84, x: 278 });
  XG.renglones('solida-o-no', { w: 100, x: 276 });
  XG.frases('buena-evidencia');
  // Huella: cuántos para compensar.  params { gasta, cada, max, et, u }
  XG.figura('compensa-justo', {
    ini: () => ({ n: 0 }), alto: () => 170, ms: 900, pie: 'Mueve la cantidad.', manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: p.et }], ok: (v, p) => v.n * p.cada === p.gasta, sol: p => ({ n: p.gasta / p.cada }), texto: p => `${p.gasta / p.cada} ${p.et}`,
    dib(v, K, p, f) { const u = 270 / (p.max * p.cada), n = Math.round(v.n), w = p.cada * u; return K.r(30, 22, p.gasta * u, 26, 'ff', 2) + K.t(34, 40, `${p.gasta} ${p.u}`, 's', 'start') + Array.from({ length: n }, (_, i) => K.r(30 + i * (f ? w : 5), 58, f ? Math.max(2, w - 1) : 4, 26, 'fa', 1)).join('') + K.f(f, K.t(170, 104, `${n} · ${p.cada} = ${n * p.cada} ${p.u}`, 'b')); },
    aviso: (v, p) => (v.n * p.cada < p.gasta ? 'No alcanza.' : 'Sobra: se puede con menos.'), bien: (v, p) => `${v.n} por ${p.cada}: ${p.gasta} ${p.u}.`,
  });
  XG.ascensor('sube-evidencia', 100, 2, neutro);
})();
;
//#archivo js/games/conjuntos-escena.js
// Ejercicios de «Conjuntos» (pu-cj-1 y pu-cj-2) con las escenas de la explicación: los círculos y sus zonas, y las barras que se solapan.
// Armazones en figura-kit, logica-kit, conteo-escena (XG.cuenta, XG.ascensor) y proposiciones-escena (XG.renglones, XG.frases).
(() => {
  const R = Math.round, idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const neutro = ['Se pasó: algo se contó dos veces o de sobra.', 'Le faltó: algo quedó sin contar.'];
  // Dos círculos: a = solo A, i = los dos, b = solo B, o = afuera.  Centro (x, y), radio r, separados d a cada lado.
  const zona = (k, x, y, r, d) => { const h = Math.sqrt(r * r - d * d), u = y - h, v = y + h, A = `A${r} ${r} 0`; return k === 'a' ? `M${x} ${u} ${A} 1 0 ${x} ${v} ${A} 0 1 ${x} ${u} Z` : k === 'i' ? `M${x} ${u} ${A} 0 0 ${x} ${v} ${A} 0 0 ${x} ${u} Z` : `M${x} ${u} ${A} 1 1 ${x} ${v} ${A} 0 0 ${x} ${u} Z`; };
  const pz = (k, cls, ...g) => `<path class="xf ${cls}" d="${zona(k, ...g)}"/>`;
  const mini = (K, ks, x, y) => K.r(x - 62, y - 30, 124, 60, ks.includes('o') ? 'fa' : 'fc', 6) + ['a', 'i', 'b'].map(k => pz(k, ks.includes(k) ? 'fa' : 'fop', x, y, 23, 13)).join('') + K.c(x - 13, y, 23, 'fn') + K.c(x + 13, y, 23, 'fn') + K.t(x - 50, y - 14, 'A', 's') + K.t(x + 50, y - 14, 'B', 's');
  const venn = K => K.r(16, 8, 308, 168, 'fc', 10) + K.c(130, 92, 66, 'fa') + K.c(210, 92, 66, 'fg');

  // ----------------------------------------------------------------------------------------------------- pu-cj-1 · operaciones y Venn
  const DON = (x, y) => { if (x < 16 || x > 324 || y < 8 || y > 176) return -1; const a = Math.hypot(x - 130, y - 92) <= 66, b = Math.hypot(x - 210, y - 92) <= 66; return a && b ? 1 : a ? 0 : b ? 2 : 3; };
  const SITIO = [[[92, 68], [92, 112]], [[170, 70], [170, 114]], [[248, 68], [248, 112]], [[46, 152], [294, 152]]], NZ = ['solo en A', 'en los dos', 'solo en B', 'afuera'];
  XG.figura('ubica-cada', {
    ini: p => Object.assign({}, ...p.els.map((_, i) => ({ [`x${i}`]: 50 + i * 60, [`y${i}`]: 206 }))),
    manijas: p => p.els.map((e, i) => ({ k: [`x${i}`, `y${i}`], min: [20, 16], max: [320, 206], paso: 2, rot: () => e.t, en: v => [v[`x${i}`], v[`y${i}`]], de: (x, y) => [x, y] })),
    ok: (v, p) => p.els.every((e, i) => DON(v[`x${i}`], v[`y${i}`]) === e.z),
    sol: p => { const n = [0, 0, 0, 0]; return Object.assign({}, ...p.els.map((e, i) => { const [x, y] = SITIO[e.z][n[e.z]++]; return { [`x${i}`]: x, [`y${i}`]: y }; })); },
    texto: p => p.els.map(e => `${e.t} ${NZ[e.z]}`).join('; '), alto: () => 226, ms: 500, pie: 'Arrastra cada número a su zona.',
    dib: (v, K, p, f) => venn(K) + K.t(60, 30, p.a, 's ta') + K.t(280, 30, p.b, 's tg') + (f ? p.els.map((e, i) => { const x = v[`x${i}`], y = v[`y${i}`]; return K.f(f, K.c(x, y, 16, DON(x, y) === e.z ? 'fo' : 'ff') + K.t(x, y + 5, e.t, 'b')); }).join('') : ''),
    aviso(v, p) { const f = p.els.find((e, i) => DON(v[`x${i}`], v[`y${i}`]) < 0); if (f) return `El ${f.t} quedó fuera del recuadro: todos van en alguna zona.`; const i = p.els.findIndex((e, k) => DON(v[`x${k}`], v[`y${k}`]) !== e.z); return `El ${p.els[i].t} quedó ${NZ[DON(v[`x${i}`], v[`y${i}`])]}: ${p.pr}`; }, bien: (v, p) => 'Cada número cayó en una sola zona.',
  });
  const ORD = ['o', 'a', 'i', 'b'], PZ = { o: [46, 152], a: [100, 92], i: [170, 92], b: [240, 92] };
  XG.marca('pinta-operacion', {
    sitios: () => ORD.map(k => ({ x: PZ[k][0], y: PZ[k][1], w: 36, h: 34 })), alto: () => 184, nombre: (p, i) => ['afuera', 'solo A', 'los dos', 'solo B'][i],
    cara: (K, p, i, on) => { const k = ORD[i]; return (k === 'o' ? K.r(16, 8, 308, 168, on ? 'fa' : 'fc', 10) : pz(k, 'fop', 170, 92, 66, 40) + pz(k, on ? 'fa' : 'fn', 170, 92, 66, 40)) + (k === 'b' ? K.t(66, 34, 'A', 'b ta') + K.t(274, 34, 'B', 'b tg') : '') + `<rect class="caja" x="${PZ[k][0] - 18}" y="${PZ[k][1] - 17}" width="36" height="34" rx="10"/>` + K.t(PZ[k][0], PZ[k][1] + 6, on ? '✓' : '·', 'b'); },   // la caja va encima: la zona la taparía
    sol: p => idx(4, i => p.zonas.includes(ORD[i])), aviso(on, p) { return p.mira[ORD[on.findIndex((x, i) => x !== p.zonas.includes(ORD[i]))]]; }, bien: p => p.ok, texto: p => p.texto, pie: 'Toca las zonas.',
  });
  XG.rotula('nombra-dibujo', {
    slots: () => [0, 1, 2, 3].map(i => ({ x: 88 + (i % 2) * 164, y: 84 + Math.floor(i / 2) * 100, w: 92, h: 32 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: () => 204, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => p.ks.map((ks, i) => mini(K, ks, 88 + (i % 2) * 164, 34 + Math.floor(i / 2) * 100)).join(''),
  });
  XG.cuenta('zonas-y-total', 66, K => K.c(150, 32, 30, 'fa') + K.c(190, 32, 30, 'fg') + K.t(112, 20, 'A', 's ta', 'end') + K.t(228, 20, 'B', 's tg', 'start'));
  XG.frases('ciertas-siempre');
  XG.marca('elementos-de', {
    sitios: p => p.nums.map((_, i) => ({ x: 38 + (i % 5) * 66, y: 34 + Math.floor(i / 5) * 60, w: 56, h: 48 })), cara: (K, p, i) => K.t(38 + (i % 5) * 66, 41 + Math.floor(i / 5) * 60, p.nums[i], 'b'), alto: () => 128,
    sol: p => idx(p.nums.length, i => p.si(p.nums[i])), aviso(on, p) { const i = on.findIndex((x, k) => x && !p.si(p.nums[k])); return i < 0 ? 'Falta otro: recorre los de A uno por uno.' : !p.A.includes(p.nums[i]) ? `El ${p.nums[i]} no está en A, y de A se parte.` : `El ${p.nums[i]} está en A, pero es de los que se quitan.`; }, bien: p => p.ok, texto: p => p.nums.filter(p.si).join(', '), pie: 'Toca los elementos que quedan.',
  });
  XG.frases('misma-zona');
  XG.ascensor('sube-union', 40, 1, neutro);

  // -------------------------------------------------------------------------------------------------------------- pu-cj-2 · encuestas
  XG.rotula('llena-encuesta', {
    slots: () => [{ x: 98, y: 92, w: 46 }, { x: 170, y: 92, w: 44 }, { x: 242, y: 92, w: 46 }, { x: 46, y: 154, w: 46, h: 34 }].map(s => ({ h: 40, ...s })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 184, fondo: (K, p) => venn(K) + K.t(60, 28, p.a, 's ta') + K.t(280, 28, p.b, 's tg'),
    aviso: (q, p) => { const i = [1, 0, 2, 3].find(k => q[k][0] !== p.metas[k]); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; }, bien: p => p.ok,   // se llena desde el centro
  });
  XG.figura('corre-solape', {
    ini: () => ({ s: 0 }), manijas: p => [{ k: 's', min: 0, max: p.b, paso: 1, rot: v => R(v.s), en: v => [24 + (p.a + p.b - v.s) * 290 / (p.a + p.b), 118], de: x => p.a + p.b - (x - 24) * (p.a + p.b) / 290 }], ok: (v, p) => p.a + p.b - v.s + p.n === p.T, sol: p => ({ s: p.a + p.b + p.n - p.T }), texto: p => `${p.a + p.b + p.n - p.T}`, alto: () => 168, ms: 900, pie: 'Corre la barra de abajo: la ficha dice cuántos se solapan.',
    dib(v, K, p, f) { const u = 290 / (p.a + p.b), xb = 24 + (p.a - v.s) * u; return K.r(24, 40, p.a * u, 34, 'fa') + K.t(30, 62, `${p.na}: ${p.a}`, 's', 'start') + K.r(xb, 84, p.b * u, 34, 'fg') + K.t(xb + 8, 106, `${p.nb}: ${p.b}`, 's', 'start') + (v.s > 0.3 ? K.r(xb, 40, v.s * u, 78, 'ff d') : '') + K.f(f, K.l(24 + (p.T - p.n) * u, 26, 24 + (p.T - p.n) * u, 128, 'lo gr') + K.t(24 + (p.T - p.n) * u, 20, `${p.T - p.n} hacen alguna`, 's')); },
    aviso: (v, p) => `Así harían algo ${p.a + p.b - v.s}, y con los ${p.n} que no hacen ninguna serían ${p.a + p.b - v.s + p.n} personas.`, bien: (v, p) => `${p.a} + ${p.b} − ${v.s} = ${p.T - p.n}.`,
  });
  const C3 = [[138, 66], [202, 66], [170, 120]], tres = (K, p) => K.c(...C3[0], 54, 'fa') + K.c(...C3[1], 54, 'fg') + K.c(...C3[2], 54, 'ff') + K.t(76, 22, p.e[0], 's ta', 'end') + K.t(264, 22, p.e[1], 's tg', 'start') + K.t(232, 164, p.e[2], 's tf', 'start');
  const Z3 = [[170, 46], [133, 102], [207, 102], [104, 54], [236, 54], [170, 152], [170, 80], [40, 140]];
  XG.rotula('tres-circulos', {
    slots: () => Z3.slice(0, 6).map(([x, y]) => ({ x, y, w: 36, h: 32 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 178, fondo: (K, p) => tres(K, p) + K.t(170, 87, p.c, 'b'), aviso: avisa, bien: p => p.ok,
  });
  XG.marca('pinta-tres', {
    sitios: () => Z3.map(([x, y]) => ({ x, y, w: 32, h: 30 })), cara: (K, p, i, on) => K.t(Z3[i][0], Z3[i][1] + 6, on ? '✓' : '·', 'b'), alto: () => 180, nombre: (p, i) => ['A y B', 'A y C', 'B y C', 'solo A', 'solo B', 'solo C', 'los tres', 'ninguno'][i], fondo: (K, p) => tres(K, p),
    sol: p => p.zonas, aviso(on, p) { return p.mira[on.findIndex((x, i) => x !== p.zonas.includes(i))]; }, bien: p => p.ok, texto: p => p.texto, pie: 'Toca todas las zonas que cumplen.',
  });
  XG.rotula('lee-encuesta', {
    slots: p => p.metas.map((_, i) => ({ x: 306, y: 26 + i * 48, w: 52, h: 38 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.map((m, i) => `${p.et[i]}: ${m}`).join('; '), alto: () => 196, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.r(4, 34, 156, 130, 'fc', 8) + K.c(62, 94, 42, 'fa') + K.c(102, 94, 42, 'fg') + K.t(24, 52, 'A', 's ta') + K.t(140, 52, 'B', 's tg') + [[40, 94], [82, 94], [124, 94], [24, 152]].map(([x, y], i) => K.t(x, y + (i < 3 ? 6 : 0), p.z[i], 'b')).join('') + p.et.map((t, i) => K.t(274, 31 + i * 48, t, 's', 'end')).join(''),
  });
  XG.cuenta('desde-los-totales', 62, (K, p) => K.c(150, 30, 28, 'fa') + K.c(190, 30, 28, 'fg') + K.t(112, 35, p.a, 's ta', 'end') + K.t(228, 35, p.b, 's tg', 'start'));
  XG.cuenta('porciento-comun', 62, (K, p) => K.c(150, 30, 28, 'fa') + K.c(190, 30, 28, 'fg') + K.t(112, 35, p.a, 's ta', 'end') + K.t(228, 35, p.b, 's tg', 'start'));
  XG.ascensor('sube-encuesta', 60, 1, neutro);
})();
;
//#archivo js/games/numeros-escena.js
// Ejercicios de «Teoría de números» (pu-nu-1 a pu-nu-3) con las escenas de la explicación: el árbol de primos, los criterios, los saltos que
// coinciden, las baldosas y los residuos. Armazones en figura-kit, logica-kit, conteo-escena y proposiciones-escena.
(() => {
  const R = Math.round, idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f), cifras = n => [...String(n)].reduce((a, c) => a + +c, 0);
  const divisor = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return d; return 0; }, primo = n => n > 1 && !divisor(n);
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const neutro = ['Se pasó. Vuelve a hacer la cuenta.', 'Le faltó. Vuelve a hacer la cuenta.'];
  const G3 = i => [62 + (i % 3) * 108, 34 + Math.floor(i / 3) * 60], G5 = i => [38 + (i % 5) * 66, 34 + Math.floor(i / 5) * 60];

  // ------------------------------------------------------------------------------------------------- pu-nu-1 · primos y divisibilidad
  XG.marca('toca-primos', {
    sitios: p => p.nums.map((_, i) => ({ x: G3(i)[0], y: G3(i)[1], w: 92, h: 48 })), cara: (K, p, i) => K.t(G3(i)[0], G3(i)[1] + 7, p.nums[i], 'b'), alto: () => 128, sol: p => idx(p.nums.length, i => primo(p.nums[i])),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !primo(p.nums[k])), n = p.nums[i]; return i < 0 ? 'Falta otro que solo se acomoda en una fila.' : n === 1 ? 'El 1 tiene un solo divisor: no es primo.' : `El ${n} se acomoda en filas: ${divisor(n)} · ${n / divisor(n)}.`; }, bien: p => p.ok, texto: p => p.nums.filter(primo).join(', '), pie: 'Toca todos los primos.',
  });
  XG.rotula('arbol-primos', {
    slots: () => [[84, 58], [178, 58], [132, 108], [226, 108], [180, 158], [274, 158]].map(([x, y]) => ({ x, y, w: 48, h: 36 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.filter((_, i) => i !== 1 && i !== 3).join(' · '), alto: () => 180, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.t(131, 26, p.n, 'B ta') + [[131, 30, 58], [178, 76, 108], [226, 126, 158]].map(([x, a, y]) => K.l(x - 8, a, x - 38, y - 20, 'lm') + K.l(x + 8, a, x + 38, y - 20, 'lm')).join(''),
  });
  XG.cuenta('opciones-divisor', 56, (K, p) => K.t(170, 38, p.s, 'B ta'));
  XG.marca('cifra-que-falta', {
    sitios: () => Array.from({ length: 10 }, (_, i) => ({ x: G5(i)[0], y: G5(i)[1] + 40, w: 56, h: 44 })), cara: (K, p, i) => K.t(G5(i)[0], G5(i)[1] + 46, i, 'b'), alto: () => 162, fondo: (K, p) => K.t(170, 30, `${p.a} _`, 'B ta'), nombre: (p, i) => `cifra ${i}`,
    sol: p => idx(10, d => (p.a.replace(/\D/g, '') * 10 + d) % p.by === 0), aviso(on, p) { const n = d => p.a.replace(/\D/g, '') * 10 + d, i = on.findIndex((x, d) => x && n(d) % p.by); return i < 0 ? 'Falta otra cifra que también sirve.' : i % 2 ? `Con ${i} queda impar.` : `Con ${i} las cifras suman ${cifras(n(i))}, que no es múltiplo de 3.`; }, bien: p => p.ok, texto: p => idx(10, d => (p.a.replace(/\D/g, '') * 10 + d) % p.by === 0).join(' y '), pie: 'Toca todas las cifras que sirven.',
  });
  const CX = j => 130 + j * 56, CY = i => 60 + i * 50;
  XG.marca('tabla-criterios', {
    sitios: p => p.f.flatMap((_, i) => p.c.map((_, j) => ({ x: CX(j), y: CY(i), w: 48, h: 42 }))), cara: (K, p, k, on) => K.t(CX(k % p.c.length), CY(Math.floor(k / p.c.length)) + 6, on ? '✓' : '·', 'b'), alto: p => CY(p.f.length - 1) + 28, nombre: (p, k) => `${p.f[Math.floor(k / p.c.length)]} entre ${p.c[k % p.c.length]}`,
    fondo: (K, p) => K.t(50, 22, 'entre', 's tm') + p.c.map((c, j) => K.t(CX(j), 24, c, 'b ta')).join('') + p.f.map((n, i) => K.t(84, CY(i) + 6, n, 'b', 'end')).join(''),
    sol: p => idx(p.f.length * p.c.length, k => p.f[Math.floor(k / p.c.length)] % p.c[k % p.c.length] === 0), aviso(on, p) { const m = p.c.length, k = on.findIndex((x, k) => x !== (p.f[Math.floor(k / m)] % p.c[k % m] === 0)), n = p.f[Math.floor(k / m)], d = p.c[k % m]; return d === 3 || d === 9 ? `Las cifras de ${n} suman ${cifras(n)}: ¿es múltiplo de ${d}?` : d === 4 ? `Las dos últimas cifras de ${n} son ${String(n % 100).padStart(2, '0')}: ¿es múltiplo de 4?` : `Mira en qué termina ${n}.`; }, bien: p => p.ok, texto: p => p.f.map(n => `${n} entre ${p.c.filter(d => n % d === 0).join(', ')}`).join('; '), pie: 'Toca las casillas en las que la división es exacta.',
  });
  XG.frases('siempre-multiplo'); XG.frases('basta-con');
  XG.ascensor('sube-divisores', 40, 1, neutro);

  // ------------------------------------------------------------------------------------------------------------- pu-nu-2 · MCM y MCD
  XG.figura('saltos-cada-una', {
    ini: () => ({ x: 1, y: 1 }), manijas: p => [{ k: 'x', min: 1, max: p.max, paso: 1, et: `saltos de la que avanza ${p.a}` }, { k: 'y', min: 1, max: p.max, paso: 1, et: `saltos de la que avanza ${p.b}` }], ok: (v, p) => { for (let t = p.a; ; t += p.a) if (t % p.b === 0) return v.x * p.a === t && v.y * p.b === t; }, sol(p) { for (let t = p.a; ; t += p.a) if (t % p.b === 0) return { x: t / p.a, y: t / p.b }; }, texto(p) { for (let t = p.a; ; t += p.a) if (t % p.b === 0) return `${t / p.a} y ${t / p.b} saltos, en el ${t}`; }, alto: () => 206, ms: 1100, pie: 'Mueve los saltos de cada rana.',
    dib(v, K, p, f) { const M = Math.max(p.a, p.b) * p.max, X = t => 20 + t * 300 / M; return [[p.a, v.x, 40, 'la', 'fA', 'ta'], [p.b, v.y, 86, 'lg', 'fG', 'tg']].map(([m, n, y, l, c, tc]) => { let h = K.l(X(0), y, X(M), y, 'lm') + K.c(X(0), y, 5, c) + K.t(X(M), y - 24, `de ${m} en ${m}`, `s ${tc}`, 'end'), k = f * n; for (let i = 0; i < Math.floor(k + 1e-6); i++) h += `<path class="xl ${l}" d="M${K.n(X(i * m))} ${y} Q${K.n(X((i + 0.5) * m))} ${y - 20} ${K.n(X((i + 1) * m))} ${y}"/>`; return h + (f >= 1 ? K.c(X(R(n) * m), y, 5, c) + K.t(X(R(n) * m), y + 18, R(n) * m, 's') : ''); }).join(''); },
    aviso: (v, p) => (v.x * p.a === v.y * p.b ? `Coinciden en el ${v.x * p.a}, pero ya habían coincidido antes.` : `Una llega al ${v.x * p.a} y la otra al ${v.y * p.b}: no es el mismo lugar.`), bien: (v, p) => `Las dos llegan al ${v.x * p.a}, y antes no coinciden.`,
  });
  XG.cuenta('paquetes-iguales', 56, K => Array.from({ length: 9 }, (_, i) => K.r(30 + i * 32, 4, 24, 18, 'fa', 5) + K.c(42 + i * 32, 38, 9, 'fg')).join(''));
  XG.rotula('exponentes-mcd', {
    slots: () => [[150, 118], [214, 118], [150, 178], [214, 178]].map(([x, y]) => ({ x, y: y - 14, w: 36, h: 32 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 192, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.t(170, 28, p.n[0], 'b ta') + K.t(170, 60, p.n[1], 'b tg') + [['MCD =', 122, ''], ['MCM =', 182, p.r]].map(([t, y, r]) => K.t(96, y, t, 'b', 'end') + K.t(122, y, '2', 'b') + K.t(176, y, '·', 'b') + K.t(189, y, '3', 'b') + K.t(240, y, r, 'b', 'start')).join(''),
  });
  XG.renglones('cual-de-los-dos', { w: 60, x: 306 });
  XG.figura('baldosa-mayor', {
    ini: () => ({ s: 1 }), manijas: p => [{ k: 's', min: 1, max: p.max, paso: 1, et: 'lado de la baldosa' }], ok: (v, p) => p.a % v.s === 0 && p.b % v.s === 0 && !idx(p.a + 1, d => d > v.s && p.a % d === 0 && p.b % d === 0).length, sol(p) { let m = 1; for (let d = 1; d <= p.a; d++) if (p.a % d === 0 && p.b % d === 0) m = d; return { s: m }; }, texto(p) { let m = 1; for (let d = 1; d <= p.a; d++) if (p.a % d === 0 && p.b % d === 0) m = d; return `lado ${m}`; }, alto: () => 192, ms: 1200, pie: 'Mueve el lado.',
    dib(v, K, p, f) { const u = Math.min(260 / p.b, 112 / p.a), x0 = 170 - p.b * u / 2, y0 = 12, s = R(v.s), nx = Math.floor(p.b / s), ny = Math.floor(p.a / s); let h = K.r(x0, y0, p.b * u, p.a * u, f >= 1 && (p.a % s || p.b % s) ? 'ff' : 'fc', 0); const n = f ? Math.ceil(f * nx * ny) : 1; for (let i = 0; i < n; i++) h += K.r(x0 + (i % nx) * s * u, y0 + Math.floor(i / nx) * s * u, s * u, s * u, 'fa', 0); return h + K.t(x0 - 8, y0 + p.a * u / 2 + 5, p.a, 's', 'end') + K.t(170, y0 + p.a * u + 16, p.b, 's'); },
    aviso: (v, p) => (p.b % v.s ? `A lo largo sobran ${p.b % v.s}.` : p.a % v.s ? `A lo ancho sobran ${p.a % v.s}.` : 'Cabe exacta, pero hay otra más grande que también.'), bien: (v, p) => `${p.b / v.s} por ${p.a / v.s} baldosas, sin cortar ninguna.`,
  });
  XG.cuenta('producto-mcd', 56, (K, p) => K.t(170, 36, p.s, 'b ta'));
  XG.cuenta('hora-del-cruce', 60, (K, p) => [[110, p.a, 'fa'], [230, p.b, 'fg']].map(([x, t, c]) => K.r(x - 46, 10, 92, 34, c, 8) + K.c(x - 24, 46, 7, 'fk') + K.c(x + 24, 46, 7, 'fk') + K.t(x, 32, t, 's')).join(''));
  XG.ascensor('sube-mcm', 120, 2, neutro);

  // -------------------------------------------------------------------------------------- pu-nu-3 · paridad, residuos y última cifra
  XG.frases('siempre-par');
  XG.figura('dos-residuos', {
    ini: p => ({ n: p.min }), manijas: p => [{ k: 'n', min: p.min, max: p.max, paso: 1, et: 'número' }], ok: (v, p) => p.c.every(([d, r]) => v.n % d === r), sol(p) { for (let n = p.min; n <= p.max; n++) if (p.c.every(([d, r]) => n % d === r)) return { n }; return null; }, texto(p) { for (let n = p.min; n <= p.max; n++) if (p.c.every(([d, r]) => n % d === r)) return `${n}`; return ''; }, alto: () => 182, ms: 900, pie: 'Mueve el número.',
    dib(v, K, p, f) { const n = R(v.n); return p.c.map(([d, r], k) => { const y = 14 + k * 58, q = Math.floor(n / d), g = Math.min(8, 300 / (n + q + 2)); let h = K.t(20, y, `en grupos de ${d}`, 's tm', 'start'), x = 24; for (let i = 0; i < n; i++) { if (f && i && i % d === 0) x += g * 0.9 * Math.min(1, f); h += K.c(x, y + 18, g * 0.4, f >= 1 && i >= q * d ? 'fF' : 'fA'); x += g; } return h + (f >= 1 ? K.t(320, y + 38, `sobran ${n % d}`, n % d === r ? 's to' : 's tf', 'end') : ''); }).join(''); },
    aviso: (v, p) => `El ${v.n} deja ${v.n % p.c[0][0]} entre ${p.c[0][0]} y ${v.n % p.c[1][0]} entre ${p.c[1][0]}.`, bien: (v, p) => `${v.n} cumple las dos condiciones.`,
  });
  XG.cuenta('opera-residuos', 50, (K, p) => K.t(170, 34, p.s, 'B ta'));
  XG.rotula('ciclo-ultima', {
    slots: p => p.metas.map((_, i) => ({ x: 84 + i * 56, y: 78, w: 48, h: 40 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 112, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => p.et.map((t, i) => K.t(28 + i * 56, 36, t, 'b ta')).join('') + K.t(28, 84, p.a, 'b') + K.l(6, 48, 336, 48, 'lm'),
  });
  const DIAS = ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'], ang = k => 90 - k * 360 / 7;
  XG.figura('rueda-semana', {
    ini: p => ({ k: p.hoy }), manijas: () => [{ k: 'k', min: 0, max: 6, paso: 1, r: 12, en: v => { const a = ang(v.k) * Math.PI / 180; return [170 + 46 * Math.cos(a), 104 - 46 * Math.sin(a)]; }, de: (x, y) => { const g = Math.atan2(104 - y, x - 170) * 180 / Math.PI; return Math.round(((90 - g + 360) % 360) / (360 / 7)) % 7; } }], ok: (v, p) => v.k === (p.hoy + p.n) % 7, sol: p => ({ k: (p.hoy + p.n) % 7 }), texto: p => DIAS[(p.hoy + p.n) % 7], alto: () => 208, ms: 1300, pie: 'Gira la aguja hasta el día.',
    dib(v, K, p, f) { const k = R(v.k); return K.c(170, 104, 94, 'fc') + DIAS.map((d, i) => { const [x, y] = K.at(170, 104, 74, ang(i)); return K.c(x, y, 19, i === p.hoy ? 'fg' : f >= 1 && i === k ? (k === (p.hoy + p.n) % 7 ? 'fo' : 'ff') : 'fn') + K.t(x, y + 4, d, 's'); }).join('') + K.l(170, 104, ...K.at(170, 104, 46, ang(v.k)), 'la gr') + K.c(170, 104, 6, 'fA') + K.t(20, 20, 'hoy', 's tg', 'start') + K.c(12, 16, 5, 'fG'); },
    aviso: (v, p) => `De ${DIAS[p.hoy]} a ${DIAS[v.k]} se avanzan ${(v.k - p.hoy + 7) % 7} días, además de las semanas completas.`, bien: p => 'Las semanas completas no cambian el día: solo cuenta lo que sobra.',
  });
  XG.cuenta('ultima-por-partes', 50, (K, p) => K.t(170, 34, p.s, 'B ta'));
  XG.cuenta('arma-dividendo', 50, (K, p) => K.t(170, 34, p.s, 'b ta'));
  XG.ascensor('sube-sobrante', 30, 1, neutro);
})();
;
//#archivo js/games/icf-cuentas-escena.js
// Preicfes · Matemáticas · mundo «Cuentas desde Cero» (spec 2026-12-01-preicfes-ma-cuentas): lo anterior a «Operar sin Miedo».
// Valor posicional, las cuatro operaciones por partes y múltiplos, divisores y primos. Ninguno dice el resultado mientras se
// responde; al comprobar, la escena ejecuta lo que armó el estudiante. Va después de conteo-escena.js y proposiciones-escena.js.
//   mc-bloques       params { c, d, u, et, metas, fichas, mira, ok }            (XG.cuenta: bloques de cien, de diez y sueltos)
//   mc-ruedas        params { meta, frase, n }                                  v { m?, c, d, u }
//   mc-ubica         params { min, max, paso, rotulos, meta }                   v { x }
//   mc-redondea      params { n, a, min, max }                                  v { r }  el redondeo de n a la unidad a
//   mc-canjea        params { c, d, u }                                         v { a, b }  canjes de unidades y de decenas
//   mc-vale          params { n, et, metas, fichas, mira, ok }                  (XG.renglones)
//   mc-mayores       params { ref, nums, ok }
//   mc-lanza-redondeo params { tiros: [{ q, n, a, lo, hi }] }
//   mc-areas         params { a, b, metas: [diez…, unidades, total], fichas, mira, ok }
//   mc-billetes      params { total, n }                                        v { d, u }  billetes de 10 y de 1 para cada uno
//   mc-resta         params { a, b, et, metas, fichas, mira, trampas?, ok }     (XG.cuenta)
//   mc-empaca        params { n, k, max, uno, paq }                             v { q }  paquetes llenos
//   mc-area-pedida   params { a, meta, max }                                    v { b }
//   mc-tabla         params { f, c, meta, ok }
//   mc-suma          params { a, b, metas: [llevaC, llevaD, C, D, U], fichas, mira, trampas?, ok }
//   mc-sube-reparto  params { tiros }                                           (XG.ascensor)
//   mc-rectangulos   params { n, anchos, ok }
//   mc-criba         params { nums, ok }
//   mc-cintas        params { a, b, max }                                       v { s }  largo del trozo
//   mc-primas        params { n, metas, fichas, ok }                            (en cualquier orden)
(() => {
  const R = Math.round, idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const miles = n => String(R(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const primo = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };

  // ====================================================================================== 1 · valor posicional
  // Bloques: placas de 100 (10 × 10), barras de 10 y cubitos sueltos.
  XG.cuenta('mc-bloques', 70, (K, p) => {
    let h = '';
    for (let i = 0; i < p.c; i++) { const x = 12 + i * 50; h += K.r(x, 12, 44, 44, 'fa', 2); for (let j = 1; j < 10; j++) h += K.l(x + j * 4.4, 12, x + j * 4.4, 56, 'lr') + K.l(x, 12 + j * 4.4, x + 44, 12 + j * 4.4, 'lr'); }
    for (let i = 0; i < p.d; i++) { const x = 172 + i * 10; h += K.r(x, 12, 7, 44, 'fg', 1); for (let j = 1; j < 10; j++) h += K.l(x, 12 + j * 4.4, x + 7, 12 + j * 4.4, 'lr'); }
    for (let i = 0; i < p.u; i++) h += K.r(272 + (i % 4) * 15, 14 + Math.floor(i / 4) * 15, 10, 10, 'ff', 1);
    return h;
  });

  // Ruedas de cifras: en cada columna se sube o baja la perilla de 0 a 9.
  const COL = ['m', 'c', 'd', 'u'], NOM = { m: 'millar', c: 'centena', d: 'decena', u: 'unidad' }, PLU = { m: 'miles', c: 'centenas', d: 'decenas', u: 'unidades' };
  const POT = { m: 1000, c: 100, d: 10, u: 1 };
  const cols = p => COL.slice(4 - p.n), RX = (p, i) => 170 + (i - (p.n - 1) / 2) * 76, RY = v => 198 - v * 13.4;
  const valor = (v, p) => cols(p).reduce((s, k) => s + R(v[k]) * POT[k], 0);
  const digito = (n, k) => Math.floor(n / POT[k]) % 10;
  XG.figura('mc-ruedas', {
    ini: p => Object.fromEntries(cols(p).map(k => [k, 0])),
    manijas: p => cols(p).map((k, i) => ({ k, min: 0, max: 9, paso: 1, rot: v => String(R(v[k])), en: v => [RX(p, i), RY(v[k])], de: (x, y) => (198 - y) / 13.4 })),
    ok: (v, p) => valor(v, p) === p.meta, sol: p => Object.fromEntries(cols(p).map(k => [k, digito(p.meta, k)])),
    texto: p => `El número es ${miles(p.meta)}`, alto: () => 244, ms: 900, pie: 'Sube o baja cada perilla.',
    dib(v, K, p, f) {
      let h = '';
      cols(p).forEach((k, i) => {
        const x = RX(p, i);
        h += K.t(x, 16, NOM[k], 's tm') + K.l(x, RY(9), x, RY(0), 'lm');
        for (let d = 0; d <= 9; d++) h += K.l(x - 4, RY(d), x + 4, RY(d), 'lm');
        h += K.t(x - 24, RY(9) + 4, '9', 's tm') + K.t(x - 24, RY(0) + 4, '0', 's tm') + K.r(x - 22, 24, 44, 34, 'fc', 8) + K.t(x, 49, R(v[k]), 'B');
      });
      return h + K.f(f, K.t(170, 232, `se formó ${miles(valor(v, p))}`, valor(v, p) === p.meta ? 'to' : 'tg'));
    },
    lee: (v, p) => `$\\text{se formó ${miles(valor(v, p))}}$`,
    aviso: (v, p) => { const k = cols(p).find(q => R(v[q]) !== digito(p.meta, q)) || cols(p)[0]; return `Revisa las ${PLU[k]}: ¿cuántas dice la frase? Si no las nombra, ahí va un 0.`; },
    bien: (v, p) => `${miles(p.meta)}: ${cols(p).map(k => `${digito(p.meta, k)} en ${PLU[k]}`).join(', ')}.`,
  });

  // Ubicar un número en una recta que solo tiene escritos algunos rótulos.
  const UX = (n, p) => 26 + (n - p.min) / (p.max - p.min) * 288;
  XG.figura('mc-ubica', {
    ini: p => ({ x: p.min }), manijas: p => [{ k: 'x', min: p.min, max: p.max, paso: p.paso, r: 12, en: v => [UX(v.x, p), 96], de: x => p.min + (x - 26) / 288 * (p.max - p.min) }],
    ok: (v, p) => R(v.x) === p.meta, sol: p => ({ x: p.meta }), texto: p => `${miles(p.meta)} queda ${(p.meta - p.min) / p.paso} rayitas después de ${miles(p.min)}`, alto: () => 168, ms: 1100, pie: 'Arrastra el punto por la recta.',
    dib(v, K, p, f) {
      let h = K.t(170, 28, `Ubica el ${miles(p.meta)}`, 'ta') + K.l(18, 96, 322, 96, 'lm');
      for (let n = p.min; n <= p.max; n += p.paso) { const g = p.rotulos.includes(n); h += K.l(UX(n, p), 96 - (g ? 9 : 5), UX(n, p), 96 + (g ? 9 : 5), g ? '' : 'lm') + (g ? K.t(UX(n, p), 126, miles(n), 's') : ''); }
      if (f > 0) { const x = p.min + (v.x - p.min) * f; h += K.l(UX(p.min, p), 66, UX(x, p), 66, 'la gr'); }
      return h + K.f(2 * f - 1, K.t(Math.max(40, Math.min(300, UX(v.x, p))), 56, miles(v.x), R(v.x) === p.meta ? 'to' : 'tg')) + K.t(170, 154, `cada rayita vale lo mismo`, 's tm');
    },
    aviso: (v, p) => (v.x > p.meta ? 'Quedaste a la derecha. Halla cuánto vale cada rayita: divide el tramo entre sus rayitas.' : 'Quedaste a la izquierda. Halla cuánto vale cada rayita: divide el tramo entre sus rayitas.'),
    bien: (v, p) => `Cada rayita vale ${miles(p.paso)}: ${miles(p.meta)} está en su sitio.`,
  });

  // Redondear: entre qué dos marcas grandes está el número y cuál queda más cerca.
  const redondeo = p => R(p.n / p.a) * p.a, RDX = (n, p) => 34 + (n - p.min) / (p.max - p.min) * 272;
  XG.figura('mc-redondea', {
    ini: p => ({ r: p.min }), manijas: p => [{ k: 'r', min: p.min, max: p.max, paso: p.a, r: 12, en: v => [RDX(v.r, p), 152], de: x => p.min + (x - 34) / 272 * (p.max - p.min) }],
    ok: (v, p) => R(v.r) === redondeo(p), sol: p => ({ r: redondeo(p) }), texto: p => `${miles(p.n)} se redondea a ${miles(redondeo(p))}`, alto: () => 196, ms: 1200, pie: 'Arrastra el punto de abajo hasta la marca grande.',
    dib(v, K, p, f) {
      const y = 110, lo = Math.floor(p.n / p.a) * p.a, hi = lo + p.a, xn = RDX(p.n, p);
      let h = K.l(26, y, 314, y, 'lm');
      for (let n = p.min; n <= p.max + 1e-9; n += p.a / 10) h += K.l(RDX(n, p), y - 3, RDX(n, p), y + 3, 'ls');
      for (let n = p.min; n <= p.max; n += p.a) h += K.l(RDX(n, p), y - 8, RDX(n, p), y + 8) + K.t(RDX(n, p), y + 26, miles(n), 's');
      h += K.l(xn, 40, xn, y, 'lg') + K.c(xn, y, 4.5, 'fG') + K.t(Math.max(36, Math.min(304, xn)), 30, miles(p.n), 'tg');
      if (f > 0) h += K.l(RDX(lo, p), 66, RDX(lo, p) + (xn - RDX(lo, p)) * f, 66, 'la gr') + K.l(RDX(hi, p), 80, RDX(hi, p) - (RDX(hi, p) - xn) * f, 80, 'lf gr');
      return h + K.f(2 * f - 1, K.t(Math.max(60, RDX(lo, p) - 4), 60, `a ${p.n - lo}`, 's ta') + K.t(Math.min(290, RDX(hi, p) + 4), 74, `a ${hi - p.n}`, 's tf')) + K.t(170, 188, 'tu redondeo', 's tm');
    },
    aviso: (v, p) => { const lo = Math.floor(p.n / p.a) * p.a; return v.r !== lo && v.r !== lo + p.a ? `El ${miles(v.r)} no es vecino de ${miles(p.n)}: mira entre qué dos marcas grandes está.` : `De ${miles(p.n)} a ${miles(v.r)} hay ${Math.abs(p.n - v.r)}: la otra vecina queda más cerca.`; },
    bien: (v, p) => `${miles(p.n)} queda a ${Math.abs(p.n - redondeo(p))} de ${miles(redondeo(p))}: es su marca más cercana.`,
  });

  // Canjear: diez unidades por una decena y diez decenas por una centena.
  const queda = (v, p) => [p.c + R(v.b), p.d + R(v.a) - 10 * R(v.b), p.u - 10 * R(v.a)];
  XG.figura('mc-canjea', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: p => [{ k: 'a', min: 0, max: 3, paso: 1, et: '10 unidades → 1 decena' }, { k: 'b', min: 0, max: 3, paso: 1, et: '10 decenas → 1 centena' }],
    ok: (v, p) => { const [, d, u] = queda(v, p); return d >= 0 && u >= 0 && d <= 9 && u <= 9; },
    sol: p => { const a = Math.floor(p.u / 10); return { a, b: Math.floor((p.d + a) / 10) }; },
    texto: p => { const a = Math.floor(p.u / 10), b = Math.floor((p.d + a) / 10), [c, d, u] = queda({ a, b }, p); return `${c} centenas, ${d} decenas y ${u} unidades: ${miles(100 * c + 10 * d + u)}`; },
    alto: () => 246, ms: 900, pie: 'Mueve los canjes hasta que ninguna columna pase de 9.',
    dib(v, K, p, f) {
      const q = queda(v, p);
      let h = '';
      ['centenas', 'decenas', 'unidades'].forEach((t, i) => {
        const x = 8 + i * 110;
        h += K.t(x + 52, 15, f >= 1 ? `${t}: ${q[i]}` : t, 's tm') + K.r(x, 22, 104, 108, 'fc', 8);
        for (let k = 0; k < q[i]; k++) h += K.c(x + 14 + (k % 5) * 19, 36 + Math.floor(k / 5) * 19, 7.5, ['fa', 'fg', 'ff'][i]);
      });
      return h;
    },
    aviso: (v, p) => (queda(v, p).some(x => x < 0) ? 'No hay suficientes piezas para tantos canjes: baja uno.' : queda(v, p)[2] > 9 ? 'En las unidades quedan 10 o más: junta otras 10 y cámbialas por una decena.' : 'En las decenas quedan 10 o más: 10 decenas hacen una centena.'),
    bien: (v, p) => { const [c, d, u] = queda(v, p); return `Quedan ${c}, ${d} y ${u}: el número es ${miles(100 * c + 10 * d + u)}.`; },
  });

  XG.renglones('mc-vale', { w: 120, x: 250, y0: 78, fondo: (K, p) => K.t(170, 34, p.n, 'B ta') });

  const G3 = i => [62 + (i % 3) * 108, 62 + Math.floor(i / 3) * 56];
  XG.marca('mc-mayores', {
    sitios: p => p.nums.map((_, i) => ({ x: G3(i)[0], y: G3(i)[1], w: 96, h: 46 })), cara: (K, p, i) => K.t(G3(i)[0], G3(i)[1] + 6, miles(p.nums[i]), 'b'), alto: p => 34 + Math.ceil(p.nums.length / 3) * 56,
    fondo: (K, p) => K.t(170, 24, `¿Cuáles pasan de ${miles(p.ref)}?`, 'ta'), sol: p => idx(p.nums.length, i => p.nums[i] > p.ref), nombre: (p, i) => miles(p.nums[i]),
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.nums[k] <= p.ref); return i < 0 ? 'Falta otro mayor: cuenta primero las cifras y luego compara de izquierda a derecha.' : `El ${miles(p.nums[i])} no pasa de ${miles(p.ref)}: compáralos cifra por cifra desde la izquierda.`; },
    bien: p => p.ok, texto: p => p.nums.filter(n => n > p.ref).map(miles).join('; '), pie: 'Toca todos los números mayores.',
  });

  // En movimiento: la bola salta desde el comienzo de la recta hasta el redondeo.
  XG.tiros('mc-lanza-redondeo', {
    perilla: t => ({ et: 'redondeo', min: 0, max: (t.hi - t.lo) / t.a, cara: v => t.lo + v * t.a, lee: v => miles(t.lo + v * t.a) }), meta: t => (R(t.n / t.a) * t.a - t.lo) / t.a, alto: 150, ms: 1400,
    dib(t, v, K, p, f) {
      const X = n => 28 + (n - t.lo) / (t.hi - t.lo) * 284, y = 104, meta = R(t.n / t.a) * t.a;
      let h = K.l(18, y, 322, y, 'lm');
      for (let n = t.lo; n <= t.hi; n += t.a) h += K.l(X(n), y - 6, X(n), y + 6) + K.t(X(n), y + 24, miles(n), 's tm');
      h += K.l(X(t.n), 30, X(t.n), y, 'lg d') + K.c(X(t.n), y, 4, 'fG') + K.t(Math.max(32, Math.min(308, X(t.n))), 22, miles(t.n), 'tg');
      if (v == null) return h + K.c(X(t.lo), y - 9, 8, 'fA');
      const fin = t.lo + v * t.a, x = t.lo + (fin - t.lo) * f;
      return h + K.c(X(x), y - 9 - 46 * Math.sin(Math.PI * f), 8, f >= 1 ? (fin === meta ? 'fo' : 'ff') : 'fA');
    },
    falla: (t, v) => { const x = t.lo + v * t.a, d = Math.abs(t.n - x); return d * 2 === t.a ? 'Justo en la mitad se redondea hacia arriba.' : `De ${miles(t.n)} a ${miles(x)} hay ${d}: hay una marca más cercana.`; },
    cuenta: t => `$${t.n} \\approx ${R(t.n / t.a) * t.a}$`, pie: 'Estira hasta el redondeo y suelta.',
  });

  // ====================================================================================== 2 · operar por partes
  // El rectángulo a × b partido en decenas y unidades de b: cada pedazo es un producto fácil.
  XG.rotula('mc-areas', {
    slots: () => [{ x: 132, y: 78, w: 84, h: 38 }, { x: 274, y: 78, w: 66, h: 38 }, { x: 214, y: 156, w: 96, h: 40 }], fichas: p => p.fichas, metas: p => p.metas, texto: p => `${p.metas[0]} + ${p.metas[1]} = ${p.metas[2]}`, alto: () => 184,
    fondo: (K, p) => { const d = p.b - p.b % 10; return K.t(132, 22, d, 'ta') + K.t(274, 22, p.b % 10, 'tg') + K.t(18, 83, p.a, 'b') + K.r(36, 34, 192, 88, 'fa', 3) + K.r(232, 34, 84, 88, 'fg', 3) + K.t(158, 162, `${p.a} × ${p.b} =`, 'b', 'end'); },
    aviso: avisa, bien: p => p.ok,
  });

  // Repartir dinero: billetes de 10 mil y de mil; los de 10 que sobran se cambian.
  const rotos = (v, p) => Math.max(0, Math.ceil((p.n * R(v.u) - p.total % 10) / 10));
  XG.figura('mc-billetes', {
    ini: () => ({ d: 0, u: 0 }),
    manijas: p => [{ k: 'd', min: 0, max: 5, paso: 1, et: 'billetes de 10 mil a cada uno' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'billetes de mil a cada uno' }],
    ok: (v, p) => p.n * (10 * v.d + v.u) === p.total, sol: p => { const c = p.total / p.n; return { d: Math.floor(c / 10), u: c % 10 }; },
    texto: p => `$${p.total} \\div ${p.n} = ${p.total / p.n}$`, alto: () => 262, ms: 900, pie: 'Reparte con las dos perillas hasta que no sobre nada.',
    dib(v, K, p, f) {
      const d = R(v.d), u = R(v.u), k = rotos(v, p), diez = Math.max(0, Math.floor(p.total / 10) - p.n * d - k), uno = Math.max(0, p.total % 10 + 10 * k - p.n * u);
      let h = K.t(14, 14, 'sin repartir', 's tm', 'start');
      for (let i = 0; i < diez; i++) h += K.r(14 + i * 22, 22, 19, 18, 'fa', 3) + K.t(23.5 + i * 22, 35, '10', 's');
      for (let i = 0; i < uno; i++) h += K.r(14 + diez * 22 + 8 + i * 12, 22, 10, 18, 'fg', 2);
      if (!diez && !uno) h += K.t(170, 35, 'no sobra nada', 's to');
      const w = 320 / p.n;
      for (let j = 0; j < p.n; j++) {
        const x = 10 + j * w;
        h += K.r(x + 3, 50, w - 6, 94, 'fc', 8) + K.c(x + w / 2, 60, 6, 'fk');
        for (let i = 0; i < d; i++) h += K.r(x + 10, 71 + i * 14, 24, 11, 'fa', 2);
        for (let i = 0; i < u; i++) h += K.r(x + w - 38 + (i % 3) * 10, 71 + Math.floor(i / 3) * 14, 8, 11, 'fg', 1);
      }
      return h + K.f(f, K.t(170, 162, `a cada uno: ${10 * d + u} mil`, p.n * (10 * d + u) === p.total ? 'to' : 'tg'));
    },
    aviso: (v, p) => (p.n * (10 * v.d + v.u) > p.total ? `No alcanza: así se necesitan ${p.n * (10 * v.d + v.u)} mil y solo hay ${p.total}.` : `Falta repartir ${p.total - p.n * (10 * v.d + v.u)} mil. Un billete de 10 que sobre se cambia por 10 de mil.`),
    bien: (v, p) => `Cada uno recibe ${p.total / p.n} mil: ${p.n} × ${p.total / p.n} = ${p.total}.`,
  });

  // Restar prestando: las cuatro casillas de la cuenta en columna.
  XG.cuenta('mc-resta', 112, (K, p) => {
    const [a, b] = [String(p.a), String(p.b)];
    return K.t(150, 18, 'D', 's tm') + K.t(192, 18, 'U', 's tm') + K.t(150, 42, a[0], 'b') + K.t(192, 42, a[1], 'b') + K.t(112, 70, '−', 'b') + K.t(150, 70, b[0], 'b') + K.t(192, 70, b[1], 'b') + K.l(100, 80, 214, 80) +
      K.t(89, 106, 'tras prestar, arriba', 's ta') + K.t(251, 106, 'resultado', 's tg') + K.l(170, 94, 170, 112, 'lm');
  });

  // Empacar: se escoge cuántos paquetes llenos salen; lo que no cabe queda suelto.
  XG.figura('mc-empaca', {
    ini: () => ({ q: 0 }), manijas: p => [{ k: 'q', min: 0, max: p.max, paso: 1, et: `número de ${p.paq}` }],
    ok: (v, p) => v.q === Math.floor(p.n / p.k), sol: p => ({ q: Math.floor(p.n / p.k) }), texto: p => `$${p.n} = ${p.k} \\cdot ${Math.floor(p.n / p.k)} + ${p.n % p.k}$`, alto: () => 226, ms: 900, pie: 'Mueve la cantidad de paquetes llenos.',
    dib(v, K, p, f) {
      const q = R(v.q), sueltos = Math.max(0, p.n - q * p.k), porFila = Math.ceil(p.k / 2);
      let h = '';
      for (let i = 0; i < q; i++) {
        const x = 12 + (i % 5) * 64, y = 8 + Math.floor(i / 5) * 40;
        h += K.r(x, y, 58, 34, 'fn', 6);
        for (let j = 0; j < p.k; j++) h += K.c(x + 29 + (j % porFila - (porFila - 1) / 2) * 12, y + 10 + Math.floor(j / porFila) * 14, 4.6, i * p.k + j < p.n ? 'fa' : 'fc d');
      }
      h += K.t(14, 102, f >= 1 ? `paquetes: ${q}; sin empacar: ${sueltos}` : 'sin empacar', f >= 1 ? (q === Math.floor(p.n / p.k) ? 'to' : 'tg') : 's tm', 'start');
      for (let i = 0; i < sueltos; i++) h += K.c(18 + (i % 16) * 20, 114 + Math.floor(i / 16) * 13, 4.6, 'fg');
      return h;
    },
    aviso: (v, p) => (v.q * p.k > p.n ? `No alcanza: ${v.q} ${p.paq} piden ${v.q * p.k} ${p.uno} y solo hay ${p.n}.` : `Quedan ${p.n - v.q * p.k} sin empacar: todavía alcanza para otro paquete.`),
    bien: (v, p) => `${v.q} ${p.paq} de ${p.k} son ${v.q * p.k} y sobran ${p.n - v.q * p.k}, menos de ${p.k}.`,
  });

  // El factor que falta: con las filas fijas, cuántas columnas dan el área pedida.
  XG.figura('mc-area-pedida', {
    ini: () => ({ b: 1 }), manijas: p => [{ k: 'b', min: 1, max: p.max, paso: 1, et: 'columnas' }],
    ok: (v, p) => p.a * v.b === p.meta, sol: p => ({ b: p.meta / p.a }), texto: p => `$${p.a} \\cdot ${p.meta / p.a} = ${p.meta}$`, alto: () => 214, ms: 900, pie: 'Mueve las columnas.',
    dib(v, K, p, f) {
      const b = R(v.b), s = Math.min(280 / p.max, 118 / p.a), x0 = 170 - p.max * s / 2;
      let h = K.t(170, 18, `${p.a} filas · la meta: ${p.meta} cuadritos`, 's ta');
      for (let i = 0; i < p.a; i++) for (let j = 0; j < p.max; j++) h += K.r(x0 + j * s + 1, 28 + i * s + 1, s - 2, s - 2, j < b ? (f >= 1 ? (p.a * b === p.meta ? 'fo' : 'ff') : 'fa') : 'fn d', 2);
      return h + K.f(f, K.t(170, 158, `${p.a} × ${b} = ${p.a * b}`, p.a * b === p.meta ? 'to' : 'tg'));
    },
    aviso: (v, p) => (p.a * v.b > p.meta ? `Así hay ${p.a * v.b} cuadritos: se pasa de ${p.meta}.` : `Así hay ${p.a * v.b} cuadritos: todavía no se llega a ${p.meta}.`),
    bien: (v, p) => `${p.a} × ${v.b} = ${p.meta}, y por eso ${p.meta} ÷ ${p.a} = ${v.b}.`,
  });

  // Un pedazo de las tablas: se tocan las casillas que dan el producto pedido.
  const TX = j => 100 + j * 50, TY = i => 66 + i * 46;
  XG.marca('mc-tabla', {
    sitios: p => p.f.flatMap((_, i) => p.c.map((__, j) => ({ x: TX(j), y: TY(i), w: 44, h: 40 }))), cara: (K, p, k, on) => K.t(TX(k % p.c.length), TY(Math.floor(k / p.c.length)) + 6, on ? '✓' : '·', 'b'),
    alto: p => TY(p.f.length - 1) + 28, nombre: (p, k) => `${p.f[Math.floor(k / p.c.length)]} por ${p.c[k % p.c.length]}`,
    fondo: (K, p) => K.t(48, 30, `da ${p.meta}`, 'ta') + p.c.map((c, j) => K.t(TX(j), 30, c, 'b tg')).join('') + p.f.map((n, i) => K.t(48, TY(i) + 6, n, 'b tg')).join('') + K.l(72, 14, 72, TY(p.f.length - 1) + 22, 'lm') + K.l(20, 40, 322, 40, 'lm'),
    sol: p => idx(p.f.length * p.c.length, k => p.f[Math.floor(k / p.c.length)] * p.c[k % p.c.length] === p.meta),
    aviso(on, p) { const m = p.c.length, k = on.findIndex((x, i) => x && p.f[Math.floor(i / m)] * p.c[i % m] !== p.meta); if (k < 0) return 'Falta otra casilla: revisa fila por fila.'; const a = p.f[Math.floor(k / m)], b = p.c[k % m]; return `${a} × ${b} da ${a * b}, no ${p.meta}.`; },
    bien: p => p.ok, texto: p => p.f.flatMap(a => p.c.filter(b => a * b === p.meta).map(b => `${a} × ${b}`)).join('; '), pie: 'Cruza fila y columna: toca las casillas que dan ese número.',
  });

  // Sumar llevando: lo que se lleva arriba y las tres cifras del resultado.
  const SX = [130, 190, 250];
  XG.rotula('mc-suma', {
    slots: () => [{ x: 190, y: 26, w: 38, h: 34 }, { x: 130, y: 26, w: 38, h: 34 }, { x: 130, y: 164, w: 44, h: 38 }, { x: 190, y: 164, w: 44, h: 38 }, { x: 250, y: 164, w: 44, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `$${p.a} + ${p.b} = ${p.a + p.b}$`, alto: () => 188, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.t(58, 31, 'se lleva', 's tm') + ['C', 'D', 'U'].map((t, i) => K.t(SX[i], 62, t, 's tm') + K.t(SX[i], 92, String(p.a)[i], 'b') + K.t(SX[i], 120, String(p.b)[i], 'b')).join('') + K.t(78, 120, '+', 'b') + K.l(64, 134, 278, 134),
  });

  XG.ascensor('mc-sube-reparto', 14, 1, ['Subió de más: haz la multiplicación para comprobar y verás que se pasa.', 'Le faltó: comprueba multiplicando; todavía queda por repartir.']);

  // ====================================================================================== 3 · múltiplos, divisores y primos
  const AX = i => [50 + (i % 4) * 80, 86 + Math.floor(i / 4) * 54];
  XG.marca('mc-rectangulos', {
    sitios: p => p.anchos.map((_, i) => ({ x: AX(i)[0], y: AX(i)[1], w: 70, h: 44 })), cara: (K, p, i) => K.t(AX(i)[0], AX(i)[1] + 6, `de a ${p.anchos[i]}`, 'b'), alto: p => 62 + Math.ceil(p.anchos.length / 4) * 54,
    fondo: (K, p) => K.t(170, 18, `${p.n} baldosas`, 'ta') + Array.from({ length: p.n }, (_, i) => { const f = Math.min(18, p.n - Math.floor(i / 18) * 18); return K.r(170 - f * 8.5 + (i % 18) * 17 + 1, 28 + Math.floor(i / 18) * 17, 15, 15, 'fa', 3); }).join(''),
    sol: p => idx(p.anchos.length, i => p.n % p.anchos[i] === 0), nombre: (p, i) => `filas de ${p.anchos[i]}`,
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.n % p.anchos[k]); if (i < 0) return 'Falta otro ancho que también llena el rectángulo sin sobrar.'; const w = p.anchos[i]; return `De a ${w} salen filas completas: ${Math.floor(p.n / w)}. Quedan baldosas sueltas: ${p.n % w}.`; },
    bien: p => p.ok, texto: p => p.anchos.filter(w => p.n % w === 0).map(w => `${p.n / w} filas de ${w}`).join('; '), pie: 'Toca todos los anchos con los que se arma un rectángulo completo.',
  });

  const CXY = i => [38 + (i % 5) * 66, 60 + Math.floor(i / 5) * 48];
  XG.marca('mc-criba', {
    sitios: p => p.nums.map((_, i) => ({ x: CXY(i)[0], y: CXY(i)[1], w: 58, h: 40 })), cara: (K, p, i) => K.t(CXY(i)[0], CXY(i)[1] + 6, p.nums[i], 'b'), alto: p => 36 + Math.ceil(p.nums.length / 5) * 48,
    fondo: K => K.t(170, 22, 'Ya se tacharon las tablas del 2 y del 3', 's ta'), sol: p => idx(p.nums.length, i => !primo(p.nums[i])), nombre: (p, i) => `número ${p.nums[i]}`,
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && primo(p.nums[k]));
      if (i >= 0) return `El ${p.nums[i]} solo se divide exacto entre 1 y entre él mismo: es primo, se queda.`;
      return p.nums.some((n, k) => n === 1 && !on[k]) ? 'Piensa en el 1: ¿cuántos divisores tiene?' : 'Falta tachar uno: recorre las tablas del 5 y del 7.';
    },
    bien: p => p.ok, texto: p => p.nums.filter(n => !primo(n)).join(', '), pie: 'Toca los que todavía hay que tachar para que queden solo primos.',
  });

  // Dos cintas que se cortan en trozos iguales, los más largos posibles.
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  XG.figura('mc-cintas', {
    ini: () => ({ s: 1 }), manijas: p => [{ k: 's', min: 1, max: p.max, paso: 1, et: 'largo de cada trozo (cm)' }],
    ok: (v, p) => v.s === mcd(p.a, p.b), sol: p => ({ s: mcd(p.a, p.b) }), texto: p => `trozos de ${mcd(p.a, p.b)} cm`, alto: () => 208, ms: 1100, pie: 'Mueve el largo del trozo.',
    dib(v, K, p, f) {
      const s = R(v.s), u = 300 / Math.max(p.a, p.b);
      return [p.a, p.b].map((n, i) => {
        const y = 36 + i * 68, q = Math.floor(n / s), r = n % s;
        let h = K.t(20, y - 10, `cinta de ${n} cm`, 's tm', 'start');
        const hasta = f > 0 ? Math.ceil(f * q) : q;
        for (let j = 0; j < q; j++) h += K.r(20 + j * s * u + 0.8, y, s * u - 1.6, 26, j < hasta ? (i ? 'fg' : 'fa') : 'fc', 3);
        if (r) h += K.r(20 + q * s * u + 0.8, y, r * u - 1.6, 26, 'ff', 3);
        return h + K.f(2 * f - 1, K.t(320, y - 10, r ? `resto: ${r} cm` : `trozos: ${q}`, `s ${r ? 'tf' : 'to'}`, 'end'));
      }).join('');
    },
    aviso: (v, p) => (p.a % v.s ? `En la cinta de ${p.a} cm queda un resto de ${p.a % v.s} cm.` : p.b % v.s ? `En la cinta de ${p.b} cm queda un resto de ${p.b % v.s} cm.` : 'Las dos quedan exactas, pero se pueden cortar trozos más largos.'),
    bien: (v, p) => `${v.s} cm: salen ${p.a / v.s} y ${p.b / v.s} trozos, sin sobrar nada.`,
  });

  // Armar un número solo con factores primos, en cualquier orden.
  const producto = l => l.reduce((a, x) => a * +x, 1);
  const PX = (p, i) => 170 + (i - (p.metas.length - 1) / 2) * 70;
  XG.rotula('mc-primas', {
    slots: p => p.metas.map((_, i) => ({ x: PX(p, i), y: 92, w: 50, h: 40 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => `$${p.n} = ${p.metas.join(' \\cdot ')}$`, alto: () => 124,
    fondo: (K, p) => K.t(170, 36, `${p.n} =`, 'B ta') + p.metas.slice(1).map((_, i) => K.t(PX(p, i) + 35, 99, '·', 'b')).join(''),
    juzga(q, p) {
      const v = q.map(l => l[0]);
      if (v.every(x => x != null && primo(+x)) && producto(v) === p.n) return v.map(() => true);
      const resto = [...p.metas];
      return v.map(x => { const i = resto.indexOf(x); if (i < 0) return false; resto.splice(i, 1); return true; });
    },
    aviso: (q, p) => { const v = q.map(l => l[0]), mala = v.find(x => !primo(+x)); return mala ? `El ${mala} no es primo: se puede partir en factores más pequeños.` : `Esas fichas multiplican ${producto(v)}, no ${p.n}.`; },
    bien: p => p.ok,
  });
})();
;
//#archivo js/games/icf-frecuencias-escena.js
// Preicfes · Matemáticas · mundo «Contar y Graficar» (spec 2026-12-01-preicfes-ma-frecuencias): variables y frecuencias, histogramas
// y líneas, escoger y comparar gráficas. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que
// armó el estudiante. Va después de logica-kit.js, conteo-escena.js (XG.cuenta) y proposiciones-escena.js (XG.renglones).
//   fr-apila         params { datos, cats, max }                    v { c0, c1, … }  altura de cada columna
//   fr-cuantitativas params { casos: [{ t, si, no }], falta, ok }
//   fr-muestra       params { r, k, pc }                            v { n }          tamaño de la encuesta
//   fr-tabla         params { cab, filas: [[nombre, abs|null, rel|null]], metas, fichas, mira, ok }
//   fr-corta         params { nom: [3], k: [3] }                    v { a, b }       cortes de la barra del 100 %
//   fr-peldanos      params { et, val, f, max, cada }               v { c0, … }      acumulado de cada escalón
//   fr-acumulada     params { val, acu, et, metas, fichas, mira, ok }                (XG.renglones)
//   fr-tiro-parte    params { tiros: [{ q, f, n }] }
//   fr-intervalo     params { lo, hi, nums, uni, ok }
//   fr-histograma    params { datos, desde, ancho, n, max, uni }    v { c0, … }
//   fr-ancho         params { datos, anchos, meta, max, uni }       v { k }          cuál ancho de la lista
//   fr-linea         params { rot, nom, val, max }                  v { y0, … }
//   fr-corchete      params { rot, nom, val }                       v { a, b }       extremos del corchete
//   fr-lee-histo     params { h, desde, ancho, uni, et, metas, fichas, mira, ok }    (XG.cuenta)
//   fr-baja          params { rot, val, ok }
//   fr-tiro-cuantos  params { tiros: [{ q, h, a, b }] }             intervalos de 10 desde 0; se suman las barras a … b−1
//   fr-elige         params { et, metas, fichas, mira, ok }                          (XG.renglones)
//   fr-porcientos    params { grupos: [[nombre, k, n]], que, et, metas, fichas, mira, trampas?, ok }   (XG.cuenta)
//   fr-eje           params { paso, vals, metas, fichas, mira, ok }
//   fr-apilada       params { a: { nom, k }, b: { nom, k }, cats }  v { a1, b1, a2, b2 }
//   fr-sostiene      params { a: [personas, %], b: [personas, %], casos, falta, ok }
//   fr-pastel        params { nom: [3], k: [3] }                    v { a, b }       grados donde terminan el 1.º y el 2.º sector
//   fr-mismos        params { k: [3], figs: [{ tipo, v, si, no }], falta, ok }
//   fr-tiro-puntos   params { tiros: [{ q, a: [k, n], b: [k, n] }] }
(() => {
  const R = Math.round, idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f), suma = l => l.reduce((a, b) => a + b, 0);
  const N = x => String(R(x * 10) / 10);
  const TONO = ['fa', 'fg', 'ff'];
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  // Piezas comunes: rayas con su número, una tabla en renglones y barras pegadas.
  const FR = {
    rayas(K, x0, x1, base, u, max, cada) { let h = ''; for (let n = 0; n <= max; n += cada) h += K.l(x0, base - n * u, x1, base - n * u, n ? 'ls' : 'lm') + K.t(x0 - 6, base - n * u + 4, n, 's tm', 'end'); return h; },
    tabla: (K, filas, y0, x0, paso) => filas.map(([t, vs], r) => K.t(x0 - 28, y0 + r * 24, t, 's tm', 'end') + vs.map((v, i) => K.t(x0 + i * paso, y0 + r * 24, v, 's')).join('')).join(''),
    histo: (K, h, x0, w, base, u, cls) => h.map((n, i) => (n > 0 ? K.r(x0 + i * w, base - n * u, w, n * u, cls?.(i) || 'fa', 0) : '')).join(''),
    // Frases o fichas que se tocan, con un dibujo arriba.  params { casos: [{ t, si, no }], falta, ok }
    frases(name, y0, fondo, pie) {
      const si = p => idx(p.casos.length, i => p.casos[i].si);
      XG.marca(name, {
        sitios: p => p.casos.map((_, i) => ({ x: 170, y: y0 + 22 + i * 44, w: 330, h: 38 })), cara: (K, p, i) => K.t(170, y0 + 27 + i * 44, p.casos[i].t, 's'), alto: p => y0 + p.casos.length * 44 + 6, fondo,
        sol: si, aviso(on, p) { const i = on.findIndex((x, k) => x && !p.casos[k].si); return i >= 0 ? p.casos[i].no : p.falta; }, bien: p => p.ok, texto: p => si(p).map(i => p.casos[i].t).join('; '), pie,
      });
    },
  };

  // ====================================================================================== 1 · variables y frecuencias
  // Apilar las respuestas: una columna por categoría.
  const cuantas = p => p.cats.map(c => p.datos.filter(d => d === c).length);
  const AX = (p, i) => 44 + (i + 0.5) * 282 / p.cats.length;
  XG.figura('fr-apila', {
    ini: p => Object.fromEntries(p.cats.map((_, i) => [`c${i}`, 0])),
    manijas: p => p.cats.map((_, i) => ({ k: `c${i}`, min: 0, max: p.max, paso: 1, r: 11, en: v => [AX(p, i), 240 - v[`c${i}`] * 130 / p.max], de: (x, y) => (240 - y) * p.max / 130 })),
    ok: (v, p) => cuantas(p).every((n, i) => v[`c${i}`] === n), sol: p => Object.fromEntries(cuantas(p).map((n, i) => [`c${i}`, n])),
    texto: p => cuantas(p).map((n, i) => `${p.cats[i]}: ${n}`).join('; '), alto: () => 268, ms: 900, pie: 'Sube cada columna hasta lo que cuentas en la lista.',
    dib(v, K, p, f) {
      let h = p.datos.map((d, i) => { const x = 8 + (i % 5) * 66, y = 6 + Math.floor(i / 5) * 24; return K.r(x, y, 60, 20, 'fc', 6) + K.t(x + 30, y + 14, d, 's'); }).join('');
      h += FR.rayas(K, 40, 330, 240, 130 / p.max, p.max, 1);
      return h + p.cats.map((c, i) => {
        const n = v[`c${i}`], x = AX(p, i);
        return K.r(x - 28, 240 - n * 130 / p.max, 56, n * 130 / p.max, TONO[i % 3], 0) + K.t(x, 262, c, 's') + K.f(f, K.t(x + 40, 240 - n * 130 / p.max + 14, R(n), n === cuantas(p)[i] ? 'to' : 'tg'));
      }).join('');
    },
    aviso(v, p) { const i = cuantas(p).findIndex((n, k) => v[`c${k}`] !== n); return `Cuenta otra vez «${p.cats[i]}» en la lista, de a una: tu columna llega a ${v[`c${i}`]}.`; },
    bien: p => 'Cada columna es la frecuencia de su respuesta, y juntas suman todos los datos.',
  });

  FR.frases('fr-cuantitativas', 4, null, 'Toca las preguntas cuya respuesta es una cantidad.');

  // Cuántas personas respondieron: una parte fija y un porcentaje.
  const parte = (k, n) => N(100 * k / n);
  XG.figura('fr-muestra', {
    ini: () => ({ n: 10 }), manijas: () => [{ k: 'n', min: 10, max: 80, paso: 5, et: 'personas encuestadas' }],
    ok: (v, p) => 100 * p.k === p.pc * v.n, sol: p => ({ n: 100 * p.k / p.pc }), texto: p => `${p.k} de ${100 * p.k / p.pc} son el ${p.pc} %`, alto: () => 244, ms: 900, pie: 'Mueve el tamaño de la encuesta.',
    dib(v, K, p, f) {
      const n = R(v.n);
      let h = K.t(170, 18, `${p.k} dijeron «${p.r}»: son el ${p.pc} %`, 's ta');
      for (let i = 0; i < n; i++) h += K.c(98 + (i % 10) * 16, 38 + Math.floor(i / 10) * 15, 5.5, i < p.k ? 'fg' : 'fc');
      return h + K.f(f, K.t(170, 172, `${p.k} de ${n} es el ${parte(p.k, n)} %`, 100 * p.k === p.pc * n ? 'to' : 'tg'));
    },
    aviso: (v, p) => `Con ${v.n} personas, ${p.k} son el ${parte(p.k, v.n)} %: ${100 * p.k > p.pc * v.n ? 'falta gente en la encuesta' : 'sobra gente en la encuesta'}.`,
    bien: (v, p) => `${p.k} de ${v.n} es el ${p.pc} %: la parte no cambia, cambia el total.`,
  });

  // La tabla de frecuencias con casillas vacías.
  const vacios = p => p.filas.flatMap((q, r) => [1, 2].filter(c => q[c] == null).map(c => [r, c]));
  const TX = [58, 178, 280], TY = r => 62 + r * 46;
  XG.rotula('fr-tabla', {
    slots: p => vacios(p).map(([r, c]) => ({ x: TX[c], y: TY(r), w: 76, h: 36 })), fichas: p => p.fichas, metas: p => p.metas, alto: p => TY(p.filas.length - 1) + 28,
    texto: p => p.metas.join('; '), aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => p.cab.map((t, i) => K.t(TX[i], 22, t, 's tm')).join('') + K.l(8, 32, 332, 32, 'lm') +
      p.filas.map((q, r) => (r ? K.l(8, TY(r) - 23, 332, TY(r) - 23, 'ls') : '') + q.map((c, i) => (c == null ? '' : K.t(TX[i], TY(r) + 5, c, i ? '' : 's'))).join('')).join(''),
  });

  // Partir la barra del 100 % en tres categorías.
  const cortes = p => { const t = suma(p.k); return { a: 100 * p.k[0] / t, b: 100 * (p.k[0] + p.k[1]) / t }; };
  const CX = q => 24 + q * 2.92;
  XG.figura('fr-corta', {
    ini: () => ({ a: 5, b: 95 }),
    manijas: () => [{ k: 'a', min: 5, max: 95, paso: 5, rot: v => `${R(v.a)}`, en: v => [CX(v.a), 56], de: x => (x - 24) / 2.92, limita: v => v.a < v.b },
      { k: 'b', min: 5, max: 95, paso: 5, rot: v => `${R(v.b)}`, en: v => [CX(v.b), 136], de: x => (x - 24) / 2.92, limita: v => v.a < v.b }],
    ok: (v, p) => v.a === cortes(p).a && v.b === cortes(p).b, sol: cortes, texto: p => `cortes en ${cortes(p).a} y en ${cortes(p).b}`, alto: () => 206, ms: 900, pie: 'Arrastra los dos cortes.',
    dib(v, K, p, f) {
      let h = K.t(170, 16, p.nom.map((n, i) => `${n}: ${p.k[i]}`).join(' · '), 's') + K.t(170, 32, `${suma(p.k)} personas en total`, 's tm');
      const q = [0, v.a, v.b, 100];
      for (let i = 0; i < 3; i++) h += K.r(CX(q[i]), 74, CX(q[i + 1]) - CX(q[i]), 44, TONO[i], 3);
      h += K.l(CX(v.a), 56, CX(v.a), 118, 'gr') + K.l(CX(v.b), 74, CX(v.b), 136, 'gr');
      for (let n = 0; n <= 100; n += 10) h += K.l(CX(n), 154, CX(n), n % 50 ? 158 : 162, 'lm');
      h += [0, 50, 100].map(n => K.t(CX(n), 175, `${n} %`, 's tm')).join('');
      h += p.nom.map((n, i) => K.r(46 + i * 100, 186, 12, 12, TONO[i], 3) + K.t(64 + i * 100, 196, n, 's', 'start')).join('');
      return h + K.f(f, [0, 1, 2].map(i => (q[i + 1] - q[i] >= 14 ? K.t((CX(q[i]) + CX(q[i + 1])) / 2, 101, `${R(q[i + 1] - q[i])} %`, 's') : '')).join(''));
    },
    aviso: (v, p) => (v.a !== cortes(p).a ? `El primer corte deja la parte de «${p.nom[0]}»: ¿qué porcentaje de ${suma(p.k)} son ${p.k[0]}?` : `El segundo corte junta «${p.nom[0]}» y «${p.nom[1]}»: calcula qué porcentaje son esas dos juntas.`),
    bien: () => 'Cada pedazo ocupa la misma parte de la barra que su grupo ocupa del total.',
  });

  // La escalera de acumulados.
  const acumula = f => f.map((_, i) => suma(f.slice(0, i + 1)));
  const EX = i => 92 + i * 68;
  XG.figura('fr-peldanos', {
    ini: p => Object.fromEntries(p.f.map((_, i) => [`c${i}`, 0])),
    manijas: p => p.f.map((_, i) => ({ k: `c${i}`, min: 0, max: p.max, paso: 1, r: 12, rot: v => `${R(v[`c${i}`])}`, en: v => [EX(i), 250 - v[`c${i}`] * 150 / p.max], de: (x, y) => (250 - y) * p.max / 150 })),
    ok: (v, p) => acumula(p.f).every((n, i) => v[`c${i}`] === n), sol: p => Object.fromEntries(acumula(p.f).map((n, i) => [`c${i}`, n])),
    texto: p => `acumulados: ${acumula(p.f).join(', ')}`, alto: () => 276, ms: 900, pie: 'Sube cada escalón hasta su acumulado.',
    dib(v, K, p, f) {
      let h = FR.tabla(K, [[p.et, p.val], ['cuántos', p.f]], 18, 92, 68) + FR.rayas(K, 40, 330, 250, 150 / p.max, p.max, p.cada);
      return h + p.f.map((_, i) => {
        const n = v[`c${i}`], bien = n === acumula(p.f)[i];
        return K.r(EX(i) - 26, 250 - n * 150 / p.max, 52, n * 150 / p.max, f >= 1 ? (bien ? 'fo' : 'ff') : 'fa', 0) + K.t(EX(i), 270, `hasta ${p.val[i]}`, 's tm');
      }).join('');
    },
    aviso(v, p) { const i = acumula(p.f).findIndex((n, k) => v[`c${k}`] !== n); return i === 0 ? 'El primer escalón solo cuenta su propia fila.' : `El escalón «hasta ${p.val[i]}» junta esa fila con todas las anteriores.`; },
    bien: p => 'El último escalón llega al total de datos.',
  });

  XG.renglones('fr-acumulada', { w: 92, x: 266, y0: 118, fondo: (K, p) => FR.tabla(K, [['visitas', p.val], ['acumulada', p.acu]], 26, 142, 52) + K.l(16, 70, 324, 70, 'ls') });

  // En movimiento: la barra crece hasta el porcentaje lanzado.
  XG.tiros('fr-tiro-parte', {
    perilla: () => ({ et: 'porcentaje', min: 0, max: 20, cara: v => v * 5, lee: v => `${v * 5} %` }), meta: t => 20 * t.f / t.n, alto: 150, ms: 1400,
    dib(t, v, K, p, f) {
      let h = K.t(170, 28, `${t.f} de ${t.n}`, 'b ta') + K.r(20, 56, 300, 36, 'fc', 6);
      if (v != null) h += K.r(20, 56, 15 * v * f, 36, f >= 1 ? (v === 20 * t.f / t.n ? 'fo' : 'ff') : 'fa', 6) + K.f(f, K.t(170, 140, `lanzaste ${v * 5} %`, 's'));
      for (let n = 0; n <= 100; n += 25) h += K.l(20 + 3 * n, 94, 20 + 3 * n, 100, 'lm') + K.t(20 + 3 * n, 116, n, 's tm');
      return h;
    },
    falla: (t, v) => `El ${v * 5} % de ${t.n} son ${N(v * 5 * t.n / 100)}, y aquí son ${t.f}.`,
    cuenta: t => `$${t.f} \\div ${t.n} = ${100 * t.f / t.n}\\,\\%$`, pie: 'Estira hasta el porcentaje y suelta: la barra crece.',
  });

  // ====================================================================================== 2 · histogramas y líneas
  const IX = i => 62 + (i % 3) * 108, IY = i => 68 + Math.floor(i / 3) * 54;
  XG.marca('fr-intervalo', {
    sitios: p => p.nums.map((_, i) => ({ x: IX(i), y: IY(i), w: 96, h: 44 })), cara: (K, p, i) => K.t(IX(i), IY(i) + 6, p.nums[i], 'b'), alto: p => 40 + Math.ceil(p.nums.length / 3) * 54,
    fondo: (K, p) => K.t(170, 24, `[${p.lo}, ${p.hi}) ${p.uni}`, 'b ta'), sol: p => idx(p.nums.length, i => p.nums[i] >= p.lo && p.nums[i] < p.hi), nombre: (p, i) => `dato ${p.nums[i]}`,
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && !(p.nums[k] >= p.lo && p.nums[k] < p.hi));
      if (i >= 0) return p.nums[i] === p.hi ? `El ${p.hi} es el borde derecho: con el paréntesis no entra.` : `El ${p.nums[i]} queda fuera de esos dos bordes.`;
      return p.nums.some((n, k) => n === p.lo && !on[k]) ? 'Falta uno: revisa el borde izquierdo, el del corchete.' : 'Falta un dato que sí está entre los dos bordes.';
    },
    bien: p => p.ok, texto: p => p.nums.filter(n => n >= p.lo && n < p.hi).join(', '), pie: 'Toca los datos que caen en el intervalo.',
  });

  // Armar el histograma: una barra por intervalo, pegadas.
  const porTramo = p => Array.from({ length: p.n }, (_, i) => p.datos.filter(d => d >= p.desde + i * p.ancho && d < p.desde + (i + 1) * p.ancho).length);
  const HW = p => 288 / p.n;
  XG.figura('fr-histograma', {
    ini: p => Object.fromEntries(Array.from({ length: p.n }, (_, i) => [`c${i}`, 0])),
    manijas: p => Array.from({ length: p.n }, (_, i) => ({ k: `c${i}`, min: 0, max: p.max, paso: 1, r: 11, en: v => [40 + (i + 0.5) * HW(p), 224 - v[`c${i}`] * 112 / p.max], de: (x, y) => (224 - y) * p.max / 112 })),
    ok: (v, p) => porTramo(p).every((n, i) => v[`c${i}`] === n), sol: p => Object.fromEntries(porTramo(p).map((n, i) => [`c${i}`, n])),
    texto: p => porTramo(p).map((n, i) => `[${p.desde + i * p.ancho}, ${p.desde + (i + 1) * p.ancho}): ${n}`).join('; '), alto: () => 270, ms: 900, pie: 'Sube cada barra hasta los datos de su intervalo.',
    dib(v, K, p, f) {
      const w = HW(p), por = Math.ceil(p.datos.length / 2);
      let h = p.datos.map((d, i) => { const x = 170 + (i % por - (por - 1) / 2) * Math.min(46, 330 / por), y = 6 + Math.floor(i / por) * 25; return K.r(x - 19, y, 38, 21, 'fc', 6) + K.t(x, y + 15, d, 's'); }).join('');
      h += FR.rayas(K, 40, 330, 224, 112 / p.max, p.max, 1);
      for (let i = 0; i < p.n; i++) { const n = v[`c${i}`]; h += K.r(40 + i * w, 224 - n * 112 / p.max, w, n * 112 / p.max, f >= 1 ? (n === porTramo(p)[i] ? 'fo' : 'ff') : 'fa', 0); }
      for (let i = 0; i <= p.n; i++) h += K.l(40 + i * w, 224, 40 + i * w, 232, 'lm') + K.t(40 + i * w, 248, p.desde + i * p.ancho, 's');
      return h + K.t(184, 265, p.uni, 's tm');
    },
    aviso(v, p) { const i = porTramo(p).findIndex((n, k) => v[`c${k}`] !== n), a = p.desde + i * p.ancho; return `Revisa [${a}, ${a + p.ancho}): el ${a} entra ahí y el ${a + p.ancho} pasa al siguiente.`; },
    bien: () => 'Las barras van pegadas porque donde termina un intervalo empieza el otro.',
  });

  // Mover el ancho de los intervalos: la forma cambia, los datos no.
  const conAncho = (p, w) => Array.from({ length: Math.ceil(p.max / w) }, (_, i) => p.datos.filter(d => d >= i * w && d < (i + 1) * w).length);
  const WX = (p, n) => 22 + n * 296 / p.max;
  XG.figura('fr-ancho', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.anchos.length - 1, paso: 1, et: 'ancho de cada intervalo', rot: v => `${p.anchos[R(v.k)]}` }],
    ok: (v, p) => Math.max(...conAncho(p, p.anchos[R(v.k)])) === p.meta, sol: p => ({ k: p.anchos.findIndex(w => Math.max(...conAncho(p, w)) === p.meta) }),
    texto: p => `intervalos de ${p.anchos.find(w => Math.max(...conAncho(p, w)) === p.meta)} ${p.uni}`, alto: () => 214, ms: 1200, pie: 'Mueve el ancho y cuenta los puntos entre dos cortes.',
    dib(v, K, p, f) {
      const w = p.anchos[R(v.k)], c = conAncho(p, w), m = Math.max(...c);
      let h = K.t(170, 16, `meta: el intervalo más lleno con ${p.meta}`, 's ta') + K.l(14, 116, 326, 116, 'lm');
      for (let n = 0; n <= p.max; n += w) h += K.l(WX(p, n), 40, WX(p, n), 124, 'lm d');
      for (let n = 0; n <= p.max; n += 10) h += K.t(WX(p, n), 140, n, 's tm');
      h += p.datos.map(d => K.c(WX(p, d) + 1.5, 108, 3.2, 'fG')).join('');
      if (f > 0) h += c.map((n, i) => (n ? K.f(f, K.r(WX(p, i * w) + 1, 98 - n * 5, WX(p, w) - 23, n * 5, n === m ? (m === p.meta ? 'fo' : 'ff') : 'fa', 1) + K.t((WX(p, i * w) + WX(p, (i + 1) * w)) / 2, 94 - n * 5, n, 's')) : '')).join('');
      return h + K.t(170, 154, p.uni, 's tm');
    },
    aviso(v, p) { const w = p.anchos[R(v.k)], m = Math.max(...conAncho(p, w)); return `Con ancho ${w}, el intervalo más lleno tiene ${m}: ${m < p.meta ? 'junta más datos en cada intervalo' : 'parte más fino'}.`; },
    bien: (v, p) => `Con ancho ${p.anchos[R(v.k)]}, el intervalo más lleno reúne ${p.meta} datos.`,
  });

  // Levantar los puntos de una serie.
  const LX = (p, i) => 84 + i * 216 / (p.val.length - 1);
  XG.figura('fr-linea', {
    ini: p => Object.fromEntries(p.val.map((_, i) => [`y${i}`, 0])),
    manijas: p => p.val.map((_, i) => ({ k: `y${i}`, min: 0, max: p.max, paso: 5, r: 10, en: v => [LX(p, i), 240 - v[`y${i}`] * 140 / p.max], de: (x, y) => (240 - y) * p.max / 140 })),
    ok: (v, p) => p.val.every((n, i) => v[`y${i}`] === n), sol: p => Object.fromEntries(p.val.map((n, i) => [`y${i}`, n])),
    texto: p => p.val.map((n, i) => `${p.rot} ${i + 1}: ${n}`).join('; '), alto: () => 266, ms: 900, pie: 'Sube cada punto hasta el número de la tabla.',
    dib(v, K, p, f) {
      const pts = p.val.map((_, i) => [LX(p, i), 240 - v[`y${i}`] * 140 / p.max]);
      let h = p.val.map((n, i) => K.t(LX(p, i), 18, i + 1, 's tm') + K.t(LX(p, i), 42, n, 's')).join('') + K.t(58, 18, p.rot, 's tm', 'end') + K.t(58, 42, p.nom, 's tm', 'end') + K.l(6, 52, 334, 52, 'ls');
      h += FR.rayas(K, 58, 320, 240, 140 / p.max, p.max, 10) + K.pl(pts, f >= 1 ? (p.val.every((n, i) => v[`y${i}`] === n) ? 'lo gr' : 'lf gr') : 'la gr');
      return h + p.val.map((_, i) => K.t(LX(p, i), 258, i + 1, 's tm')).join('');
    },
    aviso(v, p) { const i = p.val.findIndex((n, k) => v[`y${k}`] !== n); return `Revisa ${p.rot} ${i + 1}: busca su número en la tabla y lleva el punto a esa altura.`; },
    bien: () => 'La línea une los puntos en orden y deja ver cuándo sube y cuándo baja.',
  });

  // El corchete sobre el tramo en que la línea sube sin parar.
  const racha = val => { let m = [0, 0], a = 0; for (let i = 1; i < val.length; i++) { if (val[i] <= val[i - 1]) a = i; if (i - a > m[1] - m[0]) m = [a, i]; } return { a: m[0], b: m[1] }; };
  const QX = (p, i) => 36 + i * 268 / (p.val.length - 1), QY = n => 150 - n * 2.4;
  XG.figura('fr-corchete', {
    ini: () => ({ a: 0, b: 1 }),
    manijas: p => ['a', 'b'].map(k => ({ k, min: 0, max: p.val.length - 1, paso: 1, r: 12, rot: v => `${R(v[k]) + 1}`, en: v => [QX(p, v[k]), 190], de: x => (x - 36) * (p.val.length - 1) / 268, limita: v => v.a < v.b })),
    ok: (v, p) => v.a === racha(p.val).a && v.b === racha(p.val).b, sol: p => racha(p.val), texto: p => `de ${p.rot} ${racha(p.val).a + 1} a ${p.rot} ${racha(p.val).b + 1}`, alto: () => 212, ms: 900, pie: 'Arrastra los dos extremos del corchete.',
    dib(v, K, p, f) {
      const pts = p.val.map((n, i) => [QX(p, i), QY(n)]), a = R(v.a), b = R(v.b), s = racha(p.val), bien = a === s.a && b === s.b;
      let h = K.t(170, 14, `${p.nom} por ${p.rot}`, 's ta') + K.l(20, 150, 320, 150, 'lm') + K.pl(pts, 'la');
      h += K.pl(pts.slice(Math.min(a, b), Math.max(a, b) + 1), f >= 1 ? (bien ? 'lo gr' : 'lf gr') : 'lg gr');
      h += pts.map(([x, y], i) => K.c(x, y, 3.5, 'fA') + K.t(x, y - 9, p.val[i], 's') + K.t(x, 166, i + 1, 's tm')).join('');
      return h + K.l(QX(p, v.a), 190, QX(p, v.b), 190, 'lg gr') + K.l(QX(p, v.a), 172, QX(p, v.a), 190, 'lg d') + K.l(QX(p, v.b), 172, QX(p, v.b), 190, 'lg d');
    },
    aviso(v, p) { const t = p.val.slice(v.a, v.b + 1); return t.some((n, i) => i && n <= t[i - 1]) ? 'Dentro de tu corchete hay un paso en el que la línea no sube.' : 'Todo lo que encierras sube, pero la subida es más larga: llega hasta donde empieza y hasta donde termina.'; },
    bien: (v, p) => `Sube sin parar de ${p.rot} ${v.a + 1} a ${p.rot} ${v.b + 1}.`,
  });

  // Reconstruir la tabla desde el histograma.
  XG.cuenta('fr-lee-histo', 150, (K, p) => {
    const max = Math.max(8, ...p.h), u = 96 / max, w = 272 / p.h.length;
    let h = FR.rayas(K, 34, 320, 122, u, max, 1) + FR.histo(K, p.h, 40, w, 122, u) + K.t(320, 14, p.uni, 's tm', 'end');
    for (let i = 0; i <= p.h.length; i++) h += K.t(40 + i * w, 141, p.desde + i * p.ancho, 's');
    return h;
  });

  const BX = (p, i) => 36 + i * 268 / (p.val.length - 1), BY = (p, n) => 128 - n * 90 / Math.max(...p.val);
  const bajan = p => idx(p.val.length - 1, i => p.val[i + 1] < p.val[i]);
  XG.marca('fr-baja', {
    sitios: p => p.val.slice(1).map((_, i) => ({ x: 42 + i * 64, y: 182, w: 58, h: 40 })), cara: (K, p, i) => K.t(42 + i * 64, 188, `${i + 1}→${i + 2}`, 's'), alto: () => 208,
    fondo: (K, p) => K.t(170, 18, `producción por ${p.rot}`, 's ta') + K.l(20, 132, 320, 132, 'lm') + K.pl(p.val.map((n, i) => [BX(p, i), BY(p, n)]), 'la gr') +
      p.val.map((n, i) => K.c(BX(p, i), BY(p, n), 3.5, 'fA') + K.t(BX(p, i), BY(p, n) - 9, n, 's') + K.t(BX(p, i), 150, i + 1, 's tm')).join(''),
    sol: bajan, nombre: (p, i) => `tramo ${i + 1} a ${i + 2}`,
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.val[k + 1] >= p.val[k]); if (i < 0) return 'Falta un tramo en el que la línea va hacia abajo.'; return p.val[i + 1] === p.val[i] ? `En ${i + 1}→${i + 2} la línea quedó plana: ahí no bajó.` : `En ${i + 1}→${i + 2} la línea va hacia arriba.`; },
    bien: p => p.ok, texto: p => bajan(p).map(i => `${i + 1}→${i + 2}`).join(', '), pie: 'Toca los tramos en los que bajó.',
  });

  // En movimiento: cuántos datos junta una condición.
  const meta = t => suma(t.h.slice(t.a, t.b));
  XG.tiros('fr-tiro-cuantos', {
    perilla: () => ({ et: 'datos', min: 0, max: 24, cara: v => v, lee: v => `${v}` }), meta, alto: 150, ms: 1400,
    dib(t, v, K, p, f) {
      let h = FR.rayas(K, 30, 262, 120, 10, 10, 2);
      h += FR.histo(K, t.h, 36, 55, 120, 10, i => (v != null && f >= 1 && v === meta(t) && i >= t.a && i < t.b ? 'fo' : 'fa'));
      for (let i = 0; i <= t.h.length; i++) h += K.t(36 + i * 55, 139, i * 10, 's');
      return h + K.t(304, 28, 'minutos', 's tm') + (v == null ? '' : K.t(304, 78 - 14 * Math.sin(Math.PI * f), Math.round(v * f), f >= 1 ? (v === meta(t) ? 'B to' : 'B tg') : 'B ta'));
    },
    falla: (t, v) => (v > meta(t) ? 'Contaste de más: suma solo las barras que cumplen la condición.' : 'Faltan datos: suma todas las barras que cumplen la condición.'),
    cuenta: t => `$${t.h.slice(t.a, t.b).join(' + ')} = ${meta(t)}$`, pie: 'Suma las barras que sirven, estira y suelta.',
  });

  // ====================================================================================== 3 · escoger y comparar gráficas
  XG.renglones('fr-elige', { w: 104, x: 266, y0: 30 });

  XG.cuenta('fr-porcientos', 96, (K, p) => p.grupos.map(([n, k, t], i) => K.r(12, 8 + i * 44, 316, 36, 'fc', 8) + K.t(170, 31 + i * 44, `${n}: ${k} de ${t} ${p.que}`, 's')).join(''));

  // Completar el eje: de una raya a la siguiente se avanza siempre lo mismo.
  const JY = k => 166 - k * 28;
  XG.rotula('fr-eje', {
    slots: () => [1, 3, 5].map(k => ({ x: 42, y: JY(k), w: 46, h: 28 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => `rayas: 0, ${[1, 2, 3, 4, 5].map(k => k * p.paso).join(', ')}`, alto: () => 184, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.l(72, 10, 72, JY(0)) + [0, 1, 2, 3, 4, 5].map(k => K.l(68, JY(k), 326, JY(k), k ? 'ls' : 'lm') + (k % 2 ? '' : K.t(42, JY(k) + 5, k * p.paso, ''))).join('') +
      p.vals.map((n, i) => K.r(112 + i * 72, JY(0) - n * 28 / p.paso, 40, n * 28 / p.paso, TONO[i % 3], 0)).join(''),
  });

  // Dos barras del 100 %, una por grupo.
  const GX = q => 20 + q * 3;
  const metas2 = p => { const [a, b] = [p.a, p.b].map(g => cortes(g)); return { a1: a.a, b1: a.b, a2: b.a, b2: b.b }; };
  XG.figura('fr-apilada', {
    ini: () => ({ a1: 5, b1: 95, a2: 5, b2: 95 }),
    manijas: () => [['a1', 38], ['b1', 98], ['a2', 158], ['b2', 218]].map(([k, y]) => ({ k, min: 5, max: 95, paso: 5, r: 12, rot: v => `${R(v[k])}`, en: v => [GX(v[k]), y], de: x => (x - 20) / 3, limita: v => v.a1 < v.b1 && v.a2 < v.b2 })),
    ok: (v, p) => Object.entries(metas2(p)).every(([k, n]) => v[k] === n), sol: metas2, texto: p => { const m = metas2(p); return `${p.a.nom}: ${m.a1} y ${m.b1}; ${p.b.nom}: ${m.a2} y ${m.b2}`; },
    alto: () => 272, ms: 1000, pie: 'En cada barra, arrastra los dos cortes.',
    dib(v, K, p, f) {
      let h = '';
      [[p.a, v.a1, v.b1, 52], [p.b, v.a2, v.b2, 172]].forEach(([g, a, b, y]) => {
        const q = [0, a, b, 100];
        h += K.t(170, y - 36, `${g.nom}: ${g.k.map((n, i) => `${p.cats[i]} ${n}`).join(', ')}`, 's');
        for (let i = 0; i < 3; i++) h += K.r(GX(q[i]), y, GX(q[i + 1]) - GX(q[i]), 32, TONO[i], 3);
        h += K.l(GX(a), y - 14, GX(a), y + 32, 'gr') + K.l(GX(b), y, GX(b), y + 46, 'gr');
        h += K.f(f, [0, 1, 2].map(i => (q[i + 1] - q[i] >= 14 ? K.t((GX(q[i]) + GX(q[i + 1])) / 2, y + 21, `${R(q[i + 1] - q[i])} %`, 's') : '')).join(''));
      });
      h += [0, 50, 100].map(n => K.t(GX(n), 244, `${n} %`, 's tm')).join('');
      return h + p.cats.map((c, i) => K.r(46 + i * 100, 254, 12, 12, TONO[i], 3) + K.t(64 + i * 100, 264, c, 's', 'start')).join('');
    },
    aviso(v, p) { const m = metas2(p), g = v.a1 !== m.a1 || v.b1 !== m.b1 ? p.a : p.b; return `En «${g.nom}», halla qué porcentaje de sus ${suma(g.k)} es cada parte; el segundo corte junta las dos primeras.`; },
    bien: () => 'Las dos barras miden igual, así que los pedazos se comparan como porcentajes.',
  });

  FR.frases('fr-sostiene', 104, (K, p) => [[p.a, 'A', 6], [p.b, 'B', 54]].map(([[n, pc], g, y]) => K.t(20, y + 12, `grupo ${g}: ${n} personas`, 's', 'start') +
    K.r(20, y + 18, 300, 22, 'fc', 5) + K.r(20, y + 18, 3 * pc, 22, 'fa', 5) + K.t(20 + 1.5 * pc, y + 33, `${pc} % sí`, 's')).join(''), 'Toca lo que la figura y sus datos permiten afirmar.');

  // La torta de tres sectores.
  const grados = p => { const t = suma(p.k); return { a: 360 * p.k[0] / t, b: 360 * (p.k[0] + p.k[1]) / t }; };
  const PC = [170, 112], borde = g => [PC[0] + 78 * Math.sin(g * Math.PI / 180), PC[1] - 78 * Math.cos(g * Math.PI / 180)];
  XG.figura('fr-pastel', {
    ini: () => ({ a: 45, b: 90 }),
    manijas: () => ['a', 'b'].map(k => ({ k, min: 15, max: 345, paso: 15, r: 11, en: v => borde(v[k]), limita: v => v.a < v.b,
      de: (x, y, v) => { const g = (Math.atan2(x - PC[0], PC[1] - y) * 180 / Math.PI + 360) % 360; return Math.abs(g - v[k]) > 180 ? (v[k] > 180 ? 345 : 15) : g; } })),
    ok: (v, p) => v.a === grados(p).a && v.b === grados(p).b, sol: grados, texto: p => { const g = grados(p); return `sectores de ${g.a}°, ${g.b - g.a}° y ${360 - g.b}°`; }, alto: () => 230, ms: 1000, pie: 'Arrastra los dos bordes de los sectores.',
    dib(v, K, p, f) {
      const q = [0, v.a, v.b, 360];
      let h = K.t(170, 16, p.nom.map((n, i) => `${n} ${p.k[i]}`).join(' · '), 's');
      for (let i = 0; i < 3; i++) h += K.sec(PC[0], PC[1], 78, 90 - q[i + 1], 90 - q[i], TONO[i]);
      for (let i = 0; i < 3; i++) { const m = K.at(PC[0], PC[1], 48, 90 - (q[i] + q[i + 1]) / 2); if (q[i + 1] - q[i] >= 30) h += K.t(m[0], m[1] + 4, `${R(q[i + 1] - q[i])}°`, 's'); }
      h += p.nom.map((n, i) => K.r(22 + i * 106, 208, 12, 12, TONO[i], 3) + K.t(40 + i * 106, 218, n, 's', 'start')).join('');
      return h + K.f(f, K.c(PC[0], PC[1], 3, 'fk'));
    },
    aviso: (v, p) => (v.a !== grados(p).a ? `El primer sector es «${p.nom[0]}»: ¿qué parte de ${suma(p.k)} son ${p.k[0]}? Toma esa parte de 360°.` : `Revisa el segundo sector, «${p.nom[1]}»: su parte del total, aplicada a 360°.`),
    bien: () => 'Cada sector es la misma fracción de la vuelta que su dato es del total.',
  });

  // Los mismos datos en figuras distintas.
  const MX = i => (i % 2 ? 253 : 87), MY = i => 84 + Math.floor(i / 2) * 100;
  XG.marca('fr-mismos', {
    sitios: p => p.figs.map((_, i) => ({ x: MX(i), y: MY(i), w: 160, h: 92 })), alto: p => 34 + Math.ceil(p.figs.length / 2) * 100,
    fondo: (K, p) => K.t(170, 20, `tabla: A ${p.k[0]}, B ${p.k[1]}, C ${p.k[2]}`, 'ta'), nombre: (p, i) => `figura ${i + 1}`,
    cara(K, p, i) {
      const { tipo, v } = p.figs[i], x = MX(i), y = MY(i), L = 'ABC';
      if (tipo === 'barras') return v.map((n, j) => { const bx = x + (j - 1) * 44, alto = n * 44 / Math.max(...v); return K.r(bx - 13, y + 24 - alto, 26, alto, TONO[j], 0) + K.t(bx, y + 20 - alto, n, 's') + K.t(bx, y + 39, L[j], 's tm'); }).join('');
      if (tipo === 'torta') {
        let g = 0, h = '';
        v.forEach((n, j) => { const a = g, b = g + n * 3.6; g = b; const m = K.at(x - 24, y, 24, 90 - (a + b) / 2); h += K.sec(x - 24, y, 39, 90 - b, 90 - a, TONO[j]) + K.t(m[0], m[1] + 4, n, 's'); });
        return h + [0, 1, 2].map(j => K.r(x + 32, y - 28 + j * 18, 11, 11, TONO[j], 2) + K.t(x + 50, y - 18 + j * 18, L[j], 's', 'start')).join('') + K.t(x + 48, y + 38, 'en %', 's tm');
      }
      let a = x - 70, h = K.t(x, y - 24, 'en %', 's tm');
      v.forEach((n, j) => { const w = n * 1.4; h += K.r(a, y - 12, w, 28, TONO[j], 0) + K.t(a + w / 2, y + 7, n, 's') + K.t(a + w / 2, y + 34, L[j], 's tm'); a += w; });
      return h;
    },
    sol: p => idx(p.figs.length, i => p.figs[i].si), aviso(on, p) { const i = on.findIndex((x, k) => x && !p.figs[k].si); return i >= 0 ? p.figs[i].no : p.falta; },
    bien: p => p.ok, texto: p => idx(p.figs.length, i => p.figs[i].si).map(i => `figura ${i + 1}`).join(', '), pie: 'Toca todas las figuras que cuentan lo mismo que la tabla.',
  });

  // En movimiento: la distancia entre dos porcentajes.
  const pct = ([k, n]) => 100 * k / n, dif = t => pct(t.a) - pct(t.b);
  XG.tiros('fr-tiro-puntos', {
    perilla: () => ({ et: 'diferencia', min: 0, max: 12, cara: v => v * 5, lee: v => `${v * 5} puntos` }), meta: t => dif(t) / 5, alto: 150, ms: 1400,
    dib(t, v, K, p, f) {
      const bien = v != null && f >= 1 && v * 5 === dif(t);
      let h = [[t.a, 'A', 8], [t.b, 'B', 58]].map(([g, n, y]) => K.t(20, y + 12, `${n}: ${g[0]} de ${g[1]}`, 's', 'start') + K.r(20, y + 18, 300, 22, 'fc', 5) +
        (bien ? K.r(20, y + 18, 3 * pct(g), 22, 'fo', 5) + K.t(320, y + 12, `${pct(g)} %`, 's to', 'end') : '')).join('');
      if (v != null) h += K.l(20, 118, 20 + 15 * v * f, 118, bien ? 'lo gr' : f >= 1 ? 'lf gr' : 'la gr') + K.f(f, K.t(170, 142, `${v * 5} puntos porcentuales`, 's'));
      return h;
    },
    falla: (t, v) => (v * 5 > dif(t) ? 'Esa distancia es muy grande: halla el porcentaje de cada grupo y resta.' : 'Falta distancia: halla el porcentaje de cada grupo y resta.'),
    cuenta: t => `$${pct(t.a)}\\,\\% - ${pct(t.b)}\\,\\% = ${dif(t)} \\text{ puntos}$`, pie: 'Estira hasta la diferencia en puntos y suelta.',
  });
})();
;
//#archivo js/games/probabilidad-escena.js
// Ejercicios de «Probabilidad» (pu-pb-1 y pu-pb-2) con las escenas de la explicación: la ruleta, las urnas, la tabla de dos dados, la escala
// de 0 a 1, el cuadro de casillas y la bolsa que cambia. Armazones en figura-kit, logica-kit, conteo-escena y proposiciones-escena.
(() => {
  const R = Math.round, N = x => String(R(x * 100) / 100), idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const neutro = ['Se pasó. Vuelve a contar.', 'Le faltó. Vuelve a contar.'];
  const bolas = (K, n, k, x, y, cols, cls) => Array.from({ length: R(n) }, (_, i) => K.c(x + (i % cols) * 22, y + Math.floor(i / cols) * 22, 9, i < k ? 'fF' : cls || 'fA')).join('');

  // -------------------------------------------------------------------------------------------- pu-pb-1 · espacio muestral y Laplace
  const RU = (i, n, r) => { const a = (90 - (i + 0.5) * 360 / n) * Math.PI / 180; return [170 + r * Math.cos(a), 104 - r * Math.sin(a)]; };
  XG.marca('ruleta-favorables', {
    sitios: p => p.nums.map((_, i) => { const [x, y] = RU(i, p.nums.length, 70); return { x, y, w: 36, h: 36, red: true }; }), cara: (K, p, i) => { const [x, y] = RU(i, p.nums.length, 70); return K.t(x, y + 6, p.nums[i], 'b'); }, alto: () => 208,
    fondo: (K, p) => K.c(170, 104, 100, 'fc') + p.nums.map((_, i) => K.l(170, 104, ...K.at(170, 104, 100, 90 - i * 360 / p.nums.length), 'lm')).join(''),
    sol: p => idx(p.nums.length, i => p.f(p.nums[i])), aviso(on, p) { const i = on.findIndex((x, k) => x && !p.f(p.nums[k])); return i < 0 ? 'Falta otro: basta con que cumpla una de las dos cosas.' : `El ${p.nums[i]} no cumple ninguna de las dos cosas.`; }, bien: p => p.ok, texto: p => p.nums.filter(p.f).join(', '), pie: 'Toca todos los favorables.',
  });
  XG.figura('iguala-urnas', {
    ini: () => ({ x: 0 }), manijas: p => [{ k: 'x', min: 0, max: p.max, paso: 1, et: 'verdes en la urna B' }], ok: (v, p) => p.b * p.t === p.a * (p.b + v.x), sol: p => ({ x: p.b * p.t / p.a - p.b }), texto: p => `${p.b * p.t / p.a - p.b} verdes`, alto: () => 196, ms: 900, pie: 'Echa verdes en la urna B.',
    dib: (v, K, p, f) => K.r(12, 24, 148, 98, 'fn', 14) + K.r(180, 24, 148, 98, 'fn', 14) + K.t(86, 16, 'urna A', 's tm') + K.t(254, 16, 'urna B', 's tm') + bolas(K, p.t, p.a, 30, 42, 6) + bolas(K, p.b + R(v.x), p.b, 198, 42, 6) + K.f(f, K.t(86, 140, `${p.a}/${p.t}`, 'b') + K.t(254, 140, `${p.b}/${p.b + R(v.x)}`, 'b')),
    aviso: (v, p) => `En la B quedan ${p.b} naranjas de ${p.b + v.x}, y esa parte es ${p.b * p.t > p.a * (p.b + v.x) ? 'mayor' : 'menor'} que ${p.a} de ${p.t}.`, bien: (v, p) => `${p.a} de ${p.t} es la misma parte que ${p.b} de ${p.b + v.x}.`,
  });
  const DX = j => 64 + j * 48, DY = i => 42 + i * 32;
  XG.marca('tabla-diferencia', {
    sitios: () => idx(36, () => true).map(k => ({ x: DX(k % 6), y: DY(Math.floor(k / 6)), w: 44, h: 30 })), cara: (K, p, k, on) => K.t(DX(k % 6), DY(Math.floor(k / 6)) + 5, on ? '✓' : '·', 'b'), alto: () => 220, nombre: (p, k) => `${Math.floor(k / 6) + 1} y ${k % 6 + 1}`,
    fondo: K => [1, 2, 3, 4, 5, 6].map(n => K.t(DX(n - 1), 20, n, 's ta') + K.t(24, DY(n - 1) + 5, n, 's tg')).join(''),
    sol: p => idx(36, k => p.f(Math.floor(k / 6) + 1, k % 6 + 1)), aviso(on, p) { const k = on.findIndex((x, i) => x && !p.f(Math.floor(i / 6) + 1, i % 6 + 1)); return k < 0 ? 'Faltan parejas: recuerda que cada una sale también al revés.' : `Con ${Math.floor(k / 6) + 1} y ${k % 6 + 1} la diferencia es ${Math.abs(Math.floor(k / 6) - k % 6)}.`; }, bien: p => p.ok, texto: p => p.texto, pie: 'Fila: primer dado. Columna: segundo dado.',
  });
  XG.renglones('cuantas-parejas', { w: 64, x: 270 });
  XG.renglones('cero-a-uno', { w: 60, x: 274 });
  XG.figura('punto-escala', {
    ini: () => ({ x: 0 }), manijas: () => [{ k: 'x', min: 0, max: 1, paso: 0.05, r: 12, en: v => [30 + v.x * 280, 112], de: x => (x - 30) / 280 }], ok: (v, p) => Math.abs(v.x - p.k / p.n) < 1e-9, sol: p => ({ x: p.k / p.n }), texto: p => `${p.k}/${p.n} = ${N(p.k / p.n)}`, alto: () => 152, ms: 900, pie: 'Arrastra el punto.',
    dib: (v, K, p, f) => bolas(K, p.n, p.k, 170 - (p.n - 1) * 11, 24, 20) + K.l(30, 112, 310, 112, 'gr') + [['0', 0], ['1/2', 0.5], ['1', 1]].map(([t, x]) => K.l(30 + x * 280, 106, 30 + x * 280, 118) + K.t(30 + x * 280, 142, t)).join('') + Array.from({ length: 21 }, (_, i) => K.l(30 + i * 14, 109, 30 + i * 14, 115, 'lm')).join('') + K.t(30, 84, 'imposible', 's tm') + K.t(306, 84, 'seguro', 's tm') + K.f(f, K.t(Math.max(30, Math.min(300, 30 + v.x * 280)), 66, N(v.x), 'b')),
    aviso: (v, p) => `Pusiste ${N(v.x)}: así sería más ${v.x > p.k / p.n ? 'fácil' : 'difícil'} de lo que es. Compara las naranjas con todas las bolas.`, bien: (v, p) => `${p.k} de ${p.n} es ${N(v.x)}.`,
  });
  XG.cuenta('grupo-gafas', 62, (K, p) => Array.from({ length: p.n }, (_, i) => { const m = i < p.m, g = m ? i < p.mg : i - p.m < p.hg, x = 34 + (i % 15) * 19.4, y = 12 + Math.floor(i / 15) * 32; return K.c(x, y, 8, m ? 'fa' : 'fg') + (g ? K.l(x - 6, y - 1, x + 6, y - 1, 'gr') : ''); }).join(''));
  XG.ascensor('sube-favorables', 40, 1, neutro);

  // ----------------------------------------------------------------------------------------- pu-pb-2 · complemento e independencia
  XG.renglones('lo-que-falta', { w: 64, x: 284 });
  const GX = j => 84 + j * 50, GY = i => 52 + i * 42;
  XG.marca('cruce-sin-b', {
    sitios: p => idx(p.c * p.f, () => true).map(k => ({ x: GX(k % p.c), y: GY(Math.floor(k / p.c)), w: 46, h: 38 })), cara: (K, p, k, on) => K.t(GX(k % p.c), GY(Math.floor(k / p.c)) + 6, on ? '✓' : '·', 'b'), alto: p => GY(p.f - 1) + 26, nombre: (p, k) => `${k % p.c < p.a ? 'A' : 'no A'} y ${Math.floor(k / p.c) < p.b ? 'B' : 'no B'}`,
    fondo: (K, p) => idx(p.c, () => true).map(j => K.t(GX(j), 24, j < p.a ? 'A' : 'no A', j < p.a ? 's ta' : 's tm')).join('') + idx(p.f, () => true).map(i => K.t(50, GY(i) + 5, i < p.b ? 'B' : 'no B', i < p.b ? 's tg' : 's tm', 'end')).join(''),
    sol: p => idx(p.c * p.f, k => k % p.c < p.a && Math.floor(k / p.c) >= p.b), aviso(on, p) { const k = on.findIndex((x, i) => x && !(i % p.c < p.a && Math.floor(i / p.c) >= p.b)); return k < 0 ? 'Faltan casillas que están en A y no en B.' : k % p.c >= p.a ? 'Marcaste una columna en la que A no pasa.' : 'Marcaste una fila en la que B sí pasa.'; }, bien: p => p.ok, texto: p => p.texto, pie: 'Toca las casillas.',
  });
  XG.cuenta('fallan-todos', 52, (K, p) => [[110, p.x, 'fa'], [230, p.y, 'fg']].map(([x, t, c]) => K.r(x - 50, 8, 100, 36, c, 8) + K.t(x, 31, t, 's')).join(''));
  XG.frases('no-se-afectan');
  XG.rotula('arbol-bolsa', {
    slots: () => [36, 80, 126, 170].map(y => ({ x: 236, y, w: 56, h: 36 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 198, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => bolas(K, p.n + p.v, p.n, 18, 88, 3) + K.l(82, 103, 126, 58, 'lm') + K.l(82, 103, 126, 148, 'lm') + K.c(138, 58, 11, 'fF') + K.c(138, 148, 11, 'fA') + K.t(96, 70, p.p1[0], 's', 'end') + K.t(96, 144, p.p1[1], 's', 'end') + [[58, 36, 'fF'], [58, 80, 'fA'], [148, 126, 'fF'], [148, 170, 'fA']].map(([a, b, c]) => K.l(150, a, 206, b, 'lm') + K.c(290, b, 11, c)).join('') + K.t(138, 16, '1.ª', 's tm') + K.t(290, 16, '2.ª', 's tm'),
  });
  XG.renglones('devuelve-o-no', { w: 64, x: 290 });
  XG.figura('falla-cuadrado', {
    ini: () => ({ q: 0.9 }), manijas: () => [{ k: 'q', min: 0.02, max: 1, paso: 0.02, et: 'probabilidad de que falle uno' }], ok: (v, p) => Math.abs(1 - v.q * v.q - p.al) < 1e-9, sol: p => ({ q: Math.sqrt(1 - p.al) }), texto: p => N(Math.sqrt(1 - p.al)), alto: () => 208, ms: 900, pie: 'Mueve la probabilidad de fallar.',
    dib(v, K, p, f) { const L = 130, s = v.q * L; return K.r(105, 14, L, L, 'fa', 2) + K.r(105, 14, s, s, 'ff', 2) + K.t(105 + s / 2, 18 + s / 2, s > 92 ? 'fallan los dos' : '', 's') + K.f(f, K.t(96, 60, N(v.q * v.q), 'b tf', 'end') + K.t(244, 130, N(1 - v.q * v.q), 'b ta', 'start')); },
    aviso: (v, p) => `Fallarían los dos con probabilidad ${N(v.q * v.q)}, y acertaría al menos uno con ${N(1 - v.q * v.q)}.`, bien: (v, p) => `${N(v.q)} · ${N(v.q)} = ${N(v.q * v.q)}, y 1 − ${N(v.q * v.q)} = ${N(p.al)}.`,
  });
  XG.ascensor('sube-por-ciento', 100, 2, neutro);
})();
;
//#archivo js/games/hoja-kit.js
// Kit de los ejercicios de lectura en los que el texto es la escena (spec 2026-11-24-lectura-explora). Va después de
// explora-kit.js y lectura-kit.js. Armazones sobre XG.juego (estado puro; nada dice si va bien hasta comprobar):
//   HOJA.toca(nombre, d)    se tocan trozos del texto (subrayar, tachar).            estado { m: [claves] }
//   HOJA.zonas(nombre, d)   fichas que van al margen o a huecos de la escena.        estado { en: [zona por ficha, −1 = bandeja] }
//   HOJA.pinta(nombre, d)   se pintan oraciones con marcadores.                      estado { c: [marcador por línea, −1] }
//   HOJA.regla(nombre, d)   perillas que recorren palabras que miden.                   estado { v: [tope por fila] }
//   HOJA.hilos(nombre, d)   se tira un hilo de cada tarjeta a un punto del texto.    estado { a: [destino por tarjeta, −1] }
//   HOJA.ordena(nombre, d)  tiras que se mueven hasta que el orden tiene sentido.    estado { o: [índices], t: ya se movió }
// `p.mira[i]` es el aviso de la ficha o tarjeta i cuando quedó mal: cierto en cualquier sitio equivocado y sin dar la respuesta.
// `p.luz` = [[párrafo, trozo literal]]: las palabras que lo prueban, que se encienden al final.
const HOJA = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const luzDe = (t, n, luz = []) => luz.filter(l => l[0] === n).reduce((h, l) => h.replace(esc(l[1]), m => `<mark class="hj-luz">${m}</mark>`), fmt(t));
  // Un texto dibujado (discontinuo-kit.js, `doc.piezas`) tiene por oraciones los letreros de cada pieza.
  const oraciones = (p, n) => (p.trozos?.[n] ? p.trozos[n].split('|') : p.doc.piezas?.[n - 1]?.f || LEC.sentences(p.doc.paras[n - 1]));
  const parr = (n, dentro, o = {}) => `<div class="hj-p ${o.cls || ''}${o.dib ? ' hj-dib' : ''}" data-p="${n}" ${o.attr || ''}><b class="hj-n" aria-label="párrafo ${n}">${n}</b>${o.antes || ''}${o.dib ? dentro : `<p>${dentro}</p>`}</div>`;
  const cabeza = d => `<header class="hj-cab"><h4 data-b="titulo">${esc(d.title)}</h4>${d.ficha ? `<p>${['autor', 'fuente', 'fecha'].map(k => `<span data-b="${k}">${esc(d.ficha[k])}</span>`).join('<i>·</i>')}</p>` : ''}</header>`;
  // La hoja: título y párrafos (todos, o los `nums`). `trozo(n, i, t)` envuelve cada oración.
  function hoja(p, o = {}) {
    const d = p.doc, nums = o.nums || d.paras.map((_, i) => i + 1);
    const parrafo = n => {
      const z = d.piezas?.[n - 1];
      if (z) return parr(n, DIB.pieza(z, i => (o.trozo ? o.trozo(n, i, z.f[i]) : luzDe(z.f[i], n, p.luz)), { luz: DIB.deLuz(p.luz, n) }), { ...o.parr?.(n), dib: true });
      return parr(n, o.trozo ? oraciones(p, n).map((t, i) => o.trozo(n, i, t)).join(p.trozos?.[n] ? '' : ' ') : luzDe(d.paras[n - 1], n, p.luz), o.parr?.(n));
    };
    return `<article class="hj-hoja ${d.piezas ? 'dibujada ' : ''}${o.cls || ''}" ${o.attr || ''}>${o.cab ?? cabeza(d)}${nums.map(parrafo).join('')}</article>`;
  }
  // El texto entero, plegado: en el examen siempre se puede volver a él.
  const completo = (d, luz) => (Array.isArray(d) ? d.map((x, i) => completo(x, i ? [] : luz).replace('Ver el texto completo', `Ver el Texto ${['Uno', 'Dos'][i]}`)).join('') : `<details class="hj-todo"><summary>Ver el texto completo</summary>${hoja({ doc: d, luz })}</details>`);
  // Los juegos que preguntan por el dibujo sin escribir el texto lo dejan a un toque (solo si está dibujado).
  const dibujo = p => (p.doc?.piezas ? completo(p.docs || p.doc) : '');
  // El número de un trozo cuando se cuentan seguidos los de los párrafos `p.nums`.
  const indice = (p, n, i) => p.nums.slice(0, p.nums.indexOf(n)).reduce((s, k) => s + oraciones(p, k).length, 0) + i;
  // Lo tapado tampoco se lee con lector de pantalla hasta que se destapa.
  const tapa = (root, si) => root.querySelectorAll('.hj-hoja.cortina .hj-p, .hj-velo, .hj-queda').forEach(x => (si ? x.setAttribute('aria-hidden', 'true') : x.removeAttribute('aria-hidden')));
  const prende = root => tapa(root, false) || root.querySelectorAll('.hj-luz').forEach((m, i) => { m.style.setProperty('--d', `${i * 260}ms`); m.classList.add('on'); if (!i) aVer(root, m); });
  // En un texto largo, lo primero que se enciende queda a la vista (el aviso tapa la mitad de abajo en el celular).
  const aVer = (root, m) => setTimeout(() => {
    const s = root.isConnected && quienRueda(root); if (!s) return;
    const r = s.getBoundingClientRect(), y = m.getBoundingClientRect().top, fb = document.querySelector('.feedback.show')?.getBoundingClientRect();
    const abajo = fb && fb.left < r.right && fb.right > r.left ? Math.min(r.bottom, fb.top) : r.bottom;
    if (y < r.top + 10 || y > abajo - 30) s.scrollBy({ top: (y - r.top - (abajo - r.top) / 3) / zk(), behavior: quieto() ? 'auto' : 'smooth' });
  }, 700);
  const quieto = () => typeof xpStill === 'function' && xpStill();
  const tactil = () => { if (typeof xpTick === 'function') xpTick(); };

  // Se arrastra la ficha, o se toca la ficha y luego el sitio (dedo, ratón o teclado). Cerca del borde, la hoja se desplaza sola.
  function manos(ui, root, pon) {
    let sel = null;
    const elige = el => { root.querySelectorAll('.hj-sel').forEach(x => x.classList.remove('hj-sel')); sel = el ? el.dataset.f : null; el?.classList.add('hj-sel'); root.querySelectorAll('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === el)); root.classList.toggle('hj-lleva', !!el); };
    XG.arrastra(ui, root, '[data-f]', {
      onDrop: (el, z) => { elige(null); pon(+el.dataset.f, +z.dataset.drop); },
      onTap: el => {
        const z = el.closest('[data-drop]');
        if (sel === el.dataset.f) { elige(null); return pon(+el.dataset.f, -1); }
        if (sel != null && z && z.dataset.drop !== '-1') { const f = +sel; elige(null); return pon(f, +z.dataset.drop); }
        elige(el); XS.tick(2);
      },
    });
    root.addEventListener('click', e => {
      if (ui.locked || root.dataset.dragged || sel == null || e.target.closest('[data-f]')) return;
      const z = e.target.closest('[data-drop]');
      if (z && root.contains(z)) { const f = +sel; elige(null); pon(f, +z.dataset.drop); }
    });
    root.addEventListener('keydown', e => {
      if (ui.locked || e.target.dataset?.drop == null || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.stopPropagation(); e.preventDefault(); e.target.click();
    });
    desplaza(ui, root);
  }
  const quienRueda = root => { const h = root.querySelector('.hj-esc'); return h && h.scrollHeight > h.clientHeight + 6 && getComputedStyle(h).overflowY === 'auto' ? h : root.closest('.lesson-body'); };
  function desplaza(ui, root, llevando = () => !!document.querySelector('.exq-ghost')) {
    let y = 0, t = 0;
    const paso = () => {
      t = 0;
      if (!llevando()) return;
      const s = quienRueda(root); if (!s) return;
      const r = s.getBoundingClientRect(), m = root.querySelector('.hj-mesa')?.getBoundingClientRect();
      const abajo = m && m.top > r.top + 120 && m.left < r.left + 20 && m.top < r.bottom ? m.top : r.bottom;
      const v = y < r.top + 54 ? -7 : y > abajo - 54 && y < abajo ? 7 : 0;
      if (v) s.scrollTop += v;
      t = requestAnimationFrame(paso);
    };
    const mueve = e => { y = e.clientY; if (!t && llevando()) t = requestAnimationFrame(paso); };
    window.addEventListener('pointermove', mueve);
    ui.limpia(() => { window.removeEventListener('pointermove', mueve); cancelAnimationFrame(t); });
  }
  // Se revisa marca por marca: `lista` = [[elemento, si va bien]].
  function revisa(ui, lista, fin) {
    let i = 0;
    const cada = quieto() ? 0 : Math.max(160, Math.min(420, 2200 / Math.max(1, lista.length)));
    (function sig() {
      if (i >= lista.length) return ui.espera(quieto() ? 0 : 380, fin);
      const [el, ok] = lista[i++];
      if (el) { el.classList.add(ok ? 'hj-bien' : 'hj-mal'); if (ok) XS.pop(); else XS.nope(); }
      ui.espera(cada, sig);
    })();
  }
  // Lo que pasa al comprobar, igual en todos: revisar, decir, y si falló mostrar la buena.
  function cierra(ui, ok, { lista, aviso, bien, buena, final }) {
    ui.nota('');
    revisa(ui, lista(), () => {
      if (ok) { final(); return ui.nota(bien); }
      ui.nota(aviso, true);
      ui.espera(2400, () => { buena(); final(); ui.nota(bien); });
    });
  }
  const igual = (c, z) => (c == null ? z === -1 : Array.isArray(c) ? c.includes(z) : c === z);
  const base = c => (c == null ? -1 : Array.isArray(c) ? c[0] : c);

  // ------------------------------------------------------------------------------------------------ fichas a zonas o huecos
  // d: { escena(p) → html con HOJA.zona(i, rótulo); varias; minimo(p); vivo(root, p, s); final(root, p); rot(p, i); cara(p, k) }
  // Con `cara` la ficha se dibuja (un dibujo y su nombre) y p.fichas[k] es como se llama.
  // p: { fichas, va: [zona | [zonas] | null por ficha], mira, bien, luz }
  const zona = (i, rot = '', cls = '', nombre = '') => `<span class="hj-z ${cls}" data-drop="${i}" tabindex="0" role="button" data-nom="${esc(nombre || rot || `lugar ${i + 1}`)}" aria-label="${esc(nombre || rot || `lugar ${i + 1}`)}"><span class="hj-dentro" data-z="${i}" data-rot="${esc(rot)}"></span></span>`;
  function zonas(nombre, d) {
    XG.juego(nombre, {
      tipo: 'zonas', varias: !!d.varias, ini: p => ({ en: p.fichas.map(() => -1) }), ok: (s, p) => p.va.every((c, f) => igual(c, s.en[f])),
      listo: (s, p) => s.en.filter(z => z >= 0).length >= p.va.filter(c => c != null).length,
      sol: p => ({ en: p.va.map(base) }), rot: (p, i) => d.rot(p, i),
      texto: p => p.va.map((c, f) => (c == null ? '' : `${d.rot(p, base(c))} → ${p.fichas[f]}`)).filter(Boolean).join(' · '),
      monta(stage, p, ui) {
        stage.innerHTML = `<div class="hj hj-${nombre}"><div class="hj-esc">${d.escena(p)}</div><div class="hj-mesa"><div class="hj-band" data-drop="-1" aria-label="fichas"></div></div></div>`;
        const root = stage.firstChild, band = root.querySelector('.hj-band'), orden = LEC.mix(p.fichas);
        tapa(root, true);
        const pinta = () => {
          const s = ui.s, foco = document.activeElement?.dataset?.f;
          const ficha = k => (d.cara ? `<button type="button" class="hj-f hj-dibujo" data-f="${k}" aria-label="${esc(p.fichas[k])}">${d.cara(p, k)}</button>` : `<button type="button" class="hj-f" data-f="${k}">${esc(p.fichas[k])}</button>`);
          band.innerHTML = orden.filter(k => s.en[k] < 0).map(ficha).join('');
          root.classList.toggle('hj-vacia', !band.innerHTML);
          root.querySelectorAll('[data-z]').forEach(z => {
            const l = orden.filter(k => s.en[k] === +z.dataset.z);
            z.innerHTML = l.map(ficha).join('') || (z.dataset.rot ? `<em>${esc(z.dataset.rot)}</em>` : '');
            z.parentElement.classList.toggle('hj-llena', l.length > 0);
            z.parentElement.setAttribute('aria-label', `${z.parentElement.dataset.nom}${l.length ? `: ${l.map(k => p.fichas[k]).join(', ')}` : ''}`);
          });
          if (foco != null) root.querySelector(`[data-f="${foco}"]`)?.focus({ preventScroll: true });
          d.vivo?.(root, p, s);
        };
        pinta();
        ui.nota(p.ayuda || d.ayuda || 'Arrastra cada ficha, o tócala y luego toca su lugar.');
        manos(ui, root, (f, z) => {
          const en = [...ui.s.en], antes = en[f];
          if (z >= 0 && !d.varias) { const otra = en.findIndex((q, k) => q === z && k !== f); if (otra >= 0) en[otra] = antes; }
          en[f] = z; ui.set({ en }); XS.pop(); tactil(); pinta();
        });
        const el = f => root.querySelector(`[data-f="${f}"]`);
        return okk => {
          const s = ui.s; root.classList.add('hj-fin');
          const malas = p.va.map((c, f) => (igual(c, s.en[f]) ? -1 : f)).filter(f => f >= 0);
          cierra(ui, okk, {
            lista: () => s.en.map((z, f) => [z, f]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0]).map(([, f]) => [el(f), !malas.includes(f)]),
            aviso: p.mira?.[malas.find(f => s.en[f] >= 0) ?? malas[0]] || '', bien: p.bien,
            buena() { ui.muestra({ en: p.va.map(base) }); pinta(); p.va.forEach((c, f) => c != null && el(f)?.classList.add('hj-bien')); },
            final() { prende(root); d.final?.(root, p, ui); },
          });
        };
      },
    });
  }

  // ------------------------------------------------------------------------------------------------------- tocar trozos
  // d: { escena(p, T) con T(clave, texto) → trozo; claves(p); texto(p); modo: 'subraya' | 'tacha'; ayuda; final }
  // p: { va: [claves], n, mira: { clave: aviso }, falta }
  function toca(nombre, d) {
    XG.juego(nombre, {
      tipo: 'toca', ini: () => ({ m: [] }), claves: p => d.claves(p).map(String),
      listo: (s, p) => (p.n ? s.m.length === p.n : s.m.length > 0),
      ok: (s, p) => [...s.m].sort().join() === p.va.map(String).sort().join(),
      sol: p => ({ m: p.va.map(String) }), texto: p => d.texto(p),
      monta(stage, p, ui) {
        stage.innerHTML = `<div class="hj hj-${nombre} hj-toca hj-${d.modo}"><div class="hj-esc">${d.escena(p, (k, t) => `<span class="hj-t" data-k="${k}" role="button" tabindex="0" aria-pressed="false">${fmt(t)}</span>`)}</div></div>`;
        const root = stage.firstChild, q = k => root.querySelector(`.hj-t[data-k="${k}"]`), va = p.va.map(String);
        const pinta = () => {
          root.querySelectorAll('.hj-t').forEach(t => { const on = ui.s.m.includes(t.dataset.k); t.classList.toggle('on', on); t.setAttribute('aria-pressed', on); });
          d.vivo?.(root, p, ui.s);
        };
        const pon = k => {
          if (ui.locked) return;
          const m = ui.s.m.includes(k) ? ui.s.m.filter(x => x !== k) : p.n && ui.s.m.length >= p.n ? [...ui.s.m.slice(1), k] : [...ui.s.m, k];
          ui.set({ m }); XS.pop(); tactil(); pinta();
        };
        root.addEventListener('click', e => { const t = e.target.closest('.hj-t'); if (t) pon(t.dataset.k); });
        root.addEventListener('keydown', e => { const t = e.target.closest?.('.hj-t'); if (t && !ui.locked && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); pon(t.dataset.k); } });
        ui.nota((p.ayuda || d.ayuda || 'Toca una oración para subrayarla; otro toque la suelta.') + (p.n > 1 ? ` Son ${p.n}.` : ''));
        pinta();
        return okk => {
          const m = ui.s.m; root.classList.add('hj-fin');
          const mala = m.find(k => !va.includes(k));
          cierra(ui, okk, {
            lista: () => [...root.querySelectorAll('.hj-t')].filter(t => m.includes(t.dataset.k)).map(t => [t, va.includes(t.dataset.k)]),
            aviso: (mala != null && p.mira?.[mala]) || p.falta || '', bien: p.bien,
            buena() { ui.muestra({ m: va }); pinta(); root.querySelectorAll('.hj-mal').forEach(t => t.classList.remove('hj-mal')); va.forEach(k => q(k)?.classList.add('hj-bien')); },
            final() { prende(root); d.final?.(root, p, ui); },
          });
        };
      },
    });
  }

  // ------------------------------------------------------------------------------------------------ pintar con marcadores
  // Se escoge un marcador y se tocan oraciones (o se arrastra el marcador hasta la oración).
  // d: { escena(p, T) }   p: { lineas, plumas, va: [pluma por línea], mira }    estado { c: [pluma por línea, −1 sin pintar] }
  function pinta(nombre, d) {
    XG.juego(nombre, {
      tipo: 'pinta', ini: p => ({ c: p.lineas.map(() => -1) }), listo: s => s.c.every(x => x >= 0),
      ok: (s, p) => s.c.join() === p.va.join(), sol: p => ({ c: [...p.va] }),
      texto: p => p.lineas.map((t, i) => `${t.length > 34 ? `«${t.split(' ').slice(0, 4).join(' ')}…»` : `«${t}»`} → ${p.plumas[p.va[i]]}`).join(' · '),
      monta(stage, p, ui) {
        stage.innerHTML = `<div class="hj hj-${nombre} hj-pinta"><div class="hj-esc">${d.escena(p, (i, t) => `<p class="hj-linea" data-drop="${i}" data-l="${i}" tabindex="0" role="button"><span>${fmt(t)}</span><small></small></p>`)}</div><div class="hj-mesa"><div class="hj-band">${p.plumas.map((t, k) => `<button type="button" class="hj-f hj-pluma m${k}" data-f="${k}" aria-pressed="${!k}"><i></i>${esc(t)}</button>`).join('')}</div></div></div>`;
        const root = stage.firstChild, L = i => root.querySelector(`[data-l="${i}"]`);
        let pluma = 0;
        const draw = () => {
          p.lineas.forEach((t, i) => {
            const k = ui.s.c[i], el = L(i);
            el.className = `hj-linea${k >= 0 ? ` m${k}` : ''}`; el.lastChild.textContent = k >= 0 ? p.plumas[k] : '';
            el.setAttribute('aria-label', `${t} ${k >= 0 ? p.plumas[k] : 'sin pintar'}`);
          });
          root.querySelectorAll('.hj-pluma').forEach((b, k) => { b.classList.toggle('hj-sel', k === pluma); b.setAttribute('aria-pressed', k === pluma); });
        };
        const pon = (i, k) => { const c = [...ui.s.c]; c[i] = c[i] === k ? -1 : k; ui.set({ c }); XS.pop(); tactil(); draw(); };
        XG.arrastra(ui, root, '[data-f]', { onDrop: (el, z) => { pluma = +el.dataset.f; if (ui.s.c[+z.dataset.drop] !== pluma) pon(+z.dataset.drop, pluma); else draw(); }, onTap: el => { pluma = +el.dataset.f; XS.tick(pluma * 3); draw(); } });
        const linea = e => (ui.locked || root.dataset.dragged ? null : e.target.closest?.('.hj-linea'));
        root.addEventListener('click', e => { const x = linea(e); if (x) pon(+x.dataset.l, pluma); });
        root.addEventListener('keydown', e => { const x = linea(e); if (x && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); pon(+x.dataset.l, pluma); } });
        desplaza(ui, root);
        draw();
        ui.nota('Escoge un marcador y toca las oraciones; con otro toque se borra.');
        return okk => {
          const s = ui.s; root.classList.add('hj-fin');
          const mala = s.c.findIndex((k, i) => k !== p.va[i]);
          cierra(ui, okk, {
            lista: () => s.c.map((k, i) => [L(i), k === p.va[i]]), aviso: p.mira[mala] || '', bien: p.bien,
            buena() { ui.muestra({ c: [...p.va] }); draw(); p.va.forEach((_, i) => L(i).classList.add('hj-bien')); }, final() { prende(root); },
          });
        };
      },
    });
  }

  // ------------------------------------------------------------------------------------------------ ajustar con perillas
  // Cada perilla recorre palabras que miden (algunos … todos) y la oración se escribe sola.
  // d: { tras(p) }   p: { filas: [{ antes, topes, despues, va, ini }], mira }    estado { v: [tope por fila, −1 sin tocar] }
  function regla(nombre, d) {
    const ini = f => f.ini ?? (f.va === 0 ? f.topes.length - 1 : 0);
    XG.juego(nombre, {
      tipo: 'regla', ini: p => ({ v: p.filas.map(ini), t: false }), inicio: ini, listo: s => s.t,
      ok: (s, p) => p.filas.every((f, i) => s.v[i] === f.va), sol: p => ({ v: p.filas.map(f => f.va), t: true }),
      texto: p => p.filas.map(f => `${f.antes} ${f.topes[f.va]}${f.despues ? ` ${f.despues}` : ''}`).join(' · '),
      monta(stage, p, ui) {
        stage.innerHTML = `<div class="hj hj-${nombre} hj-reglas"><div class="hj-esc">${d.cabeza?.(p) || ''}${p.filas.map((f, i) => `<section class="hj-regla" data-i="${i}"><p>${esc(f.antes)} <b></b> ${esc(f.despues || '')}</p><div></div></section>`).join('')}${d.tras(p)}</div></div>`;
        const root = stage.firstChild, S1 = i => root.querySelector(`.hj-regla[data-i="${i}"]`);
        const di = () => p.filas.forEach((f, i) => { S1(i).querySelector('b').textContent = f.topes[ui.s.v[i]]; });
        const ps = p.filas.map((f, i) => XG.perilla(ui, S1(i).lastElementChild, { et: '', min: 0, max: f.topes.length - 1, v: ini(f), cara: () => '', lee: v => f.topes[v], on: v => { const q = [...ui.s.v]; q[i] = v; ui.set({ v: q, t: true }); di(); } }));
        di(); ui.nota('Mueve las perillas: la oración cambia sola.');
        return okk => {
          const s = ui.s; root.classList.add('hj-fin');
          const mala = p.filas.findIndex((f, i) => s.v[i] !== f.va);
          cierra(ui, okk, {
            lista: () => p.filas.map((f, i) => [S1(i), s.v[i] === f.va]), aviso: p.mira[mala] || '', bien: p.bien,
            buena() { ui.muestra({ v: p.filas.map(f => f.va), t: true }); p.filas.forEach((f, i) => { ps[i].set(f.va); S1(i).classList.remove('hj-mal'); S1(i).classList.add('hj-bien'); }); di(); }, final() { prende(root); },
          });
        };
      },
    });
  }

  // ------------------------------------------------------------------------------------------------------- tirar hilos
  // d: { escena(p) con [data-t="i"] en los destinos; destinos(p) → cuántos; rot(p, i) }   p: { tarjetas, va: [destino | [destinos]], mira }
  function hilos(nombre, d) {
    XG.juego(nombre, {
      tipo: 'hilos', ini: p => ({ a: p.tarjetas.map(() => -1) }), listo: s => s.a.every(x => x >= 0),
      ok: (s, p) => p.va.every((c, i) => igual(c, s.a[i])), sol: p => ({ a: p.va.map(base) }), destinos: p => d.destinos(p),
      texto: p => p.tarjetas.map((t, i) => `${t} → ${d.rot(p, base(p.va[i]))}`).join(' · '),
      monta(stage, p, ui) {
        const orden = LEC.mix(p.tarjetas);
        stage.innerHTML = `<div class="hj hj-${nombre} hj-hilos"><div class="hj-esc">${d.escena(p)}</div><div class="hj-mesa"><div class="hj-orig">${orden.map((k, n) => `<button type="button" class="hj-o c${n % 4}" data-o="${k}"><i class="hj-nudo"></i><span>${esc(p.tarjetas[k])}</span></button>`).join('')}</div></div><svg class="hj-svg" aria-hidden="true"></svg></div>`;
        const root = stage.firstChild, svg = root.lastElementChild, escena = root.firstChild, ver = {};
        let dedo = null, sel = null, guia = null;
        tapa(root, true);
        const T = i => root.querySelector(`[data-t="${i}"]`), O = i => root.querySelector(`[data-o="${i}"]`), color = k => `c${orden.indexOf(k) % 4}`;
        const curva = (a, b) => { const m = (a[1] + b[1]) / 2; return `M${a[0].toFixed(1)} ${a[1].toFixed(1)} C${a[0].toFixed(1)} ${m.toFixed(1)} ${b[0].toFixed(1)} ${m.toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`; };
        function pinta() {
          const b = root.getBoundingClientRect(), e = escena.getBoundingClientRect(), dentro = escena.scrollHeight > escena.clientHeight + 6;
          const nudo = k => { const r = O(k).querySelector('.hj-nudo').getBoundingClientRect(); return [r.left + r.width / 2 - b.left, r.top + r.height / 2 - b.top]; };
          svg.setAttribute('viewBox', `0 0 ${Math.max(1, b.width)} ${Math.max(1, b.height)}`);
          let g = '';
          p.tarjetas.forEach((_, k) => {
            const t = ui.s.a[k];
            O(k).classList.toggle('on', t >= 0);
            O(k).setAttribute('aria-label', `${p.tarjetas[k]}${t >= 0 ? `, atada a ${d.rot(p, t)}` : ''}`);
            if (t < 0 || !T(t)) return;
            // El hilo llega a la primera línea del destino.
            const r = (T(t).getClientRects()[0] || T(t).getBoundingClientRect()), bloque = getComputedStyle(T(t)).display !== 'inline', rango = orden.indexOf(k);
            const w = bloque ? [r.right - 16 - rango * 18 - b.left, r.top + Math.min(r.height / 2, 16) - b.top] : [r.left + 4 - b.left, r.top + 3 - b.top];   // en los bloques, a la derecha y en abanico: no tapa las letras
            if (dentro) w[1] = XG.clamp(w[1], e.top - b.top + 4, e.bottom - b.top - 4);
            if (!bloque) w[0] += ui.s.a.slice(0, k).filter(x => x === t).length * 14;
            g += `<path class="hj-hilo ${color(k)} ${ver[k] || ''}" d="${curva(nudo(k), w)}"/><circle class="hj-pin ${color(k)} ${ver[k] || ''}" cx="${w[0].toFixed(1)}" cy="${w[1].toFixed(1)}" r="5"/>`;
          });
          if (guia) g += `<path class="hj-hilo vivo" d="${curva(nudo(guia.k), guia.q)}"/>`;
          svg.innerHTML = g;
          root.querySelectorAll('[data-t]').forEach(t => t.classList.toggle('hj-atada', ui.s.a.includes(+t.dataset.t)));
        }
        const pon = (k, t) => { const a = [...ui.s.a]; a[k] = t; ui.set({ a }); XS.pop(); tactil(); pinta(); };
        const elige = k => { sel = k; root.querySelectorAll('.hj-o').forEach(o => { const on = k != null && +o.dataset.o === k; o.classList.toggle('hj-sel', on); o.setAttribute('aria-pressed', on); }); root.classList.toggle('hj-lleva', k != null); };
        const meta = e => { const t = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-t]'); return t && root.contains(t) ? t : null; };
        root.addEventListener('pointerdown', e => { const o = e.target.closest('.hj-o'); if (!o || ui.locked || dedo) return; dedo = { id: e.pointerId, k: +o.dataset.o, x: e.clientX, y: e.clientY, mov: false }; });
        const mueve = e => {
          if (!dedo || e.pointerId !== dedo.id) return;
          if (!dedo.mov && Math.hypot(e.clientX - dedo.x, e.clientY - dedo.y) < 8) return;
          dedo.mov = true; e.preventDefault();
          const b = root.getBoundingClientRect(), t = meta(e);
          guia = { k: dedo.k, q: [e.clientX - b.left, e.clientY - b.top] };
          root.querySelectorAll('.over').forEach(o => o !== t && o.classList.remove('over'));
          t?.classList.add('over');
          pinta();
        };
        const deja = e => {
          if (!dedo || e.pointerId !== dedo.id) return;
          const g = dedo; dedo = null; guia = null;
          root.querySelectorAll('.over').forEach(o => o.classList.remove('over'));
          if (!g.mov) return;
          root.dataset.dragged = '1'; setTimeout(() => { delete root.dataset.dragged; }, 60);
          const t = e.type === 'pointerup' && !ui.locked && meta(e);
          if (t) { elige(null); pon(g.k, +t.dataset.t); } else pinta();
        };
        const oye = [[window, 'pointermove', mueve, { passive: false }], [window, 'pointerup', deja], [window, 'pointercancel', deja], [window, 'resize', pinta], [document, 'scroll', pinta, true], [root, 'toggle', pinta, true]];
        oye.forEach(([o, t, f, c]) => o.addEventListener(t, f, c));
        ui.limpia(() => oye.forEach(([o, t, f, c]) => o.removeEventListener(t, f, c)));
        desplaza(ui, root, () => !!dedo?.mov);
        root.addEventListener('click', e => {
          if (ui.locked || root.dataset.dragged) return;
          const o = e.target.closest('.hj-o'), t = e.target.closest('[data-t]');
          if (o) { XS.tick(2); return elige(sel === +o.dataset.o ? null : +o.dataset.o); }
          if (t && sel != null) { const k = sel; elige(null); pon(k, +t.dataset.t); }
        });
        root.addEventListener('keydown', e => { if (ui.locked || e.target.dataset?.t == null || (e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); e.stopPropagation(); e.target.click(); });
        ui.nota(p.ayuda || d.ayuda || 'Tira un hilo desde cada tarjeta hasta el texto, o toca la tarjeta y luego el texto.');
        ui.espera(60, pinta);
        return okk => {
          const s = ui.s; root.classList.add('hj-fin');
          const malas = p.va.map((c, k) => (igual(c, s.a[k]) ? -1 : k)).filter(k => k >= 0);
          let i = 0;
          const marca = (k, bien) => { ver[k] = bien ? 'good' : 'bad'; O(k).classList.remove('hj-mal'); O(k).classList.add(bien ? 'hj-bien' : 'hj-mal'); };
          const cierre = () => { prende(root); d.final?.(root, p, ui); ui.nota(p.bien); ui.espera(80, pinta); ui.espera(700, pinta); };
          ui.nota('');
          (function sig() {
            if (i < orden.length) { const k = orden[i++], bien = !malas.includes(k); marca(k, bien); if (bien) XS.pop(); else XS.nope(); pinta(); return ui.espera(quieto() ? 0 : 420, sig); }
            if (okk) return cierre();
            ui.nota(p.mira?.[malas[0]] || '', true);
            ui.espera(2400, () => { ui.muestra({ a: p.va.map(base) }); orden.forEach(k => marca(k, true)); pinta(); cierre(); });
          })();
        };
      },
    });
  }

  // -------------------------------------------------------------------------------------------------------- mover tiras
  // d: { tiras(p) en el orden bueno; cabeza(p) }   p: { ini: permutación, fija: las primeras n no se mueven, mira, bien }
  function ordena(nombre, d) {
    XG.juego(nombre, {
      tipo: 'ordena', ini: p => ({ o: [...p.ini], t: false }), listo: s => s.t, ok: (s, p) => s.o.join() === p.ini.map((_, i) => i).join(),
      sol: p => ({ o: p.ini.map((_, i) => i), t: true }), tiras: p => d.tiras(p),
      texto: p => d.tiras(p).map((t, i) => `${i + 1}. ${t.length > 60 ? `${t.split(' ').slice(0, 7).join(' ')}…` : t}`).join(' '),
      monta(stage, p, ui) {
        const tiras = d.tiras(p), fija = p.fija || 0;
        stage.innerHTML = `<div class="hj hj-${nombre} hj-ordena"><div class="hj-esc">${d.cabeza?.(p) || ''}<ol class="hj-tiras"></ol></div></div>`;
        const root = stage.firstChild, ol = root.querySelector('ol');
        ol.innerHTML = tiras.map((t, i) => `<li class="hj-tira" data-i="${i}"><button type="button" class="hj-asa" aria-label="Mover: ${esc(t.split(' ').slice(0, 5).join(' '))}"><i></i></button><span>${luzDe(t, i + 1, p.luz)}</span></li>`).join('');
        const li = i => ol.querySelector(`[data-i="${i}"]`);
        // Cambia el orden y cada tira se desliza hasta su nuevo puesto.
        const acomoda = (ms = 220, menos = null) => {
          const antes = new Map([...ol.children].map(x => [x, x.getBoundingClientRect().top]));
          ui.s.o.forEach(i => ol.appendChild(li(i)));
          [...ol.children].forEach((x, n) => {
            x.classList.toggle('fija', n < fija);
            const dy = (antes.get(x) - x.getBoundingClientRect().top) / zk();
            if (!dy || x === menos || quieto() || !x.animate) return;
            x.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: ms, easing: 'cubic-bezier(.2,.8,.2,1)' });
          });
        };
        acomoda(0);
        const lleva = (i, a) => { a = XG.clamp(a, fija, tiras.length - 1); const o = ui.s.o.filter(x => x !== i); o.splice(a, 0, i); if (o.join() === ui.s.o.join()) return false; ui.set({ o, t: true }); XS.tick(a); tactil(); return true; };
        let dedo = null;
        ol.addEventListener('pointerdown', e => {
          const x = e.target.closest('.hj-tira'); if (!x || ui.locked || dedo || x.classList.contains('fija')) return;
          if (e.pointerType !== 'mouse' && !e.target.closest('.hj-asa')) return;   // con el dedo, del asa: el resto deja desplazar
          dedo = { id: e.pointerId, x, i: +x.dataset.i }; x.classList.add('lift'); e.preventDefault(); x.querySelector('.hj-asa').focus({ preventScroll: true });
        });
        const mueve = e => {
          if (!dedo || e.pointerId !== dedo.id || ui.locked) return;
          e.preventDefault();
          const n = [...ol.children].filter(x => x !== dedo.x).filter(x => { const r = x.getBoundingClientRect(); return e.clientY > r.top + r.height / 2; }).length;
          if (lleva(dedo.i, n)) acomoda();
        };
        const deja = e => { if (!dedo || e.pointerId !== dedo.id) return; dedo.x.classList.remove('lift'); dedo = null; };
        window.addEventListener('pointermove', mueve, { passive: false }); window.addEventListener('pointerup', deja); window.addEventListener('pointercancel', deja);
        ui.limpia(() => { window.removeEventListener('pointermove', mueve); window.removeEventListener('pointerup', deja); window.removeEventListener('pointercancel', deja); });
        desplaza(ui, root, () => !!dedo);
        ol.addEventListener('keydown', e => {
          const x = e.target.closest('.hj-tira'); if (!x || ui.locked || !['ArrowUp', 'ArrowDown'].includes(e.key) || x.classList.contains('fija')) return;
          e.preventDefault(); e.stopPropagation();
          const i = +x.dataset.i;
          if (lleva(i, ui.s.o.indexOf(i) + (e.key === 'ArrowUp' ? -1 : 1))) { acomoda(); x.querySelector('.hj-asa').focus({ preventScroll: true }); }
        });
        ui.nota(p.ayuda || d.ayuda || 'Arrastra cada tira de su asa, o usa las flechas del teclado.');
        return okk => {
          root.classList.add('hj-fin');
          const s = ui.s;
          cierra(ui, okk, {
            lista: () => s.o.map((i, n) => [li(i), i === n]).slice(fija),
            aviso: p.mira?.[s.o.find((i, n) => i !== n)] || '', bien: p.bien,
            buena() { ui.muestra({ o: p.ini.map((_, i) => i), t: true }); root.querySelectorAll('.hj-mal').forEach(x => x.classList.remove('hj-mal')); acomoda(700); },
            final() { [...ol.children].forEach(x => x.classList.add('hj-bien')); prende(root); },
          });
        };
      },
    });
  }

  return { esc, fmt, hoja, completo, dibujo, indice, cabeza, parr, zona, zonas, toca, pinta, regla, hilos, ordena, oraciones, prende, luzDe, igual, base };
})();
;
//#archivo js/games/discontinuo-kit.js
// Textos discontinuos dibujados (spec 2026-11-30-discontinuos-dibujados): infografías, viñetas, tablas, cartas, mapas y fotos
// que se ven, en vez de describirse. Va después de hoja-kit.js. Solo escribe HTML y SVG (sin DOM): se prueba en Node.
//   pieza = { t: tipo, f: [letreros], alt: 'qué se ve', … }      una por párrafo del documento (doc.piezas)
//   DIB.pieza(pieza, F?, o?)   F(i) → HTML del letrero i (para subrayarlo, atarlo o taparlo); o = { alt: false, luz: [marcas] }
//   DIB.marcas(pieza)          las partes dibujadas que se pueden encender con luz: [párrafo, '#marca']
// Las palabras van en HTML (se ajustan al ancho y no bajan de 12 px); los dibujos son «imágenes» con colores propios, iguales en
// los dos temas. Cada letrero se escribe exactamente una vez.
const DIB = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  // Una parte dibujada que se puede encender: K('gotas') → data-m="gotas" class="dib-m" (y hj-luz si se pidió).
  const marcador = (luz = []) => (m, cls = '') => `data-m="${m}" class="${cls ? `${cls} ` : ''}dib-m${luz.includes(m) ? ' hj-luz' : ''}"`;
  const SIN = marcador();

  // ------------------------------------------------------------------------------------------------------- primitivas SVG
  const R = (x, y, w, h, f, rx = 0, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${e}/>`;
  const O = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
  const E = (x, y, rx, ry, f, e = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`;
  const P = (d, f = 'none', s = '', w = 2, e = '') => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"` : ''} ${e}/>`;
  const G = (x, y, s, dentro) => `<g transform="translate(${x} ${y}) scale(${s})">${dentro}</g>`;
  const svg = (w, h, dentro, cls = 'dib-art') => `<svg viewBox="0 0 ${w} ${h}" class="${cls}" aria-hidden="true" focusable="false">${dentro}</svg>`;
  const T = '#2a2f45', T0 = T, PIEL = '#e0a880', BLANCO = '#ffffff';   // T0: la misma tinta donde T es el letrero

  // Una persona de pie con los pies en (x, y). o: pelo 'corto' | 'largo' | 'canas' | 'calvo'; cara; gafas; delantal; brazos [mano, mano].
  function persona(x, y, s, o = {}) {
    const c = o.c || '#4f7fd1', pc = o.pelo === 'canas' ? '#c9ccd6' : o.pc || '#4a3222', cara = o.cara || 'feliz';
    const [mi, md] = o.brazos || [[-22, -18], [22, -18]];
    let g = (o.sentado ? '' : P('M-8 -12 L-9 0 M8 -12 L9 0', 'none', T, 5)) +
      P(`M-17 -8 L-13 -46 Q0 -55 13 -46 L17 -8 Z`, c, T, 1.5) + (o.delantal ? P('M-9 -34 H9 L11 -9 H-11 Z', '#f7f3ea', T, 1.2) : '');
    g += O(0, -64, 15, o.piel || PIEL, `stroke="${T}" stroke-width="1.5"`);
    if (o.pelo === 'canas') g += O(0, -83, 6, pc) + P('M-15 -66 Q-16 -82 0 -80 Q16 -82 15 -66 Q8 -76 0 -73 Q-8 -76 -15 -66 Z', pc, T, 1);
    else if (o.pelo === 'largo') g += P('M-15 -60 Q-20 -82 0 -81 Q20 -82 15 -60 L19 -44 L12 -46 L13 -66 Q0 -74 -13 -66 L-12 -46 L-19 -44 Z', pc);
    else if (o.pelo !== 'calvo') g += P('M-15 -66 Q-15 -82 0 -80 Q15 -82 15 -66 Q6 -75 -15 -66 Z', pc);
    if (!o.espalda) {
      g += cara === 'cerrados' ? P('M-8 -65 h5 M3 -65 h5', 'none', T, 1.5) : cara === 'abajo' ? P('M-9 -64 h7 M2 -64 h7', 'none', T, 1.4) + O(-5.5, -61.5, 1.8, T) + O(5.5, -61.5, 1.8, T) : O(-5.5, -65, 1.8, T) + O(5.5, -65, 1.8, T);
      g += cara === 'feliz' ? P('M-6 -58 Q0 -52 6 -58', 'none', T, 1.6) : cara === 'triste' ? P('M-6 -55 Q0 -60 6 -55', 'none', T, 1.6)
        : cara === 'sorpresa' ? O(0, -56, 3, T) : cara === 'grita' ? E(0, -56, 6, 5, '#7a1f2b') : P('M-5 -56 h10', 'none', T, 1.6);
      if (o.gafas) g += O(-6, -65, 5, 'none', `stroke="${T}" stroke-width="1.4"`) + O(6, -65, 5, 'none', `stroke="${T}" stroke-width="1.4"`) + P('M-1 -65 h2', 'none', T, 1.2);
    }
    for (const [i, m] of [mi, md].entries()) g += P(`M${i ? 12 : -12} -42 Q${(m[0] + (i ? 16 : -16)) / 2} ${(m[1] - 38) / 2} ${m[0]} ${m[1]}`, 'none', c, 6) + O(m[0], m[1], 3.6, o.piel || PIEL);
    return G(x, y, s, g);
  }
  // El robot del cómic, con los pies en (x, y).
  function robot(x, y, s, o = {}) {
    const [mi, md] = o.brazos || [[-30, -22], [30, -22]];
    let g = P('M-10 -14 V0 M10 -14 V0', 'none', '#6c7787', 6) + R(-18, -48, 36, 36, '#9fb4c9', 8, `stroke="${T}" stroke-width="1.5"`) + O(0, -30, 5, '#ffd23f');
    g += o.abierto ? R(-20, -76, 40, 26, '#cdd9e5', 8, `stroke="${T}" stroke-width="1.5"`) + P('M-20 -76 L-4 -96 L36 -86 L20 -76 Z', '#b8c8d8', T, 1.5) + O(-6, -76, 6, '#ffb020') + O(8, -78, 4, '#7d8ea3')
      : P('M0 -86 v-9', 'none', T, 2) + O(0, -98, 3.5, '#ff6b5e') + R(-22, -86, 44, 36, '#cdd9e5', 10, `stroke="${T}" stroke-width="1.5"`);
    if (!o.abierto) g += O(-9, -71, 6.5, BLANCO, `stroke="${T}" stroke-width="1.5"`) + O(9, -71, 6.5, BLANCO, `stroke="${T}" stroke-width="1.5"`) + O(-9, -71, 2.6, T) + O(9, -71, 2.6, T) + P('M-11 -60 Q0 -52 11 -60', 'none', '#d8465a', 2.4);
    for (const [i, m] of [mi, md].entries()) g += P(`M${i ? 17 : -17} -40 L${m[0]} ${m[1]}`, 'none', '#7d8ea3', 6) + O(m[0], m[1], 4.5, '#cdd9e5', `stroke="${T}" stroke-width="1.2"`);
    return G(x, y, s, g);
  }
  const fondo = (pared = '#fdf3dc', piso = '#e6c99a', y = 128, h = 150) => R(0, 0, 320, h, pared) + R(0, y, 320, h - y, piso) + P(`M0 ${y} H320`, 'none', '#b4936a', 1.5);
  const mesa = (x, y, w, h = 40) => R(x, y, w, 7, '#a96f43', 2, `stroke="${T}" stroke-width="1.2"`) + R(x + 7, y + 7, 6, h - 7, '#8a5a34') + R(x + w - 13, y + 7, 6, h - 7, '#8a5a34');
  const arepa = (x, y, rx = 11, ry = 4.5, c = '#f6d98a') => E(x, y, rx, ry, c, `stroke="#a8761f" stroke-width="1"`);
  function reloj(x, y, r, h, m) {
    const a = (v, de, largo) => { const t = (v / de) * 2 * Math.PI - Math.PI / 2; return `M${x} ${y} l${(Math.cos(t) * largo).toFixed(1)} ${(Math.sin(t) * largo).toFixed(1)}`; };
    return O(x, y, r, BLANCO, `stroke="${T}" stroke-width="2"`) + P(`M${x} ${y - r + 2} v3 M${x} ${y + r - 2} v-3 M${x - r + 2} ${y} h3 M${x + r - 2} ${y} h-3`, 'none', T, 1.2) +
      P(a(h + m / 60, 12, r * 0.5), 'none', T, 2.4) + P(a(m, 60, r * 0.78), 'none', T, 1.6) + O(x, y, 1.8, T);
  }
  const taza = (x, y, s = 1, c = '#4f9fd1') => G(x, y, s, P('M-8 -12 H8 V-3 Q8 2 3 2 H-3 Q-8 2 -8 -3 Z', c, T, 1.2) + P('M8 -9 q7 0 5 6 q-2 3 -5 2', 'none', T, 1.4) + P('M-3 -17 q-3 -4 0 -7 M3 -17 q3 -4 0 -7', 'none', '#9aa3b5', 1.4));
  const canasto = (x, y, s = 1) => G(x, y, s, P('M-10 -10 Q0 -24 10 -10', 'none', '#8a5a2a', 2) + P('M-13 -10 H13 L9 2 H-9 Z', '#c8914c', T, 1.2));
  const corazonRoto = (x, y, s = 1) => G(x, y, s, P('M0 10 C-18 -2 -10 -16 0 -6 C10 -16 18 -2 0 10 Z', '#e8506a', T, 1) + P('M0 -6 L-4 -1 L3 3 L-1 9', 'none', BLANCO, 2));
  const nubeDe = (x, y, w, h) => E(x, y, w / 2, h / 2, BLANCO, `stroke="${T}" stroke-width="1.6"`) + [[-0.36, -0.34], [0, -0.46], [0.36, -0.34], [-0.4, 0.28], [0.38, 0.3], [0, 0.44]].map(([a, b]) => O(x + a * w, y + b * h, h * 0.2, BLANCO)).join('');
  const cabeza = (x, y, r, pc = '#4a3222', cara = 'serio', piel = PIEL) => O(x, y, r, piel, `stroke="${T}" stroke-width="1.2"`) + P(`M${x - r} ${y - 1} Q${x} ${y - r * 2} ${x + r} ${y - 1} Q${x} ${y - r * 0.7} ${x - r} ${y - 1} Z`, pc) +
    O(x - r * 0.35, y + 1, 1.2, T) + O(x + r * 0.35, y + 1, 1.2, T) + P(cara === 'feliz' ? `M${x - 3} ${y + r * 0.5} q3 3 6 0` : cara === 'triste' ? `M${x - 4} ${y + r * 0.65} q4 -4 8 0` : `M${x - 3} ${y + r * 0.55} h6`, 'none', T, 1.2);
  const gota = (x, y, s = 1, c = '#38a3dd') => G(x, y, s, P('M0 -14 C6 -5 10 0 10 5 A10 10 0 0 1 -10 5 C-10 0 -6 -5 0 -14 Z', c, '#1d6f9e', 1) + P('M-5 4 q0 5 5 6', 'none', BLANCO, 1.6));
  const pez = (x, y, s = 1, c = '#ff9f43') => G(x, y, s, E(0, 0, 14, 8, c, `stroke="${T}" stroke-width="1.2"`) + P('M12 0 L23 -8 V8 Z', c, T, 1.2) + O(-6, -2, 2, T));
  const lluvia = (n, w = 320, h = 110) => Array.from({ length: n }, (_, i) => P(`M${(i * 53) % w} ${(i * 31) % h} l-4 11`, 'none', '#6fb1e0', 1.6)).join('');
  const gato = (x, y, s = 1) => G(x, y, s, E(0, -16, 17, 17, '#e99a45', `stroke="${T}" stroke-width="1.3"`) + O(0, -40, 13, '#e99a45', `stroke="${T}" stroke-width="1.3"`) + P('M-12 -46 L-12 -60 L-2 -52 Z M12 -46 L12 -60 L2 -52 Z', '#e99a45', T, 1.2) + O(-5, -41, 2.2, T) + O(5, -41, 2.2, T) + P('M-3 -35 q3 3 6 0 M-14 -36 h-9 M14 -36 h9', 'none', T, 1) + P('M15 -8 q20 4 16 -20', 'none', '#e99a45', 6));
  const pecera = (x, y) => P(`M${x - 22} ${y - 34} Q${x - 34} ${y} ${x - 14} ${y} H${x + 14} Q${x + 34} ${y} ${x + 22} ${y - 34} Z`, '#cdeefd', '#3c7f9e', 1.8) + pez(x - 2, y - 13, 0.75);
  const arbol = (x, y, s = 1) => G(x, y, s, R(-4, -26, 8, 26, '#8a5a34') + O(0, -40, 19, '#3e9b55') + O(-13, -30, 11, '#4fae63') + O(13, -30, 11, '#4fae63'));
  const casa = (x, y, w, h, c) => R(x, y - h, w, h, c, 2, `stroke="${T}" stroke-width="1.2"`) + P(`M${x - 5} ${y - h} L${x + w / 2} ${y - h - 18} L${x + w + 5} ${y - h} Z`, '#b4532f', T, 1.2) + R(x + w / 2 - 7, y - 20, 14, 20, '#7a4f2c') + R(x + 8, y - h + 8, 12, 11, '#cdeefd') + R(x + w - 20, y - h + 8, 12, 11, '#cdeefd');

  // ------------------------------------------------------------------------------------------------- escenas de las viñetas y fotos
  const lienzo = dentro => svg(320, 150, dentro);
  const ESCENAS = {
    regalo: () => lienzo(fondo() + reloj(34, 30, 17, 6, 0) + R(236, 24, 70, 104, '#9c6b43', 3, `stroke="${T}" stroke-width="1.5"`) + R(242, 30, 58, 98, '#cfe6f5') +
      persona(100, 130, 1.02, { pelo: 'canas', c: '#8c5aa8', delantal: true, cara: 'serio', brazos: [[-18, -26], [18, -26]] }) + mesa(52, 100, 100, 40) + [70, 94, 118].map(x => arepa(x, 98)).join('') + arepa(135, 98, 14, 6, '#fff3cf') +
      persona(268, 138, 0.82, { pelo: 'corto', c: '#2f9e8f', brazos: [[-26, -34], [6, -22]] }) + R(206, 80, 46, 40, '#ff6b5e', 3, `stroke="${T}" stroke-width="1.5"`) + R(225, 80, 8, 40, '#ffd23f') + R(206, 96, 46, 7, '#ffd23f') + P('M229 80 q-18 -18 -20 -4 q0 8 20 4 q18 -18 20 -4 q0 8 -20 4', '#ffd23f', T, 1.2)),
    robot: () => lienzo(fondo('#e8f1fb', '#e6c99a', 132) + robot(140, 196, 1.72, { brazos: [[-44, -50], [44, -50]] }) + persona(262, 134, 0.62, { pelo: 'canas', c: '#8c5aa8', brazos: [[-22, -40], [26, -92]] }) + P('M266 82 L292 70', 'none', '#a96f43', 9) + P('M261 84 l6 -3 M292 70 l6 -3', 'none', T, 3)),
    amasa: () => lienzo(fondo() + robot(70, 134, 0.98, { brazos: [[-4, -24], [40, -28]] }) + mesa(22, 106, 112, 34) + arepa(70, 104, 16, 6, '#fff3cf') +
      `<g class="dib-mov">${P('M10 44 h30 M6 58 h26 M8 74 h22 M120 56 h28 M124 72 h20 M116 88 h30 M16 94 l24 -4 M112 40 l24 -8', 'none', T, 2)}</g>` +
      Array.from({ length: 17 }, (_, i) => arepa(194, 124 - i * 7.4, 19, 5)).join('') + R(170, 128, 48, 5, '#8a5a34') +
      R(256, 108, 34, 7, '#a96f43', 2) + P('M262 115 v22 M284 115 v22', 'none', '#8a5a34', 4) + persona(272, 126, 0.88, { pelo: 'canas', c: '#8c5aa8', delantal: true, cara: 'triste', sentado: true, brazos: [[-4, -20], [4, -20]] })),
    ventana: () => lienzo(fondo('#e9e4da', '#bdb6a8') + R(112, 16, 190, 104, '#cfe3ef', 4, `stroke="${T}" stroke-width="2.5"`) + R(112, 104, 190, 16, '#c3bda9') +
      [[148, 'largo', '#b4532f'], [202, 'corto', '#3e7a55'], [258, 'canas', '#4f6fa8']].map(([x, pelo, c], i) => persona(x, 116, 0.72, { pelo, c, brazos: i === 1 ? [[-22, -16], [28, -92]] : [[-22, -16], [20, -16]] }) + canasto(x - 17, 108, 0.8)).join('') +
      P('M207 16 V120 M112 62 H302', 'none', T, 1.2, 'opacity=".35"') + R(106, 120, 202, 7, '#a96f43') + reloj(32, 32, 17, 6, 1) + persona(66, 142, 1.1, { pelo: 'canas', c: '#8c5aa8', delantal: true, espalda: true, brazos: [[-18, -18], [18, -18]] })),
    fila: K => lienzo(fondo('#f6ead2') + R(8, 20, 58, 108, '#9c6b43', 3, `stroke="${T}" stroke-width="1.5"`) + R(14, 26, 46, 102, '#fbf3df') +
      robot(46, 136, 0.9, { brazos: [[-14, -20], [44, -34]] }) + [0, 1, 2].map(i => arepa(88, 100 - i * 6, 15, 5)).join('') +
      [[132, '#b4532f', 'largo'], [204, '#3e7a55', 'corto'], [276, '#4f6fa8', 'largo']].map(([x, c, pelo], i) => `<g opacity="${i ? 0.35 : 1}">${persona(x + (i ? 10 : 0), 138, 0.86, { pelo, c, cara: 'triste', brazos: [[-28, -30], [18, -16]] })}</g>${i ? `<g class="dib-mov">${persona(x - 8, 138, 0.86, { pelo, c, cara: 'triste' }).replace('<g ', '<g opacity=".2" ')}${P(`M${x - 40} 90 h20 M${x - 44} 104 h24 M${x - 38} 118 h16`, 'none', T, 1.6)}</g>` : ''}`).join('') +
      `<g ${(K || SIN)('tazas')}>${O(150, 66, 4, BLANCO, `stroke="${T}" stroke-width="1.4"`)}${O(163, 54, 6, BLANCO, `stroke="${T}" stroke-width="1.4"`)}${nubeDe(222, 33, 112, 56)}${corazonRoto(193, 30, 1.15)}${taza(224, 46, 1.1)}${taza(252, 46, 1.1, '#e8845a')}</g>`),
    noche: () => lienzo(fondo('#27304f', '#3a3046') + R(16, 16, 62, 48, '#10162c', 3, `stroke="#8a93b8" stroke-width="2"`) + O(52, 34, 11, '#f5e9b0') + O(58, 30, 10, '#10162c') + P('M180 0 V26', 'none', '#8a93b8', 2) + P('M162 40 Q180 18 198 40 Z', '#ffd23f') + E(170, 98, 96, 54, '#ffe27a', 'opacity=".16"') +
      persona(100, 136, 1.05, { pelo: 'canas', c: '#8c5aa8', gafas: true, brazos: [[-20, -22], [42, -44]] }) + mesa(68, 108, 160, 34) + robot(190, 108, 0.72, { abierto: true, brazos: [[-38, -4], [38, -4]] }) + P('M142 62 l22 -4', 'none', '#e8ecf5', 3) + R(132, 59, 14, 8, '#ff6b5e', 2) +
      `<g opacity=".75">${persona(276, 140, 0.92, { pelo: 'corto', c: '#1d5a55', piel: '#8d6a58', cara: 'cerrados', brazos: [[-18, -16], [0, -54]] })}</g>` + R(240, 0, 80, 150, '#0b0f1f', 0, 'opacity=".4"')),
    conversa: K => lienzo(fondo() + reloj(30, 28, 15, 6, 0) + `<g ${(K || SIN)('amasa')}>${persona(72, 132, 1.02, { pelo: 'canas', c: '#8c5aa8', delantal: true, brazos: [[-12, -28], [22, -28]] })}${mesa(26, 102, 108, 38)}${arepa(78, 100, 17, 6, '#fff3cf')}</g>` +
      arepa(40, 99, 8, 4) + P('M104 100 q4 -9 15 -5 q12 3 7 8 Z', '#f6d98a', '#a8761f', 1) + arepa(112, 92, 7, 5.5) + robot(162, 136, 0.92, { brazos: [[-22, -18], [38, -42]] }) + `<g ${(K || SIN)('taza')}>${taza(202, 94, 1.5)}</g>` +
      persona(272, 138, 0.96, { pelo: 'largo', pc: '#7a6a62', c: '#c2517a', brazos: [[-30, -36], [18, -16]] })),
    reunion: () => lienzo(fondo('#eef0f6', '#cfd3df') + [76, 122, 168, 214].map((x, i) => R(x - 13, 56, 26, 30, ['#4f7fd1', '#3e9b8f', '#a85a8c', '#c2803a'][i], 8) + cabeza(x, 48, 11, ['#4a3222', '#1f1a17', '#7a5230', '#2e2e3a'][i])).join('') +
      persona(284, 128, 1, { pelo: 'corto', pc: '#2e2e3a', c: '#33415f', cara: 'feliz', brazos: [[-30, -30], [20, -16]] }) + P('M284 82 l-3 12 3 6 3 -6 Z', '#d8465a') + R(46, 82, 200, 20, '#a96f43', 8, `stroke="${T}" stroke-width="1.5"`) + persona(24, 128, 0.8, { pelo: 'largo', c: '#7a62c2', cara: 'serio' }) +
      [70, 112, 154, 196].map((x, i) => R(x - 15, 116, 30, 34, ['#5b6a8f', '#8f5b6a', '#5b8f74', '#8f7d5b'][i], 9) + O(x, 106, 12, ['#3b2a1f', '#1f1a17', '#6b4a2b', '#33333f'][i])).join('')),
    tapa: () => lienzo(fondo('#eef0f6', '#cfd3df') + persona(72, 136, 1.05, { pelo: 'largo', c: '#7a62c2', cara: 'sorpresa', brazos: [[-20, -16], [32, -98]] }) + persona(250, 138, 1.24, { pelo: 'corto', pc: '#2e2e3a', c: '#33415f', cara: 'grita', brazos: [[-44, -52], [20, -18]] }) + P('M250 79 l-4 15 4 8 4 -8 Z', '#d8465a') + mesa(20, 112, 280, 36)),
    nube: () => lienzo(fondo('#eef0f6', '#cfd3df') + nubeDe(124, 46, 150, 66) + reloj(124, 46, 23, 4, 50) + [26, 56, 86, 116, 146, 176, 206, 236, 266, 296].map((x, i) => R(x - 12, 122, 24, 28, ['#4f7fd1', '#3e9b8f', '#a85a8c', '#c2803a', '#7a62c2'][i % 5], 8) + cabeza(x, 114 - (i % 2) * 4, 10, ['#4a3222', '#1f1a17', '#7a5230'][i % 3])).join('') + [[80, 90], [128, 94], [182, 90]].map(([x, y]) => O(x, y, 4, BLANCO, `stroke="${T}"`)).join('')),

    lluvia: () => lienzo(fondo('#f6ead2') + R(126, 14, 150, 100, '#b9d3e6', 4, `stroke="${T}" stroke-width="2.5"`) + G(126, 14, 1, lluvia(26, 148, 86)) + P('M201 14 V114', 'none', T, 2) + persona(86, 138, 1, { pelo: 'largo', c: '#ffb020', cara: 'triste', brazos: [[-18, -16], [44, -34]] })),
    botas: () => lienzo(fondo('#f6ead2') + R(120, 56, 180, 40, '#7aa7d8', 8, `stroke="${T}" stroke-width="1.5"`) + R(266, 36, 34, 22, BLANCO, 8) + P('M128 96 v38 M292 96 v38', 'none', '#8a5a34', 6) + P('M170 106 h14 v18 h12 q6 0 6 8 h-32 Z M214 106 h14 v18 h12 q6 0 6 8 h-32 Z', '#ffd23f', T, 1.4) + persona(80, 134, 0.92, { pelo: 'largo', c: '#ffb020', cara: 'sorpresa', brazos: [[-10, -10], [48, -14]] })),
    charco: () => lienzo(fondo('#cfe6f5', '#8f9aa6', 120) + lluvia(16) + E(160, 134, 96, 11, '#5fa8d3') + persona(160, 112, 1, { pelo: 'largo', c: '#ffb020', brazos: [[-34, -62], [34, -62]] }) + P('M96 128 l-18 -20 M104 122 l-8 -24 M224 128 l18 -20 M216 122 l8 -24', 'none', '#5fa8d3', 4)),
    'nina-patio': () => lienzo(R(0, 0, 320, 150, '#dcdfe4') + P('M0 40 H320 M0 74 H320 M0 112 H320 M160 12 L20 150 M160 12 L110 150 M160 12 L210 150 M160 12 L300 150', 'none', '#aab0ba', 1.4) + R(0, 0, 320, 18, '#8f96a3') + persona(160, 90, 0.32, { pelo: 'largo', c: '#555d6b', cara: 'triste' }) + E(160, 92, 12, 3, '#9aa0ab')),
    ojos: () => lienzo(R(0, 0, 320, 150, '#e0a880') + [100, 220].map((x, i) => E(x, 82, 46, 28, BLANCO, `stroke="${T}" stroke-width="3"`) + O(x, 88, 18, '#6b4a2b') + O(x, 88, 8, T) + O(x + 6, 80, 5, BLANCO) + P(i ? `M${x - 46} 30 Q${x} 34 ${x + 46} 52` : `M${x - 46} 52 Q${x} 34 ${x + 46} 30`, 'none', '#4a3222', 8)).join('') + gota(118, 128, 1.1)),
    mano: () => lienzo(R(0, 0, 320, 150, '#ffe9a8') + O(268, 34, 22, '#ffb020') + R(0, 118, 320, 32, '#7fc46a') + P('M0 96 Q70 70 128 82', 'none', '#4f7fd1', 30) + P('M320 100 Q250 76 196 84', 'none', '#e8506a', 30) + P('M124 66 q34 -8 52 12 q6 8 -4 12 q10 4 2 12 q4 8 -8 9 q-4 8 -16 4 q-22 -4 -30 -18 Z', PIEL, T, 2) + P('M200 70 q-30 -6 -46 16 q-4 12 10 11 l18 -8', '#c98b66', T, 2)),
    jefe: () => lienzo(R(0, 0, 320, 150, '#dbe4f2') + P('M96 150 L122 66 H206 L236 150 H190 L164 98 L140 150 Z', '#33415f', T, 2) + P('M126 70 L136 26 H192 L204 70 Z', '#3f4f73', T, 2) + P('M158 32 l-5 22 11 14 9 -14 -4 -22 Z', '#d8465a') + cabeza(164, 17, 12, '#2e2e3a') + P('M136 34 L112 76 M192 34 L220 76', 'none', '#33415f', 12) + persona(46, 144, 0.46, { pelo: 'corto', c: '#c2803a', cara: 'sorpresa' })),
    jarron: () => lienzo(fondo() + mesa(150, 92, 110, 44) + P('M196 92 q-18 -14 -6 -32 v-16 h26 v16 q12 18 -6 32 Z', '#5f8fd1', T, 1.6) + P('M203 44 q-8 -18 -18 -18 M206 44 q2 -22 14 -24', 'none', '#3e9b55', 2) + O(185, 25, 5, '#e8506a') + O(221, 19, 5, '#ffb020') + O(82, 44, 20, BLANCO, `stroke="${T}" stroke-width="2"`) + P('M70 34 q14 8 24 0 M68 54 q14 -8 28 0', 'none', '#d8465a', 2) + `<g class="dib-mov">${P('M20 24 h34 M12 40 h40 M22 58 h30', 'none', T, 2)}</g>`),
    barre: () => lienzo(fondo() + mesa(196, 92, 100, 44) + persona(110, 134, 0.98, { pelo: 'corto', c: '#2f9e8f', cara: 'feliz', brazos: [[24, -42], [34, -26]] }) + P('M130 84 L184 134', 'none', '#a96f43', 5) + P('M174 128 l22 -4 8 16 -30 2 Z', '#e8c15a', T, 1.2) + [[210, 132], [224, 126], [236, 136], [252, 130]].map(([x, y]) => P(`M${x} ${y} l10 -3 -4 9 Z`, '#5f8fd1', T, 0.8)).join('') + O(40, 124, 12, BLANCO, `stroke="${T}" stroke-width="2"`)),
    'mira-mesa': () => lienzo(fondo() + mesa(150, 92, 120, 44) + persona(84, 134, 1.08, { pelo: 'largo', c: '#c2517a', cara: 'sorpresa', brazos: [[-16, -30], [30, -50]] }) + P('M188 70 l-8 -12 M210 66 v-14 M232 70 l8 -12', 'none', T, 2)),
    gato: () => lienzo(fondo() + mesa(140, 100, 130, 38) + pecera(210, 100) + gato(88, 138, 1.15) + P('M118 74 h26', 'none', T, 1.4, 'stroke-dasharray="3 5"')),
    'gato-mojado': () => lienzo(fondo() + mesa(140, 100, 130, 38) + pecera(210, 100) + E(86, 138, 54, 7, '#7ec3e8') + gato(86, 136, 1.15) + [[54, 62], [66, 94], [112, 60], [124, 92], [96, 48], [188, 56], [236, 52]].map(([x, y]) => gota(x, y, 0.45)).join('') + P('M74 90 l-5 -9 M98 92 l6 -10', 'none', T, 1.4)),
    sopa: () => lienzo(fondo('#f6ead2', '#d9bd8c') + [60, 116].map((x, i) => persona(x, 124, 0.9, { pelo: i ? 'largo' : 'corto', c: i ? '#7a62c2' : '#2f9e8f', cara: 'abajo', brazos: [[-10, -42], [10, -42]] }) + E(x, 78, 17, 13, '#7fd0ff', 'opacity=".35"') + R(x - 10, 78, 20, 27, T, 4) + R(x - 7, 81, 14, 19, '#bfe9ff', 2)).join('') +
      R(262, 66, 34, 62, '#8a5a34', 4) + R(252, 108, 54, 8, '#a96f43', 2) + P('M258 116 v26 M300 116 v26', 'none', '#8a5a34', 5) + persona(204, 134, 0.98, { pelo: 'calvo', c: '#8f7d5b', gafas: true, brazos: [[-18, -18], [44, -40]] }) + mesa(24, 106, 262, 36) + P('M236 100 h28 q-4 12 -14 12 t-14 -12 Z', BLANCO, T, 1.4) + P('M244 94 q-3 -5 1 -9 M254 94 q3 -5 -1 -9', 'none', '#9aa3b5', 1.5)),
    rio: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 62, 158, 88, '#8a7350') + R(162, 62, 158, 88, '#4aa3d8') + R(0, 54, 158, 12, '#a89a72') + R(162, 54, 158, 12, '#5cae5a') + R(158, 0, 4, 150, BLANCO) +
      [[28, 90], [90, 122], [128, 84], [54, 132]].map(([x, y], i) => R(x, y, 18, 10, ['#e8e2d4', '#d8465a', '#9aa3b5', '#e8c15a'][i], 3, `transform="rotate(${i * 27} ${x} ${y})"`)).join('') + arbol(200, 58, 0.8) + arbol(284, 58, 0.9) + pez(204, 92, 0.9) + pez(268, 112, 1, '#ffd23f') + pez(226, 134, 0.7, '#e8506a')),
    cuadra: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + casa(18, 116, 66, 56, '#f3d9a4') + casa(100, 116, 72, 62, '#c7e0b4') + casa(190, 116, 60, 52, '#f1c1b0') + arbol(286, 116, 1.1) + R(0, 116, 320, 34, '#c9ccd4') + R(0, 132, 320, 18, '#8f949e') + R(260, 96, 18, 22, '#3e9b55', 3, `stroke="${T}" stroke-width="1.2"`) + R(257, 92, 24, 5, '#2f7d44')),
    'parque-lleno': () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 74, 320, 76, '#7fc46a') + arbol(26, 82) + arbol(296, 84, 1.1) + P('M0 150 Q150 80 320 104', 'none', '#e6d3a8', 16) +
      [[62, 104, 0.5], [100, 132, 0.62], [134, 98, 0.48], [168, 124, 0.6], [206, 100, 0.52], [238, 136, 0.62], [276, 118, 0.52], [40, 138, 0.55]].map(([x, y, s], i) => persona(x, y, s, { pelo: ['corto', 'largo', 'canas'][i % 3], c: ['#e8506a', '#4f7fd1', '#c2803a', '#7a62c2'][i % 4], brazos: i % 2 ? [[-30, -60], [20, -16]] : undefined })).join('') + O(186, 90, 7, BLANCO, `stroke="${T}"`)),
    'parque-nuevo': () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 100, 320, 50, '#7fc46a') + P('M40 112 L70 40 H96 V112 M96 44 Q130 56 150 112', 'none', '#e8506a', 6) + P('M60 62 h36 M52 82 h44', 'none', '#e8506a', 4) + P('M180 112 L202 36 H268 L290 112', 'none', '#4f7fd1', 6) + P('M218 36 V88 M236 36 V88', 'none', T, 2) + R(210, 88, 34, 7, '#ffb020', 2) + arbol(18, 106, 0.8) + persona(306, 146, 0.72, { pelo: 'calvo', c: '#8f7d5b', cara: 'triste', gafas: true, brazos: [[-26, -14], [12, -14]] }) + P('M286 146 l-8 -30', 'none', '#8a5a34', 3)),
    alcalde: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + casa(14, 82, 48, 38, '#f3d9a4') + R(0, 82, 320, 68, '#8f949e') + E(208, 122, 70, 18, '#4a4038') + P('M162 116 q8 -30 46 -30 t46 30 Z', '#d8465a', T, 2) + P('M180 112 q6 -16 26 -16 v16 Z M214 96 q18 0 24 16 h-24 Z', '#cdeefd', T, 1.2) + E(208, 122, 52, 8, '#5c4e42') + E(112, 134, 26, 8, '#4a4038') + E(292, 140, 20, 6, '#4a4038') + persona(86, 118, 0.92, { pelo: 'calvo', c: '#33415f', cara: 'feliz', brazos: [[-18, -16], [30, -62]] }) + P('M72 78 L92 112', 'none', '#ffd23f', 6)),
    'rio-pez': () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 44, 320, 106, '#8a7350') + [[22, 74], [70, 112], [250, 70], [284, 122], [208, 134], [118, 62], [40, 134]].map(([x, y], i) => R(x, y, 22, 12, ['#e8e2d4', '#d8465a', '#9aa3b5', '#e8c15a'][i % 4], 4, `transform="rotate(${i * 33} ${x} ${y})"`)).join('') + pez(160, 100, 2.4) + R(125, 99, 26, 17, '#eef7fb', 5, `stroke="${T}" stroke-width="1.4"`) + P('M129 105 h18 M129 111 h18 M151 102 Q166 92 176 96', 'none', '#6f9fb8', 1.4)),
    bolsas: () => lienzo(fondo('#e8f1fb', '#c9ccd4') + persona(160, 138, 1.2, { pelo: 'corto', c: '#2f9e8f', cara: 'feliz', brazos: [[-52, -34], [52, -34]] }) +
      [[70, 96], [90, 108], [108, 94], [80, 122], [100, 128], [212, 96], [232, 108], [248, 92], [222, 124], [244, 128]].map(([x, y]) => P(`M${x - 11} ${y - 6} h22 l3 22 q-14 7 -28 0 Z`, '#f2f5f9', '#6c7787', 1.2) + P(`M${x - 7} ${y - 6} q0 -9 5 -9 M${x + 7} ${y - 6} q0 -9 -5 -9`, 'none', '#6c7787', 1.2)).join('') +
      R(152, 92, 16, 34, '#4f7fd1', 5, `stroke="${T}" stroke-width="1.5"`) + R(154, 85, 12, 8, '#33415f', 2)),
    hospital: () => lienzo(fondo('#e7f2f0', '#c3d3d4', 96) + R(18, 20, 44, 76, '#9fc4c2', 2, `stroke="${T}"`) + R(250, 14, 34, 34, BLANCO, 5, `stroke="${T}"`) + P('M267 20 v22 M256 31 h22', 'none', '#d8465a', 7) +
      [[44, 118], [140, 132], [70, 144]].map(([x, y], i) => R(x - 8, y - 4, 84, 8, '#d9dde6', 3) + R(x + 8, y - 17, 52, 15, ['#7aa7d8', '#c2803a', '#7a62c2'][i], 7, `stroke="${T}"`) + cabeza(x + 2, y - 12, 9) + P(`M${x + 60} ${y - 8} h14`, 'none', T, 5)).join('') +
      persona(270, 140, 1.05, { pelo: 'corto', pc: '#2e2e3a', c: '#33415f', cara: 'feliz', brazos: [[-32, -58], [16, -16]] }) + P('M270 88 l-3 13 3 7 3 -7 Z', '#d8465a')),
    cancha: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 66, 320, 84, '#5cae5a') + P('M16 78 H304 V142 H16 Z M160 78 V142', 'none', BLANCO, 2) + O(160, 110, 20, 'none', `stroke="${BLANCO}" stroke-width="2"`) + P('M16 94 H2 V128 H16 M304 94 h14 V128 h-14', 'none', BLANCO, 3) +
      [[52, 114, '#e8506a'], [94, 136, '#4f7fd1'], [124, 104, '#e8506a'], [196, 130, '#4f7fd1'], [232, 108, '#e8506a'], [272, 134, '#4f7fd1']].map(([x, y, c], i) => persona(x, y, 0.5, { c, pelo: i % 2 ? 'largo' : 'corto', brazos: [[-28, -44], [28, -30]] })).join('') + O(164, 128, 7, BLANCO, `stroke="${T}" stroke-width="1.5"`)),
    bus: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 124, 320, 26, '#8f949e') + R(30, 26, 256, 94, '#ffb020', 14, `stroke="${T}" stroke-width="2"`) + [46, 94, 142, 190].map(x => R(x, 40, 40, 38, '#dff2fb', 5, `stroke="${T}"`) + R(x + 9, 60, 22, 18, '#5b6a8f', 5)).join('') + R(242, 40, 32, 74, '#dff2fb', 5, `stroke="${T}"`) + P('M258 40 v74 M30 92 h206', 'none', T, 1.4) + [80, 236].map(x => O(x, 122, 16, T) + O(x, 122, 6, '#c9ccd4')).join('') + reloj(300, 28, 14, 3, 0)),
    perro: () => lienzo(R(0, 0, 320, 150, '#e8f1fb') + E(150, 128, 120, 16, '#7aa7d8') + E(148, 104, 66, 30, '#c68a52', `stroke="${T}" stroke-width="1.6"`) + O(214, 94, 28, '#c68a52', `stroke="${T}" stroke-width="1.6"`) + P('M196 74 q-22 6 -14 38 q16 2 18 -30 Z', '#8a5a34', T, 1.4) + P('M214 90 q7 5 14 0', 'none', T, 2) + O(240, 100, 5, T) + P('M86 100 q-30 -8 -22 -28', 'none', '#c68a52', 10) + P('M254 52 h14 l-14 14 h14 M280 24 h18 l-18 18 h18', 'none', '#4f6fa8', 3)),
    'libro-lluvia': () => svg(320, 130, R(0, 0, 320, 130, '#22385f') + lluvia(30, 320, 112) + E(160, 118, 120, 8, '#3a5a8a') + P('M142 96 L134 114 h-10 M180 96 L188 114 h10', 'none', '#f5e9d0', 6) + R(124, 20, 74, 78, '#d8465a', 6, `stroke="${T}" stroke-width="2"`) + R(134, 20, 64, 70, '#fbf3df', 3, `stroke="${T}"`) + R(124, 20, 14, 78, '#a82f44', 4) + O(152, 48, 4, T) + O(180, 48, 4, T) + P('M154 68 q12 -10 24 0', 'none', T, 2.4) + P('M196 62 Q222 70 228 84', 'none', '#f5e9d0', 5) + R(212, 82, 44, 30, '#c68a52', 5, `stroke="${T}" stroke-width="2"`) + P('M224 82 q0 -12 20 0', 'none', T, 2.6) + R(212, 94, 44, 5, '#8a5a34')),
    'libro-ventana': () => svg(320, 120, R(0, 0, 320, 120, '#f6ead2') + R(150, 10, 130, 82, '#bfe3fb', 4, `stroke="${T}" stroke-width="2.5"`) + O(252, 34, 14, '#ffb020') + P('M215 10 V92', 'none', T, 2) + R(40, 92, 258, 9, '#a96f43', 2) + R(78, 28, 56, 62, '#d8465a', 5, `stroke="${T}" stroke-width="2"`) + R(86, 28, 48, 56, '#fbf3df', 3, `stroke="${T}"`) + O(100, 50, 3.4, T) + O(120, 50, 3.4, T) + P('M100 64 q10 9 20 0', 'none', T, 2.4) + P('M94 90 q-4 14 -14 18 M118 90 q4 14 14 18', 'none', T, 5)),
  };

  // ---------------------------------------------------------------------------------------------------------------- piezas
  // Cada tipo recibe (pieza, T(i) → letrero, K(marca)) y devuelve el cuerpo; `clase` añade variantes a la raíz.
  const p = (cls, t) => `<p class="${cls}">${t}</p>`;
  const resto = (z, desde, T, cls) => z.f.slice(desde).map((_, i) => p(cls, T(i + desde))).join('');
  const num = h => h.replace(/: (\d[\d ]*)(?![^<>]*>)(?=<|$)/, ': <b class="dib-num">$1</b>');
  const litros = () => svg(40, 40, gota(20, 22, 1.1), 'dib-gota');
  const TIPOS = {
    // Infografía: la casa partida, con una gota por cuarto.
    casa: (z, T, K) => p('dib-tit', T(0)) + `<div class="dib-techo" aria-hidden="true"></div><div ${K('gotas', 'dib-cuartos')} aria-hidden="true">${z.cuartos.map(([n, l], i) => `<span class="dib-cuarto c${i}" style="--g:${Math.min(100, Math.round(20 + l * 0.82))}%">${litros()}<small>${esc(n)}</small></span>`).join('')}</div>` + p('dib-cifra', T(1)) + resto(z, 2, T, 'dib-txt'),
    tabla: (z, T) => p('dib-tit', T(0)) + `<ul class="dib-filas">${z.f.slice(1, 1 + z.n).map((_, i) => `<li>${num(T(i + 1))}</li>`).join('')}</ul>` +
      (z.escala ? `<div class="dib-escala" aria-hidden="true">${[...'ABCDEFG'].map((l, i) => `<span class="e${i}${l === z.escala ? ' on' : ''}">${l}</span>`).join('')}</div>` : '') + resto(z, 1 + z.n, T, 'dib-nota'),
    barras: (z, T) => p('dib-tit', T(0)) + `<ul class="dib-medidas">${z.v.map((v, i) => `<li><span>${T(i + 1)}</span><i class="dib-barra ${z.c?.[i] || 'bien'}" style="--w:${Math.round(100 * v / Math.max(...z.v, z.tope || 0))}%" aria-hidden="true"></i></li>`).join('')}</ul>` + resto(z, 1 + z.v.length, T, 'dib-nota'),
    ducha: (z, T) => svg(320, 96, R(0, 0, 320, 96, '#e3f2fb', 10) + P('M20 96 V16 H62 v8', 'none', '#6c7787', 6) + P('M40 36 q22 -20 44 0 Z', '#9aa7b8', T0, 1.4) + [46, 54, 62, 70, 78].map((x, i) => P(`M${x} ${42 + i % 2 * 4} l${i - 2} 14 M${x + (i - 2) * 1.8} ${66 + i % 2 * 4} l${i - 2} 14`, 'none', '#38a3dd', 3)).join('') +
      P('M146 20 h44 M146 76 h44 M150 20 q0 20 18 28 q-18 8 -18 28 M186 20 q0 20 -18 28 q18 8 18 28', 'none', T0, 3) + P('M157 30 h22 l-11 14 Z M154 76 q14 -20 28 0 Z', '#ffb020') + O(262, 48, 28, '#ffd23f', `stroke="${T0}" stroke-width="2"`) + O(252, 40, 3.5, T0) + O(272, 40, 3.5, T0) + P('M246 56 q16 18 32 0', 'none', T0, 3)) +
      p('dib-tit', T(0)) + p('dib-txt', T(1)) + p('dib-txt', T(2)) + svg(320, 46, P('M134 0 h52 v18 h26 L160 46 108 18 h26 Z', '#2f86d6'), 'dib-art dib-flechota') +
      `<div class="dib-balde">${svg(70, 62, P('M10 18 Q35 -6 60 18', 'none', T0, 3) + P('M8 18 H62 L54 60 H16 Z', '#7aa7d8', T0, 2) + E(35, 18, 27, 5, '#38a3dd', `stroke="${T0}"`))}${p('dib-cifra', T(3))}</div>`,
    alerta: (z, T) => svg(320, 90, R(0, 0, 320, 90, '#fdecea', 10) + P('M24 28 H84 q14 0 14 16 v6', 'none', '#7d8ea3', 14) + R(50, 8, 8, 18, '#7d8ea3') + R(36, 4, 36, 8, '#33415f', 3) + gota(98, 70, 0.8) +
      R(180, 10, 112, 74, BLANCO, 6, `stroke="${T0}" stroke-width="1.6"`) + R(180, 10, 112, 16, '#b4232c', 6) + Array.from({ length: 21 }, (_, i) => { const x = 190 + (i % 7) * 15, y = 36 + Math.floor(i / 7) * 16; return R(x - 5, y - 6, 11, 12, '#eef0f6', 2) + P(`M${x - 4} ${y - 5} l9 10 M${x + 5} ${y - 5} l-9 10`, 'none', '#b4232c', 1.8); }).join('')) +
      p('dib-grito', T(0)) + resto(z, 1, T, 'dib-grande'),
    etiqueta: (z, T) => `<div class="dib-aparato">${svg(100, 110, R(0, 0, 100, 110, '#eef3f8', 10) + R(26, 12, 48, 34, BLANCO, 5, `stroke="${T0}" stroke-width="2"`) + R(44, 7, 12, 6, '#9aa7b8', 2) + P('M20 50 H80 Q80 78 60 82 V96 H40 V82 Q20 78 20 50 Z', BLANCO, T0, 2) + E(50, 51, 30, 6, '#cdeefd', `stroke="${T0}" stroke-width="1.5"`))}<div class="dib-sticker">${p('dib-tit', T(0))}${z.f.slice(1).map((_, i) => p('dib-txt', z.lupa ? T(i + 1).replace(z.lupa, `<span class="dib-lupa">${z.lupa}</span>`) : T(i + 1))).join('')}</div></div>`,
    pie: (z, T) => `<div class="dib-marca">${svg(40, 40, O(20, 20, 19, '#0f6fb5') + gota(20, 20, 0.95, '#bfe9ff'))}<div>${p('dib-tit', T(0))}${p('dib-txt', T(1))}</div></div>` + resto(z, 2, T, 'dib-gris'),
    qr: (z, T) => p('dib-tit', T(0)) + `<div class="dib-movil">${svg(90, 90, R(0, 0, 90, 90, BLANCO, 6) + [[6, 6], [60, 6], [6, 60]].map(([x, y]) => R(x, y, 24, 24, '#111') + R(x + 4, y + 4, 16, 16, BLANCO) + R(x + 8, y + 8, 8, 8, '#111')).join('') + Array.from({ length: 121 }, (_, i) => { const x = i % 11, y = Math.floor(i / 11); return (x < 5 && y < 5) || (x > 5 && y < 5) || (x < 5 && y > 5) || (i * 7 + x * y) % 3 ? '' : R(6 + x * 7.1, 6 + y * 7.1, 6, 6, '#111'); }).join('') + [[38, 8], [38, 22], [46, 34], [8, 40], [22, 46], [74, 40], [60, 52], [40, 62], [52, 74], [70, 66], [76, 78], [38, 48]].map(([x, y]) => R(x, y, 7, 7, '#111')).join(''), 'dib-codigo')}` +
      `<div class="dib-tel" aria-hidden="true"><span style="--h:78%"><i></i><small>tú</small></span><span style="--h:52%"><i></i><small>tu cuadra</small></span></div></div>` + resto(z, 1, T, 'dib-txt'),
    // Cómic: cartelas arriba, globos, el dibujo y encima las onomatopeyas y los letreros de la pared.
    vineta: (z, T, K) => {
      const de = re => z.f.map((_, i) => i).filter(i => re.test(z.g[i]));
      const globo = i => { const [k, lado = 'izq'] = z.g[i].split(':'); return `<p ${z.tapa === i ? K('tapa', `dib-g ${k} ${lado} encima`) : `class="dib-g ${k} ${lado}"`}>${T(i)}</p>`; };
      const cartela = i => p('dib-cartela', T(i));
      return de(/^cartela(?!:abajo)/).map(cartela).join('') + (de(/^(liso|cuadrado|redondo|grito|nube)/).length ? `<div class="dib-globos">${de(/^(liso|cuadrado|redondo|grito|nube)/).map(globo).join('')}</div>` : '') +
        `<div class="dib-escena">${ESCENAS[z.esc](K)}${de(/^ono/).map(i => p(`dib-ono ${z.g[i].split(':')[1] || 'der'}`, T(i))).join('')}${de(/^letrero/).map(i => p(`dib-letrero ${z.g[i].split(':')[1] || 'der'}`, T(i))).join('')}</div>` + de(/^cartela:abajo/).map(cartela).join('');
    },
    portada: (z, T) => `<div class="dib-cabecera" aria-hidden="true"><span>${esc(z.medio)}</span></div>` + p('dib-cabeza', T(0)) +
      svg(320, 74, R(0, 0, 320, 74, '#cfe6f5', 8) + casa(14, 52, 44, 28, '#f3d9a4') + casa(258, 52, 44, 28, '#f1c1b0') + R(0, 52, 320, 22, '#8f949e') + persona(96, 66, 0.46, { c: '#e8506a' }) + persona(228, 68, 0.5, { c: '#7a62c2', pelo: 'largo' }) + [140, 178].map(x => O(x, 60, 10, 'none', `stroke="${T0}" stroke-width="2.4"`)).join('') + P('M140 60 L152 44 H170 L178 60 M152 44 l8 16 H140 M170 44 l-3 -7 h6', 'none', '#b4232c', 2.6)) + `<p class="dib-columna">${z.f.slice(1).map((_, i) => T(i + 1)).join(' ')}</p>`,
    opinion: (z, T) => `<figure class="dib-retrato">${svg(320, 108, R(0, 0, 320, 108, '#f6ead2', 8) + R(168, 14, 136, 94, '#c8553d', 4) + R(180, 40, 44, 68, '#7a4f2c') + R(234, 40, 60, 38, '#cdeefd', 3, `stroke="${T0}"`) + [246, 264, 282].map(x => arepa(x, 68, 8, 4)).join('') + P('M164 30 H308 L300 16 H172 Z', '#ffd23f', T0, 1.4) + persona(70, 108, 1.1, { pelo: 'largo', c: '#2f9e8f', delantal: true, brazos: [[-20, -18], [24, -30]] }) + [122, 150].map(x => R(x - 13, 82, 26, 4, '#a96f43') + P(`M${x} 86 v20 M${x - 8} 106 h16`, 'none', '#8a5a34', 3) + taza(x, 81, 0.6)).join(''))}<figcaption>${T(z.f.length - 1)}</figcaption></figure>` + `<blockquote>${z.f.slice(0, -1).map((_, i) => T(i)).join(' ')}</blockquote>`,
    // Carta o nota pegada. v: 'papel' | 'corcho' | 'azul' | 'redaccion'; cab: el primer letrero es el encabezado; firma: el último firma.
    carta: (z, T) => {
      const ini = z.cab ? 1 : 0, fin = z.firma ? z.f.length - 1 : z.f.length;
      return `<div class="dib-hojita">${z.v === 'corcho' ? '<i class="dib-pin" aria-hidden="true"></i>' : ''}${z.mancha ? '<i class="dib-mancha" aria-hidden="true"></i>' : ''}${z.cab ? p('dib-tit', T(0)) : ''}<p class="dib-cuerpo">${z.f.slice(ini, fin).map((_, i) => T(i + ini)).join(' ')}</p>${z.firma ? p('dib-firma', T(z.f.length - 1)) : ''}</div>`;
    },
    mapa: (z, T, K) => {
      const autos = n => svg(120, 30, Array.from({ length: n }, (_, i) => R(4 + i * 29, 10, 22, 11, ['#e8506a', '#4f7fd1', '#ffb020', '#7a62c2'][i % 4], 4, `stroke="${T0}"`) + O(9 + i * 29, 22, 3, T0) + O(21 + i * 29, 22, 3, T0)).join(''), 'dib-autos');
      const nubeR = svg(70, 40, `<g fill="#9aa0ab">${O(22, 24, 13, '#9aa0ab')}${O(38, 18, 15, '#9aa0ab')}${O(52, 26, 12, '#9aa0ab')}${R(20, 24, 34, 14, '#9aa0ab', 7)}</g>`, 'dib-nube');
      const manzanas = '<i class="dib-manzanas" aria-hidden="true"></i>';
      return `<div class="dib-plano"><div ${K('roja', 'dib-calle roja')}>${autos(4)}${p('dib-txt', T(2))}</div>${manzanas}<div ${K('verde', 'dib-calle verde')}>${svg(46, 52, arbol(23, 50, 0.85), 'dib-arbolito')}<div>${p('dib-tit', T(0))}${p('dib-txt', T(1))}</div></div>${manzanas}<div class="dib-calle roja">${nubeR}${p('dib-txt', T(3))}</div></div>`;
    },
    cartel: (z, T) => `<div class="dib-poster">${p('dib-g liso centro', T(0))}${ESCENAS['libro-lluvia']()}${resto(z, 1, T, 'dib-amarillo')}</div>`,
    linea: (z, T) => {
      const tope = Math.max(...z.v), pts = z.v.map((v, i) => [40 + i * 80, 108 - 92 * v / tope]);
      return p('dib-tit', T(0)) + p('dib-aviso', T(1 + z.v.length)) + svg(320, 120, R(0, 0, 320, 120, '#ffffff', 8) + P('M12 108 H308', 'none', '#9aa3b5', 1.5) + pts.map(([x]) => P(`M${x} 108 V14`, 'none', '#e4e7ef', 1)).join('') + P(`M${pts.map(q => q.join(' ')).join(' L')}`, 'none', '#1d6fd0', 3.5) + pts.map(([x, y]) => O(x, y, 5, '#1d6fd0', `stroke="${BLANCO}" stroke-width="2"`)).join('') + P('M200 4 V44 M193 35 L200 45 L207 35', 'none', '#b4232c', 3)) +
        `<ul class="dib-semanas">${z.v.map((_, i) => `<li>${T(i + 1)}</li>`).join('')}</ul>` + resto(z, 2 + z.v.length, T, 'dib-grande');
    },
    notita: (z, T) => `<div class="dib-hojita mano">${p('dib-cuerpo', `${T(0)} ${T(1)}`)}${ESCENAS['libro-ventana']()}${p('dib-nino', T(2))}<div class="dib-respuesta">${p('dib-tit', T(3))}${svg(150, 46, P('M4 26 H100 M90 16 L102 26 L90 36', 'none', '#b4232c', 4) + R(112, 4, 30, 40, '#9c6b43', 3, `stroke="${T0}" stroke-width="1.5"`) + O(136, 25, 2, '#ffd23f') + P('M52 20 C40 12 44 3 52 9 C60 3 64 12 52 20 Z', '#e8506a'))}</div></div>`,
    anuncio: (z, T) => p('dib-enormidad', T(0)) + svg(320, 90, R(0, 0, 320, 90, '#fff3c4', 10) + E(160, 52, 52, 30, '#f59ab5', `stroke="${T0}" stroke-width="2"`) + O(206, 46, 18, '#f59ab5', `stroke="${T0}" stroke-width="2"`) + E(222, 50, 9, 7, '#e87898', `stroke="${T0}"`) + O(208, 38, 2.6, T0) + P('M196 56 q8 7 16 1', 'none', T0, 2) + P('M192 28 l8 -12 8 14 Z', '#f59ab5', T0, 1.6) + P('M130 76 v10 M150 80 v8 M172 80 v8 M190 76 v10', 'none', '#e87898', 8) + R(146, 20, 24, 5, T0, 2) + O(158, 8, 8, '#ffd23f', `stroke="${T0}" stroke-width="1.5"`) + P('M70 30 l12 8 M66 52 h14 M250 30 l-12 8 M256 52 h-14', 'none', '#ffb020', 4)),
    menuda: (z, T) => resto(z, 0, T, 'dib-gris'),
    // ---- piezas cortas de la explicación ----
    titular: (z, T) => p('dib-cabeza', T(0)) + (z.esc ? ESCENAS[z.esc]() : '') + resto(z, 1, T, 'dib-txt'),
    dato: (z, T) => resto(z, 0, T, 'dib-cifra'),
    voz: (z, T) => `<div class="dib-quien">${svg(44, 48, R(7, 30, 30, 18, z.c || '#7a62c2', 8) + cabeza(22, 20, 15, '#4a3222', z.cara || 'feliz'))}<div>${resto(z, 0, T, 'dib-g liso izq')}</div></div>`,
    foto: (z, T) => `<figure class="dib-marco">${ESCENAS[z.esc]()}${z.f?.length ? `<figcaption>${z.f.map((_, i) => T(i)).join(' ')}</figcaption>` : ''}</figure>`,
    enorme: (z, T) => resto(z, 0, T, 'dib-enormidad'),
    rojo: (z, T) => resto(z, 0, T, 'dib-grande'),
    globo: (z, T) => (z.g === 'cartela' ? p('dib-cartela', T(0)) : `<div class="dib-quien ${z.g}">${svg(44, 48, R(7, 30, 30, 18, z.c || '#2f9e8f', 8) + cabeza(22, 20, 15, z.calvo ? 'none' : '#4a3222', z.g === 'grito' ? 'serio' : 'feliz') + (z.g === 'grito' ? E(22, 28, 6, 5, '#7a1f2b') : ''))}<div>${p(`dib-g ${z.g} izq`, T(0))}</div></div>`),
    mensaje: (z, T) => resto(z, 0, T, 'dib-chat'),
    flecha: (z, T) => `<div class="dib-causa">${p('dib-txt', T(0))}${svg(60, 24, P('M2 12 H46 M36 3 L48 12 L36 21', 'none', '#2f86d6', 5))}${p('dib-txt', T(1))}</div>`,
    yogur: (z, T) => `<div class="dib-envase">${p('dib-enormidad', T(0))}${svg(160, 74, R(0, 0, 160, 74, '#e8f1fb', 8) + P('M52 14 H108 L100 68 H60 Z', BLANCO, T0, 2) + R(48, 7, 64, 9, '#4f7fd1', 4, `stroke="${T0}"`) + O(80, 42, 12, '#e8506a') + P('M80 30 q4 -8 10 -7', 'none', '#3e9b55', 3))}${resto(z, 1, T, 'dib-gris')}</div>`,
    jugo: (z, T) => `<div class="dib-envase">${svg(320, 108, R(0, 0, 320, 108, '#f3e4f2', 8) + [[70, 52, 30], [128, 40, 36], [196, 56, 34], [252, 40, 28], [160, 78, 24], [96, 82, 20]].map(([x, y, r]) => Array.from({ length: 9 }, (_, i) => O(x + [0, -1, 1, -1, 1, 0, 0, -1.4, 1.4][i] * r * 0.45, y + [0, -0.7, -0.7, 0.7, 0.7, -1.1, 1.1, 0, 0][i] * r * 0.45, r * 0.36, i % 2 ? '#5b1f6b' : '#7a2f8f', 'stroke="#3a1046"')).join('') + P(`M${x} ${y - r * 0.8} q8 -12 18 -9`, 'none', '#3e9b55', 4)).join(''))}${p('dib-tit', T(0))}${resto(z, 1, T, 'dib-gris')}</div>`,
    grupo: z => z.partes.map(q => pieza(q, null, { alt: false })).join(''),
  };

  function pieza(z, F, o = {}) {
    const T = i => (F ? F(i) : fmt(z.f[i])), K = marcador(o.luz);
    const alt = o.alt === false || !z.alt ? '' : `<span class="dib-alt">${esc(z.alt)}</span>`;
    return `<div class="dib dib-${z.t}${z.bn ? ' bn' : ''}${z.t === 'carta' ? ` ${z.v}` : ''}">${alt}${TIPOS[z.t](z, T, K)}</div>`;
  }
  const marcas = z => [...pieza(z).matchAll(/data-m="([\w-]+)"/g)].map(m => m[1]);
  // De la luz de un ejercicio, las partes dibujadas del párrafo n.
  const deLuz = (luz, n) => (luz || []).filter(l => l[0] === n && l[1][0] === '#').map(l => l[1].slice(1));

  // Piezas sueltas para otros kits (los cómics de js/games/lc-kit.js): personas, robot y algunos objetos, con tonos de piel y pelo.
  const PIELES = [PIEL, '#c68a5e', '#8d6a58'], PELOS = ['#4a3222', '#1f1a17', '#7a5230', '#c9ccd6', '#b4532f'];
  return { TIPOS, ESCENAS, pieza, marcas, deLuz, persona, robot, cabeza, gato, PIELES, PELOS, svg };
})();
;
//#archivo js/games/lc-kit.js
// Lectura Crítica del Preicfes que se ve como la vida real (spec 2026-12-05-lectura-creativa). Kit LC: pinta el texto de cada
// lección en su forma (revista, periódico, chat, cómic…) y trae los 12 juegos lc-. Juegos HTML con el contrato de siempre, sin
// avisos de acierto mientras se juega (sirven en las evaluaciones). Estilos en css/lectura-viva.css (raíz .lv); sin colores en
// este archivo: los dibujos llevan clases y variables de la gama. Las personas de los cómics son DIB.persona (discontinuo-kit.js).
//
// ── El texto ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
//   doc = { forma, titulo?, ficha?: { … según la forma }, partes: [parte] }
//   parte = 'texto' | { t: 'texto', sub?, cita?, quien?, lado?, hora?, min?, estrellas?, cifra?, icono?, barra?, tipo?, coro?,
//                       moraleja?, acot?, p? }        (párrafo, mensaje, estrofa, paso, panel, intervención…)
//         | { globos: [{ t, quien?: i, tipo?: 'dice'|'piensa'|'grita'|'susurra'|'cartucho'|'ono' }], esc, pie? }   (viñeta)
//   En los textos: **negrita**, *cursiva*, «\n» parte versos o renglones y [[palabra]] marca un hueco (lc-puente).
//   Unidades: cada parte se parte en frases (en las viñetas, un globo; en los poemas, un verso). Las referencias de los juegos
//   (prueban, pistas, sobran) son índices de esas unidades en orden o un trozo del texto de la unidad: 'el río creció'.
//   Con unidad: 'parte' las referencias son partes enteras (párrafos, viñetas, mensajes).
//   esc (escena de una viñeta o ficha.esc) = nombre de DIB.ESCENAS | { lugar, noche?, gente: [{ x, ropa: 'a'|'c'|'t'|'l'|'p',
//     pelo: 'corto'|'largo'|'canas'|'calvo', pc: 0-4, piel: 0-2, cara: 'feliz'|'serio'|'triste'|'sorpresa'|'grita'|'cerrados'|
//     'abajo', gafas?, delantal?, brazos: 'normal'|'arriba'|'senala'|'senalaIzq'|'pecho'|'piensa'|'saluda'|'cruza', s?, espalda?,
//     sentado?, robot? }], cosas: [{ t: 'mesa'|'ventana'|'puerta'|'reloj'|'taza'|'libro'|'celular'|'carta'|'lupa'|'arbol'|
//     'lampara'|'cuadro'|'estante'|'pizarra'|'signo'|'huella'|'caja'|'planta'|'pajaro'|'gato'|'luna'|'nube'|'sol'|'edificio',
//     x, y?, w?, h?, s?, texto? }] }      lugar: casa | calle | parque | aula | tienda | oficina | cocina | biblioteca | bosque | rio
//
// Fichas por forma (todas opcionales):
//   revista { revista, numero, seccion, bajada, autor, esc }          divulgacion { seccion, autor, glosario: { término: def } }
//   receta { tiempo, porciones, ingredientes: [] }                     reportaje { antetitulo, bajada, autor, lugar, esc, pie }
//   periodico { medio, fecha, seccion, bajada, ciudad }                correo { de, para, asunto, fecha, firma }
//   blog { blog, autor, fecha, etiquetas: [], comentarios, megusta }   folleto { lema, icono, contacto }
//   entrevista { entrevistado, cargo, autor, bajada } (parte.quien 'P' pregunta, 'R' respuesta)
//   comic-misterio { caso, autor }  comic { serie, autor }             afiche { lema, fecha, lugar, organiza, icono, esc }
//   foro { foro, tema } (parte.quien, estrellas, fecha)               infografia { bajada, fuente } (parte.cifra, icono, barra)
//   web { url, sitio, nav: [] } (parte.tipo 'texto'|'destacado'|'video'|'boton'|'lateral'|'comentario')
//   cuento { autor, capitulo, esc }  fabula { autor, esc } (parte.moraleja)  leyenda { region, esc }
//   poema { autor, tipo: 'poema'|'cancion', album } (parte.coro)       columna { autor, cargo, seccion } (parte.cita)
//   debate { pregunta, lados: ['A favor', 'En contra'] } (parte.lado 'a'|'b'|'m', quien)
//   discurso { orador, ocasion, lugar } (parte.acot)                    chat { grupo, miembros, yo, fecha } (parte.quien, hora)
//   dialogo { personajes: [], lugar } (parte.quien, acot)              podcast { programa, episodio, duracion } (parte.quien, min)
//   resenas { textos: [{ titulo, autor, medio, estrellas }, …] } (parte.lado 0|1)
//   carta-editor { medio, textos: [{ titulo, firma }, { titulo, firma }] } (parte.lado 0 carta, 1 respuesta)
//
//   LC.doc(doc, o) → HTML.  o = { frases (unidades en <span data-f>), toca (unidades tocables), tocaParte, fr(n) → clase de la
//     unidad n, cp(i) → clase de la parte i, orden: [i] (orden en que salen las partes), reemplaza(i) → HTML en lugar de la parte,
//     contenido(i) → HTML dentro de la parte, hueco(k, palabra) → HTML del hueco k, globo(i, j) → HTML dentro del globo, clase }
//
// ── Los juegos ───────────────────────────────────────────────────────────────────────────────────────────────────────────
//   lc-ritmo     { doc, q, opciones, answer, porque?, ppm? }                                        state { pick, ppm }
//   lc-vineta    modo 'globo' { doc, vineta, globo, opciones, answer }                              state { pick }
//                modo 'orden' { doc, fija?: [i] }   (las viñetas en su orden bueno)                  state { orden: [i] }
//                modo 'falta' { doc, vineta, opciones: [viñeta], answer }                           state { pick }
//   lc-evidencia { doc, afirmacion, prueban: [ref], unidad? }                                       state { marcas: [n] }
//   lc-puente    { doc (con [[conector]] en las partes), extra: [] }                                state { fill: [texto|null] }
//   lc-titular   { doc?, casillas: ['Tema', 'Qué se dice'], answer: [], extra: [], detalles?: [] }  state { fill: [texto|null] }
//   lc-balanza   { doc?, tesis, datos: [{ t, efecto: 'fortalece'|'debilita'|'neutro' }] }           state { pos: [efecto|null] }
//   lc-voces     { doc?, voces: [{ nombre, rol }], citas: [{ t, de: i }] }                          state { asig: [i|null] }
//   lc-ordena    { doc, fija?: [i] }   (las partes en su orden bueno)                                state { orden: [i] }
//   lc-detective { doc, pistas: [ref], conclusiones, answer, unidad?, holgura?: 1, porque? }        state { marcas: [n], pick }
//   lc-tijera    { doc, sobran: [ref], unidad? }                                                    state { tachadas: [n] }
//   lc-lupa      { doc?, frase, palabra, opciones, answer }                                          state { pick }
//   lc-esquema   { doc, casillas: [{ parte: i, rotulo? }], answer: [función], extra: [] }           state { fill: [texto|null] }
//   Todos: errores [{ si, dice, ej }] sin la respuesta; LC.respuesta(juego, params) da la respuesta buena en texto corto.
const LC = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
  const FORMAS = ['revista', 'divulgacion', 'receta', 'reportaje', 'periodico', 'correo', 'blog', 'folleto', 'entrevista', 'comic-misterio',
    'afiche', 'foro', 'infografia', 'comic', 'web', 'cuento', 'fabula', 'poema', 'columna', 'debate', 'discurso', 'chat', 'leyenda',
    'dialogo', 'podcast', 'resenas', 'carta-editor'];
  const NOMBRES = { revista: 'Revista juvenil', divulgacion: 'Artículo de divulgación', receta: 'Receta', reportaje: 'Reportaje', periodico: 'Periódico',
    correo: 'Correo electrónico', blog: 'Blog', folleto: 'Folleto', entrevista: 'Entrevista', 'comic-misterio': 'Cómic de misterio', afiche: 'Afiche',
    foro: 'Foro de reseñas', infografia: 'Infografía', comic: 'Cómic', web: 'Página web', cuento: 'Cuento', fabula: 'Fábula', poema: 'Poema',
    columna: 'Columna de opinión', debate: 'Debate', discurso: 'Discurso', chat: 'Chat', leyenda: 'Leyenda', dialogo: 'Diálogo', podcast: 'Podcast',
    resenas: 'Dos reseñas', 'carta-editor': 'Carta al editor y respuesta' };

  // ── el texto como datos ───────────────────────────────────────────────────────────────────────────────────────────────
  const crudo = t => String(t ?? '').replace(/\[\[(.+?)\]\]/g, '$1');
  const bruto = pa => (pa == null ? '' : typeof pa === 'string' ? pa : pa.globos ? pa.globos.map(g => g.t).join(' ') : String(pa.t ?? ''));
  const texto = pa => crudo(bruto(pa));
  const frasesDe = t => (String(t).match(/[^.!?…]+(?:[.!?…]+["»”)']*|$)/g) || []).map(s => s.trim()).filter(Boolean);
  // Las unidades de una parte, con sus marcas [[ ]] todavía.
  const trozosBrutos = pa => {
    if (pa && typeof pa === 'object' && pa.globos) return pa.globos.map(g => String(g.t));
    const t = bruto(pa);
    return /\n/.test(t) ? t.split('\n').map(s => s.trim()).filter(Boolean) : frasesDe(t);
  };
  const partes = d => (d?.partes || []).map(texto);
  const cuentaPal = t => String(t).split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
  const palabras = d => cuentaPal(partes(d).join(' '));
  const unidades = d => (d?.partes || []).flatMap((pa, p) => trozosBrutos(pa).map((t, k) => ({ p, k, t: crudo(t) })));
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();
  const lista = (d, unidad) => (unidad === 'parte' ? partes(d).map((t, p) => ({ p, t })) : unidades(d));
  // Referencias → índices de unidad (o de parte), sin repetir y en orden.
  const ref = (d, refs, unidad) => {
    const us = lista(d, unidad);
    return [...new Set((refs || []).map(r => (typeof r === 'number' ? r : us.findIndex(u => norm(u.t).includes(norm(r))))))].filter(i => i >= 0 && i < us.length).sort((a, b) => a - b);
  };
  const huecosDe = d => (d?.partes || []).flatMap(pa => [...bruto(pa).matchAll(/\[\[(.+?)\]\]/g)].map(m => m[1]));
  const igualSet = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const ordenado = a => [...new Set(a || [])].map(Number).sort((x, y) => x - y);

  // Conectores y la relación que dibujan.
  const RELACIONES = {
    causa: ['porque', 'ya que', 'puesto que', 'debido a que', 'pues', 'dado que', 'gracias a que', 'a causa de'],
    consecuencia: ['por eso', 'por lo tanto', 'así que', 'en consecuencia', 'por consiguiente', 'de modo que', 'por ende', 'de ahí que', 'entonces'],
    contraste: ['pero', 'sin embargo', 'aunque', 'no obstante', 'en cambio', 'a pesar de', 'mientras que', 'por el contrario', 'sino'],
    adicion: ['además', 'también', 'y', 'asimismo', 'incluso', 'más aún', 'de igual forma', 'por otra parte'],
    ejemplo: ['por ejemplo', 'como', 'es decir', 'o sea', 'en otras palabras', 'tal como'],
    tiempo: ['luego', 'después', 'primero', 'finalmente', 'antes', 'mientras', 'al final', 'cuando', 'más tarde'],
    condicion: ['si', 'siempre que', 'a menos que', 'con tal de que', 'en caso de que'],
  };
  const REL_NOMBRE = { causa: 'causa', consecuencia: 'consecuencia', contraste: 'contraste', adicion: 'suma', ejemplo: 'ejemplo', tiempo: 'tiempo', condicion: 'condición', otra: 'unión' };
  const relacion = c => { const n = norm(c); for (const [k, v] of Object.entries(RELACIONES)) if (v.some(x => norm(x) === n)) return k; return 'otra'; };

  // Orden revuelto pero fijo (el mismo ejercicio siempre igual).
  const semilla = s => { let h = 7; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) | 0; return h >>> 0; };
  const mezcla = (n, sem) => {
    // Fisher–Yates con un generador fijo por semilla (mulberry32): revuelve bien aun con pocas fichas, y nunca deja el orden
    // original (las fichas buenas suelen ir primero en los datos).
    let s = (sem >>> 0) || 1;
    const azar = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const a = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    if (n > 1 && a.every((v, i) => v === i)) a.push(a.shift());
    return a;
  };
  // Un desorden que no sea el orden bueno; las partes fijas se quedan en su sitio.
  const desorden = (n, sem, fijas = []) => {
    const mov = Array.from({ length: n }, (_, i) => i).filter(i => !fijas.includes(i));
    let m = mezcla(mov.length, sem).map(k => mov[k]);
    if (m.length > 1 && m.every((x, k) => x === mov[k])) m = [...m.slice(1), m[0]];
    let j = 0;
    return Array.from({ length: n }, (_, i) => (fijas.includes(i) ? i : m[j++]));
  };

  // ── iconos (24 × 24, de trazo) ──────────────────────────────────────────────────────────────────────────────────────────
  const ICONOS = {
    persona: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6', gota: 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z',
    libro: 'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z', reloj: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
    celular: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2', hoja: 'M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8',
    rayo: 'M13 2 4 14h7l-1 8 9-12h-7z', casa: 'M3 11 12 3l9 8M5 9v12h14V9M10 21v-6h4v6', bus: 'M5 4h14v13H5zM5 11h14M8 20v-3M16 20v-3',
    corazon: 'M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z', estrella: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z',
    moneda: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15 9h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9M12 6v2M12 16v2', arbol: 'M12 22v-6M6 16h12l-6-13z',
    grafica: 'M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3', megafono: 'M3 10v4h3l7 4V6L6 10zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12', check: 'M5 12l5 5 9-10',
    alerta: 'M12 3 2 20h20zM12 9v5M12 17h.01', pin: 'M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    plato: 'M4 3v8a3 3 0 0 0 6 0V3M7 3v18M17 3c-2 2-3 5-3 8h3v10', lupa: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM15 15l6 6',
    micro: 'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3', musica: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
    calendario: 'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5', mundo: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
    sobre: 'M3 6h18v12H3zM3 6l9 7 9-7', play: 'M8 5v14l11-7z', comenta: 'M4 5h16v11H9l-5 4z', mano: 'M7 11V5a2 2 0 0 1 4 0v5M11 10V4a2 2 0 0 1 4 0v6M15 10V6a2 2 0 0 1 4 0v8a7 7 0 0 1-14 0v-2a2 2 0 0 1 4 0',
    tijera: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.5 7.5 20 19M8.5 16.5 20 5',
  };
  const ico = (n, cls = '') => (ICONOS[n] ? `<svg viewBox="0 0 24 24" class="lv-ico${cls ? ` ${cls.split(' ').map(w => `i-${w}`).join(' ')}` : ''}" aria-hidden="true" focusable="false"><path d="${ICONOS[n]}"/></svg>` : '');
  const estrellas = n => (n == null ? '' : `<span class="lv-estrellas" role="img" aria-label="${n} de 5 estrellas">${[1, 2, 3, 4, 5].map(k => ico('estrella', k <= n ? 'on' : '')).join('')}</span>`);
  const tono = s => 'abcde'[semilla(s) % 5];
  const iniciales = s => String(s || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
  const ava = (nombre, cls = '') => `<span class="lv-ava t-${tono(nombre)}${cls ? ` ${cls}` : ''}" aria-hidden="true">${esc(iniciales(nombre))}</span>`;

  // ── escenas (SVG con clases; las personas son DIB.persona) ─────────────────────────────────────────────────────────────
  const r = (x, y, w, h, k, rx = 0, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${k}" ${e}/>`;
  const c = (x, y, rr, k, e = '') => `<circle cx="${x}" cy="${y}" r="${rr}" class="${k}" ${e}/>`;
  const pa = (d, k, e = '') => `<path d="${d}" class="${k}" ${e}/>`;
  const g = (x, y, s, dentro) => `<g transform="translate(${x} ${y}) scale(${s})">${dentro}</g>`;
  const ROPA = { a: 'var(--z-azul)', c: 'var(--z-cian)', t: 'var(--z-turquesa)', l: 'var(--z-lima)', p: 'var(--z-profundo)' };
  const BRAZOS = { normal: [[-22, -18], [22, -18]], arriba: [[-28, -84], [28, -84]], senala: [[-22, -18], [44, -52]], senalaIzq: [[-44, -52], [22, -18]],
    pecho: [[-6, -32], [6, -32]], piensa: [[-22, -18], [8, -60]], saluda: [[-22, -18], [30, -88]], cruza: [[9, -30], [-9, -30]] };
  const LUGARES = {
    casa: () => r(0, 0, 320, 150, 's-pared') + r(0, 126, 320, 24, 's-piso') + pa('M0 126 H320', 's-linea'),
    cocina: () => r(0, 0, 320, 150, 's-pared') + r(0, 126, 320, 24, 's-piso') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => r(i * 40, 0, 40, 30, 's-baldosa', 0)).join('') + r(180, 86, 140, 40, 's-mueble') + r(176, 82, 148, 8, 's-c', 2) + pa('M0 126 H320', 's-linea'),
    calle: () => r(0, 0, 320, 150, 's-cielo') + [[10, 40, 60], [80, 22, 54], [146, 50, 48], [206, 30, 56], [270, 46, 50]].map(([x, y, w]) => r(x, y, w, 120 - y, 's-edificio', 2) + [0, 1, 2].map(k => r(x + 8 + k * 16, y + 10, 8, 10, 's-vidrio')).join('')).join('') + r(0, 118, 320, 32, 's-gris') + pa('M0 134 H320', 's-linea', 'stroke-dasharray="14 10"'),
    parque: () => r(0, 0, 320, 150, 's-cielo') + c(278, 28, 14, 's-sol') + r(0, 104, 320, 46, 's-pasto') + g(30, 108, 1, arbolG()) + g(292, 110, 0.9, arbolG()) + pa('M0 150 Q160 96 320 128', 's-camino'),
    aula: () => r(0, 0, 320, 150, 's-pared') + r(0, 126, 320, 24, 's-piso') + r(70, 18, 180, 70, 's-p', 4) + r(66, 14, 188, 78, 's-marco', 6, 'fill="none"') + pa('M90 40 h60 M90 54 h90 M90 68 h40', 's-tiza') + pa('M0 126 H320', 's-linea'),
    tienda: () => r(0, 0, 320, 150, 's-pared') + r(0, 126, 320, 24, 's-piso') + [24, 58, 92].map(y => r(10, y, 120, 5, 's-mueble') + [0, 1, 2, 3, 4].map(k => r(16 + k * 22, y - 18, 16, 18, ['s-a', 's-c', 's-t', 's-l', 's-p'][(k + y) % 5], 2)).join('')).join('') + r(190, 92, 120, 34, 's-mueble', 3) + pa('M0 126 H320', 's-linea'),
    oficina: () => r(0, 0, 320, 150, 's-pared') + r(0, 126, 320, 24, 's-piso') + r(200, 16, 100, 70, 's-vidrio', 3) + pa('M250 16 V86 M200 50 H300', 's-linea') + r(196, 84, 108, 6, 's-mueble') + pa('M0 126 H320', 's-linea'),
    biblioteca: () => r(0, 0, 320, 150, 's-pared') + r(0, 126, 320, 24, 's-piso') + [12, 214].map(x => r(x, 10, 94, 116, 's-mueble', 2) + [22, 52, 82].map(y => [0, 1, 2, 3, 4, 5].map(k => r(x + 6 + k * 14, y, 11, 24, ['s-a', 's-c', 's-t', 's-l', 's-claro', 's-p'][(k + y) % 6], 1)).join('')).join('')).join('') + pa('M0 126 H320', 's-linea'),
    bosque: () => r(0, 0, 320, 150, 's-cielo') + r(0, 110, 320, 40, 's-pasto') + [[18, 1.1], [70, 0.8], [250, 1], [300, 1.2], [130, 0.6], [200, 0.7]].map(([x, s]) => g(x, 114, s, arbolG())).join(''),
    rio: () => r(0, 0, 320, 150, 's-cielo') + r(0, 96, 320, 54, 's-pasto') + pa('M0 120 Q80 104 160 122 T320 116 V150 H0 Z', 's-agua') + pa('M30 132 h20 M120 138 h26 M220 130 h18', 's-ola'),
  };
  function arbolG() { return r(-4, -26, 8, 26, 's-tronco') + c(0, -42, 19, 's-copa') + c(-13, -31, 11, 's-copa2') + c(13, -31, 11, 's-copa2'); }
  const COSAS = {
    mesa: o => { const w = o.w || 110, x = o.x, y = o.y ?? 100; return r(x, y, w, 7, 's-mueble', 2) + r(x + 8, y + 7, 6, 126 - y - 7, 's-mueble') + r(x + w - 14, y + 7, 6, 126 - y - 7, 's-mueble'); },
    ventana: o => r(o.x, o.y ?? 18, o.w || 70, o.h || 54, 's-vidrio', 3) + r(o.x, o.y ?? 18, o.w || 70, o.h || 54, 's-marco', 3, 'fill="none"') + pa(`M${o.x + (o.w || 70) / 2} ${o.y ?? 18} v${o.h || 54}`, 's-linea'),
    puerta: o => r(o.x, o.y ?? 40, o.w || 44, 126 - (o.y ?? 40), 's-mueble', 3) + c(o.x + (o.w || 44) - 8, 88, 3, 's-l'),
    reloj: o => c(o.x, o.y ?? 30, o.s ? 14 * o.s : 14, 's-blanco', 'stroke-width="2"') + c(o.x, o.y ?? 30, o.s ? 14 * o.s : 14, 's-marco', 'fill="none"') + pa(`M${o.x} ${(o.y ?? 30)} v-9 M${o.x} ${(o.y ?? 30)} l7 3`, 's-linea'),
    taza: o => g(o.x, o.y ?? 100, o.s || 1, pa('M-8 -12 H8 V-3 Q8 2 3 2 H-3 Q-8 2 -8 -3 Z', 's-c') + pa('M8 -9 q7 0 5 6 q-2 3 -5 2', 's-linea') + pa('M-3 -17 q-3 -4 0 -7 M3 -17 q3 -4 0 -7', 's-vapor')),
    libro: o => g(o.x, o.y ?? 100, o.s || 1, r(-14, -6, 28, 6, 's-a', 1) + r(-12, -11, 26, 5, 's-l', 1) + r(-13, -16, 24, 5, 's-t', 1)),
    celular: o => g(o.x, o.y ?? 80, o.s || 1, r(-7, -13, 14, 26, 's-p', 3) + r(-5, -10, 10, 18, 's-vidrio', 1)),
    carta: o => g(o.x, o.y ?? 100, o.s || 1, r(-14, -10, 28, 18, 's-blanco', 1) + pa('M-14 -10 L0 0 L14 -10', 's-linea') + r(-14, -10, 28, 18, 's-marco', 1, 'fill="none"')),
    lupa: o => g(o.x, o.y ?? 60, o.s || 1, c(0, 0, 11, 's-vidrio') + c(0, 0, 11, 's-marco', 'fill="none" stroke-width="3"') + pa('M8 8 L20 20', 's-mango')),
    arbol: o => g(o.x, o.y ?? 126, o.s || 1, arbolG()),
    lampara: o => pa(`M${o.x} 0 V${(o.y ?? 30) - 10}`, 's-linea') + pa(`M${o.x - 16} ${o.y ?? 30} Q${o.x} ${(o.y ?? 30) - 22} ${o.x + 16} ${o.y ?? 30} Z`, 's-l') + `<ellipse cx="${o.x}" cy="${(o.y ?? 30) + 50}" rx="46" ry="40" class="s-luz"/>`,
    cuadro: o => r(o.x, o.y ?? 20, o.w || 46, o.h || 34, 's-marco', 2, 'fill="none" stroke-width="3"') + r(o.x + 3, (o.y ?? 20) + 3, (o.w || 46) - 6, (o.h || 34) - 6, 's-cielo') + pa(`M${o.x + 4} ${(o.y ?? 20) + (o.h || 34) - 4} l12 -14 10 8 8 -6 10 12`, 's-t', 'stroke-width="0"'),
    estante: o => r(o.x, o.y ?? 30, o.w || 80, 5, 's-mueble') + [0, 1, 2, 3].map(k => r(o.x + 6 + k * 16, (o.y ?? 30) - 20, 12, 20, ['s-a', 's-c', 's-t', 's-l'][k], 1)).join(''),
    pizarra: o => r(o.x, o.y ?? 16, o.w || 120, o.h || 60, 's-p', 4) + (o.texto ? `<text x="${o.x + 10}" y="${(o.y ?? 16) + 24}" class="s-txt">${esc(o.texto)}</text>` : ''),
    signo: o => `<text x="${o.x}" y="${o.y ?? 40}" class="s-signo">${esc(o.texto || '?')}</text>`,
    huella: o => g(o.x, o.y ?? 140, o.s || 1, `<ellipse cx="0" cy="0" rx="5" ry="8" class="s-huella"/>` + [-5, -2, 2, 5].map((x, k) => c(x, -11 - (k % 3 === 0 ? 0 : 2), 1.8, 's-huella')).join('')),
    caja: o => g(o.x, o.y ?? 126, o.s || 1, r(-18, -28, 36, 28, 's-carton', 2) + pa('M-18 -18 H18 M0 -28 V-18', 's-linea')),
    planta: o => g(o.x, o.y ?? 126, o.s || 1, pa('M-9 -16 H9 L6 0 H-6 Z', 's-t') + pa('M0 -16 q-12 -12 -6 -26 M0 -16 q10 -14 4 -30 M0 -16 q0 -16 0 -22', 's-tallo')),
    pajaro: o => g(o.x, o.y ?? 40, o.s || 1, `<ellipse cx="0" cy="0" rx="10" ry="7" class="s-a"/>` + c(8, -5, 5, 's-a') + pa('M12 -5 l6 2 -6 2 Z', 's-l') + pa('M-4 -2 q-8 -8 -12 2', 's-c') + c(9, -6, 1.2, 's-tinta')),
    gato: o => g(o.x, o.y ?? 126, o.s || 0.8, `<ellipse cx="0" cy="-16" rx="17" ry="16" class="s-gato"/>` + c(0, -38, 12, 's-gato') + pa('M-11 -44 L-11 -58 L-2 -50 Z M11 -44 L11 -58 L2 -50 Z', 's-gato') + c(-4, -39, 2, 's-l') + c(4, -39, 2, 's-l') + pa('M15 -8 q20 4 16 -20', 's-cola')),
    luna: o => c(o.x, o.y ?? 28, 12, 's-luna') + c((o.x) + 6, (o.y ?? 28) - 4, 10, 's-cielo'),
    sol: o => c(o.x, o.y ?? 28, 13, 's-sol'),
    nube: o => g(o.x, o.y ?? 30, o.s || 1, c(-12, 2, 9, 's-blanco') + c(0, -4, 12, 's-blanco') + c(13, 2, 9, 's-blanco') + r(-14, 2, 28, 9, 's-blanco', 4)),
    edificio: o => r(o.x, o.y ?? 40, o.w || 50, 126 - (o.y ?? 40), 's-edificio', 2) + [0, 1].map(k => r(o.x + 8 + k * 20, (o.y ?? 40) + 10, 10, 12, 's-vidrio')).join(''),
  };
  // Las variables CSS en atributos de presentación se pasan a style, que todos los navegadores leen.
  const vivo = s => s.replace(/<[^>]+>/g, tag => {
    const vars = []; const t = tag.replace(/\s(fill|stroke)="(var\([^"]+\))"/g, (_, k, v) => { vars.push(`${k}:${v}`); return ''; });
    return vars.length ? t.replace(/\s*(\/?)>$/, ` style="${vars.join(';')}"$1>`) : tag;
  });
  function persona(q) {
    if (typeof DIB === 'undefined' || !DIB.persona) return '';
    const y = q.y ?? 138, s = q.s ?? 1.1;
    if (q.robot) return DIB.robot(q.x, y, s, { brazos: BRAZOS[q.brazos] || q.brazos });
    return DIB.persona(q.x, y, s, { pelo: q.pelo || 'corto', c: ROPA[q.ropa] || ROPA.a, pc: DIB.PELOS?.[q.pc ?? 0], piel: DIB.PIELES?.[q.piel ?? 0],
      cara: q.cara || 'feliz', gafas: q.gafas, delantal: q.delantal, brazos: BRAZOS[q.brazos] || q.brazos, espalda: q.espalda, sentado: q.sentado });
  }
  function escena(e, cls = '') {
    if (!e) return '';
    if (typeof e === 'string') return typeof DIB !== 'undefined' && DIB.ESCENAS?.[e] ? `<div class="lv-dib ${cls}">${DIB.ESCENAS[e]()}</div>` : '';
    const L = LUGARES[e.lugar] || LUGARES.casa;
    const dentro = L(e) + (e.cosas || []).map(o => (COSAS[o.t] ? COSAS[o.t](o) : '')).join('') + (e.gente || []).map(persona).join('');
    return vivo(`<svg viewBox="0 0 320 150" class="lv-art${e.noche ? ' noche' : ''}${cls ? ` ${cls}` : ''}" aria-hidden="true" focusable="false">${dentro}</svg>`);
  }

  // ── LC.doc ────────────────────────────────────────────────────────────────────────────────────────────────────────────
  function doc(d, o = {}) {
    d = d || {};
    const forma = FORMAS.includes(d.forma) ? d.forma : 'revista', ps = d.partes || [], f = d.ficha || {};
    const offs = [], hoffs = []; let acc = 0, hacc = 0;
    ps.forEach((x, i) => { offs[i] = acc; hoffs[i] = hacc; acc += trozosBrutos(x).length; hacc += (bruto(x).match(/\[\[/g) || []).length; });
    const glos = forma === 'divulgacion' && f.glosario ? Object.keys(f.glosario).sort((a, b) => b.length - a.length) : [];
    const glosa = h => {
      if (!glos.length) return h;
      const re = new RegExp(`(^|[^\\p{L}])(${glos.map(k => esc(k).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?=[^\\p{L}]|$)`, 'giu');
      return h.replace(re, (m, a, w) => `${a}<dfn class="lv-dfn">${w}</dfn>`);
    };
    const linea = (s, nk) => String(s).split(/\[\[(.+?)\]\]/).map((seg, j) => (j % 2 ? (o.hueco ? o.hueco(nk(), seg) : esc(seg)) : glosa(fmt(seg)))).join('').replace(/\n/g, '<br>');
    const fr = (n, inner, tag = 'span', cls = '') => `<${tag} class="lv-fr${cls ? ` ${cls}` : ''}${o.fr?.(n) ? ` ${o.fr(n)}` : ''}" data-f="${n}"${o.toca ? ' role="button" tabindex="0"' : ''}>${inner}</${tag}>`;
    const cont = i => {
      const cc = o.contenido?.(i);
      if (cc != null) return cc;
      let hk = hoffs[i]; const nk = () => hk++, x = ps[i], verso = /\n/.test(bruto(x));
      if (!o.frases) return linea(bruto(x), nk);
      return trozosBrutos(x).map((s, k) => fr(offs[i] + k, linea(s, nk))).join(verso ? '<br>' : ' ');
    };
    const ob = i => (ps[i] && typeof ps[i] === 'object' ? ps[i] : {});
    // Una parte: su caja con data-p, su clase y lo que la decora (subtítulo, número, nombre…).
    const P = (i, cls = '', antes = '', despues = '') => {
      const rr = o.reemplaza?.(i);
      if (rr != null) return rr;
      const extra = [cls, o.cp?.(i), ob(i).sub ? 'con-sub' : ''].filter(Boolean).join(' ');
      return `<div class="lv-p${extra ? ` ${extra}` : ''}" data-p="${i}"${o.tocaParte ? ' role="button" tabindex="0"' : ''}>${antes}${ob(i).sub ? `<h4 class="lv-sub">${fmt(ob(i).sub)}</h4>` : ''}${cont(i)}${despues}</div>`;
    };
    const orden = (o.orden || ps.map((_, i) => i)).filter(i => i < ps.length);
    const todas = (cls = '', antes, despues) => orden.map((i, k) => P(i, typeof cls === 'function' ? cls(i, k) : cls, antes ? antes(i, k) : '', despues ? despues(i, k) : '')).join('');
    const t = d.titulo ? fmt(d.titulo) : '';
    const tit = (cls = 'lv-tit', tag = 'h3') => (t ? `<${tag} class="${cls}">${t}</${tag}>` : '');
    const ilus = (e, pie) => (e ? `<figure class="lv-foto">${escena(e)}${pie ? `<figcaption>${fmt(pie)}</figcaption>` : ''}</figure>` : '');
    // Viñetas: cartuchos arriba, globos con su cola hacia quien habla, la escena con sus onomatopeyas.
    const vineta = (i, k, extra = '') => {
      const rr = o.reemplaza?.(i);
      if (rr != null) return rr;
      const v = ob(i), gente = (v.esc && typeof v.esc === 'object' && v.esc.gente) || [];
      const lado = gg => { const q = gente[gg.quien]; if (!q) return 'centro'; return q.x < 125 ? 'izq' : q.x > 195 ? 'der' : 'centro'; };
      const gl = (v.globos || []).map((gg, j) => {
        const tipo = gg.tipo || 'dice', n = offs[i] + j, ins = o.globo?.(i, j) ?? linea(gg.t, () => 0);
        const cls = `lv-g ${tipo} ${tipo === 'cartucho' || tipo === 'ono' ? '' : lado(gg)}`;
        return o.frases ? fr(n, ins, 'p', cls) : `<p class="${cls}">${ins}</p>`;
      });
      const de = re => (v.globos || []).map((gg, j) => [gg, j]).filter(([gg]) => re.test(gg.tipo || 'dice')).map(([, j]) => gl[j]).join('');
      const extraCls = [extra, o.cp?.(i)].filter(Boolean).join(' ');
      return `<figure class="lv-vin lv-p${extraCls ? ` ${extraCls}` : ''}" data-p="${i}"${o.tocaParte ? ' role="button" tabindex="0"' : ''}><span class="lv-vin-n" aria-hidden="true">${k + 1}</span>${de(/^cartucho$/)}<div class="lv-globos">${de(/^(dice|piensa|grita|susurra)$/)}</div><div class="lv-esc">${escena(v.esc)}${de(/^ono$/)}</div>${v.pie ? `<figcaption class="lv-vin-pie">${fmt(v.pie)}</figcaption>` : ''}</figure>`;
    };
    const vinetas = (cls = '') => orden.map((i, k) => vineta(i, k, cls)).join('');
    const firma = s => (s ? `<p class="lv-firma">${fmt(s)}</p>` : '');
    const chip = (s, i = '') => (s ? `<span class="lv-chip">${i ? ico(i) : ''}${fmt(s)}</span>` : '');

    const F = {
      revista: () => `<header class="lv-cab"><span class="lv-marca">${esc(f.revista || 'Órbita')}</span><span class="lv-num">${esc(f.numero || 'Edición juvenil')}</span></header>
        ${f.seccion ? `<p class="lv-kicker">${esc(f.seccion)}</p>` : ''}${tit()}${f.bajada ? `<p class="lv-bajada">${fmt(f.bajada)}</p>` : ''}${ilus(f.esc)}
        <div class="lv-cuerpo">${todas((i, k) => [k === 0 ? 'cap' : '', ob(i).cita ? 'lv-cita' : ''].join(' '))}</div>${firma(f.autor && `Por ${f.autor}`)}`,
      divulgacion: () => `<header class="lv-cab">${ico('hoja')}<span>${esc(f.seccion || 'Ciencia para todos')}</span></header>${tit()}${firma(f.autor)}
        <div class="lv-con-glos"><div class="lv-cuerpo">${todas()}</div>${glos.length ? `<aside class="lv-glos"><h4>Glosario</h4><dl>${Object.entries(f.glosario).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${fmt(v)}</dd>`).join('')}</dl></aside>` : ''}</div>`,
      receta: () => `<header class="lv-cab">${ico('plato')}<span>Receta</span></header>${tit()}<div class="lv-meta">${chip(f.tiempo, 'reloj')}${chip(f.porciones, 'persona')}</div>
        ${f.ingredientes ? `<div class="lv-ingr"><h4>Ingredientes</h4><ul>${f.ingredientes.map(x => `<li>${fmt(x)}</li>`).join('')}</ul></div>` : ''}
        <h4 class="lv-pasos-t">Preparación</h4><div class="lv-pasos">${todas('lv-paso', (i, k) => `<span class="lv-paso-n" aria-hidden="true">${k + 1}</span>`)}</div>`,
      reportaje: () => `${ilus(f.esc, f.pie)}${f.antetitulo ? `<p class="lv-kicker">${esc(f.antetitulo)}</p>` : ''}${tit()}${f.bajada ? `<p class="lv-bajada">${fmt(f.bajada)}</p>` : ''}
        <p class="lv-byline">${f.autor ? `Texto: ${esc(f.autor)}` : 'Reportaje'}${f.lugar ? ` · ${ico('pin')}${esc(f.lugar)}` : ''}</p><div class="lv-cuerpo">${todas((i, k) => (k === 0 ? 'cap' : ''))}</div>`,
      periodico: () => `<header class="lv-mancheta"><span>${esc(f.fecha || '')}</span><b>${esc(f.medio || 'El Diario Escolar')}</b><span>${esc(f.ciudad || '')}</span></header>
        ${f.seccion ? `<p class="lv-seccion">${esc(f.seccion)}</p>` : ''}${tit()}${f.bajada ? `<p class="lv-bajada">${fmt(f.bajada)}</p>` : ''}<div class="lv-columnas">${todas((i, k) => (k === 0 ? 'lv-lead' : ''))}</div>`,
      correo: () => `<div class="lv-ventana"><i></i><i></i><i></i><span>${ico('sobre')}Bandeja de entrada</span></div>
        <div class="lv-campos">${ava(f.de || 'Remitente', 'grande')}<div><p><b>${esc(f.de || '')}</b>${f.fecha ? `<span class="lv-gris">${esc(f.fecha)}</span>` : ''}</p>${f.para ? `<p class="lv-gris">Para: ${esc(f.para)}</p>` : ''}</div></div>
        <h3 class="lv-asunto">${t || esc(f.asunto || '')}</h3><div class="lv-cuerpo">${todas()}</div>${firma(f.firma)}`,
      blog: () => `<header class="lv-cab"><span class="lv-marca">${esc(f.blog || 'Mi blog')}</span></header><div class="lv-autor">${ava(f.autor || 'Autor')}<div><b>${esc(f.autor || '')}</b><span class="lv-gris">${esc(f.fecha || '')}</span></div></div>
        ${tit()}${f.etiquetas ? `<p class="lv-etiq">${f.etiquetas.map(x => `<span>#${esc(x)}</span>`).join('')}</p>` : ''}<div class="lv-cuerpo">${todas()}</div>
        <footer class="lv-pie">${ico('corazon')}${esc(f.megusta ?? 0)} ${ico('comenta')}${esc(f.comentarios ?? 0)} comentarios</footer>`,
      folleto: () => `<div class="lv-pliegos"><section class="lv-portada">${ico(f.icono || 'megafono', 'grande')}${tit()}${f.lema ? `<p class="lv-lema">${fmt(f.lema)}</p>` : ''}</section>
        ${todas('lv-panel', i => (ob(i).icono ? ico(ob(i).icono, 'panel') : ''))}${f.contacto ? `<section class="lv-contacto">${ico('pin')}<p>${fmt(f.contacto)}</p></section>` : ''}</div>`,
      entrevista: () => `<header class="lv-cab"><span class="lv-kicker">Entrevista</span></header><div class="lv-entrevistado">${ava(f.entrevistado || 'Invitado', 'grande')}<div>${tit()}<p class="lv-gris">${esc(f.entrevistado || '')}${f.cargo ? `, ${esc(f.cargo)}` : ''}</p></div></div>
        ${f.bajada ? `<p class="lv-bajada">${fmt(f.bajada)}</p>` : ''}<div class="lv-cuerpo">${todas(i => (ob(i).quien === 'P' || ob(i).p ? 'lv-preg' : ob(i).quien ? 'lv-resp' : ''),
          i => (ob(i).quien === 'P' || ob(i).p ? '<b class="lv-quien">Pregunta</b>' : ob(i).quien ? `<b class="lv-quien">${esc(ob(i).quien === 'R' ? (f.entrevistado || 'Respuesta').split(' ')[0] : ob(i).quien)}</b>` : ''))}</div>${firma(f.autor && `Entrevista de ${f.autor}`)}`,
      'comic-misterio': () => `<header class="lv-cab"><span class="lv-caso">${ico('lupa')}${esc(f.caso || 'Caso abierto')}</span>${tit()}</header><div class="lv-tira">${vinetas()}</div>${firma(f.autor)}`,
      afiche: () => `<div class="lv-cartel"><p class="lv-org">${esc(f.organiza || '')}</p>${tit('lv-tit lv-grande')}${f.lema ? `<p class="lv-lema">${fmt(f.lema)}</p>` : ''}${f.esc ? ilus(f.esc) : `<div class="lv-sello">${ico(f.icono || 'megafono')}</div>`}
        <div class="lv-puntos">${todas('lv-punto', () => ico('check'))}</div><div class="lv-meta">${chip(f.fecha, 'calendario')}${chip(f.lugar, 'pin')}</div><div class="lv-recorte" aria-hidden="true">${'<i></i>'.repeat(6)}</div></div>`,
      foro: () => `<header class="lv-cab"><span>${ico('comenta')}${esc(f.foro || 'Foro')}</span>${f.tema ? `<span class="lv-gris">› ${esc(f.tema)}</span>` : ''}</header>${tit()}
        <div class="lv-hilo">${todas('lv-post', i => `<div class="lv-post-cab">${ava(ob(i).quien || 'Anónimo')}<b>${esc(ob(i).quien || 'Anónimo')}</b>${estrellas(ob(i).estrellas)}<span class="lv-gris">${esc(ob(i).fecha || '')}</span></div>`)}</div>`,
      infografia: () => `${tit('lv-tit lv-centro')}${f.bajada ? `<p class="lv-bajada lv-centro">${fmt(f.bajada)}</p>` : ''}<div class="lv-tiles">${todas((i, k) => `lv-tile t-${'abcde'[k % 5]}`,
        i => `${ob(i).icono ? ico(ob(i).icono, 'tile') : ''}${ob(i).cifra ? `<b class="lv-cifra">${fmt(ob(i).cifra)}</b>` : ''}`, i => (ob(i).barra != null ? `<span class="lv-barra" style="--w:${Math.max(0, Math.min(100, ob(i).barra))}%" aria-hidden="true"></span>` : ''))}</div>${f.fuente ? `<p class="lv-fuente">Fuente: ${fmt(f.fuente)}</p>` : ''}`,
      comic: () => `<header class="lv-cab"><span class="lv-serie">${esc(f.serie || 'Historieta')}</span>${tit()}</header><div class="lv-tira">${vinetas()}</div>${firma(f.autor)}`,
      web: () => `<div class="lv-nav"><i></i><i></i><i></i><span class="lv-url">${ico('mundo')}${esc(f.url || 'www.ejemplo.co')}</span></div>
        <header class="lv-sitio"><b>${esc(f.sitio || 'Sitio')}</b>${f.nav ? `<nav>${f.nav.map(x => `<span>${esc(x)}</span>`).join('')}</nav>` : ''}</header>${tit()}
        <div class="lv-web">${todas(i => `lv-w-${ob(i).tipo || 'texto'}`, i => (ob(i).tipo === 'video' ? `<span class="lv-video" aria-hidden="true">${ico('play')}</span>` : ob(i).tipo === 'comentario' ? ava(ob(i).quien || 'Visitante') + `<b class="lv-quien">${esc(ob(i).quien || 'Visitante')}</b>` : ''))}</div>`,
      cuento: () => `<div class="lv-pagina">${f.capitulo ? `<p class="lv-capitulo">${esc(f.capitulo)}</p>` : ''}${tit()}${f.autor ? `<p class="lv-autor-c">${esc(f.autor)}</p>` : ''}${ilus(f.esc)}<div class="lv-cuerpo">${todas((i, k) => (k === 0 ? 'cap' : ''))}</div><p class="lv-folio" aria-hidden="true">— 7 —</p></div>`,
      fabula: () => `<div class="lv-libro">${ilus(f.esc)}${tit()}${f.autor ? `<p class="lv-autor-c">${esc(f.autor)}</p>` : ''}<div class="lv-cuerpo">${todas(i => (ob(i).moraleja ? 'lv-moraleja' : ''), i => (ob(i).moraleja ? '<b class="lv-quien">Moraleja</b>' : ''))}</div></div>`,
      poema: () => (f.tipo === 'cancion'
        ? `<div class="lv-disco"><span class="lv-caratula">${ico('musica', 'grande')}</span><div>${tit()}<p class="lv-gris">${esc(f.autor || '')}${f.album ? ` · ${esc(f.album)}` : ''}</p><span class="lv-pista" aria-hidden="true"><i></i></span></div></div>`
        : `${tit('lv-tit lv-centro')}`) + `<div class="lv-estrofas">${todas(i => (ob(i).coro ? 'lv-coro' : ''), i => (ob(i).coro ? '<b class="lv-quien">Coro</b>' : ''))}</div>${f.tipo !== 'cancion' ? firma(f.autor) : ''}`,
      columna: () => `<header class="lv-cab"><span class="lv-kicker">${esc(f.seccion || 'Opinión')}</span></header><div class="lv-columnista">${ava(f.autor || 'Columnista', 'grande')}<div><b>${esc(f.autor || '')}</b><span class="lv-gris">${esc(f.cargo || '')}</span></div></div>${tit()}
        <div class="lv-cuerpo">${todas(i => (ob(i).cita ? 'lv-cita' : ''))}</div>`,
      debate: () => {
        const lados = f.lados || ['A favor', 'En contra'];
        return `<header class="lv-cab lv-centro"><span class="lv-kicker">Debate</span>${f.pregunta ? `<h3 class="lv-tit">${fmt(f.pregunta)}</h3>` : tit()}<div class="lv-bandos"><span class="b-a">${esc(lados[0])}</span><b>vs</b><span class="b-b">${esc(lados[1])}</span></div></header>
          <div class="lv-turnos">${todas(i => `lv-turno l-${ob(i).lado || 'm'}`, i => `<b class="lv-quien">${esc(ob(i).quien || (ob(i).lado === 'a' ? lados[0] : ob(i).lado === 'b' ? lados[1] : 'Moderación'))}</b>`)}</div>`;
      },
      discurso: () => `<header class="lv-atril"><svg viewBox="0 0 120 70" class="lv-podio" aria-hidden="true">${pa('M30 70 L38 30 H82 L90 70 Z', 's-p')}${r(34, 24, 52, 8, 's-a', 2)}${pa('M60 24 V8', 's-linea')}${c(60, 6, 4, 's-l')}${pa('M44 46 h32', 's-linea')}</svg>
        <div>${tit()}<p class="lv-gris">${esc(f.orador || '')}${f.ocasion ? ` · ${esc(f.ocasion)}` : ''}${f.lugar ? ` · ${esc(f.lugar)}` : ''}</p></div></header><div class="lv-cuerpo">${todas(i => (ob(i).acot ? 'lv-acot' : ''))}</div>`,
      chat: () => `<div class="lv-movil"><div class="lv-estado" aria-hidden="true"><span>9:41</span><span>●●● ▮</span></div><header class="lv-grupo">${ava(f.grupo || 'Grupo')}<div><b>${esc(f.grupo || t || 'Chat')}</b><span>${esc(f.miembros || '')}</span></div></header>
        <div class="lv-msjs">${f.fecha ? `<p class="lv-dia">${esc(f.fecha)}</p>` : ''}${todas(i => `lv-msj ${ob(i).quien && ob(i).quien === f.yo ? 'yo' : `t-${tono(ob(i).quien || '')}`}`,
          i => (ob(i).quien && ob(i).quien !== f.yo ? `<b class="lv-quien">${esc(ob(i).quien)}</b>` : ''), i => (ob(i).hora ? `<small class="lv-hora">${esc(ob(i).hora)}</small>` : ''))}</div></div>`,
      leyenda: () => `<div class="lv-pergamino">${f.region ? `<p class="lv-region">${esc(f.region)}</p>` : ''}${tit()}<span class="lv-orla" aria-hidden="true"></span>${ilus(f.esc)}<div class="lv-cuerpo">${todas((i, k) => (k === 0 ? 'cap' : ''))}</div><span class="lv-orla" aria-hidden="true"></span></div>`,
      dialogo: () => `<header class="lv-cab"><span class="lv-kicker">Diálogo</span>${tit()}${f.personajes ? `<p class="lv-reparto">${f.personajes.map(x => `<span>${esc(x)}</span>`).join('')}</p>` : ''}${f.lugar ? `<p class="lv-acot">${fmt(f.lugar)}</p>` : ''}</header>
        <div class="lv-guion">${todas(i => (ob(i).acot ? 'lv-acot' : 'lv-parla'), i => (ob(i).quien ? `<b class="lv-quien">${esc(ob(i).quien)}</b>` : ''))}</div>`,
      podcast: () => `<div class="lv-player"><span class="lv-caratula">${ico('micro', 'grande')}</span><div><p class="lv-gris">${esc(f.programa || 'Podcast')}${f.episodio ? ` · ${esc(f.episodio)}` : ''}</p>${tit()}
        <span class="lv-onda" aria-hidden="true">${Array.from({ length: 36 }, (_, k) => `<i style="--h:${20 + ((k * 37) % 70)}%"></i>`).join('')}</span><span class="lv-gris">${ico('play')}${esc(f.duracion || '')}</span></div></div>
        <p class="lv-kicker">Transcripción</p><div class="lv-trans">${todas('lv-linea', i => `${ob(i).min ? `<small class="lv-min">${esc(ob(i).min)}</small>` : ''}${ob(i).quien ? `<b class="lv-quien">${esc(ob(i).quien)}</b>` : ''}`)}</div>`,
      resenas: () => {
        const tx = f.textos || [{}, {}];
        return `${tit('lv-tit lv-centro')}<div class="lv-dos">${[0, 1].map(l => `<section class="lv-resena r-${l}"><header>${ava(tx[l]?.autor || `Reseña ${l + 1}`)}<div><b>${fmt(tx[l]?.titulo || `Reseña ${l + 1}`)}</b><span class="lv-gris">${esc(tx[l]?.autor || '')}${tx[l]?.medio ? ` · ${esc(tx[l].medio)}` : ''}</span>${estrellas(tx[l]?.estrellas)}</div></header>
          ${orden.filter(i => (ob(i).lado || 0) === l).map(i => P(i)).join('')}</section>`).join('')}</div>`;
      },
      'carta-editor': () => {
        const tx = f.textos || [{}, {}];
        return `<header class="lv-mancheta chica"><b>${esc(f.medio || 'El Diario Escolar')}</b><span>Cartas de los lectores</span></header>${tit()}<div class="lv-cartas">${[0, 1].map(l => `<section class="lv-carta c-${l}"><p class="lv-kicker">${l ? 'Responde la redacción' : 'Carta'}</p>${tx[l]?.titulo ? `<h4 class="lv-sub">${fmt(tx[l].titulo)}</h4>` : ''}
          ${orden.filter(i => (ob(i).lado || 0) === l).map(i => P(i)).join('')}${firma(tx[l]?.firma)}</section>`).join('')}</div>`;
      },
    };
    return `<article class="lv-doc lv-f-${forma}${o.clase ? ` ${o.clase}` : ''}" data-forma="${forma}" aria-label="${esc(NOMBRES[forma])}${d.titulo ? `: ${esc(crudo(d.titulo))}` : ''}">${F[forma]()}</article>`;
  }

  // ── piezas comunes de los juegos ──────────────────────────────────────────────────────────────────────────────────────
  const caja = (host, cls) => { const b = document.createElement('div'); b.className = `lv ${cls}`; host.appendChild(b); return b; };
  const zoom = () => (typeof zk === 'function' ? zk() : 1);
  const quieto = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fichaH = (i, html, cls = '') => `<button type="button" class="lv-ficha${cls ? ` ${cls}` : ''}" data-ficha="${i}">${html}</button>`;
  const metaH = (m, inner, cls = '', label = '') => `<span class="lv-meta-h${cls ? ` ${cls}` : ''}" data-meta="${m}" role="button" tabindex="0"${label ? ` aria-label="${esc(label)}"` : ''}>${inner}</span>`;
  // Arrastrar fichas (data-ficha) a metas (data-meta). El toque lo maneja cada juego con click.
  function arrastre(b, soltar) {
    let d = null, recien = false;
    const bajo = e => { const el = document.elementFromPoint(e.clientX, e.clientY); const tt = el?.closest('[data-meta]'); return tt && b.contains(tt) ? tt : null; };
    const down = e => { const fi = e.target.closest('[data-ficha]'); if (!fi || b.dataset.lock || (e.button != null && e.button > 0)) return; d = { fi, id: e.pointerId, x: e.clientX, y: e.clientY, mov: false, g: null }; };
    const move = e => {
      if (!d || e.pointerId !== d.id) return;
      if (!d.mov && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) {
        // Una asa arrastra toda su parte; el fantasma es una copia sin marcas.
        const base = d.fi.classList.contains('lv-asa') ? d.fi.closest('[data-meta]') || d.fi : d.fi;
        d.mov = true; d.g = base.cloneNode(true); d.g.classList.add('lv-fantasma'); d.g.querySelectorAll('[data-ficha],[data-meta]').forEach(x => { x.removeAttribute('data-ficha'); x.removeAttribute('data-meta'); }); d.g.removeAttribute('data-ficha'); d.g.removeAttribute('data-meta');
        d.g.style.width = `${Math.min(base.getBoundingClientRect().width / zoom(), 300)}px`;
        (b.closest('.lv-raiz') || document.body).appendChild(d.g); d.fi.classList.add('lv-alzada');
        try { d.fi.setPointerCapture(d.id); } catch (_) { /* sin captura también sirve */ }
      }
      if (!d.mov) return;
      e.preventDefault();
      d.g.style.left = `${e.clientX / (typeof zk === 'function' ? zk() : 1)}px`; d.g.style.top = `${e.clientY / (typeof zk === 'function' ? zk() : 1)}px`;
      const tt = bajo(e);
      b.querySelectorAll('.lv-sobre').forEach(x => x !== tt && x.classList.remove('lv-sobre'));
      if (tt && tt !== d.fi) tt.classList.add('lv-sobre');
    };
    const up = e => {
      if (!d || e.pointerId !== d.id) return;
      const was = d; d = null;
      was.g?.remove(); was.fi.classList.remove('lv-alzada'); b.querySelectorAll('.lv-sobre').forEach(x => x.classList.remove('lv-sobre'));
      if (!was.mov) return;
      const tt = bajo(e);
      recien = true; setTimeout(() => { recien = false; }, 60);
      if (tt) soltar(+was.fi.dataset.ficha, +tt.dataset.meta, tt);
    };
    const key = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"]:not(button)')) { e.preventDefault(); e.target.click(); } };
    b.addEventListener('pointerdown', down); b.addEventListener('pointermove', move); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('keydown', key);
    return { recien: () => recien, quita() { b.removeEventListener('pointerdown', down); b.removeEventListener('pointermove', move); b.removeEventListener('pointerup', up); b.removeEventListener('pointercancel', up); b.removeEventListener('keydown', key); } };
  }
  const enunciado = (cls, html) => (html ? `<div class="lv-tarjeta ${cls}">${html}</div>` : '');

  // Motor de fichas y metas. slots: una ficha por meta (fill[m] = ficha); cajas: muchas fichas por meta (en[ficha] = meta).
  // cfg = { tipo, fichas: [html], metas: n, auto?, pinta(st, h) → HTML, estado(st) → state, sol: state de la solución → st }
  function motor(host, cls, cfg, api) {
    const b = caja(host, cls), n = cfg.fichas.length;
    const st = cfg.tipo === 'slots' ? { fill: Array(cfg.metas).fill(-1) } : { en: Array(n).fill(-1) };
    let sel = null, locked = false, sol = null;
    const puesta = i => (cfg.tipo === 'slots' ? st.fill.indexOf(i) : st.en[i]);
    const put = (i, m) => {
      if (cfg.tipo === 'slots') { const ya = st.fill.indexOf(i); if (ya >= 0) st.fill[ya] = -1; st.fill[m] = i; } else st.en[i] = m;
    };
    const quitar = i => { if (cfg.tipo === 'slots') { const ya = st.fill.indexOf(i); if (ya >= 0) st.fill[ya] = -1; } else st.en[i] = -1; };
    const h = {
      ficha: (i, extra = '') => fichaH(i, cfg.fichas[i], [sel === i ? 'sel' : '', extra].filter(Boolean).join(' ')),
      banco: () => `<div class="lv-banco" aria-label="Fichas">${Array.from({ length: n }, (_, k) => (cfg.orden ? cfg.orden[k] : k)).filter(i => puesta(i) < 0).map(i => h.ficha(i)).join('') || '<span class="lv-vacio">Todas las fichas están puestas.</span>'}</div>`,
      meta: (m, vacio = '', extra = '', label = '') => {
        const dentro = cfg.tipo === 'slots' ? (st.fill[m] >= 0 ? h.ficha(st.fill[m], 'puesta') : vacio) : st.en.map((mm, i) => (mm === m ? h.ficha(i, 'puesta') : '')).join('') || vacio;
        const marca = locked && sol ? (cfg.tipo === 'slots' ? (st.fill[m] === sol.fill[m] ? ' bien' : ' mal') : '') : '';
        return metaH(m, dentro, `${cfg.tipo === 'slots' && st.fill[m] >= 0 ? 'llena' : ''}${marca} ${extra}`.trim(), label);
      },
      st, locked: () => locked,
    };
    const render = () => { b.innerHTML = cfg.pinta(st, h); if (locked) b.dataset.lock = '1'; };
    const listo = () => (cfg.listo ? cfg.listo(st) : cfg.tipo === 'slots' ? st.fill.every(x => x >= 0) : st.en.every(x => x >= 0));
    const cambio = () => { api.sfx?.tap?.(); render(); api.ready(listo()); };
    const dr = arrastre(b, (i, m) => { if (locked) return; put(i, m); sel = null; cambio(); });
    b.addEventListener('click', e => {
      if (locked || dr.recien()) return;
      const fi = e.target.closest('[data-ficha]'), me = e.target.closest('[data-meta]');
      if (fi) {
        const i = +fi.dataset.ficha;
        if (puesta(i) >= 0 && !(sel != null && me)) { quitar(i); sel = null; } else if (cfg.auto && cfg.tipo === 'slots' && st.fill.indexOf(-1) >= 0) { put(i, st.fill.indexOf(-1)); sel = null; } else sel = sel === i ? null : i;
        cambio(); return;
      }
      if (me) { const m = +me.dataset.meta; if (sel != null) { put(sel, m); sel = null; } else if (cfg.tipo === 'slots' && st.fill[m] >= 0) quitar(st.fill[m]); cambio(); }
    });
    render();
    return {
      loaded: Promise.resolve(),
      getState: () => cfg.estado(st),
      lock() { locked = true; sol = cfg.sol(); Object.assign(st, JSON.parse(JSON.stringify(sol))); render(); },
      destroy() { dr.quita(); b.remove(); },
      peek: () => ({ st, solve: cfg.sol() }),
    };
  }

  // ── lc-ritmo ──────────────────────────────────────────────────────────────────────────────────────────────────────────
  const PPM = { min: 120, max: 400, paso: 20 };
  const ajusta = v => Math.max(PPM.min, Math.min(PPM.max, Math.round((+v || 200) / PPM.paso) * PPM.paso));
  const eleccion = (p, extra) => ({
    errores: [{ si: (s, pp) => s?.pick != null && s.pick !== pp.answer, dice: (s, pp) => pp.porque?.[s?.pick] || extra, ej: pp => ({ pick: (pp.answer + 1) % pp.opciones.length, ppm: 200 }) }],
  });
  const ritmo = {
    ...eleccion(null, 'Esa respuesta no se apoya en lo que dice el texto. Prueba a leer más despacio y fíjate en la idea que se repite.'),
    grade: (s, p) => ({ ok: s?.pick === p.answer, solution: String(p.opciones[p.answer]) }),
    solve: p => ({ pick: p.answer, ppm: ajusta(p.ppm || 200) }),
    ajusta, PPM,
    create(host, p, api) {
      const us = unidades(p.doc), pal = us.map(u => Math.max(1, cuentaPal(u.t))), total = pal.reduce((a, x) => a + x, 0);
      const st = { pick: null, ppm: ajusta(p.ppm || (typeof S !== 'undefined' && S.ritmo) || 200) };
      let fase = 'listo', k = -1, tm = null, locked = false;
      const b = caja(host, 'lv-ritmo');
      b.innerHTML = `<div class="lv-mando" role="group" aria-label="Lectura guiada">
          <button type="button" class="lv-btn atras" aria-label="Frase anterior">${ico('play', 'giro')}</button>
          <button type="button" class="lv-btn principal juega" aria-label="Empezar">${ico('play')}<span>Empezar</span></button>
          <label class="lv-vel"><span>Velocidad <b class="lv-ppm">${st.ppm}</b> palabras por minuto</span><input type="range" min="${PPM.min}" max="${PPM.max}" step="${PPM.paso}" value="${st.ppm}" aria-label="Palabras por minuto"></label>
        </div><div class="lv-avance" aria-hidden="true"><i></i></div><div class="lv-texto">${doc(p.doc, { frases: true })}</div>
        <div class="lv-fin" hidden><p class="lv-dato" role="status"></p><p class="lv-q"></p><div class="lv-opts" role="radiogroup"></div><button type="button" class="lv-otra">Leer otra vez</button></div>`;
      const $ = s => b.querySelector(s), frs = [...b.querySelectorAll('.lv-texto .lv-fr')];
      const pinta = () => {
        frs.forEach((el, i) => { el.classList.toggle('ahora', i === k); el.classList.toggle('leida', k >= 0 && i < k); el.classList.toggle('falta', k >= 0 && i > k); });
        const jb = $('.juega');
        jb.innerHTML = fase === 'lee' ? `<svg viewBox="0 0 24 24" class="lv-ico" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg><span>Pausa</span>` : `${ico('play')}<span>${fase === 'listo' ? 'Empezar' : 'Seguir'}</span>`;
        jb.setAttribute('aria-label', fase === 'lee' ? 'Pausa' : 'Seguir leyendo');
        $('.lv-avance i').style.width = `${Math.round(100 * pal.slice(0, Math.max(0, k + (fase === 'fin' ? 1 : 0))).reduce((a, x) => a + x, 0) / total)}%`;
        if (k >= 0 && frs[k] && fase === 'lee') frs[k].scrollIntoView?.({ block: 'nearest', behavior: quieto() ? 'auto' : 'smooth' });
      };
      const opciones = () => {
        $('.lv-opts').innerHTML = p.opciones.map((o, i) => {
          const cc = locked ? (i === p.answer ? ' bien' : i === st.pick ? ' mal' : '') : i === st.pick ? ' sel' : '';
          return `<button type="button" class="lv-opt${cc}" role="radio" aria-checked="${i === st.pick}" data-i="${i}">${fmt(o)}</button>`;
        }).join('');
      };
      const termina = () => {
        clearTimeout(tm); fase = 'fin'; k = us.length;
        b.classList.add('plegado'); $('.lv-fin').hidden = false;
        $('.lv-dato').textContent = `Leíste ${total} palabras a ${st.ppm} palabras por minuto. Ahora, sin mirar:`;
        $('.lv-q').innerHTML = fmt(p.q); opciones(); pinta();
        if (typeof S !== 'undefined' && S) { S.ritmo = st.ppm; if (typeof save === 'function') try { save(); } catch (_) { /* guardar no es esencial */ } }
      };
      const paso = () => {
        clearTimeout(tm);
        if (fase !== 'lee') return;
        if (k >= us.length) { termina(); return; }
        pinta();
        tm = setTimeout(() => { k++; paso(); }, Math.max(600, (pal[k] / st.ppm) * 60000));
      };
      b.addEventListener('click', e => {
        if (locked) return;
        if (e.target.closest('.juega')) { if (fase === 'lee') { fase = 'pausa'; clearTimeout(tm); pinta(); } else if (fase !== 'fin') { if (k < 0) k = 0; fase = 'lee'; paso(); } api.sfx?.tap?.(); return; }
        if (e.target.closest('.atras')) { if (fase === 'fin') return; k = Math.max(0, k - 1); if (fase === 'lee') paso(); else { fase = fase === 'listo' ? 'pausa' : fase; pinta(); } return; }
        if (e.target.closest('.lv-otra')) { b.classList.remove('plegado'); $('.lv-fin').hidden = true; fase = 'pausa'; k = 0; pinta(); return; }
        const o = e.target.closest('.lv-opt');
        if (o) { st.pick = +o.dataset.i; api.sfx?.tap?.(); opciones(); api.ready(true); }
      });
      $('input[type=range]').addEventListener('input', e => { st.ppm = ajusta(e.target.value); $('.lv-ppm').textContent = st.ppm; if (fase === 'lee') paso(); });
      pinta();
      return {
        loaded: Promise.resolve(),
        getState: () => ({ ...st }),
        lock() { locked = true; clearTimeout(tm); if (fase !== 'fin') termina(); opciones(); $('.lv-otra').hidden = true; b.dataset.lock = '1'; },
        destroy() { clearTimeout(tm); b.remove(); },
        peek: () => ({ fase, k, unidades: us.length, st, solve: p.answer, termina }),
      };
    },
  };

  // ── elegir con una ficha que se suelta en un solo hueco (lc-lupa, lc-vineta globo y falta) ──────────────────────────────
  const unaFicha = (cls, fichas, pinta, p, api, host) => motor(host, cls, {
    tipo: 'slots', metas: 1, auto: true, fichas, orden: mezcla(fichas.length, semilla(JSON.stringify(p).slice(0, 400))),
    pinta, estado: s => ({ pick: s.fill[0] >= 0 ? s.fill[0] : null }), sol: () => ({ fill: [p.answer] }),
  }, api);

  // ── lc-vineta ─────────────────────────────────────────────────────────────────────────────────────────────────────────
  const reordenar = {
    errores: [
      { si: (s, p) => Array.isArray(s?.orden) && s.orden[0] !== 0, dice: () => 'El texto no arranca así: busca la parte que presenta la situación sin depender de nada anterior.', ej: p => ({ orden: (p.doc?.partes || []).map((_, i) => i).reverse() }) },
      { si: (s, p) => Array.isArray(s?.orden) && s.orden[0] === 0 && s.orden.filter((x, i) => x !== i).length === 2, dice: () => 'Casi: dos partes están cambiadas. Busca las palabras que exigen algo antes (luego, por eso, al final, ella).', ej: p => { const n = (p.doc?.partes || []).length, o = Array.from({ length: n }, (_, i) => i); if (n > 2) [o[n - 1], o[n - 2]] = [o[n - 2], o[n - 1]]; return { orden: o }; } },
      { si: (s, p) => Array.isArray(s?.orden) && !s.orden.every((x, i) => x === i), dice: () => 'El orden todavía no cuenta la historia completa: sigue el tiempo y las causas de una parte a la siguiente.', ej: p => ({ orden: (p.doc?.partes || []).map((_, i) => i).reverse() }) },
    ],
    grade: (s, p) => ({ ok: Array.isArray(s?.orden) && s.orden.length === (p.doc?.partes || []).length && s.orden.every((x, i) => x === i), solution: partes(p.doc).map((tt, i) => `${i + 1}. ${tt.length > 60 ? `${tt.slice(0, 57)}…` : tt}`).join(' ') }),
    solve: p => ({ orden: (p.doc?.partes || []).map((_, i) => i) }),
    create(host, p, api, cls = 'lv-ordena', titulo = 'Toca dos partes para cambiarlas de lugar, o arrastra una sobre otra.') {
      const n = (p.doc?.partes || []).length, fijas = p.fija || [];
      let orden = desorden(n, semilla(partes(p.doc).join('|')), fijas), sel = null, locked = false;
      const b = caja(host, cls);
      const render = () => {
        b.innerHTML = `<p class="lv-ayuda">${titulo}</p>${doc(p.doc, {
          orden, clase: 'lv-movible',
          cp: i => [fijas.includes(i) ? 'fija' : '', sel === i ? 'sel' : '', locked ? 'bien' : ''].filter(Boolean).join(' '),
        }).replace(/(<(?:div|figure) class="(?:lv-p|lv-vin lv-p)[^"]*" data-p="(\d+)")([^>]*>)/g, (m, a, i, z) => (fijas.includes(+i) || locked ? m
          : `${a} data-meta="${i}" role="button" tabindex="0" aria-label="Parte en el lugar ${orden.indexOf(+i) + 1}"${z}<span class="lv-asa" data-ficha="${i}" aria-hidden="true"><svg viewBox="0 0 24 24" class="lv-ico"><path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/></svg></span>`))}`;
        if (locked) b.dataset.lock = '1';
      };
      const cambia = (a, z) => { if (a === z || fijas.includes(a) || fijas.includes(z)) return; const ia = orden.indexOf(a), iz = orden.indexOf(z); [orden[ia], orden[iz]] = [orden[iz], orden[ia]]; api.sfx?.tap?.(); render(); api.ready(true); };
      const dr = arrastre(b, (a, z) => { if (!locked) { sel = null; cambia(a, z); } });
      b.addEventListener('click', e => {
        if (locked || dr.recien()) return;
        const el = e.target.closest('[data-meta]'); if (!el) return;
        const i = +el.dataset.meta;
        if (sel == null) { sel = i; render(); } else { const a = sel; sel = null; if (a === i) render(); else cambia(a, i); }
      });
      render(); api.ready(true);
      return {
        loaded: Promise.resolve(),
        getState: () => ({ orden: [...orden] }),
        lock() { locked = true; orden = orden.map((_, i) => i); render(); },
        destroy() { dr.quita(); b.remove(); },
        peek: () => ({ orden, solve: orden.map((_, i) => i) }),
      };
    },
  };
  const vinetaJ = {
    errores: [
      { si: (s, p) => p.modo === 'orden' && reordenar.errores.some(e => e.si(s, p)), dice: (s, p) => reordenar.errores.find(e => e.si(s, p)).dice(), ej: p => ({ orden: (p.doc?.partes || []).map((_, i) => i).reverse() }) },
      { si: (s, p) => p.modo === 'falta' && s?.pick != null && s.pick !== p.answer, dice: () => 'Esa viñeta no une lo que pasa antes con lo que pasa después: mira qué cambia entre las dos de los lados.', ej: p => ({ pick: ((p.answer ?? 0) + 1) % (p.opciones?.length || 2) }) },
      { si: (s, p) => p.modo !== 'orden' && p.modo !== 'falta' && s?.pick != null && s.pick !== p.answer, dice: () => 'Ese globo no encaja: mira la cara del personaje y lo que se responde en la viñeta siguiente.', ej: p => ({ pick: ((p.answer ?? 0) + 1) % (p.opciones?.length || 2) }) },
    ],
    grade: (s, p) => (p.modo === 'orden' ? reordenar.grade(s, p) : { ok: s?.pick === p.answer, solution: p.modo === 'falta' ? texto(p.opciones[p.answer]) : crudo(p.opciones[p.answer]) }),
    solve: p => (p.modo === 'orden' ? reordenar.solve(p) : { pick: p.answer }),
    create(host, p, api) {
      if (p.modo === 'orden') return reordenar.create(host, p, api, 'lv-vineta orden', 'Las viñetas se revolvieron. Toca dos para cambiarlas de lugar, o arrastra una sobre otra.');
      if (p.modo === 'falta') {
        const mini = v => `<span class="lv-mini">${doc({ forma: p.doc.forma, partes: [v] }, { clase: 'mini' }).replace(/<span class="lv-vin-n"[^>]*>\d+<\/span>/, '')}</span>`;
        return unaFicha('lv-vineta falta', p.opciones.map(mini), (st, h) => `<p class="lv-ayuda">Falta una viñeta. Arrastra (o toca) la que completa la historia.</p>${doc(p.doc, {
          reemplaza: i => (i === p.vineta ? `<figure class="lv-vin lv-hueco-vin">${h.meta(0, '<span class="lv-q-grande" aria-hidden="true">?</span><span>Suelta aquí la viñeta</span>', '', 'Viñeta que falta')}</figure>` : null),
        })}${h.locked() ? '' : h.banco()}`, p, api, host);
      }
      return unaFicha('lv-vineta globo', p.opciones.map(fmt), (st, h) => `<p class="lv-ayuda">Un globo quedó vacío. Arrastra (o toca) lo que dice el personaje.</p>${doc(p.doc, {
        globo: (i, j) => (i === p.vineta && j === p.globo ? h.meta(0, '<span class="lv-vacio">…</span>', 'en-globo', 'Globo vacío') : null),
      })}${h.locked() ? '' : h.banco()}`, p, api, host);
    },
  };

  // ── marcar unidades del texto (lc-evidencia, lc-tijera, lc-detective) ─────────────────────────────────────────────────
  function marcador(host, cls, p, api, o) {
    const b = caja(host, cls), porParte = p.unidad === 'parte';
    const st = { marcas: [], pick: null }; let locked = false;
    const buenas = ref(p.doc, p[o.campo], p.unidad);
    const render = () => {
      const clase = n => { const m = st.marcas.includes(n); if (!locked) return m ? o.on : ''; return [m ? o.on : '', buenas.includes(n) ? 'bien' : m ? 'mal' : ''].filter(Boolean).join(' '); };
      b.innerHTML = `${o.arriba ? o.arriba(st, locked) : ''}<div class="lv-texto">${doc(p.doc, porParte ? { tocaParte: !locked, cp: clase } : { frases: true, toca: !locked, fr: clase })}</div>${o.abajo ? o.abajo(st, locked) : ''}`;
      if (locked) b.dataset.lock = '1';
    };
    b.addEventListener('click', e => {
      if (locked) return;
      const opt = e.target.closest('.lv-opt');
      if (opt) { st.pick = +opt.dataset.i; api.sfx?.tap?.(); render(); api.ready(o.listo(st)); return; }
      const el = e.target.closest(porParte ? '[data-p]' : '[data-f]');
      if (!el || !b.querySelector('.lv-texto').contains(el)) return;
      const n = +(porParte ? el.dataset.p : el.dataset.f);
      st.marcas = st.marcas.includes(n) ? st.marcas.filter(x => x !== n) : [...st.marcas, n].sort((a, c2) => a - c2);
      api.sfx?.tap?.(); render(); api.ready(o.listo(st));
    });
    b.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"]:not(button)')) { e.preventDefault(); e.target.click(); } });
    render();
    return {
      loaded: Promise.resolve(),
      getState: () => o.estado(st),
      lock() { locked = true; render(); },
      destroy() { b.remove(); },
      peek: () => ({ st, solve: buenas }),
    };
  }
  const textoRef = (p, campo) => { const us = lista(p.doc, p.unidad), i = ref(p.doc, p[campo], p.unidad)[0]; return i == null ? '' : us[i].t; };
  const evidencia = {
    errores: [
      { si: (s, p) => (s?.marcas || []).some(n => !ref(p.doc, p.prueban, p.unidad).includes(n)), dice: () => 'Marcaste algo que habla del tema pero no prueba la afirmación: pregúntate si, sin esa frase, la afirmación perdería apoyo.', ej: p => { const b = ref(p.doc, p.prueban, p.unidad), n = lista(p.doc, p.unidad).length; return { marcas: ordenado([...b, Array.from({ length: n }, (_, i) => i).find(i => !b.includes(i))]) }; } },
      { si: (s, p) => ref(p.doc, p.prueban, p.unidad).some(n => !(s?.marcas || []).includes(n)), dice: () => 'Falta al menos una frase que también la prueba: revisa todo el texto, no solo el primer párrafo.', ej: p => ({ marcas: ref(p.doc, p.prueban, p.unidad).slice(1) }) },
    ],
    grade: (s, p) => ({ ok: igualSet(ordenado(s?.marcas), ref(p.doc, p.prueban, p.unidad)), solution: ref(p.doc, p.prueban, p.unidad).map(i => `«${lista(p.doc, p.unidad)[i].t}»`).join(' ') }),
    solve: p => ({ marcas: ref(p.doc, p.prueban, p.unidad) }),
    create: (host, p, api) => marcador(host, 'lv-evidencia', p, api, {
      campo: 'prueban', on: 'marca', listo: st => st.marcas.length > 0, estado: st => ({ marcas: [...st.marcas] }),
      arriba: () => enunciado('lv-afirma', `<span class="lv-kicker">Afirmación</span><p>${fmt(p.afirmacion)}</p><small>Toca las frases del texto que la prueban: todas y solo esas.</small>`),
    }),
  };
  const tijera = {
    errores: [
      { si: (s, p) => (s?.tachadas || []).some(n => !ref(p.doc, p.sobran, p.unidad).includes(n)), dice: () => 'Cortaste una idea que el resumen necesita: sin ella, ¿se entiende todavía de qué trata el texto?', ej: p => { const b = ref(p.doc, p.sobran, p.unidad), n = lista(p.doc, p.unidad).length; return { tachadas: ordenado([...b, Array.from({ length: n }, (_, i) => i).find(i => !b.includes(i))]) }; } },
      { si: (s, p) => ref(p.doc, p.sobran, p.unidad).some(n => !(s?.tachadas || []).includes(n)), dice: () => 'Todavía sobra algo: los ejemplos, las repeticiones y los detalles no van en un resumen.', ej: p => ({ tachadas: ref(p.doc, p.sobran, p.unidad).slice(1) }) },
    ],
    grade: (s, p) => ({ ok: igualSet(ordenado(s?.tachadas), ref(p.doc, p.sobran, p.unidad)), solution: lista(p.doc, p.unidad).filter((_, i) => !ref(p.doc, p.sobran, p.unidad).includes(i)).map(u => u.t).join(' ') }),
    solve: p => ({ tachadas: ref(p.doc, p.sobran, p.unidad) }),
    create: (host, p, api) => marcador(host, 'lv-tijera', p, api, {
      campo: 'sobran', on: 'tacha', listo: st => st.marcas.length > 0, estado: st => ({ tachadas: [...st.marcas] }),
      arriba: () => enunciado('lv-afirma', `${ico('tijera', 'grande')}<p>Toca lo que sobra para que quede el resumen: ejemplos, repeticiones y detalles.</p>`),
      abajo: st => { const us = lista(p.doc, p.unidad), q = us.filter((_, i) => !st.marcas.includes(i)); return `<p class="lv-contador" aria-live="polite">Queda un resumen de ${cuentaPal(q.map(u => u.t).join(' '))} palabras (de ${cuentaPal(us.map(u => u.t).join(' '))}).</p>`; },
    }),
  };
  const opcionesH = (ops, pick, locked, answer) => `<div class="lv-opts" role="radiogroup">${ops.map((o, i) => `<button type="button" class="lv-opt${locked ? (i === answer ? ' bien' : i === pick ? ' mal' : '') : i === pick ? ' sel' : ''}" role="radio" aria-checked="${i === pick}" data-i="${i}">${fmt(o)}</button>`).join('')}</div>`;
  const detective = {
    errores: [
      { si: (s, p) => s?.pick != null && s.pick !== p.answer, dice: (s, p) => p.porque?.[s.pick] || 'Esa conclusión va más allá de las pistas: elige la que se sigue de lo que marcaste, sin inventar nada.', ej: p => ({ marcas: ref(p.doc, p.pistas, p.unidad), pick: (p.answer + 1) % p.conclusiones.length }) },
      { si: (s, p) => ref(p.doc, p.pistas, p.unidad).some(n => !(s?.marcas || []).includes(n)), dice: () => 'Falta marcar al menos una pista que sostiene la conclusión: un detective anota todas las que usa.', ej: p => ({ marcas: ref(p.doc, p.pistas, p.unidad).slice(1), pick: p.answer }) },
      { si: (s, p) => (s?.marcas || []).length > ref(p.doc, p.pistas, p.unidad).length + (p.holgura ?? 1), dice: () => 'Marcaste frases que no son pistas de nada: quédate con las que de verdad llevan a la conclusión.', ej: p => ({ marcas: lista(p.doc, p.unidad).map((_, i) => i), pick: p.answer }) },
    ],
    grade: (s, p) => { const b = ref(p.doc, p.pistas, p.unidad), m = ordenado(s?.marcas); return { ok: s?.pick === p.answer && b.every(n => m.includes(n)) && m.length <= b.length + (p.holgura ?? 1), solution: `${crudo(p.conclusiones[p.answer])} Pistas: ${b.map(i => `«${lista(p.doc, p.unidad)[i].t}»`).join(' ')}` }; },
    solve: p => ({ marcas: ref(p.doc, p.pistas, p.unidad), pick: p.answer }),
    create: (host, p, api) => marcador(host, 'lv-detective', p, api, {
      campo: 'pistas', on: 'pista', listo: st => st.marcas.length > 0 && st.pick != null, estado: st => ({ marcas: [...st.marcas], pick: st.pick }),
      arriba: () => enunciado('lv-afirma', `${ico('lupa', 'grande')}<p>Toca las pistas en el texto. Después elige la conclusión que esas pistas sostienen.</p>`),
      abajo: (st, locked) => `<div class="lv-libreta"><p class="lv-kicker">${ico('lupa')}Pistas marcadas: ${st.marcas.length}</p><p class="lv-q">¿Qué se puede concluir?</p>${opcionesH(p.conclusiones, st.pick, locked, p.answer)}</div>`,
    }),
  };

  // ── lc-puente ─────────────────────────────────────────────────────────────────────────────────────────────────────────
  const RELICO = { causa: 'M20 12H4M10 6l-6 6 6 6', consecuencia: 'M4 12h16M14 6l6 6-6 6', contraste: 'M4 8h12l-3-3M20 16H8l3 3', adicion: 'M12 5v14M5 12h14', ejemplo: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 8v.01M12 11v6', tiempo: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', condicion: 'M9 9a3 3 0 1 1 4 2.8c-1 .5-1 1.2-1 2.2M12 17v.01', otra: 'M5 12h14' };
  const relH = cc => { const k = relacion(cc); return `<span class="lv-rel r-${k}"><svg viewBox="0 0 24 24" class="lv-ico" aria-hidden="true"><path d="${RELICO[k]}"/></svg>${REL_NOMBRE[k]}</span>`; };
  const puente = {
    errores: [
      { si: (s, p) => huecosDe(p.doc).some((h, i) => s?.fill?.[i] != null && relacion(s.fill[i]) !== relacion(h)), dice: () => 'Una unión pide otra relación: mira si lo que sigue es una causa, una consecuencia, un contraste o algo que se suma.', ej: p => { const hs = huecosDe(p.doc), o = (p.extra || []).find(x => relacion(x) !== relacion(hs[0])); return { fill: hs.map((h, i) => (i === 0 && o ? o : h)) }; } },
      { si: (s, p) => huecosDe(p.doc).some((h, i) => s?.fill?.[i] != null && norm(s.fill[i]) !== norm(h)), dice: () => 'La relación va bien, pero esa palabra no encaja en la frase: revisa la puntuación y lo que va justo antes y después.', ej: p => { const hs = huecosDe(p.doc), o = (p.extra || []).find(x => relacion(x) === relacion(hs[0]) && norm(x) !== norm(hs[0])); return { fill: hs.map((h, i) => (i === 0 && o ? o : h)) }; } },
    ],
    grade: (s, p) => { const hs = huecosDe(p.doc); return { ok: hs.length > 0 && hs.every((h, i) => norm(s?.fill?.[i] ?? '') === norm(h)), solution: hs.join(' · ') }; },
    solve: p => ({ fill: huecosDe(p.doc) }),
    create(host, p, api) {
      const hs = huecosDe(p.doc), fichas = [...hs, ...(p.extra || [])];
      return motor(host, 'lv-puente', {
        tipo: 'slots', metas: hs.length, auto: true, fichas: fichas.map(esc), orden: mezcla(fichas.length, semilla(hs.join('|'))),
        pinta: (st, h) => `<p class="lv-ayuda">Arrastra (o toca) el conector que va en cada unión. Debajo se dibuja la relación que crea.</p>${doc(p.doc, {
          hueco: k => `<span class="lv-union">${h.meta(k, '<span class="lv-vacio">conector</span>', '', `Unión ${k + 1}`)}${st.fill[k] >= 0 ? relH(fichas[st.fill[k]]) : ''}</span>`,
        })}${h.locked() ? '' : h.banco()}`,
        estado: st => ({ fill: st.fill.map(i => (i >= 0 ? fichas[i] : null)) }), sol: () => ({ fill: hs.map((_, i) => i) }),
      }, api);
    },
  };

  // ── lc-titular ────────────────────────────────────────────────────────────────────────────────────────────────────────
  const titular = {
    errores: [
      { si: (s, p) => p.answer.length === 2 && s?.fill?.[0] === p.answer[1] && s?.fill?.[1] === p.answer[0], dice: () => 'Las piezas sirven, pero están cruzadas: primero va de qué se habla y luego lo que se dice de eso.', ej: p => ({ fill: [...p.answer].reverse() }) },
      { si: (s, p) => (s?.fill || []).some(x => (p.detalles || []).includes(x)), dice: () => 'Elegiste un detalle: el titular habla de todo el texto, no de un solo dato o ejemplo.', ej: p => ({ fill: p.answer.map((x, i) => (i === p.answer.length - 1 && p.detalles?.[0] ? p.detalles[0] : x)) }) },
      { si: (s, p) => p.answer.some((x, i) => s?.fill?.[i] !== x), dice: () => 'Ese titular no recoge la idea de todo el texto: lee el título, la primera y la última frase y busca lo que se repite.', ej: p => ({ fill: p.answer.map((x, i) => (i === 0 && p.extra?.[0] ? p.extra[0] : x)) }) },
    ],
    grade: (s, p) => ({ ok: p.answer.every((x, i) => s?.fill?.[i] === x), solution: p.answer.join(' ') }),
    solve: p => ({ fill: [...p.answer] }),
    create(host, p, api) {
      const fichas = [...p.answer, ...(p.extra || [])], cas = p.casillas || ['Tema', 'Qué se dice'];
      return motor(host, 'lv-titular', {
        tipo: 'slots', metas: p.answer.length, auto: true, fichas: fichas.map(fmt), orden: mezcla(fichas.length, semilla(p.answer.join('|'))),
        pinta: (st, h) => `${p.doc ? `<div class="lv-texto">${doc(p.doc)}</div>` : ''}<div class="lv-portadilla"><p class="lv-kicker">${esc(p.rotulo || 'Arma el titular')}</p><div class="lv-casillas">${p.answer.map((_, m) => `<div class="lv-casilla">${h.meta(m, '<span class="lv-vacio">…</span>', '', cas[m] || `Casilla ${m + 1}`)}<small>${esc(cas[m] || '')}</small></div>`).join('')}</div></div>${h.locked() ? '' : h.banco()}`,
        estado: st => ({ fill: st.fill.map(i => (i >= 0 ? fichas[i] : null)) }), sol: () => ({ fill: p.answer.map((_, i) => i) }),
      }, api);
    },
  };

  // ── lc-balanza ────────────────────────────────────────────────────────────────────────────────────────────────────────
  const EFECTOS = ['fortalece', 'debilita', 'neutro'], EF_NOMBRE = ['Fortalece', 'Debilita', 'No afecta'];
  const balanza = {
    errores: [
      { si: (s, p) => p.datos.some((d, i) => d.efecto === 'neutro' && s?.pos?.[i] && s.pos[i] !== 'neutro'), dice: () => 'Uno de los datos habla del tema pero no toca la tesis: aunque fuera cierto, no la hace más ni menos creíble.', ej: p => ({ pos: p.datos.map(d => (d.efecto === 'neutro' ? 'fortalece' : d.efecto)) }) },
      { si: (s, p) => p.datos.some((d, i) => d.efecto !== 'neutro' && s?.pos?.[i] && s.pos[i] !== d.efecto && s.pos[i] !== 'neutro'), dice: () => 'Hay un dato en el platillo contrario: pregúntate si, de ser cierto, la tesis queda más creíble o menos.', ej: p => ({ pos: p.datos.map(d => (d.efecto === 'fortalece' ? 'debilita' : d.efecto === 'debilita' ? 'fortalece' : d.efecto)) }) },
      { si: (s, p) => p.datos.some((d, i) => s?.pos?.[i] !== d.efecto), dice: () => 'Algún dato que sí mueve la tesis quedó como si no la afectara: relee la tesis y compárala con el dato.', ej: p => ({ pos: p.datos.map(d => (d.efecto === 'neutro' ? d.efecto : 'neutro')) }) },
    ],
    grade: (s, p) => ({ ok: p.datos.every((d, i) => s?.pos?.[i] === d.efecto), solution: p.datos.map(d => `${EF_NOMBRE[EFECTOS.indexOf(d.efecto)]}: ${crudo(d.t)}`).join(' · ') }),
    solve: p => ({ pos: p.datos.map(d => d.efecto) }),
    create(host, p, api) {
      return motor(host, 'lv-balanza', {
        tipo: 'cajas', metas: 3, fichas: p.datos.map(d => fmt(d.t)), orden: mezcla(p.datos.length, semilla(p.tesis)),
        pinta: (st, h) => {
          const nF = st.en.filter(x => x === 0).length, nD = st.en.filter(x => x === 1).length, ang = Math.max(-16, Math.min(16, (nD - nF) * 6));
          const plato = (x, k) => `<g class="lv-plato" style="transform:translate(${x}px,${k}px)">${pa('M-34 0 h68 l-10 12 h-48 Z', 's-plato')}${pa('M-30 0 L0 -34 L30 0', 's-hilo')}</g>`;
          const dy = Math.sin(ang * Math.PI / 180) * 90;
          return `${p.doc ? `<div class="lv-texto">${doc(p.doc)}</div>` : ''}<div class="lv-tesis"><span class="lv-kicker">Tesis</span><p>${fmt(p.tesis)}</p></div>
            <svg viewBox="0 0 320 120" class="lv-fiel" aria-hidden="true">${pa('M160 112 V30 M138 112 h44', 's-poste')}<g style="transform:rotate(${ang}deg);transform-origin:160px 30px;transition:transform var(--mk-medio, .3s)">${pa('M70 30 H250', 's-brazo')}${c(160, 30, 6, 's-eje')}</g>
            ${plato(70, 64 - dy)}${plato(250, 64 + dy)}<text x="70" y="${100 - dy}" class="s-rot">+ ${nF}</text><text x="250" y="${100 + dy}" class="s-rot">− ${nD}</text></svg>
            <div class="lv-cajas">${EFECTOS.map((e, m) => `<div class="lv-caja c-${e}"><b>${EF_NOMBRE[m]}</b>${h.meta(m, '<span class="lv-vacio">Suelta aquí</span>', 'lv-zona', EF_NOMBRE[m])}</div>`).join('')}</div>${h.locked() ? '' : h.banco()}`;
        },
        estado: st => ({ pos: st.en.map(m => (m >= 0 ? EFECTOS[m] : null)) }), sol: () => ({ en: p.datos.map(d => EFECTOS.indexOf(d.efecto)) }),
      }, api);
    },
  };

  // ── lc-voces ──────────────────────────────────────────────────────────────────────────────────────────────────────────
  const voces = {
    errores: [{ si: (s, p) => p.citas.some((cc, i) => s?.asig?.[i] !== cc.de), dice: () => 'Una cita está con quien no la dijo: mira las comillas, los dos puntos y el verbo que la presenta (afirma, cuenta, critica).', ej: p => ({ asig: p.citas.map((cc, i) => (i === 0 ? (cc.de + 1) % p.voces.length : cc.de)) }) }],
    grade: (s, p) => ({ ok: p.citas.every((cc, i) => s?.asig?.[i] === cc.de), solution: p.citas.map(cc => `${p.voces[cc.de].nombre}: «${crudo(cc.t)}»`).join(' · ') }),
    solve: p => ({ asig: p.citas.map(cc => cc.de) }),
    create(host, p, api) {
      return motor(host, 'lv-voces', {
        tipo: 'cajas', metas: p.voces.length, fichas: p.citas.map(cc => `«${fmt(cc.t)}»`), orden: mezcla(p.citas.length, semilla(p.citas.map(cc => cc.t).join('|'))),
        pinta: (st, h) => `${p.doc ? `<div class="lv-texto">${doc(p.doc)}</div>` : ''}<p class="lv-ayuda">Arrastra (o toca) cada cita hasta quien la dice.</p><div class="lv-quienes">${p.voces.map((v, m) => `<div class="lv-voz">${ava(v.nombre)}<div><b>${esc(v.nombre)}</b>${v.rol ? `<span class="lv-rol">${esc(v.rol)}</span>` : ''}</div>${h.meta(m, '<span class="lv-vacio">Suelta aquí sus palabras</span>', 'lv-zona', v.nombre)}</div>`).join('')}</div>${h.locked() ? '' : h.banco()}`,
        estado: st => ({ asig: st.en.map(m => (m >= 0 ? m : null)) }), sol: () => ({ en: p.citas.map(cc => cc.de) }),
      }, api);
    },
  };

  // ── lc-lupa ───────────────────────────────────────────────────────────────────────────────────────────────────────────
  const lupa = {
    errores: [{ si: (s, p) => s?.pick != null && s.pick !== p.answer, dice: (s, p) => p.porque?.[s.pick] || 'Ese significado existe, pero aquí no encaja: relee la frase con él y mira si conserva el sentido de lo que viene antes y después.', ej: p => ({ pick: (p.answer + 1) % p.opciones.length }) }],
    grade: (s, p) => ({ ok: s?.pick === p.answer, solution: `${p.palabra}: ${crudo(p.opciones[p.answer])}` }),
    solve: p => ({ pick: p.answer }),
    create(host, p, api) {
      const marca = h => { let hecho = false; return h.replace(new RegExp(`(>[^<]*?)(${p.palabra.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'i'), (m, a, w) => { if (hecho) return m; hecho = true; return `${a}<mark class="lv-pal">${w}</mark>`; }); };
      const [antes, despues] = (() => { const i = p.frase.toLowerCase().indexOf(p.palabra.toLowerCase()); return i < 0 ? [p.frase + ' ', ''] : [p.frase.slice(0, i), p.frase.slice(i + p.palabra.length)]; })();
      return unaFicha('lv-lupa', p.opciones.map(fmt), (st, h) => `${p.doc ? `<div class="lv-texto">${marca(doc(p.doc))}</div>` : ''}
        <div class="lv-lente"><svg viewBox="0 0 24 24" class="lv-ico lupa-g" aria-hidden="true"><path d="${ICONOS.lupa}"/></svg><p class="lv-frase">${fmt(antes)}<mark class="lv-pal">${esc(p.palabra)}</mark>${fmt(despues)}</p>
        <p class="lv-relee"><span class="lv-kicker">Se lee así</span>${fmt(antes)}${h.meta(0, '<span class="lv-vacio">suelta un significado</span>', 'en-frase', 'Significado')}${fmt(despues)}</p></div>${h.locked() ? '' : h.banco()}`, p, api, host);
    },
  };

  // ── lc-esquema ────────────────────────────────────────────────────────────────────────────────────────────────────────
  const esquema = {
    errores: [
      { si: (s, p) => p.answer.filter((x, i) => s?.fill?.[i] !== x).length === 2 && p.answer.every(x => (s?.fill || []).includes(x)), dice: () => 'Dos funciones están cruzadas: lee la primera y la última frase de cada parte y pregúntate qué hace (presenta, explica, da un ejemplo, concluye).', ej: p => { const f = [...p.answer]; [f[0], f[1]] = [f[1], f[0]]; return { fill: f }; } },
      { si: (s, p) => p.answer.some((x, i) => s?.fill?.[i] !== x), dice: () => 'Alguna parte quedó con una función que no cumple: fíjate en para qué está ese párrafo, no solo en de qué habla.', ej: p => ({ fill: p.answer.map((x, i) => (i === 0 && p.extra?.[0] ? p.extra[0] : x)) }) },
    ],
    grade: (s, p) => ({ ok: p.answer.every((x, i) => s?.fill?.[i] === x), solution: p.casillas.map((cc, i) => `${cc.rotulo || `Parte ${cc.parte + 1}`}: ${p.answer[i]}`).join(' · ') }),
    solve: p => ({ fill: [...p.answer] }),
    create(host, p, api) {
      const fichas = [...new Set([...p.answer, ...(p.extra || [])])], ts = partes(p.doc);
      const corto = s => { const w = s.split(/\s+/); return w.length > 9 ? `${w.slice(0, 9).join(' ')}…` : s; };
      return motor(host, 'lv-esquema', {
        tipo: 'slots', metas: p.casillas.length, auto: true, fichas: fichas.map(fmt), orden: mezcla(fichas.length, semilla(p.answer.join('|'))),
        pinta: (st, h) => `<div class="lv-texto">${doc(p.doc, { cp: i => `num n${i + 1}` })}</div><div class="lv-mapa"><p class="lv-raiz-m">${fmt(p.doc?.titulo || 'El texto')}</p><div class="lv-ramas">${p.casillas.map((cc, m) => `<div class="lv-rama"><b>${esc(cc.rotulo || `Párrafo ${cc.parte + 1}`)}</b><small>${esc(corto(ts[cc.parte] || ''))}</small>${h.meta(m, '<span class="lv-vacio">¿qué hace?</span>', '', `Función de ${cc.rotulo || `la parte ${cc.parte + 1}`}`)}</div>`).join('')}</div></div>${h.locked() ? '' : h.banco()}`,
        estado: st => ({ fill: st.fill.map(i => (i >= 0 ? fichas[i] : null)) }), sol: () => ({ fill: p.answer.map(x => fichas.indexOf(x)) }),
      }, api);
    },
  };

  const ordena = { ...reordenar, create: (host, p, api) => reordenar.create(host, p, api) };
  const JUEGOS = { 'lc-ritmo': ritmo, 'lc-vineta': vinetaJ, 'lc-evidencia': evidencia, 'lc-puente': puente, 'lc-titular': titular, 'lc-balanza': balanza,
    'lc-voces': voces, 'lc-ordena': ordena, 'lc-detective': detective, 'lc-tijera': tijera, 'lc-lupa': lupa, 'lc-esquema': esquema };

  // La respuesta buena en texto corto (para comprobar que la pista no la regala).
  function respuesta(juego, p) {
    switch (juego) {
      case 'lc-ritmo': case 'lc-lupa': return crudo(p.opciones[p.answer]);
      case 'lc-detective': return crudo(p.conclusiones[p.answer]);
      case 'lc-vineta': return p.modo === 'orden' ? texto(p.doc?.partes?.[0]) : p.modo === 'falta' ? texto(p.opciones[p.answer]) : crudo(p.opciones[p.answer]);
      case 'lc-ordena': return texto(p.doc?.partes?.[0]);
      case 'lc-evidencia': return textoRef(p, 'prueban');
      case 'lc-tijera': return textoRef(p, 'sobran');
      case 'lc-puente': return huecosDe(p.doc).slice().sort((a, b) => b.length - a.length)[0] || '';
      case 'lc-titular': return p.answer.join(' ');
      case 'lc-balanza': return crudo((p.datos.find(d => d.efecto !== 'neutro') || p.datos[0]).t);
      case 'lc-voces': return crudo(p.citas[0].t);
      case 'lc-esquema': return p.answer[0];
      default: return '';
    }
  }

  return { FORMAS, NOMBRES, doc, escena, texto, partes, palabras, cuentaPal, unidades, frasesDe, ref, huecosDe, RELACIONES, relacion, respuesta, JUEGOS, ICONOS, ico, LUGARES, COSAS, desorden, mezcla };
})();

for (const [k, v] of Object.entries(LC.JUEGOS)) GAMES[k] = v;
;
//#archivo js/games/lectura-escena.js
// Ejercicios de lectura en los que el texto es la escena (spec 2026-11-24-lectura-explora). Mundo 1, «Estrategias de lectura».
// Van por datos: cada lección pone su texto (`doc`), así que sirven para los demás mundos. Piezas en hoja-kit.js.
{
  const { esc, fmt, hoja, completo, cabeza, zona, zonas, toca, hilos, ordena, oraciones } = HOJA;
  const primera = (p, n) => oraciones(p, n)[0];
  const hueco = (t, rot) => esc(t).replace(/\[(\d)\]/g, (_, i) => zona(+i, rot?.[+i] || '', 'en-linea'));
  const tarjeta = (t, i, attr, dentro = '') => `<section class="hj-portada" ${attr}><h5>${esc(t[0])}</h5><p>${esc(t[1])}</p>${dentro}</section>`;

  // --------------------------------------------------------------------------------------------------------- prelectura
  // Se apuesta con los bordes; al comprobar se levanta la cortina y se enciende lo que lo prueba.
  zonas('antes-de-leer', {
    rot: (p, i) => p.rot[i],
    escena: p => `${hoja({ ...p, trozos: null }, { cls: 'cortina' })}<p class="hj-frase">${hueco(p.frase, p.rot)}</p>`,
    final: root => root.querySelector('.hj-hoja').classList.remove('cortina'),
  });
  // De cada pregunta, un hilo al borde que la responde.
  hilos('hilo-bordes', {
    destinos: () => 4, rot: (p, i) => ['título', 'autor', 'fuente', 'fecha'][i],
    escena: p => `<article class="hj-hoja hj-bordes"><h4 data-t="0" tabindex="0" role="button">${esc(p.doc.title)}</h4>${['autor', 'fuente', 'fecha'].map((k, i) => `<p data-t="${i + 1}" tabindex="0" role="button"><small>${k}</small>${esc(p.doc.ficha[k])}</p>`).join('')}</article>`,
    ayuda: 'Tira un hilo desde cada pregunta hasta el borde que la responde, o toca la pregunta y luego el borde.',
  });
  // Solo se ve el comienzo de cada párrafo; al comprobar se abren los párrafos.
  zonas('donde-mirar', {
    rot: (p, i) => `párrafo ${i + 1}`,
    escena: p => `<article class="hj-hoja velada${p.doc.piezas ? ' dibujada' : ''}">${cabeza(p.doc)}${p.doc.paras.map((t, i) => {
      const n = i + 1, l = p.luz.find(x => x[0] === n), antes = `<span class="hj-marg">${zona(i, '', '', `párrafo ${n}`)}</span>`, z = p.doc.piezas?.[i];
      // En una pieza dibujada se ven la forma y su primer letrero; los demás quedan tapados.
      if (z) return HOJA.parr(n, DIB.pieza(z, k => { const h = HOJA.luzDe(z.f[k], n, l ? [l] : []); return k ? `<span class="hj-velo">${h}</span>` : h; }, { alt: false, luz: DIB.deLuz(l ? [l] : [], n) }), { antes, dib: true });
      const a = primera(p, n);
      return HOJA.parr(n, `${fmt(a)} <span class="hj-velo">${HOJA.luzDe(t.slice(a.length).trim(), n, l ? [l] : [])}</span>`, { antes });
    }).join('')}</article>`,
    ayuda: 'Solo se ven los comienzos. Lleva cada pregunta al margen del párrafo donde la buscarías.',
    final: root => root.querySelector('.hj-hoja').classList.remove('velada'),
  });
  // Cuatro portadas sin abrir: para qué se escribió cada texto.
  zonas('portadas', {
    rot: (p, i) => p.portadas[i][0],
    escena: p => `<div class="hj-estante">${p.portadas.map((t, i) => tarjeta(t, i, '', zona(i, 'va a…'))).join('')}</div>`,
  });
  // Una frase suelta de cada texto: de qué fuente salió.
  hilos('voz-de-la-fuente', {
    destinos: p => p.portadas.length, rot: (p, i) => p.portadas[i][0],
    escena: p => `<div class="hj-estante">${p.portadas.map((t, i) => tarjeta(t, i, `data-t="${i}" tabindex="0" role="button"`)).join('')}</div>${HOJA.dibujo(p)}`,
    ayuda: 'Tira un hilo desde cada frase hasta la fuente de donde salió, o toca la frase y luego la fuente.',
  });
  const suya = (p, n, T) => hoja(p, { nums: n, trozo: (k, i, t) => T(`${k}.${i}`, t) });
  const claves = p => p.nums.flatMap(n => oraciones(p, n).map((_, i) => `${n}.${i}`));
  const dicho = p => p.va.map(k => { const [n, i] = k.split('.'); return `«${oraciones(p, +n)[+i]}»`; }).join(' · ');
  toca('comprueba-apuesta', { modo: 'subraya', claves, texto: dicho, escena: (p, T) => `<p class="hj-apuesta"><small>la apuesta</small>${esc(p.apuesta)}</p>${suya(p, p.nums, T)}${completo(p.docs || p.doc)}` });
  const lista = (p, T) => `<ul class="hj-lista">${p.lineas.map((t, i) => `<li>${T(i, t)}</li>`).join('')}</ul>`;
  const encoge = root => { const l = root.querySelector('.hj-lista'); l.classList.add('corta'); };
  toca('preguntas-previas', { modo: 'tacha', claves: p => p.lineas.map((_, i) => i), texto: p => `Se tachan: ${p.va.map(i => p.lineas[i]).join(' · ')}`, final: encoge,
    ayuda: 'Toca una pregunta para tacharla; otro toque la devuelve.', escena: (p, T) => `<article class="hj-hoja">${cabeza(p.doc)}</article>${lista(p, T)}` });
  ordena('orden-fuentes', { tiras: p => p.tiras, cabeza: p => `<p class="hj-apuesta"><small>lo que necesitas saber</small>${esc(p.busca)}</p>` });

  // ---------------------------------------------------------------------------------------------- idea central y mapa
  ordena('ordena-texto', { tiras: p => p.tiras, cabeza: p => `<article class="hj-hoja">${cabeza(p.doc)}</article>` });
  zonas('mapa-margen', {
    rot: (p, i) => `párrafo ${i + 1}`,
    escena: p => hoja(p, { parr: n => ({ antes: `<span class="hj-marg">${zona(n - 1, '¿qué hace?')}</span>` }) }),
    ayuda: 'Lleva cada nota al margen de su párrafo. Sobra una.',
  });
  zonas('talla-idea', {
    rot: (p, i) => p.rot[i],
    escena: p => `${hoja(p, { nums: [p.p] })}<div class="hj-tallas">${p.rot.map((t, i) => `<div class="t${i}"><small>${esc(t)}</small>${zona(i)}</div>`).join('')}</div>${completo(p.docs || p.doc)}`,
  });
  toca('tacha-resumen', { modo: 'tacha', claves: p => p.lineas.map((_, i) => i), texto: p => `Queda: ${p.lineas.filter((_, i) => !p.va.includes(i)).join(' ')}`, final: encoge,
    ayuda: 'Toca una oración para tacharla; otro toque la devuelve.', escena: (p, T) => `${lista(p, T)}${completo(p.docs || p.doc)}` });
  toca('subraya-tesis', { modo: 'subraya', claves, texto: dicho, escena: (p, T) => `${suya(p, p.nums, T)}${completo(p.docs || p.doc)}` });
  zonas('bisagras', {
    rot: (p, i) => p.pares[i][1].slice(0, 28) + '…',
    escena: p => `<div class="hj-pares">${p.pares.map(([a, b], i) => `<p>${esc(a)} ${zona(i, '¿…?', 'en-linea')} ${esc(b)}</p>`).join('')}</div>${completo(p.docs || p.doc)}`,
    ayuda: 'Pon en cada hueco la palabra que une las dos ideas. Sobran dos.',
  });
  zonas('arma-titulo', {
    rot: (p, i) => p.rot[i],
    escena: p => `<h4 class="hj-titulo">${p.rot.map((r, i) => zona(i, r, 'en-linea')).join(' ')}</h4>${hoja(p, { nums: [1, 2], cab: '' })}${completo(p.docs || p.doc)}`,
    ayuda: 'Arma el título que diga la idea central. Sobran fichas.',
  });
  // El techo es la idea central: lo que la sostiene son columnas; lo demás, adornos que se caen al final.
  zonas('pilares', {
    varias: true, rot: (p, i) => ['sostiene', 'adorna'][i],
    escena: p => `<div class="hj-casa"><div class="hj-techo">${esc(p.idea)}</div><div class="hj-cols">${zona(0, 'lo que la sostiene')}</div></div><div class="hj-patio">${zona(1, 'lo que solo adorna')}</div>${completo(p.docs || p.doc)}`,
    vivo: (root, p, s) => root.querySelector('.hj-casa').style.setProperty('--falta', Math.max(0, 1 - s.en.filter(z => z === 0).length / p.va.filter(z => z === 0).length)),
    final: root => root.querySelector('.hj-patio').classList.add('cae'),
    ayuda: 'Lleva cada oración: ¿sostiene la idea o solo la adorna?',
  });

  // ------------------------------------------------------------------------------------------------- tiempo y EXCEPTO
  toca('lee-la-orden', { modo: 'subraya', claves: p => p.orden.split('|').map((_, i) => i).filter(i => i % 2), texto: p => p.va.map(i => p.orden.split('|')[i]).join(' · '),
    ayuda: 'Toca un trozo para subrayarlo; otro toque lo suelta.',
    escena: (p, T) => `<article class="hj-hoja hj-orden"><p>${p.orden.split('|').map((t, i) => (i % 2 ? T(i, t) : esc(t))).join('')}</p></article>${completo(p.docs || p.doc)}` });
  // EXCEPTO: cada opción busca su párrafo; la que no lo encuentra va a «no está».
  hilos('sella-parrafo', {
    destinos: p => p.doc.paras.length + 1, rot: (p, i) => (i === p.doc.paras.length ? 'no está' : `párrafo ${i + 1}`),
    escena: p => hoja(p, { parr: n => ({ attr: `data-t="${n - 1}" tabindex="0" role="button"` }) }) + `<p class="hj-no" data-t="${p.doc.paras.length}" tabindex="0" role="button">No está en el texto</p>`,
    ayuda: 'Tira un hilo desde cada opción hasta el párrafo que la prueba, o hasta «No está en el texto».',
  });
  zonas('dentro-fuera', {
    varias: true, rot: (p, i) => p.rot[i],
    escena: p => `<div class="hj-marco"><small>${esc(p.rot[0])}</small>${hoja(p, { nums: [p.p], cab: '' })}${zona(0, 'sí está aquí')}</div><div class="hj-dos"><div><small>${esc(p.rot[1])}</small>${zona(1)}</div><div><small>${esc(p.rot[2])}</small>${zona(2)}</div></div>${completo(p.docs || p.doc)}`,
  });
  zonas('dice-deduce', {
    varias: true, rot: (p, i) => p.rot[i],
    escena: p => `${hoja(p, { nums: p.nums })}<div class="hj-escalera">${p.rot.map((t, i) => `<div class="e${i}"><small>${esc(t)}</small>${zona(i)}</div>`).join('')}</div>${completo(p.docs || p.doc)}`,
  });
  // Cada opción falsa cae cuando se ata a la oración que la desmiente; queda en pie la respuesta.
  hilos('descarta-prueba', {
    destinos: p => p.nums.reduce((n, k) => n + oraciones(p, k).length, 0), rot: (p, i) => `«${p.nums.flatMap(n => oraciones(p, n))[i].split(' ').slice(0, 7).join(' ')}…»`,
    escena: p => `${hoja(p, { nums: p.nums, trozo: (n, i, t) => `<span class="hj-t2" data-t="${HOJA.indice(p, n, i)}" tabindex="0" role="button">${fmt(t)}</span>` })}<p class="hj-queda"><small>${esc(p.pregunta)}</small><span>${esc(p.queda)}</span></p>`,
    ayuda: 'Tira un hilo desde cada opción falsa hasta la oración que la desmiente.',
    final: root => root.querySelector('.hj-queda').classList.add('on'),
  });
  XG.conPerillas('reparte-tiempo', {
    campos: p => [{ k: 'l', et: 'leer', min: 0, max: 12, ini: 1, lee: v => `${v} min` }, { k: 'q', et: 'responder', min: 0, max: 18, ini: 4, lee: v => `${v} min` }],
    listo: s => s.l !== 1 || s.q !== 4, ok: (s, p) => s.l >= p.leer && s.q >= p.resp && s.l + s.q <= p.total - p.rep,
    sol: p => ({ l: p.leer, q: p.total - p.rep - p.leer }), texto: p => `leer ${p.leer}, responder ${p.total - p.rep - p.leer} y repasar ${p.rep} (minutos)`, alto: 150, ms: 1500,
    quieta: p => XPK.r(24, 60, 292, 44, 'fn', 8) + XPK.t(170, 40, `${p.total} minutos`, 's ta') + Array.from({ length: p.total + 1 }, (_, k) => XPK.l(24 + 292 * k / p.total, 108, 24 + 292 * k / p.total, k % 5 ? 113 : 118, 'lm') + (k % 5 ? '' : XPK.t(24 + 292 * k / p.total, 134, k, 's tm'))).join(''),
    cuadro(s, p, f) {
      const X = m => 24 + 292 * Math.min(p.total * 1.06, m) / p.total, t = f * p.total, tr = (a, b, cls, et) => (t > a && b > a ? XPK.r(X(a), 60, X(Math.min(b, t)) - X(a), 44, cls, 6) + (t >= b && X(b) - X(a) > 46 ? XPK.t((X(a) + X(b)) / 2, 87, et, 's') : '') : '');
      return GAMES['reparte-tiempo'].quieta(p) + tr(0, s.l, 'fa', 'leer') + tr(s.l, s.l + s.q, 'fg', 'responder') + tr(s.l + s.q, p.total, 'fA', 'repasar') + (s.l + s.q > p.total && f === 1 ? XPK.t(316, 50, 'no cabe', 's ta', 'end') : '');
    },
    aviso: (s, p) => (s.l + s.q > p.total - p.rep ? `Minutos que sobran para repasar: ${Math.max(0, p.total - s.l - s.q)}. No alcanza para volver a las marcadas.` : s.l < p.leer ? 'Con tan poca lectura tocaría releer en cada pregunta.' : 'A las preguntas les falta tiempo: se responderían sin volver al texto.'),
    bien: (s, p) => `Quedan ${p.total - s.l - s.q} min para volver a las marcadas.`,
  });
  ordena('ruta-preguntas', { tiras: p => p.tiras });
}
;
//#archivo js/games/lectura-tipos-escena.js
// Ejercicios de lectura sobre la hoja · mundo 2, «Tipos de texto y géneros» (spec 2026-11-24-lectura-explora). Van por datos.
{
  const { esc, fmt, hoja, completo, zona, zonas, toca, hilos, ordena, pinta, oraciones } = HOJA;
  const lineas = (p, T) => `<article class="hj-hoja hj-lineas">${p.lineas.map((t, i) => T(i, t)).join('')}</article>`;
  const cajas = p => `<div class="hj-dos alto">${p.rot.map((t, i) => `<div><small>${esc(t)}</small>${zona(i, '', '', t)}</div>`).join('')}</div>`;
  const doc = p => (p.doc?.paras ? completo(p.docs || p.doc) : '');

  // Marcadores de colores: cada oración se pinta con lo que hace o con quién habla.
  for (const n of ['pinta-tipos', 'pinta-voces', 'pinta-preguntas']) pinta(n, { escena: (p, T) => lineas(p, T) + doc(p) });

  // La pista se ata a la oración que la tiene.
  const atada = p => `<article class="hj-hoja hj-lineas">${p.lineas.map((t, i) => `<p class="hj-linea" data-t="${i}" tabindex="0" role="button">${fmt(t)}</p>`).join('')}</article>${doc(p)}`;
  const corta = t => (t.length > 46 ? `«${t.split(' ').slice(0, 6).join(' ')}…»` : `«${t}»`);
  hilos('pista-tipo', { destinos: p => p.lineas.length, rot: (p, i) => corta(p.lineas[i]), escena: atada, ayuda: 'Tira un hilo desde cada pista hasta la oración donde está.' });
  hilos('pieza-argumento', { destinos: p => p.lineas.length, rot: (p, i) => corta(p.lineas[i]), escena: atada, ayuda: 'Tira un hilo desde cada pieza hasta la oración que cumple ese papel.' });

  // La misma idea, escrita con otro propósito.
  zonas('cambia-tipo', {
    rot: (p, i) => p.rot[i],
    escena: p => `<p class="hj-apuesta"><small>${esc(p.de)}</small>${esc(p.antes)}</p><p class="hj-frase">${esc(p.frase).replace(/\[(\d)\]/g, (_, i) => zona(+i, p.rot[+i], 'en-linea'))}</p>`,
    ayuda: 'Llena los huecos de la oración nueva. Sobran fichas.',
  });
  zonas('todo-o-parte', { varias: true, rot: (p, i) => p.rot[i], escena: p => cajas(p) + doc(p) });
  zonas('genero-o-cita', { varias: true, rot: (p, i) => p.rot[i], escena: p => cajas(p) + doc(p) });
  ordena('pasos-del-proceso', { tiras: p => p.tiras, cabeza: p => `<p class="hj-apuesta"><small>${esc(p.que)}</small>${esc(p.de)}</p>${HOJA.dibujo(p)}` });

  // Signos y referentes: el hilo llega al lugar exacto del texto. `texto` va en trozos con «|»; los impares se pueden tocar.
  const trozos = p => p.texto.split('|');
  const pieza = p => `<article class="hj-hoja"><p class="hj-frase corta">${trozos(p).map((t, i) => (i % 2 ? `<span class="hj-t2" data-t="${(i - 1) / 2}" tabindex="0" role="button">${esc(t)}</span>` : esc(t))).join('')}</p></article>${doc(p)}`;
  const rotPieza = (p, i) => `«${trozos(p)[2 * i + 1].trim()}»`, cuantas = p => (trozos(p).length - 1) / 2;
  hilos('signo-oficio', { destinos: cuantas, rot: rotPieza, escena: pieza, ayuda: 'Tira un hilo desde cada oficio hasta el signo que lo hace.' });
  hilos('tira-referente', { destinos: cuantas, rot: rotPieza, escena: pieza, ayuda: 'Tira un hilo desde cada palabra hasta aquello a lo que apunta.' });

  // La vida que se cuenta: antes, el momento del cambio y después.
  zonas('linea-vida', {
    varias: true, rot: (p, i) => p.rot[i],
    escena: p => `<div class="hj-vida">${p.rot.map((t, i) => `<div><i></i><small>${esc(t)}</small>${zona(i, '', '', t)}</div>`).join('')}</div>${doc(p)}`,
    ayuda: 'Lleva cada ficha a su lugar de la línea.',
  });
  const suya = (p, T) => hoja(p, { nums: p.nums, trozo: (k, i, t) => T(`${k}.${i}`, t) });
  toca('subraya-rasgo', { modo: 'subraya', claves: p => p.nums.flatMap(n => oraciones(p, n).map((_, i) => `${n}.${i}`)), texto: p => p.va.map(k => { const [n, i] = k.split('.'); return `«${oraciones(p, +n)[+i]}»`; }).join(' · '), escena: (p, T) => suya(p, T) + doc(p) });
}
;
//#archivo js/games/icf-modales-escena.js
// Preicfes · Inglés · mundo «Advice, Rules and If» (spec 2026-12-01-preicfes-en-modales): consejo y obligación, condición y
// resultado, y voz pasiva. Se mueve un medidor, se encienden causas, se escoge un camino, se abren puertas o se arrastran
// piezas. Los rótulos van en español y lo que se lee, en inglés. Ninguna escena dice la respuesta mientras se responde.
// Va después de hoja-kit.js.
//   md-medidor     { oraciones, meta: [1..4], mira }                     v [tope por oración, 0 sin poner]
//   md-seguridad   { oraciones con ___, meta: [1..3], mira }             v [tope por oración, 0 sin poner]
//   md-letrero, md-aviso  { letreros: [{ dib, antes, despues }], fichas, va, mira }             (HOJA.zonas)
//   md-consejo     { personas: [[nombre, lo que dice]], fichas, va, mira }                      (HOJA.zonas)
//   md-puertas     { casos: [oración], va: [1 abre | 0 cierra], mira }                a [−1 | 0 | 1]
//   md-interruptor { interruptores: [{ si, efecto }], quiero: [efecto], mira }        on [0 | 1]
//   md-mitades     { destinos: [texto], tarjetas, va, mira }                                    (HOJA.hilos)
//   md-camino      { cruces: [{ antes, ramas: [a, b], va }], mira }                   c [−1 | 0 | 1]
//   md-frente      { activas: [{ quien, hace, que }], fichas, va, mira }   tres huecos por oración (HOJA.zonas)
//   md-tapa        { lineas: [[pedazos]], va: ['fila.pedazo'], n, mira, falta }                 (HOJA.toca)
//   md-fabrica     { estaciones: n, fichas, va, mira }                                          (HOJA.zonas)
const MD = (() => {
  const { esc, completo, zona, zonas, hilos, toca } = HOJA;
  const doc = p => (p.doc?.paras ? completo(p.docs || p.doc) : '');

  // Lo común a las escenas propias: se marca cada pieza, se dice el aviso de la primera que falla y se muestra la buena.
  function califica(ui, p, ok, piezas, bienes, buena) {
    const marca = () => { const b = bienes(); piezas.forEach((el, i) => { el.classList.remove('hj-bien', 'hj-mal'); el.classList.add(b[i] ? 'hj-bien' : 'hj-mal'); }); };
    const primera = bienes().indexOf(false);
    marca();
    if (ok) { XS.merge(); return ui.nota(p.bien); }
    XS.nope(); ui.nota(p.mira?.[primera] || '', true);
    ui.espera(2600, () => { buena(); marca(); ui.nota(p.bien); });
  }

  // ------------------------------------------------------------------------------------------------- los medidores
  const NIVELES = ['prohibido', 'no hace falta', 'conviene', 'obligatorio'];
  const SEGURO = ["won't", 'might', 'will'];
  const SEGURO_ES = ['seguro que no', 'quizá', 'seguro que sí'];
  function medidor(nombre, d) {
    XG.juego(nombre, {
      ini: p => ({ v: p.oraciones.map(() => 0) }), listo: s => s.v.every(x => x > 0),
      ok: (s, p) => s.v.join() === p.meta.join(), sol: p => ({ v: [...p.meta] }),
      texto: p => p.oraciones.map((t, i) => d.dice(t, p.meta[i])).join(' · '),
      monta(stage, p, ui) {
        stage.innerHTML = `<div class="hj md-medidores ${nombre}"><div class="hj-esc">${p.oraciones.map((t, i) => `<section class="md-med"><p></p><div class="md-barra n${d.n}" aria-hidden="true">${'<i></i>'.repeat(d.n)}</div><div class="md-per"></div></section>`).join('')}${doc(p)}</div></div>`;
        const root = stage.firstChild, secs = [...root.querySelectorAll('.md-med')];
        const pinta = () => secs.forEach((el, i) => {
          const v = ui.s.v[i];
          el.querySelector('p').innerHTML = d.frase(p.oraciones[i], v);
          el.querySelectorAll('.md-barra i').forEach((b, k) => b.classList.toggle('on', k < v));
          el.querySelector('.md-barra').dataset.v = v;
        });
        const ps = secs.map((el, i) => XG.perilla(ui, el.querySelector('.md-per'), { et: `oración ${i + 1}`, min: 0, max: d.n, v: 0, cara: () => '', lee: v => (v ? d.nivel(v) : 'sin poner'), on: v => { const q = [...ui.s.v]; q[i] = v; ui.set({ v: q }); pinta(); } }));
        pinta(); ui.nota(d.ayuda);
        return ok => califica(ui, p, ok, secs, () => ui.s.v.map((v, i) => v === p.meta[i]), () => { ui.muestra({ v: [...p.meta] }); ps.forEach((x, i) => x.set(p.meta[i])); pinta(); });
      },
    });
  }
  medidor('md-medidor', {
    n: 4, nivel: v => NIVELES[v - 1], frase: t => esc(t), dice: (t, v) => `${t} ${NIVELES[v - 1]}`,
    ayuda: 'Mueve cada medidor: de «prohibido» a «obligatorio».',
  });
  medidor('md-seguridad', {
    n: 3, nivel: v => SEGURO_ES[v - 1], frase: (t, v) => esc(t).replace('___', v ? `<b>${esc(SEGURO[v - 1])}</b>` : '<b>___</b>'), dice: (t, v) => t.replace('___', SEGURO[v - 1]),
    ayuda: 'Mueve cada medidor: la palabra cambia dentro de la oración.',
  });

  // ------------------------------------------------------------------------------------------------- letreros y avisos
  const L = d => `<path d="${d}"/>`;
  const C = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
  const DIB = {
    carne: L('M6 11h36v26H6z') + C(16, 21, 4) + L('M10 31q6-7 12 0M27 19h10M27 26h10'),
    correr: C(30, 9, 4) + L('M28 15l-8 12 9 5-3 11M20 27l-10 4M26 18l11 7 6-3'),
    moneda: C(24, 24, 17) + C(24, 24, 11) + L('M24 18v12M21 21h5M21 27h5'),
    cama: L('M6 12v28M6 30h36v10M42 30v-7q0-4-5-4H18v11') + C(12, 23, 4),
    barra: L('M11 6h26v36H11zM11 18h26M11 30h26M24 6v36'),
    perro: L('M10 20l6-9 5 7h8l9-3v9l-6 3v13h-5l-2-9h-8l-2 9h-5V25z') + C(32, 19, 1.4),
    puerta: L('M12 6h24v36H12zM8 42h32') + C(30, 25, 2),
    mapa: L('M5 10l12-4 14 5 12-4v31l-12 4-14-5-12 4zM17 6v31M31 11v31'),
  };
  const dib = k => `<svg class="md-dib" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${DIB[k] || ''}</svg>`;
  const letreros = (nombre, ayuda) => zonas(nombre, {
    rot: (p, i) => `${p.letreros[i].antes} … ${p.letreros[i].despues}`,
    escena: p => `<div class="md-letreros">${p.letreros.map((l, i) => `<section>${dib(l.dib)}<p>${esc(l.antes)} ${zona(i, '…', 'en-linea', `letrero ${i + 1}`)} ${esc(l.despues)}</p></section>`).join('')}</div>${doc(p)}`,
    ayuda,
  });
  letreros('md-letrero', 'Lleva a cada letrero la expresión que le falta. Sobra una.');
  letreros('md-aviso', 'Completa cada aviso con una palabra. Sobran dos.');

  // ------------------------------------------------------------------------------------------------- consejos
  const cara = () => '<svg class="md-cara" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="19"/><circle class="md-ojo" cx="17" cy="20" r="2.2"/><circle class="md-ojo" cx="31" cy="20" r="2.2"/><path class="md-igual" d="M17 32h14"/><path class="md-feliz" d="M15 29q9 10 18 0"/><path class="md-triste" d="M15 35q9-9 18 0"/></svg>';
  zonas('md-consejo', {
    rot: (p, i) => p.personas[i][0],
    escena: p => `<div class="md-gente">${p.personas.map(([n, t], i) => `<section class="md-persona">${cara()}<div><small>${esc(n)}</small><q>${esc(t)}</q></div>${zona(i, 'consejo', '', `consejo para ${n}`)}</section>`).join('')}</div>${doc(p)}`,
    ayuda: 'Lleva a cada persona su consejo: su cara cambia al comprobar. Sobran fichas.',
  });

  // ------------------------------------------------------------------------------------------------- las puertas
  const PUERTA = e => (e === 1 ? '<path class="md-marco" d="M8 6h32v38H8z"/><path class="md-hoja-ab" d="M8 6l14 6v38L8 44z"/>'
    : e === 0 ? '<path class="md-marco" d="M8 6h32v38H8z"/><path class="md-hoja-ce" d="M12 10h24v34H12z"/><circle class="md-perno" cx="31" cy="27" r="2.4"/>'
      : '<path class="md-marco md-guiones" d="M8 6h32v38H8z"/><text x="24" y="32">?</text>');
  const ESTADO = e => (e === 1 ? 'abierta' : e === 0 ? 'cerrada' : 'sin decidir');
  XG.juego('md-puertas', {
    ini: p => ({ a: p.casos.map(() => -1) }), listo: s => s.a.every(x => x >= 0),
    ok: (s, p) => s.a.join() === p.va.join(), sol: p => ({ a: [...p.va] }),
    texto: p => p.casos.map((t, i) => `${t.split(' ')[0]}: ${ESTADO(p.va[i])}`).join(' · '),
    monta(stage, p, ui) {
      stage.innerHTML = `<div class="hj md-puertas"><div class="hj-esc">${p.casos.map((t, i) => `<button type="button" class="md-puerta" data-i="${i}"><svg viewBox="0 0 48 54" aria-hidden="true" focusable="false"></svg><span>${esc(t)}</span><i></i></button>`).join('')}${doc(p)}</div></div>`;
      const root = stage.firstChild, bs = [...root.querySelectorAll('.md-puerta')];
      const pinta = () => bs.forEach((b, i) => {
        const e = ui.s.a[i];
        b.querySelector('svg').innerHTML = PUERTA(e); b.querySelector('i').textContent = ESTADO(e);
        b.setAttribute('aria-label', `${p.casos[i]} Puerta ${ESTADO(e)}`);
      });
      root.addEventListener('click', ev => {
        const b = ev.target.closest('.md-puerta'); if (!b || ui.locked) return;
        const a = [...ui.s.a], i = +b.dataset.i; a[i] = a[i] === 1 ? 0 : 1; ui.set({ a }); XS.pop(); pinta();
      });
      pinta(); ui.nota('Toca una puerta para abrirla; otro toque la cierra.');
      return ok => califica(ui, p, ok, bs, () => ui.s.a.map((x, i) => x === p.va[i]), () => { ui.muestra({ a: [...p.va] }); pinta(); });
    },
  });

  // ------------------------------------------------------------------------------------------------- las causas
  const buenas = p => p.interruptores.map(x => (p.quiero.includes(x.efecto) ? 1 : 0));
  const mayus = t => t.charAt(0).toUpperCase() + t.slice(1);
  XG.juego('md-interruptor', {
    ini: p => ({ on: p.interruptores.map(() => 0) }), listo: s => s.on.some(Boolean),
    ok: (s, p) => s.on.join() === buenas(p).join(), sol: p => ({ on: buenas(p) }),
    texto: p => p.interruptores.filter(x => p.quiero.includes(x.efecto)).map(x => `If ${x.si}, ${x.efecto}.`).join(' '),
    monta(stage, p, ui) {
      stage.innerHTML = `<div class="hj md-causas"><div class="hj-esc"><div class="md-quiero"><small>Queremos que pase:</small>${p.quiero.map(q => `<p data-q="${esc(q)}"><i></i>${esc(mayus(q))}.</p>`).join('')}</div>${p.interruptores.map((x, i) => `<button type="button" class="md-llave" role="switch" aria-checked="false" data-i="${i}"><b aria-hidden="true"><i></i></b><span>If ${esc(x.si)}…</span><em></em></button>`).join('')}${doc(p)}</div></div>`;
      const root = stage.firstChild, bs = [...root.querySelectorAll('.md-llave')], metas = [...root.querySelectorAll('[data-q]')];
      const pinta = (revela = false) => {
        bs.forEach((b, i) => { b.setAttribute('aria-checked', !!ui.s.on[i]); b.querySelector('em').textContent = revela && ui.s.on[i] ? `→ ${p.interruptores[i].efecto}` : ''; });
        metas.forEach(m => m.classList.toggle('on', revela && p.interruptores.some((x, i) => ui.s.on[i] && x.efecto === m.dataset.q)));
      };
      root.addEventListener('click', ev => {
        const b = ev.target.closest('.md-llave'); if (!b || ui.locked) return;
        const on = [...ui.s.on], i = +b.dataset.i; on[i] = on[i] ? 0 : 1; ui.set({ on }); XS.tick(i * 3); pinta();
      });
      pinta(); ui.nota('Toca un interruptor para encender o apagar esa causa.');
      return ok => {
        const bien = () => ui.s.on.map((x, i) => x === buenas(p)[i]);
        pinta(true);
        // Solo se marcan las llaves que importan: las encendidas y las que debían estarlo.
        const marca = () => bs.forEach((b, i) => { b.classList.remove('hj-bien', 'hj-mal'); if (ui.s.on[i] || buenas(p)[i]) b.classList.add(bien()[i] ? 'hj-bien' : 'hj-mal'); });
        marca();
        if (ok) { XS.merge(); return ui.nota(p.bien); }
        XS.nope(); ui.nota(p.mira[bien().indexOf(false)], true);
        ui.espera(2600, () => { ui.muestra({ on: buenas(p) }); pinta(true); marca(); ui.nota(p.bien); });
      };
    },
  });

  // ------------------------------------------------------------------------------------------------- las mitades
  hilos('md-mitades', {
    destinos: p => p.destinos.length, rot: (p, i) => p.destinos[i],
    escena: p => `<div class="md-finales">${p.destinos.map((t, i) => `<div class="md-final" data-t="${i}" tabindex="0" role="button">… ${esc(t)}</div>`).join('')}</div>${doc(p)}`,
    ayuda: 'Tira un hilo desde cada condición hasta su resultado.',
  });

  // ------------------------------------------------------------------------------------------------- el camino
  // Las dos oraciones que se van armando: cada cruce pone su pedazo; un punto cierra la oración.
  const frase = (p, c) => p.cruces.map((x, i) => `${x.antes} ${c[i] >= 0 ? x.ramas[c[i]] : '___'}`.trim()).join(' ');
  XG.juego('md-camino', {
    ini: p => ({ c: p.cruces.map(() => -1) }), listo: s => s.c.every(x => x >= 0),
    ok: (s, p) => s.c.every((x, i) => x === p.cruces[i].va), sol: p => ({ c: p.cruces.map(x => x.va) }),
    texto: p => frase(p, p.cruces.map(x => x.va)),
    monta(stage, p, ui) {
      stage.innerHTML = `<div class="hj md-camino"><div class="hj-esc"><p class="md-frase" aria-live="polite"></p><ol>${p.cruces.map((x, i) => `<li data-i="${i}"><small>cruce ${i + 1}${x.antes ? ` · ${esc(x.antes)} …` : ''}</small><div>${x.ramas.map((r, k) => `<button type="button" class="md-rama" data-i="${i}" data-k="${k}" aria-pressed="false">${esc(r)}</button>`).join('')}</div></li>`).join('')}</ol>${doc(p)}</div></div>`;
      const root = stage.firstChild, lis = [...root.querySelectorAll('li')];
      const pinta = () => {
        root.querySelector('.md-frase').textContent = frase(p, ui.s.c);
        root.querySelectorAll('.md-rama').forEach(b => { const on = ui.s.c[+b.dataset.i] === +b.dataset.k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
        lis.forEach((li, i) => { li.classList.toggle('izq', ui.s.c[i] === 0); li.classList.toggle('der', ui.s.c[i] === 1); });
      };
      root.addEventListener('click', ev => {
        const b = ev.target.closest('.md-rama'); if (!b || ui.locked) return;
        const c = [...ui.s.c]; c[+b.dataset.i] = +b.dataset.k; ui.set({ c }); XS.tick(+b.dataset.i * 3); pinta();
      });
      pinta(); ui.nota('En cada cruce, toca el pedazo por donde sigue la oración.');
      return ok => califica(ui, p, ok, lis, () => ui.s.c.map((x, i) => x === p.cruces[i].va), () => { ui.muestra({ c: p.cruces.map(x => x.va) }); pinta(); });
    },
  });

  // ------------------------------------------------------------------------------------------------- al frente
  zonas('md-frente', {
    rot: (p, i) => `oración ${Math.floor(i / 3) + 1}, hueco ${i % 3 + 1}`,
    escena: p => `${p.activas.map((a, n) => `<div class="md-giro"><p class="md-activa"><span><small>quién</small>${esc(a.quien)}</span><span><small>hace</small>${esc(a.hace)}</span><span><small>qué</small>${esc(a.que)}</span></p><div class="md-pasiva">${[0, 1, 2].map(k => zona(n * 3 + k, String(k + 1), '', `oración ${n + 1}, hueco ${k + 1}`)).join('')}</div></div>`).join('')}${doc(p)}`,
    ayuda: 'Debajo de cada oración arma la misma idea en pasiva. Sobran fichas.',
  });

  // ------------------------------------------------------------------------------------------------- tapar a quien actúa
  toca('md-tapa', {
    modo: 'tacha', claves: p => p.lineas.flatMap((l, i) => l.map((_, k) => `${i}.${k}`)),
    texto: p => `Quien actúa: ${p.va.map(c => { const [i, k] = c.split('.'); return p.lineas[+i][+k].replace(/\.$/, ''); }).join(' · ')}`,
    escena: (p, T) => `<ul class="md-tapas">${p.lineas.map((l, i) => `<li>${l.map((t, k) => T(`${i}.${k}`, t)).join(' ')}</li>`).join('')}</ul>${doc(p)}`,
    ayuda: 'Toca un pedazo para taparlo; otro toque lo destapa.',
  });

  // ------------------------------------------------------------------------------------------------- la fábrica
  const MAQ = n => `<svg class="md-maq" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M7 16h34v24H7zM14 16V8h12v8"/><circle cx="24" cy="28" r="7"/><text x="24" y="32">${n}</text></svg>`;
  zonas('md-fabrica', {
    rot: (p, i) => `máquina ${i + 1}`,
    escena: p => `<ol class="md-banda">${Array.from({ length: p.estaciones }, (_, i) => `<li>${MAQ(i + 1)}${zona(i, 'paso', '', `máquina ${i + 1}`)}</li>`).join('')}</ol>${doc(p)}`,
    ayuda: 'La banda va de la máquina 1 hacia abajo. Pon en cada una su paso.',
  });

  return { DIB, dib, NIVELES, SEGURO, frase };
})();
;
//#archivo js/games/marca-mueve.js
// Lo que pasa en los ejercicios de tocar al comprobar (spec 2026-11-24-ejercicios-explora, «Al comprobar, la escena se mueve»). Se carga
// después de las escenas y lo usa XG.marca (logica-kit.js):
//   XG.MUEVE[nombre](K, p, on, f, st)  dibujo encima de la escena que ejecuta lo marcado; f va de 0 a 1.   st: los sitios
//   XG.PRUEBA[nombre](p, i)            la cuenta de ese sitio, que aparece debajo de su dato al revisarlo.
// Las dos son puras. Sin ellas, cada sitio marcado salta o se sacude al revisarse.
(() => {
  const R = Math.round, N = x => String(R(x * 100) / 100).replace('-', '−'), si = on => on.map((x, i) => (x ? i : -1)).filter(i => i >= 0);
  const paso = (f, k, n) => Math.max(0, Math.min(1, f * n - k));      // el turno k de n
  const mezcla = (a, b, f) => a + (b - a) * f, div = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return d; return n; };
  const onda = (K, p, on, f, st) => si(on).map((i, k, l) => { const q = paso(f, k * 0.25, l.length * 0.25 + 0.75); return q > 0 && q < 1 ? K.f(1 - q, K.c(st[i].x, st[i].y, 8 + q * 30, 'fn gr')) : ''; }).join('');
  onda.corta = true;   // no se repite con la respuesta buena
  // Una línea que crece por varios puntos.
  const crece = (K, P, f, cls) => { const L = P.slice(1).map((q, i) => Math.hypot(q[0] - P[i][0], q[1] - P[i][1])), T = L.reduce((a, b) => a + b, 0); let r = f * T; const out = [P[0]]; for (let i = 0; i < L.length && r > 0; i++) { const k = Math.min(1, r / (L[i] || 1)); out.push([mezcla(P[i][0], P[i + 1][0], k), mezcla(P[i][1], P[i + 1][1], k)]); r -= L[i]; } return out.length > 1 ? K.pl(out, cls) : ''; };
  const cae = (K, p, on, f, st) => si(on).map((i, k, l) => { const q = Math.min(1, paso(f, k * 0.6, l.length * 0.6 + 1)); return q > 0 && q < 1 ? K.f(q, K.r(st[i].x - st[i].w / 2, st[i].y - st[i].h / 2 - (1 - q) * 46, st[i].w, st[i].h, 'fa', 6)) : ''; }).join('');
  // Las seis caras de un molde: hacia dónde mira cada celda al doblar, y el orden en que se doblan.
  const neg = a => a.map(x => -x || 0);
  function dobla(cel) {
    const en = new Map(cel.map((c, i) => [c.join(), i])), out = Array(cel.length).fill(null), q = [0], orden = [];
    out[0] = { n: [0, 0, 1], r: [1, 0, 0], d: [0, -1, 0] };
    while (q.length) { const i = q.shift(), [c, g] = cel[i], { n, r, d } = out[i]; orden.push(i); for (const [dx, dy, o] of [[1, 0, { n: r, r: neg(n), d }], [-1, 0, { n: neg(r), r: n, d }], [0, 1, { n: d, r, d: neg(n) }], [0, -1, { n: neg(d), r, d: n }]]) { const j = en.get([c + dx, g + dy].join()); if (j != null && !out[j]) { out[j] = o; q.push(j); } } }
    return { n: out.map(x => x && x.n.join()), orden };
  }

  XG.MUEVE = {
    // La corriente avanza por lo que está cerrado; si llega, el bombillo prende.
    'prende-circuito'(K, p, on, f) {
      const rama = y => [[60, 86], [60, y], [178, y], [178, 86]], a = [on[0] && 46, on[1] && 126].filter(Boolean), pasa = a.length > 0;
      let h = crece(K, [[10, 86], [60, 86]], Math.min(1, f * 4), 'la gr');
      if (f > 0.25) for (const y of a) h += crece(K, rama(y), Math.min(1, (f - 0.25) * 2.5), 'la gr');
      if (pasa && f > 0.65) h += crece(K, [[178, 86], on[2] ? [284, 86] : [202, 86]], Math.min(1, (f - 0.65) * 4), 'la gr');
      const llega = pasa && on[2];
      return h + (f >= 0.9 ? (llega ? K.c(304, 86, 20, 'fop') + K.c(304, 86, 20, 'fo') + [0, 45, 90, 270, 315].map(g => K.l(...K.at(304, 86, 24, g), ...K.at(304, 86, 30, g), 'lo gr')).join('') : pasa ? K.t(212, 66, '✗', 'tf') : K.t(60, 70, '✗', 'tf')) : '');
    },
    // La aguja da dos vueltas y al final se lee cuántos favorables marcó.
    'ruleta-favorables': (K, p, on, f) => K.l(170, 104, ...K.at(170, 104, 48, 90 - f * 720), 'lf gr') + K.c(170, 104, f >= 1 ? 22 : 8, 'fc') + (f >= 1 ? K.t(170, 110, `${si(on).length}/${p.nums.length}`, 'b') : ''),
    'mayor-tramo'(K, p, on, f) { const x = i => 40 + i * 260 / (p.v.length - 1), y = n => 136 - n * 2.8; return si(on).map(i => crece(K, [[x(i), y(p.v[i])], [x(i + 1), y(p.v[i])], [x(i + 1), y(p.v[i + 1])]], f, 'lf gr d') + K.f(f, K.l(x(i), y(p.v[i]), x(i + 1), y(p.v[i + 1]), 'lf gr'))).join(''); },
    'prende-focos'(K, p, on, f) { const l = si(on), B = [16, 8, 4, 2, 1]; let s = 0; const h = l.map((i, k) => { const q = paso(f, k, l.length); s += q >= 1 ? B[i] : 0; return q > 0 ? [20, 60, 120, 160].map(g => K.l(...K.at(50 + i * 60, 60, 21, g), ...K.at(50 + i * 60, 60, 21 + 7 * q, g), 'lg')).join('') : ''; }).join(''); return h + K.t(330, 22, `van ${s}`, s === p.n ? 'b to' : 'b', 'end'); },
    'pinta-operacion': onda, 'pinta-negacion': onda, 'donde-alguien': onda, 'zonas-posibles': onda, 'pinta-tres': onda, 'cruce-sin-b': onda, 'rejilla-permitida': onda, 'ruletas-alguno': onda, 'cruce-numeros': onda, 'donde-pintura': onda,
    'vecinas-cara': (K, p, on, f, st) => { const a = st[p.letras.indexOf(p.de)]; return si(on).map(i => crece(K, [[a.x, a.y], [st[i].x, st[i].y]], f, 'lf d')).join(''); },
    'vista-frente': cae, 'vista-izquierda': cae, 'escalera-cuatro': cae,
    // La mitad dada se voltea sobre el espejo.
    'espejo-vertical': (K, p, on, f) => p.dada.map(i => { const c = i % p.c, r = Math.floor(i / p.c), x0 = 162 - (p.c - c) * 36 + 16, x1 = 178 + (p.c - 1 - c + 0.5) * 36, g = Math.cos(Math.PI * f), w = Math.max(1, 32 * Math.abs(g)), x = (x0 + x1) / 2 + (x0 - x1) / 2 * g; return K.r(x - w / 2, 14 + r * 36 + 2, w, 32, 'fn gr', 4); }).join(''),
    // La hoja se abre, primero hacia abajo y después hacia la derecha.
    'papel-abierto'(K, p, on, f) { const a = Math.min(1, f * 2), b = Math.max(0, f * 2 - 1), X = c => 190 + (c + 0.5) * 36, Y = c => 30 + (c + 0.5) * 36, y2 = mezcla(Y(p.f), Y(3 - p.f), a), x2 = mezcla(X(p.c), X(3 - p.c), b); return K.r(190, 30, 72 + 72 * b, 72 + 72 * a, 'fn gr', 2) + K.c(X(p.c), Y(p.f), 9, 'fn gr') + (a > 0.05 ? K.c(X(p.c), y2, 9, 'fn gr') : '') + (b > 0.05 ? K.c(x2, Y(p.f), 9, 'fn gr') + K.c(x2, Y(3 - p.f), 9, 'fn gr') : ''); },
    // Cada molde marcado se dobla cara por cara; si dos caen en el mismo sitio, se ve.
    'cierra-cubo': (K, p, on, f) => si(on).map(i => { const m = p.moldes[i], u = 19, w = Math.max(...m.map(c => c[0])) + 1, h = Math.max(...m.map(c => c[1])) + 1, x = 62 + (i % 3) * 108 - w * u / 2, y = 60 + Math.floor(i / 3) * 112 - h * u / 2, D = dobla(m), choca = k => D.n.some((z, j) => j !== k && z === D.n[k]), cierra = !D.n.some((_, k) => choca(k)); return D.orden.slice(0, Math.ceil(f * m.length)).map(k => K.r(x + m[k][0] * u, y + m[k][1] * u, u, u, f >= 1 ? (cierra ? 'fo' : choca(k) ? 'ff' : 'fa') : 'fa', 2)).join(''); }).join(''),
    // El modelo, girado hasta que coincide (o no) con cada mesa marcada.
    'misma-mesa': (K, p, on, f) => si(on).map(i => { const n = p.modelo.length, k = p.mesas[i].indexOf(p.modelo[0]), x = 90 + (i % 2) * 160, y = 170 + Math.floor(i / 2) * 106; return p.modelo.map((t, j) => { const [a, b] = K.at(x, y, 13, 90 - (j + k * f) * 360 / n); return K.t(a, b + 4, t, f >= 1 ? (p.mesas[i][(j + k) % n] === t ? 's to' : 's tf') : 's'); }).join(''); }).join(''),
    'giro-o-espejo': (K, p, on, f) => si(on).map(i => { const [g, v] = p.figs[i], u = 19, a = g * f * Math.PI / 180, cx = 62 + (i % 3) * 108, cy = 152 + Math.floor(i / 3) * 96, mx = (Math.max(...p.cel.map(c => c[0])) + 1) / 2, my = (Math.max(...p.cel.map(c => c[1])) + 1) / 2; return p.cel.map(([c, r]) => K.p([[c, r], [c + 1, r], [c + 1, r + 1], [c, r + 1]].map(([x, y]) => { const X = (x - mx) * u * 0.96, Y = (y - my) * u * 0.96; return [cx + X * Math.cos(a) - Y * Math.sin(a), cy + X * Math.sin(a) + Y * Math.cos(a)]; }), f >= 1 ? (v ? 'ff' : 'fo') : 'fn gr')).join(''); }).join(''),
    // Los caminos que se marcaron, de a uno.
    'palabra-camino'(K, p, on, f) { const u = 30, x0 = 170 - p.e * u / 2, y0 = 92, l = si(on); return l.map((i, k) => { let x = x0, y = y0; const P = [[x, y]]; for (const c of p.fichas[i]) { if (c === 'E') x += u; else y -= u; P.push([x, y]); } const q = paso(f, k, l.length); return q > 0 ? crece(K, P, q, `${['la', 'lg', 'lf', 'lo'][k % 4]} gr`) + (q >= 1 ? K.c(x, y, 5, x === x0 + p.e * u && y === y0 - p.n * u ? 'fo' : 'ff') : '') : ''; }).join(''); },
    'rombo-cuadras': (K, p, on, f, st) => { const A = st[p.A[1] * (p.c + 1) + p.A[0]]; return si(on).map(i => crece(K, [[A.x, A.y], [st[i].x, A.y], [st[i].x, st[i].y]], f, 'la')).join(''); },
    'dos-lados': (K, p, on, f, st) => si(on).map((i, k) => { const a = p.de - 1, d = (i - a + p.n) % p.n, s = d <= p.n / 2 ? 1 : -1, m = Math.min(d, p.n - d); return m ? crece(K, Array.from({ length: m + 1 }, (_, j) => { const q = st[(a + s * j + p.n * 2) % p.n]; return [170 + (q.x - 170) * 0.68, 108 + (q.y - 108) * 0.68]; }), f, k ? 'lg gr' : 'la gr') : ''; }).join(''),
    'piezas-diez'(K, p, on, f) { const s = si(on).reduce((a, i) => a + p.piezas[i], 0), w = Math.min(290, 290 * s * f / p.total); return K.r(25, 22, w, 16, 'fa') + K.t(330, 16, N(s * f), 's', 'end') + (f >= 1 ? K.l(25 + 2.9 * p.pct, 18, 25 + 2.9 * p.pct, 42, 'lo gr') + K.t(25 + 2.9 * p.pct, 54, `${p.pct} %`, 's to') : ''); },
    'donde-cabe'(K, p, on, f, st) { const u = st[1].x - st[0].x, l = si(on), k = Math.min(l.length - 1, Math.floor(f * l.length)), i = l[k], c = i % p.cols, r = Math.floor(i / p.cols), cabe = c + p.s <= p.cols && r + p.s <= p.filas; return f >= 1 ? '' : K.r(st[i].x - u / 2, st[i].y - u / 2, p.s * u, p.s * u, cabe ? 'fo' : 'ff', 4); },
    'tacha-cruz': (K, p, on, f, st) => { const a = st[p.si[0] * p.cols.length + p.si[1]]; return si(on).map(i => crece(K, [[a.x, a.y], [st[i].x, st[i].y]], f, 'lf d')).join(''); },
    'hueco-unico': (K, p, on, f, st) => { const n = p.cols.length, m = p.filas.length; return si(on).map(i => { const r = Math.floor(i / n), c = i % n, s = st[i]; return [st[r * n], st[r * n + n - 1], st[c], st[(m - 1) * n + c]].map(q => crece(K, [[s.x, s.y], [q.x, q.y]], f, 'lg d')).join(''); }).join(''); },
    // Cada letra viaja a su reflejo en la diagonal.
    'tabla-desigual': (K, p, on, f, st) => { const n = p.letras.length; return si(on).map(k => { const i = Math.floor(k / n), j = k % n, a = st[k], b = st[j * n + i]; return i === j || f >= 1 ? '' : K.t(mezcla(a.x, b.x, f), mezcla(a.y, b.y, f) + 6, p.tab[i][j], 'b tf'); }).join(''); },
  };

  const orden = t => [...t].sort().join(''), CAR = { promedio: d => N(d.reduce((a, b) => a + b, 0) / d.length), mediana: d => N([...d].sort((a, b) => a - b)[(d.length - 1) / 2]), moda: d => N([...d].sort((a, b) => d.filter(x => x === b).length - d.filter(x => x === a).length)[0]), suma: d => N(d.reduce((a, b) => a + b, 0)) };
  const fin = ms => ms.reduce(([x, y], [d, n]) => [x + ({ E: n, O: -n }[d] || 0), y + ({ N: n, S: -n }[d] || 0)], [0, 0]);
  XG.PRUEBA = {
    'toca-primos': (p, i) => { const n = p.nums[i]; return n === 1 ? 'un divisor' : div(n) === n ? `1 · ${n}` : `${div(n)} · ${n / div(n)}`; },
    'siete-veces': (p, i) => { const n = p.nums[i], s = Math.floor(n / 10) + n % 10; return `${p.k} · ${s} = ${p.k * s}`; },
    'x-consigo': (p, i) => `da ${N(p.f(p.nums[i], p.nums[i]))}`,
    'tumba-todos': (p, i) => `${p.a}: ${p.nums[i] % p.a ? 'no' : 'sí'} · ${p.b}: ${p.nums[i] % p.b ? 'no' : 'sí'}`,
    'enteros-entre': (p, i) => `da ${N(p.g(p.nums[i]))}`,
    'precio-posible': (p, i) => { const n = p.nums[i], m = (p.a + p.b) / 2; return n <= p.a || n >= p.b ? 'no está entre' : n === m ? 'igual de los dos' : n < m ? 'más del barato' : 'más del caro'; },
    'cifra-que-falta': (p, i) => { const n = p.a.replace(/\D/g, '') * 10 + i; return n % p.by ? `sobra ${n % p.by}` : 'exacta'; },
    'tabla-criterios': (p, i) => { const m = p.c.length, n = p.f[Math.floor(i / m)], d = p.c[i % m]; return n % d ? `sobra ${n % d}` : `da ${n / d}`; },
    'tabla-desigual': (p, i) => { const n = p.letras.length, a = p.tab[Math.floor(i / n)][i % n], b = p.tab[i % n][Math.floor(i / n)]; return a === b ? `${a} = ${b}` : `${a} ≠ ${b}`; },
    'tabla-diferencia': (p, i) => String(Math.abs(Math.floor(i / 6) - i % 6)),
    'mismo-residuo': (p, i) => `deja ${((p.nums[i] % p.c) + p.c) % p.c}`,
    'regla-todos': (p, i) => p.e.map(([a]) => `${a} → ${N(p.casos[i].f(a))}`).join(' · '),
    'mismo-sabor': (p, i) => { const a = p.jarras[i][0] * p.modelo[1], b = p.jarras[i][1] * p.modelo[0]; return `${a} ${a === b ? '=' : '≠'} ${b}`; },
    'compara-porciento': (p, i) => `${N(p.grupos[i][0] / p.grupos[i][1] * 100)} %`,
    'pasan-porciento': (p, i) => { const [a, b] = p.fichas[i].match(/\d+/g); return `${N(a / b * 100)} %`; },
    'mismo-final': (p, i) => { const v = [100]; p.caminos[i].forEach(k => v.push(v.at(-1) * (1 + k / 100))); return v.map(N).join(' → '); },
    'mayor-tramo': (p, i) => { const c = (p.v[i + 1] - p.v[i]) / p.v[i] * 100; return `${c >= 0 ? '+' : ''}${N(R(c * 10) / 10)} %`; },
    'mismo-destino': (p, i) => { const [x, y] = fin(p.listas[i]), l = [x && `${Math.abs(x)}${x > 0 ? 'E' : 'O'}`, y && `${Math.abs(y)}${y > 0 ? 'N' : 'S'}`].filter(Boolean); return `queda en ${l.join(' y ') || 'A'}`; },
    'palabras-distintas': (p, i) => orden(p.fichas[i]), 'mismo-grupo': (p, i) => orden(p.fichas[i]),
    'dato-exagerado': (p, i) => `${CAR[p.fichas[i]](p.d)} → ${CAR[p.fichas[i]](p.e)}`,
    'donde-pintura': (p, i) => String(1 + [Math.floor(i / p.n), i % p.n].filter(k => k === 0 || k === p.n - 1).length),
  };
})();
;
//#archivo js/games/rotula-mueve.js
// Lo que pasa en los ejercicios de arrastrar fichas al comprobar (spec 2026-11-24-ejercicios-explora, «Al comprobar, las fichas se mueven»).
// Lo usa XG.rotula (figura-kit.js):
//   XG.ROTULA[nombre](K, p, v, f)   dibujo encima de la escena que ejecuta lo puesto; v: la ficha de cada lugar; f de 0 a 1
//   XG.ORDEN[nombre]                en qué orden se revisan los lugares, si no es el de siempre
//   XG.cadena(ops, v)               lo que da la cuenta con las fichas puestas («9», «·», «8», «=»), o null si no hay cuenta
// Todo es puro.
(() => {
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
  const num = s => { const m = /^(−?\d+(?:\.\d+)?)(?:\/(\d+))?$/.exec(String(s).replace('-', '−')); if (!m) return null; const a = +m[1].replace('−', '-'), b = +(m[2] || 1); return Number.isInteger(a) ? [a, b] : [Math.round(a * 1000), 1000 * b]; };
  const red = ([a, b]) => { const g = mcd(a, b) || 1; return b / g < 0 ? [-a / g, -b / g] : [a / g, b / g]; };
  const esc = r => { const [a, b] = red(r); return (b === 1 ? String(a) : `${a}/${b}`).replace('-', '−'); };
  XG.cadena = (ops, v) => {
    const k = ops?.indexOf('=') ?? -1; if (k < 1 || ops.slice(0, k).some(o => !['·', '+', '−', '÷'].includes(o)) || (ops.slice(0, k).some(o => '·÷'.includes(o)) && ops.slice(0, k).some(o => '+−'.includes(o)))) return null;
    const n = v.slice(0, k + 1).map(num); if (n.some(x => !x)) return null;
    let r = n[0];
    for (let i = 0; i < k; i++) { const [a, b] = r, [c, d] = n[i + 1], o = ops[i]; if (o === '÷' && !c) return null; r = red(o === '·' ? [a * c, b * d] : o === '÷' ? [a * d, b * c] : o === '+' ? [a * d + c * b, b * d] : [a * d - c * b, b * d]); }
    const tx = s => String(s).replace('−', '-').replace(/^(-?\d+)\/(\d+)$/, '\\tfrac{$1}{$2}'), par = s => (s.startsWith('-') ? `(${s})` : s);
    return { en: k + 1, t: esc(r), tex: `$${v.slice(0, k + 1).map((x, i) => (i ? ` ${{ '·': '\\cdot', '÷': '\\div', '−': '-', '+': '+' }[ops[i - 1]]} ${par(tx(x))}` : tx(x))).join('')} = ${tx(esc(r))}$` };
  };
  const mezcla = (a, b, f) => a + (b - a) * f, paso = (f, k, n) => Math.max(0, Math.min(1, f * n - k));
  const crece = (K, [a, b], [c, d], f, cls) => (f > 0 ? K.l(a, b, mezcla(a, c, f), mezcla(b, d, f), cls) : '');
  const marco = (K, x, q) => (q > 0 && q < 1 ? K.r(x - 28, 38, 56, 138 * Math.min(1, q * 1.4), 'fn gr', 10) : '');
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−'), V = s => +String(s).replace('−', '-');

  XG.ORDEN = { 'desde-el-final': [1, 0], 'deshace-operador': [1, 0], 'llena-encuesta': [1, 0, 2, 3], 'arbol-operador': [0, 1, 2], 'suma-con-letras': [0, 1, 2] };
  XG.ROTULA = {
    // Los resultados suben por el árbol.
    'arbol-operador': (K, p, v, f) => [[90, 1], [250, 1]].map(([x]) => crece(K, [x - 32, 140], [x - 10, 116], paso(f, 0, 2), 'la gr') + crece(K, [x + 32, 140], [x + 10, 116], paso(f, 0, 2), 'la gr')).join('') + crece(K, [100, 76], [150, 48], paso(f, 1, 2), 'lg gr') + crece(K, [240, 76], [190, 48], paso(f, 1, 2), 'lg gr'),
    'arbol-primos': (K, p, v, f) => { const l = [[131, 30, 58], [178, 76, 108], [226, 126, 158]], d = [+p.n, V(v[1]), V(v[3])]; return l.map(([x, a, y], i) => { const q = paso(f, i, 3), ok = V(v[2 * i]) * V(v[2 * i + 1]) === d[i]; return crece(K, [x - 8, a], [x - 38, y - 20], q, 'la gr') + crece(K, [x + 8, a], [x + 38, y - 20], q, 'la gr') + (q >= 1 ? K.t(i < 2 ? [215, 263][i] : 148, [62, 112, 162][i], `${v[2 * i]} · ${v[2 * i + 1]} ${ok ? '=' : '≠'} ${d[i]}`, ok ? 's to' : 's tf', i < 2 ? 'start' : 'end') : ''); }).join(''); },
    'arbol-bolsa': (K, p, v, f) => crece(K, [82, 103], [126, 58], paso(f, 0, 2), 'lf gr') + crece(K, [82, 103], [126, 148], paso(f, 0, 2), 'la gr') + [[58, 36], [58, 80], [148, 126], [148, 170]].map(([a, b], i) => crece(K, [150, a], [206, b], paso(f, 1, 2), i % 2 ? 'la gr' : 'lf gr')).join(''),
    // Cada círculo suma lo que tiene adentro.
    'tres-circulos'(K, p, v, f) { const [ab, ac, bc, a, b, c] = v.map(V), z = V(p.c), s = [a + ab + ac + z, b + ab + bc + z, c + ac + bc + z]; return [[138, 66, 'la'], [202, 66, 'lg'], [170, 120, 'lf']].map(([x, y, l], i) => K.arc(x, y, 54, 90, 90 + 359 * paso(f, i, 3), `${l} gr`)).join('') + [[76, 40, 'end'], [264, 40, 'start'], [232, 178, 'start']].map(([x, y, q], i) => (paso(f, i, 3) >= 1 ? K.t(x, y, `suma ${s[i]}`, 's', q) : '')).join(''); },
    'llena-encuesta': (K, p, v, f) => [1, 0, 2, 3].map((i, k) => { const q = paso(f, k, 4), [x, y] = [[98, 92], [170, 92], [242, 92], [46, 154]][i]; return q > 0 && q < 1 ? K.f(1 - q, K.c(x, y, 14 + 30 * q, 'fn gr')) : ''; }).join('') + K.t(316, 168, `van ${[1, 0, 2, 3].reduce((s, i, k) => s + (paso(f, k, 4) >= 1 ? V(v[i]) : 0), 0)}`, 's', 'end'),
    // La fila del primero y la columna del segundo se cruzan.
    'lee-operacion'(K, p, v, f) { const L = p.letras, par = [['q', 's'], ['s', 'q'], ['r', v[2]]], n = L.length; return par.map(([a, b], k) => { const q = paso(f, k, 3); if (q <= 0 || (q >= 1 && k < 2)) return ''; const x = 46 + L.indexOf(b) * 32, y = 46 + L.indexOf(a) * 34; return crece(K, [30, y], [x, y], Math.min(1, q * 2), 'lg gr') + crece(K, [x, 28], [x, y], Math.max(0, q * 2 - 1), 'la gr') + (q > 0.95 ? K.c(x, y, 13, 'fn gr') : ''); }).join(''); },
    'cadena-en-tabla'(K, p, v, f) { const L = p.letras, o = (a, b) => p.tab[L.indexOf(a)][L.indexOf(b)], par = [['t', 'u'], [o('t', 'u'), 'v'], ['u', 'v'], ['t', o('u', 'v')], [v[2], 'u']]; return par.map(([a, b], k) => { const q = paso(f, k, 5); if (q <= 0 || (q >= 1 && k < 4)) return ''; const x = 46 + L.indexOf(b) * 32, y = 46 + L.indexOf(a) * 38; return crece(K, [30, y], [x, y], Math.min(1, q * 2), 'lg gr') + crece(K, [x, 28], [x, y], Math.max(0, q * 2 - 1), 'la gr') + (q > 0.9 ? K.c(x, y, 13, 'fn gr') : ''); }).join(''); },
    // Las columnas se operan con las cifras puestas.
    'suma-con-letras': (K, p, v, f) => marco(K, 206, paso(f, 0, 2)) + marco(K, 146, paso(f, 1, 2)) + (f >= 1 ? K.t(330, 158, `da ${10 * V(v[2]) + 8 + 40 + V(v[0])}`, 'b', 'end') : ''),
    'resta-con-letras': (K, p, v, f) => marco(K, 206, paso(f, 0, 2)) + marco(K, 146, paso(f, 1, 2)) + (f >= 1 ? K.t(330, 158, `da ${N(70 + V(v[0]) - 10 * V(v[1]) - 8)}`, 'b', 'end') : ''),
    'producto-con-letras': (K, p, v, f) => crece(K, [140, 80], [100, 80], paso(f, 0, 2), 'lg gr') + crece(K, [140, 72], [62, 72], paso(f, 1, 2), 'la gr') + (f >= 1 ? K.t(330, 64, `${v[1]}${p.u} × ${p.k} = ${(10 * V(v[1]) + V(p.u)) * p.k}`, 's', 'end') : ''),
    // Se comprueba hacia adelante con lo que puso.
    'desde-el-final'(K, p, v, f) { const g = p.s.map(t => { const [a, b] = t.match(/(\d+)\/(\d+)/).slice(1).map(Number); return (b - a) / b; }), r = [V(v[0]) * g[0], V(v[1]) * g[1]]; return [[46, 170], [170, 297]].map(([a, b], i) => { const q = paso(f, i, 2), x = mezcla(a, b, q); return q > 0 && q < 1 ? K.c(x, 70, 7, 'fA') : q >= 1 ? K.t((a + b) / 2, 92, `da ${N(r[i])}`, r[i] === (i ? V(p.queda) : V(v[1])) ? 's to' : 's tf') : ''; }).join(''); },
    'deshace-operador'(K, p, v, f) { const k = p.s.map(t => +t.match(/\d+/)[0]), r = [V(v[0]) * k[0] + 3, V(v[1]) * k[1] + 3]; return [[44, 170], [170, 298]].map(([a, b], i) => { const q = paso(f, i, 2), x = mezcla(a, b, q); return q > 0 && q < 1 ? K.c(x, 62, 7, 'fA') : q >= 1 ? K.t((a + b) / 2, 86, `da ${N(r[i])}`, r[i] === (i ? V(p.sale) : V(v[1])) ? 's to' : 's tf') : ''; }).join(''); },
    // Se tachan parejas desde los extremos hasta el del medio.
    'ordena-centro'(K, p, v, f) { const n = p.d.length, m = (n - 1) / 2, X = i => 170 + (i - m) * 47; let h = ''; for (let k = 0; k < m; k++) { const q = paso(f, k, m); for (const i of [k, n - 1 - k]) h += crece(K, [X(i) - 17, 92], [X(i) + 17, 60], q, 'lf gr'); } return h + (f >= 1 ? K.c(X(m), 76, 25, 'fn gr') + K.l(170, 102, 170, 116, 'lo gr') : ''); },
    'tabla-edades': (K, p, v, f) => [66, 120].map((y, i) => [196, 290].map((x, j) => crece(K, [130, y + 24], [x, y + 24], paso(f, i * 2 + j, 4), j ? 'lg' : 'la')).join('')).join(''),
    'cadena-todos': (K, p, v, f) => [[148, 46, 'lf'], [126, 74, 'la'], [106, 100, 'lg']].map(([y, r, l], k) => K.arc(130, y, r, 90, 90 + 359 * paso(f, k, 3), `${l} gr`)).join(''),
    'suma-letras'(K, p, v, f) { const n = p.w.length, s = v.slice(0, n).reduce((a, x, i) => a + (paso(f, i, n) >= 1 ? V(x) : 0), 0); return Array.from({ length: n }, (_, i) => { const q = paso(f, i, n); return q > 0 && q < 1 ? K.c(mezcla(40 + i * 62, 40 + n * 62 + 12, q), 60, 6, 'fA') : ''; }).join('') + K.t(40 + n * 62 + 12, 26, `van ${s}`, 's'); },
    'pasos-despeje': (K, p, v, f) => [0, 1, 2].map(i => crece(K, [282, 30 + i * 50], [282, 66 + i * 50], paso(f, i, 3), 'la gr')).join(''),
    'ciclo-ultima': (K, p, v, f) => [0, 1, 2, 3].map(i => { const q = paso(f, i, 4), a = 28 + i * 56; return q > 0 && q < 1 ? K.t(mezcla(a, a + 56, q), 58 - 14 * Math.sin(Math.PI * q), '× 2', 's ta') : ''; }).join(''),
  };
})();
;
//#archivo js/games/geo-kit.js
// Piezas de dibujo de los juegos de geometría del Preuniversitario UdeA (spec 2026-11-18-preuda-geometria). Va después
// de kit.js. Los ángulos van en grados, en sentido antihorario desde la derecha, como en el cuaderno.
const GEO = (() => {
  const rad = d => d * Math.PI / 180;
  // Punto a distancia r de (x, y) en la dirección d.
  const at = (x, y, r, d) => [x + r * Math.cos(rad(d)), y - r * Math.sin(rad(d))];
  // Dirección (0 a 360) en la que queda (x, y) visto desde (x0, y0).
  const angOf = (x0, y0, x, y) => (Math.atan2(y0 - y, x - x0) * 180 / Math.PI + 360) % 360;
  const snap = (v, s) => Math.round(v / s) * s;
  // Sector de a0 a a1 (a0 < a1) con su medida escrita afuera: así se «ve» un ángulo.
  function wedge(p, C, x, y, r, a0, a1, col, label, lr) {
    if (a1 - a0 < 0.5) return;
    const c = p.color(col); c.setAlpha(80);
    p.noStroke(); p.fill(c); p.arc(x, y, 2 * r, 2 * r, -rad(a1), -rad(a0), p.PIE);
    p.noFill(); p.stroke(col); p.strokeWeight(2); p.arc(x, y, 2 * r, 2 * r, -rad(a1), -rad(a0));
    if (label != null) { const [lx, ly] = at(x, y, lr ?? r + 15, (a0 + a1) / 2); TK.label(p, C, String(label), lx, ly, col, 13, 64); }
  }
  // Recta que pasa por (x, y) con dirección d, de largo 2·len.
  function line(p, x, y, len, d, col, w = 3) { const [a, b] = at(x, y, len, d), [c, e] = at(x, y, len, d + 180); p.stroke(col); p.strokeWeight(w); p.line(a, b, c, e); }
  // Manija para arrastrar: un punto con aro.
  function knob(p, C, x, y, col) { p.stroke(col); p.strokeWeight(3); p.fill(C.cream); p.circle(x, y, 22); }
  return { rad, at, angOf, snap, wedge, line, knob };
})();
;
//#archivo js/games/ari-kit.js
// Guías de los juegos de los mundos propios de Aritmética (spec 2026-12-01-aritmetica-mundos). Un juego nuevo llama
// ariGuia(nombre, armazón) con 'figura', 'rotula', 'tiros' o 'marca' (GUIDE_ARMAZON, js/guia.js). Suelto, el juego se
// carga antes que guia.js y la guía queda anotada en ARI_GUIAS; en la app publicada llega después y se pone de una vez.
const ARI_GUIAS = {};
const ariGuia = (nombre, armazon) => {
  if (typeof GUIDES !== 'undefined' && typeof GUIDE_ARMAZON !== 'undefined') GUIDES[nombre] = GUIDE_ARMAZON[armazon];
  else ARI_GUIAS[nombre] = armazon;
};
;
//#archivo js/games/ari-escena-operar.js
// Juegos del mundo ari-operar «Operaciones con Naturales» (spec 2026-12-01-aritmetica-mundos): bloques de diez, rectas,
// columnas, rectángulos, platos y cajas. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo
// que se eligió. Armazones de figura-kit.js, conteo-escena.js (XG.cuenta) y proposiciones-escena.js (XG.renglones, XG.frases).
// Valor posicional y redondeo
//   op-bloques-arma     { n, dado }                  v { c, d, u }  centenas, decenas y unidades
//   op-escribe-numero   { frase: [renglones], metas, fichas, mira, ok }   cifras en su puesto (cinco puestos)
//   op-toca-valor       { cifra, vale, nums }        se tocan los números donde la cifra vale eso
//   op-signo-orden      { pares: [[a, b]], metas, fichas, mira, ok }      < > =
//   op-ubica-numero     { n, min, max, paso }        v { v }  el número en la recta
//   op-redondea-marca   { n, a, min, max }           v { v }  la marca a la que se redondea
//   op-se-redondea      { a, r, nums }               se tocan los que se redondean a r
//   op-lanza-redondeo   { tiros: [{ q, n, a, base }] }
//   op-estima-compra    XG.cuenta { precios: [[nombre, valor]], et, ops, metas, fichas, mira, ok }
// Sumar y restar
//   op-junta-bloques    { a, b }   v { d, u }        op-quita-bloques  { a, b }   v { d, u }
//   op-columna-suma     { a, b, metas, … }           op-columna-resta  { a, b, metas, … }
//   op-familia-cuentas  XG.frases                    op-ajusta-salto   { a, b, r }  v { k }
//   op-saltos-completar { pts: [4 números], metas, … }                    op-cuanto-falta   { tiros: [{ q, de, a }] }
// Multiplicar
//   op-rectangulo       { n }  v { c, f }            op-misma-cantidad  XG.frases
//   op-parte-rectangulo { a, corte: [x, y], metas }  op-cuadros-cuatro  { a: [d, u], b: [d, u], metas }
//   op-corre-lugares    { n, por }  v { k }          op-columna-producto { a, b, metas }
//   op-pareja-facil     XG.cuenta { nums }           op-tiro-total      { tiros: [{ q, f, c }] }
// Dividir
//   op-reparte-platos   { total, n, cosa }  v { q }  op-llena-cajas     { total, caja, cosa }  v { c }
//   op-arma-igualdad    { total, d, metas }          op-residuos-valen  { d, nums }
//   op-numero-escondido { d, c, r, max }  v { n }    op-division-larga  { D, d, metas }
//   op-que-sobra        XG.renglones                 op-saltos-resto    { tiros: [{ q, D, d }] }
// Orden de las operaciones
//   op-primero-toca     { expr, va: [k], mira, ok }  op-por-capas       XG.renglones { expr }
//   op-signos-recibo    { paga, n, precio, extra, metas }                 op-baldosas-potencia { cuenta, n, trampas }  v { s }
//   op-pon-signos       { nums, meta, metas }        op-mismo-valor     XG.frases
//   op-tiro-orden       { tiros: [{ q, e, r, err }] }
{
  const R = Math.round;
  const mil = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');           // 25 000
  const mt = n => mil(n).replace(/ /g, '\\,');                                // lo mismo en TeX
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const rotula = (nombre, d) => { XG.rotula(nombre, { fichas: p => p.fichas, metas: p => p.metas, aviso: avisa, bien: p => p.ok, texto: p => p.metas.join(', '), ...d }); ariGuia(nombre, 'rotula'); };
  const figura = (nombre, d) => { XG.figura(nombre, d); ariGuia(nombre, 'figura'); };
  const marca = (nombre, d) => { XG.marca(nombre, d); ariGuia(nombre, 'marca'); };
  const tiros = (nombre, d) => { XG.tiros(nombre, d); ariGuia(nombre, 'tiros'); };
  // Piezas: una barra vale 10 y un cuadrito vale 1.
  const barra = (K, x, y, h, cls = 'fa', w = 7) => K.r(x, y, w, h, cls, 1) + Array.from({ length: 9 }, (_, i) => K.l(x, y + (i + 1) * h / 10, x + w, y + (i + 1) * h / 10, 'lm')).join('');
  const equis = (K, x, y, w, h) => K.l(x, y, x + w, y + h, 'lf gr') + K.l(x + w, y, x, y + h, 'lf gr');

  // ================================================================================================ valor posicional y redondeo
  const vale = v => 100 * v.c + 10 * v.d + v.u;
  figura('op-bloques-arma', {
    ini: () => ({ c: 0, d: 0, u: 0 }),
    manijas: () => [{ k: 'c', min: 0, max: 9, paso: 1, et: 'placas de cien' }, { k: 'd', min: 0, max: 9, paso: 1, et: 'barras de diez' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'cuadritos sueltos' }],
    ok: (v, p) => v.c === Math.floor(p.n / 100) && v.d === Math.floor(p.n / 10) % 10 && v.u === p.n % 10,
    sol: p => ({ c: Math.floor(p.n / 100), d: Math.floor(p.n / 10) % 10, u: p.n % 10 }),
    texto: p => `${Math.floor(p.n / 100)} centenas, ${Math.floor(p.n / 10) % 10} decenas y ${p.n % 10} unidades: $${p.n}$`,
    alto: () => 290, ms: 1200, pie: 'Mueve las tres perillas.',
    dib(v, K, p, f) {
      let h = '';
      for (let i = 0; i < R(v.c); i++) { const x = 8 + (i % 5) * 40, y = 10 + Math.floor(i / 5) * 40; h += K.r(x, y, 34, 34, 'fg', 2) + [1, 2, 3].map(j => K.l(x + j * 8.5, y, x + j * 8.5, y + 34, 'lm') + K.l(x, y + j * 8.5, x + 34, y + j * 8.5, 'lm')).join(''); }
      for (let i = 0; i < R(v.d); i++) h += barra(K, 214 + i * 9.5, 10, 74, 'fa', 6);
      for (let i = 0; i < R(v.u); i++) h += K.r(305 + (i % 3) * 11, 10 + Math.floor(i / 3) * 12, 8, 8, 'ff', 1);
      h += K.t(104, 108, 'cientos', 's tg') + K.t(254, 108, 'dieces', 's ta') + K.t(318, 108, 'unos', 's tf');
      const n = R(v.c) * 100 + R(v.d) * 10 + R(v.u);
      return h + K.f(f, K.t(170, 138, `${R(v.c) * 100} + ${R(v.d) * 10} + ${R(v.u)} = ${mil(n)}`, `b ${n === p.n ? 'to' : 'tg'}`));
    },
    lee: v => `$${v.c * 100} + ${v.d * 10} + ${v.u} = ${mt(vale(v))}$`,
    aviso: (v, p) => p.trampas?.[vale(v)] || `Armaste ${mil(vale(v))}: es ${vale(v) > p.n ? 'más' : 'menos'} de lo pedido. Diez barras de diez se cambian por una placa de cien.`,
    bien: v => `${v.c} centenas, ${v.d} decenas y ${v.u} unidades son ${mil(vale(v))}.`,
  });

  const PUESTOS = [['dec.', 'de mil'], ['unid.', 'de mil'], ['', 'cent.'], ['', 'dec.'], ['', 'unid.']];
  rotula('op-escribe-numero', {
    slots: () => [0, 1, 2, 3, 4].map(i => ({ x: 46 + i * 62, y: 112, w: 50, h: 42 })), alto: () => 140, texto: p => p.metas.join(''),
    fondo: (K, p, f) => p.frase.map((t, i) => K.t(170, 20 + i * 22, t, 'ta')).join('') + PUESTOS.map(([a, b], i) => K.t(46 + i * 62, 68, a, 's tm') + K.t(46 + i * 62, 83, b, 's tm')).join('')
      + K.f(f, K.l(145, 62, 145, 138, 'la d')),
  });

  const veces = (n, c, v) => Math.floor(n / (v / c)) % 10 === c;
  marca('op-toca-valor', {
    sitios: p => p.nums.map((_, i) => ({ x: 62 + (i % 3) * 108, y: 62 + Math.floor(i / 3) * 60, w: 96, h: 46 })),
    cara: (K, p, i) => K.t(62 + (i % 3) * 108, 68 + Math.floor(i / 3) * 60, mil(p.nums[i]), 'b'), alto: p => 36 + Math.ceil(p.nums.length / 3) * 60,
    fondo: (K, p) => K.t(170, 22, `¿Dónde el ${p.cifra} vale ${mil(p.vale)}?`, 'ta'), sol: p => idx(p.nums.length, i => veces(p.nums[i], p.cifra, p.vale)),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && !veces(p.nums[k], p.cifra, p.vale));
      return i < 0 ? `Falta otro: busca el ${p.cifra} contando los puestos desde la derecha.` : `En ${mil(p.nums[i])} el ${p.cifra} no vale ${mil(p.vale)}: cuenta su puesto desde la derecha.`;
    },
    bien: p => `En todos esos, el ${p.cifra} está en el puesto que lo hace valer ${mil(p.vale)}.`, texto: p => p.nums.filter(n => veces(n, p.cifra, p.vale)).map(mil).join('; '), pie: 'Toca todos los que cumplen.',
  });

  rotula('op-signo-orden', {
    slots: p => p.pares.map((_, i) => ({ x: 170, y: 32 + i * 54, w: 50, h: 42 })), alto: p => p.pares.length * 54 + 8,
    texto: p => p.pares.map(([a, b], i) => `${a} ${p.metas[i]} ${b}`).join('; '),
    fondo: (K, p, f) => p.pares.map(([a, b], i) => K.t(134, 38 + i * 54, a, 'b', 'end') + K.t(206, 38 + i * 54, b, 'b', 'start') + K.f(f, K.l(40, 58 + i * 54, 300, 58 + i * 54, 'ls'))).join(''),
  });

  const rx = (v, p) => 30 + (v - p.min) / (p.max - p.min) * 280;
  const recta = (K, p, y, paso, rot) => {
    let h = K.l(18, y, 322, y, 'lm');
    for (let q = p.min; q <= p.max; q += paso) h += K.l(rx(q, p), y - 7, rx(q, p), y + 7, 'lm') + (rot(q) ? K.t(rx(q, p), y + 30, mil(q), 's') : '');
    return h;
  };
  figura('op-ubica-numero', {
    ini: p => ({ v: p.min }),
    manijas: p => [{ k: 'v', min: p.min, max: p.max, paso: p.paso, en: v => [rx(v.v, p), 90], de: x => p.min + (x - 30) / 280 * (p.max - p.min) }],
    ok: (v, p) => v.v === p.n, sol: p => ({ v: p.n }),
    texto: p => `$${mt(p.n)}$ queda ${(p.n - p.min) / p.paso} marcas después de $${mt(p.min)}$`,
    alto: () => 168, ms: 1200, pie: 'Arrastra el punto que brilla.',
    dib(v, K, p, f) {
      let h = K.t(170, 30, `Ubica el ${mil(p.n)}`, 'b ta') + recta(K, p, 90, p.paso, q => q === p.min || q === p.max);
      if (f > 0) {
        const x = rx(p.min, p) + (rx(v.v, p) - rx(p.min, p)) * Math.min(1, f), bien = v.v === p.n;
        h += K.l(rx(p.min, p), 66, x, 66, `${bien ? 'lo' : 'lg'} gr`);
        if (f >= 1) h += K.t(Math.max(62, Math.min(278, rx(v.v, p))), 152, `ahí va el ${mil(v.v)}`, `s ${bien ? 'to' : 'tg'}`);
      }
      return h;
    },
    aviso: (v, p) => `Ahí está el ${mil(v.v)}, ${v.v < p.n ? 'antes' : 'después'} de lo pedido. Mira cuánto vale cada marca entre ${mil(p.min)} y ${mil(p.max)}.`,
    bien: (v, p) => `Cada marca vale ${mil(p.paso)}: contando desde ${mil(p.min)} se llega a ${mil(p.n)}.`,
  });

  const red = (n, a) => Math.floor((n + a / 2) / a) * a;
  figura('op-redondea-marca', {
    ini: p => ({ v: p.min }),
    manijas: p => [{ k: 'v', min: p.min, max: p.max, paso: p.a, en: v => [rx(v.v, p), 94], de: x => p.min + (x - 30) / 280 * (p.max - p.min) }],
    ok: (v, p) => v.v === red(p.n, p.a), sol: p => ({ v: red(p.n, p.a) }),
    texto: p => `$${mt(p.n)} \\approx ${mt(red(p.n, p.a))}$`,
    alto: () => 170, ms: 1200, pie: 'Arrastra el punto hasta la marca.',
    dib(v, K, p, f) {
      const x = rx(p.n, p);
      let h = recta(K, p, 94, p.a, () => true) + K.t(Math.max(40, Math.min(300, x)), 28, mil(p.n), 'b tg') + K.l(x, 38, x, 80, 'lg') + K.c(x, 80, 4, 'fG');
      if (f > 0) {
        const bien = v.v === red(p.n, p.a);
        h += K.l(x, 60, x + (rx(v.v, p) - x) * Math.min(1, f), 60, `${bien ? 'lo' : 'lf'} gr`);
        if (f >= 1) h += K.t(170, 154, `de ${mil(p.n)} a ${mil(v.v)} hay ${mil(Math.abs(p.n - v.v))}`, `s ${bien ? 'to' : 'tf'}`);
      }
      return h;
    },
    aviso: (v, p) => `Hasta ${mil(v.v)} hay ${mil(Math.abs(p.n - v.v))} de distancia. Hay una marca más cercana a ${mil(p.n)}.`,
    bien: (v, p) => `${mil(v.v)} es la marca más cercana: está a solo ${mil(Math.abs(p.n - v.v))} de ${mil(p.n)}.`,
  });

  marca('op-se-redondea', {
    sitios: p => p.nums.map((_, i) => ({ x: 62 + (i % 3) * 108, y: 62 + Math.floor(i / 3) * 60, w: 96, h: 46 })),
    cara: (K, p, i) => K.t(62 + (i % 3) * 108, 68 + Math.floor(i / 3) * 60, mil(p.nums[i]), 'b'), alto: p => 36 + Math.ceil(p.nums.length / 3) * 60,
    fondo: (K, p) => K.t(170, 22, `Los que se redondean a ${mil(p.r)}`, 'ta'), sol: p => idx(p.nums.length, i => red(p.nums[i], p.a) === p.r),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && red(p.nums[k], p.a) !== p.r);
      return i < 0 ? 'Falta alguno: mira también los que están por encima, sin llegar a la mitad.' : `El ${mil(p.nums[i])} se redondea a ${mil(red(p.nums[i], p.a))}, no a ${mil(p.r)}.`;
    },
    bien: p => `Todos esos están más cerca de ${mil(p.r)} que de las otras marcas, o justo en la mitad de abajo.`, texto: p => p.nums.filter(n => red(n, p.a) === p.r).map(mil).join('; '), pie: 'Toca todos los que cumplen.',
  });

  tiros('op-lanza-redondeo', {
    perilla: t => ({ et: 'Marca', min: 0, max: 10, cara: v => (t.a >= 1000 ? `${v}` : `${t.base + v * t.a}`), lee: v => mil(t.base + v * t.a) }),   // en los miles la ficha dice cuántos miles
    meta: t => (red(t.n, t.a) - t.base) / t.a, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const X = q => 30 + (q - t.base) / (10 * t.a) * 280, y = 104, r = red(t.n, t.a);
      let h = K.l(18, y, 322, y, 'lm');
      for (let k = 0; k <= 10; k++) h += K.l(X(t.base + k * t.a), y - 6, X(t.base + k * t.a), y + 6, 'lm');
      h += K.t(30, y + 28, mil(t.base), 's') + K.t(310, y + 28, mil(t.base + 10 * t.a), 's') + K.c(X(t.n), y, 5, 'fG') + K.t(Math.max(40, Math.min(300, X(t.n))), 24, mil(t.n), 'b tg') + K.l(X(t.n), 34, X(t.n), y - 8, 'lm d');
      if (v != null) {
        const x2 = X(t.base + v * t.a), bx = X(t.n) + (x2 - X(t.n)) * f, by = y - 52 * Math.sin(Math.PI * f), bien = t.base + v * t.a === r;
        h += K.c(bx, by, 8, f >= 1 && !bien ? 'ff' : f >= 1 ? 'fo' : 'fa');
        if (f >= 1) h += K.t(170, 145, `cae en ${mil(t.base + v * t.a)}`, `s ${bien ? 'to' : 'tf'}`);
      }
      return h;
    },
    falla: (t, v) => `Hasta ${mil(t.base + v * t.a)} hay ${mil(Math.abs(t.n - t.base - v * t.a))}: no es la marca que manda la regla del redondeo.`,
    cuenta: t => `$${mt(t.n)} \\approx ${mt(red(t.n, t.a))}$`, pie: 'Estira hasta la marca y suelta: la bola salta.',
  });

  XG.cuenta('op-estima-compra', 70, (K, p, f) => p.precios.map(([n, v], i) => {
    const x = 170 + (i - (p.precios.length - 1) / 2) * 108;
    return K.r(x - 50, 8, 100, 52, 'fc', 8) + K.t(x, 28, n, 's tm') + K.t(x, 50, `$ ${v}`, 'ta') + K.f(f, K.l(x - 40, 66, x + 40, 66, 'la'));
  }).join(''));
  ariGuia('op-estima-compra', 'rotula');

  // ================================================================================================== sumar y restar
  const grupo = (K, x0, n, y = 22) => {
    let h = '';
    for (let i = 0; i < Math.floor(n / 10); i++) h += barra(K, x0 + i * 10, y, 42, 'fa', 7);
    for (let i = 0; i < n % 10; i++) h += K.r(x0 + 96 + (i % 3) * 12, y + Math.floor(i / 3) * 13, 9, 9, 'ff', 1);
    return h;
  };
  const piezas = (K, d, u, y, cd, cu) => {
    let h = '';
    for (let i = 0; i < d; i++) h += barra(K, 18 + i * 13, y, 46, cd, 9);
    for (let i = 0; i < u; i++) h += K.r(156 + (i % 10) * 17, y + 4 + Math.floor(i / 10) * 22, 13, 13, cu, 2);
    return h;
  };
  const dosPerillas = () => [{ k: 'd', min: 0, max: 9, paso: 1, et: 'barras de diez' }, { k: 'u', min: 0, max: 19, paso: 1, et: 'cuadritos sueltos' }];
  figura('op-junta-bloques', {
    ini: () => ({ d: 0, u: 0 }), manijas: dosPerillas,
    ok: (v, p) => v.u <= 9 && 10 * v.d + v.u === p.a + p.b, sol: p => ({ d: Math.floor((p.a + p.b) / 10), u: (p.a + p.b) % 10 }),
    texto: p => `$${p.a} + ${p.b} = ${p.a + p.b}$`, alto: () => 280, ms: 1300, pie: 'Arma el total abajo.',
    dib(v, K, p, f) {
      const d = R(v.d), u = R(v.u);
      let h = K.t(70, 14, `${p.a}`, 'ta') + K.t(240, 14, `${p.b}`, 'tf') + grupo(K, 16, p.a) + grupo(K, 186, p.b) + K.l(170, 8, 170, 70, 'lm d') + K.t(170, 92, 'tu total', 's tm') + piezas(K, d, u, 102, 'fg', 'fg');
      return h + K.f(f, K.t(170, 172, `${10 * d} + ${u} = ${10 * d + u}`, `b ${u <= 9 && 10 * d + u === p.a + p.b ? 'to' : 'tg'}`));
    },
    lee: v => `$${10 * v.d} + ${v.u} = ${10 * v.d + v.u}$`,
    aviso: (v, p) => (v.u > 9 ? 'Quedaron 10 o más cuadritos sueltos: cambia diez de ellos por una barra.'
      : `Tu total vale ${10 * v.d + v.u}: ${10 * v.d + v.u > p.a + p.b ? 'sobran piezas' : 'faltan piezas. Revisa la barra que sale al juntar los cuadritos'}.`),
    bien: (v, p) => `${p.a % 10} + ${p.b % 10} = ${p.a % 10 + p.b % 10} cuadritos: diez se vuelven una barra. Total ${p.a + p.b}.`,
  });

  figura('op-quita-bloques', {
    ini: () => ({ d: 0, u: 0 }), manijas: dosPerillas,
    ok: (v, p) => v.u <= 9 && 10 * v.d + v.u === p.a - p.b, sol: p => ({ d: Math.floor((p.a - p.b) / 10), u: (p.a - p.b) % 10 }),
    texto: p => `$${p.a} - ${p.b} = ${p.a - p.b}$`, alto: () => 280, ms: 1500, pie: 'Arma abajo lo que queda.',
    dib(v, K, p, f) {
      const d = R(v.d), u = R(v.u), au = p.a % 10, bu = p.b % 10, presta = f > 0.4 && au < bu;
      const td = Math.floor(p.a / 10) - (presta ? 1 : 0), tu = au + (presta ? 10 : 0);
      let h = K.t(170, 16, `Hay ${p.a} y se quitan ${p.b}`, 'ta') + piezas(K, td, tu, 24, 'fa', 'fa');
      if (presta) h += K.t(240, 78, 'una barra rota', 's tg');
      if (f >= 0.7) {
        for (let i = 0; i < Math.floor(p.b / 10); i++) h += equis(K, 18 + (td - 1 - i) * 13, 36, 9, 22);
        for (let i = 0; i < bu; i++) { const j = tu - 1 - i; h += equis(K, 156 + (j % 10) * 17, 28 + Math.floor(j / 10) * 22, 13, 13); }
      }
      h += K.t(170, 92, 'queda', 's tm') + piezas(K, d, u, 102, 'fg', 'fg');
      return h + K.f(f * 2 - 1, K.t(170, 172, `quedan ${p.a - p.b}`, `b ${u <= 9 && 10 * d + u === p.a - p.b ? 'to' : 'tg'}`));
    },
    lee: v => `$${10 * v.d} + ${v.u} = ${10 * v.d + v.u}$`,
    aviso(v, p) {
      const n = 10 * v.d + v.u, alreves = 10 * (Math.floor(p.a / 10) - Math.floor(p.b / 10)) + Math.abs(p.a % 10 - p.b % 10);
      if (v.u > 9) return 'Quedaron 10 o más cuadritos sueltos: cambia diez de ellos por una barra.';
      if (n === alreves && p.a % 10 < p.b % 10) return `Restaste la cifra pequeña de la grande: hay ${p.a % 10} sueltos y toca quitar ${p.b % 10}. Rompe una barra.`;
      return `Dejaste ${n}: ${n > p.a - p.b ? 'quedan piezas de más' : 'se quitaron piezas de más'}.`;
    },
    bien: (v, p) => `Después de quitar ${p.b} a ${p.a} quedan ${v.d} barras y ${v.u} cuadritos.`,
  });

  rotula('op-columna-suma', {
    slots: () => [{ x: 205, y: 34, w: 40, h: 34 }, { x: 150, y: 34, w: 40, h: 34 }, { x: 150, y: 164, w: 46, h: 40 }, { x: 205, y: 164, w: 46, h: 40 }, { x: 260, y: 164, w: 46, h: 40 }],
    alto: () => 210, texto: p => `$${p.a} + ${p.b} = ${p.a + p.b}$`,
    fondo(K, p, f) {
      const a = String(p.a), b = String(p.b);
      return K.t(62, 39, 'llevo', 's tm') + [0, 1, 2].map(i => K.t(150 + i * 55, 86, a[i], 'b') + K.t(150 + i * 55, 114, b[i], 'b') + K.t(150 + i * 55, 204, ['cent.', 'dec.', 'unid.'][i], 's tm')).join('')
        + K.t(100, 114, '+', 'b') + K.l(88, 128, 292, 128) + K.f(f, K.ar(248, 70, 224, 52, 'la') + K.ar(193, 70, 169, 52, 'la'));
    },
  });

  rotula('op-columna-resta', {
    slots: () => [{ x: 150, y: 64, w: 50, h: 38 }, { x: 210, y: 64, w: 50, h: 38 }, { x: 270, y: 64, w: 50, h: 38 }, { x: 150, y: 150, w: 50, h: 38 }, { x: 210, y: 150, w: 50, h: 38 }, { x: 270, y: 150, w: 50, h: 38 }],
    alto: () => 194, texto: p => `$${p.a} - ${p.b} = ${p.a - p.b}$`,
    fondo(K, p, f) {
      const a = String(p.a), b = String(p.b);
      return [0, 1, 2].map(i => K.t(150 + i * 60, 30, a[i], 'b') + K.t(150 + i * 60, 112, b[i], 'b') + K.t(150 + i * 60, 190, ['cent.', 'dec.', 'unid.'][i], 's tm')).join('')
        + K.t(62, 69, 'cambio', 's tm') + K.t(62, 155, 'quedan', 's tm') + K.t(100, 112, '−', 'b') + K.l(88, 124, 302, 124) + K.f(f, [150, 210, 270].map(x => K.l(x - 12, 32, x + 12, 14, 'lg')).join(''));
    },
  });

  XG.frases('op-familia-cuentas'); ariGuia('op-familia-cuentas', 'marca');

  const ax = k => 220 + k * 14;
  figura('op-ajusta-salto', {
    ini: () => ({ k: 0 }),
    manijas: () => [{ k: 'k', min: -6, max: 6, paso: 1, en: v => [ax(v.k), 112], de: x => (x - 220) / 14 }],
    ok: (v, p) => v.k === p.b - p.r, sol: p => ({ k: p.b - p.r }),
    texto: p => `$${p.a} + ${p.r} ${p.b < p.r ? '-' : '+'} ${Math.abs(p.b - p.r)} = ${p.a + p.b}$`,
    alto: () => 184, ms: 1300, pie: 'Arrastra el punto: un paso por marca.',
    dib(v, K, p, f) {
      let h = K.t(170, 18, `${p.a} + ${p.b}`, 'b ta') + K.l(20, 112, 320, 112, 'lm');
      for (let k = -6; k <= 6; k++) h += K.l(ax(k), 106, ax(k), k ? 118 : 126, k ? 'lm' : 'lg gr');
      h += `<path class="xl la" d="M40 106 Q130 28 220 106"/>` + K.t(130, 56, `+ ${p.r}`, 'ta') + K.c(40, 112, 5, 'fA') + K.t(40, 142, p.a, 's') + K.t(220, 142, p.a + p.r, 's tg');
      if (f > 0) {
        const x = 220 + (ax(v.k) - 220) * Math.min(1, f), bien = v.k === p.b - p.r;
        h += `<path class="xl ${bien ? 'lo' : 'lf'}" d="M220 104 Q${K.n((220 + x) / 2)} 66 ${K.n(x)} 104"/>`;
        if (f >= 1) h += K.t(170, 172, `caes en ${p.a + p.r + v.k}`, `b ${bien ? 'to' : 'tf'}`);
      }
      return h;
    },
    aviso(v, p) {
      const k = p.b - p.r;
      if (!v.k) return `Quedaste en ${p.a} + ${p.r}, pero había que sumar ${p.b}. Falta corregir.`;
      if (Math.sign(v.k) !== Math.sign(k)) return `${p.b} es ${k < 0 ? 'menos' : 'más'} que ${p.r}: la corrección va hacia el otro lado.`;
      return `El lado es el correcto, pero entre ${p.b} y ${p.r} no hay ${Math.abs(v.k)} de diferencia.`;
    },
    bien: (v, p) => `Saltar ${p.r} y ${p.b < p.r ? 'devolverse' : 'avanzar'} ${Math.abs(v.k)} es lo mismo que sumar ${p.b}.`,
  });

  const PX = [32, 112, 212, 308];
  rotula('op-saltos-completar', {
    slots: () => [{ x: 72, y: 38, w: 54, h: 38 }, { x: 162, y: 38, w: 54, h: 38 }, { x: 260, y: 38, w: 54, h: 38 }, { x: 214, y: 168, w: 70, h: 40 }],
    alto: () => 196, texto: p => `$${mt(p.pts[3])} - ${mt(p.pts[0])} = ${p.metas[3]}$`,
    fondo(K, p, f) {
      let h = K.l(16, 102, 324, 102, 'lm');
      for (let i = 0; i < 3; i++) h += `<path class="xl la" d="M${PX[i]} 96 Q${(PX[i] + PX[i + 1]) / 2} 52 ${PX[i + 1]} 96"/>`;
      h += p.pts.map((n, i) => K.c(PX[i], 102, 5, i === 0 ? 'fA' : i === 3 ? 'fG' : 'fM') + K.t(PX[i], 128, mil(n), 's')).join('');
      return h + K.t(170, 173, 'los tres saltos suman', 's tm', 'end') + K.f(f, K.l(32, 142, 32 + 276 * f, 142, 'lo gr'));
    },
  });

  tiros('op-cuanto-falta', {
    perilla: () => ({ et: 'Cuánto avanza', min: 0, max: 60, cara: v => `${v}`, lee: v => `avanza ${v}` }), meta: t => t.a - t.de, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const X = q => 24 + (q - t.de) / 62 * 292, y = 100;
      let h = K.l(14, y, 328, y, 'lm') + K.c(X(t.de), y, 6, 'fA') + K.t(X(t.de), y + 28, t.de, 's ta') + K.l(X(t.a), 48, X(t.a), y + 8, 'lg gr') + K.p([[X(t.a), 48], [X(t.a) - 22, 56], [X(t.a), 64]], 'fg') + K.t(X(t.a), y + 28, t.a, 's tg');
      if (v != null) {
        const x = X(t.de + v * f), bien = t.de + v === t.a;
        h += `<path class="xl ${f >= 1 && !bien ? 'lf' : 'la'}" d="M${K.n(X(t.de))} ${y - 8} Q${K.n((X(t.de) + x) / 2)} 20 ${K.n(x)} ${y - 8}"/>` + K.c(x, y - 8, 7, f >= 1 && !bien ? 'ff' : f >= 1 ? 'fo' : 'fa');
        if (f >= 1) h += K.t(170, 148, `${t.de} + ${v} = ${t.de + v}`, `s ${bien ? 'to' : 'tf'}`);
      }
      return h;
    },
    falla: (t, v) => t.e?.[v] || `${t.de} + ${v} llega a ${t.de + v}: ${t.de + v > t.a ? `se pasa de ${t.a}` : `todavía no llega a ${t.a}`}.`,
    cuenta: t => `$${t.a} - ${t.de} = ${t.a - t.de}$`, pie: 'Estira lo que falta y suelta: la ficha salta.',
  });

  // ================================================================================================== multiplicar
  const CX = 44, CY = 30, U = 24;
  figura('op-rectangulo', {
    ini: () => ({ c: 1, f: 1 }),
    manijas: () => [{ k: ['c', 'f'], min: [1, 1], max: [10, 10], paso: [1, 1], r: 11, en: v => [CX + v.c * U, CY + v.f * U], de: (x, y) => [(x - CX) / U, (y - CY) / U] }],
    ok: (v, p) => v.c * v.f === p.n && v.c > v.f,
    sol(p) { for (let f = 1; f <= 10; f++) { const c = p.n / f; if (Number.isInteger(c) && c <= 10 && c > f) return { c, f }; } return null; },
    texto(p) { const s = this.sol(p) || { c: 0, f: 0 }; return `$${s.f} \\times ${s.c} = ${p.n}$`; },
    alto: () => 290, ms: 1300, pie: 'Arrastra la esquina que brilla.',
    dib(v, K, p, f) {
      const c = R(v.c), r = R(v.f), bien = c * r === p.n && c > r;
      let h = '';
      for (let i = 0; i <= 10; i++) h += K.l(CX + i * U, CY, CX + i * U, CY + 240, 'ls') + K.l(CX, CY + i * U, CX + 240, CY + i * U, 'ls');
      for (let j = 0; j < r; j++) for (let i = 0; i < c; i++) h += K.r(CX + i * U + 2, CY + j * U + 2, U - 4, U - 4, f > j / r && f > 0 ? (bien ? 'fo' : 'ff') : 'fa', 4);
      return h + K.t(170, 20, f >= 1 ? `${r} filas de ${c} = ${r * c}` : `filas: ${r} · en cada una: ${c}`, f >= 1 ? `b ${bien ? 'to' : 'tg'}` : 'ta');
    },
    aviso: (v, p) => (v.c * v.f !== p.n ? `Tienes ${v.f} filas de ${v.c}: son ${v.c * v.f} cuadros, y deben ser ${p.n}.` : 'Son los cuadros justos, pero debe haber más en cada fila que filas.'),
    bien: (v, p) => `${v.f} filas de ${v.c} son ${p.n}: ${v.f} × ${v.c} = ${p.n}.`,
  });

  XG.frases('op-misma-cantidad'); ariGuia('op-misma-cantidad', 'marca');

  const anchos = p => { const a = R(260 * p.corte[0] / (p.corte[0] + p.corte[1])); return [a, 260 - a]; };
  rotula('op-parte-rectangulo', {
    slots: p => { const [w1, w2] = anchos(p); return [{ x: 46 + w1 / 2, y: 78, w: 66, h: 40 }, { x: 46 + w1 + w2 / 2, y: 78, w: Math.min(56, w2 - 8), h: 40 }, { x: 220, y: 156, w: 76, h: 40 }]; },
    alto: () => 184, texto: p => `$${p.metas[0]} + ${p.metas[1]} = ${p.metas[2]}$`,
    fondo(K, p, f) {
      const [w1, w2] = anchos(p);
      return K.r(46, 42, w1, 72, 'fa', 4) + K.r(46 + w1, 42, w2, 72, 'fg', 4) + K.t(46 + w1 / 2, 30, p.corte[0], 'ta') + K.t(46 + w1 + w2 / 2, 30, p.corte[1], 'tg') + K.t(24, 84, p.a, 'b')
        + K.t(172, 161, 'las dos partes juntas', 's tm', 'end') + K.f(f, K.l(46, 126, 46 + 260 * f, 126, 'lo gr'));
    },
  });

  rotula('op-cuadros-cuatro', {
    slots: () => [{ x: 145, y: 76, w: 72, h: 40 }, { x: 276, y: 76, w: 60, h: 40 }, { x: 145, y: 134, w: 72, h: 40 }, { x: 276, y: 134, w: 60, h: 40 }, { x: 244, y: 200, w: 84, h: 40 }],
    alto: () => 228, texto: p => `$${p.metas.slice(0, 4).join(' + ')} = ${p.metas[4]}$`,
    fondo(K, p, f) {
      const [ad, au] = p.a, [bd, bu] = p.b;
      return K.r(60, 46, 170, 60, 'fa', 4) + K.r(236, 46, 80, 60, 'fg', 4) + K.r(60, 110, 170, 48, 'fg', 4) + K.r(236, 110, 80, 48, 'ff', 4)
        + K.t(145, 32, ad, 'b ta') + K.t(276, 32, au, 'b tg') + K.t(34, 82, bd, 'b ta') + K.t(34, 140, bu, 'b tg')
        + K.t(192, 205, 'los cuatro juntos', 's tm', 'end') + K.f(f, K.l(60, 168, 60 + 256 * f, 168, 'lo gr'));
    },
  });

  const PL = ['c. mil', 'd. mil', 'u. mil', 'cien', 'dec.', 'unid.'], lx = i => 35 + i * 54;
  const ceros = p => Math.round(Math.log10(p.por));
  figura('op-corre-lugares', {
    ini: () => ({ k: 0 }), manijas: () => [{ k: 'k', min: 0, max: 4, paso: 1, et: 'puestos que se corren' }],
    ok: (v, p) => v.k === ceros(p), sol: p => ({ k: ceros(p) }),
    texto: p => `$${p.n} \\times ${mt(p.por)} = ${mt(p.n * p.por)}$`, alto: () => 214, ms: 1200, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const k = R(v.k), s = String(p.n), bien = k === ceros(p);
      let h = K.t(170, 16, `${p.n} × ${mil(p.por)}`, 'ta') + K.t(8, 40, 'antes', 's tm', 'start');
      for (let i = 0; i < 6; i++) h += K.r(lx(i) - 23, 48, 46, 32, 'fc', 5) + K.r(lx(i) - 23, 104, 46, 32, 'fc d', 5) + K.t(lx(i), 96, PL[i], 's tm');
      for (let j = 0; j < s.length; j++) { const d = s[s.length - 1 - j]; h += K.t(lx(5 - j), 70, d, 'b') + K.t(lx(5 - j - k), 126, d, 'b ta'); }
      if (f > 0) {
        for (let j = 0; j < k; j++) h += K.f(f, K.t(lx(5 - j), 126, '0', 'b tg'));
        if (f >= 1) h += K.t(170, 156, `= ${mil(p.n * 10 ** k)}`, `b ${bien ? 'to' : 'tg'}`);
      }
      return h;
    },
    lee: v => `corren $${v.k}$ puestos`,
    aviso: (v, p) => `${v.k < ceros(p) ? 'Se corrió muy poco' : 'Se corrió demasiado'}: mira cuántos ceros tiene ${mil(p.por)}; cada uno sube las cifras un puesto.`,
    bien: (v, p) => `Por ${mil(p.por)} las cifras suben ${v.k} ${v.k === 1 ? 'puesto' : 'puestos'} y los huecos se llenan con ceros.`,
  });

  rotula('op-columna-producto', {
    slots: () => [{ x: 200, y: 90, w: 96, h: 38 }, { x: 200, y: 134, w: 96, h: 38 }, { x: 200, y: 190, w: 96, h: 40 }],
    alto: () => 218, texto: p => `$${p.metas[0].replace(/ /g, '\\,')} + ${p.metas[1].replace(/ /g, '\\,')} = ${p.metas[2].replace(/ /g, '\\,')}$`,
    fondo(K, p, f) {
      const u = p.b % 10, d = p.b - u;
      return K.t(238, 24, p.a, 'b', 'end') + K.t(238, 48, `× ${p.b}`, 'b', 'end') + K.l(146, 60, 254, 60) + K.t(134, 95, `${p.a} × ${u}`, '', 'end') + K.t(134, 139, `${p.a} × ${d}`, '', 'end')
        + K.l(146, 162, 254, 162) + K.t(134, 195, 'total', 's tm', 'end') + K.f(f, K.t(258, 95, 'unidades', 's tm', 'start') + K.t(258, 139, 'decenas', 's tm', 'start'));
    },
  });

  XG.cuenta('op-pareja-facil', 66, (K, p, f) => p.nums.map((n, i) => K.r(48 + i * 90, 12, 64, 40, i === 1 ? 'fg' : 'fa', 8) + K.t(80 + i * 90, 39, n, 'b') + (i ? K.t(35 + i * 90, 39, '×', 'b') : '')).join('') + K.f(f, K.l(48, 60, 48 + 244 * f, 60, 'lo gr')));
  ariGuia('op-pareja-facil', 'rotula');

  tiros('op-tiro-total', {
    perilla: () => ({ et: 'Total', min: 0, max: 50, cara: v => `${v * 10}`, lee: v => `${v * 10}` }), meta: t => t.f * t.c / 10, alto: 170, ms: 1500,
    dib(t, v, K, p, f) {
      const X = n => 20 + n / 500 * 300;
      let h = K.t(320, 20, `${t.f} filas de ${t.c}`, 'ta', 'end');
      for (let i = 0; i < t.f; i++) h += K.r(20, 10 + i * 10, t.c * 2, 7, 'fa', 2);
      h += K.r(20, 112, 300, 22, 'fc', 5);
      for (let n = 0; n <= 500; n += 100) h += K.l(X(n), 134, X(n), 140, 'lm') + K.t(X(n), 156, n, 's tm');
      if (v != null) {
        const bien = v * 10 === t.f * t.c;
        h += K.r(20, 114, (X(v * 10) - 20) * f, 18, f >= 1 && !bien ? 'ff' : f >= 1 ? 'fo' : 'fg', 4);
        if (f >= 1) h += K.l(X(t.f * t.c), 100, X(t.f * t.c), 142, 'lg gr d') + K.t(320, 96, `tu total: ${v * 10}`, `s ${bien ? 'to' : 'tf'}`, 'end');
      }
      return h;
    },
    falla: (t, v) => t.e?.[v * 10] || `${v * 10} ${v * 10 > t.f * t.c ? 'es más' : 'es menos'} que ${t.f} grupos de ${t.c}.`,
    cuenta: t => `$${t.f} \\times ${t.c} = ${t.f * t.c}$`, pie: 'Estira hasta el total y suelta.',
  });

  // ================================================================================================== dividir
  figura('op-reparte-platos', {
    ini: () => ({ q: 0 }), manijas: () => [{ k: 'q', min: 0, max: 10, paso: 1, et: 'en cada plato' }],
    ok: (v, p) => v.q === Math.floor(p.total / p.n), sol: p => ({ q: Math.floor(p.total / p.n) }),
    texto: p => `$${p.total} = ${p.n} \\times ${Math.floor(p.total / p.n)} + ${p.total % p.n}$`, alto: () => 226, ms: 1200, pie: 'Pon la misma cantidad en cada plato.',
    dib(v, K, p, f) {
      const q = R(v.q), w = 308 / p.n, resto = p.total - p.n * q, bien = q === Math.floor(p.total / p.n);
      let h = K.t(170, 16, `${p.total} ${p.cosa} en ${p.n} platos`, 'ta');
      for (let i = 0; i < p.n; i++) {
        const x = 16 + i * w + w / 2;
        h += K.r(x - w / 2 + 3, 28, w - 6, 106, 'fc', 12);
        for (let j = 0; j < q; j++) h += K.c(x + (j % 2 ? 10 : -10), 40 + Math.floor(j / 2) * 20, 8, 'fg');
      }
      if (f > 0) {
        if (resto >= 0) { for (let j = 0; j < Math.min(resto, 30); j++) h += K.f(f, K.c(18 + j * 10.4, 146, 4.5, 'fF')); h += K.f(f, K.t(170, 164, `sobran ${resto}`, `s ${bien ? 'to' : 'tf'}`)); }
        else h += K.f(f, K.t(170, 156, `faltan ${-resto}: no alcanza`, 's tf'));
      }
      return h;
    },
    lee: v => `$${v.q}$ en cada plato`,
    aviso: (v, p) => (p.n * v.q > p.total ? `Con ${v.q} en cada plato se necesitan ${p.n * v.q} y solo hay ${p.total}.` : `Sobran ${p.total - p.n * v.q}: todavía alcanza para dar uno más a cada plato.`),
    bien: (v, p) => `${v.q} en cada plato y sobran ${p.total % p.n}: ya no alcanza para otra vuelta.`,
  });

  figura('op-llena-cajas', {
    ini: () => ({ c: 0 }), manijas: () => [{ k: 'c', min: 0, max: 10, paso: 1, et: 'cajas llenas' }],
    ok: (v, p) => v.c === Math.floor(p.total / p.caja), sol: p => ({ c: Math.floor(p.total / p.caja) }),
    texto: p => `$${p.total} = ${p.caja} \\times ${Math.floor(p.total / p.caja)} + ${p.total % p.caja}$`, alto: () => 236, ms: 1200, pie: 'Elige cuántas cajas se llenan.',
    dib(v, K, p, f) {
      const c = R(v.c), resto = p.total - p.caja * c, bien = c === Math.floor(p.total / p.caja), cols = Math.ceil(p.caja / 2);
      let h = K.t(170, 16, `${p.total} ${p.cosa}, cajas de ${p.caja}`, 'ta');
      for (let i = 0; i < c; i++) {
        const x = 14 + (i % 5) * 64, y = 28 + Math.floor(i / 5) * 46;
        h += K.r(x, y, 56, 38, 'fc', 6);
        for (let j = 0; j < p.caja; j++) h += K.c(x + 28 + ((j % cols) - (cols - 1) / 2) * Math.min(14, 48 / cols), y + 11 + Math.floor(j / cols) * 16, Math.min(6, 22 / cols), 'fg');
      }
      if (f > 0) {
        if (resto >= 0) { for (let j = 0; j < Math.min(resto, 60); j++) h += K.f(f, K.c(20 + (j % 30) * 10.3, 128 + Math.floor(j / 30) * 12, 4.2, 'fF')); h += K.f(f, K.t(170, 166, `sueltos: ${resto}`, `s ${bien ? 'to' : 'tf'}`)); }
        else h += K.f(f, K.t(170, 146, `faltan ${-resto} para llenarlas`, 's tf'));
      }
      return h;
    },
    lee: v => `$${v.c}$ cajas`,
    aviso: (v, p) => (p.caja * v.c > p.total ? `${v.c} cajas piden ${p.caja * v.c} y solo hay ${p.total}.` : `Quedan ${p.total - p.caja * v.c} sueltos: con ellos se llena por lo menos otra caja.`),
    bien: (v, p) => `Se llenan ${v.c} cajas y quedan ${p.total % p.caja} sueltos, menos de ${p.caja}.`,
  });

  rotula('op-arma-igualdad', {
    slots: () => [46, 126, 206, 292].map(x => ({ x, y: 100, w: 52, h: 42 })), alto: () => 166,
    texto: p => `$${p.metas[0]} = ${p.metas[1]} \\times ${p.metas[2]} + ${p.metas[3]}$`,
    fondo: (K, p, f) => K.t(170, 28, `${p.total} ÷ ${p.d}`, 'B ta') + K.t(170, 56, 'completa la comprobación', 's tm') + K.t(86, 106, '=', 'b') + K.t(166, 106, '×', 'b') + K.t(249, 106, '+', 'b')
      + ['repartido', 'grupos de', 'veces', 'sobra'].map((t, i) => K.t([46, 126, 206, 292][i], 142, t, 's tm')).join('') + K.f(f, K.l(20, 154, 20 + 300 * f, 154, 'lo gr')),
  });

  marca('op-residuos-valen', {
    sitios: p => p.nums.map((_, i) => ({ x: 62 + (i % 3) * 108, y: 92 + Math.floor(i / 3) * 60, w: 92, h: 46 })),
    cara: (K, p, i) => K.t(62 + (i % 3) * 108, 98 + Math.floor(i / 3) * 60, p.nums[i], 'b'), alto: p => 64 + Math.ceil(p.nums.length / 3) * 60,
    fondo: (K, p) => K.t(170, 22, `Se reparte en grupos de ${p.d}`, 'ta') + K.t(170, 48, '¿Cuánto puede sobrar?', ''), sol: p => idx(p.nums.length, i => p.nums[i] < p.d),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && p.nums[k] >= p.d);
      if (i >= 0) return p.nums[i] === p.d ? `Si sobran ${p.d}, alcanza para armar otro grupo completo.` : `Con ${p.nums[i]} sobrantes todavía cabe otro grupo de ${p.d}.`;
      return p.nums.some((n, k) => n === 0 && !on[k]) ? 'Falta alguno: también puede pasar que no sobre nada.' : `Falta alguno: sirve todo lo que sea menor que ${p.d}.`;
    },
    bien: p => `El residuo siempre es menor que ${p.d}, y puede ser cero.`, texto: p => p.nums.filter(n => n < p.d).join(', '), pie: 'Toca todos los que pueden sobrar.',
  });

  figura('op-numero-escondido', {
    ini: () => ({ n: 0 }), manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: 'el número escondido' }],
    ok: (v, p) => v.n === p.d * p.c + p.r, sol: p => ({ n: p.d * p.c + p.r }),
    texto: p => `$${p.d} \\times ${p.c} + ${p.r} = ${p.d * p.c + p.r}$`, alto: () => 196, ms: 1600, pie: 'Mueve el número.',
    dib(v, K, p, f) {
      const n = R(v.n), X = q => 20 + q / p.max * 300, q = Math.floor(n / p.d), r = n % p.d, bien = n === p.d * p.c + p.r;
      let h = K.t(170, 18, `entre ${p.d} da ${p.c} y sobra ${p.r}`, 'ta') + K.l(12, 92, 328, 92, 'lm');
      for (let k = 0; k <= p.max; k += 10) h += K.l(X(k), 86, X(k), 98, 'lm') + K.t(X(k), 114, k, 's tm');
      h += K.c(X(v.n), 92, 6, 'fA') + K.t(Math.max(24, Math.min(316, X(v.n))), 50, n, 'b ta') + K.l(X(v.n), 56, X(v.n), 84, 'la');
      if (f > 0) {
        const hasta = Math.min(1, f) * q;
        for (let k = 0; k < Math.floor(hasta); k++) h += `<path class="xl lg" d="M${K.n(X(k * p.d))} 90 Q${K.n(X((k + 0.5) * p.d))} 66 ${K.n(X((k + 1) * p.d))} 90"/>`;
        if (f >= 1) h += K.l(X(q * p.d), 80, X(n), 80, 'lf gr') + K.t(170, 136, `${n} ÷ ${p.d}: da ${q} y sobra ${r}`, `s ${bien ? 'to' : 'tf'}`);
      }
      return h;
    },
    aviso(v, p) {
      if (v.n === p.d * p.c) return `Ahí caben ${p.c} grupos de ${p.d}, pero no sobra nada. Faltan los que sobraron.`;
      return `El ${v.n} entre ${p.d} da ${Math.floor(v.n / p.d)} y sobra ${v.n % p.d}: no es lo que dice la pista.`;
    },
    bien: (v, p) => `${p.c} grupos de ${p.d} son ${p.c * p.d}, y ${p.r} que sobran: ${v.n}.`,
  });

  rotula('op-division-larga', {
    slots: () => [[190, 66], [276, 66], [104, 114], [190, 114], [276, 114], [104, 162], [190, 162], [276, 162]].map(([x, y]) => ({ x, y, w: 54, h: 38 })),
    alto: () => 188, texto: p => `$${p.D} \\div ${p.d} = ${p.metas[0]}${p.metas[3]}${p.metas[6]}$`,
    fondo: (K, p, f) => K.t(34, 20, `${p.D} ÷ ${p.d}`, 'ta', 'start') + K.t(104, 38, 'reparto', 's tm') + K.t(190, 38, 'a cada uno', 's tm') + K.t(276, 38, 'sobra', 's tm')
      + ['cent.', 'dec.', 'unid.'].map((t, i) => K.t(36, 71 + i * 48, t, 's tm')).join('') + K.t(104, 72, String(p.D)[0], 'b') + K.f(f, K.ar(252, 80, 132, 98, 'la') + K.ar(252, 128, 132, 146, 'la')),
  });

  XG.renglones('op-que-sobra', { w: 64, x: 292 }); ariGuia('op-que-sobra', 'rotula');

  tiros('op-saltos-resto', {
    perilla: () => ({ et: 'Saltos', min: 0, max: 12, cara: v => `${v}`, lee: v => `${v} ${v === 1 ? 'salto' : 'saltos'}` }), meta: t => Math.floor(t.D / t.d), alto: 150, ms: 1700,
    dib(t, v, K, p, f) {
      const X = q => 18 + q / (t.D * 1.2) * 300, y = 96, m = Math.floor(t.D / t.d);
      let h = K.t(18, 22, `saltos de ${t.d}`, 'ta', 'start') + K.t(322, 22, `meta: ${t.D}`, 'tg', 'end') + K.l(10, y, 330, y, 'lm') + K.c(X(0), y, 5, 'fA') + K.t(X(0), y + 28, 0, 's') + K.l(X(t.D), 44, X(t.D), y + 8, 'lg gr') + K.t(X(t.D), y + 28, t.D, 's tg');
      if (v != null) {
        const hasta = v * f;
        for (let k = 0; k < Math.ceil(hasta); k++) {
          const a = X(k * t.d), b = X(Math.min(k + 1, hasta) * t.d);
          h += `<path class="xl ${(k + 1) * t.d > t.D ? 'lf' : 'la'}" d="M${K.n(a)} ${y - 2} Q${K.n((a + b) / 2)} ${y - 40} ${K.n(b)} ${y - 2}"/>`;
        }
        if (f >= 1) h += K.t(170, 146, v === m ? `sobran ${t.D - m * t.d}` : `llegas a ${v * t.d}`, `s ${v === m ? 'to' : 'tf'}`) + (v === m ? K.l(X(m * t.d), y, X(t.D), y, 'lo gr') : '');
      }
      return h;
    },
    falla: (t, v) => (v * t.d > t.D ? `${v} saltos de ${t.d} llegan a ${v * t.d}: se pasan de ${t.D}.` : `Quedan ${t.D - v * t.d} hasta ${t.D}: todavía cabe otro salto de ${t.d}.`),
    cuenta: t => `$${t.D} = ${t.d} \\times ${Math.floor(t.D / t.d)} + ${t.D % t.d}$`, pie: 'Estira los saltos que caben y suelta.',
  });

  // ================================================================================================== el orden de las operaciones
  const esOp = t => '+−×÷'.includes(t);
  // Posición de cada trozo de la cuenta: los signos son más anchos porque se tocan.
  const fila = p => {
    const t = p.expr.split(' '), w = t.map(x => (esOp(x) ? 44 : x.length > 1 ? 30 : 22)), total = w.reduce((a, b) => a + b, 0);
    let x = 170 - total / 2;
    return t.map((s, i) => { const c = x + w[i] / 2; x += w[i]; return { s, x: R(c) }; });
  };
  const signos = p => fila(p).filter(t => esOp(t.s));
  marca('op-primero-toca', {
    sitios: p => signos(p).map(t => ({ x: t.x, y: 62, w: 38, h: 44 })), cara: (K, p, i) => K.t(signos(p)[i].x, 69, signos(p)[i].s, 'b ta'), alto: () => 100,
    nombre: (p, i) => `signo ${i + 1}: ${signos(p)[i].s}`,
    fondo: (K, p) => K.t(170, 20, '¿Cuál signo se hace primero?', 's tm') + fila(p).filter(t => !esOp(t.s)).map(t => K.t(t.x, 69, t.s, 'b')).join(''),
    sol: p => p.va, aviso(on, p) { const i = on.findIndex((x, k) => x && !p.va.includes(k)); return i < 0 ? 'Falta marcar el signo que va primero.' : p.mira[i]; },
    bien: p => p.ok, pie: 'Toca un solo signo.',
    texto(p) {
      const t = p.expr.split(' '), donde = t.map((x, j) => j).filter(j => esOp(t[j]));
      return `Primero ${p.va.map(k => t.slice(donde[k] - 1, donde[k] + 2).join(' ')).join(', ')}`;
    },
  });

  XG.renglones('op-por-capas', { w: 156, x: 240, y0: 74, fondo: (K, p) => K.t(170, 28, p.expr, 'b ta') }); ariGuia('op-por-capas', 'rotula');

  const calc = (nums, ops) => {
    const n = [nums[0]], s = [];
    ops.forEach((o, i) => { const b = nums[i + 1]; if (o === '×') n.push(n.pop() * b); else if (o === '÷') n.push(n.pop() / b); else { s.push(o); n.push(b); } });
    return n.slice(1).reduce((a, b, i) => (s[i] === '+' ? a + b : a - b), n[0]);
  };
  rotula('op-signos-recibo', {
    slots: () => [{ x: 170, y: 48, w: 46, h: 40 }, { x: 102, y: 116, w: 46, h: 40 }, { x: 214, y: 116, w: 46, h: 40 }], alto: () => 176,
    texto: p => `$${mt(p.paga)} - (${p.n} \\times ${mt(p.precio)} + ${mt(p.extra)}) = ${mt(p.paga - p.n * p.precio - p.extra)}$`,
    fondo: (K, p, f) => K.t(110, 54, mil(p.paga), 'b') + K.t(204, 54, '(lo de abajo)', 's tm', 'start') + K.t(46, 123, '(', 'B') + K.t(64, 122, p.n, 'b') + K.t(158, 122, mil(p.precio), 'b') + K.t(274, 122, mil(p.extra), 'b') + K.t(312, 123, ')', 'B')
      + K.t(170, 20, 'la devuelta', 's tm') + K.f(f, K.t(170, 166, `queda ${mil(p.paga - p.n * p.precio - p.extra)}`, 'ta')),
  });

  figura('op-baldosas-potencia', {
    ini: () => ({ s: 1 }), manijas: () => [{ k: 's', min: 1, max: 10, paso: 1, et: 'lado del cuadrado' }],
    ok: (v, p) => v.s * v.s === p.n, sol: p => ({ s: Math.round(Math.sqrt(p.n)) }),
    texto: p => `$${p.tex} = ${p.n} = ${Math.round(Math.sqrt(p.n))}^2$`, alto: () => 222, ms: 1200, pie: 'Mueve el lado.',
    dib(v, K, p, f) {
      const s = R(v.s), x0 = 170 - s * 6.5, bien = s * s === p.n;
      let h = K.t(170, 16, `baldosas: ${p.cuenta}`, 'ta');
      for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) h += K.r(x0 + i * 13, 26 + j * 13, 11, 11, f > 0.5 ? (bien ? 'fo' : 'ff') : 'fa', 2);
      return h + K.f(f * 2 - 1, K.t(326, 44, `${s} × ${s}`, 's', 'end') + K.t(326, 64, `= ${s * s}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `$${v.s} \\times ${v.s}$`,
    aviso: (v, p) => p.trampas?.[v.s] || `Con lado ${v.s} van ${v.s * v.s} baldosas: ${v.s * v.s > p.n ? 'quedarían huecos sin llenar' : 'sobrarían baldosas'}.`,
    bien: (v, p) => `La cuenta da ${p.n}, y un cuadrado de lado ${v.s} usa ${v.s} × ${v.s} = ${p.n}.`,
  });

  rotula('op-pon-signos', {
    slots: () => [60, 134, 208].map(x => ({ x, y: 62, w: 40, h: 42 })), alto: () => 128,
    texto: p => `$${p.nums.map((n, i) => `${i ? ` ${{ '+': '+', '−': '-', '×': '\\times', '÷': '\\div' }[p.metas[i - 1]]} ` : ''}${n}`).join('')} = ${p.meta}$`,
    bien: p => `${p.nums.map((n, i) => `${i ? ` ${p.metas[i - 1]} ` : ''}${n}`).join('')} = ${p.meta}, haciendo primero × y ÷.`,
    fondo: (K, p, f) => K.t(170, 20, `Debe dar ${p.meta}`, 'ta') + p.nums.map((n, i) => K.t(23 + i * 74, 69, n, 'b')).join('') + K.t(279, 69, '=', 'b') + K.t(312, 69, p.meta, 'b ta')
      + K.f(f, K.t(170, 112, 'primero × y ÷, después + y −', 's tm')),
    aviso(q, p) {
      const ops = q.map(l => l[0]), v = calc(p.nums, ops);
      return Number.isInteger(v) && v >= 0 ? `Así la cuenta da ${v}, y debe dar ${p.meta}. Recuerda qué se hace primero.` : `Así no sale un número natural. Debe dar ${p.meta}: prueba otro signo.`;
    },
  });

  XG.frases('op-mismo-valor'); ariGuia('op-mismo-valor', 'marca');

  tiros('op-tiro-orden', {
    perilla: () => ({ et: 'Resultado', min: 0, max: 40, cara: v => `${v}`, lee: v => `${v}` }), meta: t => t.r, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const X = q => 20 + q * 7.5, y = 104;
      let h = K.t(170, 34, t.e, 'B ta') + K.l(12, y, 328, y, 'lm');
      for (let k = 0; k <= 40; k += 5) h += K.l(X(k), y - 6, X(k), y + 6, 'lm') + K.t(X(k), y + 26, k, 's tm');
      if (v != null) {
        const x = X(0) + (X(v) - X(0)) * f, by = y - 46 * Math.sin(Math.PI * f), bien = v === t.r;
        h += K.c(x, by, 8, f >= 1 && !bien ? 'ff' : f >= 1 ? 'fo' : 'fa');
        if (f >= 1) h += K.t(170, 62, bien ? `da ${v}` : `${v} no es`, `s ${bien ? 'to' : 'tf'}`);
      }
      return h;
    },
    falla: (t, v) => t.err?.[v] || `${t.e} no da ${v}: revisa qué operación va primero.`,
    cuenta: t => `$${t.tex} = ${t.r}$`, pie: 'Estira hasta el resultado y suelta.',
  });
}
;
//#archivo js/games/ari-escena-divisibilidad.js
// Juegos del mundo ari-divisibilidad de Aritmética (spec 2026-12-01-aritmetica-mundos): múltiplos y divisores, criterios,
// primos, máximo común divisor y mínimo común múltiplo. Armazones XG.figura, XG.rotula, XG.tiros, XG.marca (figura-kit,
// logica-kit) y XG.cuenta (conteo-escena). Mientras se responde la escena no dice el resultado; al comprobar lo ejecuta.
{
  const R = Math.round, rango = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const gcd = (a, b) => (b ? gcd(b, a % b) : a), mcm = (a, b) => a / gcd(a, b) * b, cifras = n => [...String(n)].reduce((a, c) => a + +c, 0);
  const figura = (n, d) => { XG.figura(n, d); ariGuia(n, 'figura'); };
  const rotula = (n, d) => { XG.rotula(n, d); ariGuia(n, 'rotula'); };
  const tiros = (n, d) => { XG.tiros(n, d); ariGuia(n, 'tiros'); };
  const marca = (n, d) => { XG.marca(n, d); ariGuia(n, 'marca'); };
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  // Tocar tarjetas: va(p, i) dice si la tarjeta i sirve; no(p, i), por qué no.
  const toca = (name, d) => {
    const si = p => rango(d.sitios(p).length, i => i).filter(i => d.va(p, i));
    marca(name, {
      sitios: d.sitios, cara: d.cara, fondo: d.fondo, alto: d.alto, sol: si, nombre: d.nombre, pie: d.pie,
      aviso(on, p) { const i = on.findIndex((x, k) => x && !d.va(p, k)); return i >= 0 ? d.no(p, i) : d.falta(p); },
      bien: p => p.ok, texto: p => si(p).map(i => d.dice(p, i)).join(', '),
    });
  };
  // Tarjetas en una rejilla de `cols` columnas.
  const malla = (n, cols, y0, dy, w, h) => rango(n, i => ({ x: 170 + (i % cols - (cols - 1) / 2) * (w + 8), y: y0 + Math.floor(i / cols) * dy, w, h }));

  // ------------------------------------------------------------------------------------------------ 1 · múltiplos y divisores
  const solRect = p => rango(p.max, i => i + 1).find(c => p.n % c === 0 && c >= p.lo && c <= p.hi);
  figura('dv-rectangulos', {
    ini: () => ({ c: 1 }), manijas: p => [{ k: 'c', min: 1, max: p.max, paso: 1, et: 'baldosas en cada fila' }],
    ok: (v, p) => p.n % v.c === 0 && v.c >= p.lo && v.c <= p.hi, sol: p => ({ c: solRect(p) }),
    texto: p => `filas de ${solRect(p)}: salen ${p.n / solRect(p)} filas`, alto: () => 244, ms: 1700, pie: 'Mueve cuántas van en cada fila.',
    dib(v, K, p, f) {
      const c = R(v.c);
      let h = K.t(170, 18, `${p.n} baldosas · filas de ${c}`, 'b');
      if (!f) {
        const u = Math.min(20, 300 / c);
        h += rango(c, i => K.r(170 - c * u / 2 + i * u + 1, 34, u - 2, 18, 'fa', 3)).join('') + K.t(170, 74, 'las que hay que acomodar', 's tm');
        return h + rango(p.n, i => K.r(45 + (i % 14) * 18, 86 + Math.floor(i / 14) * 16, 13, 11, 'fc', 2)).join('');
      }
      const filas = Math.ceil(p.n / c), u = Math.min(20, 300 / c, 130 / filas), van = Math.ceil(f * p.n), sobra = p.n % c;
      h += rango(van, i => K.r(170 - c * u / 2 + (i % c) * u + 0.5, 32 + Math.floor(i / c) * u + 0.5, u - 1, u - 1, i >= p.n - sobra ? 'ff' : 'fa', 1)).join('');
      return h + (f >= 1 ? K.t(170, 180, sobra ? `sobran ${sobra}` : `${filas} filas completas`, sobra ? 'tf' : 'to') : '');
    },
    aviso: (v, p) => (p.n % v.c ? `Con filas de ${v.c} sobran ${p.n % v.c} baldosas.` : `El ${v.c} reparte exacto, pero la fila debe tener entre ${p.lo} y ${p.hi}.`),
    bien: (v, p) => `${p.n / v.c} filas de ${v.c}: no sobra ninguna.`,
  });

  figura('dv-sobrantes', {
    ini: () => ({ q: 0 }), manijas: p => [{ k: 'q', min: 0, max: p.max, paso: 1, et: `${p.obj} que quitas` }],
    ok: (v, p) => v.q === p.n % p.k, sol: p => ({ q: p.n % p.k }),
    texto: p => `quitar ${p.n % p.k}: quedan ${p.n - p.n % p.k}`, alto: () => 224, ms: 1700, pie: 'Mueve cuántos quitas.',
    dib(v, K, p, f) {
      const q = R(v.q), m = p.n - q;
      let h = K.t(170, 16, `${p.n} ${p.obj} · quitas ${q}`, '');
      if (!f) return h + rango(p.n, i => { const x = 71 + (i % 10) * 22, y = 38 + Math.floor(i / 10) * 22; return K.c(x, y, 8, i >= m ? 'ff' : 'fg') + (i >= m ? K.l(x - 6, y - 6, x + 6, y + 6, 'lf') : ''); }).join('');
      const cajas = Math.floor(m / p.k), sueltos = m % p.k, ven = Math.ceil(f * cajas), por = Math.ceil(p.k / 2);
      h += rango(ven, b => { const x = 14 + (b % 5) * 64, y = 28 + Math.floor(b / 5) * 42; return K.r(x, y, 58, 36, 'fa', 6) + rango(p.k, j => K.c(x + 29 + (j % por - (por - 1) / 2) * 12, y + 11 + Math.floor(j / por) * 14, 4.5, 'fg')).join(''); }).join('');
      if (f >= 1) h += rango(sueltos, j => K.c(30 + j * 18, 40 + Math.ceil(cajas / 5) * 42, 7, 'fF')).join('') + K.t(170, 160, sueltos ? `por fuera quedan ${sueltos}` : `${cajas} cajas completas`, sueltos ? 'tf' : 'to');
      return h;
    },
    aviso: (v, p) => ((p.n - v.q) % p.k ? `Quitando ${v.q}, por fuera de las cajas todavía quedan ${(p.n - v.q) % p.k}.` : 'Así no sobra nada, pero quitaste más de lo necesario.'),
    bien: (v, p) => `Quedan ${p.n - v.q}: caben justo en ${(p.n - v.q) / p.k} cajas.`,
  });

  const PX = i => 24 + i * 41.7;
  rotula('dv-parejas', {
    slots: p => p.metas.map((_, j) => ({ x: R(PX(7 - j)), y: 108, w: 38, h: 40 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => p.chicos.map((d, j) => `${d} · ${p.metas[j]}`).join(', '), alto: () => 166, aviso: avisa, bien: p => p.ok,
    fondo: (K, p, f) => K.t(170, 14, `parejas que multiplican ${p.n}`, 's tm') + p.chicos.map((d, j) => {
      const a = PX(j), b = PX(7 - j), alto = (4 - j) * 14;
      return K.pl(rango(17, t => [a + (b - a) * t / 16, 86 - alto * Math.sin(Math.PI * t / 16)]), ['la', 'lg', 'lf', 'lo'][j]) + K.r(a - 19, 88, 38, 40, 'fa', 8) + K.t(a, 114, d, 'b');
    }).join('') + K.f(f, K.t(170, 154, `cada arco une dos que multiplican ${p.n}`, 's to')),
  });

  figura('dv-primer-multiplo', {
    ini: () => ({ s: 1 }), manijas: p => [{ k: 's', min: 1, max: p.max, paso: 1, et: 'saltos de la rana' }],
    ok: (v, p) => v.s === Math.floor(p.muro / p.a) + 1, sol: p => ({ s: Math.floor(p.muro / p.a) + 1 }),
    texto: p => `${Math.floor(p.muro / p.a) + 1} saltos: cae en el ${(Math.floor(p.muro / p.a) + 1) * p.a}`, alto: () => 182, ms: 1700, pie: 'Mueve la cantidad de saltos.',
    dib(v, K, p, f) {
      const X = t => 16 + t * 308 / (p.a * p.max), s = R(v.s), arco = (i, cls) => K.pl(rango(13, t => [X(i * p.a + p.a * t / 12), 100 - 30 * Math.sin(Math.PI * t / 12)]), cls);
      let h = K.t(170, 16, `saltos de ${p.a} · das ${s}`, '') + K.l(10, 100, 330, 100, 'lm') + K.l(X(p.muro), 46, X(p.muro), 108, 'lf gr') + K.t(Math.max(50, Math.min(290, X(p.muro))), 40, `muro en ${p.muro}`, 's tf') + K.t(X(0), 122, '0', 's tm');
      if (!f) return h + arco(0, 'la d') + K.c(X(0), 100, 7, 'fA');
      const van = f * s;
      h += rango(Math.floor(van + 1e-6), i => arco(i, 'la') + K.c(X((i + 1) * p.a), 100, 3, 'fA') + K.t(X((i + 1) * p.a), 122, (i + 1) * p.a, 's')).join('');
      const t = van - Math.floor(van);
      return h + K.c(X(van * p.a), 100 - 30 * Math.sin(Math.PI * t), 7, f >= 1 ? 'fG' : 'fA');
    },
    aviso: (v, p) => (v.s * p.a <= p.muro ? `Con ${v.s} saltos caes en ${v.s * p.a}: todavía no pasas el muro.` : `El ${v.s * p.a} ya pasó el muro, pero antes cae en otro que también lo pasa.`),
    bien: (v, p) => `El ${v.s * p.a} es el primer múltiplo de ${p.a} después del ${p.muro}.`,
  });

  const sitiosMult = () => rango(20, i => ({ x: 38 + (i % 5) * 66, y: 24 + Math.floor(i / 5) * 40, w: 58, h: 34 }));
  toca('dv-toca-multiplos', {
    sitios: sitiosMult, cara: (K, p, i) => { const s = sitiosMult()[i]; return K.t(s.x, s.y + 6, p.desde + i, 'b'); }, alto: () => 166,
    va: (p, i) => (p.desde + i) % p.k === 0, dice: (p, i) => p.desde + i, no: (p, i) => `El ${p.desde + i} entre ${p.k} deja ${(p.desde + i) % p.k}: no es múltiplo.`,
    falta: p => `Falta un múltiplo: avanza de ${p.k} en ${p.k} y no te saltes ninguno.`, pie: 'Toca todos los múltiplos.',
  });

  const FY = i => 128 + i * 44;
  rotula('dv-palabras-division', {
    slots: p => p.metas.map((_, i) => ({ x: 170, y: FY(i), w: 100, h: 36 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => p.lineas.map((l, i) => `${l[0]} ${p.metas[i]} ${l[1]}`).join('; '), alto: p => FY(p.metas.length - 1) + 24, aviso: avisa, bien: p => p.ok,
    fondo: (K, p, f) => rango(p.a * p.b, i => K.r(170 - p.b * 9 + (i % p.b) * 18 + 1, 8 + Math.floor(i / p.b) * 18 + 1, 16, 16, 'fa', 3)).join('')
      + K.t(170, p.a * 18 + 26, `${p.a} filas de ${p.b} son ${p.a * p.b}`, 's tm') + p.lineas.map((l, i) => K.t(112, FY(i) + 5, l[0], '', 'end') + K.t(228, FY(i) + 5, l[1], '', 'start')).join('')
      + K.f(f, K.r(170 - p.b * 9 - 3, 5, p.b * 18 + 6, p.a * 18 + 6, 'fn', 4)),
  });

  const cumple = ([t, a, b], n) => (t === 'multiplo' ? n % a === 0 : t === 'divide' ? a % n === 0 : n % a === b);
  const dicho = ([t, a, b]) => (t === 'multiplo' ? `es múltiplo de ${a}` : t === 'divide' ? `es divisor de ${a}` : `entre ${a} sobran ${b}`);
  const cuentaDe = ([t, a], n) => (t === 'divide' ? `${a} ÷ ${n} deja ${a % n}` : `${n} ÷ ${a} deja ${n % a}`);
  const secreto = p => rango(p.max - p.min + 1, i => p.min + i).find(n => p.conds.every(c => cumple(c, n)));
  figura('dv-numero-secreto', {
    ini: p => ({ n: p.min }), manijas: p => [{ k: 'n', min: p.min, max: p.max, paso: 1, et: 'número de la caja' }],
    ok: (v, p) => p.conds.every(c => cumple(c, v.n)), sol: p => ({ n: secreto(p) }), texto: p => `el número es ${secreto(p)}`, alto: () => 224, ms: 1200, pie: 'Mueve el número.',
    dib(v, K, p, f) {
      const n = R(v.n);
      return p.conds.map((c, i) => { const y = 8 + i * 32, ok = cumple(c, n); return K.r(14, y, 312, 26, f >= 1 ? (ok ? 'fo' : 'ff') : 'fc', 8) + K.t(24, y + 18, dicho(c), 's', 'start') + K.f(f, K.t(316, y + 18, cuentaDe(c, n), 's', 'end')); }).join('')
        + K.r(130, 108, 80, 44, 'fa', 10) + K.t(170, 140, n, 'B');
    },
    aviso: (v, p) => { const c = p.conds.find(c => !cumple(c, v.n)); return `Con el ${v.n} falla una pista: ${cuentaDe(c, v.n)}.`; },
    bien: v => `El ${v.n} cumple todas las pistas.`,
  });

  const RX = n => 16 + n * 308 / 60;
  tiros('dv-rana-salta', {
    perilla: () => ({ et: 'Número donde cae', min: 0, max: 60, cara: v => v, lee: v => `${v}` }), meta: t => t.r, alto: 150, ms: 1700,
    dib(t, v, K, p, f) {
      let h = K.t(170, 18, `la rana salta de ${t.k} en ${t.k}`, '') + K.l(10, 108, 330, 108, 'lm') + rango(7, i => K.l(RX(i * 10), 104, RX(i * 10), 112, 'lm') + K.t(RX(i * 10), 130, i * 10, 's tm')).join('');
      if (t.muro != null) h += K.l(RX(t.muro), 52, RX(t.muro), 108, 'lf d gr') + K.t(RX(t.muro), 44, `marca ${t.muro}`, 's tf');
      const x = (v || 0) * f;
      for (let a = 0; a < x - 0.01; a += t.k) {
        const fin = Math.min(a + t.k, v), hasta = Math.min(1, (x - a) / (fin - a));
        h += K.pl(rango(9, i => { const u = hasta * i / 8; return [RX(a + (fin - a) * u), 108 - 28 * Math.sin(Math.PI * u)]; }), 'la');
      }
      const base = Math.floor(x / t.k) * t.k, tope = Math.min(base + t.k, v || 0), u = tope > base ? (x - base) / (tope - base) : 0;
      return h + K.c(RX(x), 108 - 28 * Math.sin(Math.PI * Math.min(1, u)), 8, f >= 1 && v != null ? (v === t.r ? 'fo' : 'ff') : 'fA');
    },
    falla: (t, v) => (v % t.k ? `La rana no cae en el ${v}: ${v} entre ${t.k} deja ${v % t.k}.` : `El ${v} sí es un salto de la rana, pero no el que se pide.`),
    cuenta: t => `$${t.c}$`, pie: 'Estira hasta el número y suelta: la rana salta.',
  });

  // ------------------------------------------------------------------------------------------------ 2 · criterios
  rotula('dv-sobras-nueve', {
    slots: () => [{ x: 62, y: 134, w: 56, h: 40 }, { x: 170, y: 134, w: 56, h: 40 }, { x: 278, y: 134, w: 56, h: 40 }, { x: 214, y: 202, w: 64, h: 40 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `sobran ${p.metas.slice(0, 3).join(', ')}; en total ${p.metas[3]}`, alto: () => 228, aviso: avisa, bien: p => p.ok,
    fondo(K, p, f) {
      const [c, d, u] = [...p.n].map(Number);
      let h = K.t(62, 14, `${c} de cien`, 's') + K.t(170, 14, `${d} de diez`, 's') + K.t(278, 14, `${u} sueltas`, 's');
      h += rango(c, i => { const x = 25 + (i % 3) * 26, y = 24 + Math.floor(i / 3) * 26; return K.r(x, y, 22, 22, 'fa', 3) + K.f(f, K.c(x + 17, y + 17, 3.5, 'fF')); }).join('');
      h += rango(d, i => K.r(144, 24 + i * 8, 52, 6, 'fg', 2) + K.f(f, K.c(193, 27 + i * 8, 3, 'fF'))).join('');
      h += rango(u, i => K.c(252 + (i % 4) * 17, 32 + Math.floor(i / 4) * 17, 6, f >= 1 ? 'fF' : 'fc')).join('');
      return h + K.t(170, 172, 'arriba: sobran al hacer grupos de 9', 's tm') + K.t(170, 207, 'en total sobran', '', 'end');
    },
  });

  const num = (p, d) => Number(`${p.a}${d}${p.b}`), digito = p => rango(10, d => d).find(d => num(p, d) % p.por === 0);
  figura('dv-cifra-hueco', {
    ini: () => ({ d: 0 }), manijas: () => [{ k: 'd', min: 0, max: 9, paso: 1, et: 'cifra escondida' }],
    ok: (v, p) => num(p, v.d) % p.por === 0, sol: p => ({ d: digito(p) }), texto: p => `la cifra es ${digito(p)}: ${num(p, digito(p))}`, alto: () => 214, ms: 1500, pie: 'Mueve la cifra.',
    dib(v, K, p, f) {
      const d = R(v.d), s = [...p.a, String(d), ...p.b], hueco = p.a.length, S = cifras(num(p, d));
      let h = s.map((c, i) => { const x = 170 + (i - (s.length - 1) / 2) * 46; return K.r(x - 20, 14, 40, 46, i === hueco ? 'fg' : 'fc', 8) + K.t(x, 47, c, 'B'); }).join('');
      if (!f) return h + K.t(170, 96, `debe ser divisible entre ${p.por}`, 'ta');
      h += K.t(170, 80, `las cifras suman ${S}`, 's') + rango(Math.ceil(f * S), i => { const g = Math.floor(i / p.por), x = 20 + (g % 2) * 156 + (i % p.por) * 16, y = 96 + Math.floor(g / 2) * 18; return K.c(x, y, 6, i >= S - S % p.por ? 'ff' : 'fa'); }).join('');
      return h + (f >= 1 ? K.t(170, 154, S % p.por ? `sobran ${S % p.por}` : `grupos de ${p.por} exactos`, S % p.por ? 's tf' : 's to') : '');
    },
    aviso: (v, p) => `Con ${v.d} las cifras suman ${cifras(num(p, v.d))}: al armar grupos de ${p.por} sobran ${cifras(num(p, v.d)) % p.por}.`,
    bien: (v, p) => `El ${num(p, v.d)} es divisible entre ${p.por}: sus cifras suman ${cifras(num(p, v.d))}.`,
  });

  rotula('dv-parte-cien', {
    slots: p => p.metas.map((_, i) => ({ x: 282, y: 108 + i * 46, w: 60, h: 38 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => p.metas.join(', '), alto: () => 224, aviso: avisa, bien: p => p.ok,
    fondo: (K, p, f) => K.t(170, 16, `${p.n} = ${p.c} cientos y ${p.r}`, 'ta') + rango(p.c, i => { const x = 71 + (i % 9) * 22, y = 28 + Math.floor(i / 9) * 22; return K.r(x, y, 18, 18, f >= 1 ? 'fo' : 'fa', 3); }).join('')
      + ['de cada cien, entre 4, sobran', 'lo que falta revisar es', `${p.r} es 4 veces`].map((t, i) => K.t(242, 113 + i * 46, t, 's', 'end')).join(''),
  });

  const SEIS = () => malla(6, 3, 94, 54, 96, 44);
  toca('dv-dos-puertas', {
    sitios: SEIS, cara: (K, p, i) => K.t(SEIS()[i].x, SEIS()[i].y + 6, p.nums[i], 'b'), alto: () => 174,
    fondo: K => K.r(42, 8, 112, 44, 'fa', 10) + K.t(98, 35, 'puerta del 2', 's') + K.r(186, 8, 112, 44, 'fg', 10) + K.t(242, 35, 'puerta del 3', 's') + K.ar(158, 30, 182, 30, 'lm'),
    va: (p, i) => p.nums[i] % 6 === 0, dice: (p, i) => p.nums[i],
    no: (p, i) => (p.nums[i] % 2 ? `El ${p.nums[i]} es impar: no pasa la puerta del 2.` : `Las cifras del ${p.nums[i]} suman ${cifras(p.nums[i])}: no pasa la puerta del 3.`),
    falta: () => 'Falta otro número que pasa por las dos puertas.', pie: 'Toca los que pasan las dos puertas.',
  });

  const paso = p => p.por.reduce(mcm, 1), meta = p => rango(p.max + 1, k => k).find(k => (p.n + k) % paso(p) === 0);
  figura('dv-odometro', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'kilómetros que avanzas' }],
    ok: (v, p) => v.k === meta(p), sol: p => ({ k: meta(p) }), texto: p => `avanzar ${meta(p)} km, hasta ${p.n + meta(p)}`, alto: () => 214, ms: 1200, pie: 'Avanza y mira el marcador.',
    dib(v, K, p, f) {
      const k = R(v.k), s = String(p.n + k);
      let h = K.t(170, 18, `desde ${p.n} avanzas ${k}`, 's tm') + [...s].map((c, i) => { const x = 170 + (i - (s.length - 1) / 2) * 44; return K.r(x - 19, 30, 38, 46, 'fc', 6) + K.t(x, 63, c, 'B'); }).join('');
      p.por.forEach((d, i) => { const x = 170 + (i - (p.por.length - 1) / 2) * 130, si = (p.n + k) % d === 0; h += K.c(x, 108, 15, f >= 0.5 ? (si ? 'fo' : 'ff') : 'fc') + K.t(x, 142, `entre ${d}`, 's') + (f >= 1 ? K.t(x, 113, si ? '✓' : '✗', 'b') : ''); });
      return h;
    },
    aviso(v, p) { const m = p.n + v.k, d = p.por.find(d => m % d); return d ? `El ${m} no sirve: entre ${d} sobran ${m % d}.` : `El ${m} sirve, pero antes había otro más cercano.`; },
    bien: (v, p) => `El ${p.n + v.k} es el primero que es divisible entre ${p.por.join(' y entre ')}.`,
  });

  rotula('dv-once-zigzag', {
    slots: () => [0, 1, 2].map(i => ({ x: 270, y: 106 + i * 44, w: 60, h: 38 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => `sumas ${p.metas[0]} y ${p.metas[1]}; diferencia ${p.metas[2]}`, alto: () => 218, aviso: avisa, bien: p => p.ok,
    fondo: (K, p, f) => [...p.n].map((c, i) => { const x = 80 + i * 60, l = p.n.length - i; return K.r(x - 22, 8, 44, 46, l % 2 ? 'fg' : 'fa', 8) + K.t(x, 41, c, 'B') + K.t(x, 72, `${l}º`, 's tm'); }).join('')
      + ['amarillas: 1º y 3º suman', 'las otras: 2º y 4º suman', 'la diferencia es'].map((t, i) => K.t(230, 111 + i * 44, t, 's', 'end')).join('')
      + K.f(f, K.r(8, 4, 324, 56, 'fn', 10)),
  });

  tiros('dv-falta-sumar', {
    perilla: () => ({ et: 'Cuánto sumas', min: 0, max: 9, cara: v => v, lee: v => `suma ${v}` }), meta: t => t.r, alto: 154, ms: 1400,
    dib(t, v, K, p, f) {
      const X = i => 26 + i * 32, k = (v || 0) * f, ok = v != null && (t.n + v) % t.d === 0;
      let h = K.r(110, 8, 120, 42, 'fc', 8) + K.t(170, 38, f >= 1 && v != null ? t.n + v : t.n, 'B') + K.t(170, 68, `se busca: divisible entre ${t.d}`, 's ta') + K.l(14, 104, 326, 104, 'lm');
      h += rango(10, i => K.l(X(i), 100, X(i), 108, 'lm') + K.t(X(i), 126, `+${i}`, 's tm')).join('');
      return h + K.c(X(k), 104, 8, f >= 1 && v != null ? (ok ? 'fo' : 'ff') : 'fA') + (f >= 1 && v != null ? K.t(170, 148, ok ? 'división exacta' : `sobran ${(t.n + v) % t.d}`, ok ? 's to' : 's tf') : '');
    },
    falla: (t, v) => ((t.n + v) % t.d ? `Queda ${t.n + v}: entre ${t.d} deja ${(t.n + v) % t.d}.` : 'Así queda exacto, pero se podía sumando menos.'),
    cuenta: t => `$${t.c}$`, pie: 'Estira hasta lo que hay que sumar y suelta.',
  });

  // ------------------------------------------------------------------------------------------------ 3 · primos y factorización
  const cribados = p => rango((p.hasta - p.desde) / 2 + 1, i => p.desde + 2 * i);
  const CR = i => ({ x: 33 + (i % 6) * 55, y: 48 + Math.floor(i / 6) * 46, w: 48, h: 38 });
  toca('dv-criba', {
    sitios: p => cribados(p).map((_, i) => CR(i)), cara: (K, p, i) => K.t(CR(i).x, CR(i).y + 6, cribados(p)[i], 'b'), alto: p => CR(cribados(p).length - 1).y + 24,
    fondo: (K, p) => K.t(170, 18, `sin los pares · turno del ${p.k}`, 's ta'),
    va: (p, i) => cribados(p)[i] % p.k === 0 && cribados(p)[i] !== p.k, dice: (p, i) => cribados(p)[i],
    no: (p, i) => { const n = cribados(p)[i]; return n === p.k ? `El ${n} no se tacha: es el primo que está tachando.` : `El ${n} entre ${p.k} deja ${n % p.k}: el ${p.k} no lo tacha.`; },
    falta: p => `Falta uno: cuenta de ${p.k} en ${p.k} a partir del ${p.k}.`, pie: 'Toca los que se tachan.',
  });

  const ultimoPrimo = p => p.primos.reduce((a, q, i) => (q * q <= p.n ? i : a), 0);
  figura('dv-hasta-raiz', {
    ini: () => ({ i: 0 }), manijas: p => [{ k: 'i', min: 0, max: p.primos.length - 1, paso: 1, et: 'último primo que pruebas', rot: v => String(p.primos[R(v.i)]) }],
    ok: (v, p) => v.i === ultimoPrimo(p), sol: p => ({ i: ultimoPrimo(p) }), texto: p => `basta probar hasta el ${p.primos[ultimoPrimo(p)]}`, alto: () => 226, ms: 1400, pie: 'Mueve hasta dónde pruebas.',
    dib(v, K, p, f) {
      const i = R(v.i), q = p.primos[i], sig = p.primos[i + 1];
      let h = K.t(170, 26, `¿es primo el ${p.n}?`, 'b') + p.primos.map((m, j) => { const x = 170 + (j - (p.primos.length - 1) / 2) * 52; return K.r(x - 22, 44, 44, 36, j <= i ? 'fa' : 'fc', 8) + K.t(x, 68, m, ''); }).join('') + K.t(170, 102, `pruebas ${i + 1} ${i ? 'primos' : 'primo'}`, 's tm');
      return h + K.f(f, K.t(170, 128, `${q} · ${q} = ${q * q}`, q * q <= p.n ? 'to' : 'tf')) + (sig ? K.f(f * 2 - 1, K.t(170, 152, `${sig} · ${sig} = ${sig * sig}`, sig * sig > p.n ? 'tg' : 'tf')) : '');
    },
    aviso(v, p) { const q = p.primos[v.i], s = p.primos[v.i + 1]; return q * q > p.n ? `${q} · ${q} = ${q * q} ya pasa de ${p.n}: no hace falta llegar tan lejos.` : `Después del ${q} sigue el ${s}, y ${s} · ${s} = ${s * s} no pasa de ${p.n}.`; },
    bien: (v, p) => `Basta probar hasta el ${p.primos[v.i]}: con el siguiente ya se pasa de ${p.n}.`,
  });

  const prod = (v, p) => p.primos.reduce((a, q, i) => a * q ** R(v[`x${i}`]), 1);
  const expo = (n, q) => { let k = 0; while (n % q === 0) { n /= q; k++; } return k; };
  const desarma = (n, ps) => ps.flatMap(q => Array(expo(n, q)).fill(q)).join(' · ');
  figura('dv-ladrillos', {
    ini: p => Object.fromEntries(p.primos.map((_, i) => [`x${i}`, 0])), manijas: p => p.primos.map((q, i) => ({ k: `x${i}`, min: 0, max: p.max, paso: 1, et: `ladrillos del ${q}` })),
    ok: (v, p) => prod(v, p) === p.n, sol: p => Object.fromEntries(p.primos.map((q, i) => [`x${i}`, expo(p.n, q)])), texto: p => `${p.n} = ${desarma(p.n, p.primos)}`, alto: () => 272, ms: 1100, pie: 'Pon los ladrillos de cada primo.',
    dib(v, K, p, f) {
      let h = K.t(326, 30, `meta: ${p.n}`, 'ta', 'end');
      p.primos.forEach((q, i) => { const y = 8 + i * 32; h += K.t(34, y + 18, `del ${q}`, 's tm') + rango(R(v[`x${i}`]), j => K.r(60 + j * 38, y, 34, 26, ['fa', 'fg', 'ff'][i % 3], 5) + K.t(77 + j * 38, y + 18, q, '')).join(''); });
      return h + K.f(f, K.t(170, 118, `el producto es ${prod(v, p)}`, prod(v, p) === p.n ? 'to' : 'tf'));
    },
    aviso: (v, p) => `Con esos ladrillos el producto es ${prod(v, p)} y se busca ${p.n}.`,
    bien: (v, p) => `${p.n} = ${desarma(p.n, p.primos)}.`,
  });

  const cuantos = (l, q) => l.filter(x => x === q).length, primosDe = n => { const out = []; for (let d = 2; n > 1; d++) while (n % d === 0) { out.push(d); n /= d; } return out; };
  const total = p => p.bloques.reduce((a, b) => a * b, 1);
  toca('dv-quien-divide', {
    sitios: () => malla(6, 3, 92, 54, 96, 44), cara: (K, p, i) => { const s = malla(6, 3, 92, 54, 96, 44)[i]; return K.t(s.x, s.y + 6, p.nums[i], 'b'); }, alto: () => 172,
    fondo: (K, p) => { const x0 = 192 - p.bloques.length * 22; return K.t(x0 - 10, 37, `${total(p)} =`, 'b', 'end') + p.bloques.map((q, i) => K.r(x0 + i * 44, 12, 38, 36, 'fa', 6) + K.t(x0 + i * 44 + 19, 36, q, 'b')).join(''); },
    va: (p, i) => total(p) % p.nums[i] === 0, dice: (p, i) => p.nums[i],
    no: (p, i) => { const l = primosDe(p.nums[i]), q = l.find(q => cuantos(l, q) > cuantos(p.bloques, q)); return `Para armar el ${p.nums[i]} faltan ladrillos del ${q}.`; },
    falta: () => 'Falta otro número que sí se arma con los ladrillos de arriba.', pie: 'Toca los que dividen al número.',
  });

  rotula('dv-dos-caminos', {
    slots: () => [180, 220, 270, 310].map(x => ({ x, y: 136, w: 36, h: 36 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => `126 = ${p.metas.join(' · ')}`, alto: () => 196, aviso: avisa, bien: p => p.ok,
    fondo(K, p, f) {
      const linea = (a, b, c, d) => K.l(a, b, c, d, 'lm'), primo = (x, y, t) => K.c(x, y, 13, 'fa') + K.t(x, y + 5, t, '');
      let h = K.t(74, 22, '126', 'b') + linea(68, 28, 44, 52) + linea(80, 28, 100, 52) + primo(40, 66, 2) + K.t(104, 70, '63', 'b') + linea(98, 76, 80, 98) + linea(110, 76, 128, 98) + primo(76, 112, 7) + K.t(130, 116, '9', 'b') + linea(124, 122, 112, 144) + linea(136, 122, 146, 144) + primo(108, 158, 3) + primo(148, 158, 3);
      h += K.t(245, 22, '126', 'b') + linea(238, 28, 206, 56) + linea(252, 28, 284, 56) + K.t(200, 74, '6', 'b') + K.t(290, 74, '21', 'b');
      h += linea(194, 80, 180, 116) + linea(206, 80, 220, 116) + linea(284, 80, 270, 116) + linea(296, 80, 310, 116);
      return h + K.t(70, 190, 'un camino', 's tm') + K.t(245, 190, 'otro camino', 's tm') + K.f(f, K.r(160, 114, 170, 44, 'fn', 8));
    },
  });

  const cadena = (t, k) => { let n = t.n, i = 0; while (i < k && n % t.p === 0) { n /= t.p; i++; } return { n, i }; };
  tiros('dv-torre-factores', {
    perilla: () => ({ et: 'Veces que está', min: 0, max: 6, cara: v => v, lee: v => `${v} ${v === 1 ? 'vez' : 'veces'}` }), meta: t => t.r, alto: 150, ms: 1600,
    dib(t, v, K, p, f) {
      const k = Math.floor((v || 0) * f + 1e-6), X = i => 24 + i * 48;
      let h = K.t(170, 18, `¿cuántos ${t.p} hay dentro del ${t.n}?`, '') + K.c(X(0), 70, 19, 'fc') + K.t(X(0), 75, t.n, '');
      for (let i = 1; i <= k; i++) {
        const antes = cadena(t, i - 1), ahora = cadena(t, i);
        h += K.l(X(i - 1) + 20, 70, X(i) - 20, 70, 'lm');
        if (ahora.i < i) { h += K.c(X(i), 70, 19, 'ff') + K.t(X(i), 76, '✗', 'b'); break; }
        h += K.c(X(i), 70, 19, 'fa') + K.t(X(i), 75, antes.n / t.p, '') + K.r(X(i) - 17, 98, 34, 26, 'fg', 5) + K.t(X(i), 116, t.p, '');
      }
      if (f >= 1 && v != null) h += K.t(170, 144, v === t.r ? 'ya no queda ninguno por sacar' : v < t.r ? 'todavía queda por sacar' : 'esa división no es exacta', v === t.r ? 's to' : 's tf');
      return h;
    },
    falla: (t, v) => (v < t.r ? `Sacaste ${v}: lo que queda, ${cadena(t, v).n}, todavía se divide entre ${t.p}.` : `Son demasiadas: llega una división entre ${t.p} que no es exacta.`),
    cuenta: t => `$${t.c}$`, pie: 'Estira hasta las veces y suelta: el número se divide.',
  });

  // ------------------------------------------------------------------------------------------------ 4 · máximo común divisor
  const COM = () => malla(8, 4, 100, 50, 72, 40);
  toca('dv-comunes', {
    sitios: COM, cara: (K, p, i) => K.t(COM()[i].x, COM()[i].y + 6, p.nums[i], 'b'), alto: () => 174,
    fondo: (K, p) => { const u = 240 / Math.max(p.a, p.b); return [p.a, p.b].map((n, i) => K.t(60, 24 + i * 30, n, 'b', 'end') + K.r(72, 10 + i * 30, n * u, 18, i ? 'fg' : 'fa', 4)).join(''); },
    va: (p, i) => p.a % p.nums[i] === 0 && p.b % p.nums[i] === 0, dice: (p, i) => p.nums[i],
    no: (p, i) => { const d = p.nums[i], n = p.a % d ? p.a : p.b; return `El ${n} entre ${d} deja ${n % d}: el ${d} no es común.`; },
    falta: () => 'Falta un divisor que sirve para los dos números.', pie: 'Toca los divisores comunes.',
  });

  figura('dv-bolsas', {
    ini: () => ({ n: 1 }), manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: 'bolsas iguales' }],
    ok: (v, p) => v.n === gcd(p.a, p.b), sol: p => ({ n: gcd(p.a, p.b) }), texto: p => `${gcd(p.a, p.b)} bolsas, con ${p.a / gcd(p.a, p.b)} y ${p.b / gcd(p.a, p.b)}`, alto: () => 232, ms: 1700, pie: 'Mueve cuántas bolsas armas.',
    dib(v, K, p, f) {
      const n = R(v.n);
      if (!f) {
        let y = 16, h = '';
        [[p.a, p.na, 'fa'], [p.b, p.nb, 'fg']].forEach(([m, nom, c]) => { h += K.t(170, y, `${m} ${nom}`, 's') + rango(m, i => K.c(37 + (i % 20) * 14, y + 14 + Math.floor(i / 20) * 14, 5, c)).join(''); y += 20 + Math.ceil(m / 20) * 14 + 14; });
        return h + K.t(170, 164, `repartir en ${n} ${n === 1 ? 'bolsa' : 'bolsas'}`, 'ta');
      }
      const qa = Math.floor(p.a / n), qb = Math.floor(p.b / n), sa = p.a % n, sb = p.b % n;
      let h = rango(Math.ceil(f * n), i => { const x = 16 + (i % 6) * 52, y = 8 + Math.floor(i / 6) * 36; return K.r(x, y, 48, 31, 'fc', 7) + K.t(x + 15, y + 20, qa, 's ta') + K.t(x + 33, y + 20, qb, 's tg'); }).join('');
      if (f >= 1) h += K.t(170, 168, sa || sb ? `sobran ${sa} ${p.na} y ${sb} ${p.nb}` : 'no sobra nada', sa || sb ? 's tf' : 's to');
      return h;
    },
    aviso: (v, p) => (p.a % v.n || p.b % v.n ? `Con ${v.n} bolsas iguales sobran ${p.a % v.n} ${p.na} y ${p.b % v.n} ${p.nb}.` : 'No sobra nada, pero se pueden armar más bolsas.'),
    bien: (v, p) => `${v.n} bolsas, cada una con ${p.a / v.n} ${p.na} y ${p.b / v.n} ${p.nb}.`,
  });

  const grupos = p => [p.izq, p.med, p.der, [p.mcd]], metasV = p => grupos(p).flat();
  const juzgaV = (q, p) => { let i = 0; return grupos(p).flatMap(g => { const queda = [...g]; return g.map(() => { const k = queda.indexOf(q[i++]?.[0]); if (k < 0) return false; queda.splice(k, 1); return true; }); }); };
  const colu = (x, n) => rango(n, j => ({ x, y: 92 + (j - (n - 1) / 2) * 40, w: 36, h: 36 }));
  rotula('dv-venn-primos', {
    slots: p => [...colu(92, p.izq.length), ...colu(170, p.med.length), ...colu(248, p.der.length), { x: 214, y: 202, w: 56, h: 36 }],
    fichas: p => p.fichas, metas: metasV, juzga: juzgaV, texto: p => `en el centro ${p.med.join(' · ')}: el MCD es ${p.mcd}`, alto: () => 226,
    bien: p => `El centro guarda ${p.med.join(' · ')}: multiplicados dan ${p.mcd}.`,
    aviso(q, p) {
      const i = juzgaV(q, p).indexOf(false), a = p.izq.length, b = a + p.med.length, c = b + p.der.length;
      if (i < a) return `A la izquierda van los primos que solo le quedan al ${p.na}.`;
      if (i < b) return 'En el centro van solo los primos que tienen los dos, emparejados.';
      if (i < c) return `A la derecha van los primos que solo le quedan al ${p.nb}.`;
      return 'El MCD se obtiene multiplicando lo que quedó en el centro.';
    },
    fondo: (K, p, f) => K.c(126, 92, 76, 'fa') + K.c(214, 92, 76, 'fg') + K.t(38, 24, p.na, 'b ta') + K.t(302, 24, p.nb, 'b tg') + K.t(176, 207, 'MCD =', 'b', 'end')
      + K.f(f, K.t(38, 168, 'solo uno', 's tm') + K.t(170, 179, 'de los dos', 's to') + K.t(302, 168, 'solo uno', 's tm')),
  });

  // Los cuadrados más grandes posibles, uno tras otro, hasta llenar el rectángulo de A × B.
  const cuadros = (A, B) => { const out = []; let x = 0, y = 0, w = A, h = B, c = 0; while (w > 0 && h > 0) { const s = Math.min(w, h); out.push([x, y, s, c]); if (w >= h) { x += s; w -= s; if (w < s) c++; } else { y += s; h -= s; if (h < s) c++; } } return out; };
  rotula('dv-cuadrados-euclides', {
    slots: p => p.metas.map((_, i) => ({ x: 284, y: 174 + i * 44, w: 56, h: 38 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 286, aviso: avisa, bien: p => p.ok,
    fondo(K, p, f) {
      const u = 280 / p.A, x0 = 36, y0 = 8;
      let h = K.r(x0, y0, p.A * u, p.B * u, 'fc', 0) + K.t(x0 - 8, y0 + p.B * u / 2 + 5, p.B, 's', 'end') + K.t(x0 + p.A * u / 2, y0 + p.B * u + 17, p.A, 's');
      const q = cuadros(p.A, p.B);
      h += q.slice(0, Math.ceil((f || 0) * q.length)).map(([x, y, s, c]) => K.r(x0 + x * u, y0 + y * u, s * u, s * u, ['fa', 'fg', 'ff', 'fo'][c % 4], 0) + K.t(x0 + (x + s / 2) * u, y0 + (y + s / 2) * u + 5, s, 's')).join('');
      return h + [`cuadrados de lado ${p.B} que caben`, 'ancho de la franja que sobra', 'lado del último cuadrado'].map((t, i) => K.t(246, 179 + i * 44, t, 's', 'end')).join('');
    },
  });

  const PAR = () => rango(6, i => ({ x: i % 2 ? 248 : 92, y: 28 + Math.floor(i / 2) * 52, w: 140, h: 42 }));
  toca('dv-primos-entre-si', {
    sitios: PAR, cara: (K, p, i) => K.t(PAR()[i].x, PAR()[i].y + 6, `${p.pares[i][0]} y ${p.pares[i][1]}`, 'b'), alto: () => 158,
    va: (p, i) => gcd(...p.pares[i]) === 1, dice: (p, i) => `${p.pares[i][0]} y ${p.pares[i][1]}`,
    no: (p, i) => { const [a, b] = p.pares[i]; return `El ${a} y el ${b} se pueden dividir los dos entre ${gcd(a, b)}.`; },
    falta: () => 'Falta otra pareja: busca si comparten algún divisor además del 1.', pie: 'Toca las parejas primas entre sí.',
  });

  XG.cuenta('dv-reparte-trozos', 74, (K, p, f) => {
    const u = 270 / Math.max(p.a, p.b);
    return [p.a, p.b].map((n, i) => { const y = 12 + i * 34; return K.t(44, y + 14, n, 's', 'end') + K.r(52, y, n * u, 20, i ? 'fg' : 'fa', 3) + rango(Math.floor((f || 0) * (n / p.s - 1) + 1e-6), j => K.l(52 + (j + 1) * p.s * u, y - 3, 52 + (j + 1) * p.s * u, y + 23, 'gr')).join(''); }).join('');
  });
  ariGuia('dv-reparte-trozos', 'rotula');

  tiros('dv-corta-cinta', {
    perilla: () => ({ et: 'Largo del trozo (cm)', min: 0, max: 20, cara: v => v, lee: v => `${v} cm` }), meta: t => t.r, alto: 154, ms: 1700,
    dib(t, v, K, p, f) {
      const u = 292 / Math.max(t.a, t.b);
      let h = '';
      [t.a, t.b].forEach((n, i) => {
        const y = 30 + i * 54;
        h += K.t(24, y - 8, `cinta de ${n} cm`, 's', 'start') + K.r(24, y, n * u, 24, i ? 'fg' : 'fa', 3);
        if (!v || !f) return;
        const van = Math.floor(f * Math.floor(n / v) + 1e-6);
        h += rango(van, j => K.l(24 + (j + 1) * v * u, y - 3, 24 + (j + 1) * v * u, y + 27, 'gr')).join('');
        if (f >= 1 && n % v) h += K.r(24 + (n - n % v) * u, y, (n % v) * u, 24, 'ff', 2);
      });
      if (f >= 1 && v) h += K.t(170, 144, t.a % v || t.b % v ? `sobran ${t.a % v} y ${t.b % v} cm` : 'no sobra nada', t.a % v || t.b % v ? 's tf' : 's to');
      return h;
    },
    falla: (t, v) => (!v ? 'Cada trozo tiene que medir algo.' : t.a % v || t.b % v ? `Con trozos de ${v} cm sobran ${t.a % v} y ${t.b % v} cm.` : `Con ${v} cm no sobra nada, pero hay un trozo más largo.`),
    cuenta: t => `$${t.c}$`, pie: 'Estira hasta el largo y suelta: las cintas se cortan.',
  });

  // ------------------------------------------------------------------------------------------------ 5 · mínimo común múltiplo
  const OCHO = () => malla(8, 4, 58, 50, 72, 40);
  toca('dv-multiplos-comunes', {
    sitios: OCHO, cara: (K, p, i) => K.t(OCHO()[i].x, OCHO()[i].y + 6, p.nums[i], 'b'), alto: () => 132,
    fondo: (K, p) => K.t(170, 20, `múltiplos de ${p.a} y también de ${p.b}`, 'ta'),
    va: (p, i) => p.nums[i] % p.a === 0 && p.nums[i] % p.b === 0, dice: (p, i) => p.nums[i],
    no: (p, i) => { const n = p.nums[i], d = n % p.a ? p.a : p.b; return `El ${n} entre ${d} deja ${n % d}: no está en las dos listas.`; },
    falta: () => 'Falta otro número que está en las dos listas.', pie: 'Toca los múltiplos comunes.',
  });

  const ruedas = p => { const k = Math.min(60 / Math.max(p.a, p.b), 132 / (p.a + p.b)), r1 = p.a * k, r2 = p.b * k, x1 = 170 - r1 - r2 - 5 + r1; return { r1, r2, x1, x2: x1 + r1 + r2 + 10 }; };
  const vueltas = p => mcm(p.a, p.b) / p.a;
  figura('dv-engranajes', {
    ini: () => ({ n: 1 }), manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: 'vueltas de la rueda pequeña' }],
    ok: (v, p) => v.n === vueltas(p), sol: p => ({ n: vueltas(p) }), texto: p => `${vueltas(p)} vueltas de la pequeña`, alto: () => 264, ms: 2200, pie: 'Mueve las vueltas. Al comprobar giran.',
    dib(v, K, p, f) {
      const n = R(v.n), { r1, r2, x1, x2 } = ruedas(p), y = 100;
      const rueda = (x, r, dientes, giro, cls) => K.c(x, y, r, cls) + rango(dientes, i => { const g = giro + i * 360 / dientes; return K.l(...K.at(x, y, r, g), ...K.at(x, y, r + 5, g), 'gr'); }).join('') + K.l(x, y, ...K.at(x, y, r - 4, 90 + giro), 'lf gr') + K.c(...K.at(x, y, r - 7, 90 + giro), 5, 'fF') + K.c(x, y, 4, 'fk');
      let h = K.t(170, 16, `vueltas de la pequeña: ${n}`, 's') + K.l(x1, y - r1 - 16, x1, y - r1 - 8, 'lg gr') + K.l(x2, y - r2 - 16, x2, y - r2 - 8, 'lg gr');
      const g = f * n * 360;
      h += rueda(x1, r1, p.a, -g, 'fa') + rueda(x2, r2, p.b, g * p.a / p.b, 'fg') + K.t(x1, 184, `${p.a} dientes`, 's ta') + K.t(x2, 184, `${p.b} dientes`, 's tg');
      if (f >= 1) { const ok = n * p.a % p.b === 0; h += K.t(170, 202, ok ? 'las dos marcas vuelven arriba' : 'la marca grande quedó corrida', ok ? 's to' : 's tf'); }
      return h;
    },
    aviso: (v, p) => (v.n * p.a % p.b ? `Con ${v.n} vueltas pasan ${v.n * p.a} dientes: la grande no completa vueltas enteras.` : 'Las marcas coinciden, pero ya habían coincidido antes.'),
    bien: (v, p) => `Pasan ${v.n * p.a} dientes: ${v.n} vueltas de la pequeña y ${v.n * p.a / p.b} de la grande.`,
  });

  figura('dv-balanza-mcm', {
    ini: p => ({ m: p.paso }), manijas: p => [{ k: 'm', min: p.paso, max: p.max, paso: p.paso, et: 'el MCM' }],
    ok: (v, p) => p.g * v.m === p.a * p.b, sol: p => ({ m: p.a * p.b / p.g }), texto: p => `MCM = ${p.a * p.b / p.g}`, alto: () => 222, ms: 1200, pie: 'Mueve el MCM.',
    dib(v, K, p, f) {
      const m = R(v.m), I = p.a * p.b, D = p.g * m, t = f * Math.max(-1, Math.min(1, (I - D) / I * 2)) * 16, yl = 62 + t, yr = 62 - t;
      const plato = (x, y, s, cls) => K.l(x, y, x, y + 14, 'lm') + K.r(x - 56, y + 14, 112, 38, cls, 8) + K.t(x, y + 39, s, 'b');
      let h = K.t(170, 18, `MCD = ${p.g}`, 'ta') + K.p([[154, 132], [186, 132], [170, 68]], 'fc') + K.l(78, yl, 262, yr, 'la gr') + K.c(170, 62, 5, 'fA') + plato(78, yl, `${p.a} × ${p.b}`, 'fa') + plato(262, yr, `${p.g} × ${m}`, 'fg');
      if (f >= 1) h += K.t(78, 148, I, 'ta') + K.t(262, 148, D, I === D ? 'to' : 'tf');
      return h;
    },
    aviso: (v, p) => `${p.g} × ${v.m} = ${p.g * v.m} y ${p.a} × ${p.b} = ${p.a * p.b}: la balanza no queda pareja.`,
    bien: (v, p) => `Quedan iguales: ${p.a} × ${p.b} = ${p.g} × ${v.m}.`,
  });

  const CAL = d => [50 + ((d - 1) % 6) * 48, 40 + Math.floor((d - 1) / 6) * 34];
  figura('dv-calendario', {
    ini: () => ({ d: 1 }),
    manijas: p => [{ k: 'd', min: 1, max: p.max, paso: 1, en: v => CAL(R(v.d)), rot: v => String(R(v.d)),
      de: (x, y) => { const c = Math.max(0, Math.min(5, R((x - 50) / 48))), f = Math.max(0, Math.min(Math.ceil(p.max / 6) - 1, R((y - 40) / 34))); return Math.min(p.max, f * 6 + c + 1); } }],
    ok: (v, p) => v.d === mcm(p.a, p.b), sol: p => ({ d: mcm(p.a, p.b) }), texto: p => `el día ${mcm(p.a, p.b)}`, alto: () => 234, ms: 1800, pie: 'Arrastra la marca hasta el día.',
    dib(v, K, p, f) {
      const d = R(v.d);
      let h = K.t(170, 16, 'día 0: hoy se hicieron las dos', 's tm');
      h += rango(p.max, i => {
        const k = i + 1, [x, y] = CAL(k), visto = f > 0 && k <= f * p.max, a = k % p.a === 0, b = k % p.b === 0;
        return K.r(x - 21, y - 14, 42, 28, visto && a && b ? 'fo' : 'fc', 6) + K.t(x, y + 5, k, 's') + (visto && a ? K.c(x - 14, y - 7, 4, 'fG') : '') + (visto && b ? K.c(x + 14, y - 7, 4, 'fA') : '');
      }).join('');
      const [x, y] = CAL(d);
      h += K.r(x - 23, y - 16, 46, 32, 'fn', 8);
      return h + K.f(f, K.c(18, 220, 4, 'fG') + K.t(28, 224, p.na, 's tg', 'start') + K.c(182, 220, 4, 'fA') + K.t(192, 224, p.nb, 's ta', 'start'));
    },
    aviso: (v, p) => (v.d % p.a || v.d % p.b ? `El día ${v.d} no coinciden: no toca ${v.d % p.a ? p.na : p.nb}.` : `El día ${v.d} coinciden, pero ya habían coincidido antes.`),
    bien: (v, p) => `El día ${v.d} vuelven a tocar las dos tareas.`,
  });

  const LX = s => 34 + s * 7.2;
  tiros('dv-luces-juntas', {
    perilla: () => ({ et: 'Segundo', min: 0, max: 40, cara: v => v, lee: v => `segundo ${v}` }), meta: t => t.r, alto: 154, ms: 1900,
    dib(t, v, K, p, f) {
      const hasta = (v || 0) * f;
      let h = '';
      [t.a, t.b].forEach((n, i) => {
        const y = 44 + i * 52;
        h += K.t(34, y - 18, `cada ${n} segundos`, 's', 'start') + K.l(LX(0), y, LX(40), y, 'lm') + K.c(LX(0), y, 6, i ? 'fG' : 'fA');
        h += rango(Math.floor(hasta / n + 1e-6), j => K.c(LX((j + 1) * n), y, 6, i ? 'fG' : 'fA')).join('');
      });
      h += rango(5, i => K.t(LX(i * 10), 124, i * 10, 's tm')).join('');
      if (f >= 1 && v) { const si = v % t.a === 0 && v % t.b === 0; h += K.l(LX(v), 34, LX(v), 108, si ? 'lo gr d' : 'lf gr d') + K.t(170, 146, si ? `en el ${v} encienden las dos` : `en el ${v} no encienden las dos`, si ? 's to' : 's tf'); }
      return h;
    },
    falla: (t, v) => (!v ? 'En el segundo 0 salen juntas: busca la próxima vez.' : v % t.a || v % t.b ? `En el segundo ${v} no encienden las dos.` : 'Ahí coinciden, pero ya habían coincidido antes.'),
    cuenta: t => `$${t.c}$`, pie: 'Estira hasta el segundo y suelta: las luces corren.',
  });
}
;
//#archivo js/games/ari-escena-signos.js
// Aritmética · mundo «Números con Signo» (spec 2026-12-01-aritmetica-mundos): juegos propios sobre XG.figura, XG.rotula y
// XG.tiros. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que se hizo. En una figura las
// manijas desaparecen al calificar: por eso con f > 0 el dibujo pinta lo que eligió el estudiante.
//   sg-altura       params { cero, cosas: [{ n, el, v }] }                         v { h0, h1, h2 }  alturas sobre y bajo el 0
//   sg-orden        params { nums, extra }                                         rótulos: del más frío al más caliente
//   sg-espejo       params { expr, a, veces, min, max }                            v { x }  opuesto repetido
//   sg-gemelos      params { d, min, max }                                         v { a, b }  los dos con |x| = d
//   sg-pasos-entre  params { a, b, na, nb, min, max }                              v { d }  pasos entre dos números
//   sg-sonar        params { tiros: [{ q, r, c, e? }] }                            posición en la recta (−10 a 10)
//   sg-neutros      params { r, n }                                                v { p, q }  fichas +1 y −1
//   sg-salto-falta  params { de, a, na, nb, min, max }                             v { d }  número que se suma
//   sg-opuesto-suma params { filas: [{ izq, base, m: [opuesto, resultado] }], fichas }
//   sg-magico       params { celdas: [9], huecos, suma, extra }                    cuadro mágico con signos
//   sg-piramide     params { filas, huecos: [[fila, col]], extra, mira }           cada ladrillo suma los dos de abajo
//   sg-ascensor     params { tiros }                                               piso (−10 a 10)
//   sg-patron       params { n, veces, dadas, fichas }                             la columna que explica menos por menos
//   sg-pelicula     params { vel, t, min, max }                                    v { x }  dónde estaba o estará
//   sg-reparte      params { d, n, L }                                             v { q }  cociente con signo
//   sg-potencias    params { filas: [{ e, m, abre, mira }], extra }
//   sg-orden-pasos  params { va, et, metas, fichas, mira, ok }
//   sg-voltea       params { tiros }                                               resultado (−15 a 15)
{
  const M = n => String(n).replace('-', '−');                          // menos tipográfico en el dibujo
  const R = n => M(Math.round(n));
  const P = n => (n < 0 ? `(${M(n)})` : `${n}`);                        // negativo entre paréntesis, en el dibujo
  const T = n => (n < 0 ? `(${n})` : `${n}`);                           // lo mismo en TeX
  const clip = x => Math.max(0, Math.min(1, x));
  const entre = (x, a, b) => Math.max(a, Math.min(b, x));
  const primero = (q, metas) => metas.findIndex((m, k) => q[k][0] !== m);
  // Recta horizontal de min a max a la altura y; `cada` dice qué números se escriben.
  const recta = (K, min, max, y, cada = 1) => {
    const X = v => 20 + (v - min) / (max - min) * 300;
    let h = K.l(10, y, 330, y, 'lm');
    for (let v = min; v <= max; v++) {
      h += K.l(X(v), y - (v ? 4 : 9), X(v), y + (v ? 4 : 9), v ? 'lm' : 'la gr');
      if (v % cada === 0) h += K.t(X(v), y + 24, M(v), v ? 's tm' : 's ta');
    }
    return { h, X, de: x => min + (x - 20) / 300 * (max - min) };
  };
  const curva = (x1, x2, y, alto, cls) => `<path class="xl ${cls}" d="M${Math.round(x1 * 10) / 10} ${y} Q${Math.round((x1 + x2) * 5) / 10} ${Math.round((y - alto) * 10) / 10} ${Math.round(x2 * 10) / 10} ${y}"/>`;

  // ============================================================================================ lección 1 · orden y distancia
  const YA = v => 114 - v * 12, XA = i => 120 + i * 80;
  XG.figura('sg-altura', {
    ini: p => Object.fromEntries(p.cosas.map((c, i) => [`h${i}`, 0])),
    manijas: p => p.cosas.map((c, i) => ({ k: `h${i}`, min: -8, max: 8, paso: 1, r: 12, rot: v => R(v[`h${i}`]), en: v => [XA(i), YA(v[`h${i}`])], de: (x, y) => (114 - y) / 12 })),
    ok: (v, p) => p.cosas.every((c, i) => v[`h${i}`] === c.v),
    sol: p => Object.fromEntries(p.cosas.map((c, i) => [`h${i}`, c.v])),
    texto: p => p.cosas.map(c => `${c.n}: ${M(c.v)}`).join(', '),
    alto: () => 244, pie: 'Arrastra cada punto hacia arriba o hacia abajo. Cada marca es un metro.',
    dib(v, K, p, f) {
      let h = K.r(52, YA(0), 286, 96, 'fa', 4) + K.l(44, YA(8), 44, YA(-8), 'lm');
      for (let k = -8; k <= 8; k++) h += K.l(40, YA(k), 48, YA(k), k ? 'lm' : 'la gr') + (k % 2 ? '' : K.t(34, YA(k) + 4, M(k), k ? 's tm' : 's ta', 'end'));
      h += K.l(48, YA(0), 338, YA(0), 'la gr') + K.t(322, YA(0) - 7, p.cero, 's ta');
      p.cosas.forEach((c, i) => {
        h += K.l(XA(i), YA(8), XA(i), YA(-8), 'lm d') + K.t(XA(i), 236, c.n, 's');
        if (f > 0) {
          const y = YA(v[`h${i}`] * clip(f * 1.25)), bien = Math.round(v[`h${i}`]) === c.v;
          h += K.l(XA(i), YA(0), XA(i), y, 'lg gr') + K.c(XA(i), y, 9, 'fg');
          if (f >= 1) h += K.t(XA(i) + 24, YA(v[`h${i}`]) + 5, bien ? '✓' : '✗', bien ? 'b to' : 'b tg');
        }
      });
      return h;
    },
    aviso(v, p) {
      const i = p.cosas.findIndex((c, k) => v[`h${k}`] !== c.v), c = p.cosas[i];
      return Math.sign(v[`h${i}`]) !== Math.sign(c.v)
        ? `${c.el} está ${c.v > 0 ? 'por encima' : 'por debajo'} del 0: su número es ${c.v > 0 ? 'positivo' : 'negativo'}.`
        : `${c.el}: cuenta otra vez los metros desde el 0, una marca por cada metro.`;
    },
    bien: () => 'Por encima del 0 van los positivos y por debajo, los negativos.',
  });
  ariGuia('sg-altura', 'figura');

  const orden = p => [...p.nums].sort((a, b) => a - b).map(M);
  XG.rotula('sg-orden', {
    slots: p => p.nums.map((_, i) => ({ x: 224, y: 164 - i * 42, w: 88, h: 36 })),
    fichas: p => [...orden(p), ...p.extra.map(M)], metas: orden, alto: () => 190,
    texto: p => orden(p).join(' < '),
    fondo: (K, p, f) => K.r(42, 22, 16, 142, 'fc', 8) + K.c(50, 166, 14, 'fg') + K.r(46, 164 - 136 * f, 8, 136 * f, 'fg sn', 4)
      + K.t(118, 43, 'más caliente', 's ta') + K.t(118, 169, 'más frío', 's tm')
      + K.f(f, K.ar(296, 180, 296, 180 - 156 * f, 'la gr') + K.t(296, 14, 'crece', 's ta')),
    aviso(q, p) {
      const m = orden(p), i = primero(q, m);
      if (!m.includes(q[i][0])) return `El ${q[i][0]} no está en la lista: mira bien el signo de cada número.`;
      return i === 0 ? 'Abajo va el más frío: entre los negativos, el que está más lejos del 0.' : 'Compara de a dos: el menor es el que queda más a la izquierda en la recta, y va más abajo.';
    },
    bien: p => `De abajo hacia arriba: ${orden(p).join(' < ')}.`,
  });
  ariGuia('sg-orden', 'rotula');

  const fin = p => (p.veces % 2 ? -p.a : p.a);
  XG.figura('sg-espejo', {
    ini: () => ({ x: 0 }),
    manijas: p => [{ k: 'x', min: p.min, max: p.max, paso: 1, r: 12, rot: v => R(v.x), en: v => [20 + (v.x - p.min) / (p.max - p.min) * 300, 126], de: x => p.min + (x - 20) / 300 * (p.max - p.min) }],
    ok: (v, p) => v.x === fin(p), sol: p => ({ x: fin(p) }),
    texto: p => `${p.expr} = ${M(fin(p))}`,
    alto: () => 180, pie: 'Arrastra el punto hasta el valor de la expresión.',
    dib(v, K, p, f) {
      const L = recta(K, p.min, p.max, 126, p.max - p.min > 16 ? 2 : 1);
      let h = K.t(170, 28, p.expr, 'B ta') + L.h + K.l(L.X(0), 58, L.X(0), 112, 'la d') + K.t(L.X(0), 52, 'espejo', 's tm');
      h += K.l(L.X(p.a), 94, L.X(p.a), 126, 'lg') + K.c(L.X(p.a), 126, 5, 'fg') + K.t(entre(L.X(p.a), 40, 300), 86, `sale de ${M(p.a)}`, 's tg');
      if (f > 0) {
        for (let i = 0; i < p.veces; i++) {
          const g = clip(f * p.veces - i), de = i % 2 ? -p.a : p.a, x = L.X(de) + (L.X(-de) - L.X(de)) * g;
          if (g > 0) h += curva(L.X(de), x, 126, 56 - i * 14, i % 2 ? 'lf gr' : 'la gr') + (g < 1 ? K.c(x, 126 - (56 - i * 14) * 2 * g * (1 - g), 5, 'fA') : '');
        }
        h += K.c(L.X(v.x), 126, 8, 'fn');
        if (f >= 1) h += K.c(L.X(fin(p)), 126, 5, 'fo') + K.t(170, 172, `${p.expr} = ${M(fin(p))}`, Math.round(v.x) === fin(p) ? 'to' : 'tg');
      }
      return h;
    },
    aviso: (v, p) => (v.x === -fin(p) ? 'Quedaste del lado contrario: cuenta cuántas veces se pide el opuesto.' : 'El opuesto queda a la misma distancia del 0: cuenta las marcas desde el centro.'),
    bien: (v, p) => `${p.veces} ${p.veces === 1 ? 'vuelta' : 'vueltas'} sobre el espejo del 0: termina en ${M(fin(p))}.`,
  });
  ariGuia('sg-espejo', 'figura');

  XG.figura('sg-gemelos', {
    ini: () => ({ a: -1, b: 1 }),
    manijas: p => ['a', 'b'].map(k => {
      const y = k === 'a' ? 70 : 162, X = v => 20 + (v - p.min) / (p.max - p.min) * 300;
      return { k, min: p.min, max: p.max, paso: 1, r: 12, rot: v => R(v[k]), en: v => [X(v[k]), y], de: x => p.min + (x - 20) / 300 * (p.max - p.min) };
    }),
    ok: (v, p) => Math.abs(v.a) === p.d && Math.abs(v.b) === p.d && v.a !== v.b,
    sol: p => ({ a: -p.d, b: p.d }),
    texto: p => `$|{-${p.d}}| = ${p.d}$ y $|${p.d}| = ${p.d}$`,
    alto: () => 192, pie: 'Hay dos puntos: arrastra cada uno a su lugar.',
    dib(v, K, p, f) {
      const L = recta(K, p.min, p.max, 108, p.max - p.min > 16 ? 2 : 1);
      let h = K.t(170, 24, `distancia al 0: ${p.d} pasos`, 'ta') + L.h + K.l(L.X(v.a), 82, L.X(v.a), 104, 'la') + K.l(L.X(v.b), 136, L.X(v.b), 150, 'lg');
      if (f > 0) {
        h += K.r(L.X(Math.min(0, v.a * f)), 96, Math.abs(L.X(v.a * f) - L.X(0)), 8, 'fA', 2) + K.r(L.X(Math.min(0, v.b * f)), 139, Math.abs(L.X(v.b * f) - L.X(0)), 8, 'fg', 2);
        h += K.c(L.X(v.a), 70, 9, 'fa') + K.c(L.X(v.b), 162, 9, 'fg');
        if (f >= 1) h += K.t(88, 48, `|${R(v.a)}| = ${Math.abs(Math.round(v.a))}`, Math.abs(Math.round(v.a)) === p.d ? 'to' : 'tg') + K.t(252, 48, `|${R(v.b)}| = ${Math.abs(Math.round(v.b))}`, Math.abs(Math.round(v.b)) === p.d ? 'to' : 'tg');
      }
      return h;
    },
    aviso: (v, p) => (Math.abs(v.a) !== p.d || Math.abs(v.b) !== p.d ? 'Cuenta las marcas desde el 0: algún punto no está a la distancia pedida.' : 'Los dos quedaron en el mismo lugar: hay uno a cada lado del 0.'),
    bien: (v, p) => `Los dos están a ${p.d} pasos del 0, uno a cada lado.`,
  });
  ariGuia('sg-gemelos', 'figura');

  const pasos = p => Math.abs(p.a - p.b);
  XG.figura('sg-pasos-entre', {
    ini: () => ({ d: 0 }),
    manijas: () => [{ k: 'd', min: 0, max: 20, paso: 1, et: 'pasos entre las dos banderas' }],
    ok: (v, p) => v.d === pasos(p), sol: p => ({ d: pasos(p) }),
    texto: p => `$|{${p.a}} - ${T(p.b)}| = ${pasos(p)}$`,
    alto: () => 200, pie: 'Mueve la perilla. Al comprobar se caminan los pasos.',
    dib(v, K, p, f) {
      const L = recta(K, p.min, p.max, 100, p.max - p.min > 16 ? 2 : 1), dir = Math.sign(p.b - p.a);
      let h = L.h;
      [[p.a, p.na, 'fa', 'ta'], [p.b, p.nb, 'fg', 'tg']].forEach(([x, n, c, t]) => { h += K.l(L.X(x), 56, L.X(x), 100, 'lm') + K.c(L.X(x), 100, 5, c) + K.t(entre(L.X(x), 54, 286), 48, `${n}: ${M(x)}`, `s ${t}`); });
      if (f > 0) {
        const n = v.d * f;
        let k = 0;
        for (let i = 0; i < n - 0.02; i++) {
          const a = p.a + dir * i, b = p.a + dir * (i + 1);
          if (b < p.min || b > p.max) break;
          h += curva(L.X(a), L.X(b), 100, 24, i % 2 ? 'lg gr' : 'la gr'); k = i + 1;
        }
        h += K.t(170, 22, `${k} ${k === 1 ? 'paso' : 'pasos'}`, f >= 1 ? (Math.round(v.d) === pasos(p) ? 'b to' : 'b tg') : 'b ta') + K.c(L.X(entre(p.a + dir * n, p.min, p.max)), 100, 6, 'fn');
      }
      return h;
    },
    lee: v => `$\\text{pasos: } ${Math.round(v.d)}$`,
    aviso: (v, p) => (v.d === 0 ? 'Sin pasos no se llega: cuenta las marcas de una bandera a la otra.' : v.d < pasos(p) ? 'Se queda corto: cuenta una por una las marcas hasta la otra bandera.' : 'Se pasa de la otra bandera: cuenta de nuevo, marca por marca.'),
    bien: (v, p) => `Entre ${M(p.a)} y ${M(p.b)} hay ${pasos(p)} pasos.`,
  });
  ariGuia('sg-pasos-entre', 'figura');

  // Tiros sobre una escena con signo: la perilla va de 0 a 2·off y se lee restando off (el 0 de la perilla no lanza).
  const lanzar = (name, { off, et, lee, alto, dib, avisos }) => {
    XG.tiros(name, {
      perilla: () => ({ et, min: 0, max: 2 * off, cara: v => v - off, lee: v => lee(M(v - off)) }),
      meta: t => t.r + off, alto, ms: 1400,
      dib: (t, v, K, p, f) => dib(K, v == null ? null : v - off, f, v != null && v - off === t.r),
      falla(t, v) {
        const n = v - off;
        return t.e?.[n] || (n === -t.r ? avisos[2] : n > t.r ? avisos[0] : avisos[1]);
      },
      cuenta: t => `$${t.c}$`, pie: 'Estira hasta tu respuesta y suelta.',
    });
    ariGuia(name, 'tiros');
  };
  lanzar('sg-sonar', {
    off: 10, et: 'Dónde cae la señal', lee: n => `en ${n}`, alto: 150,
    avisos: ['La señal cayó a la derecha del lugar: cuenta de nuevo en la recta.', 'La señal cayó a la izquierda del lugar: cuenta de nuevo en la recta.', 'Cayó al otro lado del 0: revisa el signo.'],
    dib(K, n, f, si) {
      const L = recta(K, -10, 10, 112, 2);
      let h = L.h + K.p([[142, 30], [198, 30], [188, 44], [152, 44]], 'fa') + K.l(170, 30, 170, 14, 'la gr') + K.p([[170, 14], [186, 20], [170, 26]], 'fg');
      if (n == null || f <= 0) return h;
      const x = 170 + (L.X(n) - 170) * f, y = 50 + 62 * f - 36 * Math.sin(Math.PI * f);
      h += K.l(170, 50, x, y, 'lm d') + K.c(x, y, 7, 'fA') + K.arc(x, y, 8 + 10 * f, 20, 160, 'la');
      if (f >= 1) h += K.c(L.X(n), 112, 11, 'fn') + K.t(entre(L.X(n), 24, 316), 82, M(n), si ? 'b to' : 'b tg');
      return h;
    },
  });

  // ============================================================================================ lección 2 · sumar y restar
  const XF = i => 34 + i * 30;
  XG.figura('sg-neutros', {
    ini: () => ({ p: 0, q: 0 }),
    manijas: () => [{ k: 'p', min: 0, max: 10, paso: 1, et: 'fichas de +1' }, { k: 'q', min: 0, max: 10, paso: 1, et: 'fichas de −1' }],
    ok: (v, p) => v.p + v.q === p.n && v.p - v.q === p.r,
    sol: p => ({ p: (p.n + p.r) / 2, q: (p.n - p.r) / 2 }),
    texto: p => `${(p.n + p.r) / 2} fichas de +1 y ${(p.n - p.r) / 2} fichas de −1`,
    alto: () => 232, pie: 'Mueve las dos perillas para poner fichas en la mesa.',
    dib(v, K, p, f) {
      const a = Math.round(v.p), b = Math.round(v.q), par = Math.min(a, b), k = Math.floor(par * clip(f * 1.15) + 0.001);
      let h = K.t(170, 20, `en la mesa: ${a + b} fichas`, 'ta');
      for (let i = 0; i < a; i++) h += K.f(i < k ? 0.25 : 1, K.c(XF(i), 54, 12, 'fa') + K.t(XF(i), 58, '+1', 's'));
      for (let i = 0; i < b; i++) h += K.f(i < k ? 0.25 : 1, K.r(XF(i) - 12, 82, 24, 24, 'ff', 5) + K.t(XF(i), 98, '−1', 's'));
      for (let i = 0; i < k; i++) h += K.l(XF(i), 66, XF(i), 82, 'lg gr');
      if (f > 0) h += K.t(170, 130, f >= 1 ? `quedan: ${M(a - b)}` : 'cada pareja vale 0', f >= 1 ? (a - b === p.r && a + b === p.n ? 'b to' : 'b tg') : 's tm');
      return h;
    },
    lee: v => `$${Math.round(v.p)} + (${v.q ? '-' : ''}${Math.round(v.q)}) = ${Math.round(v.p) - Math.round(v.q)}$`,
    aviso: (v, p) => (v.p + v.q !== p.n ? `Van ${v.p + v.q} fichas en la mesa y deben ser ${p.n}.` : 'Son las fichas justas, pero al cancelar las parejas no queda lo pedido: mira cuáles deben sobrar.'),
    bien: (v, p) => `Cada pareja de +1 y −1 vale 0: al final quedan ${M(p.r)}.`,
  });
  ariGuia('sg-neutros', 'figura');

  const salto = p => p.a - p.de;
  XG.figura('sg-salto-falta', {
    ini: () => ({ d: 0 }),
    manijas: () => [{ k: 'd', min: -14, max: 14, paso: 1, et: 'número que se suma' }],
    ok: (v, p) => v.d === salto(p), sol: p => ({ d: salto(p) }),
    texto: p => `$${p.de} + ${T(salto(p))} = ${p.a}$`,
    alto: () => 192, pie: 'Mueve la perilla: positivo camina a la derecha y negativo, a la izquierda.',
    dib(v, K, p, f) {
      const L = recta(K, p.min, p.max, 94, p.max - p.min > 16 ? 2 : 1);
      let h = L.h + K.c(L.X(p.de), 94, 6, 'fa') + K.t(entre(L.X(p.de), 48, 292), 54, `${p.na}: ${M(p.de)}`, 's ta') + K.c(L.X(p.a), 94, 11, 'fn') + K.t(entre(L.X(p.a), 48, 292), 54, `${p.nb}: ${M(p.a)}`, 's tg');
      h += K.l(L.X(p.de), 62, L.X(p.de), 88, 'la d') + K.l(L.X(p.a), 62, L.X(p.a), 80, 'lg d');
      if (f > 0) {
        const x = entre(p.de + v.d * f, p.min, p.max);
        h += K.ar(L.X(p.de), 74, L.X(x), 74, v.d < 0 ? 'lf gr' : 'la gr') + K.c(L.X(x), 94, 6, 'fg');
        if (f >= 1) { const d = Math.round(v.d); h += K.t(170, 24, `${M(p.de)} + ${P(d)} = ${M(p.de + d)}`, d === salto(p) ? 'b to' : 'b tg'); }
      }
      return h;
    },
    lee: (v, p) => `$${p.de} + ${T(Math.round(v.d))} = ${p.de + Math.round(v.d)}$`,
    aviso: (v, p) => (v.d === 0 ? 'Sumar 0 no mueve nada: la meta está en otro lugar.' : Math.sign(v.d) !== Math.sign(salto(p)) ? 'El salto va hacia el otro lado: mira si la meta está a la derecha o a la izquierda.' : 'El sentido está bien, pero no el tamaño: cuenta los pasos hasta la meta.'),
    bien: (v, p) => `De ${M(p.de)} a ${M(p.a)} se llega sumando ${M(salto(p))}.`,
  });
  ariGuia('sg-salto-falta', 'figura');

  const metasR = p => p.filas.flatMap(f => f.m);
  XG.rotula('sg-opuesto-suma', {
    slots: p => p.filas.flatMap((_, j) => [{ x: 196, y: 30 + j * 54, w: 52, h: 40 }, { x: 282, y: 30 + j * 54, w: 56, h: 40 }]),
    fichas: p => p.fichas, metas: metasR, alto: p => p.filas.length * 54 + 16,
    texto: p => p.filas.map(f => `${f.izq} = ${f.base} + ${f.m[0].startsWith('−') ? `(${f.m[0]})` : f.m[0]} = ${f.m[1]}`).join('; '),
    fondo: (K, p, f) => p.filas.map((q, j) => { const y = 35 + j * 54; return K.t(100, y, q.izq, '', 'end') + K.t(113, y, '=', 'tm') + K.t(165, y, `${q.base} +`, '', 'end') + K.t(238, y, '=', 'tm') + K.f(f, K.t(196, y + 26, 'el opuesto', 's ta')); }).join(''),
    aviso(q, p) {
      const i = primero(q, metasR(p));
      return i % 2 === 0 ? 'Cambia la resta por una suma y pon el opuesto del número que se restaba.' : 'Ahora haz la suma ya cambiada: parte del primer número y camina según el signo del segundo.';
    },
    bien: () => 'Restar es sumar el opuesto: cambian la operación y el signo del segundo número.',
  });
  ariGuia('sg-opuesto-suma', 'rotula');

  const huecosM = p => p.huecos.map(i => p.celdas[i]);
  const XM3 = c => 106 + c * 64, YM3 = r => 52 + r * 48;
  XG.rotula('sg-magico', {
    slots: p => p.huecos.map(i => ({ x: XM3(i % 3), y: YM3(Math.floor(i / 3)), w: 56, h: 40 })),
    fichas: p => [...huecosM(p), ...p.extra], metas: huecosM, alto: () => 198,
    texto: p => p.huecos.map(i => `fila ${Math.floor(i / 3) + 1}, columna ${i % 3 + 1}: ${p.celdas[i]}`).join('; '),
    fondo(K, p, f) {
      let h = K.t(170, 18, `cada línea de tres suma ${p.suma}`, 'ta');
      p.celdas.forEach((c, i) => { if (!p.huecos.includes(i)) h += K.r(XM3(i % 3) - 28, YM3(Math.floor(i / 3)) - 20, 56, 40, 'fc', 8) + K.t(XM3(i % 3), YM3(Math.floor(i / 3)) + 5, c, 'b'); });
      for (let k = 0; k < 3; k++) h += K.f(f * 3 - k, K.t(300, YM3(k) + 5, `= ${p.suma}`, 's to') + K.t(XM3(k), 190, `= ${p.suma}`, 's to'));
      return h;
    },
    aviso: (q, p) => `Busca una fila, columna o diagonal de esa casilla que ya tenga dos números: las tres deben sumar ${p.suma}.`,
    bien: p => `Todas las filas, columnas y diagonales suman ${p.suma}.`,
  });
  ariGuia('sg-magico', 'rotula');

  const XP3 = (r, c) => 170 + (c - r / 2) * 76, YP3 = r => 30 + r * 48;
  const metasP = p => p.huecos.map(([r, c]) => p.filas[r][c]);
  XG.rotula('sg-piramide', {
    slots: p => p.huecos.map(([r, c]) => ({ x: XP3(r, c), y: YP3(r), w: 64, h: 40 })),
    fichas: p => [...metasP(p), ...p.extra], metas: metasP, alto: () => 180,
    texto: p => p.filas.map(f => f.join('  ')).join(' / '),
    fondo(K, p, f) {
      let h = '';
      p.filas.forEach((fila, r) => fila.forEach((v, c) => { if (!p.huecos.some(([a, b]) => a === r && b === c)) h += K.r(XP3(r, c) - 32, YP3(r) - 20, 64, 40, 'fc', 6) + K.t(XP3(r, c), YP3(r) + 5, v, 'b'); }));
      h += K.t(170, 172, 'cada ladrillo suma los dos de abajo', 's tm');
      for (let r = 0; r < 2; r++) for (let c = 0; c <= r; c++) h += K.f(f * 3 - (2 - r), K.l(XP3(r + 1, c), YP3(r + 1) - 18, XP3(r, c) - 16, YP3(r) + 18, 'la gr') + K.l(XP3(r + 1, c + 1), YP3(r + 1) - 18, XP3(r, c) + 16, YP3(r) + 18, 'la gr'));
      return h;
    },
    aviso: (q, p) => p.mira[primero(q, metasP(p))],
    bien: () => 'Cada ladrillo quedó igual a la suma de los dos que lo sostienen.',
  });
  ariGuia('sg-piramide', 'rotula');

  const YS = n => 118 - n * 10;
  lanzar('sg-ascensor', {
    off: 10, et: 'Piso donde queda', lee: n => `piso ${n}`, alto: 232,
    avisos: ['Quedó más arriba de lo que da la cuenta: haz los movimientos uno por uno.', 'Quedó más abajo de lo que da la cuenta: haz los movimientos uno por uno.', 'Quedó al otro lado de la calle: revisa el signo del resultado.'],
    dib(K, n, f, si) {
      let h = K.r(130, 8, 80, 220, 'fn', 8);
      for (let k = -10; k <= 10; k++) h += K.l(130, YS(k), k % 2 ? 136 : 140, YS(k), k ? 'lm' : 'la gr') + (k % 2 ? '' : K.t(118, YS(k) + 4, M(k), k ? 's tm' : 's ta', 'end'));
      h += K.l(210, YS(0), 300, YS(0), 'lg gr') + K.t(268, YS(0) - 8, 'calle', 's tg') + K.t(268, YS(0) + 20, 'sótanos', 's tm');
      const y = n == null ? YS(0) : YS(n * f), piso = n == null ? 0 : Math.round(n * f);
      return h + K.l(176, 8, 176, y - 10, 'lm') + K.r(150, y - 10, 52, 20, f >= 1 && n != null ? (si ? 'fo' : 'ff') : 'fa', 5) + K.t(176, y + 5, M(piso), 's');
    },
  });

  // ============================================================================================ lección 3 · multiplicar y dividir
  const metasT = p => p.veces.slice(p.dadas).map(k => M(k * p.n));
  XG.rotula('sg-patron', {
    slots: p => p.veces.slice(p.dadas).map((_, i) => ({ x: 222, y: 26 + (i + p.dadas) * 42, w: 60, h: 36 })),
    fichas: p => p.fichas, metas: metasT, alto: p => p.veces.length * 42 + 8,
    texto: p => p.veces.map(k => `${P(k)} · ${P(p.n)} = ${M(k * p.n)}`).join('; '),
    fondo: (K, p, f) => p.veces.map((k, i) => {
      const y = 31 + i * 42;
      return K.t(150, y, `${P(k)} · ${P(p.n)}`, 'b', 'end') + K.t(168, y, '=', 'tm') + (i < p.dadas ? K.t(222, y, M(k * p.n), 'b') : '')
        + (i ? K.f(f * p.veces.length - i, K.t(298, y - 20, `${p.n < 0 ? '+' : '−'}${Math.abs(p.n)}`, 'to') + K.ar(274, y - 36, 274, y - 8, 'lo')) : '');
    }).join(''),
    aviso: () => 'Mira cuánto cambia el resultado de un renglón al siguiente y sigue con el mismo paso hacia abajo.',
    bien: p => `Cada renglón ${p.n < 0 ? 'sube' : 'baja'} ${Math.abs(p.n)}: por eso un negativo por un negativo sale positivo.`,
  });
  ariGuia('sg-patron', 'rotula');

  const estaba = p => p.vel * p.t;
  const cuando = t => (t < 0 ? `hace ${-t} s` : `dentro de ${t} s`);
  XG.figura('sg-pelicula', {
    ini: () => ({ x: 0 }),
    manijas: p => [{ k: 'x', min: p.min, max: p.max, paso: 1, r: 12, rot: v => R(v.x), en: v => [20 + (v.x - p.min) / (p.max - p.min) * 300, 104], de: x => p.min + (x - 20) / 300 * (p.max - p.min) }],
    ok: (v, p) => v.x === estaba(p), sol: p => ({ x: estaba(p) }),
    texto: p => `$${T(p.vel)} \\cdot ${T(p.t)} = ${estaba(p)}$ m`,
    alto: () => 172, pie: 'Arrastra el punto al metro donde está en ese momento.',
    dib(v, K, p, f) {
      const L = recta(K, p.min, p.max, 104, 3);
      let h = K.t(170, 20, `velocidad: ${M(p.vel)} metros por segundo`, 's ta') + K.t(170, 42, `pregunta: ${cuando(p.t)}`, 's tg') + L.h;
      h += K.l(L.X(0), 66, L.X(0), 90, 'la d') + K.t(L.X(0), 62, 'ahora', 's tm');
      if (f > 0) {
        const x = estaba(p) * f, px = L.X(x);
        h += K.l(L.X(0), 78, px, 78, p.t < 0 ? 'lf gr' : 'la gr') + K.c(px, 70, 6, 'fA') + K.l(px, 76, px, 88, 'la gr') + K.c(L.X(v.x), 104, 9, 'fn');
        if (f >= 1) h += K.c(L.X(estaba(p)), 104, 5, 'fo') + K.t(170, 154, `${P(p.vel)} · ${P(p.t)} = ${M(estaba(p))}`, Math.round(v.x) === estaba(p) ? 'b to' : 'b tg');
      }
      return h;
    },
    lee: v => `$\\text{posición: } ${Math.round(v.x)}$`,
    aviso: (v, p) => (v.x === 0 ? 'En el 0 está ahora; en otro momento está en otro lugar.'
      : v.x === -estaba(p) ? (p.t < 0 ? 'Hacia atrás en el tiempo se deshace el camino: estaba al otro lado.' : 'Revisa hacia qué lado camina: lo dice el signo de la velocidad.')
      : 'Cuenta los metros: recorre los de un segundo tantas veces como segundos pasen.'),
    bien: (v, p) => `${cuando(p.t)[0].toUpperCase()}${cuando(p.t).slice(1)}: metro ${M(estaba(p))}, porque ${P(p.vel)} · ${P(p.t)} = ${M(estaba(p))}.`,
  });
  ariGuia('sg-pelicula', 'figura');

  const coc = p => p.n / p.d;
  XG.figura('sg-reparte', {
    ini: () => ({ q: 0 }),
    manijas: () => [{ k: 'q', min: -10, max: 10, paso: 1, et: 'cociente: veces que se repite' }],
    ok: (v, p) => v.q === coc(p), sol: p => ({ q: coc(p) }),
    texto: p => `$${p.n} \\div ${T(p.d)} = ${coc(p)}$, porque $${T(p.d)} \\cdot ${T(coc(p))} = ${p.n}$`,
    alto: () => 204, pie: 'Mueve la perilla hasta que la cadena de saltos caiga en el aro.',
    dib(v, K, p, f) {
      const X = x => 170 + x * 144 / p.L;
      let h = K.t(170, 26, `${M(p.n)} ÷ ${P(p.d)}`, 'B ta') + K.t(170, 50, `salto: ${M(p.d)}   ¿cuántas veces?`, 's tm');
      h += K.l(12, 100, 328, 100, 'lm') + K.l(X(0), 91, X(0), 109, 'la gr') + K.t(X(0), 124, '0', 's ta') + K.c(X(p.n), 100, 10, 'fn') + K.t(entre(X(p.n), 30, 310), 124, M(p.n), 's tg');
      if (f > 0) {
        const n = Math.abs(v.q) * f, paso = p.d * Math.sign(v.q);
        let x = 0;
        for (let i = 0; i < n - 0.02; i++) {
          const g = clip(n - i), a = paso * i, b = paso * (i + g);
          if (Math.abs(X(a + paso) - 170) > 156) break;
          h += curva(X(a), X(b), 100, 30 * g, v.q < 0 ? 'lf gr' : 'la gr'); x = b;
        }
        h += K.c(X(x), 100, 5, 'fg');
        if (f >= 1) { const q = Math.round(v.q); h += K.t(170, 144, `${P(p.d)} · ${P(q)} = ${M(p.d * q)}`, q === coc(p) ? 'b to' : 'b tg'); }
      }
      return h;
    },
    lee: (v, p) => `$${T(p.d)} \\cdot ${T(Math.round(v.q))} = ${p.d * Math.round(v.q)}$`,
    aviso: (v, p) => (v.q === 0 ? 'Con cero repeticiones el producto es 0: no llega al dividendo.' : v.q === -coc(p) ? 'El tamaño está bien, pero cae al otro lado: revisa el signo del cociente.' : 'Multiplica el divisor por tu número y compara con el dividendo.'),
    bien: (v, p) => `${M(p.n)} ÷ ${P(p.d)} = ${M(coc(p))}: la cadena cae justo en el aro.`,
  });
  ariGuia('sg-reparte', 'figura');

  const metasQ = p => p.filas.map(f => f.m);
  XG.rotula('sg-potencias', {
    slots: p => p.filas.map((_, i) => ({ x: 178, y: 28 + i * 48, w: 64, h: 40 })),
    fichas: p => [...metasQ(p), ...p.extra], metas: metasQ, alto: p => p.filas.length * 48 + 10,
    texto: p => p.filas.map(f => `${f.e} = ${f.m}`).join('; '),
    fondo: (K, p, f) => p.filas.map((q, i) => { const y = 33 + i * 48; return K.t(126, y, q.e, 'b', 'end') + K.t(136, y, '=', 'tm') + K.f(f * p.filas.length - i, K.t(276, y, q.abre, 's ta')); }).join(''),
    aviso: (q, p) => p.filas[primero(q, metasQ(p))].mira,
    bien: () => 'El menos solo se repite cuando está dentro del paréntesis.',
  });
  ariGuia('sg-potencias', 'rotula');

  XG.rotula('sg-orden-pasos', {
    slots: p => p.metas.map((_, i) => ({ x: 246, y: 72 + i * 46, w: 72, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: p => p.metas.length * 46 + 52,
    texto: p => p.va.join(' = '),
    fondo(K, p, f) {
      const k = Math.min(p.va.length - 1, Math.floor(f * (p.va.length - 1) + 0.001));
      return K.t(170, 28, p.va[k], f > 0 ? 'b to' : 'b ta') + p.et.map((t, i) => K.t(200, 77 + i * 46, t, 's', 'end')).join('');
    },
    aviso: (q, p) => p.mira[primero(q, p.metas)],
    bien: p => p.ok,
  });
  ariGuia('sg-orden-pasos', 'rotula');

  lanzar('sg-voltea', {
    off: 15, et: 'Resultado', lee: n => `en ${n}`, alto: 150,
    avisos: ['Cayó a la derecha del resultado: revisa la cuenta paso a paso.', 'Cayó a la izquierda del resultado: revisa la cuenta paso a paso.', 'Cayó al otro lado del 0: cuenta los signos menos.'],
    dib(K, n, f, si) {
      const L = recta(K, -15, 15, 108, 3);
      let h = L.h + K.t(68, 20, 'negativos', 's tf') + K.t(272, 20, 'positivos', 's ta') + K.l(170, 24, 170, 96, 'lm d');
      if (n == null || f <= 0) return h + K.c(170, 96, 9, 'fa');
      const x = 170 + (L.X(n) - 170) * f, y = 96 - 160 * f * (1 - f);
      h += curva(170, x, 96, 80 * f, n < 0 ? 'lf d' : 'la d') + K.c(x, y, 9, n < 0 ? 'ff' : 'fa');
      if (f >= 1) h += K.c(L.X(n), 108, 11, 'fn') + K.t(entre(L.X(n), 24, 316), 74, M(n), si ? 'b to' : 'b tg');
      return h;
    },
  });
}
;
//#archivo js/games/ari-escena-fracciones.js
// Aritmética · mundo «Fracciones» (spec 2026-12-01-aritmetica-mundos): juegos dibujados sobre XG.figura, XG.rotula,
// XG.marca y XG.tiros. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que eligió el
// estudiante y muestra por qué.
{
  const R = Math.round;
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
  const mcm = (a, b) => a / mcd(a, b) * b;
  const tf = (n, d) => `\\tfrac{${n}}{${d}}`;
  const red = (n, d) => { const g = mcd(n, d) || 1; return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`; };
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const figura = (nombre, d) => { XG.figura(nombre, d); ariGuia(nombre, 'figura'); };
  const rotula = (nombre, d) => { XG.rotula(nombre, { fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), aviso: avisa, bien: p => p.ok, ...d }); ariGuia(nombre, 'rotula'); };
  const marca = (nombre, d) => { XG.marca(nombre, d); ariGuia(nombre, 'marca'); };
  const conTex = s => (/\$/.test(s) || !/[\\^_]/.test(s) ? s : `$${s}$`);   // la cuenta va a tex(): sin $…$ saldría escrita con barras
  const tiros = (nombre, d) => { XG.tiros(nombre, d.cuenta ? { ...d, cuenta: (...a) => conTex(String(d.cuenta(...a))) } : d); ariGuia(nombre, 'tiros'); };
  // Barra partida en d partes iguales; se llenan n a partir de la parte `desde`.
  const barra = (K, x, y, w, h, d, n, cls = 'fa', desde = 0) => {
    let s = K.r(x, y, w, h, 'fc', 4);
    for (const i of rango(Math.min(n, d - desde))) s += K.r(x + (desde + i) * w / d, y, w / d, h, cls, 2);
    for (let i = 1; i < d; i++) s += K.l(x + i * w / d, y, x + i * w / d, y + h, 'lm');
    return s;
  };
  // Torta partida en d porciones iguales, con n pintadas desde arriba.
  const torta = (K, x, y, r, d, n, cls = 'fg') => rango(d).map(i => K.sec(x, y, r, 90 - i * 360 / d, 90 - (i + 1) * 360 / d, i < n ? cls : 'fc')).join('');

  // ============================================================================== 1 · qué es una fracción
  // Armar la torta: en cuántas partes y cuántas se comieron.  params { d, quedan }   v { d, n }
  figura('fr-torta', {
    ini: () => ({ d: 2, n: 0 }),
    manijas: () => [{ k: 'd', min: 2, max: 12, paso: 1, et: 'partes iguales' }, { k: 'n', min: 0, max: 12, paso: 1, et: 'porciones comidas' }],
    ok: (v, p) => v.d === p.d && v.n === p.d - p.quedan, sol: p => ({ d: p.d, n: p.d - p.quedan }),
    texto: p => `$${p.d}$ partes y $${p.d - p.quedan}$ comidas: $${tf(p.d - p.quedan, p.d)}$`, alto: () => 262, pie: 'Mueve las dos perillas.',
    dib(v, K, p, f) {
      const d = R(v.d), n = R(v.n), dos = n > d;
      let h = torta(K, dos ? 106 : 170, 76, 60, d, Math.min(n, d));
      if (dos) h += torta(K, 238, 76, 60, d, n - d);
      return h + K.f(f, K.t(170, 160, `${n} de ${d}: ${n}/${d} comidas`, v.d === p.d && n === p.d - p.quedan ? 'b to' : 'b tf'));
    },
    lee: v => `$${tf(R(v.n), R(v.d))}$`,
    aviso: (v, p) => (v.d !== p.d ? 'El número de partes sale de cuántas personas se reparten la torta.' : v.n === p.quedan ? 'Pintaste las que siguen en la bandeja: se piden las comidas.' : 'Cuenta cuántas porciones faltan en la bandeja: esas son las comidas.'),
    bien: (v, p) => `De ${p.d} porciones quedan ${p.quedan}, así que se comieron ${p.d - p.quedan}.`,
  });

  // La fracción de un grupo: al comprobar, los objetos se acomodan en grupos iguales.  params { total, d, n, cosas }   v { k }
  figura('fr-grupo', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.total, paso: 1, et: `${p.cosas} que se toman` }],
    ok: (v, p) => v.k * p.d === p.total * p.n, sol: p => ({ k: p.total * p.n / p.d }),
    texto: p => `$${p.total} \\div ${p.d} = ${p.total / p.d}$ y $${p.n} \\cdot ${p.total / p.d} = ${p.total * p.n / p.d}$`, alto: () => 180, ms: 1600, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const k = R(v.k), cada = p.total / p.d, cols = Math.min(10, p.total), gw = Math.min(58, 320 / p.d);
      let h = '';
      for (const i of rango(p.total)) {
        const x0 = 170 + (i % cols - (cols - 1) / 2) * 30, y0 = 36 + Math.floor(i / cols) * 30;
        const g = Math.floor(i / cada), j = i % cada, x1 = 170 + (g - (p.d - 1) / 2) * gw + (j % 2 - 0.5) * 19, y1 = 32 + Math.floor(j / 2) * 20;
        h += K.c(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, 8, i < k ? 'fg' : 'fc');
      }
      const alto = Math.ceil(cada / 2) * 20 + 6;
      for (const g of rango(p.d)) h += K.f(f * 2 - 1, K.r(170 + (g - (p.d - 1) / 2) * gw - 23, 19, 46, alto, g < p.n ? 'fn gr' : 'fn d', 8));
      return h + K.f(f * 2 - 1, K.t(170, 118, `${p.n} grupos de ${cada} son ${p.n * cada}`, 'to'));
    },
    lee: (v, p) => `$\\text{${R(v.k)} de ${p.total}}$`,
    aviso: (v, p) => (v.k === p.total / p.d ? 'Ese es un solo grupo: el número de arriba pide más de uno.' : v.k * p.d > p.total * p.n ? `Tomaste de más. Reparte los ${p.total} en ${p.d} grupos iguales y toma solo ${p.n}.` : `Te faltan. Reparte los ${p.total} en ${p.d} grupos iguales y toma ${p.n}.`),
    bien: (v, p) => `${p.d} grupos de ${p.total / p.d}; se toman ${p.n}: ${v.k} ${p.cosas}.`,
  });

  // Parte de un grupo con dos clases.  params { a, b, na, nb, et, metas, fichas, mira, trampas, ok }
  rotula('fr-del-conjunto', {
    slots: p => p.metas.map((_, i) => ({ x: 274, y: 104 + i * 48, w: 76, h: 40 })), alto: p => 104 + p.metas.length * 48 - 18,
    fondo(K, p, f) {
      const n = p.a + p.b, u = Math.min(32, 300 / n), X = i => 170 + (i - (n - 1) / 2) * u;
      let h = rango(n).map(i => K.c(X(i), 30, 11, i < p.a ? 'fa' : 'fg')).join('');
      h += K.t(24, 68, `${p.a} ${p.na}`, 'ta', 'start') + K.t(316, 68, `${p.b} ${p.nb}`, 'tg', 'end');
      h += K.f(f, K.r(X(0) - 15, 15, (n - 1) * u + 30, 30, 'fn gr', 15) + K.t(170, 68, `en total ${n}`, 'to'));
      return h + p.et.map((t, i) => K.t(222, 109 + i * 48, t, '', 'end')).join('');
    },
  });

  // La fracción en la recta: cada unidad partida en d.  params { d, hi, n }   v { k }
  figura('fr-en-recta', {
    ini: () => ({ k: 0 }), alto: () => 136, ms: 1600, pie: 'Arrastra el punto por la recta.',
    manijas: p => [{ k: 'k', min: 0, max: p.d * p.hi, paso: 1, en: v => [22 + v.k * 296 / (p.d * p.hi), 76], de: x => (x - 22) * p.d * p.hi / 296 }],
    ok: (v, p) => v.k === p.n, sol: p => ({ k: p.n }), texto: p => `${p.n} saltos de $${tf(1, p.d)}$ desde el 0`,
    dib(v, K, p, f) {
      const T = p.d * p.hi, X = k => 22 + k * 296 / T, k = R(v.k);
      let h = K.l(14, 76, 326, 76, 'gr');
      for (let i = 0; i <= T; i++) h += i % p.d ? K.l(X(i), 71, X(i), 81, 'lm') : K.l(X(i), 64, X(i), 88, '') + K.t(X(i), 108, i / p.d, 'b');
      for (const i of rango(Math.ceil(f * k))) h += K.arc((X(i) + X(i + 1)) / 2, 66, (X(1) - X(0)) / 2, 180, 0, 'lg');
      return h + K.f(f, K.t(170, 30, `${k} saltos de 1/${p.d} llegan a ${k}/${p.d}`, k === p.n ? 'to' : 'tf'));
    },
    aviso: (v, p) => (v.k < p.n ? `Todavía no llegas: cada marca vale 1/${p.d} y se cuentan desde el 0.` : `Te pasaste: cuenta las marcas de 1/${p.d} desde el 0, sin saltarte los enteros.`),
    bien: (v, p) => `Son ${p.n} saltos de 1/${p.d} desde el 0.`,
  });

  // Escribir la fracción de cada dibujo.  params { figs: [{ t: 'barra' | 'torta' | 'doble', d, n, c }], metas, fichas, mira, trampas, ok }
  rotula('fr-lee-dibujo', {
    slots: p => p.figs.map((_, i) => ({ x: 62 + i * 108, y: 140, w: 72, h: 40 })), alto: () => 166,
    fondo: (K, p, f) => p.figs.map((g, i) => {
      const x = 62 + i * 108;
      const d = g.t === 'barra' ? barra(K, x - 46, 38, 92, 34, g.d, g.n, 'fg') : g.t === 'torta' ? torta(K, x, 55, 32, g.d, g.n)
        : torta(K, x - 26, 55, 24, g.d, Math.min(g.d, g.n)) + torta(K, x + 26, 55, 24, g.d, Math.max(0, g.n - g.d));
      return d + K.f(f, K.t(x, 107, g.c, 's to'));
    }).join(''),
  });

  // De fracción impropia a número mixto.  params { n, d, maxE }   v { e, s }
  figura('fr-mixto', {
    ini: () => ({ e: 0, s: 0 }),
    manijas: p => [{ k: 'e', min: 0, max: p.maxE, paso: 1, et: `${p.cosa || 'tortas'} completas` }, { k: 's', min: 0, max: p.d + 2, paso: 1, et: 'porciones sueltas' }],
    ok: (v, p) => v.e === Math.floor(p.n / p.d) && v.s === p.n % p.d, sol: p => ({ e: Math.floor(p.n / p.d), s: p.n % p.d }),
    texto: p => `$${tf(p.n, p.d)} = ${Math.floor(p.n / p.d)}\\,${tf(p.n % p.d, p.d)}$`, alto: () => 220, ms: 1100, pie: 'Arma las completas y las sueltas.',
    dib(v, K, p, f) {
      const e = R(v.e), s = R(v.s), partes = [...rango(e).map(() => p.d), ...rango(Math.ceil(s / p.d)).map(i => Math.min(p.d, s - i * p.d))];
      let h = partes.map((n, i) => torta(K, 170 + (i - (partes.length - 1) / 2) * 50, 46, 22, p.d, n, i < e ? 'fg' : 'fa')).join('');
      if (!partes.length) h = K.t(170, 52, 'todavía no hay porciones', 's tm');
      const t = e * p.d + s;
      return h + K.f(f, K.t(170, 100, `${e} · ${p.d} + ${s} = ${t} porciones`, t === p.n && s < p.d ? 'to' : 'tf'));
    },
    lee: (v, p) => `$${R(v.e)} \\cdot ${p.d} + ${R(v.s)} = ${R(v.e) * p.d + R(v.s)}$`,
    aviso(v, p) { const t = v.e * p.d + v.s; return t !== p.n ? `Así hay ${t} porciones y deben ser exactamente ${p.n}.` : `Con ${v.s} sueltas todavía se arma otra torta completa.`; },
    bien: (v, p) => `${v.e} tortas de ${p.d} porciones y ${v.s} sueltas son las ${p.n}.`,
  });

  // En movimiento: la rana salta de 1/d en 1/d.  params { tiros: [{ q, d, n, m: 'meta', c }] }
  tiros('fr-tiro-saltos', {
    perilla: () => ({ et: 'Saltos', min: 0, max: 16, lee: v => `${v} ${v === 1 ? 'salto' : 'saltos'}` }), meta: t => t.n, alto: 146, ms: 1700,
    dib(t, v, K, p, f) {
      const X = u => 20 + u * 75, m = t.n / t.d;
      let h = K.l(14, 96, 326, 96, 'gr');
      for (let i = 0; i <= 4 * t.d; i++) h += i % t.d ? K.l(X(i / t.d), 91, X(i / t.d), 101, 'lm') : K.l(X(i / t.d), 85, X(i / t.d), 107, '') + K.t(X(i / t.d), 128, i / t.d, 'b');
      h += K.l(X(m), 40, X(m), 96, 'la d') + K.t(X(m), 30, `meta ${t.m}`, 'ta');
      const k = (v || 0) * f;
      for (const i of rango(Math.floor(k))) h += K.arc((X(i / t.d) + X((i + 1) / t.d)) / 2, 96, 37.5 / t.d, 180, 0, 'lg');
      return h + K.c(X(k / t.d), 96 - (k % 1 ? Math.sin(Math.PI * (k % 1)) * 18 : 0), 7, f >= 1 && v === t.n ? 'fo' : 'fG');
    },
    falla: (t, v) => (v < t.n ? 'Se quedó antes de la meta: cuenta todos los pedazos, también los de los enteros.' : 'Se pasó de la meta: cuenta los pedazos que caben hasta la línea.'),
    cuenta: t => t.c, pie: 'Estira hasta el número de saltos y suelta.',
  });

  // ============================================================================== 2 · equivalentes, simplificar y comparar
  // Amplificar: factor arriba, factor abajo y numerador nuevo.  params { a: [n, d], d, metas, fichas, mira, trampas, ok }
  rotula('fr-amplifica', {
    slots: () => [{ x: 170, y: 24, w: 66, h: 38 }, { x: 170, y: 100, w: 66, h: 38 }, { x: 280, y: 42, w: 62, h: 38 }], alto: () => 190,
    fondo(K, p, f) {
      let h = K.t(62, 50, p.a[0], 'B') + K.l(44, 62, 80, 62, 'gr') + K.t(62, 92, p.a[1], 'B') + K.t(222, 70, '=', 'B');
      h += K.ar(90, 36, 130, 26, 'lm') + K.ar(210, 26, 244, 36, 'lm') + K.ar(90, 88, 130, 98, 'lm') + K.ar(210, 98, 244, 88, 'lm');
      h += K.l(252, 66, 308, 66, 'gr') + K.t(280, 96, p.d, 'B');
      return h + K.f(f, barra(K, 20, 130, 300, 22, p.a[1], p.a[0], 'fa') + barra(K, 20, 160, 300, 22, p.d, p.a[0] * p.d / p.a[1], 'fg'));
    },
  });

  // Simplificar: agrupar la barra en bloques iguales, lo más grandes posible.  params { n, d }   v { g }
  figura('fr-simplifica', {
    ini: () => ({ g: 1 }), manijas: () => [{ k: 'g', min: 1, max: 12, paso: 1, et: 'pedazos en cada bloque' }],
    ok: (v, p) => v.g === mcd(p.n, p.d), sol: p => ({ g: mcd(p.n, p.d) }),
    texto: p => { const g = mcd(p.n, p.d); return `bloques de ${g}: $${tf(p.n, p.d)} = ${tf(p.n / g, p.d / g)}$`; }, alto: () => 172, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const g = R(v.g), u = 300 / p.d, bien = p.n % g === 0 && p.d % g === 0;
      let h = barra(K, 20, 36, 300, 40, p.d, p.n, 'fg');
      for (let i = 0; i < p.d; i += g) h += K.r(20 + i * u + 1.5, 32, Math.min(g, p.d - i) * u - 3, 48, 'fn gr', 6);
      return h + K.t(170, 20, `${p.n} pintados de ${p.d}`, 's tm') + K.f(f, K.t(170, 108, bien ? `en bloques: ${p.n / g} de ${p.d / g}` : 'hay bloques mezclados o incompletos', bien && g === mcd(p.n, p.d) ? 'to' : 'tf'));
    },
    lee: (v, p) => { const g = R(v.g); return p.n % g === 0 && p.d % g === 0 ? `$${tf(p.n, p.d)} = ${tf(p.n / g, p.d / g)}$` : ''; },
    aviso: (v, p) => (p.n % v.g || p.d % v.g ? 'Con ese tamaño queda un bloque incompleto o con pintados y sin pintar a la vez.' : 'Esos bloques sirven, pero se pueden armar otros más grandes.'),
    bien: (v, p) => `Cada bloque tiene ${v.g}: quedan ${p.n / v.g} de ${p.d / v.g}.`,
  });

  // Escalera de simplificar.  params { ini, div, metas: [fracción, '÷ k', fracción], fichas, mira, trampas, ok }
  rotula('fr-escalera', {
    slots: () => [{ x: 122, y: 74, w: 66, h: 40 }, { x: 198, y: 28, w: 56, h: 38 }, { x: 284, y: 74, w: 66, h: 40 }], alto: () => 140,
    fondo: (K, p, f) => K.t(36, 80, p.ini, 'b') + K.ar(64, 74, 84, 74, 'lm') + K.t(74, 56, p.div, 'tg') + K.ar(160, 74, 246, 74, 'lm') +
      K.f(f, K.t(170, 126, `${p.ini} = ${p.metas[0]} = ${p.metas[2]}`, 'to')),
  });

  // Tocar las fracciones que valen lo mismo.  params { a: [n, d], fichas: ['8/12', …] }
  const par = s => s.split('/').map(Number);
  const vale = (s, a) => par(s)[0] * a[1] === a[0] * par(s)[1];
  const sit3 = (n, y0) => rango(n).map(i => ({ x: 62 + (i % 3) * 108, y: y0 + Math.floor(i / 3) * 56, w: 98, h: 46 }));
  marca('fr-gemelas', {
    sitios: p => sit3(p.fichas.length, 62), cara: (K, p, i) => K.t(62 + (i % 3) * 108, 69 + Math.floor(i / 3) * 56, p.fichas[i], 'b'),
    fondo: (K, p) => K.t(170, 22, `¿cuáles valen ${p.a.join('/')}?`, 'b ta'), alto: p => 34 + Math.ceil(p.fichas.length / 3) * 56,
    sol: p => rango(p.fichas.length).filter(i => vale(p.fichas[i], p.a)),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !vale(p.fichas[k], p.a)); return i >= 0 ? `${p.fichas[i]} simplificada es ${red(...par(p.fichas[i]))}, no ${p.a.join('/')}.` : 'Falta alguna: simplifica cada fracción antes de decidir.'; },
    bien: p => `Todas las marcadas se simplifican hasta ${p.a.join('/')}.`, texto: p => p.fichas.filter(s => vale(s, p.a)).join(', '), pie: 'Toca todas las que valen lo mismo.',
  });

  // Poner <, > o = entre dos fracciones.  params { pares: [[[n, d], [n, d]]], metas, fichas, mira, trampas, ok }
  rotula('fr-signos', {
    slots: p => p.pares.map((_, i) => ({ x: 170, y: 26 + i * 62, w: 52, h: 38 })), alto: p => p.pares.length * 62 + 4,
    fondo: (K, p, f) => p.pares.map(([a, b], i) => {
      const y = 26 + i * 62;
      return K.t(74, y + 6, a.join('/'), 'b') + K.t(266, y + 6, b.join('/'), 'b') + K.f(f, barra(K, 16, y + 22, 116, 12, a[1], a[0], 'fa') + barra(K, 208, y + 22, 116, 12, b[1], b[0], 'fg'));
    }).join(''),
  });

  // En movimiento: numerador de la equivalente.  params { tiros: [{ q, a: [n, d], d }] }
  const eq = t => t.a[0] * t.d / t.a[1];
  tiros('fr-tiro-equivale', {
    perilla: t => ({ et: 'Numerador', min: 0, max: t.d, lee: v => `${v} de ${t.d}` }), meta: eq, alto: 160, ms: 1500,
    dib(t, v, K, p, f) {
      const k = (v || 0) * f;
      let h = K.t(20, 24, `${t.a[0]}/${t.a[1]}`, 'b ta', 'start') + barra(K, 20, 32, 300, 30, t.a[1], t.a[0], 'fa');
      h += K.t(20, 92, `?/${t.d}`, 'b tg', 'start') + barra(K, 20, 100, 300, 30, t.d, 0) + K.r(20, 100, k * 300 / t.d, 30, f >= 1 ? (v === eq(t) ? 'fo' : 'ff') : 'fg', 3);
      return h + K.l(20 + 300 * t.a[0] / t.a[1], 26, 20 + 300 * t.a[0] / t.a[1], 138, 'la d') + K.f(f >= 1 ? 1 : 0, K.t(320, 92, `${v}/${t.d}`, 'b', 'end'));
    },
    falla: (t, v) => (v === t.a[0] + t.d - t.a[1] ? 'Sumaste lo mismo arriba y abajo: se multiplica por el mismo número.' : v > eq(t) ? 'La barra de abajo quedó más larga que la de arriba.' : 'La barra de abajo quedó más corta que la de arriba.'),
    cuenta: t => `$${tf(...t.a)} = ${tf(eq(t), t.d)}$`, pie: 'Estira hasta el numerador y suelta.',
  });

  // ============================================================================== 3 · sumar y restar
  // Lo que queda de una barra.  params { d, a, b, na, nb }   v { k }
  figura('fr-junta', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.d, paso: 1, et: 'cuadros que quedan' }],
    ok: (v, p) => v.k === p.d - p.a - p.b, sol: p => ({ k: p.d - p.a - p.b }),
    texto: p => `$${tf(p.d, p.d)} - ${tf(p.a, p.d)} - ${tf(p.b, p.d)} = ${tf(p.d - p.a - p.b, p.d)}$`, alto: () => 186, ms: 1400, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const k = R(v.k), u = 300 / p.d, t = p.a + p.b + k;
      let h = barra(K, 20, 36, 300, 44, p.d, 0) + K.r(320 - k * u, 36, k * u, 44, 'fa', 3);
      h += K.f(f * 2, K.r(20, 32, p.a * u, 26, 'ff', 4) + K.t(20 + p.a * u / 2, 24, p.na, 's tf'));
      h += K.f(f * 2 - 0.6, K.r(20 + p.a * u, 58, p.b * u, 26, 'fg', 4) + K.t(20 + (p.a + p.b / 2) * u, 100, p.nb, 's tg'));
      return h + K.f(f * 2 - 1, K.t(170, 120, `${p.a} + ${p.b} + ${k} = ${t} cuadros`, t === p.d ? 'to' : 'tf'));
    },
    lee: (v, p) => `$${tf(R(v.k), p.d)}$`,
    aviso: (v, p) => (v.k === p.a + p.b ? 'Eso es lo que se comieron entre los dos, no lo que queda.' : v.k > p.d - p.a - p.b ? 'Marcaste más de lo que sobra: los pedazos se montan unos sobre otros.' : 'Marcaste menos de lo que sobra: quedan cuadros sin dueño.'),
    bien: (v, p) => `Comieron ${p.a + p.b} de ${p.d}; quedan ${v.k}.`,
  });

  // El menor número de pedazos que sirve para las dos barras.  params { a: [n, d], b: [n, d], max }   v { m }
  figura('fr-comun', {
    ini: () => ({ m: 1 }), manijas: p => [{ k: 'm', min: 1, max: p.max, paso: 1, et: 'pedazos en cada barra' }],
    ok: (v, p) => v.m === mcm(p.a[1], p.b[1]), sol: p => ({ m: mcm(p.a[1], p.b[1]) }),
    texto: p => { const m = mcm(p.a[1], p.b[1]); return `$${m}$ pedazos: $${tf(...p.a)} = ${tf(p.a[0] * m / p.a[1], m)}$ y $${tf(...p.b)} = ${tf(p.b[0] * m / p.b[1], m)}$`; }, alto: () => 196,
    pie: 'Los cortes punteados deben caer sobre las rayas.',
    dib(v, K, p, f) {
      const m = R(v.m);
      let h = '';
      [[p.a, 26, 'fa'], [p.b, 84, 'fg']].forEach(([q, y, c]) => { h += barra(K, 40, y, 280, 34, q[1], q[0], c) + K.t(20, y + 22, q.join('/'), 's'); for (let i = 1; i < m; i++) h += K.l(40 + i * 280 / m, y - 8, 40 + i * 280 / m, y + 42, 'lf d'); });
      const parte = q => (m % q[1] === 0 ? `${q.join('/')} = ${q[0] * m / q[1]}/${m}` : `${q.join('/')} no cabe`);
      return h + K.f(f, K.t(96, 142, parte(p.a), m % p.a[1] ? 's tf' : 's to') + K.t(250, 142, parte(p.b), m % p.b[1] ? 's tf' : 's to'));
    },
    lee: v => `$${R(v.m)} \\text{ pedazos}$`,
    aviso(v, p) { const x = v.m % p.a[1], y = v.m % p.b[1]; return !x && !y ? 'Sirve para las dos, pero hay un número más pequeño que también sirve.' : x && y ? `Con ${v.m} no coinciden las rayas de ninguna de las dos barras.` : `Con ${v.m} los cortes no caen sobre las rayas de la barra de ${(x ? p.a : p.b).join('/')}.`; },
    bien: v => `${v.m} es el primer número que divide las dos barras sin romper rayas.`,
  });

  // Armar la suma: cada fracción en el tamaño común y el total.  params { a, b, d, metas, fichas, mira, trampas, ok }
  rotula('fr-suma-arma', {
    slots: () => [{ x: 60, y: 62, w: 78, h: 40 }, { x: 170, y: 62, w: 78, h: 40 }, { x: 282, y: 62, w: 78, h: 40 }], alto: () => 146,
    fondo: (K, p, f) => { const x = p.a[0] * p.d / p.a[1], y = p.b[0] * p.d / p.b[1]; return K.t(60, 24, p.a.join('/'), 'b ta') + K.t(115, 24, '+', 'b') + K.t(170, 24, p.b.join('/'), 'b tg') + K.t(115, 68, '+', 'b') + K.t(226, 68, '=', 'b') + K.f(f, barra(K, 20, 104, 300, 28, p.d, x, 'fa') + K.r(20 + x * 300 / p.d, 104, y * 300 / p.d, 28, 'fg', 3)); },
  });

  // Marcar en una cinta hasta dónde llega lo usado.  params { d, u: [partes de 1/d], hi, t: [rótulos] }   v { k }
  figura('fr-cinta', {
    ini: () => ({ k: 0 }), alto: () => 150, ms: 1600, pie: 'Arrastra el corte.',
    manijas: p => [{ k: 'k', min: 0, max: p.d * p.hi, paso: 1, en: v => [20 + v.k * 300 / (p.d * p.hi), 46], de: x => (x - 20) * p.d * p.hi / 300 }],
    ok: (v, p) => v.k === p.u[0] + p.u[1], sol: p => ({ k: p.u[0] + p.u[1] }), texto: p => `$${tf(p.u[0], p.d)} + ${tf(p.u[1], p.d)} = ${tf(p.u[0] + p.u[1], p.d)}$ de metro`,
    dib(v, K, p, f) {
      const T = p.d * p.hi, u = 300 / T, k = R(v.k), s = p.u[0] + p.u[1];
      let h = K.r(20, 62, 300, 30, 'fc', 3) + K.r(20, 62, k * u, 30, 'fa', 3);
      for (let i = 0; i <= T; i++) h += i % p.d ? K.l(20 + i * u, 86, 20 + i * u, 92, 'lm') : K.l(20 + i * u, 56, 20 + i * u, 98, '') + K.t(20 + i * u, 114, `${i / p.d} m`, 's');
      h += K.f(f * 2, K.r(20, 66, p.u[0] * u, 12, 'ff', 3)) + K.f(f * 2 - 0.6, K.r(20 + p.u[0] * u, 66, p.u[1] * u, 12, 'fg', 3));
      return h + K.f(f * 2 - 1, K.t(170, 138, `usado: ${p.t[0]} + ${p.t[1]} = ${s}/${p.d} m`, k === s ? 'to' : 'tf'));
    },
    aviso(v, p) { const s = p.u[0] + p.u[1]; return v.k === p.d * p.hi - s ? 'Ahí queda marcado lo que sobra: se pide hasta dónde llega lo usado.' : v.k < s ? `Falta cinta: pasa los dos pedazos a ${p.d} partes por metro y júntalos.` : `Marcaste de más: pasa los dos pedazos a ${p.d} partes por metro y júntalos.`; },
    bien: (v, p) => `${p.u[0]} + ${p.u[1]} = ${v.k} partes de 1/${p.d} de metro.`,
  });

  // Tocar las sumas que dan 1.  params { casos: [{ t, v: [num, den] }] }
  const sit2 = (n, y0) => rango(n).map(i => ({ x: 87 + (i % 2) * 166, y: y0 + Math.floor(i / 2) * 58, w: 158, h: 48 }));
  const cara2 = (K, p, i, y0) => K.t(87 + (i % 2) * 166, y0 + 6 + Math.floor(i / 2) * 58, p.casos[i].t, 'b');
  marca('fr-suman-uno', {
    sitios: p => sit2(p.casos.length, 62), cara: (K, p, i) => cara2(K, p, i, 62), fondo: K => K.t(170, 22, '¿cuáles dan exactamente 1?', 'b ta'), alto: p => 36 + Math.ceil(p.casos.length / 2) * 58,
    sol: p => rango(p.casos.length).filter(i => p.casos[i].v[0] === p.casos[i].v[1]),
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.casos[k].v[0] !== p.casos[k].v[1]); return i >= 0 ? `${p.casos[i].t} da ${red(...p.casos[i].v)}: no completa el entero.` : 'Falta otra: pasa cada suma a pedazos del mismo tamaño.'; },
    bien: () => 'En esas, arriba y abajo quedan iguales: un entero completo.', texto: p => p.casos.filter(c => c.v[0] === c.v[1]).map(c => c.t).join('; '), pie: 'Toca todas las que cumplen.',
  });

  // En movimiento: llenar el frasco hasta el resultado.  params { tiros: [{ q, d, a, b, c }] }   (a y b en partes de 1/d)
  tiros('fr-tiro-suma', {
    perilla: t => ({ et: 'Numerador', min: 0, max: 12, lee: v => `${v} de ${t.d}` }), meta: t => t.a + t.b, alto: 210, ms: 1500,
    dib(t, v, K, p, f) {
      const H = 168, u = H / 12, y = k => 190 - k * u, k = (v || 0) * f, m = t.a + t.b;
      let h = K.r(130, y(12), 80, H, 'fc', 6) + K.r(130, y(k), 80, k * u, f >= 1 ? (v === m ? 'fo' : 'ff') : 'fa', 3);
      for (let i = 0; i <= 12; i++) h += K.l(210, y(i), i % t.d ? 218 : 226, y(i), i % t.d ? 'lm' : '') + (i % t.d ? '' : K.t(234, y(i) + 5, i / t.d, 's', 'start'));
      return h + K.t(20, 36, `cada raya`, 's tm', 'start') + K.t(20, 60, `vale 1/${t.d}`, 'b ta', 'start') + K.f(f >= 1 ? 1 : 0, K.t(66, 120, `${v}/${t.d}`, 'b'));
    },
    falla: (t, v) => (v > t.a + t.b ? 'El frasco quedó más lleno que el resultado de la cuenta.' : 'Al frasco le falta: pasa las dos fracciones al tamaño de las rayas.'),
    cuenta: t => t.c, pie: 'Estira hasta el numerador del resultado y suelta.',
  });

  // ============================================================================== 4 · multiplicar y dividir
  // Varias veces una fracción.  params { a: [n, d], m }   v { k } (en partes de 1/d)
  figura('fr-veces', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: 3 * p.a[1], paso: 1, et: `partes de 1/${p.a[1]} de litro` }],
    ok: (v, p) => v.k === p.m * p.a[0], sol: p => ({ k: p.m * p.a[0] }), texto: p => `$${p.m} \\cdot ${tf(...p.a)} = ${tf(p.m * p.a[0], p.a[1])}$ de litro`, alto: () => 210, ms: 1600, pie: 'Llena las jarras.',
    dib(v, K, p, f) {
      const [n, d] = p.a, k = R(v.k), s = p.m * n, u = 66 / d;
      let h = rango(p.m).map(i => { const x = 170 + (i - (p.m - 1) / 2) * 46; return K.r(x - 14, 8, 28, 36, 'fc', 5) + K.r(x - 14, 44 - 36 * n / d * (1 - Math.min(1, Math.max(0, f * p.m - i))), 28, 36 * n / d * (1 - Math.min(1, Math.max(0, f * p.m - i))), 'fg', 3); }).join('');
      h += K.t(12, 30, `${p.m} de`, 's tm', 'start') + K.t(12, 46, `${n}/${d} L`, 's tg', 'start');
      for (const j of [0, 1, 2]) {
        const x = 62 + j * 82, lleno = Math.max(0, Math.min(d, k - j * d));
        h += K.r(x, 58, 56, 66, 'fc', 6) + K.r(x, 124 - lleno * u, 56, lleno * u, 'fa', 3);
        for (let i = 1; i < d; i++) h += K.l(x, 124 - i * u, x + 10, 124 - i * u, 'lm');
        h += K.t(x + 28, 140, '1 L', 's tm');
      }
      return h + K.f(f, K.t(322, 96, `${s}/${d}`, 'b to', 'end'));
    },
    lee: (v, p) => `$${tf(R(v.k), p.a[1])}$`,
    aviso: (v, p) => (v.k === p.a[0] ? 'Eso es un solo vaso: hay que echar todos.' : v.k === p.m + p.a[0] ? 'Los vasos no se suman con la cantidad de arriba: cada vaso aporta lo mismo.' : v.k > p.m * p.a[0] ? 'Pusiste más jugo del que hay en los vasos.' : 'Quedó jugo en los vasos sin echar.'),
    bien: (v, p) => `${p.m} veces ${p.a[0]} partes son ${v.k} partes de 1/${p.a[1]}.`,
  });

  // Multiplicar fracciones: arriba, abajo y simplificado.  params { a, b, metas, fichas, mira, trampas, ok }
  rotula('fr-producto', {
    slots: () => [{ x: 160, y: 30, w: 60, h: 38 }, { x: 160, y: 82, w: 60, h: 38 }, { x: 282, y: 56, w: 68, h: 40 }], alto: () => 196,
    fondo(K, p, f) {
      const [a, b] = [p.a, p.b], C = 168 / a[1], F = 76 / b[1];
      let h = K.t(54, 62, `${a.join('/')} · ${b.join('/')}`, 'b') + K.t(112, 62, '=', 'b') + K.l(130, 56, 190, 56, 'gr') + K.t(222, 62, '=', 'b');
      let g = K.r(86, 112, 168, 76, 'fc', 2) + K.r(86, 112, a[0] * C, 76, 'fa', 2) + K.r(86, 112, a[0] * C, b[0] * F, 'fg', 2);
      for (let i = 1; i < a[1]; i++) g += K.l(86 + i * C, 112, 86 + i * C, 188, 'lm');
      for (let i = 1; i < b[1]; i++) g += K.l(86, 112 + i * F, 254, 112 + i * F, 'lm');
      return h + K.f(f, g);
    },
  });

  // Cuántas veces cabe un vaso.  params { a: [n, d], b: [n, d], max, vaso, oculta }   v { k }.  b[1] es múltiplo de a[1].
  // `vaso`: cómo se llama el recipiente; `oculta`: cuánto hay no se ve hasta comprobar (primero hay que calcularlo).
  const vaso = (p, n) => `${p.vaso || 'vaso'}${n === 1 ? '' : 's'}`;
  const cabe = p => p.a[0] * p.b[1] / (p.a[1] * p.b[0]);
  figura('fr-cabe', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: `${vaso(p)} que se llenan` }],
    ok: (v, p) => v.k === cabe(p), sol: p => ({ k: cabe(p) }), texto: p => `$${tf(...p.a)} \\div ${tf(...p.b)} = ${cabe(p)}$ ${vaso(p, cabe(p))}`, alto: () => 198, ms: 1800, pie: 'Mueve cuántos vasos.',
    dib(v, K, p, f) {
      const k = R(v.k), d = p.b[1], L = Math.ceil(p.a[0] / p.a[1]), T = L * d, u = 300 / T, hay = p.a[0] * d / p.a[1], w = p.b[0] * u;
      const ver = !p.oculta || f > 0;
      let h = K.t(20, 18, ver ? `hay ${p.a.join('/')} L` : 'hay: calcúlalo', 'ta', 'start') + K.t(320, 18, `${vaso(p, 1)}: ${p.b.join('/')} L`, 'tg', 'end');
      h += K.r(20, 28, 300, 30, 'fc', 3) + (ver ? K.r(20, 28, hay * u, 30, 'fa', 3) : '');
      for (let i = 0; i <= T; i++) h += i % d ? K.l(20 + i * u, 52, 20 + i * u, 58, 'lm') : K.l(20 + i * u, 28, 20 + i * u, 64, '') + K.t(20 + i * u, 79, `${i / d} L`, 's tm');
      for (const i of rango(k)) {
        const q = Math.max(0, Math.min(1, f * 1.4 - i * 0.04)), x0 = 170 + (i - (k - 1) / 2) * 28 - 10, y0 = 98;
        h += K.r(x0 + (20 + i * w - x0) * q, y0 + (88 - y0) * q, 20 + (w - 22) * q, 22, q >= 1 ? (k === cabe(p) ? 'fo' : 'fg') : 'fg', 4);
      }
      return h + K.f(f * 2 - 1, K.t(170, 134, k === cabe(p) ? `caben ${k} veces justas` : k > cabe(p) ? 'se salen de lo que hay' : 'queda sin servir', k === cabe(p) ? 'to' : 'tf'));
    },
    lee: (v, p) => `$${R(v.k)} \\text{ ${vaso(p, R(v.k))}}$`,
    aviso: (v, p) => (v.k > cabe(p) ? `Con tantos ${vaso(p)} se necesita más de lo que hay.` : `Todavía alcanza para llenar más ${vaso(p)}.`),
    bien: (v, p) => `En ${p.a.join('/')} L cabe ${v.k} veces un ${vaso(p, 1)} de ${p.b.join('/')} L.`,
  });

  // Dividir es multiplicar por la fracción volteada.  params { a, b, metas, fichas, mira, trampas, ok }
  rotula('fr-voltea', {
    slots: () => [{ x: 166, y: 76, w: 62, h: 40 }, { x: 276, y: 76, w: 70, h: 40 }], alto: () => 160,
    fondo: (K, p, f) => K.t(170, 26, `${p.a.join('/')} ÷ ${p.b.join('/')}`, 'B ta') + K.t(76, 82, `= ${p.a.join('/')} ·`, 'b') + K.t(219, 82, '=', 'b') +
      K.f(f, barra(K, 20, 106, 300, 18, p.a[1], p.a[0], 'fa') + barra(K, 20, 130, 300, 18, p.b[1], p.b[0], 'fg') + K.l(20 + 300 * p.a[0] / p.a[1], 100, 20 + 300 * p.a[0] / p.a[1], 154, 'la d')),
  });

  // Repartir una fracción entre varios.  params { a: [n, d], m, maxN, maxD }   v { n, d }
  figura('fr-reparte', {
    ini: () => ({ n: 1, d: 1 }), manijas: p => [{ k: 'd', min: 1, max: p.maxD, paso: 1, et: 'partes de la pizza entera' }, { k: 'n', min: 1, max: p.maxN, paso: 1, et: 'partes para cada uno' }],
    ok: (v, p) => v.n * p.m * p.a[1] === p.a[0] * v.d, sol: p => { const g = mcd(p.a[0], p.a[1] * p.m); return { n: p.a[0] / g, d: p.a[1] * p.m / g }; },
    texto: p => `$${tf(...p.a)} \\div ${p.m} = ${tf(...red(p.a[0], p.a[1] * p.m).split('/'))}$ para cada uno`, alto: () => 262, ms: 1800, pie: 'Arma la porción de cada uno.',
    dib(v, K, p, f) {
      const n = R(v.n), d = R(v.d), g = n / d * 360, hay = p.a[0] / p.a[1] * 360, bien = n * p.m * p.a[1] === p.a[0] * d;
      let h = K.c(110, 78, 62, 'fc') + K.sec(110, 78, 62, 90, 90 - hay, 'fa') + K.t(250, 30, `quedó ${p.a.join('/')}`, 'ta') + K.t(250, 54, `somos ${p.m}`, 's tm');
      if (!f) { h += torta(K, 270, 104, 34, d, Math.min(n, d)) + K.t(270, 156, 'una porción', 's tm'); return h; }
      for (const i of rango(p.m)) { const q = Math.max(0, Math.min(1, f * p.m - i)), a = 90 - i * g; if (q > 0 && i * g < 359) h += K.sec(110, 78, 62, a, a - Math.min(g, 360 - i * g) * q, i % 2 ? 'fg' : 'ff'); }
      return h + K.arc(110, 78, 68, 90, 90 - Math.max(0.3, hay), 'lo gr') + K.f(f * 2 - 1, K.t(250, 100, `${p.m} porciones de`, 's') + K.t(250, 120, `${n}/${d}`, bien ? 'b to' : 'b tf') + K.t(170, 162, bien ? 'gastan justo lo que quedó' : 'no gastan justo lo que quedó', bien ? 's to' : 's tf'));
    },
    lee: v => `$${tf(R(v.n), R(v.d))}$`,
    aviso: (v, p) => (v.n * p.m * p.a[1] > p.a[0] * v.d ? `Con esa porción, las ${p.m} juntas piden más pizza de la que quedó.` : `Con esa porción, las ${p.m} juntas dejan pizza sin repartir.`),
    bien: (v, p) => `${p.m} porciones de ${v.n}/${v.d} hacen justo ${p.a.join('/')}.`,
  });

  // Tocar las cuentas cuyo resultado pasa de n.  params { n, casos: [{ t, v: [num, den] }] }
  const mayor = (c, p) => c.v[0] > p.n * c.v[1];
  marca('fr-crece', {
    sitios: p => sit2(p.casos.length, 62), cara: (K, p, i) => cara2(K, p, i, 62), fondo: (K, p) => K.t(170, 22, `¿cuáles dan más de ${p.n}?`, 'b ta'), alto: p => 36 + Math.ceil(p.casos.length / 2) * 58,
    sol: p => rango(p.casos.length).filter(i => mayor(p.casos[i], p)),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !mayor(p.casos[k], p)); return i >= 0 ? `${p.casos[i].t} da ${red(...p.casos[i].v)}: no pasa de ${p.n}.` : 'Falta alguna: mira si el pedazo que multiplica o divide es mayor o menor que 1.'; },
    bien: () => 'Por menos de 1 se achica; entre menos de 1 se agranda.', texto: p => p.casos.filter(c => mayor(c, p)).map(c => c.t).join('; '), pie: 'Toca todas las que cumplen.',
  });

  // En movimiento: cuántas veces cabe el bloque.  params { tiros: [{ q, b: [n, d], t: [n, d], c }] }
  const veces = t => t.t[0] * t.b[1] / (t.t[1] * t.b[0]);
  tiros('fr-tiro-cabe', {
    perilla: () => ({ et: 'Bloques', min: 0, max: 12, lee: v => `${v} ${v === 1 ? 'bloque' : 'bloques'}` }), meta: veces, alto: 146, ms: 1700,
    dib(t, v, K, p, f) {
      const m = veces(t), T = t.t[0] / t.t[1], W = 210, w = W / m, k = (v || 0) * f;
      let h = K.t(20, 22, `barra de ${red(...t.t)}`, 'ta', 'start') + K.r(20, 34, W, 34, 'fa', 4) + K.t(320, 22, `bloque de ${t.b.join('/')}`, 'tg', 'end');
      for (let i = 0; i <= Math.floor(T); i++) h += K.l(20 + i / T * W, 34, 20 + i / T * W, 68, '') + K.t(20 + i / T * W, 124, i, 's tm');
      for (const i of rango(Math.ceil(k))) h += K.f(Math.min(1, k - i), K.r(20 + i * w + 1, 76, w - 2, 24, f >= 1 ? (v === m ? 'fo' : 'ff') : 'fg', 4));
      return h + K.l(20 + W, 28, 20 + W, 106, 'la d');
    },
    falla: (t, v) => (v > veces(t) ? 'Los bloques se salen de la barra: caben menos veces.' : 'Queda barra sin cubrir: el bloque cabe más veces.'),
    cuenta: t => t.c, pie: 'Estira hasta cuántos bloques caben y suelta.',
  });

  // ============================================================================== 5 · problemas
  // La fracción de una cantidad.  params { total, f: [n, d], paso, u }   v { k }
  figura('fr-de-cantidad', {
    ini: () => ({ k: 0 }), alto: () => 160, ms: 1500, pie: 'Arrastra el punto.',
    manijas: p => [{ k: 'k', min: 0, max: p.total, paso: p.paso, rot: v => `${R(v.k)}`, en: v => [24 + v.k * 292 / p.total, 36], de: x => (x - 24) * p.total / 292 }],
    ok: (v, p) => v.k * p.f[1] === p.total * p.f[0], sol: p => ({ k: p.total * p.f[0] / p.f[1] }),
    texto: p => `$${p.total} \\div ${p.f[1]} = ${p.total / p.f[1]}$ y $${p.f[0]} \\cdot ${p.total / p.f[1]} = ${p.total * p.f[0] / p.f[1]}$`,
    dib(v, K, p, f) {
      const [n, d] = p.f, u = 292 / d, cada = p.total / d;
      let h = K.r(24, 62, 292, 40, 'fc', 4) + K.r(24, 62, v.k * 292 / p.total, 40, 'fa', 3) + K.l(24 + v.k * 292 / p.total, 48, 24 + v.k * 292 / p.total, 102, 'gr');
      h += K.t(24, 122, '0', 's') + K.t(316, 122, `${p.total}${p.u}`, 's', 'end');
      for (const i of rango(d)) h += K.f(f * 1.6 - i / d * 0.6, K.r(24 + i * u + 1, 66, u - 2, 32, i < n ? 'fn gr' : 'fn d', 4) + K.t(24 + (i + 0.5) * u, 88, R(cada), 's'));
      return h + K.f(f * 2 - 1, K.t(170, 146, `${n} partes de ${cada} son ${n * cada}`, 'to'));
    },
    aviso: (v, p) => (v.k * p.f[1] === p.total ? 'Ese es un solo pedazo: el número de arriba pide varios.' : v.k * p.f[1] > p.total * p.f[0] ? `Marcaste de más: parte ${p.total} en ${p.f[1]} pedazos iguales y toma ${p.f[0]}.` : `Marcaste de menos: parte ${p.total} en ${p.f[1]} pedazos iguales y toma ${p.f[0]}.`),
    bien: (v, p) => `${p.total} entre ${p.f[1]} es ${p.total / p.f[1]}; por ${p.f[0]}, ${v.k}.`,
  });

  // Lo que queda de lo que quedaba.  params { total, f1: [n, d], f2: [n, d], na, nb, cosas }   v { k }
  const tras = p => { const a = p.total * p.f1[0] / p.f1[1], b = (p.total - a) * p.f2[0] / p.f2[1]; return { a, b, q: p.total - a - b }; };
  figura('fr-resto', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.total, paso: 1, et: `${p.cosas} que quedan` }],
    ok: (v, p) => v.k === tras(p).q, sol: p => ({ k: tras(p).q }),
    texto: p => { const t = tras(p); return `$${p.total} - ${t.a} = ${p.total - t.a}$ y $${p.total - t.a} - ${t.b} = ${t.q}$`; }, alto: () => 196, ms: 1900, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const k = R(v.k), t = tras(p), cols = 12;
      let h = '';
      for (const i of rango(p.total)) {
        const x = 38 + (i % cols) * 24, y = 20 + Math.floor(i / cols) * 24, sale = i < t.a ? 'ff' : i < t.a + t.b ? 'fg' : '';
        const gris = sale && f > (sale === 'ff' ? 0.15 : 0.55);
        h += K.c(x, y, 9, gris ? sale : i >= p.total - k ? 'fa' : 'fc');
      }
      return h + K.f(f * 3 - 0.4, K.t(20, 126, `${t.a} ${p.na}`, 'tf', 'start')) + K.f(f * 3 - 1.5, K.t(320, 126, `${t.b} ${p.nb}`, 'tg', 'end')) + K.f(f * 3 - 2, K.t(170, 142, `quedan ${t.q}`, k === t.q ? 'b to' : 'b tf'));
    },
    lee: v => `$\\text{quedan } ${R(v.k)}$`,
    aviso(v, p) { const t = tras(p); return v.k === p.total - t.a ? 'Esos son los que había antes del segundo movimiento: falta restarlo.' : v.k === t.b ? 'Ese número es lo que salió en el segundo movimiento, no lo que queda.' : v.k > t.q ? 'Quedaron de más: la segunda fracción se saca de lo que había después de la primera.' : 'Quedaron de menos: la segunda fracción no se saca del total.'; },
    bien: (v, p) => { const t = tras(p); return `Primero salen ${t.a}; de los ${p.total - t.a} salen ${t.b}; quedan ${v.k}.`; },
  });

  // Elegir la operación de cada situación.  params { et: [[renglón, renglón]], idea: [palabra], metas, fichas, mira, trampas, ok }
  rotula('fr-que-operacion', {
    slots: p => p.metas.map((_, i) => ({ x: 284, y: 28 + i * 62, w: 96, h: 38 })), alto: p => p.metas.length * 62 + 4,
    fondo: (K, p, f) => p.et.map(([a, b], i) => K.t(6, 24 + i * 62, a, 's', 'start') + K.t(6, 42 + i * 62, b, 's', 'start') + K.f(f, K.t(284, 61 + i * 62, p.idea[i], 's ta'))).join(''),
  });

  // Repartir un total en tres trozos con dos cercas.  params { total, f1, f2, paso, na, nb, nc, u }   v { a, b }
  const cercas = p => { const a = p.total * p.f1[0] / p.f1[1]; return { a, b: a + p.total * p.f2[0] / p.f2[1] }; };
  figura('fr-reparto', {
    ini: p => ({ a: p.paso, b: p.total - p.paso }), alto: () => 178, ms: 1200, pie: 'Arrastra las dos cercas.',
    manijas: p => [{ k: 'a', min: 0, max: p.total, paso: p.paso, rot: v => `${R(v.a)}`, en: v => [22 + v.a * 296 / p.total, 26], de: x => (x - 22) * p.total / 296 },
      { k: 'b', min: 0, max: p.total, paso: p.paso, rot: v => `${R(v.b)}`, en: v => [22 + v.b * 296 / p.total, 122], de: x => (x - 22) * p.total / 296 }],
    ok: (v, p) => v.a === cercas(p).a && v.b === cercas(p).b, sol: cercas,
    texto: p => { const c = cercas(p); return `cercas en ${c.a} y en ${c.b}: quedan $${p.total} - ${c.a} - ${c.b - c.a} = ${p.total - c.b}$`; },
    dib(v, K, p, f) {
      const X = n => 22 + n * 296 / p.total, c = cercas(p), b = Math.max(v.a, v.b);
      let h = K.r(22, 50, 296, 48, 'fc', 4) + K.r(22, 50, X(v.a) - 22, 48, 'fa', 3) + K.r(X(v.a), 50, X(b) - X(v.a), 48, 'fg', 3);
      h += K.l(X(v.a), 40, X(v.a), 98, 'gr') + K.l(X(v.b), 50, X(v.b), 108, 'gr') + K.t(22, 152, '0', 's tm') + K.t(318, 152, `${p.total} ${p.u}`, 's tm', 'end');
      return h + K.f(f, K.l(X(c.a), 46, X(c.a), 102, 'lo gr d') + K.l(X(c.b), 46, X(c.b), 102, 'lo gr d') + K.t(170, 170, `${p.na} ${c.a}, ${p.nb} ${c.b - c.a}, ${p.nc} ${p.total - c.b}`, 's to'));
    },
    aviso: (v, p) => { const c = cercas(p); return v.a !== c.a ? `La cerca de arriba cierra ${p.na}: ${p.f1.join('/')} de ${p.total}.` : v.b === c.b - c.a ? 'La segunda cerca se mide desde donde termina el primer trozo, no desde el 0.' : `Entre las dos cercas va ${p.nb}: ${p.f2.join('/')} de los ${p.total}.`; },
    bien: (v, p) => `${p.na}: ${v.a}; ${p.nb}: ${v.b - v.a}; ${p.nc}: ${p.total - v.b}.`,
  });

  // En movimiento: llenar la barra con la cantidad.  params { tiros: [{ q, tipo: 'parte' | 'queda' | 'todo', t, f, r, c }] }
  tiros('fr-tiro-cantidad', {
    perilla: () => ({ et: 'Cantidad', min: 0, max: 40, lee: v => `${v}` }), meta: t => t.r, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const U = 7.4, [n, d] = t.f, k = (v || 0) * f, cls = f >= 1 ? (v === t.r ? 'fo' : 'ff') : 'fa';
      let h = '';
      if (t.tipo === 'todo') {
        h += K.t(22, 22, `${n}/${d} del total son ${t.t}`, 'ta', 'start') + K.r(22, 36, 296, 20, 'fc d', 3);
        h += K.r(22, 66, k * U, 34, cls, 3);
        for (let i = 1; i < d; i++) h += K.l(22 + i * k * U / d, 66, 22 + i * k * U / d, 100, 'lm');
        h += K.r(22, 106, k * U * n / d, 14, 'fg', 3) + K.l(22 + t.t * U, 60, 22 + t.t * U, 128, 'la d') + K.t(22 + t.t * U, 144, `${t.t}`, 's ta');
        return h + K.f(f >= 1 ? 1 : 0, K.t(318, 144, `total ${v}`, 's', 'end'));
      }
      h += K.t(22, 22, t.tipo === 'parte' ? `total ${t.t}` : `total ${t.t}, sale ${n}/${d}`, 'ta', 'start') + barra(K, 22, 36, t.t * U, 30, d, t.tipo === 'queda' ? n : 0, 'fg');
      h += K.r(22, 84, k * U, 34, cls, 3) + K.l(22 + t.t * U, 30, 22 + t.t * U, 124, 'lm d');
      return h + K.t(22, 142, t.tipo === 'parte' ? `lo que pides: ${n}/${d}` : 'lo que queda', 's tm', 'start') + K.f(f >= 1 ? 1 : 0, K.t(318, 142, `${v}`, 'b', 'end'));
    },
    falla: (t, v) => (v > t.r ? 'Te pasaste: vuelve a mirar cuál es el todo y cuánto vale cada pedazo.' : 'Te quedaste corto: halla primero cuánto vale un solo pedazo.'),
    cuenta: t => t.c, pie: 'Estira hasta la cantidad y suelta.',
  });
}
;
//#archivo js/games/ari-escena-decimales.js
// Juegos del mundo ari-decimales de Aritmética (spec 2026-12-01-aritmetica-mundos): décimas y centésimas, sumas y restas con
// el punto en columna, productos y divisiones, fracciones, decimales periódicos y notación científica. Todas las cantidades
// se calculan con enteros (un número es «k con d decimales») para que no aparezcan errores de coma flotante. Ninguna escena
// dice el resultado mientras se responde; al comprobar ejecuta lo que eligió el estudiante.
{
  const R = Math.round;
  // '3.75' → [375, 2]
  const lee = s => { const [e, f = ''] = String(s).split('.'); return [Number(e + f), f.length]; };
  // El entero k con d decimales: fmt(375, 2) = '3.75'; corto quita los ceros que sobran al final.
  const fmt = (k, d) => {
    const s = String(Math.abs(R(k))).padStart(d + 1, '0'), n = R(k) < 0 ? '−' : '';
    return d ? `${n}${s.slice(0, -d)}.${s.slice(-d)}` : n + s;
  };
  const corto = (k, d) => (d ? fmt(k, d).replace(/0+$/, '').replace(/\.$/, '') : fmt(k, 0));
  const de = (s, d) => { const [k, n] = lee(s); return k * 10 ** (d - n); };   // el número s en unidades de 10^-d
  const M = n => String(n).replace('-', '−');
  const SUP = n => [...String(n)].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  const idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const fig = (n, d) => { XG.figura(n, d); ariGuia(n, 'figura'); };
  const rot = (n, d) => { XG.rotula(n, d); ariGuia(n, 'rotula'); };
  const tir = (n, d) => { XG.tiros(n, d); ariGuia(n, 'tiros'); };
  const mar = (n, d) => { XG.marca(n, d); ariGuia(n, 'marca'); };
  const curva = (x1, x2, y, h, cls) => `<path class="xl ${cls}" d="M${XPK.n(x1)} ${y} Q${XPK.n((x1 + x2) / 2)} ${XPK.n(y - h)} ${XPK.n(x2)} ${y}"/>`;

  // =============================================================================== 1 · décimas, centésimas y milésimas
  // Cuadrado de 100: columnas completas (décimas) y cuadritos sueltos (centésimas).  params { n: centésimas }  v { d, c }
  fig('de-cuadrado-cien', {
    ini: () => ({ d: 0, c: 0 }),
    manijas: () => [{ k: 'd', min: 0, max: 9, paso: 1, et: 'columnas completas' }, { k: 'c', min: 0, max: 9, paso: 1, et: 'cuadritos sueltos' }],
    ok: (v, p) => 10 * v.d + v.c === p.n, sol: p => ({ d: Math.floor(p.n / 10), c: p.n % 10 }),
    texto: p => `${fmt(p.n, 2)}: ${Math.floor(p.n / 10)} columnas y ${p.n % 10} cuadritos sueltos`,
    alto: () => 262, ms: 1200, pie: 'Mueve las dos perillas. El cuadrado completo vale 1.',
    dib(v, K, p, f) {
      const d = R(v.d), c = R(v.c), x0 = 22, y0 = 8, u = 15;
      let h = '';
      for (let i = 0; i < 100; i++) {
        const col = Math.floor(i / 10), fila = i % 10, on = col < d, su = col === d && fila >= 10 - c;
        h += K.r(x0 + col * u + 0.7, y0 + fila * u + 0.7, u - 1.4, u - 1.4, on ? 'fa' : su ? 'fg' : 'fc', 2);
      }
      h += K.t(262, 34, `pinta ${fmt(p.n, 2)}`, 'b');
      h += K.t(262, 70, `${d} ${d === 1 ? 'columna' : 'columnas'}`, 's ta') + K.t(262, 92, `${c} ${c === 1 ? 'cuadrito' : 'cuadritos'}`, 's tg');
      return h + K.f(f, K.t(262, 128, `${fmt(10 * d, 2)} + ${fmt(c, 2)}`, 's') + K.t(262, 152, `= ${fmt(10 * d + c, 2)}`, `b ${10 * d + c === p.n ? 'to' : 'tg'}`));
    },
    lee: v => `$\\tfrac{${R(v.d)}}{10} + \\tfrac{${R(v.c)}}{100} = ${fmt(10 * R(v.d) + R(v.c), 2)}$`,
    aviso: (v, p) => (10 * v.c + v.d === p.n ? 'Cambiaste los papeles: la primera cifra después del punto son columnas y la segunda, cuadritos.'
      : 10 * v.d + v.c > p.n ? 'Pintaste de más. Una columna vale una décima y un cuadrito, una centésima.' : 'Todavía falta pintar. Una columna vale una décima y un cuadrito, una centésima.'),
    bien: (v, p) => `${v.d} décimas y ${v.c} centésimas son ${p.n} cuadritos de 100.`,
  });

  // Tabla de posiciones: se arma el número que dice el enunciado.  params { n: '4.075', extra: [cifras de sobra] }
  const COL = [['unidades', 44], ['décimas', 128], ['centésimas', 208], ['milésimas', 288]];
  const cif = p => { const [e, d = ''] = String(p.n).split('.'); return [e, ...(d + '000').slice(0, 3)]; };
  rot('de-tabla-posicion', {
    slots: () => COL.map(([, x]) => ({ x, y: 76, w: 62, h: 42 })), fichas: p => [...cif(p), ...p.extra], metas: cif,
    texto: p => `${p.n}: ${cif(p).map((c, i) => `${c} en ${COL[i][0]}`).join(', ')}`, alto: () => 114,
    fondo: K => COL.map(([t, x]) => K.t(x, 36, t, 's ta')).join('') + K.c(86, 90, 4, 'fk') + K.l(12, 46, 328, 46, 'lm') + K.t(86, 36, 'punto', 's tm'),
    aviso(q, p) {
      const m = cif(p), i = m.findIndex((x, k) => q[k][0] !== x);
      return i === 0 ? 'A la izquierda del punto van las unidades enteras: mira cuántas dice la frase.'
        : `Revisa las ${COL[i][0]}. Las milésimas llenan tres casillas después del punto: pon un 0 donde no haya nada.`;
    },
    bien: p => `Así se escribe ${p.n}: cada cifra vale según su casilla.`,
  });

  // Se tocan los números que cumplen frente a uno de referencia.  params { ref: '0.6', op: 'mayor' | 'menor' | 'igual', nums }
  const mil = s => de(s, 3);
  const cumple = (p, i) => (p.op === 'mayor' ? mil(p.nums[i]) > mil(p.ref) : p.op === 'menor' ? mil(p.nums[i]) < mil(p.ref) : mil(p.nums[i]) === mil(p.ref));
  const sitio2 = (i, y0) => ({ x: 88 + (i % 2) * 164, y: y0 + Math.floor(i / 2) * 54, w: 150, h: 44 });
  mar('de-compara-decimales', {
    sitios: p => p.nums.map((_, i) => sitio2(i, 76)),
    cara: (K, p, i) => { const s = sitio2(i, 76); return K.t(s.x, s.y + 6, p.nums[i], 'b'); },
    fondo: (K, p) => K.t(170, 20, `compara con ${p.ref}`, 'b ta') + K.l(20, 36, 320, 36, 'lm') + K.l(20, 30, 20, 42, 'lm') + K.l(320, 30, 320, 42, 'lm') + K.c(20 + mil(p.ref) * 0.3, 36, 6, 'fG') + K.t(20, 24, '0', 's tm') + K.t(320, 24, '1', 's tm'),
    alto: p => 44 + Math.ceil(p.nums.length / 2) * 54 + 6,
    sol: p => idx(p.nums.length, i => cumple(p, i)),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && !cumple(p, k));
      if (i >= 0) return `En milésimas, ${p.nums[i]} son ${mil(p.nums[i])} y ${p.ref} son ${mil(p.ref)}: no cumple.`;
      return 'Falta alguno. Completa con ceros hasta que todos tengan tres cifras después del punto.';
    },
    bien: p => `Se comparan igualando las cifras: ${p.ref} son ${mil(p.ref)} milésimas.`,
    texto: p => p.nums.filter((_, i) => cumple(p, i)).join(', '), pie: 'Toca todos los que cumplen.',
  });

  // Lupa sobre la recta: un tramo partido en diez.  params { a, n, dec }  (enteros con dec decimales; n entre a y a + 10)
  const ZX = k => 30 + k * 28;
  fig('de-zoom-recta', {
    ini: () => ({ k: 0 }),
    manijas: () => [{ k: 'k', min: 0, max: 10, paso: 1, en: v => [ZX(v.k), 148], de: x => (x - 30) / 28 }],
    ok: (v, p) => v.k === p.n - p.a, sol: p => ({ k: p.n - p.a }),
    texto: p => `${fmt(p.n, p.dec)} está ${p.n - p.a} pasos de ${fmt(1, p.dec)} después de ${fmt(p.a, p.dec)}`,
    alto: () => 200, ms: 1200, pie: 'Arrastra el punto por la recta de abajo.',
    dib(v, K, p, f) {
      const a0 = Math.floor(p.a / 100) * 100, T = u => 60 + (u - a0) * 2.2;
      let h = K.t(170, 18, `busca ${fmt(p.n, p.dec)}`, 'b ta') + K.l(60, 52, 280, 52, 'lm') + K.l(60, 46, 60, 58, 'lm') + K.l(280, 46, 280, 58, 'lm');
      h += K.t(52, 56, fmt(a0, p.dec), 's tm', 'end') + K.t(288, 56, fmt(a0 + 100, p.dec), 's tm', 'start');
      h += K.r(T(p.a), 46, 22, 12, 'fa', 2) + K.l(T(p.a), 60, 30, 112, 'lm d') + K.l(T(p.a + 10), 60, 310, 112, 'lm d');
      h += K.l(30, 148, 310, 148, 'gr');
      for (let k = 0; k <= 10; k++) h += K.l(ZX(k), k % 10 ? 141 : 136, ZX(k), k % 10 ? 155 : 160, k % 10 ? 'lm' : 'la');
      h += K.t(30, 180, fmt(p.a, p.dec), 's ta') + K.t(310, 180, fmt(p.a + 10, p.dec), 's ta');
      if (f > 0) {
        const k = R(v.k);
        for (let j = 0; j < Math.floor(k * f + 1e-6); j++) h += curva(ZX(j), ZX(j + 1), 136, 16, 'la');
        if (f >= 1) h += K.t(Math.max(40, Math.min(300, ZX(k))), 108, fmt(p.a + k, p.dec), `b ${p.a + k === p.n ? 'to' : 'tg'}`);
      }
      return h;
    },
    lee: (v, p) => `$\\text{${R(v.k)} pasos de ${fmt(1, p.dec)}: } ${fmt(p.a + R(v.k), p.dec)}$`,
    aviso: (v, p) => `Cada rayita vale ${fmt(1, p.dec)}. ${p.a + v.k > p.n ? 'Quedaste más allá' : 'Todavía no llegas'}: cuenta desde ${fmt(p.a, p.dec)}.`,
    bien: (v, p) => `Desde ${fmt(p.a, p.dec)} se cuentan ${p.n - p.a} rayitas hasta ${fmt(p.n, p.dec)}.`,
  });

  // Redondear: se lleva el punto a la marca más cercana.  params { n, dec, a, paso (potencia de 10), a2: 'a las décimas' }
  const largo = p => R(Math.log10(p.paso));
  const marca = (p, k) => fmt((p.a + k * p.paso) / p.paso, p.dec - largo(p));
  const cerca = p => Math.floor((p.n - p.a) / p.paso + 0.5);
  fig('de-redondea-marca', {
    ini: () => ({ k: 0 }),
    manijas: () => [{ k: 'k', min: 0, max: 10, paso: 1, en: v => [ZX(v.k), 112], de: x => (x - 30) / 28 }],
    ok: (v, p) => v.k === cerca(p), sol: p => ({ k: cerca(p) }),
    texto: p => `${fmt(p.n, p.dec)} ${p.a2} es ${marca(p, cerca(p))}`,
    alto: () => 176, ms: 1400, pie: 'Arrastra el punto hasta la marca elegida.',
    dib(v, K, p, f) {
      let h = K.t(170, 24, `redondea ${fmt(p.n, p.dec)} ${p.a2}`, 'b ta') + K.l(30, 112, 310, 112, 'gr');
      for (let k = 0; k <= 10; k++) h += K.l(ZX(k), 104, ZX(k), 120, 'lm') + K.t(ZX(k), 142, marca(p, k), `s ${k === R(v.k) ? 'ta' : 'tm'}`);
      if (f > 0) {
        const x = ZX((p.n - p.a) / p.paso), k = R(v.k);
        h += K.f(f * 2, K.l(x, 64, x, 112, 'lg gr') + K.c(x, 62, 5, 'fG') + K.t(Math.max(40, Math.min(300, x)), 50, fmt(p.n, p.dec), 's tg'));
        if (f > 0.5) h += K.l(x, 90, x + (ZX(k) - x) * Math.min(1, (f - 0.5) * 2), 90, `${k === cerca(p) ? 'lo' : 'lf'} gr`);
        if (f >= 1) h += K.t(170, 166, `queda ${marca(p, k)}`, `b ${k === cerca(p) ? 'to' : 'tg'}`);
      }
      return h;
    },
    lee: (v, p) => `$${fmt(p.n, p.dec)} \\approx ${marca(p, R(v.k))}$`,
    aviso: (v, p) => `Esa marca no es la más cercana. Mira entre cuáles dos queda ${fmt(p.n, p.dec)} y cuál tiene más cerca.`,
    bien: (v, p) => `${marca(p, cerca(p))} es la marca más cercana a ${fmt(p.n, p.dec)}.`,
  });

  // En movimiento: dardos a una recta.  params { tiros: [{ q, lo, dec, m }] }  (cada marca vale una unidad de dec decimales)
  const RT = v => 30 + v * 14;
  const rectaTiro = (K, v, m, f, rot) => {
    let h = K.l(30, 92, 310, 92, 'gr');
    for (let k = 0; k <= 20; k++) h += K.l(RT(k), k % 10 ? 86 : 80, RT(k), k % 10 ? 98 : 104, k % 10 ? 'lm' : 'la');
    for (const k of [0, 10, 20]) h += K.t(RT(k), 122, rot(k), 's ta');
    if (f >= 1) h += K.l(RT(m), 48, RT(m), 92, 'lo d');
    if (v != null) {
      const y = 30 + 56 * f, x = RT(v);
      h += K.l(x, y - 26, x, y - 8, 'lg gr') + K.p([[x - 7, y - 10], [x + 7, y - 10], [x, y + 4]], f >= 1 ? (v === m ? 'fo' : 'ff') : 'fg');
      if (f >= 1) h += K.t(Math.max(40, Math.min(300, x)), 142, rot(v), `b ${v === m ? 'to' : 'tg'}`);
    }
    return h;
  };
  tir('de-dardo-recta', {
    perilla: t => ({ et: 'Lugar en la recta', min: 0, max: 20, cara: () => '', lee: v => fmt(t.lo + v, t.dec) }), meta: t => t.m, alto: 152, ms: 1300,
    dib: (t, v, K, p, f) => rectaTiro(K, v, t.m, f, k => fmt(t.lo + k, t.dec)),
    falla: (t, v) => (v > t.m ? 'El dardo quedó a la derecha: ese número es mayor que el pedido.' : 'El dardo quedó a la izquierda: ese número es menor que el pedido.'),
    cuenta: t => `$${fmt(t.lo + t.m, t.dec)}$`, pie: 'Estira hasta el lugar del número y suelta.',
  });

  // ===================================================================================== 2 · sumar y restar decimales
  const opera = (a, op, b) => (op === '+' ? a + b : a - b);
  // Poner el segundo número debajo del primero.  params { a, b, op }  v { k }  columnas que se corre el punto de abajo
  const dd = s => lee(s)[1];
  fig('de-alinea-puntos', {
    ini: p => ({ k: dd(p.a) - dd(p.b) }),
    manijas: () => [{ k: 'k', min: -2, max: 2, paso: 1, et: '← corre el número de abajo →' }],
    ok: v => v.k === 0, sol: () => ({ k: 0 }),
    texto: p => { const d = Math.max(dd(p.a), dd(p.b)); return `punto debajo de punto: $${p.a} ${p.op === '+' ? '+' : '-'} ${p.b} = ${fmt(opera(de(p.a, d), p.op, de(p.b, d)), d)}$`; },
    alto: () => 220, ms: 1200, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const k = R(v.k), d = Math.max(dd(p.a), dd(p.b));
      const fila = (s, y, corre, cls) => {
        const punto = s.indexOf('.');
        return [...s].map((c, i) => {
          const x = 170 + (i - punto + corre) * 30;
          return c === '.' ? K.c(x, y - 3, 4, 'fk') : K.r(x - 13, y - 25, 26, 34, cls, 6) + K.t(x, y, c, 'b');
        }).join('');
      };
      let h = fila(String(p.a), 40, 0, 'fa') + fila(String(p.b), 86, k, 'fg') + K.t(18, 86, p.op, 'B') + K.l(14, 104, 326, 104, 'gr');
      h += K.f(f, K.l(170, 10, 170, 146, `${k ? 'lf' : 'lo'} d`));
      if (f >= 1) {
        if (k) h += K.t(170, 140, 'los puntos no quedan en columna', 's tf');
        else {
          const r = fmt(opera(de(p.a, d), p.op, de(p.b, d)), d);
          h += fila(r, 136, 0, 'fo');
          for (const [s, y] of [[String(p.a), 40], [String(p.b), 86]]) for (let j = dd(s) + 1; j <= d; j++) h += K.t(170 + j * 30, y, '0', 'b tm');
        }
      }
      return h;
    },
    lee: (v, p) => { const d = Math.max(dd(p.a), dd(p.b)); return R(v.k) ? '$\\text{puntos en distinta columna}$' : `$${p.a} ${p.op === '+' ? '+' : '-'} ${p.b} = ${fmt(opera(de(p.a, d), p.op, de(p.b, d)), d)}$`; },
    aviso: (v, p) => (v.k === dd(p.a) - dd(p.b) ? 'Emparejaste las últimas cifras: así juntas décimas con centésimas. Manda el punto.'
      : 'El punto de abajo debe quedar justo debajo del punto de arriba.'),
    bien: () => 'Punto bajo punto: décimas con décimas y centésimas con centésimas.',
  });

  // Completar el cero y el resultado.  params { a, b, op, extra }  (uno con 1 decimal y el otro con 2; resultado menor que 10)
  const res2 = p => opera(de(p.a, 2), p.op, de(p.b, 2));
  const metasC = p => ['0', ...fmt(res2(p), 2).replace('.', '')];
  const CC = [130, 204, 252];   // unidades, décimas, centésimas
  rot('de-columnas-cero', {
    slots: p => [{ x: CC[2], y: dd(p.a) < 2 ? 34 : 82, w: 40, h: 36 }, ...CC.map(x => ({ x, y: 148, w: 40, h: 38 }))],
    fichas: p => [...metasC(p), ...p.extra], metas: metasC,
    texto: p => `$${p.a} ${p.op === '+' ? '+' : '-'} ${p.b} = ${fmt(res2(p), 2)}$`, alto: () => 172,
    fondo(K, p) {
      const fila = (s, y) => { const t = fmt(de(s, dd(s)), dd(s)).replace('.', ''); return [...t].map((c, i) => K.t(CC[i], y + 6, c, 'b')).join('') + K.c(167, y + 8, 3.6, 'fk'); };
      return fila(p.a, 34) + fila(p.b, 82) + K.t(70, 90, p.op, 'B ta') + K.l(54, 112, 290, 112, 'gr') + K.c(167, 156, 3.6, 'fk');
    },
    aviso(q, p) {
      const m = metasC(p), i = m.findIndex((x, k) => q[k][0] !== x);
      return i === 0 ? 'La casilla vacía no tiene centésimas: escribe la cifra que no cambia el número.'
        : `Revisa las ${['unidades', 'décimas', 'centésimas'][i - 1]}: empieza por la derecha y no olvides lo que ${p.op === '+' ? 'llevas' : 'prestas'}.`;
    },
    bien: p => `${p.a} ${p.op} ${p.b} = ${fmt(res2(p), 2)}, columna por columna.`,
  });

  // Dos tipos de bolsas sobre la balanza.  params { pa, pb (centésimas de kilo), meta, max }  v { a, b }
  const peso = (v, p) => R(v.a) * p.pa + R(v.b) * p.pb;
  fig('de-balanza-bolsas', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: p => [{ k: 'a', min: 0, max: p.max, paso: 1, et: `bolsas de ${corto(p.pa, 2)} kg` }, { k: 'b', min: 0, max: p.max, paso: 1, et: `bolsas de ${corto(p.pb, 2)} kg` }],
    ok: (v, p) => peso(v, p) === p.meta,
    sol(p) { for (let a = 0; a <= p.max; a++) for (let b = 0; b <= p.max; b++) if (a * p.pa + b * p.pb === p.meta) return { a, b }; return null; },
    texto(p) { const s = this.sol(p); return `${s.a} de ${corto(p.pa, 2)} y ${s.b} de ${corto(p.pb, 2)}: ${corto(p.meta, 2)} kg`; },
    alto: () => 262, ms: 1500, pie: 'Mueve las dos perillas. La balanza marca al comprobar.',
    dib(v, K, p, f) {
      let h = K.t(20, 20, `de ${corto(p.pa, 2)} kg`, 's ta', 'start') + K.t(20, 74, `de ${corto(p.pb, 2)} kg`, 's tg', 'start');
      for (let i = 0; i < R(v.a); i++) h += K.p([[24 + i * 38, 56], [54 + i * 38, 56], [48 + i * 38, 30], [30 + i * 38, 30]], 'fa');
      for (let i = 0; i < R(v.b); i++) h += K.p([[22 + i * 38, 112], [56 + i * 38, 112], [49 + i * 38, 82], [29 + i * 38, 82]], 'fg');
      const t = R(peso(v, p) * Math.min(1, f));
      h += K.l(14, 118, 266, 118, 'gr') + K.r(90, 128, 160, 34, 'fc', 8) + K.t(170, 150, f > 0 ? `${corto(t, 2)} kg` : '? kg', `b ${f >= 1 ? (peso(v, p) === p.meta ? 'to' : 'tg') : 'tm'}`);
      return h + K.t(300, 40, 'meta', 's tm') + K.t(300, 62, `${corto(p.meta, 2)} kg`, 'ta');
    },
    lee: (v, p) => `$${R(v.a)} \\times ${corto(p.pa, 2)} + ${R(v.b)} \\times ${corto(p.pb, 2)} = ${corto(peso(v, p), 2)}$`,
    aviso: (v, p) => (peso(v, p) > p.meta ? `Pesa ${corto(peso(v, p), 2)} kg: se pasa de la meta. Cambia alguna cantidad de bolsas.` : `Pesa ${corto(peso(v, p), 2)} kg: no llega a la meta. Cambia alguna cantidad de bolsas.`),
    bien: (v, p) => `Justo ${corto(p.meta, 2)} kilos sobre la balanza.`,
  });

  // Lo que falta para llenar la jarra.  params { hay, meta, max (centésimas de litro), paso }  v { x }
  fig('de-jarra-falta', {
    ini: () => ({ x: 0 }),
    manijas: p => [{ k: 'x', min: 0, max: p.max - p.hay, paso: p.paso, et: 'centésimas de litro que echas' }],
    ok: (v, p) => v.x === p.meta - p.hay, sol: p => ({ x: p.meta - p.hay }),
    texto: p => `$${corto(p.meta, 2)} - ${corto(p.hay, 2)} = ${corto(p.meta - p.hay, 2)}$ L`,
    alto: () => 232, ms: 1500, pie: 'Elige cuánto echar. 100 centésimas de litro son 1 litro.',
    dib(v, K, p, f) {
      const Y = c => 166 - Math.min(p.max, c) / p.max * 148, x = R(v.x);
      let h = K.r(92, 14, 84, 152, 'fc', 8) + K.r(94, Y(p.hay), 80, 166 - Y(p.hay), 'fa', 3);
      for (let c = 0; c <= p.max; c += 50) h += K.l(92, Y(c), 104, Y(c), 'lm') + K.t(84, Y(c) + 4, `${corto(c, 2)} L`, 's tm', 'end');
      h += K.l(84, Y(p.meta), 188, Y(p.meta), 'lg d gr') + K.t(194, Y(p.meta) + 4, `llegar a ${corto(p.meta, 2)} L`, 's tg', 'start');
      h += K.t(194, Y(p.hay) + 4, `hay ${corto(p.hay, 2)} L`, 's ta', 'start') + K.t(260, 190, `echas ${corto(x, 2)} L`, 'b');
      if (f > 0) { const top = Y(p.hay + x * Math.min(1, f)); h += K.r(94, top, 80, Y(p.hay) - top, p.hay + x === p.meta && f >= 1 ? 'fo' : 'fg', 2); }
      return h;
    },
    lee: (v, p) => `$${corto(p.hay, 2)} + ${corto(R(v.x), 2)} = ${corto(p.hay + R(v.x), 2)}$`,
    aviso: (v, p) => (v.x === p.meta ? 'Eso es todo lo que debe quedar: ya había una parte en la jarra.' : p.hay + v.x > p.meta ? 'Se pasa de la raya: lo que falta es la diferencia entre la meta y lo que hay.' : 'No llega a la raya: lo que falta es la diferencia entre la meta y lo que hay.'),
    bien: (v, p) => `Faltaban ${corto(p.meta - p.hay, 2)} litros para llegar a ${corto(p.meta, 2)}.`,
  });

  // La vuelta contando hacia arriba.  params { precio (décimas de mil), billete (miles) }  v { a, b }
  const vsol = p => ({ a: (10 - p.precio % 10) % 10, b: p.billete - Math.ceil(p.precio / 10) });
  fig('de-vuelta-saltos', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: () => [{ k: 'a', min: 0, max: 9, paso: 1, et: 'salto corto (centenas)' }, { k: 'b', min: 0, max: 10, paso: 1, et: 'salto largo (miles)' }],
    ok: (v, p) => v.a === vsol(p).a && v.b === vsol(p).b, sol: vsol,
    texto: p => { const s = vsol(p); return `$${fmt(s.a, 1)} + ${s.b} = ${fmt(10 * s.b + s.a, 1)}$ mil de vuelta`; },
    alto: () => 240, ms: 1700, pie: 'Fija los dos saltos. Se ven al comprobar.',
    dib(v, K, p, f) {
      const lo = Math.floor(p.precio / 10) * 10, hi = p.billete * 10, X = t => Math.min(334, 26 + (t - lo) / (hi - lo) * 288), a = R(v.a), b = R(v.b), y = 112;
      let h = K.t(20, 22, `precio ${fmt(p.precio, 1)} mil`, 's ta', 'start') + K.t(320, 22, `pagas ${p.billete} mil`, 's tg', 'end');
      h += K.t(90, 48, `salto 1: ${fmt(a, 1)}`, 'ta') + K.t(250, 48, `salto 2: ${b}`, 'tg') + K.l(14, y, 328, y, 'gr');
      for (let t = lo; t <= hi; t += 10) h += K.l(X(t), y - 6, X(t), y + 6, 'lm') + K.t(X(t), y + 24, t / 10, 's tm');
      h += K.c(X(p.precio), y, 6, 'fA') + K.c(X(hi), y, 6, 'fG');
      if (f > 0) {
        const k1 = Math.min(1, f * 2), k2 = Math.max(0, f * 2 - 1), m = p.precio + a;
        if (a) h += curva(X(p.precio), X(p.precio + a * k1), y - 4, 34, 'la gr');
        if (b && k2 > 0) h += curva(X(m), X(m + 10 * b * k2), y - 4, 56, 'lg gr');
        if (f >= 1) h += K.c(X(m + 10 * b), y, 5, this.ok(v, p) ? 'fo' : 'fF') + K.t(170, 74, `vuelta ${fmt(10 * b + a, 1)} mil`, `b ${this.ok(v, p) ? 'to' : 'tg'}`);
      }
      return h;
    },
    lee: (v, p) => `$${fmt(p.precio, 1)} + ${fmt(R(v.a), 1)} + ${R(v.b)} = ${fmt(p.precio + R(v.a) + 10 * R(v.b), 1)}$`,
    aviso(v, p) {
      const s = vsol(p);
      if (v.a !== s.a) return `El primer salto va de ${fmt(p.precio, 1)} hasta el número entero que sigue.`;
      return v.b > s.b ? `Te pasaste: el segundo salto termina en el billete de ${p.billete}.` : `Falta recorrido: el segundo salto termina en el billete de ${p.billete}.`;
    },
    bien: (v, p) => `La vuelta son los dos saltos juntos: ${fmt(p.billete * 10 - p.precio, 1)} mil.`,
  });

  // Compras que alcanzan con la plata que hay.  params { tope (miles), casos: [[precios como texto]] }
  const total = c => c.reduce((s, x) => s + de(x, 2), 0);
  mar('de-alcanza-plata', {
    sitios: p => p.casos.map((_, i) => ({ x: 170, y: 54 + i * 44, w: 320, h: 38 })),
    cara: (K, p, i) => K.t(170, 59 + i * 44, p.casos[i].join('  +  '), 'b'),
    fondo: (K, p) => K.t(170, 20, `tienes ${p.tope} mil`, 'b ta'), alto: p => 34 + p.casos.length * 44 + 6,
    sol: p => idx(p.casos.length, i => total(p.casos[i]) <= p.tope * 100),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && total(p.casos[k]) > p.tope * 100);
      if (i >= 0) return `${p.casos[i].join(' + ')} da ${corto(total(p.casos[i]), 2)}: pasa de ${p.tope}.`;
      return 'Falta una compra que sí alcanza: suma punto bajo punto, sin adivinar.';
    },
    bien: p => `Las marcadas suman ${p.tope} o menos.`,
    texto: p => p.casos.filter(c => total(c) <= p.tope * 100).map(c => `${c.join(' + ')} = ${corto(total(c), 2)}`).join('; '), pie: 'Toca las compras que alcanzan.',
  });

  // El tiquete de la tienda.  params { items: [[nombre, precio]], paga, extra }
  const suma = p => total(p.items.map(i => i[1]));
  const metasT = p => [corto(suma(p), 2), corto(p.paga * 100 - suma(p), 2)];
  rot('de-tiquete-tienda', {
    slots: () => [{ x: 266, y: 132, w: 76, h: 36 }, { x: 266, y: 206, w: 76, h: 36 }], fichas: p => [...metasT(p), ...p.extra], metas: metasT,
    texto: p => `total ${metasT(p)[0]} mil y vuelta ${metasT(p)[1]} mil`, alto: () => 234,
    fondo: (K, p) => K.r(20, 6, 300, 222, 'fc', 8) + p.items.map(([n, x], i) => K.t(40, 32 + i * 28, n, '', 'start') + K.t(292, 32 + i * 28, x, 'ta', 'end')).join('')
      + K.l(36, 104, 304, 104, 'lm d') + K.t(40, 137, 'Total', 'b', 'start') + K.t(40, 174, 'Pagas con', '', 'start') + K.t(292, 174, p.paga, 'tg', 'end') + K.t(40, 211, 'Vuelta', 'b', 'start'),
    aviso: (q, p) => (q[0][0] !== metasT(p)[0] ? 'Revisa el total: pon los precios punto debajo de punto y suma de derecha a izquierda.' : 'El total está bien. La vuelta es lo que pagas menos el total.'),
    bien: p => `Total ${metasT(p)[0]} y de ${p.paga} te devuelven ${metasT(p)[1]} mil.`,
  });

  // En movimiento: la jarra se llena hasta el resultado.  params { tiros: [{ q, c, r (centésimas de litro, de 5 en 5) }] }
  tir('de-sirve-jarra', {
    perilla: () => ({ et: 'Litros que sirves', min: 0, max: 40, cara: () => '', lee: v => `${corto(v * 5, 2)} L` }), meta: t => t.r / 5, alto: 152, ms: 1500,
    dib(t, v, K, p, f) {
      const Y = c => 140 - c / 200 * 124, q = v == null ? 0 : v * 5 * f, ok = v != null && v * 5 === t.r;
      let h = K.r(128, 10, 84, 130, 'fc', 8) + (q > 0 ? K.r(130, Y(q), 80, 140 - Y(q), f >= 1 ? (ok ? 'fo' : 'ff') : 'fa', 3) : '');
      for (let c = 0; c <= 200; c += 50) h += K.l(128, Y(c), 142, Y(c), 'lm') + K.t(120, Y(c) + 4, `${corto(c, 2)} L`, 's tm', 'end');
      if (f >= 1) h += K.l(124, Y(t.r), 222, Y(t.r), `${ok ? 'lo' : 'lg'} d gr`) + K.t(228, Y(t.r) + 4, 'aquí', 's tm', 'start');
      return h + (v == null ? '' : K.t(290, 40, `${corto(v * 5, 2)} L`, 'b'));
    },
    falla: (t, v) => (v * 5 > t.r ? 'Serviste de más. Haz la cuenta con los puntos en columna.' : 'Te quedaste corto. Haz la cuenta con los puntos en columna.'),
    cuenta: t => `$${t.c} = ${corto(t.r, 2)}$`, pie: 'Estira hasta los litros justos y suelta.',
  });

  // ================================================================================ 3 · multiplicar y dividir decimales
  const valor = ([a, op, b]) => (op === '×' ? lee(a)[0] * lee(b)[0] / 10 ** (lee(a)[1] + lee(b)[1]) : de(a, 3) / de(b, 3));
  const num = x => String(R(x * 1e6) / 1e6);
  const igualA = (p, i) => Math.abs(valor(p.casos[i]) - Number(p.meta)) < 1e-9;
  mar('de-cuentas-iguales', {
    sitios: p => p.casos.map((_, i) => sitio2(i, 62)),
    cara: (K, p, i) => { const s = sitio2(i, 62); return K.t(s.x, s.y + 6, p.casos[i].join(' '), 'b'); },
    fondo: (K, p) => K.t(170, 22, `¿cuáles dan ${p.meta}?`, 'b ta'), alto: p => 30 + Math.ceil(p.casos.length / 2) * 54 + 6,
    sol: p => idx(p.casos.length, i => igualA(p, i)),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && !igualA(p, k));
      if (i >= 0) return `${p.casos[i].join(' ')} da ${num(valor(p.casos[i]))}, no ${p.meta}.`;
      return 'Falta alguna. Mira hacia dónde corre el punto en cada cuenta y cuántos lugares.';
    },
    bien: p => `Todas esas dan ${p.meta}: el punto termina en el mismo lugar.`,
    texto: p => p.casos.filter((_, i) => igualA(p, i)).map(c => c.join(' ')).join(', '), pie: 'Toca todas las que dan ese número.',
  });

  // Área de un rectángulo dentro del cuadrado de lado 1.  params { w (décimas), area (centésimas) }  v { h }
  fig('de-area-decimal', {
    ini: () => ({ h: 0 }),
    manijas: () => [{ k: 'h', min: 0, max: 10, paso: 1, et: 'alto (en décimas)' }],
    ok: (v, p) => v.h * p.w === p.area, sol: p => ({ h: p.area / p.w }),
    texto: p => `$${fmt(p.w, 1)} \\times ${fmt(p.area / p.w, 1)} = ${corto(p.area, 2)}$: alto ${fmt(p.area / p.w, 1)}`,
    alto: () => 238, ms: 1400, pie: 'Sube el rectángulo. El cuadrado completo mide 1 por 1.',
    dib(v, K, p, f) {
      const h0 = R(v.h), x0 = 110, y0 = 10, u = 15, Y = n => y0 + (10 - n) * u;
      let h = K.r(x0, y0, 150, 150, 'fc', 2) + (h0 ? K.r(x0, Y(h0), p.w * u, h0 * u, 'fa', 2) : '');
      for (let i = 1; i < 10; i++) h += K.l(x0 + i * u, y0, x0 + i * u, y0 + 150, 'ls') + K.l(x0, y0 + i * u, x0 + 150, y0 + i * u, 'ls');
      const pintar = R(p.w * h0 * Math.min(1, f));
      for (let i = 0; i < (f > 0 ? pintar : 0); i++) h += K.r(x0 + (i % p.w) * u + 2, Y(Math.floor(i / p.w) + 1) + 2, u - 4, u - 4, h0 * p.w === p.area ? 'fo' : 'fg', 2);
      h += K.l(x0, 166, x0 + p.w * u, 166, 'la gr') + K.t(x0 + p.w * u / 2, 184, `ancho ${fmt(p.w, 1)}`, 's ta');
      h += K.t(54, Y(h0 / 2) + 4, `alto ${fmt(h0, 1)}`, 's tg') + K.t(300, 40, 'área', 's tm') + K.t(300, 62, corto(p.area, 2), 'b ta');
      return h + (f >= 1 ? K.t(300, 100, `da ${corto(p.w * h0, 2)}`, `s ${h0 * p.w === p.area ? 'to' : 'tg'}`) : '');
    },
    lee: (v, p) => `$${fmt(p.w, 1)} \\times ${fmt(R(v.h), 1)} = ${corto(p.w * R(v.h), 2)}$`,
    aviso: (v, p) => (v.h * p.w > p.area ? 'El área quedó grande. Cada cuadrito es una centésima: cuenta filas por columnas.' : 'El área quedó pequeña. Cada cuadrito es una centésima: cuenta filas por columnas.'),
    bien: (v, p) => `${p.w} columnas por ${v.h} filas son ${p.area} centésimas.`,
  });

  // Dónde va el punto del producto.  params { a, b }  v { k }  cifras después del punto
  const prod = p => lee(p.a)[0] * lee(p.b)[0], decs = p => lee(p.a)[1] + lee(p.b)[1];
  fig('de-punto-producto', {
    ini: () => ({ k: 0 }),
    manijas: () => [{ k: 'k', min: 0, max: 5, paso: 1, et: 'cifras después del punto' }],
    ok: (v, p) => v.k === decs(p), sol: p => ({ k: decs(p) }),
    texto: p => `$${p.a} \\times ${p.b} = ${fmt(prod(p), decs(p))}$`,
    alto: () => 204, ms: 1200, pie: 'Corre el punto del resultado con la perilla.',
    dib(v, K, p, f) {
      const k = R(v.k);
      let h = K.t(170, 28, `${p.a} × ${p.b}`, 'b ta') + K.t(170, 56, `sin puntos: ${lee(p.a)[0]} × ${lee(p.b)[0]} = ${prod(p)}`, 's tm');
      h += K.r(80, 68, 180, 48, 'fc', 10) + K.t(170, 101, fmt(prod(p), k), 'B');
      return h + K.f(f, K.t(170, 142, `${lee(p.a)[1]} + ${lee(p.b)[1]} = ${decs(p)} cifras decimales`, `s ${k === decs(p) ? 'to' : 'tg'}`));
    },
    lee: (v, p) => `$${p.a} \\times ${p.b} \\;\\to\\; ${fmt(prod(p), R(v.k))}$`,
    aviso: (v, p) => (v.k < decs(p) ? 'Ese resultado es demasiado grande. Cuenta las cifras decimales de los dos factores.' : 'Ese resultado es demasiado pequeño. Cuenta las cifras decimales de los dos factores.'),
    bien: (v, p) => `Los factores tienen ${decs(p)} cifras decimales en total, y el producto también.`,
  });

  // Qué cuentas agrandan o achican.  params { base, pide: 'menos' | 'más', casos: [[op, número]] }
  const final = (p, i) => valor([p.base, p.casos[i][0], p.casos[i][1]]);
  const sirve = (p, i) => (p.pide === 'menos' ? final(p, i) < Number(p.base) : final(p, i) > Number(p.base));
  mar('de-agranda-achica', {
    sitios: p => p.casos.map((_, i) => sitio2(i, 62)),
    cara: (K, p, i) => { const s = sitio2(i, 62); return K.t(s.x, s.y + 6, `${p.base} ${p.casos[i].join(' ')}`, 'b'); },
    fondo: (K, p) => K.t(170, 22, `¿cuáles dan ${p.pide} de ${p.base}?`, 'b ta'), alto: p => 30 + Math.ceil(p.casos.length / 2) * 54 + 6,
    sol: p => idx(p.casos.length, i => sirve(p, i)),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && !sirve(p, k));
      if (i >= 0) { const [op, n] = p.casos[i]; return `${p.base} ${op} ${n} da ${num(final(p, i))}: ${op === '×' ? 'multiplicar' : 'dividir'} por ${n} no sirve aquí.`; }
      return 'Falta alguna. Compara cada número con 1 y mira si multiplica o divide.';
    },
    bien: () => 'Por menos de 1: multiplicar achica y dividir agranda.',
    texto: p => p.casos.map((c, i) => [c, i]).filter(([, i]) => sirve(p, i)).map(([c, i]) => `${p.base} ${c.join(' ')} = ${num(final(p, i))}`).join('; '), pie: 'Toca todas las que cumplen.',
  });

  // Quitar el punto del divisor.  params { a, b, extra }
  const metasD = p => {
    const [ai, ad] = lee(p.a), [bi, bd] = lee(p.b);
    const nuevo = bd >= ad ? corto(ai * 10 ** (bd - ad), 0) : corto(ai, ad - bd);
    return [nuevo, String(bi), corto(R(de(p.a, 3) * 10 / de(p.b, 3)), 1)];
  };
  rot('de-corre-los-dos', {
    slots: () => [64, 170, 276].map(x => ({ x, y: 112, w: 76, h: 40 })), fichas: p => [...metasD(p), ...p.extra], metas: metasD,
    texto: p => { const m = metasD(p); return `$${p.a} \\div ${p.b} = ${m[0]} \\div ${m[1]} = ${m[2]}$`; }, alto: () => 146,
    fondo: (K, p) => K.t(170, 30, `${p.a} ÷ ${p.b}`, 'B ta') + K.t(170, 58, 'multiplica los dos por lo mismo', 's tm') + K.t(117, 118, '÷', 'b') + K.t(223, 118, '=', 'b') + K.t(170, 80, '↓', 'tm'),
    aviso(q, p) {
      const m = metasD(p), i = m.findIndex((x, k) => q[k][0] !== x);
      return i === 0 ? `El de arriba se multiplica por lo mismo que ${p.b}, para que ${p.b} quede entero.` : i === 1 ? `Corre el punto de ${p.b} hasta que no queden decimales.` : 'Los dos números nuevos están bien: falta hacer esa división.';
    },
    bien: p => `${p.a} ÷ ${p.b} da lo mismo que ${metasD(p)[0]} ÷ ${metasD(p)[1]}.`,
  });

  // Cuántos pedazos caben.  params { total, pieza (centésimas), u: 'm', que, max }  v { n }
  fig('de-cuantas-caben', {
    ini: () => ({ n: 1 }),
    manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: p.que }],
    ok: (v, p) => v.n * p.pieza === p.total, sol: p => ({ n: p.total / p.pieza }),
    texto: p => `$${corto(p.total, 2)} \\div ${corto(p.pieza, 2)} = ${p.total / p.pieza}$ ${p.que}`,
    alto: () => 196, ms: 1800, pie: 'Elige cuántos salen. Se cortan al comprobar.',
    dib(v, K, p, f) {
      const n = R(v.n), w = 300 * p.pieza / p.total, puestos = Math.floor(n * Math.min(1, f) + 1e-6);
      let h = K.t(20, 22, `hay ${corto(p.total, 2)} ${p.u}`, 'ta', 'start') + K.r(20, 32, 300, 28, 'fa', 4);
      h += K.t(20, 86, `cada uno: ${corto(p.pieza, 2)} ${p.u}`, 's tg', 'start') + K.r(20, 94, w, 22, f > 0 ? 'fc' : 'fg', 3);
      for (let i = 0; i < puestos; i++) { const x = 20 + i * w; if (x < 332) h += K.r(x + 1, 94, Math.min(w - 2, 334 - x), 22, i * p.pieza >= p.total ? 'ff' : 'fg', 3); }
      h += f > 0 ? K.l(320, 28, 320, 122, 'lm d') : '';
      return h + K.t(320, 22, `${n} ${p.que}`, 's', 'end') + (f >= 1 ? K.t(170, 140, n === p.total / p.pieza ? 'justo' : n * p.pieza > p.total ? 'no alcanza' : 'sobra', `b ${n === p.total / p.pieza ? 'to' : 'tg'}`) : '');
    },
    lee: (v, p) => `$${R(v.n)} \\times ${corto(p.pieza, 2)} = ${corto(R(v.n) * p.pieza, 2)}$`,
    aviso: (v, p) => (v.n * p.pieza > p.total ? `Para ${v.n} se necesitan ${corto(v.n * p.pieza, 2)} ${p.u}: no alcanza.` : `Con ${v.n} se usan ${corto(v.n * p.pieza, 2)} ${p.u}: todavía sobra.`),
    bien: (v, p) => `Caben ${v.n} pedazos justos, sin sobrar nada.`,
  });

  // Repartir un líquido en jarras iguales.  params { total (décimas de litro), n, max }  v { q }
  fig('de-reparte-jarras', {
    ini: () => ({ q: 0 }),
    manijas: p => [{ k: 'q', min: 0, max: p.max, paso: 1, et: 'décimas de litro en cada una' }],
    ok: (v, p) => v.q * p.n === p.total, sol: p => ({ q: p.total / p.n }),
    texto: p => `$${fmt(p.total, 1)} \\div ${p.n} = ${fmt(p.total / p.n, 1)}$ L en cada jarra`,
    alto: () => 232, ms: 1500, pie: 'Elige cuánto lleva cada jarra.',
    dib(v, K, p, f) {
      const q = R(v.q), W = 300 / p.n;
      let h = K.t(170, 20, `reparte ${fmt(p.total, 1)} L en ${p.n} jarras`, 'ta');
      for (let i = 0; i < p.n; i++) { const x = 20 + i * W + 6, alto = q / p.max * 96; h += K.r(x, 36, W - 12, 98, 'fc', 5) + (q ? K.r(x + 1, 133 - alto, W - 14, alto, 'fa', 3) : ''); }
      h += K.t(170, 152, `${fmt(q, 1)} L cada una`, 's');
      return h + (f > 0 ? K.f(f, K.t(170, 172, `se usan ${fmt(R(q * p.n * Math.min(1, f)), 1)} L de ${fmt(p.total, 1)}`, `s ${q * p.n === p.total ? 'to' : 'tg'}`)) : '');
    },
    lee: (v, p) => `$${p.n} \\times ${fmt(R(v.q), 1)} = ${fmt(p.n * R(v.q), 1)}$`,
    aviso: (v, p) => (v.q * p.n > p.total ? 'No alcanza para llenar así todas las jarras.' : 'Sobra líquido sin repartir.'),
    bien: (v, p) => `${p.n} jarras de ${fmt(v.q, 1)} litros usan justo todo.`,
  });

  // En movimiento: el cohete vuela hasta el resultado.  params { tiros: [{ q, c, r (décimas, hasta 40) }] }
  const CX = v => 20 + v * 7.5;
  tir('de-cohete-cuenta', {
    perilla: () => ({ et: 'Hasta dónde vuela', min: 0, max: 40, cara: () => '', lee: v => corto(v, 1) }), meta: t => t.r, alto: 140, ms: 1600,
    dib(t, v, K, p, f) {
      let h = K.l(20, 100, 320, 100, 'gr');
      for (let i = 0; i <= 40; i++) h += K.l(CX(i), i % 10 ? 96 : 91, CX(i), i % 10 ? 104 : 109, i % 10 ? 'ls' : 'la');
      for (let i = 0; i <= 4; i++) h += K.t(CX(i * 10), 126, i, 's ta');
      const x = CX((v || 0) * f), y = 74 - 36 * Math.sin(Math.PI * f), ok = v === t.r;
      if (f >= 1) h += K.l(CX(t.r), 30, CX(t.r), 100, 'lo d');
      h += K.p([[x - 12, y - 8], [x + 4, y - 8], [x + 14, y], [x + 4, y + 8], [x - 12, y + 8]], f >= 1 ? (ok ? 'fo' : 'ff') : 'fa') + K.c(x - 1, y, 3, 'fk');
      return h + (f >= 1 && v != null ? K.t(Math.max(30, Math.min(310, CX(v))), 20, corto(v, 1), `b ${ok ? 'to' : 'tg'}`) : '');
    },
    falla: (t, v) => (v > t.r ? 'El cohete se pasó. Estima primero el tamaño del resultado.' : 'El cohete quedó corto. Estima primero el tamaño del resultado.'),
    cuenta: t => `$${t.c} = ${corto(t.r, 1)}$`, pie: 'Estira hasta el resultado y suelta.',
  });

  // ============================================================================ 4 · fracciones y notación científica
  // Llevar una fracción a denominador 10, 100 o 1 000.  params { n, d, den, max }  v { k }
  fig('de-amplifica-cien', {
    ini: () => ({ k: 1 }),
    manijas: p => [{ k: 'k', min: 1, max: p.max, paso: 1, et: 'multiplica arriba y abajo por' }],
    ok: (v, p) => v.k * p.d === p.den, sol: p => ({ k: p.den / p.d }),
    texto: p => { const k = p.den / p.d; return `$\\tfrac{${p.n}}{${p.d}} = \\tfrac{${p.n * k}}{${p.den}} = ${corto(p.n * k, R(Math.log10(p.den)))}$`; },
    alto: () => 204, ms: 1300, pie: 'Mueve la perilla: cada parte se vuelve a cortar.',
    dib(v, K, p, f) {
      const k = R(v.k), W = 300 / p.d, ok = k * p.d === p.den;
      let h = K.t(170, 28, `lleva ${p.n}/${p.d} a partes de ${p.den}`, 'ta') + K.r(20, 48, 300, 48, 'fc', 3) + K.r(20, 48, W * p.n, 48, 'fa', 3);
      if (p.d * k <= 120) for (let i = 1; i < p.d * k; i++) h += K.l(20 + i * W / k, 48, 20 + i * W / k, 96, 'ls');
      for (let i = 1; i < p.d; i++) h += K.l(20 + i * W, 42, 20 + i * W, 102, 'gr');
      h += K.t(170, 124, `cada parte en ${k}`, 's tm');
      return h + K.f(f, K.t(170, 148, `${p.n * k} de ${p.d * k} partes`, `b ${ok ? 'to' : 'tg'}`));
    },
    lee: (v, p) => `$\\tfrac{${p.n} \\times ${R(v.k)}}{${p.d} \\times ${R(v.k)}} = \\tfrac{${p.n * R(v.k)}}{${p.d * R(v.k)}}$`,
    aviso: (v, p) => `Quedan ${p.d * v.k} partes y se buscan ${p.den}. ¿Cuántas veces cabe ${p.d} en ${p.den}?`,
    bien: (v, p) => { const k = p.den / p.d; return `${p.n * k} de ${p.den} se escribe ${corto(p.n * k, R(Math.log10(p.den)))}.`; },
  });

  // La raya del período.  params { pre: '3', per: '18', frac: '7/22' }  v { i, l }
  const digs = p => (p.pre + p.per.repeat(8)).slice(0, 7);
  const rehace = (v, p) => { const s = digs(p), i = R(v.i) - 1; return (s.slice(0, i) + s.slice(i, i + R(v.l)).repeat(8)).slice(0, 7); };
  const PX = j => 80 + j * 33;
  fig('de-sombrero-periodo', {
    ini: () => ({ i: 4, l: 3 }),
    manijas: () => [{ k: 'i', min: 1, max: 4, paso: 1, et: 'la raya empieza en la cifra' }, { k: 'l', min: 1, max: 4, paso: 1, et: 'cifras que cubre' }],
    ok: (v, p) => v.i === p.pre.length + 1 && v.l === p.per.length, sol: p => ({ i: p.pre.length + 1, l: p.per.length }),
    texto: p => `${p.frac} = 0.${p.pre} y se repite ${p.per}`,
    alto: () => 248, ms: 1600, pie: 'Pon la raya sobre las cifras que se repiten.',
    dib(v, K, p, f) {
      const s = digs(p), i = R(v.i) - 1, l = R(v.l);
      let h = K.t(20, 20, `${p.frac} =`, 's ta', 'start') + K.t(34, 66, '0', 'B') + K.c(52, 64, 3.6, 'fk');
      for (let j = 0; j < 7; j++) h += K.r(PX(j) - 14, 40, 28, 36, j >= i && j < i + l ? 'fa' : 'fc', 6) + K.t(PX(j), 66, s[j], 'b');
      h += K.t(318, 66, '…', 'b') + K.l(PX(i) - 12, 32, PX(i + l - 1) + 12, 32, 'la gr');
      if (f > 0) {
        const r = rehace(v, p);
        h += K.t(170, 102, 'repitiendo lo que cubre tu raya:', 's tm');
        for (let j = 0; j < Math.min(7, Math.ceil(f * 7)); j++) h += K.t(PX(j), 130, r[j], `b ${r[j] === s[j] ? 'to' : 'tf'}`);
        h += K.t(34, 130, '0', 'b') + K.c(52, 128, 3, 'fk');
      }
      return h;
    },
    lee: (v, p) => (rehace(v, p) === digs(p) ? '$\\text{las cifras coinciden}$' : '$\\text{las cifras no coinciden}$'),
    aviso(v, p) {
      if (rehace(v, p) !== digs(p)) return 'Al repetir eso no salen las mismas cifras. Busca el grupo que vuelve una y otra vez.';
      return v.l > p.per.length ? 'Salen las mismas cifras, pero hay un grupo más corto que hace lo mismo.' : 'Salen las mismas cifras, pero la raya puede empezar antes.';
    },
    bien: (v, p) => `El grupo ${p.per} se repite sin fin: ese es el período.`,
  });

  // Qué fracciones dan un decimal que termina.  params { fracs: [[n, d]], pide: 'acaba' | 'repite' }
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  const termina = ([n, d]) => { let q = d / mcd(n, d); while (q % 2 === 0) q /= 2; while (q % 5 === 0) q /= 5; return q === 1; };
  // Los primeros decimales de n/d por división larga.
  const decimales = ([n, d]) => {
    let r = n % d, s = '';
    for (let i = 0; i < 3 && r; i++) { r *= 10; s += Math.floor(r / d); r %= d; }
    return `${Math.floor(n / d)}${s ? `.${s}` : ''}${r ? '…' : ''}`;
  };
  const toca = (p, i) => termina(p.fracs[i]) === (p.pide === 'acaba');
  const G3 = i => ({ x: 62 + (i % 3) * 108, y: 62 + Math.floor(i / 3) * 60, w: 96, h: 48 });
  mar('de-acaba-repite', {
    sitios: p => p.fracs.map((_, i) => G3(i)),
    cara: (K, p, i) => K.t(G3(i).x, G3(i).y + 7, p.fracs[i].join('/'), 'b'),
    fondo: (K, p) => K.t(170, 20, p.pide === 'acaba' ? '¿cuáles terminan?' : '¿cuáles se repiten sin fin?', 'b ta'), alto: p => 28 + Math.ceil(p.fracs.length / 3) * 60 + 6,
    sol: p => idx(p.fracs.length, i => toca(p, i)),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && !toca(p, k));
      if (i >= 0) return `${p.fracs[i].join('/')} es ${decimales(p.fracs[i])}: ${termina(p.fracs[i]) ? 'termina' : 'no termina'}.`;
      return 'Falta alguna. Divide arriba entre abajo y mira si en algún momento no sobra nada.';
    },
    bien: p => (p.pide === 'acaba' ? 'En esas la división llega a no dejar sobra.' : 'En esas siempre vuelve a sobrar lo mismo.'),
    texto: p => p.fracs.filter((_, i) => toca(p, i)).map(q => `${q.join('/')} = ${decimales(q)}`).join('; '), pie: 'Toca todas las que cumplen.',
  });

  // El exponente de la notación científica.  params { n: '52000', m: '5.2', e, lo, hi }  v { e }
  const corre = (n, k) => {
    const [e, d = ''] = String(n).split('.'), dig = e + d;
    const pos = e.length + k;
    let s = pos <= 0 ? `0.${'0'.repeat(-pos)}${dig}` : pos >= dig.length ? dig + '0'.repeat(pos - dig.length) : `${dig.slice(0, pos)}.${dig.slice(pos)}`;
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s.replace(/^0+(?=\d)/, '');
  };
  // Para mostrar: los miles con espacio (25 000); en TeX, con espacio fino.
  const miles = s => String(s).replace(/^\d{4,}(?=\.|$)/, x => x.replace(/\B(?=(\d{3})+$)/g, ' '));
  const milesTex = s => miles(s).replace(/ /g, '\\,');
  fig('de-exponente-diez', {
    ini: () => ({ e: 0 }),
    manijas: p => [{ k: 'e', min: p.lo, max: p.hi, paso: 1, et: 'exponente del 10' }],
    ok: (v, p) => v.e === p.e, sol: p => ({ e: p.e }),
    texto: p => `$${milesTex(p.n)} = ${p.m} \\times 10^{${p.e}}$`,
    alto: () => 204, ms: 1300, pie: 'Mueve el exponente.',
    dib(v, K, p, f) {
      const e = R(v.e), sale = corre(p.m, R(e * Math.min(1, f)));
      let h = K.t(170, 30, miles(p.n), 'B ta') + K.t(170, 52, 'se quiere escribir así:', 's tm') + K.r(70, 62, 200, 44, 'fc', 10) + K.t(170, 92, `${p.m} × 10${SUP(e)}`, 'b');
      return h + K.f(f * 3, K.t(170, 130, `eso vale ${miles(sale)}`, `b ${f >= 1 ? (e === p.e ? 'to' : 'tg') : 'tm'}`));
    },
    lee: (v, p) => `$${p.m} \\times 10^{${R(v.e)}} = ${milesTex(corre(p.m, R(v.e)))}$`,
    aviso: (v, p) => (Math.sign(v.e) !== Math.sign(p.e) ? 'Mira si el número es mayor que 10 o menor que 1: eso decide el signo.'
      : Math.abs(v.e) > Math.abs(p.e) ? 'El punto corrió lugares de más.' : 'Al punto le faltó correr lugares.'),
    bien: (v, p) => `El punto corre ${Math.abs(p.e)} lugares a la ${p.e > 0 ? 'derecha' : 'izquierda'}.`,
  });

  // Armar la notación científica.  params { n, m, e, extra }
  const metasN = p => [p.m, M(p.e)];
  rot('de-arma-cientifica', {
    slots: () => [{ x: 108, y: 104, w: 80, h: 40 }, { x: 262, y: 80, w: 56, h: 36 }], fichas: p => [...metasN(p), ...p.extra], metas: metasN,
    texto: p => `$${milesTex(p.n)} = ${p.m} \\times 10^{${p.e}}$`, alto: () => 132,
    fondo: (K, p) => K.t(170, 32, miles(p.n), 'B ta') + K.t(44, 110, '=', 'b') + K.t(196, 110, '× 10', 'b'),
    aviso: (q, p) => (q[0][0] !== p.m ? 'El primer número lleva una sola cifra distinta de cero antes del punto.'
      : 'Cuenta los lugares que corre el punto. Si el número es menor que 1, el exponente es negativo.'),
    bien: p => `${p.m} por 10 a la ${M(p.e)} es otra forma de escribir ${p.n}.`,
  });

  // En movimiento: la flecha va al lugar que vale la fracción.  params { tiros: [{ q, f: [n, d] }] }  (rayas de 0.05)
  const marcaF = t => 20 * t.f[0] / t.f[1];
  tir('de-flecha-fraccion', {
    perilla: () => ({ et: 'Lugar en la recta', min: 0, max: 20, cara: () => '', lee: v => fmt(v * 5, 2) }), meta: marcaF, alto: 152, ms: 1300,
    dib: (t, v, K, p, f) => rectaTiro(K, v, marcaF(t), f, k => corto(k * 5, 2)),
    falla: (t, v) => (v > marcaF(t) ? 'Quedó más grande que la fracción. Pásala a partes de 100.' : 'Quedó más pequeña que la fracción. Pásala a partes de 100.'),
    cuenta: t => `$\\tfrac{${t.f[0]}}{${t.f[1]}} = ${corto(marcaF(t) * 5, 2)}$`, pie: 'Estira hasta el decimal de la fracción y suelta.',
  });
}
;
//#archivo js/games/ari-escena-medidas.js
// Juegos del mundo «Magnitudes y Medidas» de Aritmética (spec 2026-12-01-aritmetica-mundos): reglas, balanzas, jarras, losas,
// tanques, relojes y carros. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que se eligió.
//   md-que-unidad     params { cosas: [[dibujo, texto]], fichas, metas, mira, trampas?, ok }
//   md-tabla-punto    params { n: '2.75', de: 'km', a: 'm', us: [7 unidades] }          v { c }  columna tras la que va el punto
//   md-balanza-bolsas params { total, bolsa, max, et, cada, que }                       v { n }  bolsas (total y bolsa en g)
//   md-jarra-mezcla   params { partes: [[nombre, rótulo, mL]], max, paso }              v { v }  mililitros en la jarra
//   md-pasa-de        params { marca, casos: [{ t, si, no }], falta, ok }
//   md-lanza-cinta, md-lanza-agua, md-lanza-carro   params { tiros: [{ q, r, paso, max, u, c, e? }] }
//   md-lote           params { area, borde }                                            v { a, h }  largo y alto del rectángulo
//   md-pinta-dm       params { m2: '0.45', k: 45 }                                      v { d }  dm² pintados
//   md-hectarea       params { ancho, max, paso }                                       v { l }  largo del lote en metros
//   md-escalera-saltos params { filas: [[u, u, u], [u, u, u]], fichas, metas, mira, trampas?, ok }
//   md-tanque-litros  params { a, b, litros, max }                                      v { h }  altura del agua en dm
//   md-envases-litro  params { meta (cm³), pide, casos: [[a, b, c]], falta, ok }
//   md-litros-cubos   params { cuerpos, fichas, metas, mira, trampas?, ok }
//   md-bloques-hora   params { total }                                                  v { h, m }
//   md-dial-hora      params { h: '0.4', m: 24 }                                        v { m }  minutos pintados
//   md-linea-llegada  params { sale, dura: [h, min], desde, hasta } (minutos del día)   v { t }  hora de llegada
//   md-reloj-antes    params { fin: [h, min], dura: [h, min] }                          v { h, m }  hora en que empezó
//   md-rapidez-hora   params { d, t, max }                                              v { v }  km en cada hora
//   md-mas-rapido     params { limite, casos: [{ t, v, no }], falta, ok }
//   md-puente-vel     params { v, fichas, metas, mira, trampas?, ok }
{
  const R = Math.round;
  const fmt = x => { const [e, d] = String(R(x * 1e6) / 1e6).split('.'); return e.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (d ? `.${d}` : ''); };
  const tx = x => fmt(x).replace(/ /g, '\\,');
  const idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const dos = n => String(n).padStart(2, '0');
  const hm = t => `${Math.floor(t / 60)}:${dos(t % 60)}`;
  // Casillas que se llenan con fichas.
  const rotula = (nombre, d) => {
    XG.rotula(nombre, { fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), aviso: avisa, bien: p => p.ok, ...d });
    ariGuia(nombre, 'rotula');
  };
  const figura = (nombre, d) => { XG.figura(nombre, d); ariGuia(nombre, 'figura'); };
  // Tarjetas que se tocan, en dos columnas.  d = { casos(p), si(c, p), cara(c), arriba(p), mira(i, p), y0, paso }
  const toca = (nombre, d) => {
    const sol = p => idx(d.casos(p).length, i => d.si(d.casos(p)[i], p));
    const X = i => 88 + (i % 2) * 164, Y = i => d.y0 + Math.floor(i / 2) * d.paso;
    XG.marca(nombre, {
      sitios: p => d.casos(p).map((_, i) => ({ x: X(i), y: Y(i), w: 156, h: 44 })),
      cara: (K, p, i) => K.t(X(i), Y(i) + 5, d.cara(d.casos(p)[i]), 's'),
      alto: p => Y(d.casos(p).length - 1) + 30, fondo: (K, p) => K.t(170, 20, d.arriba(p), 'ta'), sol,
      aviso(on, p) { const s = sol(p), i = on.findIndex((x, k) => x && !s.includes(k)); return i >= 0 ? d.mira(i, p) : p.falta; },
      bien: p => p.ok, texto: p => sol(p).map(i => d.cara(d.casos(p)[i])).join('; '), pie: 'Toca todas las que cumplen.',
    });
    ariGuia(nombre, 'marca');
  };
  // En movimiento: se estira hasta un valor, al soltar la escena lo recorre y debe llegar justo a la marca.
  const lanza = (nombre, alto, dib, avisos, pie) => {
    XG.tiros(nombre, {
      alto, ms: 1500, pie,
      perilla: t => ({ et: t.u, min: 0, max: t.max / t.paso, cara: v => v * t.paso, lee: v => `${fmt(v * t.paso)} ${t.u}` }),
      meta: t => t.r / t.paso,
      dib(t, v, K, p, f) {
        const m = t.r / t.paso;
        const k = v == null ? 0 : (v === m ? 1 : v < m ? 0.12 + 0.78 * v / m : Math.min(1.26, 1.1 + 0.16 * (v - m) / m)) * f;
        return dib(K, k, v != null && f >= 1 ? `${fmt(v * t.paso)} ${t.u}` : '', v === m && f >= 1);
      },
      falla: (t, v) => t.e?.[v * t.paso] || avisos[v * t.paso > t.r ? 0 : 1],
      cuenta: t => `$${t.c}$`,
    });
    ariGuia(nombre, 'tiros');
  };

  // ============================================================================== lección 1 · longitud, masa y capacidad
  const ICONO = {
    puerta: (K, x, y) => K.r(x - 9, y - 16, 18, 32, 'fa', 2) + K.c(x + 4, y + 1, 2, 'fk'),
    huevo: (K, x, y) => K.c(x, y + 2, 11, 'fg') + K.c(x, y - 4, 7, 'fg sn'),
    frasco: (K, x, y) => K.r(x - 5, y - 15, 10, 6, 'fi') + K.r(x - 10, y - 8, 20, 22, 'fa', 4),
    via: (K, x, y) => K.p([[x - 16, y + 15], [x - 5, y - 15], [x + 5, y - 15], [x + 16, y + 15]], 'fc') + K.l(x, y - 11, x, y + 12, 'lg d'),
    bulto: (K, x, y) => K.p([[x - 14, y + 15], [x - 10, y - 8], [x - 3, y - 15], [x + 3, y - 15], [x + 10, y - 8], [x + 14, y + 15]], 'fg'),
    lapiz: (K, x, y) => K.r(x - 17, y - 4, 26, 9, 'fg', 2) + K.p([[x + 9, y - 4], [x + 18, y + 0.5], [x + 9, y + 5]], 'ff'),
    botellon: (K, x, y) => K.r(x - 12, y - 8, 24, 24, 'fa', 6) + K.r(x - 5, y - 16, 10, 8, 'fa', 2),
    moneda: (K, x, y) => K.c(x, y, 13, 'fg') + K.c(x, y, 7, 'fn'),
  };
  rotula('md-que-unidad', {
    slots: p => p.cosas.map((_, i) => ({ x: 296, y: 28 + i * 48, w: 60, h: 40 })), alto: p => p.cosas.length * 48 + 10,
    fondo: (K, p) => p.cosas.map(([d, t], i) => ICONO[d](K, 24, 28 + i * 48) + K.t(48, 33 + i * 48, t, 's', 'start')).join(''),
  });

  // La tabla de unidades: las cifras quietas en sus columnas y el punto que se corre.
  const col = (p, u) => p.us.indexOf(u);
  const valor = (p, c) => R(Number(p.n) * 10 ** (c - col(p, p.de)) * 1e8) / 1e8;
  figura('md-tabla-punto', {
    ini: p => ({ c: col(p, p.de) }), alto: () => 162, ms: 1200, pie: 'Arrastra el punto de columna en columna.',
    manijas: () => [{ k: 'c', min: 0, max: 6, paso: 1, r: 10, en: v => [16 + (v.c + 1) * 44, 112], de: x => (x - 16) / 44 - 1 }],
    ok: (v, p) => v.c === col(p, p.a), sol: p => ({ c: col(p, p.a) }),
    texto: p => `$${p.n}$ ${p.de} son $${tx(valor(p, col(p, p.a)))}$ ${p.a}`,
    dib(v, K, p, f) {
      const [e, d = ''] = String(p.n).split('.'), dig = e + d, uno = col(p, p.de) - e.length + 1, fin = uno + dig.length - 1;
      let h = '';
      for (let i = 0; i < 7; i++) {
        const x = 16 + i * 44, c = i >= uno && i <= fin ? dig[i - uno] : null, cero = c == null && ((i > fin && i <= v.c) || (i < uno && i >= v.c));
        h += K.t(x + 22, 28, p.us[i], i === col(p, p.a) && f >= 1 ? 'to' : 's') + K.r(x + 2, 38, 40, 44, c == null ? 'fc' : 'fa', 6);
        if (c != null) h += K.t(x + 22, 66, c, 'b'); else if (cero) h += K.t(x + 22, 66, '0', 'b tm');
      }
      const px = 16 + (v.c + 1) * 44;
      h += K.c(px, 76, 5, 'fF') + K.l(px, 82, px, 100, 'lm d') + K.t(8, 140, `escrito en ${p.de}: ${p.n}`, 's tm', 'start');
      if (f >= 1) h += K.t(332, 156, `= ${fmt(valor(p, v.c))} ${p.us[v.c]}`, v.c === col(p, p.a) ? 'b to' : 'b tg', 'end');
      return h;
    },
    lee: (v, p) => `$\\text{punto después de la columna ${p.us[v.c]}}$`,
    aviso: (v, p) => (v.c < col(p, p.a) ? `El punto quedó en ${p.us[v.c]}: baja escalones hasta la columna ${p.a}.` : `El punto quedó en ${p.us[v.c]}: sube escalones hasta la columna ${p.a}.`),
    bien: (v, p) => `Con el punto en ${p.a} se lee ${fmt(valor(p, v.c))} ${p.a}.`,
  });

  const una = p => p.uno || 'bolsa', varias = (n, p) => `${n} ${una(p)}${n === 1 ? '' : 's'}`;
  figura('md-balanza-bolsas', {
    ini: () => ({ n: 0 }), alto: () => 250, ms: 1400, pie: 'Mueve la perilla: cada paso pone uno más en el plato.',
    manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: `${una(p)}s en el plato` }],
    ok: (v, p) => v.n * p.bolsa === p.total, sol: p => ({ n: p.total / p.bolsa }),
    texto: p => `$${tx(p.total)} \\div ${tx(p.bolsa)} = ${p.total / p.bolsa}$ ${una(p)}s`,
    dib(v, K, p, f) {
      const junto = v.n * p.bolsa, g = f >= 1 ? (junto === p.total ? 0 : junto < p.total ? 14 : -14) : 0, yl = 120 + g, yr = 120 - g;
      let h = K.p([[150, 168], [190, 168], [170, 120]], 'fa') + K.l(40, yl, 306, yr, 'la gr');
      h += K.r(38, yl - 52, 76, 48, 'fg', 8) + K.t(76, yl - 22, p.et, 'b') + K.t(76, 22, p.que, 's tm') + K.t(264, 22, `cada ${una(p)}: ${p.cada}`, 's ta');
      for (let i = 0; i < v.n; i++) h += K.r(216 + (i % 4) * 24, yr - 24 - Math.floor(i / 4) * 22, 21, 19, 'fa', 5);
      if (f >= 1) h += K.t(170, 188, `${varias(v.n, p)}: ${fmt(junto)} g`, junto === p.total ? 'to' : 'tg');
      return h;
    },
    lee: (v, p) => `$${v.n}$ ${una(p)}${v.n === 1 ? '' : 's'}`,
    aviso: (v, p) => (v.n * p.bolsa > p.total ? 'Pusiste más masa de la que hay al otro lado: la balanza bajó.' : 'Todavía no alcanzas la masa del otro lado: faltan.'),
    bien: (v, p) => `${v.n} × ${p.cada} pesan lo mismo que ${p.et}.`,
  });

  const total = p => p.partes.reduce((a, x) => a + x[2], 0);
  figura('md-jarra-mezcla', {
    ini: () => ({ v: 0 }), alto: () => 250, ms: 1700, pie: 'Mueve la perilla: la jarra se llena.',
    manijas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, et: 'mililitros en la jarra' }],
    ok: (v, p) => v.v === total(p), sol: p => ({ v: total(p) }),
    texto: p => `$${p.partes.map(x => tx(x[2])).join(' + ')} = ${tx(total(p))}$ mL`,
    dib(v, K, p, f) {
      const Y = q => 180 - q / p.max * 150, tono = ['fa', 'fg', 'ff'];
      let h = p.partes.map(([n, et], i) => K.r(12, 28 + i * 52, 108, 42, tono[i], 8) + K.t(66, 45 + i * 52, n, 's') + K.t(66, 63 + i * 52, et, '')).join('');
      h += K.r(190, Y(v.v), 62, 180 - Y(v.v), 'fa', 2) + K.r(188, 28, 66, 154, 'fn', 6);
      for (let q = 0; q <= p.max; q += 250) h += K.l(188, Y(q), q % 500 ? 196 : 204, Y(q), 'lm') + (q && !(q % 500) ? K.t(182, Y(q) + 4, fmt(q), 's tm', 'end') : '');
      h += K.t(182, 196, 'mL', 's tm', 'end');
      if (f > 0) {   // cada parte se vierte en una columna al lado
        let a = 0;
        p.partes.forEach((x, i) => { const k = Math.max(0, Math.min(1, f * p.partes.length - i)); if (k > 0) h += K.r(264, Y(a + x[2] * k), 22, Y(a) - Y(a + x[2] * k), tono[i], 1); a += x[2]; });
        if (f >= 1) h += K.l(186, Y(total(p)), 290, Y(total(p)), v.v === total(p) ? 'lo gr' : 'lg d gr') + K.t(294, Y(total(p)) + 4, fmt(total(p)), v.v === total(p) ? 's to' : 's tg', 'start');
      }
      return h;
    },
    lee: v => `$${tx(v.v)}$ mL`,
    aviso: (v, p) => (v.v > total(p) ? 'La jarra quedó con más de lo que se echó: revisa la conversión a mL.' : 'Todavía falta líquido: pasa todo a mililitros antes de sumar.'),
    bien: (v, p) => `En la jarra quedan ${fmt(total(p))} mL.`,
  });

  toca('md-pasa-de', {
    casos: p => p.casos, si: c => c.si, cara: c => c.t, arriba: p => `la marca: ${p.marca}`, mira: (i, p) => p.casos[i].no, y0: 62, paso: 54,
  });

  lanza('md-lanza-cinta', 140, (K, k, lee, bien) => {
    const x = 40 + 200 * k;
    let h = K.r(8, 62, 34, 34, 'fg', 8) + K.c(25, 79, 6, 'fk') + K.r(40, 72, x - 40, 14, 'fa', 2);
    for (let q = 54; q < x; q += 14) h += K.l(q, 72, q, 79, 'lm');
    h += K.l(240, 40, 240, 102, bien ? 'lo gr' : 'lg d gr') + K.t(240, 30, 'aquí', 's tm');
    return h + (lee ? K.t(Math.max(60, Math.min(284, x)), 126, lee, bien ? 'b to' : 'b tg') : '');
  }, ['La cinta se pasó de la marca: revisa por cuánto se multiplica.', 'La cinta se quedó corta: la unidad pequeña cabe más veces.'], 'Estira hasta tu número y suelta: la cinta sale.');

  // ============================================================================================ lección 2 · área y volumen
  const lx = a => 40 + a * 24, ly = h => 206 - h * 24;
  // El rectángulo que cumple: acostado (más largo que ancho), con esa área y ese borde.
  const lote = p => { for (let h = 1; h <= 8; h++) { const a = p.area / h; if (Number.isInteger(a) && a > h && a <= 10 && 2 * (a + h) === p.borde) return { a, h }; } return { a: 1, h: 1 }; };
  figura('md-lote', {
    ini: () => ({ a: 1, h: 1 }), alto: () => 244, ms: 1300, pie: 'Arrastra la esquina del rectángulo.',
    manijas: () => [{ k: ['a', 'h'], min: [1, 1], max: [10, 8], paso: [1, 1], r: 10, en: v => [lx(v.a), ly(v.h)], de: (x, y) => [(x - 40) / 24, (206 - y) / 24] }],
    ok: (v, p) => v.a * v.h === p.area && 2 * (v.a + v.h) === p.borde && v.a > v.h,
    sol: lote, texto: p => `${lote(p).a} m de largo y ${lote(p).h} m de ancho`,
    dib(v, K, p, f) {
      let h = '';
      for (let i = 0; i <= 10; i++) h += K.l(lx(i), ly(8), lx(i), ly(0), 'ls');
      for (let j = 0; j <= 8; j++) h += K.l(lx(0), ly(j), lx(10), ly(j), 'ls');
      h += K.r(lx(0), ly(v.h), v.a * 24, v.h * 24, 'fa', 2) + K.t(lx(v.a / 2), 222, `${v.a} m`, 's ta') + K.t(34, ly(v.h / 2) + 4, `${v.h} m`, 's ta', 'end');
      if (f > 0) {
        const n = Math.floor(f * v.a * v.h);
        for (let i = 0; i < n; i++) h += K.c(lx(i % v.a) + 12, ly(Math.floor(i / v.a)) - 12, 3.5, 'fA');
        if (f >= 1) h += K.t(170, 240, `área ${v.a * v.h} m² · borde ${2 * (v.a + v.h)} m`, v.a * v.h === p.area && 2 * (v.a + v.h) === p.borde && v.a > v.h ? 's to' : 's tg');
      }
      return h;
    },
    lee: v => `$\\text{${v.a} m de largo y ${v.h} m de ancho}$`,
    aviso(v, p) {
      const A = v.a * v.h === p.area, B = 2 * (v.a + v.h) === p.borde;
      if (A && B) return 'Área y borde sirven, pero quedó parado: el largo va acostado.';
      if (A) return 'Adentro caben las losas pedidas, pero el borde no mide lo que se pidió.';
      if (B) return 'El borde está bien, pero adentro no caben las losas que se pidieron.';
      return 'Ni las losas de adentro ni el borde cumplen: revisa las dos cuentas.';
    },
    bien: v => `${v.a} · ${v.h} = ${v.a * v.h} m² y el borde mide ${2 * (v.a + v.h)} m.`,
  });

  figura('md-pinta-dm', {
    ini: () => ({ d: 0 }), alto: () => 248, ms: 1200, pie: 'Mueve la perilla: las baldosas se pintan.',
    manijas: () => [{ k: 'd', min: 0, max: 100, paso: 5, et: 'baldosas de 1 dm² pintadas' }],
    ok: (v, p) => v.d === p.k, sol: p => ({ d: p.k }), texto: p => `$${p.m2} \\cdot 100 = ${p.k}$ dm²`,
    dib(v, K, p, f) {
      let h = K.r(95, 24, 150, 150, 'fc', 2);
      for (let r = 0; r < 10; r++) { const n = Math.max(0, Math.min(10, v.d - r * 10)); if (n) h += K.r(95, 24 + r * 15, n * 15, 15, 'fa', 1); }
      for (let i = 1; i < 10; i++) h += K.l(95 + i * 15, 24, 95 + i * 15, 174, 'ls') + K.l(95, 24 + i * 15, 245, 24 + i * 15, 'ls');
      h += K.t(170, 16, '1 m', 's ta') + K.t(88, 103, '1 m', 's ta', 'end') + K.t(8, 20, `pide ${p.m2} m²`, 's', 'start');
      if (f > 0) {
        const filas = Math.floor(f * v.d / 10);
        for (let r = 1; r <= filas; r++) h += K.t(252, 24 + r * 15 - 3, r * 10, 's tm', 'start');
        if (f >= 1) h += K.t(170, 192, `${v.d} dm² = ${fmt(v.d / 100)} m²`, v.d === p.k ? 'to' : 'tg');
      }
      return h;
    },
    lee: v => `$${v.d}$ dm² pintados`,
    aviso: (v, p) => (v.d > p.k ? 'Pintaste más piso del pedido: un metro cuadrado tiene 100 baldosas.' : 'Falta pintar: un metro cuadrado tiene 100 baldosas, no 10.'),
    bien: (v, p) => `${p.m2} m² son ${p.k} de las 100 baldosas.`,
  });

  const HA = 10000, hx = (l, p) => 34 + l * 270 / p.max, ph = p => p.ancho * 270 / p.max;
  figura('md-hectarea', {
    ini: () => ({ l: 0 }), alto: p => Math.max(220, Math.ceil(44 + 100 * 270 / p.max) + 42), ms: 1500, pie: 'Arrastra el borde derecho del lote.',
    manijas: p => [{ k: 'l', min: 0, max: p.max, paso: p.paso, r: 10, en: v => [hx(v.l, p), 44 + ph(p) / 2], de: x => (x - 34) * p.max / 270 }],
    ok: (v, p) => v.l * p.ancho === HA, sol: p => ({ l: HA / p.ancho }),
    texto: p => `$10\\,000 \\div ${p.ancho} = ${HA / p.ancho}$ m de largo`,
    dib(v, K, p, f) {
      const alto = Math.max(220, Math.ceil(44 + 100 * 270 / p.max) + 42), y = 44 + ph(p);
      let h = K.l(34, 44, 304, 44, 'ls') + K.l(34, y, 304, y, 'ls') + K.r(34, 44, v.l * 270 / p.max, ph(p), 'fa', 2) + K.l(34, 44, 34, y, 'la gr');
      h += K.t(30, 44 + ph(p) / 2 + 4, `${p.ancho} m`, 's ta', 'end') + K.t(170, 20, `el ancho es fijo: ${p.ancho} m`, 's tm');
      if (f > 0) {
        h += K.f(f, K.r(34, 44, 100 * 270 / p.max, 100 * 270 / p.max, 'fn d', 2) + K.t(40, 38, 'una hectárea', 's tg', 'start'));
        if (f >= 1) h += K.t(170, alto - 10, `${v.l} m × ${p.ancho} m = ${fmt(v.l * p.ancho)} m²`, v.l * p.ancho === HA ? 'to' : 'tg');
      }
      return h;
    },
    lee: v => `$${v.l}$ m de largo`,
    aviso: (v, p) => (v.l === 100 ? 'Con 100 m de largo solo sale una hectárea si el ancho también es 100 m.' : v.l * p.ancho > HA ? 'El lote se pasó de una hectárea: multiplica largo por ancho.' : 'Al lote le falta terreno para ser una hectárea completa.'),
    bien: v => `El lote mide ${v.l} m de largo y ocupa una hectárea.`,
  });

  rotula('md-escalera-saltos', {
    slots: () => [0, 1].flatMap(r => [{ x: 103, y: 36 + r * 86, w: 76, h: 40 }, { x: 237, y: 36 + r * 86, w: 76, h: 40 }]), alto: () => 160,
    fondo: (K, p) => p.filas.map((us, r) => { const y = 36 + r * 86; return us.map((u, i) => K.r(10 + i * 134, y - 20, 52, 40, r ? 'fg' : 'fa', 8) + K.t(36 + i * 134, y + 6, u, 'b')).join('') + [103, 237].map(x => K.ar(x - 34, y + 30, x + 34, y + 30, 'lm')).join(''); }).join(''),
  });

  // El tanque: base fija en decímetros y el agua que sube.
  const TU = p => Math.min(13, 220 / ((p.a + p.b) * 0.866));
  figura('md-tanque-litros', {
    ini: () => ({ h: 0 }), alto: () => 262, ms: 1500, pie: 'Mueve la perilla: el agua sube.',
    manijas: p => [{ k: 'h', min: 0, max: p.max, paso: 1, et: 'altura del agua (dm)' }],
    ok: (v, p) => v.h * p.a * p.b === p.litros, sol: p => ({ h: p.litros / (p.a * p.b) }),
    texto: p => `$${p.litros} \\div (${p.a} \\cdot ${p.b}) = ${p.litros / (p.a * p.b)}$ dm`,
    dib(v, K, p, f) {
      const u = TU(p), o = [170 - (p.a - p.b) * u * 0.433, 196], I = (x, y, z) => K.iso(o, u, x, y, z);
      const linea = (a, b) => K.l(a[0], a[1], b[0], b[1], 'lm');
      let h = v.h ? K.caja(o, u, p.a, p.b, v.h, 'fa', false) : K.p([I(0, 0, 0), I(p.a, 0, 0), I(p.a, p.b, 0), I(0, p.b, 0)], 'fc');
      for (const [x, y] of [[0, 0], [p.a, 0], [0, p.b], [p.a, p.b]]) h += linea(I(x, y, 0), I(x, y, p.max));
      h += K.pl([I(0, 0, p.max), I(p.a, 0, p.max), I(p.a, p.b, p.max), I(0, p.b, p.max), I(0, 0, p.max)], 'lm');
      for (let z = 1; z < p.max; z++) h += linea(I(0, p.b, z), [I(0, p.b, z)[0] + 6, I(0, p.b, z)[1] + 2]);
      const A = I(p.a / 2, 0, 0), B = I(0, p.b / 2, 0);
      h += K.t(A[0] + 16, A[1] + 14, `${p.a} dm`, 's ta', 'start') + K.t(B[0] - 16, B[1] + 14, `${p.b} dm`, 's ta', 'end') + K.t(8, 20, `meta: ${p.litros} L`, 's', 'start');
      if (f > 0) {
        const capas = Math.floor(f * v.h);
        for (let z = 1; z <= capas; z++) h += K.pl([I(0, p.b, z), I(0, 0, z), I(p.a, 0, z)], 'lg');
        if (f >= 1) h += K.t(332, 22, `${v.h * p.a * p.b} L`, v.h * p.a * p.b === p.litros ? 'b to' : 'b tg', 'end');
      }
      return h;
    },
    lee: v => `$${v.h}$ dm de agua`,
    aviso: (v, p) => (v.h * p.a * p.b > p.litros ? 'Entró más agua de la pedida: cada capa vale largo por ancho.' : 'Falta agua: cuenta cuántos litros pone cada capa de un decímetro.'),
    bien: (v, p) => `${p.a} · ${p.b} · ${v.h} = ${p.litros} dm³, que son ${p.litros} L.`,
  });

  const cubica = c => c[0] * c[1] * c[2];
  toca('md-envases-litro', {
    casos: p => p.casos, si: (c, p) => cubica(c) === p.meta, cara: c => `${c[0]} × ${c[1]} × ${c[2]} cm`, arriba: p => `¿cuáles guardan ${p.pide}?`, y0: 58, paso: 54,
    mira: (i, p) => `Ese guarda ${fmt(cubica(p.casos[i]))} cm³: ${cubica(p.casos[i]) > p.meta ? 'más' : 'menos'} de lo pedido.`,
  });

  rotula('md-litros-cubos', {
    slots: p => p.cuerpos.map((_, i) => ({ x: 276, y: 30 + i * 50, w: 92, h: 40 })), alto: p => p.cuerpos.length * 50 + 10,
    fondo: (K, p) => p.cuerpos.map(([c, lado], i) => { const y = 30 + i * 50; return K.caja([32, y + lado * 0.9], lado, 1, 1, 1, i % 2 ? 'fg' : 'fa', false) + K.t(62, y + 5, c, '', 'start') + K.l(180, y, 222, y, 'lm d'); }).join(''),
  });

  lanza('md-lanza-agua', 160, (K, k, lee, bien) => {
    const y = 144 - 92 * k;
    let h = K.r(60, 6, 76, 10, 'fg', 4) + K.r(124, 14, 12, 10, 'fg', 2) + (k > 0 ? K.r(110, y, 100, 144 - y, 'fa', 2) : '');
    h += K.l(110, 20, 110, 144, 'gr') + K.l(110, 144, 210, 144, 'gr') + K.l(210, 144, 210, 20, 'gr');
    h += K.l(104, 52, 216, 52, bien ? 'lo gr' : 'lg d gr') + K.t(222, 56, 'hasta aquí', 's tm', 'start');
    return h + (lee ? K.t(276, 112, lee, bien ? 'b to' : 'b tg') : '');
  }, ['El agua se pasó de la raya: revisa la cuenta antes de soltar.', 'El agua no llegó a la raya: revisa cuántos caben.'], 'Estira hasta tu cantidad y suelta: sale el agua.');

  // ========================================================================================= lección 3 · tiempo y velocidad
  figura('md-bloques-hora', {
    ini: () => ({ h: 0, m: 0 }), alto: () => 232, ms: 1300, pie: 'Mueve las dos perillas.',
    manijas: () => [{ k: 'h', min: 0, max: 5, paso: 1, et: 'horas completas' }, { k: 'm', min: 0, max: 55, paso: 5, et: 'minutos que sobran' }],
    ok: (v, p) => v.h * 60 + v.m === p.total, sol: p => ({ h: Math.floor(p.total / 60), m: p.total % 60 }),
    texto: p => `$${p.total} = ${Math.floor(p.total / 60)} \\cdot 60 + ${p.total % 60}$ minutos`,
    dib(v, K, p, f) {
      let h = K.t(170, 18, `hay que armar ${p.total} minutos`, 'ta');
      const n = Math.floor(f * v.h);   // al comprobar, cada bloque se cuenta
      for (let i = 0; i < 5; i++) h += i < v.h ? K.r(20 + i * 60, 30, 56, 36, 'fa', 6) + K.t(48 + i * 60, 54, i < n ? '60 ✓' : '60', 'b') : K.r(20 + i * 60, 30, 56, 36, 'fn d', 6);
      h += K.r(20, 76, 56, 26, 'fn d', 6) + (v.m ? K.r(20, 76, v.m * 56 / 60, 26, 'fg', 6) : '') + K.t(84, 94, `${v.m} min sueltos`, 's', 'start');
      if (f >= 1) h += K.t(170, 124, `${v.h} · 60 + ${v.m} = ${v.h * 60 + v.m} min`, v.h * 60 + v.m === p.total ? 'to' : 'tg');
      return h;
    },
    lee: v => `$${v.h}$ h $${v.m}$ min`,
    aviso: (v, p) => (v.h * 100 + v.m === p.total ? 'Cada hora vale 60 minutos, no 100.' : v.h * 60 + v.m > p.total ? 'Armaste más minutos de los que hay: quita un poco.' : 'Faltan minutos: cada bloque grande vale 60.'),
    bien: (v, p) => `${p.total} minutos son ${v.h} h ${v.m} min.`,
  });

  const DX = (m, r) => [170 + r * Math.sin(m * Math.PI / 30), 112 - r * Math.cos(m * Math.PI / 30)];
  const minDe = (x, y) => ((Math.atan2(x - 170, 112 - y) * 30 / Math.PI) + 60) % 60;
  figura('md-dial-hora', {
    ini: () => ({ m: 0 }), alto: () => 224, ms: 1300, pie: 'Arrastra el punto alrededor del reloj.',
    manijas: () => [{ k: 'm', min: 0, max: 58, paso: 2, r: 10, en: v => DX(v.m, 78), de: (x, y) => { const m = minDe(x, y); return m > 59 ? 0 : m; } }],
    ok: (v, p) => v.m === p.m, sol: p => ({ m: p.m }), texto: p => `$${p.h} \\cdot 60 = ${p.m}$ minutos`,
    dib(v, K, p, f) {
      let h = K.c(170, 112, 78, 'fc') + K.sec(170, 112, 78, 90 - v.m * 6, 90, 'fa');
      for (let m = 0; m < 60; m += 5) { const a = DX(m, 71), b = DX(m, 78); h += K.l(a[0], a[1], b[0], b[1], 'lm'); }
      for (const m of [0, 15, 30, 45]) { const [x, y] = DX(m, 96); h += K.t(x, y + 4, m, 's tm'); }
      h += K.t(8, 24, `pide ${p.h} h`, 'ta', 'start') + K.l(170, 112, ...DX(v.m, 62), 'la gr') + K.c(170, 112, 4, 'fk');
      if (f > 0) {
        const n = Math.floor(f * v.m / 6);
        for (let i = 1; i <= n; i++) { const a = DX(i * 6, 40), b = DX(i * 6, 78); h += K.l(a[0], a[1], b[0], b[1], 'lg'); }
        if (f >= 1) h += K.t(334, 198, `${v.m} min`, v.m === p.m ? 'b to' : 'b tg', 'end') + K.t(334, 216, 'pintados', 's tm', 'end');
      }
      return h;
    },
    lee: v => `$${v.m}$ minutos`,
    aviso: (v, p) => (v.m === R(Number(p.h) * 100) ? 'Los decimales de una hora no son minutos: la hora se parte en 60.' : v.m > p.m ? 'Pintaste más de lo pedido: toma esa parte de 60 minutos.' : 'Falta pintar: toma esa parte de los 60 minutos.'),
    bien: (v, p) => `${p.h} de una hora son ${p.m} minutos.`,
  });

  const llega = p => p.sale + p.dura[0] * 60 + p.dura[1];
  const TX = (t, p) => 26 + (t - p.desde) / (p.hasta - p.desde) * 288;
  figura('md-linea-llegada', {
    ini: p => ({ t: p.sale }), alto: () => 190, ms: 1700, pie: 'Arrastra la bandera por la línea del día.',
    manijas: p => [{ k: 't', min: p.desde, max: p.hasta, paso: 5, r: 10, rot: v => hm(R(v.t)), en: v => [TX(v.t, p), 148], de: x => p.desde + (x - 26) / 288 * (p.hasta - p.desde) }],
    ok: (v, p) => v.t === llega(p), sol: p => ({ t: llega(p) }), texto: p => `llega a las ${hm(llega(p))}`,
    dib(v, K, p, f) {
      let h = K.l(18, 100, 322, 100, 'gr');
      for (let t = p.desde; t <= p.hasta; t += 15) h += K.l(TX(t, p), t % 60 ? 97 : 93, TX(t, p), t % 60 ? 103 : 107, 'lm') + (t % 60 ? '' : K.t(TX(t, p), 123, hm(t), 's tm'));
      const sx = TX(p.sale, p);
      h += K.l(sx, 58, sx, 100, 'la d') + K.t(Math.max(44, Math.min(296, sx)), 52, `sale ${hm(p.sale)}`, 's ta') + K.t(170, 22, `el viaje dura ${p.dura[0]} h ${p.dura[1]} min`, '');
      h += K.l(TX(v.t, p), 100, TX(v.t, p), 132, 'lg');
      if (f > 0) {   // el viaje salta hora por hora y al final los minutos
        const pasos = [...Array(p.dura[0]).fill(60), p.dura[1]];
        let a = p.sale;
        pasos.forEach((d, i) => { const k = Math.max(0, Math.min(1, f * pasos.length - i)); if (k > 0 && d) { const x1 = TX(a, p), x2 = TX(a + d * k, p); h += `<path class="xl la" d="M${K.n(x1)} 98 Q${K.n((x1 + x2) / 2)} 62 ${K.n(x2)} 98"/>` + (k >= 1 ? K.t((x1 + x2) / 2, 74, d === 60 ? '+1 h' : `+${d}`, 's ta') : ''); } a += d; });
        if (f >= 1) h += K.l(TX(llega(p), p), 82, TX(llega(p), p), 108, v.t === llega(p) ? 'lo gr' : 'lg gr') + K.t(170, 184, `llega a las ${hm(llega(p))}`, v.t === llega(p) ? 's to' : 's tg');
      }
      return h;
    },
    lee: v => `$\\text{bandera en las ${hm(v.t)}}$`,
    aviso: (v, p) => (v.t === p.sale + p.dura[0] * 60 ? 'Pusiste las horas, pero faltan los minutos del viaje.' : v.t > llega(p) ? 'La bandera se pasó: recuerda que cada 60 minutos hacen una hora.' : 'Todavía no llega: suma primero las horas y después los minutos.'),
    bien: (v, p) => `Sale ${hm(p.sale)} y llega ${hm(llega(p))}.`,
  });

  // Reloj de manecillas: la hora avanza un poco con los minutos, como en uno de verdad.
  const inicio = p => { const t = ((p.fin[0] * 60 + p.fin[1] - p.dura[0] * 60 - p.dura[1]) % 720 + 720) % 720; return { h: Math.floor(t / 60) || 12, m: t % 60 }; };
  const AH = v => (v.h % 12) * 5 + v.m / 12;   // posición de la manecilla corta, en «minutos» del círculo
  figura('md-reloj-antes', {
    ini: () => ({ h: 12, m: 0 }), alto: () => 244, ms: 1700, pie: 'Arrastra las dos manecillas. Espacio cambia de una a otra.',
    manijas: () => [{ k: 'm', min: 0, max: 55, paso: 5, r: 10, en: v => DX(v.m, 74), de: (x, y) => { const m = minDe(x, y); return m > 57.5 ? 0 : m; } },
      { k: 'h', min: 1, max: 12, paso: 1, r: 10, en: v => DX(AH(v), 40), de: (x, y, v) => ((R((minDe(x, y) - v.m / 12) / 5) % 12) + 12) % 12 || 12 }],
    ok: (v, p) => v.h === inicio(p).h && v.m === inicio(p).m, sol: p => inicio(p),
    texto: p => `empezó a las ${inicio(p).h}:${dos(inicio(p).m)}`,
    dib(v, K, p, f) {
      let h = K.c(170, 112, 90, 'fc');
      for (let n = 1; n <= 12; n++) { const [x, y] = DX(n * 5, 101); h += K.t(x, y + 4, n, 's'); }
      for (let m = 0; m < 60; m += 5) { const a = DX(m, 84), b = DX(m, 90); h += K.l(a[0], a[1], b[0], b[1], 'lm'); }
      h += K.l(170, 112, ...DX(v.m, 74), 'la gr') + K.l(170, 112, ...DX(AH(v), 40), 'lg gr') + K.c(170, 112, 5, 'fk');
      h += K.t(6, 18, `terminó ${p.fin[0]}:${dos(p.fin[1])}`, 's ta', 'start') + K.t(334, 18, `duró ${p.dura[0]} h ${p.dura[1]}`, 's ta', 'end');
      if (f > 0) {   // el reloj avanza lo que duró, desde donde se dejó
        const t = (v.h % 12) * 60 + v.m + f * (p.dura[0] * 60 + p.dura[1]), bien = v.h === inicio(p).h && v.m === inicio(p).m;
        h += K.l(170, 112, ...DX(t % 60, 62), 'lf d') + K.l(170, 112, ...DX((t % 720) / 12, 30), 'lf d');
        if (f >= 1) { const z = R(t) % 720; h += K.t(170, 238, `${v.h}:${dos(v.m)} más ${p.dura[0]} h ${p.dura[1]} min da ${Math.floor(z / 60) || 12}:${dos(z % 60)}`, bien ? 's to' : 's tg'); }
      }
      return h;
    },
    lee: v => `$\\text{marca las ${v.h}:${dos(v.m)}}$`,
    aviso(v, p) {
      const s = inicio(p), suma = (p.fin[0] * 60 + p.fin[1] + p.dura[0] * 60 + p.dura[1]) % 720;
      if ((v.h % 12) * 60 + v.m === suma) return 'Sumaste el tiempo: desde la hora final hay que retroceder.';
      return v.m !== s.m ? 'Revisa los minutos: si no alcanzan, cambia una hora por 60 minutos.' : 'Los minutos van bien; revisa la hora, incluida la que cambiaste.';
    },
    bien: v => `Empezó a las ${v.h}:${dos(v.m)}.`,
  });

  figura('md-rapidez-hora', {
    ini: () => ({ v: 0 }), alto: () => 224, ms: 1800, pie: 'Mueve la perilla: la aguja marca la rapidez.',
    manijas: p => [{ k: 'v', min: 0, max: p.max, paso: 1, et: 'kilómetros en cada hora' }],
    ok: (v, p) => v.v * p.t === p.d, sol: p => ({ v: p.d / p.t }), texto: p => `$${p.d} \\div ${p.t} = ${p.d / p.t}$ km/h`,
    dib(v, K, p, f) {
      const g = 180 - v.v / p.max * 180;
      let h = K.t(170, 18, `debe hacer ${p.d} km en ${p.t} horas`, 'ta') + K.arc(170, 108, 70, 0, 180, 'gr');
      for (let i = 0; i <= 6; i++) { const a = K.at(170, 108, 62, i * 30), b = K.at(170, 108, 70, i * 30); h += K.l(a[0], a[1], b[0], b[1], 'lm'); }
      h += K.l(170, 108, ...K.at(170, 108, 56, g), 'la gr') + K.c(170, 108, 5, 'fk') + K.t(88, 112, '0', 's tm', 'end') + K.t(252, 112, p.max, 's tm', 'start') + K.t(170, 130, `${v.v} km/h`, 'b');
      if (f > 0) {   // cada hora avanza el mismo tramo
        const X = km => Math.min(330, 20 + km / p.d * 250);
        h += K.l(20, 158, 330, 158, 'lm');
        for (let i = 0; i < p.t; i++) { const k = Math.max(0, Math.min(1, f * p.t - i)); if (k > 0) h += K.r(X(i * v.v), 152, X((i + k) * v.v) - X(i * v.v), 12, i % 2 ? 'fg' : 'fa', 2); }
        h += K.l(270, 146, 270, 170, v.v * p.t === p.d && f >= 1 ? 'lo gr' : 'lg gr') + K.t(276, 146, 'meta', 's tm', 'start');
      }
      return h;
    },
    lee: v => `$${v.v}$ km/h`,
    aviso: (v, p) => (v.v === p.d ? 'Ese es todo el camino: hay que repartirlo entre las horas.' : v.v * p.t > p.d ? 'Va muy rápido: en esas horas pasaría de la meta.' : 'Va muy lento: en esas horas no alcanza a llegar.'),
    bien: (v, p) => `${p.t} tramos de ${v.v} km completan los ${p.d} km.`,
  });

  toca('md-mas-rapido', {
    casos: p => p.casos, si: (c, p) => c.v > p.limite, cara: c => c.t, arriba: p => `más rápido que ${p.limite} km/h`, mira: (i, p) => p.casos[i].no, y0: 62, paso: 54,
  });

  rotula('md-puente-vel', {
    slots: () => [62, 118, 174].map(y => ({ x: 202, y, w: 80, h: 40 })), alto: () => 200,
    fondo: (K, p) => K.t(170, 20, 'la misma rapidez, en otras unidades', 's tm') + [[`${p.v} km =`, 'm'], ['1 h =', 's'], [`${p.v} km/h =`, 'm/s']].map(([a, b], i) => K.t(152, 67 + i * 56, a, '', 'end') + K.t(250, 67 + i * 56, b, 'ta', 'start')).join('')
      + K.pl([[296, 62], [310, 62], [310, 118], [296, 118]], 'lm d') + K.pl([[310, 90], [322, 90], [322, 174], [296, 174]], 'lm d'),
  });

  lanza('md-lanza-carro', 140, (K, k, lee, bien) => {
    const x = 42 + 198 * k;
    let h = K.l(6, 98, 334, 98, 'gr') + K.r(x - 36, 72, 36, 17, 'fa', 6) + K.r(x - 28, 62, 18, 11, 'fa', 4) + K.c(x - 28, 91, 6, 'fk') + K.c(x - 8, 91, 6, 'fk');
    h += K.l(240, 40, 240, 98, bien ? 'lo gr' : 'lg d gr') + K.t(240, 30, 'meta', 's tm');
    return h + (lee ? K.t(Math.max(60, Math.min(278, x)), 126, lee, bien ? 'b to' : 'b tg') : '');
  }, ['El carro se pasó de la meta: revisa la cuenta.', 'El carro no alcanzó la meta: revisa la cuenta.'], 'Estira hasta tu respuesta y suelta: el carro arranca.');
}
