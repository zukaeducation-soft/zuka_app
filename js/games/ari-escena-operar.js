// Juegos del mundo ari-operar «Operaciones con Naturales» (spec 2026-12-01-aritmetica-mundos): bloques de diez, rectas,
// columnas, rectángulos, platos y cajas. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo
// que se eligió. Armazones de figura-kit.js, conteo-escena.js (XG.cuenta) y proposiciones-escena.js (XG.renglones, XG.frases).
// Valor posicional y redondeo
//   op-bloques-arma     { n, dado }                  v { c, d, u }  centenas, decenas y unidades
//   op-escribe-numero   { frase: [renglones], metas, fichas, mira, ok }   cifras en su puesto (cinco puestos)
//   op-toca-valor       { cifra, vale, nums }        se tocan los números donde la cifra vale eso
//   op-signo-orden      { pares: [[a, b]], metas, fichas, mira, ok }      < > =
//   op-ubica-numero     { n, min, max, paso }        v { v }  el número en la recta
//   op-redondea-marca   { n, a, min, max }           v { v }  la marca a la que se redondea
//   op-se-redondea      { a, r, nums }               se tocan los que se redondean a r
//   op-lanza-redondeo   { tiros: [{ q, n, a, base }] }
//   op-estima-compra    XG.cuenta { precios: [[nombre, valor]], et, ops, metas, fichas, mira, ok }
// Sumar y restar
//   op-junta-bloques    { a, b }   v { d, u }        op-quita-bloques  { a, b }   v { d, u }
//   op-columna-suma     { a, b, metas, … }           op-columna-resta  { a, b, metas, … }
//   op-familia-cuentas  XG.frases                    op-ajusta-salto   { a, b, r }  v { k }
//   op-saltos-completar { pts: [4 números], metas, … }                    op-cuanto-falta   { tiros: [{ q, de, a }] }
// Multiplicar
//   op-rectangulo       { n }  v { c, f }            op-misma-cantidad  XG.frases
//   op-parte-rectangulo { a, corte: [x, y], metas }  op-cuadros-cuatro  { a: [d, u], b: [d, u], metas }
//   op-corre-lugares    { n, por }  v { k }          op-columna-producto { a, b, metas }
//   op-pareja-facil     XG.cuenta { nums }           op-tiro-total      { tiros: [{ q, f, c }] }
// Dividir
//   op-reparte-platos   { total, n, cosa }  v { q }  op-llena-cajas     { total, caja, cosa, grupo?: ['paquete', 'paquetes'] }  v { c }   con grupo, el total es lo que hace falta
//   op-arma-igualdad    { total, d, metas }          op-residuos-valen  { d, nums }
//   op-numero-escondido { d, c, r, max }  v { n }    op-division-larga  { D, d, metas }
//   op-que-sobra        XG.renglones                 op-saltos-resto    { tiros: [{ q, D, d }] }
// Orden de las operaciones
//   op-primero-toca     { expr, va: [k], mira, ok }  op-por-capas       XG.renglones { expr }
//   op-signos-recibo    { paga, n, precio, extra, metas }                 op-baldosas-potencia { cuenta, n, trampas }  v { s }
//   op-pon-signos       { nums, meta, metas }        op-mismo-valor     XG.frases
//   op-tiro-orden       { tiros: [{ q, e, r, err }] }
{
  const R = Math.round;
  const mil = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');           // 25 000
  const mt = n => mil(n).replace(/ /g, '\\,');                                // lo mismo en TeX
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const rotula = (nombre, d) => { XG.rotula(nombre, { fichas: p => p.fichas, metas: p => p.metas, aviso: avisa, bien: p => p.ok, texto: p => p.metas.join(', '), ...d }); ariGuia(nombre, 'rotula'); };
  const figura = (nombre, d) => { XG.figura(nombre, d); ariGuia(nombre, 'figura'); };
  const marca = (nombre, d) => { XG.marca(nombre, d); ariGuia(nombre, 'marca'); };
  const tiros = (nombre, d) => { XG.tiros(nombre, d); ariGuia(nombre, 'tiros'); };
  // Piezas: una barra vale 10 y un cuadrito vale 1.
  const barra = (K, x, y, h, cls = 'fa', w = 7) => K.r(x, y, w, h, cls, 1) + Array.from({ length: 9 }, (_, i) => K.l(x, y + (i + 1) * h / 10, x + w, y + (i + 1) * h / 10, 'lm')).join('');
  const equis = (K, x, y, w, h) => K.l(x, y, x + w, y + h, 'lf gr') + K.l(x + w, y, x, y + h, 'lf gr');

  // ================================================================================================ valor posicional y redondeo
  const vale = v => 100 * v.c + 10 * v.d + v.u;
  figura('op-bloques-arma', {
    ini: () => ({ c: 0, d: 0, u: 0 }),
    manijas: () => [{ k: 'c', min: 0, max: 9, paso: 1, et: 'placas de cien' }, { k: 'd', min: 0, max: 9, paso: 1, et: 'barras de diez' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'cuadritos sueltos' }],
    ok: (v, p) => v.c === Math.floor(p.n / 100) && v.d === Math.floor(p.n / 10) % 10 && v.u === p.n % 10,
    sol: p => ({ c: Math.floor(p.n / 100), d: Math.floor(p.n / 10) % 10, u: p.n % 10 }),
    texto: p => `${Math.floor(p.n / 100)} centenas, ${Math.floor(p.n / 10) % 10} decenas y ${p.n % 10} unidades: $${p.n}$`,
    alto: () => 290, ms: 1200, pie: 'Mueve las tres perillas.',
    dib(v, K, p, f) {
      let h = '';
      for (let i = 0; i < R(v.c); i++) { const x = 8 + (i % 5) * 40, y = 10 + Math.floor(i / 5) * 40; h += K.r(x, y, 34, 34, 'fg', 2) + [1, 2, 3].map(j => K.l(x + j * 8.5, y, x + j * 8.5, y + 34, 'lm') + K.l(x, y + j * 8.5, x + 34, y + j * 8.5, 'lm')).join(''); }
      for (let i = 0; i < R(v.d); i++) h += barra(K, 214 + i * 9.5, 10, 74, 'fa', 6);
      for (let i = 0; i < R(v.u); i++) h += K.r(305 + (i % 3) * 11, 10 + Math.floor(i / 3) * 12, 8, 8, 'ff', 1);
      h += K.t(104, 108, 'cientos', 's tg') + K.t(254, 108, 'dieces', 's ta') + K.t(318, 108, 'unos', 's tf');
      const n = R(v.c) * 100 + R(v.d) * 10 + R(v.u);
      return h + K.f(f, K.t(170, 138, `${R(v.c) * 100} + ${R(v.d) * 10} + ${R(v.u)} = ${mil(n)}`, `b ${n === p.n ? 'to' : 'tg'}`));
    },
    lee: v => `$${v.c * 100} + ${v.d * 10} + ${v.u} = ${mt(vale(v))}$`,
    aviso: (v, p) => p.trampas?.[vale(v)] || `Armaste ${mil(vale(v))}: es ${vale(v) > p.n ? 'más' : 'menos'} de lo pedido. Diez barras de diez se cambian por una placa de cien.`,
    bien: v => `${v.c} centenas, ${v.d} decenas y ${v.u} unidades son ${mil(vale(v))}.`,
  });

  const PUESTOS = [['dec.', 'de mil'], ['unid.', 'de mil'], ['', 'cent.'], ['', 'dec.'], ['', 'unid.']];
  rotula('op-escribe-numero', {
    slots: () => [0, 1, 2, 3, 4].map(i => ({ x: 46 + i * 62, y: 112, w: 50, h: 42 })), alto: () => 140, texto: p => p.metas.join(''),
    fondo: (K, p, f) => p.frase.map((t, i) => K.t(170, 20 + i * 22, t, 'ta')).join('') + PUESTOS.map(([a, b], i) => K.t(46 + i * 62, 68, a, 's tm') + K.t(46 + i * 62, 83, b, 's tm')).join('')
      + K.f(f, K.l(145, 62, 145, 138, 'la d')),
  });

  const veces = (n, c, v) => Math.floor(n / (v / c)) % 10 === c;
  marca('op-toca-valor', {
    sitios: p => p.nums.map((_, i) => ({ x: 62 + (i % 3) * 108, y: 62 + Math.floor(i / 3) * 60, w: 96, h: 46 })),
    cara: (K, p, i) => K.t(62 + (i % 3) * 108, 68 + Math.floor(i / 3) * 60, mil(p.nums[i]), 'b'), alto: p => 36 + Math.ceil(p.nums.length / 3) * 60,
    fondo: (K, p) => K.t(170, 22, `¿Dónde el ${p.cifra} vale ${mil(p.vale)}?`, 'ta'), sol: p => idx(p.nums.length, i => veces(p.nums[i], p.cifra, p.vale)),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && !veces(p.nums[k], p.cifra, p.vale));
      return i < 0 ? `Falta otro: busca el ${p.cifra} contando los puestos desde la derecha.` : `En ${mil(p.nums[i])} el ${p.cifra} no vale ${mil(p.vale)}: cuenta su puesto desde la derecha.`;
    },
    bien: p => `En todos esos, el ${p.cifra} está en el puesto que lo hace valer ${mil(p.vale)}.`, texto: p => p.nums.filter(n => veces(n, p.cifra, p.vale)).map(mil).join('; '), pie: 'Toca todos los que cumplen.',
  });

  rotula('op-signo-orden', {
    slots: p => p.pares.map((_, i) => ({ x: 170, y: 32 + i * 54, w: 50, h: 42 })), alto: p => p.pares.length * 54 + 8,
    texto: p => p.pares.map(([a, b], i) => `${a} ${p.metas[i]} ${b}`).join('; '),
    fondo: (K, p, f) => p.pares.map(([a, b], i) => K.t(134, 38 + i * 54, a, 'b', 'end') + K.t(206, 38 + i * 54, b, 'b', 'start') + K.f(f, K.l(40, 58 + i * 54, 300, 58 + i * 54, 'ls'))).join(''),
  });

  const rx = (v, p) => 30 + (v - p.min) / (p.max - p.min) * 280;
  const recta = (K, p, y, paso, rot) => {
    let h = K.l(18, y, 322, y, 'lm');
    for (let q = p.min; q <= p.max; q += paso) h += K.l(rx(q, p), y - 7, rx(q, p), y + 7, 'lm') + (rot(q) ? K.t(rx(q, p), y + 30, mil(q), 's') : '');
    return h;
  };
  figura('op-ubica-numero', {
    ini: p => ({ v: p.min }),
    manijas: p => [{ k: 'v', min: p.min, max: p.max, paso: p.paso, en: v => [rx(v.v, p), 90], de: x => p.min + (x - 30) / 280 * (p.max - p.min) }],
    ok: (v, p) => v.v === p.n, sol: p => ({ v: p.n }),
    texto: p => `$${mt(p.n)}$ queda ${(p.n - p.min) / p.paso} marcas después de $${mt(p.min)}$`,
    alto: () => 168, ms: 1200, pie: 'Arrastra el punto que brilla.',
    dib(v, K, p, f) {
      let h = K.t(170, 30, `Ubica el ${mil(p.n)}`, 'b ta') + recta(K, p, 90, p.paso, q => q === p.min || q === p.max);
      if (f > 0) {
        const x = rx(p.min, p) + (rx(v.v, p) - rx(p.min, p)) * Math.min(1, f), bien = v.v === p.n;
        h += K.l(rx(p.min, p), 66, x, 66, `${bien ? 'lo' : 'lg'} gr`);
        if (f >= 1) h += K.t(Math.max(62, Math.min(278, rx(v.v, p))), 152, `ahí va el ${mil(v.v)}`, `s ${bien ? 'to' : 'tg'}`);
      }
      return h;
    },
    aviso: (v, p) => `Ahí está el ${mil(v.v)}, ${v.v < p.n ? 'antes' : 'después'} de lo pedido. Mira cuánto vale cada marca entre ${mil(p.min)} y ${mil(p.max)}.`,
    bien: (v, p) => `Cada marca vale ${mil(p.paso)}: contando desde ${mil(p.min)} se llega a ${mil(p.n)}.`,
  });

  const red = (n, a) => Math.floor((n + a / 2) / a) * a;
  figura('op-redondea-marca', {
    ini: p => ({ v: p.min }),
    manijas: p => [{ k: 'v', min: p.min, max: p.max, paso: p.a, en: v => [rx(v.v, p), 94], de: x => p.min + (x - 30) / 280 * (p.max - p.min) }],
    ok: (v, p) => v.v === red(p.n, p.a), sol: p => ({ v: red(p.n, p.a) }),
    texto: p => `$${mt(p.n)} \\approx ${mt(red(p.n, p.a))}$`,
    alto: () => 170, ms: 1200, pie: 'Arrastra el punto hasta la marca.',
    dib(v, K, p, f) {
      const x = rx(p.n, p);
      let h = recta(K, p, 94, p.a, () => true) + K.t(Math.max(40, Math.min(300, x)), 28, mil(p.n), 'b tg') + K.l(x, 38, x, 80, 'lg') + K.c(x, 80, 4, 'fG');
      if (f > 0) {
        const bien = v.v === red(p.n, p.a);
        h += K.l(x, 60, x + (rx(v.v, p) - x) * Math.min(1, f), 60, `${bien ? 'lo' : 'lf'} gr`);
        if (f >= 1) h += K.t(170, 154, `de ${mil(p.n)} a ${mil(v.v)} hay ${mil(Math.abs(p.n - v.v))}`, `s ${bien ? 'to' : 'tf'}`);
      }
      return h;
    },
    aviso: (v, p) => `Hasta ${mil(v.v)} hay ${mil(Math.abs(p.n - v.v))} de distancia. Hay una marca más cercana a ${mil(p.n)}.`,
    bien: (v, p) => `${mil(v.v)} es la marca más cercana: está a solo ${mil(Math.abs(p.n - v.v))} de ${mil(p.n)}.`,
  });

  marca('op-se-redondea', {
    sitios: p => p.nums.map((_, i) => ({ x: 62 + (i % 3) * 108, y: 62 + Math.floor(i / 3) * 60, w: 96, h: 46 })),
    cara: (K, p, i) => K.t(62 + (i % 3) * 108, 68 + Math.floor(i / 3) * 60, mil(p.nums[i]), 'b'), alto: p => 36 + Math.ceil(p.nums.length / 3) * 60,
    fondo: (K, p) => K.t(170, 22, `Los que se redondean a ${mil(p.r)}`, 'ta'), sol: p => idx(p.nums.length, i => red(p.nums[i], p.a) === p.r),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && red(p.nums[k], p.a) !== p.r);
      return i < 0 ? 'Falta alguno: mira también los que están por encima, sin llegar a la mitad.' : `El ${mil(p.nums[i])} se redondea a ${mil(red(p.nums[i], p.a))}, no a ${mil(p.r)}.`;
    },
    bien: p => `Todos esos están más cerca de ${mil(p.r)} que de las otras marcas, o justo en la mitad de abajo.`, texto: p => p.nums.filter(n => red(n, p.a) === p.r).map(mil).join('; '), pie: 'Toca todos los que cumplen.',
  });

  tiros('op-lanza-redondeo', {
    perilla: t => ({ et: 'Marca', min: 0, max: 10, cara: v => (t.a >= 1000 ? `${v}` : `${t.base + v * t.a}`), lee: v => mil(t.base + v * t.a) }),   // en los miles la ficha dice cuántos miles
    meta: t => (red(t.n, t.a) - t.base) / t.a, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const X = q => 30 + (q - t.base) / (10 * t.a) * 280, y = 104, r = red(t.n, t.a);
      let h = K.l(18, y, 322, y, 'lm');
      for (let k = 0; k <= 10; k++) h += K.l(X(t.base + k * t.a), y - 6, X(t.base + k * t.a), y + 6, 'lm');
      h += K.t(30, y + 28, mil(t.base), 's') + K.t(310, y + 28, mil(t.base + 10 * t.a), 's') + K.c(X(t.n), y, 5, 'fG') + K.t(Math.max(40, Math.min(300, X(t.n))), 24, mil(t.n), 'b tg') + K.l(X(t.n), 34, X(t.n), y - 8, 'lm d');
      if (v != null) {
        const x2 = X(t.base + v * t.a), bx = X(t.n) + (x2 - X(t.n)) * f, by = y - 52 * Math.sin(Math.PI * f), bien = t.base + v * t.a === r;
        h += K.c(bx, by, 8, f >= 1 && !bien ? 'ff' : f >= 1 ? 'fo' : 'fa');
        if (f >= 1) h += K.t(170, 145, `cae en ${mil(t.base + v * t.a)}`, `s ${bien ? 'to' : 'tf'}`);
      }
      return h;
    },
    falla: (t, v) => `Hasta ${mil(t.base + v * t.a)} hay ${mil(Math.abs(t.n - t.base - v * t.a))}: no es la marca que manda la regla del redondeo.`,
    cuenta: t => `$${mt(t.n)} \\approx ${mt(red(t.n, t.a))}$`, pie: 'Estira hasta la marca y suelta: la bola salta.',
  });

  XG.cuenta('op-estima-compra', 70, (K, p, f) => p.precios.map(([n, v], i) => {
    const x = 170 + (i - (p.precios.length - 1) / 2) * 108;
    return K.r(x - 50, 8, 100, 52, 'fc', 8) + K.t(x, 28, n, 's tm') + K.t(x, 50, `$ ${v}`, 'ta') + K.f(f, K.l(x - 40, 66, x + 40, 66, 'la'));
  }).join(''));
  ariGuia('op-estima-compra', 'rotula');

  // ================================================================================================== sumar y restar
  const grupo = (K, x0, n, y = 22) => {
    let h = '';
    for (let i = 0; i < Math.floor(n / 10); i++) h += barra(K, x0 + i * 10, y, 42, 'fa', 7);
    for (let i = 0; i < n % 10; i++) h += K.r(x0 + 96 + (i % 3) * 12, y + Math.floor(i / 3) * 13, 9, 9, 'ff', 1);
    return h;
  };
  const piezas = (K, d, u, y, cd, cu) => {
    let h = '';
    for (let i = 0; i < d; i++) h += barra(K, 18 + i * 13, y, 46, cd, 9);
    for (let i = 0; i < u; i++) h += K.r(156 + (i % 10) * 17, y + 4 + Math.floor(i / 10) * 22, 13, 13, cu, 2);
    return h;
  };
  const dosPerillas = () => [{ k: 'd', min: 0, max: 9, paso: 1, et: 'barras de diez' }, { k: 'u', min: 0, max: 19, paso: 1, et: 'cuadritos sueltos' }];
  figura('op-junta-bloques', {
    ini: () => ({ d: 0, u: 0 }), manijas: dosPerillas,
    ok: (v, p) => v.u <= 9 && 10 * v.d + v.u === p.a + p.b, sol: p => ({ d: Math.floor((p.a + p.b) / 10), u: (p.a + p.b) % 10 }),
    texto: p => `$${p.a} + ${p.b} = ${p.a + p.b}$`, alto: () => 280, ms: 1300, pie: 'Arma el total abajo.',
    dib(v, K, p, f) {
      const d = R(v.d), u = R(v.u);
      let h = K.t(70, 14, `${p.a}`, 'ta') + K.t(240, 14, `${p.b}`, 'tf') + grupo(K, 16, p.a) + grupo(K, 186, p.b) + K.l(170, 8, 170, 70, 'lm d') + K.t(170, 92, 'tu total', 's tm') + piezas(K, d, u, 102, 'fg', 'fg');
      return h + K.f(f, K.t(170, 172, `${10 * d} + ${u} = ${10 * d + u}`, `b ${u <= 9 && 10 * d + u === p.a + p.b ? 'to' : 'tg'}`));
    },
    lee: v => `$${10 * v.d} + ${v.u} = ${10 * v.d + v.u}$`,
    aviso: (v, p) => (v.u > 9 ? 'Quedaron 10 o más cuadritos sueltos: cambia diez de ellos por una barra.'
      : `Tu total vale ${10 * v.d + v.u}: ${10 * v.d + v.u > p.a + p.b ? 'sobran piezas' : 'faltan piezas. Revisa la barra que sale al juntar los cuadritos'}.`),
    bien: (v, p) => `${p.a % 10} + ${p.b % 10} = ${p.a % 10 + p.b % 10} cuadritos: diez se vuelven una barra. Total ${p.a + p.b}.`,
  });

  figura('op-quita-bloques', {
    ini: () => ({ d: 0, u: 0 }), manijas: dosPerillas,
    ok: (v, p) => v.u <= 9 && 10 * v.d + v.u === p.a - p.b, sol: p => ({ d: Math.floor((p.a - p.b) / 10), u: (p.a - p.b) % 10 }),
    texto: p => `$${p.a} - ${p.b} = ${p.a - p.b}$`, alto: () => 280, ms: 1500, pie: 'Arma abajo lo que queda.',
    dib(v, K, p, f) {
      const d = R(v.d), u = R(v.u), au = p.a % 10, bu = p.b % 10, presta = f > 0.4 && au < bu;
      const td = Math.floor(p.a / 10) - (presta ? 1 : 0), tu = au + (presta ? 10 : 0);
      let h = K.t(170, 16, `Hay ${p.a} y se quitan ${p.b}`, 'ta') + piezas(K, td, tu, 24, 'fa', 'fa');
      if (presta) h += K.t(240, 78, 'una barra rota', 's tg');
      if (f >= 0.7) {
        for (let i = 0; i < Math.floor(p.b / 10); i++) h += equis(K, 18 + (td - 1 - i) * 13, 36, 9, 22);
        for (let i = 0; i < bu; i++) { const j = tu - 1 - i; h += equis(K, 156 + (j % 10) * 17, 28 + Math.floor(j / 10) * 22, 13, 13); }
      }
      h += K.t(170, 92, 'queda', 's tm') + piezas(K, d, u, 102, 'fg', 'fg');
      return h + K.f(f * 2 - 1, K.t(170, 172, `quedan ${p.a - p.b}`, `b ${u <= 9 && 10 * d + u === p.a - p.b ? 'to' : 'tg'}`));
    },
    lee: v => `$${10 * v.d} + ${v.u} = ${10 * v.d + v.u}$`,
    aviso(v, p) {
      const n = 10 * v.d + v.u, alreves = 10 * (Math.floor(p.a / 10) - Math.floor(p.b / 10)) + Math.abs(p.a % 10 - p.b % 10);
      if (v.u > 9) return 'Quedaron 10 o más cuadritos sueltos: cambia diez de ellos por una barra.';
      if (n === alreves && p.a % 10 < p.b % 10) return `Restaste la cifra pequeña de la grande: hay ${p.a % 10} sueltos y toca quitar ${p.b % 10}. Rompe una barra.`;
      return `Dejaste ${n}: ${n > p.a - p.b ? 'quedan piezas de más' : 'se quitaron piezas de más'}.`;
    },
    bien: (v, p) => `Después de quitar ${p.b} a ${p.a} quedan ${v.d} barras y ${v.u} cuadritos.`,
  });

  rotula('op-columna-suma', {
    slots: () => [{ x: 205, y: 34, w: 40, h: 34 }, { x: 150, y: 34, w: 40, h: 34 }, { x: 150, y: 164, w: 46, h: 40 }, { x: 205, y: 164, w: 46, h: 40 }, { x: 260, y: 164, w: 46, h: 40 }],
    alto: () => 210, texto: p => `$${p.a} + ${p.b} = ${p.a + p.b}$`,
    fondo(K, p, f) {
      const a = String(p.a), b = String(p.b);
      return K.t(62, 39, 'llevo', 's tm') + [0, 1, 2].map(i => K.t(150 + i * 55, 86, a[i], 'b') + K.t(150 + i * 55, 114, b[i], 'b') + K.t(150 + i * 55, 204, ['cent.', 'dec.', 'unid.'][i], 's tm')).join('')
        + K.t(100, 114, '+', 'b') + K.l(88, 128, 292, 128) + K.f(f, K.ar(248, 70, 224, 52, 'la') + K.ar(193, 70, 169, 52, 'la'));
    },
  });

  rotula('op-columna-resta', {
    slots: () => [{ x: 150, y: 64, w: 50, h: 38 }, { x: 210, y: 64, w: 50, h: 38 }, { x: 270, y: 64, w: 50, h: 38 }, { x: 150, y: 150, w: 50, h: 38 }, { x: 210, y: 150, w: 50, h: 38 }, { x: 270, y: 150, w: 50, h: 38 }],
    alto: () => 194, texto: p => `$${p.a} - ${p.b} = ${p.a - p.b}$`,
    fondo(K, p, f) {
      const a = String(p.a), b = String(p.b);
      return [0, 1, 2].map(i => K.t(150 + i * 60, 30, a[i], 'b') + K.t(150 + i * 60, 112, b[i], 'b') + K.t(150 + i * 60, 190, ['cent.', 'dec.', 'unid.'][i], 's tm')).join('')
        + K.t(62, 69, 'cambio', 's tm') + K.t(62, 155, 'quedan', 's tm') + K.t(100, 112, '−', 'b') + K.l(88, 124, 302, 124) + K.f(f, [150, 210, 270].map(x => K.l(x - 12, 32, x + 12, 14, 'lg')).join(''));
    },
  });

  XG.frases('op-familia-cuentas'); ariGuia('op-familia-cuentas', 'marca');

  const ax = k => 220 + k * 14;
  figura('op-ajusta-salto', {
    ini: () => ({ k: 0 }),
    manijas: () => [{ k: 'k', min: -6, max: 6, paso: 1, en: v => [ax(v.k), 112], de: x => (x - 220) / 14 }],
    ok: (v, p) => v.k === p.b - p.r, sol: p => ({ k: p.b - p.r }),
    texto: p => `$${p.a} + ${p.r} ${p.b < p.r ? '-' : '+'} ${Math.abs(p.b - p.r)} = ${p.a + p.b}$`,
    alto: () => 184, ms: 1300, pie: 'Arrastra el punto: un paso por marca.',
    dib(v, K, p, f) {
      let h = K.t(170, 18, `${p.a} + ${p.b}`, 'b ta') + K.l(20, 112, 320, 112, 'lm');
      for (let k = -6; k <= 6; k++) h += K.l(ax(k), 106, ax(k), k ? 118 : 126, k ? 'lm' : 'lg gr');
      h += `<path class="xl la" d="M40 106 Q130 28 220 106"/>` + K.t(130, 56, `+ ${p.r}`, 'ta') + K.c(40, 112, 5, 'fA') + K.t(40, 142, p.a, 's') + K.t(220, 142, p.a + p.r, 's tg');
      if (f > 0) {
        const x = 220 + (ax(v.k) - 220) * Math.min(1, f), bien = v.k === p.b - p.r;
        h += `<path class="xl ${bien ? 'lo' : 'lf'}" d="M220 104 Q${K.n((220 + x) / 2)} 66 ${K.n(x)} 104"/>`;
        if (f >= 1) h += K.t(170, 172, `caes en ${p.a + p.r + v.k}`, `b ${bien ? 'to' : 'tf'}`);
      }
      return h;
    },
    aviso(v, p) {
      const k = p.b - p.r;
      if (!v.k) return `Quedaste en ${p.a} + ${p.r}, pero había que sumar ${p.b}. Falta corregir.`;
      if (Math.sign(v.k) !== Math.sign(k)) return `${p.b} es ${k < 0 ? 'menos' : 'más'} que ${p.r}: la corrección va hacia el otro lado.`;
      return `El lado es el correcto, pero entre ${p.b} y ${p.r} no hay ${Math.abs(v.k)} de diferencia.`;
    },
    bien: (v, p) => `Saltar ${p.r} y ${p.b < p.r ? 'devolverse' : 'avanzar'} ${Math.abs(v.k)} es lo mismo que sumar ${p.b}.`,
  });

  const PX = [32, 112, 212, 308];
  rotula('op-saltos-completar', {
    slots: () => [{ x: 72, y: 38, w: 54, h: 38 }, { x: 162, y: 38, w: 54, h: 38 }, { x: 260, y: 38, w: 54, h: 38 }, { x: 214, y: 168, w: 70, h: 40 }],
    alto: () => 196, texto: p => `$${mt(p.pts[3])} - ${mt(p.pts[0])} = ${p.metas[3].replace(/ /g, '\\,')}$`,
    fondo(K, p, f) {
      let h = K.l(16, 102, 324, 102, 'lm');
      for (let i = 0; i < 3; i++) h += `<path class="xl la" d="M${PX[i]} 96 Q${(PX[i] + PX[i + 1]) / 2} 52 ${PX[i + 1]} 96"/>`;
      h += p.pts.map((n, i) => K.c(PX[i], 102, 5, i === 0 ? 'fA' : i === 3 ? 'fG' : 'fM') + K.t(PX[i], 128, mil(n), 's')).join('');
      return h + K.t(170, 173, 'los tres saltos suman', 's tm', 'end') + K.f(f, K.l(32, 142, 32 + 276 * f, 142, 'lo gr'));
    },
  });

  tiros('op-cuanto-falta', {
    perilla: () => ({ et: 'Cuánto avanza', min: 0, max: 60, cara: v => `${v}`, lee: v => `avanza ${v}` }), meta: t => t.a - t.de, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const X = q => 24 + (q - t.de) / 62 * 292, y = 100;
      let h = K.l(14, y, 328, y, 'lm') + K.c(X(t.de), y, 6, 'fA') + K.t(X(t.de), y + 28, t.de, 's ta') + K.l(X(t.a), 48, X(t.a), y + 8, 'lg gr') + K.p([[X(t.a), 48], [X(t.a) - 22, 56], [X(t.a), 64]], 'fg') + K.t(X(t.a), y + 28, t.a, 's tg');
      if (v != null) {
        const x = X(t.de + v * f), bien = t.de + v === t.a;
        h += `<path class="xl ${f >= 1 && !bien ? 'lf' : 'la'}" d="M${K.n(X(t.de))} ${y - 8} Q${K.n((X(t.de) + x) / 2)} 20 ${K.n(x)} ${y - 8}"/>` + K.c(x, y - 8, 7, f >= 1 && !bien ? 'ff' : f >= 1 ? 'fo' : 'fa');
        if (f >= 1) h += K.t(170, 148, `${t.de} + ${v} = ${t.de + v}`, `s ${bien ? 'to' : 'tf'}`);
      }
      return h;
    },
    falla: (t, v) => t.e?.[v] || `${t.de} + ${v} llega a ${t.de + v}: ${t.de + v > t.a ? `se pasa de ${t.a}` : `todavía no llega a ${t.a}`}.`,
    cuenta: t => `$${t.a} - ${t.de} = ${t.a - t.de}$`, pie: 'Estira lo que falta y suelta: la ficha salta.',
  });

  // ================================================================================================== multiplicar
  const CX = 44, CY = 30, U = 24;
  figura('op-rectangulo', {
    ini: () => ({ c: 1, f: 1 }),
    manijas: () => [{ k: ['c', 'f'], min: [1, 1], max: [10, 10], paso: [1, 1], r: 11, en: v => [CX + v.c * U, CY + v.f * U], de: (x, y) => [(x - CX) / U, (y - CY) / U] }],
    ok: (v, p) => v.c * v.f === p.n && v.c > v.f,
    sol(p) { for (let f = 1; f <= 10; f++) { const c = p.n / f; if (Number.isInteger(c) && c <= 10 && c > f) return { c, f }; } return null; },
    texto(p) { const s = this.sol(p) || { c: 0, f: 0 }; return `$${s.f} \\times ${s.c} = ${p.n}$`; },
    alto: () => 290, ms: 1300, pie: 'Arrastra la esquina que brilla.',
    dib(v, K, p, f) {
      const c = R(v.c), r = R(v.f), bien = c * r === p.n && c > r;
      let h = '';
      for (let i = 0; i <= 10; i++) h += K.l(CX + i * U, CY, CX + i * U, CY + 240, 'ls') + K.l(CX, CY + i * U, CX + 240, CY + i * U, 'ls');
      for (let j = 0; j < r; j++) for (let i = 0; i < c; i++) h += K.r(CX + i * U + 2, CY + j * U + 2, U - 4, U - 4, f > j / r && f > 0 ? (bien ? 'fo' : 'ff') : 'fa', 4);
      return h + K.t(170, 20, f >= 1 ? `${r} filas de ${c} = ${r * c}` : `filas: ${r} · en cada una: ${c}`, f >= 1 ? `b ${bien ? 'to' : 'tg'}` : 'ta');
    },
    aviso: (v, p) => (v.c * v.f !== p.n ? `Tienes ${v.f} filas de ${v.c}: son ${v.c * v.f} cuadros, y deben ser ${p.n}.` : 'Son los cuadros justos, pero debe haber más en cada fila que filas.'),
    bien: (v, p) => `${v.f} filas de ${v.c} son ${p.n}: ${v.f} × ${v.c} = ${p.n}.`,
  });

  XG.frases('op-misma-cantidad'); ariGuia('op-misma-cantidad', 'marca');

  const anchos = p => { const a = R(260 * p.corte[0] / (p.corte[0] + p.corte[1])); return [a, 260 - a]; };
  rotula('op-parte-rectangulo', {
    slots: p => { const [w1, w2] = anchos(p); return [{ x: 46 + w1 / 2, y: 78, w: 66, h: 40 }, { x: 46 + w1 + w2 / 2, y: 78, w: Math.min(56, w2 - 8), h: 40 }, { x: 220, y: 156, w: 76, h: 40 }]; },
    alto: () => 184, texto: p => `$${p.metas[0]} + ${p.metas[1]} = ${p.metas[2]}$`,
    fondo(K, p, f) {
      const [w1, w2] = anchos(p);
      return K.r(46, 42, w1, 72, 'fa', 4) + K.r(46 + w1, 42, w2, 72, 'fg', 4) + K.t(46 + w1 / 2, 30, p.corte[0], 'ta') + K.t(46 + w1 + w2 / 2, 30, p.corte[1], 'tg') + K.t(24, 84, p.a, 'b')
        + K.t(172, 161, 'las dos partes juntas', 's tm', 'end') + K.f(f, K.l(46, 126, 46 + 260 * f, 126, 'lo gr'));
    },
  });

  rotula('op-cuadros-cuatro', {
    slots: () => [{ x: 145, y: 76, w: 72, h: 40 }, { x: 276, y: 76, w: 60, h: 40 }, { x: 145, y: 134, w: 72, h: 40 }, { x: 276, y: 134, w: 60, h: 40 }, { x: 244, y: 200, w: 84, h: 40 }],
    alto: () => 228, texto: p => `$${p.metas.slice(0, 4).join(' + ')} = ${p.metas[4]}$`,
    fondo(K, p, f) {
      const [ad, au] = p.a, [bd, bu] = p.b;
      return K.r(60, 46, 170, 60, 'fa', 4) + K.r(236, 46, 80, 60, 'fg', 4) + K.r(60, 110, 170, 48, 'fg', 4) + K.r(236, 110, 80, 48, 'ff', 4)
        + K.t(145, 32, ad, 'b ta') + K.t(276, 32, au, 'b tg') + K.t(34, 82, bd, 'b ta') + K.t(34, 140, bu, 'b tg')
        + K.t(192, 205, 'los cuatro juntos', 's tm', 'end') + K.f(f, K.l(60, 168, 60 + 256 * f, 168, 'lo gr'));
    },
  });

  const PL = ['c. mil', 'd. mil', 'u. mil', 'cien', 'dec.', 'unid.'], lx = i => 35 + i * 54;
  const ceros = p => Math.round(Math.log10(p.por));
  figura('op-corre-lugares', {
    ini: () => ({ k: 0 }), manijas: () => [{ k: 'k', min: 0, max: 4, paso: 1, et: 'puestos que se corren' }],
    ok: (v, p) => v.k === ceros(p), sol: p => ({ k: ceros(p) }),
    texto: p => `$${p.n} \\times ${mt(p.por)} = ${mt(p.n * p.por)}$`, alto: () => 214, ms: 1200, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const k = R(v.k), s = String(p.n), bien = k === ceros(p);
      let h = K.t(170, 16, `${p.n} × ${mil(p.por)}`, 'ta') + K.t(8, 40, 'antes', 's tm', 'start');
      for (let i = 0; i < 6; i++) h += K.r(lx(i) - 23, 48, 46, 32, 'fc', 5) + K.r(lx(i) - 23, 104, 46, 32, 'fc d', 5) + K.t(lx(i), 96, PL[i], 's tm');
      for (let j = 0; j < s.length; j++) { const d = s[s.length - 1 - j]; h += K.t(lx(5 - j), 70, d, 'b') + K.t(lx(5 - j - k), 126, d, 'b ta'); }
      if (f > 0) {
        for (let j = 0; j < k; j++) h += K.f(f, K.t(lx(5 - j), 126, '0', 'b tg'));
        if (f >= 1) h += K.t(170, 156, `= ${mil(p.n * 10 ** k)}`, `b ${bien ? 'to' : 'tg'}`);
      }
      return h;
    },
    lee: v => `corren $${v.k}$ puestos`,
    aviso: (v, p) => `${v.k < ceros(p) ? 'Se corrió muy poco' : 'Se corrió demasiado'}: mira cuántos ceros tiene ${mil(p.por)}; cada uno sube las cifras un puesto.`,
    bien: (v, p) => `Por ${mil(p.por)} las cifras suben ${v.k} ${v.k === 1 ? 'puesto' : 'puestos'} y los huecos se llenan con ceros.`,
  });

  rotula('op-columna-producto', {
    slots: () => [{ x: 200, y: 90, w: 96, h: 38 }, { x: 200, y: 134, w: 96, h: 38 }, { x: 200, y: 190, w: 96, h: 40 }],
    alto: () => 218, texto: p => `$${p.metas[0].replace(/ /g, '\\,')} + ${p.metas[1].replace(/ /g, '\\,')} = ${p.metas[2].replace(/ /g, '\\,')}$`,
    fondo(K, p, f) {
      const u = p.b % 10, d = p.b - u;
      return K.t(238, 24, p.a, 'b', 'end') + K.t(238, 48, `× ${p.b}`, 'b', 'end') + K.l(146, 60, 254, 60) + K.t(134, 95, `${p.a} × ${u}`, '', 'end') + K.t(134, 139, `${p.a} × ${d}`, '', 'end')
        + K.l(146, 162, 254, 162) + K.t(134, 195, 'total', 's tm', 'end') + K.f(f, K.t(258, 95, 'unidades', 's tm', 'start') + K.t(258, 139, 'decenas', 's tm', 'start'));
    },
  });

  XG.cuenta('op-pareja-facil', 66, (K, p, f) => p.nums.map((n, i) => K.r(48 + i * 90, 12, 64, 40, i === 1 ? 'fg' : 'fa', 8) + K.t(80 + i * 90, 39, n, 'b') + (i ? K.t(35 + i * 90, 39, '×', 'b') : '')).join('') + K.f(f, K.l(48, 60, 48 + 244 * f, 60, 'lo gr')));
  ariGuia('op-pareja-facil', 'rotula');

  tiros('op-tiro-total', {
    perilla: () => ({ et: 'Total', min: 0, max: 50, cara: v => `${v * 10}`, lee: v => `${v * 10}` }), meta: t => t.f * t.c / 10, alto: 170, ms: 1500,
    dib(t, v, K, p, f) {
      const X = n => 20 + n / 500 * 300;
      let h = K.t(320, 20, `${t.f} filas de ${t.c}`, 'ta', 'end');
      for (let i = 0; i < t.f; i++) h += K.r(20, 10 + i * 10, t.c * 2, 7, 'fa', 2);
      h += K.r(20, 112, 300, 22, 'fc', 5);
      for (let n = 0; n <= 500; n += 100) h += K.l(X(n), 134, X(n), 140, 'lm') + K.t(X(n), 156, n, 's tm');
      if (v != null) {
        const bien = v * 10 === t.f * t.c;
        h += K.r(20, 114, (X(v * 10) - 20) * f, 18, f >= 1 && !bien ? 'ff' : f >= 1 ? 'fo' : 'fg', 4);
        if (f >= 1) h += K.l(X(t.f * t.c), 100, X(t.f * t.c), 142, 'lg gr d') + K.t(320, 96, `tu total: ${v * 10}`, `s ${bien ? 'to' : 'tf'}`, 'end');
      }
      return h;
    },
    falla: (t, v) => t.e?.[v * 10] || `${v * 10} ${v * 10 > t.f * t.c ? 'es más' : 'es menos'} que ${t.f} grupos de ${t.c}.`,
    cuenta: t => `$${t.f} \\times ${t.c} = ${t.f * t.c}$`, pie: 'Estira hasta el total y suelta.',
  });

  // ================================================================================================== dividir
  figura('op-reparte-platos', {
    ini: () => ({ q: 0 }), manijas: () => [{ k: 'q', min: 0, max: 10, paso: 1, et: 'en cada plato' }],
    ok: (v, p) => v.q === Math.floor(p.total / p.n), sol: p => ({ q: Math.floor(p.total / p.n) }),
    texto: p => `$${p.total} = ${p.n} \\times ${Math.floor(p.total / p.n)} + ${p.total % p.n}$`, alto: () => 226, ms: 1200, pie: 'Pon la misma cantidad en cada plato.',
    dib(v, K, p, f) {
      const q = R(v.q), w = 308 / p.n, resto = p.total - p.n * q, bien = q === Math.floor(p.total / p.n);
      let h = K.t(170, 16, `${p.total} ${p.cosa} en ${p.n} platos`, 'ta');
      for (let i = 0; i < p.n; i++) {
        const x = 16 + i * w + w / 2;
        h += K.r(x - w / 2 + 3, 28, w - 6, 106, 'fc', 12);
        for (let j = 0; j < q; j++) h += K.c(x + (j % 2 ? 10 : -10), 40 + Math.floor(j / 2) * 20, 8, 'fg');
      }
      if (f > 0) {
        if (resto >= 0) { for (let j = 0; j < Math.min(resto, 30); j++) h += K.f(f, K.c(18 + j * 10.4, 146, 4.5, 'fF')); h += K.f(f, K.t(170, 164, `sobran ${resto}`, `s ${bien ? 'to' : 'tf'}`)); }
        else h += K.f(f, K.t(170, 156, `faltan ${-resto}: no alcanza`, 's tf'));
      }
      return h;
    },
    lee: v => `$${v.q}$ en cada plato`,
    aviso: (v, p) => (p.n * v.q > p.total ? `Con ${v.q} en cada plato se necesitan ${p.n * v.q} y solo hay ${p.total}.` : `Sobran ${p.total - p.n * v.q}: todavía alcanza para dar uno más a cada plato.`),
    bien: (v, p) => `${v.q} en cada plato y sobran ${p.total % p.n}: ya no alcanza para otra vuelta.`,
  });

  figura('op-llena-cajas', {
    ini: () => ({ c: 0 }), manijas: p => [{ k: 'c', min: 0, max: 10, paso: 1, et: p.grupo ? `${p.grupo[1]} completos` : 'cajas llenas' }],
    ok: (v, p) => v.c === Math.floor(p.total / p.caja), sol: p => ({ c: Math.floor(p.total / p.caja) }),
    texto: p => `$${p.total} = ${p.caja} \\times ${Math.floor(p.total / p.caja)} + ${p.total % p.caja}$`, alto: () => 236, ms: 1200, pie: 'Elige cuántos grupos salen completos.',
    dib(v, K, p, f) {
      const c = R(v.c), resto = p.total - p.caja * c, bien = c === Math.floor(p.total / p.caja), cols = Math.ceil(p.caja / 2);
      let h = K.t(170, 16, p.grupo ? `hacen falta ${p.total} ${p.cosa}, ${p.grupo[1]} de ${p.caja}` : `${p.total} ${p.cosa}, cajas de ${p.caja}`, 'ta');
      for (let i = 0; i < c; i++) {
        const x = 14 + (i % 5) * 64, y = 28 + Math.floor(i / 5) * 46;
        h += K.r(x, y, 56, 38, 'fc', 6);
        for (let j = 0; j < p.caja; j++) h += K.c(x + 28 + ((j % cols) - (cols - 1) / 2) * Math.min(14, 48 / cols), y + 11 + Math.floor(j / cols) * 16, Math.min(6, 22 / cols), 'fg');
      }
      if (f > 0) {
        if (resto >= 0) { for (let j = 0; j < Math.min(resto, 60); j++) h += K.f(f, K.c(20 + (j % 30) * 10.3, 128 + Math.floor(j / 30) * 12, 4.2, 'fF')); h += K.f(f, K.t(170, 166, `sueltos: ${resto}`, `s ${bien ? 'to' : 'tf'}`)); }
        else h += K.f(f, K.t(170, 146, p.grupo ? `sobrarían ${-resto}` : `faltan ${-resto} para llenarlas`, 's tf'));
      }
      return h;
    },
    lee: (v, p) => `$${v.c}$ ${p.grupo ? p.grupo[1] : 'cajas'}`,
    aviso: (v, p) => (p.grupo ? (p.caja * v.c > p.total ? `${v.c} ${p.grupo[1]} traen ${p.caja * v.c}: el último no se usa completo.` : `Quedan ${p.total - p.caja * v.c} ${p.cosa} por conseguir: con ellos se completa por lo menos otro ${p.grupo[0]}.`) : p.caja * v.c > p.total ? `${v.c} cajas piden ${p.caja * v.c} y solo hay ${p.total}.` : `Quedan ${p.total - p.caja * v.c} sueltos: con ellos se llena por lo menos otra caja.`),
    bien: (v, p) => p.grupo ? `Se usan ${v.c} ${p.grupo[1]} completos y faltan ${p.total % p.caja} ${p.cosa}, menos de ${p.caja}.` : `Se llenan ${v.c} cajas y quedan ${p.total % p.caja} sueltos, menos de ${p.caja}.`,
  });

  rotula('op-arma-igualdad', {
    slots: () => [46, 126, 206, 292].map(x => ({ x, y: 100, w: 52, h: 42 })), alto: () => 166,
    texto: p => `$${p.metas[0]} = ${p.metas[1]} \\times ${p.metas[2]} + ${p.metas[3]}$`,
    fondo: (K, p, f) => K.t(170, 28, `${p.total} ÷ ${p.d}`, 'B ta') + K.t(170, 56, 'completa la comprobación', 's tm') + K.t(86, 106, '=', 'b') + K.t(166, 106, '×', 'b') + K.t(249, 106, '+', 'b')
      + ['repartido', 'grupos de', 'veces', 'sobra'].map((t, i) => K.t([46, 126, 206, 292][i], 142, t, 's tm')).join('') + K.f(f, K.l(20, 154, 20 + 300 * f, 154, 'lo gr')),
  });

  marca('op-residuos-valen', {
    sitios: p => p.nums.map((_, i) => ({ x: 62 + (i % 3) * 108, y: 92 + Math.floor(i / 3) * 60, w: 92, h: 46 })),
    cara: (K, p, i) => K.t(62 + (i % 3) * 108, 98 + Math.floor(i / 3) * 60, p.nums[i], 'b'), alto: p => 64 + Math.ceil(p.nums.length / 3) * 60,
    fondo: (K, p) => K.t(170, 22, `Se reparte en grupos de ${p.d}`, 'ta') + K.t(170, 48, '¿Cuánto puede sobrar?', ''), sol: p => idx(p.nums.length, i => p.nums[i] < p.d),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && p.nums[k] >= p.d);
      if (i >= 0) return p.nums[i] === p.d ? `Si sobran ${p.d}, alcanza para armar otro grupo completo.` : `Con ${p.nums[i]} sobrantes todavía cabe otro grupo de ${p.d}.`;
      return p.nums.some((n, k) => n === 0 && !on[k]) ? 'Falta alguno: también puede pasar que no sobre nada.' : `Falta alguno: sirve todo lo que sea menor que ${p.d}.`;
    },
    bien: p => `El residuo siempre es menor que ${p.d}, y puede ser cero.`, texto: p => p.nums.filter(n => n < p.d).join(', '), pie: 'Toca todos los que pueden sobrar.',
  });

  figura('op-numero-escondido', {
    ini: () => ({ n: 0 }), manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: 'el número escondido' }],
    ok: (v, p) => v.n === p.d * p.c + p.r, sol: p => ({ n: p.d * p.c + p.r }),
    texto: p => `$${p.d} \\times ${p.c} + ${p.r} = ${p.d * p.c + p.r}$`, alto: () => 196, ms: 1600, pie: 'Mueve el número.',
    dib(v, K, p, f) {
      const n = R(v.n), X = q => 20 + q / p.max * 300, q = Math.floor(n / p.d), r = n % p.d, bien = n === p.d * p.c + p.r;
      let h = K.t(170, 18, `entre ${p.d} da ${p.c} y sobra ${p.r}`, 'ta') + K.l(12, 92, 328, 92, 'lm');
      for (let k = 0; k <= p.max; k += 10) h += K.l(X(k), 86, X(k), 98, 'lm') + K.t(X(k), 114, k, 's tm');
      h += K.c(X(v.n), 92, 6, 'fA') + K.t(Math.max(24, Math.min(316, X(v.n))), 50, n, 'b ta') + K.l(X(v.n), 56, X(v.n), 84, 'la');
      if (f > 0) {
        const hasta = Math.min(1, f) * q;
        for (let k = 0; k < Math.floor(hasta); k++) h += `<path class="xl lg" d="M${K.n(X(k * p.d))} 90 Q${K.n(X((k + 0.5) * p.d))} 66 ${K.n(X((k + 1) * p.d))} 90"/>`;
        if (f >= 1) h += K.l(X(q * p.d), 80, X(n), 80, 'lf gr') + K.t(170, 136, `${n} ÷ ${p.d}: da ${q} y sobra ${r}`, `s ${bien ? 'to' : 'tf'}`);
      }
      return h;
    },
    aviso(v, p) {
      if (v.n === p.d * p.c) return `Ahí caben ${p.c} grupos de ${p.d}, pero no sobra nada. Faltan los que sobraron.`;
      return `El ${v.n} entre ${p.d} da ${Math.floor(v.n / p.d)} y sobra ${v.n % p.d}: no es lo que dice la pista.`;
    },
    bien: (v, p) => `${p.c} grupos de ${p.d} son ${p.c * p.d}, y ${p.r} que sobran: ${v.n}.`,
  });

  rotula('op-division-larga', {
    slots: () => [[190, 66], [276, 66], [104, 114], [190, 114], [276, 114], [104, 162], [190, 162], [276, 162]].map(([x, y]) => ({ x, y, w: 54, h: 38 })),
    alto: () => 188, texto: p => `$${p.D} \\div ${p.d} = ${p.metas[0]}${p.metas[3]}${p.metas[6]}$`,
    fondo: (K, p, f) => K.t(34, 20, `${p.D} ÷ ${p.d}`, 'ta', 'start') + K.t(104, 38, 'reparto', 's tm') + K.t(190, 38, 'a cada uno', 's tm') + K.t(276, 38, 'sobra', 's tm')
      + ['cent.', 'dec.', 'unid.'].map((t, i) => K.t(36, 71 + i * 48, t, 's tm')).join('') + K.t(104, 72, String(p.D)[0], 'b') + K.f(f, K.ar(252, 80, 132, 98, 'la') + K.ar(252, 128, 132, 146, 'la')),
  });

  XG.renglones('op-que-sobra', { w: 64, x: 292 }); ariGuia('op-que-sobra', 'rotula');

  tiros('op-saltos-resto', {
    perilla: () => ({ et: 'Saltos', min: 0, max: 12, cara: v => `${v}`, lee: v => `${v} ${v === 1 ? 'salto' : 'saltos'}` }), meta: t => Math.floor(t.D / t.d), alto: 150, ms: 1700,
    dib(t, v, K, p, f) {
      const X = q => 18 + q / (t.D * 1.2) * 300, y = 96, m = Math.floor(t.D / t.d);
      let h = K.t(18, 22, `saltos de ${t.d}`, 'ta', 'start') + K.t(322, 22, `meta: ${t.D}`, 'tg', 'end') + K.l(10, y, 330, y, 'lm') + K.c(X(0), y, 5, 'fA') + K.t(X(0), y + 28, 0, 's') + K.l(X(t.D), 44, X(t.D), y + 8, 'lg gr') + K.t(X(t.D), y + 28, t.D, 's tg');
      if (v != null) {
        const hasta = v * f;
        for (let k = 0; k < Math.ceil(hasta); k++) {
          const a = X(k * t.d), b = X(Math.min(k + 1, hasta) * t.d);
          h += `<path class="xl ${(k + 1) * t.d > t.D ? 'lf' : 'la'}" d="M${K.n(a)} ${y - 2} Q${K.n((a + b) / 2)} ${y - 40} ${K.n(b)} ${y - 2}"/>`;
        }
        if (f >= 1) h += K.t(170, 146, v === m ? `sobran ${t.D - m * t.d}` : `llegas a ${v * t.d}`, `s ${v === m ? 'to' : 'tf'}`) + (v === m ? K.l(X(m * t.d), y, X(t.D), y, 'lo gr') : '');
      }
      return h;
    },
    falla: (t, v) => (v * t.d > t.D ? `${v} saltos de ${t.d} llegan a ${v * t.d}: se pasan de ${t.D}.` : `Quedan ${t.D - v * t.d} hasta ${t.D}: todavía cabe otro salto de ${t.d}.`),
    cuenta: t => `$${t.D} = ${t.d} \\times ${Math.floor(t.D / t.d)} + ${t.D % t.d}$`, pie: 'Estira los saltos que caben y suelta.',
  });

  // ================================================================================================== el orden de las operaciones
  const esOp = t => '+−×÷'.includes(t);
  // Posición de cada trozo de la cuenta: los signos son más anchos porque se tocan.
  const fila = p => {
    const t = p.expr.split(' '), w = t.map(x => (esOp(x) ? 44 : x.length > 1 ? 30 : 22)), total = w.reduce((a, b) => a + b, 0);
    let x = 170 - total / 2;
    return t.map((s, i) => { const c = x + w[i] / 2; x += w[i]; return { s, x: R(c) }; });
  };
  const signos = p => fila(p).filter(t => esOp(t.s));
  marca('op-primero-toca', {
    sitios: p => signos(p).map(t => ({ x: t.x, y: 62, w: 38, h: 44 })), cara: (K, p, i) => K.t(signos(p)[i].x, 69, signos(p)[i].s, 'b ta'), alto: () => 100,
    nombre: (p, i) => `signo ${i + 1}: ${signos(p)[i].s}`,
    fondo: (K, p) => K.t(170, 20, '¿Cuál signo se hace primero?', 's tm') + fila(p).filter(t => !esOp(t.s)).map(t => K.t(t.x, 69, t.s, 'b')).join(''),
    sol: p => p.va, aviso(on, p) { const i = on.findIndex((x, k) => x && !p.va.includes(k)); return i < 0 ? 'Falta marcar el signo que va primero.' : p.mira[i]; },
    bien: p => p.ok, pie: 'Toca un solo signo.',
    texto(p) {
      const t = p.expr.split(' '), donde = t.map((x, j) => j).filter(j => esOp(t[j]));
      return `Primero ${p.va.map(k => t.slice(donde[k] - 1, donde[k] + 2).join(' ')).join(', ')}`;
    },
  });

  XG.renglones('op-por-capas', { w: 156, x: 240, y0: 74, fondo: (K, p) => K.t(170, 28, p.expr, 'b ta') }); ariGuia('op-por-capas', 'rotula');

  const calc = (nums, ops) => {
    const n = [nums[0]], s = [];
    ops.forEach((o, i) => { const b = nums[i + 1]; if (o === '×') n.push(n.pop() * b); else if (o === '÷') n.push(n.pop() / b); else { s.push(o); n.push(b); } });
    return n.slice(1).reduce((a, b, i) => (s[i] === '+' ? a + b : a - b), n[0]);
  };
  rotula('op-signos-recibo', {
    slots: () => [{ x: 170, y: 48, w: 46, h: 40 }, { x: 102, y: 116, w: 46, h: 40 }, { x: 214, y: 116, w: 46, h: 40 }], alto: () => 176,
    texto: p => `$${mt(p.paga)} - (${p.n} \\times ${mt(p.precio)} + ${mt(p.extra)}) = ${mt(p.paga - p.n * p.precio - p.extra)}$`,
    fondo: (K, p, f) => K.t(110, 54, mil(p.paga), 'b') + K.t(204, 54, '(lo de abajo)', 's tm', 'start') + K.t(46, 123, '(', 'B') + K.t(64, 122, p.n, 'b') + K.t(158, 122, mil(p.precio), 'b') + K.t(274, 122, mil(p.extra), 'b') + K.t(312, 123, ')', 'B')
      + K.t(170, 20, 'la devuelta', 's tm') + K.f(f, K.t(170, 166, `queda ${mil(p.paga - p.n * p.precio - p.extra)}`, 'ta')),
  });

  figura('op-baldosas-potencia', {
    ini: () => ({ s: 1 }), manijas: () => [{ k: 's', min: 1, max: 10, paso: 1, et: 'lado del cuadrado' }],
    ok: (v, p) => v.s * v.s === p.n, sol: p => ({ s: Math.round(Math.sqrt(p.n)) }),
    texto: p => `$${p.tex} = ${p.n} = ${Math.round(Math.sqrt(p.n))}^2$`, alto: () => 222, ms: 1200, pie: 'Mueve el lado.',
    dib(v, K, p, f) {
      const s = R(v.s), x0 = 170 - s * 6.5, bien = s * s === p.n;
      let h = K.t(170, 16, `baldosas: ${p.cuenta}`, 'ta');
      for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) h += K.r(x0 + i * 13, 26 + j * 13, 11, 11, f > 0.5 ? (bien ? 'fo' : 'ff') : 'fa', 2);
      return h + K.f(f * 2 - 1, K.t(326, 44, `${s} × ${s}`, 's', 'end') + K.t(326, 64, `= ${s * s}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `$${v.s} \\times ${v.s}$`,
    aviso: (v, p) => p.trampas?.[v.s] || `Con lado ${v.s} van ${v.s * v.s} baldosas: ${v.s * v.s > p.n ? 'quedarían huecos sin llenar' : 'sobrarían baldosas'}.`,
    bien: (v, p) => `La cuenta da ${p.n}, y un cuadrado de lado ${v.s} usa ${v.s} × ${v.s} = ${p.n}.`,
  });

  rotula('op-pon-signos', {
    slots: () => [60, 134, 208].map(x => ({ x, y: 62, w: 40, h: 42 })), alto: () => 128,
    texto: p => `$${p.nums.map((n, i) => `${i ? ` ${{ '+': '+', '−': '-', '×': '\\times', '÷': '\\div' }[p.metas[i - 1]]} ` : ''}${n}`).join('')} = ${p.meta}$`,
    bien: p => `${p.nums.map((n, i) => `${i ? ` ${p.metas[i - 1]} ` : ''}${n}`).join('')} = ${p.meta}, haciendo primero × y ÷.`,
    fondo: (K, p, f) => K.t(170, 20, `Debe dar ${p.meta}`, 'ta') + p.nums.map((n, i) => K.t(23 + i * 74, 69, n, 'b')).join('') + K.t(279, 69, '=', 'b') + K.t(312, 69, p.meta, 'b ta')
      + K.f(f, K.t(170, 112, 'primero × y ÷, después + y −', 's tm')),
    aviso(q, p) {
      const ops = q.map(l => l[0]), v = calc(p.nums, ops);
      return Number.isInteger(v) && v >= 0 ? `Así la cuenta da ${v}, y debe dar ${p.meta}. Recuerda qué se hace primero.` : `Así no sale un número natural. Debe dar ${p.meta}: prueba otro signo.`;
    },
  });

  XG.frases('op-mismo-valor'); ariGuia('op-mismo-valor', 'marca');

  tiros('op-tiro-orden', {
    perilla: () => ({ et: 'Resultado', min: 0, max: 40, cara: v => `${v}`, lee: v => `${v}` }), meta: t => t.r, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const X = q => 20 + q * 7.5, y = 104;
      let h = K.t(170, 34, t.e, 'B ta') + K.l(12, y, 328, y, 'lm');
      for (let k = 0; k <= 40; k += 5) h += K.l(X(k), y - 6, X(k), y + 6, 'lm') + K.t(X(k), y + 26, k, 's tm');
      if (v != null) {
        const x = X(0) + (X(v) - X(0)) * f, by = y - 46 * Math.sin(Math.PI * f), bien = v === t.r;
        h += K.c(x, by, 8, f >= 1 && !bien ? 'ff' : f >= 1 ? 'fo' : 'fa');
        if (f >= 1) h += K.t(170, 62, bien ? `da ${v}` : `${v} no es`, `s ${bien ? 'to' : 'tf'}`);
      }
      return h;
    },
    falla: (t, v) => t.err?.[v] || `${t.e} no da ${v}: revisa qué operación va primero.`,
    cuenta: t => `$${t.tex} = ${t.r}$`, pie: 'Estira hasta el resultado y suelta.',
  });
}
