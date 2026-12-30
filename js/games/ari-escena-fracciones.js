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
    ok: (v, p) => v.k === cabe(p), sol: p => ({ k: cabe(p) }), texto: p => `$${p.a[1] === 1 ? p.a[0] : tf(...p.a)} \\div ${tf(...p.b)} = ${cabe(p)}$ ${vaso(p, cabe(p))}`, alto: () => 198, ms: 1800, pie: 'Mueve cuántos vasos.',
    dib(v, K, p, f) {
      const k = R(v.k), d = p.b[1], L = Math.ceil(p.a[0] / p.a[1]), T = L * d, u = 300 / T, hay = p.a[0] * d / p.a[1], w = p.b[0] * u;
      const ver = !p.oculta || f > 0;
      let h = K.t(20, 18, ver ? `hay ${p.a[1] === 1 ? p.a[0] : p.a.join('/')} L` : 'hay: calcúlalo', 'ta', 'start') + K.t(320, 18, `${vaso(p, 1)}: ${p.b.join('/')} L`, 'tg', 'end');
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
    bien: (v, p) => `En ${p.a[1] === 1 ? p.a[0] : p.a.join('/')} L cabe ${v.k} veces un ${vaso(p, 1)} de ${p.b.join('/')} L.`,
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
