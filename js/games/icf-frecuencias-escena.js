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
