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
