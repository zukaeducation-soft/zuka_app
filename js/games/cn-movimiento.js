// Preicfes · Ciencias · juegos del mundo «icf-cn-movimiento» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNMOV = (() => {
  const r2 = x => Math.round(x * 100) / 100;
  const n1 = x => Math.round(x * 10) / 10;
  const sig = x => String(r2(x)).replace('-', '−');
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const lado = x => (x < 0 ? 'izquierda' : 'derecha');
  const tope = (x, a, b) => Math.max(a, Math.min(b, x));
  const G1 = (txt, o) => [['drag', txt, o || { tile: '●', slot: 'ahí' }]];
  // Un plano con su rejilla (x0, y0 = esquina de abajo a la izquierda).
  const PL = (x0, y0, w, h, xm, ym) => ({ x0, y0, w, h, xm, ym, X: x => x0 + x / xm * w, Y: y => y0 - y / ym * h, dx: px => (px - x0) / w * xm, dy: py => (y0 - py) / h * ym });
  const rejilla = (K, g, sx, sy, o = {}) => {
    let s = '';
    for (let x = 0; x <= g.xm + 1e-9; x += sx) s += K.l(g.X(x), g.y0 - g.h, g.X(x), g.y0, x ? 'lr' : 'lm') + K.t(g.X(x), g.y0 + 14, x, 's tm');
    for (let y = 0; y <= g.ym + 1e-9; y += sy) s += K.l(g.x0, g.Y(y), g.x0 + g.w, g.Y(y), y ? 'lr' : 'lm') + (y ? K.t(g.x0 - 5, g.Y(y) + 4, y, 's tm', 'end') : '');
    if (o.ex) s += K.t(g.x0 + g.w, g.y0 + 28, o.ex, 's tm', 'end');
    if (o.ey) s += K.t(g.x0 - 4, g.y0 - g.h - 8, o.ey, 's tm', 'start');
    return s;
  };
  // Valor de una quebrada [[t, y]…] en el instante t.
  const enQuebrada = (pts, t) => {
    for (let i = 1; i < pts.length; i++) if (t <= pts[i][0] + 1e-9) { const [a, ya] = pts[i - 1], [b, yb] = pts[i]; return ya + (yb - ya) * (t - a) / ((b - a) || 1); }
    return pts[pts.length - 1][1];
  };
  const carrito = (K, x, y, cls = 'fA') => K.r(x - 15, y - 12, 30, 11, cls, 3) + K.c(x - 9, y + 2, 3.5, 'fk') + K.c(x + 9, y + 2, 3.5, 'fk');
  const sello = (K, x, y, w, txt, ok) => K.r(x - w / 2, y - 12, w, 22, ok ? 'bien' : 'mal', 4) + K.t(x, y + 4, txt, 's');

  // ══ icf-cn-movimiento-1 · Posición, velocidad y aceleración ══

  // El viaje de la mensajera: se arma la gráfica de posición con lo que hizo en cada tramo (avanza, quieta, regresa).
  const VG = p => PL(44, 190, 276, 120, p.xm, p.ym);
  const vgT = p => { let t = 0; return p.tramos.map(([d]) => (t += d)); };
  const vgY = p => { let y = 0; return p.tramos.map(([d, v]) => (y += d * v)); };
  const VK = ['a', 'b', 'c'];
  XG.tacto('movimiento-viaje-grafica', {
    guia: G1('Sube o baja los tres puntos hasta que la gráfica cuente el viaje completo.'),
    pie: 'Arrastra los tres puntos de la gráfica.', alto: () => 226,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: p => { const g = VG(p), ts = vgT(p); return VK.map((k, i) => ({ k, min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(ts[i]), g.Y(v[k])], de: (x, y) => g.dy(y) })); },
    ok: (v, p) => vgY(p).every((y, i) => v[VK[i]] === y),
    sol: p => Object.fromEntries(vgY(p).map((y, i) => [VK[i], y])), texto: p => `posiciones ${vgY(p).join(', ')} m`,
    dib(v, K, p, f) {
      const g = VG(p), ts = vgT(p), ys = vgY(p), pts = [[0, 0], ...ts.map((t, i) => [t, v[VK[i]]])], SX = m => 44 + m / p.ym * 276;
      let s = K.t(44, 18, 'la calle, en metros desde la panadería', 's tm', 'start') + K.l(44, 40, 320, 40, 'lm');
      for (let m = 0; m <= p.ym; m += 4) s += K.l(SX(m), 40, SX(m), 45, 'lm') + K.t(SX(m), 58, m, 's tm');
      s += rejilla(K, g, 1, 4, { ex: 'segundos' }) + K.pl(pts.map(([t, y]) => [g.X(t), g.Y(y)]), 'la gr');
      const tau = f * p.xm, pos = tope(enQuebrada(pts, tau), 0, p.ym);
      s += K.c(SX(pos), 33, 6, 'fG') + (f > 0 && f < 1 ? K.l(g.X(tau), g.y0, g.X(tau), g.y0 - g.h, 'lg') : '');
      ts.forEach((t, i) => { s += K.f(f, K.c(g.X(t), g.Y(ys[i]), 4.5, v[VK[i]] === ys[i] ? 'fo' : 'fF')); });
      return s;
    },
    aviso(v, p) {
      const ys = vgY(p), i = ys.findIndex((y, k) => v[VK[k]] !== y), [d, vel] = p.tramos[Math.max(0, i)];
      return vel > 0 ? `En ese tramo avanza ${vel} m en cada segundo, durante ${d} s: junta esos avances para saber a qué distancia queda.`
        : vel === 0 ? 'Mientras está quieta su posición no cambia: la gráfica sigue a la misma altura, no baja a cero.'
          : 'Al regresar, la posición baja: lo que recorre de vuelta se le quita a la distancia a la que estaba.';
    },
    bien(v, p) { const ys = vgY(p), [[d1, v1], , [d3, v3]] = p.tramos; return `Avanza ${v1} × ${d1} = ${ys[0]} m; quieta, sigue en ${ys[1]} m; de regreso recorre ${-v3} × ${d3} = ${-v3 * d3} m: termina a ${ys[2]} m.`; },
    lee(v, p) { const ys = vgY(p), [[d1, v1], , [d3, v3]] = p.tramos; return `$${v1} \\cdot ${d1} = ${ys[0]}$ y $${ys[1]} - ${-v3} \\cdot ${d3} = ${ys[2]}$`; },
  });

  // Las fotos del carrito que baja: los saltos crecen parejo (acelera). Se ponen las dos fotos que siguen.
  const EX = p => x => 20 + x / p.max * 300;
  const exSig = p => { const q = p.pos, d = q.map((x, i) => (i ? x - q[i - 1] : 0)).slice(1), dd = d[d.length - 1] - d[d.length - 2], a = q[q.length - 1] + d[d.length - 1] + dd; return { d, dd, a, b: a + d[d.length - 1] + 2 * dd }; };
  XG.tacto('movimiento-estrobo', {
    guia: G1('Lleva las dos fotos que faltan a su lugar sobre la regla.'),
    pie: 'Arrastra las dos fotos que faltan.', alto: () => 204,
    ini: p => ({ a: p.pos[p.pos.length - 1], b: p.pos[p.pos.length - 1] }),
    asas: p => { const X = EX(p); return [['a', 152], ['b', 182]].map(([k, y]) => ({ k, min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [X(v[k]), y], de: x => (x - 20) / 300 * p.max })); },
    ok: (v, p) => { const e = exSig(p); return v.a === e.a && v.b === e.b; },
    sol: p => { const e = exSig(p); return { a: e.a, b: e.b }; }, texto: p => { const e = exSig(p); return `${e.a} cm y ${e.b} cm`; },
    dib(v, K, p, f) {
      const X = EX(p), e = exSig(p), n = p.pos.length;
      let s = K.t(20, 18, 'una foto cada segundo · regla en cm', 's tm', 'start') + K.r(14, 104, 312, 18, 'fz', 3);
      for (let x = 0; x <= p.max; x += 2) s += K.l(X(x), 104, X(x), x % 10 ? 109 : 113, 'lm') + (x % 10 ? '' : K.t(X(x), 136, x, 's tm'));
      p.pos.forEach((x, i) => { s += carrito(K, X(x), 98, 'fA') + K.t(X(x), i % 2 ? 62 : 76, `${i} s`, 's tm'); });
      [['a', 152, n], ['b', 182, n + 1]].forEach(([k, y, i]) => { s += K.l(X(v[k]), 100, X(v[k]), y, 'lm d') + carrito(K, X(v[k]), 98, 'fG') + K.t(X(v[k]), i % 2 ? 62 : 76, `${i} s`, 's tg'); });
      const todo = [...p.pos, e.a, e.b];
      todo.slice(1).forEach((x, i) => { s += K.f(f, K.t(X((x + todo[i]) / 2), 42, `+${x - todo[i]}`, 's to') + (i >= n - 1 ? K.c(X(x), 113, 4, v[i === n - 1 ? 'a' : 'b'] === x ? 'fo' : 'fF') : '')); });
      return s;
    },
    aviso(v, p) {
      const e = exSig(p), u = p.pos[p.pos.length - 1], d = e.d[e.d.length - 1];
      return v.a - u === d ? 'Repetiste el último salto: así iría a velocidad constante. Mira cómo cambian los saltos de una foto a la siguiente.'
        : 'Resta cada posición con la anterior: los saltos crecen siempre lo mismo. Sigue ese patrón dos veces más.';
    },
    bien(v, p) { const e = exSig(p), u = p.pos[p.pos.length - 1], d = e.d[e.d.length - 1]; return `Los saltos son ${e.d.join(', ')} cm: crecen ${e.dd} cada segundo. Siguen ${d + e.dd} y ${d + 2 * e.dd}: ${u} + ${d + e.dd} = ${e.a} y ${e.a} + ${d + 2 * e.dd} = ${e.b} cm.`; },
    lee(v, p) { const e = exSig(p); return `saltos: $${e.d.join(',\\ ')},\\ ${e.d[e.d.length - 1] + e.dd},\\ ${e.d[e.d.length - 1] + 2 * e.dd}$`; },
  });

  // Dos carritos que van al encuentro: se pone la bandera donde se cruzan y se lanzan. La velocidad con signo dice el sentido.
  const EN = p => x => 30 + x / p.L * 280;
  const enSol = p => p.L * p.va / (p.va + p.vb);
  XG.ensayo('movimiento-encuentro', {
    guia: G1('Lleva la bandera a donde crees que se cruzan y toca ▶: los dos carritos salen.'),
    pie: 'Pon la bandera y lanza los carritos.', alto: () => 222, ms: 2600, vive: true,
    lanza: () => [312, 196],
    ini: () => ({ x: 0 }),
    asas: p => { const X = EN(p); return [{ k: 'x', min: 0, max: p.L, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [X(v.x), 164], de: x => (x - 30) / 280 * p.L }]; },
    logra: (v, p) => v.x === enSol(p),
    resultado(v, p) {
      const T = v.x / p.va, b = r2(p.L - p.vb * T);
      return v.x === enSol(p) ? `A y B llegaron juntos a los ${v.x} m, a los ${r2(T)} s.`
        : `Cuando A llegó a tu bandera (${r2(v.x)} m), B ${v.x < enSol(p) ? `iba todavía en ${b} m: aún no se cruzaban` : `ya iba en ${b} m: se cruzaron antes`}.`;
    },
    sol: p => ({ x: enSol(p) }), texto: p => `se cruzan a ${enSol(p)} m de la salida de A`,
    aviso: () => 'Cada segundo A avanza y B se devuelve: entre los dos se acercan la suma de sus rapideces. Halla en cuántos segundos se acaba la distancia que los separa.',
    bien: (v, p) => { const t = p.L / (p.va + p.vb); return `Se acercan ${p.va} + ${p.vb} = ${p.va + p.vb} m cada segundo: los ${p.L} m se acaban en ${r2(t)} s. En ese tiempo A avanza ${p.va} × ${r2(t)} = ${enSol(p)} m.`; },
    lee: (v, p) => `$${p.va}\\,t = ${p.L} - ${p.vb}\\,t \\Rightarrow t = ${r2(p.L / (p.va + p.vb))}$ s`,
    dib(v, K, p, t, mem) {
      const X = EN(p), T = v.x / p.va, tau = T * t, a = p.va * tau, b = p.L - p.vb * tau, bo = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 4) * 1.2;
      let s = K.t(30, 20, `A: sale de 0 m, a ${p.va} m/s`, 's ta', 'start') + K.t(30, 38, `B: sale de ${p.L} m, a −${p.vb} m/s (viene de regreso)`, 's tg', 'start');
      for (let x = 0; x <= p.L; x += 20) s += K.l(X(x), 74, X(x), 80, 'lm') + K.t(X(x), 68, x, 's tm');
      s += K.l(24, 100, 316, 100, 'ls') + K.l(24, 134, 316, 134, 'ls');
      mem.rastros.forEach(q => { s += K.l(X(q.v.x), 84, X(q.v.x), 150, 'lm rastro'); });
      s += K.l(X(v.x), 82, X(v.x), 164, 'lf gr') + K.p([[X(v.x), 82], [X(v.x) + 14, 87], [X(v.x), 92]], 'fF');
      s += carrito(K, X(tope(a, 0, p.L)), 98 + bo, 'fA') + K.t(X(tope(a, 0, p.L)), 118, 'A', 's ta') + carrito(K, X(tope(b, 0, p.L)), 132 - bo, 'fG') + K.t(X(tope(b, 0, p.L)), 152, 'B', 's tg');
      if (t > 0 && t < 1) s += K.t(170, 200, `${n1(tau).toFixed(1)} s`, 's tm');
      if (t >= 1) s += sello(K, 150, 198, 200, `B va en ${r2(b)} m`, v.x === enSol(p));
      return s;
    },
  });

  // La ciclista que almuerza: la media reparte la distancia en todo el tiempo; la velocidad al rodar, solo en lo que rueda.
  const mcPos = (p, v, tau) => v * Math.min(tau, p.p0) + v * Math.max(0, tau - p.p0 - p.pd);
  const mcR = p => v => 60 + (v - p.vmin) / (p.vmax - p.vmin) * 200;
  XG.ensayo('movimiento-media-ciclista', {
    guia: G1('Mueve la palanca para escoger a qué velocidad rueda y toca ▶: sale el viaje completo.'),
    pie: 'Escoge la velocidad a la que rueda y lanza el viaje.', alto: () => 222, ms: 3000, vive: true,
    lanza: () => [312, 196],
    ini: p => ({ v: p.vmin }),
    asas: p => { const R = mcR(p); return [{ k: 'v', min: p.vmin, max: p.vmax, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [R(v.v), 190], de: x => p.vmin + (x - 60) / 200 * (p.vmax - p.vmin) }]; },
    logra: (v, p) => mcPos(p, v.v, p.T) === p.d,
    resultado(v, p) {
      const x = r2(mcPos(p, v.v, p.T));
      return x === p.d ? `Llegó justo a las ${p.T} h: rodó ${p.T - p.pd} h a ${v.v} km/h.` : x < p.d ? `A las ${p.T} h iba apenas en el km ${x}: le faltaron ${r2(p.d - x)} km.` : `Va muy rápido: a las ${p.T} h ya iría por el km ${x}, más allá del pueblo.`;
    },
    sol: p => ({ v: p.d / (p.T - p.pd) }), texto: p => `rueda a ${p.d / (p.T - p.pd)} km/h`,
    aviso: p => 'La media reparte toda la distancia en todas las horas del viaje. Pero mientras almuerza no avanza: toda la distancia la hace en las horas que rueda.',
    bien: (v, p) => `Rueda ${p.T} − ${p.pd} = ${p.T - p.pd} h: ${p.d} ÷ ${p.T - p.pd} = ${p.d / (p.T - p.pd)} km/h. Su media de todo el viaje es ${p.d} ÷ ${p.T} = ${r2(p.d / p.T)} km/h, menor porque cuenta la parada.`,
    lee: (v, p) => `$${r2(v.v)} \\cdot (${p.T} - ${p.pd}) = ${r2(mcPos(p, v.v, p.T))}$ km`,
    dib(v, K, p, t, mem) {
      const R = mcR(p), X = km => 24 + tope(km, 0, 80) * 3.6, tau = p.T * t, x = mcPos(p, v.v, tau), para = t > 0 && tau > p.p0 && tau < p.p0 + p.pd, bo = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 3) * 1.2;
      let s = K.r(14, 10, 312, 26, 'fc', 6) + K.t(170, 28, `${p.d} km en ${p.T} h en total · almuerzo de ${p.pd} h`, 's');
      s += K.r(14, 84, 312, 22, 'fz', 5) + K.l(20, 95, 320, 95, 'lm d');
      for (let km = 0; km <= 75; km += 15) s += K.l(X(km), 106, X(km), 111, 'lm') + K.t(X(km), 124, km, 's tm');
      s += K.t(324, 124, 'km', 's tm', 'end') + K.l(X(p.d), 84, X(p.d), 52, 'lm') + K.p([[X(p.d), 52], [X(p.d) + 16, 57], [X(p.d), 62]], 'fF') + K.t(X(p.d) + 20, 62, 'pueblo', 's tm', 'start');
      mem.rastros.forEach(q => { s += K.c(X(mcPos(p, q.v.v, p.T)), 95, 4, 'fM rastro'); });
      s += K.c(X(x) - 6, 92 + bo, 5, 'fn') + K.c(X(x) + 6, 92 + bo, 5, 'fn') + K.l(X(x) - 6, 92 + bo, X(x) + 1, 82 + bo, 'la') + K.l(X(x) + 1, 82 + bo, X(x) + 6, 92 + bo, 'la') + K.c(X(x) + 1, 76 + bo, 3.5, 'fG');
      if (t > 0) s += K.t(24, 62, `hora ${n1(tau).toFixed(1)}${para ? ' · almorzando' : ''}`, 's tm', 'start');
      if (t >= 1) s += sello(K, 150, 152, 150, `km ${r2(x)} a las ${p.T} h`, x === p.d);
      s += K.t(160, 168, `rueda a ${r2(v.v)} km/h`, 's ta') + K.l(60, 190, 260, 190, 'lm gr');
      for (let q = p.vmin; q <= p.vmax; q += 5) s += K.l(R(q), 186, R(q), 194, 'lm');
      return s;
    },
  });

  // El cruce no es la misma velocidad: se busca el segundo en que las dos gráficas suben lo mismo.
  const CZ = p => PL(44, 196, 270, 150, p.max, p.max * p.max);
  XG.tacto('movimiento-cruce-no-es', {
    guia: G1('Corre la franja hasta el segundo en que los dos carritos avanzan lo mismo.'),
    pie: 'Arrastra la franja de un segundo.', alto: () => 232,
    ini: () => ({ t: 0 }),
    asas: p => { const g = CZ(p); return [{ k: 't', min: 0, max: p.max - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [g.X(v.t + 0.5), 26], de: x => g.dx(x) - 0.5 }]; },
    ok: (v, p) => 2 * v.t + 1 === p.va,
    sol: p => ({ t: (p.va - 1) / 2 }), texto: p => `del segundo ${(p.va - 1) / 2} al ${(p.va + 1) / 2}`,
    dib(v, K, p, f) {
      const g = CZ(p), curva = Array.from({ length: p.max * 4 + 1 }, (_, i) => [g.X(i / 4), g.Y(i * i / 16)]), sb = (v.t + 1) * (v.t + 1) - v.t * v.t;
      let s = K.r(g.X(v.t), g.y0 - g.h, g.X(v.t + 1) - g.X(v.t), g.h, 'fn', 0) + rejilla(K, g, 1, 6, { ex: 'segundos' }) + K.t(g.x0 - 5, 40, 'm', 's tm', 'end');
      s += K.pl([[g.X(0), g.Y(0)], [g.X(p.max), g.Y(p.va * p.max)]], 'la gr') + K.pl(curva, 'lg gr');
      s += K.t(g.X(p.max) - 4, g.Y(p.va * p.max) + 16, 'A', 's ta', 'end') + K.t(g.X(p.max) - 8, g.Y(p.max * p.max) + 6, 'B', 's tg', 'end');
      s += K.f(f, K.c(g.X(v.t), g.Y(v.t * v.t), 4, 'fG') + K.c(g.X(v.t + 1), g.Y((v.t + 1) * (v.t + 1)), 4, 'fG') + K.c(g.X(v.t), g.Y(p.va * v.t), 4, 'fA') + K.c(g.X(v.t + 1), g.Y(p.va * (v.t + 1)), 4, 'fA')
        + K.r(56, 52, 96, 40, 'fc', 5) + K.t(64, 68, `A sube ${p.va} m`, 's ta', 'start') + K.t(64, 85, `B sube ${r2(sb)} m`, `s ${r2(sb) === p.va ? 'to' : 'tf'}`, 'start'));
      return s;
    },
    aviso: (v, p) => (v.t + 1 >= p.va && v.t <= p.va ? 'Ahí las gráficas se cruzan: los carritos están en el mismo lugar. Pero mira cuánto sube cada una en ese segundo: no suben lo mismo.'
      : 'Ir igual de rápido es avanzar lo mismo en un segundo: las dos gráficas tienen que verse igual de inclinadas dentro de la franja.'),
    bien: (v, p) => `Del segundo ${v.t} al ${v.t + 1}, B pasa de ${v.t * v.t} a ${(v.t + 1) * (v.t + 1)} m: avanza ${p.va} m, igual que A. El cruce, a los ${p.va} s, solo dice que están en el mismo lugar.`,
    lee: v => `$${(v.t + 1) * (v.t + 1)} - ${v.t * v.t} = ${2 * v.t + 1}$ m en un segundo`,
  });

  // La gráfica de velocidad del bus: parejo es horizontal (no cero) y ganar velocidad es subir. Al lanzar, el bus la recorre.
  const BV = p => PL(44, 190, 230, 140, p.tramos.reduce((a, q) => a + q[0], 0), p.ym);
  const bvT = p => { let t = 0; return p.tramos.map(([d]) => (t += d)); };
  const bvV = p => { let y = p.v0; return p.tramos.map(([d, a]) => (y += d * a)); };
  XG.ensayo('movimiento-velocimetro', {
    guia: G1('Sube o baja los tres puntos de la gráfica de velocidad y toca ▶: el bus la recorre.'),
    pie: 'Arma la gráfica de velocidad y lanza el bus.', alto: () => 226, ms: 2800,
    lanza: () => [312, 28],
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: p => { const g = BV(p), ts = bvT(p); return VK.map((k, i) => ({ k, min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(ts[i]), g.Y(v[k])], de: (x, y) => g.dy(y) })); },
    logra: (v, p) => bvV(p).every((y, i) => v[VK[i]] === y),
    resultado: (v, p) => { const ts = bvT(p); return `Tu bus iba a ${r2(v.a)} m/s a los ${ts[0]} s, a ${r2(v.b)} a los ${ts[1]} s y a ${r2(v.c)} a los ${ts[2]} s.`; },
    sol: p => Object.fromEntries(bvV(p).map((y, i) => [VK[i], y])), texto: p => `velocidades ${bvV(p).join(', ')} m/s`,
    aviso(v, p) {
      const ys = bvV(p), i = Math.max(0, ys.findIndex((y, k) => v[VK[k]] !== y));
      return p.tramos[i][1] === 0 ? 'Ir parejo es no cambiar de velocidad: en una gráfica de velocidad eso es una línea horizontal a la altura de su rapidez, no en cero.'
        : 'Cada segundo gana lo mismo: junta lo que gana en esos segundos y súmalo a la velocidad que traía.';
    },
    bien(v, p) { const ys = bvV(p), [, [d, a]] = p.tramos; return `Parejo: sigue en ${ys[0]} m/s. Luego gana ${a} × ${d} = ${a * d}: llega a ${ys[1]} m/s. Y parejo otra vez: se queda en ${ys[2]} m/s.`; },
    lee(v, p) { const ys = bvV(p), [, [d, a]] = p.tramos; return `$${ys[0]} + ${a} \\cdot ${d} = ${ys[1]}$ m/s`; },
    dib(v, K, p, t, mem) {
      const g = BV(p), ts = bvT(p), ys = bvV(p), linea = q => [[0, p.v0], ...ts.map((x, i) => [x, q[VK[i]]])], pts = linea(v), tau = t * g.xm;
      let s = rejilla(K, g, 1, p.paso * 2, { ex: 'segundos' }) + K.t(g.x0 - 5, 44, 'm/s', 's tm', 'end');
      mem.rastros.forEach(q => { s += K.pl(linea(q.v).map(([x, y]) => [g.X(x), g.Y(y)]), 'lm rastro'); });
      s += K.pl(pts.map(([x, y]) => [g.X(x), g.Y(y)]), 'la gr') + K.c(g.X(0), g.Y(p.v0), 5, 'fA');
      s += K.r(282, 70, 52, 46, 'fz', 6) + K.t(308, 86, 'marca', 's tc') + K.t(308, 106, t > 0 ? `${n1(enQuebrada(pts, tau)).toFixed(1)}` : '—', 's tc');
      if (t > 0) {
        s += K.l(g.X(tau), g.y0, g.X(tau), g.y0 - g.h, 'lg');
        ts.forEach((x, i) => { if (tau >= x - 1e-9) s += K.c(g.X(x), g.Y(v[VK[i]]), 9, `fn ${v[VK[i]] === ys[i] ? 'bien' : 'mal'}`); });
      }
      return s;
    },
  });

  // En movimiento: se escoge la velocidad (con su signo) para que el carrito llegue justo a la bandera en el tiempo dado.
  const FL = { X: x => 30 + x * 3.5, S: v => 170 + v * 7 };
  XG.suelta('movimiento-flecha-llega', {
    guia: G1('Mueve la palanca de la velocidad, hacia adelante o hacia atrás, y suéltala: el carrito sale.'),
    alto: 200, ms: 2000, pie: 'Escoge la velocidad y suelta.',
    asa: () => ({ min: -20, max: 20, paso: 0.5, ini: 0, cara: XG.asa.h, en: x => [FL.S(x), 174], de: px => (px - 170) / 7 }),
    meta: t => (t.x1 - t.x0) / t.t,
    dib(t, x, K, p, f) {
      const pos = t.x0 + x * t.t * f, X = FL.X(tope(pos, 0, 80));
      let s = K.r(14, 88, 312, 22, 'fz', 5) + K.l(20, 99, 320, 99, 'lm d');
      for (let m = 0; m <= 80; m += 10) s += K.l(FL.X(m), 110, FL.X(m), 115, 'lm') + K.t(FL.X(m), 128, m, 's tm');
      s += K.l(FL.X(t.x1), 88, FL.X(t.x1), 54, 'lm') + K.p([[FL.X(t.x1), 54], [FL.X(t.x1) + 14, 59], [FL.X(t.x1), 64]], 'fF');
      s += carrito(K, X, 100) + K.ar(X, 76, X + x * 2.5, 76, 'la gr');
      s += K.t(20, 24, `tiempo: ${n1(t.t * f).toFixed(1)} de ${t.t} s`, 's tm', 'start');
      if (f >= 1) s += sello(K, 250, 22, 130, `quedó en ${sig(pos)} m`, Math.abs(pos - t.x1) < 1e-6);
      s += K.l(30, 174, 310, 174, 'lm gr') + K.l(170, 166, 170, 182, 'lm') + K.t(170, 154, `${sig(x)} m/s`, 's ta') + K.t(30, 194, '← hacia atrás', 's tm', 'start') + K.t(310, 194, 'hacia adelante →', 's tm', 'end');
      return s;
    },
    falla: (t, x) => `A ${sig(x)} m/s, en ${t.t} s queda en ${sig(t.x0 + x * t.t)} m, y la bandera está en ${t.x1} m.`,
    cuenta: t => `$\\dfrac{${t.x1} - ${t.x0}}{${t.t}} = ${r2((t.x1 - t.x0) / t.t)}$ m/s`,
  });

  // ══ icf-cn-movimiento-2 · Fuerzas y equilibrio ══

  // Contraejemplo: la caja ya se mueve hacia la derecha; se busca una fuerza neta que desmienta «la neta apunta hacia donde va».
  const CN = { ox: 110, e: 2 };
  XG.tacto('movimiento-contra-neta', {
    guia: G1('Arrastra la punta de la flecha de la fuerza neta hasta un caso que desmienta la frase.'),
    pie: 'Arrastra la punta de la fuerza neta.', alto: () => 204,
    ini: p => ({ n: p.ini }),
    asas: p => [{ k: 'n', min: -p.max, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [CN.ox + v.n * CN.e, 138], de: x => (x - CN.ox) / CN.e }],
    ok: v => v.n <= 0,
    sol: () => ({ n: 0 }), texto: () => 'neta cero, o neta hacia la izquierda',
    vivo: v => (Math.abs(v.n) < 1e-9 ? 'fuerza neta: 0 N' : `fuerza neta: ${r2(Math.abs(v.n))} N hacia la ${lado(v.n)}`),
    dib(v, K, p, f) {
      const a = v.n / p.m, T = 1.5, xs = tau => p.v0 * tau + a * tau * tau / 2, caja = (x, cl) => K.r(x - 22, 116, 44, 44, cl, 4);
      let s = K.r(20, 8, 300, 44, 'fc', 10) + K.t(170, 26, '«Si se mueve hacia la derecha, la fuerza', 's') + K.t(170, 43, 'neta apunta hacia la derecha»', 's');
      s += K.l(14, 160, 326, 160, 'lm');
      for (let m = 0; m <= 14; m += 2) s += K.l(CN.ox + m * 8, 160, CN.ox + m * 8, 165, 'lm');
      if (f > 0) [0.5, 1, 1.5].forEach(q => { if (q <= T * f) s += caja(CN.ox + xs(q) * 8, 'fn d'); });
      const X = CN.ox + xs(T * f) * 8, vel = p.v0 + a * T * f;
      s += caja(X, 'fc') + K.t(X, 152, `${p.m} kg`, 's tm') + K.ar(X - 10, 98, X - 10 + vel * 6, 98, 'lg') + K.t(X + 8, 90, `va a ${n1(vel).toFixed(1)} m/s`, 's tg');
      s += K.ar(X, 138, X + v.n * CN.e, 138, 'la gr');
      if (f >= 1) s += K.t(170, 190, vel > p.v0 + 1e-9 ? 'cada vez más rápido, hacia la derecha' : vel < p.v0 - 1e-9 ? 'frena, pero sigue hacia la derecha' : 'sigue igual, hacia la derecha', `s ${v.n <= 0 ? 'to' : 'tf'}`);
      return s;
    },
    aviso: () => 'Con la neta hacia la derecha la caja va cada vez más rápido: ese caso le da la razón a la frase. ¿Qué le pasa a algo que ya se mueve si la neta es cero o va en contra?',
    bien: (v, p) => (v.n === 0 ? `Con neta cero la caja sigue hacia la derecha a ${p.v0} m/s: se mueve sin que ninguna fuerza neta apunte hacia allá.`
      : `Con ${-v.n} N en contra la caja frena, pero sigue yendo hacia la derecha: la neta dice cómo cambia el movimiento, no hacia dónde va.`),
    lee: (v, p) => `$a = ${sig(v.n)} \\div ${p.m} = ${sig(v.n / p.m)}$ m/s²`,
  });

  // Dos carritos, una carrera: B tiene más masa. Se escoge su fuerza para que acelere igual que A.
  const DM = { x0: 44, u: 12.5, ya: 78, yb: 146, e: 5 };
  const bloques = (K, x, y, n) => Array.from({ length: n }, (_, i) => K.r(x - 14 + (i % 3) * 10, y - 21 - Math.floor(i / 3) * 9, 8, 8, 'fz', 1)).join('');
  XG.ensayo('movimiento-doble-masa', {
    guia: G1('Estira la flecha de la fuerza sobre B y toca ▶: los dos carritos arrancan a la vez.'),
    pie: 'Escoge la fuerza sobre B y lanza la carrera.', alto: () => 222, ms: 2600,
    lanza: () => [312, 198],
    ini: () => ({ f: 0 }),
    asas: p => [{ k: 'f', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [DM.x0 + 22 + v.f * DM.e, DM.yb - 6], de: x => (x - DM.x0 - 22) / DM.e }],
    logra: (v, p) => v.f * p.ma === p.fa * p.mb,
    resultado(v, p) {
      const aa = r2(p.fa / p.ma), ab = r2(v.f / p.mb);
      return ab === aa ? `Los dos aceleraron ${aa} m/s²: van juntos todo el camino.` : `B aceleró ${ab} m/s² y A, ${aa}: B se ${ab < aa ? 'quedó atrás' : 'adelantó'}.`;
    },
    sol: p => ({ f: p.fa * p.mb / p.ma }), texto: p => `${p.fa * p.mb / p.ma} N sobre B`,
    aviso: () => 'Con la misma fuerza, el que tiene más masa acelera menos. Para acelerar igual, la fuerza tiene que crecer las mismas veces que la masa.',
    bien: (v, p) => `A acelera ${p.fa} ÷ ${p.ma} = ${r2(p.fa / p.ma)} m/s². B tiene ${p.mb} kg, ${r2(p.mb / p.ma)} veces la masa: necesita ${r2(p.mb / p.ma)} veces la fuerza, ${p.fa * p.mb / p.ma} N.`,
    lee: (v, p) => `$${r2(v.f)} \\div ${p.mb} = ${r2(v.f / p.mb)}$ m/s²`,
    dib(v, K, p, t, mem) {
      const tau = 3 * t, xa = Math.min(20, p.fa / p.ma * tau * tau / 2), xb = Math.min(20, v.f / p.mb * tau * tau / 2), X = m => DM.x0 + m * DM.u;
      let s = K.t(14, 20, `A · ${p.ma} kg · lo empujan con ${p.fa} N`, 's ta', 'start') + K.t(14, 110, `B · ${p.mb} kg · fuerza: ${r2(v.f)} N`, 's tg', 'start');
      s += K.l(20, DM.ya + 6, 320, DM.ya + 6, 'ls') + K.l(20, DM.yb + 6, 320, DM.yb + 6, 'ls');
      for (let m = 0; m <= 20; m += 5) s += K.l(X(m), DM.yb + 6, X(m), DM.yb + 11, 'lm') + K.t(X(m), DM.yb + 26, m, 's tm');
      s += K.t(X(20) + 8, DM.yb + 26, 'm', 's tm', 'start');
      mem.rastros.forEach(q => { s += K.c(X(Math.min(20, q.v.f / p.mb * 4.5)), DM.yb + 6, 4, 'fM rastro'); });
      s += carrito(K, X(xa), DM.ya, 'fA') + bloques(K, X(xa), DM.ya + 8, p.ma) + carrito(K, X(xb), DM.yb, 'fG') + bloques(K, X(xb), DM.yb + 8, p.mb);
      if (t === 0) s += K.ar(DM.x0 + 22, DM.ya - 6, DM.x0 + 22 + p.fa * DM.e, DM.ya - 6, 'la gr') + K.ar(DM.x0 + 22, DM.yb - 6, DM.x0 + 22 + v.f * DM.e, DM.yb - 6, 'lg gr');
      if (t >= 1) s += sello(K, 150, 200, 190, `a los 3 s · A: ${r2(xa)} m · B: ${r2(xb)} m`, v.f * p.ma === p.fa * p.mb);
      return s;
    },
  });

  // El ascensor que sube parejo: se arrastra la fuerza del cable. Parejo es neta cero: ni más ni menos que el peso.
  const AS = { cx: 170, top: 130, e: 80 };
  XG.tacto('movimiento-ascensor', {
    guia: G1('Estira hacia arriba la flecha del cable hasta la fuerza con que debe halar.'),
    pie: 'Arrastra la punta de la flecha del cable.', alto: () => 240, vive: true,
    ini: () => ({ T: 0 }),
    asas: p => [{ k: 'T', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [AS.cx, AS.top - v.T / p.max * AS.e], de: (x, y) => (AS.top - y) / AS.e * p.max }],
    ok: (v, p) => v.T === p.m * 10,
    sol: p => ({ T: p.m * 10 }), texto: p => `el cable hala con ${mil(p.m * 10)} N`,
    vivo: v => `el cable hala con ${mil(v.T)} N hacia arriba`,
    dib(v, K, p, f, mem) {
      const W = p.m * 10, a = (v.T - W) / p.m, dy = -tope(a * 4 * f * f, -22, 22), y = AS.top + dy, corre = (mem.reloj || 0) * 30;
      let s = K.r(108, 8, 124, 228, 'fn', 4);
      for (let i = 0; i < 6; i++) { const q = 12 + ((i * 40 + corre) % 220); s += K.l(108, q, 118, q, 'lm') + K.l(222, q, 232, q, 'lm'); }
      s += K.l(AS.cx, 8, AS.cx, y, 'lm') + K.r(140, y, 60, 50, 'fc', 4) + K.l(170, y + 6, 170, y + 44, 'ls') + K.t(170, y + 66, `${p.m} kg`, 's tm');
      s += K.t(54, 110, 'sube parejo', 's tm') + K.t(54, 127, `a ${p.v0} m/s`, 's tm');
      s += K.ar(AS.cx, y, AS.cx, y - v.T / p.max * AS.e, 'la gr');
      s += K.f(f, K.ar(AS.cx + 14, y + 50, AS.cx + 14, y + 50 + W / p.max * AS.e, 'lf gr') + K.t(AS.cx + 22, y + 50 + W / p.max * AS.e - 6, 'peso', 's tf', 'start')
        + K.t(282, 104, 'un segundo', 's tm') + K.t(282, 120, 'después va a', 's tm') + K.t(282, 140, `${sig(p.v0 + a)} m/s`, `s ${v.T === W ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => (v.T > p.m * 10 ? 'Con el cable halando más que el peso sobra fuerza hacia arriba: el ascensor subiría cada vez más rápido, no parejo.'
      : 'Con el cable halando menos que el peso sobra fuerza hacia abajo: el ascensor iría frenando. Para subir parejo no puede sobrar nada.'),
    bien: (v, p) => `Pesa ${p.m} × 10 = ${mil(p.m * 10)} N. Subir parejo es no cambiar el movimiento: neta cero, el cable hala justo ${mil(p.m * 10)} N.`,
    lee: (v, p) => `$${r2(v.T)} - ${p.m * 10} = ${sig(v.T - p.m * 10)}$ N de fuerza neta`,
  });

  // Los patinadores: Ana empuja a Beto. Se arrastra la fuerza que recibe Ana: igual de grande, en sentido contrario.
  const PA = { ox: 104, e: 0.45 };
  const patin = (K, x, cls) => K.c(x, 98, 9, cls) + K.r(x - 9, 108, 18, 34, cls, 5) + K.l(x - 10, 146, x + 10, 146, 'lm gr') + K.c(x - 6, 150, 2.5, 'fk') + K.c(x + 6, 150, 2.5, 'fk');
  XG.tacto('movimiento-pares', {
    guia: G1('Estira la flecha de la fuerza que recibe Ana: escoge hacia dónde va y qué tan grande es.'),
    pie: 'Arrastra la punta de la fuerza sobre Ana.', alto: () => 204,
    ini: () => ({ r: 0 }),
    asas: p => [{ k: 'r', min: -p.max, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [PA.ox + v.r * PA.e, 60], de: x => (x - PA.ox) / PA.e }],
    ok: (v, p) => v.r === -p.f,
    sol: p => ({ r: -p.f }), texto: p => `${p.f} N hacia la izquierda`,
    vivo: v => (Math.abs(v.r) < 1e-9 ? 'fuerza sobre Ana: 0 N' : `fuerza sobre Ana: ${r2(Math.abs(v.r))} N hacia la ${lado(v.r)}`),
    dib(v, K, p, f) {
      const aA = v.r / p.ma, aB = p.f / p.mb, xa = 142 + tope(aA * 15 * f * f, -90, 14), xb = 198 + aB * 15 * f * f;
      let s = K.l(14, 153, 326, 153, 'lm') + patin(K, xa, 'fG') + patin(K, xb, 'fA') + (f ? '' : K.l(xa + 9, 118, xb - 9, 118, 'lm gr'));
      s += K.t(60, 176, `Ana · ${p.ma} kg`, 's tg') + K.t(280, 176, `Beto · ${p.mb} kg`, 's ta');
      s += K.ar(236, 60, 236 + p.f * PA.e, 60, 'la gr') + K.t(236 + p.f * PA.e / 2, 48, `sobre Beto: ${p.f} N`, 's ta');
      s += K.l(PA.ox, 52, PA.ox, 68, 'lm') + K.ar(PA.ox, 60, PA.ox + v.r * PA.e, 60, 'lg gr') + K.t(PA.ox, 30, 'sobre Ana', 's tg');
      s += K.f(f, K.t(60, 194, `${sig(Math.abs(aA))} m/s²`, `s ${v.r === -p.f ? 'to' : 'tf'}`) + K.t(280, 194, `${sig(aB)} m/s²`, 's to'));
      return s;
    },
    aviso: (v, p) => (v.r === 0 ? 'Nadie empuja sin que lo empujen: si Ana empuja a Beto, Beto empuja a Ana. Esa fuerza actúa sobre ella y no se anula con la otra, que actúa sobre él.'
      : v.r > 0 ? 'La fuerza que recibe Ana va en sentido contrario a la que ella le hace a Beto: se separan, no se van juntos.'
        : 'Las dos fuerzas del par son igual de grandes, pesen lo que pesen los patinadores. Lo que cambia con la masa es cuánto acelera cada uno.'),
    bien: (v, p) => `Beto la empuja con ${p.f} N hacia la izquierda. Ana acelera ${p.f} ÷ ${p.ma} = ${r2(p.f / p.ma)} m/s² y Beto, ${p.f} ÷ ${p.mb} = ${r2(p.f / p.mb)}: misma fuerza, distinta masa.`,
    lee: (v, p) => `$${p.f} \\div ${p.ma} = ${r2(p.f / p.ma)}$ y $${p.f} \\div ${p.mb} = ${r2(p.f / p.mb)}$ m/s²`,
  });

  // El roce escondido: las fotos del velocímetro dicen cuánto acelera la caja; de ahí sale la neta y, con el empuje, el roce.
  const RO = { e: 1.2 };
  const roA = p => p.vs[1] - p.vs[0];
  XG.tacto('movimiento-roce-oculto', {
    guia: G1('Estira hacia la izquierda la flecha del roce hasta la fuerza que explica las fotos.'),
    pie: 'Arrastra la punta de la flecha del roce.', alto: () => 204,
    ini: () => ({ r: 0 }),
    asas: p => [{ k: 'r', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [150 - v.r * RO.e, 150], de: x => (150 - x) / RO.e }],
    ok: (v, p) => v.r === p.emp - p.m * roA(p),
    sol: p => ({ r: p.emp - p.m * roA(p) }), texto: p => `roce de ${p.emp - p.m * roA(p)} N`,
    vivo: v => `roce: ${r2(v.r)} N hacia la izquierda`,
    dib(v, K, p, f) {
      let s = '';
      p.vs.forEach((q, i) => { s += K.r(14 + i * 80, 10, 72, 40, 'fc', 6) + K.t(50 + i * 80, 26, `a los ${i} s`, 's tm') + K.t(50 + i * 80, 43, `${q} m/s`, 's'); });
      s += K.l(14, 164, 326, 164, 'lm') + K.r(150, 124, 40, 40, 'fc', 4) + K.t(170, 118, `${p.m} kg`, 's tm');
      s += K.ar(190, 138, 190 + p.emp * RO.e, 138, 'la gr') + K.t(190 + p.emp * RO.e / 2, 128, `empuje ${p.emp} N`, 's ta');
      s += K.ar(150, 150, 150 - v.r * RO.e, 150, 'lf gr');
      const neta = p.emp - v.r;
      s += K.f(f, K.t(170, 192, `neta ${sig(neta)} N: ganaría ${sig(neta / p.m)} m/s cada segundo`, `s ${v.r === p.emp - p.m * roA(p) ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => `Con ese roce la neta sería de ${sig(p.emp - v.r)} N y la caja ganaría ${sig((p.emp - v.r) / p.m)} m/s cada segundo. Las fotos muestran otra cosa: mira cuánto gana de una a la siguiente.`,
    bien: (v, p) => `Gana ${roA(p)} m/s cada segundo: la neta es ${p.m} × ${roA(p)} = ${p.m * roA(p)} N. Como la empujan con ${p.emp} N, el roce se lleva ${p.emp} − ${p.m * roA(p)} = ${p.emp - p.m * roA(p)} N.`,
    lee: (v, p) => `$(${p.emp} - ${r2(v.r)}) \\div ${p.m} = ${sig((p.emp - v.r) / p.m)}$ m/s²`,
  });

  // La moto que frena: se escoge la fuerza de los frenos para que quede quieta justo a tiempo. Encadena a = Δv ÷ t con F = m · a.
  const fmR = p => F => 60 + F / p.max * 200;
  XG.ensayo('movimiento-frena-moto', {
    guia: G1('Mueve la palanca para escoger la fuerza de los frenos y toca ▶: la moto frena.'),
    pie: 'Escoge la fuerza de los frenos y lanza.', alto: () => 222, ms: 2800,
    lanza: () => [312, 196],
    ini: () => ({ F: 0 }),
    asas: p => { const R = fmR(p); return [{ k: 'F', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [R(v.F), 190], de: x => (x - 60) / 200 * p.max }]; },
    logra: (v, p) => v.F * p.T === p.m * p.v0,
    resultado(v, p) {
      const a = v.F / p.m, vf = r2(p.v0 - a * p.T);
      return v.F * p.T === p.m * p.v0 ? `Pierde ${r2(a)} m/s cada segundo y queda quieta justo a los ${p.T} s.`
        : vf > 0 ? `Con ${mil(v.F)} N pierde ${r2(a)} m/s cada segundo: a los ${p.T} s todavía iba a ${vf} m/s.` : `Con ${mil(v.F)} N pierde ${r2(a)} m/s cada segundo: quedó quieta a los ${r2(p.v0 / a)} s, antes de tiempo.`;
    },
    sol: p => ({ F: p.m * p.v0 / p.T }), texto: p => `${mil(p.m * p.v0 / p.T)} N`,
    aviso: () => 'Primero halla cuánta velocidad tiene que perder en cada segundo para llegar a cero a tiempo: esa es la aceleración. La fuerza es la masa por esa aceleración.',
    bien: (v, p) => `Debe perder ${p.v0} ÷ ${p.T} = ${r2(p.v0 / p.T)} m/s cada segundo. Fuerza = ${p.m} × ${r2(p.v0 / p.T)} = ${mil(p.m * p.v0 / p.T)} N.`,
    lee: (v, p) => `$${r2(v.F)} \\div ${p.m} = ${r2(v.F / p.m)}$ m/s cada segundo`,
    dib(v, K, p, t, mem) {
      const R = fmR(p), a = v.F / p.m, ts = a > 0 ? Math.min(p.T, p.v0 / a) : p.T, tau = Math.min(p.T * t, ts), x = p.v0 * tau - a * tau * tau / 2, vel = Math.max(0, p.v0 - a * tau), X = m => 20 + tope(m, 0, 100) * 2.95;
      let s = K.t(14, 22, `moto con conductor: ${p.m} kg · va a ${p.v0} m/s`, 's', 'start') + K.t(14, 40, `debe quedar quieta justo a los ${p.T} s`, 's tg', 'start');
      s += K.r(14, 84, 312, 22, 'fz', 5) + K.l(20, 95, 320, 95, 'lm d');
      for (let m = 0; m <= 100; m += 20) s += K.l(X(m), 106, X(m), 111, 'lm') + K.t(X(m), 124, m, 's tm');
      mem.rastros.forEach(q => { const qa = q.v.F / p.m, qt = qa > 0 ? Math.min(p.T, p.v0 / qa) : p.T; s += K.c(X(p.v0 * qt - qa * qt * qt / 2), 95, 4, 'fM rastro'); });
      s += K.r(X(x) - 13, 80, 26, 8, 'fA', 3) + K.c(X(x) - 10, 92, 5, 'fk') + K.c(X(x) + 10, 92, 5, 'fk') + K.c(X(x) + 2, 73, 4, 'fG');
      if (t > 0) s += K.r(80, 134, 180, 24, t >= 1 ? (v.F * p.T === p.m * p.v0 ? 'bien' : 'mal') : 'fc', 4) + K.t(170, 150, `${n1(p.T * t).toFixed(1)} s · va a ${n1(vel).toFixed(1)} m/s`, 's');
      s += K.t(160, 174, `los frenos hacen ${mil(v.F)} N`, 's ta') + K.l(60, 190, 260, 190, 'lm gr');
      for (let q = 0; q <= p.max; q += p.paso * 5) s += K.l(R(q), 186, R(q), 194, 'lm');
      return s;
    },
  });

  // En movimiento: sobre la caja actúan dos fuerzas; se estira la que falta para que el movimiento no cambie y se suelta.
  const suma = t => t.fs.reduce((a, b) => a + b, 0);
  XG.suelta('movimiento-equilibra-flecha', {
    guia: G1('Estira la flecha que falta, hacia un lado o hacia el otro, y suéltala: se ve qué le pasa a la caja.'),
    alto: 200, ms: 1700, pie: 'Estira la fuerza que falta y suelta.',
    asa: () => ({ min: -150, max: 150, paso: 5, ini: 0, cara: XG.asa.h, en: x => [170 + x, 122], de: px => px - 170 }),
    meta: t => -suma(t),
    dib(t, x, K, p, f) {
      const neta = suma(t) + x, dx = tope(neta * 0.6 * f * f, -90, 90), cx = 170 + dx;
      let s = K.l(14, 142, 326, 142, 'lm') + K.r(cx - 20, 102, 40, 40, 'fc', 4);
      t.fs.forEach((F, i) => {
        const y = 44 + i * 26, x0 = cx + (F > 0 ? 20 : -20), x1 = x0 + F * 0.9;
        s += K.l(x0, y, x0, 102, 'ls') + K.ar(x0, y, x1, y, 'la gr') + K.t((x0 + x1) / 2, y - 7, `${Math.abs(F)} N`, 's ta');
      });
      if (f === 0) s += K.ar(170, 122, 170 + x, 122, 'lg gr') + K.t(170, 166, x ? `${Math.abs(x)} N hacia la ${lado(x)}` : 'la fuerza que falta', 's tg');
      if (f >= 1) s += sello(K, 170, 174, 220, neta === 0 ? 'neta cero: su movimiento no cambia' : `sobran ${Math.abs(neta)} N hacia la ${lado(neta)}`, neta === 0);
      return s;
    },
    falla: (t, x) => { const n = suma(t) + x; return `Con ${Math.abs(x)} N hacia la ${lado(x)} sobran ${Math.abs(n)} N hacia la ${lado(n)}: el movimiento cambiaría.`; },
    cuenta: t => `$${t.fs.map((F, i) => (i ? (F < 0 ? `- ${-F}` : `+ ${F}`) : sig(F).replace('−', '-'))).join(' ')} ${suma(t) > 0 ? `- ${suma(t)}` : `+ ${-suma(t)}`} = 0$`,
  });

  // ══ icf-cn-movimiento-3 · Gravedad ══

  // El robot explorador en la Luna: la masa se queda; el peso baja a la sexta parte. Dos reglas con su aguja.
  const BL = { y0: 196, h: 150 };
  const blY = (x, max) => BL.y0 - x / max * BL.h;
  XG.tacto('movimiento-bascula-luna', {
    guia: G1('Sube las dos agujas: lo que marcaría la balanza y lo que marcaría el dinamómetro en la Luna.'),
    pie: 'Arrastra las dos agujas.', alto: () => 222,
    ini: () => ({ m: 0, w: 0 }),
    asas: p => [{ k: 'm', min: 0, max: p.mmax, paso: p.mpaso, cara: XG.asa.v, en: v => [222, blY(v.m, p.mmax)], de: (x, y) => (BL.y0 - y) / BL.h * p.mmax },
      { k: 'w', min: 0, max: p.wmax, paso: p.wpaso, cara: XG.asa.v, en: v => [300, blY(v.w, p.wmax)], de: (x, y) => (BL.y0 - y) / BL.h * p.wmax }],
    ok: (v, p) => v.m === p.m && v.w === p.m * 10 / 6,
    sol: p => ({ m: p.m, w: p.m * 10 / 6 }), texto: p => `masa ${p.m} kg y peso ${p.m * 10 / 6} N`,
    vivo: v => `en la Luna: masa ${r2(v.m)} kg · peso ${r2(v.w)} N`,
    dib(v, K, p, f) {
      let s = K.r(14, 14, 138, 196, 'fc', 8) + K.t(83, 34, 'En la Tierra', 's') + K.l(83, 44, 83, 70, 'lm') + K.r(63, 70, 40, 34, 'fz', 5) + K.c(74, 82, 3.5, 'fA sn') + K.c(92, 82, 3.5, 'fA sn') + K.c(71, 108, 5, 'fk') + K.c(95, 108, 5, 'fk');
      s += K.t(24, 142, 'balanza', 's tm', 'start') + K.t(142, 142, `${p.m} kg`, 's', 'end') + K.t(24, 164, 'dinamómetro', 's tm', 'start') + K.t(142, 164, `${p.m * 10} N`, 's', 'end');
      s += K.t(24, 192, 'sus piezas: las mismas', 's tm', 'start');
      s += K.t(250, 20, 'En la Luna', 's') + K.t(206, 38, 'kg', 's tm') + K.t(284, 38, 'N', 's tm');
      s += K.l(206, BL.y0, 206, BL.y0 - BL.h, 'lm') + K.l(284, BL.y0, 284, BL.y0 - BL.h, 'lm');
      for (let q = 0; q <= p.mmax; q += p.mpaso) s += K.l(202, blY(q, p.mmax), 206, blY(q, p.mmax), 'lm') + (q % 10 ? '' : K.t(198, blY(q, p.mmax) + 4, q, 's tm', 'end'));
      for (let q = 0; q <= p.wmax; q += p.wpaso) s += K.l(280, blY(q, p.wmax), 284, blY(q, p.wmax), 'lm') + (q % 100 ? '' : K.t(276, blY(q, p.wmax) + 4, q, 's tm', 'end'));
      s += K.l(206, blY(v.m, p.mmax), 222, blY(v.m, p.mmax), 'la gr') + K.l(284, blY(v.w, p.wmax), 300, blY(v.w, p.wmax), 'la gr');
      s += K.f(f, K.c(206, blY(p.m, p.mmax), 4.5, v.m === p.m ? 'fo' : 'fF') + K.c(284, blY(p.m * 10 / 6, p.wmax), 4.5, v.w === p.m * 10 / 6 ? 'fo' : 'fF'));
      return s;
    },
    aviso: (v, p) => (v.m !== p.m ? 'La masa es la cantidad de materia: el robot no perdió piezas en el viaje. Lo que cambia con el lugar es la fuerza con que lo atraen.'
      : v.w >= p.m * 10 ? 'En la Luna la gravedad es más débil que en la Tierra: la misma masa es atraída con mucha menos fuerza.' : 'En la Luna el peso es cerca de la sexta parte del que tiene en la Tierra: reparte el peso de aquí entre seis.'),
    bien: (v, p) => `La masa sigue en ${p.m} kg: tiene la misma materia. El peso baja a la sexta parte: ${p.m * 10} ÷ 6 = ${p.m * 10 / 6} N.`,
    lee: (v, p) => `$${p.m * 10} \\div 6 = ${p.m * 10 / 6}$ N`,
  });

  // La llave en la estación: todo cae junto. Se pone la llave donde estará un segundo después de soltarla.
  const cbY = k => 188 - k * 34;
  XG.tacto('movimiento-cabina-cae', {
    guia: G1('Baja la llave hasta donde estará, dentro de la estación, un segundo después de que la suelten.'),
    pie: 'Arrastra la llave dentro de la estación.', alto: () => 232, vive: true,
    ini: p => ({ k: p.ini }),
    asas: p => [{ k: 'k', min: 0, max: p.n, paso: 1, cara: XG.asa.v, en: v => [210, cbY(v.k)], de: (x, y) => (188 - y) / 34 }],
    ok: (v, p) => v.k === p.mano,
    sol: p => ({ k: p.mano }), texto: () => 'a la altura de la mano que la soltó',
    dib(v, K, p, f, mem) {
      const c = mem.reloj || 0;
      let s = '';
      for (let i = 0; i < 8; i++) s += K.c(i % 2 ? 30 + (i * 13) % 40 : 270 + (i * 17) % 50, 226 - ((i * 47 + c * 26) % 220), 1.6, 'fn sn');
      s += K.r(90, 30, 160, 176, 'fc', 12) + K.c(124, 66, 20, 'fz') + K.arc(124, 96, 30, 50, 130, 'la') + K.r(196, 34, 28, 10, 'fz', 2);
      s += K.c(150, 100, 9, 'fG') + K.r(141, 110, 18, 36, 'fG', 6) + K.l(159, 116, 178, cbY(p.mano), 'lg gr') + K.c(180, cbY(p.mano), 3.5, 'fG') + K.l(144, 146, 138, 168, 'lg gr') + K.l(156, 146, 162, 168, 'lg gr');
      for (let k = 0; k <= p.n; k++) s += K.l(232, cbY(k), 240, cbY(k), 'lm');
      s += K.t(246, 48, 'techo', 's tm', 'end') + K.t(246, 202, 'piso', 's tm', 'end') + K.r(204, cbY(v.k) - 3, 14, 6, 'fA', 2) + K.c(201, cbY(v.k), 4.5, 'fA');
      s += K.t(170, 224, 'la estación da vueltas alrededor de la Tierra', 's tm');
      s += K.f(f, K.l(183, cbY(p.mano), 232, cbY(p.mano), 'lo d') + K.c(210, cbY(p.mano), 5, 'fo') + K.t(44, 110, 'todo cae', 's to') + K.t(44, 126, 'a la vez', 's to') + K.ar(44, 136, 44, 166, 'lo'));
      return s;
    },
    aviso: (v, p) => (v.k < p.mano ? 'La llave sí cae, pero el piso, la astronauta y toda la estación caen igual de rápido: el piso nunca la alcanza.'
      : 'Nada la empuja hacia arriba ni la deja atrás: cae, como todo en la estación. Piensa cuánto cae en ese mismo segundo la mano que la soltó.'),
    bien: () => 'La llave cae, y la mano, el piso y la estación caen lo mismo: vista desde adentro se queda flotando donde la soltaron. Sí hay gravedad; lo que no hay es un piso que la detenga.',
    lee: () => 'orbitar es caer sin llegar al suelo',
  });

  // La montaña de Newton: se escoge la velocidad de lado. Poca: cae. Mucha: se aleja. La justa: órbita circular.
  const OR = { cx: 150, cy: 135, R: 46, r0: 1.15 };
  const orbitas = new Map();
  const orbita = (k, p) => {
    const key = `${r2(k)}/${p.vc}`;
    if (orbitas.has(key)) return orbitas.get(key);
    let x = 0, y = OR.r0, vx = k / p.vc * Math.sqrt(1 / OR.r0), vy = 0, ang = 0, fin = 'tope', rmax = OR.r0;
    const pts = [[x, y]], dt = 0.01;
    for (let i = 0; i < 5000; i++) {
      const r = Math.hypot(x, y), g = -1 / (r * r * r);
      vx += g * x * dt; vy += g * y * dt;
      const nx = x + vx * dt, ny = y + vy * dt;
      ang += Math.abs(Math.atan2(x * ny - y * nx, x * nx + y * ny));
      x = nx; y = ny;
      const rr = Math.hypot(x, y); rmax = Math.max(rmax, rr);
      if (i % 4 === 3) pts.push([x, y]);
      if (rr < 1) { fin = 'cae'; break; }
      if (rr > 3.4) { fin = 'lejos'; break; }
      if (ang >= 2 * Math.PI) { fin = 'vuelta'; break; }
    }
    const o = { pts, fin, ang, rmax };
    if (orbitas.size > 60) orbitas.clear();
    orbitas.set(key, o);
    return o;
  };
  const orPx = ([x, y]) => [OR.cx + x * OR.R, OR.cy - y * OR.R];
  const orTip = k => 160 + k * 14;
  XG.ensayo('movimiento-canon-orbita', {
    guia: G1('Estira la flecha para escoger la velocidad de lado y toca ▶: la bola sale desde la montaña.'),
    pie: 'Escoge la velocidad de lado y lanza la bola.', alto: () => 250, ms: 3000, intentos: 4,
    lanza: () => [312, 226],
    ini: p => ({ k: p.ini }),
    asas: p => [{ k: 'k', min: p.min, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [orTip(v.k), 82], de: x => (x - 160) / 14 }],
    logra: (v, p) => v.k === p.vc,
    resultado(v, p) {
      const o = orbita(v.k, p);
      return v.k === p.vc ? 'Dio la vuelta completa siempre a la misma altura: quedó en órbita circular.'
        : o.fin === 'cae' ? `Cayó al suelo: alcanzó a recorrer cerca del ${Math.round(o.ang / (2 * Math.PI) * 100)} % de la vuelta.`
          : o.fin === 'vuelta' ? 'No cayó, pero se alejó mucho más alto que la montaña: su órbita es un óvalo, no un círculo.' : 'No cayó: va tan rápido que se alejó hasta salirse del dibujo.';
    },
    sol: p => ({ k: p.vc }), texto: p => `unos ${p.vc} km/s`,
    aviso: () => 'A más velocidad de lado, más lejos cae. Si toca el suelo, le falta velocidad; si se aleja, le sobra: con la justa cae siguiendo la curva de la Tierra.',
    bien: (v, p) => `A unos ${p.vc} km/s la bola cae todo el tiempo, pero la Tierra se curva debajo de ella al mismo ritmo: nunca llega al suelo. Eso es estar en órbita.`,
    lee: v => `velocidad de lado: ${r2(v.k)} km/s`,
    dib(v, K, p, t, mem) {
      const o = orbita(v.k, p), n = t > 0 ? Math.max(2, Math.ceil(o.pts.length * t)) : 1, ya = o.pts.slice(0, n).map(orPx), [bx, by] = ya[ya.length - 1];
      let s = K.c(OR.cx, OR.cy, OR.R, 'fa') + K.t(OR.cx, OR.cy + 4, 'Tierra', 's') + K.p([[OR.cx - 7, OR.cy - OR.R + 3], [OR.cx, OR.cy - OR.R * OR.r0 + 1], [OR.cx + 7, OR.cy - OR.R + 3]], 'fz');
      s += K.t(14, 22, 'sin aire · desde una montaña altísima', 's tm', 'start');
      mem.rastros.forEach(q => { s += K.pl(orbita(q.v.k, p).pts.map(orPx), 'lm rastro'); });
      if (t === 0) s += K.ar(OR.cx + 4, 82, orTip(v.k), 82, 'la gr') + K.t(orTip(v.k), 62, `${r2(v.k)} km/s`, 's ta');
      else s += K.pl(ya, 'la gr');
      s += K.c(bx, by, 4.5, 'fG');
      if (t >= 1) s += sello(K, 76, 236, 130, v.k === p.vc ? 'órbita circular' : o.fin === 'cae' ? 'cayó al suelo' : 'se alejó', v.k === p.vc);
      return s;
    },
  });

  // Pluma y moneda en dos tubos: con aire la pluma se retrasa; al vacío llegan juntas.
  const pmY = k => 52 + k * 28;
  const pluma = (K, x, y, cls) => K.p([[x, y - 11], [x + 5, y - 2], [x + 2, y + 9], [x - 2, y + 9], [x - 5, y - 2]], cls) + K.l(x, y - 9, x, y + 13, 'lm');
  XG.tacto('movimiento-pluma-moneda', {
    guia: G1('En cada tubo, baja la pluma hasta donde estará cuando la moneda toque el fondo.'),
    pie: 'Arrastra la pluma de cada tubo.', alto: () => 226, vive: true,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => [['a', 122], ['b', 262]].map(([k, x]) => ({ k, min: 0, max: p.n, paso: 1, inv: true, cara: XG.asa.v, en: v => [x, pmY(v[k])], de: (q, y) => (y - 52) / 28 })),
    ok: (v, p) => v.b === p.n && v.a >= 1 && v.a < p.n,
    sol: p => ({ a: 2, b: p.n }), texto: () => 'al vacío llegan juntas; con aire la pluma va retrasada',
    dib(v, K, p, f, mem) {
      const c = mem.reloj || 0, ym = 52 + (pmY(p.n) - 52) * f * f;
      let s = K.t(100, 24, 'con aire', 's') + K.t(240, 24, 'al vacío', 's');
      [70, 210].forEach(x => { s += K.r(x, 36, 60, 172, 'fc', 8) + K.r(x - 4, 30, 68, 8, 'fz', 3) + K.r(x - 4, 206, 68, 8, 'fz', 3); });
      if (!f) for (let i = 0; i < 9; i++) s += K.c(76 + (i * 23 + Math.sin(c * 1.3 + i) * 5 + 50) % 48, 46 + (i * 37 + c * 9) % 152, 1.8, 'fA sn');
      s += K.c(84, ym, 6, 'fg') + K.c(224, ym, 6, 'fg') + pluma(K, 104, pmY(v.a), 'fG') + pluma(K, 244, pmY(v.b), 'fG');
      s += K.f(f, K.c(104, 52 + (pmY(2) - 52) * f, 4, v.a >= 1 && v.a < p.n ? 'fo' : 'fF') + K.c(244, ym, 4, v.b === p.n ? 'fo' : 'fF'));
      return s;
    },
    aviso: (v, p) => (v.b !== p.n ? 'En el tubo al vacío no hay aire que frene a la pluma: nada distingue su caída de la de la moneda.'
      : v.a >= p.n ? 'En el tubo con aire, el aire frena mucho más a la pluma que a la moneda: no pueden llegar juntas.' : 'La pluma también cae en el aire, solo que más despacio: no se queda arriba.'),
    bien: () => 'Sin aire, pluma y moneda caen igual y llegan juntas. Con aire la pluma va retrasada: el aire la frena más en proporción a su peso; no es que la gravedad la hale menos.',
    lee: () => 'sin aire, la masa no cambia la caída',
  });

  // El pozo: la piedra tarda tantos segundos en tocar el agua. Se pone el nivel del agua y se suelta la piedra.
  const pzY = d => 44 + d * 2.2;
  XG.ensayo('movimiento-pozo', {
    guia: G1('Sube o baja el nivel del agua y toca ▶: la piedra cae y el cronómetro mide.'),
    pie: 'Pon el nivel del agua y suelta la piedra.', alto: () => 250, ms: 2400,
    lanza: () => [300, 222],
    ini: p => ({ d: p.paso }),
    asas: p => [{ k: 'd', min: p.paso, max: p.max, paso: p.paso, inv: true, cara: XG.asa.v, en: v => [160, pzY(v.d)], de: (x, y) => (y - 44) / 2.2 }],
    logra: (v, p) => v.d === 5 * p.T * p.T,
    resultado(v, p) {
      const tf = Math.sqrt(v.d / 5);
      return `Con el agua a ${r2(v.d)} m, la piedra tardó ${n1(tf).toFixed(1)} s${v.d === 5 * p.T * p.T ? ': justo lo que marcó el cronómetro' : tf < p.T ? ': menos de lo que marcó el cronómetro' : ': más de lo que marcó el cronómetro'}.`;
    },
    sol: p => ({ d: 5 * p.T * p.T }), texto: p => `el agua está a ${5 * p.T * p.T} m`,
    aviso: () => 'La piedra no baja a una sola velocidad: parte de cero y va cada vez más rápido. Halla con qué velocidad llega, saca la media entre el comienzo y el final, y multiplícala por el tiempo.',
    bien: (v, p) => `A los ${p.T} s va a ${p.T} × 10 = ${10 * p.T} m/s. Su media es (0 + ${10 * p.T}) ÷ 2 = ${5 * p.T} m/s: en ${p.T} s baja ${5 * p.T} × ${p.T} = ${5 * p.T * p.T} m.`,
    lee: (v, p) => `$\\dfrac{0 + ${10 * p.T}}{2} \\cdot ${p.T} = ${5 * p.T * p.T}$ m`,
    dib(v, K, p, t, mem) {
      const tf = Math.sqrt(Math.max(0, v.d) / 5), tau = tf * t, y = t > 0 ? pzY(5 * tau * tau) : 38;
      let s = K.l(14, 44, 326, 44, 'lm') + K.r(120, 44, 80, 190, 'fc', 0) + K.r(120, pzY(v.d), 80, 234 - pzY(v.d), 'fa', 0) + K.r(110, 30, 14, 14, 'fz', 2) + K.r(196, 30, 14, 14, 'fz', 2);
      for (let d = 0; d <= p.max; d += 10) s += K.l(120, pzY(d), 127, pzY(d), 'lm') + K.t(112, pzY(d) + 4, d, 's tm', 'end');
      s += K.t(60, 28, 'hondo, en m', 's tm');
      mem.rastros.forEach(q => { s += K.l(132, pzY(q.v.d), 200, pzY(q.v.d), 'lm rastro'); });
      s += K.c(160, y, 5, 'fk');
      s += K.r(218, 56, 108, 54, 'fz', 6) + K.t(272, 74, 'cronómetro: toca', 's tc') + K.t(272, 92, `el agua a los ${p.T} s`, 's tc');
      s += K.t(272, 132, 'sin aire: gana', 's tm') + K.t(272, 148, '10 m/s cada segundo', 's tm');
      if (t > 0) s += K.r(226, 162, 92, 26, t >= 1 ? (v.d === 5 * p.T * p.T ? 'bien' : 'mal') : 'fc', 4) + K.t(272, 180, `${n1(tau).toFixed(1)} s`, 's');
      return s;
    },
  });

  // El saco que se lanza hacia abajo desde un globo: ya sale con velocidad y gana 10 m/s cada segundo.
  const SG = p => PL(44, 196, 270, 150, p.xm, p.ym);
  XG.tacto('movimiento-saco-globo', {
    guia: G1('Sube los tres puntos hasta la velocidad que lleva el saco en cada instante.'),
    pie: 'Arrastra los tres puntos de la gráfica.', alto: () => 232,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: p => { const g = SG(p); return VK.map((k, i) => ({ k, min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(p.ts[i]), g.Y(v[k])], de: (x, y) => g.dy(y) })); },
    ok: (v, p) => p.ts.every((t, i) => v[VK[i]] === p.v0 + 10 * t),
    sol: p => Object.fromEntries(p.ts.map((t, i) => [VK[i], p.v0 + 10 * t])), texto: p => p.ts.map(t => `${p.v0 + 10 * t} m/s`).join(', '),
    dib(v, K, p, f) {
      const g = SG(p), pts = [[0, p.v0], ...p.ts.map((t, i) => [t, v[VK[i]]])];
      let s = rejilla(K, g, 1, 10, { ex: 'segundos' }) + K.t(g.x0 - 5, 38, 'm/s', 's tm', 'end');
      s += K.c(84, 68, 15, 'fG') + K.l(76, 81, 80, 96, 'lm') + K.l(92, 81, 88, 96, 'lm') + K.r(78, 96, 12, 9, 'fz', 2) + K.r(98, 104, 7, 8, 'fk', 2) + K.ar(101, 114, 101, 128, 'lm');
      s += K.pl(pts.map(([x, y]) => [g.X(x), g.Y(y)]), 'la gr') + K.c(g.X(0), g.Y(p.v0), 5, 'fA') + K.t(g.X(0) + 9, g.Y(p.v0) - 8, `sale a ${p.v0} m/s`, 's ta', 'start');
      p.ts.forEach((t, i) => { s += K.f(f, K.c(g.X(t), g.Y(p.v0 + 10 * t), 4.5, v[VK[i]] === p.v0 + 10 * t ? 'fo' : 'fF')); });
      return s;
    },
    aviso: (v, p) => (p.ts.every((t, i) => v[VK[i]] === 10 * t) ? 'Así sería si el saco se soltara desde el reposo. Pero ya salía con velocidad: a lo que gana en la caída súmale la que traía.'
      : 'Sin aire, cada segundo gana 10 m/s: junta lo que gana en esos segundos y súmalo a la velocidad con que salió.'),
    bien: (v, p) => `Sale a ${p.v0} m/s y gana 10 cada segundo: ${p.ts.map(t => `${p.v0} + ${10 * t} = ${p.v0 + 10 * t}`).join(', ')} m/s.`,
    lee: (v, p) => `$v = ${p.v0} + 10\\,t$`,
  });

  // En movimiento: se lleva el cronómetro al instante pedido y se suelta el objeto: cae de verdad (v = 10 t, d = 5 t²).
  const SR = { S: t => 40 + t * 45 };
  XG.suelta('movimiento-suelta-reloj', {
    guia: G1('Lleva la marca del cronómetro al instante que pide el reto y suéltala: el objeto cae.'),
    alto: 200, ms: 2000, pie: 'Lleva el cronómetro al instante y suelta.',
    asa: () => ({ min: 0, max: 6, paso: 0.5, ini: 0, cara: XG.asa.h, en: x => [SR.S(x), 172], de: px => (px - 40) / 45 }),
    meta: t => (t.tipo === 'v' ? t.val / 10 : Math.sqrt(t.val / 5)),
    dib(t, x, K, p, f) {
      const tau = x * f, d = 5 * tau * tau, vel = 10 * tau, Y = m => 22 + m * 0.68, logro = t.tipo === 'v' ? 10 * x : 5 * x * x;
      let s = K.r(250, 14, 76, 8, 'fz', 2) + K.l(288, 22, 288, 146, 'ls');
      for (let m = 0; m <= 180; m += 30) s += K.l(288, Y(m), 294, Y(m), 'lm') + (m % 60 ? '' : K.t(300, Y(m) + 4, m, 's tm', 'start'));
      s += K.c(276, Y(Math.min(180, d)), 5, 'fk') + K.t(276, 158, 'm', 's tm');
      s += K.r(14, 14, 200, 30, 'fg', 6) + K.t(114, 34, t.tipo === 'v' ? `reto: que vaya a ${t.val} m/s` : `reto: que haya bajado ${t.val} m`, 's');
      s += K.t(24, 72, `tiempo: ${n1(tau).toFixed(1)} s`, 's tm', 'start') + K.t(24, 92, `va a ${n1(vel).toFixed(1)} m/s`, 's', 'start') + K.t(24, 112, `ha bajado ${n1(d).toFixed(1)} m`, 's', 'start');
      if (f >= 1) s += sello(K, 114, 136, 150, t.tipo === 'v' ? `${r2(logro)} m/s` : `${r2(logro)} m`, Math.abs(logro - t.val) < 1e-6);
      s += K.l(40, 172, 310, 172, 'lm gr');
      for (let q = 0; q <= 6; q++) s += K.l(SR.S(q), 167, SR.S(q), 177, 'lm') + K.t(SR.S(q), 194, q, 's tm');
      s += K.t(326, 194, 's', 's tm', 'end');
      return s;
    },
    falla: (t, x) => (t.tipo === 'v' ? `A los ${x} s va a ${r2(10 * x)} m/s, no a ${t.val}.` : `A los ${x} s ha bajado ${r2(5 * x * x)} m, no ${t.val}.`),
    cuenta: t => { const m = t.tipo === 'v' ? t.val / 10 : Math.sqrt(t.val / 5); return t.tipo === 'v' ? `$${t.val} \\div 10 = ${r2(m)}$ s` : `media $${r2(5 * m)}$ m/s: $${r2(5 * m)} \\cdot ${r2(m)} = ${t.val}$ m`; },
  });

  return { PL, rejilla, orbita };
})();
