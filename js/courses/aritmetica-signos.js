// Aritmética · mundo «Números con Signo» (spec 2026-12-01-aritmetica-mundos): tres lecciones. Orden y valor absoluto, sumar y
// restar, multiplicar y dividir. Ocho ejercicios con escena por lección, el último en movimiento, y la evaluación del mundo.
// Juegos propios en js/games/ari-escena-signos.js; explicaciones en js/explora-ari-signos.js. Números y contextos propios.
ARI_MUNDOS.push((() => {
  const { leccion, mundo, x, guion } = ARI;

  const l1 = leccion('ari-signos-1', 'Negativos, orden y valor absoluto', guion(
    ['Bajo cero', 'Un número con signo menos está del otro lado del cero: un grado bajo cero, un sótano, una deuda. Sin signo o con +, está del lado de arriba.'],
    ['La recta', 'En la recta numérica los positivos van a la derecha del 0 y los negativos a la izquierda. El que está más a la izquierda es el menor: $-6 < -1$.'],
    ['El opuesto', 'El opuesto de un número está a la misma distancia del 0, al otro lado. El de $4$ es $-4$, y $-(-4) = 4$.'],
    ['Valor absoluto', 'El valor absoluto es la distancia al 0: $|{-4}| = 4$ y $|4| = 4$. Una distancia nunca es negativa.']), [
    x('sg-altura', 'En un muelle, el agua es el **0**. Una gaviota vuela **6 m** por encima, un pez nada **3 m** por debajo y un ancla está **8 m** por debajo. Pon cada uno en su altura.',
      { cero: 'agua', cosas: [{ n: 'gaviota', el: 'La gaviota', v: 6 }, { n: 'pez', el: 'El pez', v: -3 }, { n: 'ancla', el: 'El ancla', v: -8 }] },
      'La gaviota está sobre el agua: $+6$. El pez y el ancla están por debajo: $-3$ y $-8$. El ancla queda más abajo porque está más lejos del 0.',
      'Primero decide de qué lado del agua va cada uno y luego cuenta las marcas desde el 0, una por cada metro.'),
    x('recta-muda', 'En esta recta solo quedaron escritos el 0 y el 5. Cuelga cada número en su lugar.', { min: -10, max: 10, rotulos: [0, 5], fichas: [
      { t: '-8', v: -8 }, { t: '-3', v: -3 }, { t: '6', v: 6 }, { t: '2', v: 2 }] },
      '$-8$ está 8 pasos a la izquierda del 0 y $-3$ solo 3. $2$ está 2 pasos a la derecha del 0 y $6$, un paso a la derecha del 5.',
      'Cuenta las marcas desde el 0: a la derecha van los positivos y a la izquierda los negativos. El 5 también sirve de guía.'),
    x('sg-orden', 'Cuatro neveras de una heladería marcan **−7**, **3**, **−2** y **−9** grados. Ordénalas: la más fría abajo y la más caliente arriba.',
      { nums: [-7, 3, -2, -9], extra: [9] },
      '$-9 < -7 < -2 < 3$. Entre los negativos, el más frío es el que está más lejos del 0, y cualquier positivo es mayor que todos ellos.',
      'Imagina un termómetro: ¿cuál de las temperaturas bajo cero queda más abajo? Ojo con el signo de cada número.'),
    x('sg-espejo', 'Cada signo menos delante de un paréntesis pide **el opuesto**. Lleva el punto hasta el valor de **−(−(−6))**.',
      { expr: '−(−(−6))', a: 6, veces: 3, min: -9, max: 9 },
      'El opuesto de 6 es $-6$; el opuesto de $-6$ es $6$; y el opuesto de $6$ es $-6$. Tres vueltas dejan el número del otro lado: $-(-(-6)) = -6$.',
      'Empieza en el 6 y aplica un opuesto a la vez, de adentro hacia afuera. Cada uno cambia de lado sin cambiar la distancia al 0.'),
    x('sg-gemelos', 'Pon los **dos** números cuyo **valor absoluto** es **7**.', { d: 7, min: -9, max: 9 },
      '$|{-7}| = 7$ y $|7| = 7$: los dos están a 7 pasos del 0, uno a la izquierda y otro a la derecha.',
      'El valor absoluto es la distancia al 0. Cuenta esa cantidad de pasos y recuerda que se puede caminar hacia dos lados.'),
    x('sg-pasos-entre', 'En un edificio, el parqueadero está en el piso **−6** y la terraza en el piso **5**. ¿Cuántos pisos separan uno del otro?',
      { a: -6, b: 5, na: 'parqueadero', nb: 'terraza', min: -9, max: 9 },
      'De $-6$ al 0 hay 6 pisos y del 0 al 5 hay otros 5: en total $6 + 5 = 11$.',
      'Parte el camino en dos tramos: del parqueadero al cero y del cero a la terraza. Después junta los dos.'),
    x('dos-radares', 'Dos radares de un puerto dicen a qué **distancia** está una lancha, pero no de qué lado. Pon la lancha donde los dos tienen razón.',
      { min: -9, max: 9, desde: 1, radares: [{ v: -2, d: 5 }, { v: 6, d: 3 }] },
      'A 5 pasos de $-2$ están $-7$ y $3$; a 3 pasos de $6$ están $3$ y $9$. Solo el $3$ aparece en las dos parejas.',
      'Cada radar permite dos lugares, uno a cada lado. Halla las dos parejas y busca el número que se repite.'),
    x('sg-sonar', 'Manda la señal del sonar al número que se pide. Puedes fallar **una** vez.', { tiros: [
      { q: 'El número $-(-8)$', r: 8, c: '-(-8) = 8' },
      { q: 'El **menor** entre $-3$, $-6$ y $2$', r: -6, c: '-6 < -3 < 2' },
      { q: 'El número **negativo** cuyo valor absoluto es **5**', r: -5, c: '|{-5}| = 5' }] },
      '$-(-8) = 8$; el menor de la lista es $-6$, el que está más a la izquierda; y el negativo a 5 pasos del 0 es $-5$.',
      'Piensa cada pregunta en la recta: un opuesto cambia de lado, el menor está más a la izquierda y el valor absoluto cuenta pasos.'),
  ]);

  const l2 = leccion('ari-signos-2', 'Sumar y restar con signos', guion(
    ['Fichas que se cancelan', 'Una ficha de $+1$ y una de $-1$ juntas valen 0. Por eso $6 + (-2) = 4$: dos parejas se cancelan y sobran cuatro.'],
    ['Caminar en la recta', 'Sumar un positivo es caminar a la derecha y sumar un negativo, a la izquierda: $-6 + 4 = -2$.'],
    ['Restar es sumar el opuesto', 'Quitar una deuda es ganar: $2 - (-4) = 2 + 4 = 6$. Y $5 - 9 = 5 + (-9) = -4$.'],
    ['Cuentas largas', 'Se puede juntar todo lo positivo y todo lo negativo y al final sumar los dos grupos.']), [
    x('sg-neutros', 'Pon en la mesa **11 fichas** en total, unas de **+1** y otras de **−1**, de modo que juntas valgan **−3**.', { r: -3, n: 11 },
      'Con 4 fichas de $+1$ y 7 de $-1$ son 11 fichas; se cancelan 4 parejas y sobran 3 de $-1$: $4 + (-7) = -3$.',
      'Cada pareja de fichas distintas vale 0. Piensa cuántas deben sobrar y de qué clase, y completa las 11 con parejas.'),
    x('termometro-cambio', 'En la cima de un nevado hace **4 °C** al mediodía. Por la tarde la temperatura **baja 9 °C** y al amanecer siguiente **sube 3 °C**. ¿En cuánto queda?',
      { desde: 4, cambios: [-9, 3], min: -10, max: 10 },
      '$4 - 9 = -5$ y después $-5 + 3 = -2$ °C. Bajar es caminar a la izquierda y subir, a la derecha, pasando por el cero.',
      'Haz un solo cambio a la vez, empezando en 4. Al pasar el cero sigue contando del otro lado.'),
    x('sg-salto-falta', 'Una cuenta tiene **5** mil pesos y termina el día en **−3** mil. ¿Qué **número se le sumó**?',
      { de: 5, a: -3, na: 'empieza', nb: 'termina', min: -9, max: 9 },
      'De $5$ a $-3$ hay que bajar 8: cinco pasos hasta el 0 y tres más. Se sumó $-8$, porque $5 + (-8) = -3$.',
      'Mira primero hacia qué lado hay que moverse y después cuenta los pasos. El sentido del movimiento decide el signo.'),
    x('sg-opuesto-suma', 'Cambia cada **resta** por la **suma del opuesto** y escribe el resultado.', {
      filas: [{ izq: '1 − 7', base: '1', m: ['−7', '−6'] }, { izq: '−4 − (−9)', base: '−4', m: ['9', '5'] }],
      fichas: ['−7', '−6', '9', '5', '7', '−9', '8', '−13'] },
      '$1 - 7 = 1 + (-7) = -6$. Y $-4 - (-9) = -4 + 9 = 5$: el primer número no cambia, cambian la resta y el signo del segundo.',
      'En el primer casillero va el opuesto del número que se resta. Luego haz esa suma caminando en la recta.'),
    x('arma-viaje', 'El saldo de un monedero virtual está en **3** mil y debe quedar en **−2** mil. Elige **dos** movimientos que lo logren.', { min: -9, max: 9, desde: 3, meta: -2, cartas: [
      { t: '+ (-9)', d: -9 }, { t: '- (-4)', d: 4 }, { t: '- 3', d: -3 }, { t: '+ 6', d: 6 }, { t: '- (-1)', d: 1 }, { t: '+ (-4)', d: -4 }] },
      'De $3$ a $-2$ hay que bajar 5 en total: $3 + (-9) - (-4) = 3 - 9 + 4 = -2$. Restar $-4$ es sumar 4.',
      'Calcula cuánto debe cambiar el saldo en total. Después convierte cada carta en subir o bajar y busca la pareja.'),
    x('sg-magico', 'Es un cuadro mágico: cada fila, columna y diagonal suma **−3**. Completa las cuatro casillas.', {
      celdas: ['−4', '1', '0', '3', '−1', '−5', '−2', '−3', '2'], huecos: [0, 4, 5, 7], extra: ['4', '1', '5'], suma: '−3' },
      'Fila de arriba: $-4 + 1 + 0 = -3$. Columna derecha: $0 + (-5) + 2 = -3$. Fila del medio: $3 + (-1) + (-5) = -3$. Columna central: $1 + (-1) + (-3) = -3$.',
      'Empieza por una línea a la que solo le falte un número. Suma los dos que ya están y piensa cuánto falta para la meta.'),
    x('sg-piramide', 'En la pirámide, cada ladrillo es la **suma de los dos de abajo**. Completa los tres que faltan.', {
      filas: [['−13'], ['−2', '−11'], ['6', '−8', '−3']], huecos: [[2, 1], [1, 1], [0, 0]], extra: ['8', '−5', '9', '−9'],
      mira: ['Piensa qué número sumado con 6 da −2: hay que bajar.', 'Suma los dos de abajo: el que acabas de hallar y −3.', 'La punta suma los dos ladrillos del medio, y los dos son negativos.'] },
      'Abajo: $6 + (-8) = -2$. Luego $-8 + (-3) = -11$. Y arriba $-2 + (-11) = -13$.',
      'Empieza abajo: busca qué número, sumado con su vecino, da el ladrillo que está encima de los dos.'),
    x('sg-ascensor', 'Manda el ascensor al piso que da cada cuenta. Puedes fallar **una** vez.', { tiros: [
      { q: '$-6 + 10$', r: 4, c: '-6 + 10 = 4' },
      { q: '$4 - 11$', r: -7, c: '4 - 11 = -7' },
      { q: '$-2 - (-8) - 11$', r: -5, c: '-2 - (-8) - 11 = -5' }] },
      '$-6 + 10 = 4$; $4 - 11 = -7$; y $-2 - (-8) - 11 = -2 + 8 - 11 = -5$.',
      'Cambia primero las restas por sumas del opuesto y camina un movimiento a la vez desde el primer número.'),
  ]);

  const l3 = leccion('ari-signos-3', 'Multiplicar y dividir con signos', guion(
    ['Repetir deudas', 'Tres deudas de 4 son una deuda de 12: $3 \\cdot (-4) = -12$. Positivo por negativo da negativo.'],
    ['Menos por menos', 'En la columna $2 \\cdot (-5), 1 \\cdot (-5), 0 \\cdot (-5)$ el resultado sube 5 en cada renglón; el siguiente, $(-1)(-5)$, tiene que ser $5$.'],
    ['Dividir', 'Dividir es buscar el factor que falta: $20 \\div (-4) = -5$ porque $(-4)(-5) = 20$. Signos iguales, positivo; distintos, negativo.'],
    ['El orden', 'Primero paréntesis, luego potencias, después multiplicaciones y divisiones y al final sumas y restas.']), [
    x('sg-patron', 'La columna va quitando una repetición en cada renglón. Sigue el patrón y completa los tres resultados.', {
      n: -6, veces: [2, 1, 0, -1, -2], dadas: 2, fichas: ['0', '6', '12', '−6', '−12', '−18'] },
      'De $-12$ a $-6$ el resultado sube 6. Siguiendo igual: $0 \\cdot (-6) = 0$, $(-1)(-6) = 6$ y $(-2)(-6) = 12$.',
      'Compara los dos renglones que ya están: cuánto cambia el resultado y hacia dónde. Repite ese mismo paso.'),
    x('sg-pelicula', 'Una ciclista rueda hacia la **izquierda** a **3 metros** por segundo y ahora pasa por el metro 0. ¿En qué metro estaba **hace 4 segundos**?',
      { vel: -3, t: -4, min: -15, max: 15 },
      'La velocidad es $-3$ y «hace 4 segundos» es el tiempo $-4$: $(-3)(-4) = 12$. Si hoy va hacia la izquierda, antes estaba a la derecha.',
      'Rebobina la escena: si avanza hacia la izquierda, piensa de qué lado venía y cuántos metros recorre en cada segundo.'),
    x('taller-saltos', 'Ajusta el salto y las veces para caer en **15**, con la cadena **dando la vuelta** en el 0 (las veces son negativas).', { min: -16, max: 16, cada: 5, tope: 6, meta: 15 },
      'Para caer en el lado positivo con veces negativas, el salto también debe ser negativo: $(-5)(-3) = 15$ o $(-3)(-5) = 15$.',
      'Las veces negativas voltean la cadena hacia el otro lado del 0. Piensa de qué lado deben ir los saltos antes de voltearse.'),
    x('signos-condiciones', 'Cambia los signos de 2, 3, 5 y 7 para que el **producto** sea positivo y la **suma** negativa, dejando **al menos uno** positivo.', { factores: [2, 3, 5, 7] },
      'El producto pide una cantidad par de signos menos; la suma pide que los negativos pesen más. Con $-5$ y $-7$: el producto es $210$ y la suma, $2 + 3 - 5 - 7 = -7$.',
      'Decide primero cuántos signos menos deja positivo al producto. Después elige a cuáles números ponérselos para que la suma baje de 0.'),
    x('sg-reparte', 'Calcula **28 ÷ (−4)**: busca cuántas veces hay que repetir el salto **−4** para caer en 28.', { d: -4, n: 28, L: 40 },
      '$(-4)(-7) = 28$, así que $28 \\div (-4) = -7$. Para caer en el lado positivo con saltos negativos, las veces tienen que ser negativas.',
      'Dividir es buscar el factor que falta. Halla primero el tamaño y después decide el signo mirando de qué lado está el aro.'),
    x('sg-potencias', 'Pon el valor de cada potencia. Mira bien si el signo menos está **dentro** o **fuera** del paréntesis.', {
      filas: [
        { e: '(−3)²', m: '9', abre: '(−3)(−3)', mira: 'En la primera el menos está dentro: se repite dos veces y los signos se compensan.' },
        { e: '−3²', m: '−9', abre: '−(3·3)', mira: 'En la segunda el cuadrado solo toca al 3: el menos queda afuera.' },
        { e: '(−2)³', m: '−8', abre: '(−2)(−2)(−2)', mira: 'En la tercera son tres factores negativos: cuenta si es par o impar.' },
        { e: '−(−5)²', m: '−25', abre: '−(−5)(−5)', mira: 'En la cuarta calcula primero el cuadrado y después aplica el menos de afuera.' }],
      extra: ['8', '25', '6', '−6'] },
      '$(-3)^2 = 9$; $-3^2 = -9$; $(-2)^3 = -8$; y $-(-5)^2 = -(25) = -25$.',
      'Escribe en tu mente los factores que se repiten. Solo se repite lo que está pegado al exponente; después cuenta los menos.'),
    x('sg-orden-pasos', 'Resuelve **7 − 5 · (4 − 6)²** por capas: pon el resultado de cada paso.', {
      va: ['7 − 5 · (4 − 6)²', '7 − 5 · (−2)²', '7 − 5 · 4', '7 − 20', '−13'], et: ['el paréntesis', 'la potencia', 'la multiplicación', 'la resta'],
      metas: ['−2', '4', '20', '−13'], fichas: ['−2', '4', '20', '−13', '2', '−4', '−20', '13'],
      mira: ['Dentro del paréntesis: a 4 se le quitan 6, así que queda bajo cero.', 'El cuadrado repite el número del paréntesis, con su signo incluido.', 'Multiplica el 5 por el resultado de la potencia.', 'A 7 se le quita ese producto: queda en el lado negativo.'],
      ok: 'Paréntesis, potencia, producto y resta: ese es el orden.' },
      '$4 - 6 = -2$; $(-2)^2 = 4$; $5 \\cdot 4 = 20$; y $7 - 20 = -13$.',
      'Sigue el orden: paréntesis, potencias, multiplicaciones y al final restas. Cada renglón usa el resultado del anterior.'),
    x('sg-voltea', 'Lanza la ficha al resultado de cada cuenta. Puedes fallar **una** vez.', { tiros: [
      { q: '$(-7) \\cdot (-2)$', r: 14, c: '(-7)(-2) = 14', e: { '-9': 'Eso es sumar los dos números: aquí se multiplican.' } },
      { q: '$(-36) \\div 4$', r: -9, c: '(-36) \\div 4 = -9' },
      { q: '$5 + (-3) \\cdot 4$', r: -7, c: '5 + (-3) \\cdot 4 = -7', e: { 8: 'Primero va la multiplicación y la suma queda de última.' } }] },
      '$(-7)(-2) = 14$; $(-36) \\div 4 = -9$; y $5 + (-3) \\cdot 4 = 5 - 12 = -7$.',
      'Cuenta los signos menos de cada producto o división. Si hay sumas y productos juntos, mira cuál va primero.'),
  ]);

  return mundo('ari-signos', [l1, l2, l3], [
    ['ari-signos-1', 'Cada «opuesto de» cambia de lado sin cambiar la distancia al 0.', x('sg-espejo', 'Lleva el punto hasta el valor de **−(−(−(−5)))**.',
      { expr: '−(−(−(−5)))', a: 5, veces: 4, min: -9, max: 9 },
      'Son cuatro opuestos seguidos: $5 \\to -5 \\to 5 \\to -5 \\to 5$. Con una cantidad par de vueltas se vuelve al número del comienzo.',
      'Cuenta los signos menos y aplica un opuesto a la vez.')],
    ['ari-signos-1', 'Entre dos negativos es menor el que está más lejos del 0.', x('sg-orden', 'Cuatro cuartos fríos marcan **−5**, **1**, **−1** y **−8** grados. Ordénalos: el más frío abajo.',
      { nums: [-5, 1, -1, -8], extra: [8] },
      '$-8 < -5 < -1 < 1$: de abajo hacia arriba la temperatura sube.', 'Imagina los números en la recta y lee de izquierda a derecha.')],
    ['ari-signos-2', 'Cada pareja de +1 y −1 vale 0; lo que sobra es el resultado.', x('sg-neutros', 'Pon **12 fichas** en total, de **+1** y de **−1**, que juntas valgan **−2**.', { r: -2, n: 12 },
      'Con 5 fichas de $+1$ y 7 de $-1$: se cancelan 5 parejas y sobran 2 de $-1$, porque $5 + (-7) = -2$.', 'Piensa cuántas fichas deben sobrar y completa las demás en parejas.')],
    ['ari-signos-2', 'El número que se suma es el camino de la salida a la meta, con su sentido.', x('sg-salto-falta', 'Un buzo está en **−6** metros y sube hasta **5** metros sobre un trampolín. ¿Qué número se sumó a su altura?',
      { de: -6, a: 5, na: 'sale', nb: 'llega', min: -9, max: 9 },
      'De $-6$ al 0 hay 6 y del 0 al 5 hay 5: se sumó $11$, porque $-6 + 11 = 5$.', 'Decide hacia qué lado se mueve y cuenta los pasos pasando por el cero.')],
    ['ari-signos-3', 'Dividir es buscar el factor que falta y decidir su signo.', x('sg-reparte', 'Calcula **−48 ÷ 6**: cuántas veces hay que repetir el salto **6** para caer en −48.', { d: 6, n: -48, L: 60 },
      '$6 \\cdot (-8) = -48$, así que $-48 \\div 6 = -8$.', 'Halla el tamaño del cociente y mira de qué lado del cero está el aro.')],
    ['ari-signos-3', 'El menos solo se repite si está dentro del paréntesis.', x('sg-potencias', 'Pon el valor de cada potencia.', {
      filas: [
        { e: '(−9)²', m: '81', abre: '(−9)(−9)', mira: 'En la primera el menos se repite dos veces.' },
        { e: '−2⁴', m: '−16', abre: '−(2·2·2·2)', mira: 'En la segunda la potencia solo toca al 2.' },
        { e: '(−1)⁵', m: '−1', abre: 'cinco veces −1', mira: 'En la tercera hay cinco signos menos: una cantidad impar.' },
        { e: '−(−3)³', m: '27', abre: '−(−27)', mira: 'En la cuarta primero va el cubo y después el menos de afuera.' }],
      extra: ['−81', '8', '1', '−8'] },
      '$(-9)^2 = 81$; $-2^4 = -16$; $(-1)^5 = -1$; y $-(-3)^3 = -(-27) = 27$.', 'Mira qué queda pegado al exponente y cuenta los signos menos.')],
  ]);
})());

// Calentamiento del gimnasio (spec 2026-12-28-gimnasio-aritmetica): dos ejercicios amables por lección.
ARI.calienta('ari-signos-1', [
  ARI.x('sg-altura', 'El suelo es el **0**. Un nido está **4 m** por encima, una raíz **2 m** por debajo y un topo **5 m** por debajo. Pon cada uno en su altura.',
    { cero: 'suelo', cosas: [{ n: 'nido', el: 'El nido', v: 4 }, { n: 'raíz', el: 'La raíz', v: -2 }, { n: 'topo', el: 'El topo', v: -5 }] },
    'El nido está sobre el suelo: $4$. La raíz y el topo están bajo el suelo: $-2$ y $-5$.', 'Lo que está bajo el suelo va del lado de los negativos. Cuenta las marcas desde el 0.'),
  ARI.x('sg-gemelos', 'Pon los **dos** números que están a **3** pasos del 0.', { d: 3, min: -6, max: 6 },
    'A 3 pasos del 0 están $-3$, a la izquierda, y $3$, a la derecha. Los dos tienen valor absoluto 3.', 'Desde el 0 se puede caminar hacia dos lados: cuenta los mismos pasos en cada uno.'),
]);
ARI.calienta('ari-signos-2', [
  ARI.x('termometro-cambio', 'Hace **2 °C** y la temperatura **baja 5 °C**. ¿En cuánto queda?', { desde: 2, cambios: [-5], min: -6, max: 6 },
    'Dos grados la llevan al 0 y los otros tres, bajo cero: $2 - 5 = -3$ °C.', 'Baja primero hasta el 0 y mira cuántos grados faltan por bajar.'),
  ARI.x('sg-neutros', 'Pon **4 fichas** en total, unas de **+1** y otras de **−1**, que juntas valgan **−2**.', { r: -2, n: 4 },
    'Con una ficha de $+1$ y tres de $-1$ se cancela una pareja y sobran dos negativas: $1 + (-3) = -2$.', 'Pon primero las negativas que deben sobrar. Las otras fichas forman parejas que se cancelan.'),
]);
ARI.calienta('ari-signos-3', [
  ARI.x('sg-pelicula', 'Un caracol de juguete rueda hacia la **izquierda** a **2 metros** por segundo y ahora pasa por el metro 0. ¿En qué metro estaba **hace 3 segundos**?', { vel: -2, t: -3, min: -9, max: 9 },
    'Si va hacia la izquierda, antes estaba a la derecha: $(-2) \\cdot (-3) = 6$, en el metro 6.', 'Imagina la película al revés: ¿por qué lado venía? Después cuenta los metros de cada segundo.'),
  ARI.x('sg-reparte', 'Calcula **−6 ÷ 2**: cuántas veces hay que repetir el salto **2** para caer en −6.', { d: 2, n: -6, L: 12 },
    '$2 \\cdot (-3) = -6$, así que $-6 \\div 2 = -3$. Los signos son distintos y el cociente es negativo.', 'Halla primero el tamaño, sin signos. Luego mira de qué lado del cero está la meta.'),
]);
