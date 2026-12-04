// Preicfes · Matemáticas · mundo icf-ma-curvas: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Tres ambientes: el laboratorio de cultivos (exponenciales y logaritmos), la feria con su noria y el puerto con sus olas
// (periódicas) y la mesa de recortes (dominio, rango y cortes). La primera lección del mundo es la muestra (trayectoria-tacto.js).
const MACUR = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');   // en pantalla
  const T = x => String(Math.round(x * 100) / 100);                      // en TeX
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const rad = g => g * Math.PI / 180;
  // Los tacto con escena viva: el armazón la anima (d.vive) y aquí se marca en GAMES para que cuente como dinámica
  // (XG.tacto no copia `vive` al juego).
  const vivo = name => { if (typeof GAMES !== 'undefined' && GAMES[name]) GAMES[name].vive = true; };
  const curva = (K, X, Y, fn, a, b, cls, lo = -1e9, hi = 1e9, n = 48) => {
    if (b - a < 1e-6) return '';
    const pts = [];
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; pts.push([X(x), Y(lim(fn(x), lo, hi))]); }
    return K.pl(pts, cls);
  };
  const regla = (K, x0, x1, y, mn, mx, cada, et, marca) => {
    let s = K.l(x0, y, x1, y, 'lm gr');
    for (let q = mn; q <= mx + 1e-9; q += cada) { const x = x0 + (q - mn) / (mx - mn) * (x1 - x0); s += K.l(x, y - 4, x, y + 4, 'lm') + (marca(Math.round(q * 100) / 100) ? K.t(x, y + 19, N(q), 's tm') : ''); }
    return s + (et ? K.t(x1 + 6, y + 19, et, 's tm', 'start') : '');
  };

  // ------------------------------------------------------------------------------- laboratorio de cultivos (lección 2)
  // Placa de Petri con su colonia: `frac` es la parte cubierta (0 a 1). La colonia ocupa un área proporcional.
  const placa = (K, cx, cy, R, frac, reloj = 0) => {
    const f = lim(frac, 0, 1), rc = R * Math.sqrt(f);
    let s = K.c(cx, cy, R + 5, 'fc') + K.c(cx, cy, R, 'cv-agar');
    if (rc > 0.5) {
      s += K.c(cx, cy, rc, 'cv-col');
      const n = Math.round(5 + 30 * f);
      for (let i = 0; i < n; i++) {
        const a = i * 2.39996 + reloj * 0.12, d = rc * Math.sqrt((i + 0.5) / n) * 0.9;
        s += K.c(cx + d * Math.cos(a), cy + d * Math.sin(a), 1.4 + (i % 3) * 0.6, 'cv-pt');
      }
    }
    // El brillo de la lámpara del laboratorio, que se pasea por el borde.
    const b = 200 + Math.sin(reloj * 0.7) * 25;
    return s + K.arc(cx, cy, R - 6, b, b + 40, 'cv-luz');
  };
  const pct = f => (f >= 0.9995 ? 'toda la placa' : `el ${N(Math.round(f * 1000) / 10)} % de la placa`);

  // 1 · El cultivo hacia atrás: la placa se llena a cierta hora; ¿cuándo cubría una parte? Se lleva el reloj y se lanza el cultivo.
  const PM = { cx: 120, cy: 100, R: 72, x0: 36, x1: 286, y: 212 };
  const pmX = (p, h) => PM.x0 + h / p.hmax * (PM.x1 - PM.x0);
  const cubre = (p, h) => Math.min(1, 2 ** (h - p.llena));
  const pmSol = p => p.llena - Math.log2(p.parte);
  XG.ensayo('placa-mitad', {
    guia: [['drag', 'Mueve el reloj por la regla de horas y toca ▶: el cultivo crece hasta esa hora.', { tile: '●', slot: 'hora' }]],
    pie: 'Lleva el reloj a la hora pedida y lanza el cultivo.', alto: () => 244, ms: 2400, vive: true,
    lanza: () => [306, 40],
    ini: () => ({ h: 0 }),
    asas: p => [{ k: 'h', min: 0, max: p.hmax, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [pmX(p, v.h), PM.y], de: x => (x - PM.x0) / (PM.x1 - PM.x0) * p.hmax }],
    logra: (v, p) => v.h === pmSol(p),
    resultado: (v, p) => `A las ${N(v.h)} h la colonia cubría ${pct(cubre(p, v.h))}.`,
    sol: p => ({ h: pmSol(p) }),
    texto: p => `a las ${pmSol(p)} h`,
    aviso: (v, p) => `Hacia atrás, cada hora la colonia es la mitad: a las ${p.llena - 1} h cubría la mitad. Sigue partiendo hasta llegar a la parte pedida.`,
    bien: (v, p) => { const n = Math.log2(p.parte); return `Cada hora antes es la mitad: ${n} mitades llevan de toda la placa a 1/${p.parte}. ${p.llena} − ${n} = ${pmSol(p)} h.`; },
    lee: (v, p) => `$2^{${T(v.h - p.llena)}} \\approx ${T(cubre(p, v.h))}$ de la placa`,
    dib(v, K, p, t, mem) {
      const hora = v.h * t, rel = mem.reloj || 0;
      let s = placa(K, PM.cx, PM.cy, PM.R, t > 0 ? cubre(p, hora) : 0, rel);
      if (!t) s += K.c(PM.cx, PM.cy, PM.R - 3, 'fn d') + K.t(PM.cx, PM.cy + 5, `llena a las ${p.llena} h`, 's tm');
      // El reloj del laboratorio.
      s += K.r(222, 70, 96, 54, 'fc', 10) + K.t(270, 90, t > 0 ? 'van' : 'reloj', 's tm') + K.t(270, 113, `${N(t > 0 ? hora : v.h)} h`, 'b ta');
      if (t >= 1) s += K.t(PM.cx, PM.cy + PM.R + 22, `cubre ${pct(cubre(p, v.h))}`, 's ta');
      s += regla(K, PM.x0, PM.x1, PM.y, 0, p.hmax, 1, 'h', q => q % 2 === 0);
      const xl = pmX(p, p.llena);
      s += K.l(xl, PM.y - 14, xl, PM.y - 5, 'lg') + K.t(xl, PM.y - 18, 'llena', 's tg');
      mem.rastros.forEach(r => { const x = pmX(p, r.v.h); s += K.c(x, PM.y, 4, 'fM rastro') + K.t(x, PM.y - 30, `${N(Math.round(cubre(p, r.v.h) * 1000) / 10)} %`, 's tm rastro'); });
      return s;
    },
  });

  // 2 · Antes del primer dato: se conocen dos mediciones; se arman las horas 0 y 1 (lo que había y el factor) devolviéndose.
  const AD = { X: x => 44 + x * 55, Y: y => 196 - y * 3.1, dy: py => (196 - py) / 3.1 };
  const adFactor = p => { const [[x1, y1], [x2, y2]] = p.pts; return (y2 / y1) ** (1 / (x2 - x1)); };
  const adInicio = p => p.pts[0][1] / adFactor(p) ** p.pts[0][0];
  XG.tacto('antes-del-dato', {
    guia: [['drag', 'Sube o baja los tubos de las horas 0 y 1. Al comprobar, el cultivo sigue creciendo con tu factor.', { tile: '●', slot: 'altura' }]],
    ini: () => ({ y0: 8, y1: 8 }), alto: () => 236, ms: 1800, pie: 'Sube o baja los tubos de las horas 0 y 1.',
    asas: p => ['y0', 'y1'].map((k, i) => ({ k, min: 0, max: i ? p.max1 : p.max0, paso: 1, cara: XG.asa.v, en: v => [AD.X(i), AD.Y(v[k])], de: (x, y) => AD.dy(y) })),
    ok: (v, p) => v.y0 === adInicio(p) && v.y1 === adInicio(p) * adFactor(p),
    sol: p => ({ y0: adInicio(p), y1: adInicio(p) * adFactor(p) }),
    texto: p => `${adInicio(p)} a la hora 0 y ${adInicio(p) * adFactor(p)} a la hora 1`,
    vivo: v => `hora 0: ${v.y0} · hora 1: ${v.y1}`,
    dib(v, K, p, f) {
      const { X, Y } = AD, k = v.y0 ? v.y1 / v.y0 : 0, fn = x => v.y0 * k ** x;
      let s = '';
      for (let y = 10; y <= p.ym; y += 10) s += K.l(X(0) - 4, Y(y), X(p.xm), Y(y), 'lr') + K.t(X(0) - 12, Y(y) + 4, y, 's tm', 'end');
      s += K.l(X(0) - 6, Y(0), X(p.xm) + 6, Y(0), 'lm gr');
      for (let x = 0; x <= p.xm; x++) s += K.t(X(x), Y(0) + 18, x, 's tm');
      s += K.t(X(p.xm) + 10, Y(0) + 18, 'h', 's tm', 'start');
      // Las mediciones: dos frascos con su conteo.
      p.pts.forEach(([x, y]) => { s += K.l(X(x), Y(0), X(x), Y(y), 'lg d') + K.r(X(x) - 9, Y(y) - 9, 18, 18, 'fg', 5) + K.t(X(x) + 14, Y(y) + 4, y, 's tg', 'start'); });
      // Lo que arma el estudiante: dos tubos de ensayo.
      [v.y0, v.y1].forEach((y, i) => { s += K.r(X(i) - 8, Y(y), 16, Y(0) - Y(y), 'fa', 2) + K.t(X(i), Y(y) - 18, y, 's ta'); });
      s += K.l(X(0), Y(v.y0), X(1), Y(v.y1), 'la d');
      if (f) {
        s += curva(K, X, Y, fn, 1, 1 + f * (p.xm - 1), 'la gr', -1, p.ym + 3);
        p.pts.forEach(([x, y]) => { if (f > (x - 1) / (p.xm - 1)) s += K.c(X(x), Y(lim(fn(x), 0, p.ym + 3)), 6, Math.abs(fn(x) - y) < 1e-9 ? 'fo' : 'fF'); });
      }
      return s;
    },
    aviso(v, p) {
      const [[x1, y1], [x2, y2]] = p.pts, k = v.y0 ? v.y1 / v.y0 : 0, kk = adFactor(p);
      if (!v.y0) return 'Con 0 al empezar no hay nada que multiplicar: el cultivo se quedaría en 0.';
      if (Math.abs(k - kk) > 1e-9) return `Tu cultivo multiplica por ${N(k)} cada hora: de la hora ${x1} a la ${x2} multiplicaría por ${N(k ** (x2 - x1))}, y los datos van de ${y1} a ${y2}.`;
      return `El factor está bien, pero empezando con ${v.y0}, a las ${x1} h habría ${N(v.y0 * k ** x1)}, no ${y1}.`;
    },
    bien(v, p) {
      const [[x1, y1], [x2, y2]] = p.pts, kk = adFactor(p);
      return `De ${y1} a ${y2} en ${x2 - x1} horas se multiplicó por ${y2 / y1}: es ×${kk} cada hora. Hacia atrás se divide: ${y1} ÷ ${kk} ÷ ${kk} = ${adInicio(p)}, y a la hora 1 había ${adInicio(p) * kk}.`;
    },
    lee: v => `$y = ${v.y0} \\cdot ${T(v.y0 ? v.y1 / v.y0 : 0)}^{x}$`,
  });

  // 3 · Doblar la hoja: el grosor se duplica en cada doblez. ¿Cuántos dobleces, como mínimo, para pasar la altura de una puerta?
  // El exponente que se busca es un logaritmo; cada intento dice cuánto midió la pila.
  const PH = { x0: 30, x1: 262, y: 214, piso: 186, alto: 150 };
  const phX = (p, n) => PH.x0 + n / p.nmax * (PH.x1 - PH.x0);
  const grueso = (p, n) => p.grosor * 2 ** n;
  const largo = mm => (mm < 10 ? `${N(mm)} mm` : mm < 1000 ? `${N(mm / 10)} cm` : mm < 1e6 ? `${N(mm / 1000)} m` : `${N(mm / 1e6)} km`);
  const phSol = p => Math.ceil(Math.log2(p.meta / p.grosor) - 1e-12);
  XG.ensayo('pliega-hoja', {
    guia: [['drag', 'Elige cuántos dobleces con la regla y toca ▶: la pila crece y la cámara se aleja.', { tile: '●', slot: 'dobleces' }]],
    pie: 'Elige el número de dobleces y dobla.', alto: () => 240, ms: 2600,
    lanza: () => [306, 214],
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.nmax, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [phX(p, v.n), PH.y], de: x => (x - PH.x0) / (PH.x1 - PH.x0) * p.nmax }],
    logra: (v, p) => v.n === phSol(p),
    resultado: (v, p) => `Con ${v.n} dobleces la pila mide ${largo(grueso(p, v.n))}: ${grueso(p, v.n) > p.meta ? 'pasa la puerta' : 'no llega a la puerta'}.`,
    sol: p => ({ n: phSol(p) }),
    texto: p => `${phSol(p)} dobleces`,
    aviso: () => 'Cada doblez duplica: diez dobleces multiplican por 1 024. Mira cuánto medía la pila en tus intentos y cuenta cuántas veces más hay que duplicar.',
    bien: (v, p) => { const n = phSol(p); return `Con ${n - 1} dobleces mide ${largo(grueso(p, n - 1))} y no alcanza; con ${n}, ${largo(grueso(p, n))}. El exponente que faltaba es un logaritmo: 2 a la ${n} pasa de ${mil(p.meta / p.grosor)}.`; },
    lee: (v, p) => `$${p.grosor} \\cdot 2^{${v.n}} = ${T(grueso(p, v.n))}\\text{ mm}$`,
    dib(v, K, p, t, mem) {
      const n = t > 0 ? Math.min(v.n, Math.floor(v.n * t + 1e-9)) : 0, h = grueso(p, n), mundo = Math.max(p.meta * 1.3, h * 1.15), u = PH.alto / mundo;
      let s = K.r(0, PH.piso, 340, 6, 'fz', 0);
      // La puerta (se achica si la pila la pasa: la cámara se aleja).
      const hp = p.meta * u, wp = Math.max(3, hp * 0.45);
      s += K.r(64 - wp / 2, PH.piso - hp, wp, hp, 'fc', 2) + (hp > 30 ? K.c(64 + wp * 0.3, PH.piso - hp * 0.48, 2, 'fk') : '') + K.t(64, PH.piso - hp - 6, 'puerta', 's tm');
      // La pila: hojas apiladas; con muchas, una columna.
      const hh = Math.max(1.5, h * u), capas = Math.min(12, 2 ** n);
      s += K.r(150, PH.piso - hh, 56, hh, 'fa', 1);
      if (n > 0 && hh > 8) for (let i = 1; i < capas; i++) s += K.l(150, PH.piso - hh * i / capas, 206, PH.piso - hh * i / capas, 'lr');
      s += K.t(178, Math.max(14, PH.piso - hh - 8), t > 0 ? largo(h) : '?', t > 0 ? 's ta' : 's tm');
      s += K.t(258, 40, `${t > 0 ? n : v.n} dobleces`, 'ta');
      s += regla(K, PH.x0, PH.x1, PH.y, 0, p.nmax, 1, '', q => q % 4 === 0);
      mem.rastros.forEach((r, j) => { s += K.c(phX(p, r.v.n), PH.y, 4, 'fM rastro') + K.t(334, 64 + j * 15, `${N(r.v.n)} → ${largo(grueso(p, r.v.n))}`, 's tm rastro', 'end'); });
      return s;
    },
  });

  // 4 · ¿Cuándo alcanza el que duplica? Dos alcancías: una suma lo mismo cada mes, la otra se duplica. Se ven los primeros meses;
  // se lleva la bandera al primer mes en que la que duplica tiene más. Al comprobar aparecen los meses que faltaban.
  const AL = { X: m => 46 + m * 30, Y: y => 196 - y * 0.22, top: 34 };
  const alA = (p, m) => p.A[0] + p.A[1] * m, alB = (p, m) => p.B[0] * p.B[1] ** m;
  const alSol = p => { let m = 0; while (alB(p, m) <= alA(p, m)) m++; return m; };
  XG.tacto('alcanza-duplicando', {
    guia: [['drag', 'Lleva la bandera al mes que crees. Al comprobar se ven los meses que faltaban.', { tile: '●', slot: 'mes' }]],
    ini: () => ({ m: 1 }), alto: () => 238, ms: 2000, pie: 'Lleva la bandera al primer mes en que la que duplica pasa a la otra.',
    asas: p => [{ k: 'm', min: 0, max: p.mmax, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [AL.X(v.m), 218], de: x => (x - 46) / 30 }],
    ok: (v, p) => v.m === alSol(p), sol: p => ({ m: alSol(p) }), texto: p => `el mes ${alSol(p)}`,
    dib(v, K, p, f) {
      const { X, Y } = AL;
      let s = K.l(30, Y(0), 330, Y(0), 'lm gr');
      for (let y = 200; y <= 600; y += 200) s += K.l(30, Y(y), 330, Y(y), 'lr') + K.t(26, Y(y) + 4, y, 's tm', 'end');
      for (let m = 0; m <= p.mmax; m++) {
        const ve = m <= p.vis || f > (m - p.vis) / (p.mmax - p.vis + 0.5), a = alA(p, m), b = alB(p, m);
        s += K.t(X(m), Y(0) + 15, m, 's tm');
        if (!ve) { s += K.r(X(m) - 11, Y(0) - 46, 22, 46, 'fn d', 3) + K.t(X(m), Y(0) - 52, '?', 's tm'); continue; }
        const ya = Math.max(AL.top, Y(a)), yb = Math.max(AL.top, Y(b));
        s += K.r(X(m) - 11, ya, 10, Y(0) - ya, 'fa', 1) + K.r(X(m) + 1, yb, 10, Y(0) - yb, 'fg', 1);
        if (b > 700) s += K.t(X(m) + 6, AL.top - 4, '↑', 's tg');
        if (m <= p.vis) s += K.t(X(m) - 6, ya - 4, a, 's ta') + K.t(X(m) + 6, yb - 16, b, 's tg');
      }
      s += K.r(204, 12, 10, 10, 'fa', 2) + K.t(218, 21, 'suma', 's ta', 'start') + K.r(262, 12, 10, 10, 'fg', 2) + K.t(276, 21, 'duplica', 's tg', 'start');
      s += K.l(X(v.m), Y(0) + 2, X(v.m), 44, 'la d') + K.p([[X(v.m), 44], [X(v.m) + 16, 50], [X(v.m), 56]], 'fA');
      if (f >= 1) { const m = alSol(p); s += K.t(Math.min(300, X(m)), 32, `${alB(p, m)} > ${alA(p, m)}`, 's to'); }
      return s;
    },
    aviso: (v, p) => { const a = alA(p, v.m), b = alB(p, v.m); return b > a ? `En el mes ${v.m} la que duplica ya tiene ${b} contra ${a}, pero no es la primera vez: mira el mes anterior.` : `En el mes ${v.m} la que duplica tiene ${b} y la otra ${a}: todavía no la alcanza.`; },
    bien: (v, p) => { const m = alSol(p); return `Mes ${m - 1}: ${alB(p, m - 1)} contra ${alA(p, m - 1)}. Mes ${m}: ${alB(p, m)} contra ${alA(p, m)}. Sumar lo mismo se queda atrás de duplicar.`; },
  });

  // 5 · El registro con un dato mal copiado: crece multiplicando por lo mismo; se arrastran los puntos hasta que lo vuelva a hacer.
  const RC = { X: i => 56 + i * 58, Y: y => 200 - y * 1.8, dy: py => (200 - py) / 1.8 };
  const razones = (v, p) => { const d = [p.d[0], ...[1, 2, 3, 4].map(i => v[`y${i}`])]; return d.slice(1).map((y, i) => y / d[i]); };
  XG.tacto('repara-cociente', {
    guia: [['drag', 'Sube o baja los puntos del registro. El del día 0 está bien medido y no se mueve.', { tile: '●', slot: 'dato' }]],
    ini: p => Object.fromEntries([1, 2, 3, 4].map(i => [`y${i}`, i === p.mal ? p.como : p.d[i]])), alto: () => 232, ms: 1600,
    pie: 'Arrastra los puntos del registro hasta repararlo.',
    asas: () => [1, 2, 3, 4].map(i => ({ k: `y${i}`, min: 18, max: 90, paso: 3, cara: XG.asa.v, en: v => [RC.X(i), RC.Y(v[`y${i}`])], de: (x, y) => RC.dy(y) })),
    ok: (v, p) => { const r = razones(v, p); return r.every(q => Math.abs(q - r[0]) < 1e-9); },
    sol: p => Object.fromEntries([1, 2, 3, 4].map(i => [`y${i}`, p.d[i]])),
    texto: p => p.d.join(', '),
    dib(v, K, p, f) {
      const { X, Y } = RC, d = [p.d[0], ...[1, 2, 3, 4].map(i => v[`y${i}`])], r = razones(v, p);
      let s = '';
      for (let y = 20; y <= 80; y += 20) s += K.l(30, Y(y), 320, Y(y), 'lr') + K.t(26, Y(y) + 4, y, 's tm', 'end');
      s += K.l(30, Y(0) - 2, 320, Y(0) - 2, 'lm');
      d.forEach((y, i) => { s += K.t(X(i), Y(0) + 14, `día ${i}`, 's tm'); });
      s += K.pl(d.map((y, i) => [X(i), Y(y)]), 'la d');
      s += K.c(X(0), Y(d[0]), 7, 'fG') + K.t(X(0), Y(d[0]) - 14, d[0], 's tg');
      d.slice(1).forEach((y, i) => { s += K.t(X(i + 1) + 15, Y(y) - 12, y, 's ta', 'start'); });
      if (f) {
        s += K.f(f, curva(K, X, Y, x => p.d[0] * p.k ** x, 0, 4, 'lo', 0, 95));
        r.forEach((q, i) => { s += K.f(f, K.t((X(i) + X(i + 1)) / 2, Y(Math.max(d[i], d[i + 1])) - 30, `×${N(q)}`, Math.abs(q - p.k) < 1e-9 ? 's to' : 's tf')); });
      }
      return s;
    },
    aviso: (v, p) => `Divide cada dato entre el anterior: tu registro da ${razones(v, p).map(N).join(', ')}. En un crecimiento exponencial todos esos cocientes son iguales.`,
    bien: (v, p) => `Cada día se multiplica por ${p.k}: ${p.d.join(', ')}. El ${p.como} sumaba lo mismo que el paso anterior, como si fuera lineal.`,
  });

  // 6 · Dos cultivos: uno se duplica, el otro (con antibiótico) se parte a la mitad. ¿A qué hora tienen lo mismo?
  const DC = { x0: 40, x1: 270, y: 214, L: [88, 104], Rr: [236, 104], R: 56 };
  const dcX = (p, h) => DC.x0 + h / p.hmax * (DC.x1 - DC.x0);
  const dcA = (p, h) => p.A * 2 ** -h, dcB = (p, h) => p.B * 2 ** h;
  const dcSol = p => Math.log2(p.A / p.B) / 2;
  XG.ensayo('dos-cultivos', {
    guia: [['drag', 'Mueve el reloj y toca ▶: los dos cultivos cambian hasta esa hora.', { tile: '●', slot: 'hora' }]],
    pie: 'Busca la hora en que los dos cultivos tienen lo mismo.', alto: () => 244, ms: 2400, vive: true,
    lanza: () => [306, 214],
    ini: () => ({ h: 0 }),
    asas: p => [{ k: 'h', min: 0, max: p.hmax, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [dcX(p, v.h), DC.y], de: x => (x - DC.x0) / (DC.x1 - DC.x0) * p.hmax }],
    logra: (v, p) => Math.abs(v.h - dcSol(p)) < 1e-9,
    resultado: (v, p) => `A las ${N(v.h)} h: el de la izquierda tiene ${N(dcA(p, v.h))} y el de la derecha ${N(dcB(p, v.h))}.`,
    sol: p => ({ h: dcSol(p) }), texto: p => `a las ${N(dcSol(p))} h`,
    aviso: (v, p) => `Cada hora la razón entre los dos se divide entre 4: uno se parte y el otro se duplica. Al empezar es ${p.A / p.B}: ¿cuántas veces hay que dividir entre 2, dos a la vez, para llegar a 1?`,
    bien: (v, p) => `${p.A} · 2^(−t) = ${p.B} · 2^t pide 2^(2t) = ${p.A / p.B}: 2t = ${Math.log2(p.A / p.B)} y t = ${N(dcSol(p))} h. Los dos tienen ${N(dcA(p, dcSol(p)))}.`,
    lee: (v, p) => `$${p.A} \\cdot 2^{-${T(v.h)}} \\text{ y } ${p.B} \\cdot 2^{${T(v.h)}}$`,
    dib(v, K, p, t, mem) {
      const h = v.h * t, rel = mem.reloj || 0, a = dcA(p, h), b = dcB(p, h);
      let s = placa(K, DC.L[0], DC.L[1], DC.R, t > 0 ? a / p.A : 1, rel) + placa(K, DC.Rr[0], DC.Rr[1], DC.R, t > 0 ? b / p.A : p.B / p.A, rel + 2);
      s += K.t(DC.L[0], 26, 'con antibiótico: ÷ 2', 's tm') + K.t(DC.Rr[0], 26, 'sin antibiótico: × 2', 's tm');
      s += K.t(DC.L[0], DC.L[1] + DC.R + 24, t > 0 ? N(a) : p.A, 'ta') + K.t(DC.Rr[0], DC.Rr[1] + DC.R + 24, t > 0 ? N(b) : p.B, 'ta');
      s += K.t(162, 108, `${N(t > 0 ? h : v.h)} h`, 's ta');
      s += regla(K, DC.x0, DC.x1, DC.y, 0, p.hmax, 0.5, 'h', q => Number.isInteger(q));
      mem.rastros.forEach(r => { const x = dcX(p, r.v.h), ma = dcA(p, r.v.h) > dcB(p, r.v.h); s += K.c(x, DC.y, 4, 'fM rastro') + K.t(x, DC.y - 14, ma ? '◀ más' : 'más ▶', 's tm rastro'); });
      return s;
    },
  });

  // 7 · En movimiento: la vida media. Se lleva la marca del tiempo hasta cuando queda lo pedido; al soltarla, el nivel baja.
  const SV = { X: h => 30 + h * 12, Y: y => 172 - y * 1.36 };
  const svMeta = t => t.T * Math.log2(t.dosis / t.queda);
  const svQueda = (t, h) => t.dosis * 2 ** (-h / t.T);
  XG.suelta('regla-semivida', {
    guia: [['drag', 'Lleva la marca del tiempo por la regla y suéltala: la dosis empieza a bajar.', { tile: '●', slot: 'horas' }]],
    alto: 226, ms: 2000, pie: 'Lleva la marca al momento pedido y suéltala.',
    asa: () => ({ min: 0, max: 24, paso: 1, ini: 0, cara: XG.asa.h, en: x => [SV.X(x), 204], de: px => (px - 30) / 12 }),
    meta: t => svMeta(t),
    dib(t, x, K, p, f) {
      const { X, Y } = SV, ver = x * f;
      let s = K.l(X(0), Y(0), X(24), Y(0), 'lm gr');
      for (let h = 0; h <= 24; h += 4) s += K.l(X(h), Y(0), X(h), Y(0) + 5, 'lm') + K.t(X(h), Y(0) + 18, h, 's tm');
      s += K.t(X(24), 16, 'horas', 's tm', 'end');
      s += K.l(X(0), Y(t.queda), X(24), Y(t.queda), 'lg d') + K.t(X(24), Y(t.queda) - 5, `quedan ${t.queda}`, 's tg', 'end');
      s += K.c(X(0), Y(t.dosis), 5, 'fA') + K.t(X(0) + 8, Y(t.dosis) - 6, t.dosis, 's ta', 'start');
      for (let h = t.T; h <= 24; h += t.T) s += K.l(X(h), Y(0) - 3, X(h), Y(0) + 3, 'la');
      s += K.l(X(x), Y(0), X(x), 30, 'la d');
      if (f) {
        s += curva(K, X, Y, h => svQueda(t, h), 0, Math.max(0.01, ver), 'la gr');
        for (let h = t.T; h <= ver + 1e-9; h += t.T) s += K.c(X(h), Y(svQueda(t, h)), 3.5, 'fA');
        s += K.c(X(ver), Y(svQueda(t, ver)), 6, f >= 1 ? (x === svMeta(t) ? 'fo' : 'fF') : 'fA');
        if (f >= 1) s += K.t(X(x) + 8, Y(svQueda(t, x)) - 10, N(svQueda(t, x)), 's ta', 'start');
      }
      return s;
    },
    falla: (t, x) => `A las ${x} h quedan ${N(svQueda(t, x))}, y se buscaban ${t.queda}: cuenta cuántas mitades hay de ${t.dosis} a ${t.queda}.`,
    cuenta: t => { const n = Math.log2(t.dosis / t.queda); return `${n} \\text{ mitades} \\cdot ${t.T}\\text{ h} = ${svMeta(t)}\\text{ h}`; },
  });

  // ------------------------------------------------------------------------------------ la feria y el puerto (lección 3)
  // Noria: aro, radios, focos y la cabina que importa en el ángulo g (grados contra el reloj, desde las 3).
  const rueda = (K, cx, cy, R, g, n = 8, reloj = 0) => {
    let s = K.l(cx - 18, cy + R + 14, cx, cy, 'lm gr') + K.l(cx + 18, cy + R + 14, cx, cy, 'lm gr');
    s += `<circle class="xl lm" cx="${K.n(cx)}" cy="${K.n(cy)}" r="${K.n(R)}"/>`;
    for (let i = 0; i < n; i++) {
      const [x, y] = K.at(cx, cy, R, g + i * 360 / n);
      s += K.l(cx, cy, x, y, 'lr');
      if (i) s += K.c(x, y, 3.2, `cv-foco${(i + Math.floor(reloj * 3)) % 3 ? '' : ' on'}`);
    }
    const [x, y] = K.at(cx, cy, R, g), sw = Math.sin(reloj * 2.2) * 2;
    return s + K.c(cx, cy, 5, 'fz') + K.l(x, y, x + sw, y + 7, 'lm') + K.r(x + sw - 8, y + 7, 16, 11, 'fA', 3);
  };

  // 1 · Predecir la cabina: dos alturas en dos tiempos. Al comprobar, la noria gira y la onda se dibuja al lado (dos mundos).
  const NP = { cx: 86, cy: 136, R: 70, piso: 220, gx: t => 176 + t * 1.25, gy: h => 220 - h * 7 };
  const npH = (p, t) => Math.round((p.c + p.r * Math.sin(2 * Math.PI * t / p.T)) * 1e6) / 1e6;
  XG.tacto('noria-predice', {
    guia: [['drag', 'Sube o baja los dos puntos de la gráfica. Al comprobar, la noria gira y la onda se dibuja sola.', { tile: '●', slot: 'altura' }]],
    ini: p => ({ a: p.c, b: p.c }), alto: () => 250, ms: 3600, vive: true, pie: 'Pon la altura que tendrá la cabina en cada tiempo.',
    asas: p => ['a', 'b'].map((k, i) => ({ k, min: 0, max: 24, paso: 1, cara: XG.asa.v, en: v => [NP.gx(p.ts[i]), NP.gy(v[k])], de: (x, y) => (220 - y) / 7 })),
    ok: (v, p) => v.a === npH(p, p.ts[0]) && v.b === npH(p, p.ts[1]),
    sol: p => ({ a: npH(p, p.ts[0]), b: npH(p, p.ts[1]) }),
    texto: p => p.ts.map(t => `${npH(p, t)} m a los ${t} s`).join(' y '),
    vivo: (v, p) => `a los ${p.ts[0]} s: ${v.a} m · a los ${p.ts[1]} s: ${v.b} m`,
    dib(v, K, p, f, mem) {
      const { gx, gy } = NP, tt = f * p.tmax, g = 360 * tt / p.T, rel = f ? 0 : (mem.reloj || 0);
      let s = K.r(0, NP.piso, 340, 30, 'su sn', 0) + K.l(0, NP.piso, 340, NP.piso, 'lm');
      s += rueda(K, NP.cx, NP.cy, NP.R, g, 8, rel);
      // La gráfica: alturas y tiempos.
      s += K.l(gx(0), NP.piso, gx(0), gy(24), 'lm') + K.l(gx(0), NP.piso, gx(p.tmax), NP.piso, 'lm');
      for (let h = 4; h <= 24; h += 4) s += K.l(gx(0) - 3, gy(h), gx(p.tmax), gy(h), 'lr') + K.t(gx(0) - 6, gy(h) + 4, h, 's tm', 'end');
      for (let t = 40; t <= p.tmax; t += 40) s += K.t(gx(t), NP.piso + 16, t, 's tm');
      s += K.t(gx(p.tmax), NP.piso + 28, 's', 's tm', 'end');
      p.ts.forEach(t => { s += K.l(gx(t), NP.piso, gx(t), gy(24), 'lg d') + K.t(gx(t), gy(24) - 6, `${t} s`, 's tg'); });
      if (f) {
        const [cx, cy] = K.at(NP.cx, NP.cy, NP.R, g);
        s += curva(K, gx, gy, t => npH(p, t), 0, Math.max(0.5, tt), 'la gr', 0, 24, 96) + K.l(cx, cy, gx(tt), gy(npH(p, tt)), 'lr d');
        p.ts.forEach((t, i) => { if (tt >= t) s += K.c(gx(t), gy(npH(p, t)), 6, [v.a, v.b][i] === npH(p, t) ? 'fo' : 'fF'); });
      } else s += K.c(gx(0), gy(p.c), 4, 'fA');
      return s;
    },
    aviso(v, p) {
      const i = v.a !== npH(p, p.ts[0]) ? 0 : 1, t = p.ts[i], k = Math.floor(t / p.T), r = t - k * p.T;
      const donde = { 0: 'otra vez a la altura del centro, subiendo', 0.25: 'en lo más alto', 0.5: 'a la altura del centro, bajando', 0.75: 'en lo más bajo' }[r / p.T] || `a ${N(r / p.T)} de vuelta`;
      return `A los ${t} s ya dio ${k} vuelta${k === 1 ? '' : 's'} (${k * p.T} s) y le sobran ${r} s: queda ${donde}.`;
    },
    bien: (v, p) => `${p.ts.map(t => `${t} = ${Math.floor(t / p.T)} · ${p.T} + ${t % p.T}`).join('; ')}. Lo que sobra decide dónde está: ${npH(p, p.ts[0])} m y ${npH(p, p.ts[1])} m.`,
    lee: (v, p) => `$h = ${p.c} + ${p.r}\\operatorname{sen}\\left(\\tfrac{360°}{${p.T}}\\,t\\right)$`,
  });
  vivo('noria-predice');

  // 2 · La marea del puerto: se arman la línea media y la primera marea alta para que suba, baje y se repita como se dice.
  const MP = { X: t => 36 + t * 11.75, Y: y => 204 - y * 11.4 };
  const mpSol = p => ({ m: (p.max + p.min) / 2, cx: p.medio / 2, cy: p.max });
  XG.tacto('marea-puerto', {
    guia: [['drag', 'Arrastra la cresta de la ola (a lo ancho y a lo alto) y, a la derecha, la línea media.', { tile: '●', slot: 'marea' }]],
    ini: () => ({ m: 5, cx: 2, cy: 9 }), alto: () => 232, ms: 1600, pie: 'Arma la marea: su línea media y su primera marea alta.',
    asas: () => [
      { k: ['cx', 'cy'], min: [1, 1], max: [6, 14], paso: [0.5, 1], cara: XG.asa.xy, en: v => [MP.X(v.cx), MP.Y(v.cy)], de: (x, y) => [(x - 36) / 11.75, (204 - y) / 11.4], limita: v => v.cy > v.m },
      { k: 'm', min: 0, max: 13, paso: 1, cara: XG.asa.v, en: v => [MP.X(24), MP.Y(v.m)], de: (x, y) => (204 - y) / 11.4, limita: v => v.cy > v.m },
    ],
    ok: (v, p) => { const s = mpSol(p); return v.m === s.m && v.cx === s.cx && v.cy === s.cy; },
    sol: mpSol, texto: p => { const s = mpSol(p); return `línea media ${s.m} m, amplitud ${s.cy - s.m} m y periodo ${4 * s.cx} h`; },
    vivo: v => `línea media ${v.m} m · marea alta a las ${N(v.cx)} h`,
    dib(v, K, p, f) {
      const { X, Y } = MP, fn = t => v.m + (v.cy - v.m) * Math.sin(2 * Math.PI * t / (4 * v.cx));
      let s = '';
      for (let y = 2; y <= 14; y += 2) s += K.l(X(0), Y(y), X(24), Y(y), 'lr') + K.t(X(0) - 6, Y(y) + 4, y, 's tm', 'end');
      s += K.l(X(0), Y(0), X(24), Y(0), 'lm gr');
      for (let t = 0; t <= 24; t += 6) s += K.t(X(t), Y(0) + 16, `${t} h`, 's tm');
      // El agua bajo la ola y la ola.
      const pts = []; for (let i = 0; i <= 96; i++) { const t = 24 * i / 96; pts.push([X(t), Y(lim(fn(t), 0, 14))]); }
      s += K.p([[X(0), Y(0)], ...pts, [X(24), Y(0)]], 'ag') + K.pl(pts, 'la gr');
      s += K.l(X(0), Y(v.m), X(24), Y(v.m), 'lm d');
      if (f) {
        const lo = 2 * v.m - v.cy;
        s += K.f(f, K.t(X(v.cx), Y(v.cy) - 18, `alta: ${v.cy} m`, 's ta') + (lo >= 0 ? K.t(X(3 * v.cx), Y(lo) + 20, `baja: ${N(lo)} m`, 's ta') : K.t(X(3 * v.cx), Y(0) - 8, `baja: ${N(lo)} m`, 's tf'))
          + K.cota(X(v.cx), 22, X(Math.min(24, 3 * v.cx)), 22, `de alta a baja: ${N(2 * v.cx)} h`, 'ta'));
      }
      return s;
    },
    aviso(v, p) {
      const lo = 2 * v.m - v.cy;
      if (v.cy !== p.max) return `Tu marea alta llega a ${v.cy} m, y el agua sube hasta ${p.max} m.`;
      if (lo !== p.min) return `La línea media está a mitad de camino entre alta y baja: con la tuya, la marea baja queda en ${N(lo)} m, no en ${p.min}.`;
      return `De tu marea alta a la baja pasan ${N(2 * v.cx)} h y debían pasar ${p.medio}: de alta a baja es medio periodo.`;
    },
    bien: (v, p) => { const s = mpSol(p); return `Línea media (${p.max} + ${p.min}) ÷ 2 = ${s.m}, amplitud ${s.cy - s.m}. De alta a baja hay medio periodo: el periodo es ${2 * p.medio} h y la primera alta llega a las ${s.cx} h.`; },
  });

  // 3 · La cabina bajando: dos lugares de la rueda están a la misma altura; el sentido del giro decide cuál.
  const CB = { cx: 128, cy: 120, R: 76, piso: 214, u: 9.5, rx: 266 };
  const cbH = (p, g) => p.c + p.r * Math.sin(rad(g));
  const cbSol = p => { for (let g = 0; g < 360; g += 15) { const baja = Math.cos(rad(g)) < 0; if (Math.abs(cbH(p, g) - p.y) < 1e-9 && baja === (p.va === 'baja')) return g; } return 0; };
  XG.tacto('cabina-bajando', {
    guia: [['turn', 'Arrastra la cabina alrededor de la rueda. La rueda gira contra el reloj.', { tile: '●', slot: 'cabina' }]],
    ini: () => ({ g: 0 }), alto: () => 236, ms: 1400, pie: 'Lleva la cabina al lugar pedido.',
    asas: () => [{ k: 'g', min: 0, max: 345, paso: 15, cara: XG.asa.punto, r: 11, en: v => XPK.at(CB.cx, CB.cy, CB.R, v.g), de: (x, y) => (Math.atan2(CB.cy - y, x - CB.cx) * 180 / Math.PI + 360) % 360 }],
    ok: (v, p) => v.g === cbSol(p), sol: p => ({ g: cbSol(p) }), texto: p => `a ${cbSol(p)}°`,
    dib(v, K, p, f) {
      const Y = h => CB.piso - h * CB.u;
      let s = K.r(0, CB.piso, 340, 22, 'su sn', 0) + K.l(0, CB.piso, 340, CB.piso, 'lm');
      s += rueda(K, CB.cx, CB.cy, CB.R, v.g, 8);
      s += K.arc(CB.cx, CB.cy, CB.R + 16, 20, 62, 'la') + K.ar(...K.at(CB.cx, CB.cy, CB.R + 16, 56), ...K.at(CB.cx, CB.cy, CB.R + 16, 68), 'la');
      // La regla de alturas, con marcas cada 2 m y solo tres rótulos.
      s += K.l(CB.rx, CB.piso, CB.rx, Y(18), 'lm');
      for (let h = 0; h <= 18; h += 2) s += K.l(CB.rx - 4, Y(h), CB.rx + 4, Y(h), 'lm');
      [[0, 'suelo'], [p.c, 'centro'], [p.c + p.r, 'arriba']].forEach(([h, et]) => { s += K.t(CB.rx + 8, Y(h) + 4, et, 's tm', 'start'); });
      const [x, y] = K.at(CB.cx, CB.cy, CB.R, v.g);
      s += K.l(x, y, CB.rx, y, 'lr d') + K.c(CB.rx, y, 3.5, 'fA');
      if (f) {
        const ta = [-Math.sin(rad(v.g)), -Math.cos(rad(v.g))];
        s += K.f(f, K.ar(x, y, x + ta[0] * 30, y + ta[1] * 30, 'lg gr') + K.t(CB.rx - 8, y - 8, `${N(cbH(p, v.g))} m`, 's ta', 'end') + K.l(CB.cx, CB.cy, x, y, 'la'));
      }
      return s;
    },
    aviso(v, p) {
      const h = cbH(p, v.g);
      if (Math.abs(h - p.y) > 1e-9) return `A ${v.g}° la altura es ${p.c} + ${p.r} · sen ${v.g}° = ${N(h)} m, no ${p.y}.`;
      return `A ${v.g}° está a ${p.y} m, pero ${Math.cos(rad(v.g)) > 0 ? 'subiendo: todavía no ha pasado por arriba' : 'bajando'}. Busca el otro lugar con la misma altura.`;
    },
    bien: (v, p) => `Está ${p.y - p.c} m por encima del centro, con un radio de ${p.r}: sen θ = ${N((p.y - p.c) / p.r)}. Eso pasa a ${180 - cbSol(p)}° (subiendo) y a ${cbSol(p)}° (bajando, después de la cima).`,
  });

  // 4 · El tambor registrador: la manivela pinta una onda. Se ajustan su radio (la amplitud) y lo que tarda una vuelta (el
  // periodo) hasta que el trazo caiga sobre el registro gris. Cada corrida deja su trazo.
  const TR = { x0: 116, tu: 8.75, mid: 110, au: 11, cx: 56, rail: [122, 310], ry: 214 };
  const trX = t => TR.x0 + t * TR.tu;
  const trR = (p, per) => TR.rail[0] + (per - p.Tmin) / (p.Tmax - p.Tmin) * (TR.rail[1] - TR.rail[0]);
  const trazo = (K, A, per, hasta, cls) => curva(K, trX, y => TR.mid - y * TR.au, t => A * Math.sin(2 * Math.PI * t / per), 0, hasta, cls, -6.3, 6.3, 120);
  XG.ensayo('tambor-registro', {
    guia: [['drag', 'Ajusta el borde de la manivela y la marca de abajo; toca ▶ y el tambor pinta tu onda.', { tile: '●', slot: 'manivela' }]],
    pie: 'Ajusta la manivela y lo que tarda una vuelta; luego pinta.', alto: () => 240, ms: 2600,
    lanza: () => [34, 214],
    ini: () => ({ A: 1, T: 2 }),
    asas: p => [
      { k: 'A', min: 1, max: 6, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [TR.cx + v.A * 8, TR.mid], de: x => (x - TR.cx) / 8 },
      { k: 'T', min: p.Tmin, max: p.Tmax, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [trR(p, v.T), TR.ry], de: x => p.Tmin + (x - TR.rail[0]) / (TR.rail[1] - TR.rail[0]) * (p.Tmax - p.Tmin) },
    ],
    logra: (v, p) => v.A === p.A && v.T === p.T,
    resultado: (v, p) => `Tu trazo ${v.A === p.A ? 'llega a la misma altura' : v.A > p.A ? 'sube más' : 'sube menos'} y ${v.T === p.T ? 'se repite al mismo ritmo' : v.T < p.T ? 'se repite más rápido' : 'se repite más lento'} que el registro.`,
    sol: p => ({ A: p.A, T: p.T }), texto: p => `amplitud ${p.A} y periodo ${p.T}`,
    aviso: () => 'La amplitud va de la línea del centro a una cresta, no de cresta a valle; el periodo va de una cresta a la siguiente, no a un valle.',
    bien: (v, p) => `La cresta está ${p.A} por encima del centro: amplitud ${p.A}. De cresta a cresta hay ${p.T}: ese es el periodo.`,
    lee: v => `$y = ${T(v.A)}\\operatorname{sen}\\left(\\tfrac{360°}{${v.T}}\\,t\\right)$`,
    dib(v, K, p, t, mem) {
      let s = K.r(TR.x0 - 6, 36, 222, 148, 'fc', 4);
      for (let q = 0; q <= 24; q++) s += K.l(trX(q), 38, trX(q), 182, q % 4 ? 'lr' : 'lm');
      for (let a = -6; a <= 6; a++) s += K.l(TR.x0 - 6, TR.mid - a * TR.au, TR.x0 + 216, TR.mid - a * TR.au, a ? 'lr' : 'lm');
      for (let q = 0; q <= 24; q += 4) s += K.t(trX(q), 30, q, 's tm');
      s += trazo(K, p.A, p.T, 24, 'lm gr d');
      mem.rastros.forEach(r => { s += trazo(K, r.v.A, r.v.T, 24, 'lf rastro'); });
      // La manivela: un disco que gira; su borde es la amplitud.
      const g = t > 0 ? 360 * 24 * t / v.T : 0, [hx, hy] = K.at(TR.cx, TR.mid, v.A * 8, g);
      s += `<circle class="xl lm" cx="${TR.cx}" cy="${TR.mid}" r="${K.n(v.A * 8)}"/>` + K.c(TR.cx, TR.mid, 3, 'fz') + K.l(TR.cx, TR.mid, hx, hy, 'la');
      s += K.t(TR.cx, 30, 'manivela', 's tm');
      if (t > 0) s += trazo(K, v.A, v.T, 24 * t, 'la gr') + K.l(hx, hy, trX(24 * t), TR.mid - v.A * TR.au * Math.sin(2 * Math.PI * 24 * t / v.T), 'lr d');
      s += K.l(TR.rail[0], TR.ry, TR.rail[1], TR.ry, 'lm gr') + K.t(TR.rail[0] - 4, TR.ry - 14, 'una vuelta tarda', 's tm', 'start');
      for (let q = p.Tmin; q <= p.Tmax; q++) s += K.l(trR(p, q), TR.ry - 3, trR(p, q), TR.ry + 3, 'lm') + (q % 4 ? '' : K.t(trR(p, q), TR.ry + 18, q, 's tm'));
      return s;
    },
  });

  // 5 · Dos norias: periodos distintos, las dos cabinas abajo al empezar. ¿Cuándo vuelven a estar abajo a la vez?
  const DN = { a: [92, 104, 60], b: [246, 116, 46], x0: 34, x1: 274, y: 214 };
  const dnX = (p, t) => DN.x0 + t / p.tmax * (DN.x1 - DN.x0);
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  const dnSol = p => p.T1 * p.T2 / mcd(p.T1, p.T2);
  const vueltas = (t, per) => N(t / per);
  XG.ensayo('dos-norias', {
    guia: [['drag', 'Mueve la marca del tiempo y toca ▶: las dos norias giran ese tiempo.', { tile: '●', slot: 'segundos' }]],
    pie: 'Busca cuándo vuelven a estar las dos cabinas abajo a la vez.', alto: () => 240, ms: 2600, vive: true,
    lanza: () => [312, 214],
    ini: () => ({ t: 0 }),
    asas: p => [{ k: 't', min: 0, max: p.tmax, paso: 3, teclaH: true, cara: XG.asa.h, en: v => [dnX(p, v.t), DN.y], de: x => (x - DN.x0) / (DN.x1 - DN.x0) * p.tmax }],
    logra: (v, p) => v.t === dnSol(p),
    resultado: (v, p) => `A los ${v.t} s la grande dio ${vueltas(v.t, p.T1)} vueltas y la pequeña ${vueltas(v.t, p.T2)}.`,
    sol: p => ({ t: dnSol(p) }), texto: p => `a los ${dnSol(p)} s`,
    aviso: (v, p) => `Cada cabina está abajo en los múltiplos de su periodo: ${p.T1}, ${2 * p.T1}, ${3 * p.T1}… y ${p.T2}, ${2 * p.T2}… Busca el primero que esté en las dos listas.`,
    bien: (v, p) => `La grande está abajo cada ${p.T1} s y la pequeña cada ${p.T2} s: la primera vez que coinciden es a los ${dnSol(p)} s (${dnSol(p) / p.T1} y ${dnSol(p) / p.T2} vueltas).`,
    lee: (v, p) => `$\\tfrac{${v.t}}{${p.T1}} = ${T(v.t / p.T1)} \\text{ y } \\tfrac{${v.t}}{${p.T2}} = ${T(v.t / p.T2)}$`,
    dib(v, K, p, t, mem) {
      const tt = v.t * t, rel = t > 0 ? 0 : (mem.reloj || 0);
      let s = K.r(0, 182, 340, 8, 'su sn', 0);
      [[DN.a, p.T1, 'grande'], [DN.b, p.T2, 'pequeña']].forEach(([[cx, cy, R], per, et], i) => {
        s += rueda(K, cx, cy, R, 270 + 360 * tt / per, 8, rel + i);
        s += K.t(cx, cy - R - 12, `${et}: ${per} s por vuelta`, 's tm');
        if (t >= 1) { const ab = Math.abs(tt / per - Math.round(tt / per)) < 1e-9; s += K.t(cx, 200, ab ? 'abajo' : 'no está abajo', ab ? 's to' : 's tf'); }
      });
      s += K.t(170, 64, `${Math.round(t > 0 ? tt : v.t)} s`, 'ta');
      s += regla(K, DN.x0, DN.x1, DN.y, 0, p.tmax, 3, 's', q => q % 12 === 0);
      mem.rastros.forEach(r => { s += K.c(dnX(p, r.v.t), DN.y, 4, 'fM rastro'); });
      return s;
    },
  });

  // 6 · Vueltas de más: la rueda gira más de una vuelta; sobre la onda de una sola vuelta se marca dónde queda la cabina.
  const VM = { X: s => 40 + s * 7.5, mid: 124, A: 66 };
  const vmY = (p, s) => VM.mid - VM.A * Math.sin(2 * Math.PI * s / p.T);
  XG.tacto('vueltas-de-mas', {
    guia: [['drag', 'Desliza el punto por la onda de una vuelta hasta donde queda la cabina.', { tile: '●', slot: 'onda' }]],
    ini: () => ({ s: 0 }), alto: () => 222, ms: 1600, pie: 'Desliza el punto por la onda de una vuelta.',
    asas: p => [{ k: 's', min: 0, max: p.T - 3, paso: 3, teclaH: true, cara: XG.asa.punto, en: v => [VM.X(v.s), vmY(p, v.s)], de: x => (x - 40) / 7.5 }],
    ok: (v, p) => v.s === p.gira % p.T, sol: p => ({ s: p.gira % p.T }), texto: p => `${p.gira % p.T} s dentro de la vuelta`,
    vivo: v => `${v.s} s dentro de la vuelta`,
    dib(v, K, p, f) {
      const X = VM.X;
      let s = K.l(X(0), VM.mid, X(p.T), VM.mid, 'lm d') + K.t(X(p.T) + 4, VM.mid + 4, 'centro', 's tm', 'start');
      for (let q = 0; q <= p.T; q += 9) s += K.l(X(q), 196, X(q), 200, 'lm') + K.t(X(q), 214, `${q} s`, 's tm');
      s += K.l(X(0), 198, X(p.T), 198, 'lm') + curva(K, X, y => y, q => vmY(p, q), 0, p.T, 'la gr', -1e9, 1e9, 72);
      s += K.cota(X(0), 30, X(p.T), 30, 'una vuelta', 'tm');
      // La rueda pequeña repite el lugar del punto.
      const [wx, wy] = XPK.at(300, 64, 22, 360 * v.s / p.T);
      s += '<circle class="xl lm" cx="300" cy="64" r="22"/>' + K.l(300, 64, wx, wy, 'lr') + K.c(wx, wy, 5, 'fA');
      if (f) s += K.f(f, K.t(170, 182, `${p.gira} = ${Math.floor(p.gira / p.T)} · ${p.T} + ${p.gira % p.T}`, 'ta') + K.c(X(p.gira % p.T), vmY(p, p.gira % p.T), 9, 'fn lo'));
      return s;
    },
    aviso: (v, p) => `${p.gira} s son ${Math.floor(p.gira / p.T)} vueltas completas y ${p.gira % p.T} s más; tu punto está en ${v.s} s de la vuelta.`,
    bien: (v, p) => `Las vueltas completas la dejan donde salió: solo cuentan los ${p.gira % p.T} s que sobran, ${N((p.gira % p.T) / p.T)} de vuelta.`,
  });

  // 7 · En movimiento: la boya. Se sube o baja la bandera a la altura que tendrá la boya en el tiempo pedido; al soltarla, el mar
  // corre ese tiempo y la boya sube y baja.
  const BY = { bx: 70, Y: y => 196 - y * 15, gx0: 140, gx1: 330 };
  const byH = (t, s) => { const m = (t.lo + t.hi) / 2, A = (t.hi - t.lo) / 2, a = 2 * Math.PI * s / t.T; return m + A * (t.sale === 'arriba' ? Math.cos(a) : Math.sin(a)); };
  const byMeta = t => Math.round(byH(t, t.t));
  XG.suelta('boya-tiempo', {
    guia: [['drag', 'Sube o baja la bandera a la altura que crees y suéltala: el mar corre ese tiempo.', { tile: '●', slot: 'altura' }]],
    alto: 226, ms: 2400, pie: 'Pon la bandera a la altura de la boya y suéltala.',
    asa: t => ({ min: 0, max: 10, paso: 1, ini: Math.round((t.lo + t.hi) / 2), cara: XG.asa.v, en: x => [BY.bx + 36, BY.Y(x)], de: (px, py) => (196 - py) / 15 }),
    meta: t => byMeta(t),
    dib(t, x, K, p, f) {
      const { Y } = BY, tt = t.t * f, h = byH(t, tt), gX = q => BY.gx0 + q / t.t * (BY.gx1 - BY.gx0);
      let s = '';
      for (let y = 0; y <= 10; y += 2) s += K.l(26, Y(y), 34, Y(y), 'lm') + K.t(22, Y(y) + 4, y, 's tm', 'end');
      // El mar: una ola que avanza con el tiempo.
      const ola = []; for (let i = 0; i <= 40; i++) ola.push([i * 8.5, Y(h) + 4 * Math.sin(i * 0.6 - tt * 1.3)]);
      s += K.p([[0, 222], ...ola, [340, 222]], 'ag') + K.pl(ola, 'la');
      s += K.l(BY.bx, Y(h) - 18, BY.bx, Y(h), 'lm') + K.r(BY.bx - 11, Y(h) - 4, 22, 14, 'fF', 6) + K.p([[BY.bx, Y(h) - 18], [BY.bx + 10, Y(h) - 14], [BY.bx, Y(h) - 10]], 'fG');
      s += K.l(BY.bx + 36, Y(0), BY.bx + 36, Y(10), 'lr d');
      if (!f) s += K.l(BY.bx - 16, Y(byH(t, 0)), BY.bx + 16, Y(byH(t, 0)), 'lg') + K.t(BY.bx - 20, Y(byH(t, 0)) + 4, 'sale', 's tg', 'end');
      // La gráfica de altura contra tiempo, que se dibuja mientras corre.
      s += K.l(BY.gx0, Y(0), BY.gx1, Y(0), 'lm') + K.t(BY.gx1, Y(0) + 16, `${t.t} s`, 's tm', 'end') + K.t(BY.gx0, Y(0) + 16, '0', 's tm');
      if (f) s += curva(K, gX, Y, q => byH(t, q), 0, Math.max(0.01, tt), 'la gr', 0, 10, 80) + K.c(gX(tt), Y(h), 4, 'fA');
      if (f >= 1) s += K.c(BY.bx + 36, Y(x), 6, x === byMeta(t) ? 'fo' : 'fF');
      return s;
    },
    falla: (t, x) => { const k = Math.floor(t.t / t.T), r = t.t - k * t.T; return `A los ${t.t} s la boya está en ${byMeta(t)} m, no en ${x}: son ${k} oscilaciones completas y ${r} s más.`; },
    cuenta: t => { const k = Math.floor(t.t / t.T), r = t.t - k * t.T; return `${t.t} = ${k} \\cdot ${t.T} + ${r} \\;\\Rightarrow\\; ${byMeta(t)}\\text{ m}`; },
  });

  // ------------------------------------------------------------------------------------- la mesa de recortes (lección 4)
  const plano = (K, X, Y, x0, x1, y0, y1) => {
    let s = '';
    for (let x = Math.ceil(x0); x <= x1; x++) s += K.l(X(x), Y(y0), X(x), Y(y1), x ? 'lr' : 'lm');
    for (let y = Math.ceil(y0); y <= y1; y++) s += K.l(X(x0), Y(y), X(x1), Y(y), y ? 'lr' : 'lm');
    return s;
  };

  // 1 · Recortar la gráfica: se mueven las dos tijeras para que el pedazo cumpla dos condiciones de dominio y rango a la vez.
  const TG = { X: x => 170 + (x - 1) * 34, Y: y => 134 - y * 8.6, ry: 212 };
  const tgF = x => (x - 1) ** 2 - 4;
  const tgRango = v => { const lo = v.a <= 1 && v.b >= 1 ? -4 : Math.min(tgF(v.a), tgF(v.b)); return [lo, Math.max(tgF(v.a), tgF(v.b))]; };
  XG.tacto('tijera-grafica', {
    guia: [['drag', 'Corre las dos tijeras por el riel: lo que queda entre ellas es el pedazo de la gráfica.', { tile: '●', slot: 'tijera' }]],
    ini: () => ({ a: -3, b: 5 }), alto: () => 236, ms: 1500, pie: 'Corre las tijeras para recortar la gráfica.',
    asas: () => ['a', 'b'].map(k => ({ k, min: -3, max: 5, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [TG.X(v[k]), TG.ry], de: x => (x - 170) / 34 + 1, limita: v => v.a < v.b })),
    ok: v => { const [lo, hi] = tgRango(v); return v.a > 0 && lo === -3 && hi === 5; },
    sol: () => ({ a: 2, b: 4 }), texto: () => 'dominio de 2 a 4',
    vivo: v => `de x = ${N(v.a)} a x = ${N(v.b)}`,
    dib(v, K, p, f) {
      const { X, Y } = TG;
      let s = plano(K, X, Y, -3, 5, -4, 12);
      for (let x = -2; x <= 4; x += 2) s += K.t(X(x), Y(0) + 14, N(x), 's tm');
      for (let y = -4; y <= 12; y += 4) if (y) s += K.t(X(0) - 6, Y(y) + 4, N(y), 's tm', 'end');
      s += curva(K, X, Y, tgF, -3, 5, 'lm d', -5, 13, 64) + curva(K, X, Y, tgF, v.a, v.b, 'la gr', -5, 13, 64);
      // Las tijeras: un corte punteado de arriba abajo y el riel.
      s += K.l(X(-3), TG.ry, X(5), TG.ry, 'lm gr');
      [v.a, v.b].forEach(x => { s += K.l(X(x), Y(12) - 4, X(x), TG.ry - 12, 'lf d'); });
      if (f) {
        const [lo, hi] = tgRango(v);
        s += K.f(f, K.r(X(-3) - 18, Y(hi), 7, Math.max(2, Y(lo) - Y(hi)), 'fg', 2) + K.t(X(-3) - 2, Y(hi) - 4, N(hi), 's tg', 'start') + K.t(X(-3) - 2, Y(lo) + 14, N(lo), 's tg', 'start')
          + K.r(X(v.a), TG.ry - 22, X(v.b) - X(v.a), 6, 'fa', 2));
      }
      return s;
    },
    aviso(v) {
      const [lo, hi] = tgRango(v);
      if (v.a <= 0) return `Tu pedazo empieza en x = ${N(v.a)}: el dominio debe tener solo x positivas.`;
      if (lo === -4) return 'Tu pedazo incluye el vértice (1, −4): baja hasta −4. Hay que dejarlo afuera.';
      return `Tu pedazo va de ${N(lo)} a ${N(hi)} de alto; el rango debía ir de −3 a 5.`;
    },
    bien: () => 'Para no bajar de −3 hay que dejar el vértice afuera; del lado positivo, f(2) = −3 y f(4) = 5: el dominio queda de 2 a 4.',
  });

  // 2 · La máquina que se atasca: entran dos fichas; la máquina saca su resultado o se atasca (raíz de un negativo o ÷ 0).
  const MA = { x0: 30, x1: 270, y: 208 };
  const maX = x => MA.x0 + (x + 2) / 12 * (MA.x1 - MA.x0);
  const maSale = x => (3 * x - 12 < 0 ? 'raiz' : x === 5 ? 'cero' : 'sale');
  const maSol = () => { let a = -2; while (maSale(a) !== 'sale') a++; let b = a + 1; while (maSale(b) === 'sale') b++; return { a, b }; };
  const maDice = x => ({ raiz: 'atascó la raíz', cero: 'atascó la división', sale: `salió con ${N(Math.sqrt(3 * x - 12) / (x - 5))}` }[maSale(x)]);
  XG.ensayo('maquina-atasca', {
    guia: [['drag', 'Lleva la ficha verde y la roja por la regla y toca ▶: las dos entran a la máquina.', { tile: '●', slot: 'entrada' }]],
    pie: 'Pon las dos fichas y lánzalas a la máquina.', alto: () => 240, ms: 2400,
    lanza: () => [312, 208],
    ini: () => ({ a: 0, b: 8 }),
    asas: () => ['a', 'b'].map(k => ({ k, min: -2, max: 10, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [maX(v[k]), MA.y], de: x => (x - MA.x0) / (MA.x1 - MA.x0) * 12 - 2, limita: v => v.a !== v.b })),
    logra: v => { const s = maSol(); return v.a === s.a && v.b === s.b; },
    resultado: v => `La verde (${N(v.a)}) ${maDice(v.a)}; la roja (${N(v.b)}) ${maDice(v.b)}.`,
    sol: () => maSol(), texto: () => { const s = maSol(); return `verde en ${s.a} y roja en ${s.b}`; },
    aviso: () => 'Dentro de la raíz no puede haber negativos: 3x − 12 ≥ 0. Y abajo no puede quedar 0. Busca dónde empieza a salir y qué entrada se salta después.',
    bien: () => { const s = maSol(); return `3x − 12 ≥ 0 pide x ≥ 4: la menor entrada entera es ${s.a}. Después, solo x = ${s.b} hace 0 el denominador.`; },
    dib(v, K, p, t, mem) {
      let s = K.r(110, 34, 120, 70, 'fc', 10) + K.t(170, 62, 'raíz de (3x − 12)', 's tm') + K.l(132, 70, 208, 70, 'lm') + K.t(170, 90, 'x − 5', 's tm');
      s += K.p([[150, 104], [190, 104], [180, 120], [160, 120]], 'fz') + K.t(170, 24, 'la máquina', 's tm');
      s += regla(K, MA.x0, MA.x1, MA.y, -2, 10, 1, '', q => q % 2 === 0);
      const sube = Math.min(1, t * 2), sale = Math.max(0, t * 2 - 1);
      [['a', 'fo'], ['b', 'ff']].forEach(([k, cls], i) => {
        const x0 = maX(v[k]), y0 = MA.y - 26, x = x0 + (160 + i * 20 - x0) * sube, y = y0 + (122 - y0) * sube;
        if (t > 0 && t < 0.5) s += K.c(x, y, 9, cls) + K.t(x, y + 4, N(v[k]), 's');
        else if (!t) s += K.c(x0, y0, 9, cls) + K.t(x0, y0 + 4, N(v[k]), 's');
        if (sale > 0) {
          const ok = maSale(v[k]) === 'sale', yy = 142 + i * 24;
          s += K.f(sale, K.r(70, yy - 13, 200, 20, ok ? 'fo' : 'ff', 5) + K.t(170, yy + 2, `${N(v[k])}: ${maDice(v[k])}`, 's'));
        }
      });
      mem.rastros.forEach(r => { s += K.c(maX(r.v.a), MA.y, 3.5, 'fM rastro') + K.c(maX(r.v.b), MA.y, 3.5, 'fM rastro'); });
      return s;
    },
  });

  // 3 · El vértice con condiciones: y = (x − h)² + k. Se mueve el vértice; solo se ve la curva cerca de él hasta comprobar.
  const VC = { X: x => 170 + x * 30, Y: y => 170 - y * 13 };
  XG.tacto('vertice-condiciones', {
    guia: [['drag', 'Arrastra el vértice de la parábola: a lo ancho y a lo alto.', { tile: '●', slot: 'vértice' }]],
    ini: () => ({ h: -2, k: 3 }), alto: () => 236, ms: 1500, pie: 'Arrastra el vértice hasta que se cumplan las tres condiciones.',
    asas: () => [{ k: ['h', 'k'], min: [-4, -4], max: [4, 6], paso: 1, cara: XG.asa.xy, en: v => [VC.X(v.h), VC.Y(v.k)], de: (x, y) => [(x - 170) / 30, (170 - y) / 13] }],
    ok: v => v.k === 1 && v.h * v.h + v.k === 5 && v.h > 0,
    sol: () => ({ h: 2, k: 1 }), texto: () => 'vértice en (2, 1)',
    vivo: v => `vértice en (${N(v.h)}, ${N(v.k)})`,
    dib(v, K, p, f) {
      const { X, Y } = VC, fn = x => (x - v.h) ** 2 + v.k, w = 1 + f * 4;
      let s = plano(K, X, Y, -5, 5, -4, 10);
      for (let x = -4; x <= 4; x += 2) if (x) s += K.t(X(x), Y(0) + 14, N(x), 's tm');
      for (let y = -4; y <= 10; y += 2) if (y) s += K.t(X(0) - 6, Y(y) + 4, N(y), 's tm', 'end');
      s += curva(K, X, Y, fn, Math.max(-5, v.h - w), Math.min(5, v.h + w), 'la gr', -5, 10.5, 60);
      s += K.l(X(-5), Y(v.k), X(5), Y(v.k), 'lr d');
      if (f) {
        const c = fn(0);
        s += K.f(f, (c <= 10.5 ? K.c(X(0), Y(c), 6, c === 5 ? 'fo' : 'fF') + K.t(X(0) + 10, Y(c) - 6, `corta en ${N(c)}`, 's ta', 'start') : K.t(X(0) + 10, 30, `corta en ${N(c)}`, 's tf', 'start'))
          + K.r(X(-5) + 2, Y(10), 6, Math.max(0, Y(v.k) - Y(10)), 'fg', 2) + K.t(X(-5) + 12, Y(v.k) + 16, `rango desde ${N(v.k)}`, 's tg', 'start'));
      }
      return s;
    },
    aviso(v) {
      if (v.k !== 1) return `El rango empieza en la altura del vértice: el tuyo está a ${N(v.k)}, y el rango debía empezar en 1.`;
      if (v.h * v.h + v.k !== 5) return `Con el vértice en x = ${N(v.h)}, la curva corta el eje y en ${N(v.h * v.h + v.k)}, no en 5.`;
      return 'Corta en 5 y su rango empieza en 1, pero el vértice quedó a la izquierda del eje y.';
    },
    bien: () => 'El rango empieza en el vértice: k = 1. En x = 0 vale h² + 1 = 5, así que h² = 4; a la derecha, h = 2.',
  });

  // 4 · La lámpara: proyecta el pedazo de curva sobre la pared; su sombra es el rango. Se arrastra el final de la curva y se
  // enciende la lámpara para ver la sombra.
  const LR = { X: x => 92 + x * 36, Y: y => 206 - y * 9.5 };
  const lrF = x => (x - 2) ** 2 + 1;
  const lrRango = b => [b >= 2 ? 1 : lrF(b), Math.max(lrF(0), lrF(b))];
  XG.ensayo('lampara-rango', {
    guia: [['drag', 'Arrastra el final de la curva y toca la lámpara ▶: en la pared aparece su sombra.', { tile: '●', slot: 'curva' }]],
    pie: 'Arrastra el final de la curva y enciende la lámpara.', alto: () => 236, ms: 2000,
    lanza: () => [314, 30],
    ini: () => ({ b: 0.5 }),
    asas: () => [{ k: 'b', min: 0.5, max: 5.5, paso: 0.5, teclaH: true, cara: XG.asa.punto, en: v => [LR.X(v.b), LR.Y(lrF(v.b))], de: x => (x - 92) / 36 }],
    logra: (v, p) => { const [lo, hi] = lrRango(v.b); return hi - lo === p.mide; },
    resultado: v => { const [lo, hi] = lrRango(v.b); return `La sombra va de ${N(lo)} a ${N(hi)}: mide ${N(hi - lo)}.`; },
    sol: p => ({ b: 2 + Math.sqrt(p.mide) }), texto: p => `hasta x = ${2 + Math.sqrt(p.mide)}`,
    aviso: () => 'La sombra empieza en el punto más bajo de la curva, que no es el de x = 0: es el vértice. Y termina en el más alto.',
    bien: (v, p) => `La sombra va del vértice, a altura 1, hasta f(${v.b}) = ${lrF(v.b)}: mide ${p.mide}.`,
    lee: v => `$f(${T(v.b)}) = (${T(v.b)} - 2)^2 + 1 = ${T(lrF(v.b))}$`,
    dib(v, K, p, t, mem) {
      const { X, Y } = LR;
      let s = K.r(66, Y(18), 14, Y(0) - Y(18), 'fz', 2) + K.t(73, Y(18) - 6, 'pared', 's tm');
      for (let y = 0; y <= 18; y += 2) s += K.l(X(0), Y(y), X(6), Y(y), 'lr') + (y % 4 ? '' : K.t(60, Y(y) + 4, y, 's tm', 'end'));
      for (let x = 0; x <= 6; x++) s += K.l(X(x), Y(0), X(x), Y(0) + 4, 'lm') + K.t(X(x), Y(0) + 17, x, 's tm');
      s += K.l(X(0), Y(0), X(6), Y(0), 'lm gr');
      s += curva(K, X, Y, lrF, 0, v.b, 'la gr', 0, 18, 60) + K.c(X(0), Y(lrF(0)), 4, 'fA');
      mem.rastros.forEach(r => { const [lo, hi] = lrRango(r.v.b); s += K.r(68, Y(hi), 10, Y(lo) - Y(hi), 'fM rastro', 2); });
      // La lámpara y su luz.
      s += K.c(314, 30, 9, t > 0 ? 'fG' : 'fz');
      if (t > 0) {
        const [lo, hi] = lrRango(v.b), q = Math.min(1, t * 1.6);
        s += K.f(q * 0.5, K.p([[314, 30], [X(0), Y(hi)], [X(0), Y(lo)]], 'fg'));
        s += K.f(q, K.r(66, Y(hi), 14, Y(lo) - Y(hi), 'fk', 2) + K.t(60, Y(hi) + 4, N(hi), 's tg', 'end') + K.t(60, Y(lo) + 4, N(lo), 's tg', 'end'));
      }
      return s;
    },
  });

  // 5 · Repara la raíz: alguien dibujó y = √(x − 2) empezando en otro lado. Se mueven el punto de partida y el de x = 6.
  const RR = { X: x => 40 + x * 32, Y: y => 168 - y * 20 };
  XG.tacto('repara-raiz', {
    guia: [['drag', 'Arrastra el punto donde empieza la curva y el punto de x = 6. La curva se rehace con ellos.', { tile: '●', slot: 'punto' }]],
    ini: () => ({ sx: 0, sy: 0, y6: 3 }), alto: () => 232, ms: 1500, pie: 'Arrastra los dos puntos de la curva.',
    asas: () => [
      { k: ['sx', 'sy'], min: [0, -2], max: [5, 4], paso: 1, cara: XG.asa.xy, en: v => [RR.X(v.sx), RR.Y(v.sy)], de: (x, y) => [(x - 40) / 32, (168 - y) / 20] },
      { k: 'y6', min: 0, max: 6, paso: 1, cara: XG.asa.v, en: v => [RR.X(6), RR.Y(v.y6)], de: (x, y) => (168 - y) / 20 },
    ],
    ok: v => v.sx === 2 && v.sy === 0 && v.y6 === 2, sol: () => ({ sx: 2, sy: 0, y6: 2 }), texto: () => 'empieza en (2, 0) y pasa por (6, 2)',
    dib(v, K, p, f) {
      const { X, Y } = RR, k = (v.y6 - v.sy) / Math.sqrt(6 - v.sx), fn = x => v.sy + k * Math.sqrt(Math.max(0, x - v.sx));
      let s = plano(K, X, Y, 0, 8, -2, 6);
      for (let x = 2; x <= 8; x += 2) s += K.t(X(x), Y(0) + 15, x, 's tm');
      for (let y = -2; y <= 6; y += 2) if (y) s += K.t(X(0) - 6, Y(y) + 4, N(y), 's tm', 'end');
      s += curva(K, X, Y, fn, v.sx, 8, 'la gr', -2.4, 6.4, 60);
      if (f) s += K.f(f, curva(K, X, Y, x => Math.sqrt(x - 2), 2, 8, 'lo d', -2, 7, 60) + K.r(X(2), Y(0) - 3, X(8) - X(2), 6, 'fo', 2) + K.t(X(5), Y(0) + 30, 'dominio: x ≥ 2', 's to'));
      return s;
    },
    aviso(v) {
      if (v.sx !== 2) return v.sx < 2 ? `En x = ${v.sx} quedaría la raíz de ${N(v.sx - 2)}, un negativo: ahí la curva no existe. Empieza donde lo de adentro vale 0.` : `En x = ${v.sx} la raíz existe, pero también antes: la curva empieza donde lo de adentro vale 0.`;
      if (v.sy !== 0) return 'Donde empieza, lo de adentro vale 0 y la raíz de 0 es 0: el punto de partida está sobre el eje x.';
      return 'En x = 6 lo de adentro vale 6 − 2: saca su raíz.';
    },
    bien: () => 'Lo de adentro no puede ser negativo: x − 2 ≥ 0, desde x = 2, donde la curva vale 0. En x = 6 vale √4 = 2.',
  });

  // 6 · Barreras en el camino: la carretera es la gráfica de una división, tapada por la niebla. Donde el denominador vale 0 el
  // camino se rompe: ahí van las barreras. Al comprobar se despeja la niebla y el carro recorre el camino.
  const BD = { X: x => 26 + (x + 5) * 24, Y: y => 112 - y * 12, ry: 214 };
  const bdD = x => x * x - 2 * x - 8, bdF = x => 6 / bdD(x);
  XG.tacto('barreras-division', {
    guia: [['drag', 'Corre las dos barreras por el riel hasta donde el camino se rompe.', { tile: '●', slot: 'barrera' }]],
    ini: () => ({ a: -4, b: 6 }), alto: () => 236, ms: 2600, vive: true, pie: 'Pon las dos barreras donde se rompe el camino.',
    asas: () => ['a', 'b'].map(k => ({ k, min: -5, max: 7, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [BD.X(v[k]), BD.ry], de: x => (x - 26) / 24 - 5, limita: v => v.a < v.b })),
    ok: v => bdD(v.a) === 0 && bdD(v.b) === 0, sol: () => ({ a: -2, b: 4 }), texto: () => 'en x = −2 y en x = 4',
    dib(v, K, p, f, mem) {
      const { X, Y } = BD, hasta = -5 + 12 * f, rel = mem.reloj || 0;
      let s = K.l(X(-5), Y(0), X(7), Y(0), 'lm') + K.l(X(-5), BD.ry, X(7), BD.ry, 'lm gr');
      for (let x = -5; x <= 7; x++) s += K.l(X(x), BD.ry - 3, X(x), BD.ry + 3, 'lm') + (x % 2 ? '' : K.t(X(x), BD.ry + 18, N(x), 's tm'));
      // El camino, en tramos que no cruzan los cortes.
      [[-5, -2], [-2, 4], [4, 7]].forEach(([a, b]) => { const c = Math.min(b - 0.06, hasta); if (c > a + 0.06) s += curva(K, X, Y, bdF, a + 0.06, c, 'la gr', -7, 7, 40); });
      // La niebla, que se va de izquierda a derecha.
      if (f < 1) { const x0 = X(Math.max(-5, hasta)); s += K.r(x0, 16, Math.max(0, 334 - x0), 176, 'cv-niebla', 8); }
      // Las barreras.
      [v.a, v.b].forEach(x => { s += K.r(X(x) - 3, 40, 6, 150, 'fF', 2) + K.l(X(x) - 9, 60, X(x) + 9, 60, 'lf gr'); });
      // El carro (tiembla mientras espera).
      const cx = X(f ? Math.min(hasta, 7) : -5) + (f ? 0 : Math.sin(rel * 9)), cy = 196;
      s += K.r(cx - 12, cy - 9, 24, 10, 'fA', 3) + K.c(cx - 7, cy + 2, 3, 'fk') + K.c(cx + 7, cy + 2, 3, 'fk');
      if (!f) s += K.c(Math.max(4, cx - 18 - (rel * 12) % 10), cy - 2, 2.5, 'fM');
      if (f >= 1) [-2, 4].forEach(x => { s += K.t(X(x), 30, `x = ${N(x)}`, [v.a, v.b].includes(x) ? 's to' : 's tf'); });
      return s;
    },
    aviso: v => { const x = bdD(v.a) ? v.a : v.b; return `En x = ${N(x)} el denominador vale ${N(bdD(x))}: ahí sí se puede dividir y el camino sigue.`; },
    bien: () => 'x² − 2x − 8 = (x − 4)(x + 2): vale 0 en 4 y en −2. Ahí se dividiría entre 0: esos valores no están en el dominio.',
  });
  vivo('barreras-division');

  // 7 · En movimiento: la canica de los cortes. Se lleva la canica al corte pedido (eje y o eje x) y, al soltarla, la curva se
  // dibuja y se ve si pasa por ahí.
  const CE = { X: x => 170 + x * 22, Y: y => 118 - y * 9 };
  const ceF = (t, x) => t.f[0] * x * x + t.f[1] * x + t.f[2];
  const ceMeta = t => (t.eje === 'y' ? t.f[2] : Math.max(...[1, -1].map(s => (-t.f[1] + s * Math.sqrt(t.f[1] ** 2 - 4 * t.f[0] * t.f[2])) / (2 * t.f[0]))));
  XG.suelta('canica-ejes', {
    guia: [['drag', 'Lleva la canica por el eje hasta el corte y suéltala: la curva se dibuja.', { tile: '●', slot: 'eje' }]],
    alto: 232, ms: 1900, pie: 'Lleva la canica al corte y suéltala.',
    asa: t => (t.eje === 'y'
      ? { min: -10, max: 10, paso: 1, ini: 0, cara: XG.asa.v, en: x => [CE.X(0), CE.Y(x)], de: (px, py) => (118 - py) / 9 }
      : { min: -6, max: 6, paso: 1, ini: 0, cara: XG.asa.h, en: x => [CE.X(x), CE.Y(0)], de: px => (px - 170) / 22 }),
    meta: t => ceMeta(t),
    dib(t, x, K, p, f) {
      const { X, Y } = CE;
      let s = plano(K, X, Y, -7, 7, -12, 12);
      for (let q = -6; q <= 6; q += 2) if (q) s += K.t(X(q), Y(0) + 14, N(q), 's tm');
      for (let q = -10; q <= 10; q += 5) if (q) s += K.t(X(0) - 6, Y(q) + 4, N(q), 's tm', 'end');
      if (f) {
        const m = ceMeta(t), [ax, ay] = t.eje === 'y' ? [X(0), Y(m)] : [X(m), Y(0)];
        s += curva(K, X, Y, q => ceF(t, q), -7, -7 + 14 * f, 'la gr', -12.3, 12.3, 80);
        if ((t.eje === 'y' ? 0 : m) <= -7 + 14 * f) s += K.c(ax, ay, 10, 'fn lo');
      }
      const [mx, my] = t.eje === 'y' ? [X(0), Y(x)] : [X(x), Y(0)];
      s += K.c(mx, my, 7, f >= 1 ? (x === ceMeta(t) ? 'fo' : 'fF') : 'fA');
      return s;
    },
    falla: (t, x) => `La curva corta el eje ${t.eje} en ${N(ceMeta(t))}, no en ${N(x)}: ${t.eje === 'y' ? 'con x = 0 solo queda el número suelto.' : 'busca dónde la altura vale 0.'}`,
    cuenta: t => t.cu,
  });

  return { N, placa, rueda, curva, plano, cubre, npH, byH };
})();
