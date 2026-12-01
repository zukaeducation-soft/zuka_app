// Explicaciones del mundo ari-divisibilidad de Aritmética (spec 2026-12-01-aritmetica-mundos): desde cero, dibujando cada idea.
// Los ejemplos no son los de los ejercicios ni los del gimnasio.
{
  const R = Math.round, rango = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i));
  // n puntos en filas de c; lo que no completa fila sale en naranja. t arriba, r abajo.
  const filas = (v, K) => {
    const n = R(v.n), c = Math.max(1, R(v.c)), f = Math.ceil(n / c), u = Math.min(24, 300 / c, 108 / f), sobra = n % c;
    return K.t(170, 20, v.t || '', 'ta') + rango(n, i => K.c(170 + (i % c - (c - 1) / 2) * u, 40 + Math.floor(i / c) * u, u * 0.36, i >= n - sobra ? 'fF' : 'fA')).join('') + K.t(170, 172, v.r || '', 'b');
  };
  // Renglones que aparecen uno por uno: v.k dice cuántos van; el último queda resaltado.
  const renglones = l => (v, K) => K.t(170, 20, v.t || '', 'ta') + l.slice(0, R(v.k)).map((s, i) => { const y = 32 + i * 30; return K.r(40, y, 260, 26, i === R(v.k) - 1 ? 'fa' : 'fc', 8) + K.t(170, y + 18, s, ''); }).join('') + K.t(170, 200, v.r || '', 'b tg');
  // Saltos de a en la recta de 0 a max.
  const saltos = (max, cada) => (v, K) => {
    const X = t => 18 + t * 304 / max, n = v.n;
    let h = K.t(170, 20, v.t || '', 'ta') + K.l(10, 108, 330, 108, 'lm') + rango(max / cada + 1, i => K.l(X(i * cada), 104, X(i * cada), 112, 'lm') + K.t(X(i * cada), 130, i * cada, 's tm')).join('');
    for (let i = 0; i < n - 0.02; i++) { const f = Math.min(1, n - i); h += K.pl(rango(13, j => [X(v.a * (i + f * j / 12)), 108 - 34 * Math.sin(Math.PI * f * j / 12)]), 'la'); }
    return h + K.c(X(v.a * n), 108, 7, 'fA') + K.t(170, 154, v.r || '', 'b');
  };
  // Errores: lo que está mal (izquierda) y lo correcto (derecha), que aparecen de a uno.
  const errores = l => (v, K) => K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to') + l.map(([m, b], i) => {
    const y = 56 + i * 48;
    return K.f(v[`m${i}`], K.r(10, y - 22, 156, 34, 'ff', 8) + K.t(88, y, m, 's') + K.l(24, y - 5, 152, y - 5, 'lf')) + K.f(v[`b${i}`], K.r(174, y - 22, 156, 34, 'fo', 8) + K.t(252, y, b, 's'));
  }).join('');
  const cerosErr = { m0: 0, b0: 0, m1: 0, b1: 0, m2: 0, b2: 0 };
  const errorEn = (l, texto, momentos, idea) => xpMira('dibujo', texto, { dib: errores(l), v: cerosErr, alto: 180 }, momentos, idea);

  // ============================================================================================= 1 · múltiplos y divisores
  {
    const parejas = (v, K) => K.t(170, 20, 'parejas que multiplican 20', 'ta') + ['1 · 20', '2 · 10', '4 · 5'].slice(0, R(v.k)).map((s, i) => K.r(100, 34 + i * 38, 140, 32, ['fa', 'fg', 'ff'][i], 8) + K.t(170, 56 + i * 38, s, 'b')).join('') + K.t(170, 172, v.m || '', 'b');
    const dos = (v, K) => K.t(170, 20, '3 filas de 8', 's tm') + rango(24, i => K.c(86 + (i % 8) * 24, 44 + Math.floor(i / 8) * 24, 8, 'fa')).join('') + K.f(v.f, K.r(72, 30, 196, 28, 'fn', 14)) + K.t(170, 130, v.a || '', 'b ta') + K.t(170, 162, v.b || '', 'b tg');
    xpLec('ari-divisibilidad-1', [
      ['Desde cero: repartir en filas',
        xpMira('dibujo', 'Empecemos con algo de la cocina: ordenar **huevos** en filas, todas iguales.', { dib: filas, v: { n: 12, c: 12, t: '', r: '' }, alto: 186 }, [
          ['Tienes doce huevos y quieres ordenarlos en filas con la misma cantidad cada una.', { t: '12 huevos' }],
          ['Primero en una sola fila larga: una fila de doce. No queda ninguno suelto.', { t: '1 fila de 12' }],
          ['Ahora en filas de cuatro. Salen tres filas completas y no sobra nada.', { c: 4, t: '3 filas de 4', r: '12 = 3 · 4' }],
          ['El punto · se lee «por»: tres por cuatro es tres veces el cuatro.', {}],
          ['En filas de cinco salen dos filas completas y dos huevos quedan sueltos.', { c: 5, t: 'filas de 5', r: 'sobran 2' }],
          ['Esos huevos que no alcanzan para completar otra fila son el sobrante.', {}],
          ['Repartir sin que sobre nada es repartir **exacto**. De eso trata toda esta lección.', { c: 6, t: '2 filas de 6', r: 'exacto: 12 = 2 · 6' }],
        ], 'Repartir exacto: filas iguales sin que quede nada suelto.'),
        xpHaz('casillas', 'Hay 17 empanadas y en cada plato van 5. ¿Cuántos platos se llenan y cuántas quedan sueltas?',
          { filas: [{ tex: '$\\text{platos llenos}$', r: '3' }, { tex: '$\\text{empanadas sueltas}$', r: '2' }], fichas: ['3', '2', '4', '5'], pista: 'Llena un plato a la vez y mira qué queda cuando ya no alcanza para otro.' },
          'Tres platos usan 15 empanadas y quedan 2: 17 = 3 · 5 + 2.')],
      ['La división exacta',
        xpMira('dibujo', 'Repartir en grupos iguales es **dividir**. Cada número de la división tiene su nombre.', { dib: filas, v: { n: 20, c: 5, t: '', r: '' }, alto: 186 }, [
          ['Dividir se escribe con el signo ÷. Aquí repartimos veinte entre cinco.', { t: '20 ÷ 5' }],
          ['El número que se reparte se llama **dividendo**: aquí es veinte.', { t: 'dividendo: 20' }],
          ['El tamaño de cada fila es el **divisor**: cinco puntos.', { t: 'divisor: 5' }],
          ['Las filas completas que salen son el **cociente**: cuatro.', { t: 'cociente: 4', r: '20 ÷ 5 = 4' }],
          ['Lo que sobra se llama **residuo**. Aquí es cero: la división es exacta.', { t: 'residuo: 0' }],
          ['Con veintitrés puntos sobran tres: el residuo es tres y ya no es exacta.', { n: 23, t: 'residuo: 3', r: '23 = 4 · 5 + 3' }],
          ['Para comprobar, multiplica divisor por cociente y suma el residuo: sale el dividendo.', { r: '5 · 4 + 3 = 23' }],
        ], 'Exacta quiere decir residuo cero. Si sobra algo, no es exacta.'),
        xpHaz('casillas', 'Reparte 38 lápices en cajas de 6. ¿Cuál es el cociente y cuál el residuo?',
          { filas: [{ tex: '$\\text{cociente}$', r: '6' }, { tex: '$\\text{residuo}$', r: '2' }], fichas: ['6', '2', '5', '8', '32'], pista: 'Busca el resultado de la tabla del 6 que más se acerca a 38 sin pasarse.' },
          '6 · 6 = 36 y faltan 2 para 38: cociente 6, residuo 2.')],
      ['Divisor: el que cabe justo',
        xpMira('dibujo', 'Ahora con **baldosas**: veamos en qué filas se pueden acomodar dieciocho.', { dib: filas, v: { n: 18, c: 18, t: '', r: '' }, alto: 186 }, [
          ['Con dieciocho baldosas queremos rectángulos completos, sin partir ni dejar ninguna.', { t: '18 baldosas' }],
          ['En filas de nueve salen dos filas exactas. El nueve cabe justo.', { c: 9, t: 'filas de 9', r: '18 = 2 · 9' }],
          ['En filas de seis salen tres filas exactas. El seis también cabe justo.', { c: 6, t: 'filas de 6', r: '18 = 3 · 6' }],
          ['En filas de cuatro sobran dos baldosas. El cuatro no cabe justo.', { c: 4, t: 'filas de 4', r: 'sobran 2' }],
          ['Un número que cabe justo en otro se llama su **divisor**.', { c: 3, t: 'filas de 3', r: '3 es divisor de 18' }],
          ['Los divisores de dieciocho son uno, dos, tres, seis, nueve y dieciocho.', { c: 6, t: 'divisores de 18', r: '1, 2, 3, 6, 9, 18' }],
        ], 'Divisor de un número: el que lo reparte exacto, con residuo cero.'),
        xpHaz('dibujo', 'Busca filas de más de 1 y menos de 8 en las que 25 baldosas no dejen sobrante.',
          { dib: (v, K) => { const c = R(v.c); return K.t(170, 18, `25 baldosas en filas de ${c}`, 'ta') + rango(25, i => K.c(170 + (i % c - (c - 1) / 2) * 20, 34 + Math.floor(i / c) * 11, 4.8, i >= 25 - 25 % c ? 'fF' : 'fA')).join(''); },
            v: { c: 2 }, cumple: v => v.c === 5, sol: { c: 5 }, alto: 236, manijas: [{ k: 'c', min: 2, max: 7, paso: 1, et: 'baldosas por fila' }],
            pista: 'Prueba cada tamaño de fila y quédate con el que no deje puntos naranja.',
            dice: v => (25 % v.c ? `En filas de ${v.c} sobran ${25 % v.c}.` : 'No sobra nada: ese cabe justo.') }, 'El 5 cabe justo en 25: es uno de sus divisores.')],
      ['Divisores en parejas',
        xpMira('dibujo', '¿Cómo encontrar **todos** los divisores sin olvidar ninguno? Vienen de a dos.', { dib: parejas, v: { k: 0, m: '' }, alto: 186 }, [
          ['Busquemos los divisores de veinte. La idea: cada divisor trae un compañero.', {}],
          ['Empezamos con el uno: uno por veinte es veinte. Primera pareja.', { k: 1 }],
          ['El dos también cabe: dos por diez. Segunda pareja.', { k: 2 }],
          ['El tres no cabe: veinte entre tres deja dos sueltos.', { m: '3 no: sobran 2' }],
          ['El cuatro sí: cuatro por cinco. El cinco ya queda como su compañero.', { k: 3, m: '' }],
          ['Los compañeros ya se encontraron: están todos, seis divisores de veinte.', { m: '1, 2, 4, 5, 10, 20' }],
          ['Este método sirve con cualquier número y no deja ningún divisor por fuera.', {}],
        ], 'Se prueba desde 1 hasta que las parejas se encuentren: cada acierto trae dos.'),
        xpHaz('casillas', 'Cada divisor de 32 tiene compañero. Divide para encontrarlo.',
          { filas: [{ tex: '$32 \\div 1$', r: '32' }, { tex: '$32 \\div 2$', r: '16' }, { tex: '$32 \\div 4$', r: '8' }], fichas: ['32', '16', '8', '12', '6'], pista: 'Pregúntate cuánto hay que multiplicar por el divisor para llegar a 32.' },
          'Las parejas de 32 son 1 y 32, 2 y 16, 4 y 8.')],
      ['Múltiplos: saltos iguales',
        xpMira('dibujo', 'Ahora al revés: salimos del cero y damos **saltos iguales**.', { dib: saltos(40, 5), v: { a: 5, n: 0, t: '', r: '' }, alto: 166 }, [
          ['Una rana sale del cero y siempre salta cinco puestos hacia adelante.', { t: 'saltos de 5' }],
          ['Con un salto cae en cinco. Con dos saltos cae en diez.', { n: 2, r: '5, 10' }],
          ['Tres saltos la dejan en quince y cuatro, en veinte.', { n: 4, r: '5, 10, 15, 20' }],
          ['Cada lugar donde cae es un **múltiplo** de cinco: cinco multiplicado por un número.', { r: '20 = 5 · 4' }],
          ['La lista no se acaba nunca: siempre se puede dar un salto más.', { n: 7, r: '25, 30, 35 …' }],
          ['El cero también es múltiplo: es el lugar de cero saltos.', { n: 0, r: '0 = 5 · 0' }],
        ], 'Múltiplos de 5: 0, 5, 10, 15… Son infinitos.'),
        xpHaz('dibujo', 'Mueve los saltos de 6 hasta caer en el primer múltiplo de 6 que está después del 20.',
          { dib: (v, K) => saltos(42, 6)({ a: 6, n: v.n, t: 'saltos de 6', r: '' }, K), v: { n: 0 }, cumple: v => v.n === 4, sol: { n: 4 }, alto: 214, manijas: [{ k: 'n', min: 0, max: 7, paso: 1, et: 'saltos' }],
            pista: 'Cuenta de seis en seis y detente en la primera vez que pases la marca.',
            dice: v => (v.n * 6 > 20 ? `Caes en ${v.n * 6}.` : `Caes en ${v.n * 6}: todavía no pasas el 20.`) }, '6 · 4 = 24 es el primero que pasa el 20.')],
      ['Dos palabras, una relación',
        xpMira('dibujo', 'Divisor y múltiplo cuentan **la misma relación** desde los dos lados.', { dib: dos, v: { f: 0, a: '', b: '' }, alto: 180 }, [
          ['Mira un rectángulo de tres filas con ocho puntos: son veinticuatro.', { a: '24 = 3 · 8' }],
          ['El ocho cabe justo en veinticuatro: ocho es **divisor** de veinticuatro.', { f: 1, b: '8 es divisor de 24' }],
          ['Visto al revés: veinticuatro se arma repitiendo ocho. Es **múltiplo** de ocho.', { a: '24 es múltiplo de 8' }],
          ['El número pequeño es el que divide; el grande es el múltiplo.', {}],
          ['Con el tres pasa igual: es divisor de veinticuatro.', { f: 0, b: '3 es divisor de 24' }],
          ['Y veinticuatro es múltiplo de tres. Una sola multiplicación da las cuatro frases.', { a: '24 es múltiplo de 3' }],
        ], 'Si 24 = 3 · 8, entonces 3 y 8 dividen a 24, y 24 es múltiplo de ambos.'),
        xpHaz('casillas', 'Como 35 = 5 · 7, completa las dos frases.',
          { filas: [{ tex: '$7 \\text{ es … de } 35$', r: 'divisor' }, { tex: '$35 \\text{ es … de } 7$', r: 'múltiplo' }], fichas: ['divisor', 'múltiplo', 'residuo'], pista: 'El que cabe dentro del otro recibe un nombre; el que se arma repitiendo, el otro.' },
          '7 divide a 35, y 35 es múltiplo de 7.')],
      ['Errores comunes',
        errorEn([['30 divide a 6', '6 divide a 30'], ['7: solo el 7', '7: el 1 y el 7'], ['múltiplos: 7, 14', '7, 14, 21, 28 …']], 'Antes del reto, tres tropiezos que le pasan a casi todo el mundo.', [
          ['Primer error: cambiar los papeles y decir que treinta divide a seis.', { m0: 1 }],
          ['El que divide es el pequeño: seis cabe justo en treinta.', { b0: 1 }],
          ['Segundo error: olvidar el uno o el mismo número al listar divisores.', { m1: 1 }],
          ['El siete tiene dos divisores: el uno y el siete.', { b1: 1 }],
          ['Tercer error: creer que los múltiplos se acaban pronto.', { m2: 1 }],
          ['Los múltiplos siguen sin final. Los divisores sí se pueden contar completos.', { b2: 1 }],
          ['Si dudas, imagina las filas: cuando no sobra nada, ese número es divisor.', {}],
        ], 'El pequeño divide, el 1 y el número cuentan, y los múltiplos no terminan.'),
        xpHaz('rejilla', 'Toca todos los divisores de 10. No olvides los dos que casi siempre se olvidan.',
          { f: 2, c: 5, celda: i => i + 1, meta: [0, 1, 4, 9], cw: 56, pista: 'Un divisor reparte a 10 sin sobrar. Revisa también el primero y el último.' }, 'Los divisores de 10 son 1, 2, 5 y 10.')],
      ['Ahora sí, un problema',
        xpHaz('casillas', 'Hay 40 globos para hacer ramos iguales, sin sobrar, de más de 5 y menos de 10 globos. ¿Cómo quedan?',
          { filas: [{ tex: '$\\text{globos por ramo}$', r: '8' }, { tex: '$\\text{ramos}$', r: '5' }], fichas: ['8', '5', '6', '7', '9', '4'], pista: 'Entre los números permitidos, busca el que cabe justo en 40.' },
          '40 = 5 · 8: cinco ramos de 8 globos, sin que sobre.')],
    ], 'Divisor: cabe justo. Múltiplo: se arma repitiendo. Y la división exacta no deja sobrante.');
    EXPLORA['ari-divisibilidad-1'].practica = { 'La división exacta': ['dv-sobrantes'], 'Divisor: el que cabe justo': ['dv-rectangulos'], 'Divisores en parejas': ['dv-parejas'], 'Múltiplos: saltos iguales': ['dv-primer-multiplo', 'dv-toca-multiplos'], 'Dos palabras, una relación': ['dv-palabras-division'], 'Errores comunes': ['dv-numero-secreto'], 'Ahora sí, un problema': ['dv-rana-salta'] };
  }

  // ============================================================================================= 2 · criterios de divisibilidad
  {
    // Un número como monedas de cien, de diez y de uno.
    const monedas = (v, K) => {
      const c = R(v.c), d = R(v.d), u = R(v.u);
      return K.t(170, 20, v.t || '', 'ta') + K.t(60, 46, 'de 100', 's tm') + K.t(176, 46, 'de 10', 's tm') + K.t(286, 46, 'de 1', 's tm')
        + rango(c, i => K.c(30 + (i % 3) * 30, 70 + Math.floor(i / 3) * 30, 13, v.f >= 1 ? 'fo' : 'fa')).join('')
        + rango(d, i => K.c(146 + (i % 4) * 22, 68 + Math.floor(i / 4) * 22, 9, v.f >= 2 ? 'fo' : 'fg')).join('')
        + rango(u, i => K.c(262 + (i % 4) * 18, 68 + Math.floor(i / 4) * 18, 6, 'fF')).join('') + K.t(170, 176, v.r || '', 'b');
    };
    // Las cifras en casillas, con las que se miran resaltadas.
    const casillas = (v, K) => {
      const s = String(v.n);
      return K.t(170, 22, v.t || '', 'ta') + [...s].map((x, i) => { const cx = 170 + (i - (s.length - 1) / 2) * 50, luz = String(v.luz || '').includes(String(i)); return K.r(cx - 21, 40, 42, 50, luz ? 'fg' : 'fc', 8) + K.t(cx, 75, x, 'B'); }).join('') + K.t(170, 124, v.a || '', 'b ta') + K.t(170, 158, v.r || '', 'b tg');
    };
    const puertas = (v, K) => K.t(170, 20, v.t || '', 'b ta') + [[100, 'puerta del 2', v.d, v.td], [240, 'puerta del 3', v.q, v.tq]].map(([x, n, est, txt]) => { const c = R(est) === 1 ? 'fo' : R(est) === 2 ? 'ff' : 'fc'; return K.r(x - 56, 38, 112, 90, c, 12) + K.t(x, 64, n, 's') + K.t(x, 104, R(est) === 1 ? 'pasa' : R(est) === 2 ? 'no pasa' : '¿?', 'b') + K.t(x, 150, txt || '', 's tm'); }).join('') + K.t(170, 180, v.r || '', 'b tg');
    xpLec('ari-divisibilidad-2', [
      ['Desde cero: saber sin repartir',
        xpMira('dibujo', '¿Se puede saber si algo se reparte exacto **sin hacer la división**? Veámoslo con monedas.', { dib: monedas, v: { c: 0, d: 0, u: 0, f: 0, t: '', r: '' }, alto: 186 }, [
          ['Tienes doscientos treinta y cuatro pesos en monedas de cien, de diez y de uno.', { c: 2, d: 3, u: 4, t: '234 pesos' }],
          ['Quieres saber si puedes partirlos en grupos iguales sin que sobre ni un peso.', {}],
          ['Podrías repartir moneda por moneda, pero existen atajos que ahorran casi todo.', {}],
          ['Un número es **divisible** entre otro cuando la división es exacta: residuo cero.', { r: 'divisible: residuo 0' }],
          ['Los atajos se llaman **criterios de divisibilidad**. Solo miran las cifras del número.', { r: 'criterios' }],
          ['Las **cifras** son los dibujos con que se escribe: en 234 están el 2, 3 y 4.', { r: '2 de cien, 3 de diez, 4 de uno' }],
        ], 'Divisible: se reparte sin sobrar. Los criterios lo averiguan mirando las cifras.'),
        xpHaz('casillas', '¿Cuántas monedas de cada clase hacen 351 pesos usando las menos posibles?',
          { filas: [{ tex: '$\\text{de } 100$', r: '3' }, { tex: '$\\text{de } 10$', r: '5' }, { tex: '$\\text{de } 1$', r: '1' }], fichas: ['3', '5', '1', '35', '0'], pista: 'Cada cifra, de izquierda a derecha, cuenta una clase de moneda.' },
          '351 son 3 cientos, 5 dieces y 1 suelto.')],
      ['La última cifra: 2, 5 y 10',
        xpMira('dibujo', 'Primer atajo: para **2, 5 y 10** solo importan las monedas sueltas.', { dib: monedas, v: { c: 6, d: 4, u: 0, f: 0, t: '640 pesos', r: '' }, alto: 186 }, [
          ['Una moneda de diez se parte exacto entre dos, entre cinco y entre diez.', { f: 0, r: '10 = 2 · 5' }],
          ['Una de cien son diez monedas de diez, así que también se parte exacto.', { f: 2, r: '100 = 10 · 10' }],
          ['Por eso los cientos y los dieces nunca dejan sobrante. Se miran las sueltas.', { f: 2, r: 'mira la última cifra' }],
          ['Entre dos: la última cifra debe ser 0, 2, 4, 6 u 8. Son los pares.', { r: 'entre 2: 0, 2, 4, 6, 8' }],
          ['Entre cinco: la última cifra debe ser cero o cinco.', { r: 'entre 5: 0 o 5' }],
          ['Entre diez: debe terminar en cero. El 640 cumple las tres reglas.', { r: 'entre 10: 0' }],
        ], 'Para 2, 5 y 10 basta la última cifra.'),
        xpHaz('rejilla', 'Marca cada casilla en la que la división sea exacta.',
          { f: 3, c: 3, filas: ['215', '640', '738'], cols: ['÷2', '÷5', '÷10'], meta: [1, 3, 4, 5, 6], cw: 62, pista: 'Mira solo la última cifra de cada número.' }, '215 solo entre 5; 640 entre las tres; 738 solo entre 2.')],
      ['Sumar cifras: 3 y 9',
        xpMira('dibujo', 'Con **3 y 9** la última cifra no alcanza. Miremos qué sobra de cada moneda.', { dib: monedas, v: { c: 3, d: 5, u: 1, f: 0, t: '351 pesos', r: '' }, alto: 186 }, [
          ['Si repartes una moneda de diez en grupos de nueve, sobra un peso.', { r: '10 = 9 + 1' }],
          ['Con cien pasa igual: once grupos de nueve son noventa y nueve, y sobra uno.', { r: '100 = 99 + 1' }],
          ['Entonces cada moneda de cien y cada una de diez deja un solo peso.', { r: 'cada moneda deja 1' }],
          ['En 351 sobran tres, cinco y el peso suelto: se juntan las cifras.', { r: '3 + 5 + 1 = 9' }],
          ['Esos nueve forman otro grupo exacto: 351 es divisible entre nueve.', { r: '9 se reparte: sí' }],
          ['Como nueve son tres grupos de tres, la misma suma sirve para el tres.', { r: 'entre 3: misma suma' }],
        ], 'Entre 3 o 9: la suma de las cifras debe ser divisible entre 3 o entre 9.'),
        xpHaz('casillas', 'Suma las cifras de 8 214 y di cuánto sobra al dividir entre 9 y entre 3.',
          { filas: [{ tex: '$\\text{suma de cifras}$', r: '15' }, { tex: '$\\text{sobra entre } 9$', r: '6' }, { tex: '$\\text{sobra entre } 3$', r: '0' }], fichas: ['15', '6', '0', '9', '3', '12'], pista: 'Primero suma las cuatro cifras; después reparte esa suma.' },
          '8 + 2 + 1 + 4 = 15: entre 9 sobran 6, entre 3 no sobra nada.')],
      ['Las dos últimas: 4',
        xpMira('dibujo', 'Para el **4** hay otro atajo, porque el cien se deja repartir exacto.', { dib: casillas, v: { n: '2316', luz: '', t: '', a: '', r: '' }, alto: 176 }, [
          ['Una moneda de diez no se reparte exacto entre cuatro: sobran dos.', { t: '10 entre 4', a: '10 = 4 · 2 + 2' }],
          ['En cambio cien sí: son veinticinco grupos de cuatro.', { t: '100 entre 4', a: '100 = 4 · 25' }],
          ['Entonces todos los cientos se reparten solos, sin dejar sobrante.', { t: 'los cientos no cuentan' }],
          ['Solo falta mirar las dos últimas cifras, lo que queda sin los cientos.', { luz: '23', a: 'se mira 16' }],
          ['En 2 316 las dos últimas forman dieciséis, que es cuatro veces cuatro.', { r: 'sí es divisible entre 4' }],
          ['En 2 318 forman dieciocho y sobran dos: no se deja entre cuatro.', { n: '2318', a: 'se mira 18', r: 'no es divisible entre 4' }],
        ], 'Entre 4: mira el número que forman las dos últimas cifras.'),
        xpHaz('rejilla', 'Toca los números que son divisibles entre 4.',
          { f: 1, c: 4, celda: i => ['524', '730', '1148', '962'][i], meta: [0, 2], cw: 76, ch: 46, pista: 'Tapa todo menos las dos últimas cifras y revisa si ese número es de la tabla del 4.' }, '24 y 48 son múltiplos de 4; 30 y 62 no.')],
      ['Dos puertas: el 6',
        xpMira('dibujo', 'Como 6 es **2 · 3**, hay que pasar dos puertas, una por cada uno.', { dib: puertas, v: { t: '', d: 0, q: 0, td: '', tq: '', r: '' }, alto: 192 }, [
          ['La puerta del dos mira si el número es par.', { t: '528', td: '¿es par?' }],
          ['La puerta del tres suma las cifras y mira si la suma es de tres.', { tq: '¿la suma es de 3?' }],
          ['El 528 es par y sus cifras suman quince: pasa las dos.', { d: 1, q: 1, td: 'termina en 8', tq: 'suma 15', r: 'divisible entre 6' }],
          ['El 415 es impar: se queda en la primera puerta.', { t: '415', d: 2, q: 0, td: 'termina en 5', tq: '', r: 'no es de 6' }],
          ['El 224 es par, pero sus cifras suman ocho: lo frena la segunda.', { t: '224', d: 1, q: 2, td: 'termina en 4', tq: 'suma 8', r: 'no es de 6' }],
          ['Solo con las dos puertas abiertas el número es divisible entre seis.', { r: 'las dos, o nada' }],
        ], 'Entre 6: par y con suma de cifras divisible entre 3.'),
        xpHaz('rejilla', 'Marca qué puertas pasa cada número.',
          { f: 3, c: 2, filas: ['702', '316', '453'], cols: ['del 2', 'del 3'], meta: [0, 1, 2, 5], cw: 70, pista: 'Para la primera mira el final; para la segunda suma las cifras.' }, '702 pasa las dos; 316 solo la del 2; 453 solo la del 3.')],
      ['El 11: sumar y restar',
        xpMira('dibujo', 'El **11** tiene un atajo curioso: las cifras se toman **una sí y una no**.', { dib: casillas, v: { n: '1364', luz: '', t: '', a: '', r: '' }, alto: 176 }, [
          ['Los lugares se cuentan desde la derecha: primero, segundo, tercero y cuarto.', { t: 'de derecha a izquierda' }],
          ['En 1 364 sumamos el primero y el tercero: cuatro más tres, siete.', { luz: '13', a: '4 + 3 = 7' }],
          ['Luego el segundo y el cuarto: seis más uno, también siete.', { luz: '02', a: '6 + 1 = 7' }],
          ['Se restan las dos sumas. Aquí la diferencia es cero.', { luz: '', a: '7 − 7 = 0' }],
          ['Si la diferencia da cero, once o veintidós, el número es divisible entre once.', { r: '1 364 es divisible entre 11' }],
          ['Funciona porque al diez le falta uno para once y cien deja uno sobre noventa y nueve.', { r: 'los sobrantes se turnan' }],
        ], 'Entre 11: la diferencia de las dos sumas alternas debe ser 0, 11, 22…'),
        xpHaz('casillas', 'Aplica la regla a 5 082, contando los lugares desde la derecha.',
          { filas: [{ tex: '$1.^{\\text{o}} + 3.^{\\text{o}}$', r: '2' }, { tex: '$2.^{\\text{o}} + 4.^{\\text{o}}$', r: '13' }, { tex: '$\\text{diferencia}$', r: '11' }], fichas: ['2', '13', '11', '15', '0'], pista: 'El primer lugar es la cifra de la derecha. Toma de dos en dos.' },
          '2 + 0 = 2 y 8 + 5 = 13: difieren en 11, así que 5 082 es divisible entre 11.')],
      ['Errores comunes',
        errorEn([['13 es de 3', '1 + 3 = 4: no'], ['316 es de 6', 'suma 10: no'], ['314 es de 4', '14 no es de 4']], 'Estos tres tropiezos salen de usar la regla de un número para otro.', [
          ['Primer error: pensar que si termina en tres, es divisible entre tres.', { m0: 1 }],
          ['El trece termina en tres, pero sus cifras suman cuatro: no se deja.', { b0: 1 }],
          ['Segundo error: creer que si termina en seis, es divisible entre seis.', { m1: 1 }],
          ['El 316 es par, pero suma diez: no pasa la puerta del tres.', { b1: 1 }],
          ['Tercer error: para el cuatro, mirar solo la última cifra.', { m2: 1 }],
          ['El 314 termina en cuatro, pero catorce no es de la tabla del cuatro.', { b2: 1 }],
        ], 'Cada divisor tiene su regla: última cifra, dos últimas o suma de cifras.'),
        xpHaz('rejilla', 'Toca solo los números divisibles entre 3.',
          { f: 1, c: 4, celda: i => ['43', '123', '51', '913'][i], meta: [1, 2], cw: 72, ch: 46, pista: 'La última cifra no decide: suma las cifras de cada uno.' }, '123 suma 6 y 51 suma 6: los dos son divisibles entre 3.')],
      ['Ahora sí, un problema',
        xpHaz('fichas', 'Hay 342 sillas. ¿En grupos de qué tamaño se pueden poner sin que sobre ninguna?',
          { slots: [{ x: 92, y: 66, w: 156, h: 72, n: 4, et: 'sirven', ey: -44 }, { x: 256, y: 66, w: 150, h: 72, n: 4, et: 'dejan sobrante', ey: -44 }], fichas: ['2', '4', '5', '9'], meta: [['2', '9'], ['4', '5']], alto: 112, pista: 'Usa la regla de cada uno: final, dos últimas cifras o suma.' },
          '342 es par y suma 9. Pero 42 no es de 4 y no termina en 0 ni en 5.')],
    ], 'Última cifra para 2, 5 y 10; dos últimas para 4; suma para 3 y 9; dos puertas para 6; alternadas para 11.');
    EXPLORA['ari-divisibilidad-2'].practica = { 'La última cifra: 2, 5 y 10': ['tabla-criterios'], 'Sumar cifras: 3 y 9': ['dv-sobras-nueve', 'dv-cifra-hueco'], 'Las dos últimas: 4': ['dv-parte-cien'], 'Dos puertas: el 6': ['dv-dos-puertas', 'dv-odometro'], 'El 11: sumar y restar': ['dv-once-zigzag'], 'Ahora sí, un problema': ['dv-falta-sumar'] };
  }

  // ============================================================================================= 3 · primos y factorización
  {
    const criba = (v, K) => {
      const k = R(v.k), ps = [2, 3, 5];
      return K.t(170, 20, v.t || '', 'ta') + rango(29, i => {
        const n = i + 2, x = 17 + (i % 10) * 34, y = 52 + Math.floor(i / 10) * 40;
        const tachado = ps.slice(0, k).some(q => n !== q && n % q === 0), primo = k >= 4 ? !tachado : ps.slice(0, k).includes(n);
        return (primo ? K.c(x, y, 15, 'fo') : '') + K.t(x, y + 5, n, tachado ? 's tm' : 's') + (tachado ? K.l(x - 10, y + 9, x + 10, y - 9, 'lf') : '');
      }).join('') + K.t(170, 176, v.r || '', 'b tg');
    };
    const parejas36 = renglones(['1 · 36', '2 · 18', '3 · 12', '4 · 9', '6 · 6']);
    // Árbol de 48: se abre en 6 y 8, y cada rama sigue hasta los primos.
    const arbol = (v, K) => {
      const e = R(v.e), n = (x, y, t, primo) => (primo ? K.c(x, y, 14, 'fa') : '') + K.t(x, y + 5, t, 'b'), r = (a, b, c, d) => K.l(a, b + 14, c, d - 15, 'lm');
      let h = n(170, 22, '48');
      if (e >= 1) h += r(160, 22, 100, 70) + r(180, 22, 240, 70) + n(100, 70, 6) + n(240, 70, 8);
      if (e >= 2) h += r(94, 70, 66, 116) + r(106, 70, 134, 116) + n(66, 116, 2, 1) + n(134, 116, 3, 1);
      if (e >= 3) h += r(234, 70, 210, 116) + r(246, 70, 280, 116) + n(210, 116, 2, 1) + n(280, 116, 4);
      if (e >= 4) h += r(274, 116, 256, 160) + r(286, 116, 304, 160) + n(256, 160, 2, 1) + n(304, 160, 2, 1);
      return h + K.t(110, 170, v.r || '', 'b tg');
    };
    const caminos = (v, K) => {
      const fila = (y, a, ps, f) => K.f(f, K.t(30, y + 5, a, 'b', 'start') + ps.map((q, i) => K.r(150 + i * 42, y - 16, 36, 32, q === 2 ? 'fa' : q === 3 ? 'fg' : 'ff', 7) + K.t(168 + i * 42, y + 5, q, 'b')).join(''));
      return K.t(170, 22, '150 por dos caminos', 'ta') + fila(62, '10 · 15', [2, 5, 3, 5], v.a) + fila(106, '6 · 25', [2, 3, 5, 5], v.b) + fila(150, 'ordenados', [2, 3, 5, 5], v.c) + K.t(170, 188, v.r || '', 'b tg');
    };
    xpLec('ari-divisibilidad-3', [
      ['Desde cero: armar rectángulos',
        xpMira('dibujo', 'Empecemos con **sillas**: ¿se pueden poner en varias filas iguales?', { dib: filas, v: { n: 12, c: 12, t: '', r: '' }, alto: 186 }, [
          ['Con sillas puedes armar rectángulos: varias filas, todas con la misma cantidad.', { t: '12 sillas' }],
          ['Con doce se puede de varias formas, por ejemplo tres filas de cuatro.', { c: 4, t: '12 en filas de 4', r: 'rectángulo: sí' }],
          ['Con once sillas pasa algo raro: en filas de dos sobra una.', { n: 11, c: 2, t: '11 en filas de 2', r: 'sobra 1' }],
          ['En filas de tres, de cuatro o de cinco también sobra siempre.', { c: 5, t: '11 en filas de 5', r: 'sobra 1' }],
          ['Solo queda una fila larga de once. No existe otro rectángulo.', { c: 11, t: '11 en 1 fila', r: 'solo una fila' }],
          ['La fila larga, de uno de ancho, siempre se puede armar con cualquier cantidad.', {}],
          ['Poder o no armar un rectángulo separa los números en dos grupos.', { n: 9, c: 3, t: '9 en filas de 3', r: 'dos grupos' }],
        ], 'Algunos números forman rectángulos y otros solo una fila.'),
        xpHaz('dibujo', 'Busca filas de más de 1 y menos de 13 en las que 21 sillas no dejen sobrante.',
          { dib: (v, K) => { const c = R(v.c); return K.t(170, 18, `21 sillas en filas de ${c}`, 'ta') + rango(21, i => K.c(170 + (i % c - (c - 1) / 2) * 20, 34 + Math.floor(i / c) * 11, 4.8, i >= 21 - 21 % c ? 'fF' : 'fA')).join(''); },
            v: { c: 2 }, cumple: v => v.c === 3 || v.c === 7, sol: { c: 7 }, alto: 226, manijas: [{ k: 'c', min: 2, max: 12, paso: 1, et: 'sillas por fila' }],
            pista: 'Busca un tamaño de fila que llene todas las filas, sin puntos naranja.',
            dice: v => (21 % v.c ? `En filas de ${v.c} sobran ${21 % v.c}.` : 'Forman un rectángulo.') }, '21 = 3 · 7: sí se puede armar un rectángulo.')],
      ['Primos y compuestos',
        xpMira('dibujo', 'Esos dos grupos tienen nombre: **primos** y **compuestos**.', { dib: filas, v: { n: 7, c: 7, t: '', r: '' }, alto: 186 }, [
          ['Un número **primo** tiene exactamente dos divisores: el uno y él mismo.', { t: '7 es primo' }],
          ['El siete solo se reparte exacto entre uno y entre siete.', { r: '7 = 1 · 7' }],
          ['Un número **compuesto** tiene más divisores: forma un rectángulo de verdad.', { n: 8, c: 4, t: '8 es compuesto', r: '8 = 2 · 4' }],
          ['El uno es especial: tiene un solo divisor, así que no es primo ni compuesto.', { n: 1, c: 1, t: 'el 1', r: 'ni primo ni compuesto' }],
          ['El dos es primo: solo lo dividen el uno y el dos.', { n: 2, c: 2, t: '2 es primo', r: '2 = 1 · 2' }],
          ['Es el único primo par, porque los demás pares se dejan dividir entre dos.', { n: 10, c: 5, t: '10 es par', r: '10 = 2 · 5' }],
        ], 'Primo: dos divisores. Compuesto: tres o más. El 1: ni lo uno ni lo otro.'),
        xpHaz('rejilla', 'Toca los números primos.',
          { f: 1, c: 5, celda: i => [1, 9, 11, 21, 29][i], meta: [2, 4], cw: 60, ch: 46, pista: 'Busca para cada uno un divisor distinto de 1 y de él mismo.' }, '11 y 29 son primos. 9 = 3 · 3, 21 = 3 · 7 y el 1 no cuenta.')],
      ['La criba',
        xpMira('dibujo', 'Una **criba** es como un colador: quita los compuestos y deja los primos.', { dib: criba, v: { k: 0, t: 'del 2 al 30', r: '' }, alto: 186 }, [
          ['Escribimos los números del dos al treinta para colarlos.', {}],
          ['El dos se queda porque es primo. Tachamos sus demás múltiplos: todos los pares.', { k: 1, t: 'turno del 2' }],
          ['No hace falta tachar con el cuatro: sus múltiplos ya cayeron con el dos.', {}],
          ['El siguiente sin tachar es el tres. Se queda y tacha sus otros múltiplos.', { k: 2, t: 'turno del 3' }],
          ['Ahora el cinco: se queda y tacha el veinticinco, que faltaba.', { k: 3, t: 'turno del 5' }],
          ['Lo que sobrevivió son primos: dos, tres, cinco, siete, once, trece y otros.', { k: 4, t: 'los sobrevivientes', r: 'todos son primos' }],
        ], 'Se tachan los múltiplos de cada primo: los que nunca se tachan son primos.'),
        xpHaz('rejilla', 'Ya pasaron el 2, el 3 y el 5. Si el 7 tampoco divide, es primo. Toca los primos.',
          { f: 2, c: 5, celda: i => 31 + i, meta: [0, 6], cw: 60, pista: 'Descarta los pares, los que terminan en 5, los de suma múltiplo de 3 y los de la tabla del 7.' }, 'Entre 31 y 40 solo son primos el 31 y el 37.')],
      ['Hasta dónde probar',
        xpMira('dibujo', 'Para saber si un número es primo **no hay que probar todos** los divisores.', { dib: parejas36, v: { k: 0, t: 'parejas de 36', r: '' }, alto: 208 }, [
          ['Los divisores vienen en parejas. Estas son las que multiplican treinta y seis.', { k: 2 }],
          ['A medida que uno crece, su compañero se hace más pequeño.', { k: 4 }],
          ['En el seis se encuentran: seis por seis ya da treinta y seis.', { k: 5, r: '6 · 6 = 36' }],
          ['Dos números mayores que seis, multiplicados, se pasan de treinta y seis.', { r: '7 · 7 = 49' }],
          ['Por eso toda pareja tiene un miembro que no pasa de seis.', {}],
          ['Para el 31 probamos 2, 3 y 5. Ninguno divide y 7 · 7 ya se pasa: es primo.', { r: '31 es primo' }],
          ['Así se ahorra mucho trabajo, sobre todo cuando el número es grande.', {}],
        ], 'Basta probar primos mientras el primo por sí mismo no pase del número.'),
        xpHaz('casillas', 'Para saber si 41 es primo, completa hasta dónde hay que probar.',
          { filas: [{ tex: '$\\text{último primo que se prueba}$', r: '5' }, { tex: '$5 \\cdot 5$', r: '25' }, { tex: '$7 \\cdot 7$', r: '49' }], fichas: ['5', '25', '49', '7', '11'], pista: 'Multiplica cada primo por sí mismo y detente antes de pasarte de 41.' },
          '25 no pasa de 41 y 49 sí: se prueban 2, 3 y 5. Ninguno divide.')],
      ['El árbol de factores',
        xpMira('dibujo', '**Factorizar** es escribir un número como multiplicación de primos.', { dib: arbol, v: { e: 0, r: '' }, alto: 184 }, [
          ['Cada número que se multiplica se llama **factor**. Vamos a abrir el cuarenta y ocho.', {}],
          ['Hacemos un árbol: cuarenta y ocho se abre en seis por ocho.', { e: 1 }],
          ['El seis se abre en dos y tres. Son primos: ahí esas ramas se detienen.', { e: 2 }],
          ['El ocho se abre en dos y cuatro.', { e: 3 }],
          ['Y el cuatro vuelve a abrirse en dos y dos.', { e: 4 }],
          ['En las puntas quedan solo primos: cuatro veces el dos y una vez el tres.', { r: '48 = 2·2·2·2·3' }],
          ['Puedes empezar por la rama que quieras: se abre hasta que todo sea primo.', {}],
        ], 'Se abre cada rama hasta que solo queden primos.'),
        xpHaz('casillas', 'Abre el 45 sacando cada vez el primo más pequeño que se pueda.',
          { filas: [{ tex: '$45 \\div 3$', r: '15' }, { tex: '$15 \\div 3$', r: '5' }], fichas: ['15', '5', '9', '3', '45'], pista: 'Divide y mira lo que queda; vuelve a dividir ese resultado.' },
          '45 = 3 · 15 y 15 = 3 · 5: entonces 45 = 3 · 3 · 5.')],
      ['Siempre los mismos ladrillos',
        xpMira('dibujo', '¿Y si abrimos el árbol **de otra manera**? Probemos con el 150.', { dib: caminos, v: { a: 0, b: 0, c: 0, r: '' }, alto: 198 }, [
          ['Primer camino: diez por quince. Salen dos, cinco, tres y cinco.', { a: 1 }],
          ['Segundo camino: seis por veinticinco. Salen dos, tres, cinco y cinco.', { b: 1 }],
          ['Son los mismos primos en otro orden. Cada número tiene un solo juego.', { c: 1 }],
          ['Esos primos son sus ladrillos: con ellos se arman todos sus divisores.', {}],
          ['El quince se arma con tres y cinco, así que divide a 150.', { r: '15 = 3 · 5: sí' }],
          ['El cuatro pide dos veces el dos y solo hay uno: no lo divide.', { r: '4 = 2 · 2: no' }],
        ], 'Un número divide a otro si todos sus ladrillos están en el otro.'),
        xpHaz('fichas', 'Arma el 70 con tres ladrillos primos, en cualquier orden.',
          { slots: [0, 1, 2].map(i => ({ x: 120 + i * 74, y: 56, w: 56 })), fichas: ['2', '5', '7', '10', '14', '35'], cumple: q => q.map(l => l[0]).sort().join() === '2,5,7', sol: ['2', '5', '7'], alto: 90,
            fondo: K => K.t(76, 61, '70 =', 'b', 'end') + K.t(157, 61, '·', 'b') + K.t(231, 61, '·', 'b'), pista: 'Solo valen primos: 10, 14 y 35 todavía se pueden abrir.' }, '70 = 2 · 5 · 7.')],
      ['Errores comunes',
        errorEn([['el 1 es primo', '1: un solo divisor'], ['9 impar: primo', '9 = 3 · 3'], ['60 = 4 · 15', '2 · 2 · 3 · 5']], 'Tres tropiezos típicos con los primos.', [
          ['Primer error: contar el uno entre los primos.', { m0: 1 }],
          ['El uno tiene un solo divisor, y un primo necesita dos.', { b0: 1 }],
          ['Segundo error: creer que todo impar es primo.', { m1: 1 }],
          ['El nueve es impar y aun así es tres por tres.', { b1: 1 }],
          ['Tercer error: dejar el árbol a medias, con factores compuestos.', { m2: 1 }],
          ['Hay que seguir hasta que todos los factores sean primos.', { b2: 1 }],
        ], 'El 1 no es primo, impar no basta y el árbol termina solo en primos.'),
        xpHaz('casillas', 'Completa: 63 se arma con un primo repetido dos veces y otro primo.',
          { filas: [{ tex: '$\\text{primo repetido}$', r: '3' }, { tex: '$\\text{el otro primo}$', r: '7' }], fichas: ['3', '2', '7', '9', '21'], pista: 'Empieza dividiendo 63 entre el primo más pequeño que se pueda.' },
          '63 = 3 · 3 · 7.')],
      ['Ahora sí, un problema',
        xpHaz('casillas', 'La clave de una caja es el número 2 · 3 · 3 · 11. Halla el número y su mayor divisor distinto de él.',
          { filas: [{ tex: '$\\text{el número}$', r: '198' }, { tex: '$\\text{mayor divisor distinto}$', r: '99' }], fichas: ['198', '99', '66', '19', '396'], pista: 'Multiplica los ladrillos. Para el mayor divisor, quita un solo ladrillo: el más pequeño.' },
          '2 · 3 · 3 · 11 = 198; sin el 2 queda 99, su mayor divisor distinto.')],
    ], 'Primos: los ladrillos. Cada número se arma con un solo juego de ellos.');
    EXPLORA['ari-divisibilidad-3'].practica = { 'Primos y compuestos': ['toca-primos'], 'La criba': ['dv-criba'], 'Hasta dónde probar': ['dv-hasta-raiz'], 'El árbol de factores': ['arbol-primos', 'dv-dos-caminos'], 'Siempre los mismos ladrillos': ['dv-ladrillos', 'dv-quien-divide'], 'Ahora sí, un problema': ['dv-torre-factores'] };
  }

  // ============================================================================================= 4 · máximo común divisor
  {
    // Dos cintas de a y b centímetros cortadas en trozos de s.
    const cintas = (v, K) => {
      const u = 280 / Math.max(v.a, v.b), s = R(v.s);
      return K.t(170, 20, v.t || '', 'ta') + [v.a, v.b].map((n, i) => {
        const y = 52 + i * 54;
        return K.t(30, y - 7, `${n} cm`, 's tm', 'start') + K.r(30, y, n * u, 24, i ? 'fg' : 'fa', 3) + (s ? rango(Math.floor(n / s), j => K.l(30 + (j + 1) * s * u, y - 3, 30 + (j + 1) * s * u, y + 27, 'gr')).join('') + (n % s ? K.r(30 + (n - n % s) * u, y, (n % s) * u, 24, 'ff', 2) : '') : '');
      }).join('') + K.t(170, 172, v.r || '', 'b');
    };
    // Dos listas de divisores; con v.e = 3 se encienden los comunes y con 4 el mayor.
    const listas = (a, b) => (v, K) => {
      const e = R(v.e), div = n => rango(n, i => i + 1).filter(d => n % d === 0), A = div(a), B = div(b);
      const paso = Math.min(46, 266 / (Math.max(A.length, B.length) - 1));
      const fila = (l, n, otra, y) => K.t(28, y + 5, n, 'b ta') + l.map((d, i) => { const x = 66 + i * paso, com = otra.includes(d), top = Math.max(...l.filter(q => otra.includes(q))); return K.r(x - paso / 2 + 2, y - 16, paso - 4, 32, e >= 4 && d === top ? 'fo' : e >= 3 && com ? 'fg' : 'fc', 8) + K.t(x, y + 5, d, ''); }).join('');
      return K.t(170, 20, v.t || '', 's tm') + (e >= 1 ? fila(A, a, B, 56) : '') + (e >= 2 ? fila(B, b, A, 104) : '') + K.t(170, 158, v.r || '', 'b tg');
    };
    const ladrillos = (v, K) => {
      const fila = (y, n, ps, marca) => K.t(66, y + 5, `${n} =`, 'b', 'end') + ps.map((q, i) => K.r(84 + i * 52, y - 18, 44, 36, v.m >= 1 && marca.includes(i) ? 'fo' : 'fc', 8) + K.t(106 + i * 52, y + 5, q, 'b')).join('');
      return K.t(170, 20, v.t || '', 'ta') + fila(58, 50, [2, 5, 5], [0, 1]) + fila(108, 70, [2, 5, 7], [0, 1]) + K.t(170, 162, v.r || '', 'b tg');
    };
    const euclides = (v, K) => {
      const u = 11, x0 = 38, y0 = 30, e = R(v.e), q = [[0, 0, 10], [10, 0, 10], [20, 0, 4], [20, 4, 4], [20, 8, 2], [22, 8, 2]];
      return K.t(170, 20, '24 por 10', 's tm') + K.r(x0, y0, 24 * u, 10 * u, 'fc', 0) + q.slice(0, e).map(([x, y, s]) => K.r(x0 + x * u, y0 + y * u, s * u, s * u, s === 10 ? 'fa' : s === 4 ? 'fg' : 'ff', 0) + K.t(x0 + (x + s / 2) * u, y0 + (y + s / 2) * u + 5, s, 's')).join('') + K.t(170, 170, v.r || '', 'b tg');
    };
    xpLec('ari-divisibilidad-4', [
      ['Desde cero: trozos iguales',
        xpMira('dibujo', 'Imagina **dos cintas** que quieres cortar en pedazos del mismo largo.', { dib: cintas, v: { a: 20, b: 32, s: 0, t: '', r: '' }, alto: 186 }, [
          ['Tienes una cinta de veinte centímetros y otra de treinta y dos.', { t: 'dos cintas' }],
          ['Quieres cortarlas en trozos del mismo largo, sin botar ni un pedacito.', {}],
          ['Con trozos de cinco, la primera queda exacta, pero a la segunda le sobran dos.', { s: 5, t: 'trozos de 5', r: 'sobran 2' }],
          ['Con trozos de dos, las dos quedan exactas: salen muchos pedazos cortos.', { s: 2, t: 'trozos de 2', r: 'sin sobrantes' }],
          ['Con trozos de cuatro también quedan exactas, y son más largos.', { s: 4, t: 'trozos de 4', r: 'sin sobrantes' }],
          ['Un largo sirve cuando no queda ningún pedazo suelto en ninguna de las cintas.', {}],
          ['Hallar el trozo más largo que sirve a las dos es el tema de hoy.', { t: '¿el más largo?' }],
        ], 'El trozo tiene que caber justo en las dos medidas.'),
        xpHaz('dibujo', 'Busca un largo mayor que 2 que corte exactas una cinta de 14 cm y otra de 21 cm.',
          { dib: (v, K) => cintas({ a: 14, b: 21, s: v.s, t: `trozos de ${R(v.s)}`, r: '' }, K), v: { s: 3 }, cumple: v => v.s === 7, sol: { s: 7 }, alto: 220, manijas: [{ k: 's', min: 3, max: 10, paso: 1, et: 'largo del trozo' }],
            pista: 'El largo tiene que ser divisor de las dos medidas a la vez.',
            dice: v => (14 % v.s || 21 % v.s ? 'A una de las cintas le sobra un pedazo.' : 'Las dos quedan exactas.') }, '7 cabe 2 veces en 14 y 3 veces en 21.')],
      ['Divisores comunes',
        xpMira('dibujo', 'El largo que corta una cinta sin sobrar es un **divisor** de su medida.', { dib: listas(20, 32), v: { e: 0, t: '', r: '' }, alto: 172 }, [
          ['Para cortar la cinta de veinte sin sobrar, el largo debe dividir a veinte.', { t: 'divisores' }],
          ['Estos son los divisores de veinte: uno, dos, cuatro, cinco, diez y veinte.', { e: 1 }],
          ['Y estos los de treinta y dos: uno, dos, cuatro, ocho, dieciséis y treinta y dos.', { e: 2 }],
          ['Los que aparecen en las dos listas se llaman **divisores comunes**.', { e: 3, r: 'comunes: 1, 2 y 4' }],
          ['Común quiere decir de ambos: cortan exacto las dos cintas.', {}],
          ['El cinco divide a veinte, pero no a treinta y dos: no es común.', { r: '5 no es común' }],
          ['Toda pareja de números comparte, como mínimo, el uno como divisor.', {}],
        ], 'Divisor común: el que divide a los dos números a la vez.'),
        xpHaz('rejilla', 'Toca los divisores comunes de 12 y 18.',
          { f: 1, c: 6, celda: i => [1, 2, 3, 4, 6, 9][i], meta: [0, 1, 2, 4], cw: 52, ch: 46, pista: 'Cada uno debe repartir exacto el 12 y también el 18.' }, '1, 2, 3 y 6 dividen a los dos.')],
      ['El mayor de todos',
        xpMira('dibujo', 'De todos los comunes, el **más grande** es el que más nos sirve.', { dib: listas(28, 42), v: { e: 2, t: '28 y 42', r: '' }, alto: 172 }, [
          ['Miremos los divisores de veintiocho y de cuarenta y dos.', {}],
          ['Los comunes son uno, dos, siete y catorce.', { e: 3, r: 'comunes: 1, 2, 7, 14' }],
          ['El mayor se llama **máximo común divisor**, y se escribe MCD.', { e: 4, r: 'MCD = 14' }],
          ['Máximo es el más grande; común, de los dos; divisor, que cabe justo.', {}],
          ['Sirve para repartir veintiocho niñas y cuarenta y dos niños en equipos iguales.', { t: '28 niñas y 42 niños' }],
          ['Salen catorce equipos, cada uno con dos niñas y tres niños.', { r: '14 equipos: 2 y 3' }],
        ], 'MCD: el mayor número que divide a los dos. Reparte en la mayor cantidad de grupos.'),
        xpHaz('casillas', 'Con 30 rosas y 45 claveles se arma la mayor cantidad de ramos iguales.',
          { filas: [{ tex: '$\\text{ramos}$', r: '15' }, { tex: '$\\text{rosas por ramo}$', r: '2' }, { tex: '$\\text{claveles por ramo}$', r: '3' }], fichas: ['15', '2', '3', '5', '9', '75'], pista: 'Busca el mayor divisor que 30 y 45 comparten y luego reparte.' },
          'MCD(30, 45) = 15: quince ramos con 2 rosas y 3 claveles.')],
      ['Con factores primos',
        xpMira('dibujo', 'Con números grandes, hacer listas cansa. Usemos los **ladrillos primos**.', { dib: ladrillos, v: { m: 0, t: '', r: '' }, alto: 176 }, [
          ['Cincuenta es dos por cinco por cinco.', { t: 'ladrillos' }],
          ['Setenta es dos por cinco por siete.', {}],
          ['Emparejamos los primos que están en los dos: un dos y un cinco.', { m: 1, t: 'parejas' }],
          ['El segundo cinco de cincuenta no tiene pareja en setenta: no se toma.', {}],
          ['El MCD es el producto de las parejas: dos por cinco, o sea diez.', { r: 'MCD = 2 · 5 = 10' }],
          ['Si no se pudiera emparejar ningún primo, el MCD sería uno.', { r: 'sin parejas: 1' }],
          ['Sale lo mismo que haciendo las dos listas de divisores, con menos trabajo.', {}],
        ], 'MCD: multiplica los primos que se pueden emparejar entre los dos números.'),
        xpHaz('casillas', 'Se sabe que 44 = 2 · 2 · 11 y que 66 = 2 · 3 · 11. Completa.',
          { filas: [{ tex: '$\\text{primo menor compartido}$', r: '2' }, { tex: '$\\text{primo mayor compartido}$', r: '11' }, { tex: '$\\text{MCD}$', r: '22' }], fichas: ['2', '11', '22', '3', '44', '4'], pista: 'Empareja uno a uno los primos que se repiten en las dos multiplicaciones.' },
          'Se comparten un 2 y un 11: el MCD es 22.')],
      ['El atajo de los cuadrados',
        xpMira('dibujo', 'Hay un atajo muy antiguo: cortar **cuadrados** lo más grandes posible.', { dib: euclides, v: { e: 0, r: '' }, alto: 182 }, [
          ['Tomamos un rectángulo de veinticuatro por diez y buscamos el MCD de esos números.', {}],
          ['Caben dos cuadrados de lado diez.', { e: 2, r: '24 − 20 = 4' }],
          ['Sobra una franja de cuatro por diez. Ahí hacemos lo mismo.', {}],
          ['Caben dos cuadrados de lado cuatro y queda un pedazo de cuatro por dos.', { e: 4, r: '10 − 8 = 2' }],
          ['En ese pedazo caben dos cuadrados de lado dos y no sobra nada.', { e: 6, r: 'sobra 0' }],
          ['El lado del último cuadrado es el MCD: dos.', { r: 'MCD(24, 10) = 2' }],
        ], 'Corta, mira lo que sobra y repite. El último lado que cierra exacto es el MCD.'),
        xpHaz('casillas', 'En un rectángulo de 44 × 16 cortas cuadrados de lado 16. Sigue el atajo.',
          { filas: [{ tex: '$\\text{cuadrados de } 16$', r: '2' }, { tex: '$\\text{ancho que sobra}$', r: '12' }, { tex: '$\\text{MCD}$', r: '4' }], fichas: ['2', '12', '4', '3', '8', '28'], pista: 'Resta lo que ocupan los cuadrados y repite con la franja que queda.' },
          '44 − 32 = 12; 16 − 12 = 4; y el 4 cabe exacto en 12: MCD 4.')],
      ['Primos entre sí',
        xpMira('dibujo', 'A veces dos números **no comparten nada** más que el uno.', { dib: listas(9, 10), v: { e: 0, t: '9 y 10', r: '' }, alto: 172 }, [
          ['Los divisores de nueve son uno, tres y nueve.', { e: 1 }],
          ['Los de diez son uno, dos, cinco y diez.', { e: 2 }],
          ['Solo coinciden en el uno: su MCD es uno.', { e: 3, r: 'MCD = 1' }],
          ['Dos números así se llaman **primos entre sí**.', { r: 'primos entre sí' }],
          ['Ojo: no hace falta que sean primos. El nueve y el diez son compuestos.', {}],
          ['Si compartieran un divisor mayor que uno, ya no serían primos entre sí.', {}],
          ['Con nueve lápices y diez borradores solo se puede armar una bolsa con todo.', {}],
        ], 'Primos entre sí: su máximo común divisor es 1.'),
        xpHaz('rejilla', 'Toca las parejas de números primos entre sí.',
          { f: 2, c: 2, celda: i => ['4 y 9', '6 y 15', '7 y 12', '12 y 20'][i], meta: [0, 2], cw: 110, ch: 46, pista: 'Si encuentras un número mayor que 1 que divida a los dos, esa pareja no va.' }, '4 y 9, y 7 y 12, solo comparten el 1.')],
      ['Errores comunes',
        errorEn([['MCD(8, 12) = 24', 'es 4'], ['MCD(12, 18) = 2', 'hay mayor: 6'], ['MCD(5, 20) = 20', 'es 5']], 'Tres tropiezos al calcular el máximo común divisor.', [
          ['Primer error: dar un número más grande que los dos de partida.', { m0: 1 }],
          ['Un divisor nunca supera al número: el MCD de ocho y doce es cuatro.', { b0: 1 }],
          ['Segundo error: quedarse con el primer divisor común que aparece.', { m1: 1 }],
          ['El dos sirve, pero el seis también y es mayor.', { b1: 1 }],
          ['Tercer error: tomar el número mayor sin revisar si divide al otro.', { m2: 1 }],
          ['El veinte no cabe en cinco: el máximo común divisor es cinco.', { b2: 1 }],
        ], 'El MCD no pasa del menor de los dos y debe ser el mayor de los comunes.'),
        xpHaz('casillas', 'Halla cada máximo común divisor.',
          { filas: [{ tex: '$\\text{MCD}(10, 25)$', r: '5' }, { tex: '$\\text{MCD}(9, 16)$', r: '1' }, { tex: '$\\text{MCD}(15, 45)$', r: '15' }], fichas: ['5', '1', '15', '50', '3', '45'], pista: 'Prueba si el menor divide al mayor; si no, baja por sus divisores.' },
          '5; 1, porque no comparten nada; y 15, porque divide a 45.')],
      ['Ahora sí, un problema',
        xpHaz('casillas', 'Hay tablas de 80 cm y 120 cm. Se cortan en trozos iguales, lo más largos posible, sin sobrar.',
          { filas: [{ tex: '$\\text{largo de cada trozo}$', r: '40' }, { tex: '$\\text{trozos en total}$', r: '5' }], fichas: ['40', '5', '20', '10', '200'], pista: 'El largo es el mayor divisor común; luego cuenta cuántos salen de cada tabla.' },
          'MCD(80, 120) = 40: salen 2 y 3 trozos, 5 en total.')],
    ], 'El MCD es el trozo más grande que cabe justo en los dos.');
    EXPLORA['ari-divisibilidad-4'].practica = { 'Divisores comunes': ['dv-comunes'], 'El mayor de todos': ['baldosa-mayor', 'dv-bolsas'], 'Con factores primos': ['dv-venn-primos'], 'El atajo de los cuadrados': ['dv-cuadrados-euclides'], 'Primos entre sí': ['dv-primos-entre-si'], 'Errores comunes': ['dv-reparte-trozos'], 'Ahora sí, un problema': ['dv-corta-cinta'] };
  }

  // ============================================================================================= 5 · mínimo común múltiplo
  {
    // Dos cosas que se repiten cada a y cada b minutos, hasta el minuto v.t.
    const ritmos = (v, K) => {
      const X = s => 30 + s * 10;
      return K.t(170, 20, v.t1 || '', 'ta') + [[2, 'campana: cada 2', 'fA'], [3, 'timbre: cada 3', 'fG']].map(([n, et, c], i) => {
        const y = 62 + i * 50;
        return K.t(30, y - 14, et, 's tm', 'start') + K.l(X(0), y, X(28), y, 'lm') + rango(Math.floor(v.t / n) + 1, j => K.c(X(j * n), y, 6, c)).join('');
      }).join('') + rango(5, i => K.t(X(i * 6), 138, i * 6, 's tm')).join('') + K.t(170, 168, v.r || '', 'b');
    };
    // Dos listas de múltiplos; con v.e = 3 se encienden los comunes y con 4 el primero.
    const listas = (a, b, n, m) => (v, K) => {
      const e = R(v.e), A = rango(n, i => a * (i + 1)), B = rango(m, i => b * (i + 1));
      const fila = (l, q, otro, y) => K.t(30, y + 5, `de ${q}`, 's ta', 'start') + l.map((x, i) => { const cx = 90 + (i % 5) * 52, cy = y + Math.floor(i / 5) * 34, com = x % otro === 0, primero = com && !l.slice(0, i).some(z => z % otro === 0); return K.r(cx - 22, cy - 15, 44, 30, e >= 4 && primero ? 'fo' : e >= 3 && com ? 'fg' : 'fc', 8) + K.t(cx, cy + 5, x, 's'); }).join('');
      return K.t(170, 20, v.t || '', 's tm') + (e >= 1 ? fila(A, a, b, 46) : '') + (e >= 2 ? fila(B, b, a, 46 + Math.ceil(n / 5) * 34 + 8) : '') + K.t(170, 186, v.r || '', 'b tg');
    };
    const juntos = (v, K) => {
      const fila = (y, n, ps, f) => K.f(f, K.t(76, y + 5, n, 'b', 'end') + ps.map((q, i) => (q ? K.r(92 + i * 52, y - 17, 44, 34, f >= 1 && n === 'MCM' ? 'fo' : 'fc', 8) + K.t(114 + i * 52, y + 5, q, 'b') : '')).join(''));
      return K.t(170, 20, v.t || '', 'ta') + fila(54, '18 =', [2, 3, 3, 0], 1) + fila(98, '30 =', [2, 3, 0, 5], 1) + fila(146, 'MCM', [v.a >= 1 ? 2 : 0, v.b >= 1 ? 3 : 0, v.b >= 1 ? 3 : 0, v.c >= 1 ? 5 : 0], 1) + K.t(170, 188, v.r || '', 'b tg');
    };
    const balanza = (v, K) => K.t(170, 22, '6 y 10', 'ta') + K.f(v.a, K.r(30, 50, 120, 50, 'fa', 10) + K.t(90, 82, '6 · 10', 'b') + K.t(90, 128, 'los números', 's tm')) + K.f(v.b, K.r(190, 50, 120, 50, 'fg', 10) + K.t(250, 82, '2 · 30', 'b') + K.t(250, 128, 'MCD · MCM', 's tm')) + K.f(v.c, K.t(170, 82, '=', 'B to')) + K.t(170, 168, v.r || '', 'b tg');
    const preguntas = (v, K) => K.f(v.a, K.r(14, 24, 150, 118, 'fa', 12) + K.t(89, 52, 'PARTIR', 'b') + K.t(89, 82, 'cortar', 's') + K.t(89, 104, 'repartir en grupos', 's') + K.t(89, 130, 'MCD', 'b ta')) + K.f(v.b, K.r(176, 24, 150, 118, 'fg', 12) + K.t(251, 52, 'JUNTAR', 'b') + K.t(251, 82, 'volver a coincidir', 's') + K.t(251, 104, 'emparejar alturas', 's') + K.t(251, 130, 'MCM', 'b tg')) + K.t(170, 172, v.r || '', 'ta');
    xpLec('ari-divisibilidad-5', [
      ['Desde cero: cosas que se repiten',
        xpMira('dibujo', 'Muchas cosas **se repiten** cada cierto tiempo: el bus, el semáforo, una alarma.', { dib: ritmos, v: { t: 0, t1: '', r: '' }, alto: 182 }, [
          ['Una campana suena cada dos minutos y un timbre cada tres.', { t1: 'dos ritmos' }],
          ['Un ritmo es algo que se repite cada cierta cantidad de tiempo, siempre igual.', {}],
          ['Los dos suenan juntos en el minuto cero, cuando empiezan.', { r: 'salen juntos' }],
          ['La campana vuelve en los minutos dos, cuatro y seis. El timbre, en tres y seis.', { t: 6, r: '' }],
          ['En el minuto seis suenan a la vez. Eso es **coincidir**.', { r: 'coinciden en 6' }],
          ['Siguen cada uno a su paso y vuelven a juntarse en el doce.', { t: 12, r: 'otra vez en 12' }],
          ['Y después en el dieciocho y en el veinticuatro: cada seis minutos.', { t: 24, r: '6, 12, 18, 24' }],
        ], 'Dos ritmos que salen juntos vuelven a coincidir cada cierto tiempo.'),
        xpHaz('dibujo', 'Un faro enciende cada 4 s y otro cada 5 s. Busca la primera vez que coinciden después de salir.',
          { dib: (v, K) => { const X = s => 30 + s * 11.6, t = R(v.t); return K.t(170, 20, `segundo ${t}`, 'ta') + [[4, 'cada 4 s', 'fA'], [5, 'cada 5 s', 'fG']].map(([n, et, c], i) => { const y = 62 + i * 50; return K.t(30, y - 14, et, 's tm', 'start') + K.l(30, y, X(24), y, 'lm') + rango(Math.floor(t / n), j => K.c(X((j + 1) * n), y, 6, c)).join(''); }).join(''); },
            v: { t: 1 }, cumple: v => v.t === 20, sol: { t: 20 }, alto: 200, manijas: [{ k: 't', min: 1, max: 24, paso: 1, et: 'tiempo' }],
            pista: 'El segundo debe estar en la tabla de los dos faros.',
            dice: v => (v.t % 4 || v.t % 5 ? 'En ese segundo no encienden los dos.' : 'Encienden los dos a la vez.') }, 'El 20 es el primero que está en las dos listas.')],
      ['Múltiplos comunes',
        xpMira('dibujo', 'Los momentos de cada ritmo son sus **múltiplos**.', { dib: listas(6, 10, 10, 6), v: { e: 0, t: '', r: '' }, alto: 200 }, [
          ['Algo que pasa cada seis minutos ocurre en los múltiplos de seis.', { t: 'dos listas' }],
          ['Son seis, doce, dieciocho, veinticuatro, treinta y así, sin final.', { e: 1 }],
          ['Algo cada diez minutos ocurre en diez, veinte, treinta, cuarenta y siguen.', { e: 2 }],
          ['Los que aparecen en las dos listas son los **múltiplos comunes**.', { e: 3, r: '30 y 60' }],
          ['Después vendrán noventa, ciento veinte y muchos más.', { r: '30, 60, 90 …' }],
          ['Como las listas no terminan, los múltiplos comunes son infinitos.', {}],
        ], 'Múltiplo común: está en la lista de los dos números.'),
        xpHaz('rejilla', 'Toca los múltiplos comunes de 5 y 7.',
          { f: 1, c: 6, celda: i => [14, 35, 50, 70, 85, 105][i], meta: [1, 3, 5], cw: 52, ch: 46, pista: 'Cada número marcado debe repartirse exacto entre 5 y también entre 7.' }, '35, 70 y 105 son de las dos tablas.')],
      ['El mínimo común múltiplo',
        xpMira('dibujo', 'Entre todos los comunes, hay uno que llega **primero**.', { dib: listas(12, 9, 5, 5), v: { e: 0, t: '12 y 9', r: '' }, alto: 200 }, [
          ['Se llama **mínimo común múltiplo** y se escribe MCM. Mínimo es el menor.', {}],
          ['Para hallarlo recorremos los múltiplos del mayor, que avanzan más rápido.', { e: 1 }],
          ['Miramos los de nueve: nueve, dieciocho, veintisiete, treinta y seis.', { e: 2 }],
          ['El doce y el veinticuatro no están en la lista del nueve. El treinta y seis sí.', { e: 3, r: '36 es común' }],
          ['Es el primero que comparten: el MCM de doce y nueve es treinta y seis.', { e: 4, r: 'MCM = 36' }],
          ['El cero está en todas las listas, pero no se cuenta: ahí apenas empiezan.', {}],
          ['Probar con los múltiplos del mayor ahorra pasos, porque esa lista avanza rápido.', {}],
        ], 'MCM: el menor múltiplo común mayor que cero.'),
        xpHaz('casillas', 'Recorre los múltiplos de 15 hasta hallar el primero que también sea de 6.',
          { filas: [{ tex: '$\\text{MCM}(6, 15)$', r: '30' }, { tex: '$\\text{vueltas de } 6$', r: '5' }, { tex: '$\\text{vueltas de } 15$', r: '2' }], fichas: ['30', '5', '2', '90', '15', '3'], pista: 'Escribe 15, 30, 45… y pregunta cuál se reparte exacto entre 6.' },
          '30 es el primero: 5 veces 6 y 2 veces 15.')],
      ['Con factores primos',
        xpMira('dibujo', 'También sale con **ladrillos**: el MCM debe contener a los dos números.', { dib: juntos, v: { t: '', a: 0, b: 0, c: 0, r: '' }, alto: 200 }, [
          ['Dieciocho es dos por tres por tres; treinta es dos por tres por cinco.', { t: '18 y 30' }],
          ['Los dos usan un dos: en el MCM basta con uno.', { a: 1 }],
          ['Del tres tomamos dos ladrillos, la mayor cantidad que alguno necesita.', { b: 1 }],
          ['El cinco solo lo pide el treinta, pero también tiene que entrar.', { c: 1 }],
          ['Queda dos por tres por tres por cinco: noventa.', { r: 'MCM = 90' }],
          ['Para el MCD se toma, en cambio, lo que se repite en ambos: dos por tres.', { r: 'MCD = 6' }],
          ['Noventa se reparte exacto entre dieciocho y también entre treinta: está comprobado.', {}],
        ], 'MCM: cada primo, la mayor cantidad de veces. MCD: solo lo que se empareja.'),
        xpHaz('casillas', 'Se sabe que 8 = 2 · 2 · 2 y que 20 = 2 · 2 · 5. Completa.',
          { filas: [{ tex: '$\\text{doses que lleva el MCM}$', r: '3' }, { tex: '$\\text{MCM}$', r: '40' }, { tex: '$\\text{MCD}$', r: '4' }], fichas: ['3', '40', '4', '2', '160', '5'], pista: 'Para el MCM toma los doses del que más tiene y agrega el primo que falte.' },
          'MCM = 2 · 2 · 2 · 5 = 40 y MCD = 2 · 2 = 4.')],
      ['El MCD y el MCM juntos',
        xpMira('dibujo', 'El MCD y el MCM tienen una **relación** que ahorra trabajo.', { dib: balanza, v: { a: 0, b: 0, c: 0, r: '' }, alto: 182 }, [
          ['Tomemos seis y diez. Su MCD es dos y su MCM es treinta.', {}],
          ['Multipliquemos los dos números: seis por diez es sesenta.', { a: 1 }],
          ['Ahora el MCD por el MCM: dos por treinta, también sesenta.', { b: 1 }],
          ['Los dos productos son iguales. Pasa con cualquier pareja de números.', { c: 1, r: '60 = 60' }],
          ['La razón: entre el MCD y el MCM se reparten todos los ladrillos de ambos.', {}],
          ['Con nueve y doce, de MCD tres: el MCM es ciento ocho entre tres.', { r: '108 ÷ 3 = 36' }],
          ['La relación también sirve para comprobar: si los productos no coinciden, hay un error.', {}],
        ], 'Un número por el otro es igual al MCD por el MCM.'),
        xpHaz('casillas', 'El MCD de 14 y 21 es 7. Usa la relación.',
          { filas: [{ tex: '$14 \\cdot 21$', r: '294' }, { tex: '$\\text{MCM}$', r: '42' }], fichas: ['294', '42', '35', '147', '2058'], pista: 'Primero multiplica los dos números; después divide entre el MCD.' },
          '294 ÷ 7 = 42.')],
      ['¿Cuál de los dos?',
        xpMira('dibujo', 'Antes de calcular, hay que decidir: ¿**partir** o **juntar**?', { dib: preguntas, v: { a: 0, b: 0, r: '' }, alto: 184 }, [
          ['Pregúntate si la respuesta es un pedazo de los datos o un encuentro.', { r: '¿pedazo o encuentro?' }],
          ['Cortar, repartir en grupos iguales o buscar la baldosa más grande es partir.', { a: 1 }],
          ['Partir pide el MCD, que nunca pasa del menor de los números.', { r: 'MCD: pequeño' }],
          ['Coincidir otra vez o igualar dos pilas de cajas es juntar.', { b: 1, r: '' }],
          ['Juntar pide el MCM, que nunca es menor que el mayor de los números.', { r: 'MCM: grande' }],
          ['Si dos buses salen juntos y preguntan cuándo vuelven a hacerlo: MCM.', { r: 'buses: MCM' }],
        ], 'Partir o repartir: MCD. Volver a coincidir: MCM.'),
        xpHaz('fichas', 'Decide qué se calcula en cada situación.',
          { slots: [{ x: 90, y: 70, w: 160, h: 84, n: 2, et: 'con MCD', ey: -50 }, { x: 254, y: 70, w: 160, h: 84, n: 2, et: 'con MCM', ey: -50 }], fichas: ['cortar', 'coincidir', 'repartir', 'emparejar'], meta: [['cortar', 'repartir'], ['coincidir', 'emparejar']], alto: 122, pista: 'Emparejar quiere decir lograr que dos torres de cajas queden igual de altas.' },
          'Cortar y repartir parten; coincidir y emparejar juntan.')],
      ['Errores comunes',
        errorEn([['MCM(10, 12) = 120', 'es 60'], ['MCM(3, 7) = 0', 'es 21'], ['MCM(4, 8) = 32', 'es 8']], 'Tres tropiezos con el mínimo común múltiplo.', [
          ['Primer error: multiplicar siempre los dos números y quedarse ahí.', { m0: 1 }],
          ['El sesenta ya está en las dos listas y es menor.', { b0: 1 }],
          ['Segundo error: contestar cero porque está en las dos listas.', { m1: 1 }],
          ['El cero no cuenta: el MCM de tres y siete es veintiuno.', { b1: 1 }],
          ['Tercer error: olvidar que el mayor puede ser ya la respuesta.', { m2: 1 }],
          ['Como ocho es múltiplo de cuatro, el MCM es ocho.', { b2: 1 }],
        ], 'Busca el primero común mayor que cero; a veces es el número mayor.'),
        xpHaz('casillas', 'Halla cada mínimo común múltiplo.',
          { filas: [{ tex: '$\\text{MCM}(9, 15)$', r: '45' }, { tex: '$\\text{MCM}(5, 7)$', r: '35' }, { tex: '$\\text{MCM}(8, 16)$', r: '16' }], fichas: ['45', '35', '16', '135', '12', '128'], pista: 'Recorre los múltiplos del mayor y detente en el primero que sirva.' },
          '45; 35, porque no comparten primos; y 16, que ya es múltiplo de 8.')],
      ['Ahora sí, un problema',
        xpHaz('casillas', 'Ana va a nadar cada 8 días y Luis cada 10. Hoy se encontraron. ¿Cuándo vuelven a verse?',
          { filas: [{ tex: '$\\text{días que pasan}$', r: '40' }, { tex: '$\\text{veces que va Ana}$', r: '5' }, { tex: '$\\text{veces que va Luis}$', r: '4' }], fichas: ['40', '5', '4', '80', '18', '2'], pista: 'Es un encuentro: busca el primer número que está en las dos listas.' },
          'MCM(8, 10) = 40: Ana va 5 veces más y Luis, 4.')],
    ], 'El MCM es el primer encuentro; el MCD, el trozo más grande.');
    EXPLORA['ari-divisibilidad-5'].practica = { 'Múltiplos comunes': ['saltos-cada-una', 'dv-multiplos-comunes'], 'El mínimo común múltiplo': ['dv-engranajes'], 'Con factores primos': ['exponentes-mcd'], 'El MCD y el MCM juntos': ['dv-balanza-mcm'], '¿Cuál de los dos?': ['dv-calendario', 'hora-del-cruce'], 'Ahora sí, un problema': ['dv-luces-juntas'] };
  }
}
