// Preuniversitario · pu-ct-1 «Sumar y restar por columnas» (Explora muy detallada, spec 2026-12-01-lecciones-detalladas): para quien
// casi no sabe nada. Piezas de 100, 10 y 1; llevar, prestar, comprobar y ubicar en la recta. Los ejercicios van intercalados.
// Los ejemplos no son los de los ejercicios.
{
  const R = Math.round, rango = n => Array.from({ length: Math.max(0, R(n)) }, (_, i) => i);
  // Tres columnas de piezas: centenas (cuadros), decenas (barras) y unidades (puntos).
  const piezas = (v, K) => {
    let h = K.t(170, 20, v.t || '', 'ta') + ['centenas', 'decenas', 'unidades'].map((n, i) => K.t([62, 172, 282][i], 42, n, 's tm')).join('');
    h += rango(v.c).map(i => K.r(18 + (i % 3) * 31, 52 + Math.floor(i / 3) * 31, 27, 27, 'fg', 3)).join('');
    h += rango(v.d).map(i => K.r(127 + (i % 10) * 9.2, 52 + Math.floor(i / 10) * 38, 6, 32, 'fa', 2)).join('');
    h += rango(v.u).map(i => K.c(250 + (i % 5) * 16, 59 + Math.floor(i / 5) * 18, 6, 'ff')).join('');
    h += K.l(116, 32, 116, 150, 'lm d') + K.l(228, 32, 228, 150, 'lm d');
    h += [v.c, v.d, v.u].map((n, i) => K.t([62, 172, 282][i], 162, R(n), 'b')).join('');
    return h + K.t(170, 188, v.r || '', 'b tg');
  };
  // Cuenta en vertical: a y b en columnas C, D y U. v.k = columnas del resultado que ya se ven (desde la derecha);
  // v.m2, v.m1, v.m0: lo que se anota arriba de las centenas, decenas y unidades (lo que se lleva o lo que queda al prestar).
  const CX = [140, 190, 240];
  const cuenta = (a, b, res, sg) => (v, K) => {
    const col = (s, y, cls) => String(s).padStart(3, ' ').split('').map((c, i) => (c === ' ' ? '' : K.t(CX[i], y, c, cls))).join('');
    let h = K.t(170, 18, v.t || '', 'ta') + ['C', 'D', 'U'].map((n, i) => K.t(CX[i], 38, n, 's tm')).join('');
    const hi = R(v.hi);
    if (hi) h += K.r(CX[3 - hi] - 19, 44, 38, 128, 'fn', 10);
    h += [v.m2, v.m1, v.m0].map((m, i) => (m ? K.t(CX[i], 58, m, 'tf') : '')).join('');
    h += col(a, 88, 'B') + col(b, 122, 'B') + K.t(98, 122, sg, 'b') + K.l(86, 134, 266, 134);
    const r = String(res).padStart(3, ' ').split('');
    h += r.map((c, i) => (c !== ' ' && 3 - i <= R(v.k) ? K.t(CX[i], 164, c, 'B to') : '')).join('');
    return h + K.t(170, 194, v.n || '', 's tg');
  };
  const C0 = { t: '', hi: 0, k: 0, m2: '', m1: '', m0: '', n: '' };
  // Recta de 0 a 1000 con una ficha en v.p y, si v.de >= 0, el arco del salto desde v.de.
  const recta = (v, K) => {
    const X = n => 22 + n * 0.296;
    let h = K.t(170, 24, v.t || '', 'ta') + K.l(14, 110, 326, 110);
    for (let n = 0; n <= 1000; n += 100) h += K.l(X(n), n % 200 ? 106 : 102, X(n), n % 200 ? 114 : 118, 'lm') + (n % 200 ? '' : K.t(X(n), 136, n, 's tm'));
    if (v.de >= 0 && Math.abs(v.p - v.de) > 4) h += `<path class="xl lg" d="M${XPK.n(X(v.de))} 100 Q${XPK.n((X(v.de) + X(v.p)) / 2)} 44 ${XPK.n(X(v.p))} 100"/>`;
    return h + K.c(X(v.p), 110, 7, 'fa') + K.t(Math.max(30, Math.min(310, X(v.p))), 56, R(v.p), 'b') + K.t(170, 164, v.r || '', 'tg');
  };
  const P0 = { c: 0, d: 0, u: 0, t: '', r: '' };
  const mano = (c, d, u) => [c * 100 + d * 10 + u];

  xpLec('pu-ct-1', [
    ['Desde cero: contar con piezas',
      xpMira('dibujo', 'Empecemos desde cero: ¿cómo se cuentan muchas cosas? Armando **paquetes de diez**.', { dib: piezas, v: P0, alto: 200 }, [
        ['Cada punto es una cosa suelta, por ejemplo una moneda de 1 peso.', { u: 1, t: 'una suelta vale 1' }],
        ['Contamos: 1, 2, 3, hasta 9. En una sola columna caben nueve.', { u: 9, r: '9' }],
        ['Llega una más y son diez. Se amarran en un paquete: una **decena**.', { u: 0, d: 1, t: '10 sueltas = 1 decena', r: '10' }],
        ['Dos paquetes y tres sueltas son 23: veinte y tres.', { d: 2, u: 3, t: '2 decenas y 3 unidades', r: '23' }],
        ['Diez paquetes de diez forman un cuadro de cien: una **centena**.', { c: 1, d: 0, u: 0, t: '10 decenas = 1 centena', r: '100' }],
        ['Las sueltas también se llaman **unidades**. Es la misma palabra.', { c: 1, d: 4, u: 6, t: 'centena, decena y unidad', r: '146' }],
      ], 'Diez unidades hacen una decena, y diez decenas hacen una centena.'),
      xpHaz('casillas', 'Mira cuánto vale cada paquete y pon el número que se forma.',
        { filas: [{ tex: '$\\text{4 decenas}$', r: '40' }, { tex: '$\\text{3 centenas y 5 unidades}$', r: '305' }], fichas: ['4', '40', '305', '35', '350'], pista: 'Una decena vale diez y una centena vale cien.' },
        'Cuatro paquetes de diez son 40. Tres centenas y cinco sueltas son 305.')],
    ['El puesto de cada cifra',
      xpMira('dibujo', 'Un número se escribe con **cifras**, del 0 al 9. Lo importante es **dónde** está cada una.', { dib: piezas, v: { c: 3, d: 5, u: 2, t: '352', r: '' }, alto: 200 }, [
        ['En 352 hay tres cifras. Se leen de izquierda a derecha: 3, 5 y 2.', {}],
        ['La de la derecha cuenta unidades: aquí hay 2.', { r: '2 vale 2' }],
        ['La del medio cuenta decenas: 5 paquetes de diez valen 50.', { r: '5 vale 50' }],
        ['La de la izquierda cuenta centenas: 3 cuadros valen 300.', { r: '3 vale 300' }],
        ['Todo junto: 300 más 50 más 2 da 352.', { r: '300 + 50 + 2' }],
        ['Si no hay decenas, se escribe un 0 para guardar el puesto: 302.', { d: 0, t: '302', r: '300 + 0 + 2' }],
      ], 'La misma cifra vale distinto según el puesto. El 0 guarda un puesto vacío.'),
      xpHaz('dibujo', 'Arma el número **407** moviendo las centenas, las decenas y las unidades.', {
        dib: (v, K) => piezas({ ...v, t: 'arma el número', r: String(mano(v.c, v.d, v.u)[0]) }, K), v: { c: 0, d: 0, u: 0 }, metas: { c: 4, d: 0, u: 7 }, alto: 336,
        manijas: [{ k: 'c', min: 0, max: 9, paso: 1, et: 'centenas' }, { k: 'd', min: 0, max: 9, paso: 1, et: 'decenas' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'unidades' }],
        dice: v => `Llevas ${mano(v.c, v.d, v.u)[0]}.`, pista: 'El cero del medio dice que no hay ninguna decena.' }, '407 es 4 centenas, 0 decenas y 7 unidades.')],
    ['Paso a paso: armar y cambiar billetes',
      xpMira('dibujo', 'Con **dinero** pasa igual: un billete de 10 vale lo mismo que diez monedas de 1.', { dib: piezas, v: { c: 1, d: 3, u: 4, t: '134 pesos', r: '' }, alto: 200 }, [
        ['Tienes 134 pesos: un billete de 100, tres de 10 y cuatro monedas.', { r: '100 + 30 + 4' }],
        ['Cambias el billete de 100 por diez billetes de 10. No ganas ni pierdes.', { c: 0, d: 13, t: 'cambiamos 100 por diez de 10', r: '130 + 4' }],
        ['Siguen siendo 134, aunque ahora son trece billetes de 10.', { r: '134' }],
        ['Cambias uno de 10 por diez monedas. Ahora hay 14 monedas.', { d: 12, u: 14, t: 'cambiamos 10 por diez de 1', r: '120 + 14' }],
        ['Un número se puede armar de muchas maneras sin cambiar su valor.', { r: '134 en las tres formas' }],
      ], 'Cambiar una pieza por diez más pequeñas no cambia el total.'),
      xpHaz('casillas', 'Sin billetes de 100: ¿cuántos billetes de 10 faltan para completar cada número?',
        { filas: [{ tex: '$216 = \\square \\text{ de 10} + 6$', r: '21' }, { tex: '$140 = \\square \\text{ de 10}$', r: '14' }], fichas: ['21', '14', '2', '1', '4'], pista: 'Cada centena se vuelve diez billetes de 10.' },
        '216 son 21 billetes de 10 y 6 monedas. 140 son 14 billetes de 10.')],
    ['Sumar por columnas',
      xpMira('dibujo', '**Sumar** es juntar. Se juntan piezas del mismo tamaño: unidades con unidades.', { dib: cuenta(243, 135, 378, '+'), v: C0, alto: 205 }, [
        ['Escribimos 243 y debajo 135, cada cifra en su columna.', { t: '243 + 135' }],
        ['Empezamos por la derecha, las unidades: 3 más 5 da 8.', { hi: 1, k: 1, n: '3 + 5 = 8' }],
        ['Seguimos con las decenas: 4 más 3 da 7.', { hi: 2, k: 2, n: '4 + 3 = 7' }],
        ['Y por último las centenas: 2 más 1 da 3.', { hi: 3, k: 3, n: '2 + 1 = 3' }],
        ['El resultado se llama **suma** o total: 378.', { hi: 0, n: 'total: 378' }],
        ['Se alinea por la derecha: unidad debajo de unidad, nunca corrido.', { n: 'columnas ordenadas' }],
      ], 'Se suma columna por columna, empezando por las unidades de la derecha.'),
      xpHaz('casillas', 'Suma columna por columna y pon cada total.',
        { filas: [{ tex: '$52 + 36$', r: '88' }, { tex: '$614 + 205$', r: '819' }], fichas: ['88', '819', '78', '809', '864'], pista: 'Empieza por las unidades y no corras las cifras.' },
        '52 + 36 = 88 y 614 + 205 = 819.')],
    ['Paso a paso: llevar',
      xpMira('dibujo', '¿Y si una columna pasa de 9? Se **lleva**: diez unidades se vuelven una decena.', { dib: piezas, v: { c: 0, d: 7, u: 13, t: '46 + 37', r: '' }, alto: 200 }, [
        ['46 más 37: juntamos 7 decenas y 13 unidades.', { r: '6 + 7 = 13 unidades' }],
        ['13 no cabe en una sola cifra. Sacamos diez unidades.', { t: '13 unidades no caben' }],
        ['Esas diez forman una decena: quedan 3 unidades y 8 decenas.', { u: 3, d: 8, t: 'diez unidades = una decena', r: '8 decenas y 3' }],
        ['El resultado es 83. A eso se le dice «llevar una».', { r: '46 + 37 = 83' }],
      ], 'Cuando una columna llega a diez o más, diez piezas pasan como una a la columna de la izquierda.'),
      xpMira('dibujo', 'Ahora en la cuenta escrita, donde se puede llevar **dos veces**.', { dib: cuenta(268, 157, 425, '+'), v: C0, alto: 205 }, [
        ['268 más 157. Unidades: 8 más 7 da 15.', { t: '268 + 157', hi: 1, n: '8 + 7 = 15' }],
        ['Se escribe el 5 y la decena sube a la columna del medio.', { k: 1, m1: '1', n: 'escribo 5, llevo 1' }],
        ['Decenas: 6 más 5 más la 1 que llegó da 12.', { hi: 2, n: '6 + 5 + 1 = 12' }],
        ['Se escribe el 2 y una centena sube a la izquierda.', { k: 2, m2: '1', n: 'escribo 2, llevo 1' }],
        ['Centenas: 2 más 1 más la que llegó da 4.', { hi: 3, k: 3, n: '2 + 1 + 1 = 4' }],
        ['La suma es 425. Nunca olvides sumar lo que llevaste.', { hi: 0, n: 'total: 425' }],
      ], 'Se escribe la unidad de cada columna y lo que se lleva se suma en la siguiente.'),
      xpHaz('casillas', 'Suma con cuidado de lo que llevas.',
        { filas: [{ tex: '$29 + 45$', r: '74' }, { tex: '$187 + 236$', r: '423' }], fichas: ['74', '423', '64', '313', '414'], pista: 'Cuando una columna pase de nueve, anota la que llevas arriba de la siguiente.' },
        '29 + 45 = 74 y 187 + 236 = 423.')],
    ['Restar por columnas',
      xpMira('dibujo', '**Restar** es quitar. Se quita columna por columna, también desde la derecha.', { dib: cuenta(587, 243, 344, '−'), v: C0, alto: 205 }, [
        ['Tienes 587 y quitas 243. El de arriba es el que se tiene.', { t: '587 − 243' }],
        ['Unidades: a 7 le quitas 3 y quedan 4.', { hi: 1, k: 1, n: '7 − 3 = 4' }],
        ['Decenas: a 8 le quitas 4 y quedan 4.', { hi: 2, k: 2, n: '8 − 4 = 4' }],
        ['Centenas: a 5 le quitas 2 y quedan 3.', { hi: 3, k: 3, n: '5 − 2 = 3' }],
        ['Lo que queda se llama **resta** o diferencia: 344.', { hi: 0, n: 'quedan 344' }],
        ['El orden importa: se quita el de abajo al de arriba, nunca al revés.', { n: 'arriba menos abajo' }],
      ], 'Se resta columna por columna: la cifra de arriba menos la de abajo.'),
      xpHaz('casillas', 'Resta columna por columna.',
        { filas: [{ tex: '$78 - 35$', r: '43' }, { tex: '$695 - 421$', r: '274' }], fichas: ['43', '274', '113', '216', '33'], pista: 'La cifra de arriba menos la de abajo, de derecha a izquierda.' },
        '78 − 35 = 43 y 695 − 421 = 274.')],
    ['Paso a paso: prestar',
      xpMira('dibujo', '¿Y si arriba hay **menos** que abajo? Se **rompe** una decena en diez unidades.', { dib: piezas, v: { c: 0, d: 6, u: 3, t: '63 − 28', r: '' }, alto: 200 }, [
        ['63 menos 28. Hay 3 unidades y toca quitar 8: no alcanza.', { r: '3 es menos que 8' }],
        ['Rompemos una decena: se convierte en diez unidades.', { d: 5, u: 13, t: 'rompemos una decena', r: '5 decenas y 13' }],
        ['Ahora sí: a 13 le quitamos 8 y quedan 5.', { u: 5, r: '13 − 8 = 5' }],
        ['A las 5 decenas que quedaron les quitamos 2: quedan 3.', { d: 3, r: '5 − 2 = 3' }],
        ['Quedan 3 decenas y 5 unidades: 35. A esto se le dice «prestar».', { t: '63 − 28 = 35', r: '35' }],
      ], 'Si una columna no alcanza, se rompe una pieza de la columna de la izquierda.'),
      xpMira('dibujo', 'El caso difícil: la columna vecina está en **cero**. Hay que ir una columna más.', { dib: cuenta(305, 168, 137, '−'), v: C0, alto: 205 }, [
        ['305 menos 168. A 5 unidades no se les puede quitar 8.', { t: '305 − 168', hi: 1, n: '5 es menos que 8' }],
        ['Las decenas son 0: no hay nada que prestar. Vamos a las centenas.', { hi: 2, n: 'en las decenas no hay' }],
        ['Rompemos una centena: quedan 2 centenas y aparecen 10 decenas.', { m2: '2', m1: '10', n: '3 centenas → 2 y 10 decenas' }],
        ['Ahora rompemos una de esas decenas: quedan 9 y las unidades son 15.', { m1: '9', m0: '15', n: '10 decenas → 9 y 15 unidades' }],
        ['15 menos 8 es 7, 9 menos 6 es 3 y 2 menos 1 es 1.', { hi: 0, k: 3, n: '15−8, 9−6, 2−1' }],
        ['El resultado es 137. Lo prestado ya no está en su columna.', { n: 'quedan 137' }],
      ], 'Con un cero en medio, se rompe una centena en decenas y después una decena en unidades.'),
      xpHaz('casillas', 'Presta donde haga falta.',
        { filas: [{ tex: '$74 - 29$', r: '45' }, { tex: '$600 - 241$', r: '359' }], fichas: ['45', '359', '55', '441', '369'], pista: 'Después de prestar, la columna que prestó tiene una menos.' },
        '74 − 29 = 45 y 600 − 241 = 359.')],
    ['Comprobar una resta',
      xpMira('dibujo', 'Una resta se revisa con una **suma**: lo que quedó más lo que quitaste.', { dib: cuenta(137, 168, 305, '+'), v: C0, alto: 205 }, [
        ['Antes restamos 305 menos 168 y dio 137. ¿Estará bien?', { t: '¿305 − 168 = 137?' }],
        ['Sumamos lo que quedó, 137, con lo que se quitó, 168.', { n: '137 + 168' }],
        ['Unidades: 7 más 8 da 15: escribo 5 y llevo 1.', { hi: 1, k: 1, m1: '1', n: '7 + 8 = 15' }],
        ['Decenas: 3 más 6 más 1 da 10: escribo 0 y llevo 1.', { hi: 2, k: 2, m2: '1', n: '3 + 6 + 1 = 10' }],
        ['Centenas: 1 más 1 más 1 da 3.', { hi: 3, k: 3, n: '1 + 1 + 1 = 3' }],
        ['Volvió el 305 del principio: la resta estaba bien.', { hi: 0, n: 'sí, está bien' }],
      ], 'Si resultado más lo quitado devuelve el primer número, la resta está bien.'),
      xpHaz('casillas', 'Pon el número que **comprueba** cada resta.',
        { filas: [{ tex: '$91 - 46 = 45 \\;\\Rightarrow\\; 45 + 46$', r: '91' }, { tex: '$230 - 75 = 155 \\;\\Rightarrow\\; 155 + 75$', r: '230' }], fichas: ['91', '230', '45', '1', '155'], pista: 'La suma debe devolver el número del principio.' },
        'Al sumar de vuelta aparecen 91 y 230.')],
    ['La recta de los números grandes',
      xpMira('dibujo', 'Los números también viven en una **recta**: de izquierda a derecha van creciendo.', { dib: recta, v: { p: 0, de: -1, t: '', r: '' }, alto: 180 }, [
        ['Esta recta va de 0 a 1000. Cada marca pequeña son 100.', { t: 'de cien en cien', r: '' }],
        ['El 500 está justo en la mitad, entre 0 y 1000.', { p: 500, r: 'la mitad de mil' }],
        ['El 750 está entre 700 y 800, justo a mitad de camino.', { p: 750, t: '750', r: 'entre 700 y 800' }],
        ['Sumar es saltar a la derecha: desde 200, sumar 300 llega a 500.', { p: 500, de: 200, t: '200 + 300', r: '500' }],
        ['Restar es saltar a la izquierda: desde 900, quitar 250 llega a 650.', { p: 650, de: 900, t: '900 − 250', r: '650' }],
        ['Saber dónde cae un número ayuda a ver si un resultado tiene sentido.', { r: 'estimar' }],
      ], 'En la recta, sumar salta a la derecha y restar salta a la izquierda.'),
      xpHaz('dibujo', 'Lleva la ficha al resultado de $400 + 350$.', {
        dib: (v, K) => recta({ p: v.p, de: v.p > 400 ? 400 : -1, t: '400 + 350', r: '' }, K), v: { p: 400 }, metas: { p: 750 }, alto: 200,
        manijas: [{ k: 'p', min: 0, max: 1000, paso: 50, et: 'ficha' }], dice: v => `La ficha va en ${v.p}.`, pista: 'Desde 400, tres saltos de cien y uno de cincuenta.' },
        'Desde 400 se saltan 300 y 50: se llega a 750.')],
    ['Errores que quitan puntos',
      xpMira('dibujo', 'Antes del problema, los **tres errores** más comunes. Míralos para no caer.', {
        dib: (v, K) => {
          const fila = (y, mal, bien, f) => K.f(f, K.r(14, y - 22, 150, 34, 'ff', 8) + K.t(89, y, mal) + K.l(26, y - 5, 152, y - 5, 'lf') + K.r(176, y - 22, 150, 34, 'fo', 8) + K.t(251, y, bien));
          return K.t(89, 22, 'mal', 's tf') + K.t(251, 22, 'bien', 's to') + fila(60, v.m1, v.b1, v.f1) + fila(112, v.m2, v.b2, v.f2) + fila(164, v.m3, v.b3, v.f3);
        }, v: { m1: '58 + 27 = 75', b1: '58 + 27 = 85', f1: 0, m2: '41 − 18 = 37', b2: '41 − 18 = 23', f2: 0, m3: '30 + 5 = 80', b3: '30 + 5 = 35', f3: 0 }, alto: 190 }, [
        ['Error 1: olvidar la que se lleva. 8 más 7 da 15: hay una decena más.', { f1: 1 }],
        ['Por eso 58 más 27 es 85 y no 75.', {}],
        ['Error 2: restar la cifra pequeña de la grande para no prestar.', { f2: 1 }],
        ['A 1 no se le quita 8: se presta una decena y queda 23.', {}],
        ['Error 3: correr una cifra de columna. El 5 va en las unidades.', { f3: 1 }],
        ['Alineando bien, 30 más 5 es 35.', {}],
      ], 'Cuida lo que llevas, presta cuando toque y alinea las columnas por la derecha.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$66 + 18$', r: '84' }, { tex: '$52 - 34$', r: '18' }, { tex: '$200 + 9$', r: '209' }], fichas: ['84', '18', '209', '74', '22', '290'], pista: 'Revisa la que se lleva, el préstamo y las columnas.' },
        '66 + 18 = 84, 52 − 34 = 18 y 200 + 9 = 209.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una vendedora tiene 403 pesos y entrega 167. Después recibe 90. Pon cuánto queda al entregar, cuánto tiene al final y la suma que comprueba la resta.', {
        slots: [{ x: 60, y: 58, w: 96, et: 'queda' }, { x: 170, y: 58, w: 96, et: 'al final' }, { x: 280, y: 58, w: 96, et: 'comprobación' }], fichas: ['236', '326', '403', '244', '146', '313'], meta: ['236', '326', '403'], alto: 106, pista: 'Entregar resta, recibir suma, y la comprobación devuelve lo del principio.' },
        '403 − 167 = 236, 236 + 90 = 326 y la comprobación 236 + 167 = 403.')],
  ], 'Piezas de 100, 10 y 1: se junta llevando, se quita prestando y se comprueba al revés.');

  xpDetalla('pu-ct-1', {
    practica: {
      'Paso a paso: armar y cambiar billetes': ['ct-arma-billetes', 'ct-valor-puesto'],
      'Paso a paso: llevar': ['ct-funde-diez', 'ct-cifra-escondida'],
      'Paso a paso: prestar': ['ct-rompe-diez'],
      'Comprobar una resta': ['ct-resta-comprobada'],
      'La recta de los números grandes': ['ct-tira-recta'],
      'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
  });
}
