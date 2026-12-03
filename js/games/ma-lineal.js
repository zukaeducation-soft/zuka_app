// Preicfes · Matemáticas · mundo icf-ma-lineal: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const MALIN = (() => {
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');   // espacio que no se parte
  const pesos = x => `$${mil(x)}`;            // en el dibujo
  const plata = x => `${mil(x)} pesos`;        // en las notas (sin $, que en la nota es TeX)

  // Modelo de XG.ensayo · El taxímetro: se arma la tarifa (lo que cobra al subir y lo que cobra por kilómetro) con dos palancas
  // del tablero y se lanza el taxi. En cada recibo el taxímetro marca lo que cobraría esa tarifa. Se logra cuando marca justo lo
  // de los dos recibos: el cobro por kilómetro sale de la diferencia entre recibos, no de probar al azar.
  const T = { x0: 30, u: 27, via: 120, p1: 178, p2: 214, a: 84, w: 150 };
  const kmX = km => T.x0 + km * T.u;
  const rieles = p => ({ b: { y: T.p1, min: p.bmin, max: p.bmax, paso: p.bpaso }, m: { y: T.p2, min: p.mmin, max: p.mmax, paso: p.mpaso } });
  const enRiel = (r, x) => T.a + (x - r.min) / (r.max - r.min) * T.w;
  const deRiel = (r, px) => r.min + (px - T.a) / T.w * (r.max - r.min);
  const cobra = (v, km) => v.b + v.m * km;
  const tarifa = p => { const [[k1, c1], [k2, c2]] = p.recibos, m = (c2 - c1) / (k2 - k1); return { m, b: c1 - m * k1 }; };
  XG.ensayo('taximetro', {
    guia: [['drag', 'Mueve las dos palancas del tablero y toca ▶: el taxi sale y el taxímetro marca cada recibo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la tarifa con las dos palancas y lanza el taxi.', alto: () => 244, ms: 2600, vive: true,
    lanza: () => [314, 196],
    ini: p => ({ b: p.bmin, m: p.mmin }),
    asas: p => { const R = rieles(p); return ['b', 'm'].map(k => ({ k, min: R[k].min, max: R[k].max, paso: R[k].paso, teclaH: true, cara: XG.asa.h, en: v => [enRiel(R[k], v[k]), R[k].y], de: x => deRiel(R[k], x) })); },
    logra: (v, p) => p.recibos.every(([km, c]) => cobra(v, km) === c),
    resultado: (v, p) => `Tu tarifa cobró ${p.recibos.map(([km]) => `${plata(cobra(v, km))} a los ${km} km`).join(' y ')}.`,
    sol: p => tarifa(p),
    texto: p => { const t = tarifa(p); return `${plata(t.b)} al subir y ${plata(t.m)} por kilómetro`; },
    aviso: (v, p) => { const [[k1, c1], [k2, c2]] = p.recibos; return `Entre los dos recibos hay ${k2 - k1} km más y ${plata(c2 - c1)} más: eso dice cuánto vale cada kilómetro.`; },
    bien: (v, p) => { const [[k1, c1], [k2, c2]] = p.recibos, t = tarifa(p); return `${plata(c2 - c1)} en ${k2 - k1} km son ${plata(t.m)} por km; al subir: ${mil(c1)} − ${k1} × ${mil(t.m)} = ${plata(t.b)}.`; },
    lee: v => `$\\text{cobro} = ${v.b} + ${v.m}\\,x$`,
    dib(v, K, p, t, mem) {
      const R = rieles(p), km = 10 * t, X = kmX(km), ola = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 3) * 1.2;
      // La calle con sus kilómetros.
      let s = K.r(16, T.via - 14, 306, 28, 'fz', 6) + K.l(22, T.via, 318, T.via, 'lm d');
      for (let k = 0; k <= 10; k++) s += K.l(kmX(k), T.via + 14, kmX(k), T.via + 19, 'lm') + K.t(kmX(k), T.via + 32, k, 's tm');
      s += K.t(4, T.via + 32, 'km', 's tm', 'start');
      // Los recibos: lo que de verdad se pagó (arriba) y, debajo, lo que marcó cada corrida.
      p.recibos.forEach(([k, c]) => {
        const x = kmX(k);
        s += K.l(x, T.via - 14, x, 40, 'lm') + K.r(x - 34, 18, 68, 22, 'fg', 4) + K.t(x, 33, pesos(c), 's tg');
        mem.rastros.forEach((r, j) => { s += K.t(x + 6, 78 + j * 12, pesos(cobra(r.v, k)), 's tm rastro', 'start'); });
        if (t > 0 && km >= k) { const ok = cobra(v, k) === c; s += K.r(x - 34, 44, 68, 20, ok ? 'bien' : 'mal', 4) + K.t(x, 58, pesos(cobra(v, k)), 's'); }
      });
      // El taxi (respira mientras espera) y su taxímetro.
      s += `<g transform="translate(0 ${K.n(ola)})">` + K.r(X - 18, T.via - 11, 36, 14, 'fA', 4) + K.r(X - 10, T.via - 19, 20, 9, 'fA', 3) + '</g>'
        + K.c(X - 10, T.via + 4, 4, 'fk') + K.c(X + 10, T.via + 4, 4, 'fk');
      if (t > 0) s += K.r(X - 32, T.via - 46, 64, 18, 'fc', 4) + K.t(X, T.via - 33, pesos(cobra(v, km)), 's');
      // El tablero: dos palancas con el valor que armó el estudiante (nunca la respuesta).
      ['b', 'm'].forEach(k => {
        const r = R[k];
        s += K.t(14, r.y + 4, k === 'b' ? 'al subir' : 'por km', 's tm', 'start') + K.l(T.a, r.y, T.a + T.w, r.y, 'lm gr');
        for (let q = r.min; q <= r.max + 1e-9; q += r.paso * 2) s += K.l(enRiel(r, q), r.y - 3, enRiel(r, q), r.y + 3, 'lm');
        s += K.t(T.a + T.w + 8, r.y + 4, pesos(v[k]), 's ta', 'start');
      });
      return s;
    },
  });

  // ── Piezas comunes: un plano con su rejilla (x0, y0 = esquina de abajo a la izquierda) y el valor en miles para los ejes.
  const PL = (x0, y0, w, h, xm, ym) => ({ x0, y0, w, h, xm, ym, X: x => x0 + x / xm * w, Y: y => y0 - y / ym * h, dx: px => (px - x0) / w * xm, dy: py => (y0 - py) / h * ym });
  const rejilla = (K, g, sx, sy, o = {}) => {
    let s = '';
    for (let x = 0; x <= g.xm + 1e-9; x += sx) s += K.l(g.X(x), g.y0 - g.h, g.X(x), g.y0, x ? 'lr' : 'lm') + K.t(g.X(x), g.y0 + 14, (o.fx || String)(x), 's tm');
    for (let y = 0; y <= g.ym + 1e-9; y += sy) s += K.l(g.x0, g.Y(y), g.x0 + g.w, g.Y(y), y ? 'lr' : 'lm') + (y ? K.t(g.x0 - 5, g.Y(y) + 4, (o.fy || String)(y), 's tm', 'end') : '');
    if (o.ex) s += K.t(g.x0 + g.w, g.y0 + 28, o.ex, 's tm', 'end');
    if (o.ey) s += K.t(g.x0 - 4, g.y0 - g.h - 8, o.ey, 's tm', 'start');
    return s;
  };
  const enMil = y => String(Math.round(y / 100) / 10);
  const r2 = x => Math.round(x * 100) / 100;
  const casi = (a, b) => Math.abs(a - b) < 1e-6;
  const cuesta = (pl, x) => pl[0] + pl[1] * x;

  // ══ icf-ma-lineal-2 · De la situación a la ecuación (la noche del taxi: calle, letreros, recibos) ══

  // El letrero de «primera hora» y «hora adicional»: se arma la recta del cobro (cobro = fijo + por hora · horas) con sus dos
  // extremos. La trampa del examen: la primera hora ya trae una hora de cobro, así que lo fijo NO es lo de la primera hora.
  const LA = p => PL(150, 192, 176, 156, p.xm, p.ym);
  XG.tacto('letrero-adicional', {
    guia: [['drag', 'Arrastra los dos extremos de la recta hasta que cuente lo que dice el letrero.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra los dos extremos de la recta.', alto: () => 222,
    ini: () => ({ a: 0, e: 0 }),
    asas: p => { const g = LA(p); return ['a', 'e'].map(k => ({ k, min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(k === 'a' ? 0 : p.xm), g.Y(v[k])], de: (x, y) => g.dy(y) })); },
    ok: (v, p) => v.a === p.p1 - p.ad && v.e === p.p1 - p.ad + p.ad * p.xm,
    sol: p => ({ a: p.p1 - p.ad, e: p.p1 - p.ad + p.ad * p.xm }), texto: p => `cobro = ${mil(p.p1 - p.ad)} + ${mil(p.ad)} · horas`,
    vivo: (v, p) => `$\\text{cobro} = ${r2(v.a)} + ${r2((v.e - v.a) / p.xm)}\\,h$`.replace('+ -', '- '),
    dib(v, K, p, f) {
      const g = LA(p), m = (v.e - v.a) / p.xm;
      let s = K.r(10, 34, 124, 132, 'fc', 8) + K.r(10, 34, 124, 24, 'fz', 8) + K.t(72, 51, 'PARQUEADERO', 's tc')
        + K.t(72, 80, 'Primera hora', 's tm') + K.t(72, 100, pesos(p.p1), 'b tg') + K.l(26, 112, 118, 112, 'ls') + K.t(72, 132, 'Hora adicional', 's tm') + K.t(72, 152, pesos(p.ad), 'b tg')
        + K.l(48, 166, 48, 206, 'lm') + K.l(96, 166, 96, 206, 'lm');
      s += rejilla(K, g, 1, 2000, { fy: enMil, ex: 'horas', ey: 'miles de $' }) + K.pl([[g.X(0), g.Y(v.a)], [g.X(p.xm), g.Y(v.e)]], 'la gr');
      for (let h = 1; h <= 3; h++) s += K.f(f, K.c(g.X(h), g.Y(v.a + m * h), 4.5, 'fG') + K.t(g.X(h) + 4, g.Y(v.a + m * h) - 9, pesos(v.a + m * h), 's tg', 'start'));
      return s;
    },
    aviso: (v, p) => { const m = (v.e - v.a) / p.xm; return `Con tu recta, la primera hora cuesta ${plata(v.a + m)} y cada hora más suma ${plata(m)}; el letrero dice ${plata(p.p1)} y ${plata(p.ad)}.`; },
    bien: (v, p) => `Cada hora suma ${plata(p.ad)}; si la primera ya cuesta ${plata(p.p1)}, sin horas quedaría ${plata(p.p1 - p.ad)}: ahí empieza la recta.`,
    lee: (v, p) => `$\\text{cobro} = ${p.p1 - p.ad} + ${p.ad}\\,h$`,
  });

  // El recibo mal impreso: cinco barras (0 a 4 kilos) de una lavandería que cobra fijo más lo mismo por kilo. Una de las de 1 a 4
  // se imprimió mal y la de 0 kilos (lo fijo) está en blanco. Se arreglan arrastrando la punta de las barras.
  const RB = { x: i => 66 + i * 54, y0: 196, h: 142 };
  const rbY = (p, y) => RB.y0 - y / p.max * RB.h;
  const verdad = (p, i) => p.b + p.m * i;
  const KG = [0, 1, 2, 3, 4];
  XG.tacto('recibo-impreso', {
    guia: [['drag', 'Sube o baja la punta de las barras: arregla la mala y pon la de 0 kilos.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la punta de las barras.', alto: () => 232,
    ini: p => Object.fromEntries(KG.map(i => [`k${i}`, i === 0 ? 0 : i === p.malo ? p.impreso : verdad(p, i)])),
    asas: p => KG.map(i => ({ k: `k${i}`, min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [RB.x(i), rbY(p, v[`k${i}`])], de: (x, y) => (RB.y0 - y) / RB.h * p.max })),
    ok: (v, p) => KG.every(i => v[`k${i}`] === verdad(p, i)),
    sol: p => Object.fromEntries(KG.map(i => [`k${i}`, verdad(p, i)])),
    texto: p => KG.map(i => pesos(verdad(p, i))).join(', '),
    dib(v, K, p, f) {
      let s = `<path class="xf fc" d="M14 16 H326 V214 ${Array.from({ length: 13 }, (_, i) => `L${K.n(326 - (i + 0.5) * 24)} ${i % 2 ? 214 : 222}`).join(' ')} L14 214 Z"/>`
        + K.t(170, 34, 'LAVANDERÍA · recibos del día', 's tm') + K.l(30, RB.y0, 310, RB.y0, 'lm');
      KG.forEach(i => {
        const y = v[`k${i}`], x = RB.x(i), top = rbY(p, y);
        s += K.r(x - 16, top, 32, RB.y0 - top, i === 0 ? 'fg' : 'fa', 2) + K.t(x, RB.y0 + 15, `${i} kg`, 's tm');
        s += y > 0 ? K.t(x, top - 17, pesos(y), 's') : K.t(x, RB.y0 - 22, '?', 'b tm');
        if (f) s += K.f(f, K.c(x, rbY(p, verdad(p, i)), 4, y === verdad(p, i) ? 'fo' : 'fF'));
      });
      return s + K.f(f, K.pl([[RB.x(0), rbY(p, verdad(p, 0))], [RB.x(4), rbY(p, verdad(p, 4))]], 'lo d'));
    },
    aviso: (v, p) => (v[`k${p.malo}`] !== verdad(p, p.malo) ? 'Mira los saltos de un kilo al siguiente: deben ser iguales. Un recibo rompe ese patrón.'
      : v.k0 !== p.b ? 'Lo fijo es lo que se cobra con 0 kilos: devuélvete un salto completo desde el recibo de 1 kilo.' : 'Cambiaste un recibo que estaba bien: solo había uno malo.'),
    bien: (v, p) => `Cada kilo suma ${plata(p.m)}: el de ${p.malo} kilos era ${plata(verdad(p, p.malo))} y sin ropa se cobran ${plata(p.b)} fijos.`,
    lee: (v, p) => `$\\text{cobro} = ${p.b} + ${p.m}\\,k$`,
  });

  // El contador del agua: se gira la aguja hasta la lectura de hoy y se lanza; el contador corre desde la lectura del mes pasado
  // y sale la factura. Lo que se cobra por metro es lo GASTADO (la diferencia de lecturas), no lo que marca el contador.
  const CA = { cx: 88, cy: 120, r: 58 };
  const caAng = (p, r) => 225 - (r - p.antes) / (p.max - p.antes) * 270;
  const caEn = (p, r, rad = CA.r) => { const a = caAng(p, r) * Math.PI / 180; return [CA.cx + rad * Math.cos(a), CA.cy - rad * Math.sin(a)]; };
  const caDe = (p, x, y) => { let a = Math.atan2(CA.cy - y, x - CA.cx) * 180 / Math.PI; if (a < -90) a += 360; return p.antes + (225 - a) / 270 * (p.max - p.antes); };
  const factura = (p, r) => p.fijo + p.m3 * (r - p.antes);
  XG.ensayo('contador-agua', {
    guia: [['turn', 'Gira la aguja hasta la lectura de hoy y toca ▶: el contador corre y sale la factura.', {}]],
    pie: 'Gira la aguja del contador y lánzalo.', alto: () => 222, ms: 2400, vive: true,
    lanza: () => [306, 196],
    ini: p => ({ r: p.antes }),
    asas: p => [{ k: 'r', min: p.antes, max: p.max, paso: 1, cara: XG.asa.punto, en: v => caEn(p, v.r), de: (x, y) => caDe(p, x, y) }],
    logra: (v, p) => factura(p, v.r) === p.total,
    resultado: (v, p) => `Con ${r2(v.r)} en el contador se gastaron ${r2(v.r - p.antes)} m³: la factura saldría por ${plata(factura(p, v.r))}.`,
    sol: p => ({ r: p.antes + (p.total - p.fijo) / p.m3 }), texto: p => `hoy marca ${p.antes + (p.total - p.fijo) / p.m3} m³`,
    aviso: () => 'Se cobra lo gastado desde el mes pasado, no lo que marca el contador. Quita lo fijo a la factura y reparte entre lo de cada m³.',
    bien: (v, p) => { const c = (p.total - p.fijo) / p.m3; return `${mil(p.total)} − ${mil(p.fijo)} = ${mil(p.total - p.fijo)}, entre ${mil(p.m3)}: ${c} m³ gastados. El contador va en ${p.antes} + ${c} = ${p.antes + c}.`; },
    lee: (v, p) => `$${p.fijo} + ${p.m3}\\,(${r2(v.r)} - ${p.antes}) = ${r2(factura(p, v.r))}$`,
    dib(v, K, p, t, mem) {
      const cur = p.antes + (v.r - p.antes) * (t > 0 ? t : 1), gota = ((mem.reloj || 0) * 34) % 26;
      // La tubería con su gota (cae mientras espera) y la carátula del contador.
      let s = K.r(CA.cx - 7, 8, 14, 36, 'fz', 3) + (t > 0 ? '' : K.c(CA.cx, 46 + gota, 3, 'fA sn'));
      s += K.c(CA.cx, CA.cy, CA.r + 10, 'fc') + K.c(CA.cx, CA.cy, 4, 'fk');
      for (let r = p.antes; r <= p.max; r += 5) { const [x1, y1] = caEn(p, r, CA.r + 6), [x2, y2] = caEn(p, r, CA.r - 2), [tx, ty] = caEn(p, r, CA.r - 16); s += K.l(x1, y1, x2, y2, 'lm') + ((r - p.antes) % 10 ? '' : K.t(tx, ty + 4, r, 's tm')); }
      const [gx, gy] = caEn(p, p.antes, CA.r + 6), [gx2, gy2] = caEn(p, p.antes, CA.r - 6);
      s += K.l(gx, gy, gx2, gy2, 'lg gr');
      mem.rastros.forEach(q => { const [x, y] = caEn(p, q.v.r, CA.r - 4); s += K.c(x, y, 4, 'fM rastro'); });
      const [nx, ny] = caEn(p, cur, CA.r - 10);
      s += K.l(CA.cx, CA.cy, nx, ny, 'la gr') + K.r(CA.cx - 30, CA.cy + 22, 60, 22, 'fz', 4) + K.t(CA.cx, CA.cy + 38, `${Math.round(cur)} m³`, 's tc');
      s += K.t(CA.cx, 214, 'raya dorada: el mes pasado', 's tm');
      // La factura: lo conocido y, al correr, lo que cobraría esa lectura.
      s += K.r(180, 22, 148, 150, 'fc', 6) + K.t(254, 40, 'FACTURA DEL AGUA', 's tm');
      [['cargo fijo', pesos(p.fijo)], ['cada m³', pesos(p.m3)], ['mes pasado', `${p.antes} m³`]].forEach(([a, b], i) => { s += K.t(190, 64 + i * 22, a, 's tm', 'start') + K.t(320, 64 + i * 22, b, 's', 'end'); });
      s += K.l(190, 126, 318, 126, 'ls') + K.t(190, 146, 'total a pagar', 's', 'start') + K.t(320, 146, pesos(p.total), 's tg', 'end');
      if (t > 0) { const ok = t >= 1 && factura(p, v.r) === p.total; s += K.r(186, 154, 136, 24, t >= 1 ? (ok ? 'bien' : 'mal') : 'fc', 4) + K.t(254, 171, `tu cuenta: ${pesos(factura(p, cur))}`, 's'); }
      return s;
    },
  });

  // La tarjeta del bus: con el saldo de antes y el de después de unos viajes sale el pasaje. Se pone la barrera en el primer viaje
  // que ya no alcanza y se lanza al pasajero. La corrida no dice dónde se quedó: si la barrera quedó lejos, solo avisa que fue antes.
  const TB = { y: 150 };
  const tbX = (p, n) => 26 + (n - 1) * 288 / (p.max - 1);
  const pasaje = p => (p.saldo - p.queda) / p.viajes;
  const primero = p => Math.floor(p.saldo / pasaje(p) + 1e-9) + 1;
  const antesDe = (p, n) => p.saldo - pasaje(p) * (n - 1);
  XG.ensayo('saldo-torniquete', {
    guia: [['drag', 'Lleva la barrera al primer viaje que ya no alcanza y toca ▶ para lanzar al pasajero.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon la barrera y lanza al pasajero.', alto: () => 204, ms: 2600, vive: true,
    lanza: () => [314, 98],
    ini: () => ({ n: 1 }),
    asas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [tbX(p, v.n), TB.y], de: x => 1 + (x - 26) / 288 * (p.max - 1) }],
    logra: (v, p) => v.n === primero(p),
    resultado: (v, p) => (v.n < primero(p) ? `En el viaje ${r2(v.n)} todavía le alcanzaba: antes de pasar tenía ${plata(antesDe(p, v.n))}.`
      : v.n === primero(p) ? `En el viaje ${v.n} ya no pasa: tenía ${plata(antesDe(p, v.n))} y el pasaje vale más.` : 'La tarjeta dejó de pasar antes de llegar a tu barrera.'),
    sol: p => ({ n: primero(p) }), texto: p => `el viaje ${primero(p)}`,
    aviso: (v, p) => `Primero el pasaje: lo que bajó el saldo repartido en los ${p.viajes} viajes. Luego cuenta cuántos pasajes completos caben: el siguiente ya no pasa.`,
    bien: (v, p) => { const k = primero(p) - 1; return `El pasaje es ${plata(pasaje(p))}. En ${mil(p.saldo)} caben ${k} pasajes (${mil(k * pasaje(p))}); quedan ${mil(p.saldo - k * pasaje(p))}: el viaje ${k + 1} ya no pasa.`; },
    lee: (v, p) => { const k = primero(p) - 1; return `$${p.saldo} - ${pasaje(p)} \\cdot ${k} = ${p.saldo - k * pasaje(p)} < ${pasaje(p)}$`; },
    dib(v, K, p, t, mem) {
      const ola = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2.6) * 1.5, fin = Math.min(v.n, primero(p) + 0.6), pos = t > 0 ? 1 + (fin - 1) * t : 1;
      // La tarjeta, con lo que se sabe.
      let s = K.r(14, 16, 176, 70, 'fc', 8) + K.r(14, 16, 176, 18, 'fz', 8) + K.t(102, 29, 'TARJETA DEL BUS', 's tc')
        + K.t(24, 54, 'al comienzo', 's tm', 'start') + K.t(180, 54, pesos(p.saldo), 's', 'end') + K.t(24, 76, `tras ${p.viajes} viajes`, 's tm', 'start') + K.t(180, 76, pesos(p.queda), 's', 'end');
      // El bus, que espera con el motor encendido.
      s += `<g transform="translate(0 ${K.n(ola)})">` + K.r(214, 26, 74, 34, 'fA', 6) + [0, 1, 2].map(i => K.r(222 + i * 20, 32, 14, 11, 'fc', 2)).join('') + '</g>' + K.c(230, 62, 5, 'fk') + K.c(272, 62, 5, 'fk');
      // La fila de viajes, la barrera y el saldo que se gasta (sin decir en qué viaje deja de alcanzar).
      s += K.l(20, TB.y, 320, TB.y, 'lm');
      for (let n = 1; n <= p.max; n++) s += K.l(tbX(p, n), TB.y - 4, tbX(p, n), TB.y + 4, 'lm') + (n % 2 ? K.t(tbX(p, n), TB.y + 20, n, 's tm') : '');
      s += K.t(20, TB.y + 38, 'viaje número', 's tm', 'start');
      mem.rastros.forEach(q => { s += K.r(tbX(p, q.v.n) - 3, TB.y - 30, 6, 30, 'fM rastro', 2); });
      s += K.r(tbX(p, v.n) - 3, TB.y - 34, 6, 34, 'fF', 2);
      const queda = t > 0 ? Math.max(0, antesDe(p, pos)) : p.saldo;
      s += K.t(20, 104, 'saldo', 's tm', 'start') + K.r(60, 96, 130 * queda / p.saldo, 10, 'fg', 3) + K.r(60, 96, 130, 10, 'fn', 3);
      if (t > 0) s += K.c(tbX(p, pos), TB.y - 12, 6, 'fG');
      return s;
    },
  });

  // El parqueadero de dos condiciones: se diseña la tarifa en el plano (dónde empieza la recta y dónde va a las 6 horas) para
  // que cumpla dos cosas a la vez; al lanzar, salen tres carros y la máquina imprime sus tiquetes.
  const PQ = p => PL(52, 196, 186, 156, 6, p.ymax);
  const pqM = v => (v.e - v.b) / 6;
  const pqCobra = (v, h) => v.b + pqM(v) * h;
  XG.ensayo('parqueo-doble', {
    guia: [['drag', 'Arrastra los dos extremos de la recta y toca ▶: salen tres carros con su tiquete.', { tile: '●', slot: 'ahí' }]],
    pie: 'Diseña la recta de la tarifa y lanza los carros.', alto: () => 236, ms: 2600,
    lanza: () => [300, 212],
    ini: () => ({ b: 0, e: 0 }),
    asas: p => { const g = PQ(p); return [{ k: 'b', min: 0, max: p.bmax, paso: p.paso, cara: XG.asa.v, en: v => [g.X(0), g.Y(v.b)], de: (x, y) => g.dy(y) }, { k: 'e', min: 0, max: p.ymax, paso: p.paso, cara: XG.asa.v, en: v => [g.X(6), g.Y(v.e)], de: (x, y) => g.dy(y) }]; },
    logra: (v, p) => casi(pqCobra(v, p.h), p.c) && casi(pqCobra(v, p.a), 2 * pqCobra(v, p.k)),
    resultado: (v, p) => `Tu tarifa cobró ${plata(pqCobra(v, p.k))} por ${p.k} h, ${plata(pqCobra(v, p.h))} por ${p.h} h y ${plata(pqCobra(v, p.a))} por ${p.a} h.`,
    sol: p => { const m = p.c / (p.a - 2 * p.k + p.h), b = (p.a - 2 * p.k) * m; return { b, e: b + 6 * m }; },
    texto: p => { const m = p.c / (p.a - 2 * p.k + p.h); return `${mil((p.a - 2 * p.k) * m)} fijos y ${mil(m)} por hora`; },
    aviso: (v, p) => `Escribe las dos condiciones con lo fijo y lo de cada hora. Si ${p.a} horas valen el doble de ${p.k}, lo fijo vale lo mismo que ${p.a - 2 * p.k} horas de cobro.`,
    bien: (v, p) => `Por hora ${plata(pqM(v))} y fijo ${plata(v.b)}: ${p.h} h cuestan ${mil(pqCobra(v, p.h))} y ${p.a} h, ${mil(pqCobra(v, p.a))}, el doble de ${mil(pqCobra(v, p.k))}.`,
    lee: v => `$\\text{cobro} = ${r2(v.b)} + ${r2(pqM(v))}\\,h$`.replace('+ -', '- '),
    dib(v, K, p, t, mem) {
      const g = PQ(p), hs = [p.k, p.h, p.a], ya = t * 6;
      let s = K.t(52, 18, `${p.h} h: ${pesos(p.c)} · ${p.a} h: el doble de ${p.k} h`, 's tg', 'start') + rejilla(K, g, 1, 3000, { fy: enMil, ex: 'horas' });
      mem.rastros.forEach(q => { s += K.pl([[g.X(0), g.Y(q.v.b)], [g.X(6), g.Y(q.v.e)]], 'lm rastro'); });
      s += K.pl([[g.X(0), g.Y(v.b)], [g.X(6), g.Y(v.e)]], 'la gr');
      // La máquina de tiquetes.
      s += K.r(252, 26, 80, 158, 'fz', 8) + K.t(292, 42, 'TIQUETES', 's tc');
      hs.forEach((h, i) => {
        const y = 54 + i * 42, sale = t > 0 && ya >= h;
        s += K.r(260, y, 64, 32, sale ? 'fc' : 'fn', 4) + K.t(292, y + (sale ? 13 : 20), `${h} h`, `s ${sale ? 'tm' : 'tc'}`) + (sale ? K.t(292, y + 27, pesos(pqCobra(v, h)), 's') : '');
        if (sale) s += K.c(g.X(h), g.Y(pqCobra(v, h)), 4.5, 'fG');
      });
      if (t > 0) s += K.c(g.X(ya), g.Y(pqCobra(v, ya)), 6, 'fA');
      if (t >= 1) { const ok1 = casi(pqCobra(v, p.h), p.c), ok2 = casi(pqCobra(v, p.a), 2 * pqCobra(v, p.k)); s += K.r(256, 190, 72, 18, ok1 && ok2 ? 'bien' : 'mal', 4) + K.t(292, 203, `${ok1 ? '✓' : '✗'} y ${ok2 ? '✓' : '✗'}`, 's'); }
      return s;
    },
  });

  // En movimiento (va al gimnasio): se lleva la bandera de llegada a donde terminó el viaje y, al soltarla, el taxi sale.
  const BT = { x0: 24, u: 24, via: 128 };
  const btX = km => BT.x0 + km * BT.u;
  XG.suelta('bandera-taxi', {
    guia: [['drag', 'Lleva la bandera hasta donde terminó el viaje y suéltala: el taxi sale.', { tile: '●', slot: 'ahí' }]],
    alto: 200, ms: 1900, pie: 'Lleva la bandera y suéltala.',
    asa: () => ({ min: 0, max: 12, paso: 0.5, ini: 0, cara: XG.asa.h, en: x => [btX(x), 92], de: px => (px - BT.x0) / BT.u }),
    meta: t => (t.total - t.b) / t.m,
    dib(t, x, K, p, f) {
      const km = x * f, X = btX(km);
      let s = K.r(14, 14, 150, 44, 'fc', 6) + K.t(24, 32, `al subir ${pesos(t.b)}`, 's', 'start') + K.t(24, 50, `por km ${pesos(t.m)}`, 's', 'start')
        + K.r(214, 14, 112, 44, 'fg', 6) + K.t(270, 32, 'pagaste', 's tm') + K.t(270, 51, pesos(t.total), 'b');
      s += K.r(14, BT.via - 12, 314, 24, 'fz', 6) + K.l(20, BT.via, 322, BT.via, 'lm d');
      for (let k = 0; k <= 12; k++) s += K.l(btX(k), BT.via + 12, btX(k), BT.via + 17, 'lm') + (k % 2 ? '' : K.t(btX(k), BT.via + 31, k, 's tm'));
      s += K.t(326, BT.via - 18, 'km', 's tm', 'end');
      s += K.l(btX(x), BT.via - 12, btX(x), 72, 'lm') + K.p([[btX(x), 72], [btX(x) + 16, 77], [btX(x), 82]], 'fF');
      s += K.r(X - 16, BT.via - 9, 32, 12, 'fA', 4) + K.r(X - 9, BT.via - 16, 18, 8, 'fA', 3) + K.c(X - 9, BT.via + 5, 3.5, 'fk') + K.c(X + 9, BT.via + 5, 3.5, 'fk');
      if (f > 0) { const ok = f >= 1 && casi(t.b + t.m * x, t.total), cx = Math.max(38, Math.min(302, X)); s += K.r(cx - 34, 170, 68, 22, f >= 1 ? (ok ? 'bien' : 'mal') : 'fc', 4) + K.t(cx, 185, pesos(t.b + t.m * km), 's'); }
      return s;
    },
    falla: (t, x) => `Con ${x} km el taxímetro marcaría ${plata(t.b + t.m * x)}, no ${plata(t.total)}.`,
    cuenta: t => `$\\dfrac{${t.total} - ${t.b}}{${t.m}} = ${(t.total - t.b) / t.m}$ km`,
  });

  // ══ icf-ma-lineal-3 · Comparar planes (la pantalla del celular: planes, datos, minutos; y una carrera) ══

  // La carrera de las fotos: Ana sale con ventaja y Beto corre más rápido. Antes de correr se pone, en cada foto, la bandera en
  // la fila de quien irá adelante. Luego corren de verdad y cada foto dice si se acertó.
  const CR = { y1: 50, y2: 84, fa: 168, fb: 198 };
  const crD = (p, d) => 22 + d / p.dmax * 300;
  const crT = (p, t) => 52 + t / p.tmax * 250;
  const lider = (p, t) => (p.a + p.va * t > p.vb * t ? 0 : 1);
  XG.ensayo('carrera-tramos', {
    guia: [['drag', 'En cada foto, lleva la bandera a la fila de quien irá adelante y toca ▶.', { tile: '●', slot: 'ahí' }]],
    pie: 'Predice quién va adelante en cada foto y lanza la carrera.', alto: () => 226, ms: 3200, vive: true,
    lanza: () => [312, 116],
    ini: p => Object.fromEntries(p.ts.map((_, i) => [`f${i}`, 0])),
    asas: p => p.ts.map((t, i) => ({ k: `f${i}`, min: 0, max: 1, paso: 1, inv: true, cara: XG.asa.v, en: v => [crT(p, t), v[`f${i}`] ? CR.fb : CR.fa], de: (x, y) => (y > (CR.fa + CR.fb) / 2 ? 1 : 0) })),
    logra: (v, p) => p.ts.every((t, i) => v[`f${i}`] === lider(p, t)),
    resultado: (v, p) => `Acertaste ${p.ts.filter((t, i) => v[`f${i}`] === lider(p, t)).length} de las ${p.ts.length} fotos.`,
    sol: p => Object.fromEntries(p.ts.map((t, i) => [`f${i}`, lider(p, t)])),
    texto: p => p.ts.map(t => (lider(p, t) ? 'Beto' : 'Ana')).join(', '),
    aviso: () => 'Ana empieza adelante, pero Beto le descuenta metros cada segundo. Halla el segundo en que la alcanza y mira de qué lado cae cada foto.',
    bien: (v, p) => `Beto descuenta ${p.vb - p.va} m por segundo: los ${p.a} m de ventaja los recupera en ${r2(p.a / (p.vb - p.va))} s. Antes va adelante Ana; después, Beto.`,
    lee: (v, p) => `$${p.a} + ${p.va}\\,t = ${p.vb}\\,t \\Rightarrow t = ${r2(p.a / (p.vb - p.va))}$`,
    dib(v, K, p, t, mem) {
      const tau = t * p.tmax, bo = k => (t > 0 ? 0 : Math.sin((mem.reloj || 0) * 5 + k) * 1.6);
      let s = K.t(22, 26, `Ana: ${p.a} m de ventaja, ${p.va} m/s`, 's tg', 'start') + K.t(22, CR.y2 + 30, `Beto: desde la raya, ${p.vb} m/s`, 's ta', 'start');
      s += K.l(22, CR.y1, 322, CR.y1, 'ls') + K.l(22, CR.y2, 322, CR.y2, 'ls') + K.l(22, CR.y1 - 12, 22, CR.y2 + 12, 'lm');
      for (let d = 0; d <= p.dmax; d += 20) s += K.l(crD(p, d), CR.y2 + 10, crD(p, d), CR.y2 + 14, 'lm');
      s += K.c(crD(p, Math.min(p.dmax, p.a + p.va * tau)), CR.y1 + bo(0), 7, 'fG') + K.c(crD(p, Math.min(p.dmax, p.vb * tau)), CR.y2 + bo(2), 7, 'fA');
      // La tira del tiempo con las fotos.
      s += K.t(8, CR.fa + 4, 'Ana', 's tm', 'start') + K.t(8, CR.fb + 4, 'Beto', 's tm', 'start') + K.l(52, 140, 302, 140, 'lm');
      for (let q = 0; q <= p.tmax; q += 4) s += K.l(crT(p, q), 136, crT(p, q), 144, 'lm');
      if (t > 0) s += K.l(52, 140, crT(p, tau), 140, 'la gr');
      p.ts.forEach((q, i) => {
        s += K.l(crT(p, q), 148, crT(p, q), CR.fb + 10, 'ls') + K.t(crT(p, q), 130, `${q} s`, 's tm');
        mem.rastros.forEach(r => { s += K.c(crT(p, q) + 10, r.v[`f${i}`] ? CR.fb : CR.fa, 3, 'fM rastro'); });
        if (t > 0 && tau >= q) { const L = lider(p, q); s += K.c(crT(p, q), L ? CR.fb : CR.fa, 17, `fn ${v[`f${i}`] === L ? 'bien' : 'mal'}`); }
        if (t > 0) s += K.c(crT(p, q), v[`f${i}`] ? CR.fb : CR.fa, 6, 'fF');
      });
      return s;
    },
  });

  // El contraejemplo: alguien dice que el plan de menos cargo fijo siempre sale más barato. Se mueve el consumo de datos del
  // celular (los datos caen en vivo) hasta un caso que lo desmienta. Las cuentas solo salen al comprobar.
  const CE = { y0: 186, h: 140 };
  const ceY = (p, x) => CE.y0 - x / p.max * CE.h;
  const desde = p => { let x = 0; while (cuesta(p.A, x) < cuesta(p.B, x)) x += p.paso; return x; };
  XG.tacto('contraejemplo-fijo', {
    guia: [['drag', 'Sube o baja los datos del celular hasta un consumo que desmienta la frase.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el nivel de datos del celular.', alto: () => 214, vive: true,
    ini: () => ({ x: 0 }),
    asas: p => [{ k: 'x', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [62, ceY(p, v.x)], de: (x, y) => (CE.y0 - y) / CE.h * p.max }],
    ok: (v, p) => cuesta(p.A, v.x) >= cuesta(p.B, v.x),
    sol: p => ({ x: desde(p) }), texto: p => `cualquier consumo desde ${desde(p)} GB`,
    dib(v, K, p, f, mem) {
      let s = K.r(22, 24, 80, 180, 'fz', 14) + K.r(30, 40, 64, CE.h + 6, 'fc', 4) + K.r(30, ceY(p, v.x), 64, CE.y0 - ceY(p, v.x), 'fa', 0) + K.r(50, 194, 24, 4, 'fc', 2);
      for (let g = 0; g <= p.max; g += 10) s += K.l(30, ceY(p, g), 38, ceY(p, g), 'lm') + K.t(108, ceY(p, g) + 4, g, 's tm', 'start');
      s += K.t(62, 16, 'GB del mes', 's tm');
      if (!f) for (let i = 0; i < 3; i++) { const y = 46 + (((mem.reloj || 0) * 40 + i * 30) % 90); if (y < ceY(p, v.x) - 6) s += K.c(48 + i * 14, y, 2.5, 'fA sn'); }
      s += K.r(150, 14, 180, 46, 'fc', 10) + K.t(240, 32, '«El de menos cargo fijo', 's') + K.t(240, 50, 'siempre sale más barato»', 's');
      [['A', p.A, 72, 'fg'], ['B', p.B, 132, 'fa']].forEach(([n, pl, y, cl]) => {
        s += K.r(150, y, 180, 50, 'fc', 8) + K.r(150, y, 30, 50, cl, 8) + K.t(165, y + 31, n, 'b') + K.t(188, y + 21, `fijo ${pesos(pl[0])}`, 's', 'start') + K.t(188, y + 40, `${pesos(pl[1])} por GB`, 's tm', 'start');
        if (f) s += K.f(f, K.t(324, y + 40, pesos(cuesta(pl, v.x)), `s ${cuesta(pl, v.x) <= Math.min(cuesta(p.A, v.x), cuesta(p.B, v.x)) ? 'to' : 'tf'}`, 'end'));
      });
      return s;
    },
    aviso: (v, p) => `Con ${r2(v.x)} GB, A cobra ${plata(cuesta(p.A, v.x))} y B ${plata(cuesta(p.B, v.x))}: ahí A sí es más barato. Busca un consumo en que B ya lo alcanzó.`,
    bien: (v, p) => `Con ${v.x} GB, A cobra ${plata(cuesta(p.A, v.x))} y B ${plata(cuesta(p.B, v.x))}: el de menos cargo fijo ya no es el más barato.`,
    lee: (v, p) => `$${p.A[0]} + ${p.A[1]} \\cdot ${r2(v.x)} \\geq ${p.B[0]} + ${p.B[1]} \\cdot ${r2(v.x)}$`,
  });

  // Las horas enteras: se alquila por horas completas y el empate cae entre dos horas. Se arrastra la raya hasta la primera hora en
  // que conviene B; las ruedas giran mientras tanto. Desde la raya, las horas quedan pintadas del color de B.
  const HE = { x0: 34, u: 28, y: 132 };
  const heX = h => HE.x0 + (h - 1) * HE.u;
  const empieza = p => { let h = 1; while (h <= p.max && cuesta(p.B, h) >= cuesta(p.A, h)) h++; return h; };
  const rueda = (K, x, y, r, a) => K.c(x, y, r, 'fn') + [0, 60, 120].map(g => { const q = (g + a) * Math.PI / 180; return K.l(x - r * Math.cos(q), y - r * Math.sin(q), x + r * Math.cos(q), y + r * Math.sin(q), 'lm'); }).join('');
  XG.tacto('horas-enteras', {
    guia: [['drag', 'Arrastra la raya hasta la primera hora en que conviene la bici B.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la raya entre las horas.', alto: () => 196, vive: true,
    ini: () => ({ h: 1 }),
    asas: p => [{ k: 'h', min: 1, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [heX(v.h), HE.y + 40], de: x => 1 + (x - HE.x0) / HE.u }],
    ok: (v, p) => v.h === empieza(p), sol: p => ({ h: empieza(p) }), texto: p => `desde la hora ${empieza(p)}`,
    dib(v, K, p, f, mem) {
      const a = f ? 0 : (mem.reloj || 0) * 120;
      let s = '';
      [['A', p.A, 14], ['B', p.B, 176]].forEach(([n, pl, x]) => {
        s += K.r(x, 12, 150, 62, 'fc', 10) + rueda(K, x + 17, 54, 9, a) + rueda(K, x + 43, 54, 9, a) + K.l(x + 17, 54, x + 30, 38, 'la') + K.l(x + 30, 38, x + 43, 54, 'la');
        s += K.t(x + 60, 30, `bici ${n}`, 's', 'start') + K.t(x + 60, 48, pl[0] ? `${pesos(pl[0])} fijos` : 'sin fijo', 's tm', 'start') + K.t(x + 60, 65, `${pesos(pl[1])} / hora`, 's tm', 'start');
      });
      for (let h = 1; h <= p.max; h++) {
        const B = h >= v.h, x = heX(h) + 2;
        s += K.r(x, HE.y - 22, HE.u - 4, 30, B ? 'fa' : 'fg', 4) + K.t(x + (HE.u - 4) / 2, HE.y - 2, h, 's');
        if (f) s += K.f(f, K.t(x + (HE.u - 4) / 2, HE.y - 30, cuesta(p.B, h) < cuesta(p.A, h) ? 'B' : 'A', `s ${(cuesta(p.B, h) < cuesta(p.A, h)) === B ? 'to' : 'tf'}`));
      }
      s += K.t(HE.x0, HE.y + 26, 'horas de alquiler', 's tm', 'start') + K.l(heX(v.h), HE.y - 28, heX(v.h), HE.y + 28, 'lf gr');
      return s;
    },
    aviso: (v, p) => `Con ${r2(v.h)} h, A cobra ${plata(cuesta(p.A, v.h))} y B ${plata(cuesta(p.B, v.h))}. Busca la primera hora en que B ya es menor, y que antes no lo fuera.`,
    bien: (v, p) => { const h = empieza(p); return `El empate cae en ${r2(p.B[0] / (p.A[1] - p.B[1]))} h, que no se alquila: con ${h - 1} h gana A (${mil(cuesta(p.A, h - 1))} contra ${mil(cuesta(p.B, h - 1))}) y con ${h}, B.`; },
    lee: (v, p) => `$${p.B[0]} + ${p.B[1]}\\,h < ${p.A[1]}\\,h \\Rightarrow h > ${r2(p.B[0] / (p.A[1] - p.B[1]))}$`,
  });

  // El plan con minutos incluidos: la gráfica es plana mientras no se acaban los incluidos y después sube. Tres asas: la altura del
  // tramo plano, dónde se quiebra y dónde termina.
  const PIN = p => PL(52, 196, 268, 156, p.xm, p.ym);
  XG.tacto('plan-incluye', {
    guia: [['drag', 'Arrastra la altura, el quiebre y el final hasta que la gráfica cuente el plan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la altura, el quiebre y el final de la gráfica.', alto: () => 226,
    ini: p => ({ h: p.ym / 8, q: p.xm - 100, e: p.ym / 4 }),
    asas: p => { const g = PIN(p); return [
      { k: 'h', min: 0, max: p.ym, paso: p.ypaso, cara: XG.asa.v, en: v => [g.X(0), g.Y(v.h)], de: (x, y) => g.dy(y) },
      { k: 'q', min: 0, max: p.xm, paso: 50, cara: XG.asa.h, en: v => [g.X(v.q), g.Y(v.h)], de: x => g.dx(x) },
      { k: 'e', min: 0, max: p.ym, paso: p.ypaso, cara: XG.asa.v, en: v => [g.X(p.xm), g.Y(v.e)], de: (x, y) => g.dy(y) }]; },
    ok: (v, p) => v.h === p.fijo && v.q === p.inc && v.e === p.fijo + (p.xm - p.inc) * p.extra,
    sol: p => ({ h: p.fijo, q: p.inc, e: p.fijo + (p.xm - p.inc) * p.extra }), texto: p => `plano en ${mil(p.fijo)} hasta ${p.inc} min y ${mil(p.fijo + (p.xm - p.inc) * p.extra)} en ${p.xm}`,
    dib(v, K, p, f) {
      const g = PIN(p), val = x => (x <= p.inc ? p.fijo : p.fijo + (x - p.inc) * p.extra);
      let s = K.r(40, 4, 292, 28, 'fc', 14) + K.t(186, 23, `${pesos(p.fijo)} al mes · incluye ${p.inc} min · adicional ${pesos(p.extra)}`, 's');
      s += rejilla(K, g, 100, 10000, { fy: enMil, ex: 'minutos' }) + K.pl([[g.X(0), g.Y(v.h)], [g.X(v.q), g.Y(v.h)], [g.X(p.xm), g.Y(v.e)]], 'la gr');
      [100, 300, 400].forEach(x => { s += K.f(f, K.c(g.X(x), g.Y(val(x)), 4.5, 'fG') + K.t(g.X(x), g.Y(val(x)) - 10, pesos(val(x)), 's tg')); });
      return s;
    },
    aviso: (v, p) => (v.h !== p.fijo ? 'Mientras quedan minutos incluidos se paga lo del mes, ni más ni menos: a esa altura va el tramo plano.'
      : v.q !== p.inc ? 'La gráfica se quiebra justo donde se acaban los minutos incluidos.' : `Después del quiebre solo cuentan los minutos de más: hasta ${p.xm} son ${p.xm - p.inc} adicionales.`),
    bien: (v, p) => `Plano en ${plata(p.fijo)} hasta ${p.inc} min; luego ${p.xm - p.inc} minutos adicionales a ${plata(p.extra)} suman ${plata((p.xm - p.inc) * p.extra)}.`,
    lee: (v, p) => `$${p.fijo} + ${p.extra}\\,(${p.xm} - ${p.inc}) = ${p.fijo + (p.xm - p.inc) * p.extra}$`,
  });

  // El tercer plan: A y B se cruzan; se diseña C (dónde empieza y dónde llega al final) para que sea el más barato de los tres
  // SOLO en un rango de minutos. Al lanzar, una raya recorre los minutos y en cada marca pinta al ganador.
  const P3 = p => PL(46, 182, 270, 150, p.xm, p.ym);
  const p3C = (v, p, x) => v.c + (v.e - v.c) / p.xm * x;
  const gana = (v, p, x) => { const a = cuesta(p.A, x), b = cuesta(p.B, x), c = p3C(v, p, x); return c < Math.min(a, b) - 1e-9 ? 'C' : a <= b ? 'A' : 'B'; };
  const marcas = p => Array.from({ length: p.xm / p.paso + 1 }, (_, i) => i * p.paso);
  XG.ensayo('plan-tercero', {
    guia: [['drag', 'Arrastra los dos extremos de la recta de C y toca ▶: se pinta quién gana en cada marca.', { tile: '●', slot: 'ahí' }]],
    pie: 'Diseña el plan C y lanza la comparación.', alto: () => 240, ms: 2800,
    lanza: () => [184, 28],
    ini: () => ({ c: 0, e: 0 }),
    asas: p => { const g = P3(p); return [{ k: 'c', min: 0, max: p.ym / 2, paso: p.ypaso, cara: XG.asa.v, en: v => [g.X(0), g.Y(v.c)], de: (x, y) => g.dy(y) }, { k: 'e', min: 0, max: p.ym, paso: p.ypaso, cara: XG.asa.v, en: v => [g.X(p.xm), g.Y(v.e)], de: (x, y) => g.dy(y) }]; },
    logra: (v, p) => marcas(p).every(x => (gana(v, p, x) === 'C') === (x >= p.lo && x <= p.hi)),
    resultado: (v, p) => { const c = marcas(p).filter(x => gana(v, p, x) === 'C'); return c.length ? `C ganó en ${c.length} marcas: de ${c[0]} a ${c.at(-1)} minutos.` : 'C no ganó en ninguna marca.'; },
    sol: p => ({ c: p.sol[0], e: p.sol[1] }), texto: p => `C = ${mil(p.sol[0])} + ${mil((p.sol[1] - p.sol[0]) / p.xm)} por minuto (una de las que sirven)`,
    aviso: (v, p) => `C tiene que pasar por debajo de donde se cruzan A y B, pero quedar encima del más barato antes de ${p.lo} y después de ${p.hi} minutos.`,
    bien: (v, p) => `C cobra ${plata(v.c)} fijos y ${plata(r2((v.e - v.c) / p.xm))} por minuto: gana de ${p.lo} a ${p.hi}; antes conviene B y después, A.`,
    lee: (v, p) => `$C = ${r2(v.c)} + ${r2((v.e - v.c) / p.xm)}\\,x$`.replace('+ -', '- '),
    dib(v, K, p, t, mem) {
      const g = P3(p), raya = t * p.xm, ln = (pl, cl) => K.pl([[g.X(0), g.Y(cuesta(pl, 0))], [g.X(p.xm), g.Y(cuesta(pl, p.xm))]], cl);
      let s = rejilla(K, g, 20, 10000, { fy: enMil, ey: 'miles de $' }) + ln(p.A, 'lg gr') + ln(p.B, 'lf gr');
      s += K.t(g.X(p.xm) + 6, g.Y(cuesta(p.A, p.xm)) + 4, 'A', 's tg', 'start') + K.t(g.X(p.xm) - 6, g.Y(cuesta(p.B, p.xm)) - 6, 'B', 's tf', 'end');
      mem.rastros.forEach(q => { s += K.pl([[g.X(0), g.Y(q.v.c)], [g.X(p.xm), g.Y(q.v.e)]], 'lm rastro'); });
      s += K.pl([[g.X(0), g.Y(v.c)], [g.X(p.xm), g.Y(v.e)]], 'la gr') + K.t(g.X(p.xm) - 20, g.Y(v.e) - 12, 'C', 's ta', 'end');
      // La tira de marcas: dónde debe ganar C y, al correr, quién gana en cada una.
      s += K.r(g.X(p.lo) - 10, 202, g.X(p.hi) - g.X(p.lo) + 20, 22, 'fn d', 11) + K.t(g.X((p.lo + p.hi) / 2), 236, 'aquí, y solo aquí, gana C', 's tm');
      marcas(p).forEach(x => {
        const w = gana(v, p, x), on = t > 0 && raya >= x - 1e-9;
        s += K.c(g.X(x), 213, 6, on ? (w === 'C' ? 'fA' : w === 'A' ? 'fG' : 'fF') : 'fc');
      });
      if (t > 0) s += K.l(g.X(raya), g.y0, g.X(raya), g.y0 - g.h, 'la');
      return s;
    },
  });

  // El anuncio borroso (va al gimnasio): de B se ve el cargo fijo, pero lo de cada minuto se borró. El anuncio promete que B
  // ahorra desde cierto minuto: se arrastra el final de la recta de B para que la promesa sea cierta. La recta de A sale al comprobar.
  const AB = p => PL(52, 196, 268, 152, p.xm, p.ym);
  XG.tacto('anuncio-borroso', {
    guia: [['drag', 'Arrastra el final de la recta de B hasta que el anuncio diga la verdad.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el final de la recta de B.', alto: () => 226,
    ini: p => ({ e: p.b }),
    asas: p => { const g = AB(p); return [{ k: 'e', min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(p.xm), g.Y(v.e)], de: (x, y) => g.dy(y) }]; },
    ok: (v, p) => casi(p.b + (v.e - p.b) / p.xm * p.x, cuesta(p.A, p.x)),
    sol: p => ({ e: p.b + (cuesta(p.A, p.x) - p.b) / p.x * p.xm }), texto: p => `B cobra ${mil((cuesta(p.A, p.x) - p.b) / p.x)} por minuto`,
    vivo: (v, p) => `$B = ${p.b} + ${r2((v.e - p.b) / p.xm)}\\,x$`.replace('+ -', '- '),
    dib(v, K, p, f) {
      const g = AB(p);
      let s = K.r(52, 4, 268, 28, 'fg', 6) + K.t(186, 23, `¡Con B ahorras desde los ${p.x} minutos!`, 's');
      s += rejilla(K, g, 20, 10000, { fy: enMil, ex: 'minutos' });
      s += K.r(64, 50, 124, 38, 'fc', 6) + K.t(72, 66, `A: ${pesos(p.A[0])} fijos`, 's', 'start') + K.t(72, 82, `y ${pesos(p.A[1])} por minuto`, 's tm', 'start');
      s += K.f(f, K.pl([[g.X(0), g.Y(cuesta(p.A, 0))], [g.X(p.xm), g.Y(cuesta(p.A, p.xm))]], 'lg gr') + K.c(g.X(p.x), g.Y(cuesta(p.A, p.x)), 5, 'fG'));
      s += K.pl([[g.X(0), g.Y(p.b)], [g.X(p.xm), g.Y(v.e)]], 'la gr') + K.c(g.X(0), g.Y(p.b), 5, 'fA') + K.t(g.X(0) + 8, g.Y(p.b) + 16, 'B', 's ta', 'start');
      return s;
    },
    aviso: (v, p) => `Con tu B, a los ${p.x} minutos cobra ${plata(p.b + (v.e - p.b) / p.xm * p.x)} y A cobra ${plata(cuesta(p.A, p.x))}: ahí tienen que cobrar lo mismo.`,
    bien: (v, p) => `A los ${p.x} minutos A cobra ${mil(cuesta(p.A, p.x))}; B llega ahí desde ${mil(p.b)} cobrando ${mil((cuesta(p.A, p.x) - p.b) / p.x)} por minuto, y después sube más despacio.`,
    lee: (v, p) => `$${p.b} + ${p.x}\\,m = ${p.A[0]} + ${p.A[1]} \\cdot ${p.x}$`,
  });

  // En movimiento (va al gimnasio): se lleva la meta a donde los dos corredores llegarían empatados y, al soltarla, corren.
  const ME = { y1: 74, y2: 112 };
  const meD = d => 24 + d * 1.45;
  const llega = (t, d) => [Math.max(0, (d - t.a) / t.va), d / t.vb];
  XG.suelta('meta-empate', {
    guia: [['drag', 'Lleva la meta a donde llegarían empatados y suéltala: la carrera arranca.', { tile: '●', slot: 'ahí' }]],
    alto: 196, ms: 2200, pie: 'Lleva la meta y suéltala.',
    asa: t => ({ min: t.a, max: 200, paso: 5, ini: t.a, cara: XG.asa.h, en: d => [meD(d), 156], de: px => (px - 24) / 1.45 }),
    meta: t => t.vb * t.a / (t.vb - t.va),
    dib(t, d, K, p, f) {
      const [ta, tb] = llega(t, d), T = Math.max(ta, tb) * f, pa = Math.min(d, t.a + t.va * T), pb = Math.min(d, t.vb * T);
      let s = K.t(24, 22, `Ana: ${t.a} m de ventaja, ${t.va} m/s`, 's tg', 'start') + K.t(24, 40, `Beto: desde la raya, ${t.vb} m/s`, 's ta', 'start');
      s += K.l(24, ME.y1, 320, ME.y1, 'ls') + K.l(24, ME.y2, 320, ME.y2, 'ls') + K.l(24, ME.y1 - 14, 24, ME.y2 + 14, 'lm');
      for (let q = 0; q <= 200; q += 20) s += K.l(meD(q), ME.y2 + 14, meD(q), ME.y2 + 19, 'lm') + (q % 40 ? '' : K.t(meD(q), ME.y2 + 32, q, 's tm'));
      s += K.l(meD(d), ME.y1 - 16, meD(d), ME.y2 + 12, 'lf gr') + K.c(meD(pa), ME.y1, 7, 'fG') + K.c(meD(pb), ME.y2, 7, 'fA');
      if (f >= 1) { const emp = casi(ta, tb); s += K.r(204, 172, 120, 20, emp ? 'bien' : 'mal', 4) + K.t(264, 186, emp ? '¡empate!' : `primero ${ta < tb ? 'Ana' : 'Beto'}`, 's'); }
      return s;
    },
    falla: (t, d) => { const [ta, tb] = llega(t, d); return `Con la meta en ${d} m llega primero ${ta < tb ? 'Ana' : 'Beto'}: no empatan.`; },
    cuenta: t => `$${t.a} + ${t.va}\\,t = ${t.vb}\\,t \\Rightarrow t = ${r2(t.a / (t.vb - t.va))}$ s; meta en ${t.vb * t.a / (t.vb - t.va)} m`,
  });

  return { mil, pesos, plata, cobra, PL, rejilla, enMil, cuesta };
})();
