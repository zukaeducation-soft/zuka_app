// Aritmética · mundo «Problemas del Día a Día» (spec 2026-12-03-aritmetica-revision): el promedio, los repartos
// proporcionales, el interés simple y los problemas de varios pasos. Juegos dibujados sobre XG.figura, XG.rotula, XG.marca y
// XG.tiros: torres que se nivelan, una bolsa de plata que se parte en tajadas, una deuda que sube por escalones iguales y barras
// que se comparan. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que se eligió.
{
  const R = Math.round;
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const suma = a => a.reduce((s, x) => s + x, 0);
  const mil = n => String(R(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const milT = n => mil(n).replace(/ /g, '\\,');
  const dec = (x, d = 2) => String(R(x * 10 ** d) / 10 ** d);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const figura = (nombre, d) => { XG.figura(nombre, d); ariGuia(nombre, 'figura'); };
  const rotula = (nombre, d) => { XG.rotula(nombre, { fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), aviso: avisa, bien: p => p.ok, ...d }); ariGuia(nombre, 'rotula'); };
  const marca = (nombre, d, prueba) => { XG.marca(nombre, d); ariGuia(nombre, 'marca'); if (prueba) { XG.PRUEBA = XG.PRUEBA || {}; XG.PRUEBA[nombre] = prueba; } };
  const tiros = (nombre, d) => { XG.tiros(nombre, d); ariGuia(nombre, 'tiros'); };

  // Piezas de la escena: una persona parada en (x, y), una torre de fichas, la bolsa de plata, el bus y la alcancía.
  const persona = (K, x, y, cls = 'fc', s = 1) => K.c(x, y - 27 * s, 7 * s, cls) + K.r(x - 9 * s, y - 18 * s, 18 * s, 18 * s, cls, 7 * s);
  const torre = (K, x, yb, n, w, u, cls = 'fa') => {
    let h = '';
    const e = Math.floor(n + 1e-9);
    for (const i of rango(e)) h += K.r(x - w / 2, yb - (i + 1) * u + 1, w, u - 2, cls, 3);
    if (n - e > 0.05) h += K.r(x - w / 2, yb - n * u + 1, w, Math.max(0, (n - e) * u - 2), cls, 3);
    return h;
  };
  const bolsa = (K, x, y, r, cls = 'fg') => K.p([[x - 10, y - r - 8], [x + 10, y - r - 8], [x + 5, y - r + 6], [x - 5, y - r + 6]], cls) + K.c(x, y, r, cls) + K.l(x - 9, y - r + 2, x + 9, y - r + 2, 'lg gr');
  const bus = (K, x, y, w, h) => K.r(x, y, w, h, 'fc', 14) + K.r(x + w - 30, y + 14, 20, h - 14, 'fn', 3) + K.l(x + w - 30, y + 14, x + w - 30, y + h, 'lm') +
    K.c(x + 36, y + h, 11, 'fk') + K.c(x + w - 56, y + h, 11, 'fk') + K.l(x + 8, y + h - 16, x + w - 36, y + h - 16, 'lm');
  const alcancia = (K, x, y, r) => K.c(x, y, r, 'fg') + K.c(x + r * 0.95, y - r * 0.05, r * 0.33, 'fg') + K.r(x - 7, y - r - 1, 14, 4, 'fk', 2) +
    K.r(x - r * 0.6, y + r * 0.72, 8, 10, 'fg', 2) + K.r(x + r * 0.35, y + r * 0.72, 8, 10, 'fg', 2) + K.c(x + r * 0.4, y - r * 0.35, 2.4, 'fk');
  const casa = (K, x, y, cls = 'fc') => K.r(x - 16, y - 20, 32, 20, cls, 2) + K.p([[x - 20, y - 20], [x, y - 36], [x + 20, y - 20]], cls) + K.r(x - 4, y - 10, 8, 10, 'fn', 1);
  const DUE = ['fa', 'fg', 'ff', 'fo'], TXT = ['ta', 'tg', 'tf', 'to'];

  // ============================================================================== 1 · el promedio
  // Nivelar torres: la línea del promedio.  params { h: [alturas], cosa }   v { k }
  const nivel = p => suma(p.h) / p.h.length;
  figura('pb-nivela', {
    ini: () => ({ k: 0 }), alto: () => 236, ms: 1800, pie: 'Sube o baja la línea.',
    manijas: p => [{ k: 'k', min: 0, max: Math.max(...p.h) + 1, paso: 1, en: v => [320, 200 - v.k * 16], de: (x, y) => (200 - y) / 16 }],
    ok: (v, p) => v.k === nivel(p), sol: p => ({ k: nivel(p) }),
    texto: p => `$(${p.h.join(' + ')}) \\div ${p.h.length} = ${suma(p.h)} \\div ${p.h.length} = ${nivel(p)}$`,
    dib(v, K, p, f) {
      const n = p.h.length, S = suma(p.h), k = R(v.k), X = i => 40 + i * 240 / (n - 1), Y = t => 200 - t * 16, t = [];
      let rem = S;
      for (const i of rango(n)) { t.push(Math.min(k, rem)); rem -= t[i]; }
      let s = K.l(18, 200, 306, 200, 'lm');
      p.h.forEach((a, i) => {
        s += torre(K, X(i), 200, a + (t[i] - a) * f, 30, 16, 'fa') + K.t(X(i), 220, a, 's tm');
        if (t[i] < k) s += K.f(f, K.r(X(i) - 15, Y(k), 30, (k - t[i]) * 16, 'fn d', 3));
      });
      if (rem > 0) s += K.f(f, K.t(306, Y(k) - 26, `sobran ${rem}`, 's tf', 'end'));
      s += K.l(18, Y(k), 306, Y(k), 'la d') + K.t(22, Y(k) - 6, `nivel ${k}`, 's ta', 'start');
      return s + K.f(f, K.t(170, 20, `${S} ${p.cosa} en ${n} torres de ${k}: se necesitan ${n * k}`, n * k === S ? 's to' : 's tf'));
    },
    lee: v => `$\\text{nivel } ${R(v.k)}$`,
    aviso: (v, p) => (v.k * p.h.length > suma(p.h) ? `Con el nivel en ${v.k} harían falta ${v.k * p.h.length} ${p.cosa} y solo hay ${suma(p.h)}.` : `Con el nivel en ${v.k} sobran ${p.cosa}: la línea puede subir.`),
    bien: (v, p) => `${suma(p.h)} ${p.cosa} repartidos en ${p.h.length} torres dan ${v.k} en cada una.`,
  });

  // Promedio por cantidad: lo que hay en la vaca.  params { n, prom, max, paso, quien }   v { k } (miles de pesos)
  figura('pb-suma-total', {
    ini: () => ({ k: 0 }), alto: () => 236, ms: 1900, pie: 'Mueve la perilla.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: p.paso, et: 'plata en la vaca (miles)' }],
    ok: (v, p) => v.k === p.n * p.prom, sol: p => ({ k: p.n * p.prom }),
    texto: p => `$${p.n} \\cdot ${milT(p.prom * 1000)} = ${milT(p.n * p.prom * 1000)}$ pesos`,
    dib(v, K, p, f) {
      const X = i => 170 + (i - (p.n - 1) / 2) * Math.min(50, 300 / p.n), k = R(v.k), cada = k / p.n;
      let s = K.t(170, 18, `${p.n} ${p.quien}, en promedio ${p.prom} mil cada uno`, 's tm');
      for (const i of rango(p.n)) s += persona(K, X(i), 66, 'fc');
      const lleno = clamp(k / p.max, 0, 1) * (1 - f);
      s += K.r(128, 88, 84, 74, 'fc', 12) + K.r(128, 162 - 74 * lleno, 84, 74 * lleno, 'fg', 10) + K.r(150, 82, 40, 8, 'fk', 3) + K.t(170, 130, `${k} mil`, 'b');
      for (const i of rango(p.n)) { const q = clamp(f * 1.5 - i * 0.08, 0, 1); if (q > 0) s += K.c(170 + (X(i) - 170) * q, 118 + (80 - 118) * q, 6, 'fG'); }
      for (const i of rango(p.n)) s += K.f(f * 2 - 1, K.t(X(i), 82, dec(cada, 1), cada === p.prom ? 's to' : 's tf'));
      return s + K.f(f * 2 - 1, K.t(170, 178, `${k} ÷ ${p.n} = ${dec(cada, 1)} mil para cada uno`, cada === p.prom ? 's to' : 's tf'));
    },
    lee: v => `$${milT(R(v.k) * 1000)}$ pesos`,
    aviso: (v, p) => (v.k === p.prom ? 'Eso es lo que puso uno en promedio: en la vaca está lo de todos.' : v.k < p.n * p.prom ? `Si repartes eso entre los ${p.n}, a cada uno le toca menos de ${p.prom} mil.` : `Si repartes eso entre los ${p.n}, a cada uno le toca más de ${p.prom} mil.`),
    bien: (v, p) => `${v.k} mil repartidos entre ${p.n} dan justo ${p.prom} mil por cabeza.`,
  });

  // La nota que falta para llegar a un promedio.  params { notas: [décimas], meta: décimas, et }   v { k } (décimas)
  const falta = p => p.meta * (p.notas.length + 1) - suma(p.notas);
  const nota = t => (t / 10).toFixed(1);
  const XF = (p, i) => { const g = Math.min(70, 230 / p.notas.length); return 186 + (i - p.notas.length / 2) * g; };
  figura('pb-falta-dato', {
    ini: () => ({ k: 0 }), alto: () => 232, ms: 1800, pie: 'Sube o baja la última barra.',
    manijas: p => [{ k: 'k', min: 0, max: 50, paso: 1, en: v => [XF(p, p.notas.length), 200 - v.k * 3], de: (x, y) => (200 - y) / 3 }],
    ok: (v, p) => v.k === falta(p), sol: p => ({ k: falta(p) }),
    texto: p => `$${p.notas.length + 1} \\cdot ${nota(p.meta)} = ${nota(p.meta * (p.notas.length + 1))}$ y $${nota(p.meta * (p.notas.length + 1))} - ${nota(suma(p.notas))} = ${nota(falta(p))}$`,
    dib(v, K, p, f) {
      const t = [...p.notas, R(v.k)], n = t.length, X = i => XF(p, i), Y = q => 200 - q * 3, a = suma(t) / n;
      let s = K.l(24, 200, 316, 200, 'lm');
      t.forEach((q, i) => {
        const d = q + (a - q) * f, ult = i === n - 1;
        s += K.r(X(i) - 20, Y(d), 40, d * 3, ult ? 'fg' : 'fa', 4) + K.t(X(i), Y(d) - 6, f > 0 ? '' : nota(q), 's') + K.t(X(i), 220, p.et[i], 's tm');
      });
      s += K.l(8, Y(p.meta), 326, Y(p.meta), 'lo d') + K.t(24, Y(p.meta) - 6, 'meta', 's to') + K.t(24, Y(p.meta) + 15, nota(p.meta), 's to');
      return s + K.f(f, K.t(170, 22, `el promedio queda en ${dec(a / 10)}`, R(v.k) === falta(p) ? 'b to' : 'b tf'));
    },
    lee: (v, p) => `$\\text{promedio } ${dec((suma(p.notas) + v.k) / 10 / (p.notas.length + 1))}$`,
    aviso: (v, p) => (v.k > falta(p) ? 'Con esa nota el promedio pasa de la meta: basta con menos.' : 'Con esa nota el promedio no alcanza: la última debe compensar lo que les falta a las otras.'),
    bien: (v, p) => `Con ${nota(v.k)} las ${p.notas.length + 1} notas suman ${nota(p.meta * (p.notas.length + 1))}: promedio ${nota(p.meta)}.`,
  });

  // Alguien entra o sale y el promedio cambia.  params { n, a, b, modo: 'entra' | 'sale', quien, u, max }   v { k }
  const nuevo = p => (p.modo === 'entra' ? (p.n + 1) * p.b - p.n * p.a : p.n * p.a - (p.n - 1) * p.b);
  const tras = (p, k) => (p.modo === 'entra' ? (p.n * p.a + k) / (p.n + 1) : (p.n * p.a - k) / (p.n - 1));
  figura('pb-entra-sale', {
    ini: () => ({ k: 0 }), alto: () => 236, ms: 1800, pie: 'Mueve la perilla.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: `${p.u} de ${p.quien}` }],
    ok: (v, p) => v.k === nuevo(p), sol: p => ({ k: nuevo(p) }),
    texto: p => (p.modo === 'entra' ? `$${p.n + 1} \\cdot ${p.b} - ${p.n} \\cdot ${p.a} = ${(p.n + 1) * p.b} - ${p.n * p.a} = ${nuevo(p)}$` : `$${p.n} \\cdot ${p.a} - ${p.n - 1} \\cdot ${p.b} = ${p.n * p.a} - ${(p.n - 1) * p.b} = ${nuevo(p)}$`),
    dib(v, K, p, f) {
      const k = R(v.k), entra = p.modo === 'entra', S = i => 52 + i * 40;
      let s = bus(K, 20, 46, 240, 84) + K.t(140, 30, `promedio: ${p.a} ${p.u}`, 's tm');
      const quedan = entra ? p.n : p.n - 1;
      for (const i of rango(quedan)) s += K.c(S(i), 78, 9, 'fa') + K.r(S(i) - 10, 88, 20, 16, 'fa', 6);
      const q = clamp(f * 1.4, 0, 1), x = entra ? 300 + (S(p.n) - 300) * q : S(p.n - 1) + (300 - S(p.n - 1)) * q, y = entra ? 128 + (104 - 128) * q : 104 + (128 - 104) * q;
      s += persona(K, x, y, 'fg') + K.t(x, y - 42, `${k}`, 's tg');
      s += K.ar(entra ? 316 : 262, 150, entra ? 262 : 316, 150, 'lm');
      const m = entra ? p.n + 1 : p.n - 1, tot = entra ? p.n * p.a + k : p.n * p.a - k;
      return s + K.f(f * 2 - 1, K.t(170, 160, `antes: ${p.n} · ${p.a} = ${p.n * p.a}`, 's') + K.t(170, 176, `con ${k}: ${tot} ÷ ${m} = ${dec(tot / m, 1)}`, k === nuevo(p) ? 's to' : 's tf'));
    },
    lee: (v, p) => `$\\text{${R(v.k)} ${p.u}}$`,
    aviso(v, p) {
      const a = tras(p, v.k), dir = `${p.u === 'kg' ? 'pesa' : 'tiene'} ${(a > p.b) === (p.modo === 'entra') ? 'menos' : 'más'}`;
      return `Con ${v.k} ${p.u} el promedio quedaría en ${dec(a, 1)}, no en ${p.b}: ${p.quien} ${dir}.`;
    },
    bien: (v, p) => (p.modo === 'entra' ? `Antes sumaban ${p.n * p.a}; ahora ${(p.n + 1) * p.b}. La diferencia, ${v.k}, la trajo quien subió.` : `Antes sumaban ${p.n * p.a}; ahora ${(p.n - 1) * p.b}. La diferencia, ${v.k}, se fue con quien bajó.`),
  });

  // Promedio ponderado: cada nota pesa su porcentaje.  params { items: [[nombre, %, nota]], metas, fichas, mira, trampas, ok }
  rotula('pb-ponderado', {
    slots: p => [...p.items.map((_, i) => ({ x: 290, y: 34 + i * 48, w: 80, h: 38 })), { x: 290, y: 42 + p.items.length * 48, w: 80, h: 40 }],
    alto: p => 96 + p.items.length * 48,
    fondo(K, p, f) {
      let s = '', acu = 0;
      p.items.forEach(([n, pc, nt], i) => {
        const y = 34 + i * 48;
        s += K.t(8, y - 6, `${n} (${pc} %)`, 's tm', 'start') + K.t(8, y + 14, `${nt} · ${(pc / 100).toFixed(2)} =`, '', 'start') + K.r(150, y + 2, pc * 1.6, 12, DUE[i], 3);
      });
      const yT = 42 + p.items.length * 48;
      s += K.t(8, yT + 6, 'nota del período =', '', 'start');
      let barra = K.r(20, yT + 28, 300, 14, 'fc', 3);
      p.items.forEach(([, pc, nt], i) => { const w = Number(nt) * pc / 100 * 60; barra += K.r(20 + acu, yT + 28, w, 14, DUE[i], 2); acu += w; });
      return s + K.f(f, barra);
    },
  });

  // La trampa de promediar promedios: el apoyo de la balanza.  params { g: [[estudiantes, promedio en centésimas, grupo]] }   v { k }
  const general = p => suma(p.g.map(([n, a]) => n * a)) / suma(p.g.map(([n]) => n));
  const XB = k => 30 + (k - 200) * 280 / 300;
  figura('pb-trampa-promedios', {
    ini: () => ({ k: 200 }), alto: () => 212, ms: 1700, pie: 'Arrastra el apoyo por la regla.',
    manijas: () => [{ k: 'k', min: 200, max: 500, paso: 5, en: v => [XB(v.k), 162], de: x => 200 + (x - 30) * 300 / 280 }],
    ok: (v, p) => v.k === general(p), sol: p => ({ k: general(p) }),
    texto: p => `$\\tfrac{${p.g.map(([n, a]) => `${n} \\cdot ${(a / 100).toFixed(1)}`).join(' + ')}}{${suma(p.g.map(([n]) => n))}} = \\tfrac{${dec(suma(p.g.map(([n, a]) => n * a)) / 100)}}{${suma(p.g.map(([n]) => n))}} = ${dec(general(p) / 100)}$`,
    dib(v, K, p, f) {
      const k = v.k, xf = XB(k), par = suma(p.g.map(([n, a]) => n * (a - k))), th = clamp(par / 100, -14, 14) * f * Math.PI / 180;
      const rot = x => [xf + (x - xf) * Math.cos(th), 122 + (x - xf) * Math.sin(th)];
      const [ax, ay] = rot(20), [bx, by] = rot(320);
      let s = K.l(ax, ay, bx, by, 'la gr');
      p.g.forEach(([n, a, nom], i) => { const [x, y] = rot(XB(a)), hh = n * 1.5; s += K.r(x - 20, y - hh - 2, 40, hh, DUE[i], 4) + K.t(x, y - hh - 8, `${n} · ${(a / 100).toFixed(1)}`, 's') + K.t(x, y - hh - 24, nom, 's tm'); });
      s += K.p([[xf, 124], [xf - 13, 150], [xf + 13, 150]], 'fk') + K.l(30, 182, 310, 182, 'lm');
      for (let q = 200; q <= 500; q += 50) s += K.l(XB(q), 177, XB(q), 187, 'lm') + K.t(XB(q), 202, (q / 100).toFixed(1), 's tm');
      return s + K.f(f, K.t(170, 20, par === 0 ? `en equilibrio en ${dec(k / 100)}` : 'la tabla se inclina', par === 0 ? 's to' : 's tf'));
    },
    lee: v => `$${dec(v.k / 100)}$`,
    aviso(v, p) {
      const medio = suma(p.g.map(([, a]) => a)) / p.g.length;
      return v.k === medio ? 'Ese es el punto medio entre los dos promedios: no tiene en cuenta que un grupo tiene más estudiantes.' : v.k > general(p) ? 'La tabla cae hacia la izquierda: corre el apoyo hacia ese lado.' : 'La tabla cae hacia la derecha: corre el apoyo hacia ese lado.';
    },
    bien: (v, p) => `La tabla queda quieta en ${dec(v.k / 100)}: el grupo de ${p.g[1][0]} pesa más que el de ${p.g[0][0]}.`,
  });

  // Tocar los grupos que tienen el promedio pedido.  params { m, grupos: [[números]] }
  const prom = g => suma(g) / g.length;
  const sit2 = (n, y0, h) => rango(n).map(i => ({ x: 87 + (i % 2) * 166, y: y0 + Math.floor(i / 2) * (h + 8), w: 158, h }));
  marca('pb-cual-promedio', {
    sitios: p => sit2(p.grupos.length, 68, 70), alto: p => 38 + Math.ceil(p.grupos.length / 2) * 78,
    fondo: (K, p) => K.t(170, 22, `¿en cuáles el promedio es ${p.m}?`, 'b ta'),
    cara(K, p, i) {
      const g = p.grupos[i], cx = 87 + (i % 2) * 166, cy = 68 + Math.floor(i / 2) * 78, yb = cy + 12;
      let s = K.l(cx - 64, yb - p.m * 3.2, cx + 64, yb - p.m * 3.2, 'la d');
      g.forEach((x, j) => { const bx = cx + (j - (g.length - 1) / 2) * 26; s += K.r(bx - 8, yb - x * 3.2, 16, x * 3.2, 'fg', 2) + K.t(bx, yb + 14, x, 's'); });
      return s;
    },
    sol: p => rango(p.grupos.length).filter(i => prom(p.grupos[i]) === p.m),
    aviso(on, p) { const i = on.findIndex((x, k) => x && prom(p.grupos[k]) !== p.m); return i >= 0 ? `${p.grupos[i].join(', ')} da ${dec(prom(p.grupos[i]))}, no ${p.m}.` : 'Falta alguno: compara lo que sobra arriba de la línea con lo que falta abajo.'; },
    bien: p => `En los marcados, lo que sobra arriba de ${p.m} llena justo lo que falta abajo.`, texto: p => p.grupos.filter(g => prom(g) === p.m).map(g => g.join(', ')).join('; '), pie: 'Toca todos los que cumplen.',
  }, (p, i) => { const g = p.grupos[i]; return `${suma(g)} ÷ ${g.length} = ${dec(prom(g))}`; });

  // En movimiento: vasos que se comunican y nivelan el agua.  params { tiros: [{ q, h: [alturas] }] }
  tiros('pb-tiro-promedio', {
    perilla: () => ({ et: 'Nivel', min: 0, max: 12, lee: v => `nivel ${v}` }), meta: t => suma(t.h) / t.h.length, alto: 178, ms: 1800,
    dib(t, v, K, p, f) {
      const n = t.h.length, X = i => 170 + (i - (n - 1) / 2) * 60, m = suma(t.h) / n, Y = q => 150 - q * 10;
      let s = K.r(X(0), 146, X(n - 1) - X(0), 8, 'fc', 3);
      t.h.forEach((a, i) => { const d = v == null ? a : a + (m - a) * f; s += K.r(X(i) - 20, 30, 40, 120, 'fc', 4) + K.r(X(i) - 20, Y(d), 40, d * 10, 'fa', 3) + K.t(X(i), 170, a, 's tm'); });
      if (v != null) s += K.l(16, Y(v), 324, Y(v), f >= 1 ? (v === m ? 'lo gr' : 'lf gr') : 'lg d') + K.t(18, Y(v) - 5, v, 's', 'start');
      return s;
    },
    falla: (t, v) => (v > suma(t.h) / t.h.length ? 'El agua quedó por debajo de tu línea: el promedio es menor.' : 'El agua quedó por encima de tu línea: el promedio es mayor.'),
    cuenta: t => `$(${t.h.join(' + ')}) \\div ${t.h.length} = ${suma(t.h) / t.h.length}$`, pie: 'Estira hasta el nivel y suelta.',
  });

  // ============================================================================== 2 · repartos proporcionales
  // Bolsa partida en tajadas: cuánto vale una parte.  params { total, partes, nombres, max, paso }   v { k } (miles)
  figura('pb-bolsa-partes', {
    ini: () => ({ k: 0 }), alto: () => 236, ms: 1900, pie: 'Mueve la perilla.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: p.paso, et: 'una parte vale (miles)' }],
    ok: (v, p) => v.k * suma(p.partes) === p.total, sol: p => ({ k: p.total / suma(p.partes) }),
    texto: p => { const T = suma(p.partes), u = p.total / T; return `$${p.partes.join(' + ')} = ${T}$ partes; $${milT(p.total * 1000)} \\div ${T} = ${milT(u * 1000)}$; ${p.nombres.map((n, i) => `${n} $${milT(p.partes[i] * u * 1000)}$`).join(', ')}`; },
    dib(v, K, p, f) {
      const T = suma(p.partes), k = R(v.k), X = i => 184 + i * 62;
      let s = bolsa(K, 72, 96, 46) + K.t(72, 101, `${p.total} mil`, 's');
      let pie = '', g = 90;
      p.partes.forEach((n, i) => { for (const j of rango(n)) { pie += K.sec(72, 96, 40, g, g - 360 / T, DUE[i]); g -= 360 / T; void j; } });
      s += K.f(f, pie);
      p.nombres.forEach((nm, i) => {
        s += persona(K, X(i), 96, 'fc') + K.t(X(i), 52, `${p.partes[i]} ${p.partes[i] === 1 ? 'parte' : 'partes'}`, `s ${TXT[i]}`) + K.t(X(i), 114, nm, 's tm');
        s += K.f(f * 2 - 1, K.t(X(i), 134, `${p.partes[i] * k} mil`, `s ${TXT[i]}`));
      });
      return s + K.f(f * 2 - 1, K.t(170, 170, `${T} partes de ${k} mil = ${T * k} mil`, T * k === p.total ? 's to' : 's tf'));
    },
    lee: v => `$\\text{una parte} = ${milT(R(v.k) * 1000)}$`,
    aviso(v, p) {
      const T = suma(p.partes);
      if (v.k * p.partes.length === p.total) return 'Eso es repartir por igual entre las personas: cuenta las partes, no las personas.';
      return v.k * T > p.total ? `Con ${v.k} mil por parte se necesitan ${v.k * T} mil y la bolsa tiene ${p.total}.` : `Con ${v.k} mil por parte sobran ${p.total - v.k * T} mil en la bolsa.`;
    },
    bien: (v, p) => `${suma(p.partes)} partes de ${v.k} mil vacían justo la bolsa de ${p.total} mil.`,
  });

  // El vuelto de la vaca, en proporción a lo que puso cada uno.  params { aportes, nombres, sobra }   v { a, b } (cercas, en miles)
  const vuelto = p => p.aportes.map(x => p.sobra * x / suma(p.aportes));
  const XV = (p, n) => 22 + n * 296 / p.sobra;
  figura('pb-vaca-vuelto', {
    ini: p => ({ a: 1, b: p.sobra - 1 }), alto: () => 214, ms: 1700, pie: 'Arrastra las dos cercas.',
    manijas: p => [{ k: 'a', min: 0, max: p.sobra, paso: 1, rot: v => `${R(v.a)}`, en: v => [XV(p, v.a), 98], de: x => (x - 22) * p.sobra / 296 },
      { k: 'b', min: 0, max: p.sobra, paso: 1, rot: v => `${R(v.b)}`, en: v => [XV(p, v.b), 156], de: x => (x - 22) * p.sobra / 296 }],
    ok: (v, p) => { const t = vuelto(p); return v.a === t[0] && v.b === t[0] + t[1]; }, sol: p => { const t = vuelto(p); return { a: t[0], b: t[0] + t[1] }; },
    texto: p => { const t = vuelto(p), S = suma(p.aportes), q = p.sobra / S, m = (a, b) => (b ? m(b, a % b) : a), g = m(p.sobra, S); return `cada mil puesto devuelve $${Math.abs(q * 100 - R(q * 100)) < 1e-9 ? dec(q) : `\\tfrac{${p.sobra / g}}{${S / g}}`}$ de mil: ${p.nombres.map((n, i) => `${n} ${t[i]} mil`).join(', ')}`; },
    dib(v, K, p, f) {
      const a = R(v.a), b = R(v.b), r = [a, b - a, p.sobra - b], t = vuelto(p), X = i => 70 + i * 100;
      let s = '';
      p.nombres.forEach((nm, i) => { s += persona(K, X(i), 52, 'fc') + K.r(X(i) + 16, 52 - p.aportes[i] * 1.4, 12, p.aportes[i] * 1.4, 'fg', 2) + K.t(X(i), 70, `${nm} puso ${p.aportes[i]}`, 's tm'); });
      s += K.r(22, 112, 296, 30, 'fc', 3) + K.r(22, 112, XV(p, a) - 22, 30, 'fa', 2) + K.r(XV(p, a), 112, Math.max(0, XV(p, b) - XV(p, a)), 30, 'fg', 2) + K.r(Math.max(XV(p, a), XV(p, b)), 112, 318 - Math.max(XV(p, a), XV(p, b)), 30, 'ff', 2);
      for (let i = 1; i < p.sobra; i++) s += K.l(XV(p, i), 112, XV(p, i), 142, 'lr');
      s += K.l(XV(p, a), 104, XV(p, a), 146, 'gr') + K.l(XV(p, b), 108, XV(p, b), 150, 'gr');
      p.nombres.forEach((nm, i) => { s += K.f(f, K.t(X(i), 198, `recibe ${r[i]}`, r[i] === t[i] ? 's to' : 's tf')); });
      return s;
    },
    lee: v => `$${R(v.a)},\\ ${R(v.b) - R(v.a)}$ y el resto`,
    aviso(v, p) {
      const r = [v.a, v.b - v.a, p.sobra - v.b], t = vuelto(p);
      if (r[0] === r[1] && r[1] === r[2]) return 'Repartiste por igual: el que puso más debe recibir más.';
      const i = r.findIndex((x, j) => x !== t[j]);
      return `${p.nombres[i]} puso ${p.aportes[i]} de los ${suma(p.aportes)} mil: le toca esa misma parte del vuelto.`;
    },
    bien: (v, p) => `${v.a}, ${v.b - v.a} y ${p.sobra - v.b} mil: cada mil puesto recibe lo mismo.`,
  });

  // Pago por horas trabajadas en la cosecha.  params { horas, nombres, total, metas, fichas, mira, trampas, ok }
  rotula('pb-horas-cosecha', {
    slots: p => [{ x: 282, y: 46, w: 92, h: 38 }, ...p.horas.map((_, i) => ({ x: 282, y: 104 + i * 48, w: 92, h: 40 }))], alto: p => 120 + p.horas.length * 48,
    fondo(K, p, f) {
      let s = K.t(8, 26, `pago: ${p.total} por ${suma(p.horas)} horas`, 's tm', 'start') + K.t(8, 52, 'una hora vale', '', 'start');
      p.horas.forEach((h, i) => {
        const y = 104 + i * 48;
        s += persona(K, 22, y + 16, 'fc', 0.8) + K.t(40, y - 6, p.nombres[i], 's', 'start');
        for (const j of rango(h)) s += K.r(40 + j * 13, y + 2, 11, 12, 'fg', 2);
        s += K.t(40 + h * 13 + 6, y + 13, `${h} h`, 's tm', 'start');
      });
      return s + K.f(f, K.t(170, 112 + p.horas.length * 48, `${p.metas.slice(1).join(' + ')} = ${p.total}`, 's to'));
    },
  });

  // Reparto inverso: a más faltas, menos partes.  params { faltas, nombres, total, max }   v { a, b, c }
  const KS = ['a', 'b', 'c'];
  const mcm = (a, b) => { const g = (x, y) => (y ? g(y, x % y) : x); return a / g(a, b) * b; };
  const inversas = p => { const L = p.faltas.reduce(mcm); return p.faltas.map(x => L / x); };
  figura('pb-faltas-partes', {
    ini: () => ({ a: 1, b: 1, c: 1 }), alto: () => 258, ms: 1800, pie: 'Sube o baja cada pila de tajadas.',
    manijas: p => KS.map((k, i) => ({ k, min: 1, max: p.max, paso: 1, en: v => [60 + i * 110, 210 - v[k] * 14], de: (x, y) => (210 - y) / 14 })),
    ok: (v, p) => { const t = KS.map((k, i) => v[k] * p.faltas[i]); return t[0] === t[1] && t[1] === t[2]; },
    sol: p => { const w = inversas(p); return { a: w[0], b: w[1], c: w[2] }; },
    texto: p => { const w = inversas(p), T = suma(w); return `partes $${w.join(', ')}$ porque $${w.map((x, i) => `${x} \\cdot ${p.faltas[i]}`).join(' = ')}$; $${milT(p.total * 1000)} \\div ${T} = ${milT(p.total / T * 1000)}$`; },
    dib(v, K, p, f) {
      const w = KS.map(k => R(v[k])), T = suma(w), u = p.total / T, iguales = w[0] * p.faltas[0] === w[1] * p.faltas[1] && w[1] * p.faltas[1] === w[2] * p.faltas[2];
      let s = K.l(20, 210, 320, 210, 'lm');
      p.nombres.forEach((nm, i) => {
        const x = 60 + i * 110;
        s += persona(K, x - 24, 52, 'fc', 0.9) + K.t(x - 8, 24, nm, 's', 'start') + K.t(x - 8, 44, `${p.faltas[i]} faltas`, 's tf', 'start');
        s += torre(K, x, 210, w[i], 40, 14, DUE[i]);
        s += K.f(f, K.t(x, 228, `${w[i]} · ${p.faltas[i]} = ${w[i] * p.faltas[i]}`, iguales ? 's to' : 's tf'));
        s += K.f(f * 2 - 1, K.t(x, 246, `${dec(w[i] * u, 1)} mil`, `s ${TXT[i]}`));
      });
      return s;
    },
    lee: v => `$${R(v.a)},\\ ${R(v.b)},\\ ${R(v.c)}$ partes`,
    aviso: (v, p) => (v.a < v.b || v.b < v.c ? 'Le diste más al que más faltó: el reparto es al revés, a más faltas, menos partes.' : 'Multiplica las partes de cada uno por sus faltas: los tres resultados deben ser iguales.'),
    bien: (v, p) => `${v.a}, ${v.b} y ${v.c} partes: partes por faltas da lo mismo para los tres.`,
  });

  // Reparto inverso a la distancia: bultos para dos fincas.  params { total, km: [a, b], nombres, paso }   v { k } (bultos de la primera)
  const cerca = p => p.total * p.km[1] / (p.km[0] + p.km[1]);
  figura('pb-fincas-camino', {
    ini: () => ({ k: 0 }), alto: () => 250, ms: 1700, pie: 'Mueve la perilla.',
    manijas: p => [{ k: 'k', min: 0, max: p.total, paso: p.paso, et: `bultos para ${p.nombres[0]}` }],
    ok: (v, p) => v.k === cerca(p), sol: p => ({ k: cerca(p) }),
    texto: p => `$${cerca(p)} \\cdot ${p.km[0]} = ${p.total - cerca(p)} \\cdot ${p.km[1]} = ${cerca(p) * p.km[0]}$`,
    dib(v, K, p, f) {
      const k = R(v.k), r = p.total - k, X = km => 34 + km * 270 / Math.max(...p.km), x0 = X(p.km[0]), x1 = X(p.km[1]);
      let s = K.l(30, 74, 314, 74, 'gr') + casa(K, 34, 72, 'fk') + K.t(34, 94, 'bodega', 's tm');
      s += casa(K, x0, 72, 'fg') + K.t(x0, 94, `${p.km[0]} km`, 's') + casa(K, x1, 72, 'fa') + K.t(x1, 94, `${p.km[1]} km`, 's');
      s += K.t(x0, 30, p.nombres[0], 's tg') + K.t(x1, 30, p.nombres[1], 's ta');
      s += torre(K, x0, 174, k / 10, 40, 6, 'fg') + K.t(x0, 190, `${k}`, 's tg') + torre(K, x1, 174, r / 10, 40, 6, 'fa') + K.t(x1, 190, `${r}`, 's ta');
      return s + K.f(f, K.t(170, 112, `${k} · ${p.km[0]} = ${k * p.km[0]}   y   ${r} · ${p.km[1]} = ${r * p.km[1]}`, k * p.km[0] === r * p.km[1] ? 's to' : 's tf'));
    },
    lee: (v, p) => `$${R(v.k)}$ y $${p.total - R(v.k)}$ bultos`,
    aviso(v, p) {
      if (v.k === p.total * p.km[0] / (p.km[0] + p.km[1])) return 'Repartiste en proporción directa a la distancia: aquí la finca más lejana recibe menos.';
      return v.k * p.km[0] > (p.total - v.k) * p.km[1] ? 'A la finca cercana le diste de más: bultos por kilómetros debe dar lo mismo en las dos.' : 'A la finca cercana le falta: bultos por kilómetros debe dar lo mismo en las dos.';
    },
    bien: (v, p) => `${v.k} y ${p.total - v.k} bultos: la más cercana recibe más.`,
  });

  // Revisar repartos: suman el total y respetan la razón.  params { casos: [{ tot, r: [a, b], v: [x, y] }] }
  const bueno = c => c.v[0] + c.v[1] === c.tot && c.v[0] * c.r[1] === c.v[1] * c.r[0];
  marca('pb-reparto-revisa', {
    sitios: p => sit2(p.casos.length, 64, 62), alto: p => 36 + Math.ceil(p.casos.length / 2) * 70,
    fondo: K => K.t(170, 22, '¿cuáles repartos están bien hechos?', 'b ta'),
    cara(K, p, i) {
      const c = p.casos[i], cx = 87 + (i % 2) * 166, cy = 64 + Math.floor(i / 2) * 70;
      return K.t(cx, cy - 8, `${c.tot} en ${c.r[0]} : ${c.r[1]}`, 's tm') + K.t(cx, cy + 14, `${c.v[0]} y ${c.v[1]}`, 'b');
    },
    sol: p => rango(p.casos.length).filter(i => bueno(p.casos[i])),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && !bueno(p.casos[k]));
      if (i < 0) return 'Falta alguno: revisa que sumen el total y que cada parte valga lo mismo.';
      const c = p.casos[i];
      return c.v[0] + c.v[1] !== c.tot ? `${c.v[0]} y ${c.v[1]} suman ${c.v[0] + c.v[1]}, no ${c.tot}.` : `${c.v[0]} y ${c.v[1]} no guardan la razón ${c.r[0]} : ${c.r[1]}.`;
    },
    bien: () => 'En los buenos, cada parte vale lo mismo y todo suma el total.', texto: p => p.casos.filter(bueno).map(c => `${c.v[0]} y ${c.v[1]}`).join('; '), pie: 'Toca todos los que están bien.',
  }, (p, i) => { const c = p.casos[i]; return `parte = ${dec(c.tot / (c.r[0] + c.r[1]), 1)}`; });

  // Del pedazo al total: cuánto se repartió.  params { r: [a, b], quien, parte, max, paso }   v { k }
  const totalR = p => p.parte / p.r[0] * suma(p.r);
  figura('pb-total-desde-parte', {
    ini: () => ({ k: 0 }), alto: () => 220, ms: 1700, pie: 'Mueve la perilla.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: p.paso, et: 'total repartido (miles)' }],
    ok: (v, p) => v.k === totalR(p), sol: p => ({ k: totalR(p) }),
    texto: p => `una parte: $${p.parte} \\div ${p.r[0]} = ${p.parte / p.r[0]}$; total: $${suma(p.r)} \\cdot ${p.parte / p.r[0]} = ${totalR(p)}$ mil`,
    dib(v, K, p, f) {
      const T = suma(p.r), w = 280 / T, k = R(v.k), u = k / T, bien = u * p.r[0] === p.parte;
      let s = '';
      for (const i of rango(T)) s += K.r(30 + i * w + 1, 64, w - 2, 40, i < p.r[0] ? 'fa' : 'fn d', 4) + K.f(f, K.t(30 + (i + 0.5) * w, 89, dec(u, 1), 's'));
      s += K.l(30, 54, 30 + p.r[0] * w, 54, 'la') + K.t(30 + p.r[0] * w / 2, 44, `${p.quien}: ${p.parte} mil`, 's ta') + K.t(30 + (p.r[0] + p.r[1] / 2) * w, 44, `${p.r[0]} : ${p.r[1]}`, 's tm');
      s += K.l(30, 116, 310, 116, 'lm') + K.l(30, 110, 30, 122, 'lm') + K.l(310, 110, 310, 122, 'lm') + K.t(170, 136, `total: ${k} mil`, 's');
      return s + K.f(f * 2 - 1, K.t(170, 158, `${p.r[0]} partes de ${dec(u, 1)} = ${dec(u * p.r[0], 1)} mil`, bien ? 's to' : 's tf'));
    },
    lee: v => `$${milT(R(v.k) * 1000)}$`,
    aviso: (v, p) => (v.k === p.parte / p.r[0] * p.r[1] ? `Eso es lo que le toca a la otra persona: falta sumarle lo de ${p.quien}.` : v.k > totalR(p) ? `Con ese total, a ${p.quien} le tocaría más de ${p.parte} mil.` : `Con ese total, a ${p.quien} le tocaría menos de ${p.parte} mil.`),
    bien: (v, p) => `Cada parte vale ${p.parte / p.r[0]} mil; las ${suma(p.r)} partes suman ${v.k} mil.`,
  });

  // En movimiento: la tajada de una persona.  params { tiros: [{ q, tot, r: [partes], i, nombre }] }   (perilla de 5 en 5 mil)
  const tajada = t => t.tot * t.r[t.i] / suma(t.r);
  tiros('pb-tiro-tajada', {
    perilla: t => ({ et: 'Tajada', min: 0, max: t.tot / 5, lee: v => `${v * 5} mil` }), meta: t => tajada(t) / 5, alto: 150, ms: 1700,
    dib(t, v, K, p, f) {
      const T = suma(t.r), U = 296 / t.tot, m = tajada(t);
      let s = K.t(22, 22, `bolsa de ${t.tot} mil en ${t.r.join(' : ')}`, 's tm', 'start'), x = 22;
      t.r.forEach((n, j) => { s += K.r(x, 32, n * t.tot / T * U, 30, j === t.i ? 'fg' : 'fc', 3); for (let q = 1; q < n; q++) s += K.l(x + q * t.tot / T * U, 32, x + q * t.tot / T * U, 62, 'lr'); if (j === t.i) s += K.t(x + n * t.tot / T * U / 2, 52, t.nombre, 's'); x += n * t.tot / T * U; });
      const k = (v || 0) * 5 * f;
      s += K.r(22, 84, 296, 26, 'fc', 3) + K.r(22, 84, k * U, 26, f >= 1 ? (v * 5 === m ? 'fo' : 'ff') : 'fg', 3);
      if (f >= 1) s += K.l(22 + m * U, 78, 22 + m * U, 116, 'lo d') + K.t(318, 134, `${v * 5} mil`, 's', 'end');
      return s;
    },
    falla: (t, v) => (v * 5 > tajada(t) ? 'Te pasaste: halla primero cuánto vale una parte.' : 'Te quedaste corto: cuenta cuántas partes le tocan y multiplica.'),
    cuenta: t => `$${t.tot} \\div ${suma(t.r)} = ${t.tot / suma(t.r)}$ y $${t.r[t.i]} \\cdot ${t.tot / suma(t.r)} = ${tajada(t)}$ mil`, pie: 'Estira hasta la tajada y suelta.',
  });

  // ============================================================================== 3 · interés simple
  // La escalera de intereses: lo que sube la deuda cada mes.  params { C, r, meses }   v { k } (miles)
  const XM = m => 64 + (m - 1) * 46;
  figura('pb-escalera-interes', {
    ini: () => ({ k: 0 }), alto: () => 252, ms: 2000, pie: 'Sube o baja el primer escalón.',
    manijas: () => [{ k: 'k', min: 0, max: 30, paso: 1, en: v => [XM(1), 208 - v.k * 3], de: (x, y) => (208 - y) / 3 }],
    ok: (v, p) => v.k === p.C * p.r / 100, sol: p => ({ k: p.C * p.r / 100 }),
    texto: p => `$${milT(p.C * 1000)} \\cdot ${dec(p.r / 100, 3)} = ${milT(p.C * p.r * 10)}$ cada mes; en ${p.meses} meses, $${milT(p.C * p.r * 10 * p.meses)}$`,
    dib(v, K, p, f) {
      const k = R(v.k);
      let s = K.r(40, 208, 276, 22, 'fa', 4) + K.t(178, 223, `deuda: ${mil(p.C * 1000)}`, 's');
      for (let m = 1; m <= p.meses; m++) {
        const q = m === 1 ? 1 : clamp(f * p.meses - (m - 1) * 0.8, 0, 1), hh = Math.min(188, m * k * 3) * q;
        s += K.r(XM(m) - 17, 208 - hh, 34, hh, 'fg', 3) + K.t(XM(m), 246, `mes ${m}`, 's tm');
        if (m > 1 && f === 0) s += K.r(XM(m) - 17, 190, 34, 18, 'fn d', 3);
      }
      return s + K.f(f * 2 - 1, K.t(170, 20, `en ${p.meses} meses: ${p.meses * k} mil de intereses`, k === p.C * p.r / 100 ? 's to' : 's tf'));
    },
    lee: v => `$${milT(R(v.k) * 1000)}$ por mes`,
    aviso: (v, p) => (v.k === p.r ? `Pusiste el ${p.r} como si fueran ${p.r} mil: el ${p.r} % es ${p.r} de cada 100.` : v.k > p.C * p.r / 100 ? 'Ese escalón es muy alto: saca el porcentaje de la deuda, mes por mes.' : 'Ese escalón es muy bajo: saca el porcentaje de la deuda, mes por mes.'),
    bien: (v, p) => `${p.r} % de ${mil(p.C * 1000)} son ${mil(v.k * 1000)}: el mismo escalón todos los meses.`,
  });

  // Interés de un CDT de varios años.  params { C, r, t, max, paso }   v { k } (miles)
  const intAnos = p => p.C * p.r * p.t / 100;
  figura('pb-cdt-anos', {
    ini: () => ({ k: 0 }), alto: () => 270, ms: 1800, pie: 'Mueve la perilla.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: p.paso, et: 'interés total (miles)' }],
    ok: (v, p) => v.k === intAnos(p), sol: p => ({ k: intAnos(p) }),
    texto: p => `$${milT(p.C * 1000)} \\cdot ${dec(p.r / 100, 3)} \\cdot ${p.t} = ${milT(intAnos(p) * 1000)}$`,
    dib(v, K, p, f) {
      const k = R(v.k), U = 280 / p.max, cada = p.C * p.r / 100;
      let s = K.r(20, 18, 130, 66, 'fc', 8) + K.t(85, 40, 'CDT', 'b ta') + K.t(85, 58, `${mil(p.C * 1000)}`, 's') + K.t(85, 76, `${p.r} % al año`, 's tm');
      for (const i of rango(p.t)) s += K.r(176 + i * 50, 26, 40, 46, 'fc', 4) + K.r(176 + i * 50, 26, 40, 12, 'fa', 3) + K.t(196 + i * 50, 64, `año ${i + 1}`, 's');
      s += K.r(30, 116, k * U, 22, 'fg', 3) + K.t(30, 108, `tu interés: ${k} mil`, 's tg', 'start') + K.l(30, 150, 310, 150, 'lm');
      for (let q = 0; q <= p.max; q += p.max / 3) s += K.l(30 + q * U, 145, 30 + q * U, 155, 'lm') + K.t(30 + q * U, 170, q, 's tm');
      for (const i of rango(p.t)) s += K.f(f * p.t - i, K.r(30 + i * cada * U + 1, 178, cada * U - 2, 16, 'fo', 3) + K.t(30 + (i + 0.5) * cada * U, 191, cada, 's'));
      return s + K.f(f * 2 - 1, K.t(170, 214, `${p.t} años de ${cada} mil = ${p.t * cada} mil`, k === intAnos(p) ? 's to' : 's tf'));
    },
    lee: v => `$${milT(R(v.k) * 1000)}$`,
    aviso: (v, p) => (v.k === p.C * p.r / 100 ? `Ese es el interés de un solo año: el CDT dura ${p.t}.` : v.k > intAnos(p) ? 'Pusiste más interés del que da el CDT: revisa la tasa en decimal.' : 'Te falta interés: cada año el CDT gana lo mismo, súmalos todos.'),
    bien: (v, p) => `${p.t} años iguales de ${p.C * p.r / 100} mil: ${v.k} mil.`,
  });

  // La fórmula paso a paso: tasa en decimal, un mes, todos los meses y el monto.  params { C, r, t, metas, fichas, mira, trampas, ok }
  rotula('pb-formula-interes', {
    slots: () => [0, 1, 2, 3].map(i => ({ x: 286, y: 32 + i * 48, w: 92, h: 38 })), alto: () => 252,
    fondo(K, p, f) {
      const et = [`tasa: ${p.r} % =`, `un mes: ${mil(p.C * 1000)} · tasa =`, `${p.t} meses de interés =`, `monto: ${mil(p.C * 1000)} + interés =`];
      let s = et.map((e, i) => K.t(8, 37 + i * 48, e, i === 1 || i === 3 ? 's' : '', 'start')).join('');
      let g = K.r(20, 220, 120, 22, 'fa', 3) + K.t(80, 235, 'capital', 's');
      for (const i of rango(p.t)) g += K.r(144 + i * 20, 220, 18, 22, 'fg', 3);
      return s + K.f(f, g + K.t(144 + p.t * 20 + 4, 235, '+ intereses', 's tm', 'start'));
    },
  });

  // Tasa anual, tiempo en meses: el interés de unos meses.  params { C, r, meses, max, paso }   v { k } (miles)
  const intMeses = p => p.C * p.r * p.meses / 1200;
  figura('pb-ano-en-meses', {
    ini: () => ({ k: 0 }), alto: () => 242, ms: 1800, pie: 'Mueve la perilla.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: p.paso, et: 'interés (miles)' }],
    ok: (v, p) => v.k === intMeses(p), sol: p => ({ k: intMeses(p) }),
    texto: p => `$${p.r}\\,\\% \\div 12 = ${dec(p.r / 12)}\\,\\%$ al mes; $${milT(p.C * 1000)} \\cdot ${dec(p.r / 1200, 4)} \\cdot ${p.meses} = ${milT(intMeses(p) * 1000)}$`,
    dib(v, K, p, f) {
      const k = R(v.k), w = 296 / 12, mes = p.C * p.r / 1200, U = 296 / p.max;
      let s = K.t(170, 24, `${mil(p.C * 1000)} al ${p.r} % anual`, 's tm');
      for (const i of rango(12)) s += K.r(22 + i * w + 1, 40, w - 2, 34, i < p.meses ? 'fa' : 'fc', 3) + K.f(f * 2 - i / 12, K.t(22 + (i + 0.5) * w, 62, dec(mes, 1), 's'));
      s += K.t(22, 90, `préstamo: ${p.meses} meses`, 's ta', 'start') + K.t(318, 90, '1 año', 's tm', 'end');
      s += K.r(22, 106, 296, 22, 'fc', 3) + K.r(22, 106, k * U, 22, 'fg', 3) + K.t(170, 146, `tu interés: ${k} mil`, 's tg');
      return s + K.f(f * 2 - 1, K.t(170, 170, `${p.meses} meses de ${dec(mes, 1)} mil = ${dec(p.meses * mes, 1)} mil`, k === intMeses(p) ? 's to' : 's tf'));
    },
    lee: v => `$${milT(R(v.k) * 1000)}$`,
    aviso: (v, p) => (v.k === p.C * p.r / 100 ? `Ese es el interés de un año entero, y el préstamo dura ${p.meses} meses.` : v.k > intMeses(p) ? 'Te pasaste: la tasa es de un año, y el préstamo dura menos.' : 'Te falta: reparte el interés del año en 12 meses y toma los del préstamo.'),
    bien: (v, p) => `Cada mes cuesta ${dec(p.C * p.r / 1200, 1)} mil; ${p.meses} meses, ${v.k} mil.`,
  });

  // Hallar el tiempo: cuántos meses para ganar una cantidad.  params { C, r, meta, max }   v { m }
  const mensual = p => p.C * p.r / 100;
  figura('pb-cuantos-meses', {
    ini: () => ({ m: 0 }), alto: () => 228, ms: 1900, pie: 'Arrastra por la regla de los meses.',
    manijas: p => [{ k: 'm', min: 0, max: p.max, paso: 1, en: v => [24 + v.m * 288 / p.max, 196], de: x => (x - 24) * p.max / 288 }],
    ok: (v, p) => v.m * mensual(p) === p.meta, sol: p => ({ m: p.meta / mensual(p) }),
    texto: p => `$${milT(p.C * 1000)} \\cdot ${dec(p.r / 100, 3)} = ${milT(mensual(p) * 1000)}$ al mes; $${milT(p.meta * 1000)} \\div ${milT(mensual(p) * 1000)} = ${p.meta / mensual(p)}$ meses`,
    dib(v, K, p, f) {
      const m = R(v.m), u = 1.6, alto = q => Math.min(150, q * u);
      let s = alcancia(K, 70, 92, 34) + K.t(70, 40, `${mil(p.C * 1000)}`, 's') + K.t(70, 150, `${p.r} % al mes`, 's tm');
      s += K.r(190, 20, 70, 150, 'fc', 6) + K.l(182, 170 - alto(p.meta), 268, 170 - alto(p.meta), 'lo d') + K.t(225, 165 - alto(p.meta), `meta ${p.meta} mil`, 's to');
      const caen = Math.min(m, Math.floor(f * (m + 0.99)));
      for (const i of rango(caen)) { const y0 = 170 - alto((i + 1) * mensual(p)); if (y0 > 18) s += K.r(194, y0, 62, mensual(p) * u - 1, 'fG', 3); }
      s += K.l(24, 196, 312, 196, 'lm');
      for (let i = 0; i <= p.max; i++) s += K.l(24 + i * 288 / p.max, i % 6 ? 192 : 188, 24 + i * 288 / p.max, i % 6 ? 200 : 204, 'lm') + (i % 6 ? '' : K.t(24 + i * 288 / p.max, 220, i, 's tm'));
      return s + K.f(f * 2 - 1, K.t(110, 184, `${m} meses: ${m * mensual(p)} mil`, m * mensual(p) === p.meta ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.m)}$ meses`,
    aviso: (v, p) => (v.m * mensual(p) < p.meta ? `En ${v.m} meses todavía no se ganan ${p.meta} mil.` : `En ${v.m} meses ya se pasa de ${p.meta} mil.`),
    bien: (v, p) => `${v.m} meses de ${mensual(p)} mil son justo ${p.meta} mil.`,
  });

  // Hallar la tasa: la aguja del medidor.  params { C, I, t }   v { k } (medios por ciento)
  const tasaK = p => p.I / p.t / p.C * 200;
  figura('pb-cual-tasa', {
    ini: () => ({ k: 0 }), alto: () => 228, ms: 1800, pie: 'Gira la aguja.',
    manijas: () => [{ k: 'k', min: 0, max: 30, paso: 1, en: v => XPK.at(170, 150, 100, 180 - v.k * 6), de: (x, y) => { let g = Math.atan2(150 - y, x - 170) * 180 / Math.PI; if (g < -90) g += 360; return (180 - g) / 6; } }],
    ok: (v, p) => v.k === tasaK(p), sol: p => ({ k: tasaK(p) }),
    texto: p => `$${milT(p.I * 1000)} \\div ${p.t} = ${milT(p.I / p.t * 1000)}$ al mes; $${milT(p.I / p.t * 1000)} \\div ${milT(p.C * 1000)} = ${dec(p.I / p.t / p.C, 3)} = ${dec(tasaK(p) / 2, 1)}\\,\\%$`,
    dib(v, K, p, f) {
      const k = R(v.k), mes = p.C * k / 200, U = 1.5, [ax, ay] = K.at(170, 150, 88, 180 - k * 6);
      let s = K.arc(170, 150, 100, 180, 0, 'lm');
      for (let i = 0; i <= 30; i++) { const [x1, y1] = K.at(170, 150, 100, 180 - i * 6), [x2, y2] = K.at(170, 150, i % 10 ? 94 : 88, 180 - i * 6); s += K.l(x1, y1, x2, y2, 'lm'); }
      for (const i of [0, 10, 20, 30]) { const [x, y] = K.at(170, 150, 116, 180 - i * 6); s += K.t(x, y + 4, `${i / 2} %`, 's tm'); }
      s += K.l(170, 150, ax, ay, 'la gr') + K.c(170, 150, 6, 'fk') + K.t(170, 136, `${dec(k / 2, 1)} % al mes`, 's');
      s += K.r(120, 176, p.I * U, 18, 'fn d', 3) + K.t(114, 190, `pagó ${p.I} mil`, 's tm', 'end');
      for (const i of rango(p.t)) s += K.f(f * p.t - i, K.r(120 + i * mes * U, 176, Math.max(0, mes * U - 1), 18, 'fg', 3));
      return s + K.f(f * 2 - 1, K.t(170, 216, `${p.t} meses de ${dec(mes, 1)} mil = ${dec(p.t * mes, 1)} mil`, k === tasaK(p) ? 's to' : 's tf'));
    },
    lee: v => `$${dec(R(v.k) / 2, 1)}\\,\\%$ mensual`,
    aviso: (v, p) => (v.k === p.I / p.C * 200 ? `Ese porcentaje es el interés de los ${p.t} meses juntos: la tasa es de cada mes.` : p.C * v.k / 200 * p.t > p.I ? `Con esa tasa el interés de ${p.t} meses pasa de ${p.I} mil.` : `Con esa tasa el interés de ${p.t} meses no llega a ${p.I} mil.`),
    bien: (v, p) => `${dec(v.k / 2, 1)} % de ${mil(p.C * 1000)} es ${dec(p.C * v.k / 200, 1)} mil por mes; en ${p.t} meses, ${p.I} mil.`,
  });

  // Simple o compuesto: tocar las cuentas que suben por escalones iguales.  params { casos: [[valores]] }
  const saltos = c => c.slice(1).map((x, i) => R((x - c[i]) * 10) / 10);
  const simple = c => saltos(c).every(x => x === saltos(c)[0]);
  marca('pb-simple-compuesto', {
    sitios: p => sit2(p.casos.length, 66, 70), alto: p => 38 + Math.ceil(p.casos.length / 2) * 78,
    fondo: K => K.t(170, 22, '¿cuáles crecen con interés simple?', 'b ta'),
    cara(K, p, i) {
      const c = p.casos[i], cx = 87 + (i % 2) * 166, cy = 66 + Math.floor(i / 2) * 78, d = c.at(-1) - c[0];
      let s = K.t(cx, cy - 18, c.map(mil).join(', '), 's');
      c.forEach((x, j) => { const hh = 6 + (x - c[0]) / d * 22; s += K.r(cx - 50 + j * 26, cy + 24 - hh, 20, hh, 'fg', 2); });
      return s;
    },
    sol: p => rango(p.casos.length).filter(i => simple(p.casos[i])),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !simple(p.casos[k])); return i >= 0 ? `Los saltos son ${saltos(p.casos[i]).join(', ')}: no son iguales.` : 'Falta alguna: resta cada valor del siguiente y mira si el salto se repite.'; },
    bien: () => 'Con interés simple, cada periodo se suma el mismo escalón.', texto: p => p.casos.filter(simple).map(c => c.map(mil).join(', ')).join('; '), pie: 'Toca todas las que cumplen.',
  }, (p, i) => `saltos: ${saltos(p.casos[i]).join(', ')}`);

  // En movimiento: llenar la alcancía con el interés.  params { tiros: [{ q, C, r, t }] }   (miles)
  const intT = t => t.C * t.r * t.t / 100;
  tiros('pb-tiro-alcancia', {
    perilla: () => ({ et: 'Interés', min: 0, max: 40, lee: v => `${v} mil` }), meta: intT, alto: 172, ms: 1800,
    dib(t, v, K, p, f) {
      const k = (v || 0) * f, mes = t.C * t.r / 100;
      let s = alcancia(K, 70, 96, 36) + K.t(70, 40, `${mil(t.C * 1000)}`, 's') + K.t(70, 156, `${t.r} % · ${t.t} meses`, 's tm');
      s += K.r(180, 36, 60, 120, 'fc', 6) + K.r(180, 156 - k * 3, 60, k * 3, f >= 1 ? (v === intT(t) ? 'fo' : 'ff') : 'fG', 4);
      if (f >= 1) { for (const i of rango(t.t)) s += K.r(258, 156 - (i + 1) * mes * 3, 40, mes * 3 - 1, 'fn d', 3); s += K.t(278, 28, `${t.t} escalones`, 's tm'); s += K.t(210, 28, `${v} mil`, 's'); }
      return s;
    },
    falla: (t, v) => (v > intT(t) ? 'La alcancía quedó más llena que el interés: revisa la tasa en decimal.' : 'A la alcancía le falta: multiplica también por todos los meses.'),
    cuenta: t => `$${milT(t.C * 1000)} \\cdot ${dec(t.r / 100, 3)} \\cdot ${t.t} = ${milT(intT(t) * 1000)}$`, pie: 'Estira hasta el interés y suelta.',
  });

  // ============================================================================== 4 · problemas de varios pasos
  // Separar los datos del bus.  params { metas: [salen, bajan, suben, llegan], fichas, mira, trampas, ok, paradas: [3 nombres], sobra }
  rotula('pb-bus-datos', {
    slots: () => [50, 146, 218, 296].map(x => ({ x, y: 130, w: 62, h: 40 })), alto: () => 212,
    fondo(K, p, f) {
      let s = K.l(40, 62, 300, 62, 'gr');
      [[50, p.paradas[0]], [182, p.paradas[1]], [296, p.paradas[2]]].forEach(([x, n]) => { s += K.c(x, 62, 8, 'fk') + K.t(x, 40, n, 's'); });
      s += bus(K, 70, 70, 70, 26).replace(/r="11"/g, 'r="6"');
      ['salen', 'se bajan', 'se suben', 'llegan'].forEach((e, i) => { s += K.t([50, 146, 218, 296][i], 102, e, 's tm'); });
      const [a, b, c, d] = p.metas;
      return s + K.f(f, K.t(170, 178, `${a} − ${b} + ${c} = ${d}`, 'to') + K.t(170, 200, `${p.sobra}: dato que no se usa`, 's tm'));
    },
  });

  // Modelo de barras: una cantidad es varias veces la otra.  params { veces, total, a, b, max }   v { k }
  figura('pb-barras-veces', {
    ini: () => ({ k: 0 }), alto: () => 200, ms: 1700, pie: 'Estira la barra de arriba.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, en: v => [90 + 1.5 * v.k, 52], de: x => (x - 90) / 1.5 }],
    ok: (v, p) => v.k * (p.veces + 1) === p.total, sol: p => ({ k: p.total / (p.veces + 1) }),
    texto: p => `$${p.veces + 1}$ bloques iguales: $${p.total} \\div ${p.veces + 1} = ${p.total / (p.veces + 1)}$; ${p.b}: $${p.veces} \\cdot ${p.total / (p.veces + 1)} = ${p.total * p.veces / (p.veces + 1)}$`,
    dib(v, K, p, f) {
      const k = R(v.k), w = 1.5 * k;
      let s = K.t(84, 57, p.a, 's', 'end') + K.r(90, 40, w, 24, 'fa', 3) + K.t(84, 109, p.b, 's', 'end');
      for (const i of rango(p.veces)) s += K.r(90 + i * w, 92, w, 24, 'fg', 3) + (w > 22 ? K.t(90 + (i + 0.5) * w, 109, k, 's') : '');
      if (w > 22) s += K.t(90 + w / 2, 57, k, 's');
      s += K.t(330, 20, `juntos: ${p.total}`, 's tm', 'end');
      let g = '';
      for (const i of rango(p.veces + 1)) g += K.r(90 + i * w, 140, w, 20, i ? 'fg' : 'fa', 3);
      g += K.l(90 + 1.5 * p.total, 132, 90 + 1.5 * p.total, 168, 'lo gr d');
      return s + K.f(f, g + K.t(170, 188, `${p.veces + 1} · ${k} = ${(p.veces + 1) * k}`, (p.veces + 1) * k === p.total ? 's to' : 's tf'));
    },
    lee: (v, p) => `$\\text{${p.a}: } ${R(v.k)}$`,
    aviso: (v, p) => (v.k * p.veces === p.total ? `Partiste el total en ${p.veces}, pero son ${p.veces + 1} bloques: uno de ${p.a} y ${p.veces} de ${p.b}.` : v.k * (p.veces + 1) > p.total ? `Los ${p.veces + 1} bloques juntos pasan de ${p.total}.` : `Los ${p.veces + 1} bloques juntos no llegan a ${p.total}.`),
    bien: (v, p) => `${p.a} ${v.k} y ${p.b} ${p.veces * v.k}: juntos ${p.total}.`,
  });

  // Modelo de barras: una tiene tanto más que la otra.  params { total, mas, a, b, max, paso }   v { k }
  figura('pb-barras-mas', {
    ini: () => ({ k: 0 }), alto: () => 204, ms: 1700, pie: 'Estira la barra de arriba.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: p.paso, en: v => [40 + 1.4 * v.k, 50], de: x => (x - 40) / 1.4 }],
    ok: (v, p) => 2 * v.k + p.mas === p.total, sol: p => ({ k: (p.total - p.mas) / 2 }),
    texto: p => `$${p.total} - ${p.mas} = ${p.total - p.mas}$ y $${p.total - p.mas} \\div 2 = ${(p.total - p.mas) / 2}$; ${p.b}: $${(p.total + p.mas) / 2}$`,
    dib(v, K, p, f) {
      const k = R(v.k), w = 1.4 * k, e = 1.4 * p.mas;
      let s = K.t(40, 30, p.a, 's', 'start') + K.r(40, 38, w, 24, 'fa', 3) + K.t(40, 84, p.b, 's', 'start') + K.r(40, 92, w, 24, 'fa', 3) + K.r(40 + w, 92, e, 24, 'fg', 3) + K.t(40 + w + e / 2, 109, `+${p.mas}`, 's');
      if (w > 22) s += K.t(40 + w / 2, 55, k, 's') + K.t(40 + w / 2, 109, k, 's');
      s += K.t(330, 20, `juntos: ${p.total}`, 's tm', 'end');
      const g = K.r(40, 142, w, 20, 'fa', 3) + K.r(40 + w, 142, w, 20, 'fa', 3) + K.r(40 + 2 * w, 142, e, 20, 'fg', 3) + K.l(40 + 1.4 * p.total, 134, 40 + 1.4 * p.total, 170, 'lo gr d');
      return s + K.f(f, g + K.t(170, 192, `${k} + ${k + p.mas} = ${2 * k + p.mas}`, 2 * k + p.mas === p.total ? 's to' : 's tf'));
    },
    lee: (v, p) => `$\\text{${p.a}: } ${R(v.k)}$`,
    aviso: (v, p) => (v.k === p.total - p.mas ? 'Le quitaste lo de más al total, pero falta partir lo que queda en dos.' : v.k === (p.total + p.mas) / 2 ? `Ese es el de ${p.b}: ${p.a} es quien tiene menos.` : 2 * v.k + p.mas > p.total ? `Las dos barras juntas pasan de ${p.total}.` : `Las dos barras juntas no llegan a ${p.total}.`),
    bien: (v, p) => `${p.a} ${v.k} y ${p.b} ${v.k + p.mas}: juntos ${p.total}.`,
  });

  // Trabajar hacia atrás: deshacer cada paso.  params { pasos: [rótulos de ida], fin, metas: [op, valor, op, valor], fichas, mira, trampas, ok }
  rotula('pb-hacia-atras', {
    slots: () => [{ x: 254, y: 128, w: 56, h: 38 }, { x: 184, y: 128, w: 72, h: 40 }, { x: 112, y: 128, w: 56, h: 38 }, { x: 42, y: 128, w: 72, h: 40 }], alto: () => 214,
    fondo(K, p, f) {
      let s = K.t(42, 46, '?', 'b') + K.ar(60, 40, 96, 40, 'lm') + K.t(130, 34, p.pasos[0], 's tm') + K.ar(166, 40, 202, 40, 'lm') + K.t(236, 34, p.pasos[1], 's tm') + K.ar(270, 40, 290, 40, 'lm') + K.t(314, 46, p.fin, 's');
      s += K.t(170, 76, 'de vuelta, desde el final', 's ta') + K.t(312, 133, p.fin, 's') + K.ar(290, 100, 54, 100, 'la d');
      return s + K.f(f, K.t(170, 182, p.ok, 's to'));
    },
  });

  // Plantear antes de calcular: el plan de la tienda.  params { et: [rótulos], metas, fichas, mira, trampas, ok, cajas, por, costo, precio }
  rotula('pb-plan-tienda', {
    slots: p => p.et.map((_, i) => ({ x: 282, y: 110 + i * 48, w: 96, h: 38 })), alto: p => 128 + p.et.length * 48,
    fondo(K, p, f) {
      let s = '';
      for (const i of rango(p.cajas)) { const x = 30 + i * 44; s += K.r(x, 20, 38, 30, 'fc', 3) + K.l(x, 30, x + 38, 30, 'lm'); for (const j of rango(4)) s += K.r(x + 4 + j * 8.5, 10, 5, 12, 'fa', 2); }
      s += K.t(30, 70, `${p.por} por caja · ${mil(p.costo)} la caja`, 's tm', 'start') + K.t(30, 88, `cada una se vende a ${mil(p.precio)}`, 's tm', 'start');
      p.et.forEach((e, i) => { s += K.t(8, 115 + i * 48, `${i + 1}. ${e}`, 's', 'start'); });
      const [o1, o2] = p.ok.split(': ');
      return s + K.f(f, K.t(170, 102 + p.et.length * 48, o2 ? `${o1}:` : o1, 's to') + (o2 ? K.t(170, 120 + p.et.length * 48, o2, 's to') : ''));
    },
  });

  // Estimar redondeando cada precio.  params { precios, nombres, max, paso }   v { k } (miles)
  const redo = p => suma(p.precios.map(x => R(x / 10000) * 10));
  const XE = (p, k) => 25 + k * 290 / p.max;
  figura('pb-estima-mercado', {
    ini: () => ({ k: 0 }), alto: () => 206, ms: 1800, pie: 'Arrastra el punto por la recta.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: p.paso, en: v => [XE(p, v.k), 166], de: x => (x - 25) * p.max / 290 }],
    ok: (v, p) => v.k === redo(p), sol: p => ({ k: redo(p) }),
    texto: p => `$${p.precios.map(x => `${R(x / 10000) * 10}\\,000`).join(' + ')} = ${milT(redo(p) * 1000)}$ (la cuenta exacta da $${milT(suma(p.precios))}$)`,
    dib(v, K, p, f) {
      const k = R(v.k);
      let s = '';
      p.precios.forEach((x, i) => {
        const cx = 60 + i * 110;
        s += K.r(cx - 22, 18, 44, 46, 'fc', 6) + K.r(cx - 22, 18, 44, 12, DUE[i], 4) + K.t(cx, 52, p.nombres[i], 's') + K.r(cx - 34, 74, 68, 22, 'fn', 11) + K.t(cx, 90, mil(x), 's');
      });
      s += K.l(20, 166, 320, 166, 'gr');
      for (let q = 0; q <= p.max; q += 10) s += K.l(XE(p, q), q % 50 ? 161 : 157, XE(p, q), q % 50 ? 171 : 175, 'lm') + (q % 50 ? '' : K.t(XE(p, q), 194, `${q} mil`, 's tm'));
      let acu = 0, g = '';
      p.precios.forEach((x, i) => { const r = R(x / 10000) * 10; g += K.r(XE(p, acu), 136, r * 290 / p.max, 14, DUE[i], 2) + K.t(XE(p, acu + r / 2), 130, r, 's'); acu += r; });
      g += K.l(XE(p, suma(p.precios) / 1000), 112, XE(p, suma(p.precios) / 1000), 152, 'lf d');
      return s + K.f(f, g + K.t(170, 114, `exacta: ${mil(suma(p.precios))}`, 's tf'));
    },
    lee: v => `$\\approx ${milT(R(v.k) * 1000)}$`,
    aviso: (v, p) => (v.k === suma(p.precios.map(x => Math.floor(x / 10000) * 10)) ? 'Cortaste los precios hacia abajo: cada uno se lleva a la decena de mil más cercana.' : v.k > redo(p) ? 'Tu estimación quedó alta: redondea cada precio a la decena de mil más cercana y suma.' : 'Tu estimación quedó baja: redondea cada precio a la decena de mil más cercana y suma.'),
    bien: (v, p) => `Redondeados suman ${v.k} mil; la cuenta exacta, ${mil(suma(p.precios))}, queda muy cerca.`,
  });

  // Comprobar respuestas: tocar las que cumplen el problema.  params { casos: [{ t, r, bien, c }] }
  marca('pb-revisa-respuesta', {
    sitios: p => p.casos.map((_, i) => ({ x: 170, y: 64 + i * 52, w: 320, h: 46 })), alto: p => 44 + p.casos.length * 52,
    fondo: K => K.t(170, 22, '¿cuáles respuestas cumplen?', 'b ta'),
    cara: (K, p, i) => K.t(170, 58 + i * 52, p.casos[i].t, 's') + K.t(170, 76 + i * 52, `respuesta: ${p.casos[i].r}`, 's ta'),
    sol: p => rango(p.casos.length).filter(i => p.casos[i].bien),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !p.casos[k].bien); return i >= 0 ? `Compruébala: ${p.casos[i].c}.` : 'Falta alguna: pon la respuesta en el problema y mira si se cumple.'; },
    bien: () => 'Esas respuestas, puestas en el problema, lo cumplen.', texto: p => p.casos.filter(c => c.bien).map(c => c.r).join('; '), pie: 'Toca todas las que cumplen.',
  }, (p, i) => p.casos[i].c);

  // En movimiento: la respuesta de un problema de varios pasos.  params { tiros: [{ q, tipo: 'vueltas' | 'mas' | 'atras', et?, … }] }  (miles; et: rótulo del total en 'vueltas', «pagó» si falta)
  const metaP = t => (t.tipo === 'vueltas' ? t.pago - suma(t.items.map(([c, u]) => c * u)) : t.tipo === 'mas' ? (t.total - t.mas) / 2 : (t.fin + t.resta) * 2);
  const historia = (t, v) => (t.tipo === 'vueltas' ? `${suma(t.items.map(([c, u]) => c * u))} + ${v} = ${suma(t.items.map(([c, u]) => c * u)) + v}` : t.tipo === 'mas' ? `${v} + ${v + t.mas} = ${2 * v + t.mas}` : `${v} ÷ 2 − ${t.resta} = ${dec(v / 2 - t.resta, 1)}`);
  tiros('pb-tiro-pasos', {
    perilla: () => ({ et: 'Respuesta', min: 0, max: 40, lee: v => `${v} mil` }), meta: metaP, alto: 166, ms: 1700,
    dib(t, v, K, p, f) {
      const U = 7.2, X = q => 22 + q * U;
      let s = '';
      if (t.tipo === 'vueltas') { let x = 0; t.items.forEach(([c, u], i) => { s += K.r(X(x), 26, c * u * U, 26, DUE[i], 3) + K.t(X(x + c * u / 2), 44, `${c}·${u}`, 's'); x += c * u; }); s += K.r(X(x), 26, (t.pago - x) * U, 26, 'fn d', 3) + K.t(X(x + (t.pago - x) / 2), 44, '?', 's') + K.t(X(t.pago), 18, `${t.et || 'pagó'} ${t.pago}`, 's tm', 'end'); }
      if (t.tipo === 'mas') s += K.r(X(0), 20, 60, 18, 'fa', 3) + K.t(X(0) + 30, 34, '?', 's') + K.r(X(0), 42, 60, 18, 'fa', 3) + K.r(X(0) + 60, 42, t.mas * U, 18, 'fg', 3) + K.t(X(0) + 60 + t.mas * U / 2, 56, `+${t.mas}`, 's') + K.t(318, 36, `juntos ${t.total}`, 's tm', 'end');
      if (t.tipo === 'atras') s += K.t(30, 44, '?', 'b') + K.ar(44, 38, 92, 38, 'lm') + K.t(68, 30, '÷ 2', 's tm') + K.ar(104, 38, 168, 38, 'lm') + K.t(136, 30, `− ${t.resta}`, 's tm') + K.t(200, 44, `quedan ${t.fin}`, 's', 'start');
      const k = (v || 0) * f;
      s += K.r(22, 82, 296, 24, 'fc', 3) + K.r(22, 82, k * U, 24, f >= 1 ? (v === metaP(t) ? 'fo' : 'ff') : 'fg', 3);
      if (f >= 1) s += K.t(170, 136, `con ${v}: ${historia(t, v)}`, v === metaP(t) ? 's to' : 's tf');
      return s;
    },
    falla: (t, v) => (v > metaP(t) ? 'Te pasaste: pon tu número en la historia y mira qué sale.' : 'Te quedaste corto: pon tu número en la historia y mira qué sale.'),
    cuenta: t => `$${t.tipo === 'vueltas' ? `${t.pago} - ${suma(t.items.map(([c, u]) => c * u))} = ${metaP(t)}` : t.tipo === 'mas' ? `(${t.total} - ${t.mas}) \\div 2 = ${metaP(t)}` : `(${t.fin} + ${t.resta}) \\cdot 2 = ${metaP(t)}`}$ mil`, pie: 'Estira hasta la respuesta y suelta.',
  });
}
