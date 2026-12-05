// Preicfes · Ciencias · juegos del mundo «icf-cn-ondas» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNOND = (() => {
  const r2 = x => Math.round(x * 100) / 100;
  const igual = (a, b) => Math.abs(a - b) < 1e-6;
  const TAU = Math.PI * 2, RAD = Math.PI / 180;
  // Una curva y = fy(x) entre x0 y x1, punto a punto.
  const curva = (K, x0, x1, fy, cls) => {
    const pts = [];
    for (let x = x0; x < x1; x += 3) pts.push([x, fy(x)]);
    pts.push([x1, fy(x1)]);
    return pts.length > 1 ? K.pl(pts, cls) : '';
  };
  // Un riel horizontal con su rótulo y el valor que armó el estudiante.
  const riel = (K, y, a, b, rot, val) => K.l(a, y, b, y, 'lm gr') + K.t(a, y - 12, rot, 's tm', 'start') + K.t(b, y - 12, val, 's ta', 'end');
  const enRiel = (a, b, mn, mx, x) => a + (x - mn) / (mx - mn) * (b - a);
  const deRiel = (a, b, mn, mx, px) => mn + (px - a) / (b - a) * (mx - mn);

  // ══ icf-cn-ondas-1 · Frecuencia y longitud ══

  // La foto de la cuerda: dos reglas. La de arriba sale de un valle y debe abarcar una longitud de onda (hasta el valle
  // siguiente, no hasta la cresta); la vertical sale de una cresta y debe marcar la amplitud (hasta el centro, no hasta el valle).
  const MC = { x0: 20, u: 25, yc: 124, q: 20, yr: 40 };
  const mcX = m => MC.x0 + m * MC.u;
  const mcCresta = p => p.v0 + p.lam * 1.5;
  XG.tacto('ondas-mide-cuerda', {
    guia: [['drag', 'Estira la regla de arriba y baja la regla vertical hasta marcar lo que pide cada una.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el extremo de cada regla.', alto: () => 218,
    ini: p => ({ e: p.v0 + 0.5, b: 0.5 }),
    asas: p => [
      { k: 'e', min: p.v0 + 0.5, max: 12, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [mcX(v.e), MC.yr], de: x => (x - MC.x0) / MC.u },
      { k: 'b', min: 0.5, max: 2 * p.amp + 0.5, paso: 0.5, inv: true, cara: XG.asa.v, en: v => [mcX(mcCresta(p)), MC.yc - p.amp * MC.q + v.b * MC.q], de: (x, y) => (y - MC.yc + p.amp * MC.q) / MC.q },
    ],
    ok: (v, p) => v.e === p.v0 + p.lam && v.b === p.amp,
    sol: p => ({ e: p.v0 + p.lam, b: p.amp }),
    texto: p => `longitud de onda ${p.lam} m y amplitud ${p.amp} m`,
    dib(v, K, p, f) {
      const yA = MC.yc - p.amp * MC.q, xc = mcX(mcCresta(p));
      let s = '';
      for (let m = 0; m <= 12; m++) s += K.l(mcX(m), 58, mcX(m), 190, 'lr') + (m % 2 ? '' : K.t(mcX(m), 206, m, 's tm'));
      for (let q = -3; q <= 3; q++) s += K.l(mcX(0), MC.yc + q * MC.q, mcX(12), MC.yc + q * MC.q, q ? 'lr' : 'lm d');
      s += K.t(mcX(12) + 4, 206, 'm', 's tm', 'start');
      s += curva(K, mcX(0), mcX(12), x => MC.yc + p.amp * MC.q * Math.cos(TAU * ((x - MC.x0) / MC.u - p.v0) / p.lam), 'la gr');
      // La regla de arriba: del valle fijo al extremo que se arrastra.
      s += K.l(mcX(p.v0), MC.yr, mcX(p.v0), MC.yc + p.amp * MC.q, 'lg d') + K.l(mcX(v.e), MC.yr, mcX(v.e), MC.yc, 'lg d')
        + K.l(mcX(p.v0), MC.yr, mcX(v.e), MC.yr, 'lg gr') + K.t(mcX(p.v0), MC.yr - 22, 'una longitud de onda', 's tg', 'start');
      // La regla vertical: de la cresta fija hacia abajo.
      s += K.l(xc, yA, xc, yA + v.b * MC.q, 'lf gr') + K.l(xc - 7, yA, xc + 7, yA, 'lf') + K.t(xc + 12, yA - 6, f > 0.5 ? `amplitud: ${p.amp} m` : 'amplitud', 's tf', 'start');
      return s + K.f(f, K.t(mcX(p.v0 + p.lam / 2), MC.yr + 16, `de valle a valle: ${p.lam} m`, 's tg'));
    },
    aviso: (v, p) => (v.e !== p.v0 + p.lam
      ? (igual(v.e - p.v0, p.lam / 2) ? 'De un valle a la cresta que sigue hay solo media onda: la longitud va hasta el punto donde la forma se repite.'
        : 'La longitud de onda va de un punto al siguiente que está igual: aquí, del valle al valle que sigue.')
      : (v.b === 2 * p.amp ? 'De la cresta al valle hay dos veces la amplitud: la amplitud se mide desde el centro.' : 'La amplitud es lo que se aparta la cuerda del centro: de la línea de equilibrio a la cresta.')),
    bien: (v, p) => `Del valle al valle siguiente hay ${p.lam} m: esa es la longitud de onda. Del centro a la cresta hay ${p.amp} m: la amplitud.`,
    lee: (v, p) => `$\\lambda = ${p.lam}\\text{ m}$`,
  });

  // La lámpara que destella: el registro de un corcho muestra n vibraciones en t segundos. Se ajusta cada cuánto destella la
  // lámpara para que alumbre una vez por vibración, con el corcho arriba: el periodo sale de contar y repartir el tiempo.
  const DC = { x0: 34, w: 276, yc: 104, a: 26, yr: 196, ra: 40, rb: 250 };
  const dcT = p => p.t / p.n;
  const dcArriba = (p, s) => igual(s / dcT(p), Math.round(s / dcT(p)));
  const dcCuenta = (v, p) => { let tot = 0, bien = 0; for (let k = 0; k * v.T <= p.t + 1e-9; k++) { tot++; if (dcArriba(p, k * v.T)) bien++; } return [tot, bien]; };
  XG.ensayo('ondas-destello-corcho', {
    guia: [['drag', 'Ajusta cada cuánto destella la lámpara y toca ▶: los destellos caen sobre el registro.', { tile: '●', slot: 'ahí' }]],
    pie: 'Ajusta el tiempo entre destellos y lanza.', alto: () => 222, ms: 2600, vive: true,
    lanza: () => [306, 196],
    ini: p => ({ T: p.max }),
    asas: p => [{ k: 'T', min: p.paso, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [enRiel(DC.ra, DC.rb, p.paso, p.max, v.T), DC.yr], de: x => deRiel(DC.ra, DC.rb, p.paso, p.max, x) }],
    logra: (v, p) => igual(v.T, dcT(p)),
    resultado(v, p) {
      const [tot, bien] = dcCuenta(v, p);
      return bien < tot ? `De ${tot} destellos, solo ${bien} alumbraron el corcho arriba.` : tot < p.n + 1 ? `Los ${tot} destellos lo alumbraron arriba, pero se saltó vibraciones.` : 'Un destello por cada vibración, siempre con el corcho arriba.';
    },
    sol: p => ({ T: dcT(p) }), texto: p => `un destello cada ${dcT(p)} s`,
    aviso: (v, p) => 'Cuenta las vibraciones completas del registro y reparte entre ellas los segundos: eso es lo que tarda una, su periodo.',
    bien: (v, p) => `Son ${p.n} vibraciones en ${p.t} s: ${r2(p.n / p.t)} cada segundo, así que cada una tarda ${dcT(p)} s. Ese es el periodo.`,
    lee: (v, p) => `$T = ${p.t} \\div ${p.n} = ${dcT(p)}\\text{ s}$`,
    dib(v, K, p, t, mem) {
      const X = s => DC.x0 + s / p.t * DC.w, alt = s => Math.cos(TAU * s / dcT(p)), ya = t > 0 ? p.t * t : 0;
      const bob = t > 0 ? alt(ya) : Math.cos((mem.reloj || 0) * 3);
      // El estanque con el corcho y la lámpara.
      let s = K.r(34, 34, 110, 26, 'ag', 4) + K.c(89, 34 - bob * 7, 7, 'fg') + K.r(196, 12, 34, 16, 'fz', 4) + K.t(213, 46, 'lámpara', 's tm');
      // El registro: altura del corcho contra el tiempo.
      s += K.r(DC.x0 - 6, DC.yc - 38, DC.w + 12, 92, 'fc', 6) + K.l(DC.x0, DC.yc, DC.x0 + DC.w, DC.yc, 'lm d');
      for (let q = 0; q <= p.t; q++) s += K.l(X(q), DC.yc + 34, X(q), DC.yc + 40, 'lm') + K.t(X(q), DC.yc + 52, q, 's tm');
      s += K.t(DC.x0 + DC.w, DC.yc - 44, 'segundos', 's tm', 'end') + curva(K, X(0), X(p.t), x => DC.yc - DC.a * alt((x - DC.x0) / DC.w * p.t), 'la gr');
      mem.rastros.forEach((r, j) => { for (let k = 0; k * r.v.T <= p.t + 1e-9; k++) s += K.c(X(k * r.v.T), DC.yc + 28 - j * 5, 2, 'fM rastro'); });
      if (t > 0) {
        let dest = false;
        for (let k = 0; k * v.T <= ya + 1e-9; k++) {
          const q = k * v.T, arr = dcArriba(p, q);
          s += K.l(X(q), DC.yc - 34, X(q), DC.yc + 30, arr ? 'lo' : 'lf') + K.c(X(q), DC.yc - DC.a * alt(q), 4, arr ? 'fo' : 'fF');
          if (ya - q < p.t * 0.04) dest = true;
        }
        s += K.l(X(ya), DC.yc - 36, X(ya), DC.yc + 32, 'lm');
        if (dest) s += K.c(213, 20, 15, 'fG') + K.l(205, 28, 110, 30, 'lg d');
      }
      return s + riel(K, DC.yr, DC.ra, DC.rb, 'un destello cada', `${r2(v.T)} s`);
    },
  });

  // La cresta que llega a la orilla: la regla deja leer la longitud de onda y el enunciado dice cuántas veces sube la boya.
  // Con eso sale la rapidez y, con la distancia, el tiempo: se programa la alarma y se lanza. La boya no viaja.
  const CO = { x0: 22, ys: 96, yr: 206, ra: 40, rb: 250 };
  const coV = p => p.lam * p.f, coT = p => p.d / coV(p);
  const coX = (p, m) => CO.x0 + m * 262 / p.d;
  XG.ensayo('ondas-cresta-orilla', {
    guia: [['drag', 'Programa la alarma con la palanca y toca ▶: las olas avanzan hasta que suene.', { tile: '●', slot: 'ahí' }]],
    pie: 'Programa la alarma y lanza las olas.', alto: () => 230, ms: 2800, vive: true,
    lanza: () => [306, 206],
    ini: p => ({ s: p.paso }),
    asas: p => [{ k: 's', min: p.paso, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [enRiel(CO.ra, CO.rb, p.paso, p.max, v.s), CO.yr], de: x => deRiel(CO.ra, CO.rb, p.paso, p.max, x) }],
    logra: (v, p) => igual(v.s, coT(p)),
    resultado: (v, p) => (v.s < coT(p) ? `Sonó la alarma y la cresta apenas iba por los ${r2(coV(p) * v.s)} m.` : igual(v.s, coT(p)) ? 'La alarma sonó justo cuando la cresta tocó la orilla.' : `La cresta había llegado ${r2(v.s - coT(p))} s antes de que sonara la alarma.`),
    sol: p => ({ s: coT(p) }), texto: p => `la alarma a los ${coT(p)} s`,
    aviso: (v, p) => 'Primero la rapidez: lo que mide cada onda por las que pasan en un segundo. Después reparte la distancia entre esa rapidez.',
    bien: (v, p) => `Cada onda mide ${p.lam} m y pasan ${p.f} por segundo: va a ${coV(p)} m/s. Los ${p.d} m los recorre en ${coT(p)} s.`,
    lee: (v, p) => `$v = ${p.lam} \\cdot ${p.f} = ${coV(p)}\\text{ m/s}$`,
    dib(v, K, p, t, mem) {
      const ya = t > 0 ? v.s * t : 0, av = coV(p) * ya, xo = coX(p, p.d), cresta = Math.min(av, p.d);
      const ola = m => CO.ys - 9 * Math.cos(TAU * (m - av) / p.lam);
      // El mar, la playa y la regla.
      let s = `<path class="xf ag" d="M${CO.x0} ${CO.ys + 60} ${Array.from({ length: 89 }, (_, i) => { const m = i / 88 * p.d; return `L${K.n(coX(p, m))} ${K.n(ola(m))}`; }).join(' ')} L${K.n(xo)} ${CO.ys + 60} Z"/>`
        + K.p([[xo, CO.ys - 10], [334, CO.ys - 22], [334, CO.ys + 60], [xo - 30, CO.ys + 60]], 'fg') + K.t(312, CO.ys - 28, 'orilla', 's tm');
      for (let m = 0; m <= p.d; m += 2) s += K.l(coX(p, m), CO.ys + 60, coX(p, m), CO.ys + (m % 4 ? 65 : 68), 'lm') + (m % 4 ? '' : K.t(coX(p, m), CO.ys + 81, m, 's tm'));
      s += K.t(coX(p, p.d) + 10, CO.ys + 81, 'm', 's tm', 'start');
      mem.rastros.forEach(r => { s += K.c(coX(p, Math.min(coV(p) * r.v.s, p.d)), CO.ys - 22, 3, 'fM rastro'); });
      // La boya sube y baja en su sitio; la cresta marcada es la que viaja.
      const by = t > 0 ? ola(0) : CO.ys - 9 * Math.cos((mem.reloj || 0) * 2.2);
      s += K.l(coX(p, 0), by, coX(p, 0), by - 20, 'lf') + K.c(coX(p, 0), by, 6, 'fF') + K.t(coX(p, 0) + 10, 52, 'boya', 's tm', 'start');
      s += K.p([[coX(p, cresta) - 6, CO.ys - 24], [coX(p, cresta) + 6, CO.ys - 24], [coX(p, cresta), CO.ys - 13]], 'fG');
      // El reloj de la alarma.
      s += K.r(230, 12, 96, 26, t >= 1 ? (igual(v.s, coT(p)) ? 'bien' : 'mal') : 'fc', 6) + K.t(278, 30, t > 0 ? `${ya.toFixed(1)} s` : 'alarma lista', 's');
      return s + riel(K, CO.yr, CO.ra, CO.rb, 'la alarma suena a los', `${r2(v.s)} s`);
    },
  });

  // La pantalla del micrófono: el eje horizontal es el tiempo. Se arma el sonido de otro pito arrastrando su primera cresta:
  // más agudo (más vibraciones en el mismo tiempo: la onda se aprieta) y más suave (menos altura). Dos mandos que no dependen.
  const PP = { x0: 36, u: 28, yc: 104, q: 22 };
  const ppX = d => PP.x0 + d * PP.u;
  XG.tacto('ondas-pito-pantalla', {
    guia: [['drag', 'Arrastra la cresta marcada: hacia los lados cambia el tono; hacia arriba o abajo, el volumen.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la cresta de tu onda.', alto: () => 212, vive: true,
    ini: p => ({ T: p.T0, A: p.A0 }),
    asas: p => [{ k: ['T', 'A'], min: [1, 0.5], max: [8, 3], paso: 0.5, cara: XG.asa.xy, en: v => [ppX(v.T), PP.yc - v.A * PP.q], de: (x, y) => [(x - PP.x0) / PP.u, (PP.yc - y) / PP.q] }],
    ok: (v, p) => igual(v.T, p.T0 / p.kf) && igual(v.A, p.A0 * p.ka),
    sol: p => ({ T: p.T0 / p.kf, A: p.A0 * p.ka }),
    texto: p => `cada vibración en ${p.T0 / p.kf} divisiones y ${p.A0 * p.ka} de alto`,
    dib(v, K, p, f, mem) {
      const pul = ((mem.reloj || 0) * 0.8) % 1;
      let s = K.r(PP.x0 - 8, 26, 10 * PP.u + 16, 156, 'fc', 8);
      for (let d = 0; d <= 10; d++) s += K.l(ppX(d), 34, ppX(d), 174, 'lr');
      for (let q = -3; q <= 3; q++) s += K.l(ppX(0), PP.yc + q * PP.q, ppX(10), PP.yc + q * PP.q, q ? 'lr' : 'lm d');
      s += K.t(ppX(10), 198, 'tiempo →', 's tm', 'end') + K.t(ppX(0), 198, 'gris: el primer pito', 's tm', 'start');
      s += curva(K, ppX(0), ppX(10), x => PP.yc - p.A0 * PP.q * Math.cos(TAU * (x - PP.x0) / PP.u / p.T0), 'lm')
        + curva(K, ppX(0), ppX(10), x => PP.yc - v.A * PP.q * Math.cos(TAU * (x - PP.x0) / PP.u / v.T), 'la gr');
      // El pito que suena (vive).
      s += K.r(8, 6, 22, 12, 'fz', 3) + [0, 1].map(i => K.arc(30, 12, 6 + ((pul + i / 2) % 1) * 12, -40, 40, 'lg')).join('');
      return s + K.f(f, K.cota(ppX(0), 22, ppX(p.T0 / p.kf), 22, '', 'tg') + K.t(ppX(p.T0 / p.kf) + 8, 20, 'una vibración del pito agudo', 's tg', 'start'));
    },
    aviso: (v, p) => (!igual(v.T, p.T0 / p.kf)
      ? (v.T > p.T0 ? 'Estiraste la onda: cada vibración tarda más, hay menos por segundo y eso suena más grave.' : v.T === p.T0 ? 'El tono quedó igual: para que sea más agudo deben caber más vibraciones en el mismo tiempo.' : 'Más agudo sí, pero no el doble: deben caber dos vibraciones tuyas donde el primer pito hace una.')
      : (v.A > p.A0 ? 'Subiste las crestas: eso es más amplitud, un sonido más fuerte, no más suave.' : 'El tono ya está. Falta el volumen: es la altura de las crestas, y debe ser la mitad de la del primer pito.')),
    bien: (v, p) => `Caben ${p.kf} vibraciones donde antes cabía una: el doble de frecuencia, más agudo. Y crestas a la mitad de altura: más suave.`,
    lee: (v, p) => `$f_2 = ${p.kf}\\,f_1$`,
  });

  // Dos cuerdas amarradas: la onda pasa de la gruesa (lenta) a la delgada (rápida). La frecuencia no cambia, así que la
  // longitud de onda crece en la misma proporción que la rapidez. Se estira la regla de la delgada hasta su longitud de onda.
  const DQ = { x0: 16, u: 17, yc: 96, a: 20, j: 6 };
  const dqX = m => DQ.x0 + m * DQ.u;
  const dqL = p => p.lam1 * p.v2 / p.v1;
  XG.tacto('ondas-dos-cuerdas', {
    guia: [['drag', 'Estira la regla de la cuerda delgada hasta que mida una longitud de onda de ese lado.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el extremo de la regla de la cuerda delgada.', alto: () => 208, vive: true,
    ini: () => ({ L: 1 }),
    asas: () => [{ k: 'L', min: 1, max: 11, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [dqX(DQ.j + v.L), 150], de: x => (x - DQ.x0) / DQ.u - DQ.j }],
    ok: (v, p) => igual(v.L, dqL(p)),
    sol: p => ({ L: dqL(p) }), texto: p => `${dqL(p)} m de longitud de onda en la delgada`,
    dib(v, K, p, f, mem) {
      const fr = p.v1 / p.lam1, tau = (mem.reloj || 0) * 0.35;
      let s = '';
      for (let m = 0; m <= 18; m++) s += K.l(dqX(m), 168, dqX(m), m % 2 ? 172 : 175, 'lm') + (m % 2 ? '' : K.t(dqX(m), 189, m, 's tm'));
      s += K.t(dqX(18) + 2, 204, 'metros', 's tm', 'end') + K.l(dqX(DQ.j), 40, dqX(DQ.j), 164, 'lm d')
        + K.t(dqX(3), 30, `gruesa: ${p.v1} m/s`, 's tm') + K.t(dqX(12), 30, `delgada: ${p.v2} m/s`, 's tm');
      s += curva(K, dqX(0), dqX(DQ.j), x => DQ.yc - DQ.a * Math.cos(TAU * (((x - DQ.x0) / DQ.u - DQ.j) / p.lam1 - fr * tau)), 'la gr')
        + curva(K, dqX(DQ.j), dqX(18), x => DQ.yc - DQ.a * Math.cos(TAU * (((x - DQ.x0) / DQ.u - DQ.j) / v.L - fr * tau)), 'la')
        + K.c(dqX(DQ.j), DQ.yc - DQ.a * Math.cos(TAU * fr * tau), 4, 'fk');
      s += K.l(dqX(DQ.j), 150, dqX(DQ.j + v.L), 150, 'lg gr') + K.l(dqX(DQ.j), 143, dqX(DQ.j), 157, 'lg') + K.t(dqX(DQ.j) - 6, 154, 'una onda', 's tg', 'end');
      return s + K.f(f, K.t(dqX(3), 52, `${r2(fr)} por segundo`, 's tg') + K.t(dqX(12), 52, `${r2(p.v2 / v.L)} por segundo`, igual(v.L, dqL(p)) ? 's to' : 's tf'));
    },
    aviso: (v, p) => (v.L <= p.lam1 ? 'Con ondas tan cortas en la cuerda rápida pasarían por segundo más de las que entrega la gruesa: la frecuencia no puede cambiar en el nudo.'
      : 'Por el nudo pasan las mismas ondas por segundo a los dos lados. Si la delgada las lleva más rápido, cada una se estira en esa misma proporción.'),
    bien: (v, p) => `La frecuencia se queda en ${r2(p.v1 / p.lam1)} por segundo. La delgada va ${r2(p.v2 / p.v1)} veces más rápido: cada onda mide ${p.lam1} × ${r2(p.v2 / p.v1)} = ${dqL(p)} m.`,
    lee: (v, p) => `$\\lambda_2 = ${p.v2} \\div ${r2(p.v1 / p.lam1)} = ${dqL(p)}\\text{ m}$`,
  });

  // El trueno: se pone la nube donde cayó el rayo; al lanzar se ve el relámpago y el trueno viaja hasta la finca con el reloj
  // corriendo. Se logra cuando tarda justo lo que se contó. Aquí no hay ida y vuelta.
  const TN = { x0: 34, w: 276 };
  const tnX = (p, m) => TN.x0 + m / p.max * TN.w;
  XG.ensayo('ondas-trueno-nube', {
    guia: [['drag', 'Lleva la nube hasta donde cayó el rayo y toca ▶: el trueno viaja hasta la finca.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve la nube y lanza el rayo.', alto: () => 216, ms: 2600,
    lanza: () => [306, 192],
    ini: p => ({ d: p.paso }),
    asas: p => [{ k: 'd', min: p.paso, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [tnX(p, v.d), 44], de: x => (x - TN.x0) / TN.w * p.max }],
    logra: (v, p) => igual(v.d, p.v * p.t),
    resultado: (v, p) => `Desde ahí el trueno tardó ${r2(v.d / p.v)} s en llegar a la finca.`,
    sol: p => ({ d: p.v * p.t }), texto: p => `el rayo cayó a ${p.v * p.t} m`,
    aviso: (v, p) => `El relámpago se ve casi al instante. El trueno recorre ${p.v} m en cada segundo de espera, y solo hace el viaje de ida.`,
    bien: (v, p) => `${p.v} m por cada segundo, durante ${p.t} s: $${p.v} \\cdot ${p.t} = ${p.v * p.t}$ m, o ${r2(p.v * p.t / 1000)} km.`,
    lee: (v, p) => `$${p.v} \\cdot ${r2(v.d / p.v)} = ${r2(v.d)}\\text{ m}$`,
    dib(v, K, p, t, mem) {
      const xn = tnX(p, v.d), ya = v.d / p.v * t, fr = tnX(p, v.d * (1 - t));
      let s = K.l(16, 150, 326, 150, 'lm') + K.p([[20, 150], [20, 132], [34, 120], [48, 132], [48, 150]], 'fz') + K.t(34, 112, 'finca', 's tm');
      for (let m = 0; m <= p.max; m += 500) s += K.l(tnX(p, m), 150, tnX(p, m), 156, 'lm') + (m % 1000 ? '' : K.t(tnX(p, m), 170, m, 's tm'));
      s += K.t(TN.x0, 186, 'metros desde la finca', 's tm', 'start');
      mem.rastros.forEach(r => { s += K.l(tnX(p, r.v.d), 142, tnX(p, r.v.d), 150, 'lm rastro') + K.t(tnX(p, r.v.d), 138, `${r2(r.v.d / p.v)} s`, 's tm rastro'); });
      s += K.c(xn - 10, 46, 10, 'fz') + K.c(xn + 2, 40, 13, 'fz') + K.c(xn + 14, 47, 9, 'fz');
      if (t > 0 && t < 0.22) s += K.pl([[xn, 56], [xn - 7, 92], [xn + 5, 96], [xn - 3, 148]], 'lg gr');
      if (t > 0 && t < 1) s += [0, 8, 16].map(q => K.arc(fr + q, 132, 18, 110, 250, 'la')).join('');
      s += K.r(160, 180, 100, 24, t >= 1 ? (igual(v.d, p.v * p.t) ? 'bien' : 'mal') : 'fc', 6) + K.t(210, 197, t > 0 ? `${ya.toFixed(1)} s` : `contaste ${p.t} s`, 's');
      return s;
    },
  });

  // En movimiento (va al gimnasio): la paleta del estanque. Se arrastra la palanca de la frecuencia y, al soltarla, la paleta
  // hace olas: deben quedar con una cresta en cada boya (una longitud de onda justa entre las dos).
  const PB = { x0: 30, u: 280 / 12, ys: 92, b0: 4 };
  const pbX = m => PB.x0 + m * PB.u;
  XG.suelta('ondas-paleta-boyas', {
    guia: [['drag', 'Lleva la palanca a las ondas por segundo que hacen falta y suéltala: la paleta hace las olas.', { tile: '●', slot: 'ahí' }]],
    alto: 212, ms: 2200, pie: 'Mueve la palanca y suéltala.',
    asa: () => ({ min: 0.5, max: 8, paso: 0.5, ini: 0.5, cara: XG.asa.h, en: x => [enRiel(40, 300, 0.5, 8, x), 194], de: px => deRiel(40, 300, 0.5, 8, px) }),
    meta: t => t.v / t.d,
    dib(t, x, K, p, f) {
      const lam = t.v / x, fin = 12 * f, b1 = PB.b0 + t.d;
      const alt = m => (m <= fin ? PB.ys - 9 * Math.cos(TAU * (m - fin) / lam) * Math.min(1, (fin - m) * 2 + 0.2) : PB.ys);
      let s = `<path class="xf ag" d="M${PB.x0} ${PB.ys + 46} ${Array.from({ length: 113 }, (_, i) => `L${K.n(pbX(i * 12 / 112))} ${K.n(alt(i * 12 / 112))}`).join(' ')} L${pbX(12)} ${PB.ys + 46} Z"/>`
        + K.r(PB.x0 - 8, PB.ys - 30 + Math.sin(f * 40) * 4, 6, 50, 'fz', 2);
      [PB.b0, b1].forEach(m => { const y = alt(m); s += K.l(pbX(m), y, pbX(m), y - 18, 'lf') + K.c(pbX(m), y, 5, 'fF'); });
      s += K.cota(pbX(PB.b0), PB.ys + 58, pbX(b1), PB.ys + 58, `${t.d} m`) + K.r(214, 10, 112, 24, 'fc', 6) + K.t(270, 27, `el agua: ${t.v} m/s`, 's');
      if (f >= 1) s += K.r(14, 10, 150, 24, x === t.v / t.d ? 'bien' : 'mal', 6) + K.t(89, 27, `cada onda: ${r2(lam)} m`, 's');
      return s + riel(K, 194, 40, 300, 'ondas por segundo', `${x} Hz`);
    },
    falla: (t, x) => (x > t.v / t.d ? 'Con tantas ondas por segundo quedaron más cortas que la separación de las boyas.' : 'Con tan pocas ondas por segundo quedaron más largas que la separación de las boyas.'),
    cuenta: t => `$${t.v} \\div ${t.d} = ${r2(t.v / t.d)}\\text{ Hz}$`,
  });

  // ══ icf-cn-ondas-2 · Reflexión y refracción ══

  // El láser y el espejo del piso: se elige el punto del espejo al que apunta el láser; al lanzar, el rayo rebota con el mismo
  // ángulo. Como sale con la misma inclinación con que llega, lo que avanza antes y después va como las alturas.
  const LE = { x0: 30, u: 25, ym: 172, q: 20 };
  const leX = u => LE.x0 + u * LE.u, leY = h => LE.ym - h * LE.q;
  const leSol = p => p.xl + (p.xt - p.xl) * p.hl / (p.hl + p.ht);
  const leAlto = (v, p) => (v.x - p.xl < 1e-9 ? 99 : (p.xt - v.x) * p.hl / (v.x - p.xl));
  XG.ensayo('ondas-laser-espejo', {
    guia: [['drag', 'Lleva la mira a un punto del espejo y toca ▶: el láser dispara y rebota.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve la mira por el espejo y dispara.', alto: () => 204, ms: 2000,
    lanza: () => [306, 28],
    ini: p => ({ x: p.xl }),
    asas: p => [{ k: 'x', min: p.xl, max: p.xt, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [leX(v.x), LE.ym], de: x => (x - LE.x0) / LE.u }],
    logra: (v, p) => igual(v.x, leSol(p)),
    resultado: (v, p) => (v.x - p.xl < 1e-9 ? 'El rayo bajó derecho por la normal y rebotó de vuelta al láser.' : igual(v.x, leSol(p)) ? 'El rebote dio en el centro del blanco.' : `El rebote pasó ${leAlto(v, p) > p.ht ? 'por encima' : 'por debajo'} del blanco.`),
    sol: p => ({ x: leSol(p) }), texto: p => `apuntar a ${r2(leSol(p) - p.xl)} cuadros del pie del láser`,
    aviso: (v, p) => 'El rayo sale con el mismo ángulo con que llega, medido desde la normal: baja y sube con la misma inclinación.',
    bien: (v, p) => `Misma inclinación al bajar y al subir: baja ${p.hl} cuadros avanzando ${r2(leSol(p) - p.xl)} y sube ${p.ht} avanzando ${r2(p.xt - leSol(p))}. Los dos ángulos son iguales.`,
    lee: () => '$\\text{ángulo que llega} = \\text{ángulo que sale}$',
    dib(v, K, p, t, mem) {
      const P = [leX(v.x), LE.ym], Lz = [leX(p.xl), leY(p.hl)], h = leAlto(v, p), tope = 7.4;
      const fin = h > tope ? [leX(v.x - p.xl < 1e-9 ? v.x : v.x + tope * (v.x - p.xl) / p.hl), leY(tope)] : [leX(p.xt), leY(h)];
      let s = '';
      for (let u = 0; u <= 11; u++) s += K.l(leX(u), leY(7.4), leX(u), LE.ym, 'lr');
      for (let q = 1; q <= 7; q++) s += K.l(leX(0), leY(q), leX(11), leY(q), 'lr');
      s += K.r(leX(0), LE.ym, 11 * LE.u, 7, 'fz', 2) + K.t(leX(0), LE.ym + 24, 'espejo', 's tm', 'start') + K.l(leX(p.xt), leY(7.4), leX(p.xt), LE.ym, 'lm gr')
        + K.c(leX(p.xt), leY(p.ht), 9, 'fn') + K.c(leX(p.xt), leY(p.ht), 4, 'fF') + K.r(Lz[0] - 14, Lz[1] - 7, 24, 14, 'fz', 3) + K.t(Lz[0] - 2, Lz[1] - 13, 'láser', 's tm');
      mem.rastros.forEach(r => { s += K.c(leX(r.v.x), LE.ym - 3, 3, 'fM rastro'); });
      if (t <= 0) return s + K.l(Lz[0], Lz[1], Lz[0] + (P[0] - Lz[0]) * 0.18, Lz[1] + (P[1] - Lz[1]) * 0.18, 'lf d');
      const a = Math.min(1, t * 2), b = Math.max(0, t * 2 - 1);
      s += K.l(Lz[0], Lz[1], Lz[0] + (P[0] - Lz[0]) * a, Lz[1] + (P[1] - Lz[1]) * a, 'lf gr');
      if (b > 0) s += K.l(P[0], P[1], P[0] + (fin[0] - P[0]) * b, P[1] + (fin[1] - P[1]) * b, 'lf gr') + K.l(P[0], P[1], P[0], P[1] - 70, 'lm d');
      if (t >= 1 && v.x - p.xl > 1e-9) s += K.ang(P, [P[0], P[1] - 50], Lz, 26, '', 'fg') + K.ang(P, [P[0], P[1] - 50], fin, 26, '', 'fg');
      return s;
    },
  });

  // El cañón de los dos ecos: Lía grita entre dos paredes y oye dos ecos. Cada uno hizo ida y vuelta: con cada tiempo sale la
  // distancia a una pared. Se la para donde gritó y se lanza el grito; los relojes marcan cuándo vuelve cada eco.
  const EC = { x0: 30, w: 280, ys: 140 };
  const ecX = (p, m) => EC.x0 + m / p.w * EC.w;
  const ecT = (v, p) => [2 * v.d / p.v, 2 * (p.w - v.d) / p.v];
  XG.ensayo('ondas-eco-canon', {
    guia: [['drag', 'Para a Lía en el sitio desde donde gritó y toca ▶: el grito va a las dos paredes y vuelve.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve a Lía y lanza el grito.', alto: () => 216, ms: 3000,
    lanza: () => [170, 194],
    ini: p => ({ d: p.ini }),
    asas: p => [{ k: 'd', min: p.paso, max: p.w - p.paso, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [ecX(p, v.d), EC.ys], de: x => (x - EC.x0) / EC.w * p.w }],
    logra(v, p) { const [a, b] = ecT(v, p); return (igual(a, p.t1) && igual(b, p.t2)) || (igual(a, p.t2) && igual(b, p.t1)); },
    resultado(v, p) { const [a, b] = ecT(v, p).sort((x, y) => x - y); return igual(a, b) ? `Los dos ecos volvieron juntos, a los ${r2(a)} s.` : `Oyó un eco a los ${r2(a)} s y el otro a los ${r2(b)} s.`; },
    sol: p => ({ d: p.v * p.t1 / 2 }), texto: p => `a ${p.v * p.t1 / 2} m de una pared y ${p.v * p.t2 / 2} m de la otra`,
    aviso: (v, p) => 'Cada eco hizo dos viajes, de ida y de vuelta: la pared queda a la mitad de lo que el sonido recorrió en ese tiempo.',
    bien: (v, p) => `En ${p.t1} s el sonido recorre ${p.v * p.t1} m: la pared cercana está a ${p.v * p.t1 / 2} m. En ${p.t2} s, ${p.v * p.t2} m: la otra, a ${p.v * p.t2 / 2} m.`,
    lee: (v, p) => `$${p.v} \\cdot ${p.t1} \\div 2 = ${p.v * p.t1 / 2}\\text{ m}$`,
    dib(v, K, p, t, mem) {
      const [ta, tb] = ecT(v, p), tm = Math.max(ta, tb), ya = tm * t, xl = ecX(p, v.d);
      let s = K.r(8, 40, 22, 116, 'fz', 3) + K.r(310, 40, 22, 116, 'fz', 3) + K.l(30, 156, 310, 156, 'lm');
      for (let m = 0; m <= p.w; m += 50) s += K.l(ecX(p, m), 156, ecX(p, m), m % 100 ? 160 : 163, 'lm') + (m % 200 ? '' : K.t(ecX(p, m), 176, m, 's tm'));
      s += K.t(170, 22, `${p.w} m de ancho`, 's tm');
      mem.rastros.forEach(r => { s += K.l(ecX(p, r.v.d), 150, ecX(p, r.v.d), 156, 'lm rastro'); });
      s += K.c(xl, EC.ys - 34, 6, 'fg') + K.l(xl, EC.ys - 28, xl, EC.ys - 8, 'la gr');
      // Los dos frentes del grito: van a su pared y vuelven.
      [[v.d, -1, ta], [p.w - v.d, 1, tb]].forEach(([dist, dir, tt], i) => {
        const rec = p.v * ya, pos = rec <= dist ? rec : Math.max(0, 2 * dist - rec), llego = t > 0 && ya >= tt - 1e-9, vuelve = rec > dist;
        if (t > 0 && !llego) s += K.arc(xl + dir * pos, EC.ys - 34, 14, vuelve === (dir < 0) ? -55 : 125, vuelve === (dir < 0) ? 55 : 235, vuelve ? 'lg' : 'la');
        s += K.r(i ? 232 : 30, 8, 78, 20, llego && t >= 1 ? 'fg' : 'fc', 5) + K.t(i ? 271 : 69, 22, llego ? `eco: ${r2(tt)} s` : t > 0 ? `${ya.toFixed(1)} s` : 'eco: ?', 's');
      });
      return s;
    },
  });

  // Tres rayos mal dibujados: del aire al agua inclinado (debe acercarse a la normal), del agua al aire inclinado (debe
  // alejarse) y de frente (no se desvía). Importa hacia dónde se dobla, no el ángulo exacto; al comprobar sale el rayo de verdad.
  const TR = { cx: [58, 170, 282], y: 100, r: 48, n: 1.33 };
  const trInc = p => [p.a, p.b, 0];
  const trEn = (k, a) => [TR.cx[k] + TR.r * Math.sin(a * RAD), TR.y + (k === 1 ? -1 : 1) * TR.r * Math.cos(a * RAD)];
  const trReal = p => [Math.asin(Math.sin(p.a * RAD) / TR.n) / RAD, Math.asin(Math.min(1, Math.sin(p.b * RAD) * TR.n)) / RAD, 0];
  const trBien = (v, p) => [v.a0 > 0 && v.a0 < p.a, v.a1 > p.b, v.a2 === 0];
  XG.tacto('ondas-tres-rayos', {
    guia: [['drag', 'Arrastra la punta de cada rayo que ya cruzó la superficie hasta dejarlo como debe seguir.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la punta de los tres rayos.', alto: () => 204,
    ini: p => ({ a0: p.a, a1: p.b, a2: 20 }),
    asas: () => [0, 1, 2].map(k => ({ k: `a${k}`, min: 0, max: 80, paso: 10, teclaH: true, cara: XG.asa.punto, r: 10, en: v => trEn(k, v[`a${k}`]), de: (x, y) => Math.atan2(x - TR.cx[k], k === 1 ? TR.y - y : y - TR.y) / RAD })),
    ok: (v, p) => trBien(v, p).every(Boolean),
    sol: p => { const r = trReal(p); return { a0: Math.round(r[0] / 10) * 10, a1: Math.round(r[1] / 10) * 10, a2: 0 }; },
    texto: () => 'al agua se acerca a la normal, al aire se aleja y de frente sigue derecho',
    dib(v, K, p, f) {
      const inc = trInc(p), real = trReal(p), ok = trBien(v, p);
      let s = K.r(6, TR.y, 328, 78, 'ag', 0) + K.l(6, TR.y, 334, TR.y, 'la') + K.t(12, TR.y - 8, 'aire', 's tm', 'start') + K.t(12, TR.y + 70, 'agua', 's tm', 'start');
      ['aire → agua', 'agua → aire', 'de frente'].forEach((rot, k) => {
        const cx = TR.cx[k], arriba = k !== 1, a0 = inc[k] * RAD, e = trEn(k, v[`a${k}`]);
        s += K.t(cx, 20, rot, 's') + K.l(cx, TR.y - 62, cx, TR.y + 62, 'lm d');
        // El rayo que llega (fijo) y el que sigue (se arrastra).
        s += K.ar(cx - 58 * Math.sin(a0), TR.y + (arriba ? -1 : 1) * 58 * Math.cos(a0), cx, TR.y, 'lg gr') + K.l(cx, TR.y, e[0], e[1], 'lg gr');
        if (f) { const q = trEn(k, real[k]); s += K.f(f, K.l(cx, TR.y, cx + (q[0] - cx) * 1.25, TR.y + (q[1] - TR.y) * 1.25, `${ok[k] ? 'lo' : 'lf'} d`) + K.t(cx, 194, ['se acerca', 'se aleja', 'no se desvía'][k], ok[k] ? 's to' : 's tf')); }
      });
      return s;
    },
    aviso(v, p) {
      const ok = trBien(v, p);
      return !ok[0] ? (v.a0 === 0 ? 'Del aire al agua, inclinado: se acerca a la normal, pero no queda encima de ella.' : 'Del aire al agua la luz va más despacio: el rayo no sigue derecho ni se abre, se acerca a la normal.')
        : !ok[1] ? 'Del agua al aire la luz va más rápido: al salir, el rayo se aleja de la normal.' : 'El rayo que llega de frente, sobre la normal, cambia de rapidez pero no tiene hacia dónde girar: sigue derecho.';
    },
    bien: () => 'Más despacio, se acerca a la normal; más rápido, se aleja; y de frente no se desvía. La línea punteada es el rayo real en el agua.',
    lee: () => '$\\text{más lento} \\Rightarrow \\text{más cerca de la normal}$',
  });

  // El arpón y el pez: se ve la imagen del pez (más arriba de donde está). El arpón viaja recto, la luz no: se arrastra la mira
  // por el fondo hasta donde está de verdad. La corrida solo dice si cayó antes o después; el pez real aparece al acertar.
  const AP = { x0: 24, u: 26, ys: 70, q: 22, n: 1.33 };
  const apX = u => AP.x0 + u * AP.u, apY = d => AP.ys + d * AP.q;
  const apSale = p => {   // punto de la superficie por donde sale la luz que va del pez al ojo
    let a = p.ex, b = p.fx;
    for (let i = 0; i < 40; i++) { const m = (a + b) / 2, s1 = (m - p.ex) / Math.hypot(m - p.ex, p.eh), s2 = (p.fx - m) / Math.hypot(p.fx - m, p.D); if (s1 > AP.n * s2) b = m; else a = m; }
    return (a + b) / 2;
  };
  const apImagen = p => { const sx = apSale(p); return (p.fx - sx) * p.eh / (sx - p.ex); };   // profundidad a la que se ve
  const pez = (K, x, y, cls) => `<ellipse class="xf ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" rx="13" ry="6"/>` + K.p([[x + 11, y], [x + 20, y - 6], [x + 20, y + 6]], cls);
  XG.ensayo('ondas-arpon-pez', {
    guia: [['drag', 'Arrastra la mira por el fondo hasta donde está de verdad el pez y toca ▶ para lanzar el arpón.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve la mira por el fondo y lanza el arpón.', alto: () => 196, ms: 1800, vive: true,
    lanza: () => [306, 28],
    ini: () => ({ x: 2 }),
    asas: () => [{ k: 'x', min: 2, max: 11, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [apX(v.x), 158], de: x => (x - AP.x0) / AP.u }],
    logra: (v, p) => igual(v.x, p.fx),
    resultado: (v, p) => (igual(v.x, p.fx) ? 'El arpón llegó justo al pez.' : v.x > p.fx ? 'El arpón se clavó en el fondo más allá del pez.' : 'El arpón se clavó en el fondo antes de llegar al pez.'),
    sol: p => ({ x: p.fx }), texto: () => 'en el fondo, justo debajo de donde se ve el pez',
    aviso: () => 'La luz del pez se aleja de la normal al salir del agua, y el ojo la cree recta: por eso lo ve más arriba de donde está, no corrido hacia un lado.',
    bien: () => 'El pez está en el fondo, debajo de su imagen. Apuntar siguiendo la mirada en línea recta manda el arpón más lejos: la luz se quebró, el arpón no.',
    lee: () => '$\\text{la imagen se ve más arriba que el objeto}$',
    dib(v, K, p, t, mem) {
      const sx = apSale(p), di = apImagen(p), E = [apX(p.ex), AP.ys - p.eh * AP.q], F = [apX(p.fx), apY(p.D) - 7], M = [apX(v.x), apY(p.D)];
      const ola = Math.sin((mem.reloj || 0) * 2) * 1.5;
      let s = K.r(40, AP.ys, 290, p.D * AP.q, 'ag', 0) + K.l(40, AP.ys, 330, AP.ys, 'la') + K.r(40, apY(p.D), 290, 8, 'fz', 2)
        + K.p([[6, AP.ys - 6], [46, AP.ys - 6], [40, apY(p.D) + 8], [6, apY(p.D) + 8]], 'fg');
      for (let u = 2; u <= 11; u++) s += K.l(apX(u), apY(p.D) + 8, apX(u), apY(p.D) + 13, 'lm');
      // El ojo, la línea de la mirada y la imagen del pez.
      s += K.l(E[0] - 3, E[1] + 7, E[0] - 3, AP.ys - 6, 'la gr') + K.c(E[0], E[1], 7, 'fc') + K.c(E[0] + 2, E[1], 3, 'fk') + K.l(E[0], E[1], apX(p.fx), apY(di), 'lm d')
        + pez(K, apX(p.fx) + ola, apY(di), 'fa d') + K.t(apX(p.fx) + 26, apY(di) - 8, 'así se ve', 's tm', 'start');
      mem.rastros.forEach(r => { s += K.l(apX(r.v.x) - 4, apY(p.D) - 4, apX(r.v.x) + 4, apY(p.D) + 4, 'lm rastro') + K.l(apX(r.v.x) - 4, apY(p.D) + 4, apX(r.v.x) + 4, apY(p.D) - 4, 'lm rastro'); });
      if (t <= 0) return s + K.l(E[0], E[1] + 8, E[0] + (M[0] - E[0]) * 0.2, E[1] + 8 + (M[1] - E[1] - 8) * 0.2, 'lf');
      s += K.l(E[0], E[1] + 8, E[0] + (M[0] - E[0]) * t, E[1] + 8 + (M[1] - E[1] - 8) * t, 'lf gr');
      if (t >= 1 && igual(v.x, p.fx)) s += pez(K, F[0], F[1], 'fG') + K.pl([F, [apX(sx), AP.ys], E], 'lg') + K.l(apX(sx), AP.ys - 26, apX(sx), AP.ys + 26, 'lm d');
      return s;
    },
  });

  // El prisma: entra luz blanca y salen los colores. Se lleva cada color a su lugar de la pantalla: todos se desvían, el rojo
  // el que menos y el violeta el que más. No importa la separación exacta: importa el orden.
  const PR = { ys: 44, q: 32 };
  const prY = k => PR.ys + k * PR.q;
  const PRC = [['r', 'rojo', 'lf', 'ff', 258], ['g', 'verde', 'lo', 'fo', 286], ['v', 'viol.', 'la', 'fv', 316]];
  XG.tacto('ondas-prisma-pantalla', {
    guia: [['drag', 'Sube o baja cada color por la pantalla hasta el lugar donde cae al salir del prisma.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra cada color por la pantalla.', alto: () => 204,
    ini: () => ({ r: 0, g: 0, v: 0 }),
    asas: () => PRC.map(([k, , , , x]) => ({ k, min: 0, max: 4, paso: 1, inv: true, cara: XG.asa.v, en: v => [x, prY(v[k])], de: (px, y) => (y - PR.ys) / PR.q })),
    ok: v => v.r > 0 && v.r < v.g && v.g < v.v,
    sol: () => ({ r: 1, g: 2, v: 3 }), texto: () => 'todos se desvían: el rojo menos, el verde en medio y el violeta más',
    dib(v, K, p, f) {
      const S = [150, 96];
      let s = K.r(246, 26, 84, 164, 'fc', 6) + K.t(288, 20, 'pantalla', 's tm') + K.l(246, PR.ys, 330, PR.ys, 'lm d') + K.t(240, PR.ys + 4, 'sin desviar', 's tm', 'end');
      s += K.p([[112, 120], [164, 120], [138, 66]], 'fa') + K.t(138, 138, 'prisma', 's tm') + K.ar(14, 124, 124, 98, 'lm gr') + K.t(20, 146, 'luz blanca', 's tm', 'start') + K.l(124, 98, S[0], S[1], 'lm');
      PRC.forEach(([k, nom, li, fi, x]) => { s += K.l(S[0], S[1], x, prY(v[k]), li) + K.t(x, 200, nom, 's tm'); });
      return s + K.f(f, K.t(240, prY(1) + 4, 'menos desvío', 's tm', 'end') + K.t(240, prY(4) + 4, 'más desvío', 's tm', 'end'));
    },
    aviso: v => ([v.r, v.g, v.v].includes(0) ? 'Ningún color sigue derecho: al entrar y al salir del vidrio todos cambian de rapidez y se doblan.'
      : v.r === v.g || v.g === v.v || v.r === v.v ? 'Cada color se refracta un poco distinto: por eso no pueden caer dos en el mismo punto.' : 'Se separan, pero en otro orden: el rojo es el que menos se desvía y el violeta, el que más.'),
    bien: () => 'Los colores ya venían mezclados en la luz blanca. El vidrio los dobla a todos, cada uno distinto: el rojo menos y el violeta más.',
    lee: () => '$\\text{rojo} < \\text{verde} < \\text{violeta}$',
  });

  // Gira el espejo: entra un rayo de sol y hay que mandarlo a la mata. Se gira el espejo arrastrando la punta de su normal;
  // el reflejo solo se ve al comprobar. La normal tiene que quedar a mitad de camino entre el rayo y la mata.
  const GE = { m: [170, 138], r: 62 };
  const geFin = (K, g) => {   // hasta dónde llega el reflejo sin salirse del lienzo
    const dx = Math.cos(g * RAD), dy = -Math.sin(g * RAD);
    let L = 150;
    if (dx > 1e-6) L = Math.min(L, (326 - GE.m[0]) / dx); if (dx < -1e-6) L = Math.min(L, (14 - GE.m[0]) / dx);
    if (dy > 1e-6) L = Math.min(L, (196 - GE.m[1]) / dy); if (dy < -1e-6) L = Math.min(L, (14 - GE.m[1]) / dy);
    return [GE.m[0] + dx * L, GE.m[1] + dy * L];
  };
  XG.tacto('ondas-gira-espejo', {
    guia: [['turn', 'Gira el espejo arrastrando la punta de su normal, la línea punteada que sale de él.', {}]],
    pie: 'Gira el espejo arrastrando la punta de la normal.', alto: () => 208, vive: true,
    ini: () => ({ n: 90 }),
    asas: () => [{ k: 'n', min: 10, max: 170, paso: 5, cara: XG.asa.punto, en: v => XPK.at(GE.m[0], GE.m[1], GE.r, v.n), de: (x, y) => Math.atan2(GE.m[1] - y, x - GE.m[0]) / RAD }],
    ok: (v, p) => igual(2 * v.n, p.sol + p.mata),
    sol: p => ({ n: (p.sol + p.mata) / 2 }), texto: p => `la normal a ${(p.sol - p.mata) / 2}° del rayo y de la mata`,
    dib(v, K, p, f, mem) {
      const [mx, my] = GE.m, sol = K.at(mx, my, 128, p.sol), mata = K.at(mx, my, 132, p.mata), a = K.at(mx, my, 38, v.n + 90), b = K.at(mx, my, 38, v.n - 90), nt = K.at(mx, my, GE.r, v.n);
      const ref = geFin(K, 2 * v.n - p.sol), brillo = 9 + Math.sin((mem.reloj || 0) * 2) * 1.5;
      let s = K.c(sol[0], sol[1] - 4, brillo, 'fG') + K.ar(sol[0], sol[1], mx, my, 'lg gr')
        + K.r(mata[0] - 9, mata[1] + 4, 18, 14, 'fz', 2) + K.c(mata[0] - 6, mata[1] - 4, 7, 'fo') + K.c(mata[0] + 6, mata[1] - 5, 7, 'fo') + K.c(mata[0], mata[1] - 12, 7, 'fo') + K.t(mata[0], mata[1] + 34, 'mata', 's tm');
      s += K.l(a[0], a[1], b[0], b[1], 'la gr') + K.l(mx, my, nt[0], nt[1], 'lm d') + K.t(mx, my + 54, 'espejo', 's tm');
      if (f) s += K.l(mx, my, mx + (ref[0] - mx) * f, my + (ref[1] - my) * f, 'lg gr') + K.f(f, K.ang(GE.m, nt, sol, 30, '', 'fg') + K.ang(GE.m, nt, ref, 30, '', 'fg'));
      return s;
    },
    aviso: () => 'El reflejo sale al otro lado de la normal con el mismo ángulo con que llega el sol: la normal debe quedar a mitad de camino entre el rayo y la mata.',
    bien: (v, p) => `Entre el rayo y la mata hay ${p.sol - p.mata}°. La normal quedó en la mitad: ${(p.sol - p.mata) / 2}° llega y ${(p.sol - p.mata) / 2}° sale.`,
    lee: (v, p) => `$${p.sol - p.mata}° \\div 2 = ${(p.sol - p.mata) / 2}°$`,
  });

  // En movimiento (va al gimnasio): la sonda. Se arrastra el obstáculo hasta la distancia a la que debe estar para que el eco
  // tarde lo que marcó el aparato; al soltarlo, el pulso va y vuelve con el reloj corriendo.
  const SF = { x: 110, y0: 44, h: 146 };
  const sfMeta = t => Math.round(t.v * t.t / 2 * 100) / 100;
  XG.suelta('ondas-sonda-fondo', {
    guia: [['drag', 'Lleva la marca hasta la distancia que debe haber y suéltala: el pulso va, rebota y vuelve.', { tile: '●', slot: 'ahí' }]],
    alto: 214, ms: 2000, pie: 'Baja la marca y suéltala.',
    asa: t => ({ min: 0, max: t.max, paso: t.paso, ini: 0, cara: XG.asa.v, en: x => [SF.x, SF.y0 + x / t.max * SF.h], de: (px, py) => (py - SF.y0) / SF.h * t.max }),
    meta: t => sfMeta(t),
    dib(t, x, K, p, f) {
      const yb = SF.y0 + x / t.max * SF.h, ida = Math.min(1, f * 2), vue = Math.max(0, f * 2 - 1), yp = f < 0.5 ? SF.y0 + (yb - SF.y0) * ida : yb - (yb - SF.y0) * vue, eco = 2 * x / t.v;
      let s = K.r(40, SF.y0, 150, SF.h + 14, t.agua ? 'ag' : 'fn', 4) + K.r(SF.x - 22, SF.y0 - 16, 44, 16, 'fz', 4) + K.t(SF.x, SF.y0 - 22, t.quien, 's tm');
      for (let i = 0; i <= 4; i++) s += K.l(34, SF.y0 + i / 4 * SF.h, 40, SF.y0 + i / 4 * SF.h, 'lm') + K.t(30, SF.y0 + i / 4 * SF.h + 4, r2(t.max * i / 4), 's tm', 'end');
      s += K.t(6, SF.y0 - 22, 'm', 's tm', 'start') + K.l(SF.x - 50, yb, SF.x + 50, yb, 'lf gr') + K.t(SF.x + 56, yb + 4, t.que, 's tm', 'start');
      if (f > 0 && f < 1) s += K.arc(SF.x, yp, 12, f < 0.5 ? 200 : 20, f < 0.5 ? 340 : 160, 'la gr');
      s += K.r(206, 24, 124, 62, 'fc', 6) + K.t(268, 42, `sonido: ${t.v} m/s`, 's tm') + K.t(268, 60, `el eco volvió en ${t.t} s`, 's tg');
      if (f > 0) s += K.r(206, 96, 124, 26, f >= 1 ? (x === sfMeta(t) ? 'bien' : 'mal') : 'fc', 6) + K.t(268, 114, `tu eco: ${r2(eco * f)} s`, 's');
      return s;
    },
    falla: (t, x) => (igual(x, t.v * t.t) ? 'Esa es toda la distancia que recorrió el sonido, y fue de ida y vuelta.' : x > sfMeta(t) ? 'Desde tan lejos el eco tardaría más de lo que marcó el aparato.' : 'Desde tan cerca el eco volvería antes de lo que marcó el aparato.'),
    cuenta: t => `$${t.v} \\cdot ${t.t} \\div 2 = ${sfMeta(t)}\\text{ m}$`,
  });

  return {};
})();
