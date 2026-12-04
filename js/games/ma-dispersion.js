// Preicfes · Matemáticas · mundo icf-ma-dispersion: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Tres ambientes: el campo de tiro con arco (rango, varianza y desviación), la planta de control de calidad (percentiles y
// cajas) y el estadio de entrenamiento (correlación). Nada dice el resultado mientras se responde: los números salen al
// comprobar o al correr la escena.
const MADIS = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const T = x => String(Math.round(x * 100) / 100);   // en TeX
  const suma = a => a.reduce((s, x) => s + x, 0);
  const media = a => suma(a) / a.length;
  const desv = a => { const m = media(a); return Math.sqrt(suma(a.map(x => (x - m) ** 2)) / a.length); };
  const rango = a => Math.max(...a) - Math.min(...a);
  const casi = (a, b) => Math.abs(a - b) < 1e-9;
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const ord = a => [...a].sort((x, y) => x - y);
  const med = a => { const s = ord(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  // Cinco números (mínimo, Q1, mediana, Q3, máximo): con n impar la mediana no entra en las mitades.
  const cinco = a => { const s = ord(a), n = s.length, h = Math.floor(n / 2); return [s[0], med(s.slice(0, h)), med(s), med(s.slice(n - h)), s[n - 1]]; };
  const corr = pts => {
    const mx = media(pts.map(q => q[0])), my = media(pts.map(q => q[1]));
    let xy = 0, xx = 0, yy = 0;
    pts.forEach(([x, y]) => { xy += (x - mx) * (y - my); xx += (x - mx) ** 2; yy += (y - my) ** 2; });
    return xx && yy ? xy / Math.sqrt(xx * yy) : 0;
  };
  const ease = t => 1 - (1 - lim(t, 0, 1)) ** 3;
  // Una flecha clavada en (x, y), con la punta hacia abajo.
  const flecha = (K, x, y, cls = 'la') => K.l(x, y - 22, x, y, `${cls} gr`) + K.p([[x - 4, y - 7], [x + 4, y - 7], [x, y + 2]], cls === 'lg' ? 'fG' : 'fA')
    + K.l(x - 4, y - 24, x, y - 19, cls) + K.l(x + 4, y - 24, x, y - 19, cls);
  const regla = (K, X, y, a, b, paso, cada = 1) => {
    let s = K.l(X(a), y, X(b), y, 'lm');
    for (let v = a; v <= b + 1e-9; v += paso) s += K.l(X(v), y - 3, X(v), y + 3, 'lm') + (Math.round((v - a) / paso) % cada ? '' : K.t(X(v), y + 16, N(v), 's tm'));
    return s;
  };
  const llave = (K, x1, x2, y, et, cls = 'ta') => (x2 - x1 < 1 ? '' : K.l(x1, y, x2, y, 'lg') + K.l(x1, y - 5, x1, y + 5, 'lg') + K.l(x2, y - 5, x2, y + 5, 'lg') + K.t((x1 + x2) / 2, y - 6, et, `s ${cls}`));
  const diana = (K, x, y, r) => K.c(x, y, r, 'fc') + K.c(x, y, r * 0.66, 'fg') + K.c(x, y, r * 0.33, 'fa') + K.c(x, y, 2.5, 'fA');

  // =================================================================================== lección 1 · el campo de tiro con arco
  const X10 = v => 36 + v * 26;   // puntaje de 0 a 10

  // 1 · Ensayo · La gemela de Ana: cuatro flechas con el mismo promedio que Ana y la mitad de su rango.
  const FIL = [92, 118, 144, 170];
  XG.ensayo('diana-gemela', {
    guia: [['drag', 'Mueve cada flecha de Carla por su fila y toca ▶: las flechas salen y se mide el grupo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Coloca las cuatro flechas de Carla y lánzalas.', alto: () => 244, ms: 2200, vive: true, lanza: () => [318, 222],
    ini: () => ({ a0: 0, a1: 0, a2: 0, a3: 0 }),
    asas: () => [0, 1, 2, 3].map(i => ({ k: `a${i}`, min: 0, max: 10, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [X10(v[`a${i}`]), FIL[i]], de: x => (x - 36) / 26 })),
    logra: (v, p) => { const c = [v.a0, v.a1, v.a2, v.a3]; return suma(c) === suma(p.ana) && rango(c) * 2 === rango(p.ana); },
    resultado: v => { const c = [v.a0, v.a1, v.a2, v.a3]; return `Carla: promedio ${N(media(c))} y rango ${rango(c)}.`; },
    sol: p => { const s = suma(p.ana), r = rango(p.ana) / 2; for (let m = 0; m <= 10 - r; m++) { const resto = s - 2 * m - r; for (let b = m; b <= m + r; b++) { const c = resto - b; if (c >= m && c <= m + r) return { a0: m, a1: b, a2: c, a3: m + r }; } } return null; },
    texto: p => `promedio ${N(media(p.ana))} y rango ${N(rango(p.ana) / 2)}`,
    aviso: (v, p) => `Ana tiene promedio ${N(media(p.ana))} y rango ${rango(p.ana)}: las cuatro de Carla deben sumar ${suma(p.ana)} y separarse ${N(rango(p.ana) / 2)} de la menor a la mayor.`,
    bien: (v, p) => `Mismo promedio que Ana, ${N(media(p.ana))}, con la mitad del rango: Carla es más pareja y apunta igual de bien.`,
    lee: v => { const c = [v.a0, v.a1, v.a2, v.a3]; return `$\\bar x = \\dfrac{${c.join(' + ')}}{4} = ${T(media(c))}$`; },
    dib(v, K, p, t, mem) {
      const c = [v.a0, v.a1, v.a2, v.a3], ola = Math.sin((mem.reloj || 0) * 2) * 1.5;
      let s = diana(K, 324, 130 + ola, 12) + regla(K, X10, 200, 0, 10, 1);
      s += K.t(14, 56, 'Ana', 's tg', 'start') + p.ana.map(a => flecha(K, X10(a), 60, 'lg')).join('');
      s += K.t(14, 75, 'Carla', 's ta', 'start');
      FIL.forEach(y => { s += K.l(X10(0), y, X10(10), y, 'ls d'); });
      mem.rastros.forEach(r => { const q = [r.v.a0, r.v.a1, r.v.a2, r.v.a3]; s += K.f(0.5, `<g class="rastro">${K.l(X10(Math.min(...q)), 214, X10(Math.max(...q)), 214, 'la gr')}${K.c(X10(media(q)), 214, 3.5, 'fA')}</g>`); });
      if (t > 0) {
        c.forEach((a, i) => { const q = ease(t * 1.6 - i * 0.15); s += flecha(K, K.lerp(-10, X10(a), q), FIL[i]); });
        const f = lim(t * 2.5 - 1.4, 0, 1);
        s += K.f(f, K.l(X10(media(c)), 78, X10(media(c)), 188, 'la d') + llave(K, X10(Math.min(...c)), X10(Math.max(...c)), 186, `rango ${rango(c)}`)
          + K.l(X10(media(p.ana)), 34, X10(media(p.ana)), 64, 'lg d') + llave(K, X10(Math.min(...p.ana)), X10(Math.max(...p.ana)), 30, `rango ${rango(p.ana)}`, 'tg')
          + K.t(X10(media(c)) + 4, 82, `promedio ${N(media(c))}`, 's ta', 'start'));
      }
      return s;
    },
  });

  // 2 · Tacto · Correr o estirar: una escala nueva = k · salto + c. Promedio pedido y desviación el doble.
  const XS = v => 30 + v * 5.6;   // de 0 a 50
  const RK = { a: 70, w: 190 };
  XG.tacto('escala-saltos', {
    guia: [['drag', 'Una palanca estira los saltos y la otra los corre: mira cómo se mueve la fila nueva.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ k: 1, c: 0 }), alto: () => 236, pie: 'Ajusta cuánto se estira y cuánto se corre la escala.',
    asas: () => [
      { k: 'k', min: 0.5, max: 3, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [RK.a + (v.k - 0.5) / 2.5 * RK.w, 186], de: x => 0.5 + (x - RK.a) / RK.w * 2.5 },
      { k: 'c', min: 0, max: 20, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [RK.a + v.c / 20 * RK.w, 214], de: x => (x - RK.a) / RK.w * 20 }],
    ok: (v, p) => casi(media(p.d.map(x => v.k * x + v.c)), p.meta) && casi(v.k, p.veces),
    sol: p => ({ k: p.veces, c: p.meta - p.veces * media(p.d) }), texto: p => `multiplicar por ${p.veces} y sumar ${N(p.meta - p.veces * media(p.d))}`,
    vivo: () => 'La fila de abajo es la escala nueva',
    dib(v, K, p, f) {
      const nv = p.d.map(x => v.k * x + v.c);
      let s = regla(K, XS, 136, 0, 50, 5, 2) + K.t(14, 40, 'ahora', 's tm', 'start') + K.t(14, 100, 'nueva', 's ta', 'start');
      s += p.d.map(x => K.c(XS(x), 56, 7, 'fg')).join('') + nv.map(x => K.c(XS(lim(x, 0, 50)), 112, 7, 'fA')).join('');
      p.d.forEach((x, i) => { s += K.l(XS(x), 64, XS(lim(nv[i], 0, 50)), 104, 'lr d'); });
      s += K.t(14, 190, 'estira ×', 's tm', 'start') + K.l(RK.a, 186, RK.a + RK.w, 186, 'lm gr') + K.t(RK.a + RK.w + 10, 190, `× ${N(v.k)}`, 's ta', 'start');
      s += K.t(14, 218, 'corre +', 's tm', 'start') + K.l(RK.a, 214, RK.a + RK.w, 214, 'lm gr') + K.t(RK.a + RK.w + 10, 218, `+ ${v.c}`, 's ta', 'start');
      s += K.f(f, K.l(XS(media(p.d)), 40, XS(media(p.d)), 70, 'lg') + K.t(XS(media(p.d)), 34, `desv. ${N(desv(p.d))}`, 's tg')
        + K.l(XS(lim(media(nv), 0, 50)), 96, XS(lim(media(nv), 0, 50)), 128, 'la') + K.t(XS(lim(media(nv), 0, 50)), 92, `promedio ${N(media(nv))} · desv. ${N(desv(nv))}`, 's ta'));
      return s;
    },
    aviso: (v, p) => (!casi(v.k, p.veces) ? `Multiplicaste por ${N(v.k)}: la desviación queda ${N(v.k)} veces la de antes. Sumar no separa los saltos.` : `La desviación ya es el doble; ahora el promedio quedó en ${N(media(p.d.map(x => v.k * x + v.c)))}: córrelos.`),
    bien: (v, p) => `Multiplicar por ${p.veces} separa los saltos al doble; sumar ${N(v.c)} los corre sin separarlos. Promedio ${p.meta}.`,
    lee: (v, p) => `$${p.veces} \\cdot ${T(media(p.d))} + ${T(p.meta - p.veces * media(p.d))} = ${p.meta}$`,
  });

  // 3 · Tacto · Los cuadrados de las desviaciones: la línea donde la suma de los cuadrados es la menor posible.
  XG.tacto('cuadros-desvio', {
    guia: [['drag', 'Mueve la línea por la regla: cada flecha dibuja el cuadrado de su distancia a ella.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ m: 0 }), alto: () => 230, pie: 'Mueve la línea hasta que los cuadrados sumen lo menos posible.',
    asas: () => [{ k: 'm', min: 0, max: 10, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [X10(v.m), 206], de: x => (x - 36) / 26 }],
    ok: (v, p) => casi(v.m, media(p.d)), sol: p => ({ m: media(p.d) }), texto: p => `en ${N(media(p.d))}, el promedio`,
    vivo: () => 'La barra de la derecha crece con la suma de los cuadrados',
    dib(v, K, p, f) {
      const ss = suma(p.d.map(x => (x - v.m) ** 2)), u = 6.5;
      let s = regla(K, X10, 172, 0, 10, 1) + K.l(X10(v.m), 26, X10(v.m), 206, 'la gr');
      p.d.forEach((x, i) => { const l = Math.abs(x - v.m) * u; s += K.r(x < v.m ? X10(x) : X10(x) - l, 160 - l - i * 2, l, l, i % 2 ? 'fg' : 'fa', 2) + flecha(K, X10(x), 168, 'lg'); });
      s += K.r(318, 166 - Math.min(140, ss * 0.9), 14, Math.min(140, ss * 0.9), 'ff', 3) + K.l(316, 166, 334, 166, 'lm') + K.t(325, 182, 'suma', 's tm');
      return s + K.f(f, K.t(170, 18, `suma de cuadrados: ${N(ss)} · varianza ${N(ss / p.d.length)}`, 's ta'));
    },
    aviso: (v, p) => `En ${N(v.m)} los cuadrados suman ${N(suma(p.d.map(x => (x - v.m) ** 2)))}; corre la línea hacia donde se equilibran las flechas.`,
    bien: (v, p) => `La suma de cuadrados es mínima en el promedio, ${N(v.m)}: por eso la varianza se mide desde ahí.`,
    lee: (v, p) => `$\\dfrac{${p.d.join(' + ')}}{${p.d.length}} = ${T(media(p.d))}$`,
  });

  // 4 · Ensayo · La fábrica de varillas: velocidad (desviación) y centro de corte. Pedido mínimo y tolerancia a la vez.
  const XM = mm => 30 + (mm - 30) * 9.33;   // de 30 a 60 mm
  const RV = { a: 94, w: 150 };
  const MSOL = p => { for (let vel = 1; vel <= 4; vel++) for (let c = 30; c <= 60; c++) if (vel * p.porVel >= p.pedido && c - 2 * vel >= p.lo && c + 2 * vel <= p.hi) return { vel, c }; return null; };
  XG.ensayo('maquina-varillas', {
    guia: [['drag', 'Elige la velocidad y el centro de corte, y toca ▶: la máquina corta y las varillas caen en la regla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Calibra la máquina: velocidad y centro, y ponla a cortar.', alto: () => 250, ms: 2600, vive: true, lanza: () => [318, 104],
    ini: () => ({ vel: 1, c: 30 }),
    asas: () => [
      { k: 'vel', min: 1, max: 4, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [RV.a + (v.vel - 1) / 3 * RV.w, 200], de: x => 1 + (x - RV.a) / RV.w * 3 },
      { k: 'c', min: 30, max: 60, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [XM(v.c), 228], de: x => 30 + (x - 30) / 9.33 }],
    logra: (v, p) => v.vel * p.porVel >= p.pedido && v.c - 2 * v.vel >= p.lo && v.c + 2 * v.vel <= p.hi,
    resultado: (v, p) => { const fuera = [-2, -1, 0, 1, 2].filter(z => v.c + z * v.vel < p.lo || v.c + z * v.vel > p.hi).length; return `${v.vel * p.porVel} varillas por minuto; ${fuera ? `${fuera} de 5 salieron de la tolerancia` : 'todas dentro de la tolerancia'}.`; },
    sol: MSOL,
    texto: p => { const s = MSOL(p); return `velocidad ${s.vel} y centro ${s.c} mm`; },
    aviso: (v, p) => `Hacen falta ${p.pedido} por minuto (${p.porVel} por cada punto de velocidad), y casi todas caen a menos de dos desviaciones del centro: los ${p.hi - p.lo} mm de tolerancia deben alcanzar para cuatro desviaciones.`,
    bien: (v, p) => `A velocidad ${v.vel} la desviación es ${v.vel} mm: centro ${v.c} y dos desviaciones a cada lado van de ${v.c - 2 * v.vel} a ${v.c + 2 * v.vel}.`,
    lee: v => `$${v.c} \\pm 2 \\cdot ${v.vel}$`,
    dib(v, K, p, t, mem) {
      const tiembla = t > 0 ? 0 : Math.sin((mem.reloj || 0) * (4 + v.vel * 3)) * v.vel * 0.7, nx = XM(v.c);
      let s = K.r(XM(p.lo), 150, XM(p.hi) - XM(p.lo), 16, 'fo', 2) + K.t((XM(p.lo) + XM(p.hi)) / 2, 145, 'tolerancia', 's to') + regla(K, XM, 166, 30, 60, 2, 2);
      s += K.l(20, 34, 290, 34, 'lm gr') + `<g transform="translate(${K.n(tiembla)} 0)">` + K.r(nx - 16, 22, 32, 24, 'fz', 4) + K.p([[nx - 6, 46], [nx + 6, 46], [nx, 56]], 'fA') + '</g>';
      mem.rastros.forEach(r => { [-2, -1, 0, 1, 2].forEach(z => { s += K.f(0.45, `<g class="rastro">${K.c(XM(lim(r.v.c + z * r.v.vel, 30, 60)), 176, 3, 'fA')}</g>`); }); });
      s += K.t(14, 204, 'velocidad', 's tm', 'start') + K.l(RV.a, 200, RV.a + RV.w, 200, 'lm gr') + K.t(RV.a + RV.w + 12, 204, `${v.vel} · ${v.vel * p.porVel}/min`, 's ta', 'start');
      s += K.t(14, 246, 'centro de corte', 's tm', 'start');
      if (t > 0) [-2, -1, 0, 1, 2].forEach((z, i) => {
        const q = ease(t * 1.7 - i * 0.16), mm = v.c + z * v.vel, x = K.lerp(nx, XM(lim(mm, 30, 60)), q), y = K.lerp(58, 138 - Math.abs(z) * 4, q), ok = mm >= p.lo && mm <= p.hi;
        if (q > 0) s += K.r(x - 3, y - 18, 6, 18, q >= 1 ? (ok ? 'fo' : 'ff') : 'fg', 2);
      });
      return s;
    },
  });

  // 5 · Tacto · Contraejemplo: mismo rango, mismo promedio y la mayor desviación posible.
  XG.tacto('rango-engana', {
    guia: [['drag', 'Mueve las dos flechas del medio de Bea por su fila.', { tile: '●', slot: 'ahí' }]],
    ini: p => ({ a: media(p.ana), b: media(p.ana) }), alto: () => 210, pie: 'Mueve las dos flechas libres de Bea.',
    asas: p => [
      { k: 'a', min: p.ana[0], max: media(p.ana), paso: 1, teclaH: true, cara: XG.asa.h, en: v => [X10(v.a), 128], de: x => (x - 36) / 26 },
      { k: 'b', min: media(p.ana), max: p.ana.at(-1), paso: 1, teclaH: true, cara: XG.asa.h, en: v => [X10(v.b), 156], de: x => (x - 36) / 26 }],
    ok: (v, p) => v.a === p.ana[0] && v.b === p.ana.at(-1),
    sol: p => ({ a: p.ana[0], b: p.ana.at(-1) }), texto: p => `${p.ana[0]} y ${p.ana.at(-1)}`,
    dib(v, K, p, f) {
      const bea = [p.ana[0], v.a, v.b, p.ana.at(-1)];
      let s = regla(K, X10, 182, 0, 10, 1) + K.t(14, 56, 'Ana', 's tg', 'start') + K.t(14, 98, 'Bea', 's ta', 'start');
      s += p.ana.map((a, i) => flecha(K, X10(a) + (i === 2 ? 6 : i === 1 ? -6 : 0), 64, 'lg')).join('');
      s += flecha(K, X10(p.ana[0]), 104) + flecha(K, X10(p.ana.at(-1)), 104) + K.l(X10(0), 128, X10(10), 128, 'ls d') + K.l(X10(0), 156, X10(10), 156, 'ls d');
      s += K.f(f, llave(K, X10(p.ana[0]), X10(p.ana.at(-1)), 30, `rango ${rango(p.ana)} en las dos`, 'tg')
        + K.t(330, 60, `desv. ${N(desv(p.ana))}`, 's tg', 'end') + K.t(330, 100, `desv. ${N(desv(bea))}`, 's ta', 'end'));
      return s;
    },
    aviso: (v, p) => (v.a + v.b !== 2 * media(p.ana) ? `Así el promedio de Bea es ${N(media([p.ana[0], v.a, v.b, p.ana.at(-1)]))}, no ${N(media(p.ana))}: las dos libres deben sumar ${2 * media(p.ana)}.` : 'El promedio está bien, pero todavía se pueden regar más: llévalas lejos del centro.'),
    bien: () => 'Bea tiene el mismo rango y el mismo promedio que Ana, y mucha más desviación: el rango no basta para comparar.',
  });

  // 6 · Tacto · Dos saltos con promedio y varianza dados: la distancia al promedio es la raíz de la varianza.
  const XJ = x => 30 + x * 23;   // de 0 a 12 m
  XG.tacto('dos-saltos-varianza', {
    guia: [['drag', 'Arrastra cada huella por el foso de arena.', { tile: '●', slot: 'ahí' }]],
    ini: p => ({ a: p.m, b: p.m }), alto: () => 190, pie: 'Arrastra los dos saltos a donde cayeron.',
    asas: p => [
      { k: 'a', min: 0, max: p.m, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [XJ(v.a), 104], de: x => (x - 30) / 23 },
      { k: 'b', min: p.m, max: 2 * p.m, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [XJ(v.b), 134], de: x => (x - 30) / 23 }],
    ok: (v, p) => v.a + v.b === 2 * p.m && ((v.b - v.a) / 2) ** 2 === p.v,
    sol: p => ({ a: p.m - Math.sqrt(p.v), b: p.m + Math.sqrt(p.v) }), texto: p => `${p.m - Math.sqrt(p.v)} m y ${p.m + Math.sqrt(p.v)} m`,
    dib(v, K, p, f) {
      let s = K.r(XJ(0) - 6, 86, XJ(2 * p.m) - XJ(0) + 12, 64, 'fg', 8) + K.r(4, 112, XJ(0) - 14, 8, 'fz', 2) + K.t(10, 106, 'tabla', 's tm', 'start') + regla(K, XJ, 164, 0, 2 * p.m, 1, 2);
      s += K.l(XJ(v.a), 86, XJ(v.a), 150, 'la d') + K.l(XJ(v.b), 86, XJ(v.b), 150, 'la d');
      return s + K.f(f, K.l(XJ(p.m), 40, XJ(p.m), 150, 'lo') + K.t(XJ(p.m), 34, `promedio ${p.m}`, 's to')
        + llave(K, XJ(v.a), XJ(p.m), 64, N(p.m - v.a)) + llave(K, XJ(p.m), XJ(v.b), 64, N(v.b - p.m))
        + K.t(330, 20, `varianza ${N(((v.b - v.a) / 2) ** 2)}`, 's ta', 'end'));
    },
    aviso: (v, p) => (v.a + v.b !== 2 * p.m ? `Con ${v.a} y ${v.b} el promedio no es ${p.m}: deben quedar a la misma distancia de él.` : `Cada salto quedó a ${p.m - v.a} del promedio: su cuadrado es ${(p.m - v.a) ** 2}, no ${p.v}. La distancia es la raíz de la varianza.`),
    bien: (v, p) => `Cada salto queda a ${Math.sqrt(p.v)} m del promedio: ${Math.sqrt(p.v)} al cuadrado es ${p.v}, la varianza.`,
    lee: p => `$\\sqrt{\\text{varianza}} = \\text{distancia al promedio}$`,
  });

  // 7 · Suelta · El arco: se apunta la mira por la regla y, al soltar, la flecha vuela.
  const XA = x => 30 + x * 14;   // de 0 a 20
  XG.suelta('arco-tension', {
    guia: [['drag', 'Arrastra la mira por la regla y suelta: la flecha sale hacia allá.', { tile: '●', slot: 'ahí' }]],
    alto: 200, ms: 1500, pie: 'Apunta y suelta: la flecha cae donde dejes la mira.',
    asa: () => ({ min: 0, max: 20, paso: 1, ini: 0, cara: XG.asa.h, en: x => [XA(x), 70], de: px => (px - 30) / 14 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = regla(K, XA, 96, 0, 20, 1, 2) + K.r(XA(0) - 8, 62, XA(20) - XA(0) + 16, 16, 'fc', 8);
      s += (t.d || []).map(a => flecha(K, XA(a), 92, 'lg')).join('');
      s += '<path class="xl lm" d="M14 120 Q40 158 14 196"/>' + K.l(14, 120, 14, 196, 'ls');
      if (!f) return s;
      const q = ease(f), px = K.lerp(18, XA(x), q), py = K.lerp(158, 92, q) - Math.sin(q * Math.PI) * 40;
      return s + flecha(K, px, py) + K.f(f >= 1 ? 1 : 0, K.t(XA(x), 124, N(x), `b ${x === t.r ? 'to' : 'tf'}`));
    },
    falla: (t, x) => `Cayó en ${x}. ${t.f}`,
    cuenta: t => `$${t.c}$`,
  });

  // ============================================================================ lección 2 · la planta de control de calidad
  const X20 = v => 30 + v * 14;   // de 0 a 20

  // 1 · Ensayo · La caja que cae: se ponen los tres cortes y, al lanzar, los datos caen de la tolva a la regla.
  const FC = { q1: 184, me: 208, q3: 232 };
  XG.ensayo('caja-que-cae', {
    guia: [['drag', 'Pon los tres cortes de la caja en sus rieles y toca ▶: los datos caen y se cuentan por tramo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon los tres cortes de la caja y suelta los datos.', alto: () => 250, ms: 2600, lanza: () => [314, 36],
    ini: () => ({ q1: 0, me: 10, q3: 20 }),
    asas: () => ['q1', 'me', 'q3'].map(k => ({ k, min: 0, max: 20, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [X20(v[k]), FC[k]], de: x => (x - 30) / 14, limita: v => v.q1 <= v.me && v.me <= v.q3 })),
    logra: (v, p) => { const c = cinco(p.d); return v.q1 === c[1] && v.me === c[2] && v.q3 === c[3]; },
    resultado: (v, p) => { const s = ord(p.d), deb = s.filter(x => x < v.q1).length, arr = s.filter(x => x > v.q3).length; return `Debajo de tu primer corte cayeron ${deb} datos y encima del último, ${arr}, de ${s.length}.`; },
    sol: p => { const c = cinco(p.d); return { q1: c[1], me: c[2], q3: c[3] }; },
    texto: p => { const c = cinco(p.d); return `${c[1]}, ${c[2]} y ${c[3]}`; },
    aviso: (v, p) => `Ordena los ${p.d.length} datos: la mediana es el del medio; el primer corte, el medio de la mitad de abajo, y el último, el de la mitad de arriba.`,
    bien: (v, p) => { const c = cinco(p.d); return `Mediana ${c[2]}; la mitad de abajo tiene su medio en ${c[1]} y la de arriba, en ${c[3]}: cada tramo guarda una cuarta parte.`; },
    lee: (v, p) => `$${ord(p.d).join(',\\ ')}$`,
    dib(v, K, p, t, mem) {
      const s0 = ord(p.d), vistos = {};
      let s = regla(K, X20, 124, 0, 20, 1, 2) + K.r(26, 14, 268, 44, 'fz', 8) + K.p([[120, 58], [200, 58], [170, 72], [150, 72]], 'fz');
      mem.rastros.forEach(r => { s += K.f(0.4, `<g class="rastro">${K.r(X20(r.v.q1), 140, X20(r.v.q3) - X20(r.v.q1), 18, 'fa', 2)}${K.l(X20(r.v.me), 140, X20(r.v.me), 158, 'la')}</g>`); });
      s += K.r(X20(v.q1), 140, X20(v.q3) - X20(v.q1), 18, 'fa', 2) + K.l(X20(v.me), 140, X20(v.me), 158, 'la gr');
      ['q1', 'me', 'q3'].forEach(k => { s += K.t(12, FC[k] + 4, k === 'me' ? 'Me' : k.toUpperCase(), 's tm', 'start') + K.l(X20(0), FC[k], X20(20), FC[k], 'ls d'); });
      p.d.forEach((d, i) => {
        const n = vistos[d] = (vistos[d] || 0) + 1, q = t > 0 ? ease(t * 1.8 - i * 0.07) : 0;
        const x = K.lerp(44 + i * 24, X20(d), q), y = K.lerp(36, 112 - (n - 1) * 13, q);
        s += K.c(x, y, 8, q >= 1 ? 'fA' : 'fg') + (q < 1 ? K.t(x, y + 4, d, 's') : '');
      });
      if (t >= 0.9) {
        const z = [0, v.q1, v.me, v.q3, 20];
        for (let i = 0; i < 4; i++) { const n = s0.filter(x => (i === 0 ? x < v.q1 : i === 3 ? x > v.q3 : x > z[i] && x < z[i + 1])).length; s += K.t((X20(z[i]) + X20(z[i + 1])) / 2, 172, n, 's ta'); }
      }
      return s;
    },
  });

  // 2 · Ensayo · Las compuertas: el lote pasa por dos compuertas; lo pequeño va a reproceso y lo grande, a rechazo.
  const YP = g => 130 - (g - 36) * 3.5;
  const CSOL = p => { const s = ord(p.d), n = s.length; return { lo: s[n * p.bajo / 100], hi: s[n * p.alto / 100] }; };
  XG.ensayo('percentil-compuerta', {
    guia: [['drag', 'Sube o baja las dos compuertas por la derecha y toca ▶: cada pieza cae en su caja.', { tile: '●', slot: 'ahí' }]],
    pie: 'Ajusta las dos compuertas y deja pasar el lote.', alto: () => 236, ms: 2600, vive: true, lanza: () => [314, 212],
    ini: () => ({ lo: 40, hi: 64 }),
    asas: () => [
      { k: 'lo', min: 40, max: 64, paso: 1, cara: XG.asa.v, en: v => [296, YP(v.lo)], de: (x, y) => 36 + (130 - y) / 3.5, limita: v => v.lo <= v.hi },
      { k: 'hi', min: 40, max: 64, paso: 1, cara: XG.asa.v, en: v => [322, YP(v.hi)], de: (x, y) => 36 + (130 - y) / 3.5, limita: v => v.lo <= v.hi }],
    logra: (v, p) => { const n = p.d.length; return p.d.filter(x => x < v.lo).length === n * p.bajo / 100 && p.d.filter(x => x >= v.hi).length === n * (100 - p.alto) / 100; },
    resultado: (v, p) => `${p.d.filter(x => x < v.lo).length} a reproceso, ${p.d.filter(x => x >= v.lo && x < v.hi).length} pasan y ${p.d.filter(x => x >= v.hi).length} a rechazo.`,
    sol: CSOL,
    texto: p => { const s = CSOL(p); return `compuertas en ${s.lo} y ${s.hi} mm`; },
    aviso: (v, p) => `De ${p.d.length} piezas, el ${p.bajo} % son ${p.d.length * p.bajo / 100} y el ${100 - p.alto} % de arriba son ${p.d.length * (100 - p.alto) / 100}: cuenta las barras bajo cada compuerta.`,
    bien: (v, p) => `Por debajo del percentil ${p.bajo} quedan ${p.d.length * p.bajo / 100} piezas y desde el percentil ${p.alto} hay ${p.d.length * (100 - p.alto) / 100}: el percentil cuenta lo que queda por debajo.`,
    dib(v, K, p, t, mem) {
      const caja = x => (x < v.lo ? 0 : x < v.hi ? 1 : 2), pila = [0, 0, 0], bx = [22, 112, 202];
      let s = K.l(18, 130, 290, 130, 'lm gr') + K.t(270, 146, 'altura en mm', 's tm', 'end');
      ['reproceso', 'pasan', 'rechazo'].forEach((et, i) => { s += K.pl([[bx[i], 168], [bx[i], 224], [bx[i] + 78, 224], [bx[i] + 78, 168]], 'lm') + K.t(bx[i] + 39, 162, et, 's tm'); });
      mem.rastros.forEach(r => { s += K.f(0.45, `<g class="rastro">${K.l(18, YP(r.v.lo), 290, YP(r.v.lo), 'lo')}${K.l(18, YP(r.v.hi), 290, YP(r.v.hi), 'lf')}</g>`); });
      p.d.forEach((x, i) => {
        const h = (x - 36) * 3.5, q = t > 0 ? ease(t * 1.8 - i * 0.04) : 0, c = caja(x), k = pila[c]++;
        const px = K.lerp(22 + i * 13.5, bx[c] + 4 + (k % 7) * 10.5, q), py = K.lerp(130, 220 - Math.floor(k / 7) * 10, q), hh = K.lerp(h, 8, q);
        s += K.r(px, py - hh, 9, hh, q >= 1 ? ['fo', 'fa', 'ff'][c] : 'fg', 2);
      });
      if (!t) s += K.l(18, YP(v.lo), 296, YP(v.lo), 'lo gr') + K.l(18, YP(v.hi), 322, YP(v.hi), 'lf gr');
      return s;
    },
  });

  // 3 · Tacto · Reconstruye los datos: la caja ya está; faltan dos datos de los siete.
  XG.tacto('caja-reconstruye', {
    guia: [['drag', 'Arrastra los dos datos que faltan por la regla.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ a: 0, b: 20 }), alto: () => 220, pie: 'Arrastra los dos datos que faltan.', ms: 1600,
    asas: () => [
      { k: 'a', min: 0, max: 10, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [X20(v.a), 120], de: x => (x - 30) / 14 },
      { k: 'b', min: 10, max: 20, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [X20(v.b), 150], de: x => (x - 30) / 14 }],
    ok: (v, p) => cinco([...p.d, v.a, v.b]).every((q, i) => q === p.caja[i]),
    sol: p => ({ a: p.sol[0], b: p.sol[1] }), texto: p => `${p.sol[0]} y ${p.sol[1]}`,
    dib(v, K, p, f) {
      const c = p.caja, mia = cinco([...p.d, v.a, v.b]);
      let s = K.t(170, 18, 'la caja del informe', 's tm') + K.l(X20(c[0]), 44, X20(c[4]), 44, 'lg') + K.r(X20(c[1]), 30, X20(c[3]) - X20(c[1]), 28, 'fg', 2) + K.l(X20(c[2]), 30, X20(c[2]), 58, 'lg gr');
      s += c.map(q => K.t(X20(q), 74, q, 's tg')).join('') + regla(K, X20, 174, 0, 20, 1, 2);
      s += p.d.map(d => K.c(X20(d), 135, 7, 'fz')).join('');
      s += K.l(X20(0), 120, X20(10), 120, 'ls d') + K.l(X20(10), 150, X20(20), 150, 'ls d');
      return s + K.f(f, K.l(X20(mia[0]), 204, X20(mia[4]), 204, 'la') + K.r(X20(mia[1]), 194, X20(mia[3]) - X20(mia[1]), 20, 'fa', 2) + K.l(X20(mia[2]), 194, X20(mia[2]), 214, 'la gr') + K.t(12, 208, 'tuya', 's ta', 'start'));
    },
    aviso: (v, p) => { const m = cinco([...p.d, v.a, v.b]); return `Con esos datos la caja sería ${m.join(', ')}. Ordena los siete: el segundo es el primer cuartil y el sexto, el tercero.`; },
    bien: (v, p) => `En orden: ${ord([...p.d, v.a, v.b]).join(', ')}. El segundo, el cuarto y el sexto son los cortes de la caja.`,
  });

  // 4 · Tacto · Dos turnos: la caja de B con la mitad central el doble de pareja y el mismo primer cuartil.
  const X60 = v => 30 + v * 4.6;   // de 0 a 60
  XG.tacto('turnos-cajas', {
    guia: [['drag', 'Arrastra los dos bordes de la caja del turno B.', { tile: '●', slot: 'ahí' }]],
    ini: p => ({ q1: p.b[1], q3: p.b[1] }), alto: () => 196, pie: 'Arrastra los bordes de la caja de B.',
    asas: p => [
      { k: 'q1', min: p.b[0], max: p.b[1], paso: 2, teclaH: true, cara: XG.asa.h, en: v => [X60(v.q1), 126], de: x => (x - 30) / 4.6 },
      { k: 'q3', min: p.b[1], max: p.b[2], paso: 2, teclaH: true, cara: XG.asa.h, en: v => [X60(v.q3), 126], de: x => (x - 30) / 4.6 }],
    ok: (v, p) => v.q1 === p.a[1] && (v.q3 - v.q1) * 2 === p.a[3] - p.a[1],
    sol: p => ({ q1: p.a[1], q3: p.a[1] + (p.a[3] - p.a[1]) / 2 }), texto: p => `de ${p.a[1]} a ${p.a[1] + (p.a[3] - p.a[1]) / 2}`,
    dib(v, K, p, f) {
      const a = p.a;
      let s = regla(K, X60, 170, 0, 60, 5, 2) + K.t(12, 56, 'A', 'b tg', 'start') + K.t(12, 132, 'B', 'b ta', 'start');
      s += K.l(X60(a[0]), 50, X60(a[4]), 50, 'lg') + K.r(X60(a[1]), 36, X60(a[3]) - X60(a[1]), 28, 'fg', 2) + K.l(X60(a[2]), 36, X60(a[2]), 64, 'lg gr') + a.map(q => K.t(X60(q), 80, q, 's tg')).join('');
      s += K.l(X60(p.b[0]), 126, X60(v.q1), 126, 'la') + K.l(X60(v.q3), 126, X60(p.b[2]), 126, 'la') + K.r(X60(v.q1), 112, X60(v.q3) - X60(v.q1), 28, 'fa', 2) + K.l(X60(p.b[1]), 106, X60(p.b[1]), 146, 'la gr');
      return s + K.f(f, llave(K, X60(a[1]), X60(a[3]), 24, `caja ${a[3] - a[1]}`, 'tg') + llave(K, X60(v.q1), X60(v.q3), 100, `caja ${v.q3 - v.q1}`));
    },
    aviso: (v, p) => (v.q1 !== p.a[1] ? `El 25 % más rápido de B termina en ${v.q1}; el de A termina en el primer borde de su caja.` : `La caja de B mide ${v.q3 - v.q1} y la de A, ${p.a[3] - p.a[1]}: «el doble de pareja» es la mitad de largo.`),
    bien: () => 'B empieza su caja donde A (el 25 % más rápido, igual) y mide la mitad: su mitad central es el doble de pareja.',
  });

  // 5 · Tacto · La pieza pesada: el promedio se va tras ella; la mediana no se mueve.
  const X40 = v => 30 + v * 7.2;   // de 0 a 40
  const PSOL = p => { const n = p.d.length + 1, me = ord(p.d)[Math.floor(n / 2)]; return { x: (me + p.dif) * n - suma(p.d) }; };
  XG.tacto('mediana-terca', {
    guia: [['drag', 'Arrastra la pieza pesada por la regla.', { tile: '●', slot: 'ahí' }]],
    ini: p => ({ x: Math.max(...p.d) }), alto: () => 190, pie: 'Arrastra la pieza con defecto hasta su peso.',
    asas: p => [{ k: 'x', min: Math.max(...p.d), max: 40, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [X40(v.x), 96], de: x => (x - 30) / 7.2 }],
    ok: (v, p) => casi(media([...p.d, v.x]) - med([...p.d, v.x]), p.dif),
    sol: PSOL, texto: p => `${PSOL(p).x} g`,
    dib(v, K, p, f) {
      const todo = [...p.d, v.x], m = media(todo), me = med(todo);
      let s = regla(K, X40, 130, 0, 40, 2, 5) + K.l(X40(0), 112, X40(40), 112, 'ls');
      s += ord(p.d).map((d, i) => K.r(X40(d) - 6, 100 - (i % 2) * 14, 12, 12, 'fz', 2)).join('') + K.r(X40(v.x) - 7, 86, 14, 20, 'ff', 2);
      return s + K.f(f, K.l(X40(me), 40, X40(me), 116, 'lg gr') + K.t(X40(me), 34, `mediana ${N(me)}`, 's tg', 'end') + K.l(X40(m), 52, X40(m), 116, 'la gr') + K.t(X40(m) + 4, 52, `promedio ${N(m)}`, 's ta', 'start'));
    },
    aviso: (v, p) => { const t = [...p.d, v.x]; return `Así el promedio es ${N(media(t))} y la mediana, ${N(med(t))}: la diferencia es ${N(media(t) - med(t))}. La pieza pesada mueve el promedio, no la mediana.`; },
    bien: (v, p) => { const t = [...p.d, v.x]; return `Las siete suman ${suma(t)}: promedio ${N(media(t))}. La mediana sigue en ${N(med(t))}: un dato extremo no la mueve.`; },
    lee: (v, p) => `$\\dfrac{${suma(p.d)} + ${v.x}}{${p.d.length + 1}}$`,
  });

  // 6 · Tacto · Dos filas: el mismo percentil en dos grupos de distinto tamaño.
  XG.tacto('percentil-dos-filas', {
    guia: [['drag', 'Arrastra la marca de cada fila: las piezas de la izquierda quedan por debajo.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ a: 0, b: 0 }), alto: () => 200, pie: 'Arrastra la marca de cada fila.',
    asas: p => [
      { k: 'a', min: 0, max: p.na, paso: 1, teclaH: true, cara: XG.asa.v, en: v => [24 + v.a * 290 / p.na, 74], de: x => (x - 24) / 290 * p.na },
      { k: 'b', min: 0, max: p.nb, paso: 1, teclaH: true, cara: XG.asa.v, en: v => [24 + v.b * 290 / p.nb, 154], de: x => (x - 24) / 290 * p.nb }],
    ok: (v, p) => v.a === p.na * p.pc / 100 && v.b === p.nb * p.pc / 100,
    sol: p => ({ a: p.na * p.pc / 100, b: p.nb * p.pc / 100 }), texto: p => `${p.na * p.pc / 100} y ${p.nb * p.pc / 100} por debajo`,
    dib(v, K, p, f) {
      const fila = (n, y, k) => Array.from({ length: n }, (_, i) => K.r(24 + i * 290 / n + 0.6, y - 12, 290 / n - 1.2, 24, i < k ? 'fa' : 'fc', 1)).join('');
      const s = K.t(24, 42, `turno de la mañana: ${p.na} piezas`, 's tm', 'start') + fila(p.na, 74, v.a) + K.t(24, 122, `turno de la tarde: ${p.nb} piezas`, 's tm', 'start') + fila(p.nb, 154, v.b);
      return s + K.f(f, K.t(316, 104, `${N(v.a / p.na * 100)} %`, 's ta', 'end') + K.t(316, 186, `${N(v.b / p.nb * 100)} %`, 's ta', 'end'));
    },
    aviso: (v, p) => `Dejaste ${v.a} de ${p.na} y ${v.b} de ${p.nb} por debajo. El percentil no cuenta piezas: es el porcentaje de cada fila.`,
    bien: (v, p) => `El percentil ${p.pc} deja el ${p.pc} % por debajo: ${v.a} de ${p.na} y ${v.b} de ${p.nb}.`,
  });

  // 7 · Suelta · La grúa de bodega: se sube la carga por la escala y, al soltar, va a su estante.
  XG.suelta('grua-percentil', {
    guia: [['drag', 'Sube la carga por la escala y suelta: la grúa la deja en ese estante.', { tile: '●', slot: 'ahí' }]],
    alto: 220, ms: 1500, pie: 'Sube la carga y suéltala.',
    asa: t => ({ min: 0, max: t.max, paso: t.paso, ini: 0, cara: XG.asa.v, en: x => [110, 196 - x / t.max * 160], de: (px, py) => (196 - py) / 160 * t.max }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const Y = q => 196 - q / t.max * 160;
      let s = K.l(150, 24, 150, 200, 'lm gr') + K.l(60, 24, 320, 24, 'lm gr');
      for (let k = 0; k <= 10; k++) { const q = t.max * k / 10; s += K.l(146, Y(q), 156, Y(q), 'lm') + (k % 2 ? '' : K.t(162, Y(q) + 4, N(q), 's tm', 'start')); }
      for (let k = 1; k <= 4; k++) s += K.l(236, 196 - k * 40, 330, 196 - k * 40, 'ls');
      const q = f ? ease(f) : 0, cx = K.lerp(110, 280, q);
      s += K.l(cx, 24, cx, Y(x) - 14, 'lm') + K.r(cx - 16, Y(x) - 14, 32, 22, 'fg', 3);
      return s + K.f(f >= 1 ? 1 : 0, K.t(280, Y(x) - 20, N(x), `b ${x === t.r ? 'to' : 'tf'}`));
    },
    falla: (t, x) => `Quedó en ${N(x)}. ${t.f}`,
    cuenta: t => `$${t.c}$`,
  });

  // ================================================================================ lección 3 · el estadio de entrenamiento
  const PX = x => 40 + x * 26, PY = y => 196 - y * 16;   // plano de 0 a 10 por 0 a 10
  const plano = (K, ex, ey) => {
    let s = '';
    for (let i = 0; i <= 10; i++) s += K.l(PX(i), PY(0), PX(i), PY(10), i ? 'lr' : 'lm') + K.l(PX(0), PY(i), PX(10), PY(i), i ? 'lr' : 'lm');
    for (let i = 0; i <= 10; i += 2) s += K.t(PX(i), PY(0) + 15, i, 's tm') + (i ? K.t(PX(0) - 6, PY(i) + 4, i, 's tm', 'end') : '');
    return s + K.t(PX(10), PY(0) + 30, ex, 's tm', 'end') + K.t(PX(0) - 4, PY(10) - 8, ey, 's tm', 'start');
  };
  const ajuste = pts => { const mx = media(pts.map(q => q[0])), my = media(pts.map(q => q[1])); let xy = 0, xx = 0; pts.forEach(([x, y]) => { xy += (x - mx) * (y - my); xx += (x - mx) ** 2; }); const m = xx ? xy / xx : 0; return { m, b: my - m * mx }; };
  const rectaEn = (K, m, b, cls) => K.l(PX(0), PY(lim(b, -1, 11)), PX(10), PY(lim(b + 10 * m, -1, 11)), cls);
  const aguja = (K, x, y, r) => {   // medidor de r, de −1 a 1
    const [a, b] = K.at(x, y, 24, 180 - (r + 1) * 90);
    return K.r(x - 38, y - 44, 76, 58, 'fc', 8) + K.arc(x, y, 28, 0, 180, 'lm') + K.t(x - 30, y + 12, '−1', 's tm') + K.t(x + 30, y + 12, '1', 's tm') + K.t(x, y - 32, '0', 's tm') + K.l(x, y, a, b, 'lf gr') + K.c(x, y, 3, 'fF');
  };

  // 1 · Ensayo · El punto rebelde: se mueve un solo punto y se mira qué le pasa a la correlación.
  XG.ensayo('punto-rebelde', {
    guia: [['drag', 'Arrastra el punto de la manija por el plano y toca ▶: el medidor responde.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve el punto rebelde y mira qué le pasa a la correlación.', alto: () => 236, ms: 2000, lanza: () => [318, 214],
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    asas: () => [{ k: ['x', 'y'], min: [0, 0], max: [10, 10], paso: [1, 1], r: 12, cara: XG.asa.xy, en: v => [PX(v.x), PY(v.y)], de: (x, y) => [(x - 40) / 26, (196 - y) / 16] }],
    logra: (v, p) => { const r = corr([...p.pts, [v.x, v.y]]); return r > p.de && r < p.a; },
    resultado: (v, p) => `Con el punto en (${v.x}, ${v.y}), la correlación quedó en ${N(corr([...p.pts, [v.x, v.y]]))}.`,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `una correlación entre ${p.de} y ${p.a}`,
    aviso: (v, p) => `Un punto lejos de la tendencia la debilita más cuanto más lejos queda, sobre todo en un extremo de la nube. Debe quedar entre ${p.de} y ${p.a}: positiva, pero débil.`,
    bien: (v, p) => `Un solo punto lejos de la nube bajó la correlación a ${N(corr([...p.pts, [v.x, v.y]]))}: los atípicos pesan mucho, y la nube sigue subiendo.`,
    dib(v, K, p, t, mem) {
      const antes = ajuste([...p.pts, p.ini]), luego = ajuste([...p.pts, [v.x, v.y]]), q = t > 0 ? ease(t) : 0;
      let s = plano(K, 'semanas de trote', 'km/h');
      s += p.pts.map(([x, y]) => K.c(PX(x), PY(y), 5, 'fA')).join('');
      mem.rastros.forEach(r => { s += K.f(0.45, `<g class="rastro">${K.c(PX(r.v.x), PY(r.v.y), 5, 'fF')}${K.t(PX(r.v.x) + 8, PY(r.v.y) - 6, N(corr([...p.pts, [r.v.x, r.v.y]])), 's tf', 'start')}</g>`); });
      if (t > 0) s += rectaEn(K, K.lerp(antes.m, luego.m, q), K.lerp(antes.b, luego.b, q), 'lg gr') + K.c(PX(v.x), PY(v.y), 7, 'fF') + K.f(q, aguja(K, 290, 100, K.lerp(corr([...p.pts, p.ini]), corr([...p.pts, [v.x, v.y]]), q)));
      else s += K.c(PX(v.x), PY(v.y), 7, 'fF');
      return s;
    },
  });

  // 2 · Tacto · El experimento: la temperatura de un día con los helados del otro. Los ahogados solo siguen al calor.
  const RT = { a: 92, w: 170 };
  XG.tacto('experimento-playa', {
    guia: [['drag', 'Mueve el termómetro y la nevera de helados del día de prueba.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ T: 20, H: 0 }), alto: () => 236, pie: 'Arma el día de prueba con sus dos palancas.', ms: 1800, vive: true,
    asas: () => [
      { k: 'T', min: 20, max: 36, paso: 2, teclaH: true, cara: XG.asa.h, en: v => [RT.a + (v.T - 20) / 16 * RT.w, 190], de: x => 20 + (x - RT.a) / RT.w * 16 },
      { k: 'H', min: 0, max: 400, paso: 50, teclaH: true, cara: XG.asa.h, en: v => [RT.a + v.H / 400 * RT.w, 220], de: x => (x - RT.a) / RT.w * 400 }],
    ok: (v, p) => v.T === p.A[0] && v.H === p.B[1],
    sol: p => ({ T: p.A[0], H: p.B[1] }), texto: p => `${p.A[0]} °C con ${p.B[1]} helados`,
    vivo: () => 'Los bañistas en problemas dependen de lo que pongas',
    dib(v, K, p, f, mem) {
      const ola = Math.sin((mem.reloj || 0) * 1.6) * 3, ah = d => Math.round((d - 20) / 2);
      let s = K.r(0, 112 + ola, 340, 44, 'fa sn', 0) + K.r(0, 150, 340, 16, 'fg sn', 0);
      [['A', p.A, 14], ['B', p.B, 112]].forEach(([n, [t, h], x]) => { s += K.r(x, 14, 92, 60, 'fc', 6) + K.t(x + 46, 30, `día ${n}`, 's tm') + K.t(x + 46, 47, `${t} °C · ${h} helados`, 's') + K.t(x + 46, 64, `${ah(t)} en problemas`, 's tf'); });
      s += K.r(214, 14, 112, 60, 'fz', 6) + K.t(270, 30, 'día de prueba', 's');
      for (let i = 0; i < ah(v.T); i++) s += K.c(24 + i * 20, 128 + ola + (i % 2) * 5, 5, 'fF');
      for (let i = 0; i < v.H / 50; i++) s += K.r(220 + (i % 4) * 26, 140 - Math.floor(i / 4) * 14, 18, 10, 'fc', 3);
      s += K.t(12, 194, 'calor', 's tm', 'start') + K.l(RT.a, 190, RT.a + RT.w, 190, 'lm gr') + K.t(RT.a + RT.w + 12, 194, `${v.T} °C`, 's ta', 'start');
      s += K.t(12, 224, 'helados', 's tm', 'start') + K.l(RT.a, 220, RT.a + RT.w, 220, 'lm gr') + K.t(RT.a + RT.w + 12, 224, `${v.H}`, 's ta', 'start');
      return s + K.f(f, K.t(270, 50, `${ah(v.T)} en problemas`, 's tf') + K.t(270, 66, 'como el día A', 's to'));
    },
    aviso: (v, p) => (v.T !== p.A[0] ? 'Si cambias la temperatura ya no se sabe qué movió a los bañistas: deja el calor del día A.' : 'Ahora cambia solo los helados: pon los del día B.'),
    bien: () => 'Con el calor del día A y los helados del día B hay tantos en problemas como el día A: los helados no los causaban, el calor movía a los dos.',
  });

  // 3 · Tacto · La correlación perfecta: los dos últimos puntos en la misma línea que los demás.
  const PSOL3 = p => { const { m, b } = ajuste(p.pts); return { a: m * p.xs[0] + b, b: m * p.xs[1] + b }; };
  XG.tacto('nube-perfecta', {
    guia: [['drag', 'Sube o baja los dos últimos puntos de la nube.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ a: 5, b: 5 }), alto: () => 236, pie: 'Mueve los dos últimos puntos.',
    asas: p => [
      { k: 'a', min: 0, max: 10, paso: 1, cara: XG.asa.v, en: v => [PX(p.xs[0]), PY(v.a)], de: (x, y) => (196 - y) / 16 },
      { k: 'b', min: 0, max: 10, paso: 1, cara: XG.asa.v, en: v => [PX(p.xs[1]), PY(v.b)], de: (x, y) => (196 - y) / 16 }],
    ok: (v, p) => casi(corr([...p.pts, [p.xs[0], v.a], [p.xs[1], v.b]]), p.r),
    sol: PSOL3, texto: p => { const s = PSOL3(p); return `(${p.xs[0]}, ${s.a}) y (${p.xs[1]}, ${s.b})`; },
    dib(v, K, p, f) {
      const todo = [...p.pts, [p.xs[0], v.a], [p.xs[1], v.b]], aj = ajuste(todo);
      let s = plano(K, 'minutos de calentamiento', 'molestias');
      s += p.pts.map(([x, y]) => K.c(PX(x), PY(y), 5, 'fA')).join('');
      return s + K.f(f, rectaEn(K, aj.m, aj.b, 'lg d') + aguja(K, 290, 70, corr(todo)) + K.t(290, 102, `r = ${N(corr(todo))}`, 's ta'));
    },
    aviso: (v, p) => `Así la correlación es ${N(corr([...p.pts, [p.xs[0], v.a], [p.xs[1], v.b]]))}. Para −1 todos los puntos deben quedar en una sola recta que baja.`,
    bien: () => 'Todos en una recta que baja: correlación −1, la más fuerte posible en sentido negativo.',
  });

  // 4 · Ensayo · La recta del entrenador: debe pasar por el punto de los promedios y subir como se pide.
  const RSOL = p => { const mx = media(p.pts.map(q => q[0])), my = media(p.pts.map(q => q[1])); return { a: my - p.m * mx, b: my + p.m * (10 - mx) }; };
  XG.ensayo('recta-entrenador', {
    guia: [['drag', 'Arrastra los dos extremos de la recta y toca ▶: se miden los errores de cada atleta.', { tile: '●', slot: 'ahí' }]],
    pie: 'Ajusta la recta de tendencia por sus dos extremos y pruébala.', alto: () => 240, ms: 2200, lanza: () => [318, 218],
    ini: () => ({ a: 5, b: 5 }),
    asas: () => [
      { k: 'a', min: 0, max: 10, paso: 1, cara: XG.asa.v, en: v => [PX(0), PY(v.a)], de: (x, y) => (196 - y) / 16 },
      { k: 'b', min: 0, max: 10, paso: 1, cara: XG.asa.v, en: v => [PX(10), PY(v.b)], de: (x, y) => (196 - y) / 16 }],
    logra: (v, p) => { const mx = media(p.pts.map(q => q[0])), my = media(p.pts.map(q => q[1])); return casi(v.a + (v.b - v.a) * mx / 10, my) && Math.abs((v.b - v.a) / 10 - p.m) <= 0.05; },
    resultado: (v, p) => { const mx = media(p.pts.map(q => q[0])), y = v.a + (v.b - v.a) * mx / 10; return `En x = ${N(mx)} tu recta vale ${N(y)} y sube ${N((v.b - v.a) / 10)} por cada hora.`; },
    sol: RSOL, texto: p => { const s = RSOL(p); return `de (0, ${N(s.a)}) a (10, ${N(s.b)})`; },
    aviso: (v, p) => `El punto de los promedios es el centro de la nube; desde él la recta sube ${p.m} por cada hora, hacia los dos lados.`,
    bien: (v, p) => `Pasa por el centro de la nube y sube ${p.m} por hora: es la recta de tendencia, con los errores repartidos arriba y abajo.`,
    lee: v => `$y = ${v.a} + ${T((v.b - v.a) / 10)}\\,x$`,
    dib(v, K, p, t, mem) {
      const m = (v.b - v.a) / 10;
      let s = plano(K, 'horas de pesas', 'segundos ganados') + p.pts.map(([x, y]) => K.c(PX(x), PY(y), 5, 'fA')).join('');
      mem.rastros.forEach(r => { s += K.f(0.45, `<g class="rastro">${K.l(PX(0), PY(r.v.a), PX(10), PY(r.v.b), 'lf')}</g>`); });
      s += K.l(PX(0), PY(v.a), PX(10), PY(v.b), 'lg gr');
      if (t > 0) {
        p.pts.forEach(([x, y], i) => { const q = lim(t * 2 - i * 0.12, 0, 1), yr = v.a + m * x; if (q > 0) s += K.l(PX(x), PY(y), PX(x), PY(K.lerp(y, yr, q)), y > yr ? 'lo' : 'lf'); });
        const mx = media(p.pts.map(q => q[0])), my = media(p.pts.map(q => q[1]));
        s += K.f(lim(t * 2 - 1, 0, 1), K.c(PX(mx), PY(my), 7, 'fG') + K.t(PX(mx) + 10, PY(my) + 20, 'promedios', 's tg', 'start'));
      }
      return s;
    },
  });

  // 5 · Tacto · Arma la nube: sentido con la pendiente y fuerza con el desorden.
  const RR = { a: 100, w: 150 };
  const nubeDe = (p, v) => p.xs.map((x, i) => [x, 5 + v.s * 0.5 * (x - 4.5) + v.n * p.e[i]]);
  XG.tacto('fuerza-signo', {
    guia: [['drag', 'Una palanca inclina la nube y la otra la desordena.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ s: 0, n: 0 }), alto: () => 254, pie: 'Inclina y desordena la nube con las dos palancas.',
    asas: () => [
      { k: 's', min: -2, max: 2, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [RR.a + (v.s + 2) / 4 * RR.w, 222], de: x => -2 + (x - RR.a) / RR.w * 4 },
      { k: 'n', min: 0, max: 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [RR.a + v.n / 3 * RR.w, 244], de: x => (x - RR.a) / RR.w * 3 }],
    ok: (v, p) => { const r = corr(nubeDe(p, v)); return r >= p.de && r <= p.a; },
    sol: p => ({ ...p.sol }), texto: p => `una nube con r entre ${N(p.de)} y ${N(p.a)}`,
    dib(v, K, p, f) {
      const pts = nubeDe(p, v), r = corr(pts);
      let s = plano(K, 'semanas', 'segundos');
      s += pts.map(([x, y]) => K.c(PX(x), PY(lim(y, 0, 10)), 5, 'fA')).join('');
      s += K.t(12, 226, 'inclina', 's tm', 'start') + K.l(RR.a, 222, RR.a + RR.w, 222, 'lm gr') + K.t(12, 248, 'desordena', 's tm', 'start') + K.l(RR.a, 244, RR.a + RR.w, 244, 'lm gr');
      return s + K.f(f, aguja(K, 290, 70, r) + K.t(290, 102, `r = ${N(r)}`, 's ta'));
    },
    aviso: (v, p) => { const r = corr(nubeDe(p, v)); return `Tu nube tiene r = ${N(r)}. ${r >= 0 ? 'No baja: el signo pide que una suba mientras la otra baja.' : r < p.de ? 'Baja, pero demasiado en línea: desordénala más.' : 'Baja muy poco en línea: inclínala más o desordénala menos.'}`; },
    bien: (v, p) => `r = ${N(corr(nubeDe(p, v)))}: la inclinación da el signo y el desorden le quita fuerza.`,
  });

  // 6 · Tacto · Predecir dentro y fuera de los datos: con la misma recta, a una edad medida y a una lejana.
  const YE = h => 200 - (h - 80) * 0.85, XE = e => 60 + e * 8;
  XG.tacto('extrapola-estatura', {
    guia: [['drag', 'Sube o baja las dos marcas de estatura.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ a: 80, b: 80 }), alto: () => 236, pie: 'Pon las dos estaturas que da la recta.', ms: 1700,
    asas: p => [
      { k: 'a', min: 80, max: 280, paso: 4, cara: XG.asa.v, en: v => [XE(p.x1), YE(v.a)], de: (x, y) => 80 + (200 - y) / 0.85 },
      { k: 'b', min: 80, max: 280, paso: 4, cara: XG.asa.v, en: v => [XE(p.x2), YE(v.b)], de: (x, y) => 80 + (200 - y) / 0.85 }],
    ok: (v, p) => v.a === p.b + p.m * p.x1 && v.b === p.b + p.m * p.x2,
    sol: p => ({ a: p.b + p.m * p.x1, b: p.b + p.m * p.x2 }), texto: p => `${p.b + p.m * p.x1} cm y ${p.b + p.m * p.x2} cm`,
    dib(v, K, p, f) {
      let s = K.l(XE(0), 200, XE(32), 200, 'lm') + K.l(XE(0), 200, XE(0), YE(285), 'lm');
      for (let e = 0; e <= 30; e += 5) s += K.t(XE(e), 216, e, 's tm');
      for (let h = 120; h <= 280; h += 40) s += K.l(XE(0) - 3, YE(h), XE(32), YE(h), 'lr') + K.t(XE(0) - 6, YE(h) + 4, h, 's tm', 'end');
      s += K.t(XE(32), 230, 'años', 's tm', 'end') + K.r(XE(p.d[0][0]) - 4, 26, XE(p.d.at(-1)[0]) - XE(p.d[0][0]) + 8, 174, 'fo d', 4) + K.t((XE(p.d[0][0]) + XE(p.d.at(-1)[0])) / 2, 20, 'medidos', 's to');
      s += p.d.map(([e, h]) => K.c(XE(e), YE(h), 4.5, 'fA')).join('') + K.l(XE(p.x1), 200, XE(p.x1), YE(285), 'ls d') + K.l(XE(p.x2), 200, XE(p.x2), YE(285), 'ls d');
      return s + K.f(f, K.l(XE(0), YE(p.b), XE(31), YE(p.b + p.m * 31), 'lg d') + K.t(XE(p.x2) - 12, YE(v.b) + 4, `${v.b} cm: ¡nadie mide eso!`, 's tf', 'end'));
    },
    aviso: (v, p) => `La recta empieza en ${p.b} y sube ${p.m} cm por año; úsala igual en las dos edades, aunque una quede fuera de los datos.`,
    bien: (v, p) => `Dentro de los datos, ${v.a} cm es razonable. A los ${p.x2} años da ${v.b} cm: la recta solo vale donde se midió.`,
    lee: (v, p) => `$${p.b} + ${p.m} \\cdot ${p.x2} = ${p.b + p.m * p.x2}$`,
  });

  // 7 · Suelta · La pista: el atleta corre hasta la marca que se deja al soltar.
  XG.suelta('sprint-tendencia', {
    guia: [['drag', 'Arrastra la marca por la pista y suelta: el atleta corre hasta allí.', { tile: '●', slot: 'ahí' }]],
    alto: 190, ms: 1600, pie: 'Deja la marca y suelta: el atleta corre.',
    asa: t => ({ min: 0, max: t.max, paso: 1, ini: 0, cara: XG.asa.h, en: x => [30 + x / t.max * 290, 90], de: px => (px - 30) / 290 * t.max }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const X = q => 30 + q / t.max * 290;
      let s = K.r(20, 60, 310, 60, 'fz', 10) + K.l(20, 90, 330, 90, 'ls d');
      for (let k = 0; k <= 10; k++) { const q = t.max * k / 10; s += K.l(X(q), 124, X(q), 130, 'lm') + (k % 2 ? '' : K.t(X(q), 146, N(q), 's tm')); }
      const q = f ? ease(f) : 0, cx = K.lerp(X(0), X(x), q), paso = Math.sin(q * 30) * 4;
      s += K.c(cx, 70, 5, 'fA') + K.l(cx, 75, cx, 92, 'la gr') + K.l(cx, 92, cx - 5 + paso, 108, 'la') + K.l(cx, 92, cx + 5 - paso, 108, 'la') + K.l(cx, 82, cx + 7, 88 - paso, 'la');
      return s + K.f(f >= 1 ? 1 : 0, K.t(X(x), 172, N(x), `b ${x === t.r ? 'to' : 'tf'}`));
    },
    falla: (t, x) => `Llegó a ${N(x)}. ${t.f}`,
    cuenta: t => `$${t.c}$`,
  });

  return { N, media, desv, rango, med, cinco, corr, ajuste };
})();
