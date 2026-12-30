// Aritmética · «Potenciación y radicación» (spec 2026-12-03-aritmetica-revision): juegos dibujados sobre XG.figura,
// XG.rotula, XG.marca y XG.tiros. Papel que se dobla, cajas dentro de cajas, baldosas y cubos, la escalera de potencias,
// el árbol que se ramifica, el lote cuadrado y los ladrillos de largo √n. Mientras se responde la escena no dice el
// resultado; al comprobar ejecuta lo que eligió el estudiante y muestra por qué.
{
  const R = Math.round;
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻', '−': '⁻' };
  const sup = n => String(n).split('').map(c => SUP[c] || c).join('');
  const sg = n => String(n).replace('-', '−');
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const figura = (nombre, d) => { XG.figura(nombre, d); ariGuia(nombre, 'figura'); };
  const rotula = (nombre, d) => { XG.rotula(nombre, { fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), aviso: avisa, bien: p => p.ok, ...d }); ariGuia(nombre, 'rotula'); };
  const marca = (nombre, d) => { XG.marca(nombre, d); ariGuia(nombre, 'marca'); };
  const conTex = s => (/\$/.test(s) || !/[\\^_]/.test(s) ? s : `$${s}$`);   // la cuenta va a tex(): sin $…$ saldría escrita con barras
  const tiros = (nombre, d) => { XG.tiros(nombre, d.cuenta ? { ...d, cuenta: (...a) => conTex(String(d.cuenta(...a))) } : d); ariGuia(nombre, 'tiros'); };
  // Signo radical de x0 a x1 con la línea de arriba en y (alto h).
  const radical = (K, x0, x1, y, h, cls = 'gr') => K.pl([[x0 - 18, y + h * 0.55], [x0 - 12, y + h * 0.45], [x0 - 6, y + h], [x0, y], [x1, y]], cls);
  // Ficha redonda con un número.
  const ficha = (K, x, y, t, cls = 'fc', r = 11) => K.c(x, y, r, cls) + K.t(x, y + 4, t, 's');
  const primos = n => { const f = []; let m = n; for (let d = 2; d * d <= m; d++) while (m % d === 0) { f.push(d); m /= d; } if (m > 1) f.push(m); return f; };

  // ============================================================================== 1 · potencias y exponentes
  // Doblar una hoja: cada doblez duplica las capas.  params { capas, max }   v { n }
  const lg2 = c => R(Math.log2(c));
  const capa = (p, n) => (p.que || ['capa', 'capas'])[n === 1 ? 0 : 1];   // que: [singular, plural], en femenino
  figura('pt-doblar', {
    ini: () => ({ n: 0 }), manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: 'dobleces por la mitad' }],
    ok: (v, p) => v.n === lg2(p.capas), sol: p => ({ n: lg2(p.capas) }),
    texto: p => `$${lg2(p.capas)}$ dobleces: $2^{${lg2(p.capas)}} = ${p.capas}$ ${capa(p, 2)}`, alto: () => 222, ms: 1600, pie: 'Mueve cuántas veces se dobla.',
    dib(v, K, p, f) {
      const n = R(v.n), cols = 2 ** Math.ceil(n / 2), filas = 2 ** Math.floor(n / 2), x0 = 50, y0 = 18, W = 240, H = 120, w = W / cols, h = H / filas;
      let s = K.r(x0, y0, W, H, 'fn d', 4) + K.r(x0, y0, w + (W - w) * f, h + (H - h) * f, 'fa', 2);
      let g = '';
      for (let i = 1; i < cols; i++) g += K.l(x0 + i * w, y0, x0 + i * w, y0 + H, 'lm');
      for (let i = 1; i < filas; i++) g += K.l(x0, y0 + i * h, x0 + W, y0 + i * h, 'lm');
      s += K.f(f, g);
      if (!f) return s + K.t(170, 162, `${n} ${n === 1 ? 'doblez' : 'dobleces'}: la hoja doblada`, 's tm');
      return s + K.f(f, K.t(170, 162, `al abrirla: 2${sup(n)} = ${2 ** n} ${capa(p, 2 ** n)}`, 2 ** n === p.capas ? 'b to' : 'b tf'));
    },
    lee: v => `$2^{${R(v.n)}} = ${2 ** R(v.n)}$`,
    aviso: (v, p) => (v.n === 0 ? `Sin doblar hay una sola ${capa(p, 1)}: hay que doblar varias veces.` : 2 ** v.n < p.capas ? `Con ${v.n} dobleces hay ${2 ** v.n} ${capa(p, 2)}: todavía faltan dobleces.` : `Con ${v.n} dobleces ya hay ${2 ** v.n} ${capa(p, 2)}: te pasaste.`),
    bien: (v, p) => `Cada doblez duplica las ${capa(p, 2)}: ${v.n} dobleces dan 2${sup(v.n)} = ${p.capas}.`,
  });

  // Cajas dentro de cajas: base, exponente y total.  params { k, n (2 o 3), et: [afuera, adentro, más adentro], metas, fichas, mira, trampas, ok }
  rotula('pt-base-exp', {
    slots: () => [{ x: 236, y: 74, w: 52, h: 40 }, { x: 290, y: 38, w: 42, h: 32 }, { x: 262, y: 142, w: 72, h: 40 }], alto: () => 176,
    fondo(K, p, f) {
      const k = p.k, bw = Math.min(46, 196 / k - 4);
      let h = '';
      for (const i of rango(k)) {
        const x = 12 + i * (bw + 4);
        h += K.r(x, 22, bw, 116, 'fn gr', 6);
        if (p.n === 3) for (const j of rango(k)) {
          const y = 28 + j * (104 / k);
          h += K.r(x + 4, y, bw - 8, 104 / k - 5, 'fc', 4);
          for (const q of rango(k)) h += K.c(x + 4 + (q + 0.5) * (bw - 8) / k, y + (104 / k - 5) / 2, Math.min(4, (bw - 8) / k / 2 - 1), 'fa');
        } else for (const j of rango(k)) h += K.c(x + bw / 2, 30 + (j + 0.5) * (104 / k), Math.min(8, 104 / k / 2 - 2), 'fa');
      }
      h += K.t(106, 14, p.et.join(' → '), 's tm');
      h += K.t(236, 106, 'base', 's tm') + K.t(318, 66, 'exponente', 's tm', 'end') + K.t(214, 148, 'total', 's tm', 'end');
      return h + K.f(f, K.t(106, 166, `${rango(p.n).map(() => k).join(' · ')} = ${k ** p.n}`, 'to'));
    },
  });

  // Lado, área y volumen: baldosas de un cuadrado y cubitos de un cubo.  params { a, b, metas: [a², b³], fichas, mira, trampas, ok }
  rotula('pt-lado-area-vol', {
    slots: () => [{ x: 85, y: 174, w: 72, h: 36 }, { x: 255, y: 174, w: 72, h: 36 }], alto: () => 196,
    fondo(K, p, f) {
      const S = 110, x0 = 30, y0 = 24, a = p.a, u = S / a;
      let h = K.r(x0, y0, S, S, 'fc', 2) + K.t(85, 14, `lado ${a}`, 's ta');
      for (let i = 0; i <= a; i++) h += K.l(x0 + i * u, y0 + S, x0 + i * u, y0 + S + 5, 'lm');
      let g = K.r(x0, y0, S, S, 'fa', 2);
      for (let i = 1; i < a; i++) g += K.l(x0 + i * u, y0, x0 + i * u, y0 + S, 'lr') + K.l(x0, y0 + i * u, x0 + S, y0 + i * u, 'lr');
      h += K.f(f, g);
      const b = p.b, uc = Math.min(12, 100 / (1.8 * b)), o = [255, 136];
      h += K.caja(o, uc, b, b, b, 'fg', f > 0.5) + K.t(255, 14, `arista ${b}`, 's tg');
      return h + K.t(85, 154, 'baldosas', 's tm') + K.t(255, 154, 'cubitos', 's tm');
    },
  });

  // El signo y los paréntesis.  params { filas: [{ e, x }], metas, fichas, mira, trampas, ok }
  rotula('pt-signo', {
    slots: p => p.filas.map((_, i) => ({ x: 156, y: 24 + i * 46, w: 64, h: 36 })), alto: p => 24 + (p.filas.length - 1) * 46 + 22,
    fondo: (K, p, f) => p.filas.map((r, i) => K.t(66, 30 + i * 46, r.e, 'B') + K.t(112, 30 + i * 46, '=', 'b') + K.f(f, K.t(196, 30 + i * 46, r.x, 's to', 'start'))).join(''),
  });

  // La escalera de potencias: cada escalón hacia abajo divide entre la base.  params { b, hi, lo, meta, pide }   v { k }
  const val = (b, k) => (k >= 0 ? `${b ** k}` : `1/${b ** -k}`);
  figura('pt-escalera', {
    ini: p => ({ k: p.hi }), alto: () => 186, ms: 1700, pie: 'Arrastra el ascensor por la escalera.',
    manijas: p => { const w = 300 / (p.hi - p.lo + 1), Y = i => 30 + i * 15; return [{ k: 'k', min: p.lo, max: p.hi, paso: 1, en: v => [20 + (p.hi - v.k + 0.5) * w, Y(p.hi - v.k) + 36], de: x => p.hi - ((x - 20) / w - 0.5) }]; },
    ok: (v, p) => v.k === p.meta, sol: p => ({ k: p.meta }),
    texto: p => `$${p.b}^{${p.meta}} = ${p.meta >= 0 ? p.b ** p.meta : `\\tfrac{1}{${p.b ** -p.meta}}`}$`,
    dib(v, K, p, f) {
      const n = p.hi - p.lo + 1, w = 300 / n, Y = i => 30 + i * 15, k = R(v.k);
      let h = K.t(320, 14, `↓ ÷ ${p.b} en cada escalón`, 's tm', 'end');
      for (const i of rango(n)) {
        const e = p.hi - i, x = 20 + i * w, mio = e === k;
        h += K.r(x, Y(i), w - 1, 180 - Y(i), mio ? 'fn gr' : 'fc', 3) + K.t(x + w / 2, Y(i) + 13, `${p.b}${sup(e)}`, 's');
        const ver = e >= 1 || f > 0;
        h += ver ? K.f(e >= 1 ? 1 : f, K.t(x + w / 2, Y(i) - 5, val(p.b, e), e === p.meta && f > 0 ? 's to' : 's')) : K.t(x + w / 2, Y(i) - 5, '?', 's tm');
      }
      return h + K.f(f, K.t(80, 160, `${p.b}${sup(k)} = ${val(p.b, k)}`, k === p.meta ? 'b to' : 'b tf'));
    },
    lee: (v, p) => `$${p.b}^{${R(v.k)}} = ${R(v.k) >= 0 ? p.b ** R(v.k) : `\\tfrac{1}{${p.b ** -R(v.k)}}`}$`,
    aviso: (v, p) => (v.k > 0 ? `Ese escalón vale ${p.b ** v.k}, y lo pedido es ${p.pide}: hay que bajar más.` : v.k === 0 ? `Ese escalón vale 1: sigue bajando, cada escalón divide entre ${p.b}.` : v.k > p.meta ? `Ese escalón vale 1/${p.b ** -v.k}: todavía hay que dividir más.` : `Ese escalón vale 1/${p.b ** -v.k}: bajaste de más.`),
    bien: (v, p) => `Bajando de ÷ ${p.b} en ÷ ${p.b}: ${p.b}${sup(v.k)} = ${p.pide}.`,
  });

  // El exponente negativo como pedazo: b⁻ᵉ de la cinta es uno de bᵉ pedazos iguales.  params { b, e, max, cosa }   v { d }
  figura('pt-recorte', {
    ini: () => ({ d: 1 }), manijas: p => [{ k: 'd', min: 1, max: p.max, paso: 1, et: 'pedazos iguales' }],
    ok: (v, p) => v.d === p.b ** p.e, sol: p => ({ d: p.b ** p.e }),
    texto: p => `$${p.b}^{-${p.e}} = \\tfrac{1}{${p.b}^{${p.e}}} = \\tfrac{1}{${p.b ** p.e}}$`, alto: () => 168, ms: 1400, pie: 'Mueve en cuántos pedazos se corta.',
    dib(v, K, p, f) {
      const d = R(v.d), u = 300 / d;
      let h = K.t(20, 22, `${p.cosa} de 1 m`, 's tm', 'start') + K.r(20, 32, 300, 36, 'fc', 4) + K.r(20, 32, u, 36, 'fa', 3);
      for (let i = 1; i < d; i++) h += K.l(20 + i * u, 28, 20 + i * u, 72, 'lm');
      h += K.t(20 + u / 2, 88, 'un pedazo', 's ta');
      return h + K.f(f, K.t(320, 22, `pedazo: 1/${d} m`, d === p.b ** p.e ? 's to' : 's tf', 'end') + K.t(170, 112, `${p.b}⁻${sup(p.e).replace('⁻', '')} = 1/${p.b}${sup(p.e)} = 1/${p.b ** p.e}`, 'b to'));
    },
    lee: v => `$\\tfrac{1}{${R(v.d)}}\\text{ m}$`,
    aviso: (v, p) => (v.d === p.b * p.e ? `Multiplicaste ${p.b} · ${p.e}: el exponente negativo pide 1 entre ${p.b}${sup(p.e)}.` : v.d === 1 ? 'Sin cortar, el pedazo es la cinta entera: hay que partirla.' : v.d < p.b ** p.e ? 'Los pedazos quedaron grandes: el exponente negativo pide un pedazo más pequeño.' : 'Los pedazos quedaron demasiado pequeños: revisa cuánto vale la potencia de abajo.'),
    bien: (v, p) => `${p.b}⁻${sup(p.e).replace('⁻', '')} es 1 entre ${p.b}${sup(p.e)} = ${v.d}: un pedazo de ${v.d}.`,
  });

  // Tocar las potencias que valen lo pedido.  params { meta, fichas: [{ t, v }] }
  const sit3 = (n, y0) => rango(n).map(i => ({ x: 62 + (i % 3) * 108, y: y0 + Math.floor(i / 3) * 54, w: 98, h: 44 }));
  marca('pt-valen-igual', {
    sitios: p => sit3(p.fichas.length, 62), cara: (K, p, i) => K.t(62 + (i % 3) * 108, 69 + Math.floor(i / 3) * 54, p.fichas[i].t, 'b'),
    fondo: (K, p) => K.t(170, 22, `¿cuáles valen ${sg(p.meta)}?`, 'b ta'), alto: p => 36 + Math.ceil(p.fichas.length / 3) * 54,
    sol: p => rango(p.fichas.length).filter(i => p.fichas[i].v === p.meta),
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.fichas[k].v !== p.meta); return i >= 0 ? `${p.fichas[i].t} vale ${sg(p.fichas[i].v)}, no ${sg(p.meta)}.` : 'Falta alguna: desarma cada potencia en su multiplicación y mira el signo.'; },
    bien: p => `Todas las marcadas dan ${sg(p.meta)} al multiplicar.`, texto: p => p.fichas.filter(c => c.v === p.meta).map(c => c.t).join(', '), pie: 'Toca todas las que cumplen.',
  });

  // En movimiento: el árbol que se ramifica; cuántas frutas para una por punta.  params { tiros: [{ q, k, n, c }] }
  tiros('pt-arbol-tiro', {
    perilla: () => ({ et: 'Frutas', min: 0, max: 40, lee: v => `${v} ${v === 1 ? 'fruta' : 'frutas'}` }), meta: t => t.k ** t.n, alto: 176, ms: 1800,
    dib(t, v, K, p, f) {
      const n = t.n, k = t.k, Y = L => 150 - L * (118 / n), X = (L, i) => 20 + (i + 0.5) * 300 / k ** L, puntas = k ** n, m = v || 0;
      const hasta = f > 0 ? f * n : 1;
      let h = K.l(14, 152, 326, 152, 'lm');
      for (let L = 1; L <= n; L++) {
        const q = Math.max(0, Math.min(1, hasta - (L - 1)));
        if (!q) break;
        for (const i of rango(k ** L)) {
          const a = [X(L - 1, Math.floor(i / k)), Y(L - 1)], b = [X(L, i), Y(L)];
          h += K.l(a[0], a[1], a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, 'lg gr');
        }
      }
      if (!f) return h + K.t(170, 172, `cada rama se abre en ${k} · ${n} niveles`, 's tm');
      let fr = '';
      const lleno = f >= 1 ? (m === puntas ? 'fo' : 'ff') : 'fa';
      for (const i of rango(Math.min(m, puntas))) fr += K.c(X(n, i), Y(n) - 5, 3.6, lleno);
      const extra = m - puntas, paso = extra > 0 ? Math.min(10, 300 / extra) : 0;
      for (const i of rango(extra)) fr += K.c(20 + (i + 0.5) * paso, 162, 3.6, 'ff');
      return h + K.f(f * 2 - 1, fr) + K.f(f >= 1 ? 1 : 0, K.t(320, 20, `${m} frutas, ${puntas} puntas`, 's', 'end'));
    },
    falla: (t, v) => (v < t.k ** t.n ? `Quedaron puntas sin fruta: cada nivel multiplica las puntas por ${t.k}.` : 'Sobraron frutas: hay menos puntas de las que pusiste.'),
    cuenta: t => t.c, pie: 'Estira hasta el número de frutas y suelta.',
  });

  // ============================================================================== 2 · leyes de los exponentes
  // El tren de factores: x^a · x^k = x^m.  params { b, a, m, max }   v { k }
  figura('pt-tren', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'exponente del segundo vagón' }],
    ok: (v, p) => v.k === p.m - p.a, sol: p => ({ k: p.m - p.a }),
    texto: p => `$${p.b}^{${p.a}} \\cdot ${p.b}^{${p.m - p.a}} = ${p.b}^{${p.a} + ${p.m - p.a}} = ${p.b}^{${p.m}}$`, alto: () => 196, ms: 1600, pie: 'Mueve el exponente del segundo tren.',
    dib(v, K, p, f) {
      const k = R(v.k), T = Math.max(p.m, p.a + k), u = Math.min(24, 300 / Math.max(T, 1)), x0 = 20;
      let h = K.t(170, 18, `meta: ${p.b}${sup(p.m)}`, 'b ta');
      for (const i of rango(p.a)) h += K.r(x0 + i * u + 1, 40, u - 2, 28, 'fa', 4) + K.t(x0 + (i + 0.5) * u, 59, p.b, 's');
      const x1 = x0 + p.a * u;
      if (f < 0.5) h += K.f(1 - f * 2, K.r(x1 + 6, 40, 56, 28, 'fg', 4) + K.t(x1 + 34, 59, `${p.b}${sup(k)}`, 's'));
      for (const i of rango(k)) h += K.f(f * 2 - 1, K.r(x1 + i * u + 1, 40, u - 2, 28, 'fg', 4) + K.t(x1 + (i + 0.5) * u, 59, p.b, 's'));
      h += K.l(x0, 74, x0 + T * u, 74, 'lm');
      return h + K.f(f * 2 - 1, K.t(170, 100, `${p.a} + ${k} = ${p.a + k} vagones`, p.a + k === p.m ? 'b to' : 'b tf'));
    },
    lee: (v, p) => `$${p.b}^{${p.a}} \\cdot ${p.b}^{${R(v.k)}} = ${p.b}^{${p.a + R(v.k)}}$`,
    aviso: (v, p) => (v.k === p.m ? `Ese es el total: el primer tren ya trae ${p.a} vagones.` : v.k * p.a === p.m ? 'Al multiplicar potencias de igual base los exponentes se suman, no se multiplican.' : v.k < p.m - p.a ? `Faltan vagones: ${p.a} + ${v.k} no llega a ${p.m}.` : `Sobran vagones: ${p.a} + ${v.k} pasa de ${p.m}.`),
    bien: (v, p) => `${p.a} factores y ${v.k} factores juntos son ${p.m}: los exponentes se suman.`,
  });

  // Cociente de igual base: cancelar factores.  params { filas: [{ b, a, c }], metas: [exponentes], fichas, mira, trampas, ok }
  rotula('pt-cociente', {
    slots: p => p.filas.map((_, i) => ({ x: 296, y: 28 + i * 62, w: 54, h: 36 })), alto: p => 28 + (p.filas.length - 1) * 62 + 30,
    fondo: (K, p, f) => p.filas.map((r, i) => {
      const y = 12 + i * 62, u = 19, x0 = 24;
      let h = K.l(x0 - 4, y + 22, x0 + Math.max(r.a, r.c) * u, y + 22, 'gr');
      for (const j of rango(r.a)) h += K.r(x0 + j * u, y, u - 3, 18, 'fa', 3) + K.t(x0 + j * u + (u - 3) / 2, y + 13, r.b, 's');
      for (const j of rango(r.c)) h += K.r(x0 + j * u, y + 26, u - 3, 18, 'fg', 3) + K.t(x0 + j * u + (u - 3) / 2, y + 39, r.b, 's');
      let x = '';
      for (const j of rango(Math.min(r.a, r.c))) x += K.l(x0 + j * u - 1, y + 44, x0 + j * u + u - 2, y - 1, 'lf gr');
      return h + K.f(f, x) + K.t(266, y + 22, `= ${r.b}`, 'b', 'end');
    }).join(''),
  });

  // Potencia de potencia: c paquetes de b^a.  params { b, a, c, max }   v { k }
  figura('pt-paquetes', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'exponente del total' }],
    ok: (v, p) => v.k === p.a * p.c, sol: p => ({ k: p.a * p.c }),
    texto: p => `$(${p.b}^{${p.a}})^{${p.c}} = ${p.b}^{${p.a} \\cdot ${p.c}} = ${p.b}^{${p.a * p.c}}$`, alto: () => 200, ms: 1700, pie: 'Mueve el exponente del total.',
    dib(v, K, p, f) {
      const k = R(v.k), bw = Math.min(70, 300 / p.c - 6), x = i => 170 + (i - (p.c - 1) / 2) * (bw + 6) - bw / 2;
      let h = K.t(170, 18, `(${p.b}${sup(p.a)})${sup(p.c)} = ${p.b}${sup(k)}`, 'b ta');
      for (const i of rango(p.c)) {
        h += K.r(x(i), 34, bw, 60, 'fn gr', 6) + K.f(1 - f * 2, K.t(x(i) + bw / 2, 70, `${p.b}${sup(p.a)}`, 'b'));
        const cu = Math.min(16, (bw - 6) / Math.min(p.a, 3));
        for (const j of rango(p.a)) h += K.f(f * 2 - 0.6, ficha(K, x(i) + 3 + cu * (j % 3 + 0.5) + (bw - 6 - cu * Math.min(p.a, 3)) / 2, 48 + Math.floor(j / 3) * 20, p.b, 'fa', Math.min(8, cu / 2 - 0.5)));
      }
      return h + K.f(f * 2 - 1, K.t(170, 122, `${p.c} paquetes de ${p.a} factores: ${p.a * p.c}`, k === p.a * p.c ? 'b to' : 'b tf'));
    },
    lee: (v, p) => `$${p.b}^{${R(v.k)}}$`,
    aviso: (v, p) => (v.k === p.a + p.c ? `Sumaste ${p.a} + ${p.c}: son ${p.c} paquetes de ${p.a} factores cada uno.` : v.k < p.a * p.c ? 'Te faltan factores: abre cada paquete y cuenta todos los de adentro.' : 'Contaste de más: cada paquete trae exactamente los factores de su exponente.'),
    bien: (v, p) => `${p.c} paquetes de ${p.a} factores: ${p.a} · ${p.c} = ${v.k}.`,
  });

  // Potencia de un producto y de un cociente.  params { a, e, b: [n, d], f, metas: [a^e, e, fracción], fichas, mira, trampas, ok }
  rotula('pt-reparte-exp', {
    slots: () => [{ x: 160, y: 34, w: 56, h: 38 }, { x: 240, y: 20, w: 40, h: 30 }, { x: 176, y: 110, w: 72, h: 38 }], alto: () => 160,
    fondo: (K, p, f) => {
      let h = K.t(72, 41, `(${p.a}x)${sup(p.e)} =`, 'B') + K.t(204, 41, 'x', 'B');
      h += K.t(72, 117, `(${p.b.join('/')})${sup(p.f)} =`, 'B');
      return h + K.f(f, K.t(170, 76, `${rango(p.e).map(() => p.a).join('·')} · ${rango(p.e).map(() => 'x').join('·')}`, 's to') + K.t(170, 152, `${rango(p.f).map(() => p.b[0]).join('·')} / ${rango(p.f).map(() => p.b[1]).join('·')}`, 's to'));
    },
  });

  // La balanza: B^a · b^k = b^m con B = b^2.  params { b, a, m, max }   v { k }
  figura('pt-balanza', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'exponente que falta' }],
    ok: (v, p) => v.k === p.m - 2 * p.a, sol: p => ({ k: p.m - 2 * p.a }),
    texto: p => `$${p.b * p.b}^{${p.a}} = ${p.b}^{${2 * p.a}}$ y $${2 * p.a} + ${p.m - 2 * p.a} = ${p.m}$`, alto: () => 206, ms: 1700, pie: 'Mueve el exponente que falta.',
    dib(v, K, p, f) {
      const k = R(v.k), izq = 2 * p.a + k, d = Math.sign(izq - p.m) * Math.min(12, Math.abs(izq - p.m) * 3) * f, B = p.b * p.b;
      const L = [170 - 100, 62 + d], Rr = [170 + 100, 62 - d];
      let h = K.p([[160, 150], [180, 150], [170, 62]], 'fc') + K.l(L[0], L[1], Rr[0], Rr[1], 'gr');
      const plato = (P, t, n) => {
        let s = K.l(P[0] - 40, P[1] + 40, P[0], P[1], 'lm') + K.l(P[0] + 40, P[1] + 40, P[0], P[1], 'lm') + K.r(P[0] - 48, P[1] + 40, 96, 8, 'fc', 3) + K.t(P[0], P[1] + 66, t, 'b');
        for (const i of rango(n)) s += K.f(f * 2 - 1, K.c(P[0] - 42 + (i % 8) * 12, P[1] + 30 - Math.floor(i / 8) * 10, 4.5, 'fa'));
        return s;
      };
      h += plato(L, `${B}${sup(p.a)} · ${p.b}${sup(k)}`, izq) + plato(Rr, `${p.b}${sup(p.m)}`, p.m);
      return h + K.f(f * 2 - 1, K.t(170, 160, `${B}${sup(p.a)} = ${p.b}${sup(2 * p.a)} y ${2 * p.a} + ${k} = ${izq} factores ${p.b}`, izq === p.m ? 's to' : 's tf'));
    },
    lee: (v, p) => `$${p.b}^{${2 * p.a} + ${R(v.k)}}$`,
    aviso: (v, p) => (v.k === p.m - p.a ? `${p.b * p.b} no es ${p.b}: ${p.b * p.b}${sup(p.a)} trae ${2 * p.a} factores ${p.b}.` : v.k === p.m ? `Falta contar el ${p.b * p.b}${sup(p.a)}: también pesa en el plato.` : v.k < p.m - 2 * p.a ? 'El plato de la izquierda quedó liviano: le faltan factores.' : 'El plato de la izquierda quedó pesado: le sobran factores.'),
    bien: (v, p) => `${p.b * p.b}${sup(p.a)} = ${p.b}${sup(2 * p.a)}; con ${p.b}${sup(v.k)} la balanza queda pareja.`,
  });

  // Simplificar por escalones.  params { ini, et: [rótulos], metas, fichas, mira, trampas, ok, fin }
  rotula('pt-escalones-ley', {
    slots: () => [0, 1, 2].map(i => ({ x: 70 + i * 100, y: 64 + i * 38, w: 70, h: 36 })), alto: () => 162,
    fondo: (K, p, f) => K.t(170, 20, p.ini, 'b ta') + p.et.map((t, i) => K.t(70 + i * 100, 38 + i * 38, t, 's tm')).join('') +
      [0, 1].map(i => K.ar(108 + i * 100, 64 + i * 38, 132 + i * 100, 64 + (i + 1) * 38 - 8, 'lm')).join('') + K.f(f, K.t(96, 154, p.fin, 's to')),
  });

  // (a + b)² como área: cuántas baldosas hay en los dos rectángulos.  params { a, b, max }   v { k }
  figura('pt-binomio-area', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'baldosas de los dos rectángulos' }],
    ok: (v, p) => v.k === 2 * p.a * p.b, sol: p => ({ k: 2 * p.a * p.b }),
    texto: p => `$(${p.a} + ${p.b})^2 = ${p.a * p.a} + ${2 * p.a * p.b} + ${p.b * p.b} = ${(p.a + p.b) ** 2}$`, alto: () => 214, ms: 1700, pie: 'Mueve cuántas baldosas tienen los rectángulos.',
    dib(v, K, p, f) {
      const k = R(v.k), n = p.a + p.b, S = 150, u = S / n, x0 = 24, y0 = 12, A = p.a * u;
      let h = K.r(x0, y0, A, A, 'fa', 2) + K.r(x0 + A, y0 + A, S - A, S - A, 'fg', 2) + K.r(x0 + A, y0, S - A, A, 'fc', 2) + K.r(x0, y0 + A, A, S - A, 'fc', 2);
      h += K.t(x0 + A / 2, y0 + A / 2 + 5, `${p.a}² = ${p.a * p.a}`, 's') + K.t(x0 + A + (S - A) / 2, y0 + A + (S - A) / 2 + 5, `${p.b * p.b}`, 's');
      let g = '';
      for (let i = 1; i < n; i++) g += K.l(x0 + i * u, y0, x0 + i * u, y0 + S, 'lr') + K.l(x0, y0 + i * u, x0 + S, y0 + i * u, 'lr');
      h += K.f(f, g + K.t(x0 + A + (S - A) / 2, y0 + A / 2 + 5, `${p.a * p.b}`, 's to') + K.t(x0 + A / 2, y0 + A + (S - A) / 2 + 5, `${p.a * p.b}`, 's to'));
      h += K.t(260, 40, `(${p.a} + ${p.b})²`, 'b') + K.t(260, 64, `= ${n}² = ${n * n}`, 'b');
      return h + K.f(f, K.t(260, 110, `${p.a * p.a} + ${k} + ${p.b * p.b}`, 's') + K.t(260, 132, `= ${p.a * p.a + k + p.b * p.b}`, p.a * p.a + k + p.b * p.b === n * n ? 'b to' : 'b tf'));
    },
    lee: (v, p) => `$${p.a * p.a} + ${R(v.k)} + ${p.b * p.b}$`,
    aviso: (v, p) => (v.k === 0 ? `Los dos rectángulos también son parte del cuadrado: (${p.a} + ${p.b})² no es ${p.a}² + ${p.b}².` : v.k === p.a * p.b ? 'Contaste un solo rectángulo: hay dos iguales.' : v.k < 2 * p.a * p.b ? `Faltan baldosas: las piezas no completan las ${(p.a + p.b) ** 2} del cuadrado.` : `Sobran baldosas: las piezas pasan de las ${(p.a + p.b) ** 2} del cuadrado.`),
    bien: (v, p) => `Cada rectángulo tiene ${p.a} · ${p.b} = ${p.a * p.b}; los dos, ${v.k}.`,
  });

  // En movimiento: la torre del exponente frente a la torre que arma la ley.  params { tiros: [{ q, g: [grupos], quita, c }] }
  const leyM = t => t.g.reduce((a, b) => a + b, 0) - (t.quita || 0);
  tiros('pt-tiro-leyes', {
    perilla: () => ({ et: 'Exponente', min: 0, max: 16, lee: v => `exponente ${v}` }), meta: leyM, alto: 172, ms: 1700,
    dib(t, v, K, p, f) {
      const u = 8, base = 156, m = (v || 0) * f;
      let h = K.l(20, base, 320, base, 'lm') + K.t(100, 16, 'tu torre', 's tm') + K.t(240, 16, 'lo que arma la ley', 's tm');
      for (const i of rango(Math.ceil(m))) h += K.f(Math.min(1, m - i), K.r(76, base - (i + 1) * u, 48, u - 1.5, f >= 1 ? (v === leyM(t) ? 'fo' : 'ff') : 'fa', 2));
      let n = 0;
      t.g.forEach((g, j) => { for (const _ of rango(g)) { const tach = n >= t.g.reduce((a, b) => a + b, 0) - (t.quita || 0); h += K.f(f * 1.5 - n * 0.03, K.r(216, base - (n + 1) * u, 48, u - 1.5, tach ? 'fc' : j % 2 ? 'fg' : 'fa', 2) + (tach ? K.l(212, base - (n + 0.5) * u, 268, base - (n + 0.5) * u, 'lf') : '')); n++; } });
      return h + K.f(f >= 1 ? 1 : 0, K.t(100, 34, `${v}`, 'b'));
    },
    falla: (t, v) => (v > leyM(t) ? 'Tu torre quedó más alta que la que arma la ley.' : 'Tu torre quedó más baja que la que arma la ley.'),
    cuenta: t => t.c, pie: 'Estira hasta el exponente y suelta.',
  });

  // ============================================================================== 3 · raíces y exponentes racionales
  // El lote cuadrado: el lado es la raíz del área.  params { area, max, u }   v { s }
  figura('pt-lote', {
    ini: () => ({ s: 1 }), manijas: p => [{ k: 's', min: 1, max: p.max, paso: 1, et: `lado del lote (${p.u})` }],
    ok: (v, p) => v.s * v.s === p.area, sol: p => ({ s: R(Math.sqrt(p.area)) }),
    texto: p => `$\\sqrt{${p.area}} = ${R(Math.sqrt(p.area))}$ porque $${R(Math.sqrt(p.area))}^2 = ${p.area}$`, alto: () => 200, ms: 1500, pie: 'Mueve el lado del lote.',
    dib(v, K, p, f) {
      const s = R(v.s), u = 130 / p.max, L = s * u, x0 = 24, y0 = 14;
      let h = K.r(x0, y0, L, L, 'fg', 2) + K.r(x0, y0, L, L, 'fn d', 2);
      for (let i = 0; i <= s; i++) h += K.c(x0 + i * u, y0 + L, 2.2, 'fk');
      h += K.t(x0 + L / 2, y0 + L + 16, `${s} ${p.u}`, 's');
      h += K.p([[x0 + 8, y0 + 22], [x0 + 18, y0 + 12], [x0 + 28, y0 + 22]], 'ff') + K.r(x0 + 10, y0 + 22, 16, 12, 'fc', 1);
      let g = '';
      for (let i = 1; i < s; i++) g += K.l(x0 + i * u, y0, x0 + i * u, y0 + L, 'lr') + K.l(x0, y0 + i * u, x0 + L, y0 + i * u, 'lr');
      h += K.f(f, g) + K.t(258, 40, 'área pedida', 's tm') + K.t(258, 62, `${p.area} ${p.u}²`, 'b ta');
      return h + K.f(f, K.t(258, 104, `${s} · ${s} = ${s * s}`, s * s === p.area ? 'b to' : 'b tf'));
    },
    lee: (v, p) => `$${R(v.s)}^2 = ${R(v.s) ** 2}$`,
    aviso: (v, p) => (v.s * 2 === p.area ? 'Dividiste el área entre 2: el lado es el número que multiplicado por sí mismo da el área.' : v.s * v.s < p.area ? `${v.s} · ${v.s} = ${v.s * v.s}: el lote quedaría pequeño.` : `${v.s} · ${v.s} = ${v.s * v.s}: el lote quedaría grande.`),
    bien: (v, p) => `${v.s} · ${v.s} = ${p.area}: el lado mide ${v.s} ${p.u}.`,
  });

  // El cubo de cubitos: la arista es la raíz cúbica.  params { n, max }   v { a }
  figura('pt-cubo-raiz', {
    ini: () => ({ a: 1 }), manijas: p => [{ k: 'a', min: 1, max: p.max, paso: 1, et: 'cubitos por arista' }],
    ok: (v, p) => v.a ** 3 === p.n, sol: p => ({ a: R(Math.cbrt(p.n)) }),
    texto: p => `$\\sqrt[3]{${p.n}} = ${R(Math.cbrt(p.n))}$ porque $${R(Math.cbrt(p.n))}^3 = ${p.n}$`, alto: () => 202, ms: 1700, pie: 'Mueve la arista.',
    dib(v, K, p, f) {
      const a = R(v.a), u = Math.min(16, 118 / (1.8 * a)), o = [170, 150];
      let h = K.t(300, 30, 'hay', 's tm', 'end') + K.t(300, 52, `${p.n}`, 'b ta', 'end');
      h += f > 0 ? K.caja(o, u, a, a, Math.max(1, a * f), 'fa', true) : K.caja(o, u, a, 1, 1, 'fa', true);
      return h + K.f(f, K.t(60, 52, `${a}·${a}·${a}`, 's', 'middle') + K.t(60, 74, `= ${a ** 3}`, a ** 3 === p.n ? 'b to' : 'b tf'));
    },
    lee: v => `$${R(v.a)}^3 = ${R(v.a) ** 3}$`,
    aviso: (v, p) => (v.a * 3 === p.n ? 'Dividiste entre 3: la raíz cúbica pide tres factores iguales, no tres sumandos.' : v.a ** 3 < p.n ? `${v.a}³ = ${v.a ** 3}: faltan cubitos para el cubo.` : `${v.a}³ = ${v.a ** 3}: no alcanzan los cubitos.`),
    bien: (v, p) => `${v.a} · ${v.a} · ${v.a} = ${p.n}: la arista tiene ${v.a}.`,
  });

  // Deshacer la potencia: raíces de distinto índice.  params { filas: [{ e, x }], metas, fichas, mira, trampas, ok }
  rotula('pt-deshace', {
    slots: p => p.filas.map((_, i) => ({ x: 156, y: 26 + i * 52, w: 60, h: 38 })), alto: p => 26 + (p.filas.length - 1) * 52 + 24,
    fondo: (K, p, f) => p.filas.map((r, i) => K.t(66, 33 + i * 52, r.e, 'B') + K.t(114, 33 + i * 52, '=', 'b') + K.f(f, K.t(198, 33 + i * 52, r.x, 's to', 'start'))).join(''),
  });

  // Acotar una raíz que no es exacta: entre qué enteros cae.  params { n, hi }   v { k } (tramo de k a k + 1)
  figura('pt-acota', {
    ini: () => ({ k: 0 }), alto: () => 156, ms: 1500, pie: 'Arrastra el tramo por la recta.',
    manijas: p => [{ k: 'k', min: 0, max: p.hi - 1, paso: 1, en: v => [30 + (v.k + 0.5) * 280 / p.hi, 70], de: x => (x - 30) / (280 / p.hi) - 0.5 }],
    ok: (v, p) => v.k === Math.floor(Math.sqrt(p.n)), sol: p => ({ k: Math.floor(Math.sqrt(p.n)) }),
    texto: p => { const k = Math.floor(Math.sqrt(p.n)); return `$${k}^2 = ${k * k} < ${p.n} < ${(k + 1) ** 2} = ${k + 1}^2$: $\\sqrt{${p.n}}$ está entre ${k} y ${k + 1}`; },
    dib(v, K, p, f) {
      const u = 280 / p.hi, X = x => 30 + x * u, k = R(v.k), bien = k * k < p.n && p.n < (k + 1) ** 2;
      let h = K.t(170, 20, `¿entre qué enteros está √${p.n}?`, 'b ta') + K.r(X(k), 56, u, 28, 'fn gr', 6) + K.l(22, 70, 318, 70, 'gr');
      for (let i = 0; i <= p.hi; i++) h += K.l(X(i), 62, X(i), 78, '') + K.t(X(i), 100, i, 's');
      let g = '';
      for (let i = 0; i <= p.hi; i++) g += K.t(X(i), 48, i * i, 's tm');
      g += K.t(X(k), 124, `${k}² = ${k * k}`, 's', 'end') + K.t(X(k + 1), 124, `${k + 1}² = ${(k + 1) ** 2}`, 's', 'start') + K.t(170, 146, bien ? `${k * k} < ${p.n} < ${(k + 1) ** 2}` : `${p.n} no queda en este tramo`, bien ? 's to' : 's tf');
      return h + K.f(f, g);
    },
    lee: v => `$\\text{entre } ${R(v.k)} \\text{ y } ${R(v.k) + 1}$`,
    aviso: (v, p) => (v.k * v.k > p.n ? `Ese tramo empieza en ${v.k} y ${v.k}² = ${v.k * v.k} ya pasa de ${p.n}.` : `En ese tramo todo queda corto: ${v.k + 1}² = ${(v.k + 1) ** 2} todavía no llega a ${p.n}.`),
    bien: (v, p) => `${v.k}² = ${v.k * v.k} y ${v.k + 1}² = ${(v.k + 1) ** 2}: √${p.n} está entre ${v.k} y ${v.k + 1}.`,
  });

  // Raíces de números negativos: índice par o impar.  params { filas: [{ e, x }], metas, fichas, mira, trampas, ok }
  rotula('pt-raiz-signo', {
    slots: p => p.filas.map((_, i) => ({ x: 212, y: 24 + i * 62, w: 100, h: 36 })), alto: p => 24 + (p.filas.length - 1) * 62 + 44,
    fondo: (K, p, f) => p.filas.map((r, i) => K.t(72, 30 + i * 62, r.e, 'B') + K.t(140, 30 + i * 62, '=', 'b') + K.f(f, K.t(170, 58 + i * 62, r.x, 's to'))).join(''),
  });

  // Exponente fraccionario: primero la raíz, después la potencia.  params { filas: [{ b, m, n }], metas, fichas, mira, trampas, ok }
  rotula('pt-fraccion-exp', {
    slots: p => p.filas.flatMap((_, i) => [{ x: 168, y: 40 + i * 78, w: 56, h: 38 }, { x: 288, y: 40 + i * 78, w: 56, h: 38 }]), alto: p => 40 + (p.filas.length - 1) * 78 + 44,
    fondo: (K, p, f) => p.filas.map((r, i) => {
      const y = 40 + i * 78, raiz = ['', '', 'cuadrada', 'cúbica', 'cuarta', 'quinta'][r.n];
      return K.t(36, y + 6, r.b, 'B') + K.t(64, y - 10, `${r.m}/${r.n}`, 's ta') + K.ar(84, y, 136, y, 'lm') + K.ar(200, y, 256, y, 'lm') +
        K.t(110, y + 34, `raíz ${raiz}`, 's tm') + K.t(228, y + 34, `a la ${r.m}`, 's tm') + K.f(f, K.t(326, y + 34, '✓', 's to', 'end'));
    }).join(''),
  });

  // Dos cuadrados de baldosas se juntan en uno: la raíz no se reparte en una suma.  params { a, b, max }   v { s }
  figura('pt-junta-cuadrados', {
    ini: () => ({ s: 1 }), manijas: p => [{ k: 's', min: 1, max: p.max, paso: 1, et: 'lado del cuadrado nuevo' }],
    ok: (v, p) => v.s * v.s === p.a * p.a + p.b * p.b, sol: p => ({ s: R(Math.hypot(p.a, p.b)) }),
    texto: p => `$\\sqrt{${p.a * p.a} + ${p.b * p.b}} = \\sqrt{${p.a * p.a + p.b * p.b}} = ${R(Math.hypot(p.a, p.b))}$`, alto: () => 204, ms: 1600, pie: 'Mueve el lado del cuadrado nuevo.',
    dib(v, K, p, f) {
      const s = R(v.s), u = Math.min(8, 136 / Math.max(p.max, p.a + p.b) * 1.0), T = p.a * p.a + p.b * p.b;
      const sq = (x, y, n, cls, rej) => { let h = K.r(x, y, n * u, n * u, cls, 2); if (rej) for (let i = 1; i < n; i++) h += K.l(x + i * u, y, x + i * u, y + n * u, 'lr') + K.l(x, y + i * u, x + n * u, y + i * u, 'lr'); return h; };
      let h = sq(16, 14, p.a, 'fa', true) + K.t(16 + p.a * u / 2, 14 + p.a * u + 14, `${p.a * p.a}`, 's ta');
      h += sq(16, 36 + p.a * u, p.b, 'fg', true) + K.t(16 + p.b * u + 6, 36 + p.a * u + p.b * u / 2, `${p.b * p.b}`, 's tg', 'start');
      h += sq(130, 14, s, 'fc', f > 0.5) + K.r(130, 14, s * u, s * u, 'fn d', 2);
      h += K.t(130 + s * u / 2, 14 + s * u + 14, `lado ${s}`, 's');
      return h + K.f(f, K.t(326, 40, `${p.a * p.a} + ${p.b * p.b} = ${T}`, 's', 'end') + K.t(326, 62, `${s}² = ${s * s}`, s * s === T ? 'b to' : 'b tf', 'end'));
    },
    lee: v => `$${R(v.s)}^2 = ${R(v.s) ** 2}$`,
    aviso: (v, p) => (v.s === p.a + p.b ? `Sumaste los lados: ${p.a + p.b}² = ${(p.a + p.b) ** 2}, no ${p.a * p.a + p.b * p.b}. La raíz no se reparte en una suma.` : v.s * v.s < p.a * p.a + p.b * p.b ? 'El cuadrado nuevo es pequeño: no caben todas las baldosas.' : 'El cuadrado nuevo es grande: no alcanzan las baldosas.'),
    bien: (v, p) => `${p.a * p.a} + ${p.b * p.b} = ${v.s * v.s} = ${v.s}²: el lado nuevo mide ${v.s}.`,
  });

  // En movimiento: el tapete o el cubo que se arma con el lado.  params { tiros: [{ q, n, i (2 o 3), c }] }
  const raizM = t => R(t.i === 3 ? Math.cbrt(t.n) : Math.sqrt(t.n));
  tiros('pt-tiro-raiz', {
    perilla: () => ({ et: 'Lado', min: 0, max: 20, lee: v => `lado ${v}` }), meta: raizM, alto: 172, ms: 1600,
    dib(t, v, K, p, f) {
      const m = (v || 0) * f;
      let h = K.t(320, 22, `${t.n} ${t.i === 3 ? 'cubitos' : 'cuadritos'}`, 'b ta', 'end');
      if (t.i === 3) {
        if (m >= 1) h += K.caja([150, 160], Math.min(12, 120 / (1.8 * Math.max(m, 1))), m, m, m, f >= 1 ? (v === raizM(t) ? 'fo' : 'ff') : 'fa', m <= 12);
      } else {
        const u = 6.5, L = m * u;
        h += K.r(30, 150 - L, L, L, f >= 1 ? (v === raizM(t) ? 'fo' : 'ff') : 'fa', 2);
        if (f >= 1) for (let i = 1; i < (v || 0); i++) h += K.l(30 + i * u, 150 - L, 30 + i * u, 150, 'lr') + K.l(30, 150 - L + i * u, 30 + L, 150 - L + i * u, 'lr');
      }
      return h + K.f(f >= 1 ? 1 : 0, K.t(320, 50, `${v}${t.i === 3 ? '³' : '²'} = ${(v || 0) ** t.i}`, 's', 'end'));
    },
    falla: (t, v) => (v ** t.i < t.n ? `Quedó pequeño: ${v}${t.i === 3 ? '³' : '²'} = ${v ** t.i}.` : `Quedó grande: ${v}${t.i === 3 ? '³' : '²'} = ${v ** t.i}.`),
    cuenta: t => t.c, pie: 'Estira hasta el lado y suelta.',
  });

  // ============================================================================== 4 · simplificar y racionalizar
  // Sacar parejas de la raíz: √n = k√(n/k²) con k lo más grande posible.  params { n, max }   v { k }
  const mayorK = n => { let k = 1; for (let j = 1; j * j <= n; j++) if (n % (j * j) === 0) k = j; return k; };
  figura('pt-saca-parejas', {
    ini: () => ({ k: 1 }), manijas: p => [{ k: 'k', min: 1, max: p.max, paso: 1, et: 'número que sale de la raíz' }],
    ok: (v, p) => v.k === mayorK(p.n), sol: p => ({ k: mayorK(p.n) }),
    texto: p => { const k = mayorK(p.n); return `$\\sqrt{${p.n}} = \\sqrt{${k * k} \\cdot ${p.n / (k * k)}} = ${k}\\sqrt{${p.n / (k * k)}}$`; }, alto: () => 196, ms: 1600, pie: 'Mueve el número que sale.',
    dib(v, K, p, f) {
      const k = R(v.k), fa = primos(p.n), exacto = p.n % (k * k) === 0;
      let h = radical(K, 120, 316, 30, 40) + K.t(60, 56, '√', 'B tm');
      fa.forEach((q, i) => { h += K.f(1 - f, ficha(K, 138 + i * (170 / fa.length), 52, q, 'fc')); });
      h += K.t(218, 92, `${p.n} = ${fa.join(' · ')}`, 's tm');
      if (!f) return h + ficha(K, 76, 52, k, 'fa', 14);
      if (!exacto) return h + K.f(f, ficha(K, 76, 52, k, 'ff', 14) + K.t(218, 56, '¿?', 'b tf') + K.t(170, 128, `${k}² = ${k * k} no cabe exacto en ${p.n}`, 's tf'));
      const dentro = primos(p.n / (k * k));
      dentro.forEach((q, i) => { h += K.f(f, ficha(K, 138 + i * 26, 52, q, 'fg')); });
      if (!dentro.length) h += K.f(f, K.t(150, 56, '1', 'b'));
      return h + K.f(f, ficha(K, 76, 52, k, k === mayorK(p.n) ? 'fo' : 'ff', 14) + K.t(170, 128, `√${p.n} = ${k}√${p.n / (k * k)}`, k === mayorK(p.n) ? 'b to' : 'b tf'));
    },
    lee: (v, p) => (p.n % (v.k * v.k) === 0 ? `$${R(v.k)}\\sqrt{${p.n / (v.k * v.k)}}$` : `$${R(v.k)}^2 = ${v.k * v.k}$`),
    aviso: (v, p) => (v.k === 1 ? 'Con 1 afuera no simplificaste nada: busca parejas de factores iguales.' : p.n % (v.k * v.k) ? `${v.k}² = ${v.k * v.k} no cabe exacto en ${p.n}: el ${v.k} no puede salir.` : `Sale ${v.k}, pero adentro todavía queda una pareja: se puede sacar más.`),
    bien: (v, p) => `De cada pareja sale un factor: √${p.n} = ${v.k}√${p.n / (v.k * v.k)}.`,
  });

  // Ladrillos de largo √r: cuántos hacen √n.  params { r, n, max }   v { k }
  figura('pt-ladrillos', {
    ini: () => ({ k: 1 }), manijas: p => [{ k: 'k', min: 1, max: p.max, paso: 1, et: `ladrillos de √${p.r}` }],
    ok: (v, p) => v.k * v.k * p.r === p.n, sol: p => ({ k: R(Math.sqrt(p.n / p.r)) }),
    texto: p => { const k = R(Math.sqrt(p.n / p.r)); return `$\\sqrt{${p.n}} = \\sqrt{${k * k} \\cdot ${p.r}} = ${k}\\sqrt{${p.r}}$`; }, alto: () => 170, ms: 1500, pie: 'Mueve cuántos ladrillos.',
    dib(v, K, p, f) {
      const k = R(v.k), sc = 296 / (p.max * Math.sqrt(p.r)), w = Math.sqrt(p.r) * sc;
      let h = K.t(20, 20, 'tus ladrillos', 's tm', 'start');
      for (const i of rango(k)) h += K.r(20 + i * w + 1, 28, w - 2, 26, i % 2 ? 'fa' : 'fg', 3) + (w > 24 ? K.t(20 + (i + 0.5) * w, 46, `√${p.r}`, 's') : '');
      h += K.t(20, 86, `la viga de √${p.n}`, 's tm', 'start');
      return h + K.f(f, K.r(20, 94, Math.sqrt(p.n) * sc, 22, 'fk', 3) + K.l(20 + Math.sqrt(p.n) * sc, 24, 20 + Math.sqrt(p.n) * sc, 122, 'la d') + K.t(170, 142, `${k}√${p.r} = √${k * k * p.r}`, k * k * p.r === p.n ? 'b to' : 'b tf'));
    },
    lee: (v, p) => `$${R(v.k)}\\sqrt{${p.r}} = \\sqrt{${v.k * v.k * p.r}}$`,
    aviso: (v, p) => (v.k * p.r === p.n ? `${v.k} ladrillos de √${p.r} no son √${p.n}: el número de afuera entra al cuadrado.` : v.k * v.k * p.r < p.n ? 'Los ladrillos se quedan cortos frente a la viga.' : 'Los ladrillos se pasan de la viga.'),
    bien: (v, p) => `${v.k}√${p.r} = √(${v.k * v.k} · ${p.r}) = √${p.n}.`,
  });

  // Sumar radicales semejantes.  params { a, b, r, metas: [a', b', suma], fichas, mira, trampas, ok }
  rotula('pt-semejantes', {
    slots: () => [{ x: 70, y: 80, w: 72, h: 38 }, { x: 180, y: 80, w: 72, h: 38 }, { x: 290, y: 80, w: 72, h: 38 }], alto: () => 160,
    fondo(K, p, f) {
      let h = K.t(170, 28, `√${p.a} + √${p.b}`, 'B ta') + K.t(125, 86, '+', 'b') + K.t(235, 86, '=', 'b');
      const ka = parseInt(p.metas[0], 10) || 1, kb = parseInt(p.metas[1], 10) || 1, w = Math.min(36, 290 / (ka + kb));
      let g = '';
      for (const i of rango(ka + kb)) g += K.r(24 + i * w + 1, 124, w - 2, 20, i < ka ? 'fa' : 'fg', 3) + K.t(24 + (i + 0.5) * w, 138, `√${p.r}`, 's');
      return h + K.f(f, g);
    },
  });

  // Multiplicar y dividir radicales.  params { a, b, c, d, metas: [√ab, simplificado, cociente], fichas, mira, trampas, ok }
  rotula('pt-producto-raiz', {
    slots: () => [{ x: 162, y: 38, w: 64, h: 38 }, { x: 266, y: 38, w: 76, h: 38 }, { x: 162, y: 112, w: 64, h: 38 }], alto: () => 160,
    fondo: (K, p, f) => K.t(64, 44, `√${p.a} · √${p.b} =`, 'b') + K.t(212, 44, '=', 'b') + K.t(64, 118, `√${p.c} ÷ √${p.d} =`, 'b') +
      K.f(f, K.t(170, 80, `√(${p.a} · ${p.b}) = √${p.a * p.b}`, 's to') + K.t(256, 118, `√(${p.c} ÷ ${p.d}) = √${p.c / p.d}`, 's to')),
  });

  // Racionalizar: multiplicar arriba y abajo por la raíz de abajo.  params { a, r, metas: ['√r', '√r', resultado], fichas, mira, trampas, ok, fin }
  rotula('pt-racionaliza', {
    slots: () => [{ x: 164, y: 30, w: 60, h: 36 }, { x: 164, y: 90, w: 60, h: 36 }, { x: 284, y: 60, w: 76, h: 40 }], alto: () => 156,
    fondo: (K, p, f) => K.t(56, 52, p.a, 'B') + K.l(30, 60, 82, 60, 'gr') + K.t(56, 88, `√${p.r}`, 'B') + K.t(108, 66, '·', 'B') + K.l(130, 60, 198, 60, 'gr') + K.t(228, 66, '=', 'b') +
      K.f(f, K.t(170, 148, p.fin, 's to')),
  });

  // El conjugado: (√a − √b)(√a + √b) = a − b, como área.  params { a, b, max }   v { k }
  figura('pt-conjugado', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'número que queda abajo' }],
    ok: (v, p) => v.k === p.a - p.b, sol: p => ({ k: p.a - p.b }),
    texto: p => `$(\\sqrt{${p.a}} - \\sqrt{${p.b}})(\\sqrt{${p.a}} + \\sqrt{${p.b}}) = ${p.a} - ${p.b} = ${p.a - p.b}$`, alto: () => 196, ms: 1800, pie: 'Mueve el número que queda abajo.',
    dib(v, K, p, f) {
      const k = R(v.k), sc = 90 / Math.sqrt(p.a), A = Math.sqrt(p.a) * sc, B = Math.sqrt(p.b) * sc, x0 = 24, y0 = 18;
      let h = K.r(x0, y0, A, A, 'fa', 2) + K.r(x0 + A - B, y0 + A - B, B, B, 'fc', 2) + K.r(x0 + A - B, y0 + A - B, B, B, 'fn d', 2);
      h += K.t(x0 + A / 2, y0 - 4, `√${p.a}`, 's ta') + K.t(x0 + A - B / 2, y0 + A + 14, `√${p.b}`, 's tm');
      h += K.f(f, K.r(150, 40, A + B, A - B, 'fa', 2) + K.t(150 + (A + B) / 2, 34, `√${p.a} + √${p.b}`, 's'));
      h += K.f(f, K.t(150, 40 + A - B + 18, `√${p.a} − √${p.b}`, 's', 'start') + K.t(240, 116, `área: ${p.a} − ${p.b} = ${p.a - p.b}`, 's to'));
      return h + K.f(f, K.t(240, 140, `abajo queda ${k}`, k === p.a - p.b ? 'b to' : 'b tf'));
    },
    lee: v => `$${R(v.k)}$`,
    aviso: (v, p) => (v.k === p.a + p.b ? `Al multiplicar por el conjugado quedan los cuadrados restados: ${p.a} − ${p.b}, no ${p.a} + ${p.b}.` : v.k < p.a - p.b ? 'Quedó muy poco: cada raíz al cuadrado devuelve su número.' : 'Quedó de más: los términos con raíz se cancelan y solo se restan los cuadrados.'),
    bien: (v, p) => `Las raíces cruzadas se cancelan: ${p.a} − ${p.b} = ${v.k}, un número sin raíz.`,
  });

  // Medir √a + √b con la regla: no es √(a + b).  params { a, b }   v { m }
  const sumaR = p => Math.sqrt(p.a) + Math.sqrt(p.b);
  figura('pt-mide-suma', {
    ini: () => ({ m: 0 }), alto: () => 176, ms: 1700, pie: 'Arrastra la marca por la regla.',
    manijas: () => [{ k: 'm', min: 0, max: 5, paso: 0.1, en: v => [20 + v.m * 60, 104], de: x => (x - 20) / 60 }],
    ok: (v, p) => Math.abs(v.m - sumaR(p)) <= 0.1 + 1e-9, sol: p => ({ m: R(sumaR(p) * 10) / 10 }),
    texto: p => `$\\sqrt{${p.a}} + \\sqrt{${p.b}} \\approx ${Math.sqrt(p.a).toFixed(2)} + ${Math.sqrt(p.b).toFixed(2)} = ${sumaR(p).toFixed(2)}$`,
    dib(v, K, p, f) {
      const X = x => 20 + x * 60, A = Math.sqrt(p.a), B = Math.sqrt(p.b);
      const wa = 92 + (A * 60 - 92) * f, wb = 92 + (B * 60 - 92) * f;
      let h = K.r(20, 30, wa, 24, 'fa', 3) + K.t(20 + wa / 2, 47, `√${p.a}`, 's') + K.r(20 + wa, 30, wb, 24, 'fg', 3) + K.t(20 + wa + wb / 2, 47, `√${p.b}`, 's');
      h += K.l(20, 104, 320, 104, 'gr');
      for (let i = 0; i <= 50; i++) h += K.l(X(i / 10), 104, X(i / 10), i % 10 ? 109 : 114, i % 10 ? 'lm' : '') + (i % 10 ? '' : K.t(X(i / 10), 130, i / 10, 's'));
      h += K.l(X(v.m), 60, X(v.m), 104, 'la d');
      return h + K.f(f, K.r(20, 146, Math.sqrt(p.a + p.b) * 60, 14, 'fc', 3) + K.t(24 + Math.sqrt(p.a + p.b) * 60, 158, `√${p.a + p.b}, mucho menos`, 's tm', 'start') +
        K.t(320, 22, `${A.toFixed(2)} + ${B.toFixed(2)} = ${(A + B).toFixed(2)}`, Math.abs(v.m - A - B) <= 0.1 + 1e-9 ? 's to' : 's tf', 'end'));
    },
    lee: v => `$${v.m.toFixed(1)}$`,
    aviso: (v, p) => (Math.abs(v.m - Math.sqrt(p.a + p.b)) < 0.06 ? `Ese es √${p.a + p.b}: √${p.a} + √${p.b} no es √(${p.a} + ${p.b}).` : v.m < sumaR(p) ? `Te quedaste corto: acota cada raíz entre dos enteros y suma.` : `Te pasaste: acota cada raíz entre dos enteros y suma.`),
    bien: (v, p) => `√${p.a} ≈ ${Math.sqrt(p.a).toFixed(1)} y √${p.b} ≈ ${Math.sqrt(p.b).toFixed(1)}: juntos casi ${v.m.toFixed(1)}.`,
  });

  // En movimiento: los factores que salen de la raíz.  params { tiros: [{ q, n, c }] }
  tiros('pt-tiro-saca', {
    perilla: () => ({ et: 'Afuera', min: 0, max: 12, lee: v => `sale ${v}` }), meta: t => mayorK(t.n), alto: 150, ms: 1600,
    dib(t, v, K, p, f) {
      const m = v || 0, ex = m > 0 && t.n % (m * m) === 0;
      let h = radical(K, 160, 316, 40, 44) + K.t(238, 72, f >= 1 ? (ex ? `${t.n / (m * m)}` : '¿?') : `${t.n}`, 'B');
      if (m > 0) h += ficha(K, 238 + (70 - 238) * f, 62 - Math.sin(Math.PI * f) * 30, m, f >= 1 ? (m === mayorK(t.n) ? 'fo' : 'ff') : 'fa', 16);
      return h + K.f(f >= 1 ? 1 : 0, K.t(170, 132, ex ? `${m}² = ${m * m} y ${t.n} ÷ ${m * m} = ${t.n / (m * m)}` : `${m}² = ${m * m} no cabe exacto en ${t.n}`, ex && m === mayorK(t.n) ? 's to' : 's tf'));
    },
    falla: (t, v) => (v > 0 && t.n % (v * v) === 0 ? 'Salió un número, pero adentro todavía queda una pareja: se puede sacar más.' : `Ese número al cuadrado no cabe exacto en ${t.n}.`),
    cuenta: t => t.c, pie: 'Estira hasta el número que sale y suelta.',
  });
}
