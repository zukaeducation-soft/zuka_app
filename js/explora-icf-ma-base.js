// Preicfes · Matemáticas · mundo base «Operar sin Miedo» (spec 2026-11-30-preicfes-ma-base): explicación de cada lección, desde
// cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso). Los «Tu turno» se responden sobre la escena (recta, saltos, signos,
// barras, cuadrícula de 100, capas, fichas y dibujos con perilla); solo la práctica del examen es A–D. Ejemplos propios, que no
// salen en los ejercicios de la lección (js/courses/preicfes-ma-base.js).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const ABCD = ['A', 'B', 'C', 'D'];

  // El número n con el punto corrido k lugares (k > 0 a la derecha): las cifras quietas en sus casillas y el punto que se mueve.
  const corre = (n, k) => {
    const [e, d = ''] = String(n).split('.'), dig = e + d, pos = e.length + k;
    let s = pos <= 0 ? `0.${'0'.repeat(-pos)}${dig}` : pos >= dig.length ? dig + '0'.repeat(pos - dig.length) : `${dig.slice(0, pos)}.${dig.slice(pos)}`;
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s.replace(/^0+(?=\d)/, '');
  };
  const coma = (v, K) => {
    const [e, d = ''] = String(v.n).split('.'), W = 26, x0 = 170, y = 66, k = Math.round(v.k);
    let h = K.t(170, 20, v.t || '', 'b ta');
    for (let i = -4; i <= 5; i++) {
      const c = i <= 0 ? e[e.length - 1 + i] : d[i - 1], x = x0 + (i - 0.5) * W;
      const cero = c == null && ((i > d.length && i <= k) || (i <= -e.length && i >= k));
      h += K.r(x - 11, y - 18, 22, 30, c != null ? 'fa' : 'fc d', 5);
      if (c != null) h += K.t(x, y + 4, c, 'b'); else if (cero) h += K.t(x, y + 4, '0', 'b tm');
    }
    return h + K.c(x0 + v.k * W, y + 10, 4.6, 'fA');   // el resultado lo dice la cuenta de abajo
  };
  // Antes y ahora, en porcentaje del precio de antes. v { b: porcentaje de ahora, t: rótulo }
  const factor = (v, K) => {
    const s = 1.4, b = Math.max(0, v.b);
    return K.r(70, 30, 100 * s, 30, 'fa', 4) + K.t(64, 50, 'antes', 's tm', 'end') + K.t(76 + 100 * s, 50, '100 %', 's', 'start') +
      K.r(70, 76, b * s, 30, b >= 100 ? 'fA' : 'fg', 4) + K.t(64, 96, 'ahora', 's tm', 'end') + K.t(76 + b * s, 96, `${Math.round(b)} %`, 's', 'start') +
      K.l(70 + 100 * s, 22, 70 + 100 * s, 114, 'lm d') + K.t(170, 132, v.t || '', 'ta');
  };
  // La máquina de un parqueadero: entran horas, sale 3 + 2 · horas (en miles). v { x, s: 0 oculta | 1 muestra la salida, t }
  const maquina = (v, K) => {
    const y = 64, x = Math.round(v.x), sale = 3 + 2 * x;
    return K.t(170, 18, v.t || '', 's ta') + K.c(34, y, 20, 'fc') + K.t(34, y + 6, `${x}`, 'b ta') + K.t(34, y + 38, 'horas', 's tm') +
      K.l(54, y, 84, y, 'lm') + K.r(84, y - 22, 66, 44, 'fa', 10) + K.t(117, y + 6, '× 2', 'b') +
      K.l(150, y, 180, y, 'lm') + K.r(180, y - 22, 66, 44, 'fg', 10) + K.t(213, y + 6, '+ 3', 'b') +
      K.l(246, y, 280, y, 'lm') + K.c(302, y, 22, 'fc') + K.t(302, y + 6, v.s >= 0.5 ? `${sale}` : '?', `b ${v.s >= 0.5 ? 'ta' : 'tm'}`) + K.t(302, y + 40, 'mil', 's tm');
  };
  // Balanza: lo de cada plato y, si se quita de un solo lado, se inclina. v { L, R, tilt: 0 derecha | 1 inclinada }
  const balanza = (v, K) => {
    const g = (v.tilt || 0) * 12, yl = 74 + g, yr = 74 - g;
    return K.p([[160, 128], [180, 128], [170, 84]], 'fa') + K.l(70, yl, 270, yr, 'la gr') +
      K.l(70, yl, 70, yl + 10, 'lm') + K.r(28, yl + 10, 84, 30, 'fc', 8) + K.t(70, yl + 30, v.L || '', 'b') +
      K.l(270, yr, 270, yr + 10, 'lm') + K.r(228, yr + 10, 84, 30, 'fc', 8) + K.t(270, yr + 30, v.R || '', 'b') +
      K.t(170, 24, (v.tilt || 0) > 0.5 ? 'se inclinó' : 'derecha', `s ${(v.tilt || 0) > 0.5 ? 'tg' : 'tm'}`);
  };

  // ------------------------------------------------------------------------------------------- 1 · enteros: deber y tener
  xpLec('icf-ma-base-1', [
    ['Subir y bajar',
      xpMira('recta', 'Sumar es **moverse** por la recta: un positivo lleva a la derecha y un negativo, a la izquierda.', { modo: 'salto', min: -8, max: 8, desde: 2 }, [
        ['Salimos de 2, como un termómetro que marca 2 grados.', { de: 2, a: 2 }, '$2$'],
        ['Si la temperatura sube 4, damos 4 pasos a la derecha: llegamos a 6.', { de: 2, a: 6, ms: 1600 }, '$2 + 4 = 6$'],
        ['Volvamos al 2. Ahora la temperatura baja 7 grados.', { de: 6, a: 2, ms: 1000 }, '$2$'],
        ['Son 7 pasos a la izquierda: pasamos por el cero y quedamos en −5.', { de: 2, a: -5, ms: 2200 }, '$2 + (-7) = -5$'],
        ['Con dinero es igual: tener 2 mil y gastar 7 mil deja una deuda de 5 mil.', { de: -5, a: -5 }, '$2 - 7 = -5$'],
      ], 'Sumar un positivo mueve a la derecha; sumar un negativo, a la izquierda. Al pasar el cero se sigue contando.'),
      xpHaz('recta', 'Sales de $-3$: arrastra la ficha para sumar $8$.', { modo: 'salto', min: -8, max: 8, desde: -3, suma: 8, meta: 5 }, 'Ocho pasos a la derecha: $-3 + 8 = 5$.'),
      xpHaz('recta', 'Ahora sales de $1$ y sumas $-6$.', { modo: 'salto', min: -8, max: 8, desde: 1, suma: -6, meta: -5 }, 'Seis pasos a la izquierda: $1 + (-6) = -5$.')],
    ['Restar es al revés',
      xpMira('recta', '**Restar** es caminar al revés de sumar. Por eso restar un negativo hace **subir**.', { modo: 'salto', min: -8, max: 8, desde: 4 }, [
        ['Salimos de 4. Sumar 6 nos llevaría 6 pasos a la derecha.', { de: 4, a: 4 }, '$4$'],
        ['Restar 6 es ir al revés: 6 pasos a la izquierda. Llegamos a −2.', { de: 4, a: -2, ms: 1800 }, '$4 - 6 = -2$'],
        ['Volvamos al 4. ¿Qué será restar −3?', { de: -2, a: 4, ms: 1000 }, '$4$'],
        ['Sumar −3 iría a la izquierda; restarlo va a la derecha. Llegamos a 7.', { de: 4, a: 7, ms: 1500 }, '$4 - (-3) = 7$'],
        ['Es como si te perdonaran una deuda de 3 mil: tu saldo sube 3.', { de: 7, a: 7 }, '$4 - (-3) = 4 + 3$'],
      ], 'Restar es sumar el opuesto: restar un negativo sube. Quitar una deuda es ganar.'),
      xpHaz('recta', 'Haz $5 - 9$ con la ficha.', { modo: 'salto', min: -8, max: 8, desde: 5, resta: 9, meta: -4 }, 'Nueve pasos a la izquierda: $5 - 9 = -4$.'),
      xpHaz('recta', 'Y ahora $-6 - (-4)$: camina al revés de sumar $-4$.', { modo: 'salto', min: -8, max: 8, desde: -6, resta: -4, meta: -2 }, 'Quitar cuatro deudas sube cuatro: $-6 - (-4) = -6 + 4 = -2$.')],
    ['Repetir deudas',
      xpMira('saltos', '**Multiplicar** es repetir el mismo salto. Una deuda repetida crece hacia los negativos.', { a: -2, min: -12, max: 12, meta: 8, desde: 1 }, [
        ['Este salto mide −2: es deberle 2 mil a un amigo.', { de: -2, a: -2 }, '$(-2) \\cdot 1 = -2$'],
        ['Si le debes 2 mil a cada uno de 3 amigos, el salto se repite 3 veces.', { de: -2, a: -6, ms: 1800 }, '$(-2) \\cdot 3 = -6$'],
        ['En total debes 6 mil: una deuda repetida sigue siendo deuda.', { de: -6, a: -6 }, '$(-2) \\cdot 3 = -6$'],
        ['Si las veces son negativas, toda la cadena da la vuelta en el cero.', { de: -6, a: 6, ms: 2600 }, '$(-2) \\cdot (-3) = 6$'],
        ['Darle la vuelta a una deuda la vuelve ganancia: menos por menos da más.', { de: 6, a: 6 }, '$(-2)(-3) = 6$'],
      ], 'Multiplicar es repetir saltos. Si las veces son negativas, la cadena da la vuelta: menos por menos da más.'),
      xpHaz('saltos', 'Cada salto mide $-3$. Lleva la punta hasta el aro.', { a: -3, min: -15, max: 15, meta: -9 }, 'Tres saltos de $-3$: $(-3) \\cdot 3 = -9$.'),
      xpMira('signos', 'Con varios factores no hay que pensar mucho: se **cuentan los signos menos**.', { factores: [1, 2, 5], menos: 9 }, [
        ['Multiplicamos 1 · 2 · 5. Sin signos menos, el producto es positivo: 10.', {}],
        ['Con un signo menos, el producto da una vuelta y queda negativo.', { i: 0 }],
        ['Con dos, dos vueltas: una deshace la otra y vuelve a ser positivo.', { i: 1 }],
        ['Con tres, otra vuelta más: negativo otra vez.', { i: 2 }],
        ['No importa cuál es negativo, sino cuántos: par da más, impar da menos.', {}],
      ], 'Número par de signos menos: el producto es positivo. Número impar: negativo.'),
      xpHaz('signos', 'Toca los factores para volverlos negativos y deja **dos** signos menos.', { factores: [3, 1, 2, 4], menos: 2 }, 'Dos signos menos, par: el producto es positivo.')],
    ['Ahora sí, un problema',
      xpHaz('recta', 'Un equipo empezó con $-4$ puntos de sanción y terminó con $3$ puntos. ¿Cuántos subió? Lleva la ficha de $-4$ a $3$ y cuenta.', { modo: 'distancia', min: -8, max: 8, ancla: -4, desde: -4, meta: 3 }, 'De $-4$ a $3$ hay $3 - (-4) = 7$: subió 7 puntos.')],
  ], 'Sumar mueve, restar va al revés, multiplicar repite y los signos menos se cuentan.');

  xpAmplia('icf-ma-base-1', {
    conecta: null,
    desde: [
      ['Desde cero: deber y tener',
        xpMira('recta', 'Los números con signo dicen **de qué lado del cero** está algo: tener o deber, arriba o abajo.', { modo: 'llegar', min: -8, max: 8, desde: 0 }, [
          ['El cero es la frontera: ni tienes ni debes.', { de: 0, a: 0, marcas: [0] }],
          ['A la derecha están los positivos: tener 1, 2, 3 o 4 mil pesos.', { de: 0, a: 4, ms: 1600, zona: 'pos' }, '$+4$'],
          ['A la izquierda, los negativos: −3 es deber 3 mil, o estar 3 grados bajo cero.', { de: 4, a: -3, ms: 2400, zona: 'ambas' }, '$-3$'],
          ['¿Qué es menos, −6 o −2? Deber 6 es peor que deber 2: −6 es menor.', { de: -3, a: -6, ms: 1200, zona: 'ambas', marcas: [-6, -2] }, '$-6 < -2$'],
          ['La regla: en la recta es menor el que está más a la izquierda.', { de: -6, a: -6, zona: 'ambas' }, '$-6 < -2 < 0 < 4$'],
        ], 'El signo dice el lado: a la derecha del cero, tener; a la izquierda, deber. Es menor el que está más a la izquierda.'),
        xpHaz('recta', 'Arrastra la ficha hasta $-4$: deber 4 mil.', { modo: 'llegar', min: -8, max: 8, desde: 2, meta: -4 }, '$-4$ está cuatro pasos a la izquierda del cero.'),
        xpHaz('fichas', 'En tres pueblos hace $3$ °C, $-1$ °C y $-7$ °C. Ordénalos de la más fría a la más caliente.', { slots: fila('la más fría', 'la del medio', 'la más caliente'), fichas: ['3', '−1', '−7', '7'], meta: ['−7', '−1', '3'], alto: 96, pista: 'La más fría es la que está más a la izquierda del cero en la recta.' }, '$-7 < -1 < 3$: el más frío es el que está más lejos del cero hacia la izquierda.')],
    ],
    despues: [
      ['Más difícil: la distancia entre dos números',
        xpMira('recta', 'A veces no importa el lado sino **cuánto separa** dos números: cuánto subió una temperatura.', { modo: 'distancia', min: -8, max: 8, ancla: -5, desde: -5 }, [
          ['De madrugada hacía −5 grados y al mediodía, 2. ¿Cuánto subió?', { de: -5, a: -5 }],
          ['Caminemos de −5 a 2 y contemos los pasos.', { de: -5, a: 2, ms: 2200 }, '$|2 - (-5)| = 7$'],
          ['Son 5 pasos hasta el cero y 2 más: 7 grados en total.', { de: 2, a: 2, marcas: [0] }, '$5 + 2 = 7$'],
          ['La cuenta es el mayor menos el menor: 2 − (−5) = 2 + 5 = 7.', { de: 2, a: 2 }, '$2 - (-5) = 7$'],
          ['Quien hace 5 − 2 = 3 olvida el tramo que va bajo el cero.', { de: 2, a: 2 }, '$5 - 2 = 3 \\text{ no}$'],
        ], 'La diferencia es el mayor menos el menor; si cruza el cero, se suman los dos tramos.'),
        xpHaz('recta', 'Una cava estaba a $-6$ °C y una ventana abierta la dejó en $3$ °C. Lleva la ficha y mide cuánto subió.', { modo: 'distancia', min: -8, max: 8, ancla: -6, desde: -6, meta: 3 }, 'De $-6$ a $3$ hay $3 - (-6) = 9$ grados.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un minero está a 50 m bajo tierra. Sube 20 m y luego baja dos veces 15 m cada vez. Con respecto a la superficie, queda en:', { letras: ABCD, paras: [['−80 m'], ['−45 m'], ['−60 m'], ['60 m']] }, [
        ['Escribe todo con signo: bajo tierra es −50; subir suma y bajar resta.', {}, '$-50 + 20 = -30$'],
        ['La A olvidó la subida: −50 − 30 = −80.', { luz: [0], nota: { 0: 'sin la subida' } }],
        ['Bajar dos veces 15 es bajar 30. La B baja una sola vez.', { luz: [1], nota: { 1: 'una sola bajada' } }],
        ['La D olvidó el signo: 60 m sería por encima del suelo.', { luz: [3], nota: { 3: 'sin signo' } }],
        ['−30 − 30 = −60. La C es la correcta.', { luz: [2], nota: { 2: 'correcta' } }, '$-50 + 20 - 2 \\cdot 15 = -60$'],
      ], 'Escribe cada movimiento con su signo y haz uno a la vez; las bajadas repetidas se multiplican.'),
      xpHaz('hoja', 'Un pez está en $-12$ m. Sube 5 m y luego baja 9 m. Toca dónde queda.', { modo: 'toca', letras: ABCD, meta: [3], paras: [['−26 m'], ['2 m'], ['−8 m'], ['−16 m']], pista: 'Subir acerca al cero y bajar aleja. Haz un movimiento a la vez.' }, '$-12 + 5 = -7$ y $-7 - 9 = -16$ m.')],
    cierre: 'El signo dice el lado; sumar mueve, restar va al revés, multiplicar repite y una diferencia cuenta los dos tramos.',
  });

  // ------------------------------------------------------------------------------------------- 2 · fracciones con barras
  xpLec('icf-ma-base-2', [
    ['La misma cantidad',
      xpMira('barras', 'Dos fracciones pueden verse distintas y valer **lo mismo**. Mira las barras.', {}, [
        ['Una barra partida en 3, con 2 partes tomadas: dos tercios.', { barras: [{ n: 2, d: 3, label: '2/3' }] }, '$\\tfrac23$'],
        ['Partimos cada tercio en 2: ahora hay 6 partes y tomamos 4.', { barras: [{ n: 2, d: 3, label: '2/3' }, { n: 4, d: 6, label: '4/6' }] }, '$\\tfrac23 = \\tfrac46$'],
        ['Partiendo cada tercio en 4 quedan 8 de 12. Lo pintado no cambió.', { barras: [{ n: 2, d: 3, label: '2/3' }, { n: 8, d: 12, label: '8/12' }] }, '$\\tfrac23 = \\tfrac{8}{12}$'],
        ['Multiplicar arriba y abajo por el mismo número no cambia la cantidad.', { barras: [{ n: 2, d: 3, label: '2/3' }, { n: 8, d: 12, label: '8/12' }] }, '$\\tfrac{2 \\cdot 4}{3 \\cdot 4} = \\tfrac{8}{12}$'],
        ['Al revés se simplifica: 8/12 dividido arriba y abajo entre 4 es 2/3.', { barras: [{ n: 8, d: 12, label: '8/12' }, { n: 2, d: 3, label: '2/3' }] }, '$\\tfrac{8 \\div 4}{12 \\div 4} = \\tfrac23$'],
      ], 'Multiplicar o dividir arriba y abajo por el mismo número da una fracción equivalente.'),
      xpHaz('barras', 'Muestra $\\tfrac34$ en una barra de **8** pedazos: córtala con la regla de abajo y llénala.', { meta: [3, 4], d: 4, cortar: true, dpide: 8 }, 'Tres cuartos son seis octavos: $\\tfrac34 = \\tfrac68$.')],
    ['Pedazos del mismo tamaño',
      xpMira('barras', 'Para **comparar o sumar** fracciones hay que usar pedazos del mismo tamaño.', {}, [
        ['¿Qué es más, 3/4 o 2/3? Los pedazos no miden igual y cuesta decidir.', { barras: [{ n: 3, d: 4, label: '3/4' }, { n: 2, d: 3, label: '2/3' }] }],
        ['Las cortamos en doceavos: 3/4 son 9 pedazos y 2/3 son 8.', { barras: [{ n: 9, d: 12, label: '9/12' }, { n: 8, d: 12, label: '8/12' }] }, '$\\tfrac{9}{12} > \\tfrac{8}{12}$'],
        ['Con pedazos iguales se compara contando: 3/4 es mayor.', { barras: [{ n: 9, d: 12, label: '9/12' }, { n: 8, d: 12, label: '8/12' }] }, '$\\tfrac34 > \\tfrac23$'],
        ['Para sumar 1/6 y 1/4 también se pasan a doceavos: 2 y 3 pedazos.', { barras: [{ n: 2, d: 12, label: '2/12' }, { n: 3, d: 12, label: '3/12' }] }, '$\\tfrac{2}{12} + \\tfrac{3}{12}$'],
        ['Se juntan los pedazos: 5 doceavos. El tamaño del pedazo no cambia.', { barras: [{ n: 5, d: 12, label: '5/12' }] }, '$\\tfrac16 + \\tfrac14 = \\tfrac{5}{12}$'],
      ], 'Con pedazos del mismo tamaño se compara contando y se suman los de arriba; el de abajo no cambia.'),
      xpHaz('barras', 'Suma $\\tfrac12$ y $\\tfrac13$: busca un corte donde quepan los dos y llena el resultado.', { meta: [5, 6], d: 2, cortar: true }, 'En sextos: $\\tfrac12 + \\tfrac13 = \\tfrac36 + \\tfrac26 = \\tfrac56$.')],
    ['La fracción de una cantidad',
      xpMira('barras', 'Una fracción también sirve para tomar **una parte de una cantidad**.', {}, [
        ['Hay 30 láminas y quieres dos quintos. ¿Cuántas son?', { barras: [{ n: 0, d: 1, total: 30 }] }],
        ['Se reparten en 5 grupos iguales: 6 en cada uno.', { barras: [{ n: 0, d: 5, total: 30 }] }, '$30 \\div 5 = 6$'],
        ['Dos quintos son dos de esos grupos: 12 láminas.', { barras: [{ n: 2, d: 5, total: 30 }] }, '$2 \\cdot 6 = 12$'],
        ['La regla: divide entre el de abajo y multiplica por el de arriba.', { barras: [{ n: 2, d: 5, total: 30 }] }, '$\\tfrac25 \\text{ de } 30 = 12$'],
        ['Si fueran tres quintos, serían tres grupos: 18 láminas.', { barras: [{ n: 3, d: 5, total: 30 }] }, '$\\tfrac35 \\text{ de } 30 = 18$'],
        ['También se saca una fracción de otra fracción: ¿cuánto es la mitad de dos tercios?', { barras: [{ n: 2, d: 3, label: '2/3' }] }, '$\\tfrac12 \\text{ de } \\tfrac23$'],
        ['Partimos cada tercio en 2: lo pintado son 4 sextos, y su mitad son 2 sextos, un tercio.', { barras: [{ n: 4, d: 6, label: '2/3' }, { n: 2, d: 6, label: '1/3' }] }, '$\\tfrac12 \\cdot \\tfrac23 = \\tfrac26 = \\tfrac13$'],
      ], 'Fracción de una cantidad: divide entre el de abajo y multiplica por el de arriba. De una fracción: se multiplica.'),
      xpHaz('barras', 'De un viaje de 28 km ya recorriste tres cuartos. Marca esa parte y descubre cuántos kilómetros llevas.', { meta: [3, 4], d: 4, total: 28 }, 'Cada cuarto son 7 km: $\\tfrac34 \\text{ de } 28 = 21$.')],
    ['Ahora sí, un problema',
      xpHaz('barras', 'Una cuerda de 36 m se reparte y Juan se lleva cinco sextos. Corta la cuerda y toma su parte.', { meta: [5, 6], d: 1, cortar: true, total: 36 }, 'Cada sexto son 6 m: $\\tfrac56 \\text{ de } 36 = 30$ m.')],
  ], 'Fracciones iguales, pedazos del mismo tamaño y la fracción de una cantidad.');

  xpAmplia('icf-ma-base-2', {
    conecta: 'icf-ma-base-1',
    desde: [
      ['Desde cero: qué es una fracción',
        xpMira('barras', 'Una **fracción** sale de partir algo en partes **iguales** y tomar algunas.', {}, [
          ['Con los enteros contaste pasos completos. Ahora vamos a partir el entero.', { barras: [{ n: 0, d: 1 }] }],
          ['Partimos la barra en 5 partes iguales. Ese 5 va abajo: es el denominador.', { barras: [{ n: 0, d: 5 }] }, '$\\tfrac{\\ }{5}$'],
          ['Tomamos 3 de esas partes. Ese 3 va arriba: es el numerador.', { barras: [{ n: 3, d: 5, label: '3/5' }] }, '$\\tfrac35$'],
          ['Se lee «tres quintos»: tres partes de cinco iguales.', { barras: [{ n: 3, d: 5, label: '3/5' }] }, '$\\tfrac35$'],
          ['Si las partes no fueran iguales, no sería una fracción: solo un pedazo.', { barras: [{ n: 3, d: 5, label: '3/5' }] }],
        ], 'Abajo va en cuántas partes iguales se parte; arriba, cuántas se toman.'),
        xpHaz('barras', 'Esta barra viene cortada en novenos. Arrastra sobre ella hasta tomar **cuatro**.', { meta: [4, 9], d: 9 }, 'Cuatro de nueve partes iguales: $\\tfrac49$.')],
    ],
    despues: [
      ['Más difícil: la parte de lo que quedó',
        xpMira('barras', 'Cuidado con «**de lo que queda**»: la segunda fracción no se saca del total.', {}, [
          ['Hay 40 mil pesos y se gasta un cuarto en un almuerzo.', { barras: [{ n: 0, d: 4, total: 40 }] }, '$40 \\div 4 = 10$'],
          ['Un cuarto son 10 mil: quedan 30 mil.', { barras: [{ n: 1, d: 4, total: 40 }] }, '$40 - 10 = 30$'],
          ['Ahora se gasta un tercio de lo que queda: de los 30 mil.', { barras: [{ n: 0, d: 3, total: 30 }] }, '$30 \\div 3 = 10$'],
          ['Un tercio de 30 son 10: quedan 20 mil.', { barras: [{ n: 1, d: 3, total: 30 }] }, '$30 - 10 = 20$'],
          ['Sacar el tercio de 40 sería un error: la barra ya había cambiado.', { barras: [{ n: 1, d: 3, total: 30 }] }],
        ], '«De lo que queda» se saca de lo que quedó, no del total del principio.'),
        xpHaz('barras', 'Quedaron 24 naranjas y se regalan dos tercios de ellas. Marca lo regalado.', { meta: [2, 3], d: 3, total: 24 }, 'Cada tercio son 8: se regalan $\\tfrac23 \\text{ de } 24 = 16$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pedro tiene 36 000 pesos. Gasta un cuarto en un libro y luego un tercio de lo que le queda en comida. ¿Cuánto le queda?', { letras: ABCD, paras: [['9 000'], ['15 000'], ['18 000'], ['27 000']] }, [
        ['Un cuarto de 36 000 son 9 000: después del libro quedan 27 000.', {}, '$36\\,000 - 9\\,000 = 27\\,000$'],
        ['La D se queda ahí: olvidó la comida.', { luz: [3], nota: { 3: 'falta un gasto' } }],
        ['La B saca el tercio de los 36 000, no de lo que quedaba.', { luz: [1], nota: { 1: 'tercio del total' } }],
        ['La A es lo que costó la comida, no lo que le queda.', { luz: [0], nota: { 0: 'lo gastado' } }],
        ['Un tercio de 27 000 son 9 000: quedan 18 000. La C es la correcta.', { luz: [2], nota: { 2: 'correcta' } }, '$27\\,000 - 9\\,000 = 18\\,000$'],
      ], 'Haz un gasto a la vez y fíjate de qué cantidad se saca cada fracción.'),
      xpHaz('hoja', 'Una huerta de 48 m² siembra la mitad con maíz y un tercio de lo que queda con fríjol. Toca cuántos m² tienen fríjol.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['16 m²'], ['8 m²'], ['24 m²'], ['4 m²']], pista: 'El tercio se saca de lo que quedó sin maíz, no de los 48.' }, 'Sin maíz quedan 24 m² y un tercio de 24 son 8 m².')],
    cierre: 'Una fracción parte en iguales; con pedazos del mismo tamaño se compara y se suma, y «de lo que queda» se saca de lo que quedó.',
  });

  // ------------------------------------------------------------------------------------------- 3 · decimales y el porcentaje como factor
  xpLec('icf-ma-base-3', [
    ['Correr el punto',
      xpMira('dibujo', 'Multiplicar por **10, 100 o 1 000** corre el punto a la derecha; por **0.1 o 0.01**, a la izquierda.', { dib: coma, v: { k: 0, n: '2.45', t: '2.45' }, alto: 130 }, [
        ['El número 2.45: dos enteros, cuatro décimas y cinco centésimas.', {}, '$2.45$'],
        ['Por 10, el punto corre un lugar a la derecha: 24.5.', { k: 1, t: '× 10' }, '$2.45 \\times 10 = 24.5$'],
        ['Por 100, dos lugares: 245. Corre tantos lugares como ceros hay.', { k: 2, t: '× 100' }, '$2.45 \\times 100 = 245$'],
        ['Por 0.1 el número se achica: el punto va un lugar a la izquierda.', { k: -1, t: '× 0.1' }, '$2.45 \\times 0.1 = 0.245$'],
        ['Dividir entre 10 es lo mismo que multiplicar por 0.1.', { k: -1, t: '÷ 10' }, '$2.45 \\div 10 = 0.245$'],
      ], 'Por 10, 100 o 1 000 el punto corre a la derecha tantos lugares como ceros; por 0.1 o 0.01, a la izquierda.'),
      xpHaz('dibujo', 'Un lápiz cuesta 1.8 mil. Corre el punto para hallar cuánto cuestan **100** lápices.', { dib: coma, v: { k: 0, n: '1.8', t: '1.8 × 100' }, metas: { k: 2 }, alto: 196,
        manijas: [{ k: 'k', min: -3, max: 3, paso: 1, et: '← corre el punto →' }], lee: v => `$${corre('1.8', v.k)}$`, dice: v => (v.k > 0 ? 'El número creció.' : v.k < 0 ? 'El número se achicó.' : 'El punto está donde empezó.') }, '$1.8 \\times 100 = 180$ mil: el punto corre dos lugares y se agrega un cero.')],
    ['De cada cien',
      xpMira('cien', 'Un **porcentaje** es una cantidad de cada 100, y también se escribe como decimal.', {}, [
        ['La cuadrícula entera es el 100 %: las 100 casillas.', { k: 0 }],
        ['Pintamos 40 casillas: es el 40 %, 40 de cada 100.', { k: 40 }, '$40\\,\\% = \\tfrac{40}{100}$'],
        ['Como decimal son 40 centésimas, 0.40: el punto corre dos lugares a la izquierda.', { k: 40 }, '$40\\,\\% = 0.4$'],
        ['Para sacar el 40 % de 150 se multiplica por 0.4: da 60.', { k: 40 }, '$0.4 \\cdot 150 = 60$'],
        ['Ojo: el 8 % es 0.08, no 0.8. Con una sola cifra se pone un cero.', { k: 8 }, '$8\\,\\% = 0.08$'],
      ], 'Un porcentaje es de cada 100: el 40 % es 0.4 y el 8 % es 0.08. Para sacarlo de algo, se multiplica.'),
      xpHaz('cien', 'Una caja trae 80 huevos y el 15 % salió roto. Pinta el 15 % y mira cuántos son.', { meta: 15, total: 80 }, '$0.15 \\cdot 80 = 12$ huevos rotos.')],
    ['El porcentaje como factor',
      xpMira('dibujo', 'Subir o bajar un porcentaje es **multiplicar por un factor**: el 100 % más o menos el cambio.', { dib: factor, v: { b: 100, t: '' }, alto: 150 }, [
        ['Un arriendo de 600 mil: es el 100 % del precio.', { t: '600 mil' }],
        ['Sube 15 %: ahora es el 115 % del precio de antes.', { b: 115, t: '100 % + 15 %' }, '$115\\,\\% = 1.15$'],
        ['El precio nuevo es 600 por 1.15: 690 mil, en un solo paso.', { b: 115, t: '690 mil' }, '$600 \\cdot 1.15 = 690$'],
        ['Si en cambio baja 30 %, queda el 70 %: se multiplica por 0.7.', { b: 70, t: '100 % − 30 %' }, '$600 \\cdot 0.7 = 420$'],
        ['El factor es 1 más el cambio si sube, y 1 menos el cambio si baja.', { b: 70, t: '420 mil' }],
      ], 'Subir un porcentaje es multiplicar por 1 más el cambio; bajarlo, por 1 menos el cambio.'),
      xpHaz('dibujo', 'Mueve la barra de ahora hasta el **factor** que baja un precio 25 %.', { dib: factor, v: { b: 100, t: 'baja 25 %' }, metas: { b: 75 }, alto: 190,
        manijas: [{ k: 'b', min: 50, max: 150, paso: 5, et: 'ahora, en % de antes' }], lee: v => `$\\times ${v.b / 100}$`, dice: v => (v.b > 100 ? 'Así el precio sube.' : v.b < 100 ? 'Así el precio baja.' : 'Así el precio no cambia.') }, 'Bajar 25 % deja el 75 %: el factor es 0.75.')],
    ['Ahora sí, un problema',
      xpHaz('cien', 'En un colegio de 300 estudiantes, el 12 % usa gafas. Pinta ese porcentaje y mira cuántos son.', { meta: 12, total: 300 }, '$0.12 \\cdot 300 = 36$ estudiantes.')],
  ], 'Correr el punto, el porcentaje como decimal y el porcentaje como factor.');

  xpAmplia('icf-ma-base-3', {
    conecta: 'icf-ma-base-2',
    desde: [
      ['Desde cero: décimas y centésimas',
        xpMira('cien', 'Un **decimal** cuenta partes de 10 y de 100. La cuadrícula de 100 lo muestra.', {}, [
          ['En las fracciones partiste barras. Esta cuadrícula es un entero partido en 100.', { k: 0 }],
          ['Una fila es una décima: 10 de 100. Se escribe 0.1.', { k: 10 }, '$\\tfrac{10}{100} = 0.1$'],
          ['Una casilla sola es una centésima: 0.01.', { k: 1 }, '$\\tfrac{1}{100} = 0.01$'],
          ['Dos filas y cinco casillas: 25 centésimas, 0.25. Es un cuarto del entero.', { k: 25 }, '$0.25 = \\tfrac{25}{100} = \\tfrac14$'],
          ['0.5 y 0.50 son lo mismo: 50 casillas. Los ceros al final no cambian nada.', { k: 50 }, '$0.5 = 0.50$'],
        ], 'Una décima es una fila de 10; una centésima, una casilla. 0.25 son 25 de 100.'),
        xpHaz('cien', 'Pinta **0.37** del entero.', { meta: 37 }, '$0.37$ son 37 centésimas: tres filas y siete casillas.')],
    ],
    despues: [
      ['Más difícil: volver al precio de antes',
        xpMira('dibujo', 'Si ya se aplicó un porcentaje, para **volver atrás** se **divide** entre el factor.', { dib: factor, v: { b: 80, t: '' }, alto: 150 }, [
          ['Con un descuento del 20 %, un abrigo quedó en 160 mil.', { t: 'ahora: 160 mil' }],
          ['160 no es el 100 %: es el 80 % del precio de antes.', { t: '160 = 80 % de antes' }, '$160 = 0.8 \\cdot \\text{antes}$'],
          ['Antes por 0.8 dio 160. Para deshacerlo se divide 160 entre 0.8.', { t: '160 ÷ 0.8' }, '$160 \\div 0.8 = 200$'],
          ['El precio de antes era 200 mil. Comprobación: 200 por 0.8 da 160.', { t: 'antes: 200 mil' }, '$200 \\cdot 0.8 = 160$'],
          ['Sumarle el 20 % a 160 da 192: no sirve, porque el 20 % era de 200.', { t: '192 no' }],
        ], 'Para volver al precio de antes se divide entre el factor; sumar el mismo porcentaje no sirve.'),
        xpHaz('fichas', 'Tras subir 25 %, un pasaje quedó en 5 000. Pon el factor y el precio de antes.', { slots: fila('factor', 'antes'), fichas: ['1.25', '4 000', '0.75', '3 750', '1.025'], meta: ['1.25', '4 000'], alto: 96, pista: 'Subir 25 % es multiplicar por 1.25. Para volver, divide entre ese factor.' }, '$5\\,000 \\div 1.25 = 4\\,000$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un televisor costaba 1 200 000 pesos y bajó 25 %. ¿Cuál cuenta da el precio nuevo?', { letras: ABCD, paras: [['1 200 000 · 0.25'], ['1 200 000 − 25'], ['1 200 000 · 0.75'], ['1 200 000 · 1.25']] }, [
        ['Bajar 25 % es quedarse con el 75 % del precio.', {}, '$100\\,\\% - 25\\,\\% = 75\\,\\%$'],
        ['La A calcula solo el descuento: 300 000.', { luz: [0], nota: { 0: 'solo el descuento' } }],
        ['La B resta 25 pesos: un porcentaje no se resta como número suelto.', { luz: [1], nota: { 1: 'resta 25' } }],
        ['La D sube el precio en vez de bajarlo.', { luz: [3], nota: { 3: 'sube' } }],
        ['La C multiplica por 0.75: 900 000. Es la correcta.', { luz: [2], nota: { 2: 'correcta' } }, '$1\\,200\\,000 \\cdot 0.75 = 900\\,000$'],
      ], 'Bajar un porcentaje es multiplicar por lo que queda; subirlo, por 1 más el cambio.'),
      xpHaz('hoja', 'Un sueldo de 2 000 000 sube 6 %. Toca el sueldo nuevo.', { modo: 'toca', letras: ABCD, meta: [0], paras: [['2 120 000'], ['2 006 000'], ['120 000'], ['2 600 000']], pista: 'Subir 6 % es multiplicar por 1.06. Ojo: 6 % es 0.06, no 0.6.' }, '$2\\,000\\,000 \\cdot 1.06 = 2\\,120\\,000$.')],
    cierre: 'Correr el punto multiplica o divide por 10; un porcentaje es un decimal y subir o bajar es multiplicar por un factor.',
  });

  // ------------------------------------------------------------------------------------------- 4 · orden de operaciones y despeje
  xpLec('icf-ma-base-4', [
    ['La cuenta por capas',
      xpMira('capas', 'En una cuenta larga **el orden importa**: se resuelve por capas.', { expr: '4 + 2 * ( 7 - 3 ) ^ 2' }, [
        ['Primero lo que está entre paréntesis: 7 − 3 = 4.', {}, '$7 - 3 = 4$'],
        ['Luego la potencia: 4 al cuadrado es 16.', {}, '$4^2 = 16$'],
        ['Después multiplicaciones y divisiones: 2 por 16 es 32.', {}, '$2 \\cdot 16 = 32$'],
        ['Al final sumas y restas: 4 + 32 = 36. Sumar 4 + 2 primero daría otra cosa.', {}, '$4 + 32 = 36$'],
      ], 'Primero paréntesis, luego potencias, después × y ÷, y al final + y −.'),
      xpHaz('capas', 'Toca la operación que va primero; sigue hasta que quede un número.', { expr: '10 - 3 * ( 5 - 2 )' }, 'Capa por capa: $10 - 3 \\cdot 3 = 10 - 9 = 1$.'),
      xpHaz('capas', '× y ÷ van en la misma capa: entre ellas va primero la de la izquierda.', { expr: '24 / 4 * 2 + 1' }, '$24 \\div 4 = 6$, $6 \\cdot 2 = 12$ y $12 + 1 = 13$.')],
    ['La máquina al revés',
      xpMira('dibujo', 'Si se sabe lo que **salió**, se halla lo que **entró** deshaciendo los pasos **al revés**.', { dib: maquina, v: { x: 0, s: 0, t: 'salió 17 mil' }, alto: 130 }, [
        ['El parqueadero cobró 17 mil. ¿Cuántas horas fueron?', {}],
        ['La máquina primero multiplicó por 2 y después sumó 3.', { t: 'primero × 2, después + 3' }],
        ['Al revés, lo último se deshace primero: 17 − 3 = 14.', { t: '17 − 3 = 14' }, '$17 - 3 = 14$'],
        ['Después se deshace la multiplicación: 14 ÷ 2 = 7 horas.', { t: '14 ÷ 2 = 7' }, '$14 \\div 2 = 7$'],
        ['Comprobación: con 7 horas sale 3 + 2 · 7 = 17. Eran 7.', { x: 7, s: 1, t: 'comprobación' }, '$3 + 2 \\cdot 7 = 17$'],
      ], 'Para hallar lo que entró se deshacen los pasos en orden inverso: primero se quita lo sumado y luego se divide.'),
      xpHaz('dibujo', 'El parqueadero cobró **21** mil. Mueve las horas hasta que salga eso.', { dib: maquina, v: { x: 0, s: 1, t: 'debe salir 21' }, metas: { x: 9 }, alto: 170,
        manijas: [{ k: 'x', min: 0, max: 12, paso: 1, et: 'horas' }], lee: v => `$3 + 2 \\cdot ${v.x} = ${3 + 2 * v.x}$`, dice: v => (3 + 2 * v.x > 21 ? 'Sale más de 21.' : 3 + 2 * v.x < 21 ? 'Sale menos de 21.' : 'Sale justo 21.') }, 'Al revés: $21 - 3 = 18$ y $18 \\div 2 = 9$ horas.')],
    ['La balanza',
      xpMira('dibujo', 'Una **ecuación** es una balanza derecha: lo que se haga a un lado se hace al otro.', { dib: balanza, v: { L: '5x + 2', R: '2x + 17', tilt: 0 }, alto: 140 }, [
        ['La balanza está derecha: 5x + 2 pesa lo mismo que 2x + 17. Hay x en los dos platos.', {}, '$5x + 2 = 2x + 17$'],
        ['Se quitan 2x de cada plato: las x quedan de un solo lado y sigue derecha.', { L: '3x + 2', R: '17' }, '$3x + 2 = 17$'],
        ['Se quitan 2 de cada lado para dejar solas las x.', { L: '3x', R: '15' }, '$3x = 15$'],
        ['Se parte cada lado en 3: una x pesa 5.', { L: 'x', R: '5' }, '$x = 5$'],
        ['Si se quita de un solo lado, la balanza se inclina: ya no es una igualdad.', { L: '3x', R: '17', tilt: 1 }],
        ['La regla: lo mismo a los dos lados. Así se despeja.', { L: 'x', R: '5', tilt: 0 }],
      ], 'Lo que se haga a un lado de la ecuación se hace al otro: así sigue siendo cierta.'),
      xpHaz('fichas', 'Resuelve $4x + 3 = x + 18$ con la balanza: pon cada renglón.', { slots: fila('sin la x', 'sin el 3', 'repartir'), fichas: ['3x + 3 = 18', '3x = 15', 'x = 5', '5x + 3 = 18', '3x = 21', 'x = 15'], meta: ['3x + 3 = 18', '3x = 15', 'x = 5'], alto: 96, pista: 'Primero quita una x de cada lado; después el 3 y al final reparte entre 3.' }, '$3x + 3 = 18$, $3x = 15$ y $x = 5$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un gimnasio cobra 20 mil de matrícula y 30 mil por mes. Alguien pagó 170 mil. Pon la ecuación y los meses.', { slots: fila('ecuación', 'meses'), fichas: ['20 + 30m = 170', '30 + 20m = 170', '50m = 170', '5', '6'], meta: ['20 + 30m = 170', '5'], alto: 96, pista: 'La matrícula se paga una vez; lo del mes se multiplica.' }, '$170 - 20 = 150$ y $150 \\div 30 = 5$ meses.')],
  ], 'Capas en orden, la máquina al revés y la balanza: lo mismo a los dos lados.');

  xpAmplia('icf-ma-base-4', {
    conecta: 'icf-ma-base-3',
    desde: [
      ['Desde cero: una letra es un número',
        xpMira('dibujo', 'Una **letra** en una fórmula es un número que todavía no se conoce. **Reemplazar** es ponerle un valor.', { dib: maquina, v: { x: 0, s: 0, t: 'C = 3 + 2h' }, alto: 130 }, [
          ['Con los porcentajes multiplicaste por un factor. Una fórmula también es una cuenta: C = 3 + 2h.', {}],
          ['Un parqueadero cobra 3 mil por entrar y 2 mil por hora. La h son las horas.', { t: 'h = horas' }],
          ['Si son 4 horas, se reemplaza la h por 4.', { x: 4, t: 'C = 3 + 2 · 4' }, '$C = 3 + 2 \\cdot 4$'],
          ['Primero la multiplicación, 2 por 4 son 8; después la suma: 11 mil.', { x: 4, s: 1, t: '3 + 8 = 11' }, '$3 + 8 = 11$'],
          ['La fórmula es como una máquina: entra un número y sale otro.', { x: 6, s: 1, t: 'con 6 horas: 15' }, '$3 + 2 \\cdot 6 = 15$'],
        ], 'Reemplazar es poner el número en lugar de la letra y hacer la cuenta en orden.'),
        xpHaz('fichas', 'Reemplaza en $C = 3 + 2h$: pon lo que se paga con 2 y con 10 horas.', { slots: fila('2 horas', '10 horas'), fichas: ['7', '23', '10', '25', '13'], meta: ['7', '23'], alto: 96, pista: 'Multiplica las horas por 2 y después suma 3.' }, '$3 + 2 \\cdot 2 = 7$ y $3 + 2 \\cdot 10 = 23$ mil.')],
    ],
    despues: [
      ['Más difícil: del español a la ecuación',
        xpMira('fichas', 'Muchos problemas vienen **en palabras**: se traducen a una ecuación antes de deshacer.', { slots: fila('el número', 'el doble', 'más 6'), fichas: ['x', '2x', '2x + 6'], alto: 96 }, [
          ['«El doble de un número, más 6, da 30». El número que falta es x.', { pon: { 0: 'x' } }],
          ['«El doble de un número» se escribe 2x.', { pon: { 1: '2x' } }],
          ['«Más 6» va después: 2x + 6. Y eso da 30.', { pon: { 2: '2x + 6' } }, '$2x + 6 = 30$'],
          ['Ahora se deshace al revés: 30 − 6 = 24 y 24 ÷ 2 = 12.', { marca: [2] }, '$x = 12$'],
          ['«El doble de la suma de un número y 6» sería distinto: 2(x + 6).', {}, '$2(x + 6) \\ne 2x + 6$'],
        ], 'Primero se traduce la frase a una ecuación; después se deshace en orden inverso.'),
        xpHaz('fichas', '«El triple de un número, menos 4, da 26.» Pon la ecuación y el número.', { slots: fila('ecuación', 'número'), fichas: ['3x − 4 = 26', '3(x − 4) = 26', '10', '12', '22'], meta: ['3x − 4 = 26', '10'], alto: 96, pista: 'Primero el triple y después se quitan 4. Para deshacer: suma 4 y reparte entre 3.' }, '$3x - 4 = 26$, $3x = 30$ y $x = 10$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tienda cobra 4 000 pesos de domicilio y 2 500 por cada libra de arroz. Un pedido costó 19 000. ¿Cuántas libras se pidieron?', { letras: ABCD, paras: [['7.6'], ['6'], ['9.2'], ['15']] }, [
        ['La cuenta es 4 000 + 2 500 L = 19 000: el domicilio se paga una sola vez.', {}, '$4\\,000 + 2\\,500L = 19\\,000$'],
        ['La A divide 19 000 entre 2 500 sin quitar el domicilio.', { luz: [0], nota: { 0: 'sin quitar' } }],
        ['La C suma el domicilio en vez de quitarlo.', { luz: [2], nota: { 2: 'suma' } }],
        ['La D quitó el domicilio, pero olvidó repartir entre 2 500.', { luz: [3], nota: { 3: 'sin dividir' } }],
        ['19 000 − 4 000 = 15 000 y 15 000 ÷ 2 500 = 6. La B es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$L = 6$'],
      ], 'Escribe la ecuación con lo fijo y lo que se repite; después quita lo fijo y reparte.'),
      xpHaz('hoja', 'Una academia cobra 50 mil de inscripción y 80 mil por mes. Alguien pagó 370 mil. Toca cuántos meses.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['5'], ['4.6'], ['4'], ['320']], pista: 'Quita primero la inscripción, que se paga una vez; después reparte entre lo de cada mes.' }, '$370 - 50 = 320$ y $320 \\div 80 = 4$ meses.')],
    cierre: 'Una letra es un número que falta; la cuenta va por capas y para despejar se deshace al revés, igual a los dos lados.',
  });
}
