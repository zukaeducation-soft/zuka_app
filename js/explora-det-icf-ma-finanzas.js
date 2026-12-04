// Lecciones muy detalladas del mundo «icf-ma-finanzas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Se
// supone que no se sabe casi nada de porcentajes ni de créditos: primero el porcentaje de una cantidad de plata, luego capital,
// tasa, período e interés (y, en la lección 2, contado, crédito y cuota); después de cada idea, un «Paso a paso» con cada cuenta
// escrita y un «Tu turno» sobre el dibujo, y un capítulo de errores comunes donde el error se ve en la escena. Los ejercicios van
// intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios y de la explicación que ya estaba.
// Ojo: explora-ma-finanzas.js (que carga después) cambia pasos por su texto y mete un paso tras la primera explicación ('^'):
// ninguna frase de aquí repite las claves que busca, y la primera explicación de cada lección presenta a quien sale en ese paso.
{
  const lim = x => Math.max(0, Math.min(1, x)), R = Math.round, n2 = x => Math.round(x * 100) / 100;
  const P = x => String(n2(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');      // en pantalla: 80 000
  const N = x => String(n2(x)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');    // en TeX: 80\,000
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const haz = (texto, o, idea) => xpHaz('dibujo', texto, o, idea);
  const asaV = (k, x, y0, u, min, max, paso, base = 0) => ({ k, min, max, paso, cara: 'v', en: v => [x, y0 - (v[k] - base) * u], de: (px, y) => base + (y0 - y) / u });
  const asaH = (k, y, x0, u, min, max, paso, base = 0) => ({ k, min, max, paso, cara: 'h', en: v => [x0 + (v[k] - base) * u, y], de: px => base + (px - x0) / u });

  // El porcentaje de una cantidad, en pedazos: la barra es el 100 % partida en diez; abajo, cada pedazo con su cuenta.
  const piezas = (total, fin) => (v, K) => {
    const d = total / 10, u = total / 100, m = total / 20;
    let h = K.t(170, 22, `${P(total)} pesos = 100 %`, 'ta');
    for (let i = 0; i < 10; i++) h += K.r(20 + 30 * i, 34, 28, 30, 'fc', 3);
    h += K.f(v.a, K.r(20, 34, 28, 30, 'fa', 3) + K.t(34, 54, '10 %', 's'));
    h += K.f(v.b, K.l(23, 30, 23, 68, 'lg gr'));
    h += K.f(v.c, K.r(50, 34, 14, 30, 'fg', 3));
    h += K.f(v.d, K.cota(20, 76, 64, 76, '15 %', 'tg'));
    const fila = (f, y, et, cuenta, nota, cls = 'ta') => K.f(f, K.t(22, y, et, `b ${cls}`, 'start') + K.t(84, y, cuenta, 's', 'start') + K.t(326, y, nota, 's tm', 'end'));
    h += fila(v.a, 116, '10 %', `${P(total)} → ${P(d)}`, 'corre el punto');
    h += fila(v.b, 140, '1 %', `${P(d)} → ${P(u)}`, 'otra vez');
    h += fila(v.c, 164, '5 %', `${P(d)} ÷ 2 = ${P(m)}`, 'mitad del 10 %', 'tg');
    h += fila(v.d, 188, '15 %', `${P(d)} + ${P(m)} = ${P(d + m)}`, '10 % y 5 %', 'tg');
    return h + fila(v.e, 212, fin[0], fin[1], fin[2], 'to');
  };

  // ============================================================================================ 1 · interés simple y compuesto
  // Arma el 12 % con bloques de 10 % y de 1 %.
  const arma = (v, K) => {
    const tot = 35000 * v.a + 3500 * v.b;
    let h = K.l(40, 170, 300, 170, 'lm') + K.t(170, 22, `${P(tot)} pesos`, 'b ta') + K.t(170, 40, `${R(v.a * 10 + v.b)} % de 350 000`, 's tm');
    for (let i = 0; i < v.a; i++) h += K.r(70, 146 - 24 * i, 60, 23, 'fa', 3) + K.t(100, 162 - 24 * i, '35 000', 's');
    for (let i = 0; i < v.b; i++) h += K.r(210, 158 - 12 * i, 60, 11, 'fg', 2);
    return h + K.t(100, 190, 'bloques de 10 %', 's tm') + K.t(240, 190, 'bloques de 1 %', 's tm') + K.t(240, 205, '3 500 cada uno', 's tm');
  };
  // Capital, tasa, período e interés: 750 000 pesos al 4 % mensual durante 3 meses.
  const periodo = (v, K) => {
    let h = K.f(v.c, K.r(14, 60, 92, 56, 'fa', 4) + K.t(60, 93, '750 000', 'b') + K.t(60, 134, 'capital', 's ta'));
    h += K.f(v.t, VV.chip(220, 26, 'tasa: 4 % mensual', 'fg'));
    h += K.f(v.p, K.t(220, 54, 'período: 1 mes', 's tm'));
    for (let i = 0; i < 3; i++) {
      const x = 128 + i * 66;
      h += K.f(lim(v.n - i), K.r(x, 66, 58, 44, 'fc', 4) + K.t(x + 29, 80, `mes ${i + 1}`, 's tm') + K.c(x + 29, 98, 9, 'fG') + K.t(x + 29, 126, '30 000', 's tg'));
    }
    h += K.f(v.s, K.cota(128, 146, 320, 146, 'interés: 90 000', 'tg'));
    return h + K.f(v.f, K.t(170, 196, 'se devuelven 840 000', 'b to'));
  };
  // Monedas de un mes: la barra del interés total, con una raya por mes.
  const monedas = (v, K) => {
    const y = i => 180 - i * 1.6;
    let h = K.l(130, 180, 230, 180, 'lm') + K.l(140, 180, 140, 30, 'lm');
    for (let i = 0; i <= 90; i += 45) h += K.t(132, y(i) + 4, i, 's tm', 'end');
    for (let i = 9; i <= 90; i += 9) h += K.l(214, y(i), 222, y(i), 'lm');
    h += K.r(150, y(v.i), 60, 180 - y(v.i), 'fg', 3) + K.t(270, 60, `${P(v.i * 1000)}`, 'b tg') + K.t(270, 80, 'de interés', 's tm');
    return h + K.t(270, 120, '1 raya = 1 mes', 's tm') + K.t(60, 196, 'miles de pesos', 's tm', 'start');
  };
  // Interés simple con cada cuenta: 360 000 al 3 % mensual, 8 meses.
  const simple = (v, K) => {
    let h = K.f(v.d, K.r(14, 60, 96, 70, 'fa', 4) + K.t(62, 99, '360 000', 'b') + K.t(62, 150, '3 % mensual', 's tm') + K.t(62, 168, '8 meses', 's tm'));
    h += K.f(v.u, K.t(220, 22, '1 % = 3 600', 's tm'));
    h += K.f(v.m, K.t(220, 42, '3 % = 10 800 por mes', 's tg'));
    for (let i = 0; i < 8; i++) h += K.f(lim(v.n - i), K.r(126 + (i % 4) * 50, 58 + Math.floor(i / 4) * 40, 46, 34, 'fg', 3) + K.t(149 + (i % 4) * 50, 80 + Math.floor(i / 4) * 40, '10 800', 's'));
    h += K.f(lim(v.n - 7), K.cota(126, 150, 322, 150, '8 · 10 800 = 86 400', 'tg'));
    return h + K.f(v.f, K.t(170, 196, 'total: 446 400 pesos', 'b to') + K.l(30, 182, 310, 182, 'lm'));
  };
  // La torre del préstamo: se arma un mes y la torre pone los cuatro.
  const torre = (v, K) => {
    let h = K.l(20, 200, 320, 200, 'lm') + K.r(40, 200 - 2 * v.i, 60, 2 * v.i, 'fg', 2) + K.t(70, 214, 'un mes', 's tm');
    h += K.r(180, 172, 100, 28, 'fa', 3) + K.t(230, 191, '650 000', 's');
    for (let k = 0; k < 4; k++) h += K.r(180, 172 - 2 * v.i * (k + 1), 100, 2 * v.i, 'fg', 2) + (v.i > 4 ? K.l(180, 172 - 2 * v.i * (k + 1), 280, 172 - 2 * v.i * (k + 1), 'lm') : '');
    return h + K.t(230, 160 - 8 * v.i, `${P(650000 + 4000 * v.i)}`, 'b') + K.t(70, 30, `${v.i} 000 al mes`, 's tg');
  };
  // Compuesto año por año: 600 000 al 5 % anual. Lo de antes (azul) y lo nuevo (oro).
  const SAL = [600000, 630000, 661500, 694575], cY = s => 180 - (s - 560000) * 0.0012;
  const comp = (v, K) => {
    let h = K.l(16, 180, 324, 180, 'lm') + K.t(18, 198, 'cortada en 560 000', 's tm', 'start');
    SAL.forEach((s, i) => {
      const x = 30 + i * 78, prev = i ? SAL[i - 1] : s;
      h += K.f(i ? lim(v.k - i + 1) : 1, K.r(x, cY(prev), 56, 180 - cY(prev), 'fa', 3) + (i ? K.r(x, cY(s), 56, cY(prev) - cY(s), 'fg', 3) : '') +
        K.t(x + 28, cY(s) - 8, P(s), 's b') + K.t(x + 28, 172, i ? `año ${i}` : 'hoy', 's tm'));
    });
    h += K.f(v.i, K.t(186, cY(661500) + 24, '+31 500', 's tg') + K.t(108, cY(630000) + 24, '+30 000', 's tg') + K.l(30, cY(600000), 324, cY(600000), 'la d'));
    return h + K.f(v.f, VV.chip(118, 26, '· 1.05 cada año', 'fg'));
  };
  // Dos años compuestos al 25 %.
  const bY = s => 190 - (s - 1000) * 0.15;
  const veinticinco = (v, K) => {
    let h = K.l(16, 190, 324, 190, 'lm') + K.t(18, 206, 'miles de pesos, cortada en 1 000', 's tm', 'start');
    [[40, 1200, 'hoy'], [140, v.a, 'año 1'], [240, v.b, 'año 2']].forEach(([x, s, et]) => {
      h += K.r(x, bY(s), 60, 190 - bY(s), x === 40 ? 'fa' : 'fg', 4) + K.t(x + 30, 182, et, 's tm') + K.t(x + 30, bY(s) - 18, P(s), 's b');
    });
    return h;
  };
  // La tasa y el período: 2 400 000 al 1.5 % mensual durante 2 años.
  const tasa = (v, K) => {
    let h = K.f(v.d, K.t(170, 20, '2 400 000 al 1.5 % mensual', 'ta') + K.t(170, 40, 'durante 2 años', 's tm'));
    for (let i = 0; i < 24; i++) {
      const x = 22 + (i % 12) * 25, y = 56 + Math.floor(i / 12) * 34;
      h += K.r(x, y, 22, 28, 'fc', 3) + K.f(lim(v.n - i), K.r(x, y, 22, 28, 'fa', 3) + K.t(x + 11, y + 19, i + 1, 's'));
    }
    h += K.f(v.p, K.t(170, 144, '24 · 1.5 % = 36 %', 'b tg'));
    h += K.f(v.i, K.t(170, 168, 'interés: 864 000 pesos', 's to'));
    return h + K.f(v.x, K.l(22, 70, 72, 70, 'lf gr') + K.t(170, 194, 'con 2 en vez de 24: solo 3 %', 's tf'));
  };
  // La cinta de los trimestres sobre un plazo de 30 meses.
  const cinta = (v, K) => {
    const X = m => 30 + m * 8;
    let h = K.l(X(0), 140, X(36), 140, 'lm');
    for (let m = 0; m <= 36; m += 3) h += K.l(X(m), 136, X(m), 144, 'lm');
    [[0, '0'], [12, '1 año'], [24, '2 años']].forEach(([m, t]) => { h += K.t(X(m), 162, t, 's tm'); });
    h += K.l(X(30), 40, X(30), 150, 'lf d') + K.t(X(30), 34, 'fin del plazo', 's tf');
    for (let i = 0; i < v.n; i++) h += K.r(X(3 * i) + 1, 90, 22, 30, 'fg', 3) + K.t(X(3 * i) + 12, 110, '4', 's');
    return h + K.t(170, 196, `${v.n} trimestres: ${4 * v.n} %`, 'b ta');
  };
  // Errores: la barra que crece igual (así no) y la que crece cada vez más (así sí). 2 000 000 al 20 % compuesto.
  const MAL = [2000, 2400, 2800, 3200], BIEN = [2000, 2400, 2880, 3456], eY = s => 172 - (s - 1600) * 0.07;
  const errores = (v, K) => {
    let h = K.l(16, 172, 324, 172, 'lm') + K.t(18, 204, 'miles de pesos', 's tm', 'start') + K.t(110, 20, 'así no', 's tf') + K.t(230, 20, 'así sí', 's to');
    for (let i = 0; i < 4; i++) {
      const x = 34 + i * 76, ver = i ? lim(v.k - i + 1) : 1;
      h += K.t(x + 27, 188, i ? `año ${i}` : 'hoy', 's tm');
      h += K.f(ver * (i < 2 ? 1 : v.w), K.r(x, eY(MAL[i]), 26, 172 - eY(MAL[i]), 'ff d', 2) + (i ? K.t(x + 13, eY(MAL[i]) - 6, `+${MAL[i] - MAL[i - 1]}`, 's tf') : ''));
      h += K.f(ver * (i < 2 ? 1 : v.r), K.r(x + 28, eY(BIEN[i]), 26, 172 - eY(BIEN[i]), 'fo', 2) + (i ? K.t(x + 41, eY(BIEN[i]) - 18, `+${BIEN[i] - BIEN[i - 1]}`, 's to') : ''));
    }
    h += K.f(lim(v.k - 2) * v.r, K.l(262, eY(3200), 262, eY(3456), 'lf gr') + K.t(320, eY(3330), '256', 's tf', 'end'));
    return h + K.f(v.e, VV.chip(170, 46, 'por 1.2, no por 20', 'ff'));
  };
  // La barra de Laura (gris, rayada) y la buena: 3 000 000 al 10 % compuesto.
  const lY = s => 190 - (s - 2800) * 0.15;
  const laura = (v, K) => {
    let h = K.l(16, 190, 324, 190, 'lm') + K.t(18, 206, 'miles de pesos, cortada en 2 800', 's tm', 'start');
    h += K.r(30, lY(3000), 60, 190 - lY(3000), 'fa', 3) + K.t(60, lY(3000) - 8, '3 000', 's b') + K.t(60, 182, 'hoy', 's tm');
    h += K.r(120, lY(3300), 60, 190 - lY(3300), 'fg', 3) + K.t(150, lY(3300) - 8, '3 300', 's b') + K.t(150, 182, 'año 1', 's tm');
    h += K.r(212, lY(3600), 44, 190 - lY(3600), 'fn d', 3) + K.t(234, lY(3600) - 8, 'Laura', 's tm');
    return h + K.r(262, lY(v.b), 56, 190 - lY(v.b), 'fg', 3) + K.t(290, lY(v.b) - 22, P(v.b), 's b') + K.t(262, 182, 'año 2', 's tm');
  };

  xpDetalla('icf-ma-finanzas-1', {
    antes: [
      ['Desde cero: el porcentaje de una cantidad',
        mira('Mateo quiere ahorrar. Antes, lo básico: sacar el **porcentaje** de una cantidad de plata, por ejemplo de 80 000 pesos.', piezas(80000, ['12 %', '8 000 + 800 + 800 = 9 600', '10 % y dos de 1 %']), { a: 0, b: 0, c: 0, d: 0, e: 0 }, 222, [
          ['Mateo tiene 80 000 pesos: esa cantidad completa es el 100 %.', {}],
          ['El 10 % es una de diez partes iguales: se corre el punto un lugar a la izquierda.', { a: 1 }, '$80\\,000 \\div 10 = 8\\,000$'],
          ['El 1 % es la décima parte del 10 %: otra vez se corre el punto.', { b: 1 }, '$8\\,000 \\div 10 = 800$'],
          ['El 5 % es la mitad del 10 %.', { c: 1 }, '$8\\,000 \\div 2 = 4\\,000$'],
          ['Para el 15 % se juntan dos pedazos: el 10 % y el 5 %.', { d: 1 }, '$8\\,000 + 4\\,000 = 12\\,000$'],
          ['Y el 12 % es el 10 % más dos veces el 1 %.', { e: 1 }, '$8\\,000 + 800 + 800 = 9\\,600$'],
        ], 'El 10 % se saca corriendo el punto; el 1 %, otra vez; los demás porcentajes se arman con esos pedazos.'),
        haz('Arma el **12 %** de **350 000** pesos: sube la pila de bloques de 10 % y la de bloques de 1 %.', {
          dib: arma, v: { a: 0, b: 0 }, alto: 214, metas: { a: 1, b: 2 },
          manijas: [asaV('a', 100, 170, 24, 0, 3, 1), asaV('b', 240, 170, 12, 0, 9, 1)],
          lee: v => `$${v.a} \\cdot 35\\,000 + ${v.b} \\cdot 3\\,500 = ${N(35000 * v.a + 3500 * v.b)}$`,
          dice: v => (v.a === 1 && v.b === 2 ? 'Eso: 10 % más 2 % son 42 000 pesos.' : v.a * 10 + v.b > 12 ? 'Te pasaste del 12 %.' : v.a === 0 ? 'Empieza por el 10 %: corre el punto en 350 000.' : ''),
          pista: 'Un bloque grande es el 10 %; cada bloque chico, el 1 %. Junta los que sumen 12 %.' },
        '12 % = 10 % + 1 % + 1 %: 35 000 + 3 500 + 3 500 = 42 000 pesos.')],
      ['Desde cero: período y tiempo',
        mira('Cuatro palabras que salen siempre: **capital**, **tasa**, **período** e **interés**. Velas con plata de verdad, en pesos.', periodo, { c: 0, t: 0, p: 0, n: 0, s: 0, f: 0 }, 206, [
          ['Se prestan 750 000 pesos: esa plata prestada es el capital.', { c: 1 }],
          ['La tasa dice 4 % mensual: cada mes se cobra el 4 % del capital.', { t: 1 }, '$4 \\cdot 7\\,500 = 30\\,000$'],
          ['El período es el mes: la unidad de tiempo en que se cobra la tasa.', { p: 1 }],
          ['El préstamo dura 3 meses: caben tres períodos.', { n: 3 }],
          ['El interés total junta los tres pedazos.', { s: 1 }, '$3 \\cdot 30\\,000 = 90\\,000$'],
          ['Al final se devuelve el capital más el interés.', { f: 1 }, '$750\\,000 + 90\\,000 = 840\\,000$'],
        ], 'La tasa viene con su período; el interés de un período se repite tantas veces como períodos quepan.'),
        haz('Se prestan **900 000** pesos al **1 %** mensual durante **7** meses. Sube la barra hasta el **interés total**.', {
          dib: monedas, v: { i: 0 }, alto: 206, metas: { i: 63 },
          manijas: [asaV('i', 180, 180, 1.6, 0, 90, 3)],
          lee: v => `$${N(v.i * 1000)} \\div 9\\,000 = ${n2(v.i / 9)}\\text{ meses}$`,
          dice: v => (v.i === 63 ? 'Siete meses de 9 000 pesos: 63 000 de interés.' : v.i === 9 ? 'Eso es un solo mes.' : v.i === 0 ? 'Saca el 1 % de 900 000 y piensa en cuántos meses.' : ''),
          pista: 'El 1 % se saca corriendo el punto dos lugares. Luego cuenta los meses.' },
        '1 % de 900 000 = 9 000 por mes; en 7 meses, 63 000 pesos.')],
    ],
    luego: {
      'Simple: suma lo mismo': [['Paso a paso: el interés simple, cuenta por cuenta',
        mira('Un ejemplo completo con **cada cuenta escrita**. Así se ordena cualquier problema de interés simple.', simple, { d: 0, u: 0, m: 0, n: 0, f: 0 }, 206, [
          ['Datos: 360 000 pesos al 3 % mensual simple durante 8 meses.', { d: 1 }],
          ['Primero el 1 %: se corre el punto dos lugares.', { u: 1 }, '$360\\,000 \\div 100 = 3\\,600$'],
          ['El 3 % son tres veces eso: es el interés de un mes.', { m: 1 }, '$3 \\cdot 3\\,600 = 10\\,800$'],
          ['Con interés simple cada mes cobra lo mismo: ocho bloques iguales.', { n: 8 }, '$8 \\cdot 10\\,800 = 86\\,400$'],
          ['Lo que se paga al final es capital más interés.', { f: 1 }, '$360\\,000 + 86\\,400 = 446\\,400$'],
        ], 'Interés simple: el interés de un período por el número de períodos; al final, capital más interés.'),
        haz('Se prestan **650 000** pesos al **2 %** mensual simple durante **4** meses. Sube el bloque de **un mes**: la torre pone los cuatro sola.', {
          dib: torre, v: { i: 0 }, alto: 222, metas: { i: 13 },
          manijas: [asaV('i', 70, 200, 2, 0, 20, 1)],
          lee: v => `$650\\,000 + 4 \\cdot ${N(v.i * 1000)} = ${N(650000 + 4000 * v.i)}$`,
          dice: v => (v.i === 13 ? 'Eso: 13 000 por mes, 52 000 en cuatro meses.' : v.i === 2 ? 'Ese 2 es la tasa, no el interés: es el 2 % de 650 000.' : v.i === 0 ? 'Halla el 1 % de 650 000 y piensa en el 2 %.' : ''),
          pista: 'El 1 % de 650 000 se saca corriendo el punto; el 2 % es el doble.' },
        '2 % de 650 000 = 13 000 al mes; en 4 meses, 52 000: se deben 702 000 pesos.')]],
      'Compuesto: multiplica': [['Paso a paso: el compuesto, año por año',
        mira('Ahora el compuesto, **año por año**: cada año se saca el porcentaje de **lo que ya hay**.', comp, { k: 0, i: 0, f: 0 }, 206, [
          ['Se ahorran 600 000 pesos al 5 % anual compuesto.', {}],
          ['Año 1: el 5 % de 600 000 son 30 000. Quedan 630 000.', { k: 1 }, '$600\\,000 \\cdot 1.05 = 630\\,000$'],
          ['Año 2: el 5 % se saca de 630 000, no de 600 000.', { k: 2 }, '$630\\,000 \\cdot 1.05 = 661\\,500$'],
          ['Por eso el interés del año 2 es 31 500: un poco más que el del año 1.', { i: 1 }],
          ['Año 3: otra vez por 1.05, sobre lo que ya hay.', { k: 3 }, '$661\\,500 \\cdot 1.05 = 694\\,575$'],
          ['En corto: 600 000 por 1.05 tres veces.', { f: 1 }, '$600\\,000 \\cdot 1.05^3 = 694\\,575$'],
        ], 'Compuesto: cada año se multiplica por 1 más la tasa; el interés crece porque la base crece.'),
        haz('Se ahorran **1 200 000** pesos al **25 %** anual compuesto. Sube la barra del año 1 y después la del año 2.', {
          dib: veinticinco, v: { a: 1200, b: 1200 }, alto: 214,
          manijas: [asaV('a', 170, 190, 0.15, 1200, 2000, 25, 1000), asaV('b', 270, 190, 0.15, 1200, 2000, 25, 1000)],
          cumple: v => v.a === 1500 && v.b === 1875, sol: { a: 1500, b: 1875 },
          lee: v => `$1\\,200\\,000 \\to ${N(v.a * 1000)} \\to ${N(v.b * 1000)}$`,
          dice: v => (v.a === 1500 && v.b === 1875 ? 'Eso: el año 2 gana 375 000, más que el año 1.' : v.a === 1500 && v.b === 1800 ? 'Sumaste 300 000 otra vez: el año 2 gana el 25 % de 1 500 000.' : v.a === 1200 ? 'El 25 % es la cuarta parte: empieza por el año 1.' : ''),
          pista: 'El año 2 saca la cuarta parte de lo que había al cerrar el año 1, no de lo de hoy.' },
        '1 200 000 · 1.25 = 1 500 000 y 1 500 000 · 1.25 = 1 875 000 pesos.')]],
      'El mismo periodo': [['Paso a paso: tasa y período',
        mira('Antes de multiplicar, **pasa el tiempo a los períodos de la tasa**. Mira un crédito a dos años con tasa mensual.', tasa, { d: 0, n: 0, p: 0, i: 0, x: 0 }, 204, [
          ['Un crédito de 2 400 000 pesos cobra 1.5 % mensual simple durante 2 años.', { d: 1 }],
          ['La tasa es mensual, así que el tiempo se cuenta en meses.', { n: 12 }],
          ['Dos años son 24 meses: caben 24 períodos.', { n: 24 }, '$2 \\cdot 12 = 24$'],
          ['Cada mes suma 1.5 %: en total, 36 %.', { p: 1 }, '$24 \\cdot 1.5\\,\\% = 36\\,\\%$'],
          ['Y el 36 % de 2 400 000 es el interés.', { i: 1 }, '$0.36 \\cdot 2\\,400\\,000 = 864\\,000$'],
          ['Usar 2 en vez de 24 daría solo 3 %: un error enorme.', { x: 1 }],
        ], 'Cuenta cuántos períodos de la tasa caben en el tiempo; luego multiplica.'),
        haz('Un crédito cobra **4 %** trimestral simple durante **2 años y medio**. Corre la cinta hasta cubrir ese tiempo en **trimestres**.', {
          dib: cinta, v: { n: 1 }, alto: 206, metas: { n: 10 },
          manijas: [{ k: 'n', min: 1, max: 12, paso: 1, cara: 'h', en: v => [30 + 24 * v.n, 105], de: x => (x - 30) / 24 }],
          lee: v => `$${v.n} \\cdot 4\\,\\% = ${4 * v.n}\\,\\%$`,
          dice: v => (v.n === 10 ? 'Diez trimestres: en total se cobra el 40 %.' : v.n === 2 || v.n === 3 ? 'Eso son años: la tasa cuenta trimestres.' : v.n < 10 ? 'La cinta aún no llega al final del plazo.' : 'Te pasaste del plazo.'),
          pista: 'Un trimestre son 3 meses. Pasa los 2 años y medio a meses primero.' },
        '2 años y medio = 30 meses = 10 trimestres: 10 · 4 % = 40 %.')]],
      'Más difícil: ¿cuándo se duplica?': [['Errores comunes con el interés',
        mira('Dos **errores comunes**. Míralos en la escena: la barra que crece igual y la que crece cada vez más.', errores, { k: 0, w: 0, r: 0, e: 0 }, 214, [
          ['Error típico: tratar el compuesto como si sumara siempre lo mismo.', {}],
          ['Con 2 000 000 al 20 % compuesto, el año 1 da igual en las dos cuentas.', { k: 1 }, '$2\\,000\\,000 \\cdot 1.2 = 2\\,400\\,000$'],
          ['Así no: sumar otra vez 400 000, como si fuera simple.', { k: 2, w: 1 }],
          ['Así sí: el 20 % de 2 400 000, que son 480 000.', { r: 1 }, '$2\\,400\\,000 \\cdot 1.2 = 2\\,880\\,000$'],
          ['Al año 3 la brecha ya es de 256 000 pesos, y sigue creciendo.', { k: 3 }, '$3\\,456\\,000 - 3\\,200\\,000 = 256\\,000$'],
          ['Otro error: multiplicar por 20 y no por 0.20.', { e: 1 }, '$20\\,\\% = 0.20$'],
        ], 'En compuesto cada año gana sobre el saldo nuevo, y el porcentaje se escribe como decimal.'),
        haz('Laura calculó **3 000 000** de pesos al **10 %** anual compuesto sumando 300 000 cada año. Su barra del año 2 va rayada: sube la buena.', {
          dib: laura, v: { b: 3000 }, alto: 214, metas: { b: 3630 },
          manijas: [asaV('b', 290, 190, 0.15, 3000, 3900, 30, 2800)],
          lee: v => `$${N(v.b * 1000)} - 3\\,300\\,000 = ${N((v.b - 3300) * 1000)}$`,
          dice: v => (v.b === 3630 ? 'Eso: 330 000 de interés en el año 2, no 300 000.' : v.b === 3600 ? 'Esa es la cuenta de Laura: el año 2 gana el 10 % de 3 300 000.' : v.b === 3000 ? 'El año 2 parte de lo que había al cerrar el año 1.' : ''),
          pista: 'Saca el 10 % del saldo del año 1 y súmaselo.' },
        'Año 2: 3 300 000 · 1.1 = 3 630 000 pesos; Laura se quedó corta en 30 000.')]],
    },
    practica: {
      'Paso a paso: el compuesto, año por año': ['base-del-interes', 'libreta-borrosa'],
      'Paso a paso: tasa y período': ['calendario-tasas'],
      'Más difícil: ¿cuándo se duplica?': ['semilla-doble'],
      'Errores comunes con el interés': ['cruce-alcancias'],
      'Así lo pregunta el examen': ['completa-solucion', 'caza-error'],
    },
  });

  // ============================================================================================ 2 · descuentos, IVA y cuotas
  // Una chaqueta de 120 000 con 15 % de descuento: la tijera corta la barra.
  const tijera = (v, K) => {
    const X = m => 20 + m * 2.5;
    let h = K.r(X(0), 50, X(v.p) - X(0), 40, 'fa', 3) + K.r(X(v.p), 50, X(120) - X(v.p), 40, 'ff', 3);
    h += K.t(X(0), 40, '0', 's tm') + K.t(X(120), 40, '120 000', 's tm', 'end');
    h += K.t((X(0) + X(v.p)) / 2, 116, `se paga ${P(v.p * 1000)}`, 's ta') + (v.p < 116 ? K.t((X(v.p) + X(120)) / 2, 140, `${P((120 - v.p) * 1000)}`, 's tf') : '');
    for (let m = 0; m <= 120; m += 12) h += K.l(X(m), 94, X(m), 100, 'lm');
    return h + K.t(170, 180, 'cada raya: 10 %', 's tm');
  };
  // Contado o crédito: una nevera de 1 800 000 o 12 cuotas de 175 000.
  const credito = (v, K) => {
    const u = 0.13;
    let h = K.f(v.a, K.t(20, 30, 'de contado', 's tm', 'start') + K.r(20, 38, 1800 * u, 30, 'fa', 3) + K.t(20 + 900 * u, 58, '1 800 000', 's'));
    h += K.f(lim(v.n), K.t(20, 98, 'a crédito', 's tm', 'start'));
    for (let i = 0; i < 12; i++) h += K.f(lim(v.n - i), K.r(20 + i * 175 * u, 106, 175 * u - 1.5, 30, 'fg', 2) + K.l(20 + (i + 0.5) * 175 * u, 140, 20 + (i + 0.5) * 175 * u, 146, 'lm'));
    h += K.f(lim(v.n - 11), K.t(170, 166, '12 cuotas de 175 000 = 2 100 000', 's tg'));
    h += K.f(v.d, K.l(20 + 1800 * u, 30, 20 + 1800 * u, 140, 'lf d') + K.cota(20 + 1800 * u, 186, 20 + 2100 * u, 186, '300 000', 'tf'));
    return h + K.f(v.e, VV.chip(110, 196, 'el precio del crédito', 'ff'));
  };
  // La bicicleta: el total a crédito, con una raya cada cuota de 150 000.
  const bici = (v, K) => {
    const X = m => 20 + m * 0.18;
    let h = K.t(20, 30, 'contado', 's tm', 'start') + K.r(X(0), 38, X(1100) - X(0), 30, 'fa', 3) + K.t(X(550), 58, '1 100 000', 's');
    h += K.t(20, 108, 'crédito', 's tm', 'start') + K.r(X(0), 116, X(v.t) - X(0), 30, 'fg', 3);
    for (let m = 150; m < v.t; m += 150) h += K.l(X(m), 116, X(m), 146, 'lm');
    h += K.l(X(1100), 30, X(1100), 156, 'la d');
    return h + K.t(170, 182, `${P(v.t * 1000)} pesos`, 'b tg') + K.t(170, 200, 'cada raya: una cuota', 's tm');
  };
  // Quitar el IVA: el total es el 119 %.
  const iva = (v, K) => {
    const u = 0.3;
    let h = K.f(v.a, K.t(170, 22, 'total con IVA: 833 000', 'b ta') + K.l(20, 30, 20 + 833 * u, 30, 'lm') + K.l(20 + 833 * u, 26, 20 + 833 * u, 34, 'lm'));
    h += K.f(v.b, K.r(20, 44, 700 * u, 34, 'fa', 3) + K.r(20 + 700 * u, 44, 133 * u, 34, 'fg', 3) + K.t(20 + 350 * u, 66, '100 %', 's') + K.t(20 + 766.5 * u, 66, '19 %', 's'));
    h += K.f(v.c, VV.flecha(250, 100, 90, 100, 'la gr', { fluye: true }) + K.t(170, 92, '÷ 1.19', 'ta') + K.t(20 + 350 * u, 126, 'base: 700 000', 'b ta'));
    h += K.f(v.d, K.t(20 + 766.5 * u, 126, 'IVA: 133 000', 's tg'));
    return h + K.f(v.e, VV.flecha(90, 156, 250, 156, 'lg gr', { fluye: true }) + K.t(170, 148, '· 1.19', 'tg') + K.t(170, 184, '700 000 · 1.19 = 833 000', 's to'));
  };
  // Un recibo de 952 000: la base y su IVA encima, contra la raya del total.
  const recibo = (v, K) => {
    const u = 0.3, X = m => 20 + m * u;
    let h = K.l(X(952), 30, X(952), 120, 'lf d') + K.t(X(952), 24, '952 000', 's tf', 'end');
    h += K.r(X(0), 56, X(v.b) - X(0), 36, 'fa', 3) + K.r(X(v.b), 56, 0.19 * v.b * u, 36, 'fg', 3);
    h += K.t((X(0) + X(v.b)) / 2, 79, `base ${P(v.b * 1000)}`, 's') + K.t(X(v.b) + 0.095 * v.b * u, 112, 'IVA', 's tg');
    return h + K.t(170, 160, `con IVA: ${P(R(v.b * 1190))}`, 'b ta');
  };
  // Descuento sobre el precio actual: 160 000, 25 % y luego 10 %.
  const actual = (v, K) => {
    const u = 1.8, fila = (y, total, queda, et) => K.r(20, y, queda * u, 28, 'fa', 3) + K.r(20 + queda * u, y, (total - queda) * u, 28, 'ff d', 3) + K.t(20 + queda * u / 2, y + 19, et, 's');
    let h = K.f(v.a, K.r(20, 30, 160 * u, 28, 'fa', 3) + K.t(164, 49, '160 000', 's') + K.t(20, 22, 'precio', 's tm', 'start'));
    h += K.f(v.b, fila(80, 160, 120, '120 000') + K.t(20, 72, 'menos 25 %: 40 000', 's tf', 'start'));
    h += K.f(v.c, K.l(20 + 120 * u, 66, 20 + 120 * u, 166, 'la d') + K.t(20, 122, '10 % de 120 000, no de 160 000', 's ta', 'start'));
    h += K.f(v.d, fila(130, 120, 108, '108 000'));
    return h + K.f(v.e, K.t(170, 190, 'rebaja total: 52 000, un 32.5 %', 'b to'));
  };
  // El morral: 50 000, 20 % y luego 30 %. La aguja marca el precio final.
  const morral = (v, K) => {
    const X = m => 20 + m * 5.6;
    let h = K.r(X(0), 40, X(50) - X(0), 30, 'fc', 3) + K.t(X(50), 32, '50 000', 's tm', 'end');
    h += K.r(X(0), 90, X(v.p) - X(0), 30, 'fa', 3) + K.l(X(v.p), 80, X(v.p), 130, 'lg gr');
    for (let m = 0; m <= 50; m += 5) h += K.l(X(m), 74, X(m), 80, 'lm');
    return h + K.t(170, 160, `precio final: ${P(v.p * 1000)}`, 'b ta') + K.t(170, 180, `${R(100 - 2 * v.p)} % menos`, 's tm');
  };
  // La cuota mes a mes: deuda de 1 500 000 al 2 % con abono fijo de 500 000.
  const cuota = (v, K) => {
    const u = 0.16, D = [1500, 1000, 500], I = [30, 20, 10];
    let h = K.t(20, 22, 'deuda', 's tm', 'start') + K.t(230, 22, 'cuota', 's tm', 'start');
    for (let m = 0; m < 3; m++) {
      const y = 34 + m * 50;
      h += K.f(m ? lim(v.k - m) : 1, K.r(20, y, D[m] * u, 24, 'fa', 3) + K.t(20 + D[m] * u / 2, y + 17, P(D[m] * 1000), 's') + K.t(20, y + 38, `mes ${m + 1}`, 's tm', 'start'));
      h += K.f(lim(v.k - m), K.r(230, y, I[m] * 1.2, 24, 'ff', 2) + K.r(230 + I[m] * 1.2, y, 50, 24, 'fg', 2) + K.t(320, y + 38, `${I[m]} 000 + 500 000`, 's', 'end'));
    }
    h += K.f(v.d, VV.flecha(250, 64, 200, 84, 'lg', { fluye: true }));
    return h + K.f(v.e, K.t(170, 196, 'la cuota baja porque la deuda baja', 's to'));
  };
  // La cuota del mes 2: abono fijo de 200 000 abajo e interés encima.
  const cuota2 = (v, K) => {
    let h = K.l(20, 190, 320, 190, 'lm') + K.t(20, 206, 'miles de pesos', 's tm', 'start');
    h += K.r(60, 150, 70, 40, 'fg', 3) + K.r(60, 150 - 24 * 3, 70, 24 * 3, 'ff', 3) + K.t(95, 70, '224', 's b') + K.t(95, 176, 'mes 1', 's tm');
    h += K.r(200, 150, 70, 40, 'fg', 3) + K.t(235, 174, 'abono', 's') + K.r(200, 150 - (v.c - 200) * 3, 70, (v.c - 200) * 3, 'ff', 3);
    return h + K.t(235, 140 - (v.c - 200) * 3, `${v.c}`, 's b') + K.t(300, 186, 'mes 2', 's tm', 'end');
  };
  // Errores: sumar descuentos (así no) contra multiplicarlos (así sí). 100 000 con 30 % y luego 10 %.
  const errPrecio = (v, K) => {
    const u = 2.8;
    let h = K.f(v.a, K.r(20, 26, 100 * u, 26, 'fc', 3) + K.t(170, 44, '100 000', 's') + K.t(20, 18, 'precio', 's tm', 'start'));
    h += K.f(v.w, K.r(20, 82, 60 * u, 26, 'ff d', 3) + K.t(20 + 30 * u, 100, '60 000', 's') + K.t(20, 74, 'así no: 30 + 10 = 40 %', 's tf', 'start'));
    h += K.f(v.r, K.r(20, 138, 70 * u, 26, 'fc', 3) + K.r(20, 138, 63 * u, 26, 'fo', 3) + K.t(20 + 31.5 * u, 156, '63 000', 's') + K.t(20, 130, 'así sí: 10 % de 70 000', 's to', 'start'));
    h += K.f(v.g, K.l(20 + 60 * u, 76, 20 + 60 * u, 170, 'lf d') + K.l(20 + 63 * u, 132, 20 + 63 * u, 170, 'lg d') + K.t(230, 190, 'diferencia: 3 000', 's tf'));
    return h + K.f(v.s, VV.chip(260, 112, '1.1 · 0.9 = 0.99', 'ff'));
  };
  // Sube 20 % y baja 20 %: la raya gris es el precio de antes.
  const subeBaja = (v, K) => {
    const X = m => 20 + (m - 250) * 1.6;
    let h = K.r(X(250), 50, X(v.p) - X(250), 34, 'fa', 3) + K.l(X(v.p), 40, X(v.p), 96, 'lg gr') + K.l(X(350), 30, X(350), 120, 'lm d') + K.t(X(350), 136, 'antes: 350 000', 's tm');
    for (let m = 250; m <= 430; m += 20) h += K.l(X(m), 88, X(m), 94, 'lm');
    return h + K.t(18, 44, 'cortada en 250 000', 's tm', 'start') + K.t(170, 170, `final: ${P(v.p * 1000)}`, 'b ta');
  };

  xpDetalla('icf-ma-finanzas-2', {
    antes: [
      ['Desde cero: el porcentaje de un precio',
        mira('En la tienda de doña Rosa todo se mide en porcentajes. Primero lo básico: sacar el **porcentaje** de un precio.', piezas(64000, ['paga', '64 000 − 9 600 = 54 400', 'con 15 % menos']), { a: 0, b: 0, c: 0, d: 0, e: 0 }, 222, [
          ['Unos audífonos cuestan 64 000 pesos: ese precio es el 100 %.', {}],
          ['El 10 %: se corre el punto un lugar a la izquierda.', { a: 1 }, '$64\\,000 \\div 10 = 6\\,400$'],
          ['El 1 % sale de correr el punto otra vez.', { b: 1 }, '$6\\,400 \\div 10 = 640$'],
          ['El 5 % es la mitad del 10 %.', { c: 1 }, '$6\\,400 \\div 2 = 3\\,200$'],
          ['El 15 % junta el 10 % y el 5 %.', { d: 1 }, '$6\\,400 + 3\\,200 = 9\\,600$'],
          ['Con un descuento del 15 % se pagan 54 400 pesos.', { e: 1 }, '$64\\,000 - 9\\,600 = 54\\,400$'],
        ], 'El 10 % se saca corriendo el punto; el 1 %, otra vez; los demás porcentajes se arman con esos pedazos.'),
        haz('Una chaqueta de **120 000** pesos tiene **15 %** de descuento. Corre la tijera hasta el precio que se paga.', {
          dib: tijera, v: { p: 120 }, alto: 192, metas: { p: 102 },
          manijas: [asaH('p', 70, 20, 2.5, 80, 120, 1)],
          lee: v => `$120\\,000 - ${N((120 - v.p) * 1000)} = ${N(v.p * 1000)}$`,
          dice: v => (v.p === 102 ? 'Eso: 18 000 de descuento, se pagan 102 000.' : v.p === 105 ? 'Restaste 15 000: el 15 % de 120 000 es más.' : v.p === 108 ? 'Eso es un descuento del 10 %; falta el 5 %.' : v.p === 120 ? 'Saca el 10 % y el 5 % de 120 000.' : ''),
          pista: 'Corre el punto para el 10 % y toma la mitad para el 5 %.' },
        '10 % = 12 000 y 5 % = 6 000: el descuento es 18 000 y se pagan 102 000.')],
      ['Desde cero: contado, crédito y cuota',
        mira('Dos maneras de pagar: **de contado**, todo hoy, o **a crédito**, en **cuotas**. Compáralas con una nevera.', credito, { a: 0, n: 0, d: 0, e: 0 }, 210, [
          ['Una nevera cuesta 1 800 000 pesos. De contado se paga todo hoy.', { a: 1 }],
          ['A crédito se paga por partes iguales, una cada mes: cada parte es una cuota.', { n: 4 }],
          ['Aquí son 12 cuotas de 175 000 pesos.', { n: 12 }, '$12 \\cdot 175\\,000 = 2\\,100\\,000$'],
          ['A crédito se paga más: la diferencia es el interés del crédito.', { d: 1 }, '$2\\,100\\,000 - 1\\,800\\,000 = 300\\,000$'],
          ['Ese extra es lo que cuesta no pagar todo de una vez.', { e: 1 }],
        ], 'Cuota: cada pago del crédito. Total a crédito = número de cuotas por su valor; lo que pasa del contado es interés.'),
        haz('Una bicicleta vale **1 100 000** pesos de contado o **8** cuotas de **150 000**. Corre la barra del crédito hasta lo que se paga en total.', {
          dib: bici, v: { t: 600 }, alto: 210, metas: { t: 1200 },
          manijas: [asaH('t', 131, 20, 0.18, 600, 1600, 50)],
          lee: v => `$${N(v.t * 1000)} \\div 150\\,000 = ${n2(v.t / 150)}\\text{ cuotas}$`,
          dice: v => (v.t === 1200 ? 'Eso: a crédito se pagan 100 000 pesos más.' : v.t === 1100 ? 'Ese es el precio de contado; el crédito suma 8 cuotas.' : v.t === 600 ? 'Multiplica el valor de la cuota por el número de cuotas.' : ''),
          pista: 'Cada raya de la barra es una cuota: cuenta hasta tener las que dice el plan.' },
        '8 · 150 000 = 1 200 000: el crédito cuesta 100 000 pesos más que el contado.')],
    ],
    luego: {
      'El IVA': [['Paso a paso: quitar el IVA de un recibo',
        mira('Paso a paso con **cada cuenta**: de un total que **ya trae IVA** se saca el precio sin IVA.', iva, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 196, [
          ['Un recibo dice: total con IVA del 19 %, 833 000 pesos.', { a: 1 }],
          ['Ese total es el 119 %: el precio base más su 19 %.', { b: 1 }],
          ['Para volver a la base se divide entre 1.19.', { c: 1 }, '$833\\,000 \\div 1.19 = 700\\,000$'],
          ['El IVA es lo que sobra del total.', { d: 1 }, '$833\\,000 - 700\\,000 = 133\\,000$'],
          ['Se comprueba al revés: 700 000 por 1.19 da 833 000.', { e: 1 }, '$700\\,000 \\cdot 1.19 = 833\\,000$'],
        ], 'Total con IVA ÷ 1.19 = base; el IVA es el total menos la base. Se comprueba multiplicando.'),
        haz('Un recibo con IVA del **19 %** suma **952 000** pesos. Corre la base: encima va su 19 %. Para cuando toque justo la raya.', {
          dib: recibo, v: { b: 700 }, alto: 176, metas: { b: 800 },
          manijas: [asaH('b', 74, 20, 0.3, 700, 860, 4)],
          lee: v => `$${N(v.b * 1000)} \\cdot 1.19 = ${N(R(v.b * 1190))}$`,
          dice: v => (v.b === 800 ? 'Eso: la base es 800 000 y el IVA, 152 000.' : v.b >= 768 && v.b <= 776 ? 'Quitaste el 19 % del total, pero el 19 % va sobre la base: te quedas corto.' : v.b < 800 ? 'Con su IVA todavía no llega a la raya.' : 'Con su IVA se pasa de la raya.'),
          pista: 'El total es el 119 % de la base: divide entre 1.19.' },
        '952 000 ÷ 1.19 = 800 000 pesos; el IVA es 152 000.')]],
      'Descuento sobre descuento': [['Paso a paso: un descuento sobre el precio actual',
        mira('Cada descuento se calcula sobre el **precio actual**, el que quedó después del anterior. Con cada cuenta escrita:', actual, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 200, [
          ['Unos zapatos de 160 000 pesos tienen 25 % de descuento.', { a: 1 }],
          ['El 25 % es la cuarta parte: 40 000. Quedan 120 000.', { b: 1 }, '$160\\,000 \\cdot 0.75 = 120\\,000$'],
          ['Luego viene otro 10 %: se saca del precio actual, 120 000.', { c: 1 }],
          ['El 10 % de 120 000 son 12 000: quedan 108 000.', { d: 1 }, '$120\\,000 \\cdot 0.9 = 108\\,000$'],
          ['En total se rebajan 52 000: un 32.5 %, no un 35 %.', { e: 1 }, '$0.75 \\cdot 0.9 = 0.675$'],
        ], 'El segundo descuento se saca de lo que quedó: se multiplican las partes que quedan.'),
        haz('Un morral de **50 000** pesos tiene **20 %** de descuento y después otro **30 %** sobre lo que queda. Corre la aguja al precio final.', {
          dib: morral, v: { p: 50 }, alto: 192, metas: { p: 28 },
          manijas: [asaH('p', 105, 20, 5.6, 20, 50, 1)],
          lee: v => `$50\\,000 \\to ${N(v.p * 1000)}$`,
          dice: v => (v.p === 28 ? 'Eso: 50 000, luego 40 000 y al final 28 000 pesos.' : v.p === 25 ? 'Sumaste 20 % y 30 %: el 30 % se saca de 40 000, no de 50 000.' : v.p === 40 ? 'Ese es el precio tras el primer descuento; falta el segundo.' : v.p === 50 ? 'Primero saca el 20 % de 50 000.' : ''),
          pista: 'Haz el primer descuento, mira cuánto quedó y saca el segundo de ahí.' },
        '50 000 · 0.8 = 40 000 y 40 000 · 0.7 = 28 000 pesos: un 44 % menos.')]],
      'La cuota': [['Paso a paso: la cuota, mes a mes',
        mira('Un crédito con **abono fijo**, mes a mes: la cuota es el interés de lo que se debe **más** el abono.', cuota, { k: 0, d: 0, e: 0 }, 206, [
          ['Se deben 1 500 000 pesos al 2 % mensual, con un abono fijo de 500 000.', {}],
          ['Mes 1: el 2 % de 1 500 000 son 30 000. La cuota es 530 000.', { k: 1 }, '$30\\,000 + 500\\,000 = 530\\,000$'],
          ['Solo el abono baja la deuda: quedan 1 000 000.', { d: 1 }, '$1\\,500\\,000 - 500\\,000 = 1\\,000\\,000$'],
          ['Mes 2: el interés se saca de lo que se debe ahora, 20 000.', { k: 2 }, '$0.02 \\cdot 1\\,000\\,000 = 20\\,000$'],
          ['Mes 3: 10 000 de interés, y con ese abono la deuda se acaba.', { k: 3 }, '$10\\,000 + 500\\,000 = 510\\,000$'],
          ['Cada cuota es menor porque la deuda va bajando.', { e: 1 }],
        ], 'Cuota = interés sobre la deuda de ese mes + abono; solo el abono baja la deuda.'),
        haz('Se deben **800 000** pesos al **3 %** mensual, con abono fijo de **200 000**. Sube la cuota del **mes 2**.', {
          dib: cuota2, v: { c: 200 }, alto: 214, metas: { c: 218 },
          manijas: [asaV('c', 235, 150, 3, 200, 240, 2, 200)],
          lee: v => `$${N(v.c * 1000)} = 200\\,000 + ${N((v.c - 200) * 1000)}$`,
          dice: v => (v.c === 218 ? 'Eso: el mes 2 cobra el 3 % de 600 000.' : v.c === 224 ? 'Ese es el interés del mes 1: la deuda ya bajó.' : v.c === 200 ? 'Primero mira cuánto se debe al empezar el mes 2.' : ''),
          pista: 'Al empezar el mes 2 ya se abonó una vez: el interés se saca de esa deuda.' },
        'Mes 2: se deben 600 000; el interés es 18 000 y la cuota, 218 000 pesos.')]],
      'Más difícil: descuento e IVA juntos': [['Errores comunes con los precios',
        mira('Dos **errores comunes** con los precios. En la escena se ve la barra de quien suma los porcentajes y la de quien no.', errPrecio, { a: 0, w: 0, r: 0, g: 0, s: 0 }, 200, [
          ['Error común: sumar dos descuentos seguidos.', {}],
          ['Una camisa de 100 000 pesos tiene 30 % y luego 10 % de descuento.', { a: 1 }],
          ['Así no: 30 + 10 = 40 %, y se pagarían 60 000.', { w: 1 }],
          ['Así sí: tras el 30 % quedan 70 000, y el 10 % es de 70 000.', { r: 1 }, '$70\\,000 \\cdot 0.9 = 63\\,000$'],
          ['La diferencia se ve: el descuento real es del 37 %, no del 40 %.', { g: 1 }, '$0.7 \\cdot 0.9 = 0.63$'],
          ['Otro error: subir 10 % y bajar 10 % no devuelve el precio.', { s: 1 }, '$1.1 \\cdot 0.9 = 0.99$'],
        ], 'Los porcentajes seguidos se multiplican; cada uno se saca del precio que hay en ese momento.'),
        haz('Un artículo de **350 000** pesos sube **20 %** y después baja **20 %**. La raya punteada es el precio de antes: corre la aguja al precio final.', {
          dib: subeBaja, v: { p: 300 }, alto: 186, metas: { p: 336 },
          manijas: [asaH('p', 67, 20, 1.6, 300, 430, 2, 250)],
          lee: v => `$${N(v.p * 1000)} \\div 350\\,000 = ${n2(v.p / 350)}$`,
          dice: v => (v.p === 336 ? 'Eso: 350 000, luego 420 000 y al final 336 000.' : v.p === 350 ? 'No vuelve al precio de antes: la bajada es el 20 % de 420 000.' : v.p === 420 ? 'Ese es el precio tras la subida; falta la bajada.' : v.p === 300 ? 'Sube el 20 % y luego baja el 20 % de lo que quedó.' : ''),
          pista: 'Multiplica por 1.2 y después por 0.8.' },
        '350 000 · 1.2 = 420 000 y 420 000 · 0.8 = 336 000: queda por debajo.')]],
    },
    practica: {
      'Desde cero: el multiplicador': ['lleva-paga'],
      'Paso a paso: quitar el IVA de un recibo': ['devuelve-iva'],
      'Paso a paso: un descuento sobre el precio actual': ['tijera-doble'],
      'Paso a paso: la cuota, mes a mes': ['plan-de-cuotas'],
      'Más difícil: descuento e IVA juntos': ['cajas-gemelas'],
      'Así lo pregunta el examen': ['completa-solucion', 'caza-error'],
    },
  });
}
