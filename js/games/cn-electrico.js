// Preicfes · Ciencias · juegos del mundo «icf-cn-electrico» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNELEC = (() => {
  const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const ent = (x, a, b) => lim(Math.round(x), a, b);
  const igual = (a, b) => Math.abs(a - b) < 1e-9;
  const suave = t => t * t * (3 - 2 * t);
  const ARR = { tile: '●', slot: 'ahí' };
  // Piezas de circuito: la pila (dos placas), el bombillo (con brillo de 0 a 1) y el casquillo vacío.
  const pila = (K, x, y) => K.l(x - 11, y - 5, x + 11, y - 5, 'la gr') + K.l(x - 6, y + 5, x + 6, y + 5, 'la') + K.t(x - 18, y - 2, '+', 's tm');
  const foco = (K, x, y, b, r = 10) => (b > 0.05 ? K.c(x, y, r + 3 + 4 * b, 'fg sn') + K.c(x, y, r, 'fG') : K.c(x, y, r, 'fz')) + K.l(x - 4, y + 3, x, y - 4, 'lm') + K.l(x, y - 4, x + 4, y + 3, 'lm');
  const casquillo = (K, x, y) => K.c(x, y, 10, 'fn d') + K.l(x - 5, y - 5, x + 5, y + 5, 'lm') + K.l(x - 5, y + 5, x + 5, y - 5, 'lm');

  // ══ icf-cn-electrico-1 · Circuitos ══

  // Las pilas en fila: una resistencia conocida debe llevar una corriente exacta. Se apilan pilas de 1.5 V. El amperímetro está
  // tapado hasta comprobar.
  const PO = { x: 60, y0: 196, u: 18 };
  const poI = (v, p) => v.n * p.e / p.R;
  XG.tacto('electrico-pilas-ohm', {
    guia: [['drag', 'Sube la punta de la fila de pilas hasta tener las que dan la corriente pedida.', ARR]],
    pie: 'Arrastra la punta de la fila de pilas.', alto: () => 232, ms: 1400,
    ini: () => ({ n: 1 }),
    asas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, cara: XG.asa.v, en: v => [PO.x, PO.y0 - 4 - v.n * PO.u], de: (x, y) => (PO.y0 - 4 - y) / PO.u }],
    ok: (v, p) => igual(poI(v, p), p.I),
    sol: p => ({ n: Math.round(p.I * p.R / p.e) }),
    texto: p => `${Math.round(p.I * p.R / p.e)} pilas: ${r1(p.I * p.R)} V`,
    dib(v, K, p, f) {
      const n = ent(v.n, 1, p.max), top = PO.y0 - v.n * PO.u, I = poI(v, p), bien = igual(I, p.I);
      let s = K.pl([[PO.x, top], [PO.x, 24], [250, 24], [250, 60]], 'lm') + K.pl([[250, 110], [250, 140]], 'lm') + K.pl([[250, 176], [250, 214], [PO.x, 214], [PO.x, PO.y0]], 'lm');
      for (let i = 0; i < n; i++) { const y = PO.y0 - (i + 1) * PO.u; s += K.r(PO.x - 15, y + 1, 30, PO.u - 2, 'fz', 3) + K.r(PO.x - 5, y - 1, 10, 3, 'fk', 1); }
      s += K.t(84, 196, `cada pila: ${p.e} V`, 's tm', 'start') + K.t(84, 112, `${n} ${n === 1 ? 'pila' : 'pilas'}`, 's ta', 'start');
      s += K.r(230, 60, 40, 50, 'fg', 4) + K.t(250, 90, `${p.R} Ω`, 's') + K.t(224, 82, 'resistencia', 's tm', 'end') + K.t(224, 96, 'de la incubadora', 's tm', 'end');
      s += K.c(250, 158, 18, 'fc') + K.t(250, 163, f ? 'A' : '?', 's') + K.t(224, 140, `debe marcar ${p.I} A`, 's tg', 'end');
      if (f) s += K.f(f, K.t(84, 128, `${r1(n * p.e)} V`, 's', 'start') + K.t(224, 162, `marca ${r2(I)} A`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return s;
    },
    aviso: (v, p) => (igual(v.n, p.R / p.I) ? 'Dividiste la resistencia entre la corriente. El voltaje que empuja esa corriente es al revés: corriente por resistencia.'
      : poI(v, p) < p.I ? 'Con ese voltaje pasa menos corriente de la que pide la incubadora: hace falta más empuje. Halla el voltaje con corriente por resistencia.'
        : 'Con ese voltaje pasa más corriente de la pedida y la resistencia se recalienta. Halla el voltaje justo: corriente por resistencia.'),
    bien: (v, p) => `Hacen falta ${p.I} × ${p.R} = ${r1(p.I * p.R)} V. Cada pila da ${p.e} V: ${r1(p.I * p.R)} ÷ ${p.e} = ${Math.round(p.I * p.R / p.e)} pilas en fila.`,
    lee: (v, p) => `$${p.I} \\times ${p.R} = ${r1(p.I * p.R)}\\text{ V}$`,
  });

  // El alambre: debe llegar hasta el bombillo y resistir justo lo pedido. Se estira (más resistencia) y se engruesa (menos).
  const AL = { x0: 30, u: 34, y: 84, cy: 186 };
  const alR = (v, p) => p.ro * v.L / v.A;
  XG.tacto('electrico-alambre-justo', {
    guia: [['drag', 'Estira la punta del alambre y cambia su grosor en el corte de abajo.', ARR]],
    pie: 'Arrastra la punta del alambre y el borde de su corte.', alto: () => 236, ms: 1300,
    ini: () => ({ L: 1, A: 1 }),
    asas: p => [{ k: 'L', min: 1, max: p.maxL, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [AL.x0 + v.L * AL.u, AL.y], de: x => (x - AL.x0) / AL.u },
      { k: 'A', min: 1, max: p.maxA, paso: 1, cara: XG.asa.v, en: v => [60, AL.cy - 6 - v.A * 8], de: (x, y) => (AL.cy - 6 - y) / 8 }],
    ok: (v, p) => v.L >= p.minL && igual(alR(v, p), p.R),
    sol: p => { for (let L = p.minL; L <= p.maxL; L++) for (let A = 1; A <= p.maxA; A++) if (igual(p.ro * L / A, p.R)) return { L, A }; return { L: p.minL, A: 1 }; },
    texto(p) { const S = this.sol(p); return `${S.L} m de largo y ${S.A} mm² de grosor`; },
    vivo: v => `$\\text{largo: } ${r1(v.L)}\\text{ m},\\quad \\text{grosor: } ${r1(v.A)}\\text{ mm}^2$`,
    dib(v, K, p, f) {
      const th = 3 + v.A * 3, R = alR(v, p), llega = v.L >= p.minL, bien = llega && igual(R, p.R), bx = AL.x0 + p.minL * AL.u;
      let s = K.t(170, 18, `este alambre: ${p.ro} Ω por metro con 1 mm² de grosor`, 's tm');
      s += K.r(8, AL.y - 22, 22, 44, 'fc', 3) + K.l(bx, 62, bx, AL.y, 'ls d') + foco(K, bx, 52, 0, 8) + K.t(bx, 36, `el bombillo está a ${p.minL} m`, 's tm');
      s += K.r(AL.x0, AL.y - th / 2, v.L * AL.u, th, 'fg', 2);
      for (let m = 0; m <= p.maxL; m++) s += K.l(AL.x0 + m * AL.u, 108, AL.x0 + m * AL.u, 114, 'lm') + K.t(AL.x0 + m * AL.u, 128, m, 's tm');
      s += K.l(AL.x0, 111, AL.x0 + p.maxL * AL.u, 111, 'lm') + K.t(326, 128, 'm', 's tm', 'end');
      s += K.c(60, AL.cy, 6 + v.A * 8, 'fg') + K.t(112, 176, `grosor: ${r1(v.A)} mm²`, 's ta', 'start') + K.t(112, 192, '(corte del alambre)', 's tm', 'start');
      s += K.t(330, 176, `debe resistir ${p.R} Ω`, 's tg', 'end');
      if (f) s += K.f(f, K.t(330, 212, `${p.ro} × ${r1(v.L)} ÷ ${r1(v.A)} = ${r2(R)} Ω${llega ? '' : ' · no llega'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return s;
    },
    aviso: (v, p) => (v.L < p.minL ? 'Ese alambre no alcanza a llegar al bombillo. Estíralo primero y mira cuánto resiste con ese largo.'
      : alR(v, p) > p.R ? 'Con ese largo resiste de más. Un alambre más grueso deja más espacio a la carga: con el doble de grosor, la mitad de resistencia.'
        : 'Quedó resistiendo menos de lo pedido: lo engrosaste de más para ese largo. Cada metro suma resistencia y cada mm² de grosor la divide.'),
    bien: (v, p) => `Con 1 mm², ${v.L} m resisten ${r1(p.ro * v.L)} Ω. Al engrosarlo ${v.A} veces, la resistencia se divide entre ${v.A}: ${r2(alR(v, p))} Ω, y llega al bombillo.`,
    lee: (v, p) => `$${p.ro} \\times ${v.L} \\div ${v.A} = ${r2(alR(v, p))}\\ \\Omega$`,
  });

  // En serie el voltaje se reparte: un bombillo hecho para pocos voltios y una batería que da de más. Se escoge la resistencia
  // que va en serie. Al lanzar, el voltímetro del bombillo marca lo que le tocó.
  const SE = { x0: 60, u: 20, y: 160 };
  const seVb = (v, p) => p.V * p.Rb / (p.Rb + v.R);
  const seRuta = [[40, 124], [40, 56], [300, 56], [300, 140]];
  XG.ensayo('electrico-serie-reparto', {
    guia: [['drag', 'Desliza el contacto por la resistencia y toca ▶: el voltímetro marca lo que recibe el bombillo.', ARR]],
    pie: 'Desliza el contacto de la resistencia y cierra el circuito.', alto: () => 214, ms: 2000,
    lanza: () => [170, 104],
    ini: () => ({ R: 1 }),
    asas: p => [{ k: 'R', min: 1, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [SE.x0 + (v.R - 1) * SE.u, SE.y], de: x => (x - SE.x0) / SE.u + 1 }],
    logra: (v, p) => igual(seVb(v, p), p.Vb),
    resultado: (v, p) => { const u = seVb(v, p); return `Con ${r1(v.R)} Ω en serie, al bombillo le tocaron ${r2(u)} V: ${igual(u, p.Vb) ? 'brilla como debe.' : u > p.Vb ? 'se fundió.' : 'alumbra poco.'}`; },
    sol: p => ({ R: p.V * p.Rb / p.Vb - p.Rb }), texto: p => `${p.V * p.Rb / p.Vb - p.Rb} Ω en serie`,
    aviso: (v, p) => (igual(v.R, p.Rb) ? 'Con dos resistencias iguales el voltaje se reparte por mitades, y eso es más de lo que aguanta el bombillo.'
      : igual(v.R, p.V * p.Rb / p.Vb) ? 'Esa es la resistencia de TODO el camino. El bombillo ya pone la suya: la que agregas es lo que falta para completarla.'
        : 'En serie la corriente es una sola. Halla la que necesita el bombillo (su voltaje entre su resistencia) y qué resistencia total la deja pasar con esa batería.'),
    bien: (v, p) => { const I = p.Vb / p.Rb, Rt = p.V / I; return `El bombillo pide ${p.Vb} ÷ ${p.Rb} = ${r2(I)} A. Con ${p.V} V eso exige ${r1(Rt)} Ω en total: ${r1(Rt)} − ${p.Rb} = ${r1(Rt - p.Rb)} Ω. A la resistencia le tocan los otros ${p.V - p.Vb} V.`; },
    lee: (v, p) => `$\\tfrac{${p.V}}{${p.Rb} + ${r1(v.R)}} \\times ${p.Rb} = ${r2(seVb(v, p))}\\text{ V}$`,
    dib(v, K, p, t, mem) {
      const cx = SE.x0 + (v.R - 1) * SE.u, u = seVb(v, p), I = p.V / (p.Rb + v.R), bien = igual(u, p.Vb), fin = t >= 1;
      let s = K.pl([[40, 100], [40, 56], [160, 56]], 'lm') + K.pl([[180, 56], [300, 56], [300, 140], [cx, 140], [cx, SE.y]], 'lm') + K.pl([[SE.x0, SE.y], [40, SE.y], [40, 116]], 'lm');
      s += pila(K, 40, 108) + K.t(54, 112, `${p.V} V`, 's', 'start');
      s += K.l(SE.x0, SE.y, SE.x0 + (p.max - 1) * SE.u, SE.y, 'ls gr') + K.l(SE.x0, SE.y, cx, SE.y, 'la gr');
      for (let q = 1; q <= p.max; q++) s += K.l(SE.x0 + (q - 1) * SE.u, 166, SE.x0 + (q - 1) * SE.u, 172, 'lm') + K.t(SE.x0 + (q - 1) * SE.u, 186, q, 's tm');
      s += K.t(170, 206, `resistencia en serie: ${r1(v.R)} Ω`, 's ta');
      mem.rastros.forEach(q => { s += K.c(SE.x0 + (q.v.R - 1) * SE.u, 148, 3, 'fM rastro'); });
      s += foco(K, 170, 56, t > 0 ? lim(u / p.Vb, 0, 1) * (fin && u > p.Vb ? 0 : 1) * Math.min(1, t * 2) : 0) + K.t(188, 46, `bombillo: ${p.Rb} Ω, de ${p.Vb} V`, 's tm', 'start');
      if (fin && u > p.Vb + 1e-9) s += K.l(162, 48, 178, 64, 'lf gr') + K.l(162, 64, 178, 48, 'lf gr');
      s += K.r(136, 10, 68, 22, fin ? (bien ? 'bien' : 'mal') : 'fc', 4) + K.t(170, 26, t > 0 ? `${r2(u * Math.min(1, t * 1.6))} V` : '? V', 's');
      if (t > 0 && t < 1) for (let i = 0; i < 6; i++) {   // la carga que circula: más rápida cuanto mayor la corriente
        const q = ((i / 6 + t * I * 0.5) % 1) * 3, k = Math.min(2, Math.floor(q)), a = seRuta[k], b = seRuta[k + 1];
        s += K.c(a[0] + (b[0] - a[0]) * (q - k), a[1] + (b[1] - a[1]) * (q - k), 2.5, 'fA');
      }
      return s;
    },
  });

  // En paralelo: dos ramas distintas con la misma pila. Se arman las tres lecturas: la de cada rama y la que entrega la pila.
  const PA = { xs: [208, 256, 304], y0: 186, u: 17 };
  const paReal = p => ({ a: p.V / p.R1, b: p.V / p.R2, t: p.V / p.R1 + p.V / p.R2 });
  XG.tacto('electrico-paralelo-agujas', {
    guia: [['drag', 'Sube la punta de cada barra hasta la corriente de esa rama y la total de la pila.', ARR]],
    pie: 'Arrastra la punta de las tres barras.', alto: () => 226, ms: 1400,
    ini: () => ({ a: 0, b: 0, t: 0 }),
    asas: p => ['a', 'b', 't'].map((k, i) => ({ k, min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [PA.xs[i], PA.y0 - v[k] * PA.u], de: (x, y) => (PA.y0 - y) / PA.u })),
    ok: (v, p) => { const R = paReal(p); return igual(v.a, R.a) && igual(v.b, R.b) && igual(v.t, R.t); },
    sol: p => { const R = paReal(p); return { a: R.a, b: R.b, t: R.t }; },
    texto: p => { const R = paReal(p); return `${r2(R.a)} A y ${r2(R.b)} A en las ramas; ${r2(R.t)} A en total`; },
    dib(v, K, p, f) {
      const R = paReal(p);
      let s = K.pl([[24, 110], [24, 60], [150, 60], [150, 110]], 'lm') + K.pl([[150, 130], [150, 180], [24, 180], [24, 126]], 'lm') + K.l(96, 60, 96, 110, 'lm') + K.l(96, 130, 96, 180, 'lm');
      s += pila(K, 24, 118) + K.t(38, 122, `${p.V} V`, 's', 'start') + foco(K, 96, 120, 0) + foco(K, 150, 120, 0);
      s += K.t(96, 50, `${p.R1} Ω`, 's') + K.t(150, 50, `${p.R2} Ω`, 's');
      [[96, 86, '1'], [150, 86, '2'], [58, 60, 'T']].forEach(([x, y, n]) => { s += K.c(x, y, 9, 'fc') + K.t(x, y + 4, n, 's'); });
      s += K.t(87, 204, 'los medidores 1, 2 y T', 's tm') + K.l(184, PA.y0, 326, PA.y0, 'lm') + K.t(170, 40, 'A', 's tm', 'start');
      for (let e = 0; e <= p.max; e++) s += K.l(184, PA.y0 - e * PA.u, 190, PA.y0 - e * PA.u, 'lm') + (e % 2 ? '' : K.t(181, PA.y0 - e * PA.u + 4, e, 's tm', 'end'));
      [['a', 'rama 1'], ['b', 'rama 2'], ['t', 'total']].forEach(([k, n], i) => {
        const x = PA.xs[i], y = PA.y0 - v[k] * PA.u;
        s += K.r(x - 13, y, 26, PA.y0 - y, i === 2 ? 'fg' : 'fa', 2) + K.t(x, PA.y0 + 15, n, 's tm') + K.t(x, y - 18, r1(v[k]), 's');
        if (f) s += K.f(f, K.c(x, PA.y0 - R[k] * PA.u, 4, igual(v[k], R[k]) ? 'fo' : 'fF'));
      });
      return s + K.f(f, K.t(256, 220, `ramas: ${r1(v.a)} + ${r1(v.b)} = ${r1(v.a + v.b)} A`, `s ${igual(v.a + v.b, v.t) ? 'to' : 'tf'}`));
    },
    aviso: (v, p) => { const R = paReal(p); return !igual(v.a, R.a) || !igual(v.b, R.b) ? (igual(v.a, v.b) ? 'Las dos ramas reciben el mismo voltaje, pero no resisten igual: por la que resiste menos pasa más corriente.'
      : 'Cada rama está conectada sola a la batería y recibe todo su voltaje. Divide ese voltaje entre la resistencia de ESA rama.')
      : v.t < Math.max(v.a, v.b) ? 'Por la batería no puede pasar menos que por una sola rama: ella alimenta las dos a la vez.'
        : 'La carga no se pierde ni aparece en el camino: lo que sale de la batería se divide entre las ramas, así que el total es la suma de las dos.'; },
    bien: (v, p) => { const R = paReal(p); return `Cada rama recibe los ${p.V} V: ${p.V} ÷ ${p.R1} = ${r2(R.a)} A y ${p.V} ÷ ${p.R2} = ${r2(R.b)} A. La batería entrega la suma: ${r2(R.t)} A.`; },
    lee: (v, p) => { const R = paReal(p); return `$\\tfrac{${p.V}}{${p.R1}} + \\tfrac{${p.V}}{${p.R2}} = ${r2(R.a)} + ${r2(R.b)} = ${r2(R.t)}\\text{ A}$`; },
  });

  // Quitar un bombillo: A va en el cable principal; B tiene su rama; C y D comparten otra. Se lleva la mano al bombillo que se
  // puede desenroscar sin apagar a los demás. Al cerrar el interruptor se ve cuáles encienden.
  const QU = { b: [[120, 44], [220, 110], [290, 84], [290, 140]], h: [[200, 208], [120, 68], [194, 110], [264, 84], [264, 140]], n: 'ABCD' };
  const quLuz = k => [k !== 1, k !== 1 && k !== 2, k !== 1 && k < 3, k !== 1 && k < 3].map((on, i) => on && k !== i + 1);
  const quCuenta = k => quLuz(k).filter(Boolean).length;
  XG.ensayo('electrico-quita-uno', {
    guia: [['drag', 'Lleva el punto al bombillo que vas a desenroscar y toca ▶: se cierra el interruptor.', ARR]],
    pie: 'Lleva la mano a un bombillo y cierra el interruptor.', alto: () => 236, ms: 1500, intentos: 2,
    lanza: () => [100, 180],
    ini: () => ({ k: 0 }),
    asas: () => [{ k: 'k', min: 0, max: 4, paso: 1, en: v => { const a = QU.h[Math.floor(lim(v.k, 0, 4))], b = QU.h[Math.ceil(lim(v.k, 0, 4))], u = v.k - Math.floor(v.k); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; },
      de: (x, y) => QU.h.map((q, i) => [Math.hypot(q[0] - x, q[1] - y), i]).sort((a, b) => a[0] - b[0])[0][1] }],
    logra: (v, p) => v.k > 0 && quCuenta(v.k) === p.meta,
    resultado: v => { const k = ent(v.k, 0, 4), n = quCuenta(k); return k === 0 ? 'Encendieron los cuatro, pero había que desenroscar uno para revisarlo.'
      : `Sin el bombillo ${QU.n[k - 1]} ${n === 0 ? 'no encendió ninguno: se cortó el único camino.' : n === 1 ? 'encendió uno solo.' : `encendieron ${n}.`}`; },
    sol: () => ({ k: 2 }), texto: () => 'el bombillo B, que tiene una rama para él solo',
    aviso: v => ({ 1: 'El bombillo A está en el cable por donde pasa TODA la corriente antes de dividirse: sin él no queda ningún camino cerrado.',
      3: 'C y D van uno tras otro en la misma rama: entre ellos están en serie, y al quitar uno se le corta el camino al otro.',
      4: 'C y D van uno tras otro en la misma rama: entre ellos están en serie, y al quitar uno se le corta el camino al otro.' }[ent(v.k, 0, 4)]
      || 'Sigue con el dedo el camino de la carga desde la batería: busca el bombillo que tiene un camino solo para él.'),
    bien: () => 'B tiene una rama propia. Sin él, la corriente sigue por A y por la rama de C y D: los tres conservan su camino cerrado.',
    dib(v, K, p, t, mem) {
      const k = ent(v.k, 0, 4), luz = quLuz(k), b = Math.min(1, t * 2);
      let s = K.pl([[40, 104], [40, 44], [110, 44]], 'lm') + K.pl([[130, 44], [290, 44], [290, 74]], 'lm') + K.l(290, 94, 290, 130, 'lm') + K.pl([[290, 150], [290, 180], [118, 180]], 'lm')
        + K.l(220, 44, 220, 100, 'lm') + K.l(220, 120, 220, 180, 'lm') + K.pl([[82, 180], [40, 180], [40, 120]], 'lm') + pila(K, 40, 112);
      s += t > 0 ? K.l(82, 180, 118, 180, 'la gr') : K.l(82, 180, 112, 166, 'la gr');
      s += K.t(100, 204, 'interruptor', 's tm');
      QU.b.forEach(([x, y], i) => { s += k === i + 1 ? casquillo(K, x, y) : foco(K, x, y, t > 0 && luz[i] ? b : 0); });
      s += K.t(120, 26, 'A', 's') + K.t(238, 114, 'B', 's', 'start') + K.t(308, 88, 'C', 's', 'start') + K.t(308, 144, 'D', 's', 'start');
      s += K.t(200, 231, k ? `desenroscas el ${QU.n[k - 1]}` : 'sin desenroscar', 's ta');
      mem.rastros.forEach(q => { const [x, y] = QU.h[ent(q.v.k, 0, 4)]; s += K.c(x, y - 14, 3, 'fM rastro'); });
      if (t >= 1) { const n = quCuenta(k); s += K.r(52, 124, 136, 22, k > 0 && n === p.meta ? 'bien' : 'mal', 4) + K.t(120, 139, `${n === 1 ? 'encendió 1' : `encendieron ${n}`}`, 's'); }
      return s;
    },
  });

  // La balanza de energía (va al gimnasio): pocos minutos de ducha eléctrica contra horas de televisor. Se buscan las horas
  // que gastan lo mismo. La balanza está trabada hasta comprobar.
  const BK = { x0: 40, u: 20, y: 204 };
  const bkE = p => p.Pd * p.min / 60;
  XG.tacto('electrico-balanza-kwh', {
    guia: [['drag', 'Desliza las horas de televisor hasta que gasten la misma energía que el baño.', ARR]],
    pie: 'Desliza las horas de televisor.', alto: () => 236, ms: 1500,
    ini: () => ({ h: 0 }),
    asas: p => [{ k: 'h', min: 0, max: p.max, paso: p.paso, cara: XG.asa.h, teclaH: true, en: v => [BK.x0 + v.h * BK.u, BK.y], de: x => (x - BK.x0) / BK.u }],
    ok: (v, p) => igual(p.Pt * v.h, bkE(p)),
    sol: p => ({ h: bkE(p) / p.Pt }), texto: p => `${r1(bkE(p) / p.Pt)} horas de televisor`,
    dib(v, K, p, f) {
      const Ed = bkE(p), Et = p.Pt * v.h, a = lim((Et - Ed) / Ed, -1, 1) * 0.2 * f, c = Math.cos(a), sn = Math.sin(a);
      const L = [170 - 110 * c, 92 - 110 * sn], R = [170 + 110 * c, 92 + 110 * sn];
      let s = K.t(70, 20, 'ducha eléctrica', 's') + K.t(70, 36, `${mil(p.Pd)} W · ${p.min} min`, 's tm') + K.t(270, 20, 'televisor', 's') + K.t(270, 36, `${p.Pt} W · ${r1(v.h)} h`, 's ta');
      s += K.p([[170, 92], [156, 150], [184, 150]], 'fz') + K.l(L[0], L[1], R[0], R[1], 'la gr') + K.c(170, 92, 4, 'fk');
      [L, R].forEach(([x, y], i) => { s += K.l(x, y, x - 22, y + 34, 'lm') + K.l(x, y, x + 22, y + 34, 'lm') + K.r(x - 30, y + 34, 60, 8, i ? 'fa' : 'fg', 3); });
      s += K.r(L[0] - 9, L[1] + 12, 18, 22, 'fg', 4) + K.r(R[0] - 14, R[1] + 14, 28, 20, 'fa', 3);
      if (!f) s += K.t(170, 172, 'la balanza se suelta al comprobar', 's tm');
      else s += K.f(f, K.t(170, 172, `ducha: ${r2(Ed / 1000)} kWh · televisor: ${r2(Et / 1000)} kWh`, `s ${igual(Ed, Et) ? 'to' : 'tf'}`));
      s += K.l(BK.x0, BK.y, BK.x0 + p.max * BK.u, BK.y, 'lm gr');
      for (let h = 0; h <= p.max; h += 2) s += K.l(BK.x0 + h * BK.u, BK.y - 5, BK.x0 + h * BK.u, BK.y + 5, 'lm') + K.t(BK.x0 + h * BK.u, BK.y + 24, h, 's tm');
      return s + K.t(170, 188, `horas de televisor: ${r1(v.h)}`, 's ta');
    },
    aviso: (v, p) => (igual(v.h, p.min / 60) ? 'El mismo tiempo no gasta lo mismo: la ducha tiene muchos más vatios, así que en cada minuto gasta mucha más energía.'
      : p.Pt * v.h < bkE(p) ? 'El televisor todavía gasta menos. Halla la energía del baño (vatios por horas, con los minutos pasados a horas) y busca las horas que la igualan.'
        : 'Te pasaste: esas horas de televisor gastan más que el baño. Recuerda pasar los minutos de la ducha a horas antes de multiplicar.'),
    bien: (v, p) => `La ducha gasta ${mil(p.Pd)} × ${r2(p.min / 60)} h = ${mil(bkE(p))} Wh. El televisor necesita ${mil(bkE(p))} ÷ ${p.Pt} = ${r1(bkE(p) / p.Pt)} horas para gastar lo mismo.`,
    lee: (v, p) => `$${p.Pd} \\times ${r2(p.min / 60)} = ${p.Pt} \\times ${r1(bkE(p) / p.Pt)} = ${bkE(p)}\\text{ Wh}$`,
  });

  // En movimiento (va al gimnasio): se enchufan aparatos iguales en la multitoma y, al soltar, pasa la corriente. Hay que
  // dejar el mayor número que el interruptor automático aguanta sin saltar.
  const TC = { x0: 40, u: 34, y: 150 };
  const tcA = (t, x) => (t.base || 0) + x * t.a;
  XG.suelta('electrico-taco-salta', {
    guia: [['drag', 'Arrastra por la multitoma para enchufar aparatos y suelta: pasa la corriente.', ARR]],
    alto: 214, ms: 1500, pie: 'Enchufa aparatos y suelta.',
    asa: () => ({ min: 0, max: 8, paso: 1, ini: 0, cara: XG.asa.h, en: x => [TC.x0 + x * TC.u, TC.y], de: px => (px - TC.x0) / TC.u }),
    meta: t => t.n,
    dib(t, x, K, p, f) {
      const tot = tcA(t, x), salta = tot > t.taco, fin = f >= 1, bien = x === t.n;
      let s = K.r(10, 10, 96, 54, 'fc', 6) + K.t(58, 28, `taco de ${t.taco} A`, 's') + K.r(48, 36, 20, 20, fin ? (salta ? 'fF' : 'fo') : 'fz', 3) + K.l(58, 46, 58, fin && salta ? 54 : 38, 'la gr');
      s += K.t(326, 22, t.rot, 's', 'end') + K.t(326, 38, t.base ? `ya conectado: ${t.bn}, ${t.base} A` : 'no hay nada más conectado', 's tm', 'end') + K.t(326, 54, `${x} enchufados`, 's ta', 'end');
      s += K.pl([[58, 64], [58, 120], [24, 120], [24, 140]], 'lm') + K.r(24, 140, 304, 20, 'fz', 4);
      for (let i = 1; i <= 8; i++) { const sx = TC.x0 + i * TC.u; s += K.c(sx, TC.y, 4, 'fk') + (i <= x ? K.r(sx - 12, 100, 24, 28, 'fa', 4) + K.l(sx, 128, sx, 146, 'lm') : ''); }
      s += K.r(40, 180, 272, 12, 'fc', 3) + K.l(221, 174, 221, 198, 'lf');
      if (f > 0) s += K.r(40, 180, Math.min(1, tot / (t.taco * 1.5)) * 272 * f, 12, salta ? 'fF' : 'fo', 3);
      if (fin) s += K.r(116, 68, 150, 24, bien ? 'bien' : 'mal', 4) + K.t(191, 84, salta ? 'saltó el taco' : bien ? 'aguanta y no cabe otro' : 'aguanta, pero cabía otro', 's') + K.t(170, 210, `pasan ${r1(tot)} A de ${t.taco} A`, 's');
      else s += K.t(170, 210, 'corriente total', 's tm');
      return s;
    },
    falla: (t, x) => (tcA(t, x) > t.taco ? `Con ${x} enchufados se piden ${r1(tcA(t, x))} A, más de los ${t.taco} A que deja pasar el taco: saltó.`
      : `Con ${x} pasan ${r1(tcA(t, x))} A y el taco aguanta, pero todavía cabía otro sin pasar de ${t.taco} A.`),
    cuenta: t => t.cuenta,
  });

  // ══ icf-cn-electrico-2 · Cargas e imanes ══

  // Los tres péndulos: A es negativa. Con tres observaciones (A repele a B, B atrae a C, una barra positiva repele a C) se
  // decide la carga de B y de C. Atraer no prueba carga: también se atrae a lo neutro.
  const PN = { xs: [70, 170, 270], y0: 20, L: 64, n: ['negativa', 'neutra', 'positiva'], s: ['−', '', '+'] };
  const pnQ = v => [-1, ent(v.b, 0, 2) - 1, ent(v.c, 0, 2) - 1];
  const pnEntre = (a, b) => (a && b ? (a === b ? 1 : -1) : a || b ? -1 : 0);   // 1 se repelen, −1 se atraen, 0 nada
  const pnObs = v => { const [a, b, c] = pnQ(v); return [pnEntre(a, b) === 1, pnEntre(b, c) === -1, pnEntre(1, c) === 1]; };
  XG.tacto('electrico-pendulos', {
    guia: [['drag', 'Desliza la corredera de B y la de C hasta la carga que explica lo que se observó.', ARR]],
    pie: 'Desliza las correderas de B y de C.', alto: () => 236, vive: true, ms: 1200,
    ini: () => ({ b: 1, c: 1 }),
    asas: () => ['b', 'c'].map((k, i) => ({ k, min: 0, max: 2, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [PN.xs[i + 1] + (v[k] - 1) * 30, 136], de: x => (x - PN.xs[i + 1]) / 30 + 1 })),
    ok: v => v.b === 0 && v.c === 2,
    sol: () => ({ b: 0, c: 2 }), texto: () => 'B es negativa y C es positiva',
    dib(v, K, p, f, mem) {
      const q = pnQ(v), obs = pnObs(v), T = mem.reloj || 0, ab = pnEntre(q[0], q[1]), bc = pnEntre(q[1], q[2]);
      const ang = [-ab * 0.2 * f, (ab - bc) * 0.1 * f, bc * 0.2 * f].map((a, i) => a + (f ? 0 : Math.sin(T * 1.5 + i * 2) * 0.02));
      let s = K.l(30, PN.y0, 310, PN.y0, 'lm gr');
      PN.xs.forEach((x, i) => {
        const bx = x + PN.L * Math.sin(ang[i]), by = PN.y0 + PN.L * Math.cos(ang[i]);
        s += K.l(x, PN.y0, bx, by, 'lm') + K.c(bx, by, 14, q[i] < 0 ? 'fa' : q[i] > 0 ? 'ff' : 'fz') + K.t(bx, by + 5, PN.s[q[i] + 1], 's');
        s += K.t(x, 116, `${'ABC'[i]}: ${PN.n[q[i] + 1]}`, i ? 's ta' : 's tm');
        if (i) { s += K.l(x - 30, 136, x + 30, 136, 'lm gr'); [-1, 0, 1].forEach(j => { s += K.l(x + j * 30, 131, x + j * 30, 141, 'lm') + K.t(x + j * 30, 160, ['−', '0', '+'][j + 1], 's tm'); }); }
      });
      ['1. A y B se repelen', '2. B y C se atraen', '3. una barra positiva repele a C'].forEach((n, i) => {
        s += K.t(20, 184 + i * 18, n, 's', 'start') + K.f(f, K.t(326, 184 + i * 18, obs[i] ? 'se cumple' : 'no se cumple', `s ${obs[i] ? 'to' : 'tf'}`, 'end'));
      });
      return s;
    },
    aviso: v => (v.b !== 0 ? 'Solo dos cargas del mismo signo se repelen: a un cuerpo neutro o de signo contrario, A lo atraería. Mira otra vez la primera observación.'
      : v.c === 1 ? 'Que B atraiga a C no prueba que C esté cargada: un cuerpo cargado también atrae a uno neutro. La pista que decide es la barra: a un neutro no lo repele nada.'
        : 'Si C fuera negativa, B (que es negativa) la repelería y la barra positiva la atraería: al revés de lo que se observó.'),
    bien: () => 'A repele a B: mismo signo, negativa. La barra positiva repele a C: C es positiva, y por eso B la atrae. Solo la repulsión prueba la carga.',
  });

  // Coulomb con dos cambios: la esfera se aleja y, además, su carga crece para que la fuerza quede en el doble. La distancia
  // cuenta al cuadrado; la carga, una sola vez. La fuerza no se ve hasta comprobar.
  const CD = { x0: 50, u: 60, y: 92, qx: 40, qu: 24, qy: 196 };
  const cdF = (v, p) => p.F0 * v.q / (v.d * v.d);
  XG.tacto('electrico-coulomb-doble', {
    guia: [['drag', 'Aleja la esfera por la regla y desliza abajo cuántas veces crece su carga.', ARR]],
    pie: 'Arrastra la esfera y la corredera de su carga.', alto: () => 230, ms: 1400,
    ini: () => ({ d: 1, q: 1 }),
    asas: p => [{ k: 'd', min: 1, max: p.dmax, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [CD.x0 + v.d * CD.u, CD.y], de: x => (x - CD.x0) / CD.u },
      { k: 'q', min: 1, max: p.qmax, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [CD.qx + (v.q - 1) * CD.qu, CD.qy], de: x => (x - CD.qx) / CD.qu + 1 }],
    ok: (v, p) => v.d > 1 && igual(cdF(v, p), p.k * p.F0),
    sol: p => { for (let d = 2; d <= p.dmax; d++) if (p.k * d * d <= p.qmax) return { d, q: p.k * d * d }; return { d: 2, q: 1 }; },
    texto(p) { const S = this.sol(p); return `a ${S.d} cuadros y con la carga multiplicada por ${S.q}`; },
    vivo: v => `$\\text{distancia} \\times ${r1(v.d)},\\quad \\text{carga} \\times ${r1(v.q)}$`,
    dib(v, K, p, f) {
      const x = CD.x0 + v.d * CD.u, r = 10 + v.q * 0.8, F = cdF(v, p), bien = v.d > 1 && igual(F, p.k * p.F0), len = lim(F / (p.k * p.F0) * 26, 4, 38) * f;
      let s = K.t(170, 18, `antes: a 1 cuadro y con carga ×1, la fuerza era ${p.F0}`, 's tm') + K.t(170, 36, `meta: fuerza ${p.k * p.F0}, y más lejos que antes`, 's tg');
      s += K.l(CD.x0, 124, CD.x0 + p.dmax * CD.u, 124, 'lm');
      for (let d = 0; d <= p.dmax; d++) s += K.l(CD.x0 + d * CD.u, 119, CD.x0 + d * CD.u, 129, 'lm') + K.t(CD.x0 + d * CD.u, 144, d, 's tm');
      s += K.t(170, 158, 'distancia, en cuadros', 's tm') + K.c(CD.x0, CD.y, 12, 'fA') + K.t(CD.x0, CD.y + 5, '+', 's tc') + K.c(x, CD.y, r, 'ff') + K.t(x, CD.y - r - 6, `×${r1(v.q)}`, 's ta');
      if (f) s += K.ar(CD.x0 - 12, CD.y, CD.x0 - 12 - len, CD.y, 'la') + K.ar(Math.min(x + r, 326), CD.y, Math.min(x + r + len, 332), CD.y, 'la') + K.f(f, K.t(170, 54, `fuerza: ${r1(F)}`, `s ${bien ? 'to' : 'tf'}`));
      s += K.t(170, 176, `carga de la esfera móvil: ×${r1(v.q)}`, 's ta') + K.l(CD.qx, CD.qy, CD.qx + (p.qmax - 1) * CD.qu, CD.qy, 'lm gr');
      for (let q = 1; q <= p.qmax; q++) s += K.l(CD.qx + (q - 1) * CD.qu, CD.qy - 4, CD.qx + (q - 1) * CD.qu, CD.qy + 4, 'lm') + K.t(CD.qx + (q - 1) * CD.qu, CD.qy + 24, q, 's tm');
      return s;
    },
    aviso: (v, p) => (v.d === 1 ? 'La fuerza puede dar, pero la esfera sigue donde estaba: el enunciado pide dejarla más lejos y compensar con la carga.'
      : igual(v.q, p.k * v.d) ? 'Compensaste la distancia una sola vez. Al alejarla, la fuerza se divide entre la distancia multiplicada por sí misma.'
        : 'Haz un cambio a la vez: mira en cuánto queda la fuerza solo por alejarla (la distancia cuenta dos veces) y luego cuántas veces hay que agrandarla con la carga.'),
    bien: (v, p) => `A ${v.d} cuadros la fuerza cae a ${p.F0} ÷ ${v.d * v.d} = ${r2(p.F0 / (v.d * v.d))}. Para llegar a ${p.k * p.F0} hay que multiplicarla por ${v.q}: la carga, ${v.q} veces mayor.`,
    lee: (v, p) => `$${p.F0} \\times \\tfrac{${v.q}}{${v.d} \\times ${v.d}} = ${r1(cdF(v, p))}$`,
  });

  // Los anillos que flotan: imanes de anillo ensartados en un palo. El de la base está fijo con el norte arriba. Se voltean los
  // otros tres para que cada uno flote sobre el de abajo. Al soltarlos, flotan o se pegan.
  const AN = { ys: [156, 112, 68], base: 200, lx: 250 };
  const anFlota = v => { const s = [0, ent(v.a, 0, 1), ent(v.b, 0, 1), ent(v.c, 0, 1)]; return [1, 2, 3].map(i => s[i] !== s[i - 1]); };   // caras enfrentadas iguales
  const anillo = (K, y, s) => K.r(135, y - 12, 70, 12, s ? 'fa' : 'ff', 3) + K.r(135, y, 70, 12, s ? 'ff' : 'fa', 3) + K.t(170, y - 2, s ? 'S' : 'N', 's') + K.t(170, y + 10, s ? 'N' : 'S', 's');
  XG.ensayo('electrico-anillos-flotan', {
    guia: [['drag', 'Desliza la palanca de cada anillo para voltearlo y toca ▶: se sueltan los tres.', ARR]],
    pie: 'Voltea los anillos con sus palancas y suéltalos.', alto: () => 232, ms: 1500, intentos: 2,
    lanza: () => [60, 60],
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: 1, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [AN.lx + v[k] * 40, AN.ys[i]], de: x => (x - AN.lx) / 40 })),
    logra: v => anFlota(v).every(Boolean),
    resultado: v => { const n = anFlota(v).filter(Boolean).length; return n === 3 ? 'Los tres anillos quedaron flotando, cada uno sobre el de abajo.' : `${n === 0 ? 'No flotó ninguno' : n === 1 ? 'Flotó 1 anillo' : 'Flotaron 2 anillos'}: los demás se pegaron al de abajo.`; },
    sol: () => ({ a: 1, b: 0, c: 1 }), texto: () => 'sur arriba, norte arriba y sur arriba, contando desde abajo',
    aviso: () => 'Un anillo flota solo si su cara de abajo es del mismo polo que la cara de arriba del que tiene debajo. Y al voltearlo, su cara de arriba también cambia.',
    bien: () => 'En cada pareja quedan enfrentados polos iguales: N con N, S con S y N con N. Como cada imán tiene los dos polos, los anillos van alternados.',
    dib(v, K, p, t, mem) {
      const s3 = [ent(v.a, 0, 1), ent(v.b, 0, 1), ent(v.c, 0, 1)], fl = anFlota(v), u = suave(lim(t * 1.4, 0, 1));
      let s = K.r(166, 40, 8, 172, 'fz', 3) + K.r(120, 212, 100, 8, 'fz', 3) + anillo(K, AN.base, 0) + K.t(126, AN.base + 4, 'fijo', 's tm', 'end');
      s += K.t(170, 26, 'N y S: los polos de cada cara', 's tm');
      let y = AN.base;
      s3.forEach((q, i) => {
        y -= fl[i] ? 40 : 24;
        const ya = AN.ys[i] + (y - AN.ys[i]) * (t > 0 ? u : 0);
        s += anillo(K, ya, q);
        if (t >= 1) s += K.t(126, ya + 4, fl[i] ? 'flota' : 'se pegó', `s ${fl[i] ? 'to' : 'tf'}`, 'end');
        if (t <= 0) s += K.l(AN.lx, AN.ys[i], AN.lx + 40, AN.ys[i], 'lm gr') + K.t(AN.lx + 20, AN.ys[i] - 16, `${q ? 'S' : 'N'} arriba`, 's ta');
      });
      mem.rastros.forEach((q, j) => { const f2 = anFlota(q.v).filter(Boolean).length; s += K.t(12, 190 + j * 14, `${['a', 'b', 'c'].map(k => (ent(q.v[k], 0, 1) ? 'S' : 'N')).join(' ')}: ${f2} flotan`, 's tm', 'start'); });
      return s;
    },
  });

  // El electroimán de la feria: núcleo, vueltas y pilas para levantar un número exacto de clips. Sin hierro adentro casi no
  // atrae; vueltas y pilas multiplican. Al cerrar el interruptor, los clips suben.
  const GR = { vx: 30, vu: 24, px: 200, pu: 40, y: 178, nx: 60, ny: 218 };
  const grClips = (v, p) => (ent(v.c, 0, 1) ? Math.round(v.b * v.n / p.por) : 0);
  XG.ensayo('electrico-grua-clips', {
    guia: [['drag', 'Desliza núcleo, vueltas y pilas, y toca ▶: se cierra el interruptor y suben los clips.', ARR]],
    pie: 'Escoge núcleo, vueltas y pilas, y cierra el interruptor.', alto: () => 236, ms: 1600,
    lanza: () => [298, 214],
    ini: () => ({ n: 10, b: 1, c: 0 }),
    asas: p => [{ k: 'n', min: 10, max: p.maxN, paso: 10, cara: XG.asa.h, teclaH: true, en: v => [GR.vx + (v.n / 10 - 1) * GR.vu, GR.y], de: x => ((x - GR.vx) / GR.vu + 1) * 10 },
      { k: 'b', min: 1, max: 3, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [GR.px + (v.b - 1) * GR.pu, GR.y], de: x => (x - GR.px) / GR.pu + 1 },
      { k: 'c', min: 0, max: 1, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [GR.nx + v.c * 60, GR.ny], de: x => (x - GR.nx) / 60 }],
    logra: (v, p) => v.c === 1 && igual(v.b * v.n / p.por, p.meta),
    resultado: (v, p) => { const k = grClips(v, p); return !ent(v.c, 0, 1) ? 'Con el palo de madera no levantó ningún clip: sin hierro adentro, la bobina casi no atrae.'
      : `Levantó ${k} ${k === 1 ? 'clip' : 'clips'}: ${k === p.meta ? 'justo lo pedido.' : k > p.meta ? 'se pasó de fuerza.' : 'le faltó fuerza.'}`; },
    sol: p => ({ n: p.meta * p.por / 2, b: 2, c: 1 }), texto: p => `núcleo de hierro y, por ejemplo, 2 pilas con ${p.meta * p.por / 2} vueltas`,
    aviso: (v, p) => (!ent(v.c, 0, 1) ? 'La bobina sola atrae muy poco: el hierro de adentro es el que se vuelve un imán fuerte mientras pasa la corriente.'
      : `Con 1 pila, cada ${p.por} vueltas levantan 1 clip, y cada pila más multiplica la corriente: las vueltas entre ${p.por}, por las pilas, deben dar lo pedido.`),
    bien: (v, p) => `${v.n} vueltas ÷ ${p.por} × ${v.b} ${v.b === 1 ? 'pila' : 'pilas'} = ${p.meta} clips, con hierro adentro. Al abrir el interruptor se caen todos: es un imán que se apaga.`,
    dib(v, K, p, t, mem) {
      const c = ent(v.c, 0, 1), b = ent(v.b, 1, 3), n = Math.round(v.n), k = Math.min(18, grClips(v, p)), nl = Math.max(2, Math.round(v.n / 5)), u = suave(lim(t * 1.5, 0, 1));
      let s = K.t(326, 20, `meta: ${p.meta} clips`, 's tg', 'end') + K.r(70, 52, 170, 14, c ? 'fz' : 'fg', 4);
      for (let i = 0; i < nl; i++) { const x = 92 + i * 126 / (nl - 1); s += K.l(x, 48, x - 4, 70, 'la'); }
      s += K.pl([[92, 48], [92, 36], [256, 36]], 'lm');
      for (let i = 0; i < b; i++) s += K.r(258 + i * 22, 30, 18, 12, 'fz', 2) + K.r(276 + i * 22, 33, 3, 6, 'fk', 1);
      for (let j = 0; j < 18; j++) {
        const x = 74 + (j % 6) * 12, y0 = 132 + Math.floor(j / 6) * 8, y1 = 70 + Math.floor(j / 6) * 8;
        s += K.r(x, j < k && t > 0 ? y0 + (y1 - y0) * u : y0, 10, 5, 'fa', 2);
      }
      s += K.t(190, 144, 'clips', 's tm', 'start');
      mem.rastros.forEach((q, j) => { s += K.t(12, 20 + j * 13, `${grClips(q.v, p)} clips`, 's tm', 'start'); });
      if (t >= 1) s += K.r(196, 92, 134, 22, c && igual(v.b * v.n / p.por, p.meta) ? 'bien' : 'mal', 4) + K.t(263, 107, `levantó ${k} ${k === 1 ? 'clip' : 'clips'}`, 's');
      s += K.t(90, 164, `${n} vueltas`, 's ta') + K.l(GR.vx, GR.y, GR.vx + (p.maxN / 10 - 1) * GR.vu, GR.y, 'lm gr');
      for (let q = 0; q < p.maxN / 10; q++) s += K.l(GR.vx + q * GR.vu, GR.y - 4, GR.vx + q * GR.vu, GR.y + 4, 'lm');
      s += K.t(240, 164, `${b} ${b === 1 ? 'pila' : 'pilas'}`, 's ta') + K.l(GR.px, GR.y, GR.px + 2 * GR.pu, GR.y, 'lm gr');
      for (let q = 0; q < 3; q++) s += K.l(GR.px + q * GR.pu, GR.y - 4, GR.px + q * GR.pu, GR.y + 4, 'lm');
      s += K.t(90, 204, `núcleo: ${c ? 'puntilla de hierro' : 'palo de madera'}`, 's ta') + K.l(GR.nx, GR.ny, GR.nx + 60, GR.ny, 'lm gr') + K.l(GR.nx, GR.ny - 4, GR.nx, GR.ny + 4, 'lm') + K.l(GR.nx + 60, GR.ny - 4, GR.nx + 60, GR.ny + 4, 'lm');
      return s;
    },
  });

  // Inducción: tres montajes con imán y bobina frente al de referencia. Se predice el brillo de cada bombillo. El imán quieto
  // no induce nada, por fuerte que sea; rapidez y fuerza del imán multiplican.
  const IN = { ys: [86, 138, 190], sx: 244, su: 20 };
  const inReal = (p, i) => p.casos[i].f * p.casos[i].r;
  const montaje = (K, y, fu, r, T, b) => {
    const mx = 84 + Math.sin(T * 2.2 * r) * 12, h = fu > 1 ? 14 : 8;
    let s = (b > 0 ? K.c(10, y, 4 + b * 1.3, 'fG') : K.c(10, y, 5, 'fz')) + K.r(22, y - 12, 46, 24, 'fn', 4);
    for (let x = 28; x <= 62; x += 7) s += K.l(x, y - 12, x, y + 12, 'la');
    return s + K.r(mx - 16, y - h / 2, 32, h, fu > 1 ? 'fF' : 'ff', 2);
  };
  XG.tacto('electrico-induce-brillo', {
    guia: [['drag', 'Desliza cada corredera hasta el brillo que tendrá el bombillo de ese montaje.', ARR]],
    pie: 'Desliza las tres correderas de brillo.', alto: () => 236, vive: true, ms: 1300,
    ini: () => ({ a: 1, b: 1, c: 1 }),
    asas: p => ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [IN.sx + v[k] * IN.su, IN.ys[i]], de: x => (x - IN.sx) / IN.su })),
    ok: (v, p) => ['a', 'b', 'c'].every((k, i) => v[k] === inReal(p, i)),
    sol: p => ({ a: inReal(p, 0), b: inReal(p, 1), c: inReal(p, 2) }), texto: p => `brillos ${inReal(p, 0)}, ${inReal(p, 1)} y ${inReal(p, 2)}`,
    dib(v, K, p, f, mem) {
      const T = mem.reloj || 0;
      let s = montaje(K, 34, 1, 1, T, 1) + K.t(114, 30, 'referencia:', 's tm', 'start') + K.t(114, 44, 'entra y sale a paso lento', 's tm', 'start') + K.t(326, 22, 'brillo 1', 's tg', 'end');
      ['a', 'b', 'c'].forEach((k, i) => {
        const y = IN.ys[i], cs = p.casos[i], real = inReal(p, i);
        s += montaje(K, y, cs.f, cs.r, T, f ? real * f : 0) + K.t(114, y - 3, cs.t[0], 's', 'start') + K.t(114, y + 11, cs.t[1], 's', 'start');
        s += K.l(IN.sx, y, IN.sx + p.max * IN.su, y, 'lm gr') + K.t(IN.sx + p.max * IN.su / 2, y - 18, `brillo ${r1(v[k])}`, 's ta');
        for (let q = 0; q <= p.max; q++) s += K.l(IN.sx + q * IN.su, y - 4, IN.sx + q * IN.su, y + 4, 'lm');
        if (f) s += K.f(f, K.c(IN.sx + real * IN.su, y + 12, 4, v[k] === real ? 'fo' : 'fF'));
      });
      return s;
    },
    aviso: (v, p) => { const i = ['a', 'b', 'c'].findIndex((k, j) => v[k] !== inReal(p, j)), cs = p.casos[Math.max(0, i)]; return cs.r === 0 ? 'Un imán quieto no cambia nada dentro de la bobina, por fuerte que sea: sin cambio no aparece corriente y el bombillo no prende.'
      : cs.f > 1 && cs.r > 1 ? 'Ahí cambian dos cosas a la vez, y cada una multiplica por su cuenta: aplica primero un doble y, sobre ese resultado, el otro.'
        : 'Cuanto más rápido cambia el campo dentro de la bobina, más corriente aparece, en la misma proporción.'; },
    bien: () => 'Quieto: nada cambia en la bobina y no hay corriente, aunque el imán sea fuerte. Doble de rápido: doble brillo. Doble y doble: cuatro veces.',
  });

  // Las tres brújulas (va al gimnasio): frente al polo norte, frente al polo sur y debajo del centro de un imán de barra. Se gira
  // la punta de cada aguja. Al comprobar se dibujan las líneas del campo: salen del norte y entran por el sur.
  const BR = { c: [[290, 110], [50, 110], [170, 186]], r: 22, sol: [0, 0, 4] };
  XG.tacto('electrico-brujulas-iman', {
    guia: [['turn', 'Gira la punta de cada aguja hacia donde la deja el campo del imán en ese lugar.', {}]],
    pie: 'Gira la punta de las tres agujas.', alto: () => 232, ms: 1500,
    ini: () => ({ a: 2, b: 2, c: 2 }),
    asas: () => ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: 7, paso: 1, en: v => { const g = v[k] * Math.PI / 4; return [BR.c[i][0] + BR.r * Math.cos(g), BR.c[i][1] - BR.r * Math.sin(g)]; },
      de: (x, y) => { const g = Math.atan2(BR.c[i][1] - y, x - BR.c[i][0]) * 4 / Math.PI; return ((Math.round(g) % 8) + 8) % 8; } })),
    ok: v => v.a === 0 && v.b === 0 && v.c === 4,
    sol: () => ({ a: 0, b: 0, c: 4 }), texto: () => 'las dos de los polos apuntan a la derecha; la de abajo, a la izquierda',
    dib(v, K, p, f) {
      let s = K.t(170, 18, 'la punta de cada aguja es su polo norte', 's tm') + K.r(120, 96, 50, 28, 'fa', 3) + K.r(170, 96, 50, 28, 'ff', 3) + K.t(145, 115, 'S', 's') + K.t(195, 115, 'N', 's');
      if (f) {
        [-1, 1].forEach(q => { const pts = []; for (let g = 0; g <= 180; g += 12) pts.push([170 + 78 * Math.cos(g * Math.PI / 180), 110 + q * (14 + 50 * Math.sin(g * Math.PI / 180))]); s += K.f(f, K.pl(pts, 'lo d') + K.ar(176, 110 + q * 64, 162, 110 + q * 64, 'lo')); });
        s += K.f(f, K.ar(224, 110, 262, 110, 'lo') + K.ar(84, 110, 116, 110, 'lo'));
      }
      ['a', 'b', 'c'].forEach((k, i) => {
        const [cx, cy] = BR.c[i], g = v[k] * Math.PI / 4, dx = Math.cos(g), dy = -Math.sin(g);
        s += K.c(cx, cy, BR.r + 6, f ? (igual(v[k], BR.sol[i]) ? 'fo' : 'ff') : 'fc') + K.l(cx - dx * 16, cy - dy * 16, cx, cy, 'lm gr') + K.l(cx, cy, cx + dx * (BR.r - 2), cy + dy * (BR.r - 2), 'lf gr') + K.c(cx, cy, 3, 'fk');
      });
      return s + K.t(286, 70, 'frente al norte', 's tm') + K.t(50, 70, 'frente al sur', 's tm') + K.t(170, 228, 'debajo del centro', 's tm');
    },
    aviso: v => (v.a !== 0 ? 'Frente al polo norte del imán, el polo norte de la aguja es repelido: la punta no puede mirar hacia el imán.'
      : v.b !== 0 ? 'Frente al polo sur, la punta de la aguja (su polo norte) es atraída: mira hacia el imán, no hacia afuera.'
        : 'Por fuera del imán las líneas del campo van del polo norte al polo sur, también por debajo: la punta de la aguja sigue ese sentido.'),
    bien: () => 'El campo sale del polo norte y entra por el sur: frente al norte la punta se aleja del imán, frente al sur mira hacia él y por debajo va del norte al sur.',
  });

  // En movimiento (va al gimnasio): se arrastra la esfera móvil por la regla y, al soltarla, el medidor marca la fuerza con que
  // la repele la esfera fija. La distancia cuenta al cuadrado.
  const SQ = { x0: 30, u: 20, y: 120 };
  const sqF = (t, x) => t.F0 * (t.k || 1) * (t.d0 / x) * (t.d0 / x);
  XG.suelta('electrico-suelta-carga', {
    guia: [['drag', 'Arrastra la esfera por la regla y suéltala: el medidor marca la fuerza a esa distancia.', ARR]],
    alto: 214, ms: 1400, pie: 'Arrastra la esfera y suéltala.',
    asa: t => ({ min: 1, max: 14, paso: 1, ini: t.d0, cara: XG.asa.h, en: x => [SQ.x0 + x * SQ.u, SQ.y], de: px => (px - SQ.x0) / SQ.u }),
    meta: t => t.d,
    dib(t, x, K, p, f) {
      const F = sqF(t, x), px = SQ.x0 + x * SQ.u, r = (t.k || 1) > 1 ? 13 : 10, len = lim(Math.sqrt(F) * 3, 4, 60) * f;
      let s = K.r(96, 10, 236, 46, 'fc', 6) + K.t(104, 28, `a ${t.d0} cm se repelen con fuerza ${t.F0}`, 's', 'start') + K.t(104, 46, `meta: fuerza ${t.F}${(t.k || 1) > 1 ? ` · carga móvil ×${t.k}` : ''}`, 's tg', 'start');
      s += K.l(SQ.x0, SQ.y + 12, SQ.x0, 160, 'lm') + K.c(SQ.x0, SQ.y, 12, 'fA') + K.t(SQ.x0, SQ.y + 5, '+', 's tc') + K.l(SQ.x0, 160, SQ.x0 + 14 * SQ.u, 160, 'lm');
      for (let d = 0; d <= 14; d++) s += K.l(SQ.x0 + d * SQ.u, 156, SQ.x0 + d * SQ.u, 164, 'lm') + (d % 2 ? '' : K.t(SQ.x0 + d * SQ.u, 178, d, 's tm'));
      s += K.t(332, 194, 'cm', 's tm', 'end') + K.c(px, SQ.y, r, 'ff') + K.t(px, SQ.y + 5, '+', 's');
      if (f > 0) s += K.ar(Math.min(px + r, 322), SQ.y, Math.min(px + r + len, 332), SQ.y, 'la');
      if (f >= 1) s += K.r(100, 186, 140, 22, x === t.d ? 'bien' : 'mal', 4) + K.t(170, 201, `fuerza: ${r1(F)}`, 's');
      return s;
    },
    falla: (t, x) => `A ${x} cm la fuerza queda en ${r1(sqF(t, x))}: ${sqF(t, x) > t.F ? 'todavía es mayor' : 'quedó menor'} que la pedida. La distancia cuenta multiplicada por sí misma.`,
    cuenta: t => t.cuenta,
  });

  return {};
})();
