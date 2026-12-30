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
    texto: p => `$${tx(p.n)}$ ${p.de} son $${tx(valor(p, col(p, p.a)))}$ ${p.a}`,
    dib(v, K, p, f) {
      const [e, d = ''] = String(p.n).split('.'), dig = e + d, uno = col(p, p.de) - e.length + 1, fin = uno + dig.length - 1;
      let h = '';
      for (let i = 0; i < 7; i++) {
        const x = 16 + i * 44, c = i >= uno && i <= fin ? dig[i - uno] : null, cero = c == null && ((i > fin && i <= v.c) || (i < uno && i >= v.c));
        h += K.t(x + 22, 28, p.us[i], i === col(p, p.a) && f >= 1 ? 'to' : 's') + K.r(x + 2, 38, 40, 44, c == null ? 'fc' : 'fa', 6);
        if (c != null) h += K.t(x + 22, 66, c, 'b'); else if (cero) h += K.t(x + 22, 66, '0', 'b tm');
      }
      const px = 16 + (v.c + 1) * 44;
      h += K.c(px, 76, 5, 'fF') + K.l(px, 82, px, 100, 'lm d') + K.t(8, 140, `escrito en ${p.de}: ${fmt(p.n)}`, 's tm', 'start');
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
  }, ['El agua se pasó de la raya: revisa la cuenta antes de probar.', 'El agua no llegó a la raya: revisa cuántos caben.'], 'Estira hasta tu cantidad y suelta: sale el agua.');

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
