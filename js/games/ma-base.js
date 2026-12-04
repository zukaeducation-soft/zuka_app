// Preicfes · Matemáticas · mundo icf-ma-base: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Un ambiente por lección: 1 · el edificio con sótanos, el páramo y el mar (todo vertical: arriba y abajo del cero);
// 2 · la cocina (pizza, jarras, bandejas, masa); 3 · la tienda (báscula, tirilla, etiquetas); 4 · el taller (balanzas,
// máquinas, recibos). Ninguna escena dice el resultado mientras se arma: lo muestra al comprobar o al correr.
const MABASE = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');   // en el dibujo
  const T = x => String(Math.round(x * 100) / 100);                      // en TeX
  const P = x => (x < 0 ? `(${N(x)})` : N(x));
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = t => 1 - (1 - cl(t, 0, 1)) ** 2;
  const tramo = (t, a, b) => cl((t - a) / (b - a), 0, 1);
  const guia = t => [['drag', t, { tile: '●', slot: 'ahí' }]];
  const lanzaG = t => [['fling', t, {}]];
  const bandera = (K, x, y, cls = 'fG') => K.l(x, y, x, y - 22, 'lm') + K.p([[x, y - 22], [x + 12, y - 18], [x, y - 14]], cls);
  // Los avisos de un ensayo reciben a veces el estado entero ({ v, n, hecho }) y a veces solo lo armado: se aceptan los dos.
  const suV = s => (s && s.v && typeof s.v === 'object' ? s.v : s);
  const ensayo = (name, d) => XG.ensayo(name, { ...d, ...Object.fromEntries(['resultado', 'aviso', 'bien', 'lee'].filter(k => d[k]).map(k => [k, (v, p) => d[k](suV(v), p)])) });
  const ola = (K, x0, x1, y, r, cls = 'la') => { const pts = []; for (let x = x0; x <= x1; x += 8) pts.push([x, y + Math.sin(x / 13 + r * 2.4) * 1.6]); return K.pl(pts, cls); };

  // =================================================================================== 1 · Enteros: deber y tener
  // 1.1 · El contraejemplo del frío: dos termómetros; el más frío debe tener el número (sin signo) más grande.
  const TF = { xs: [112, 228], Y: t => 124 - t * 10 };
  const termo = (K, x, Y, lo, hi, t) => K.r(x - 7, Y(hi) - 8, 14, Y(lo) - Y(hi) + 18, 'fc', 7) + K.c(x, Y(lo) + 20, 12, t < 0 ? 'fG' : 'fA')
    + K.r(x - 3.5, Math.min(Y(t), Y(lo) + 10), 7, Math.max(0, Y(lo) + 12 - Y(t)), `${t < 0 ? 'fG' : 'fA'} sn`, 3);
  XG.tacto('ciudad-mas-fria', {
    guia: guia('Sube o baja el mercurio de cada termómetro hasta armar el contraejemplo.'),
    pie: 'Mueve el mercurio de los dos termómetros.', alto: () => 248, vive: true,
    ini: () => ({ a: 2, b: 5 }),
    asas: p => ['a', 'b'].map((k, i) => ({ k, min: -p.lim, max: p.lim, paso: 1, cara: XG.asa.v, en: v => [TF.xs[i], TF.Y(v[k])], de: (x, y) => (124 - y) / 10 })),
    ok: (v, p) => v.a < v.b && v.b - v.a === p.sep && Math.abs(v.a) > Math.abs(v.b),
    sol: () => ({ a: -6, b: -1 }), texto: () => 'por ejemplo, Tunja a −6 °C y Pasto a −1 °C',
    dib(v, K, p, f, mem) {
      const { Y } = TF, r = mem.reloj || 0;
      let s = '';
      for (let i = 0; i < 12; i++) s += K.c((i * 53 + 17) % 320 + 10, (r * 14 + i * 37) % 248, 1.6, 'fM');   // nieve
      s += K.l(70, Y(0), 270, Y(0), 'lm d') + K.t(170, Y(0) - 5, '0 °C', 's tm');
      for (let t = -p.lim; t <= p.lim; t += 2) if (t) s += K.l(164, Y(t), 176, Y(t), 'lm') + K.t(170, Y(t) + 4, N(t), 's tm');
      ['Tunja', 'Pasto'].forEach((nom, i) => {
        const k = i ? 'b' : 'a', x = TF.xs[i];
        s += K.t(x, 22, nom, 's ta') + termo(K, x, Y, -p.lim, p.lim, v[k]) + K.t(x + (i ? 16 : -16), Y(v[k]) + 5, `${N(v[k])}°`, 's', i ? 'start' : 'end');
      });
      if (f) {
        const fria = v.a < v.b ? 0 : v.a > v.b ? 1 : -1;
        if (fria >= 0) s += K.f(f, K.t(TF.xs[fria], 242, 'la más fría', 's tf'));
        s += K.f(f, K.t(170, 228, `sin signo: ${Math.abs(v.a)} y ${Math.abs(v.b)}`, 's tm'));
      }
      return s;
    },
    aviso: (v, p) => (v.a >= v.b ? 'Tunja debe quedar más fría: su mercurio más abajo que el de Pasto.'
      : v.b - v.a !== p.sep ? `Quedaron a ${v.b - v.a} grados una de otra, y debían estar a ${p.sep}.`
      : `Tunja quedó más fría, pero ${Math.abs(v.a)} no es mayor que ${Math.abs(v.b)}: así Ana tendría razón. Prueba con las dos bajo cero.`),
    bien: v => `${N(v.a)} está más abajo que ${N(v.b)}: es más frío, aunque ${Math.abs(v.a)} sea mayor que ${Math.abs(v.b)}. Ana se equivocó.`,
    lee: v => `$${v.a} < ${v.b}$`,
  });

  // 1.2 · El ascensor y sus dos órdenes (cadena): primero suma un número, después resta otro que debe ser negativo.
  const AS = { top: 28, u: 12.5, x: 92, w: 48, ra: 236, rb: 292, RY: v => 116 - v * 9 };
  const piso = (f, p) => AS.top + (p.techo - f) * AS.u;
  const viaje = (v, p) => { const m = p.desde + v.a; return { m, fin: m - v.b, fuera: m < p.fondo || m > p.techo }; };
  ensayo('ascensor-ordenes', {
    guia: [['drag', 'Mueve las dos palancas del tablero y toca ▶: el ascensor cumple las dos órdenes.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma las dos órdenes con las palancas y lanza el ascensor.', alto: () => 240, ms: 2400,
    lanza: () => [316, 222],
    ini: () => ({ a: 0, b: 0 }),
    asas: () => ['a', 'b'].map(k => ({ k, min: -9, max: 9, paso: 1, cara: XG.asa.v, en: v => [k === 'a' ? AS.ra : AS.rb, AS.RY(v[k])], de: (x, y) => (116 - y) / 9 })),
    logra: (v, p) => { const r = viaje(v, p); return v.b < 0 && !r.fuera && r.fin === p.meta; },
    resultado: (v, p) => { const r = viaje(v, p); return r.fuera ? `La primera orden lo sacó del edificio: no hay piso ${N(r.m)}.` : `Pasó por el piso ${N(r.m)} y terminó en el ${N(r.fin)}${r.fin === p.meta && v.b >= 0 ? ', pero sin restar un negativo' : ''}.`; },
    sol: () => ({ a: -8, b: -1 }),
    texto: p => `sumar −8 (baja al piso ${N(p.desde - 8)}) y restar −1 (sube uno)`,
    aviso: (v, p) => `Restar un número negativo hace subir. La primera orden debe bajarlo más allá del piso ${N(p.meta)}, para que la segunda lo suba hasta allá.`,
    bien: (v, p) => { const r = viaje(v, p); return `${p.desde} + ${P(v.a)} = ${N(r.m)}; ${N(r.m)} − ${P(v.b)} = ${N(r.m)} + ${-v.b} = ${N(p.meta)}: restar una deuda sube.`; },
    lee: (v, p) => `$${p.desde} + (${v.a}) - (${v.b}) = ${viaje(v, p).fin}$`,
    dib(v, K, p, t, mem) {
      let s = K.r(20, piso(0, p) + 2, 190, piso(p.fondo, p) - piso(0, p) + 8, 'su sn', 0) + K.l(14, piso(0, p) + 2, 214, piso(0, p) + 2, 'gr');
      s += K.r(AS.x - 4, piso(p.techo, p) - 14, AS.w + 8, piso(p.fondo, p) - piso(p.techo, p) + 18, 'fc', 3);
      for (let f = p.fondo; f <= p.techo; f++) s += K.l(AS.x - 10, piso(f, p), AS.x + AS.w + 10, piso(f, p), 'ls') + K.t(AS.x - 14, piso(f, p) + 4, N(f), `s ${f ? 'tm' : 'ta'}`, 'end');
      s += K.t(206, piso(0, p) - 4, 'calle', 's tm', 'end') + K.t(206, piso(p.fondo, p) - 2, 'sótanos', 's tm', 'end');
      s += bandera(K, AS.x + AS.w + 18, piso(p.meta, p), 'fG') + K.t(AS.x + AS.w + 34, piso(p.meta, p) - 12, 'taller', 's tg', 'start');
      mem.rastros.forEach(r => { const q = viaje(r.v, p), y = piso(cl(q.fuera ? q.m : q.fin, p.fondo - 0.6, p.techo + 0.6), p); s += K.t(AS.x + AS.w + 14, y + 2, '✕', 's tf rastro'); });
      // El ascensor: quieto mientras se arma; al correr, primero la orden 1 y después la orden 2.
      const r = viaje(v, p), mc = cl(r.m, p.fondo - 0.6, p.techo + 0.6), fc = cl(r.fin, p.fondo - 0.6, p.techo + 0.6);
      const f = t <= 0 ? p.desde : t < 0.5 ? p.desde + (mc - p.desde) * ease(t / 0.5) : r.fuera ? mc : mc + (fc - mc) * ease((t - 0.5) / 0.5);
      const y = piso(f, p);
      s += K.r(AS.x + 4, y - 11, AS.w - 8, 11, t >= 1 && !r.fuera && r.fin === p.meta && v.b < 0 ? 'fo' : 'fA', 2) + K.l(AS.x + AS.w / 2, piso(p.techo, p) - 14, AS.x + AS.w / 2, y - 11, 'lm');
      if (t >= 1 && r.fuera) s += K.t(AS.x + AS.w / 2, y - 16, '¡fuera!', 's tf');
      // El tablero: dos palancas con su orden escrita (lo que armó el estudiante, nunca el piso al que llega).
      [['a', AS.ra, 'suma'], ['b', AS.rb, 'resta']].forEach(([k, x, et]) => {
        s += K.l(x, AS.RY(9), x, AS.RY(-9), 'lm gr') + K.l(x - 6, AS.RY(0), x + 6, AS.RY(0), 'lm') + K.t(x, 22, `${et} ${P(v[k])}`, 's ta');
      });
      return s + K.t(264, 226, `sale del ${N(p.desde)}`, 's tm', 'end');
    },
  });

  // 1.3 · El extracto roto: dos barras del saldo las dibujó alguien que no miró los signos. Se reparan.
  const EX = { X: [62, 132, 202, 272], Y: v => 122 - v * 8 };
  const saldos = p => p.movs.reduce((a, m) => [...a, a[a.length - 1] + m.e], [p.desde]);
  XG.tacto('extracto-roto', {
    guia: guia('Sube o baja las dos barras rotas hasta que el extracto diga la verdad.'),
    pie: 'Arrastra la punta de las dos últimas barras.', alto: () => 236,
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    asas: () => [['x', 2], ['y', 3]].map(([k, i]) => ({ k, min: -10, max: 10, paso: 1, cara: XG.asa.v, en: v => [EX.X[i], EX.Y(v[k])], de: (x, y) => (122 - y) / 8 })),
    ok: (v, p) => { const s = saldos(p); return v.x === s[2] && v.y === s[3]; },
    sol: p => { const s = saldos(p); return { x: s[2], y: s[3] }; },
    texto: p => `saldos ${saldos(p).map(N).join(', ')}`,
    dib(v, K, p, f) {
      const s0 = saldos(p), val = [s0[0], s0[1], v.x, v.y], { X, Y } = EX;
      let s = '';
      for (let q = -10; q <= 10; q += 5) s += K.l(30, Y(q), 316, Y(q), q ? 'ls' : 'lm') + K.t(26, Y(q) + 4, N(q), 's tm', 'end');
      ['inicio', ...p.movs.map(m => m.t)].forEach((et, i) => { s += K.t(X[i], 26, et, `s ${i >= 2 ? 'tg' : 'tm'}`); });
      s += K.pl(val.map((q, i) => [X[i], Y(q)]), 'lm d');
      val.forEach((q, i) => {
        const roto = i >= 2;
        s += K.r(X[i] - 17, Math.min(Y(0), Y(q)), 34, Math.abs(Y(q) - Y(0)), q < 0 ? 'fg' : 'fa', 2);
        if (!roto || f) s += K.f(roto ? f : 1, K.t(X[i], q < 0 ? Y(q) + 16 : Y(q) - 6, N(q), `s ${roto ? (q === s0[i] ? 'to' : 'tf') : ''}`));
      });
      return s + K.t(170, 228, 'saldo en miles, después de cada movimiento', 's tm');
    },
    aviso: (v, p) => { const s = saldos(p); return v.x !== s[2] ? `${p.movs[1].t} quita una deuda: el saldo sube desde ${N(s[1])}, no baja.` : `La última barra sale de la anterior: ${p.movs[2].t} baja desde ${N(v.x)}.`; },
    bien: (v, p) => { const s = saldos(p); return `${N(s[1])} ${p.movs[1].t} = ${N(s[2])} (restar una deuda sube) y ${N(s[2])} ${p.movs[2].t} = ${N(s[3])}.`; },
    vivo: (v, p) => `$${p.desde} \\to ${saldos(p)[1]} \\to ${v.x} \\to ${v.y}$`,
  });

  // 1.4 · La caja fuerte: tres ruedas de menor a mayor; el producto y la suma piden cosas distintas a los signos.
  const CF = { X: [104, 164, 224], Y: v => 136 - v * 16 };
  const abre = (v, p) => v.a < v.b && v.b < v.c && v.a * v.b * v.c === p.prod && v.a + v.b + v.c === p.suma;
  XG.tacto('caja-fuerte-signos', {
    guia: guia('Gira cada rueda arrastrando su perilla hacia arriba o hacia abajo.'),
    pie: 'Arrastra la perilla de cada rueda.', alto: () => 244,
    ini: () => ({ a: 1, b: 2, c: 3 }),
    asas: p => ['a', 'b', 'c'].map((k, i) => ({ k, min: p.lo, max: p.hi, paso: 1, cara: XG.asa.v, en: v => [CF.X[i] + 30, CF.Y(v[k])], de: (x, y) => (136 - y) / 16 })),
    ok: abre,
    sol: p => ({ ...p.sol }), texto: p => `${p.sol.a}, ${p.sol.b} y ${p.sol.c}`.replace(/-/g, '−'),
    dib(v, K, p, f) {
      let s = K.r(40, 34, 260, 188, 'fz', 10) + K.r(52, 46, 236, 164, 'fc', 6) + K.c(282, 56, 7, f >= 1 ? (abre(v, p) ? 'fo' : 'ff') : 'fM');
      ['a', 'b', 'c'].forEach((k, i) => {
        const x = CF.X[i], q = v[k];
        s += K.r(x - 21, 104, 42, 64, 'fc', 6) + K.l(x - 21, 120, x + 21, 120, 'ls') + K.l(x - 21, 152, x + 21, 152, 'ls');
        if (q < p.hi) s += K.t(x, 116, N(q + 1), 's tm');
        s += K.t(x, 144, N(q), `b ${q < 0 ? 'tg' : 'ta'}`);
        if (q > p.lo) s += K.t(x, 166, N(q - 1), 's tm');
        s += K.l(x + 30, CF.Y(p.hi), x + 30, CF.Y(p.lo), 'lm');
        if (i < 2) s += K.t(x + 30 + 14, 88, '<', 's tm');
      });
      s += K.t(170, 66, 'de menor a mayor', 's tm');
      if (f) {
        const pr = v.a * v.b * v.c, su = v.a + v.b + v.c;
        s += K.f(f, K.t(170, 238, `producto ${N(pr)} · suma ${N(su)}`, `s ${pr === p.prod && su === p.suma ? 'to' : 'tf'}`));
      }
      return s;
    },
    aviso: v => { const neg = ['a', 'b', 'c'].filter(k => v[k] < 0).length; return !(v.a < v.b && v.b < v.c) ? 'Las ruedas deben quedar de menor a mayor, de izquierda a derecha.' : `Con ${neg} ${neg === 1 ? 'signo menos' : 'signos menos'} el producto es ${N(v.a * v.b * v.c)} y la suma ${N(v.a + v.b + v.c)}.`; },
    bien: (v, p) => `${P(v.a)} · ${P(v.b)} · ${P(v.c)} = ${p.prod} (dos signos menos) y ${N(v.a)} + ${P(v.b)} + ${N(v.c)} = ${N(p.suma)}: los negativos pesan más en la suma.`,
    vivo: v => `$(${v.a})(${v.b})(${v.c})$`,
    lee: v => `$(${v.a})(${v.b})(${v.c}) = ${v.a * v.b * v.c}$`,
  });

  // 1.5 · El tanque que baja: se busca la hora (pasada) en que el agua estaba más arriba. El agua no se mueve hasta comprobar.
  const TQ = { x: 50, w: 100, y0: 124, u: 4, X: t => 170 + t * 21 };
  XG.tacto('tanque-del-pasado', {
    guia: guia('Arrastra el reloj por la línea del tiempo: a la izquierda, antes de ahora.'),
    pie: 'Arrastra el reloj por la línea del tiempo.', alto: () => 250, vive: true, ms: 1800,
    ini: () => ({ t: 0 }),
    asas: p => [{ k: 't', min: p.lo, max: p.hi, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [TQ.X(v.t), 224], de: x => (x - 170) / 21 }],
    ok: (v, p) => p.r * v.t === p.meta, sol: p => ({ t: p.meta / p.r }), texto: p => `hace ${-p.meta / p.r} horas`,
    dib(v, K, p, f, mem) {
      const { x, w, y0, u } = TQ, nivel = p.r * v.t * ease(f), yN = y0 - nivel * u, r = mem.reloj || 0;
      let s = K.r(x, 24, w, 186, 'fc', 4);
      s += K.r(x + 2, yN, w - 4, 208 - yN, 'ag sn', 2) + ola(K, x + 4, x + w - 4, yN, r);
      for (let c = -18; c <= 18; c += 6) s += K.l(x + w, y0 - c * u, x + w + 8, y0 - c * u, 'lm') + K.t(x + w + 12, y0 - c * u + 4, c ? `${c > 0 ? '+' : ''}${N(c)}` : '0 ahora', `s ${c ? 'tm' : 'ta'}`, 'start');
      s += K.l(x - 6, y0 - p.meta * u, x + w + 4, y0 - p.meta * u, 'lg d') + K.t(x - 8, y0 - p.meta * u + 4, '¿cuándo?', 's tg', 'end');
      s += K.t(262, 50, `baja ${-p.r} cm`, 's ta') + K.t(262, 66, 'cada hora', 's ta');
      s += K.l(TQ.X(p.lo) - 6, 224, TQ.X(p.hi) + 6, 224, 'lm');
      for (let t = p.lo; t <= p.hi; t++) s += K.l(TQ.X(t), 220, TQ.X(t), 228, t ? 'lm' : 'la gr') + (t % 2 ? '' : K.t(TQ.X(t), 244, N(t), `s ${t ? 'tm' : 'ta'}`));
      s += K.t(TQ.X(p.lo), 212, 'antes', 's tm', 'start') + K.t(TQ.X(p.hi), 212, 'después', 's tm', 'end');
      if (f) s += K.f(f, K.t(x + w / 2, Math.max(36, yN - 8), `${nivel >= 0 ? '+' : ''}${N(Math.round(nivel))} cm`, `s ${p.r * v.t === p.meta ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => `En ${N(v.t)} horas el cambio es ${N(p.r)} · ${P(v.t)} = ${N(p.r * v.t)} cm. ${v.t >= 0 ? 'Hacia adelante el agua sigue bajando: más arriba estuvo antes.' : 'Cuenta otra vez cuántas horas hacia atrás.'}`,
    bien: (v, p) => `${P(p.r)} · ${P(v.t)} = +${p.meta}: hace ${-v.t} horas el agua estaba ${p.meta} cm más arriba. Negativo por negativo da positivo.`,
    lee: (v, p) => `$(${p.r}) \\cdot (${v.t}) = ${p.r * v.t}$`,
  });

  // 1.6 · El buzo y la cometa: una sola cuerda pasa por el bote; dos condiciones a la vez.
  const BC = { Y: h => 118 - h * 8 };
  XG.tacto('buzo-y-cometa', {
    guia: guia('Sube la cometa y baja al buzo: los dos cuelgan del mismo bote.'),
    pie: 'Arrastra la cometa y el buzo.', alto: () => 236, vive: true,
    ini: () => ({ c: 3, d: -2 }),
    asas: () => [{ k: 'c', min: 1, max: 12, paso: 1, cara: XG.asa.v, en: v => [224, BC.Y(v.c)], de: (x, y) => (118 - y) / 8 },
      { k: 'd', min: -12, max: -1, paso: 1, cara: XG.asa.v, en: v => [118, BC.Y(v.d)], de: (x, y) => (118 - y) / 8 }],
    ok: (v, p) => v.c - v.d === p.cuerda && -v.d === p.veces * v.c,
    sol: p => { const c = p.cuerda / (1 + p.veces); return { c, d: -p.veces * c }; },
    texto: p => { const c = p.cuerda / (1 + p.veces); return `la cometa a ${c} m y el buzo a −${p.veces * c} m`; },
    dib(v, K, p, f, mem) {
      const { Y } = BC, r = mem.reloj || 0;
      let s = K.r(0, 118, 340, 118, 'ag sn', 0) + ola(K, 0, 340, 118, r, 'la');
      for (let h = -12; h <= 12; h += 4) s += K.l(30, Y(h), 36, Y(h), 'lm') + K.t(26, Y(h) + 4, N(h), `s ${h ? 'tm' : 'ta'}`, 'end');
      s += K.p([[150, 112], [192, 112], [184, 124], [158, 124]], 'fz') + K.l(170, 112, 170, 96, 'lm');
      s += K.l(176, 100, 224, Y(v.c), 'lm') + K.p([[224, Y(v.c) - 13], [234, Y(v.c)], [224, Y(v.c) + 13], [214, Y(v.c)]], 'fF');
      s += K.pl([[224, Y(v.c) + 13], [222 + Math.sin(r * 3) * 4, Y(v.c) + 24], [226 + Math.sin(r * 3 + 1) * 4, Y(v.c) + 34]], 'lf');
      s += K.l(160, 124, 118, Y(v.d) - 10, 'lm') + K.c(118, Y(v.d) - 6, 5, 'fk') + K.r(112, Y(v.d) - 1, 12, 12, 'fk', 4);
      s += K.t(250, 228, `cuerda de ${p.cuerda} m en total`, 's tm');
      if (f) s += K.f(f, K.t(248, Y(v.c) + 4, `${N(v.c)} m`, 's ta', 'start') + K.t(96, Y(v.d) + 4, `${N(v.d)} m`, 's tg', 'end') + K.t(280, 150, `${N(v.c)} − ${P(v.d)} = ${N(v.c - v.d)}`, `s ${v.c - v.d === p.cuerda ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => (v.c - v.d !== p.cuerda ? `De ${N(v.d)} a ${N(v.c)} hay ${N(v.c - v.d)} m de cuerda, y son ${p.cuerda}: arriba y abajo del cero, las distancias se suman.` : `La cuerda sirve, pero el buzo está a ${-v.d} m de hondo y debía estar al doble de la altura de la cometa.`),
    bien: (v, p) => `${N(v.c)} − ${P(v.d)} = ${N(v.c)} + ${-v.d} = ${p.cuerda} m, y ${-v.d} es el doble de ${v.c}.`,
  });

  // 1.7 · En movimiento: del objeto de arriba al de abajo, se suelta el cable del largo justo.
  const BY = { Y: h => 120 - h * 7, x: 200 };
  XG.suelta('boya-y-ancla', {
    guia: lanzaG('Saca el cable del carrete hasta el largo justo y suelta.'),
    alto: 256, ms: 1500, pie: 'Saca el cable y suelta.',
    asa: () => ({ min: 1, max: 24, paso: 1, ini: 1, cara: XG.asa.h, en: L => [40 + L * 11, 238], de: px => (px - 40) / 11 }),
    meta: t => t.a - t.b,
    dib(t, L, K, p, f) {
      const { Y, x } = BY, meta = t.a - t.b, e = ease(f);
      let s = K.r(0, 120, 340, 100, 'ag sn', 0) + ola(K, 0, 340, 120, 0.4, 'la');
      for (let h = -14; h <= 14; h += 7) s += K.l(30, Y(h), 36, Y(h), 'lm') + K.t(26, Y(h) + 4, N(h), `s ${h ? 'tm' : 'ta'}`, 'end');
      s += K.r(x - 12, Y(t.a) - 8, 24, 10, 'fz', 4) + K.t(x + 18, Y(t.a), `${t.na} ${N(t.a)} m`, 's', 'start');
      s += K.r(x - 10, Y(t.b) - 4, 20, 10, 'fG', 4) + K.t(x + 18, Y(t.b) + 5, `${t.nb} ${N(t.b)} m`, 's', 'start');
      if (f) {
        const y1 = Y(t.a) + 2 + L * 7 * e, fin = f >= 1;
        s += `<line class="xl ${fin ? (L === meta ? 'lo' : 'lf') : 'la'}" x1="${K.n(x)}" y1="${K.n(Y(t.a) + 2)}" x2="${K.n(x)}" y2="${K.n(y1)}" style="stroke-width:3"/>`;
        if (fin) s += K.t(x - 14, (Y(t.a) + y1) / 2, `${L} m`, `s ${L === meta ? 'to' : 'tf'}`, 'end');
      } else {
        s += K.r(24, 230, 16, 16, 'fz', 8) + K.l(40, 238, 40 + L * 11, 238, 'la gr');
        for (let k = 1; k <= 24; k++) s += K.l(40 + k * 11, 244, 40 + k * 11, 244 + (k % 5 ? 2 : 6), 'lm');
        s += K.t(Math.min(306, 40 + L * 11), 224, `${L} m`, 's ta');
      }
      return s;
    },
    falla: (t, L) => `Un cable de ${L} m quedó ${L > t.a - t.b ? 'largo' : 'corto'}. ${t.a > 0 && t.b < 0 ? 'Uno está arriba del agua y otro abajo: las dos distancias al cero se juntan.' : 'Los dos están del mismo lado del cero: se cuenta solo lo que los separa.'}`,
    cuenta: t => `$${t.a} - (${t.b}) = ${t.a - t.b}$`,
  });

  // =================================================================================== 2 · Fracciones con barras
  // 2.1 · La pizza para dos: se corta en tajadas iguales y cada uno recibe justo lo que pidió.
  const PZ = { x: 140, y: 116, r: 78 };
  const enPizza = (th, rr = PZ.r + 16) => [PZ.x + rr * Math.sin(th * Math.PI / 180), PZ.y - rr * Math.cos(th * Math.PI / 180)];
  const angPizza = (x, y) => ((Math.atan2(x - PZ.x, PZ.y - y) * 180 / Math.PI) + 360) % 360;
  const rebanada = (K, a, b, cls) => (b - a < 0.5 ? '' : K.sec(PZ.x, PZ.y, PZ.r - 6, 90 - b, 90 - a, cls));
  const repartida = (v, p) => v.a > 0 && v.b > 0 && v.a * p.fa[1] === v.n * p.fa[0] && v.b * p.fb[1] === v.n * p.fb[0];
  XG.tacto('pizza-para-dos', {
    guia: [['slide', 'Sube la perilla del cuchillo para cortar más tajadas.', { vert: true }], ['drag', 'Arrastra por el borde para servirle a Ana y después a Beto.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corta la pizza y arrastra por el borde para servir.', alto: () => 236,
    ini: () => ({ n: 4, a: 1, b: 1 }),
    asas: p => [
      { k: 'n', min: 2, max: p.max, paso: 1, cara: XG.asa.v, en: v => [300, 214 - (v.n - 2) * 16], de: (x, y) => 2 + (214 - y) / 16, limita: v => v.a + v.b <= v.n },
      { k: 'a', min: 0, max: p.max, paso: 1, en: v => enPizza(v.a * 360 / v.n), de: (x, y, v) => angPizza(x, y) / (360 / v.n), limita: v => v.a + v.b <= v.n },
      { k: 'b', min: 0, max: p.max, paso: 1, en: v => enPizza((v.a + v.b) * 360 / v.n), de: (x, y, v) => angPizza(x, y) / (360 / v.n) - v.a, limita: v => v.a + v.b <= v.n }],
    ok: repartida,
    sol: p => ({ n: p.max, a: p.max * p.fa[0] / p.fa[1], b: p.max * p.fb[0] / p.fb[1] }),
    texto: p => `${p.max} tajadas: ${p.max * p.fa[0] / p.fa[1]} para Ana y ${p.max * p.fb[0] / p.fb[1]} para Beto`,
    dib(v, K, p, f) {
      const g = 360 / v.n;
      let s = K.c(PZ.x, PZ.y, PZ.r, 'fg') + K.c(PZ.x, PZ.y, PZ.r - 6, 'fc');
      s += rebanada(K, 0, v.a * g, 'fA') + rebanada(K, v.a * g, (v.a + v.b) * g, 'ff');
      for (let i = 0; i < v.n; i++) { const [x, y] = enPizza(i * g, PZ.r); s += K.l(PZ.x, PZ.y, x, y, 'lm'); }
      s += K.t(244, 30, `Ana pide ${p.fa[0]}/${p.fa[1]}`, 's ta', 'start') + K.t(244, 48, `Beto pide ${p.fb[0]}/${p.fb[1]}`, 's tf', 'start');
      s += K.l(300, 214, 300, 214 - (p.max - 2) * 16, 'lm gr') + K.t(300, 232, `${v.n} tajadas`, 's tm');
      if (f) s += K.f(f, K.t(244, 76, `Ana ${v.a}/${v.n}`, `s ${v.a * p.fa[1] === v.n * p.fa[0] ? 'to' : 'tf'}`, 'start') + K.t(244, 94, `Beto ${v.b}/${v.n}`, `s ${v.b * p.fb[1] === v.n * p.fb[0] ? 'to' : 'tf'}`, 'start'));
      return s;
    },
    aviso: (v, p) => (v.n % p.fa[1] || v.n % p.fb[1] ? `Con ${v.n} tajadas iguales no se puede dar justo ${p.fa[0]}/${p.fa[1]} y justo ${p.fb[0]}/${p.fb[1]}: el número de tajadas debe servir para los dos.` : `Las tajadas sirven, pero Ana tiene ${v.a}/${v.n} y Beto ${v.b}/${v.n}.`),
    bien: (v, p) => `${v.n} tajadas sirven para los dos: Ana ${v.a}/${v.n} = ${p.fa[0]}/${p.fa[1]} y Beto ${v.b}/${v.n} = ${p.fb[0]}/${p.fb[1]}.`,
  });

  // 2.2 · La jarra que se completa: ya hay leche; se escoge el vasito y cuántos echar hasta el vaso justo.
  const JC = { x: 200, w: 80, base: 206, V: 150 };
  const nivelJ = (v, p) => p.ya[0] / p.ya[1] + v.c / v.n;
  ensayo('jarra-completa', {
    guia: [['drag', 'Cambia el tamaño del vasito y cuántos echas; toca ▶ para servir.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge el vasito y cuántos echar; después sirve.', alto: () => 250, ms: 2200, lanza: () => [312, 226],
    ini: () => ({ n: 2, c: 1 }),
    asas: p => [{ k: 'n', min: 2, max: p.nmax, paso: 1, cara: XG.asa.v, en: v => [66, JC.base - JC.V / v.n], de: (x, y) => JC.V / Math.max(1, JC.base - y) },
      { k: 'c', min: 1, max: p.cmax, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [28 + v.c * 20, 226], de: x => (x - 28) / 20 }],
    logra: (v, p) => v.c * p.ya[1] === v.n * (p.ya[1] - p.ya[0]),
    resultado: (v, p) => { const q = nivelJ(v, p); return `Con ${v.c} ${v.c === 1 ? 'vasito' : 'vasitos'} de 1/${v.n} la jarra ${Math.abs(q - 1) < 1e-9 ? 'quedó justa' : q > 1 ? 'se rebosó' : 'quedó por debajo del vaso'}.`; },
    sol: p => ({ n: p.ya[1], c: p.ya[1] - p.ya[0] }),
    texto: p => `${p.ya[1] - p.ya[0]} vasitos de 1/${p.ya[1]}`,
    aviso: (v, p) => `Ya hay ${p.ya[0]}/${p.ya[1]}: falta lo que completa el vaso. ¿Con qué vasito se puede medir justo esa parte?`,
    bien: (v, p) => `${v.c} vasitos de 1/${v.n} son ${v.c}/${v.n}; con lo que había: ${p.ya[0]}/${p.ya[1]} + ${v.c}/${v.n} = 1 vaso.`,
    lee: v => `$${v.c} \\cdot \\tfrac{1}{${v.n}} = \\tfrac{${v.c}}{${v.n}}$`,
    dib(v, K, p, t, mem) {
      const { x, w, base, V } = JC, top = base - V * 1.2, ya = p.ya[0] / p.ya[1], q = ya + (v.c / v.n) * ease(t), y = Math.max(top, base - q * V);
      let s = K.r(x, top, w, base - top, 'fc', 4) + K.r(x + 2, y, w - 4, base - y, 'ag sn', 2);
      if (q > 1.2 && t > 0) s += K.c(x + w + 6, top + 10, 3, 'ag') + K.c(x + w + 10, top + 26, 2.5, 'ag');
      s += K.l(x - 8, base - V, x + w + 8, base - V, 'lg d') + K.t(x + w / 2, top - 6, 'el vaso llega a la raya', 's tg');
      s += K.l(x - 6, base - ya * V, x, base - ya * V, 'lm') + K.t(x - 8, base - ya * V + 4, `leche ${p.ya[0]}/${p.ya[1]}`, 's tm', 'end');
      mem.rastros.forEach(r => { const yy = Math.max(top, base - nivelJ(r.v, p) * V); s += K.l(x + 4, yy, x + w - 4, yy, 'lf d rastro'); });
      // El vasito (a la misma escala que la jarra) y cuántos se echan.
      const hv = V / v.n;
      s += K.r(42, base - hv, 48, hv, 'fa', 3) + K.t(66, base + 14, `vasito de 1/${v.n}`, 's ta');
      if (t > 0 && t < 1) s += K.l(92, base - hv + 4, x + 4, Math.max(top, y) + 2, 'la d');
      s += K.l(48, 236, 28 + p.cmax * 20, 236, 'lm');
      for (let c = 1; c <= p.cmax; c++) s += K.t(28 + c * 20, 248, c, 's tm');
      return s;
    },
  });

  // 2.3 · Cucharadas exactas: tres cucharas de tamaños distintos; la taza solo se llena al comprobar.
  const CU = { X: [48, 108, 168], base: 196, h: 30, tx: 230, tw: 80, tb: 200, V: 150 };
  const lleva = (v, p) => p.cuch.reduce((a, d, i) => a + v['xyz'[i]] / d, 0);
  XG.tacto('cucharadas-exactas', {
    guia: guia('Sube la pila de cada cuchara para echar más cucharadas de ese tamaño.'),
    pie: 'Arrastra cada pila de cucharadas.', alto: () => 238,
    ini: () => ({ x: 1, y: 0, z: 0 }),
    asas: () => ['x', 'y', 'z'].map((k, i) => ({ k, min: 0, max: 3, paso: 1, cara: XG.asa.v, en: v => [CU.X[i], CU.base - v[k] * CU.h], de: (x, y) => (CU.base - y) / CU.h })),
    ok: (v, p) => Math.abs(lleva(v, p) - p.meta[0] / p.meta[1]) < 1e-9,
    sol: p => ({ ...p.sol }), texto: p => p.cuch.map((d, i) => `${p.sol['xyz'[i]]} de 1/${d}`).join(', '),
    dib(v, K, p, f) {
      const { X, base, h, tx, tw, tb, V } = CU, q = lleva(v, p) * ease(f), meta = p.meta[0] / p.meta[1], justo = Math.abs(lleva(v, p) - meta) < 1e-9;
      let s = '';
      p.cuch.forEach((d, i) => {
        const x = X[i], k = v['xyz'[i]];
        for (let j = 0; j < k; j++) s += K.c(x, base - (j + 0.5) * h, 10 - i * 1.5, 'fg') + K.l(x + 8 - i, base - (j + 0.5) * h, x + 22 - i, base - (j + 0.5) * h - 6, 'lm');
        s += K.l(x, base + 4, x, base - 3 * h, 'ls') + K.t(x, 222, `1/${d}`, 's ta');
      });
      s += K.r(tx, tb - V, tw, V, 'fc', 4) + K.r(tx + 2, tb - Math.min(q, 1.05) * V, tw - 4, Math.min(q, 1.05) * V, 'fg sn', 2);
      s += K.l(tx - 8, tb - meta * V, tx + tw + 4, tb - meta * V, 'lg d') + K.t(tx + tw / 2, tb - meta * V - 6, `${p.meta[0]}/${p.meta[1]} de taza`, 's tg') + K.t(tx + tw / 2, 222, '1 taza', 's tm');
      if (f) s += K.f(f, K.t(tx + tw / 2, 236, justo ? 'justo' : lleva(v, p) > meta ? 'se pasó' : 'falta', `s ${justo ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => `Echaste ${p.cuch.map((d, i) => `${v['xyz'[i]]} de 1/${d}`).join(', ')}: en doceavos son ${Math.round(lleva(v, p) * 12)}/12, y la receta pide ${p.meta[0]}/${p.meta[1]}.`,
    bien: (v, p) => `En doceavos: ${p.cuch.map((d, i) => (v['xyz'[i]] ? `${v['xyz'[i]] * 12 / d}/12` : '')).filter(Boolean).join(' + ')} = ${p.meta[0]}/${p.meta[1]}.`,
    vivo: (v, p) => `$${p.cuch.map((d, i) => `${v['xyz'[i]]} \\cdot \\tfrac{1}{${d}}`).join(' + ')}$`,
  });

  // 2.4 · La bandeja de galletas: la parte de una parte, al revés. El chocolate es una fracción de la bandeja entera.
  const BJ = { x: 40, y: 40, w: 240, h: 150 };
  const chocBien = (v, p) => v.h * p.g[0] * p.choc[1] === p.d * p.g[1] * p.choc[0];
  XG.tacto('bandeja-galletas', {
    guia: guia('Sube o baja el corte que separa las galletas de chocolate.'),
    pie: 'Arrastra el corte de las galletas.', alto: () => 236,
    ini: () => ({ h: 6 }),
    asas: p => [{ k: 'h', min: 1, max: p.d, paso: 1, cara: XG.asa.v, en: v => [BJ.x + BJ.w * p.g[0] / p.g[1] + 12, BJ.y + BJ.h - v.h * BJ.h / p.d], de: (x, y) => (BJ.y + BJ.h - y) * p.d / BJ.h }],
    ok: chocBien,
    sol: p => ({ h: p.d * p.g[1] * p.choc[0] / (p.g[0] * p.choc[1]) }),
    texto: p => `${p.d * p.g[1] * p.choc[0] / (p.g[0] * p.choc[1])}/${p.d} de las galletas`,
    dib(v, K, p, f) {
      const { x, y, w, h } = BJ, gw = w * p.g[0] / p.g[1], yc = y + h - v.h * h / p.d;
      let s = K.r(x - 6, y - 6, w + 12, h + 12, 'fz', 8) + K.r(x, y, w, h, 'fc', 2) + K.r(x, y, gw, h, 'fg sn', 2) + K.r(x, yc, gw, y + h - yc, 'ff sn', 0);
      for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) s += K.c(x + 14 + i * (gw - 28) / 5, y + 18 + j * 38, 6, (y + 18 + j * 38) > yc ? 'fF' : 'fG');
      s += K.l(x, yc, x + gw, yc, 'la gr') + K.t(x + gw / 2, y - 12, 'galletas', 's tg') + K.t(x + gw + (w - gw) / 2, y - 12, 'pan', 's tm');
      s += K.t(x + w / 2, y + h + 24, `galletas: ${p.g[0]}/${p.g[1]} de la bandeja`, 's tm');
      if (f) {
        let g = '';
        for (let i = 1; i < p.g[1]; i++) g += K.l(x + i * w / p.g[1], y, x + i * w / p.g[1], y + h, 'lm d');
        const filas = p.d / p.g[1];   // la cuadrícula que muestra qué parte de la bandeja entera quedó con chocolate
        for (let j = 1; j < filas; j++) g += K.l(x, y + j * h / filas, x + w, y + j * h / filas, 'lm d');
        s += K.f(f, g + K.t(x + gw / 2, Math.max(y + 16, yc - 8), `${v.h}/${p.d} de ${p.g[0]}/${p.g[1]}`, `s ${chocBien(v, p) ? 'to' : 'tf'}`));
      }
      return s;
    },
    aviso: (v, p) => `Marcaste ${v.h}/${p.d} de las galletas: ${v.h}/${p.d} · ${p.g[0]}/${p.g[1]} = ${v.h * p.g[0]}/${p.d * p.g[1]} de la bandeja, y debía ser ${p.choc[0]}/${p.choc[1]}.`,
    bien: (v, p) => `${v.h}/${p.d} de ${p.g[0]}/${p.g[1]}: ${v.h}/${p.d} · ${p.g[0]}/${p.g[1]} = ${v.h * p.g[0]}/${p.d * p.g[1]} = ${p.choc[0]}/${p.choc[1]} de la bandeja.`,
  });

  // 2.5 · Dos jarras que valen lo mismo: la segunda, con marcas más pequeñas.
  const JI = { A: 44, B: 180, w: 70, base: 206, V: 150 };
  XG.tacto('jarras-iguales', {
    guia: [['slide', 'Sube la perilla de la derecha para poner más marcas en la jarra B.', { vert: true }], ['drag', 'Arrastra el agua de la jarra B hasta una marca.', { tile: '●', slot: 'ahí' }]],
    pie: 'Cambia las marcas de la jarra B y su agua.', alto: () => 236, vive: true,
    ini: () => ({ n: 3, k: 1 }),
    asas: () => [
      { k: 'n', min: 2, max: 12, paso: 1, cara: XG.asa.v, en: v => [300, 214 - (v.n - 2) * 16], de: (x, y) => 2 + (214 - y) / 16, limita: v => v.k <= v.n },
      { k: 'k', min: 0, max: 12, paso: 1, cara: XG.asa.v, en: v => [JI.B + JI.w / 2, JI.base - JI.V * v.k / v.n], de: (x, y, v) => (JI.base - y) / JI.V * v.n, limita: v => v.k <= v.n }],
    ok: (v, p) => v.n > p.a[1] && v.k * p.a[1] === v.n * p.a[0],
    sol: p => ({ n: p.a[1] * 2, k: p.a[0] * 2 }), texto: p => `por ejemplo, ${p.a[0] * 2} de ${p.a[1] * 2} marcas`,
    dib(v, K, p, f, mem) {
      const { A, B, w, base, V } = JI, r = mem.reloj || 0, jar = (x, n, k, et) => {
        const y = base - V * k / n;
        let s = K.r(x, base - V, w, V, 'fc', 4) + K.r(x + 2, y, w - 4, base - y, 'ag sn', 2) + (k ? ola(K, x + 4, x + w - 4, y, r + x) : '');
        for (let i = 1; i < n; i++) s += K.l(x, base - V * i / n, x + 10, base - V * i / n, 'lm');
        return s + K.t(x + w / 2, base + 18, et, 's ta');
      };
      let s = jar(A, p.a[1], p.a[0], 'jarra A') + jar(B, v.n, v.k, 'jarra B');
      s += K.l(300, 214, 300, 214 - 10 * 16, 'lm gr') + K.t(300, 232, `${v.n} marcas`, 's tm');
      if (f) s += K.f(f, K.t(A + w / 2, 40, `${p.a[0]}/${p.a[1]}`, 's') + K.t(B + w / 2, 40, `${v.k}/${v.n}`, `s ${v.k * p.a[1] === v.n * p.a[0] && v.n > p.a[1] ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => (v.n <= p.a[1] ? `La jarra B debe tener marcas más pequeñas que la A: más de ${p.a[1]} marcas.` : `${v.k}/${v.n} no es lo mismo que ${p.a[0]}/${p.a[1]}: ${v.k * p.a[1] < v.n * p.a[0] ? 'quedó menos agua' : 'quedó más agua'}.`),
    bien: (v, p) => `${v.k}/${v.n} = ${p.a[0]}/${p.a[1]}: cada marca de la A se partió en ${v.n / p.a[1]}, y por eso se toman ${v.n / p.a[1]} veces más marcas.`,
  });

  // 2.6 · El rollo de tela: se ve lo vendido; se reconstruye el rollo entero.
  const RT = { x: 30, u: 7 };
  XG.tacto('rollo-de-tela', {
    guia: guia('Estira el rollo hasta su largo completo.'),
    pie: 'Arrastra la punta del rollo.', alto: () => 210,
    ini: () => ({ L: 20 }),
    asas: p => [{ k: 'L', min: 5, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [RT.x + v.L * RT.u, 130], de: x => (x - RT.x) / RT.u }],
    ok: (v, p) => v.L * p.f[0] === p.vale * p.f[1], sol: p => ({ L: p.vale * p.f[1] / p.f[0] }), texto: p => `${p.vale * p.f[1] / p.f[0]} m`,
    dib(v, K, p, f) {
      const { x, u } = RT, part = v.L / p.f[1];
      let s = K.r(x, 56, p.vale * u, 16, 'fa', 3) + K.t(x, 46, `vendido: ${p.vale} m, que son ${p.f[0]}/${p.f[1]} del rollo`, 's ta', 'start');
      s += K.r(x, 120, v.L * u, 20, 'fg', 3);
      s += K.l(x, 170, x + p.max * u, 170, 'lm');
      for (let m = 0; m <= p.max; m++) s += K.l(x + m * u, 170, x + m * u, 170 + (m % 5 ? 3 : 7), 'lm') + (m % 10 ? '' : K.t(x + m * u, 192, m, 's tm'));
      if (f) {
        let g = '';
        for (let i = 1; i < p.f[1]; i++) g += K.l(x + i * part * u, 116, x + i * part * u, 144, 'lk');
        g += K.r(x, 120, p.f[0] * part * u, 20, 'fa sn', 0) + K.t(x + v.L * u / 2, 108, `${p.f[1]} partes de ${N(part)} m`, `s ${v.L * p.f[0] === p.vale * p.f[1] ? 'to' : 'tf'}`);
        s += K.f(f, g);
      }
      return s;
    },
    aviso: (v, p) => `Con ${v.L} m, ${p.f[0]}/${p.f[1]} del rollo serían ${N(v.L * p.f[0] / p.f[1])} m, y se vendieron ${p.vale}.`,
    bien: (v, p) => `${p.vale} m son ${p.f[0]} partes: cada parte mide ${p.vale / p.f[0]} m, y el rollo tiene ${p.f[1]} partes: ${v.L} m.`,
  });

  // 2.7 · En movimiento: cortar la masa (un metro partido en doce) con el resultado de cada cuenta.
  const MS = { x: 38, u: 22 };
  XG.suelta('corta-la-masa', {
    guia: lanzaG('Lleva el cuchillo hasta donde va el corte y suelta.'),
    alto: 214, ms: 1400, pie: 'Lleva el cuchillo y suelta.',
    asa: () => ({ min: 1, max: 12, paso: 1, ini: 1, cara: XG.asa.h, en: k => [MS.x + k * MS.u, 92], de: px => (px - MS.x) / MS.u }),
    meta: t => t.n,
    dib(t, k, K, p, f) {
      const { x, u } = MS, X = x + k * u, cae = ease(tramo(f, 0, 0.45)), va = ease(tramo(f, 0.45, 1));
      let s = K.t(170, 30, 'un metro de masa en doce partes', 's tm');
      s += K.r(X, 120, x + 12 * u - X, 30, 'fg', 4);
      s += `<g transform="translate(${K.n(-va * 6)} ${K.n(va * 46)})">${K.r(x, 120, X - x, 30, f >= 1 ? (k === t.n ? 'fo' : 'ff') : 'fg', 4)}</g>`;
      for (let i = 1; i < 12; i++) s += K.l(x + i * u, 150, x + i * u, 156, 'lm');
      s += K.t(x, 172, '0', 's tm') + K.t(x + 12 * u, 172, '1 m', 's tm');
      const ky = 60 + cae * 50;
      s += K.p([[X - 5, ky], [X + 5, ky], [X, ky + 18]], 'fz') + K.l(X, ky - 26, X, ky, 'la gr');
      if (f >= 1) s += K.t((x + X) / 2 - 6, 204, `${k}/12 de metro`, `s ${k === t.n ? 'to' : 'tf'}`);
      return s;
    },
    falla: (t, k) => `Cortaste ${k}/12 de metro. Pasa cada fracción a doceavos antes de ${t.op}.`,
    cuenta: t => `$${t.c}$`,
  });

  // =================================================================================== 3 · Decimales y el porcentaje como factor
  // 3.1 · La báscula de dos pantallas: el mismo número, dos puntos que se corren distinto.
  const BA = { x0: 170, W: 28 };
  const cifras = n => { const [e, d = ''] = String(n).split('.'); return { e, d }; };
  const pantalla = (K, n, k, y, cls) => {
    const { e, d } = cifras(n), { x0, W } = BA, celdas = [];
    for (let i = -3; i <= 4; i++) {
      const c = i <= 0 ? e[e.length - 1 + i] : d[i - 1], cero = c == null && ((i > d.length && i <= k) || (i <= -e.length && i > k));
      celdas.push({ i, c: c != null ? c : cero ? '0' : '' });
    }
    // Los ceros de la izquierda (antes de la primera cifra que no es cero y del punto) se ven apagados.
    const prim = celdas.findIndex(q => q.c && q.c !== '0');
    let s = K.r(x0 - 4 * W - 8, y - 22, 8 * W + 16, 34, 'fz', 6);
    celdas.forEach((q, j) => {
      const x = x0 + (q.i - 0.5) * W, apag = q.c === '0' && j < prim && q.i <= k;
      if (q.c) s += K.t(x, y + 4, q.c, `b ${apag ? 'tm' : cls}`);
    });
    return s;
  };
  const lugares = x => Math.round(Math.log10(x));
  XG.tacto('bascula-dos-pantallas', {
    guia: guia('Arrastra el punto de cada pantalla a la izquierda o a la derecha.'),
    pie: 'Corre el punto de cada pantalla.', alto: () => 232,
    ini: () => ({ a: 0, b: 0 }),
    asas: () => [['a', 82], ['b', 178]].map(([k, y]) => ({ k, min: -2, max: 4, paso: 1, teclaH: true, en: v => [BA.x0 + v[k] * BA.W, y + 24], de: x => (x - BA.x0) / BA.W })),
    ok: (v, p) => v.a === lugares(p.A) && v.b === lugares(p.B),
    sol: p => ({ a: lugares(p.A), b: lugares(p.B) }),
    texto: p => `${lugares(p.A)} lugares a la derecha en la primera y ${lugares(p.B)} en la segunda`,
    dib(v, K, p, f) {
      let s = K.t(170, 22, `una bolsa pesa ${p.n} kg`, 's ta');
      [['a', 82, p.ta, p.A], ['b', 178, p.tb, p.B]].forEach(([k, y, et, X]) => {
        s += K.t(170, y - 30, et, 's tm') + pantalla(K, p.n, v[k], y, 'tg') + K.c(BA.x0 + v[k] * BA.W, y + 2, 3.2, 'fA');
        if (f) { const bien = v[k] === lugares(X); s += K.f(f, K.t(318, y + 4, bien ? '✓' : '✗', `b ${bien ? 'to' : 'tf'}`)); }
      });
      return s;
    },
    aviso: (v, p) => `Por ${p.A} el punto corre tantos lugares como ceros tiene el ${p.A}; y de kilos a gramos se multiplica por ${p.B}.`,
    bien: () => 'Por 100 el punto va dos lugares a la derecha; a gramos, por 1 000, tres lugares.',
  });

  // 3.2 · La sala y la cuadrícula de cien: el mismo porcentaje, otra cantidad de sillas.
  const SC = { x: 176, y: 40, c: 14 };
  const celda = k => (k <= 0 ? [SC.x - 12, SC.y + SC.c / 2] : [SC.x + ((k - 1) % 10) * SC.c + SC.c / 2, SC.y + Math.floor((k - 1) / 10) * SC.c + SC.c / 2]);
  XG.tacto('sala-y-cien', {
    guia: guia('Arrastra por la cuadrícula: se pintan las casillas hasta donde llegues.'),
    pie: 'Pinta la cuadrícula de cien arrastrando.', alto: () => 218,
    ini: () => ({ k: 0 }),
    asas: () => [{ k: 'k', min: 0, max: 100, paso: 1, en: v => celda(v.k), de: (x, y) => { const f = cl(Math.floor((y - SC.y) / SC.c), 0, 9), c = Math.floor((x - SC.x) / SC.c); return c < 0 ? f * 10 : f * 10 + Math.min(c, 9) + 1; } }],
    ok: (v, p) => v.k * p.sillas === p.ocupadas * 100, sol: p => ({ k: p.ocupadas * 100 / p.sillas }), texto: p => `${p.ocupadas * 100 / p.sillas} casillas`,
    dib(v, K, p, f) {
      let s = K.t(80, 26, `la sala: ${p.sillas} sillas`, 's tm');
      const cols = 10, filas = p.sillas / cols;
      for (let i = 0; i < p.sillas; i++) s += K.r(18 + (i % cols) * 13, 44 + Math.floor(i / cols) * 16, 10, 12, i < p.ocupadas ? 'fA' : 'fc', 3);
      s += K.t(80, 44 + filas * 16 + 16, `${p.ocupadas} ocupadas`, 's ta');
      s += K.t(SC.x + 70, 26, 'de cada 100', 's tm');
      for (let k = 1; k <= 100; k++) { const [x, y] = celda(k); s += K.r(x - SC.c / 2 + 0.8, y - SC.c / 2 + 0.8, SC.c - 1.6, SC.c - 1.6, k <= v.k ? 'fg' : 'fc', 2); }
      s += K.t(SC.x + 70, 200, `pintaste ${v.k}`, 's tg');
      if (f) s += K.f(f, K.t(80, 160, `${p.ocupadas}/${p.sillas} = ${N(p.ocupadas / p.sillas)}`, 's') + K.t(80, 180, `= ${p.ocupadas * 100 / p.sillas} de cada 100`, `s ${v.k * p.sillas === p.ocupadas * 100 ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => (v.k === p.ocupadas ? `Pintaste ${p.ocupadas}, pero son ${p.ocupadas} de ${p.sillas}, no de 100: hay que llevarlo a «de cada 100».` : `Pintaste ${v.k} de 100; en la sala hay ${p.ocupadas} de ${p.sillas}.`),
    bien: (v, p) => `${p.ocupadas} de ${p.sillas} = ${N(p.ocupadas / p.sillas)} = ${v.k} de cada 100: el ${v.k} %.`,
  });

  // 3.3 · Las pesas decimales: décimas y centésimas de kilo, con un número fijo de pesas.
  const PS = { px: 120, py: 66, L: 86, gx: 206, cx: 256, mesa: 230 };
  ensayo('pesas-decimales', {
    guia: [['drag', 'Sube cada pila de pesas y toca ▶ para ponerlas en la balanza.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma las dos pilas de pesas y ponlas en la balanza.', alto: () => 252, ms: 2000, lanza: () => [314, 226],
    ini: () => ({ g: 0, c: 0 }),
    asas: p => [{ k: 'g', min: 0, max: 9, paso: 1, cara: XG.asa.v, en: v => [PS.gx, PS.mesa - 6 - v.g * 12], de: (x, y) => (PS.mesa - 6 - y) / 12 },
      { k: 'c', min: 0, max: p.cmax, paso: 1, cara: XG.asa.v, en: v => [PS.cx, PS.mesa - 6 - v.c * 6], de: (x, y) => (PS.mesa - 6 - y) / 6 }],
    logra: (v, p) => 10 * v.g + v.c === p.meta && v.g + v.c === p.pesas,
    resultado: (v, p) => { const d = 10 * v.g + v.c - p.meta; return `Pusiste ${((10 * v.g + v.c) / 100).toFixed(2)} kg en ${v.g + v.c} pesas: la balanza ${d === 0 ? 'quedó derecha' : d > 0 ? 'bajó hacia tus pesas' : 'bajó hacia el queso'}${d === 0 && v.g + v.c !== p.pesas ? `, pero eran ${p.pesas} pesas` : ''}.`; },
    sol: p => { const g = (p.meta - p.pesas) / 9; return { g, c: p.pesas - g }; },
    texto: p => { const g = (p.meta - p.pesas) / 9; return `${g} de 0.1 kg y ${p.pesas - g} de 0.01 kg`; },
    aviso: () => 'Una pesa de 0.1 kg vale lo mismo que diez de 0.01 kg. Si cambias una grande por diez pequeñas, el peso no cambia y hay nueve pesas más.',
    bien: (v, p) => `${v.g} · 0.1 + ${v.c} · 0.01 = ${N(v.g / 10)} + ${N(v.c / 100)} = ${(p.meta / 100).toFixed(2)} kg, con ${p.pesas} pesas.`,
    lee: v => `$${v.g} \\cdot 0.1 + ${v.c} \\cdot 0.01 = ${T((10 * v.g + v.c) / 100)}$`,
    dib(v, K, p, t, mem) {
      const d = 10 * v.g + v.c - p.meta, inc = t > 0 ? Math.sign(d) * 10 * ease(tramo(t, 0.35, 1)) : 0, a = inc * Math.PI / 180;
      const L = [PS.px - PS.L * Math.cos(a), PS.py - PS.L * Math.sin(a)], R = [PS.px + PS.L * Math.cos(a), PS.py + PS.L * Math.sin(a)];
      let s = K.p([[PS.px - 12, 150], [PS.px + 12, 150], [PS.px, PS.py + 4]], 'fz') + K.l(L[0], L[1], R[0], R[1], 'la gr');
      const plato = ([x, y], cont) => K.l(x, y, x, y + 26, 'lm') + K.r(x - 30, y + 26, 60, 6, 'fz', 3) + cont(x, y + 26);
      s += plato(L, (x, y) => K.r(x - 24, y - 16, 48, 16, 'fg', 6) + K.t(x, y - 4, `${(p.meta / 100).toFixed(2)} kg`, 's'));
      s += plato(R, (x, y) => (t > 0 ? K.r(x - 16, y - Math.min(30, v.g * 3 + v.c * 1.2) - 2, 32, Math.min(30, v.g * 3 + v.c * 1.2) + 2, 'fa', 3) : ''));
      mem.rastros.forEach((r, j) => { s += K.t(14, 180 + j * 14, `probé ${N(r.v.g)} y ${N(r.v.c)}`, 's tm rastro', 'start'); });
      // Las dos pilas sobre la mesa (se van a la balanza al lanzar).
      s += K.l(180, PS.mesa, 290, PS.mesa, 'lm');
      if (t === 0) {
        for (let i = 0; i < v.g; i++) s += K.r(PS.gx - 13, PS.mesa - 12 - i * 12, 26, 11, 'fz', 3);
        for (let i = 0; i < v.c; i++) s += K.r(PS.cx - 8, PS.mesa - 6 - i * 6, 16, 5, 'fg sn', 2);
      }
      s += K.t(PS.gx, PS.mesa + 14, '0.1 kg', 's tm') + K.t(PS.cx, PS.mesa + 14, '0.01 kg', 's tm');
      return s + K.t(PS.gx - 20, PS.mesa - 6 - v.g * 12 + 4, N(v.g), 's ta', 'end') + K.t(PS.cx + 20, PS.mesa - 6 - v.c * 6 + 4, N(v.c), 's ta', 'start');
    },
  });

  // 3.4 · El descuento que devuelve: el precio subió; ¿qué descuento lo deja como antes?
  const DD = { X: d => 40 + (d - 5) / 95 * 240 };
  ensayo('descuento-que-devuelve', {
    guia: [['slide', 'Mueve la perilla del descuento y toca ▶ para aplicarlo.', { label: 'descuento' }]],
    pie: 'Escoge el descuento y aplícalo.', alto: () => 236, ms: 1800, lanza: () => [312, 214],
    ini: () => ({ d: 5 }),
    asas: () => [{ k: 'd', min: 5, max: 100, paso: 5, teclaH: true, cara: XG.asa.h, en: v => [DD.X(v.d), 186], de: x => 5 + (x - 40) / 240 * 95 }],
    logra: (v, p) => (100 + p.sube) * (100 - v.d) === 10000,
    resultado: (v, p) => `Con ${v.d} % de descuento quedó en ${N(p.base * (1 + p.sube / 100) * (1 - v.d / 100))} mil.`,
    sol: p => ({ d: 100 * p.sube / (100 + p.sube) }), texto: p => `${100 * p.sube / (100 + p.sube)} % de descuento`,
    aviso: (v, p) => (v.d > 100 * p.sube / (100 + p.sube)
      ? 'Ese descuento quita más de lo que subió: el precio quedó por debajo del de antes. El descuento se saca del precio ya subido, que es más grande.'
      : 'Ese descuento se queda corto: el precio sigue por encima del de antes. Busca qué parte del precio subido es justo lo que subió.'),
    bien: (v, p) => `${N(p.base * (1 + p.sube / 100))} · ${N(1 - v.d / 100)} = ${p.base}: el ${v.d} % del precio subido es justo lo que subió.`,
    lee: (v, p) => `$${T(p.base * (1 + p.sube / 100))} \\cdot ${T(1 - v.d / 100)} = ${T(p.base * (1 + p.sube / 100) * (1 - v.d / 100))}$`,
    dib(v, K, p, t, mem) {
      const alto = p.base * (1 + p.sube / 100), u = 240 / alto, fin = alto * (1 - v.d / 100), ahora = alto + (fin - alto) * ease(t);
      let s = K.t(40, 28, `antes: ${p.base} mil`, 's tm', 'start') + K.r(40, 34, p.base * u, 18, 'fa', 3);
      s += K.t(40, 72, `en temporada: ${N(alto)} mil`, 's tm', 'start') + K.r(40, 78, alto * u, 18, 'fg', 3);
      s += K.l(40 + p.base * u, 26, 40 + p.base * u, 148, 'lm d');
      if (t > 0) s += K.t(40, 116, 'con tu descuento', 's tm', 'start') + K.r(40, 122, Math.max(0, ahora * u), 18, t >= 1 && Math.abs(fin - p.base) < 1e-9 ? 'fo' : 'ff', 3);
      mem.rastros.forEach(r => { const x = 40 + alto * (1 - r.v.d / 100) * u; s += K.l(x, 120, x, 142, 'lf rastro'); });
      s += K.l(40, 186, 280, 186, 'lm gr') + K.t(DD.X(v.d), 212, `− ${v.d} %`, 's ta');
      return s + K.t(40, 230, 'descuento', 's tm', 'start');
    },
  });

  // 3.5 · El arriendo de antes: subió un porcentaje y ya se sabe cuánto quedó. La barra de «después» se ve al comprobar.
  const AR = { X: m => 30 + (m - 400) * 1.4 };
  XG.tacto('arriendo-de-antes', {
    guia: guia('Estira la barra del arriendo de antes hasta su precio.'),
    pie: 'Arrastra la punta de la barra de antes.', alto: () => 222,
    ini: () => ({ a: 440 }),
    asas: () => [{ k: 'a', min: 400, max: 600, paso: 5, teclaH: true, cara: XG.asa.h, en: v => [AR.X(v.a), 84], de: x => 400 + (x - 30) / 1.4 }],
    ok: (v, p) => v.a * (100 + p.sube) === p.ahora * 100, sol: p => ({ a: p.ahora * 100 / (100 + p.sube) }), texto: p => `${p.ahora * 100 / (100 + p.sube)} mil`,
    dib(v, K, p, f) {
      const { X } = AR, despues = v.a * (1 + p.sube / 100);
      let s = K.t(30, 62, `antes: ${N(v.a)} mil`, 's ta', 'start') + K.r(30, 72, X(v.a) - 30, 24, 'fa', 3);
      s += K.t(30, 124, `después de subir ${p.sube} %`, 's tm', 'start') + K.l(X(p.ahora), 104, X(p.ahora), 164, 'lg d') + K.t(X(p.ahora), 176, `${p.ahora} mil`, 's tg');
      if (f) s += K.r(30, 132, (X(despues) - 30) * ease(f), 24, f >= 1 ? (v.a * (100 + p.sube) === p.ahora * 100 ? 'fo' : 'ff') : 'fg', 3) + K.f(f, K.t(Math.min(300, X(despues)) - 4, 149, N(despues), 's', 'end'));
      else s += K.r(30, 132, X(p.ahora) - 30, 24, 'fc d', 3) + K.t((X(p.ahora) + 30) / 2, 149, '?', 's tm');
      s += K.l(30, 192, 310, 192, 'lm');
      for (let m = 400; m <= 600; m += 20) s += K.l(X(m), 192, X(m), 192 + (m % 100 ? 4 : 8), 'lm') + (m % 50 ? '' : K.t(X(m), 214, m, 's tm'));
      return s;
    },
    aviso: (v, p) => `Si antes era ${v.a}, al subir ${p.sube} % queda en ${N(v.a * (1 + p.sube / 100))}, no en ${p.ahora}. El ${p.sube} % se saca del precio de antes, no del de ahora.`,
    bien: (v, p) => `${p.ahora} ÷ ${N(1 + p.sube / 100)} = ${v.a}, y ${v.a} · ${N(1 + p.sube / 100)} = ${p.ahora}.`,
    lee: (v, p) => `$${v.a} \\cdot ${T(1 + p.sube / 100)} = ${T(v.a * (1 + p.sube / 100))}$`,
  });

  // 3.6 · Dos alzas seguidas: el total no es la suma de los porcentajes.
  const AL = { u: 1.2, rx: v => 40 + (v - 5) * 5 };
  const alzaBien = (v, p) => v.a < v.b && (100 + v.a) * (100 + v.b) === 100 * (100 + p.total);
  ensayo('alzas-encadenadas', {
    guia: [['drag', 'Mueve las dos perillas de las alzas y toca ▶ para aplicarlas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge las dos alzas y aplícalas.', alto: () => 238, ms: 2000, lanza: () => [312, 196],
    ini: () => ({ a: 5, b: 5 }),
    asas: () => [['a', 184], ['b', 216]].map(([k, y]) => ({ k, min: 5, max: 50, paso: 5, teclaH: true, cara: XG.asa.h, en: v => [AL.rx(v[k]), y], de: x => 5 + (x - 40) / 5 })),
    logra: alzaBien,
    resultado: (v, p) => `Con ${v.a} % y luego ${v.b} %, el precio pasó de 100 a ${N((100 + v.a) * (100 + v.b) / 100)}${v.a >= v.b ? ' (y la primera alza debía ser la menor)' : ''}.`,
    sol: p => ({ ...p.sol }), texto: p => `${p.sol.a} % y después ${p.sol.b} %`,
    aviso: (v, p) => `Las alzas no se suman: la segunda se saca del precio ya subido. Multiplica los dos factores y compara con ${N(1 + p.total / 100)}.`,
    bien: (v, p) => `${N(1 + v.a / 100)} · ${N(1 + v.b / 100)} = ${N(1 + p.total / 100)}: subió ${p.total} %, no ${v.a + v.b} %.`,
    lee: v => `$${T(1 + v.a / 100)} \\cdot ${T(1 + v.b / 100)} = ${T((100 + v.a) * (100 + v.b) / 10000)}$`,
    dib(v, K, p, t, mem) {
      const { u } = AL, x0 = 30, b1 = 100 + v.a * ease(tramo(t, 0, 0.5)), b2 = (100 + v.a) * (1 + v.b / 100 * ease(tramo(t, 0.5, 1)));
      const meta = 100 + p.total;
      let s = K.t(x0, 26, 'precio: 100', 's tm', 'start') + K.r(x0, 32, 100 * u, 16, 'fa', 3);
      s += K.l(x0 + meta * u, 24, x0 + meta * u, 136, 'lg d') + K.t(x0 + meta * u, 150, `meta: +${p.total} %`, 's tg');
      if (t > 0) {
        s += K.r(x0, 62, b1 * u, 16, 'fa', 3) + K.t(x0 + 4, 74, `+${v.a} %`, 's', 'start');
        if (t > 0.5) s += K.r(x0, 92, b2 * u, 16, t >= 1 && alzaBien(v, p) ? 'fo' : 'fg', 3) + K.t(x0 + 4, 104, `+${v.b} %`, 's', 'start');
      }
      mem.rastros.forEach(r => { const x = x0 + (100 + r.v.a) * (100 + r.v.b) / 100 * u; s += K.l(x, 88, x, 112, 'lf rastro'); });
      [['a', 184, 'primera'], ['b', 216, 'segunda']].forEach(([k, y, et]) => { s += K.l(40, y, 265, y, 'lm gr') + K.t(36, y + 4, et, 's tm', 'end') + K.t(AL.rx(v[k]), y - 12, `+${v[k]} %`, 's ta'); });
      return s;
    },
  });

  // 3.7 · En movimiento: la tirilla de la caja registradora sale hasta el total justo.
  const TI = { x: 80, u: 5.5 };
  XG.suelta('tirilla-caja', {
    guia: lanzaG('Saca la tirilla hasta el total y suelta: la caja la imprime.'),
    alto: 200, ms: 1300, pie: 'Saca la tirilla y suelta.',
    asa: () => ({ min: 1, max: 40, paso: 1, ini: 1, cara: XG.asa.h, en: L => [TI.x + L * TI.u, 104], de: px => (px - TI.x) / TI.u }),
    meta: t => t.r,
    dib(t, L, K, p, f) {
      const { x, u } = TI, X = x + L * u;
      let s = K.r(14, 64, 64, 82, 'fz', 8) + K.r(22, 72, 48, 20, 'fc', 3) + K.t(46, 86, f >= 1 ? N(L) : '…', 's');
      s += K.r(x, 96, L * u, 16, 'fc', 2);
      for (let m = 5; m <= 40; m += 5) s += K.l(x + m * u, 112, x + m * u, 118, 'lm') + (m % 10 ? '' : K.t(x + m * u, 134, m, 's tm'));
      if (f >= 1) s += K.t(Math.min(X, 320), 88, `total ${L} mil`, `s ${L === t.r ? 'to' : 'tf'}`, 'end');
      for (let i = 0; i < 5 * f; i++) s += K.l(x + 6, 100 + i * 2.4, Math.min(X - 4, x + 46), 100 + i * 2.4, 'ls');
      return s + K.t(170, 170, 'miles de pesos', 's tm');
    },
    falla: (t, L) => `La tirilla marcó ${L} mil. ${t.e}`,
    cuenta: t => `$${t.c}$`,
  });

  // =================================================================================== 4 · Orden de operaciones y despeje
  const calc = (ns, os) => {
    const n = [...ns], o = [...os];
    for (let i = 0; i < o.length;) if (o[i] === '×' || o[i] === '÷') { n.splice(i, 2, o[i] === '×' ? n[i] * n[i + 1] : n[i] / n[i + 1]); o.splice(i, 1); } else i++;
    return o.reduce((a, op, i) => (op === '+' ? a + n[i + 1] : a - n[i + 1]), n[0]);
  };
  const conPar = (p, l, r) => (l < r ? calc([...p.nums.slice(0, l), calc(p.nums.slice(l, r + 1), p.ops.slice(l, r)), ...p.nums.slice(r + 1)], [...p.ops.slice(0, l), ...p.ops.slice(r)]) : calc(p.nums, p.ops));

  // 4.1 · El paréntesis que se mueve: el recibo quedó mal porque nadie puso el paréntesis donde iba.
  const PM = { X: i => 50 + i * 80 };
  XG.tacto('parentesis-movil', {
    guia: guia('Arrastra cada paréntesis por encima o por debajo de los números.'),
    pie: 'Mueve los dos paréntesis.', alto: () => 230,
    ini: p => ({ l: 0, r: p.nums.length - 1 }),
    asas: p => [{ k: 'l', min: 0, max: p.nums.length - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [PM.X(v.l) - 24, 58], de: x => (x + 24 - 50) / 80, limita: v => v.l < v.r },
      { k: 'r', min: 0, max: p.nums.length - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [PM.X(v.r) + 24, 142], de: x => (x - 24 - 50) / 80, limita: v => v.l < v.r }],
    ok: (v, p) => conPar(p, v.l, v.r) === p.meta, sol: p => ({ ...p.sol }),
    texto: p => { const q = p.nums.map(String); q[p.sol.l] = `(${q[p.sol.l]}`; q[p.sol.r] = `${q[p.sol.r]})`; return q.map((x, i) => (i ? `${p.ops[i - 1].replace('-', '−')} ${x}` : x)).join(' '); },
    dib(v, K, p, f) {
      const { X } = PM;
      let s = K.r(14, 76, 312, 48, 'fc', 8);
      p.nums.forEach((n, i) => { s += K.t(X(i), 108, N(n), 'B') + (i < p.ops.length ? K.t(X(i) + 40, 106, p.ops[i].replace('-', '−'), 'b tm') : ''); });
      const par = (x, d) => `<path class="xl la gr" d="M${K.n(x + 6 * d)} 72 Q${K.n(x - 6 * d)} 100 ${K.n(x + 6 * d)} 128"/>`;
      s += par(X(v.l) - 24, 1) + par(X(v.r) + 24, -1) + K.l(X(v.l) - 24, 58, X(v.l) - 24, 72, 'lm') + K.l(X(v.r) + 24, 128, X(v.r) + 24, 142, 'lm');
      s += K.t(170, 30, `debía dar ${p.meta}`, 's tg');
      if (f) {
        const val = conPar(p, v.l, v.r), dentro = calc(p.nums.slice(v.l, v.r + 1), p.ops.slice(v.l, v.r));
        s += K.f(Math.min(1, f * 2), K.t(170, 178, `lo de adentro: ${N(dentro)}`, 's'));
        s += K.f(Math.max(0, f * 2 - 1), K.t(170, 204, `la cuenta da ${N(val)}`, `b ${val === p.meta ? 'to' : 'tf'}`));
      }
      return s;
    },
    aviso: (v, p) => `Con el paréntesis ahí, la cuenta da ${N(conPar(p, v.l, v.r))}, y debía dar ${p.meta}.`,
    bien: (v, p) => `Lo de adentro va primero: ${N(calc(p.nums.slice(v.l, v.r + 1), p.ops.slice(v.l, v.r)))}; después lo demás, y da ${p.meta}.`,
  });

  // 4.2 · La torre de capas: se escogen dos números; la torre resuelve por capas (× y ÷ antes que la resta).
  const TC = { ax: v => 40 + (v - 10) * 11, bx: v => 40 + (v - 1) * 40 };
  const torre = (v, p) => v.a - p.k / v.b * 2;
  ensayo('torre-de-capas', {
    guia: [['drag', 'Escoge los dos números con sus perillas y toca ▶: la torre opera por capas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge los dos números y lanza la torre.', alto: () => 246, ms: 2200, lanza: () => [312, 214],
    ini: () => ({ a: 10, b: 1 }),
    asas: () => [{ k: 'a', min: 10, max: 30, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [TC.ax(v.a), 196], de: x => 10 + (x - 40) / 11 },
      { k: 'b', min: 1, max: 6, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [TC.bx(v.b), 228], de: x => 1 + (x - 40) / 40 }],
    logra: (v, p) => Math.abs(torre(v, p) - p.meta) < 1e-9,
    resultado: (v, p) => `La torre hizo ${p.k} ÷ ${v.b} × 2 = ${N(p.k / v.b * 2)} y después ${v.a} − ${N(p.k / v.b * 2)} = ${N(torre(v, p))}.`,
    sol: () => ({ a: 20, b: 4 }), texto: () => 'por ejemplo, 20 y 4',
    aviso: (v, p) => `La resta va de última: primero ${p.k} ÷ b × 2, de izquierda a derecha, y eso se le quita al primero. Busca un b que divida bien al ${p.k}.`,
    bien: (v, p) => `${p.k} ÷ ${v.b} = ${N(p.k / v.b)}, por 2 da ${N(p.k / v.b * 2)}, y ${v.a} − ${N(p.k / v.b * 2)} = ${p.meta}.`,
    lee: (v, p) => `$${v.a} - ${p.k} \\div ${v.b} \\times 2 = ${T(torre(v, p))}$`,
    dib(v, K, p, t, mem) {
      const c1 = ease(tramo(t, 0, 0.5)), c2 = ease(tramo(t, 0.5, 1)), bien = Math.abs(torre(v, p) - p.meta) < 1e-9;
      let s = K.t(170, 22, `debe dar ${p.meta}`, 's tg');
      s += K.r(150, 42, 150, 34, c1 >= 1 ? 'fg' : 'fa', 6) + K.t(225, 65, c1 > 0.5 ? N(p.k / v.b * 2) : `${p.k} ÷ ${v.b} × 2`, 'b');
      s += K.t(306, 64, '1.ª', 's tm', 'start');
      const y2 = 96 - c2 * 18;
      s += K.r(40, y2, 260, 34, c2 >= 1 ? (bien ? 'fo' : 'ff') : 'fc', 6) + K.t(90, y2 + 23, c2 > 0.5 ? N(torre(v, p)) : `${v.a} −`, 'b');
      s += K.t(306, y2 + 22, '2.ª', 's tm', 'start');
      mem.rastros.forEach((r, j) => { s += K.t(40, 148 + j * 14, `probé ${N(r.v.a)} y ${N(r.v.b)}: dio ${N(torre(r.v, p))}`, 's tm rastro', 'start'); });
      s += K.l(40, 196, 260, 196, 'lm gr') + K.t(32, 200, 'a', 's ta', 'end') + K.t(TC.ax(v.a), 182, v.a, 's ta');
      s += K.l(40, 228, 240, 228, 'lm gr') + K.t(32, 232, 'b', 's ta', 'end') + K.t(TC.bx(v.b), 214, v.b, 's ta');
      return s;
    },
  });

  // 4.3 · Dos balanzas del taller: la misma caja en las dos; con lo que dice la primera se resuelve la segunda.
  const BT = { y1: 58, y2: 136, px: 130, L: 90, rx: v => 60 + (v - 1) * 16 };
  const pesos = (v, p) => [[p.b1[0] * v.w + p.b1[1], p.b1[2] * v.w + p.b1[3]], [p.b2[0] * v.w + v.o, p.b2[1]]];
  ensayo('balanza-del-taller', {
    guia: [['drag', 'Dale un peso a la caja y a la bola; toca ▶ para soltar las balanzas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge el peso de la caja y de la bola y suelta las balanzas.', alto: () => 250, ms: 1800, lanza: () => [306, 100],
    ini: () => ({ w: 1, o: 1 }),
    asas: () => [['w', 204], ['o', 230]].map(([k, y]) => ({ k, min: 1, max: 15, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [BT.rx(v[k]), y], de: x => 1 + (x - 60) / 16 })),
    logra: (v, p) => pesos(v, p).every(([a, b]) => a === b),
    resultado: (v, p) => { const [x, y] = pesos(v, p).map(([a, b]) => (a === b ? 'quedó derecha' : a > b ? 'bajó a la izquierda' : 'bajó a la derecha')); return `La de arriba ${x} y la de abajo ${y}.`; },
    sol: p => { const w = (p.b1[3] - p.b1[1]) / (p.b1[0] - p.b1[2]); return { w, o: p.b2[1] - p.b2[0] * w }; },
    texto: p => { const w = (p.b1[3] - p.b1[1]) / (p.b1[0] - p.b1[2]); return `caja de ${w} kg y bola de ${p.b2[1] - p.b2[0] * w} kg`; },
    aviso: () => 'La de arriba solo tiene cajas: quita una caja de cada lado y luego los kilos sueltos. Con la caja ya sabida, la de abajo da la bola.',
    bien: (v, p) => `Arriba: ${p.b1[0]} · ${v.w} + ${p.b1[1]} = ${p.b1[2] === 1 ? '' : `${p.b1[2]} · `}${v.w} + ${p.b1[3]}. Abajo: ${p.b2[0]} · ${v.w} + ${v.o} = ${p.b2[1]}.`,
    lee: (v, p) => `$${p.b1[0]}(${v.w}) + ${p.b1[1]} = ${p.b1[2] * v.w + p.b1[3]}$`,
    dib(v, K, p, t) {
      const ps = pesos(v, p);
      const bal = (y, [a, b], izq, der) => {
        const g = t > 0 ? Math.sign(a - b) * 9 * ease(t) * Math.PI / 180 : 0, L = [BT.px - BT.L * Math.cos(g), y + BT.L * Math.sin(g)], R = [BT.px + BT.L * Math.cos(g), y - BT.L * Math.sin(g)];
        let s = K.p([[BT.px - 10, y + 40], [BT.px + 10, y + 40], [BT.px, y + 3]], 'fz') + K.l(L[0], L[1], R[0], R[1], 'la gr');
        s += K.l(L[0], L[1], L[0], L[1] + 14, 'lm') + K.r(L[0] - 40, L[1] + 14, 80, 4, 'fz', 2) + izq(L[0], L[1] + 14);
        s += K.l(R[0], R[1], R[0], R[1] + 14, 'lm') + K.r(R[0] - 40, R[1] + 14, 80, 4, 'fz', 2) + der(R[0], R[1] + 14);
        if (t >= 1) s += K.t(BT.px, y - 8, a === b ? 'derecha' : 'inclinada', `s ${a === b ? 'to' : 'tf'}`);
        return s;
      };
      const cajas = (n, x, y) => Array.from({ length: n }, (_, i) => K.r(x - 36 + i * 14, y - 14, 12, 13, 'fa', 2) + K.t(x - 30 + i * 14, y - 4, 'x', 's')).join('');
      const kg = (k, x, y) => K.r(x + 8, y - 16, 28, 15, 'fz', 4) + K.t(x + 22, y - 5, k, 's tc');
      let s = bal(BT.y1, ps[0], (x, y) => cajas(p.b1[0], x, y) + kg(p.b1[1], x, y), (x, y) => cajas(p.b1[2], x, y) + kg(p.b1[3], x, y));
      s += bal(BT.y2, ps[1], (x, y) => cajas(p.b2[0], x, y) + K.c(x + 18, y - 8, 7, 'fG') + K.t(x + 18, y - 4, 'o', 's'), (x, y) => kg(p.b2[1], x - 14, y));
      [['w', 204, 'caja'], ['o', 230, 'bola']].forEach(([k, y, et]) => { s += K.l(60, y, 284, y, 'lm gr') + K.t(290, y + 4, et, 's tm', 'start') + K.t(BT.rx(v[k]) + 18, y - 8, `${v[k]} kg`, 's ta', 'start'); });
      return s;
    },
  });

  // 4.4 · La máquina que se ajusta: dos pruebas de la máquina; se arman sus dos números.
  const MQ = { xa: 130, xb: 210, ya: v => 206 - v * 10, yb: v => 160 - v * 6 };
  XG.tacto('maquina-ajusta', {
    guia: guia('Sube o baja las dos palancas de la máquina.'),
    pie: 'Mueve las dos palancas de la máquina.', alto: () => 236,
    ini: () => ({ a: 1, b: 0 }),
    asas: () => [{ k: 'a', min: 1, max: 9, paso: 1, cara: XG.asa.v, en: v => [MQ.xa, MQ.ya(v.a)], de: (x, y) => (206 - y) / 10 },
      { k: 'b', min: -9, max: 9, paso: 1, cara: XG.asa.v, en: v => [MQ.xb, MQ.yb(v.b)], de: (x, y) => (160 - y) / 6 }],
    ok: (v, p) => p.pruebas.every(([x, y]) => v.a * x + v.b === y),
    sol: p => { const [[x1, y1], [x2, y2]] = p.pruebas, a = (y2 - y1) / (x2 - x1); return { a, b: y1 - a * x1 }; },
    texto: p => { const [[x1, y1], [x2, y2]] = p.pruebas, a = (y2 - y1) / (x2 - x1); return `× ${a} y luego + ${P(y1 - a * x1)}`; },
    dib(v, K, p, f) {
      let s = K.r(70, 26, 190, 64, 'fz', 10) + K.r(96, 40, 66, 34, 'fc', 6) + K.t(129, 63, `× ${v.a}`, 'b ta') + K.r(176, 40, 66, 34, 'fc', 6) + K.t(209, 63, `+ ${P(v.b)}`, 'b ta');
      s += K.l(MQ.xa, MQ.ya(1), MQ.xa, MQ.ya(9), 'lm gr') + K.l(MQ.xb, MQ.yb(9), MQ.xb, MQ.yb(-9), 'lm gr') + K.l(MQ.xb - 6, MQ.yb(0), MQ.xb + 6, MQ.yb(0), 'lm');
      s += K.t(MQ.xa - 16, MQ.ya(5), 'por', 's tm', 'end') + K.t(MQ.xb - 16, MQ.yb(0) + 4, 'más', 's tm', 'end');
      s += K.t(298, 112, 'pruebas', 's tm');
      p.pruebas.forEach(([x, y], i) => {
        const yy = 140 + i * 50, sale = v.a * x + v.b, bien = sale === y;
        s += K.r(264, yy - 14, 68, 38, 'fc', 6) + K.t(298, yy + 2, `${x} → ${y}`, 's');
        if (f) s += K.f(f, K.t(298, yy + 18, `sale ${N(sale)}`, `s ${bien ? 'to' : 'tf'}`));
      });
      return s;
    },
    aviso: (v, p) => { const [x, y] = p.pruebas.find(([a, b]) => v.a * a + v.b !== b) || p.pruebas[0]; return `Con ${x}: ${v.a} · ${x} + ${P(v.b)} = ${N(v.a * x + v.b)}, y la prueba dice ${y}.`; },
    bien: (v, p) => p.pruebas.map(([x, y]) => `${v.a} · ${x} + ${P(v.b)} = ${y}`).join('; ') + ': la máquina cumple las dos pruebas.',
    vivo: v => `$${v.a}x + (${v.b})$`,
  });

  // 4.5 · Dos calculadoras: una opera en el orden en que se escribe y otra respeta el orden. Se reconstruye lo que se tecleó.
  const DC = { xa: 92, xb: 186, Y: d => 128 - d * 8 };
  XG.tacto('dos-calculadoras', {
    guia: guia('Gira las dos cifras con sus perillas hasta que las dos pantallas cuadren.'),
    pie: 'Mueve las dos cifras.', alto: () => 250,
    ini: () => ({ a: 1, b: 1 }),
    asas: () => [['a', DC.xa], ['b', DC.xb]].map(([k, x]) => ({ k, min: 0, max: 9, paso: 1, cara: XG.asa.v, en: v => [x + 30, DC.Y(v[k])], de: (px, y) => (128 - y) / 8 })),
    ok: (v, p) => (v.a + v.b) * p.op === p.mala && v.a + v.b * p.op === p.buena,
    sol: p => { const s = p.mala / p.op, b = (p.buena - s) / (p.op - 1); return { a: s - b, b }; },
    texto: p => { const s = p.mala / p.op, b = (p.buena - s) / (p.op - 1); return `${s - b} y ${b}`; },
    dib(v, K, p, f) {
      let s = K.r(40, 26, 260, 58, 'fc', 8) + K.t(170, 20, 'lo que se tecleó', 's tm');
      [['a', DC.xa], ['b', DC.xb]].forEach(([k, x]) => { s += K.r(x - 18, 34, 36, 42, 'fa', 6) + K.t(x, 64, v[k], 'B') + K.l(x + 30, DC.Y(0), x + 30, DC.Y(9), 'lm'); });
      s += K.t((DC.xa + DC.xb) / 2, 62, '+', 'b') + K.t(DC.xb + 66, 62, `× ${p.op}`, 'b');
      const pant = (x, et, val, mio) => K.r(x, 150, 130, 66, 'fz', 10) + K.r(x + 10, 158, 110, 30, 'fc', 4) + K.t(x + 110, 180, val, 'b', 'end') + K.t(x + 65, 206, et, 's tc') + (f ? K.f(f, K.t(x + 65, 236, `con tus cifras: ${N(mio)}`, `s ${mio === val ? 'to' : 'tf'}`)) : '');
      s += pant(28, 'en el orden escrito', p.mala, (v.a + v.b) * p.op) + pant(182, 'respeta el orden', p.buena, v.a + v.b * p.op);
      return s;
    },
    aviso: (v, p) => `En el orden escrito: (${v.a} + ${v.b}) × ${p.op} = ${(v.a + v.b) * p.op}. Respetando el orden: ${v.a} + ${v.b} × ${p.op} = ${v.a + v.b * p.op}.`,
    bien: (v, p) => `(${v.a} + ${v.b}) × ${p.op} = ${p.mala} y ${v.a} + ${v.b} × ${p.op} = ${p.buena}: la primera suma antes de multiplicar.`,
    vivo: (v, p) => `$${v.a} + ${v.b} \\times ${p.op}$`,
  });

  // 4.6 · El marco: una fórmula con paréntesis y dos medidas que se llevan algo.
  const MF = { x: 40, y: 206, ux: 20, uy: 15 };
  XG.tacto('marco-formula', {
    guia: guia('Arrastra la esquina del marco para cambiar el largo y el ancho.'),
    pie: 'Arrastra la esquina del marco.', alto: () => 236,
    ini: () => ({ a: 4, b: 3 }),
    asas: () => [{ k: ['a', 'b'], min: [1, 1], max: [12, 10], paso: 1, cara: XG.asa.xy, en: v => [MF.x + v.a * MF.ux, MF.y - v.b * MF.uy], de: (x, y) => [(x - MF.x) / MF.ux, (MF.y - y) / MF.uy] }],
    ok: (v, p) => 2 * (v.a + v.b) + p.fijo === p.total && v.a - v.b === p.dif,
    sol: p => { const sa = (p.total - p.fijo) / 2; return { a: (sa + p.dif) / 2, b: (sa - p.dif) / 2 }; },
    texto: p => { const sa = (p.total - p.fijo) / 2; return `${(sa + p.dif) / 2} de largo y ${(sa - p.dif) / 2} de ancho`; },
    dib(v, K, p, f) {
      const { x, y, ux, uy } = MF, w = v.a * ux, h = v.b * uy;
      let s = K.r(x, y - h, w, h, 'fg', 2) + K.r(x + 6, y - h + 6, Math.max(0, w - 12), Math.max(0, h - 12), 'fc', 1);
      s += K.t(x + w / 2, y + 18, `largo ${v.a}`, 's ta') + K.t(x + 10, y - h - 8, `ancho ${v.b}`, 's ta', 'start');
      s += K.t(330, 18, `precio = 2 · (largo + ancho) + ${p.fijo}`, 's tm', 'end');
      if (f) { const c = 2 * (v.a + v.b) + p.fijo, ok = c === p.total && v.a - v.b === p.dif; s += K.f(f, K.t(330, 36, `= 2 · ${v.a + v.b} + ${p.fijo} = ${c}`, `s ${ok ? 'to' : 'tf'}`, 'end')); }
      return s;
    },
    aviso: (v, p) => { const c = 2 * (v.a + v.b) + p.fijo; return c !== p.total ? `Con ${v.a} y ${v.b}: 2 · (${v.a} + ${v.b}) + ${p.fijo} = ${c}, y debía costar ${p.total}. El 2 multiplica a la suma entera.` : `El precio sirve, pero el largo debe pasarle al ancho en ${p.dif}.`; },
    bien: (v, p) => `${p.total} − ${p.fijo} = ${p.total - p.fijo}; la mitad, ${(p.total - p.fijo) / 2}, es largo + ancho: ${v.a} + ${v.b}, que se llevan ${p.dif}.`,
    vivo: (v, p) => `$2 \\cdot (${v.a} + ${v.b}) + ${p.fijo}$`,
  });

  // 4.7 · En movimiento: la grúa baja la caja con su peso y la balanza dice si la ecuación se cumple.
  const GR = { x: v => 60 + v * 15, px: 200, py: 168 };
  const lado = (t, x) => (x * t.m + t.s) / t.d;
  XG.suelta('grua-balanza', {
    guia: lanzaG('Corre la pesa por el brazo de la grúa hasta el valor de x y suelta.'),
    alto: 232, ms: 1700, pie: 'Corre la pesa por el brazo y suelta.',
    asa: () => ({ min: 0, max: 15, paso: 1, ini: 0, cara: XG.asa.h, en: x => [GR.x(x), 40], de: px => (px - 60) / 15 }),
    meta: t => (t.R * t.d - t.s) / t.m,
    dib(t, x, K, p, f) {
      const baja = ease(tramo(f, 0, 0.5)), d = lado(t, x) - t.R, g = f > 0.5 ? Math.sign(d) * 9 * ease(tramo(f, 0.5, 1)) * Math.PI / 180 : 0;
      let s = K.l(40, 40, 300, 40, 'lm gr') + K.l(40, 40, 40, 222, 'lm gr');
      for (let k = 0; k <= 15; k++) s += K.l(GR.x(k), 44, GR.x(k), 48 + (k % 5 ? 0 : 4), 'lm') + (k % 5 ? '' : K.t(GR.x(k), 64, k, 's tm'));
      const L = [GR.px - 80 * Math.cos(g), GR.py + 80 * Math.sin(g)], R = [GR.px + 80 * Math.cos(g), GR.py - 80 * Math.sin(g)];
      s += K.p([[GR.px - 10, 214], [GR.px + 10, 214], [GR.px, GR.py + 3]], 'fz') + K.l(L[0], L[1], R[0], R[1], 'la gr');
      s += K.r(L[0] - 44, L[1] - 26, 88, 24, 'fc', 6) + K.t(L[0], L[1] - 9, t.e, 's');
      s += K.r(R[0] - 20, R[1] - 24, 40, 22, 'fz', 6) + K.t(R[0], R[1] - 8, t.R, 's tc');
      const cy = 78 + baja * (L[1] - 110);
      if (f > 0) s += K.l(L[0], 40, L[0], cy, 'lm') + K.r(L[0] - 14, cy, 28, 24, 'fa', 3) + K.t(L[0], cy + 16, `x = ${x}`, 's');
      if (f >= 1) s += K.t(GR.px, GR.py - 60, d === 0 ? 'se cumple' : 'no se cumple', `s ${d === 0 ? 'to' : 'tf'}`);
      return s;
    },
    falla: (t, x) => `Con x = ${x} el lado izquierdo vale ${N(lado(t, x))} y el derecho ${t.R}. Deshaz las operaciones en orden contrario.`,
    cuenta: t => `$${t.c}$`,
  });

  // El armazón XG.tacto anima la escena con `vive`, pero no lo anota en GAMES: se anota aquí para que se sepa qué juegos se mueven.
  ['ciudad-mas-fria', 'tanque-del-pasado', 'buzo-y-cometa', 'jarras-iguales'].forEach(g => { if (GAMES[g]) GAMES[g].vive = true; });

  return { N, P, calc, conPar, saldos, lleva };
})();
