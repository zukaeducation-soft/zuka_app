// Preicfes · Matemáticas · mundo icf-ma-numeros: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Tres ambientes, uno por lección: el museo de escalas (de lo diminuto a lo enorme), la feria de los clubes (fichas y
// diagramas) y la escalera de los rebotes (escalones, ramas y saltos). La escena nunca escribe la respuesta mientras se arma.
const MANUM = (() => {
  const N = x => String(Math.round(x * 1000) / 1000).replace('-', '−');
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sup = e => (e < 0 ? '⁻' : '') + String(Math.abs(e)).split('').map(d => SUP[+d]).join('');
  const pot = e => `10${sup(e)}`;
  const rx = (r, v) => r.x0 + (v - r.min) / (r.max - r.min) * (r.x1 - r.x0);
  const dx = (r, px) => r.min + (px - r.x0) / (r.x1 - r.x0) * (r.max - r.min);
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  const mcm = (a, b) => a / mcd(a, b) * b;
  // Un riel con sus marcas (una por paso, si caben) y su rótulo a la izquierda.
  const riel = (K, r, et, cls = 's tm') => {
    let s = K.l(r.x0, r.y, r.x1, r.y, 'lm gr');
    const n = Math.round((r.max - r.min) / (r.paso || 1));
    if (n <= 45) for (let i = 0; i <= n; i++) { const x = r.x0 + i / n * (r.x1 - r.x0); s += K.l(x, r.y - 3, x, r.y + 3, 'lm'); }
    return s + (et !== undefined && et !== '' ? K.t(14, r.y + 4, et, cls, 'start') : '');
  };
  const asaRiel = (k, r) => ({ k, min: r.min, max: r.max, paso: r.paso || 1, teclaH: true, cara: XG.asa.h, en: v => [rx(r, v[k]), r.y], de: x => dx(r, x) });
  const dec = q => { const s = q.toFixed(3); return Math.abs(Number(s) - q) < 1e-12 ? String(Number(s)) : `${s}…`; };

  // ═════════════ Lección 1 · el museo de escalas ═════════════

  // 1 · Vitrinas en la regla de escalas (ensayo, repara la escena). Tres objetos del museo quedaron en el piso equivocado
  // de la regla de potencias de diez: justo donde los deja el error típico (contar ceros, contar cifras). Se corren y se
  // enciende la regla: un barrido de luz pasa y dice cuáles vitrinas quedaron bien, sin decir dónde va cada una.
  const VR = { x0: 26, x1: 314, y: 46, min: -9, max: 6, fil: [92, 138, 184] };
  const vX = e => rx(VR, e);
  XG.ensayo('vitrinas-escala', {
    guia: [['drag', 'Corre cada vitrina a su potencia de diez y toca ▶: la regla se enciende.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre las tres vitrinas por sus rieles y enciende la regla.', alto: () => 262, ms: 2300, vive: true,
    lanza: () => [300, 244],
    ini: p => Object.fromEntries(p.obj.map((o, i) => [`e${i}`, o.ini])),
    asas: p => p.obj.map((o, i) => ({ k: `e${i}`, min: VR.min, max: VR.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [vX(v[`e${i}`]), VR.fil[i] + 20], de: x => dx(VR, x) })),
    logra: (v, p) => p.obj.every((o, i) => v[`e${i}`] === o.e),
    resultado: (v, p) => {
      const b = p.obj.filter((o, i) => v[`e${i}`] === o.e).length;
      return b === p.obj.length ? 'Las tres vitrinas se encendieron en verde.' : `Se encendieron bien ${b} de ${p.obj.length} vitrinas: las rojas están en otro piso.`;
    },
    sol: p => Object.fromEntries(p.obj.map((o, i) => [`e${i}`, o.e])),
    texto: p => p.obj.map(o => `${o.n}: ${o.m} · ${pot(o.e)} m`).join('; '),
    aviso: () => 'Corre la coma hasta que adelante quede una sola cifra distinta de cero: cada lugar a la derecha baja el exponente en uno; cada lugar a la izquierda lo sube.',
    bien: (v, p) => `${p.obj.map(o => `${o.v} = ${o.m} · ${pot(o.e)} m`).join('; ')}. Cada vitrina en el piso de su exponente.`,
    lee: (v, p) => `$${p.obj.map((o, i) => `${o.m} \\cdot 10^{${v[`e${i}`]}}`).join(',\\quad ')}$`,
    dib(v, K, p, t, mem) {
      const luz = t > 0 ? 0.6 : 0.4 + 0.18 * Math.sin((mem.reloj || 0) * 1.7);
      let s = K.f(luz, K.c(170, -40, 110, 'fg'));
      s += K.r(VR.x0 - 10, VR.y - 10, VR.x1 - VR.x0 + 20, 20, 'fc', 10);
      for (let e = VR.min; e <= VR.max; e++) {
        const x = vX(e), g = e % 3 === 0;
        s += K.l(x, VR.y - (g ? 7 : 4), x, VR.y + (g ? 7 : 4), 'lm');
        if (g) s += K.t(x, VR.y - 16, pot(e), 's tm');
      }
      const bx = VR.x0 + t * (VR.x1 - VR.x0);
      if (t > 0 && t < 1) s += K.l(bx, VR.y - 12, bx, 226, 'lg d');
      p.obj.forEach((o, i) => {
        const y = VR.fil[i], ry = y + 20, e = v[`e${i}`], x = vX(e), bien = e === o.e, paso = t > 0 && bx >= x - 0.5;
        s += K.t(14, y, `${i + 1}. ${o.n}: ${o.v}`, 's', 'start') + K.l(VR.x0, ry, VR.x1, ry, 'ls');
        (mem.rastros || []).forEach(r => { const q = vX(r.v[`e${i}`]); s += K.l(q, ry - 8, q, ry + 8, 'lf rastro'); });
        s += K.p([[x, VR.y + 11], [x - 6, VR.y + 21], [x + 6, VR.y + 21]], paso ? (bien ? 'fo' : 'ff') : 'fA') + K.t(x, VR.y + 33, i + 1, 's ta');
        if (paso) s += K.t(326, y, bien ? `${o.m} · ${pot(o.e)}` : '✗ otro piso', bien ? 's to' : 's tf', 'end');
      });
      return s;
    },
  });

  // 2 · La coma y el exponente (tacto, dos condiciones a la vez): se corre la coma y se gira el exponente. Debe seguir
  // valiendo lo mismo y quedar adelante un número entre 1 y 10. La balanza de las dos condiciones sale al comprobar.
  const CP = { w: 34, ty: 40, ry: 106, er: { x0: 46, x1: 294, y: 204, min: -7, max: 7, paso: 1 } };
  const cpX0 = p => (340 - (p.dig.length * CP.w - 4)) / 2;
  const cpComa = (p, c) => cpX0(p) + c * CP.w - 2;
  const cpPrimera = p => p.dig.search(/[1-9]/);
  const cpMant = (p, c) => { const iz = p.dig.slice(0, c).replace(/^0+(?=\d)/, ''), de = p.dig.slice(c); return de ? `${iz}.${de}` : iz; };
  const cpIgual = (v, p) => v.e === p.c0 - v.c;
  const cpEntre = (v, p) => v.c === cpPrimera(p) + 1;
  XG.tacto('coma-y-potencia', {
    guia: [['drag', 'Corre la coma entre las cifras y el exponente por su riel; al comprobar se pesan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre la coma y el exponente.', alto: () => 232,
    ini: p => ({ c: p.c0, e: 0 }),
    asas: p => [{ k: 'c', min: 1, max: p.dig.length, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [cpComa(p, v.c), CP.ry], de: x => (x - cpX0(p) + 2) / CP.w }, asaRiel('e', CP.er)],
    ok: (v, p) => cpIgual(v, p) && cpEntre(v, p),
    sol: p => ({ c: cpPrimera(p) + 1, e: p.c0 - cpPrimera(p) - 1 }),
    texto: p => `${cpMant(p, cpPrimera(p) + 1)} · ${pot(p.c0 - cpPrimera(p) - 1)}`,
    aviso: (v, p) => (!cpEntre(v, p) ? `Adelante quedó ${cpMant(p, v.c)}: la coma va justo después de la primera cifra que no es cero.`
      : `La coma corrió ${v.c - p.c0} lugares a la derecha y el número creció: el exponente tiene que bajar lo mismo para que valga igual.`),
    bien: (v, p) => `${cpMant(p, p.c0)} = ${cpMant(p, v.c)} · ${pot(v.e)}: la coma corrió ${v.c - p.c0} lugares a la derecha y el exponente bajó ${v.c - p.c0}.`,
    lee: v => `$\\text{exponente: } ${v.e}$`,
    dib(v, K, p, f) {
      const x0 = cpX0(p), pr = cpPrimera(p), cx = cpComa(p, v.c);
      let s = K.f(1 - f, K.t(170, 22, p.et, 's tm'));
      s += K.f(f, K.t(18, 22, `${cpIgual(v, p) ? '✓' : '✗'} vale lo mismo`, cpIgual(v, p) ? 's to' : 's tf', 'start') + K.t(322, 22, `${cpEntre(v, p) ? '✓' : '✗'} adelante, entre 1 y 10`, cpEntre(v, p) ? 's to' : 's tf', 'end'));
      p.dig.split('').forEach((d, i) => {
        const x = x0 + i * CP.w, muda = i < pr && i < v.c - 1;
        s += K.r(x, CP.ty, 30, 34, i >= pr ? 'fa' : 'fc', 6) + K.t(x + 15, CP.ty + 23, d, muda ? 'b tm' : 'b');
      });
      s += K.l(cx, CP.ty + 40, cx, CP.ry - 14, 'lf') + K.c(cx, CP.ty + 38, 4.5, 'fF');
      s += K.t(170, 154, `${cpMant(p, v.c)} · ${pot(v.e)}`, 'b ta');
      s += riel(K, CP.er) + K.t(170, 186, 'exponente', 's tm');
      [-6, -3, 0, 3, 6].forEach(e => { s += K.t(rx(CP.er, e), 226, N(e), 's tm'); });
      return s;
    },
  });

  // 3 · La ranura (tacto, construye con condiciones): una fracción de denominador de una cifra que caiga en una ranura
  // angosta. La barra no trae regla: el decimal se calcula; la regla y la ranura aparecen al comprobar.
  const RB = { x0: 30, x1: 310, y: 58, h: 36, d: { x0: 96, x1: 300, y: 184, min: 2, max: 9, paso: 1 } };
  const rbX = q => RB.x0 + q * (RB.x1 - RB.x0);
  const rbCae = (v, p) => v.n < v.d && v.n / v.d > p.lo && v.n / v.d < p.hi;
  XG.tacto('ranura-fraccion', {
    guia: [['drag', 'Corre el borde de lo pintado y cambia en cuántas partes se corta la barra.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corta la barra y pinta sus partes.', alto: () => 212,
    ini: () => ({ n: 1, d: 2 }),
    asas: () => [
      { ...asaRiel('d', RB.d), limita: v => v.n < v.d },
      { k: 'n', min: 1, max: 8, paso: 1, teclaH: true, cara: XG.asa.h, limita: v => v.n < v.d, en: v => [rbX(v.n / v.d), RB.y + RB.h + 22], de: (x, y, v) => (x - RB.x0) / (RB.x1 - RB.x0) * v.d }],
    ok: (v, p) => rbCae(v, p),
    sol: p => ({ n: p.sol[0], d: p.sol[1] }),
    texto: p => `${p.sol[0]}/${p.sol[1]}`,
    aviso: (v, p) => `${v.n}/${v.d} = ${dec(v.n / v.d)}: ${v.n / v.d <= p.lo ? 'queda antes de' : 'se pasa de'} la ranura, que va de ${p.lo.toFixed(2)} a ${p.hi.toFixed(2)}.`,
    bien: (v, p) => `${v.n}/${v.d} = ${dec(v.n / v.d)}: cae entre ${p.lo.toFixed(2)} y ${p.hi.toFixed(2)}.`,
    lee: v => `$\\tfrac{${v.n}}{${v.d}} = ${v.n} \\div ${v.d}$`,
    dib(v, K, p, f) {
      const e = rbX(v.n / v.d), bien = rbCae(v, p);
      let s = K.t(170, 22, `la ranura: entre ${p.lo.toFixed(2)} y ${p.hi.toFixed(2)}`, 's tg') + K.t(RB.x0, 50, '0', 's tm') + K.t(RB.x1, 50, '1', 's tm');
      s += K.r(RB.x0, RB.y, RB.x1 - RB.x0, RB.h, 'fc', 4) + K.r(RB.x0, RB.y, e - RB.x0, RB.h, 'fa', 4);
      for (let i = 1; i < v.d; i++) { const x = rbX(i / v.d); s += K.l(x, RB.y, x, RB.y + RB.h, 'lm'); }
      s += K.l(e, RB.y + RB.h, e, RB.y + RB.h + 9, 'la');
      s += K.f(f, K.r(rbX(p.lo), RB.y - 6, rbX(p.hi) - rbX(p.lo), RB.h + 12, 'fg', 1) + Array.from({ length: 9 }, (_, k) => K.l(rbX((k + 1) / 10), RB.y + RB.h, rbX((k + 1) / 10), RB.y + RB.h + 6, 'lm')).join(''));
      s += K.t(150, 152, `${v.n}/${v.d}`, 'b ta', 'end') + K.f(f, K.t(160, 152, `= ${dec(v.n / v.d)}`, bien ? 'b to' : 'b tf', 'start'));
      return s + riel(K, RB.d, 'partes');
    },
  });

  // 4 · Cortes comunes (tacto): dos barras con fracciones de distinto tamaño; se elige en cuántas partes iguales cortar
  // las dos para que sus bordes caigan en un corte. Al comprobar, se suman los pedazos.
  const CC = { x0: 60, x1: 310, ya: 40, yb: 96, h: 32, k: { x0: 60, x1: 310, y: 214, min: 2, max: 30, paso: 1 } };
  const ccX = q => CC.x0 + q * (CC.x1 - CC.x0);
  const ccEn = (k, fr) => (k * fr[0]) % fr[1] === 0;
  XG.tacto('cortes-comunes', {
    guia: [['drag', 'Corre el riel: las dos barras se cortan en esa cantidad de partes iguales.', { tile: '●', slot: 'ahí' }]],
    pie: 'Elige en cuántas partes iguales cortar las dos barras.', alto: () => 238,
    ini: () => ({ k: 2 }),
    asas: () => [asaRiel('k', CC.k)],
    ok: (v, p) => ccEn(v.k, p.a) && ccEn(v.k, p.b),
    sol: p => ({ k: mcm(p.a[1], p.b[1]) }),
    texto: p => `${mcm(p.a[1], p.b[1])} partes iguales`,
    aviso: (v, p) => { const m = ccEn(v.k, p.a) ? p.b : p.a; return `Con ${v.k} partes, el borde de ${m[0]}/${m[1]} no cae en un corte: ${v.k} no se reparte exacto en ${m[1]} grupos.`; },
    bien: (v, p) => { const a = v.k * p.a[0] / p.a[1], b = v.k * p.b[0] / p.b[1]; return `${v.k} se reparte en ${p.a[1]} y en ${p.b[1]}: ${p.a[0]}/${p.a[1]} = ${a}/${v.k} y ${p.b[0]}/${p.b[1]} = ${b}/${v.k}; juntos, ${a + b}/${v.k}.`; },
    dib(v, K, p, f) {
      let s = '';
      [[p.a, CC.ya, 'fg', 'lg', 'tg'], [p.b, CC.yb, 'fa', 'la', 'ta']].forEach(([fr, y, cf, cl, ct]) => {
        const e = ccX(fr[0] / fr[1]);
        s += K.r(CC.x0, y, CC.x1 - CC.x0, CC.h, 'fc', 4) + K.r(CC.x0, y, e - CC.x0, CC.h, cf, 4) + K.t(14, y + 22, `${fr[0]}/${fr[1]}`, `b ${ct}`, 'start');
        for (let i = 1; i < fr[1]; i++) s += K.l(ccX(i / fr[1]), y - 5, ccX(i / fr[1]), y, 'lm');
        s += K.l(e, y - 6, e, y + CC.h + 6, `${cl} gr`);
      });
      for (let i = 1; i < v.k; i++) { const x = ccX(i / v.k); s += K.l(x, CC.ya, x, CC.yb + CC.h, 'lr'); }
      const ok = ccEn(v.k, p.a) && ccEn(v.k, p.b), a = v.k * p.a[0] / p.a[1], b = v.k * p.b[0] / p.b[1];
      s += K.f(f, K.r(CC.x0, 146, CC.x1 - CC.x0, 26, 'fc', 4) + K.r(CC.x0, 146, ccX((a + b) / v.k) - CC.x0, 26, ok ? 'fo' : 'ff', 4) + K.t(14, 164, 'juntos', 's tm', 'start')
        + K.t(185, 190, ok ? `${a}/${v.k} + ${b}/${v.k} = ${a + b}/${v.k}` : 'los bordes no caen en un corte', ok ? 's to' : 's tf'));
      return s + riel(K, CC.k) + K.t(14, 218, v.k, 'b ta', 'start');
    },
  });

  // 5 · La fila de bacterias (ensayo): ¿cuántas bacterias en fila miden lo que el grano? Se arma la cantidad en notación
  // científica y se lanza: la fila crece hasta su largo de verdad. Solo dice si se quedó corta o se pasó.
  const FB = { g0: 40, gl: 200, y: 64, fy: 112, a: { x0: 110, x1: 250, y: 204, min: 1, max: 9, paso: 1 }, b: { x0: 110, x1: 250, y: 236, min: 0, max: 6, paso: 1 } };
  const fbLargo = (v, p) => v.a * 10 ** (v.b + p.chico[1] - p.grande[1]) * p.chico[0] / p.grande[0];   // en granos
  const fbJusto = (v, p) => Math.abs(fbLargo(v, p) - 1) < 1e-9;
  XG.ensayo('fila-bacterias', {
    guia: [['drag', 'Arma cuántas bacterias van en la fila y toca ▶: la fila crece hasta su largo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la cantidad de bacterias y lanza la fila.', alto: () => 262, ms: 2200, vive: true,
    lanza: () => [304, 244],
    ini: () => ({ a: 1, b: 0 }),
    asas: () => [asaRiel('a', FB.a), asaRiel('b', FB.b)],
    logra: (v, p) => fbJusto(v, p),
    resultado: (v, p) => (fbJusto(v, p) ? 'La fila mide justo lo que el grano.' : fbLargo(v, p) < 1 ? 'La fila se quedó corta: no alcanza el grano.' : 'La fila se pasó del grano.'),
    sol: p => { const r = p.grande[0] / p.chico[0] * 10 ** (p.grande[1] - p.chico[1]), b = Math.floor(Math.log10(r) + 1e-9); return { a: Math.round(r / 10 ** b), b }; },
    texto: p => `${p.grande[0] / p.chico[0]} · ${pot(p.grande[1] - p.chico[1])} bacterias`,
    aviso: () => 'Divide el largo del grano entre el de una bacteria: los números de adelante se dividen y los exponentes se restan.',
    bien: (v, p) => `${p.grande[0]} ÷ ${p.chico[0]} = ${v.a} y ${N(p.grande[1])} − (${N(p.chico[1])}) = ${v.b}: hacen falta ${v.a} · ${pot(v.b)} bacterias.`,
    lee: (v, p) => `$${v.a} \\cdot 10^{${v.b}} \\cdot ${p.chico[0]} \\cdot 10^{${p.chico[1]}}\\,\\text{m}$`,
    dib(v, K, p, t, mem) {
      const L = fbLargo(v, p) * FB.gl * t, fin = Math.min(L, 290);
      let s = K.t(FB.g0 + FB.gl / 2, 36, `${p.grande[2]}: ${p.grande[0]} · ${pot(p.grande[1])} m`, 's tg') + K.r(FB.g0, FB.y - 14, FB.gl, 28, 'fg', 14);
      s += K.l(FB.g0, FB.y + 18, FB.g0, FB.fy + 12, 'lm d') + K.l(FB.g0 + FB.gl, FB.y + 18, FB.g0 + FB.gl, FB.fy + 12, 'lm d');
      (mem.rastros || []).forEach(r => { const q = FB.g0 + Math.min(fbLargo(r.v, p) * FB.gl, 290); s += K.l(q, FB.fy - 9, q, FB.fy + 9, 'lf rastro'); });
      if (t > 0) {
        s += K.l(FB.g0, FB.fy, FB.g0 + fin, FB.fy, 'la gr xv-fluye') + K.c(FB.g0 + fin, FB.fy, 4, t >= 1 ? (fbJusto(v, p) ? 'fo' : 'ff') : 'fA');
        if (L > 290) s += K.ar(FB.g0 + 270, FB.fy - 14, FB.g0 + 292, FB.fy - 14, 'la') + K.t(FB.g0 + 250, FB.fy - 20, 'sigue…', 's ta', 'end');
      }
      // La lupa: una bacteria que se mueve sola.
      const w = Math.sin((mem.reloj || 0) * 2.4) * 3;
      s += K.c(62, 158, 26, 'fc') + K.l(50 + w, 152, 72 + w, 164, 'la gr') + K.t(96, 154, `${p.chico[2]}: ${p.chico[0]} · ${pot(p.chico[1])} m`, 's ta', 'start');
      s += K.t(170, 184, `${v.a} · ${pot(v.b)} bacterias`, 'b ta');
      return s + riel(K, FB.a, 'número') + riel(K, FB.b, 'potencia');
    },
  });

  // 6 · El mural (tacto, dos condiciones): un mural de baldosas con una parte en porcentaje y otra en decimal.
  const MU = { x0: 50, y0: 22, w: 30, h: 22, az: { x0: 80, x1: 310, y: 192, min: 0, max: 40, paso: 1 }, dor: { x0: 80, x1: 310, y: 226, min: 0, max: 40, paso: 1 } };
  const muCabe = (v, p) => v.az + v.dor <= p.total;
  XG.tacto('mural-porcentaje', {
    guia: [['drag', 'Corre los dos rieles: las baldosas se pintan de azul y de dorado.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pinta las baldosas del mural.', alto: () => 246,
    ini: () => ({ az: 0, dor: 0 }),
    asas: () => [{ ...asaRiel('az', MU.az), limita: muCabe }, { ...asaRiel('dor', MU.dor), limita: muCabe }],
    ok: (v, p) => v.az * 100 === p.pct * p.total && Math.abs(v.dor - p.dec * p.total) < 1e-9,
    sol: p => ({ az: p.pct * p.total / 100, dor: Math.round(p.dec * p.total) }),
    texto: p => `${p.pct * p.total / 100} azules y ${Math.round(p.dec * p.total)} doradas`,
    aviso: (v, p) => `El ${p.pct} % es ${p.pct} de cada 100: halla cuántas de las ${p.total} son; ${p.dec} del mural es multiplicar ${p.dec} por ${p.total}.`,
    bien: (v, p) => `${p.pct} % de ${p.total} = ${v.az}; ${p.dec} · ${p.total} = ${v.dor}; quedan ${p.total - v.az - v.dor} blancas, ${p.total - v.az - v.dor}/${p.total} del mural.`,
    lee: (v, p) => `$\\tfrac{${v.az}}{${p.total}}\\ \\text{azul},\\ \\tfrac{${v.dor}}{${p.total}}\\ \\text{dorado}$`,
    dib(v, K, p, f) {
      let s = '';
      const cols = p.cols, filas = Math.ceil(p.total / cols);
      for (let i = 0; i < p.total; i++) {
        const x = MU.x0 + (i % cols) * MU.w, y = MU.y0 + Math.floor(i / cols) * MU.h;
        s += K.r(x + 1, y + 1, MU.w - 2, MU.h - 2, i < v.az ? 'fa' : i < v.az + v.dor ? 'fg' : 'fc', 3);
      }
      const yb = MU.y0 + filas * MU.h + 18, okA = v.az * 100 === p.pct * p.total, okD = Math.abs(v.dor - p.dec * p.total) < 1e-9;
      s += K.f(1 - f, K.t(170, yb, `el ${p.pct} % azul y ${p.dec} del mural dorado`, 's tm'));
      s += K.f(f, K.t(90, yb, `${p.pct} % → ${v.az} ${okA ? '✓' : '✗'}`, okA ? 's to' : 's tf') + K.t(250, yb, `${p.dec} → ${v.dor} ${okD ? '✓' : '✗'}`, okD ? 's to' : 's tf'));
      return s + riel(K, MU.az, 'azul', 's ta') + riel(K, MU.dor, 'dorado', 's tg');
    },
  });

  // 7 · El ascensor de escalas (suelta): los pisos son potencias de diez; se lleva la cabina al piso del exponente que
  // pide la cuenta y, al soltarla, abre sus puertas.
  const AS = { y0: 236, u: 16, x: 170 };
  const asY = e => AS.y0 - (e + 6) * AS.u;
  const PISOS = { [-6]: 'bacteria', [-4]: 'cabello', [-3]: 'hormiga', 0: 'persona', 2: 'edificio', 3: 'montaña', 6: 'país' };
  XG.suelta('ascensor-escalas', {
    guia: [['drag', 'Lleva la cabina al piso de la potencia que pide la cuenta y suéltala.', { tile: '●', slot: 'ahí' }]],
    alto: 262, ms: 1400, pie: 'Lleva la cabina al piso y suéltala.',
    asa: () => ({ min: -6, max: 6, paso: 1, ini: 0, cara: XG.asa.v, en: x => [AS.x, asY(x)], de: (px, py) => (AS.y0 - py) / AS.u - 6 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.r(150, asY(6) - 14, 40, asY(-6) - asY(6) + 28, 'fc', 4);
      for (let e = -6; e <= 6; e++) {
        const y = asY(e);
        s += K.l(144, y, 196, y, 'ls') + K.t(138, y + 4, pot(e), 's tm', 'end') + (PISOS[e] ? K.t(204, y + 4, PISOS[e], 's tm', 'start') : '');
      }
      const y = asY(x), da = x === t.r;
      s += K.l(AS.x, asY(6) - 14, AS.x, y - 8, 'lm');
      s += K.r(AS.x - 14, y - 8, 28, 16, f >= 1 ? (da ? 'fo' : 'ff') : 'fA', 3);
      if (f > 0) s += K.r(AS.x - 7 * f, y - 5, 14 * f, 10, 'fop', 1);
      return s;
    },
    falla: (t, x) => (t.e && t.e[x]) || `Ese es el piso ${pot(x)}. Multiplicar suma los exponentes, dividir los resta y correr la coma a la derecha baja el exponente.`,
    cuenta: t => `$${t.c}$`,
  });

  // ═════════════ Lección 2 · la feria de los clubes ═════════════

  // 1 · La encuesta (tacto, repara y cumple varios totales a la vez): un compañero llenó el diagrama contando dos veces a
  // los que hacen las dos cosas. Se arreglan las cuatro zonas hasta que cuadren todos los datos.
  const EZ = { A: [130, 86], B: [210, 86], r: 58, rieles: [180, 208, 236, 264] };
  const ezR = y => ({ x0: 122, x1: 312, y, min: 0, max: 20, paso: 1 });
  const ezCuadra = (v, p) => ({ A: v.a + v.i === p.nA, B: v.b + v.i === p.nB, T: v.a + v.i + v.b + v.u === p.tot, U: v.u === p.nada });
  XG.tacto('encuesta-zonas', {
    guia: [['drag', 'Corre los cuatro rieles: cada uno cambia el número de una zona del diagrama.', { tile: '●', slot: 'ahí' }]],
    pie: 'Ajusta las cuatro zonas del diagrama.', alto: () => 284,
    ini: p => ({ a: p.ini[0], i: p.ini[1], b: p.ini[2], u: p.ini[3] }),
    asas: () => ['a', 'i', 'b', 'u'].map((k, j) => asaRiel(k, ezR(EZ.rieles[j]))),
    ok: (v, p) => Object.values(ezCuadra(v, p)).every(Boolean),
    sol: p => { const i = p.nA + p.nB - (p.tot - p.nada); return { a: p.nA - i, i, b: p.nB - i, u: p.nada }; },
    texto: p => { const i = p.nA + p.nB - (p.tot - p.nada); return `solo ${p.A} ${p.nA - i}, las dos ${i}, solo ${p.B} ${p.nB - i}, ninguna ${p.nada}`; },
    aviso: (v, p) => {
      const c = ezCuadra(v, p), s = v.a + v.i + v.b + v.u;
      return !c.T ? `Las zonas suman ${s} y en la encuesta hay ${p.tot}: alguien quedó contado dos veces o sobra.`
        : !c.A ? `En el círculo de ${p.A} hay ${v.a + v.i}, y son ${p.nA}: los ${p.nA} incluyen a los del centro.`
          : !c.B ? `En el círculo de ${p.B} hay ${v.b + v.i}, y son ${p.nB}: los ${p.nB} incluyen a los del centro.`
            : `Afuera deben quedar los ${p.nada} que no hacen ninguna.`;
    },
    bien: (v, p) => `Hacen alguna ${p.tot - p.nada}; ${p.nA} + ${p.nB} − ${p.tot - p.nada} = ${v.i} en el centro; solo ${p.A} ${v.a}, solo ${p.B} ${v.b}.`,
    dib(v, K, p, f) {
      const c = ezCuadra(v, p), s0 = v.a + v.i + v.b + v.u;
      let s = K.r(14, 12, 312, 148, 'fn', 8) + K.c(...EZ.A, EZ.r, 'fa') + K.c(...EZ.B, EZ.r, 'fg');
      s += K.t(92, 26, f > 0.5 ? `${p.A}: ${v.a + v.i}` : p.A, f > 0.5 ? (c.A ? 's to' : 's tf') : 's ta') + K.t(250, 26, f > 0.5 ? `${p.B}: ${v.b + v.i}` : p.B, f > 0.5 ? (c.B ? 's to' : 's tf') : 's tg');
      s += K.t(100, 93, v.a, 'b') + K.t(170, 93, v.i, 'b') + K.t(240, 93, v.b, 'b') + K.t(300, 150, v.u, 'b');
      s += K.f(f, K.t(30, 152, `total: ${s0}`, c.T ? 's to' : 's tf', 'start'));
      return s + ['solo ' + p.A, 'las dos', 'solo ' + p.B, 'ninguna'].map((et, j) => riel(K, ezR(EZ.rieles[j]), et)).join('');
    },
  });

  // 2 · Las pulseras (ensayo, reconstruye la causa): cada socio lleva la pulsera de su club; quien es de los dos lleva dos.
  // Se arma cuántos son de los dos y entran todos: la puerta cuenta personas, no pulseras.
  const PU = { k: { x0: 110, x1: 250, y: 214, paso: 1, min: 0 } };
  const puR = p => ({ ...PU.k, max: Math.min(p.r, p.a) });
  const puN = (v, p) => p.r + p.a - v.k;
  XG.ensayo('pulseras-club', {
    guia: [['drag', 'Corre cuántos son de los dos clubes y toca ▶: la gente entra y la puerta cuenta.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma cuántos son de los dos clubes y haz que entren.', alto: () => 244, ms: 2600,
    lanza: () => [304, 222],
    ini: () => ({ k: 0 }),
    asas: p => [asaRiel('k', puR(p))],
    logra: (v, p) => puN(v, p) === p.puerta,
    resultado: (v, p) => (puN(v, p) === p.puerta ? `Entraron ${puN(v, p)} personas: justo las que contó la puerta.` : `Entraron ${puN(v, p)} personas, y la puerta contó ${p.puerta}.`),
    sol: p => ({ k: p.r + p.a - p.puerta }),
    texto: p => `${p.r + p.a - p.puerta} son de los dos clubes`,
    aviso: () => 'Cada persona de los dos clubes lleva dos pulseras: las pulseras que sobran frente a las personas son justo esas personas.',
    bien: (v, p) => `${p.r} + ${p.a} = ${p.r + p.a} pulseras para ${p.puerta} personas: ${v.k} llevan las dos.`,
    lee: (v, p) => `$${p.r} + ${p.a} - ${v.k} = ${puN(v, p)}$`,
    dib(v, K, p, t, mem) {
      const n = puN(v, p), c = t >= 1 ? n : Math.floor(t * n);
      let s = K.t(18, 24, `${p.r} pulseras rojas · ${p.A}`, 's tf', 'start') + K.t(18, 42, `${p.a} pulseras azules · ${p.B}`, 's ta', 'start');
      s += K.r(286, 62, 36, 86, 'fz', 3) + K.t(304, 26, 'la puerta', 's tm') + K.t(304, 44, `contó ${p.puerta}`, 's tg');
      for (let j = 0; j < c; j++) {
        const x = 34 + (j % 12) * 19, y = 72 + Math.floor(j / 12) * 22, dos = j < v.k, roja = j < p.r;
        s += dos ? K.c(x, y, 7, 'fF') + K.c(x, y, 3.5, 'fA') : K.c(x, y, 6, roja ? 'fF' : 'fA');
      }
      if (t > 0) s += K.t(304, 112, c, t >= 1 ? (n === p.puerta ? 'b to' : 'b tf') : 'b');
      (mem.rastros || []).forEach((r, j) => { s += K.t(304, 170 + j * 14, `antes: ${puN(r.v, p)}`, 's tm'); });
      s += K.c(118, 188, 7, 'fF') + K.c(118, 188, 3.5, 'fA') + K.t(132, 192, `${v.k} con las dos`, 's', 'start');
      return s + riel(K, puR(p), 'las dos');
    },
  });

  // 3 · La rejilla de múltiplos (tacto, dos condiciones a la vez): del 1 al 30, A son los múltiplos de a y B los de b.
  // Los que están en los dos se ven con las dos marcas; hay que no contarlos dos veces.
  const RM = { a: { x0: 112, x1: 300, y: 184, min: 2, max: 10, paso: 1 }, b: { x0: 112, x1: 300, y: 220, min: 2, max: 10, paso: 1 } };
  const rmCuenta = (v, p) => { let u = 0, d = 0; for (let n = 1; n <= p.n; n++) { const A = n % v.a === 0, B = n % v.b === 0; if (A || B) u++; if (A && B) d++; } return { u, d }; };
  XG.tacto('rejilla-multiplos', {
    guia: [['drag', 'Corre los dos rieles: se marcan los múltiplos de cada número en la rejilla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Elige de cuánto en cuánto van A y B.', alto: () => 240,
    ini: () => ({ a: 5, b: 5 }),
    asas: () => [asaRiel('a', RM.a), asaRiel('b', RM.b)],
    ok: (v, p) => { const c = rmCuenta(v, p); return c.u === p.union && c.d === p.ambos; },
    sol: p => ({ a: p.sol[0], b: p.sol[1] }),
    texto: p => `A: múltiplos de ${p.sol[0]}; B: múltiplos de ${p.sol[1]} (o al revés)`,
    aviso: (v, p) => { const c = rmCuenta(v, p); return `Quedaron ${c.u} en alguno y ${c.d} en los dos. Recuerda: en alguno = los de A + los de B − los de los dos.`; },
    bien: (v, p) => { const c = rmCuenta(v, p), A = Math.floor(p.n / v.a), B = Math.floor(p.n / v.b); return `A tiene ${A}, B tiene ${B} y ${c.d} están en los dos: ${A} + ${B} − ${c.d} = ${c.u}.`; },
    dib(v, K, p, f) {
      let s = '';
      for (let n = 1; n <= p.n; n++) {
        const c = (n - 1) % 6, r = Math.floor((n - 1) / 6), x = 60 + c * 44, y = 30 + r * 27, A = n % v.a === 0, B = n % v.b === 0;
        s += K.r(x - 19, y - 12, 38, 23, A ? 'fa' : 'fc', 6) + K.t(x, y + 5, n, 's') + (B ? K.c(x + 14, y - 8, 4.5, 'fG') : '');
      }
      const c = rmCuenta(v, p), ok = c.u === p.union && c.d === p.ambos;
      s += K.f(f, K.t(170, 166, `en alguno: ${c.u} · en los dos: ${c.d}`, ok ? 's to' : 's tf'));
      return s + riel(K, RM.a, `A: de ${v.a} en ${v.a}`, 's ta') + riel(K, RM.b, `B: de ${v.b} en ${v.b}`, 's tg');
    },
  });

  // 4 · El portero (ensayo, de las palabras a la operación): se arma la regla de la puerta con dos perillas sobre el
  // dibujo (la operación y si se toma tal cual o lo contrario) y se abre: pasan los que la cumplen.
  const PO = {
    gente: [['Lía', 'a', 62, 66], ['Tom', 'a', 62, 96], ['Sol', 'ab', 120, 66], ['Iván', 'ab', 120, 96], ['Eva', 'b', 178, 66], ['Noé', 'b', 178, 96], ['Ari', 'n', 40, 138], ['Paz', 'n', 200, 138]],
    op: { x0: 40, x1: 220, y: 188, min: 0, max: 3, paso: 1 }, co: { x0: 40, x1: 150, y: 234, min: 0, max: 1, paso: 1 },
  };
  const OPS = ['A ∪ B', 'A ∩ B', 'A − B', 'B − A'];
  const poRegla = (v, z) => { const A = z === 'a' || z === 'ab', B = z === 'b' || z === 'ab', q = [A || B, A && B, A && !B, B && !A][v.op]; return v.co ? !q : q; };
  const poPasan = v => PO.gente.filter(g => poRegla(v, g[1])).map(g => g[0]);
  const poLogra = (v, p) => PO.gente.every(g => poRegla(v, g[1]) === p.meta.includes(g[1]));
  XG.ensayo('portero-conjuntos', {
    guia: [['drag', 'Corre las dos perillas para armar la regla de la puerta y toca ▶ para abrirla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la regla de la puerta y ábrela.', alto: () => 256, ms: 2400,
    lanza: () => [306, 232],
    ini: () => ({ op: 0, co: 0 }),
    asas: () => [asaRiel('op', PO.op), asaRiel('co', PO.co)],
    logra: (v, p) => poLogra(v, p),
    resultado: (v, p) => {
      if (poLogra(v, p)) return `Pasaron justo los ${poPasan(v).length} que debían.`;
      const c = PO.gente.filter(g => poRegla(v, g[1]) && !p.meta.includes(g[1])).length, f = PO.gente.filter(g => !poRegla(v, g[1]) && p.meta.includes(g[1])).length;
      return `Pasaron ${poPasan(v).length}: ${c} sin permiso y ${f} se quedaron afuera sin deber.`;
    },
    sol: p => ({ ...p.sol }),
    texto: p => `${p.sol.co ? 'lo contrario de ' : ''}${OPS[p.sol.op]}`,
    aviso: () => 'Lee la frase despacio, palabra por palabra: piensa primero quiénes NO deben pasar y busca la operación que los deja por fuera, incluidos los de afuera de los dos círculos.',
    bien: v => `Pasan los de ${v.co ? 'lo contrario de ' : ''}${OPS[v.op]}: ${poPasan(v).join(', ')}.`,
    dib(v, K, p, t) {
      let s = K.r(14, 14, 216, 142, 'fn', 8) + K.c(92, 81, 54, 'fn la') + K.c(148, 81, 54, 'fn lg') + K.t(42, 32, 'A', 'b ta') + K.t(200, 32, 'B', 'b tg');
      s += K.r(262, 40, 16, 100, 'fz', 3) + K.t(306, 30, 'adentro', 's tm');
      let j = 0;
      PO.gente.forEach(([nom, z, x, y]) => {
        const pasa = poRegla(v, z), debe = p.meta.includes(z);
        let X = x, Y = y;
        if (t > 0 && pasa) { const k = j++, u = Math.min(1, t * 1.4); X = K.lerp(x, 306, u); Y = K.lerp(y, 54 + k * 20, u); }
        const cls = t >= 1 && pasa !== debe ? 'ff' : pasa ? 'fa' : 'fc';
        s += K.r(X - 18, Y - 10, 36, 18, cls, 9) + K.t(X, Y + 4, nom, 's');
        if (t >= 1 && pasa !== debe) s += K.t(X + 20, Y - 8, pasa ? '✗' : '!', 's tf', 'start');
      });
      s += riel(K, PO.op) + OPS.map((o, i) => K.t(rx(PO.op, i), 170, o, v.op === i ? 's ta' : 's tm')).join('');
      s += riel(K, PO.co) + K.t(rx(PO.co, 0), 216, 'tal cual', v.co === 0 ? 's ta' : 's tm') + K.t(rx(PO.co, 1), 216, 'lo contrario', v.co === 1 ? 's ta' : 's tm');
      return s;
    },
  });

  // 5 · Cien hogares (tacto): dos franjas de la misma calle de 100 casas; se corre una sobre la otra hasta que queden las
  // casas sin ninguna de las dos cosas que dice la encuesta. Sin regla: la calle se cuenta al comprobar.
  const CH = { x0: 30, u: 2.8 };
  const chX = q => CH.x0 + q * CH.u;
  const chJunta = (o, p) => Math.max(0, Math.min(p.A, o + p.B) - o);
  const chNada = (o, p) => p.casas - (p.A + p.B - chJunta(o, p));
  XG.tacto('cien-hogares', {
    guia: [['drag', 'Corre la franja de abajo sobre la calle: cambia cuántas casas tienen las dos cosas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre la segunda franja por la calle.', alto: () => 210,
    ini: p => ({ o: p.casas - p.B }),
    asas: p => [{ k: 'o', min: 0, max: p.casas - p.B, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [chX(v.o + p.B / 2), 105], de: x => (x - CH.x0) / CH.u - p.B / 2 }],
    ok: (v, p) => chNada(v.o, p) === p.nada,
    sol: p => ({ o: p.A - (p.A + p.B - (p.casas - p.nada)) }),
    texto: p => `${p.A + p.B - (p.casas - p.nada)} casas con las dos cosas`,
    aviso: (v, p) => `Quedaron ${chNada(v.o, p)} casas sin nada y deben ser ${p.nada}: piensa cuántas tienen alguna y cuántas se cuentan dos veces.`,
    bien: (v, p) => `Con alguna: ${p.casas - p.nada}. ${p.A} + ${p.B} − ${p.casas - p.nada} = ${chJunta(v.o, p)} tienen las dos.`,
    dib(v, K, p, f) {
      let s = K.t(CH.x0, 36, `${p.An}: ${p.A}`, 's ta', 'start') + K.r(chX(0), 42, p.A * CH.u, 26, 'fa', 4);
      s += K.t(chX(v.o), 86, `${p.Bn}: ${p.B}`, 's tg', 'start') + K.r(chX(v.o), 92, p.B * CH.u, 26, 'fg', 4);
      s += K.l(chX(0), 128, chX(p.casas), 128, 'lm') + K.l(chX(0), 122, chX(0), 134, 'lm') + K.l(chX(p.casas), 122, chX(p.casas), 134, 'lm') + K.t(170, 150, `la calle: ${p.casas} casas`, 's tm');
      const n = chNada(v.o, p), ok = n === p.nada, fin = Math.max(p.A, v.o + p.B);
      s += K.f(f, Array.from({ length: p.casas / 10 + 1 }, (_, k) => K.l(chX(k * 10), 124, chX(k * 10), 132, 'lm')).join('')
        + K.r(chX(fin), 120, (p.casas - fin) * CH.u, 16, ok ? 'fo' : 'ff', 2) + K.t(170, 180, `sin ninguna: ${n}`, ok ? 'b to' : 'b tf')
        + K.l(chX(v.o), 70, chX(v.o), 92, 'lg d') + K.l(chX(Math.min(p.A, v.o + p.B)), 70, chX(Math.min(p.A, v.o + p.B)), 92, 'lg d'));
      return s;
    },
  });

  // 6 · Todos dentro (tacto, de las frases al diagrama): se mueve el círculo de los que bailan hasta que el dibujo diga
  // las tres frases a la vez.
  const TD = { C: [148, 112, 78], P: [258, 112, 46], r: 30, ana: [222, 112], x0: 90, y0: 52, u: 12 };
  const tdPos = v => [TD.x0 + v.x * TD.u, TD.y0 + v.y * TD.u];
  const tdFrases = v => {
    const [x, y] = tdPos(v), dC = Math.hypot(x - TD.C[0], y - TD.C[1]), dP = Math.hypot(x - TD.P[0], y - TD.P[1]), dA = Math.hypot(x - TD.ana[0], y - TD.ana[1]);
    return [dC + TD.r <= TD.C[2], dP < TD.r + TD.P[2], dA > TD.r];
  };
  XG.tacto('todos-dentro', {
    guia: [['drag', 'Arrastra el círculo de los que bailan hasta que el dibujo diga las tres frases.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve el círculo de los que bailan.', alto: () => 236,
    ini: () => ({ x: 14, y: 10 }),
    asas: () => [{ k: ['x', 'y'], min: [0, 0], max: [14, 10], paso: [1, 1], cara: XG.asa.xy, en: v => tdPos(v), de: (x, y) => [(x - TD.x0) / TD.u, (y - TD.y0) / TD.u] }],
    ok: v => tdFrases(v).every(Boolean),
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: () => 'el círculo de los que bailan dentro del de los que cantan, tocando el de los que pintan y sin tocar a Ana',
    aviso: v => { const f = tdFrases(v); return !f[0] ? 'Si todos los que bailan cantan, el círculo de baile no puede salirse del de canto.' : !f[1] ? 'Algunos que bailan pintan: los dos círculos tienen que compartir un pedazo.' : 'Ana no baila: su punto tiene que quedar afuera del círculo de baile.'; },
    bien: () => 'Baile dentro de canto, con un pedazo en pintura y Ana afuera: las tres frases se cumplen.',
    dib(v, K, p, f) {
      const [x, y] = tdPos(v), fr = tdFrases(v);
      let s = K.r(14, 14, 312, 196, 'fn', 8) + K.c(TD.C[0], TD.C[1], TD.C[2], 'fn la') + K.c(TD.P[0], TD.P[1], TD.P[2], 'fn lg');
      s += K.t(84, 40, 'cantan', 's ta') + K.t(286, 58, 'pintan', 's tg') + K.c(x, y, TD.r, 'fa') + K.t(x, y + 4, 'bailan', 's');
      s += K.c(...TD.ana, 4, 'fF') + K.t(TD.ana[0] + 2, TD.ana[1] + 18, 'Ana', 's tf');
      s += K.f(f, ['dentro', 'comparten', 'Ana afuera'].map((t, i) => K.t([22, 128, 238][i], 228, `${fr[i] ? '✓' : '✗'} ${t}`, fr[i] ? 's to' : 's tf', 'start')).join(''));
      return s;
    },
  });

  // 7 · El tubo de fichas (suelta): se marca hasta dónde llega el tubo y, al soltar, caen las fichas.
  const TU = { y0: 238, u: 6.6, x: 170 };
  const tuY = q => TU.y0 - q * TU.u;
  XG.suelta('tubo-fichas', {
    guia: [['drag', 'Sube la marca del tubo hasta la cantidad que responde y suéltala.', { tile: '●', slot: 'ahí' }]],
    alto: 262, ms: 1500, pie: 'Sube la marca del tubo y suéltala.',
    asa: () => ({ min: 0, max: 30, paso: 1, ini: 0, cara: XG.asa.v, en: x => [TU.x + 40, tuY(x)], de: (px, py) => (TU.y0 - py) / TU.u }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.r(TU.x - 22, tuY(30) - 8, 44, 30 * TU.u + 14, 'fc', 10);
      for (let q = 0; q <= 30; q += 5) s += K.l(TU.x - 30, tuY(q), TU.x - 22, tuY(q), 'lm') + K.t(TU.x - 34, tuY(q) + 4, q, 's tm', 'end');
      const lleno = Math.floor(x * Math.min(1, f));
      for (let q = 0; q < lleno; q++) s += K.r(TU.x - 16, tuY(q + 1) + 0.6, 32, TU.u - 1.2, f >= 1 ? (x === t.r ? 'fo' : 'ff') : 'fA', 2);
      s += K.l(TU.x - 26, tuY(x), TU.x + 28, tuY(x), 'la gr');
      return s;
    },
    falla: (t, x) => (t.e && t.e[x]) || 'No es esa cantidad: dibuja las zonas y llénalas del centro hacia afuera.',
    cuenta: t => `$${t.c}$`,
  });

  // ═════════════ Lección 3 · la escalera de los rebotes ═════════════

  // 1 · La pelota que rebota (ensayo, predice y mira): se pone la marca del odómetro donde se cree que se queda la
  // distancia total (bajando y subiendo) y se suelta la pelota. Seis rebotes no alcanzan para verlo: hay que pensarlo.
  const PR = { piso: 214, u: 3, gx: 262, x0: 40, esc: 17.5 };
  const prLim = p => p.h + 2 * p.h * p.r[0] / (p.r[1] - p.r[0]);
  const prCuenta = (p, k) => { let d = p.h, h = p.h; for (let i = 0; i < k; i++) { h = h * p.r[0] / p.r[1]; d += 2 * h; } return d; };
  // Posición de la pelota y distancia recorrida al tiempo t (0 a 1) de seis rebotes.
  const prVuelo = (p, t) => {
    const altos = [p.h];
    for (let i = 0; i < 6; i++) altos.push(altos[i] * p.r[0] / p.r[1]);
    const dur = altos.map((a, i) => (i ? 2 : 1) * Math.sqrt(a)), tot = dur.reduce((a, b) => a + b, 0);
    let q = t * tot, d = 0;
    for (let i = 0; i < altos.length; i++) {
      const a = altos[i], T = dur[i];
      if (q <= T || i === altos.length - 1) {
        const u = Math.min(1, q / T);
        if (!i) return { y: a * (1 - u * u), d: a * u * u, x: u / altos.length };
        const sub = u < 0.5, w = sub ? 1 - (1 - 2 * u) ** 2 : 1 - (2 * u - 1) ** 2;
        return { y: a * w, d: d + (sub ? a * w : 2 * a - a * w), x: (i + u) / altos.length };
      }
      q -= T; d += i ? 2 * a : a;
    }
    return { y: 0, d, x: 1 };
  };
  XG.ensayo('pelota-rebota', {
    guia: [['drag', 'Pon la marca del odómetro donde crees que se queda el total y toca ▶.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon tu marca en el odómetro y suelta la pelota.', alto: () => 252, ms: 3200, vive: true,
    lanza: () => [314, 234],
    ini: () => ({ m: 0 }),
    asas: p => [{ k: 'm', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [PR.gx, PR.piso - v.m * PR.u], de: (x, y) => (PR.piso - y) / PR.u }],
    logra: (v, p) => Math.abs(v.m - prLim(p)) < 1e-9,
    resultado: (v, p) => {
      const L = prLim(p), d6 = prCuenta(p, 6);
      if (Math.abs(v.m - L) < 1e-9) return 'La cuenta se acerca a tu marca rebote tras rebote, sin pasarla.';
      if (v.m < d6) { let k = 0; while (prCuenta(p, k) < v.m) k++; return k ? `La cuenta pasó tu marca en el rebote ${k}.` : 'La cuenta pasó tu marca en la primera caída.'; }
      return v.m < L ? 'Tras seis rebotes aún no llega a tu marca, pero sigue sumando: la pasará más adelante.' : 'Tras seis rebotes no llega a tu marca, y nunca llegará: los rebotes se achican.';
    },
    sol: p => ({ m: prLim(p) }),
    texto: p => `${N(prLim(p))} m en total`,
    aviso: (v, p) => `Baja ${p.h} m una vez; cada rebote sube y baja, así que cuenta dos veces. Las subidas se acercan a un número: súmalo dos veces y agrega la primera caída.`,
    bien: (v, p) => { const s = prLim(p) - p.h; return `Las subidas se acercan a ${N(s / 2)} m; subir y bajar es ${N(s)} m; con la primera caída: ${p.h} + ${N(s)} = ${N(prLim(p))} m.`; },
    lee: v => `$\\text{tu marca: } ${v.m}\\ \\text{m}$`,
    dib(v, K, p, t, mem) {
      const b = t > 0 ? prVuelo(p, t) : { y: p.h, d: 0, x: 0 }, bx = PR.x0 + 20 + b.x * 150, flota = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2.2) * 2;
      let s = K.l(18, PR.piso, 226, PR.piso, 'lm gr') + K.l(PR.x0, PR.piso, PR.x0, PR.piso - p.h * PR.esc, 'lm d') + K.t(PR.x0 - 6, PR.piso - p.h * PR.esc + 4, `${p.h} m`, 's tm', 'end');
      s += K.c(bx, PR.piso - 8 - b.y * PR.esc + flota, 8, 'fF');
      // El odómetro: la cuenta de lo recorrido sube por dentro; afuera, la marca del estudiante y las de antes.
      s += K.r(PR.gx - 10, PR.piso - p.max * PR.u - 6, 20, p.max * PR.u + 6, 'fc', 6) + K.t(PR.gx, PR.piso + 16, '0', 's tm') + K.t(PR.gx, PR.piso - p.max * PR.u - 12, 'recorrido', 's tm');
      if (t > 0) s += K.r(PR.gx - 6, PR.piso - b.d * PR.u, 12, b.d * PR.u, t >= 1 && Math.abs(v.m - prLim(p)) < 1e-9 ? 'fo' : 'fA', 3);
      (mem.rastros || []).forEach(r => { const y = PR.piso - r.v.m * PR.u; s += K.l(PR.gx - 18, y, PR.gx + 18, y, 'lf rastro'); });
      const my = PR.piso - v.m * PR.u;
      s += K.l(PR.gx - 22, my, PR.gx + 16, my, 'lg gr');
      if (t >= 1 && Math.abs(v.m - prLim(p)) < 1e-9) s += K.t(PR.gx - 26, my + 4, 'se acerca', 's to', 'end');
      return s;
    },
  });

  // 2 · La escalera de bloques (tacto, construye con dos condiciones): se sube el primer escalón y el segundo; los demás
  // crecen de a lo mismo. Dos escalones lejanos deben quedar con la altura que dice el enunciado.
  const EB = { piso: 216, u: 4, x0: 34, w: 22, paso: 29 };
  const ebX = n => EB.x0 + (n - 1) * EB.paso;
  const ebH = (v, n) => v.a + (n - 1) * v.d;
  XG.tacto('escalera-bloques', {
    guia: [['drag', 'Sube el primer escalón y el segundo: los demás crecen de a lo mismo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Sube los dos primeros escalones.', alto: () => 240,
    ini: () => ({ a: 2, d: 1 }),
    asas: () => [{ k: 'a', min: 1, max: 14, paso: 1, cara: XG.asa.v, en: v => [ebX(1) + EB.w / 2, EB.piso - v.a * EB.u], de: (x, y) => (EB.piso - y) / EB.u },
      { k: 'd', min: 0, max: 4, paso: 1, cara: XG.asa.v, en: v => [ebX(2) + EB.w / 2, EB.piso - (v.a + v.d) * EB.u], de: (x, y, v) => (EB.piso - y) / EB.u - v.a }],
    ok: (v, p) => ebH(v, p.p[0]) === p.p[1] && ebH(v, p.q[0]) === p.q[1],
    sol: p => { const d = (p.q[1] - p.p[1]) / (p.q[0] - p.p[0]); return { a: p.p[1] - (p.p[0] - 1) * d, d }; },
    texto: p => { const d = (p.q[1] - p.p[1]) / (p.q[0] - p.p[0]); return `primer escalón ${p.p[1] - (p.p[0] - 1) * d} y de a ${d}`; },
    vivo: v => `$a_1 = ${v.a},\\ d = ${v.d}$`,
    aviso: (v, p) => `Así el escalón ${p.p[0]} tiene ${ebH(v, p.p[0])} y el ${p.q[0]}, ${ebH(v, p.q[0])}. Entre los dos hay ${p.q[0] - p.p[0]} saltos iguales: reparte la diferencia entre ellos.`,
    bien: (v, p) => `${p.q[1]} − ${p.p[1]} = ${p.q[1] - p.p[1]} en ${p.q[0] - p.p[0]} saltos: de a ${v.d}. Bajando ${p.p[0] - 1} saltos desde ${p.p[1]}: el primero tiene ${v.a}.`,
    dib(v, K, p, f) {
      let s = K.l(18, EB.piso, 326, EB.piso, 'lm gr');
      for (let n = 1; n <= p.n; n++) {
        const h = ebH(v, n), x = ebX(n), clave = n === p.p[0] || n === p.q[0];
        s += K.r(x, EB.piso - h * EB.u, EB.w, h * EB.u, n <= 2 ? 'fa' : 'fc', 2);
        for (let k = 5; k < h; k += 5) s += K.l(x, EB.piso - k * EB.u, x + EB.w, EB.piso - k * EB.u, 'lr');
        s += K.t(x + EB.w / 2, EB.piso + 16, n, clave ? 's tg' : 's tm');
        if (clave) s += K.f(f, K.t(x + EB.w / 2, EB.piso - h * EB.u - 6, h, h === (n === p.p[0] ? p.p[1] : p.q[1]) ? 's to' : 's tf'));
      }
      return s;
    },
  });

  // 3 · Las ramas (ensayo): un árbol que en cada nivel multiplica sus ramas por lo mismo. Se arma cuántas ramas tiene el
  // primer nivel y por cuánto se multiplica, y se deja crecer: se cuentan los niveles que se conocen.
  const RA = { a: { x0: 110, x1: 250, y: 212, min: 1, max: 5, paso: 1 }, r: { x0: 110, x1: 250, y: 242, min: 1, max: 4, paso: 1 }, y: [178, 136, 94, 52] };
  const raN = (v, k) => v.a * v.r ** (k - 1);
  XG.ensayo('ramas-fractal', {
    guia: [['drag', 'Arma las ramas del primer nivel y por cuánto se multiplican; toca ▶ y crece.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma el árbol y déjalo crecer.', alto: () => 264, ms: 2600,
    lanza: () => [306, 244],
    ini: () => ({ a: 1, r: 1 }),
    asas: () => [asaRiel('a', RA.a), asaRiel('r', RA.r)],
    logra: (v, p) => raN(v, 2) === p.l2 && raN(v, 4) === p.l4,
    resultado: v => `En el nivel 2 salieron ${raN(v, 2)} ramas y en el nivel 4, ${raN(v, 4)}.`,
    sol: p => { const r = Math.round(Math.sqrt(p.l4 / p.l2)); return { a: p.l2 / r, r }; },
    texto: p => { const r = Math.round(Math.sqrt(p.l4 / p.l2)); return `${p.l2 / r} ramas al comienzo, por ${r} en cada nivel`; },
    aviso: () => 'De un nivel al siguiente se multiplica por lo mismo: del nivel 2 al 4 hay dos multiplicaciones, no dos sumas.',
    bien: (v, p) => `${p.l2} · ${v.r} · ${v.r} = ${p.l4}: se multiplica por ${v.r}; y el nivel 1 tiene ${p.l2} ÷ ${v.r} = ${v.a}.`,
    lee: v => `$${v.a} \\cdot ${v.r}^{\\,n-1}$`,
    dib(v, K, p, t) {
      let s = K.l(170, 206, 170, 190, 'lm gr');
      const pos = k => { const n = raN(v, k), w = Math.min(250, 12 * n); return Array.from({ length: n }, (_, i) => [n === 1 ? 170 : 170 - w / 2 + i * w / (n - 1), RA.y[k - 1]]); };
      const P = [1, 2, 3, 4].map(pos);
      for (let k = 1; k <= 4; k++) {
        const vis = k === 1 ? 1 : Math.max(0, Math.min(1, t * 4 - (k - 1) + 1));
        s += K.t(14, RA.y[k - 1] + 4, `nivel ${k}`, 's tm', 'start');
        if (!vis) continue;
        const pts = P[k - 1], ver = Math.ceil(pts.length * vis), r = pts.length > 60 ? 1.6 : 3.2;
        pts.slice(0, ver).forEach(([x, y], i) => {
          if (k === 1) s += K.l(170, 190, x, y, 'lr');
          else if (pts.length <= 64) { const [px, py] = P[k - 2][Math.floor(i / v.r)] || [170, 190]; s += K.l(px, py, x, y, 'lr'); }
          s += K.c(x, y, r, 'fA');
        });
      }
      [[2, p.l2], [4, p.l4]].forEach(([k, n]) => {
        s += K.t(326, RA.y[k - 1] - 12, `debe: ${n}`, 's tg', 'end');
        if (t >= 1) s += K.t(326, RA.y[k - 1] + 18, `salió: ${raN(v, k)}`, raN(v, k) === n ? 's to' : 's tf', 'end');
      });
      return s + riel(K, RA.a, `empieza: ${v.a}`) + riel(K, RA.r, `× ${v.r}`);
    },
  });

  // 4 · La cola de la sucesión (tacto): an = c + k/n. Se mueve la línea a la que se acercan los puntos y el primer
  // término; los puntos de la sucesión se dibujan solos.
  const CS = { x0: 40, dx: 24, y0: 214, u: 13 };
  const csX = n => CS.x0 + (n - 1) * CS.dx;
  const csY = q => CS.y0 - (q + 4) * CS.u;
  const csT = (v, n) => v.c + v.k / n;
  const csTex = (c, k) => `a_n = ${c} ${k < 0 ? '-' : '+'} \\tfrac{${Math.abs(k)}}{n}`;
  XG.tacto('cola-sucesion', {
    guia: [['drag', 'Sube o baja la línea de la derecha y el primer punto: la sucesión se redibuja.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve la línea y el primer término.', alto: () => 236,
    ini: () => ({ c: 6, k: 1 }),
    asas: () => [{ k: 'c', min: 0, max: 6, paso: 1, cara: XG.asa.v, en: v => [318, csY(v.c)], de: (x, y) => (CS.y0 - y) / CS.u - 4 },
      { k: 'k', min: -4, max: 4, paso: 1, cara: XG.asa.v, en: v => [csX(1), csY(v.c + v.k)], de: (x, y, v) => (CS.y0 - y) / CS.u - 4 - v.c }],
    ok: (v, p) => v.c === p.lim && Math.abs(csT(v, 2) - p.n2) < 1e-9,
    sol: p => ({ c: p.lim, k: 2 * (p.n2 - p.lim) }),
    texto: p => `$${csTex(p.lim, 2 * (p.n2 - p.lim))}$`,
    vivo: v => `$${csTex(v.c, v.k)}$`,
    aviso: (v, p) => (v.c !== p.lim ? 'La fracción k/n se hace diminuta cuando n crece: la línea a la que se acercan los puntos es el número que va solo.' : `El segundo término es ${v.c} + k/2: haz que dé ${p.n2}.`),
    bien: (v, p) => `${v.c} ${v.k < 0 ? '−' : '+'} ${Math.abs(v.k)}/2 = ${p.n2}; y como ${Math.abs(v.k)}/n se hace diminuta, los términos se acercan a ${v.c}.`,
    dib(v, K, p, f) {
      let s = '';
      for (let q = -4; q <= 10; q += 2) s += K.l(30, csY(q), 306, csY(q), 'ls') + K.t(24, csY(q) + 4, N(q), 's tm', 'end');
      s += K.l(30, csY(v.c), 306, csY(v.c), 'la d');
      for (let n = 1; n <= 12; n++) { s += K.c(csX(n), csY(csT(v, n)), n === 2 ? 5 : 4, n === 2 ? 'fG' : 'fA'); s += K.t(csX(n), CS.y0 + 16, n, 's tm'); }
      s += K.f(f, K.t(csX(2) + 8, csY(csT(v, 2)) - 8, N(csT(v, 2)), Math.abs(csT(v, 2) - p.n2) < 1e-9 ? 's to' : 's tf', 'start') + K.t(300, csY(v.c) - 8, `se acerca a ${v.c}`, v.c === p.lim ? 's to' : 's tf', 'end'));
      return s;
    },
  });

  // 5 · Los palillos (tacto, del patrón a la regla): casitas de palillos que comparten pared. Se arma la regla
  // fijos + por casa · n; al comprobar, la regla cuenta cada figura y la décima.
  const PA = { s: 22, base: 100, fijo: { x0: 112, x1: 300, y: 176, min: 0, max: 6, paso: 1 }, por: { x0: 112, x1: 300, y: 212, min: 1, max: 7, paso: 1 } };
  const paCasas = (K, x0, n) => {
    const s = PA.s, b = PA.base;
    let h = '';
    for (let i = 0; i <= n; i++) h += K.l(x0 + i * s, b, x0 + i * s, b - s, 'la gr');
    for (let i = 0; i < n; i++) {
      const x = x0 + i * s;
      h += K.l(x, b, x + s, b, 'la gr') + K.l(x, b - s, x + s, b - s, 'la gr') + K.l(x, b - s, x + s / 2, b - s - 14, 'la gr') + K.l(x + s / 2, b - s - 14, x + s, b - s, 'la gr');
    }
    return h;
  };
  XG.tacto('palillos-regla', {
    guia: [['drag', 'Corre los dos rieles para armar la regla de los palillos de cada figura.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la regla con los dos rieles.', alto: () => 236,
    ini: () => ({ p: 0, q: 1 }),
    asas: () => [asaRiel('p', PA.fijo), asaRiel('q', PA.por)],
    ok: (v, p) => p.fig.every((c, i) => v.p + v.q * (i + 1) === c),
    sol: p => ({ p: 2 * p.fig[0] - p.fig[1], q: p.fig[1] - p.fig[0] }),
    texto: p => `${2 * p.fig[0] - p.fig[1]} + ${p.fig[1] - p.fig[0]}n palillos`,
    vivo: v => `$${v.p} + ${v.q}\\,n$`,
    aviso: v => `Tu regla da ${[1, 2, 3].map(n => v.p + v.q * n).join(', ')}. Cuenta los palillos de cada figura: lo que crece de una a la otra es lo de cada casa.`,
    bien: v => `Cada casa nueva suma ${v.q} palillos y queda ${v.p} de la primera pared: ${v.p} + ${v.q}n. Con 10 casas, ${v.p + 10 * v.q}.`,
    dib(v, K, p, f) {
      let s = '';
      [[24, 1], [74, 2], [146, 3]].forEach(([x, n], i) => {
        s += paCasas(K, x, n) + K.t(x + n * PA.s / 2, PA.base + 18, `figura ${n}`, 's tm');
        const r = v.p + v.q * n;
        s += K.f(f, K.t(x + n * PA.s / 2, PA.base + 36, `regla: ${r}`, r === p.fig[i] ? 's to' : 's tf'));
      });
      s += K.t(296, 84, '…', 'b tm') + K.f(f, K.t(296, 136, `figura 10: ${v.p + 10 * v.q}`, 's ta'));
      return s + riel(K, PA.fijo, 'fijos') + riel(K, PA.por, 'por casa');
    },
  });

  // 6 · La carrera del ahorro (tacto, predice): uno suma lo mismo cada semana y el otro duplica. Se ven las tres primeras
  // semanas; las demás están tapadas. Se pone la marca en la semana en que el que duplica pasa adelante.
  const AC = { x0: 30, dx: 24, piso: 190, sem: { x0: 102, x1: 294, y: 222, min: 4, max: 12, paso: 1 } };
  const acA = (p, n) => p.a * n, acB = n => 2 ** (n - 1);
  const acCruce = p => { let n = 1; while (acB(n) <= acA(p, n)) n++; return n; };
  XG.tacto('ahorro-carrera', {
    guia: [['drag', 'Corre la marca hasta la semana en que crees que el que duplica pasa adelante.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon la marca en la semana del adelanto.', alto: () => 244,
    ini: () => ({ s: 4 }),
    asas: () => [{ ...asaRiel('s', AC.sem), en: v => [AC.x0 + (v.s - 1) * AC.dx + 9, AC.sem.y], de: x => (x - AC.x0 - 9) / AC.dx + 1 }],
    ok: (v, p) => v.s === acCruce(p),
    sol: p => ({ s: acCruce(p) }),
    texto: p => `la semana ${acCruce(p)}`,
    aviso: (v, p) => `En la semana ${v.s}, el que suma lleva ${acA(p, v.s)} y el que duplica, ${acB(v.s)}. Sigue la cuenta semana por semana.`,
    bien: (v, p) => `Semana ${v.s - 1}: ${acA(p, v.s - 1)} contra ${acB(v.s - 1)}; semana ${v.s}: ${acA(p, v.s)} contra ${acB(v.s)}. Duplicar termina ganando a sumar.`,
    dib(v, K, p, f) {
      const esc = 0.9, alto = q => Math.min(150, q * esc);
      let s = K.l(18, AC.piso, 326, AC.piso, 'lm gr') + K.t(326, 22, `uno suma ${p.a} cada semana; el otro duplica`, 's tm', 'end');
      for (let n = 1; n <= 12; n++) {
        const x = AC.x0 + (n - 1) * AC.dx, ve = n <= 3 || f * 12 > n - 0.5;
        if (ve) {
          const a = alto(acA(p, n)), b = alto(acB(n));
          s += K.r(x, AC.piso - a, 8, a, 'fa', 2) + K.r(x + 10, AC.piso - b, 8, b, 'fg', 2);
          if (acB(n) * esc > 150) s += K.t(x + 14, AC.piso - 154, '↑', 's tg');
        } else s += K.t(x + 9, AC.piso - 8, '?', 's tm');
        s += K.t(x + 9, AC.piso + 14, n, 's tm');
      }
      const mx = AC.x0 + (v.s - 1) * AC.dx + 9;
      s += K.l(mx, 34, mx, AC.piso, 'lf d');
      s += K.f(f, K.t(mx + (mx > 200 ? -6 : 6), 44, v.s === acCruce(p) ? '✓ aquí pasa adelante' : '✗ no es aquí', v.s === acCruce(p) ? 's to' : 's tf', mx > 200 ? 'end' : 'start'));
      return s + K.t(14, 60, 'suma', 's ta', 'start') + K.t(14, 76, 'duplica', 's tg', 'start') + K.l(AC.sem.x0 - 10, AC.sem.y, AC.sem.x1 + 10, AC.sem.y, 'lm') + K.t(14, AC.sem.y + 4, 'semana', 's tm', 'start');
    },
  });

  // 7 · La rana de los peldaños (suelta): se lleva la rana al peldaño que responde y, al soltarla, salta de uno en uno.
  const RP = { x0: 22, dx: 12, y0: 240, dy: 8.2 };
  const rpX = n => RP.x0 + (n - 1) * RP.dx, rpY = n => RP.y0 - (n - 1) * RP.dy;
  XG.suelta('rana-peldanos', {
    guia: [['drag', 'Lleva la rana al peldaño que responde y suéltala: sube saltando.', { tile: '●', slot: 'ahí' }]],
    alto: 262, ms: 1700, pie: 'Lleva la rana al peldaño y suéltala.',
    asa: () => ({ min: 1, max: 25, paso: 1, ini: 1, cara: XG.asa.h, en: x => [rpX(x), rpY(x) - 14], de: px => (px - RP.x0) / RP.dx + 1 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = '';
      for (let n = 1; n <= 25; n++) {
        const X = rpX(n), Y = rpY(n);
        s += K.pl([[X - 6, Y + RP.dy], [X - 6, Y], [X + 6, Y]], 'lm');
        if (n % 5 === 0 || n === 1) s += K.t(X + 4, Y + 16, n, 's tm');
      }
      const k = f > 0 ? 1 + (x - 1) * Math.min(1, f) : x, base = Math.min(24, Math.floor(k)), u = k - base;
      const X = K.lerp(rpX(base), rpX(base + 1), u), Y = K.lerp(rpY(base), rpY(base + 1), u) - 6 - Math.sin(Math.PI * u) * 10;
      s += K.c(X, Y, 6, f >= 1 ? (x === t.r ? 'fo' : 'ff') : 'fG');
      if (f >= 1) s += K.c(rpX(x), rpY(x) + 2, 3, x === t.r ? 'fo' : 'ff');
      return s;
    },
    falla: (t, x) => (t.e && t.e[x]) || 'No es ese peldaño: escribe los primeros términos y busca la regla.',
    cuenta: t => `$${t.c}$`,
  });

  return { pot, rmCuenta, tdFrases, prLim };
})();
