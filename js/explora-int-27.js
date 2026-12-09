// Cálculo Integral · explicación de int-27 «Presión de líquidos» (spec 2026-12-07-curso-calculo-integral). Intuición primero: la
// presión es el peso de la columna de líquido que hay encima (P = ρgh, desde la superficie); en una placa vertical no hay una sola
// presión, así que se parte en franjas horizontales y se integra; y el resultado es ρg por la profundidad del centro por el área.
// Los ejemplos no son los de los ejercicios. Agua con ρg = 10 kN/m³ (g = 10).
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const aguaX = (K, x0, x1, ys, yb) => K.r(x0, ys, x1 - x0, yb - ys, 'fh', 0) + K.l(x0, ys, x1, ys, 'la gr');
  const reglaX = (K, x, Y, d0, d1) => {
    let h = K.l(x, Y(d0), x, Y(d1), 'lm');
    for (let d = d0; d <= d1 + 1e-9; d += 1) h += K.l(x - 3, Y(d), x + 3, Y(d), 'lm') + K.t(x - 6, Y(d) + 4, `${d}${d === d0 ? ' m' : ''}`, 's tm', 'end');
    return h;
  };

  // 1 · la presión es el peso de la columna
  const Y1 = d => 40 + 22 * d;
  const columna = (v, K) => {
    let h = aguaX(K, 60, 236, Y1(0), Y1(8)) + K.l(60, Y1(8), 236, Y1(8), 'lm gr') + reglaX(K, 52, Y1, 0, 8)
      + K.f(v.col, K.r(140, Y1(0), 22, Y1(v.h) - Y1(0), 'fa', 0)) + K.r(140, Y1(v.h), 22, 6, 'fg', 0)
      + K.t(168, Y1(v.h) + 6, `${nm(v.h, 1)} m`, 's tm', 'start');
    h += K.f(v.kn, K.t(332, 18, '1 m³ de agua ≈ 10 kN', 's ta', 'end'));
    h += K.f(v.P, K.t(332, 36, `P = 10 · ${nm(v.h, 1)} = ${nm(10 * v.h, 0)} kPa`, 's to', 'end'));
    h += K.f(v.forma, aguaX(K, 270, 290, Y1(0), Y1(8)) + K.l(270, Y1(0) - 6, 270, Y1(8), 'lm') + K.l(290, Y1(0) - 6, 290, Y1(8), 'lm') + K.l(270, Y1(8), 290, Y1(8), 'lm')
      + K.r(272, Y1(v.h), 16, 6, 'fg', 0) + K.t(296, Y1(v.h) + 6, 'misma P', 's to', 'start'));
    return h;
  };
  const buzo = (v, K) => aguaX(K, 60, 300, Y1(0), Y1(8)) + reglaX(K, 52, Y1, 0, 8) + K.c(180, Y1(v.h), 8, 'fg')
    + K.t(196, Y1(v.h) + 4, `${nm(v.h, 1)} m`, 's tm', 'start') + K.t(8, 16, 'mar: ρg ≈ 10 kN/m³', 's ta', 'start');

  // 2 · franjas horizontales: compuerta de 3 m de ancho entre 1 m y 4 m
  const Y2 = d => 30 + 40 * d, X2 = u => 110 + 40 * u;
  const franjas = (v, K) => {
    let h = aguaX(K, 40, 316, Y2(0), Y2(4.5)) + reglaX(K, 34, Y2, 0, 4) + K.r(X2(0), Y2(1), X2(3) - X2(0), Y2(4) - Y2(1), 'fg', 0);
    let fl = '';
    for (let d = 1; d <= 4; d += 0.5) fl += K.ar(250 + 12 * d, Y2(d), 250, Y2(d), 'la');
    h += K.f(v.fl, fl + K.t(332, Y2(1) - 8, '10 kPa', 's ta', 'end') + K.t(332, Y2(4) + 16, '40 kPa', 's ta', 'end'));
    h += K.f(v.fr, K.r(X2(0), Y2(v.k) - 5, X2(3) - X2(0), 10, 'fo', 0) + K.t(X2(3) + 6, Y2(v.k) + 4, `h = ${nm(v.k, 1)}`, 's to', 'start'));
    h += K.f(v.ver, K.r(X2(1.3), Y2(1), 16, Y2(4) - Y2(1), 'ff', 0) + K.t(X2(1.5), Y2(1) - 6, 'de 10 a 40 kPa', 's tf'));
    if (v.n >= 1) { const n = Math.round(v.n); for (let i = 0; i < n; i++) h += K.l(X2(0), Y2(1 + 3 * i / n), X2(3), Y2(1 + 3 * i / n), 'lm'); }
    return h;
  };
  const Y2b = d => 30 + 40 * d;
  const compuerta = (v, K) => {
    let h = aguaX(K, 40, 316, Y2b(0), Y2b(3.4)) + reglaX(K, 34, Y2b, 0, 3) + K.r(130, Y2b(0), 80, Y2b(3) - Y2b(0), 'fg', 0);
    for (let i = 1; i < 6; i++) h += K.l(130, Y2b(i / 2), 210, Y2b(i / 2), 'lm');
    return h + K.t(216, Y2b(1.5), '2 m de ancho', 's tm', 'start') + K.t(332, 16, `tu fuerza: ${v.F} kN`, 's ta', 'end');
  };

  // 3 · la profundidad del centro: ventana de 3 m entre 1 m y 3 m
  const Y3 = d => 30 + 40 * d, X3 = u => 100 + 40 * u;
  const centro = (v, K) => {
    let h = aguaX(K, 40, 316, Y3(0), Y3(4.2)) + reglaX(K, 34, Y3, 0, 4);
    h += K.f(1 - v.tri, K.r(X3(0), Y3(1), X3(3) - X3(0), Y3(3) - Y3(1), 'fg', 0));
    h += K.f(v.tri, K.p([[X3(1.5), Y3(1)], [X3(3), Y3(4)], [X3(0), Y3(4)]], 'fg') + K.l(40, Y3(3), 316, Y3(3), 'lo gr d') + K.t(332, Y3(3) - 6, 'centro: a 2/3', 's to', 'end'));
    h += K.f(v.lin * (1 - v.tri), K.l(40, Y3(2), 316, Y3(2), 'lo gr d') + K.t(332, Y3(2) - 6, '20 kPa en toda el área', 's to', 'end'));
    h += K.f(v.cen * (1 - v.tri), K.c(X3(1.5), Y3(2), 5, 'fo'));
    h += K.f(v.bordes, K.t(X3(3) + 8, Y3(1) + 4, 'borde: 60 kN', 's tf', 'start') + K.t(X3(3) + 8, Y3(3) + 4, 'borde: 180 kN', 's tf', 'start'));
    return h;
  };
  const Y3b = d => 30 + 28 * d;
  const placa = (v, K) => aguaX(K, 40, 300, Y3b(0), Y3b(7)) + reglaX(K, 34, Y3b, 0, 7) + K.r(130, Y3b(2), 56, Y3b(6) - Y3b(2), 'fg', 0)
    + K.l(40, Y3b(v.h), 300, Y3b(v.h), 'lo gr d') + K.t(196, Y3b(4) + 4, '2 m de ancho', 's tm', 'start') + K.t(332, 16, `h = ${nm(v.h, 1)} m`, 's tm', 'end');

  // Problema: la escotilla del tanque
  const Y5 = d => 40 + 30 * d;
  const F5 = d => 10 * 1 * (d + 0.5);
  const escotilla = (v, K) => aguaX(K, 60, 280, Y5(0), Y5(6)) + reglaX(K, 52, Y5, 0, 6) + K.r(155, Y5(v.d), 30, 30, F5(v.d) > 25 ? 'ff' : 'fg', 2)
    + K.t(196, Y5(v.d) + 6, `borde a ${nm(v.d, 1)} m`, 's tm', 'start') + K.t(8, 18, 'el cerrojo aguanta 25 kN', 's ta', 'start')
    + K.t(332, 18, `F = ${nm(F5(v.d), 1)} kN`, `s ${F5(v.d) > 25 ? 'tf' : 'tm'}`, 'end');

  xpLec('int-27', [
    ['La presión y la profundidad',
      xpMira('dibujo', 'La presión del agua es el **peso** de la columna que hay encima.', { dib: columna, v: { h: 2, col: 0, kn: 0, P: 0, forma: 0 }, alto: 232 }, [
        ['Bajo el agua, todo lo de encima pesa. Mira un cuadrito de 1 m² a cierta profundidad.', {}],
        ['Encima tiene una columna de agua: a 2 m de hondo, 2 m³ que se apoyan en ese metro cuadrado.', { col: 1 }],
        ['Un metro cúbico de agua pesa unos 9.8 kN; con g = 10 lo redondeamos a 10 kN.', { kn: 1 }, '$\\rho g \\approx 10\\ \\text{kN/m}^3$'],
        ['A 2 m la presión es 20 kPa. A 5 m la columna crece y la presión sube a 50 kPa.', { P: 1, h: 5 }, '$P = \\rho g\\,h$'],
        ['La forma del recipiente no importa: en un tubo angosto, a 5 m, la presión es la misma.', { forma: 1 }],
      ], 'La presión a la profundidad $h$ es $P = \\rho g\\,h$, con $h$ medida desde la superficie.'),
      xpHaz('dibujo', 'Un buzo baja en el mar ($\\rho g \\approx 10$ kN/m³). Arrástralo hasta donde el agua le hace una presión de **60 kPa**.', {
        dib: buzo, v: { h: 0 }, metas: { h: 6 }, alto: 232,
        manijas: [{ k: 'h', min: 0, max: 8, paso: 0.5, en: v => [180, Y1(v.h)], de: (x, y) => (y - 40) / 22 }],
        lee: v => `$P = 10 \\cdot ${v.h} = ${10 * v.h}$ kPa`,
        dice: v => (v.h === 6 ? 'Eso: 10 · 6 = 60 kPa, a 6 m bajo la superficie.' : `A ${nm(v.h, 1)} m la presión es ${nm(10 * v.h, 0)} kPa.`) },
        '$h = \\tfrac{60}{10} = 6$ m bajo la superficie.')],
    ['Franjas horizontales',
      xpMira('dibujo', 'En una placa **vertical** la presión cambia con la profundidad: hay que partirla.', { dib: franjas, v: { fl: 0, fr: 0, k: 1.5, ver: 0, n: 0 }, alto: 226 }, [
        ['Una compuerta vertical de 3 m de ancho, entre 1 m y 4 m de profundidad.', {}],
        ['Arriba la presión es de 10 kPa y abajo de 40 kPa: no hay una sola P para multiplicar.', { fl: 1 }],
        ['Una franja horizontal está toda a la misma profundidad h: en ella la presión sí es una sola.', { fr: 1 }],
        ['Su fuerza es presión por área: ρg·h por su ancho w y su alto Δh.', { k: 3 }, '$\\Delta F = \\rho g\\,h\\,w(h)\\,\\Delta h$'],
        ['Una franja vertical no sirve: va de poca a mucha presión, igual que la compuerta entera.', { fr: 0, ver: 1 }],
        ['Con franjas horizontales cada vez más finas, la suma se vuelve una integral.', { ver: 0, n: 12 }, '$F = \\int_a^b \\rho g\\,h\\,w(h)\\,dh$'],
      ], 'La fuerza sobre una placa vertical es $F = \\int_a^b \\rho g\\,h\\,w(h)\\,dh$, con franjas horizontales.'),
      xpHaz('dibujo', 'Una compuerta de 2 m de ancho va de la superficie a 3 m de profundidad ($\\rho g = 10$). Sube la barra hasta la **fuerza** del agua, en kN.', {
        dib: compuerta, v: { F: 0 }, metas: { F: 90 }, alto: 246,
        manijas: [{ k: 'F', min: 0, max: 200, paso: 10, et: 'fuerza en kN' }],
        lee: v => `Tu valor: $F = ${v.F}$ kN`,
        dice: v => (v.F === 90 ? 'Eso: cada franja soporta 10·h·2 dh, y de 0 a 3 suman 90 kN.' : 'Integra 10·h·2 de 0 a 3: la profundidad de cada franja por su ancho.') },
        '$F = \\int_0^3 10\\,h \\cdot 2\\,dh = 10h^2\\big|_0^3 = 90$ kN.')],
    ['La profundidad del centro',
      xpMira('dibujo', 'La integral da lo mismo que la presión **del centro** por el área.', { dib: centro, v: { lin: 0, cen: 0, bordes: 0, tri: 0 }, alto: 210 }, [
        ['Una ventana de 3 m de ancho entre 1 m y 3 m de profundidad. Con franjas, F = 120 kN.', {}, '$F = \\int_1^3 10\\,h \\cdot 3\\,dh = 120$ kN'],
        ['¿Qué presión, en toda el área, daría lo mismo? 120 kN entre 6 m² son 20 kPa: la de 2 m.', { lin: 1 }],
        ['Esos 2 m son justo la profundidad del centro de la ventana.', { cen: 1 }, '$F = \\rho g\\,\\bar h\\,A$'],
        ['Con el borde de arriba saldrían 60 kN y con el de abajo 180: uno se queda corto, el otro se pasa.', { bordes: 1 }],
        ['Si la placa es más ancha abajo, su centro baja: en un triángulo con la punta arriba, está a 2/3.', { bordes: 0, tri: 1 }],
      ], '$F = \\rho g\\,\\bar h\\,A$, con $\\bar h$ la profundidad del centro de la placa, no la de un borde.'),
      xpHaz('dibujo', 'Una placa de 2 m de ancho va de 2 m a 6 m de profundidad. Arrastra la línea a la profundidad $\\bar h$ con la que $F = \\rho g\\,\\bar h\\,A$.', {
        dib: placa, v: { h: 0 }, metas: { h: 4 }, alto: 236,
        manijas: [{ k: 'h', min: 0, max: 7, paso: 0.5, en: v => [290, Y3b(v.h)], de: (x, y) => (y - 30) / 28 }],
        lee: v => `$\\rho g\\,h\\,A = 10 \\cdot ${v.h} \\cdot 8 = ${80 * v.h}$ kN`,
        dice: v => (v.h === 4 ? 'Eso: el centro está a 4 m y F = 10 · 4 · 8 = 320 kN.' : v.h === 2 || v.h === 6 ? 'Esa es la profundidad de un borde; busca la del centro.' : 'Busca el punto medio de la placa: es un rectángulo.') },
        'En un rectángulo el centro está a la mitad: $\\bar h = 4$ m, y $F = 10 \\cdot 4 \\cdot 8 = 320$ kN.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un tanque tiene en la pared una escotilla cuadrada de 1 m de lado; su cerrojo aguanta **25 kN**. Arrástrala a la mayor profundidad que resiste.', {
        dib: escotilla, v: { d: 0 }, metas: { d: 2 }, alto: 232,
        manijas: [{ k: 'd', min: 0, max: 5, paso: 0.5, en: v => [170, Y5(v.d + 0.5)], de: (x, y) => (y - 40) / 30 - 0.5 }],
        lee: v => `$F = 10 \\cdot ${v.d + 0.5} \\cdot 1 = ${F5(v.d)}$ kN`,
        dice: v => (v.d === 2 ? 'Eso: con el borde a 2 m, el centro está a 2.5 m y F = 25 kN, justo el límite.' : F5(v.d) > 25 ? 'Ahí el cerrojo no aguanta: súbela.' : 'Aún aguanta: puede bajar más.') },
        'Con el borde de arriba a $d$, el centro está a $d + 0.5$ y $F = 10(d + 0.5) = 25$ da $d = 2$ m.')],
  ], 'La presión es $\\rho g h$; sobre una placa vertical se suman franjas horizontales: $F = \\int \\rho g\\,h\\,w(h)\\,dh = \\rho g\\,\\bar h\\,A$.');
}
