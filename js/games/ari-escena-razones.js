// Aritmética · mundo «Razones, proporciones y porcentajes» (spec 2026-12-03-aritmetica-revision): juegos dibujados sobre
// XG.figura, XG.rotula y XG.tiros, con prefijo rz-. Jarras que se revuelven, balanzas, mapas, etiquetas de precio, la
// cuadrícula de 100 y la barra del 100 %. Ninguno dice el resultado mientras se responde: al comprobar, la escena ejecuta lo
// que eligió el estudiante y muestra por qué.
{
  const R = Math.round;
  const r2 = x => Math.round(x * 100) / 100;
  const milT = n => mil(n).replace(/ /g, '\\,');   // miles dentro de una fórmula
  const mil = n => { const [a, b] = String(r2(n)).split('.'); return a.replace(/\B(?=(\d{3})+$)/g, ' ') + (b ? `.${b}` : ''); };
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const figura = (nombre, d) => { XG.figura(nombre, d); ariGuia(nombre, 'figura'); };
  const rotula = (nombre, d) => { XG.rotula(nombre, { fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), aviso: avisa, bien: p => p.ok, ...d }); ariGuia(nombre, 'rotula'); };
  const conTex = s => (/\$/.test(s) || !/[\\^_]/.test(s) ? s : `$${s}$`);   // la cuenta va a tex(): sin $…$ saldría escrita con barras
  const tiros = (nombre, d) => { XG.tiros(nombre, d.cuenta ? { ...d, cuenta: (...a) => conTex(String(d.cuenta(...a))) } : d); ariGuia(nombre, 'tiros'); };
  // Manijas sobre la figura: a lo largo de una pista horizontal o vertical.
  const pista = (k, min, max, paso, x0, x1, y, rot) => ({ k, min, max, paso, rot, en: v => [x0 + (v[k] - min) * (x1 - x0) / (max - min), y], de: x => min + (x - x0) * (max - min) / (x1 - x0) });
  const alza = (k, min, max, paso, yb, yt, x, rot) => ({ k, min, max, paso, rot, en: v => [x, yb - (v[k] - min) * (yb - yt) / (max - min)], de: (x, y) => min + (yb - y) * (max - min) / (yb - yt) });
  const sl = (k, min, max, paso, et) => ({ k, min, max, paso, et });

  // ------------------------------------------------------------------------------------------------ piezas de dibujo
  // Jarra con a partes de color (abajo) y b de base (arriba) para una capacidad cap. Con f la mezcla se revuelve: el color
  // se reparte y queda más o menos fuerte según cuánto color hay en el total.
  const jarra = (K, x, y, w, h, a, b, cap, f, tinte = 'fG', base = 'fg') => {
    const u = h / cap, ha = Math.max(0, a) * u, hb = Math.max(0, b) * u, fondo = y + h, top = fondo - ha - hb, fu = a + b > 0 ? a / (a + b) : 0;
    const capas = K.r(x + 2, fondo - ha, w - 4, ha, `${tinte} sn`, 2) + K.r(x + 2, top, w - 4, hb, 'fc sn', 2);
    const mezcla = K.r(x + 2, top, w - 4, ha + hb, `${base} sn`, 2) + K.f(fu * 1.5, K.r(x + 2, top, w - 4, ha + hb, `${tinte} sn`, 2));
    return K.f(1 - f, capas) + K.f(f, mezcla) + K.r(x, y, w, h, 'fn', 7) + K.arc(x + w, y + h * 0.42, h * 0.2, 90, -90, '');
  };
  // Balanza: a > 0 baja el plato izquierdo. Rótulos sobre cada plato.
  const balanza = (K, cx, y, a, izq, der) => {
    const c = Math.cos(a * Math.PI / 180) * 104, s = Math.sin(a * Math.PI / 180) * 104, L = [cx - c, y + s], D = [cx + c, y - s];
    let h = K.p([[cx, y], [cx - 16, y + 84], [cx + 16, y + 84]], 'fc') + K.l(cx - 40, y + 84, cx + 40, y + 84, 'gr') + K.l(L[0], L[1], D[0], D[1], 'gr');
    for (const [P, t] of [[L, izq], [D, der]]) h += K.l(P[0], P[1], P[0] - 26, P[1] + 34, 'lm') + K.l(P[0], P[1], P[0] + 26, P[1] + 34, 'lm') + K.r(P[0] - 38, P[1] + 34, 76, 8, 'fa', 4) + K.t(P[0], P[1] + 28, t, 's');
    return h + K.c(cx, y, 5, 'fk');
  };
  // Etiqueta de precio con su ojal.
  const etiqueta = (K, x, y, w, h, txt, cls = 'fc', tcls = 'b') => K.p([[x, y + h / 2], [x + 14, y], [x + w, y], [x + w, y + h], [x + 14, y + h]], cls) + K.c(x + 12, y + h / 2, 3, 'fop') + K.t(x + 14 + (w - 14) / 2, y + h / 2 + 6, txt, tcls);
  const persona = (K, x, y, cls = 'fc', e = 1) => K.c(x, y - 9 * e, 5 * e, cls) + K.r(x - 6 * e, y - 3 * e, 12 * e, 13 * e, cls, 5 * e);
  // Cuadrícula de 100 casillas de lado s; se pintan k.
  const cien = (K, x, y, s, k, cls = 'fa') => {
    let h = K.r(x, y, s * 10, s * 10, 'fc', 2);
    for (const i of rango(Math.min(100, R(k)))) h += K.r(x + (i % 10) * s, y + Math.floor(i / 10) * s, s, s, cls, 1);
    for (let i = 1; i < 10; i++) h += K.l(x + i * s, y, x + i * s, y + 10 * s, 'ls') + K.l(x, y + i * s, x + 10 * s, y + i * s, 'ls');
    return h;
  };
  // Barra del 100 % partida en décimos.
  const cienPor = (K, x, y, w, h, marcas = true) => {
    let s = K.r(x, y, w, h, 'fc', 4);
    for (let i = 1; i < 10; i++) s += K.l(x + i * w / 10, y, x + i * w / 10, y + h, 'lm');
    return marcas ? s + K.t(x, y + h + 16, '0 %', 's tm') + K.t(x + w / 2, y + h + 16, '50 %', 's tm') + K.t(x + w, y + h + 16, '100 %', 's tm') : s;
  };

  // ============================================================================== 1 · razones: comparar dividiendo
  // Seguir la receta: en la jarra nueva ya está el jugo; se echa el agua.  params { a, b, ja, max }   v { k }
  figura('rz-receta-jugo', {
    ini: () => ({ k: 0 }), manijas: p => [sl('k', 0, p.max, 1, 'vasos de agua')],
    ok: (v, p) => v.k * p.a === p.ja * p.b, sol: p => ({ k: p.ja * p.b / p.a }),
    texto: p => `$${p.ja} \\div ${p.a} = ${p.ja / p.a}$ veces la receta: $${p.ja / p.a} \\cdot ${p.b} = ${p.ja * p.b / p.a}$ vasos de agua`, alto: () => 214, ms: 1600, pie: 'Echa el agua y comprueba: la jarra se revuelve.',
    dib(v, K, p, f) {
      const k = R(v.k), cap = p.ja + p.max;
      let h = K.t(70, 18, 'receta', 's tm') + jarra(K, 44, 30, 52, 110, p.a, p.b, p.a + p.b, 1) + K.t(70, 158, `${p.a} jugo : ${p.b} agua`, 's');
      h += K.t(220, 18, 'tu jarra', 's tm') + jarra(K, 180, 24, 80, 128, p.ja, k, cap, f) + K.t(220, 166, `${p.ja} jugo y ${k} agua`, 's');
      const igual = k * p.a === p.ja * p.b;
      return h + K.f(f * 2 - 1, K.t(170, 186 - 8, igual ? 'mismo color: misma razón' : k * p.a < p.ja * p.b ? 'más fuerte que la receta' : 'más aguada que la receta', igual ? 's to' : 's tf'));
    },
    lee: (v, p) => `$${p.ja} : ${R(v.k)}$`,
    aviso: (v, p) => (v.k === p.ja + p.b - p.a ? 'Sumaste la diferencia: la razón se conserva multiplicando las dos partes por lo mismo.' : v.k * p.a < p.ja * p.b ? `Quedó más fuerte: por cada ${p.a} vasos de jugo van ${p.b} de agua.` : `Quedó aguada: por cada ${p.a} vasos de jugo van solo ${p.b} de agua.`),
    bien: (v, p) => `${p.ja} de jugo son ${p.ja / p.a} veces ${p.a}: van ${p.ja / p.a} veces ${p.b} de agua.`,
  });

  // Parte con parte y parte con el todo.  params { a, b, na, nb, et, metas, fichas, mira, trampas, ok }
  rotula('rz-parte-todo', {
    slots: () => [0, 1, 2].map(i => ({ x: 280, y: 100 + i * 50, w: 80, h: 40 })), alto: () => 226,
    fondo(K, p, f) {
      const n = p.a + p.b, u = Math.min(26, 300 / n), X = i => 170 + (i - (n - 1) / 2) * u, g = mcd(p.a, p.b);
      let h = K.p([[30, 30], [310, 30], [286, 62], [54, 62]], 'fc') + rango(n).map(i => K.c(X(i), 44, 9, i < p.a ? 'fo' : 'fG')).join('');
      h += K.t(20, 18, `${p.a} ${p.na}`, 's to', 'start') + K.t(320, 18, `${p.b} ${p.nb}`, 's tg', 'end');
      h += K.f(f, rango(n / g).map(j => K.r(X(j * g) - u / 2 + 1, 30, g * u - 2, 28, 'fn d', 8)).join('') + K.t(170, 78, `grupos de ${g}`, 's to'));
      return h + p.et.map((t, i) => K.t(230, 105 + i * 50, t, 's', 'end')).join('');
    },
  });

  // El precio de una unidad.  params { n, P, paso, max, cosa }   v { k }
  figura('rz-precio-unidad', {
    ini: () => ({ k: 0 }), manijas: p => [sl('k', 0, p.max, p.paso, `pesos por ${p.cosa}`)],
    ok: (v, p) => v.k * p.n === p.P, sol: p => ({ k: p.P / p.n }),
    texto: p => `$${milT(p.P)} \\div ${p.n} = ${milT(p.P / p.n)}$ pesos cada ${p.cosa}`, alto: () => 196, ms: 1500, pie: 'Mueve el precio de una unidad.',
    dib(v, K, p, f) {
      const k = R(v.k), w = Math.min(40, 280 / p.n);
      let h = K.r(16, 24, 308, 70, 'fn d', 12) + etiqueta(K, 200, 4, 124, 30, `${mil(p.P)} pesos`, 'fg', 's');
      for (const i of rango(p.n)) { const x = 170 + (i - (p.n - 1) / 2) * w; h += K.r(x - w / 2 + 4, 44, w - 8, 40, 'fa', 6) + K.f(f, K.t(x, 108, mil(k), 's')); }
      h += K.t(24, 18, `paquete de ${p.n}`, 's tm', 'start');
      return h + K.f(f * 2 - 1, K.t(170, 130, `${p.n} · ${mil(k)} = ${mil(p.n * k)} pesos`, k * p.n === p.P ? 's to' : 's tf'));
    },
    lee: v => `$${milT(R(v.k))}\\text{ pesos}$`,
    aviso: (v, p) => (v.k * p.n > p.P ? `A ese precio el paquete costaría ${mil(v.k * p.n)}: más de lo que cobran.` : `A ese precio el paquete costaría ${mil(v.k * p.n)}: menos de lo que cobran.`),
    bien: (v, p) => `${p.n} veces ${mil(v.k)} da los ${mil(p.P)} pesos del paquete.`,
  });

  // Tres ofertas: precio por unidad de cada una y cuál conviene.  params { of: [[letra, n, P]], metas, fichas, mira, trampas, ok }
  rotula('rz-compara-ofertas', {
    slots: () => [{ x: 60, y: 128, w: 92, h: 38 }, { x: 170, y: 128, w: 92, h: 38 }, { x: 280, y: 128, w: 92, h: 38 }, { x: 230, y: 184, w: 56, h: 38 }], alto: () => 210,
    fondo(K, p, f) {
      let h = p.of.map(([l, n, P], i) => {
        const x = 60 + i * 110;
        let s = K.t(x, 18, `oferta ${l}`, 's ta');
        for (const j of rango(Math.min(n, 10))) s += K.r(x - 40 + (j % 5) * 16, 28 + Math.floor(j / 5) * 22, 12, 18, 'fg', 3);
        return s + K.t(x, 92, `${n} por`, 's') + K.t(x, 108, `${mil(P)}`, 's');
      }).join('');
      h += K.t(196, 190, 'la que más rinde:', 's', 'end');
      return h + K.f(f, K.t(170, 160 - 6, 'pesos por unidad', 's tm'));
    },
  });

  // Mapa con escala: dónde va el pueblo.  params { k (km por cm), real, max, a, b }   v { c }
  figura('rz-escala-mapa', {
    ini: () => ({ c: 1 }), manijas: p => [pista('c', 1, p.max, 1, 40 + 270 / p.max, 310, 92, v => `${R(v.c)}`)],
    ok: (v, p) => v.c * p.k === p.real, sol: p => ({ c: p.real / p.k }),
    texto: p => `$${p.real} \\div ${p.k} = ${p.real / p.k}$ cm en el mapa`, alto: () => 184, ms: 1700, pie: 'Arrastra el pueblo por la carretera.',
    dib(v, K, p, f) {
      const u = 270 / p.max, X = c => 40 + c * u, c = v.c;
      let h = K.r(10, 10, 320, 120, 'fc', 8) + K.pl([[60, 10], [90, 40], [80, 70], [120, 130]], 'la') + K.pl([[220, 10], [240, 50], [300, 70], [330, 64]], 'lm d');
      h += K.l(X(0), 92, X(p.max), 92, 'ls gr') + K.c(X(0), 92, 8, 'fk') + K.t(X(0), 120, p.a, 's', 'start');
      h += K.r(14, 18, 112, 22, 'fop', 4) + K.t(20, 34, `1 cm : ${p.k} km`, 's ta', 'start');
      for (let i = 0; i <= p.max; i++) h += K.l(X(i), 140, X(i), i % 5 ? 146 : 150, 'lm') + (i % 5 ? '' : K.t(X(i), 164, `${i} cm`, 's tm'));
      h += K.l(X(0), 140, X(p.max), 140, 'lm') + K.t(X(c), 72, p.b, 's');
      for (const i of rango(R(c))) h += K.f(f * c - i, K.r(X(i) + 1, 86, u - 2, 12, i % 2 ? 'fa' : 'fg', 2));
      return h + K.f(f * 2 - 1, K.t(250, 120, `${R(c)} · ${p.k} = ${R(c) * p.k} km`, v.c * p.k === p.real ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.c)}\\text{ cm}$`,
    aviso: (v, p) => (v.c * p.k < p.real ? `Así quedan ${v.c * p.k} km reales: falta camino. Cada centímetro vale ${p.k} km.` : `Así quedan ${v.c * p.k} km reales: te pasaste. Cada centímetro vale ${p.k} km.`),
    bien: (v, p) => `${v.c} centímetros de ${p.k} km son los ${p.real} km reales.`,
  });

  // Del plano a la pared real.  params { cm, esc, max }   v { m } en metros
  figura('rz-plano-casa', {
    ini: () => ({ m: 0 }), manijas: p => [sl('m', 0, p.max, 0.5, 'metros reales')],
    ok: (v, p) => Math.abs(v.m * 100 - p.cm * p.esc) < 1e-6, sol: p => ({ m: p.cm * p.esc / 100 }),
    texto: p => `$${p.cm} \\cdot ${p.esc} = ${p.cm * p.esc}$ cm $= ${milT(p.cm * p.esc / 100)}$ m`, alto: () => 214, ms: 1500, pie: 'Estira la cinta hasta el largo real.',
    dib(v, K, p, f) {
      const u = 14, W = p.cm * u;
      let h = K.r(20, 14, W + 40, 92, 'fc', 3) + K.r(40, 34, W, 52, 'fn', 2) + K.l(40, 34, 40 + W, 34, 'la gr') + K.t(40 + W / 2, 28 - 2, `${p.cm} cm`, 's ta');
      h += K.r(20 + W + 50, 18, 122, 24, 'fop', 4) + K.t(20 + W + 56, 34, `escala 1 : ${p.esc}`, 's', 'start');
      const L = v.m * 300 / p.max;
      h += K.r(20, 120, 300, 16, 'fc', 3) + K.r(20, 120, L, 16, 'fg', 3) + K.t(20, 154, '0 m', 's tm', 'start') + K.t(320, 154, `${p.max} m`, 's tm', 'end');
      return h + K.f(f, K.t(250, 74, `1 cm = ${p.esc} cm`, 's tm') + K.t(250, 94, `${p.cm} cm = ${mil(p.cm * p.esc / 100)} m`, Math.abs(v.m * 100 - p.cm * p.esc) < 1e-6 ? 's to' : 's tf'));
    },
    lee: v => `$${milT(v.m)}\\text{ m}$`,
    aviso: (v, p) => (Math.abs(v.m - p.cm / 100) < 1e-6 ? 'Esa es la medida del plano: en la realidad todo es mucho más grande.' : v.m * 100 < p.cm * p.esc ? `La cinta quedó corta: cada centímetro del plano son ${p.esc} cm de verdad.` : `La cinta quedó larga: cada centímetro del plano son ${p.esc} cm de verdad.`),
    bien: (v, p) => `${p.cm} cm del plano por ${p.esc} son ${p.cm * p.esc} cm: ${mil(v.m)} m.`,
  });

  // Pintura del mismo tono en un balde más grande.  params { a (blanco), b (azul), T }   v { bl, az }
  figura('rz-razon-equiv', {
    ini: () => ({ bl: 0, az: 0 }), manijas: p => [sl('bl', 0, p.T, 1, 'litros de blanco'), sl('az', 0, p.T, 1, 'litros de azul')],
    ok: (v, p) => v.bl === p.T * p.a / (p.a + p.b) && v.az === p.T * p.b / (p.a + p.b), sol: p => ({ bl: p.T * p.a / (p.a + p.b), az: p.T * p.b / (p.a + p.b) }),
    texto: p => `$${p.a} + ${p.b} = ${p.a + p.b}$ partes; cada parte $= ${p.T / (p.a + p.b)}$ L: $${p.T * p.a / (p.a + p.b)}$ de blanco y $${p.T * p.b / (p.a + p.b)}$ de azul`, alto: () => 270, ms: 1600, pie: 'Mueve las dos perillas y comprueba.',
    dib(v, K, p, f) {
      const bl = R(v.bl), az = R(v.az);
      let h = K.t(70, 18, 'muestra', 's tm') + jarra(K, 44, 28, 52, 92, p.b, p.a, p.a + p.b, 1, 'fA', 'fc') + K.t(70, 138, `${p.a} blanco : ${p.b} azul`, 's');
      h += K.t(226, 18, `balde de ${p.T} L`, 's tm') + jarra(K, 186, 26, 80, 120, az, bl, p.T + 4, f, 'fA', 'fc') + K.l(186, 26 + 4 * 120 / (p.T + 4), 266, 26 + 4 * 120 / (p.T + 4), 'lm d');
      const bien = bl === p.T * p.a / (p.a + p.b) && az === p.T * p.b / (p.a + p.b);
      return h + K.f(f * 2 - 1, K.t(226, 166, bien ? 'mismo tono' : bl + az !== p.T ? `${bl + az} L, no ${p.T}` : 'otro tono', bien ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.bl)} : ${R(v.az)}$`,
    aviso: (v, p) => (v.bl + v.az !== p.T ? `El balde debe quedar con ${p.T} litros y llevas ${v.bl + v.az}.` : `Son ${p.T} litros, pero el tono cambia: por cada ${p.a} de blanco van ${p.b} de azul.`),
    bien: (v, p) => `${p.a + p.b} partes de ${p.T / (p.a + p.b)} L: ${v.bl} de blanco y ${v.az} de azul.`,
  });

  // En movimiento: la otra parte de la mezcla.  params { tiros: [{ q, a, b, dado: 'a' | 'b', n, na, nb, c }] }
  const otra = t => (t.dado === 'a' ? t.n * t.b / t.a : t.n * t.a / t.b);
  tiros('rz-tiro-jarra', {
    perilla: () => ({ et: 'Medidas', min: 0, max: 30, lee: v => `${v} ${v === 1 ? 'medida' : 'medidas'}` }), meta: otra, alto: 178, ms: 1600,
    dib(t, v, K, p, f) {
      const k = (v || 0) * f, [ca, cb] = t.dado === 'a' ? [t.n, k] : [k, t.n], m = otra(t);
      let h = K.t(70, 20, 'receta', 's tm') + jarra(K, 46, 30, 48, 90, t.a, t.b, t.a + t.b, 1) + K.t(70, 140, `${t.a} : ${t.b}`, 'b');
      h += jarra(K, 182, 18, 80, 140, ca, cb, 46, f >= 1 ? 1 : 0) + K.t(222, 172, `${t.na} y ${t.nb}`, 's tm');
      return h + K.f(f >= 1 ? 1 : 0, K.t(310, 90, `${v}`, 'b', 'end') + K.t(310, 112, v === m ? 'justo' : 'no', v === m ? 's to' : 's tf', 'end'));
    },
    falla: (t, v) => (v < otra(t) ? 'Te faltó: mira cuántas veces cabe la receta en lo que ya hay.' : 'Te pasaste: mira cuántas veces cabe la receta en lo que ya hay.'),
    cuenta: t => t.c, pie: 'Estira hasta la cantidad y suelta.',
  });

  // ============================================================================== 2 · proporciones y magnitudes
  // La balanza de los productos cruzados: a : b = c : x.  params { a, b, c, max }   v { x }
  figura('rz-balanza-prop', {
    ini: () => ({ x: 1 }), manijas: p => [sl('x', 1, p.max, 1, 'valor de x')],
    ok: (v, p) => p.a * v.x === p.b * p.c, sol: p => ({ x: p.b * p.c / p.a }),
    texto: p => `$${p.a} \\cdot x = ${p.b} \\cdot ${p.c} = ${p.b * p.c}$, así que $x = ${p.b * p.c / p.a}$`, alto: () => 220, ms: 1600, pie: 'Mueve x y comprueba: la balanza compara los productos.',
    dib(v, K, p, f) {
      const x = R(v.x), d = p.a * x - p.b * p.c, ang = f * cl(d / (p.b * p.c) * 18, -14, 14);
      let h = K.t(170, 22, `${p.a}/${p.b} = ${p.c}/${x}`, 'b ta');
      h += balanza(K, 170, 66, ang, f ? `${p.a} · ${x} = ${p.a * x}` : `${p.a} · x`, f ? `${p.b} · ${p.c} = ${p.b * p.c}` : `${p.b} · ${p.c}`);
      return h + K.f(f * 2 - 1, K.t(170, 172, d === 0 ? 'en equilibrio: es proporción' : 'se inclina: no es proporción', d === 0 ? 's to' : 's tf'));
    },
    lee: v => `$x = ${R(v.x)}$`,
    aviso: (v, p) => (v.x === p.c + p.b - p.a ? 'Sumaste la diferencia: en una proporción las razones se multiplican, no se suman.' : `Los productos cruzados no dan igual: ${p.a} · ${v.x} = ${p.a * v.x} y ${p.b} · ${p.c} = ${p.b * p.c}.`),
    bien: (v, p) => `${p.a} · ${v.x} y ${p.b} · ${p.c} dan los dos ${p.b * p.c}.`,
  });

  // Productos cruzados en dos pasos.  params { a, b, c, metas, fichas, mira, trampas, ok }
  rotula('rz-cruzados', {
    slots: () => [{ x: 244, y: 96, w: 70, h: 38 }, { x: 244, y: 146, w: 70, h: 38 }], alto: () => 172,
    fondo(K, p, f) {
      let h = K.t(110, 34, `${p.a}`, 'B') + K.l(92, 44, 128, 44, 'gr') + K.t(110, 72, `${p.b}`, 'B') + K.t(170, 54, '=', 'B') + K.t(230, 34, `${p.c}`, 'B') + K.l(212, 44, 248, 44, 'gr') + K.t(230, 72, 'x', 'B');
      h += K.f(f, K.l(128, 30, 212, 64, 'lo d') + K.l(128, 64, 212, 30, 'lg d'));
      return h + K.t(196, 102, `${p.a} · x =`, 'b', 'end') + K.t(196, 152, 'x =', 'b', 'end');
    },
  });

  // Tabla de magnitudes: llenar los huecos.  params { fila: [rótulo, rótulo], top: [n…], fijo: [i, valor], huecos: [i…], pie, metas, fichas, mira, trampas, ok }
  const tabla = nombre => rotula(nombre, {
    slots: p => p.huecos.map(i => ({ x: 112 + i * 60, y: 104, w: 56, h: 36 })), alto: () => 162,
    fondo(K, p, f) {
      let h = K.t(10, 58, p.fila[0], 's', 'start') + K.t(10, 110, p.fila[1], 's', 'start') + K.l(84, 34, 84, 126, 'lm') + K.l(10, 78, 334, 78, 'lm');
      p.top.forEach((n, i) => { h += K.t(112 + i * 60, 60, `${mil(n)}`, 'b'); });
      h += K.t(112 + p.fijo[0] * 60, 110, mil(p.fijo[1]), 'b ta');
      return h + K.f(f, K.t(170, 152, p.pie, 's to'));
    },
  });
  tabla('rz-tabla-directa');
  tabla('rz-tabla-inversa');

  // Llaves que llenan un tanque: a más llaves, menos minutos.  params { n0, t0, t, max }   v { k }
  figura('rz-llaves-tanque', {
    ini: () => ({ k: 1 }), manijas: p => [sl('k', 1, p.max, 1, 'llaves abiertas')],
    ok: (v, p) => v.k * p.t === p.n0 * p.t0, sol: p => ({ k: p.n0 * p.t0 / p.t }),
    texto: p => `$${p.n0} \\cdot ${p.t0} = ${p.n0 * p.t0}$ y $${p.n0 * p.t0} \\div ${p.t} = ${p.n0 * p.t0 / p.t}$ llaves`, alto: () => 214, ms: 1800, pie: 'Abre las llaves que hagan falta.',
    dib(v, K, p, f) {
      const k = R(v.k), w = Math.min(22, 240 / k), min = p.n0 * p.t0 / k, lleno = cl(f * p.t / min, 0, 1);
      let h = '';
      for (const i of rango(k)) { const x = 170 + (i - (k - 1) / 2) * w; h += K.r(x - 4, 14, 8, 16, 'fz', 2) + K.f(f, K.l(x, 30, x, 46 + 90 * (1 - lleno), 'la')); }
      h += K.r(100, 46, 140, 104, 'fn', 6) + K.r(102, 148 - 102 * lleno, 136, 102 * lleno, 'fa sn', 4);
      h += K.t(30, 80, `${p.n0} llaves:`, 's tm', 'start') + K.t(30, 98, `${p.t0} min`, 's tm', 'start');
      return h + K.f(f * 2 - 1, K.t(300, 100, `${mil(min)} min`, min === p.t ? 'b to' : 'b tf', 'end') + K.t(300, 120, `meta: ${p.t}`, 's tm', 'end'));
    },
    lee: v => `$${R(v.k)}\\text{ llaves}$`,
    aviso: (v, p) => (v.k < p.n0 ? 'Con menos llaves se tarda más, y aquí se pide terminar más rápido.' : v.k * p.t < p.n0 * p.t0 ? `Con ${v.k} llaves tarda ${mil(p.n0 * p.t0 / v.k)} minutos: todavía no alcanza.` : `Con ${v.k} llaves tarda ${mil(p.n0 * p.t0 / v.k)} minutos: sobran llaves.`),
    bien: (v, p) => `El trabajo es ${p.n0 * p.t0} minutos-llave: entre ${p.t} minutos, ${v.k} llaves.`,
  });

  // Sombras al mismo tiempo: alto y sombra en la misma razón.  params { h1, s1, s2, max }   v { h }
  figura('rz-sombras', {
    ini: () => ({ h: 0 }), manijas: p => [sl('h', 0, p.max, 1, 'metros de alto')],
    ok: (v, p) => v.h * p.s1 === p.h1 * p.s2, sol: p => ({ h: p.h1 * p.s2 / p.s1 }),
    texto: p => `$\\tfrac{${p.h1}}{${p.s1}} = \\tfrac{x}{${p.s2}}$: $x = ${p.h1 * p.s2 / p.s1}$ m`, alto: () => 228, ms: 1700, pie: 'Sube el edificio y comprueba con los rayos del sol.',
    dib(v, K, p, f) {
      const u = 135 / Math.max(p.max, p.s2), y = 158, h = v.h * u;
      let s = K.c(318, 22, 12, 'fG') + K.l(10, y, 330, y, 'gr');
      s += K.r(30, y - p.h1 * u, 6, p.h1 * u, 'fz', 1) + K.l(33, y + 1, 33 + p.s1 * u, y + 1, 'lm gr') + K.t(33, y - p.h1 * u - 8, `${p.h1} m`, 's');
      s += K.r(150, y - h, 46, h, 'fc', 2) + K.l(196, y + 1, 196 + p.s2 * u, y + 1, 'lm gr') + K.t(196 + p.s2 * u / 2, y + 18, `sombra ${p.s2} m`, 's tm');
      s += K.t(84, y + 18, `sombra ${p.s1} m`, 's tm');
      const bien = v.h * p.s1 === p.h1 * p.s2;
      return s + K.f(f, K.l(36, y - p.h1 * u, 33 + p.s1 * u, y, 'lg d') + K.l(196, y - h, 196 + p.s2 * u, y, bien ? 'lo d' : 'lf d') + K.t(150, y - h - 8, `${R(v.h)} m`, 's', 'end'));
    },
    lee: v => `$${R(v.h)}\\text{ m}$`,
    aviso: (v, p) => (v.h === p.s2 + p.h1 - p.s1 ? 'Restaste lo mismo a la sombra: alto y sombra crecen multiplicando, no sumando.' : v.h * p.s1 < p.h1 * p.s2 ? 'El rayo del edificio quedó más acostado que el del palo: el edificio es más alto.' : 'El rayo del edificio quedó más parado que el del palo: el edificio es más bajo.'),
    bien: (v, p) => `Alto y sombra en la misma razón: ${p.h1} es a ${p.s1} como ${v.h} es a ${p.s2}.`,
  });

  // Puntos de una proporcionalidad directa: en la recta que pasa por el origen.  params { pts, x, max, ex, ey }   v { y }
  figura('rz-recta-origen', {
    ini: p => ({ y: p.max }), manijas: p => [alza('y', 0, p.max, 1, 170, 30, 40 + p.x * 45, v => `${R(v.y)}`)],
    ok: (v, p) => v.y * p.pts[0][0] === p.pts[0][1] * p.x, sol: p => ({ y: p.pts[0][1] * p.x / p.pts[0][0] }),
    texto: p => `$y = ${p.pts[0][1] / p.pts[0][0]} \\cdot ${p.x} = ${p.pts[0][1] * p.x / p.pts[0][0]}$`, alto: () => 200, ms: 1500, pie: 'Sube o baja el punto nuevo.',
    dib(v, K, p, f) {
      const X = x => 40 + x * 45, Y = y => 170 - y * 140 / p.max, k = p.pts[0][1] / p.pts[0][0];
      let h = K.l(40, 170, 330, 170, 'lm') + K.l(40, 170, 40, 22, 'lm') + K.t(334, 158, p.ex, 's tm', 'end') + K.t(46, 20, p.ey, 's tm', 'start');
      for (let i = 1; i <= 6; i++) h += K.l(X(i), 166, X(i), 174, 'lm') + K.t(X(i), 188, i, 's tm');
      for (const [a, b] of p.pts) h += K.c(X(a), Y(b), 6, 'fA') + K.t(X(a) - 10, Y(b) + 4, b, 's', 'end');
      return h + K.f(f, K.l(X(0), Y(0), X(6), Y(6 * k), 'lo d')) + K.l(X(p.x), 170, X(p.x), 30, 'ls d');
    },
    lee: v => `$y = ${R(v.y)}$`,
    aviso: (v, p) => (v.y * p.pts[0][0] < p.pts[0][1] * p.x ? 'El punto quedó por debajo de la recta que pasa por el 0 y los demás puntos.' : 'El punto quedó por encima de la recta que pasa por el 0 y los demás puntos.'),
    bien: (v, p) => `Por cada ${p.una} van ${p.pts[0][1] / p.pts[0][0]}: el punto cae en la recta.`,
  });

  // En movimiento: el valor que equilibra.  params { tiros: [{ q, a, b, c, d (uno es null) }] }
  const falta = t => (t.d == null ? t.b * t.c / t.a : t.c == null ? t.a * t.d / t.b : t.b == null ? t.a * t.d / t.c : t.b * t.c / t.d);
  const pon = (t, v) => ['a', 'b', 'c', 'd'].map(k => (t[k] == null ? v : t[k]));
  tiros('rz-tiro-balanza', {
    perilla: () => ({ et: 'Valor', min: 0, max: 40, lee: v => `${v}` }), meta: falta, alto: 190, ms: 1500,
    dib(t, v, K, p, f) {
      const [a, b, c, d] = pon(t, v == null ? '?' : v), fin = f >= 1 && v != null, x = (a * d - b * c) || 0;
      const ang = fin ? cl(x / Math.max(1, b * c) * 18, -14, 14) * Math.min(1, f) : 0;
      return K.t(170, 22, `${a}/${b} = ${c}/${d}`, 'b ta') + balanza(K, 170, 70, ang, fin ? `${a * d}` : `${t.a ?? '?'} · ${t.d ?? '?'}`, fin ? `${b * c}` : `${t.b ?? '?'} · ${t.c ?? '?'}`);
    },
    falla: (t, v) => (v < falta(t) ? 'Quedó corto: multiplica en cruz los dos números que conoces.' : 'Te pasaste: multiplica en cruz los dos números que conoces.'),
    cuenta: t => { const [a, b, c, d] = pon(t, falta(t)); return `${a} \\cdot ${d} = ${b} \\cdot ${c} = ${a * d}`; }, pie: 'Estira hasta el número que falta y suelta.',
  });

  // ============================================================================== 3 · regla de tres
  // Pasar por la unidad.  params { n0, P0, n, max, cosa }   v { k } (miles)
  figura('rz-unidad-camino', {
    ini: () => ({ k: 0 }), manijas: p => [sl('k', 0, p.max, 1, 'miles de pesos')],
    ok: (v, p) => v.k * p.n0 === p.P0 * p.n, sol: p => ({ k: p.P0 * p.n / p.n0 }),
    texto: p => `$${p.P0} \\div ${p.n0} = ${p.P0 / p.n0}$ mil cada uno; $${p.n} \\cdot ${p.P0 / p.n0} = ${p.P0 * p.n / p.n0}$ mil`, alto: () => 214, ms: 1700, pie: 'Mueve el precio de la compra grande.',
    dib(v, K, p, f) {
      const fila = (y, n, cls) => rango(n).map(i => K.r(24 + i * 26, y, 20, 26, cls, 3)).join('');
      let h = fila(16, p.n0, 'fa') + K.t(320, 36, `${p.P0} mil`, 'b', 'end');
      h += K.f(f, fila(58, 1, 'fg') + K.t(320, 78, `${p.P0 / p.n0} mil`, 'b to', 'end') + K.t(60, 78, `1 ${p.cosa}`, 's', 'start'));
      h += fila(100, p.n, 'fa') + K.t(320, 120, `${R(v.k)} mil`, 'b', 'end');
      return h + K.f(f * 2 - 1, K.t(170, 148, `${p.n} · ${p.P0 / p.n0} = ${p.n * p.P0 / p.n0}`, v.k * p.n0 === p.P0 * p.n ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\text{ mil}$`,
    aviso: (v, p) => (v.k === p.P0 + p.n - p.n0 ? `Sumaste ${p.n - p.n0} mil por ${p.n - p.n0} ${p.cosa}s más: primero halla cuánto vale uno.` : v.k * p.n0 < p.P0 * p.n ? `Te faltó: halla el precio de un ${p.cosa} y multiplícalo por ${p.n}.` : `Te pasaste: halla el precio de un ${p.cosa} y multiplícalo por ${p.n}.`),
    bien: (v, p) => `Uno vale ${p.P0 / p.n0} mil; ${p.n} valen ${v.k} mil.`,
  });

  // Más pintores, menos días.  params { n0, d0, n, max }   v { k }
  figura('rz-pintores', {
    ini: () => ({ k: 1 }), manijas: p => [sl('k', 1, p.max, 1, 'días de trabajo')],
    ok: (v, p) => v.k * p.n === p.n0 * p.d0, sol: p => ({ k: p.n0 * p.d0 / p.n }),
    texto: p => `$${p.n0} \\cdot ${p.d0} = ${p.n0 * p.d0}$ jornadas; $${p.n0 * p.d0} \\div ${p.n} = ${p.n0 * p.d0 / p.n}$ días`, alto: () => 222, ms: 1700, pie: 'Mueve los días.',
    dib(v, K, p, f) {
      const k = R(v.k), T = p.n0 * p.d0, c = Math.min(14, 300 / Math.max(k, 1));
      let h = K.r(10, 10, 320, 46, 'fc', 4);
      for (const i of rango(p.n)) h += persona(K, 30 + i * 30, 48, 'fg', 0.9);
      h += K.t(320, 30, `${p.n0} pintores: ${p.d0} días`, 's tm', 'end');
      for (const i of rango(p.n)) for (const j of rango(k)) h += K.r(20 + j * c, 70 + i * 14, c - 2, 12, f && i * k + j < T ? 'fo' : 'fa', 2);
      return h + K.f(f * 2 - 1, K.t(170, 172 - 6, `${p.n} · ${k} = ${p.n * k} jornadas; hacen falta ${T}`, p.n * k === T ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\text{ días}$`,
    aviso: (v, p) => (v.k > p.d0 ? 'Con más pintores no se tarda más: la obra sale antes. Es inversa.' : v.k * p.n < p.n0 * p.d0 ? `En ${v.k} días hacen ${v.k * p.n} jornadas y la obra pide ${p.n0 * p.d0}.` : `En ${v.k} días hacen ${v.k * p.n} jornadas: sobran, la obra pide ${p.n0 * p.d0}.`),
    bien: (v, p) => `${p.n} pintores por ${v.k} días son las ${p.n0 * p.d0} jornadas de la obra.`,
  });

  // Hasta dónde llega el carro con la gasolina.  params { L0, km0, L, max, paso }   v { k }
  figura('rz-gasolina', {
    ini: () => ({ k: 0 }), manijas: p => [pista('k', 0, p.max, p.paso, 30, 310, 96, v => `${R(v.k)}`)],
    ok: (v, p) => v.k * p.L0 === p.km0 * p.L, sol: p => ({ k: p.km0 * p.L / p.L0 }),
    texto: p => `$${p.km0} \\div ${p.L0} = ${p.km0 / p.L0}$ km por litro; $${p.L} \\cdot ${p.km0 / p.L0} = ${p.km0 * p.L / p.L0}$ km`, alto: () => 170, ms: 1700, pie: 'Arrastra el carro por la carretera.',
    dib(v, K, p, f) {
      const X = k => 30 + k * 280 / p.max, x = X(v.k);
      let h = K.r(10, 104, 320, 18, 'fc', 3) + K.l(14, 113, 326, 113, 'lm d');
      for (let km = 0; km <= p.max; km += 100) h += K.l(X(km), 124, X(km), 132, 'lm') + K.t(X(km), 148, `${km}`, 's tm');
      h += K.r(x - 22, 80, 44, 16, 'fa', 5) + K.r(x - 12, 70, 24, 12, 'fa', 4) + K.c(x - 12, 100, 5, 'fk') + K.c(x + 12, 100, 5, 'fk');
      h += K.r(14, 10, 140, 42, 'fc', 6) + K.t(84, 28, `${p.L0} L → ${p.km0} km`, 's tm') + K.t(84, 46, `gasolina: ${p.L} L`, 's ta');
      const u = p.km0 / p.L0;
      for (const i of rango(p.L)) h += K.f(f * p.L - i, K.l(X(i * u), 64, X(i * u), 70, 'lo'));
      return h + K.f(f * 2 - 1, K.t(320, 34, `${p.L} · ${u} = ${p.L * u} km`, v.k === p.L * u ? 's to' : 's tf', 'end'));
    },
    lee: v => `$${R(v.k)}\\text{ km}$`,
    aviso: (v, p) => (v.k * p.L0 < p.km0 * p.L ? `Todavía le queda gasolina: con un litro anda ${p.km0 / p.L0} km.` : `Se quedaría sin gasolina antes: con un litro anda ${p.km0 / p.L0} km.`),
    bien: (v, p) => `${p.L} litros de ${p.km0 / p.L0} km cada uno: ${v.k} km.`,
  });

  // Más rápido, menos horas.  params { v0, h0, v, max, A, B }   v { k }
  figura('rz-viaje-bus', {
    ini: () => ({ k: 0.5 }), manijas: p => [sl('k', 0.5, p.max, 0.5, 'horas de viaje')],
    ok: (v, p) => Math.abs(v.k * p.v - p.v0 * p.h0) < 1e-6, sol: p => ({ k: p.v0 * p.h0 / p.v }),
    texto: p => `$${p.v0} \\cdot ${p.h0} = ${p.v0 * p.h0}$ km; $${p.v0 * p.h0} \\div ${p.v} = ${milT(p.v0 * p.h0 / p.v)}$ h`, alto: () => 196, ms: 1900, pie: 'Mueve las horas y mira el viaje.',
    dib(v, K, p, f) {
      const D = p.v0 * p.h0, rec = v.k * p.v, X = km => 30 + Math.min(km, D * 1.25) * 220 / D, x = X(rec * f);
      let h = K.l(30, 90, 310, 90, 'ls gr') + K.c(30, 90, 7, 'fk') + K.c(250, 90, 7, 'fk') + K.t(30, 118, p.A, 's', 'start') + K.t(250, 118, p.B, 's');
      h += K.t(140, 112, `${D} km`, 's tm') + K.r(x - 18, 70, 36, 16, 'fg', 4) + K.c(x - 10, 88, 4, 'fk') + K.c(x + 10, 88, 4, 'fk');
      h += K.t(20, 30, `antes: ${p.v0} km/h en ${p.h0} h`, 's tm', 'start') + K.t(20, 50, `ahora: ${p.v} km/h`, 's ta', 'start');
      return h + K.f(f * 2 - 1, K.t(320, 40, `${mil(v.k)} · ${p.v} = ${mil(rec)} km`, Math.abs(rec - D) < 1e-6 ? 's to' : 's tf', 'end'));
    },
    lee: v => `$${milT(v.k)}\\text{ h}$`,
    aviso: (v, p) => (v.k > p.h0 ? 'Yendo más rápido no se demora más: es una proporción inversa.' : v.k * p.v < p.v0 * p.h0 ? `En ${mil(v.k)} h recorre ${mil(v.k * p.v)} km: no llega.` : `En ${mil(v.k)} h recorre ${mil(v.k * p.v)} km: se pasa.`),
    bien: (v, p) => `A ${p.v} km/h, los ${p.v0 * p.h0} km se hacen en ${mil(v.k)} horas.`,
  });

  // Regla de tres compuesta: costureras y días.  params { n0, d0, c0, n, d, max, paso }   v { k }
  const camisas = p => p.c0 * p.n * p.d / (p.n0 * p.d0);
  figura('rz-costureras', {
    ini: () => ({ k: 0 }), manijas: p => [sl('k', 0, p.max, p.paso, 'camisas')],
    ok: (v, p) => v.k === camisas(p), sol: p => ({ k: camisas(p) }),
    texto: p => `$${p.c0} \\div (${p.n0} \\cdot ${p.d0}) = ${p.c0 / (p.n0 * p.d0)}$ por jornada; $${p.n} \\cdot ${p.d} \\cdot ${p.c0 / (p.n0 * p.d0)} = ${camisas(p)}$`, alto: () => 250, ms: 1800, pie: 'Mueve cuántas camisas salen.',
    dib(v, K, p, f) {
      const c = 22, x0 = 170 - p.d * c / 2, por = p.c0 / (p.n0 * p.d0);
      let h = K.t(170, 20, `${p.n0} personas que cosen · ${p.d0} días → ${p.c0} camisas`, 's tm');
      for (const i of rango(p.n)) for (const j of rango(p.d)) h += K.r(x0 + j * c, 34 + i * 20, c - 3, 17, 'fa', 3) + K.f(f, K.t(x0 + j * c + c / 2 - 1, 47 + i * 20, por, 's'));
      h += K.t(x0 - 8, 40 + p.n * 10, `${p.n}`, 'b', 'end') + K.t(170, 50 + p.n * 20, `${p.d} días`, 's tm');
      return h + K.t(320, 40 + p.n * 10, `${R(v.k)}`, 'b ta', 'end') + K.f(f * 2 - 1, K.t(170, 70 + p.n * 20 + 6, `${p.n * p.d} jornadas · ${por} = ${camisas(p)}`, v.k === camisas(p) ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\text{ camisas}$`,
    aviso: (v, p) => (v.k === p.c0 * p.n / p.n0 ? 'Solo cambiaste las personas: los días también cambiaron.' : v.k === p.c0 * p.d / p.d0 ? 'Solo cambiaste los días: también hay más personas.' : v.k < camisas(p) ? 'Salen más: halla cuántas camisas hace una persona en un día.' : 'Salen menos: halla cuántas camisas hace una persona en un día.'),
    bien: (v, p) => `Cada jornada da ${p.c0 / (p.n0 * p.d0)} camisas y hay ${p.n * p.d} jornadas: ${v.k}.`,
  });

  // Compuesta: un factor por magnitud, que agranda o achica.  params { base, filas: [[rótulo, de, a]], metas, fichas, mira, trampas, ok }
  rotula('rz-compuesta-factores', {
    slots: () => [{ x: 150, y: 124, w: 62, h: 38 }, { x: 222, y: 124, w: 62, h: 38 }, { x: 300, y: 124, w: 62, h: 38 }], alto: () => 172,
    fondo(K, p, f) {
      let h = p.filas.map(([t, a, b], i) => K.t(20, 28 + i * 30, t, 's', 'start') + K.t(170, 28 + i * 30, `${a}`, 'b') + K.ar(190, 22 + i * 30, 230, 22 + i * 30, 'lm') + K.t(256, 28 + i * 30, `${b}`, 'b')).join('');
      h += K.t(20, 130, `h = ${p.base} ·`, 'b', 'start') + K.t(186, 132, '·', 'B') + K.t(261, 130, '=', 'b');
      return h + K.f(f, K.t(170, 166, p.pie, 's to'));
    },
  });

  // Víveres para más personas: menos días.  params { p0, d0, n, max }   v { k }
  figura('rz-raciones', {
    ini: () => ({ k: 1 }), manijas: p => [sl('k', 1, p.max, 1, 'días que alcanza')],
    ok: (v, p) => v.k * p.n === p.p0 * p.d0, sol: p => ({ k: p.p0 * p.d0 / p.n }),
    texto: p => `$${p.p0} \\cdot ${p.d0} = ${p.p0 * p.d0}$ raciones; $${p.p0 * p.d0} \\div ${p.n} = ${p.p0 * p.d0 / p.n}$ días`, alto: () => 240, ms: 1800, pie: 'Mueve los días.',
    dib(v, K, p, f) {
      const k = R(v.k), T = p.p0 * p.d0, gast = Math.min(T, k * p.n);
      let h = K.p([[30, 30], [110, 30], [118, 120], [22, 120]], 'fg') + K.t(70, 70, `${T}`, 'b') + K.t(70, 90, 'raciones', 's');
      for (const i of rango(p.n)) h += persona(K, 140 + (i % 10) * 18, 40 + Math.floor(i / 10) * 30, 'fa', 0.75);
      for (const j of rango(k)) h += K.r(140 + (j % 12) * 15, 104 + Math.floor(j / 12) * 15, 12, 12, 'fc', 2);
      h += K.t(320, 150, `${k} días`, 's', 'end');
      return h + K.f(f, K.r(22, 120 - 90 * gast / T, 96, 90 * gast / T, 'fn d', 2) + K.t(150, 176, `${p.n} · ${k} = ${k * p.n} de ${T}`, k * p.n === T ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\text{ días}$`,
    aviso: (v, p) => (v.k === p.d0 - (p.n - p.p0) ? 'Restaste un día por persona: la comida se reparte, hay que dividir.' : v.k * p.n < p.p0 * p.d0 ? `En ${v.k} días se comen ${v.k * p.n} raciones: sobra comida.` : `En ${v.k} días harían falta ${v.k * p.n} raciones: no alcanza.`),
    bien: (v, p) => `${p.p0 * p.d0} raciones entre ${p.n} personas: ${v.k} días.`,
  });

  // En movimiento: regla de tres directa o inversa.  params { tiros: [{ q, tipo: 'd' | 'i', a, b, c, ea, eb, cu }] }
  const tres = t => (t.tipo === 'd' ? t.b * t.c / t.a : t.a * t.b / t.c);
  tiros('rz-tiro-tres', {
    perilla: () => ({ et: 'Respuesta', min: 0, max: 40, lee: v => `${v}` }), meta: tres, alto: 170, ms: 1500,
    dib(t, v, K, p, f) {
      const k = (v || 0) * f, fin = f >= 1, m = tres(t), cls = fin ? (v === m ? 'fo' : 'ff') : 'fa';
      if (t.tipo === 'd') {
        const u = 7;
        return K.t(20, 20, `${t.a} ${t.ea}`, 's tm', 'start') + K.r(20, 28, t.b * u, 28, 'fg', 4) + K.t(26 + t.b * u, 48, `${t.b} ${t.eb}`, 's', 'start') +
          K.t(20, 86, `${t.c} ${t.ea}`, 's ta', 'start') + K.r(20, 94, k * u, 28, cls, 4) + K.f(fin ? 1 : 0, K.t(26 + k * u, 114, `${v}`, 'b', 'start'));
      }
      const W = x => Math.min(300, x * 12), H = x => Math.min(120, x * 6);
      return K.t(20, 20, `${t.a} ${t.ea}: ${t.b} ${t.eb}`, 's tm', 'start') + K.r(20, 150 - H(t.b), W(t.a), H(t.b), 'fg d', 2) +
        K.r(20, 150 - H(k), W(t.c), H(k), cls, 2) + K.t(320, 40, `${t.c} ${t.ea}`, 's ta', 'end') + K.f(fin ? 1 : 0, K.t(320, 62, `${v} ${t.eb}`, 'b', 'end'));
    },
    falla: (t, v) => (t.tipo === 'i' && v === t.b * t.c / t.a ? 'La hiciste directa, pero aquí al aumentar una la otra disminuye.' : v < tres(t) ? 'Quedó corto: decide primero si es directa o inversa y pasa por la unidad.' : 'Te pasaste: decide primero si es directa o inversa y pasa por la unidad.'),
    cuenta: t => t.cu, pie: 'Estira hasta la respuesta y suelta.',
  });

  // ============================================================================== 4 · porcentajes
  // De cada cien: pasar un grupo a la cuadrícula de 100.  params { parte, total, cosa }   v { k }
  figura('rz-pinta-cien', {
    ini: () => ({ k: 0 }), manijas: () => [sl('k', 0, 100, 1, 'casillas pintadas')],
    ok: (v, p) => v.k * p.total === p.parte * 100, sol: p => ({ k: p.parte * 100 / p.total }),
    texto: p => `$100 \\div ${p.total} = ${100 / p.total}$ casillas por ${p.cosa}; $${p.parte} \\cdot ${100 / p.total} = ${p.parte * 100 / p.total}\\,\\%$`, alto: () => 214, ms: 1600, pie: 'Pinta las casillas.',
    dib(v, K, p, f) {
      const c = Math.ceil(Math.sqrt(p.total)), e = Math.min(16, 104 / c);
      let h = '';
      for (const i of rango(p.total)) h += K.c(30 + (i % c) * e, 26 + Math.floor(i / c) * e, e * 0.36, i < p.parte ? 'fG' : 'fc');
      h += K.t(20, 14, `${p.parte} de ${p.total} ${p.cosa}s`, 's tm', 'start') + cien(K, 186, 14, 13, v.k);
      return h + K.f(f * 2 - 1, K.t(250, 162, `cada uno = ${100 / p.total} casillas`, 's tm') + K.t(76, 162, `${R(v.k)} %`, v.k * p.total === p.parte * 100 ? 'b to' : 'b tf'));
    },
    lee: v => `$${R(v.k)}\\,\\%$`,
    aviso: (v, p) => (v.k === p.parte ? `Pintaste ${p.parte} casillas, pero el grupo no es de 100: cada ${p.cosa} vale ${100 / p.total} casillas.` : v.k * p.total < p.parte * 100 ? `Faltan casillas: cada ${p.cosa} vale ${100 / p.total} de las 100.` : `Sobran casillas: cada ${p.cosa} vale ${100 / p.total} de las 100.`),
    bien: (v, p) => `${p.parte} ${p.cosa}s de ${100 / p.total} casillas: ${v.k} de cada 100.`,
  });

  // El porcentaje de una cantidad, en una barra que es el 100 %.  params { total, pc, paso, que }   v { k } (miles)
  figura('rz-ahorro-porc', {
    ini: () => ({ k: 0 }), manijas: p => [pista('k', 0, p.total, p.paso, 20, 320, 70, v => `${R(v.k)}`)],
    ok: (v, p) => v.k * 100 === p.total * p.pc, sol: p => ({ k: p.total * p.pc / 100 }),
    texto: p => `$10\\,\\% = ${milT(p.total / 10)}$; $${p.pc}\\,\\% = ${milT(p.total * p.pc / 100)}$ mil`, alto: () => 150, ms: 1500, pie: 'Arrastra el corte por la barra.',
    dib(v, K, p, f) {
      const X = k => 20 + k * 300 / p.total;
      let h = K.t(20, 20, `${p.que}: ${p.total} mil = 100 %`, 's tm', 'start') + cienPor(K, 20, 54, 300, 32, false) + K.r(20, 54, X(v.k) - 20, 32, 'fa', 3) + K.l(X(v.k), 46, X(v.k), 92, 'gr');
      for (let i = 0; i < 10; i++) h += K.f(f * 2 - i / 10, K.t(20 + (i + 0.5) * 30, 108, mil(p.total / 10), 's'));
      return h + K.f(f * 2 - 1, K.t(170, 134, `cada décimo vale ${mil(p.total / 10)}: el ${p.pc} % es ${mil(p.total * p.pc / 100)}`, v.k * 100 === p.total * p.pc ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\text{ mil}$`,
    aviso: (v, p) => (v.k === p.pc ? `Pusiste ${p.pc} mil: el ${p.pc} % es de ${p.total} mil, no ${p.pc} pesos de cada mil.` : v.k * 100 < p.total * p.pc ? `Te faltó: cada 10 % de ${p.total} mil vale ${mil(p.total / 10)}.` : `Te pasaste: cada 10 % de ${p.total} mil vale ${mil(p.total / 10)}.`),
    bien: (v, p) => `El ${p.pc} % de ${p.total} mil son ${v.k} mil.`,
  });

  // Qué porcentaje del bus va ocupado.  params { total, ocup }   v { k }
  figura('rz-bus-sillas', {
    ini: () => ({ k: 0 }), manijas: () => [pista('k', 0, 100, 5, 20, 320, 150, v => `${R(v.k)}`)],
    ok: (v, p) => v.k * p.total === p.ocup * 100, sol: p => ({ k: p.ocup * 100 / p.total }),
    texto: p => `$\\tfrac{${p.ocup}}{${p.total}} = \\tfrac{${p.ocup * 100 / p.total}}{100} = ${p.ocup * 100 / p.total}\\,\\%$`, alto: () => 186, ms: 1500, pie: 'Arrastra el porcentaje.',
    dib(v, K, p, f) {
      const col = p.total / 4, w = Math.min(26, 270 / col);
      let h = K.r(14, 8, 312, 104, 'fc', 16) + K.r(22, 16, 30, 28, 'fz', 4);
      for (const i of rango(p.total)) { const c = Math.floor(i / 4), r = i % 4; h += K.r(60 + c * w, 18 + r * 22 + (r > 1 ? 6 : 0), w - 4, 18, i < p.ocup ? 'fg' : 'fc', 3); }
      h += cienPor(K, 20, 140, 300, 20) + K.r(20, 140, v.k * 3, 20, 'fa', 3);
      const g = p.total / 10;
      return h + K.f(f, K.t(170, 128, `10 % = ${g} sillas: ${p.ocup} sillas = ${p.ocup * 10 / g} %`, v.k * p.total === p.ocup * 100 ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\,\\%$`,
    aviso: (v, p) => (v.k === p.ocup ? `Dijiste ${p.ocup} %: son ${p.ocup} sillas de ${p.total}, no de 100.` : v.k * p.total < p.ocup * 100 ? `Te quedaste corto: cada 10 % del bus son ${p.total / 10} sillas.` : `Te pasaste: cada 10 % del bus son ${p.total / 10} sillas.`),
    bien: (v, p) => `${p.ocup} de ${p.total} son ${v.k} de cada 100.`,
  });

  // Hallar el total: se sabe cuánto es un porcentaje.  params { parte, pc, max, paso, que }   v { k }
  figura('rz-hallar-total', {
    ini: p => ({ k: p.paso * 2 }), manijas: p => [pista('k', p.paso * 2, p.max, p.paso, 20 + p.paso * 2 * 290 / p.max, 310, 90, v => `${R(v.k)}`)],
    ok: (v, p) => v.k * p.pc === p.parte * 100, sol: p => ({ k: p.parte * 100 / p.pc }),
    texto: p => `$1\\,\\% = ${milT(p.parte / p.pc)}$; $100\\,\\% = ${milT(p.parte * 100 / p.pc)}$ mil`, alto: () => 150, ms: 1600, pie: 'Estira la barra hasta el total.',
    dib(v, K, p, f) {
      const X = k => 20 + k * 290 / p.max, x = X(v.k);
      let h = K.t(20, 24, `${p.que}: ${p.parte} mil son el ${p.pc} %`, 's tm', 'start') + K.r(20, 62, x - 20, 28, 'fc', 4) + K.r(20, 62, X(p.parte) - 20, 28, 'fg', 4) + K.l(x, 54, x, 98, 'gr');
      const corte = X(v.k * p.pc / 100);
      return h + K.f(f, K.l(corte, 56, corte, 96, 'la d') + K.t(corte, 116, `${p.pc} % de ${R(v.k)} = ${mil(v.k * p.pc / 100)}`, v.k * p.pc === p.parte * 100 ? 's to' : 's tf', corte < 120 ? 'start' : 'middle'));
    },
    lee: v => `$${R(v.k)}\\text{ mil}$`,
    aviso: (v, p) => `El ${p.pc} % de ${v.k} mil es ${mil(v.k * p.pc / 100)} mil, no ${p.parte}: ${v.k * p.pc < p.parte * 100 ? 'el total es más grande' : 'el total es más pequeño'}.`,
    bien: (v, p) => `Si el ${p.pc} % es ${p.parte}, el 1 % es ${mil(p.parte / p.pc)} y el total ${v.k}.`,
  });

  // Porcentajes de cabeza.  params { filas: [[pc, n]], metas, fichas, mira, trampas, ok }
  rotula('rz-cabeza', {
    slots: p => p.filas.map((_, i) => ({ x: 276, y: 30 + i * 52, w: 72, h: 38 })), alto: p => p.filas.length * 52 + 10,
    fondo: (K, p, f) => p.filas.map(([pc, n], i) => {
      const y = 30 + i * 52, w = 120 * pc / 100;
      return K.t(20, y + 6, `${pc} % de ${n}`, 'b', 'start') + K.r(130, y - 8, 120, 16, 'fc', 3) + K.r(130, y - 8, w, 16, 'fa', 3) + K.f(f, K.t(190, y + 24, pc === 10 ? '÷ 10' : pc === 25 ? '÷ 4' : pc === 50 ? '÷ 2' : `${pc} %`, 's to'));
    }).join(''),
  });

  // Porcentaje y fracción: la misma parte del cuadro.  params { pcs: [n…], metas, fichas, mira, trampas, ok }
  rotula('rz-porc-fraccion', {
    slots: p => p.pcs.map((_, i) => ({ x: 270, y: 34 + i * 56, w: 70, h: 40 })), alto: p => p.pcs.length * 56 + 12,
    fondo: (K, p, f) => p.pcs.map((n, i) => { const y = 14 + i * 56; return cien(K, 30, y, 4.2, n) + K.t(120, y + 26, `${n} %`, 'b', 'start') + K.f(f, K.t(196, y + 26, `${n}/100`, 's to')); }).join(''),
  });

  // Llenar el tanque hasta un porcentaje.  params { cap, pc, paso, et?, arriba? (rótulos) }   v { k } (litros)
  figura('rz-tanque-porc', {
    ini: () => ({ k: 0 }), manijas: p => [alza('k', 0, p.cap, p.paso, 170, 30, 170, v => `${R(v.k)}`)],
    ok: (v, p) => v.k * 100 === p.cap * p.pc, sol: p => ({ k: p.cap * p.pc / 100 }),
    texto: p => `$${p.cap} \\cdot ${p.pc / 100} = ${milT(p.cap * p.pc / 100)}$ litros`, alto: () => 196, ms: 1500, pie: 'Sube el nivel.',
    dib(v, K, p, f) {
      const Y = k => 170 - k * 140 / p.cap, y = Y(v.k);
      let h = K.r(120, 30, 100, 140, 'fn', 8) + K.r(122, y, 96, 170 - y, 'fa sn', 4) + K.t(20, 192, p.et || `tanque de ${p.cap} L`, 's tm', 'start') + K.t(170, 20, p.arriba || `llenar al ${p.pc} %`, 's ta');
      for (const q of [25, 50, 75, 100]) h += K.l(108, 170 - q * 1.4, 120, 170 - q * 1.4, 'lm') + K.t(104, 175 - q * 1.4, `${q} %`, 's tm', 'end');
      return h + K.f(f, K.l(220, Y(p.cap * p.pc / 100), 250, Y(p.cap * p.pc / 100), 'lo gr') + K.t(256, Y(p.cap * p.pc / 100) + 5, `${p.pc} % = ${mil(p.cap * p.pc / 100)} L`, 's to', 'start') + K.t(250, 186, `marcaste ${R(v.k)} L`, 's', 'start'));
    },
    lee: v => `$${R(v.k)}\\text{ L}$`,
    aviso: (v, p) => (v.k === p.pc ? `Pusiste ${p.pc} litros: el total no son 100 litros, sino ${p.cap}.` : v.k * 100 < p.cap * p.pc ? 'El nivel quedó por debajo del porcentaje pedido.' : 'El nivel quedó por encima del porcentaje pedido.'),
    bien: (v, p) => `El ${p.pc} % de ${p.cap} litros son ${v.k} litros.`,
  });

  // En movimiento: pintar el porcentaje en la cuadrícula.  params { tiros: [{ q, parte, total, c }] }
  const pct = t => t.parte * 100 / t.total;
  tiros('rz-tiro-cien', {
    perilla: () => ({ et: 'Por ciento', min: 0, max: 100, lee: v => `${v} %` }), meta: pct, alto: 160, ms: 1500,
    dib(t, v, K, p, f) {
      const k = (v || 0) * f;
      let h = cien(K, 110, 14, 13, k, f >= 1 ? (v === pct(t) ? 'fo' : 'ff') : 'fa');
      h += K.t(20, 40, `${t.parte}`, 'B', 'start') + K.t(20, 66, `de ${t.total}`, 's tm', 'start');
      return h + K.f(f >= 1 ? 1 : 0, K.t(320, 80, `${v} %`, 'b', 'end'));
    },
    falla: (t, v) => (v === t.parte ? `Pintaste ${t.parte}: el total es ${t.total}, no 100.` : v < pct(t) ? 'Quedó corto: pasa la fracción a algo sobre 100.' : 'Te pasaste: pasa la fracción a algo sobre 100.'),
    cuenta: t => t.c, pie: 'Estira hasta el porcentaje y suelta.',
  });

  // ============================================================================== 5 · aumentos y descuentos
  // El precio con descuento en la etiqueta.  params { P, d, max, cosa }   v { k } (miles)
  figura('rz-etiqueta-desc', {
    ini: () => ({ k: 0 }), manijas: p => [pista('k', 0, p.max, 1, 20, 320, 104, v => `${R(v.k)}`)],
    ok: (v, p) => v.k * 100 === p.P * (100 - p.d), sol: p => ({ k: p.P * (100 - p.d) / 100 }),
    texto: p => `$${p.P} \\cdot ${milT((100 - p.d) / 100)} = ${milT(p.P * (100 - p.d) / 100)}$ mil`, alto: () => 160, ms: 1600, pie: 'Arrastra el precio nuevo.',
    dib(v, K, p, f) {
      const X = k => 20 + k * 300 / p.max, D = p.P * p.d / 100;
      let h = etiqueta(K, 20, 8, 130, 36, `${p.P} mil`, 'fc') + K.l(48, 26, 140, 26, 'lf') + etiqueta(K, 170, 8, 100, 36, `− ${p.d} %`, 'ff') + K.t(330, 30, p.cosa, 's tm', 'end');
      h += K.r(20, 60, X(p.P) - 20, 24, 'fc', 3) + K.r(20, 90, X(v.k) - 20, 24, 'fa', 3);
      return h + K.f(f, K.r(X(p.P - D), 60, X(p.P) - X(p.P - D), 24, 'ff d', 3) + K.t(170, 144, `se quitan ${mil(D)}: quedan ${mil(p.P - D)}`, v.k * 100 === p.P * (100 - p.d) ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\text{ mil}$`,
    aviso: (v, p) => (v.k === p.P - p.d ? `Le quitaste ${p.d} mil: el ${p.d} % de ${p.P} mil son ${mil(p.P * p.d / 100)} mil.` : v.k === p.P * p.d / 100 ? 'Ese es el descuento, no lo que se paga.' : v.k * 100 < p.P * (100 - p.d) ? 'Quitaste de más.' + ` Se paga el ${100 - p.d} % del precio.` : `Quitaste de menos. Se paga el ${100 - p.d} % del precio.`),
    bien: (v, p) => `Se paga el ${100 - p.d} % de ${p.P} mil: ${v.k} mil.`,
  });

  // Un solo factor para cada cambio.  params { cambios: [pc con signo], metas, fichas, mira, trampas, ok }
  rotula('rz-factor', {
    slots: p => p.cambios.map((_, i) => ({ x: 274, y: 32 + i * 52, w: 84, h: 38 })), alto: p => p.cambios.length * 52 + 10,
    fondo: (K, p, f) => p.cambios.map((c, i) => {
      const y = 32 + i * 52;
      return K.t(20, y + 6, `${c > 0 ? 'sube' : 'baja'} ${Math.abs(c)} %`, 'b', 'start') + (c > 0 ? K.ar(140, y + 10, 140, y - 10, 'lo gr') : K.ar(140, y - 10, 140, y + 10, 'lf gr')) +
        K.f(f, K.t(196, y + 6, `${100 + c} %`, 's to'));
    }).join(''),
  });

  // La factura con IVA.  params { base, iva, min, max }   v { k } (miles, de a 0.2)
  figura('rz-iva', {
    ini: p => ({ k: p.min }), manijas: p => [sl('k', p.min, p.max, 0.2, 'total en miles')],
    ok: (v, p) => Math.abs(v.k - p.base * (100 + p.iva) / 100) < 1e-6, sol: p => ({ k: r2(p.base * (100 + p.iva) / 100) }),
    texto: p => `$${p.base} \\cdot ${milT((100 + p.iva) / 100)} = ${milT(p.base * (100 + p.iva) / 100)}$ mil`, alto: () => 196, ms: 1500, pie: 'Mueve el total de la factura.',
    dib(v, K, p, f) {
      const iva = p.base * p.iva / 100;
      let h = K.r(70, 8, 200, 122, 'fc', 4) + K.t(170, 28, 'FACTURA', 's tm');
      h += K.t(84, 52, 'subtotal', 's', 'start') + K.t(256, 52, `${mil(p.base)} mil`, 's', 'end');
      h += K.t(84, 74, `IVA ${p.iva} %`, 's', 'start') + K.t(256, 74, f ? `${mil(iva)} mil` : '?', 's', 'end') + K.l(84, 86, 256, 86, 'lm');
      h += K.t(84, 110, 'total', 'b', 'start') + K.t(256, 110, `${mil(v.k)} mil`, 'b ta', 'end');
      return h + K.f(f, K.t(170, 148, `${mil(p.base)} + ${mil(iva)} = ${mil(p.base + iva)}`, Math.abs(v.k - p.base - iva) < 1e-6 ? 's to' : 's tf'));
    },
    lee: v => `$${milT(v.k)}\\text{ mil}$`,
    aviso: (v, p) => (Math.abs(v.k - p.base - p.iva / 10) < 1e-6 ? `Sumaste ${mil(p.iva / 10)} mil: el ${p.iva} % de ${p.base} mil es más.` : v.k < p.base * (1 + p.iva / 100) ? 'Al total le falta parte del IVA.' : 'El total quedó con más IVA del que corresponde.'),
    bien: (v, p) => `${p.base} mil por ${mil(1 + p.iva / 100)} son ${mil(v.k)} mil.`,
  });

  // La cuenta con propina, repartida.  params { cuenta, pc, n, metas, fichas, mira, trampas, ok }
  rotula('rz-propina', {
    slots: () => [{ x: 276, y: 96, w: 92, h: 36 }, { x: 276, y: 140, w: 92, h: 36 }, { x: 276, y: 184, w: 92, h: 36 }], alto: () => 210,
    fondo(K, p, f) {
      let h = K.r(110, 18, 120, 40, 'fg', 8) + K.t(170, 44, `cuenta ${mil(p.cuenta)}`, 's');
      for (const i of rango(p.n)) h += persona(K, 40 + i * 24, 52, 'fa', 0.9);
      h += K.t(320, 44, `propina ${p.pc} %`, 's tm', 'end');
      h += [`propina (${p.pc} %)`, 'total', `cada uno (${p.n})`].map((t, i) => K.t(220, 101 + i * 44, t, 's', 'end')).join('');
      return h + K.f(f, K.t(170, 76, `${p.pc} % = cuenta ÷ ${100 / p.pc}`, 's to'));
    },
  });

  // Del precio con descuento al precio original.  params { pagado, d, min, max, paso }   v { k }
  figura('rz-precio-original', {
    ini: p => ({ k: p.min }), manijas: p => [pista('k', p.min, p.max, p.paso, 20 + p.min * 300 / p.max, 320, 96, v => `${R(v.k)}`)],
    ok: (v, p) => v.k * (100 - p.d) === p.pagado * 100, sol: p => ({ k: p.pagado * 100 / (100 - p.d) }),
    texto: p => `$${p.pagado} \\div ${milT((100 - p.d) / 100)} = ${milT(p.pagado * 100 / (100 - p.d))}$ mil`, alto: () => 156, ms: 1600, pie: 'Estira el precio de antes.',
    dib(v, K, p, f) {
      const X = k => 20 + k * 300 / p.max, x = X(v.k), paga = v.k * (100 - p.d) / 100;
      let h = etiqueta(K, 20, 10, 150, 34, `pagaste ${p.pagado} mil`, 'fg', 's') + K.t(320, 32, `− ${p.d} %`, 'b tf', 'end');
      h += K.r(20, 82, x - 20, 28, 'fc', 3) + K.l(x, 74, x, 118, 'gr');
      return h + K.f(f, K.r(20, 82, X(paga) - 20, 28, 'fa', 3) + K.t(170, 140, `${100 - p.d} % de ${R(v.k)} = ${mil(paga)}`, Math.abs(paga - p.pagado) < 1e-6 ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\text{ mil}$`,
    aviso: (v, p) => (v.k === p.pagado + p.d ? `Sumaste ${p.d} mil: el descuento fue un porcentaje del precio de antes.` : `Si costaba ${v.k} mil, con ${p.d} % menos pagarías ${mil(v.k * (100 - p.d) / 100)} mil, no ${p.pagado}.`),
    bien: (v, p) => `El ${100 - p.d} % de ${v.k} mil son los ${p.pagado} mil que pagaste.`,
  });

  // Quitar el IVA: dividir, no restar.  params { con, metas, fichas, mira, trampas, ok }
  rotula('rz-quita-iva', {
    slots: () => [{ x: 168, y: 90, w: 64, h: 38 }, { x: 284, y: 90, w: 86, h: 38 }], alto: () => 160,
    fondo: (K, p, f) => etiqueta(K, 70, 6, 200, 34, `con IVA: ${mil(p.con)}`, 'fg', 's') + K.t(14, 96, `${mil(p.con)} ÷`, 'b', 'start') + K.t(222, 96, '=', 'b') +
      K.f(f, K.r(20, 128, 252, 16, 'fa', 3) + K.r(272, 128, 48, 16, 'ff', 3) + K.t(146, 156, 'sin IVA: 100 %', 's to') + K.t(296, 156, '19 %', 's tf')),
  });

  // Cuánto subió, en porcentaje.  params { a, b, max }   v { k }
  figura('rz-cuanto-subio', {
    ini: () => ({ k: 0 }), manijas: p => [sl('k', 0, p.max, 5, 'por ciento que subió')],
    ok: (v, p) => v.k * p.a === (p.b - p.a) * 100, sol: p => ({ k: (p.b - p.a) * 100 / p.a }),
    texto: p => `$\\tfrac{${p.b - p.a}}{${p.a}} = ${milT((p.b - p.a) / p.a)} = ${(p.b - p.a) * 100 / p.a}\\,\\%$`, alto: () => 196, ms: 1600, pie: 'Mueve el porcentaje.',
    dib(v, K, p, f) {
      const u = 280 / p.b, k = R(v.k);
      let h = K.t(20, 22, `antes ${p.a} mil`, 's', 'start') + K.r(20, 30, p.a * u, 24, 'fg', 3) + K.t(20, 78, `ahora ${p.b} mil`, 's', 'start') + K.r(20, 86, p.b * u, 24, 'fa', 3);
      h += K.r(20 + p.a * u, 86, (p.b - p.a) * u, 24, 'ff', 3) + K.t(320, 22, `sube ${k} %`, 'b ta', 'end');
      const t = p.a * k / 100;
      return h + K.f(f, K.r(20 + p.a * u, 30, t * u, 24, 'fn d', 3) + K.t(170, 134, `${k} % de ${p.a} = ${mil(t)} mil; subió ${p.b - p.a}`, Math.abs(t - (p.b - p.a)) < 1e-6 ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\,\\%$`,
    aviso: (v, p) => (v.k === p.b - p.a ? `Subió ${p.b - p.a} mil, pero el porcentaje se mide sobre el precio de antes, ${p.a}.` : v.k * p.a < (p.b - p.a) * 100 ? `El ${v.k} % de ${p.a} se queda corto frente a lo que subió.` : `El ${v.k} % de ${p.a} es más de lo que subió.`),
    bien: (v, p) => `${p.b - p.a} sobre ${p.a} es el ${v.k} %.`,
  });

  // En movimiento: el precio con el cambio.  params { tiros: [{ q, P, pc, c }] }
  const nuevo = t => R(t.P * (100 + t.pc) / 100);
  tiros('rz-tiro-factor', {
    perilla: () => ({ et: 'Precio', min: 0, max: 100, lee: v => `${v} mil` }), meta: nuevo, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const u = 2.8, k = (v || 0) * f, fin = f >= 1;
      return K.t(20, 20, `antes: ${t.P} mil`, 's tm', 'start') + K.r(20, 28, t.P * u, 30, 'fg', 4) + K.t(320, 20, `${t.pc > 0 ? '+' : '−'} ${Math.abs(t.pc)} %`, 'b ta', 'end') +
        K.r(20, 78, k * u, 30, fin ? (v === nuevo(t) ? 'fo' : 'ff') : 'fa', 4) + K.f(fin ? 1 : 0, K.t(320, 132, `${v} mil`, 'b', 'end'));
    },
    falla: (t, v) => (v === t.P + t.pc ? `Sumaste ${t.pc} mil: el ${Math.abs(t.pc)} % se saca del precio.` : v < nuevo(t) ? 'Quedó corto: multiplica por el factor del cambio.' : 'Te pasaste: multiplica por el factor del cambio.'),
    cuenta: t => t.c, pie: 'Estira hasta el precio nuevo y suelta.',
  });

  // ============================================================================== 6 · cambios sucesivos
  // Subir y luego bajar el mismo porcentaje.  params { P, a, b, min, max }   v { k }
  const dosPasos = p => [p.P * (100 + p.a) / 100, p.P * (100 + p.a) * (100 + p.b) / 10000];
  figura('rz-dos-escalones', {
    ini: p => ({ k: p.min }), manijas: p => [sl('k', p.min, p.max, 1, 'precio final en miles')],
    ok: (v, p) => v.k === dosPasos(p)[1], sol: p => ({ k: dosPasos(p)[1] }),
    texto: p => { const [m, z] = dosPasos(p); return `$${p.P} \\cdot ${milT(1 + p.a / 100)} = ${m}$; $${m} \\cdot ${milT(1 + p.b / 100)} = ${z}$`; }, alto: () => 222, ms: 1800, pie: 'Mueve el precio final.',
    dib(v, K, p, f) {
      const [m] = dosPasos(p), H = x => x * 120 / p.max;
      const barra = (x, val, cls, t) => K.r(x, 150 - H(val), 60, H(val), cls, 4) + K.t(x + 30, 144 - H(val), t, 's');
      let h = K.l(14, 150, 326, 150, 'lm') + barra(30, p.P, 'fg', `${p.P}`) + K.t(60, 168, 'antes', 's tm');
      h += K.f(f, barra(140, m, 'fc', `${mil(m)}`) + K.t(170, 168 - 0, `${p.a > 0 ? '+' : '−'}${Math.abs(p.a)} %`, 's tm'));
      h += barra(250, v.k, 'fa', `${R(v.k)}`) + K.t(280, 168, `${p.b > 0 ? '+' : '−'}${Math.abs(p.b)} %`, 's tm');
      return h + K.l(30, 150 - H(p.P), 310, 150 - H(p.P), 'ls d');
    },
    lee: v => `$${R(v.k)}\\text{ mil}$`,
    aviso: (v, p) => (v.k === p.P ? `No vuelve a ${p.P}: el segundo cambio se calcula sobre ${mil(dosPasos(p)[0])}, no sobre ${p.P}.` : v.k < dosPasos(p)[1] ? 'Quedó más bajo de lo que da: aplica los dos cambios en orden.' : 'Quedó más alto de lo que da: aplica los dos cambios en orden.'),
    bien: (v, p) => `Primero ${mil(dosPasos(p)[0])}, después ${v.k}.`,
  });

  // Dos factores, un solo factor.  params { f1, f2, metas, fichas, mira, trampas, ok }
  rotula('rz-factor-total', {
    slots: () => [{ x: 250, y: 100, w: 84, h: 38 }, { x: 250, y: 150, w: 106, h: 38 }], alto: () => 176,
    fondo: (K, p, f) => K.r(16, 22, 64, 34, 'fg', 6) + K.t(48, 44, '100', 's') + K.ar(84, 39, 140, 39, 'lm') + K.t(112, 30, `× ${p.f1}`, 's ta') + K.r(144, 22, 64, 34, 'fc', 6) +
      K.f(f, K.t(176, 44, mil(100 * p.f1), 's')) + K.ar(212, 39, 268, 39, 'lm') + K.t(240, 30, `× ${p.f2}`, 's ta') + K.r(272, 22, 56, 34, 'fc', 6) + K.f(f, K.t(300, 44, mil(100 * p.f1 * p.f2), 's')) +
      K.t(196, 106, 'un solo factor:', 's', 'end') + K.t(196, 156, 'cambio total:', 's', 'end'),
  });

  // El mismo cambio repetido.  params { P0, pc, n, min, max, paso, que }   v { k }
  const repite = p => p.P0 * Math.pow(1 + p.pc / 100, p.n);
  figura('rz-repite', {
    ini: p => ({ k: p.min }), manijas: p => [sl('k', p.min, p.max, p.paso, `${p.que} al final`)],
    ok: (v, p) => Math.abs(v.k - repite(p)) < 1e-6, sol: p => ({ k: r2(repite(p)) }),
    texto: p => `$${milT(p.P0)} \\cdot ${milT(1 + p.pc / 100)}^{${p.n}} = ${milT(repite(p))}$`, alto: () => 236, ms: 1900, pie: 'Mueve el valor final.',
    dib(v, K, p, f) {
      const w = 260 / (p.n + 1), H = x => x * 130 / p.max;
      let h = K.l(14, 160, 326, 160, 'lm');
      for (let i = 0; i <= p.n; i++) {
        const val = i === p.n ? v.k : p.P0 * Math.pow(1 + p.pc / 100, i), x = 30 + i * w;
        const vis = i === 0 || i === p.n ? 1 : f * (p.n) - (i - 1);
        h += K.f(vis, K.r(x, 160 - H(val), w - 14, H(val), i === p.n ? 'fa' : 'fg', 4) + K.t(x + (w - 14) / 2, 154 - H(val), mil(val), 's')) + K.t(x + (w - 14) / 2, 178, i === 0 ? 'hoy' : `${i}.º`, 's tm');
      }
      return h;
    },
    lee: v => `$${milT(v.k)}$`,
    aviso: (v, p) => (Math.abs(v.k - p.P0 * (1 + p.n * p.pc / 100)) < 1e-6 ? `Sumaste el mismo aumento ${p.n} veces: cada ${p.pc} % se saca de lo que hay en ese momento.` : v.k < repite(p) ? 'Se queda corto: multiplica por el factor una vez por cada periodo.' : 'Se pasa: multiplica por el factor una vez por cada periodo.'),
    bien: (v, p) => `Por ${mil(1 + p.pc / 100)} ${p.n} veces: ${mil(v.k)}.`,
  });

  // Dos descuentos seguidos equivalen a uno.  params { a, b, max }   v { k }
  const unoSolo = p => 100 - (100 - p.a) * (100 - p.b) / 100;
  figura('rz-dos-descuentos', {
    ini: () => ({ k: 0 }), manijas: p => [sl('k', 0, p.max, 5, 'descuento total en %')],
    ok: (v, p) => v.k === unoSolo(p), sol: p => ({ k: unoSolo(p) }),
    texto: p => `$${milT(1 - p.a / 100)} \\cdot ${milT(1 - p.b / 100)} = ${milT(1 - unoSolo(p) / 100)}$: descuento del $${unoSolo(p)}\\,\\%$`, alto: () => 200, ms: 1700, pie: 'Mueve el descuento total.',
    dib(v, K, p, f) {
      const m = 100 - p.a, z = 100 * (1 - unoSolo(p) / 100), k = R(v.k);
      let h = etiqueta(K, 10, 14, 90, 32, '100', 'fg') + K.ar(104, 30, 124, 30, 'lm') + K.t(114, 62, `− ${p.a} %`, 's tf');
      h += etiqueta(K, 126, 14, 80, 32, f ? `${m}` : '?', 'fc') + K.ar(210, 30, 230, 30, 'lm') + K.t(220, 62, `− ${p.b} %`, 's tf') + etiqueta(K, 232, 14, 90, 32, f ? `${mil(z)}` : '?', 'fc');
      h += K.r(20, 84, 300, 20, 'fc', 3) + K.r(20, 84, 3 * (100 - k), 20, 'fa', 3) + K.t(320, 124, `uno solo de ${k} %`, 's ta', 'end');
      return h + K.f(f, K.t(20, 124, `queda ${mil(z)} de 100`, k === unoSolo(p) ? 's to' : 's tf', 'start'));
    },
    lee: v => `$${R(v.k)}\\,\\%$`,
    aviso: (v, p) => (v.k === p.a + p.b ? `Sumar ${p.a} y ${p.b} da ${p.a + p.b}, pero el segundo descuento se saca de ${100 - p.a}, no de 100.` : v.k < unoSolo(p) ? 'Es un descuento más grande: sigue la etiqueta paso a paso desde 100.' : 'Es un descuento más pequeño: sigue la etiqueta paso a paso desde 100.'),
    bien: (v, p) => `De 100 queda ${mil(100 - unoSolo(p))}: el descuento total es ${v.k} %.`,
  });

  // Después de bajar, cuánto hay que subir para volver.  params { d, max, paso }   v { k }
  const vuelve = p => 100 * p.d / (100 - p.d);
  figura('rz-vuelve', {
    ini: () => ({ k: 0 }), manijas: p => [sl('k', 0, p.max, p.paso, 'por ciento que sube')],
    ok: (v, p) => Math.abs(v.k - vuelve(p)) < 1e-6, sol: p => ({ k: vuelve(p) }),
    texto: p => `$${100 - p.d} \\cdot (1 + x) = 100$: $x = \\tfrac{${p.d}}{${100 - p.d}} = ${milT(vuelve(p))}\\,\\%$`, alto: () => 196, ms: 1700, pie: 'Mueve cuánto sube.',
    dib(v, K, p, f) {
      const u = 2.4, b = 100 - p.d, sube = b * v.k / 100;
      let h = K.t(20, 20, 'antes 100', 's tm', 'start') + K.r(20, 28, 100 * u, 24, 'fg', 3) + K.t(20, 76, `bajó ${p.d} %: queda ${b}`, 's', 'start') + K.r(20, 84, b * u, 24, 'fc', 3);
      h += K.r(20 + b * u, 84, Math.min(sube, 140 - b) * u, 24, 'fa', 3) + K.l(20 + 100 * u, 22, 20 + 100 * u, 116, 'ls d') + K.t(320, 76, `sube ${R(v.k)} %`, 'b ta', 'end');
      return h + K.f(f, K.t(170, 136, `${R(v.k)} % de ${b} = ${mil(sube)}: llega a ${mil(b + sube)}`, Math.abs(b + sube - 100) < 1e-6 ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\,\\%$`,
    aviso: (v, p) => (v.k === p.d ? `Subir ${p.d} % sobre ${100 - p.d} da ${mil((100 - p.d) * (1 + p.d / 100))}: no alcanza a volver.` : v.k < vuelve(p) ? 'No alcanza a volver a 100: hace falta subir más.' : 'Se pasa de 100: hace falta subir menos.'),
    bien: (v, p) => `${100 - p.d} más su ${mil(v.k)} % vuelve justo a 100.`,
  });

  // Lo que vale la moto cada año.  params { P, pc, n, min, max, paso }   v { k } (millones)
  const vale = p => p.P * Math.pow(1 - p.pc / 100, p.n);
  figura('rz-depreciacion', {
    ini: p => ({ k: p.max }), manijas: p => [sl('k', p.min, p.max, p.paso, 'millones al final')],
    ok: (v, p) => Math.abs(v.k - vale(p)) < 1e-6, sol: p => ({ k: r2(vale(p)) }),
    texto: p => `$${p.P} \\cdot ${milT(1 - p.pc / 100)}^{${p.n}} = ${milT(vale(p))}$ millones`, alto: () => 222, ms: 1800, pie: 'Mueve lo que vale al final.',
    dib(v, K, p, f) {
      let h = K.c(40, 54, 14, 'fn') + K.c(96, 54, 14, 'fn') + K.pl([[40, 54], [62, 30], [96, 54]], '') + K.l(62, 30, 82, 30, '') + K.t(68, 92, `${p.P} millones`, 's');
      for (let i = 1; i <= p.n; i++) h += K.f(f * p.n - (i - 1), K.t(150 + (i - 1) * 90, 50, `año ${i}`, 's tm') + K.t(150 + (i - 1) * 90, 72, `${mil(p.P * Math.pow(1 - p.pc / 100, i))}`, i === p.n ? 'b to' : 'b'));
      h += K.r(20, 112, 300, 18, 'fc', 3) + K.r(20, 112, v.k * 300 / p.P, 18, 'fa', 3) + K.t(320, 150, `${mil(v.k)} millones`, 's ta', 'end');
      return h;
    },
    lee: v => `$${milT(v.k)}\\text{ millones}$`,
    aviso: (v, p) => (Math.abs(v.k - p.P * (1 - p.n * p.pc / 100)) < 1e-6 ? `Quitaste el ${p.pc} % del precio inicial cada año: cada año se quita del valor que quedó.` : v.k < vale(p) ? 'Quitaste de más.' : 'Quitaste de menos: aplica el factor una vez por año.'),
    bien: (v, p) => `Por ${mil(1 - p.pc / 100)} cada año: queda en ${mil(v.k)} millones.`,
  });

  // La cadena de dos cambios y el cambio total.  params { P, a, b, metas, fichas, mira, trampas, ok }
  rotula('rz-cadena', {
    slots: () => [{ x: 276, y: 64, w: 90, h: 38 }, { x: 276, y: 112, w: 90, h: 38 }, { x: 276, y: 160, w: 90, h: 38 }], alto: () => 186,
    fondo: (K, p, f) => etiqueta(K, 20, 8, 140, 32, `${mil(p.P)}`, 'fg') +
      [`${p.a > 0 ? 'sube' : 'baja'} ${Math.abs(p.a)} %`, `${p.b > 0 ? 'sube' : 'baja'} ${Math.abs(p.b)} %`, 'cambio total'].map((t, i) => K.t(214, 70 + i * 48, t, 's', 'end')).join('') +
      K.f(f, K.t(310, 30, `× ${mil(1 + p.a / 100)} × ${mil(1 + p.b / 100)}`, 's to', 'end')),
  });

  // En movimiento: dos cambios seguidos.  params { tiros: [{ q, P, cs: [pc, pc], c }] }
  const final = t => R(t.cs.reduce((x, c) => x * (100 + c) / 100, t.P));
  tiros('rz-tiro-sucesivos', {
    perilla: () => ({ et: 'Final', min: 0, max: 100, lee: v => `${v} mil` }), meta: final, alto: 160, ms: 1700,
    dib(t, v, K, p, f) {
      const H = x => x * 1.1, m = t.P * (100 + t.cs[0]) / 100, fin = f >= 1;
      let h = K.l(14, 130, 326, 130, 'lm') + K.r(30, 130 - H(t.P), 60, H(t.P), 'fg', 4) + K.t(60, 146, `${t.P}`, 's');
      h += K.f(fin ? 1 : 0, K.r(140, 130 - H(m), 60, H(m), 'fc', 4) + K.t(170, 146, mil(m), 's'));
      h += K.r(250, 130 - H((v || 0) * f), 60, H((v || 0) * f), fin ? (v === final(t) ? 'fo' : 'ff') : 'fa', 4) + K.f(fin ? 1 : 0, K.t(280, 146, `${v}`, 's'));
      return h + K.t(116, 20, `${t.cs[0] > 0 ? '+' : '−'}${Math.abs(t.cs[0])} %`, 's ta') + K.t(226, 20, `${t.cs[1] > 0 ? '+' : '−'}${Math.abs(t.cs[1])} %`, 's ta');
    },
    falla: (t, v) => (v === R(t.P * (100 + t.cs[0] + t.cs[1]) / 100) ? 'Sumaste los porcentajes: el segundo cambio se aplica sobre el resultado del primero.' : v < final(t) ? 'Quedó corto: aplica un factor y después el otro.' : 'Te pasaste: aplica un factor y después el otro.'),
    cuenta: t => t.c, pie: 'Estira hasta el valor final y suelta.',
  });
}
