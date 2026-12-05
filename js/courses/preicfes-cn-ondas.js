// Preicfes · Ciencias Naturales · mundo 10 «Ondas, Luz y Sonido» (spec 2026-11-25-preicfes-estructura). Textos y datos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, sol, err, opc, guion } = ICF;

  const CUERDA = {
    id: 'icf-cuerda', title: 'Lo que viaja y lo que se queda',
    ficha: { autor: 'Club de ciencias', fuente: 'Cuaderno de laboratorio', fecha: 'Marzo de 2026' },
    paras: [
      'Una onda es una perturbación que viaja. Lleva energía de un lugar a otro, pero no lleva la materia: un corcho en un estanque sube y baja mientras la onda pasa, y se queda casi en el mismo sitio. Las que necesitan un medio, como el sonido o las olas, se llaman mecánicas; la luz no lo necesita: es electromagnética y cruza el vacío.',
      'Si el medio vibra de lado a lado mientras la onda avanza, como una cuerda sacudida, es transversal. Si vibra en la misma dirección en que avanza, como un resorte que se aprieta y se suelta, es longitudinal. El sonido en el aire es de esta última clase: zonas apretadas y zonas sueltas que viajan.',
      'Para describirla se mide la amplitud, que es cuánto se aparta del centro; la longitud de onda, que es la distancia entre dos crestas seguidas, y la frecuencia, que es cuántas vibraciones ocurren en un segundo y se mide en hertz. El periodo es lo que tarda una vibración: si hay cinco por segundo, cada una tarda un quinto de segundo.',
      'La rapidez es la longitud de onda multiplicada por la frecuencia. La pone el medio, no quien produce la onda: en el aire, a unos 20 °C, el sonido viaja a cerca de 340 metros por segundo, sea grave o agudo. Por eso, si la frecuencia se duplica, la longitud de onda se reduce a la mitad. En el agua, el sonido va más de cuatro veces más rápido que en el aire.',
      'En el sonido, la frecuencia es el tono: más frecuencia, más agudo. La amplitud es la intensidad: más amplitud, más fuerte. Los humanos oímos, más o menos, de 20 a 20 000 hertz; los perros llegan más arriba. Lo que pasa de nuestro límite se llama ultrasonido.',
      'En la luz visible, la frecuencia es el color: el rojo tiene la menor y el violeta, la mayor. En el vacío todos los colores van igual de rápido, a unos 300 000 kilómetros por segundo. Por eso se ve el rayo antes de oír el trueno: contar los segundos y multiplicarlos por 340 da, más o menos, la distancia en metros.',
    ],
  };
  const l1 = leccion('icf-cn-ondas-1', 'Frecuencia y longitud', guion(
    ['Qué viaja', 'La energía; la materia vibra y se queda.'],
    ['Transversal y longitudinal', 'Vibra de lado o en la misma dirección.'],
    ['Medidas', 'Amplitud, longitud de onda, frecuencia y periodo.'],
    ['Rapidez', 'Longitud por frecuencia; la pone el medio.']), [
    x('ondas-mide-cuerda', 'Esta es la foto de una cuerda que vibra; cada cuadro mide **1 m** de lado. La regla de arriba sale de un **valle**: estírala hasta que abarque justo **una longitud de onda**. La regla vertical sale de una **cresta**: bájala hasta que marque la **amplitud**.', { lam: 4, amp: 2, v0: 1 },
      'La forma se repite de un valle al siguiente: 4 m de longitud de onda. La amplitud va del centro a la cresta: 2 m; de cresta a valle hay el doble.', 'La longitud de onda termina donde la forma vuelve a empezar igual, y la amplitud se mide desde la línea del centro, no desde el valle.'),
    x('ondas-destello-corcho', 'El registro muestra cómo subió y bajó un corcho en el agua durante **4 s**. Ajusta la lámpara para que destelle **una vez por cada vibración**, siempre con el corcho arriba. El primer destello sale en el segundo 0.', { n: 8, t: 4, max: 2, paso: 0.1 },
      'En 4 s hay 8 vibraciones: $8 \\div 4 = 2$ cada segundo (2 Hz). Cada una tarda $4 \\div 8 = 0.5$ s: ese es el periodo, y cada cuánto debe destellar.', 'Cuenta en el registro las vibraciones completas. Lo que buscas no es cuántas hay por segundo, sino cuánto tarda una sola.'),
    x('ondas-cresta-orilla', 'Mira en la regla cuánto hay de una cresta a la siguiente. La boya sube **1 vez cada 2 s**, es decir, **0.5 veces por segundo**. Programa la alarma para que suene justo cuando la cresta que hoy está en la boya llegue a la **orilla**.', { lam: 4, f: 0.5, d: 24, max: 20, paso: 0.5 },
      'Cada onda mide 4 m y pasan 0.5 por segundo: $v = 4 \\cdot 0.5 = 2$ m/s. Los 24 m hasta la orilla los recorre en $24 \\div 2 = 12$ s. La boya no viaja: solo sube y baja.', 'Halla primero la rapidez con lo que mide una onda y las que pasan cada segundo; después mira cuánto se demora en recorrer toda la distancia.'),
    x('ondas-pito-pantalla', 'La pantalla dibuja el sonido de un pito (línea gris); hacia la derecha corre el **tiempo**. Arma el de otro pito que suene **más agudo**, con el **doble de frecuencia**, y **más suave**, con la **mitad de la amplitud**. Arrastra la cresta marcada.', { T0: 4, A0: 2, kf: 2, ka: 0.5 },
      'Doble frecuencia: caben dos vibraciones donde antes cabía una, así que cada una ocupa 2 divisiones en vez de 4. Mitad de amplitud: las crestas llegan a 1 cuadro en vez de 2.', 'El tono depende de cuántas vibraciones caben en el mismo tiempo; el volumen, de qué tan altas son las crestas. Son dos cambios separados.'),
    x('ondas-dos-cuerdas', 'Una onda pasa de una cuerda **gruesa**, donde viaja a **2 m/s**, a una **delgada**, donde viaja a **6 m/s**. En la gruesa se ve cuánto mide cada onda. Estira la regla hasta lo que mide **una onda en la delgada**.', { v1: 2, v2: 6, lam1: 2 },
      'En la gruesa cada onda mide 2 m: $f = 2 \\div 2 = 1$ por segundo. La frecuencia no cambia al pasar el nudo, así que en la delgada $\\lambda = 6 \\div 1 = 6$ m.', 'Al cambiar de medio hay algo que se queda igual y algo que cambia. Halla en la cuerda gruesa lo que se conserva y úsalo en la delgada.'),
    x('ondas-trueno-nube', 'Desde la finca ves un relámpago y cuentas **5 s** hasta que suena el trueno. El sonido viaja por el aire a **340 m/s**. Lleva la nube hasta donde cayó el rayo.', { t: 5, v: 340, max: 3000, paso: 100 },
      'La luz llega casi al instante; el trueno recorre 340 m cada segundo: $340 \\cdot 5 = 1\\,700$ m, es decir, 1.7 km. Aquí el sonido solo hace el viaje de ida.', 'La luz no gasta tiempo que se note: todo lo que esperaste lo gastó el sonido en venir desde el rayo, en un solo viaje.'),
    x('ondas-paleta-boyas', 'Mueve la palanca hasta las ondas por segundo que dejan **una onda justa entre las dos boyas** y suéltala. Puedes fallar **una** vez.', { tiros: [
      { q: 'En este estanque las olas viajan a **6 m/s** y las boyas están a **3 m** una de otra.', v: 6, d: 3 },
      { q: 'El mismo estanque, a **6 m/s**, pero ahora las boyas están a **1.5 m**.', v: 6, d: 1.5 },
      { q: 'Un estanque menos hondo: las olas van a **3 m/s** y las boyas están a **2 m**.', v: 3, d: 2 }] },
      'La frecuencia es la rapidez entre la longitud de onda: $6 \\div 3 = 2$ Hz; $6 \\div 1.5 = 4$ Hz; y $3 \\div 2 = 1.5$ Hz. En el mismo estanque, ondas más cortas piden más frecuencia.', 'La separación de las boyas es la longitud de onda que necesitas. La rapidez la pone el agua: reparte esa rapidez entre lo que debe medir cada onda.'),
    sol('Se ve un rayo y el trueno se oye 5 s después. ¿A qué distancia cayó?', ['El sonido recorre cada segundo [[340]] m', 'En 5 s recorre [[1700]] m', 'En kilómetros son [[1.7]]'], ['300', '68', '17'], '$340 \\cdot 5 = 1\\,700$ m: 1.7 km.', 'La luz llega casi al instante: usa la rapidez del sonido.'),
    err('Alguien compara dos sonidos en el mismo aire: uno de 200 Hz y otro de 400 Hz.', ['El de 400 Hz es más agudo', 'Los dos viajan igual de rápido', 'El de 400 Hz tiene el doble de longitud de onda'], 2, ['El de 400 Hz tiene la mitad de longitud de onda', 'Los dos tienen la misma longitud de onda', 'El de 400 Hz no tiene longitud de onda'], 'Con la misma rapidez, doble frecuencia es mitad de longitud.', '¿Qué producto debe quedar igual?'),
    opc('En una cuerda se aumenta solo la amplitud de la onda, sin cambiar la cuerda ni la frecuencia. Entonces:', ['La onda transporta más energía', 'La onda viaja más rápido', 'La longitud de onda se duplica', 'El periodo se reduce'], 0, 'La rapidez la pone la cuerda; más amplitud es más energía.', 'Piensa qué depende del medio y qué no.'),
  ]);

  const ESPEJO = {
    id: 'icf-espejo', title: 'Rebotar, doblarse o quedarse',
    ficha: { autor: 'Club de ciencias', fuente: 'Cuaderno de laboratorio', fecha: 'Abril de 2026' },
    paras: [
      'Cuando una onda llega a una superficie pueden pasar tres cosas: que rebote, que siga del otro lado o que sea absorbida. Casi siempre ocurre un poco de cada una. Un vidrio deja pasar la mayor parte de la luz y devuelve una pequeña parte: por eso, de noche, nos vemos en la ventana.',
      'Al rebotar, o reflejarse, el ángulo con que sale es igual al ángulo con que llega. Los dos se miden desde la normal, una línea perpendicular a la superficie. En un espejo los rayos salen ordenados y forman una imagen; en una hoja de papel, que es rugosa, salen en todas direcciones.',
      'El eco es el sonido reflejado. Si grito frente a un cerro y el eco vuelve a los dos segundos, el sonido hizo ida y vuelta: el cerro está a la mitad de los 680 metros que recorrió. Los murciélagos y los barcos usan esa idea con ultrasonido. En una sala llena de cortinas casi no hay eco, porque las telas lo absorben.',
      'Al pasar de un medio a otro, la onda cambia de rapidez y, si entra inclinada, de dirección. Eso es la refracción. Cuando la luz pasa del aire al agua, va más despacio y se acerca a la normal; al salir del agua al aire, se aleja. Si llega derecha, sobre la normal, no se desvía.',
      'Por la refracción, un lápiz metido en un vaso parece partido y una moneda en el fondo parece más cerca de la superficie. La frecuencia no cambia al pasar de un medio a otro; la longitud de onda, sí. Como cada color se desvía un poco distinto, un prisma, o una gota de lluvia, separa la luz blanca: de ahí sale el arcoíris.',
      'Si la luz va del agua hacia el aire y llega muy inclinada, ya no puede salir: se refleja toda hacia adentro. Se llama reflexión total interna. Con ella funciona la fibra óptica, un hilo de vidrio por el que la luz viaja rebotando y lleva los mensajes de internet a miles de kilómetros.',
    ],
  };
  const l2 = leccion('icf-cn-ondas-2', 'Reflexión y refracción', guion(
    ['Tres destinos', 'Rebotar, pasar o ser absorbida.'],
    ['Reflexión', 'Sale con el mismo ángulo con que llega, desde la normal.'],
    ['Eco', 'El sonido va y vuelve: la distancia es la mitad.'],
    ['Refracción', 'Al cambiar de medio cambia la rapidez y, si entra inclinada, la dirección.']), [
    x('ondas-laser-espejo', 'El piso es un espejo. Lleva la mira al punto del espejo adonde debe apuntar el láser para que el **rebote** dé en el centro del **blanco** de la pared. Todos los cuadros miden lo mismo.', { xl: 1, hl: 6, xt: 10, ht: 3 },
      'El rayo sale con el mismo ángulo con que llega: baja y sube con la misma inclinación. Como el láser está a 6 cuadros de alto y el blanco a 3, antes del rebote avanza el doble que después: 6 cuadros y 3 cuadros.', 'El rayo baja y sube con la misma inclinación. Compara la altura desde la que baja con la altura a la que tiene que subir después del rebote.'),
    x('ondas-eco-canon', 'Lía grita en un cañón de **850 m** de ancho. El sonido va a **340 m/s** y ella oye dos ecos: uno al **1 s** y otro a los **4 s**. Párala en el sitio desde donde gritó.', { w: 850, t1: 1, t2: 4, v: 340, paso: 10, ini: 420 },
      'En 1 s el sonido recorre 340 m de ida y vuelta: esa pared está a $340 \\div 2 = 170$ m. En 4 s recorre 1 360 m: la otra está a 680 m. Y $170 + 680 = 850$.', 'Cada eco fue hasta una pared y volvió. Halla lo que recorrió el sonido en cada tiempo y piensa qué parte de ese recorrido es la distancia a la pared.'),
    x('ondas-tres-rayos', 'En este dibujo, los tres rayos están **mal** después de cruzar la superficie: dos siguen derecho y el que llega de frente se torció. Arrastra la punta de cada uno hacia donde debe ir. No importa el ángulo exacto: importa **hacia dónde** se dobla.', { a: 40, b: 30, varias: 15 },
      'En el agua la luz va más despacio: al entrar inclinada se acerca a la normal. Al salir al aire va más rápido y se aleja. Si llega sobre la normal cambia de rapidez, pero no de dirección.', 'Pregunta en cada caso en cuál de los dos medios va más despacio la luz y si llega inclinada o derecha sobre la línea punteada.'),
    x('ondas-arpon-pez', 'Desde la orilla ves un bagre que está quieto, **pegado al fondo** del estanque: lo que ves es su imagen. El arpón viaja **recto**, pero la luz que te trae la imagen se quebró al salir del agua. Arrastra la mira por el fondo hasta donde está **de verdad** el pez.', { ex: 0.5, eh: 2, fx: 7, D: 4 },
      'Al salir del agua la luz se aleja de la normal y el ojo la cree recta: ve el pez más arriba de donde está. El pez real está en el fondo, debajo de su imagen; siguiendo la mirada en línea recta el arpón cae más lejos.', 'El agua hace ver las cosas más cerca de la superficie de lo que están. Si apuntas siguiendo la mirada en línea recta, ¿el arpón toca el fondo antes o después del pez?'),
    x('ondas-prisma-pantalla', 'Un rayo de luz blanca entra a un prisma de vidrio. Lleva el **rojo**, el **verde** y el **violeta** al lugar de la pantalla donde cae cada uno. No importa la separación exacta: importa **el orden** y cuáles se desvían.', { varias: 4 },
      'La luz blanca trae todos los colores mezclados. El vidrio los dobla a todos, pero a cada uno distinto: el rojo es el que menos se desvía y el violeta, el que más; el verde queda en medio.', 'Ningún color atraviesa el vidrio sin doblarse. Recuerda cuál queda en un extremo del arcoíris y cuál en el otro, y cuál de los dos se dobla más.'),
    x('ondas-gira-espejo', 'Por la claraboya entra un rayo de sol y da en un espejo. Gira el espejo, arrastrando la punta de su **normal**, para que el reflejo le llegue a la **mata** del rincón. El reflejo solo se ve al comprobar.', { sol: 120, mata: 20 },
      'El reflejo sale al otro lado de la normal con el mismo ángulo con que llega el sol. Entre el rayo y la mata hay 100°: la normal va en la mitad, a 50° de cada uno.', 'El rayo que llega y el que sale quedan a lados distintos de la normal y a la misma abertura de ella: piensa dónde tiene que quedar esa línea.'),
    x('ondas-sonda-fondo', 'Baja la marca hasta la distancia a la que está lo que devolvió el eco y suéltala. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un pesquero manda un pulso al fondo. En el agua el sonido va a **1 500 m/s** y el eco vuelve en **0.6 s**.', v: 1500, t: 0.6, max: 1200, paso: 50, agua: true, quien: 'barco', que: 'fondo' },
      { q: 'Un murciélago chilla en el aire, a **340 m/s**, y oye el eco de una polilla **0.1 s** después.', v: 340, t: 0.1, max: 40, paso: 1, agua: false, quien: 'murciélago', que: 'polilla' },
      { q: 'Un submarino, en agua a **1 500 m/s**, recibe el eco de una roca **1.2 s** después.', v: 1500, t: 1.2, max: 1200, paso: 50, agua: true, quien: 'submarino', que: 'roca' }] },
      'El sonido va y vuelve: $1\\,500 \\cdot 0.6 = 900$ m de recorrido, 450 m de distancia; $340 \\cdot 0.1 = 34$ m, 17 m; y $1\\,500 \\cdot 1.2 = 1\\,800$ m, 900 m.', 'Halla primero todo lo que recorrió el sonido con su rapidez y el tiempo; después recuerda que ese recorrido tiene dos tramos iguales.'),
    sol('Un barco envía un sonido al fondo y lo recibe 0.4 s después. En el agua va a 1 500 m/s. ¿Qué profundidad hay?', ['En total recorre $1\\,500 \\cdot 0.4 =$ [[600]] m', 'Fue ida y [[vuelta]]', 'La profundidad es [[300]] m'], ['1500', 'sola', '1200'], '$600 \\div 2 = 300$ m.', 'El sonido baja y sube.'),
    err('Un rayo llega a un espejo a 20° de la normal. Alguien halla el ángulo entre el rayo que llega y el que sale.', ['Sale a 20° de la normal', 'Los dos están a lados distintos de la normal', 'Entre los dos hay 20°'], 2, ['Entre los dos hay 40°', 'Entre los dos hay 70°', 'Entre los dos hay 0°'], '20° a un lado y 20° al otro: 40°.', 'Dibuja la normal en medio de los dos rayos.'),
    opc('Una moneda en el fondo de una piscina parece más cerca de la superficie porque, al salir del agua, la luz:', ['Se refleja toda', 'Se acerca a la normal', 'Se absorbe', 'Se aleja de la normal'], 3, 'Al pasar al aire va más rápido y se aleja de la normal: el ojo la ve más arriba.', 'Piensa en qué medio va más rápido.'),
  ]);

  const ECO = {
    id: 'icf-ecografia', title: 'Ver con sonido',
    paras: [
      'Una ecografía usa ultrasonido: sonido de millones de hertz, muy por encima de lo que oímos. Un aparato que se apoya en la piel envía pulsos cortos y escucha lo que vuelve.',
      'Cada vez que el pulso pasa de un tejido a otro, una parte se refleja y otra sigue. Un computador mide cuánto tarda cada eco y calcula a qué profundidad está la superficie que lo devolvió.',
      'Entre la piel y el aparato se pone un gel. Sin él quedaría una capa de aire, y el aire devuelve casi todo el ultrasonido: nada entraría al cuerpo.',
      'Con más frecuencia se ven detalles más pequeños, pero el sonido se absorbe más y no llega tan hondo. Por eso se usa una frecuencia alta para el cuello y una más baja para el abdomen.',
      'Si la superficie que refleja se mueve, como la sangre, el eco vuelve con una frecuencia un poco distinta. Con ese cambio se calcula qué tan rápido va la sangre.',
    ],
  };
  const pl = (g, q, p, e, h) => play(g, q, { doc: ECO, ...p }, e, { hint: h });
  return mundo('icf-cn-ondas', 'Ondas, Luz y Sonido', 'ciencias', [l1, l2], [
    ['icf-cn-ondas-1', 'Ultrasonido: más frecuencia de la que oímos.', pl('donde-buscar', '¿A qué párrafo vuelves para responder?', { cards: [['¿Para qué sirve el gel?', [3]], ['¿Qué cambia con la frecuencia?', [4]], ['¿Cómo se mide la sangre?', [5]]] }, 'El gel está en el 3, la frecuencia en el 4 y la sangre en el 5.', 'Busca la palabra clave de cada pregunta.')],
    ['icf-cn-ondas-1', 'El tiempo del eco da la profundidad.', pl('lupa-evidencia', '¿Lo dice, se deduce o no lo dice?', { cards: [['El aire devuelve casi todo el ultrasonido.', 0], ['Un eco que tarda más viene de más hondo.', 1], ['Para ver hondo conviene una frecuencia menor.', 1], ['El gel es de color azul.', 2]] }, 'Lo del aire está escrito; lo del eco y la hondura se deducen; el color no aparece.', 'Une lo que tarda el eco con la profundidad.')],
    ['icf-cn-ondas-1', 'No oímos por encima de unos 20 000 Hz.', opc('El paciente no oye los pulsos de la ecografía porque:', ['Son muy suaves', 'Su frecuencia es mayor que la que oímos', 'Son electromagnéticos', 'No hay gel'], 1, 'Son millones de hertz; oímos hasta unos 20 000.', 'Compara la frecuencia del aparato con la que oímos.')],
    ['icf-cn-ondas-2', 'El tiempo del eco da la distancia.', pl('caso-nuevo', 'La idea del texto, en otros casos', { principle: 'Se halla una distancia con el tiempo que tarda un eco.', cards: [['El murciélago que encuentra un insecto', true], ['El barco que mide la profundidad', true], ['La linterna que alumbra un cuarto', false], ['El termómetro que marca la fiebre', false]] }, 'El murciélago y el barco usan ecos; la linterna y el termómetro, no.', 'Busca casos en que algo va, rebota y vuelve.')],
    ['icf-cn-ondas-2', 'En cada cambio de medio, una parte se refleja.', pl('intruso-excepto', 'La opción que no aparece en el texto', { ask: 'Del ultrasonido se dice todo esto, EXCEPTO:', cards: [['Una parte se refleja y otra sigue', [2]], ['El aire lo devuelve casi todo', [3]], ['Se absorbe más con más frecuencia', [4]], ['Viaja en el vacío', null]] }, 'Las tres primeras están en el 2, el 3 y el 4; la última no.', 'Busca cada una en su párrafo.')],
    ['icf-cn-ondas-2', 'El eco va y vuelve.', opc('Un pulso viaja a 1 500 m/s dentro del cuerpo y su eco vuelve en 0.0001 s. La superficie que lo reflejó está a:', ['15 cm', '30 cm', '7.5 cm', '1.5 cm'], 2, 'Recorre 0.15 m en ida y vuelta: 7.5 cm.', 'Halla lo que recorre en total y pártelo en dos.')],
  ]);
})());
