// Gimnasio de Aritmética · mundo «Números con Signo» (spec 2026-12-01-aritmetica-mundos): dos retos de Fuerza y dos de Élite.
// Aquí van también el tercer y el cuarto reto de «La Recta Real», que tenía dos (js/gimnasio-mate.js).
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-a-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  reto('signos-1', ['ari-signos-1', 'ari-signos-2'], 2, 'La libreta del fiado', 'Primero el cambio total', 'Un cliente de la tienda amaneció debiendo 4 mil y anocheció debiendo solo 1 mil. Después quiere dejar plata a favor.', [
    ['Dos anotaciones', 'Antes de mirar las cartas, averigua cuánto cambió el saldo en el día.', 'arma-viaje',
      'El saldo pasó de **−4** mil a **−1** mil. ¿Cuáles **dos** anotaciones de la libreta lo explican?', { min: -10, max: 9, desde: -4, meta: -1, cartas: [
        { t: '+ 7', d: 7 }, { t: '+ (-4)', d: -4 }, { t: '- (-5)', d: 5 }, { t: '- 6', d: -6 }, { t: '+ 1', d: 1 }, { t: '+ (-3)', d: -3 }] },
      'El saldo subió 3: $-4 + 7 + (-4) = -1$.',
      ['Halla cuánto hay que subir o bajar para ir de la mañana a la noche.', 'Busca una anotación que suba bastante y otra que baje, de modo que juntas den ese cambio.'], 'cambio = +7 + (−4) = 3'],
    ['A favor', 'Cuenta desde la deuda hasta lo que quiere tener, pasando por el cero.', 'sg-salto-falta',
      'El cliente está en **−1** mil y quiere terminar con **6** mil a favor. ¿Qué número hay que sumar a su saldo?', { de: -1, a: 6, na: 'está', nb: 'quiere', min: -9, max: 9 },
      '$-1 + 7 = 6$: un paso para llegar al cero y seis más.',
      ['Primero llega al cero y después sigue hasta lo que quiere tener.', 'Junta lo que falta para quedar en cero con lo que quiere a favor.'], 'se suma 6 − (−1) = 7']],
    'El saldo subió 3 mil en el día y faltan 7 mil para la meta.', 'El cambio de un saldo es el final menos el inicial, con su signo.');

  reto('signos-2', ['ari-signos-1', 'ari-signos-2'], 2, 'Desde el muelle', 'Ubica antes de medir', 'Desde un muelle se ve una cometa 5 m sobre el agua, un buzo 4 m por debajo y un coral 3 m más abajo que el buzo.', [
    ['Cada uno en su altura', 'El coral no trae su altura directa: sácala a partir del buzo.', 'sg-altura',
      'Pon la **cometa** (5 m arriba), el **buzo** (4 m abajo) y el **coral** (3 m más abajo que el buzo).',
      { cero: 'agua', cosas: [{ n: 'cometa', el: 'La cometa', v: 5 }, { n: 'buzo', el: 'El buzo', v: -4 }, { n: 'coral', el: 'El coral', v: -7 }] },
      'La cometa en $5$, el buzo en $-4$ y el coral en $-4 - 3 = -7$.',
      ['Ubica primero el buzo y desde él baja los metros que dice el coral.', 'Más abajo significa restar: parte de la altura del buzo, no del agua.'], 'coral: −4 − 3 = −7'],
    ['De punta a punta', 'Parte el camino en lo que está sobre el agua y lo que está debajo.', 'sg-pasos-entre',
      '¿Cuántos metros de altura separan la **cometa** del **coral**?', { a: 5, b: -7, na: 'cometa', nb: 'coral', min: -9, max: 9 },
      'De la cometa al agua hay 5 y del agua al coral, 7: $5 - (-7) = 12$.',
      ['Cuenta de la cometa al agua y luego del agua al coral.', 'Como están en lados distintos del cero, los dos tramos se juntan.'], 'distancia = 5 − (−7) = 12']],
    'El coral está en −7 m y lo separan 12 m de la cometa.', 'Estar más abajo es restar; la distancia entre lados distintos junta los dos tramos.');

  reto('signos-3', ['ari-signos-2', 'ari-signos-3'], 3, 'El robot de la bodega', 'Antes y después', 'Un robot rueda hacia la izquierda 3 metros cada segundo, sin frenar, y en este momento cruza la puerta, que es el metro 0.', [
    ['Rebobinar', 'Antes de llegar a la puerta venía del otro lado.', 'sg-pelicula',
      '¿En qué metro estaba el robot **hace 5 segundos**?', { vel: -3, t: -5, min: -15, max: 15 },
      'Velocidad $-3$ y tiempo $-5$: $(-3)(-5) = 15$, a la derecha de la puerta.',
      ['Multiplica la velocidad con su signo por el tiempo, negativo porque ya pasó.', 'Dos signos menos dan una posición a la derecha de la puerta.'], 'posición = (−3)(−5) = 15'],
    ['Cuánto falta', 'Ahora falta el tiempo: busca el factor que completa el producto.', 'sg-reparte',
      'Si sigue igual, ¿cuántos segundos después de cruzar la puerta estará en el metro **−24**? Calcula **−24 ÷ (−3)**.', { d: -3, n: -24, L: 30 },
      '$(-3) \\cdot 8 = -24$: llega 8 segundos después de cruzar la puerta.',
      ['Pregunta qué número, multiplicado por la velocidad, da la posición.', 'Si la posición y la velocidad tienen el mismo signo, el tiempo es positivo: es futuro.'], 't = (−24) ÷ (−3) = 8']],
    'Hace 5 segundos estaba en el metro 15 y llega al −24 a los 8 segundos.', 'Multiplicar dice dónde está; dividir, cuánto tiempo pasa. El signo del tiempo separa antes y después.');

  reto('signos-4', ['ari-signos-2', 'ari-signos-3'], 3, 'El concurso', 'Cada parte por separado', 'En un concurso cada acierto suma 5 puntos, cada error resta 3 y cada pregunta en blanco resta 1.', [
    ['El puntaje', 'Calcula lo que aporta cada tipo de respuesta y al final júntalo.', 'sg-orden-pasos',
      'Una jugadora tiene **4** aciertos, **6** errores y **2** en blanco. Pon lo que aporta cada grupo y el total.', {
        va: ['4·5 + 6·(−3) + 2·(−1)', '20 + 6·(−3) + 2·(−1)', '20 − 18 + 2·(−1)', '20 − 18 − 2', '0'], et: ['aciertos', 'errores', 'en blanco', 'total'],
        metas: ['20', '−18', '−2', '0'], fichas: ['20', '−18', '−2', '0', '18', '2', '−20', '4'],
        mira: ['Cada acierto suma cinco puntos y hay cuatro.', 'Cada error resta: es un número positivo de veces por uno negativo.', 'Cada pregunta en blanco quita un punto.', 'Junta lo que suma con todo lo que resta.'],
        ok: 'Lo ganado y lo perdido se cancelan.' },
      '$4 \\cdot 5 = 20$, $6 \\cdot (-3) = -18$ y $2 \\cdot (-1) = -2$: el total es $20 - 18 - 2 = 0$.',
      ['Multiplica cada cantidad de respuestas por los puntos que vale, con su signo.', 'Los productos van primero; la suma de los tres grupos es lo último.'], 'total = 20 − 18 − 2 = 0'],
    ['Solo errores', 'Cada error aporta lo mismo: pregunta cuántas veces se repitió.', 'sg-reparte',
      'Un jugador solo tiene errores y quedó en **−27** puntos. ¿Cuántos fueron? Calcula **−27 ÷ (−3)**.', { d: -3, n: -27, L: 30 },
      '$(-3) \\cdot 9 = -27$: fueron 9 errores.',
      ['Pregunta qué número de veces, por lo que resta un error, da ese puntaje.', 'Divide el puntaje entre lo que vale cada error y revisa el signo.'], 'errores = (−27) ÷ (−3) = 9'],
    ['Remontar', 'Primero halla los puntos que faltan; después piensa en aciertos.', 'sg-salto-falta',
      'Otra jugadora va en **−3** puntos y quiere llegar a **7**. ¿Cuántos puntos tiene que sumar?', { de: -3, a: 7, na: 'va en', nb: 'quiere', min: -9, max: 9 },
      '$7 - (-3) = 10$ puntos, que se consiguen con dos aciertos.',
      ['Cuenta los puntos desde donde va hasta la meta, pasando por el cero.', 'Junta lo que le falta para quedar en cero con lo que quiere tener.'], 'puntos = 7 − (−3) = 10']],
    'La primera queda en 0, el segundo falló 9 y la tercera necesita 10 puntos, o sea 2 aciertos.', 'Con signos, cada grupo se multiplica aparte y después se junta.');

  // ----------------------------------------------------------------------------------------------- La Recta Real
  reto('recta-3', ['alg-11b', 'alg-11c'], 2, 'Los cortes del carpintero', 'Una sola forma para comparar', 'Un carpintero marca cortes en una tabla de un metro: unos los anota en fracciones y otros en decimales.', [
    ['Las marcas', 'Pasa todas las medidas a la misma forma antes de colgarlas.', 'cuelga-decimales',
      'La recta va de **0** a **1** metro y cada marca vale **0.05**. Cuelga cada corte donde va.', { min: 0, max: 20, den: 20, rotulos: [0, 10, 20], pie: 'De una marca a la siguiente hay 0.05.', fichas: [
        { t: '\\tfrac14', v: 5 }, { t: '0.7', v: 14 }, { t: '\\tfrac{9}{10}', v: 18 }, { t: '0.15', v: 3 }] },
      '$\\tfrac14 = 0.25$ y $\\tfrac{9}{10} = 0.9$: en orden quedan 0.15, 0.25, 0.7 y 0.9.',
      ['Convierte cada fracción en decimal dividiendo el de arriba entre el de abajo.', 'Cuenta cuántas marcas de cinco centésimas caben en cada medida.'], 'orden: 0.15, 0.25, 0.7 y 0.9'],
    ['En medio', 'Entre dos fracciones siempre hay otra: usa pedazos más pequeños.', 'entre-fracciones',
      'Falta un corte **entre** $\\tfrac35$ y $\\tfrac34$ de metro. Arma una fracción que quede en medio.', { lo: [3, 5], hi: [3, 4], max: 12 },
      '$\\tfrac35 = 0.6$ y $\\tfrac34 = 0.75$; sirve $\\tfrac23 \\approx 0.67$.',
      ['Escribe los dos límites como decimales para ver el espacio que dejan.', 'Prueba distintas cantidades de partes hasta que una fracción caiga dentro de ese espacio.'], 'sirve 2/3']],
    'Los cortes quedan en 0.15, 0.25, 0.7 y 0.9 de metro, y en medio de los límites cabe, por ejemplo, 2/3.', 'Para comparar números, escríbelos de la misma forma.');

  reto('recta-4', ['alg-12b', 'alg-12c', 'alg-12d'], 3, 'Distancias, signos y paréntesis', 'Una condición a la vez', 'Hay que ubicar un punto con dos distancias, repartir signos y ordenar una cuenta.', [
    ['Dos distancias', 'Cada igualdad permite dos lugares: halla el que se repite.', 'dos-radares',
      'Una lancha en la posición x cumple $|x + 3| = 6$ y $|x - 5| = 2$. Ponla en la recta.', { min: -9, max: 9, desde: 0, radares: [{ v: -3, d: 6 }, { v: 5, d: 2 }] },
      'La primera permite $-9$ o $3$ y la segunda, $3$ o $7$: la común es $x = 3$.',
      ['Lee cada igualdad como una distancia a un centro y busca sus dos lugares.', 'El punto buscado es el que aparece en las dos listas.'], 'posición: x = 3'],
    ['El reparto de signos', 'Decide primero cuántos signos menos necesita el producto.', 'signos-condiciones',
      'Cambia los signos de 1, 3, 4 y 6 para que el **producto** sea positivo y la **suma** negativa, con **al menos uno** positivo.', { factores: [1, 3, 4, 6] },
      'Con $-4$ y $-6$ el producto es $72$ y la suma, $1 + 3 - 4 - 6 = -6$.',
      ['El producto solo mira si la cantidad de signos menos es par o impar.', 'Para que la suma baje de cero, los negativos deben pesar más que los positivos.'], 'ejemplo: 1 + 3 − 4 − 6 = −6'],
    ['La cuenta', 'Prueba qué operación tendría que ir primero para que el resultado crezca.', 'parentesis-justo',
      'Pon el paréntesis para que la cuenta dé **17**.', { expr: '7 - 2 * 3 - 8', meta: 17 },
      '$7 - 2 \\cdot (3 - 8) = 7 - 2 \\cdot (-5) = 17$.',
      ['Para que salga algo mayor que el primer número, algún trozo tiene que volverse negativo.', 'Restar un producto negativo hace subir el resultado.'], 'valor: 7 − 2 · (−5) = 17']],
    'La lancha está en 3, dos menos bien puestos cumplen y el paréntesis encierra la última resta.', 'Distancias, signos y orden: cada regla se aplica en su turno.');
}
