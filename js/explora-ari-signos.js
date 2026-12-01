// Aritmética · mundo «Números con Signo» (spec 2026-12-01-aritmetica-mundos): la explicación de cada lección, desde casi cero
// y mezclada con los ejercicios (`practica`). Ejemplos propios, que no son los de los ejercicios ni los del gimnasio.
{
  const R = Math.round;
  const clip = x => Math.max(0, Math.min(1, x));
  const entre = (x, a, b) => Math.max(a, Math.min(b, x));
  // Recta de −8 a 8 a la altura y: un entero cada 18 puntos.
  const X = n => 170 + n * 18;
  const regla = (K, y) => {
    let h = K.l(18, y, 322, y, 'lm');
    for (let t = -8; t <= 8; t++) h += K.l(X(t), y - (t ? 4 : 8), X(t), y + (t ? 4 : 8), t ? 'lm' : 'la gr') + K.t(X(t), y + 24, K.sig(t), t ? 's tm' : 's ta');
    return h;
  };
  // Cuadro de errores: a la izquierda lo que se escribe mal y a la derecha lo correcto. pares: [[mal, bien], …]; v { f0, f1… }
  const errores = pares => (v, K) => K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to') + pares.map(([m, b], i) => {
    const y = 56 + i * 42;
    return K.f(v[`f${i}`], K.r(12, y - 22, 154, 34, 'ff', 8) + K.t(89, y, m) + K.l(40, y - 5, 138, y - 5, 'lf') + K.r(174, y - 22, 154, 34, 'fo', 8) + K.t(251, y, b));
  }).join('');
  const SIN = { f0: 0, f1: 0, f2: 0, f3: 0 };

  // ====================================================================================== lección 1 · orden y distancia
  const termometro = (v, K) => {
    const Y = t => 100 - t * 13;
    let h = K.r(62, 12, 16, 176, 'fc', 8) + K.c(70, 192, 13, v.t < -0.05 ? 'fF' : 'fA') + K.r(66, Y(v.t), 8, 184 - Y(v.t), v.t < -0.05 ? 'fF' : 'fA', 4);
    for (let t = -6; t <= 6; t += 2) h += K.l(56, Y(t), 62, Y(t), 'lm') + K.t(48, Y(t) + 4, K.sig(t), t ? 's tm' : 's ta', 'end');
    return h + K.l(78, Y(0), 104, Y(0), 'la gr') + K.t(122, Y(0) + 4, 'cero', 's ta') + K.t(238, 58, v.a, 'ta') + K.t(238, 100, v.b, 'tg') + K.t(238, 142, v.c, 's tm');
  };
  const mar = (v, K) => {
    const Y = n => 92 - n * 12;
    let h = K.r(10, Y(0), 190, 76, 'fa', 6) + K.l(10, Y(0), 200, Y(0), 'la gr') + K.t(214, Y(0) + 5, '0', 'ta');
    h += K.f(v.vg, K.l(60, Y(0), 60, Y(v.g), 'lg d') + K.p([[60, Y(v.g) - 12], [72, Y(v.g)], [60, Y(v.g) + 10], [48, Y(v.g)]], 'fg') + K.t(90, Y(v.g) + 5, K.sig(R(v.g)), 'tg'));
    h += K.f(v.vs, K.l(132, Y(0), 132, Y(v.s), 'lf d') + K.r(112, Y(v.s) - 8, 40, 16, 'ff', 8) + K.t(176, Y(v.s) + 5, K.sig(R(v.s)), 'tf'));
    h += K.t(274, 44, v.a, 's tg') + K.t(274, 130, v.b, 's tf') + K.t(274, 160, v.c, 's ta');
    return h + K.f(v.m, K.r(14, 178, 150, 28, 'fo', 8) + K.t(89, 197, 'tienes 10: +10', 's') + K.r(176, 178, 150, 28, 'ff', 8) + K.t(251, 197, 'debes 10: −10', 's'));
  };
  const hundido = (v, K) => {
    const Y = n => 100 - n * 16;
    let h = K.r(76, Y(0), 190, 80, 'fa', 6) + K.l(76, Y(-5), 76, Y(5), 'lm');
    for (let n = -5; n <= 5; n++) h += K.l(72, Y(n), 80, Y(n), n ? 'lm' : 'la gr') + K.t(60, Y(n) + 4, K.sig(n), n ? 's tm' : 's ta', 'end');
    return h + K.l(80, Y(0), 266, Y(0), 'la gr') + K.t(296, Y(0) + 4, 'mar', 's ta') + K.l(170, Y(0), 170, Y(v.p), 'lg d');
  };
  const compara = (v, K) => {
    const p = (n, c, t) => K.c(X(n), 100, 8, c) + K.t(X(n), 76, K.sig(R(n)), t);
    return regla(K, 100) + p(v.x, 'fa', 'b ta') + p(v.y, 'fg', 'b tg') + K.t(170, 34, v.a, 'b') + K.t(170, 160, v.b, 's tm');
  };
  const reflejo = (v, K) => {
    const Z = n => 170 + n * 20, m = v.x * (1 - 2 * clip(v.m));
    let h = K.l(18, 96, 322, 96, 'lm');
    for (let t = -7; t <= 7; t++) h += K.l(Z(t), t ? 92 : 88, Z(t), t ? 100 : 104, t ? 'lm' : 'la gr') + K.t(Z(t), 120, K.sig(t), t ? 's tm' : 's ta');
    h += K.l(170, 40, 170, 86, 'la d') + K.t(170, 30, 'espejo', 's tm') + K.c(Z(v.x), 96, 8, 'fa') + K.t(Z(v.x), 72, K.sig(R(v.x)), 'b ta');
    h += K.f(clip(v.m), K.c(Z(m), 96, 8, 'fg')) + K.f(clip(v.m * 3 - 2), K.t(Z(m), 72, K.sig(R(m)), 'b tg'));
    return h + K.t(170, 160, v.a, 'b');
  };
  const cintaCero = (v, K) => {
    const Z = n => 170 + n * 20, n = R(Math.abs(v.x));
    let h = K.l(18, 90, 322, 90, 'lm');
    for (let t = -7; t <= 7; t++) h += K.l(Z(t), t ? 86 : 82, Z(t), t ? 94 : 98, t ? 'lm' : 'la gr') + K.t(Z(t), 114, K.sig(t), t ? 's tm' : 's ta');
    h += K.r(Z(Math.min(0, v.x)), 64, Math.abs(Z(v.x) - 170), 11, 'fA', 2) + K.c(Z(v.x), 90, 8, 'fg');
    return h + K.t(170, 40, `${n} ${n === 1 ? 'paso' : 'pasos'} desde el 0`, 'ta') + K.t(170, 148, v.a, 'b') + K.t(170, 172, v.b, 'b tg');
  };
  const tramo = (v, K) => {
    const dir = Math.sign(v.b - v.a) || 1, k = Math.floor(v.n + 0.001);
    let h = regla(K, 96);
    for (let i = 0; i < v.n - 0.02; i++) {
      const g = clip(v.n - i), c = X(v.a + dir * (i + 0.5));
      h += K.arc(c, 96, 9, dir > 0 ? 180 : 0, dir > 0 ? 180 - 180 * g : 180 * g, i % 2 ? 'lg gr' : 'la gr');
    }
    h += K.c(X(v.a), 96, 7, 'fa') + K.c(X(v.b), 96, 7, 'fg') + K.t(X(v.a), 70, K.sig(R(v.a)), 'b ta') + K.t(X(v.b), 70, K.sig(R(v.b)), 'b tg');
    return h + K.t(170, 30, k ? `${k} ${k === 1 ? 'paso' : 'pasos'}` : '¿cuántos pasos?', 'b') + K.t(170, 160, v.t, 'ta');
  };
  const dosLados = (v, K) => {
    let h = regla(K, 100) + K.c(X(v.c), 100, 8, 'fn') + K.t(X(v.c), 52, `parte de ${K.sig(R(v.c))}`, 's');
    h += K.ar(X(v.c), 74, X(v.c + v.d * v.rd), 74, 'la gr') + K.f(v.rd, K.c(X(v.c + v.d * v.rd), 100, 6, 'fA'));
    h += K.ar(X(v.c), 84, X(v.c - v.d * v.ri), 84, 'lg gr') + K.f(v.ri, K.c(X(v.c - v.d * v.ri), 100, 6, 'fg'));
    return h + K.t(170, 26, `a ${R(v.d)} pasos`, 'ta') + K.t(170, 160, v.t, 'b');
  };

  xpLec('ari-signos-1', [
    ['Desde cero: bajo cero',
      xpMira('dibujo', 'Empecemos desde cero. ¿Qué quiere decir un número con **signo menos**? Mira un termómetro.', { dib: termometro, v: { t: 0, a: '', b: '', c: '' }, alto: 212 }, [
        ['Un termómetro dice qué tan caliente o frío está algo, en grados.', { t: 4, a: 'se mide en grados' }],
        ['El cero es una marca especial: allí el agua empieza a congelarse.', { t: 0, b: '0: el agua se hiela' }],
        ['Por encima del cero contamos como siempre: 1, 2, 3 grados.', { t: 3, a: 'arriba: 1, 2, 3', b: '' }],
        ['Si hace todavía más frío que cero, seguimos contando hacia abajo.', { t: -4, a: 'debajo del cero', b: '¿cómo se escribe?' }],
        ['Cuatro grados bajo cero se escribe −4 y se lee «menos cuatro».', { b: '−4: menos cuatro' }],
        ['Aquí el signo menos no es una resta: dice de qué lado del cero está.', { c: 'el signo dice el lado' }],
      ], 'Un número negativo, como −4, está debajo del cero; uno positivo, como 4, está encima.'),
      xpHaz('casillas', 'Escribe cada temperatura como un número.',
        { filas: [{ tex: '$\\text{5 bajo cero}$', r: '−5' }, { tex: '$\\text{7 sobre cero}$', r: '7' }], fichas: ['−5', '5', '7', '−7'], pista: 'Lo que está bajo cero lleva el signo menos.' },
        'Bajo cero: con signo menos. Sobre cero: sin signo, o con +.')],
    ['Arriba y abajo del cero',
      xpMira('dibujo', 'El cero no vive solo en el termómetro. Sirve de **punto de partida** para muchas cosas.', { dib: mar, v: { g: 0, s: 0, vg: 0, vs: 0, m: 0, a: '', b: '', c: '' }, alto: 212 }, [
        ['La orilla del mar es un punto de partida: allí ponemos el 0.', { c: 'el mar es el 0' }],
        ['Una cometa vuela 4 metros sobre el mar. Se escribe 4, o también +4.', { g: 4, vg: 1, a: 'cometa: +4', c: '' }],
        ['Un buzo nada 6 metros bajo el mar. Se escribe −6.', { s: -6, vs: 1, b: 'buzo: −6' }],
        ['Los dos se alejaron del 0, pero en sentidos contrarios.', { c: 'sentidos opuestos' }],
        ['Con la plata es igual: tener 10 mil es +10 y deber 10 mil es −10.', { m: 1, c: '' }],
        ['En un edificio, el segundo sótano es el piso −2: está bajo la calle.', { c: 'sótano 2: −2' }],
      ], 'Antes de escribir el signo, pregunta de qué lado del cero está la cosa.'),
      xpHaz('dibujo', 'Arrastra el punto hasta **3 metros bajo el mar**.', { dib: hundido, v: { p: 0 }, alto: 200,
        manijas: [{ k: 'p', min: -5, max: 5, paso: 1, en: v => [170, 100 - v.p * 16], de: (x, y) => (100 - y) / 16, rot: v => String(v.p).replace('-', '−') }],
        metas: { p: -3 }, lee: v => `$${v.p}$`, pista: 'Debajo del mar los números llevan signo menos: una marca es un metro.' },
        'Tres metros bajo el mar se escribe −3.')],
    ['La recta de los enteros',
      xpMira('recta', 'Acostemos el termómetro: queda la **recta numérica**, el mapa de todos estos números.', { modo: 'llegar', min: -8, max: 8, desde: 0 }, [
        ['La recta numérica es una línea con marcas separadas siempre igual.', { de: 0, a: 0 }],
        ['A la derecha del 0 van 1, 2, 3 y los demás números positivos.', { de: 0, a: 3, zona: 'pos' }],
        ['A la izquierda van −1, −2, −3: son los números negativos.', { de: 0, a: -3, zona: 'neg' }],
        ['Para ubicar el −4, parte del 0 y da cuatro pasos a la izquierda.', { de: 0, a: -4, marcas: [-4], ms: 1800 }],
        ['El 0 no es positivo ni negativo: es la frontera entre los dos lados.', { de: -4, a: 0, zona: 'ambas', marcas: [0] }],
        ['Los positivos, los negativos y el cero juntos se llaman números enteros.', { de: 0, a: 0, zona: 'ambas' }],
      ], 'Positivos a la derecha del 0, negativos a la izquierda: todos ellos son enteros.'),
      xpHaz('recta', 'Lleva la ficha desde el 0 hasta el número **−7**.', { modo: 'llegar', min: -8, max: 8, desde: 0, meta: -7, pista: 'El signo dice hacia dónde y el número, cuántos pasos.' },
        'Siete pasos a la izquierda del 0: ahí vive el −7.')],
    ['Quién es menor',
      xpMira('dibujo', 'Con negativos, el número «más grande» a la vista no siempre es el **mayor**. Vamos despacio.', { dib: compara, v: { x: -6, y: 2, a: '', b: '' }, alto: 176 }, [
        ['Comparar dos números es decir cuál es menor, es decir, cuál va más abajo.', { b: 'menor: más abajo' }],
        ['El signo < se lee «es menor que» y su punta señala al más pequeño.', { a: '< es «menor que»' }],
        ['En la recta siempre es menor el que está más a la izquierda.', { b: 'izquierda: menor' }],
        ['Aquí −6 está a la izquierda de 2, entonces −6 < 2.', { a: '−6 < 2' }],
        ['Ahora −6 y −1. Otra vez gana la izquierda: −6 < −1.', { y: -1, a: '−6 < −1' }],
        ['Piensa en el frío: 6 bajo cero es más frío que 1 bajo cero.', { b: 'más frío: menor' }],
        ['El signo > dice lo contrario: −1 > −6 se lee «−1 es mayor que −6».', { a: '−1 > −6' }],
      ], 'Menor es el que queda más a la izquierda, aunque su cifra parezca grande.'),
      xpHaz('casillas', 'Pon el **menor** de cada pareja.',
        { filas: [{ tex: '$\\text{entre } -4 \\text{ y } -8$', r: '−8' }, { tex: '$\\text{entre } -1 \\text{ y } 0$', r: '−1' }], fichas: ['−4', '−8', '−1', '0'], pista: 'Imagina la recta y busca cuál queda más a la izquierda.' },
        'Entre dos negativos es menor el que está más lejos del 0.')],
    ['El opuesto',
      xpMira('dibujo', 'Cada número tiene una pareja al otro lado del cero. Se llama su **opuesto**.', { dib: reflejo, v: { x: 4, m: 0, a: '' }, alto: 176 }, [
        ['El opuesto de un número es su reflejo en un espejo puesto en el 0.', { m: 0 }],
        ['El 4 está 4 pasos a la derecha; su reflejo, 4 pasos a la izquierda.', { m: 1 }],
        ['Por eso el opuesto de 4 es −4. La distancia al 0 es la misma.', { a: 'opuesto de 4: −4' }],
        ['Funciona en los dos sentidos: el opuesto de −4 es 4.', { x: -4, a: 'opuesto de −4: 4' }],
        ['Un menos delante de un paréntesis pide el opuesto: −(−4) = 4.', { a: '−(−4) = 4' }],
        ['Con varios menos hay un reflejo por cada uno, de adentro hacia afuera.', { x: 2, m: 0, a: '−(−(−2))' }],
        ['El 2 pasa a −2, luego a 2 y por último a −2: −(−(−2)) = −2.', { m: 1, a: '−(−(−2)) = −2' }],
      ], 'El opuesto cambia de lado sin cambiar la distancia al 0.'),
      xpHaz('recta', 'Mueve tu ficha hasta que su **reflejo** caiga en el **3**.', { modo: 'espejo', min: -8, max: 8, desde: 0, meta: 3, pista: 'El reflejo queda a la misma distancia del 0, en el otro lado.' },
        'La ficha en −3 tiene su opuesto en 3.')],
    ['El valor absoluto',
      xpMira('dibujo', 'A veces solo importa **qué tan lejos** del cero está un número, sin decir de qué lado.', { dib: cintaCero, v: { x: 0, a: '', b: '' }, alto: 188 }, [
        ['El valor absoluto de un número es su distancia al 0, contada en pasos.', { a: 'distancia al 0' }],
        ['Del 0 al −4 hay 4 pasos, hacia la izquierda.', { x: -4 }],
        ['Se escribe con dos rayitas: |−4| = 4, «valor absoluto de menos 4».', { a: '|−4| = 4' }],
        ['Del 0 al 4 también hay 4 pasos, así que |4| = 4.', { x: 4, b: '|4| = 4' }],
        ['Una distancia no puede ser negativa: el resultado nunca lleva menos.', { a: 'nunca es negativo', b: '' }],
        ['El 0 no está lejos de sí mismo: |0| = 0.', { x: 0, a: '|0| = 0' }],
        ['Dos números opuestos tienen el mismo valor absoluto.', { x: -4, a: '|−4| = |4|' }],
      ], 'El valor absoluto cuenta pasos hasta el 0: por eso no es negativo.'),
      xpHaz('casillas', 'Pon el valor absoluto de cada número.',
        { filas: [{ tex: '$|{-9}|$', r: '9' }, { tex: '$|6|$', r: '6' }], fichas: ['9', '−9', '6', '−6'], pista: 'Cuenta los pasos hasta el 0: una distancia no lleva menos.' },
        'Nueve pasos y seis pasos: las distancias son positivas.')],
    ['La distancia entre dos números',
      xpMira('dibujo', '¿Y la distancia entre dos números que no son el cero? Se **cuentan los pasos** de uno a otro.', { dib: tramo, v: { a: -3, b: 4, n: 0, t: '' }, alto: 176 }, [
        ['La distancia entre dos números es cuántos pasos hay de uno al otro.', { t: 'de −3 a 4' }],
        ['Primero de −3 hasta el 0: se dan 3 pasos.', { n: 3, t: '3 pasos hasta el 0' }],
        ['Del 0 hasta el 4 son 4 pasos más: en total, 7.', { n: 7, t: '3 + 4 = 7' }],
        ['Ahora dos negativos, −8 y −3. Se cuentan solo los pasos entre ellos.', { a: -8, b: -3, n: 0, t: 'del mismo lado' }],
        ['De −8 a −3 hay 5 pasos, aunque ninguno cruza el cero.', { n: 5, t: '8 − 3 = 5' }],
        ['En lados distintos las partes se suman; en el mismo lado, se restan.', { t: 'mira de qué lado están' }],
      ], 'La distancia entre dos números se cuenta paso a paso y siempre es positiva.'),
      xpHaz('recta', 'Arrastra hasta el punto que está **8 pasos** a la derecha de **−5**.', { modo: 'distancia', min: -8, max: 8, ancla: -5, desde: -5, meta: 3, pista: 'Cuenta primero hasta el 0 y luego lo que falta.' },
        'De −5 al 0 hay 5 pasos y faltan 3: llegas al 3.'),
      xpMira('dibujo', 'Una pista de distancia no dice el **lado**. Veamos qué pasa y cómo se resuelve con dos pistas.', { dib: dosLados, v: { c: 1, d: 4, rd: 0, ri: 0, t: '' }, alto: 176 }, [
        ['Si solo sabes la distancia a un punto, hay dos lugares posibles.', { t: 'a 4 pasos de 1' }],
        ['Cuatro pasos a la derecha de 1 está el 5.', { rd: 1, t: 'derecha: 5' }],
        ['Y cuatro pasos a la izquierda de 1 está el −3. Los dos sirven.', { ri: 1, t: '−3  o  5' }],
        ['Otra pista: a 2 pasos de −5 pueden estar el −7 o el −3.', { c: -5, d: 2, t: '−7  o  −3' }],
        ['El lugar que cumple las dos pistas es el que se repite: −3.', { t: 'se repite el −3' }],
      ], 'Una distancia deja dos lugares; una segunda distancia permite elegir uno.'),
      xpHaz('recta', 'Toca los **dos** números que están a **6 pasos** del **−2**.', { modo: 'dos', min: -8, max: 8, ancla: -2, dist: 6, metas: [-8, 4], pista: 'Cuenta hacia la derecha y después hacia la izquierda.' },
        'Seis pasos desde −2 llevan a −8 o a 4.')],
    ['Errores comunes',
      xpMira('dibujo', 'Antes del problema, cuatro tropiezos muy comunes. Míralos para **no caer** en ellos.', { dib: errores([['−8 > −2', '−8 < −2'], ['|−4| = −4', '|−4| = 4'], ['−(−6) = −6', '−(−6) = 6'], ['de −3 a 4: 1', 'de −3 a 4: 7']]), v: { ...SIN }, alto: 200 }, [
        ['Primer error: creer que −8 es mayor que −2 porque 8 supera a 2.', { f0: 1 }],
        ['En la recta, −8 está más a la izquierda: es el menor.', {}],
        ['Segundo error: dejar un menos en el resultado de un valor absoluto.', { f1: 1 }],
        ['Tercero: olvidar que dos menos seguidos son dos vueltas.', { f2: 1 }],
        ['Cuarto: restar 4 menos 3 cuando los números están en lados distintos.', { f3: 1 }],
        ['Ojo con −|3|: primero la distancia, 3, y después su opuesto, −3.', {}],
      ], 'Mira la recta antes de decidir: te dice el orden, el lado y la distancia.'),
      xpHaz('casillas', 'Calcula mirando bien dónde está cada signo.',
        { filas: [{ tex: '$-(-12)$', r: '12' }, { tex: '$|{-15}|$', r: '15' }, { tex: '$-|3|$', r: '−3' }], fichas: ['12', '−12', '15', '−15', '−3', '3'], pista: 'Resuelve de adentro hacia afuera: primero el paréntesis o las rayitas.' },
        'Las rayitas dan una distancia; un menos de afuera pide después el opuesto.')],
    ['Ahora sí, un problema',
      xpHaz('recta', 'En una carretera recta, un paradero está en el kilómetro **−1**. Toca los dos puntos que quedan a **6 km** de él.', { modo: 'dos', min: -8, max: 8, ancla: -1, dist: 6, metas: [-7, 5], pista: 'Desde el paradero se puede avanzar hacia cualquiera de los dos lados.' },
        'Desde −1, seis kilómetros llevan a −7 o a 5.')],
  ], 'El signo dice el lado del cero y el valor absoluto, la distancia. Más a la izquierda, menor.');
  EXPLORA['ari-signos-1'].practica = { 'Arriba y abajo del cero': ['sg-altura'], 'La recta de los enteros': ['recta-muda'], 'Quién es menor': ['sg-orden'], 'El opuesto': ['sg-espejo'], 'El valor absoluto': ['sg-gemelos'], 'La distancia entre dos números': ['sg-pasos-entre', 'dos-radares'], 'Ahora sí, un problema': ['sg-sonar'] };

  // ======================================================================================= lección 2 · sumar y restar
  // Fichas: redondas (+1) arriba y cuadradas (−1) abajo; las primeras v.par parejas se cancelan.
  const parejas = (v, K) => {
    const a = R(v.a), d = R(v.d), k = Math.min(a, d, R(v.par)), x = i => 26 + i * 36;
    let h = '';
    for (let i = 0; i < a; i++) h += K.f(i < k ? 0.25 : 1, K.c(x(i), 58, 15, 'fa') + K.t(x(i), 63, '+1', 's'));
    for (let i = 0; i < d; i++) h += K.f(i < k ? 0.25 : 1, K.r(x(i) - 15, 90, 30, 30, 'ff', 6) + K.t(x(i), 110, '−1', 's'));
    for (let i = 0; i < k; i++) h += K.l(x(i), 73, x(i), 90, 'lg gr');
    return h + K.t(170, 24, v.t, 'ta') + K.t(170, 160, v.r, 'b');
  };
  const paseo = (v, K) => regla(K, 110) + K.c(X(v.de), 110, 6, 'fg') + K.l(X(v.de), 80, X(v.de), 104, 'lg d')
    + K.ar(X(v.de), 80, X(v.x), 80, v.x < v.de - 0.05 ? 'lf gr' : 'la gr') + K.c(X(v.x), 110, 8, 'fa') + K.t(170, 40, v.r, 'b');
  const meta = (v, K) => {
    const x = v.de + (v.a - v.de) * clip(v.n);
    return regla(K, 110) + K.c(X(v.de), 110, 6, 'fa') + K.c(X(v.a), 110, 11, 'fn') + K.t(X(v.de), 66, 'sale', 's ta') + K.t(X(v.a), 66, 'meta', 's tg')
      + K.ar(X(v.de), 84, X(x), 84, v.a < v.de ? 'lf gr' : 'la gr') + K.t(170, 32, v.r, 'b');
  };
  const volteo = (v, K) => K.f(v.a ? 1 : 0, K.r(14, 12, 128, 36, 'ff', 8) + K.t(78, 35, v.a)) + K.f(v.b ? 1 : 0, K.ar(148, 30, 184, 30, 'la gr') + K.r(190, 12, 136, 36, 'fo', 8) + K.t(258, 35, v.b))
    + regla(K, 118) + K.c(X(v.de), 118, 6, 'fg') + K.ar(X(v.de), 88, X(v.x), 88, v.x < v.de - 0.05 ? 'lf gr' : 'la gr') + K.c(X(v.x), 118, 8, 'fa');
  const ladrillos = (v, K) => {
    const caja = (x, y, s) => K.r(x - 34, y - 18, 68, 36, s ? 'fa' : 'fc d', 6) + K.t(x, y + 5, s, 'b');
    return caja(170, 30, v.top) + caja(132, 76, v.m1) + caja(208, 76, v.m2) + caja(94, 122, v.b1) + caja(170, 122, v.b2) + caja(246, 122, v.b3) + K.t(170, 172, v.t, 'ta');
  };
  const LAD = { top: '', m1: '', m2: '', b1: '', b2: '', b3: '', t: '' };

  xpLec('ari-signos-2', [
    ['Desde cero: sumar es juntar',
      xpMira('dibujo', 'Empecemos con algo que se puede tocar: **fichas**. Con ellas se entiende cualquier suma con signos.', { dib: parejas, v: { a: 0, d: 0, par: 0, t: '', r: '' }, alto: 176 }, [
        ['Cada ficha redonda vale +1: algo que tienes, como una moneda.', { a: 4, t: '+1: lo que tienes' }],
        ['Cada ficha cuadrada vale −1: algo que debes, como un vale de tienda.', { a: 0, d: 3, t: '−1: lo que debes' }],
        ['Sumar es juntar fichas. Juntar 4 y 3 fichas redondas da 7.', { a: 7, d: 0, t: 'juntar 4 y 3', r: '4 + 3 = 7' }],
        ['Juntar deudas hace crecer la deuda: 4 vales y 3 vales son 7 vales.', { a: 0, d: 7, t: 'juntar deudas', r: '(−4) + (−3) = −7' }],
        ['El paréntesis solo sirve para separar el signo + del número negativo.', { t: 'el paréntesis separa' }],
        ['Con signos iguales se suman las cantidades y se deja ese mismo signo.', { t: 'signos iguales: suma' }],
      ], 'Sumar es juntar. Si los dos son deudas, el resultado es una deuda más grande.'),
      xpHaz('casillas', 'Junta las fichas en tu cabeza y pon cada resultado.',
        { filas: [{ tex: '$(-2) + (-6)$', r: '−8' }, { tex: '$5 + 4$', r: '9' }], fichas: ['−8', '8', '9', '−9', '4'], pista: 'Si las dos fichas son de la misma clase, cuenta cuántas hay en total.' },
        'Dos deudas suman deuda; dos ganancias suman ganancia.')],
    ['Fichas que se cancelan',
      xpMira('dibujo', '¿Y si juntamos fichas de **distinta clase**? Pasa algo muy útil.', { dib: parejas, v: { a: 6, d: 2, par: 0, t: '6 + (−2)', r: '' }, alto: 176 }, [
        ['Ahora signos distintos: 6 fichas redondas y 2 cuadradas.', { t: '6 + (−2)' }],
        ['Una redonda y una cuadrada juntas valen 0: es una pareja neutra.', { par: 1, t: 'tener 1 y deber 1: 0' }],
        ['Se cancelan dos parejas y sobran 4 redondas: 6 + (−2) = 4.', { par: 2, r: '6 + (−2) = 4' }],
        ['Otro caso: 3 redondas y 8 cuadradas. Se forman tres parejas.', { a: 3, d: 8, par: 3, t: '3 + (−8)', r: '' }],
        ['Sobran 5 cuadradas, o sea 5 deudas: 3 + (−8) = −5.', { r: '3 + (−8) = −5' }],
        ['Gana la clase que tiene más fichas; el tamaño es lo que sobra.', { t: 'gana el grupo mayor' }],
        ['Poner una pareja neutra más no cambia el valor: sigue siendo −5.', { a: 4, d: 9, par: 4, t: 'una pareja más', r: '4 + (−9) = −5' }],
      ], 'Signos distintos: se cancelan parejas y queda lo que sobra, con su signo.'),
      xpHaz('casillas', 'Cancela las parejas y pon lo que queda.',
        { filas: [{ tex: '$7 + (-3)$', r: '4' }, { tex: '$2 + (-9)$', r: '−7' }], fichas: ['4', '−4', '10', '−7', '7', '11'], pista: 'Empareja una ganancia con una deuda hasta que se acabe una de las dos clases.' },
        'El signo es el del grupo más grande y se resta el pequeño.')],
    ['Caminar por la recta',
      xpMira('dibujo', 'La misma suma se puede **caminar** en la recta, que sirve para números más grandes.', { dib: paseo, v: { de: -6, x: -6, r: '' }, alto: 150 }, [
        ['Sumar un número positivo es caminar hacia la derecha.', { r: '−6 + 4' }],
        ['Desde −6 sumamos 4: cuatro pasos a la derecha, hasta −2.', { x: -2, r: '−6 + 4 = −2' }],
        ['Sumar un número negativo es caminar hacia la izquierda.', { de: 3, x: 3, r: '3 + (−8)' }],
        ['Desde 3 sumamos −8: ocho pasos a la izquierda, hasta −5.', { x: -5, r: '3 + (−8) = −5' }],
        ['Restar un positivo también lleva a la izquierda: desde 2 restamos 6.', { de: 2, x: 2, r: '2 − 6' }],
        ['Llegamos a −4. En un termómetro esto es bajar 6 grados.', { x: -4, r: '2 − 6 = −4' }],
      ], 'Subir o sumar positivos: a la derecha. Bajar o sumar negativos: a la izquierda.'),
      xpHaz('recta', 'Empieza en **1** y camina la suma **1 + (−7)**.', { modo: 'salto', min: -8, max: 8, desde: 1, suma: -7, meta: -6, pista: 'Sumar un negativo lleva hacia la izquierda, un paso por cada unidad.' },
        'Siete pasos a la izquierda desde 1 llegan a −6.')],
    ['El número que falta',
      xpMira('dibujo', 'A veces conoces **dónde empiezas y dónde terminas**, y te falta el número que se sumó.', { dib: meta, v: { de: -2, a: 3, n: 0, r: '' }, alto: 150 }, [
        ['Empezamos en −2 y queremos terminar en 3. ¿Qué número se suma?', { r: '−2 + ? = 3' }],
        ['Primero el sentido: 3 está a la derecha de −2, así que es positivo.', { r: 'a la derecha: +' }],
        ['Después el tamaño: 2 pasos hasta el 0 y otros 3 hasta la meta.', { n: 1, r: '2 + 3 = 5 pasos' }],
        ['Se sumó 5. Comprobamos: −2 + 5 = 3.', { r: '−2 + 5 = 3' }],
        ['Ahora de 4 a −1: la meta queda a la izquierda, se suma un negativo.', { de: 4, a: -1, n: 0, r: '4 + ? = −1' }],
        ['Son cinco pasos hacia atrás: 4 + (−5) = −1.', { n: 1, r: '4 + (−5) = −1' }],
      ], 'El número que falta es el camino de la salida a la meta: sentido y pasos.'),
      xpHaz('casillas', '¿Qué número se suma para hacer cada viaje?',
        { filas: [{ tex: '$\\text{de } -4 \\text{ a } 2$', r: '6' }, { tex: '$\\text{de } 3 \\text{ a } -3$', r: '−6' }], fichas: ['6', '−6', '2', '−2', '0'], pista: 'Decide primero si vas a la derecha o a la izquierda y luego cuenta.' },
        'A la derecha se suma un positivo; a la izquierda, un negativo.')],
    ['Restar es sumar el opuesto',
      xpMira('dibujo', 'Restar un negativo asusta, pero tiene un truco que se entiende: **sumar el opuesto**.', { dib: volteo, v: { a: '', b: '', de: -5, x: -5 }, alto: 150 }, [
        ['Tu saldo es −5 y te perdonan una deuda de 3: subes hasta −2.', { a: '−5 − (−3)', x: -2 }],
        ['Quitar una deuda de 3 hace lo mismo que sumar 3: te sube.', { b: '−5 + 3 = −2' }],
        ['Esa es la regla: restar un número es sumar su opuesto.', {}],
        ['2 − (−4) se convierte en 2 + 4: caminamos a la derecha hasta 6.', { a: '2 − (−4)', b: '2 + 4 = 6', de: 2, x: 6 }],
        ['5 − 9 se convierte en 5 + (−9): vamos a la izquierda hasta −4.', { a: '5 − 9', b: '5 + (−9) = −4', de: 5, x: -4 }],
        ['Cambian solo dos cosas: la resta y el signo del número que se resta.', { a: '−3 − (−5)', b: '−3 + 5', de: -3, x: -3 }],
        ['El primer número no cambia: −3 + 5 llega hasta 2.', { b: '−3 + 5 = 2', x: 2 }],
      ], 'Resta convertida en suma: se cambia el signo del segundo número y se camina.'),
      xpHaz('casillas', 'Convierte cada resta en suma y pon el resultado.',
        { filas: [{ tex: '$4 - 10$', r: '−6' }, { tex: '$-1 - (-8)$', r: '7' }], fichas: ['−6', '6', '7', '−9', '14'], pista: 'Deja quieto el primer número; cambia la resta por suma y el segundo por su opuesto.' },
        '4 + (−10) = −6 y −1 + 8 = 7.')],
    ['Cuentas largas',
      xpMira('dibujo', 'Con varios números seguidos no hay que correr: **un movimiento a la vez**, o agrupando.', { dib: paseo, v: { de: -4, x: -4, r: '' }, alto: 150 }, [
        ['Esta cuenta se camina de izquierda a derecha, empezando en −4.', { r: '−4 + 9 − 6 + 2' }],
        ['Primero −4 + 9: nueve pasos a la derecha, hasta 5.', { x: 5, r: '−4 + 9 = 5' }],
        ['Luego restamos 6: seis pasos a la izquierda, hasta −1.', { de: 5, x: -1, r: '5 − 6 = −1' }],
        ['Y sumamos 2: terminamos en 1.', { de: -1, x: 1, r: '−1 + 2 = 1' }],
        ['Atajo: junta lo que suma, 9 y 2, y lo que resta, 4 y 6.', { de: 1, r: '11 y −10' }],
        ['Al juntar los dos grupos: 11 + (−10) = 1. El mismo resultado.', { r: '11 + (−10) = 1' }],
      ], 'Cada signo va pegado al número que le sigue: así se pueden agrupar.'),
      xpHaz('casillas', 'Haz cada cuenta, un movimiento a la vez.',
        { filas: [{ tex: '$-5 + 8 - 4$', r: '−1' }, { tex: '$7 - 12 + 3$', r: '−2' }], fichas: ['−1', '1', '−2', '2', '−9'], pista: 'Resuelve las dos primeras y al resultado aplícale la tercera.' },
        '−5 + 8 = 3 y 3 − 4 = −1; 7 − 12 = −5 y −5 + 3 = −2.'),
      xpMira('dibujo', 'Las sumas con signo también arman **pirámides** y cuadros. Se resuelven con las mismas ideas.', { dib: ladrillos, v: { ...LAD }, alto: 188 }, [
        ['En una pirámide, cada ladrillo es la suma de los dos de abajo.', { b1: '4', b2: '−7', b3: '2' }],
        ['Encima de 4 y −7 va su suma: 4 + (−7) = −3.', { m1: '−3', t: '4 + (−7) = −3' }],
        ['Encima de −7 y 2 va −5. Y en la punta, −3 + (−5) = −8.', { m2: '−5', top: '−8', t: '−3 + (−5) = −8' }],
        ['Si falta uno de abajo, pregunta qué número se suma para llegar arriba.', { b1: '?', t: '? + (−7) = −3' }],
        ['En un cuadro mágico cada línea suma lo mismo: esa es la meta.', { t: '2 + ? + (−6) = −1' }],
        ['Los dos conocidos suman −4; para llegar a −1 se suma 3.', { t: '2 + 3 + (−6) = −1' }],
      ], 'Para hallar un número que falta en una suma, mira cuánto hay y cuánto debe quedar.'),
      xpHaz('casillas', 'Halla un ladrillo de arriba y el número que falta para llegar a otro.',
        { filas: [{ tex: '$\\text{sobre } -9 \\text{ y } 5$', r: '−4' }, { tex: '$\\text{con } 6 \\text{ da } -2$', r: '−8' }], fichas: ['−4', '4', '−8', '8', '−14'], pista: 'En el primero suma los dos; en el segundo, camina desde el 6 hasta la meta.' },
        '−9 + 5 = −4, y desde 6 hay que sumar −8 para llegar a −2.')],
    ['Errores comunes',
      xpMira('dibujo', 'Estos son los cuatro tropiezos más frecuentes al **sumar y restar** con signos.', { dib: errores([['−4 + (−3) = 7', '−4 + (−3) = −7'], ['2 − (−4) = −2', '2 − (−4) = 6'], ['−8 + 5 = −13', '−8 + 5 = −3'], ['3 − 9 = 6', '3 − 9 = −6']]), v: { ...SIN }, alto: 200 }, [
        ['Primer error: volver positiva una suma de deudas. Siguen siendo deuda.', { f0: 1 }],
        ['Segundo: restar un negativo como si nada. Se suma el opuesto.', { f1: 1 }],
        ['Tercero: sumar las cantidades cuando los signos son distintos. Se cancelan.', { f2: 1 }],
        ['Cuarto: voltear la resta. 3 − 9 no es 9 − 3.', { f3: 1 }],
        ['Si dudas, camina en la recta: te muestra el signo y el tamaño.', {}],
      ], 'Antes de responder, pregunta si el resultado debía quedar arriba o abajo del 0.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$-7 + 4$', r: '−3' }, { tex: '$-2 - 5$', r: '−7' }, { tex: '$1 - (-6)$', r: '7' }], fichas: ['−3', '3', '−7', '7', '−11'], pista: 'Convierte las restas en sumas y mira si los signos son iguales o distintos.' },
        '−7 + 4 = −3; −2 + (−5) = −7; 1 + 6 = 7.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Una cuenta tiene **15** mil. Pagan un recibo de **22**, llegan **4** y el banco les **descuenta 6**. Pon el saldo después de cada paso, en miles.',
        { filas: [{ tex: '$\\text{tras el recibo}$', r: '−7' }, { tex: '$\\text{tras lo que llega}$', r: '−3' }, { tex: '$\\text{tras el descuento}$', r: '−9' }], fichas: ['−7', '−3', '−9', '7', '9', '3'], pista: 'Pagar y descontar restan; lo que llega suma. Cada paso parte del saldo anterior.' },
        '15 − 22 = −7, después −7 + 4 = −3 y al final −3 − 6 = −9.')],
  ], 'Signos iguales se suman; distintos se cancelan. Restar es sumar el opuesto.');
  EXPLORA['ari-signos-2'].practica = { 'Fichas que se cancelan': ['sg-neutros'], 'Caminar por la recta': ['termometro-cambio'], 'El número que falta': ['sg-salto-falta'], 'Restar es sumar el opuesto': ['sg-opuesto-suma', 'arma-viaje'], 'Cuentas largas': ['sg-magico', 'sg-piramide'], 'Ahora sí, un problema': ['sg-ascensor'] };

  // ================================================================================== lección 3 · multiplicar y dividir
  const bolsas = (v, K) => {
    const g = R(v.g), neg = v.neg >= 0.5;
    let h = '';
    for (let i = 0; i < g; i++) {
      const y = 50 + i * 38;
      h += K.r(84, y - 16, 156, 32, 'fn', 8) + K.t(72, y + 5, `bolsa ${i + 1}`, 's tm', 'end');
      for (let j = 0; j < 4; j++) h += neg ? K.r(96 + j * 36, y - 10, 20, 20, 'ff', 4) : K.c(106 + j * 36, y, 11, 'fa');
      h += K.t(274, y + 5, neg ? '−4' : '4', neg ? 'tf' : 'ta');
    }
    return h + K.t(170, 20, v.t, 'ta') + K.t(170, 172, v.r, 'b');
  };
  const columna = (v, K) => {
    let h = '';
    for (let i = 0; i < 6; i++) {
      const k = 3 - i, y = 24 + i * 29, f = clip(v.n - i), f2 = k < 0 ? `(${K.sig(k)})` : `${k}`;
      h += K.f(f, K.t(150, y, `${f2} · (−5)`, 'b', 'end') + K.t(170, y, '=', 'tm') + K.t(214, y, K.sig(k * -5), k < 0 ? 'b to' : 'b'));
      if (i) h += K.f(f, K.ar(254, y - 25, 254, y - 6, 'lo') + K.t(284, y - 10, '+5', 's to'));
    }
    return h + K.t(170, 204, v.t, 'ta');
  };
  const camino = (v, K) => {
    const x = X(v.x);
    return regla(K, 110) + K.c(x, 72, 8, 'fa') + K.l(x, 80, x, 96, 'la gr') + K.l(x, 96, x - 7, 106, 'la') + K.l(x, 96, x + 7, 106, 'la')
      + K.ar(x - 14, 72, x - 44 < 14 ? 14 : x - 44, 72, 'lg gr') + K.t(170, 30, v.a, 'ta') + K.t(170, 164, v.b, 'b');
  };
  const reparto = (v, K) => {
    const Z = n => 170 + n * 6, paso = v.d * Math.sign(v.q), n = Math.abs(v.q);
    let h = K.l(16, 108, 324, 108, 'lm') + K.l(170, 99, 170, 117, 'la gr') + K.t(170, 134, '0', 's ta') + K.c(Z(v.m), 108, 10, 'fn') + K.t(entre(Z(v.m), 30, 310), 134, K.sig(R(v.m)), 's tg');
    for (let i = 0; i < n - 0.02; i++) {
      const g = clip(n - i), a = Z(paso * i), b = Z(paso * (i + g)), c = (a + b) / 2;
      h += `<path class="xl ${v.q < 0 ? 'lf' : 'la'} gr" d="M${K.n(a)} 108 Q${K.n(c)} ${K.n(108 - 32 * g)} ${K.n(b)} 108"/>`;
    }
    return h + K.t(170, 36, v.a, 'b') + K.t(170, 168, v.b, 'b ta');
  };
  const copias = (v, K) => {
    const e = R(v.e), W = 74, x0 = 170 - e * W / 2, neg = v.neg >= 0.5, fuera = v.fuera >= 0.5;
    let h = K.t(170, 36, v.t, 'B ta');
    if (fuera) h += K.t(x0 - 6, 105, '−', 'B tf', 'end');
    for (let i = 0; i < e; i++) {
      h += K.r(x0 + i * W + 8, 76, W - 16, 44, neg ? 'ff' : 'fa', 8) + K.t(x0 + i * W + W / 2, 105, neg ? '−4' : '4', 'b');
      if (i) h += K.t(x0 + i * W, 103, '·', 'b');
    }
    return h + K.t(170, 164, v.r, 'b tg');
  };
  const cuatro = (v, K) => [v.n1, v.n2, v.n3, v.n4].map((s, i) => K.r(22 + i * 76, 22, 66, 44, s.startsWith('−') ? 'ff' : 'fa', 10) + K.t(55 + i * 76, 50, s, 'b')).join('')
    + K.t(170, 112, v.p, 'b ta') + K.t(170, 148, v.s, 'b tg');

  xpLec('ari-signos-3', [
    ['Desde cero: repetir lo mismo',
      xpMira('dibujo', 'Antes de hablar de signos, recordemos qué es **multiplicar**: contar grupos iguales sin ir de uno en uno.', { dib: bolsas, v: { g: 0, neg: 0, t: '', r: '' }, alto: 184 }, [
        ['Multiplicar es sumar el mismo número varias veces.', { g: 1, t: 'una bolsa de 4' }],
        ['Tres bolsas con 4 monedas cada una son 4 + 4 + 4 = 12.', { g: 3, t: 'tres bolsas', r: '4 + 4 + 4 = 12' }],
        ['Se escribe 3 · 4. El punto se lee «por»; 3 y 4 son factores y 12, el producto.', { t: '3 veces el 4', r: '3 · 4 = 12' }],
        ['Ahora una bolsa trae 4 vales de deuda: la bolsa vale −4.', { g: 1, neg: 1, t: 'una bolsa de deuda', r: '' }],
        ['Tres bolsas así son (−4) + (−4) + (−4), o sea −12.', { g: 3, t: 'tres bolsas de deuda', r: '3 · (−4) = −12' }],
        ['Entonces un número positivo por uno negativo da un negativo.', { t: 'más por menos: menos' }],
        ['El orden no cambia el producto: (−4) · 3 también es −12.', { r: '(−4) · 3 = −12' }],
      ], 'Repetir una deuda da deuda: positivo por negativo es negativo.'),
      xpHaz('casillas', 'Cada producto es una deuda repetida. Pon el resultado.',
        { filas: [{ tex: '$5 \\cdot (-2)$', r: '−10' }, { tex: '$(-6) \\cdot 3$', r: '−18' }], fichas: ['−10', '10', '−18', '18', '3'], pista: 'Piensa en grupos iguales de deudas y cuenta cuánto suman.' },
        'Con un solo número negativo, el producto es negativo.')],
    ['El patrón que lo explica',
      xpMira('dibujo', '¿Y **menos por menos**? No hay que memorizarlo: basta seguir un patrón.', { dib: columna, v: { n: 0, t: '' }, alto: 214 }, [
        ['En esta columna cada renglón repite el −5 una vez menos que el anterior.', { n: 1 }],
        ['Tres veces −5 es −15 y dos veces −5 es −10.', { n: 2 }],
        ['Al quitar una repetición quitas una deuda: el resultado sube 5.', { t: 'sube de 5 en 5' }],
        ['Siguen 1 · (−5) = −5 y 0 · (−5) = 0. El patrón se mantiene.', { n: 4 }],
        ['El renglón siguiente es (−1) · (−5). Sube otros 5 y da 5.', { n: 5 }],
        ['Y (−2) · (−5) da 10. Para no romper el patrón, menos por menos es más.', { n: 6, t: 'menos por menos: más' }],
      ], 'El patrón sube de forma pareja: por eso el producto de dos negativos es positivo.'),
      xpHaz('casillas', 'Sigue la columna del −3, que ahora sube de 3 en 3.',
        { filas: [{ tex: '$(-1) \\cdot (-3)$', r: '3' }, { tex: '$(-4) \\cdot (-3)$', r: '12' }], fichas: ['3', '−3', '12', '−12', '7'], pista: 'Empieza en 0 · (−3) y baja renglón por renglón sumando siempre lo mismo.' },
        'Dos factores negativos dan un producto positivo.')],
    ['La grabación al revés',
      xpMira('dibujo', 'Otra forma de verlo: **rebobinar un video** de alguien que camina.', { dib: camino, v: { x: 0, a: '', b: '' }, alto: 176 }, [
        ['Alguien camina a la izquierda 2 metros por segundo: su velocidad es −2.', { a: 'velocidad: −2', b: 'ahora: metro 0' }],
        ['Ahora está en el 0. Tres segundos después estará en −6.', { x: -6, b: '(−2) · 3 = −6' }],
        ['Pongamos el video al revés. Tres segundos antes de ahora es el tiempo −3.', { x: 0, a: 'tiempo: −3', b: '' }],
        ['Antes de llegar al 0 venía por la derecha: estaba en el 6.', { x: 6, b: 'estaba en 6' }],
        ['Por eso velocidad negativa por tiempo negativo da una posición positiva.', { b: '(−2) · (−3) = 6' }],
        ['Cada menos es una media vuelta: con dos, quedas otra vez a la derecha.', { a: 'dos vueltas: positivo' }],
      ], 'Caminar al revés, visto al revés, avanza: (−2) · (−3) = 6.'),
      xpHaz('casillas', 'La velocidad es **−5** metros por segundo. ¿En qué metro está en cada momento?',
        { filas: [{ tex: '$\\text{hace 2 segundos}$', r: '10' }, { tex: '$\\text{en 2 segundos}$', r: '−10' }], fichas: ['10', '−10', '7', '−7'], pista: 'El pasado se escribe como un tiempo negativo; multiplica por la velocidad.' },
        '(−5)(−2) = 10 y (−5)(2) = −10.'),
      xpMira('saltos', 'La misma idea con una cadena de saltos: las **veces negativas** la voltean.', { a: -4, meta: 8, min: -12, max: 12 }, [
        ['Cada salto mide −4. Con 1 vez caes en −4.', { de: -4, a: -4 }],
        ['Con 3 veces son tres saltos a la izquierda: caes en −12.', { de: -4, a: -12 }],
        ['Con 0 veces no hay saltos: te quedas en el 0.', { de: -12, a: 0 }],
        ['Si las veces son negativas, la cadena cruza el 0 y se voltea.', { de: 0, a: 8, ms: 2200 }],
        ['Con −2 veces el salto de −4 caes en 8, del lado positivo.', { de: 8, a: 8 }, '$(-4) \\cdot (-2) = 8$'],
      ], 'Las veces negativas voltean la cadena hacia el otro lado del cero.'),
      xpHaz('saltos', 'Cada salto mide **−3**. Arrastra la punta hasta caer en **9**.', { a: -3, meta: 9, min: -12, max: 12, pista: 'Para llegar a la derecha con saltos negativos hay que voltear la cadena.' },
        'Con −3 veces: (−3) · (−3) = 9.')],
    ['Muchos signos menos',
      xpMira('signos', 'Con **tres o más factores**, mira cuántos signos menos hay.', { factores: [3, 2, 4], menos: 2 }, [
        ['Con tres factores positivos, el producto es positivo: 24.', {}],
        ['Pon un signo menos: el producto da una vuelta y queda negativo.', { i: 0 }],
        ['Un segundo menos: otra vuelta, y vuelve a ser positivo.', { i: 1 }],
        ['Un tercer menos: queda negativo de nuevo.', { i: 2 }],
        ['Regla: cantidad par de menos, positivo; cantidad impar, negativo.', {}],
        ['El tamaño no cambia nunca: siempre sale de 3 · 2 · 4, que es 24.', {}],
      ], 'Cuenta los signos menos: par da positivo e impar da negativo.'),
      xpHaz('signos', 'Pon exactamente **dos** signos menos y mira el signo del producto.', { factores: [1, 5, 6], menos: 2, pista: 'Toca dos de los tres números; cada toque cambia su signo.' },
        'Dos signos menos: el producto vuelve a ser positivo.'),
      xpMira('dibujo', 'El **producto** y la **suma** miran cosas distintas. Conviene no confundirlos.', { dib: cuatro, v: { n1: '1', n2: '4', n3: '6', n4: '8', p: '', s: '' }, alto: 170 }, [
        ['La suma no cuenta signos: pesa el tamaño de cada número.', { p: 'producto: 192', s: 'suma: 19' }],
        ['Con −6 y −8 hay dos menos: el producto sigue siendo 192.', { n3: '−6', n4: '−8', s: '' }],
        ['Pero la suma es 1 + 4 − 6 − 8 = −9: pesan más los negativos.', { s: 'suma: −9' }],
        ['Si los menos van en 1 y 4, el producto no cambia.', { n1: '−1', n2: '−4', n3: '6', n4: '8', s: '' }],
        ['La suma ahora es 9: depende de a quiénes les pusiste el menos.', { s: 'suma: 9' }],
      ], 'El producto depende de cuántos menos hay; la suma, de en cuáles números están.'),
      xpHaz('casillas', 'Un producto y una suma: no uses la misma regla.',
        { filas: [{ tex: '$(-2)(-3)(-5)$', r: '−30' }, { tex: '$(-2) + (-3) + 10$', r: '5' }], fichas: ['−30', '30', '5', '−5', '15'], pista: 'En el primero cuenta los menos; en el segundo junta deudas y ganancias.' },
        'Tres menos: producto negativo. En la suma se cancelan deudas con ganancias.')],
    ['Dividir es buscar el factor',
      xpMira('dibujo', '**Dividir** es la pregunta al revés de multiplicar: ¿qué factor falta?', { dib: reparto, v: { d: -4, q: 0, m: 20, a: '', b: '' }, alto: 184 }, [
        ['El signo ÷ se lee «entre». Primero va el dividendo y después el divisor.', { a: '20 ÷ (−4)' }],
        ['Para 20 ÷ (−4) busco un número que, por −4, dé 20.', { a: '(−4) · ? = 20' }],
        ['Con saltos de −4 se llega a 20 si son −5 veces: ese es el cociente.', { q: -5, b: '20 ÷ (−4) = −5' }],
        ['En (−18) ÷ (−3): como (−3) · 6 = −18, el cociente es 6.', { d: -3, q: 6, m: -18, a: '(−18) ÷ (−3)', b: '= 6' }],
        ['En (−21) ÷ 7: como 7 · (−3) = −21, el cociente es −3.', { d: 7, q: -3, m: -21, a: '(−21) ÷ 7', b: '= −3' }],
        ['La regla es la misma: signos iguales dan positivo; distintos, negativo.', { a: 'misma regla de signos', b: '' }],
        ['Entre 0 no se divide: ningún número por 0 da algo distinto de 0.', { q: 0, a: 'entre 0 no se puede' }],
      ], 'El resultado de dividir se llama cociente: por el divisor devuelve el dividendo.'),
      xpHaz('casillas', 'Pregunta qué factor falta y pon cada cociente.',
        { filas: [{ tex: '$30 \\div (-5)$', r: '−6' }, { tex: '$(-32) \\div (-4)$', r: '8' }], fichas: ['−6', '6', '8', '−8', '−35'], pista: 'Comprueba multiplicando tu respuesta por el divisor.' },
        '(−5)(−6) = 30 y (−4)(8) = −32.')],
    ['Potencias y el signo',
      xpMira('dibujo', 'El numerito de arriba es una **potencia**. Con signos, el paréntesis lo cambia todo.', { dib: copias, v: { e: 2, neg: 0, fuera: 0, t: '4²', r: '' }, alto: 184 }, [
        ['La potencia 4² dice: multiplica el 4 por sí mismo, dos veces.', { r: '4 · 4 = 16' }],
        ['Con paréntesis, en (−4)², se repite todo, también el menos.', { neg: 1, t: '(−4)²', r: '' }],
        ['Son dos factores negativos: dos vueltas, y queda positivo.', { r: '(−4)(−4) = 16' }],
        ['Sin paréntesis, en −4², solo se repite el 4; el menos espera afuera.', { neg: 0, fuera: 1, t: '−4²', r: '−(4 · 4) = −16' }],
        ['En (−4)³ hay tres menos, una cantidad impar: da −64.', { neg: 1, fuera: 0, e: 3, t: '(−4)³', r: '(−4)(−4)(−4) = −64' }],
        ['Y un menos de afuera voltea el resultado: −(−4)² es −16.', { fuera: 1, e: 2, t: '−(−4)²', r: '−(16) = −16' }],
      ], 'Solo se repite lo que está pegado al exponente: mira si hay paréntesis.'),
      xpHaz('casillas', 'Calcula mirando dónde está cada menos.',
        { filas: [{ tex: '$(-6)^2$', r: '36' }, { tex: '$-7^2$', r: '−49' }, { tex: '$(-5)^3$', r: '−125' }], fichas: ['36', '−36', '49', '−49', '−125', '125'], pista: 'Escribe los factores que se repiten y cuenta los signos menos.' },
        '(−6)(−6) = 36; −(7 · 7) = −49; (−5)(−5)(−5) = −125.')],
    ['El orden de las operaciones',
      xpMira('capas', 'En una cuenta mezclada hay turnos: **paréntesis, potencias, por y entre, sumas y restas**.', { expr: '10 - 2 * ( 1 - 5 ) ^ 2' }, [
        ['Primero lo de adentro del paréntesis: 1 − 5 es −4.', {}, '$1 - 5 = -4$'],
        ['Después la potencia: −4 por −4 es 16.', {}, '$(-4)^2 = 16$'],
        ['Luego la multiplicación: 2 por 16 es 32.', {}, '$2 \\cdot 16 = 32$'],
        ['Y al final la resta: 10 − 32 es −22.', {}, '$10 - 32 = -22$'],
      ], 'Cada turno se resuelve completo antes de pasar al siguiente.'),
      xpHaz('capas', 'Toca cada operación cuando le llegue su turno.', { expr: '18 - 4 * ( 2 - 5 )', pista: 'Empieza por el paréntesis; la resta de afuera es lo último.' },
        '2 − 5 = −3, 4 · (−3) = −12 y 18 − (−12) = 30.'),
      xpMira('capas', 'Multiplicar y dividir comparten turno: se hacen **de izquierda a derecha**.', { expr: '-24 / 6 * 2 - 3 * -2' }, [
        ['Primero a la izquierda: −24 entre 6 da −4.', {}, '$-24 \\div 6 = -4$'],
        ['Sigue −4 por 2, que da −8.', {}, '$-4 \\cdot 2 = -8$'],
        ['Antes de restar falta otro producto: 3 por −2 da −6.', {}, '$3 \\cdot (-2) = -6$'],
        ['Por último, −8 menos −6: sumando el opuesto queda −2.', {}, '$-8 - (-6) = -2$'],
      ], 'Por y entre se atienden en orden de llegada; sumas y restas van después.'),
      xpHaz('capas', 'Hazlo tú: primero lo de multiplicar y dividir, en orden.', { expr: '-30 / 5 * 3 + 8', pista: 'La división está más a la izquierda: va primero.' },
        '−30 ÷ 5 = −6, −6 · 3 = −18 y −18 + 8 = −10.')],
    ['Errores comunes',
      xpMira('dibujo', 'Cuatro tropiezos que quitan puntos al **multiplicar y dividir** con signos.', { dib: errores([['(−3) · (−5) = −15', '(−3) · (−5) = 15'], ['−6² = 36', '−6² = −36'], ['8 + (−2) · 3 = 18', '8 + (−2) · 3 = 2'], ['−10 ÷ (−2) = −5', '−10 ÷ (−2) = 5']]), v: { ...SIN }, alto: 200 }, [
        ['Primer error: usar la regla de sumar. Menos por menos da más.', { f0: 1 }],
        ['Segundo: elevar el menos sin paréntesis. En −6² solo se eleva el 6.', { f1: 1 }],
        ['Tercero: sumar antes de multiplicar. El producto tiene prioridad.', { f2: 1 }],
        ['Cuarto: dejar negativo un cociente de signos iguales. Queda positivo.', { f3: 1 }],
        ['Revisa siempre dos cosas: el signo y el orden de las operaciones.', {}],
      ], 'Primero decide el orden; después, el signo de cada paso.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$(-9) \\cdot (-4)$', r: '36' }, { tex: '$-8^2$', r: '−64' }, { tex: '$6 + (-5) \\cdot 2$', r: '−4' }], fichas: ['36', '−36', '−64', '64', '−4', '2'], pista: 'Cuenta los menos, busca el paréntesis y haz el producto antes de la suma.' },
        'Dos menos dan 36; el menos de −8² queda afuera; y 6 − 10 = −4.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Una bodega se enfría **3 grados cada hora** y ahora marca **0**. ¿Cuánto marcará en 5 horas y cuánto marcaba hace 2?',
        { filas: [{ tex: '$\\text{en 5 horas}$', r: '−15' }, { tex: '$\\text{hace 2 horas}$', r: '6' }], fichas: ['−15', '15', '6', '−6', '−1'], pista: 'El cambio de cada hora es negativo y el pasado es un tiempo negativo.' },
        '(−3)(5) = −15 grados y (−3)(−2) = 6 grados.')],
  ], 'Signos iguales dan positivo y distintos, negativo. Paréntesis, potencias, productos y sumas.');
  EXPLORA['ari-signos-3'].practica = { 'El patrón que lo explica': ['sg-patron'], 'La grabación al revés': ['sg-pelicula', 'taller-saltos'], 'Muchos signos menos': ['signos-condiciones'], 'Dividir es buscar el factor': ['sg-reparte'], 'Potencias y el signo': ['sg-potencias'], 'El orden de las operaciones': ['sg-orden-pasos'], 'Ahora sí, un problema': ['sg-voltea'] };
}
