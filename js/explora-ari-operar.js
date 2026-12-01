// Explicaciones del mundo ari-operar «Operaciones con Naturales» (spec 2026-12-01-aritmetica-mundos): desde cero, con bloques de
// diez, rectas, rectángulos y repartos. Los ejemplos son distintos de los ejercicios y del gimnasio.
{
  const R = Math.round;
  const mil = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const barra = (K, x, y, h, cls = 'fa', w = 7) => K.r(x, y, w, h, cls, 1) + Array.from({ length: 9 }, (_, i) => K.l(x, y + (i + 1) * h / 10, x + w, y + (i + 1) * h / 10, 'lm')).join('');
  const placa = (K, x, y, s, cls = 'fg') => K.r(x, y, s, s, cls, 2) + [1, 2, 3].map(j => K.l(x + j * s / 4, y, x + j * s / 4, y + s, 'lm') + K.l(x, y + j * s / 4, x + s, y + j * s / 4, 'lm')).join('');
  const equis = (K, x, y, w, h) => K.l(x, y, x + w, y + h, 'lf gr') + K.l(x + w, y, x, y + h, 'lf gr');
  const arco = (K, a, b, y, alto, cls = 'la') => (Math.abs(b - a) < 1 ? '' : `<path class="xl ${cls}" d="M${K.n(a)} ${y} Q${K.n((a + b) / 2)} ${y - alto} ${K.n(b)} ${y}"/>`);
  // Tres errores: a la izquierda lo que sale mal y a la derecha lo que es.
  const errores = (v, K) => {
    const fila = (y, mal, bien, f) => K.f(f, K.r(12, y - 22, 154, 34, 'ff', 8) + K.t(89, y, mal, '') + K.l(28, y - 5, 150, y - 5, 'lf') + K.r(174, y - 22, 154, 34, 'fo', 8) + K.t(251, y, bien, ''));
    return K.t(89, 22, 'mal', 's tf') + K.t(251, 22, 'bien', 's to') + fila(60, v.m1, v.b1, v.f1) + fila(112, v.m2, v.b2, v.f2) + fila(164, v.m3, v.b3, v.f3);
  };

  // ============================================================================== 1 · el sistema decimal y el redondeo
  const frijoles = (v, K) => {
    const n = R(v.n);
    let h = '';
    for (let j = 0; j < Math.ceil(n / 10); j++) if (v.g > 0.5 && (j + 1) * 10 <= n) h += K.r(58, 18 + j * 26, 226, 22, 'fg', 10);
    for (let i = 0; i < n; i++) h += K.c(72 + (i % 10) * 22, 29 + Math.floor(i / 10) * 26, 7, 'fa');
    return h + K.t(170, 122, v.t, 'b ta') + K.t(170, 152, v.r, 's tm');
  };
  const bloques = (v, K) => {
    const c = R(v.c), d = R(v.d), u = R(v.u);
    let h = '';
    for (let i = 0; i < c; i++) h += placa(K, 10 + (i % 5) * 34, 16 + Math.floor(i / 5) * 34, 30);
    for (let i = 0; i < d; i++) h += barra(K, 190 + i * 9.5, 16, 64, 'fa', 6);
    for (let i = 0; i < u; i++) h += K.r(292 + (i % 3) * 13, 16 + Math.floor(i / 3) * 13, 10, 10, 'ff', 1);
    return h + K.t(90, 104, 'cientos', 's tg') + K.t(232, 104, 'dieces', 's ta') + K.t(310, 104, 'unos', 's tf') + K.t(170, 134, v.t, 'b') + K.t(170, 160, v.r, 's tm');
  };
  const puestos = (v, K) => {
    const hh = R(v.h);
    let h = '';
    ['miles', 'centenas', 'decenas', 'unidades'].forEach((n, i) => {
      const x = 62 + i * 72, on = hh === 4 - i || hh === 5;
      h += K.r(x - 30, 40, 60, 54, on ? 'fg' : 'fc', 8) + K.t(x, 78, 3, 'B') + K.t(x, 26, n, 's tm');
    });
    return h + K.t(170, 128, v.t, 'b ta') + K.t(170, 156, v.r, 's tm');
  };
  const grupos3 = (v, K) => {
    const g = R(v.g), sep = v.sep * 26;
    let h = '';
    ['5', '2', '0', '7', '0'].forEach((d, i) => {
      const x = 88 + i * 36 + (i > 1 ? sep / 2 : -sep / 2), on = (g === 1 && i < 2) || (g === 2 && i > 1);
      h += K.r(x - 16, 30, 32, 44, on ? 'fg' : 'fc', 6) + K.t(x, 60, d, 'b');
    });
    if (v.sep > 0.5) h += K.t(93, 94, 'miles', 's tg') + K.t(235, 94, 'unidades', 's ta');
    return h + K.t(170, 128, v.t, 'ta') + K.t(170, 154, v.r, '');
  };
  const compara = (v, K) => {
    let h = '';
    if (v.m < 0.5) {
      const X = q => 20 + q * 30;
      h += K.l(12, 80, 328, 80, 'lm');
      for (let q = 0; q <= 10; q++) h += K.l(X(q), 74, X(q), 86, 'lm') + K.t(X(q), 106, q, 's tm');
      h += K.c(X(3), 80, 7, 'fa') + K.c(X(8), 80, 7, 'fg') + K.t(X(3), 56, 3, 'b ta') + K.t(X(8), 56, 8, 'b tg');
    } else {
      const col = R(v.col);
      if (col >= 0) h += K.r(51 + col * 22, 24, 22, 84, 'fn', 6);
      [[v.a, 54, 'ta'], [v.b, 98, 'tg']].forEach(([n, y, c]) => String(n).split('').forEach((d, i) => { h += K.t(62 + i * 22, y, d, `B ${c}`); }));
      h += K.t(262, 76, v.s, 'B');
    }
    return h + K.t(170, 140, v.t, '') + K.t(170, 166, v.r, 's tm');
  };
  const cerca = (v, K) => {
    const X = q => 40 + (q - 600) * 2.6, y = 92;
    let h = K.l(24, y, 316, y, 'lm');
    for (let q = 600; q <= 700; q += 10) h += K.l(X(q), y - (q % 100 ? 5 : 10), X(q), y + (q % 100 ? 5 : 10), q % 100 ? 'lm' : 'la gr');
    h += K.t(X(600), y + 32, 600, 'ta') + K.t(X(700), y + 32, 700, 'ta') + K.c(X(663), y, 6, 'fG') + K.t(X(663), 28, 663, 'b tg') + K.l(X(663), 36, X(663), y - 8, 'lg d');
    h += K.f(v.f1, arco(K, X(600), X(663), y - 12, 60, 'lm') + K.t(104, 56, 63, 'tm')) + K.f(v.f2, arco(K, X(663), X(700), y - 12, 40, 'lo gr') + K.t(278, 56, 37, 'to'));
    return h + K.t(170, 154, v.t, 'ta') + K.t(170, 178, v.r, 's tm');
  };
  const recta300 = (v, K) => {
    const X = q => 40 + (q - 300) * 2.6;
    let h = K.l(24, 70, 316, 70, 'lm');
    for (let q = 300; q <= 400; q += 10) h += K.l(X(q), 64, X(q), 76, 'lm');
    return h + K.t(X(300), 100, 300, '') + K.t(X(400), 100, 400, '') + K.t(170, 26, 'Lleva el punto al 360', 'ta');
  };

  xpLec('ari-operar-1', [
    ['Desde cero: contar con paquetes',
      xpMira('dibujo', 'Antes de hacer cuentas: ¿cómo contamos? Con **diez cifras**, del 0 al 9, y con **paquetes de diez**.', { dib: frijoles, v: { n: 1, g: 0, t: '', r: '' }, alto: 170 }, [
        ['Imagina que cuentas fríjoles sobre la mesa, uno por uno.', { n: 7, t: '7', r: 'una sola cifra' }],
        ['Con nueve todavía alcanza una sola cifra: el 9.', { n: 9, t: '9' }],
        ['Al llegar a diez ya no hay otra cifra: los amarramos en un paquete.', { n: 10, g: 1, t: '10', r: 'un paquete y nada suelto' }],
        ['Ese paquete se llama decena: una decena son diez unidades.', { r: '1 decena = 10 unidades' }],
        ['Siguen llegando fríjoles: ahora hay dos paquetes y tres sueltos.', { n: 23, t: '23', r: '2 decenas y 3 unidades' }],
        ['Se escribe 23: el 2 cuenta paquetes y el 3 cuenta sueltos.', { r: 'la cifra dice cuántos hay de cada uno' }],
        ['Con dos cifras alcanza para contar desde cero hasta noventa y nueve cosas.', { r: 'después de 99 viene el 100' }],
      ], 'Diez unidades forman una decena. Un número dice cuántos paquetes hay y cuántos quedan sueltos.'),
      xpHaz('casillas', 'Junta los paquetes de diez y los sueltos de cada cantidad.',
        { filas: [{ tex: '$\\text{4 decenas y 6 sueltos}$', r: '46' }, { tex: '$\\text{7 decenas y 0 sueltos}$', r: '70' }], fichas: ['46', '64', '70', '7', '13'], pista: 'La primera cifra cuenta los paquetes; la segunda, los que quedaron sueltos.' },
        'El 0 dice que no quedó ningún suelto, pero guarda su puesto.')],
    ['Cada puesto vale diez veces más',
      xpMira('dibujo', 'Cada **puesto** de un número vale **diez veces** el de su derecha: unidades, decenas, **centenas** (cientos) y miles.', { dib: bloques, v: { c: 0, d: 0, u: 0, t: '', r: '' }, alto: 172 }, [
        ['Un cuadrito suelto es una unidad, o sea, uno.', { u: 1, t: '1', r: 'una unidad' }],
        ['Diez cuadritos pegados forman una barra: una decena.', { u: 0, d: 1, t: '10', r: 'una decena' }],
        ['Diez barras juntas forman una placa: una centena, que es cien.', { d: 0, c: 1, t: '100', r: 'una centena' }],
        ['Ahora mira esta cantidad: 2 placas, 4 barras y 6 cuadritos.', { c: 2, d: 4, u: 6, t: '246', r: '2 centenas, 4 decenas, 6 unidades' }],
        ['Son 200, 40 y 6. Todo junto: doscientos cuarenta y seis.', { r: '200 + 40 + 6 = 246' }],
        ['Diez placas forman la pieza siguiente: mil. Siempre de diez en diez.', { c: 10, d: 0, u: 0, t: '1 000', r: '10 centenas = 1 000' }],
        ['Un cero en un puesto avisa que allí no quedó ninguna pieza suelta.', { c: 3, d: 0, u: 8, t: '308', r: 'ninguna barra: va un 0' }],
      ], 'Diez piezas de un puesto se cambian por una del puesto siguiente: 10 unidades, 1 decena; 10 decenas, 1 centena.'),
      xpHaz('dibujo', 'Arma el número **135** con las perillas: elige cuántas placas, barras y cuadritos.',
        { dib: (v, K) => { let h = ''; for (let i = 0; i < R(v.c); i++) h += placa(K, 10 + i * 34, 16, 30); for (let i = 0; i < R(v.d); i++) h += barra(K, 190 + i * 9.5, 16, 64, 'fa', 6); for (let i = 0; i < R(v.u); i++) h += K.r(292 + (i % 3) * 13, 16 + Math.floor(i / 3) * 13, 10, 10, 'ff', 1); return h + K.t(90, 104, 'cientos', 's tg') + K.t(232, 104, 'dieces', 's ta') + K.t(310, 104, 'unos', 's tf'); },
          v: { c: 0, d: 0, u: 0 }, alto: 266, manijas: [{ k: 'c', min: 0, max: 5, paso: 1, et: 'placas' }, { k: 'd', min: 0, max: 9, paso: 1, et: 'barras' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'cuadritos' }], metas: { c: 1, d: 3, u: 5 },
          lee: v => `$${v.c * 100 + v.d * 10 + v.u}$`, pista: 'Lee el número cifra por cifra: cientos, dieces y unos.' },
        'Una placa, tres barras y cinco cuadritos: $100 + 30 + 5 = 135$.')],
    ['Cuánto vale cada cifra',
      xpMira('dibujo', 'La misma cifra puede valer mucho o poco. Su **valor** depende del puesto donde esté.', { dib: puestos, v: { h: 0, t: '', r: '' }, alto: 172 }, [
        ['Mira este número: la cifra 3 aparece cuatro veces seguidas.', { t: '3 333', r: 'mismas cifras, distinto valor' }],
        ['El 3 de la derecha está en las unidades: vale 3.', { h: 1, t: '3', r: 'tres unidades' }],
        ['El que sigue hacia la izquierda está en las decenas: vale 30.', { h: 2, t: '30', r: 'tres decenas' }],
        ['El siguiente está en las centenas: vale 300.', { h: 3, t: '300', r: 'tres centenas' }],
        ['El de más a la izquierda está en los miles: vale 3 000.', { h: 4, t: '3 000', r: 'tres miles' }],
        ['Si juntas los cuatro valores, vuelve a salir el número completo.', { h: 5, t: '3 000 + 300 + 30 + 3', r: '= 3 333' }],
        ['Cada paso hacia la izquierda hace que la cifra valga diez veces más.', { r: 'de 3 a 30, de 30 a 300' }],
      ], 'Los puestos se cuentan desde la derecha: unidades, decenas, centenas y miles.'),
      xpHaz('casillas', '¿Cuánto **vale** la cifra que se nombra? Cuenta su puesto desde la derecha.',
        { filas: [{ tex: '$\\text{el 8 en 5 819}$', r: '800' }, { tex: '$\\text{el 7 en 2 471}$', r: '70' }], fichas: ['800', '8', '70', '7', '8 000'], pista: 'Cuenta desde la derecha: primero unidades, después decenas, después centenas.' },
        'El 8 está en las centenas y el 7 en las decenas.')],
    ['Leer y escribir números',
      xpMira('dibujo', 'Los números largos se leen en **grupos de tres** cifras, contados desde la derecha.', { dib: grupos3, v: { sep: 0, g: 0, t: '', r: '' }, alto: 172 }, [
        ['Este número tiene cinco cifras. Así, pegado, cuesta leerlo.', { t: '52070' }],
        ['Cuenta tres cifras desde la derecha y deja un espacio.', { sep: 1, t: '52 070' }],
        ['El grupo de la izquierda se lee y se le agrega la palabra «mil».', { g: 1, r: 'cincuenta y dos mil' }],
        ['El grupo de la derecha se lee tal cual: setenta.', { g: 2, r: 'cincuenta y dos mil setenta' }],
        ['El cero guarda un puesto vacío: sin él, las cifras cambiarían de lugar.', { r: '52 070 no es 5 270' }],
        ['Mil veces mil es un millón: se escribe con dos grupos de ceros.', { g: 0, t: '1 000 000', r: 'un millón' }],
        ['Para escribir lo que oyes, llena primero los miles y completa tres cifras más.', { t: '12 005', r: 'doce mil cinco' }],
      ], 'Separa de tres en tres desde la derecha. Donde la frase no nombra un puesto, se escribe 0.'),
      xpHaz('casillas', 'Escribe con cifras cada número. No dejes puestos vacíos.',
        { filas: [{ tex: '$\\text{seis mil doce}$', r: '6 012' }, { tex: '$\\text{treinta mil cien}$', r: '30 100' }], fichas: ['6 012', '612', '30 100', '3 100', '6 120'], pista: 'Antes de la palabra «mil» va un grupo; después van siempre tres cifras.' },
        'Después de los miles siempre quedan tres puestos, aunque haya ceros.')],
    ['¿Cuál es mayor?',
      xpMira('dibujo', '**Ordenar** es decidir cuál número es mayor y cuál menor. Los signos **<** y **>** lo dicen en corto.', { dib: compara, v: { m: 0, a: '', b: '', s: '', col: -1, t: '', r: '' }, alto: 180 }, [
        ['En la recta, el número que queda más a la derecha es el mayor.', { t: '8 es mayor que 3' }],
        ['Con números grandes, primero cuenta cuántas cifras tiene cada uno.', { m: 1, a: '985', b: '1020', t: '985 tiene 3 cifras; 1 020 tiene 4' }],
        ['Más cifras significa un número más grande. Se escribe con el signo «menor que».', { s: '<', t: '985 < 1 020', r: '< se lee «menor que»' }],
        ['Si tienen las mismas cifras, compara de izquierda a derecha.', { a: '4725', b: '4685', s: '', col: 0, t: 'empatan en los miles', r: '' }],
        ['En las centenas, 7 es más que 6: ahí se decide todo.', { col: 1, s: '>', t: '4 725 > 4 685', r: '> se lee «mayor que»' }],
        ['La parte abierta del signo siempre mira al número más grande.', { r: 'abierto al mayor, punta al menor' }],
      ], 'Más cifras, mayor. Con las mismas cifras manda la primera, desde la izquierda, que sea distinta.'),
      xpHaz('casillas', 'Escoge el número que se pide en cada pareja.',
        { filas: [{ tex: '$\\text{mayor: 7 020 o 7 200}$', r: '7 200' }, { tex: '$\\text{menor: 1 000 o 999}$', r: '999' }], fichas: ['7 200', '7 020', '999', '1 000'], pista: 'Cuenta primero las cifras; si empatan, ve comparando desde la izquierda.' },
        '7 200 gana en las centenas y 999 tiene menos cifras que 1 000.'),
      xpHaz('dibujo', 'Entre 300 y 400 cada marca vale **10**. Pon el punto donde va el 360.',
        { dib: recta300, v: { x: 300 }, alto: 130, manijas: [{ k: 'x', min: 300, max: 400, paso: 10, en: v => [40 + (v.x - 300) * 2.6, 70], de: x => 300 + (x - 40) / 2.6 }], metas: { x: 360 }, pista: 'Cuenta las marcas desde 300, de diez en diez.' },
        'Desde 300, seis marcas de a diez llegan al 360.')],
    ['Redondear: la marca más cercana',
      xpMira('dibujo', '**Redondear** es cambiar un número por una marca fácil que esté **cerca**. Sirve para hacerse una idea rápida.', { dib: cerca, v: { f1: 0, f2: 0, t: '', r: '' }, alto: 188 }, [
        ['Vamos a redondear 663 a la centena: mira entre qué centenas cae.', { t: 'está entre 600 y 700' }],
        ['Desde 600 hasta 663 hay 63 pasos.', { f1: 1, t: 'se aleja 63 del 600' }],
        ['Desde 663 hasta 700 faltan solo 37 pasos.', { f2: 1, t: 'le faltan 37 para 700' }],
        ['Gana la marca más cercana: 663 se redondea a 700.', { t: '663 ≈ 700', r: '≈ se lee «aproximadamente»' }],
        ['Atajo: mira la cifra que sigue, aquí las decenas. Es 6.', { r: 'de 5 a 9 sube; de 0 a 4 se queda' }],
        ['Si cae justo en la mitad, como 650, por acuerdo se sube.', { t: '650 ≈ 700' }],
        ['Para la decena o los miles se hace igual, mirando la cifra que sigue.', { t: '663 ≈ 660', r: 'a la decena: el 3 no sube' }],
      ], 'Redondear: busca las dos marcas vecinas y quédate con la más cercana. La mitad exacta sube.'),
      xpHaz('casillas', 'Redondea cada número como se pide.',
        { filas: [{ tex: '$\\text{843 a la decena}$', r: '840' }, { tex: '$\\text{1 760 a la centena}$', r: '1 800' }, { tex: '$\\text{2 399 a los miles}$', r: '2 000' }], fichas: ['840', '850', '1 800', '1 700', '2 000', '3 000'], pista: 'Mira solo la cifra que está justo a la derecha del puesto al que redondeas.' },
        'Un 3 se queda abajo, un 6 sube y 399 no llega a la mitad de mil.')],
    ['Errores comunes',
      xpMira('dibujo', 'Estos son los **tres tropiezos** más comunes con los números. Míralos para no caer.', { dib: errores, v: { m1: 'quince mil: 1 500', b1: 'es 15 000', f1: 0, m2: '1 000 < 998', b2: '1 000 > 998', f2: 0, m3: '449 ≈ 500', b3: '449 ≈ 400', f3: 0 }, alto: 190 }, [
        ['Primer error: olvidar que después de «mil» van tres cifras.', { f1: 1 }],
        ['Quince mil lleva el 15 y después tres ceros.', {}],
        ['Segundo error: comparar la primera cifra sin contar cuántas hay.', { f2: 1 }],
        ['Mil tiene cuatro cifras: es mayor que 998, que tiene tres.', {}],
        ['Tercer error: redondear paso a paso, primero a 450 y luego a 500.', { f3: 1 }],
        ['Se mira una sola vez: las decenas son 4, así que 449 baja.', {}],
      ], 'Cuenta los puestos, cuenta las cifras antes de comparar y redondea de un solo golpe.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$\\text{dos mil nueve}$', r: '2 009' }, { tex: '$\\text{551 a la centena}$', r: '600' }, { tex: '$\\text{mayor: 809 o 98}$', r: '809' }], fichas: ['2 009', '209', '600', '500', '809', '98'], pista: 'Cuenta los puestos que hay después de la palabra mil y las cifras de cada número.' },
        'Los miles piden tres puestos más, 51 pasa de la mitad y 809 tiene más cifras.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'A un concierto entraron **2 748** personas por la puerta norte y **3 190** por la sur. Completa el informe.',
        { filas: [{ tex: '$\\text{más gente}$', r: '3 190' }, { tex: '$\\text{norte, centenas}$', r: '2 700' }, { tex: '$\\text{sur, miles}$', r: '3 000' }], fichas: ['3 190', '2 748', '2 700', '2 800', '3 000', '4 000'], pista: 'Compara desde los miles y, para redondear, mira la cifra que sigue.' },
        '3 190 gana en los miles; 2 748 está más cerca de 2 700; 3 190 está más cerca de 3 000.')],
  ], 'Puestos de diez en diez, valor de cada cifra, orden y redondeo: con eso ya manejas cualquier número natural.');
  EXPLORA['ari-operar-1'].practica = {
    'Cada puesto vale diez veces más': ['op-bloques-arma'], 'Cuánto vale cada cifra': ['op-toca-valor'], 'Leer y escribir números': ['op-escribe-numero'],
    '¿Cuál es mayor?': ['op-signo-orden', 'op-ubica-numero'], 'Redondear: la marca más cercana': ['op-redondea-marca', 'op-se-redondea'], 'Ahora sí, un problema': ['op-lanza-redondeo'],
  };

  // ============================================================================== 2 · sumar y restar
  const montones = (v, K) => {
    const a = R(v.a), b = R(v.b), q = R(v.q);
    let h = '';
    for (let i = 0; i < a - q; i++) h += K.c(40 + (i % 6) * 22, 36 + Math.floor(i / 6) * 24, 8, 'fa');
    for (let i = 0; i < b; i++) h += K.c(200 + (i % 6) * 22, 36 + Math.floor(i / 6) * 24, 8, 'fg');
    for (let i = 0; i < q; i++) { const j = a - q + i; h += K.f(0.35, K.c(40 + (j % 6) * 22, 36 + Math.floor(j / 6) * 24, 8, 'ff')) + equis(K, 34 + (j % 6) * 22, 30 + Math.floor(j / 6) * 24, 12, 12); }
    return h + K.t(170, 122, v.t, 'b ta') + K.t(170, 152, v.r, 's tm');
  };
  const piezas = (v, K) => {
    const d = R(v.d), u = R(v.u), q = R(v.q), s = R(v.s);
    let h = '';
    for (let i = 0; i < d; i++) { h += barra(K, 20 + i * 13, 18, 54, i === d - 1 && v.nueva > 0.5 ? 'fg' : 'fa', 9); if (i >= d - s) h += equis(K, 20 + i * 13, 32, 9, 26); }
    for (let i = 0; i < u; i++) { const x = 156 + (i % 10) * 17, y = 22 + Math.floor(i / 10) * 24; h += K.r(x, y, 13, 13, 'ff', 2); if (i >= u - q) h += equis(K, x, y, 13, 13); }
    return h + K.t(70, 94, 'barras de diez', 's tm') + K.t(240, 94, 'sueltos', 's tm') + K.t(170, 126, v.t, 'b ta') + K.t(170, 156, v.r, 's tm');
  };
  const todo = (v, K) => {
    let h = K.t(170, 22, 'todo: 44', 'b') + K.r(40, 34, 260, 28, 'fc', 6) + K.f(v.f1, K.r(40, 76, 154, 32, 'fa', 6) + K.t(117, 98, 26, 'b ta')) + K.f(v.f2, K.r(194, 76, 106, 32, 'fg', 6) + K.t(247, 98, 18, 'b tg'));
    return h + K.t(170, 136, v.t, 'b ta') + K.t(170, 164, v.r, 's tm');
  };
  const salto = (v, K) => {
    const A = 40, B = 250, C = 238;
    let h = K.l(20, 98, 320, 98, 'lm') + K.c(A, 98, 5, 'fA') + K.t(A, 122, 235, 's');
    h += K.f(v.f1, arco(K, A, B, 92, 110, 'la') + K.t(140, 30, '+ 100', 'ta') + K.t(B + 8, 122, 335, 's tg'));
    h += K.f(v.f2, arco(K, B, C, 92, 40, 'lf gr') + K.t(268, 60, '− 1', 'tf') + K.t(C - 14, 122, 334, 's to'));
    return h + K.t(170, 152, v.t, 'b ta') + K.t(170, 178, v.r, 's tm');
  };
  const completa = (v, K) => {
    const X = [30, 78, 170, 306], et = [268, 270, 300, 500], cuanto = ['+ 2', '+ 30', '+ 200'], n = R(v.n);
    let h = K.l(16, 92, 324, 92, 'lm') + X.map((x, i) => K.c(x, 92, 5, i === 0 ? 'fA' : i === 3 ? 'fG' : 'fM') + K.t(x, 118, et[i], 's')).join('');
    for (let i = 0; i < n; i++) h += arco(K, X[i], X[i + 1], 86, 60, 'la') + K.t((X[i] + X[i + 1]) / 2, 40, cuanto[i], 'ta');
    return h + K.t(170, 150, v.t, 'b ta') + K.t(170, 176, v.r, 's tm');
  };

  const columnas = (v, K) => {
    const n = R(v.n);
    let h = K.t(78, 30, 'llevo', 's tm');
    ['4', '7', '9'].forEach((d, i) => { h += K.t(140 + i * 46, 60, d, 'B') + K.t(140 + i * 46, 102, ['3', '5', '6'][i], 'B') + (n >= 3 - i ? K.t(140 + i * 46, 146, ['8', '3', '5'][i], 'B ta') : ''); });
    if (n >= 1) h += K.c(186, 25, 12, 'fg') + K.t(186, 30, 1, '');
    if (n >= 2) h += K.c(140, 25, 12, 'fg') + K.t(140, 30, 1, '');
    return h + K.t(96, 102, '+', 'B') + K.l(86, 114, 254, 114) + K.t(170, 172, v.t, 'b ta') + K.t(170, 194, v.r, 's tm');
  };

  xpLec('ari-operar-2', [
    ['Desde cero: juntar y quitar',
      xpMira('dibujo', '**Sumar** es juntar y **restar** es quitar. Todo empieza con montones de cosas, como estas fichas.', { dib: montones, v: { a: 7, b: 0, q: 0, t: '', r: '' }, alto: 170 }, [
        ['Tienes 7 fichas sobre la mesa.', { t: '7' }],
        ['Un amigo te regala 5 más. Júntalas con las tuyas.', { b: 5, t: '7 + 5' }],
        ['Al contar todas salen 12. El signo + se lee «más».', { t: '7 + 5 = 12', r: 'el resultado se llama suma o total' }],
        ['Ahora otra historia: tienes 11 fichas y no hay regalo.', { a: 11, b: 0, t: '11', r: '' }],
        ['Gastas 4: se tachan. El signo − se lee «menos».', { q: 4, t: '11 − 4' }],
        ['Quedan 7. El resultado de una resta se llama diferencia.', { t: '11 − 4 = 7', r: 'diferencia: lo que queda o lo que falta' }],
      ], 'Sumar junta cantidades; restar quita una cantidad de otra o mide cuánto falta.'),
      xpHaz('casillas', 'Junta o quita según el signo.',
        { filas: [{ tex: '$6 + 9$', r: '15' }, { tex: '$14 - 6$', r: '8' }], fichas: ['15', '8', '3', '20', '54'], pista: 'El signo + manda juntar las dos cantidades; el signo − manda quitar la segunda.' },
        'Seis y nueve juntos son quince; a catorce se le quitan seis y quedan ocho.')],
    ['Sumar llevando',
      xpMira('dibujo', 'Para sumar números grandes se juntan **barras con barras** y **sueltos con sueltos**. Vamos con 26 + 18.', { dib: piezas, v: { d: 2, u: 6, q: 0, s: 0, nueva: 0, t: '26', r: '' }, alto: 172 }, [
        ['El 26 son 2 barras de diez y 6 cuadritos sueltos.', {}],
        ['Llega el 18: 1 barra y 8 sueltos. Quedan 3 barras y 14 sueltos.', { d: 3, u: 14, t: '26 + 18', r: '6 + 8 = 14 sueltos' }],
        ['Con 14 sueltos hay de sobra para armar otra barra: diez se pegan.', { d: 4, u: 4, nueva: 1, r: 'diez sueltos = 1 barra' }],
        ['Esa barra nueva se «lleva» a la columna de las decenas.', { r: 'decenas: 2 + 1 + 1 que se llevó' }],
        ['Quedan 4 barras y 4 sueltos: 26 + 18 = 44.', { t: '26 + 18 = 44' }],
        ['En columnas es igual: se empieza por la derecha y se lleva a la izquierda.', { r: 'con cientos pasa lo mismo: 257 + 186' }],
      ], 'Se suma de derecha a izquierda; cada grupo de diez pasa como 1 al puesto de la izquierda.'),
      xpHaz('casillas', 'Suma **257 + 186** puesto por puesto, empezando por las unidades.',
        { filas: [{ tex: '$\\text{unidades: se escribe}$', r: '3' }, { tex: '$\\text{decenas: se escribe}$', r: '4' }, { tex: '$\\text{total}$', r: '443' }], fichas: ['3', '4', '443', '13', '14', '333'], pista: 'En cada puesto escribe solo la última cifra y lleva la otra al puesto siguiente.' },
        '$7 + 6 = 13$, $5 + 8 + 1 = 14$ y $2 + 1 + 1 = 4$: da 443.')],
    ['Paso a paso: sumar en columnas',
      xpMira('dibujo', 'Los bloques se escriben en **columnas**: unidades bajo unidades y decenas bajo decenas. Sumemos 479 + 356.', { dib: columnas, v: { n: 0, t: '', r: '' }, alto: 200 }, [
        ['Pon un número debajo del otro, bien alineados por la derecha.', { t: '479 + 356' }],
        ['Unidades: 9 más 6 son 15. Escribe el 5 y lleva 1 a las decenas.', { n: 1, r: '9 + 6 = 15' }],
        ['Decenas: 7 más 5, más el 1 que venía, son 13. Escribe 3 y lleva 1.', { n: 2, r: '7 + 5 + 1 = 13' }],
        ['Centenas: 4 más 3, más el 1 que llegó, son 8.', { n: 3, r: '4 + 3 + 1 = 8' }],
        ['El resultado es 835. Está cerca de 480 más 360, así que suena bien.', { t: '479 + 356 = 835', r: 'estimar ayuda a revisar' }],
      ], 'De derecha a izquierda: una cifra por puesto, y cada paquete de diez pasa al puesto de la izquierda.'),
      xpHaz('casillas', 'Suma **568 + 247** en columnas.',
        { filas: [{ tex: '$\\text{unidades: se escribe}$', r: '5' }, { tex: '$\\text{decenas: se escribe}$', r: '1' }, { tex: '$\\text{total}$', r: '815' }], fichas: ['5', '1', '815', '15', '11', '705'], pista: 'Empieza por la derecha y no olvides sumar lo que llevas.' },
        '$8 + 7 = 15$, $6 + 4 + 1 = 11$ y $5 + 2 + 1 = 8$.')],
    ['Restar prestando',
      xpMira('dibujo', '¿Y si no alcanza para quitar? Se **rompe una barra** en diez sueltos. Vamos con 42 − 17.', { dib: piezas, v: { d: 4, u: 2, q: 0, s: 0, nueva: 0, t: '42 − 17', r: '' }, alto: 172 }, [
        ['Hay 4 barras y 2 sueltos. Hay que quitar 1 barra y 7 sueltos.', {}],
        ['De 2 sueltos no se pueden quitar 7. Hay que conseguir más.', { r: '2 − 7 no alcanza' }],
        ['Rompemos una barra: quedan 3 barras y 12 sueltos. Es lo mismo.', { d: 3, u: 12, t: '42 = 30 + 12' }],
        ['Ahora sí: quitamos 7 sueltos y quedan 5.', { q: 7, r: '12 − 7 = 5' }],
        ['Quitamos 1 barra y quedan 2. Resultado: 25.', { s: 1, t: '42 − 17 = 25', r: '3 barras − 1 barra = 2' }],
        ['Eso es «prestar»: una pieza grande se cambia por diez pequeñas.', { r: 'la cantidad no cambia al romper' }],
      ], 'Si en un puesto no alcanza, pide una pieza al de la izquierda: vale diez en el puesto donde estás.'),
      xpHaz('casillas', 'Resta **431 − 158**. Primero fíjate cuánto queda arriba después de prestar.',
        { filas: [{ tex: '$\\text{unidades de arriba}$', r: '11' }, { tex: '$\\text{decenas de arriba}$', r: '12' }, { tex: '$\\text{resultado}$', r: '273' }], fichas: ['11', '12', '273', '1', '3', '327'], pista: 'Las unidades piden una decena; después las decenas piden una centena.' },
        '431 se arma como 3 centenas, 12 decenas y 11 unidades: la resta da 273.')],
    ['Una deshace la otra',
      xpMira('dibujo', 'Suma y resta son **la misma historia** vista al revés: un **todo** partido en dos **partes**.', { dib: todo, v: { f1: 0, f2: 0, t: '', r: '' }, alto: 176 }, [
        ['Mira una barra completa: vale 44.', { t: '44' }],
        ['Se parte en dos pedazos: uno de 26 y otro de 18.', { f1: 1, f2: 1, r: 'dos partes forman el todo' }],
        ['Si juntas las partes, sale el todo.', { t: '26 + 18 = 44' }],
        ['También sirve al revés de orden: juntar no depende de cuál va primero.', { t: '18 + 26 = 44' }],
        ['Si al todo le quitas una parte, queda la otra.', { f1: 0.2, t: '44 − 26 = 18' }],
        ['Así se comprueba una resta: sumando lo que quedó con lo que quitaste.', { f1: 1, f2: 0.2, t: '44 − 18 = 26', r: 'comprobar: 26 + 18 = 44' }],
      ], 'Todo = parte + parte. Restar una parte del todo deja la otra: la resta se comprueba sumando.'),
      xpHaz('casillas', 'Sabemos que $75 - 19 = 56$. Completa sin volver a hacer la resta.',
        { filas: [{ tex: '$56 + 19$', r: '75' }, { tex: '$75 - 56$', r: '19' }], fichas: ['75', '19', '56', '94', '37'], pista: 'Busca cuál es el todo y cuáles las dos partes.' },
        '75 es el todo; 56 y 19 son las partes.')],
    ['Atajo: redondear y corregir',
      xpMira('dibujo', 'Un truco para sumar **de cabeza**: salta un número redondo y después **corrige**. Vamos con 235 + 99.', { dib: salto, v: { f1: 0, f2: 0, t: '235 + 99', r: '' }, alto: 188 }, [
        ['Sumar 99 es incómodo, pero 99 está pegado a 100.', { r: '99 es 1 menos que 100' }],
        ['Primero saltamos 100: desde 235 llegamos a 335.', { f1: 1, t: '235 + 100 = 335' }],
        ['Pero sumamos 1 de más. Hay que devolverse un paso.', { f2: 1, r: 'sobró 1' }],
        ['Llegamos a 334. Esa es la suma.', { t: '235 + 99 = 334' }],
        ['Si el número es un poco mayor que el redondo, se avanza más.', { r: '+ 102 es + 100 y luego + 2' }],
      ], 'Salta el número redondo y corrige: si sumaste de más, devuélvete; si sumaste de menos, avanza.'),
      xpHaz('casillas', 'Haz cada suma con el atajo del número redondo.',
        { filas: [{ tex: '$146 + 98$', r: '244' }, { tex: '$420 + 203$', r: '623' }], fichas: ['244', '248', '623', '617', '246'], pista: 'En una sumaste de más al redondear y en la otra de menos.' },
        '$146 + 100 - 2 = 244$ y $420 + 200 + 3 = 623$.')],
    ['Atajo: contar lo que falta',
      xpMira('dibujo', 'Restar también es preguntar **cuánto falta**. Para 500 − 268, subimos desde 268 hasta 500.', { dib: completa, v: { n: 0, t: '500 − 268', r: '' }, alto: 188 }, [
        ['Empezamos en 268 y queremos llegar a 500.', { r: '¿cuánto hay que sumar?' }],
        ['Primer salto: 2 pasos hasta la decena redonda, 270.', { n: 1, t: '+ 2' }],
        ['Segundo salto: 30 pasos hasta la centena, 300.', { n: 2, t: '+ 2 + 30' }],
        ['Último salto: 200 pasos hasta 500.', { n: 3, t: '+ 2 + 30 + 200' }],
        ['Juntando los saltos faltaban 232. Eso es la resta.', { t: '500 − 268 = 232', r: 'comprobar: 268 + 232 = 500' }],
      ], 'Para restar de cabeza, sube desde el número pequeño hasta el grande por marcas redondas y junta los saltos.'),
      xpHaz('casillas', 'Cuenta hacia arriba: ¿cuánto hay de **187** a **250**?',
        { filas: [{ tex: '$\\text{de 187 a 190}$', r: '3' }, { tex: '$\\text{de 190 a 250}$', r: '60' }, { tex: '$250 - 187$', r: '63' }], fichas: ['3', '60', '63', '7', '70', '137'], pista: 'Primero llega a la decena redonda y desde ahí salta hasta la meta.' },
        'Los dos saltos juntos son la diferencia: $3 + 60 = 63$.')],
    ['Errores comunes',
      xpMira('dibujo', 'Mira los **tres errores** que más se repiten al sumar y restar.', { dib: errores, v: { m1: '28 + 35 = 53', b1: '28 + 35 = 63', f1: 0, m2: '52 − 38 = 26', b2: '52 − 38 = 14', f2: 0, m3: '70 − 6 = 10', b3: '70 − 6 = 64', f3: 0 }, alto: 190 }, [
        ['Error 1: olvidar la decena que se llevaba.', { f1: 1 }],
        ['De 8 más 5 sale 13: ese diez hay que sumarlo.', {}],
        ['Error 2: restar la cifra pequeña de la grande porque «sí alcanza».', { f2: 1 }],
        ['Las unidades son 2 menos 8: se pide prestado, no se voltea.', {}],
        ['Error 3: poner el 6 debajo de las decenas.', { f3: 1 }],
        ['Cada cifra va en su puesto: unidades debajo de unidades.', {}],
      ], 'No olvides lo que llevas, nunca voltees la resta y alinea los números por la derecha.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$49 + 24$', r: '73' }, { tex: '$61 - 25$', r: '36' }, { tex: '$90 - 7$', r: '83' }], fichas: ['73', '63', '36', '44', '83', '20'], pista: 'Revisa lo que se lleva, pide prestado cuando no alcance y alinea por la derecha.' },
        'Llevando, prestando y alineando salen 73, 36 y 83.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En un cine había **215** personas. Salieron **78** y después entraron **96**. Lleva la cuenta.',
        { filas: [{ tex: '$\\text{tras salir}$', r: '137' }, { tex: '$\\text{tras entrar}$', r: '233' }, { tex: '$\\text{cambio total}$', r: '18' }], fichas: ['137', '233', '18', '163', '293', '174'], pista: 'Primero quita los que salieron y a ese resultado súmale los que entraron.' },
        '$215 - 78 = 137$, $137 + 96 = 233$: terminan 18 personas más que al comienzo.')],
  ], 'Llevar, prestar y los atajos son la misma idea: cambiar diez piezas de un puesto por una del otro.');
  EXPLORA['ari-operar-2'].practica = {
    'Sumar llevando': ['op-junta-bloques'], 'Paso a paso: sumar en columnas': ['op-columna-suma'], 'Restar prestando': ['op-quita-bloques', 'op-columna-resta'], 'Una deshace la otra': ['op-familia-cuentas'],
    'Atajo: redondear y corregir': ['op-ajusta-salto'], 'Atajo: contar lo que falta': ['op-saltos-completar'], 'Ahora sí, un problema': ['op-cuanto-falta'],
  };

  // ============================================================================== 3 · multiplicar
  const bolsas = (v, K) => {
    const g = R(v.g), n = R(v.n);
    let h = '';
    for (let i = 0; i < g; i++) { const x = 20 + i * 62; h += K.r(x, 18, 56, 76, 'fc', 12); for (let j = 0; j < n; j++) h += K.c(x + 16 + (j % 2) * 24, 34 + Math.floor(j / 2) * 22, 8, 'fa'); }
    return h + K.t(170, 128, v.t, 'b ta') + K.t(170, 156, v.r, 's tm');
  };
  const cuadros = (v, K) => {
    const f = R(v.f), c = R(v.c), k = R(v.k), u = 19, x0 = 170 - c * u / 2;
    let h = '';
    for (let j = 0; j < f; j++) for (let i = 0; i < c; i++) h += K.r(x0 + i * u + 1.5, 14 + j * u + 1.5, u - 3, u - 3, k && i >= k ? 'fg' : 'fa', 3);
    if (k && k < c) h += K.l(x0 + k * u, 8, x0 + k * u, 20 + f * u, 'lf gr');
    return h + K.t(170, 146, v.t, 'b ta') + K.t(170, 172, v.r, 's tm');
  };
  const lugares = (v, K) => {
    const k = R(v.k);
    let h = '';
    ['miles', 'cent.', 'dec.', 'unid.'].forEach((n, i) => { h += K.r(48 + i * 64, 36, 52, 46, 'fc', 8) + K.t(74 + i * 64, 24, n, 's tm'); });
    ['3', '6'].forEach((d, j) => { h += K.t(74 + (2 + j) * 64 - v.k * 64, 68, d, 'B ta'); });
    for (let j = 0; j < k; j++) h += K.t(74 + (3 - j) * 64, 68, '0', 'B tg');
    return h + K.t(170, 122, v.t, 'b ta') + K.t(170, 150, v.r, 's tm');
  };
  const cuatro = (v, K) => {
    const caja = (x, y, w, hh, cls, t, f) => K.r(x, y, w, hh, cls, 4) + K.f(f, K.t(x + w / 2, y + hh / 2 + 5, t, ''));
    return K.t(150, 22, 20, 'ta') + K.t(284, 22, 1, 'tg') + K.t(32, 60, 10, 'ta') + K.t(32, 110, 3, 'tg')
      + caja(56, 32, 190, 48, 'fa', '20 × 10 = 200', v.a) + caja(252, 32, 66, 48, 'fg', '10', v.b) + caja(56, 86, 190, 40, 'fg', '20 × 3 = 60', v.c) + caja(252, 86, 66, 40, 'ff', '3', v.d)
      + K.t(170, 156, v.t, 'b ta') + K.t(170, 180, v.r, 's tm');
  };
  const orden = (v, K) => {
    const dentro = R(v.p);
    let h = '';
    [5, 18, 2].forEach((n, i) => { h += K.r(64 + i * 78, 34, 56, 46, (dentro === 1 && i < 2) || (dentro === 2 && i !== 1) ? 'fg' : 'fc', 10) + K.t(92 + i * 78, 63, n, 'B') + (i ? K.t(53 + i * 78, 63, '×', 'b') : ''); });
    return h + K.t(170, 118, v.t, 'b ta') + K.t(170, 148, v.r, 's tm');
  };

  const renglonesProd = (v, K) => {
    const n = R(v.n);
    let h = K.t(180, 26, '43', 'B', 'end') + K.t(180, 64, '× 25', 'B', 'end') + K.l(90, 75, 192, 75);
    if (n >= 1) h += K.t(180, 100, '215', 'b ta', 'end') + K.t(210, 100, '43 × 5', 's tm', 'start');
    if (n >= 2) h += K.t(180, 126, '860', 'b tg', 'end') + K.t(210, 126, '43 × 20', 's tm', 'start');
    if (n >= 3) h += K.l(90, 136, 192, 136) + K.t(180, 160, '1 075', 'b to', 'end');
    return h + K.t(170, 188, v.t, 'ta') + K.t(170, 210, v.r, 's tm');
  };

  xpLec('ari-operar-3', [
    ['Desde cero: grupos iguales',
      xpMira('dibujo', '**Multiplicar** es contar **grupos iguales** sin contar de uno en uno. Empecemos con bolsas de naranjas.', { dib: bolsas, v: { g: 1, n: 5, t: '', r: '' }, alto: 172 }, [
        ['Una bolsa trae 5 naranjas.', { t: '5', r: '1 grupo de 5' }],
        ['Dos bolsas iguales: 5 y otras 5, son 10.', { g: 2, t: '5 + 5 = 10', r: '2 grupos de 5' }],
        ['Tres bolsas: sumamos el 5 tres veces y da 15.', { g: 3, t: '5 + 5 + 5 = 15', r: '3 grupos de 5' }],
        ['En corto se escribe 3 × 5. El signo × se lee «por».', { t: '3 × 5 = 15', r: 'cuántos grupos × cuánto trae cada uno' }],
        ['Cinco bolsas son 5 × 5, que es 25.', { g: 5, t: '5 × 5 = 25', r: '5 grupos de 5' }],
        ['Los números que se multiplican se llaman factores; el resultado, producto.', { r: 'factor × factor = producto' }],
        ['Cuando una historia diga «cinco grupos de seis», piensa en 5 × 6.', { g: 5, n: 6, t: '5 × 6 = 30', r: '5 grupos de 6' }],
      ], 'Multiplicar es sumar el mismo número varias veces: $3 \\times 5 = 5 + 5 + 5 = 15$.'),
      xpHaz('casillas', 'Cada multiplicación cuenta grupos iguales.',
        { filas: [{ tex: '$4 \\times 3$', r: '12' }, { tex: '$2 \\times 9$', r: '18' }], fichas: ['12', '7', '18', '11', '43'], pista: 'El primer número dice cuántos grupos hay y el segundo cuánto trae cada grupo.' },
        'Cuatro grupos de 3 son 12 y dos grupos de 9 son 18.')],
    ['El rectángulo y el giro',
      xpMira('dibujo', 'Si ordenas los grupos en **filas** (acostadas), queda un **rectángulo**. Las **columnas** son las de pie.', { dib: cuadros, v: { f: 1, c: 8, k: 0, t: '', r: '' }, alto: 180 }, [
        ['Esta es una fila de 8 baldosas.', { t: '1 × 8 = 8' }],
        ['Con 5 filas iguales tenemos un rectángulo.', { f: 5, t: '5 × 8', r: '5 filas, 8 en cada una' }],
        ['Se cuentan filas por columnas: son 40 baldosas.', { t: '5 × 8 = 40' }],
        ['Ahora gíralo: quedan 8 filas de 5 baldosas.', { f: 6, c: 5, t: 'al girar cambian filas y columnas', r: '' }],
        ['No entró ni salió ninguna: 8 × 5 también es 40.', { t: '8 × 5 = 5 × 8 = 40', r: 'el orden de los factores no importa' }],
        ['Las tablas de multiplicar son rectángulos: saber una te regala la otra.', { r: 'si sabes 8 × 9, ya sabes 9 × 8' }],
      ], 'Filas × columnas cuenta un rectángulo, y girarlo no cambia la cantidad.'),
      xpHaz('casillas', 'Usa el giro del rectángulo para completar.',
        { filas: [{ tex: '$9 \\times 4$', r: '36' }, { tex: '$\\text{4 filas de 9}$', r: '9 + 9 + 9 + 9' }], fichas: ['36', '13', '9 + 9 + 9 + 9', '9 + 4', '32'], pista: 'El mismo rectángulo se cuenta por filas o por columnas: mira cuántas filas hay y cuánto trae cada una.' },
        'Los dos factores se pueden cambiar de puesto.')],
    ['Partir el rectángulo',
      xpMira('dibujo', 'Una cuenta grande se **parte en dos fáciles**. Mira 6 × 14 cortando la columna 10.', { dib: cuadros, v: { f: 6, c: 14, k: 0, t: '6 × 14', r: '' }, alto: 180 }, [
        ['Este rectángulo tiene 6 filas y 14 columnas.', {}],
        ['Cortamos después de la columna 10. Quedan dos pedazos.', { k: 10, r: '14 = 10 + 4' }],
        ['El pedazo grande es 6 × 10: son 60.', { t: '6 × 10 = 60' }],
        ['El pedazo pequeño es 6 × 4: son 24.', { t: '6 × 4 = 24', r: 'el 6 multiplica a los dos' }],
        ['Juntamos los pedazos: 60 y 24 son 84.', { t: '6 × 14 = 60 + 24 = 84' }],
        ['A esto se le llama repartir: el 6 se reparte entre el 10 y el 4.', { r: 'se llama propiedad distributiva' }],
        ['Puedes cortar donde quieras, pero cortar en las decenas es lo más cómodo.', { r: 'decenas por un lado, unidades por otro' }],
      ], 'Parte un factor en pedazos cómodos, multiplica cada pedazo y suma.'),
      xpHaz('casillas', 'Calcula **8 × 12** partiendo el 12 en 10 y 2.',
        { filas: [{ tex: '$8 \\times 10$', r: '80' }, { tex: '$8 \\times 2$', r: '16' }, { tex: '$8 \\times 12$', r: '96' }], fichas: ['80', '16', '96', '82', '10', '90'], pista: 'Multiplica el 8 por cada pedazo y después junta los dos resultados.' },
        '$80 + 16 = 96$.')],
    ['Multiplicar por 10, 100 y 1 000',
      xpMira('dibujo', 'Multiplicar por **10** es facilísimo: cada cifra **sube un puesto** y queda un 0 a la derecha.', { dib: lugares, v: { k: 0, t: '36', r: '' }, alto: 166 }, [
        ['El 36 tiene 3 decenas y 6 unidades.', {}],
        ['Diez veces 36: cada unidad se vuelve decena y cada decena, centena.', { k: 1, t: '36 × 10' }],
        ['El puesto vacío se llena con un cero: 360.', { t: '36 × 10 = 360', r: 'un cero, un puesto' }],
        ['Por 100 las cifras suben dos puestos: 3 600.', { k: 2, t: '36 × 100 = 3 600', r: 'dos ceros, dos puestos' }],
        ['Por 40 se multiplica por 4 y después por 10.', { k: 1, t: '36 × 40 = 144 × 10', r: '36 × 40 = 1 440' }],
      ], 'Por 10, 100 o 1 000 las cifras suben uno, dos o tres puestos y los huecos se llenan con ceros.'),
      xpHaz('casillas', 'Multiplica subiendo los puestos.',
        { filas: [{ tex: '$8 \\times 100$', r: '800' }, { tex: '$15 \\times 1\\,000$', r: '15 000' }, { tex: '$5 \\times 30$', r: '150' }], fichas: ['800', '80', '15 000', '1 500', '150', '35'], pista: 'Cuenta los ceros del segundo número: cada uno sube las cifras un puesto.' },
        'Dos puestos, tres puestos, y 5 × 3 = 15 con un puesto más.')],
    ['Dos cifras por dos cifras',
      xpMira('dibujo', 'Con dos cifras por dos cifras, el rectángulo se corta en **cuatro pedazos**. Vamos con 21 × 13.', { dib: cuatro, v: { a: 0, b: 0, c: 0, d: 0, t: '21 × 13', r: '' }, alto: 188 }, [
        ['Partimos 21 en 20 y 1, y partimos 13 en 10 y 3.', { r: 'cuatro rectángulos' }],
        ['El pedazo grande es 20 por 10: son 200.', { a: 1 }],
        ['El de la derecha es 1 por 10, y el de abajo 20 por 3.', { b: 1, c: 1, r: '10 y 60' }],
        ['El de la esquina es 1 por 3: son 3.', { d: 1, r: '1 × 3 = 3' }],
        ['Sumamos los cuatro: 200, 10, 60 y 3 dan 273.', { t: '21 × 13 = 273' }],
        ['En columnas se hace igual en dos renglones: por 3 y por 10.', { r: '63 + 210 = 273' }],
      ], 'Se multiplica cada parte de un número por cada parte del otro y se suman los resultados.'),
      xpHaz('casillas', 'Haz **34 × 26** en dos renglones: primero por 6 y luego por 20.',
        { filas: [{ tex: '$34 \\times 6$', r: '204' }, { tex: '$34 \\times 20$', r: '680' }, { tex: '$34 \\times 26$', r: '884' }], fichas: ['204', '680', '884', '68', '272', '1 884'], pista: 'El 2 del 26 vale veinte: multiplica por 2 y sube un puesto.' },
        '$204 + 680 = 884$.')],
    ['Paso a paso: en columnas',
      xpMira('dibujo', 'En **columnas** se hacen dos renglones: uno por las **unidades** y otro por las **decenas**. Vamos con 43 × 25.', { dib: renglonesProd, v: { n: 0, t: '', r: '' }, alto: 218 }, [
        ['El 25 es 20 y 5: haremos un renglón para cada parte.', { t: '25 = 20 + 5' }],
        ['Primer renglón: 43 por 5 son 215.', { n: 1, r: '200 + 15' }],
        ['Segundo renglón: el 2 vale veinte, así que 43 por 20 son 860.', { n: 2, r: '43 × 2 = 86, y sube un puesto' }],
        ['Se suman los dos renglones: 215 más 860 son 1 075.', { n: 3, t: '43 × 25 = 1 075' }],
        ['Si olvidas el cero del segundo renglón, el resultado queda muy pequeño.', { r: '43 × 25 pasa de mil' }],
      ], 'Un renglón por las unidades, otro por las decenas terminado en cero, y al final la suma.'),
      xpHaz('casillas', 'Haz **52 × 31** en dos renglones.',
        { filas: [{ tex: '$52 \\times 1$', r: '52' }, { tex: '$52 \\times 30$', r: '1 560' }, { tex: '$52 \\times 31$', r: '1 612' }], fichas: ['52', '1 560', '1 612', '156', '208', '53'], pista: 'El 3 de 31 vale treinta: su renglón termina en cero.' },
        '$52 + 1\\,560 = 1\\,612$.')],
    ['Cambiar el orden para ir rápido',
      xpMira('dibujo', 'Cuando hay **varios factores**, puedes juntar primero los que quieras. Elige la pareja más cómoda.', { dib: orden, v: { p: 0, t: '5 × 18 × 2', r: '' }, alto: 166 }, [
        ['Tenemos tres factores: 5, 18 y 2.', {}],
        ['De izquierda a derecha toca 5 por 18: se puede, pero cuesta.', { p: 1, r: '5 × 18 = 90, y luego × 2' }],
        ['Mira que 5 y 2 forman un 10 redondo.', { p: 2, r: '5 × 2 = 10' }],
        ['Después, 10 por 18 sale de inmediato: 180.', { t: '10 × 18 = 180' }],
        ['El resultado es el mismo por los dos caminos.', { r: 'cambiar el orden no cambia el producto' }],
        ['Otras parejas cómodas son 4 con 25, que da 100, y 2 con 50.', { p: 0, r: 'búscalas antes de calcular' }],
      ], 'En una multiplicación puedes reordenar los factores: busca parejas que den 10, 100 o 1 000.'),
      xpHaz('casillas', 'Busca la pareja cómoda en **2 × 37 × 50**.',
        { filas: [{ tex: '$2 \\times 50$', r: '100' }, { tex: '$2 \\times 37 \\times 50$', r: '3 700' }], fichas: ['100', '52', '3 700', '370', '87'], pista: 'Junta primero los dos números que formen un redondo y deja el otro para el final.' },
        '$100 \\times 37 = 3\\,700$.')],
    ['Errores comunes',
      xpMira('dibujo', 'Antes de seguir, los **tres errores** que más aparecen al multiplicar.', { dib: errores, v: { m1: '3 × 4 = 7', b1: '3 × 4 = 12', f1: 0, m2: '26 × 30 = 78', b2: '26 × 30 = 780', f2: 0, m3: '5 × 13 = 53', b3: '50 + 15 = 65', f3: 0 }, alto: 190 }, [
        ['Error 1: sumar los factores en lugar de armar grupos.', { f1: 1 }],
        ['Tres grupos de 4 son 12; 3 más 4 es otra cosa.', {}],
        ['Error 2: olvidar que el 3 de 30 vale treinta.', { f2: 1 }],
        ['Multiplica por 3 y sube un puesto: aparece el cero.', {}],
        ['Error 3: repartir el 5 solo entre una de las partes.', { f3: 1 }],
        ['El 5 multiplica al 10 y también al 3.', {}],
      ], 'Grupos, no suma de factores; cuida los ceros y reparte el factor entre todas las partes.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$6 \\times 9$', r: '54' }, { tex: '$13 \\times 20$', r: '260' }, { tex: '$4 \\times 16$', r: '64' }], fichas: ['54', '15', '260', '26', '64', '46'], pista: 'Piensa en grupos, no olvides el cero y reparte el factor entre decenas y unidades.' },
        '$40 + 24 = 64$ en la última.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un bus escolar hace **12** viajes a la semana y en cada uno lleva **35** estudiantes. Calcula por partes.',
        { filas: [{ tex: '$35 \\times 10$', r: '350' }, { tex: '$35 \\times 2$', r: '70' }, { tex: '$\\text{cupos en la semana}$', r: '420' }], fichas: ['350', '70', '420', '47', '385', '3 500'], pista: 'Parte los 12 viajes en 10 y 2 y junta lo que salga.' },
        '$350 + 70 = 420$ cupos en la semana.')],
  ], 'Multiplicar es juntar grupos iguales: rectángulos, partes, ceros y cambios de orden te sirven para cualquier tamaño.');
  EXPLORA['ari-operar-3'].practica = {
    'El rectángulo y el giro': ['op-rectangulo', 'op-misma-cantidad'], 'Partir el rectángulo': ['op-parte-rectangulo'], 'Multiplicar por 10, 100 y 1 000': ['op-corre-lugares'],
    'Dos cifras por dos cifras': ['op-cuadros-cuatro'], 'Paso a paso: en columnas': ['op-columna-producto'], 'Cambiar el orden para ir rápido': ['op-pareja-facil'], 'Ahora sí, un problema': ['op-tiro-total'],
  };

  // ============================================================================== 4 · dividir
  const reparto = (v, K) => {
    const q = R(v.q), total = R(v.t), n = 5, queda = Math.max(0, total - n * q);
    let h = '';
    for (let i = 0; i < n; i++) { const x = 14 + i * 64; h += K.r(x, 14, 56, 72, 'fc', 12); for (let j = 0; j < q; j++) h += K.c(x + 16 + (j % 2) * 24, 30 + Math.floor(j / 2) * 22, 7, 'fa'); }
    for (let i = 0; i < queda; i++) h += K.c(24 + i * 17, 106, 6, 'fg');
    return h + K.t(170, 138, v.a, 'b ta') + K.t(170, 164, v.r, 's tm');
  };
  const agrupa = (v, K) => {
    const g = R(v.g);
    let h = '';
    for (let i = 0; i < g; i++) h += K.r(22 + i * 82, 18, 74, 50, 'fg', 12);
    for (let i = 0; i < 20; i++) { const j = Math.floor(i / 6), enBolsa = j < g && i < 18; h += enBolsa ? K.c(37 + j * 82 + (i % 3) * 22, 32 + Math.floor((i % 6) / 3) * 22, 7, 'fa') : K.c(30 + (i - g * 6) * 15, 94, 6, 'fa'); }
    return h + K.t(170, 132, v.t, 'b ta') + K.t(170, 158, v.r, 's tm');
  };
  const prueba = (v, K) => {
    let h = '';
    for (let i = 0; i < 4; i++) h += K.f(v.f1, K.r(22 + i * 66, 34, 62, 40, 'fa', 6) + K.t(53 + i * 66, 60, 7, 'b ta'));
    h += K.f(v.f2, K.r(286, 34, 30, 40, 'fg', 6) + K.t(301, 60, 3, 'b tg'));
    return h + K.t(170, 22, '31 repartido', 's tm') + K.t(170, 112, v.t, 'b ta') + K.t(170, 142, v.r, 's tm');
  };
  const larga = (v, K) => {
    const n = R(v.n), filas = [['cent.', '6', '2', '0'], ['dec.', '4', '1', '1'], ['unid.', '18', '6', '0']];
    let h = K.t(64, 22, '648 ÷ 3', 'ta') + K.t(140, 22, 'reparto', 's tm') + K.t(214, 22, 'a cada uno', 's tm') + K.t(292, 22, 'sobra', 's tm');
    filas.forEach(([et, a, b, c], i) => {
      const y = 56 + i * 36;
      h += K.t(54, y, et, 's tm');
      if (n > i) h += K.r(116, y - 20, 48, 28, 'fc', 6) + K.t(140, y, a, '') + K.r(190, y - 20, 48, 28, 'fg', 6) + K.t(214, y, b, '') + K.r(268, y - 20, 48, 28, 'fc', 6) + K.t(292, y, c, '');
    });
    return h + K.t(170, 166, v.t, 'b ta') + K.t(170, 188, v.r, 's tm');
  };
  const carros = (v, K) => {
    const c = R(v.c);
    let h = '';
    for (let i = 0; i < c; i++) { const x = 14 + (i % 5) * 64, y = 22 + Math.floor(i / 5) * 48, n = Math.min(4, Math.max(0, 34 - i * 4)); h += K.r(x, y, 56, 36, i === 8 ? 'fg' : 'fc', 10); for (let j = 0; j < n; j++) h += K.c(x + 11 + j * 11.5, y + 18, 4.5, 'fa'); }
    return h + K.t(170, 140, v.t, 'b ta') + K.t(170, 166, v.r, 's tm');
  };

  const saltos = (v, K) => {
    const k = R(v.k), X = q => 18 + q * 6.6;
    let h = K.l(10, 90, 330, 90, 'lm') + K.c(X(0), 90, 5, 'fA') + K.t(X(0), 116, 0, 's') + K.l(X(44), 40, X(44), 98, 'lg gr') + K.t(X(44), 30, 44, 'tg');
    for (let i = 0; i < k; i++) h += arco(K, X(i * 7), X((i + 1) * 7), 86, 40, 'la') + K.t(X((i + 1) * 7), 116, (i + 1) * 7, 's ta');
    return h + K.f(v.f, K.l(X(42), 90, X(44), 90, 'lf gr')) + K.t(170, 146, v.t, 'b ta') + K.t(170, 172, v.r, 's tm');
  };

  xpLec('ari-operar-4', [
    ['Desde cero: repartir',
      xpMira('dibujo', '**Dividir** es **repartir en partes iguales**: a todos les toca lo mismo. Mira estos dulces y estos cinco niños.', { dib: reparto, v: { q: 0, t: 15, a: '', r: '' }, alto: 176 }, [
        ['Hay 15 dulces y 5 platos, uno por niño.', { a: '15 dulces' }],
        ['Primera vuelta: un dulce para cada plato.', { q: 1, r: 'se gastaron 5 y quedan 10' }],
        ['Segunda vuelta: otro para cada uno.', { q: 2, r: 'quedan 5' }],
        ['Tercera vuelta: alcanza justo y no queda ninguno.', { q: 3, r: 'quedan 0' }],
        ['A cada uno le tocan 3. Se escribe 15 ÷ 5 = 3.', { a: '15 ÷ 5 = 3', r: '÷ se lee «dividido entre»' }],
        ['Se comprueba multiplicando: 5 platos con 3 son 15.', { r: '5 × 3 = 15' }],
        ['Si no sobra nada, la división se llama exacta: el reparto quedó completo.', { r: 'exacta: no queda ninguno suelto' }],
      ], 'Dividir reparte en partes iguales, y la multiplicación comprueba el reparto.'),
      xpHaz('casillas', 'Reparte en partes iguales.',
        { filas: [{ tex: '$12 \\div 4$', r: '3' }, { tex: '$18 \\div 2$', r: '9' }], fichas: ['3', '9', '8', '16', '6'], pista: 'Busca qué número, multiplicado por el divisor, devuelve la cantidad.' },
        '$4 \\times 3 = 12$ y $2 \\times 9 = 18$.')],
    ['Cociente y residuo',
      xpMira('dibujo', 'No siempre sale justo. Lo que le toca a cada uno es el **cociente** y lo que sobra, el **residuo**.', { dib: reparto, v: { q: 0, t: 17, a: '', r: '' }, alto: 176 }, [
        ['Ahora son 17 dulces para los mismos 5 platos.', { a: '17 ÷ 5' }],
        ['Dos vueltas: se usan 10 y quedan 7.', { q: 2, r: 'quedan 7: alcanza otra vuelta' }],
        ['Tercera vuelta: se usan 15 y quedan 2.', { q: 3, r: 'quedan 2' }],
        ['Con 2 dulces no alcanza para los 5: aquí se para.', { r: '2 es menor que 5' }],
        ['Cociente 3, residuo 2. El 5, entre quienes se reparte, es el divisor.', { a: 'cociente 3, residuo 2' }],
        ['El residuo siempre es menor que el divisor. Puede ser 0, 1, 2, 3 o 4.', { r: 'si es 5 o más, falta otra vuelta' }],
      ], 'Cociente: lo que le toca a cada uno. Residuo: lo que sobra, siempre menor que el divisor.'),
      xpHaz('casillas', 'Reparte **26** entre **4**.',
        { filas: [{ tex: '$\\text{cociente}$', r: '6' }, { tex: '$\\text{residuo}$', r: '2' }], fichas: ['6', '2', '5', '22', '4'], pista: 'Busca el resultado de la tabla del 4 que más se acerque a 26 sin pasarse.' },
        '$4 \\times 6 = 24$ y sobran 2.')],
    ['Agrupar en vez de repartir',
      xpMira('dibujo', 'La división contesta otra pregunta: **¿cuántos grupos** de cierto tamaño salen? Hay 20 canicas.', { dib: agrupa, v: { g: 0, t: '20 canicas', r: '' }, alto: 170 }, [
        ['Queremos bolsas con 6 canicas cada una.', { r: '¿cuántas bolsas se llenan?' }],
        ['Primera bolsa: salen 6 y quedan 14.', { g: 1, r: 'quedan 14' }],
        ['Segunda bolsa: quedan 8.', { g: 2, r: 'quedan 8' }],
        ['Tercera bolsa: quedan 2, que no llenan otra.', { g: 3, r: 'quedan 2' }],
        ['Salen 3 bolsas y sobran 2: 20 ÷ 6 da 3 con residuo 2.', { t: '20 ÷ 6: 3 y sobran 2' }],
        ['Repartir y agrupar usan la misma cuenta, con distinta pregunta.', { r: '¿cuánto a cada uno? o ¿cuántos grupos?' }],
        ['Antes de dividir, pregúntate qué representa cada número de la historia.', { r: 'el divisor: personas o tamaño' }],
      ], 'Dividir sirve para saber cuánto toca a cada uno o cuántos grupos completos se arman.'),
      xpHaz('casillas', 'Arma grupos de **5** con **33** fichas.',
        { filas: [{ tex: '$\\text{grupos completos}$', r: '6' }, { tex: '$\\text{fichas sueltas}$', r: '3' }], fichas: ['6', '3', '7', '28', '5'], pista: 'Cuenta de cinco en cinco sin pasarte de la cantidad que hay.' },
        'Seis grupos usan 30 y quedan 3.')],
    ['Paso a paso: saltar hasta el número',
      xpMira('dibujo', 'Para hallar el cociente se dan **saltos** del tamaño del divisor, sin pasarse. Vamos con 44 ÷ 7.', { dib: saltos, v: { k: 0, f: 0, t: '44 ÷ 7', r: '' }, alto: 180 }, [
        ['Salimos del cero y cada salto mide 7.', { r: '¿cuántos saltos caben hasta 44?' }],
        ['Dos saltos llegan a 14. Todavía falta mucho.', { k: 2, r: '7, 14' }],
        ['Cuatro saltos llegan a 28. Seguimos.', { k: 4, r: '7, 14, 21, 28' }],
        ['Seis saltos llegan a 42, muy cerca de la meta.', { k: 6, r: 'otro salto llegaría a 49: se pasa' }],
        ['Del 42 al 44 sobran 2: ese es el residuo.', { f: 1, t: '6 y sobran 2', r: '44 = 7 × 6 + 2' }],
      ], 'El cociente es la cantidad de saltos que caben; el residuo, lo que falta para llegar a la meta.'),
      xpHaz('casillas', 'Salta de **6 en 6** hasta **50**, sin pasarte.',
        { filas: [{ tex: '$\\text{último salto cae en}$', r: '48' }, { tex: '$\\text{saltos que caben}$', r: '8' }, { tex: '$\\text{sobran}$', r: '2' }], fichas: ['48', '8', '2', '54', '9', '4'], pista: 'Recorre la tabla del 6 y detente antes de pasar la meta.' },
        '$50 = 6 \\times 8 + 2$.')],
    ['La comprobación',
      xpMira('dibujo', 'Toda división se puede **comprobar**: los grupos más lo que sobró devuelven la cantidad inicial.', { dib: prueba, v: { f1: 0, f2: 0, t: '31 ÷ 4', r: '' }, alto: 156 }, [
        ['Dividimos 31 entre 4. Vamos a revisar el resultado.', {}],
        ['Salen 7 para cada uno: cuatro pedazos de 7.', { f1: 1, r: '4 × 7 = 28' }],
        ['Y quedan 3 que no alcanzaron a repartirse.', { f2: 1, r: 'residuo 3' }],
        ['Si juntas todo, vuelven los 31.', { t: '4 × 7 + 3 = 31' }],
        ['La cantidad repartida se llama dividendo.', { r: 'dividendo = divisor × cociente + residuo' }],
        ['Con esa regla también se encuentra un dividendo escondido.', { r: 'arma los grupos y suma lo que sobra' }],
      ], 'Dividendo = divisor × cociente + residuo. Si no da, algo quedó mal.'),
      xpHaz('casillas', 'Encuentra el número que, entre **9**, da **4** y sobra **7**.',
        { filas: [{ tex: '$9 \\times 4$', r: '36' }, { tex: '$\\text{el número}$', r: '43' }], fichas: ['36', '43', '20', '13', '29'], pista: 'Arma primero los grupos completos y después añade lo que sobró.' },
        '$36 + 7 = 43$.')],
    ['Dividir números grandes',
      xpMira('dibujo', 'Los números grandes se reparten **puesto por puesto**: primero las centenas, luego decenas y unidades.', { dib: larga, v: { n: 0, t: '', r: '' }, alto: 198 }, [
        ['Vamos a repartir 648 entre 3 personas.', { r: '6 centenas, 4 decenas y 8 unidades' }],
        ['Centenas: 6 entre 3 da 2 para cada uno y no sobra.', { n: 1 }],
        ['Decenas: 4 entre 3 da 1 y sobra 1 decena.', { n: 2, r: 'esa decena no se pierde' }],
        ['La decena sobrante vale 10 unidades: con las 8 son 18.', { n: 3, r: '18 unidades' }],
        ['18 entre 3 da 6. Leyendo lo que toca: 216.', { t: '648 ÷ 3 = 216' }],
        ['Si en un puesto no alcanza, se escribe 0 y todo pasa al siguiente.', { r: 'ejemplo: 520 ÷ 5 = 104' }],
        ['Al final se comprueba multiplicando el resultado por el divisor.', { r: '216 × 3 = 648' }],
      ], 'Se reparte de izquierda a derecha; lo que sobra se convierte en diez piezas del puesto siguiente.'),
      xpHaz('casillas', 'Divide **525 ÷ 5**, puesto por puesto.',
        { filas: [{ tex: '$\\text{centenas para cada uno}$', r: '1' }, { tex: '$\\text{decenas para cada uno}$', r: '0' }, { tex: '$\\text{resultado}$', r: '105' }], fichas: ['1', '0', '105', '15', '5', '150'], pista: 'Si las decenas no alcanzan para repartir, escribe cero y júntalas con las unidades.' },
        '2 decenas no alcanzan para 5: va un 0 y quedan 25 unidades.')],
    ['Qué hacer con lo que sobra',
      xpMira('dibujo', 'El residuo no siempre se ignora. Lee la pregunta: **34 personas** viajan en carros de **4**.', { dib: carros, v: { c: 0, t: '34 ÷ 4', r: '' }, alto: 176 }, [
        ['Dividimos 34 entre 4: da 8 y sobran 2.', { c: 8, t: '8 y sobran 2' }],
        ['¿Cuántos carros van llenos? Solo 8.', { r: 'carros llenos: 8' }],
        ['¿Cuántos carros se necesitan para que viajen todos? Se pide uno más.', { c: 9, t: '9 carros', r: 'los 2 que sobran también viajan' }],
        ['¿Cuántas personas van en ese último carro? El residuo: 2.', { r: 'respuesta: 2' }],
        ['La cuenta es la misma, pero las respuestas son tres distintas.', { t: '8, 9 o 2' }],
        ['Por eso, antes de responder, vuelve a leer qué te preguntaron.', { r: 'la pregunta decide la respuesta' }],
      ], 'Después de dividir, vuelve a la pregunta: ¿grupos completos, un grupo más o lo que sobra?'),
      xpHaz('casillas', 'Hay **23** fotos y en cada hoja del álbum caben **6**.',
        { filas: [{ tex: '$\\text{hojas llenas}$', r: '3' }, { tex: '$\\text{hojas que se usan}$', r: '4' }, { tex: '$\\text{fotos en la última}$', r: '5' }], fichas: ['3', '4', '5', '6', '17'], pista: 'Divide una sola vez y mira qué quiere saber cada renglón.' },
        '$23 = 6 \\times 3 + 5$: tres llenas, una cuarta con 5 fotos.')],
    ['Errores comunes',
      xpMira('dibujo', 'Estos son los **errores** que más aparecen al dividir.', { dib: errores, v: { m1: '19 ÷ 3: 5 y 4', b1: '19 ÷ 3: 6 y 1', f1: 0, m2: '816 ÷ 8 = 12', b2: '816 ÷ 8 = 102', f2: 0, m3: '6 ÷ 0 = 0', b3: 'no se puede', f3: 0 }, alto: 190 }, [
        ['Error 1: dejar un residuo más grande que el divisor.', { f1: 1 }],
        ['Si sobran 4 y se reparte entre 3, alcanza una vuelta más.', {}],
        ['Error 2: saltarse el cero cuando un puesto no alcanza.', { f2: 1 }],
        ['La decena no alcanza para 8: se escribe 0 y se sigue.', {}],
        ['Error 3: creer que se puede dividir entre cero.', { f3: 1 }],
        ['Repartir entre nadie no tiene sentido: esa división no existe.', {}],
      ], 'Residuo menor que el divisor, no te saltes ceros y nunca se divide entre cero.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$\\text{residuo de 25 ÷ 7}$', r: '4' }, { tex: '$612 \\div 6$', r: '102' }, { tex: '$0 \\div 6$', r: '0' }], fichas: ['4', '11', '102', '12', '0', '6'], pista: 'Deja un residuo pequeño, no olvides el cero del medio y piensa en repartir nada.' },
        'Repartir cero entre 6 sí se puede: a cada uno le toca 0.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En una fiesta hay **75** sillas y en cada mesa se sientan **8** personas, una por silla. Arma las mesas.',
        { filas: [{ tex: '$\\text{mesas completas}$', r: '9' }, { tex: '$\\text{sillas que sobran}$', r: '3' }, { tex: '$\\text{mesas para usar todas}$', r: '10' }], fichas: ['9', '3', '10', '8', '11', '67'], pista: 'Divide las sillas entre las de cada mesa y lee bien qué pregunta cada renglón.' },
        '$75 = 8 \\times 9 + 3$: nueve mesas completas y una más para las 3 sillas.')],
  ], 'Repartir o agrupar, cociente y residuo, la comprobación y leer la pregunta: eso es dividir.');
  EXPLORA['ari-operar-4'].practica = {
    'Cociente y residuo': ['op-reparte-platos', 'op-residuos-valen'], 'Agrupar en vez de repartir': ['op-llena-cajas'], 'La comprobación': ['op-arma-igualdad', 'op-numero-escondido'],
    'Dividir números grandes': ['op-division-larga'], 'Qué hacer con lo que sobra': ['op-que-sobra'], 'Ahora sí, un problema': ['op-saltos-resto'],
  };

  // ============================================================================== 5 · el orden de las operaciones
  // Renglones de una cuenta que se van resolviendo: se ven los primeros n.
  const pasos = lineas => (v, K) => {
    const n = R(v.n);
    let h = '';
    lineas.slice(0, n).forEach((l, i) => { h += K.r(60, 12 + i * 34, 220, 28, i === n - 1 ? 'fg' : 'fc', 8) + K.t(170, 32 + i * 34, l, 'b'); });
    const y = Math.max(164, 30 + lineas.length * 34);
    return h + K.t(170, y, v.t, 'ta') + K.t(170, y + 22, v.r, 's tm');
  };
  const caminos = (v, K) => K.t(170, 28, '6 + 2 × 4', 'B ta')
    + K.f(v.a, K.r(18, 52, 146, 78, 'ff', 10) + K.t(91, 80, '6 + 2 = 8', '') + K.t(91, 112, '8 × 4 = 32', ''))
    + K.f(v.b, K.r(176, 52, 146, 78, 'fo', 10) + K.t(249, 80, '2 × 4 = 8', '') + K.t(249, 112, '6 + 8 = 14', ''))
    + K.t(170, 156, v.t, 'b') + K.t(170, 180, v.r, 's tm');
  const cuadrado = (v, K) => {
    const s = R(v.s), x0 = 170 - s * 11;
    let h = '';
    for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) h += K.r(x0 + i * 22 + 1.5, 12 + j * 22 + 1.5, 19, 19, 'fa', 3);
    return h + K.t(170, 142, v.t, 'b ta') + K.t(170, 170, v.r, 's tm');
  };
  const izq = pasos(['24 ÷ 4 × 2', '6 × 2', '12']);

  xpLec('ari-operar-5', [
    ['Desde cero: una cuenta, un resultado',
      xpMira('dibujo', 'Una cuenta con **varias operaciones** puede dar resultados distintos si cada uno la hace a su manera.', { dib: caminos, v: { a: 0, b: 0, t: '', r: '' }, alto: 190 }, [
        ['Mira esta cuenta: tiene una suma y una multiplicación.', { t: '¿cuánto da?' }],
        ['Una persona suma primero y le sale 32.', { a: 1 }],
        ['Otra multiplica primero y le sale 14.', { b: 1 }],
        ['La cuenta es una sola: no puede tener dos resultados.', { t: 'hace falta un acuerdo' }],
        ['El acuerdo mundial: la multiplicación va antes. El correcto es 14.', { a: 0.3, t: '6 + 2 × 4 = 14' }],
        ['Piensa: son 6 sueltos y 2 paquetes de 4.', { r: 'los paquetes se cuentan antes de juntarlos' }],
        ['Las calculadoras científicas siguen ese mismo acuerdo.', { r: 'una sola cuenta, un solo resultado' }],
      ], 'Para que todos obtengan lo mismo hay un orden acordado para hacer las operaciones.'),
      xpHaz('casillas', 'Haz primero la multiplicación.',
        { filas: [{ tex: '$3 + 5 \\times 2$', r: '13' }, { tex: '$4 \\times 2 + 1$', r: '9' }], fichas: ['13', '16', '9', '12'], pista: 'Resuelve el pedazo del signo por, y solo después suma lo que quede.' },
        '$3 + 10 = 13$ y $8 + 1 = 9$.')],
    ['Por y entre van primero',
      xpMira('dibujo', '**Multiplicaciones y divisiones** se resuelven antes que **sumas y restas**. Vamos paso a paso.', { dib: pasos(['18 − 12 ÷ 3 + 5', '18 − 4 + 5', '14 + 5', '19']), v: { n: 1, t: '', r: '' }, alto: 196 }, [
        ['Esta cuenta tiene resta, división y suma.', { r: 'busca primero por y entre' }],
        ['La división va primero: 12 entre 3 es 4. Lo demás se copia.', { n: 2, t: '12 ÷ 3 = 4' }],
        ['Quedan resta y suma: se hacen de izquierda a derecha.', { n: 3, t: '18 − 4 = 14' }],
        ['Y al final, la suma: el resultado es 19.', { n: 4, t: '14 + 5 = 19' }],
        ['Copiar lo que no toca evita perder números por el camino.', { r: 'una operación por renglón' }],
        ['Antes de calcular, señala con el dedo la operación que va primero.', { r: 'primero se mira, después se calcula' }],
      ], 'Primero × y ÷; después + y −. En cada renglón, una sola operación.'),
      xpHaz('casillas', 'Primero por y entre, después más y menos.',
        { filas: [{ tex: '$20 - 3 \\times 4$', r: '8' }, { tex: '$7 + 16 \\div 8$', r: '9' }], fichas: ['8', '68', '9', '2', '5'], pista: 'Rodea mentalmente la multiplicación o la división y cámbiala por su resultado.' },
        '$20 - 12 = 8$ y $7 + 2 = 9$.')],
    ['Los paréntesis',
      xpMira('dibujo', 'Un **paréntesis** ( ) es un aviso: «**esto se hace primero**», sin importar qué operación tenga adentro.', { dib: pasos(['(6 + 2) × 4', '8 × 4', '32']), v: { n: 1, t: '', r: '' }, alto: 196 }, [
        ['Los mismos números de antes, ahora con paréntesis.', { r: 'lo de adentro va primero' }],
        ['Primero lo de adentro: 6 más 2 es 8.', { n: 2, t: '6 + 2 = 8' }],
        ['Después se multiplica: 8 por 4 es 32.', { n: 3, t: '8 × 4 = 32' }],
        ['Sin paréntesis daba 14: el paréntesis cambia la historia.', { r: 'son dos cuentas distintas' }],
        ['En la tienda: 20 000 menos (lo del pan más lo de la leche).', { t: 'devuelta = pago − (compras)', r: 'primero se junta la compra' }],
        ['Si hay un paréntesis dentro de otro, empieza por el de más adentro.', { r: 'de adentro hacia afuera' }],
      ], 'Lo que está entre paréntesis se resuelve antes que todo lo demás.'),
      xpHaz('casillas', 'Mira dónde está el paréntesis en cada una.',
        { filas: [{ tex: '$(10 - 4) \\times 3$', r: '18' }, { tex: '$10 - 4 \\times 2$', r: '2' }], fichas: ['18', '2', '12', '30', '16'], pista: 'Con paréntesis, lo de adentro; sin paréntesis, primero la multiplicación.' },
        '$6 \\times 3 = 18$, y $10 - 8 = 2$.')],
    ['Las potencias',
      xpMira('dibujo', 'Una **potencia** es multiplicar un número por sí mismo. El numerito de arriba, el **exponente**, dice cuántas veces.', { dib: cuadrado, v: { s: 1, t: '', r: '' }, alto: 184 }, [
        ['Este cuadrado de lado 1 tiene una baldosa.', { t: '1' }],
        ['Con lado 3 hay 3 filas de 3: son 9.', { s: 3, t: '3 × 3 = 9' }],
        ['En corto se escribe 3 con un 2 arriba: «tres al cuadrado».', { t: '3² = 9', r: 'no es 3 × 2' }],
        ['Con lado 5 son 5 filas de 5: veinticinco.', { s: 5, t: '5² = 5 × 5 = 25', r: '' }],
        ['Si el exponente es 3, van tres veces: 2 por 2 por 2.', { s: 2, t: '2³ = 2 × 2 × 2 = 8', r: 'se lee «dos al cubo»' }],
        ['En el orden, las potencias van después del paréntesis y antes de por.', { r: '3 + 2² = 3 + 4 = 7' }],
        ['El número grande se llama base; el pequeño de arriba, exponente.', { s: 2, t: '2³', r: 'base 2, exponente 3' }],
      ], 'La potencia dice cuántas veces se multiplica un número, y se calcula antes de × y ÷.'),
      xpHaz('casillas', 'Escribe las copias que se multiplican y calcula.',
        { filas: [{ tex: '$6^2$', r: '36' }, { tex: '$10^3$', r: '1 000' }, { tex: '$2 \\times 4^2$', r: '32' }], fichas: ['36', '12', '1 000', '30', '32', '64'], pista: 'El exponente cuenta cuántas veces aparece la base. En la última, la potencia va primero.' },
        '$6 \\times 6$, $10 \\times 10 \\times 10$ y $2 \\times 16$.')],
    ['De izquierda a derecha',
      xpMira('dibujo', 'Cuando hay operaciones **del mismo nivel**, como ÷ y ×, se hacen **de izquierda a derecha**.', { dib: izq, v: { n: 1, t: '', r: '' }, alto: 196 }, [
        ['Aquí hay una división y una multiplicación seguidas.', { r: 'ninguna manda sobre la otra' }],
        ['Se lee como un renglón: primero la de la izquierda.', { t: '24 ÷ 4 = 6' }],
        ['Con ese 6 se hace la multiplicación.', { n: 2, t: '6 × 2' }],
        ['El resultado es 12.', { n: 3, t: '6 × 2 = 12' }],
        ['Si multiplicaras primero saldría 3, que está mal.', { r: '24 ÷ 8 = 3 sería otra cuenta' }],
        ['Con sumas y restas pasa igual: de izquierda a derecha.', { r: '10 − 3 + 2 = 9' }],
        ['Es como leer un renglón: no saltes adelante para hacer lo que te gusta.', { r: 'orden de lectura entre iguales' }],
      ], '× y ÷ valen lo mismo; + y − también. Entre iguales manda el orden de lectura.'),
      xpHaz('casillas', 'Avanza de izquierda a derecha.',
        { filas: [{ tex: '$15 - 6 + 4$', r: '13' }, { tex: '$48 \\div 6 \\times 2$', r: '16' }], fichas: ['13', '5', '16', '4', '25'], pista: 'Haz la operación que aparece primero leyendo y usa ese resultado en la siguiente.' },
        '$9 + 4 = 13$ y $8 \\times 2 = 16$.')],
    ['Paso a paso: un renglón a la vez',
      xpMira('dibujo', 'Para no perderse se escribe **un renglón por paso**: cambia una operación por su resultado y copia lo demás.', { dib: pasos(['30 − 2 × (4 + 1) + 7', '30 − 2 × 5 + 7', '30 − 10 + 7', '20 + 7', '27']), v: { n: 1, t: '', r: '' }, alto: 230 }, [
        ['Esta cuenta mezcla resta, multiplicación, paréntesis y suma.', { r: 'primero busca el paréntesis' }],
        ['Paréntesis: 4 más 1 es 5. Todo lo demás se copia igual.', { n: 2, t: '4 + 1 = 5' }],
        ['Sigue la multiplicación: 2 por 5 son 10.', { n: 3, t: '2 × 5 = 10' }],
        ['Quedan resta y suma. La resta está primero: 30 menos 10.', { n: 4, t: '30 − 10 = 20' }],
        ['Último renglón: 20 más 7. La cuenta vale 27.', { n: 5, t: '20 + 7 = 27' }],
      ], 'Un renglón, una operación. Lo que no se usa se copia exactamente igual.'),
      xpHaz('casillas', 'Calcula **50 − (3 + 5) × 4**, un paso a la vez.',
        { filas: [{ tex: '$\\text{paréntesis}$', r: '8' }, { tex: '$\\text{producto}$', r: '32' }, { tex: '$\\text{resultado}$', r: '18' }], fichas: ['8', '32', '18', '47', '168', '12'], pista: 'Resuelve lo de adentro, después multiplica y deja la resta para el final.' },
        '$50 - 8 \\times 4 = 50 - 32 = 18$.')],
    ['Armar cuentas',
      xpMira('capas', 'Juntemos todas las reglas en **una sola cuenta**: paréntesis, potencia, por y, al final, restas y sumas.', { expr: '40 - 2 * ( 9 - 6 ) ^ 2 + 5' }, [
        ['Primero el paréntesis: 9 menos 6 es 3.', {}, '$9 - 6 = 3$'],
        ['Ahora la potencia: 3 al cuadrado es 9.', {}, '$3^2 = 9$'],
        ['Sigue la multiplicación: 2 por 9 es 18.', {}, '$2 \\times 9 = 18$'],
        ['De izquierda a derecha: 40 menos 18 es 22.', {}, '$40 - 18 = 22$'],
        ['Por último, 22 más 5: el resultado es 27.', {}, '$22 + 5 = 27$'],
      ], 'Paréntesis, potencias, × y ÷, y al final + y −, siempre de izquierda a derecha.'),
      xpHaz('capas', 'Ahora tú. Toca cada operación cuando le corresponda.', { expr: '6 + 3 * ( 8 - 5 ) ^ 2 - 10' },
        'Paréntesis 3, potencia 9, producto 27, y $6 + 27 - 10 = 23$.')],
    ['Errores comunes',
      xpMira('dibujo', 'Los **tres errores** que más cambian un resultado.', { dib: errores, v: { m1: '5 + 5 × 5 = 50', b1: '5 + 25 = 30', f1: 0, m2: '4² = 8', b2: '4² = 16', f2: 0, m3: '9 − 5 + 2 = 2', b3: '4 + 2 = 6', f3: 0 }, alto: 190 }, [
        ['Error 1: calcular de corrido, como se va leyendo.', { f1: 1 }],
        ['La multiplicación va primero: cinco más veinticinco.', {}],
        ['Error 2: multiplicar la base por el exponente.', { f2: 1 }],
        ['Cuatro al cuadrado es 4 por 4, no 4 por 2.', {}],
        ['Error 3: creer que la suma siempre va antes que la resta.', { f3: 1 }],
        ['Valen lo mismo: primero la que está a la izquierda.', {}],
        ['Antes de contestar, repasa el orden de tu cuenta renglón por renglón.', {}],
      ], 'No calcules de corrido, la potencia no es un por, y suma y resta se hacen en el orden en que aparecen.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$8 + 2 \\times 6$', r: '20' }, { tex: '$7^2$', r: '49' }, { tex: '$14 - 8 + 5$', r: '11' }], fichas: ['20', '60', '49', '14', '11', '1'], pista: 'Revisa qué va primero, cuántas veces se repite la base y desde qué lado se avanza.' },
        '$8 + 12 = 20$, $7 \\times 7 = 49$ y $6 + 5 = 11$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En la papelería compras **4** cuadernos de **3 000** y **2** lapiceros de **1 500**, y pagas con **20 000**.',
        { filas: [{ tex: '$4 \\times 3\\,000$', r: '12 000' }, { tex: '$12\\,000 + 2 \\times 1\\,500$', r: '15 000' }, { tex: '$20\\,000 - 15\\,000$', r: '5 000' }], fichas: ['12 000', '15 000', '5 000', '27 000', '7 000', '8 000'], pista: 'Cada producto por separado, después se junta la compra y al final se mira la devuelta.' },
        'La cuenta completa: $20\\,000 - (4 \\times 3\\,000 + 2 \\times 1\\,500) = 5\\,000$.')],
  ], 'El orden es paréntesis, potencias, por y entre, más y menos; entre iguales, de izquierda a derecha.');
  EXPLORA['ari-operar-5'].practica = {
    'Por y entre van primero': ['op-primero-toca'], 'Los paréntesis': ['parentesis-justo', 'op-signos-recibo'], 'Las potencias': ['op-baldosas-potencia'],
    'Paso a paso: un renglón a la vez': ['op-por-capas'], 'Armar cuentas': ['op-pon-signos', 'op-mismo-valor'], 'Ahora sí, un problema': ['op-tiro-orden'],
  };
}
