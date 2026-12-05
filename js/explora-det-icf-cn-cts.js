// Lecciones muy detalladas del mundo «icf-cn-cts» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Ciencia y Sociedad», para quien casi no sabe nada: microbios, antibióticos y vacunas; recursos, kWh, CO₂ y
// residuos; placebo, muestra, azar, correlación y conflicto de interés. Cada palabra se explica antes de usarse y los
// ejercicios van entre un concepto y otro (`practica`). Seis modelos de simulación propios (`SIM.modelos['cts-…']`).
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Un orden fijo de 100 puestos (siempre el mismo: nada es al azar de verdad, para que el dibujo no salte).
  const orden = semilla => {
    const a = [...Array(100).keys()];
    let s = semilla;
    for (let i = 99; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const ORD_A = orden(7), ORD_B = orden(19), ORD_M = orden(46);
  const sol = (K, x, y, r) => {
    let h = K.c(x, y, r, 'fG');
    for (let a = 0; a < 360; a += 45) { const p = K.at(x, y, r + 3, a), q = K.at(x, y, r + 9, a); h += K.l(p[0], p[1], q[0], q[1], 'lg'); }
    return h;
  };
  const arbol = (K, x, y) => K.p([[x - 10, y + 10], [x + 10, y + 10], [x, y - 14]], 'fo') + K.r(x - 2, y + 10, 4, 7, 'fz', 1);
  const pastilla = (K, x, y, tono) => K.r(x - 12, y - 6, 24, 12, tono, 6) + K.l(x, y - 6, x, y + 6, 'lm');
  // Un virus: una bolita con espigas.
  const virus = (K, x, y, r, tono = 'ff') => {
    let h = '';
    for (let a = 0; a < 360; a += 45) { const p = K.at(x, y, r, a), q = K.at(x, y, r + r * 0.4, a); h += K.l(p[0], p[1], q[0], q[1], 'lf') + K.c(q[0], q[1], Math.max(1.2, r * 0.12), 'fF'); }
    return h + K.c(x, y, r, tono);
  };
  const bacilo = (K, x, y, w, giro, tono = 'fo') => `<g transform="rotate(${giro} ${x} ${y})">${K.r(x - w / 2, y - 5, w, 10, tono, 5)}</g>`;

  // ------------------------------------------------------------------------------------------------------- simulaciones
  // Cobertura de vacunación: 100 personas, `p` vacunadas, y un microbio en que cada enfermo contagia a `R` si nadie está
  // protegido. Con vacunados, contagia a R · (1 − p/100). Si eso no pasa de 1, el brote se apaga; si pasa, el tamaño del
  // brote sale de la ecuación del tamaño final de una epidemia: a = 1 − e^(−Re · a), entre los que no tienen vacuna.
  SIM.modelos['cts-cobertura'] = {
    alto: 192, v: { p: 0, R: 4 },
    mandos: { p: { min: 0, max: 100, paso: 5, et: 'Vacunados (de cada 100)' }, R: { min: 2, max: 16, paso: 1, et: 'A cuántos contagia cada enfermo' } },
    calc(v) {
      const s = (100 - v.p) / 100, Re = v.R * (100 - v.p) / 100, apaga = Re <= 1 + 1e-9, sin = 100 - R(v.p);
      let a = 0;
      if (!apaga) { a = 0.9; for (let i = 0; i < 80; i++) a = 1 - Math.exp(-Re * a); }
      return { s, Re, apaga, sin, enf: sin <= 0 ? 0 : apaga ? 1 : Math.max(2, Math.min(sin, R(100 * s * a))) };
    },
    dib(v, K, c) {
      const vac = R(v.p);
      let h = '', e = c.enf;
      ORD_A.forEach((i, k) => { h += K.c(22 + (i % 10) * 16, 20 + Math.floor(i / 10) * 16, 6, k < vac ? 'fo' : e-- > 0 ? 'fF' : 'fc'); });
      h += K.c(26, 182, 5, 'fo') + K.t(36, 186, 'vacuna', 's', 'start') + K.c(98, 182, 5, 'fF') + K.t(108, 186, 'enfermo', 's', 'start');
      h += K.t(258, 24, 'vacunados', 's tm') + VV.num(258, 54, vac, '%', 'to') + K.t(258, 90, 'se enferman', 's tm') + VV.num(258, 120, c.enf, '', 'tf') + K.t(258, 140, 'de cada 100', 's tm');
      return h + VV.chip(258, 170, c.apaga ? 'se apaga' : 'el brote crece', c.apaga ? 'fo' : 'ff');
    },
    lee: (v, c) => `Cada enfermo contagia a $${simX(v.R)} \\cdot ${simX(c.s)} = ${simX(c.Re)}$`,
    dice: (v, c) => (v.p >= 100 ? 'Con todos vacunados, el microbio no tiene a quién pasar.'
      : c.apaga ? 'Cada enfermo contagia a uno o menos: el brote se apaga y protege también a los sin vacuna.'
        : `Cada enfermo aún contagia a ${simV(c.Re)}: el brote crece entre los que no tienen vacuna.`),
  };

  // Resistencia: de 100 bacterias, 2 ya resisten. Cada uso del antibiótico mata 9 de cada 10 sensibles y ninguna resistente;
  // las que quedan vuelven a llenar la colonia en la misma proporción.
  SIM.modelos['cts-resiste'] = {
    alto: 192, v: { n: 0 },
    mandos: { n: { min: 0, max: 4, paso: 1, et: 'Veces que se usó el antibiótico' } },
    calc(v) { const sens = 98 * 0.1 ** v.n; return { sens, k: R(200 / (sens + 2)) }; },
    dib(v, K, c) {
      let h = '';
      ORD_B.forEach((i, k) => { h += K.c(22 + (i % 10) * 16, 20 + Math.floor(i / 10) * 16, 6, k < c.k ? 'fG' : 'fa'); });
      h += K.c(26, 182, 5, 'fG') + K.t(36, 186, 'resiste', 's', 'start') + K.c(98, 182, 5, 'fa') + K.t(108, 186, 'sensible', 's', 'start');
      h += K.t(258, 44, 'resistentes', 's tm') + VV.num(258, 78, c.k, '', 'tg') + K.t(258, 98, 'de cada 100', 's tm');
      return h + VV.chip(258, 140, v.n < 0.5 ? 'sin usarlo' : `usos: ${R(v.n)}`, 'fc');
    },
    lee: (v, c) => `Resistentes: $${c.k}$ de cada $100$`,
    dice: (v, c) => (v.n < 0.5 ? 'Antes del antibiótico ya hay 2 resistentes entre 100. Úsalo y mira quiénes quedan.'
      : `Murieron las sensibles; las resistentes quedaron y se multiplicaron: ya son ${c.k} de cada 100.`),
  };

  // Riesgo por grupos: casos ÷ personas × 100. El grupo A viene dado (n1, c1); el B se arma con los mandos.
  SIM.modelos['cts-riesgo'] = {
    alto: 176, v: { n1: 50, c1: 12, n2: 300, c2: 30 },
    mandos: { n2: { min: 50, max: 400, paso: 50, et: 'Personas del grupo B' }, c2: { min: 0, max: 40, paso: 2, et: 'Casos en el grupo B' } },
    calc: v => ({ r1: v.c1 / v.n1 * 100, r2: v.c2 / v.n2 * 100, igual: v.c1 * v.n2 === v.c2 * v.n1, veces: v.c2 > 0 ? (v.c1 * v.n2) / (v.c2 * v.n1) : 0 }),
    dib(v, K, c) {
      const panel = (cx, nom, cs, n, r, tono, tt) => {
        let h = K.t(cx, 18, `${nom}: ${R(cs)} de ${R(n)}`, 's');
        const lit = Math.min(100, R(r));
        for (let i = 0; i < 100; i++) h += K.r(cx - 45 + (i % 10) * 9, 28 + Math.floor(i / 10) * 9, 7, 7, i < lit ? tono : 'fc', 1.5);
        return h + VV.num(cx, 148, simV(r), '', tt) + K.t(cx, 166, 'por cada 100', 's tm');
      };
      return panel(89, 'A', v.c1, v.n1, c.r1, 'fF', 'tf') + panel(251, 'B', v.c2, v.n2, c.r2, 'fG', 'tg');
    },
    lee: (v, c) => `A: $\\dfrac{${v.c1}}{${v.n1}} \\cdot 100 = ${simX(c.r1)}$ · B: $\\dfrac{${v.c2}}{${v.n2}} \\cdot 100 = ${simX(c.r2)}$`,
    dice: (v, c) => (v.c2 <= 0 ? 'Sin casos en B no hay riesgo que comparar. Sube los casos.'
      : c.igual ? `Los dos grupos corren el mismo riesgo: ${simV(c.r1)} por cada 100, aunque los casos no sean los mismos.`
        : c.veces > 1 ? `El riesgo de A es ${simV(c.veces)} veces el de B: se comparan los «por cada 100», no los casos.`
          : `Ahora B tiene más riesgo: ${simV(c.r2)} por cada 100 frente a ${simV(c.r1)} de A.`),
  };

  // Consumo de una casa en un mes de 30 días: ducha eléctrica de 3 000 W (minutos al día), televisor de 100 W y cinco bombillos
  // LED de 10 W (horas al día). kWh = kW × horas. Emisiones: 1 kg de CO₂ por kWh con carbón y 0.02 kg con una represa.
  SIM.modelos['cts-casa'] = {
    alto: 196, v: { d: 20, t: 4, b: 6 },
    mandos: { d: { min: 0, max: 60, paso: 10, et: 'Ducha eléctrica, 3 000 W (minutos al día)' }, t: { min: 0, max: 10, paso: 1, et: 'Televisor, 100 W (horas al día)' }, b: { min: 0, max: 10, paso: 1, et: 'Cinco bombillos LED de 10 W (horas al día)' } },
    calc(v) { const kd = 1.5 * v.d, kt = 3 * v.t, kb = 1.5 * v.b; return { kd, kt, kb, mes: kd + kt + kb }; },
    dib(v, K, c) {
      let h = VV.barra(14, 26, 200, 12, c.kd / 90, 'fF', 'ducha', `${simV(c.kd)} kWh`) + VV.barra(14, 60, 200, 12, c.kt / 90, 'fA', 'televisor', `${simV(c.kt)} kWh`) + VV.barra(14, 94, 200, 12, c.kb / 90, 'fG', 'bombillos', `${simV(c.kb)} kWh`);
      h += K.t(280, 30, 'al mes', 's tm') + VV.num(280, 62, simV(c.mes), '', 'ta') + K.t(280, 82, 'kWh', 's tm');
      h += K.l(14, 118, 326, 118, 'ls') + K.t(280, 140, 'CO₂ al mes', 's tm');
      return h + VV.barra(14, 140, 200, 12, c.mes / 135, 'fz', 'con carbón', `${simV(c.mes)} kg`) + VV.barra(14, 174, 200, 12, c.mes * 0.02 / 135, 'fo', 'con represa', `${simV(c.mes * 0.02)} kg`);
    },
    lee: (v, c) => `$${simX(c.kd)} + ${simX(c.kt)} + ${simX(c.kb)} = ${simX(c.mes)}$ kWh al mes`,
    dice(v, c) {
      if (c.mes <= 0) return 'Todo apagado: 0 kWh. Enciende algo y mira crecer las barras.';
      const [nom, x] = [['la ducha', c.kd], ['el televisor', c.kt], ['los bombillos', c.kb]].sort((p, q) => q[1] - p[1])[0];
      return `El mayor gasto: ${nom}, con ${simV(x)} de los ${simV(c.mes)} kWh. Cuentan la potencia y las horas.`;
    },
  };

  // Una muestra de un pueblo de 100 donde 40 hacen ejercicio. Los 30 de arriba salen del gimnasio (24 dicen sí). Con m = 0 se
  // pregunta a los primeros de la fila (sesgada); con m = 1, a un orden fijo «al azar».
  const SI = i => (i < 30 ? i % 5 !== 4 : [2, 6].includes((i - 30) % 9));
  SIM.modelos['cts-muestra'] = {
    alto: 192, v: { n: 10, m: 0 },
    mandos: { n: { min: 5, max: 50, paso: 5, et: 'Personas a las que se pregunta' }, m: { min: 0, max: 1, paso: 1, et: 'Se escogen: 0 en la fila del gimnasio · 1 al azar' } },
    calc(v) {
      const n = Math.max(5, Math.min(50, R(v.n))), m = R(v.m), lista = m ? ORD_M.slice(0, n) : [...Array(n).keys()];
      const si = lista.filter(SI).length, pct = R(si / n * 100);
      return { n, m, lista, si, pct, err: Math.abs(pct - 40) };
    },
    dib(v, K, c) {
      const en = new Set(c.lista);
      let h = K.t(89, 13, 'arriba: salen del gimnasio', 's tm') + K.l(14, 65.5, 164, 65.5, 'ls d');
      for (let i = 0; i < 100; i++) {
        const x = 22 + (i % 10) * 15, y = 28 + Math.floor(i / 10) * 15;
        h += `<g opacity="${en.has(i) ? 1 : 0.3}">${K.c(x, y, 5.5, SI(i) ? 'fa' : 'fc')}</g>` + (en.has(i) ? K.c(x, y, 7.4, 'fn') : '');
      }
      h += K.c(26, 180, 5, 'fa') + K.t(36, 184, 'hace ejercicio', 's', 'start');
      h += K.t(258, 22, 'en la muestra', 's tm') + VV.num(258, 52, c.pct, '%', 'ta') + K.t(258, 72, `${c.si} de ${c.n} dicen sí`, 's') + K.t(258, 102, 'en todo el pueblo', 's tm') + VV.num(258, 132, 40, '%', 'tg');
      return h + VV.chip(258, 166, c.err <= 5 ? 'se parece' : 'no se parece', c.err <= 5 ? 'fo' : 'ff');
    },
    lee: (v, c) => `$\\dfrac{${c.si}}{${c.n}} \\cdot 100 \\approx ${c.pct}$ · en todo el pueblo: $40$`,
    dice: (v, c) => (!c.m ? `Solo la fila del gimnasio: sale ${c.pct} %, lejos del 40 % real. Es una muestra sesgada.`
      : c.err > 5 ? `Al azar, pero con ${c.n} personas manda la suerte: sale ${c.pct} %, lejos del 40 % real.`
        : `Al azar y con ${c.n} personas, la muestra da ${c.pct} %: se parece al 40 % de todo el pueblo.`),
  };

  // Ir juntos no es causar: el sol fuerte sube los helados vendidos y las quemaduras. Prohibir los helados no cambia las quemaduras.
  SIM.modelos['cts-juntos'] = {
    alto: 164, v: { s: 8, p: 1 },
    mandos: { s: { min: 2, max: 10, paso: 1, et: 'Horas de sol fuerte al día' }, p: { min: 0, max: 1, paso: 1, et: 'Venta de helados: 0 prohibida · 1 permitida' } },
    calc: v => ({ h: R(v.p) ? 12 * v.s : 0, q: 3 * v.s }),
    dib(v, K, c) {
      let h = sol(K, 52, 64, 8 + v.s * 1.6) + K.t(52, 122, `${simV(v.s)} h de sol`, 's tg');
      h += VV.flecha(98, 54, 140, 46, 'lg') + VV.flecha(98, 78, 140, 112, 'lg');
      h += VV.barra(150, 40, 170, 14, c.h / 120, 'fA', R(v.p) ? 'helados vendidos' : 'helados: prohibidos', simV(c.h)) + VV.barra(150, 110, 170, 14, c.q / 30, 'fF', 'quemaduras de sol', simV(c.q));
      return h + K.t(235, 150, 'personas al día', 's tm');
    },
    lee: (v, c) => `Helados: $${simX(c.h)}$ · quemaduras: $3 \\cdot ${simX(v.s)} = ${simX(c.q)}$`,
    dice: (v, c) => (!R(v.p) ? `Sin helados, las quemaduras siguen en ${simV(c.q)}: el helado no era la causa.`
      : v.s <= 4 ? 'Con menos sol bajan las quemaduras y también los helados: el sol es la causa común.'
        : 'Helados y quemaduras suben y bajan juntos. Prueba qué cambia de verdad las quemaduras.'),
  };

  // ================================================================================================ 1 · salud y tecnología
  {
    // Una bacteria por dentro, dos bacterias con nombre y un virus que se copia dentro de una célula.
    const microbios = (v, K) => {
      let h = K.l(170, 8, 170, 214, 'ls d') + K.t(76, 16, 'bacteria', 'ta') + K.t(254, 16, 'virus', 'tf');
      h += K.f(v.a, `<g transform="translate(6 -4) scale(.62)">${OGX.bacteria({ par: 1, mem: 1, cit: 1, adn: 1, rib: 1, fla: 1 }, K)}</g>` + K.t(76, 106, 'una célula completa', 's'));
      let racimo = '';
      [[30, 140], [42, 138], [36, 150], [48, 150], [28, 152], [40, 160]].forEach(([x, y]) => { racimo += K.c(x, y, 6.5, 'fg'); });
      h += K.f(v.b, racimo + K.t(38, 184, 'estafilococo', 's') + K.t(38, 200, 'en racimo', 's tm'));
      h += K.f(v.c, bacilo(K, 110, 140, 30, -20) + bacilo(K, 132, 150, 30, 15) + bacilo(K, 114, 160, 28, -8) + K.t(122, 184, 'bacilo de Koch', 's') + K.t(122, 200, 'tuberculosis', 's tm'));
      h += K.f(v.d, virus(K, 254, 60, 18) + K.pl([[244, 60], [249, 54], [254, 66], [259, 54], [264, 60]], 'lf') + K.t(254, 106, 'no es una célula', 's'));
      h += K.f(v.g, K.t(254, 122, 'mucho más pequeño', 's tg'));
      let dentro = K.c(254, 160, 28, 'fa') + OGX.nucleo(K, 246, 156, 10);
      [[266, 148], [270, 164], [258, 176], [240, 174]].forEach(([x, y]) => { dentro += virus(K, x, y, 3.2, 'fF'); });
      return h + K.f(v.e, dentro + virus(K, 292, 142, 3.2, 'fF') + K.ar(288, 146, 280, 152, 'lf') + K.t(254, 208, 'se copia en tus células', 's'));
    };
    // 6 de 200 con toldillo y 9 de 50 sin él, puestos «por cada 100».
    const porCien = (v, K) => {
      const cien = (y, n, tono) => { let s = ''; for (let i = 0; i < 100; i++) s += K.r(190 + (i % 20) * 7, y + Math.floor(i / 20) * 7, 5.5, 5.5, i < n ? tono : 'fc', 1); return s; };
      let h = K.f(v.a, K.t(14, 28, 'con toldillo', 'ta', 'start') + K.t(14, 48, '6 enfermos de 200', 's', 'start'));
      h += K.f(v.b, cien(14, 3, 'fo') + K.t(14, 68, '6 ÷ 200 × 100 = 3', 's tg', 'start') + K.t(260, 66, '3 por cada 100', 's to'));
      h += K.f(v.c, K.t(14, 106, 'sin toldillo', 'tf', 'start') + K.t(14, 126, '9 enfermos de 50', 's', 'start'));
      h += K.f(v.d, cien(92, 18, 'fF') + K.t(14, 146, '9 ÷ 50 × 100 = 18', 's tg', 'start') + K.t(260, 144, '18 por cada 100', 's tf'));
      h += K.f(v.e, K.r(40, 160, 260, 26, 'fg', 8) + K.t(170, 178, '18 ÷ 3 = 6 veces más riesgo', 's'));
      return h + K.f(v.g, K.t(170, 206, 'con toldillo, en 1 000: 30', 's tm'));
    };
    // Dos grupos de diez círculos: remedio y placebo.
    const ensayo = (v, K) => {
      const fila = (y, n, tono) => { let s = ''; for (let i = 0; i < 10; i++) s += K.c(126 + i * 21, y, 7, i < n ? tono : 'fc'); return s; };
      let h = K.f(v.a, K.t(170, 16, 'cada círculo: 10 personas', 's tm') + fila(46, 0) + fila(116, 0));
      h += K.f(v.b, K.t(14, 36, 'remedio', 's', 'start') + pastilla(K, 34, 54, 'fF'));
      h += K.f(v.c, K.t(14, 106, 'placebo', 's', 'start') + pastilla(K, 34, 124, 'fc') + K.t(50, 146, 'sin medicina', 's tm'));
      h += K.f(v.d, fila(46, 7, 'fo') + fila(116, 4, 'fg') + K.t(220, 72, 'mejoran 70 de cada 100', 's to') + K.t(220, 142, 'mejoran 40 de cada 100', 's tg'));
      return h + K.f(v.e, K.r(50, 164, 240, 28, 'fg', 8) + K.t(170, 183, '70 − 40 = 30 puntos del remedio', 's'));
    };
    // Tres creencias y lo que pasa de verdad.
    const erroresSalud = (v, K) => {
      let h = K.l(8, 72, 332, 72, 'ls') + K.l(8, 140, 332, 140, 'ls');
      h += K.f(v.a, pastilla(K, 30, 30, 'fg') + K.ar(48, 30, 66, 30, 'lm') + virus(K, 86, 30, 9) + K.l(74, 18, 98, 42, 'lf gr') + K.l(98, 18, 74, 42, 'lf gr') + K.t(76, 62, 'se cree: mata el virus', 's tf'));
      h += K.f(v.b, virus(K, 250, 30, 9) + K.t(250, 62, 'pasa: el virus ni se entera', 's to'));
      let dias = '';
      for (let i = 0; i < 7; i++) dias += K.r(22 + i * 16, 86, 12, 12, i < 3 ? 'fa' : 'fc', 2);
      h += K.f(v.c, dias + K.t(76, 114, '3 días de 7', 's tm') + K.t(86, 132, 'se cree: ya puedo dejarlo', 's tf'));
      let duras = '';
      [[230, 92], [244, 88], [258, 94], [238, 104], [252, 106], [266, 104]].forEach(([x, y]) => { duras += K.c(x, y, 6, 'fG'); });
      h += K.f(v.d, duras + K.t(250, 132, 'pasa: quedan las más duras', 's to'));
      h += K.f(v.e, K.r(20, 150, 72, 10, 'fo', 3) + K.t(98, 159, '12 vacunados', 's', 'start') + K.r(20, 166, 48, 10, 'ff', 3) + K.t(74, 175, '8 sin vacuna', 's', 'start') + K.t(76, 200, 'se cree: la vacuna falla', 's tf'));
      return h + K.f(v.g, K.r(182, 150, 8, 10, 'fo', 3) + K.t(196, 159, '12 de 600: 2 por cien', 's', 'start') + K.r(182, 166, 80, 10, 'ff', 3) + K.t(250, 190, '8 de 40: 20 por cien', 's') + K.t(250, 206, 'pasa: la vacuna protegió', 's to'));
    };

    xpDetalla('icf-cn-cts-1', {
      luego: {
        'Desde cero: microbios y defensas': [['Paso a paso: ¿virus o bacteria?',
          xpMira('dibujo', 'Para saber qué remedio sirve, primero hay que saber **quién** causa la enfermedad: una **bacteria** o un **virus**.', { dib: microbios, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 218 }, [
            ['Los microbios no son todos iguales: hay dos grupos que debes distinguir.', {}],
            ['Una bacteria es una célula completa: come, crece y se divide sola.', { a: 1 }],
            ['Los estafilococos son bacterias redondas, en racimo: infectan heridas de la piel.', { b: 1 }],
            ['El bacilo de Koch es una bacteria alargada: causa la tuberculosis.', { c: 1 }],
            ['Un virus no es una célula: es un paquete diminuto con instrucciones.', { d: 1 }],
            ['Es mucho más pequeño: no se ve con el microscopio de un colegio.', { g: 1 }],
            ['Solo se copia dentro de tus células. La gripa y el sarampión son de virus.', { e: 1 }],
          ], 'Bacteria: célula que vive sola (estafilococo, bacilo de Koch). Virus: se copia dentro de células (gripa, sarampión).'),
          xpHaz('hoja', 'Toca las **dos** enfermedades causadas por **bacterias**.', { modo: 'toca', meta: [0, 2], paras: [['Cólera: una célula que se divide sola en el agua sucia'], ['Dengue: algo que solo se copia dentro de tus células'], ['Salmonela: una célula alargada que crece en comida mal guardada'], ['Rabia: un paquete de instrucciones que entra en las neuronas']], pista: 'Pregunta en cada una: ¿se multiplica sola o necesita meterse en una célula?' }, 'Lo que se divide solo es una célula: una bacteria. Lo que necesita tus células es un virus.')]],
        'Prevenir y curar': [['Paso a paso: por qué aparece la resistencia',
          simMira('cts-resiste', '**Resistencia**: cuando un antibiótico deja de matar a una bacteria. No aparece por arte de magia: mira cómo.', { n: 0 }, [
            ['Un antibiótico es un remedio que mata bacterias o les impide dividirse.', {}],
            ['Entre millones de bacterias, unas pocas nacen distintas: aguantan el remedio.', {}],
            ['Primer uso: mueren casi todas las sensibles. Las resistentes quedan.', { n: 1 }],
            ['Con el campo libre, las que quedaron se multiplican. Ya son muchas más.', { n: 2 }],
            ['Otro uso, y otro más: al final casi todas resisten.', { n: 3 }],
            ['El antibiótico no las creó: solo dejó vivas a las que ya resistían.', {}],
            ['Es la selección que viste en evolución: el ambiente escoge quién queda.', {}],
          ], 'El antibiótico no crea la resistencia: mata a las sensibles y deja crecer a las que ya resistían.'),
          simHaz('cts-resiste', 'Usa el antibiótico **una y otra vez** hasta que **90 o más** de cada 100 bacterias sean resistentes.',
            { v: { n: 0 }, mueve: ['n'], hasta: c => c.k >= 90, sol: { n: 3 },
              predice: { q: 'Tras varios usos casi todas resisten. ¿Por qué?', ops: ['El antibiótico las volvió resistentes', 'Ya había resistentes y quedaron ellas', 'Aprendieron a esquivarlo'], bien: 1,
                porque: 'El antibiótico no crea la resistencia: mata a las sensibles y deja a las resistentes.' } },
            'Usarlo sin necesidad, o contra un virus, solo sirve para seleccionar bacterias resistentes.')]],
        'Comparar riesgos': [['Paso a paso: riesgo por cada cien',
          xpMira('dibujo', 'Un **riesgo** se escribe en «casos por cada cien». Así se comparan grupos de **tamaños distintos**.', { dib: porCien, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 214 }, [
            ['Riesgo es qué tan probable es que algo malo pase. Se mide con una división.', {}],
            ['Con toldillo, 6 de 200 personas enfermaron de dengue. Parecen pocos.', { a: 1 }],
            ['Casos entre personas, por cien: son 3 enfermos por cada 100.', { b: 1 }, '$6 \\div 200 \\times 100 = 3$'],
            ['Sin toldillo fueron 9 de 50: casi los mismos enfermos en un grupo pequeño.', { c: 1 }],
            ['Su riesgo es 18 por cada 100. Ahora sí se pueden comparar.', { d: 1 }, '$9 \\div 50 \\times 100 = 18$'],
            ['Para decir cuántas veces mayor, divide un riesgo entre el otro: 6 veces.', { e: 1 }, '$18 \\div 3 = 6$'],
            ['Y «en mil» es diez veces el «por cien»: 30 de cada 1 000 con toldillo.', { g: 1 }],
          ], 'Riesgo: casos ÷ personas del grupo × 100. Para comparar, divide un riesgo entre el otro.'),
          simHaz('cts-riesgo', 'En A se enfermaron **12 de 50**. B tiene 300 personas: mueve sus **casos** hasta que su riesgo sea **4 veces menor** que el de A.',
            { v: { n1: 50, c1: 12, n2: 300, c2: 36 }, mueve: ['c2'], hasta: (c, v) => v.c2 > 0 && v.c1 * v.n2 === 4 * v.c2 * v.n1, sol: { c2: 18 } },
            'A: 24 por cada 100. B: 18 de 300 son 6 por cada 100, la cuarta parte, aunque tenga más casos.')]],
        'Más difícil: la protección de grupo': [
          ['Paso a paso: cuánta gente hay que vacunar',
            simMira('cts-cobertura', 'No hay un número mágico de vacunados: depende de **a cuántos contagia** cada enfermo.', { p: 0, R: 4 }, [
              ['Inmunidad de grupo: tantos protegidos que el microbio no logra pasar.', {}],
              ['Aquí cada enfermo contagia a 4. Sin vacunas, casi todos caen.', {}],
              ['Con la mitad vacunada, de esos 4 solo 2 se enferman. Todavía crece.', { p: 50 }],
              ['Con 80 de cada 100, cada enfermo contagia a menos de uno: se apaga.', { p: 80 }],
              ['El sarampión es otra cosa: un enfermo contagia a unas 15 personas.', { R: 15 }],
              ['Con el mismo 80 % vacunado, el sarampión sigue pasando.', {}],
              ['Por eso pide cerca de 95 de cada 100. El umbral depende del microbio.', { p: 95 }],
            ], 'Más contagioso, más vacunados hacen falta: con 4 contagios basta el 75 %; el sarampión pide cerca del 95 %.'),
            simHaz('cts-cobertura', 'En este microbio cada enfermo contagia a **5**. Sube los **vacunados** hasta que el brote **se apague**.',
              { v: { p: 20, R: 5 }, mueve: ['p'], hasta: c => c.apaga, sol: { p: 80 },
                predice: { q: 'Para que el brote se apague, ¿hay que vacunar a todos?', ops: ['Sí: al 100 %', 'No: basta pasar un umbral', 'Con la mitad siempre alcanza'], bien: 1,
                  porque: 'Con 80 de cada 100 vacunados, cada enfermo contagia a 1 o menos y el brote no crece.' } },
              'De 5 contagios posibles, con 80 % vacunado solo queda 1: el brote ya no crece.')],
          ['Paso a paso: probar un remedio con placebo',
            xpMira('dibujo', 'Un **placebo** es una pastilla **sin medicina** que se ve igual a la de verdad. Sirve para comparar.', { dib: ensayo, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 202 }, [
              ['Para saber si un remedio sirve hay que comparar: no basta ver gente que mejora.', { a: 1 }],
              ['A un grupo se le da el remedio de verdad.', { b: 1 }],
              ['Al otro, un placebo: una pastilla igual por fuera, pero sin medicina.', { c: 1 }],
              ['Muchos mejoran solos, o por confiar en la pastilla. El placebo lo deja ver.', {}],
              ['Se cuenta cuántos mejoran en cada grupo, por cada cien.', { d: 1 }],
              ['La resta es lo que de verdad aporta el remedio: 30 puntos.', { e: 1 }, '$70 - 40 = 30$'],
            ], 'Placebo: pastilla sin medicina para el grupo de comparación. El efecto del remedio es la diferencia.'),
            xpHaz('hoja', 'De 400 con una crema sanaron 300; de 400 con crema placebo, 220. Toca las **dos** frases ciertas.', { modo: 'toca', meta: [0, 2], paras: [['Con la crema sanó el 75 %'], ['El placebo no sanó a nadie'], ['La crema aporta 20 puntos sobre el placebo'], ['Como 220 sanaron sin medicina, la crema no sirve']], pista: 'Divide cada cantidad entre su grupo y después resta los dos porcentajes.' }, '$300 \\div 400 = 75\\%$ y $220 \\div 400 = 55\\%$: la crema aporta 20 puntos.')],
          ['Errores comunes con microbios y vacunas',
            xpMira('dibujo', 'Antes del final, **tres errores** que se repiten con los microbios, los remedios y las vacunas.', { dib: erroresSalud, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 214 }, [
              ['Error 1: tomar antibiótico para una gripa. La gripa es de virus.', { a: 1 }],
              ['El virus ni se entera, y de paso se seleccionan bacterias resistentes.', { b: 1 }],
              ['Error 2: dejar el antibiótico apenas te sientes mejor.', { c: 1 }],
              ['Quedan vivas las más difíciles de matar. Se toma completo, como lo recetan.', { d: 1 }],
              ['Error 3: «hubo más enfermos vacunados, luego la vacuna falla».', { e: 1 }],
              ['Eran 12 de 600 frente a 8 de 40: dos por cada cien contra veinte.', { g: 1 }],
              ['Y una vacuna previene: no cura a quien ya está enfermo.', {}],
            ], 'Antibiótico: solo bacterias y completo. Vacuna: previene. Y los enfermos se comparan por cada cien.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un antibiótico no acorta un resfriado, que es causado por virus'], ['Si la fiebre baja al segundo día, ya se puede botar el antibiótico'], ['Enfermaron 5 de 500 vacunados y 5 de 50 sin vacuna: la vacuna protegió'], ['Vacunarse hoy cura el sarampión que ya se tiene']], pista: 'Revisa contra qué microbio actúa cada cosa y compara los enfermos con el tamaño de su grupo.' }, 'Contra virus no hay antibiótico que valga, y 1 de cada 100 es mucho menos que 10 de cada 100.')],
        ],
      },
      practica: {
        'Prevenir y curar': ['cts-botiquin'],
        'Paso a paso: por qué aparece la resistencia': ['cts-quedan-resistentes'],
        'Paso a paso: riesgo por cada cien': ['cts-riesgo-mas-casos'],
        'Ver por dentro': ['cts-ver-por-dentro'],
        'Paso a paso: cuánta gente hay que vacunar': ['cts-dos-pueblos'],
        'Paso a paso: probar un remedio con placebo': ['completa-solucion'],
        'Errores comunes con microbios y vacunas': ['caza-error'],
      },
      cierre: 'Antibiótico: solo bacterias; la vacuna previene y su umbral depende del microbio; los riesgos se comparan por cada cien.',
    });
  }

  // ================================================================================================ 2 · recursos y ambiente
  {
    // Lo que vuelve pronto y lo que tardó millones de años.
    const reponer = (v, K) => {
      let h = K.r(8, 8, 158, 26, 'fc d', 8) + K.r(174, 8, 158, 26, 'fc d', 8) + K.f(v.a, K.r(8, 8, 158, 26, 'fo', 8)) + K.f(v.c, K.r(174, 8, 158, 26, 'ff', 8));
      h += K.t(87, 26, 'renovable', 's') + K.t(253, 26, 'no renovable', 's');
      h += K.f(v.a, sol(K, 36, 72, 10) + K.t(36, 108, 'sol', 's'));
      let aire = '';
      [0, 11, 22].forEach(d => { aire += K.pl([[70, 62 + d], [80, 57 + d], [92, 62 + d], [104, 57 + d]], 'la'); });
      h += K.f(v.b, aire + K.t(87, 108, 'viento', 's') + K.pl([[124, 62], [131, 56], [138, 62], [145, 56], [152, 62]], 'la gr') + K.pl([[124, 78], [131, 72], [138, 78], [145, 72], [152, 78]], 'la gr') + K.t(138, 108, 'río', 's') + K.t(87, 130, 'vuelven cada día', 's to') + K.t(87, 146, 'o con cada lluvia', 's to'));
      h += K.f(v.c, K.r(182, 50, 142, 50, 'fz', 6) + K.c(206, 76, 9, 'fk') + K.p([[253, 64], [262, 82], [253, 88], [244, 82]], 'fk') + K.c(300, 76, 9, 'fc') + K.t(206, 118, 'carbón', 's') + K.t(253, 118, 'petróleo', 's') + K.t(300, 118, 'gas', 's') + K.t(253, 138, 'millones de años', 's tf'));
      h += K.f(v.d, K.t(253, 162, 'diésel y gasolina:', 's') + K.t(253, 178, 'salen del petróleo', 's'));
      return h + K.f(v.e, arbol(K, 28, 170) + K.t(100, 170, 'un bosque: solo si', 's') + K.t(100, 186, 'no se tala de más', 's tg'));
    };
    // Potencia, kilovatio y bloques de 1 kWh.
    const kwh = (v, K) => {
      let h = K.f(v.a, K.c(48, 30, 11, 'fG') + K.r(43, 40, 10, 7, 'fz', 2) + K.t(48, 68, 'bombillo: 10 W', 's') + K.p([[124, 44], [168, 44], [162, 26], [136, 26]], 'ff') + K.r(138, 18, 20, 6, 'fz', 3) + K.t(146, 68, 'plancha: 1 000 W', 's'));
      h += K.f(v.b, K.t(266, 32, '1 000 W = 1 kW', 's tg') + K.t(266, 50, 'kilo: mil', 's tm'));
      h += K.f(v.c, K.r(20, 90, 48, 34, 'fa', 5) + K.t(44, 111, '1 kWh', 's') + K.t(200, 111, '1 kW encendido 1 hora', 's'));
      h += K.f(v.d, K.r(20, 134, 48, 34, 'ff', 5) + K.r(72, 134, 48, 34, 'ff', 5) + K.t(230, 155, 'plancha, 2 h: 2 kWh', 's'));
      return h + K.f(v.e, K.r(20, 178, 48, 34, 'fg', 5) + K.t(210, 199, 'bombillo, 100 h: 1 kWh', 's'));
    };
    // CO₂, kilogramos y toneladas.
    const toneladas = (v, K) => {
      let h = K.f(v.a, K.c(40, 34, 10, 'ff') + K.c(60, 34, 10, 'fz') + K.c(80, 34, 10, 'ff') + K.t(60, 64, 'CO₂', 'ta') + K.t(220, 30, 'dióxido de carbono', 's') + K.t(220, 48, 'gas que sale al quemar', 's tm'));
      h += K.f(v.b, K.r(30, 82, 22, 26, 'fg', 4) + K.t(41, 124, '1 kg', 's'));
      h += K.f(v.c, K.ar(60, 95, 94, 95, 'lm') + K.r(102, 76, 56, 38, 'fa', 6) + K.t(130, 100, '1 t', '') + K.t(248, 90, '1 tonelada = 1 000 kg', 's tg') + K.t(248, 108, 'como un carro pequeño', 's tm'));
      h += K.f(v.d, K.t(170, 148, 'bus: 1 kg por km × 4 500 km = 4 500 kg', 's'));
      h += K.f(v.e, K.r(90, 158, 160, 26, 'fo', 8) + K.t(170, 176, '4 500 ÷ 1 000 = 4.5 t', 's'));
      return h + K.f(v.g, arbol(K, 26, 198) + K.t(184, 206, '300 kg ÷ 25 kg por árbol = 12 árboles', 's tm'));
    };
    // Una gráfica de barras con líneas de 40 en 40.
    const Y = x => 170 - x * 0.875;
    const escala = (v, K) => {
      let h = '';
      [0, 40, 80, 120, 160].forEach(x => { h += K.f(v.a, K.l(60, Y(x), 304, Y(x), x ? 'ls' : 'lm') + K.t(52, Y(x) + 4, x, 's tm', 'end')); });
      h += K.f(v.a, K.t(14, 20, 'kg', 's tm', 'start'));
      [[90, 120, 'enero', 'c'], [160, 100, 'febrero', 'd'], [230, 60, 'marzo', 'e']].forEach(([x, val, mes, k]) => {
        h += K.f(v.a, K.r(x, Y(val), 44, val * 0.875, 'fa', 3) + K.t(x + 22, 188, mes, 's'));
        h += K.f(v[k], K.r(x, Y(val), 44, val * 0.875, 'fg', 3) + K.t(x + 22, Y(val) - 6, val, 's tg'));
      });
      h += K.f(v.b, K.l(310, Y(0), 310, Y(40), 'lg gr') + K.t(190, 16, 'cada línea vale 40', 's tg'));
      return h + K.f(v.g, K.t(170, 210, 'de enero a marzo bajó 120 − 60 = 60', 's to'));
    };
    // Tres canecas y lo que sale de la orgánica.
    const residuos = (v, K) => {
      const caneca = (cx, tono) => K.r(cx - 34, 50, 68, 56, tono, 8) + K.r(cx - 38, 42, 76, 8, 'fz', 3);
      let h = K.f(v.a, K.t(170, 16, '¿todo es «basura»?', 's tm'));
      h += K.f(v.b, K.t(60, 34, 'orgánico', 's') + caneca(60, 'fo') + K.c(46, 82, 6, 'fG') + K.c(62, 90, 6, 'fG') + K.c(76, 80, 6, 'fG') + K.t(60, 122, 'cáscaras, sobras', 's'));
      h += K.f(v.c, K.ar(60, 128, 60, 146, 'lo') + K.p([[24, 184], [96, 184], [60, 154]], 'fz') + K.l(60, 154, 60, 144, 'lo') + K.c(65, 142, 4, 'fo') + K.t(60, 200, 'compost: abono', 's to'));
      h += K.f(v.d, K.t(170, 34, 'reciclable', 's') + caneca(170, 'fa') + K.r(154, 64, 9, 28, 'fc', 3) + K.r(170, 72, 13, 20, 'fc', 2) + K.r(188, 76, 10, 16, 'fc', 1) + K.t(170, 122, 'vidrio, papel,', 's') + K.t(170, 138, 'latas, plástico', 's'));
      h += K.f(v.e, K.t(280, 34, 'especial', 's') + caneca(280, 'ff') + K.r(270, 68, 20, 30, 'fz', 3) + K.r(276, 64, 8, 4, 'fz', 1) + K.t(280, 122, 'pilas, remedios', 's') + K.t(280, 138, 'punto especial', 's tf'));
      return h + K.f(v.g, K.r(118, 158, 214, 42, 'fc', 8) + K.t(225, 176, 'reducir › reutilizar › reciclar', 's') + K.t(225, 192, 'en ese orden', 's tg'));
    };
    // La balanza de un bus eléctrico.
    const balanza = (v, K) => {
      const g = (v.b + v.c - v.d - v.e) * 5;
      let h = K.f(v.a, K.r(110, 6, 120, 24, 'fa', 8) + K.t(170, 23, 'bus eléctrico', 's'));
      h += K.l(70, 70 + g, 270, 70 - g, 'gr') + K.p([[158, 100], [182, 100], [170, 72]], 'fz') + K.t(70, 56 + g, 'beneficios', 's to') + K.t(270, 56 - g, 'costos', 's tf');
      h += K.f(v.b, K.r(8, 108, 152, 26, 'fo', 8) + K.t(84, 126, 'sin humo en la calle', 's'));
      h += K.f(v.c, K.r(8, 138, 152, 26, 'fo', 8) + K.t(84, 156, 'menos ruido', 's'));
      h += K.f(v.d, K.r(180, 108, 152, 26, 'ff', 8) + K.t(256, 126, 'cuesta más', 's'));
      h += K.f(v.e, K.r(180, 138, 152, 26, 'ff', 8) + K.t(256, 156, 'batería con minerales', 's'));
      return h + K.f(v.g, K.r(60, 172, 220, 28, 'fg', 8) + K.t(170, 191, 'corrección: reciclar baterías', 's'));
    };
    // Tres confusiones y lo que pasa de verdad.
    const erroresAmb = (v, K) => {
      let h = K.l(8, 74, 332, 74, 'ls') + K.l(8, 144, 332, 144, 'ls');
      h += K.f(v.a, K.t(14, 22, '«el efecto invernadero es malo»', 's tf', 'start'));
      h += K.f(v.b, K.c(30, 50, 14, 'fa') + K.t(50, 54, 'sin gases: −18 °C', 's', 'start') + K.c(200, 50, 14, 'fo') + K.t(220, 54, 'con gases: 15 °C', 's', 'start'));
      h += K.f(v.c, K.t(14, 94, '«el hueco de ozono calienta»', 's tf', 'start'));
      h += K.f(v.d, K.r(20, 112, 100, 8, 'fa', 4) + K.ar(46, 100, 54, 110, 'lg') + K.ar(84, 100, 92, 110, 'lg') + K.t(72, 136, 'filtra el ultravioleta', 's') + K.t(245, 116, 'es otro problema:', 's') + K.t(245, 132, 'no atrapa el calor', 's to'));
      h += K.f(v.e, K.t(14, 164, '«kW y kWh son lo mismo»', 's tf', 'start'));
      return h + K.f(v.g, K.r(20, 174, 140, 30, 'fg', 8) + K.t(90, 193, 'kW: qué tan rápido', 's') + K.r(180, 174, 140, 30, 'fo', 8) + K.t(250, 193, 'kWh: cuánto gastó', 's'));
    };
    // «Tu turno»: un bosque dentro de 10 años, según cuánto se tala.
    const bosque = (v, K) => {
      const n = Math.max(0, 500 + 10 * (40 - R(v.t)));
      let h = K.t(170, 22, `en 10 años: ${n} árboles`, n === 500 ? 'to' : n < 500 ? 'tf' : 'tg') + K.t(170, 42, `cada año crecen 40 y se talan ${R(v.t)}`, 's tm');
      for (let i = 0; i < R(n / 50); i++) h += arbol(K, 26 + (i % 9) * 36, 72 + Math.floor(i / 9) * 40);
      return h;
    };
    // «Tu turno»: bloques de una tonelada.
    const bloques = (v, K) => {
      let h = K.t(170, 28, `${simV(v.t)} t = ${simMil(v.t * 1000)} kg`, 'b tg') + K.t(170, 122, 'cada bloque: 1 tonelada', 's tm');
      for (let i = 0; i < 10; i++) h += K.r(16 + i * 31, 52, 27, 44, 'fc d', 4) + (v.t >= i + 1 ? K.r(16 + i * 31, 52, 27, 44, 'fa', 4) : v.t > i ? K.r(16 + i * 31, 74, 27, 22, 'fa', 4) : '');
      return h;
    };
    // «Tu turno»: una barra en una escala de 50 en 50.
    const barra175 = (v, K) => {
      const y = x => 130 - x * 0.44;
      let h = '';
      for (let x = 0; x <= 250; x += 50) h += K.l(70, y(x), 290, y(x), x ? 'ls' : 'lm') + K.t(62, y(x) + 4, x, 's tm', 'end');
      return h + K.r(150, y(v.h), 60, v.h * 0.44, 'fa', 3);
    };

    xpDetalla('icf-cn-cts-2', {
      previo: {
        'Efecto invernadero': [['Paso a paso: kilogramos, toneladas y CO₂',
          xpMira('dibujo', 'El **CO₂** se cuenta en kilogramos y, cuando es mucho, en **toneladas**. Una tonelada son **1 000 kg**.', { dib: toneladas, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 216 }, [
            ['Al quemar leña, gasolina o carbón sale un gas: dióxido de carbono, CO₂.', { a: 1 }],
            ['No se ve, pero tiene masa. Se mide en kilogramos, kg.', { b: 1 }],
            ['Mil kilogramos son una tonelada: más o menos la masa de un carro pequeño.', { c: 1 }],
            ['Un bus suelta cerca de 1 kg por kilómetro. En 4 500 km son 4 500 kg.', { d: 1 }, '$1 \\times 4\\,500 = 4\\,500$'],
            ['Para pasar a toneladas, divide entre mil: 4.5 toneladas.', { e: 1 }, '$4\\,500 \\div 1\\,000 = 4.5$'],
            ['Compensar es absorber lo mismo que se suelta. Los árboles toman CO₂ del aire.', {}],
            ['Si un árbol absorbe 25 kg al año, 300 kg piden 12 árboles.', { g: 1 }, '$300 \\div 25 = 12$'],
          ], 'CO₂: gas que sale al quemar. 1 tonelada = 1 000 kg: de kilogramos a toneladas se divide entre mil.'),
          xpHaz('dibujo', 'El horno de una panadería suelta **7 500 kg** de CO₂ al año. Llena los bloques hasta marcar esas **toneladas**.', { dib: bloques, v: { t: 2 }, metas: { t: 7.5 }, alto: 190,
            manijas: [{ k: 't', min: 0, max: 10, paso: 0.5, et: 'toneladas' }], pista: 'Cada bloque completo vale mil kilogramos; medio bloque, quinientos.' }, '$7\\,500 \\div 1\\,000 = 7.5$ toneladas: siete bloques y medio.')]],
      },
      luego: {
        'Desde cero: de dónde sale la energía': [['Paso a paso: renovable o no renovable',
          xpMira('dibujo', 'Un recurso es **renovable** si se repone pronto y **no renovable** si tardó millones de años en formarse.', { dib: reponer, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['La pregunta que decide es una sola: ¿cuánto tarda en volver a formarse?', {}],
            ['El sol sale cada día. No se gasta por usarlo: es renovable.', { a: 1 }],
            ['El viento y el agua del río vuelven con el clima y la lluvia.', { b: 1 }],
            ['Carbón, petróleo y gas se formaron bajo tierra durante millones de años.', { c: 1 }],
            ['Lo que se quema hoy no vuelve en tu vida: son no renovables.', {}],
            ['El diésel y la gasolina se sacan del petróleo: tampoco son renovables.', { d: 1 }],
            ['Ojo: un bosque es renovable solo si se tala más despacio de lo que crece.', { e: 1 }],
          ], 'Renovable: vuelve en días o años (sol, viento, agua). No renovable: tardó millones de años (carbón, petróleo, gas).'),
          xpHaz('dibujo', 'Un bosque de 500 árboles **crece 40** al año. Mueve la **tala** hasta que, en 10 años, siga teniendo **500**.', { dib: bosque, v: { t: 90 }, metas: { t: 40 }, alto: 200,
            lee: v => `$500 + 10 \\cdot (40 - ${R(v.t)}) = ${500 + 10 * (40 - R(v.t))}$`,
            manijas: [{ k: 't', min: 0, max: 100, paso: 10, et: 'árboles talados al año' }], pista: 'El bosque queda igual si cada año sale lo mismo que entra.' }, 'Crecen 40 y se talan 40: queda igual. Renovable no es inagotable: depende del ritmo de uso.')]],
        'Energía': [['Paso a paso: qué es un kWh',
          xpMira('dibujo', 'La electricidad se cobra en **kWh**. Para entender esa unidad hacen falta dos ideas: **potencia** y **tiempo**.', { dib: kwh, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 220 }, [
            ['La potencia dice qué tan rápido gasta energía un aparato. Se mide en vatios, W.', { a: 1 }],
            ['Un bombillo LED gasta 10 W; una plancha, 1 000 W: cien veces más rápido.', {}],
            ['Mil vatios son un kilovatio, kW. Kilo quiere decir mil.', { b: 1 }],
            ['Un kilovatio-hora, kWh, es la energía de 1 kW encendido durante 1 hora.', { c: 1 }],
            ['Consumo: potencia en kW por horas. La plancha, en 2 horas, gasta 2 kWh.', { d: 1 }, '$1 \\times 2 = 2$'],
            ['El bombillo de 10 W son 0.01 kW: necesita 100 horas para gastar 1 kWh.', { e: 1 }, '$0.01 \\times 100 = 1$'],
            ['El recibo de la luz cobra los kWh del mes, no los vatios.', {}],
          ], 'kW mide qué tan rápido gasta; kWh, cuánto gastó. Consumo en kWh = potencia en kW × horas.'),
          simHaz('cts-casa', 'El televisor es de 100 W, o sea 0.1 kW. Mueve sus **horas al día** hasta que gaste **12 kWh** en un mes de 30 días.',
            { v: { d: 0, t: 0, b: 0 }, mueve: ['t'], hasta: c => c.mes === 12, sol: { t: 4 } },
            '$0.1 \\times 4 = 0.4$ kWh al día; en 30 días, $0.4 \\times 30 = 12$ kWh.')]],
        'Efecto invernadero': [['Paso a paso: leer una gráfica de barras',
          xpMira('dibujo', 'Muchos datos del ambiente llegan en **gráficas de barras**. Se leen con la **escala**: cuánto vale cada línea.', { dib: escala, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 218 }, [
            ['Esta gráfica muestra la basura de un colegio. La altura de cada barra es su valor.', { a: 1 }],
            ['Antes de leer, mira cuánto vale cada línea: aquí sube de 40 en 40.', { b: 1 }],
            ['La barra de enero llega justo a una línea: vale 120.', { c: 1 }],
            ['La de febrero quedó a mitad de camino entre 80 y 120: vale 100.', { d: 1 }],
            ['La mitad de un tramo de 40 son 20. Por eso marzo, entre 40 y 80, vale 60.', { e: 1 }],
            ['Para saber cuánto bajó, resta el último valor al primero.', { g: 1 }, '$120 - 60 = 60$'],
          ], 'Primero la escala: cuánto vale cada línea. Una barra a mitad de tramo vale la mitad del salto.'),
          xpHaz('dibujo', 'En esta gráfica las líneas van de **50 en 50**. Sube la barra hasta que marque **175**.', { dib: barra175, v: { h: 50 }, metas: { h: 175 }, alto: 190,
            manijas: [{ k: 'h', min: 0, max: 250, paso: 25, et: 'altura de la barra' }], pista: 'Busca las dos líneas entre las que cae 175 y piensa si queda en la mitad.' }, 'Entre 150 y 200, justo en la mitad: $150 + 25 = 175$.')]],
        'Residuos': [['Paso a paso: residuos y compost',
          xpMira('dibujo', 'No todo lo que sobra es igual. Separarlo permite hacer **compost** con lo orgánico y reciclar lo demás.', { dib: residuos, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 208 }, [
            ['Un residuo es lo que sobra después de usar algo. No todo va al mismo sitio.', { a: 1 }],
            ['Orgánico: lo que viene de seres vivos, como cáscaras y sobras de comida.', { b: 1 }],
            ['Bacterias y hongos lo descomponen. El resultado es compost: abono para la tierra.', { c: 1 }],
            ['Reciclable: vidrio, papel, latas y plástico limpio. Se vuelven materia prima.', { d: 1 }],
            ['Pilas y remedios vencidos van aparte: sus sustancias contaminan agua y suelo.', { e: 1 }],
            ['Antes de separar está lo mejor: no producir el residuo. Después, reutilizar.', { g: 1 }],
          ], 'Compost: abono que sale de descomponer lo orgánico. Lo reciclable, aparte; las pilas, a un punto especial.'),
          xpHaz('hoja', 'Pon al margen a dónde va cada residuo.', { modo: 'margen', rotulos: ['compost', 'reciclaje', 'punto especial'], meta: [1, 2, 0], paras: [['Un frasco de vidrio vacío y lavado'], ['Una batería de celular hinchada'], ['Las hojas secas que se barren del patio']], pista: 'Pregunta de qué está hecho: de un ser vivo, de un material que se funde o de sustancias peligrosas.' }, 'Las hojas se descomponen, el vidrio se funde y se reusa, y la batería tiene metales que contaminan.')]],
        'Más difícil: comparar fuentes en una tabla': [
          ['Paso a paso: la huella de una casa',
            simMira('cts-casa', 'La **huella de carbono** de una casa sale de dos cosas: cuántos **kWh** gasta y de **dónde** viene esa energía.', { d: 0, t: 0, b: 0 }, [
              ['Huella de carbono: el CO₂ que se suelta por lo que hacemos o consumimos.', {}],
              ['Cinco bombillos LED, 6 horas diarias: apenas 9 kWh al mes.', { b: 6 }],
              ['Un televisor de 100 W, 4 horas al día: 12 kWh al mes.', { t: 4 }],
              ['Una ducha eléctrica de 3 000 W, solo 20 minutos diarios: 30 kWh.', { d: 20 }],
              ['La huella depende de la fuente: con carbón, cerca de 1 kg de CO₂ por kWh.', {}],
              ['Con una represa, unas cincuenta veces menos por el mismo consumo.', {}],
              ['Dos caminos para bajarla: gastar menos kWh o cambiar de fuente.', {}],
            ], 'Huella = kWh gastados × CO₂ por cada kWh de la fuente. Baja gastando menos o con fuentes limpias.'),
            simHaz('cts-casa', 'Esta casa gasta 81 kWh al mes. Bájala a **51 kWh o menos** con el **cambio más pequeño** que puedas en sus hábitos.',
              { v: { d: 40, t: 4, b: 6 }, hasta: c => c.mes <= 51, sol: { d: 20 },
                predice: { q: '¿Cuál de los tres conviene usar menos para ahorrar más?', ops: ['Los bombillos LED', 'El televisor', 'La ducha eléctrica'], bien: 2,
                  porque: 'La ducha tiene 3 000 W: en minutos gasta más que el televisor o los bombillos en horas.' } },
              'Veinte minutos menos de ducha ahorran 30 kWh: más que apagar del todo el televisor y los bombillos.')],
          ['Paso a paso: costo y beneficio de una tecnología',
            xpMira('dibujo', 'Toda tecnología trae **beneficios** y **costos**. Decidir bien es ponerlos **todos** en la balanza.', { dib: balanza, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 208 }, [
              ['Ninguna tecnología es solo buena o solo mala. Se pone en una balanza.', { a: 1 }],
              ['Beneficio: lo que se gana. Un bus eléctrico no suelta humo en la calle.', { b: 1 }],
              ['Otro beneficio: hace menos ruido. La balanza se inclina a su favor.', { c: 1 }],
              ['Costo: lo que se paga, en plata o en ambiente. El bus cuesta más.', { d: 1 }],
              ['Y su batería exige minerales que hay que sacar de una mina.', { e: 1 }],
              ['Corrección: un cambio que reduce un costo, como reciclar las baterías.', { g: 1 }],
              ['Se decide midiendo las dos columnas, no mirando una sola.', {}],
            ], 'Beneficio: lo que mejora. Costo: lo que se paga. Corrección: el ajuste que reduce un costo.'),
            xpHaz('hoja', 'Una vereda instala riego por goteo. Pon al margen qué es cada dato.', { modo: 'margen', rotulos: ['beneficio', 'costo', 'corrección'], meta: [1, 2, 0], paras: [['Las mangueras costaron el ahorro de dos cosechas'], ['Los goteros se tapaban y pusieron un filtro que lo evita'], ['Ahora se gasta la mitad del agua que antes']], pista: 'Pregunta qué se ganó, qué se pagó y qué se arregló después.' }, 'Pagar las mangueras es el costo, el filtro corrige una falla y ahorrar agua es el beneficio.')],
          ['Errores comunes sobre energía y ambiente',
            xpMira('dibujo', 'Antes del final, **tres confusiones** frecuentes sobre el clima y la energía.', { dib: erroresAmb, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 214 }, [
              ['Error 1: creer que el efecto invernadero es puro daño.', { a: 1 }],
              ['Sin esos gases la Tierra estaría a unos 18 bajo cero. El problema es el exceso.', { b: 1 }],
              ['Error 2: culpar al hueco de la capa de ozono del calentamiento.', { c: 1 }],
              ['El ozono filtra los rayos ultravioleta del sol. Es otro problema, aparte.', { d: 1 }],
              ['Error 3: confundir kW con kWh al leer un recibo o un aparato.', { e: 1 }],
              ['kW dice qué tan rápido gasta; kWh, cuánta energía gastó en total.', { g: 1 }],
              ['Y renovable no es gratis: fabricar paneles y represas también cuesta.', {}],
            ], 'El invernadero es necesario y su exceso calienta; el ozono es otro tema; kW no es kWh.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Sin gases de invernadero, la Tierra sería mucho más fría'], ['Tapar el hueco de ozono detendría el calentamiento global'], ['Un calentador de 2 kW encendido 3 horas gasta 6 kWh'], ['Una fuente renovable no deja ninguna huella']], pista: 'Piensa qué hace cada gas y multiplica la potencia por las horas.' }, 'Los gases retienen calor, y $2 \\times 3 = 6$ kWh. El ozono y la huella de fabricar son otra historia.')],
        ],
      },
      practica: {
        'Paso a paso: qué es un kWh': ['cts-bombillos-casa'],
        'Paso a paso: kilogramos, toneladas y CO₂': ['cts-co2-arboles'],
        'Efecto invernadero': ['cts-invernadero-capas'],
        'Paso a paso: residuos y compost': ['cts-tres-canecas'],
        'Paso a paso: costo y beneficio de una tecnología': ['cts-panel-se-paga', 'completa-solucion'],
        'Errores comunes sobre energía y ambiente': ['caza-error'],
      },
      cierre: 'Renovable si se repone pronto; kWh = kW × horas; 1 tonelada = 1 000 kg; y toda tecnología se pesa con beneficios y costos.',
    });
  }

  // ============================================================================================ 3 · decisiones con evidencia
  {
    // De la opinión a la evidencia más sólida, en escalera.
    const escalera = (v, K) => {
      let h = K.f(v.a, K.r(10, 8, 150, 36, 'fc', 10) + K.t(85, 23, '«el azul es más bonito»', 's') + K.t(85, 38, 'opinión: un gusto', 's tm'));
      h += K.f(v.b, K.r(180, 8, 150, 36, 'fa', 10) + K.t(255, 23, '«el té baja la fiebre»', 's') + K.t(255, 38, 'se puede medir', 's to'));
      h += K.l(10, 202, 330, 202, 'lm');
      h += K.f(v.c, K.r(14, 180, 77, 22, 'fc', 4) + K.t(52, 172, 'un testimonio', 's'));
      h += K.f(v.d, K.r(93, 164, 77, 38, 'fg', 4) + K.t(131, 140, 'cien', 's') + K.t(131, 156, 'testimonios', 's'));
      h += K.f(v.e, K.r(172, 116, 77, 86, 'fo', 4) + K.t(210, 92, 'experimento', 's') + K.t(210, 108, 'con control', 's'));
      return h + K.f(v.g, K.r(251, 84, 77, 118, 'fo', 4) + K.t(289, 60, 'muchos estudios', 's') + K.t(289, 76, 'que coinciden', 's'));
    };
    // Por qué mejora la gente: sola, por el placebo y por el remedio.
    const control = (v, K) => {
      let h = K.l(40, 180, 300, 180, 'lm') + K.t(95, 198, 'grupo control', 's') + K.t(235, 198, 'con remedio', 's');
      h += K.f(v.a, K.r(60, 132, 70, 48, 'fz', 3) + K.r(200, 132, 70, 48, 'fz', 3) + K.t(165, 160, 'solos', 's tm'));
      h += K.f(v.b, K.r(60, 108, 70, 24, 'fg', 3) + K.r(200, 108, 70, 24, 'fg', 3) + K.t(165, 124, 'placebo', 's tg'));
      h += K.f(v.c, K.r(200, 68, 70, 40, 'fo', 3) + K.t(304, 92, 'remedio', 's to'));
      h += K.f(v.d, K.t(95, 100, '45', 'b') + K.t(235, 60, '70', 'b'));
      return h + K.f(v.e, K.r(96, 12, 148, 26, 'fo', 8) + K.t(170, 30, '70 − 45 = 25 puntos', 's'));
    };
    // Una persona de diferencia en grupos de 20, y cien en grupos de 2 000.
    const azar = (v, K) => {
      const tira = (y, n, tono) => { let s = ''; for (let i = 0; i < 20; i++) s += K.c(20 + i * 12, y, 5, i < n ? tono : 'fc'); return s; };
      let h = K.f(v.a, tira(22, 11, 'fo') + tira(42, 10, 'fg') + K.t(296, 26, '11 de 20', 's') + K.t(296, 46, '10 de 20', 's'));
      h += K.f(v.b, K.t(170, 72, '55 y 50 por cien: 5 puntos, 1 persona', 's tg'));
      let monedas = '';
      for (let i = 0; i < 10; i++) monedas += K.c(62 + i * 24, 98, 8, [0, 1, 3, 4, 6, 9].includes(i) ? 'fG' : 'fc');
      h += K.f(v.c, monedas + K.t(170, 126, '10 monedas: 6 caras, sin truco', 's tm'));
      h += K.f(v.d, K.r(20, 142, 220, 12, 'fo', 4) + K.t(248, 153, '1 100 de 2 000', 's', 'start') + K.r(20, 160, 200, 12, 'fg', 4) + K.t(248, 171, '1 000 de 2 000', 's', 'start'));
      return h + K.f(v.e, K.r(40, 182, 260, 26, 'fo', 8) + K.t(170, 200, 'los mismos 5 puntos: 100 personas', 's'));
    };
    // Pie grande y buena lectura: la edad está detrás de las dos.
    const correla = (v, K) => {
      let h = '';
      [[30, 20, 16], [74, 34, 32], [118, 48, 50]].forEach(([x, pie, lee]) => { h += K.f(v.a, K.r(x, 110 - pie, 14, pie, 'fa', 2) + K.r(x + 16, 110 - lee, 14, lee, 'fg', 2)); });
      h += K.f(v.a, K.l(20, 110, 160, 110, 'lm') + K.r(30, 10, 8, 8, 'fa', 2) + K.t(42, 18, 'pie', 's', 'start') + K.r(84, 10, 8, 8, 'fg', 2) + K.t(96, 18, 'lectura', 's', 'start') + K.t(89, 128, 'tres niños', 's tm'));
      h += K.f(v.b, K.t(89, 152, 'suben juntos:', 's') + K.t(89, 172, 'correlación', 'ta'));
      h += K.f(v.a, K.r(176, 84, 66, 26, 'fa', 8) + K.t(209, 102, 'pie grande', 's') + K.r(270, 84, 66, 26, 'fg', 8) + K.t(303, 102, 'lee mejor', 's'));
      h += K.f(v.c, K.ar(244, 97, 267, 97, 'lf') + K.t(256, 88, '?', 'tf'));
      h += K.f(v.d, K.r(226, 22, 60, 26, 'fo', 8) + K.t(256, 40, 'edad', 's') + K.ar(240, 50, 214, 82, 'lo') + K.ar(272, 50, 298, 82, 'lo'));
      h += K.f(v.e, K.t(256, 132, 'o pura casualidad', 's tm'));
      return h + K.f(v.g, K.r(176, 146, 160, 46, 'fc', 8) + K.t(256, 165, 'para probar causa:', 's') + K.t(256, 182, 'experimento con control', 's to'));
    };
    // Dos estudios: uno lo pagó quien vende.
    const interes = (v, K) => {
      const hoja = (x, tono) => K.r(x, 12, 120, 72, 'fc', 8) + K.l(x + 16, 46, x + 104, 46, 'ls') + K.l(x + 16, 72, x + 104, 72, 'ls') + K.c(x + 60, 59, 9, tono);
      let h = K.f(v.a, hoja(20, 'fG') + K.t(80, 34, 'estudio A', 's') + K.t(80, 63, '$', 's') + K.t(80, 100, 'lo pagó quien vende', 's tf'));
      h += K.f(v.b, K.r(70, 110, 200, 24, 'ff', 8) + K.t(170, 127, 'conflicto de interés', 's'));
      h += K.f(v.c, hoja(200, 'fo') + K.t(260, 34, 'estudio B', 's') + K.t(260, 100, 'lo pagó una universidad', 's to'));
      h += K.f(v.d, K.c(84, 150, 4, 'fo') + K.t(96, 154, '¿cuántos casos?', 's', 'start'));
      h += K.f(v.e, K.c(84, 170, 4, 'fo') + K.t(96, 174, '¿cómo se escogieron?', 's', 'start'));
      return h + K.f(v.g, K.c(84, 190, 4, 'fo') + K.t(96, 194, '¿se repitió? ¿quién pagó?', 's', 'start'));
    };
    // Tres trampas al leer datos.
    const erroresEv = (v, K) => {
      let h = K.l(8, 66, 332, 66, 'ls') + K.l(8, 140, 332, 140, 'ls');
      h += K.f(v.a, K.t(14, 22, '«a mi tío le funcionó»', 's tf', 'start'));
      let gente = '';
      for (let i = 0; i < 16; i++) gente += K.c(22 + i * 14, 44, 5, i ? 'fc' : 'fo');
      h += K.f(v.b, gente + K.t(290, 48, '¿y los demás?', 's'));
      h += K.f(v.c, K.t(14, 86, '«9 de cada 10 clientes felices»', 's tf', 'start'));
      let fieles = '', idos = '';
      for (let i = 0; i < 10; i++) fieles += K.c(22 + i * 14, 106, 5, i < 9 ? 'fo' : 'fc');
      for (let i = 0; i < 11; i++) idos += K.c(190 + i * 13, 106, 5, 'fn d');
      h += K.f(v.d, fieles + idos + K.t(86, 130, 'los que siguen comprando', 's') + K.t(255, 130, 'los que se fueron', 's tm'));
      h += K.f(v.e, K.t(14, 160, '«está probado: salió un estudio»', 's tf', 'start'));
      let muro = '';
      for (let i = 0; i < 8; i++) muro += K.r(200 + (i % 4) * 30, 170 + Math.floor(i / 4) * 16, 28, 14, 'fo', 2);
      return h + K.f(v.g, K.r(20, 174, 40, 20, 'fg', 3) + K.t(100, 188, 'uno solo', 's') + muro + K.t(259, 216, 'muchos que coinciden', 's to'));
    };
    // «Tu turno»: la barra del grupo control.
    const barrasControl = (v, K) => {
      const c = R(v.c);
      let h = K.l(20, 120, 210, 120, 'lm') + K.r(40, 120 - c, 60, c, 'fg', 3) + K.r(130, 56, 60, 64, 'fo', 3) + K.t(70, 136, 'control', 's') + K.t(160, 136, 'con jarabe', 's');
      h += K.t(70, Math.max(14, 114 - c), c, 's tg') + K.t(160, 50, '64', 's to');
      return h + K.t(272, 62, `64 − ${c}`, 'b') + K.t(272, 86, `= ${64 - c} puntos`, 's tg');
    };

    xpDetalla('icf-cn-cts-3', {
      luego: {
        'Desde cero: qué es una evidencia': [['Paso a paso: opinión o afirmación que se puede medir',
          xpMira('dibujo', 'Primero separa **opinión** de **afirmación que se puede medir**. Después pregunta qué tan fuerte es la prueba.', { dib: escalera, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 208 }, [
            ['Una opinión dice un gusto o un valor: no hay con qué medirla.', { a: 1 }],
            ['Una afirmación sobre el mundo sí se puede poner a prueba midiendo.', { b: 1 }],
            ['Pero no toda prueba pesa igual. Mira la escalera, de menos a más.', {}],
            ['Un testimonio: le pasó a una persona. Pudo ser casualidad.', { c: 1 }],
            ['Cien testimonios siguen sin compararse con nadie: suben poco.', { d: 1 }],
            ['Un experimento con grupo de comparación sube mucho: descarta la casualidad.', { e: 1 }],
            ['Lo más sólido: muchos estudios distintos que llegan a lo mismo.', { g: 1 }],
          ], 'Opinión: gusto. Afirmación: se puede medir. Es más sólida si compara grupos y si muchos estudios coinciden.'),
          xpHaz('hoja', 'Pon al margen qué es cada frase.', { modo: 'margen', rotulos: ['opinión', 'afirmación sin prueba', 'afirmación con evidencia'], meta: [1, 0, 2], paras: [['«Este jabón mata microbios», dice la etiqueta, sin mostrar datos'], ['«El olor a lavanda es el más agradable»'], ['«En 200 manos lavadas hubo menos bacterias que en 200 sin lavar»']], pista: 'Pregunta si se puede medir y, si se puede, si alguien mostró la medición.' }, 'El gusto no se mide; la etiqueta afirma sin datos; el conteo en dos grupos sí es evidencia.')]],
        'Testimonio y prueba': [['Paso a paso: placebo y grupo control',
          xpMira('dibujo', 'El **grupo control** recibe un **placebo**: una pastilla sin medicina. Sin él no se sabe cuánto hace el remedio.', { dib: control, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
            ['Sin tomar nada, parte de la gente mejora sola: el cuerpo se defiende.', { a: 1 }],
            ['Otros mejoran por esperar mejorar. Eso es el efecto placebo.', { b: 1 }],
            ['Y solo una parte mejora por lo que el remedio hace de verdad.', { c: 1 }],
            ['Grupo control: el que recibe el placebo. Muestra cuántos mejoran sin remedio.', { d: 1 }],
            ['La diferencia entre los dos grupos es el efecto real: 25 puntos.', { e: 1 }, '$70 - 45 = 25$'],
            ['Sin grupo control verías 70 de 100 y creerías que todo es por el remedio.', {}],
          ], 'Grupo control: recibe placebo y sirve de comparación. Efecto real = grupo con remedio − grupo control.'),
          xpHaz('dibujo', 'Con un jarabe mejoran **64 de cada 100**. Mueve la barra del **grupo control** hasta que el efecto real del jarabe sea de **12 puntos**.', { dib: barrasControl, v: { c: 20 }, metas: { c: 52 }, alto: 200,
            manijas: [{ k: 'c', min: 0, max: 100, paso: 4, et: 'mejoran con placebo (de cada 100)' }], pista: 'El efecto real es la resta entre los dos grupos: busca qué número, restado de 64, deja 12.' }, '$64 - 52 = 12$: de los 64 que mejoran, 52 habrían mejorado igual sin el jarabe.')]],
        'Un buen experimento': [['Paso a paso: la muestra, bien o mal escogida',
          simMira('cts-muestra', 'Casi nunca se puede preguntar a todos. Se toma una **muestra**, y de cómo se escoja depende el resultado.', { n: 5, m: 0 }, [
            ['Población: todos los que interesan. Aquí, un pueblo de 100; hacen ejercicio 40.', {}],
            ['Muestra: los pocos a quienes de verdad se les pregunta.', {}],
            ['Si solo preguntas a la salida del gimnasio, sale 80 %: muestra sesgada.', { n: 10 }],
            ['Sesgada quiere decir torcida: deja por fuera a un tipo de gente.', {}],
            ['Al azar, cualquiera puede salir. Pero con 5 personas manda la suerte.', { m: 1, n: 5 }],
            ['Con 50 escogidos al azar, el resultado se acerca al 40 % real.', { n: 50 }],
            ['Dos condiciones, entonces: escoger al azar y con suficientes casos.', {}],
          ], 'Muestra sesgada: escogida de un solo lado. Buena muestra: al azar y con suficientes casos.'),
          simHaz('cts-muestra', 'Consigue una **muestra** cuyo resultado quede a **5 puntos o menos** del 40 % real. Puedes cambiar **cuántos** y **cómo** se escogen.',
            { v: { n: 10, m: 0 }, hasta: c => c.m === 1 && c.err <= 5, sol: { m: 1, n: 30 },
              predice: { q: 'En la fila del gimnasio, ¿preguntar a más gente arregla el resultado?', ops: ['Sí: con más gente siempre mejora', 'No: sigue torcido', 'Sí, si responden rápido'], bien: 1,
                porque: 'Una muestra sesgada no se arregla con tamaño: primero al azar, después suficientes casos.' } },
            'Al azar y con 25 personas o más, la muestra ya se parece al pueblo; en la fila, nunca.')]],
        'Más difícil: ir juntos no es causar': [
          ['Paso a paso: correlación no es causa',
            xpMira('dibujo', '**Correlación**: dos cosas cambian juntas. **Causa**: una produce la otra. La primera no prueba la segunda.', { dib: correla, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 200 }, [
              ['Entre niños de primaria, los de pie más grande leen mejor. Es un dato real.', { a: 1 }],
              ['Dos cosas que suben o bajan juntas tienen una correlación.', { b: 1 }],
              ['¿El pie grande hace leer mejor? Esa flecha no está probada.', { c: 1 }],
              ['Hay algo detrás: la edad. Los mayores tienen más pie y más años de práctica.', { d: 1 }],
              ['A veces ni eso: con pocos datos, dos cosas van juntas por casualidad.', { e: 1 }],
              ['Para afirmar una causa hay que cambiar una sola cosa y comparar grupos.', { g: 1 }],
            ], 'Correlación no es causa: puede haber una causa común o casualidad. La causa se prueba con un experimento.'),
            simHaz('cts-juntos', 'En esta playa, helados y quemaduras suben juntos. Baja las **quemaduras** a **12 o menos** por día.',
              { v: { s: 8, p: 1 }, hasta: c => c.q <= 12, sol: { s: 4 },
                predice: { q: 'Helados y quemaduras suben juntos. ¿Qué baja las quemaduras?', ops: ['Prohibir la venta de helados', 'Menos horas de sol fuerte', 'Vender helados más pequeños'], bien: 1,
                  porque: 'Van juntos porque el sol causa los dos; quitar el helado no cambia las quemaduras.' } },
              'Cambiar una cosa y mirar la otra: así se descubre cuál es la causa y cuál solo la acompaña.')],
          ['Paso a paso: casos por cada cien y azar',
            xpMira('dibujo', 'Una diferencia entre dos grupos puede ser **real** o puro **azar**. El tamaño de los grupos ayuda a decidir.', { dib: azar, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
              ['Con un remedio mejoran 11 de 20 personas; con placebo, 10 de 20.', { a: 1 }],
              ['En casos por cada cien: 55 y 50. Cinco puntos, pero una sola persona.', { b: 1 }, '$55 - 50 = 5$'],
              ['Una persona de diferencia aparece sola, como 6 caras en 10 monedas.', { c: 1 }],
              ['Eso es el azar: diferencias pequeñas que salen sin ninguna causa.', {}],
              ['Ahora con 2 000 por grupo: mejoran 1 100 y 1 000.', { d: 1 }],
              ['Los mismos 5 puntos ya son 100 personas: difícil que sea pura suerte.', { e: 1 }],
              ['Por eso se piden grupos grandes y que el estudio se repita.', {}],
            ], 'Pasa a casos por cada cien y resta. Diferencia pequeña en grupos pequeños: puede ser azar.'),
            simHaz('cts-riesgo', 'A tiene **8 casos de 50**. Arma un grupo **B de 200 personas** que corra el **mismo riesgo** que A.',
              { v: { n1: 50, c1: 8, n2: 100, c2: 8 }, mueve: ['n2', 'c2'], hasta: (c, v) => v.n2 === 200 && c.igual, sol: { n2: 200, c2: 32 },
                predice: { q: 'A y B tienen 8 casos cada uno. ¿Corren el mismo riesgo?', ops: ['Sí: 8 y 8 son iguales', 'No: depende del tamaño del grupo', 'No se puede saber nunca'], bien: 1,
                  porque: 'El riesgo es casos entre personas: 8 de 50 son 16 por cada 100; 8 de 100, solo 8.' } },
              '8 de 50 son 16 por cada 100; en 200 personas, $16 \\times 2 = 32$ casos dan el mismo riesgo.')],
          ['Paso a paso: quién lo dice y quién paga',
            xpMira('dibujo', 'Importa **quién** hizo el estudio. Hay **conflicto de interés** cuando al autor le conviene un resultado.', { dib: interes, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 204 }, [
              ['Dos estudios dicen que una bebida mejora la memoria. Uno lo pagó la marca.', { a: 1 }],
              ['Conflicto de interés: quien hace o paga el estudio gana si sale bien.', { b: 1 }],
              ['Eso no lo vuelve falso. Obliga a mirarlo con más cuidado y a pedir los datos.', {}],
              ['Si otro grupo, sin nada que ganar, encuentra lo mismo, la confianza sube.', { c: 1 }],
              ['Ante cualquier dato, primera pregunta: ¿cuántos casos hubo?', { d: 1 }],
              ['Segunda: ¿cómo se escogieron? ¿Al azar, o solo los que convenían?', { e: 1 }],
              ['Tercera: ¿alguien más lo repitió?, ¿y quién lo pagó?', { g: 1 }],
            ], 'Conflicto de interés: al autor le conviene el resultado. No lo anula, pero pide datos y repetición.'),
            xpHaz('hoja', 'Toca los **dos** casos en que hay **conflicto de interés**.', { modo: 'toca', meta: [0, 2], paras: [['Una fábrica de gaseosas paga un estudio sobre azúcar y salud'], ['Un hospital público compara dos vendajes que no fabrica'], ['Un vendedor de filtros mide el agua de sus posibles clientes'], ['Dos universidades repiten por separado la misma medición']], pista: 'Pregunta en cada caso si quien mide gana algo cuando el resultado sale de cierta manera.' }, 'A la fábrica y al vendedor les conviene un resultado: sus datos piden una mirada más cuidadosa.')],
          ['Errores comunes al leer evidencia',
            xpMira('dibujo', 'Antes del final, **tres trampas** al leer una noticia o un anuncio que trae datos.', { dib: erroresEv, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 224 }, [
              ['Error 1: tomar un caso suelto como prueba. «A mi tío le funcionó».', { a: 1 }],
              ['Un caso no dice qué les pasó a los demás, ni qué habría pasado sin eso.', { b: 1 }],
              ['Error 2: creer en «9 de cada 10» sin mirar a quién se le preguntó.', { c: 1 }],
              ['Si solo responden los que siguen comprando, la muestra está sesgada.', { d: 1 }],
              ['Error 3: dar por cerrado un tema porque salió en un estudio.', { e: 1 }],
              ['Un estudio es un ladrillo. La confianza llega cuando muchos coinciden.', { g: 1 }],
              ['Tampoco vale decir «no sirve jamás»: solo «no hay evidencia de que sirva».', {}],
            ], 'Un caso no prueba, una muestra escogida engaña y un solo estudio no cierra un tema.'),
            xpHaz('hoja', 'Toca las **dos** conclusiones bien sacadas.', { modo: 'toca', meta: [1, 2], paras: [['Mi vecina dejó el pan y adelgazó; entonces el pan engorda a todos'], ['Un estudio con 40 personas no basta: conviene esperar a que se repita'], ['La encuesta fue solo a clientes fieles; no dice qué opinan los demás'], ['Un experimento no halló efecto; entonces es imposible que sirva']], pista: 'Desconfía de «todos» e «imposible»: mira cuántos casos hubo y a quién se le preguntó.' }, 'Una buena conclusión dice hasta dónde llegan los datos: ni un caso prueba, ni un estudio lo cierra.')],
        ],
      },
      practica: {
        'Paso a paso: opinión o afirmación que se puede medir': ['cts-escalera-prueba'],
        'Paso a paso: placebo y grupo control': ['cts-mejoran-solos'],
        'Un buen experimento': ['cts-arma-ensayo'],
        'Paso a paso: la muestra, bien o mal escogida': ['cts-faltan-callados'],
        'Paso a paso: correlación no es causa': ['cts-ranas-dengue'],
        'Paso a paso: casos por cada cien y azar': ['completa-solucion'],
        'Errores comunes al leer evidencia': ['caza-error'],
      },
      cierre: 'Un testimonio no es prueba: compara con un grupo control, escoge al azar, mira el tamaño y pregunta quién paga.',
    });
  }
}
